'use client';

import { Item } from '@/types';
import UploadForm from './UploadForm';
import HandoverModal from './HandoverModal';
import ItemCard from './ItemCard';
import { useState } from 'react';
import { LayoutDashboard, CheckCircle2, Search } from 'lucide-react';

interface AdminDashboardProps {
    initialItems: Item[];
}

export default function AdminDashboard({ initialItems }: AdminDashboardProps) {
    const [selectedItem, setSelectedItem] = useState<Item | null>(null);
    const [items] = useState<Item[]>(initialItems);
    // Note: For real-time updates or revalidation, we rely on the server revalidating the page. 
    // Since this is a client component receiving props from a server component, 
    // a refresh (router.refresh()) is needed to see new items if we don't handle state locally fully.
    // But for this scaffold, simple prop passing is okay. 
    // However, UploadForm does revalidatePath, so the page should reload and update props.

    return (
        <div className="space-y-12">
            {/* Upload Section */}
            <section>
                <UploadForm />
            </section>

            {/* Management Section */}
            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                        <LayoutDashboard className="w-6 h-6 mr-2 text-indigo-500" />
                        Manage Lost Items
                    </h2>
                    <span className="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 py-1 px-3 rounded-full text-sm font-medium">
                        {items.length} Active
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((item) => (
                        <div key={item.id} className="relative group">
                            <ItemCard item={item} />

                            {/* Admin Overlay Actions */}
                            <div className="absolute inset-0 bg-white/90 dark:bg-black/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 rounded-2xl">
                                <button
                                    onClick={() => setSelectedItem(item)}
                                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transform hover:-translate-y-1 transition-all flex items-center"
                                >
                                    <CheckCircle2 className="w-5 h-5 mr-2" />
                                    Return Item
                                </button>
                            </div>
                        </div>
                    ))}

                    {items.length === 0 && (
                        <div className="col-span-full py-12 text-center bg-white dark:bg-zinc-900 rounded-2xl border-2 border-dashed border-gray-200 dark:border-zinc-800">
                            <p className="text-gray-500">No active lost items found.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Modal */}
            {selectedItem && (
                <HandoverModal
                    item={selectedItem}
                    onClose={() => setSelectedItem(null)}
                />
            )}
        </div>
    );
}
