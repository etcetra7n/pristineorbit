import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Search } from "lucide-react";
import { Link } from "wouter";
import newsImage1 from "@assets/generated_images/News_debris_capture_mission_00f41c19.png";
import newsImage2 from "@assets/generated_images/News_partnership_announcement_68b803fe.png";
import newsImage3 from "@assets/generated_images/News_technology_breakthrough_lab_f9d9a6c3.png";
import newsImage4 from "@assets/generated_images/News_environmental_impact_comparison_b3a4077b.png";

const allArticles = [
  {
    id: "mission-success",
    category: "Operations",
    date: "October 2, 2025",
    title: "OrbitClear Successfully Removes 47 Debris Objects in Single LEO Mission",
    excerpt: "Our latest debris removal mission achieved record-breaking results, capturing and deorbiting 47 pieces of fragmentation debris in a single operation. This milestone demonstrates the efficiency of our advanced autonomous capture systems.",
    image: newsImage1,
    featured: true,
  },
  {
    id: "esa-partnership",
    category: "Partnerships",
    date: "September 28, 2025",
    title: "ESA Partners with OrbitClear for Multi-Year Debris Removal Program",
    excerpt: "The European Space Agency has selected OrbitClear as their primary partner for a comprehensive orbital cleanup initiative spanning 2025-2030, targeting high-risk debris in critical LEO corridors.",
    image: newsImage2,
    featured: true,
  },
  {
    id: "tech-breakthrough",
    category: "Technology",
    date: "September 15, 2025",
    title: "New Autonomous Capture System Reduces Mission Time by 40%",
    excerpt: "Our advanced AI-powered robotic systems now enable faster, more efficient debris capture with enhanced safety margins, representing a major leap forward in orbital cleanup technology.",
    image: newsImage3,
    featured: false,
  },
  {
    id: "impact-report",
    category: "Sustainability",
    date: "September 1, 2025",
    title: "Annual Impact Report: 15% Reduction in LEO Collision Risk Achieved",
    excerpt: "OrbitClear's operations have measurably reduced collision probabilities in critical orbital regions, supporting safer space operations for commercial and government satellites worldwide.",
    image: newsImage4,
    featured: false,
  },
  {
    id: "japan-contract",
    category: "Partnerships",
    date: "August 20, 2025",
    title: "JAXA Awards OrbitClear Contract for GEO Satellite Servicing",
    excerpt: "Japan Aerospace Exploration Agency has contracted OrbitClear to provide life-extension services for two geostationary communications satellites, demonstrating confidence in our multi-orbit capabilities.",
    image: newsImage2,
    featured: false,
  },
  {
    id: "leo-milestone",
    category: "Operations",
    date: "August 5, 2025",
    title: "2,500th Debris Object Successfully Removed from LEO",
    excerpt: "OrbitClear reaches significant milestone in space sustainability efforts, having safely deorbited over 2,500 pieces of orbital debris since operations began in 2019.",
    image: newsImage1,
    featured: false,
  },
];

const categories = ["All", "Operations", "Partnerships", "Technology", "Sustainability"];

export default function Newsroom() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = allArticles.filter((article) => {
    const matchesCategory = selectedCategory === "All" || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredArticles = filteredArticles.filter(a => a.featured);
  const regularArticles = filteredArticles.filter(a => !a.featured);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="text-newsroom-heading">
              Newsroom
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-95">
              Latest updates on our missions, partnerships, and advances in space debris removal
            </p>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                    data-testid={`button-category-${category.toLowerCase()}`}
                  >
                    {category}
                  </Button>
                ))}
              </div>
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="input-search"
                />
              </div>
            </div>
          </div>
        </section>

        {featuredArticles.length > 0 && (
          <section className="py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold mb-8" data-testid="text-featured-heading">
                Featured Stories
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                {featuredArticles.map((article) => (
                  <Card
                    key={article.id}
                    className="group hover-elevate transition-all duration-300 overflow-hidden"
                    data-testid={`card-featured-${article.id}`}
                  >
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge variant="secondary">{article.category}</Badge>
                        <span className="text-sm text-muted-foreground">{article.date}</span>
                      </div>
                      <h3 className="text-2xl font-semibold mb-3">{article.title}</h3>
                      <p className="text-muted-foreground mb-4">{article.excerpt}</p>
                      <Link
                        href={`/news/${article.id}`}
                        className="inline-flex items-center text-primary font-medium hover-elevate px-2 py-1 rounded-md"
                        data-testid={`link-featured-${article.id}`}
                      >
                        Read Full Story <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-8" data-testid="text-all-articles-heading">
              {selectedCategory === "All" ? "All Articles" : `${selectedCategory} Articles`}
            </h2>
            {regularArticles.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regularArticles.map((article) => (
                  <Card
                    key={article.id}
                    className="group hover-elevate transition-all duration-300 overflow-hidden"
                    data-testid={`card-article-${article.id}`}
                  >
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge variant="secondary">{article.category}</Badge>
                        <span className="text-sm text-muted-foreground">{article.date}</span>
                      </div>
                      <h3 className="text-xl font-semibold mb-2 line-clamp-2">{article.title}</h3>
                      <p className="text-muted-foreground mb-4 line-clamp-2 text-sm">{article.excerpt}</p>
                      <Link
                        href={`/news/${article.id}`}
                        className="inline-flex items-center text-primary font-medium hover-elevate px-2 py-1 rounded-md text-sm"
                        data-testid={`link-article-${article.id}`}
                      >
                        Read More <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No articles found matching your criteria.</p>
              </div>
            )}
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Media Inquiries</h2>
            <p className="text-muted-foreground mb-6">
              For press releases, interviews, or media materials, please contact our communications team.
            </p>
            <Button asChild data-testid="button-media-contact">
              <Link href="/contact">Contact Media Relations</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
