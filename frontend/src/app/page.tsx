import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export default function RootPage() {
  const hasToken = cookies().has('access_token');
  redirect(hasToken ? '/dashboard' : '/login');
}
