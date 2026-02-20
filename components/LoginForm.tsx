'use client';

import { login } from '@/app/actions/auth';
import { useSearchParams } from 'next/navigation';

export default function LoginForm() {
    const searchParams = useSearchParams();
    const message = searchParams.get('message');

    return (
        <div className="w-full max-w-md mx-auto bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-2xl border border-gray-100 dark:border-zinc-800">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Welcome Back</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">Sign in to manage lost items</p>
            </div>

            <form action={login} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
                    <input
                        name="email"
                        type="email"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-zinc-800 border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-zinc-900 focus:ring-0 transition-all duration-300 outline-none text-gray-900 dark:text-white placeholder-gray-400"
                        placeholder="teacher@college.edu"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password</label>
                    <input
                        name="password"
                        type="password"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-zinc-800 border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-zinc-900 focus:ring-0 transition-all duration-300 outline-none text-gray-900 dark:text-white placeholder-gray-400"
                        placeholder="••••••••"
                    />
                </div>

                {message && (
                    <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm text-center font-medium animate-pulse">
                        {message}
                    </div>
                )}

                <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-indigo-500/25 ring-2 ring-transparent hover:ring-indigo-500/50"
                >
                    Sign In
                </button>
            </form>
        </div>
    );
}
