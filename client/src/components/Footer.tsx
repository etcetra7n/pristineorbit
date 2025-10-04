import { Link } from "wouter";
import { Linkedin, Twitter, Youtube, Mail, Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-muted/20 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl px-2"><Sparkles /></span>
              </div>
              <span className="font-bold text-xl">PristineOrbit</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Leading the way in sustainable space operations through advanced debris removal technology.
            </p>
            <div className="flex gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-muted rounded-md flex items-center justify-center hover-elevate"
                data-testid="link-linkedin"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-muted rounded-md flex items-center justify-center hover-elevate"
                data-testid="link-twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-muted rounded-md flex items-center justify-center hover-elevate"
                data-testid="link-youtube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="mailto:info@orbitclear.com"
                className="w-9 h-9 bg-muted rounded-md flex items-center justify-center hover-elevate"
                data-testid="link-email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/services#leo" className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block" data-testid="link-footer-leo">
                  LEO Debris Removal
                </a>
              </li>
              <li>
                <a href="/services#geo" className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block" data-testid="link-footer-geo">
                  GEO Servicing
                </a>
              </li>
              <li>
                <a href="/services#collision" className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block" data-testid="link-footer-collision">
                  Collision Avoidance
                </a>
              </li>
              <li>
                <a href="/services#tracking" className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block" data-testid="link-footer-tracking">
                  Debris Tracking
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/about" className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block" data-testid="link-footer-about">
                  About Us
                </a>
              </li>
              <li>
                <a href="/technology" className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block" data-testid="link-footer-technology">
                  Technology
                </a>
              </li>
              <li>
                <a href="/newsroom" className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block" data-testid="link-footer-newsroom">
                  Newsroom
                </a>
              </li>
              <li>
                <a href="/careers" className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block" data-testid="link-footer-careers">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Connect</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/contact" className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block" data-testid="link-footer-contact">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/partners" className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block" data-testid="link-footer-partners">
                  Partners
                </a>
              </li>
              <li>
                <a href="/support" className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block" data-testid="link-footer-support">
                  Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; 2025 OrbitClear. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-foreground hover-elevate px-2 py-1 rounded-md" data-testid="link-footer-privacy">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-foreground hover-elevate px-2 py-1 rounded-md" data-testid="link-footer-terms">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
