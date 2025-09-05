'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { useAuth } from '@/contexts/AuthContext'
import { useCart } from '@/contexts/CartContext'
import { AuthModal } from '@/components/auth/AuthModal'
import { User, LogOut, Settings, ShoppingCart, Menu, X } from 'lucide-react'
import Link from 'next/link'

export default function Navigation() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [authModalView, setAuthModalView] = useState<'login' | 'signup'>('login')
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  
  const { user, profile, signOut, loading } = useAuth()
  const { totalItems } = useCart()

  // Handle authentication modal
  const openAuthModal = (view: 'login' | 'signup' = 'login') => {
    setAuthModalView(view)
    setIsAuthModalOpen(true)
  }

  const closeAuthModal = () => {
    setIsAuthModalOpen(false)
  }

  // Handle user logout
  const handleSignOut = async () => {
    await signOut()
    setIsUserMenuOpen(false)
  }

  // Navigation links
  const navLinks = [
    ["HOME", "#home"],
    ["SHOP", "#shop"],
    ["ABOUT", "#about"],
    ["BLOGS", "/blogs"],
    ["CONTACT", "#contact"],
  ]

  return (
    <>
      <nav className="bg-white/90 backdrop-blur-md border-b border-green-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-green-800">Adishtu</h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="text-green-700 hover:text-green-900 transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-green-600 hover:after:w-full after:transition-all"
                >
                  {label}
                </a>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">
              {loading ? (
                <div className="w-8 h-8 rounded-full bg-green-100 animate-pulse"></div>
              ) : user ? (
                <div className="relative">
                  {/* User Menu Button */}
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-green-50 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center">
                      {profile?.avatar_url ? (
                        <img
                          src={profile.avatar_url}
                          alt={profile.full_name || 'User'}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                      ) : (
                        <User className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <span className="text-green-700 font-medium">
                      {profile?.full_name || user.email?.split('@')[0]}
                    </span>
                  </button>

                  {/* User Dropdown Menu */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-green-200 py-2 z-50">
                      <a
                        href="/profile"
                        className="flex items-center px-4 py-2 text-green-700 hover:bg-green-50 transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Settings className="w-4 h-4 mr-3" />
                        Profile Settings
                      </a>
                      <button
                        onClick={handleSignOut}
                        className="flex items-center w-full px-4 py-2 text-green-700 hover:bg-green-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4 mr-3" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Button 
                    variant="outline" 
                    className="border-green-200 text-green-700 hover:bg-green-50"
                    onClick={() => openAuthModal('login')}
                  >
                    Log in
                  </Button>
                  <Button 
                    className="bg-green-600 hover:bg-green-700"
                    onClick={() => openAuthModal('signup')}
                  >
                    Sign up
                  </Button>
                </>
              )}
              
              {/* Cart Button */}
              <Link href="/cart">
                <Button className="bg-green-600 hover:bg-green-700 relative">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Cart
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-green-50 transition-colors"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6 text-green-700" />
                ) : (
                  <Menu className="w-6 h-6 text-green-700" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-green-200 py-4">
              <div className="flex flex-col space-y-4">
                {navLinks.map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    className="text-green-700 hover:text-green-900 transition-colors px-4 py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {label}
                  </a>
                ))}
                
                <div className="border-t border-green-200 pt-4 px-4 space-y-3">
                  {user ? (
                    <>
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center">
                          {profile?.avatar_url ? (
                            <img
                              src={profile.avatar_url}
                              alt={profile.full_name || 'User'}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                          ) : (
                            <User className="w-4 h-4 text-white" />
                          )}
                        </div>
                        <span className="text-green-700 font-medium">
                          {profile?.full_name || user.email?.split('@')[0]}
                        </span>
                      </div>
                      <a
                        href="/profile"
                        className="block text-green-700 hover:text-green-900 transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Profile Settings
                      </a>
                      <button
                        onClick={() => {
                          handleSignOut()
                          setIsMobileMenuOpen(false)
                        }}
                        className="block text-green-700 hover:text-green-900 transition-colors"
                      >
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Button 
                        variant="outline" 
                        className="w-full border-green-200 text-green-700 hover:bg-green-50"
                        onClick={() => {
                          openAuthModal('login')
                          setIsMobileMenuOpen(false)
                        }}
                      >
                        Log in
                      </Button>
                      <Button 
                        className="w-full bg-green-600 hover:bg-green-700"
                        onClick={() => {
                          openAuthModal('signup')
                          setIsMobileMenuOpen(false)
                        }}
                      >
                        Sign up
                      </Button>
                    </>
                  )}
                  
                  <Link href="/cart" className="w-full">
                    <Button className="w-full bg-green-600 hover:bg-green-700 relative">
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Cart
                      {totalItems > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {totalItems}
                        </span>
                      )}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={closeAuthModal}
        defaultView={authModalView}
      />

      {/* Click outside to close user menu */}
      {isUserMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsUserMenuOpen(false)}
        />
      )}
    </>
  )
}
