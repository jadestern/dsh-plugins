# Jadestern’s DSH Plugins

An independent plugin index for DeepSeek Harness. Not an official DSH catalog.

## Add to Discover

Enable **Plugins → Experimental plugins → Custom plugin indexes**, then open **Discover** and add this URL as an index source:

```text
https://raw.githubusercontent.com/jadestern/dsh-plugins/main/index.json
```

DSH에서 **플러그인 → 실험적 플러그인 → 사용자 지정 플러그인 인덱스**를 활성화한 뒤 Discover 탭에서 위 주소를 추가하세요. 인덱스 등록만으로 플러그인이 설치되지는 않습니다.

## Plugins

- [Workspace Jump](https://github.com/jadestern/dsh-workspace-jump) — search recent DSH folders with optional zoxide integration.

Review each plugin before installation. Git versions are pinned to full commits. The index URL tracks main so readers can discover newer versions.

## Maintaining the index

Use Node, Git and authenticated GitHub CLI from a DSH shell with `DSH_INSTALL_DIR` set. No project dependencies are required. Run from this directory:

```sh
node catalog.mjs ../dsh-workspace-jump HEAD productivity workspace zoxide folders search 작업공간
node catalog.mjs
git diff -- index.json
```

Arguments: local plugin checkout, published Git ref, category, then optional keywords. Declare new categories under `metadata.categories` first. Use public jadestern repositories with a root DSH bundle. The generator checks GitHub visibility and commit existence, reads committed files without running plugin code, and uses commit time as the release timestamp. Bump the package version for new commits; existing versions are retained. Review the result, update this list, commit and push. Running without arguments validates only.
