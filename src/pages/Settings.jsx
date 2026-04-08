import { useState } from 'react'
import { KeyRound, Sun, Moon, Save, Loader2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

export default function Settings() {
  const { user } = useAuth()
  const { dark, toggle } = useTheme()

  const [hotelName, setHotelName] = useState(() => localStorage.getItem('nh_hotel_name') || 'Natural Heaven')
  const [hotelAddress, setHotelAddress] = useState(() => localStorage.getItem('nh_hotel_address') || 'Bondarwadi, Mahabaleshwar')

  const [defaultRates, setDefaultRates] = useState({
    non_ac_standard: 1000,
    non_ac_deluxe: 1500,
    ac_standard: 2000,
    ac_deluxe: 2500,
  })

  const [pwd, setPwd] = useState({ current: '', newPwd: '', confirm: '' })
  const [saving, setSaving] = useState(false)
  const [changingPwd, setChangingPwd] = useState(false)

  const saveHotel = () => {
    localStorage.setItem('nh_hotel_name', hotelName)
    localStorage.setItem('nh_hotel_address', hotelAddress)
    toast.success('Hotel info saved')
  }

  const saveBulkRates = async () => {
    setSaving(true)
    try {
      for (const [type, rate] of Object.entries(defaultRates)) {
        const { error } = await supabase.from('rooms').update({ base_rate: rate }).eq('room_type', type)
        if (error) throw error
      }
      toast.success('Default rates updated for all rooms')
    } catch (e) {
      toast.error(e.message || 'Failed to update rates')
    } finally {
      setSaving(false)
    }
  }

  const changePassword = async () => {
    if (!pwd.newPwd || pwd.newPwd.length < 6) { toast.error('Password must be at least 6 characters'); return }
    if (pwd.newPwd !== pwd.confirm) { toast.error('Passwords do not match'); return }
    setChangingPwd(true)
    try {
      const { error } = await supabase.auth.updateUser({ password: pwd.newPwd })
      if (error) throw error
      toast.success('Password changed successfully')
      setPwd({ current: '', newPwd: '', confirm: '' })
    } catch (e) {
      toast.error(e.message || 'Failed to change password')
    } finally {
      setChangingPwd(false)
    }
  }

  const rateLabels = {
    non_ac_standard: 'Non-AC Standard',
    non_ac_deluxe: 'Non-AC Deluxe',
    ac_standard: 'AC Standard',
    ac_deluxe: 'AC Deluxe',
  }

  return (
    <div className="page-container max-w-xl">
      <h1 className="font-display text-xl font-semibold mb-5">Settings</h1>

      {/* Hotel Info */}
      <div className="card p-4 mb-4">
        <p className="text-sm font-semibold mb-3">Hotel Information</p>
        <div className="space-y-3">
          <div>
            <label className="label">Hotel Name</label>
            <input className="input-field" value={hotelName} onChange={e => setHotelName(e.target.value)} />
          </div>
          <div>
            <label className="label">Address</label>
            <textarea className="input-field" rows={2} value={hotelAddress} onChange={e => setHotelAddress(e.target.value)} />
          </div>
          <button onClick={saveHotel} className="btn-primary flex items-center gap-2 text-sm">
            <Save size={14} /> Save Info
          </button>
        </div>
      </div>

      {/* Default Rates */}
      <div className="card p-4 mb-4">
        <p className="text-sm font-semibold mb-1">Default Room Rates</p>
        <p className="text-xs mb-3" style={{ color: 'var(--text-muted)' }}>Updates base rate for all existing rooms of each type</p>
        <div className="space-y-2.5">
          {Object.entries(rateLabels).map(([type, label]) => (
            <div key={type} className="flex items-center gap-3">
              <label className="text-sm flex-1">{label}</label>
              <div className="relative w-32">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm" style={{ color: 'var(--text-muted)' }}>₹</span>
                <input
                  type="number"
                  className="input-field pl-7 py-2 text-sm"
                  value={defaultRates[type]}
                  onChange={e => setDefaultRates(r => ({ ...r, [type]: parseFloat(e.target.value) || 0 }))}
                  min="0"
                />
              </div>
            </div>
          ))}
        </div>
        <button onClick={saveBulkRates} disabled={saving} className="btn-primary mt-3 flex items-center gap-2 text-sm">
          {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
          Apply Rates
        </button>
      </div>

      {/* Appearance */}
      <div className="card p-4 mb-4">
        <p className="text-sm font-semibold mb-3">Appearance</p>
        <button onClick={toggle} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
          <span className="text-sm font-medium">Theme</span>
          <div className="flex items-center gap-2">
            <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{dark ? 'Dark' : 'Light'}</span>
            {dark ? <Moon size={16} className="text-brand" /> : <Sun size={16} className="text-brand" />}
          </div>
        </button>
      </div>

      {/* Change Password */}
      <div className="card p-4 mb-4">
        <div className="flex items-center gap-2 mb-3">
          <KeyRound size={16} className="text-brand" />
          <p className="text-sm font-semibold">Change Password</p>
        </div>
        <div className="space-y-2.5">
          <div>
            <label className="label">New Password</label>
            <input type="password" className="input-field" placeholder="Min 6 characters" value={pwd.newPwd} onChange={e => setPwd(p => ({ ...p, newPwd: e.target.value }))} />
          </div>
          <div>
            <label className="label">Confirm Password</label>
            <input type="password" className="input-field" placeholder="Repeat new password" value={pwd.confirm} onChange={e => setPwd(p => ({ ...p, confirm: e.target.value }))} />
          </div>
          <button onClick={changePassword} disabled={changingPwd} className="btn-primary flex items-center gap-2 text-sm">
            {changingPwd && <Loader2 size={14} className="animate-spin" />}
            Change Password
          </button>
        </div>
      </div>

      {/* About */}
      <div className="card p-4">
        <p className="text-sm font-semibold mb-2">About</p>
        <div className="space-y-1 text-sm" style={{ color: 'var(--text-muted)' }}>
          <p>App: Natural Heaven Hotel Manager</p>
          <p>Version: 1.0.0</p>
          <p>Logged in as: {user?.email}</p>
        </div>
      </div>
    </div>
  )
}
