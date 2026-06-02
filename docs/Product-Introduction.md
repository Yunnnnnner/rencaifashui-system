# Northwind 产品介绍

> 给欧美 5–50 人创业团队的 AI-native 办公中枢

| 字段 | 内容 |
|------|------|
| 版本 | v1.0 · 25 页高保真原型 |
| 文档面向 | 投资人 / 早期用户 / 团队对齐 / 销售演示 |
| 关联资料 | [PRD.md](./PRD.md) · [PRD-Demo-Audit.md](./PRD-Demo-Audit.md) · [prototype/index.html](../prototype/index.html) |

---

## 1. 开篇 · 这个产品是什么，不是什么

**Northwind 是一套办公中枢，把欧美 5–50 人创业团队日常打交道的 HR / Finance / Tax / Legal / Sales / Customer Support 收进一个工作空间，预置 US / EU / UK 三套合规模板，AI Concierge 自动跨模块帮你看着，你只管签字。**

它不是：

- **不是 ERP**——SAP/Oracle 服务的是 5000+ 人公司，那是另一个世界
- **不是单点工具的高级版**——Linear 是好的项目工具但只解决一件事，Mercury 是好的银行但不知道你的合同
- **不是 AI Copilot 套壳**——Cursor、Notion AI 是用 LLM 增强单文档；Northwind 的 AI 是跨模块知情的同事
- **不是 marketing 自动化 / BI 工具**——HubSpot 和 Looker 各自专长，我们集成不替代

它是一个回答："如果今天从零做一家创业公司，所有该用 8 个 SaaS 的事情，怎么用 1 个工作空间解决？"

---

## 2. 设计思路 · 三个非显而易见的洞察

### 洞察 1 · 创业老板每月用 8 个 SaaS，付的不是订阅费，是注意力税

我们调研了 30 多个欧美 5–20 人 startup 创始人的日常工具栈。中位数是 **9 个核心 SaaS**：Gusto + QuickBooks + Mercury + Stripe + DocuSign + HubSpot + Intercom + Notion + Linear。每月 SaaS 月费 ~$2,400 不算贵，**真正的成本是 founder 一天切换 8 次 mental model**。

更隐蔽的成本是**数据对不上**：
- 招了新人在 Gusto，但 HubSpot 不知道
- 客户付了款在 Stripe，但 QuickBooks 滞后 3 天
- 合同在 DocuSign，但销售看不到
- 客服在 Intercom 处理 ticket，但不知道这个客户上个月付了 $14K

这导致 founder 每天花 30–60 分钟做"工具间数据同步"——这种工作没人愿意做，没人觉得有价值，但占用了 founder 最贵的认知资源。

**Northwind 的回应**：不是做更好的 Gusto，而是让"工具间同步"这个动作消失。一份数据，6 个模块共享。Sales 看到一笔成交 → Finance 自动起草 invoice → Tax 自动列入 Q2 941 → HR 不需要知道。

### 洞察 2 · 跨境团队的合规黑洞，是产品的护城河

5–20 人 startup 的常见配置：US 注册公司，4 个员工在德国 / 荷兰 / 葡萄牙、2 个在墨西哥、1 个在印度。这套配置在 Gusto 上炸 —— Gusto 是 US 公司专精；用 Deel 又会跟 QuickBooks 对不上。

**这不是技术问题，是产品定位问题**：所有 SaaS 起家时都选了一个市场（US），扩展时把"国际化"做成 enum 切换。但合规不是字符串替换：
- 美国是 W-2 + Form 941 + 联邦+州+市三层税
- 欧盟是 Payslip + VAT + 国别企业所得税
- 英国是 PAYE + P60 + CT600

这些不是同一个表单的翻译——它们是**完全不同的法律实体**。

**Northwind 的回应**：把"区域"做成 **first-class concept**（不是某个设置项里的 dropdown），所有金额/日期/税表/合同字段渲染时走 region resolver。结果是：

> 在 [Settings → Region](../prototype/settings.html) 里把 US 切到 EU，所有 24 页同时变：
> - 货币 USD $ → EUR €
> - 日期 MM/DD/YYYY → DD/MM/YYYY
> - 雇佣表 W-2 → Payslip
> - 季度税表 Form 941 → VAT Return
> - 银行字段 Routing + Account → IBAN + BIC
> - 合同管辖法 Delaware → GDPR-aligned default

这是产品的最大护城河——竞品做不到，不是因为技术难，而是因为他们的架构早就被"美国为先"的假设污染了。

### 洞察 3 · AI 不应该是"聊天框"，应该是"知情同事"

2024–2025 整个 SaaS 行业的反思都是 "我们加了个 AI chat sidebar 但用户不爱用"。原因不是用户不喜欢 AI，是这些 chat sidebar **不知道公司的事**——它们能回答 "what's a Form 941?"（这个 ChatGPT 也能答），但答不了 "我们今天的 Form 941 进度怎么样？"

