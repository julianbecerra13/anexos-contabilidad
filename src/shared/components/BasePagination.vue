<template>
  <div class="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200 sm:px-6">
    <!-- Información de paginación -->
    <div class="flex-1 flex justify-between sm:hidden">
      <BaseButton
        variant="secondary"
        size="sm"
        :disabled="!hasPrev"
        @click="emit('prev')"
      >
        Anterior
      </BaseButton>
      <BaseButton
        variant="secondary"
        size="sm"
        :disabled="!hasNext"
        @click="emit('next')"
      >
        Siguiente
      </BaseButton>
    </div>

    <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
      <div>
        <p class="text-sm text-gray-700">
          Mostrando
          <span class="font-medium">{{ from }}</span>
          a
          <span class="font-medium">{{ to }}</span>
          de
          <span class="font-medium">{{ total }}</span>
          resultados
        </p>
      </div>

      <div>
        <nav class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
          <!-- Botón Anterior -->
          <button
            type="button"
            :disabled="!hasPrev"
            class="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            @click="emit('prev')"
          >
            <span class="sr-only">Anterior</span>
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clip-rule="evenodd" />
            </svg>
          </button>

          <!-- Números de página -->
          <button
            v-for="page in visiblePages"
            :key="page"
            type="button"
            :class="getPageButtonClasses(page)"
            @click="emit('goto', page)"
          >
            {{ page }}
          </button>

          <!-- Botón Siguiente -->
          <button
            type="button"
            :disabled="!hasNext"
            class="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            @click="emit('next')"
          >
            <span class="sr-only">Siguiente</span>
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
            </svg>
          </button>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from './BaseButton.vue'

interface Props {
  currentPage: number
  totalPages: number
  total: number
  pageSize: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  prev: []
  next: []
  goto: [page: number]
}>()

const hasPrev = computed(() => props.currentPage > 1)
const hasNext = computed(() => props.currentPage < props.totalPages)

const from = computed(() => {
  if (props.total === 0) return 0
  return (props.currentPage - 1) * props.pageSize + 1
})

const to = computed(() => {
  const calculated = props.currentPage * props.pageSize
  return calculated > props.total ? props.total : calculated
})

const visiblePages = computed(() => {
  const pages: number[] = []
  const maxVisible = 7
  const halfVisible = Math.floor(maxVisible / 2)

  let start = Math.max(1, props.currentPage - halfVisible)
  let end = Math.min(props.totalPages, start + maxVisible - 1)

  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1)
  }

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  return pages
})

function getPageButtonClasses(page: number): string {
  const base = 'relative inline-flex items-center px-4 py-2 border text-sm font-medium'

  if (page === props.currentPage) {
    return `${base} z-10 bg-primary-50 border-primary-500 text-primary-600`
  }

  return `${base} bg-white border-gray-300 text-gray-500 hover:bg-gray-50`
}
</script>
