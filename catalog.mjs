import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const require = createRequire(import.meta.url)
const validator = require.resolve('@deepseek-ai/dsh-plugin-market-index', { paths: [process.env.DSH_INSTALL_DIR || process.cwd()] })
const {parseMarketIndex,marketInstallTarget} = await import(pathToFileURL(validator))
const file = new URL('index.json',import.meta.url)
const url = 'https://raw.githubusercontent.com/jadestern/dsh-plugins/main/index.json'
const index = JSON.parse(readFileSync(file))
const [dir,ref='HEAD',category,...keywords] = process.argv.slice(2)
if (dir) {
  const git = (...args) => execFileSync('git',['-C',dir,...args],{encoding:'utf8'}).trim()
  const commit = git('rev-parse','--verify','--end-of-options',ref+'^{commit}')
  const origin = git('remote','get-url','origin')
  const repo = origin.match(/^(?:https:\/\/github.com\/|git@github.com:)jadestern\/([\w.-]+)$/)?.[1]?.replace(/\.git$/,'')
  assert(repo,'Expected a jadestern GitHub repository')
  const base = `https://github.com/jadestern/${repo}`
  const read = path => git('show',`${commit}:${path.replace(/^\.\//,'')}`)
  const pkg = JSON.parse(read('package.json'))
  assert(pkg.dsh?.bundle?.patch && read(pkg.dsh.bundle.patch),'Missing bundle patch')
  const gh = path => JSON.parse(execFileSync('gh',['api',`repos/jadestern/${repo}${path}`]))
  assert.equal(gh('').visibility,'public')
  assert.equal(gh('/commits/'+commit).sha,commit)
  const entry = index.plugins.find(p=>p.name===pkg.name) ?? {name:pkg.name,versions:[]}
  const old = entry.versions.find(v=>v.version===pkg.version)
  if (old) assert.equal(old.source.commit,commit,'Bump package version before replacing a published commit')
  else entry.versions.unshift({version:pkg.version,publishTimestamp:Number(git('show','-s','--format=%ct',commit)),source:{type:'git',url:base+'.git',commit},...(pkg.engines?.dsh?{engines:{dsh:pkg.engines.dsh}}:{})})
  const description = {en:pkg.description}
  const files = git('ls-tree','-r','--name-only',commit).split('\n')
  for (const path of files) {
    const lang = path.match(/^locale\/([a-z-]+)\.json$/)?.[1]
    if (!lang) continue
    const {meta} = JSON.parse(read(path))
    if (meta?.description) description[lang]=meta.description
    if (lang==='en' && meta?.title) entry.title=meta.title
  }
  Object.assign(entry,{description,author:'jadestern',homepage:base,repository:{url:base},metadata:{category:category??entry.metadata?.category,keywords:keywords.length?keywords:entry.metadata?.keywords??[]}})
  if(files.includes('icon.svg')) entry.icon='data:image/svg+xml;base64,'+Buffer.from(read('icon.svg')).toString('base64')
  if (!index.plugins.includes(entry)) index.plugins.push(entry)
}
const parsed = parseMarketIndex(index,url)
for(const p of parsed.plugins) for(const v of p.versions) console.log(p.name,v.version,marketInstallTarget(p.name,v).spec)
if(dir) writeFileSync(file,JSON.stringify(index,null,2)+'\n')
