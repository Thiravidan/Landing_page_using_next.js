/**
 * Debug component to help troubleshoot cart issues
 */

'use client'

import { useAuth } from '@/contexts/AuthContext'
import { useCart } from '@/contexts/CartContext'
import { useProducts } from '@/hooks/useProducts'

export default function DebugCart() {
  const { user, loading: authLoading } = useAuth()
  const { cartItems, totalItems, loading: cartLoading } = useCart()
  const { products, loading: productsLoading } = useProducts()

  if (process.env.NODE_ENV !== 'development') {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 bg-black/80 text-white p-4 rounded-lg text-xs max-w-sm z-50">
      <h3 className="font-bold mb-2">Debug Info</h3>
      <div className="space-y-1">
        <div>Auth: {authLoading ? 'Loading...' : user ? `Logged in (${user.email})` : 'Not logged in'}</div>
        <div>Products: {productsLoading ? 'Loading...' : `${products.length} products`}</div>
        <div>Cart: {cartLoading ? 'Loading...' : `${totalItems} items`}</div>
        <div>Cart Items: {JSON.stringify(cartItems.map(item => ({ id: item.id, product_id: item.product_id, quantity: item.quantity })))}</div>
      </div>
    </div>
  )
}
