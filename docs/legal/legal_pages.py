# Generates the legal pages (src/pages/*.astro) from the text below. Drafts for lawyer review.
# Run: python3 docs/legal/legal_pages.py
import json, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[2]
CO = 'FORRESTRY AI LLC'
ADDR = '7965 N High St, Ste 350 #312, Columbus, OH 43235'
UPDATED = 'December 19, 2026'
PAGES = {}

PAGES['terms'] = ('Terms of Service | Forrestry', 'The terms for using Forrestry.', 'Terms of Service', [
 ('1. Who we are and what these terms cover', [
  f'These Terms of Service (“Terms”) are an agreement between you and {CO}, an Ohio limited liability company (“Forrestry,” “we,” or “us”). Our mailing address is {ADDR}.',
  'They cover the forrestry.ai website and our products: the Forrestry OTM Sales Platform, FunnelStudio, AudienceAnswered, and BrandStory (together, the “Service”).',
  'By creating an account or using the Service, you agree to these Terms and to our Acceptable Use Policy, Fair Use Policy, and Privacy Policy. When you store information about your own contacts, our Data Processing Addendum also applies. If you use the Service for a company, you agree to these Terms on its behalf and confirm that you may do so.',
  'Section 19 says that most disputes are settled by individual arbitration, not in court, and that you give up class actions. You can opt out within 30 days. Please read it.']),
 ('2. Who can use Forrestry', [
  'You must be at least 18 years old. The Service is for running a business, such as coaching, consulting, selling software, or running an agency. We offer it to people and businesses in the United States.',
  'Give us accurate account details and keep your password safe. You are responsible for what happens in your account, including what your team members do. The workspace owner controls the plan, billing, and who has access.']),
 ('3. Plans and billing', [
  'Forrestry is a monthly subscription, billed in advance in U.S. dollars through our payment provider, Stripe. Every plan includes every product. Plans differ by how many brands (businesses) and team members you can have. Current prices are on our pricing page and are shown again before you pay.',
  'Your subscription renews automatically each month at the then-current price until you cancel. Taxes may be added where the law requires. If we change a price, we will email you at least 30 days before the change applies to you.',
  'If a payment fails, we and Stripe will retry it and let you know. If it stays unpaid after your paid period ends, access pauses until it is paid (see the Fair Use Policy). There is no free trial.']),
 ('4. Canceling', [
  'You can cancel at any time from your account (Plans and billing, then Manage billing). Your access continues until the end of the period you have already paid for. We do not give partial refunds for unused time, except under the guarantee in section 5 or where the law requires.']),
 ('5. 14-day money-back guarantee', [
  'If you are not happy with Forrestry, email support@forrestry.ai within 14 days of the first payment of your first subscription and we will refund that payment in full. The guarantee applies once per customer. Later payments, including renewals and plan upgrades, are not refundable except where the law requires.']),
 ('6. Fair use', [
  'Your plan includes the Service’s features, including AI writing, without per-use charges. To keep the Service fast and fair for everyone, our Fair Use Policy explains the limits that apply at the edges and what happens if an account goes far beyond normal use. We tell you before limiting anything, except in cases of clear abuse.']),
 ('7. AI features', [
  'Some features use artificial intelligence models provided by Google to draft text, images, and other content. AI output can be wrong, incomplete, or similar to output given to others. Review everything before you publish or send it.',
  'You are responsible for what you publish and send, including any claims, prices, results, statistics, and testimonials. We build checks into the products to help (for example, flagging missing proof instead of inventing it), but we cannot guarantee that output is accurate or suitable for your purpose. Never present AI-written reviews, results, or proof as real.']),
 ('8. Your content', [
  'You own what you put into Forrestry and what you create with it, such as your offers, pages, emails, articles, websites, images, and videos, to the extent the law allows (“Your Content”).',
  'You give us a limited license to host, copy, process, transmit, and display Your Content only to run the Service for you: for example, to store it, to publish pages and sites you choose to publish, to send emails you choose to send, and to run the AI features you ask for. This license ends when Your Content is deleted, except for copies in backups until they expire.',
  'We do not use Your Content to train AI models, and our AI provider’s terms for paid services do not allow it to use your prompts or results to train or improve its models.',
  'You confirm that you have the rights to everything you upload or publish, including photos, videos, logos, music, and testimonials, and permission from any person whose words or image you use.']),
 ('9. Your contacts and your email', [
  'When you store information about your own contacts (leads, customers, and subscribers), you decide what is collected and why. We handle that information only on your instructions, as described in the Data Processing Addendum.',
  'You must have permission to email each contact and must follow the laws that apply to you, including the CAN-SPAM Act. Every marketing email you send through Forrestry includes an unsubscribe link and your business’s mailing address, and unsubscribes are honored automatically. Emails are sent from your own verified domain. Addresses that bounce or complain are removed from your sending automatically. To protect your domain and our sending reputation, we may pause sending if bounce or complaint rates get too high (see the Fair Use Policy).']),
 ('10. Payments you collect', [
  'When you sell through Forrestry, payments go to your own Stripe account under Stripe’s terms. You are the seller. Forrestry is not a party to your sales and does not take a fee on them. Refunds, chargebacks, taxes, and disputes with your buyers are between you, your buyers, and Stripe.']),
 ('11. Published pages and websites', [
  'Pages and websites you publish are hosted by our service providers. They may use a temporary address until you connect your own domain. You are responsible for their content and for having the rights to everything on them.',
  'We may take down any page or site that breaks the law, these Terms, or the Acceptable Use Policy. Copyright complaints follow our Copyright (DMCA) Policy.']),
 ('12. Other services', [
  'The Service works with services run by others, such as Stripe, Google, your domain registrar, and tools you export to (for example ClickFunnels or WordPress). Their own terms apply to your use of them, and we are not responsible for them.']),
 ('13. Our property', [
  'The Service, its software and design, and the Forrestry, FunnelStudio, AudienceAnswered, and BrandStory names and logos belong to us. You may not copy, resell, or rent the Service, reverse engineer it, scrape it, get around its limits or security, or use it to build a competing product.',
  'If you send us ideas or feedback, we may use them without owing you anything.']),
 ('14. Suspension and closing accounts', [
  'We may suspend or close an account that breaks these Terms or the Acceptable Use Policy, is not paid, or puts the Service, other customers, or the public at risk. When it is reasonable, we will tell you first and give you a chance to fix the problem. You may close your account at any time.']),
 ('15. Your data after you cancel', [
  'After your paid period ends, we keep your account data for 30 days so you can come back or ask for a copy. After that, we delete it from our active systems. Copies in backups are deleted as the backups expire. We keep billing records as long as the law requires.',
  'You can also delete data yourself at any time with the Delete my data option in each product.']),
 ('16. Changes to the Service', [
  'We keep improving Forrestry, so features change. We will tell you before a change that significantly reduces what your plan includes.']),
 ('17. Disclaimers', [
  'The Service is provided “as is” and “as available.” To the extent the law allows, we disclaim all warranties, including warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not promise that the Service will be uninterrupted or error free, or that you will reach any sales, revenue, or other result.']),
 ('18. Limits on liability, and your responsibility to us', [
  'To the extent the law allows, Forrestry is not liable for indirect, incidental, special, consequential, or punitive damages, or for lost profits, revenue, data, or goodwill. Our total liability for all claims about the Service is limited to the amount you paid us in the 12 months before the claim arose.',
  'You agree to defend and hold Forrestry harmless from claims by others that arise from Your Content, the emails you send, the pages you publish, your sales, or your breaking these Terms or the law.',
  'Some states do not allow some of these limits, so they may not all apply to you.']),
 ('19. Disputes and arbitration', [
  'Talk to us first. Before starting a claim, email legal@forrestry.ai with a description of the problem. We will both try in good faith to resolve it within 30 days.',
  'Arbitration. If we cannot resolve it, you and Forrestry agree that any dispute about these Terms or the Service will be settled by binding individual arbitration administered by the American Arbitration Association (AAA) under its Consumer Arbitration Rules if you use the Service as an individual consumer, or its Commercial Arbitration Rules otherwise. The arbitration will take place in Hancock County, Ohio, or by video, and the arbitrator may award the same relief a court could on an individual basis.',
  'Exceptions. Either of us may bring an individual claim in small claims court instead. Either of us may also ask a court to stop someone from infringing intellectual property.',
  'No class actions. Claims may be brought only on an individual basis, not as a plaintiff or class member in a class, collective, or representative action.',
  'Opting out. You can opt out of this section by emailing legal@forrestry.ai within 30 days after you first accept these Terms, with your name and the email address on your account. Opting out does not affect the rest of these Terms.',
  'Law and courts. Ohio law governs these Terms, without regard to conflict-of-law rules. Any dispute that is not arbitrated will be heard only in the state or federal courts for Hancock County, Ohio, and both of us agree to those courts.']),
 ('20. Changes to these terms', [
  'We may update these Terms. For material changes, we will email you at least 14 days before they take effect. If you keep using the Service after that, the new Terms apply. If you do not agree, you can cancel before they take effect.']),
 ('21. General', [
  'These Terms, together with the policies they mention, are the whole agreement between you and Forrestry about the Service. If part of them cannot be enforced, the rest still applies. Not enforcing a right is not a waiver of it. You may not transfer these Terms without our consent. We may transfer them as part of a merger, sale, or reorganization. Neither of us is responsible for delays caused by events outside our reasonable control. We send notices to the email address on your account.']),
 ('22. Contact', [
  f'Questions: support@forrestry.ai. Legal notices: legal@forrestry.ai, or by mail to {CO}, {ADDR}.']),
])

