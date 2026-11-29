**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 초파리의 세 전선 — 리만 가설은 어디까지 와 있었나 (리만 가설 연구실 해설 3부)

2026년 11월 증명 소식이 나오기 전, 수학자들은 리만 가설에 어디까지 다가와 있었을까요? 사흘째 아침, 초파리 연구원이 돋보기를 들고 "세 전선"을 브리핑합니다.
초파리의 말은 어렵습니다. 그래서 이번에는 방청석의 **X1·X2·X3가 쉬운 말로 풀어 하루·시아·모아에게** 전합니다. 박사와 주판봇은 응원줄에서 박수만 칩니다.

- 공개 주소: https://adminmrobo.github.io/riemann_frontiers_lab/
- 앞 편: [1부 하루의 첫 브리핑](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [2부 주판봇의 증명 나무](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — 저장소 [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 글 · 안상선 ((주)M-Robo 대표) · 기준 시점 2026-11-26

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 구성
| 파일 | 내용 |
|---|---|
| `index.html` | 목차 · 3줄 상자 · 등장인물(3부 역할) · 대시보드 모음 |
| `frontiers.html` | 프롤로그 + 4장 + 에필로그(세 전선 현황판) + 지식 색인·꾸러미 |
| `assets/part3.js` | 대시보드 5종 (외부 라이브러리 없음) |
| `assets/data.js` | 4장 간격 자료 — `code/make_data.py`가 만든다 |
| `assets/lab.css` · `assets/part3.css` | 1·2부 스타일 + 3부 추가(어려운 말 / 쉬운 말 말풍선, 응원줄, 도장) |
| `assets/chars/` | 캐릭터 표정 그림 (1·2부와 같음) |
| `build/build.py` · `build/common.py` | 페이지 생성기 — `python3 build/build.py` |
| `code/check_frontiers.py` | 페이지 숫자 검산 — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | 원문 대조 기록 · 인포그래픽에서 바로잡은 곳 · 남은 확인 항목 |
| `docs/genspark_pixel/08_part3.txt` | 16비트 픽셀아트 그림 7장 요청문 (받기 전엔 "그림 준비 중" 자리) |

## 흐름과 대시보드
| 장 | 제목 | 초파리(어려운 말) → X1·X2·X3(쉬운 말) | 다음 장으로 묻는 사람 | 대시보드 |
|---|---|---|---|---|
| 프롤로그 | 돋보기를 든 초파리 | "세 갈래 정량적 진전" → 세기·비율·집게 | — | — |
| 1 | 몇 개나 확인했나 | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | 모아 | 확인한 점 관측소 |
| 2 | 줄 위에 선 점은 몇 %인가 | "κ의 하한" → 적어도 몇 %는 줄 위. 46년 8%p, 2026-08 67.2% | 하루 | 비율 진행 막대 |
| 3 | 양쪽에서 조이는 집게 | "드 브라윈–뉴먼 상수" → 데우면 모이는 온도. 0 ≤ Λ ≤ 0.2, 인정되면 0 | 시아 | 집게(캘리퍼스) |
| 4 | 소수와 원자핵 | "짝 상관·GUE" → 점들끼리 거리 두기, 원자 에너지 계단과 사촌 무늬 | — | 간격 바코드 |
| 에필로그 | 세 전선 현황판 | 네 장의 판에 도장 | — | 현황판 |

암호·클레이 상금·정식 인정 절차는 1부, Lean 채점기·커널은 2부로 링크해 넘긴다.

## 바뀐 내역
- 1.0 (2026-11-26): 첫 공개. 인포그래픽과 원문이 다른 곳(67.25%→67.2%, 3조 개→높이 3조·약 12조 개, 하디→셀베르그, 우라늄 GUE→GOE/GUE)을 바로잡고 본문 AI 판단 코너에 반영. 그림 7장은 요청문만 작성.

---

<a id="en"></a>

# The fruit fly's three fronts: how far the Riemann hypothesis had come (Riemann Lab commentary, Part 3)

Before the November 2026 proof announcement, how close had mathematicians come to the Riemann Hypothesis? On day three, the Fruit Fly Researcher picks up a magnifying glass and briefs us on the "three fronts."
The fruit fly's words are hard. So this time, the audience's **X1, X2, and X3 translate them into plain language for Haru, Sia, and Moa**. The Doctor and AbaBot just clap from the cheering line.

- Public address: https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html
- Previous parts: [Part 1, Haru's First Briefing](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Part 2, AbaBot's Proof Tree](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — repository [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · Reference date 2026-11-26

## Language

This series is available in the Korean original and six foreign-language editions.

- To choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. Opening a translated address stays on that edition.
- Append `?lang=en` (or similar) to the address to open directly in that language.
- Language edition files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents
| Files | Content |
|---|---|
| `index.html` | Table of contents · 3-line box · Characters (roles in Part 3) · Dashboard collection |
| `frontiers.html` | Prologue + four chapters + epilogue (three-fronts status board) + knowledge index and bundle |
| `assets/part3.js` | Five dashboards (no external libraries) |
| `assets/data.js` | Chapter 4 spacing data — generated by `code/make_data.py` |
| `assets/lab.css` · `assets/part3.css` | Parts 1 and 2 styles + Part 3 additions (hard-words / plain-words speech bubbles, cheering line, stamps) |
| `assets/chars/` | Character expression images (same as Parts 1 and 2) |
| `build/build.py` · `build/common.py` | Page generator — `python3 build/build.py` |
| `code/check_frontiers.py` | Page number check — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Source comparison notes · corrections made from the infographic · remaining items to verify |
| `docs/genspark_pixel/08_part3.txt` | Request text for seven 16-bit pixel-art images (until they arrive, "image in preparation" placeholders) |

## Flow and dashboards
| Chapter | Title | Fruit fly (hard words) → X1, X2, X3 (plain words) | Who asks the next chapter | Dashboard |
|---|---|---|---|---|
| Prologue | The Fruit Fly with a Magnifying Glass | "Three-pronged quantitative progress" → counts, shares, calipers | — | — |
| 1 | How many did we check? | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Observatory of checked points |
| 2 | What percentage lies on the line? | "Lower bound on κ" → at least this share sits on the line. 8 points in 46 years, 67.2% in 2026-08 | Haru | Progress bar: share |
| 3 | The caliper closing from both sides | "de Bruijn–Newman constant" → the temperature at which things merge when heated. 0 ≤ Λ ≤ 0.2; 0 if the proof is accepted | Sia | Calipers |
| 4 | Primes and atomic nuclei | "Pair correlation · GUE" → points keeping their distance from each other, a cousin of the energy levels of atoms | — | Spacing barcode |
| Epilogue | Three-front status board | Four boards stamped | — | Status board |

Links for the cipher, the Clay prize, and the formal recognition process go to Part 1; the Lean checker and kernel go to Part 2.

## Changes made
- 1.0 (2026-11-26): First public release. Corrected where the infographic differed from the source (67.25% → 67.2%; 3 trillion items → height 3 trillion, about 12 trillion items; Hardy → Selberg; uranium GUE → GOE/GUE) and reflected these in the AI judgment corner of the main text. Seven images: request text only.

---

<a id="zh"></a>

# 果蝇的三条战线——黎曼猜想走到哪一步了（黎曼猜想实验室解说第3部分）

在2026年11月证明消息传出之前，数学家们离黎曼猜想已经走到哪里了？第三天早晨，果蝇研究员拿着放大镜，为大家汇报“三条战线”。
果蝇的话很难懂。因此这次由观众席上的**X1、X2、X3用简单的话**转告给Haru、西娅和茉雅。博士和算盘宝只在助威区鼓掌。

- 公开地址：https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html
- 前篇：[第1部分 Haru的第一次汇报](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [第2部分 算盘宝的证明树](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) —— 仓库 [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 作者：安相善（M-Robo 公司 CEO） · 截至 2026-11-26

## 语言

本系列有韩语原文及6个外语版本可供阅读。

- 选择方法：点击页面顶部菜单的🌐语言选择框，或右下角的🌐横幅进行选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，若浏览器语言为受支持语言，会自动切换到该语言版本。通过译文地址访问则直接打开。
- 在地址末尾加上 `?lang=en` 等参数即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 构成
| 文件 | 内容 |
|---|---|
| `index.html` | 目录 · 三行摘要框 · 登场人物（第3部分角色） · 仪表盘合集 |
| `frontiers.html` | 序章 + 第4章 + 尾声（三条战线现状板）+ 知识索引·资料包 |
| `assets/part3.js` | 5种仪表盘（不使用外部库） |
| `assets/data.js` | 第4章间距数据 —— 由 `code/make_data.py` 生成 |
| `assets/lab.css` · `assets/part3.css` | 第1、2部分样式 + 第3部分追加（难词/易词气泡、助威区、印章） |
| `assets/chars/` | 角色表情图（与第1、2部分相同） |
| `build/build.py` · `build/common.py` | 页面生成器 —— `python3 build/build.py` |
| `code/check_frontiers.py` | 页面数字校验 —— `python3 code/check_frontiers.py`（mpmath） |
| `docs/FACT_CHECK.md` | 原文对照记录 · 信息图中修正之处 · 尚待确认事项 |
| `docs/genspark_pixel/08_part3.txt` | 7张16位像素画图片的请求文本（收到之前显示“图片准备中”占位） |

## 流程与仪表盘
| 章 | 标题 | 果蝇（难词）→ X1·X2·X3（易词） | 向下一章提问的人 | 仪表盘 |
|---|---|---|---|---|
| 序章 | 拿着放大镜的果蝇 | “三个方向的定量进展”→ 数量、比例、卡尺 | — | — |
| 1 | 确认了多少个 | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | 茉雅 | 已确认零点观测站 |
| 2 | 落在线上的零点占多少百分比？ | “κ的下界”→ 至少有百分之几落在线上。46年提升8个百分点，2026-08为67.2% | Haru | 比例进度条 |
| 3 | 从两侧夹紧的卡尺 | “de Bruijn–Newman常数”→ 加热后汇聚的温度。0 ≤ Λ ≤ 0.2，获认可则为0 | 西娅 | 卡尺（游标） |
| 4 | 素数与原子核 | “成对相关·GUE”→ 点与点保持距离，原子能级台阶及其近亲花纹 | — | 间距条码 |
| 尾声 | 三条战线现状板 | 在四张板上盖章 | — | 现状板 |

密码、克雷奖金及正式认可流程见第1部分，Lean评分器与内核见第2部分，将以链接形式引导阅读。

## 修改记录
- 1.0 (2026-11-26): First release. Corrected places where the infographic and the original differed (67.25%→67.2%, 3 trillion points→height 3 trillion / about 12 trillion points, Hardy→Selberg, uranium GUE→GOE/GUE) and reflected them in the AI-judgment notes in the text. The seven figures are only written as request prompts.

---

<a id="ja"></a>

# ショウジョウバエの3つの前線 — リーマン予想はどこまで来ていたか（リーマン予想研究室の解説 第3部）

2026年11月に証明のニュースが出る前、数学者たちはリーマン予想にどこまで近づいていたのでしょうか？3日目の朝、ショウジョウバエ研究員が虫眼鏡を手に「3つの前線」をブリーフィングします。
ショウジョウバエの話は難しいので、今回は傍聴席の**X1・X2・X3がやさしい言葉でハル・シア・モアに伝えます**。博士とアバボットは応援席で拍手するだけです。

- 公開アドレス: https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html
- 前の回: [第1部 ハルの最初のブリーフィング](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [第2部 アバボットの証明の木](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — リポジトリ [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 文・安尚善（株式会社M-Robo 代表）· 基準時点 2026-11-26

## 言語

このシリーズは韓国語の原本と外国語版6つで読めます。

- 選び方: 画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| ファイル | 内容 |
|---|---|
| `index.html` | 目次 · 3行ボックス · 登場人物（第3部の役割） · ダッシュボード集 |
| `frontiers.html` | プロローグ + 4章 + エピローグ（3つの前線の現況板） + 知識索引・パッケージ |
| `assets/part3.js` | ダッシュボード5種（外部ライブラリなし） |
| `assets/data.js` | 4章の間隔データ — `code/make_data.py`が作る |
| `assets/lab.css` · `assets/part3.css` | 第1・2部のスタイル + 第3部の追加（むずかしい言葉／やさしい言葉の吹き出し、応援席、スタンプ） |
| `assets/chars/` | キャラクターの表情画像（第1・2部と同じ） |
| `build/build.py` · `build/common.py` | ページ生成器 — `python3 build/build.py` |
| `code/check_frontiers.py` | ページの数字の検算 — `python3 code/check_frontiers.py`（mpmath） |
| `docs/FACT_CHECK.md` | 原文との照合記録 · インフォグラフィックで直した箇所 · 残っている確認項目 |
| `docs/genspark_pixel/08_part3.txt` | 16ビットのピクセルアート画像7枚の依頼文（受け取るまでは「画像準備中」の場所） |

## 流れとダッシュボード
| 章 | タイトル | ショウジョウバエ（むずかしい言葉） → X1・X2・X3（やさしい言葉） | 次の章へ問いかける人 | ダッシュボード |
|---|---|---|---|---|
| プロローグ | 虫眼鏡を持ったショウジョウバエ | 「3つの方向からの定量的な前進」 → 桁・割合・ノギス | — | — |
| 1 | いくつ確認したか | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | モア | 確認した点の観測所 |
| 2 | 線上の点は何%か | 「κの下限」 → 少なくとも何%は線の上。46年で8%p、2026-08は67.2% | ハル | 割合の進捗バー |
| 3 | 両側から締める挟み | 「ド・ブルイン–ニューマン定数」 → 温めると揃う温度。0 ≤ Λ ≤ 0.2、認められれば0 | シア | ノギス（キャリパー） |
| 4 | 素数と原子核 | 「双相関・GUE」 → 点どうしの距離の取り方、原子のエネルギーの階段と親戚の模様 | — | 間隔バーコード |
| エピローグ | 三つの戦線の現況ボード | 4枚の板にスタンプ | — | 現況板 |

暗号・クレイの賞金・正式な認定手続きは第1部、Lean採点機・カーネルは第2部へのリンクで案内します。

## 変更内容
- 1.0 (2026-11-26): 初公開。インフォグラフィックと原文が違う箇所（67.25%→67.2%、3兆個→高さ3兆・約12兆個、ハーディ→セルバーグ、ウラン GUE→GOE/GUE）を直し、本文のAI判断コーナーに反映。画像7枚は依頼文だけ作成。

---

<a id="uz"></a>

# Meva pashshasining uch jabhasi — Riman gipotezasi qayergacha yetgan edi (Riman gipotezasi laboratoriyasi sharhi, 3-qism)

2026-yil noyabr isboti e'lon qilinishidan oldin matematiklar Riman gipotezasiga qanchalik yaqinlashgan edi? Toʻrtinchi kuni ertalab meva pashshasi tadqiqotchisi bÿtta bÿsh oyna bilan "uch jabhani" tushuntiradi.
Meva pashshasining gapi qiyin. Shuning uchun bu safar tomoshabindagi **X1, X2, X3 ni oddiy tilda Haru, Sia va Moa ga** yetkazadi. Doktor va AbaBot esa tomoshabin qatoridan qarsak chalishadi.

- Ochiq manzil: https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html
- Oldingi qismlar: [1-qism Haruning birinchi brifingi](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [2-qism AbaBotning isbot daraxti](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — ombor [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · hisob sanasi 2026-11-26

## Til

Bu seriya koreys asl nusxasi va 6 ta chet tilidagi nashrda o'qilishi mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreys sahifasiga birinchi marta kirganda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nashrga o'tiladi. Tarjima manzili bilan kirilsa, o'sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Til fayllari `nom.tilkodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tarkib
| Fayllar | Mazmun |
|---|---|
| `index.html` | Mundarija · 3 qatorli quti · qatnashuvchilar (3-qism rollari) · dashboardlar to'plami |
| `frontiers.html` | Prolog + 4-bob + Epilog (uch jabha holat taxtasi) + bilimlar indeksi va to'plam |
| `assets/part3.js` | 5 ta dashboard (tashqi kutubxona yo'q) |
| `assets/data.js` | 4-bob oraliq ma'lumotlari — `code/make_data.py` yaratadi |
| `assets/lab.css` · `assets/part3.css` | 1 va 2-qism uslubi + 3-qism qo'shimchalari (qiyin so'z / oson so'z nutq pufakchalari, shior qatori, muhr) |
| `assets/chars/` | Qahramonlar ifoda rasmlari (1 va 2-qism bilan bir xil) |
| `build/build.py` · `build/common.py` | Sahifa generatori — `python3 build/build.py` |
| `code/check_frontiers.py` | Sahifa raqamlarini tekshirish — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Asl matn bilan solishtirish yozuvi · infografikada tuzatilgan joylar · qolgan tekshiriladigan bandlar |
| `docs/genspark_pixel/08_part3.txt` | 16-bit piksel-art rasmlarning 7 ta so'rov matni (olinmaguncha "rasm tayyorlanmoqda" o'rnida) |

## Oqim va dashboardlar
| Bob | Sarlavha | Meva pashshasi (qiyin so'z) → X1·X2·X3 (oson so'z) | Keyingi bobga savol beradigan kishi | Dashboard |
|---|---|---|---|---|
| Prolog | Lupa ushlagan Meva pashshasi | "Uch yo'nalishdagi miqdoriy yutuqlar" → sanoq, foiz, qisqich | — | — |
| 1 | Necha nuqtani tekshirdik | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Tekshirilgan nuqtalar kuzatuv punkti |
| 2 | Chiziq ustidagi nuqtalar necha foiz | "κ ning quyi chegarasi" → kamida necha foiz chiziq ustida. 46 yilda 8 foiz band, 2026-08 da 67.2% | Haru | Foiz yo'li paneli |
| 3 | Ikki tomondan siqadigan qisqich | "De Bruijn–Newman doimiysi" → isitganda birlashadigan harorat. 0 ≤ Λ ≤ 0.2, tan olinsa 0 | Siya | Qisqich (kaliper) |
| 4 | Tub sonlar va atom yadrosi | "Juft korrelyatsiya · GUE" → nuqtalar orasidagi masofa, atom energiya pog'onalari va qarindosh naqsh | — | Oraliq shtrix-kod |
| Epilog | Uch front holati paneli | To'rt taxtaga muhr | — | Holat taxtasi |

Shifr, Klay mukofoti va rasmiy tan olinish tartibi 1-qismga, Lean tekshiruvchisi va yadro 2-qismga havola orqali yo'naltiriladi.

## O'zgarishlar
- 1.0 (2026-11-26): Birinchi e'lon. Infografika va asl matn farq qilgan joylar (67.25%→67.2%, 3 trillion son→balandlik 3 trillion va taxminan 12 trillion son, Hardy→Selberg, uran GUE→GOE/GUE) tuzatildi va matndagi AI-hukm burchagiga kiritildi. 7 ta rasm uchun faqat so'rov matni yozildi.

---

<a id="ru"></a>

# Три фронта дрозофилы — как далеко продвинулась гипотеза Римана (разбор лаборатории гипотезы Римана, часть 3)

До новости о доказательстве в ноябре 2026 года, насколько математики подошли к гипотезе Римана? Утром третьего дня исследователь-дрозофила с лупой проводит брифинг по «трём фронтам».
Язык дрозофилы сложен. Поэтому на этот раз **X1, X2 и X3 из зала просто объясняют Ха-ру, Сие и Моа**. Доктор и АбаБот аплодируют с болельщицкой скамьи.

- Публичный адрес: https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html
- Предыдущие части: [Часть 1 Первый брифинг Ха-ру](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Часть 2 Дерево доказательств АбаБота](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — репозиторий [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Текст · Ан Сансун (генеральный директор M-Robo) · на 2026-11-26

## Язык

Эта серия доступна в корейском оригинале и в шести зарубежных версиях.

- Как выбрать: в верхнем меню выберите окно 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом входе на корейскую страницу, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Адрес языковой версии открывается сразу.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` и т. п.
- Файлы языковых версий имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Файлы | Содержание |
|---|---|
| `index.html` | Оглавление · трёхстрочный блок · персонажи (роли части 3) · набор панелей |
| `frontiers.html` | Пролог + 4 главы + эпилог (табло трёх фронтов) + указатель знаний и пакет материалов |
| `assets/part3.js` | 5 панелей (без внешних библиотек) |
| `assets/data.js` | Данные главы 4 — создаёт `code/make_data.py` |
| `assets/lab.css` · `assets/part3.css` | Стили частей 1 и 2 + дополнения части 3 (сноски «трудные / простые слова», болельщицкая полоса, печати) |
| `assets/chars/` | Картинки с выражениями персонажей (как в частях 1 и 2) |
| `build/build.py` · `build/common.py` | Генератор страниц — `python3 build/build.py` |
| `code/check_frontiers.py` | Проверка чисел страниц — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Журнал сверки с оригиналом · места, исправленные в инфографике · пункты, которые ещё нужно проверить |
| `docs/genspark_pixel/08_part3.txt` | Запрос на 7 пиксельных картинок в 16 бит (до их получения вместо них «картинка готовится») |

## Ход и панели
| Глава | Название | Дрозофила (трудные слова) → X1, X2, X3 (простые слова) | Кто задаёт вопрос следующей главе | Панель |
|---|---|---|---|---|
| Пролог | Дрозофила с лупой | «Три направления количественного прогресса» → счёт, доли, штангенциркуль | — | — |
| 1 | Сколько точек проверено | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Моа | Обсерватория проверенных точек |
| 2 | Какой процент точек лежит на линии | «Нижняя граница κ» → как минимум столько-то % на линии. За 46 лет 8 п.п., 2026-08 — 67,2% | Хару | Полоса прогресса доли |
| 3 | Клещи, сжимающие с двух сторон | «Константа де Брёйна–Ньюмена» → температура, при которой всё сходится. 0 ≤ Λ ≤ 0,2, при признании — 0 | Сия | Штангенциркуль |
| 4 | Простые числа и ядра атомов | «Парная корреляция и GUE» → точки держатся на расстоянии, родственный узор лестницы атомных энергий | — | Штрихкод интервалов |
| Эпилог | Табло трёх фронтов | Печати на четыре доски | — | Табло |

Шифр, призовые деньги Клея и официальная процедура признания отсылаются к части 1, а проверка в Lean и ядро — к части 2.

## Журнал изменений
- 1.0 (2026-11-26): первый выпуск. Исправлены места, где инфографика расходилась с оригиналом (67,25% → 67,2%; 3 трлн штук → высота 3 трлн и около 12 трлн штук; Харди → Сельберг; уран GUE → GOE/GUE), и это отражено в разделе ИИ-оценок основного текста. Для 7 картинок написан только запрос.

---

<a id="vi"></a>

# Ba mặt trận của ruồi giấm — Giả thuyết Riemann đã tới đâu (Phần 3 bài giải thích phòng nghiên cứu Giả thuyết Riemann)

Trước tin chứng minh tháng 11 năm 2026, các nhà toán học đã tiến gần Giả thuyết Riemann tới đâu? Sáng ngày thứ ba, nhà nghiên cứu Ruồi giấm cầm kính lúp và báo cáo về "ba mặt trận".
Lời của ruồi giấm khó hiểu. Vì vậy lần này **X1, X2, X3 ở khán phòng sẽ nói lại bằng lời dễ hiểu cho Haru, Sia và Moa**. Tiến sĩ và AbaBot chỉ vỗ tay ở dải cổ vũ.

- Địa chỉ công khai: https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html
- Phần trước: [Phần 1 Bản báo cáo đầu tiên của Haru](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Phần 2 Cây chứng minh của AbaBot](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — kho lưu trữ [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Biên soạn: Ahn Sangsun (Giám đốc điều hành M-Robo) · Thời điểm tham chiếu 2026-11-26

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 chọn ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Tệp | Nội dung |
|---|---|
| `index.html` | Mục lục · hộp 3 dòng · nhân vật (vai trò trong Phần 3) · tập hợp bảng điều khiển |
| `frontiers.html` | Mở đầu + 4 chương + hậu kỳ (bảng tình hình ba mặt trận) + chỉ mục tri thức · gói tài liệu |
| `assets/part3.js` | 5 bảng điều khiển (không dùng thư viện ngoài) |
| `assets/data.js` | Dữ liệu Chương 4 — do `code/make_data.py` tạo ra |
| `assets/lab.css` · `assets/part3.css` | Kiểu của Phần 1–2 + bổ sung Phần 3 (bong bóng từ khó / dễ, dải cổ vũ, con dấu) |
| `assets/chars/` | Tranh biểu cảm nhân vật (giống Phần 1–2) |
| `build/build.py` · `build/common.py` | Bộ tạo trang — `python3 build/build.py` |
| `code/check_frontiers.py` | Kiểm tra số liệu trang — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Ghi chép đối chiếu bản gốc · chỗ đã sửa trong infographic · mục còn cần xác nhận |
| `docs/genspark_pixel/08_part3.txt` | Yêu cầu 7 bức tranh pixel art 16-bit (trước khi nhận được, hiển thị "đang chuẩn bị tranh") |

## Luồng và bảng điều khiển
| Chương | Tiêu đề | Ruồi giấm (từ khó) → X1·X2·X3 (từ dễ) | Người hỏi sang chương sau | Bảng điều khiển |
|---|---|---|---|---|
| Mở đầu | Ruồi giấm cầm kính lúp | "Tiến bộ định lượng theo ba hướng" → số lượng, tỷ lệ, compa | — | — |
| 1 | Đã kiểm tra bao nhiêu điểm | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Đài quan sát các điểm đã kiểm tra |
| 2 | Bao nhiêu phần trăm điểm nằm trên vạch | "Cận dưới của κ" → ít nhất bao nhiêu phần trăm nằm trên vạch. 46 năm tăng 8 điểm phần trăm, 2026-08 là 67,2% | Haru | Thanh tiến độ tỷ lệ |
| 3 | Compa kẹp từ hai phía | "Hằng số de Bruijn–Newman" → nhiệt độ mà các nghiệm dồn lại khi nung. 0 ≤ Λ ≤ 0,2, nếu được chấp nhận thì bằng 0 | Sia | Compa (thước cặp) |
| 4 | Số nguyên tố và hạt nhân nguyên tử | "Tương quan cặp · GUE" → các điểm giữ khoảng cách với nhau, họa tiết giống bậc năng lượng nguyên tử | — | Mã vạch khoảng cách |
| Hậu kỳ | Bảng tình hình ba mặt trận | Con dấu trên bốn tấm bảng | — | Bảng tình hình |

Mật mã, tiền thưởng Clay và thủ tục công nhận chính thức được liên kết sang Phần 1; bộ chấm Lean và nhân (kernel) được liên kết sang Phần 2.

## Nội dung đã thay đổi
- 1.0 (2026-11-26): Bản đầu tiên công bố. Sửa các chỗ khác nhau giữa infographic và bản gốc (67,25%→67,2%, 3 nghìn tỷ điểm→độ cao 3 nghìn tỷ và khoảng 12 nghìn tỷ điểm, Hardy→Selberg, GUE→GOE/GUE cho ma trận ngẫu nhiên uranium) và phản ánh vào mục phán đoán AI trong bài. Bảy hình minh họa chỉ viết yêu cầu.

---

<a id="en"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# The fruit fly's three fronts: how far the Riemann hypothesis had come (Riemann Lab commentary, Part 3)

Before the November 2026 proof news, how close had mathematicians come to the Riemann Hypothesis? On the third morning, the Fruit Fly Researcher picks up a magnifying glass and briefs us on the "three fronts."
The fruit fly's words are hard. So this time, the audience's **X1, X2, and X3 translate them into plain language for Haru, Sia, and Moa**. The Doctor and AbaBot just clap from the cheering line.

- Public address: https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html
- Previous parts: [Part 1, Haru's First Briefing](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Part 2, AbaBot's Proof Tree](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — repository [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · Reference date 2026-11-26

## Language

This series is available in the Korean original and six foreign-language editions.

- To choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. Opening a translated address stays on that edition.
- Append `?lang=en` (or similar) to the address to open directly in that language.
- Language edition files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents
| Files | Content |
|---|---|
| `index.html` | Table of contents · 3-line box · Characters (roles in Part 3) · Dashboard collection |
| `frontiers.html` | Prologue + four chapters + epilogue (three-fronts status board) + knowledge index and bundle |
| `assets/part3.js` | Five dashboards (no external libraries) |
| `assets/data.js` | Chapter 4 spacing data — generated by `code/make_data.py` |
| `assets/lab.css` · `assets/part3.css` | Parts 1 and 2 styles + Part 3 additions (hard-words / plain-words speech bubbles, cheering line, stamps) |
| `assets/chars/` | Character expression images (same as Parts 1 and 2) |
| `build/build.py` · `build/common.py` | Page generator — `python3 build/build.py` |
| `code/check_frontiers.py` | Page number check — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Source comparison notes · corrections made from the infographic · remaining items to verify |
| `docs/genspark_pixel/08_part3.txt` | Request text for seven 16-bit pixel-art images (until they arrive, "image in preparation" placeholders) |

## Flow and dashboards
| Chapter | Title | Fruit fly (hard words) → X1, X2, X3 (plain words) | Who asks the next chapter | Dashboard |
|---|---|---|---|---|
| Prologue | The Fruit Fly with a Magnifying Glass | "Three-pronged quantitative progress" → counts, shares, calipers | — | — |
| 1 | How many did we check? | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Observatory of checked points |
| 2 | What percentage lies on the line? | "Lower bound on κ" → at least this share sits on the line. 8 points in 46 years, 67.2% in 2026-08 | Haru | Progress bar: share |
| 3 | The caliper closing from both sides | "de Bruijn–Newman constant" → the temperature at which things merge when heated. 0 ≤ Λ ≤ 0.2; 0 if the proof is accepted | Sia | Calipers |
| 4 | Primes and atomic nuclei | "Pair correlation · GUE" → points keeping their distance from each other, a cousin of the energy levels of atoms | — | Spacing barcode |
| Epilogue | Three-front status board | Four boards stamped | — | Status board |

Links for the cipher, the Clay prize, and the formal recognition process go to Part 1; the Lean checker and kernel go to Part 2.

## Changes made
- 1.0 (2026-11-26): First public release. Corrected where the infographic differed from the source (67.25% → 67.2%; 3 trillion items → height 3 trillion, about 12 trillion items; Hardy → Selberg; uranium GUE → GOE/GUE) and reflected these in the AI judgment corner of the main text. Seven images: request text only.

---

<a id="en"></a>

# The fruit fly's three fronts: how far the Riemann hypothesis had come (Riemann Lab commentary, Part 3)

Before the November 2026 proof announcement, how close had mathematicians come to the Riemann Hypothesis? On day three, the Fruit Fly Researcher picks up a magnifying glass and briefs us on the "three fronts."
The fruit fly's words are hard. So this time, the audience's **X1, X2, and X3 translate them into plain language for Haru, Sia, and Moa**. The Doctor and AbaBot just clap from the cheering line.

- Public address: https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html
- Previous parts: [Part 1, Haru's First Briefing](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Part 2, AbaBot's Proof Tree](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — repository [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · Reference date 2026-11-26

## Language

This series is available in the Korean original and six foreign-language editions.

- To choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. Opening a translated address stays on that edition.
- Append `?lang=en` (or similar) to the address to open directly in that language.
- Language edition files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents
| Files | Content |
|---|---|
| `index.html` | Table of contents · 3-line box · Characters (roles in Part 3) · Dashboard collection |
| `frontiers.html` | Prologue + four chapters + epilogue (three-fronts status board) + knowledge index and bundle |
| `assets/part3.js` | Five dashboards (no external libraries) |
| `assets/data.js` | Chapter 4 spacing data — generated by `code/make_data.py` |
| `assets/lab.css` · `assets/part3.css` | Parts 1 and 2 styles + Part 3 additions (hard-words / plain-words speech bubbles, cheering line, stamps) |
| `assets/chars/` | Character expression images (same as Parts 1 and 2) |
| `build/build.py` · `build/common.py` | Page generator — `python3 build/build.py` |
| `code/check_frontiers.py` | Page number check — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Source comparison notes · corrections made from the infographic · remaining items to verify |
| `docs/genspark_pixel/08_part3.txt` | Request text for seven 16-bit pixel-art images (until they arrive, "image in preparation" placeholders) |

## Flow and dashboards
| Chapter | Title | Fruit fly (hard words) → X1, X2, X3 (plain words) | Who asks the next chapter | Dashboard |
|---|---|---|---|---|
| Prologue | The Fruit Fly with a Magnifying Glass | "Three-pronged quantitative progress" → counts, shares, calipers | — | — |
| 1 | How many did we check? | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Observatory of checked points |
| 2 | What percentage lies on the line? | "Lower bound on κ" → at least this share sits on the line. 8 points in 46 years, 67.2% in 2026-08 | Haru | Progress bar: share |
| 3 | The caliper closing from both sides | "de Bruijn–Newman constant" → the temperature at which things merge when heated. 0 ≤ Λ ≤ 0.2; 0 if the proof is accepted | Sia | Calipers |
| 4 | Primes and atomic nuclei | "Pair correlation · GUE" → points keeping their distance from each other, a cousin of the energy levels of atoms | — | Spacing barcode |
| Epilogue | Three-front status board | Four boards stamped | — | Status board |

Links for the cipher, the Clay prize, and the formal recognition process go to Part 1; the Lean checker and kernel go to Part 2.

## Changes made
- 1.0 (2026-11-26): First public release. Corrected where the infographic differed from the source (67.25% → 67.2%; 3 trillion items → height 3 trillion, about 12 trillion items; Hardy → Selberg; uranium GUE → GOE/GUE) and reflected these in the AI judgment corner of the main text. Seven images: request text only.

---

<a id="zh"></a>

# 果蝇的三条战线——黎曼猜想走到哪一步了（黎曼猜想实验室解说第3部分）

在2026年11月证明消息传出之前，数学家们离黎曼猜想已经走到哪里了？第三天早晨，果蝇研究员拿着放大镜，为大家汇报“三条战线”。
果蝇的话很难懂。因此这次由观众席上的**X1、X2、X3用简单的话**转告给Haru、西娅和茉雅。博士和算盘宝只在助威区鼓掌。

- 公开地址：https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html
- 前篇：[第1部分 Haru的第一次汇报](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [第2部分 算盘宝的证明树](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) —— 仓库 [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 作者：安相善（M-Robo 公司 CEO） · 截至 2026-11-26

## 语言

本系列有韩语原文及6个外语版本可供阅读。

- 选择方法：点击页面顶部菜单的🌐语言选择框，或右下角的🌐横幅进行选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，若浏览器语言为受支持语言，会自动切换到该语言版本。通过译文地址访问则直接打开。
- 在地址末尾加上 `?lang=en` 等参数即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 构成
| 文件 | 内容 |
|---|---|
| `index.html` | 目录 · 三行摘要框 · 登场人物（第3部分角色） · 仪表盘合集 |
| `frontiers.html` | 序章 + 第4章 + 尾声（三条战线现状板）+ 知识索引·资料包 |
| `assets/part3.js` | 5种仪表盘（不使用外部库） |
| `assets/data.js` | 第4章间距数据 —— 由 `code/make_data.py` 生成 |
| `assets/lab.css` · `assets/part3.css` | 第1、2部分样式 + 第3部分追加（难词/易词气泡、助威区、印章） |
| `assets/chars/` | 角色表情图（与第1、2部分相同） |
| `build/build.py` · `build/common.py` | 页面生成器 —— `python3 build/build.py` |
| `code/check_frontiers.py` | 页面数字校验 —— `python3 code/check_frontiers.py`（mpmath） |
| `docs/FACT_CHECK.md` | 原文对照记录 · 信息图中修正之处 · 尚待确认事项 |
| `docs/genspark_pixel/08_part3.txt` | 7张16位像素画图片的请求文本（收到之前显示“图片准备中”占位） |

## 流程与仪表盘
| 章 | 标题 | 果蝇（难词）→ X1·X2·X3（易词） | 向下一章提问的人 | 仪表盘 |
|---|---|---|---|---|
| 序章 | 拿着放大镜的果蝇 | “三个方向的定量进展”→ 数量、比例、卡尺 | — | — |
| 1 | 确认了多少个 | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | 茉雅 | 已确认零点观测站 |
| 2 | 落在线上的零点占多少百分比？ | “κ的下界”→ 至少有百分之几落在线上。46年提升8个百分点，2026-08为67.2% | Haru | 比例进度条 |
| 3 | 从两侧夹紧的卡尺 | “de Bruijn–Newman常数”→ 加热后汇聚的温度。0 ≤ Λ ≤ 0.2，获认可则为0 | 西娅 | 卡尺（游标） |
| 4 | 素数与原子核 | “成对相关·GUE”→ 点与点保持距离，原子能级台阶及其近亲花纹 | — | 间距条码 |
| 尾声 | 三条战线现状板 | 在四张板上盖章 | — | 现状板 |

密码、克雷奖金及正式认可流程见第1部分，Lean评分器与内核见第2部分，将以链接形式引导阅读。

## 修改记录
- 1.0 (2026-11-26): First release. Corrected places where the infographic and the original differed (67.25%→67.2%, 3 trillion points→height 3 trillion / about 12 trillion points, Hardy→Selberg, uranium GUE→GOE/GUE) and reflected them in the AI-judgment notes in the text. The seven figures are only written as request prompts.

---

<a id="ja"></a>

# ショウジョウバエの3つの前線 — リーマン予想はどこまで来ていたか（リーマン予想研究室の解説 第3部）

2026年11月に証明のニュースが出る前、数学者たちはリーマン予想にどこまで近づいていたのでしょうか？3日目の朝、ショウジョウバエ研究員が虫眼鏡を手に「3つの前線」をブリーフィングします。
ショウジョウバエの話は難しいので、今回は傍聴席の**X1・X2・X3がやさしい言葉でハル・シア・モアに伝えます**。博士とアバボットは応援席で拍手するだけです。

- 公開アドレス: https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html
- 前の回: [第1部 ハルの最初のブリーフィング](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [第2部 アバボットの証明の木](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — リポジトリ [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 文・安尚善（株式会社M-Robo 代表）· 基準時点 2026-11-26

## 言語

このシリーズは韓国語の原本と外国語版6つで読めます。

- 選び方: 画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| ファイル | 内容 |
|---|---|
| `index.html` | 目次 · 3行ボックス · 登場人物（第3部の役割） · ダッシュボード集 |
| `frontiers.html` | プロローグ + 4章 + エピローグ（3つの前線の現況板） + 知識索引・パッケージ |
| `assets/part3.js` | ダッシュボード5種（外部ライブラリなし） |
| `assets/data.js` | 4章の間隔データ — `code/make_data.py`が作る |
| `assets/lab.css` · `assets/part3.css` | 第1・2部のスタイル + 第3部の追加（むずかしい言葉／やさしい言葉の吹き出し、応援席、スタンプ） |
| `assets/chars/` | キャラクターの表情画像（第1・2部と同じ） |
| `build/build.py` · `build/common.py` | ページ生成器 — `python3 build/build.py` |
| `code/check_frontiers.py` | ページの数字の検算 — `python3 code/check_frontiers.py`（mpmath） |
| `docs/FACT_CHECK.md` | 原文との照合記録 · インフォグラフィックで直した箇所 · 残っている確認項目 |
| `docs/genspark_pixel/08_part3.txt` | 16ビットのピクセルアート画像7枚の依頼文（受け取るまでは「画像準備中」の場所） |

## 流れとダッシュボード
| 章 | タイトル | ショウジョウバエ（むずかしい言葉） → X1・X2・X3（やさしい言葉） | 次の章へ問いかける人 | ダッシュボード |
|---|---|---|---|---|
| プロローグ | 虫眼鏡を持ったショウジョウバエ | 「3つの方向からの定量的な前進」 → 桁・割合・ノギス | — | — |
| 1 | いくつ確認したか | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | モア | 確認した点の観測所 |
| 2 | 線上の点は何%か | 「κの下限」 → 少なくとも何%は線の上。46年で8%p、2026-08は67.2% | ハル | 割合の進捗バー |
| 3 | 両側から締める挟み | 「ド・ブルイン–ニューマン定数」 → 温めると揃う温度。0 ≤ Λ ≤ 0.2、認められれば0 | シア | ノギス（キャリパー） |
| 4 | 素数と原子核 | 「双相関・GUE」 → 点どうしの距離の取り方、原子のエネルギーの階段と親戚の模様 | — | 間隔バーコード |
| エピローグ | 三つの戦線の現況ボード | 4枚の板にスタンプ | — | 現況板 |

暗号・クレイの賞金・正式な認定手続きは第1部、Lean採点機・カーネルは第2部へのリンクで案内します。

## 変更内容
- 1.0 (2026-11-26): 初公開。インフォグラフィックと原文が違う箇所（67.25%→67.2%、3兆個→高さ3兆・約12兆個、ハーディ→セルバーグ、ウラン GUE→GOE/GUE）を直し、本文のAI判断コーナーに反映。画像7枚は依頼文だけ作成。

---

<a id="uz"></a>

# Meva pashshasining uch jabhasi — Riman gipotezasi qayergacha yetgan edi (Riman gipotezasi laboratoriyasi sharhi, 3-qism)

2026-yil noyabr isboti e'lon qilinishidan oldin matematiklar Riman gipotezasiga qanchalik yaqinlashgan edi? Toʻrtinchi kuni ertalab meva pashshasi tadqiqotchisi bÿtta bÿsh oyna bilan "uch jabhani" tushuntiradi.
Meva pashshasining gapi qiyin. Shuning uchun bu safar tomoshabindagi **X1, X2, X3 ni oddiy tilda Haru, Sia va Moa ga** yetkazadi. Doktor va AbaBot esa tomoshabin qatoridan qarsak chalishadi.

- Ochiq manzil: https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html
- Oldingi qismlar: [1-qism Haruning birinchi brifingi](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [2-qism AbaBotning isbot daraxti](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — ombor [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · hisob sanasi 2026-11-26

## Til

Bu seriya koreys asl nusxasi va 6 ta chet tilidagi nashrda o'qilishi mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreys sahifasiga birinchi marta kirganda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nashrga o'tiladi. Tarjima manzili bilan kirilsa, o'sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Til fayllari `nom.tilkodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tarkib
| Fayllar | Mazmun |
|---|---|
| `index.html` | Mundarija · 3 qatorli quti · qatnashuvchilar (3-qism rollari) · dashboardlar to'plami |
| `frontiers.html` | Prolog + 4-bob + Epilog (uch jabha holat taxtasi) + bilimlar indeksi va to'plam |
| `assets/part3.js` | 5 ta dashboard (tashqi kutubxona yo'q) |
| `assets/data.js` | 4-bob oraliq ma'lumotlari — `code/make_data.py` yaratadi |
| `assets/lab.css` · `assets/part3.css` | 1 va 2-qism uslubi + 3-qism qo'shimchalari (qiyin so'z / oson so'z nutq pufakchalari, shior qatori, muhr) |
| `assets/chars/` | Qahramonlar ifoda rasmlari (1 va 2-qism bilan bir xil) |
| `build/build.py` · `build/common.py` | Sahifa generatori — `python3 build/build.py` |
| `code/check_frontiers.py` | Sahifa raqamlarini tekshirish — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Asl matn bilan solishtirish yozuvi · infografikada tuzatilgan joylar · qolgan tekshiriladigan bandlar |
| `docs/genspark_pixel/08_part3.txt` | 16-bit piksel-art rasmlarning 7 ta so'rov matni (olinmaguncha "rasm tayyorlanmoqda" o'rnida) |

## Oqim va dashboardlar
| Bob | Sarlavha | Meva pashshasi (qiyin so'z) → X1·X2·X3 (oson so'z) | Keyingi bobga savol beradigan kishi | Dashboard |
|---|---|---|---|---|
| Prolog | Lupa ushlagan Meva pashshasi | "Uch yo'nalishdagi miqdoriy yutuqlar" → sanoq, foiz, qisqich | — | — |
| 1 | Necha nuqtani tekshirdik | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Tekshirilgan nuqtalar kuzatuv punkti |
| 2 | Chiziq ustidagi nuqtalar necha foiz | "κ ning quyi chegarasi" → kamida necha foiz chiziq ustida. 46 yilda 8 foiz band, 2026-08 da 67.2% | Haru | Foiz yo'li paneli |
| 3 | Ikki tomondan siqadigan qisqich | "De Bruijn–Newman doimiysi" → isitganda birlashadigan harorat. 0 ≤ Λ ≤ 0.2, tan olinsa 0 | Siya | Qisqich (kaliper) |
| 4 | Tub sonlar va atom yadrosi | "Juft korrelyatsiya · GUE" → nuqtalar orasidagi masofa, atom energiya pog'onalari va qarindosh naqsh | — | Oraliq shtrix-kod |
| Epilog | Uch front holati paneli | To'rt taxtaga muhr | — | Holat taxtasi |

Shifr, Klay mukofoti va rasmiy tan olinish tartibi 1-qismga, Lean tekshiruvchisi va yadro 2-qismga havola orqali yo'naltiriladi.

## O'zgarishlar
- 1.0 (2026-11-26): Birinchi e'lon. Infografika va asl matn farq qilgan joylar (67.25%→67.2%, 3 trillion son→balandlik 3 trillion va taxminan 12 trillion son, Hardy→Selberg, uran GUE→GOE/GUE) tuzatildi va matndagi AI-hukm burchagiga kiritildi. 7 ta rasm uchun faqat so'rov matni yozildi.

---

<a id="ru"></a>

# Три фронта дрозофилы — как далеко продвинулась гипотеза Римана (разбор лаборатории гипотезы Римана, часть 3)

До новости о доказательстве в ноябре 2026 года, насколько математики подошли к гипотезе Римана? Утром третьего дня исследователь-дрозофила с лупой проводит брифинг по «трём фронтам».
Язык дрозофилы сложен. Поэтому на этот раз **X1, X2 и X3 из зала просто объясняют Ха-ру, Сие и Моа**. Доктор и АбаБот аплодируют с болельщицкой скамьи.

- Публичный адрес: https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html
- Предыдущие части: [Часть 1 Первый брифинг Ха-ру](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Часть 2 Дерево доказательств АбаБота](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — репозиторий [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Текст · Ан Сансун (генеральный директор M-Robo) · на 2026-11-26

## Язык

Эта серия доступна в корейском оригинале и в шести зарубежных версиях.

- Как выбрать: в верхнем меню выберите окно 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом входе на корейскую страницу, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Адрес языковой версии открывается сразу.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` и т. п.
- Файлы языковых версий имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Файлы | Содержание |
|---|---|
| `index.html` | Оглавление · трёхстрочный блок · персонажи (роли части 3) · набор панелей |
| `frontiers.html` | Пролог + 4 главы + эпилог (табло трёх фронтов) + указатель знаний и пакет материалов |
| `assets/part3.js` | 5 панелей (без внешних библиотек) |
| `assets/data.js` | Данные главы 4 — создаёт `code/make_data.py` |
| `assets/lab.css` · `assets/part3.css` | Стили частей 1 и 2 + дополнения части 3 (сноски «трудные / простые слова», болельщицкая полоса, печати) |
| `assets/chars/` | Картинки с выражениями персонажей (как в частях 1 и 2) |
| `build/build.py` · `build/common.py` | Генератор страниц — `python3 build/build.py` |
| `code/check_frontiers.py` | Проверка чисел страниц — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Журнал сверки с оригиналом · места, исправленные в инфографике · пункты, которые ещё нужно проверить |
| `docs/genspark_pixel/08_part3.txt` | Запрос на 7 пиксельных картинок в 16 бит (до их получения вместо них «картинка готовится») |

## Ход и панели
| Глава | Название | Дрозофила (трудные слова) → X1, X2, X3 (простые слова) | Кто задаёт вопрос следующей главе | Панель |
|---|---|---|---|---|
| Пролог | Дрозофила с лупой | «Три направления количественного прогресса» → счёт, доли, штангенциркуль | — | — |
| 1 | Сколько точек проверено | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Моа | Обсерватория проверенных точек |
| 2 | Какой процент точек лежит на линии | «Нижняя граница κ» → как минимум столько-то % на линии. За 46 лет 8 п.п., 2026-08 — 67,2% | Хару | Полоса прогресса доли |
| 3 | Клещи, сжимающие с двух сторон | «Константа де Брёйна–Ньюмена» → температура, при которой всё сходится. 0 ≤ Λ ≤ 0,2, при признании — 0 | Сия | Штангенциркуль |
| 4 | Простые числа и ядра атомов | «Парная корреляция и GUE» → точки держатся на расстоянии, родственный узор лестницы атомных энергий | — | Штрихкод интервалов |
| Эпилог | Табло трёх фронтов | Печати на четыре доски | — | Табло |

Шифр, призовые деньги Клея и официальная процедура признания отсылаются к части 1, а проверка в Lean и ядро — к части 2.

## Журнал изменений
- 1.0 (2026-11-26): первый выпуск. Исправлены места, где инфографика расходилась с оригиналом (67,25% → 67,2%; 3 трлн штук → высота 3 трлн и около 12 трлн штук; Харди → Сельберг; уран GUE → GOE/GUE), и это отражено в разделе ИИ-оценок основного текста. Для 7 картинок написан только запрос.

---

<a id="vi"></a>

# Ba mặt trận của ruồi giấm — Giả thuyết Riemann đã tới đâu (Phần 3 bài giải thích phòng nghiên cứu Giả thuyết Riemann)

Trước tin chứng minh tháng 11 năm 2026, các nhà toán học đã tiến gần Giả thuyết Riemann tới đâu? Sáng ngày thứ ba, nhà nghiên cứu Ruồi giấm cầm kính lúp và báo cáo về "ba mặt trận".
Lời của ruồi giấm khó hiểu. Vì vậy lần này **X1, X2, X3 ở khán phòng sẽ nói lại bằng lời dễ hiểu cho Haru, Sia và Moa**. Tiến sĩ và AbaBot chỉ vỗ tay ở dải cổ vũ.

- Địa chỉ công khai: https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html
- Phần trước: [Phần 1 Bản báo cáo đầu tiên của Haru](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Phần 2 Cây chứng minh của AbaBot](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — kho lưu trữ [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Biên soạn: Ahn Sangsun (Giám đốc điều hành M-Robo) · Thời điểm tham chiếu 2026-11-26

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 chọn ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Tệp | Nội dung |
|---|---|
| `index.html` | Mục lục · hộp 3 dòng · nhân vật (vai trò trong Phần 3) · tập hợp bảng điều khiển |
| `frontiers.html` | Mở đầu + 4 chương + hậu kỳ (bảng tình hình ba mặt trận) + chỉ mục tri thức · gói tài liệu |
| `assets/part3.js` | 5 bảng điều khiển (không dùng thư viện ngoài) |
| `assets/data.js` | Dữ liệu Chương 4 — do `code/make_data.py` tạo ra |
| `assets/lab.css` · `assets/part3.css` | Kiểu của Phần 1–2 + bổ sung Phần 3 (bong bóng từ khó / dễ, dải cổ vũ, con dấu) |
| `assets/chars/` | Tranh biểu cảm nhân vật (giống Phần 1–2) |
| `build/build.py` · `build/common.py` | Bộ tạo trang — `python3 build/build.py` |
| `code/check_frontiers.py` | Kiểm tra số liệu trang — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Ghi chép đối chiếu bản gốc · chỗ đã sửa trong infographic · mục còn cần xác nhận |
| `docs/genspark_pixel/08_part3.txt` | Yêu cầu 7 bức tranh pixel art 16-bit (trước khi nhận được, hiển thị "đang chuẩn bị tranh") |

## Luồng và bảng điều khiển
| Chương | Tiêu đề | Ruồi giấm (từ khó) → X1·X2·X3 (từ dễ) | Người hỏi sang chương sau | Bảng điều khiển |
|---|---|---|---|---|
| Mở đầu | Ruồi giấm cầm kính lúp | "Tiến bộ định lượng theo ba hướng" → số lượng, tỷ lệ, compa | — | — |
| 1 | Đã kiểm tra bao nhiêu điểm | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Đài quan sát các điểm đã kiểm tra |
| 2 | Bao nhiêu phần trăm điểm nằm trên vạch | "Cận dưới của κ" → ít nhất bao nhiêu phần trăm nằm trên vạch. 46 năm tăng 8 điểm phần trăm, 2026-08 là 67,2% | Haru | Thanh tiến độ tỷ lệ |
| 3 | Compa kẹp từ hai phía | "Hằng số de Bruijn–Newman" → nhiệt độ mà các nghiệm dồn lại khi nung. 0 ≤ Λ ≤ 0,2, nếu được chấp nhận thì bằng 0 | Sia | Compa (thước cặp) |
| 4 | Số nguyên tố và hạt nhân nguyên tử | "Tương quan cặp · GUE" → các điểm giữ khoảng cách với nhau, họa tiết giống bậc năng lượng nguyên tử | — | Mã vạch khoảng cách |
| Hậu kỳ | Bảng tình hình ba mặt trận | Con dấu trên bốn tấm bảng | — | Bảng tình hình |

Mật mã, tiền thưởng Clay và thủ tục công nhận chính thức được liên kết sang Phần 1; bộ chấm Lean và nhân (kernel) được liên kết sang Phần 2.

## Nội dung đã thay đổi
- 1.0 (2026-11-26): Bản đầu tiên công bố. Sửa các chỗ khác nhau giữa infographic và bản gốc (67,25%→67,2%, 3 nghìn tỷ điểm→độ cao 3 nghìn tỷ và khoảng 12 nghìn tỷ điểm, Hardy→Selberg, GUE→GOE/GUE cho ma trận ngẫu nhiên uranium) và phản ánh vào mục phán đoán AI trong bài. Bảy hình minh họa chỉ viết yêu cầu.

---

<a id="zh"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 果蝇的三条战线——黎曼猜想走到哪一步了（黎曼猜想实验室解说第3部分）

在2026年11月证明消息传出之前，数学家们离黎曼猜想已经走到哪里了？第三天早晨，果蝇研究员拿着放大镜，为大家汇报“三条战线”。
果蝇的话很难懂。因此这次由观众席上的**X1、X2、X3用简单的话**转告给Haru、西娅和茉雅。博士和算盘宝只在助威区鼓掌。

- 公开地址：https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html
- 前篇：[第1部分 Haru的第一次汇报](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [第2部分 算盘宝的证明树](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) —— 仓库 [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 作者：安相善（M-Robo 公司 CEO） · 截至 2026-11-26

## 语言

本系列有韩语原文及6个外语版本可供阅读。

- 选择方法：点击页面顶部菜单的🌐语言选择框，或右下角的🌐横幅进行选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，若浏览器语言为受支持语言，会自动切换到该语言版本。通过译文地址访问则直接打开。
- 在地址末尾加上 `?lang=en` 等参数即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 构成
| 文件 | 内容 |
|---|---|
| `index.html` | 目录 · 三行摘要框 · 登场人物（第3部分角色） · 仪表盘合集 |
| `frontiers.html` | 序章 + 第4章 + 尾声（三条战线现状板）+ 知识索引·资料包 |
| `assets/part3.js` | 5种仪表盘（不使用外部库） |
| `assets/data.js` | 第4章间距数据 —— 由 `code/make_data.py` 生成 |
| `assets/lab.css` · `assets/part3.css` | 第1、2部分样式 + 第3部分追加（难词/易词气泡、助威区、印章） |
| `assets/chars/` | 角色表情图（与第1、2部分相同） |
| `build/build.py` · `build/common.py` | 页面生成器 —— `python3 build/build.py` |
| `code/check_frontiers.py` | 页面数字校验 —— `python3 code/check_frontiers.py`（mpmath） |
| `docs/FACT_CHECK.md` | 原文对照记录 · 信息图中修正之处 · 尚待确认事项 |
| `docs/genspark_pixel/08_part3.txt` | 7张16位像素画图片的请求文本（收到之前显示“图片准备中”占位） |

## 流程与仪表盘
| 章 | 标题 | 果蝇（难词）→ X1·X2·X3（易词） | 向下一章提问的人 | 仪表盘 |
|---|---|---|---|---|
| 序章 | 拿着放大镜的果蝇 | “三个方向的定量进展”→ 数量、比例、卡尺 | — | — |
| 1 | 确认了多少个 | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | 茉雅 | 已确认零点观测站 |
| 2 | 落在线上的零点占多少百分比？ | “κ的下界”→ 至少有百分之几落在线上。46年提升8个百分点，2026-08为67.2% | Haru | 比例进度条 |
| 3 | 从两侧夹紧的卡尺 | “de Bruijn–Newman常数”→ 加热后汇聚的温度。0 ≤ Λ ≤ 0.2，获认可则为0 | 西娅 | 卡尺（游标） |
| 4 | 素数与原子核 | “成对相关·GUE”→ 点与点保持距离，原子能级台阶及其近亲花纹 | — | 间距条码 |
| 尾声 | 三条战线现状板 | 在四张板上盖章 | — | 现状板 |

密码、克雷奖金及正式认可流程见第1部分，Lean评分器与内核见第2部分，将以链接形式引导阅读。

## 修改记录
- 1.0 (2026-11-26): First release. Corrected places where the infographic and the original differed (67.25%→67.2%, 3 trillion points→height 3 trillion / about 12 trillion points, Hardy→Selberg, uranium GUE→GOE/GUE) and reflected them in the AI-judgment notes in the text. The seven figures are only written as request prompts.

---

<a id="en"></a>

# The fruit fly's three fronts: how far the Riemann hypothesis had come (Riemann Lab commentary, Part 3)

Before the November 2026 proof announcement, how close had mathematicians come to the Riemann Hypothesis? On day three, the Fruit Fly Researcher picks up a magnifying glass and briefs us on the "three fronts."
The fruit fly's words are hard. So this time, the audience's **X1, X2, and X3 translate them into plain language for Haru, Sia, and Moa**. The Doctor and AbaBot just clap from the cheering line.

- Public address: https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html
- Previous parts: [Part 1, Haru's First Briefing](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Part 2, AbaBot's Proof Tree](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — repository [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · Reference date 2026-11-26

## Language

This series is available in the Korean original and six foreign-language editions.

- To choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. Opening a translated address stays on that edition.
- Append `?lang=en` (or similar) to the address to open directly in that language.
- Language edition files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents
| Files | Content |
|---|---|
| `index.html` | Table of contents · 3-line box · Characters (roles in Part 3) · Dashboard collection |
| `frontiers.html` | Prologue + four chapters + epilogue (three-fronts status board) + knowledge index and bundle |
| `assets/part3.js` | Five dashboards (no external libraries) |
| `assets/data.js` | Chapter 4 spacing data — generated by `code/make_data.py` |
| `assets/lab.css` · `assets/part3.css` | Parts 1 and 2 styles + Part 3 additions (hard-words / plain-words speech bubbles, cheering line, stamps) |
| `assets/chars/` | Character expression images (same as Parts 1 and 2) |
| `build/build.py` · `build/common.py` | Page generator — `python3 build/build.py` |
| `code/check_frontiers.py` | Page number check — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Source comparison notes · corrections made from the infographic · remaining items to verify |
| `docs/genspark_pixel/08_part3.txt` | Request text for seven 16-bit pixel-art images (until they arrive, "image in preparation" placeholders) |

## Flow and dashboards
| Chapter | Title | Fruit fly (hard words) → X1, X2, X3 (plain words) | Who asks the next chapter | Dashboard |
|---|---|---|---|---|
| Prologue | The Fruit Fly with a Magnifying Glass | "Three-pronged quantitative progress" → counts, shares, calipers | — | — |
| 1 | How many did we check? | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Observatory of checked points |
| 2 | What percentage lies on the line? | "Lower bound on κ" → at least this share sits on the line. 8 points in 46 years, 67.2% in 2026-08 | Haru | Progress bar: share |
| 3 | The caliper closing from both sides | "de Bruijn–Newman constant" → the temperature at which things merge when heated. 0 ≤ Λ ≤ 0.2; 0 if the proof is accepted | Sia | Calipers |
| 4 | Primes and atomic nuclei | "Pair correlation · GUE" → points keeping their distance from each other, a cousin of the energy levels of atoms | — | Spacing barcode |
| Epilogue | Three-front status board | Four boards stamped | — | Status board |

Links for the cipher, the Clay prize, and the formal recognition process go to Part 1; the Lean checker and kernel go to Part 2.

## Changes made
- 1.0 (2026-11-26): First public release. Corrected where the infographic differed from the source (67.25% → 67.2%; 3 trillion items → height 3 trillion, about 12 trillion items; Hardy → Selberg; uranium GUE → GOE/GUE) and reflected these in the AI judgment corner of the main text. Seven images: request text only.

---

<a id="zh"></a>

# 果蝇的三条战线——黎曼猜想走到哪一步了（黎曼猜想实验室解说第3部分）

在2026年11月证明消息传出之前，数学家们离黎曼猜想已经走到哪里了？第三天早晨，果蝇研究员拿着放大镜，为大家汇报“三条战线”。
果蝇的话很难懂。因此这次由观众席上的**X1、X2、X3用简单的话**转告给Haru、西娅和茉雅。博士和算盘宝只在助威区鼓掌。

- 公开地址：https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html
- 前篇：[第1部分 Haru的第一次汇报](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [第2部分 算盘宝的证明树](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) —— 仓库 [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 作者：安相善（M-Robo 公司 CEO） · 截至 2026-11-26

## 语言

本系列有韩语原文及6个外语版本可供阅读。

- 选择方法：点击页面顶部菜单的🌐语言选择框，或右下角的🌐横幅进行选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，若浏览器语言为受支持语言，会自动切换到该语言版本。通过译文地址访问则直接打开。
- 在地址末尾加上 `?lang=en` 等参数即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 构成
| 文件 | 内容 |
|---|---|
| `index.html` | 目录 · 三行摘要框 · 登场人物（第3部分角色） · 仪表盘合集 |
| `frontiers.html` | 序章 + 第4章 + 尾声（三条战线现状板）+ 知识索引·资料包 |
| `assets/part3.js` | 5种仪表盘（不使用外部库） |
| `assets/data.js` | 第4章间距数据 —— 由 `code/make_data.py` 生成 |
| `assets/lab.css` · `assets/part3.css` | 第1、2部分样式 + 第3部分追加（难词/易词气泡、助威区、印章） |
| `assets/chars/` | 角色表情图（与第1、2部分相同） |
| `build/build.py` · `build/common.py` | 页面生成器 —— `python3 build/build.py` |
| `code/check_frontiers.py` | 页面数字校验 —— `python3 code/check_frontiers.py`（mpmath） |
| `docs/FACT_CHECK.md` | 原文对照记录 · 信息图中修正之处 · 尚待确认事项 |
| `docs/genspark_pixel/08_part3.txt` | 7张16位像素画图片的请求文本（收到之前显示“图片准备中”占位） |

## 流程与仪表盘
| 章 | 标题 | 果蝇（难词）→ X1·X2·X3（易词） | 向下一章提问的人 | 仪表盘 |
|---|---|---|---|---|
| 序章 | 拿着放大镜的果蝇 | “三个方向的定量进展”→ 数量、比例、卡尺 | — | — |
| 1 | 确认了多少个 | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | 茉雅 | 已确认零点观测站 |
| 2 | 落在线上的零点占多少百分比？ | “κ的下界”→ 至少有百分之几落在线上。46年提升8个百分点，2026-08为67.2% | Haru | 比例进度条 |
| 3 | 从两侧夹紧的卡尺 | “de Bruijn–Newman常数”→ 加热后汇聚的温度。0 ≤ Λ ≤ 0.2，获认可则为0 | 西娅 | 卡尺（游标） |
| 4 | 素数与原子核 | “成对相关·GUE”→ 点与点保持距离，原子能级台阶及其近亲花纹 | — | 间距条码 |
| 尾声 | 三条战线现状板 | 在四张板上盖章 | — | 现状板 |

密码、克雷奖金及正式认可流程见第1部分，Lean评分器与内核见第2部分，将以链接形式引导阅读。

## 修改记录
- 1.0 (2026-11-26): First release. Corrected places where the infographic and the original differed (67.25%→67.2%, 3 trillion points→height 3 trillion / about 12 trillion points, Hardy→Selberg, uranium GUE→GOE/GUE) and reflected them in the AI-judgment notes in the text. The seven figures are only written as request prompts.

---

<a id="ja"></a>

# ショウジョウバエの3つの前線 — リーマン予想はどこまで来ていたか（リーマン予想研究室の解説 第3部）

2026年11月に証明のニュースが出る前、数学者たちはリーマン予想にどこまで近づいていたのでしょうか？3日目の朝、ショウジョウバエ研究員が虫眼鏡を手に「3つの前線」をブリーフィングします。
ショウジョウバエの話は難しいので、今回は傍聴席の**X1・X2・X3がやさしい言葉でハル・シア・モアに伝えます**。博士とアバボットは応援席で拍手するだけです。

- 公開アドレス: https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html
- 前の回: [第1部 ハルの最初のブリーフィング](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [第2部 アバボットの証明の木](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — リポジトリ [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 文・安尚善（株式会社M-Robo 代表）· 基準時点 2026-11-26

## 言語

このシリーズは韓国語の原本と外国語版6つで読めます。

- 選び方: 画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| ファイル | 内容 |
|---|---|
| `index.html` | 目次 · 3行ボックス · 登場人物（第3部の役割） · ダッシュボード集 |
| `frontiers.html` | プロローグ + 4章 + エピローグ（3つの前線の現況板） + 知識索引・パッケージ |
| `assets/part3.js` | ダッシュボード5種（外部ライブラリなし） |
| `assets/data.js` | 4章の間隔データ — `code/make_data.py`が作る |
| `assets/lab.css` · `assets/part3.css` | 第1・2部のスタイル + 第3部の追加（むずかしい言葉／やさしい言葉の吹き出し、応援席、スタンプ） |
| `assets/chars/` | キャラクターの表情画像（第1・2部と同じ） |
| `build/build.py` · `build/common.py` | ページ生成器 — `python3 build/build.py` |
| `code/check_frontiers.py` | ページの数字の検算 — `python3 code/check_frontiers.py`（mpmath） |
| `docs/FACT_CHECK.md` | 原文との照合記録 · インフォグラフィックで直した箇所 · 残っている確認項目 |
| `docs/genspark_pixel/08_part3.txt` | 16ビットのピクセルアート画像7枚の依頼文（受け取るまでは「画像準備中」の場所） |

## 流れとダッシュボード
| 章 | タイトル | ショウジョウバエ（むずかしい言葉） → X1・X2・X3（やさしい言葉） | 次の章へ問いかける人 | ダッシュボード |
|---|---|---|---|---|
| プロローグ | 虫眼鏡を持ったショウジョウバエ | 「3つの方向からの定量的な前進」 → 桁・割合・ノギス | — | — |
| 1 | いくつ確認したか | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | モア | 確認した点の観測所 |
| 2 | 線上の点は何%か | 「κの下限」 → 少なくとも何%は線の上。46年で8%p、2026-08は67.2% | ハル | 割合の進捗バー |
| 3 | 両側から締める挟み | 「ド・ブルイン–ニューマン定数」 → 温めると揃う温度。0 ≤ Λ ≤ 0.2、認められれば0 | シア | ノギス（キャリパー） |
| 4 | 素数と原子核 | 「双相関・GUE」 → 点どうしの距離の取り方、原子のエネルギーの階段と親戚の模様 | — | 間隔バーコード |
| エピローグ | 三つの戦線の現況ボード | 4枚の板にスタンプ | — | 現況板 |

暗号・クレイの賞金・正式な認定手続きは第1部、Lean採点機・カーネルは第2部へのリンクで案内します。

## 変更内容
- 1.0 (2026-11-26): 初公開。インフォグラフィックと原文が違う箇所（67.25%→67.2%、3兆個→高さ3兆・約12兆個、ハーディ→セルバーグ、ウラン GUE→GOE/GUE）を直し、本文のAI判断コーナーに反映。画像7枚は依頼文だけ作成。

---

<a id="uz"></a>

# Meva pashshasining uch jabhasi — Riman gipotezasi qayergacha yetgan edi (Riman gipotezasi laboratoriyasi sharhi, 3-qism)

2026-yil noyabr isboti e'lon qilinishidan oldin matematiklar Riman gipotezasiga qanchalik yaqinlashgan edi? Toʻrtinchi kuni ertalab meva pashshasi tadqiqotchisi bÿtta bÿsh oyna bilan "uch jabhani" tushuntiradi.
Meva pashshasining gapi qiyin. Shuning uchun bu safar tomoshabindagi **X1, X2, X3 ni oddiy tilda Haru, Sia va Moa ga** yetkazadi. Doktor va AbaBot esa tomoshabin qatoridan qarsak chalishadi.

- Ochiq manzil: https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html
- Oldingi qismlar: [1-qism Haruning birinchi brifingi](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [2-qism AbaBotning isbot daraxti](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — ombor [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · hisob sanasi 2026-11-26

## Til

Bu seriya koreys asl nusxasi va 6 ta chet tilidagi nashrda o'qilishi mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreys sahifasiga birinchi marta kirganda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nashrga o'tiladi. Tarjima manzili bilan kirilsa, o'sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Til fayllari `nom.tilkodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tarkib
| Fayllar | Mazmun |
|---|---|
| `index.html` | Mundarija · 3 qatorli quti · qatnashuvchilar (3-qism rollari) · dashboardlar to'plami |
| `frontiers.html` | Prolog + 4-bob + Epilog (uch jabha holat taxtasi) + bilimlar indeksi va to'plam |
| `assets/part3.js` | 5 ta dashboard (tashqi kutubxona yo'q) |
| `assets/data.js` | 4-bob oraliq ma'lumotlari — `code/make_data.py` yaratadi |
| `assets/lab.css` · `assets/part3.css` | 1 va 2-qism uslubi + 3-qism qo'shimchalari (qiyin so'z / oson so'z nutq pufakchalari, shior qatori, muhr) |
| `assets/chars/` | Qahramonlar ifoda rasmlari (1 va 2-qism bilan bir xil) |
| `build/build.py` · `build/common.py` | Sahifa generatori — `python3 build/build.py` |
| `code/check_frontiers.py` | Sahifa raqamlarini tekshirish — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Asl matn bilan solishtirish yozuvi · infografikada tuzatilgan joylar · qolgan tekshiriladigan bandlar |
| `docs/genspark_pixel/08_part3.txt` | 16-bit piksel-art rasmlarning 7 ta so'rov matni (olinmaguncha "rasm tayyorlanmoqda" o'rnida) |

## Oqim va dashboardlar
| Bob | Sarlavha | Meva pashshasi (qiyin so'z) → X1·X2·X3 (oson so'z) | Keyingi bobga savol beradigan kishi | Dashboard |
|---|---|---|---|---|
| Prolog | Lupa ushlagan Meva pashshasi | "Uch yo'nalishdagi miqdoriy yutuqlar" → sanoq, foiz, qisqich | — | — |
| 1 | Necha nuqtani tekshirdik | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Tekshirilgan nuqtalar kuzatuv punkti |
| 2 | Chiziq ustidagi nuqtalar necha foiz | "κ ning quyi chegarasi" → kamida necha foiz chiziq ustida. 46 yilda 8 foiz band, 2026-08 da 67.2% | Haru | Foiz yo'li paneli |
| 3 | Ikki tomondan siqadigan qisqich | "De Bruijn–Newman doimiysi" → isitganda birlashadigan harorat. 0 ≤ Λ ≤ 0.2, tan olinsa 0 | Siya | Qisqich (kaliper) |
| 4 | Tub sonlar va atom yadrosi | "Juft korrelyatsiya · GUE" → nuqtalar orasidagi masofa, atom energiya pog'onalari va qarindosh naqsh | — | Oraliq shtrix-kod |
| Epilog | Uch front holati paneli | To'rt taxtaga muhr | — | Holat taxtasi |

Shifr, Klay mukofoti va rasmiy tan olinish tartibi 1-qismga, Lean tekshiruvchisi va yadro 2-qismga havola orqali yo'naltiriladi.

## O'zgarishlar
- 1.0 (2026-11-26): Birinchi e'lon. Infografika va asl matn farq qilgan joylar (67.25%→67.2%, 3 trillion son→balandlik 3 trillion va taxminan 12 trillion son, Hardy→Selberg, uran GUE→GOE/GUE) tuzatildi va matndagi AI-hukm burchagiga kiritildi. 7 ta rasm uchun faqat so'rov matni yozildi.

---

<a id="ru"></a>

# Три фронта дрозофилы — как далеко продвинулась гипотеза Римана (разбор лаборатории гипотезы Римана, часть 3)

До новости о доказательстве в ноябре 2026 года, насколько математики подошли к гипотезе Римана? Утром третьего дня исследователь-дрозофила с лупой проводит брифинг по «трём фронтам».
Язык дрозофилы сложен. Поэтому на этот раз **X1, X2 и X3 из зала просто объясняют Ха-ру, Сие и Моа**. Доктор и АбаБот аплодируют с болельщицкой скамьи.

- Публичный адрес: https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html
- Предыдущие части: [Часть 1 Первый брифинг Ха-ру](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Часть 2 Дерево доказательств АбаБота](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — репозиторий [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Текст · Ан Сансун (генеральный директор M-Robo) · на 2026-11-26

## Язык

Эта серия доступна в корейском оригинале и в шести зарубежных версиях.

- Как выбрать: в верхнем меню выберите окно 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом входе на корейскую страницу, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Адрес языковой версии открывается сразу.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` и т. п.
- Файлы языковых версий имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Файлы | Содержание |
|---|---|
| `index.html` | Оглавление · трёхстрочный блок · персонажи (роли части 3) · набор панелей |
| `frontiers.html` | Пролог + 4 главы + эпилог (табло трёх фронтов) + указатель знаний и пакет материалов |
| `assets/part3.js` | 5 панелей (без внешних библиотек) |
| `assets/data.js` | Данные главы 4 — создаёт `code/make_data.py` |
| `assets/lab.css` · `assets/part3.css` | Стили частей 1 и 2 + дополнения части 3 (сноски «трудные / простые слова», болельщицкая полоса, печати) |
| `assets/chars/` | Картинки с выражениями персонажей (как в частях 1 и 2) |
| `build/build.py` · `build/common.py` | Генератор страниц — `python3 build/build.py` |
| `code/check_frontiers.py` | Проверка чисел страниц — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Журнал сверки с оригиналом · места, исправленные в инфографике · пункты, которые ещё нужно проверить |
| `docs/genspark_pixel/08_part3.txt` | Запрос на 7 пиксельных картинок в 16 бит (до их получения вместо них «картинка готовится») |

## Ход и панели
| Глава | Название | Дрозофила (трудные слова) → X1, X2, X3 (простые слова) | Кто задаёт вопрос следующей главе | Панель |
|---|---|---|---|---|
| Пролог | Дрозофила с лупой | «Три направления количественного прогресса» → счёт, доли, штангенциркуль | — | — |
| 1 | Сколько точек проверено | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Моа | Обсерватория проверенных точек |
| 2 | Какой процент точек лежит на линии | «Нижняя граница κ» → как минимум столько-то % на линии. За 46 лет 8 п.п., 2026-08 — 67,2% | Хару | Полоса прогресса доли |
| 3 | Клещи, сжимающие с двух сторон | «Константа де Брёйна–Ньюмена» → температура, при которой всё сходится. 0 ≤ Λ ≤ 0,2, при признании — 0 | Сия | Штангенциркуль |
| 4 | Простые числа и ядра атомов | «Парная корреляция и GUE» → точки держатся на расстоянии, родственный узор лестницы атомных энергий | — | Штрихкод интервалов |
| Эпилог | Табло трёх фронтов | Печати на четыре доски | — | Табло |

Шифр, призовые деньги Клея и официальная процедура признания отсылаются к части 1, а проверка в Lean и ядро — к части 2.

## Журнал изменений
- 1.0 (2026-11-26): первый выпуск. Исправлены места, где инфографика расходилась с оригиналом (67,25% → 67,2%; 3 трлн штук → высота 3 трлн и около 12 трлн штук; Харди → Сельберг; уран GUE → GOE/GUE), и это отражено в разделе ИИ-оценок основного текста. Для 7 картинок написан только запрос.

---

<a id="vi"></a>

# Ba mặt trận của ruồi giấm — Giả thuyết Riemann đã tới đâu (Phần 3 bài giải thích phòng nghiên cứu Giả thuyết Riemann)

Trước tin chứng minh tháng 11 năm 2026, các nhà toán học đã tiến gần Giả thuyết Riemann tới đâu? Sáng ngày thứ ba, nhà nghiên cứu Ruồi giấm cầm kính lúp và báo cáo về "ba mặt trận".
Lời của ruồi giấm khó hiểu. Vì vậy lần này **X1, X2, X3 ở khán phòng sẽ nói lại bằng lời dễ hiểu cho Haru, Sia và Moa**. Tiến sĩ và AbaBot chỉ vỗ tay ở dải cổ vũ.

- Địa chỉ công khai: https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html
- Phần trước: [Phần 1 Bản báo cáo đầu tiên của Haru](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Phần 2 Cây chứng minh của AbaBot](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — kho lưu trữ [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Biên soạn: Ahn Sangsun (Giám đốc điều hành M-Robo) · Thời điểm tham chiếu 2026-11-26

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 chọn ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Tệp | Nội dung |
|---|---|
| `index.html` | Mục lục · hộp 3 dòng · nhân vật (vai trò trong Phần 3) · tập hợp bảng điều khiển |
| `frontiers.html` | Mở đầu + 4 chương + hậu kỳ (bảng tình hình ba mặt trận) + chỉ mục tri thức · gói tài liệu |
| `assets/part3.js` | 5 bảng điều khiển (không dùng thư viện ngoài) |
| `assets/data.js` | Dữ liệu Chương 4 — do `code/make_data.py` tạo ra |
| `assets/lab.css` · `assets/part3.css` | Kiểu của Phần 1–2 + bổ sung Phần 3 (bong bóng từ khó / dễ, dải cổ vũ, con dấu) |
| `assets/chars/` | Tranh biểu cảm nhân vật (giống Phần 1–2) |
| `build/build.py` · `build/common.py` | Bộ tạo trang — `python3 build/build.py` |
| `code/check_frontiers.py` | Kiểm tra số liệu trang — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Ghi chép đối chiếu bản gốc · chỗ đã sửa trong infographic · mục còn cần xác nhận |
| `docs/genspark_pixel/08_part3.txt` | Yêu cầu 7 bức tranh pixel art 16-bit (trước khi nhận được, hiển thị "đang chuẩn bị tranh") |

## Luồng và bảng điều khiển
| Chương | Tiêu đề | Ruồi giấm (từ khó) → X1·X2·X3 (từ dễ) | Người hỏi sang chương sau | Bảng điều khiển |
|---|---|---|---|---|
| Mở đầu | Ruồi giấm cầm kính lúp | "Tiến bộ định lượng theo ba hướng" → số lượng, tỷ lệ, compa | — | — |
| 1 | Đã kiểm tra bao nhiêu điểm | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Đài quan sát các điểm đã kiểm tra |
| 2 | Bao nhiêu phần trăm điểm nằm trên vạch | "Cận dưới của κ" → ít nhất bao nhiêu phần trăm nằm trên vạch. 46 năm tăng 8 điểm phần trăm, 2026-08 là 67,2% | Haru | Thanh tiến độ tỷ lệ |
| 3 | Compa kẹp từ hai phía | "Hằng số de Bruijn–Newman" → nhiệt độ mà các nghiệm dồn lại khi nung. 0 ≤ Λ ≤ 0,2, nếu được chấp nhận thì bằng 0 | Sia | Compa (thước cặp) |
| 4 | Số nguyên tố và hạt nhân nguyên tử | "Tương quan cặp · GUE" → các điểm giữ khoảng cách với nhau, họa tiết giống bậc năng lượng nguyên tử | — | Mã vạch khoảng cách |
| Hậu kỳ | Bảng tình hình ba mặt trận | Con dấu trên bốn tấm bảng | — | Bảng tình hình |

Mật mã, tiền thưởng Clay và thủ tục công nhận chính thức được liên kết sang Phần 1; bộ chấm Lean và nhân (kernel) được liên kết sang Phần 2.

## Nội dung đã thay đổi
- 1.0 (2026-11-26): Bản đầu tiên công bố. Sửa các chỗ khác nhau giữa infographic và bản gốc (67,25%→67,2%, 3 nghìn tỷ điểm→độ cao 3 nghìn tỷ và khoảng 12 nghìn tỷ điểm, Hardy→Selberg, GUE→GOE/GUE cho ma trận ngẫu nhiên uranium) và phản ánh vào mục phán đoán AI trong bài. Bảy hình minh họa chỉ viết yêu cầu.

---

<a id="ja"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# ショウジョウバエの3つの前線 — リーマン予想はどこまで来ていたか（リーマン予想研究室の解説 第3部）

2026年11月に証明のニュースが出る前、数学者たちはリーマン予想にどこまで近づいていたのでしょうか？3日目の朝、ショウジョウバエ研究員が虫眼鏡を手に「3つの前線」をブリーフィングします。
ショウジョウバエの話は難しいので、今回は傍聴席の**X1・X2・X3がやさしい言葉でハル・シア・モアに伝えます**。博士とアバボットは応援席で拍手するだけです。

- 公開アドレス: https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html
- 前の回: [第1部 ハルの最初のブリーフィング](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [第2部 アバボットの証明の木](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — リポジトリ [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 文・安尚善（株式会社M-Robo 代表）· 基準時点 2026-11-26

## 言語

このシリーズは韓国語の原本と外国語版6つで読めます。

- 選び方: 画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| ファイル | 内容 |
|---|---|
| `index.html` | 目次 · 3行ボックス · 登場人物（第3部の役割） · ダッシュボード集 |
| `frontiers.html` | プロローグ + 4章 + エピローグ（3つの前線の現況板） + 知識索引・パッケージ |
| `assets/part3.js` | ダッシュボード5種（外部ライブラリなし） |
| `assets/data.js` | 4章の間隔データ — `code/make_data.py`が作る |
| `assets/lab.css` · `assets/part3.css` | 第1・2部のスタイル + 第3部の追加（むずかしい言葉／やさしい言葉の吹き出し、応援席、スタンプ） |
| `assets/chars/` | キャラクターの表情画像（第1・2部と同じ） |
| `build/build.py` · `build/common.py` | ページ生成器 — `python3 build/build.py` |
| `code/check_frontiers.py` | ページの数字の検算 — `python3 code/check_frontiers.py`（mpmath） |
| `docs/FACT_CHECK.md` | 原文との照合記録 · インフォグラフィックで直した箇所 · 残っている確認項目 |
| `docs/genspark_pixel/08_part3.txt` | 16ビットのピクセルアート画像7枚の依頼文（受け取るまでは「画像準備中」の場所） |

## 流れとダッシュボード
| 章 | タイトル | ショウジョウバエ（むずかしい言葉） → X1・X2・X3（やさしい言葉） | 次の章へ問いかける人 | ダッシュボード |
|---|---|---|---|---|
| プロローグ | 虫眼鏡を持ったショウジョウバエ | 「3つの方向からの定量的な前進」 → 桁・割合・ノギス | — | — |
| 1 | いくつ確認したか | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | モア | 確認した点の観測所 |
| 2 | 線上の点は何%か | 「κの下限」 → 少なくとも何%は線の上。46年で8%p、2026-08は67.2% | ハル | 割合の進捗バー |
| 3 | 両側から締める挟み | 「ド・ブルイン–ニューマン定数」 → 温めると揃う温度。0 ≤ Λ ≤ 0.2、認められれば0 | シア | ノギス（キャリパー） |
| 4 | 素数と原子核 | 「双相関・GUE」 → 点どうしの距離の取り方、原子のエネルギーの階段と親戚の模様 | — | 間隔バーコード |
| エピローグ | 三つの戦線の現況ボード | 4枚の板にスタンプ | — | 現況板 |

暗号・クレイの賞金・正式な認定手続きは第1部、Lean採点機・カーネルは第2部へのリンクで案内します。

## 変更内容
- 1.0 (2026-11-26): 初公開。インフォグラフィックと原文が違う箇所（67.25%→67.2%、3兆個→高さ3兆・約12兆個、ハーディ→セルバーグ、ウラン GUE→GOE/GUE）を直し、本文のAI判断コーナーに反映。画像7枚は依頼文だけ作成。

---

<a id="en"></a>

# The fruit fly's three fronts: how far the Riemann hypothesis had come (Riemann Lab commentary, Part 3)

Before the November 2026 proof announcement, how close had mathematicians come to the Riemann Hypothesis? On day three, the Fruit Fly Researcher picks up a magnifying glass and briefs us on the "three fronts."
The fruit fly's words are hard. So this time, the audience's **X1, X2, and X3 translate them into plain language for Haru, Sia, and Moa**. The Doctor and AbaBot just clap from the cheering line.

- Public address: https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html
- Previous parts: [Part 1, Haru's First Briefing](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Part 2, AbaBot's Proof Tree](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — repository [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · Reference date 2026-11-26

## Language

This series is available in the Korean original and six foreign-language editions.

- To choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. Opening a translated address stays on that edition.
- Append `?lang=en` (or similar) to the address to open directly in that language.
- Language edition files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents
| Files | Content |
|---|---|
| `index.html` | Table of contents · 3-line box · Characters (roles in Part 3) · Dashboard collection |
| `frontiers.html` | Prologue + four chapters + epilogue (three-fronts status board) + knowledge index and bundle |
| `assets/part3.js` | Five dashboards (no external libraries) |
| `assets/data.js` | Chapter 4 spacing data — generated by `code/make_data.py` |
| `assets/lab.css` · `assets/part3.css` | Parts 1 and 2 styles + Part 3 additions (hard-words / plain-words speech bubbles, cheering line, stamps) |
| `assets/chars/` | Character expression images (same as Parts 1 and 2) |
| `build/build.py` · `build/common.py` | Page generator — `python3 build/build.py` |
| `code/check_frontiers.py` | Page number check — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Source comparison notes · corrections made from the infographic · remaining items to verify |
| `docs/genspark_pixel/08_part3.txt` | Request text for seven 16-bit pixel-art images (until they arrive, "image in preparation" placeholders) |

## Flow and dashboards
| Chapter | Title | Fruit fly (hard words) → X1, X2, X3 (plain words) | Who asks the next chapter | Dashboard |
|---|---|---|---|---|
| Prologue | The Fruit Fly with a Magnifying Glass | "Three-pronged quantitative progress" → counts, shares, calipers | — | — |
| 1 | How many did we check? | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Observatory of checked points |
| 2 | What percentage lies on the line? | "Lower bound on κ" → at least this share sits on the line. 8 points in 46 years, 67.2% in 2026-08 | Haru | Progress bar: share |
| 3 | The caliper closing from both sides | "de Bruijn–Newman constant" → the temperature at which things merge when heated. 0 ≤ Λ ≤ 0.2; 0 if the proof is accepted | Sia | Calipers |
| 4 | Primes and atomic nuclei | "Pair correlation · GUE" → points keeping their distance from each other, a cousin of the energy levels of atoms | — | Spacing barcode |
| Epilogue | Three-front status board | Four boards stamped | — | Status board |

Links for the cipher, the Clay prize, and the formal recognition process go to Part 1; the Lean checker and kernel go to Part 2.

## Changes made
- 1.0 (2026-11-26): First public release. Corrected where the infographic differed from the source (67.25% → 67.2%; 3 trillion items → height 3 trillion, about 12 trillion items; Hardy → Selberg; uranium GUE → GOE/GUE) and reflected these in the AI judgment corner of the main text. Seven images: request text only.

---

<a id="zh"></a>

# 果蝇的三条战线——黎曼猜想走到哪一步了（黎曼猜想实验室解说第3部分）

在2026年11月证明消息传出之前，数学家们离黎曼猜想已经走到哪里了？第三天早晨，果蝇研究员拿着放大镜，为大家汇报“三条战线”。
果蝇的话很难懂。因此这次由观众席上的**X1、X2、X3用简单的话**转告给Haru、西娅和茉雅。博士和算盘宝只在助威区鼓掌。

- 公开地址：https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html
- 前篇：[第1部分 Haru的第一次汇报](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [第2部分 算盘宝的证明树](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) —— 仓库 [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 作者：安相善（M-Robo 公司 CEO） · 截至 2026-11-26

## 语言

本系列有韩语原文及6个外语版本可供阅读。

- 选择方法：点击页面顶部菜单的🌐语言选择框，或右下角的🌐横幅进行选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，若浏览器语言为受支持语言，会自动切换到该语言版本。通过译文地址访问则直接打开。
- 在地址末尾加上 `?lang=en` 等参数即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 构成
| 文件 | 内容 |
|---|---|
| `index.html` | 目录 · 三行摘要框 · 登场人物（第3部分角色） · 仪表盘合集 |
| `frontiers.html` | 序章 + 第4章 + 尾声（三条战线现状板）+ 知识索引·资料包 |
| `assets/part3.js` | 5种仪表盘（不使用外部库） |
| `assets/data.js` | 第4章间距数据 —— 由 `code/make_data.py` 生成 |
| `assets/lab.css` · `assets/part3.css` | 第1、2部分样式 + 第3部分追加（难词/易词气泡、助威区、印章） |
| `assets/chars/` | 角色表情图（与第1、2部分相同） |
| `build/build.py` · `build/common.py` | 页面生成器 —— `python3 build/build.py` |
| `code/check_frontiers.py` | 页面数字校验 —— `python3 code/check_frontiers.py`（mpmath） |
| `docs/FACT_CHECK.md` | 原文对照记录 · 信息图中修正之处 · 尚待确认事项 |
| `docs/genspark_pixel/08_part3.txt` | 7张16位像素画图片的请求文本（收到之前显示“图片准备中”占位） |

## 流程与仪表盘
| 章 | 标题 | 果蝇（难词）→ X1·X2·X3（易词） | 向下一章提问的人 | 仪表盘 |
|---|---|---|---|---|
| 序章 | 拿着放大镜的果蝇 | “三个方向的定量进展”→ 数量、比例、卡尺 | — | — |
| 1 | 确认了多少个 | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | 茉雅 | 已确认零点观测站 |
| 2 | 落在线上的零点占多少百分比？ | “κ的下界”→ 至少有百分之几落在线上。46年提升8个百分点，2026-08为67.2% | Haru | 比例进度条 |
| 3 | 从两侧夹紧的卡尺 | “de Bruijn–Newman常数”→ 加热后汇聚的温度。0 ≤ Λ ≤ 0.2，获认可则为0 | 西娅 | 卡尺（游标） |
| 4 | 素数与原子核 | “成对相关·GUE”→ 点与点保持距离，原子能级台阶及其近亲花纹 | — | 间距条码 |
| 尾声 | 三条战线现状板 | 在四张板上盖章 | — | 现状板 |

密码、克雷奖金及正式认可流程见第1部分，Lean评分器与内核见第2部分，将以链接形式引导阅读。

## 修改记录
- 1.0 (2026-11-26): First release. Corrected places where the infographic and the original differed (67.25%→67.2%, 3 trillion points→height 3 trillion / about 12 trillion points, Hardy→Selberg, uranium GUE→GOE/GUE) and reflected them in the AI-judgment notes in the text. The seven figures are only written as request prompts.

---

<a id="ja"></a>

# ショウジョウバエの3つの前線 — リーマン予想はどこまで来ていたか（リーマン予想研究室の解説 第3部）

2026年11月に証明のニュースが出る前、数学者たちはリーマン予想にどこまで近づいていたのでしょうか？3日目の朝、ショウジョウバエ研究員が虫眼鏡を手に「3つの前線」をブリーフィングします。
ショウジョウバエの話は難しいので、今回は傍聴席の**X1・X2・X3がやさしい言葉でハル・シア・モアに伝えます**。博士とアバボットは応援席で拍手するだけです。

- 公開アドレス: https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html
- 前の回: [第1部 ハルの最初のブリーフィング](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [第2部 アバボットの証明の木](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — リポジトリ [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 文・安尚善（株式会社M-Robo 代表）· 基準時点 2026-11-26

## 言語

このシリーズは韓国語の原本と外国語版6つで読めます。

- 選び方: 画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| ファイル | 内容 |
|---|---|
| `index.html` | 目次 · 3行ボックス · 登場人物（第3部の役割） · ダッシュボード集 |
| `frontiers.html` | プロローグ + 4章 + エピローグ（3つの前線の現況板） + 知識索引・パッケージ |
| `assets/part3.js` | ダッシュボード5種（外部ライブラリなし） |
| `assets/data.js` | 4章の間隔データ — `code/make_data.py`が作る |
| `assets/lab.css` · `assets/part3.css` | 第1・2部のスタイル + 第3部の追加（むずかしい言葉／やさしい言葉の吹き出し、応援席、スタンプ） |
| `assets/chars/` | キャラクターの表情画像（第1・2部と同じ） |
| `build/build.py` · `build/common.py` | ページ生成器 — `python3 build/build.py` |
| `code/check_frontiers.py` | ページの数字の検算 — `python3 code/check_frontiers.py`（mpmath） |
| `docs/FACT_CHECK.md` | 原文との照合記録 · インフォグラフィックで直した箇所 · 残っている確認項目 |
| `docs/genspark_pixel/08_part3.txt` | 16ビットのピクセルアート画像7枚の依頼文（受け取るまでは「画像準備中」の場所） |

## 流れとダッシュボード
| 章 | タイトル | ショウジョウバエ（むずかしい言葉） → X1・X2・X3（やさしい言葉） | 次の章へ問いかける人 | ダッシュボード |
|---|---|---|---|---|
| プロローグ | 虫眼鏡を持ったショウジョウバエ | 「3つの方向からの定量的な前進」 → 桁・割合・ノギス | — | — |
| 1 | いくつ確認したか | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | モア | 確認した点の観測所 |
| 2 | 線上の点は何%か | 「κの下限」 → 少なくとも何%は線の上。46年で8%p、2026-08は67.2% | ハル | 割合の進捗バー |
| 3 | 両側から締める挟み | 「ド・ブルイン–ニューマン定数」 → 温めると揃う温度。0 ≤ Λ ≤ 0.2、認められれば0 | シア | ノギス（キャリパー） |
| 4 | 素数と原子核 | 「双相関・GUE」 → 点どうしの距離の取り方、原子のエネルギーの階段と親戚の模様 | — | 間隔バーコード |
| エピローグ | 三つの戦線の現況ボード | 4枚の板にスタンプ | — | 現況板 |

暗号・クレイの賞金・正式な認定手続きは第1部、Lean採点機・カーネルは第2部へのリンクで案内します。

## 変更内容
- 1.0 (2026-11-26): 初公開。インフォグラフィックと原文が違う箇所（67.25%→67.2%、3兆個→高さ3兆・約12兆個、ハーディ→セルバーグ、ウラン GUE→GOE/GUE）を直し、本文のAI判断コーナーに反映。画像7枚は依頼文だけ作成。

---

<a id="uz"></a>

# Meva pashshasining uch jabhasi — Riman gipotezasi qayergacha yetgan edi (Riman gipotezasi laboratoriyasi sharhi, 3-qism)

2026-yil noyabr isboti e'lon qilinishidan oldin matematiklar Riman gipotezasiga qanchalik yaqinlashgan edi? Toʻrtinchi kuni ertalab meva pashshasi tadqiqotchisi bÿtta bÿsh oyna bilan "uch jabhani" tushuntiradi.
Meva pashshasining gapi qiyin. Shuning uchun bu safar tomoshabindagi **X1, X2, X3 ni oddiy tilda Haru, Sia va Moa ga** yetkazadi. Doktor va AbaBot esa tomoshabin qatoridan qarsak chalishadi.

- Ochiq manzil: https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html
- Oldingi qismlar: [1-qism Haruning birinchi brifingi](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [2-qism AbaBotning isbot daraxti](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — ombor [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · hisob sanasi 2026-11-26

## Til

Bu seriya koreys asl nusxasi va 6 ta chet tilidagi nashrda o'qilishi mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreys sahifasiga birinchi marta kirganda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nashrga o'tiladi. Tarjima manzili bilan kirilsa, o'sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Til fayllari `nom.tilkodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tarkib
| Fayllar | Mazmun |
|---|---|
| `index.html` | Mundarija · 3 qatorli quti · qatnashuvchilar (3-qism rollari) · dashboardlar to'plami |
| `frontiers.html` | Prolog + 4-bob + Epilog (uch jabha holat taxtasi) + bilimlar indeksi va to'plam |
| `assets/part3.js` | 5 ta dashboard (tashqi kutubxona yo'q) |
| `assets/data.js` | 4-bob oraliq ma'lumotlari — `code/make_data.py` yaratadi |
| `assets/lab.css` · `assets/part3.css` | 1 va 2-qism uslubi + 3-qism qo'shimchalari (qiyin so'z / oson so'z nutq pufakchalari, shior qatori, muhr) |
| `assets/chars/` | Qahramonlar ifoda rasmlari (1 va 2-qism bilan bir xil) |
| `build/build.py` · `build/common.py` | Sahifa generatori — `python3 build/build.py` |
| `code/check_frontiers.py` | Sahifa raqamlarini tekshirish — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Asl matn bilan solishtirish yozuvi · infografikada tuzatilgan joylar · qolgan tekshiriladigan bandlar |
| `docs/genspark_pixel/08_part3.txt` | 16-bit piksel-art rasmlarning 7 ta so'rov matni (olinmaguncha "rasm tayyorlanmoqda" o'rnida) |

## Oqim va dashboardlar
| Bob | Sarlavha | Meva pashshasi (qiyin so'z) → X1·X2·X3 (oson so'z) | Keyingi bobga savol beradigan kishi | Dashboard |
|---|---|---|---|---|
| Prolog | Lupa ushlagan Meva pashshasi | "Uch yo'nalishdagi miqdoriy yutuqlar" → sanoq, foiz, qisqich | — | — |
| 1 | Necha nuqtani tekshirdik | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Tekshirilgan nuqtalar kuzatuv punkti |
| 2 | Chiziq ustidagi nuqtalar necha foiz | "κ ning quyi chegarasi" → kamida necha foiz chiziq ustida. 46 yilda 8 foiz band, 2026-08 da 67.2% | Haru | Foiz yo'li paneli |
| 3 | Ikki tomondan siqadigan qisqich | "De Bruijn–Newman doimiysi" → isitganda birlashadigan harorat. 0 ≤ Λ ≤ 0.2, tan olinsa 0 | Siya | Qisqich (kaliper) |
| 4 | Tub sonlar va atom yadrosi | "Juft korrelyatsiya · GUE" → nuqtalar orasidagi masofa, atom energiya pog'onalari va qarindosh naqsh | — | Oraliq shtrix-kod |
| Epilog | Uch front holati paneli | To'rt taxtaga muhr | — | Holat taxtasi |

Shifr, Klay mukofoti va rasmiy tan olinish tartibi 1-qismga, Lean tekshiruvchisi va yadro 2-qismga havola orqali yo'naltiriladi.

## O'zgarishlar
- 1.0 (2026-11-26): Birinchi e'lon. Infografika va asl matn farq qilgan joylar (67.25%→67.2%, 3 trillion son→balandlik 3 trillion va taxminan 12 trillion son, Hardy→Selberg, uran GUE→GOE/GUE) tuzatildi va matndagi AI-hukm burchagiga kiritildi. 7 ta rasm uchun faqat so'rov matni yozildi.

---

<a id="ru"></a>

# Три фронта дрозофилы — как далеко продвинулась гипотеза Римана (разбор лаборатории гипотезы Римана, часть 3)

До новости о доказательстве в ноябре 2026 года, насколько математики подошли к гипотезе Римана? Утром третьего дня исследователь-дрозофила с лупой проводит брифинг по «трём фронтам».
Язык дрозофилы сложен. Поэтому на этот раз **X1, X2 и X3 из зала просто объясняют Ха-ру, Сие и Моа**. Доктор и АбаБот аплодируют с болельщицкой скамьи.

- Публичный адрес: https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html
- Предыдущие части: [Часть 1 Первый брифинг Ха-ру](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Часть 2 Дерево доказательств АбаБота](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — репозиторий [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Текст · Ан Сансун (генеральный директор M-Robo) · на 2026-11-26

## Язык

Эта серия доступна в корейском оригинале и в шести зарубежных версиях.

- Как выбрать: в верхнем меню выберите окно 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом входе на корейскую страницу, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Адрес языковой версии открывается сразу.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` и т. п.
- Файлы языковых версий имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Файлы | Содержание |
|---|---|
| `index.html` | Оглавление · трёхстрочный блок · персонажи (роли части 3) · набор панелей |
| `frontiers.html` | Пролог + 4 главы + эпилог (табло трёх фронтов) + указатель знаний и пакет материалов |
| `assets/part3.js` | 5 панелей (без внешних библиотек) |
| `assets/data.js` | Данные главы 4 — создаёт `code/make_data.py` |
| `assets/lab.css` · `assets/part3.css` | Стили частей 1 и 2 + дополнения части 3 (сноски «трудные / простые слова», болельщицкая полоса, печати) |
| `assets/chars/` | Картинки с выражениями персонажей (как в частях 1 и 2) |
| `build/build.py` · `build/common.py` | Генератор страниц — `python3 build/build.py` |
| `code/check_frontiers.py` | Проверка чисел страниц — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Журнал сверки с оригиналом · места, исправленные в инфографике · пункты, которые ещё нужно проверить |
| `docs/genspark_pixel/08_part3.txt` | Запрос на 7 пиксельных картинок в 16 бит (до их получения вместо них «картинка готовится») |

## Ход и панели
| Глава | Название | Дрозофила (трудные слова) → X1, X2, X3 (простые слова) | Кто задаёт вопрос следующей главе | Панель |
|---|---|---|---|---|
| Пролог | Дрозофила с лупой | «Три направления количественного прогресса» → счёт, доли, штангенциркуль | — | — |
| 1 | Сколько точек проверено | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Моа | Обсерватория проверенных точек |
| 2 | Какой процент точек лежит на линии | «Нижняя граница κ» → как минимум столько-то % на линии. За 46 лет 8 п.п., 2026-08 — 67,2% | Хару | Полоса прогресса доли |
| 3 | Клещи, сжимающие с двух сторон | «Константа де Брёйна–Ньюмена» → температура, при которой всё сходится. 0 ≤ Λ ≤ 0,2, при признании — 0 | Сия | Штангенциркуль |
| 4 | Простые числа и ядра атомов | «Парная корреляция и GUE» → точки держатся на расстоянии, родственный узор лестницы атомных энергий | — | Штрихкод интервалов |
| Эпилог | Табло трёх фронтов | Печати на четыре доски | — | Табло |

Шифр, призовые деньги Клея и официальная процедура признания отсылаются к части 1, а проверка в Lean и ядро — к части 2.

## Журнал изменений
- 1.0 (2026-11-26): первый выпуск. Исправлены места, где инфографика расходилась с оригиналом (67,25% → 67,2%; 3 трлн штук → высота 3 трлн и около 12 трлн штук; Харди → Сельберг; уран GUE → GOE/GUE), и это отражено в разделе ИИ-оценок основного текста. Для 7 картинок написан только запрос.

---

<a id="vi"></a>

# Ba mặt trận của ruồi giấm — Giả thuyết Riemann đã tới đâu (Phần 3 bài giải thích phòng nghiên cứu Giả thuyết Riemann)

Trước tin chứng minh tháng 11 năm 2026, các nhà toán học đã tiến gần Giả thuyết Riemann tới đâu? Sáng ngày thứ ba, nhà nghiên cứu Ruồi giấm cầm kính lúp và báo cáo về "ba mặt trận".
Lời của ruồi giấm khó hiểu. Vì vậy lần này **X1, X2, X3 ở khán phòng sẽ nói lại bằng lời dễ hiểu cho Haru, Sia và Moa**. Tiến sĩ và AbaBot chỉ vỗ tay ở dải cổ vũ.

- Địa chỉ công khai: https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html
- Phần trước: [Phần 1 Bản báo cáo đầu tiên của Haru](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Phần 2 Cây chứng minh của AbaBot](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — kho lưu trữ [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Biên soạn: Ahn Sangsun (Giám đốc điều hành M-Robo) · Thời điểm tham chiếu 2026-11-26

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 chọn ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Tệp | Nội dung |
|---|---|
| `index.html` | Mục lục · hộp 3 dòng · nhân vật (vai trò trong Phần 3) · tập hợp bảng điều khiển |
| `frontiers.html` | Mở đầu + 4 chương + hậu kỳ (bảng tình hình ba mặt trận) + chỉ mục tri thức · gói tài liệu |
| `assets/part3.js` | 5 bảng điều khiển (không dùng thư viện ngoài) |
| `assets/data.js` | Dữ liệu Chương 4 — do `code/make_data.py` tạo ra |
| `assets/lab.css` · `assets/part3.css` | Kiểu của Phần 1–2 + bổ sung Phần 3 (bong bóng từ khó / dễ, dải cổ vũ, con dấu) |
| `assets/chars/` | Tranh biểu cảm nhân vật (giống Phần 1–2) |
| `build/build.py` · `build/common.py` | Bộ tạo trang — `python3 build/build.py` |
| `code/check_frontiers.py` | Kiểm tra số liệu trang — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Ghi chép đối chiếu bản gốc · chỗ đã sửa trong infographic · mục còn cần xác nhận |
| `docs/genspark_pixel/08_part3.txt` | Yêu cầu 7 bức tranh pixel art 16-bit (trước khi nhận được, hiển thị "đang chuẩn bị tranh") |

## Luồng và bảng điều khiển
| Chương | Tiêu đề | Ruồi giấm (từ khó) → X1·X2·X3 (từ dễ) | Người hỏi sang chương sau | Bảng điều khiển |
|---|---|---|---|---|
| Mở đầu | Ruồi giấm cầm kính lúp | "Tiến bộ định lượng theo ba hướng" → số lượng, tỷ lệ, compa | — | — |
| 1 | Đã kiểm tra bao nhiêu điểm | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Đài quan sát các điểm đã kiểm tra |
| 2 | Bao nhiêu phần trăm điểm nằm trên vạch | "Cận dưới của κ" → ít nhất bao nhiêu phần trăm nằm trên vạch. 46 năm tăng 8 điểm phần trăm, 2026-08 là 67,2% | Haru | Thanh tiến độ tỷ lệ |
| 3 | Compa kẹp từ hai phía | "Hằng số de Bruijn–Newman" → nhiệt độ mà các nghiệm dồn lại khi nung. 0 ≤ Λ ≤ 0,2, nếu được chấp nhận thì bằng 0 | Sia | Compa (thước cặp) |
| 4 | Số nguyên tố và hạt nhân nguyên tử | "Tương quan cặp · GUE" → các điểm giữ khoảng cách với nhau, họa tiết giống bậc năng lượng nguyên tử | — | Mã vạch khoảng cách |
| Hậu kỳ | Bảng tình hình ba mặt trận | Con dấu trên bốn tấm bảng | — | Bảng tình hình |

Mật mã, tiền thưởng Clay và thủ tục công nhận chính thức được liên kết sang Phần 1; bộ chấm Lean và nhân (kernel) được liên kết sang Phần 2.

## Nội dung đã thay đổi
- 1.0 (2026-11-26): Bản đầu tiên công bố. Sửa các chỗ khác nhau giữa infographic và bản gốc (67,25%→67,2%, 3 nghìn tỷ điểm→độ cao 3 nghìn tỷ và khoảng 12 nghìn tỷ điểm, Hardy→Selberg, GUE→GOE/GUE cho ma trận ngẫu nhiên uranium) và phản ánh vào mục phán đoán AI trong bài. Bảy hình minh họa chỉ viết yêu cầu.

---

<a id="uz"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Meva pashshasining uch jabhasi — Riman gipotezasi qayergacha yetgan edi (Riman gipotezasi laboratoriyasi sharhi, 3-qism)

2026-yil noyabr isboti e'lon qilinishidan oldin matematiklar Riman gipotezasiga qanchalik yaqinlashgan edi? To‘rtinchi kuni ertalab Meva pashshasi tadqiqotchisi kattalashtiruvchi oynani olib, “uch jabhani” qisqacha tushuntiradi.
Meva pashshasining gapi qiyin. Shuning uchun bu safar tomoshabindagi **X1, X2, X3 ni oddiy tilda Haru, Sia va Moa ga** yetkazadi. Doktor va AbaBot esa tomoshabin qatoridan qarsak chalishadi.

- Ochiq manzil: https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html
- Oldingi qismlar: [1-qism Haruning birinchi brifingi](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [2-qism AbaBotning isbot daraxti](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — ombor [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · hisob sanasi 2026-11-26

## Til

Bu seriya koreys asl nusxasi va 6 ta chet tilidagi nashrda o'qilishi mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreys sahifasiga birinchi marta kirganda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nashrga o'tiladi. Tarjima manzili bilan kirilsa, o'sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Til fayllari `nom.tilkodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tarkib
| Fayllar | Mazmun |
|---|---|
| `index.html` | Mundarija · 3 qatorli quti · qatnashuvchilar (3-qism rollari) · dashboardlar to'plami |
| `frontiers.html` | Prolog + 4-bob + Epilog (uch jabha holat taxtasi) + bilimlar indeksi va to'plam |
| `assets/part3.js` | 5 ta dashboard (tashqi kutubxona yo'q) |
| `assets/data.js` | 4-bob oraliq ma'lumotlari — `code/make_data.py` yaratadi |
| `assets/lab.css` · `assets/part3.css` | 1 va 2-qism uslubi + 3-qism qo'shimchalari (qiyin so'z / oson so'z nutq pufakchalari, shior qatori, muhr) |
| `assets/chars/` | Qahramonlar ifoda rasmlari (1 va 2-qism bilan bir xil) |
| `build/build.py` · `build/common.py` | Sahifa generatori — `python3 build/build.py` |
| `code/check_frontiers.py` | Sahifa raqamlarini tekshirish — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Asl matn bilan solishtirish yozuvi · infografikada tuzatilgan joylar · qolgan tekshiriladigan bandlar |
| `docs/genspark_pixel/08_part3.txt` | 16-bit piksel-art rasmlarning 7 ta so'rov matni (olinmaguncha "rasm tayyorlanmoqda" o'rnida) |

## Oqim va dashboardlar
| Bob | Sarlavha | Meva pashshasi (qiyin so'z) → X1·X2·X3 (oson so'z) | Keyingi bobga savol beradigan kishi | Dashboard |
|---|---|---|---|---|
| Prolog | Lupa ushlagan Meva pashshasi | "Uch yo'nalishdagi miqdoriy yutuqlar" → sanoq, foiz, qisqich | — | — |
| 1 | Necha nuqtani tekshirdik | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Tekshirilgan nuqtalar kuzatuv punkti |
| 2 | Chiziq ustidagi nuqtalar necha foiz | "κ ning quyi chegarasi" → kamida necha foiz chiziq ustida. 46 yilda 8 foiz band, 2026-08 da 67.2% | Haru | Foiz yo'li paneli |
| 3 | Ikki tomondan siqadigan qisqich | "De Bruijn–Newman doimiysi" → isitganda birlashadigan harorat. 0 ≤ Λ ≤ 0.2, tan olinsa 0 | Siya | Qisqich (kaliper) |
| 4 | Tub sonlar va atom yadrosi | "Juft korrelyatsiya · GUE" → nuqtalar orasidagi masofa, atom energiya pog'onalari va qarindosh naqsh | — | Oraliq shtrix-kod |
| Epilog | Uch front holati paneli | To'rt taxtaga muhr | — | Holat taxtasi |

Shifr, Klay mukofoti va rasmiy tan olinish tartibi 1-qismga, Lean tekshiruvchisi va yadro 2-qismga havola orqali yo'naltiriladi.

## O'zgarishlar
- 1.0 (2026-11-26): Birinchi e'lon. Infografika va asl matn farq qilgan joylar (67.25%→67.2%, 3 trillion son→balandlik 3 trillion va taxminan 12 trillion son, Hardy→Selberg, uran GUE→GOE/GUE) tuzatildi va matndagi AI-hukm burchagiga kiritildi. 7 ta rasm uchun faqat so'rov matni yozildi.

---

<a id="en"></a>

# The fruit fly's three fronts: how far the Riemann hypothesis had come (Riemann Lab commentary, Part 3)

Before the November 2026 proof announcement, how close had mathematicians come to the Riemann Hypothesis? On day three, the Fruit Fly Researcher picks up a magnifying glass and briefs us on the "three fronts."
The fruit fly's words are hard. So this time, the audience's **X1, X2, and X3 translate them into plain language for Haru, Sia, and Moa**. The Doctor and AbaBot just clap from the cheering line.

- Public address: https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html
- Previous parts: [Part 1, Haru's First Briefing](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Part 2, AbaBot's Proof Tree](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — repository [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · Reference date 2026-11-26

## Language

This series is available in the Korean original and six foreign-language editions.

- To choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. Opening a translated address stays on that edition.
- Append `?lang=en` (or similar) to the address to open directly in that language.
- Language edition files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents
| Files | Content |
|---|---|
| `index.html` | Table of contents · 3-line box · Characters (roles in Part 3) · Dashboard collection |
| `frontiers.html` | Prologue + four chapters + epilogue (three-fronts status board) + knowledge index and bundle |
| `assets/part3.js` | Five dashboards (no external libraries) |
| `assets/data.js` | Chapter 4 spacing data — generated by `code/make_data.py` |
| `assets/lab.css` · `assets/part3.css` | Parts 1 and 2 styles + Part 3 additions (hard-words / plain-words speech bubbles, cheering line, stamps) |
| `assets/chars/` | Character expression images (same as Parts 1 and 2) |
| `build/build.py` · `build/common.py` | Page generator — `python3 build/build.py` |
| `code/check_frontiers.py` | Page number check — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Source comparison notes · corrections made from the infographic · remaining items to verify |
| `docs/genspark_pixel/08_part3.txt` | Request text for seven 16-bit pixel-art images (until they arrive, "image in preparation" placeholders) |

## Flow and dashboards
| Chapter | Title | Fruit fly (hard words) → X1, X2, X3 (plain words) | Who asks the next chapter | Dashboard |
|---|---|---|---|---|
| Prologue | The Fruit Fly with a Magnifying Glass | "Three-pronged quantitative progress" → counts, shares, calipers | — | — |
| 1 | How many did we check? | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Observatory of checked points |
| 2 | What percentage lies on the line? | "Lower bound on κ" → at least this share sits on the line. 8 points in 46 years, 67.2% in 2026-08 | Haru | Progress bar: share |
| 3 | The caliper closing from both sides | "de Bruijn–Newman constant" → the temperature at which things merge when heated. 0 ≤ Λ ≤ 0.2; 0 if the proof is accepted | Sia | Calipers |
| 4 | Primes and atomic nuclei | "Pair correlation · GUE" → points keeping their distance from each other, a cousin of the energy levels of atoms | — | Spacing barcode |
| Epilogue | Three-front status board | Four boards stamped | — | Status board |

Links for the cipher, the Clay prize, and the formal recognition process go to Part 1; the Lean checker and kernel go to Part 2.

## Changes made
- 1.0 (2026-11-26): First public release. Corrected where the infographic differed from the source (67.25% → 67.2%; 3 trillion items → height 3 trillion, about 12 trillion items; Hardy → Selberg; uranium GUE → GOE/GUE) and reflected these in the AI judgment corner of the main text. Seven images: request text only.

---

<a id="zh"></a>

# 果蝇的三条战线——黎曼猜想走到哪一步了（黎曼猜想实验室解说第3部分）

在2026年11月证明消息传出之前，数学家们离黎曼猜想已经走到哪里了？第三天早晨，果蝇研究员拿着放大镜，为大家汇报“三条战线”。
果蝇的话很难懂。因此这次由观众席上的**X1、X2、X3用简单的话**转告给Haru、西娅和茉雅。博士和算盘宝只在助威区鼓掌。

- 公开地址：https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html
- 前篇：[第1部分 Haru的第一次汇报](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [第2部分 算盘宝的证明树](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) —— 仓库 [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 作者：安相善（M-Robo 公司 CEO） · 截至 2026-11-26

## 语言

本系列有韩语原文及6个外语版本可供阅读。

- 选择方法：点击页面顶部菜单的🌐语言选择框，或右下角的🌐横幅进行选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，若浏览器语言为受支持语言，会自动切换到该语言版本。通过译文地址访问则直接打开。
- 在地址末尾加上 `?lang=en` 等参数即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 构成
| 文件 | 内容 |
|---|---|
| `index.html` | 目录 · 三行摘要框 · 登场人物（第3部分角色） · 仪表盘合集 |
| `frontiers.html` | 序章 + 第4章 + 尾声（三条战线现状板）+ 知识索引·资料包 |
| `assets/part3.js` | 5种仪表盘（不使用外部库） |
| `assets/data.js` | 第4章间距数据 —— 由 `code/make_data.py` 生成 |
| `assets/lab.css` · `assets/part3.css` | 第1、2部分样式 + 第3部分追加（难词/易词气泡、助威区、印章） |
| `assets/chars/` | 角色表情图（与第1、2部分相同） |
| `build/build.py` · `build/common.py` | 页面生成器 —— `python3 build/build.py` |
| `code/check_frontiers.py` | 页面数字校验 —— `python3 code/check_frontiers.py`（mpmath） |
| `docs/FACT_CHECK.md` | 原文对照记录 · 信息图中修正之处 · 尚待确认事项 |
| `docs/genspark_pixel/08_part3.txt` | 7张16位像素画图片的请求文本（收到之前显示“图片准备中”占位） |

## 流程与仪表盘
| 章 | 标题 | 果蝇（难词）→ X1·X2·X3（易词） | 向下一章提问的人 | 仪表盘 |
|---|---|---|---|---|
| 序章 | 拿着放大镜的果蝇 | “三个方向的定量进展”→ 数量、比例、卡尺 | — | — |
| 1 | 确认了多少个 | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | 茉雅 | 已确认零点观测站 |
| 2 | 落在线上的零点占多少百分比？ | “κ的下界”→ 至少有百分之几落在线上。46年提升8个百分点，2026-08为67.2% | Haru | 比例进度条 |
| 3 | 从两侧夹紧的卡尺 | “de Bruijn–Newman常数”→ 加热后汇聚的温度。0 ≤ Λ ≤ 0.2，获认可则为0 | 西娅 | 卡尺（游标） |
| 4 | 素数与原子核 | “成对相关·GUE”→ 点与点保持距离，原子能级台阶及其近亲花纹 | — | 间距条码 |
| 尾声 | 三条战线现状板 | 在四张板上盖章 | — | 现状板 |

密码、克雷奖金及正式认可流程见第1部分，Lean评分器与内核见第2部分，将以链接形式引导阅读。

## 修改记录
- 1.0 (2026-11-26): First release. Corrected places where the infographic and the original differed (67.25%→67.2%, 3 trillion points→height 3 trillion / about 12 trillion points, Hardy→Selberg, uranium GUE→GOE/GUE) and reflected them in the AI-judgment notes in the text. The seven figures are only written as request prompts.

---

<a id="ja"></a>

# ショウジョウバエの3つの前線 — リーマン予想はどこまで来ていたか（リーマン予想研究室の解説 第3部）

2026年11月に証明のニュースが出る前、数学者たちはリーマン予想にどこまで近づいていたのでしょうか？3日目の朝、ショウジョウバエ研究員が虫眼鏡を手に「3つの前線」をブリーフィングします。
ショウジョウバエの話は難しいので、今回は傍聴席の**X1・X2・X3がやさしい言葉でハル・シア・モアに伝えます**。博士とアバボットは応援席で拍手するだけです。

- 公開アドレス: https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html
- 前の回: [第1部 ハルの最初のブリーフィング](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [第2部 アバボットの証明の木](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — リポジトリ [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 文・安尚善（株式会社M-Robo 代表）· 基準時点 2026-11-26

## 言語

このシリーズは韓国語の原本と外国語版6つで読めます。

- 選び方: 画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| ファイル | 内容 |
|---|---|
| `index.html` | 目次 · 3行ボックス · 登場人物（第3部の役割） · ダッシュボード集 |
| `frontiers.html` | プロローグ + 4章 + エピローグ（3つの前線の現況板） + 知識索引・パッケージ |
| `assets/part3.js` | ダッシュボード5種（外部ライブラリなし） |
| `assets/data.js` | 4章の間隔データ — `code/make_data.py`が作る |
| `assets/lab.css` · `assets/part3.css` | 第1・2部のスタイル + 第3部の追加（むずかしい言葉／やさしい言葉の吹き出し、応援席、スタンプ） |
| `assets/chars/` | キャラクターの表情画像（第1・2部と同じ） |
| `build/build.py` · `build/common.py` | ページ生成器 — `python3 build/build.py` |
| `code/check_frontiers.py` | ページの数字の検算 — `python3 code/check_frontiers.py`（mpmath） |
| `docs/FACT_CHECK.md` | 原文との照合記録 · インフォグラフィックで直した箇所 · 残っている確認項目 |
| `docs/genspark_pixel/08_part3.txt` | 16ビットのピクセルアート画像7枚の依頼文（受け取るまでは「画像準備中」の場所） |

## 流れとダッシュボード
| 章 | タイトル | ショウジョウバエ（むずかしい言葉） → X1・X2・X3（やさしい言葉） | 次の章へ問いかける人 | ダッシュボード |
|---|---|---|---|---|
| プロローグ | 虫眼鏡を持ったショウジョウバエ | 「3つの方向からの定量的な前進」 → 桁・割合・ノギス | — | — |
| 1 | いくつ確認したか | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | モア | 確認した点の観測所 |
| 2 | 線上の点は何%か | 「κの下限」 → 少なくとも何%は線の上。46年で8%p、2026-08は67.2% | ハル | 割合の進捗バー |
| 3 | 両側から締める挟み | 「ド・ブルイン–ニューマン定数」 → 温めると揃う温度。0 ≤ Λ ≤ 0.2、認められれば0 | シア | ノギス（キャリパー） |
| 4 | 素数と原子核 | 「双相関・GUE」 → 点どうしの距離の取り方、原子のエネルギーの階段と親戚の模様 | — | 間隔バーコード |
| エピローグ | 三つの戦線の現況ボード | 4枚の板にスタンプ | — | 現況板 |

暗号・クレイの賞金・正式な認定手続きは第1部、Lean採点機・カーネルは第2部へのリンクで案内します。

## 変更内容
- 1.0 (2026-11-26): 初公開。インフォグラフィックと原文が違う箇所（67.25%→67.2%、3兆個→高さ3兆・約12兆個、ハーディ→セルバーグ、ウラン GUE→GOE/GUE）を直し、本文のAI判断コーナーに反映。画像7枚は依頼文だけ作成。

---

<a id="uz"></a>

# Meva pashshasining uch jabhasi — Riman gipotezasi qayergacha yetgan edi (Riman gipotezasi laboratoriyasi sharhi, 3-qism)

2026-yil noyabr isboti e'lon qilinishidan oldin matematiklar Riman gipotezasiga qanchalik yaqinlashgan edi? Toʻrtinchi kuni ertalab meva pashshasi tadqiqotchisi bÿtta bÿsh oyna bilan "uch jabhani" tushuntiradi.
Meva pashshasining gapi qiyin. Shuning uchun bu safar tomoshabindagi **X1, X2, X3 ni oddiy tilda Haru, Sia va Moa ga** yetkazadi. Doktor va AbaBot esa tomoshabin qatoridan qarsak chalishadi.

- Ochiq manzil: https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html
- Oldingi qismlar: [1-qism Haruning birinchi brifingi](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [2-qism AbaBotning isbot daraxti](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — ombor [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · hisob sanasi 2026-11-26

## Til

Bu seriya koreys asl nusxasi va 6 ta chet tilidagi nashrda o'qilishi mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreys sahifasiga birinchi marta kirganda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nashrga o'tiladi. Tarjima manzili bilan kirilsa, o'sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Til fayllari `nom.tilkodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tarkib
| Fayllar | Mazmun |
|---|---|
| `index.html` | Mundarija · 3 qatorli quti · qatnashuvchilar (3-qism rollari) · dashboardlar to'plami |
| `frontiers.html` | Prolog + 4-bob + Epilog (uch jabha holat taxtasi) + bilimlar indeksi va to'plam |
| `assets/part3.js` | 5 ta dashboard (tashqi kutubxona yo'q) |
| `assets/data.js` | 4-bob oraliq ma'lumotlari — `code/make_data.py` yaratadi |
| `assets/lab.css` · `assets/part3.css` | 1 va 2-qism uslubi + 3-qism qo'shimchalari (qiyin so'z / oson so'z nutq pufakchalari, shior qatori, muhr) |
| `assets/chars/` | Qahramonlar ifoda rasmlari (1 va 2-qism bilan bir xil) |
| `build/build.py` · `build/common.py` | Sahifa generatori — `python3 build/build.py` |
| `code/check_frontiers.py` | Sahifa raqamlarini tekshirish — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Asl matn bilan solishtirish yozuvi · infografikada tuzatilgan joylar · qolgan tekshiriladigan bandlar |
| `docs/genspark_pixel/08_part3.txt` | 16-bit piksel-art rasmlarning 7 ta so'rov matni (olinmaguncha "rasm tayyorlanmoqda" o'rnida) |

## Oqim va dashboardlar
| Bob | Sarlavha | Meva pashshasi (qiyin so'z) → X1·X2·X3 (oson so'z) | Keyingi bobga savol beradigan kishi | Dashboard |
|---|---|---|---|---|
| Prolog | Lupa ushlagan Meva pashshasi | "Uch yo'nalishdagi miqdoriy yutuqlar" → sanoq, foiz, qisqich | — | — |
| 1 | Necha nuqtani tekshirdik | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Tekshirilgan nuqtalar kuzatuv punkti |
| 2 | Chiziq ustidagi nuqtalar necha foiz | "κ ning quyi chegarasi" → kamida necha foiz chiziq ustida. 46 yilda 8 foiz band, 2026-08 da 67.2% | Haru | Foiz yo'li paneli |
| 3 | Ikki tomondan siqadigan qisqich | "De Bruijn–Newman doimiysi" → isitganda birlashadigan harorat. 0 ≤ Λ ≤ 0.2, tan olinsa 0 | Siya | Qisqich (kaliper) |
| 4 | Tub sonlar va atom yadrosi | "Juft korrelyatsiya · GUE" → nuqtalar orasidagi masofa, atom energiya pog'onalari va qarindosh naqsh | — | Oraliq shtrix-kod |
| Epilog | Uch front holati paneli | To'rt taxtaga muhr | — | Holat taxtasi |

Shifr, Klay mukofoti va rasmiy tan olinish tartibi 1-qismga, Lean tekshiruvchisi va yadro 2-qismga havola orqali yo'naltiriladi.

## O'zgarishlar
- 1.0 (2026-11-26): Birinchi e'lon. Infografika va asl matn farq qilgan joylar (67.25%→67.2%, 3 trillion son→balandlik 3 trillion va taxminan 12 trillion son, Hardy→Selberg, uran GUE→GOE/GUE) tuzatildi va matndagi AI-hukm burchagiga kiritildi. 7 ta rasm uchun faqat so'rov matni yozildi.

---

<a id="ru"></a>

# Три фронта дрозофилы — как далеко продвинулась гипотеза Римана (разбор лаборатории гипотезы Римана, часть 3)

До новости о доказательстве в ноябре 2026 года, насколько математики подошли к гипотезе Римана? Утром третьего дня исследователь-дрозофила с лупой проводит брифинг по «трём фронтам».
Язык дрозофилы сложен. Поэтому на этот раз **X1, X2 и X3 из зала просто объясняют Ха-ру, Сие и Моа**. Доктор и АбаБот аплодируют с болельщицкой скамьи.

- Публичный адрес: https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html
- Предыдущие части: [Часть 1 Первый брифинг Ха-ру](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Часть 2 Дерево доказательств АбаБота](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — репозиторий [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Текст · Ан Сансун (генеральный директор M-Robo) · на 2026-11-26

## Язык

Эта серия доступна в корейском оригинале и в шести зарубежных версиях.

- Как выбрать: в верхнем меню выберите окно 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом входе на корейскую страницу, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Адрес языковой версии открывается сразу.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` и т. п.
- Файлы языковых версий имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Файлы | Содержание |
|---|---|
| `index.html` | Оглавление · трёхстрочный блок · персонажи (роли части 3) · набор панелей |
| `frontiers.html` | Пролог + 4 главы + эпилог (табло трёх фронтов) + указатель знаний и пакет материалов |
| `assets/part3.js` | 5 панелей (без внешних библиотек) |
| `assets/data.js` | Данные главы 4 — создаёт `code/make_data.py` |
| `assets/lab.css` · `assets/part3.css` | Стили частей 1 и 2 + дополнения части 3 (сноски «трудные / простые слова», болельщицкая полоса, печати) |
| `assets/chars/` | Картинки с выражениями персонажей (как в частях 1 и 2) |
| `build/build.py` · `build/common.py` | Генератор страниц — `python3 build/build.py` |
| `code/check_frontiers.py` | Проверка чисел страниц — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Журнал сверки с оригиналом · места, исправленные в инфографике · пункты, которые ещё нужно проверить |
| `docs/genspark_pixel/08_part3.txt` | Запрос на 7 пиксельных картинок в 16 бит (до их получения вместо них «картинка готовится») |

## Ход и панели
| Глава | Название | Дрозофила (трудные слова) → X1, X2, X3 (простые слова) | Кто задаёт вопрос следующей главе | Панель |
|---|---|---|---|---|
| Пролог | Дрозофила с лупой | «Три направления количественного прогресса» → счёт, доли, штангенциркуль | — | — |
| 1 | Сколько точек проверено | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Моа | Обсерватория проверенных точек |
| 2 | Какой процент точек лежит на линии | «Нижняя граница κ» → как минимум столько-то % на линии. За 46 лет 8 п.п., 2026-08 — 67,2% | Хару | Полоса прогресса доли |
| 3 | Клещи, сжимающие с двух сторон | «Константа де Брёйна–Ньюмена» → температура, при которой всё сходится. 0 ≤ Λ ≤ 0,2, при признании — 0 | Сия | Штангенциркуль |
| 4 | Простые числа и ядра атомов | «Парная корреляция и GUE» → точки держатся на расстоянии, родственный узор лестницы атомных энергий | — | Штрихкод интервалов |
| Эпилог | Табло трёх фронтов | Печати на четыре доски | — | Табло |

Шифр, призовые деньги Клея и официальная процедура признания отсылаются к части 1, а проверка в Lean и ядро — к части 2.

## Журнал изменений
- 1.0 (2026-11-26): первый выпуск. Исправлены места, где инфографика расходилась с оригиналом (67,25% → 67,2%; 3 трлн штук → высота 3 трлн и около 12 трлн штук; Харди → Сельберг; уран GUE → GOE/GUE), и это отражено в разделе ИИ-оценок основного текста. Для 7 картинок написан только запрос.

---

<a id="vi"></a>

# Ba mặt trận của ruồi giấm — Giả thuyết Riemann đã tới đâu (Phần 3 bài giải thích phòng nghiên cứu Giả thuyết Riemann)

Trước tin chứng minh tháng 11 năm 2026, các nhà toán học đã tiến gần Giả thuyết Riemann tới đâu? Sáng ngày thứ ba, nhà nghiên cứu Ruồi giấm cầm kính lúp và báo cáo về "ba mặt trận".
Lời của ruồi giấm khó hiểu. Vì vậy lần này **X1, X2, X3 ở khán phòng sẽ nói lại bằng lời dễ hiểu cho Haru, Sia và Moa**. Tiến sĩ và AbaBot chỉ vỗ tay ở dải cổ vũ.

- Địa chỉ công khai: https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html
- Phần trước: [Phần 1 Bản báo cáo đầu tiên của Haru](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Phần 2 Cây chứng minh của AbaBot](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — kho lưu trữ [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Biên soạn: Ahn Sangsun (Giám đốc điều hành M-Robo) · Thời điểm tham chiếu 2026-11-26

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 chọn ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Tệp | Nội dung |
|---|---|
| `index.html` | Mục lục · hộp 3 dòng · nhân vật (vai trò trong Phần 3) · tập hợp bảng điều khiển |
| `frontiers.html` | Mở đầu + 4 chương + hậu kỳ (bảng tình hình ba mặt trận) + chỉ mục tri thức · gói tài liệu |
| `assets/part3.js` | 5 bảng điều khiển (không dùng thư viện ngoài) |
| `assets/data.js` | Dữ liệu Chương 4 — do `code/make_data.py` tạo ra |
| `assets/lab.css` · `assets/part3.css` | Kiểu của Phần 1–2 + bổ sung Phần 3 (bong bóng từ khó / dễ, dải cổ vũ, con dấu) |
| `assets/chars/` | Tranh biểu cảm nhân vật (giống Phần 1–2) |
| `build/build.py` · `build/common.py` | Bộ tạo trang — `python3 build/build.py` |
| `code/check_frontiers.py` | Kiểm tra số liệu trang — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Ghi chép đối chiếu bản gốc · chỗ đã sửa trong infographic · mục còn cần xác nhận |
| `docs/genspark_pixel/08_part3.txt` | Yêu cầu 7 bức tranh pixel art 16-bit (trước khi nhận được, hiển thị "đang chuẩn bị tranh") |

## Luồng và bảng điều khiển
| Chương | Tiêu đề | Ruồi giấm (từ khó) → X1·X2·X3 (từ dễ) | Người hỏi sang chương sau | Bảng điều khiển |
|---|---|---|---|---|
| Mở đầu | Ruồi giấm cầm kính lúp | "Tiến bộ định lượng theo ba hướng" → số lượng, tỷ lệ, compa | — | — |
| 1 | Đã kiểm tra bao nhiêu điểm | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Đài quan sát các điểm đã kiểm tra |
| 2 | Bao nhiêu phần trăm điểm nằm trên vạch | "Cận dưới của κ" → ít nhất bao nhiêu phần trăm nằm trên vạch. 46 năm tăng 8 điểm phần trăm, 2026-08 là 67,2% | Haru | Thanh tiến độ tỷ lệ |
| 3 | Compa kẹp từ hai phía | "Hằng số de Bruijn–Newman" → nhiệt độ mà các nghiệm dồn lại khi nung. 0 ≤ Λ ≤ 0,2, nếu được chấp nhận thì bằng 0 | Sia | Compa (thước cặp) |
| 4 | Số nguyên tố và hạt nhân nguyên tử | "Tương quan cặp · GUE" → các điểm giữ khoảng cách với nhau, họa tiết giống bậc năng lượng nguyên tử | — | Mã vạch khoảng cách |
| Hậu kỳ | Bảng tình hình ba mặt trận | Con dấu trên bốn tấm bảng | — | Bảng tình hình |

Mật mã, tiền thưởng Clay và thủ tục công nhận chính thức được liên kết sang Phần 1; bộ chấm Lean và nhân (kernel) được liên kết sang Phần 2.

## Nội dung đã thay đổi
- 1.0 (2026-11-26): Bản đầu tiên công bố. Sửa các chỗ khác nhau giữa infographic và bản gốc (67,25%→67,2%, 3 nghìn tỷ điểm→độ cao 3 nghìn tỷ và khoảng 12 nghìn tỷ điểm, Hardy→Selberg, GUE→GOE/GUE cho ma trận ngẫu nhiên uranium) và phản ánh vào mục phán đoán AI trong bài. Bảy hình minh họa chỉ viết yêu cầu.

---

<a id="ru"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Три фронта дрозофилы — как далеко продвинулась гипотеза Римана (разбор лаборатории гипотезы Римана, часть 3)

До новости о доказательстве в ноябре 2026 года, насколько математики подошли к гипотезе Римана? На третий день утром Исследователь-дрозофила с лупой представляет «три фронта».
Язык дрозофилы сложен. Поэтому на этот раз **X1, X2 и X3 из зала просто объясняют Ха-ру, Сие и Моа**. Доктор и АбаБот аплодируют с болельщицкой скамьи.

- Публичный адрес: https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html
- Предыдущие части: [Часть 1 Первый брифинг Ха-ру](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Часть 2 Дерево доказательств АбаБота](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — репозиторий [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Текст · Ан Сансун (генеральный директор M-Robo) · на 2026-11-26

## Язык

Эта серия доступна в корейском оригинале и в шести зарубежных версиях.

- Как выбрать: в верхнем меню выберите окно 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом входе на корейскую страницу, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Адрес языковой версии открывается сразу.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` и т. п.
- Файлы языковых версий имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Файлы | Содержание |
|---|---|
| `index.html` | Оглавление · трёхстрочный блок · персонажи (роли части 3) · набор панелей |
| `frontiers.html` | Пролог + 4 главы + эпилог (табло трёх фронтов) + указатель знаний и пакет материалов |
| `assets/part3.js` | 5 панелей (без внешних библиотек) |
| `assets/data.js` | Данные главы 4 — создаёт `code/make_data.py` |
| `assets/lab.css` · `assets/part3.css` | Стили частей 1 и 2 + дополнения части 3 (сноски «трудные / простые слова», болельщицкая полоса, печати) |
| `assets/chars/` | Картинки с выражениями персонажей (как в частях 1 и 2) |
| `build/build.py` · `build/common.py` | Генератор страниц — `python3 build/build.py` |
| `code/check_frontiers.py` | Проверка чисел страниц — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Журнал сверки с оригиналом · места, исправленные в инфографике · пункты, которые ещё нужно проверить |
| `docs/genspark_pixel/08_part3.txt` | Запрос на 7 пиксельных картинок в 16 бит (до их получения вместо них «картинка готовится») |

## Ход и панели
| Глава | Название | Дрозофила (трудные слова) → X1, X2, X3 (простые слова) | Кто задаёт вопрос следующей главе | Панель |
|---|---|---|---|---|
| Пролог | Дрозофила с лупой | «Три направления количественного прогресса» → счёт, доли, штангенциркуль | — | — |
| 1 | Сколько точек проверено | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Моа | Обсерватория проверенных точек |
| 2 | Какой процент точек лежит на линии | «Нижняя граница κ» → как минимум столько-то % на линии. За 46 лет 8 п.п., 2026-08 — 67,2% | Хару | Полоса прогресса доли |
| 3 | Клещи, сжимающие с двух сторон | «Константа де Брёйна–Ньюмена» → температура, при которой всё сходится. 0 ≤ Λ ≤ 0,2, при признании — 0 | Сия | Штангенциркуль |
| 4 | Простые числа и ядра атомов | «Парная корреляция и GUE» → точки держатся на расстоянии, родственный узор лестницы атомных энергий | — | Штрихкод интервалов |
| Эпилог | Табло трёх фронтов | Печати на четыре доски | — | Табло |

Шифр, призовые деньги Клея и официальная процедура признания отсылаются к части 1, а проверка в Lean и ядро — к части 2.

## Журнал изменений
- 1.0 (2026-11-26): первый выпуск. Исправлены места, где инфографика расходилась с оригиналом (67,25% → 67,2%; 3 трлн штук → высота 3 трлн и около 12 трлн штук; Харди → Сельберг; уран GUE → GOE/GUE), и это отражено в разделе ИИ-оценок основного текста. Для 7 картинок написан только запрос.

---

<a id="en"></a>

# The fruit fly's three fronts: how far the Riemann hypothesis had come (Riemann Lab commentary, Part 3)

Before the November 2026 proof announcement, how close had mathematicians come to the Riemann Hypothesis? On day three, the Fruit Fly Researcher picks up a magnifying glass and briefs us on the "three fronts."
The fruit fly's words are hard. So this time, the audience's **X1, X2, and X3 translate them into plain language for Haru, Sia, and Moa**. The Doctor and AbaBot just clap from the cheering line.

- Public address: https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html
- Previous parts: [Part 1, Haru's First Briefing](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Part 2, AbaBot's Proof Tree](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — repository [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · Reference date 2026-11-26

## Language

This series is available in the Korean original and six foreign-language editions.

- To choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. Opening a translated address stays on that edition.
- Append `?lang=en` (or similar) to the address to open directly in that language.
- Language edition files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents
| Files | Content |
|---|---|
| `index.html` | Table of contents · 3-line box · Characters (roles in Part 3) · Dashboard collection |
| `frontiers.html` | Prologue + four chapters + epilogue (three-fronts status board) + knowledge index and bundle |
| `assets/part3.js` | Five dashboards (no external libraries) |
| `assets/data.js` | Chapter 4 spacing data — generated by `code/make_data.py` |
| `assets/lab.css` · `assets/part3.css` | Parts 1 and 2 styles + Part 3 additions (hard-words / plain-words speech bubbles, cheering line, stamps) |
| `assets/chars/` | Character expression images (same as Parts 1 and 2) |
| `build/build.py` · `build/common.py` | Page generator — `python3 build/build.py` |
| `code/check_frontiers.py` | Page number check — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Source comparison notes · corrections made from the infographic · remaining items to verify |
| `docs/genspark_pixel/08_part3.txt` | Request text for seven 16-bit pixel-art images (until they arrive, "image in preparation" placeholders) |

## Flow and dashboards
| Chapter | Title | Fruit fly (hard words) → X1, X2, X3 (plain words) | Who asks the next chapter | Dashboard |
|---|---|---|---|---|
| Prologue | The Fruit Fly with a Magnifying Glass | "Three-pronged quantitative progress" → counts, shares, calipers | — | — |
| 1 | How many did we check? | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Observatory of checked points |
| 2 | What percentage lies on the line? | "Lower bound on κ" → at least this share sits on the line. 8 points in 46 years, 67.2% in 2026-08 | Haru | Progress bar: share |
| 3 | The caliper closing from both sides | "de Bruijn–Newman constant" → the temperature at which things merge when heated. 0 ≤ Λ ≤ 0.2; 0 if the proof is accepted | Sia | Calipers |
| 4 | Primes and atomic nuclei | "Pair correlation · GUE" → points keeping their distance from each other, a cousin of the energy levels of atoms | — | Spacing barcode |
| Epilogue | Three-front status board | Four boards stamped | — | Status board |

Links for the cipher, the Clay prize, and the formal recognition process go to Part 1; the Lean checker and kernel go to Part 2.

## Changes made
- 1.0 (2026-11-26): First public release. Corrected where the infographic differed from the source (67.25% → 67.2%; 3 trillion items → height 3 trillion, about 12 trillion items; Hardy → Selberg; uranium GUE → GOE/GUE) and reflected these in the AI judgment corner of the main text. Seven images: request text only.

---

<a id="zh"></a>

# 果蝇的三条战线——黎曼猜想走到哪一步了（黎曼猜想实验室解说第3部分）

在2026年11月证明消息传出之前，数学家们离黎曼猜想已经走到哪里了？第三天早晨，果蝇研究员拿着放大镜，为大家汇报“三条战线”。
果蝇的话很难懂。因此这次由观众席上的**X1、X2、X3用简单的话**转告给Haru、西娅和茉雅。博士和算盘宝只在助威区鼓掌。

- 公开地址：https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html
- 前篇：[第1部分 Haru的第一次汇报](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [第2部分 算盘宝的证明树](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) —— 仓库 [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 作者：安相善（M-Robo 公司 CEO） · 截至 2026-11-26

## 语言

本系列有韩语原文及6个外语版本可供阅读。

- 选择方法：点击页面顶部菜单的🌐语言选择框，或右下角的🌐横幅进行选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，若浏览器语言为受支持语言，会自动切换到该语言版本。通过译文地址访问则直接打开。
- 在地址末尾加上 `?lang=en` 等参数即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 构成
| 文件 | 内容 |
|---|---|
| `index.html` | 目录 · 三行摘要框 · 登场人物（第3部分角色） · 仪表盘合集 |
| `frontiers.html` | 序章 + 第4章 + 尾声（三条战线现状板）+ 知识索引·资料包 |
| `assets/part3.js` | 5种仪表盘（不使用外部库） |
| `assets/data.js` | 第4章间距数据 —— 由 `code/make_data.py` 生成 |
| `assets/lab.css` · `assets/part3.css` | 第1、2部分样式 + 第3部分追加（难词/易词气泡、助威区、印章） |
| `assets/chars/` | 角色表情图（与第1、2部分相同） |
| `build/build.py` · `build/common.py` | 页面生成器 —— `python3 build/build.py` |
| `code/check_frontiers.py` | 页面数字校验 —— `python3 code/check_frontiers.py`（mpmath） |
| `docs/FACT_CHECK.md` | 原文对照记录 · 信息图中修正之处 · 尚待确认事项 |
| `docs/genspark_pixel/08_part3.txt` | 7张16位像素画图片的请求文本（收到之前显示“图片准备中”占位） |

## 流程与仪表盘
| 章 | 标题 | 果蝇（难词）→ X1·X2·X3（易词） | 向下一章提问的人 | 仪表盘 |
|---|---|---|---|---|
| 序章 | 拿着放大镜的果蝇 | “三个方向的定量进展”→ 数量、比例、卡尺 | — | — |
| 1 | 确认了多少个 | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | 茉雅 | 已确认零点观测站 |
| 2 | 落在线上的零点占多少百分比？ | “κ的下界”→ 至少有百分之几落在线上。46年提升8个百分点，2026-08为67.2% | Haru | 比例进度条 |
| 3 | 从两侧夹紧的卡尺 | “de Bruijn–Newman常数”→ 加热后汇聚的温度。0 ≤ Λ ≤ 0.2，获认可则为0 | 西娅 | 卡尺（游标） |
| 4 | 素数与原子核 | “成对相关·GUE”→ 点与点保持距离，原子能级台阶及其近亲花纹 | — | 间距条码 |
| 尾声 | 三条战线现状板 | 在四张板上盖章 | — | 现状板 |

密码、克雷奖金及正式认可流程见第1部分，Lean评分器与内核见第2部分，将以链接形式引导阅读。

## 修改记录
- 1.0 (2026-11-26): First release. Corrected places where the infographic and the original differed (67.25%→67.2%, 3 trillion points→height 3 trillion / about 12 trillion points, Hardy→Selberg, uranium GUE→GOE/GUE) and reflected them in the AI-judgment notes in the text. The seven figures are only written as request prompts.

---

<a id="ja"></a>

# ショウジョウバエの3つの前線 — リーマン予想はどこまで来ていたか（リーマン予想研究室の解説 第3部）

2026年11月に証明のニュースが出る前、数学者たちはリーマン予想にどこまで近づいていたのでしょうか？3日目の朝、ショウジョウバエ研究員が虫眼鏡を手に「3つの前線」をブリーフィングします。
ショウジョウバエの話は難しいので、今回は傍聴席の**X1・X2・X3がやさしい言葉でハル・シア・モアに伝えます**。博士とアバボットは応援席で拍手するだけです。

- 公開アドレス: https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html
- 前の回: [第1部 ハルの最初のブリーフィング](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [第2部 アバボットの証明の木](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — リポジトリ [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 文・安尚善（株式会社M-Robo 代表）· 基準時点 2026-11-26

## 言語

このシリーズは韓国語の原本と外国語版6つで読めます。

- 選び方: 画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| ファイル | 内容 |
|---|---|
| `index.html` | 目次 · 3行ボックス · 登場人物（第3部の役割） · ダッシュボード集 |
| `frontiers.html` | プロローグ + 4章 + エピローグ（3つの前線の現況板） + 知識索引・パッケージ |
| `assets/part3.js` | ダッシュボード5種（外部ライブラリなし） |
| `assets/data.js` | 4章の間隔データ — `code/make_data.py`が作る |
| `assets/lab.css` · `assets/part3.css` | 第1・2部のスタイル + 第3部の追加（むずかしい言葉／やさしい言葉の吹き出し、応援席、スタンプ） |
| `assets/chars/` | キャラクターの表情画像（第1・2部と同じ） |
| `build/build.py` · `build/common.py` | ページ生成器 — `python3 build/build.py` |
| `code/check_frontiers.py` | ページの数字の検算 — `python3 code/check_frontiers.py`（mpmath） |
| `docs/FACT_CHECK.md` | 原文との照合記録 · インフォグラフィックで直した箇所 · 残っている確認項目 |
| `docs/genspark_pixel/08_part3.txt` | 16ビットのピクセルアート画像7枚の依頼文（受け取るまでは「画像準備中」の場所） |

## 流れとダッシュボード
| 章 | タイトル | ショウジョウバエ（むずかしい言葉） → X1・X2・X3（やさしい言葉） | 次の章へ問いかける人 | ダッシュボード |
|---|---|---|---|---|
| プロローグ | 虫眼鏡を持ったショウジョウバエ | 「3つの方向からの定量的な前進」 → 桁・割合・ノギス | — | — |
| 1 | いくつ確認したか | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | モア | 確認した点の観測所 |
| 2 | 線上の点は何%か | 「κの下限」 → 少なくとも何%は線の上。46年で8%p、2026-08は67.2% | ハル | 割合の進捗バー |
| 3 | 両側から締める挟み | 「ド・ブルイン–ニューマン定数」 → 温めると揃う温度。0 ≤ Λ ≤ 0.2、認められれば0 | シア | ノギス（キャリパー） |
| 4 | 素数と原子核 | 「双相関・GUE」 → 点どうしの距離の取り方、原子のエネルギーの階段と親戚の模様 | — | 間隔バーコード |
| エピローグ | 三つの戦線の現況ボード | 4枚の板にスタンプ | — | 現況板 |

暗号・クレイの賞金・正式な認定手続きは第1部、Lean採点機・カーネルは第2部へのリンクで案内します。

## 変更内容
- 1.0 (2026-11-26): 初公開。インフォグラフィックと原文が違う箇所（67.25%→67.2%、3兆個→高さ3兆・約12兆個、ハーディ→セルバーグ、ウラン GUE→GOE/GUE）を直し、本文のAI判断コーナーに反映。画像7枚は依頼文だけ作成。

---

<a id="uz"></a>

# Meva pashshasining uch jabhasi — Riman gipotezasi qayergacha yetgan edi (Riman gipotezasi laboratoriyasi sharhi, 3-qism)

2026-yil noyabr isboti e'lon qilinishidan oldin matematiklar Riman gipotezasiga qanchalik yaqinlashgan edi? Toʻrtinchi kuni ertalab meva pashshasi tadqiqotchisi bÿtta bÿsh oyna bilan "uch jabhani" tushuntiradi.
Meva pashshasining gapi qiyin. Shuning uchun bu safar tomoshabindagi **X1, X2, X3 ni oddiy tilda Haru, Sia va Moa ga** yetkazadi. Doktor va AbaBot esa tomoshabin qatoridan qarsak chalishadi.

- Ochiq manzil: https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html
- Oldingi qismlar: [1-qism Haruning birinchi brifingi](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [2-qism AbaBotning isbot daraxti](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — ombor [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · hisob sanasi 2026-11-26

## Til

Bu seriya koreys asl nusxasi va 6 ta chet tilidagi nashrda o'qilishi mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreys sahifasiga birinchi marta kirganda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nashrga o'tiladi. Tarjima manzili bilan kirilsa, o'sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Til fayllari `nom.tilkodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tarkib
| Fayllar | Mazmun |
|---|---|
| `index.html` | Mundarija · 3 qatorli quti · qatnashuvchilar (3-qism rollari) · dashboardlar to'plami |
| `frontiers.html` | Prolog + 4-bob + Epilog (uch jabha holat taxtasi) + bilimlar indeksi va to'plam |
| `assets/part3.js` | 5 ta dashboard (tashqi kutubxona yo'q) |
| `assets/data.js` | 4-bob oraliq ma'lumotlari — `code/make_data.py` yaratadi |
| `assets/lab.css` · `assets/part3.css` | 1 va 2-qism uslubi + 3-qism qo'shimchalari (qiyin so'z / oson so'z nutq pufakchalari, shior qatori, muhr) |
| `assets/chars/` | Qahramonlar ifoda rasmlari (1 va 2-qism bilan bir xil) |
| `build/build.py` · `build/common.py` | Sahifa generatori — `python3 build/build.py` |
| `code/check_frontiers.py` | Sahifa raqamlarini tekshirish — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Asl matn bilan solishtirish yozuvi · infografikada tuzatilgan joylar · qolgan tekshiriladigan bandlar |
| `docs/genspark_pixel/08_part3.txt` | 16-bit piksel-art rasmlarning 7 ta so'rov matni (olinmaguncha "rasm tayyorlanmoqda" o'rnida) |

## Oqim va dashboardlar
| Bob | Sarlavha | Meva pashshasi (qiyin so'z) → X1·X2·X3 (oson so'z) | Keyingi bobga savol beradigan kishi | Dashboard |
|---|---|---|---|---|
| Prolog | Lupa ushlagan Meva pashshasi | "Uch yo'nalishdagi miqdoriy yutuqlar" → sanoq, foiz, qisqich | — | — |
| 1 | Necha nuqtani tekshirdik | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Tekshirilgan nuqtalar kuzatuv punkti |
| 2 | Chiziq ustidagi nuqtalar necha foiz | "κ ning quyi chegarasi" → kamida necha foiz chiziq ustida. 46 yilda 8 foiz band, 2026-08 da 67.2% | Haru | Foiz yo'li paneli |
| 3 | Ikki tomondan siqadigan qisqich | "De Bruijn–Newman doimiysi" → isitganda birlashadigan harorat. 0 ≤ Λ ≤ 0.2, tan olinsa 0 | Siya | Qisqich (kaliper) |
| 4 | Tub sonlar va atom yadrosi | "Juft korrelyatsiya · GUE" → nuqtalar orasidagi masofa, atom energiya pog'onalari va qarindosh naqsh | — | Oraliq shtrix-kod |
| Epilog | Uch front holati paneli | To'rt taxtaga muhr | — | Holat taxtasi |

Shifr, Klay mukofoti va rasmiy tan olinish tartibi 1-qismga, Lean tekshiruvchisi va yadro 2-qismga havola orqali yo'naltiriladi.

## O'zgarishlar
- 1.0 (2026-11-26): Birinchi e'lon. Infografika va asl matn farq qilgan joylar (67.25%→67.2%, 3 trillion son→balandlik 3 trillion va taxminan 12 trillion son, Hardy→Selberg, uran GUE→GOE/GUE) tuzatildi va matndagi AI-hukm burchagiga kiritildi. 7 ta rasm uchun faqat so'rov matni yozildi.

---

<a id="ru"></a>

# Три фронта дрозофилы — как далеко продвинулась гипотеза Римана (разбор лаборатории гипотезы Римана, часть 3)

До новости о доказательстве в ноябре 2026 года, насколько математики подошли к гипотезе Римана? Утром третьего дня исследователь-дрозофила с лупой проводит брифинг по «трём фронтам».
Язык дрозофилы сложен. Поэтому на этот раз **X1, X2 и X3 из зала просто объясняют Ха-ру, Сие и Моа**. Доктор и АбаБот аплодируют с болельщицкой скамьи.

- Публичный адрес: https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html
- Предыдущие части: [Часть 1 Первый брифинг Ха-ру](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Часть 2 Дерево доказательств АбаБота](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — репозиторий [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Текст · Ан Сансун (генеральный директор M-Robo) · на 2026-11-26

## Язык

Эта серия доступна в корейском оригинале и в шести зарубежных версиях.

- Как выбрать: в верхнем меню выберите окно 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом входе на корейскую страницу, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Адрес языковой версии открывается сразу.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` и т. п.
- Файлы языковых версий имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Файлы | Содержание |
|---|---|
| `index.html` | Оглавление · трёхстрочный блок · персонажи (роли части 3) · набор панелей |
| `frontiers.html` | Пролог + 4 главы + эпилог (табло трёх фронтов) + указатель знаний и пакет материалов |
| `assets/part3.js` | 5 панелей (без внешних библиотек) |
| `assets/data.js` | Данные главы 4 — создаёт `code/make_data.py` |
| `assets/lab.css` · `assets/part3.css` | Стили частей 1 и 2 + дополнения части 3 (сноски «трудные / простые слова», болельщицкая полоса, печати) |
| `assets/chars/` | Картинки с выражениями персонажей (как в частях 1 и 2) |
| `build/build.py` · `build/common.py` | Генератор страниц — `python3 build/build.py` |
| `code/check_frontiers.py` | Проверка чисел страниц — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Журнал сверки с оригиналом · места, исправленные в инфографике · пункты, которые ещё нужно проверить |
| `docs/genspark_pixel/08_part3.txt` | Запрос на 7 пиксельных картинок в 16 бит (до их получения вместо них «картинка готовится») |

## Ход и панели
| Глава | Название | Дрозофила (трудные слова) → X1, X2, X3 (простые слова) | Кто задаёт вопрос следующей главе | Панель |
|---|---|---|---|---|
| Пролог | Дрозофила с лупой | «Три направления количественного прогресса» → счёт, доли, штангенциркуль | — | — |
| 1 | Сколько точек проверено | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Моа | Обсерватория проверенных точек |
| 2 | Какой процент точек лежит на линии | «Нижняя граница κ» → как минимум столько-то % на линии. За 46 лет 8 п.п., 2026-08 — 67,2% | Хару | Полоса прогресса доли |
| 3 | Клещи, сжимающие с двух сторон | «Константа де Брёйна–Ньюмена» → температура, при которой всё сходится. 0 ≤ Λ ≤ 0,2, при признании — 0 | Сия | Штангенциркуль |
| 4 | Простые числа и ядра атомов | «Парная корреляция и GUE» → точки держатся на расстоянии, родственный узор лестницы атомных энергий | — | Штрихкод интервалов |
| Эпилог | Табло трёх фронтов | Печати на четыре доски | — | Табло |

Шифр, призовые деньги Клея и официальная процедура признания отсылаются к части 1, а проверка в Lean и ядро — к части 2.

## Журнал изменений
- 1.0 (2026-11-26): первый выпуск. Исправлены места, где инфографика расходилась с оригиналом (67,25% → 67,2%; 3 трлн штук → высота 3 трлн и около 12 трлн штук; Харди → Сельберг; уран GUE → GOE/GUE), и это отражено в разделе ИИ-оценок основного текста. Для 7 картинок написан только запрос.

---

<a id="vi"></a>

# Ba mặt trận của ruồi giấm — Giả thuyết Riemann đã tới đâu (Phần 3 bài giải thích phòng nghiên cứu Giả thuyết Riemann)

Trước tin chứng minh tháng 11 năm 2026, các nhà toán học đã tiến gần Giả thuyết Riemann tới đâu? Sáng ngày thứ ba, nhà nghiên cứu Ruồi giấm cầm kính lúp và báo cáo về "ba mặt trận".
Lời của ruồi giấm khó hiểu. Vì vậy lần này **X1, X2, X3 ở khán phòng sẽ nói lại bằng lời dễ hiểu cho Haru, Sia và Moa**. Tiến sĩ và AbaBot chỉ vỗ tay ở dải cổ vũ.

- Địa chỉ công khai: https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html
- Phần trước: [Phần 1 Bản báo cáo đầu tiên của Haru](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Phần 2 Cây chứng minh của AbaBot](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — kho lưu trữ [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Biên soạn: Ahn Sangsun (Giám đốc điều hành M-Robo) · Thời điểm tham chiếu 2026-11-26

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 chọn ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Tệp | Nội dung |
|---|---|
| `index.html` | Mục lục · hộp 3 dòng · nhân vật (vai trò trong Phần 3) · tập hợp bảng điều khiển |
| `frontiers.html` | Mở đầu + 4 chương + hậu kỳ (bảng tình hình ba mặt trận) + chỉ mục tri thức · gói tài liệu |
| `assets/part3.js` | 5 bảng điều khiển (không dùng thư viện ngoài) |
| `assets/data.js` | Dữ liệu Chương 4 — do `code/make_data.py` tạo ra |
| `assets/lab.css` · `assets/part3.css` | Kiểu của Phần 1–2 + bổ sung Phần 3 (bong bóng từ khó / dễ, dải cổ vũ, con dấu) |
| `assets/chars/` | Tranh biểu cảm nhân vật (giống Phần 1–2) |
| `build/build.py` · `build/common.py` | Bộ tạo trang — `python3 build/build.py` |
| `code/check_frontiers.py` | Kiểm tra số liệu trang — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Ghi chép đối chiếu bản gốc · chỗ đã sửa trong infographic · mục còn cần xác nhận |
| `docs/genspark_pixel/08_part3.txt` | Yêu cầu 7 bức tranh pixel art 16-bit (trước khi nhận được, hiển thị "đang chuẩn bị tranh") |

## Luồng và bảng điều khiển
| Chương | Tiêu đề | Ruồi giấm (từ khó) → X1·X2·X3 (từ dễ) | Người hỏi sang chương sau | Bảng điều khiển |
|---|---|---|---|---|
| Mở đầu | Ruồi giấm cầm kính lúp | "Tiến bộ định lượng theo ba hướng" → số lượng, tỷ lệ, compa | — | — |
| 1 | Đã kiểm tra bao nhiêu điểm | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Đài quan sát các điểm đã kiểm tra |
| 2 | Bao nhiêu phần trăm điểm nằm trên vạch | "Cận dưới của κ" → ít nhất bao nhiêu phần trăm nằm trên vạch. 46 năm tăng 8 điểm phần trăm, 2026-08 là 67,2% | Haru | Thanh tiến độ tỷ lệ |
| 3 | Compa kẹp từ hai phía | "Hằng số de Bruijn–Newman" → nhiệt độ mà các nghiệm dồn lại khi nung. 0 ≤ Λ ≤ 0,2, nếu được chấp nhận thì bằng 0 | Sia | Compa (thước cặp) |
| 4 | Số nguyên tố và hạt nhân nguyên tử | "Tương quan cặp · GUE" → các điểm giữ khoảng cách với nhau, họa tiết giống bậc năng lượng nguyên tử | — | Mã vạch khoảng cách |
| Hậu kỳ | Bảng tình hình ba mặt trận | Con dấu trên bốn tấm bảng | — | Bảng tình hình |

Mật mã, tiền thưởng Clay và thủ tục công nhận chính thức được liên kết sang Phần 1; bộ chấm Lean và nhân (kernel) được liên kết sang Phần 2.

## Nội dung đã thay đổi
- 1.0 (2026-11-26): Bản đầu tiên công bố. Sửa các chỗ khác nhau giữa infographic và bản gốc (67,25%→67,2%, 3 nghìn tỷ điểm→độ cao 3 nghìn tỷ và khoảng 12 nghìn tỷ điểm, Hardy→Selberg, GUE→GOE/GUE cho ma trận ngẫu nhiên uranium) và phản ánh vào mục phán đoán AI trong bài. Bảy hình minh họa chỉ viết yêu cầu.

---

<a id="vi"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Ba mặt trận của ruồi giấm — Giả thuyết Riemann đã tới đâu (Phần 3 bài giải thích phòng nghiên cứu Giả thuyết Riemann)

Trước tin chứng minh tháng 11 năm 2026, các nhà toán học đã tiến gần Giả thuyết Riemann tới đâu? Sáng ngày thứ ba, nhà nghiên cứu Ruồi giấm cầm kính lúp và báo cáo về "ba mặt trận".
Lời của ruồi giấm khó hiểu. Vì vậy lần này **X1, X2, X3 ở khán phòng sẽ nói lại bằng lời dễ hiểu cho Haru, Sia và Moa**. Tiến sĩ và AbaBot chỉ vỗ tay ở dải cổ vũ.

- Địa chỉ công khai: https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html
- Phần trước: [Phần 1 Bản báo cáo đầu tiên của Haru](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Phần 2 Cây chứng minh của AbaBot](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — kho lưu trữ [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Biên soạn: Ahn Sangsun (Giám đốc điều hành M-Robo) · Thời điểm tham chiếu 2026-11-26

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 chọn ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Tệp | Nội dung |
|---|---|
| `index.html` | Mục lục · hộp 3 dòng · nhân vật (vai trò trong Phần 3) · tập hợp bảng điều khiển |
| `frontiers.html` | Mở đầu + 4 chương + hậu kỳ (bảng tình hình ba mặt trận) + chỉ mục tri thức · gói tài liệu |
| `assets/part3.js` | 5 bảng điều khiển (không dùng thư viện ngoài) |
| `assets/data.js` | Dữ liệu Chương 4 — do `code/make_data.py` tạo ra |
| `assets/lab.css` · `assets/part3.css` | Kiểu của Phần 1–2 + bổ sung Phần 3 (bong bóng từ khó / dễ, dải cổ vũ, con dấu) |
| `assets/chars/` | Tranh biểu cảm nhân vật (giống Phần 1–2) |
| `build/build.py` · `build/common.py` | Bộ tạo trang — `python3 build/build.py` |
| `code/check_frontiers.py` | Kiểm tra số liệu trang — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Ghi chép đối chiếu bản gốc · chỗ đã sửa trong infographic · mục còn cần xác nhận |
| `docs/genspark_pixel/08_part3.txt` | Yêu cầu 7 bức tranh pixel art 16-bit (trước khi nhận được, hiển thị "đang chuẩn bị tranh") |

## Luồng và bảng điều khiển
| Chương | Tiêu đề | Ruồi giấm (từ khó) → X1·X2·X3 (từ dễ) | Người hỏi sang chương sau | Bảng điều khiển |
|---|---|---|---|---|
| Mở đầu | Ruồi giấm cầm kính lúp | "Tiến bộ định lượng theo ba hướng" → số lượng, tỷ lệ, compa | — | — |
| 1 | Đã kiểm tra bao nhiêu điểm | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Đài quan sát các điểm đã kiểm tra |
| 2 | Bao nhiêu phần trăm điểm nằm trên vạch | "Cận dưới của κ" → ít nhất bao nhiêu phần trăm nằm trên vạch. 46 năm tăng 8 điểm phần trăm, 2026-08 là 67,2% | Haru | Thanh tiến độ tỷ lệ |
| 3 | Compa kẹp từ hai phía | "Hằng số de Bruijn–Newman" → nhiệt độ mà các nghiệm dồn lại khi nung. 0 ≤ Λ ≤ 0,2, nếu được chấp nhận thì bằng 0 | Sia | Compa (thước cặp) |
| 4 | Số nguyên tố và hạt nhân nguyên tử | "Tương quan cặp · GUE" → các điểm giữ khoảng cách với nhau, họa tiết giống bậc năng lượng nguyên tử | — | Mã vạch khoảng cách |
| Hậu kỳ | Bảng tình hình ba mặt trận | Con dấu trên bốn tấm bảng | — | Bảng tình hình |

Mật mã, tiền thưởng Clay và thủ tục công nhận chính thức được liên kết sang Phần 1; bộ chấm Lean và nhân (kernel) được liên kết sang Phần 2.

## Nội dung đã thay đổi
- 1.0 (2026-11-26): Bản đầu tiên công bố. Sửa các chỗ khác nhau giữa infographic và bản gốc (67,25%→67,2%, 3 nghìn tỷ điểm→độ cao 3 nghìn tỷ và khoảng 12 nghìn tỷ điểm, Hardy→Selberg, GUE→GOE/GUE cho ma trận ngẫu nhiên uranium) và phản ánh vào mục phán đoán AI trong bài. Bảy hình minh họa chỉ viết yêu cầu.

---

<a id="en"></a>

# The fruit fly's three fronts: how far the Riemann hypothesis had come (Riemann Lab commentary, Part 3)

Before the November 2026 proof announcement, how close had mathematicians come to the Riemann Hypothesis? On day three, the Fruit Fly Researcher picks up a magnifying glass and briefs us on the "three fronts."
The fruit fly's words are hard. So this time, the audience's **X1, X2, and X3 translate them into plain language for Haru, Sia, and Moa**. The Doctor and AbaBot just clap from the cheering line.

- Public address: https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html
- Previous parts: [Part 1, Haru's First Briefing](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Part 2, AbaBot's Proof Tree](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — repository [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · Reference date 2026-11-26

## Language

This series is available in the Korean original and six foreign-language editions.

- To choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. Opening a translated address stays on that edition.
- Append `?lang=en` (or similar) to the address to open directly in that language.
- Language edition files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents
| Files | Content |
|---|---|
| `index.html` | Table of contents · 3-line box · Characters (roles in Part 3) · Dashboard collection |
| `frontiers.html` | Prologue + four chapters + epilogue (three-fronts status board) + knowledge index and bundle |
| `assets/part3.js` | Five dashboards (no external libraries) |
| `assets/data.js` | Chapter 4 spacing data — generated by `code/make_data.py` |
| `assets/lab.css` · `assets/part3.css` | Parts 1 and 2 styles + Part 3 additions (hard-words / plain-words speech bubbles, cheering line, stamps) |
| `assets/chars/` | Character expression images (same as Parts 1 and 2) |
| `build/build.py` · `build/common.py` | Page generator — `python3 build/build.py` |
| `code/check_frontiers.py` | Page number check — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Source comparison notes · corrections made from the infographic · remaining items to verify |
| `docs/genspark_pixel/08_part3.txt` | Request text for seven 16-bit pixel-art images (until they arrive, "image in preparation" placeholders) |

## Flow and dashboards
| Chapter | Title | Fruit fly (hard words) → X1, X2, X3 (plain words) | Who asks the next chapter | Dashboard |
|---|---|---|---|---|
| Prologue | The Fruit Fly with a Magnifying Glass | "Three-pronged quantitative progress" → counts, shares, calipers | — | — |
| 1 | How many did we check? | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Observatory of checked points |
| 2 | What percentage lies on the line? | "Lower bound on κ" → at least this share sits on the line. 8 points in 46 years, 67.2% in 2026-08 | Haru | Progress bar: share |
| 3 | The caliper closing from both sides | "de Bruijn–Newman constant" → the temperature at which things merge when heated. 0 ≤ Λ ≤ 0.2; 0 if the proof is accepted | Sia | Calipers |
| 4 | Primes and atomic nuclei | "Pair correlation · GUE" → points keeping their distance from each other, a cousin of the energy levels of atoms | — | Spacing barcode |
| Epilogue | Three-front status board | Four boards stamped | — | Status board |

Links for the cipher, the Clay prize, and the formal recognition process go to Part 1; the Lean checker and kernel go to Part 2.

## Changes made
- 1.0 (2026-11-26): First public release. Corrected where the infographic differed from the source (67.25% → 67.2%; 3 trillion items → height 3 trillion, about 12 trillion items; Hardy → Selberg; uranium GUE → GOE/GUE) and reflected these in the AI judgment corner of the main text. Seven images: request text only.

---

<a id="zh"></a>

# 果蝇的三条战线——黎曼猜想走到哪一步了（黎曼猜想实验室解说第3部分）

在2026年11月证明消息传出之前，数学家们离黎曼猜想已经走到哪里了？第三天早晨，果蝇研究员拿着放大镜，为大家汇报“三条战线”。
果蝇的话很难懂。因此这次由观众席上的**X1、X2、X3用简单的话**转告给Haru、西娅和茉雅。博士和算盘宝只在助威区鼓掌。

- 公开地址：https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html
- 前篇：[第1部分 Haru的第一次汇报](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [第2部分 算盘宝的证明树](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) —— 仓库 [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 作者：安相善（M-Robo 公司 CEO） · 截至 2026-11-26

## 语言

本系列有韩语原文及6个外语版本可供阅读。

- 选择方法：点击页面顶部菜单的🌐语言选择框，或右下角的🌐横幅进行选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，若浏览器语言为受支持语言，会自动切换到该语言版本。通过译文地址访问则直接打开。
- 在地址末尾加上 `?lang=en` 等参数即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 构成
| 文件 | 内容 |
|---|---|
| `index.html` | 目录 · 三行摘要框 · 登场人物（第3部分角色） · 仪表盘合集 |
| `frontiers.html` | 序章 + 第4章 + 尾声（三条战线现状板）+ 知识索引·资料包 |
| `assets/part3.js` | 5种仪表盘（不使用外部库） |
| `assets/data.js` | 第4章间距数据 —— 由 `code/make_data.py` 生成 |
| `assets/lab.css` · `assets/part3.css` | 第1、2部分样式 + 第3部分追加（难词/易词气泡、助威区、印章） |
| `assets/chars/` | 角色表情图（与第1、2部分相同） |
| `build/build.py` · `build/common.py` | 页面生成器 —— `python3 build/build.py` |
| `code/check_frontiers.py` | 页面数字校验 —— `python3 code/check_frontiers.py`（mpmath） |
| `docs/FACT_CHECK.md` | 原文对照记录 · 信息图中修正之处 · 尚待确认事项 |
| `docs/genspark_pixel/08_part3.txt` | 7张16位像素画图片的请求文本（收到之前显示“图片准备中”占位） |

## 流程与仪表盘
| 章 | 标题 | 果蝇（难词）→ X1·X2·X3（易词） | 向下一章提问的人 | 仪表盘 |
|---|---|---|---|---|
| 序章 | 拿着放大镜的果蝇 | “三个方向的定量进展”→ 数量、比例、卡尺 | — | — |
| 1 | 确认了多少个 | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | 茉雅 | 已确认零点观测站 |
| 2 | 落在线上的零点占多少百分比？ | “κ的下界”→ 至少有百分之几落在线上。46年提升8个百分点，2026-08为67.2% | Haru | 比例进度条 |
| 3 | 从两侧夹紧的卡尺 | “de Bruijn–Newman常数”→ 加热后汇聚的温度。0 ≤ Λ ≤ 0.2，获认可则为0 | 西娅 | 卡尺（游标） |
| 4 | 素数与原子核 | “成对相关·GUE”→ 点与点保持距离，原子能级台阶及其近亲花纹 | — | 间距条码 |
| 尾声 | 三条战线现状板 | 在四张板上盖章 | — | 现状板 |

密码、克雷奖金及正式认可流程见第1部分，Lean评分器与内核见第2部分，将以链接形式引导阅读。

## 修改记录
- 1.0 (2026-11-26): First release. Corrected places where the infographic and the original differed (67.25%→67.2%, 3 trillion points→height 3 trillion / about 12 trillion points, Hardy→Selberg, uranium GUE→GOE/GUE) and reflected them in the AI-judgment notes in the text. The seven figures are only written as request prompts.

---

<a id="ja"></a>

# ショウジョウバエの3つの前線 — リーマン予想はどこまで来ていたか（リーマン予想研究室の解説 第3部）

2026年11月に証明のニュースが出る前、数学者たちはリーマン予想にどこまで近づいていたのでしょうか？3日目の朝、ショウジョウバエ研究員が虫眼鏡を手に「3つの前線」をブリーフィングします。
ショウジョウバエの話は難しいので、今回は傍聴席の**X1・X2・X3がやさしい言葉でハル・シア・モアに伝えます**。博士とアバボットは応援席で拍手するだけです。

- 公開アドレス: https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html
- 前の回: [第1部 ハルの最初のブリーフィング](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [第2部 アバボットの証明の木](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — リポジトリ [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- 文・安尚善（株式会社M-Robo 代表）· 基準時点 2026-11-26

## 言語

このシリーズは韓国語の原本と外国語版6つで読めます。

- 選び方: 画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| ファイル | 内容 |
|---|---|
| `index.html` | 目次 · 3行ボックス · 登場人物（第3部の役割） · ダッシュボード集 |
| `frontiers.html` | プロローグ + 4章 + エピローグ（3つの前線の現況板） + 知識索引・パッケージ |
| `assets/part3.js` | ダッシュボード5種（外部ライブラリなし） |
| `assets/data.js` | 4章の間隔データ — `code/make_data.py`が作る |
| `assets/lab.css` · `assets/part3.css` | 第1・2部のスタイル + 第3部の追加（むずかしい言葉／やさしい言葉の吹き出し、応援席、スタンプ） |
| `assets/chars/` | キャラクターの表情画像（第1・2部と同じ） |
| `build/build.py` · `build/common.py` | ページ生成器 — `python3 build/build.py` |
| `code/check_frontiers.py` | ページの数字の検算 — `python3 code/check_frontiers.py`（mpmath） |
| `docs/FACT_CHECK.md` | 原文との照合記録 · インフォグラフィックで直した箇所 · 残っている確認項目 |
| `docs/genspark_pixel/08_part3.txt` | 16ビットのピクセルアート画像7枚の依頼文（受け取るまでは「画像準備中」の場所） |

## 流れとダッシュボード
| 章 | タイトル | ショウジョウバエ（むずかしい言葉） → X1・X2・X3（やさしい言葉） | 次の章へ問いかける人 | ダッシュボード |
|---|---|---|---|---|
| プロローグ | 虫眼鏡を持ったショウジョウバエ | 「3つの方向からの定量的な前進」 → 桁・割合・ノギス | — | — |
| 1 | いくつ確認したか | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | モア | 確認した点の観測所 |
| 2 | 線上の点は何%か | 「κの下限」 → 少なくとも何%は線の上。46年で8%p、2026-08は67.2% | ハル | 割合の進捗バー |
| 3 | 両側から締める挟み | 「ド・ブルイン–ニューマン定数」 → 温めると揃う温度。0 ≤ Λ ≤ 0.2、認められれば0 | シア | ノギス（キャリパー） |
| 4 | 素数と原子核 | 「双相関・GUE」 → 点どうしの距離の取り方、原子のエネルギーの階段と親戚の模様 | — | 間隔バーコード |
| エピローグ | 三つの戦線の現況ボード | 4枚の板にスタンプ | — | 現況板 |

暗号・クレイの賞金・正式な認定手続きは第1部、Lean採点機・カーネルは第2部へのリンクで案内します。

## 変更内容
- 1.0 (2026-11-26): 初公開。インフォグラフィックと原文が違う箇所（67.25%→67.2%、3兆個→高さ3兆・約12兆個、ハーディ→セルバーグ、ウラン GUE→GOE/GUE）を直し、本文のAI判断コーナーに反映。画像7枚は依頼文だけ作成。

---

<a id="uz"></a>

# Meva pashshasining uch jabhasi — Riman gipotezasi qayergacha yetgan edi (Riman gipotezasi laboratoriyasi sharhi, 3-qism)

2026-yil noyabr isboti e'lon qilinishidan oldin matematiklar Riman gipotezasiga qanchalik yaqinlashgan edi? Toʻrtinchi kuni ertalab meva pashshasi tadqiqotchisi bÿtta bÿsh oyna bilan "uch jabhani" tushuntiradi.
Meva pashshasining gapi qiyin. Shuning uchun bu safar tomoshabindagi **X1, X2, X3 ni oddiy tilda Haru, Sia va Moa ga** yetkazadi. Doktor va AbaBot esa tomoshabin qatoridan qarsak chalishadi.

- Ochiq manzil: https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html
- Oldingi qismlar: [1-qism Haruning birinchi brifingi](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [2-qism AbaBotning isbot daraxti](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — ombor [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · hisob sanasi 2026-11-26

## Til

Bu seriya koreys asl nusxasi va 6 ta chet tilidagi nashrda o'qilishi mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreys sahifasiga birinchi marta kirganda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nashrga o'tiladi. Tarjima manzili bilan kirilsa, o'sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Til fayllari `nom.tilkodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tarkib
| Fayllar | Mazmun |
|---|---|
| `index.html` | Mundarija · 3 qatorli quti · qatnashuvchilar (3-qism rollari) · dashboardlar to'plami |
| `frontiers.html` | Prolog + 4-bob + Epilog (uch jabha holat taxtasi) + bilimlar indeksi va to'plam |
| `assets/part3.js` | 5 ta dashboard (tashqi kutubxona yo'q) |
| `assets/data.js` | 4-bob oraliq ma'lumotlari — `code/make_data.py` yaratadi |
| `assets/lab.css` · `assets/part3.css` | 1 va 2-qism uslubi + 3-qism qo'shimchalari (qiyin so'z / oson so'z nutq pufakchalari, shior qatori, muhr) |
| `assets/chars/` | Qahramonlar ifoda rasmlari (1 va 2-qism bilan bir xil) |
| `build/build.py` · `build/common.py` | Sahifa generatori — `python3 build/build.py` |
| `code/check_frontiers.py` | Sahifa raqamlarini tekshirish — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Asl matn bilan solishtirish yozuvi · infografikada tuzatilgan joylar · qolgan tekshiriladigan bandlar |
| `docs/genspark_pixel/08_part3.txt` | 16-bit piksel-art rasmlarning 7 ta so'rov matni (olinmaguncha "rasm tayyorlanmoqda" o'rnida) |

## Oqim va dashboardlar
| Bob | Sarlavha | Meva pashshasi (qiyin so'z) → X1·X2·X3 (oson so'z) | Keyingi bobga savol beradigan kishi | Dashboard |
|---|---|---|---|---|
| Prolog | Lupa ushlagan Meva pashshasi | "Uch yo'nalishdagi miqdoriy yutuqlar" → sanoq, foiz, qisqich | — | — |
| 1 | Necha nuqtani tekshirdik | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Tekshirilgan nuqtalar kuzatuv punkti |
| 2 | Chiziq ustidagi nuqtalar necha foiz | "κ ning quyi chegarasi" → kamida necha foiz chiziq ustida. 46 yilda 8 foiz band, 2026-08 da 67.2% | Haru | Foiz yo'li paneli |
| 3 | Ikki tomondan siqadigan qisqich | "De Bruijn–Newman doimiysi" → isitganda birlashadigan harorat. 0 ≤ Λ ≤ 0.2, tan olinsa 0 | Siya | Qisqich (kaliper) |
| 4 | Tub sonlar va atom yadrosi | "Juft korrelyatsiya · GUE" → nuqtalar orasidagi masofa, atom energiya pog'onalari va qarindosh naqsh | — | Oraliq shtrix-kod |
| Epilog | Uch front holati paneli | To'rt taxtaga muhr | — | Holat taxtasi |

Shifr, Klay mukofoti va rasmiy tan olinish tartibi 1-qismga, Lean tekshiruvchisi va yadro 2-qismga havola orqali yo'naltiriladi.

## O'zgarishlar
- 1.0 (2026-11-26): Birinchi e'lon. Infografika va asl matn farq qilgan joylar (67.25%→67.2%, 3 trillion son→balandlik 3 trillion va taxminan 12 trillion son, Hardy→Selberg, uran GUE→GOE/GUE) tuzatildi va matndagi AI-hukm burchagiga kiritildi. 7 ta rasm uchun faqat so'rov matni yozildi.

---

<a id="ru"></a>

# Три фронта дрозофилы — как далеко продвинулась гипотеза Римана (разбор лаборатории гипотезы Римана, часть 3)

До новости о доказательстве в ноябре 2026 года, насколько математики подошли к гипотезе Римана? Утром третьего дня исследователь-дрозофила с лупой проводит брифинг по «трём фронтам».
Язык дрозофилы сложен. Поэтому на этот раз **X1, X2 и X3 из зала просто объясняют Ха-ру, Сие и Моа**. Доктор и АбаБот аплодируют с болельщицкой скамьи.

- Публичный адрес: https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html
- Предыдущие части: [Часть 1 Первый брифинг Ха-ру](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Часть 2 Дерево доказательств АбаБота](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — репозиторий [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Текст · Ан Сансун (генеральный директор M-Robo) · на 2026-11-26

## Язык

Эта серия доступна в корейском оригинале и в шести зарубежных версиях.

- Как выбрать: в верхнем меню выберите окно 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом входе на корейскую страницу, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Адрес языковой версии открывается сразу.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` и т. п.
- Файлы языковых версий имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Файлы | Содержание |
|---|---|
| `index.html` | Оглавление · трёхстрочный блок · персонажи (роли части 3) · набор панелей |
| `frontiers.html` | Пролог + 4 главы + эпилог (табло трёх фронтов) + указатель знаний и пакет материалов |
| `assets/part3.js` | 5 панелей (без внешних библиотек) |
| `assets/data.js` | Данные главы 4 — создаёт `code/make_data.py` |
| `assets/lab.css` · `assets/part3.css` | Стили частей 1 и 2 + дополнения части 3 (сноски «трудные / простые слова», болельщицкая полоса, печати) |
| `assets/chars/` | Картинки с выражениями персонажей (как в частях 1 и 2) |
| `build/build.py` · `build/common.py` | Генератор страниц — `python3 build/build.py` |
| `code/check_frontiers.py` | Проверка чисел страниц — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Журнал сверки с оригиналом · места, исправленные в инфографике · пункты, которые ещё нужно проверить |
| `docs/genspark_pixel/08_part3.txt` | Запрос на 7 пиксельных картинок в 16 бит (до их получения вместо них «картинка готовится») |

## Ход и панели
| Глава | Название | Дрозофила (трудные слова) → X1, X2, X3 (простые слова) | Кто задаёт вопрос следующей главе | Панель |
|---|---|---|---|---|
| Пролог | Дрозофила с лупой | «Три направления количественного прогресса» → счёт, доли, штангенциркуль | — | — |
| 1 | Сколько точек проверено | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Моа | Обсерватория проверенных точек |
| 2 | Какой процент точек лежит на линии | «Нижняя граница κ» → как минимум столько-то % на линии. За 46 лет 8 п.п., 2026-08 — 67,2% | Хару | Полоса прогресса доли |
| 3 | Клещи, сжимающие с двух сторон | «Константа де Брёйна–Ньюмена» → температура, при которой всё сходится. 0 ≤ Λ ≤ 0,2, при признании — 0 | Сия | Штангенциркуль |
| 4 | Простые числа и ядра атомов | «Парная корреляция и GUE» → точки держатся на расстоянии, родственный узор лестницы атомных энергий | — | Штрихкод интервалов |
| Эпилог | Табло трёх фронтов | Печати на четыре доски | — | Табло |

Шифр, призовые деньги Клея и официальная процедура признания отсылаются к части 1, а проверка в Lean и ядро — к части 2.

## Журнал изменений
- 1.0 (2026-11-26): первый выпуск. Исправлены места, где инфографика расходилась с оригиналом (67,25% → 67,2%; 3 трлн штук → высота 3 трлн и около 12 трлн штук; Харди → Сельберг; уран GUE → GOE/GUE), и это отражено в разделе ИИ-оценок основного текста. Для 7 картинок написан только запрос.

---

<a id="vi"></a>

# Ba mặt trận của ruồi giấm — Giả thuyết Riemann đã tới đâu (Phần 3 bài giải thích phòng nghiên cứu Giả thuyết Riemann)

Trước tin chứng minh tháng 11 năm 2026, các nhà toán học đã tiến gần Giả thuyết Riemann tới đâu? Sáng ngày thứ ba, nhà nghiên cứu Ruồi giấm cầm kính lúp và báo cáo về "ba mặt trận".
Lời của ruồi giấm khó hiểu. Vì vậy lần này **X1, X2, X3 ở khán phòng sẽ nói lại bằng lời dễ hiểu cho Haru, Sia và Moa**. Tiến sĩ và AbaBot chỉ vỗ tay ở dải cổ vũ.

- Địa chỉ công khai: https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html
- Phần trước: [Phần 1 Bản báo cáo đầu tiên của Haru](https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html) · [Phần 2 Cây chứng minh của AbaBot](https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html) — kho lưu trữ [riemann_hypothesis_lab](https://github.com/adminmrobo/riemann_hypothesis_lab)
- Biên soạn: Ahn Sangsun (Giám đốc điều hành M-Robo) · Thời điểm tham chiếu 2026-11-26

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 chọn ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/riemann_frontiers_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Tệp | Nội dung |
|---|---|
| `index.html` | Mục lục · hộp 3 dòng · nhân vật (vai trò trong Phần 3) · tập hợp bảng điều khiển |
| `frontiers.html` | Mở đầu + 4 chương + hậu kỳ (bảng tình hình ba mặt trận) + chỉ mục tri thức · gói tài liệu |
| `assets/part3.js` | 5 bảng điều khiển (không dùng thư viện ngoài) |
| `assets/data.js` | Dữ liệu Chương 4 — do `code/make_data.py` tạo ra |
| `assets/lab.css` · `assets/part3.css` | Kiểu của Phần 1–2 + bổ sung Phần 3 (bong bóng từ khó / dễ, dải cổ vũ, con dấu) |
| `assets/chars/` | Tranh biểu cảm nhân vật (giống Phần 1–2) |
| `build/build.py` · `build/common.py` | Bộ tạo trang — `python3 build/build.py` |
| `code/check_frontiers.py` | Kiểm tra số liệu trang — `python3 code/check_frontiers.py` (mpmath) |
| `docs/FACT_CHECK.md` | Ghi chép đối chiếu bản gốc · chỗ đã sửa trong infographic · mục còn cần xác nhận |
| `docs/genspark_pixel/08_part3.txt` | Yêu cầu 7 bức tranh pixel art 16-bit (trước khi nhận được, hiển thị "đang chuẩn bị tranh") |

## Luồng và bảng điều khiển
| Chương | Tiêu đề | Ruồi giấm (từ khó) → X1·X2·X3 (từ dễ) | Người hỏi sang chương sau | Bảng điều khiển |
|---|---|---|---|---|
| Mở đầu | Ruồi giấm cầm kính lúp | "Tiến bộ định lượng theo ba hướng" → số lượng, tỷ lệ, compa | — | — |
| 1 | Đã kiểm tra bao nhiêu điểm | "높이 3×10¹²까지" → 3조는 높이, 개수는 약 12조 4천억 | Moa | Đài quan sát các điểm đã kiểm tra |
| 2 | Bao nhiêu phần trăm điểm nằm trên vạch | "Cận dưới của κ" → ít nhất bao nhiêu phần trăm nằm trên vạch. 46 năm tăng 8 điểm phần trăm, 2026-08 là 67,2% | Haru | Thanh tiến độ tỷ lệ |
| 3 | Compa kẹp từ hai phía | "Hằng số de Bruijn–Newman" → nhiệt độ mà các nghiệm dồn lại khi nung. 0 ≤ Λ ≤ 0,2, nếu được chấp nhận thì bằng 0 | Sia | Compa (thước cặp) |
| 4 | Số nguyên tố và hạt nhân nguyên tử | "Tương quan cặp · GUE" → các điểm giữ khoảng cách với nhau, họa tiết giống bậc năng lượng nguyên tử | — | Mã vạch khoảng cách |
| Hậu kỳ | Bảng tình hình ba mặt trận | Con dấu trên bốn tấm bảng | — | Bảng tình hình |

Mật mã, tiền thưởng Clay và thủ tục công nhận chính thức được liên kết sang Phần 1; bộ chấm Lean và nhân (kernel) được liên kết sang Phần 2.

## Nội dung đã thay đổi
- 1.0 (2026-11-26): Bản đầu tiên công bố. Sửa các chỗ khác nhau giữa infographic và bản gốc (67,25%→67,2%, 3 nghìn tỷ điểm→độ cao 3 nghìn tỷ và khoảng 12 nghìn tỷ điểm, Hardy→Selberg, GUE→GOE/GUE cho ma trận ngẫu nhiên uranium) và phản ánh vào mục phán đoán AI trong bài. Bảy hình minh họa chỉ viết yêu cầu.
