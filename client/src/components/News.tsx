import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import newsImage1 from "@assets/generated_images/News_debris_capture_mission_00f41c19.png";
import newsImage2 from "@assets/generated_images/News_partnership_announcement_68b803fe.png";
import newsImage3 from "@assets/generated_images/News_technology_breakthrough_lab_f9d9a6c3.png";
import newsImage4 from "@assets/generated_images/News_environmental_impact_comparison_b3a4077b.png";

const articles = [
  {
    id: "mission-success",
    category: "Operations",
    date: "October 2, 2025",
    title: "OrbitClear Successfully Removes 47 Debris Objects in Single LEO Mission",
    excerpt: "Our latest debris removal mission achieved record-breaking results, capturing and deorbiting 47 pieces of fragmentation debris...",
    image: newsImage1,
  },
  {
    id: "esa-partnership",
    category: "Partnerships",
    date: "September 28, 2025",
    title: "ESA Partners with OrbitClear for Multi-Year Debris Removal Program",
    excerpt: "The European Space Agency has selected OrbitClear as their primary partner for a comprehensive orbital cleanup initiative...",
    image: newsImage2,
  },
  {
    id: "tech-breakthrough",
    category: "Technology",
    date: "September 15, 2025",
    title: "New Autonomous Capture System Reduces Mission Time by 40%",
    excerpt: "Our advanced AI-powered robotic systems now enable faster, more efficient debris capture with enhanced safety margins...",
    image: newsImage3,
  },
  {
    id: "impact-report",
    category: "Sustainability",
    date: "September 1, 2025",
    title: "Annual Impact Report: 15% Reduction in LEO Collision Risk Achieved",
    excerpt: "OrbitClear's operations have measurably reduced collision probabilities in critical orbital regions, supporting safer space operations...",
    image: newsImage4,
  },
];

export default function News() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl font-bold" data-testid="text-news-heading">
            Latest News & Updates
          </h2>
          <Button variant="outline" asChild className="hidden md:flex" data-testid="button-newsroom">
            <Link href="/newsroom">
              Visit Newsroom <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {articles.map((article) => (
            <Card
              key={article.id}
              className="group hover-elevate transition-all duration-300 overflow-hidden"
              data-testid={`card-news-${article.id}`}
            >
              <div className="grid sm:grid-cols-5 gap-0">
                <div className="sm:col-span-2 aspect-[4/3] sm:aspect-auto overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="sm:col-span-3 p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Badge variant="secondary">{article.category}</Badge>
                    <span className="text-sm text-muted-foreground">{article.date}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 line-clamp-2">{article.title}</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">{article.excerpt}</p>
                  <Link
                    href={`/news/${article.id}`}
                    className="inline-flex items-center text-primary font-medium hover-elevate px-2 py-1 rounded-md"
                    data-testid={`link-news-${article.id}`}
                  >
                    Read More <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" asChild data-testid="button-newsroom-mobile">
            <Link href="/newsroom">
              Visit Newsroom <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
