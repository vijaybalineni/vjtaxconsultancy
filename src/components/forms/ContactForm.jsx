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
 * Fully validated client enquiry form with Web3Forms submission
 * and instant WhatsApp forwarding with pre-filled inputs.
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
      const serviceTitle =
        SERVICES_DATA.find((service) => service.slug === formData.service)?.title || formData.service;
      const formDataToSubmit = new FormData();
      formDataToSubmit.append('access_key', '6cff6530-c3d4-4100-8d7f-7bd731b78f80');
      formDataToSubmit.append('subject', `Consultation Request: ${serviceTitle}`);
      formDataToSubmit.append('from_name', 'VJ Tax Consultancy | Website Enquiry');
      formDataToSubmit.append('Client Name', formData.fullName.trim());
      formDataToSubmit.append('Contact Number', formData.phone.trim());
      formDataToSubmit.append('Email Address', formData.email.trim() || 'Not provided');
      formDataToSubmit.append('Service Required', serviceTitle);
      formDataToSubmit.append('Consultation Details', formData.message.trim());
      if (formData.email.trim()) {
        formDataToSubmit.append('replyto', formData.email.trim());
      }
      formDataToSubmit.append('botcheck', '');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formDataToSubmit,
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Web3Forms submission failed');
      }

      setStatus('success');
      setFormData(INITIAL_FORM_STATE);
    } catch {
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
    </form>
  );
}

export default ContactForm;
