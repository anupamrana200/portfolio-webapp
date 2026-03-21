import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useEducation() {
  const [education, setEducation] = useState([])
  const [loading, setLoading]     = useState(true)

  useEffect(() => {
    fetchEducation()
  }, [])

  async function fetchEducation() {
    setLoading(true)
    const { data, error } = await supabase
      .from('education')
      .select('*')
      .order('order_index')
    if (!error && data) setEducation(data)
    setLoading(false)
  }

  async function addEducation(entry) {
    const { data, error } = await supabase
      .from('education').insert(entry).select().single()
    if (!error && data) setEducation(prev => [...prev, data])
    return { data, error }
  }

  async function updateEducation(id, updates) {
    const { data, error } = await supabase
      .from('education').update(updates).eq('id', id).select().single()
    if (!error && data)
      setEducation(prev => prev.map(e => e.id === id ? data : e))
    return { data, error }
  }

  async function deleteEducation(id) {
    const { error } = await supabase.from('education').delete().eq('id', id)
    if (!error) setEducation(prev => prev.filter(e => e.id !== id))
    return { error }
  }

  return {
    education, loading,
    addEducation, updateEducation, deleteEducation,
    refetch: fetchEducation
  }
}