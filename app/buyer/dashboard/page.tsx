'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { ThemeToggle } from '@/components/theme-toggle'
import { AiChat } from '@/components/ai-chat'
import { Building2, Search, Filter, TrendingUp, DollarSign, MapPin, Users, Calendar, Star, Heart, Eye, MessageSquare, Settings, Bell, Bookmark } from 'lucide-react'

export default function BuyerDashboard() {
  const [activeTab, setActiveTab] = useState('discover')
  const [searchQuery, setSearchQuery] = useState('')

  const availableBusinesses = [
    {
      id: 1,
      name: 'TechFlow Solutions',
      industry: 'SaaS Technology',
      revenue: '$2.4M ARR',
      employees: 25,
      location: 'San Francisco, CA',
      askingPrice: '$8.5M',
      description: 'Leading customer analytics platform with 500+ enterprise clients',
      growth: '+45%',
      founded: 2019,
      isBookmarked: true,
      matchScore: 95
    },
    {
      id: 2,
      name: 'Digital Marketing Pro',
      industry: 'Marketing Services',
      revenue: '$1.8M ARR',
      employees: 18,
      location: 'Austin, TX',
      askingPrice: '$5.2M',
      description: 'Full-service digital marketing agency specializing in B2B lead generation',
      growth: '+32%',
      founded: 2020,
      isBookmarked: false,
      matchScore: 88
    },
    {
      id: 3,
      name: 'FinanceFlow',
      industry: 'Fintech',
      revenue: '$3.1M ARR',
      employees: 35,
      location: 'New York, NY',
      askingPrice: '$12M',
      description: 'Automated accounting software for small to medium businesses',
      growth: '+28%',
      founded: 2018,
      isBookmarked: true,
      matchScore: 82
    }
  ]

  const savedBusinesses = availableBusinesses.filter(business => business.isBookmarked)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                  DealFlow
                </span>
              </Link>
              <Badge className="bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-slate-700">
                Buyer Dashboard
              </Badge>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <ThemeToggle />
              <Avatar>
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback>MR</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 min-h-screen">
          <nav className="p-6">
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setActiveTab('discover')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors duration-200 ${
                    activeTab === 'discover' 
                      ? 'bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300' 
                      : 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Search className="h-5 w-5" />
                  <span>Discover</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('saved')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors duration-200 ${
                    activeTab === 'saved' 
                      ? 'bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300' 
                      : 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Bookmark className="h-5 w-5" />
                  <span>Saved</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('negotiations')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors duration-200 ${
                    activeTab === 'negotiations' 
                      ? 'bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300' 
                      : 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <MessageSquare className="h-5 w-5" />
                  <span>Negotiations</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors duration-200 ${
                    activeTab === 'settings' 
                      ? 'bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300' 
                      : 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Settings className="h-5 w-5" />
                  <span>Settings</span>
                </button>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeTab === 'discover' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Discover Businesses</h1>
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-slate-500 h-4 w-4" />
                    <Input
                      placeholder="Search businesses..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                  <Button variant="outline" className="border-gray-300 dark:border-slate-600">
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                  </Button>
                </div>
              </div>

              <div className="grid gap-6">
                {availableBusinesses.map((business) => (
                  <Card key={business.id} className="border-0 bg-white dark:bg-slate-800 hover:shadow-lg transition-shadow duration-200">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{business.name}</h3>
                            <Badge className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                              {business.matchScore}% Match
                            </Badge>
                          </div>
                          <p className="text-gray-600 dark:text-slate-300 mb-3">{business.description}</p>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            <div className="flex items-center space-x-2">
                              <DollarSign className="h-4 w-4 text-blue-600" />
                              <div>
                                <p className="text-xs text-gray-500 dark:text-slate-400">Revenue</p>
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{business.revenue}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Users className="h-4 w-4 text-blue-600" />
                              <div>
                                <p className="text-xs text-gray-500 dark:text-slate-400">Employees</p>
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{business.employees}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <TrendingUp className="h-4 w-4 text-blue-600" />
                              <div>
                                <p className="text-xs text-gray-500 dark:text-slate-400">Growth</p>
                                <p className="text-sm font-medium text-green-600 dark:text-green-400">{business.growth}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <MapPin className="h-4 w-4 text-blue-600" />
                              <div>
                                <p className="text-xs text-gray-500 dark:text-slate-400">Location</p>
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{business.location}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right ml-6">
                          <p className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{business.askingPrice}</p>
                          <Badge className="bg-blue-50 dark:bg-slate-700 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-slate-600">
                            {business.industry}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-slate-700">
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-slate-400">
                          <span>Founded {business.founded}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Heart className={`h-4 w-4 ${business.isBookmarked ? 'fill-current text-red-500' : ''}`} />
                          </Button>
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                          <Link href={`/deal/${business.id}`}>
                            <Button size="sm" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
                              Express Interest
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'saved' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Saved Businesses</h1>
                <Badge className="bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-slate-700">
                  {savedBusinesses.length} Saved
                </Badge>
              </div>

              {savedBusinesses.length > 0 ? (
                <div className="grid gap-6">
                  {savedBusinesses.map((business) => (
                    <Card key={business.id} className="border-0 bg-white dark:bg-slate-800">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{business.name}</h3>
                            <p className="text-gray-600 dark:text-slate-300 mb-2">{business.description}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-slate-400">
                              <span>{business.revenue}</span>
                              <span>•</span>
                              <span>{business.employees} employees</span>
                              <span>•</span>
                              <span>{business.location}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xl font-bold text-gray-900 dark:text-white mb-2">{business.askingPrice}</p>
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">
                                Remove
                              </Button>
                              <Button size="sm" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
                                Contact Seller
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="border-0 bg-white dark:bg-slate-800">
                  <CardContent className="p-6">
                    <div className="text-center py-12">
                      <Bookmark className="h-12 w-12 text-gray-400 dark:text-slate-500 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No saved businesses yet</h3>
                      <p className="text-gray-600 dark:text-slate-300">Save businesses you're interested in to review them later</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {activeTab === 'negotiations' && (
            <div className="space-y-6">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Active Negotiations</h1>

              <Card className="border-0 bg-white dark:bg-slate-800">
                <CardContent className="p-6">
                  <div className="text-center py-12">
                    <MessageSquare className="h-12 w-12 text-gray-400 dark:text-slate-500 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No active negotiations</h3>
                    <p className="text-gray-600 dark:text-slate-300">Your negotiations with sellers will appear here</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>

              <Card className="border-0 bg-white dark:bg-slate-800">
                <CardHeader>
                  <CardTitle className="text-gray-900 dark:text-white">Buyer Profile</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                        defaultValue="Growth Capital Partners"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
                        Investment Focus
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                        defaultValue="Technology, SaaS"
                      />
                    </div>
                  </div>
                  <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>

      <AiChat />
    </div>
  )
}