PAGES['privacy'] = ('Privacy Policy | Forrestry', 'How Forrestry collects, uses, and protects information.', 'Privacy Policy', [
 ('1. Who we are', [
  f'{CO} (“Forrestry,” “we,” or “us”) runs the forrestry.ai website and the Forrestry OTM Sales Platform, FunnelStudio, AudienceAnswered, and BrandStory (the “Service”). Our mailing address is {ADDR}. Privacy questions: privacy@forrestry.ai.',
  'This policy explains what we collect about you as a visitor or customer, and how we handle the information you store in Forrestry about your own contacts.']),
 ('2. What we collect about you', [
  'Account details: your name, email address, and sign-in details. Passwords are handled by our sign-in provider and are never visible to us.',
  'Workspace and brand details: business names, logos, colors, addresses, websites, social profiles, and team members you add.',
  'Billing: Stripe processes your payments. We receive your plan, billing status, and payment history, never your full card number.',
  'Your Content: what you create and upload, such as offers, pages, emails, articles, websites, images, and videos.',
  'Usage and device information: pages and features used, how much AI writing an account uses, error reports, IP address, browser, and device type.',
  'Messages you send us, such as support requests, contact forms, and privacy requests.',
  'Cookies and similar tools on our website, described in section 8.']),
 ('3. Information you store about your contacts', [
  'When you use Forrestry, you may store information about your own contacts: names, email addresses, phone numbers, form answers, purchases, notes, and email activity. For that information you are in charge (the “controller”), and we act on your instructions (the “processor”), as described in our Data Processing Addendum.',
  'We use your contacts’ information only to provide the Service to you. We never sell it, and we never use it to market to your contacts ourselves. If you are one of our customers’ contacts and want to use your privacy rights, please contact that business directly. We will help them respond.']),
 ('4. How we use information', [
  'We use information to provide and secure the Service, process payments, send account and service emails, answer support requests, measure and improve the Service, prevent abuse and fraud, and meet legal obligations.',
  'With your permission, or where the law allows, we also use it to send product news and to measure and improve our own marketing. You can unsubscribe from marketing emails at any time.']),
 ('5. AI processing', [
  'When you use AI features, the content needed for that task (for example, your Brain Dump answers, your Brand Kit, or an article draft) is sent to Google’s Gemini models through Google’s paid services (the Gemini API and Vertex AI).',
  'Under Google’s terms for these paid services, Google does not use your prompts or results to train or improve its models. Google may keep prompts and results for a limited time to detect abuse and meet legal requirements. When you ask FunnelStudio to suggest statistics with sources, search queries based on your request are sent to Google Search.',
  'We do not use your content to train AI models, and we never show your content to other customers.']),
 ('6. Email sending and tracking', [
  'Emails you send from Forrestry go out from your own verified domain through Amazon Simple Email Service. To show you deliveries, opens, and clicks, emails contain tracking links and a small tracking image. Every marketing email includes an unsubscribe link, and unsubscribes are honored automatically.']),
 ('7. Who we share information with', [
  'Service providers that help us run Forrestry, each only for its part of the Service: Supabase (database, sign-in, and file storage), Vercel (hosting of our apps and of pages and sites you publish), Amazon Web Services (email sending), Stripe (payments), Google (AI features, and website analytics where allowed), and IONOS (our domain and business email).',
  'On our website only, advertising and analytics partners (Google, Meta including Instagram, TikTok, and LinkedIn) through the tags described in section 8.',
  'Others when the law requires it, to protect rights and safety, or as part of a merger, sale, or reorganization of our business (we will tell you if that happens).',
  'We do not sell your content or your contacts’ information.']),
 ('8. Cookies and website tags', [
  'Essential cookies keep you signed in across the Forrestry products. They are always on, because the Service cannot work without them.',
  'On our website, we use Google Tag Manager to load Google Analytics and advertising tags from Google, Meta (including Instagram), TikTok, and LinkedIn. They help us understand which pages and ads work, and show our ads to people likely to be interested. Our apps do not use advertising tags.',
  'Under some U.S. state laws, these advertising tags can count as “selling” or “sharing” personal information. You can opt out with the “Your Privacy Choices” link in the footer of our website. We also honor Global Privacy Control: if your browser sends it, we do not load advertising tags.',
  'Visitors from the European Economic Area, the United Kingdom, and Switzerland see a cookie banner, and analytics and advertising tags load only if they accept.']),
 ('9. How long we keep information', [
  'We keep your information while your account is open. After your paid period ends, we keep it for 30 days so you can come back or ask for a copy, and then delete it from our active systems. Copies in backups are deleted as the backups expire. We keep billing and tax records as long as the law requires.',
  'You can delete data at any time with the Delete my data option in each product.']),
 ('10. Security', [
  'We protect information with encryption in transit, access controls, separate staging and production systems, and service providers with strong security programs. No system is perfectly secure, so we cannot promise absolute security. If a breach affects your information, we will tell you as the law requires.']),
 ('11. Your privacy rights', [
  'Depending on where you live, you may have the right to know what personal information we have about you, get a copy, correct it, delete it, and opt out of the “sale” or “sharing” of personal information and targeted advertising. We will not treat you differently for using these rights.',
  'To make a request, email privacy@forrestry.ai with your name, the email address we may have, and what you would like us to do. We will confirm your identity before acting on a request. You may use an authorized agent. If we decline your request, you can appeal by replying to our answer, and we will review it again.']),
 ('12. Visitors from the EU, UK, and Switzerland', [
  'We market Forrestry in the United States. If you are in the European Economic Area, the United Kingdom, or Switzerland, we process your information to perform our contract with you, for our legitimate interests in running and securing the Service, with your consent (for analytics and advertising cookies), and to meet legal obligations.',
  'You may have the rights to access, correct, delete, restrict, or object to processing, to data portability, and to withdraw consent, and you may complain to your data protection authority. Our service providers process information in the United States under recognized safeguards such as standard contractual clauses.']),
 ('13. Children', [
  'Forrestry is not for anyone under 18, and we do not knowingly collect information from children. If you believe a child has given us information, email privacy@forrestry.ai and we will delete it.']),
 ('14. Changes to this policy', [
  'We will email you before material changes to this policy take effect, and update the date at the top.']),
 ('15. Contact', [
  f'privacy@forrestry.ai, or by mail to {CO}, Attn: Privacy, {ADDR}.']),
])

