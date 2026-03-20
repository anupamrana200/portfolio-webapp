import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useProfile() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProfile()
  }, [])

  async function fetchProfile() {
    setLoading(true)
    const { data, error } = await supabase
      .from('profile')
      .select('*')
      .single()

    if (!error && data) setProfile(data)
    setLoading(false)
  }

  async function updateProfile(updates) {
    const { data, error } = await supabase
      .from('profile')
      .update(updates)
      .eq('id', profile.id)
      .select()
      .single()

    if (!error && data) setProfile(data)
    return { data, error }
  }

  return { profile, loading, updateProfile, refetch: fetchProfile }
}