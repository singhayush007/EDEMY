import React, { useContext } from 'react';
import Footer from '../../components/student/Footer';
import { AppContext } from '../../context/AppContext';

const stats = [
  { label: 'Courses', value: '50+' },
  { label: 'Instructors', value: '20+' },
  { label: 'Students', value: '10,000+' },
  { label: 'Countries', value: '30+' },
];

const values = [
  {
    title: 'Quality First',
    description: 'Every course on Edemy is reviewed for depth and clarity before it reaches a student.',
  },
  {
    title: 'Learn at Your Pace',
    description: 'Lifetime access to every course you purchase, so you can revisit lectures whenever you need to.',
  },
  {
    title: 'Real Progress',
    description: 'Track completed lectures chapter by chapter and pick up right where you left off.',
  },
];

const About = () => {

  const { navigate } = useContext(AppContext);

  return (
    <>
      <div className="relative md:px-36 px-8 pt-20 text-left">
        <p className="text-gray-500">
          <span onClick={() => navigate('/')} className="text-blue-600 cursor-pointer">Home</span> / <span>About us</span>
        </p>

        <div className="max-w-3xl mt-6">
          <h1 className="md:text-4xl text-2xl font-semibold text-gray-800">
            Empowering learners with courses that <span className="text-blue-600">fit their choice</span>.
          </h1>
          <p className="mt-4 text-gray-500">
            Edemy brings together world-class instructors, interactive content, and a supportive community
            to help students and professionals achieve their personal and career goals — one course at a time.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-3xl">
          {stats.map((stat, index) => (
            <div key={index} className="text-center bg-gray-50 rounded-lg py-6 px-2">
              <p className="text-2xl md:text-3xl font-semibold text-blue-600">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 mb-20">
          <h2 className="text-xl font-semibold text-gray-800">What we stand for</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {values.map((item, index) => (
              <div key={index} className="border border-gray-300 rounded-lg p-6">
                <h3 className="font-medium text-gray-800">{item.title}</h3>
                <p className="text-sm text-gray-500 mt-2">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default About;
