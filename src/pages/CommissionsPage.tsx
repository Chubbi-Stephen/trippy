import { Send } from "lucide-react";

export default function CommissionsPage() {
	return (
		<div
			className="min-h-screen bg-white"
			style={{ background: "var(--white)" }}
		>
			{/* Header */}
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
						Custom Work &amp; Collaborations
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
						Commissions
					</h1>
					<p
						className="mt-3 text-sm uppercase tracking-[0.2em]"
						style={{
							fontFamily: "var(--font-body)",
							fontWeight: 400,
							color: "var(--ash-dark)",
						}}
					>
						Transforming Ideas into Unforgettable Visual Stories
					</p>
				</div>
			</div>

			{/* Content */}
			<div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-10">
				<div
					className="space-y-10 text-base lg:text-lg leading-relaxed font-light"
					style={{ color: "var(--ink-deep)", fontFamily: "var(--font-body)" }}
				>
					<p
						className="text-xl lg:text-2xl leading-normal font-normal"
						style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
					>
						Every project begins with an idea and ends as a story told through
						bold, surreal visuals. My work explores themes of curiosity,
						identity, growth, and imagination, often through my signature
						astronaut character and dreamlike compositions.
					</p>

					<div
						className="p-8 lg:p-12 rounded-xl border my-10"
						style={{
							borderColor: "var(--ash-light)",
							background: "var(--white)",
						}}
					>
						<h2
							className="text-xl mb-6 font-medium"
							style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
						>
							What I Create
						</h2>
						<ul
							className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-normal"
							style={{ color: "var(--ink)" }}
						>
							{[
								"Album Covers",
								"Book Covers",
								"Limited Edition Posters",
								"Merchandise & Apparel",
								"Brand Visuals",
								"Editorial Features",
								"Personal Fine Art Commissions",
								"Creative Direction & Concepts",
							].map((item) => (
								<li
									key={item}
									className="flex items-center gap-3 py-2 border-b"
									style={{ borderColor: "var(--paper)" }}
								>
									<span
										className="w-1.5 h-1.5 rounded-full"
										style={{ background: "var(--ink)" }}
									/>
									{item}
								</li>
							))}
						</ul>
					</div>

					<p>
						Whether you have a fully developed concept or just a rough idea,
						I’ll collaborate with you to transform it into a unique piece that
						captures your vision while staying true to my artistic style.
					</p>

					<p>
						Each commission is original, thoughtfully crafted, and tailored to
						make a lasting impression. If you’re looking for artwork that feels
						distinctive, emotional, and visually striking, let’s create
						something unforgettable together.
					</p>
				</div>

				{/* CTA Section */}
				<div
					className="mt-16 p-10 lg:p-14 text-center rounded-2xl"
					style={{ background: "var(--ink)" }}
				>
					<p
						className="text-[10px] uppercase tracking-[0.25em] mb-4"
						style={{ color: "var(--ash-dark)", fontFamily: "var(--font-body)" }}
					>
						Ready to Start?
					</p>
					<h3
						className="text-2xl lg:text-3xl mb-6 font-light"
						style={{ fontFamily: "var(--font-display)", color: "var(--white)" }}
					>
						Let's create something unforgettable together.
					</h3>
					<a
						href="https://wa.me/2348012345678?text=Hello%20Collins,%20I'd%20like%20to%20discuss%20a%20commission"
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-3 px-8 py-4 text-xs uppercase tracking-[0.15em] transition-opacity duration-300 hover:opacity-80"
						style={{
							fontFamily: "var(--font-body)",
							fontWeight: 500,
							background: "var(--white)",
							color: "var(--ink)",
							borderRadius: "4px",
						}}
					>
						Discuss a Commission on WhatsApp
						<Send className="w-4 h-4" strokeWidth={1.5} />
					</a>
				</div>
			</div>
		</div>
	);
}
