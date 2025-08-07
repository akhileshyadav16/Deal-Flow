'use client'

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import { AiChat } from "@/components/ai-chat"
import { ArrowRight, Users, TrendingUp, Shield, Zap, Brain, FileText, MessageSquare, BarChart3, Clock, CheckCircle, Star, Globe, Smartphone, Lock, Award, Target, Lightbulb } from 'lucide-react'
import Link from "next/link"

export default function LandingPage() {
  const [scrollY, setScrollY] = useState(0)
  const [isVisible, setIsVisible] = useState({})

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting
          }))
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('[id]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const features = [
    {
      icon: Users,
      title: "Seller-First Matching",
      description: "Revolutionary approach where sellers choose their buyers, ensuring better fit and higher success rates.",
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: Brain,
      title: "AI-Powered Insights",
      description: "Advanced AI analyzes financials, assesses risks, and provides intelligent recommendations for every deal.",
      gradient: "from-blue-600 to-blue-700"
    },
    {
      icon: TrendingUp,
      title: "Guided Workflows",
      description: "Step-by-step acquisition process with automated milestones, reminders, and expert guidance.",
      gradient: "from-blue-500 to-blue-700"
    },
    {
      icon: Shield,
      title: "Secure & Compliant",
      description: "Bank-level security with built-in compliance for all regulatory requirements and data protection.",
      gradient: "from-blue-600 to-blue-800"
    },
    {
      icon: FileText,
      title: "Smart Document Management",
      description: "AI-powered document analysis, automatic categorization, and intelligent summarization.",
      gradient: "from-blue-400 to-blue-600"
    },
    {
      icon: MessageSquare,
      title: "Integrated Communication",
      description: "Built-in messaging, video calls, and collaboration tools to streamline deal discussions.",
      gradient: "from-blue-500 to-blue-700"
    },
    {
      icon: BarChart3,
      title: "Real-Time Analytics",
      description: "Comprehensive deal analytics, market insights, and performance tracking dashboards.",
      gradient: "from-blue-600 to-blue-800"
    },
    {
      icon: Zap,
      title: "Automated Workflows",
      description: "Smart automation reduces manual work by 70%, accelerating deal completion timelines.",
      gradient: "from-blue-500 to-blue-800"
    }
  ]

  const stats = [
    { number: "500+", label: "Successful Deals", icon: CheckCircle },
    { number: "95%", label: "Success Rate", icon: Star },
    { number: "60%", label: "Faster Closings", icon: Clock },
    { number: "$2.5B+", label: "Total Deal Value", icon: TrendingUp }
  ]

  const benefits = [
    {
      title: "For Sellers",
      items: [
        "Choose qualified buyers who match your vision",
        "Maximize deal value with competitive interest",
        "Maintain confidentiality throughout the process",
        "Get expert guidance from deal professionals"
      ],
      gradient: "from-blue-600 to-blue-700"
    },
    {
      title: "For Buyers", 
      items: [
        "Access pre-vetted, quality businesses",
        "AI-powered deal analysis and insights",
        "Streamlined due diligence process",
        "Connect with motivated sellers"
      ],
      gradient: "from-blue-500 to-blue-700"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-blue-100 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950 overflow-x-hidden transition-colors duration-200">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-950/90 backdrop-blur-lg border-b border-blue-100 dark:border-slate-800 transition-all duration-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-lg"></div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">DealFlow</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 font-medium">Features</a>
            <a href="#how-it-works" className="text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 font-medium">How it Works</a>
            <a href="#benefits" className="text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 font-medium">Benefits</a>
            <a href="#pricing" className="text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 font-medium">Pricing</a>
          </nav>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Link href="/login">
              <Button variant="ghost" className="text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200">Sign In</Button>
            </Link>
            <Link href="/onboarding">
              <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-blue-500/5 to-blue-700/10 dark:from-blue-400/5 dark:via-blue-600/10 dark:to-blue-800/5"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        ></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-blue-200 dark:from-slate-800 dark:to-slate-700 text-blue-700 dark:text-blue-300 text-sm font-medium mb-8 animate-pulse">
              <Lightbulb className="w-4 h-4 mr-2" />
              Revolutionary Business Acquisition Platform
            </div>
            <h1 className="text-6xl md:text-7xl font-bold text-gray-900 dark:text-white mb-8 leading-tight">
              Where Business Dreams
              <span className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 dark:from-blue-400 dark:via-blue-500 dark:to-blue-600 bg-clip-text text-transparent block mt-2">
                Meet Reality
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              The first platform where sellers choose their buyers. Powered by AI insights, streamlined workflows, 
              and guided acquisition processes that actually close deals.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <Link href="/onboarding?type=seller">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-10 py-4 text-lg shadow-2xl hover:shadow-3xl transition-all duration-200 transform hover:scale-105">
                  I'm Selling a Business
                  <ArrowRight className="ml-3 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/onboarding?type=buyer">
                <Button size="lg" variant="outline" className="border-2 border-blue-200 dark:border-slate-600 hover:bg-blue-50 dark:hover:bg-slate-800 px-10 py-4 text-lg hover:border-blue-300 dark:hover:border-slate-500 transition-all duration-200 transform hover:scale-105">
                  I'm Looking to Buy
                </Button>
              </Link>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className={`text-center transform transition-all duration-300 ${
                    isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                  id={index === 0 ? "hero" : undefined}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full mb-3">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-400 dark:to-blue-500 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 dark:text-slate-400 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div 
            className={`text-center mb-20 transform transition-all duration-300 ${
              isVisible.features ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
            id="features"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-blue-200 dark:from-slate-800 dark:to-slate-700 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6">
              <Star className="w-4 h-4 mr-2" />
              Powerful Features
            </div>
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Why <span className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-400 dark:to-blue-500 bg-clip-text text-transparent">DealFlow</span> Works
            </h2>
            <p className="text-xl text-gray-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
              We've reimagined business acquisitions from the ground up, addressing every friction point 
              in the traditional process with cutting-edge technology and intelligent automation.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className={`group border-0 shadow-lg hover:shadow-2xl transition-all duration-200 transform hover:scale-105 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm ${
                  isVisible.features ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <CardContent className="p-8 text-center h-full flex flex-col">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200 shadow-lg`}>
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-slate-300 leading-relaxed flex-grow">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-900 dark:to-slate-800">
        <div className="container mx-auto px-4">
          <div 
            className={`text-center mb-20 transform transition-all duration-300 ${
              isVisible.howItWorks ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
            id="howItWorks"
          >
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
              How It <span className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-400 dark:to-blue-500 bg-clip-text text-transparent">Works</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-slate-300 max-w-3xl mx-auto">
              Our streamlined process makes business acquisitions simple, secure, and successful
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {[
              {
                step: "01",
                title: "Smart Onboarding",
                description: "Complete our intelligent questionnaire that creates your perfect buyer or seller profile using AI matching algorithms.",
                icon: Target
              },
              {
                step: "02", 
                title: "AI-Powered Matching",
                description: "Our advanced AI analyzes thousands of data points to connect you with the most compatible partners for your deal.",
                icon: Brain
              },
              {
                step: "03",
                title: "Guided Deal Process",
                description: "Follow our proven workflow with automated milestones, document management, and expert support throughout.",
                icon: CheckCircle
              }
            ].map((item, index) => (
              <div 
                key={index}
                className={`text-center transform transition-all duration-300 ${
                  isVisible.howItWorks ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center mx-auto shadow-2xl">
                    <item.icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{item.title}</h3>
                <p className="text-gray-600 dark:text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div 
            className={`text-center mb-20 transform transition-all duration-300 ${
              isVisible.benefits ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
            id="benefits"
          >
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Built for <span className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-400 dark:to-blue-500 bg-clip-text text-transparent">Everyone</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-slate-300 max-w-3xl mx-auto">
              Whether you're buying or selling, our platform is designed to maximize your success
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <Card 
                key={index}
                className={`border-0 shadow-2xl hover:shadow-3xl transition-all duration-200 transform hover:scale-105 bg-gradient-to-br ${benefit.gradient} text-white overflow-hidden ${
                  isVisible.benefits ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-10">
                  <h3 className="text-3xl font-bold mb-8 text-center">{benefit.title}</h3>
                  <ul className="space-y-4">
                    {benefit.items.map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <CheckCircle className="w-6 h-6 text-white/80 mt-0.5 flex-shrink-0" />
                        <span className="text-lg leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Features */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
        <div className="container mx-auto px-4">
          <div 
            className={`text-center mb-20 transform transition-all duration-300 ${
              isVisible.advanced ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
            id="advanced"
          >
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Advanced <span className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-400 dark:to-blue-500 bg-clip-text text-transparent">Technology</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-slate-300 max-w-3xl mx-auto">
              Cutting-edge features that set us apart from traditional business brokers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Globe,
                title: "Global Marketplace",
                description: "Access buyers and sellers worldwide with multi-currency support and international compliance."
              },
              {
                icon: Smartphone,
                title: "Mobile-First Design", 
                description: "Manage deals on-the-go with our responsive mobile app and real-time notifications."
              },
              {
                icon: Lock,
                title: "Enterprise Security",
                description: "Military-grade encryption, SOC 2 compliance, and advanced data protection protocols."
              },
              {
                icon: Award,
                title: "Expert Network",
                description: "Access to vetted lawyers, accountants, and business advisors for professional guidance."
              },
              {
                icon: BarChart3,
                title: "Market Intelligence",
                description: "Real-time market data, valuation models, and industry benchmarking tools."
              },
              {
                icon: Clock,
                title: "24/7 Support",
                description: "Round-the-clock customer support with dedicated deal advisors for complex transactions."
              }
            ].map((feature, index) => (
              <Card 
                key={index}
                className={`border-0 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm ${
                  isVisible.advanced ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <CardContent className="p-8 text-center">
                  <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <feature.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-4">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-slate-300 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        <div 
          className="absolute inset-0 opacity-30"
          style={{ 
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            transform: `translateY(${scrollY * 0.3}px)`
          }}
        ></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div 
            className={`transform transition-all duration-300 ${
              isVisible.cta ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
            id="cta"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Ready to Transform Your Deal?
            </h2>
            <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed">
              Join thousands of successful buyers and sellers who've closed deals faster, 
              more efficiently, and with greater confidence using DealFlow.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/onboarding">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-12 py-4 text-lg font-semibold shadow-2xl hover:shadow-3xl transition-all duration-200 transform hover:scale-105">
                  Start Your Journey
                  <ArrowRight className="ml-3 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-12 py-4 text-lg font-semibold transition-all duration-200 transform hover:scale-105">
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-slate-950 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg"></div>
                <span className="text-xl font-bold">DealFlow</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Revolutionizing business acquisitions with AI-powered matching and streamlined workflows.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-200">For Sellers</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">For Buyers</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-200">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Case Studies</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Webinars</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-200">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 DealFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <AiChat />
    </div>
  )
}
