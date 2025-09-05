/**
 * Cart Utility Functions
 * 
 * This file contains utility functions for cart operations.
 * These functions work with the Supabase database and handle cart logic.
 */

import { supabase } from './supabase'
import { Database } from './supabase'

// Type definitions
type Product = Database['public']['Tables']['products']['Row']
type CartItem = Database['public']['Tables']['cart_items']['Row'] & {
  product: Product
}

/**
 * Get all products from the database
 */
export const getProducts = async (): Promise<{ data: Product[] | null; error: any }> => {
  try {
    const { data, error } = await (supabase as any)
      .from('products')
      .select('*')
      .eq('in_stock', true)
      .order('name')

    return { data, error }
  } catch (error) {
    return { data: null, error }
  }
}

/**
 * Get a single product by ID
 */
export const getProduct = async (productId: string): Promise<{ data: Product | null; error: any }> => {
  try {
    const { data, error } = await (supabase as any)
      .from('products')
      .select('*')
      .eq('id', productId)
      .single()

    return { data, error }
  } catch (error) {
    return { data: null, error }
  }
}

/**
 * Get cart items for a user with product details
 */
export const getCartItems = async (userId: string): Promise<{ data: CartItem[] | null; error: any }> => {
  try {
    const { data, error } = await (supabase as any)
      .from('cart_items')
      .select(`
        *,
        product:products(*)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    return { data, error }
  } catch (error) {
    return { data: null, error }
  }
}

/**
 * Add item to cart (upsert logic)
 */
export const addToCart = async (
  userId: string,
  productId: string,
  quantity: number = 1
): Promise<{ error: any }> => {
  try {
    // Check if item already exists
    const { data: existingItem, error: fetchError } = await (supabase as any)
      .from('cart_items')
      .select('*')
      .eq('user_id', userId)
      .eq('product_id', productId)
      .single()

    if (fetchError && fetchError.code !== 'PGRST116') {
      return { error: fetchError }
    }

    if (existingItem) {
      // Update existing item
      const { error } = await (supabase as any)
        .from('cart_items')
        .update({ quantity: existingItem.quantity + quantity })
        .eq('id', existingItem.id)

      return { error }
    } else {
      // Insert new item
      const { error } = await (supabase as any)
        .from('cart_items')
        .insert({
          user_id: userId,
          product_id: productId,
          quantity,
        })

      return { error }
    }
  } catch (error) {
    return { error }
  }
}

/**
 * Remove item from cart (decrement or delete)
 */
export const removeFromCart = async (
  userId: string,
  productId: string,
  quantity: number = 1
): Promise<{ error: any }> => {
  try {
    const { data: existingItem, error: fetchError } = await (supabase as any)
      .from('cart_items')
      .select('*')
      .eq('user_id', userId)
      .eq('product_id', productId)
      .single()

    if (fetchError) return { error: fetchError }

    if (existingItem) {
      const newQuantity = existingItem.quantity - quantity

      if (newQuantity <= 0) {
        // Delete item
        const { error } = await (supabase as any)
          .from('cart_items')
          .delete()
          .eq('id', existingItem.id)

        return { error }
      } else {
        // Update quantity
        const { error } = await (supabase as any)
          .from('cart_items')
          .update({ quantity: newQuantity })
          .eq('id', existingItem.id)

        return { error }
      }
    }

    return { error: null }
  } catch (error) {
    return { error }
  }
}

/**
 * Update item quantity in cart
 */
export const updateCartQuantity = async (
  userId: string,
  productId: string,
  quantity: number
): Promise<{ error: any }> => {
  try {
    if (quantity <= 0) {
      // Delete item if quantity is 0 or negative
      const { error } = await (supabase as any)
        .from('cart_items')
        .delete()
        .eq('user_id', userId)
        .eq('product_id', productId)

      return { error }
    }

    // Update quantity
    const { error } = await (supabase as any)
      .from('cart_items')
      .update({ quantity })
      .eq('user_id', userId)
      .eq('product_id', productId)

    return { error }
  } catch (error) {
    return { error }
  }
}

/**
 * Clear entire cart for a user
 */
export const clearCart = async (userId: string): Promise<{ error: any }> => {
  try {
    const { error } = await (supabase as any)
      .from('cart_items')
      .delete()
      .eq('user_id', userId)

    return { error }
  } catch (error) {
    return { error }
  }
}

/**
 * Calculate cart totals
 */
export const calculateCartTotals = (cartItems: CartItem[]) => {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
  
  return {
    totalItems,
    totalPrice,
  }
}

/**
 * Format price for display
 */
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(price)
}

/**
 * Check if product is in stock
 */
export const isProductInStock = (product: Product): boolean => {
  return product.in_stock
}

/**
 * Get cart item by product ID
 */
export const getCartItemByProductId = (cartItems: CartItem[], productId: string): CartItem | null => {
  return cartItems.find(item => item.product_id === productId) || null
}
