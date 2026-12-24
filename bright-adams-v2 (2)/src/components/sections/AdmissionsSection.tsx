import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { CLASS_INTEREST_OPTIONS, SCHOOL_IMAGES } from '../../data/schoolData';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { VerificationBadge } from '../ui/VerificationBadge';

interface AdmissionsSectionProps {
  showReviewNotes: boolean;
}

interface FormState {
  parentName: string;
  phone: string;
  email: string;
  classOfInterest: string;
  message: string;
}

interface FormErrors {
  parentName?: string;
  phone?: string;
  email?: string;
  classOfInterest?: string;
  message?: string;
}

const INITIAL_STATE: FormState = {
  parentName: '',
  phone: '',
  email: '',
  classOfInterest: '',
  message: '',
};

export const AdmissionsSection: React.FC<AdmissionsSectionProps> = ({ showReviewNotes }) => {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormState | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (!form.parentName.trim() || form.parentName.trim().length < 2) {
      next.parentName = 'Please enter the parent or guardian’s full name.';
    }

    const cleanedPhone = form.phone.replace(/[\s()-]/g, '');
    if (!cleanedPhone || !/^\+?\d{9,15}$/.test(cleanedPhone)) {
      next.phone = 'Please provide a valid telephone number (e.g. +256 7XX XXX XXX).';
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'If provided, please enter a valid email address.';
    }

    if (!form.classOfInterest) {
      next.classOfInterest = 'Please select an option for class of interest.';
    }

    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a brief enquiry message (at least 10 characters).';
    }

    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmittedRecord({ ...form });
      setForm(INITIAL_STATE);
    }
  };

  return (
    <section
      id="admissions"
      className="border-t border-[#101D30]/12 bg-[#EAE8E1] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Admissions Enquiry"
              title="Your child’s next chapter begins here."
              subtitle="A welcoming, accessible enquiry experience designed for prospective parents and guardians in Mpererwe and greater Kampala."
            />

            <div className="mt-6 space-y-4">
              <VerificationBadge
                status="editable-placeholder"
                show={showReviewNotes}
                customLabel="Interactive Demonstration Form · Not Connected to Live School Backend"
              />

              <div className="border-l-2 border-[#B79A62] bg-[#F7F5EF] p-5 text-sm leading-relaxed text-[#20252B]">
                <strong className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#101D30]">
                  Demonstration Notice
                </strong>
                <p className="mt-1.5 text-[#535A63]">
                  This enquiry form demonstrates client-side validation and parent-facing workflow
                  for management evaluation. No data is transmitted externally until an official
                  school email or admissions system is connected.
                </p>
              </div>

              <div className="border border-dashed border-[#101D30]/25 p-5 text-xs leading-relaxed text-[#535A63]">
                <strong className="block uppercase tracking-[0.14em] text-[#101D30]">
                  Pending School Input:
                </strong>
                Official admissions calendar, entry assessment guidelines, fee structures, and
                available class streams will be published here once approved by school leadership.
              </div>

              <figure className="overflow-hidden border border-[#101D30]/12 bg-white">
                <img
                  src={SCHOOL_IMAGES.hero3}
                  alt="Bright Adams Junior School admissions information for prospective families."
                  loading="lazy"
                  decoding="async"
                  className="mx-auto max-h-[34rem] w-full object-contain"
                />
              </figure>
            </div>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#101D30]/12 bg-[#F7F5EF] p-6 sm:p-10">
              {submittedRecord ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-5 py-6"
                >
                  <div className="inline-flex items-center gap-2.5 text-[#101D30]">
                    <CheckCircle2 className="h-6 w-6 text-[#7F683B]" />
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7F683B]">
                      Demonstration Enquiry Recorded Locally
                    </span>
                  </div>

                  <h3 className="font-editorial text-3xl text-[#101D30]">
                    Thank you, {submittedRecord.parentName}.
                  </h3>

                  <p className="text-sm leading-relaxed text-[#535A63]">
                    Your enquiry preview for{' '}
                    <span className="font-medium text-[#101D30]">
                      {submittedRecord.classOfInterest}
                    </span>{' '}
                    passed validation. Because this is a demonstration preview prior to official
                    deployment, this message has not been dispatched to Bright Adams Junior School.
                  </p>

                  <div className="border border-[#101D30]/10 bg-[#EAE8E1]/60 p-4 text-xs text-[#20252B]">
                    <div>
                      <strong>Telephone:</strong> {submittedRecord.phone}
                    </div>
                    {submittedRecord.email && (
                      <div className="mt-1">
                        <strong>Email:</strong> {submittedRecord.email}
                      </div>
                    )}
                  </div>

                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setSubmittedRecord(null)}
                  >
                    Submit Another Demonstration Enquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="parentName"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#101D30]"
                      >
                        Parent or Guardian Name <span className="text-[#7F683B]">*</span>
                      </label>
                      <input
                        id="parentName"
                        type="text"
                        value={form.parentName}
                        onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                        aria-invalid={Boolean(errors.parentName)}
                        aria-describedby={errors.parentName ? 'err-parentName' : undefined}
                        placeholder="e.g. Sarah Namukasa"
                        className="mt-2 w-full border border-[#101D30]/20 bg-white px-4 py-3 text-sm text-[#20252B] transition-colors focus:border-[#101D30] focus:outline-none"
                      />
                      {errors.parentName && (
                        <p
                          id="err-parentName"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8A2C2C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.parentName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#101D30]"
                      >
                        Phone Number <span className="text-[#7F683B]">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'err-phone' : undefined}
                        placeholder="+256 7XX XXX XXX"
                        className="mt-2 w-full border border-[#101D30]/20 bg-white px-4 py-3 text-sm text-[#20252B] transition-colors focus:border-[#101D30] focus:outline-none"
                      />
                      {errors.phone && (
                        <p
                          id="err-phone"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8A2C2C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#101D30]"
                      >
                        Email Address <span className="font-normal text-[#535A63]">(Optional)</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        placeholder="parent@example.com"
                        className="mt-2 w-full border border-[#101D30]/20 bg-white px-4 py-3 text-sm text-[#20252B] transition-colors focus:border-[#101D30] focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="err-email"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8A2C2C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="classOfInterest"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#101D30]"
                      >
                        Class of Interest <span className="text-[#7F683B]">*</span>
                      </label>
                      <select
                        id="classOfInterest"
                        value={form.classOfInterest}
                        onChange={(e) => setForm({ ...form, classOfInterest: e.target.value })}
                        aria-invalid={Boolean(errors.classOfInterest)}
                        aria-describedby={errors.classOfInterest ? 'err-class' : undefined}
                        className="mt-2 w-full border border-[#101D30]/20 bg-white px-4 py-3 text-sm text-[#20252B] transition-colors focus:border-[#101D30] focus:outline-none"
                      >
                        <option value="">Select class level (placeholder)...</option>
                        {CLASS_INTEREST_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.classOfInterest && (
                        <p
                          id="err-class"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8A2C2C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.classOfInterest}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#101D30]"
                    >
                      Enquiry Message <span className="text-[#7F683B]">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'err-message' : undefined}
                      placeholder="Share your questions regarding admissions, term dates, or visiting the school..."
                      className="mt-2 w-full border border-[#101D30]/20 bg-white px-4 py-3 text-sm text-[#20252B] transition-colors focus:border-[#101D30] focus:outline-none"
                    />
                    {errors.message && (
                      <p
                        id="err-message"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8A2C2C]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <Button type="submit" variant="primary">
                      Preview Enquiry Submission
                    </Button>
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[#535A63]">
                      Demonstration Form · Local Validation Only
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
