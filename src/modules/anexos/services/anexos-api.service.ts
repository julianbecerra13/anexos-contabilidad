/**
 * Servicio API para Anexos
 */

import { httpService } from './http.service'
import type {
  Anexo,
  AnexoCreate,
  AnexoEdit,
  AnexoListParams,
  AnexoListResponse,
  SetAccountsRequest,
  ChartAccount,
  AuxiliaryAccount,
  ReportParams,
  ReportType
} from '../types/anexos.types'

class AnexosApiService {
  private readonly BASE_PATH = '/api/v1/accounting'

  // ===== CRUD DE ANEXOS =====

  /**
   * Listar anexos con paginación y búsqueda
   */
  async list(params: AnexoListParams): Promise<AnexoListResponse> {
    return httpService.get<AnexoListResponse>(`${this.BASE_PATH}/annexes/list`, params)
  }

  /**
   * Crear un nuevo anexo
   */
  async create(data: AnexoCreate): Promise<Anexo> {
    return httpService.post<Anexo>(`${this.BASE_PATH}/annexes/create`, data)
  }

  /**
   * Obtener un anexo específico por ID
   */
  async getById(id: string): Promise<Anexo> {
    return httpService.get<Anexo>(`${this.BASE_PATH}/annexes/specific/${id}`)
  }

  /**
   * Actualizar un anexo existente
   */
  async update(id: string, data: AnexoEdit): Promise<Anexo> {
    return httpService.put<Anexo>(`${this.BASE_PATH}/annexes/edit/${id}`, data)
  }

  /**
   * Eliminar un anexo
   */
  async delete(id: string): Promise<void> {
    return httpService.delete<void>(`${this.BASE_PATH}/annexes/delete/${id}`)
  }

  // ===== GESTIÓN DE CUENTAS =====

  /**
   * Asignar cuentas a un anexo
   */
  async setAccounts(data: SetAccountsRequest): Promise<void> {
    return httpService.post<void>(`${this.BASE_PATH}/annexes/accounts/set`, data)
  }

  /**
   * Obtener el plan de cuentas (catálogo de cuentas)
   */
  async getChartOfAccounts(): Promise<ChartAccount[]> {
    return httpService.get<ChartAccount[]>(`${this.BASE_PATH}/accounts/chart-of-accounts`)
  }

  /**
   * Obtener cuentas auxiliares
   */
  async getAuxiliaries(): Promise<AuxiliaryAccount[]> {
    return httpService.get<AuxiliaryAccount[]>(`${this.BASE_PATH}/accounts/auxiliaries`)
  }

  // ===== REPORTES =====

  /**
   * Obtener reporte en formato JSON
   */
  async getReport(type: ReportType, params: ReportParams): Promise<any> {
    const url = `${this.BASE_PATH}/reports/annexes/${type}`
    return httpService.get(url, params)
  }

  /**
   * Descargar reporte en formato Excel
   */
  async downloadExcel(type: ReportType, params: ReportParams): Promise<Blob> {
    const url = `${this.BASE_PATH}/reports/annexes/${type}/excel`
    return httpService.downloadFile(url, params)
  }

  /**
   * Descargar reporte en formato PDF
   */
  async downloadPDF(type: ReportType, params: ReportParams): Promise<Blob> {
    const url = `${this.BASE_PATH}/reports/annexes/${type}/pdf`
    return httpService.downloadFile(url, params)
  }
}

// Exportar instancia única
export const anexosApiService = new AnexosApiService()
