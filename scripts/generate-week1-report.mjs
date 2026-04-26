// Week 1 Linux Installation Report — DOCX generator
// Run: node scripts/generate-week1-report.mjs

import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  PageOrientation,
  Header,
  Footer,
  PageNumber,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  ShadingType,
  LevelFormat,
  convertInchesToTwip,
} from "docx";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { statSync } from "node:fs";

// ──────────────────────────────────────────────────────────────────────────
// Style constants
// ──────────────────────────────────────────────────────────────────────────
const FONT_KR = "맑은 고딕";
const FONT_MONO = "Consolas";

const COLOR = {
  H1: "1F3864",
  H2: "2E75B6",
  TABLE_HEADER_BG: "D9E2F3",
  CODE_BG: "F2F2F2",
  MUTED: "595959",
  ACCENT: "C00000",
};

const A4 = { width: 11906, height: 16838 };
const MARGIN = convertInchesToTwip(1); // 1 inch all sides

const CELL_MARGIN = { top: 100, bottom: 100, left: 140, right: 140 };

const NORMAL_BORDER = {
  top:    { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" },
  left:   { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" },
  right:  { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" },
};

// ──────────────────────────────────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────────────────────────────────
const run = (text, opts = {}) =>
  new TextRun({
    text,
    font: opts.mono ? FONT_MONO : FONT_KR,
    size: opts.size ?? 22, // default 11pt
    bold: opts.bold ?? false,
    italics: opts.italics ?? false,
    color: opts.color,
  });

const para = (text, opts = {}) =>
  new Paragraph({
    spacing: { after: opts.after ?? 120, line: opts.line ?? 320 },
    alignment: opts.alignment,
    indent: opts.indent,
    children: Array.isArray(text)
      ? text
      : [run(text, opts)],
  });

const h1 = (text) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 200, line: 320 },
    children: [
      new TextRun({
        text,
        font: FONT_KR,
        size: 32, // 16pt
        bold: true,
        color: COLOR.H1,
      }),
    ],
  });

const h2 = (text) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 260, after: 140, line: 320 },
    children: [
      new TextRun({
        text,
        font: FONT_KR,
        size: 26, // 13pt
        bold: true,
        color: COLOR.H2,
      }),
    ],
  });

const bullet = (text, level = 0) =>
  new Paragraph({
    numbering: { reference: "khudo-bullets", level },
    spacing: { after: 80, line: 300 },
    children: Array.isArray(text) ? text : [run(text)],
  });

const codeBlock = (lines) =>
  lines.split("\n").map(
    (line) =>
      new Paragraph({
        spacing: { after: 0, line: 280 },
        shading: { type: ShadingType.CLEAR, color: "auto", fill: COLOR.CODE_BG },
        children: [
          new TextRun({
            text: line || " ",
            font: FONT_MONO,
            size: 20, // 10pt
          }),
        ],
      })
  );

// Table cell — content can be string or array of Paragraph
const cell = (content, opts = {}) => {
  const children = Array.isArray(content)
    ? content
    : [
        new Paragraph({
          spacing: { after: 0, line: 280 },
          alignment: opts.alignment,
          children: [
            run(String(content), {
              bold: opts.bold,
              size: opts.size ?? 22,
              color: opts.color,
            }),
          ],
        }),
      ];
  return new TableCell({
    margins: CELL_MARGIN,
    width: opts.width
      ? { size: opts.width, type: WidthType.DXA }
      : undefined,
    shading: opts.fill
      ? { type: ShadingType.CLEAR, color: "auto", fill: opts.fill }
      : undefined,
    verticalAlign: "center",
    children,
  });
};

const headerCell = (text, width) =>
  cell(text, { bold: true, fill: COLOR.TABLE_HEADER_BG, width, alignment: AlignmentType.CENTER });

