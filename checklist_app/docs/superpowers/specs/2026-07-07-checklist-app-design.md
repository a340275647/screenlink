# Checklist App 设计文档

## 1. 项目概述

按用户提供的四张移动端截图，实现一款「每日待办 + 时间记录 + 数据分析」的清单类 Web App。

- **项目名称**：`checklist_app`
- **项目位置**：`/workspace/checklist_app/`（与 RustDesk 仓库解耦的独立项目）
- **当前阶段**：阶段一 —— 完成 UI 还原与 Mock API 交互，为后续接入真实后端预留接口。

> **技术栈调整说明**：原计划使用 Flutter，但当前运行环境未安装 Flutter SDK。为能在本环境完整开发、运行和调试，改用 React + Tailwind CSS 实现响应式 Web App，在手机浏览器中可获得接近原生 App 的体验。

## 2. 目标与范围

### 2.1 目标

- 在四张截图范围内高保真还原视觉与交互。
- 提供可运行的 React Web 工程，在手机 / 桌面浏览器中均可预览。
- 使用与真实后端对齐的 Mock API，阶段二可无缝替换。

### 2.2 阶段一范围（本次实现）

1. 底部四标签导航：首页、待办、时间线、数据分析。
2. 每个标签页的核心 UI、状态管理与交互。
3. Mock API 层（TypeScript 内存实现，模拟网络延迟）。
4. 数据模型与基础业务逻辑。
5. 加载、空状态、错误提示。
6. 关键页面组件测试（Vitest + React Testing Library）。

### 2.3 阶段二范围（后续）

- 将 Mock API 替换为真实后端（Supabase / Node.js + PostgreSQL）。
- 添加用户认证、数据同步、离线缓存。

## 3. 技术栈

| 层级 | 选型 | 说明 |
|------|------|------|
| 框架 | React 19 + TypeScript | 组件化、类型安全、生态丰富。 |
| 构建工具 | Vite | 快速 HMR，适合原型与生产。 |
| 样式 | Tailwind CSS 4 | 原子化样式，快速还原移动端 UI。 |
| 状态管理 | Zustand | 轻量、TypeScript 友好、易于测试。 |
| 路由 | 自定义标签状态（无需路由库） | 四标签单页应用，底部导航切换视图。 |
| 图表 | `recharts` | 数据分析页甜甜圈图。 |
| 日历 / 时间轴 | 自定义组件 | 使用 CSS Grid 实现时间线格子。 |
| 图标 | `lucide-react` | 与截图风格接近的线性图标。 |
| Mock API | TypeScript 内存服务 | 模拟 REST 行为，接口与真实后端对齐。 |
| 测试 | Vitest + React Testing Library | 组件与 store 单元测试。 |

## 4. 数据模型

### 4.1 Task（待办任务）

```typescript
interface Task {
  id: string;
  title: string;
  status: 'todo' | 'inProgress' | 'done';
  priority: 'high' | 'medium' | 'low';
  tags: string[];
  date: string;              // ISO date, e.g. "2026-04-24"
  plannedTime?: TimeRange;   // 计划时间段
  actualTime?: TimeRange;    // 实际时间段（用于对比视图）
}
```

### 4.2 TimeRecord（时间记录 / 快捷记录）

```typescript
interface TimeRecord {
  id: string;
  title: string;
  categoryId: string;
  start: string;             // ISO datetime
  end: string;
  tags: string[];
}
```

### 4.3 Category（分类 / 标签）

```typescript
interface Category {
  id: string;
  name: string;
  color: string;             // Tailwind color class or hex
  icon: string;              // lucide icon name
}
```

### 4.4 TimeRange

```typescript
interface TimeRange {
  start: string;             // ISO datetime
  end: string;
}
```

### 4.5 枚举

```typescript
type TaskStatus = 'todo' | 'inProgress' | 'done';
type Priority = 'high' | 'medium' | 'low';
type Tab = 'home' | 'todo' | 'timeline' | 'analytics';
type TimelineView = 'day' | 'week' | 'month';
type TimelineMode = 'timeline' | 'todo' | 'compare';
type AnalyticsType = 'time' | 'task' | 'tag' | 'gap';
type TimeRangeFilter = 'year' | 'month' | 'week';
```

## 5. 架构

```
checklist_app/
├── src/
│   ├── main.tsx                    # React 入口
│   ├── App.tsx                     # 根组件 + 标签导航
│   ├── index.css                   # Tailwind 入口
│   ├── types/                      # TypeScript 类型定义
│   │   └── index.ts
│   ├── data/                       # Mock 数据与服务
│   │   ├── mockApi.ts              # 内存 API 实现
│   │   └── seed.ts                 # 初始示例数据
│   ├── store/                      # Zustand stores
│   │   ├── appStore.ts             # 标签、视图状态
│   │   ├── taskStore.ts            # 任务相关状态与操作
│   │   └── recordStore.ts          # 时间记录相关状态与操作
│   ├── utils/                      # 日期、颜色等工具函数
│   │   └── date.ts
│   ├── components/                 # 可复用组件
│   │   ├── BottomNav.tsx
│   │   ├── Header.tsx
│   │   ├── PillTabs.tsx
│   │   ├── StatCard.tsx
│   │   ├── HeatmapGrid.tsx
│   │   ├── TimelineItem.tsx
│   │   ├── TaskItem.tsx
│   │   └── DonutChart.tsx
│   └── pages/                      # 四个主页面
│       ├── HomePage.tsx
│       ├── TodoPage.tsx
│       ├── TimelinePage.tsx
│       └── AnalyticsPage.tsx
├── test/                           # Vitest 测试
│   ├── App.test.tsx
│   ├── TodoPage.test.tsx
│   └── store.test.ts
├── docs/superpowers/specs/         # 设计文档
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.ts
```

