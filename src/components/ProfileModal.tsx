import React, { useState } from 'react';
import { X, Upload, Check, Camera, Sparkles, User, Briefcase, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_AVATARS = [
  {
    id: 'avatar_1',
    label: 'Haritha / Tech Professional',
    url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'avatar_2',
    label: 'Modern Developer',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'avatar_3',
    label: 'AI Researcher',
    url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'avatar_4',
    label: 'Software Engineer',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'avatar_5',
    label: 'Creative Engineer',
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'avatar_6',
    label: 'Minimalist 3D Avatar',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'avatar_7',
    label: 'Cyberpunk Techie',
    url: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'avatar_8',
    label: 'Executive Leader',
    url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&auto=format&fit=crop&q=80'
  }
];

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
  const { user, updateProfile } = useAuth();

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [targetRole, setTargetRole] = useState(user?.targetRole || 'AI/ML Engineer');
  const [selectedAvatar, setSelectedAvatar] = useState(
    user?.avatarUrl || PRESET_AVATARS[0].url
  );
  const [customUrlInput, setCustomUrlInput] = useState('');
  const [activeTab, setActiveTab] = useState<'presets' | 'upload' | 'url'>('presets');
  const [isSavedToast, setIsSavedToast] = useState(false);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Please choose an image file under 5MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setSelectedAvatar(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleApplyCustomUrl = () => {
    if (customUrlInput.trim()) {
      setSelectedAvatar(customUrlInput.trim());
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName: fullName.trim() || user?.fullName || 'Haritha Maddali',
      targetRole: targetRole.trim() || user?.targetRole || 'AI/ML Engineer',
      avatarUrl: selectedAvatar
    });

    setIsSavedToast(true);
    setTimeout(() => {
      setIsSavedToast(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-pink-400" />
            <h2 className="text-base font-bold">Edit Name & Profile</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Avatar Preview Header */}
          <div className="flex flex-col items-center justify-center space-y-3 pb-4 border-b border-slate-100">
            <div className="relative group">
              <img
                src={selectedAvatar}
                alt="Avatar Preview"
                className="w-24 h-24 rounded-full object-cover ring-4 ring-pink-100 shadow-md transition-transform group-hover:scale-105"
                onError={(e) => {
                  // Fallback
                  (e.target as HTMLImageElement).src = PRESET_AVATARS[0].url;
                }}
              />
              <div className="absolute bottom-0 right-0 p-1.5 bg-pink-600 text-white rounded-full shadow-md">
                <Camera className="w-4 h-4" />
              </div>
            </div>
            <p className="text-xs text-slate-500 font-medium">Avatar Preview</p>
          </div>

          {/* Tab Selector for Avatar Choice */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Choose Avatar Style
            </label>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setActiveTab('presets')}
                className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer ${
                  activeTab === 'presets'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5 text-pink-500" /> Presets
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('upload')}
                className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer ${
                  activeTab === 'upload'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Upload className="w-3.5 h-3.5 text-blue-500" /> Upload
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('url')}
                className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer ${
                  activeTab === 'url'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LinkIcon className="w-3.5 h-3.5 text-purple-500" /> Web Link
              </button>
            </div>

            {/* TAB CONTENT: Presets */}
            {activeTab === 'presets' && (
              <div className="grid grid-cols-4 gap-2.5 pt-2">
                {PRESET_AVATARS.map((avatar) => {
                  const isSelected = selectedAvatar === avatar.url;
                  return (
                    <button
                      key={avatar.id}
                      type="button"
                      onClick={() => setSelectedAvatar(avatar.url)}
                      className={`relative group rounded-2xl overflow-hidden aspect-square border-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-pink-500 ring-2 ring-pink-200 scale-105 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 hover:scale-102'
                      }`}
                      title={avatar.label}
                    >
                      <img src={avatar.url} alt={avatar.label} className="w-full h-full object-cover" />
                      {isSelected && (
                        <div className="absolute inset-0 bg-pink-500/20 flex items-center justify-center">
                          <span className="p-1 bg-pink-600 text-white rounded-full">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* TAB CONTENT: Upload */}
            {activeTab === 'upload' && (
              <div className="pt-2">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 hover:border-pink-400 bg-slate-50 hover:bg-pink-50/30 rounded-2xl cursor-pointer transition-colors p-4 text-center">
                  <Upload className="w-8 h-8 text-pink-500 mb-2" />
                  <span className="text-xs font-semibold text-slate-700">
                    Click to upload your profile picture
                  </span>
                  <span className="text-[10px] text-slate-400 mt-0.5">
                    Supports PNG, JPG, WEBP (Max 5MB)
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
            )}

            {/* TAB CONTENT: Custom Web URL */}
            {activeTab === 'url' && (
              <div className="pt-2 space-y-2">
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="https://example.com/my-photo.jpg"
                    value={customUrlInput}
                    onChange={(e) => setCustomUrlInput(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCustomUrl}
                    className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                <p className="text-[10px] text-slate-400">
                  Paste a direct link to any image online (Unsplash, Gravatar, LinkedIn, etc.)
                </p>
              </div>
            )}
          </div>

          {/* User Details Form Fields */}
          <div className="space-y-4 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-slate-500" /> Full Display Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Haritha Maddali"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5 text-slate-500" /> Target Role
              </label>
              <input
                type="text"
                required
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="AI/ML Engineer"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 hover:opacity-95 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
            >
              {isSavedToast ? (
                <>
                  <Check className="w-4 h-4 animate-bounce" /> Saved!
                </>
              ) : (
                'Save Profile'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
