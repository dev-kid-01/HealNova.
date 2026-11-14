import React, { useState } from "react";
import toast from "react-hot-toast";
import {
  IoPulseOutline,
  IoArrowForward,
  IoCalendarOutline,
  IoCallOutline,
  IoChatbubblesOutline,
  IoCheckmarkCircle,
  IoChevronDown,
  IoChevronUp,
  IoCloseOutline,
  IoDocumentTextOutline,
  IoFitnessOutline,
  IoHeartOutline,
  IoLocationOutline,
  IoLockClosedOutline,
  IoMailOutline,
  IoMedkitOutline,
  IoMenuOutline,
  IoPeopleOutline,
  IoShieldCheckmarkOutline,
  IoStar,
  IoTimeOutline,
} from "react-icons/io5";
import { Link } from "react-router-dom";
import HealNovaLogo from "../components/common/HealNovaLogo";
import { useAuth } from "../context/AuthContext";

const LandingPage = () => {
  const { isAuthenticated, user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [contactSubmitting, setContactSubmitting] = useState(false);

  // Features list
  const features = [
    {
      id: "consultation",
      title: "Doctor Consultation",
      description:
        "Connect with board-certified healthcare professionals via high-definition video, audio, or instant chat consultations.",
      icon: IoMedkitOutline,
      tag: "Telehealth 2.0",
      color: "bg-blue-500",
    },
    {
      id: "records",
      title: "Medical Records",
      description:
        "Securely upload, organize, and access complete electronic health records, diagnostic imaging, and history anytime.",
      icon: IoDocumentTextOutline,
      tag: "HIPAA Compliant",
      color: "bg-indigo-500",
    },
    {
      id: "monitoring",
      title: "Health Monitoring",
      description:
        "Track heart rate, blood pressure, glucose, sleep metrics, and BMI with interactive analytics and smart alerts.",
      icon: IoHeartOutline,
      tag: "Real-time Sync",
      color: "bg-rose-500",
    },
    {
      id: "appointments",
      title: "Appointment Management",
      description:
        "Schedule, reschedule, or cancel clinical and virtual appointments with automatic calendar syncing and SMS reminders.",
      icon: IoCalendarOutline,
      tag: "Zero Waiting Time",
      color: "bg-cyan-500",
    },
    {
      id: "prescriptions",
      title: "Digital Prescriptions",
      description:
        "Receive tamper-proof digital prescriptions instantly from verified doctors, ready for local pharmacy pickup or delivery.",
      icon: IoFitnessOutline,
      tag: "Instant Delivery",
      color: "bg-emerald-500",
    },
    {
      id: "security",
      title: "Secure Healthcare",
      description:
        "End-to-end 256-bit encryption safeguards your medical documents and private conversations with strict role-based access.",
      icon: IoShieldCheckmarkOutline,
      tag: "Bank-Grade Privacy",
      color: "bg-violet-500",
    },
  ];

  // How it works steps
  const steps = [
    {
      step: "01",
      title: "Create Your Account",
      desc: "Sign up in under two minutes with encrypted patient or physician registration.",
    },
    {
      step: "02",
      title: "Select Certified Specialist",
      desc: "Browse certified practitioners across 20+ specialized clinical departments.",
    },
    {
      step: "03",
      title: "Book & Consult",
      desc: "Schedule convenient timeslots for in-person visits or private teleconsultation.",
    },
    {
      step: "04",
      title: "Manage Care & Vitals",
      desc: "Access digital prescriptions, lab test analytics, and longitudinal health insights.",
    },
  ];

  // Healthcare Services
  const services = [
    {
      name: "Primary & Family Care",
      desc: "Routine wellness evaluations, chronic condition oversight, and preventive treatment plans.",
      icon: IoPeopleOutline,
    },
    {
      name: "Cardiology & Vascular",
      desc: "Advanced cardiovascular assessments, ECG analysis, and hypertension management.",
      icon: IoPulseOutline,
    },
    {
      name: "Pediatrics & Child Health",
      desc: "Development milestones tracking, immunizations, and child wellness consultations.",
      icon: IoHeartOutline,
    },
    {
      name: "Mental & Behavioral Health",
      desc: "Licensed psychiatric care, therapy sessions, and confidential stress recovery support.",
      icon: IoChatbubblesOutline,
    },
    {
      name: "Diagnostics & Pathology",
      desc: "Certified lab tests with home sample collection and rapid online report delivery.",
      icon: IoMedkitOutline,
    },
    {
      name: "Pharmacy & Medication",
      desc: "Refill synchronization, medicine tracking, and doorstep therapeutic deliveries.",
      icon: IoDocumentTextOutline,
    },
  ];

  // Why choose pillars
  const whyChoosePillars = [
    {
      title: "99.8% Patient Satisfaction",
      desc: "Thousands of patients receive timely, compassionate, and precise medical care daily.",
      metric: "99.8%",
    },
    {
      title: "Board-Certified Doctors",
      desc: "Every physician undergoes stringent KYC, medical council credentialing, and review.",
      metric: "500+",
    },
    {
      title: "Zero Waiting Times",
      desc: "Prompt digital consultations eliminate crowded waiting rooms and long queues.",
      metric: "< 5 Min",
    },
    {
      title: "256-bit Cloud Security",
      desc: "Strict adherence to international healthcare privacy laws and HIPAA encryption.",
      metric: "100%",
    },
  ];

  // FAQs
  const faqs = [
    {
      q: "What makes HealNova different from traditional clinic visits?",
      a: "HealNova unifies doctor consultations, health vitals monitoring, digital prescriptions, and lab tests into a single secure platform. You can access top specialists from home with zero waiting times and all your records synced in one place.",
    },
    {
      q: "Are the doctors on HealNova licensed and verified?",
      a: "Yes. All healthcare providers on HealNova undergo rigorous verification of medical licenses, board certifications, and credentials by our medical advisory board prior to taking consultations.",
    },
    {
      q: "Is my personal and medical data secure on HealNova?",
      a: "Absolutely. We enforce end-to-end 256-bit encryption for all records and communications. Our infrastructure is HIPAA compliant, ensuring only you and your authorized physicians can view your sensitive health information.",
    },
    {
      q: "Can I receive valid prescriptions and lab orders online?",
      a: "Yes. Doctors on HealNova can issue officially recognized digital prescriptions and diagnostic test requests that you can download as certified PDFs or forward to your local pharmacy.",
    },
    {
      q: "How do I get started with an appointment?",
      a: "Simply click 'Get Started' to create a free patient account, choose a doctor based on specialty or availability, and book an immediate virtual consultation or schedule a future appointment.",
    },
  ];

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setContactSubmitting(true);
    setTimeout(() => {
      setContactSubmitting(false);
      toast.success("Thank you! Your message has been received by HealNova Support.");
      setContactForm({ name: "", email: "", subject: "", message: "" });
    }, 600);
  };

  const getDashboardLink = () => {
    if (!user) return "/dashboard/patient";
    if (user.role === "admin") return "/dashboard/admin";
    if (user.role === "doctor") return "/dashboard/doctor";
    return "/dashboard/patient";
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans selection:bg-primary-500 selection:text-white">
      {/* ========================================================= */}
      {/* 3. NAVIGATION BAR (Sticky, Modern, Responsive) */}
      {/* ========================================================= */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left: Brand Logo */}
            <div className="flex items-center">
              <HealNovaLogo size="md" showSubtitle={true} to="/" />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium text-slate-600 dark:text-slate-300">
              <a
                href="#hero"
                className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                Home
              </a>
              <a
                href="#features"
                className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                Features
              </a>
              <a
                href="#about-us"
                className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                About Us
              </a>
              <a
                href="#contact"
                className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                Contact
              </a>
            </nav>

            {/* Right: Auth Action Buttons */}
            <div className="hidden sm:flex items-center space-x-3">
              {isAuthenticated ? (
                <Link
                  to={getDashboardLink()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm text-white bg-primary-600 hover:bg-primary-700 shadow-sm shadow-primary-500/20 transition-all hover:scale-[1.02]"
                >
                  <span>Dashboard ({user?.firstName})</span>
                  <IoArrowForward className="w-4 h-4" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 shadow-sm shadow-primary-500/25 transition-all hover:shadow-md hover:scale-[1.02]"
                  >
                    <span>Get Started</span>
                    <IoArrowForward className="w-4 h-4" />
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex lg:hidden items-center space-x-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? (
                  <IoCloseOutline className="w-6 h-6" />
                ) : (
                  <IoMenuOutline className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white/98 dark:bg-slate-900/98 backdrop-blur-lg px-4 pt-2 pb-6 space-y-3 animate-fade-in shadow-xl">
            <div className="flex flex-col space-y-1 py-2 text-base font-medium text-slate-700 dark:text-slate-200">
              <a
                href="#hero"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Home
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Features
              </a>
              <a
                href="#about-us"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                About Us
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Contact
              </a>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
              {isAuthenticated ? (
                <Link
                  to={getDashboardLink()}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3 rounded-xl font-semibold text-white bg-primary-600 hover:bg-primary-700 shadow-md"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 rounded-xl font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-3 rounded-xl font-semibold text-white bg-primary-600 hover:bg-primary-700 shadow-md"
                  >
                    Get Started Free
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* ========================================================= */}
      {/* 4. LANDING PAGE / HERO SECTION */}
      {/* ========================================================= */}
      <section
        id="hero"
        className="relative overflow-hidden pt-12 pb-24 md:py-24 bg-gradient-to-b from-blue-50/70 via-white to-slate-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950"
      >
        {/* Soft Background Glow Circles */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-400/10 dark:bg-primary-600/10 blur-[130px] rounded-full pointer-events-none"></div>
        <div className="absolute top-10 right-10 w-72 h-72 bg-sky-300/15 dark:bg-sky-500/10 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Headline, Description, CTAs, Trust */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-7">
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100/80 dark:bg-primary-950/60 border border-primary-200 dark:border-primary-800/80 text-primary-700 dark:text-primary-300 text-xs sm:text-sm font-semibold tracking-wide shadow-xs">
                <span className="flex h-2 w-2 rounded-full bg-primary-600 animate-pulse"></span>
                <span>Next-Gen Digital Healthcare Platform</span>
              </div>

              {/* Exact Requested Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                Your Health,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-sky-500 dark:from-primary-400 dark:to-sky-400">
                  Our Priority.
                </span>
              </h1>

              {/* Exact Requested Supporting Description */}
              <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Experience smarter healthcare with HealNova. Connect with healthcare
                professionals, manage medical records, track your health, and
                access essential healthcare services through one secure platform.
              </p>

              {/* Two CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/register"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base font-semibold text-white bg-primary-600 hover:bg-primary-700 shadow-lg shadow-primary-500/30 hover:shadow-primary-600/40 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Get Started</span>
                  <IoArrowForward className="w-5 h-5" />
                </Link>

                <Link
                  to="/login"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Sign In</span>
                </Link>
              </div>

              {/* Trust Indicators / Social Proof */}
              <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-3 gap-4 text-center sm:text-left">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    500+
                  </div>
                  <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Verified Doctors
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    10k+
                  </div>
                  <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Active Patients
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    99.8%
                  </div>
                  <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Care Satisfaction
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: High-End Healthcare Visual Card Mockup */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Dashboard Preview Card */}
                <div className="relative z-10 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-100 dark:border-slate-800">
                  {/* Top Doctor Profile Strip */}
                  <div className="flex items-center justify-between pb-5 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-3.5">
                      <div className="relative">
                        <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-primary-600 to-sky-400 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                          Dr
                        </div>
                        <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white text-base">
                          Dr. Sarah Mitchell
                        </h4>
                        <p className="text-xs text-primary-600 dark:text-primary-400 font-medium">
                          Senior Cardiologist • Available Now
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 px-2.5 py-1 rounded-lg text-xs font-bold">
                      <IoStar className="w-3.5 h-3.5 fill-current" />
                      <span>4.9</span>
                    </div>
                  </div>

                  {/* Real-time Health Vitals Widget */}
                  <div className="mt-5 bg-gradient-to-br from-blue-50 to-indigo-50/50 dark:from-slate-800/60 dark:to-slate-800/30 rounded-2xl p-4 border border-blue-100/60 dark:border-slate-700/60">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Live Vitals Sync
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                        Normal
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white dark:bg-slate-900/90 p-3 rounded-xl border border-slate-100 dark:border-slate-700 shadow-xs">
                        <div className="flex items-center gap-2 text-rose-500 text-xs font-medium">
                          <IoHeartOutline className="w-4 h-4" />
                          <span>Heart Rate</span>
                        </div>
                        <div className="mt-1 flex items-baseline gap-1">
                          <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                            72
                          </span>
                          <span className="text-xs text-slate-400 font-medium">
                            BPM
                          </span>
                        </div>
                      </div>

                      <div className="bg-white dark:bg-slate-900/90 p-3 rounded-xl border border-slate-100 dark:border-slate-700 shadow-xs">
                        <div className="flex items-center gap-2 text-primary-500 text-xs font-medium">
                          <IoPulseOutline className="w-4 h-4" />
                          <span>Blood Pressure</span>
                        </div>
                        <div className="mt-1 flex items-baseline gap-1">
                          <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                            120/80
                          </span>
                          <span className="text-xs text-slate-400 font-medium">
                            mmHg
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* ECG SVG Wave line */}
                    <div className="mt-3 pt-2">
                      <svg
                        className="w-full h-9 stroke-primary-600 dark:stroke-primary-400"
                        fill="none"
                        viewBox="0 0 280 40"
                      >
                        <path
                          d="M0 20 L40 20 L50 20 L55 8 L60 32 L65 14 L70 24 L75 20 L130 20 L135 7 L140 33 L145 13 L150 25 L155 20 L210 20 L215 8 L220 32 L225 15 L230 23 L235 20 L280 20"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Scheduled Appointment Banner */}
                  <div className="mt-4 flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-primary-100 dark:bg-primary-950 flex items-center justify-center text-primary-600 dark:text-primary-400">
                        <IoCalendarOutline className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          Next Checkup: Tomorrow
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          10:30 AM • Video Consultation
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950 px-2.5 py-1 rounded-lg">
                      Confirmed
                    </span>
                  </div>
                </div>

                {/* Floating Badge 1: 24/7 Support */}
                <div className="hidden sm:flex absolute -top-5 -left-6 z-20 bg-white dark:bg-slate-900 p-3.5 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 items-center gap-3 animate-bounce-in">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <IoShieldCheckmarkOutline className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      HIPAA Verified
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      End-to-End Encrypted
                    </div>
                  </div>
                </div>

                {/* Floating Badge 2: Digital Prescription */}
                <div className="hidden sm:flex absolute -bottom-5 -right-6 z-20 bg-white dark:bg-slate-900 p-3.5 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 items-center gap-3 animate-slide-up">
                  <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                    <IoDocumentTextOutline className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      Instant Rx Delivery
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Direct to Pharmacy
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. FEATURES SECTION (Exact 6 cards requested) */}
      {/* ========================================================= */}
      <section id="features" className="py-24 bg-white dark:bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 text-xs font-bold uppercase tracking-wider">
              Core Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Designed for Modern Healthcare Needs
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
              Everything you need to manage your health or practice seamlessly,
              powered by robust technology and clinical precision.
            </p>
          </div>

          {/* 6 Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.id}
                  className="group relative bg-slate-50 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-800 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 hover:border-primary-400 dark:hover:border-primary-500 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-primary-100/80 dark:bg-primary-950/80 text-primary-600 dark:text-primary-400 flex items-center justify-center transition-transform group-hover:scale-110">
                        <Icon className="w-7 h-7" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-1 rounded-full">
                        {feature.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center text-primary-600 dark:text-primary-400 text-xs font-semibold gap-1 group-hover:gap-2 transition-all">
                    <span>Learn more</span>
                    <IoArrowForward className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. ADDITIONAL SECTION: WHY CHOOSE HealNova? */}
      {/* ========================================================= */}
      <section
        id="about-us"
        className="py-24 bg-slate-50 dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 text-xs font-bold uppercase tracking-wider">
                Why HealNova
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Healthcare Reimagined for Your Peace of Mind
              </h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                Traditional healthcare is slow, fragmented, and stressful.
                HealNova transforms your medical journey into a continuous,
                connected, and effortless digital experience.
              </p>

              <div className="space-y-4 pt-2">
                {[
                  "Direct access to top verified medical specialists anytime",
                  "Automated appointment reminders and instant consultations",
                  "Consolidated medical records accessible from phone or desktop",
                  "Complete privacy protection compliant with HIPAA regulations",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <IoCheckmarkCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-slate-700 dark:text-slate-200 text-sm font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-primary-600 hover:bg-primary-700 shadow-sm transition-all"
                >
                  <span>Experience HealNova Today</span>
                  <IoArrowForward className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {whyChoosePillars.map((pillar, i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="text-3xl font-black text-primary-600 dark:text-primary-400 mb-2">
                    {pillar.metric}
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. ADDITIONAL SECTION: HOW IT WORKS (4 steps) */}
      {/* ========================================================= */}
      <section
        id="how-it-works"
        className="py-24 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 text-xs font-bold uppercase tracking-wider">
              Simple 4-Step Process
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              How HealNova Works
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
              Receiving high-quality medical attention is straightforward and
              hassle-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((item, idx) => (
              <div
                key={idx}
                className="relative bg-slate-50 dark:bg-slate-800/50 p-7 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-primary-600 text-white font-extrabold text-base flex items-center justify-center mb-5 shadow-sm shadow-primary-500/30">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. ADDITIONAL SECTION: HEALTHCARE SERVICES */}
      {/* ========================================================= */}
      <section
        id="services"
        className="py-24 bg-slate-50 dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 text-xs font-bold uppercase tracking-wider">
              Comprehensive Care
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Our Healthcare Specialties
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
              Specialized departments staffed with licensed physicians prepared to
              assist you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((srv, i) => {
              const SrvIcon = srv.icon;
              return (
                <div
                  key={i}
                  className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-primary-400 dark:hover:border-primary-500 transition-colors"
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-slate-800 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-4">
                    <SrvIcon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {srv.name}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. ADDITIONAL SECTION: BENEFITS (Patients & Doctors) */}
      {/* ========================================================= */}
      <section className="py-24 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 text-xs font-bold uppercase tracking-wider">
              Dual Platform Benefits
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Empowering Both Patients & Healthcare Providers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* For Patients */}
            <div className="bg-gradient-to-br from-blue-50/60 to-white dark:from-slate-800/40 dark:to-slate-900 p-8 sm:p-10 rounded-3xl border border-blue-100 dark:border-slate-700">
              <span className="text-xs font-bold tracking-wider uppercase text-primary-600 dark:text-primary-400 bg-white dark:bg-slate-800 px-3 py-1 rounded-full border border-blue-200 dark:border-slate-700">
                For Patients
              </span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-4 mb-4">
                Care Tailored Around Your Life
              </h3>
              <ul className="space-y-3.5 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2.5">
                  <IoCheckmarkCircle className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                  <span>Instant video consultations from home without commuting.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <IoCheckmarkCircle className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                  <span>24/7 personal health records and prescription repository.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <IoCheckmarkCircle className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                  <span>Continuous vitals tracking with proactive medical warnings.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <IoCheckmarkCircle className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                  <span>Transparent fee schedules and secure digital payments.</span>
                </li>
              </ul>
              <div className="mt-8">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700"
                >
                  <span>Register as a Patient</span>
                  <IoArrowForward className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* For Doctors */}
            <div className="bg-gradient-to-br from-slate-50 to-white dark:from-slate-800/40 dark:to-slate-900 p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-bold tracking-wider uppercase text-primary-600 dark:text-primary-400 bg-white dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
                For Doctors
              </span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-4 mb-4">
                Modern Tools for Modern Practitioners
              </h3>
              <ul className="space-y-3.5 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2.5">
                  <IoCheckmarkCircle className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                  <span>Streamlined patient schedule and appointment calendar.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <IoCheckmarkCircle className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                  <span>1-click digital prescriptions and diagnostic reports creation.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <IoCheckmarkCircle className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                  <span>Automated invoicing, payment clearance, and verified KYC.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <IoCheckmarkCircle className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                  <span>Secure patient messaging and clinical analytics dashboard.</span>
                </li>
              </ul>
              <div className="mt-8">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700"
                >
                  <span>Join as a Verified Doctor</span>
                  <IoArrowForward className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. ADDITIONAL SECTION: FAQS */}
      {/* ========================================================= */}
      <section
        id="faq"
        className="py-24 bg-slate-50 dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 text-xs font-bold uppercase tracking-wider">
              Have Questions?
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base">
              Learn more about HealNova’s security, consultation workflow, and
              services.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="font-semibold text-slate-900 dark:text-white text-base">
                      {faq.q}
                    </span>
                    <span className="text-slate-400 dark:text-slate-500">
                      {isOpen ? (
                        <IoChevronUp className="w-5 h-5 text-primary-600" />
                      ) : (
                        <IoChevronDown className="w-5 h-5" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-slate-600 dark:text-slate-300 text-sm leading-relaxed border-t border-slate-100 dark:border-slate-800 animate-fade-in">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. ADDITIONAL SECTION: CONTACT US */}
      {/* ========================================================= */}
      <section
        id="contact"
        className="py-24 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 text-xs font-bold uppercase tracking-wider">
              Get In Touch
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              We’re Here to Support Your Health
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base">
              Reach out to our clinical coordination team 24 hours a day, 7 days
              a week.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-50 dark:bg-slate-800/60 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-700 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary-100 dark:bg-primary-950 text-primary-600 dark:text-primary-400 flex items-center justify-center shrink-0">
                  <IoCallOutline className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">
                    24/7 Medical Helpline
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Immediate assistance & booking queries
                  </p>
                  <p className="font-semibold text-primary-600 dark:text-primary-400 mt-2 text-sm">
                    +1 (800) 482-6334
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/60 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-700 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary-100 dark:bg-primary-950 text-primary-600 dark:text-primary-400 flex items-center justify-center shrink-0">
                  <IoMailOutline className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">
                    Support Email
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Feedback, billing & clinical questions
                  </p>
                  <p className="font-semibold text-primary-600 dark:text-primary-400 mt-2 text-sm">
                    support@healnova.com
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/60 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-700 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary-100 dark:bg-primary-950 text-primary-600 dark:text-primary-400 flex items-center justify-center shrink-0">
                  <IoLocationOutline className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">
                    Headquarters
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    HealNova Health Sciences Tower
                  </p>
                  <p className="text-slate-700 dark:text-slate-300 mt-2 text-sm">
                    540 Medical Park Boulevard, Suite 800, San Francisco, CA
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Contact Form */}
            <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-800/60 p-8 sm:p-10 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs">
              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, name: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Consultation query, Technical issue, etc."
                    value={contactForm.subject}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, subject: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="How can HealNova assist you today?"
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={contactSubmitting}
                  className="w-full py-3.5 rounded-xl text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-60 shadow-md shadow-primary-500/25 transition-all"
                >
                  {contactSubmitting ? "Sending Message..." : "Send Message to HealNova"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* BOTTOM CTA STRIP */}
      {/* ========================================================= */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-sky-600 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Ready to Experience Better Healthcare?
          </h2>
          <p className="text-base sm:text-xl text-blue-100 max-w-2xl mx-auto">
            Join thousands of patients and certified doctors on HealNova. Create
            your account today.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-primary-700 bg-white hover:bg-blue-50 shadow-xl transition-all hover:scale-105"
            >
              <span>Get Started Now</span>
              <IoArrowForward className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl text-base font-bold text-white bg-primary-700/60 hover:bg-primary-700/80 border border-white/20 transition-all"
            >
              <span>Sign In to Account</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* PROFESSIONAL FOOTER */}
      {/* ========================================================= */}
      <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
            {/* Col 1: Brand Info */}
            <div className="lg:col-span-2 space-y-4">
              <HealNovaLogo size="md" inverted={true} showSubtitle={true} to="/" />
              <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
                HealNova is a next-generation healthcare platform uniting patient
                care, teleconsultations, verified doctor networks, and intelligent
                vitals management.
              </p>
              <div className="flex items-center gap-2 pt-2 text-xs text-slate-400">
                <IoLockClosedOutline className="w-4 h-4 text-emerald-400" />
                <span>256-bit SSL Encrypted • HIPAA Aligned</span>
              </div>
            </div>

            {/* Col 2: Platform Links */}
            <div>
              <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">
                Platform
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Specialties
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-white transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#why-us" className="hover:text-white transition-colors">
                    Why HealNova
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Portal Links */}
            <div>
              <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">
                Portals
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/login" className="hover:text-white transition-colors">
                    Patient Portal
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-white transition-colors">
                    Doctor Workspace
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-white transition-colors">
                    Admin Console
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="hover:text-white transition-colors">
                    Create Account
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Legal & Compliance */}
            <div>
              <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">
                Trust & Legal
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#privacy" className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#terms" className="hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#security" className="hover:text-white transition-colors">
                    Security Architecture
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Compliance Officer
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
            <p>© {new Date().getFullYear()} HealNova Healthcare Inc. All rights reserved.</p>
            <div className="flex items-center space-x-6">
              <span>English (US)</span>
              <span>System Status: All systems operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
