import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import SEOHelmet from '../components/SEOHelmet';

const Reviews = () => {
  const allReviews = [
    {
      name: 'uday kumar',
      text: "I join Anju's om yoga studio last 6 months i feel more energetics and flexibility after join the class Anju mam's nature and behaviour is supportive for us and family atmosphere in class I recommend all who searching yoga class in maninagar that Anju's Om yoga studio is one of the best yoga class for mind body and soul... Thank you",
      rating: 5,
      date: '2025'
    },
    {
      name: 'Priyal jain',
      text: "It was nice experience of prenatal yoga with Anju’s Yoga Studio I hv joined prenatal yoga in my 7th month of pregnancy that helps me lot in mental and physical health. I was suffering from back pain and emotional issues in my pregnancy in which pranayama and exercise helps me a lot. Yoga sessions includes thice, upper back, lower back, leg and hand exercise along with meditation and pranayama. Also how to take care of self and baby in postpartum, what to eat, how to behave in pregnancy that helps in baby development, how to go for normal delivery and many more is taken care while prenatal yoga sessions. Exercise, Meditation and pranayama helps me in labour room when i hv left hope for normal delivery with so much labour pain bt finally i hv delivered healthy baby boy with normal delivery. Thanks a lot for guidance.",
      rating: 5,
      date: '2025'
    },
    {
      name: 'Ekta Keshwani',
      text: "Anju, the yoga teacher, possesses extensive knowledge and seems to live and breathe yoga. She is exactly the kind of person you want guiding your practice. I participated in her online pregnancy yoga classes from Dubai. It was the most accommodating and convenient yoga experience I’ve ever had, making it easy to establish a consistent routine. Whenever I experienced pain or discomfort, Anju would adjust the entire class routine for weeks to ensure my comfort and safety. My sister-in-law recommended Anju to me, and she too had an outstanding experience.",
      rating: 5,
      date: '2025'
    },
    {
      name: 'Jheelsinh Solanki',
      text: "Anju's om yoga studio is fantastic! The instructors are skilled and supportive, the class variety is excellent, and the atmosphere is serene. The studio is always clean and welcoming. Highly recommended!",
      rating: 5,
      date: '2025'
    },
    {
      name: 'rakshita panchal',
      text: 'Must start the yoga for not just I am writing this just for you better health. I want to share my opinion how my life changed after joing the yoga my medical condition got better my hairs got better and the flexibility.',
      rating: 5,
      date: '2025'
    },
    {
      name: 'Nimisha Shah',
      text: 'Om Anju yoga classes joined me for four months, I was in a lot of depression, I have benefited a lot, my skin is also glowing, one yoga class is Om Anjus yoga class...👍 …',
      rating: 5,
      date: '2025'
    },
    {
      name: 'Bharti Sharma',
      text: 'The yoga classes were great! The instructor was clear and helpful. I felt relaxed and more flexible after each session. Definitely recommend for beginners!',
      rating: 5,
      date: '2025'
    }
  ];

  return (
    <div className="reviews-page">
      <SEOHelmet 
        title="Student Reviews & Testimonials - Anju’s Om Yoga Studio Ahmedabad | 4.9 Rating"
        description="Read authentic reviews from our students. Anju’s Om Yoga Studio has a 4.9 rating with 12+ reviews. See why students love learning from Anju Samtani in Maninagar, Ahmedabad."
        keywords="yoga reviews Ahmedabad, Anju’s Om Yoga Studio testimonials, best yoga teacher reviews, student feedback yoga classes, Anju Samtani reviews"
      />
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-lg mb-6">
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <span className="text-3xl font-bold text-gray-900">4.9</span>
              <span className="text-gray-600">out of 5</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">Student Reviews</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Read what our students say about their transformative experiences at Anju’s Om Yoga Studio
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
                    {/* <span className="text-sm font-medium text-gray-600 w-12 text-right">12</span> */}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-600 w-20">4 stars</span>
                    <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600" style={{ width: '1%' }}></div>
                    </div>
                    {/* <span className="text-sm font-medium text-gray-600 w-12 text-right">0</span> */}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-600 w-20">3 stars</span>
                    <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600" style={{ width: '0%' }}></div>
                    </div>
                    {/* <span className="text-sm font-medium text-gray-600 w-12 text-right">0</span> */}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-600 w-20">2 stars</span>
                    <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600" style={{ width: '0%' }}></div>
                    </div>
                    {/* <span className="text-sm font-medium text-gray-600 w-12 text-right">0</span> */}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-600 w-20">1 star</span>
                    <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600" style={{ width: '2%' }}></div>
                    </div>
                    {/* <span className="text-sm font-medium text-gray-600 w-12 text-right">0</span> */}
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
              Join our free demo class and see why our students love Anju’s Om Yoga Studio
            </p>
            <Button 
              size="lg" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-xl transform hover:scale-105 transition-all duration-300"
              onClick={() => window.open('https://wa.me/919157958031?text=Hi,%20I%20would%20like%20to%20join%20the%20free%20demo%20class', '_blank')}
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