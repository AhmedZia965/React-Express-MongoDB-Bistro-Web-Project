
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { getCustomerAddressesAxiosFunction } from "../../Services/CustomerApi";
import "./Checkout.css";
import { useLanguage } from '../../Context/LanguageContext.jsx'

// Checkout form validation rules
const checkoutSchema = (isArabic) => z.object({
    fullName: z.string()
        .trim()
        .min(2, isArabic ? "الاسم الكامل مطلوب." : "Full name is required.")
        .max(40, isArabic ? "لا يمكن أن يتجاوز الاسم الكامل 40 حرفاً." : "Full name cannot exceed 40 characters."),

    phone: z.string()
        .trim()
        .min(1, isArabic ? "رقم الهاتف مطلوب." : "Phone number is required.")
        .regex(
            /^\+?\d{8,12}$/,
            isArabic
                ? "أدخل من 8 إلى 12 رقماً، مع إمكانية إضافة علامة + في البداية."
                : "Enter 8–12 digits, optionally starting with +."
        ),

    notes: z.string()
        .max(500, isArabic ? "لا يمكن أن تتجاوز ملاحظات الطلب 500 حرف." : "Order notes cannot exceed 500 characters."),

    manualAddress: z.string()
        .trim()
        .max(300, isArabic ? "لا يمكن أن يتجاوز العنوان 300 حرف." : "Address cannot exceed 300 characters.")
}).superRefine((data, ctx) => {
    // Require a manual address when manual entry is selected
    if (data.manualAddress.length === 0) {
        ctx.addIssue({
            code: "custom",
            path: ["manualAddress"],
            message: isArabic ? "عنوان التوصيل مطلوب." : "Delivery address is required."
        });
    } else if (data.manualAddress.length < 5) {
        ctx.addIssue({
            code: "custom",
            path: ["manualAddress"],
            message: isArabic ? "يجب ألا يقل العنوان عن 5 أحرف." : "Address must be at least 5 characters long."
        });
    }
});

