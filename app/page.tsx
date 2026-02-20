import { createClient } from '@/utils/supabase/server';
import Navbar from '@/components/Navbar';
import ItemCard from '@/components/ItemCard';
import { Item } from '@/types';

export default async function Home() {
  const supabase = await createClient();
  const { data: items } = await supabase
    .from('items')
    .select('*')
    .eq('status', 'lost')
    .order('created_at', { ascending: false });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-indigo-800 to-gray-900 dark:from-white dark:via-indigo-200 dark:to-gray-400 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            College Lost & Found
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Did you lose something? Check the gallery below. Items are updated in real-time by the faculty.
          </p>
        </header>

        {items && items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item: Item, index: number) => (
              <div key={item.id} className="animate-in fade-in slide-in-from-bottom-8 duration-700" style={{ animationDelay: `${index * 100}ms` }}>
                <ItemCard item={item} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-block p-6 rounded-full bg-indigo-50 dark:bg-zinc-900 mb-4">
              <p className="text-4xl">🎉</p>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Nothing Lost Right Now!</h3>
            <p className="text-gray-500 dark:text-gray-400 mt-2">The campus is safe and secure.</p>
          </div>
        )}
      </main>
    </div>
  );
}
