import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const progressBar = document.querySelector(".scroll-progress");
const homeHero = document.querySelector(".hero");
const pageHeader = document.querySelector(".page-header, .page-hero");
const revealItems = gsap.utils.toArray(".reveal");

const media = gsap.matchMedia();

media.add(
	{
		reducedMotion: "(prefers-reduced-motion: reduce)",
		mobile: "(max-width: 760px)",
	},
	(context) => {
		const { reducedMotion, mobile } = context.conditions;

		if (progressBar) {
			gsap.set(progressBar, { scaleX: 0, transformOrigin: "left center" });
			gsap.to(progressBar, {
				scaleX: 1,
				ease: "none",
				scrollTrigger: {
					trigger: document.documentElement,
					start: "top top",
					end: () => `+=${Math.max(ScrollTrigger.maxScroll(window), 1)}`,
					scrub: true,
					invalidateOnRefresh: true,
				},
			});
		}

		if (reducedMotion) return;

		if (homeHero) {
			const eyebrow = homeHero.querySelector(".hero-eyebrow");
			const heading = homeHero.querySelector("h1");
			const description = homeHero.querySelector(".hero-copy");
			const button = homeHero.querySelector(".button");
			gsap
				.timeline({ defaults: { ease: "power2.out" } })
				.from(eyebrow, { autoAlpha: 0, y: mobile ? 12 : 20, duration: 0.45 })
				.from(heading, { autoAlpha: 0, y: mobile ? 16 : 28, duration: 0.65 }, "-=0.15")
				.from(description, { autoAlpha: 0, y: 16, duration: 0.45 }, "-=0.25")
				.from(button, { autoAlpha: 0, y: 12, duration: 0.4 }, "-=0.2");
		}

		if (pageHeader) {
			const eyebrow = pageHeader.querySelector(".page-eyebrow");
			const heading = pageHeader.querySelector("h1");
			const description = pageHeader.querySelector(".page-description");
			gsap
				.timeline({ defaults: { ease: "power2.out" } })
				.from(eyebrow, {
					autoAlpha: 0,
					y: mobile ? 10 : 18,
					duration: 0.4,
				})
				.from(heading, {
					autoAlpha: 0,
					y: mobile ? 16 : 26,
					duration: 0.55,
				}, "-=0.15")
				.from(description, {
					autoAlpha: 0,
					y: 12,
					duration: 0.4,
				}, "-=0.2");
		}

		revealItems.forEach((element) => {
			gsap.from(element, {
				autoAlpha: 0,
				y: mobile ? 14 : 24,
				scale: 0.98,
				duration: 0.55,
				ease: "power2.out",
				scrollTrigger: {
					trigger: element,
					start: "top 88%",
					once: true,
				},
			});
		});

	},
);

window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
