import React from 'react';
import { X, ShieldCheck, FileText, CalendarCheck, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

export type PolicyType = 'privacy' | 'terms' | 'booking' | null;

interface LegalModalProps {
  policyType: PolicyType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ policyType, onClose }) => {
  if (!policyType) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#241A16]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-3xl bg-[#FAF7F2] rounded-3xl shadow-2xl border border-[#E6D4CB] overflow-hidden text-[#241A16] my-8 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="bg-[#241A16] text-[#FAF7F2] px-6 sm:px-8 py-5 flex items-center justify-between border-b border-[#382A24] shrink-0">
          <div className="flex items-center gap-2.5">
            {policyType === 'privacy' && <ShieldCheck className="w-5 h-5 text-[#C89D74]" />}
            {policyType === 'terms' && <FileText className="w-5 h-5 text-[#C89D74]" />}
            {policyType === 'booking' && <CalendarCheck className="w-5 h-5 text-[#C89D74]" />}
            <h2 className="font-serif-luxury text-2xl font-normal text-[#FAF7F2]">
              {policyType === 'privacy' && 'Privacy Policy'}
              {policyType === 'terms' && 'Terms & Conditions'}
              {policyType === 'booking' && 'Booking & Cancellation Policy'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#FAF7F2]/10 text-[#FAF7F2] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Scroll */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs sm:text-sm text-[#4A3831] leading-relaxed font-light">
          {policyType === 'privacy' && (
            <>
              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#241A16] mb-2">1. Overview</h3>
                <p>
                  This Privacy Policy explains how <strong>The Glam Home Salon</strong> (थे ग्लैम होम सैलून) collects, uses, and safeguards information when you request home beauty and salon services in Lucknow through our website or direct communication channels.
                </p>
              </div>

              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#241A16] mb-2">2. Information We Collect</h3>
                <p className="mb-2">To provide in-home beauty services safely and punctually, we collect:</p>
                <ul className="list-disc pl-5 space-y-1 text-[#635147]">
                  <li><strong>Personal Contact Information:</strong> Name, mobile phone number, and WhatsApp contact details.</li>
                  <li><strong>Location Information:</strong> Full home address, apartment/flat number, landmarks, and locality in Lucknow.</li>
                  <li><strong>Service Preferences:</strong> Selected treatments (e.g. nail extensions, lashes, manicures), preferred appointment date and time windows.</li>
                  <li><strong>Client Communications:</strong> Any specific notes, design inspirations, or inquiries submitted via web forms or WhatsApp.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#241A16] mb-2">3. How We Use Your Data</h3>
                <p>
                  Your information is utilized solely to coordinate technician dispatch, confirm appointments, communicate arrival times, provide service consultations, and respond to your beauty inquiries. We do not sell or monetize personal data to third parties.
                </p>
              </div>

              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#241A16] mb-2">4. Third-Party Services & Maps</h3>
                <p>
                  We may utilize mapping services (such as Google Maps) to navigate to your Lucknow location and WhatsApp Messenger to facilitate convenient booking communication.
                </p>
              </div>

              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#241A16] mb-2">5. Data Security & Contact</h3>
                <p>
                  We take reasonable operational precautions to protect submitted information. For questions regarding your personal details or appointment records, contact us at <strong>{BUSINESS_INFO.phone}</strong> or visit our registered address near Shaheed Chandrashekhar Azad Chowk, Viram Khand, Gomti Nagar, Lucknow 226010.
                </p>
              </div>
            </>
          )}

          {policyType === 'terms' && (
            <>
              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#241A16] mb-2">1. Scope of Service</h3>
                <p>
                  <strong>The Glam Home Salon</strong> provides on-demand mobile beauty and nail services delivered to private residences, hotels, or agreed indoor premises in Lucknow, Uttar Pradesh.
                </p>
              </div>

              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#241A16] mb-2">2. Service Requests & Confirmation</h3>
                <p>
                  Submitting an online booking form or message constitutes an initial service request. An appointment is only confirmed once our scheduling desk contacts you directly via phone or WhatsApp to verify technician availability and scheduling.
                </p>
              </div>

              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#241A16] mb-2">3. Pricing & Payment</h3>
                <p>
                  Confirmed base pricing (e.g. Nail Extensions from ₹1,499) is subject to specific customization, add-on artwork (such as 3D charms, Cat-Eye magnetics, extra length), and service location. All final pricing quotes must be mutually confirmed prior to technician dispatch.
                </p>
              </div>

              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#241A16] mb-2">4. Client Responsibilities & Home Access</h3>
                <p>
                  Clients agree to provide safe, clean indoor space (e.g. table, chair, and standard electrical outlet for UV lamps) and ensure the technician has authorized entry into the apartment or residential society at the agreed time.
                </p>
              </div>

              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#241A16] mb-2">5. Liability & Allergies</h3>
                <p>
                  Clients should inform the beauty professional of any known skin sensitivities, acrylic/gel allergies, or open wounds prior to the service.
                </p>
              </div>
            </>
          )}

          {policyType === 'booking' && (
            <>
              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#241A16] mb-2">1. Booking Request Process</h3>
                <p>
                  All home appointments require advance scheduling. We recommend requesting slots at least 24 hours in advance, especially for weekend times and specialized bridal appointments.
                </p>
              </div>

              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#241A16] mb-2">2. Rescheduling & Cancellations</h3>
                <p>
                  We understand schedules change. If you need to reschedule or cancel your home beauty appointment, please notify us via WhatsApp or phone (<strong>{BUSINESS_INFO.phone}</strong>) as early as possible so we can reassign the technician's route.
                </p>
              </div>

              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#241A16] mb-2">3. Punctuality & Waiting Policy</h3>
                <p>
                  Our technicians strive to arrive promptly within the scheduled appointment window. We kindly request clients to be available at the specified address. If a technician is delayed due to severe Lucknow traffic or weather, our dispatch team will keep you updated.
                </p>
              </div>

              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#241A16] mb-2">4. Bridal & Group Appointments</h3>
                <p>
                  Custom bridal suites and group pampering sessions may require a pre-service consultation to verify design styles, bridesmaid headcount, and technician allocation.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#FAF7F2] p-4 sm:p-6 border-t border-[#E6D4CB] flex items-center justify-between shrink-0">
          <span className="text-[11px] text-[#735A4F]">© 2026 The Glam Home Salon · Lucknow</span>
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-full bg-[#241A16] text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider hover:bg-[#382A24] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
