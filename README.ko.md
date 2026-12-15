# Jadestern’s DSH Plugins

[English](README.md) · 한국어

DeepSeek Harness용 커뮤니티 플러그인 인덱스입니다. DSH 공식 카탈로그와는 별도로 운영합니다.

## Discover에 추가하기

**플러그인 → 실험적 플러그인 → 사용자 지정 플러그인 인덱스(Custom plugin indexes)**를 활성화한 뒤, **Discover** 탭에서 아래 주소를 인덱스 소스로 추가하세요.

```text
https://raw.githubusercontent.com/jadestern/dsh-plugins/main/index.json
```

인덱스를 추가해도 플러그인이 자동으로 설치되지는 않습니다.

## 플러그인

- [Workspace Jump](https://github.com/jadestern/dsh-workspace-jump) — 최근 DSH 작업 폴더를 검색합니다. zoxide가 있으면 방문 기록도 활용합니다.
- [Command Palette](https://github.com/jadestern/dsh-command-palette) — Ctrl+K로 세션, 설정 페이지, 빠른 액션을 즉시 전환합니다.
- [Turn Bookmarks](https://github.com/jadestern/dsh-turn-bookmarks) — 대화의 특정 턴을 북마크하고 다시 찾아갑니다.
- [Rosé Pine Moon 테마](https://github.com/jadestern/dsh-theme-rose-pine-moon) — DSH Web GUI용 Rosé Pine Moon 컬러 팔레트입니다.
- [웹 재시작](https://github.com/jadestern/dsh-web-restart) — 사이드바 더보기 줄에서 DSH 웹 서비스를 재시작합니다. 5초 안에 다시 누르면 취소됩니다.

설치 전에 각 플러그인의 코드를 확인하세요. 각 버전의 설치 대상은 전체 Git 커밋 해시로 고정합니다. 인덱스 주소는 `main` 브랜치를 가리키므로 같은 주소에서 새 버전을 확인할 수 있습니다.

## 인덱스 관리하기

`DSH_INSTALL_DIR`이 설정된 DSH 셸에서 Node.js, Git, 로그인된 GitHub CLI를 사용합니다. 별도로 설치할 프로젝트 의존성은 없습니다. 저장소 루트에서 실행하세요.

```sh
node catalog.mjs ../dsh-workspace-jump HEAD
node catalog.mjs
git diff -- index.json
```

인수는 로컬 플러그인 저장소 경로, GitHub에 푸시한 Git 참조, 카테고리, 검색 키워드 순입니다. 카테고리와 키워드를 생략하면 기존 값을 유지합니다. 새 카테고리는 먼저 `metadata.categories`에 선언하세요. 인수 없이 실행하면 인덱스만 검증합니다.

등록하려는 플러그인은 `jadestern` 계정의 공개 저장소 루트에 DSH 번들로 있어야 합니다. 생성 스크립트는 저장소 공개 여부와 커밋 존재 여부를 확인한 뒤 플러그인 코드를 실행하지 않고 커밋된 파일을 읽습니다. 출시 시각은 커밋 시각을 사용합니다.

새 커밋을 배포하려면 패키지 버전을 올리세요. 이전 버전은 인덱스에 남습니다. 변경 내용을 검토하고 영어와 한국어 문서의 플러그인 목록을 갱신한 뒤 커밋하고 푸시하세요.
