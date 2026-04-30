"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { supabase } from '@/lib/supabase';

export default function AdminDashboard() {
    const [products, setProducts] = useState<any[]>([]);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [password, setPassword] = useState('');
    const [isAdding, setIsAdding] = useState(false);
    const [newProduct, setNewProduct] = useState({
        name: '',
        price: '',
        category: 'sneakers',
        badge: '',
        description: '',
        image: ''
    });

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === 'admin123') { // Placeholder for demo
            setIsLoggedIn(true);
        } else {
            alert('Incorrect password');
        }
    };

    const handleAddProduct = (e: React.FormEvent) => {
        e.preventDefault();
        const product = {
            ...newProduct,
            id: Date.now(),
            price: parseInt(newProduct.price),
            image: newProduct.image || '/images/user_uploads/img1.jpg' // Default if empty
        };
        // In a real app, this would be a supabase.from('products').insert()
        alert('Product added successfully (Database sync simulated)');
        setNewProduct({ name: '', price: '', category: 'sneakers', badge: '', description: '', image: '' });
        setIsAdding(false);
    };

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center p-5 font-inter">
                <div className="w-full max-w-md bg-bg-secondary p-10 border border-white/10 rounded-2xl shadow-2xl">
                    <div className="flex justify-center mb-10">
                        <div className="relative h-20 w-20 bg-white p-1 rounded-full border-2 border-accent-gold">
                            <Image src="/images/logo.jpg" alt="Logo" fill className="object-contain" />
                        </div>
                    </div>
                    <h2 className="text-center font-serif text-3xl mb-8">Admin Access</h2>
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Security Key</label>
                            <input 
                                type="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-black/50 border border-white/10 p-4 rounded-lg focus:border-accent-gold outline-none transition-colors"
                                placeholder="••••••••"
                                required 
                            />
                        </div>
                        <button type="submit" className="w-full py-4 bg-accent-gold text-black font-bold uppercase tracking-[2px] rounded-lg hover:bg-white transition-all shadow-xl">
                            Unlock Dashboard
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white font-inter">
            <nav className="border-b border-white/10 py-6 px-[5%] bg-bg-secondary flex justify-between items-center sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <div className="relative h-10 w-10 bg-white p-1 rounded-full border border-accent-gold">
                        <Image src="/images/logo.jpg" alt="Logo" fill className="object-contain" />
                    </div>
                    <h1 className="font-serif text-2xl uppercase tracking-widest">Store <span className="text-accent-gold italic">Admin</span></h1>
                </div>
                <button onClick={() => setIsLoggedIn(false)} className="text-sm uppercase tracking-widest text-gray-500 hover:text-red-500 transition-colors">Logout</button>
            </nav>

            <main className="max-w-[1440px] mx-auto px-[5%] py-12">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="font-serif text-4xl mb-2">Product Management</h2>
                        <p className="text-gray-500">Add, edit, or remove footwear from your global catalog.</p>
                    </div>
                    <button onClick={() => setIsAdding(true)} className="px-8 py-3 bg-accent-gold text-black font-bold uppercase tracking-widest rounded-lg hover:scale-105 transition-transform shadow-lg">
                        + Add New Product
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {/* Placeholder for Product Cards */}
                    <div className="bg-bg-secondary border border-white/10 rounded-xl p-6 hover:border-accent-gold transition-colors group">
                        <div className="relative aspect-[4/5] rounded-lg overflow-hidden mb-6 bg-black">
                            <Image src="/images/user_uploads/img1.jpg" alt="Sample" fill className="object-cover" />
                        </div>
                        <h3 className="font-serif text-xl mb-1 truncate">Nike Air Max Custom</h3>
                        <div className="text-accent-gold font-bold mb-6">₹8,999</div>
                        <div className="flex gap-4">
                            <button className="flex-1 py-2 bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all rounded">Edit</button>
                            <button className="flex-1 py-2 bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all rounded">Delete</button>
                        </div>
                    </div>
                </div>
            </main>

            {/* Add Product Modal */}
            {isAdding && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-5">
                    <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setIsAdding(false)}></div>
                    <div className="relative w-full max-w-2xl bg-bg-secondary border border-white/10 rounded-2xl shadow-2xl p-10 max-h-[90vh] overflow-y-auto">
                        <h2 className="font-serif text-3xl mb-8">Add New <span className="text-accent-gold italic">Product</span></h2>
                        <form onSubmit={handleAddProduct} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-bold">Product Name</label>
                                    <input 
                                        type="text" 
                                        className="w-full bg-black/50 border border-white/10 p-4 rounded-lg focus:border-accent-gold outline-none text-sm"
                                        placeholder="e.g. Jordan 4 Retro"
                                        required
                                        value={newProduct.name}
                                        onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-bold">Price (INR)</label>
                                    <input 
                                        type="number" 
                                        className="w-full bg-black/50 border border-white/10 p-4 rounded-lg focus:border-accent-gold outline-none text-sm"
                                        placeholder="e.g. 15000"
                                        required
                                        value={newProduct.price}
                                        onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-bold">Category</label>
                                    <select 
                                        className="w-full bg-black/50 border border-white/10 p-4 rounded-lg focus:border-accent-gold outline-none text-sm"
                                        value={newProduct.category}
                                        onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                                    >
                                        <option value="sneakers">Sneakers</option>
                                        <option value="shoes">Shoes</option>
                                        <option value="sandals">Sandals</option>
                                        <option value="sliders">Sliders</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-bold">Badge (Optional)</label>
                                    <input 
                                        type="text" 
                                        className="w-full bg-black/50 border border-white/10 p-4 rounded-lg focus:border-accent-gold outline-none text-sm"
                                        placeholder="e.g. New Arrival"
                                        value={newProduct.badge}
                                        onChange={(e) => setNewProduct({...newProduct, badge: e.target.value})}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-bold">Image URL / Local Path</label>
                                <input 
                                    type="text" 
                                    className="w-full bg-black/50 border border-white/10 p-4 rounded-lg focus:border-accent-gold outline-none text-sm"
                                    placeholder="/images/user_uploads/img1.jpg"
                                    value={newProduct.image}
                                    onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-bold">Product Description</label>
                                <textarea 
                                    className="w-full bg-black/50 border border-white/10 p-4 rounded-lg focus:border-accent-gold outline-none text-sm h-32"
                                    placeholder="Brief description of the luxury footwear..."
                                    required
                                    value={newProduct.description}
                                    onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                                ></textarea>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button type="button" onClick={() => setIsAdding(false)} className="flex-1 py-4 bg-white/5 border border-white/10 text-sm font-bold uppercase tracking-widest rounded-lg hover:bg-white/10 transition-all">Cancel</button>
                                <button type="submit" className="flex-1 py-4 bg-accent-gold text-black text-sm font-bold uppercase tracking-widest rounded-lg hover:bg-white transition-all shadow-xl">Confirm & Add</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
