/**
 * Tarjeta "Configuración institucional": permite al ADMIN institucional ver y
 * editar los datos de su propia institución (GET/PUT /api/admin/institution).
 */
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link } from 'react-router-dom'
import { Pencil, X, Save } from 'lucide-react'
import { Card } from '@/components/common/Card'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Button } from '@/components/common/Button'
import { Skeleton } from '@/components/feedback/Skeleton'
import { ErrorState } from '@/components/feedback/ErrorState'
import { getApiErrorMessage } from '@/lib/api-error'
import { toast } from '@/stores/toast.store'
import { useInstitutionProfile } from '../hooks/useInstitutionProfile'
import { useUpdateInstitutionProfile } from '../hooks/useUpdateInstitutionProfile'
import type { InstitutionProfileIn, InstitutionProfileOut } from '../types'

const profileSchema = z.object({
  nombre: z.string().trim().min(1, 'El nombre es obligatorio').max(120),
  codigo: z.string().trim().max(20, 'Máximo 20 caracteres').optional().or(z.literal('')),
  nombre_comercial: z.string().trim().max(120, 'Máximo 120 caracteres').optional().or(z.literal('')),
  email_contacto: z.string().trim().email('Email inválido').optional().or(z.literal('')),
  telefono_contacto: z.string().trim().max(40, 'Máximo 40 caracteres').optional().or(z.literal('')),
  ciudad: z.string().trim().max(80, 'Máximo 80 caracteres').optional().or(z.literal('')),
  pais: z.string().trim().max(80, 'Máximo 80 caracteres').optional().or(z.literal('')),
  direccion: z.string().trim().max(200, 'Máximo 200 caracteres').optional().or(z.literal('')),
})

type ProfileFormValues = z.infer<typeof profileSchema>

const FIELDS: Array<{ name: keyof ProfileFormValues; label: string; placeholder?: string }> = [
  { name: 'nombre', label: 'Nombre *', placeholder: 'Ej. Universidad Nacional' },
  { name: 'nombre_comercial', label: 'Nombre comercial' },
  { name: 'codigo', label: 'Código', placeholder: 'Ej. UNI' },
  { name: 'email_contacto', label: 'Email de contacto', placeholder: 'contacto@inst.edu' },
  { name: 'telefono_contacto', label: 'Teléfono', placeholder: 'Ej. +595 21 123456' },
  { name: 'ciudad', label: 'Ciudad' },
  { name: 'pais', label: 'País' },
]

function toFormValues(p: InstitutionProfileOut): ProfileFormValues {
  return {
    nombre: p.nombre ?? '',
    codigo: p.codigo ?? '',
    nombre_comercial: p.nombre_comercial ?? '',
    email_contacto: p.email_contacto ?? '',
    telefono_contacto: p.telefono_contacto ?? '',
    ciudad: p.ciudad ?? '',
    pais: p.pais ?? '',
    direccion: p.direccion ?? '',
  }
}

/** Recorta espacios y envía `null` en los campos vacíos para limpiarlos en el backend. */
function toPayload(values: ProfileFormValues): InstitutionProfileIn {
  return {
    nombre: values.nombre.trim(),
    codigo: values.codigo?.trim() || null,
    nombre_comercial: values.nombre_comercial?.trim() || null,
    email_contacto: values.email_contacto?.trim() || null,
    telefono_contacto: values.telefono_contacto?.trim() || null,
    ciudad: values.ciudad?.trim() || null,
    pais: values.pais?.trim() || null,
    direccion: values.direccion?.trim() || null,
  }
}

/** Sección editable de los datos de la institución del admin autenticado. */
export function InstitutionSettingsCard() {
  const profileQuery = useInstitutionProfile()
  const updateProfile = useUpdateInstitutionProfile()
  const [editing, setEditing] = useState(false)
  const profile = profileQuery.data

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    // Mantiene el formulario sincronizado con la respuesta del backend.
    values: profile ? toFormValues(profile) : undefined,
  })

  async function onSubmit(values: ProfileFormValues) {
    try {
      await updateProfile.mutateAsync(toPayload(values))
      toast.success('Configuración institucional guardada.')
      setEditing(false)
    } catch (err) {
      toast.error('No fue posible guardar la configuración institucional.', getApiErrorMessage(err))
    }
  }

  function handleCancel() {
    reset(profile ? toFormValues(profile) : undefined)
    setEditing(false)
  }

  return (
    <Card className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <SectionTitle
          title="Configuración institucional"
          description="Datos de tu institución — GET/PUT /api/admin/institution"
        />
        <div className="flex items-center gap-2">
          {!editing ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setEditing(true)}
              disabled={!profile || updateProfile.isPending}
            >
              <Pencil size={14} aria-hidden />
              Editar
            </Button>
          ) : (
            <Button variant="secondary" size="sm" onClick={handleCancel} disabled={updateProfile.isPending}>
              <X size={14} aria-hidden />
              Cancelar
            </Button>
          )}
        </div>
      </div>

      {profileQuery.isLoading ? (
        <div className="space-y-2">
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-9 w-full" />
        </div>
      ) : profileQuery.isError || !profile ? (
        <ErrorState
          message="No fue posible cargar la configuración institucional."
          onRetry={() => void profileQuery.refetch()}
        />
      ) : editing ? (
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            void handleSubmit(onSubmit)(e)
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FIELDS.map((f) => (
              <Field key={f.name} label={f.label} htmlFor={`inst-${f.name}`} error={errors[f.name]?.message}>
                <input
                  id={`inst-${f.name}`}
                  {...register(f.name)}
                  className={inputClass}
                  placeholder={f.placeholder}
                  autoComplete="off"
                />
              </Field>
            ))}
          </div>
          <Field label="Dirección" htmlFor="inst-direccion" error={errors.direccion?.message}>
            <textarea id="inst-direccion" {...register('direccion')} rows={2} className={inputClass} />
          </Field>
          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={updateProfile.isPending} className="gap-2">
              <Save size={14} aria-hidden />
              {updateProfile.isPending ? 'Guardando…' : 'Guardar cambios'}
            </Button>
            <Button variant="secondary" onClick={handleCancel} disabled={updateProfile.isPending}>
              Cancelar
            </Button>
          </div>
        </form>
      ) : (
        <>
          <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {FIELDS.map((f) => (
              <div key={f.name}>
                <dt className="text-muted-foreground">{f.label.replace(' *', '')}</dt>
                <dd className="font-medium break-words">{profile[f.name] || '—'}</dd>
              </div>
            ))}
            <div className="sm:col-span-2 lg:col-span-3">
              <dt className="text-muted-foreground">Dirección</dt>
              <dd className="font-medium break-words">{profile.direccion || '—'}</dd>
            </div>
          </dl>
          <p className="text-xs text-muted-foreground">
            El email de contacto recibe los comprobantes de pago. Los parámetros avanzados del
            sistema se editan en{' '}
            <Link to="/settings" className="text-primary underline-offset-2 hover:underline">
              Configuración
            </Link>
            .
          </p>
        </>
      )}
    </Card>
  )
}

const inputClass =
  'h-9 w-full rounded-md border bg-surface px-3 text-sm text-foreground focus:border-primary focus:outline-none'

/** Campo de formulario con etiqueta y mensaje de error de validación. */
function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-foreground" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  )
}
