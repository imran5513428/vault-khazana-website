
import React from 'react';
import { Link } from 'react-router-dom';

const guides = [
  {
    id: 'food-packaging',
    category: 'Packaging & Food Service',
    title: 'How to Choose Food Packaging for a Small Business',
    intro: 'The right package protects the product, supports safe handling and makes daily operations easier. Start with the food and delivery journey rather than choosing a container by appearance alone.',
    sections: [
      ['Start with the food', 'Consider whether the food is hot or cold, liquid or dry, oily or acidic, and whether it releases steam. A package suitable for a dry snack may be unsuitable for soup or a hot meal. Ask the supplier for the intended use and any relevant food-contact documentation.'],
      ['Check the complete journey', 'Think about filling, closing, stacking, transport and the moment the customer opens the package. A lid that fits securely, a base that stays stable and a size that suits the portion can matter more than a low unit price.'],
      ['Compare total cost', 'Compare the price per usable package, not just the price per carton. Include lids, sleeves, labels, storage space, damaged units and minimum order quantities. Ask whether prices include taxes and delivery.'],
      ['Test before committing', 'Order a small sample quantity where possible. Check fit, leakage, handling, temperature suitability and how the package performs during a realistic delivery test. Do not rely on a product photograph alone.']
    ],
    checklist: ['Food type and serving temperature', 'Food-contact suitability and supplier documentation', 'Secure closure and leak resistance where needed', 'Correct size and portion capacity', 'Stacking, storage and delivery performance', 'Unit cost, minimum order and replenishment time']
  },
  {
    id: 'container-materials',
    category: 'Packaging & Food Service',
    title: 'Food Container Materials: What Buyers Should Understand',
    intro: 'Material names alone do not tell you whether a container is suitable. The intended food, temperature, contact time and manufacturer instructions all matter.',
    sections: [
      ['Do not choose by appearance', 'Clear, paper-based, foil and plastic containers each serve different purposes. A material that looks sturdy is not automatically suitable for hot filling, reheating, freezing or oily foods.'],
      ['Ask about intended use', 'Before ordering, ask the manufacturer or supplier which foods and temperature ranges the item is designed for. Request applicable food-contact declarations or compliance information for the market where the product will be sold.'],
      ['Understand the lid and full pack', 'A container and lid should be assessed as a system. Confirm that the lid is compatible, closes consistently and remains secure during stacking and transport. A container without its correct lid may not perform as expected.'],
      ['Check local requirements', 'Food-contact rules differ by country and product type. Importers and food businesses should confirm the requirements of their own jurisdiction instead of assuming that a general label or overseas certificate covers every use.']
    ],
    checklist: ['Exact material and product specification', 'Manufacturer-stated temperature limits', 'Intended food types and contact conditions', 'Matching lid or closure specification', 'Relevant market-specific compliance documents', 'Recycling or disposal instructions where available']
  },
  {
    id: 'packaging-costs',
    category: 'Small Business Equipment',
    title: 'How to Compare Packaging Costs and Minimum Order Quantities',
    intro: 'A low quoted price can become expensive if the minimum order is too large, the package wastes storage space or the specification does not suit your product.',
    sections: [
      ['Calculate a usable-unit cost', 'Divide the total purchase cost by the number of usable pieces. Include freight, taxes, payment charges, labels, lids and expected wastage when those costs apply. Keep separate calculations for different sizes and variants.'],
      ['Understand the minimum order', 'Ask whether the minimum applies per size, colour, print design or combined order. A supplier may quote an attractive price that only applies at a quantity your business cannot use quickly.'],
      ['Balance price with stock risk', 'Large orders can reduce unit cost but tie up cash and storage. Estimate weekly usage and choose a quantity that you can store safely and use before the product becomes damaged, outdated or unsuitable.'],
      ['Compare like with like', 'Make sure quotations use the same dimensions, material, thickness or weight, capacity, lid type, print coverage and packing quantity. If specifications differ, the prices are not directly comparable.']
    ],
    checklist: ['Price per usable piece', 'Minimum quantity by variant', 'Delivery, taxes and other charges', 'Specification and sample approval', 'Storage capacity and expected usage', 'Lead time and repeat-order availability']
  },
  {
    id: 'crockery',
    category: 'Crockery & Tableware',
    title: 'A Practical Guide to Choosing Crockery for Home and Food Businesses',
    intro: 'Crockery should suit the meals being served, the way it will be washed and stored, and the setting in which it will be used. The best choice is not necessarily the heaviest or most decorative one.',
    sections: [
      ['Choose for the use case', 'Everyday home dining, a café, a buffet and a catering operation have different needs. Consider plate sizes, bowl depth, serving pieces, table space and how frequently items will be handled.'],
      ['Compare construction and finish', 'Ask about the material, glaze, edge finish and care instructions. Check for consistent sizing, stable bases, smooth food-contact surfaces and visible defects. Product descriptions should identify the actual material rather than relying on broad words such as premium.'],
      ['Plan washing and replacement', 'Confirm whether the manufacturer permits dishwasher or microwave use; do not assume these features. For a business, consider whether replacement pieces can be purchased later and whether the range is likely to remain available.'],
      ['Buy a sample set first', 'Where possible, inspect or order a small quantity before purchasing for a full service. Check weight, balance, stacking, appearance under your lighting and how the pieces fit your storage shelves.']
    ],
    checklist: ['Intended home or commercial use', 'Material and care instructions', 'Dimensions, capacity and weight', 'Stackability and storage footprint', 'Replacement availability', 'Sample inspection before bulk purchase']
  },
  {
    id: 'utensils',
    category: 'Kitchenware & Utensils',
    title: 'Kitchen Utensils: Materials, Uses and What to Check Before Buying',
    intro: 'A useful utensil should match the task, cookware surface and cleaning routine. Material, handle design and manufacturer care instructions are more informative than a long list of marketing claims.',
    sections: [
      ['Match the tool to the task', 'List the jobs you perform most often: stirring, turning, serving, whisking, measuring or food preparation. Choose shapes and sizes that make those jobs comfortable and practical.'],
      ['Check material compatibility', 'Utensils may be made from stainless steel, wood, silicone, nylon or combinations of materials. Check the stated heat limits and whether the utensil is suitable for the cookware surface you use. Avoid assuming that every silicone or plastic utensil is suitable for high heat.'],
      ['Inspect handles and joints', 'Look for a secure connection between the handle and working end, comfortable grip, smooth edges and a design that can be cleaned properly. Crevices and loose joints can make cleaning difficult.'],
      ['Read care instructions', 'Confirm whether the item is dishwasher-safe, hand-wash only or subject to other care restrictions. Follow the manufacturer instructions, especially for wooden handles, coated surfaces and multi-material tools.']
    ],
    checklist: ['Task and utensil dimensions', 'Material and stated heat limits', 'Cookware-surface compatibility', 'Handle comfort and joint quality', 'Cleaning and care instructions', 'Warranty and replacement information']
  },
  {
    id: 'label-printer',
    category: 'Small Business Equipment',
    title: 'How to Choose a Label Printer for a Small Business',
    intro: 'A label printer should be selected around the labels you need to produce, the software you use and the volume you expect. Check compatibility before comparing printer prices.',
    sections: [
      ['Define the label job', 'Write down the label width and height, whether you need barcodes, product names, shipping labels or date labels, and whether printing will be occasional or continuous. Different jobs can require different printer types.'],
      ['Check media and connection compatibility', 'Confirm supported label rolls, maximum print width, print resolution, connection options and compatibility with your phone or computer. Check that the software supports the operating system and workflow you actually use.'],
      ['Calculate running costs', 'Compare the printer price with the cost and availability of compatible labels, ribbons if required, replacement parts and any software fees. A low-cost device may have expensive or difficult-to-source consumables.'],
      ['Test a real workflow', 'Before buying, verify that the printer can create the exact label layout you need. Test barcode readability with your intended scanner, check print alignment and confirm that the workflow is practical for the people who will use it.']
    ],
    checklist: ['Label size and print type', 'Expected daily or weekly volume', 'Phone/computer and software compatibility', 'Label and ribbon availability', 'Consumable cost per label', 'Warranty, support and replacement parts']
  }
];

