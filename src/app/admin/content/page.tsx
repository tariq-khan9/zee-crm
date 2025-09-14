'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

interface ContentItem {
  id: string
  page: string
  section: string
  content: string
  updated_at: string
}

export default function ContentManagementPage() {
  const [contentItems, setContentItems] = useState<ContentItem[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<string | null>(null)
  const [editForm, setEditForm] = useState({ content: '' })

  useEffect(() => {
    fetchContent()
  }, [])

  const fetchContent = async () => {
    try {
      const { data, error } = await supabase
        .from('content')
        .select('*')
        .order('page, section')

      if (error) throw error
      setContentItems(data || [])
    } catch (error) {
      console.error('Error fetching content:', error)
    } finally {
      setLoading(false)
    }
  }

  const startEdit = (item: ContentItem) => {
    setEditing(item.id)
    setEditForm({ content: item.content })
  }

  const cancelEdit = () => {
    setEditing(null)
    setEditForm({ content: '' })
  }

  const saveEdit = async (id: string) => {
    try {
      const { error } = await supabase
        .from('content')
        .update({ 
          content: editForm.content,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)

      if (error) throw error

      fetchContent()
      setEditing(null)
      setEditForm({ content: '' })
    } catch (error) {
      console.error('Error updating content:', error)
    }
  }

  const groupedContent = contentItems.reduce((acc, item) => {
    if (!acc[item.page]) {
      acc[item.page] = []
    }
    acc[item.page].push(item)
    return acc
  }, {} as Record<string, ContentItem[]>)

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Content Management</h1>
          <p className="text-gray-600">Edit website content and pages</p>
        </div>

        <div className="space-y-8">
          {Object.entries(groupedContent).map(([page, items]) => (
            <Card key={page}>
              <CardHeader>
                <CardTitle className="capitalize">{page} Page</CardTitle>
                <CardDescription>Manage content for the {page} page</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="space-y-2">
                      <Label className="font-medium capitalize">{item.section}</Label>
                      {editing === item.id ? (
                        <div className="space-y-3">
                          <Textarea
                            value={editForm.content}
                            onChange={(e) => setEditForm({ content: e.target.value })}
                            rows={4}
                          />
                          <div className="flex space-x-2">
                            <Button size="sm" onClick={() => saveEdit(item.id)}>
                              Save
                            </Button>
                            <Button size="sm" variant="outline" onClick={cancelEdit}>
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex justify-between items-start">
                          <div className="flex-1 p-3 bg-gray-50 rounded-md">
                            <p className="text-sm">{item.content}</p>
                            <p className="text-xs text-gray-500 mt-2">
                              Last updated: {new Date(item.updated_at).toLocaleString()}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => startEdit(item)}
                            className="ml-3"
                          >
                            Edit
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
