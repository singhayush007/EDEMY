import React, { useContext, useState } from 'react';
import Footer from '../../components/student/Footer';
import { AppContext } from '../../context/AppContext';
import { toast } from 'react-toastify';

const Contact = () => {

  const { navigate } = useContext(AppContext);

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const onChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    toast.success('Thanks for reaching out! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <>
      <div className="relative md:px-36 px-8 pt-20 text-left">
        <p className="text-gray-500">
          <span onClick={() => navigate('/')} className="text-blue-600 cursor-pointer">Home</span> / <span>Contact us</span>
        </p>

        <div className="max-w-2xl mt-6">
          <h1 className="md:text-4xl text-2xl font-semibold text-gray-800">Get in touch</h1>
          <p className="mt-4 text-gray-500">
            Have a question about a course, your account, or a payment? Send us a message and we will respond as soon as we can.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 mt-10 mb-20 max-w-4xl">
          <form onSubmit={onSubmit} className="md:col-span-2 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className="text-sm text-gray-600">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={onChange}
                className="border border-gray-300 rounded px-3 py-2 outline-none focus:border-blue-500 text-sm"
                placeholder="Your name"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-sm text-gray-600">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={onChange}
                className="border border-gray-300 rounded px-3 py-2 outline-none focus:border-blue-500 text-sm"
                placeholder="you@example.com"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="message" className="text-sm text-gray-600">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={onChange}
                className="border border-gray-300 rounded px-3 py-2 outline-none focus:border-blue-500 text-sm resize-none"
                placeholder="How can we help?"
              />
            </div>
            <button type="submit" className="self-start px-8 py-2.5 rounded-md text-white bg-blue-600 mt-2">
              Send message
            </button>
          </form>

          <div className="flex flex-col gap-4 text-sm">
            <div>
              <p className="font-medium text-gray-800">Email</p>
              <p className="text-gray-500 mt-1">exaltrideteam@gmail.com</p>
            </div>
            <div>
              <p className="font-medium text-gray-800">Support hours</p>
              <p className="text-gray-500 mt-1">Mon – Fri, 10am – 6pm IST</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
