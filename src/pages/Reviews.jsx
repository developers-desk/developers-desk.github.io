import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import SEOHelmet from '../components/SEOHelmet';

const Reviews = () => {
  const allReviews = [
    {
      name: 'Mehzabeen',
      text: "My day goes well after attending your class. Feel at peace and makes me love my body! Stay blessed 😇 …",
      rating: 5,
      date: '2024'
    },
    {
      name: 'Mruga Patel',
      text: "The best place for yog in Ahmedabad. Darshana Shah is an excellent yogi and a wonderful teacher. The only place where your yog journey is not limited to asanas and postures. She focuses on spiritual journey too. She truly HEALS. The studio has super relaxing vibes. After joining Shraddha yoga space my ANXIETY levels are down and my PCOD is getting better too. Thank you Darshana Shah 🙏🏻",
      rating: 5,
      date: '2024'
    },
    {
      name: 'Yash Vora',
      text: "It has been 5 months since I joined Darshana Shah Mam's yoga classes. That 1 hour of class everyday has been effective in many aspects of daily life; like discipline, punctuality, better state of mind & body. As a Yoga teacher, Darshana Shah Mam's experience and knowledge is commendable. Adding to it, performing various Sadhguru's practices in daily classes (like Surya-kriya, Aumkar-meditation) have helped me in my spiritual journey. It gives a great head-start to the day..!! Totally recommended..!!",
      rating: 5,
      date: '2025'
    },
    {
      name: 'Amisha Bagadia',
      text: "Shraddha yoga space a name that I heard a year back when I decided to start yoga again after almost 2 years of break. After coming to u I realised that doing yoga cannot be my ultimate goal but knowing what yoga and Asana have the fruitful effect in my  daily routine... After coming to the studio the knowledge the strength the positivity that u have given me has helped me in my daily routine.. U taught me that more than physical strength mental strength is more imp... Ur studio and u are a true Inspiration Can't thank u enough Hope this journey is long and I can learn more and more from u Thank u",
      rating: 5,
      date: '2021'
    },
    {
      name: 'Devansh Shah',
      text: 'Its a wonderful experience.',
      rating: 5,
      date: '2021'
    },
    {
      name: 'Shraddha Tiwari',
      text: "I started my yoga journey with Darshana Shah ma'am in February, Since then I started noticing change in my postures while aasanas my body started getting flexible and I got confidence to get into tough aasans , got to experience different kinds of meditations and kriya.. her classes are proper balance of mind body spiritual  balance",
      rating: 5,
      date: '2025'
    },
    {
      name: 'prachi rathi',
      text: 'Hello people I started my journey at Shraddha yoga space 6 months back and I’m having a wonderful experience with her . She’s truly amazing at all yogic practices and teaches us very calmly. I came with a reason to her for my calmness and peace and this place gave me all that within a month. My body also became very flexible. Just 1 hour at this place relaxes our mind and body which is now very much important in today’s lifestyle. So I would highly recommend all of you to please join and start your amazing journey which will be unforgettable lifetime. Thankyou Darshana Shah for all the efforts and hardwork you do for us .',
      rating: 5,
      date: '2021'
    },
    {
      name: 'Saloni Anand Mahendra',
      text: "Its always a wonderful experience being in the studio where we get to learn more and more everyday and inculcate spiritual values in our lives. Her teaching methods and techniques are different from all yoga teachers out there which is the best. I have started loving yoga after taking classes from her. Grateful to have her!!",
      rating: 5,
      date: '2021'
    }
  ];

  return (
    <div className="reviews-page">
      <SEOHelmet 
        title="Student Reviews & Testimonials - Shraddha yoga space Ahmedabad | 5.0 Rating"
        description="Read authentic reviews from our students. Shraddha yoga space has a 5.0 rating with 12+ reviews. See why students love learning from Darshana Shah in Ghodasar, Ahmedabad."
        keywords="yoga reviews Ahmedabad, Shraddha yoga space testimonials, best yoga teacher reviews, student feedback yoga classes, Darshana Shah reviews"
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
              Read what our students say about their transformative experiences at Shraddha yoga space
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
                      <div className="h-full bg-emerald-600" style={{ width: '2%' }}></div>
                    </div>
                    {/* <span className="text-sm font-medium text-gray-600 w-12 text-right">0</span> */}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-600 w-20">2 stars</span>
                    <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600" style={{ width: '1%' }}></div>
                    </div>
                    {/* <span className="text-sm font-medium text-gray-600 w-12 text-right">0</span> */}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-600 w-20">1 star</span>
                    <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600" style={{ width: '1%' }}></div>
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
              Join our free demo class and see why our students love Shraddha yoga space
            </p>
            <Button 
              size="lg" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-xl transform hover:scale-105 transition-all duration-300"
              onClick={() => window.open('https://wa.me/919426461835?text=Hi,%20I%20would%20like%20to%20join%20the%20free%20demo%20class', '_blank')}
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