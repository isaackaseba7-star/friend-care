import { motion } from 'motion/react';
import { Stethoscope, Activity, Microscope, Baby, FileText, CheckCircle, Star } from 'lucide-react';

const services = [
  {
    icon: <Stethoscope size={32} />,
    title: 'General Consultation',
    description: 'Expert medical advice and thorough check-ups for individuals of all ages.'
  },
  {
    icon: <Activity size={32} />,
    title: 'Emergency Care',
    description: '24/7 rapid response treatment for trauma and acute medical conditions.'
  },
  {
    icon: <Microscope size={32} />,
    title: 'Laboratory Services',
    description: 'Advanced diagnostic testing with quick, accurate, and reliable results.'
  },
  {
    icon: <Baby size={32} />,
    title: 'Maternity Care',
    description: 'Comprehensive maternal health services covering antenatal to postnatal care.'
  },
  {
    icon: <FileText size={32} />,
    title: 'Outpatient Services',
    description: 'Convenient specialist clinics, minor procedures, and ongoing treatment plans.'
  }
];

const features = [
  '24/7 Availability & Emergency Care',
  'Experienced & Specialized Staff',
  'Clean & Modern Medical Facility',
  'Patient-Focused Compassionate Care',
  'Affordable Quality Treatment',
  'Fast Access to Diagnostics'
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Services Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-3">Our Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Comprehensive Healthcare Services</h3>
          <p className="text-gray-600 text-lg">We provide a wide range of medical services utilizing state-of-the-art facilities to ensure you receive the best care possible in Lusaka.</p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 border border-gray-100 rounded-2xl p-8 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all group"
            >
              <div className="w-16 h-16 bg-white rounded-xl shadow-sm text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h4>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-primary font-bold tracking-wider uppercase text-sm">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">Your Health & Safety Are Our Top Priority</h3>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              At Friendcare Hospital, we blend expertise with empathy. Our mission is to provide accessible, high-quality healthcare that you can trust. We maintain the highest standards of clinical excellence.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-primary shrink-0 mt-1" size={20} />
                  <span className="text-gray-800 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-8">
               <a
                href="#booking"
                className="inline-flex bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-hover shadow-lg shadow-primary/30 transition-all"
              >
                Schedule a Visit
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary-light rounded-3xl -rotate-3 scale-105 z-0"></div>
            <img 
              src="https://images.unsplash.com/photo-1551076805-e18690c5e561?auto=format&fit=crop&q=80&w=1000" 
              alt="Medical facility and doctors" 
              className="relative z-10 rounded-3xl shadow-xl object-cover h-[500px] w-full"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 hidden sm:block border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary-light rounded-full flex items-center justify-center text-primary">
                  <Star size={28} fill="currentColor" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">10+ Years</div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Experience</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
