/**
 * Tests para anexos-api.service.ts
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { anexosApiService } from '../anexos-api.service'
import { httpService } from '../http.service'
import type {
  AnexoCreate,
  AnexoEdit,
  AnexoListParams,
  SetAccountsRequest,
  ReportParams
} from '../../types/anexos.types'

// Mock del httpService
vi.mock('../http.service', () => ({
  httpService: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
    downloadFile: vi.fn()
  }
}))

describe('AnexosApiService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('list', () => {
    it('llama a httpService.get con los parámetros correctos', async () => {
      const params: AnexoListParams = {
        companyId: 'test-company',
        page: 1,
        amount: 10,
        search: 'IVA'
      }

      const mockResponse = {
        data: [],
        total: 0,
        page: 1,
        totalPages: 0
      }

      vi.mocked(httpService.get).mockResolvedValue(mockResponse)

      const result = await anexosApiService.list(params)

      expect(httpService.get).toHaveBeenCalledWith(
        '/api/v1/accounting/annexes/list',
        params
      )
      expect(result).toEqual(mockResponse)
    })
  })

  describe('create', () => {
    it('crea un anexo correctamente', async () => {
      const data: AnexoCreate = {
        code: 'A001',
        name: 'IVA GENERADO'
      }

      const mockResponse = {
        id: 'test-id',
        code: 'A001',
        name: 'IVA GENERADO'
      }

      vi.mocked(httpService.post).mockResolvedValue(mockResponse)

      const result = await anexosApiService.create(data)

      expect(httpService.post).toHaveBeenCalledWith(
        '/api/v1/accounting/annexes/create',
        data
      )
      expect(result).toEqual(mockResponse)
    })
  })

  describe('getById', () => {
    it('obtiene un anexo por ID', async () => {
      const id = 'test-id'
      const mockResponse = {
        id: 'test-id',
        code: 'A001',
        name: 'IVA GENERADO'
      }

      vi.mocked(httpService.get).mockResolvedValue(mockResponse)

      const result = await anexosApiService.getById(id)

      expect(httpService.get).toHaveBeenCalledWith(
        '/api/v1/accounting/annexes/specific/test-id'
      )
      expect(result).toEqual(mockResponse)
    })
  })

  describe('update', () => {
    it('actualiza un anexo correctamente', async () => {
      const id = 'test-id'
      const data: AnexoEdit = {
        code: 'A001',
        name: 'IVA GENERADO ACTUALIZADO'
      }

      const mockResponse = {
        id: 'test-id',
        code: 'A001',
        name: 'IVA GENERADO ACTUALIZADO'
      }

      vi.mocked(httpService.put).mockResolvedValue(mockResponse)

      const result = await anexosApiService.update(id, data)

      expect(httpService.put).toHaveBeenCalledWith(
        '/api/v1/accounting/annexes/edit/test-id',
        data
      )
      expect(result).toEqual(mockResponse)
    })
  })

  describe('delete', () => {
    it('elimina un anexo correctamente', async () => {
      const id = 'test-id'

      vi.mocked(httpService.delete).mockResolvedValue(undefined)

      await anexosApiService.delete(id)

      expect(httpService.delete).toHaveBeenCalledWith(
        '/api/v1/accounting/annexes/delete/test-id'
      )
    })
  })

  describe('setAccounts', () => {
    it('asigna cuentas a un anexo', async () => {
      const data: SetAccountsRequest = {
        annexId: 'test-id',
        accounts: [
          { accountCode: '110505', percentage: 50 },
          { accountCode: '111005', percentage: 50 }
        ]
      }

      vi.mocked(httpService.post).mockResolvedValue(undefined)

      await anexosApiService.setAccounts(data)

      expect(httpService.post).toHaveBeenCalledWith(
        '/api/v1/accounting/annexes/accounts/set',
        data
      )
    })
  })

  describe('getChartOfAccounts', () => {
    it('obtiene el plan de cuentas', async () => {
      const mockResponse = [
        {
          id: '1',
          code: '110505',
          name: 'Caja General',
          nature: 'DEBIT' as const,
          level: 1
        }
      ]

      vi.mocked(httpService.get).mockResolvedValue(mockResponse)

      const result = await anexosApiService.getChartOfAccounts()

      expect(httpService.get).toHaveBeenCalledWith(
        '/api/v1/accounting/accounts/chart-of-accounts'
      )
      expect(result).toEqual(mockResponse)
    })
  })

  describe('getAuxiliaries', () => {
    it('obtiene las cuentas auxiliares', async () => {
      const mockResponse = [
        {
          id: '1',
          accountId: 'acc-1',
          code: '110505001',
          name: 'Caja General Sucursal 1',
          nature: 'DEBIT' as const
        }
      ]

      vi.mocked(httpService.get).mockResolvedValue(mockResponse)

      const result = await anexosApiService.getAuxiliaries()

      expect(httpService.get).toHaveBeenCalledWith(
        '/api/v1/accounting/accounts/auxiliaries'
      )
      expect(result).toEqual(mockResponse)
    })
  })

  describe('getReport', () => {
    it('obtiene reporte agrupado en JSON', async () => {
      const params: ReportParams = {
        companyId: 'test-company',
        fiscalYear: 2024,
        annexId: 'test-id',
        startDate: '2024-01-01',
        endDate: '2024-12-31'
      }

      const mockResponse = { data: 'report-data' }

      vi.mocked(httpService.get).mockResolvedValue(mockResponse)

      const result = await anexosApiService.getReport('grouped', params)

      expect(httpService.get).toHaveBeenCalledWith(
        '/api/v1/accounting/reports/annexes/grouped',
        params
      )
      expect(result).toEqual(mockResponse)
    })

    it('obtiene reporte detallado en JSON', async () => {
      const params: ReportParams = {
        companyId: 'test-company',
        fiscalYear: 2024,
        annexId: 'test-id'
      }

      const mockResponse = { data: 'detailed-report-data' }

      vi.mocked(httpService.get).mockResolvedValue(mockResponse)

      const result = await anexosApiService.getReport('detailed', params)

      expect(httpService.get).toHaveBeenCalledWith(
        '/api/v1/accounting/reports/annexes/detailed',
        params
      )
      expect(result).toEqual(mockResponse)
    })
  })

  describe('downloadExcel', () => {
    it('descarga reporte en formato Excel', async () => {
      const params: ReportParams = {
        companyId: 'test-company',
        fiscalYear: 2024,
        annexId: 'test-id'
      }

      const mockBlob = new Blob(['excel-data'], { type: 'application/vnd.ms-excel' })

      vi.mocked(httpService.downloadFile).mockResolvedValue(mockBlob)

      const result = await anexosApiService.downloadExcel('grouped', params)

      expect(httpService.downloadFile).toHaveBeenCalledWith(
        '/api/v1/accounting/reports/annexes/grouped/excel',
        params
      )
      expect(result).toEqual(mockBlob)
    })
  })

  describe('downloadPDF', () => {
    it('descarga reporte en formato PDF', async () => {
      const params: ReportParams = {
        companyId: 'test-company',
        fiscalYear: 2024,
        annexId: 'test-id'
      }

      const mockBlob = new Blob(['pdf-data'], { type: 'application/pdf' })

      vi.mocked(httpService.downloadFile).mockResolvedValue(mockBlob)

      const result = await anexosApiService.downloadPDF('detailed', params)

      expect(httpService.downloadFile).toHaveBeenCalledWith(
        '/api/v1/accounting/reports/annexes/detailed/pdf',
        params
      )
      expect(result).toEqual(mockBlob)
    })
  })
})
