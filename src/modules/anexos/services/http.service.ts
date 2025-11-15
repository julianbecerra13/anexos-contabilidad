/**
 * Servicio HTTP base con Axios
 */

import axios, { type AxiosInstance, type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { APP_CONFIG, APP_MESSAGES } from '@/config/app.config'

class HttpService {
  private axiosInstance: AxiosInstance

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: APP_CONFIG.baseUrl,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json'
      }
    })

    this.setupInterceptors()
  }

  private setupInterceptors(): void {
    // Request interceptor
    this.axiosInstance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        // Agregar parámetros globales a todas las peticiones
        if (!config.params) {
          config.params = {}
        }

        // Agregar companyId si no está presente
        if (!config.params.companyId) {
          config.params.companyId = APP_CONFIG.companyId
        }

        // Agregar fiscalYear si la URL lo requiere
        if (this.requiresFiscalYear(config.url || '')) {
          if (!config.params.fiscalYear) {
            config.params.fiscalYear = APP_CONFIG.fiscalYear
          }
        }

        return config
      },
      (error) => {
        return Promise.reject(error)
      }
    )

    // Response interceptor
    this.axiosInstance.interceptors.response.use(
      (response) => {
        return response
      },
      (error: AxiosError) => {
        return Promise.reject(this.handleError(error))
      }
    )
  }

  private requiresFiscalYear(url: string): boolean {
    const fiscalYearEndpoints = [
      '/accounts',
      '/annexes/accounts',
      '/reports'
    ]
    return fiscalYearEndpoints.some(endpoint => url.includes(endpoint))
  }

  private handleError(error: AxiosError): Error {
    if (error.response) {
      // Error de respuesta del servidor
      const status = error.response.status
      const data = error.response.data as any

      switch (status) {
        case 400:
          return new Error(data?.message || APP_MESSAGES.ERROR.VALIDATION)
        case 404:
          return new Error(APP_MESSAGES.ERROR.NOT_FOUND)
        case 500:
          return new Error(data?.message || APP_MESSAGES.ERROR.GENERIC)
        default:
          return new Error(data?.message || APP_MESSAGES.ERROR.GENERIC)
      }
    } else if (error.request) {
      // Error de red
      return new Error(APP_MESSAGES.ERROR.NETWORK)
    } else {
      // Otro tipo de error
      return new Error(error.message || APP_MESSAGES.ERROR.GENERIC)
    }
  }

  public get<T = any>(url: string, params?: any): Promise<T> {
    return this.axiosInstance.get(url, { params }).then(response => {
      // La API devuelve { status, message, response: {...} }
      // Extraemos el campo 'response' si existe
      if (response.data && typeof response.data === 'object' && 'response' in response.data) {
        return response.data.response
      }
      return response.data
    })
  }

  public post<T = any>(url: string, data?: any, params?: any): Promise<T> {
    return this.axiosInstance.post(url, data, { params }).then(response => {
      // La API devuelve { status, message, response: {...} }
      // Extraemos el campo 'response' si existe
      if (response.data && typeof response.data === 'object' && 'response' in response.data) {
        return response.data.response
      }
      return response.data
    })
  }

  public put<T = any>(url: string, data?: any, params?: any): Promise<T> {
    return this.axiosInstance.put(url, data, { params }).then(response => {
      // La API devuelve { status, message, response: {...} }
      // Extraemos el campo 'response' si existe
      if (response.data && typeof response.data === 'object' && 'response' in response.data) {
        return response.data.response
      }
      return response.data
    })
  }

  public delete<T = any>(url: string, params?: any): Promise<T> {
    return this.axiosInstance.delete(url, { params }).then(response => {
      // La API devuelve { status, message, response: {...} }
      // Extraemos el campo 'response' si existe
      if (response.data && typeof response.data === 'object' && 'response' in response.data) {
        return response.data.response
      }
      return response.data
    })
  }

  public downloadFile(url: string, params?: any): Promise<Blob> {
    return this.axiosInstance.get(url, {
      params,
      responseType: 'blob'
    }).then(response => response.data)
  }
}

// Exportar instancia única (Singleton)
export const httpService = new HttpService()
