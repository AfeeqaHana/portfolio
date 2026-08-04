import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register once, shared across the app.
gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }
