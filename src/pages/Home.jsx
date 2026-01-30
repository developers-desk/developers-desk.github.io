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
      name: 'Mruga Patel',
      text: "The best place for yog in Ahmedabad. Darshana Shah is an excellent yogi and a wonderful teacher. The only place where your yog journey is not limited to asanas and postures. She focuses on spiritual journey too. She truly HEALS. The studio has super relaxing vibes. After joining Shraddha yoga space my ANXIETY levels are down and my PCOD is getting better too. Thank you Darshana Shah 🙏🏻",
      rating: 5,
    },
    {
      name: 'Yash Vora',
      text: "It has been 5 months since I joined Darshana Shah Mam's yoga classes. That 1 hour of class everyday has been effective in many aspects of daily life; like discipline, punctuality, better state of mind & body. As a Yoga teacher, Darshana Shah Mam's experience and knowledge is commendable. Adding to it, performing various Sadhguru's practices in daily classes (like Surya-kriya, Aumkar-meditation) have helped me in my spiritual journey. It gives a great head-start to the day..!! Totally recommended..!!",
      rating: 5,
    },
    {
      name: 'Amisha Bagadia',
      text: "Shraddha yoga space a name that I heard a year back when I decided to start yoga again after almost 2 years of break. After coming to u I realised that doing yoga cannot be my ultimate goal but knowing what yoga and Asana have the fruitful effect in my  daily routine... After coming to the studio the knowledge the strength the positivity that u have given me has helped me in my daily routine.. U taught me that more than physical strength mental strength is more imp... Ur studio and u are a true Inspiration Can't thank u enough Hope this journey is long and I can learn more and more from u Thank u",
      rating: 5,
    },
  ];

  return (
    <div className="home-page">
      <SEOHelmet 
        title="Shraddha yoga space - Best Yoga Classes in Ghodasar, Ahmedabad | 5.0 Rating"
        description="Join Shraddha yoga space for authentic Hatha and Ashtanga yoga classes in Ghodasar, Ahmedabad. Expert instruction by Darshana Shah. Morning & evening batches. 5.0 rating with 12+ reviews. Free demo class available."
        keywords="yoga classes in Ghodasar, yoga studio in Ahmedabad, morning yoga in Kankaria, best yoga teacher in Ahmedabad, Hatha yoga, Ashtanga yoga, pranayama classes, meditation Ahmedabad"
      />
      {/* Hero Section */}
      <section className="hero-section relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="hero-background absolute inset-0">
          <img
             src={require('../assets/hero.png')}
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
              <span className="font-semibold">5.0</span>
              <span className="text-sm opacity-90">(95 Reviews)</span>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
            Shraddha yoga space 
          </h1>
          <p className="text-xl md:text-2xl mb-2 sanskrit-text opacity-90">|| Breathe In Peace, Breathe Out Stress ||</p>
          <p className="text-2xl md:text-3xl mb-8 font-medium">Reform Oneself from Shraddha yoga space</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
              onClick={() => window.location.href = 'tel:+919426461835'}
            >
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border-2 border-white px-8 py-6 text-lg font-semibold rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
              onClick={() => window.open('https://wa.me/919426461835', '_blank')}
            >
              Join Free Demo Class
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border-2 border-white px-8 py-6 text-lg font-semibold rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
              onClick={() => window.open('https://maps.app.goo.gl/p6oq7wjwbwGFHHMP7', '_blank')}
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
              <div className="text-3xl font-bold">5.0</div>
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
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">Why Choose Shraddha yoga space?</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Transform your life through authentic yoga practice</p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="highlight-card hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-none bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Expert Guidance</h3>
                <p className="text-gray-600 leading-relaxed">
                  Learn from Darshana Shah, an experienced instructor dedicated to your personal growth and wellbeing.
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
              <h3 className="text-3xl font-semibold text-emerald-600 mb-4">Darshana Shah</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Darshana Shah is an exceptional yoga instructor who truly cares about her students' growth and wellbeing. 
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
          <p className="text-center text-gray-600 mb-12">Find us in the heart of Ghodasar, Ahmedabad</p>
          
          <div className="max-w-5xl mx-auto">
            <Card className="border-none shadow-2xl overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.1160978555667!2d72.6060725!3d22.9827579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e8581b371b5ef%3A0x44f64e46db77a58c!2sShraddha%20yoga%20space!5e0!3m2!1sen!2sin!4v1769173351457!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Shraddha yoga space Location"
                  ></iframe>
                </div>
                <div className="p-8 bg-white">
                  <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Shraddha yoga space</h3>
                      <p className="text-gray-600 flex items-start gap-2">
                        <MapPin className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-1" />
                        <span>Shop no -19, Yash Complex, near ANANYA APARTMENT, Mangleshwar Mahadev, Prakash Nagar, Ghodasar, Ahmedabad, Gujarat 380050</span>
                      </p>
                    </div>
                    <Button 
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 whitespace-nowrap"
                      onClick={() => window.open('https://maps.app.goo.gl/p6oq7wjwbwGFHHMP7', '_blank')}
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