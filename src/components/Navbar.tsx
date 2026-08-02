import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, History, User, LogOut, PlusCircle, LayoutDashboard, Compass, Share2, Camera } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useInterview } from '../contexts/InterviewContext';
import { HistoryModal } from './HistoryModal';
import { ProfileModal } from './ProfileModal';
import { ShareScoreModal } from './ShareScoreModal';

export const Navbar: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { history } = useInterview();
  const location = useLocation();
  const navigate = useNavigate();
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-pink-200/60 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <Link to={isAuthenticated ? '/dashboard' : '/login'} className="flex items-center gap-2.5 group">
            <div className="flex items-center gap-2">
              <span className="font-bold text-stone-900 text-base sm:text-lg tracking-tight group-hover:text-pink-700 transition-colors">
                {user?.fullName || 'Haritha Maddali'}
              </span>
              <span className="text-xs text-amber-900/60 font-normal hidden sm:inline border-l border-pink-200/80 pl-2">
                Interview Practice Studio
              </span>
            </div>
          </Link>

          {/* Center Navigation links */}
          {isAuthenticated && (
            <nav className="hidden md:flex items-center gap-1 bg-amber-50/70 p-1 rounded-full border border-pink-200/60 text-xs font-medium text-stone-700">
              <Link
                to="/dashboard"
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all ${
                  isActive('/dashboard') ? 'bg-white text-rose-950 shadow-xs font-bold' : 'hover:text-stone-900'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-pink-700" /> Dashboard
              </Link>
              <Link
                to="/onboarding"
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all ${
                  isActive('/onboarding') ? 'bg-white text-rose-950 shadow-xs font-bold' : 'hover:text-stone-900'
                }`}
              >
                <PlusCircle className="w-3.5 h-3.5 text-pink-700" /> Practice Session
              </Link>
            </nav>
          )}

          {/* Right Action Menu */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                {/* Quick Share Button */}
                <button
                  onClick={() => setIsShareOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-pink-700 bg-pink-50 hover:bg-pink-100/80 rounded-lg border border-pink-200/80 transition-colors shadow-2xs"
                  title="Share Interview Score with Friends"
                >
                  <Share2 className="w-3.5 h-3.5 text-pink-600" />
                  <span className="hidden sm:inline">Share Score 🚀</span>
                </button>

                <button
                  onClick={() => setIsHistoryOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-lg border border-slate-200/70 transition-colors"
                  title="View Interview History"
                >
                  <History className="w-3.5 h-3.5 text-slate-500" />
                  <span className="hidden sm:inline">History</span>
                  <span className="ml-1 bg-white text-slate-700 font-bold px-1.5 py-0.2 rounded-full text-[10px] border border-slate-200/80">
                    {history.length}
                  </span>
                </button>

                {/* Profile Avatar Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-100 transition-colors focus:outline-hidden"
                  >
                    <img
                      src={user?.avatarUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'}
                      alt={user?.fullName || 'User'}
                      className="w-8 h-8 rounded-full object-cover border border-slate-300 shadow-2xs"
                    />
                  </button>

                  {isMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200/80 py-2 z-50 text-xs">
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="font-semibold text-slate-900">{user?.fullName}</p>
                        <p className="text-slate-500 font-mono text-[11px] truncate">{user?.email}</p>
                        <p className="text-blue-600 font-medium text-[11px] mt-1 bg-blue-50 px-1.5 py-0.5 rounded inline-block">
                          Target: {user?.targetRole}
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          setIsProfileOpen(true);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-pink-50 text-pink-700 font-semibold flex items-center gap-2"
                      >
                        <Camera className="w-3.5 h-3.5 text-pink-500" /> Edit Profile & Avatar
                      </button>

                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          setIsShareOpen(true);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2"
                      >
                        <Share2 className="w-3.5 h-3.5 text-blue-500" /> Share Score & Invite
                      </button>

                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          navigate('/dashboard');
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2"
                      >
                        <LayoutDashboard className="w-3.5 h-3.5" /> Dashboard
                      </button>

                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          navigate('/onboarding');
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2"
                      >
                        <Compass className="w-3.5 h-3.5" /> New Setup
                      </button>

                      <div className="border-t border-slate-100 my-1" />

                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          logout();
                          navigate('/login');
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 flex items-center gap-2 font-medium"
                      >
                        <LogOut className="w-3.5 h-3.5" /> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-2xs transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </header>

      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        sessions={history}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />

      <ShareScoreModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        session={history[0] || null}
        user={user}
      />
    </>
  );
};
