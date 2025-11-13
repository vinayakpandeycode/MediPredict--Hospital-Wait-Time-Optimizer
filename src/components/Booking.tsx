import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { 
  Eye, 
  Heart, 
  Stethoscope, 
  Droplets,
  Sparkles,
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  CreditCard,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  X
} from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

export function Booking() {
  const [selectedDepartment, setSelectedDepartment] = useState<any>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    doctor: '',
    symptoms: ''
  });
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: ''
  });
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const departments = [
    {
      id: 'eye',
      name: 'Ophthalmology',
      description: 'Eye care, vision problems, cataracts, glaucoma',
      icon: Eye,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50',
      price: 150,
      doctors: ['Dr. Sarah Chen', 'Dr. Michael Roberts', 'Dr. Emma Wilson'],
      availableTimes: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
    },
    {
      id: 'cardio',
      name: 'Cardiology',
      description: 'Heart conditions, blood pressure, cardiovascular health',
      icon: Heart,
      color: 'from-red-500 to-pink-500',
      bgColor: 'from-red-50 to-pink-50',
      price: 200,
      doctors: ['Dr. James Anderson', 'Dr. Lisa Martinez', 'Dr. David Kumar'],
      availableTimes: ['09:00', '10:30', '11:30', '13:00', '14:30', '16:00']
    },
    {
      id: 'gastro',
      name: 'Gastro & Liver',
      description: 'Digestive system, liver diseases, stomach issues',
      icon: Droplets,
      color: 'from-orange-500 to-amber-500',
      bgColor: 'from-orange-50 to-amber-50',
      price: 180,
      doctors: ['Dr. Robert Thompson', 'Dr. Priya Sharma', 'Dr. Alex Johnson'],
      availableTimes: ['08:30', '10:00', '11:30', '14:00', '15:30', '17:00']
    },
    {
      id: 'dental',
      name: 'Dentistry',
      description: 'Dental care, teeth cleaning, oral health',
      icon: Stethoscope,
      color: 'from-teal-500 to-green-500',
      bgColor: 'from-teal-50 to-green-50',
      price: 120,
      doctors: ['Dr. Jennifer Lee', 'Dr. Mark Brown', 'Dr. Sophie Taylor'],
      availableTimes: ['09:00', '10:30', '12:00', '14:00', '15:30', '17:00']
    },
    {
      id: 'derma',
      name: 'Dermatology',
      description: 'Skin conditions, acne, allergies, cosmetic treatments',
      icon: Sparkles,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50',
      price: 160,
      doctors: ['Dr. Olivia White', 'Dr. Daniel Park', 'Dr. Rachel Green'],
      availableTimes: ['09:30', '11:00', '13:00', '14:30', '16:00', '17:30']
    }
  ];

  const handleDepartmentSelect = (dept: any) => {
    setSelectedDepartment(dept);
    setShowBookingModal(true);
    setBookingStep(1);
    setBookingConfirmed(false);
    setBookingData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      doctor: '',
      symptoms: ''
    });
    setPaymentData({
      cardNumber: '',
      cardName: '',
      expiry: '',
      cvv: ''
    });
  };

  const handleNextStep = () => {
    if (bookingStep < 3) {
      setBookingStep(bookingStep + 1);
    } else {
      // Process payment and confirm booking
      setTimeout(() => {
        setBookingConfirmed(true);
      }, 1500);
    }
  };

  const handlePrevStep = () => {
    if (bookingStep > 1) {
      setBookingStep(bookingStep - 1);
    }
  };

  const isStepValid = () => {
    if (bookingStep === 1) {
      return bookingData.name && bookingData.email && bookingData.phone;
    }
    if (bookingStep === 2) {
      return bookingData.date && bookingData.time && bookingData.doctor;
    }
    if (bookingStep === 3) {
      return paymentData.cardNumber && paymentData.cardName && paymentData.expiry && paymentData.cvv;
    }
    return false;
  };

  const closeModal = () => {
    setShowBookingModal(false);
    setSelectedDepartment(null);
    setBookingStep(1);
    setBookingConfirmed(false);
  };

  // Get next 7 days for date selection
  const getAvailableDates = () => {
    const dates = [];
    for (let i = 1; i <= 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  return (
    <section id="booking" className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200 rounded-full filter blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 mb-4">
            Book Appointment
          </div>
          <h2 className="text-4xl sm:text-5xl mb-4">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Choose Your
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Department & Book
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select from our specialized departments and book your appointment instantly
          </p>
        </motion.div>

        {/* Department Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {departments.map((dept, index) => (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group cursor-pointer"
              onClick={() => handleDepartmentSelect(dept)}
            >
              <div className={`relative bg-gradient-to-br ${dept.bgColor} rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden h-full`}>
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${dept.color} shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <dept.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl text-gray-900 mb-3">{dept.name}</h3>
                <p className="text-gray-600 mb-6">{dept.description}</p>

                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-500">Starting from</div>
                    <div className={`text-3xl bg-gradient-to-r ${dept.color} bg-clip-text text-transparent`}>
                      ${dept.price}
                    </div>
                  </div>
                  <Button className={`bg-gradient-to-r ${dept.color} hover:opacity-90`}>
                    Book Now
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>

                {/* Hover effect */}
                <div className={`absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br ${dept.color} rounded-full filter blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { icon: Calendar, text: 'Easy Online Booking' },
            { icon: Clock, text: 'Flexible Timings' },
            { icon: CreditCard, text: 'Secure Payments' },
            { icon: CheckCircle, text: 'Instant Confirmation' }
          ].map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-white rounded-2xl p-4 shadow-md">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <feature.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-gray-700">{feature.text}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Booking Modal */}
      <Dialog open={showBookingModal} onOpenChange={closeModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {!bookingConfirmed ? (
            <>
              <DialogHeader>
                <div className="flex items-center justify-between">
                  <DialogTitle className="text-2xl">
                    Book {selectedDepartment?.name} Appointment
                  </DialogTitle>
                  <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </DialogHeader>

              {/* Progress Steps */}
              <div className="flex items-center justify-between mb-8 px-4">
                {[1, 2, 3].map((step) => (
                  <div key={step} className="flex items-center flex-1">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                      bookingStep >= step ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white' : 'bg-gray-200 text-gray-500'
                    }`}>
                      {bookingStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                    </div>
                    {step < 3 && (
                      <div className={`flex-1 h-1 mx-2 ${
                        bookingStep > step ? 'bg-gradient-to-r from-blue-600 to-cyan-600' : 'bg-gray-200'
                      }`}></div>
                    )}
                  </div>
                ))}
              </div>

              {/* Step 1: Personal Information */}
              <AnimatePresence mode="wait">
                {bookingStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl mb-4">Personal Information</h3>
                    
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        <User className="w-4 h-4 inline mr-2" />
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={bookingData.name}
                        onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        <Mail className="w-4 h-4 inline mr-2" />
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={bookingData.email}
                        onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        <Phone className="w-4 h-4 inline mr-2" />
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={bookingData.phone}
                        onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        Symptoms / Reason for Visit
                      </label>
                      <textarea
                        value={bookingData.symptoms}
                        onChange={(e) => setBookingData({ ...bookingData, symptoms: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none resize-none"
                        rows={3}
                        placeholder="Briefly describe your symptoms..."
                      />
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Schedule */}
                {bookingStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl mb-4">Select Date & Time</h3>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        <Calendar className="w-4 h-4 inline mr-2" />
                        Preferred Date
                      </label>
                      <select
                        value={bookingData.date}
                        onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none"
                      >
                        <option value="">Select a date</option>
                        {getAvailableDates().map((date) => (
                          <option key={date} value={date}>
                            {new Date(date).toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        <Clock className="w-4 h-4 inline mr-2" />
                        Available Time Slots
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        {selectedDepartment?.availableTimes.map((time: string) => (
                          <button
                            key={time}
                            onClick={() => setBookingData({ ...bookingData, time })}
                            className={`px-4 py-3 rounded-xl border-2 transition-all duration-300 ${
                              bookingData.time === time
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-gray-200 hover:border-blue-300'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        <Stethoscope className="w-4 h-4 inline mr-2" />
                        Select Doctor
                      </label>
                      <select
                        value={bookingData.doctor}
                        onChange={(e) => setBookingData({ ...bookingData, doctor: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none"
                      >
                        <option value="">Choose your doctor</option>
                        {selectedDepartment?.doctors.map((doctor: string) => (
                          <option key={doctor} value={doctor}>
                            {doctor}
                          </option>
                        ))}
                      </select>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Payment */}
                {bookingStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl mb-4">Payment Details</h3>

                    {/* Booking Summary */}
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 mb-6 border border-blue-100">
                      <h4 className="text-lg text-gray-900 mb-4">Booking Summary</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Department:</span>
                          <span className="text-gray-900">{selectedDepartment?.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Doctor:</span>
                          <span className="text-gray-900">{bookingData.doctor}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Date:</span>
                          <span className="text-gray-900">
                            {bookingData.date && new Date(bookingData.date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric', 
                              year: 'numeric' 
                            })}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Time:</span>
                          <span className="text-gray-900">{bookingData.time}</span>
                        </div>
                        <div className="border-t border-blue-200 pt-2 mt-2"></div>
                        <div className="flex justify-between text-lg">
                          <span className="text-gray-900">Total Amount:</span>
                          <span className="text-blue-600">${selectedDepartment?.price}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        <CreditCard className="w-4 h-4 inline mr-2" />
                        Card Number
                      </label>
                      <input
                        type="text"
                        value={paymentData.cardNumber}
                        onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none"
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        value={paymentData.cardName}
                        onChange={(e) => setPaymentData({ ...paymentData, cardName: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none"
                        placeholder="Name on card"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-gray-700 mb-2">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          value={paymentData.expiry}
                          onChange={(e) => setPaymentData({ ...paymentData, expiry: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none"
                          placeholder="MM/YY"
                          maxLength={5}
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-700 mb-2">
                          CVV
                        </label>
                        <input
                          type="text"
                          value={paymentData.cvv}
                          onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none"
                          placeholder="123"
                          maxLength={3}
                        />
                      </div>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <div className="text-sm text-green-700">
                        <div>Secure Payment</div>
                        <div className="text-green-600">Your payment information is encrypted and secure</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                <Button
                  variant="outline"
                  onClick={handlePrevStep}
                  disabled={bookingStep === 1}
                  className="min-w-[120px]"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
                <Button
                  onClick={handleNextStep}
                  disabled={!isStepValid()}
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 min-w-[120px]"
                >
                  {bookingStep === 3 ? 'Confirm & Pay' : 'Next'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </>
          ) : (
            // Confirmation Screen
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-8"
            >
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-3xl mb-4 text-gray-900">Booking Confirmed!</h3>
              <p className="text-gray-600 mb-8">
                Your appointment has been successfully booked. We've sent a confirmation email to {bookingData.email}
              </p>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 mb-6 border border-blue-100 text-left">
                <h4 className="text-lg text-gray-900 mb-4">Appointment Details</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedDepartment?.color} flex items-center justify-center flex-shrink-0`}>
                      {selectedDepartment?.icon && <selectedDepartment.icon className="w-6 h-6 text-white" />}
                    </div>
                    <div>
                      <div className="text-gray-900">{selectedDepartment?.name}</div>
                      <div className="text-sm text-gray-600">{bookingData.doctor}</div>
                    </div>
                  </div>
                  <div className="border-t border-blue-200 pt-3 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Date:</span>
                      <span className="text-gray-900">
                        {bookingData.date && new Date(bookingData.date).toLocaleDateString('en-US', { 
                          weekday: 'long',
                          month: 'long', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Time:</span>
                      <span className="text-gray-900">{bookingData.time}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Booking ID:</span>
                      <span className="text-gray-900">MP{Date.now().toString().slice(-8)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <Button
                onClick={closeModal}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
              >
                Done
              </Button>
            </motion.div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
