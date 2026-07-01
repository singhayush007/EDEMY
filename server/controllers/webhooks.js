import { Webhook } from "svix";
import User from "../models/User.js";
import crypto from "crypto";
import { Purchase } from "../models/Purchase.js";
import Course from "../models/Course.js";



// API Controller Function to Manage Clerk User with database
export const clerkWebhooks = async (req, res) => {
  try {

    // Create a Svix instance with clerk webhook secret.
    const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET)

    // Verifying Headers
    await whook.verify(JSON.stringify(req.body), {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"]
    })

    // Getting Data from request body
    const { data, type } = req.body

    // Switch Cases for differernt Events
    switch (type) {
      case 'user.created': {

        const userData = {
          _id: data.id,
          email: data.email_addresses[0].email_address,
          name: data.first_name + " " + data.last_name,
          imageUrl: data.image_url,
          resume: ''
        }
        await User.create(userData)
        res.json({})
        break;
      }

      case 'user.updated': {
        const userData = {
          email: data.email_addresses[0].email_address,
          name: data.first_name + " " + data.last_name,
          imageUrl: data.image_url,
        }
        await User.findByIdAndUpdate(data.id, userData)
        res.json({})
        break;
      }

      case 'user.deleted': {
        await User.findByIdAndDelete(data.id)
        res.json({})
        break;
      }
      default:
        break;
    }

  } catch (error) {
    res.json({ success: false, message: error.message })
  }
}


// Razorpay Webhooks to Manage Payments Action
export const razorpayWebhooks = async (request, response) => {

  const signature = request.headers['x-razorpay-signature'];

  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET)
    .update(request.body)
    .digest('hex');

  if (signature !== expectedSignature) {
    return response.status(400).send('Webhook Error: Invalid signature');
  }

  const event = JSON.parse(request.body);

  // Handle the event
  switch (event.event) {
    case 'payment.captured': {

      const { notes } = event.payload.payment.entity;
      const { purchaseId } = notes;

      const purchaseData = await Purchase.findById(purchaseId)

      if (purchaseData && purchaseData.status !== 'completed') {
        const userData = await User.findById(purchaseData.userId)
        const courseData = await Course.findById(purchaseData.courseId.toString())

        courseData.enrolledStudents.push(userData)
        await courseData.save()

        userData.enrolledCourses.push(courseData._id)
        await userData.save()

        purchaseData.status = 'completed'
        await purchaseData.save()
      }

      break;
    }
    case 'payment.failed': {
      const { notes } = event.payload.payment.entity;
      const { purchaseId } = notes;

      const purchaseData = await Purchase.findById(purchaseId)
      if (purchaseData) {
        purchaseData.status = 'failed'
        await purchaseData.save()
      }

      break;
    }
    default:
      console.log(`Unhandled event type ${event.event}`);
  }

  // Return a response to acknowledge receipt of the event
  response.json({ received: true });
}