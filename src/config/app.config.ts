/**
 * Configuración global de la aplicación
 */

import type { AppConfig } from '@/modules/anexos/types/anexos.types'

export const APP_CONFIG: AppConfig = {
  // Parámetros proporcionados en la prueba técnica
  companyId: '62b4f96b-c625-4cbb-b1cd-c0132d1fec5e',
  fiscalYear: 2025,

  // URL base de la API
  // En desarrollo usa proxy de Vite (ver vite.config.ts)
  // En producción configurar VITE_API_BASE_URL=http://pruebatecnica.zoenube.com
  baseUrl: import.meta.env.VITE_API_BASE_URL || ''
}

// Constantes de la aplicación
export const APP_CONSTANTS = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
  DEBOUNCE_DELAY: 300,

  // Cuentas de prueba proporcionadas
  TEST_ACCOUNTS: [
    '110505', '111005', '130505', '139905', '143505', '154005',
    '159205', '220501', '236505', '237005', '240801', '250505',
    '269505', '310505', '413505', '424005', '510501', '512005',
    '513505', '517005', '519505', '519510', '519515', '529520',
    '530505', '539925', '613505'
  ],

  // Configuración de reportes
  REPORT_TYPES: {
    GROUPED: 'grouped' as const,
    DETAILED: 'detailed' as const
  },

  REPORT_FORMATS: {
    JSON: 'json' as const,
    EXCEL: 'excel' as const,
    PDF: 'pdf' as const
  }
}

// Mensajes de la aplicación
export const APP_MESSAGES = {
  SUCCESS: {
    CREATE: 'Anexo creado exitosamente',
    UPDATE: 'Anexo actualizado exitosamente',
    DELETE: 'Anexo eliminado exitosamente',
    ACCOUNTS_SET: 'Cuentas asignadas exitosamente'
  },
  ERROR: {
    GENERIC: 'Ocurrió un error inesperado',
    NETWORK: 'Error de conexión. Por favor, verifica tu conexión a internet',
    NOT_FOUND: 'Recurso no encontrado',
    VALIDATION: 'Por favor, verifica los datos ingresados'
  },
  CONFIRM: {
    DELETE: '¿Estás seguro de eliminar este anexo?',
    DELETE_ACCOUNT: '¿Estás seguro de eliminar esta cuenta del anexo?'
  }
}