PAGES['acceptable-use'] = ('Acceptable Use Policy | Forrestry', 'What you may and may not do with Forrestry.', 'Acceptable Use Policy', [
 ('1. Why this policy exists', [
  'Forrestry helps you sell honestly, one to many. This policy keeps the Service, your sending domain, and the people you reach safe. It is part of our Terms of Service. It applies to everything you create, store, publish, or send with Forrestry, and to how you use the Service.']),
 ('2. Honest selling', [
  'Do not invent testimonials, reviews, results, statistics, customer counts, endorsements, or credentials, or present AI-written proof as real.',
  'Do not make false or misleading claims about prices, scarcity, guarantees, income, or health.',
  'Use real deadlines and real limits. Countdowns and “spots left” must match what is true for your offer.']),
 ('3. Email and contacts', [
  'Email only people who agreed to hear from you or who have an existing relationship with your business. Do not use bought, rented, scraped, or shared lists.',
  'Do not hide who you are, use misleading subject lines or sender names, or remove unsubscribe links. Honor every unsubscribe.',
  'Do not collect personal information without telling people why, or collect sensitive information (such as health, financial account, or government ID numbers) through Forrestry forms.']),
 ('4. Content you may not create, store, publish, or send', [
  'Anything illegal, or that promotes illegal activity.',
  'Content that infringes someone else’s copyright, trademark, privacy, or publicity rights, including other people’s names, logos, and methods presented as your own.',
  'Hate, harassment, threats, violence, or content that sexualizes minors.',
  'Sexually explicit material, adult services, gambling, illegal drugs, weapons sales, or other goods and services that Stripe or our providers do not allow.',
  'Phishing, impersonation, malware, deceptive downloads, or pages that collect passwords or payment details for anyone but you through Stripe.',
  'Get-rich-quick schemes, pyramid schemes, and debt relief, credit repair, or investment offers that make promises the law does not allow.']),
 ('5. Using the Service', [
  'Do not attack, overload, scan, or test the security of the Service, or get around its limits.',
  'Do not share accounts across unrelated businesses to avoid plan limits, resell access, or use the Service to build a competing product.',
  'Do not use automated tools to scrape the Service or to create accounts.',
  'Do not use the AI features to create content that breaks this policy or Google’s Generative AI Prohibited Use Policy.']),
 ('6. Published pages and websites', [
  'Pages and websites you publish must follow this policy and the law, and must clearly show who is selling. Funnel pages published with FunnelStudio include a Report this page link. Anyone can also report any page to legal@forrestry.ai, and we review every report.']),
 ('7. What we do about problems', [
  'We may remove content, take pages offline, pause email sending, limit features, or suspend or close accounts that break this policy. When it is reasonable, we will tell you first and give you a chance to fix the problem. For serious or repeated problems, or when people may be harmed, we may act right away.',
  'To report abuse, email legal@forrestry.ai.']),
])

