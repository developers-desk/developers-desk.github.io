import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import SEOHelmet from '../components/SEOHelmet';

const Reviews = () => {
  const allReviews = [
    {
      name: 'Priyanka Chokshi',
      text: 'Devarshi Mam is an exceptional yoga instructor who truly cares about their students growth and wellbeing. Her class is a great way to relax, stretch and recharge.',
      rating: 5,
      date: '2024'
    },
    {
      name: 'Vijendra Singhania',
      text: 'The Parmarth yoga classes are great! Dedicated and encouraging instructors, different exercises every day… My mind is calmer, thinking is clearer… Definitely will recommend.',
      rating: 5,
      date: '2024'
    },
    {
      name: 'Brijesh Rana',
      text: 'Truly transformative… improved flexibility and strength… gained calm and mindfulness… personalized attention.',
      rating: 5,
      date: '2024'
    },
    {
      name: 'Pushti Patel',
      text: 'Amazing experience… strength and flexibility… brings calmness into chaotic life.',
      rating: 5,
      date: '2024'
    },
    {
      name: 'Rahul Joshi',
      text: 'Devarshi Mehta helped me understand yoga… good teacher and supportive.',
      rating: 5,
      date: '2024'
    },
    {
      name: 'Mamta Bherwani',
      text: 'Positive and refreshing… focuses on breathwork, proper alignment and technique.',
      rating: 5,
      date: '2024'
    },
    {
      name: 'Swati Patel',
      text: 'Amazing',
      rating: 5,
      date: '2024'
    }
  ];

  return (
    <div className="reviews-page">
      <SEOHelmet 
        title="Student Reviews & Testimonials - Parmarth Yoga Ahmedabad | 5.0 Rating"
        description="Read authentic reviews from our students. Parmarth Yoga has a 5.0 rating with 12+ reviews. See why students love learning from Devarshi Mehta in Maninagar, Ahmedabad."
        keywords="yoga reviews Ahmedabad, Parmarth Yoga testimonials, best yoga teacher reviews, student feedback yoga classes, Devarshi Mehta reviews"
      />
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-lg mb-6">
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <span className="text-3xl font-bold text-gray-900">5.0</span>
              <span className="text-gray-600">out of 5</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">Student Reviews</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Read what our students say about their transformative experiences at Parmarth Yoga
            </p>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {allReviews.map((review, index) => (
                <Card key={index} className="review-card hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-none bg-gradient-to-br from-white to-amber-50">
                  <CardContent className="p-8">
                    <Quote className="w-10 h-10 text-emerald-200 mb-4" />
                    <div className="flex gap-1 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                      "{review.text}"
                    </p>
                    <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                      <div>
                        <p className="font-bold text-gray-900 text-lg">{review.name}</p>
                        <p className="text-sm text-gray-500">Verified Student</p>
                      </div>
                      <span className="text-sm text-gray-500">{review.date}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-white to-amber-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-none shadow-2xl bg-white">
              <CardContent className="p-12">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">Our Rating Breakdown</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-600 w-20">5 stars</span>
                    <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600" style={{ width: '100%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-gray-600 w-12 text-right">12</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-600 w-20">4 stars</span>
                    <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600" style={{ width: '0%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-gray-600 w-12 text-right">0</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-600 w-20">3 stars</span>
                    <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600" style={{ width: '0%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-gray-600 w-12 text-right">0</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-600 w-20">2 stars</span>
                    <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600" style={{ width: '0%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-gray-600 w-12 text-right">0</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-600 w-20">1 star</span>
                    <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600" style={{ width: '0%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-gray-600 w-12 text-right">0</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Experience It Yourself</h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join our free demo class and see why our students love Parmarth Yoga
            </p>
            <Button 
              size="lg" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-xl transform hover:scale-105 transition-all duration-300"
              onClick={() => window.open('https://wa.me/917990767955?text=Hi,%20I%20would%20like%20to%20join%20the%20free%20demo%20class', '_blank')}
            >
              Join Free Demo Class
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reviews;