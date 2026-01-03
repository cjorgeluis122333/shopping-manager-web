import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { LogOut, Menu } from 'lucide-react';

export const TopAppBar: React.FC = () => {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    setLocation('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700/50 shadow-lg">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setLocation('/')}>
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">SM</span>
          </div>
          <h1 className="text-xl font-bold text-white hidden sm:block">Shopping Manager</h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {user ? (
            <>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{user.username.charAt(0).toUpperCase()}</span>
                </div>
                <span className="text-sm text-slate-200">{user.username}</span>
              </div>
              <Button
                onClick={() => setLocation('/dashboard')}
                variant="outline"
                size="sm"
                className="border-slate-600 text-slate-200 hover:bg-slate-700"
              >
                Dashboard
              </Button>
              <Button
                onClick={handleLogout}
                variant="ghost"
                size="sm"
                className="text-red-400 hover:text-red-300 hover:bg-red-950/20"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                onClick={() => setLocation('/login')}
                variant="outline"
                size="sm"
                className="border-slate-600 text-slate-200 hover:bg-slate-700"
              >
                Login
              </Button>
              <Button
                onClick={() => setLocation('/register')}
                size="sm"
                className="btn-gradient text-white"
              >
                Registrarse
              </Button>
            </>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-slate-200 hover:text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-800/95 border-t border-slate-700/50 p-4 space-y-3">
          {user ? (
            <>
              <div className="flex items-center gap-2 p-2 bg-slate-700/50 rounded-lg">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{user.username.charAt(0).toUpperCase()}</span>
                </div>
                <span className="text-sm text-slate-200">{user.username}</span>
              </div>
              <Button
                onClick={() => {
                  setLocation('/dashboard');
                  setMobileMenuOpen(false);
                }}
                variant="outline"
                size="sm"
                className="w-full border-slate-600 text-slate-200 hover:bg-slate-700"
              >
                Dashboard
              </Button>
              <Button
                onClick={handleLogout}
                variant="ghost"
                size="sm"
                className="w-full text-red-400 hover:text-red-300 hover:bg-red-950/20"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                onClick={() => {
                  setLocation('/login');
                  setMobileMenuOpen(false);
                }}
                variant="outline"
                size="sm"
                className="w-full border-slate-600 text-slate-200 hover:bg-slate-700"
              >
                Login
              </Button>
              <Button
                onClick={() => {
                  setLocation('/register');
                  setMobileMenuOpen(false);
                }}
                size="sm"
                className="w-full btn-gradient text-white"
              >
                Registrarse
              </Button>
            </>
          )}
        </div>
      )}
    </header>
  );
};
