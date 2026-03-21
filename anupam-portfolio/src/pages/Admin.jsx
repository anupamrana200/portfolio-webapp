import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProfile } from '../hooks/useProfile'
import { useProjects } from '../hooks/useProjects'
import { supabase } from '../lib/supabase'
import { toast } from 'react-toastify'
import { useEducation } from '../hooks/useEducation'
import {
  LogOut, Save, User, BookOpen,
  FolderGit2, Mail, Plus, Trash2, X, Shield, Zap
} from 'lucide-react'



const inputCls = "w-full bg-[#060810] border border-[#1e2a3d] focus:border-[#4f9cf9] focus:shadow-[0_0_0_3px_rgba(79,156,249,0.1)] rounded px-4 py-2.5 text-white text-sm font-mono outline-none transition-all duration-200 placeholder:text-[#4d6280]"
const labelCls = "block text-[10px] text-[#4d6280] uppercase tracking-[0.15em] mb-2"
const cardCls  = "bg-[#0c1018] border border-[#1e2a3d] rounded-xl p-6 mb-6"

export default function Admin() {
  const [session, setSession]           = useState(null)
  const [authLoading, setAuthLoading]   = useState(true)
  const [email, setEmail]               = useState('')
  const [pass, setPass]                 = useState('')
  const [loginErr, setLoginErr]         = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
  const [activeTab, setActiveTab]       = useState('profile')
  const [addingProject, setAddingProject] = useState(false)
  const [saving, setSaving]             = useState(false)
  const [messages, setMessages]         = useState([])
  const [msgLoading, setMsgLoading]     = useState(false)
  const navigate = useNavigate()

  const { profile, updateProfile } = useProfile()
  const { projects, skills, addProject, deleteProject, updateProject, addSkill, updateSkill, deleteSkill } = useProjects()
  const { education, addEducation, updateEducation, deleteEducation } = useEducation()

  const [pForm, setPForm] = useState({})
  const [aForm, setAForm] = useState({})
  const [cForm, setCForm] = useState({})
  const [npForm, setNpForm] = useState({
    name: '', date: '', description: '',
    tech: '', github_url: '', live_url: '', emoji: '🗂'
  })

  const [editingProject, setEditingProject] = useState(null)
  const [editThumb, setEditThumb]           = useState(null)
  const [npThumb, setNpThumb]           = useState(null)
  const [photoFile, setPhotoFile]       = useState(null)
  const [photoPreview, setPhotoPreview] = useState(null)

  const [addingEdu, setAddingEdu]     = useState(false)
  const [editingEdu, setEditingEdu]   = useState(null)
  const [neForm, setNeForm] = useState({
    institution: '', degree: '', field: '',
    grade: '', start_year: '', end_year: '',
    location: '', description: ''
  })

  const [addingSkill, setAddingSkill]   = useState(false)
  const [editingSkill, setEditingSkill] = useState(null)
  const [nsForm, setNsForm] = useState({ icon: '', title: '', tags: '' })
  const [secForm, setSecForm] = useState({
    currentPass: '', newEmail: '', newPass: '', confirmPass: ''
  })
  const [showLoginPass, setShowLoginPass] = useState(false)
  const [showSecPass, setShowSecPass] = useState({
    current: false, newPass: false, confirm: false
  })

  // ── Auth state ──
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setAuthLoading(false)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
    return () => subscription.unsubscribe()
  }, [])

  // ── Seed forms from profile ──
  useEffect(() => {
    if (profile) {
      setPForm({ ...profile })
      setAForm({
        intro: profile.intro || '',
        about_body: profile.about_body || '',
        about_focus: profile.about_focus || '',
        education: profile.education || ''
      })
      setCForm({
        email: profile.email || '',
        phone: profile.phone || '',
        github: profile.github || '',
        linkedin: profile.linkedin || ''
      })
    }
  }, [profile])

  // ── Login ──
  async function doLogin() {
    if (!email || !pass) { setLoginErr('Please enter email and password.'); return }
    setLoginLoading(true)
    setLoginErr('')
    const { error } = await supabase.auth.signInWithPassword({ email, password: pass })
    setLoginLoading(false)
    if (error) setLoginErr('Invalid credentials. Please try again.')
  }

  // ── Logout ──
  async function doLogout() {
    await supabase.auth.signOut()
    navigate('/')
  }

  // ── Upload helper ──
  async function uploadImage(file, bucket) {
    const ext  = file.name.split('.').pop()
    const path = `${Date.now()}.${ext}`
    const { error } = await supabase.storage.from(bucket).upload(path, file, { upsert: true })
    if (error) return null
    const { data } = supabase.storage.from(bucket).getPublicUrl(path)
    return data.publicUrl
  }

  // ── Save handlers ──
  async function saveProfile() {
    setSaving(true)
    let photo_url = pForm.photo_url
    if (photoFile) {
      const url = await uploadImage(photoFile, 'avatars')
      if (url) photo_url = url
    }
    const { error } = await updateProfile({ ...pForm, photo_url })
    setSaving(false)
    error ? toast.error('Failed to save profile.') : toast.success('✓ Profile saved!')
  }

  async function saveAbout() {
    setSaving(true)
    const { error } = await updateProfile(aForm)
    setSaving(false)
    error ? toast.error('Failed to save.') : toast.success('✓ About saved!')
  }

  async function saveContact() {
    setSaving(true)
    const { error } = await updateProfile(cForm)
    setSaving(false)
    error ? toast.error('Failed to save.') : toast.success('✓ Contact saved!')
  }

  // ── Projects ──
  async function handleAddProject() {
    if (!npForm.name) { toast.error('Project name is required.'); return }
    setSaving(true)
    let thumb_url = null
    if (npThumb) thumb_url = await uploadImage(npThumb, 'project-thumbs')
    const techArray = npForm.tech.split(',').map(t => t.trim()).filter(Boolean)
    const { error } = await addProject({
      ...npForm, tech: techArray, thumb_url,
      order_index: projects.length + 1
    })
    setSaving(false)
    if (error) { toast.error('Failed to add project.'); return }
    toast.success('✓ Project added!')
    setNpForm({ name: '', date: '', description: '', tech: '', github_url: '', live_url: '', emoji: '🗂' })
    setNpThumb(null)
    setAddingProject(false)
  }

  async function handleUpdateProject() {
  if (!editingProject) return
  setSaving(true)
  let thumb_url = editingProject.thumb_url
  if (editThumb) {
    const url = await uploadImage(editThumb, 'project-thumbs')
    if (url) thumb_url = url
  }
  const techArray = typeof editingProject.tech === 'string'
    ? editingProject.tech.split(',').map(t => t.trim()).filter(Boolean)
    : editingProject.tech
  const { error } = await updateProject(editingProject.id, {
    name: editingProject.name,
    date: editingProject.date,
    description: editingProject.description,
    tech: techArray,
    github_url: editingProject.github_url,
    live_url: editingProject.live_url,
    emoji: editingProject.emoji,
    thumb_url
  })
  setSaving(false)
  if (error) { toast.error('Failed to update project.'); return }
  toast.success('✓ Project updated!')
  setEditingProject(null)
  setEditThumb(null)
}

  async function handleDeleteProject(id) {
    if (!confirm('Delete this project?')) return
    const { error } = await deleteProject(id)
    error ? toast.error('Failed to delete.') : toast.success('✓ Project deleted!')
  }

  // ── Messages ──
  async function fetchMessages() {
    setMsgLoading(true)
    const { data, error } = await supabase
      .from('messages').select('*')
      .order('created_at', { ascending: false })
    if (!error && data) setMessages(data)
    setMsgLoading(false)
  }

  async function markRead(id, value) {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: value } : m))
    const { error } = await supabase.from('messages').update({ read: value }).eq('id', id)
    if (error) {
      setMessages(prev => prev.map(m => m.id === id ? { ...m, read: !value } : m))
      toast.error('Failed to update status.')
    }
  }

  async function markAllRead() {
    const { error } = await supabase.from('messages').update({ read: true }).eq('read', false)
    if (!error) {
      setMessages(prev => prev.map(m => ({ ...m, read: true })))
      toast.success('✓ All messages marked as read!')
    }
  }

  async function deleteMessage(id) {
    if (!confirm('Delete this message?')) return
    setMessages(prev => prev.filter(m => m.id !== id))
    const { error } = await supabase.from('messages').delete().eq('id', id)
    if (error) { toast.error('Failed to delete.'); fetchMessages() }
    else toast.success('✓ Message deleted!')
  }

  // ── Change credentials ──
  async function changeCredentials() {
    if (!secForm.currentPass) { toast.error('Enter your current password.'); return }
    if (!secForm.newEmail && !secForm.newPass) {
      toast.error('Enter a new email or password to update.'); return
    }
    if (secForm.newPass && secForm.newPass !== secForm.confirmPass) {
      toast.error('New passwords do not match.'); return
    }
    if (secForm.newPass && secForm.newPass.length < 6) {
      toast.error('Password must be at least 6 characters.'); return
    }
    const currentEmail = session?.user?.email
    const { error: verifyError } = await supabase.auth.signInWithPassword({
      email: currentEmail, password: secForm.currentPass
    })
    if (verifyError) { toast.error('Current password is incorrect.'); return }
    setSaving(true)
    if (secForm.newEmail) {
      const { error } = await supabase.auth.updateUser({ email: secForm.newEmail })
      if (error) { toast.error('Failed to update email.'); setSaving(false); return }
    }
    if (secForm.newPass) {
      const { error } = await supabase.auth.updateUser({ password: secForm.newPass })
      if (error) { toast.error('Failed to update password.'); setSaving(false); return }
    }
    setSaving(false)
    toast.success('✓ Credentials updated! Please login again.')
    setSecForm({ currentPass: '', newEmail: '', newPass: '', confirmPass: '' })
    setTimeout(() => doLogout(), 1500)
  }

  async function handleAddEducation() {
    if (!neForm.institution || !neForm.degree) {
      toast.error('Institution and degree are required.'); return
    }
    const { error } = await addEducation({
      ...neForm,
      order_index: education.length + 1
    })
    if (error) { toast.error('Failed to add education.'); return }
    toast.success('✓ Education added!')
    setNeForm({ institution: '', degree: '', field: '', grade: '', start_year: '', end_year: '', location: '', description: '' })
    setAddingEdu(false)
  }

  async function handleUpdateEducation() {
    if (!editingEdu) return
    const { error } = await updateEducation(editingEdu.id, {
      institution: editingEdu.institution,
      degree: editingEdu.degree,
      field: editingEdu.field,
      grade: editingEdu.grade,
      start_year: editingEdu.start_year,
      end_year: editingEdu.end_year,
      location: editingEdu.location,
      description: editingEdu.description
    })
    if (error) { toast.error('Failed to update.'); return }
    toast.success('✓ Education updated!')
    setEditingEdu(null)
  }

  async function handleDeleteEducation(id) {
    if (!confirm('Delete this entry?')) return
    const { error } = await deleteEducation(id)
    error ? toast.error('Failed to delete.') : toast.success('✓ Education deleted!')
  }

  async function handleAddSkill() {
  if (!nsForm.title) { toast.error('Skill title is required.'); return }
  const tagsArray = nsForm.tags.split(',').map(t => t.trim()).filter(Boolean)
  const { error } = await addSkill({
    icon: nsForm.icon || '🛠',
    title: nsForm.title,
    tags: tagsArray,
    order_index: skills.length + 1
  })
  if (error) { toast.error('Failed to add skill.'); return }
  toast.success('✓ Skill added!')
  setNsForm({ icon: '', title: '', tags: '' })
  setAddingSkill(false)
}

