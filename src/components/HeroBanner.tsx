import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function HeroBanner() {
	return (
		<section
			className="relative min-h-screen flex flex-col justify-end overflow-hidden"
			style={{ background: "var(--ink)" }}
		>
			{/* Full-bleed background image with dark wash */}
			<div className="absolute inset-0">
				<img
					src="/images/bg.jpg"
					alt="Trippy — art in context"
					className="w-full h-full object-cover opacity-96"
					style={{ transition: "opacity 1.2s ease" }}
					decoding="async"
				/>
				{/* Gradient lift at bottom for text legibility */}
				<div
					className="absolute inset-0"
					style={{
						background:
							"linear-gradient(to top, var(--ink) 10%, transparent 72%)",
					}}
				/>
			</div>

			{/* Content — pinned to bottom left, editorial */}
			<div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 pb-16 lg:pb-24 pt-32 lg:pt-40">
				<div className="max-w-2xl">
					{/* Eyebrow */}
					{/* <p
						className="text-xs uppercase tracking-[0.3em] mb-8 animate-fade-up"
						style={{ color: "var(--ash)", fontFamily: "var(--font-body)" }}
					>
						Paintings · Prints · Playground
					</p> */}

					{/* Headline */}
					<h1
						className="mb-8 animate-fade-up delay-100"
						style={{
							fontFamily: "var(--font-display)",
							fontWeight: 400,
							fontSize: "clamp(.7rem, 8vw, 3.7rem)",
							lineHeight: "0.15",
							color: "var(--white)",
							letterSpacing: "-0.02em",
						}}
					>
						The mind behind the helmet.
					</h1>

					{/* Body */}
					<p
						className="mb-6 max-w-md animate-fade-up delay-200"
						style={{
							fontFamily: "var(--font-body)",
							fontWeight: 300,
							fontSize: "1rem",
							lineHeight: "1.7",
							color: "var(--ash)",
						}}
					>
						Original paintings, limited-edition prints, and carefully made
						objects from the Trippy studio. Each work is singular. Nothing is
						made in excess.
					</p>

					{/* CTAs */}
					<div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-fade-up delay-300">
						<Link
							to="/shop"
							id="hero-shop-btn"
							className="group inline-flex items-center gap-3 px-8 py-4 text-sm transition-all duration-500 rounded-md"
							style={{
								background: "var(--white)",
								color: "var(--ink)",
								fontFamily: "var(--font-body)",
								fontWeight: 500,
								letterSpacing: "0.04em",
								borderRadius: "8px",
								boxShadow: "0 8px 24px -4px rgba(0, 0, 0, 0.4)",
							}}
						>
							View Collection
							<ArrowRight
								className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1"
								strokeWidth={1.5}
							/>
						</Link>
						<Link
							to="/shop?category=Paintings"
							className="inline-flex items-center gap-2 text-sm transition-opacity duration-300 hover:opacity-60"
							style={{
								color: "var(--ash-light)",
								fontFamily: "var(--font-body)",
								fontWeight: 300,
								letterSpacing: "0.04em",
								borderBottom: "1px solid var(--ash-dark)",
								paddingBottom: "2px",
							}}
						>
							Original Paintings
						</Link>
					</div>
				</div>
			</div>

			{/* Stats row — bottom right */}
			<div className="absolute bottom-8 right-5 sm:right-8 lg:right-12 z-10 hidden sm:flex gap-10 animate-fade-up delay-500">
				{[
					{ figure: "3+", label: "Years" },
					{ figure: "40+", label: "Originals" },
					{ figure: "150+", label: "Collectors" },
				].map((s) => (
					<div key={s.label} className="text-right">
						<p
							style={{
								fontFamily: "var(--font-display)",
								fontSize: "1.75rem",
								fontWeight: 300,
								color: "var(--white)",
								lineHeight: 1,
							}}
						>
							{s.figure}
						</p>
						<p
							style={{
								fontFamily: "var(--font-body)",
								fontSize: "0.65rem",
								letterSpacing: "0.2em",
								color: "var(--ash)",
								textTransform: "uppercase",
								marginTop: "4px",
							}}
						>
							{s.label}
						</p>
					</div>
				))}
			</div>
		</section>
	);
}
