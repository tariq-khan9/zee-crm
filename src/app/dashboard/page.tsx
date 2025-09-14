'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useAuth } from '@/components/auth/AuthProvider'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function DashboardPage() {
  const { user } = useAuth()
  const [clientCount, setClientCount] = useState(0)
  const [recentClients, setRecentClients] = useState<Array<{id: string, name: string, email: string, status: string, created_at: string}>>([])

  useEffect(() => {
    if (user) {
      // Fetch client count
      supabase
        .from('clients')
        .select('*', { count: 'exact' })
        .then(({ count }) => setClientCount(count || 0))

      // Fetch recent clients
      supabase
        .from('clients')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5)
        .then(({ data }) => setRecentClients(data || []))
    }
  }, [user])

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here&apos;s what&apos;s happening with your CRM.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Total Clients</CardTitle>
              <CardDescription>Number of clients in your database</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{clientCount}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest client additions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{recentClients.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Link href="/dashboard/clients/new">
                  <Button className="w-full">Add New Client</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Clients</CardTitle>
              <CardDescription>Latest clients added to your CRM</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentClients.length > 0 ? (
                  recentClients.map((client) => (
                    <div key={client.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <div>
                        <p className="font-medium">{client.name}</p>
                        <p className="text-sm text-gray-600">{client.email}</p>
                      </div>
                      <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {client.status}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No clients yet</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Navigation</CardTitle>
              <CardDescription>Quick access to main features</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Link href="/dashboard/clients">
                  <Button variant="outline" className="w-full justify-start">
                    View All Clients
                  </Button>
                </Link>
                <Link href="/dashboard/forms">
                  <Button variant="outline" className="w-full justify-start">
                    Form Submissions
                  </Button>
                </Link>
                {user?.user_metadata?.role === 'admin' && (
                  <Link href="/admin">
                    <Button variant="outline" className="w-full justify-start">
                      Admin Panel
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
