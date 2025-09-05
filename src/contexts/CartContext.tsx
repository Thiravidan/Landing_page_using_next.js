/**
 * Shopping Cart Context
 * 
 * This context provides cart state and methods throughout the app.
 * It manages cart items, quantities, and cart operations with Supabase.
 */

'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Database } from '@/lib/supabase'
import { useAuth } from './AuthContext'

// Type definitions
type Product = Database['public']['Tables']['products']['Row']
type CartItem = Database['public']['Tables']['cart_items']['Row'] & {
  product: Product
}

interface CartContextType {
  cartItems: CartItem[]
  totalItems: number
  totalPrice: number
  loading: boolean
  addToCart: (productId: string, quantity?: number) => Promise<{ error: any }>
  removeFromCart: (productId: string, quantity?: number) => Promise<{ error: any }>
  updateQuantity: (productId: string, quantity: number) => Promise<{ error: any }>
  clearCart: () => Promise<{ error: any }>
  refreshCart: () => Promise<void>
}

// Create the context with default values
const CartContext = createContext<CartContextType>({
  cartItems: [],
  totalItems: 0,
  totalPrice: 0,
  loading: true,
  addToCart: async () => ({ error: null }),
  removeFromCart: async () => ({ error: null }),
  updateQuantity: async () => ({ error: null }),
  clearCart: async () => ({ error: null }),
  refreshCart: async () => {},
})

// Custom hook to use the cart context
export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

// Cart Provider Component
export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  // Calculate totals
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)

  // Fetch cart items with product details
  const fetchCartItems = async () => {
    if (!user) {
      setCartItems([])
      setLoading(false)
      return
    }

    try {
      const { data, error } = await (supabase as any)
        .from('cart_items')
        .select(`
          *,
          product:products(*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching cart items:', error)
        return
      }

      setCartItems(data || [])
    } catch (error) {
      console.error('Error fetching cart items:', error)
    } finally {
      setLoading(false)
    }
  }

  // Initialize cart when user changes
  useEffect(() => {
    if (user) {
      fetchCartItems()
    } else {
      setCartItems([])
      setLoading(false)
    }
  }, [user])

  // Add item to cart
  const addToCart = async (productId: string, quantity: number = 1) => {
    console.log('Adding to cart:', { productId, quantity, userId: user?.id })
    
    if (!user) {
      return { error: new Error('User must be logged in to add items to cart') }
    }

    try {
      // Check if item already exists in cart
      const { data: existingItem, error: fetchError } = await (supabase as any)
        .from('cart_items')
        .select('*')
        .eq('user_id', user.id)
        .eq('product_id', productId)
        .single()

      if (fetchError && fetchError.code !== 'PGRST116') {
        console.error('Error fetching existing cart item:', fetchError)
        return { error: fetchError }
      }

      if (existingItem) {
        console.log('Updating existing cart item:', existingItem)
        // Update existing item quantity
        const { error } = await (supabase as any)
          .from('cart_items')
          .update({ quantity: existingItem.quantity + quantity })
          .eq('id', existingItem.id)

        if (error) {
          console.error('Error updating cart item:', error)
          return { error }
        }
      } else {
        console.log('Inserting new cart item')
        // Insert new item
        const { error } = await (supabase as any)
          .from('cart_items')
          .insert({
            user_id: user.id,
            product_id: productId,
            quantity,
          })

        if (error) {
          console.error('Error inserting cart item:', error)
          return { error }
        }
      }

      // Refresh cart
      await fetchCartItems()
      return { error: null }
    } catch (error) {
      return { error }
    }
  }

  // Remove item from cart
  const removeFromCart = async (productId: string, quantity: number = 1) => {
    if (!user) {
      return { error: new Error('User must be logged in') }
    }

    try {
      const { data: existingItem, error: fetchError } = await (supabase as any)
        .from('cart_items')
        .select('*')
        .eq('user_id', user.id)
        .eq('product_id', productId)
        .single()

      if (fetchError) return { error: fetchError }

      if (existingItem) {
        const newQuantity = existingItem.quantity - quantity

        if (newQuantity <= 0) {
          // Delete item if quantity becomes 0 or negative
          const { error } = await (supabase as any)
            .from('cart_items')
            .delete()
            .eq('id', existingItem.id)

          if (error) return { error }
        } else {
          // Update quantity
          const { error } = await (supabase as any)
            .from('cart_items')
            .update({ quantity: newQuantity })
            .eq('id', existingItem.id)

          if (error) return { error }
        }
      }

      // Refresh cart
      await fetchCartItems()
      return { error: null }
    } catch (error) {
      return { error }
    }
  }

  // Update item quantity
  const updateQuantity = async (productId: string, quantity: number) => {
    if (!user) {
      return { error: new Error('User must be logged in') }
    }

    if (quantity <= 0) {
      return removeFromCart(productId, 1)
    }

    try {
      const { error } = await (supabase as any)
        .from('cart_items')
        .update({ quantity })
        .eq('user_id', user.id)
        .eq('product_id', productId)

      if (error) return { error }

      // Refresh cart
      await fetchCartItems()
      return { error: null }
    } catch (error) {
      return { error }
    }
  }

  // Clear entire cart
  const clearCart = async () => {
    if (!user) {
      return { error: new Error('User must be logged in') }
    }

    try {
      const { error } = await (supabase as any)
        .from('cart_items')
        .delete()
        .eq('user_id', user.id)

      if (error) return { error }

      // Refresh cart
      await fetchCartItems()
      return { error: null }
    } catch (error) {
      return { error }
    }
  }

  // Refresh cart manually
  const refreshCart = async () => {
    await fetchCartItems()
  }

  const value: CartContextType = {
    cartItems,
    totalItems,
    totalPrice,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    refreshCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
