import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CustomEase } from 'gsap/CustomEase'

gsap.registerPlugin(ScrollTrigger, CustomEase)

CustomEase.create('liquidGlass', 'M0,0 C0.16,1 0.3,1 1,1')
CustomEase.create('opticalGlide', 'M0,0 C0.22,1 0.36,1 1,1')

ScrollTrigger.defaults({
  markers: false,
})

export { gsap, ScrollTrigger, CustomEase }
