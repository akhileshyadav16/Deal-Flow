'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ThemeToggle } from '@/components/theme-toggle'
import { AiChat } from '@/components/ai-chat'
import { Building2, ArrowLeft, TrendingUp, DollarSign, Users, MapPin, Calendar, FileText, MessageSquare, CheckCircle, Clock, AlertTriangle, Download, Upload, Send } from 'lucide-react'

export default function DealPage() {
  const params = useParams()
  const [dealStage, setDealStage] = useState('negotiation')

  const dealData = {
    id: params.id,
    businessName: 'TechFlow Solutions',
    industry: 'SaaS Technology',
    askingPrice: '$8.5M',
    revenue: '$2.4M ARR',
    employees: 25,
    location: 'San Francisco, CA',
    growth: '+45%',
    founded: 2019,
    description: 'Leading customer analytics platform with 500+ enterprise clients and strong recurring revenue model.',
    seller: {
      name: 'Sarah Chen',
      title: 'CEO & Founder',
      avatar: '/professional-woman-diverse.png'
    },
    buyer: {
      name: 'Michael Rodriguez',
      title: 'Managing Partner',
      company: 'Growth Capital Partners',
      avatar: '/professional-man.png'
    }
  }

  const dealStages = [
    { id: 'interest', name: 'Initial Interest', status: 'completed' },
    { id: 'negotiation', name: 'Negotiation', status: 'active' },
    { id: 'due-diligence', name: 'Due Diligence', status: 'pending' },
    { id: 'closing', name: 'Closing', status: 'pending' }
  ]

  const documents = [
    { name: 'Financial Statements (2021-2023)', type: 'PDF', size: '2.4 MB', status: 'shared' },
    { name: 'Customer List & Contracts', type: 'Excel', size: '1.8 MB', status: 'requested' },
    { name: 'Employee Agreements', type: 'PDF', size: '3.2 MB', status: 'pending' },
    { name: 'IP & Legal Documents', type: 'PDF', size: '5.1 MB', status: 'shared' }
  ]

  const messages = [
    {
      id: 1,
      sender: 'Sarah Chen',
      message: 'Thank you for your interest in TechFlow Solutions. I\'m excited to discuss this opportunity with you.',
      timestamp: '2 hours ago',
      isOwn: false
    },
    {
      id: 2,
      sender: 'You',
      message: 'We\'re very impressed with your growth metrics and customer retention. Could we schedule a call to discuss the valuation?',
      timestamp: '1 hour ago',
      isOwn: true
    },
    {
      id: 3,
      sender: 'Sarah Chen',
      message: 'I\'m available tomorrow afternoon or Thursday morning. What works better for you?',
      timestamp: '45 minutes ago',
      isOwn: false
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/buyer/dashboard" className="flex items-center space-x-2 text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400">
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Dashboard</span>
              </Link>
              <div className="w-px h-6 bg-gray-300 dark:bg-slate-600"></div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                  DealFlow
                </span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <Avatar>
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback>MR</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Deal Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{dealData.businessName}</h1>
              <div className="flex items-center space-x-4 text-gray-600 dark:text-slate-300">
                <Badge className="bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-slate-700">
                  {dealData.industry}
                </Badge>
                <span className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{dealData.location}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>Founded {dealData.founded}</span>
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{dealData.askingPrice}</p>
              <p className="text-gray-600 dark:text-slate-300">Asking Price</p>
            </div>
          </div>

          {/* Deal Progress */}
          <Card className="border-0 bg-white dark:bg-slate-800 mb-6">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Deal Progress</h3>
                <Badge className="bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-slate-700">
                  Stage 2 of 4
                </Badge>
              </div>
              <div className="space-y-4">
                <Progress value={50} className="h-2" />
                <div className="grid grid-cols-4 gap-4">
                  {dealStages.map((stage, index) => (
                    <div key={stage.id} className="text-center">
                      <div className={`w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center ${
                        stage.status === 'completed' 
                          ? 'bg-green-500 text-white' 
                          : stage.status === 'active'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 dark:bg-slate-700 text-gray-400 dark:text-slate-500'
                      }`}>
                        {stage.status === 'completed' ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : stage.status === 'active' ? (
                          <Clock className="h-4 w-4" />
                        ) : (
                          <span>{index + 1}</span>
                        )}
                      </div>
                      <p className={`text-xs ${
                        stage.status === 'active' 
                          ? 'text-blue-600 dark:text-blue-400 font-medium' 
                          : 'text-gray-500 dark:text-slate-400'
                      }`}>
                        {stage.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Deal Details */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="financials">Financials</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card className="border-0 bg-white dark:bg-slate-800">
                  <CardHeader>
                    <CardTitle className="text-gray-900 dark:text-white">Business Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-slate-300 mb-6">{dealData.description}</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div className="text-center">
                        <DollarSign className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{dealData.revenue}</p>
                        <p className="text-sm text-gray-500 dark:text-slate-400">Annual Revenue</p>
                      </div>
                      <div className="text-center">
                        <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{dealData.employees}</p>
                        <p className="text-sm text-gray-500 dark:text-slate-400">Employees</p>
                      </div>
                      <div className="text-center">
                        <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">{dealData.growth}</p>
                        <p className="text-sm text-gray-500 dark:text-slate-400">YoY Growth</p>
                      </div>
                      <div className="text-center">
                        <Building2 className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{new Date().getFullYear() - dealData.founded}</p>
                        <p className="text-sm text-gray-500 dark:text-slate-400">Years in Business</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="financials" className="space-y-6">
                <Card className="border-0 bg-white dark:bg-slate-800">
                  <CardHeader>
                    <CardTitle className="text-gray-900 dark:text-white">Financial Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <FileText className="h-12 w-12 text-gray-400 dark:text-slate-500 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Financial details available upon request</h3>
                      <p className="text-gray-600 dark:text-slate-300 mb-4">Request access to detailed financial statements and projections</p>
                      <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
                        Request Financial Data
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="documents" className="space-y-6">
                <Card className="border-0 bg-white dark:bg-slate-800">
                  <CardHeader>
                    <CardTitle className="text-gray-900 dark:text-white">Deal Documents</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {documents.map((doc, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <FileText className="h-5 w-5 text-blue-600" />
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">{doc.name}</p>
                              <p className="text-sm text-gray-500 dark:text-slate-400">{doc.type} • {doc.size}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge className={`${
                              doc.status === 'shared' 
                                ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                                : doc.status === 'requested'
                                ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                                : 'bg-gray-100 dark:bg-slate-600 text-gray-800 dark:text-slate-200'
                            }`}>
                              {doc.status}
                            </Badge>
                            {doc.status === 'shared' && (
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="timeline" className="space-y-6">
                <Card className="border-0 bg-white dark:bg-slate-800">
                  <CardHeader>
                    <CardTitle className="text-gray-900 dark:text-white">Deal Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-4">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">Initial interest expressed</p>
                          <p className="text-sm text-gray-500 dark:text-slate-400">3 days ago</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-4">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">NDA signed and executed</p>
                          <p className="text-sm text-gray-500 dark:text-slate-400">2 days ago</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-4">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">Negotiation phase started</p>
                          <p className="text-sm text-gray-500 dark:text-slate-400">1 day ago</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - Communication */}
          <div className="space-y-6">
            {/* Seller Info */}
            <Card className="border-0 bg-white dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white">Seller Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4 mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={dealData.seller.avatar || "/placeholder.svg"} />
                    <AvatarFallback>SC</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{dealData.seller.name}</p>
                    <p className="text-sm text-gray-600 dark:text-slate-300">{dealData.seller.title}</p>
                  </div>
                </div>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
                  Schedule Call
                </Button>
              </CardContent>
            </Card>

            {/* Messages */}
            <Card className="border-0 bg-white dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white">Messages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 mb-4 max-h-64 overflow-y-auto">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs p-3 rounded-lg ${
                        message.isOwn 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-white'
                      }`}>
                        <p className="text-sm">{message.message}</p>
                        <p className={`text-xs mt-1 ${
                          message.isOwn ? 'text-blue-100' : 'text-gray-500 dark:text-slate-400'
                        }`}>
                          {message.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-white text-sm"
                  />
                  <Button size="sm" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-0 bg-white dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Documents
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Meeting
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate LOI
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <AiChat />
    </div>
  )
}
