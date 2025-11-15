<template>
  <BaseModal
    :is-open="isOpen"
    title="Confirmar Eliminación"
    size="sm"
    @close="handleClose"
    @update:is-open="(value) => emit('update:isOpen', value)"
  >
    <div class="space-y-4">
      <div class="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full">
        <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>

      <div class="text-center">
        <h3 class="text-lg font-medium text-gray-900 mb-2">
          ¿Estás seguro?
        </h3>
        <p class="text-sm text-gray-500 mb-4">
          Esta acción eliminará permanentemente el anexo:
        </p>
        <div v-if="anexo" class="bg-gray-50 rounded-lg p-3 mb-4">
          <p class="font-mono font-semibold text-gray-900">{{ anexo.code }}</p>
          <p class="text-sm text-gray-600">{{ anexo.name }}</p>
        </div>
        <p class="text-sm text-red-600 font-medium">
          Esta acción no se puede deshacer.
        </p>
      </div>
    </div>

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
          variant="danger"
          :loading="loading"
          @click="handleConfirm"
        >
          Sí, Eliminar
        </BaseButton>
      </div>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAnexos } from '../composables/useAnexos'
import BaseModal from '@/shared/components/BaseModal.vue'
import BaseButton from '@/shared/components/BaseButton.vue'
import type { Anexo } from '../types/anexos.types'

interface Props {
  isOpen: boolean
  anexo?: Anexo
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:isOpen': [value: boolean]
  confirmed: []
}>()

const { deleteAnexo } = useAnexos()
const loading = ref(false)

async function handleConfirm() {
  if (!props.anexo) return

  loading.value = true

  try {
    const success = await deleteAnexo(props.anexo.id)
    if (success) {
      emit('confirmed')
      handleClose()
    }
  } finally {
    loading.value = false
  }
}

function handleClose() {
  emit('update:isOpen', false)
}
</script>