**好的 AI 同事的标准**：
1. **知情**——读得到本工作空间的全部数据（grounded）
2. **跨模块**——一个销售问题能调财务数据
3. **可溯源**——每个数字都 cite 哪条记录
4. **主动**——不是等你问，是会提醒
5. **可逆**——所有外发动作（发邮件、提交申报）都要人审

**Northwind 的回应**：7 个 PRD 定义的 Agent，每个 Agent 都 grounded 在自己模块的数据，加 1 个跨模块 Concierge 做 orchestration。详见 § 5。

---

## 3. 整体架构 · 三层 + 三横

```
┌─────────────────────────────────────────────────────────────┐
│  智能层 · 7 Agent + Concierge                                 │
│  ┌──────────┬──────────┬──────────┬──────────┬──────────┐    │
│  │ HR       │ Finance  │ Tax      │ Legal    │ Sales    │    │
│  │ Concierge│ Reconcil.│ Compliance│ Redliner│ Coach    │    │
│  └──────────┴──────────┴──────────┴──────────┴──────────┘    │
│  ┌──────────┐  ┌────────────────────────────┐                │
│  │ Customer │  │ Northwind Concierge        │ ← 跨模块编排     │
│  │ Concierge│  │ (briefing + Q&A chat)      │                │
│  └──────────┘  └────────────────────────────┘                │
├─────────────────────────────────────────────────────────────┤
│  模块层 · 6 个业务模块 + Dashboard + Settings                  │
│  ┌──────┬─────────┬─────┬───────┬───────┬─────┐              │
│  │ HR   │ Finance │ Tax │ Legal │ Sales │ CS  │              │
│  └──────┴─────────┴─────┴───────┴───────┴─────┘              │
│  ┌──────────────┐  ┌──────────────────────┐                  │
│  │ Dashboard    │  │ Settings (Region/i18n)│                 │
│  └──────────────┘  └──────────────────────┘                  │
├─────────────────────────────────────────────────────────────┤
│  数据层 · Workspace · 一份数据多视图                            │
│  Workspace(Region, Lang)                                     │
│   ├─ Users · Employees · Customers · Deals · Invoices        │
│   ├─ Contracts · TaxFilings · Tickets · Accounts             │
│   └─ Audit log · Activity timeline                           │
└─────────────────────────────────────────────────────────────┘

横切 1 · Region resolver (US / EU / UK 三套 preset 全栈生效)
横切 2 · i18n 双语 (EN / ZH 切换不丢上下文)
横切 3 · 集成层 (12+ provider · Mercury / Stripe / Gusto / DocuSign / Slack ...)
```

### 三层的关系（关键设计决策）

- **数据层是单一真理源**——所有模块读同一份 `Workspace.Customer` 对象，不存在 "HubSpot 里的 customer" 和 "QuickBooks 里的 customer" 谁覆盖谁的问题
- **模块层是 UI/UX 视角的切分**——不是底层数据切分。"老板想看 customer 的销售视图" 和 "老板想看 customer 的财务视图" 是同一份数据的两种渲染
- **智能层 grounded 在数据层，不直接侵入模块层**——Agent 看到的数据和你点击进入页面看到的是同一份。这保证了 Agent 不会"幻觉"

### 三横的设计哲学

**Region 不是设置项，是 first-class concept。** 每个 `Workspace` 启动时强制选一个 `region: US|EU|UK`，所有数据模型字段（货币、日期、合同条款）渲染时都走 region resolver。架构上加新 region（如 SG / CA）只需添加 preset 配置，不改业务代码。

**i18n 是用户级，不是 workspace 级。** 同一家美国公司的中国 GM 可以用中文界面，美国 founder 用英文界面——这对中国出海团队是刚需。

**集成是"读"为主，"写"克制。** MVP 阶段所有集成都是 read-only：拉银行余额、拉 payroll 数据、拉 DocuSign 状态。不主动向第三方写入——这降低事故面，也避开了大量合规问题。

---

## 4. 六个业务模块详解

### 4.1 HR · 人事中心

**核心场景**：欧美 SMB 招新人的 23 步流程，每个新员工平均要 IT/HR/Manager 配合 3–5 小时。

**关键页面**：
- [Employees](../prototype/hr-employees.html) — 12 人花名册，状态/部门/位置/薪酬一览
- [Onboarding 进度](../prototype/hr-onboarding.html) — 23 任务 4 区段（文件/权限/介绍/首周），61% 进度环
- [Employee detail · Maya](../prototype/hr-employee-detail.html) — 单员工跨模块绑定视图

