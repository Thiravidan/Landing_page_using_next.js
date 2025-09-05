'use client';

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Eye, Heart, Zap, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { AuthModal } from "@/components/auth/AuthModal";
import { useProducts } from "@/hooks/useProducts";
import Image from "next/image";

export default function ProductsSection() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [addingToCart, setAddingToCart] = useState<string | null>(null);
  
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { products, loading: productsLoading, error: productsError } = useProducts();

  // Debug: Log products to see what we're getting
  console.log('Products loaded:', products);

  // Helper function to format image URLs
  const getImageSrc = (imageUrl: string | null) => {
    if (!imageUrl) return "/assets/placeholder-product.jpg";
    
    // If it's already a full URL, return as is
    if (imageUrl.startsWith('http')) {
      return imageUrl;
    }
    
    // If it already starts with /, return as is (useProducts hook already transforms it)
    if (imageUrl.startsWith('/')) {
      return imageUrl;
    }
    
    // If it's a relative path, ensure it starts with /
    if (imageUrl.startsWith('assets/')) {
      return `/${imageUrl}`;
    }
    
    // If it doesn't start with assets/, add it
    return `/assets/${imageUrl}`;
  };

  const toggleFavorite = (id: string) => {
    const next = new Set(favorites);
    next.has(id) ? next.delete(id) : next.add(id);
    setFavorites(next);
  };

  const handleAddToCart = async (productId: string) => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }

    setAddingToCart(productId);
    try {
      await addToCart(productId, 1);
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setAddingToCart(null);
    }
  };

  // Show loading state
  if (productsLoading) {
    return (
      <section id="shop" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-green-800 mb-4">
              Our Delicious Energy Bars
            </h2>
            <p className="text-xl text-green-700 max-w-2xl mx-auto">
              Crafted with sweet essences extracted from dates and raisins for natural sweetness
            </p>
          </div>
          <div className="flex justify-center">
            <div className="w-16 h-16 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
          </div>
        </div>
      </section>
    );
  }

  // Show error state
  if (productsError) {
    return (
      <section id="shop" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-green-800 mb-4">
              Our Delicious Energy Bars
            </h2>
            <p className="text-xl text-green-700 max-w-2xl mx-auto">
              Crafted with sweet essences extracted from dates and raisins for natural sweetness
            </p>
          </div>
          <div className="text-center">
            <p className="text-red-600 mb-4">Error loading products: {productsError}</p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="shop" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-green-800 mb-4">
            Our Delicious Energy Bars
          </h2>
          <p className="text-xl text-green-700 max-w-2xl mx-auto">
            Crafted with sweet essences extracted from dates and raisins for natural sweetness
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.length === 0 && (
            <div className="col-span-full text-center py-8">
              <p className="text-green-600">No products found. Please check your database connection.</p>
            </div>
          )}
          {products.map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onHoverStart={() => setHovered(p.id)}
              onHoverEnd={() => setHovered(null)}
              className="group relative"
            >
              <Card className="border-green-200 overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
                <div className="relative overflow-hidden">
                  <div className="aspect-square overflow-hidden bg-muted relative">
                    <motion.div
                      className="w-full h-full"
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Image
                        src={getImageSrc(p.image_url)}
                        alt={p.name}
                        fill
                        className="object-cover"
                        onError={(e) => {
                          console.log('Image failed to load:', getImageSrc(p.image_url));
                          console.log('Product data:', p);
                          // Fallback to placeholder if image fails to load
                          e.currentTarget.src = "/assets/placeholder-product.jpg"
                        }}
                        onLoad={() => {
                          console.log('Image loaded successfully:', getImageSrc(p.image_url));
                        }}
                      />
                      {/* Debug info */}
                      <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {p.image_url} → {getImageSrc(p.image_url)}
                      </div>
                    </motion.div>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hovered === p.id ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>

                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    <Badge className="bg-green-600 text-white"><Zap className="w-3 h-3 mr-1" />New</Badge>
                    <Badge variant="destructive" className="text-white">Sale</Badge>
                  </div>

                  <motion.button
                    type="button"
                    onClick={() => toggleFavorite(p.id)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm border border-green-200 opacity-0 group-hover:opacity-100 transition-all"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.92 }}
                  >
                    <Heart className={favorites.has(p.id) ? "w-4 h-4 text-red-500 fill-red-500" : "w-4 h-4 text-green-700"} />
                  </motion.button>

                  <AnimatePresence>
                    {hovered === p.id && (
                      <motion.div
                        className="absolute bottom-3 left-3 right-3 flex gap-2"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.25 }}
                      >
                        <Button 
                          size="sm" 
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                          onClick={() => handleAddToCart(p.id)}
                          disabled={addingToCart === p.id}
                        >
                          {addingToCart === p.id ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                          ) : (
                            <ShoppingCart className="w-4 h-4 mr-2" />
                          )}
                          {addingToCart === p.id ? 'Adding...' : 'Add to Cart'}
                        </Button>
                        <Button size="sm" variant="outline" className="bg-white/80 backdrop-blur-sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <CardHeader>
                  <CardTitle className="text-green-800 mt-2">{p.name}</CardTitle>
                  <CardDescription>{p.description || "Premium energy bar"}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-semibold text-green-700">₹{p.price}</span>
                    </div>
                    <Badge variant="outline">In Stock</Badge>
                  </div>
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-700"
                    onClick={() => handleAddToCart(p.id)}
                    disabled={addingToCart === p.id}
                  >
                    {addingToCart === p.id ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Adding...
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 mr-2" />
                        Add to Cart
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              <motion.div
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-500/10 to-emerald-400/10 blur-xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                animate={{ scale: hovered === p.id ? 1.04 : 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        defaultView="login"
      />
    </section>
  );
}
