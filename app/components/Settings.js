'use client';

import { useState, useEffect } from 'react';
import { localStorageUtils } from '../../lib/localStorage';
import Link from 'next/link';

export default function SettingsClient( ) {
  const [settings, setSettings] = useState({
    theme: 'dark',
    notifications: true,
    autoSave: true,
    showReadingTime: true,
    compactMode: false
  });
  const [stats, setStats] = useState({
    likedPosts: 0,
    bookmarkedPosts: 0
  });
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  useEffect(() => {
    // Load settings from localStorage
    const savedSettings = localStorage.getItem('lumetran_settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }

    // Load stats
    const likedPosts = localStorageUtils.getLikedPosts();
    const bookmarkedPosts = localStorageUtils.getBookmarkedPosts();
    setStats({
      likedPosts: likedPosts.length,
      bookmarkedPosts: bookmarkedPosts.length
    });
  }, []);

  const updateSetting = (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    localStorage.setItem('lumetran_settings', JSON.stringify(newSettings));
  };

  const clearAllData = () => {
    localStorageUtils.clearAllData();
    setStats({ likedPosts: 0, bookmarkedPosts: 0 });
    setShowClearConfirm(false);
  };

  const exportData = () => {
    const data = {
      likedPosts: localStorageUtils.getLikedPosts(),
      bookmarkedPosts: localStorageUtils.getBookmarkedPosts(),
      settings: settings,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lumetran-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <header className="z-20 -mx-4 px-4 py-6 border-white/40 rounded-t-3xl">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="shrink-0 h-10 w-10 rounded-full backdrop-blur-3xl bg-white/10 border cursor-pointer hover:bg-white/20 transition-all flex items-center justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </Link>
          <div className="flex-1 flex justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
              <p className="text-white/60 text-sm">Customize your LumeTran experience</p>
            </div>
          </div>
          <div className="w-10"></div> {/* Spacer for centering */}
        </div>
      </header>

      <div className="space-y-6 pt-4 max-w-2xl mx-auto">
        {/* Statistics */}
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Your Activity</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 rounded-xl bg-white/5">
              <div className="text-2xl font-bold text-white">{stats.likedPosts}</div>
              <div className="text-sm text-white/60">Liked Posts</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-white/5">
              <div className="text-2xl font-bold text-white">{stats.bookmarkedPosts}</div>
              <div className="text-sm text-white/60">Bookmarks</div>
            </div>
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Appearance</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Theme</div>
                <div className="text-sm text-white/60">Choose your preferred theme</div>
                Blogs    </div>
              <select 
                value={settings.theme}
                onChange={(e) => updateSetting('theme', e.target.value)}
                className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-white/40"
              >
                <option value="dark">Dark</option>
                <option value="light">Light</option>
                <option value="auto">Auto</option>
              </select>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Compact Mode</div>
                <div className="text-sm text-white/60">Reduce spacing for more content</div>
              </div>
              <button
                onClick={() => updateSetting('compactMode', !settings.compactMode)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.compactMode ? 'bg-blue-500' : 'bg-white/20'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.compactMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Show Reading Time</div>
                <div className="text-sm text-white/60">Display estimated reading time for posts</div>
              </div>
              <button
                onClick={() => updateSetting('showReadingTime', !settings.showReadingTime)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.showReadingTime ? 'bg-blue-500' : 'bg-white/20'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.showReadingTime ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6">
        Blogs<h2 className="text-lg font-semibold text-white mb-4">Preferences</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Notifications</div>
                <div className="text-sm text-white/60">Receive notifications for new posts</div>
              </div>
              <button
                onClick={() => updateSetting('notifications', !settings.notifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.notifications ? 'bg-blue-500' : 'bg-white/20'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.notifications ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Auto-save</div>
                <div className="text-sm text-white/60">Automatically save your preferences</div>
              </div>
              <button
                onClick={() => updateSetting('autoSave', !settings.autoSave)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.autoSave ? 'bg-blue-500' : 'bg-white/20'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.autoSave ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Data Management</h2>
          <div className="space-y-4">
            <button
              onClick={exportData}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-500/50 border border-blue-300/50 text-white font-medium hover:bg-blue-500/30 cursor-pointer transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7,10 12,15 17,10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Export Data
            </button>

            <button
              onClick={() => setShowClearConfirm(true)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-500/50 border border-red-400/30 text-red-200 font-medium hover:bg-red-500/30 cursor-pointer transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3,6 5,6 21,6"/>
                <path d="m19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"/>
              </svg>
              Clear All Data
            </button>
          </div>
        </div>

        {/* About */}
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">About LumeTran</h2>
          <div className="space-y-2 text-sm text-white/60">
            <p>Version 1.0.0</p>
            <p>Built with Next.js and Tailwind CSS</p>
            <p>Designed with glassmorphism principles</p>
          </div>
        </div>
        
      {/* Clear Data Confirmation Modal */}
      {showClearConfirm && (
        <div className="sticky inset-0 w-full h-full flex items-center justify-center z-50 p-4">
          <div className="backdrop-blur-3xl bg-white/20 border border-white/20 rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold text-white mb-2">Clear All Data?</h3>
            <p className="text-white/60 text-sm mb-6">
              This will permanently delete all your liked posts, bookmarks, and settings. This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white font-medium hover:bg-white/20 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={clearAllData}
                className="flex-1 px-4 py-2 rounded-xl bg-red-500/20 border border-red-400/30 text-red-400 font-medium hover:bg-red-500/30 transition-all"
              >
                Clear Data
              </button>
            </div>
          </div>
        </div>
      )}
      </div>

    </>
  );
}