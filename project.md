# KHUDO — 학기 SW 도입 기록

> 경희대학교 「오픈소스 SW 개발방법 및 도구」 (김강민 교수, 2026년 1학기)
> 매주 보고서 작성 시 본 문서의 해당 주차 섹션을 그대로 참고한다.

---

## Use Case 선언 (학기 전체)

> **나는 Linux를 풀스택 웹 개발 환경으로 사용하여 KHUDO 플랫폼을 학기 동안 개발한다. 매주 KHUDO 개발에 필요한 SW를 1개씩 도입·체험하며 보고서를 작성한다.**

- 단순히 "이런 SW가 있다"가 아니라 **KHUDO 개발 흐름 안에서 직접 사용한 결과**를 매주 누적한다.
- 모든 작업은 단일 Linux 개발 환경(Ubuntu 24.04 LTS on OrbStack) 위에서 일관되게 수행한다.
- 학기 끝(W15)에는 **15개의 SW 체험 보고서 + 실제 동작하는 KHUDO 서비스**가 결과물로 남는다.

---

## KHUDO 프로젝트 개요

**KHUDO** = **K**yung**H**ee **U**niversity **D**aily **O**rganizer
경희대 학생을 위한 통합 캠퍼스 라이프 플랫폼.

### 5대 핵심 기능

| # | 기능 | 설명 |
|---|---|---|
| 1 | 학식 정보 | 기숙사·학생식당 일/주간 메뉴를 크롤링하여 제공 |
| 2 | 학사 일정 | 수강신청·시험·방학 등 공식 학사일정 수집·표시 |
| 3 | 과제 관리 | 과목별 과제 등록·마감일 관리·알림 |
| 4 | Todo 관리 | 개인 To-Do, 우선순위, 완료율 트래킹 |
| 5 | 통합 대시보드 | 위 4가지를 한 화면에서 보는 메인 페이지 |

### 기술 스택

- **Frontend**: Next.js 15 (App Router) + TypeScript + Tailwind CSS + shadcn/ui
- **Backend / DB**: Supabase (PostgreSQL + Auth + Storage)
- **Infra / DevOps**: Docker, Docker Compose, GitHub Actions, Vercel
- **Dev Environment**: Ubuntu 24.04 LTS (ARM64) on OrbStack, Node.js (nvm), VS Code Remote-SSH

---

## 작업 환경 (학기 전체 공통)

| 항목 | 내용 |
|---|---|
| Host 기기 | MacBook Pro (M4 chip, 2024) |
| CPU 아키텍처 | Apple Silicon (ARM64 / aarch64) |
| 메모리 | 24GB Unified Memory |
| Host OS | macOS Sequoia |
| 가상화 플랫폼 | OrbStack (Apple Virtualization Framework 기반) |
| Guest OS | Ubuntu 24.04 LTS (Noble Numbat) ARM64 |
| Guest 커널 | Linux 6.x ARM64 (OrbStack 제공) |
| 기본 셸 | bash 5.x |

---

## 15주 SW 도입 로드맵

### Phase 1 — 환경 구축 (W1–W4)

| 주차 | SW | 카테고리 | KHUDO에서의 활용처 |
|---|---|---|---|
| **W1** | OrbStack + Ubuntu 24.04 LTS | OS / 가상화 | 모든 후속 작업의 기반 Linux 개발 환경 |
| W2 | Node.js + nvm | 런타임 / 버전관리 | Next.js 15 실행, 다중 Node 버전 관리 |
| W3 | Git + GitHub CLI (`gh`) | VCS / 협업 | KHUDO 저장소 버전 관리, PR/이슈 자동화 |
| W4 | VS Code + Remote-SSH | 에디터 / IDE | macOS GUI에서 Ubuntu 코드를 직접 편집 |

### Phase 2 — 본격 개발 (W5–W9)

| 주차 | SW | 카테고리 | KHUDO에서의 활용처 |
|---|---|---|---|
| W5 | Docker + Docker Compose | 컨테이너 / 오케스트레이션 | KHUDO 로컬 통합 환경(Postgres/Redis 등) 구성 |
| W6 | PostgreSQL + Supabase CLI | 데이터베이스 / BaaS | 사용자·과제·Todo 데이터 영속화, 인증 |
| W7 | Tailwind CSS + shadcn/ui | UI 프레임워크 | 5개 화면(학식·학사·과제·Todo·대시보드) UI |
| W8 | Cheerio (Node 크롤러) | 데이터 수집 | 학식 메뉴·학사일정 페이지 파싱 |
| W9 | cron + GitHub Actions | 스케줄러 / CI | 학식 메뉴 일일 자동 갱신, PR 자동 빌드·테스트 |

### Phase 3 — 마무리 / 배포 (W10–W14)

