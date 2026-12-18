const SECTIONS = [
  {
    id: "foundation",
    label: "Foundation",
    desc: "Before any configuration can begin, Mews needs to know who you are. This section covers your property identity, the people using the system, and the settings that everything else depends on.",
    steps: [
      {
        n: 1,
        title: "Add property departments",
        concept: `<p>A <strong>department</strong> in Mews is an operational group — Reception, Housekeeping, Maintenance, F&B. They matter more than they might seem: tasks get assigned to departments, error notifications are routed to them, and routing rules reference them. If a payment fails at 2am, Mews needs to know which department owns that alert.</p>
<p>At A Lota Beds, you won't have a restaurant, but you still need at minimum <strong>Reception</strong> and <strong>Housekeeping</strong>. Every employee will be assigned to one of these, which affects what they see and what gets sent to them.</p>`,
        task: `<p>Go to <em>Settings → Property → Users → Departments → +</em>. Create the following three departments:</p>
<ul>
  <li><strong>Reception</strong> — handles front desk, check-in/out, guest queries</li>
  <li><strong>Housekeeping</strong> — room cleaning, linen, inspections</li>
  <li><strong>Maintenance</strong> — Out of Order rooms, repair tasks</li>
</ul>
<p>Give each a clear name exactly as written above. These names will appear in task lists, reports, and system notifications throughout the entire setup.</p>`,
        link: "https://help.mews.com/s/article/create-or-delete-an-employee-profile?language=en_US",
        linkLabel: "Add or remove a user (departments created here)"
      },
      {
        n: 2,
        title: "Add employees involved in system setup",
        concept: `<p>In Mews, <strong>every person who touches the system needs their own login</strong>. No shared accounts. This isn't bureaucracy — it's an audit trail. If a rate gets deleted or a bill gets closed incorrectly, Mews needs to know who did it.</p>
<p>During the setup phase, you only add the people actively configuring the system. The rest of the team (reception staff, housekeepers) comes later in task 31. For now, the rule is: if someone is clicking around in the demo environment, they need a user account.</p>
<p>Each user is assigned a <strong>department</strong> (which you just created), a <strong>learning path</strong> in Mews University, and a set of <strong>permissions</strong> that control what they can see and do.</p>`,
        task: `<p>Go to <em>Settings → Users → + Add a new user</em>. Add yourself and anyone else setting up A Lota Beds. For each user you'll need:</p>
<ul>
  <li>A valid email address (can be personal if no work email exists)</li>
  <li>Department assignment (e.g. Reception)</li>
  <li>Learning path — choose the role closest to their actual job</li>
  <li>Permissions — use Admin only for the system configurator; use role-based permissions for everyone else</li>
</ul>
<p>Mews will send each user an invitation email. They must accept it before they can log in.</p>`,
        link: "https://help.mews.com/s/article/create-or-delete-an-employee-profile?language=en_US",
        linkLabel: "Add or remove a user in Mews Operations"
      },
      {
        n: 3,
        title: "Add property invoicing and general details",
        concept: `<p>Mews charges your hotel a monthly subscription. To generate those invoices correctly, it needs your hotel's <strong>legal company name, address, and OIB (tax ID)</strong>. This is also where your billing contact email lives.</p>
<p>This is separate from how your hotel appears to guests — that's handled through the accounting configuration in the Finance section. This section is purely about the commercial relationship between your hotel and Mews.</p>`,
        task: `<p>Go to <em>Settings → Property → scroll to Subscriptions</em>. Fill in:</p>
<ul>
  <li><strong>Company name:</strong> A Lota Beds d.o.o.</li>
  <li><strong>Address:</strong> Obala Jerka Šižgorića 1, 22000 Šibenik, Croatia</li>
  <li><strong>VAT number:</strong> HR12345678901</li>
  <li><strong>Billing email:</strong> finance@alotabeds.hr</li>
</ul>
<p>Note: The VAT number needs to be validated and entered on the backend by your Onboarding Manager — share it with them directly, don't rely on this field alone.</p>`,
        link: null,
        linkLabel: "No dedicated article — handled in Property → Subscriptions"
      },
      {
        n: 4,
        title: "Upload logo",
        concept: `<p>The A Lota Beds logo appears on <strong>every bill and invoice</strong> that guests receive, on registration cards they sign at check-in, in confirmation emails, and in the booking engine. It's the first and last thing a guest sees on paper.</p>
<p>For a boutique hotel, a clean recognisable logo on a bill matters — it tells the guest the charge is legitimate. Blurry or missing logos lead to chargebacks and disputes.</p>
<p>Mews recommends a high-resolution PNG with a transparent background. The logo will be scaled automatically but starts from whatever you upload — a low-res upload will look bad at every size.</p>`,
        task: `<p>Go to <em>Settings → Property → scroll to Logo</em>. Download the official A Lota Beds logo using the button below, then upload it to Mews.</p>
<p style="margin:10px 0;"><a id="logo-dl-btn" href="/logo.png" download="alotabeds_logo.png" style="display:inline-flex;align-items:center;gap:7px;padding:8px 16px;background:rgba(201,168,76,0.15);border:1px solid rgba(201,168,76,0.4);border-radius:5px;color:#E4C46A;font-size:13px;font-weight:500;text-decoration:none;">⬇ Download A Lota Beds logo (PNG)</a></p>
<p>After downloading, go to <em>Settings → Property → scroll to Logo</em>. Click Upload and select the file. Requirements:</p>
<ul>
  <li>PNG with transparent background — this file is ready to go</li>
  <li>After uploading, open any guest bill and preview it — the logo should appear at the top</li>
</ul>
<p>This logo appears on every bill, invoice, confirmation email, and registration card your guests receive. Verify it looks right before moving on.</p>`,
        link: null,
        linkLabel: "No dedicated article — handled in Property → Logo"
      },
      {
        n: 5,
        title: "Upload sign-in image",
        concept: `<p>This image appears as the background on the <strong>Mews online check-in page</strong> — the page guests see when they complete check-in from their phone before arriving. It also appears in the booking engine when guests are browsing.</p>
<p>For A Lota Beds, this is a key branding touchpoint. A great photo of Šibenik — canals, the Damrak, city streets at night — immediately tells the guest where they're going and sets a positive expectation, even for a boutique stay.</p>
<p>It needs to be landscape format and high resolution (the image is displayed full-width on a laptop screen). Dark, blurry, or stretched images undermine confidence in the booking.</p>`,
        task: `<p>Go to <em>Settings → Property → scroll to Sign-in Image</em>. Upload a high-resolution landscape photo. For the demo:</p>
<ul>
  <li>Search <strong>Unsplash.com</strong> for "Šibenik Croatia" or "Dalmatia" — all images are free to use</li>
  <li>Choose landscape orientation, minimum 1920px wide</li>
  <li>Avoid images that are mostly dark — the Mews check-in form overlays it and needs contrast</li>
</ul>
<p>After uploading, click the preview link if available to see how the check-in page looks with your chosen image.</p>`,
        link: null,
        linkLabel: "No dedicated article — handled in Property → Sign-in Image"
      }
    ]
  },
  {
    id: "finance",
    label: "Finance",
    desc: "A hotel's accounting structure lives inside Mews. Every charge, payment, and refund gets a category. Every bill has a legal header. This section builds that financial backbone.",
    steps: [
      {
        n: 6,
        title: "Set up accounting categories",
        concept: `<p>An <strong>accounting category</strong> is the label Mews attaches to every revenue and payment line. Think of it as the chart of accounts for your hotel: Accommodation, Breakfast, Parking, City Tax, Damage Deposit. Without these, your accountant has a single undifferentiated revenue bucket — useless for reporting, tax returns, or integrations.</p>
<p>Categories are referenced by everything downstream: products, rates, payment types, and accounting integrations. Get them wrong here and you'll be fixing them across the entire system later. Categories come in two types:</p>
<ul>
  <li><strong>Revenue categories</strong> — for things you sell (room nights, products)</li>
  <li><strong>Payment categories</strong> — for how guests pay (credit card, cash, bank transfer)</li>
</ul>
<p>Each category can also carry an <strong>external code</strong> — the ledger number your accounting software uses. Essential if A Lota Beds uses accounting software like Exact, Xero, or Sage.</p>`,
        task: `<p>Go to <em>Settings → Property → Finance → Accounting Categories → +</em>. Create the following for A Lota Beds:</p>
<ul>
  <li><strong>Accommodation</strong> — Revenue, 13% VAT (Croatian standard for accommodation)</li>
  <li><strong>City Tax</strong> — Revenue, 0% VAT (Šibenik tourist tax is net of VAT)</li>
  <li><strong>Late Checkout</strong> — Revenue, 13% VAT</li>
  <li><strong>Early Check-in</strong> — Revenue, 13% VAT</li>
  <li><strong>Damage Deposit</strong> — Revenue, 0% VAT</li>
  <li><strong>F&amp;B — Café</strong> — Revenue, 13% VAT (food and non-alcoholic drinks)</li>
  <li><strong>F&amp;B — Beverages (alcohol)</strong> — Revenue, 25% VAT (Croatia taxes alcohol at 25%)</li>
  <li><strong>Credit Card</strong> — Payment category</li>
  <li><strong>Cash</strong> — Payment category</li>
</ul>
<p>For each revenue category, set the correct VAT rate. In Croatia, hotel accommodation and food are taxed at 13%, alcoholic drinks at 25%. The boravišna pristojba (tourist tax) is excluded from VAT. Getting these rates right matters — Croatian tax authorities audit hotel VAT regularly.</p>`,
        link: "https://help.mews.com/s/article/create-an-accounting-category?language=en_US",
        linkLabel: "How to create an accounting category"
      },
      {
        n: 7,
        title: "Set up accounting configuration",
        concept: `<p>The <strong>accounting configuration</strong> controls two things: how bills look to guests, and how Mews handles financial edge cases like rounding and foreign currency settlement.</p>
<p>The most important parts for A Lota Beds are the <strong>bill header and footer</strong>. The bill header contains your hotel's legal company details — the information that makes the invoice legally valid in the Croatia: company name, registered address, VAT number, and bank account (IBAN). Croatian law requires all of this on a valid invoice.</p>
<p>The bill footer is optional but useful — it's where you add thank-you messages, WiFi codes, review site links, or return booking incentives. Both are entered as <strong>HTML code</strong>, not plain text.</p>`,
        task: `<p>Go to <em>Settings → Property → Finance → Accounting Configuration</em>. In the Bill Header field, add this HTML (adjust details as needed):</p>
<ul>
  <li><strong>Bill header HTML:</strong> <em>&lt;p&gt;A Lota Beds d.o.o. · Obala Jerka Šižgorića 1, 22000 Šibenik&lt;br&gt;OIB: 12345678901 · IBAN: HR1210010051863000160&lt;/p&gt;</em></li>
  <li><strong>Bill footer HTML:</strong> <em>&lt;p&gt;Thank you for staying with A Lota Beds. We'd love to see you again — book direct at alotabeds.hr for the best rate.&lt;/p&gt;</em></li>
</ul>
<p>Also set your <strong>Invoice due days</strong> (how many days a guest has to pay an invoice — typically 14 days for corporate accounts). Save and preview a bill to confirm the header renders correctly.</p>`,
        link: "https://help.mews.com/s/article/what-is-the-accounting-configuration?language=en_US",
        linkLabel: "Accounting configuration overview"
      },
      {
        n: 8,
        title: "Set up cashier",
        concept: `<p>A <strong>cashier</strong> in Mews is a virtual cash register. When a guest pays in cash at the front desk, the cashier records the transaction and tracks the float throughout the shift. At the start of the shift, staff open the cashier with the starting balance. At the end, they close it and count the physical cash to verify it matches.</p>
<p>Even for a boutique hotel with mostly card payments, you'll always have some cash transactions — guests paying for late checkout in cash, tourists buying a forgotten toothbrush, tips. A properly configured cashier makes the end-of-shift reconciliation reliable.</p>
<p>You can create cashiers per person (each receptionist has their own) or per shift (the whole front desk shares one). Per-person is more secure and is the recommended approach.</p>`,
        task: `<p>Go to <em>Settings → Property → Finance → Cashiers → +</em>. Create one cashier for the demo:</p>
<ul>
  <li><strong>Name:</strong> Reception — Main</li>
  <li><strong>Department:</strong> Reception</li>
  <li><strong>Currency:</strong> EUR</li>
</ul>
<p>After creating it, go to the Cashier section in Mews Operations, open a cashier shift with a starting balance of EUR 200, then close it and see how the reconciliation screen looks. This is the exact flow every front desk shift will start and end with at A Lota Beds.</p>`,
        link: "https://help.mews.com/s/article/create-or-delete-a-cashier?language=en_US",
        linkLabel: "How to create a cashier in Mews Operations"
      },
      {
        n: 9,
        title: "Update exchange rates",
        optional: true,
        concept: `<p>If your hotel accepts payments in more than one currency, Mews needs <strong>exchange rates</strong> to convert foreign currency payments into your base currency for accounting purposes. Without them, Mews can't calculate the EUR value of a USD cash payment, for example.</p>
<p>A Lota Beds operates in EUR only, so this step isn't strictly needed for the demo. But understanding it matters — if you were setting up a hotel near an airport, a border town, or a tourist destination like Šibenik that attracts US and UK guests, you'd need this.</p>
<p>Mews can sync rates automatically from the European Central Bank (ECB), the Bank of England, or Open Exchange Rates. Automatic sync is strongly recommended over manual entry — exchange rates move daily and manual rates lead to reconciliation errors.</p>`,
        task: `<p>Go to <em>Settings → Property → Exchange Rates</em>. For A Lota Beds' demo, you can skip this since the hotel is EUR-only. To understand the feature:</p>
<ul>
  <li>Open the Exchange Rates settings page and review the available currency pairs</li>
  <li>Note the option to connect a live rate provider (ECB, Open Exchange Rates)</li>
  <li>Observe how a manual rate is entered vs. an automated one</li>
</ul>
<p>For any hotel you set up in a multi-currency environment, this should be one of the first finance tasks — incorrect or missing exchange rates cause downstream accounting errors that are painful to fix.</p>`,
        link: "https://help.mews.com/en/articles/4245465-set-up-your-exchange-rates",
        linkLabel: "Set up your exchange rates"
      }
    ]
  },
  {
    id: "services",
    label: "Services & Rooms",
    desc: "A hotel's core product is a room for the night. This section defines what you sell, what your rooms are, and what extras guests can add. Everything from the booking engine to housekeeping depends on getting this right.",
    steps: [
      {
        n: 10,
        title: "Set up general Stay settings",
        concept: `<p>The <strong>Stay service</strong> is the backbone of A Lota Beds in Mews. It is the single bookable service guests purchase — a room for one or more nights. Every rate, every room category, every product, and every restriction lives inside it.</p>
<p>The general settings control the fundamentals that guests never see but that affect every reservation:</p>
<ul>
  <li><strong>Check-in and check-out times</strong> — these feed into the online check-in page, the booking engine, and automated emails</li>
  <li><strong>Pricing mode</strong> — whether rates are entered gross (including VAT) or net (excluding VAT). For A Lota Beds, gross is simpler for front desk staff to understand</li>
  <li><strong>City tax</strong> — the Šibenik tourist tax (boravišna pristojba (tourist tax)), which must be set up here</li>
  <li><strong>Reservation confirmation</strong> — whether bookings are confirmed automatically or require manual approval</li>
</ul>
<p>Errors in these settings create problems everywhere: guests arriving at 14:00 when your system says check-in is 15:00, or invoices showing net prices when guests expect to see gross.</p>`,
        task: `<p>Go to <em>Settings → Services → Stay</em>. Configure the following for A Lota Beds:</p>
<ul>
  <li><strong>Check-in time:</strong> 15:00</li>
  <li><strong>Check-out time:</strong> 11:00</li>
  <li><strong>Base currency:</strong> EUR</li>
  <li><strong>Pricing mode:</strong> Gross</li>
  <li><strong>Automatic confirmation:</strong> Yes (boutique hotels rarely hold bookings for approval)</li>
  <li><strong>City tax:</strong> Enable for Šibenik — set the rate per person per night (currently €3 or 7% of the room rate, whichever is higher — check the current Šibenik rate)</li>
</ul>
<p>Save and review the full settings page. Many fields here only become relevant once you've added rates and rooms — come back to review after completing those sections.</p>`,
        link: "https://help.mews.com/s/article/set-up-a-bookable-service?language=en_US",
        linkLabel: "Set up and overview of bookable service settings"
      },
      {
        n: 11,
        title: "Add Stay products",
        concept: `<p><strong>Stay products</strong> are add-ons that guests can purchase alongside their room reservation — things like late checkout, early check-in, a parking space, or a cot for a baby. They appear in the booking engine as optional extras during the booking process, and also in the online check-in flow where guests can add them before arrival.</p>
<p>For A Lota Beds, the product range is simple — it's a boutique hotel, not a large resort. But late checkout is a universal revenue opportunity: guests consistently want to leave at 13:00 or 14:00, and charging EUR 20–30 for this is standard practice and fully expected.</p>
<p>Products have a <strong>charging mode</strong>: Once (charged once regardless of stay length), Per Time Unit (charged per night), or Per Person Per Time Unit. Late checkout is charged once. City tax is per person per night.</p>`,
        task: `<p>Go to <em>Settings → Services → Stay → Products → +</em>. Create the following products for A Lota Beds:</p>
<ul>
  <li><strong>Late Checkout (13:00)</strong> — EUR 20, charged Once, Accounting category: Late Checkout, Offer to customers: Yes</li>
  <li><strong>Late Checkout (14:00)</strong> — EUR 35, charged Once, Accounting category: Late Checkout, Offer to customers: Yes</li>
  <li><strong>Early Check-in (12:00)</strong> — EUR 25, charged Once, Accounting category: Early Check-in, Offer to customers: Yes</li>
  <li><strong>Baby Cot</strong> — EUR 10, Per Time Unit, Accounting category: Accommodation, Offer to customers: Yes</li>
</ul>
<p>After creating them, check that they appear correctly in the booking engine preview — guests will see these as options during booking.</p>`,
        link: "https://help.mews.com/s/article/create-or-delete-a-product?language=en_US",
        linkLabel: "How to create a product in Mews Operations"
      },
      {
        n: 12,
        title: "Create business segments",
        concept: `<p>A <strong>segment</strong> classifies why a guest is staying — Leisure, Business, Group. This data isn't just administrative: it feeds your reporting, helps you understand your guest mix, and drives operational decisions (a leisure guest might get a different pre-arrival email to a business traveller).</p>
<p>Segments also affect <strong>city tax</strong>: in Šibenik, the tourist tax applies to leisure travellers but not to certain business visits. If you have city tax configured, Mews uses the segment classification to decide whether to apply it automatically.</p>
<p>Segments are assigned to reservations at the time of booking — either manually by reception, automatically by the rate used, or mapped from the channel manager. A well-thought-out segment structure makes revenue reporting significantly more useful.</p>`,
        task: `<p>Go to <em>Settings → Services → Stay → Segments → +</em>. Create the following for A Lota Beds:</p>
<ul>
  <li><strong>Leisure</strong> — Purpose: Leisure, Classification: Transient. The majority of A Lota Beds guests — holiday visitors, sailing guests, cultural tourists — Šibenik has a UNESCO old town and is close to Krka National Park.</li>
  <li><strong>Business</strong> — Purpose: Business, Classification: Transient. Year-round business travellers and conference guests, often booked via corporate accounts or OTAs.</li>
  <li><strong>Group</strong> — Purpose: Leisure, Classification: Group. School trips, stag/hen parties, sports teams — common at a boutique Šibenik hotel.</li>
</ul>
<p>Set <strong>Leisure</strong> as the default segment. This means any reservation without a manually assigned segment will default to Leisure, which is correct for the majority of A Lota Beds bookings.</p>`,
        link: "https://help.mews.com/en/articles/4244345-create-modify-or-delete-a-segment",
        linkLabel: "Create, modify, or delete a segment"
      },
      {
        n: 13,
        title: "Create additional hotel services",
        concept: `<p><strong>Additional services</strong> are things sold at the property that are not tied to a reservation — they're added manually to a guest's bill. Unlike Stay products (which guests select during booking), additional services are for on-the-spot sales: a bottle of water from the front desk, a phone charger someone forgot, or a manually adjusted room charge.</p>
<p>Even though A Lota Beds&#39; café is a separate POS operation (set up in the Integrations section), you still need an additional service called <strong>Accommodation</strong> under the PMS. This is a Mews convention: it mirrors your Stay products (Late Checkout, Early Check-in, etc.) so that reception can add them directly to a guest's bill without linking to a specific reservation. Without it, any ad-hoc charge has nowhere to live.</p>
<p>The products inside an additional service are identical to Stay products in name and price, but they exist outside the reservation flow — useful for walk-in sales, post-checkout adjustments, and bill corrections. For A Lota Beds, this also means creating a <strong>Café additional service</strong> that mirrors the Mews POS product list — so if POS is unavailable, reception can still charge café items manually to a guest's bill.</p>`,
        task: `<p>Go to <em>Settings → Services → + → Additional Service</em>. Create two services:</p>
<p><strong>Service 1 — Accommodation</strong>:</p>
<ul>
  <li>Name: Accommodation · Price: EUR 0</li>
  <li>Products inside: Late Checkout (13:00) EUR 20, Late Checkout (14:00) EUR 35, Early Check-in (12:00) EUR 25, Baby Cot EUR 10/night. Same accounting categories as Stay products. Reception uses these for manual bill adjustments.</li>
</ul>
<p><strong>Service 2 — The Café</strong> (PMS fallback for café charges):</p>
<ul>
  <li>Name: The Café · Price: EUR 0 · Accounting category: F&amp;B — Café</li>
  <li>Products inside: Espresso EUR 2.50, Cappuccino EUR 3.50, Americano EUR 3.00, Homemade Pie EUR 4.50, Still Water EUR 2.00, House Wine EUR 5.00 (accounting: F&amp;B — Beverages alcohol, 25% VAT)</li>
</ul>
<p>The Café additional service is the fallback when Mews POS is unavailable. It also ensures product names and prices stay consistent between POS and the PMS billing screen.</p>`,
        link: "https://help.mews.com/s/article/create-or-delete-an-additional-service?language=en_US",
        linkLabel: "Create or delete an additional service"
      },
      {
        n: 14,
        title: "Add pictures and descriptions for space categories",
        concept: `<p>A Lota Beds has three <strong>space categories</strong> (room types): Standard (14 rooms), Superior (10 rooms), and Family (4 rooms). Your booking engine only converts browsers into bookers if guests can see and understand what they're getting.</p>
<p>For a boutique hotel, descriptions should be <strong>honest and specific</strong> rather than aspirational. Guests who book a boutique hotel expecting a five-star experience leave bad reviews. Guests who book knowing exactly what to expect — clean, comfortable, well-located — leave good ones.</p>
<p>Each category needs:</p>
<ul>
  <li>A marketing description (2–4 sentences) — what's in the room, the bed size, what makes it worth choosing</li>
  <li>At least one high-resolution photo — the room should be clean, lit well, and show the bed size clearly</li>
</ul>
<p>These details are pulled directly into the Mews Booking Engine — what you write here is what guests read before booking.</p>`,
        task: `<p>Go to <em>Settings → Services → Stay → Space Categories</em>. For each of the three categories, click into it and add:</p>
<ul>
  <li><strong>Standard:</strong> "Comfortable room with a king or twin bed, private en-suite bathroom with stone-tile details, air conditioning, and views over the old town rooftops. Clean, well-designed, and steps from the UNESCO cathedral.pload a clean room photo from Unsplash.</li>
  <li><strong>Superior:</strong> "Our Superior rooms offer more space, a private balcony, and panoramic views of the Adriatic sea or the old town. Stone walls, boutique furnishings, extra comfort." Upload a slightly larger/better-lit room photo.</li>
  <li><strong>Family:</strong> "Sleeping up to 4 guests, our Family rooms feature two separate sleeping areas and a small lounge corner — perfect for families exploring the Dalmatian coast together." Upload a photo showing both sleeping areas if possible.</li>
</ul>`,
        link: "https://help.mews.com/s/article/create-or-delete-a-space-category?language=en_US",
        linkLabel: "How to create a space category in Mews Operations"
      },
      {
        n: 15,
        title: "Set up space features",
        concept: `<p><strong>Space features</strong> are attributes of individual rooms — things like City View, Quiet Courtyard Side, Corner Room, High Floor, Accessible. They are assigned to specific room numbers, not to room categories.</p>
<p>They serve two purposes: first, they help reception make smarter room assignments (a guest who mentions they're a light sleeper gets a quiet courtyard room; a guest celebrating a birthday gets a corner room with a view). Second, they appear in reports so you can track room preference patterns.</p>
<p>Space features don't affect pricing or availability — they're purely informational. But for a 28-room hotel where many rooms look identical on the booking screen, they're the difference between a receptionist who can personalise the experience and one who just assigns the first available room.</p>`,
        task: `<p>Go to <em>Settings → Services → Stay → Space Features → +</em>. Create these features for A Lota Beds:</p>
<ul>
  <li><strong>City View</strong> — rooms facing Damrak/city street</li>
  <li><strong>Quiet Side</strong> — rooms facing the internal courtyard</li>
  <li><strong>High Floor</strong> — rooms on floors 4 and above</li>
  <li><strong>Accessible</strong> — rooms with wheelchair access or adapted bathroom</li>
</ul>
<p>After creating the features, go to the individual room list and assign them to the relevant room numbers. For the demo, assign City View to 10 Standard rooms and High Floor to the top-floor Superior rooms.</p>`,
        link: null,
        linkLabel: "No dedicated article — in Stay → Space Features"
      }
    ]
  },
  {
    id: "rates",
    label: "Rates",
    desc: "Rates are how A Lota Beds prices its rooms. A boutique hotel's rate structure is focused by design — but the setup still needs to be precise. Cancellation policies, price adjustments, and distribution rules all flow from what you build here.",
    steps: [
      {
        n: 16,
        title: "Add rate groups",
        concept: `<p>A <strong>rate group</strong> is a container for rates that share the same cancellation and payment policy. Before you can create a rate, you need a rate group to put it in. Think of it as the contractual frame around a price: when a guest books under a rate in the Flexible group, they know they can cancel for free up to 24 hours before arrival.</p>
<p>Rate groups also control <strong>automatic settlement</strong> — whether Mews automatically charges the guest's card at a trigger point (e.g. at booking, or at arrival). This is where a critical go-live risk lives: if automatic settlement is switched ON during the reservation import, guests who've already paid will be charged again. You'll turn it off in the Go-Live section (task 33).</p>
<p>A Lota Beds needs two rate groups: <strong>Flexible</strong> (cancellable, slightly higher price) and <strong>Non-Refundable</strong> (lower price, no cancellation). These are the two choices every guest sees when booking.</p>`,
        task: `<p>Go to <em>Settings → Services → Stay → Rate Groups → +</em>. Create:</p>
<ul>
  <li><strong>Flexible</strong> — Cancellation policy: Free cancellation until 24 hours before arrival. No charge if cancelled in time. Settlement: Manual (do not enable automatic settlement yet). This is A Lota Beds' standard rate for guests who want flexibility.</li>
  <li><strong>Non-Refundable</strong> — Cancellation policy: 100% of the total stay charged on cancellation at any point. Settlement: Charge at booking (once you go live — leave as Manual for now). This rate will be 10–15% cheaper than Flexible.</li>
</ul>
<p>After creating both groups, note the rate group ID — you'll reference these when creating rates in the next step.</p>`,
        link: "https://help.mews.com/hc/en-us/articles/360001852938-Create-modify-or-delete-a-rate-group",
        linkLabel: "Create, modify, or delete a rate group"
      },
      {
        n: 17,
        title: "Add rates and price adjustments",
        concept: `<p>A <strong>rate</strong> is the actual price plan guests see and book. Rates live inside rate groups and inherit their cancellation policy. A Lota Beds needs two public rates: a <strong>Best Available Rate (BAR)</strong> under Flexible, and a <strong>Non-Refundable Rate</strong> under Non-Refundable.</p>
<p>The BAR is your base rate — the rack rate before any discounts. Everything else is derived from it. Mews supports <strong>derived rates</strong>: instead of entering prices twice, you create the Non-Refundable as a percentage adjustment of the BAR (e.g. -15%). When you change the BAR, the Non-Refundable updates automatically.</p>
<p>Rates can also be set per <strong>space category</strong> — Standard, Superior, and Family rooms have different base prices. And per <strong>occupancy</strong> — single occupancy is typically lower than double. Getting this structure right from the start saves hours of manual correction later.</p>`,
        task: `<p>Go to <em>Settings → Services → Stay → Rates → +</em>. Create:</p>
<ul>
  <li><strong>Best Available Rate (BAR)</strong> — Public, under Flexible group. Base prices: Standard EUR 120/night, Superior EUR 145/night, Family EUR 185/night. Extra person supplement: EUR 20. Single occupancy discount: -EUR 15.</li>
  <li><strong>Non-Refundable Rate</strong> — Public, under Non-Refundable group. Set as a derived rate from BAR at <strong>-15% adjustment</strong>. This automatically gives you: Standard EUR 102, Superior EUR 123, Family EUR 157.</li>
</ul>
<p>After creating both rates, go to the Rate Management screen and set prices for the next 3 months. Verify both rates appear correctly in the booking engine preview.</p>`,
        link: "https://help.mews.com/en/articles/4244388-create-a-rate",
        linkLabel: "Create a rate"
      },
      {
        n: 18,
        title: "Set up rate restrictions",
        concept: `<p><strong>Restrictions</strong> control when a rate can and cannot be booked. They're a revenue management tool: you use them to prevent unprofitable booking patterns.</p>
<p>Common restriction types:</p>
<ul>
  <li><strong>Minimum Length of Stay (MinLOS)</strong> — "You must stay at least 2 nights." Used on high-demand weekends to avoid single-night Friday gaps that fill the room but leave Saturday empty.</li>
  <li><strong>Closed to Arrival (CTA)</strong> — "You cannot check in on this date." Used on nights before a high-demand event so that guests are forced to book the full event period.</li>
  <li><strong>Closed to Departure (CTD)</strong> — "You cannot check out on this date." Same logic, applied to departure.</li>
</ul>
<p>For A Lota Beds, a weekend MinLOS is the most relevant restriction. Šibenik has consistent weekend demand — a 2-night minimum on Friday arrivals protects Saturday availability and increases the average booking value.</p>`,
        task: `<p>Go to <em>Settings → Services → Stay → Restrictions → +</em>. Create a test restriction:</p>
<ul>
  <li><strong>Type:</strong> Minimum Length of Stay</li>
  <li><strong>Minimum nights:</strong> 2</li>
  <li><strong>Days:</strong> June–September arrivals (peak season)</li>
  <li><strong>Applies to:</strong> All rates (leave rate/rate group blank to apply universally)</li>
  <li><strong>Date range:</strong> The peak season dates (June 1 – September 30 this year)</li>
</ul>
<p>After creating it, try to book a 1 or 2-night stay in July in the booking engine preview. It should be blocked. Then try a 3-night stay in July — it should be available. This confirms the restriction is working correctly.</p>`,
        link: "https://help.mews.com/en/articles/4244421-set-up-length-of-stay-restrictions",
        linkLabel: "Set up length of stay restrictions"
      },
      {
        n: 19,
        title: "Add packages with product rules",
        concept: `<p><strong>Product rules</strong> automatically add or remove products from a reservation when it's created, based on conditions you define. This is how you build packages without reception having to remember to add things manually.</p>
<p>The most important use cases for A Lota Beds:</p>
<ul>
  <li><strong>City tax</strong> — Šibenik's tourist tax applies to every leisure guest and must appear on their bill. If you rely on reception to add it manually, it will be forgotten. A product rule on the Leisure segment ensures it's added automatically.</li>
  <li><strong>Breakfast included packages</strong> — hotels often sell rates that include breakfast. Instead of reception manually adding breakfast to every reservation, a product rule on a "Breakfast Included" rate does it automatically at booking. The guest sees it on their bill at check-out without anyone having to remember.</li>
  <li><strong>Baby cot</strong> — automatically add a cot to Family room reservations so reception doesn't forget. Guests can always remove it if they don't need it.</li>
</ul>
<p>Product rules can also <strong>remove</strong> products — useful for corporate rates that already include something centrally billed, or for promotional rates where a product shouldn't appear.</p>`,
        task: `<p>First, create a Breakfast product. Go to <em>Settings → Services → Stay → Products → +</em>:</p>
<ul>
  <li><strong>Breakfast</strong> — EUR 12.50 per person, Per Person Per Time Unit, Accounting category: F&amp;B (create this accounting category first if it doesn't exist), Offer to customers: Yes</li>
</ul>
<p>Then create a private <strong>Breakfast Included</strong> rate: Go to <em>Settings → Services → Stay → Rates → +</em>. Derive it from BAR at +EUR 30 adjustment (the cost of 2 boutique breakfasts), set visibility to Public, place in the Flexible rate group. Name it "Bed &amp; Breakfast".</p>
<p>Now create three product rules. Go to <em>Settings → Services → Stay → Product Rules → +</em>:</p>
<ul>
  <li><strong>Rule 1 — City Tax:</strong> Condition: Segment equals Leisure → Action: Add City Tax. Every leisure reservation automatically includes the Šibenik tourist tax — no manual step for reception.</li>
  <li><strong>Rule 2 — Breakfast Included:</strong> Condition: Rate equals Bed &amp; Breakfast → Action: Add Breakfast (2 persons). When a guest books the B&amp;B rate, breakfast is added automatically. They'll see it itemised on their bill at checkout.</li>
  <li><strong>Rule 3 — Family Cot:</strong> Condition: Space Category equals Family → Action: Add Baby Cot. Reception can remove it if the family doesn't need it — easier than remembering to add it.</li>
</ul>
<p>Test all three: make a demo Leisure reservation and confirm City Tax appears; make a Bed &amp; Breakfast reservation and confirm Breakfast is added; make a Family room reservation and confirm the cot appears. Each rule should fire independently.</p>`,
        link: "https://help.mews.com/s/article/package-products-with-accommodation?language=en_US",
        linkLabel: "How to package products with accommodation using product rules"
      }
    ]
  },
  {
    id: "distribution",
    label: "Companies & Distribution",
    desc: "Most A Lota Beds bookings will come through OTAs. This section sets up the company profiles, travel agency contracts, and routing rules that make those bookings flow correctly into Mews.",
    steps: [
      {
        n: 20,
        title: "Create partner company profiles",
        concept: `<p>A <strong>company profile</strong> in Mews stores the details of a business that books rooms — their legal name, address, VAT number, and invoicing preferences. Companies are different from travel agencies: a company books rooms for its own employees, while a travel agency books on behalf of third-party guests.</p>
<p>For A Lota Beds, company profiles matter for two reasons. First, any <strong>direct corporate account</strong> — a local business that books rooms for visiting staff — needs a profile so their reservations can be invoiced to the company rather than the individual guest. Second, <strong>OTAs like Booking.com</strong> are set up as a company profile + travel agency contract combination.</p>
<p>A company profile without a travel agency contract is for direct corporate accounts (e.g. "Acme Corp books rooms for their Šibenik team"). A company profile with a travel agency contract is for distribution channels (e.g. "Booking.com sends reservations").</p>`,
        task: `<p>Go to <em>Profiles → Companies → +</em>. Create two company profiles for A Lota Beds:</p>
<ul>
  <li><strong>Booking.com B.V.</strong> — Herengracht 597, 1017 CE Šibenik, Croatia. (This will be paired with a travel agency contract in the next step.)</li>
  <li><strong>Jadranka d.o.o.</strong> — A fictional local company for testing direct corporate bookings. Address: Kralja Zvonimira 12, 22000 Šibenik. Invoice preference: Net 30 days.</li>
</ul>
<p>After creating both, verify they appear correctly in the company list and that their address and billing details are complete.</p>`,
        link: "https://help.mews.com/en/articles/4244357-understanding-travel-agency-mapping",
        linkLabel: "Understanding travel agency mapping"
      },
      {
        n: 21,
        title: "Create travel agency contracts",
        concept: `<p>A <strong>travel agency contract</strong> in Mews is the link between a distribution source (an OTA, a GDS, a wholesaler) and a company profile. When a reservation arrives via your channel manager from Booking.com, Mews uses the travel agency contract to: identify the source, assign the correct segment, handle virtual credit cards, and track commission.</p>
<p>The <strong>Channel selector</strong> on the contract is critical — it tells Mews which external system this contract maps to. If you're connecting to a channel manager, the contract must be mapped to the correct OTA channel or reservations will arrive unmatched.</p>
<p><strong>Virtual cards</strong> are important to understand: Booking.com often pays hotels via a virtual Mastercard generated per booking. If you don't tick "Issues virtual cards" on the Booking.com contract, Mews won't know to expect them and reception will be confused when a card they've never seen before arrives in the billing screen.</p>`,
        task: `<p>Go to <em>Profiles → Travel Agency Contracts → +</em>. Create one contract for the demo:</p>
<ul>
  <li><strong>Company:</strong> Booking.com B.V. (the profile you just created)</li>
  <li><strong>Channel:</strong> Select Booking.com from the dropdown</li>
  <li><strong>Issues virtual cards:</strong> Yes — tick this</li>
  <li><strong>Commission:</strong> 15% (standard Booking.com commission for independent boutique hotels)</li>
  <li><strong>Default segment:</strong> Leisure</li>
</ul>
<p>This contract is what your channel manager will use to push Booking.com reservations into A Lota Beds' Mews environment. Every Booking.com reservation will be tagged to this contract in reports.</p>`,
        link: "https://help.mews.com/en/articles/4244357-understanding-travel-agency-mapping",
        linkLabel: "Understanding travel agency mapping"
      },
      {
        n: 22,
        title: "Create routing rules",
        optional: true,
        concept: `<p>A <strong>routing rule</strong> automatically moves a charge from a guest's personal bill to a company bill. It's the mechanism behind direct billing: a corporate account where the company pays for accommodation while the guest pays for incidentals.</p>
<p>Example: Jadranka d.o.o. has a deal where A Lota Beds invoices them directly for all room charges, and the guest only pays for extras (minibar, late checkout). Without a routing rule, reception would have to manually split every bill — a slow and error-prone process at a busy boutique property.</p>
<p>Routing rules can be set at the company level (applies to every reservation linked to that company) or at the rate level (applies to every reservation made on a specific rate). For A Lota Beds, company-level routing is the right choice for corporate accounts.</p>`,
        task: `<p>Go to <em>Settings → Property → Routing Rules → +</em>. Create a rule for the demo:</p>
<ul>
  <li><strong>Company:</strong> Jadranka d.o.o.</li>
  <li><strong>Route to:</strong> Company bill</li>
  <li><strong>Applies to:</strong> Accommodation category</li>
</ul>
<p>After creating it, make a demo reservation linked to Jadranka d.o.o.. Check the billing screen and confirm the room charge appears on the company bill rather than the guest's bill. The guest's bill should only show incidentals. This is the exact flow a corporate client would expect at check-out.</p>`,
        link: null,
        linkLabel: "No dedicated article — in Settings → Property → Routing Rules"
      },
      {
        n: 23,
        title: "Create vouchers",
        optional: true,
        concept: `<p>A <strong>voucher</strong> is a code that unlocks access to a <strong>private rate</strong> — a rate that's hidden from public view unless you have the code. Vouchers are used for loyalty programs, staff rates, corporate clients with negotiated pricing, and direct booking incentives.</p>
<p>For A Lota Beds, a simple direct booking discount is the most relevant use case. Guests who book through Booking.com pay commission; guests who book direct don't. Offering a voucher code like DIRECT10 for a 10% discount on the direct booking engine gives guests a reason to bypass the OTA — every direct booking saves you 15% commission.</p>
<p>Before you can create a voucher, you need to first create a <strong>private rate</strong> that it unlocks. A private rate is set up exactly like your BAR but with visibility set to Private — it won't appear in the booking engine unless someone enters the voucher code.</p>`,
        task: `<p>First create the private rate: Go to <em>Settings → Services → Stay → Rates → +</em>. Create a rate called <strong>Direct Discount</strong> — set visibility to <em>Private</em>, derive it from BAR at -10%, place it in the Flexible rate group.</p>
<p>Then create the voucher: Go to <em>Settings → Services → Stay → Vouchers → +</em>.</p>
<ul>
  <li><strong>Name:</strong> DIRECT10</li>
  <li><strong>Code:</strong> DIRECT10</li>
  <li><strong>Linked rate:</strong> Direct Discount</li>
  <li><strong>Usage limit:</strong> Leave unlimited for the demo</li>
</ul>
<p>Test it: go to the A Lota Beds booking engine, enter the code DIRECT10, and confirm the discounted rate appears. The Direct Discount rate should now be visible and bookable.</p>`,
        link: "https://help.mews.com/s/article/create-a-voucher?language=en_US",
        linkLabel: "How to create a voucher in Mews Operations"
      }
    ]
  },
  {
    id: "guestjourney",
    label: "Guest Journey",
    desc: "The guest experience extends well beyond the physical stay. Mews controls what guests receive before, during, and after their visit. This section configures those touchpoints.",
    steps: [
      {
        n: 24,
        title: "Add T&Cs for online check-in and booking engine",
        concept: `<p>Guests must <strong>actively accept your Terms & Conditions</strong> before completing an online check-in or a direct booking. In the Croatia (and most of Europe), this is a legal requirement — without it, your cancellation policy and house rules are difficult to enforce in a dispute.</p>
<p>T&Cs should cover at minimum: payment and cancellation policy (referencing your Flexible and Non-Refundable rates), no-show charges, damage policy, and house rules specific to A Lota Beds (no parties, noise curfew 23:00–07:00, no smoking in the building).</p>
<p>Mews accepts either a <strong>URL</strong> (guests are linked to your T&Cs page on the hotel website) or raw <strong>HTML text</strong> in the Documents section. For the demo, a Google Doc URL works perfectly — it's a realistic substitute for a real hotel website's T&Cs page.</p>`,
        task: `<p>Create a simple T&Cs document for A Lota Beds (Google Doc is fine). Include:</p>
<ul>
  <li>Cancellation policy: Flexible — free cancellation until 24h before. Non-Refundable — no cancellation or modification.</li>
  <li>No-show policy: Full stay charged for no-shows.</li>
  <li>House rules: Quiet hours 23:00–07:00. No smoking. No parties or gatherings in rooms.</li>
  <li>Damage policy: Guests are liable for damage caused during the stay.</li>
</ul>
<p>Then go to <em>Settings → Services → Stay → scroll to Options</em>. Paste your Google Doc URL (or your hotel website's T&Cs URL) in the Terms & Conditions field. This link will appear as a checkbox guests must tick before completing their online check-in or direct booking.</p>`,
        link: "https://help.mews.com/en/articles/4245825-set-up-your-mews-booking-engine",
        linkLabel: "Set up your Mews booking engine (T&Cs in Options)"
      },
      {
        n: 25,
        title: "Add HTML email templates",
        concept: `<p>Mews sends <strong>automated emails</strong> to guests at every stage of their journey: booking confirmation, pre-arrival information, online check-in invitation, and post-stay follow-up. You can customise the content of each template.</p>
<p>There are two types:</p>
<ul>
  <li><strong>Automated emails</strong> — sent automatically when a trigger occurs (e.g. a booking is confirmed, an online check-in is available). These must be explicitly enabled to send.</li>
  <li><strong>Manual emails</strong> — sent when reception chooses to (e.g. a pre-arrival email with specific instructions). These don't need enabling but can be set to send by default.</li>
</ul>
<p>For A Lota Beds, the <strong>confirmation email</strong> and <strong>online check-in invitation</strong> are the two most important. The confirmation email should feel warm and include practical arrival information. The check-in invitation, sent 24–48 hours before arrival, is where you save time at the front desk by getting guests to complete their registration online.</p>
<p>Both templates use HTML. You don't need to be a developer — basic HTML like <em>&lt;p&gt;</em> for paragraphs and <em>&lt;b&gt;</em> for bold is sufficient.</p>`,
        task: `<p>Go to <em>Settings → Property → Mail Templates</em>. Enable and customise:</p>
<ul>
  <li><strong>Confirmation Email:</strong> Enable. Add to the body: A Lota Beds address, Google Maps link, public transport from Šibenik Šibenik bus station (bus or taxi 10 min, or water taxi from the harbour), check-in time (15:00), and a link to online check-in. Keep it under 200 words — guests don't read long emails.</li>
  <li><strong>Online Check-in Invitation:</strong> Enable. Sent automatically 24h before arrival. Body: "Skip the queue — complete your check-in online before you arrive. Takes 2 minutes." Include the online check-in link and the hotel address.</li>
</ul>
<p>After setting up both, send a test email to yourself and review how it looks on mobile — the majority of guests will open it on their phone.</p>`,
        link: "https://help.mews.com/en/articles/4294208-configure-email-delivery-settings",
        linkLabel: "Configure email delivery settings"
      },
      {
        n: 26,
        title: "Update registration card settings",
        concept: `<p>The <strong>registration card</strong> is the document guests sign at check-in — it's a legal requirement in the Croatia. By law, hotels must collect: full name, nationality, date of birth, passport/ID number, and home address for foreign nationals. Mews pre-populates the required fields for the country your property is registered in.</p>
<p>Beyond the legal fields, you can add custom questions and a property-specific house rules note. This is the document guests physically sign (or digitally confirm during online check-in) — it's your evidence that they agreed to your house rules and that you verified their identity.</p>
<p>For A Lota Beds, adding a clear house rules note to the registration card is important: it's a boutique hotel where guest experience depends on clear house rules. Having "Quiet hours 23:00–07:00, no parties" on the document they sign at check-in gives you legal standing if things go wrong.</p>`,
        task: `<p>Go to <em>Settings → Services → Stay → Registration Card Configuration</em>. Review the pre-populated fields for Croatia (HR). Then:</p>
<ul>
  <li>In the <strong>Text field</strong> (the house rules note that appears on the card), add: "Welcome to A Lota Beds. By signing this card you agree to our house rules: Quiet hours 23:00–07:00 strictly observed. Smoking permitted on the terrace only. Parties and gatherings in rooms are not permitted. Guests are liable for any damage caused during the stay."</li>
  <li>Enable <strong>Signature required</strong> if not already on</li>
  <li>Enable <strong>Nationality required</strong> and <strong>Passport/ID required</strong></li>
</ul>
<p>Print or export a preview registration card to see exactly what guests will sign at check-in.</p>`,
        link: null,
        linkLabel: "No dedicated article — in Stay → Registration Card Configuration"
      },
      {
        n: 27,
        title: "Create Mews Booking Engine configuration",
        concept: `<p>The <strong>Mews Booking Engine</strong> is the direct booking widget that sits on A Lota Beds' website. It connects live to Mews, shows real-time availability and pricing, and lets guests book without going through an OTA. Every direct booking saves A Lota Beds the 15% Booking.com commission.</p>
<p>The booking engine configuration controls: which rates and room categories are displayed, how the widget looks (colours, language, currency), and which products guests can add at the time of booking.</p>
<p>Mews provides a hosted booking engine (you just embed a JavaScript snippet on your website) and a fully customisable API-based option for developers who want to build their own. For A Lota Beds, the hosted engine is the right choice — zero development work, immediate launch, and it stays in sync with your Mews setup automatically.</p>
<p>The booking engine configuration you create here is what your web developer will embed. Getting it right before handing over the snippet avoids multiple back-and-forth changes after launch.</p>`,
        task: `<p>Go to <em>Settings → Services → Stay → Booking Engines → +</em>. Configure:</p>
<ul>
  <li><strong>Name:</strong> A Lota Beds Direct</li>
  <li><strong>Default language:</strong> English</li>
  <li><strong>Default currency:</strong> EUR</li>
  <li><strong>Primary colour:</strong> #1E2D5E (A Lota Beds navy)</li>
  <li><strong>Enabled space categories:</strong> Standard, Superior, Family (all three)</li>
  <li><strong>Enabled rates:</strong> BAR and Non-Refundable Rate only (don't show private rates unless accessed via voucher)</li>
  <li><strong>Show products:</strong> Yes — guests can add Late Checkout, Early Check-in, Baby Cot at booking</li>
</ul>
<p>After saving, click the preview link. Run through a complete test booking — select dates, choose a room, add a product, enter guest details, and reach the payment screen. This is exactly what your guests will experience.</p>`,
        link: "https://help.mews.com/en/articles/4245825-set-up-your-mews-booking-engine",
        linkLabel: "Set up your Mews booking engine"
      },
      {
        n: 28,
        title: "Contact your channel manager",
        concept: `<p>A <strong>channel manager</strong> is the system that keeps your rates and availability synchronised across all OTA extranets in real time. Without it, you'd have to manually update Booking.com, Expedia, and every other channel every time you change a rate or sell a room — impossible at any meaningful scale.</p>
<p>The channel manager sits between Mews and the OTAs. When a room is booked on Booking.com, the channel manager receives the reservation and pushes it into Mews. When you close availability in Mews, the channel manager pushes that closure to every connected OTA within seconds.</p>
<p>Popular channel managers that integrate with Mews: <strong>SiteMinder, D-EDGE, Cloudbeds, RateGain, Cubilis</strong>. The choice depends on which OTAs you distribute to, your budget, and the level of support you need. At A Lota Beds, the most important connection is Booking.com — where the majority of independent hotel bookings in Šibenik come from.</p>
<p>When switching PMS, you must contact your channel manager before go-live to:</p>
<ul>
  <li>Inform them of the switch and the go-live date</li>
  <li>Share your Mews channel manager code (found in Marketplace once connected)</li>
  <li>Schedule a mapping session to ensure all room types and rates are correctly matched</li>
</ul>`,
        task: `<p>For the demo, this is a planning exercise rather than a live action. Do the following:</p>
<ul>
  <li>Go to <em>Mews Marketplace</em> and search for your chosen channel manager (use SiteMinder as the demo example)</li>
  <li>Read the integration page — understand what the connection does and what setup is required</li>
  <li>Note where the Channel manager code is found (in the integration settings after connecting)</li>
  <li>Draft a short email to the channel manager informing them of the switch to Mews, the go-live date (use 4 weeks from today), and requesting a mapping call</li>
</ul>
<p>In a real onboarding, this contact happens early — channel manager mapping often takes 1–2 weeks, and a delayed mapping means OTA reservations don't flow in correctly on go-live day.</p>`,
        link: null,
        linkLabel: "External action — contact your channel manager directly"
      },
      {
        n: 29,
        title: "Add integrations via Marketplace",
        concept: `<p>The <strong>Mews Marketplace</strong> is where you connect A Lota Beds to third-party systems. There are 750+ integrations across categories: channel managers, payment terminals, accounting software, keycard systems, revenue management tools, and more.</p>
<p>For A Lota Beds at go-live, the must-have integrations are:</p>
<ul>
  <li><strong>Payment terminal</strong> — for card-present payments at the front desk (Mews Payments, Adyen, Stripe Terminal depending on your region)</li>
  <li><strong>Channel manager</strong> — for distributing rates and receiving OTA reservations</li>
</ul>
<p>Nice-to-have at launch:</p>
<ul>
  <li><strong>Accounting integration</strong> — pushes revenue data to Exact, Xero, or Sage automatically. Saves hours of manual bookkeeping every month.</li>
  <li><strong>Door lock / keycard system</strong> — if A Lota Beds uses electronic keycards, an integration means Mews can create the key automatically at check-in</li>
</ul>
<p>Free integrations can be connected instantly. Paid integrations require a Marketplace subscription and occasionally a setup fee.</p>`,
        task: `<p>Go to <em>Main menu → Marketplace</em>. Explore the Marketplace and:</p>
<ul>
  <li>Connect <strong>Mews Payments</strong> if available in your demo environment (this enables card payments through Mews directly)</li>
  <li>Browse the <strong>Channel Managers</strong> category and identify which ones are available for Croatia-based properties</li>
  <li>Browse the <strong>Accounting</strong> category — note which accounting software integrations exist and what data they exchange with Mews</li>
  <li>Connect at least one free integration to practise the connection flow</li>
</ul>
<p>Understanding the Marketplace is important for your role: clients will regularly ask "does Mews integrate with X?" and the Marketplace is where you find the answer.</p>`,
        link: "https://help.mews.com/s/topic/0TOQC000001iI774AE/onboarding-with-mews?language=en_US",
        linkLabel: "Onboarding with Mews (topic hub)"
      },
      {
        n: 30,
        title: "Set up Mews POS for the café",
        concept: `<p><strong>Mews POS</strong> is a point-of-sale system built natively inside Mews — it shares the same guest profiles, billing engine, and reporting infrastructure as the PMS. At A Lota Beds, the café uses Mews POS to take orders and process payments. Because POS and PMS are the same system, a waiter can charge a guest's coffee directly to their hotel room bill with one tap — no manual transfer, no end-of-day reconciliation headache.</p>
<p>To understand the POS setup, you need two concepts:</p>
<ul>
  <li><strong>Outlets</strong> — an outlet is a physical sales point, equivalent to a department in POS terms. A Lota Beds has one outlet: <em>The Café</em>. Each outlet has its own revenue reporting, its own products, and its own receipt header.</li>
  <li><strong>POS products</strong> — the items on the café menu. Each product needs a name, price, accounting category (F&B revenue), and tax rate. In Croatia, food and non-alcoholic beverages are taxed at 13% VAT; alcoholic drinks at 25% VAT.</li>
</ul>
<p>Mews POS also supports <strong>room charging</strong>: a guest at the café can say "charge it to my room" and the waiter finds their reservation in POS and posts the charge directly to their hotel bill. This is one of the highest-value features of an integrated PMS/POS — it removes friction for guests and eliminates the risk of lost F&B charges.</p>
<p>The POS interface runs on an iPad or tablet at the café counter. Orders flow through to the KDS (Kitchen Display System) if configured, and receipts are printed or sent via email.</p>`,
        task: `<p>POS setup happens in the Mews POS application, not in Mews Operations. The two systems share data but are configured separately. Here is what to set up for A Lota Beds' café:</p>
<p><strong>Step 1 — Create the outlet.</strong> In Mews Operations, go to <em>Settings → Services → + → Point of Sale</em>. Create an outlet called <em>The Café</em>. Set the accounting category to F&amp;B Revenue, currency EUR.</p>
<p><strong>Step 2 — Create POS products.</strong> Inside the café outlet, add the following products:</p>
<ul>
  <li><strong>Espresso</strong> — EUR 2.50, 13% VAT, accounting category: F&amp;B</li>
  <li><strong>Cappuccino</strong> — EUR 3.50, 13% VAT</li>
  <li><strong>Americano</strong> — EUR 3.00, 13% VAT</li>
  <li><strong>Homemade Pie (slice)</strong> — EUR 4.50, 13% VAT</li>
  <li><strong>Still Water (500ml)</strong> — EUR 2.00, 13% VAT</li>
  <li><strong>House Wine (glass)</strong> — EUR 5.00, 25% VAT (alcohol)</li>
</ul>
<p><strong>Step 3 — Test room charging.</strong> In the POS interface (or demo mode), create a café order for an Espresso and a slice of pie. Instead of processing a card payment, select <em>Charge to room</em>, search for one of your demo reservations, and post the charge. Then open that reservation in Mews Operations and verify the café charge appears on the guest's bill — correctly categorised as F&amp;B, not Accommodation.</p>`,
        link: "https://help.mews.com/s/article/create-or-delete-an-additional-service?language=en_US",
        linkLabel: "Mews POS — create a POS outlet"
      }
    ]
  },
  {
    id: "golive",
    label: "Go-Live",
    desc: "The final stretch. Reservations are imported, the team is set up, and every room is verified. This is where A Lota Beds switches live on Mews.",
    badge: "golive",
    steps: [
      {
        n: 31,
        title: "Add remaining employees",
        concept: `<p>Before go-live, every person who will use Mews needs their own account. At A Lota Beds with approximately 15 staff, this means: all receptionists, the night auditor, the housekeeping supervisor, and the general manager.</p>
<p>Getting this done early matters for two reasons. First, each employee needs to receive and accept their invitation email and ideally do some training in the system before go-live day. Second, permissions need to be set correctly: receptionists should not have Admin access, housekeeping shouldn't see billing screens, and managers should be able to run reports.</p>
<p>Mews uses a <strong>roles and permissions</strong> system where you either assign a pre-built role (Receptionist, Housekeeper, Manager) or build a custom permission set. For most properties, the pre-built roles are a good starting point that you can refine over time.</p>`,
        task: `<p>Go to <em>Settings → Users → + Add a new user</em>. Add the following fictional A Lota Beds staff:</p>
<ul>
  <li><strong>Petra Novaković</strong> — petra@alotabeds.hr, Department: Reception, Role: Receptionist. This is your standard front desk user — can check guests in/out, manage reservations, process payments. Cannot change system settings.</li>
  <li><strong>Marko Bašić</strong> — marko@alotabeds.hr, Department: Housekeeping, Role: Housekeeper. Can see room status and update cleaning states. Cannot access billing or reservations.</li>
  <li><strong>Petra Novaković</strong> — petra@alotabeds.hr, Department: Reception, Role: Manager. Can run reports, override rates, access financials. Admin permission for system changes.</li>
</ul>
<p>After creating all three, log in briefly as each user to verify their permission level looks correct — that Sophie can't access Settings, Marco can't see bills, and Ana can access everything she needs.</p>`,
        link: "https://help.mews.com/s/article/create-or-delete-an-employee-profile?language=en_US",
        linkLabel: "Add or remove a user in Mews Operations"
      },
      {
        n: 32,
        title: "Ensure automatic settlement is switched off",
        critical: true,
        concept: `<p>This is the <strong>most critical pre-import step</strong> and the source of the most expensive go-live mistakes in PMS migrations.</p>
<p><strong>Automatic settlement</strong> means Mews automatically charges a guest's payment card when a trigger condition is met — for example, "charge the card at booking confirmation" for a Non-Refundable rate.</p>
<p>The problem: if automatic settlement is ON when you import reservations from your old PMS, Mews will attempt to charge every imported reservation's card at the moment of import. Guests who already paid in full will be charged again. The result: fraud alerts, chargebacks, furious guests, and a billing mess that can take weeks to untangle.</p>
<p>The fix is simple but must be done before you run a single import: <strong>set every rate group's settlement to Manual</strong>. After import is complete and verified, you switch the Non-Refundable group back to automatic settlement for new bookings only.</p>`,
        task: `<p>Go to <em>Settings → Services → Stay → Rate Groups</em>. Open each rate group one by one:</p>
<ul>
  <li><strong>Flexible rate group:</strong> Confirm Settlement is set to Manual (it should already be, since flexibility implies guests pay at checkout)</li>
  <li><strong>Non-Refundable rate group:</strong> Change Settlement to Manual. This is the critical one — Non-Refundable rates often have automatic settlement enabled to charge cards at booking. Switch it off now.</li>
  <li><strong>Any other rate groups</strong> you created: set to Manual</li>
</ul>
<p><strong>Do not proceed to the import steps until this is done.</strong> This is a non-negotiable pre-import gate. After the import is complete and all reservations are verified, you can switch the Non-Refundable group back to automatic settlement for future new bookings only.</p>`,
        link: "https://help.mews.com/hc/en-us/articles/360001852938-Create-modify-or-delete-a-rate-group",
        linkLabel: "Create, modify, or delete a rate group"
      },
      {
        n: 33,
        title: "Import reservations into Mews",
        concept: `<p>On go-live day, A Lota Beds will have existing future reservations sitting in the old PMS. These don't migrate automatically — you use Mews's <strong>Excel import template</strong> to bring them across. Each row in the template is one room night for one reservation.</p>
<p>The import template has mandatory fields (guest name, arrival, departure, room category, rate) and optional fields (room number, credit card on file, special requests, booking source). The more you fill in, the less manual work reception faces after import.</p>
<p>Critical rules for the import:</p>
<ul>
  <li>Only import <strong>future reservations</strong> — arrivals on or after go-live date. Stayovers (guests already in house) are handled separately in the next task.</li>
  <li>Room category names must be an <strong>exact match</strong> to the names in Mews — "Standard" not "Standard Room", "Superior" not "Superior Double"</li>
  <li>Rate names must also match exactly — "Best Available Rate" not "BAR"</li>
  <li>Create a separate <strong>import rate</strong> with Manual settlement for pre-paid reservations to avoid double charges</li>
</ul>`,
        task: `<p>Go to <em>Settings → Property → Import Customers</em> (top right corner). Click <strong>Download empty template</strong>. Open the Excel file and fill in 5 fictional A Lota Beds reservations:</p>
<ul>
  <li>3 future arrivals in the next 30 days with different room categories</li>
  <li>1 group booking (3 rooms, same company, same dates)</li>
  <li>1 reservation with a linked travel agency (Booking.com)</li>
</ul>
<p>Import the file. After import, open each reservation and verify: correct room category, correct rate, correct guest name, correct arrival/departure dates. Fix any errors before proceeding. This verification step is not optional — errors discovered at check-in by a real guest create a very bad first impression on Mews.</p>`,
        link: "https://help.mews.com/s/article/import-future-reservations?language=en_US",
        linkLabel: "Import future reservations"
      },
      {
        n: 34,
        title: "Import prepayments into Mews",
        concept: `<p>When you import reservations, their financial history doesn't come with them. A guest who paid EUR 200 in advance via the old PMS arrives in Mews with a balance of EUR 200 owed — as if they've paid nothing.</p>
<p>To fix this, you add each pre-payment manually as an <strong>external payment</strong> on the reservation. This tells Mews "this guest already paid this amount outside of Mews" and credits it against their bill, bringing the balance to zero (or to whatever remains outstanding).</p>
<p>This step is done reservation by reservation — there's no bulk import for payments. For a 28-room hotel with moderate pre-pay volume, this typically takes 2–4 hours before go-live. Plan for it.</p>
<p>Your Onboarding Manager can advise on region-specific best practices — in some markets, pre-payments are handled through a separate accounting entry rather than as guest bill credits. Ask before you start.</p>`,
        task: `<p>Take one of the reservations you imported in the previous step. Simulate it being pre-paid:</p>
<ul>
  <li>Open the reservation in Mews</li>
  <li>Go to the <strong>Billing</strong> screen</li>
  <li>Click <strong>+ Add payment → External payment</strong></li>
  <li>Enter EUR 120 (one night's room rate) as a Cash or Credit Card external payment</li>
  <li>Note the purpose field — add a reference like "Pre-payment received [old PMS] — reference #12345"</li>
</ul>
<p>Verify the billing screen now shows the correct remaining balance. If the guest paid in full, the balance should be EUR 0. If they paid a deposit, the balance should show the remaining amount.</p>`,
        link: "https://help.mews.com/s/article/import-future-reservations?language=en_US",
        linkLabel: "Import future reservations (prepayments section)"
      },
      {
        n: 35,
        title: "Allocate in-house stay-overs and check them in",
        concept: `<p>On go-live day, some guests will already be checked in from the old PMS — they arrived yesterday or earlier and leave tomorrow or later. These are <strong>stayovers</strong>, and they need special handling because they straddle the old and new system.</p>
<p>The standard Mews approach:</p>
<ul>
  <li><strong>In the old PMS:</strong> Shorten the reservation to end on go-live day. Close the bill for the nights already stayed (the old system handles those charges).</li>
  <li><strong>In Mews:</strong> Create a new reservation for the remaining nights from go-live day onwards. Check the guest in immediately.</li>
  <li><strong>Tell the guest:</strong> They will receive two separate bills — one from each system. Most guests don't care as long as they're warned in advance and the total is correct.</li>
</ul>
<p>The worst outcome is a stayover guest checking out on the morning after go-live with a blank Mews bill — reception can't charge them because the old system has already been closed, and the new system has no record of their stay.</p>`,
        task: `<p>In the demo environment, simulate a stayover:</p>
<ul>
  <li>Create a reservation with arrival <strong>yesterday</strong> and departure <strong>in 2 days</strong></li>
  <li>Check in the guest using the Mews Timeline — find the reservation, click Check In, fill in the registration card</li>
  <li>Open the billing screen — verify the room charges are posting correctly for each night</li>
  <li>Add an external payment for the night that would have been charged in the old PMS</li>
</ul>
<p>This is the exact scenario the front desk will face on go-live morning. Practising it in the demo removes the stress of doing it live for the first time with a real guest at the desk.</p>`,
        link: "https://help.mews.com/s/article/import-future-reservations?language=en_US",
        linkLabel: "Import stayover reservations"
      },
      {
        n: 36,
        title: "Check for Out of Order / Out of Service rooms",
        concept: `<p>On go-live day, the room status from the old PMS must be mirrored in Mews. There are three states to understand:</p>
<ul>
  <li><strong>Out of Order (OOO)</strong> — room is unavailable and should not be sold or assigned. A broken pipe, a refurbishment, a pest issue. Mews removes it from availability completely.</li>
  <li><strong>Out of Service (OOS)</strong> — room can be assigned by reception but shouldn't be sold publicly. Typically a minor issue being fixed — a dripping tap, a light bulb that needs replacing. It still appears in the room list for manual assignment but won't show as available in the booking engine.</li>
  <li><strong>House Use</strong> — room is occupied by a staff member or being used for storage. Not available for guests.</li>
</ul>
<p>If you go live with a room that's broken in your old PMS but showing as available in Mews, it will be sold and assigned. A guest walks in at 23:00, is given Room 304, and finds a flooded bathroom. This is a serious failure that happens when the OOO list isn't transferred on go-live day.</p>`,
        task: `<p>In the demo, practice setting room statuses:</p>
<ul>
  <li>Open the <strong>Space Status report</strong> on the Mews dashboard</li>
  <li>Find Room 304 (Standard) and set it to <strong>Out of Order</strong> — reason: "Bathroom maintenance". Set an expected return date.</li>
  <li>Find Room 201 (Superior) and set it to <strong>Out of Service</strong> — reason: "Minor maintenance".</li>
  <li>Verify that Room 304 no longer appears as available in the booking engine preview, but Room 201 still appears in the room list for manual assignment</li>
</ul>
<p>On a real go-live, you'd cross-reference the old PMS's OOO/OOS list room by room and replicate every entry in Mews before your first guest checks in.</p>`,
        link: null,
        linkLabel: "No dedicated article — use Space Status Report on dashboard"
      },
      {
        n: 37,
        title: "Check for overbookings and reallocate",
        concept: `<p>During the import process, <strong>overbookings</strong> can occur. Common causes:</p>
<ul>
  <li>A reservation imported from the old PMS occupies a room that was simultaneously booked via an OTA before the channel manager was paused</li>
  <li>Two reservations were assigned the same room number in the import template</li>
  <li>The import ran while the channel manager was still active, creating duplicate bookings</li>
</ul>
<p>The Mews <strong>Timeline</strong> is the fastest way to spot overbookings: rooms are shown as horizontal bars and any conflict appears visually as two bars stacked in the same space. Red highlighting indicates an unresolved conflict.</p>
<p>Resolution options: move one reservation to a different room of the same category; upgrade one guest to a higher category; contact one guest to move their arrival date; call neighbouring hotels to arrange a walk if no option is available. The last resort is the most expensive — always check the Timeline before go-live morning.</p>`,
        task: `<p>In the demo, simulate and resolve an overbooking:</p>
<ul>
  <li>Create two reservations assigned to the same room (e.g. both in Room 101, Standard) with overlapping dates</li>
  <li>Open the <strong>Timeline</strong> on the Mews dashboard</li>
  <li>Identify the conflict — it should be visually highlighted</li>
  <li>Resolve it by dragging one reservation to a different Standard room on the Timeline</li>
  <li>Verify both reservations now have unique room assignments and the conflict is cleared</li>
</ul>
<p>Spend 10 minutes familiarising yourself with the Timeline — it's the most-used screen at the front desk during busy periods and on go-live day.</p>`,
        link: null,
        linkLabel: "No dedicated article — use the Timeline on the dashboard"
      },
      {
        n: 38,
        title: "Set up automatic report delivery",
        optional: true,
        concept: `<p><strong>Scheduled exports</strong> are automatic reports sent to managers' inboxes at a set time each day or week. They're the morning briefing that a GM or Revenue Manager checks before the team arrives: last night's revenue, today's arrivals, this week's occupancy forecast.</p>
<p>For A Lota Beds, the most useful scheduled reports are:</p>
<ul>
  <li><strong>Reservation Report (daily, 07:00)</strong> — today's arrivals, in-house guests, and departures. The front desk's daily briefing document.</li>
  <li><strong>Revenue Report (daily, 08:00)</strong> — last night's revenue by accounting category. The GM's morning number.</li>
  <li><strong>Occupancy Report (weekly, Monday 07:00)</strong> — the week ahead's occupancy by room category. The revenue manager's planning tool.</li>
</ul>
<p>This feature is available on Pro and Enterprise packages. If your demo environment is on Essentials, you can still explore the setup even if the scheduler doesn't execute.</p>`,
        task: `<p>Go to <em>Main menu → Exports → Schedules → +</em>. Create two scheduled exports:</p>
<ul>
  <li><strong>Daily Arrivals Brief:</strong> Report type: Reservation Report, Filter: Arrivals today, Schedule: Daily at 07:00, Send to: your email address. This simulates the morning handover report A Lota Beds' reception team would receive each day.</li>
  <li><strong>Weekly Revenue Summary:</strong> Report type: Revenue Report, Schedule: Every Monday at 08:00, Send to: your email address. This simulates the weekly revenue review the GM would do.</li>
</ul>
<p>After creating both, trigger a manual export of each report to see what the data looks like. Review the format — this is what a real hotel manager would receive every morning.</p>`,
        link: null,
        linkLabel: "No dedicated article — in Main menu → Exports → Schedules"
      }
    ]
  }
];


