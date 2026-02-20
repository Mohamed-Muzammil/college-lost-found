import Link from 'next/link';
import { createClient } from '@/utils/supabase/server';
import { logout } from '@/app/actions/auth';

// Actually, I'll use raw Tailwind to avoid assuming a UI library structure.

export default async function Navbar() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    return (
        <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 dark:bg-zinc-900/80 dark:border-zinc-800 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2 group">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                            <span className="text-white font-bold text-sm">LF</span>
                        </div>
                        <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-200">
                            Lost & Found
                        </span>
                    </Link>

                    {/* Actions */}
                    <div className="flex items-center space-x-4">
                        {user ? (
                            <>
                                <Link
                                    href="/admin"
                                    className="hidden md:inline-flex px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors"
                                >
                                    Dashboard
                                </Link>
                                <form action={logout}>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                                    >
                                        Logout
                                    </button>
                                </form>
                            </>
                        ) : (
                            <Link
                                href="/login"
                                className="px-6 py-2 text-sm font-medium text-indigo-600 border border-indigo-200 hover:bg-indigo-50 rounded-full transition-all duration-300 dark:text-indigo-400 dark:border-indigo-800 dark:hover:bg-zinc-800"
                            >
                                Teacher Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
