import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import {
    sendSchoolRegistrationEmail,
  } from '../../../../services/Mailservice'

const ALLOWED_ORIGINS = [
  'https://nepalschoolfootballleague.com',
  'https://www.nepalschoolfootballleague.com',
  'http://localhost:5173',
]

function getCorsHeaders(origin: string | null) {
  const allowedOrigin = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0]
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  }
}

export async function OPTIONS(req: NextRequest) {
  const origin = req.headers.get('origin')
  return NextResponse.json({}, { status: 200, headers: getCorsHeaders(origin) })
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin')
  const CORS_HEADERS = getCorsHeaders(origin)

  try {
    const payload = await getPayload({ config })

    // ✅ Parse multipart form data
    const formData = await req.formData()

    // ✅ Extract text fields
    const data = {
        schoolName: String(formData.get('schoolName') || ''),
        clubName: String(formData.get('clubName') || ''),
        schoolAddress: String(formData.get('schoolAddress') || ''),
        cityDistrict: String(formData.get('cityDistrict') || ''),
        contactFullName: String(formData.get('contactFullName') || ''),
        contactDesignation: String(formData.get('contactDesignation') || ''),
        contactPrimaryNumber: String(formData.get('contactPrimaryNumber') || ''),
        contactAlternateNumber: String(formData.get('contactAlternateNumber') || ''),
        contactEmail: String(formData.get('contactEmail') || ''),
        agreeToRules: formData.get('agreeToRules') === 'true',
      }
      

    // ✅ Extract files
    const schoolLogoFile = formData.get('schoolLogo') as File
    const proofFile = formData.get('proofOfSchoolId') as File

    if (!schoolLogoFile || !proofFile) {
      return NextResponse.json(
        { error: 'Files are required' },
        { status: 400, headers: CORS_HEADERS }
      )
    }

    // ✅ Upload files to media collection first
    const uploadedLogo = await payload.create({
      collection: 'media',
      data: {
        alt: `${data.schoolName} Logo`,
      },
      file: {
        data: Buffer.from(await schoolLogoFile.arrayBuffer()),
        mimetype: schoolLogoFile.type,
        name: schoolLogoFile.name,
        size: schoolLogoFile.size,
      },
    })

    const uploadedProof = await payload.create({
      collection: 'media',
      data: {
        alt: `${data.schoolName} Logo`,
      },
      file: {
        data: Buffer.from(await proofFile.arrayBuffer()),
        mimetype: proofFile.type,
        name: proofFile.name,
        size: proofFile.size,
      },
    })

    // ✅ Create registration entry with uploaded media IDs
    const registration = await payload.create({
      collection: 'registrations',
      data: {
        ...data,
        schoolLogo: uploadedLogo.id,
        proofOfSchoolId: uploadedProof.id,
      },
    })
   /**
     * ✅ Fire emails in background (non-blocking)
     * Do NOT await — registration should not fail if mail fails
     */
   Promise.allSettled([
    sendSchoolRegistrationEmail(data),
  ]).then(results => {
    results.forEach((r, i) => {
      if (r.status === 'fulfilled') {
        console.log(`Email ${i} sent successfully`)
      } else {
        console.error(`Email ${i} failed:`, r.reason)
      }
    })
  })
 


    return NextResponse.json(registration, {
      status: 201,
      headers: CORS_HEADERS,
    })
  } catch (error: any) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: error.message || 'Registration failed' },
      { status: 500, headers: CORS_HEADERS }
    )
  }
}
