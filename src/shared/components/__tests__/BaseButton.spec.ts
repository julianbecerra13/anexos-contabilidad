/**
 * Tests para BaseButton.vue
 */

import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseButton from '../BaseButton.vue'

describe('BaseButton', () => {
  describe('renderizado', () => {
    it('renderiza correctamente con texto', () => {
      const wrapper = mount(BaseButton, {
        slots: {
          default: 'Clic aquí'
        }
      })

      expect(wrapper.text()).toContain('Clic aquí')
    })

    it('renderiza con ícono', () => {
      const wrapper = mount(BaseButton, {
        props: {
          icon: '🔍'
        },
        slots: {
          default: 'Buscar'
        }
      })

      expect(wrapper.text()).toContain('🔍')
      expect(wrapper.text()).toContain('Buscar')
    })

    it('muestra spinner cuando está en loading', () => {
      const wrapper = mount(BaseButton, {
        props: {
          loading: true
        }
      })

      expect(wrapper.find('.animate-spin').exists()).toBe(true)
    })

    it('oculta ícono cuando está en loading', () => {
      const wrapper = mount(BaseButton, {
        props: {
          icon: '🔍',
          loading: true
        }
      })

      expect(wrapper.text()).not.toContain('🔍')
    })
  })

  describe('variantes', () => {
    it('aplica clases de variante primary por defecto', () => {
      const wrapper = mount(BaseButton)
      expect(wrapper.classes()).toContain('bg-primary-600')
    })

    it('aplica clases de variante secondary', () => {
      const wrapper = mount(BaseButton, {
        props: { variant: 'secondary' }
      })
      expect(wrapper.classes()).toContain('bg-gray-200')
    })

    it('aplica clases de variante danger', () => {
      const wrapper = mount(BaseButton, {
        props: { variant: 'danger' }
      })
      expect(wrapper.classes()).toContain('bg-red-600')
    })

    it('aplica clases de variante ghost', () => {
      const wrapper = mount(BaseButton, {
        props: { variant: 'ghost' }
      })
      expect(wrapper.classes()).toContain('bg-transparent')
    })

    it('aplica clases de variante outline', () => {
      const wrapper = mount(BaseButton, {
        props: { variant: 'outline' }
      })
      expect(wrapper.classes()).toContain('border-2')
    })
  })

  describe('tamaños', () => {
    it('aplica tamaño md por defecto', () => {
      const wrapper = mount(BaseButton)
      expect(wrapper.classes()).toContain('px-4')
      expect(wrapper.classes()).toContain('py-2')
    })

    it('aplica tamaño sm', () => {
      const wrapper = mount(BaseButton, {
        props: { size: 'sm' }
      })
      expect(wrapper.classes()).toContain('px-3')
      expect(wrapper.classes()).toContain('py-1.5')
    })

    it('aplica tamaño lg', () => {
      const wrapper = mount(BaseButton, {
        props: { size: 'lg' }
      })
      expect(wrapper.classes()).toContain('px-6')
      expect(wrapper.classes()).toContain('py-3')
    })
  })

  describe('estados', () => {
    it('está habilitado por defecto', () => {
      const wrapper = mount(BaseButton)
      expect(wrapper.attributes('disabled')).toBeUndefined()
    })

    it('está deshabilitado cuando disabled=true', () => {
      const wrapper = mount(BaseButton, {
        props: { disabled: true }
      })
      expect(wrapper.attributes('disabled')).toBeDefined()
    })

    it('está deshabilitado cuando loading=true', () => {
      const wrapper = mount(BaseButton, {
        props: { loading: true }
      })
      expect(wrapper.attributes('disabled')).toBeDefined()
    })

    it('aplica fullWidth cuando fullWidth=true', () => {
      const wrapper = mount(BaseButton, {
        props: { fullWidth: true }
      })
      expect(wrapper.classes()).toContain('w-full')
    })
  })

  describe('tipos', () => {
    it('es tipo button por defecto', () => {
      const wrapper = mount(BaseButton)
      expect(wrapper.attributes('type')).toBe('button')
    })

    it('acepta tipo submit', () => {
      const wrapper = mount(BaseButton, {
        props: { type: 'submit' }
      })
      expect(wrapper.attributes('type')).toBe('submit')
    })

    it('acepta tipo reset', () => {
      const wrapper = mount(BaseButton, {
        props: { type: 'reset' }
      })
      expect(wrapper.attributes('type')).toBe('reset')
    })
  })

  describe('eventos', () => {
    it('emite evento click cuando se hace clic', async () => {
      const wrapper = mount(BaseButton)

      await wrapper.trigger('click')

      expect(wrapper.emitted('click')).toBeTruthy()
      expect(wrapper.emitted('click')?.[0]).toBeTruthy()
    })

    it('no emite click cuando está disabled', async () => {
      const wrapper = mount(BaseButton, {
        props: { disabled: true }
      })

      await wrapper.trigger('click')

      expect(wrapper.emitted('click')).toBeFalsy()
    })

    it('no emite click cuando está loading', async () => {
      const wrapper = mount(BaseButton, {
        props: { loading: true }
      })

      await wrapper.trigger('click')

      expect(wrapper.emitted('click')).toBeFalsy()
    })
  })
})
