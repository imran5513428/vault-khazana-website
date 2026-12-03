
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import useCartStore from '../store/cartStore';
import {
  getProductById,
  getProductLineTotal
} from '../data/products';
import '../styles/checkout.css';

const ROTI_WARMER_ID = 'insulated-roti-chapati-warmer';
const ROTI_WARMER_FIRST_PRICE = 190;
const ROTI_WARMER_ADDITIONAL_PRICE = 180;

const PAYMENT_DEADLINE_TEXT =
  'Please complete the bank transfer within 48 hours of receiving the payment request.';

const PAYMENT_REFERENCE_TEXT =
  'Please include your Order Reference in the bank transfer reference or notes field, where available.';

const PAYMENT_VERIFICATION_TEXT =
  'A receipt or screenshot alone does not confirm payment. Payment is confirmed only after VAULT KHAZANA verifies receipt of funds in its bank account.';

const PAYMENT_EXPIRY_TEXT =
  'If payment is not received within 48 hours, VAULT KHAZANA may contact you to confirm whether you still wish to proceed before taking any cancellation action, subject to applicable policies and consumer protection requirements.';

const formatPrice = (value) => {
  const amount = Number(value) || 0;

  return `Rs ${amount.toLocaleString('en-PK', {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2
  })}`;
};

const getPackSize = (product) => {
  if (product?.packSize) return product.packSize;

  const match = String(product?.pack || '').match(/(\d+)\s*pieces?/i);
  return match ? Number(match[1]) : null;
};

const getSellingUnit = (product, item = null) =>
  item?.sellingUnit || product?.sellingUnit || 'piece';

const getProductPriceBasis = (product, item = null) => {
  if (!product) return 'per unit';

  const unit = getSellingUnit(product, item);
  const packSize = getPackSize(product);

  if (unit === 'roll') return 'per roll';
  if (unit === 'pack') {
    return packSize ? `per pack of ${packSize} pieces` : 'per pack';
  }
  if (unit === 'set') {
    return product.pack ? `per set of ${product.pack}` : 'per set';
  }
  if (unit === 'kg') return 'per kg';
  if (unit === 'carton') return 'per carton';
  if (unit === 'pair') return 'per pair';

  if (
    ['250g', '500g', '1kg', '1.25kg', '1.5kg'].includes(unit)
  ) {
    return `per ${unit} pack`;
  }

  return 'per piece';
};

const getUnitLabel = (unit) => {
  const labels = {
    piece: 'pieces',
    pack: 'packs',
    roll: 'rolls',
    set: 'sets',
    kg: 'kg',
    carton: 'cartons',
    pair: 'pairs',
    '250g': '250g packs',
    '500g': '500g packs',
    '1kg': '1kg packs',
    '1.25kg': '1.25kg packs',
    '1.5kg': '1.5kg packs'
  };

  return labels[unit] || 'units';
};

const formatQuantity = (quantity, unitLabel) => {
  const amount = Number(quantity) || 0;

  if (unitLabel === 'kg') return `${amount} kg`;

  const singularLabels = {
    pieces: 'piece',
    packs: 'pack',
    rolls: 'roll',
    sets: 'set',
    cartons: 'carton',
    pairs: 'pair',
    '250g packs': '250g pack',
    '500g packs': '500g pack',
    '1kg packs': '1kg pack',
    '1.25kg packs': '1.25kg pack',
    '1.5kg packs': '1.5kg pack',
    units: 'unit'
  };

  const label =
    amount === 1 && singularLabels[unitLabel]
      ? singularLabels[unitLabel]
      : unitLabel;

  return `${amount} ${label}`;
};

const getItemName = (item) =>
  item.displayName || item.product?.name || 'Product';

const getItemUnitLabel = (item) => {
  const unit = item.isSpecialOffer
    ? item.sellingUnit || 'piece'
    : getSellingUnit(item.product, item);

  return getUnitLabel(unit);
};

