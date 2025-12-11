import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import axiosInstance from '../../api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit =async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/api/contact', formData)
    } catch (error) {
      console.log(error)
    }
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-5 h-5" />,
      title: 'Address',
      content: 'SSPP RESIDENTIAL SCHOOL, Kanaan St, Vengnuam, New Lamka, Churachandpur, Manipur 795128',
    },
    {
      icon: <Phone className="w-5 h-5" />,
      title: 'Phone',
      content: '+91 8837368736',
    },
    {
      icon: <Mail className="w-5 h-5" />,
      title: 'Email',
      content: 'sspprs001@gmail.com',
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: 'Office Hours',
      content: 'Monday - Friday: 8:00 AM - 5:00 PM',
    },
  ];


  return (
    <div className="min-h-screen">

      {/* Header */}
      <section className="bg-[#154D88] py-10 md:py-24">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-20">
          <h1 className="text-2xl md:text-6xl font-light mb-1 lg:mb-6 text-white">
            Contact Us
          </h1>
          <p className="text-xs md:text-lg text-gray-300 font-light">
            Get in touch with us - we'd love to hear from you
          </p>
        </div>
      </section>


      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-light mb-8 text-black">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-black mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-black mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-black mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-black mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors"
                    placeholder="Inquiry about admissions"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-black mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors"
                    placeholder="Your message here..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-black text-white px-6 py-3 text-sm font-medium hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2"
                >
                  <Send size={18} />
                  <span>Send Message</span>
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-light mb-8 text-black">Contact Information</h2>
              <div className="space-y-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="text-black mt-1">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-black mb-1 uppercase tracking-wide">{info.title}</h3>
                      <p className="text-gray-500 text-sm">{info.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="mt-12">
                <h3 className="text-lg font-medium mb-4 text-black">Location</h3>
                <div className="bg-gray-100 h-64 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                  <iframe
                    title="SSPP Residential School Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27717.913695039322!2d93.68226378476564!3d24.341747038578752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x374eb259ffd0c0df%3A0x1fe19549f334632f!2sSiamsinpawlpi%20Residential%20School%2C%20Lamka!5e1!3m2!1sen!2sin!4v1765195510772!5m2!1sen!2sin"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="min-w-150 w-full h-64"
                    style={{ border: 0 }}
                    allowFullScreen
                  />
                 
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
