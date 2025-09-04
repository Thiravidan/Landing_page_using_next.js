import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export type BlogPost = {
  slug: string;
  title: string;
  shortTitle: string;
  date: string;
  excerpt: string;
  image: string;
};

export const posts: BlogPost[] = [
  {
    slug: "healthy-fats-optimal-wellness",
    title: "How to Incorporate Healthy Fats into Your Diet for Optimal Wellness",
    shortTitle: "How to Incorporate Healthy Fats into Your Diet ...",
    date: "February 18, 2025",
    excerpt:
      "There are still many misconceptions among people with the word “fats” thinking it's an absolute villain for maintaining a healthy diet. Contrary to that, many people follow a low-carb diet...",
    image: "assets/blog-healthy-fats.jpg",
  },
  {
    slug: "rise-of-energy-bars-india",
    title: "Exploring the Rise of Energy Bars in India: Trends and Consumer Preferences",
    shortTitle: "Exploring the Rise of Energy Bars in India: Tre...",
    date: "January 23, 2025",
    excerpt:
      "There has been a huge transformation in the Indian snack market over the last few years where consumers have shifted from normal and traditional munchies to something healthy for them....",
    image: "assets/blog-rise-bars.jpg",
  },
  {
    slug: "energy-bars-weight-management",
    title: "Energy Bars and Their Role in Healthy Weight Management",
    shortTitle: "Energy Bars and Their Role in Healthy Weight Ma...",
    date: "December 23, 2024",
    excerpt:
      "The potentially conflicting requirements of controlling obesity and assuring an adequate nutrient intake in today’s environment pose a major problem. Weight loss energy bars can be defined as one product...",
    image: "assets/blog-weight-management.jpg",
  },
  {
    slug: "understanding-superfoods",
    title: "Understanding Superfoods: How to Incorporate Them into Your Daily Diet",
    shortTitle: "Understanding Superfoods: How to Incorporate Th...",
    date: "November 22, 2024",
    excerpt:
      "Today people spend much time at work or other important activities, so individual health should be significant. This can be made possible through the use of at least some of...",
    image: "assets/blog-superfoods.jpg",
  },
  {
    slug: "science-behind-energy-bars",
    title: "THE SCIENCE BEHIND ENERGY BARS: WHAT MAKES THEM EFFECTIVE FOR ATHLETES?",
    shortTitle: "THE SCIENCE BEHIND ENERGY BARS: WHAT MAKES THEM...",
    date: "October 23, 2024",
    excerpt:
      "In sports and fitness, there is an ever-growing population of snack bars, as energy bars for athletes are commonly referred to, to provide fast, easily accessible, and quality nourishment. These...",
    image: "assets/blog-science-athletes.jpg",
  },
  {
    slug: "top-5-energy-bars",
    title: "THE TOP 5 ENERGY BARS AVAILABLE IN THE MARKET",
    shortTitle: "THE TOP 5 ENERGY BARS AVAILABLE IN THE MARKET",
    date: "September 20, 2024",
    excerpt:
      "Keeping up with a healthy lifestyle can be one of the most daunting feats of these times. An already stressful world can sometimes test one's capability to keep up with...",
    image: "assets/blog-top5.jpg",
  },
];

export function BlogList() {
  return (
    <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map((post) => (
        <Card key={post.slug} className="hover:shadow-xl transition-shadow">
          <CardHeader>
            <div className="aspect-[16/10] overflow-hidden rounded-md bg-muted">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
            <CardTitle className="mt-3 text-green-900 line-clamp-2">
              {post.title}
            </CardTitle>
            <CardDescription className="text-xs">{post.date}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-green-700 line-clamp-3">{post.excerpt}</p>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
