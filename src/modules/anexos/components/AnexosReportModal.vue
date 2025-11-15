<template>
  <BaseModal
    :is-open="isOpen"
    :title="`Generar Reporte - ${anexo?.name || ''}`"
    size="md"
    @close="handleClose"
    @update:is-open="(value) => emit('update:isOpen', value)"
  >
    <form @submit.prevent="handleGenerate">
      <!-- Resultado JSON -->
      <div v-if="showJsonResult && jsonData" class="mb-6">
        <div class="bg-green-50 border border-green-200 rounded-lg p-4">
          <div class="flex items-start justify-between mb-3">
            <div>
              <h4 class="text-sm font-semibold text-green-900">Resultado del Reporte</h4>
              <p class="text-xs text-green-700 mt-1">
                {{ jsonData.data?.length || 0 }} registros encontrados
              </p>
            </div>
            <button
              type="button"
              class="text-green-600 hover:text-green-800"
              @click="showJsonResult = false"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div class="max-h-96 overflow-auto bg-white rounded border border-green-200 p-3">
            <pre class="text-xs text-gray-800">{{ JSON.stringify(jsonData, null, 2) }}</pre>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <!-- Tipo de Reporte -->
        <div>
          <label class="label">Tipo de Reporte</label>
          <div class="mt-2 space-y-2">
            <label class="flex items-center space-x-3 cursor-pointer">
              <input
                v-model="formData.type"
                type="radio"
                value="grouped"
                class="w-4 h-4 text-primary-600 focus:ring-primary-500"
              />
              <div>
                <span class="block text-sm font-medium text-gray-900">Agrupado</span>
                <span class="block text-xs text-gray-500">Muestra totales agrupados por cuenta</span>
              </div>
            </label>
            <label class="flex items-center space-x-3 cursor-pointer">
              <input
                v-model="formData.type"
                type="radio"
                value="detailed"
                class="w-4 h-4 text-primary-600 focus:ring-primary-500"
              />
              <div>
                <span class="block text-sm font-medium text-gray-900">Detallado</span>
                <span class="block text-xs text-gray-500">Muestra todas las transacciones individuales</span>
              </div>
            </label>
          </div>
        </div>

        <!-- Rango de Fechas -->
        <div class="grid grid-cols-2 gap-4">
          <BaseInput
            v-model="formData.startDate"
            label="Fecha Inicio"
            type="date"
            :error="errors.startDate"
          />
          <BaseInput
            v-model="formData.endDate"
            label="Fecha Fin"
            type="date"
            :error="errors.endDate"
          />
        </div>

        <!-- Filtros Opcionales (Colapsable) -->
        <div>
          <button
            type="button"
            class="flex items-center justify-between w-full text-left"
            @click="showAdvancedFilters = !showAdvancedFilters"
          >
            <span class="text-sm font-medium text-gray-700">Filtros Avanzados (Opcional)</span>
            <svg
              :class="['w-5 h-5 text-gray-500 transition-transform', { 'rotate-180': showAdvancedFilters }]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <Transition name="slide-fade">
            <div v-if="showAdvancedFilters" class="mt-4 space-y-4 pl-4 border-l-2 border-gray-200">
              <div class="grid grid-cols-2 gap-4">
                <BaseInput
                  v-model="formData.startCode"
                  label="Código Inicial"
                  placeholder="110505"
                  hint="Código de cuenta desde donde filtrar"
                />
                <BaseInput
                  v-model="formData.endCode"
                  label="Código Final"
                  placeholder="999999"
                  hint="Código de cuenta hasta donde filtrar"
                />
              </div>

              <BaseInput
                v-model="formData.thirdPartyId"
                label="ID Tercero"
                placeholder="UUID del tercero"
                hint="Filtrar por tercero específico"
              />
            </div>
          </Transition>
        </div>

        <!-- Formato de Descarga -->
        <div>
          <label class="label">Formato</label>
          <div class="mt-2 grid grid-cols-3 gap-3">
            <button
              v-for="format in formats"
              :key="format.value"
              type="button"
              :class="[
                'flex flex-col items-center justify-center p-4 border-2 rounded-lg transition-all',
                formData.format === format.value
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-300 hover:border-gray-400'
              ]"
              @click="formData.format = format.value"
            >
              <span class="text-2xl mb-1">{{ format.icon }}</span>
              <span class="text-xs font-medium">{{ format.label }}</span>
            </button>
          </div>
        </div>
      </div>
    </form>

    <template #footer>
      <div class="flex gap-3 justify-end">
        <BaseButton
          variant="secondary"
          @click="handleClose"
          :disabled="loading"
        >
          Cancelar
        </BaseButton>
        <BaseButton
          variant="primary"
          :loading="loading"
          @click="handleGenerate"
        >
          Generar Reporte
        </BaseButton>
      </div>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useToast } from 'vue-toastification'
