# KHUDO 학기 SW 도입 로드맵 (15주)

> 경희대학교 「오픈소스 SW 개발방법 및 도구」 (김강민 교수, 2026년 1학기)

---

## Use Case 선언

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

1. **표지** — 주차/SW/카테고리/작성일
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
