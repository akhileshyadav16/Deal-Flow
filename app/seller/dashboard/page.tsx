'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { ThemeToggle } from '@/components/theme-toggle'
import { AiChat } from '@/components/ai-chat'
import { Building2, TrendingUp, Users, FileText, MessageSquare, Calendar, DollarSign, Eye, Heart, CheckCircle, Clock, AlertCircle, Plus, Settings, Bell } from 'lucide-react'

export default function SellerDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  const dealMetrics = {
    totalViews: 1247,
    interestedBuyers: 23,
    activeNegotiations: 3,
    estimatedValue: '$2.4M'
  }

  const interestedBuyers = [
    {
      id: 1,
      name: 'TechVentures Capital',
      avatar: '/placeholder.svg?height=40&width=40',
      industry: 'Technology',
      experience: '15+ acquisitions',
      matchScore: 95,
      status: 'Highly Interested',
      lastActivity: '2 hours ago'
    },
    {
      id: 2,
      name: 'Growth Partners LLC',
      avatar: '/placeholder.svg?height=40&width=40',
      industry: 'SaaS',
      experience: '8+ acquisitions',
      matchScore: 88,
      status: 'Interested',
      lastActivity: '1 day ago'
    },
    {
      id: 3,
      name: 'Strategic Holdings',
      avatar: '/placeholder.svg?height=40&width=40',
      industry: 'Fintech',
      experience: '12+ acquisitions',
      matchScore: 82,
      status: 'Reviewing',
      lastActivity: '3 days ago'
    }
  ]

  const recentActivity = [
    {
      type: 'view',
      message: 'TechVentures Capital viewed your business profile',
      time: '2 hours ago',
      icon: Eye
    },
    {
      type: 'interest',
      message: 'Growth Partners LLC expressed interest in your business',
      time: '1 day ago',
      icon: Heart
    },
    {
      type: 'document',
      message: 'Financial documents were requested by Strategic Holdings',
      time: '2 days ago',
      icon: FileText
    },
    {
      type: 'message',
      message: 'New message from TechVentures Capital',
      time: '3 days ago',
      icon: MessageSquare
    }
  ]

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
                Seller Dashboard
              </Badge>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <ThemeToggle />
              <Avatar>
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback>JS</AvatarFallback>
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
                  onClick={() => setActiveTab('overview')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors duration-200 ${
                    activeTab === 'overview' 
                      ? 'bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300' 
                      : 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <TrendingUp className="h-5 w-5" />
                  <span>Overview</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('buyers')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors duration-200 ${
                    activeTab === 'buyers' 
                      ? 'bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300' 
                      : 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Users className="h-5 w-5" />
                  <span>Interested Buyers</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('documents')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors duration-200 ${
                    activeTab === 'documents' 
                      ? 'bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300' 
                      : 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <FileText className="h-5 w-5" />
                  <span>Documents</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('messages')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors duration-200 ${
                    activeTab === 'messages' 
                      ? 'bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300' 
                      : 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <MessageSquare className="h-5 w-5" />
                  <span>Messages</span>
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
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
                <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Update Listing
                </Button>
              </div>

              {/* Metrics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="border-0 bg-white dark:bg-slate-800">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-slate-300">Total Views</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{dealMetrics.totalViews}</p>
                      </div>
                      <Eye className="h-8 w-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white dark:bg-slate-800">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-slate-300">Interested Buyers</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{dealMetrics.interestedBuyers}</p>
                      </div>
                      <Heart className="h-8 w-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white dark:bg-slate-800">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-slate-300">Active Negotiations</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{dealMetrics.activeNegotiations}</p>
                      </div>
                      <MessageSquare className="h-8 w-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white dark:bg-slate-800">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-slate-300">Estimated Value</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{dealMetrics.estimatedValue}</p>
                      </div>
                      <DollarSign className="h-8 w-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card className="border-0 bg-white dark:bg-slate-800">
                <CardHeader>
                  <CardTitle className="text-gray-900 dark:text-white">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-gray-50 dark:bg-slate-700">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-slate-600 rounded-full flex items-center justify-center">
                          <activity.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.message}</p>
                          <p className="text-xs text-gray-500 dark:text-slate-400">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'buyers' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Interested Buyers</h1>
                <Badge className="bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-slate-700">
                  {interestedBuyers.length} Active
                </Badge>
              </div>

              <div className="grid gap-6">
                {interestedBuyers.map((buyer) => (
                  <Card key={buyer.id} className="border-0 bg-white dark:bg-slate-800">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={buyer.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{buyer.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{buyer.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-slate-300">{buyer.industry} • {buyer.experience}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="text-sm font-medium text-gray-600 dark:text-slate-300">Match Score</span>
                            <Badge className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                              {buyer.matchScore}%
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-500 dark:text-slate-400">Last active: {buyer.lastActivity}</p>
                        </div>
                      </div>
                      
                      <div className="mt-4 flex items-center justify-between">
                        <Badge 
                          className={`${
                            buyer.status === 'Highly Interested' 
                              ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' 
                              : buyer.status === 'Interested'
                              ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                              : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                          }`}
                        >
                          {buyer.status}
                        </Badge>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            View Profile
                          </Button>
                          <Button size="sm" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
                            Start Conversation
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Documents</h1>
                <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Upload Document
                </Button>
              </div>

              <Card className="border-0 bg-white dark:bg-slate-800">
                <CardContent className="p-6">
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 text-gray-400 dark:text-slate-500 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No documents uploaded yet</h3>
                    <p className="text-gray-600 dark:text-slate-300 mb-4">Upload your business documents to share with interested buyers</p>
                    <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
                      Upload First Document
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Messages</h1>
                <Badge className="bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-slate-700">
                  3 Unread
                </Badge>
              </div>

              <Card className="border-0 bg-white dark:bg-slate-800">
                <CardContent className="p-6">
                  <div className="text-center py-12">
                    <MessageSquare className="h-12 w-12 text-gray-400 dark:text-slate-500 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No messages yet</h3>
                    <p className="text-gray-600 dark:text-slate-300">Messages from interested buyers will appear here</p>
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
                  <CardTitle className="text-gray-900 dark:text-white">Business Profile</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
                        Business Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                        defaultValue="TechFlow Solutions"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
                        Industry
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                        defaultValue="Technology"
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
