import { useState } from "react";
import Navigation from "@/components/Navigation";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import PropertyCard from "@/components/PropertyCard";
import { useQuery } from "@tanstack/react-query";
import type { Property } from "@shared/schema";

export default function Landing() {
  const { data: featuredProperties = [], isLoading } = useQuery<Property[]>({
    queryKey: ["/api/properties/featured"],
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&h=1200')"
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                Find Your Perfect
                <span className="text-primary"> Property</span>
              </h1>
              <p className="text-xl mb-8 text-gray-200">
                Streamline your real estate business with intelligent automation. 
                Capture leads, manage clients, and close deals faster than ever before.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center text-lg">
                  <i className="fas fa-check-circle text-primary mr-2" />
                  <span>Automated Lead Management</span>
                </div>
                <div className="flex items-center text-lg">
                  <i className="fas fa-check-circle text-primary mr-2" />
                  <span>Smart Property Matching</span>
                </div>
                <div className="flex items-center text-lg">
                  <i className="fas fa-check-circle text-primary mr-2" />
                  <span>Instant Notifications</span>
                </div>
              </div>
            </div>

            <LeadCaptureForm />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary animated-counter">2,847</div>
              <div className="text-muted-foreground mt-2">Properties Sold</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary animated-counter">156</div>
              <div className="text-muted-foreground mt-2">Active Agents</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary animated-counter">12,439</div>
              <div className="text-muted-foreground mt-2">Leads Generated</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary animated-counter">3.2</div>
              <div className="text-muted-foreground mt-2">Avg Response (mins)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section id="properties" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Featured Properties</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover exceptional properties matched to your preferences through our intelligent automation system
            </p>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border animate-pulse">
                  <div className="h-64 bg-muted" />
                  <div className="p-6 space-y-4">
                    <div className="h-6 bg-muted rounded" />
                    <div className="h-4 bg-muted rounded w-3/4" />
                    <div className="flex justify-between">
                      <div className="h-4 bg-muted rounded w-1/4" />
                      <div className="h-4 bg-muted rounded w-1/4" />
                      <div className="h-4 bg-muted rounded w-1/4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <button className="bg-secondary text-secondary-foreground hover:bg-secondary/80 px-8 py-3 rounded-lg font-semibold" data-testid="button-view-all-properties">
              View All Properties <i className="fas fa-arrow-right ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* Automation Features */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Powerful Automation Features</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Streamline your real estate business with intelligent tools designed to boost productivity and close more deals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <i className="fas fa-magic text-primary text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Intelligent Lead Capture</h3>
              <p className="text-muted-foreground mb-6">
                Advanced forms with smart validation and instant lead scoring to identify high-value prospects automatically.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><i className="fas fa-check text-primary mr-2" />Real-time form validation</li>
                <li><i className="fas fa-check text-primary mr-2" />Lead scoring algorithm</li>
                <li><i className="fas fa-check text-primary mr-2" />Instant notifications</li>
              </ul>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                <i className="fas fa-envelope-open-text text-accent text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Automated Email Campaigns</h3>
              <p className="text-muted-foreground mb-6">
                Send personalized property recommendations and follow-up sequences that nurture leads to conversion.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><i className="fas fa-check text-accent mr-2" />Personalized templates</li>
                <li><i className="fas fa-check text-accent mr-2" />Smart scheduling</li>
                <li><i className="fas fa-check text-accent mr-2" />Performance tracking</li>
              </ul>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6">
                <i className="fas fa-calendar-check text-blue-500 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Smart Scheduling</h3>
              <p className="text-muted-foreground mb-6">
                Integrated calendar management with automatic booking confirmations and reminder systems.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><i className="fas fa-check text-blue-500 mr-2" />Google Calendar sync</li>
                <li><i className="fas fa-check text-blue-500 mr-2" />Automated reminders</li>
                <li><i className="fas fa-check text-blue-500 mr-2" />Conflict prevention</li>
              </ul>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6">
                <i className="fas fa-chart-line text-purple-500 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Performance Analytics</h3>
              <p className="text-muted-foreground mb-6">
                Comprehensive dashboard with real-time metrics to track your success and optimize performance.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><i className="fas fa-check text-purple-500 mr-2" />Real-time dashboards</li>
                <li><i className="fas fa-check text-purple-500 mr-2" />Conversion tracking</li>
                <li><i className="fas fa-check text-purple-500 mr-2" />ROI analysis</li>
              </ul>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6">
                <i className="fas fa-mobile-alt text-orange-500 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Mobile-First Design</h3>
              <p className="text-muted-foreground mb-6">
                Manage your business on the go with our fully responsive mobile interface and native app features.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><i className="fas fa-check text-orange-500 mr-2" />Responsive design</li>
                <li><i className="fas fa-check text-orange-500 mr-2" />Offline capabilities</li>
                <li><i className="fas fa-check text-orange-500 mr-2" />Push notifications</li>
              </ul>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mb-6">
                <i className="fas fa-shield-alt text-red-500 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Enterprise Security</h3>
              <p className="text-muted-foreground mb-6">
                Bank-level security with encrypted data storage and compliance with real estate industry standards.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><i className="fas fa-check text-red-500 mr-2" />End-to-end encryption</li>
                <li><i className="fas fa-check text-red-500 mr-2" />GDPR compliant</li>
                <li><i className="fas fa-check text-red-500 mr-2" />Secure backups</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Property Showcase */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Premium Property Showcase</h2>
            <p className="text-xl text-muted-foreground">
              Explore our curated selection of exceptional properties
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-card rounded-2xl overflow-hidden shadow-xl border border-border">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Luxury apartment interior" 
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Manhattan Luxury Suite</h3>
                  <p className="text-lg"><i className="fas fa-map-marker-alt mr-1" /> Upper West Side, NYC</p>
                </div>
                <div className="absolute top-6 right-6">
                  <span className="bg-primary text-primary-foreground px-4 py-2 rounded-full font-semibold">$1,650,000</span>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">3</div>
                    <div className="text-sm text-muted-foreground">Bedrooms</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">2</div>
                    <div className="text-sm text-muted-foreground">Bathrooms</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">2,100</div>
                    <div className="text-sm text-muted-foreground">Sq Ft</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 py-3 px-6 rounded-lg font-semibold" data-testid="button-virtual-tour">
                    Virtual Tour
                  </button>
                  <button className="bg-secondary text-secondary-foreground hover:bg-secondary/80 py-3 px-6 rounded-lg" data-testid="button-share">
                    <i className="fas fa-share-alt" />
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl overflow-hidden shadow-xl border border-border">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Modern office building" 
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Commercial Office Space</h3>
                  <p className="text-lg"><i className="fas fa-map-marker-alt mr-1" /> Financial District, NYC</p>
                </div>
                <div className="absolute top-6 right-6">
                  <span className="bg-accent text-accent-foreground px-4 py-2 rounded-full font-semibold">$85/sq ft</span>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent">15</div>
                    <div className="text-sm text-muted-foreground">Floors</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent">50k</div>
                    <div className="text-sm text-muted-foreground">Total Sq Ft</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent">200</div>
                    <div className="text-sm text-muted-foreground">Parking</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 py-3 px-6 rounded-lg font-semibold" data-testid="button-schedule-visit">
                    Schedule Visit
                  </button>
                  <button className="bg-secondary text-secondary-foreground hover:bg-secondary/80 py-3 px-6 rounded-lg" data-testid="button-download">
                    <i className="fas fa-download" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">What Our Agents Say</h2>
            <p className="text-xl text-muted-foreground">
              See how PropFlow transforms real estate businesses
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
              <div className="flex items-center mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
                  alt="Agent testimonial" 
                  className="w-16 h-16 rounded-full mr-4 object-cover"
                />
                <div>
                  <div className="font-semibold text-foreground">Jennifer Martinez</div>
                  <div className="text-sm text-muted-foreground">Senior Real Estate Agent</div>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                "PropFlow increased my lead conversion rate by 40%. The automation features save me hours every week, 
                allowing me to focus on what matters most - closing deals."
              </p>
              <div className="flex text-yellow-400">
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
              </div>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
              <div className="flex items-center mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
                  alt="Agent testimonial" 
                  className="w-16 h-16 rounded-full mr-4 object-cover"
                />
                <div>
                  <div className="font-semibold text-foreground">Robert Chen</div>
                  <div className="text-sm text-muted-foreground">Team Lead</div>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                "The AI-powered property matching is incredible. It's like having a personal assistant that never sleeps. 
                My clients are amazed by how quickly we find their perfect match."
              </p>
              <div className="flex text-yellow-400">
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
              </div>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
              <div className="flex items-center mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
                  alt="Agent testimonial" 
                  className="w-16 h-16 rounded-full mr-4 object-cover"
                />
                <div>
                  <div className="font-semibold text-foreground">Lisa Thompson</div>
                  <div className="text-sm text-muted-foreground">Top Producer</div>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                "Since implementing PropFlow, our agency's revenue has grown by 65%. The automated follow-ups ensure 
                no lead falls through the cracks. It's a game-changer for serious agents."
              </p>
              <div className="flex text-yellow-400">
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Real Estate Business?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of successful agents who have automated their workflow and increased their sales by an average of 45%
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary hover:bg-gray-50 px-8 py-4 rounded-lg font-semibold text-lg transition-colors" data-testid="button-watch-demo">
              <i className="fas fa-play mr-2" />Watch Demo
            </button>
            <button className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 rounded-lg font-semibold text-lg transition-colors" data-testid="button-start-trial">
              <i className="fas fa-rocket mr-2" />Start Free Trial
            </button>
          </div>

          <div className="mt-8 text-white/80 text-sm">
            <i className="fas fa-lock mr-1" /> No credit card required • 14-day free trial • Cancel anytime
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <h3 className="text-2xl font-bold text-primary">
                  <i className="fas fa-home mr-2" />PropFlow
                </h3>
              </div>
              <p className="text-muted-foreground mb-6 max-w-md">
                The leading real estate automation platform trusted by agents worldwide. 
                Streamline your business and close more deals with intelligent automation.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <i className="fab fa-twitter text-xl" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <i className="fab fa-linkedin text-xl" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <i className="fab fa-facebook text-xl" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <i className="fab fa-instagram text-xl" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Integrations</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">API</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Training</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Status</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <p className="text-muted-foreground text-sm">
              © 2024 PropFlow. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 sm:mt-0">
              <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
