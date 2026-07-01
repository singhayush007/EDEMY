import React, { useContext } from 'react';
import Footer from '../../components/student/Footer';
import { AppContext } from '../../context/AppContext';

const sections = [
  {
    title: '1. Information We Collect',
    body: 'When you create an account, we collect your name, email address, and profile image through our authentication provider, Clerk. When you purchase a course, payment details are handled directly by Razorpay — we never store your card or banking information on our servers.',
  },
  {
    title: '2. How We Use Your Information',
    body: 'We use your information to create and manage your account, process course purchases, track your lecture progress, and send you important updates about courses you are enrolled in.',
  },
  {
    title: '3. Course Content & Progress',
    body: 'We store which lectures you have completed for each course so you can pick up where you left off. This data is tied to your account and is never shared with other students or educators beyond aggregate enrollment counts.',
  },
  {
    title: '4. Third-Party Services',
    body: 'We rely on trusted third parties to operate Edemy: Clerk for authentication, Razorpay for payment processing, Cloudinary for hosting course thumbnails, and MongoDB Atlas for data storage. Each provider has its own privacy policy governing how it handles data on our behalf.',
  },
  {
    title: '5. Data Retention',
    body: 'We retain your account and course data for as long as your account is active. You can request deletion of your account and associated data at any time by contacting us.',
  },
  {
    title: '6. Your Rights',
    body: 'You may access, update, or request deletion of your personal information at any time. Reach out to us using the contact details below and we will respond within a reasonable timeframe.',
  },
  {
    title: '7. Changes to This Policy',
    body: 'We may update this privacy policy from time to time. Continued use of Edemy after changes are posted constitutes acceptance of the revised policy.',
  },
];

const PrivacyPolicy = () => {

  const { navigate } = useContext(AppContext);

  return (
    <>
      <div className="relative md:px-36 px-8 pt-20 text-left">
        <p className="text-gray-500">
          <span onClick={() => navigate('/')} className="text-blue-600 cursor-pointer">Home</span> / <span>Privacy policy</span>
        </p>

        <div className="max-w-3xl mt-6">
          <h1 className="md:text-4xl text-2xl font-semibold text-gray-800">Privacy Policy</h1>
          <p className="mt-3 text-sm text-gray-500">Last updated: July 2026</p>
        </div>

        <div className="max-w-3xl mt-10 mb-20 flex flex-col gap-8">
          {sections.map((section, index) => (
            <div key={index}>
              <h2 className="font-medium text-gray-800">{section.title}</h2>
              <p className="text-sm text-gray-500 mt-2 leading-relaxed">{section.body}</p>
            </div>
          ))}

          <div>
            <h2 className="font-medium text-gray-800">Contact Us</h2>
            <p className="text-sm text-gray-500 mt-2 leading-relaxed">
              Questions about this policy? Reach out at <span className="text-blue-600">exaltrideteam@gmail.com</span> or visit our{' '}
              <span onClick={() => navigate('/contact')} className="text-blue-600 cursor-pointer">Contact us</span> page.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
