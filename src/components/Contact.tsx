import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-12 bg-white border-t border-slate-200">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-4">Get In Touch</h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mb-4"></div>
        </div>

        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8">
          
          {/* Contact Info */}
          <div className="w-full md:w-1/3 space-y-4">
              <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex items-start gap-4 hover:shadow-sm transition-shadow">
                <div className="w-10 h-10 bg-amber-500 text-blue-950 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-950 mb-1">Campus Address</h4>
                  <p className="text-slate-600 text-sm">Government College Zira,<br/>Zira - 142047, Distt. Ferozepur,<br/>Punjab, India</p>
                </div>
              </div>
              
              <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex items-start gap-4 hover:shadow-sm transition-shadow">
                <div className="w-10 h-10 bg-amber-500 text-blue-950 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-950 mb-1">Phone</h4>
                  <p className="text-slate-600 text-sm">01682-250665</p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex items-start gap-4 hover:shadow-sm transition-shadow">
                <div className="w-10 h-10 bg-amber-500 text-blue-950 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-950 mb-1">Email ID</h4>
                  <p className="text-slate-600 text-sm">gcz.fzr@gmail.com</p>
                </div>
              </div>
          </div>
          
          {/* Contact Form */}
          <div className="w-full md:w-2/3 p-8 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <h3 className="text-xl font-bold text-blue-950 mb-6">Send a Message</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Your Name</label>
                  <input type="text" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all font-medium text-sm" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
                  <input type="email" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all font-medium text-sm" placeholder="john@example.com" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Subject</label>
                <input type="text" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all font-medium text-sm" placeholder="Admission Inquiry" />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all resize-none font-medium text-sm" placeholder="How can we help you?"></textarea>
              </div>
              
              <button type="submit" className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-blue-950 font-bold rounded-lg transition-colors shadow-sm mt-4 inline-flex items-center">
                <Send className="w-5 h-5 mr-2" />
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