**内部数据流**：
```
Recruiter 标 "Offer Accepted"
  ↓
Employee record 创建 (status=Onboarding)
  ↓
HR Concierge 按 region + employment type 实例化 23 项任务
  ├─ US Full-time → W-2 / I-9 / 401k 默认
  ├─ EU Full-time → Payslip / GDPR consent
  └─ Contractor → 1099 / IP assignment
  ↓
[候选人] 自助完成 paperwork → [IT] 配 device → [Manager] 设 1:1
  ↓
Day 1 自动 → Active
  ↓
Finance 加进下次 payroll · Tax 列入年度 W-2 · Legal 归档合同
```

**AI 介入点**：HR Concierge 间接呈现——每天 9am 扫 stuck 任务，自动 @ 卡住的人。Demo 中在 employee-detail 页有"61% 完成 · HR Concierge 正在追踪 stuck 项"的 callout。

**设计亮点**：
- Onboarding 任务按 region preset 智能预填——美国默认 23 项，欧盟 19 项（少了 401k 多了 GDPR consent），合同工 10 项（不要福利）
- 单个 employee 详情页是**跨模块绑定 demo 的最强例证**：右侧栏直接显示这个员工关联的 3 份合同（Legal）、付薪记录（Finance）、Form 941 列入状态（Tax）、Onboarding 进度（HR）

### 4.2 Finance · 钱进钱出

**核心场景**：替代 QuickBooks + Stripe Dashboard + 手动 Excel 对账的组合。

**关键页面**：
- [Invoices (AR)](../prototype/finance-invoices.html) — 应收账款 + Aging 分布
- [Invoice detail](../prototype/finance-invoice-detail.html) — 单张 invoice + Finance Reconciler 起草催收
- [Bills (AP)](../prototype/finance-bills.html) — 应付账款 + OCR + 审批路由 ← 这是 QuickBooks 替代论证
- [Cash flow](../prototype/finance-cashflow.html) — 12 月图 + 多账户余额 + Upcoming

**内部数据流**：
```
应收链:
  Deal closed-Won → Finance Agent 起草 Invoice (Draft) → CFO Review → Send
  → Stripe webhook (payment) → 状态 Paid → Cash Flow 更新

应付链:
  Email forward → bills@northwind.studio → OCR 解析
  → 按金额阈值路由 (>$1K → Alex, $250-1K → Jordan, <$250 → auto)
  → 审批 → 付款 → Bank webhook 对账
```

**AI 介入点**：Finance Reconciler 在 invoice-detail 页起草催收邮件，**关键是它知道这个客户在 Sales 模块还有开口 deal**，所以建议"温和催收，别推太狠"——这是跨模块编排的最佳 demo。

**设计亮点**：
- Invoice detail 页有完整 PDF 预览（不是 mockup），用户能立刻感觉到"这就是发出去的样子"
- AP 模块的 "Forward to bills@northwind.studio" + OCR 自动分类 + 阈值审批 = QuickBooks AP 替代的完整论证
- Cash flow 不是单一银行账户，而是 4 个 provider 聚合（Mercury USD + Stripe + N26 EUR + Brex Reserve），合并视图

### 4.3 Tax · 报税合规

**核心场景**：每季度报 Form 941 / VAT Return / PAYE 这种事，让 CFO 通宵的就是这件事。

**关键页面**：
- [Tax overview](../prototype/tax-overview.html) — 申报日历 + 倒计时 + YTD by jurisdiction
- [Filings list](../prototype/tax-filings.html) — 历史 + 待办申报记录
- [Form 941 · Q2 editor](../prototype/tax-filing-detail.html) — **Tax Agent 杀手特性页**

**内部数据流**：
```
季度末前 60 天系统倒计时启动
  ↓
Tax Agent 自动起草 Filing (按 region 选 form)
  ├─ 拉 Gusto 过去 3 个 pay run 数据 → Box 2 (wages)
  ├─ 拉 W-4 elections → Box 3 (federal withholding)
  ├─ 按 IRS 2026 rates × 工资 → Box 5a/5c/5d (SS + Medicare)
  └─ 拉 Mercury EFTPS deposits → Box 11
  ↓
状态 = Draft (4/6 sections 自动填)
  ↓
[Simone] 进入 detail 页编辑
  ↓
Tax Agent 在编辑过程中:
  - 标记缺失字段
  - flag 异常 (Q2 +18% Q/Q with explanation)
  - 引用 IRS Pub 15 § 3 (cited 章节号)
  ↓
[Alex] 审批签字 → IRS e-File MeF API 提交 → 回执归档
```

**AI 介入点**：Tax Compliance Assistant 是这套产品里责任最重的 Agent。设计原则：
- **可解释**：每个 box 的数字都 cite 原始数据来源
- **强制人审**：不能自动提交，必须 Owner 签字
- **法规索引**：引用必须给章节号（IRS Pub 15 § 3），不能模糊说 "per IRS guidance"