import { anexosApiService } from '../services/anexos-api.service'
import { APP_CONFIG } from '@/config/app.config'
import { reportParamsSchema, formatZodError } from '../utils/validators'
import { downloadFile, generateReportFileName } from '../utils/formatters'
import BaseModal from '@/shared/components/BaseModal.vue'
import BaseInput from '@/shared/components/BaseInput.vue'
import BaseButton from '@/shared/components/BaseButton.vue'
import type { Anexo, ReportType, ReportFormat } from '../types/anexos.types'
import { z } from 'zod'

interface Props {
  isOpen: boolean
  anexo?: Anexo
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:isOpen': [value: boolean]
}>()

const toast = useToast()

const loading = ref(false)
const showAdvancedFilters = ref(false)
const showJsonResult = ref(false)
const jsonData = ref<any>(null)
const errors = ref<Record<string, string>>({})

const formData = ref<{
  type: ReportType
  format: ReportFormat
  startDate: string
  endDate: string
  startCode: string
  endCode: string
  thirdPartyId: string
}>({
  type: 'grouped',
  format: 'pdf',
  startDate: '',
  endDate: '',
  startCode: '',
  endCode: '',
  thirdPartyId: ''
})

const formats = [
  { value: 'json' as const, label: 'Vista', icon: '👁️' },
  { value: 'excel' as const, label: 'Excel', icon: '📊' },
  { value: 'pdf' as const, label: 'PDF', icon: '📄' }
]

function resetForm() {
  formData.value = {
    type: 'grouped',
    format: 'pdf',
    startDate: '',
    endDate: '',
    startCode: '',
    endCode: '',
    thirdPartyId: ''
  }
  errors.value = {}
  showAdvancedFilters.value = false
  showJsonResult.value = false
  jsonData.value = null
}

async function handleGenerate() {
  if (!props.anexo) return

  errors.value = {}
  loading.value = true

  try {
    // Preparar parámetros
    const params = {
      companyId: APP_CONFIG.companyId,
      fiscalYear: APP_CONFIG.fiscalYear,
      annexId: props.anexo.id,
      startDate: formData.value.startDate || undefined,
      endDate: formData.value.endDate || undefined,
      startCode: formData.value.startCode || undefined,
      endCode: formData.value.endCode || undefined,
      thirdPartyId: formData.value.thirdPartyId || undefined
    }

    // Validar parámetros
    reportParamsSchema.parse(params)

    // Generar reporte según formato
    if (formData.value.format === 'json') {
      // Vista previa en JSON
      const data = await anexosApiService.getReport(formData.value.type, params)
      jsonData.value = data
      showJsonResult.value = true
      toast.success('Reporte generado exitosamente')
    } else if (formData.value.format === 'excel') {
      // Descargar Excel
      const blob = await anexosApiService.downloadExcel(formData.value.type, params)
      const fileName = generateReportFileName(props.anexo.name, formData.value.type, 'excel')
      downloadFile(blob, fileName)
      toast.success('Reporte Excel descargado exitosamente')
      handleClose()
    } else if (formData.value.format === 'pdf') {
      // Descargar PDF
      const blob = await anexosApiService.downloadPDF(formData.value.type, params)
      const fileName = generateReportFileName(props.anexo.name, formData.value.type, 'pdf')
      downloadFile(blob, fileName)
      toast.success('Reporte PDF descargado exitosamente')
      handleClose()
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      errors.value = formatZodError(error)
    } else {
      toast.error((error as Error).message)
    }
  } finally {
    loading.value = false
  }
}

function handleClose() {
  resetForm()
  emit('update:isOpen', false)
}

// Reset form cuando se abre el modal
watch(() => props.isOpen, (isOpen) => {
  if (isOpen) {
    resetForm()
  }
})
</script>

<style scoped>
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.2s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}
</style>
