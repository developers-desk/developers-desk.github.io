import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Star, Calendar, Users, Heart, Award } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import SEOHelmet from '../components/SEOHelmet';

const Home = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    checkIfOpen();
  }, []);

  const checkIfOpen = () => {
    const now = new Date();
    const day = now.getDay();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const currentTime = hours * 60 + minutes;

    // Sunday is closed
    if (day === 0) {
      setIsOpen(false);
      return;
    }

    // Morning: 6:00 AM - 11:00 AM (360 - 660 minutes)
    // Evening: 5:00 PM - 8:00 PM (1020 - 1200 minutes)
    const morningStart = 6 * 60;
    const eveningEnd = 20 * 60;

    if (
      (currentTime >= morningStart && currentTime < eveningEnd) 
    ) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };

  const testimonials = [
    {
      name: 'Navya Dave',
      text: "I join Anju's om yoga studio last 6 months i feel more energetics and flexibility after join the class Anju mam's nature and behaviour is supportive for us and family atmosphere in class I recommend all who searching yoga class in maninagar that Anju's Om yoga studio is one of the best yoga class for mind body and soul... Thank you",
      rating: 5,
    },
    {
      name: 'Priyal jain',
      text: "It was nice experience of prenatal yoga with Anju’s Yoga Studio I hv joined prenatal yoga in my 7th month of pregnancy that helps me lot in mental and physical health. I was suffering from back pain and emotional issues in my pregnancy in which pranayama and exercise helps me a lot. Yoga sessions includes thice, upper back, lower back, leg and hand exercise along with meditation and pranayama. Also how to take care of self and baby in postpartum, what to eat, how to behave in pregnancy that helps in baby development, how to go for normal delivery and many more is taken care while prenatal yoga sessions. Exercise, Meditation and pranayama helps me in labour room when i hv left hope for normal delivery with so much labour pain bt finally i hv delivered healthy baby boy with normal delivery. Thanks a lot for guidance.",
      rating: 5,
    },
    {
      name: 'Ekta Keshwani',
      text: "Anju, the yoga teacher, possesses extensive knowledge and seems to live and breathe yoga. She is exactly the kind of person you want guiding your practice. I participated in her online pregnancy yoga classes from Dubai. It was the most accommodating and convenient yoga experience I’ve ever had, making it easy to establish a consistent routine. Whenever I experienced pain or discomfort, Anju would adjust the entire class routine for weeks to ensure my comfort and safety. My sister-in-law recommended Anju to me, and she too had an outstanding experience.",
      rating: 5,
    },
  ];

  return (
    <div className="home-page">
      <SEOHelmet 
        title="Anju’s Om Yoga Studio - Best Yoga Classes in Maninagar, Ahmedabad | 4.9 Rating"
        description="Join Anju’s Om Yoga Studio for authentic Hatha and Ashtanga yoga classes in Maninagar, Ahmedabad. Expert instruction by Anju Samtani. Morning & evening batches. 4.9 rating with 12+ reviews. Free demo class available."
        keywords="yoga classes in Maninagar, yoga studio in Ahmedabad, morning yoga in Kankaria, best yoga teacher in Ahmedabad, Hatha yoga, Ashtanga yoga, pranayama classes, meditation Ahmedabad"
      />
      {/* Hero Section */}
      <section className="hero-section relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="hero-background absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1631962758485-3fd6ab86e14a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwcGVhY2VmdWx8ZW58MHx8fHwxNzY4NzI5MDg0fDA&ixlib=rb-4.1.0&q=85"
            alt="Peaceful Yoga"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        </div>
        
        <div className="hero-content relative z-10 container mx-auto px-4 text-center text-white">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-6">
            <div className={`w-2 h-2 rounded-full ${isOpen ? 'bg-green-400' : 'bg-red-400'} animate-pulse`}></div>
            <span className="text-sm font-medium">{isOpen ? 'Open Now' : 'Closed Now'}</span>
            <div className="flex items-center gap-1 ml-2">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">4.9</span>
              <span className="text-sm opacity-90">(73 Reviews)</span>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
            Anju’s Om Yoga Studio 
          </h1>
          <p className="text-xl md:text-2xl mb-2 sanskrit-text opacity-90">(10+ Years in Business)</p>
          <p className="text-2xl md:text-3xl mb-8 font-medium">Reform Oneself from Anju’s Om Yoga Studio</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
              onClick={() => window.location.href = 'tel:+919157958031'}
            >
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border-2 border-white px-8 py-6 text-lg font-semibold rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
              onClick={() => window.open('https://wa.me/919157958031', '_blank')}
            >
              Join Free Demo Class
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border-2 border-white px-8 py-6 text-lg font-semibold rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
              onClick={() => window.open('https://maps.app.goo.gl/cd6uq9ZuKbsNjgHJ9', '_blank')}
            >
              <MapPin className="mr-2 h-5 w-5" />
              Get Directions
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="stat-card bg-white/10 backdrop-blur-md p-6 rounded-2xl">
              <Users className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
              <div className="text-3xl font-bold">100+</div>
              <div className="text-sm opacity-90">Happy Students</div>
            </div>
            <div className="stat-card bg-white/10 backdrop-blur-md p-6 rounded-2xl">
              <Award className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
              <div className="text-3xl font-bold">4.9</div>
              <div className="text-sm opacity-90">Rating</div>
            </div>
            <div className="stat-card bg-white/10 backdrop-blur-md p-6 rounded-2xl">
              <Calendar className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
              <div className="text-3xl font-bold">6</div>
              <div className="text-sm opacity-90">Days a Week</div>
            </div>
            <div className="stat-card bg-white/10 backdrop-blur-md p-6 rounded-2xl">
              <Heart className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
              <div className="text-3xl font-bold">All</div>
              <div className="text-sm opacity-90">Age Groups</div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-gradient-to-b from-white to-amber-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">Why Choose Anju’s Om Yoga Studio?</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Transform your life through authentic yoga practice</p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="highlight-card hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-none bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Expert Guidance</h3>
                <p className="text-gray-600 leading-relaxed">
                  Learn from Anju Samtani, an experienced instructor dedicated to your personal growth and wellbeing.
                </p>
              </CardContent>
            </Card>

            <Card className="highlight-card hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-none bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Holistic Approach</h3>
                <p className="text-gray-600 leading-relaxed">
                  Comprehensive practice including Hatha, Ashtanga, Pranayama, meditation, and diet guidance.
                </p>
              </CardContent>
            </Card>

            <Card className="highlight-card hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-none bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Flexible Timings</h3>
                <p className="text-gray-600 leading-relaxed">
                  Morning and evening batches to fit your schedule. Choose what works best for you.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Instructor Section */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="instructor-image-wrapper order-2 md:order-1">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHx5b2dhJTIwbWVkaXRhdGlvbnxlbnwwfHx8fDE3Njg3MjkxMDJ8MA&ixlib=rb-4.1.0&q=85"
                  alt="Yoga Instructor"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="instructor-content order-1 md:order-2">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Meet Your Instructor</h2>
              <h3 className="text-3xl font-semibold text-emerald-600 mb-4">Anju Samtani</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Anju Samtani is an exceptional yoga instructor who truly cares about her students' growth and wellbeing. 
                With years of experience and deep knowledge of traditional yoga practices, she creates a nurturing environment 
                where students can transform their lives through yoga.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Her teaching style focuses on proper alignment, breathwork, and mindfulness, ensuring each student receives 
                personalized attention and guidance on their yoga journey.
              </p>
              <Link to="/about">
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg rounded-full shadow-lg transform hover:scale-105 transition-all duration-300">
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-white to-amber-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">What Our Students Say</h2>
          <p className="text-center text-gray-600 mb-12">Real experiences from our yoga community</p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="testimonial-card hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-none bg-white">
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 italic mb-6 leading-relaxed">"{testimonial.text}"</p>
                  <p className="font-semibold text-gray-900 text-lg">{testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/reviews">
              <Button variant="outline" className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-6 text-lg rounded-full shadow-lg transform hover:scale-105 transition-all duration-300">
                Read All Reviews
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">Class Schedule</h2>
          <p className="text-center text-gray-600 mb-12">Find the perfect time for your practice</p>
          
          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="schedule-block">
                <h3 className="text-2xl font-bold text-emerald-600 mb-6 flex items-center gap-2">
                  <Clock className="w-6 h-6" />
                  Morning Batches
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-amber-50 rounded-xl">
                    <span className="font-semibold text-gray-900">Batch 1</span>
                    <span className="text-gray-600">6:10 AM - 7:20 AM</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-amber-50 rounded-xl">
                    <span className="font-semibold text-gray-900">Batch 2</span>
                    <span className="text-gray-600">7:20 AM - 8:30 AM</span>
                  </div>
                </div>
              </div>
              
              <div className="schedule-block">
                <h3 className="text-2xl font-bold text-emerald-600 mb-6 flex items-center gap-2">
                  <Clock className="w-6 h-6" />
                  Evening Batches
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-amber-50 rounded-xl">
                    <span className="font-semibold text-gray-900">Batch 3</span>
                    <span className="text-gray-600">5:00 PM - 6:10 PM</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-amber-50 rounded-xl">
                    <span className="font-semibold text-gray-900">Batch 4</span>
                    <span className="text-gray-600">6:15 PM - 7:25 PM</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t-2 border-gray-200 pt-8">
              <div className="flex items-center justify-center gap-2 text-gray-600 mb-4">
                <Calendar className="w-5 h-5" />
                <span className="font-semibold">Monday to Saturday</span>
              </div>
              <p className="text-center text-red-600 font-semibold">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-gradient-to-b from-white to-amber-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">Visit Our Studio</h2>
          <p className="text-center text-gray-600 mb-12">Find us in the heart of Maninagar, Ahmedabad</p>
          
          <div className="max-w-5xl mx-auto">
            <Card className="border-none shadow-2xl overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29383.185368688144!2d72.5755556743164!3d22.9907717!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e85b4790ee211%3A0xe5a0b827e77e9c40!2sAnju%E2%80%99s%20Om%20Yoga%20Studio%20(10%2B%20Years%20in%20Business)!5e0!3m2!1sen!2sin!4v1768805000295!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Anju’s Om Yoga Studio Location"
                  ></iframe>
                </div>
                <div className="p-8 bg-white">
                  <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Anju’s Om Yoga Studio</h3>
                      <p className="text-gray-600 flex items-start gap-2">
                        <MapPin className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-1" />
                        <span>Nagnath Apartment, Sardar Chimabhai Patel Marg, Daxini Society, Maninagar, Ahmedabad, Gujarat 380008, India</span>
                      </p>
                    </div>
                    <Button 
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 whitespace-nowrap"
                      onClick={() => window.open('https://maps.app.goo.gl/cd6uq9ZuKbsNjgHJ9', '_blank')}
                    >
                      <MapPin className="mr-2 h-5 w-5" />
                      Get Directions
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;