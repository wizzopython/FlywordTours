import { useCallback, useEffect, useMemo, useState } from 'react'
import { Download, LogOut, RefreshCw, Trash2 } from 'lucide-react'
import Button from '../components/Button.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'
import { links, site } from '../data/site.js'
import { download, toCsv } from './export.js'

const labels = { new: 'New', contacted: 'Contacted', closed: 'Closed' }
const messages = {
  password: 'That password is not correct.',
  attempts: 'Too many attempts. Try again in 15 minutes.',
  setup: 'Set ADMIN_PASSWORD (at least 12 characters) on the server first.',
  storage: 'The enquiry storage is not available. Check that the Blob store is connected.',
  network: 'Could not reach the server. Check your connection and try again.',
}

async function api(path, method = 'GET', body) {
  let response
  try {
    response = await fetch(`/api/admin/${path}`, {
      method, ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
    })
  } catch { throw new Error('network') }
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error ?? 'network')
  return data
}

const formatDate = (value, options) => new Date(value).toLocaleString('en-GB', options)
const replyUrl = ({ name, phone, service }) =>
  `${links.whatsapp}${phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello ${name}, this is Flyworld. Thank you for your enquiry about ${service}.`)}`

function Brand() {
  return <div className="admin-brand"><img src={site.logo} alt="" width="48" height="48" /><h1>Flyworld enquiries</h1></div>
}

function Login({ onSignedIn }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(event) {
    event.preventDefault()
    const password = new FormData(event.currentTarget).get('password')
    setBusy(true)
    setError('')
    try {
      await api('session', 'POST', { password })
      onSignedIn()
    } catch (problem) {
      setError(messages[problem.message] ?? messages.network)
      setBusy(false)
    }
  }
  return (
    <main className="admin-login">
      <Brand />
      <form onSubmit={submit}>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required aria-describedby="login-error" />
        </div>
        <p id="login-error" className="field-error" role="alert">{error}</p>
        <Button type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</Button>
      </form>
    </main>
  )
}

function Enquiry({ item, busy, onStatus, onRemove }) {
  return (
    <li className="enquiry">
      <div className="enquiry-head">
        <div><h2>{item.name}</h2><p>{item.phone}</p></div>
        <span className={`status status--${item.status}`}>{labels[item.status]}</span>
      </div>
      <dl>
        <div><dt>Service</dt><dd>{item.service}</dd></div>
        <div><dt>Travel date</dt><dd>{item.travelDate ? formatDate(`${item.travelDate}T00:00`, { dateStyle: 'medium' }) : 'Not given'}</dd></div>
        <div><dt>Received</dt><dd>{formatDate(item.submittedAt, { dateStyle: 'medium', timeStyle: 'short' })}</dd></div>
      </dl>
      {item.message && <p className="enquiry-message">{item.message}</p>}
      <div className="enquiry-actions">
        <Button href={replyUrl(item)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />Reply</Button>
        <select aria-label={`Status for ${item.name}`} value={item.status} disabled={busy} onChange={(event) => onStatus(item, event.target.value)}>
          {Object.entries(labels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <button type="button" className="icon-button" disabled={busy} aria-label={`Delete enquiry from ${item.name}`} title="Delete" onClick={() => onRemove(item)}><Trash2 size={19} aria-hidden="true" /></button>
      </div>
    </li>
  )
}

export default function Admin() {
  const [view, setView] = useState('loading')
  const [data, setData] = useState({ enquiries: [], total: 0 })
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')

  const fail = useCallback((problem) => {
    if (problem.message === 'session') setView('login')
    else setError(messages[problem.message] ?? 'That change was not saved. Refresh and try again.')
  }, [])

  const load = useCallback(async () => {
    setBusy('all')
    setError('')
    try {
      setData(await api('enquiries'))
      setView('list')
    } catch (problem) {
      if (problem.message !== 'session') setView('list')
      fail(problem)
    } finally { setBusy('') }
  }, [fail])

  useEffect(() => { load() }, [load])

  async function change(id, action) {
    setBusy(id)
    setError('')
    try { await action() } catch (problem) { fail(problem) } finally { setBusy('') }
  }
  const updateStatus = ({ id }, status) => change(id, async () => {
    const { enquiry } = await api('enquiries', 'PATCH', { id, status })
    setData((old) => ({ ...old, enquiries: old.enquiries.map((item) => item.id === id ? enquiry : item) }))
  })
  function remove({ id, name }) {
    if (!window.confirm(`Delete the enquiry from ${name}? This cannot be undone.`)) return
    change(id, async () => {
      await api('enquiries', 'DELETE', { id })
      setData((old) => ({ total: old.total - 1, enquiries: old.enquiries.filter((item) => item.id !== id) }))
    })
  }
  async function signOut() {
    try {
      await api('session', 'DELETE')
      setData({ enquiries: [], total: 0 })
      setView('login')
    } catch (problem) { fail(problem) }
  }

  const { enquiries, total } = data
  const shown = useMemo(() => {
    const words = query.trim().toLowerCase()
    return enquiries.filter((item) => (filter === 'all' || item.status === filter)
      && (!words || [item.name, item.phone, item.service, item.message].join(' ').toLowerCase().includes(words)))
  }, [enquiries, filter, query])

  if (view === 'loading') return <p className="admin-empty" role="status">Loading…</p>
  if (view === 'login') return <Login onSignedIn={load} />
  const day = new Date().toISOString().slice(0, 10)
  return (
    <div className="admin wrap">
      <header className="admin-header">
        <Brand />
        <div>
          <Button variant="outline" disabled={busy === 'all'} onClick={load}><RefreshCw size={17} aria-hidden="true" />Refresh</Button>
          <Button variant="outline" onClick={signOut}><LogOut size={17} aria-hidden="true" />Sign out</Button>
        </div>
      </header>
      <main>
        <div className="admin-filters" role="group" aria-label="Filter by status">
          {Object.entries({ all: 'All', ...labels }).map(([value, label]) => (
            <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>
              <strong>{value === 'all' ? enquiries.length : enquiries.filter(({ status }) => status === value).length}</strong>{label}
            </button>
          ))}
        </div>
        <div className="admin-tools">
          <input type="search" aria-label="Search enquiries" placeholder="Search name, phone or service" value={query} onChange={(event) => setQuery(event.target.value)} />
          <Button variant="outline" disabled={!shown.length} onClick={() => download(`flyworld-enquiries-${day}.json`, 'application/json', JSON.stringify(shown, null, 2))}><Download size={17} aria-hidden="true" />JSON</Button>
          <Button variant="outline" disabled={!shown.length} onClick={() => download(`flyworld-enquiries-${day}.csv`, 'text/csv', toCsv(shown))}><Download size={17} aria-hidden="true" />Excel (CSV)</Button>
        </div>
        {error && <p className="admin-error" role="alert">{error}</p>}
        {total > enquiries.length && <p className="admin-note">Showing the newest {enquiries.length} of {total} enquiries.</p>}
        {shown.length
          ? <ul className="enquiries">{shown.map((item) => <Enquiry key={item.id} item={item} busy={busy === item.id} onStatus={updateStatus} onRemove={remove} />)}</ul>
          : !error && <p className="admin-empty">{enquiries.length ? 'No enquiries match this view.' : 'No enquiries yet. New ones from the website will appear here.'}</p>}
      </main>
    </div>
  )
}