PAGES['fair-use'] = ('Fair Use Policy | Forrestry', 'What every Forrestry plan includes, and what happens at the edges.', 'Fair Use Policy', [
 ('1. What this policy is for', [
  'Every Forrestry plan includes every product and its features, including AI writing, without per-use charges. This policy explains the limits that keep the Service fast and fair for everyone, and what happens if an account goes far beyond normal use. It is part of our Terms of Service.',
  'Most customers never come close to these limits. When an account does, we tell you before limiting anything, except in cases of clear abuse.']),
 ('2. AI writing', [
  'AI writing is included in every plan. If your account uses far more than typical accounts on your plan, we will contact you and may suggest a bigger plan.',
  'If use stays far above normal, AI writing for your workspace may pause until the first day of the next month. Everything else keeps working: your contacts, pages, emails, payments, and saved work.']),
 ('3. Storage and files', [
  'Photos, videos, and other files in your Brand Kit library are included. If a workspace stores more than 5 GB, we may contact you to suggest cleaning up or to talk about your needs. We never delete your files because of storage.',
  'Single videos can be up to 50 MB for now and 200 MB once our larger storage plan is active. For longer videos, paste a YouTube, Vimeo, Loom, or Wistia link.']),
 ('4. Email sending', [
  'You can send as much email as your list and your domain’s reputation support. Addresses that bounce or mark your email as spam are removed from your sending automatically. If bounce or complaint rates get high enough to put your domain or our email service at risk, we may pause sending for that brand and tell you what to fix. Your account stays open while sending is paused.']),
 ('5. Published pages and websites', [
  'Normal traffic to your published pages and websites is included. Pages that receive abusive or automated traffic, or that break the Acceptable Use Policy, may be taken offline.']),
 ('6. Requests and automation', [
  'To stop automated abuse, the Service limits how many requests one person or address can make in a short time. Normal use, including building a full funnel, stays well within these limits.']),
 ('7. Payments that fail', [
  'If a payment fails, we and Stripe will retry it and let you know. Your access continues until the end of the period you already paid for. If the payment is still unpaid after that, the apps show a Subscribe screen until it is paid. You can always sign in to your account to update your card, and your data is kept as described in the Terms of Service.']),
 ('8. Questions', [
  'If your business needs more than these limits allow, email support@forrestry.ai. Agencies can talk with us about a custom plan.']),
])

