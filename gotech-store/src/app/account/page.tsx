'use client';

import React, { useState, useEffect } from 'react';
import { User, Package, Settings, LogOut, Heart, Bell, Save, X, Edit3, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import Link from 'next/link';

type Tab = 'profile' | 'orders' | 'wishlist' | 'settings';

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

const defaultProfile: UserProfile = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  phone: '+91 98765 43210',
};

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [editForm, setEditForm] = useState<UserProfile>(defaultProfile);
  const [isMounted, setIsMounted] = useState(false);
  const { cart, removeFromCart } = useCart();

  // Notification preference states
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [promos, setPromos] = useState(false);

  // Load profile from localStorage on mount
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsMounted(true);
      const saved = localStorage.getItem('gotech_profile');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setProfile(parsed);
          setEditForm(parsed);
        } catch (error) {
          console.error('Failed to parse profile', error);
        }
      }
      const savedPrefs = localStorage.getItem('gotech_prefs');
      if (savedPrefs) {
        try {
          const prefs = JSON.parse(savedPrefs);
          setOrderUpdates(prefs.orderUpdates ?? true);
          setPromos(prefs.promos ?? false);
        } catch {
          // Ignore malformed saved preferences.
        }
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  // Save profile
  const handleSave = () => {
    setProfile(editForm);
    localStorage.setItem('gotech_profile', JSON.stringify(editForm));
    setIsEditing(false);
  };

  // Cancel editing
  const handleCancel = () => {
    setEditForm(profile);
    setIsEditing(false);
  };

  // Save preferences
  const toggleOrderUpdates = () => {
    const next = !orderUpdates;
    setOrderUpdates(next);
    localStorage.setItem('gotech_prefs', JSON.stringify({ orderUpdates: next, promos }));
  };
  const togglePromos = () => {
    const next = !promos;
    setPromos(next);
    localStorage.setItem('gotech_prefs', JSON.stringify({ orderUpdates, promos: next }));
  };

  const initials = `${profile.firstName.charAt(0)}${profile.lastName.charAt(0)}`.toUpperCase();

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'profile', label: 'Profile Details', icon: <User className="w-5 h-5" /> },
    { id: 'orders', label: 'Order History', icon: <Package className="w-5 h-5" /> },
    { id: 'wishlist', label: 'Wishlist', icon: <Heart className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  if (!isMounted) return null;

  return (
    <div className="w-full flex-1 bg-[var(--color-background)]">
      <div className="mx-auto max-w-[1280px] px-[24px] sm:px-[64px] py-12 md:py-24">
        <h1 className="text-4xl font-bold text-[var(--color-secondary)] mb-8 tracking-tight">
          My Account
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1 flex flex-col gap-2">
            <div className="bg-white rounded-[24px] p-6 shadow-[0_10px_30px_rgba(33,31,29,0.05)] mb-4 flex items-center gap-4">
              <div className="w-16 h-16 bg-[var(--color-primary-light)]/20 rounded-full flex items-center justify-center text-[var(--color-primary-dark)] text-xl font-bold">
                {initials}
              </div>
              <div>
                <h2 className="font-bold text-[var(--color-secondary)]">{profile.firstName} {profile.lastName}</h2>
                <p className="text-sm text-[var(--color-on-muted)]">{profile.email}</p>
              </div>
            </div>

            <nav className="flex flex-col space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-[12px] font-medium transition-colors text-left ${
                    activeTab === tab.id
                      ? 'bg-[var(--color-primary)] text-white'
                      : 'text-[var(--color-secondary)] hover:bg-black/5'
                  }`}
                >
                  <span className={activeTab === tab.id ? '' : 'text-[var(--color-on-muted)]'}>{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
              <button className="flex items-center gap-3 px-4 py-3 mt-4 rounded-[12px] text-[var(--color-error)] hover:bg-[var(--color-error)]/10 font-medium transition-colors">
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </nav>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-8">

            {/* ===== PROFILE TAB ===== */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-[24px] p-8 shadow-[0_10px_30px_rgba(33,31,29,0.05)]">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-semibold text-[var(--color-secondary)]">Personal Information</h3>
                  {!isEditing ? (
                    <Button variant="secondary" className="rounded-full px-6 gap-2" onClick={() => { setEditForm(profile); setIsEditing(true); }}>
                      <Edit3 className="w-4 h-4" /> Edit
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button variant="secondary" className="rounded-full px-5 gap-2" onClick={handleCancel}>
                        <X className="w-4 h-4" /> Cancel
                      </Button>
                      <Button className="rounded-full px-5 gap-2" onClick={handleSave}>
                        <Save className="w-4 h-4" /> Save
                      </Button>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-sm text-[var(--color-on-muted)] mb-1">First Name</p>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editForm.firstName}
                        onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-[8px] border border-black/10 bg-[var(--color-background)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all font-medium text-[var(--color-secondary)]"
                      />
                    ) : (
                      <p className="font-medium text-[var(--color-secondary)]">{profile.firstName}</p>
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-[var(--color-on-muted)] mb-1">Last Name</p>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editForm.lastName}
                        onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-[8px] border border-black/10 bg-[var(--color-background)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all font-medium text-[var(--color-secondary)]"
                      />
                    ) : (
                      <p className="font-medium text-[var(--color-secondary)]">{profile.lastName}</p>
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-[var(--color-on-muted)] mb-1">Email Address</p>
                    {isEditing ? (
                      <input
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-[8px] border border-black/10 bg-[var(--color-background)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all font-medium text-[var(--color-secondary)]"
                      />
                    ) : (
                      <p className="font-medium text-[var(--color-secondary)]">{profile.email}</p>
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-[var(--color-on-muted)] mb-1">Phone Number</p>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={editForm.phone}
                        onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-[8px] border border-black/10 bg-[var(--color-background)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all font-medium text-[var(--color-secondary)]"
                      />
                    ) : (
                      <p className="font-medium text-[var(--color-secondary)]">{profile.phone}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ===== ORDERS TAB ===== */}
            {activeTab === 'orders' && (
              <div className="bg-white rounded-[24px] p-8 shadow-[0_10px_30px_rgba(33,31,29,0.05)]">
                <h3 className="text-2xl font-semibold text-[var(--color-secondary)] mb-6">Order History</h3>
                <div className="space-y-4">
                  {/* Order 1 */}
                  <div className="border border-black/5 rounded-[16px] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-[var(--color-secondary)]">Order #ORD-2026-8921</p>
                      <p className="text-sm text-[var(--color-on-muted)]">Placed on June 10, 2026</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="font-bold text-[var(--color-secondary)]">₹1,65,917</p>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Delivered
                        </span>
                      </div>
                      <Button variant="secondary" className="rounded-full px-6">View Details</Button>
                    </div>
                  </div>

                  {/* Order 2 */}
                  <div className="border border-black/5 rounded-[16px] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-[var(--color-secondary)]">Order #ORD-2026-3490</p>
                      <p className="text-sm text-[var(--color-on-muted)]">Placed on May 22, 2026</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="font-bold text-[var(--color-secondary)]">₹33,117</p>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          In Transit
                        </span>
                      </div>
                      <Button variant="secondary" className="rounded-full px-6">Track Order</Button>
                    </div>
                  </div>

                  {/* Order 3 */}
                  <div className="border border-black/5 rounded-[16px] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-[var(--color-secondary)]">Order #ORD-2026-1102</p>
                      <p className="text-sm text-[var(--color-on-muted)]">Placed on April 15, 2026</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="font-bold text-[var(--color-secondary)]">₹82,917</p>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Delivered
                        </span>
                      </div>
                      <Button variant="secondary" className="rounded-full px-6">View Details</Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ===== WISHLIST TAB ===== */}
            {activeTab === 'wishlist' && (
              <div className="bg-white rounded-[24px] p-8 shadow-[0_10px_30px_rgba(33,31,29,0.05)]">
                <h3 className="text-2xl font-semibold text-[var(--color-secondary)] mb-6">My Wishlist</h3>
                {cart.length > 0 ? (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="border border-black/5 rounded-[16px] p-4 flex items-center gap-4">
                        <div className="w-20 h-20 bg-neutral-100 rounded-[12px] relative overflow-hidden flex-shrink-0">
                          <Image src={item.image} alt={item.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-[var(--color-secondary)]">{item.name}</h4>
                          <p className="text-sm text-[var(--color-on-muted)]">₹{item.price.toLocaleString('en-IN')}</p>
                        </div>
                        <div className="flex gap-2">
                          <Link href={`/product/${item.id}`}>
                            <Button variant="secondary" className="rounded-full px-5 gap-2">
                              <ShoppingBag className="w-4 h-4" /> View
                            </Button>
                          </Link>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-2 rounded-full hover:bg-red-50 text-[var(--color-on-muted)] hover:text-[var(--color-error)] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 text-[var(--color-on-muted)]">
                    <Heart className="w-16 h-16 mx-auto mb-4 opacity-20" />
                    <p className="text-lg mb-2">Your wishlist is empty.</p>
                    <p className="text-sm mb-6">Browse products and add items you love!</p>
                    <Link href="/">
                      <Button variant="secondary" className="rounded-full px-6">Browse Products</Button>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* ===== SETTINGS TAB ===== */}
            {activeTab === 'settings' && (
              <div className="space-y-8">
                {/* Notification Preferences */}
                <div className="bg-white rounded-[24px] p-8 shadow-[0_10px_30px_rgba(33,31,29,0.05)]">
                  <h3 className="text-2xl font-semibold text-[var(--color-secondary)] mb-6">Notification Preferences</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-3 border-b border-black/5">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-[var(--color-background)] rounded-full">
                          <Bell className="w-5 h-5 text-[var(--color-primary)]" />
                        </div>
                        <div>
                          <p className="font-medium text-[var(--color-secondary)]">Order Updates</p>
                          <p className="text-sm text-[var(--color-on-muted)]">Receive notifications about your order status</p>
                        </div>
                      </div>
                      <button
                        onClick={toggleOrderUpdates}
                        className={`relative inline-block w-12 h-6 rounded-full transition-colors cursor-pointer ${orderUpdates ? 'bg-[var(--color-primary)]' : 'bg-black/10'}`}
                      >
                        <span className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-transform ${orderUpdates ? 'translate-x-7' : 'translate-x-1'}`} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-[var(--color-background)] rounded-full">
                          <Package className="w-5 h-5 text-[var(--color-primary)]" />
                        </div>
                        <div>
                          <p className="font-medium text-[var(--color-secondary)]">Promotions & Offers</p>
                          <p className="text-sm text-[var(--color-on-muted)]">Get notified about new products and sales</p>
                        </div>
                      </div>
                      <button
                        onClick={togglePromos}
                        className={`relative inline-block w-12 h-6 rounded-full transition-colors cursor-pointer ${promos ? 'bg-[var(--color-primary)]' : 'bg-black/10'}`}
                      >
                        <span className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-transform ${promos ? 'translate-x-7' : 'translate-x-1'}`} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Account Actions */}
                <div className="bg-white rounded-[24px] p-8 shadow-[0_10px_30px_rgba(33,31,29,0.05)]">
                  <h3 className="text-2xl font-semibold text-[var(--color-secondary)] mb-6">Account</h3>
                  <div className="space-y-4">
                    <button className="w-full text-left px-4 py-3 rounded-[12px] hover:bg-black/5 transition-colors font-medium text-[var(--color-secondary)]">
                      Change Password
                    </button>
                    <button className="w-full text-left px-4 py-3 rounded-[12px] hover:bg-black/5 transition-colors font-medium text-[var(--color-secondary)]">
                      Manage Addresses
                    </button>
                    <button className="w-full text-left px-4 py-3 rounded-[12px] hover:bg-red-50 transition-colors font-medium text-[var(--color-error)]">
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