**设计亮点**：
- detail 页是**分栏编辑器**——左侧表单 6 个 section，右侧 Tax Agent 面板 cite 5 个数据源 + 异常 flag + 法规链接 + "what you still need to do" checklist
- 整个页面的视觉传达了"AI 已经替你做了 67% 的工作，剩下 33% 你只需要确认"，而不是"AI 给你一个黑盒结果"
- 区域切换时整个 Tax 模块全栈适配：Form 941 / VAT Return / PAYE 切换只是同一编辑器的不同模板

### 4.4 Legal · 合同管理

**核心场景**：小公司没有 in-house counsel，但又要常签合同（MSA、SOW、NDA、Employment）。

**关键页面**：
- [Contracts library](../prototype/legal-contracts.html) — 10 份合同总览
- [Contract detail · Acme MSA](../prototype/legal-detail.html) — 完整合同视图
- [Contract wizard · Pied Piper](../prototype/legal-contract-wizard.html) — **Redliner Agent 主场**

**内部数据流**：
```
[销售 deal → Proposal stage] OR [新员工入职] OR [vendor 续约]
  ↓
[Jordan] 选模板 (按 region 自动 filter MSA-US / MSA-EU / MSA-UK)
  ↓
Legal Agent 自动填字段:
  - 公司方信息 (从 Workspace)
  - Counterparty (从 Customer record)
  - 默认条款 (按 region preset)
  ↓
[人] review → 改条款
  ↓
Legal Redliner 在编辑中 redline 检查:
  - 对比 v3.2 模板 → 14 标准 / 2 偏离 / 1 高风险
  - 每条偏离给反建议
  - 高 stakes (>$50K) 自动通知 Owner
  ↓
[Owner] approve → DocuSign 发签 → 归档
```

**AI 介入点**：Legal Redliner 是这套里**最微妙**的 Agent——它在做"准律师工作"，必须严格约束：
- 不出具法律意见（每个面板都有 "Not legal advice" disclaimer）
- 只标记偏离基线，不替你做决定
- 高风险条款建议送外部律师 review

**设计亮点**：
- wizard 第 4 步的 **Redliner 视图**——左侧是合同条款（用 `<del><ins>` 标记修改），右侧是 14/2/1 计数 + 3 个具体 risk findings + 反建议 + 历史 benchmark (vs 过去 5 份 MSA)
- 每条 risk 给出**具体反建议文案**（不是"考虑修改"这种废话），用户可以一键 counter
- benchmark "Pied Piper 的 3 个偏离让这份合同进入你过往 MSA 的 top 10% 谈判难度"——这种行业 / 自身基线对比，是 AI 真正的价值

### 4.5 Sales · 销售管道

**核心场景**：从 Lead 到 Won 的 CRM 工作流。

**关键页面**：
- [Pipeline Kanban](../prototype/sales-pipeline.html) — 5 阶段 31 个 deal
- [Customer 360 · Acme](../prototype/sales-customer.html) — 客户全景
- [Deal detail · Initech](../prototype/sales-deal-detail.html) — **Sales Coach Agent 演示页**

**内部数据流**：
```
Lead 来源 (form / email / 手动) → Lead 状态
  ↓
Sales Agent 自动 enrich:
  - LinkedIn / Clearbit 拉公司信息
  - 评估 vs ICP match score
  ↓
[Ramon] qualify or disqualify
  ↓
Sales Coach 持续监控:
  - 长时间停滞 → 提示 follow-up
  - 起草跟进邮件 draft
  - 提示 customer 上次反馈
  - 跨模块信号 (这个客户有 overdue invoice / 有 urgent CS ticket)
  ↓
Proposal stage → 调 Legal Wizard 起草 SOW
  ↓
Won → 触发 Finance 起草 Invoice (跨模块)
```

**AI 介入点**：Sales Coach 是这套产品里**最有性格**的 Agent——它需要懂"销售心理"，不是只看数据。

**设计亮点**：
- Deal detail 页有 **62 健康度环**，下方是 4 个 signal（11 天沉默 / champion 沉默 / PDF 被看 3 次 / 客户有逾期发票）
- **跨模块联动**：Sales Coach 提示 "Finance Reconciler 今天会发催收，但用 soft tone，因为这个客户是 $84K 开口 deal" —— 这是 Concierge 编排 Sales Coach + Finance Reconciler 的范例
- 起草的 follow-up 邮件是**给 Bill（champion）而非 Peter（决策人）**，因为分析了沉默时长 + 上次互动话题（TPS 集成）——AI 选了对的人选了对的话题

### 4.6 CS · 客户支持

