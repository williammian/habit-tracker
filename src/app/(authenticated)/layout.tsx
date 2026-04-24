import { Providers } from '@/components/Providers';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/login');
  }

  return (
    <Providers>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-md mx-auto px-4 py-6">{children}</main>
      </div>
    </Providers>
  );
}

function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-md mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-800">Habit Tracker</h1>
        <form
          action="/api/auth/signout"
          method="POST"
        >
          <button
            type="submit"
            className="text-sm text-gray-600 hover:text-gray-800"
          >
            Sair
          </button>
        </form>
      </div>
    </header>
  );
}