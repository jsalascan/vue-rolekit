import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useToast } from '../src/lib'

const toast = useToast()

beforeEach(() => {
  toast.clear()
  vi.useFakeTimers()
})

describe('useToast', () => {
  it('se cierra solo tras su duración y no mientras está en pausa', () => {
    const id = toast.success('Hecho', { duration: 1000 })
    vi.advanceTimersByTime(600)
    toast.pause(id)
    vi.advanceTimersByTime(2000)
    expect(toast.toasts).toHaveLength(1)
    toast.resume(id)
    vi.advanceTimersByTime(399)
    expect(toast.toasts).toHaveLength(1)
    vi.advanceTimersByTime(2)
    expect(toast.toasts).toHaveLength(0)
  })

  it('loading no se cierra solo y update lo convierte en éxito', () => {
    const id = toast.loading('Subiendo')
    vi.advanceTimersByTime(60000)
    expect(toast.toasts[0].variant).toBe('loading')
    toast.update(id, 'Subido', { variant: 'success' })
    expect(toast.toasts[0]).toMatchObject({ message: 'Subido', variant: 'success' })
  })

  it('promise pasa de cargando a error', async () => {
    vi.useRealTimers()
    await expect(toast.promise(Promise.reject(new Error('x')), { loading: 'a', success: 'b', error: 'c' })).rejects.toThrow()
    expect(toast.toasts.at(-1)).toMatchObject({ message: 'c', variant: 'danger' })
  })

  it('no acumula más de cinco', () => {
    for (let i = 0; i < 8; i++) toast.info(`n${i}`)
    expect(toast.toasts.map((t) => t.message)).toEqual(['n3', 'n4', 'n5', 'n6', 'n7'])
  })
})
