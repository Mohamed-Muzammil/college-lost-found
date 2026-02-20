import LoginForm from '@/components/LoginForm';
import Link from 'next/link';

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md mb-8 flex justify-center">
                <Link href="/" className="flex items-center space-x-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                        <span className="text-white font-bold text-lg">LF</span>
                    </div>
                    <span className="font-bold text-2xl tracking-tight text-gray-900 dark:text-white">Lost & Found</span>
                </Link>
            </div>
            <LoginForm />
        </div>
    );
}
