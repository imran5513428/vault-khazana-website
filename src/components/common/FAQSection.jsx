
import React from 'react';
import { Link } from 'react-router-dom';
import './faq-section.css';

const FAQS = [
  {
    question: 'What can I explore on Vault Khazana?',
    answer:
      'Vault Khazana brings together online product discovery and packaging solutions. You can explore home appliances, crockery and dining, electronics, furniture, lifestyle products and business equipment. We also offer packaging and food-service supplies for businesses in Rawalpindi and Islamabad.'
  },
  {
    question: 'Can I shop for products in Pakistan, UAE and Saudi Arabia?',
    answer:
      'We are developing shopping collections for Pakistan, the UAE, Saudi Arabia and international customers. The products and retailers available to you depend on your country. Always check the retailer website to confirm delivery to your address before placing an order.'
  },
  {
    question: 'How does buying through Vault Khazana work?',
    answer:
      'Browse a shopping category, select a product and follow its retailer link. You will be taken to the retailer website, where you can check the latest price, availability, delivery information and terms. The retailer handles your order and payment directly.'
  },
  {
    question: 'Does Vault Khazana sell or deliver affiliate products?',
    answer:
      'No. For affiliate products, Vault Khazana helps you discover products and retailer options. The retailer is responsible for accepting your order, collecting payment, arranging delivery and handling customer service, returns and refunds.'
  },
  {
    question: 'What is an affiliate link?',
    answer:
      'An affiliate link is a special link that helps a retailer identify visitors referred by a website. If you make an eligible purchase through one of our affiliate links, Vault Khazana may receive a commission. This does not add to the price you pay.'
  },
  {
    question: 'Are the prices and product availability always current?',
    answer:
      'Retailer prices, offers, stock levels and delivery charges can change. The retailer website is the final source for current prices, product availability, shipping costs and purchase conditions. Please check those details before ordering.'
  },
  {
    question: 'Can I return or exchange an affiliate product?',
    answer:
      'Returns, exchanges, warranties and refunds for affiliate purchases are governed by the retailer’s own policies. Please read those policies before buying and contact the retailer directly if you need help with an order.'
  },
  {
    question: 'What packaging products are available locally?',
    answer:
      'Our packaging department covers takeaway containers, cups, food packaging, bags and other food-service supplies. Product pages provide the available pack sizes, prices and minimum order quantities. Our local packaging service is intended for customers in Rawalpindi and Islamabad.'
  },
  {
    question: 'Can I order packaging in bulk?',
    answer:
      'Yes. Bulk requirements can be discussed for available packaging products. Share the items, quantities and delivery city so we can confirm availability, pricing and delivery arrangements before you proceed.'
  },
  {
    question: 'Can you arrange custom-printed packaging for my business?',
    answer:
      'Yes. We can connect you with an independent printing and branding partner in Islamabad. You can discuss printed cups, branded bags, labels and other packaging requirements. The printing partner will confirm the available options, quotation, payment and production arrangements.'
  },
  {
    question: 'How do I request a custom packaging quotation?',
    answer:
      'Tell us about your business, the product you want to package, approximate quantity, preferred size or style and required timeline. If you have a logo or artwork, you can share it as well. We will help direct your enquiry to the appropriate printing partner.'
  },
  {
    question: 'How can I contact Vault Khazana?',
    answer:
      'For packaging, branding and general enquiries, you can contact us through WhatsApp at +92 333 5513428 or email info@vaultkhazana.com. For an affiliate purchase, delivery or return issue, please contact the retailer that accepted your order.'
  }
];

function FAQSection() {
  return (
    <section
      id="faq"
      className="section faq-section"
      aria-labelledby="faq-heading"
    >
      <div className="container faq-layout">
        <div className="faq-intro">
          <p className="eyebrow">HERE TO HELP</p>

          <h2 id="faq-heading">Frequently Asked Questions</h2>

          <p className="faq-intro-text">
            Whether you are exploring home appliances and
            crockery, shopping from an international retailer
            or looking for packaging for your business, here
            are some useful answers.
          </p>

          <div className="faq-actions">
            <Link
              to="/discover"
              className="btn btn-accent faq-shop-button"
            >
              Explore Online Shopping <span aria-hidden="true">→</span>
            </Link>

            <Link
              to="/business-solutions"
              className="faq-business-link"
            >
              Need branded packaging? <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="faq-help-note">
            <span className="faq-help-mark" aria-hidden="true">
              ?
            </span>

            <p>
              Have a question about our local packaging
              services? Get in touch and tell us what
              you need.
            </p>
          </div>
        </div>

        <div className="faq-list">
          {FAQS.map((faq, index) => (
            <details className="faq-item" key={faq.question}>
              <summary>
                <span className="faq-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="faq-question">
                  {faq.question}
                </span>

                <span
                  className="faq-toggle"
                  aria-hidden="true"
                />
              </summary>

              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
