'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';

const NAV = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/cards', label: 'My Cards' },
  { href: '/study', label: 'Study' },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <nav className="sticky top-0 z-40 bg-paper-cream border-b-2 border-ink">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-2 shrink-0">
          <div className="w-6 h-6 bg-ink flex items-center justify-center">
            <span className="text-paper text-xs font-bold">F</span>
          </div>
          <span className="font-display font-bold text-ink text-lg">Flashcards</span>
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                pathname.startsWith(href)
                  ? 'bg-ink text-paper'
                  : 'text-ink-muted hover:text-ink hover:bg-paper-warm'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* User */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden sm:block text-xs font-mono text-ink-muted truncate max-w-[160px]">
            {user?.email}
          </span>
          <button
            onClick={handleLogout}
            className="px-3 py-1.5 text-sm font-medium border-2 border-ink text-ink hover:bg-ink hover:text-paper transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
