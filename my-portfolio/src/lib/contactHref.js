import { createContext } from 'react'

// Where "Book a free 15-min call" goes while no calendar link is set: the
// contact form on this page if it has one ('#contact'), else the home page's.
export const ContactHref = createContext('/#contact')
