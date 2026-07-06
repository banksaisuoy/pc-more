"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { premiumFeatures, heroStats } from "@/lib/mockData";
import { ShoppingCart, Cpu, Box, Wind, Zap, ThermometerSnowflake, MonitorSmartphone, ChevronRight, Menu, X } from "lucide-react";
import Link from "next/link";

// Simple icon map to handle dynamic icons from mock data
const IconMap: Record<string, React.ElementType> = {
  ThermometerSnowflake,
  Cpu,
  Box,
  MemoryStick: MonitorSmartphone, // Using MonitorSmartphone as a fallback for MemoryStick
  Wind,
  Zap,
};

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
      },
    },
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navbar - Glassmorphic */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="h-6 w-6 text-purple-400" />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
              PC More Premium
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Components</Link>
            <Link href="/" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Pre-builts</Link>
            <Link href="/" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Support</Link>
          </nav>

          <div className="flex items-center gap-4">
            <Button className="relative p-2" aria-label="Shopping Cart" onClick={() => alert('View Cart functionality coming soon!')}>
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-pink-600 text-[10px] font-bold text-white"
                >
                  {cartCount}
                </motion.span>
              )}
            </Button>

            <Button className="hidden md:inline-flex bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-none">
              Sign In
            </Button>

            <button
              className="md:hidden p-2 text-gray-300"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-white/10 bg-black/40 backdrop-blur-xl"
          >
            <nav className="flex flex-col p-4 gap-4">
              <Link href="/" className="text-sm font-medium text-gray-300 hover:text-white p-2 rounded-md hover:bg-white/5">Components</Link>
              <Link href="/" className="text-sm font-medium text-gray-300 hover:text-white p-2 rounded-md hover:bg-white/5">Pre-builts</Link>
              <Link href="/" className="text-sm font-medium text-gray-300 hover:text-white p-2 rounded-md hover:bg-white/5">Support</Link>
              <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 border-none">Sign In</Button>
            </nav>
          </motion.div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32">
          {/* Decorative background elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-[120px] -z-10 pointer-events-none" />

          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-3xl mx-auto space-y-8"
            >
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
                Build the <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">Ultimate</span> Rig
              </h1>
              <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
                Discover our premium selection of cutting-edge components. Engineered for extreme performance, designed for breathtaking aesthetics.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button asChild className="h-12 px-8 text-lg bg-white text-black hover:bg-gray-200 border-none">
                  <Link href="#components">Explore Components</Link>
                </Button>
                <Button asChild className="h-12 px-8 text-lg group">
                  <Link href="#components">
                    View Pre-builts
                    <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
            >
              {heroStats.map((stat, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Features/Products Grid */}
        <section id="components" className="py-20 bg-black/20">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Premium Hardware</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">Elevate your setup with our meticulously engineered components, crafted for enthusiasts who demand the best.</p>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {premiumFeatures.map((feature) => {
                const IconComponent = IconMap[feature.icon] || Cpu;

                return (
                  <motion.div key={feature.id} variants={itemVariants}>
                    <Card className="h-full flex flex-col group hover:border-purple-500/50 transition-colors duration-300">
                      <CardHeader>
                        <div className="h-12 w-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4 text-purple-400 group-hover:scale-110 transition-transform duration-300">
                          <IconComponent className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-xl">{feature.title}</CardTitle>
                        <CardDescription className="text-gray-400 mt-2 line-clamp-2">
                          {feature.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <div className="flex items-end gap-2">
                          <span className="text-2xl font-bold text-white">{feature.price}</span>
                          <span className="text-sm text-gray-500 mb-1">({feature.stock} in stock)</span>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button
                          className="w-full bg-white/10 hover:bg-purple-600/80 hover:text-white border-white/10 group-hover:border-purple-500/50 transition-all"
                          onClick={handleAddToCart}
                        >
                          Add to Cart
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/60 backdrop-blur-lg pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Cpu className="h-6 w-6 text-purple-400" />
                <span className="text-xl font-bold text-white">PC More</span>
              </div>
              <p className="text-sm text-gray-400">
                Crafting the future of high-performance computing, one premium component at a time.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/" className="hover:text-purple-400 transition-colors">Processors</Link></li>
                <li><Link href="/" className="hover:text-purple-400 transition-colors">Graphics Cards</Link></li>
                <li><Link href="/" className="hover:text-purple-400 transition-colors">Motherboards</Link></li>
                <li><Link href="/" className="hover:text-purple-400 transition-colors">Cooling Solutions</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/" className="hover:text-purple-400 transition-colors">About Us</Link></li>
                <li><Link href="/" className="hover:text-purple-400 transition-colors">Careers</Link></li>
                <li><Link href="/" className="hover:text-purple-400 transition-colors">Blog</Link></li>
                <li><Link href="/" className="hover:text-purple-400 transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/" className="hover:text-purple-400 transition-colors">Terms of Service</Link></li>
                <li><Link href="/" className="hover:text-purple-400 transition-colors">Privacy Policy</Link></li>
                <li><Link href="/" className="hover:text-purple-400 transition-colors">Returns</Link></li>
                <li><Link href="/" className="hover:text-purple-400 transition-colors">Warranty</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} PC More Premium. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <Link href="/" className="hover:text-white transition-colors">Twitter</Link>
              <Link href="/" className="hover:text-white transition-colors">Discord</Link>
              <Link href="/" className="hover:text-white transition-colors">GitHub</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}