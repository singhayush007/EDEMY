import 'dotenv/config'
import mongoose from 'mongoose'
import Course from './models/Course.js'
import User from './models/User.js'

const SAMPLE_VIDEO = 'https://youtu.be/PkZNo7MFNFg'

const buildCourse = (educatorId, { title, description, price, discount, thumbnail }) => ({
  courseTitle: title,
  courseDescription: description,
  courseThumbnail: thumbnail,
  coursePrice: price,
  discount,
  isPublished: true,
  educator: educatorId,
  courseContent: [
    {
      chapterId: 'ch1',
      chapterOrder: 1,
      chapterTitle: 'Getting Started',
      chapterContent: [
        { lectureId: 'l1', lectureTitle: 'Introduction', lectureDuration: 12, lectureUrl: SAMPLE_VIDEO, isPreviewFree: true, lectureOrder: 1 },
        { lectureId: 'l2', lectureTitle: 'Setting Up Your Environment', lectureDuration: 18, lectureUrl: SAMPLE_VIDEO, isPreviewFree: false, lectureOrder: 2 },
      ],
    },
    {
      chapterId: 'ch2',
      chapterOrder: 2,
      chapterTitle: 'Core Concepts',
      chapterContent: [
        { lectureId: 'l3', lectureTitle: 'Building Your First Project', lectureDuration: 25, lectureUrl: SAMPLE_VIDEO, isPreviewFree: false, lectureOrder: 1 },
        { lectureId: 'l4', lectureTitle: 'Best Practices', lectureDuration: 15, lectureUrl: SAMPLE_VIDEO, isPreviewFree: false, lectureOrder: 2 },
      ],
    },
  ],
})

const run = async () => {
  await mongoose.connect(process.env.MONGODB_URI)

  const educator = await User.findOne()
  if (!educator) {
    console.error('No user found in the database. Sign up in the app first, then re-run this script.')
    process.exit(1)
  }

  await Course.deleteMany({})

  const courses = [
    buildCourse(educator._id, {
      title: 'Complete Web Development Bootcamp',
      description: '<h2>Become a Full-Stack Developer</h2><p>Learn HTML, CSS, JavaScript, React, and Node.js from scratch and build real-world projects along the way.</p>',
      price: 2999,
      discount: 20,
      thumbnail: 'https://picsum.photos/seed/webdev-edemy/600/400',
    }),
    buildCourse(educator._id, {
      title: 'Modern JavaScript Fundamentals',
      description: '<h2>Master JavaScript</h2><p>A deep dive into modern JavaScript — closures, async/await, ES6+ features, and everything you need to write clean, professional code.</p>',
      price: 1499,
      discount: 15,
      thumbnail: 'https://picsum.photos/seed/js-edemy/600/400',
    }),
    buildCourse(educator._id, {
      title: 'React for Beginners',
      description: '<h2>Learn React from Scratch</h2><p>Build interactive UIs with React — components, hooks, state management, and routing, all explained with hands-on examples.</p>',
      price: 1999,
      discount: 25,
      thumbnail: 'https://picsum.photos/seed/react-edemy/600/400',
    }),
  ]

  await Course.insertMany(courses)

  console.log(`Seeded ${courses.length} courses under educator: ${educator.name} (${educator._id})`)
  process.exit(0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
