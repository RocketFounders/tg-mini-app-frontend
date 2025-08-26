export interface UserResponse {
  telegram_id: string
  first_name: string
  last_name: string | null
  username: string | null
  language_code: string | null
  is_premium: boolean | null
  photo_url: string | null
  group: UserGroupEnum | null
  timezone: string | null
  instagram: string | null
  telegram_channel: string | null
  website: string | null
  other_social: string | null
  id: number
  created_at: string
}

export interface UserUpdateRequest {
  instagram?: string | null
  telegram_channel?: string | null
  website?: string | null
  other_social?: string | null
}

export enum UserGroupEnum {
  USER = 'user',
  ADMIN = 'admin'
}

export interface ValidationError {
  loc: (string | number)[]
  msg: string
  type: string
}

export interface HTTPValidationError {
  detail: ValidationError[]
}