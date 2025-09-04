'use client';

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Eye, Heart, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ProductsSection() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  const toggleFavorite = (id: number) => {
    const next = new Set(favorites);
    next.has(id) ? next.delete(id) : next.add(id);
    setFavorites(next);
  };

  const products = [
    { id: 1, img: "assets/strawberry-energy-bar.jpg.png", name: "Strawberry Energy Bar", isNew: true, isSale: true },
    { id: 2, img: "assets/fig-apricot-energy-bar.jpg.png", name: "Fig & Apricot Energy Bar", isNew: false, isSale: true },
    { id: 3, img: "assets/peanut-energy-bar.jpg.png", name: "Peanut Energy Bar", isNew: false, isSale: true },
    { id: 4, img: "assets/coffee-energy-bar.jpg.png", name: "Coffee Energy Bar", isNew: true, isSale: false },
    { id: 5, img: "assets/cranberry-energy-bar.jpg.png", name: "Cranberry Energy Bar", isNew: false, isSale: true },
    { id: 6, img: "assets/mixed.png", name: "Mixed Pack Energy Bars", isNew: true, isSale: true },
  ] as const;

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
                  <div className="aspect-square overflow-hidden bg-muted">
                    <motion.img
                      src={p.img}
                      alt={p.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.5 }}
                    />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hovered === p.id ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>

                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {p.isNew && (
                      <Badge className="bg-green-600 text-white"><Zap className="w-3 h-3 mr-1" />New</Badge>
                    )}
                    {p.isSale && (
                      <Badge variant="destructive" className="text-white">Sale</Badge>
                    )}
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
                        <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                          <ShoppingCart className="w-4 h-4 mr-2" /> Add to Cart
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
                  <CardDescription>Box of 10 bars</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-semibold text-green-700">₹725</span>
                      <span className="text-sm text-gray-500 line-through">₹750</span>
                    </div>
                    <Badge variant="outline">Save ₹25</Badge>
                  </div>
                  <Button className="w-full bg-green-600 hover:bg-green-700">Add to Cart</Button>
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
    </section>
  );
}