| 주차 | SW | 카테고리 | KHUDO에서의 활용처 |
|---|---|---|---|
| W10 | tmux + zsh (oh-my-zsh) | 셸 / 터미널 멀티플렉서 | 다중 작업창(서버·로그·DB·에디터) 관리 |
| W11 | Nginx 또는 Caddy | 리버스 프록시 / 웹서버 | 자체 호스팅 시 HTTPS 종단·도메인 라우팅 |
| W12 | Vercel CLI | 배포 플랫폼 | KHUDO 프로덕션 배포, 미리보기 환경 |
| W13 | Claude Code | AI 개발 보조 | 리팩터링·테스트 작성·문서화 보조 |
| W14 | htop / btop / lazygit | 모니터링 / TUI | 시스템 리소스·Git 상태를 터미널에서 시각화 |

### Phase 4 — 회고 (W15)

| 주차 | SW | 카테고리 | KHUDO에서의 활용처 |
|---|---|---|---|
| W15 | (종합) | 회고 / 정리 | 14개 SW를 KHUDO에 어떻게 통합했는지 종합 보고서 작성 |

---

## 매주 보고서 표준 템플릿

각 주차 보고서는 아래 섹션을 공통으로 갖는다.

1. **표지** — 주차 / SW / 카테고리 / 작성일
2. **Use Case 재선언** — 이번 주 SW가 KHUDO 어디에 쓰이는가
3. **작업 환경** — Host / Guest / 버전
4. **SW 선택 근거** — 강의 옵션, 대안, 채택 사유
5. **설치 / 사용 과정** — 명령어 수준의 재현 가능 기록
6. **발생한 이슈와 해결**
7. **사용 경험** — 좋았던 점 / 아쉬웠던 점
8. **대안 비교 표**
9. **다음 주 계획** — 직전 주와의 연결성
10. **결론**
11. **참고 자료**

---

## 진행 체크리스트

- [x] **W1** — OrbStack + Ubuntu 24.04 LTS
- [ ] W2 — Node.js + nvm
- [ ] W3 — Git + GitHub CLI
- [ ] W4 — VS Code + Remote-SSH
- [ ] W5 — Docker + Docker Compose
- [ ] W6 — PostgreSQL + Supabase CLI
- [ ] W7 — Tailwind CSS + shadcn/ui
- [ ] W8 — Cheerio
- [ ] W9 — cron + GitHub Actions
- [ ] W10 — tmux + zsh
- [ ] W11 — Nginx / Caddy
- [ ] W12 — Vercel CLI
- [ ] W13 — Claude Code
- [ ] W14 — htop / btop / lazygit
- [ ] W15 — 최종 종합 보고서

---

# Week 1 — 리눅스 체험 (OrbStack + Ubuntu 24.04 LTS ARM64)

| 항목 | 내용 |
|---|---|
| 주차 | Week 1 |
| 대상 SW | OrbStack + Ubuntu 24.04 LTS (Noble Numbat) ARM64 |
| 카테고리 | OS / 가상화 (Virtualization & Linux Distribution) |
| 작성일 | 2026-04-26 |

## 1. Use Case (Week 1)

이번 주 과제:

- M4 MacBook Pro 위에 Linux 가상 환경을 구축한다.
- 이후 14주 동안 같은 환경에서 KHUDO를 개발한다.
- KHUDO는 학식 정보 / 학사 일정 / 과제 관리 / Todo 관리 / 통합 대시보드 5개 기능을 갖는다.
- 기술 스택: Next.js 15 + TypeScript + Tailwind CSS + shadcn/ui + Supabase + Docker + Vercel.

## 2. 가상화 플랫폼 선택 근거

### 2.1 강의에서 제시된 옵션

강의자료에서는 Windows / Intel Mac 사용자를 기준으로 다음 두 가지 가상화 도구가 우선 안내되었다.

- **VirtualBox** — Oracle이 제공하는 무료/오픈소스 Type-2 하이퍼바이저.
- **VMware Workstation Pro** — 상용 가상화 SW (현재 개인 사용자에게는 무료 배포).

두 도구 모두 x86_64 환경에서 검증된 표준적인 선택지지만, 본인 환경(M4 Apple Silicon)에서는 그대로 적용하기 어려운 제약이 존재한다.

### 2.2 M4 Apple Silicon에서의 제약

