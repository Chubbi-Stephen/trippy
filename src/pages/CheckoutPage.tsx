import { useState, useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
	ArrowLeft,
	MessageCircle,
	User,
	Phone,
	MapPin,
	FileText,
	CheckCircle2,
	ShoppingBag,
	AlertCircle,
} from "lucide-react";
import { useCartStore, selectCartTotal } from "../store/cartStore";
import { useProductStore } from "../store/productStore";
import {
	formatCurrency,
	generateWhatsAppMessage,
	getWhatsAppUrl,
	generateOrderId,
	validatePhone,
	getEffectivePrice,
} from "../utils/helpers";
import { CustomerInfo } from "../types";
import toast from "react-hot-toast";

const inputStyle = {
	fontFamily: "var(--font-body)",
	fontWeight: 300,
	background: "var(--white)",
	border: "1px solid var(--ash-light)",
	color: "var(--ink)",
	width: "100%",
};

const inputClass =
	"px-4 py-3.5 text-sm focus:outline-none transition-all duration-300";

export default function CheckoutPage() {
	const navigate = useNavigate();
	const items = useCartStore((s) => s.items);
	const clearCart = useCartStore((s) => s.clearCart);
	const cartTotal = useCartStore(selectCartTotal);
	const config = useProductStore((s) => s.config);
	const addOrder = useProductStore((s) => s.addOrder);

	const [orderSent, setOrderSent] = useState(false);
	const [customer, setCustomer] = useState<CustomerInfo>({
		fullName: "",
		phone: "",
		address: "",
		notes: "",
	});
	const [errors, setErrors] = useState<Partial<CustomerInfo>>({});

	const validate = (): boolean => {
		const newErrors: Partial<CustomerInfo> = {};
		if (!customer.fullName.trim()) newErrors.fullName = "Full name is required";
		else if (customer.fullName.trim().length < 2)
			newErrors.fullName = "Name must be at least 2 characters";

		if (!customer.phone.trim()) newErrors.phone = "Phone number is required";
		else if (!validatePhone(customer.phone))
			newErrors.phone = "Enter a valid phone number";

		if (!customer.address.trim())
			newErrors.address = "Delivery address is required";
		else if (customer.address.trim().length < 10)
			newErrors.address = "Please enter a more detailed address";

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const isFormValid = useMemo(() => {
		return (
			customer.fullName.trim().length >= 2 &&
			validatePhone(customer.phone) &&
			customer.address.trim().length >= 10
		);
	}, [customer]);

	const handleSendWhatsApp = () => {
		if (!validate()) {
			toast.error("Please fill in all required fields correctly");
			return;
		}

		const message = generateWhatsAppMessage(
			items,
			customer,
			cartTotal,
			config.storeName,
		);
		const url = getWhatsAppUrl(config.whatsappNumber, message);

		addOrder({
			id: generateOrderId(),
			items: [...items],
			customer: { ...customer },
			total: cartTotal,
			status: "pending",
			createdAt: new Date().toISOString(),
		});

		window.open(url, "_blank");
		setOrderSent(true);
		clearCart();
		toast.success("Order sent via WhatsApp!");
	};

	const handleInputChange = (field: keyof CustomerInfo, value: string) => {
		setCustomer((prev) => ({ ...prev, [field]: value }));
		if (errors[field]) {
			setErrors((prev) => {
				const next = { ...prev };
				delete next[field];
				return next;
			});
		}
	};

	/* ── Empty cart ── */
	if (items.length === 0 && !orderSent) {
		return (
			<div
				className="pt-28 min-h-screen flex items-center justify-center p-6"
				style={{ background: "var(--paper)" }}
			>
				<div className="text-center">
					<ShoppingBag
						className="w-10 h-10 mx-auto mb-6"
						strokeWidth={1}
						style={{ color: "var(--ash-light)" }}
					/>
					<h2
						className="mb-2"
						style={{
							fontFamily: "var(--font-display)",
							fontWeight: 300,
							fontSize: "1.6rem",
							color: "var(--ink)",
						}}
					>
						Your cart is empty
					</h2>
					<p
						className="mb-8 text-sm"
						style={{
							fontFamily: "var(--font-body)",
							fontWeight: 300,
							color: "var(--ash)",
						}}
					>
						Add some works before checking out.
					</p>
					<Link
						to="/shop"
						className="inline-flex items-center gap-2 px-7 py-3 text-xs uppercase tracking-[0.15em] transition-opacity duration-300 hover:opacity-70"
						style={{
							fontFamily: "var(--font-body)",
							fontWeight: 500,
							background: "var(--ink)",
							color: "var(--white)",
						}}
					>
						<ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
						Browse Works
					</Link>
				</div>
			</div>
		);
	}

	/* ── Order sent confirmation ── */
	if (orderSent) {
		return (
			<div
				className="pt-28 min-h-screen flex items-center justify-center p-6"
				style={{ background: "var(--paper)" }}
			>
				<div className="text-center max-w-sm">
					<CheckCircle2
						className="w-12 h-12 mx-auto mb-6"
						strokeWidth={1}
						style={{ color: "var(--ink)" }}
					/>
					<h2
						className="mb-3"
						style={{
							fontFamily: "var(--font-display)",
							fontWeight: 300,
							fontSize: "2rem",
							color: "var(--ink)",
							lineHeight: 1,
						}}
					>
						Order sent.
					</h2>
					<p
						className="mb-10 text-sm leading-relaxed"
						style={{
							fontFamily: "var(--font-body)",
							fontWeight: 300,
							color: "var(--ash)",
						}}
					>
						Your order has been sent to our WhatsApp. We'll confirm it and
						arrange delivery shortly.
					</p>
					<div className="flex flex-col sm:flex-row gap-3 justify-center">
						<Link
							to="/"
							className="inline-flex items-center justify-center px-7 py-3 text-xs uppercase tracking-[0.15em] transition-opacity duration-300 hover:opacity-70"
							style={{
								fontFamily: "var(--font-body)",
								fontWeight: 500,
								background: "var(--ink)",
								color: "var(--white)",
							}}
						>
							Back to Home
						</Link>
						<Link
							to="/shop"
							className="inline-flex items-center justify-center px-7 py-3 text-xs uppercase tracking-[0.15em] transition-opacity duration-300 hover:opacity-70"
							style={{
								fontFamily: "var(--font-body)",
								fontWeight: 400,
								background: "transparent",
								color: "var(--ink)",
								border: "1px solid var(--ash-light)",
							}}
						>
							Continue Browsing
						</Link>
					</div>
				</div>
			</div>
		);
	}

	/* ── Main checkout ── */
	return (
		<div
			className="pt-14 lg:pt-18 min-h-screen"
			style={{ background: "var(--paper)" }}
		>
			<div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
				{/* Back */}
				<button
					onClick={() => navigate(-1)}
					className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] mb-10 transition-opacity duration-300 hover:opacity-50 group"
					style={{
						fontFamily: "var(--font-body)",
						fontWeight: 400,
						color: "var(--ash)",
					}}
				>
					<ArrowLeft
						className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
						strokeWidth={1.5}
					/>
					Back
				</button>

				{/* Page title */}
				<div className="mb-12">
					<p
						className="text-[10px] uppercase tracking-[0.3em] mb-3"
						style={{ fontFamily: "var(--font-body)", color: "var(--ash)" }}
					>
						Finalise your order
					</p>
					<h1
						style={{
							fontFamily: "var(--font-display)",
							fontWeight: 300,
							fontSize: "clamp(2rem, 5vw, 3.5rem)",
							color: "var(--ink)",
							lineHeight: 0.95,
						}}
					>
						Checkout
					</h1>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
					{/* ── Left: Form ── */}
					<div className="lg:col-span-3 space-y-6">
						{/* Customer Info */}
						<div
							style={{
								background: "var(--white)",
								borderRadius: 10,
								boxShadow:
									"0 10px 30px -10px rgba(0, 0, 0, 0.08), 0 4px 12px -2px rgba(0, 0, 0, 0.04)",
							}}
						>
							<div
								className="px-6 py-5"
								style={{ borderBottom: "1px solid var(--ash-light)" }}
							>
								<h2
									style={{
										fontFamily: "var(--font-display)",
										fontWeight: 400,
										fontSize: "1.2rem",
										color: "var(--ink)",
									}}
								>
									Your Details
								</h2>
							</div>
							<div className="px-6 py-6 space-y-5">
								{/* Full Name */}
								<div>
									<label
										className="block text-[10px] uppercase tracking-[0.15em] mb-2"
										style={{
											fontFamily: "var(--font-body)",
											color: "var(--ash)",
											fontWeight: 500,
										}}
									>
										Full Name <span style={{ color: "var(--ink)" }}>*</span>
									</label>
									<div className="relative">
										<User
											className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5"
											strokeWidth={1.5}
											style={{ color: "var(--ash)" }}
										/>
										<input
											type="text"
											id="checkout-name"
											value={customer.fullName}
											onChange={(e) =>
												handleInputChange("fullName", e.target.value)
											}
											placeholder="e.g. Amara Johnson"
											className={`${inputClass} pl-10`}
											style={{
												...inputStyle,
												borderColor: errors.fullName
													? "#6B6B6B"
													: "var(--ash-light)",
											}}
										/>
									</div>
									{errors.fullName && (
										<p
											className="mt-1.5 text-xs flex items-center gap-1.5"
											style={{
												color: "var(--ash-dark)",
												fontFamily: "var(--font-body)",
											}}
										>
											<AlertCircle className="w-3 h-3" strokeWidth={1.5} />
											{errors.fullName}
										</p>
									)}
								</div>

								{/* Phone */}
								<div>
									<label
										className="block text-[10px] uppercase tracking-[0.15em] mb-2"
										style={{
											fontFamily: "var(--font-body)",
											color: "var(--ash)",
											fontWeight: 500,
										}}
									>
										Phone Number <span style={{ color: "var(--ink)" }}>*</span>
									</label>
									<div className="relative">
										<Phone
											className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5"
											strokeWidth={1.5}
											style={{ color: "var(--ash)" }}
										/>
										<input
											type="tel"
											id="checkout-phone"
											value={customer.phone}
											onChange={(e) =>
												handleInputChange("phone", e.target.value)
											}
											placeholder="e.g. +2348012345678"
											className={`${inputClass} pl-10`}
											style={{
												...inputStyle,
												borderColor: errors.phone
													? "#6B6B6B"
													: "var(--ash-light)",
											}}
										/>
									</div>
									{errors.phone && (
										<p
											className="mt-1.5 text-xs flex items-center gap-1.5"
											style={{
												color: "var(--ash-dark)",
												fontFamily: "var(--font-body)",
											}}
										>
											<AlertCircle className="w-3 h-3" strokeWidth={1.5} />
											{errors.phone}
										</p>
									)}
								</div>

								{/* Address */}
								<div>
									<label
										className="block text-[10px] uppercase tracking-[0.15em] mb-2"
										style={{
											fontFamily: "var(--font-body)",
											color: "var(--ash)",
											fontWeight: 500,
										}}
									>
										Delivery Address{" "}
										<span style={{ color: "var(--ink)" }}>*</span>
									</label>
									<div className="relative">
										<MapPin
											className="absolute left-4 top-3.5 w-3.5 h-3.5"
											strokeWidth={1.5}
											style={{ color: "var(--ash)" }}
										/>
										<textarea
											id="checkout-address"
											value={customer.address}
											onChange={(e) =>
												handleInputChange("address", e.target.value)
											}
											placeholder="e.g. 12 Adeola Street, Victoria Island, Lagos"
											rows={3}
											className={`${inputClass} pl-10 resize-none`}
											style={{
												...inputStyle,
												borderColor: errors.address
													? "#6B6B6B"
													: "var(--ash-light)",
											}}
										/>
									</div>
									{errors.address && (
										<p
											className="mt-1.5 text-xs flex items-center gap-1.5"
											style={{
												color: "var(--ash-dark)",
												fontFamily: "var(--font-body)",
											}}
										>
											<AlertCircle className="w-3 h-3" strokeWidth={1.5} />
											{errors.address}
										</p>
									)}
								</div>

								{/* Notes */}
								<div>
									<label
										className="block text-[10px] uppercase tracking-[0.15em] mb-2"
										style={{
											fontFamily: "var(--font-body)",
											color: "var(--ash)",
											fontWeight: 500,
										}}
									>
										Notes{" "}
										<span
											style={{
												fontFamily: "var(--font-body)",
												fontWeight: 300,
												textTransform: "none",
												letterSpacing: 0,
												fontSize: "11px",
											}}
										>
											(optional)
										</span>
									</label>
									<div className="relative">
										<FileText
											className="absolute left-4 top-3.5 w-3.5 h-3.5"
											strokeWidth={1.5}
											style={{ color: "var(--ash)" }}
										/>
										<textarea
											id="checkout-notes"
											value={customer.notes}
											onChange={(e) =>
												handleInputChange("notes", e.target.value)
											}
											placeholder="e.g. Interested in framing options, please call before delivery"
											rows={2}
											className={`${inputClass} pl-10 resize-none`}
											style={inputStyle}
										/>
									</div>
								</div>
							</div>
						</div>

						{/* WhatsApp CTA block */}
						<div
							style={{
								background: "var(--white)",
								borderRadius: 10,
								boxShadow:
									"0 10px 30px -10px rgba(0, 0, 0, 0.08), 0 4px 12px -2px rgba(0, 0, 0, 0.04)",
							}}
						>
							<div
								className="px-6 py-5"
								style={{ borderBottom: "1px solid var(--ash-light)" }}
							>
								<h2
									style={{
										fontFamily: "var(--font-display)",
										fontWeight: 400,
										fontSize: "1.2rem",
										color: "var(--ink)",
									}}
								>
									Send Your Order
								</h2>
							</div>
							<div className="px-6 py-6">
								<p
									className="text-sm mb-6 leading-relaxed"
									style={{
										fontFamily: "var(--font-body)",
										fontWeight: 300,
										color: "var(--ash)",
									}}
								>
									Clicking the button opens WhatsApp with your full order
									summary pre-filled. We'll confirm and arrange delivery from
									there. No payment required at this step.
								</p>

								<button
									id="send-whatsapp-btn"
									onClick={handleSendWhatsApp}
									disabled={!isFormValid}
									className="w-full flex items-center justify-center gap-3 py-4 text-xs uppercase tracking-[0.15em] transition-all duration-400 rounded-md"
									style={{
										fontFamily: "var(--font-body)",
										fontWeight: 500,
										background: isFormValid ? "#25D366" : "var(--ash-light)",
										color: isFormValid ? "var(--white)" : "var(--ash)",
										cursor: isFormValid ? "pointer" : "not-allowed",
										letterSpacing: "0.15em",
										borderRadius: "8px",
										boxShadow: isFormValid
											? "0 6px 20px -2px rgba(37, 211, 102, 0.35)"
											: "none",
									}}
								>
									<MessageCircle className="w-4 h-4" strokeWidth={1.5} />
									Send Order via WhatsApp
								</button>

								{!isFormValid && (
									<p
										className="text-[10px] text-center mt-3 uppercase tracking-[0.1em]"
										style={{
											fontFamily: "var(--font-body)",
											color: "var(--ash)",
										}}
									>
										Fill in all required fields to proceed
									</p>
								)}
							</div>
						</div>
					</div>

					{/* ── Right: Order Summary ── */}
					<div className="lg:col-span-2">
						<div
							className="sticky top-24"
							style={{
								background: "var(--white)",
								borderRadius: 10,
								boxShadow:
									"0 10px 30px -10px rgba(0, 0, 0, 0.08), 0 4px 12px -2px rgba(0, 0, 0, 0.04)",
							}}
						>
							<div
								className="px-6 py-5"
								style={{ borderBottom: "1px solid var(--ash-light)" }}
							>
								<h2
									style={{
										fontFamily: "var(--font-display)",
										fontWeight: 400,
										fontSize: "1.2rem",
										color: "var(--ink)",
									}}
								>
									Order Summary
								</h2>
								<p
									className="mt-1 text-[10px] uppercase tracking-[0.1em]"
									style={{
										fontFamily: "var(--font-body)",
										color: "var(--ash)",
									}}
								>
									{items.reduce((s, i) => s + i.quantity, 0)} item
									{items.reduce((s, i) => s + i.quantity, 0) !== 1 ? "s" : ""}
								</p>
							</div>

							<div className="px-6 py-4 space-y-4">
								{items.map((item) => {
									const effectivePrice = getEffectivePrice(item.product);
									const isDiscount = item.product.status === "discount";
									return (
										<div
											key={item.id}
											className="flex gap-3 pb-4"
											style={{ borderBottom: "1px solid var(--ash-light)" }}
										>
											<div
												className="flex-shrink-0 overflow-hidden"
												style={{
													width: "56px",
													height: "70px",
													background: "var(--paper)",
													borderRadius: "6px",
													boxShadow: "0 4px 10px -2px rgba(0, 0, 0, 0.12)",
												}}
											>
												<img
													src={item.product.image}
													alt={item.product.name}
													className="w-full h-full object-cover"
													onError={(e) => {
														(e.target as HTMLImageElement).style.display =
															"none";
													}}
												/>
											</div>
											<div className="flex-1 min-w-0">
												<p
													className="line-clamp-2 mb-0.5"
													style={{
														fontFamily: "var(--font-display)",
														fontWeight: 400,
														fontSize: "0.95rem",
														color: "var(--ink)",
														lineHeight: 1.2,
													}}
												>
													{item.product.name}
												</p>
												<p
													className="text-[10px] mb-2"
													style={{
														fontFamily: "var(--font-body)",
														color: "var(--ash)",
														fontStyle: "italic",
													}}
												>
													Qty: {item.quantity}
												</p>
												<div className="flex items-baseline gap-1.5">
													<span
														style={{
															fontFamily: "var(--font-display)",
															fontWeight: 500,
															fontSize: "0.95rem",
															color: "var(--ink)",
														}}
													>
														{formatCurrency(effectivePrice * item.quantity)}
													</span>
													{isDiscount && (
														<span
															style={{
																fontFamily: "var(--font-body)",
																fontSize: "0.7rem",
																color: "var(--ash)",
																textDecoration: "line-through",
															}}
														>
															{formatCurrency(
																item.product.price * item.quantity,
															)}
														</span>
													)}
												</div>
											</div>
										</div>
									);
								})}
							</div>

							<div
								className="px-6 py-4 space-y-2"
								style={{ borderTop: "1px solid var(--ash-light)" }}
							>
								<div className="flex justify-between text-sm">
									<span
										style={{
											fontFamily: "var(--font-body)",
											fontWeight: 300,
											color: "var(--ash)",
										}}
									>
										Subtotal
									</span>
									<span
										style={{
											fontFamily: "var(--font-body)",
											fontWeight: 500,
											color: "var(--ink)",
										}}
									>
										{formatCurrency(cartTotal)}
									</span>
								</div>
								<div className="flex justify-between text-sm">
									<span
										style={{
											fontFamily: "var(--font-body)",
											fontWeight: 300,
											color: "var(--ash)",
										}}
									>
										Delivery
									</span>
									<span
										style={{
											fontFamily: "var(--font-body)",
											fontWeight: 300,
											color: "var(--ash)",
											fontStyle: "italic",
										}}
									>
										To be agreed
									</span>
								</div>
								<div
									className="flex justify-between items-baseline pt-3"
									style={{ borderTop: "1px solid var(--ash-light)" }}
								>
									<span
										style={{
											fontFamily: "var(--font-display)",
											fontWeight: 400,
											fontSize: "1rem",
											color: "var(--ink)",
										}}
									>
										Total
									</span>
									<span
										style={{
											fontFamily: "var(--font-display)",
											fontWeight: 500,
											fontSize: "1.4rem",
											color: "var(--ink)",
										}}
									>
										{formatCurrency(cartTotal)}
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
