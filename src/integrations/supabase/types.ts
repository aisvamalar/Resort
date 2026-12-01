export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string
          email: string
          created_at: string
        }
        Insert: {
          id: string
          full_name?: string
          email?: string
          created_at?: string
        }
        Update: {
          id?: string
          full_name?: string
          email?: string
          created_at?: string
        }
      }
      resorts: {
        Row: {
          id: string
          owner_id: string
          resort_name: string
          contact_number: string
          logo_url: string
          currency: string
          created_at: string
        }
        Insert: {
          id?: string
          owner_id?: string
          resort_name?: string
          contact_number?: string
          logo_url?: string
          currency?: string
          created_at?: string
        }
        Update: {
          id?: string
          owner_id?: string
          resort_name?: string
          contact_number?: string
          logo_url?: string
          currency?: string
          created_at?: string
        }
      }
      rooms: {
        Row: {
          id: string
          resort_id: string
          room_number: string
          room_name: string
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          resort_id: string
          room_number: string
          room_name?: string
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          resort_id?: string
          room_number?: string
          room_name?: string
          is_active?: boolean
          created_at?: string
        }
      }
      reservations: {
        Row: {
          id: string
          resort_id: string
          booking_date: string
          guest_name: string
          booking_type: string
          booking_source: string
          ota_platform: string
          ota_commission_type: string
          ota_commission_value: number
          ota_notes: string
          ota_payment_status: string
          room_rent: number
          advance_amount: number
          payment_method: string
          check_in_date: string
          check_out_date: string
          status: string
          notes: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          resort_id: string
          booking_date?: string
          guest_name: string
          booking_type: string
          booking_source: string
          ota_platform?: string
          ota_commission_type?: string
          ota_commission_value?: number
          ota_notes?: string
          ota_payment_status?: string
          room_rent: number
          advance_amount?: number
          payment_method?: string
          check_in_date: string
          check_out_date: string
          status?: string
          notes?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          resort_id?: string
          booking_date?: string
          guest_name?: string
          booking_type?: string
          booking_source?: string
          ota_platform?: string
          ota_commission_type?: string
          ota_commission_value?: number
          ota_notes?: string
          ota_payment_status?: string
          room_rent?: number
          advance_amount?: number
          payment_method?: string
          check_in_date?: string
          check_out_date?: string
          status?: string
          notes?: string
          created_at?: string
          updated_at?: string
        }
      }
      reservation_rooms: {
        Row: {
          id: string
          reservation_id: string
          room_id: string
        }
        Insert: {
          id?: string
          reservation_id: string
          room_id: string
        }
        Update: {
          id?: string
          reservation_id?: string
          room_id?: string
        }
      }
      payments: {
        Row: {
          id: string
          resort_id: string
          reservation_id: string
          payment_date: string
          amount: number
          payment_method: string
          payment_type: string
          notes: string
          created_at: string
        }
        Insert: {
          id?: string
          resort_id: string
          reservation_id: string
          payment_date: string
          amount: number
          payment_method: string
          payment_type: string
          notes?: string
          created_at?: string
        }
        Update: {
          id?: string
          resort_id?: string
          reservation_id?: string
          payment_date?: string
          amount?: number
          payment_method?: string
          payment_type?: string
          notes?: string
          created_at?: string
        }
      }
      expenses: {
        Row: {
          id: string
          resort_id: string
          expense_date: string
          expense_name: string
          category: string
          amount: number
          payment_method: string
          notes: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          resort_id: string
          expense_date: string
          expense_name: string
          category: string
          amount: number
          payment_method: string
          notes?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          resort_id?: string
          expense_date?: string
          expense_name?: string
          category?: string
          amount?: number
          payment_method?: string
          notes?: string
          created_at?: string
          updated_at?: string
        }
      }
      cash_closings: {
        Row: {
          id: string
          resort_id: string
          closing_date: string
          opening_cash: number
          cash_received: number
          cash_expenses: number
          expected_closing_cash: number
          actual_closing_cash: number
          difference: number
          notes: string
          created_at: string
        }
        Insert: {
          id?: string
          resort_id: string
          closing_date: string
          opening_cash?: number
          cash_received?: number
          cash_expenses?: number
          expected_closing_cash?: number
          actual_closing_cash: number
          difference?: number
          notes?: string
          created_at?: string
        }
        Update: {
          id?: string
          resort_id?: string
          closing_date?: string
          opening_cash?: number
          cash_received?: number
          cash_expenses?: number
          expected_closing_cash?: number
          actual_closing_cash?: number
          difference?: number
          notes?: string
          created_at?: string
        }
      }
      daily_expense_notes: {
        Row: {
          id: string
          resort_id: string
          note_date: string
          description: string
          amount: number
          category: string
          payment_method: string
          notes: string
          converted_expense_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          resort_id: string
          note_date: string
          description: string
          amount: number
          category: string
          payment_method?: string
          notes?: string
          converted_expense_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          resort_id?: string
          note_date?: string
          description?: string
          amount?: number
          category?: string
          payment_method?: string
          notes?: string
          converted_expense_id?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      convert_expense_note: {
        Args: {
          note_id: string
          method: string
        }
        Returns: string
      }
      save_reservation: {
        Args: {
          payload: Json
          room_ids: string[]
          record_id?: string
        }
        Returns: string
      }
      owns_resort: {
        Args: {
          r: string
        }
        Returns: boolean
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

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never
