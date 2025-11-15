<template>
  <BaseTable
    :columns="columns"
    :data="anexos"
    :loading="loading"
    empty-message="No se encontraron anexos"
  >
    <!-- Columna Código -->
    <template #cell-code="{ row }">
      <span class="font-mono font-medium text-gray-900">
        {{ row.code }}
      </span>
    </template>

    <!-- Columna Nombre -->
    <template #cell-name="{ row }">
      <span class="text-gray-900">
        {{ row.name }}
      </span>
    </template>

    <!-- Columna Total Cuentas -->
    <template #cell-totalAccounts="{ row }">
      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
        {{ (row.annexAccounts?.length || row.totalAccounts || 0) }} {{ (row.annexAccounts?.length || row.totalAccounts) === 1 ? 'cuenta' : 'cuentas' }}
      </span>
    </template>

    <!-- Columna Acciones -->
    <template #cell-actions="{ row }">
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="text-primary-600 hover:text-primary-900 transition-colors"
          title="Editar"
          @click="emit('edit', row)"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>

        <button
          type="button"
          class="text-red-600 hover:text-red-900 transition-colors"
          title="Eliminar"
          @click="emit('delete', row)"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>

        <button
          type="button"
          class="text-green-600 hover:text-green-900 transition-colors"
          title="Generar Reporte"
          @click="emit('report', row)"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </button>
      </div>
    </template>
  </BaseTable>
</template>

<script setup lang="ts">
import BaseTable from '@/shared/components/BaseTable.vue'
import type { Anexo } from '../types/anexos.types'

interface Props {
  anexos: Anexo[]
  loading?: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  edit: [anexo: Anexo]
  delete: [anexo: Anexo]
  report: [anexo: Anexo]
}>()

const columns = [
  { key: 'code', label: 'Código', align: 'left' as const },
  { key: 'name', label: 'Nombre', align: 'left' as const },
  { key: 'totalAccounts', label: 'Total Cuentas', align: 'center' as const },
  { key: 'actions', label: 'Acciones', align: 'center' as const, width: 'w-32' }
]
</script>
