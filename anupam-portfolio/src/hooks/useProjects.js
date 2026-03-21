import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useProjects() {
  const [projects, setProjects] = useState([])
  const [skills, setSkills]     = useState([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    fetchAll()
  }, [])

  async function fetchAll() {
    setLoading(true)
    const [{ data: proj }, { data: skil }] = await Promise.all([
      supabase.from('projects').select('*').order('order_index'),
      supabase.from('skills').select('*').order('order_index')
    ])
    if (proj) setProjects(proj)
    if (skil) setSkills(skil)
    setLoading(false)
  }

  // ── Projects ──
  async function addProject(project) {
    const { data, error } = await supabase
      .from('projects').insert(project).select().single()
    if (!error && data) setProjects(prev => [data, ...prev])
    return { data, error }
  }

  async function deleteProject(id) {
    const { error } = await supabase.from('projects').delete().eq('id', id)
    if (!error) setProjects(prev => prev.filter(p => p.id !== id))
    return { error }
  }

  async function updateProject(id, updates) {
    const { data, error } = await supabase
      .from('projects').update(updates).eq('id', id).select().single()
    if (!error && data)
      setProjects(prev => prev.map(p => p.id === id ? data : p))
    return { data, error }
  }

  // ── Skills ──
  async function addSkill(skill) {
    const { data, error } = await supabase
      .from('skills').insert(skill).select().single()
    if (!error && data) setSkills(prev => [...prev, data])
    return { data, error }
  }

  async function updateSkill(id, updates) {
    const { data, error } = await supabase
      .from('skills').update(updates).eq('id', id).select().single()
    if (!error && data)
      setSkills(prev => prev.map(s => s.id === id ? data : s))
    return { data, error }
  }

  async function deleteSkill(id) {
    const { error } = await supabase.from('skills').delete().eq('id', id)
    if (!error) setSkills(prev => prev.filter(s => s.id !== id))
    return { error }
  }

  return {
    projects, skills, loading,
    addProject, deleteProject, updateProject,
    addSkill, updateSkill, deleteSkill,
    refetch: fetchAll
  }
}