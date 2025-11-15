/**
 * Tipos y interfaces para el módulo de Anexos
 */

// ===== CONFIGURACIÓN =====
export interface AppConfig {
  companyId: string
  fiscalYear: number
  baseUrl: string
}

// ===== ANEXOS =====
export interface Anexo {
  id: string
  code: string
  name: string
  createdAt?: string
  updatedAt?: string
}

export interface AnexoCreate {
  code: string
  name: string
}

export interface AnexoEdit {
  code: string
  name: string
}

export interface AnexoListParams {
  companyId: string
  page: number
  amount: number
  search?: string
}

export interface AnexoListResponse {
  data: Anexo[]
  total: number
  page: number
  totalPages: number
}

// ===== CUENTAS =====
export interface AccountLine {
  accountCode: string
  percentage: number
}

export interface AccountLineWithDetails extends AccountLine {
  accountName?: string
  nature?: 'DEBIT' | 'CREDIT'
}

export interface SetAccountsRequest {
  annexId: string
  accounts: AccountLine[]
}

export interface ChartAccount {
  id: string
  code: string
  name: string
  nature: 'DEBIT' | 'CREDIT'
  level: number
}

export interface AuxiliaryAccount {
  id: string
  accountId: string
  code: string
  name: string
  nature: 'DEBIT' | 'CREDIT'
}

// ===== REPORTES =====
export interface ReportParams {
  companyId: string
  fiscalYear: number
  annexId: string
  startDate?: string
  endDate?: string
  startCode?: string
  endCode?: string
  thirdPartyId?: string
}

export type ReportType = 'grouped' | 'detailed'
export type ReportFormat = 'json' | 'excel' | 'pdf'

// ===== UI STATE =====
export interface AnexoWithAccounts extends Anexo {
  accounts: AccountLineWithDetails[]
  totalAccounts: number
}

export interface ModalState {
  isOpen: boolean
  mode: 'create' | 'edit'
  anexo?: AnexoWithAccounts
}

export interface DeleteConfirmState {
  isOpen: boolean
  anexo?: Anexo
}

export interface ReportModalState {
  isOpen: boolean
  anexo?: Anexo
  type: ReportType
  format: ReportFormat
}

// ===== API RESPONSES =====
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface ApiError {
  message: string
  code?: string
  details?: any
}
