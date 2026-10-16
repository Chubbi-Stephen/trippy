import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useLocation } from "react-router-dom";
import { Search, X, SlidersHorizontal } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useProductStore } from "../store/productStore";
import { Category } from "../types";

const categoryFilters: (Category | "All")[] = [
	"All",
	"Paintings",
	"Prints",
	"Playground",
];

const sortOptions = [
	{ value: "default", label: "Default" },
	{ value: "price-low", label: "Price: Low to High" },
	{ value: "price-high", label: "Price: High to Low" },
	{ value: "name", label: "Name: A–Z" },
];

export default function ShopPage() {
	const products = useProductStore((s) => s.products);
	const initializeData = useProductStore((s) => s.initializeData);
	const [, setSearchParams] = useSearchParams();
	const location = useLocation();

	const [search, setSearch] = useState("");
	const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
	const [sortBy, setSortBy] = useState("default");
	const [showFilters, setShowFilters] = useState(false);

	useEffect(() => {
		initializeData();
	}, [initializeData]);

	useEffect(() => {
		const params = new URLSearchParams(location.search);
		const c = params.get("category");
		if (c && categoryFilters.includes(c as Category)) {
			setActiveCategory(c as Category);
		} else {
			setActiveCategory("All");
		}
	}, [location.search]);

	const filteredProducts = useMemo(() => {
		let result = products;

		if (search.trim()) {
			const q = search.toLowerCase();
			result = result.filter(
				(p) =>
					p.name.toLowerCase().includes(q) ||
					p.artist.toLowerCase().includes(q) ||
					p.description.toLowerCase().includes(q) ||
					(p.medium?.toLowerCase().includes(q) ?? false),
			);
		}

		if (activeCategory !== "All") {
			result = result.filter((p) => p.category === activeCategory);
		}

		switch (sortBy) {
			case "price-low":
				result = [...result].sort((a, b) => a.price - b.price);
				break;
			case "price-high":
				result = [...result].sort((a, b) => b.price - a.price);
				break;
			case "name":
				result = [...result].sort((a, b) => a.name.localeCompare(b.name));
				break;
		}

		return result;
	}, [products, search, activeCategory, sortBy]);

	const clearFilters = () => {
		setSearch("");
		setActiveCategory("All");
		setSortBy("default");
		setSearchParams({});
	};

	const hasActiveFilters =
		activeCategory !== "All" || search.trim() !== "" || sortBy !== "default";

	return (
		<div className="min-h-screen bg-white" style={{ background: "var(--white)" }}>
			{/* Page header */}
			<div
				className="pt-28 lg:pt-30 pb-12 lg:pb-10"
				style={{
					// borderBottom: "1px solid var(--ash-light)",
					background: "var(--white)",
				}}
			>
				<div className="bg-white max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
					<p
						className="text-[10px] uppercase tracking-[0.3em] mb-3"
						style={{ fontFamily: "var(--font-body)", color: "var(--ash)" }}
					>
						Inventory
					</p>
					<h1
						style={{
							fontFamily: "var(--font-display)",
							fontWeight: 300,
							fontSize: "clamp(2.2rem, 6vw, 4rem)",
							color: "var(--ink)",
							lineHeight: 0.95,
						}}
					>
						All Works
					</h1>
					<p
						className="mt-4 text-sm"
						style={{
							fontFamily: "var(--font-body)",
							fontWeight: 300,
							color: "var(--ash)",
						}}
					>
						{filteredProducts.length}{" "}
						{filteredProducts.length === 1 ? "work" : "works"} available
					</p>
				</div>
			</div>

			<div className="bg-white max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10">
				{/* Filter & Search bar */}
				<div className="flex flex-col lg:flex-row gap-4 mb-10">
					{/* Search */}
					<div className="relative flex-1 max-w-sm">
						<Search
							className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5"
							strokeWidth={1.5}
							style={{ color: "var(--ash)" }}
						/>
						<input
							type="text"
							id="shop-search"
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							placeholder="Search works…"
							className="w-full pl-10 pr-10 py-3 text-sm focus:outline-none transition-all duration-300"
							style={{
								fontFamily: "var(--font-body)",
								background: "var(--white)",
								border: "1px solid var(--ash-light)",
								color: "var(--ink)",
								fontWeight: 300,
							}}
						/>
						{search && (
							<button
								onClick={() => setSearch("")}
								className="absolute right-4 top-1/2 -translate-y-1/2 transition-opacity duration-200 hover:opacity-50"
							>
								<X
									className="w-3.5 h-3.5"
									strokeWidth={1.5}
									style={{ color: "var(--ash)" }}
								/>
							</button>
						)}
					</div>

					{/* Category pills (desktop) */}
					<div className="hidden lg:flex items-center gap-1">
						{categoryFilters.map((cat) => (
							<button
								key={cat}
								id={`filter-${cat.toLowerCase()}`}
								onClick={() => {
									setActiveCategory(cat);
									setSearchParams(cat === "All" ? {} : { category: cat });
								}}
								className="px-4 py-2.5 text-xs uppercase tracking-[0.12em] transition-all duration-300"
								style={{
									fontFamily: "var(--font-body)",
									fontWeight: activeCategory === cat ? 500 : 300,
									background:
										activeCategory === cat ? "var(--ink)" : "transparent",
									color: activeCategory === cat ? "var(--white)" : "var(--ash)",
									border:
										activeCategory === cat
											? "1px solid var(--ink)"
											: "1px solid var(--ash-light)",
									letterSpacing: "0.12em",
								}}
							>
								{cat === "All" ? "All Works" : cat}
							</button>
						))}
					</div>

					<div className="flex items-center gap-3 ml-auto">
						{/* Sort */}
						<select
							id="shop-sort"
							value={sortBy}
							onChange={(e) => setSortBy(e.target.value)}
							className="px-4 py-2.5 text-xs focus:outline-none cursor-pointer transition-all duration-300"
							style={{
								fontFamily: "var(--font-body)",
								fontWeight: 300,
								background: "var(--white)",
								border: "1px solid var(--ash-light)",
								color: "var(--ink)",
								letterSpacing: "0.04em",
							}}
						>
							{sortOptions.map((opt) => (
								<option key={opt.value} value={opt.value}>
									{opt.label}
								</option>
							))}
						</select>

						{/* Mobile filter toggle */}
						<button
							onClick={() => setShowFilters(!showFilters)}
							className="lg:hidden px-4 py-2.5 text-xs uppercase tracking-[0.12em] flex items-center gap-2 transition-all duration-300"
							style={{
								fontFamily: "var(--font-body)",
								fontWeight: 300,
								background: "var(--white)",
								border: "1px solid var(--ash-light)",
								color: "var(--ink)",
							}}
						>
							<SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.5} />
							Filter
						</button>

						{hasActiveFilters && (
							<button
								onClick={clearFilters}
								className="px-4 py-2.5 text-xs uppercase tracking-[0.12em] transition-all duration-300 hover:opacity-70"
								style={{
									fontFamily: "var(--font-body)",
									fontWeight: 300,
									background: "transparent",
									border: "1px solid var(--ash-light)",
									color: "var(--ash)",
									letterSpacing: "0.12em",
								}}
							>
								Clear
							</button>
						)}
					</div>
				</div>

				{/* Mobile category pills */}
				{showFilters && (
					<div
						className="lg:hidden flex flex-wrap gap-2 mb-8 pb-8"
						style={{ borderBottom: "1px solid var(--ash-light)" }}
					>
						{categoryFilters.map((cat) => (
							<button
								key={cat}
								onClick={() => {
									setActiveCategory(cat);
									setSearchParams(cat === "All" ? {} : { category: cat });
									setShowFilters(false);
								}}
								className="px-4 py-2 text-xs uppercase tracking-[0.12em] transition-all duration-300"
								style={{
									fontFamily: "var(--font-body)",
									fontWeight: activeCategory === cat ? 500 : 300,
									background:
										activeCategory === cat ? "var(--ink)" : "transparent",
									color: activeCategory === cat ? "var(--white)" : "var(--ash)",
									border:
										activeCategory === cat
											? "1px solid var(--ink)"
											: "1px solid var(--ash-light)",
								}}
							>
								{cat === "All" ? "All Works" : cat}
							</button>
						))}
					</div>
				)}

				{/* Products grid */}
				{filteredProducts.length === 0 ? (
					<div className="flex flex-col items-center justify-center py-32 text-center">
						<p
							className="mb-2"
							style={{
								fontFamily: "var(--font-display)",
								fontWeight: 300,
								fontSize: "1.5rem",
								color: "var(--ink)",
							}}
						>
							No works found
						</p>
						<p
							className="mb-8 text-sm"
							style={{
								fontFamily: "var(--font-body)",
								fontWeight: 300,
								color: "var(--ash)",
							}}
						>
							Try adjusting your filters or search term.
						</p>
						<button
							onClick={clearFilters}
							className="px-6 py-3 text-xs uppercase tracking-[0.15em] transition-opacity duration-300 hover:opacity-70"
							style={{
								fontFamily: "var(--font-body)",
								fontWeight: 500,
								background: "var(--ink)",
								color: "var(--white)",
								letterSpacing: "0.15em",
							}}
						>
							Clear All Filters
						</button>
					</div>
				) : (
					<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 sm:gap-8">
						{filteredProducts.map((product) => (
							<div key={product.id} className="h-full flex flex-col" style={{ background: "var(--white)" }}>
								<ProductCard product={product} />
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	);
}
