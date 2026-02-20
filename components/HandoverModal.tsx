'use client';

import { Item } from '@/types';
import { returnItem } from '@/app/actions/items';
import { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';

interface HandoverModalProps {
    item: Item;
    onClose: () => void;
}

export default function HandoverModal({ item, onClose }: HandoverModalProps) {
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);
        try {
            await returnItem(item.id, formData);
            onClose(); // Close modal on success
            // Ideally we should show a success toast here
        } catch (error) {
            console.error(error);
            alert('Handover failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl w-full max-w-lg shadow-2xl scale-100 animate-in zoom-in-95 duration-200 border border-gray-100 dark:border-zinc-800">

                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-zinc-800">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">Return Item</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Process handover for <span className="font-semibold text-indigo-600 dark:text-indigo-400">{item.title}</span></p>
                    </div>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors">
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                {/* content */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Student Name</label>
                        <input
                            name="student_name"
                            required
                            className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-zinc-800 border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-zinc-900 focus:ring-0 transition-all outline-none"
                            placeholder="John Doe"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Roll Number</label>
                            <input
                                name="roll_number"
                                required
                                className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-zinc-800 border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-zinc-900 focus:ring-0 transition-all outline-none"
                                placeholder="21CS001"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Contact</label>
                            <input
                                name="contact_info"
                                required
                                className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-zinc-800 border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-zinc-900 focus:ring-0 transition-all outline-none"
                                placeholder="Phone / Email"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Verification Method</label>
                        <div className="relative">
                            <select
                                name="verification_method"
                                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-zinc-800 border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-zinc-900 focus:ring-0 transition-all outline-none appearance-none"
                            >
                                <option value="id_card">College ID Card</option>
                                <option value="device_unlock">Device Unlock Pattern</option>
                                <option value="description_match">Description Match</option>
                                <option value="other">Other</option>
                            </select>
                            <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 flex space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-3 px-4 rounded-xl font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:text-gray-300 dark:hover:bg-zinc-700 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 py-3 px-4 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors flex justify-center items-center"
                        >
                            {loading ? 'Processing...' : (
                                <>
                                    <CheckCircle className="w-4 h-4 mr-2" />
                                    Confirm Return
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
