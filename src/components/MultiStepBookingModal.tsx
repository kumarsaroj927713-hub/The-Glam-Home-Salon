import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, MapPin, User, Phone, CheckCircle2, ArrowRight, ArrowLeft, MessageCircle, Sparkles, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_LIST } from '../data/salonData';
import { BookingFormData } from '../types';

interface MultiStepBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  initialArea?: string;
}

export const MultiStepBookingModal: React.FC<MultiStepBookingModalProps> = ({
  isOpen,
  onClose,
  initialService = '',
  initialArea = '',
}) => {
  const [step, setStep] = useState<number>(1);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // Form State
  const [formData, setFormData] = useState<BookingFormData>({
    service: initialService || 'Nail Extension',
    serviceCategory: 'nails',
    date: '',
    time: '11:00 AM - 01:00 PM',
    fullName: '',
    phone: '',
    address: '',
    landmark: '',
    area: initialArea || 'Gomti Nagar',
    notes: '',
  });

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
    if (initialArea) {
      setFormData((prev) => ({ ...prev, area: initialArea }));
    }
  }, [initialService, initialArea]);

  // Available Services
  const serviceOptions = [
    { name: 'Nail Extension', price: 'From ₹1,499', cat: 'nails' },
    { name: 'Acrylic Nails', price: 'Price on Enquiry', cat: 'nails' },
    { name: 'Cat Eye Nails', price: 'Price on Enquiry', cat: 'nails' },
    { name: 'Nail Art & Designs', price: 'Price on Enquiry', cat: 'nails' },
    { name: 'Luxury Spa Manicure', price: 'Price on Enquiry', cat: 'hand-foot' },
    { name: 'Eyelash Extensions', price: 'Price on Enquiry', cat: 'lashes' },
    { name: 'Bespoke Bridal Services', price: 'Custom Consultation', cat: 'bridal' },
    { name: 'Revitalizing Back Massage', price: 'Price on Enquiry', cat: 'relaxation' },
    { name: 'Nail Repair & Polish Removal', price: 'Price on Enquiry', cat: 'nails' },
    { name: 'Other Beauty Parlour Services', price: 'Price on Enquiry', cat: 'beauty' },
  ];

  // Time Slots
  const timeSlots = [
    '09:00 AM - 11:00 AM (Morning)',
    '11:00 AM - 01:00 PM (Midday)',
    '02:00 PM - 04:00 PM (Afternoon)',
    '04:00 PM - 06:00 PM (Evening)',
    '06:00 PM - 08:00 PM (Prime Evening)',
    '08:00 PM - 10:30 PM (Late Night Relax)',
  ];

  // Min date today
  const todayStr = new Date().toISOString().split('T')[0];

  const handleNext = () => {
    if (step === 1 && !formData.service) return;
    if (step === 2 && !formData.date) {
      // default to tomorrow if empty
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setFormData((prev) => ({ ...prev, date: tomorrow.toISOString().split('T')[0] }));
    }
    if (step < 5) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const constructWhatsAppMessage = () => {
    const text = `Hello The Glam Home Salon, I would like to book a home beauty service.

Service: ${formData.service}
Preferred Date: ${formData.date || 'Flexible / Next Available'}
Preferred Time: ${formData.time}
Location: ${formData.address ? `${formData.address}, ${formData.area} (Landmark: ${formData.landmark || 'N/A'})` : `${formData.area || 'Lucknow'}`}
Client Name: ${formData.fullName || 'Client'}
Contact: ${formData.phone || 'N/A'}
Notes: ${formData.notes || 'None'}

Please confirm availability and pricing.`;

    const encoded = encodeURIComponent(text);
    return `https://wa.me/${BUSINESS_INFO.rawPhone}?text=${encoded}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#241A16]/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div className="relative w-full max-w-2xl bg-[#FAF7F2] rounded-3xl shadow-2xl border border-[#E6D4CB] overflow-hidden text-[#241A16] my-8">
        {/* Modal Header */}
        <div className="bg-[#241A16] text-[#FAF7F2] px-6 sm:px-8 py-5 flex items-center justify-between border-b border-[#382A24]">
          <div>
            <div className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#C89D74]">
              LUCKNOW HOME BEAUTY APPOINTMENT
            </div>
            <h2 className="font-serif-luxury text-2xl font-normal text-[#FAF7F2]">
              Book Your Home Glam
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#FAF7F2]/10 text-[#FAF7F2] transition-colors cursor-pointer"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Step Indicator */}
        {!isSubmitted && (
          <div className="bg-[#EFE4D6] px-6 sm:px-8 py-3 border-b border-[#D9C8BE] flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#241A16] text-[#FAF7F2] flex items-center justify-center font-semibold text-xs">
                {step}
              </span>
              <span className="font-semibold uppercase tracking-wider text-[#4A3831]">
                {step === 1 && 'Step 1: Choose Service'}
                {step === 2 && 'Step 2: Choose Date'}
                {step === 3 && 'Step 3: Choose Time Slot'}
                {step === 4 && 'Step 4: Location & Details'}
                {step === 5 && 'Step 5: Review & Request'}
              </span>
            </div>
            <div className="text-[#8A5A2B] font-medium">Step {step} of 5</div>
          </div>
        )}

        {/* Modal Body Content */}
        <div className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {isSubmitted ? (
              /* Success State Confirmation */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6"
              >
                <div className="w-16 h-16 bg-[#E8F5EE] border border-[#BDE3CC] text-[#2F6B4F] rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <h3 className="font-serif-luxury text-3xl font-normal text-[#241A16] mb-2">
                  Request Received!
                </h3>
                <div className="text-xs uppercase tracking-widest text-[#8A5A2B] font-semibold mb-4">
                  थे ग्लैम होम सैलून · LUCKNOW
                </div>

                <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6D4CB] max-w-lg mx-auto text-left text-xs text-[#4A3831] space-y-2 mb-6 shadow-sm">
                  <div className="flex justify-between border-b border-[#FAF7F2] pb-1.5">
                    <span className="text-[#735A4F]">Selected Service:</span>
                    <strong className="text-[#241A16]">{formData.service}</strong>
                  </div>
                  <div className="flex justify-between border-b border-[#FAF7F2] pb-1.5">
                    <span className="text-[#735A4F]">Preferred Slot:</span>
                    <span className="text-[#241A16]">{formData.date || 'Next Available'} at {formData.time}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#FAF7F2] pb-1.5">
                    <span className="text-[#735A4F]">Address:</span>
                    <span className="text-[#241A16] text-right">{formData.address || formData.area}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#735A4F]">Client Phone:</span>
                    <span className="text-[#241A16]">{formData.phone || 'Provided upon call'}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#635147] font-light max-w-md mx-auto mb-8 leading-relaxed">
                  Thank you! Your request has been received. Our team will contact you shortly to confirm technician availability and scheduling.
                </p>

                {/* Instant WhatsApp Sync Button */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={constructWhatsAppMessage()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#1F5438] hover:bg-[#163E29] text-[#FAF7F2] text-xs font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 shadow"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp for Instant Response</span>
                  </a>

                  <button
                    onClick={onClose}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#241A16] text-[#FAF7F2] text-xs font-semibold tracking-widest uppercase hover:bg-[#382A24] transition-all cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            ) : (
              <div>
                {/* STEP 1: SERVICE SELECTION */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="font-serif-luxury text-2xl font-light text-[#241A16]">
                      Choose Your Beauty Service
                    </h3>
                    <p className="text-xs text-[#635147]">
                      Select the primary treatment you would like our technician to bring to your home.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[360px] overflow-y-auto pr-1">
                      {serviceOptions.map((opt) => (
                        <button
                          key={opt.name}
                          type="button"
                          onClick={() => setFormData({ ...formData, service: opt.name, serviceCategory: opt.cat })}
                          className={`p-4 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                            formData.service === opt.name
                              ? 'bg-[#241A16] text-[#FAF7F2] border-[#241A16] shadow-md'
                              : 'bg-[#FFFFFF] text-[#241A16] border-[#E6D4CB] hover:border-[#C89D74]'
                          }`}
                        >
                          <div className="font-serif-luxury text-base font-semibold">
                            {opt.name}
                          </div>
                          <div
                            className={`text-xs mt-2 font-medium ${
                              formData.service === opt.name ? 'text-[#C89D74]' : 'text-[#8A5A2B]'
                            }`}
                          >
                            {opt.price}
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: DATE SELECTION */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="font-serif-luxury text-2xl font-light text-[#241A16]">
                      Select Your Preferred Date
                    </h3>
                    <p className="text-xs text-[#635147]">
                      Choose when you want the beauty appointment at your home in Lucknow.
                    </p>

                    <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E6D4CB] space-y-4">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3831]">
                        Appointment Date
                      </label>
                      <input
                        type="date"
                        min={todayStr}
                        value={formData.date || todayStr}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full p-4 rounded-xl bg-[#FAF7F2] border border-[#D9C8BE] text-sm text-[#241A16] focus:outline-none focus:border-[#C89D74]"
                      />

                      <div className="p-3.5 rounded-xl bg-[#EFE4D6]/60 border border-[#D9C8BE] text-xs text-[#5C453B] flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#8A5A2B] shrink-0" />
                        <span>Weekend and bridal dates fill quickly; requesting 24–48h prior is recommended.</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: TIME SLOT SELECTION */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="font-serif-luxury text-2xl font-light text-[#241A16]">
                      Choose Preferred Time Slot
                    </h3>
                    <p className="text-xs text-[#635147]">
                      We operate from 9:00 AM to 11:00 PM daily. Pick the window that fits your schedule.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setFormData({ ...formData, time: slot })}
                          className={`p-4 rounded-xl text-left border text-xs sm:text-sm font-medium transition-all cursor-pointer flex items-center justify-between ${
                            formData.time === slot
                              ? 'bg-[#241A16] text-[#FAF7F2] border-[#241A16] shadow-md'
                              : 'bg-[#FFFFFF] text-[#4A3831] border-[#E6D4CB] hover:border-[#C89D74]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <Clock className={`w-4 h-4 ${formData.time === slot ? 'text-[#C89D74]' : 'text-[#8A5A2B]'}`} />
                            <span>{slot}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* STEP 4: ADDRESS & CONTACT DETAILS */}
                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="font-serif-luxury text-2xl font-light text-[#241A16]">
                      Where Should We Come?
                    </h3>
                    <p className="text-xs text-[#635147]">
                      Please provide your address in Lucknow so our mobile technician can navigate smoothly.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3831] mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Your Name"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full p-3 rounded-xl bg-[#FFFFFF] border border-[#D9C8BE] text-xs text-[#241A16] focus:outline-none focus:border-[#C89D74]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3831] mb-1">
                          Phone Number (WhatsApp) *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full p-3 rounded-xl bg-[#FFFFFF] border border-[#D9C8BE] text-xs text-[#241A16] focus:outline-none focus:border-[#C89D74]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3831] mb-1">
                          Complete Home Address / Apartment / Flat No *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="House/Flat No, Tower/Street Name..."
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          className="w-full p-3 rounded-xl bg-[#FFFFFF] border border-[#D9C8BE] text-xs text-[#241A16] focus:outline-none focus:border-[#C89D74]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3831] mb-1">
                          Nearby Landmark
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Near Azad Chowk / Main Market"
                          value={formData.landmark}
                          onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                          className="w-full p-3 rounded-xl bg-[#FFFFFF] border border-[#D9C8BE] text-xs text-[#241A16] focus:outline-none focus:border-[#C89D74]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3831] mb-1">
                          Area / Locality in Lucknow
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Gomti Nagar, Indira Nagar, Hazratganj"
                          value={formData.area}
                          onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                          className="w-full p-3 rounded-xl bg-[#FFFFFF] border border-[#D9C8BE] text-xs text-[#241A16] focus:outline-none focus:border-[#C89D74]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3831] mb-1">
                          Additional Notes / Specific Design Request
                        </label>
                        <textarea
                          rows={2}
                          placeholder="Any preferred nail shape, lash style, or specific request..."
                          value={formData.notes}
                          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                          className="w-full p-3 rounded-xl bg-[#FFFFFF] border border-[#D9C8BE] text-xs text-[#241A16] focus:outline-none focus:border-[#C89D74]"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 5: REVIEW & CONFIRM REQUEST */}
                {step === 5 && (
                  <motion.div
                    key="step5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="font-serif-luxury text-2xl font-light text-[#241A16]">
                      Review Your Home Booking Request
                    </h3>
                    <p className="text-xs text-[#635147]">
                      Your home-service request is ready. Please review the details below.
                    </p>

                    <div className="bg-[#FFFFFF] rounded-2xl p-6 border border-[#E6D4CB] space-y-3 text-xs">
                      <div className="flex justify-between border-b border-[#FAF7F2] pb-2">
                        <span className="text-[#735A4F] uppercase tracking-wider">Service:</span>
                        <strong className="text-sm font-serif-luxury text-[#241A16]">{formData.service}</strong>
                      </div>
                      <div className="flex justify-between border-b border-[#FAF7F2] pb-2">
                        <span className="text-[#735A4F] uppercase tracking-wider">Preferred Date:</span>
                        <span className="font-medium text-[#241A16]">{formData.date || 'Flexible / As soon as possible'}</span>
                      </div>
                      <div className="flex justify-between border-b border-[#FAF7F2] pb-2">
                        <span className="text-[#735A4F] uppercase tracking-wider">Time Slot:</span>
                        <span className="font-medium text-[#241A16]">{formData.time}</span>
                      </div>
                      <div className="flex justify-between border-b border-[#FAF7F2] pb-2">
                        <span className="text-[#735A4F] uppercase tracking-wider">Client:</span>
                        <span className="font-medium text-[#241A16]">{formData.fullName || 'Valued Guest'} ({formData.phone || 'Phone upon call'})</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#735A4F] uppercase tracking-wider">Destination:</span>
                        <span className="font-medium text-[#241A16] text-right">
                          {formData.address || 'Address provided'}
                          {formData.landmark && ` (Near ${formData.landmark})`}, {formData.area || 'Lucknow'}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#D9C8BE] text-[11px] text-[#5C453B] leading-relaxed">
                      <strong>* Request Confirmation Notice:</strong> Submitting this request sends your preference to our scheduling desk. Our team will verify technician availability in your Lucknow area and reach out via phone/WhatsApp to confirm.
                    </div>
                  </motion.div>
                )}

                {/* Bottom Navigation Buttons */}
                <div className="mt-8 pt-4 border-t border-[#E6D4CB] flex items-center justify-between">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="px-5 py-2.5 rounded-full border border-[#D9C8BE] text-xs font-semibold uppercase tracking-wider text-[#4A3831] hover:bg-[#EFE4D6] transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>
                  ) : (
                    <div></div>
                  )}

                  {step < 5 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-7 py-3 rounded-full bg-[#241A16] hover:bg-[#382A24] text-[#FAF7F2] text-xs font-semibold uppercase tracking-widest transition-all flex items-center gap-2 shadow-sm cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C89D74]" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="px-8 py-3.5 rounded-full bg-[#C89D74] hover:bg-[#B88E3E] text-[#241A16] text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2 shadow-lg shadow-[#C89D74]/20 cursor-pointer"
                    >
                      <span>REQUEST BOOKING</span>
                      <Sparkles className="w-4 h-4 text-[#241A16]" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