async function handleUpdateSkill() {
  if (!editingSkill) return
  const tagsArray = editingSkill.tags_input.split(',').map(t => t.trim()).filter(Boolean)
  const { error } = await updateSkill(editingSkill.id, {
    icon: editingSkill.icon,
    title: editingSkill.title,
    tags: tagsArray
  })
  if (error) { toast.error('Failed to update skill.'); return }
  toast.success('✓ Skill updated!')
  setEditingSkill(null)
}

  async function handleDeleteSkill(id) {
    if (!confirm('Delete this skill?')) return
    const { error } = await deleteSkill(id)
    error ? toast.error('Failed to delete.') : toast.success('✓ Skill deleted!')
  }

  const handleTabSwitch = (tab) => {
    setActiveTab(tab)
    if (tab === 'messages') fetchMessages()
  }

const navItems = [
  { id: 'profile',  icon: <User size={15} />,      label: 'Profile'  },
  { id: 'about',    icon: <BookOpen size={15} />,   label: 'About'    },
  { id: 'projects', icon: <FolderGit2 size={15} />, label: 'Projects' },
  { id: 'skills',   icon: <Zap size={15} />,        label: 'Skills'   },
  { id: 'education', icon: <BookOpen size={15} />,   label: 'Education' },
  { id: 'contact',  icon: <Mail size={15} />,       label: 'Contact'  },
  { id: 'messages', icon: <Mail size={15} />,       label: 'Messages',
    badge: messages.filter(m => !m.read).length || null },
  { id: 'security', icon: <Shield size={15} />,     label: 'Security' },
]

  // ── Loading ──
  if (authLoading) return (
    <div className="min-h-screen bg-[#060810] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <span className="w-3 h-3 rounded-full bg-[#4f9cf9] shadow-[0_0_12px_#4f9cf9] animate-pulse" />
        <p className="text-[#4d6280] text-xs uppercase tracking-widest font-mono">Loading...</p>
      </div>
    </div>
  )

  // ── Login Screen ──
  if (!session) return (
    <div className="min-h-screen bg-[#060810] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#0c1018] border border-[#1e2a3d] rounded-2xl p-10">
        <div className="flex items-center gap-3 mb-2">
          <span className="w-2 h-2 rounded-full bg-[#4f9cf9] shadow-[0_0_12px_#4f9cf9] animate-pulse" />
          <h1 className="text-white font-black text-xl" style={{ fontFamily: 'Syne, sans-serif' }}>
            Admin Access
          </h1>
        </div>
        <p className="text-[#4d6280] text-xs mb-8 font-mono">
          Sign in with your Supabase credentials.
        </p>
        <div className="flex flex-col gap-4">
          <div>
            <label className={labelCls}>Email</label>
            <input className={inputCls} type="email"
              value={email} onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com" autoComplete="email" />
          </div>
          <div>
            <label className={labelCls}>Password</label>
            <div className="relative">
              <input
                className={inputCls}
                type={showLoginPass ? 'text' : 'password'}
                value={pass}
                onChange={e => setPass(e.target.value)}
                placeholder="Password"
                onKeyDown={e => e.key === 'Enter' && doLogin()}
              />
              <button type="button"
                onClick={() => setShowLoginPass(!showLoginPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4d6280] hover:text-[#8fa3c0] transition-colors duration-200 text-xs uppercase tracking-widest select-none">
                {showLoginPass ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          {loginErr && (
            <p className="text-red-400 text-xs font-mono text-center">{loginErr}</p>
          )}
          <button onClick={doLogin} disabled={loginLoading}
            className="w-full bg-[#4f9cf9] hover:bg-[#6baeff] disabled:opacity-50 text-[#060810] py-3 rounded text-xs uppercase tracking-widest font-medium transition-all duration-200 mt-2">
            {loginLoading ? 'Signing in...' : 'Login →'}
          </button>
          <button onClick={() => navigate('/')}
            className="w-full border border-[#1e2a3d] hover:border-[#263350] text-[#4d6280] hover:text-[#8fa3c0] py-3 rounded text-xs uppercase tracking-widest transition-all duration-200">
            ← Back to Portfolio
          </button>
        </div>
      </div>
    </div>
  )

  // ── Admin Panel ──
  return (
    <div className="min-h-screen bg-[#060810] flex flex-col" style={{ fontFamily: 'DM Mono, monospace' }}>

      {/* Header */}
      <div className="bg-[#0c1018] border-b border-[#1e2a3d] px-6 h-16 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#4f9cf9] shadow-[0_0_12px_#4f9cf9] animate-pulse" />
          <h1 className="text-white font-black text-lg" style={{ fontFamily: 'Syne, sans-serif' }}>
            Portfolio Admin
          </h1>
          <span className="bg-[#4f9cf9]/10 border border-[#4f9cf9]/30 text-[#4f9cf9] text-[10px] uppercase tracking-widest px-3 py-1 rounded-sm">
            {session?.user?.email}
          </span>
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate('/')}
            className="border border-[#1e2a3d] hover:border-[#4f9cf9] text-[#8fa3c0] hover:text-[#4f9cf9] text-xs uppercase tracking-widest px-4 py-2 rounded transition-all duration-200">
            ← View Site
          </button>
          <button onClick={doLogout}
            className="border border-[#1e2a3d] hover:border-red-400 text-[#8fa3c0] hover:text-red-400 text-xs uppercase tracking-widest px-4 py-2 rounded transition-all duration-200 flex items-center gap-2">
            <LogOut size={13} /> Logout
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">

        {/* Sidebar */}
        <div className="w-52 bg-[#0c1018] border-r border-[#1e2a3d] flex-shrink-0 py-6">
          <p className="text-[10px] text-[#4d6280] uppercase tracking-widest px-5 mb-3">Content</p>
          {navItems.map(item => (
            <button key={item.id}
              onClick={() => handleTabSwitch(item.id)}
              className={`w-full flex items-center gap-3 px-5 py-3 text-sm transition-all duration-200 border-l-2 ${
                activeTab === item.id
                  ? 'text-[#4f9cf9] border-[#4f9cf9] bg-[#4f9cf9]/5'
                  : 'text-[#8fa3c0] border-transparent hover:text-white hover:bg-[#111620]'
              }`}>
              {item.icon} {item.label}
              {item.badge ? (
                <span className="ml-auto bg-[#4f9cf9] text-[#060810] text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                  {item.badge}
                </span>
              ) : null}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">

          {/* ── PROFILE TAB ── */}
          {activeTab === 'profile' && (
            <div>
              <h2 className="text-white font-bold text-xl mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>Profile</h2>

              {/* Photo */}
              <div className={cardCls}>
                <h3 className="text-white text-sm font-semibold mb-4 pb-3 border-b border-[#1e2a3d]">Profile Photo</h3>
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-xl border-2 border-dashed border-[#263350] overflow-hidden flex items-center justify-center bg-[#141b28] flex-shrink-0">
                    {photoPreview || profile?.photo_url ? (
                      <img src={photoPreview || profile?.photo_url} className="w-full h-full object-cover" alt="preview" />
                    ) : (
                      <span className="text-3xl">👤</span>
                    )}
                  </div>
                  <div>
                    <label className="inline-flex items-center gap-2 border border-[#263350] hover:border-[#4f9cf9] text-[#8fa3c0] hover:text-[#4f9cf9] text-xs uppercase tracking-widest px-4 py-2.5 rounded cursor-pointer transition-all duration-200">
                      Upload Photo
                      <input type="file" accept="image/*" className="hidden"
                        onChange={e => {
                          const f = e.target.files[0]
                          if (!f) return
                          setPhotoFile(f)
                          setPhotoPreview(URL.createObjectURL(f))
                        }} />
                    </label>
                    <p className="text-[#4d6280] text-[11px] mt-2">PNG, JPG, WEBP recommended</p>
                  </div>
                </div>
              </div>

              {/* Basic Info */}
              <div className={cardCls}>
                <h3 className="text-white text-sm font-semibold mb-4 pb-3 border-b border-[#1e2a3d]">Basic Info</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { label: 'Full Name', key: 'name' },
                    { label: 'Professional Title', key: 'title' },
                    { label: 'Email', key: 'email' },
                    { label: 'Phone', key: 'phone' },
                    { label: 'GitHub URL', key: 'github' },
                    { label: 'LinkedIn URL', key: 'linkedin' },
                    { label: 'Location', key: 'location' },
                  ].map(f => (
                    <div key={f.key}>
                      <label className={labelCls}>{f.label}</label>
                      <input className={inputCls}
                        value={pForm[f.key] || profile?.[f.key] || ''}
                        onChange={e => setPForm({ ...pForm, [f.key]: e.target.value })} />
                    </div>
                  ))}
                  <div>
                    <label className={labelCls}>Status</label>
                    <select className={inputCls}
                      value={pForm.status || profile?.status || ''}
                      onChange={e => setPForm({ ...pForm, status: e.target.value })}>
                      <option>Open to Opportunities</option>
                      <option>Employed</option>
                      <option>Freelancing</option>
                      <option>Not Available</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4">
                  <label className={labelCls}>Short Bio (Hero section)</label>
                  <textarea className={inputCls + ' h-24 resize-none'}
                    value={pForm.bio || profile?.bio || ''}
                    onChange={e => setPForm({ ...pForm, bio: e.target.value })} />
                </div>

                {/* Hero Stats */}
                <div className="mt-6 pt-6 border-t border-[#1e2a3d]">
                  <p className="text-white text-xs font-semibold uppercase tracking-widest mb-4">
                    Hero Stats
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={labelCls}>Stat 1 Value</label>
                      <input className={inputCls} placeholder="3+"
                        value={pForm.stat1_value || profile?.stat1_value || ''}
                        onChange={e => setPForm({ ...pForm, stat1_value: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Stat 1 Label</label>
                      <input className={inputCls} placeholder="Projects"
                        value={pForm.stat1_label || profile?.stat1_label || ''}
                        onChange={e => setPForm({ ...pForm, stat1_label: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Stat 2 Value</label>
                      <input className={inputCls} placeholder="8.53"
                        value={pForm.stat2_value || profile?.stat2_value || ''}
                        onChange={e => setPForm({ ...pForm, stat2_value: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Stat 2 Label</label>
                      <input className={inputCls} placeholder="CGPA"
                        value={pForm.stat2_label || profile?.stat2_label || ''}
                        onChange={e => setPForm({ ...pForm, stat2_label: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Stat 3 Value</label>
                      <input className={inputCls} placeholder="AI"
                        value={pForm.stat3_value || profile?.stat3_value || ''}
                        onChange={e => setPForm({ ...pForm, stat3_value: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Stat 3 Label</label>
                      <input className={inputCls} placeholder="Focus"
                        value={pForm.stat3_label || profile?.stat3_label || ''}
                        onChange={e => setPForm({ ...pForm, stat3_label: e.target.value })} />
                    </div>
                  </div>
                </div>

                <button onClick={saveProfile} disabled={saving}
                  className="mt-6 flex items-center gap-2 bg-[#4f9cf9] hover:bg-[#6baeff] disabled:opacity-50 text-[#060810] px-6 py-2.5 rounded text-xs uppercase tracking-widest transition-all duration-200">
                  <Save size={13} /> {saving ? 'Saving...' : 'Save Profile'}
                </button>
              </div>
            </div>
          )}

          {/* ── ABOUT TAB ── */}
          {activeTab === 'about' && (
            <div>
              <h2 className="text-white font-bold text-xl mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>About Section</h2>
              <div className={cardCls}>
                <h3 className="text-white text-sm font-semibold mb-4 pb-3 border-b border-[#1e2a3d]">About Text</h3>
                {[
                  { label: 'Opening Statement (italic)', key: 'intro', rows: 2 },
                  { label: 'Main Paragraph', key: 'about_body', rows: 4 },
                  { label: 'Third Paragraph', key: 'about_focus', rows: 3 },
                  { label: 'Education', key: 'education', rows: 1 },
                ].map(f => (
                  <div key={f.key} className="mb-4">
                    <label className={labelCls}>{f.label}</label>
                    <textarea className={inputCls + ' resize-none'} rows={f.rows}
                      value={aForm[f.key] ?? profile?.[f.key] ?? ''}
                      onChange={e => setAForm({ ...aForm, [f.key]: e.target.value })} />
                  </div>
                ))}
                <button onClick={saveAbout} disabled={saving}
                  className="flex items-center gap-2 bg-[#4f9cf9] hover:bg-[#6baeff] disabled:opacity-50 text-[#060810] px-6 py-2.5 rounded text-xs uppercase tracking-widest transition-all duration-200">
                  <Save size={13} /> {saving ? 'Saving...' : 'Save About'}
                </button>
              </div>
            </div>
          )}

          {/* ── PROJECTS TAB ── */}
          {activeTab === 'projects' && (
            <div>
              <h2 className="text-white font-bold text-xl mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>Projects</h2>
              <button onClick={() => setAddingProject(!addingProject)}
                className="flex items-center gap-2 bg-[#00e5a0]/10 border border-[#00e5a0]/25 text-[#00e5a0] text-xs uppercase tracking-widest px-5 py-2.5 rounded transition-all duration-200 hover:bg-[#00e5a0]/15 mb-6">
                {addingProject ? <><X size={13} /> Cancel</> : <><Plus size={13} /> Add New Project</>}
              </button>

              {addingProject && (
                <div className={cardCls}>
                  <h3 className="text-white text-sm font-semibold mb-4 pb-3 border-b border-[#1e2a3d]">New Project</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {[
                      { label: 'Project Name', key: 'name', placeholder: 'My Project' },
                      { label: 'Date', key: 'date', placeholder: 'Jan 2026' },
                      { label: 'GitHub URL', key: 'github_url', placeholder: 'https://github.com/...' },
                      { label: 'Live URL', key: 'live_url', placeholder: 'https://...' },
                      { label: 'Emoji', key: 'emoji', placeholder: '🗂' },
                    ].map(f => (
                      <div key={f.key}>
                        <label className={labelCls}>{f.label}</label>
                        <input className={inputCls} placeholder={f.placeholder}
                          value={npForm[f.key]}
                          onChange={e => setNpForm({ ...npForm, [f.key]: e.target.value })} />
                      </div>
                    ))}
                  </div>
                  <div className="mb-4">
                    <label className={labelCls}>Description</label>
                    <textarea className={inputCls + ' resize-none'} rows={3}
                      placeholder="Short description..."
                      value={npForm.description}
                      onChange={e => setNpForm({ ...npForm, description: e.target.value })} />
                  </div>
                  <div className="mb-4">
                    <label className={labelCls}>Tech Stack (comma separated)</label>
                    <input className={inputCls} placeholder="Python, FastAPI, React..."
                      value={npForm.tech}
                      onChange={e => setNpForm({ ...npForm, tech: e.target.value })} />
                  </div>
                  <div className="mb-5">
                    <label className={labelCls}>Thumbnail Image</label>
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#263350] hover:border-[#4f9cf9] rounded-lg p-6 cursor-pointer transition-all duration-200">
                      {npThumb ? (
                        <img src={URL.createObjectURL(npThumb)} className="h-32 object-cover rounded" alt="thumb" />
                      ) : (
                        <>
                          <span className="text-2xl mb-2">🖼</span>
                          <span className="text-[#4d6280] text-xs uppercase tracking-widest">Click to upload thumbnail</span>
                        </>
                      )}
                      <input type="file" accept="image/*" className="hidden"
                        onChange={e => setNpThumb(e.target.files[0] || null)} />
                    </label>
                  </div>
                  <button onClick={handleAddProject} disabled={saving}
                    className="flex items-center gap-2 bg-[#4f9cf9] hover:bg-[#6baeff] disabled:opacity-50 text-[#060810] px-6 py-2.5 rounded text-xs uppercase tracking-widest transition-all duration-200">
                    <Plus size={13} /> {saving ? 'Adding...' : 'Add Project'}
                  </button>
                </div>
              )}

              {/* Edit Project Form */}
              {editingProject && (
                <div className={cardCls}>
                  <h3 className="text-white text-sm font-semibold mb-4 pb-3 border-b border-[#1e2a3d]">
                    Edit — {editingProject.name}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {[
                      { label: 'Project Name', key: 'name', placeholder: 'My Project' },
                      { label: 'Date', key: 'date', placeholder: 'Jan 2026' },
                      { label: 'GitHub URL', key: 'github_url', placeholder: 'https://github.com/...' },
                      { label: 'Live URL', key: 'live_url', placeholder: 'https://...' },
                      { label: 'Emoji', key: 'emoji', placeholder: '🗂' },
                    ].map(f => (
                      <div key={f.key}>
                        <label className={labelCls}>{f.label}</label>
                        <input className={inputCls} placeholder={f.placeholder}
                          value={editingProject[f.key] || ''}
                          onChange={e => setEditingProject({ ...editingProject, [f.key]: e.target.value })} />
                      </div>
                    ))}
                  </div>
                  <div className="mb-4">
                    <label className={labelCls}>Description</label>
                    <textarea className={inputCls + ' resize-none'} rows={3}
                      placeholder="Short description..."
                      value={editingProject.description || ''}
                      onChange={e => setEditingProject({ ...editingProject, description: e.target.value })} />
                  </div>
                  <div className="mb-4">
                    <label className={labelCls}>Tech Stack (comma separated)</label>
                    <input className={inputCls} placeholder="Python, FastAPI, React..."
                      value={
                        Array.isArray(editingProject.tech)
                          ? editingProject.tech.join(', ')
                          : editingProject.tech || ''
                      }
                      onChange={e => setEditingProject({ ...editingProject, tech: e.target.value })} />
                  </div>
                  <div className="mb-5">
                    <label className={labelCls}>Thumbnail Image</label>
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#263350] hover:border-[#4f9cf9] rounded-lg p-6 cursor-pointer transition-all duration-200">
                      {editThumb ? (
                        <img src={URL.createObjectURL(editThumb)} className="h-32 object-cover rounded" alt="new thumb" />
                      ) : editingProject.thumb_url ? (
                        <img src={editingProject.thumb_url} className="h-32 object-cover rounded" alt="current thumb" />
                      ) : (
                        <>
                          <span className="text-2xl mb-2">🖼</span>
                          <span className="text-[#4d6280] text-xs uppercase tracking-widest">Click to upload thumbnail</span>
                        </>
                      )}
                      <input type="file" accept="image/*" className="hidden"
                        onChange={e => setEditThumb(e.target.files[0] || null)} />
                    </label>
                    {(editThumb || editingProject.thumb_url) && (
                      <button
                        onClick={() => { setEditThumb(null); setEditingProject({ ...editingProject, thumb_url: null }) }}
                        className="mt-2 text-[10px] text-red-400/60 hover:text-red-400 uppercase tracking-widest transition-colors duration-200">
                        ✕ Remove thumbnail
                      </button>
                    )}
                  </div>
                  <div className="flex gap-3">
                    <button onClick={handleUpdateProject} disabled={saving}
                      className="flex items-center gap-2 bg-[#4f9cf9] hover:bg-[#6baeff] disabled:opacity-50 text-[#060810] px-6 py-2.5 rounded text-xs uppercase tracking-widest transition-all duration-200">
                      <Save size={13} /> {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button onClick={() => { setEditingProject(null); setEditThumb(null) }}
                      className="flex items-center gap-2 border border-[#1e2a3d] hover:border-[#263350] text-[#8fa3c0] px-6 py-2.5 rounded text-xs uppercase tracking-widest transition-all duration-200">
                      <X size={13} /> Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Projects List */}
              <div className="flex flex-col gap-3">
                {projects.map(p => (
                  <div key={p.id}
                    className={`bg-[#0c1018] border rounded-xl p-4 flex items-center gap-4 transition-all duration-200 ${
                      editingProject?.id === p.id
                        ? 'border-[#4f9cf9]/40'
                        : 'border-[#1e2a3d] hover:border-[#263350]'
                    }`}>
                    <div className="w-16 h-12 rounded-lg bg-[#141b28] flex items-center justify-center overflow-hidden flex-shrink-0">
                      {p.thumb_url
                        ? <img src={p.thumb_url} className="w-full h-full object-cover" alt={p.name} />
                        : <span className="text-2xl">{p.emoji || '🗂'}</span>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-semibold" style={{ fontFamily: 'Syne, sans-serif' }}>{p.name}</p>
                      <p className="text-[#4d6280] text-xs mt-0.5">{p.date} · {p.tech?.slice(0, 3).join(', ')}{p.tech?.length > 3 ? '...' : ''}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingProject({ ...p })
                          setEditThumb(null)
                          setAddingProject(false)
                        }}
                        className="border border-[#263350] hover:border-[#4f9cf9] text-[#8fa3c0] hover:text-[#4f9cf9] text-xs uppercase tracking-widest px-3 py-2 rounded transition-all duration-200">
                        Edit
                      </button>
                      <button onClick={() => handleDeleteProject(p.id)}
                        className="flex items-center gap-1.5 border border-red-400/30 hover:border-red-400 text-red-400/60 hover:text-red-400 text-xs uppercase tracking-widest px-3 py-2 rounded transition-all duration-200">
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── CONTACT TAB ── */}
          {activeTab === 'contact' && (
            <div>
              <h2 className="text-white font-bold text-xl mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>Contact Info</h2>
              <div className={cardCls}>
                <h3 className="text-white text-sm font-semibold mb-4 pb-3 border-b border-[#1e2a3d]">Contact Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { label: 'Email', key: 'email' },
                    { label: 'Phone', key: 'phone' },
                    { label: 'LinkedIn URL', key: 'linkedin' },
                    { label: 'GitHub URL', key: 'github' },
                  ].map(f => (
                    <div key={f.key}>
                      <label className={labelCls}>{f.label}</label>
                      <input className={inputCls}
                        value={cForm[f.key] ?? profile?.[f.key] ?? ''}
                        onChange={e => setCForm({ ...cForm, [f.key]: e.target.value })} />
                    </div>
                  ))}
                </div>
                <button onClick={saveContact} disabled={saving}
                  className="mt-4 flex items-center gap-2 bg-[#4f9cf9] hover:bg-[#6baeff] disabled:opacity-50 text-[#060810] px-6 py-2.5 rounded text-xs uppercase tracking-widest transition-all duration-200">
                  <Save size={13} /> {saving ? 'Saving...' : 'Save Contact'}
                </button>
              </div>
            </div>
          )}

          {/* ── EDUCATION TAB ── */}
          {activeTab === 'education' && (
            <div>
              <h2 className="text-white font-bold text-xl mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>Education</h2>

              {/* Add Button */}
              <button onClick={() => { setAddingEdu(!addingEdu); setEditingEdu(null) }}
                className="flex items-center gap-2 bg-[#00e5a0]/10 border border-[#00e5a0]/25 text-[#00e5a0] text-xs uppercase tracking-widest px-5 py-2.5 rounded transition-all duration-200 hover:bg-[#00e5a0]/15 mb-6">
                {addingEdu ? <><X size={13} /> Cancel</> : <><Plus size={13} /> Add Education</>}
              </button>

              {/* Add Form */}
              {addingEdu && (
                <div className={cardCls}>
                  <h3 className="text-white text-sm font-semibold mb-4 pb-3 border-b border-[#1e2a3d]">New Education Entry</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {[
                      { label: 'Institution', key: 'institution', placeholder: 'University of Calcutta' },
                      { label: 'Degree', key: 'degree', placeholder: 'B.Tech' },
                      { label: 'Field of Study', key: 'field', placeholder: 'Computer Science' },
                      { label: 'Grade / CGPA', key: 'grade', placeholder: 'CGPA: 8.53' },
                      { label: 'Start Year', key: 'start_year', placeholder: '2023' },
                      { label: 'End Year', key: 'end_year', placeholder: 'Present' },
                      { label: 'Location', key: 'location', placeholder: 'Kolkata, West Bengal' },
                    ].map(f => (
                      <div key={f.key}>
                        <label className={labelCls}>{f.label}</label>
                        <input className={inputCls} placeholder={f.placeholder}
                          value={neForm[f.key]}
                          onChange={e => setNeForm({ ...neForm, [f.key]: e.target.value })} />
                      </div>
                    ))}
                  </div>
                  <div className="mb-4">
                    <label className={labelCls}>Description</label>
                    <textarea className={inputCls + ' resize-none'} rows={3}
                      placeholder="Brief description..."
                      value={neForm.description}
                      onChange={e => setNeForm({ ...neForm, description: e.target.value })} />
                  </div>
                  <button onClick={handleAddEducation}
                    className="flex items-center gap-2 bg-[#4f9cf9] hover:bg-[#6baeff] text-[#060810] px-6 py-2.5 rounded text-xs uppercase tracking-widest transition-all duration-200">
                    <Plus size={13} /> Add Education
                  </button>
                </div>
              )}

              {/* Edit Form */}
              {editingEdu && (
                <div className={cardCls}>
                  <h3 className="text-white text-sm font-semibold mb-4 pb-3 border-b border-[#1e2a3d]">Edit — {editingEdu.institution}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {[
                      { label: 'Institution', key: 'institution' },
                      { label: 'Degree', key: 'degree' },
                      { label: 'Field of Study', key: 'field' },
                      { label: 'Grade / CGPA', key: 'grade' },
                      { label: 'Start Year', key: 'start_year' },
                      { label: 'End Year', key: 'end_year' },
                      { label: 'Location', key: 'location' },
                    ].map(f => (
                      <div key={f.key}>
                        <label className={labelCls}>{f.label}</label>
                        <input className={inputCls}
                          value={editingEdu[f.key] || ''}
                          onChange={e => setEditingEdu({ ...editingEdu, [f.key]: e.target.value })} />
                      </div>
                    ))}
                  </div>
                  <div className="mb-4">
                    <label className={labelCls}>Description</label>
                    <textarea className={inputCls + ' resize-none'} rows={3}
                      value={editingEdu.description || ''}
                      onChange={e => setEditingEdu({ ...editingEdu, description: e.target.value })} />
                  </div>
                  <div className="flex gap-3">
                    <button onClick={handleUpdateEducation}
                      className="flex items-center gap-2 bg-[#4f9cf9] hover:bg-[#6baeff] text-[#060810] px-6 py-2.5 rounded text-xs uppercase tracking-widest transition-all duration-200">
                      <Save size={13} /> Save Changes
                    </button>
                    <button onClick={() => setEditingEdu(null)}
                      className="flex items-center gap-2 border border-[#1e2a3d] hover:border-[#263350] text-[#8fa3c0] px-6 py-2.5 rounded text-xs uppercase tracking-widest transition-all duration-200">
                      <X size={13} /> Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Education List */}
              <div className="flex flex-col gap-3">
                {education.map(edu => (
                  <div key={edu.id}
                    className="bg-[#0c1018] border border-[#1e2a3d] hover:border-[#263350] rounded-xl p-4 flex items-center gap-4 transition-all duration-200">
                    <div className="w-10 h-10 rounded-lg bg-[#141b28] flex items-center justify-center text-xl flex-shrink-0">
                      🎓
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-semibold truncate" style={{ fontFamily: 'Syne, sans-serif' }}>
                        {edu.institution}
                      </p>
                      <p className="text-[#4d6280] text-xs mt-0.5">
                        {edu.degree} {edu.field ? `— ${edu.field}` : ''} · {edu.start_year}–{edu.end_year}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => { setEditingEdu({ ...edu }); setAddingEdu(false) }}
                        className="border border-[#263350] hover:border-[#4f9cf9] text-[#8fa3c0] hover:text-[#4f9cf9] text-xs uppercase tracking-widest px-3 py-2 rounded transition-all duration-200">
                        Edit
                      </button>
                      <button onClick={() => handleDeleteEducation(edu.id)}
                        className="flex items-center gap-1.5 border border-red-400/30 hover:border-red-400 text-red-400/60 hover:text-red-400 text-xs uppercase tracking-widest px-3 py-2 rounded transition-all duration-200">
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── SKILLS TAB ── */}
          {activeTab === 'skills' && (
            <div>
              <h2 className="text-white font-bold text-xl mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>Technical Skills</h2>

              {/* Add Skill Button */}
              <button onClick={() => { setAddingSkill(!addingSkill); setEditingSkill(null) }}
                className="flex items-center gap-2 bg-[#00e5a0]/10 border border-[#00e5a0]/25 text-[#00e5a0] text-xs uppercase tracking-widest px-5 py-2.5 rounded transition-all duration-200 hover:bg-[#00e5a0]/15 mb-6">
                {addingSkill ? <><X size={13} /> Cancel</> : <><Plus size={13} /> Add New Skill</>}
              </button>

              {/* Add Skill Form */}
              {addingSkill && (
                <div className={cardCls}>
                  <h3 className="text-white text-sm font-semibold mb-4 pb-3 border-b border-[#1e2a3d]">New Skill Category</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className={labelCls}>Icon (emoji)</label>
                      <input className={inputCls} placeholder="🧠"
                        value={nsForm.icon}
                        onChange={e => setNsForm({ ...nsForm, icon: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Category Title</label>
                      <input className={inputCls} placeholder="Generative AI & LLMs"
                        value={nsForm.title}
                        onChange={e => setNsForm({ ...nsForm, title: e.target.value })} />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className={labelCls}>Tags (comma separated)</label>
                    <input className={inputCls} placeholder="LangChain, RAG, OpenAI API, ..."
                      value={nsForm.tags}
                      onChange={e => setNsForm({ ...nsForm, tags: e.target.value })} />
                  </div>
                  <button onClick={handleAddSkill}
                    className="flex items-center gap-2 bg-[#4f9cf9] hover:bg-[#6baeff] text-[#060810] px-6 py-2.5 rounded text-xs uppercase tracking-widest transition-all duration-200">
                    <Plus size={13} /> Add Skill
                  </button>
                </div>
              )}

              {/* Edit Skill Form */}
              {editingSkill && (
                <div className={cardCls}>
                  <h3 className="text-white text-sm font-semibold mb-4 pb-3 border-b border-[#1e2a3d]">Edit — {editingSkill.title}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className={labelCls}>Icon (emoji)</label>
                      <input className={inputCls}
                        value={editingSkill.icon}
                        onChange={e => setEditingSkill({ ...editingSkill, icon: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Category Title</label>
                      <input className={inputCls}
                        value={editingSkill.title}
                        onChange={e => setEditingSkill({ ...editingSkill, title: e.target.value })} />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className={labelCls}>Tags (comma separated)</label>
                    <input className={inputCls}
                      value={editingSkill.tags_input}
                      onChange={e => setEditingSkill({ ...editingSkill, tags_input: e.target.value })} />
                  </div>
                  <div className="flex gap-3">
                    <button onClick={handleUpdateSkill}
                      className="flex items-center gap-2 bg-[#4f9cf9] hover:bg-[#6baeff] text-[#060810] px-6 py-2.5 rounded text-xs uppercase tracking-widest transition-all duration-200">
                      <Save size={13} /> Save Changes
                    </button>
                    <button onClick={() => setEditingSkill(null)}
                      className="flex items-center gap-2 border border-[#1e2a3d] hover:border-[#263350] text-[#8fa3c0] px-6 py-2.5 rounded text-xs uppercase tracking-widest transition-all duration-200">
                      <X size={13} /> Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Skills List */}
              <div className="flex flex-col gap-3">
                {skills.map(s => (
                  <div key={s.id}
                    className="bg-[#0c1018] border border-[#1e2a3d] hover:border-[#263350] rounded-xl p-4 flex items-center gap-4 transition-all duration-200">
                    <div className="w-10 h-10 rounded-lg bg-[#141b28] flex items-center justify-center text-xl flex-shrink-0">
                      {s.icon || '🛠'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-semibold" style={{ fontFamily: 'Syne, sans-serif' }}>{s.title}</p>
                      <p className="text-[#4d6280] text-xs mt-0.5">{s.tags?.slice(0, 4).join(', ')}{s.tags?.length > 4 ? '...' : ''}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingSkill({ ...s, tags_input: s.tags?.join(', ') || '' })
                          setAddingSkill(false)
                        }}
                        className="border border-[#263350] hover:border-[#4f9cf9] text-[#8fa3c0] hover:text-[#4f9cf9] text-xs uppercase tracking-widest px-3 py-2 rounded transition-all duration-200">
                        Edit
                      </button>
                      <button onClick={() => handleDeleteSkill(s.id)}
                        className="flex items-center gap-1.5 border border-red-400/30 hover:border-red-400 text-red-400/60 hover:text-red-400 text-xs uppercase tracking-widest px-3 py-2 rounded transition-all duration-200">
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── MESSAGES TAB ── */}
          {activeTab === 'messages' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white font-bold text-xl" style={{ fontFamily: 'Syne, sans-serif' }}>
                  Messages
                  {messages.filter(m => !m.read).length > 0 && (
                    <span className="ml-3 bg-[#4f9cf9] text-[#060810] text-xs font-bold px-2 py-0.5 rounded-full">
                      {messages.filter(m => !m.read).length} unread
                    </span>
                  )}
                </h2>
                <div className="flex gap-3">
                  <button onClick={fetchMessages}
                    className="border border-[#1e2a3d] hover:border-[#263350] text-[#8fa3c0] text-xs uppercase tracking-widest px-4 py-2 rounded transition-all duration-200">
                    ↻ Refresh
                  </button>
                  <button onClick={markAllRead}
                    className="border border-[#00e5a0]/30 hover:border-[#00e5a0] text-[#00e5a0] text-xs uppercase tracking-widest px-4 py-2 rounded transition-all duration-200">
                    ✓ Mark All Read
                  </button>
                </div>
              </div>

              {msgLoading ? (
                <p className="text-[#4d6280] text-sm font-mono">Loading messages...</p>
              ) : messages.length === 0 ? (
                <div className="bg-[#0c1018] border border-[#1e2a3d] rounded-xl p-12 text-center">
                  <p className="text-4xl mb-3">📭</p>
                  <p className="text-[#4d6280] text-sm uppercase tracking-widest">No messages yet</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {messages.map(msg => (
                    <div key={msg.id}
                      className={`relative bg-[#0c1018] border rounded-xl p-5 transition-all duration-200 ${
                        msg.read ? 'border-[#1e2a3d] opacity-70' : 'border-[#4f9cf9]/30 shadow-[0_0_20px_rgba(79,156,249,0.05)]'
                      }`}>
                      {!msg.read && (
                        <span className="absolute top-5 right-5 w-2 h-2 rounded-full bg-[#4f9cf9] shadow-[0_0_8px_#4f9cf9]" />
                      )}
                      <div className="flex items-start gap-4 mb-3">
                        <div className="w-10 h-10 rounded-full bg-[#141b28] border border-[#263350] flex items-center justify-center text-lg flex-shrink-0">
                          {msg.name?.charAt(0)?.toUpperCase() || '?'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm font-semibold" style={{ fontFamily: 'Syne, sans-serif' }}>{msg.name}</p>
                          <p className="text-[#4d6280] text-xs mt-0.5">{msg.email}</p>
                        </div>
                        <p className="text-[#4d6280] text-[10px] uppercase tracking-widest flex-shrink-0">
                          {new Date(msg.created_at).toLocaleDateString('en-IN', {
                            day: 'numeric', month: 'short', year: 'numeric'
                          })}
                        </p>
                      </div>
                      <p className="text-[#8fa3c0] text-sm leading-relaxed mb-4 pl-14">{msg.message}</p>
                      <div className="flex gap-3 pl-14">
                        <button onClick={() => markRead(msg.id, !msg.read)}
                          className={`text-xs uppercase tracking-widest px-3 py-1.5 rounded border transition-all duration-200 ${
                            msg.read
                              ? 'border-[#263350] text-[#4d6280] hover:border-[#4f9cf9] hover:text-[#4f9cf9]'
                              : 'border-[#00e5a0]/30 text-[#00e5a0] hover:border-[#00e5a0]'
                          }`}>
                          {msg.read ? '○ Mark Unread' : '✓ Mark Read'}
                        </button>
                        <a href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(msg.email)}&su=${encodeURIComponent('Re: Your message on my portfolio')}&body=${encodeURIComponent(`Hi ${msg.name},\n\nThank you for reaching out!\n\n`)}`}
                          target="_blank" rel="noreferrer"
                          className="text-xs uppercase tracking-widest px-3 py-1.5 rounded border border-[#263350] text-[#8fa3c0] hover:border-[#4f9cf9] hover:text-[#4f9cf9] transition-all duration-200">
                          ↗ Reply
                        </a>
                        <button onClick={() => deleteMessage(msg.id)}
                          className="text-xs uppercase tracking-widest px-3 py-1.5 rounded border border-red-400/20 text-red-400/50 hover:border-red-400 hover:text-red-400 transition-all duration-200">
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── SECURITY TAB ── */}
          {activeTab === 'security' && (
            <div>
              <h2 className="text-white font-bold text-xl mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>Security</h2>
              <div className={cardCls}>
                <h3 className="text-white text-sm font-semibold mb-4 pb-3 border-b border-[#1e2a3d]">
                  Change Login Credentials
                </h3>
                <p className="text-[#4d6280] text-xs mb-6 leading-relaxed">
                  Credentials are stored securely in Supabase Auth. Enter your current password to make any changes.
                </p>

                <div className="flex flex-col gap-4 max-w-md">

                  {/* Current Password */}
                  <div>
                    <label className={labelCls}>Current Password</label>
                    <div className="relative">
                      <input
                        className={inputCls}
                        type={showSecPass.current ? 'text' : 'password'}
                        placeholder="Enter current password"
                        value={secForm.currentPass}
                        onChange={e => setSecForm({ ...secForm, currentPass: e.target.value })}
                      />
                      <button type="button"
                        onClick={() => setShowSecPass({ ...showSecPass, current: !showSecPass.current })}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4d6280] hover:text-[#8fa3c0] transition-colors duration-200 text-xs uppercase tracking-widest select-none">
                        {showSecPass.current ? 'Hide' : 'Show'}
                      </button>
                    </div>
                  </div>

                  {/* New Email */}
                  <div className="border-t border-[#1e2a3d] pt-4">
                    <label className={labelCls}>New Email</label>
                    <input
                      className={inputCls}
                      type="email"
                      placeholder={`Current: ${session?.user?.email}`}
                      value={secForm.newEmail}
                      onChange={e => setSecForm({ ...secForm, newEmail: e.target.value })}
                    />
                    <p className="text-[#4d6280] text-[11px] mt-1.5">Leave blank to keep current email.</p>
                  </div>

                  {/* New Password */}
                  <div>
                    <label className={labelCls}>New Password</label>
                    <div className="relative">
                      <input
                        className={inputCls}
                        type={showSecPass.newPass ? 'text' : 'password'}
                        placeholder="Min. 6 characters"
                        value={secForm.newPass}
                        onChange={e => setSecForm({ ...secForm, newPass: e.target.value })}
                      />
                      <button type="button"
                        onClick={() => setShowSecPass({ ...showSecPass, newPass: !showSecPass.newPass })}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4d6280] hover:text-[#8fa3c0] transition-colors duration-200 text-xs uppercase tracking-widest select-none">
                        {showSecPass.newPass ? 'Hide' : 'Show'}
                      </button>
                    </div>
                    <p className="text-[#4d6280] text-[11px] mt-1.5">Leave blank to keep current password.</p>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className={labelCls}>Confirm New Password</label>
                    <div className="relative">
                      <input
                        className={inputCls}
                        type={showSecPass.confirm ? 'text' : 'password'}
                        placeholder="Repeat new password"
                        value={secForm.confirmPass}
                        onChange={e => setSecForm({ ...secForm, confirmPass: e.target.value })}
                      />
                      <button type="button"
                        onClick={() => setShowSecPass({ ...showSecPass, confirm: !showSecPass.confirm })}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4d6280] hover:text-[#8fa3c0] transition-colors duration-200 text-xs uppercase tracking-widest select-none">
                        {showSecPass.confirm ? 'Hide' : 'Show'}
                      </button>
                    </div>
                  </div>

                  {/* Submit */}
                  <button onClick={changeCredentials} disabled={saving}
                    className="flex items-center gap-2 bg-[#4f9cf9] hover:bg-[#6baeff] disabled:opacity-50 text-[#060810] px-6 py-2.5 rounded text-xs uppercase tracking-widest transition-all duration-200 mt-2 w-fit">
                    <Shield size={13} /> {saving ? 'Updating...' : 'Update Credentials'}
                  </button>

                </div>

                {/* Security note */}
                <div className="mt-8 bg-[#00e5a0]/5 border border-[#00e5a0]/20 rounded-lg p-4 max-w-md">
                  <p className="text-[#00e5a0] text-xs uppercase tracking-widest mb-1 font-semibold">✓ Secure</p>
                  <p className="text-[#8fa3c0] text-xs leading-relaxed">
                    Your credentials are encrypted and stored in Supabase Auth — never in your code or browser storage.
                  </p>
                </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}