import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCartStore, selectCartCount } from "../store/cartStore";

export default function Navbar() {
	const [mobileOpen, setMobileOpen] = useState(false);
	const location = useLocation();
	const toggleCart = useCartStore((s) => s.toggleCart);
	const cartCount = useCartStore(selectCartCount);

	const navLinks = [
		{ name: "Home", path: "/" },
		{ name: "Shop", path: "/shop" },
		{ name: "Paintings", path: "/shop?category=Paintings" },
		{ name: "Prints", path: "/shop?category=Prints" },
		{ name: "Playground", path: "/shop?category=Playground" },
		{ name: "About", path: "/about" },
		{ name: "Commissions", path: "/commissions" },
	];

	// Auto-close mobile menu when navigating to a new route/location
	useEffect(() => {
		setMobileOpen(false);
	}, [location.pathname, location.search]);

	const isActive = (path: string) => {
		if (path === "/") return location.pathname === "/" && !location.search;
		if (path === "/shop")
			return location.pathname === "/shop" && !location.search;
		return location.pathname + location.search === path;
	};

	return (
		<nav
			className="fixed top-0 left-0 right-0 z-50"
			style={{
				borderBottom: "1px solid var(--ash-light)",
				background: "rgba(245,245,243,0.88)",
				backdropFilter: "blur(16px)",
				WebkitBackdropFilter: "blur(16px)",
			}}
		>
			<div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
				<div className="flex justify-between items-center h-16 lg:h-20">
					{/* Wordmark */}
					<Link
						to="/"
						onClick={() => setMobileOpen(false)}
						className="group flex flex-col leading-none"
						aria-label="Trippy — home"
					>
						<span
							className="text-2xl lg:text-3xl tracking-tight transition-opacity duration-300 group-hover:opacity-60"
							style={{
								fontFamily: "var(--font-display)",
								fontWeight: 500,
								color: "var(--ink)",
							}}
						>
							Trippy
						</span>
						<span
							className="text-[9px] uppercase tracking-[0.25em] mt-0.5"
							style={{
								fontFamily: "var(--font-body)",
								color: "var(--ash)",
								letterSpacing: "0.25em",
							}}
						>
							Art &amp; Objects
						</span>
					</Link>

					{/* Desktop Nav */}
					<div className="hidden lg:flex items-center gap-8">
						{navLinks.map((link) => (
							<Link
								key={link.path}
								to={link.path}
								className="text-sm transition-all duration-300"
								style={{
									fontFamily: "var(--font-body)",
									fontWeight: 400,
									color: isActive(link.path) ? "var(--ink)" : "var(--ash)",
									borderBottom: isActive(link.path)
										? "1px solid var(--ink)"
										: "1px solid transparent",
									paddingBottom: "2px",
									letterSpacing: "0.02em",
								}}
							>
								{link.name}
							</Link>
						))}
					</div>

					{/* Actions */}
					<div className="flex items-center gap-1 sm:gap-3">
						<button
							id="cart-toggle-btn"
							onClick={toggleCart}
							aria-label="Open cart"
							className="relative p-2 transition-opacity duration-300 hover:opacity-60"
							style={{ color: "var(--ink)" }}
						>
							<ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
							{cartCount > 0 && (
								<span
									className="absolute -top-0.5 -right-0.5 w-4 h-4 text-[9px] font-bold flex items-center justify-center rounded-full animate-scale-in"
									style={{
										background: "var(--ink)",
										color: "var(--white)",
										fontFamily: "var(--font-body)",
									}}
								>
									{cartCount > 9 ? "9+" : cartCount}
								</span>
							)}
						</button>

						{/* Mobile menu toggle */}
						<button
							onClick={() => setMobileOpen(!mobileOpen)}
							aria-label="Toggle menu"
							className="lg:hidden p-2 transition-opacity duration-300 hover:opacity-60"
							style={{ color: "var(--ink)" }}
						>
							{mobileOpen ? (
								<X className="w-5 h-5" strokeWidth={1.5} />
							) : (
								<Menu className="w-5 h-5" strokeWidth={1.5} />
							)}
						</button>
					</div>
				</div>
			</div>

			{/* Mobile Menu */}
			<div
				className={`lg:hidden overflow-hidden transition-all duration-500`}
				style={{
					maxHeight: mobileOpen ? "450px" : "0",
					opacity: mobileOpen ? 1 : 0,
					pointerEvents: mobileOpen ? "auto" : "none",
					visibility: mobileOpen ? "visible" : "hidden",
					borderTop: mobileOpen ? "1px solid var(--ash-light)" : "none",
					background: "var(--paper)",
				}}
			>
				<div className="px-5 py-6 space-y-5">
					{navLinks.map((link) => (
						<Link
							key={link.path}
							to={link.path}
							onClick={() => {
								if (isActive(link.path)) {
									setMobileOpen(false);
								}
							}}
							className="block text-base transition-opacity duration-300 hover:opacity-60"
							style={{
								fontFamily: "var(--font-display)",
								fontWeight: isActive(link.path) ? 600 : 300,
								color: "var(--ink)",
								fontSize: "1.125rem",
							}}
						>
							{link.name}
						</Link>
					))}
				</div>
			</div>
		</nav>
	);
}
