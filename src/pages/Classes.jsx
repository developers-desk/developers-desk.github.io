import React from 'react';
import { Phone, Clock, Calendar, CheckCircle, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import SEOHelmet from '../components/SEOHelmet';

const Classes = () => {
  const classFeatures = [
    'Garbh Sanskar',
    'Hatha yoga',
    'Ashtanga yoga',
    'Surya namaskara',
    'Asanas with Breathing and Drishti',
    'Pranayama (ashta kumbhaka)',
    'Meditation techniques',
    'Deep relaxation techniques',
    'Bandhas and mudras',
    'Shatkriyas',
    'Mantra chanting',
    'Diet (Mitahara)'
  ];

  return (
    <div className="classes-page">
      <SEOHelmet 
        title="Yoga Classes & Schedule - Hatha, Ashtanga, Pranayama | Anju’s Om Yoga Studio"
        description="Explore our comprehensive yoga classes including Hatha yoga, Ashtanga yoga, Pranayama, meditation, and more. Morning & evening batches available in Maninagar, Ahmedabad. All age groups welcome."
        keywords="yoga classes schedule, Hatha yoga classes, Ashtanga yoga training, pranayama sessions, meditation classes Ahmedabad, morning yoga batch, evening yoga classes"
      />
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">Our Yoga Classes</h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Comprehensive yoga practice for all age groups - from beginner to intermediate levels
            </p>
            <div className="inline-flex flex-wrap gap-4 justify-center">
              <span className="bg-emerald-100 text-emerald-700 px-6 py-3 rounded-full font-semibold">Beginner Friendly</span>
              <span className="bg-emerald-100 text-emerald-700 px-6 py-3 rounded-full font-semibold">All Age Groups</span>
              <span className="bg-emerald-100 text-emerald-700 px-6 py-3 rounded-full font-semibold">Intermediate Level</span>
            </div>
          </div>
        </div>
      </section>

      {/* Class Images Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            <div className="rounded-3xl overflow-hidden shadow-xl transform hover:scale-105 transition-all duration-500">
              <img
                src="https://images.unsplash.com/photo-1549576490-b0b4831ef60a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHx5b2dhJTIwY2xhc3N8ZW58MHx8fHwxNzY4NzI5MTA3fDA&ixlib=rb-4.1.0&q=85"
                alt="Group Yoga Class"
                className="w-full h-80 object-cover"
              />
              <div className="p-6 bg-white">
                <h3 className="text-xl font-bold text-gray-900">Group Classes</h3>
                <p className="text-gray-600 mt-2">Learn and grow with fellow practitioners</p>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-xl transform hover:scale-105 transition-all duration-500">
              <img
                src="https://images.unsplash.com/photo-1651077837628-52b3247550ae?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwyfHx5b2dhJTIwY2xhc3N8ZW58MHx8fHwxNzY4NzI5MTA3fDA&ixlib=rb-4.1.0&q=85"
                alt="Yoga Studio"
                className="w-full h-80 object-cover"
              />
              <div className="p-6 bg-white">
                <h3 className="text-xl font-bold text-gray-900">Professional Studio</h3>
                <p className="text-gray-600 mt-2">Peaceful environment for practice</p>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-xl transform hover:scale-105 transition-all duration-500">
              <img
                src="https://images.unsplash.com/photo-1599447292180-45fd84092ef0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHx5b2dhJTIwcG9zZXN8ZW58MHx8fHwxNzY4NzI5MTEyfDA&ixlib=rb-4.1.0&q=85"
                alt="Yoga Asanas"
                className="w-full h-80 object-cover"
              />
              <div className="p-6 bg-white">
                <h3 className="text-xl font-bold text-gray-900">Advanced Asanas</h3>
                <p className="text-gray-600 mt-2">Progress at your own pace</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="py-20 bg-gradient-to-b from-white to-amber-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">What's Included in Our Classes</h2>
            <p className="text-center text-gray-600 mb-12">Comprehensive yoga training covering all essential aspects</p>
            
            <Card className="border-none shadow-2xl bg-white">
              <CardContent className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-6">
                  {classFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3 group">
                      <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300" />
                      <span className="text-gray-700 text-lg">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">Batch Timings</h2>
          <p className="text-center text-gray-600 mb-12">Choose the batch that fits your schedule</p>
          
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Morning Batches */}
              <Card className="border-none shadow-2xl bg-white hover:shadow-3xl transition-all duration-500">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                      <Clock className="w-6 h-6 text-amber-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Morning Batches</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-2xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-bold text-gray-900">Batch 1</span>
                        <Users className="w-5 h-5 text-amber-600" />
                      </div>
                      <p className="text-2xl font-semibold text-emerald-600">6:10 AM - 7:20 AM</p>
                    </div>
                    
                    <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-2xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-bold text-gray-900">Batch 2</span>
                        <Users className="w-5 h-5 text-amber-600" />
                      </div>
                      <p className="text-2xl font-semibold text-emerald-600">7:20 AM - 8:30 AM</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Evening Batches */}
              <Card className="border-none shadow-2xl bg-white hover:shadow-3xl transition-all duration-500">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                      <Clock className="w-6 h-6 text-emerald-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Evening Batches</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-2xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-bold text-gray-900">Batch 3</span>
                        <Users className="w-5 h-5 text-emerald-600" />
                      </div>
                      <p className="text-2xl font-semibold text-emerald-600">5:00 PM - 6:10 PM</p>
                    </div>
                    
                    <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-2xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-bold text-gray-900">Batch 4</span>
                        <Users className="w-5 h-5 text-emerald-600" />
                      </div>
                      <p className="text-2xl font-semibold text-emerald-600">6:15 PM - 7:25 PM</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Days Info */}
            <Card className="mt-8 border-none shadow-2xl bg-white">
              <CardContent className="p-8 text-center">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <Calendar className="w-6 h-6 text-emerald-600" />
                  <span className="text-xl font-bold text-gray-900">Monday to Saturday</span>
                </div>
                <p className="text-red-600 font-semibold text-lg">Sunday: Closed</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-white to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Ready to Start Your Practice?</h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join our free demo class and experience the Anju’s Om Yoga Studio difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-xl transform hover:scale-105 transition-all duration-300"
                onClick={() => window.open('https://wa.me/919157958031?text=Hi,%20I%20would%20like%20to%20join%20the%20free%20demo%20class', '_blank')}
              >
                Join Free Demo Class
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-6 text-lg font-semibold rounded-full shadow-xl transform hover:scale-105 transition-all duration-300"
                onClick={() => window.location.href = 'tel:+919157958031'}
              >
                <Phone className="mr-2 h-5 w-5" />
                Call Us: +91 79907 67955
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Classes;