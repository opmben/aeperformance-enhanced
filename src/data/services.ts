export type ServiceCategory =
  | 'chiptuning'
  | 'eco'
  | 'getriebe'
  | 'abgasanlage'
  | 'codierung'
  | 'diagnose'
  | 'deaktivierung'
  | 'lkw-agrar'

export type Service = {
  id: string
  name: string
  description: string
  price: string
  category: ServiceCategory
  badge: string
  slug: string
  featured?: boolean
}

export const categoryColors: Record<ServiceCategory, string> = {
  chiptuning:    '#E8181E',
  eco:           '#22C55E',
  getriebe:      '#3B82F6',
  abgasanlage:   '#F97316',
  codierung:     '#A855F7',
  diagnose:      '#EAB308',
  deaktivierung: '#6B7280',
  'lkw-agrar':   '#78716C',
}

export const categoryLabels: Record<ServiceCategory, string> = {
  chiptuning:    'Chiptuning',
  eco:           'ECO',
  getriebe:      'Getriebe',
  abgasanlage:   'Abgasanlage',
  codierung:     'Codierung',
  diagnose:      'Diagnose',
  deaktivierung: 'Deaktivierung',
  'lkw-agrar':   'LKW & Agrar',
}

export const services: Service[] = [
  {
    id: 's1',
    name: 'Chiptuning Stage 1',
    description:
      'Softwareoptimierung ab Werk ohne Hardwareänderung. Bis zu +30% Leistung und +35% Drehmoment.',
    price: 'ab 299 €',
    category: 'chiptuning',
    badge: 'BESTSELLER',
    slug: 'chiptuning',
    featured: true,
  },
  {
    id: 's2',
    name: 'Chiptuning Stage 2',
    description:
      'Kombiniert mit Ansaug- und Abgasoptimierung für maximale Effektivität. Ideal nach Hardwareumbau.',
    price: 'ab 499 €',
    category: 'chiptuning',
    badge: 'EMPFOHLEN',
    slug: 'chiptuning',
    featured: true,
  },
  {
    id: 's3',
    name: 'Chiptuning Stage 3',
    description:
      'Volloptimierung mit neuen Motorkomponenten. Für Hochleistungsanwendungen im Motorsport-Bereich.',
    price: 'Auf Anfrage',
    category: 'chiptuning',
    badge: 'PREMIUM',
    slug: 'chiptuning',
  },
  {
    id: 's4',
    name: 'ECO-Tuning',
    description:
      'Mehr Effizienz, weniger Verbrauch. Bis zu 15% Kraftstoffersparnis ohne Leistungseinbußen.',
    price: 'ab 249 €',
    category: 'eco',
    badge: 'UMWELT',
    slug: 'eco-tuning',
    featured: true,
  },
  {
    id: 's5',
    name: 'DSG-Optimierung',
    description:
      'Perfektes Schaltverhalten für Audi, VW, Seat, Skoda. Schnellere Schaltvorgänge, bessere Response.',
    price: 'ab 199 €',
    category: 'getriebe',
    badge: 'VAG SPEZIAL',
    slug: 'dsg-optimierung',
  },
  {
    id: 's6',
    name: 'Mercedes Getriebeoptimierung',
    description:
      'Individuelle Abstimmung der 7G-Tronic und 9G-Tronic Getriebe für mehr Fahrdynamik.',
    price: 'ab 249 €',
    category: 'getriebe',
    badge: 'MERCEDES',
    slug: 'dsg-optimierung',
  },
  {
    id: 's7',
    name: 'BMW Getriebeoptimierung',
    description:
      'Optimierung der ZF-Automatik in BMW-Modellen. Sportlicheres Schaltprogramm, weniger Kriechverlust.',
    price: 'ab 249 €',
    category: 'getriebe',
    badge: 'BMW',
    slug: 'dsg-optimierung',
  },
  {
    id: 's8',
    name: 'Leistungsmessungen',
    description:
      'Mobiler Leistungsprüfstand — genaue Ermittlung von PS und Nm vor und nach dem Tuning.',
    price: 'ab 99 €',
    category: 'diagnose',
    badge: 'MESSTECHNIK',
    slug: 'leistungsmessungen',
    featured: true,
  },
  {
    id: 's9',
    name: 'Abgasanlagen',
    description:
      'Umbau auf Performance-Auspuff. Mehr Durchfluss, besserer Sound, optionales Soundmodul nachrüstbar.',
    price: 'Auf Anfrage',
    category: 'abgasanlage',
    badge: 'SOUND',
    slug: 'abgasanlagen',
  },
  {
    id: 's10',
    name: 'Downpipes',
    description:
      'Downpipe-Upgrade für spürbare Mehrleistung, verbesserten Turbo-Response und satten Klang.',
    price: 'Auf Anfrage',
    category: 'abgasanlage',
    badge: 'UPGRADE',
    slug: 'abgasanlagen',
  },
  {
    id: 's11',
    name: 'BMW & VAG Codierungen',
    description:
      'Freischaltung werksseitig gesperrter Funktionen. Komfortblinker, Sitzheizung, Video in Motion uvm.',
    price: 'ab 79 €',
    category: 'codierung',
    badge: 'SOFTWARE',
    slug: 'codierungen',
  },
  {
    id: 's12',
    name: 'Deaktivierungen (AGR / DPF / EGR)',
    description:
      'AGR-Ventil, DPF, Saugrohrklappen, Lambdasonde, Drallklappen — fachgerechte Softwaredeaktivierung.',
    price: 'Auf Anfrage',
    category: 'deaktivierung',
    badge: 'SPEZIALIST',
    slug: 'leistungen',
  },
]
