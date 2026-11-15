import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Send, MessageSquare } from 'lucide-react';
import { SERVICES_DATA } from '@/data/services';
import { COMPANY_INFO } from '@/data/company';
import { Input } from './Input';
import { Select } from './Select';
import { Textarea } from './Textarea';
import { Button } from '@/components/buttons/Button';
import { getWhatsAppLink } from '@/utils/helpers';
import './ContactForm.css';

const INITIAL_FORM_STATE = {
  fullName: '',
  phone: '',
  email: '',
  service: '',
  message: '',
};

/**
 * ContactForm Component
 * Fully validated client enquiry form with simulated submission,
 * instant WhatsApp forwarding with pre-filled inputs, and clear integration guidance.
 */
export function ContactForm({ className = '', initialServiceSlug = '' }) {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'

  // Pre-select service from URL param or props
  useEffect(() => {
    const serviceParam = initialServiceSlug || searchParams.get('service');
    if (serviceParam) {
      const match = SERVICES_DATA.find((s) => s.slug === serviceParam || s.id === serviceParam);
      if (match) {
        setFormData((prev) => ({ ...prev, service: match.slug }));
      }
    }
  }, [searchParams, initialServiceSlug]);

  const serviceOptions = SERVICES_DATA.map((s) => ({
    value: s.slug,
    label: `${s.title} (${s.category})`,
  }));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Please enter at least 3 characters';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Mobile number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/[\s-+]/g, '').slice(-10))) {
      newErrors.phone = 'Please provide a valid 10-digit Indian mobile number';
    }

    if (formData.email.trim() && !/\S+@\S+\.\S+/.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email format';
    }

    if (!formData.service) {
      newErrors.service = 'Please select a service';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide a brief query or requirements';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');

    try {
      // Simulate frontend submission (requires backend endpoint or EmailJS/Formspree in production)
      await new Promise((resolve) => setTimeout(resolve, 750));
      setStatus('success');
      setFormData(INITIAL_FORM_STATE);
    } catch (err) {
      setStatus('error');
    }
  };

  // Generate instant WhatsApp prefilled link with user's inputs
  const handleWhatsAppDirect = (e) => {
    e.preventDefault();
    const serviceTitle =
      SERVICES_DATA.find((s) => s.slug === formData.service)?.title ||
      formData.service ||
      'General Consultation';

    const msg = `*New Consultation Inquiry - VJ Tax Consultancy*
Name: ${formData.fullName.trim() || 'Not specified'}
Phone: ${formData.phone.trim() || 'Not specified'}
Service Needed: ${serviceTitle}
Details: ${formData.message.trim() || 'General inquiry'}`;

    const link = getWhatsAppLink(COMPANY_INFO.contact.whatsapp, msg);
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <form className={`contact-form ${className}`.trim()} onSubmit={handleSubmit} noValidate>
      {status === 'success' && (
        <div className="contact-form__alert contact-form__alert--success" role="alert">
          <CheckCircle2 size={22} className="contact-form__alert-icon" aria-hidden="true" />
          <div>
            <strong>Consultation Request Received!</strong>
            <p className="contact-form__alert-text">
              Thank you for contacting VJ Tax Consultancy. Our advisor will review your query and
              call you shortly during working hours.
            </p>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="contact-form__alert contact-form__alert--error" role="alert">
          <AlertCircle size={22} className="contact-form__alert-icon" aria-hidden="true" />
          <div>
            <strong>Submission Notice</strong>
            <p className="contact-form__alert-text">
              Please contact us directly at {COMPANY_INFO.contact.primaryPhone} or reach out via
              WhatsApp for instant assistance.
            </p>
          </div>
        </div>
      )}

      <div className="contact-form__row">
        <Input
          label="Your Full Name"
          name="fullName"
          placeholder="e.g. Rajesh Sharma"
          value={formData.fullName}
          onChange={handleChange}
          required
          error={errors.fullName}
          disabled={status === 'submitting'}
        />

        <Input
          label="10-Digit Mobile / WhatsApp Number"
          name="phone"
          type="tel"
          placeholder="e.g. 9876543210"
          value={formData.phone}
          onChange={handleChange}
          required
          error={errors.phone}
          disabled={status === 'submitting'}
        />
      </div>

      <div className="contact-form__row">
        <Select
          label="Service Required"
          name="service"
          options={serviceOptions}
          placeholder="-- Select a Practice Area --"
          value={formData.service}
          onChange={handleChange}
          required
          error={errors.service}
          disabled={status === 'submitting'}
        />

        <Input
          label="Email Address (Optional)"
          name="email"
          type="email"
          placeholder="e.g. name@example.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          disabled={status === 'submitting'}
        />
      </div>

      <Textarea
        label="Consultation Query & Requirements"
        name="message"
        rows={4}
        placeholder="Briefly describe your requirements (e.g. ITR-2 filing with capital gains, Private Limited company registration in Andhra Pradesh, or MSME loan assistance)..."
        value={formData.message}
        onChange={handleChange}
        required
        error={errors.message}
        disabled={status === 'submitting'}
      />

      <div className="contact-form__actions-group">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={status === 'submitting'}
          icon={<Send size={16} />}
          iconPosition="right"
        >
          Submit Consultation Request
        </Button>

        <Button
          type="button"
          onClick={handleWhatsAppDirect}
          variant="whatsapp"
          size="lg"
          fullWidth
          icon={<MessageSquare size={16} />}
          iconPosition="left"
        >
          Send via WhatsApp
        </Button>
      </div>

      <p className="contact-form__disclaimer">
        Your information is kept strictly confidential under professional privacy standards.
      </p>

      <div className="contact-form__note">
        <strong>Backend Integration Note:</strong> This frontend form features complete client-side
        validation and pre-packaged WhatsApp dispatch. To connect to an automated email/CRM API,
        hook your preferred endpoint in <code>ContactForm.jsx:handleSubmit</code>.
      </div>
    </form>
  );
}

export default ContactForm;
