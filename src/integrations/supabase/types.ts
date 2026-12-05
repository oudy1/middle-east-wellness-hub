export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      admin_email_allowlist: {
        Row: {
          created_at: string
          email: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
        }
        Update: {
          created_at?: string
          email?: string
        }
        Relationships: []
      }
      app_admins: {
        Row: {
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      chat_conversations: {
        Row: {
          created_at: string
          id: string
          language: string | null
          session_id: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          language?: string | null
          session_id: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          language?: string | null
          session_id?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          role: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      faq_votes: {
        Row: {
          created_at: string
          faq_id: string
          id: string
          language: string | null
          session_id: string | null
          vote: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          faq_id: string
          id?: string
          language?: string | null
          session_id?: string | null
          vote: string
        }
        Update: {
          created_at?: string
          faq_id?: string
          id?: string
          language?: string | null
          session_id?: string | null
          vote?: string
        }
        Relationships: []
      }
      follow_up_leads: {
        Row: {
          city: string | null
          conversation_id: string | null
          created_at: string
          description: string | null
          email: string
          id: string
          language_preference: string | null
          name: string
          opt_in_events: boolean | null
          opt_in_research: boolean | null
          phone: string | null
          province: string | null
          topic: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          conversation_id?: string | null
          created_at?: string
          description?: string | null
          email: string
          id?: string
          language_preference?: string | null
          name: string
          opt_in_events?: boolean | null
          opt_in_research?: boolean | null
          phone?: string | null
          province?: string | null
          topic?: string | null
        }
        Update: {
          city?: string | null
          conversation_id?: string | null
          created_at?: string
          description?: string | null
          email?: string
          id?: string
          language_preference?: string | null
          name?: string
          opt_in_events?: boolean | null
          opt_in_research?: boolean | null
          phone?: string | null
          province?: string | null
          topic?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "follow_up_leads_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      healthcare_worker_history: {
        Row: {
          action: string
          changed_at: string
          changed_by: string | null
          changed_fields: string[] | null
          details: Json | null
          id: string
          new_status: string | null
          old_status: string | null
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          changed_at?: string
          changed_by?: string | null
          changed_fields?: string[] | null
          details?: Json | null
          id?: string
          new_status?: string | null
          old_status?: string | null
          worker_id: string
        }
        Update: {
          action?: string
          changed_at?: string
          changed_by?: string | null
          changed_fields?: string[] | null
          details?: Json | null
          id?: string
          new_status?: string | null
          old_status?: string | null
          worker_id?: string
        }
        Relationships: []
      }
      healthcare_worker_reviews: {
        Row: {
          applicant_notes: string | null
          reverify_reason: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          submitted_by_email: string | null
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          applicant_notes?: string | null
          reverify_reason?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          submitted_by_email?: string | null
          updated_at?: string
          worker_id: string
        }
        Update: {
          applicant_notes?: string | null
          reverify_reason?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          submitted_by_email?: string | null
          updated_at?: string
          worker_id?: string
        }
        Relationships: []
      }
      healthcare_workers: {
        Row: {
          accepting_new_patients: boolean | null
          address: string | null
          city: string
          clinic_name: string | null
          created_at: string
          email: string | null
          full_name: string
          id: string
          languages: string[] | null
          last_verified_at: string | null
          needs_reverification: boolean
          notes: string | null
          phone: string | null
          provider_type: string
          province: string
          published_at: string | null
          source: string | null
          specialty: string | null
          status: string
          status_changed_at: string
          submitted_by_email: string | null
          verified: boolean
          virtual_available: boolean | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          accepting_new_patients?: boolean | null
          address?: string | null
          city: string
          clinic_name?: string | null
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          languages?: string[] | null
          last_verified_at?: string | null
          needs_reverification?: boolean
          notes?: string | null
          phone?: string | null
          provider_type?: string
          province: string
          published_at?: string | null
          source?: string | null
          specialty?: string | null
          status?: string
          status_changed_at?: string
          submitted_by_email?: string | null
          verified?: boolean
          virtual_available?: boolean | null
          website?: string | null
        }
        Update: {
          accepting_new_patients?: boolean | null
          address?: string | null
          city?: string
          clinic_name?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          languages?: string[] | null
          last_verified_at?: string | null
          needs_reverification?: boolean
          notes?: string | null
          phone?: string | null
          provider_type?: string
          province?: string
          published_at?: string | null
          source?: string | null
          specialty?: string | null
          status?: string
          status_changed_at?: string
          submitted_by_email?: string | null
          verified?: boolean
          virtual_available?: boolean | null
          website?: string | null
        }
        Relationships: []
      }
      opportunities: {
        Row: {
          created_at: string
          deadline: string | null
          email: string
          first_name: string
          id: string
          institution: string
          is_paid: string | null
          language: string
          last_name: string
          newsletter: boolean
          phone: string | null
          preferred_background: string | null
          project_description: string
          project_title: string
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          study_website: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deadline?: string | null
          email: string
          first_name: string
          id?: string
          institution: string
          is_paid?: string | null
          language?: string
          last_name: string
          newsletter?: boolean
          phone?: string | null
          preferred_background?: string | null
          project_description: string
          project_title: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          study_website?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          deadline?: string | null
          email?: string
          first_name?: string
          id?: string
          institution?: string
          is_paid?: string | null
          language?: string
          last_name?: string
          newsletter?: boolean
          phone?: string | null
          preferred_background?: string | null
          project_description?: string
          project_title?: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          study_website?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      provider_suggestions: {
        Row: {
          city: string
          contact_info: string | null
          created_at: string
          id: string
          notes: string | null
          provider_name: string
          provider_type: string | null
          province: string
          status: string | null
          submitted_by_email: string | null
          submitted_by_name: string | null
        }
        ComputedFields: never
        Insert: {
          city: string
          contact_info?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          provider_name: string
          provider_type?: string | null
          province: string
          status?: string | null
          submitted_by_email?: string | null
          submitted_by_name?: string | null
        }
        Update: {
          city?: string
          contact_info?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          provider_name?: string
          provider_type?: string | null
          province?: string
          status?: string | null
          submitted_by_email?: string | null
          submitted_by_name?: string | null
        }
        Relationships: []
      }
      research_requests: {
        Row: {
          conversation_id: string | null
          created_at: string
          id: string
          language_preference: string | null
          province: string | null
          question: string
          status: string | null
        }
        ComputedFields: never
        Insert: {
          conversation_id?: string | null
          created_at?: string
          id?: string
          language_preference?: string | null
          province?: string | null
          question: string
          status?: string | null
        }
        Update: {
          conversation_id?: string | null
          created_at?: string
          id?: string
          language_preference?: string | null
          province?: string | null
          question?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "research_requests_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      topic_suggestions: {
        Row: {
          created_at: string
          id: string
          language: string | null
          topic: string
          votes: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          language?: string | null
          topic: string
          votes?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          language?: string | null
          topic?: string
          votes?: number | null
        }
        Relationships: []
      }
      webinar_topic_requests: {
        Row: {
          created_at: string
          description: string | null
          email: string
          id: string
          language: string
          name: string
          topic: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          email: string
          id?: string
          language?: string
          name: string
          topic: string
        }
        Update: {
          created_at?: string
          description?: string | null
          email?: string
          id?: string
          language?: string
          name?: string
          topic?: string
        }
        Relationships: []
      }
    }
    Views: {
      topic_leaderboard: {
        Row: {
          language: string | null
          suggestion_count: number | null
          topic: string | null
          total_votes: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      is_app_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
