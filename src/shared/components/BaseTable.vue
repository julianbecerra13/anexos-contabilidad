<template>
  <div class="w-full">
    <div class="overflow-x-auto rounded-lg border border-gray-200">
      <table class="min-w-full divide-y divide-gray-200">
        <!-- Header -->
        <thead class="bg-gray-50">
          <tr>
            <th
              v-for="column in columns"
              :key="column.key"
              scope="col"
              :class="getHeaderClasses(column)"
            >
              {{ column.label }}
            </th>
          </tr>
        </thead>

        <!-- Body -->
        <tbody class="bg-white divide-y divide-gray-200">
          <!-- Loading State -->
          <tr v-if="loading">
            <td :colspan="columns.length" class="px-6 py-12 text-center">
              <div class="flex flex-col items-center justify-center space-y-2">
                <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                <p class="text-sm text-gray-500">Cargando...</p>
              </div>
            </td>
          </tr>

          <!-- Empty State -->
          <tr v-else-if="!data || data.length === 0">
            <td :colspan="columns.length" class="px-6 py-12 text-center">
              <div class="flex flex-col items-center justify-center space-y-2">
                <svg class="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <p class="text-sm text-gray-500">{{ emptyMessage }}</p>
              </div>
            </td>
          </tr>

          <!-- Data Rows -->
          <tr
            v-else
            v-for="(row, index) in data"
            :key="getRowKey(row, index)"
            class="hover:bg-gray-50 transition-colors"
          >
            <td
              v-for="column in columns"
              :key="column.key"
              :class="getCellClasses(column)"
            >
              <slot
                :name="`cell-${column.key}`"
                :row="row"
                :column="column"
                :index="index"
              >
                {{ getCellValue(row, column.key) }}
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Column {
  key: string
  label: string
  align?: 'left' | 'center' | 'right'
  width?: string
}

interface Props {
  columns: Column[]
  data: any[]
  loading?: boolean
  emptyMessage?: string
  rowKey?: string
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  emptyMessage: 'No hay datos para mostrar',
  rowKey: 'id'
})

function getHeaderClasses(column: Column): string {
  const base = 'px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider'
  const align = column.align === 'right' ? 'text-right' : column.align === 'center' ? 'text-center' : 'text-left'
  const width = column.width || ''

  return `${base} ${align} ${width}`.trim()
}

function getCellClasses(column: Column): string {
  const base = 'px-6 py-4 whitespace-nowrap text-sm'
  const align = column.align === 'right' ? 'text-right' : column.align === 'center' ? 'text-center' : 'text-left'

  return `${base} ${align}`.trim()
}

function getCellValue(row: any, key: string): any {
  return key.split('.').reduce((obj, k) => obj?.[k], row) ?? '-'
}

function getRowKey(row: any, index: number): string | number {
  return row[props.rowKey] ?? index
}
</script>
