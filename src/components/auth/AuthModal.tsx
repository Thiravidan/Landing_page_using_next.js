/**
 * Authentication Modal Component
 * 
 * This component provides a modal interface for login and signup forms.
 * It manages the state between login and signup views and handles form switching.
 */

'use client'

import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { LoginForm } from './LoginForm'
import { SignupForm } from './SignupForm'
import { X } from 'lucide-react'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  defaultView?: 'login' | 'signup'
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  defaultView = 'login',
}) => {
  const [currentView, setCurrentView] = useState<'login' | 'signup' | 'forgot-password'>(defaultView)

  // Handle successful authentication
  const handleAuthSuccess = () => {
    onClose()
    setCurrentView('login') // Reset to login view for next time
  }

  // Handle view switching
  const switchToSignup = () => setCurrentView('signup')
  const switchToLogin = () => setCurrentView('login')
  const switchToForgotPassword = () => setCurrentView('forgot-password')

  // Handle modal close
  const handleClose = () => {
    onClose()
    // Reset to default view after a short delay
    setTimeout(() => setCurrentView(defaultView), 300)
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="relative">
          <DialogTitle className="sr-only">
            {currentView === 'login' && 'Sign In'}
            {currentView === 'signup' && 'Create Account'}
            {currentView === 'forgot-password' && 'Reset Password'}
          </DialogTitle>
          
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute -top-2 -right-2 p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </DialogHeader>

        {/* Render appropriate form based on current view */}
        {currentView === 'login' && (
          <LoginForm
            onSuccess={handleAuthSuccess}
            onSwitchToSignup={switchToSignup}
            onForgotPassword={switchToForgotPassword}
          />
        )}

        {currentView === 'signup' && (
          <SignupForm
            onSuccess={handleAuthSuccess}
            onSwitchToLogin={switchToLogin}
          />
        )}

        {currentView === 'forgot-password' && (
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-green-800">Reset Password</h2>
              <p className="text-green-600 mt-2">
                Enter your email address and we'll send you a link to reset your password.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="reset-email" className="text-sm font-medium text-green-700">
                  Email Address
                </label>
                <input
                  id="reset-email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 border border-green-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md transition-colors">
                Send Reset Link
              </button>
              
              <div className="text-center">
                <button
                  onClick={switchToLogin}
                  className="text-sm text-green-600 hover:text-green-800 underline"
                >
                  Back to Sign In
                </button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
