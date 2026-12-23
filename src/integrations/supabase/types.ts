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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      acuity_events: {
        Row: {
          created_at: string
          created_by: string | null
          event_type: string
          from_score: number | null
          id: string
          institution_id: string
          note: string | null
          occurred_at: string
          patient_id: string
          to_score: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          event_type?: string
          from_score?: number | null
          id?: string
          institution_id: string
          note?: string | null
          occurred_at?: string
          patient_id: string
          to_score?: number | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          event_type?: string
          from_score?: number | null
          id?: string
          institution_id?: string
          note?: string | null
          occurred_at?: string
          patient_id?: string
          to_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "acuity_events_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acuity_events_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_events: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          institution_id: string | null
          metadata: NonNullable<Json>
          occurred_at: string
          result: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          institution_id?: string | null
          metadata?: NonNullable<Json>
          occurred_at?: string
          result?: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          institution_id?: string | null
          metadata?: NonNullable<Json>
          occurred_at?: string
          result?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_events_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_responsibilities: {
        Row: {
          created_at: string
          department: Database["public"]["Enums"]["dept_code"] | null
          id: string
          institution_id: string
          responsibility: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department?: Database["public"]["Enums"]["dept_code"] | null
          id?: string
          institution_id: string
          responsibility: string
          user_id: string
        }
        Update: {
          created_at?: string
          department?: Database["public"]["Enums"]["dept_code"] | null
          id?: string
          institution_id?: string
          responsibility?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_responsibilities_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      gcs_scores: {
        Row: {
          created_at: string
          eye_score: number | null
          id: string
          motor_score: number | null
          patient_id: string
          recorded_at: string
          recorded_by: string | null
          total_score: number | null
          updated_at: string
          verbal_score: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          eye_score?: number | null
          id?: string
          motor_score?: number | null
          patient_id: string
          recorded_at?: string
          recorded_by?: string | null
          total_score?: number | null
          updated_at?: string
          verbal_score?: number | null
        }
        Update: {
          created_at?: string
          eye_score?: number | null
          id?: string
          motor_score?: number | null
          patient_id?: string
          recorded_at?: string
          recorded_by?: string | null
          total_score?: number | null
          updated_at?: string
          verbal_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "gcs_scores_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      institution_policies: {
        Row: {
          active: boolean
          code: string
          created_at: string
          department: Database["public"]["Enums"]["dept_code"] | null
          escalation_pathway: NonNullable<Json>
          id: string
          institution_id: string
          kind: string
          summary: string | null
          title: string
          trigger_expression: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          department?: Database["public"]["Enums"]["dept_code"] | null
          escalation_pathway?: NonNullable<Json>
          id?: string
          institution_id: string
          kind?: string
          summary?: string | null
          title: string
          trigger_expression?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          department?: Database["public"]["Enums"]["dept_code"] | null
          escalation_pathway?: NonNullable<Json>
          id?: string
          institution_id?: string
          kind?: string
          summary?: string | null
          title?: string
          trigger_expression?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "institution_policies_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      institutions: {
        Row: {
          code: string
          created_at: string
          id: string
          name: string
          status: string
          timezone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          name: string
          status?: string
          timezone?: string
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          name?: string
          status?: string
          timezone?: string
          updated_at?: string
        }
        Relationships: []
      }
      medications: {
        Row: {
          created_at: string
          dose: string
          frequency: string
          id: string
          medication_name: string
          next_due: string | null
          patient_id: string
          prescribed_at: string
          prescribed_by: string | null
          route: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dose: string
          frequency: string
          id?: string
          medication_name: string
          next_due?: string | null
          patient_id: string
          prescribed_at?: string
          prescribed_by?: string | null
          route: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          dose?: string
          frequency?: string
          id?: string
          medication_name?: string
          next_due?: string | null
          patient_id?: string
          prescribed_at?: string
          prescribed_by?: string | null
          route?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "medications_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      nursing_capacity: {
        Row: {
          available_minutes: number
          break_minutes: number
          competency_level: string
          created_at: string
          department: Database["public"]["Enums"]["dept_code"]
          employee_id: string
          id: string
          institution_id: string
          notes: string | null
          on_leave: boolean
          responsibility_level: string
          shift: string
          shift_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          available_minutes?: number
          break_minutes?: number
          competency_level?: string
          created_at?: string
          department: Database["public"]["Enums"]["dept_code"]
          employee_id: string
          id?: string
          institution_id: string
          notes?: string | null
          on_leave?: boolean
          responsibility_level?: string
          shift?: string
          shift_date?: string
          updated_at?: string
        }
        Update: {
          available_minutes?: number
          break_minutes?: number
          competency_level?: string
          created_at?: string
          department?: Database["public"]["Enums"]["dept_code"]
          employee_id?: string
          id?: string
          institution_id?: string
          notes?: string | null
          on_leave?: boolean
          responsibility_level?: string
          shift?: string
          shift_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "nursing_capacity_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      nursing_notes: {
        Row: {
          author_id: string | null
          body: string
          created_at: string
          id: string
          note_type: string
          patient_id: string
          recorded_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          body: string
          created_at?: string
          id?: string
          note_type: string
          patient_id: string
          recorded_at?: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          body?: string
          created_at?: string
          id?: string
          note_type?: string
          patient_id?: string
          recorded_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "nursing_notes_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      patient_acuity: {
        Row: {
          acuity_level: string
          complexity_indicators: NonNullable<Json>
          computation_source: string
          created_at: string
          department: Database["public"]["Enums"]["dept_code"] | null
          id: string
          institution_id: string
          mews_current: number | null
          mews_previous: number | null
          mews_previous_at: string | null
          mews_recorded_at: string
          patient_id: string
          recorded_by: string | null
          updated_at: string
          workload_factors: NonNullable<Json>
          workload_level: string
          workload_score: number
        }
        ComputedFields: never
        Insert: {
          acuity_level?: string
          complexity_indicators?: NonNullable<Json>
          computation_source?: string
          created_at?: string
          department?: Database["public"]["Enums"]["dept_code"] | null
          id?: string
          institution_id: string
          mews_current?: number | null
          mews_previous?: number | null
          mews_previous_at?: string | null
          mews_recorded_at?: string
          patient_id: string
          recorded_by?: string | null
          updated_at?: string
          workload_factors?: NonNullable<Json>
          workload_level?: string
          workload_score?: number
        }
        Update: {
          acuity_level?: string
          complexity_indicators?: NonNullable<Json>
          computation_source?: string
          created_at?: string
          department?: Database["public"]["Enums"]["dept_code"] | null
          id?: string
          institution_id?: string
          mews_current?: number | null
          mews_previous?: number | null
          mews_previous_at?: string | null
          mews_recorded_at?: string
          patient_id?: string
          recorded_by?: string | null
          updated_at?: string
          workload_factors?: NonNullable<Json>
          workload_level?: string
          workload_score?: number
        }
        Relationships: [
          {
            foreignKeyName: "patient_acuity_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patient_acuity_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: true
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      patient_assignments: {
        Row: {
          active: boolean
          assigned_at: string
          care_role: string
          created_at: string
          employee_id: string
          ended_at: string | null
          id: string
          institution_id: string
          patient_id: string
          shift: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          assigned_at?: string
          care_role?: string
          created_at?: string
          employee_id: string
          ended_at?: string | null
          id?: string
          institution_id: string
          patient_id: string
          shift?: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          assigned_at?: string
          care_role?: string
          created_at?: string
          employee_id?: string
          ended_at?: string | null
          id?: string
          institution_id?: string
          patient_id?: string
          shift?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "patient_assignments_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patient_assignments_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      patients: {
        Row: {
          admitted_on: string
          age: number
          attending_doctor_id: string | null
          code_status: string
          created_at: string
          created_by: string | null
          dept: Database["public"]["Enums"]["dept_code"]
          discharged_on: string | null
          full_name: string
          history_summary: string | null
          id: string
          institution_id: string | null
          mrn: string
          primary_nurse_id: string | null
          reason_for_admission: string
          room: string | null
          sex: string
          short_note: string | null
          status: Database["public"]["Enums"]["patient_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admitted_on?: string
          age: number
          attending_doctor_id?: string | null
          code_status?: string
          created_at?: string
          created_by?: string | null
          dept: Database["public"]["Enums"]["dept_code"]
          discharged_on?: string | null
          full_name: string
          history_summary?: string | null
          id?: string
          institution_id?: string | null
          mrn: string
          primary_nurse_id?: string | null
          reason_for_admission: string
          room?: string | null
          sex: string
          short_note?: string | null
          status?: Database["public"]["Enums"]["patient_status"]
          updated_at?: string
        }
        Update: {
          admitted_on?: string
          age?: number
          attending_doctor_id?: string | null
          code_status?: string
          created_at?: string
          created_by?: string | null
          dept?: Database["public"]["Enums"]["dept_code"]
          discharged_on?: string | null
          full_name?: string
          history_summary?: string | null
          id?: string
          institution_id?: string | null
          mrn?: string
          primary_nurse_id?: string | null
          reason_for_admission?: string
          room?: string | null
          sex?: string
          short_note?: string | null
          status?: Database["public"]["Enums"]["patient_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "patients_attending_doctor_id_fkey"
            columns: ["attending_doctor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patients_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patients_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patients_primary_nurse_id_fkey"
            columns: ["primary_nurse_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          assigned_dept: Database["public"]["Enums"]["dept_code"] | null
          created_at: string
          full_name: string
          id: string
          institution_id: string | null
          title: string
          updated_at: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_dept?: Database["public"]["Enums"]["dept_code"] | null
          created_at?: string
          full_name?: string
          id: string
          institution_id?: string | null
          title?: string
          updated_at?: string
          username?: string | null
        }
        Update: {
          assigned_dept?: Database["public"]["Enums"]["dept_code"] | null
          created_at?: string
          full_name?: string
          id?: string
          institution_id?: string | null
          title?: string
          updated_at?: string
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduling_assignments: {
        Row: {
          approved_by: string | null
          assigned_by: string | null
          assignment_status: string
          created_at: string
          id: string
          institution_id: string
          run_id: string
          shift_id: string
          staff_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_by?: string | null
          assigned_by?: string | null
          assignment_status?: string
          created_at?: string
          id?: string
          institution_id: string
          run_id: string
          shift_id: string
          staff_id: string
          updated_at?: string
        }
        Update: {
          approved_by?: string | null
          assigned_by?: string | null
          assignment_status?: string
          created_at?: string
          id?: string
          institution_id?: string
          run_id?: string
          shift_id?: string
          staff_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduling_assignments_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_assignments_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_assignments_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_assignments_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "scheduling_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_assignments_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "scheduling_shifts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_assignments_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "scheduling_staff"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduling_conflicts: {
        Row: {
          category: string
          created_at: string
          details: NonNullable<Json>
          id: string
          institution_id: string
          message: string
          resolution: string | null
          resolved: boolean
          resolved_at: string | null
          resolved_by: string | null
          run_id: string
          severity: string
          shift_id: string | null
          staff_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          institution_id: string
          message: string
          resolution?: string | null
          resolved?: boolean
          resolved_at?: string | null
          resolved_by?: string | null
          run_id: string
          severity?: string
          shift_id?: string | null
          staff_id?: string | null
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          institution_id?: string
          message?: string
          resolution?: string | null
          resolved?: boolean
          resolved_at?: string | null
          resolved_by?: string | null
          run_id?: string
          severity?: string
          shift_id?: string | null
          staff_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduling_conflicts_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_conflicts_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_conflicts_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "scheduling_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_conflicts_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "scheduling_shifts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_conflicts_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "scheduling_staff"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduling_decisions: {
        Row: {
          action: string
          approval_status: string
          assignment_id: string | null
          created_at: string
          decided_by: string | null
          id: string
          institution_id: string
          previous_assignment: Json | null
          proposed_assignment: Json | null
          reason: string
          run_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          approval_status?: string
          assignment_id?: string | null
          created_at?: string
          decided_by?: string | null
          id?: string
          institution_id: string
          previous_assignment?: Json | null
          proposed_assignment?: Json | null
          reason: string
          run_id?: string | null
        }
        Update: {
          action?: string
          approval_status?: string
          assignment_id?: string | null
          created_at?: string
          decided_by?: string | null
          id?: string
          institution_id?: string
          previous_assignment?: Json | null
          proposed_assignment?: Json | null
          reason?: string
          run_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "scheduling_decisions_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "scheduling_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_decisions_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_decisions_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_decisions_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "scheduling_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduling_departments: {
        Row: {
          active_status: boolean
          created_at: string
          department_code: Database["public"]["Enums"]["dept_code"]
          department_name: string
          id: string
          institution_id: string
          minimum_staff_required: number
          operating_hours: NonNullable<Json>
          preferred_staff_required: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active_status?: boolean
          created_at?: string
          department_code: Database["public"]["Enums"]["dept_code"]
          department_name: string
          id?: string
          institution_id: string
          minimum_staff_required?: number
          operating_hours?: NonNullable<Json>
          preferred_staff_required?: number
          updated_at?: string
        }
        Update: {
          active_status?: boolean
          created_at?: string
          department_code?: Database["public"]["Enums"]["dept_code"]
          department_name?: string
          id?: string
          institution_id?: string
          minimum_staff_required?: number
          operating_hours?: NonNullable<Json>
          preferred_staff_required?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduling_departments_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduling_leave: {
        Row: {
          approved_by: string | null
          created_at: string
          end_date: string
          id: string
          institution_id: string
          leave_type: string
          reason: string | null
          staff_id: string
          start_date: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_by?: string | null
          created_at?: string
          end_date: string
          id?: string
          institution_id: string
          leave_type: string
          reason?: string | null
          staff_id: string
          start_date: string
          status?: string
          updated_at?: string
        }
        Update: {
          approved_by?: string | null
          created_at?: string
          end_date?: string
          id?: string
          institution_id?: string
          leave_type?: string
          reason?: string | null
          staff_id?: string
          start_date?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduling_leave_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_leave_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_leave_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "scheduling_staff"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduling_policies: {
        Row: {
          active_status: boolean
          config: NonNullable<Json>
          created_at: string
          effective_from: string
          id: string
          institution_id: string
          name: string
          updated_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          active_status?: boolean
          config?: NonNullable<Json>
          created_at?: string
          effective_from?: string
          id?: string
          institution_id: string
          name: string
          updated_at?: string
          version: string
        }
        Update: {
          active_status?: boolean
          config?: NonNullable<Json>
          created_at?: string
          effective_from?: string
          id?: string
          institution_id?: string
          name?: string
          updated_at?: string
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduling_policies_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduling_preferences: {
        Row: {
          created_at: string
          id: string
          institution_id: string
          notes: string | null
          preferred_department: Database["public"]["Enums"]["dept_code"] | null
          preferred_shift_count: number | null
          preferred_shift_types: string[]
          staff_id: string
          unavailable_dates: string[]
          updated_at: string
          weekend_preference: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          institution_id: string
          notes?: string | null
          preferred_department?: Database["public"]["Enums"]["dept_code"] | null
          preferred_shift_count?: number | null
          preferred_shift_types?: string[]
          staff_id: string
          unavailable_dates?: string[]
          updated_at?: string
          weekend_preference?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          institution_id?: string
          notes?: string | null
          preferred_department?: Database["public"]["Enums"]["dept_code"] | null
          preferred_shift_count?: number | null
          preferred_shift_types?: string[]
          staff_id?: string
          unavailable_dates?: string[]
          updated_at?: string
          weekend_preference?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "scheduling_preferences_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_preferences_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: true
            referencedRelation: "scheduling_staff"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduling_requests: {
        Row: {
          created_at: string
          decided_at: string | null
          decided_by: string | null
          end_date: string | null
          id: string
          institution_id: string
          outcome: string | null
          reason: string | null
          request_kind: string
          shift_type: string | null
          staff_id: string
          start_date: string | null
          status: string
          submitted_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          end_date?: string | null
          id?: string
          institution_id: string
          outcome?: string | null
          reason?: string | null
          request_kind: string
          shift_type?: string | null
          staff_id: string
          start_date?: string | null
          status?: string
          submitted_at?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          end_date?: string | null
          id?: string
          institution_id?: string
          outcome?: string | null
          reason?: string | null
          request_kind?: string
          shift_type?: string | null
          staff_id?: string
          start_date?: string | null
          status?: string
          submitted_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduling_requests_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_requests_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_requests_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "scheduling_staff"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduling_runs: {
        Row: {
          algorithm_version: string
          approved_at: string | null
          approved_by: string | null
          created_at: string
          department_id: string
          generated_at: string
          generated_by: string | null
          id: string
          institution_id: string
          published_at: string | null
          roster_period_end: string
          roster_period_start: string
          schedule_snapshot: NonNullable<Json>
          status: string
          summary: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          algorithm_version: string
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          department_id: string
          generated_at?: string
          generated_by?: string | null
          id?: string
          institution_id: string
          published_at?: string | null
          roster_period_end: string
          roster_period_start: string
          schedule_snapshot?: NonNullable<Json>
          status?: string
          summary?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          algorithm_version?: string
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          department_id?: string
          generated_at?: string
          generated_by?: string | null
          id?: string
          institution_id?: string
          published_at?: string | null
          roster_period_end?: string
          roster_period_start?: string
          schedule_snapshot?: NonNullable<Json>
          status?: string
          summary?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduling_runs_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_runs_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "scheduling_departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_runs_generated_by_fkey"
            columns: ["generated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_runs_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduling_shift_history: {
        Row: {
          created_at: string
          department: Database["public"]["Enums"]["dept_code"]
          end_time: string
          hours: number
          id: string
          institution_id: string
          is_night: boolean
          is_weekend: boolean
          shift_date: string
          shift_id: string | null
          shift_type: string
          staff_id: string
          start_time: string
          workload_score: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department: Database["public"]["Enums"]["dept_code"]
          end_time: string
          hours?: number
          id?: string
          institution_id: string
          is_night?: boolean
          is_weekend?: boolean
          shift_date: string
          shift_id?: string | null
          shift_type: string
          staff_id: string
          start_time: string
          workload_score?: number | null
        }
        Update: {
          created_at?: string
          department?: Database["public"]["Enums"]["dept_code"]
          end_time?: string
          hours?: number
          id?: string
          institution_id?: string
          is_night?: boolean
          is_weekend?: boolean
          shift_date?: string
          shift_id?: string | null
          shift_type?: string
          staff_id?: string
          start_time?: string
          workload_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "scheduling_shift_history_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_shift_history_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "scheduling_shifts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_shift_history_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "scheduling_staff"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduling_shifts: {
        Row: {
          created_at: string
          department_id: string
          end_time: string
          id: string
          institution_id: string
          required_nurses: number
          required_rn: number
          required_skill_mix: NonNullable<Json>
          shift_date: string
          shift_type: string
          start_time: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department_id: string
          end_time: string
          id?: string
          institution_id: string
          required_nurses?: number
          required_rn?: number
          required_skill_mix?: NonNullable<Json>
          shift_date: string
          shift_type: string
          start_time: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          department_id?: string
          end_time?: string
          id?: string
          institution_id?: string
          required_nurses?: number
          required_rn?: number
          required_skill_mix?: NonNullable<Json>
          shift_date?: string
          shift_type?: string
          start_time?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduling_shifts_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "scheduling_departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_shifts_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduling_skills: {
        Row: {
          active_status: boolean
          created_at: string
          id: string
          institution_id: string
          skill_code: string
          skill_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active_status?: boolean
          created_at?: string
          id?: string
          institution_id: string
          skill_code: string
          skill_name: string
          updated_at?: string
        }
        Update: {
          active_status?: boolean
          created_at?: string
          id?: string
          institution_id?: string
          skill_code?: string
          skill_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduling_skills_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduling_staff: {
        Row: {
          active_status: boolean
          contracted_hours: number
          created_at: string
          department: Database["public"]["Enums"]["dept_code"]
          employee_code: string
          employment_type: string
          grade: string
          id: string
          institution_id: string
          maximum_hours_per_week: number
          minimum_hours_per_week: number
          name: string
          preferred_shift_types: string[]
          profile_id: string | null
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active_status?: boolean
          contracted_hours?: number
          created_at?: string
          department: Database["public"]["Enums"]["dept_code"]
          employee_code: string
          employment_type?: string
          grade?: string
          id?: string
          institution_id: string
          maximum_hours_per_week?: number
          minimum_hours_per_week?: number
          name: string
          preferred_shift_types?: string[]
          profile_id?: string | null
          role?: string
          updated_at?: string
        }
        Update: {
          active_status?: boolean
          contracted_hours?: number
          created_at?: string
          department?: Database["public"]["Enums"]["dept_code"]
          employee_code?: string
          employment_type?: string
          grade?: string
          id?: string
          institution_id?: string
          maximum_hours_per_week?: number
          minimum_hours_per_week?: number
          name?: string
          preferred_shift_types?: string[]
          profile_id?: string | null
          role?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduling_staff_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_staff_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduling_staff_availability: {
        Row: {
          availability_date: string
          availability_status: string
          available_from: string | null
          available_to: string | null
          created_at: string
          id: string
          institution_id: string
          reason: string | null
          staff_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          availability_date: string
          availability_status?: string
          available_from?: string | null
          available_to?: string | null
          created_at?: string
          id?: string
          institution_id: string
          reason?: string | null
          staff_id: string
          updated_at?: string
        }
        Update: {
          availability_date?: string
          availability_status?: string
          available_from?: string | null
          available_to?: string | null
          created_at?: string
          id?: string
          institution_id?: string
          reason?: string | null
          staff_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduling_staff_availability_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_staff_availability_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "scheduling_staff"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduling_staff_skills: {
        Row: {
          competency_level: string
          created_at: string
          department_authorized: Database["public"]["Enums"]["dept_code"] | null
          expiry_date: string | null
          id: string
          institution_id: string
          skill_id: string
          staff_id: string
          updated_at: string
          verified_status: string
        }
        ComputedFields: never
        Insert: {
          competency_level?: string
          created_at?: string
          department_authorized?:
            | Database["public"]["Enums"]["dept_code"]
            | null
          expiry_date?: string | null
          id?: string
          institution_id: string
          skill_id: string
          staff_id: string
          updated_at?: string
          verified_status?: string
        }
        Update: {
          competency_level?: string
          created_at?: string
          department_authorized?:
            | Database["public"]["Enums"]["dept_code"]
            | null
          expiry_date?: string | null
          id?: string
          institution_id?: string
          skill_id?: string
          staff_id?: string
          updated_at?: string
          verified_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduling_staff_skills_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_staff_skills_skill_id_fkey"
            columns: ["skill_id"]
            isOneToOne: false
            referencedRelation: "scheduling_skills"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduling_staff_skills_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "scheduling_staff"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vitals: {
        Row: {
          created_at: string
          diastolic_bp: number | null
          heart_rate: number | null
          id: string
          patient_id: string
          recorded_at: string
          recorded_by: string | null
          respiratory_rate: number | null
          spo2: number | null
          systolic_bp: number | null
          temperature: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          diastolic_bp?: number | null
          heart_rate?: number | null
          id?: string
          patient_id: string
          recorded_at?: string
          recorded_by?: string | null
          respiratory_rate?: number | null
          spo2?: number | null
          systolic_bp?: number | null
          temperature?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          diastolic_bp?: number | null
          heart_rate?: number | null
          id?: string
          patient_id?: string
          recorded_at?: string
          recorded_by?: string | null
          respiratory_rate?: number | null
          spo2?: number | null
          systolic_bp?: number | null
          temperature?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "vitals_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      workflow_tasks: {
        Row: {
          assigned_to: string | null
          completed_at: string | null
          created_at: string
          department: Database["public"]["Enums"]["dept_code"] | null
          detail: string | null
          due_at: string | null
          id: string
          institution_id: string
          label: string
          patient_id: string | null
          status: string
          task_type: string
          time_sensitive: boolean
          updated_at: string
          weight: number
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string
          department?: Database["public"]["Enums"]["dept_code"] | null
          detail?: string | null
          due_at?: string | null
          id?: string
          institution_id: string
          label: string
          patient_id?: string | null
          status?: string
          task_type: string
          time_sensitive?: boolean
          updated_at?: string
          weight?: number
        }
        Update: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string
          department?: Database["public"]["Enums"]["dept_code"] | null
          detail?: string | null
          due_at?: string | null
          id?: string
          institution_id?: string
          label?: string
          patient_id?: string | null
          status?: string
          task_type?: string
          time_sensitive?: boolean
          updated_at?: string
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "workflow_tasks_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workflow_tasks_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      app_role: "admin" | "doctor" | "nurse" | "lab" | "radiology"
      dept_code:
        | "ed"
        | "icu"
        | "medsurg"
        | "maternity"
        | "cardiac"
        | "labour"
        | "pediatric"
        | "medical"
        | "surgical"
        | "opd"
        | "daycare"
        | "ot"
      patient_status: "stable" | "watch" | "critical"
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
    Enums: {
      app_role: ["admin", "doctor", "nurse", "lab", "radiology"],
      dept_code: [
        "ed",
        "icu",
        "medsurg",
        "maternity",
        "cardiac",
        "labour",
        "pediatric",
        "medical",
        "surgical",
        "opd",
        "daycare",
        "ot",
      ],
      patient_status: ["stable", "watch", "critical"],
    },
  },
} as const
