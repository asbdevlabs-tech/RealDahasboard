// Mirrors backend DTOs at:
// backend/src/ProductRealtimeDashboard.Application/Dashboards/DashboardDtos.cs
// All property names are camelCase (System.Text.Json default policy).

export interface KpiDto {
  label: string;
  value: string;
  sub: string | null;
  delta: string | null;
  tone: string | null;
  direction: string | null;
}

export interface AiBriefDto {
  title: string;
  body: string;
  action: string | null;
}

// 01 YONETICI
export interface ChannelSummaryDto {
  name: string;
  revenue: number;
  quantity: number;
  avgPrice: number;
  sharePercent: string;
  delta: string;
}

export interface TriggerSplitDto {
  channel: string;
  percent: number;
  label: string;
  color: string;
}

export interface MaterialPriceRowDto {
  name: string;
  price: number;
  deltaPercent: number;
}

export interface HeatmapRowDto {
  sku: string;
  coverDays: number[];
}

export interface StoreHeatmapDto {
  stores: string[];
  rows: HeatmapRowDto[];
}

export interface TopProductDto {
  name: string;
  variant: string;
  quantity: number;
  widthPercent: number;
}

export interface SatisfactionDto {
  nps: number;
  avgRating: number;
  returnPercent: number;
  openComplaints: number;
  improvementNote: string;
}

export interface YoneticiDashboardDto {
  week: string;
  lastUpdated: string;
  aiBriefs: AiBriefDto[];
  kpis: KpiDto[];
  channels: ChannelSummaryDto[];
  triggerSplit: TriggerSplitDto[];
  materialPrices: MaterialPriceRowDto[];
  materialPriceWarning: string;
  heatmap: StoreHeatmapDto;
  topProducts: TopProductDto[];
  satisfaction: SatisfactionDto;
}

// 02 FORECAST
export interface ForecastSeriesDto {
  months: string[];
  forecast: number[];
  actual: (number | null)[];
  lower: number[];
  upper: number[];
}

export interface SeasonalHeatmapDto {
  categories: string[];
  months: string[];
  values: number[][];
}

export interface AiSuggestionCardDto {
  title: string;
  body: string;
  action: string;
  tone: string;
}

export interface EventDto {
  date: string;
  title: string;
  detail: string | null;
  impactPercent: number;
}

export interface ForecastDashboardDto {
  aiBriefs: AiBriefDto[];
  kpis: KpiDto[];
  series: ForecastSeriesDto;
  heatmap: SeasonalHeatmapDto;
  suggestions: AiSuggestionCardDto[];
  events: EventDto[];
}

// 03 PLANLAMACI
export interface GanttBarDto {
  code: string;
  startHour: number;
  durationHour: number;
  tone: string;
  label: string;
}

export interface GanttRowDto {
  line: string;
  bars: GanttBarDto[];
}

export interface ConflictDto {
  title: string;
  detail: string;
  severity: string;
  action: string | null;
}

export interface WhatIfPanelDto {
  beforeText: string;
  afterText: string;
  aiNote: string;
}

export interface StoreReplenishmentDto {
  store: string;
  sku: string;
  need: number;
  pill: string;
  eta: string;
}

export interface PlanlamaciDashboardDto {
  kpis: KpiDto[];
  gantt: GanttRowDto[];
  conflicts: ConflictDto[];
  whatIf: WhatIfPanelDto;
  storeQueue: StoreReplenishmentDto[];
}

// 04 SAHA SEFI
export interface LineCardDto {
  code: string;
  name: string;
  department: string;
  status: string;
  reason: string | null;
  efficiency: number;
  currentRunPercent: number;
}

export interface BufferRowDto {
  stage: string;
  capacity: number;
  currentLevel: number;
  zone: string;
  warning: string | null;
}

export interface IssueCardDto {
  title: string;
  detail: string;
  severity: string;
  minutesOpen: number | null;
  action: string | null;
}

export interface SahaSefiDashboardDto {
  kpis: KpiDto[];
  lines: LineCardDto[];
  buffers: BufferRowDto[];
  issues: IssueCardDto[];
}
export type SahaSefiDashboard = SahaSefiDashboardDto;

// 05 OPERATOR
export interface OperatorActiveJobDto {
  code: string;
  product: string;
  step: string;
  done: number;
  total: number;
  progressPercent: number;
}

export interface OperatorMaterialDto {
  name: string;
  status: string;
  note: string | null;
}

export interface OperatorQueueDto {
  code: string;
  product: string;
  plannedAt: string;
  priority: string;
}

export interface OperatorPerfDto {
  todayTotal: number;
  todayGood: number;
  qualityPercent: number;
  streak: number;
  note: string;
}

