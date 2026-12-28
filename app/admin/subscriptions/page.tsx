'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Download, Mail, Phone, MapPin, Calendar, Tag } from 'lucide-react'

interface Subscription {
  id: string
  firstName: string
  lastName?: string // only on sign-ups from before the form was shortened
  email: string
  phone: string
  state: string
  smsConsent?: boolean
  interests: string[]
  submittedAt: string
}

export default function SubscriptionsAdminPage() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [needsLogin, setNeedsLogin] = useState(false)
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')

  useEffect(() => {
    fetchSubscriptions()
  }, [])

  async function fetchSubscriptions() {
    try {
      const response = await fetch('/api/subscriptions')
      if (response.ok) {
        const data = await response.json()
        setSubscriptions(data)
        setError('')
        setNeedsLogin(false)
      } else if (response.status === 401) {
        setNeedsLogin(true)
      } else {
        setError('Failed to load subscriptions')
      }
    } catch (e) {
      setError('No subscriptions found yet')
    } finally {
      setLoading(false)
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoginError('')
    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (!response.ok) {
        setLoginError(response.status === 401 ? 'Invalid password' : 'Could not sign in')
        return
      }
      setPassword('')
      setLoading(true)
      await fetchSubscriptions()
    } catch {
      setLoginError('Could not sign in')
    }
  }

  function exportToCSV() {
    const headers = ['Name', 'Email', 'Phone', 'Texts OK', 'State', 'Interests', 'Date']
    const rows = subscriptions.map(sub => [
      [sub.firstName, sub.lastName].filter(Boolean).join(' '),
      sub.email,
      sub.phone || '',
      sub.smsConsent ? 'Yes' : 'No',
      sub.state || '',
      sub.interests.join('; '),
      new Date(sub.submittedAt).toLocaleDateString()
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `newsletter-subscriptions-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (needsLogin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <form onSubmit={handleLogin} className="w-full max-w-sm bg-white rounded-lg border border-border p-8 space-y-4">
          <h1 className="font-heading text-2xl font-bold text-foreground">Admin sign in</h1>
          <div>
            <label htmlFor="admin-password" className="block text-sm font-medium text-foreground mb-1">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border border-border px-3 py-2"
            />
          </div>
          {loginError && (
            <p role="alert" className="text-sm text-red-600">
              {loginError}
            </p>
          )}
          <Button type="submit" className="w-full">
            Sign in
          </Button>
        </form>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Link href="/newsletter">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="font-heading text-3xl font-bold text-foreground">
                  Newsletter Subscriptions
                </h1>
                <p className="text-muted-foreground mt-1">
                  {subscriptions.length} subscriber{subscriptions.length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            
            {subscriptions.length > 0 && (
              <Button onClick={exportToCSV} variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
            )}
          </div>

          {/* Content */}
          {loading ? (
            <div className="text-center py-12 text-muted-foreground">
              Loading subscriptions...
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">{error}</p>
              <p className="text-sm text-muted-foreground">
                Subscriptions will appear here once someone signs up.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {subscriptions.map((sub) => (
                <div 
                  key={sub.id}
                  className="bg-white rounded-lg border border-border p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="space-y-2">
                      <h3 className="font-heading font-bold text-lg text-foreground">
                        {[sub.firstName, sub.lastName].filter(Boolean).join(' ')}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Mail className="h-4 w-4" />
                          <a href={`mailto:${sub.email}`} className="hover:text-foreground">
                            {sub.email}
                          </a>
                        </span>
                        {sub.phone && (
                          <span className="flex items-center gap-1.5">
                            <Phone className="h-4 w-4" />
                            <a href={`tel:${sub.phone}`} className="hover:text-foreground">
                              {sub.phone}
                            </a>
                            {sub.smsConsent ? '(texts OK)' : '(no texts)'}
                          </span>
                        )}
                        {sub.state && (
                          <span className="flex items-center gap-1.5">
                            <MapPin className="h-4 w-4" />
                            {sub.state}
                          </span>
                        )}
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-4 w-4" />
                          {new Date(sub.submittedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    
                    {sub.interests.length > 0 && (
                      <div className="flex items-center gap-2 flex-wrap">
                        <Tag className="h-4 w-4 text-muted-foreground" />
                        {sub.interests.map((interest) => (
                          <span 
                            key={interest}
                            className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                          >
                            {interest}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
