/**
 * Custom hook to fetch products from Supabase
 */

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Database } from '@/lib/supabase'

type Product = Database['public']['Tables']['products']['Row']

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const { data, error } = await (supabase as any)
          .from('products')
          .select('*')
          .eq('in_stock', true)
          .order('name')

        if (error) {
          setError(error.message)
          return
        }

        // Transform image URLs to be valid for Next.js Image component
        const transformedProducts = (data || []).map(product => ({
          ...product,
          image_url: product.image_url ? `/${product.image_url}` : null
        }))
        
        setProducts(transformedProducts)
      } catch (err) {
        setError('Failed to fetch products')
        console.error('Error fetching products:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return { products, loading, error }
}
