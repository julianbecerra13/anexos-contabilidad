/**
 * Composable para la gestión de Anexos
 */

import { ref, computed } from 'vue'
import { useToast } from 'vue-toastification'
import { anexosApiService } from '../services/anexos-api.service'
import { APP_CONFIG, APP_MESSAGES, APP_CONSTANTS } from '@/config/app.config'
import type {
  Anexo,
  AnexoCreate,
  AnexoEdit,
  AnexoWithAccounts,
  AccountLineWithDetails
} from '../types/anexos.types'

export function useAnexos() {
  const toast = useToast()

  // Estado
  const anexos = ref<Anexo[]>([])
  const currentAnexo = ref<AnexoWithAccounts | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Paginación
  const currentPage = ref(1)
  const pageSize = ref(APP_CONSTANTS.DEFAULT_PAGE_SIZE)
  const totalItems = ref(0)
  const searchQuery = ref('')

  // Computed
  const totalPages = computed(() => Math.ceil(totalItems.value / pageSize.value))
  const hasNextPage = computed(() => currentPage.value < totalPages.value)
  const hasPrevPage = computed(() => currentPage.value > 1)

  /**
   * Cargar lista de anexos
   */
  async function fetchAnexos() {
    loading.value = true
    error.value = null

    try {
      const response = await anexosApiService.list({
        companyId: APP_CONFIG.companyId,
        page: currentPage.value,
        amount: pageSize.value,
        search: searchQuery.value || undefined
      })

      anexos.value = response.data
      totalItems.value = response.total
    } catch (err) {
      error.value = (err as Error).message
      toast.error(error.value)
    } finally {
      loading.value = false
    }
  }

  /**
   * Crear un nuevo anexo
   */
  async function createAnexo(data: AnexoCreate): Promise<Anexo | null> {
    loading.value = true
    error.value = null

    try {
      const newAnexo = await anexosApiService.create(data)
      toast.success(APP_MESSAGES.SUCCESS.CREATE)

      // Recargar la lista
      await fetchAnexos()

      return newAnexo
    } catch (err) {
      error.value = (err as Error).message
      toast.error(error.value)
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * Obtener un anexo por ID
   */
  async function getAnexoById(id: string): Promise<AnexoWithAccounts | null> {
    loading.value = true
    error.value = null

    try {
      const anexo = await anexosApiService.getById(id)

      currentAnexo.value = {
        ...anexo,
        accounts: [],
        totalAccounts: 0
      }

      return currentAnexo.value
    } catch (err) {
      error.value = (err as Error).message
      toast.error(error.value)
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * Actualizar un anexo existente
   */
  async function updateAnexo(id: string, data: AnexoEdit): Promise<boolean> {
    loading.value = true
    error.value = null

    try {
      await anexosApiService.update(id, data)
      toast.success(APP_MESSAGES.SUCCESS.UPDATE)

      // Recargar la lista
      await fetchAnexos()

      return true
    } catch (err) {
      error.value = (err as Error).message
      toast.error(error.value)
      return false
    } finally {
      loading.value = false
    }
  }

  /**
   * Eliminar un anexo
   */
  async function deleteAnexo(id: string): Promise<boolean> {
    loading.value = true
    error.value = null

    try {
      await anexosApiService.delete(id)
      toast.success(APP_MESSAGES.SUCCESS.DELETE)

      // Recargar la lista
      await fetchAnexos()

      return true
    } catch (err) {
      error.value = (err as Error).message
      toast.error(error.value)
      return false
    } finally {
      loading.value = false
    }
  }

  /**
   * Buscar anexos
   */
  function search(query: string) {
    searchQuery.value = query
    currentPage.value = 1 // Reset a la primera página
    fetchAnexos()
  }

  /**
   * Ir a una página específica
   */
  function goToPage(page: number) {
    if (page >= 1 && page <= totalPages.value) {
      currentPage.value = page
      fetchAnexos()
    }
  }

  /**
   * Página siguiente
   */
  function nextPage() {
    if (hasNextPage.value) {
      goToPage(currentPage.value + 1)
    }
  }

  /**
   * Página anterior
   */
  function prevPage() {
    if (hasPrevPage.value) {
      goToPage(currentPage.value - 1)
    }
  }

  /**
   * Limpiar búsqueda
   */
  function clearSearch() {
    searchQuery.value = ''
    currentPage.value = 1
    fetchAnexos()
  }

  return {
    // Estado
    anexos,
    currentAnexo,
    loading,
    error,

    // Paginación
    currentPage,
    pageSize,
    totalItems,
    totalPages,
    hasNextPage,
    hasPrevPage,
    searchQuery,

    // Métodos
    fetchAnexos,
    createAnexo,
    getAnexoById,
    updateAnexo,
    deleteAnexo,
    search,
    goToPage,
    nextPage,
    prevPage,
    clearSearch
  }
}