const buildTable = ({ columnWidths, header, rows }) => {
  const totalWidth = columnWidths.reduce((a, b) => a + b, 0);
  const tableRows = [];
  if (header) {
    tableRows.push(
      new TableRow({
        tableHeader: true,
        children: header.map((t, i) => headerCell(t, columnWidths[i])),
      })
    );
  }
  for (const r of rows) {
    tableRows.push(
      new TableRow({
        children: r.map((c, i) =>
          typeof c === "object" && c !== null && !Array.isArray(c) && c._cell
            ? cell(c.text, { ...c.opts, width: columnWidths[i] })
            : cell(c, { width: columnWidths[i] })
        ),
      })
    );
  }
  return new Table({
    width: { size: totalWidth, type: WidthType.DXA },
    columnWidths,
    borders: NORMAL_BORDER,
    rows: tableRows,
  });
};

// ──────────────────────────────────────────────────────────────────────────
// Document content
// ──────────────────────────────────────────────────────────────────────────

const coverTitle = new Paragraph({
  spacing: { before: 1200, after: 200, line: 360 },
  alignment: AlignmentType.CENTER,
  children: [
    new TextRun({
      text: "Week 1 — 리눅스 체험 보고서",
      font: FONT_KR,
      size: 56, // 28pt
      bold: true,
      color: COLOR.H1,
    }),
  ],
});

const coverSubtitle = new Paragraph({
  spacing: { after: 600, line: 320 },
  alignment: AlignmentType.CENTER,
  children: [
    new TextRun({
      text: "Linux Installation: OrbStack + Ubuntu 24.04 LTS (ARM64)",
      font: FONT_KR,
      size: 28, // 14pt
      color: COLOR.MUTED,
    }),
  ],
});

const metaTable = buildTable({
  columnWidths: [2400, 6600],
  rows: [
    ["과목", "오픈소스 SW 개발방법 및 도구"],
    ["담당 교수", "김강민 교수"],
    ["학기", "2026년 1학기"],
    ["주차", "Week 1"],
    ["대상 SW", "OrbStack + Ubuntu 24.04 LTS (Noble Numbat) ARM64"],
    ["카테고리", "OS / 가상화 (Virtualization & Linux Distribution)"],
    ["작성일", "2026-04-26"],
  ].map(([k, v]) => [
    { _cell: true, text: k, opts: { bold: true, fill: COLOR.TABLE_HEADER_BG } },
    v,
  ]),
});

// 1. Use Case
const useCaseSection = [
  h1("1. Use Case 선언"),
  para("학기 전체 목표:", { bold: true }),
  new Paragraph({
    spacing: { after: 120, line: 320 },
    indent: { left: 360 },
    children: [
      run(
        "“나는 Linux를 풀스택 웹 개발 환경으로 사용하여 KHUDO 플랫폼을 학기 동안 개발한다. 매주 KHUDO 개발에 필요한 SW를 1개씩 도입·체험하며 보고서를 작성한다.”",
        { italics: true, color: COLOR.MUTED }
      ),
    ],
  }),
  para("Week 1 과제:", { bold: true }),
  bullet("M4 MacBook Pro 위에 Linux 가상 환경을 구축한다."),
  bullet("이후 14주 동안 같은 환경에서 KHUDO(경희대 학생용 통합 캠퍼스 라이프 플랫폼)를 개발한다."),
  bullet("KHUDO는 학식 정보 / 학사 일정 / 과제 관리 / Todo 관리 / 통합 대시보드 5개 기능을 갖는다."),
  bullet("기술 스택: Next.js 15 + TypeScript + Tailwind CSS + shadcn/ui + Supabase + Docker + Vercel."),
];

// 2. Environment
const envSection = [
  h1("2. 작업 환경"),
  para("이번 주 작업과 학기 전반에서 사용할 하드웨어/소프트웨어 환경은 다음과 같다."),
  buildTable({
    columnWidths: [2400, 6600],
    header: ["항목", "내용"],
    rows: [
      ["Host 기기", "MacBook Pro (M4 chip, 2024)"],
      ["CPU 아키텍처", "Apple Silicon (ARM64 / aarch64)"],
      ["메모리", "24GB Unified Memory"],
      ["Host OS", "macOS Sequoia"],
      ["가상화 플랫폼", "OrbStack (Apple Virtualization Framework 기반)"],
      ["Guest OS", "Ubuntu 24.04 LTS (Noble Numbat) ARM64"],
      ["Guest 커널", "Linux 6.x ARM64 (OrbStack 제공)"],
      ["기본 셸", "bash 5.x"],
    ],
  }),
];

