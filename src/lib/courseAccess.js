// Per-course availability by signed-in account.
// Maldovian is private to a single account; every other course is public.
// This is a UI/access gate (course content still ships in the client
// bundle), keyed off the Supabase user's email.
export const MALDOVIAN_ALLOWED_EMAIL = 'shellartists@gmail.com'

export function canAccessCourse(courseId, email) {
  if (courseId !== 'maldovian') return true
  return typeof email === 'string' && email.trim().toLowerCase() === MALDOVIAN_ALLOWED_EMAIL
}
