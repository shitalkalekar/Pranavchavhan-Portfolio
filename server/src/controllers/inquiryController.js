import Inquiry from '../models/Inquiry.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function createInquiry(req, res) {
  const honeypot = typeof req.body?.website === 'string' ? req.body.website.trim() : '';
  if (honeypot) {
    return res.status(400).json({
      success: false,
      message: 'Invalid submission.',
    });
  }

  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const phone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
  const projectType = typeof req.body?.projectType === 'string' ? req.body.projectType.trim() : '';
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

  if (!name) {
    return res.status(400).json({
      success: false,
      message: 'Name is required.',
    });
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'A valid email address is required.',
    });
  }

  if (!message) {
    return res.status(400).json({
      success: false,
      message: 'Message is required.',
    });
  }

  const inquiry = await Inquiry.create({
    name,
    email,
    phone,
    projectType,
    message,
  });

  res.status(201).json({
    success: true,
    data: inquiry,
  });
}
