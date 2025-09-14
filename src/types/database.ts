export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          role: 'admin' | 'user'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          role?: 'admin' | 'user'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          role?: 'admin' | 'user'
          created_at?: string
          updated_at?: string
        }
      }
      clients: {
        Row: {
          id: string
          name: string
          email: string
          phone: string | null
          notes: string | null
          status: 'lead' | 'prospect' | 'customer'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          phone?: string | null
          notes?: string | null
          status?: 'lead' | 'prospect' | 'customer'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          phone?: string | null
          notes?: string | null
          status?: 'lead' | 'prospect' | 'customer'
          created_at?: string
          updated_at?: string
        }
      }
      form_submissions: {
        Row: {
          id: string
          form_type: 'contact' | 'rfq' | 'newsletter'
          data: Record<string, unknown>
          created_at: string
        }
        Insert: {
          id?: string
          form_type: 'contact' | 'rfq' | 'newsletter'
          data: Record<string, unknown>
          created_at?: string
        }
        Update: {
          id?: string
          form_type?: 'contact' | 'rfq' | 'newsletter'
          data?: Record<string, unknown>
          created_at?: string
        }
      }
      content: {
        Row: {
          id: string
          page: string
          section: string
          content: string
          updated_at: string
        }
        Insert: {
          id?: string
          page: string
          section: string
          content: string
          updated_at?: string
        }
        Update: {
          id?: string
          page?: string
          section?: string
          content?: string
          updated_at?: string
        }
      }
    }
  }
}