| 옵션 | M4(ARM64) 환경에서의 한계 |
|---|---|
| VirtualBox | 현재 ARM Mac을 공식적으로 지원하지 않으며, ARM 빌드는 개발자 프리뷰 수준으로 안정성이 낮음. |
| VMware Workstation Pro | Workstation Pro 자체는 x86 Windows/Linux 전용. Apple Silicon에서는 별도 제품인 Fusion을 써야 하고, 게스트도 ARM64 배포판으로 제한됨. |
| Asahi Linux (베어메탈) | Apple Silicon용 네이티브 Linux 프로젝트지만 2026-04 기준 M4 칩 지원이 아직 충분하지 않음. |
| Docker Desktop | ARM64 컨테이너 실행은 가능하지만, 본 강의의 "리눅스 설치/체험" 학습 목표(독립된 Linux 사용자 환경 경험)에는 부합하지 않음. |

### 2.3 OrbStack 선택 이유

- **ARM64 네이티브 동작** — Apple Virtualization Framework를 직접 사용해 M4 칩에서 가장 빠른 성능을 낸다.
- **빠른 부팅** — 풀 VM이지만 컨테이너에 가까운 1–3초 수준의 부팅으로, 매주 환경을 빠르게 켰다 끌 수 있다.
- **자동 파일 공유** — macOS의 사용자 홈 디렉터리가 게스트 안에서 `/mnt/mac/Users` 경로로 자동 마운트되어, 코드를 한 번만 두고 양쪽에서 접근할 수 있다.
- **개인 사용 무료** — 학생/개인 개발 용도로는 무료이며, 별도 라이선스 부담이 없다.

## 3. 설치 과정

### 3.1 OrbStack 설치 (macOS Host)

```bash
brew install --cask orbstack
orbctl version
```

### 3.2 Ubuntu 24.04 ARM64 머신 생성

```bash
orbctl create -a arm64 ubuntu:24.04 khudo-dev
orbctl list
orbctl shell khudo-dev
```

### 3.3 첫 진입 검증

```bash
$ lsb_release -a
Distributor ID: Ubuntu
Description:    Ubuntu 24.04 LTS
Release:        24.04
Codename:       noble

$ uname -a
Linux khudo-dev 6.x.x-orbstack ... aarch64 GNU/Linux

# macOS 홈이 자동 마운트되어 있는지 확인
$ ls /mnt/mac/Users/$(whoami) | head -5
```

### 3.4 시스템 업데이트 및 기본 도구

Node.js는 W2에서 nvm으로 별도 설치 예정이므로 여기서는 기본 빌드/네트워크 도구만.

```bash
sudo apt update && sudo apt -y upgrade
sudo apt -y install \
    build-essential curl wget git unzip ca-certificates \
    htop tree jq

git --version
```

## 4. 발생한 이슈와 해결

### 4.1 `systemd-binfmt.service` masked 경고

부팅 직후 일부 systemd 유닛이 masked 상태로 표시되었다.

```
systemd-binfmt.service: masked
systemd-binfmt.service: Failed with result 'masked'.
```

- **원인**: OrbStack의 Linux 머신은 베어메탈/풀 VM이 아닌 컨테이너에 가까운 경량 환경으로, host 측에서 binfmt 처리를 대행하기 때문에 게스트에서는 해당 유닛이 의도적으로 masked 처리되어 있다.
- **해결**: 실제 동작에 영향이 없는 cosmetic 경고이므로 무시. KHUDO 개발(웹 서버·DB·빌드)에 필요한 모든 기능은 정상 작동.

### 4.2 PATH 환경변수 누락