PAGES['dmca'] = ('Copyright (DMCA) Policy | Forrestry', 'How to report copyright infringement on Forrestry.', 'Copyright (DMCA) Policy', [
 ('1. Our approach', [
  'We respect the rights of creators and expect our customers to do the same. We respond to notices of claimed copyright infringement under the Digital Millennium Copyright Act (DMCA), including for pages and websites our customers publish with Forrestry.']),
 ('2. Our designated agent', [
  f'Andrew Gutierrez, {CO}, Attn: Copyright Agent, {ADDR}. Email: legal@forrestry.ai.']),
 ('3. How to send a notice', [
  'Your notice must include: (a) your physical or electronic signature; (b) a description of the copyrighted work you believe was infringed; (c) the address (URL) of the material you want removed, with enough detail for us to find it; (d) your name, mailing address, phone number, and email address; (e) a statement that you believe in good faith that the use is not authorized by the copyright owner, its agent, or the law; and (f) a statement, under penalty of perjury, that the information in your notice is accurate and that you are the copyright owner or authorized to act for the owner.',
  'Knowingly false notices can make you liable for damages under the DMCA.']),
 ('4. What we do', [
  'When we receive a complete notice, we remove or disable access to the material and tell the customer who published it, including a copy of the notice.']),
 ('5. Counter-notices', [
  'If your material was removed and you believe it was a mistake or misidentification, you can send a counter-notice to our agent with: (a) your physical or electronic signature; (b) a description of the material and where it appeared before removal; (c) a statement, under penalty of perjury, that you believe in good faith it was removed by mistake or misidentification; and (d) your name, address, and phone number, and a statement that you consent to the jurisdiction of the federal court for your district (or, if you are outside the United States, any district where Forrestry may be found) and will accept service from the person who sent the original notice.',
  'We forward counter-notices to the person who sent the original notice. Unless they tell us within 10 business days that they have filed a court action, we may restore the material 10 to 14 business days after receiving the counter-notice.']),
 ('6. Repeat infringers', [
  'We close the accounts of customers who repeatedly infringe copyrights.']),
])