// 3. Platform choice
const platformSection = [
  h1("3. 가상화 플랫폼 선택 근거"),

  h2("3.1 강의에서 제시된 옵션"),
  para("강의자료에서는 Windows/Intel Mac 사용자를 기준으로 다음 두 가지 가상화 도구가 우선 안내되었다."),
  bullet("VirtualBox — Oracle이 제공하는 무료/오픈소스 Type-2 하이퍼바이저."),
  bullet("VMware Workstation Pro — 상용 가상화 SW (현재 개인 사용자에게는 무료 배포)."),
  para("두 도구 모두 x86_64 환경에서 검증된 표준적인 선택지지만, 본인 환경(M4 Apple Silicon)에서는 그대로 적용하기 어려운 제약이 존재한다."),

  h2("3.2 M4 Apple Silicon에서의 제약"),
  buildTable({
    columnWidths: [3000, 6000],
    header: ["옵션", "M4(ARM64) 환경에서의 한계"],
    rows: [
      ["VirtualBox", "현재 ARM Mac을 공식적으로 지원하지 않으며, ARM 빌드는 개발자 프리뷰 수준으로 안정성이 낮음."],
      ["VMware Workstation Pro", "Workstation Pro 자체는 x86 Windows/Linux 전용이며, Apple Silicon에서는 Fusion(별도 제품)을 사용해야 하고 게스트도 ARM64 배포판으로 제한됨."],
      ["Asahi Linux (베어메탈)", "Apple Silicon용 네이티브 Linux 프로젝트지만 2026-04 기준 M4 칩 지원이 아직 충분하지 않음."],
      ["Docker Desktop", "ARM64 컨테이너 실행은 가능하지만, 본 강의의 “리눅스 설치/체험” 학습 목표(독립된 Linux 사용자 환경 경험)에는 부합하지 않음."],
    ],
  }),

  h2("3.3 OrbStack 선택 이유"),
  para("위 제약을 고려해 본 보고서에서는 OrbStack을 선택했다. OrbStack은 Apple Silicon에 특화된 ARM64 네이티브 가상화/컨테이너 도구이며, 다음 네 가지 이유로 KHUDO 학기 프로젝트의 기반 환경으로 적합하다고 판단했다."),
  bullet([
    run("ARM64 네이티브 동작 ", { bold: true }),
    run("— Apple Virtualization Framework를 직접 사용해 M4 칩에서 가장 빠른 성능을 낸다."),
  ]),
  bullet([
    run("빠른 부팅 ", { bold: true }),
    run("— 풀 VM이지만 컨테이너에 가까운 1–3초 수준의 부팅으로, 매주 환경을 빠르게 켰다 끌 수 있다."),
  ]),
  bullet([
    run("자동 파일 공유 ", { bold: true }),
    run("— macOS의 사용자 홈 디렉터리가 게스트 안에서 /mnt/mac/Users 경로로 자동 마운트되어, 코드를 한 번만 두고 양쪽에서 접근할 수 있다."),
  ]),
  bullet([
    run("개인 사용 무료 ", { bold: true }),
    run("— 학생/개인 개발 용도로는 무료이며, 별도 라이선스 부담이 없다."),
  ]),
];

