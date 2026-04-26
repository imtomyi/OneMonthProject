# Week 2 — Node.js + nvm  *(작업 중)*

| 항목 | 내용 |
|---|---|
| 주차 | Week 2 |
| 대상 SW | Node.js + nvm (Node Version Manager) |
| 카테고리 | 런타임 / 버전관리 (Language Runtime & Version Manager) |
| KHUDO 활용처 | Next.js 15 실행, 다중 Node 버전 관리 |
| 작성일 | _(작성 시 채워넣을 것)_ |

---

## 1. 표지

- 주차: Week 2
- SW: Node.js + nvm
- 카테고리: 런타임 / 버전관리
- 작성일: _TBD_

## 2. Use Case 재선언 (Week 2)

> _이번 주 SW가 KHUDO 어디에 쓰이는지 한 단락으로 서술._
> KHUDO는 Next.js 15(App Router) 기반이므로 Node.js 런타임이 필수이며,
> 학기 중 Node 버전 변경이 필요할 수 있어 nvm으로 다중 버전을 관리한다.

## 3. 작업 환경

| 항목 | 내용 |
|---|---|
| Host 기기 | MacBook Pro (M4, 2024) |
| Host OS | macOS Sequoia |
| 가상화 | OrbStack (Apple Virtualization Framework) |
| Guest OS | Ubuntu 24.04 LTS ARM64 |
| Guest 셸 | bash 5.x |
| nvm 버전 | _TBD (예: v0.39.x)_ |
| Node.js 버전 | _TBD (예: LTS 20.x, 최신 22.x)_ |

## 4. SW 선택 근거

### 4.1 강의에서 제시된 옵션 / 일반적인 대안

- 시스템 패키지(`apt install nodejs npm`) — 배포판이 고정한 단일 버전.
- NodeSource 공식 저장소 — 단일 메이저 버전을 시스템에 고정 설치.
- **nvm** — 사용자 홈에 설치, 프로젝트별로 Node 버전을 자유롭게 전환.
- fnm / Volta / asdf — 비교 후보군 (대안 비교 표 참고).

### 4.2 nvm 채택 사유

- 프로젝트별 `.nvmrc`로 Node 버전 명시 가능.
- 학기 중 KHUDO 외 실험 프로젝트에서도 다른 Node 버전을 병행 사용할 수 있음.
- 시스템 패키지를 건드리지 않으므로 sudo 권한 없이 설치 / 업그레이드 가능.

## 5. 설치 / 사용 과정

```bash
# 1) nvm 설치 (공식 install 스크립트)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# 2) 셸 재시작 후 검증
source ~/.bashrc
nvm --version

# 3) Node.js LTS + 최신 안정 버전 설치
nvm install --lts            # 20.x
nvm install node             # 22.x
nvm alias default lts/*      # KHUDO 기본은 LTS

# 4) 검증
node -v
npm -v

# 5) (W2 종료 직전) Next.js 15 프로젝트 생성 — W3 이후 본격 개발에 사용
# npx create-next-app@latest khudo --ts --app --tailwind
```

## 6. 발생한 이슈와 해결

> _W2 진행 중 마주친 문제와 해결 과정을 기록할 것._
> 후보:
> - `nvm: command not found` (셸 rc 파일 미반영)
> - corepack / npm 글로벌 권한 이슈
> - ARM64에서 native addon 빌드 실패 (build-essential 필요 여부)

## 7. 사용 경험

### 7.1 좋았던 점

- _TBD_

### 7.2 아쉬웠던 점

- _TBD_

## 8. 대안 비교 표

| 도구 | 설치 방식 | 버전 전환 속도 | 셸 통합 | KHUDO 적합도 |
|---|---|---|---|---|
| nvm | bash 스크립트 | 빠름 | 우수 | ◎ |
| fnm | Rust 단일 바이너리 | 매우 빠름 | 우수 | ○ |
| Volta | Rust 바이너리 | 빠름 | 자동(per-project) | ○ |
| asdf | bash 플러그인 | 보통 | 다언어 통합 | △ (다언어 불필요) |
| 시스템 패키지 | apt | 불가(단일 버전) | — | △ |

## 9. 다음 주(Week 3) 계획

- W3에서 Git + GitHub CLI(`gh`)를 도입한다.
- W2에서 만든 Node 환경 위에서 `gh` 인증 후 KHUDO 저장소(`imtomyi/OneMonthProject`)에 PR/이슈 자동화를 시도한다.
- "Node.js가 도는 W2" → "코드 변경을 PR로 흘려보내는 W3"로 전진.

## 10. 결론

> _W2 종료 시점에 본 섹션을 채울 것._
> 핵심: KHUDO Next.js 15 프로젝트가 동작할 수 있는 Node 런타임을 nvm 기반으로 마련했다.

## 11. 참고 자료

- nvm 공식 저장소 — https://github.com/nvm-sh/nvm
- Node.js 공식 다운로드 — https://nodejs.org
- Next.js 15 시스템 요구사항 — https://nextjs.org/docs/getting-started/installation
- 「오픈소스 SW 개발방법 및 도구」 강의자료 (2026-1, 김강민 교수)

---

## Repo activity (auto)

> 본 섹션은 일일 루틴이 자동으로 갱신한다. 사람이 직접 편집하지 말 것.

- 마지막 갱신: 2026-04-27 (KST)
- 분석 기간: 최근 7일 (2026-04-20 ~ 2026-04-27)

### 최근 커밋 (지난 7일)

| Date (KST) | Author | Subject |
|---|---|---|
| 2026-04-27 | Seunghyun Yi | ci: add Docker + GitHub Actions release workflow |
| 2026-04-27 | Seunghyun Yi | chore: record routine creation (trig_019RMw2Lo9dJXSprwdYZApBt) |
| 2026-04-26 | Seunghyun Yi | docs: add CLAUDE.md with project context and session log |
| 2026-04-26 | Seunghyun Yi | docs: add routine.md spec for daily KHUDO scheduled agent |
| 2026-04-26 | Seunghyun Yi | docs: consolidate into project.md, remove docx generation |
| 2026-04-26 | Seunghyun Yi | docs: add 15-week roadmap and Week 1 Linux installation report |
| 2026-04-26 | Seunghyun Yi | Initial commit |

### W2 관련 신규 파일 / 디렉터리

- 없음. 아직 Node.js / nvm 설치 흔적(`.nvmrc`, `package.json`, 설치 로그)이 저장소에 없음.

### W2 보고서에서 아직 비어 있는 표준 11개 섹션

| # | 섹션 | 상태 |
|---|---|---|
| 1 | 표지 | 템플릿만 (작성일 미기입) |
| 2 | Use Case 재선언 | 템플릿만 |
| 3 | 작업 환경 | 템플릿만 (nvm/Node 버전 미기입) |
| 4 | SW 선택 근거 | 템플릿만 |
| 5 | 설치 / 사용 과정 | 명령어 초안만 |
| 6 | 발생한 이슈와 해결 | **미작성** |
| 7 | 사용 경험 | **미작성** |
| 8 | 대안 비교 표 | 초안만 |
| 9 | 다음 주 계획 | 초안만 |
| 10 | 결론 | **미작성** |
| 11 | 참고 자료 | 초안만 |

### 다음 작업 제안

1. nvm을 실제로 설치하고 `.nvmrc`를 저장소에 커밋.
2. Section 5(설치 과정)에 실제 실행한 명령어 출력을 붙여넣기.
3. Section 6(이슈)·7(경험)·10(결론)을 실제 경험 기반으로 작성.
