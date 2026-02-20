'use client';

import { useState } from 'react';
import { analyzeImage } from '@/app/actions/gemini';
import { uploadItem } from '@/app/actions/items';
import { Sparkles, Upload, Loader2, Image as ImageIcon } from 'lucide-react';

export default function UploadForm() {
    const [loading, setLoading] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [preview, setPreview] = useState<string | null>(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Show preview
        const objectUrl = URL.createObjectURL(file);
        setPreview(objectUrl);

        // Analyze with Gemini
        setAnalyzing(true);
        try {
            const formData = new FormData();
            formData.append('file', file);

            const result = await analyzeImage(formData);
            if (result) {
                setTitle(result.title);
                setDescription(result.description);
            }
        } catch (error) {
            console.error('Failed to analyze', error);
            alert('AI Analysis failed, please enter details manually.');
        } finally {
            setAnalyzing(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        // Ensure the controlled inputs are in the form data if they weren't updated in the DOM (though they should be via value prop)
        // Actually standard form submission will pick up the input values if they have `name` attributes.

        try {
            await uploadItem(formData);
            // Reset form
            setPreview(null);
            setTitle('');
            setDescription('');
            (e.target as HTMLFormElement).reset();
            alert('Item uploaded successfully!');
        } catch (error) {
            console.error(error);
            alert('Upload failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-xl border border-gray-100 dark:border-zinc-800 p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center text-gray-900 dark:text-white">
                <Sparkles className="w-6 h-6 mr-2 text-indigo-500" />
                Register New Item
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* File Input & Preview Area */}
                <div className="relative group">
                    <label className={`
            flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300
            ${preview ? 'border-indigo-500 bg-indigo-50/20' : 'border-gray-300 dark:border-zinc-700 hover:border-indigo-400 hover:bg-gray-50 dark:hover:bg-zinc-800/50'}
          `}>
                        {preview ? (
                            <img src={preview} alt="Preview" className="w-full h-full object-contain rounded-xl p-2" />
                        ) : (
                            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-gray-500 dark:text-gray-400">
                                <div className="p-4 rounded-full bg-indigo-50 dark:bg-indigo-900/30 mb-3 group-hover:scale-110 transition-transform duration-300">
                                    <Upload className="w-8 h-8 text-indigo-500" />
                                </div>
                                <p className="mb-2 text-sm"><span className="font-semibold text-indigo-600 dark:text-indigo-400">Click to upload</span> or drag and drop</p>
                                <p className="text-xs">PNG, JPG or WEBP</p>
                            </div>
                        )}
                        <input name="file" type="file" className="hidden" onChange={handleFileChange} accept="image/*" required />
                    </label>
                </div>

                {/* AI Analysis Status */}
                {analyzing && (
                    <div className="flex items-center justify-center p-3 text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl animate-pulse">
                        <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                        <span className="text-sm font-medium">Gemini is analyzing the image...</span>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Item Title</label>
                        <input
                            name="title"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Blue Water Bottle"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-zinc-800 border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-zinc-900 focus:ring-0 transition-all outline-none"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Location Found</label>
                        <input
                            name="location"
                            type="text"
                            placeholder="e.g. Library, 2nd Floor"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-zinc-800 border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-zinc-900 focus:ring-0 transition-all outline-none"
                            required
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                    <textarea
                        name="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Detailed description of the item..."
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-zinc-800 border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-zinc-900 focus:ring-0 transition-all outline-none resize-none"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date Found</label>
                    <input
                        name="date_found"
                        type="date"
                        defaultValue={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-zinc-800 border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-zinc-900 focus:ring-0 transition-all outline-none"
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading || analyzing}
                    className={`
            w-full py-4 px-6 rounded-xl font-bold text-lg text-white transition-all duration-300 shadow-lg
            ${loading || analyzing
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 hover:-translate-y-1 hover:shadow-indigo-500/25'
                        }
          `}
                >
                    {loading ? (
                        <span className="flex items-center justify-center">
                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                            Uploading...
                        </span>
                    ) : 'Register Item'}
                </button>
            </form>
        </div>
    );
}