function Checkout() {
    const navigate = useNavigate();
    const { language } = useLanguage();
    const isArabic = language === "AR";

    // Get cart items
    const [cartItems] = useState(() => {
        return JSON.parse(sessionStorage.getItem("cartItems") || "[]");
    });

    // Store delivery or pickup option
    const [orderType, setOrderType] = useState("Delivery");

    // Store payment option
    const [paymentMethod, setPaymentMethod] = useState("Cash");

    // Store saved addresses
    const [savedAddresses, setSavedAddresses] = useState([]);
    const [selectedAddress, setSelectedAddress] = useState("");
    const [addressMode, setAddressMode] = useState("Saved");

    // Store loading and error information
    const [loadingAddresses, setLoadingAddresses] = useState(true);
    const [addressError, setAddressError] = useState("");

    // Get customer ID
    const customerId = sessionStorage.getItem("customerId");

    // React Hook Form setup
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(checkoutSchema(isArabic)),
        defaultValues: {
            fullName: "",
            phone: "",
            notes: "",
            manualAddress: ""
        }
    });

    // Check customer token and get saved addresses
    useEffect(() => {
        const customerToken = sessionStorage.getItem("customerToken");

        if (!customerToken || !customerId) {
            navigate("/login", { replace: true });
            setLoadingAddresses(false);
            return;
        }

        async function getSavedAddresses() {
            try {
                setLoadingAddresses(true);
                setAddressError("");

                const response =
                    await getCustomerAddressesAxiosFunction(customerId);

                const data = response.data;

                const addresses = Array.isArray(data)
                    ? data
                    : Array.isArray(data.addresses)
                    ? data.addresses
                    : Array.isArray(data.customer?.addresses)
                    ? data.customer.addresses
                    : Array.isArray(data.data?.addresses)
                    ? data.data.addresses
                    : [];

                setSavedAddresses(addresses);

                if (addresses.length > 0) {
                    const firstAddressId =
                        addresses[0]._id || addresses[0].id;

                    setSelectedAddress(firstAddressId || "");
                    setAddressMode("Saved");
                } else {
                    setSelectedAddress("");
                    setAddressMode("Manual");
                }
            } catch (error) {
                console.error(
                    "Error getting saved addresses:",
                    error.response?.data || error.message
                );

                setAddressError(
                    error.response?.data?.message ||
                    (isArabic
                        ? "تعذر تحميل عناوينك المحفوظة."
                        : "Unable to load your saved addresses.")
                );

                // Allow manual address entry if saved addresses cannot load
                setAddressMode("Manual");
            } finally {
                setLoadingAddresses(false);
            }
        }

        getSavedAddresses();
    }, [navigate, customerId, isArabic]);

    // Calculate order subtotal
    const subtotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.price) * Number(item.quantity),
        0
    );

    // Delivery fee only applies to delivery
    const deliveryFee =
        orderType === "Delivery" && subtotal > 0 ? 1.500 : 0;

    const total = subtotal + deliveryFee;

    // Format prices in KWD
    function formatPrice(price) {
        return `KWD ${Number(price).toFixed(3)}`;
    }

    // Get address ID
    function getAddressId(address) {
        return address._id || address.id;
    }

    // Display saved address
    function getAddressText(address) {
        const addressLine =
            address.address ||
            address.fullAddress ||
            address.addressLine ||
            address.street ||
            "";

        const city = address.city || "";

        const addressText = [
            address.label,
            addressLine,
            city
        ].filter(Boolean).join(", ");

        return addressText || (isArabic ? "عنوان محفوظ" : "Saved address");
    }

    // Handle valid checkout form submission
    function handleCheckout(data) {
        const customerToken = sessionStorage.getItem("customerToken");

        if (!customerToken || !customerId) {
            navigate("/login", { replace: true });
            return;
        }

        if (cartItems.length === 0) {
            alert(isArabic ? "سلة التسوق فارغة." : "Your cart is empty.");
            navigate("/menu");
            return;
        }

        let deliveryAddress = "";

        if (orderType === "Delivery") {
            if (addressMode === "Saved") {
                if (savedAddresses.length === 0) {
                    alert(isArabic
                        ? "يرجى إدخال عنوان التوصيل يدوياً."
                        : "Please enter a delivery address manually.");
                    return;
                }

                if (!selectedAddress) {
                    alert(isArabic
                        ? "يرجى اختيار عنوان للتوصيل."
                        : "Please select a delivery address.");
                    return;
                }

                const address = savedAddresses.find(
                    item => getAddressId(item) === selectedAddress
                );

                if (!address) {
                    alert(isArabic
                        ? "يرجى اختيار عنوان صحيح."
                        : "Please select a valid delivery address.");
                    return;
                }

                deliveryAddress = getAddressText(address);
            } else {
                deliveryAddress = data.manualAddress.trim();

                if (!deliveryAddress) {
                    alert(isArabic
                        ? "يرجى إدخال عنوان التوصيل."
                        : "Please enter your delivery address.");
                    return;
                }
            }
        }

        // Validated checkout information
        console.log("Customer Details:", data);
        console.log("Order Type:", orderType);
        console.log("Delivery Address:", deliveryAddress);
        console.log("Payment Method:", paymentMethod);
        console.log("Cart Items:", cartItems);
        console.log("Subtotal:", subtotal);
        console.log("Delivery Fee:", deliveryFee);
        console.log("Order Total:", total);

        // Order placement will be connected to the backend next
        alert(
            isArabic
                ? "تفاصيل طلبك جاهزة. سيتم ربط تقديم الطلب ومعالجة الدفع لاحقاً."
                : "Your checkout details are ready. Order placement and payment processing will be connected next."
        );
    }

    return (
        <div className="checkout-page">
            <div className="container py-5">

                {/* Page Heading */}
                <div className="checkout-heading mb-5">
                    <p className="checkout-eyebrow">
                        {isArabic ? "أوشكت على الانتهاء" : "ALMOST THERE"}
                    </p>

                    <h1>
                        {isArabic ? "إتمام الطلب" : "Checkout"}<span>.</span>
                    </h1>

                    <p>
                        {isArabic
                            ? "أكمل بياناتك للاستمتاع بطلب لذيذ."
                            : "Complete your details for a delicious order."}
                    </p>
                </div>

                {cartItems.length === 0 ? (
                    <div className="checkout-empty">
                        <i className="bi bi-bag"></i>

                        <h3>
                            {isArabic ? "سلة التسوق فارغة" : "Your cart is empty"}
                        </h3>

                        <p>
                            {isArabic
                                ? "أضف بعض المنتجات إلى سلتك قبل إتمام الطلب."
                                : "Add some items to your cart before checking out."}
                        </p>

                        <Link
                            to="/menu"
                            className="btn checkout-primary-btn"
                        >
                            {isArabic ? "استكشف القائمة" : "Explore Menu"}
                        </Link>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit(handleCheckout)}>
                        <div className="row g-4">

                            {/* Customer Details */}
                            <div className="col-lg-7">
                                <div className="checkout-form-panel">

                                    {/* Order Type */}
                                    <h4>{isArabic ? "نوع الطلب" : "Order Type"}</h4>

                                    <p className="checkout-description">
                                        {isArabic
                                            ? "اختر التوصيل أو استلام طلبك بنفسك."
                                            : "Choose delivery or collect your order yourself."}
                                    </p>

                                    <div className="row g-3 mb-4">
                                        <div className="col-md-6">
                                            <button
                                                type="button"
                                                className={`checkout-option ${
                                                    orderType === "Delivery"
                                                        ? "active"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    setOrderType("Delivery")
                                                }
                                            >
                                                <i className="bi bi-truck"></i>
                                                <span>
                                                    {isArabic ? "توصيل" : "Delivery"}
                                                </span>
                                                <small>
                                                    {isArabic
                                                        ? "سيتم توصيل الطلب إلى عنوانك"
                                                        : "Delivered to your address"}
                                                </small>
                                            </button>
                                        </div>

                                        <div className="col-md-6">
                                            <button
                                                type="button"
                                                className={`checkout-option ${
                                                    orderType === "Pickup"
                                                        ? "active"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    setOrderType("Pickup")
                                                }
                                            >
                                                <i className="bi bi-shop"></i>
                                                <span>
                                                    {isArabic ? "استلام" : "Pickup"}
                                                </span>
                                                <small>
                                                    {isArabic
                                                        ? "استلم طلبك من المطعم"
                                                        : "Collect from the bistro"}
                                                </small>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Delivery Address */}
                                    {orderType === "Delivery" && (
                                        <div className="mb-4">
                                            <h4>
                                                {isArabic ? "عنوان التوصيل" : "Delivery Address"}
                                            </h4>

                                            <p className="checkout-description">
                                                {isArabic
                                                    ? "اختر عنواناً محفوظاً أو أدخل عنواناً جديداً."
                                                    : "Select a saved address or enter a new one."}
                                            </p>

                                            {loadingAddresses ? (
                                                <p>
                                                    {isArabic
                                                        ? "جارٍ تحميل العناوين المحفوظة..."
                                                        : "Loading saved addresses..."}
                                                </p>
                                            ) : (
                                                <>
                                                    {addressError && (
                                                        <p className="text-danger">
                                                            {addressError}
                                                        </p>
                                                    )}

                                                    <div className="d-flex flex-wrap gap-3 mb-3">
                                                        {savedAddresses.length > 0 && (
                                                            <label>
                                                                <input
                                                                    type="radio"
                                                                    name="addressMode"
                                                                    value="Saved"
                                                                    checked={addressMode === "Saved"}
                                                                    onChange={() =>
                                                                        setAddressMode("Saved")
                                                                    }
                                                                />{" "}
                                                                {isArabic
                                                                    ? "استخدام عنوان محفوظ"
                                                                    : "Use saved address"}
                                                            </label>
                                                        )}

                                                        <label>
                                                            <input
                                                                type="radio"
                                                                name="addressMode"
                                                                value="Manual"
                                                                checked={addressMode === "Manual"}
                                                                onChange={() =>
                                                                    setAddressMode("Manual")
                                                                }
                                                            />{" "}
                                                            {isArabic
                                                                ? "إدخال العنوان يدوياً"
                                                                : "Enter address manually"}
                                                        </label>
                                                    </div>

                                                    {addressMode === "Saved" &&
                                                    savedAddresses.length > 0 ? (
                                                        <>
                                                            <label
                                                                htmlFor="savedAddress"
                                                                className="form-label"
                                                            >
                                                                {isArabic
                                                                    ? "اختر عنواناً محفوظاً"
                                                                    : "Select Saved Address"}
                                                            </label>

                                                            <select
                                                                className="form-select"
                                                                id="savedAddress"
                                                                value={selectedAddress}
                                                                onChange={event =>
                                                                    setSelectedAddress(
                                                                        event.target.value
                                                                    )
                                                                }
                                                            >
                                                                <option value="">
                                                                    {isArabic
                                                                        ? "اختر عنواناً محفوظاً"
                                                                        : "Choose a saved address"}
                                                                </option>

                                                                {savedAddresses.map(address => (
                                                                    <option
                                                                        key={getAddressId(address)}
                                                                        value={getAddressId(address)}
                                                                    >
                                                                        {getAddressText(address)}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <label
                                                                htmlFor="manualAddress"
                                                                className="form-label"
                                                            >
                                                                {isArabic
                                                                    ? "عنوان التوصيل الكامل"
                                                                    : "Full Delivery Address"}
                                                            </label>

                                                            <textarea
                                                                className="form-control"
                                                                id="manualAddress"
                                                                rows="3"
                                                                placeholder={
                                                                    isArabic
                                                                        ? "أدخل المبنى والشارع والمنطقة والمدينة"
                                                                        : "Enter building, street, area and city"
                                                                }
                                                                {...register("manualAddress")}
                                                            />

                                                            {errors.manualAddress && (
                                                                <p className="text-danger mt-1">
                                                                    {errors.manualAddress.message}
                                                                </p>
                                                            )}
                                                        </>
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    )}

                                    {/* Contact Details */}
                                    <h4>
                                        {isArabic ? "بيانات التواصل" : "Contact Details"}
                                    </h4>

                                    <p className="checkout-description">
                                        {isArabic
                                            ? "أدخل معلومات التواصل الخاصة بك لهذا الطلب."
                                            : "Enter your contact information for this order."}
                                    </p>

                                    <div className="mb-3">
                                        <label
                                            htmlFor="fullName"
                                            className="form-label"
                                        >
                                            {isArabic ? "الاسم الكامل" : "Full Name"}
                                        </label>

                                        <input
                                            type="text"
                                            className={`form-control ${
                                                errors.fullName ? "is-invalid" : ""
                                            }`}
                                            id="fullName"
                                            {...register("fullName")}
                                        />

                                        {errors.fullName && (
                                            <p className="text-danger mt-1">
                                                {errors.fullName.message}
                                            </p>
                                        )}
                                    </div>

                                    <div className="mb-3">
                                        <label
                                            htmlFor="phone"
                                            className="form-label"
                                        >
                                            {isArabic ? "رقم الهاتف" : "Phone Number"}
                                        </label>

                                        <input
                                            type="tel"
                                            className={`form-control ${
                                                errors.phone ? "is-invalid" : ""
                                            }`}
                                            id="phone"
                                            placeholder="+96512345678"
                                            {...register("phone")}
                                        />

                                        {errors.phone && (
                                            <p className="text-danger mt-1">
                                                {errors.phone.message}
                                            </p>
                                        )}
                                    </div>

                                    {/* Order Notes */}
                                    <div className="mb-3">
                                        <label
                                            htmlFor="notes"
                                            className="form-label"
                                        >
                                            {isArabic
                                                ? "ملاحظات الطلب (اختياري)"
                                                : "Order Notes (Optional)"}
                                        </label>

                                        <textarea
                                            className={`form-control ${
                                                errors.notes ? "is-invalid" : ""
                                            }`}
                                            id="notes"
                                            rows="2"
                                            placeholder={
                                                isArabic
                                                    ? "هل لديك أي تعليمات خاصة؟"
                                                    : "Any special instructions?"
                                            }
                                            {...register("notes")}
                                        ></textarea>

                                        {errors.notes && (
                                            <p className="text-danger mt-1">
                                                {errors.notes.message}
                                            </p>
                                        )}
                                    </div>

                                </div>
                            </div>

                            {/* Order Summary */}
                            <div className="col-lg-5">
                                <div className="checkout-summary">

                                    <p className="checkout-eyebrow">
                                        {isArabic ? "اختياراتك" : "YOUR SELECTION"}
                                    </p>

                                    <h4>
                                        {isArabic ? "ملخص الطلب" : "Order Summary"}
                                    </h4>

                                    {cartItems.map(item => (
                                        <div
                                            className="checkout-item"
                                            key={item._id || item.id}
                                        >
                                            <div>
                                                <h6>{item.name}</h6>
                                                <p>
                                                    {isArabic ? "الكمية:" : "Quantity:"} {item.quantity}
                                                </p>
                                            </div>

                                            <strong>
                                                {formatPrice(
                                                    Number(item.price) *
                                                    Number(item.quantity)
                                                )}
                                            </strong>
                                        </div>
                                    ))}

                                    <div className="checkout-summary-line">
                                        <span>
                                            {isArabic ? "المجموع الفرعي" : "Subtotal"}
                                        </span>
                                        <span>{formatPrice(subtotal)}</span>
                                    </div>

                                    <div className="checkout-summary-line">
                                        <span>
                                            {isArabic ? "رسوم التوصيل" : "Delivery Fee"}
                                            {orderType === "Pickup" &&
                                                (isArabic ? " (استلام)" : " (Pickup)")}
                                        </span>
                                        <span>{formatPrice(deliveryFee)}</span>
                                    </div>

                                    <div className="checkout-summary-divider"></div>

                                    <div className="checkout-total">
                                        <span>
                                            {isArabic ? "الإجمالي" : "Total"}
                                        </span>
                                        <strong>{formatPrice(total)}</strong>
                                    </div>

                                    {/* Payment Method */}
                                    <div className="checkout-payment-section">
                                        <p className="checkout-payment-heading">
                                            {isArabic ? "طريقة الدفع" : "Payment Method"}
                                        </p>

                                        <div className="checkout-payment-options">
                                            <label
                                                className={`checkout-payment-option ${
                                                    paymentMethod === "Cash" ? "active" : ""
                                                }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="paymentMethod"
                                                    value="Cash"
                                                    checked={paymentMethod === "Cash"}
                                                    onChange={() => setPaymentMethod("Cash")}
                                                />

                                                <i className="bi bi-cash-stack"></i>
                                                <span>
                                                    {isArabic ? "نقداً" : "Cash"}
                                                </span>
                                            </label>

                                            <label
                                                className={`checkout-payment-option ${
                                                    paymentMethod === "Card" ? "active" : ""
                                                }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="paymentMethod"
                                                    value="Card"
                                                    checked={paymentMethod === "Card"}
                                                    onChange={() => setPaymentMethod("Card")}
                                                />

                                                <i className="bi bi-credit-card"></i>
                                                <span>
                                                    {isArabic ? "بطاقة" : "Card"}
                                                </span>
                                            </label>
                                        </div>

                                        <small className="checkout-payment-note">
                                            <i className="bi bi-info-circle"></i>
                                            {isArabic
                                                ? "ادفع شخصياً عند وصول طلبك أو استلامه."
                                                : "Pay in person when your order arrives or is collected."}
                                        </small>
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn checkout-primary-btn w-100"
                                        disabled={
                                            orderType === "Delivery" &&
                                            loadingAddresses
                                        }
                                    >
                                        {isArabic ? "تأكيد الطلب" : "Place Order"}
                                        <i className="bi bi-arrow-right"></i>
                                    </button>

                                    <Link
                                        to="/cart"
                                        className="checkout-back-link"
                                    >
                                        <i className="bi bi-arrow-left"></i>
                                        {isArabic ? "العودة إلى السلة" : "Back to Cart"}
                                    </Link>

                                    <div className="cart-security">
                                        <i className="bi bi-shield-check"></i>
                                        <span>
                                            {isArabic
                                                ? "طعام طازج التحضير، وتوصيل بعناية."
                                                : "Freshly prepared. Carefully delivered."}
                                        </span>
                                    </div>

                                </div>
                            </div>

                        </div>
                    </form>
                )}

            </div>
        </div>
    );
}

export default Checkout;
