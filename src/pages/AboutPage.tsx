import { Link } from "react-router-dom";
import { ArrowRight, Send } from "lucide-react";

export default function AboutPage() {
	return (
		<div
			className="min-h-screen bg-white"
			style={{ background: "var(--white)" }}
		>
			{/* Header / Hero */}
			<div
				className="pt-28 lg:pt-36 pb-16 lg:pb-20"
				style={{
					background: "var(--paper)",
					borderBottom: "1px solid var(--ash-light)",
				}}
			>
				<div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
					<p
						className="text-[10px] uppercase tracking-[0.3em] mb-4"
						style={{ fontFamily: "var(--font-body)", color: "var(--ash)" }}
					>
						Artist Profile
					</p>
					<h1
						style={{
							fontFamily: "var(--font-display)",
							fontWeight: 300,
							fontSize: "clamp(2.4rem, 6vw, 4.5rem)",
							color: "var(--ink)",
							lineHeight: 0.95,
						}}
					>
						Collins Omeke
					</h1>
					<p
						className="mt-3 text-sm uppercase tracking-[0.2em]"
						style={{
							fontFamily: "var(--font-body)",
							fontWeight: 400,
							color: "var(--ash-dark)",
						}}
					>
						Artist &amp; Concept Creator
					</p>
				</div>
			</div>

			{/* Main Content */}
			<div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
				<div
					className="space-y-10 text-base lg:text-lg leading-relaxed font-light"
					style={{ color: "var(--ink-deep)", fontFamily: "var(--font-body)" }}
				>
					<p
						className="text-xl lg:text-2xl leading-normal font-normal"
						style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
					>
						I am a multidisciplinary visual artist and concept creator working
						at the intersection of fine art, street culture, and visual
						storytelling. My work explores identity, consciousness, solitude,
						ambition, and the inner life of the modern human.
					</p>

					<div
						className="my-12 p-8 lg:p-12 rounded-xl"
						style={{
							background: "var(--paper)",
							borderLeft: "3px solid var(--ink)",
						}}
					>
						<p
							className="text-sm uppercase tracking-[0.2em] mb-3"
							style={{ color: "var(--ash-dark)", fontWeight: 500 }}
						>
							The Helmet
						</p>
						<p className="leading-relaxed" style={{ color: "var(--ink)" }}>
							At the center of my practice is a recurring anonymous figure
							wearing an astronaut helmet. This character is not a person, but a
							state of mind — a symbol of introspection, detachment, curiosity,
							and the quiet distance we often feel from the world and from
							ourselves. By hiding the face, I invite the viewer to step into
							the figure and project their own thoughts, emotions, and
							experiences into the scene.
						</p>
					</div>

					<p>
						My visual language blends surrealism, minimalism, and narrative
						symbolism. I transform ordinary moments — working, waiting, walking,
						creating — into cinematic, contemplative images that feel both
						simple and psychologically loaded.
					</p>

					<blockquote
						className="py-6 border-y my-10 italic text-2xl lg:text-3xl"
						style={{
							borderColor: "var(--ash-light)",
							fontFamily: "var(--font-display)",
							color: "var(--ink)",
						}}
					>
						"Rather than explaining things, I prefer to create spaces for
						reflection."
					</blockquote>

					<p>
						My work moves fluidly between conceptual art, illustration, design,
						and street-influenced visuals. Whether for galleries, brands, or
						personal projects, my goal is always the same: to create images that
						feel quiet, honest, and mentally resonant — work that lingers in the
						viewer’s mind rather than shouting for attention.
					</p>

					<div
						className="pt-8 border-t"
						style={{ borderColor: "var(--ash-light)" }}
					>
						<p
							className="text-xl font-medium tracking-tight"
							style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
						>
							I don’t make art to give answers.
						</p>
						<p
							className="text-xl font-medium tracking-tight"
							style={{
								fontFamily: "var(--font-display)",
								color: "var(--ash-dark)",
							}}
						>
							I make art to make people think, pause, and feel.
						</p>
					</div>
				</div>

				{/* Navigation CTAs */}
				<div
					className="mt-16 pt-12 border-t flex flex-col sm:flex-row items-center justify-between gap-6"
					style={{ borderColor: "var(--ash-light)" }}
				>
					<Link
						to="/shop"
						className="inline-flex items-center gap-3 px-8 py-4 text-xs uppercase tracking-[0.15em] transition-opacity duration-300 hover:opacity-70"
						style={{
							fontFamily: "var(--font-body)",
							fontWeight: 500,
							background: "var(--ink)",
							color: "var(--white)",
						}}
					>
						Explore Available Works
						<ArrowRight className="w-4 h-4" strokeWidth={1.5} />
					</Link>
					<Link
						to="/commissions"
						className="inline-flex items-center gap-2 text-sm transition-opacity duration-300 hover:opacity-60"
						style={{
							fontFamily: "var(--font-body)",
							fontWeight: 400,
							color: "var(--ink)",
							borderBottom: "1px solid var(--ink)",
							paddingBottom: "2px",
						}}
					>
						Learn About Commissions
						<Send className="w-3.5 h-3.5" strokeWidth={1.5} />
					</Link>
				</div>
			</div>
		</div>
	);
}
