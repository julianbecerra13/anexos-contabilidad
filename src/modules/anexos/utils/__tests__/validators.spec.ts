/**
 * Tests para validators.ts
 */

import { describe, it, expect } from 'vitest'
import { z } from 'zod'
import {
  anexoCreateSchema,
  anexoEditSchema,
  accountLineSchema,
  setAccountsSchema,
  reportParamsSchema,
  isValidAccountCode,
  isCodeAvailable,
  validateTotalPercentage,
  formatZodError
} from '../validators'

describe('validators', () => {
  describe('anexoCreateSchema', () => {
    it('valida un anexo válido', () => {
      const validAnexo = {
        code: 'A001',
        name: 'IVA GENERADO'
      }

      const result = anexoCreateSchema.safeParse(validAnexo)
      expect(result.success).toBe(true)
    })

    it('rechaza código vacío', () => {
      const invalidAnexo = {
        code: '',
        name: 'Test'
      }

      const result = anexoCreateSchema.safeParse(invalidAnexo)
      expect(result.success).toBe(false)
    })

    it('rechaza código mayor a 3 caracteres', () => {
      const invalidAnexo = {
        code: 'ABCD',
        name: 'Test'
      }

      const result = anexoCreateSchema.safeParse(invalidAnexo)
      expect(result.success).toBe(false)
    })

    it('rechaza código con caracteres inválidos', () => {
      const invalidAnexo = {
        code: 'a001-test',
        name: 'Test'
      }

      const result = anexoCreateSchema.safeParse(invalidAnexo)
      expect(result.success).toBe(false)
    })

    it('rechaza nombre vacío', () => {
      const invalidAnexo = {
        code: 'A001',
        name: ''
      }

      const result = anexoCreateSchema.safeParse(invalidAnexo)
      expect(result.success).toBe(false)
    })

    it('rechaza nombre mayor a 100 caracteres', () => {
      const invalidAnexo = {
        code: 'A001',
        name: 'A'.repeat(101)
      }

      const result = anexoCreateSchema.safeParse(invalidAnexo)
      expect(result.success).toBe(false)
    })

    it('trimea el nombre', () => {
      const anexo = {
        code: 'A001',
        name: '  Test  '
      }

      const result = anexoCreateSchema.parse(anexo)
      expect(result.name).toBe('Test')
    })
  })

  describe('anexoEditSchema', () => {
    it('usa las mismas reglas que createSchema', () => {
      expect(anexoEditSchema).toBe(anexoCreateSchema)
    })
  })

  describe('accountLineSchema', () => {
    it('valida una cuenta válida', () => {
      const validAccount = {
        accountCode: '110505',
        percentage: 50
      }

      const result = accountLineSchema.safeParse(validAccount)
      expect(result.success).toBe(true)
    })

    it('rechaza código de cuenta vacío', () => {
      const invalidAccount = {
        accountCode: '',
        percentage: 50
      }

      const result = accountLineSchema.safeParse(invalidAccount)
      expect(result.success).toBe(false)
    })

    it('rechaza código de cuenta no numérico', () => {
      const invalidAccount = {
        accountCode: 'ABC123',
        percentage: 50
      }

      const result = accountLineSchema.safeParse(invalidAccount)
      expect(result.success).toBe(false)
    })

    it('rechaza porcentaje negativo', () => {
      const invalidAccount = {
        accountCode: '110505',
        percentage: -10
      }

      const result = accountLineSchema.safeParse(invalidAccount)
      expect(result.success).toBe(false)
    })

    it('rechaza porcentaje mayor a 100', () => {
      const invalidAccount = {
        accountCode: '110505',
        percentage: 150
      }

      const result = accountLineSchema.safeParse(invalidAccount)
      expect(result.success).toBe(false)
    })

    it('acepta porcentaje 0', () => {
      const validAccount = {
        accountCode: '110505',
        percentage: 0
      }

      const result = accountLineSchema.safeParse(validAccount)
      expect(result.success).toBe(true)
    })

    it('acepta porcentaje 100', () => {
      const validAccount = {
        accountCode: '110505',
        percentage: 100
      }

      const result = accountLineSchema.safeParse(validAccount)
      expect(result.success).toBe(true)
    })
  })

  describe('setAccountsSchema', () => {
    it('valida cuentas válidas', () => {
      const validData = {
        annexId: '123e4567-e89b-12d3-a456-426614174000',
        accounts: [
          { accountCode: '110505', percentage: 50 },
          { accountCode: '111005', percentage: 50 }
        ]
      }

      const result = setAccountsSchema.safeParse(validData)
      expect(result.success).toBe(true)
    })

    it('rechaza UUID inválido', () => {
      const invalidData = {
        annexId: 'not-a-uuid',
        accounts: [
          { accountCode: '110505', percentage: 50 }
        ]
      }

      const result = setAccountsSchema.safeParse(invalidData)
      expect(result.success).toBe(false)
    })

    it('rechaza array vacío de cuentas', () => {
      const invalidData = {
        annexId: '123e4567-e89b-12d3-a456-426614174000',
        accounts: []
      }

      const result = setAccountsSchema.safeParse(invalidData)
      expect(result.success).toBe(false)
    })

    it('rechaza códigos de cuenta duplicados', () => {
      const invalidData = {
        annexId: '123e4567-e89b-12d3-a456-426614174000',
        accounts: [
          { accountCode: '110505', percentage: 50 },
          { accountCode: '110505', percentage: 30 }
        ]
      }

      const result = setAccountsSchema.safeParse(invalidData)
      expect(result.success).toBe(false)
    })
  })

  describe('reportParamsSchema', () => {
    const validBaseParams = {
      annexId: '123e4567-e89b-12d3-a456-426614174000'
    }

    it('valida parámetros mínimos', () => {
      const result = reportParamsSchema.safeParse(validBaseParams)
      expect(result.success).toBe(true)
    })

    it('valida con todos los parámetros opcionales', () => {
      const fullParams = {
        ...validBaseParams,
        startDate: '2024-01-01',
        endDate: '2024-12-31',
        startCode: '110505',
        endCode: '999999',
        thirdPartyId: 'TERCERO123'
      }

      const result = reportParamsSchema.safeParse(fullParams)
      expect(result.success).toBe(true)
    })

    it('rechaza formato de fecha inválido', () => {
      const invalidParams = {
        ...validBaseParams,
        startDate: '01/01/2024'
      }

      const result = reportParamsSchema.safeParse(invalidParams)
      expect(result.success).toBe(false)
    })

    it('rechaza cuando startDate es mayor que endDate', () => {
      const invalidParams = {
        ...validBaseParams,
        startDate: '2024-12-31',
        endDate: '2024-01-01'
      }

      const result = reportParamsSchema.safeParse(invalidParams)
      expect(result.success).toBe(false)
    })

    it('acepta cuando startDate es igual a endDate', () => {
      const validParams = {
        ...validBaseParams,
        startDate: '2024-06-15',
        endDate: '2024-06-15'
      }

      const result = reportParamsSchema.safeParse(validParams)
      expect(result.success).toBe(true)
    })
  })

  describe('isValidAccountCode', () => {
    const validCodes = ['110505', '111005', '130505']

    it('retorna true para código válido', () => {
      expect(isValidAccountCode('110505', validCodes)).toBe(true)
    })

    it('retorna false para código inválido', () => {
      expect(isValidAccountCode('999999', validCodes)).toBe(false)
    })

    it('retorna false para array vacío', () => {
      expect(isValidAccountCode('110505', [])).toBe(false)
    })
  })

  describe('isCodeAvailable', () => {
    const existingCodes = ['A001', 'A002', 'B001']

    it('retorna true para código disponible', () => {
      expect(isCodeAvailable('C001', existingCodes)).toBe(true)
    })

    it('retorna false para código existente', () => {
      expect(isCodeAvailable('A001', existingCodes)).toBe(false)
    })

    it('retorna true para array vacío', () => {
      expect(isCodeAvailable('A001', [])).toBe(true)
    })
  })

  describe('validateTotalPercentage', () => {
    it('retorna válido cuando suma es 100', () => {
      const result = validateTotalPercentage([50, 30, 20])
      expect(result.valid).toBe(true)
      expect(result.total).toBe(100)
    })

    it('retorna válido cuando suma es menor a 100', () => {
      const result = validateTotalPercentage([40, 30])
      expect(result.valid).toBe(true)
      expect(result.total).toBe(70)
    })

    it('retorna inválido cuando suma excede 100', () => {
      const result = validateTotalPercentage([60, 50])
      expect(result.valid).toBe(false)
      expect(result.total).toBe(110)
    })

    it('maneja array vacío', () => {
      const result = validateTotalPercentage([])
      expect(result.valid).toBe(true)
      expect(result.total).toBe(0)
    })

    it('maneja decimales', () => {
      const result = validateTotalPercentage([33.33, 33.33, 33.34])
      expect(result.valid).toBe(true)
      expect(result.total).toBeCloseTo(100, 2)
    })
  })

  describe('formatZodError', () => {
    it('formatea un error simple', () => {
      const schema = z.object({
        name: z.string().min(1)
      })

      const result = schema.safeParse({ name: '' })

      if (!result.success) {
        const formatted = formatZodError(result.error)
        expect(Object.keys(formatted).length).toBeGreaterThan(0)
        expect(typeof formatted[Object.keys(formatted)[0]]).toBe('string')
      } else {
        throw new Error('Expected validation to fail')
      }
    })

    it('formatea múltiples errores', () => {
      const schema = z.object({
        name: z.string().min(1),
        age: z.number().min(0)
      })

      const result = schema.safeParse({ name: '', age: -5 })

      if (!result.success) {
        const formatted = formatZodError(result.error)
        expect(Object.keys(formatted).length).toBeGreaterThan(0)
      } else {
        throw new Error('Expected validation to fail')
      }
    })

    it('formatea errores anidados', () => {
      const schema = z.object({
        user: z.object({
          name: z.string().min(1)
        })
      })

      const result = schema.safeParse({ user: { name: '' } })

      if (!result.success) {
        const formatted = formatZodError(result.error)
        expect(Object.keys(formatted).length).toBeGreaterThan(0)
      } else {
        throw new Error('Expected validation to fail')
      }
    })
  })
})
