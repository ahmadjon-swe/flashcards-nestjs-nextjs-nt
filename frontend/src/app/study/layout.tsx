import { AuthProvider } from '@/components/layout/AuthProvider';
import { Navbar } from '@/components/layout/Navbar';

export default function StudyLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 py-10">
        {children}
      </main>
    </AuthProvider>
  );
}
