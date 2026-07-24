import React, { useState } from 'react';
import api from '../services/api.js';
import Toast from '../components/Common/Toast.jsx';
import Spinner from '../components/Common/Spinner.jsx';
import {
  Users,
  Target,
  BarChart3,
  TrendingUp,
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  ShieldCheck
} from 'lucide-react';

export const LandingPage = () => {
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '',
    message: '',
  });

  // Validation States
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Toast States
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Email regex
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Validation Logic
  const validateField = (name, value) => {
    let error = '';
    if (name === 'name') {
      if (!value) error = 'Name is required.';
      else if (value.trim().length < 3) error = 'Name must be at least 3 characters.';
    }
    if (name === 'email') {
      if (!value) error = 'Email is required.';
      else if (!EMAIL_REGEX.test(value.trim())) error = 'Please enter a valid email address.';
    }
    if (name === 'budget') {
      if (!value) error = 'Please select a budget range.';
    }
    if (name === 'message') {
      if (!value) error = 'Message is required.';
      else if (value.trim().length < 10) error = 'Message must be at least 10 characters.';
    }
    return error;
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // If touched, validate in real time
    if (touched[name]) {
      const fieldError = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }
  };

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Trigger touched for all fields
    const newTouched = { name: true, email: true, budget: true, message: true };
    setTouched(newTouched);

    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      showToast('Please fix the errors in the form.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await api.post('/leads', formData);
      if (response.data.success) {
        showToast('Lead submitted successfully! Our team will contact you soon.', 'success');
        // Reset Form
        setFormData({ name: '', email: '', budget: '', message: '' });
        setErrors({});
        setTouched({});
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      const serverMessage = error.response?.data?.message || 'Failed to submit lead. Please try again.';
      showToast(serverMessage, 'error');

      // If backend returned specific validation errors, show them
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 bg-slate-950 text-slate-100 font-sans">
      {/* Toast Notification */}
      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-28 md:pt-28 md:pb-36">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[120px]"></div>
        <div className="absolute top-10 right-10 -z-10 h-72 w-72 rounded-full bg-teal-500/5 blur-[90px]"></div>

        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center space-x-2 rounded-full border border-emerald-500/20 bg-emerald-950/20 px-3.5 py-1.5 text-xs font-semibold text-emerald-400 tracking-wide mb-6 backdrop-blur-md">
            <ShieldCheck className="h-4 w-4" />
            <span>Premium Campaign Automation Platform</span>
          </div>

          <h1 className="mx-auto max-w-4xl font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl leading-none">
            Supercharge Lead Acquisition &{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 bg-clip-text text-transparent">
              Conversion Rates
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-400 sm:text-lg md:text-xl">
            Streamline customer outreach, capture high-intent budget data, and track sales pipeline stages instantly with LeadDesk Mini.
          </p>

          <div className="mt-10 flex flex-col justify-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
            <a
              href="#lead-form"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-slate-950 transition-all duration-200"
            >
              Get Started Now
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-xl border border-slate-800 bg-slate-900/40 px-6 py-3.5 text-sm font-semibold text-white hover:bg-slate-900 transition-all duration-200"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 border-t border-slate-900 bg-slate-950/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Why LeadDesk Mini?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              An elite, unified workflow designed to organize and scale contact procedures with high efficiency.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Feature 1 */}
            <div className="glass glass-hover rounded-2xl p-6 transition-all duration-300">
              <div className="inline-flex items-center justify-center rounded-xl bg-emerald-500/10 p-3 text-emerald-400 mb-5">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 font-heading">Lead Generation</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Capture high-quality prospective clients with dynamic budget segmentation and detailed inquiries.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass glass-hover rounded-2xl p-6 transition-all duration-300">
              <div className="inline-flex items-center justify-center rounded-xl bg-emerald-500/10 p-3 text-emerald-400 mb-5">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 font-heading">Budget Segments</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Filter prospects automatically by value ranges to prioritize high-budget enterprise operations.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass glass-hover rounded-2xl p-6 transition-all duration-300">
              <div className="inline-flex items-center justify-center rounded-xl bg-emerald-500/10 p-3 text-emerald-400 mb-5">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 font-heading">Status Tracking</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Monitor status flows continuously (New → Contacted → Closed) in a secure, real-time dashboard.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="glass glass-hover rounded-2xl p-6 transition-all duration-300">
              <div className="inline-flex items-center justify-center rounded-xl bg-emerald-500/10 p-3 text-emerald-400 mb-5">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 font-heading">Scalable Storage</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Integrated directly with cloud database instances for maximum reliability and structural flexibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Form & Contact Grid Section */}
      <section className="py-20 border-t border-slate-900 relative">
        <div className="absolute bottom-1/4 right-1/4 -z-10 h-72 w-72 rounded-full bg-teal-500/5 blur-[100px]"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact & Support info - Left column */}
            <div id="contact" className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Get In Touch</span>
                <h2 className="font-heading text-3xl font-bold tracking-tight text-white mt-2">
                  Ready to Start? Let's Connect
                </h2>
                <p className="text-slate-400 mt-4 leading-relaxed">
                  Have questions about our CRM integrations or enterprise services? Send us a message, or use our direct details below.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 rounded-lg bg-slate-900/80 border border-slate-800 p-3 text-emerald-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Email Address</h4>
                    <p className="text-sm text-slate-400 mt-1">support@leaddeskmini.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 rounded-lg bg-slate-900/80 border border-slate-800 p-3 text-emerald-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Call Support</h4>
                    <p className="text-sm text-slate-400 mt-1">+1 (555) 019-2834</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 rounded-lg bg-slate-900/80 border border-slate-800 p-3 text-emerald-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Headquarters</h4>
                    <p className="text-sm text-slate-400 mt-1">100 Silicon Highway, Suite 400, San Francisco, CA</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Lead Form - Right column */}
            <div id="lead-form" className="lg:col-span-7">
              <div className="glass rounded-3xl p-8 border border-slate-900 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-6 -mr-6 h-24 w-24 rounded-full bg-emerald-500/10 blur-xl"></div>
                
                <h3 className="font-heading text-2xl font-bold text-white mb-6 flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5 text-emerald-400" />
                  <span>Submit a Lead Request</span>
                </h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Input */}
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="John Doe"
                      disabled={isSubmitting}
                      className={`w-full rounded-xl border bg-slate-900/40 px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-1 transition-all duration-200 ${
                        touched.name && errors.name
                          ? 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/30'
                          : touched.name && !errors.name
                          ? 'border-emerald-500/50 focus:border-emerald-500 focus:ring-emerald-500/30'
                          : 'border-slate-800 focus:border-slate-700 focus:ring-slate-700/30'
                      }`}
                    />
                    {touched.name && errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400 font-medium">{errors.name}</p>
                    )}
                  </div>

                  {/* Email Input */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="john@example.com"
                      disabled={isSubmitting}
                      className={`w-full rounded-xl border bg-slate-900/40 px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-1 transition-all duration-200 ${
                        touched.email && errors.email
                          ? 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/30'
                          : touched.email && !errors.email
                          ? 'border-emerald-500/50 focus:border-emerald-500 focus:ring-emerald-500/30'
                          : 'border-slate-800 focus:border-slate-700 focus:ring-slate-700/30'
                      }`}
                    />
                    {touched.email && errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400 font-medium">{errors.email}</p>
                    )}
                  </div>

                  {/* Budget Dropdown */}
                  <div>
                    <label htmlFor="budget" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={isSubmitting}
                      className={`w-full rounded-xl border bg-slate-900/40 px-4 py-3.5 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:ring-1 transition-all duration-200 ${
                        touched.budget && errors.budget
                          ? 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/30'
                          : touched.budget && !errors.budget
                          ? 'border-emerald-500/50 focus:border-emerald-500 focus:ring-emerald-500/30'
                          : 'border-slate-800 focus:border-slate-700 focus:ring-slate-700/30'
                      }`}
                    >
                      <option value="" disabled className="bg-slate-950">Select range</option>
                      <option value="Below 50k" className="bg-slate-950 text-slate-200">Below 50k</option>
                      <option value="50k–100k" className="bg-slate-950 text-slate-200">50k–100k</option>
                      <option value="Above 100k" className="bg-slate-950 text-slate-200">Above 100k</option>
                    </select>
                    {touched.budget && errors.budget && (
                      <p className="mt-1.5 text-xs text-rose-400 font-medium">{errors.budget}</p>
                    )}
                  </div>

                  {/* Message Messagearea */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Briefly describe your requirements..."
                      disabled={isSubmitting}
                      className={`w-full rounded-xl border bg-slate-900/40 px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-1 transition-all duration-200 resize-none ${
                        touched.message && errors.message
                          ? 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/30'
                          : touched.message && !errors.message
                          ? 'border-emerald-500/50 focus:border-emerald-500 focus:ring-emerald-500/30'
                          : 'border-slate-800 focus:border-slate-700 focus:ring-slate-700/30'
                      }`}
                    ></textarea>
                    {touched.message && errors.message && (
                      <p className="mt-1.5 text-xs text-rose-400 font-medium">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center space-x-2 rounded-xl bg-emerald-500 py-3.5 text-sm font-semibold text-slate-950 shadow-md shadow-emerald-500/10 hover:bg-emerald-400 disabled:opacity-50 transition-all duration-250 cursor-pointer disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Spinner size="sm" className="mr-2" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4.5 w-4.5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
