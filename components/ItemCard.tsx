import { Item } from '@/types';
import Image from 'next/image';
import { MapPin, Calendar, CheckCircle2 } from 'lucide-react'; // Assuming lucide-react is installed as per package.json

interface ItemCardProps {
    item: Item;
    showStatus?: boolean; // If true, show 'Returned' badge if returned
}

export default function ItemCard({ item, showStatus = false }: ItemCardProps) {
    // Use a fallback image if none provided, though DB should have one.
    const imageUrl = item.image_url || 'https://images.unsplash.com/photo-1531297461136-82lw8...'; // Placeholder

    return (
        <div className="group relative bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
            {/* Image Container */}
            <div className="aspect-[4/3] w-full relative overflow-hidden bg-gray-100 dark:bg-zinc-800">
                <Image
                    src={imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {showStatus && item.status === 'returned' && (
                    <div className="absolute top-3 right-3 bg-green-500/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center space-x-1 shadow-lg">
                        <CheckCircle2 size={12} />
                        <span>Returned</span>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {item.title}
                </h3>

                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2 min-h-[2.5rem]">
                    {item.description}
                </p>

                <div className="flex flex-col space-y-2">
                    <div className="flex items-center text-xs text-gray-500 dark:text-gray-500">
                        <MapPin size={14} className="mr-1.5 text-indigo-500" />
                        <span className="truncate">{item.location}</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-500 dark:text-gray-500">
                        <Calendar size={14} className="mr-1.5 text-indigo-500" />
                        <span>{new Date(item.date_found).toLocaleDateString()}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
