export type Testimonial = {
  id: string
  name: string
  city: string
  rating: number
  quote: string
  service: string
  initials: string
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Fabian K.',
    city: 'Koblenz',
    rating: 5,
    quote:
      'Ich bin positiv überrascht — das merkt man so geil! Übertrieben geil, vielen Dank! Kann ich nur weiterempfehlen.',
    service: 'Stage 1 Chiptuning',
    initials: 'FK',
  },
  {
    id: 't2',
    name: 'E.K.',
    city: 'Koblenz',
    rating: 5,
    quote:
      'Man merkt den Unterschied sofort. Der Wagen spricht schnell an, ist spritzig und zügig. Gute Arbeit, bin positiv überrascht.',
    service: 'Stage 2 Tuning',
    initials: 'EK',
  },
  {
    id: 't3',
    name: 'Maik S.',
    city: 'Koblenz',
    rating: 5,
    quote:
      'Alles hat perfekt funktioniert — vom ersten Treffen bis zur Abholung. Unkomplizierte Beratung. Mein Vertrauen habt ihr!',
    service: 'Chiptuning',
    initials: 'MS',
  },
  {
    id: 't4',
    name: 'Michael B.',
    city: 'Hamburg',
    rating: 5,
    quote:
      'Habe meinen Passat B8 2.0 TDI chipen lassen — Stage 1+. Das Auto läuft wie die Sau. Top Arbeit, bin mehr als zufrieden!',
    service: 'VW Chiptuning Stage 1+',
    initials: 'MB',
  },
  {
    id: 't5',
    name: 'Thomas R.',
    city: 'Koblenz',
    rating: 5,
    quote:
      'Wer spürbar mehr Leistung braucht und eine 1A-Beratung möchte, ist aufgefordert AE Performance aufzusuchen. Super Preis-Leistung.',
    service: 'Mercedes Chiptuning',
    initials: 'TR',
  },
  {
    id: 't6',
    name: 'Markus F.',
    city: 'Bonn',
    rating: 5,
    quote:
      'War anfangs skeptisch, aber die Ergebnisse auf dem Prüfstand haben mich überzeugt. Exakt das, was versprochen wurde.',
    service: 'Leistungsmessung + Stage 1',
    initials: 'MF',
  },
  {
    id: 't7',
    name: 'Alex D.',
    city: 'Trier',
    rating: 5,
    quote:
      'DSG-Optimierung am Audi A4 — Schaltverhalten ist jetzt komplett anders. Spürbar direkter, macht viel mehr Spaß.',
    service: 'DSG-Optimierung Audi',
    initials: 'AD',
  },
  {
    id: 't8',
    name: 'Sven K.',
    city: 'Mainz',
    rating: 5,
    quote:
      'Für mich gibt es nur eine Tuning-Firma in der Region: AE Performance. Professionell, ehrlich, fair. Danke nochmals!',
    service: 'BMW Chiptuning',
    initials: 'SK',
  },
  {
    id: 't9',
    name: 'Julia M.',
    city: 'Koblenz',
    rating: 5,
    quote:
      'ECO-Tuning am Diesel — tatsächlich weniger Verbrauch auf der Langstrecke. Freundliche Beratung, schnelle Abwicklung.',
    service: 'ECO-Tuning',
    initials: 'JM',
  },
]
