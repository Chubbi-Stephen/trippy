import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { Product } from "../types";
import { useCartStore } from "../store/cartStore";
import { formatCurrency, getEffectivePrice } from "../utils/helpers";
import toast from "react-hot-toast";

interface ProductCardProps {
	product: Product;
}

const STATUS_LABELS: Record<Product["status"], string> = {
	"now-selling": "Available",
	discount: "On Offer",
	"sold-out": "Sold Out",
};

export default function ProductCard({ product }: ProductCardProps) {
	const [added, setAdded] = useState(false);
	const [imgError, setImgError] = useState(false);
	const addItem = useCartStore((s) => s.addItem);
	const openCart = useCartStore((s) => s.openCart);

	const isSoldOut = product.status === "sold-out";
	const isDiscount = product.status === "discount";
	const effectivePrice = getEffectivePrice(product);

	const handleAddToCart = () => {
		if (isSoldOut) return;
		addItem(product);
		setAdded(true);
		toast.success(`${product.name} added to cart`, { icon: "🖼️" });
		setTimeout(() => setAdded(false), 1600);
	};

	return (
		<article
			className="group flex flex-col h-full"
			style={{ background: "var(--white)" }}
		>
			{/* Image block */}
			<div
				className="relative overflow-hidden img-zoom rounded-xl"
				style={{
					aspectRatio: "4/5",
					background: "var(--ash-light)",
					borderRadius: "12px",
					boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.12), 0 4px 10px -2px rgba(0, 0, 0, 0.05)",
				}}
			>
				{!imgError ? (
					<img
						src={product.image}
						alt={product.name}
						className="w-full h-full object-cover "
						style={{ transition: "transform 0.9s cubic-bezier(0.19,1,0.22,1)" }}
						onError={() => setImgError(true)}
						loading="lazy"
						decoding="async"
					/>
				) : (
					<div
						className="w-full h-full flex items-center justify-center"
						style={{ background: "var(--paper)" }}
					>
						<span style={{ fontSize: "3rem" }}>🖼️</span>
					</div>
				)}

				{/* Status badge — top left */}
				<div className="absolute top-3 left-3">
					<span
						className="px-2.5 py-1 text-[9px] uppercase tracking-[0.15em]"
						style={{
							fontFamily: "var(--font-body)",
							background: isSoldOut
								? "var(--ash-light)"
								: isDiscount
									? "var(--ink-deep)"
									: "var(--ink)",
							color: isSoldOut ? "var(--ash-dark)" : "var(--white)",
						}}
					>
						{STATUS_LABELS[product.status]}
					</span>
				</div>

				{/* Featured dot — top right */}
				{product.featured && (
					<div className="absolute top-3 right-3">
						<div
							className="w-2 h-2 rounded-full"
							style={{ background: "var(--white)" }}
							title="Featured work"
						/>
					</div>
				)}
			</div>

			{/* Content */}
			<div className="pt-4 flex flex-col flex-1">
				{/* Artist / category line */}
				<p
					className="text-[10px] uppercase tracking-[0.2em] mb-1.5"
					style={{
						fontFamily: "var(--font-body)",
						color: "var(--ash)",
						fontWeight: 400,
					}}
				>
					{product.artist} · {product.category}
				</p>

				{/* Title: Fixed 2.8rem top-aligned container */}
				<div className="h-[2.8rem] mb-1.5 flex items-start overflow-hidden">
					<h3
						className="line-clamp-2"
						style={{
							fontFamily: "var(--font-body)",
							fontWeight: 500,
							fontSize: "0.95rem",
							color: "var(--ink)",
							lineHeight: 1.35,
						}}
					>
						{product.name}
					</h3>
				</div>

				{/* Medium / dimensions: Fixed 1.25rem container */}
				<div className="h-5 mb-3 flex items-center overflow-hidden">
					<p
						className="text-[11px] line-clamp-1"
						style={{
							fontFamily: "var(--font-body)",
							color: "var(--ash)",
							fontStyle: "italic",
						}}
					>
						{[product.medium, product.dimensions].filter(Boolean).join(" — ") || "\u00A0"}
					</p>
				</div>

				{/* Price row: Fixed 1.75rem container */}
				<div className="h-7 flex items-baseline gap-2 mb-4 mt-auto">
					<span
						style={{
							fontFamily: "var(--font-body)",
							fontWeight: 600,
							fontSize: "1.15rem",
							color: "var(--ink)",
							lineHeight: 1,
						}}
					>
						{formatCurrency(effectivePrice)}
					</span>
					{isDiscount && (
						<span
							style={{
								fontFamily: "var(--font-body)",
								fontSize: "0.8rem",
								color: "var(--ash)",
								textDecoration: "line-through",
							}}
						>
							{formatCurrency(product.price)}
						</span>
					)}
				</div>

				{/* CTA */}
				<button
						id={`add-to-cart-${product.id}`}
						onClick={added ? openCart : handleAddToCart}
						disabled={isSoldOut}
						className="w-full flex items-center justify-center gap-2 py-3 text-xs uppercase tracking-[0.15em] transition-all duration-500 rounded-md"
						style={{
							fontFamily: "var(--font-body)",
							fontWeight: 500,
							background: added
								? "var(--ink-mid)"
								: isSoldOut
									? "var(--ash-light)"
									: "var(--ink)",
							color: isSoldOut ? "var(--ash)" : "var(--white)",
							cursor: isSoldOut ? "not-allowed" : "pointer",
							letterSpacing: "0.15em",
							borderRadius: "8px",
							boxShadow: isSoldOut
								? "none"
								: "0 6px 20px -2px rgba(0, 0, 0, 0.35), 0 2px 6px -1px rgba(0, 0, 0, 0.2)",
						}}
					>
						{added ? (
							<>
								<Check className="w-3.5 h-3.5" strokeWidth={2} />
								In Cart — View
							</>
						) : (
							<>
								{!isSoldOut && (
									<ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.5} />
								)}
								{isSoldOut ? "Sold Out" : "Add to Cart"}
							</>
						)}
					</button>
			</div>
		</article>
	);
}
