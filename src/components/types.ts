export interface Dictionary {
  nav: {
    home: string
    about: string
    services: string
    portfolio: string
    testimonials: string
    contact: string
  }
  hero: {
    greeting: string
    name: string
    title: string
    subtitle: string
    cta: string
    contact: string
  }
  about: {
    title: string
    subtitle: string
    description: string
    years: string
    projects: string
    clients: string
  }
  services: {
    title: string
    subtitle: string
    items: { title: string; desc: string }[]
  }
  portfolio: {
    title: string
    subtitle: string
    visit: string
  }
  testimonials: {
    title: string
    subtitle: string
    submitTitle: string
    nameLabel: string
    serviceLabel: string
    reviewLabel: string
    ratingLabel: string
    submitBtn: string
    successMsg: string
  }
  contact: {
    title: string
    subtitle: string
    name: string
    email: string
    message: string
    send: string
    success: string
  }
  footer: {
    rights: string
  }
}