`~/.local/bin`에 둔 사용자 로컬 바이너리가 비-로그인 셸에서는 잡히지 않아 `command not found`가 발생.

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
```

## 5. 사용 경험

### 5.1 첫 인상 — 부팅 속도

OrbStack에서 Ubuntu 머신은 체감상 1~3초 안에 셸이 떨어졌다. 강의에서 본 VirtualBox 데모(부팅에 수십 초 + 데스크톱 로딩) 대비 압도적으로 빠르며, 사실상 "VM을 띄운다"는 감각보다 "터미널 탭을 하나 새로 연다"에 가까운 경험이었다.

### 5.2 macOS와의 통합성

게스트에 들어가자마자 macOS 사용자 디렉터리가 자동으로 마운트되어 있었다.

```
/mnt/mac/Users/<host-user>/khuOpenSourceProject/oneMonthProject
```

덕분에 macOS 측에서 VS Code로 KHUDO 코드를 열어두고, 동시에 게스트 셸에서 npm/git 명령을 실행할 수 있다. 학기 내내 "코드는 한 곳에, 실행은 Linux에서"라는 패턴을 유지할 수 있을 것으로 보인다.

### 5.3 좋았던 점

- ARM64 네이티브 — M4 성능을 100% 활용, 빌드/테스트 체감 속도가 빠름.
- 자동 파일 공유 — Samba/공유 폴더 설정 없이 macOS 홈이 그대로 보임.
- 리소스 점유 가시화 — OrbStack 메뉴바 앱에서 게스트의 CPU/메모리 사용량을 실시간으로 볼 수 있음.
- 스냅샷·삭제가 즉시 — 머신을 통째로 지우고 다시 만드는 사이클이 가벼워, 실험적인 SW 설치를 부담 없이 시도 가능.

### 5.4 아쉬웠던 점

- GUI 데스크톱 부재 — 기본은 헤드리스, GNOME/KDE 같은 데스크톱 경험은 VMware Fusion / UTM 쪽이 더 적합.
- Linux 학습 관점에서의 추상화 — 부팅 과정·디스크 파티셔닝 등 "전통적인 OS 설치" 단계를 직접 경험하지는 못함.
- macOS 종속 — Windows/Linux Host에서는 사용 불가, 팀 단위 동일 환경 강제는 어려움.

## 6. 대안 비교

| 도구 | 가격 | M4 지원 | 부팅 속도 | GUI 데스크톱 | 개발 적합도 |
|---|---|---|---|---|---|
| OrbStack | 개인 무료 | 네이티브 | 매우 빠름 | △ (헤드리스) | ◎ |
| UTM | 무료 | 지원 | 보통 | ○ | ○ |
| VMware Fusion | 개인 무료 | ARM64만 | 느림 | ◎ | ○ |
| VirtualBox | 무료 | △ 프리뷰 | 느림 | ○ | △ |

KHUDO는 웹 백엔드/CLI 중심이므로 GUI 데스크톱은 필요하지 않으며, 매주 SW를 빠르게 켰다 끌 수 있는 **부팅 속도**가 가장 중요한 기준이었다. 이 기준에서 OrbStack이 최적.

## 7. 다음 주(Week 2) 계획

이번 주에 마련한 Ubuntu 24.04 ARM64 환경 위에 KHUDO의 첫 코드를 올린다.

- nvm 설치 및 Node.js LTS(20.x) + 최신 Stable(22.x) 동시 설치.
- `nvm alias`로 KHUDO 기본 Node 버전을 LTS로 고정.
- `npx create-next-app@latest khudo --ts --app --tailwind`로 KHUDO Next.js 15 프로젝트 생성.
- 로컬에서 `npm run dev` 실행 후 macOS 브라우저에서 접속 확인.

→ "OS만 있던 W1" → "언어 런타임 + 첫 Next.js 프로젝트가 도는 W2"로 한 단계 전진.

## 8. 결론

Week 1을 통해 KHUDO 학기 프로젝트의 기반이 되는 Linux 개발 환경(Ubuntu 24.04 LTS ARM64 on OrbStack)을 구축했다. 단순히 "VM을 깔았다"에 그치지 않고:

- M4 Apple Silicon이라는 본인 하드웨어의 제약을 분석하고,
- 강의에서 제시된 표준 옵션(VirtualBox/VMware) 대신 OrbStack을 선택한 명확한 근거를 정리했으며,
- 앞으로 14주간 도입할 SW들이 모두 동작할 공통 토대를 마련했다.

이 환경은 학기 마지막 주(W15)까지 동일하게 유지되며, 매주의 SW 보고서는 모두 본 환경 위에서 재현 가능하도록 기록한다.

## 9. 참고 자료

- OrbStack 공식 문서 — https://docs.orbstack.dev
- Ubuntu 24.04 LTS (Noble Numbat) Release Notes — https://discourse.ubuntu.com/t/noble-numbat-release-notes/39890
- Apple Virtualization Framework — https://developer.apple.com/documentation/virtualization
- Asahi Linux M-series 지원 현황 — https://asahilinux.org
- 「오픈소스 SW 개발방법 및 도구」 강의자료 (2026-1, 김강민 교수)

---

# Week 2 — Node.js + nvm  *(예정)*

- Use Case:
- 선택 근거:
- 설치 과정:
- 이슈:
- 경험:
- 다음 주 연결:

---

# Week 3 — Git + GitHub CLI  *(예정)*

---

# Week 4 — VS Code + Remote-SSH  *(예정)*

---

# Week 5 — Docker + Docker Compose  *(예정)*

---

# Week 6 — PostgreSQL + Supabase CLI  *(예정)*

---

# Week 7 — Tailwind CSS + shadcn/ui  *(예정)*

---

# Week 8 — Cheerio  *(예정)*

---

# Week 9 — cron + GitHub Actions  *(예정)*

---

# Week 10 — tmux + zsh  *(예정)*

---

# Week 11 — Nginx / Caddy  *(예정)*

---

# Week 12 — Vercel CLI  *(예정)*

---

# Week 13 — Claude Code  *(예정)*

---

# Week 14 — htop / btop / lazygit  *(예정)*

---

# Week 15 — 최종 종합 회고  *(예정)*
