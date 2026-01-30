import React from 'react';
import { Phone, MapPin, Heart, Award, Users, Target } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import SEOHelmet from '../components/SEOHelmet';

const About = () => {
  return (
    <div className="about-page">
      <SEOHelmet 
        title="About Shraddha yoga space - Authentic Yoga Studio in Ahmedabad"
        description="Learn about Shraddha yoga space, a trusted yoga studio in Ghodasar, Ahmedabad. Meet our expert instructor Darshana Shah and discover our holistic approach to yoga practice."
        keywords="about Shraddha yoga space, Darshana Shah yoga instructor, yoga studio Ahmedabad, authentic yoga practice, Hatha yoga teacher"
      />
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">About Shraddha yoga space</h1>
            <p className="text-2xl text-emerald-600 mb-4">॥ Breathe In Peace, Breathe Out Stress ॥</p>
            <p className="text-xl text-gray-600 leading-relaxed">
              Reform Oneself from Om Yoga Studio - A journey towards holistic wellness and inner peace
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Story</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Shraddha yoga space was founded with a vision to bring authentic, traditional yoga practices to the modern world. 
                Located in the heart of Ghodasar, Ahmedabad, we have become a trusted sanctuary for those seeking physical, 
                mental, and spiritual wellness.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Our approach is rooted in the classical traditions of Hatha and Ashtanga yoga, combined with contemporary 
                understanding of anatomy and wellness. We believe that yoga is not just exercise - it's a complete way of life 
                that transforms body, mind, and spirit.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                With over 100+ satisfied students and a 5.0 rating, Shraddha yoga space has established itself as a premier 
                yoga destination in Ahmedabad, known for personalized attention, expert guidance, and a nurturing environment.
              </p>
            </div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1687783615494-b4a1f1af8b58?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHx5b2dhJTIwc3R1ZGlvfGVufDB8fHx8MTc2ODcyOTA3OHww&ixlib=rb-4.1.0&q=85"
                alt="Yoga Studio"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-b from-white to-amber-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">Our Core Values</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Principles that guide our teaching and practice</p>
          
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <Card className="hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-none bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Authenticity</h3>
                <p className="text-gray-600">Traditional yoga practices rooted in ancient wisdom</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-none bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Personalized Care</h3>
                <p className="text-gray-600">Individual attention for every student's unique journey</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-none bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Excellence</h3>
                <p className="text-gray-600">Commitment to highest standards of teaching</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-none bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Holistic Growth</h3>
                <p className="text-gray-600">Nurturing body, mind, and spirit together</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Instructor Section */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-900">Meet Our Instructor</h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1591343395902-1adcb454c4e2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwyfHxicmVhdGhpbmclMjBleGVyY2lzZXN8ZW58MHx8fHwxNzY4NzI5MTA1fDA&ixlib=rb-4.1.0&q=85"
                  alt="Darshana Shah"
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div>
                <h3 className="text-3xl font-bold mb-2 text-gray-900">Darshana Shah</h3>
                <p className="text-emerald-600 text-xl mb-6 font-semibold">Founder & Lead Instructor</p>
                
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  Darshana Shah is an exceptional yoga instructor who truly cares about her students' growth and wellbeing. 
                  Her class is a great way to relax, stretch and recharge, combining traditional wisdom with modern techniques.
                </p>
                
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  With extensive training in Hatha and Ashtanga yoga, Devarshi brings depth of knowledge and genuine passion 
                  to every class. Her teaching style emphasizes proper alignment, breathwork, and mindfulness, ensuring that 
                  each student receives personalized attention.
                </p>

                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  Students appreciate her encouraging approach, varied exercises, and the calm, supportive environment she 
                  creates. Her dedication to helping students transform their lives through yoga has made Shraddha yoga space a 
                  trusted name in Ahmedabad's wellness community.
                </p>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-700">
                    <Award className="w-5 h-5 text-emerald-600" />
                    <span>Certified Yoga Instructor</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <Users className="w-5 h-5 text-emerald-600" />
                    <span>100+ Students Trained</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <Heart className="w-5 h-5 text-emerald-600" />
                    <span>Personalized Attention & Care</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-white to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Begin Your Yoga Journey Today</h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join our welcoming community and experience the transformative power of authentic yoga practice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-xl transform hover:scale-105 transition-all duration-300"
                onClick={() => window.open('https://wa.me/919426461835', '_blank')}
              >
                Join Free Demo Class
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-6 text-lg font-semibold rounded-full shadow-xl transform hover:scale-105 transition-all duration-300"
                onClick={() => window.location.href = 'tel:+919426461835'}
              >
                <Phone className="mr-2 h-5 w-5" />
                Call Now
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;