import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, X, GraduationCap, Clock, Award } from 'lucide-react';
import { useState } from 'react';

const doctors = [
  {
    name: 'Dr. Chansa Mulenga',
    specialty: 'Chief Medical Officer',
    bio: 'Over 15 years of experience in internal medicine and hospital administration.',
    fullBio: 'Dr. Chansa Mulenga is a distinguished medical professional who has dedicated her career to advancing healthcare in Zambia. As the Chief Medical Officer at Friendcare Hospital, she oversees clinical operations, ensuring the highest standards of patient care. She has extensive experience in managing complex internal medicine cases and is passionate about preventative healthcare.',
    education: "MD, University of Zambia; MSc Healthcare Management, King's College London",
    experience: '15+ Years',
    achievements: 'ZMA Award for Excellence in Healthcare Leadership (2023)',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Dr. Mwila Bwalya',
    specialty: 'Lead Pediatrician',
    bio: 'Dedicated to child health with specialized training in neonatal care.',
    fullBio: 'Dr. Mwila Bwalya is a highly sought-after pediatrician with a deep commitment to the wellbeing of children from infancy through adolescence. Her approachable and compassionate nature makes her a favorite among young patients and their parents. She leads our neonatal intensive care unit with outstanding dedication.',
    education: 'MBChB, Copperbelt University; Fellowship in Pediatrics, University of Cape Town',
    experience: '10+ Years',
    achievements: 'Published Researcher in African Pediatrics Journal',
    image: 'https://images.unsplash.com/photo-1594824436998-f6556e9fe5cd?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Dr. Thandiwe Phiri',
    specialty: 'Senior Surgeon',
    bio: 'Expert in general surgery with a focus on minimally invasive procedures.',
    fullBio: 'Dr. Thandiwe Phiri brings world-class surgical expertise to Friendcare Hospital. She specializes in minimally invasive laparoscopic surgeries, reducing recovery times and improving patient outcomes. Her precision and dedication to surgical excellence make her an invaluable asset to our surgical team.',
    education: 'BSc Human Biology, MD, Specialization in General Surgery',
    experience: '12+ Years',
    achievements: 'Pioneer of Advanced Laparoscopy in Lusaka',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800'
  }
];

const testimonials = [
  {
    name: 'Sarah N.',
    text: 'Very clean hospital and helpful staff. I was attended to promptly when I arrived late at night.',
    rating: 5
  },
  {
    name: 'Emmanuel K.',
    text: 'Excellent treatment and welcoming environment. The doctors really take the time to listen.',
    rating: 5
  },
  {
    name: 'Grace M.',
    text: 'Modern facility with professional care. Friendcare is definitely the best hospital in this area.',
    rating: 4
  }
];

export default function TrustSection() {
  const [selectedDoctor, setSelectedDoctor] = useState<typeof doctors[0] | null>(null);

  return (
    <section className="bg-gray-50 border-t border-gray-100">
      
      {/* Doctors Section */}
      <div id="doctors" className="py-20 lg:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-3">Our Medical Team</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Meet Our Specialists</h3>
          <p className="text-gray-600 text-lg">Our dedicated professionals are committed to bringing you world-class healthcare right here in Lusaka.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doc, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="relative h-72 overflow-hidden">
                 <img 
                  src={doc.image} 
                  alt={doc.name} 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="p-6">
                <div className="text-primary font-semibold text-sm mb-1">{doc.specialty}</div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{doc.name}</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{doc.bio}</p>
                <button 
                  onClick={() => setSelectedDoctor(doc)}
                  className="w-full py-3 bg-primary-light text-primary font-semibold border border-primary/20 rounded-xl hover:bg-primary hover:text-white transition-colors duration-300"
                >
                  View Full Profile
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Testimonials Section */}
      <div id="testimonials" className="py-20 lg:py-32 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary-light font-bold tracking-wider uppercase text-sm mb-3">Patient Reviews</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">What Our Patients Say</h3>
            <div className="flex items-center justify-center gap-2">
              <span className="text-4xl font-bold text-yellow-400">4.5</span>
               <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={24} fill={i < 4 ? "currentColor" : "none"} className={i === 4 ? "text-yellow-400 opacity-50" : ""} />
                  ))}
                </div>
            </div>
            <p className="text-primary-light text-sm mt-2">Based on Google Reviews</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
              >
                <div className="flex text-yellow-400 mb-4">
                   {[...Array(testimonial.rating)].map((_, i) => (
                     <Star key={i} size={18} fill="currentColor" />
                   ))}
                </div>
                <Quote className="text-white/20 w-12 h-12 mb-4" />
                <p className="text-lg text-white/90 leading-relaxed mb-6">"{testimonial.text}"</p>
                <div className="font-semibold">{testimonial.name}</div>
                <div className="text-white/60 text-sm">Verified Patient</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Doctor Profile Modal */}
      <AnimatePresence>
        {selectedDoctor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDoctor(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col relative"
            >
              <button 
                onClick={() => setSelectedDoctor(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors shadow-sm"
              >
                <X size={20} />
              </button>
              
              <div className="overflow-y-auto">
                <div className="h-64 sm:h-80 relative">
                  <img 
                    src={selectedDoctor.image} 
                    alt={selectedDoctor.name} 
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex flex-col justify-end">
                    <div className="inline-block px-3 py-1 bg-primary/20 backdrop-blur-md border border-white/20 rounded-full text-white font-medium text-sm mb-3 self-start">
                      {selectedDoctor.specialty}
                    </div>
                    <h3 className="text-3xl font-bold text-white">{selectedDoctor.name}</h3>
                  </div>
                </div>
                
                <div className="p-6 sm:p-8 space-y-8">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">About</h4>
                    <p className="text-gray-600 leading-relaxed">
                      {selectedDoctor.fullBio}
                    </p>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center text-primary shrink-0">
                        <GraduationCap size={20} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900 mb-1">Education</div>
                        <div className="text-sm text-gray-600 leading-relaxed">{selectedDoctor.education}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center text-primary shrink-0">
                        <Clock size={20} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900 mb-1">Experience</div>
                        <div className="text-sm text-gray-600 leading-relaxed">{selectedDoctor.experience}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4 sm:col-span-2">
                      <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center text-primary shrink-0">
                        <Award size={20} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900 mb-1">Achievements</div>
                        <div className="text-sm text-gray-600 leading-relaxed">{selectedDoctor.achievements}</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 pb-2">
                    <a
                      href="#booking"
                      onClick={() => setSelectedDoctor(null)}
                      className="w-full flex items-center justify-center py-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-primary-hover shadow-primary/30 transition-all"
                    >
                      Book Appointment
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
