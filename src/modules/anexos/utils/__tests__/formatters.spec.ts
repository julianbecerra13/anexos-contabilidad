/**
 * Tests para formatters.ts
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  formatDate,
  formatDateTime,
  formatPercentage,
  formatCurrency,
  generateReportFileName,
  truncate,
  toTitleCase,
  debounce,
  getInitials
} from '../formatters'

describe('formatters', () => {
  describe('formatDate', () => {
    it('formatea fecha ISO correctamente', () => {
      const result = formatDate('2024-06-15T10:30:00Z')
      expect(result).toMatch(/\d{2}\/\d{2}\/\d{4}/)
    })

    it('retorna string vacío para fecha vacía', () => {
      expect(formatDate('')).toBe('')
    })

    it('maneja diferentes formatos de fecha', () => {
      const result = formatDate('2024-12-31')
      expect(result).toBeTruthy()
    })
  })

  describe('formatDateTime', () => {
    it('formatea fecha y hora correctamente', () => {
      const result = formatDateTime('2024-06-15T10:30:00Z')
      expect(result).toMatch(/\d{2}\/\d{2}\/\d{4}/)
    })

    it('retorna string vacío para fecha vacía', () => {
      expect(formatDateTime('')).toBe('')
    })
  })

  describe('formatPercentage', () => {
    it('formatea enteros', () => {
      expect(formatPercentage(50)).toBe('50.00%')
    })

    it('formatea decimales', () => {
      expect(formatPercentage(33.33)).toBe('33.33%')
    })

    it('formatea cero', () => {
      expect(formatPercentage(0)).toBe('0.00%')
    })

    it('formatea 100', () => {
      expect(formatPercentage(100)).toBe('100.00%')
    })

    it('redondea a dos decimales', () => {
      expect(formatPercentage(33.333333)).toBe('33.33%')
    })
  })

  describe('formatCurrency', () => {
    it('formatea moneda colombiana', () => {
      const result = formatCurrency(1000000)
      expect(result).toContain('$')
      expect(result).toContain('1.000.000')
    })

    it('formatea cero', () => {
      const result = formatCurrency(0)
      expect(result).toContain('$')
      expect(result).toContain('0')
    })

    it('formatea valores negativos', () => {
      const result = formatCurrency(-5000)
      expect(result).toContain('-')
      expect(result).toContain('$')
    })

    it('redondea valores decimales', () => {
      const result = formatCurrency(1234.56)
      expect(result).toBeTruthy()
      expect(result).toContain('$')
    })
  })

  describe('generateReportFileName', () => {
    beforeEach(() => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2024-06-15T12:00:00Z'))
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('genera nombre para reporte agrupado en Excel', () => {
      const fileName = generateReportFileName('IVA GENERADO', 'grouped', 'excel')
      expect(fileName).toBe('reporte_grouped_IVA_GENERADO_2024-06-15.xlsx')
    })

    it('genera nombre para reporte detallado en PDF', () => {
      const fileName = generateReportFileName('IVA GENERADO', 'detailed', 'pdf')
      expect(fileName).toBe('reporte_detailed_IVA_GENERADO_2024-06-15.pdf')
    })

    it('sanitiza caracteres especiales del nombre', () => {
      const fileName = generateReportFileName('IVA/GENERADO*2024', 'grouped', 'excel')
      expect(fileName).toBe('reporte_grouped_IVA_GENERADO_2024_2024-06-15.xlsx')
    })

    it('sanitiza espacios', () => {
      const fileName = generateReportFileName('IVA GENERADO 2024', 'grouped', 'excel')
      expect(fileName).toBe('reporte_grouped_IVA_GENERADO_2024_2024-06-15.xlsx')
    })
  })

  describe('truncate', () => {
    it('no trunca texto corto', () => {
      expect(truncate('Hola', 10)).toBe('Hola')
    })

    it('trunca texto largo', () => {
      expect(truncate('Este es un texto muy largo', 10)).toBe('Este es un...')
    })

    it('trunca exactamente en el límite', () => {
      expect(truncate('Exactamente', 11)).toBe('Exactamente')
    })

    it('maneja longitud exacta', () => {
      expect(truncate('Test', 4)).toBe('Test')
    })

    it('maneja string vacío', () => {
      expect(truncate('', 5)).toBe('')
    })
  })

  describe('toTitleCase', () => {
    it('capitaliza primera letra', () => {
      expect(toTitleCase('hello')).toBe('Hello')
    })

    it('convierte resto a minúsculas', () => {
      expect(toTitleCase('HELLO')).toBe('Hello')
    })

    it('maneja string vacío', () => {
      expect(toTitleCase('')).toBe('')
    })

    it('maneja una sola letra', () => {
      expect(toTitleCase('a')).toBe('A')
    })

    it('maneja mixto', () => {
      expect(toTitleCase('hElLo')).toBe('Hello')
    })
  })

  describe('debounce', () => {
    beforeEach(() => {
      vi.useFakeTimers()
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('ejecuta función después del delay', () => {
      const fn = vi.fn()
      const debouncedFn = debounce(fn, 300)

      debouncedFn()
      expect(fn).not.toHaveBeenCalled()

      vi.advanceTimersByTime(300)
      expect(fn).toHaveBeenCalledOnce()
    })

    it('cancela llamadas anteriores', () => {
      const fn = vi.fn()
      const debouncedFn = debounce(fn, 300)

      debouncedFn()
      vi.advanceTimersByTime(100)
      debouncedFn()
      vi.advanceTimersByTime(100)
      debouncedFn()
      vi.advanceTimersByTime(300)

      expect(fn).toHaveBeenCalledOnce()
    })

    it('pasa argumentos correctamente', () => {
      const fn = vi.fn()
      const debouncedFn = debounce(fn, 300)

      debouncedFn('arg1', 'arg2')
      vi.advanceTimersByTime(300)

      expect(fn).toHaveBeenCalledWith('arg1', 'arg2')
    })

    it('permite múltiples ejecuciones con suficiente espacio', () => {
      const fn = vi.fn()
      const debouncedFn = debounce(fn, 300)

      debouncedFn()
      vi.advanceTimersByTime(300)
      debouncedFn()
      vi.advanceTimersByTime(300)

      expect(fn).toHaveBeenCalledTimes(2)
    })
  })

  describe('getInitials', () => {
    it('obtiene iniciales de nombre completo', () => {
      expect(getInitials('Juan Pérez')).toBe('JP')
    })

    it('obtiene iniciales de un solo nombre', () => {
      // Un solo nombre toma la primera letra
      expect(getInitials('Juan')).toBe('J')
    })

    it('limita a 2 caracteres', () => {
      expect(getInitials('Juan Carlos Pérez García')).toBe('JC')
    })

    it('convierte a mayúsculas', () => {
      expect(getInitials('juan pérez')).toBe('JP')
    })

    it('maneja nombres con espacios múltiples', () => {
      expect(getInitials('Juan  Carlos')).toBe('JC')
    })
  })
})
