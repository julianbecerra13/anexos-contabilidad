<template>
  <BaseModal
    :is-open="isOpen"
    :title="modalTitle"
    size="lg"
    @close="handleClose"
    @update:is-open="(value) => emit('update:isOpen', value)"
  >
    <form @submit.prevent="handleSubmit">
      <!-- Cabecera del Anexo -->
      <div class="space-y-4 mb-6">
        <h4 class="text-sm font-semibold text-gray-700 uppercase">Información del Anexo</h4>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <BaseInput
            v-model="formData.code"
            label="Código"
            placeholder="Ej: 001"
            required
            :error="errors.code"
            :disabled="mode === 'edit'"
          />

          <BaseInput
            v-model="formData.name"
            label="Nombre"
            placeholder="Ej: IVA GENERADO"
            required
            :error="errors.name"
          />
        </div>
      </div>

      <!-- Cuentas Asociadas -->
      <div class="space-y-4 mb-6">
        <div class="flex items-center justify-between">
          <h4 class="text-sm font-semibold text-gray-700 uppercase">Cuentas Asociadas</h4>
          <BaseButton
            type="button"
            variant="outline"
            size="sm"
            icon="➕"
            @click="addAccount"
          >
            Agregar Cuenta
          </BaseButton>
        </div>

        <!-- Lista de cuentas -->
        <div v-if="formData.accounts.length > 0" class="border border-gray-200 rounded-lg overflow-hidden">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Cuenta</th>
                <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Naturaleza</th>
                <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">%</th>
                <th class="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase">Acción</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="(account, index) in formData.accounts" :key="index" class="hover:bg-gray-50">
                <td class="px-4 py-3">
                  <BaseInput
                    v-model="account.accountCode"
                    placeholder="110505"
                    :error="errors[`accounts.${index}.accountCode`]"
                  />
                </td>
                <td class="px-4 py-3">
                  <span class="text-sm text-gray-600">
                    {{ account.accountName || '-' }}
                  </span>
                </td>
                <td class="px-4 py-3">
                  <span class="text-sm text-gray-600">
                    {{ account.nature || '-' }}
                  </span>
                </td>
                <td class="px-4 py-3">
                  <BaseInput
                    v-model="account.percentage"
                    type="number"
                    placeholder="0.00"
                    :error="errors[`accounts.${index}.percentage`]"
                  />
                </td>
                <td class="px-4 py-3 text-center">
                  <button
                    type="button"
                    :class="[
                      'transition-colors',
                      canRemoveAccount()
                        ? 'text-red-600 hover:text-red-900 cursor-pointer'
                        : 'text-gray-300 cursor-not-allowed'
                    ]"
                    :disabled="!canRemoveAccount()"
                    :title="canRemoveAccount() ? 'Eliminar cuenta' : 'Debe haber al menos una cuenta'"
                    @click="canRemoveAccount() && removeAccount(index)"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-else class="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
          <p class="text-sm text-gray-500">No hay cuentas agregadas</p>
          <p class="text-xs text-gray-400 mt-1">Haz clic en "Agregar Cuenta" para comenzar</p>
        </div>

        <p v-if="errors.accounts" class="text-sm text-red-600">{{ errors.accounts }}</p>
      </div>
    </form>

    <template #footer>
      <div class="flex gap-3 justify-end">
        <BaseButton
          variant="secondary"
          @click="handleClose"
        >
          Cancelar
        </BaseButton>
        <BaseButton
          variant="primary"
          :loading="loading"
          @click="handleSubmit"
        >
          {{ mode === 'create' ? 'Crear Anexo' : 'Actualizar Anexo' }}
        </BaseButton>
      </div>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useAnexos } from '../composables/useAnexos'
import { anexosApiService } from '../services/anexos-api.service'
import { anexoCreateSchema, setAccountsSchema, formatZodError } from '../utils/validators'
import BaseModal from '@/shared/components/BaseModal.vue'
import BaseInput from '@/shared/components/BaseInput.vue'
import BaseButton from '@/shared/components/BaseButton.vue'
import type { AnexoWithAccounts, AccountLineWithDetails } from '../types/anexos.types'
import { z } from 'zod'