// 4. Installation
const installSection = [
  h1("4. 설치 과정"),

  h2("4.1 OrbStack 설치"),
  para("Homebrew를 이용해 macOS Host에 OrbStack을 설치했다."),
  ...codeBlock(`# macOS Host 측 (Terminal)
brew install --cask orbstack

# 설치 확인
orbctl version`),

  h2("4.2 Ubuntu 24.04 ARM64 머신 생성"),
  para("OrbStack CLI 한 줄로 Ubuntu 24.04 ARM64 머신을 만든다. 이미지 다운로드와 초기 사용자 셋업이 자동 수행된다."),
  ...codeBlock(`# Ubuntu 24.04 ARM64 머신 생성
orbctl create -a arm64 ubuntu:24.04 khudo-dev

# 머신 상태 확인
orbctl list

# 게스트 셸 진입
orbctl shell khudo-dev`),

  h2("4.3 첫 진입 검증"),
  para("게스트 안에서 배포판/커널/아키텍처를 확인한다."),
  ...codeBlock(`# 배포판 정보
$ lsb_release -a
Distributor ID: Ubuntu
Description:    Ubuntu 24.04 LTS
Release:        24.04
Codename:       noble

# 커널 / 아키텍처
$ uname -a
Linux khudo-dev 6.x.x-orbstack ... aarch64 GNU/Linux

# macOS 홈이 자동 마운트되어 있는지 확인
$ ls /mnt/mac/Users/$(whoami) | head -5`),

  h2("4.4 시스템 업데이트 및 기본 도구"),
  para("KHUDO 개발에 필요한 기본 빌드/네트워크 도구를 설치한다. (Node.js는 W2에서 nvm으로 별도 설치 예정)"),
  ...codeBlock(`sudo apt update && sudo apt -y upgrade
sudo apt -y install \\
    build-essential curl wget git unzip ca-certificates \\
    htop tree jq

# 버전 확인
git --version
curl --version | head -1`),
];

// 5. Issues
const issueSection = [
  h1("5. 발생한 이슈와 해결"),

  h2("5.1 systemd-binfmt.service masked 경고"),
  para("부팅 직후 일부 systemd 유닛이 masked 상태로 표시되었다."),
  ...codeBlock(`systemd-binfmt.service: masked
systemd-binfmt.service: Failed with result 'masked'.`),
  para([
    run("원인: ", { bold: true }),
    run("OrbStack의 Linux 머신은 일반적인 베어메탈/풀 VM이 아닌 컨테이너에 가까운 경량 환경으로, host 측에서 binfmt 처리를 대행하기 때문에 게스트에서는 해당 유닛이 의도적으로 masked 처리되어 있다."),
  ]),
  para([
    run("해결: ", { bold: true }),
    run("실제 동작에 영향이 없는 cosmetic 경고이므로 무시한다. KHUDO 개발(웹 서버·DB·빌드)에 필요한 모든 기능은 정상 작동한다."),
  ]),

  h2("5.2 PATH 환경변수 누락"),
  para("새로 추가한 사용자 로컬 바이너리 경로(예: ~/.local/bin)가 비-로그인 셸에서는 잡히지 않아, 일부 명령어가 not found로 떴다."),
  para([
    run("해결: ", { bold: true }),
    run("~/.bashrc에 PATH 확장을 추가하고 현재 셸에 즉시 반영한다."),
  ]),
  ...codeBlock(`echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc`),
];

