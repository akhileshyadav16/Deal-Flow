'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { ThemeToggle } from '@/components/theme-toggle'
import { AiChat } from '@/components/ai-chat'
import { ArrowLeft, ArrowRight, Building2, User, Target, CheckCircle } from 'lucide-react'

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [userType, setUserType] = useState('')
  const [formData, setFormData] = useState({
    // Personal Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    
    // Company Info
    companyName: '',
    industry: '',
    companySize: '',
    revenue: '',
    location: '',
    
    // Goals & Preferences
    goals: [],
    timeline: '',
    budget: '',
    experience: '',
    description: ''
  })

  const totalSteps = 4
  const progress = (currentStep / totalSteps) * 100

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    } else {
      // Complete onboarding
      if (userType === 'seller') {
        router.push('/seller/dashboard')
      } else {
        router.push('/buyer/dashboard')
      }
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleGoalChange = (goal: string, checked: boolean) => {
    if (checked) {
      updateFormData('goals', [...formData.goals, goal])
    } else {
      updateFormData('goals', formData.goals.filter((g: string) => g !== goal))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <Building2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                DealFlow
              </span>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600 dark:text-slate-300">
                Step {currentStep} of {totalSteps}
              </span>
              <span className="text-sm font-medium text-gray-600 dark:text-slate-300">
                {Math.round(progress)}% Complete
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <Card className="border-0 shadow-xl bg-white dark:bg-slate-800">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                {currentStep === 1 && "Welcome to DealFlow"}
                {currentStep === 2 && "Tell Us About Yourself"}
                {currentStep === 3 && "Company Information"}
                {currentStep === 4 && "Your Goals & Preferences"}
              </CardTitle>
              <p className="text-gray-600 dark:text-slate-300 mt-2">
                {currentStep === 1 && "Let's get started by understanding your role in the acquisition process"}
                {currentStep === 2 && "Help us personalize your experience with some basic information"}
                {currentStep === 3 && "Share details about your company to help us match you better"}
                {currentStep === 4 && "Finally, let us know what you're looking to achieve"}
              </p>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Step 1: User Type Selection */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <RadioGroup value={userType} onValueChange={setUserType}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="relative">
                        <RadioGroupItem value="seller" id="seller" className="peer sr-only" />
                        <Label
                          htmlFor="seller"
                          className="flex flex-col items-center justify-center p-6 bg-gray-50 dark:bg-slate-700 border-2 border-gray-200 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-blue-50 dark:hover:bg-slate-600 peer-checked:border-blue-600 peer-checked:bg-blue-50 dark:peer-checked:bg-slate-600 transition-all duration-200"
                        >
                          <Building2 className="h-12 w-12 text-blue-600 mb-3" />
                          <span className="text-lg font-semibold text-gray-900 dark:text-white">Business Seller</span>
                          <span className="text-sm text-gray-600 dark:text-slate-300 text-center mt-2">
                            I want to sell my business and find the right buyer
                          </span>
                        </Label>
                      </div>
                      
                      <div className="relative">
                        <RadioGroupItem value="buyer" id="buyer" className="peer sr-only" />
                        <Label
                          htmlFor="buyer"
                          className="flex flex-col items-center justify-center p-6 bg-gray-50 dark:bg-slate-700 border-2 border-gray-200 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-blue-50 dark:hover:bg-slate-600 peer-checked:border-blue-600 peer-checked:bg-blue-50 dark:peer-checked:bg-slate-600 transition-all duration-200"
                        >
                          <Target className="h-12 w-12 text-blue-600 mb-3" />
                          <span className="text-lg font-semibold text-gray-900 dark:text-white">Business Buyer</span>
                          <span className="text-sm text-gray-600 dark:text-slate-300 text-center mt-2">
                            I want to acquire businesses and grow my portfolio
                          </span>
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>
              )}

              {/* Step 2: Personal Information */}
              {currentStep === 2 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => updateFormData('firstName', e.target.value)}
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => updateFormData('lastName', e.target.value)}
                      placeholder="Enter your last name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateFormData('email', e.target.value)}
                      placeholder="Enter your email"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => updateFormData('phone', e.target.value)}
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Company Information */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name</Label>
                      <Input
                        id="companyName"
                        value={formData.companyName}
                        onChange={(e) => updateFormData('companyName', e.target.value)}
                        placeholder="Enter company name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="industry">Industry</Label>
                      <Input
                        id="industry"
                        value={formData.industry}
                        onChange={(e) => updateFormData('industry', e.target.value)}
                        placeholder="e.g., Technology, Healthcare"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="companySize">Company Size</Label>
                      <Input
                        id="companySize"
                        value={formData.companySize}
                        onChange={(e) => updateFormData('companySize', e.target.value)}
                        placeholder="Number of employees"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="revenue">Annual Revenue</Label>
                      <Input
                        id="revenue"
                        value={formData.revenue}
                        onChange={(e) => updateFormData('revenue', e.target.value)}
                        placeholder="e.g., $1M - $5M"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => updateFormData('location', e.target.value)}
                      placeholder="City, State/Country"
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Goals & Preferences */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <Label className="text-base font-medium">
                      What are your primary goals? (Select all that apply)
                    </Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        'Maximize sale price',
                        'Find strategic buyer',
                        'Ensure employee retention',
                        'Maintain company culture',
                        'Quick transaction',
                        'Long-term partnership'
                      ].map((goal) => (
                        <div key={goal} className="flex items-center space-x-2">
                          <Checkbox
                            id={goal}
                            checked={formData.goals.includes(goal)}
                            onCheckedChange={(checked) => handleGoalChange(goal, checked as boolean)}
                          />
                          <Label htmlFor={goal} className="text-sm">{goal}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="timeline">Timeline</Label>
                      <Input
                        id="timeline"
                        value={formData.timeline}
                        onChange={(e) => updateFormData('timeline', e.target.value)}
                        placeholder="e.g., 6-12 months"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="budget">Budget Range</Label>
                      <Input
                        id="budget"
                        value={formData.budget}
                        onChange={(e) => updateFormData('budget', e.target.value)}
                        placeholder="e.g., $1M - $10M"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Additional Information</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => updateFormData('description', e.target.value)}
                      placeholder="Tell us more about your goals and preferences..."
                      rows={4}
                    />
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className="border-gray-300 dark:border-slate-600"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
                
                <Button
                  onClick={handleNext}
                  disabled={currentStep === 1 && !userType}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
                >
                  {currentStep === totalSteps ? (
                    <>
                      Complete Setup
                      <CheckCircle className="h-4 w-4 ml-2" />
                    </>
                  ) : (
                    <>
                      Next
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <AiChat />
    </div>
  )
}