const getItemPrice = (item) => {
  if (item.isSpecialOffer) {
    return Number(item.pricePerUnit) || 0;
  }

  return Number(
    item.pricePerUnit ??
    item.product?.pricePerUnit ??
    item.product?.price
  ) || 0;
};

const getItemPriceBasis = (item) => {
  if (!item.isSpecialOffer && item.product?.id === ROTI_WARMER_ID) {
    return 'first piece Rs 190; each additional piece Rs 180';
  }

  if (item.isSpecialOffer && item.priceBasis) {
    return item.priceBasis;
  }

  return getProductPriceBasis(item.product, item);
};

const getItemPriceDescription = (item) => {
  if (!item.isSpecialOffer && item.product?.id === ROTI_WARMER_ID) {
    return 'First piece Rs 190; each additional piece Rs 180';
  }

  return `${formatPrice(getItemPrice(item))} ${getItemPriceBasis(item)}`;
};

const getItemLineTotal = (item) => {
  const quantity = Number(item.quantity) || 0;

  if (quantity <= 0) return 0;

  if (!item.isSpecialOffer && item.product?.id === ROTI_WARMER_ID) {
    return (
      ROTI_WARMER_FIRST_PRICE +
      (quantity - 1) * ROTI_WARMER_ADDITIONAL_PRICE
    );
  }

  if (!item.isSpecialOffer && item.product?.pairOffer) {
    return getProductLineTotal(item.product, quantity);
  }

  return getItemPrice(item) * quantity;
};

const getItemImage = (item) =>
  item.image || item.product?.images?.[0] || '';

const createOrderReference = () => {
  const now = new Date();
  const year = String(now.getFullYear()).slice(-2);
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const random = Math.floor(1000 + Math.random() * 9000);

  return `VK-${year}${month}${day}-${random}`;
};

