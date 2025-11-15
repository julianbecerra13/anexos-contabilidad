/**
 * Funciones de formateo y utilidades
 */

import { saveAs } from 'file-saver'

/**
 * Formatea una fecha ISO a formato legible
 */
export function formatDate(dateString: string): string {
  if (!dateString) return ''

  const date = new Date(dateString)
  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(date)
}

/**
 * Formatea una fecha y hora ISO a formato legible
 */
export function formatDateTime(dateString: string): string {
  if (!dateString) return ''

  const date = new Date(dateString)
  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}

/**
 * Formatea un número como porcentaje
 */
export function formatPercentage(value: number): string {
  return `${value.toFixed(2)}%`
}

/**
 * Formatea un número como moneda colombiana
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(value)
}

/**
 * Descarga un archivo Blob con el nombre especificado
 */
export function downloadFile(blob: Blob, fileName: string): void {
  saveAs(blob, fileName)
}

/**
 * Genera un nombre de archivo para reportes
 */
export function generateReportFileName(
  anexoName: string,
  reportType: 'grouped' | 'detailed',
  format: 'excel' | 'pdf'
): string {
  const date = new Date().toISOString().split('T')[0]
  const extension = format === 'excel' ? 'xlsx' : 'pdf'
  const sanitizedName = anexoName.replace(/[^a-zA-Z0-9]/g, '_')

  return `reporte_${reportType}_${sanitizedName}_${date}.${extension}`
}

/**
 * Trunca un texto si excede la longitud máxima
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

/**
 * Convierte un string a formato título (primera letra mayúscula)
 */
export function toTitleCase(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

/**
 * Debounce para optimizar búsquedas
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null
      func(...args)
    }

    if (timeout !== null) {
      clearTimeout(timeout)
    }
    timeout = setTimeout(later, wait)
  }
}

/**
 * Obtiene las iniciales de un nombre
 */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .substring(0, 2)
}
