import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { vorname, nachname, email, telefon, fahrzeug, service, nachricht, dsgvo } = body

    if (!vorname || !nachname || !email || !dsgvo) {
      return NextResponse.json({ error: 'Pflichtfelder fehlen.' }, { status: 400 })
    }

    // TODO: Integrate Resend when API key is available
    // import { Resend } from 'resend'
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({ ... })

    const emailContent = `
Neue Anfrage von AE Performance Website

Name: ${vorname} ${nachname}
E-Mail: ${email}
Telefon: ${telefon || '–'}
Fahrzeug: ${fahrzeug || '–'}
Gewünschte Leistung: ${service || '–'}

Nachricht:
${nachricht || '–'}
    `.trim()

    console.log('Contact form submission:', emailContent)

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Contact form error:', err)
    return NextResponse.json({ error: 'Interner Fehler.' }, { status: 500 })
  }
}
