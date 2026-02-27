import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { ScreenshotCarousel } from "@/components/3d/ScreenshotCarousel";
import { PricingSection } from "@/components/sections/PricingSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Apple, Instagram, Twitter, Linkedin, ArrowRight } from "lucide-react";
import NextLink from "next/link";
import { Button } from "@/components/ui/Button";
import { PageWrapper } from "@/components/layout/PageWrapper";

export default function Home() {
  return (
    <PageWrapper>
      <main className="min-h-screen">
        {/* Navigation (Simple fixed header) */}
        <header className="fixed top-0 left-0 right-0 h-20 bg-background/80 backdrop-blur-md border-b border-border z-50 flex items-center justify-between px-6 lg:px-24">
          <a href="#hero" className="font-heading text-2xl font-bold tracking-wider text-primary hover:text-accent transition-colors">
            THE STYLIST
          </a>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-8 text-sm font-medium text-primary/70 font-body">
              <a href="#features" className="hover:text-accent transition-colors">Features</a>
              <a href="#how-it-works" className="hover:text-accent transition-colors">How it works</a>
              <a href="#pricing" className="hover:text-accent transition-colors">Pricing</a>
            </div>
            <Button className="bg-[#0A84FF] hover:bg-[#0070DF] text-white px-4 py-2 rounded-xl font-medium text-sm transition-all shadow-lg shadow-[#0A84FF]/20 flex items-center justify-center gap-2">
              <Apple className="w-4 h-4" />
              <span className="hidden sm:inline">App Store</span>
            </Button>
          </div>
        </header>

        {/* Main Sections */}
        <div className="pt-20">
          <div id="hero"><HeroSection /></div>
          <div id="features"><FeaturesSection /></div>
          <div id="how-it-works"><HowItWorksSection /></div>

          {/* Abstract separation / Screenshot Carousel */}
          <div id="screenshots" className="w-full">
            <ScreenshotCarousel />
          </div>

          <div id="pricing"><PricingSection /></div>
          <div id="faq"><FAQSection /></div>
          <div id="contact"><ContactSection /></div>
        </div>

        {/* Luxury Footer */}
        <footer className="bg-[#1E120A] text-[#F8F4EE] pt-24 pb-12 border-t border-[#3A2C24]">
          <div className="max-w-7xl mx-auto px-6 lg:px-24">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
              {/* Brand Column */}
              <div className="lg:col-span-2 flex flex-col items-start">
                <div className="font-heading text-4xl font-bold tracking-widest text-[#C3A05A] mb-6">
                  THE STYLIST<span className="text-[#F8F4EE]">.</span>
                </div>
                <p className="text-[#E8E2D9] text-sm leading-relaxed mb-8 max-w-sm">
                  Elevate your everyday aesthetic with AI-driven, brutally honest fashion advice. Your personal stylist, perfectly tailored, always in your pocket.
                </p>

                {/* App Store Download Button (Dark Mode) */}
                <button className="bg-[#4B3C34] hover:bg-[#C3A05A] text-white hover:text-black px-6 py-3 rounded-2xl font-medium text-sm transition-all duration-300 flex items-center justify-center gap-3 border border-[#3A2C24] hover:border-[#C3A05A] group shadow-xl">
                  <Apple className="w-5 h-5 transition-transform group-hover:scale-110" />
                  <div className="flex flex-col items-start transition-colors">
                    <span className="text-[10px] leading-none opacity-70 group-hover:opacity-100 uppercase tracking-wider mb-1">Download on the</span>
                    <span className="text-sm font-bold leading-none">App Store</span>
                  </div>
                </button>
              </div>

              {/* Links Columns */}
              <div>
                <h4 className="font-heading text-lg font-bold text-[#F8F4EE] mb-6 tracking-wide">Product</h4>
                <ul className="space-y-4 text-sm font-body text-[#E8E2D9]/70">
                  <li><a href="#features" className="hover:text-[#C3A05A] transition-colors relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[1px] after:bottom-0 after:left-0 after:bg-[#C3A05A] after:origin-bottom-right after:transition-transform hover:after:scale-x-100 hover:after:origin-bottom-left">Features</a></li>
                  <li><a href="#how-it-works" className="hover:text-[#C3A05A] transition-colors relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[1px] after:bottom-0 after:left-0 after:bg-[#C3A05A] after:origin-bottom-right after:transition-transform hover:after:scale-x-100 hover:after:origin-bottom-left">How it Works</a></li>
                  <li><a href="#pricing" className="hover:text-[#C3A05A] transition-colors relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[1px] after:bottom-0 after:left-0 after:bg-[#C3A05A] after:origin-bottom-right after:transition-transform hover:after:scale-x-100 hover:after:origin-bottom-left">Pricing</a></li>
                  <li><a href="#faq" className="hover:text-[#C3A05A] transition-colors relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[1px] after:bottom-0 after:left-0 after:bg-[#C3A05A] after:origin-bottom-right after:transition-transform hover:after:scale-x-100 hover:after:origin-bottom-left">FAQ</a></li>
                </ul>
              </div>

              {/* Newsletter Column */}
              <div>
                <h4 className="font-heading text-lg font-bold text-[#F8F4EE] mb-6 tracking-wide">The Briefing</h4>
                <p className="text-sm text-[#E8E2D9]/70 mb-4">Receive curated style tips and exclusive offers weekly.</p>
                <form className="relative flex items-center">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full bg-[#2A1B12] border border-[#3A2C24] text-[#F8F4EE] text-sm rounded-xl py-3 px-4 pr-12 focus:outline-none focus:border-[#C3A05A] placeholder:text-[#E8E2D9]/40 transition-colors"
                  />
                  <button type="submit" className="absolute right-2 p-2 bg-[#C3A05A] hover:bg-[#b08c4a] text-black rounded-lg transition-colors group">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              </div>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#3A2C24] to-transparent mb-8" />

            {/* Bottom Bar */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-[#E8E2D9]/50 text-xs font-body tracking-wider uppercase">
                &copy; {new Date().getFullYear()} The Stylist App. All rights reserved.
              </div>

              <div className="flex gap-6">
                <a href="#" className="text-[#E8E2D9]/50 hover:text-[#C3A05A] transition-colors" aria-label="Instagram">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-[#E8E2D9]/50 hover:text-[#C3A05A] transition-colors" aria-label="Twitter">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-[#E8E2D9]/50 hover:text-[#C3A05A] transition-colors" aria-label="LinkedIn">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>

              <div className="flex gap-6 text-xs text-[#E8E2D9]/50 font-body uppercase tracking-widest">
                <NextLink href="/privacy" className="hover:text-[#C3A05A] transition-colors">Privacy</NextLink>
                <NextLink href="/terms" className="hover:text-[#C3A05A] transition-colors">Terms</NextLink>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </PageWrapper>
  );
}