export interface OperatorDashboardDto {
  greeting: string;
  avatar: string;
  clock: string;
  activeJob: OperatorActiveJobDto;
  materials: OperatorMaterialDto[];
  queue: OperatorQueueDto[];
  perf: OperatorPerfDto;
}
export type OperatorDashboard = OperatorDashboardDto;

// 06 BOLUM DETAYI
export interface ShiftRowDto {
  code: string;
  oeePercent: number;
  qty: number;
}

export interface MachineHealthDto {
  name: string;
  healthPercent: number;
  status: string;
  warning: string | null;
}

export interface RejectReasonDto {
  reason: string;
  count: number;
  percent: number;
}

export interface OperatorRowDto {
  name: string;
  oeePercent: number;
  qty: number;
  qualityPercent: number;
  issueCount: number;
}

export interface BolumDetayiDashboardDto {
  activeTab: string;
  tabs: string[];
  oeeBreakdown: KpiDto[];
  shifts: ShiftRowDto[];
  machines: MachineHealthDto[];
  rejects: RejectReasonDto[];
  operators: OperatorRowDto[];
  fireMaliyet: KpiDto[];
}
export type BolumDetayiDashboard = BolumDetayiDashboardDto;

// 07 MRP
export interface StockMeterRowDto {
  material: string;
  unit: string;
  min: number;
  max: number;
  reorder: number;
  current: number;
  tone: string;
}

export interface MrpSuggestionDto {
  material: string;
  quantity: number;
  unit: string;
  amount: number;
  supplier: string;
  reason: string;
}

export interface AbcSummaryDto {
  a: number;
  b: number;
  c: number;
  aValue: number;
  bValue: number;
  cValue: number;
}

export interface AgingItemDto {
  material: string;
  ageDays: number;
  quantity: number;
  value: number;
  action: string;
}

export interface MrpDashboardDto {
  aiBriefs: AiBriefDto[];
  kpis: KpiDto[];
  stockMeters: StockMeterRowDto[];
  suggestions: MrpSuggestionDto[];
  abc: AbcSummaryDto;
  aging: AgingItemDto[];
}
export type MrpDashboard = MrpDashboardDto;

// 08 SATINALMA
export interface PoFunnelDto {
  stage: string;
  count: number;
  amount: number;
}

export interface LatePoDto {
  code: string;
  supplier: string;
  material: string;
  daysLate: number;
  amount: number;
}

export interface SupplierScorecardDto {
  name: string;
  category: string;
  grade: string;
  onTime: number;
  quality: number;
}

export interface MaterialPriceTrendDto {
  material: string;
  unit: string;
  last30Days: number[];
}

export interface SatinalmaDashboardDto {
  aiBriefs: AiBriefDto[];
  kpis: KpiDto[];
  funnel: PoFunnelDto[];
  late: LatePoDto[];
  suppliers: SupplierScorecardDto[];
  priceTrends: MaterialPriceTrendDto[];
}

// 09 FIRE
export interface ScrapByChannelDto {
  channel: string;
  percent: number;
  cost: number;
  sources: string[];
}

export interface ScrapCategoryDto {
  name: string;
  percent: number;
  cost: number;
}

export interface FireSeriesDto {
  months: string[];
  magaza: number[];
  showroom: number[];
  eTicaret: number[];
  target: number;
}

export interface TopScrapSkuDto {
  sku: string;
  count: number;
  cost: number;
  percent: number;
}

export interface FireDashboardDto {
  aiBriefs: AiBriefDto[];
  kpis: KpiDto[];
  byChannel: ScrapByChannelDto[];
  categories: ScrapCategoryDto[];
  series: FireSeriesDto;
  topSkus: TopScrapSkuDto[];
}

// 10 MEMNUNIYET
export interface NpsBreakdownDto {
  score: number;
  promoters: number;
  passives: number;
  detractors: number;
  total: number;
}

export interface NpsByChannelDto {
  channel: string;
  score: number;
}

export interface ComplaintCategoryDto {
  name: string;
  count: number;
  percent: number;
}

export interface ReviewDto {
  customer: string;
  stars: number;
  comment: string;
  product: string | null;
  at: string;
  source: string;
}

export interface ReturnReasonDto {
  reason: string;
  count: number;
  percent: number;
}

export interface ProductComplaintDto {
  product: string;
  complaints: number;
  warranty: number;
  inProduction: number;
}

export interface MemnuniyetDashboardDto {
  aiBriefs: AiBriefDto[];
  kpis: KpiDto[];
  nps: NpsBreakdownDto;
  npsChannels: NpsByChannelDto[];
  sshSummary: KpiDto[];
  categories: ComplaintCategoryDto[];
  reviews: ReviewDto[];
  returns: ReturnReasonDto[];
  productMap: ProductComplaintDto[];
}
