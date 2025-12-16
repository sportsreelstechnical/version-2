import { Film, TrendingUp, BarChart3, Users, Shield, Zap } from 'lucide-react';
import { useState } from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header onSignIn={onGetStarted} />
      <HeroSection onGetStarted={onGetStarted} />
      <AboutSection />
      <FeaturesSection />
      <PricingSection />
      <TestimonialsSection />
      <CTASection onGetStarted={onGetStarted} />
      <Footer />
    </div>
  );
}

function Header({ onSignIn }: { onSignIn: () => void }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-pink-600 rounded-lg flex items-center justify-center">
              <Film className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold">SPORTS REELS</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="hover:text-red-500 transition-colors">Home</a>
            <a href="#company" className="hover:text-red-500 transition-colors">Company</a>
            <a href="#why-us" className="hover:text-red-500 transition-colors">Why Us</a>
            <a href="#solution" className="hover:text-red-500 transition-colors">Our Solution</a>
            <a href="#pricing" className="hover:text-red-500 transition-colors">Pricing</a>
            <a href="#contact" className="hover:text-red-500 transition-colors">Contact Us</a>
          </nav>
          <button
            onClick={onSignIn}
            className="bg-gradient-to-r from-red-500 to-pink-600 px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all"
          >
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}

function HeroSection({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <section id="home" className="pt-32 pb-20 px-6">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              De-Risking the Future of{' '}
              <span className="bg-gradient-to-r from-red-500 to-pink-600 bg-clip-text text-transparent">
                Sporting Investment
              </span>
            </h1>
            <p className="text-xl text-gray-400 mb-8">
              The Next-Gen Revolution in Youth Talent Acquisition
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-red-500 to-pink-600 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-red-500/50 transition-all"
              >
                Request Free Trial
              </button>
              <button className="border border-gray-700 px-8 py-4 rounded-lg font-semibold text-lg hover:border-red-500 transition-all">
                Contact Us
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-pink-600/20 blur-3xl"></div>
            <img
              src="https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Sports action"
              className="relative rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="company" className="py-20 px-6 bg-gray-900/50">
      <div className="container mx-auto text-center max-w-3xl">
        <h2 className="text-4xl font-bold mb-6">
          About <span className="text-red-500">Us</span>
        </h2>
        <p className="text-lg text-gray-400">
          Sports Reels is revolutionary in empowering clubs and academies by predicting which athlete performance
          trajectories, benchmarks, scouting reports and talent equity analytics are best associated with team investment.
        </p>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: 'Injury Risk & Resilience Mapping',
      description: 'Identify players with optimal injury history and recovery patterns for long-term investment security.'
    },
    {
      icon: BarChart3,
      title: 'Contractual Performance Analytics',
      description: 'Data-driven contract valuations aligned with performance metrics and market benchmarks.'
    },
    {
      icon: Film,
      title: 'Fully Performance Analytics',
      description: 'Comprehensive video analysis with AI-powered insights into player capabilities and potential.'
    },
    {
      icon: TrendingUp,
      title: 'Age-Adjusted Benchmarking',
      description: 'Compare player performance against age-appropriate cohorts to identify hidden gems and future stars.'
    }
  ];

  return (
    <section id="why-us" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Why <span className="text-red-500">Sport Reels?</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Empowering teams with data-driven insights to make smarter investment decisions
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6 hover:border-red-500 transition-all"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-pink-600/20 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const plans = [
    {
      name: 'Team',
      price: '$200',
      period: '/month',
      description: 'For professional clubs and academies',
      features: [
        'Unlimited Player Profiles',
        'Video Upload & Analysis',
        'AI-Powered Insights',
        'Transfer Marketplace Access',
        '50+ Player Match-Filters',
        'Priority Support'
      ]
    },
    {
      name: 'Scout',
      price: '$500',
      period: '/month',
      description: 'For scouts and talent spotters',
      features: [
        'Access to Full Player Database',
        'Advanced Search Filters',
        'Transfer Predictions',
        'Scout Reports',
        'Unlimited Shortlists',
        'Direct Team Messaging'
      ]
    }
  ];

  return (
    <section id="pricing" className="py-20 px-6 bg-gray-900/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Flexible <span className="text-red-500">Subscription</span> Plans
          </h2>
          <p className="text-gray-400">
            Choose the plan that best fits your club and team development needs
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-2xl p-8 hover:border-red-500 transition-all"
            >
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-gray-400 mb-6">{plan.description}</p>
              <div className="mb-6">
                <span className="text-5xl font-bold">{plan.price}</span>
                <span className="text-gray-400">{plan.period}</span>
              </div>
              <button className="w-full bg-gradient-to-r from-red-500 to-pink-600 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all mb-6">
                Choose Plan
              </button>
              <ul className="space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-300">
                    <Zap className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      name: 'FC Bayern Munich',
      role: 'Youth Academy Director',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
      text: 'Sports Reels has revolutionized how we identify and develop young talent. The AI insights are incredibly accurate.',
      rating: 5
    },
    {
      name: 'Real Madrid',
      role: 'Head of Recruitment',
      image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200',
      text: 'The transfer prediction system saved us millions in potential bad investments. Absolutely game-changing.',
      rating: 5
    },
    {
      name: 'AFC',
      role: 'Scouting Director',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
      text: 'We made the most of young players development and investment through Sports Reels.',
      rating: 4
    },
    {
      name: 'Inter Milan',
      role: 'Technical Director',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
      text: 'Sports Reels is the investment tracker and scouting platform we always needed.',
      rating: 5
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Trusted by <span className="text-red-500">Top Clubs</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6"
            >
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-300 mb-4">{testimonial.text}</p>
              <div className="flex">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-500">★</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <section className="py-20 px-6 bg-gray-900/50">
      <div className="container mx-auto text-center max-w-3xl">
        <h2 className="text-4xl font-bold mb-6">
          Ready to <span className="text-red-500">Revolutionize</span> Your Club?
        </h2>
        <p className="text-xl text-gray-400 mb-8">
          Join the growing network of clubs using data-driven insights to build championship teams
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={onGetStarted}
            className="bg-gradient-to-r from-red-500 to-pink-600 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-red-500/50 transition-all"
          >
            Get Started Now
          </button>
          <button className="border border-gray-700 px-8 py-4 rounded-lg font-semibold text-lg hover:border-red-500 transition-all">
            Talk to an Expert
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gray-800 py-12 px-6">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-pink-600 rounded-lg flex items-center justify-center">
                <Film className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold">SPORTS REELS</span>
            </div>
            <p className="text-gray-400">
              De-risking the future of sporting investment
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-red-500">Features</a></li>
              <li><a href="#" className="hover:text-red-500">Pricing</a></li>
              <li><a href="#" className="hover:text-red-500">Resources</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-red-500">About</a></li>
              <li><a href="#" className="hover:text-red-500">Blog</a></li>
              <li><a href="#" className="hover:text-red-500">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-red-500">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-red-500">Terms of Service</a></li>
              <li><a href="#" className="hover:text-red-500">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>© 2025 Sports Reels. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