## 6. 页面设计

### 6.1 首页（Home）

**顶部**：
- 左侧汉堡菜单按钮（占位）。
- 标题：「昨天 / 今天 / 明天」切换。
- 右侧刷新与通知按钮（占位）。

**今日时间分布**：
- 24 小时色块热力图，每个色块 30 分钟。
- 按 Category 颜色填充。
- 顶部显示总时间占比。

**快捷记录**：
- 网格展示预设快捷记录（起床、远眺、发呆、看书、运动、选题、练字、图文工作等）。
- 点击一键创建 TimeRecord。
- 「管理 >」入口（占位）。

**时段时间线**：
- 按「早上 / 下午 / 晚上」分组。
- 每组内按时间倒序展示 TimeRecord。
- 每条记录显示：时间范围、标题、标签小点。

### 6.2 待办（Todo）

**顶部**：
- 汉堡菜单按钮。
- 标题：「今日待办」。
- 「排序」按钮、搜索按钮、添加按钮。

**搜索栏**：
- 输入框提示「搜索任务」。

**排序与视图**：
- 左侧「优先级」下拉排序。
- 右侧网格 / 列表视图切换。

**日期切换**：
- 左右箭头 + 当前日期（今天）。

**状态筛选**：
- 「全部 / 进行中 / 已完成」胶囊按钮。

**任务列表**：
- 每条任务左侧彩色优先级竖条。
- 标题、状态文字、标签。
- 右侧加号按钮（快速添加子任务或再次创建，占位）。

**悬浮按钮**：
- 右下角紫色圆形 `+` 按钮，打开新建任务弹窗。

### 6.3 时间线（Timeline）

**顶部**：
- 返回按钮。
- 周范围标题「2026年4/20 - 4/26」，左右切换周。

**视图切换**：
- 日 / 周 / 月胶囊。
- 「回今天」按钮。

**子标签**：
- 时间轴 / 待办 / 对比。

**周视图（默认）**：
- 横向表头：五 / 六 / 日 + 日期。
- 纵向时间轴 00:00 - 24:00。
- 色块表示任务/记录，按 Category 着色。

**对比视图**：
- 同一格子内显示「实际」（实心）与「计划」（虚线边框）两个色块。

### 6.4 数据分析（Analytics）

**顶部**：
- 标题「数据分析」。
- 右侧「AI分析」按钮（占位）。

**统计类型切换**：
- 时间统计 / 待办统计 / 标签分析 / 时间缺口。

**时间范围**：
- 「本年 2026年」下拉选择（本年 / 本月 / 本周 / 自定义）。

**统计卡片网格**：
- 总时长、日均时长、活跃天数、最活跃标签、平均评分、已评分记录。

**标签分布**：
- 彩色甜甜圈图。
- 右侧图例：标签名、小时数、百分比。

**坚持打卡**：
- 连续打卡天数展示（占位）。

## 7. Mock API 接口

阶段一使用 TypeScript 内存服务实现以下 REST 风格接口：

```typescript
// Tasks
getTasks(params: { date?: string; status?: TaskStatus; q?: string; sort?: string }): Promise<Task[]>
createTask(task: Omit<Task, 'id'>): Promise<Task>
updateTask(id: string, patch: Partial<Task>): Promise<Task>
deleteTask(id: string): Promise<void>

// Records
getRecords(params: { date?: string }): Promise<TimeRecord[]>
createRecord(record: Omit<TimeRecord, 'id'>): Promise<TimeRecord>
updateRecord(id: string, patch: Partial<TimeRecord>): Promise<TimeRecord>
deleteRecord(id: string): Promise<void>

// Categories
getCategories(): Promise<Category[]>

// Analytics
getAnalytics(range: TimeRangeFilter): Promise<AnalyticsSummary>
```

所有接口返回 `Promise`，内部延迟 200-500ms 模拟网络。

## 8. 错误处理

- API 层统一抛出 `AppError`，携带错误码与用户可读消息。
- Zustand store 捕获异常后设置 `error` 状态。
- UI 层显示：
  - 加载时：骨架屏或 Spinner。
  - 失败时：Toast / Snackbar + 重试按钮。
  - 空数据时：空状态文字提示。

## 9. 测试策略

- **组件测试**：首页加载、待办筛选、时间线切换、数据分析卡片渲染。
- **Store 测试**：任务加载、状态切换、搜索过滤、排序逻辑。
- **Mock API 测试**：接口返回正确数据、异常路径。

## 10. 非目标（本次不做）

- 用户注册 / 登录 / 权限。
- 真实后端与数据库。
- 推送通知。
- 语音输入。
- AI 分析真实实现。
- 多语言（仅中文）。
- 离线同步。

## 11. 验收标准

- [ ] 四个标签页均可正常切换，视觉与截图基本一致。
- [ ] 待办页支持搜索、排序、筛选、添加、完成切换。
- [ ] 首页快捷记录点击后能在时间线中看到。
- [ ] 时间线周视图能正确渲染跨时段任务色块。
- [ ] 数据分析页饼图与统计卡片数据来自 Mock API。
- [ ] 工程可在 `npm run dev` 后在浏览器中运行，并适配移动端视口。
- [ ] 至少包含 3 个组件 / store 测试并通过 `npm test`。
