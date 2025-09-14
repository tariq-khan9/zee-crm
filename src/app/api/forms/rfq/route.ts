import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { sendEmail, generateFormSubmissionEmail } from '@/lib/resend'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const { company, email, productInterest, message } = data

    // Validate required fields
    if (!company || !email || !productInterest) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Save to Supabase
    const { error: dbError } = await supabase
      .from('form_submissions')
      .insert([{
        form_type: 'rfq',
        data: { company, email, productInterest, message }
      }])

    if (dbError) {
      console.error('Database error:', dbError)
      return NextResponse.json(
        { error: 'Failed to save submission' },
        { status: 500 }
      )
    }

    // Send email notification
    try {
      await sendEmail(generateFormSubmissionEmail('RFQ', { company, email, productInterest, message }))
    } catch (emailError) {
      console.error('Email error:', emailError)
      // Don't fail the request if email fails
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('RFQ form error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

