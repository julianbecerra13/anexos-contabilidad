/**
 * Tests para BaseInput.vue
 */

import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseInput from '../BaseInput.vue'

describe('BaseInput', () => {
  describe('renderizado', () => {
    it('renderiza correctamente', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: 'test'
        }
      })

      expect(wrapper.find('input').exists()).toBe(true)
    })

    it('renderiza label cuando se proporciona', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Nombre'
        }
      })

      expect(wrapper.find('label').text()).toContain('Nombre')
    })

    it('muestra asterisco cuando es requerido', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Nombre',
          required: true
        }
      })

      expect(wrapper.find('.text-red-500').exists()).toBe(true)
    })

    it('renderiza ícono cuando se proporciona', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          icon: '🔍'
        }
      })

      expect(wrapper.text()).toContain('🔍')
    })

    it('muestra mensaje de error', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          error: 'Este campo es requerido'
        }
      })

      expect(wrapper.find('.text-red-600').text()).toBe('Este campo es requerido')
    })

    it('muestra hint cuando no hay error', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          hint: 'Ingrese su nombre completo'
        }
      })

      expect(wrapper.find('.text-gray-500').text()).toBe('Ingrese su nombre completo')
    })

    it('prioriza error sobre hint', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          error: 'Error',
          hint: 'Hint'
        }
      })

      expect(wrapper.find('.text-red-600').exists()).toBe(true)
      expect(wrapper.find('.text-gray-500').exists()).toBe(false)
    })
  })

  describe('tipos de input', () => {
    it('es tipo text por defecto', () => {
      const wrapper = mount(BaseInput, {
        props: { modelValue: '' }
      })

      expect(wrapper.find('input').attributes('type')).toBe('text')
    })

    it('acepta tipo number', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: 0,
          type: 'number'
        }
      })

      expect(wrapper.find('input').attributes('type')).toBe('number')
    })

    it('acepta tipo email', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          type: 'email'
        }
      })

      expect(wrapper.find('input').attributes('type')).toBe('email')
    })

    it('acepta tipo password', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          type: 'password'
        }
      })

      expect(wrapper.find('input').attributes('type')).toBe('password')
    })
  })

  describe('atributos', () => {
    it('aplica placeholder', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          placeholder: 'Ingrese su nombre'
        }
      })

      expect(wrapper.find('input').attributes('placeholder')).toBe('Ingrese su nombre')
    })

    it('aplica disabled', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          disabled: true
        }
      })

      expect(wrapper.find('input').attributes('disabled')).toBeDefined()
    })

    it('aplica required', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          required: true
        }
      })

      expect(wrapper.find('input').attributes('required')).toBeDefined()
    })

    it('genera ID automáticamente', () => {
      const wrapper = mount(BaseInput, {
        props: { modelValue: '' }
      })

      const id = wrapper.find('input').attributes('id')
      expect(id).toBeTruthy()
      expect(id).toMatch(/^input-/)
    })

    it('acepta ID personalizado', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          id: 'custom-id'
        }
      })

      expect(wrapper.find('input').attributes('id')).toBe('custom-id')
    })
  })

  describe('clases CSS', () => {
    it('aplica clase input-error cuando hay error', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          error: 'Error'
        }
      })

      expect(wrapper.find('input').classes()).toContain('input-error')
    })

    it('aplica clase pl-10 cuando hay ícono', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          icon: '🔍'
        }
      })

      expect(wrapper.find('input').classes()).toContain('pl-10')
    })
  })

  describe('eventos', () => {
    it('emite update:modelValue en input con texto', async () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          type: 'text'
        }
      })

      const input = wrapper.find('input')
      await input.setValue('nuevo valor')

      expect(wrapper.emitted('update:modelValue')).toBeTruthy()
      expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['nuevo valor'])
    })

    it('emite update:modelValue en input con número', async () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: 0,
          type: 'number'
        }
      })

      const input = wrapper.find('input')
      await input.setValue('42')

      expect(wrapper.emitted('update:modelValue')).toBeTruthy()
      expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([42])
    })

    it('emite evento blur', async () => {
      const wrapper = mount(BaseInput, {
        props: { modelValue: '' }
      })

      await wrapper.find('input').trigger('blur')

      expect(wrapper.emitted('blur')).toBeTruthy()
    })

    it('emite evento focus', async () => {
      const wrapper = mount(BaseInput, {
        props: { modelValue: '' }
      })

      await wrapper.find('input').trigger('focus')

      expect(wrapper.emitted('focus')).toBeTruthy()
    })
  })

  describe('v-model', () => {
    it('muestra el valor inicial', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: 'valor inicial'
        }
      })

      expect((wrapper.find('input').element as HTMLInputElement).value).toBe('valor inicial')
    })

    it('actualiza cuando cambia modelValue', async () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: 'inicial'
        }
      })

      await wrapper.setProps({ modelValue: 'actualizado' })

      expect((wrapper.find('input').element as HTMLInputElement).value).toBe('actualizado')
    })
  })
})
