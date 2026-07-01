import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { AppContext } from '../../context/AppContext'
import { useClerk, useUser } from '@clerk/clerk-react'

const CallToAction = () => {

  const { navigate } = useContext(AppContext)
  const { user } = useUser()
  const { openSignIn } = useClerk()

  const getStarted = () => {
    if (user) {
      navigate('/course-list')
    } else {
      openSignIn()
    }
  }

  return (
    <div className='flex flex-col items-center gap-4 pt-10 pb-24 px-8 md:px-0'>
      <h1 className='md:text-4xl text-xl text-gray-800 font-semibold'>Learn anything, anytime, anywhere</h1>
      <p className='text-gray-500 sm:text-sm'>Join thousands of learners building real skills with expert-led courses on Edemy — at your own pace, on your own schedule.</p>
      <div className='flex items-center font-medium gap-6 mt-4'>
        <button onClick={getStarted} className='px-10 py-3 rounded-md text-white bg-blue-600'>Get started</button>
        <button onClick={() => navigate('/about')} className='flex items-center gap-2'>
          Learn more
          <img src={assets.arrow_icon} alt="arrow_icon" />
        </button>
      </div>
    </div>
  )
}

export default CallToAction