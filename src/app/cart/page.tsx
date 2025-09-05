/**
 * Shopping Cart Page
 * 
 * This page displays the user's shopping cart with products, quantities,
 * and promotional offers. It includes cart management functionality.
 */

'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useCart } from '@/contexts/CartContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  ArrowLeft, 
  Gift, 
  Percent,
  Truck,
  CreditCard,
  AlertCircle
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { formatPrice } from '@/lib/cart-utils'

export default function CartPage() {
  const { user, loading: authLoading } = useAuth()
  const { cartItems, totalItems, totalPrice, loading, updateQuantity, removeFromCart, clearCart } = useCart()
  const [isUpdating, setIsUpdating] = useState<string | null>(null)

  // Helper function to format image URLs
  const getImageSrc = (imageUrl: string | null) => {
    if (!imageUrl) return null;
    
    // If it's already a full URL, return as is
    if (imageUrl.startsWith('http')) {
      return imageUrl;
    }
    
    // If it's a relative path, ensure it starts with /
    if (imageUrl.startsWith('assets/')) {
      return `/${imageUrl}`;
    }
    
    // If it doesn't start with assets/, add it
    return `/assets/${imageUrl}`;
  };

  // Handle quantity update
  const handleQuantityUpdate = async (productId: string, newQuantity: number) => {
    setIsUpdating(productId)
    await updateQuantity(productId, newQuantity)
    setIsUpdating(null)
  }

  // Handle item removal
  const handleRemoveItem = async (productId: string) => {
    setIsUpdating(productId)
    await removeFromCart(productId, 1)
    setIsUpdating(null)
  }

  // Handle clear cart
  const handleClearCart = async () => {
    if (confirm('Are you sure you want to clear your cart?')) {
      await clearCart()
    }
  }

  // Show loading state
  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-green-600">Loading your cart...</p>
        </div>
      </div>
    )
  }

  // Redirect if not authenticated
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center px-4">
        <Card className="w-full max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <ShoppingCart className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-800 mb-2">Sign In Required</h2>
            <p className="text-green-600 mb-6">
              Please sign in to view your shopping cart.
            </p>
            <Link href="/">
              <Button className="bg-green-600 hover:bg-green-700">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Go Home
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Empty cart state
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link href="/" className="inline-flex items-center text-green-600 hover:text-green-800 mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Link>
            <h1 className="text-3xl font-bold text-green-800">Your Cart</h1>
            <p className="text-green-600 mt-2">
              Your cart is empty. Start adding some delicious energy bars!
            </p>
          </div>

          {/* Promotional Offers */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-green-600" />
                  <CardTitle className="text-green-800">Special Offer</CardTitle>
                  <Badge className="bg-green-600 text-white">Limited Time</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-green-700 mb-4">
                  Buy 3 Energy Bars and get 1 absolutely FREE! Mix and match any flavors.
                </p>
                <Link href="/#shop">
                  <Button className="bg-green-600 hover:bg-green-700">
                    Shop Now
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-green-200 bg-gradient-to-r from-emerald-50 to-green-50">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Percent className="w-5 h-5 text-emerald-600" />
                  <CardTitle className="text-emerald-800">Flash Sale</CardTitle>
                  <Badge className="bg-emerald-600 text-white">20% Off</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-emerald-700 mb-4">
                  Get 20% off on all energy bars today only! Use code: HEALTHY20
                </p>
                <Link href="/#shop">
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    Shop Now
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Shop Now Button */}
          <div className="text-center">
            <Link href="/#shop">
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Start Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-green-600 hover:text-green-800 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Continue Shopping
          </Link>
          <h1 className="text-3xl font-bold text-green-800">Your Cart</h1>
          <p className="text-green-600 mt-2">
            {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id} className="border-green-200">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    {/* Product Image */}
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-green-100 flex-shrink-0">
                      {item.product.image_url ? (
                        <Image
                          src={getImageSrc(item.product.image_url)}
                          alt={item.product.name}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            // Hide the image and show fallback if it fails to load
                            e.currentTarget.style.display = 'none'
                            e.currentTarget.nextElementSibling?.classList.remove('hidden')
                          }}
                        />
                      ) : null}
                      <div className={`w-full h-full flex items-center justify-center ${item.product.image_url ? 'hidden' : ''}`}>
                        <ShoppingCart className="w-8 h-8 text-green-400" />
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-green-800 truncate">
                        {item.product.name}
                      </h3>
                      <p className="text-green-600 text-sm line-clamp-2">
                        {item.product.description}
                      </p>
                      <p className="text-green-700 font-medium mt-1">
                        {formatPrice(item.product.price)} each
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center border border-green-200 rounded-lg">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleQuantityUpdate(item.product_id, item.quantity - 1)}
                          disabled={isUpdating === item.product_id}
                          className="h-8 w-8 p-0 hover:bg-green-50"
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="px-3 py-1 text-sm font-medium min-w-[2rem] text-center">
                          {item.quantity}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleQuantityUpdate(item.product_id, item.quantity + 1)}
                          disabled={isUpdating === item.product_id}
                          className="h-8 w-8 p-0 hover:bg-green-50"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>

                      {/* Remove Button */}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveItem(item.product_id)}
                        disabled={isUpdating === item.product_id}
                        className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* Subtotal */}
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-800">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Clear Cart Button */}
            <div className="flex justify-end">
              <Button
                variant="outline"
                onClick={handleClearCart}
                className="border-red-200 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear Cart
              </Button>
            </div>
          </div>

          {/* Order Summary & Promotions */}
          <div className="space-y-6">
            {/* Promotional Offers */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-green-800">Special Offers</h2>
              
              <Card className="border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Gift className="w-5 h-5 text-green-600" />
                    <CardTitle className="text-green-800 text-lg">Buy 3 Get 1 Free</CardTitle>
                    <Badge className="bg-green-600 text-white">Active</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-green-700 text-sm mb-3">
                    Add one more energy bar to get 1 absolutely FREE!
                  </p>
                  <div className="text-xs text-green-600">
                    * Mix and match any flavors
                  </div>
                </CardContent>
              </Card>

              <Card className="border-emerald-200 bg-gradient-to-r from-emerald-50 to-green-50">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Percent className="w-5 h-5 text-emerald-600" />
                    <CardTitle className="text-emerald-800 text-lg">Free Shipping</CardTitle>
                    <Badge className="bg-emerald-600 text-white">Available</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-emerald-700 text-sm mb-3">
                    Free shipping on orders above ₹500
                  </p>
                  <div className="text-xs text-emerald-600">
                    * Valid for all locations
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-green-800">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-green-700">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                
                <div className="flex justify-between text-green-700">
                  <span>Shipping</span>
                  <span className="text-green-600">
                    {totalPrice >= 500 ? 'FREE' : formatPrice(50)}
                  </span>
                </div>

                {totalPrice >= 500 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Shipping Discount</span>
                    <span>-{formatPrice(50)}</span>
                  </div>
                )}

                <div className="border-t border-green-200 pt-4">
                  <div className="flex justify-between text-lg font-bold text-green-800">
                    <span>Total</span>
                    <span>{formatPrice(totalPrice >= 500 ? totalPrice : totalPrice + 50)}</span>
                  </div>
                </div>

                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Proceed to Checkout
                </Button>

                <div className="flex items-center gap-2 text-sm text-green-600">
                  <Truck className="w-4 h-4" />
                  <span>Free shipping on orders above ₹500</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
