<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Anexos de Impuestos y Retenciones</h1>
        <p class="mt-2 text-sm text-gray-600">
          Gestiona los anexos de cuentas contables para reportes de impuestos y retenciones
        </p>
      </div>

      <!-- Toolbar -->
      <div class="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div class="w-full sm:w-96">
          <BaseSearchBar
            v-model="searchQuery"
            placeholder="Buscar por código o nombre..."
            @search="handleSearch"
            @clear="handleClearSearch"
          />
        </div>

        <BaseButton
          variant="primary"
          icon="➕"
          @click="openCreateModal"
        >
          Nuevo Anexo
        </BaseButton>
      </div>

      <!-- Table Card -->
      <div class="card">
        <AnexosTable
          :anexos="anexos"
          :loading="loading"
          @edit="openEditModal"
          @delete="openDeleteConfirm"
          @report="openReportModal"
        />

        <!-- Pagination -->
        <BasePagination
          v-if="totalItems > 0"
          :current-page="currentPage"
          :total-pages="totalPages"
          :total="totalItems"
          :page-size="pageSize"
          @prev="prevPage"
          @next="nextPage"
          @goto="goToPage"
        />
      </div>

      <!-- Modal Create/Edit -->
      <AnexosModal
        v-model:is-open="modalState.isOpen"
        :mode="modalState.mode"
        :anexo="modalState.anexo"
        @saved="handleSaved"
      />

      <!-- Modal Delete Confirm -->
      <AnexosDeleteConfirm
        v-model:is-open="deleteConfirmState.isOpen"
        :anexo="deleteConfirmState.anexo"
        @confirmed="handleDeleteConfirmed"
      />

      <!-- Modal Report -->
      <AnexosReportModal
        v-model:is-open="reportModalState.isOpen"
        :anexo="reportModalState.anexo"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useAnexos } from '../composables/useAnexos'
import { debounce } from '../utils/formatters'
import BaseSearchBar from '@/shared/components/BaseSearchBar.vue'
import BaseButton from '@/shared/components/BaseButton.vue'
import BasePagination from '@/shared/components/BasePagination.vue'
import AnexosTable from '../components/AnexosTable.vue'
import AnexosModal from '../components/AnexosModal.vue'
import AnexosDeleteConfirm from '../components/AnexosDeleteConfirm.vue'
import AnexosReportModal from '../components/AnexosReportModal.vue'
import type { Anexo, AnexoWithAccounts } from '../types/anexos.types'

const {
  anexos,
  loading,
  currentPage,
  pageSize,
  totalItems,
  totalPages,
  searchQuery,
  fetchAnexos,
  search,
  goToPage,
  nextPage,
  prevPage,
  clearSearch
} = useAnexos()

// Modal states
const modalState = ref<{
  isOpen: boolean
  mode: 'create' | 'edit'
  anexo?: AnexoWithAccounts
}>({
  isOpen: false,
  mode: 'create'
})

const deleteConfirmState = ref<{
  isOpen: boolean
  anexo?: Anexo
}>({
  isOpen: false
})

const reportModalState = ref<{
  isOpen: boolean
  anexo?: Anexo
}>({
  isOpen: false
})

// Handlers
function openCreateModal() {
  modalState.value = {
    isOpen: true,
    mode: 'create'
  }
}

function openEditModal(anexo: any) {
  // Mapear las cuentas si existen en annexAccounts
  const accounts = (anexo.annexAccounts || []).map((acc: any) => ({
    accountCode: acc.account.code,
    accountName: acc.account.name,
    nature: acc.account.nature,
    percentage: parseFloat(acc.percentage)
  }))

  modalState.value = {
    isOpen: true,
    mode: 'edit',
    anexo: {
      ...anexo,
      accounts,
      totalAccounts: accounts.length
    }
  }
}

function openDeleteConfirm(anexo: Anexo) {
  deleteConfirmState.value = {
    isOpen: true,
    anexo
  }
}

function openReportModal(anexo: Anexo) {
  reportModalState.value = {
    isOpen: true,
    anexo
  }
}

function handleSaved() {
  modalState.value.isOpen = false
  fetchAnexos()
}

function handleDeleteConfirmed() {
  deleteConfirmState.value.isOpen = false
  fetchAnexos()
}

// Search con debounce
const debouncedSearch = debounce((query: string) => {
  search(query)
}, 300)

function handleSearch(query: string) {
  debouncedSearch(query)
}

function handleClearSearch() {
  clearSearch()
}

// Cargar anexos al montar
onMounted(() => {
  fetchAnexos()
})
</script>
