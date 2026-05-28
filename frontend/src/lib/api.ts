import axios, { AxiosError } from 'axios'
import type {
  About,
  ApiErrorBody,
  ContactPayload,
  Project,
  Skill,
} from '../types/models'

const baseURL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || 'http://localhost:8080'

export const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

export async function fetchProjects(): Promise<Project[]> {
  const { data } = await api.get<Project[]>('/projects')
  return data
}

export async function fetchSkills(): Promise<Skill[]> {
  const { data } = await api.get<Skill[]>('/skills')
  return data
}

export async function fetchAbout(): Promise<About> {
  const { data } = await api.get<About>('/about')
  return data
}

export async function submitContact(payload: ContactPayload): Promise<void> {
  await api.post('/contact', payload)
}

export function getApiErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const ax = err as AxiosError<ApiErrorBody>
    const msg = ax.response?.data?.message
    if (typeof msg === 'string' && msg.trim()) return msg
    if (ax.response?.status === 0 || ax.code === 'ERR_NETWORK') {
      return 'Network error — is the API running and CORS configured?'
    }
    return ax.message || 'Request failed'
  }
  if (err instanceof Error) return err.message
  return 'Something went wrong'
}
