import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export interface WaitlistApplication {
  email: string
  name: string
  company_name?: string
  industry?: string
  country?: string
  phone?: string
  role?: string
  message?: string
}

export function useWaitlistApplication() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const submitApplication = async (data: WaitlistApplication) => {
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      // Validate required fields
      if (!data.email || !data.name) {
        setError('Email and name are required')
        setLoading(false)
        return false
      }

      // Check if email already exists
      const { data: existing, error: checkError } = await supabase
        .from('waitlist_applications')
        .select('id')
        .eq('email', data.email)
        .maybeSingle()

      if (checkError && checkError.code !== 'PGRST116') {
        setError('Error checking existing applications')
        setLoading(false)
        return false
      }

      if (existing) {
        setError('This email is already on the waitlist. Please use a different email or contact support.')
        setLoading(false)
        return false
      }

      // Submit application
      const { error: insertError } = await supabase
        .from('waitlist_applications')
        .insert([
          {
            email: data.email,
            name: data.name,
            company_name: data.company_name || null,
            industry: data.industry || null,
            country: data.country || null,
            phone: data.phone || null,
            role: data.role || null,
            message: data.message || null,
            status: 'pending',
          },
        ])

      if (insertError) {
        // Handle unique constraint violation
        if (insertError.code === '23505') {
          setError('This email is already on the waitlist. Please use a different email.')
        } else {
          setError(insertError.message)
        }
        setLoading(false)
        return false
      }

      setSuccess(true)
      setLoading(false)
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setLoading(false)
      return false
    }
  }

  const getApplicationCount = async () => {
    try {
      const { count } = await supabase
        .from('waitlist_applications')
        .select('*', { count: 'exact', head: true })

      return count || 0
    } catch (err) {
      console.error('Error fetching application count:', err)
      return 0
    }
  }

  const getApplications = async (status?: string) => {
    try {
      let query = supabase
        .from('waitlist_applications')
        .select('*')
        .order('created_at', { ascending: false })

      if (status) {
        query = query.eq('status', status)
      }

      const { data, error: fetchError } = await query

      if (fetchError) throw fetchError
      return data
    } catch (err) {
      console.error('Error fetching applications:', err)
      return []
    }
  }

  return {
    submitApplication,
    getApplicationCount,
    getApplications,
    loading,
    error,
    success,
  }
}