// 6. Experience
const expSection = [
  h1("6. 사용 경험"),

  h2("6.1 첫 인상 — 부팅 속도"),
  para("OrbStack에서 Ubuntu 머신은 체감상 1~3초 안에 셸이 떨어졌다. 강의에서 본 VirtualBox 데모(부팅에 수십 초 + 데스크톱 로딩) 대비 압도적으로 빠르며, 사실상 “VM을 띄운다”는 감각보다 “zsh 탭을 하나 새로 연다”에 가까운 경험이었다."),

  h2("6.2 macOS와의 통합성"),
  para("게스트에 들어가자마자 다음과 같이 macOS 사용자 디렉터리가 자동으로 마운트되어 있었다."),
  ...codeBlock(`/mnt/mac/Users/<host-user>/khuOpenSourceProject/oneMonthProject`),
  para("덕분에 macOS 측에서 VS Code로 KHUDO 코드를 열어두고, 동시에 게스트 셸에서 npm/git 명령을 실행할 수 있었다. 학기 내내 “코드는 한 곳에, 실행은 Linux에서”라는 일관된 패턴을 유지할 수 있을 것으로 보인다."),

  h2("6.3 좋았던 점"),
  bullet("ARM64 네이티브 — M4 성능을 100% 활용, 빌드/테스트 체감 속도가 빠름."),
  bullet("자동 파일 공유 — Samba/공유 폴더 설정 없이 macOS 홈이 그대로 보임."),
  bullet("리소스 점유 가시화 — OrbStack 메뉴바 앱에서 게스트의 CPU/메모리 사용량을 실시간으로 볼 수 있음."),
  bullet("스냅샷·삭제가 즉시 — 머신을 통째로 지우고 다시 만드는 사이클이 가벼워, 실험적인 SW 설치를 부담 없이 시도할 수 있음."),

  h2("6.4 아쉬웠던 점"),
  bullet("GUI 데스크톱 부재 — 기본은 헤드리스 환경이라, GNOME/KDE 같은 데스크톱 경험을 보고 싶다면 VMware Fusion/UTM 쪽이 적합하다."),
  bullet("Linux 학습 관점에서의 추상화 — 부팅 과정·디스크 파티셔닝 등 “전통적인 OS 설치” 단계를 직접 경험하지는 못한다."),
  bullet("macOS 종속 — Windows/Linux Host에서는 사용할 수 없어, 팀 단위로 동일한 환경을 강제하기는 어렵다."),
];

// 7. Comparison
const compareSection = [
  h1("7. 대안 비교"),
  para("KHUDO 개발 용도(헤드리스 Linux + 빠른 반복)를 기준으로 4개 후보를 비교한다."),
  buildTable({
    columnWidths: [1800, 1500, 1500, 1500, 1500, 1200],
    header: ["도구", "가격", "M4 지원", "부팅 속도", "GUI 데스크톱", "개발 적합도"],
    rows: [
      ["OrbStack", "개인 무료", "네이티브", "매우 빠름", "△ (헤드리스)", "◎"],
      ["UTM", "무료", "지원", "보통", "○", "○"],
      ["VMware Fusion", "개인 무료", "ARM64만", "느림", "◎", "○"],
      ["VirtualBox", "무료", "△ 프리뷰", "느림", "○", "△"],
    ],
  }),
  para("KHUDO는 웹 백엔드/CLI 중심이므로 GUI 데스크톱은 필요하지 않으며, 매주 SW를 빠르게 켰다 끌 수 있는 부팅 속도가 가장 중요한 기준이었다. 이 기준에서 OrbStack이 최적이다.", { after: 200 }),
];

// 8. Next week
const nextWeekSection = [
  h1("8. 다음 주(Week 2) 계획"),
  para("이번 주에 마련한 Ubuntu 24.04 ARM64 환경 위에 KHUDO의 첫 코드를 올린다."),
  bullet("nvm 설치 및 Node.js LTS(20.x) + 최신 Stable(22.x) 동시 설치."),
  bullet("nvm alias로 KHUDO 기본 Node 버전을 LTS로 고정."),
  bullet("`npx create-next-app@latest khudo --ts --app --tailwind`로 KHUDO Next.js 15 프로젝트 생성."),
  bullet("로컬에서 `npm run dev` 실행 후 macOS 브라우저에서 접속 확인."),
  para("→ 즉, “OS만 있던 W1” → “언어 런타임 + 첫 Next.js 프로젝트가 도는 W2”로 한 단계 전진하는 것이 목표다."),
];

// 9. Conclusion
const conclSection = [
  h1("9. 결론"),
  para("Week 1을 통해 KHUDO 학기 프로젝트의 기반이 되는 Linux 개발 환경(Ubuntu 24.04 LTS ARM64 on OrbStack)을 구축했다. 단순히 “VM을 깔았다”에 그치지 않고:"),
  bullet("M4 Apple Silicon이라는 본인 하드웨어의 제약을 분석하고,"),
  bullet("강의에서 제시된 표준 옵션(VirtualBox/VMware) 대신 OrbStack을 선택한 명확한 근거를 정리했으며,"),
  bullet("앞으로 14주간 도입할 SW들이 모두 동작할 공통 토대를 마련했다."),
  para("이 환경은 학기 마지막 주(W15)까지 동일하게 유지되며, 매주의 SW 보고서는 모두 본 환경 위에서 재현 가능하도록 기록한다."),
];

