"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Copy, Check, RefreshCw } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function Hero() {
    const [idea, setIdea] = useState('');
    const [improvedPrompt, setImprovedPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isCopied, setIsCopied] = useState(false);
    const [error, setError] = useState('');

    const handleImprove = async () => {
        if (!idea.trim()) return;

        setIsLoading(true);
        setError('');
        setImprovedPrompt('');

        try {
            const response = await fetch('/api/improve', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ idea }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Something went wrong');
            }

            setImprovedPrompt(data.improvedPrompt);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(improvedPrompt);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    return (
        <section className="relative min-height-[100vh] flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
            {/* Background Blobs */}
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-brand-primary/30 rounded-full mix-blend-screen filter blur-[80px] animate-blob" />
            <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-brand-secondary/30 rounded-full mix-blend-screen filter blur-[80px] animate-blob animation-delay-2000" />
            <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-brand-accent/30 rounded-full mix-blend-screen filter blur-[80px] animate-blob animation-delay-4000" />

            <div className="relative z-10 max-w-4xl w-full text-center space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-4"
                >
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                        Turn your <span className="text-gradient">Vibe</span> <br />
                        into a <span className="text-gradient">Masterpiece</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
                        Write a rough idea of your website, and we'll craft a professional,
                        detailed prompt that brings your vision to life.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="w-full max-w-2xl mx-auto"
                >
                    <div className="glass p-2 rounded-2xl flex flex-col md:flex-row gap-2">
                        <input
                            type="text"
                            value={idea}
                            onChange={(e) => setIdea(e.target.value)}
                            placeholder="e.g., A minimalist coffee shop with a dark theme..."
                            className="flex-1 bg-transparent px-6 py-4 text-white placeholder-gray-500 focus:outline-none text-lg"
                            onKeyDown={(e) => e.key === 'Enter' && handleImprove()}
                        />
                        <button
                            onClick={handleImprove}
                            disabled={isLoading || !idea.trim()}
                            className={cn(
                                "group relative px-8 py-4 rounded-xl font-semibold transition-all duration-300 overflow-hidden",
                                "bg-gradient-to-r from-brand-primary to-brand-secondary text-white",
                                "hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                            )}
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                {isLoading ? (
                                    <RefreshCw className="w-5 h-5 animate-spin" />
                                ) : (
                                    <>
                                        Improve <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                                    </>
                                )}
                            </span>
                        </button>
                    </div>
                    {error && <p className="text-red-400 mt-2 text-sm">{error}</p>}
                </motion.div>

                <AnimatePresence>
                    {improvedPrompt && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="w-full max-w-3xl mx-auto mt-12"
                        >
                            <div className="glass rounded-2xl overflow-hidden text-left">
                                <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                                    <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">Improved Prompt</span>
                                    <button
                                        onClick={handleCopy}
                                        className="p-2 hover:bg-white/10 rounded-lg transition-colors flex items-center gap-2 text-sm text-gray-300"
                                    >
                                        {isCopied ? (
                                            <>
                                                <Check className="w-4 h-4 text-green-400" /> Copied!
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="w-4 h-4" /> Copy
                                            </>
                                        )}
                                    </button>
                                </div>
                                <div className="p-8">
                                    <p className="text-lg leading-relaxed text-gray-200 italic">
                                        "{improvedPrompt}"
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
