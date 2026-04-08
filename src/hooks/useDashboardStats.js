import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

function startOf(unit) {
  const d = new Date()
  if (unit === 'day') { d.setHours(0,0,0,0); return d }
  if (unit === 'week') { const day = d.getDay(); d.setDate(d.getDate() - (day === 0 ? 6 : day - 1)); d.setHours(0,0,0,0); return d }
  if (unit === 'month') { d.setDate(1); d.setHours(0,0,0,0); return d }
  if (unit === 'year') { d.setMonth(0,1); d.setHours(0,0,0,0); return d }
}

export function useDashboardStats() {
  const [stats, setStats] = useState({ today: 0, week: 0, month: 0, year: 0 })
  const [recentBookings, setRecentBookings] = useState([])
  const [chartData, setChartData] = useState({ week: [], month: [], year: [] })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const now = new Date()
        const todayStart = startOf('day').toISOString()
        const weekStart = startOf('week').toISOString()
        const monthStart = startOf('month').toISOString()
        const yearStart = startOf('year').toISOString()

        const { data: all } = await supabase
          .from('bookings')
          .select('*, guests(*), rooms(*)')
          .gte('check_in_date', yearStart.split('T')[0])
          .order('created_at', { ascending: false })

        const bookings = all || []
        const toDate = (s) => new Date(s + 'T00:00:00')

        const todayStr = now.toISOString().split('T')[0]
        const weekStartStr = startOf('week').toISOString().split('T')[0]
        const monthStartStr = startOf('month').toISOString().split('T')[0]

        setStats({
          today: bookings.filter(b => b.check_in_date === todayStr).length,
          week: bookings.filter(b => b.check_in_date >= weekStartStr).length,
          month: bookings.filter(b => b.check_in_date >= monthStartStr).length,
          year: bookings.length,
        })

        setRecentBookings(bookings.slice(0, 6))

        // Build chart data
        // Week: last 7 days
        const weekDays = Array.from({ length: 7 }, (_, i) => {
          const d = new Date(); d.setDate(d.getDate() - (6 - i))
          return d.toISOString().split('T')[0]
        })
        const weekCounts = weekDays.map(d => bookings.filter(b => b.check_in_date === d).length)

        // Month: days in current month
        const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()
        const monthDays = Array.from({ length: daysInMonth }, (_, i) => {
          const d = new Date(now.getFullYear(), now.getMonth(), i + 1)
          return d.toISOString().split('T')[0]
        })
        const monthCounts = monthDays.map(d => bookings.filter(b => b.check_in_date === d).length)

        // Year: Jan–Dec
        const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
        const yearCounts = months.map((_, i) => {
          return bookings.filter(b => {
            const d = new Date(b.check_in_date)
            return d.getFullYear() === now.getFullYear() && d.getMonth() === i
          }).length
        })

        setChartData({
          week: { labels: weekDays.map(d => new Date(d).toLocaleDateString('en-IN', { weekday: 'short' })), data: weekCounts },
          month: { labels: monthDays.map(d => new Date(d).getDate().toString()), data: monthCounts },
          year: { labels: months, data: yearCounts },
        })
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return { stats, recentBookings, chartData, loading }
}