// 10. References
const refSection = [
  h1("10. 참고 자료"),
  bullet("OrbStack 공식 문서 — https://docs.orbstack.dev"),
  bullet("Ubuntu 24.04 LTS (Noble Numbat) Release Notes — https://discourse.ubuntu.com/t/noble-numbat-release-notes/39890"),
  bullet("Apple Virtualization Framework — https://developer.apple.com/documentation/virtualization"),
  bullet("Asahi Linux M-series 지원 현황 — https://asahilinux.org"),
  bullet("「오픈소스 SW 개발방법 및 도구」 강의자료 (2026-1, 김강민 교수)"),
];

// ──────────────────────────────────────────────────────────────────────────
// Document assembly
// ──────────────────────────────────────────────────────────────────────────
const doc = new Document({
  creator: "KHUDO",
  title: "Week 1 — Linux Installation Report",
  description: "Open Source SW Development Methods and Tools — Week 1",
  styles: {
    default: {
      document: {
        run: { font: FONT_KR, size: 22 },
        paragraph: { spacing: { line: 320 } },
      },
    },
  },
  numbering: {
    config: [
      {
        reference: "khudo-bullets",
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: "•",
            alignment: AlignmentType.LEFT,
            style: {
              paragraph: { indent: { left: 360, hanging: 260 } },
              run: { font: FONT_KR },
            },
          },
          {
            level: 1,
            format: LevelFormat.BULLET,
            text: "◦",
            alignment: AlignmentType.LEFT,
            style: {
              paragraph: { indent: { left: 720, hanging: 260 } },
              run: { font: FONT_KR },
            },
          },
        ],
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          size: { width: A4.width, height: A4.height, orientation: PageOrientation.PORTRAIT },
          margin: { top: MARGIN, right: MARGIN, bottom: MARGIN, left: MARGIN, header: 720, footer: 720 },
        },
      },
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                new TextRun({
                  text: "오픈소스 SW 개발방법 및 도구 — Week 1 보고서",
                  font: FONT_KR,
                  size: 18, // 9pt
                  color: COLOR.MUTED,
                }),
              ],
            }),
          ],
        }),
      },
      footers: {
        default: new Footer({
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({ children: [PageNumber.CURRENT], font: FONT_KR, size: 18, color: COLOR.MUTED }),
                new TextRun({ text: " / ", font: FONT_KR, size: 18, color: COLOR.MUTED }),
                new TextRun({ children: [PageNumber.TOTAL_PAGES], font: FONT_KR, size: 18, color: COLOR.MUTED }),
              ],
            }),
          ],
        }),
      },
      children: [
        coverTitle,
        coverSubtitle,
        metaTable,
        new Paragraph({ children: [run("")], pageBreakBefore: true }),
        ...useCaseSection,
        ...envSection,
        ...platformSection,
        ...installSection,
        ...issueSection,
        ...expSection,
        ...compareSection,
        ...nextWeekSection,
        ...conclSection,
        ...refSection,
      ],
    },
  ],
});

const outPath = resolve(
  "/mnt/mac/Users/tom/khuOpenSourceProject/oneMonthProject/docs/linux-reports/Week1_Linux_Installation_Report.docx"
);
mkdirSync(dirname(outPath), { recursive: true });

const buf = await Packer.toBuffer(doc);
writeFileSync(outPath, buf);

const size = statSync(outPath).size;
console.log(`✓ DOCX generated`);
console.log(`  path : ${outPath}`);
console.log(`  size : ${(size / 1024).toFixed(1)} KB (${size} bytes)`);
