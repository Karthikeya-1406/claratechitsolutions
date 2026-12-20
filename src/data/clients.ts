/** A client shown on the "Global presence" map. Logos are in public/clients. */
export type Client = {
  id: string
  name: string
  logo: string
  /** The logo is a 2:1 rectangle; the others are square */
  wide?: true
  /** Town or branch, shown under the name */
  city: string
  /** Latitude, longitude. null: location not known yet, so it isn't put on the map. */
  at: [number, number] | null
}

/** Clients per country; the keys are the region ids used on the About page. */
export const CLIENTS: Record<string, { country: string; list: Client[] }> = {
  india: {
    country: 'India',
    list: [
      { id: 'vayuputra', name: 'Vayuputra Water Tank Cleaning Solutions', logo: 'vayuputra-water-tank-cleaning', city: 'Hyderabad', at: [17.3995, 78.3695] },
      { id: 'spaceoak', name: 'Spaceoak Interior Designs', logo: 'spaceoak-interior-designs', wide: true, city: 'Hyderabad', at: [17.358, 78.38] },
      { id: 'am-growth', name: 'AM Growth Partners', logo: 'am-growth-partners', city: 'Hyderabad', at: [17.4483, 78.3915] },
      { id: 'ccc-hyderabad', name: 'Chickmaglore Coffee Cafe', logo: 'ccc-birthland-of-coffee', city: 'Hyderabad', at: [17.4235, 78.4115] },
      { id: 'eti9', name: 'ETI9 Gastro Hospital', logo: 'eti-9-clinics', wide: true, city: 'Hyderabad', at: [17.41, 78.399] },
      { id: 'gemraksha', name: 'Gemraksha Jewelleries', logo: 'gemraksha', city: 'India', at: null },
      { id: 'ccc-bengaluru', name: 'Chickmaglore Coffee Cafe', logo: 'ccc-birthland-of-coffee', city: 'Bengaluru', at: [12.8875, 77.6015] },
      { id: 'maatrusri', name: 'Maatrusri Hospital', logo: 'maatrusri-hospital', city: 'Kamareddy', at: [18.32792990324188, 78.34181196628612] },
      { id: 'bhavitha', name: 'Bhavitha High School', logo: 'bhavitha-high-school', wide: true, city: 'Kamareddy', at: [18.31106855060421, 78.34094126351677] },
      { id: 'vyshnavi', name: 'Vyshnavi Besan', logo: 'vyshnavi-besan', wide: true, city: 'Kamareddy', at: [18.32263780698242, 78.34037884233715] },
      { id: 'veda', name: 'Veda Gastro', logo: 'veda-gastro-hospital', wide: true, city: 'Kamareddy', at: [18.326300045559798, 78.3387530570576] },
      { id: 'be-toppers', name: 'Vivekananda’s Be Toppers', logo: 'vivekanandas-be-toppers-school', city: 'Kamareddy', at: [18.320459313316228, 78.32969211733818] },
      { id: 'spring-fields', name: 'Spring Fields High School', logo: 'spring-fields-high-school', wide: true, city: 'Kamareddy', at: [18.424633267429904, 78.22327306059049] },
      { id: 'maheshwari', name: 'Maheshwari Interiors', logo: 'maheshwari-constructions', wide: true, city: 'Nizamabad', at: [18.672, 78.094] },
    ],
  },
  usa: {
    country: 'USA',
    list: [
      { id: 'hsm-frisco', name: 'Hyderabadi Spicy Matka', logo: 'spicy-matka-frisco', city: 'Frisco', at: [33.1507, -96.8236] },
      { id: 'hsm-san-antonio', name: 'Hyderabadi Spicy Matka', logo: 'spicy-matka-san-antonio', city: 'San Antonio', at: [29.4241, -98.4936] },
      { id: 'hsm-leander', name: 'Hyderabadi Spicy Matka', logo: 'spicy-matka-leander', city: 'Leander', at: [30.5787, -97.8531] },
      { id: 'nasta-davis-ranch', name: 'Nasta Indian Food Truck', logo: 'nasta', city: 'Davis Ranch', at: [30.4475, -98.6119] },
      { id: 'kavi', name: 'Kavi Consulting Inc.', logo: 'kavi-consulting', wide: true, city: 'Houston', at: [29.7375, -95.6445] },
      { id: 'tod', name: 'TOD Realty Group', logo: 'tod-realty-group', city: 'Katy', at: [29.71742288702621, -95.84720993370975] },
    ],
  },
  uk: {
    country: 'UK',
    list: [
      { id: 'yummy-dosa', name: 'Yummy Dosa', logo: 'yummy-dosa', city: 'Northamptonshire', at: [52.4408, -0.489] },
      { id: 'spice-darbar', name: 'Spice Darbar', logo: 'spice-darbar', wide: true, city: 'Leicester', at: [52.626907, -1.117454] },
      { id: 'namo-foods', name: 'Namo Foods', logo: 'namo-foods', city: 'Bedford', at: [52.1373, -0.4707] },
      { id: 'crispy-dosa', name: 'Crispy Dosa', logo: 'crispy-dosa', wide: true, city: 'Bedford', at: [52.1364, -0.4666] },
      { id: 'regina', name: 'Regina Margherita Pizzeria', logo: 'regina-margherita-pizzeria', city: 'Watford', at: [51.66510847370717, -0.39945541164475334] },
      { id: 'cnc', name: 'CNC Bespoke Designs', logo: 'cnc-bespoke-designs', city: 'Hounslow', at: [51.468, -0.361] },
      { id: 'jag', name: 'JAG Builders', logo: 'jag-buildings', city: 'Newcastle upon Tyne', at: [54.974964604846036, -1.6540584488213586] },
    ],
  },
}
