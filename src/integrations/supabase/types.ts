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
      agent_lender_products: {
        Row: {
          agent_id: string | null
          created_at: string | null
          end_date: string | null
          id: string
          is_active: boolean | null
          lender_product_id: string | null
          start_date: string | null
        }
        Insert: {
          agent_id?: string | null
          created_at?: string | null
          end_date?: string | null
          id?: string
          is_active?: boolean | null
          lender_product_id?: string | null
          start_date?: string | null
        }
        Update: {
          agent_id?: string | null
          created_at?: string | null
          end_date?: string | null
          id?: string
          is_active?: boolean | null
          lender_product_id?: string | null
          start_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_lender_products_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_lender_products_lender_product_id_fkey"
            columns: ["lender_product_id"]
            isOneToOne: false
            referencedRelation: "lender_products"
            referencedColumns: ["id"]
          },
        ]
      }
      agents: {
        Row: {
          created_at: string | null
          email: string
          id: string
          is_active: boolean | null
          name: string
          phone: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          email: string
          id?: string
          is_active?: boolean | null
          name: string
          phone?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
          is_active?: boolean | null
          name?: string
          phone?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      application_activities: {
        Row: {
          action: string
          application_id: string | null
          created_at: string | null
          from_status: Database["public"]["Enums"]["application_status"] | null
          id: string
          performed_by: string | null
          remarks: string | null
          to_status: Database["public"]["Enums"]["application_status"] | null
        }
        Insert: {
          action: string
          application_id?: string | null
          created_at?: string | null
          from_status?: Database["public"]["Enums"]["application_status"] | null
          id?: string
          performed_by?: string | null
          remarks?: string | null
          to_status?: Database["public"]["Enums"]["application_status"] | null
        }
        Update: {
          action?: string
          application_id?: string | null
          created_at?: string | null
          from_status?: Database["public"]["Enums"]["application_status"] | null
          id?: string
          performed_by?: string | null
          remarks?: string | null
          to_status?: Database["public"]["Enums"]["application_status"] | null
        }
        Relationships: [
          {
            foreignKeyName: "application_activities_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      application_documents: {
        Row: {
          application_id: string | null
          document_type: string | null
          file_path: string | null
          id: string
          status: Database["public"]["Enums"]["document_status"] | null
          uploaded_at: string | null
        }
        Insert: {
          application_id?: string | null
          document_type?: string | null
          file_path?: string | null
          id?: string
          status?: Database["public"]["Enums"]["document_status"] | null
          uploaded_at?: string | null
        }
        Update: {
          application_id?: string | null
          document_type?: string | null
          file_path?: string | null
          id?: string
          status?: Database["public"]["Enums"]["document_status"] | null
          uploaded_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "application_documents_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      applications: {
        Row: {
          agent_id: string | null
          applicant_name: string
          applicant_phone: string
          application_number: string
          created_at: string | null
          id: string
          lender_product_id: string | null
          loan_amount: number | null
          status: Database["public"]["Enums"]["application_status"] | null
          updated_at: string | null
        }
        Insert: {
          agent_id?: string | null
          applicant_name: string
          applicant_phone: string
          application_number: string
          created_at?: string | null
          id?: string
          lender_product_id?: string | null
          loan_amount?: number | null
          status?: Database["public"]["Enums"]["application_status"] | null
          updated_at?: string | null
        }
        Update: {
          agent_id?: string | null
          applicant_name?: string
          applicant_phone?: string
          application_number?: string
          created_at?: string | null
          id?: string
          lender_product_id?: string | null
          loan_amount?: number | null
          status?: Database["public"]["Enums"]["application_status"] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "applications_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_lender_product_id_fkey"
            columns: ["lender_product_id"]
            isOneToOne: false
            referencedRelation: "lender_products"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          code: string
          id: string
          is_active: boolean | null
          name: string
          service_id: string | null
        }
        Insert: {
          code: string
          id?: string
          is_active?: boolean | null
          name: string
          service_id?: string | null
        }
        Update: {
          code?: string
          id?: string
          is_active?: boolean | null
          name?: string
          service_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "categories_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_payouts: {
        Row: {
          agent_id: string | null
          amount: number
          application_id: string | null
          created_at: string | null
          id: string
          payout_date: string | null
          status: string | null
        }
        Insert: {
          agent_id?: string | null
          amount: number
          application_id?: string | null
          created_at?: string | null
          id?: string
          payout_date?: string | null
          status?: string | null
        }
        Update: {
          agent_id?: string | null
          amount?: number
          application_id?: string | null
          created_at?: string | null
          id?: string
          payout_date?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commission_payouts_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commission_payouts_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_rules: {
        Row: {
          commission_type: string | null
          commission_value: number | null
          created_at: string | null
          id: string
          is_active: boolean | null
          lender_product_id: string | null
        }
        Insert: {
          commission_type?: string | null
          commission_value?: number | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          lender_product_id?: string | null
        }
        Update: {
          commission_type?: string | null
          commission_value?: number | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          lender_product_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commission_rules_lender_product_id_fkey"
            columns: ["lender_product_id"]
            isOneToOne: false
            referencedRelation: "lender_products"
            referencedColumns: ["id"]
          },
        ]
      }
      context_permissions: {
        Row: {
          action: string | null
          approval_limit: number | null
          created_at: string | null
          id: string
          lender_product_id: string | null
          role_id: string | null
        }
        Insert: {
          action?: string | null
          approval_limit?: number | null
          created_at?: string | null
          id?: string
          lender_product_id?: string | null
          role_id?: string | null
        }
        Update: {
          action?: string | null
          approval_limit?: number | null
          created_at?: string | null
          id?: string
          lender_product_id?: string | null
          role_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "context_permissions_lender_product_id_fkey"
            columns: ["lender_product_id"]
            isOneToOne: false
            referencedRelation: "lender_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "context_permissions_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          aadhaar: string | null
          address: string | null
          city: string | null
          created_at: string | null
          email: string | null
          id: string
          is_active: boolean | null
          name: string
          pan: string | null
          phone: string
          pincode: string | null
          state: string | null
        }
        Insert: {
          aadhaar?: string | null
          address?: string | null
          city?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          pan?: string | null
          phone: string
          pincode?: string | null
          state?: string | null
        }
        Update: {
          aadhaar?: string | null
          address?: string | null
          city?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          pan?: string | null
          phone?: string
          pincode?: string | null
          state?: string | null
        }
        Relationships: []
      }
      lender_products: {
        Row: {
          code: string
          created_at: string | null
          financial_terms: Json | null
          id: string
          is_active: boolean | null
          lender_id: string | null
          name: string
          product_template_id: string | null
        }
        Insert: {
          code: string
          created_at?: string | null
          financial_terms?: Json | null
          id?: string
          is_active?: boolean | null
          lender_id?: string | null
          name: string
          product_template_id?: string | null
        }
        Update: {
          code?: string
          created_at?: string | null
          financial_terms?: Json | null
          id?: string
          is_active?: boolean | null
          lender_id?: string | null
          name?: string
          product_template_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lender_products_lender_id_fkey"
            columns: ["lender_id"]
            isOneToOne: false
            referencedRelation: "lenders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lender_products_product_template_id_fkey"
            columns: ["product_template_id"]
            isOneToOne: false
            referencedRelation: "product_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      lenders: {
        Row: {
          code: string
          created_at: string | null
          id: string
          is_active: boolean | null
          lender_type: string
          name: string
        }
        Insert: {
          code: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          lender_type: string
          name: string
        }
        Update: {
          code?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          lender_type?: string
          name?: string
        }
        Relationships: []
      }
      product_templates: {
        Row: {
          attributes: Json | null
          category_id: string | null
          code: string
          id: string
          is_active: boolean | null
          name: string
        }
        Insert: {
          attributes?: Json | null
          category_id?: string | null
          code: string
          id?: string
          is_active?: boolean | null
          name: string
        }
        Update: {
          attributes?: Json | null
          category_id?: string | null
          code?: string
          id?: string
          is_active?: boolean | null
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_templates_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string | null
          email: string
          full_name: string | null
          id: string
          phone: string | null
        }
        Insert: {
          created_at?: string | null
          email: string
          full_name?: string | null
          id: string
          phone?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          full_name?: string | null
          id?: string
          phone?: string | null
        }
        Relationships: []
      }
      role_permissions: {
        Row: {
          id: string
          permission: string
          role_id: string | null
        }
        Insert: {
          id?: string
          permission: string
          role_id?: string | null
        }
        Update: {
          id?: string
          permission?: string
          role_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "role_permissions_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
        ]
      }
      roles: {
        Row: {
          created_at: string | null
          id: string
          name: string
          scope: Database["public"]["Enums"]["role_scope"] | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          name: string
          scope?: Database["public"]["Enums"]["role_scope"] | null
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
          scope?: Database["public"]["Enums"]["role_scope"] | null
        }
        Relationships: []
      }
      services: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          name: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
        }
        Relationships: []
      }
      team_members: {
        Row: {
          created_at: string | null
          id: string
          role_id: string | null
          team_id: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          role_id?: string | null
          team_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          role_id?: string | null
          team_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_members_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_members_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      teams: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean | null
          name: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_any_role: {
        Args: {
          _roles: Database["public"]["Enums"]["app_role"][]
          _user_id: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "super_admin" | "admin" | "ops" | "manager" | "agent"
      application_status:
        | "draft"
        | "submitted"
        | "document_verification"
        | "credit_check"
        | "underwriting"
        | "approved"
        | "rejected"
        | "disbursed"
      document_status: "pending" | "verified" | "rejected"
      role_scope: "system" | "team" | "lender"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["super_admin", "admin", "ops", "manager", "agent"],
      application_status: [
        "draft",
        "submitted",
        "document_verification",
        "credit_check",
        "underwriting",
        "approved",
        "rejected",
        "disbursed",
      ],
      document_status: ["pending", "verified", "rejected"],
      role_scope: ["system", "team", "lender"],
    },
  },
} as const
