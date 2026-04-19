import { motion, AnimatePresence } from 'motion/react';
import { FileText, Download, ChevronDown, HelpCircle, BookOpen } from 'lucide-react';
import { useState } from 'react';

const resources = [
  {
    title: 'New Patient Registration Form',
    description: 'Fill this out before your first visit to save time.',
    icon: <FileText className="text-primary" size={24} />
  },
  {
    title: 'Medical History Questionnaire',
    description: 'Comprehensive medical history for accurate diagnosis.',
    icon: <FileText className="text-primary" size={24} />
  },
  {
    title: 'Maternity Care Guide',
    description: 'What to expect during your pregnancy journey with us.',
    icon: <BookOpen className="text-primary" size={24} />
  }
];

const faqs = [
  {
    question: 'What health insurance do you accept?',
    answer: 'We accept most major health insurance providers in Zambia, including NHIMA, Madison Health, and SES. Please contact our billing department to verify your specific provider.'
  },
  {
    question: 'Are visitors allowed 24/7?',
    answer: 'While our emergency and medical services are open 24/7, general visiting hours are from 10:00 AM to 12:00 PM, and 4:00 PM to 6:00 PM to ensure patients get adequate rest.'
  },
  {
    question: 'Do I need an appointment for laboratory tests?',
    answer: 'Walk-ins are welcome for general laboratory tests. However, for specialized screenings, we recommend booking an appointment to minimize your waiting time.'
  },
  {
    question: 'What should I bring to my first appointment?',
    answer: 'Please bring a valid ID (NRC or Passport), your health insurance card (if applicable), and any previous medical records or referral letters from other clinics.'
  }
];

export default function PatientResources() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="resources" className="py-20 lg:py-32 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-3">Helpful Info</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Patient Resources & FAQs</h3>
          <p className="text-gray-600 text-lg">Everything you need to know before your visit, plus downloadable forms to make your appointment seamless.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Left Column: Downloads */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center text-primary">
                <Download size={20} />
              </div>
              <h4 className="text-2xl font-bold text-gray-900">Forms & Guides</h4>
            </div>
            
            <div className="space-y-4">
              {resources.map((resource, idx) => (
                <div 
                  key={idx} 
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-primary/20 transition-all flex items-start sm:items-center justify-between gap-4 group cursor-pointer"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary-light transition-colors">
                      {resource.icon}
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 mb-1">{resource.title}</h5>
                      <p className="text-sm text-gray-500">{resource.description}</p>
                    </div>
                  </div>
                  <button aria-label={`Download ${resource.title}`} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 group-hover:bg-primary group-hover:text-white group-hover:border-primary shrink-0 transition-all">
                    <Download size={18} />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-primary-light rounded-2xl border border-primary/10">
              <p className="text-primary font-medium flex items-center gap-2">
                <HelpCircle size={20} />
                Need help filling these out?
              </p>
              <p className="text-sm text-primary/80 mt-2">
                Our reception team is available 24/7 to assist you. Call us at <strong>097 5198888</strong>.
              </p>
            </div>
          </motion.div>

          {/* Right Column: FAQs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center text-primary">
                <HelpCircle size={20} />
              </div>
              <h4 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h4>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div 
                    key={idx}
                    className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                      isOpen ? 'border-primary shadow-md shadow-primary/5' : 'border-gray-100 shadow-sm hover:border-gray-300'
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none"
                      aria-expanded={isOpen}
                    >
                      <span className={`font-bold pr-4 ${isOpen ? 'text-primary' : 'text-gray-900'}`}>
                        {faq.question}
                      </span>
                      <ChevronDown 
                        size={20} 
                        className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : 'text-gray-400'}`} 
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-6 pb-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-50 mt-2 pt-4">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
