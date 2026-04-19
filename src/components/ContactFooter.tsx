import { MapPin, Phone, Clock, Mail } from 'lucide-react';

export default function ContactFooter() {
  return (
    <footer id="contact" className="bg-gray-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        
        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          {/* Contact Details */}
          <div className="space-y-10">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                  FH
                </div>
                <span className="font-bold text-2xl tracking-tight">
                  Friendcare Hospital
                </span>
              </div>
              <p className="text-gray-400 max-w-md leading-relaxed">
                Your trusted healthcare partner in Lusaka. Providing 24/7 premium, compassionate medical care for you and your family.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Location</h4>
                  <p className="text-gray-400">16 Sibweni Rd, Lusaka<br/>Google Code: J823+77 Lusaka</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Phone</h4>
                  <a href="tel:+260975198888" className="text-gray-400 hover:text-white transition-colors">097 5198888</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Operating Hours</h4>
                  <p className="text-primary-light font-medium bg-primary/20 inline-block px-3 py-1 rounded-md mt-1">Open 24 Hours</p>
                </div>
              </div>
            </div>
            
            <div className="pt-4 flex gap-4">
              <a href="tel:+260975198888" className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center gap-2">
                <Phone size={18} />
                Call Hospital
              </a>
              <a href="https://wa.me/260975198888" target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center gap-2">
                WhatsApp
              </a>
            </div>
          </div>

          {/* Map Embed */}
          <div className="h-[400px] lg:h-full min-h-[400px] w-full bg-gray-800 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15383.333036499313!2d28.3094892!3d-15.3857508!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1940f3b4f6212e6d%3A0x6295fc7ae17cbe3a!2sSibweni%20Rd%2C%20Lusaka%2C%20Zambia!5e0!3m2!1sen!2sus!4v1715000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Friendcare Hospital Location on Google Maps"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Friendcare Hospital. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
