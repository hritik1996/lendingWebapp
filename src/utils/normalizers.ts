import type { User } from '../types/api'

// Normalize backend user shape (snake_case) to frontend shape (camelCase)
export function normalizeUser(raw: any): User {
  if (!raw) {
    return {
      id: '',
      email: '',
      firstName: '',
      lastName: '',
      role: 'INFLUENCER',
      isEmailVerified: false,
      createdAt: ''
    }
  }

  const firstName = raw.firstName ?? raw.first_name ?? ''
  const lastName = raw.lastName ?? raw.last_name ?? ''

  const user: User = {
    id: raw.id ?? raw.userId ?? raw._id ?? '',
    email: raw.email ?? '',
    firstName,
    lastName,
    companyName: raw.companyName ?? raw.company_name ?? undefined,
    phone: raw.phone ?? raw.mobile ?? undefined,
    role: (raw.role ?? raw.user_role ?? 'INFLUENCER') as User['role'],
    isEmailVerified: raw.isEmailVerified ?? raw.is_email_verified ?? raw.emailVerified ?? false,
    bio: raw.bio ?? undefined,
    website: raw.website ?? undefined,
    profilePicture: raw.profilePicture ?? raw.profile_picture ?? raw.avatar ?? undefined,
    createdAt: raw.createdAt ?? raw.created_at ?? new Date().toISOString(),
    updatedAt: raw.updatedAt ?? raw.updated_at ?? undefined,
  }

  return user
}


