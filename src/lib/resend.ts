import { Resend } from 'resend'

const resendApiKey = process.env.RESEND_API_KEY
export const resend = resendApiKey ? new Resend(resendApiKey) : null

export interface EmailData {
  to: string
  subject: string
  html: string
}

export async function sendEmail({ to, subject, html }: EmailData) {
  if (!resend) {
    console.warn('Resend not configured - email not sent')
    return null
  }

  try {
    const { data, error } = await resend.emails.send({
      from: 'noreply@yourdomain.com', // Replace with your verified domain
      to,
      subject,
      html,
    })

    if (error) {
      console.error('Error sending email:', error)
      throw error
    }

    return data
  } catch (error) {
    console.error('Failed to send email:', error)
    throw error
  }
}

export function generateFormSubmissionEmail(formType: string, data: Record<string, unknown>): EmailData {
  const subject = `New ${formType} form submission`
  
  let html = `<h2>New ${formType} Form Submission</h2>`
  html += `<p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>`
  html += '<h3>Form Data:</h3><ul>'
  
  Object.entries(data).forEach(([key, value]) => {
    html += `<li><strong>${key}:</strong> ${value}</li>`
  })
  
  html += '</ul>'
  
  return {
    to: 'admin@yourdomain.com', // Replace with your admin email
    subject,
    html,
  }
}
