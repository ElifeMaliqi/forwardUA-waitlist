import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export function useWaitlist() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const addToWaitlist = async (email: string) => {
    setLoading(true)
    setError(null)

    try {
      // Check if email already exists
      const { data: existing } = await supabase
        .from('users_waitlist')
        .select('email')
        .eq('email', email)
        .single()

      if (existing) {
        setError('Email is already on the waitlist')
        setLoading(false)
        return false
      }

      // Add to waitlist
      const { error: insertError } = await supabase
        .from('users_waitlist')
        .insert([{ email }])

      if (insertError) {
        setError(insertError.message)
        setLoading(false)
        return false
      }

      setLoading(false)
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setLoading(false)
      return false
    }
  }

  const getWaitlistCount = async () => {
    try {
      const { count } = await supabase
        .from('users_waitlist')
        .select('*', { count: 'exact', head: true })

      return count || 0
    } catch (err) {
      console.error('Error fetching waitlist count:', err)
      return 0
    }
  }

  return {
    addToWaitlist,
    getWaitlistCount,
    loading,
    error,
  }
}