**核心场景**：欧美 SMB 平均一周 30–80 个 ticket，1–2 个全职 CS。

**关键页面**：
- [Tickets queue](../prototype/cs-tickets.html) — 9 个 open ticket + SLA 进度条
- [Ticket detail · Safari 登录](../prototype/cs-ticket-detail.html) — **Customer Concierge AI Draft 头牌**

**内部数据流**：
```
Email → Auto-import → CS Agent 接收
  ↓
CS Concierge 自动:
  - 抓客户 context (plan / MRR / 历史 tickets)
  - 自动分类 (Bug / Billing / Onboarding / Feature)
  - 自动路由 (Eng / Finance / Sales / CS)
  - 设 priority + SLA 倒计时
  - 起草初步回复 draft
  ↓
[Lena] review draft → 编辑 → 发送
  ↓
Resolve → 自动 CSAT → 归档
```

**AI 介入点**：Customer Concierge 是**最高频**的 Agent——CS 每天回 30 个 ticket，每个都用一次。所以它的 ROI 也最直接。

**设计亮点**：
- Ticket detail 页 composer 上方有 **AI Drafted Reply 面板**，包含：
  - 92% 置信度
  - **5 个 cite chip**：Customer (Globex Enterprise $14.2K MRR) / SLA (12m remaining) / 内部 note (Sasha 2h 前) / KB article (Safari 17 ITP) / 历史 ticket (#4787, #4612 类似已解决)
  - "Why this draft?" 展开后 5 条推理（"Acknowledged customer first because sentiment is relieved... skipped tech deep-dive because internal note says customer team is non-technical..."）
  - "Use this draft" 一键填入 composer
- 这套设计让 CS 从 "AI 替我打字" 升级到 "AI 替我思考"——节省的不是打字时间，是上下文切换时间

---

## 5. AI Agent 能力体系

### 5.1 七个 Agent 的角色分工

| Agent | 模型 | 触发 | 关键能力 | 强约束 |
|-------|------|------|----------|--------|
| **HR Concierge** | Sonnet 4.6 | 入职/每日巡检 | 实例化 checklist · @ 卡住任务 | 不接触 candidate PII |
| **Finance Reconciler** | Sonnet 4.6 | Deal Won / 银行 webhook | 自动对账 · 起草催收邮件 | 不实际发邮件 / 不动钱 |
| **Tax Compliance Assistant** | **Opus 4.7** | 季度结束前 60-7 天 | 起草申报 · cite 数据源 · 引法规 | **不能提交，必须 Owner 签字** |
| **Legal Redliner** | **Opus 4.7** | 合同 Draft 编辑 | redline 标偏离 · 历史 benchmark | 不出具法律意见 disclaimer |
| **Sales Coach** | Sonnet 4.6 | 新 lead / deal 停滞 | 健康度评分 · 起草跟进 · 选对的人 | 不实际发邮件 |
| **Customer Concierge** | Sonnet 4.6 | 新 ticket / SLA 临期 | 起草回复 · cite context · 分类路由 | 不直接回客户，必须人审 |
| **Northwind Concierge** ⭐ | **Opus 4.7** | 用户问 / 每日 briefing | **跨模块编排 · 问答 · 月报** | 不发对外 · 所有数字必 cite |

### 5.2 Agent 治理四原则（贯穿所有 Agent）

| 原则 | 含义 | 实现 |
|------|------|------|
| **Grounded** | Agent 决策必须基于本工作空间数据 | 不调用通用 LLM 知识做业务决策，只 RAG 自家数据 |
| **Cited** | 每个数字 / 结论必须 cite 来源 | UI 强制显示 cite chips（你看到的每个 Agent 面板都有）|
| **Reversible** | 内部动作（建草稿、加标签）可一键 undo | 操作进 audit log |
| **Human-in-loop** | 外发动作（邮件 / 合同 / 申报）默认要人审 | Tax Agent 不能提交，CS Agent 不能直接回客户 |

### 5.3 跨模块编排 · Concierge 的关键能力

最复杂的不是单个 Agent 的智能，是 **Concierge 编排多个 Agent**。

**示例**：[Dashboard 工作台右下角的 Ask Concierge](../prototype/dashboard.html) 问 "哪些客户有 churn 风险？"

```
Concierge 接到问题
  ↓
并行调用：
  ├─ Sales Coach → 获取所有 deal 健康度
  ├─ Customer Concierge → 获取所有 active ticket 情绪
  ├─ Finance Reconciler → 获取付款行为
  └─ HR (员工流失) → N/A
  ↓
Concierge 合成：
  - 找出多个信号 overlap 的客户
  - 按风险高/中/低分类
  - 给出 cross-module 解释
    e.g. "Initech 红：deal 停滞 11d + 发票逾期 15d + champion 沉默"
  ↓
返回带 cite chips + action buttons 的答案
```

这种编排是 PRD 把 "跨模块" 列为产品核心差异化的工程实现。

### 5.4 Concierge Chat 智能问答 ⭐

工作台右下角的 **Ask Concierge** floating button（⌘K 快捷键）是 demo 的**集大成 feature**。打开后是右侧滑出面板，内置 5 个跨模块 Q&A：

| 问题 | 调用 Agent | 答案形态 |
|------|-----------|---------|
| "How much runway if I hire 3 senior engineers?" | Finance + HR + Tax + Sales | 数字 + 对比 table + 2 条路径建议 + 5 个 cite |
| "Which customers are at churn risk?" | Sales + CS + Finance + Customer | 3 客户高/中/低 colored bars + 跨信号解释 |
| "What's overdue across all modules?" | All 6 | 全模块 table 汇总 + 全清单 |
| "Show me Maya's onboarding status" | HR + Legal + Finance + Tax | 单员工 4 维度状态 |
| "Draft this month's investor update" | All 6 | 完整邮件 draft，5 段（Revenue/Hiring/Runway/Watch/Asks）|

每个回答都有 **citation chips** 和 **action buttons**（点 "Open Initech deal" 真跳到 sales-deal-detail.html）。这传达了三件事：

1. **真正跨模块**——不是 demo 套壳
2. **可溯源**——每个数字能查到出处
3. **可执行**——不是只看，能立刻行动

---

## 6. 设计亮点 · 十个真正想了想的决策

### ① 真正的本地化插槽，不是 i18n

大部分"国际化"SaaS 只翻译界面字符串，把税表写死成 "Tax Form"。我们做的是：**Region 决定数据语义**。同一个 `<span data-region-text="taxForms.payroll">` 元素，在 US 显示 W-2，EU 显示 Payslip，UK 显示 P60。切区域时 [settings 页有 Live Preview](../prototype/settings.html) 让用户立刻看到 9 个字段同时变化。

### ② Concierge briefing — 主动洞察，不是被动聊天

工作台进来不是"hi, ask me anything"——是 4 条主动 briefing：" Form 941 我帮你起草了 4/6"、"WeWork 续签谈判窗口在 62 天"、"Initech deal 沉默 11 天"。**AI 是先发的，不是等你问的**。

### ③ Sales Coach 知道客户有逾期发票

[Initech deal](../prototype/sales-deal-detail.html) 详情页右栏的 Sales Coach **明确警告 "Initech has an overdue invoice with you, don't escalate too hard"**。这种跨模块 reasoning 是 PRD 把 "跨模块 Agent" 列为核心差异化的工程证明。

### ④ 数据 citation 全栈

每个 Agent 输出都带 cite chips。不是 PR-spin，而是 **trust 工程化**。Tax Agent 写 "Box 2: $552,600" 后跟着 "from Gusto pay runs 04-15, 05-15, 06-15" 的 cite chip——用户点击能看到原始数据。这让 AI 从 "黑盒" 变成 "可审计同事"。

### ⑤ 99% 写视觉度 · 不是 mockup

按 PRD-Demo-Audit 的标准，"写操作"覆盖率 19% → 88%（auth signup → wizard → composer → AI drafts → form editor）。投资人/老板演示时点 "New invoice"、"Send draft"、"Submit filing" 这些按钮都有合理反馈——不是"按钮死的"。

### ⑥ 中英双语全栈 · 出海中国团队的隐性卖点

切换 EN ↔ ZH 不仅是 UI 字符串。Concierge 的 briefing、CS Agent 起草回复、Legal Redliner 风险描述——都按 user locale 输出。这让国内出海团队能用中文 review 海外业务运营。**双语不是营销点，是真实场景**——总部财务在上海，海外团队在 SF，沟通成本巨大，工具应该消解这个成本。

### ⑦ Auth → wizard 完整漏斗

[auth-signup](../prototype/auth-signup.html) → [onboarding-wizard 5 步](../prototype/onboarding-wizard.html) → [dashboard](../prototype/dashboard.html) 跑通了 PRD 北极星指标 WAW 的获客路径。**5 分钟自助上手**不是 marketing copy——wizard 真的能跑完。

### ⑧ 区域 preset 工程化

不是改字符串，是 **first-class config**：
```js
REGION.US.taxForms.quarterly = 'Form 941'
REGION.EU.taxForms.quarterly = 'VAT Return'
REGION.UK.taxForms.quarterly = 'VAT MTD'
```
代码引用走 `data-region-text="taxForms.quarterly"`——这让加新区域（SG / CA / AU）只需 +1 个 preset，不动业务代码。

### ⑨ Linear 美学严格执行

深色 #08090A 双层 bg + HSL 紫蓝 hsl(248, 75%, 68%) + Inter + JetBrains Mono + tabular numerals——所有 25 页严格执行同一套 token，**没有一个组件偏离 design system**。这传达 "工程文化 + 设计品味"，是吸引早期 power user 的隐性 signal。

### ⑩ 7 个 Agent 独立但共享 grounding

每个 Agent 有自己的 tool scope（HR Agent 不能调 Stripe API），但都从同一份 workspace 数据 grounded。这避免了"每个 Agent 重新训一遍"的工程灾难——共享数据层是产品的护城河。

---

## 7. 关键 Trade-off · 我们选了什么，没选什么

### TO #1 · 选 SMB 不选 enterprise

5–50 人段位有 100 万家公司，但每家付不了 $50K/yr 的 enterprise SaaS。Enterprise SaaS 单价高但销售周期 9 个月，需要 implementation consultant。我们选了 self-serve + $36/seat/mo，更难做但天花板更大。

### TO #2 · 选 Linear 美学不选 Notion / Mercury 美学

- **Notion 风**（米黄 + serif + warm）传递 "工具有温度"——但 SMB 老板要 "搞定事情"，温度不是第一诉求
- **Mercury / Ramp 金融风**（暖白 + 衬线 + 克制配色）传递 "成年人的金融工具"——但太冷淡，不适合 day-to-day 高频操作
- **Linear 风**（深色 + HSL 紫 + tabular numerals + 信息密度高）传递 "工程师懂行 + 高效专业"——SMB 老板的自我认同往往是 "我是 builder 不是会计"，这种气质命中

### TO #3 · 选 region preset 不选完全自定义

US / EU / UK 三选一可能不够——美国公司在 CA + TX + NY 都有员工，每州税法不同。但**我们选先做对 80% 场景，留出 V2 加 sub-region**。完全自定义会把 V1 拖到 12 个月才能上线。

### TO #4 · 选 AI 嵌入模块不选独立 Agent 平台

竞争策略上有两条路：
- (A) 做 Northwind 这种**业务工具**，AI 是其中一层
- (B) 做 Adept / MultiOn 这种**独立 Agent 平台**，能跨所有 SaaS 操作

(B) 更性感，但 5 年内可能技术不够。(A) 是务实选择——把 AI 的边界缩小到"我自己模块内的数据"，可靠性高、可解释、可责任。

### TO #5 · MVP 不做移动端

iOS / Android app 占工程量的 30%+，但 SMB 老板的核心场景（看 dashboard、起草合同、报税）都在 desktop。Mobile 只在 CS reply 和审批场景有价值——这放到 V1。

### TO #6 · AI 不能自动发 / 不能自动提交 / 不能自动签

这是 product principle，不是技术限制。Tax Agent 完全可以技术上自动提交申报——但**一旦出错，谁负责？**保守的 human-in-loop 比"完全自动"在 SMB 场景下更受信任。等 1000 客户用了 18 个月没出错后，再考虑放开 auto-submit。

### TO #7 · HR Agent 没有显式 UI

7 个 Agent 里 6 个有突出 UI panel，**唯独 HR Concierge 是隐性的**——它在背后跑（实例化任务、巡检 stuck 项、@ 卡住人员），但用户看不到"和 HR Agent 对话"的界面。

为什么？因为 HR onboarding 本质是 **流程驱动**而非问答驱动。员工和 manager 不会问 "What should I do next" — 他们想看 "我的 checklist 进度"。所以 HR Agent 应该是隐形的 orchestrator，不是显形的 chat。

---

## 8. 反思 · 哪些地方不够好

诚实记录设计中我们意识到但还没解决的问题：

### 8.1 Concierge 的"我能不能信任你"问题

Tax Agent 起草了 Form 941 的 4/6 sections，老板真的会去逐 box 验证吗？大概率不会——他会信赖 AI 的判断。**那如果 AI 错了？**

我们的解法是 cite + audit + 强制人审，但本质问题是：**用户是否真的会读 cite？** 经验上不会。这是 AI 责任的根本问题，需要 6 个月 + 大量用户实测才能给确定答案。

### 8.2 跨模块编排的 latency

Concierge chat 演示 demo 时是预置答案，response 在 1.4s。但真实场景下要 RAG 多个模块 + LLM 合成，可能要 5–10s。**老板等不了 10 秒**——他会觉得 AI 不智能。

解法可能是：(a) 分阶段返回（先返回数字，再返回叙事）(b) 后台预先准备常见问题（"churn risk" 每 4 小时算一次）(c) 给"thinking"动画填充等待时间。这些都是 V1 阶段的工程优化。

### 8.3 region preset 的覆盖盲区

US / EU / UK 看起来涵盖了主流，但实际上：
- **EU 不是统一的**——德国和法国的雇佣法差异比德美差异还大
- **加拿大不是美国**——但很多 founder 会误以为 "差不多"
- **离岸架构**（Delaware C-Corp + Singapore subsidiary）—— US preset 不适用

V2 阶段必须深入 sub-region preset。

### 8.4 中文双语的"一半"问题

UI 字符串切换好做，但 **AI 生成内容的双语**很难。比如 Concierge 月报，英文版"This month MRR up 12.4%"很流畅，中文版"本月经常性月收入上升 12.4%"读起来不像中国人会说的话。让 LLM 输出地道中文需要专门的 prompt engineering 和中文样本——是 V1 阶段的实际工作量。

---

## 9. 下一步路线

### V1 · Month 4–9（Beta → 正式发布）

| 优先级 | 项目 |
|--------|------|
| P0 | Tax Agent 全 region 上线（US/EU/UK 都能真实起草并提交）|
| P0 | Concierge 实时 RAG + LLM 接入（不是预置答案）|
| P0 | SSO + SCIM + 完整角色权限 |
| P1 | 移动端 web responsive · iOS app（CS Reply + 审批场景）|
| P1 | API + Webhooks 完整开放 |
| P1 | SOC 2 Type II 认证 |
| P2 | Bills (AP) 集成 OCR provider (Veryfi / Rossum) |
| P2 | Slack / Linear 双向集成 |

### V2 · Month 10–18（拓展）

- **Sub-region**：CA + NY + TX 子状态税务，Sole proprietorship vs LLC vs C-Corp 区分
- **更多 region**：CA (加拿大) + SG + AU
- **Industry templates**：SaaS / Agency / E-commerce 不同 SMB 类型的 onboarding 预设
- **自定义 Agent**：让客户配自己的 prompt + tool 边界

### V3+ · 长期愿景

- **每个企业的"数字 COO"**：Concierge 演化成主动决策助手，不只是被动问答
- **跨工作空间洞察**（隐私保护下的 benchmarking）："你的销售 win rate 在同行业 SMB 中是 60 percentile"
- **生态**：Marketplace + Plugin API，让第三方为 SMB 写细分 Agent

---

## 10. 收尾 · 一句话

> **Northwind 不是"另一个 SaaS"，是 "AI 应该长成同事"的产品论证。**

如果 5 年后回头看 2026 年代的 SMB 软件，我们押注的事情是：
- 工具会合并（一个工作空间替代 8 个 SaaS）
- 跨境会变默认（US-only / EU-only 是过去式）
- AI 会成为可信赖的同事（cited / grounded / human-in-loop）

Northwind 是这三件事的具体形态。

---

## 附录 · 关联资料

| 资源 | 路径 | 说明 |
|------|------|------|
| 产品 Demo 入口 | [prototype/index.html](../prototype/index.html) | 25 页 hub，含 9 步推荐 tour |
| PRD 完整版 | [docs/PRD.md](./PRD.md) | 用户画像 / 4W1H / 需求矩阵 / 架构 / Agent 设计 |
| Demo Gap Audit | [docs/PRD-Demo-Audit.md](./PRD-Demo-Audit.md) | PRD vs Demo 差距扫描 |
| 设计系统 | [prototype/shared/tokens.css](../prototype/shared/tokens.css) | Linear-style 令牌 |
| i18n 字典 | [prototype/shared/i18n.js](../prototype/shared/i18n.js) | 双语字典 |
| Region 配置 | [prototype/shared/region.js](../prototype/shared/region.js) | US/EU/UK preset 数据 |

## 附录 · 9 步演示路径（演示参考）

1. [auth-signup.html](../prototype/auth-signup.html) — Sara Kim testimonial 立 trust
2. [onboarding-wizard.html](../prototype/onboarding-wizard.html) — 5 步 wizard，停在 step 2 演示 region 切换
3. [dashboard.html](../prototype/dashboard.html) — Concierge briefing 4 条 + ⌘K 打开 chat 问 "runway if hire 3"
4. [tax-filing-detail.html](../prototype/tax-filing-detail.html) — Tax Agent cite 5 数据源 + IRS Pub 15 § 3
5. [sales-deal-detail.html](../prototype/sales-deal-detail.html) — Sales Coach 警告"客户有逾期发票，别推太狠"
6. [finance-invoice-detail.html](../prototype/finance-invoice-detail.html) — Reconciler 起草 soft tone 催收
7. [legal-contract-wizard.html](../prototype/legal-contract-wizard.html) — Redliner 14/2/1 + 反建议
8. [settings.html](../prototype/settings.html) — 切区域演示 9 个字段同时变
9. [cs-ticket-detail.html](../prototype/cs-ticket-detail.html) — Customer Concierge AI Draft 5 cite + 92% confidence