PAGES['dpa'] = ('Data Processing Addendum | Forrestry', 'How Forrestry processes the personal information you store about your contacts.', 'Data Processing Addendum', [
 ('1. What this addendum covers', [
  f'This Data Processing Addendum (“DPA”) is part of the Terms of Service between you (“Customer”) and {CO} (“Forrestry”). It applies to personal information about your contacts that you store in or send through the Service (“Customer Personal Data”), such as leads, customers, subscribers, form answers, purchases, and email activity.']),
 ('2. Roles', [
  'You are the controller (or “business”) and decide why and how Customer Personal Data is processed. Forrestry is your processor (or “service provider”) and processes it only for you.']),
 ('3. Your instructions', [
  'Forrestry processes Customer Personal Data only to provide the Service, on your documented instructions (these Terms, your settings, and your use of the Service), and as the law requires. We will tell you if we believe an instruction breaks the law.',
  'We do not sell or share Customer Personal Data, keep or use it for any other purpose, or combine it with personal information from other sources except as needed to provide the Service.']),
 ('4. Your responsibilities', [
  'You are responsible for having a lawful basis and any required permission to collect Customer Personal Data and to contact the people it describes, for the accuracy of what you store, and for giving people any notices the law requires.']),
 ('5. Confidentiality and security', [
  'Everyone at Forrestry with access to Customer Personal Data is bound to keep it confidential. We use appropriate technical and organizational measures to protect it, including encryption in transit, access controls, logical separation of each customer’s data, separate staging and production systems, and logging.']),
 ('6. Service providers (subprocessors)', [
  'You authorize Forrestry to use these service providers to process Customer Personal Data: Supabase (database and file storage, United States), Vercel (hosting, United States), Amazon Web Services (email sending, United States), Google (AI features, United States), and Stripe (payments, United States). Each is bound by written terms that protect the data at least as well as this DPA.',
  'We will tell you by email at least 14 days before adding or replacing a service provider. If you object on reasonable data protection grounds, we will work with you on a solution, and if none is found you may cancel the affected part of the Service.']),
 ('7. Helping you with requests', [
  'The Service lets you find, export, correct, and delete contacts. If a person contacts us directly about Customer Personal Data, we will pass the request to you. We will give reasonable help with requests, assessments, and questions from authorities.']),
 ('8. Security incidents', [
  'If we become aware of a breach of security that leads to the loss of, or unauthorized access to, Customer Personal Data, we will tell you without undue delay and within 72 hours, with the information we have, and keep you updated as we learn more.']),
 ('9. Deleting data', [
  'When your subscription ends, we keep Customer Personal Data for 30 days so you can come back or export it, and then delete it from our active systems. Copies in backups are deleted as the backups expire. You can delete contacts at any time in the Service.']),
 ('10. Audits', [
  'We will give you the information reasonably needed to show that we follow this DPA. Audits may be requested once a year with 30 days’ notice, at your cost, and in a way that protects other customers’ data.']),
 ('11. Data outside the United States', [
  'Forrestry is marketed in the United States and processes data in the United States. If you send us personal information about people in the European Economic Area, the United Kingdom, or Switzerland, the European Commission’s standard contractual clauses (module two or three, as applicable) and the UK addendum are incorporated into this DPA by reference.']),
 ('12. Order of terms and liability', [
  'If this DPA conflicts with the Terms of Service about Customer Personal Data, this DPA controls. Each party’s liability under this DPA is subject to the limits in the Terms of Service.']),
])

def render(slug, title, desc, h1, sections):
    secs = json.dumps([[h, ps] for h, ps in sections], ensure_ascii=False, indent=1)
    path = ROOT / 'src' / 'pages' / f'{slug}.astro'
    path.write_text(f"---\n// Generated by docs/legal/legal_pages.py. Edit the text there, then run it again.\nimport Legal from '../components/v2/Legal.astro'\nconst sections = {secs}\n---\n<Legal title={json.dumps(title)} description={json.dumps(desc)} h1={json.dumps(h1)} updated={json.dumps(UPDATED)} sections={{sections}} />\n")
    words = sum(len(p.split()) for _, ps in sections for p in ps)
    print(f'{slug}: {len(sections)} sections, {words} words')

for slug, (t, d, h, s) in PAGES.items():
    render(slug, t, d, h, s)