const styles = {
  page: { maxWidth: 1120, margin: '0 auto', padding: '42px 20px 64px', color: '#253247' },
  eyebrow: { color: '#B66A20', fontWeight: 700, letterSpacing: '.12em', fontSize: 12, textTransform: 'uppercase' },
  title: { color: '#1F3A5C', fontSize: 'clamp(30px, 5vw, 46px)', lineHeight: 1.12, margin: '10px 0 14px' },
  intro: { maxWidth: 780, fontSize: 18, lineHeight: 1.7, color: '#526174' },
  standards: { background: '#F5F7FA', border: '1px solid #DCE3EB', borderLeft: '4px solid #E67E22', padding: '20px 22px', borderRadius: 8, lineHeight: 1.7, margin: '26px 0 18px' },
  standardsTitle: { color: '#1F3A5C', fontSize: 20, margin: '0 0 10px' },
  standardsText: { color: '#455468', margin: '9px 0' },
  policyLink: { color: '#1F5A83', fontWeight: 700, textDecoration: 'none' },
  notice: { color: '#647184', fontSize: 14, lineHeight: 1.65, margin: '0 0 30px' },
  featured: { border: '1px solid #DCE3EB', borderLeft: '4px solid #E67E22', borderRadius: 12, padding: 22, background: '#F5F7FA', margin: '28px 0 20px' },
  featuredTitle: { color: '#1F3A5C', fontSize: 'clamp(21px, 3vw, 27px)', lineHeight: 1.3, margin: '10px 0' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 14, margin: '24px 0 44px' },
  card: { border: '1px solid #DCE3EB', borderRadius: 12, padding: 18, background: '#fff' },
  category: { color: '#A45A18', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em' },
  article: { borderTop: '1px solid #DCE3EB', padding: '32px 0' },
  h2: { color: '#1F3A5C', fontSize: 27, lineHeight: 1.25, margin: '8px 0 12px' },
  h3: { color: '#1F3A5C', fontSize: 18, margin: '22px 0 7px' },
  p: { lineHeight: 1.75, color: '#455468', margin: '8px 0' },
  list: { paddingLeft: 22, lineHeight: 1.8, color: '#455468' },
  link: { color: '#1F5A83', fontWeight: 700, textDecoration: 'none' }
};

function GuidesPage() {
  return (
    <main style={styles.page}>
      <p style={styles.eyebrow}>VAULT KHAZANA · PRACTICAL BUYING ADVICE</p>

      <h1 style={styles.title}>Guides &amp; Buying Advice</h1>

      <p style={styles.intro}>
        Clear, practical checklists to help households, restaurants,
        cafés and small businesses make more informed purchasing
        decisions across packaging, tableware, kitchen tools and
        business equipment.
      </p>

      <section style={styles.standards} aria-labelledby="editorial-standards-heading">
        <h2 id="editorial-standards-heading" style={styles.standardsTitle}>
          Our Editorial Standards
        </h2>
        <p style={styles.standardsText}>
          Every guide published here is based on genuine research.
          We draw on manufacturer specifications, official product
          documentation, and reputable independent reviews, and we
          clearly separate manufacturer claims from independent findings.
        </p>
        <p style={styles.standardsText}>
          We do not invent product tests, ratings, or reviews. If we
          have not personally tested a product, we say so. Where a
          product has a real limitation, we explain it rather than omit it.
        </p>
        <p style={styles.standardsText}>
          Some guides link to products through affiliate partnerships,
          which are always disclosed. Our conclusions are not determined
          by commission — our goal is to help you make a better decision,
          not simply to promote a product.
        </p>
        <p style={styles.standardsText}>
          <Link to="/editorial-policy" style={styles.policyLink}>
            Read our full Editorial Policy →
          </Link>
        </p>
      </section>

      <p style={styles.notice}>
        These guides provide general buying guidance, not product
        testing or certification. Specifications and rules vary by
        manufacturer and country. Always verify exact product details
        and applicable local requirements before purchasing.
      </p>

      {/* Latest guide first */}
      <section className="featured-guide" style={styles.featured}>
        <span style={styles.category}>LATEST · COOKWARE &amp; KITCHEN</span>
        <h2 style={styles.featuredTitle}>
          Cookware Buying Guide: How to Choose the Right Pots and Pans for Your Kitchen
        </h2>
        <p style={styles.p}>
          Stainless steel, ceramic nonstick, cast iron or carbon steel?
          Understand the differences between cookware materials, when
          individual pieces make more sense than a large set, and what
          to check about cooktop compatibility, safety, care and warranties.
          Includes researched examples and independent testing context.
        </p>
        <Link to="/guides/cookware-buying-guide" style={styles.link}>
          Read the full buying guide →
        </Link>
      </section>

      <section className="featured-guide" style={styles.featured}>
        <span style={styles.category}>COFFEE &amp; BREWING · BUYING GUIDE</span>
        <h2 style={styles.featuredTitle}>
          Coffee Makers for Solo Cooks: AeroPress, Hario V60 or Ratio Four?
        </h2>
        <p style={styles.p}>
          A research-based comparison of three different coffee routines:
          the portable AeroPress Original, manual Hario V60 pour-over
          and automated Ratio Four. Explore independent testing,
          owner feedback, practical differences and electrical
          compatibility before choosing.
        </p>
        <Link to="/guides/coffee-makers-for-solo-cooks" style={styles.link}>
          Read the full buying guide →
        </Link>
      </section>

      <section className="featured-guide" style={styles.featured}>
        <span style={styles.category}>KITCHEN &amp; COOKING · BUYING GUIDE</span>
        <h2 style={styles.featuredTitle}>
          Small Electric Pressure Cookers for Solo Cooks: What a 3-Quart Instant Pot Can—and Cannot—Do
        </h2>
        <p style={styles.p}>
          A research-based look at the 3-quart Instant Pot Duo Mini:
          its practical cooking capacity, strengths, limitations,
          safety considerations and the important electrical differences
          international buyers should check before purchasing.
        </p>
        <Link to="/guides/small-electric-pressure-cookers-for-solo-cooks" style={styles.link}>
          Read the full buying guide →
        </Link>
      </section>

      <section className="featured-guide" style={styles.featured}>
        <span style={styles.category}>KITCHEN &amp; COOKING · BUYING GUIDE</span>
        <h2 style={styles.featuredTitle}>
          Immersion Blenders for Solo Cooks: What Should You Look for Before Buying?
        </h2>
        <p style={styles.p}>
          A practical, research-based look at two different corded
          immersion blenders: the Braun MultiQuick 7 MQ7035X and
          KitchenAid Classic 5KHBV53. Compare their features,
          accessories, independent review findings and limitations
          before deciding which type suits your kitchen.
        </p>
        <Link to="/guides/immersion-blenders-for-solo-cooks" style={styles.link}>
          Read the full buying guide →
        </Link>
      </section>

      <section className="featured-guide" style={styles.featured}>
        <span style={styles.category}>KITCHEN &amp; COOKING · BUYING GUIDE</span>
        <h2 style={styles.featuredTitle}>
          Smart Kitchen Gadgets for Solo Cooks: What Is Actually Worth the Counter Space?
        </h2>
        <p style={styles.p}>
          Cooking for one has different practical needs. Explore our
          research-based comparison of a compact air fryer, mini rice
          cooker and smart wireless meat thermometer — including their
          limitations, model details and important considerations for
          international buyers.
        </p>
        <Link to="/guides/smart-kitchen-gadgets-for-solo-cooks" style={styles.link}>
          Read the full buying guide →
        </Link>
      </section>

      <h2 style={{ ...styles.h2, fontSize: 23 }}>Browse the guides</h2>

      <div style={styles.grid}>
        {guides.map((guide) => (
          <article key={guide.id} style={styles.card}>
            <span style={styles.category}>{guide.category}</span>
            <h3 style={{ ...styles.h3, marginTop: 9 }}>{guide.title}</h3>
            <p style={styles.p}>{guide.intro}</p>
            <a href={`#${guide.id}`} style={styles.link}>
              Read this guide ↓
            </a>
          </article>
        ))}
      </div>

      {guides.map((guide) => (
        <article id={guide.id} key={guide.id} style={styles.article}>
          <span style={styles.category}>{guide.category}</span>
          <h2 style={styles.h2}>{guide.title}</h2>
          <p style={styles.p}>{guide.intro}</p>

          {guide.sections.map(([heading, body]) => (
            <section key={heading}>
              <h3 style={styles.h3}>{heading}</h3>
              <p style={styles.p}>{body}</p>
            </section>
          ))}

          <h3 style={styles.h3}>Before you buy: a quick checklist</h3>
          <ul style={styles.list}>
            {guide.checklist.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
      ))}

      <p style={styles.p}>
        Looking for packaging for your business in Islamabad or
        Rawalpindi? Explore our{' '}
        <Link to="/business-solutions" style={styles.link}>
          Business Solutions
        </Link>
        {' '}or browse the{' '}
        <Link to="/" style={styles.link}>Vault Khazana shop</Link>.
      </p>
    </main>
  );
}

export default GuidesPage;
