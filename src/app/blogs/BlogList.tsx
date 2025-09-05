"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import { useState } from "react";

export type BlogPost = {
  slug: string;
  title: string;
  shortTitle: string;
  date: string;
  excerpt: string;
  image: string;
  category: string;
  readTime: string;
};

export const posts: BlogPost[] = [
  {
    slug: "healthy-fats-optimal-wellness",
    title: "How to Incorporate Healthy Fats into Your Diet for Optimal Wellness",
    shortTitle: "How to Incorporate Healthy Fats into Your Diet ...",
    date: "February 18, 2025",
    excerpt:
      "There are still many misconceptions among people with the word 'fats' thinking it's an absolute villain for maintaining a healthy diet. Contrary to that, many people follow a low-carb diet...",
    image: "assets/blog-rise-bars.jpg.png",
    category: "Nutrition",
    readTime: "5 min read",
  },
  {
    slug: "rise-of-energy-bars-india",
    title: "Exploring the Rise of Energy Bars in India: Trends and Consumer Preferences",
    shortTitle: "Exploring the Rise of Energy Bars in India: Tre...",
    date: "January 23, 2025",
    excerpt:
      "There has been a huge transformation in the Indian snack market over the last few years where consumers have shifted from normal and traditional munchies to something healthy for them....",
    image: "assets/blog-rise1-bars.jpg.png",
    category: "Market Trends",
    readTime: "7 min read",
  },
  {
    slug: "energy-bars-weight-management",
    title: "Energy Bars and Their Role in Healthy Weight Management",
    shortTitle: "Energy Bars and Their Role in Healthy Weight Ma...",
    date: "December 23, 2024",
    excerpt:
      "The potentially conflicting requirements of controlling obesity and assuring an adequate nutrient intake in today's environment pose a major problem. Weight loss energy bars can be defined as one product...",
    image: "assets/blog-weight-management.jpg.png",
    category: "Health",
    readTime: "6 min read",
  },
];

export function BlogList() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map((post, index) => (
        <Card 
          key={post.slug} 
          className="group relative overflow-hidden bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
          onMouseEnter={() => setHoveredCard(post.slug)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 via-emerald-500/0 to-green-600/0 group-hover:from-green-500/5 group-hover:via-emerald-500/5 group-hover:to-green-600/5 transition-all duration-500 z-10"></div>
          
          <CardHeader className="relative z-20 p-0">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              
              {/* Category badge */}
              <Badge className="absolute top-4 left-4 bg-green-600/90 text-white border-0 shadow-lg">
                {post.category}
              </Badge>
              
              {/* Featured badge for first post */}
              {index === 0 && (
                <Badge className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0 shadow-lg">
                  ✨ Featured
                </Badge>
              )}
            </div>
            
            <div className="p-6 pb-4">
              <CardTitle className="text-xl font-bold text-green-900 line-clamp-2 mb-3 group-hover:text-green-700 transition-colors">
                {post.title}
              </CardTitle>
              
              <div className="flex items-center gap-4 text-sm text-green-600 mb-4">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </div>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="relative z-20 p-6 pt-0">
            <p className="text-green-700 line-clamp-3 mb-6 leading-relaxed">
              {post.excerpt}
            </p>
            
            <Button 
              variant="ghost" 
              className="w-full group/btn bg-green-50 hover:bg-green-100 text-green-700 hover:text-green-800 border border-green-200 hover:border-green-300 transition-all duration-300"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Read Article
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
            </Button>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
