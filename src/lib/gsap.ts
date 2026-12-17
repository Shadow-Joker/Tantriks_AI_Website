import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Shared easing that matches DESIGN.md (cubic-bezier(.2,.8,.2,1)). */
export const EASE_OUT = 'power3.out';

export { gsap, ScrollTrigger, useGSAP };
