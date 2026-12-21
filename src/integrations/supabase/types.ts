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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      children: {
        Row: {
          avatar: string
          group_id: string
          id: string
          nickname: string
        }
        ComputedFields: never
        Insert: {
          avatar?: string
          group_id: string
          id?: string
          nickname: string
        }
        Update: {
          avatar?: string
          group_id?: string
          id?: string
          nickname?: string
        }
        Relationships: [
          {
            foreignKeyName: "children_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      collections: {
        Row: {
          amount_kg: number
          id: string
          material: string
          partner_id: string
          reason: string
          status: string
          submission_id: string
        }
        ComputedFields: never
        Insert: {
          amount_kg?: number
          id?: string
          material: string
          partner_id: string
          reason?: string
          status?: string
          submission_id: string
        }
        Update: {
          amount_kg?: number
          id?: string
          material?: string
          partner_id?: string
          reason?: string
          status?: string
          submission_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "collections_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "collections_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: true
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      group_memberships: {
        Row: {
          group_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          group_id: string
          user_id: string
        }
        Update: {
          group_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_memberships_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      groups: {
        Row: {
          id: string
          kind: string
          name: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          kind: string
          name: string
        }
        Update: {
          id?: string
          kind?: string
          name?: string
        }
        Relationships: []
      }
      missions: {
        Row: {
          active: boolean
          id: string
          kind: string
          points: number
          title: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          id: string
          kind: string
          points: number
          title: string
        }
        Update: {
          active?: boolean
          id?: string
          kind?: string
          points?: number
          title?: string
        }
        Relationships: []
      }
      partners: {
        Row: {
          approved: boolean
          id: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved?: boolean
          id?: string
          name: string
          user_id: string
        }
        Update: {
          approved?: boolean
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      points_transactions: {
        Row: {
          amount: number
          child_id: string
          created_at: string
          id: string
          submission_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          child_id: string
          created_at?: string
          id?: string
          submission_id?: string | null
        }
        Update: {
          amount?: number
          child_id?: string
          created_at?: string
          id?: string
          submission_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "points_transactions_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "points_transactions_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: true
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          display_name: string
          id: string
          preferences: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          display_name?: string
          id: string
          preferences?: NonNullable<Json>
        }
        Update: {
          display_name?: string
          id?: string
          preferences?: NonNullable<Json>
        }
        Relationships: []
      }
      redemption_requests: {
        Row: {
          child_id: string
          collection_id: string | null
          created_at: string
          id: string
          offer_id: string
          reason: string
          status: string
        }
        ComputedFields: never
        Insert: {
          child_id: string
          collection_id?: string | null
          created_at?: string
          id?: string
          offer_id: string
          reason?: string
          status?: string
        }
        Update: {
          child_id?: string
          collection_id?: string | null
          created_at?: string
          id?: string
          offer_id?: string
          reason?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "redemption_requests_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "redemption_requests_collection_id_fkey"
            columns: ["collection_id"]
            isOneToOne: false
            referencedRelation: "collections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "redemption_requests_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "reward_offers"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          adult_id: string
          created_at: string
          decision: string
          id: string
          reason: string
          submission_id: string
        }
        ComputedFields: never
        Insert: {
          adult_id: string
          created_at?: string
          decision: string
          id?: string
          reason: string
          submission_id: string
        }
        Update: {
          adult_id?: string
          created_at?: string
          decision?: string
          id?: string
          reason?: string
          submission_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      reward_offers: {
        Row: {
          funded: boolean
          id: string
          kind: string
          partner_id: string | null
          points: number
          sample: boolean
          stock: number
          terms: string
          title: string
        }
        ComputedFields: never
        Insert: {
          funded?: boolean
          id: string
          kind: string
          partner_id?: string | null
          points: number
          sample?: boolean
          stock?: number
          terms: string
          title: string
        }
        Update: {
          funded?: boolean
          id?: string
          kind?: string
          partner_id?: string | null
          points?: number
          sample?: boolean
          stock?: number
          terms?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "reward_offers_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      submissions: {
        Row: {
          child_id: string
          created_at: string
          id: string
          mission_id: string
          note: string
          reason: string
          status: string
        }
        ComputedFields: never
        Insert: {
          child_id: string
          created_at?: string
          id?: string
          mission_id: string
          note: string
          reason?: string
          status?: string
        }
        Update: {
          child_id?: string
          created_at?: string
          id?: string
          mission_id?: string
          note?: string
          reason?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "submissions_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submissions_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          role: string
          user_id: string
        }
        Update: {
          role?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      award_submission: { Args: { s: string }; Returns: undefined }
      configure_offer: {
        Args: { available: number; is_funded: boolean; offer: string }
        Returns: undefined
      }
      confirm_collection: {
        Args: {
          collection: string
          decision: string
          explanation: string
          kilograms: number
        }
        Returns: undefined
      }
      create_child: {
        Args: {
          consent: boolean
          group_kind: string
          group_name: string
          nickname: string
        }
        Returns: string
      }
      has_role: { Args: { r: string }; Returns: boolean }
      manage_partner: {
        Args: { approval: boolean; partner: string }
        Returns: undefined
      }
      owns_child: { Args: { c: string }; Returns: boolean }
      request_reward: {
        Args: { child: string; collection?: string; offer: string }
        Returns: undefined
      }
      review_activity: {
        Args: { decision: string; explanation: string; submission: string }
        Returns: undefined
      }
      review_reward: {
        Args: { decision: string; explanation?: string; request: string }
        Returns: undefined
      }
      submit_mission: {
        Args: {
          child: string
          completion_note: string
          material?: string
          mission: string
          partner?: string
        }
        Returns: string
      }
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
