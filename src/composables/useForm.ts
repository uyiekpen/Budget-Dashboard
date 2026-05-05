import { ref, reactive, computed } from 'vue'
import { z } from 'zod'

export function useForm<T extends Record<string, any>>(
  schema: z.ZodSchema,
  onSubmit: (data: T) => void | Promise<void>
) {
  const formData = reactive<T>({} as T)
  const errors = reactive<Record<string, string>>({})
  const isSubmitting = ref(false)
  const isDirty = ref(false)

  const validate = async (): Promise<boolean> => {
    try {
      await schema.parseAsync(formData)
      Object.keys(errors).forEach(key => delete errors[key])
      return true
    } catch (error) {
      if (error instanceof z.ZodError) {
        error.errors.forEach(err => {
          const path = err.path.join('.')
          errors[path] = err.message
        })
      }
      return false
    }
  }

  const handleSubmit = async (e?: Event) => {
    if (e) e.preventDefault()
    
    isSubmitting.value = true
    try {
      if (await validate()) {
        await onSubmit(formData)
      }
    } finally {
      isSubmitting.value = false
    }
  }

  const setFieldValue = (field: string, value: any) => {
    Object.assign(formData, { [field]: value })
    isDirty.value = true
    if (errors[field]) {
      delete errors[field]
    }
  }

  const resetForm = (initial: T = {} as T) => {
    Object.assign(formData, initial)
    Object.keys(errors).forEach(key => delete errors[key])
    isDirty.value = false
  }

  const hasErrors = computed(() => Object.keys(errors).length > 0)
  const getFieldError = (field: string) => errors[field] || ''

  return {
    formData,
    errors,
    isSubmitting,
    isDirty,
    hasErrors,
    validate,
    handleSubmit,
    setFieldValue,
    resetForm,
    getFieldError
  }
}