function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const errorRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    address: '',
    notes: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('');
  const [advancePaymentConfirmed, setAdvancePaymentConfirmed] =
    useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderReference, setOrderReference] = useState('');
  const [receiptData, setReceiptData] = useState(null);

  useEffect(() => {
    if (orderReference) {
      window.scrollTo(0, 0);
    }
  }, [orderReference]);

  useEffect(() => {
    if (error && errorRef.current) {
      errorRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }, [error]);

  const cartItems = items
    .map((item) => {
      const product = getProductById(item.productId);

      if (!product && !item.isSpecialOffer) return null;

      return {
        ...item,
        product: product || null
      };
    })
    .filter(Boolean);

  const hasBusinessOffer = cartItems.some(
    (item) => item.isSpecialOffer && item.requiresAdvancePayment
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + getItemLineTotal(item),
    0
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value
    }));

    if (name === 'city') setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!formData.fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }

    if (!formData.phone.trim()) {
      setError('Please enter your mobile/WhatsApp number.');
      return;
    }

    if (!formData.city.trim()) {
      setError('Please enter your city.');
      return;
    }

    if (!formData.address.trim()) {
      setError('Please enter your delivery address.');
      return;
    }

    if (!paymentMethod) {
      setError('Please select your preferred payment method.');
      return;
    }

    if (cartItems.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    const normalizedCity = formData.city.trim().toLowerCase();

    const isSupportedCity =
      normalizedCity.includes('rawalpindi') ||
      normalizedCity.includes('islamabad');

    if (!isSupportedCity) {
      setError(
        'Delivery is currently available only in Islamabad and Rawalpindi. Please check your city.'
      );
      return;
    }

    if (hasBusinessOffer && paymentMethod !== 'advance') {
      setError(
        'Special business offers require full advance payment before dispatch. Please select bank transfer.'
      );
      return;
    }

    if (hasBusinessOffer && !advancePaymentConfirmed) {
      setError(
        'Please confirm that you understand the advance-payment terms for the special business offer.'
      );
      return;
    }

    const reference = createOrderReference();
    const isAdvancePayment = paymentMethod === 'advance';

    const paymentMethodText = isAdvancePayment
      ? 'Bank transfer — full advance payment required before dispatch'
      : 'Cash on Delivery requested — subject to VAULT KHAZANA confirmation and own/trusted rider availability';

    const orderDetails = cartItems
      .map((item, index) => {
        const quantity = Number(item.quantity) || 0;
        const lineTotal = getItemLineTotal(item);

        const details = [
          `${index + 1}. ${getItemName(item)}`,
          item.variantLabel
            ? `Selected option: ${item.variantLabel}`
            : null,
          `Quantity: ${formatQuantity(quantity, getItemUnitLabel(item))}`,
          `Price: ${getItemPriceDescription(item)}`,
          `Subtotal: ${formatPrice(lineTotal)}`
        ].filter(Boolean);

        if (item.isSpecialOffer) {
          details.push('Order type: Special offer');
        }

        if (item.requiresAdvancePayment) {
          details.push('Payment requirement: Advance payment only');
        }

        return details.join(' | ');
      })
      .join('\n');

    const orderNotes = [
      formData.notes.trim(),
      isAdvancePayment
        ? 'Customer selected bank transfer. Full product payment must be received and verified before dispatch. Delivery arrangements and charges will be confirmed separately.'
        : 'Customer requested Cash on Delivery. COD is NOT confirmed by this order submission. VAULT KHAZANA must first confirm address eligibility and availability of its own or trusted rider. If third-party dispatch is required, advance payment will be requested before dispatch.',
      isAdvancePayment ? PAYMENT_DEADLINE_TEXT : '',
      isAdvancePayment ? PAYMENT_REFERENCE_TEXT : '',
      isAdvancePayment ? PAYMENT_VERIFICATION_TEXT : '',
      isAdvancePayment ? PAYMENT_EXPIRY_TEXT : '',
      hasBusinessOffer
        ? 'Customer confirmed the special business-offer advance-payment terms.'
        : ''
    ]
      .filter(Boolean)
      .join('\n');

    const orderDate = new Date().toLocaleString('en-PK', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Karachi'
    });

    const receiptItems = cartItems.map((item) => ({
      name: getItemName(item),
      variantLabel: item.variantLabel || '',
      quantity: Number(item.quantity) || 0,
      unitLabel: getItemUnitLabel(item),
      priceBasis: getItemPriceDescription(item),
      lineTotal: getItemLineTotal(item)
    }));

    const receiptSnapshot = {
      reference,
      orderDate,
      paymentMethod,
      paymentMethodText,
      isAdvancePayment,
      customer: {
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        city: formData.city.trim(),
        address: formData.address.trim()
      },
      items: receiptItems,
      subtotal
    };

    const formPayload = {
      access_key: '858a488b-0047-4d78-adb5-5ba47a8d2ca6',
      subject: `VAULT KHAZANA Order ${reference}`,
      from_name: 'VAULT KHAZANA Website',
      name: formData.fullName.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      city: formData.city.trim(),
      address: formData.address.trim(),
      payment_method: paymentMethodText,
      order_reference: reference,
      order_subtotal: formatPrice(subtotal),
      order_details: orderDetails,
      notes: orderNotes,
      botcheck: ''
    };

    try {
      setIsSubmitting(true);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(formPayload)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Unable to submit your order. Please try again.'
        );
      }

      setReceiptData(receiptSnapshot);
      clearCart();
      setOrderReference(reference);
    } catch (submissionError) {
      setError(
        submissionError.message ||
        'Unable to submit your order. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildReceiptText = () => {
    if (!receiptData) return '';

    const lines = [
      'VAULT KHAZANA',
      'ORDER SUMMARY',
      '',
      `Order Reference: ${receiptData.reference}`,
      `Order Date: ${receiptData.orderDate}`,
      `Payment Method: ${receiptData.paymentMethodText}`,
      '',
      'CUSTOMER DETAILS',
      `Name: ${receiptData.customer.fullName}`,
      `Phone: ${receiptData.customer.phone}`,
      receiptData.customer.email
        ? `Email: ${receiptData.customer.email}`
        : '',
      `City: ${receiptData.customer.city}`,
      `Address: ${receiptData.customer.address}`,
      '',
      'ORDERED PRODUCTS',
      ...receiptData.items.flatMap((item, index) => [
        `${index + 1}. ${item.name}`,
        item.variantLabel ? `   Option: ${item.variantLabel}` : '',
        `   Quantity: ${formatQuantity(item.quantity, item.unitLabel)}`,
        `   Price: ${item.priceBasis}`,
        `   Line total: ${formatPrice(item.lineTotal)}`
      ].filter(Boolean)),
      '',
      `PRODUCT SUBTOTAL: ${formatPrice(receiptData.subtotal)}`,
      '',
      receiptData.isAdvancePayment
        ? 'BANK TRANSFER PAYMENT DETAILS'
        : 'CASH ON DELIVERY REQUEST',
      ...(receiptData.isAdvancePayment
        ? [
            'Bank: Meezan Bank Limited',
            'Account Title: Raja Imran Yousaf',
            'IBAN: PK76MEZN0003360111492134',
            `Amount Payable: ${formatPrice(receiptData.subtotal)} (delivery charges confirmed separately)`,
            '',
            'IMPORTANT PAYMENT TERMS',
            '1. Full payment for products is required before dispatch.',
            '2. This is an order summary and payment request, not proof of payment.',
            `3. ${PAYMENT_VERIFICATION_TEXT}`,
            `4. ${PAYMENT_DEADLINE_TEXT}`,
            `5. ${PAYMENT_REFERENCE_TEXT}`,
            `6. ${PAYMENT_EXPIRY_TEXT}`,
            '7. Products will be dispatched only after payment is verified and availability is confirmed.'
          ]
        : [
            'COD has been requested but is NOT yet confirmed.',
            'VAULT KHAZANA must confirm address eligibility and own/trusted rider availability.',
            'If third-party dispatch is required, advance payment will be requested before dispatch.',
            'Do not treat this order summary as confirmation of COD, dispatch or delivery.'
          ]),
      '',
      'Delivery arrangements and charges will be confirmed separately.',
      '',
      'VAULT KHAZANA — Packaging & Food-Service Supplies'
    ];

    return lines.filter((line) => line !== '').join('\n');
  };

  const handleShareReceipt = () => {
    if (!receiptData) return;

    const productLines = receiptData.items.map((item, index) => {
      const option = item.variantLabel ? ` (${item.variantLabel})` : '';
      return `${index + 1}. ${item.name}${option} — ${formatQuantity(item.quantity, item.unitLabel)} — ${formatPrice(item.lineTotal)}`;
    });

    const paymentMessage = receiptData.isAdvancePayment
      ? 'I selected bank transfer and understand that full payment must be received and verified before dispatch.'
      : 'I requested Cash on Delivery. I understand COD is not confirmed until VAULT KHAZANA checks my address and confirms own/trusted rider availability.';

    const message = [
      'Hello VAULT KHAZANA,',
      '',
      'I have submitted an order through your website.',
      `Order Reference: ${receiptData.reference}`,
      `Name: ${receiptData.customer.fullName}`,
      `Phone: ${receiptData.customer.phone}`,
      '',
      'Items:',
      ...productLines,
      '',
      `Product Subtotal: ${formatPrice(receiptData.subtotal)}`,
      `Payment preference: ${receiptData.paymentMethodText}`,
      '',
      paymentMessage,
      'Please confirm my order and advise me about delivery charges and arrangements.',
      '',
      'Thank you.'
    ].join('\n');

    const whatsappUrl =
      `https://wa.me/923335513428?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  if (orderReference && receiptData) {
    return (
      <main className="checkout-page checkout-receipt-page">
        <div className="checkout-container">
          <section className="checkout-success">
            <div className="checkout-success-icon" aria-hidden="true">
              ✓
            </div>

            <p className="checkout-eyebrow">Order Received</p>
            <h1>Your Order Summary</h1>

            <p className="checkout-success-text">
              Your order request has been received. VAULT KHAZANA will review
              your order and confirm availability and delivery arrangements.
            </p>
          </section>

          <section
            className="checkout-receipt"
            id="printable-order-receipt"
          >
            <header className="checkout-receipt-header">
              <p className="checkout-eyebrow">VAULT KHAZANA</p>
              <h2>Order Summary</h2>
              <p>Packaging &amp; Food-Service Supplies</p>
            </header>

            <div className="checkout-receipt-status">
              <span>Order Status</span>
              <strong>
                {receiptData.isAdvancePayment
                  ? 'AWAITING ADVANCE PAYMENT'
                  : 'COD REQUEST — PENDING CONFIRMATION'}
              </strong>
            </div>

            <div className="checkout-receipt-meta">
              <div>
                <span>Order Reference</span>
                <strong>{receiptData.reference}</strong>
              </div>

              <div>
                <span>Order Date</span>
                <strong>{receiptData.orderDate}</strong>
              </div>
            </div>

            <section className="checkout-receipt-section">
              <h3>Customer Details</h3>
              <p><strong>Name:</strong> {receiptData.customer.fullName}</p>
              <p><strong>Mobile / WhatsApp:</strong> {receiptData.customer.phone}</p>

              {receiptData.customer.email && (
                <p><strong>Email:</strong> {receiptData.customer.email}</p>
              )}

              <p><strong>City:</strong> {receiptData.customer.city}</p>
              <p><strong>Delivery Address:</strong> {receiptData.customer.address}</p>
            </section>

            <section className="checkout-receipt-section">
              <h3>Products Ordered</h3>

              <div className="checkout-receipt-table-wrap">
                <table className="checkout-receipt-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Qty</th>
                      <th>Pricing</th>
                      <th>Line Total</th>
                    </tr>
                  </thead>

                  <tbody>
                    {receiptData.items.map((item, index) => (
                      <tr key={`${item.name}-${index}`}>
                        <td>
                          <strong>{item.name}</strong>
                          {item.variantLabel && <small>{item.variantLabel}</small>}
                        </td>
                        <td>{formatQuantity(item.quantity, item.unitLabel)}</td>
                        <td><small>{item.priceBasis}</small></td>
                        <td>{formatPrice(item.lineTotal)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="checkout-receipt-subtotal">
                <span>Product Subtotal</span>
                <strong>{formatPrice(receiptData.subtotal)}</strong>
              </div>
            </section>

            <section className="checkout-receipt-section">
              <h3>Selected Payment Method</h3>
              <p>{receiptData.paymentMethodText}</p>

              {receiptData.isAdvancePayment ? (
                <div className="checkout-receipt-bank-details">
                  <h3>Bank Transfer Payment Details</h3>
                  <p><strong>Bank:</strong> Meezan Bank Limited</p>
                  <p><strong>Account Title:</strong> Raja Imran Yousaf</p>
                  <p><strong>IBAN:</strong> PK76MEZN0003360111492134</p>
                  <p>
                    <strong>Amount Payable:</strong>{' '}
                    {formatPrice(receiptData.subtotal)}
                    {' '}(product subtotal; delivery charges confirmed separately)
                  </p>
                  <p>
                    Please verify the account title before transferring.
                    Your order remains awaiting payment until VAULT KHAZANA
                    verifies receipt of funds.
                  </p>
                  <p>{PAYMENT_DEADLINE_TEXT}</p>
                  <p>{PAYMENT_REFERENCE_TEXT}</p>
                  <p>{PAYMENT_VERIFICATION_TEXT}</p>
                  <p>{PAYMENT_EXPIRY_TEXT}</p>
                </div>
              ) : (
                <p>
                  Your COD request is not yet confirmed. It depends on your
                  address, eligibility and the availability of our own or
                  trusted rider. If third-party dispatch is required, advance
                  payment will be requested before dispatch.
                </p>
              )}
            </section>

            <section className="checkout-receipt-section checkout-receipt-terms">
              <h3>Important Terms &amp; Conditions</h3>
              <ol>
                <li>
                  This document confirms receipt of an order request. It is
                  not proof of payment, dispatch or delivery.
                </li>
                <li>
                  Product availability and delivery arrangements are subject
                  to confirmation by VAULT KHAZANA.
                </li>
                {receiptData.isAdvancePayment ? (
                  <>
                    <li>
                      Full product payment must be received and verified
                      before dispatch.
                    </li>
                    <li>
                      Bank-transfer payment should be completed within
                      48 hours of receiving the payment request.
                    </li>
                  </>
                ) : (
                  <li>
                    COD is only a request at this stage. VAULT KHAZANA must
                    confirm eligibility and own/trusted rider availability.
                    Third-party dispatch requires advance payment.
                  </li>
                )}
                <li>
                  Delivery charges and arrangements will be confirmed
                  separately before dispatch.
                </li>
                <li>
                  Changes, cancellations and refunds are handled according
                  to VAULT KHAZANA's applicable policies and relevant
                  consumer protection requirements.
                </li>
              </ol>

              <p className="checkout-receipt-disclaimer">
                This document records the products requested and their
                product cost only. Delivery charges are separate.
              </p>
            </section>

            <footer className="checkout-receipt-footer">
              VAULT KHAZANA — Packaging &amp; Food-Service Supplies
            </footer>
          </section>

          <div className="checkout-receipt-actions no-print">
            <button
              type="button"
              className="checkout-submit-button"
              onClick={() => window.print()}
            >
              Print / Save as PDF
            </button>

            <button
              type="button"
              className="checkout-receipt-share-button"
              onClick={handleShareReceipt}
            >
              Message VAULT KHAZANA on WhatsApp
            </button>

            <Link to="/" className="checkout-primary-button">
              Continue Shopping
            </Link>

            <p className="checkout-whatsapp-note">
              WhatsApp will open with a prepared message. Please review it
              and tap Send to contact VAULT KHAZANA.
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="checkout-page">
        <div className="checkout-container">
          <section className="checkout-empty">
            <p className="checkout-eyebrow">Checkout</p>
            <h1>Your Cart Is Empty</h1>
            <p>Add some products to your cart before proceeding to checkout.</p>
            <Link to="/" className="checkout-primary-button">
              Continue Shopping
            </Link>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-header">
          <p className="checkout-eyebrow">Secure Checkout</p>
          <h1>Complete Your Order</h1>
          <p>
            Enter your details and select your preferred payment method.
            All orders and delivery arrangements are subject to confirmation.
          </p>
        </div>

        {error && (
          <div
            ref={errorRef}
            className="checkout-error"
            role="alert"
            aria-live="assertive"
          >
            {error}
          </div>
        )}

        <div className="checkout-layout">
          <section className="checkout-card">
            <div className="checkout-card-header">
              <p className="checkout-step">01</p>
              <div>
                <h2>Customer Information</h2>
                <p>Where should we contact you?</p>
              </div>
            </div>

            <form id="checkout-form" onSubmit={handleSubmit}>
              <div className="checkout-field">
                <label htmlFor="fullName">
                  Full Name <span>*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="phone">
                  Mobile / WhatsApp <span>*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="03XX XXXXXXX"
                  autoComplete="tel"
                  required
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="email">
                  Email <small>(optional)</small>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="city">
                  City <span>*</span>
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Your city"
                  autoComplete="address-level2"
                  required
                />
                <small>
                  We currently deliver only in Islamabad and Rawalpindi.
                </small>
              </div>

              <div className="checkout-field">
                <label htmlFor="address">
                  Delivery Address <span>*</span>
                </label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Complete delivery address"
                  autoComplete="street-address"
                  rows="4"
                  required
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="notes">
                  Order Notes <small>(optional)</small>
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Any special instructions?"
                  rows="3"
                />
              </div>

              {hasBusinessOffer && (
                <div className="checkout-business-terms">
                  <h3>Special Business Offer Terms</h3>
                  <p>
                    This offer requires full advance payment before dispatch.
                    COD is not available for this offer. Shipping arrangements
                    and charges will be confirmed separately.
                  </p>

                  <label className="checkout-business-confirmation">
                    <input
                      type="checkbox"
                      checked={advancePaymentConfirmed}
                      onChange={(event) =>
                        setAdvancePaymentConfirmed(event.target.checked)
                      }
                    />
                    <span>
                      I understand and accept the advance-payment and
                      dispatch terms for this special offer.
                    </span>
                  </label>
                </div>
              )}
            </form>
          </section>

          <section className="checkout-card checkout-summary-card">
            <div className="checkout-card-header">
              <p className="checkout-step">02</p>
              <div>
                <h2>Order Summary</h2>
                <p>Review your items before placing the order.</p>
              </div>
            </div>

            <div className="checkout-items">
              {cartItems.map((item) => {
                const quantity = Number(item.quantity) || 0;
                const lineTotal = getItemLineTotal(item);
                const name = getItemName(item);
                const image = getItemImage(item);

                return (
                  <div
                    className="checkout-item"
                    key={item.lineId || item.productId}
                  >
                    <div className="checkout-item-image">
                      {image ? (
                        <img src={image} alt={name} />
                      ) : (
                        <div className="checkout-item-image-placeholder">
                          No image
                        </div>
                      )}
                    </div>

                    <div className="checkout-item-details">
                      <h3>{name}</h3>

                      {item.variantLabel && <p>{item.variantLabel}</p>}

                      <p>
                        {formatQuantity(quantity, getItemUnitLabel(item))}
                      </p>

                      <small>{getItemPriceDescription(item)}</small>

                      {item.requiresAdvancePayment && (
                        <small>Advance payment required</small>
                      )}
                    </div>

                    <strong className="checkout-item-total">
                      {formatPrice(lineTotal)}
                    </strong>
                  </div>
                );
              })}
            </div>

            <div className="checkout-payment">
              <div className="checkout-payment-header">
                <span>Choose Payment Method</span>
              </div>

              {!hasBusinessOffer && (
                <label className="checkout-payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(event) => setPaymentMethod(event.target.value)}
                  />
                  <span>
                    <strong>Request Cash on Delivery (COD)</strong>
                    <small>
                      Available only when your address is eligible and our
                      own or trusted rider is available. COD is not confirmed
                      until VAULT KHAZANA approves your request. If third-party
                      dispatch is needed, advance payment will be required.
                    </small>
                  </span>
                </label>
              )}

              <label className="checkout-payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="advance"
                  checked={paymentMethod === 'advance'}
                  onChange={(event) => setPaymentMethod(event.target.value)}
                />
                <span>
                  <strong>Bank Transfer — Full Advance Payment</strong>
                  <small>
                    Full payment for products is required and must be verified
                    before dispatch. Payment instructions will appear after
                    you submit your order. Complete payment within 48 hours
                    of receiving the payment request.
                  </small>
                </span>
              </label>

              {hasBusinessOffer && (
                <p className="checkout-payment-note">
                  A special business offer is in your cart. Bank transfer
                  advance payment is required for this order.
                </p>
              )}
            </div>

            <div className="checkout-totals">
              <div className="checkout-total-row checkout-grand-total">
                <span>Product Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
            </div>

            <p
              style={{
                margin: '16px 0 0',
                color: '#667085',
                fontSize: '13px',
                lineHeight: 1.6,
                textAlign: 'center'
              }}
            >
              Please review our{' '}
              <Link
                to="/shipping-policy"
                style={{
                  color: '#1F3A5C',
                  fontWeight: 700,
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px'
                }}
              >
                Shipping &amp; Payment Policy
              </Link>{' '}
              before placing your order.
            </p>

            <button
              type="submit"
              form="checkout-form"
              className="checkout-submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting Order...' : 'Place Order'}
            </button>

            <Link to="/cart" className="checkout-back-link">
              ← Back to Cart
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}

export default CheckoutPage;