interface Props {
  isOpen: boolean
  mode: 'create' | 'edit'
  anexo?: AnexoWithAccounts
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:isOpen': [value: boolean]
  saved: []
}>()

const { createAnexo, updateAnexo, fetchAnexos } = useAnexos()
const { setAccounts } = anexosApiService

const loading = ref(false)
const errors = ref<Record<string, string>>({})

const formData = ref<{
  code: string
  name: string
  accounts: AccountLineWithDetails[]
}>({
  code: '',
  name: '',
  accounts: []
})

const modalTitle = computed(() => {
  return props.mode === 'create' ? 'Crear Nuevo Anexo' : 'Editar Anexo'
})

function addAccount() {
  formData.value.accounts.push({
    accountCode: '',
    percentage: 0,
    accountName: undefined,
    nature: undefined
  })
}

function removeAccount(index: number) {
  formData.value.accounts.splice(index, 1)
}

function canRemoveAccount(): boolean {
  // No permitir eliminar si solo queda una cuenta en modo edición
  // porque el backend no acepta array vacío en setAccounts
  return !(formData.value.accounts.length === 1 && props.mode === 'edit')
}

function resetForm() {
  formData.value = {
    code: '',
    name: '',
    accounts: []
  }
  errors.value = {}
}

function loadAnexo() {
  if (props.anexo) {
    formData.value = {
      code: props.anexo.code,
      name: props.anexo.name,
      accounts: [...props.anexo.accounts]
    }
  }
}

async function handleSubmit() {
  errors.value = {}

  try {
    // Validar cabecera
    anexoCreateSchema.parse({
      code: formData.value.code,
      name: formData.value.name
    })

    // Validar cuentas si hay
    if (formData.value.accounts.length > 0) {
      const accountsData = formData.value.accounts.map(a => ({
        accountCode: a.accountCode,
        percentage: Number(a.percentage)
      }))

      // Validación básica (el schema completo requiere annexId que aún no tenemos)
      accountsData.forEach((account, index) => {
        if (!account.accountCode) {
          errors.value[`accounts.${index}.accountCode`] = 'Código de cuenta requerido'
        }
        if (account.percentage < 0 || account.percentage > 100) {
          errors.value[`accounts.${index}.percentage`] = 'Debe estar entre 0 y 100'
        }
      })

      if (Object.keys(errors.value).length > 0) {
        return
      }
    }

    loading.value = true

    // Crear o actualizar
    let success = false
    let anexoId = props.anexo?.id

    if (props.mode === 'create') {
      const newAnexo = await createAnexo({
        code: formData.value.code,
        name: formData.value.name
      })
      success = !!newAnexo
      // Obtener el ID del anexo recién creado
      if (newAnexo) {
        anexoId = newAnexo.id
      }
    } else if (props.anexo) {
      success = await updateAnexo(props.anexo.id, {
        code: formData.value.code,
        name: formData.value.name
      })
    }

    // Si tenemos un ID (crear o editar), guardar las cuentas solo si hay al menos una
    if (success && anexoId && formData.value.accounts.length > 0) {
      try {
        const accountsPayload = formData.value.accounts.map(acc => ({
          accountCode: acc.accountCode,
          percentage: acc.percentage
        }))

        await anexosApiService.setAccounts({
          annexId: anexoId,
          accounts: accountsPayload
        })

        // Recargar para mostrar las cuentas actualizadas
        await fetchAnexos()
      } catch (error) {
        console.error('Error al guardar cuentas:', error)
      }
    } else if (success && anexoId) {
      // Si no hay cuentas, solo recargamos la lista
      await fetchAnexos()
    }

    if (success) {
      resetForm()
      emit('saved')
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      errors.value = formatZodError(error)
    }
  } finally {
    loading.value = false
  }
}

function handleClose() {
  resetForm()
  emit('update:isOpen', false)
}

// Watch para cargar datos cuando se abre en modo edición
watch(() => props.isOpen, (isOpen) => {
  if (isOpen) {
    if (props.mode === 'edit') {
      loadAnexo()
    } else {
      resetForm()
    }
  }
})
</script>
