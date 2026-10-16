import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import HeroBanner from "../components/HeroBanner";
import ProductCard from "../components/ProductCard";
import { useProductStore } from "../store/productStore";

const categories = [
	{
		name: "Paintings",
		label: "Original Paintings",
		sub: "One of a kind. Signed and dated.",
		path: "/shop?category=Paintings",
		image:
			"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=600&q=75&fm=webp",
	},
	{
		name: "Prints",
		label: "Limited Prints",
		sub: "Numbered editions. Archival quality.",
		path: "/shop?category=Prints",
		image:
			"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=75&fm=webp",
	},
	{
		name: "Playground",
		label: "Objects & Playground",
		sub: "Studio essentials. Made well.",
		path: "/shop?category=Playground",
		image:
			"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=75&fm=webp",
	},
];

export default function HomePage() {
	const products = useProductStore((s) => s.products);
	const initializeData = useProductStore((s) => s.initializeData);

	useEffect(() => {
		initializeData();
	}, [initializeData]);

	const featuredProducts = useMemo(
		() =>
			products.filter((p) => p.featured && p.status !== "sold-out").slice(0, 4),
		[products],
	);

	const recentProducts = useMemo(() => products.slice(0, 8), [products]);

	return (
		<div className="min-h-screen" style={{ background: "var(--paper)" }}>
			<HeroBanner />

			{/* ── Category Row ── */}
			<section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-10">
				<div className="flex flex-col md:flex-row justify-between items-left mb-12 gap-4">
					<div>
						<p
							className="text-[10px] uppercase tracking-[0.25em] mb-3"
							style={{ fontFamily: "var(--font-body)", color: "var(--ash)" }}
						>
							Browse by Type
						</p>
						<h2
							style={{
								fontFamily: "var(--font-display)",
								fontWeight: 300,
								fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
								color: "var(--ink)",
								lineHeight: 1,
							}}
						>
							What are you looking for?
						</h2>
					</div>
					<Link
						to="/shop"
						className="group inline-flex items-center gap-2 text-sm transition-opacity duration-300 hover:opacity-60"
						style={{
							fontFamily: "var(--font-body)",
							fontWeight: 400,
							color: "var(--ash)",
							borderBottom: "1px solid var(--ash-light)",
							paddingBottom: "2px",
							whiteSpace: "nowrap",
						}}
					>
						View All
						<ArrowRight
							className="w-3.5 h-3.5 transition-transform duration-400 group-hover:translate-x-1"
							strokeWidth={1.5}
						/>
					</Link>
				</div>

				{/* Editorial 3-col category grid — intentionally asymmetric */}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
					{categories.map((cat, i) => (
						<Link
							key={cat.name}
							to={cat.path}
							id={`category-${cat.name.toLowerCase()}`}
							className="group relative overflow-hidden img-zoom rounded-xl"
							style={{
								aspectRatio: i === 0 ? "3/4" : i === 1 ? "3/4" : "3/4",
								background: "var(--ink)",
								display: "block",
								borderRadius: "12px",
								boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.12), 0 4px 10px -2px rgba(0, 0, 0, 0.05)",
							}}
						>
							<img
								src={cat.image}
								alt={cat.label}
								className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 group-hover:opacity-60"
								style={{ opacity: 0.55 }}
							/>
							<div
								className="absolute inset-0"
								style={{
									background:
										"linear-gradient(to top, var(--ink) 20%, transparent 70%)",
								}}
							/>
							<div className="absolute inset-x-0 bottom-0 p-7">
								<p
									className="text-[9px] uppercase tracking-[0.2em] mb-2"
									style={{
										fontFamily: "var(--font-body)",
										color: "var(--ash)",
									}}
								>
									{cat.sub}
								</p>
								<h3
									className="flex items-end gap-3"
									style={{
										fontFamily: "var(--font-display)",
										fontWeight: 300,
										fontSize: "1.75rem",
										color: "var(--white)",
										lineHeight: 1,
									}}
								>
									{cat.label}
									<ArrowRight
										className="w-4 h-4 mb-0.5 opacity-0 group-hover:opacity-100 transition-all duration-400 group-hover:translate-x-1"
										strokeWidth={1.5}
										style={{ color: "var(--white)" }}
									/>
								</h3>
							</div>
						</Link>
					))}
				</div>
			</section>

			{/* ── Featured Works ── */}
			{featuredProducts.length > 0 && (
				<section
					style={{
						background: "var(--white)",
						// borderTop: "1px solid var(--ash-light)",
						// borderBottom: "1px solid var(--ash-light)",
					}}
				>
					<div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-10">
						<div className="flex flex-col md:flex-row justify-between items-left mb-14 gap-4">
							<div>
								<p
									className="text-[10px] uppercase tracking-[0.25em] mb-3"
									style={{
										fontFamily: "var(--font-body)",
										color: "var(--ash)",
									}}
								>
									Curated
								</p>
								<h2
									style={{
										fontFamily: "var(--font-display)",
										fontWeight: 300,
										fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
										color: "var(--ink)",
										lineHeight: 1,
									}}
								>
									Featured Works
								</h2>
							</div>
							<Link
								to="/shop"
								className="group inline-flex items-center gap-2 text-sm transition-opacity duration-300 hover:opacity-60"
								style={{
									fontFamily: "var(--font-body)",
									fontWeight: 400,
									color: "var(--ash)",
									borderBottom: "1px solid var(--ash-light)",
									paddingBottom: "2px",
								}}
							>
								See All Works
								<ArrowRight
									className="w-3.5 h-3.5 transition-transform duration-400 group-hover:translate-x-1"
									strokeWidth={1.5}
								/>
							</Link>
						</div>
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
							{featuredProducts.map((product) => (
								<div key={product.id} className="h-full flex flex-col" style={{ background: "var(--white)" }}>
									<ProductCard product={product} />
								</div>
							))}
						</div>
					</div>
				</section>
			)}

			{/* ── Studio Statement ── */}
			<section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-10">
				<div className="max-w-3xl mx-auto text-center">
					<p
						className="text-[10px] uppercase tracking-[0.3em] mb-8"
						style={{ fontFamily: "var(--font-body)", color: "var(--ash)" }}
					>
						The Studio
					</p>
					<blockquote
						style={{
							fontFamily: "var(--font-display)",
							fontWeight: 300,
							fontSize: "clamp(1.6rem, 4vw, 2.5rem)",
							color: "var(--ink)",
							lineHeight: 1.2,
							fontStyle: "italic",
							letterSpacing: "-0.01em",
						}}
					>
						"Each piece becomes a reflection of an inner journey, capturing the
						invisible conversations we have with ourselves as we grow and
						change"
					</blockquote>
					<p
						className="mt-8 text-sm"
						style={{
							fontFamily: "var(--font-body)",
							fontWeight: 300,
							color: "var(--ash)",
						}}
					>
						— Trippy Studio, Lagos
					</p>
				</div>
			</section>

			{/* ── All Works Grid ── */}
			<section className="bg-white">
				<div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-10">
					<div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-4">
						<div>
							<p
								className="text-[10px] uppercase tracking-[0.25em] mb-3"
								style={{ fontFamily: "var(--font-body)", color: "var(--ash)" }}
							>
								Inventory
							</p>
							<h2
								style={{
									fontFamily: "var(--font-display)",
									fontWeight: 300,
									fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
									color: "var(--ink)",
									lineHeight: 1,
								}}
							>
								Available Now
							</h2>
						</div>
						<Link
							to="/shop"
							id="view-all-works-btn"
							className="inline-flex items-center gap-3 px-7 py-3.5 text-xs uppercase tracking-[0.15em] group transition-opacity duration-300 hover:opacity-70"
							style={{
								fontFamily: "var(--font-body)",
								fontWeight: 500,
								background: "var(--ink)",
								color: "var(--white)",
								letterSpacing: "0.15em",
							}}
						>
							Shop All Works
							<ArrowRight
								className="w-3.5 h-3.5 transition-transform duration-400 group-hover:translate-x-1"
								strokeWidth={1.5}
							/>
						</Link>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
						{recentProducts.map((product) => (
							<div key={product.id} className="h-full flex flex-col" style={{ background: "var(--white)" }}>
								<ProductCard product={product} />
							</div>
						))}
					</div>
				</div>
			</section>

			{/* ── WhatsApp CTA ── */}
			<section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-20 lg:pb-28">
				<div
					className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10 px-10 py-14 lg:px-16 lg:py-16"
					style={{ background: "var(--ink)" }}
				>
					<div className="max-w-lg">
						<p
							className="text-[10px] uppercase tracking-[0.25em] mb-4"
							style={{
								fontFamily: "var(--font-body)",
								color: "var(--ash-dark)",
							}}
						>
							Commission or Enquire
						</p>
						<h2
							style={{
								fontFamily: "var(--font-display)",
								fontWeight: 300,
								fontSize: "clamp(1.6rem, 4vw, 2.6rem)",
								color: "var(--white)",
								lineHeight: 1.1,
							}}
						>
							Something specific in mind? Let's talk.
						</h2>
					</div>
					<a
						href="https://wa.me/2348012345678"
						target="_blank"
						rel="noopener noreferrer"
						id="whatsapp-cta-btn"
						className="flex-shrink-0 inline-flex items-center gap-3 px-8 py-4 text-xs uppercase tracking-[0.15em] group transition-colors duration-400"
						style={{
							fontFamily: "var(--font-body)",
							fontWeight: 500,
							background: "var(--white)",
							color: "var(--ink)",
							letterSpacing: "0.15em",
						}}
					>
						WhatsApp Us
						<ArrowRight
							className="w-4 h-4 transition-transform duration-400 group-hover:translate-x-1"
							strokeWidth={1.5}
						/>
					</a>
				</div>
			</section>
		</div>
	);
}
