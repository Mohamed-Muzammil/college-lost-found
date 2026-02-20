import { createClient } from '@/utils/supabase/server';
import Navbar from '@/components/Navbar';
import AdminDashboard from '@/components/AdminDashboard';
import { redirect } from 'next/navigation';

export default async function AdminPage() {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return redirect('/login');
    }

    // Fetch only lost items for management
    const { data: items } = await supabase
        .from('items')
        .select('*')
        .eq('status', 'lost')
        .order('created_at', { ascending: false });

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
                <header className="mb-12">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Teacher Dashboard</h1>
                    <p className="text-gray-500">Register new items and process returns.</p>
                </header>

                <AdminDashboard initialItems={items || []} />
            </main>
        </div>
    );
}
