import { useState } from 'react';
import { HelpCircle, MessageCircle, Mail, FileText, Search, ChevronDown, ChevronRight, Send } from 'lucide-react';

const faqs = [
  {
    category: 'Getting Started',
    questions: [
      { q: 'How do I add players to my team?', a: 'Navigate to Player Management and click "Add Player". Fill in the required details and optionally create a login account for the player.' },
      { q: 'How do I upload match videos?', a: 'Go to Matches Upload, click "Upload Match", and follow the 3-step process: upload team sheet, enter match details, then upload your video.' },
      { q: 'Can I invite multiple administrators?', a: 'Currently, each club has one primary administrator. Contact support for multi-admin access.' },
    ],
  },
  {
    category: 'Video Management',
    questions: [
      { q: 'What video formats are supported?', a: 'We support MP4, MOV, and AVI formats. Maximum file size is 2GB per upload.' },
      { q: 'How long does video processing take?', a: 'Video processing typically takes 5-15 minutes depending on file size and duration.' },
      { q: 'Can I edit match details after uploading?', a: 'Yes, you can edit match information anytime from the match details page.' },
    ],
  },
  {
    category: 'Player Management',
    questions: [
      { q: 'How do I create player accounts?', a: 'When adding a player, check "Create login account" and provide an email. A temporary password will be generated.' },
      { q: 'Can players access their own profiles?', a: 'Yes, players can log in to view and update their profiles, statistics, and video highlights.' },
      { q: 'How do I transfer a player?', a: 'From the player profile, click "Actions" and select "Mark as Transferred". This updates their status.' },
    ],
  },
  {
    category: 'Billing & Subscription',
    questions: [
      { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, PayPal, and bank transfers for annual subscriptions.' },
      { q: 'Can I cancel my subscription anytime?', a: 'Yes, you can cancel anytime from Settings > Billing. Access continues until the end of your billing period.' },
      { q: 'Do you offer discounts for multiple teams?', a: 'Yes! Contact our sales team for multi-team pricing and organization-level plans.' },
    ],
  },
];

export function SupportPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [showChat, setShowChat] = useState(false);

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      q => q.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
           q.a.toLowerCase().includes(searchTerm.toLowerCase())
    ),
  })).filter(category => category.questions.length > 0);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-1">Support Center</h1>
        <p className="text-gray-400">Get help and find answers to your questions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/20 rounded-xl p-6 cursor-pointer hover:border-blue-500/40 transition-all">
          <FileText className="w-8 h-8 text-blue-500 mb-3" />
          <h3 className="font-semibold mb-1">Documentation</h3>
          <p className="text-sm text-gray-400">Browse our comprehensive guides</p>
        </div>
        <div
          onClick={() => setShowChat(!showChat)}
          className="bg-gradient-to-br from-green-500/10 to-green-600/10 border border-green-500/20 rounded-xl p-6 cursor-pointer hover:border-green-500/40 transition-all"
        >
          <MessageCircle className="w-8 h-8 text-green-500 mb-3" />
          <h3 className="font-semibold mb-1">Live Chat</h3>
          <p className="text-sm text-gray-400">Chat with our support team</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-500/20 rounded-xl p-6 cursor-pointer hover:border-purple-500/40 transition-all">
          <Mail className="w-8 h-8 text-purple-500 mb-3" />
          <h3 className="font-semibold mb-1">Email Support</h3>
          <p className="text-sm text-gray-400">Send us a detailed message</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search FAQs..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
              />
            </div>

            <div className="space-y-4">
              {filteredFaqs.map((category, catIdx) => (
                <div key={catIdx}>
                  <button
                    onClick={() => setActiveCategory(activeCategory === category.category ? null : category.category)}
                    className="w-full flex items-center justify-between p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-all"
                  >
                    <div className="flex items-center space-x-3">
                      <HelpCircle className="w-5 h-5 text-red-500" />
                      <span className="font-semibold">{category.category}</span>
                      <span className="text-xs text-gray-500">({category.questions.length})</span>
                    </div>
                    {activeCategory === category.category ? (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    )}
                  </button>

                  {activeCategory === category.category && (
                    <div className="mt-2 space-y-2 ml-4">
                      {category.questions.map((item, qIdx) => (
                        <div key={qIdx} className="border-l-2 border-gray-700 pl-4 py-2">
                          <button
                            onClick={() => setSelectedQuestion(selectedQuestion === item.q ? null : item.q)}
                            className="text-left w-full font-medium text-gray-300 hover:text-white transition-colors"
                          >
                            {item.q}
                          </button>
                          {selectedQuestion === item.q && (
                            <p className="mt-2 text-sm text-gray-400">{item.a}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
            <h2 className="text-2xl font-bold mb-4">Contact Support</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Name</label>
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Email</label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Subject</label>
                <input
                  type="text"
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Message</label>
                <textarea
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  rows={6}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white resize-none focus:outline-none focus:border-red-500"
                />
              </div>
              <button
                type="submit"
                className="bg-gradient-to-r from-red-500 to-pink-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all flex items-center space-x-2"
              >
                <Send className="w-5 h-5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              {[
                'Getting Started Guide',
                'Video Upload Tutorial',
                'Player Management Guide',
                'AI Scouting Features',
                'Privacy Policy',
                'Terms of Service',
              ].map((link, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="block text-gray-400 hover:text-white hover:bg-gray-800 p-2 rounded transition-all"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4">Support Hours</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Monday - Friday</span>
                <span>9:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Saturday</span>
                <span>10:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Sunday</span>
                <span className="text-red-500">Closed</span>
              </div>
              <div className="pt-3 border-t border-gray-800">
                <p className="text-gray-400 text-xs">
                  All times are in EST. Emergency support available 24/7 for Pro and Enterprise plans.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showChat && (
        <div className="fixed bottom-6 right-6 w-96 bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl shadow-2xl z-50">
          <div className="p-4 border-b border-gray-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold">Live Support</h3>
                <p className="text-xs text-green-500">Online now</p>
              </div>
            </div>
            <button onClick={() => setShowChat(false)} className="text-gray-400 hover:text-white">
              ×
            </button>
          </div>
          <div className="h-96 p-4 overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-start space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div className="bg-gray-800 rounded-lg p-3 max-w-[80%]">
                  <p className="text-sm">
                    Hi! I'm here to help. What can I assist you with today?
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-gray-800">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-red-500"
              />
              <button className="bg-gradient-to-r from-red-500 to-pink-600 p-2 rounded-lg hover:shadow-lg hover:shadow-red-500/50 transition-all">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
