
// mailer.ts
import nodemailer, { Transporter } from 'nodemailer'

const qrCodeUrl =
    'https://res.cloudinary.com/doaiilrxn/image/upload/v1767499676/tbc_rytq1b.jpg'

const logoUrl =
    'https://res.cloudinary.com/doaiilrxn/image/upload/v1769933066/nsfl_xotqxq.png'


// const {
//     EMAIL_USER,
//     EMAIL_PASS,
//     SMTP_HOST = 'smtp.gmail.com.np',
//     SMTP_PORT = '465',
//     ADMIN_EMAIL,
// } = process.env

const {
    EMAIL_USER,
    EMAIL_PASS,
    SMTP_HOST = 'smtp.stackmail.com',
    SMTP_PORT = '465',
    ADMIN_EMAIL,
} = process.env

if (!EMAIL_USER || !EMAIL_PASS || !ADMIN_EMAIL) {
    throw new Error('Email environment variables are not properly configured')
}

const transporter: Transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
    },
  
})

// Verify SMTP at boot (very important)
transporter.verify().then(() => {
    console.log('✅ SMTP Ready')
}).catch(console.error)

function escapeHtml(s: string) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

type SchoolRegistrationEmailData = {
    schoolName: string
    clubName: string
    schoolAddress: string
    cityDistrict: string
    contactFullName: string
    contactDesignation: string
    contactPrimaryNumber: string
    contactEmail: string
}

export async function sendSchoolRegistrationEmail(
    data: SchoolRegistrationEmailData,
) {
    const subject = `NSFL 2026 Registration – Payment Required – ${data.schoolName}`

    const html = `
  <html>
    <body style="font-family: Arial, sans-serif; background:#f4f4f4; padding:20px;">
      <div style="max-width:600px;margin:auto;background:#fff;border-radius:8px;padding:30px;">

        <table cellpadding="0" cellspacing="0" style="margin:0 auto 20px auto;">
          <tr>
            <td width="70" style="vertical-align:middle;">
              <img src="${logoUrl}" alt="NSFL Logo" width="70" />
            </td>
            <td style="vertical-align:middle; padding-left:15px;">
              <h2 style="margin:0; padding:0; font-size:24px; font-weight:bold; color:#ec4899; line-height:1;">NSFL 2026</h2>
              <p style="margin:0; padding:0; font-size:18px; font-weight:600; color:#333; line-height:1.2;">Team Registration</p>
            </td>
          </tr>
        </table>
        <p>One League. One Dream. One Champion. Are You In?</p>
        <p>Thank you for registering your team for the Nepal School Football League (NSFL) 2026 Season.</p>
        <p>Secure Your Spot in NSFL 2026 - Registration Open on a First-Come, First-Served Basis.</p>


        <hr/>
        <h3>School Details</h3>
        <p><strong>School:</strong> ${escapeHtml(data.schoolName)}</p>
        <p><strong>Club:</strong> ${escapeHtml(data.clubName)}</p>
        <p><strong>Address:</strong> ${escapeHtml(data.schoolAddress)}, ${escapeHtml(data.cityDistrict)}</p>

        <h3>Contact Person</h3>
        <p><strong>Name:</strong> ${escapeHtml(data.contactFullName)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(data.contactPrimaryNumber)}</p>

        <hr/>
        <h3>Payment Details</h3>
        
        <div style="background:#f0fdf4; border-left:4px solid #22c55e; padding:12px; margin:10px 0; border-radius:4px;">
          <strong>Registration Fee:</strong> NPR 60,000
        </div>
        
        <div style="background:#fefce8; border-left:4px solid #eab308; padding:12px; margin:10px 0; border-radius:4px;">
          <strong>Cards Deposit:</strong> NPR 10,000 (Refundable)
          <p style="font-size:14px; margin-top:8px; margin-bottom:0;">Deductions will be made based on cards received during the tournament.</p>
        </div>
        
        <div style="background:#f0fdf4; border-left:4px solid #22c55e; padding:12px; margin:10px 0; border-radius:4px;">
          <strong>Total Deposit:</strong> NPR 70,000
        </div>

     

        <hr/>
        <h3>Payment Instructions</h3>
        <p>To complete your registration, please make the payment using the QR code provided in this email.</p>
        <p>Scan the QR code below and complete the payment.</p>

        <div style="text-align:center; margin:20px 0;">
          <img src="${qrCodeUrl}" width="300"/>
        </div>

        <p>
          <strong>IMPORTANT:</strong><br/>
          After making the payment, kindly <b>reply to this email</b> with a copy or screenshot of your payment slip for confirmation.
        </p>
        <p>Once the payment is verified, your registration will be officially confirmed.</p>





        <hr/>
        <p> Warm Regards,<br/>NSFL Organizing Team</p>
      </div>
    </body>
  </html>
  `

    const text = `
NSFL 2026 Team Registration

School: ${data.schoolName}
Club: ${data.clubName}

Amount: NPR 60,000

After payment, reply to this email with payment screenshot.
`

    await transporter.sendMail({
        from: `NSFL Registration <${EMAIL_USER}>`,
        to: data.contactEmail,
        cc: ADMIN_EMAIL,        // 👈 admin in same thread
        replyTo: ADMIN_EMAIL,   // 👈 replies go to admin
        subject,
        html,
        text,
    })

    console.log('✅ Registration email sent to user + admin in same thread')
}
