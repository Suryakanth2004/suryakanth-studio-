const sites = [
 {id:'volatus',short:'Volatus Aerospace',summary:'I rebuilt a 100+ page WordPress site from scratch and manage three Shopify stores.',name:'Volatus Aerospace',type:'WordPress & Shopify',url:'volatusaerospace.com',label:'100+ pages rebuilt · 3 Shopify stores',alt:'Survey drone flying over mountain peaks at sunset',headline:'A 100+ page rebuild and three storefronts',intro:'As the sole web engineer at Volatus Aerospace, I rebuilt the corporate WordPress website from scratch—crossing 100+ pages—alongside managing three Shopify storefronts.',tasks:[
 ['Corporate redesign','I rebuilt responsive pages from scratch with Elementor Pro and custom code for services, training and technical capabilities, working directly with the digital strategist across 100+ pages.'],
 ['Three Shopify stores','I maintain the themes and product catalogs, troubleshoot issues, test changes and monitor performance and security.'],
 ['Custom animations','I build custom CSS and JavaScript animations and interactive UI sections to bring technical pages and product showcases to life cleanly across devices.']],
 tools:'WordPress · Elementor Pro · JavaScript · Shopify',shots:[['top','Homepage'],['eco','Ecosystem'],['academy','Academy']]},
 {id:'yumi',short:'Yumi Kids',summary:'I redesigned this Shopify store for kids’ bags and return gifts. I still build custom Liquid sections and maintain the store.',name:'Yumi Kids',type:'Shopify & Liquid',url:'yumikids.co',label:'Shopify redesign · Custom Liquid · Ongoing care',alt:'Pink unicorn and blue dinosaur children’s backpacks',headline:'A Shopify store for bags and return gifts',intro:'I redesigned the Yumi Kids storefront from scratch and continue to maintain it. Parents shopping for a single school bag and families planning birthday return gifts need different ways to explore the same catalog.',tasks:[
 ['Shopping by occasion','I designed shopping paths for kids’ bags, themed hampers and party gifts, with product imagery and collections taking the lead.'],
 ['Custom theme development','I customize Shopify Liquid templates and responsive sections to fit the way the brand presents its products.'],
 ['Ongoing maintenance','I look after theme changes, check storefront behavior across screens and support updates to the shopping experience.']],
 tools:'Shopify · Liquid · CSS · JavaScript',shots:[['home','Homepage'],['cat','Categories'],['gift','Hampers']]},
 {id:'pahadi',short:'Pahadi Treks',summary:'Explore Himalayan treks, compare routes and send an enquiry straight from the trail page.',name:'Pahadi Treks',url:'pahaditreks.com',type:'Adventure travel',intro:'A trekking website that takes visitors from the first trail photograph to trek listings, trip details and a direct way to ask about a route.'},
 {id:'little',short:'Little Diya',summary:'Parents can compare preschool programs, see classroom activities and find admissions details.',name:'Little Diya Techno Preschool',url:'littlediyatechnopreschool.in',type:'Education',intro:'I designed and built this school website. Families can compare programs, see the activities and gallery, and find admissions information on a phone or desktop.'},
 {id:'aarohi',short:'Aarohi Solar',summary:'A solar installation portfolio that pairs finished projects with a simple way to request a quote.',name:'Aarohi Solar Energy',url:'aarohisolarenergy.in',type:'Clean energy',intro:'A solar energy site pairing service details with installation photography. Visitors can see completed projects and request a quote.'},
 {id:'bloom',short:'Bloom Agency',summary:'Managed and redesigned the agency’s site, recovered it from a critical hack, and built client WordPress and Shopify sites.',name:'Bloom Agency',url:'bloomagency.in',type:'Digital marketing',intro:'I worked with Bloom Agency as a contract freelancer, managing their website day to day—creating new pages, redesigning older ones, recovering the site from a critical hack, and optimizing speed and performance across devices. Alongside their site, I built several landing pages and complete websites for their clients as the sole developer using WordPress, Elementor, and Shopify.'},
 {id:'ygcapital',short:'YG Capital',summary:'A capital advisory website that walks founders through the funding process and connects them with the team.',name:'YG Capital',url:'ygcapital.in',type:'Financial services',intro:'A capital advisory website for Indian businesses. The site introduces the firm’s approach to funding, explains the process and connects founders to the team.'},
 {id:'ars',short:'ARS Solar Tech',summary:'A product catalog that shows solar mounting systems on real installations, with a direct path to a quote.',name:'ARS Solar Tech',url:'www.arssolartech.com',type:'Manufacturing',intro:'A product catalog for solar mounting structures. Project photographs show the components in use and help visitors move from product research to a quote enquiry.'},
 {id:'pandit',short:'Pandit Bazar',summary:'One site for Deepak Sharma’s consultations, ceremonies and online shop.',name:'Pandit Bazar',url:'panditbazar.com',type:'Professional services',intro:'A site for Deepak Sharma that brings his background, astrology consultations, ceremonies and a product shop together in one place.'},
 {id:'astrovastu',short:'Astrovastu',summary:'An online store with product search, category navigation and a cart within reach on every page.',name:'Deepak Malani Astrovastu',url:'deepakmalaniastrovastu.com',type:'E-commerce',intro:'An online storefront for astrology and Vastu products. Category navigation, product search and a shopping cart share the header for quick access.'}
];
const software = [
 ['MindMate AI','React · Python · LLaMA 2','My voice and chat interface adapts to the speaker’s tone. Our team placed first in Milestone 1 of the Tredence Infinity AI National Hackathon 2025.','MindMate'],
 ['EchoLoved','Python · Retrieval-augmented generation','I’m building a memory tool that answers questions using passages from personal documents, journals and recordings.','EchoLoved'],
 ['Signal GTM Engine','Python · Automation','A Python project that automates steps in a go-to-market workflow.','signal-gtm-engine'],
 ['Perinatal care workflow','Pega Blueprint · GenAI','A software blueprint for patient intake, mood assessments and clinician follow-up. I mapped the rules for escalating urgent cases.'],
 ['Thooyazh','React · React Native · MongoDB','A recycling prototype that pairs a computer vision sorting system with a mobile app. The backend stores sorting events so users can track recycling activity.'],
 ['Accident alert dashboard','Web dashboard · MQTT','A dashboard for a radio-based accident detection prototype. It receives impact and location alerts, including approximate zones when GPS is unavailable.'],
 ['Sign language glove','Hardware · Controller · Bluetooth · React','A hardware assistive-tech project: the sensor glove reads hand gestures, its onboard controller identifies the matching ASL letter, and a live interface connected via Bluetooth displays the recognized letter.']
];
// The enquiry names also appear in the contact form.
const services = [
 {
  key:'site',label:'Websites',short:'Web',title:'Website design & development',need:'Website development',
  text:'I design and build responsive websites in WordPress, Elementor and React. I can take on a full redesign, build a custom plugin or give your team pages they can update themselves.',
  proof:'View Volatus Aerospace',project:'volatus'
 },
 {
  key:'store',label:'Shopify',short:'Shopify',title:'Shopify & Liquid',need:'Shopify & Liquid',
  text:'I build Shopify stores and custom Liquid sections that help shoppers find the right product. I also handle theme changes, seasonal collections and ongoing store updates.',
  proof:'View Yumi Kids',project:'yumi'
 },
 {
  key:'code',label:'Software & APIs',short:'Apps',title:'Custom software & APIs',need:'Software & APIs',
  text:'I build dashboards, internal tools and customer apps with React, Node.js and Python. I connect your existing services through APIs so your team can work in one place.',
  proof:'See MindMate on GitHub',url:'github.com/Suryakanth2004/MindMate'
 },
 {
  key:'spark',label:'AI automation',short:'AI tools',title:'AI tools & automation',need:'AI tools & automation',
  text:'I build custom AI workflows, smart plugins, and search tools that plug into your website or internal stack—automating tasks like media tagging, document lookup, and lead handling.',
  proof:'Try AI Media Renamer',target:'#software'
 },
 {
  key:'care',label:'Site care',short:'Care',title:'Maintenance & recovery',need:'Maintenance & recovery',
  text:'I fix broken pages, speed up slow sites and recover compromised WordPress installations. I also handle updates, technical SEO and testing across browsers and devices.',
  proof:'See my work at Bloom',target:'#bloomExperience'
 }
];
const roles = [
 ['Volatus Aerospace','Jan 2026 – Present','Website Developer / Frontend Developer Intern','I rebuilt the corporate WordPress site past 100+ pages from scratch, built custom animations, and manage three Shopify storefronts remotely for the Canadian aerospace company.'],
 ['Bloom Agency','May – Jul 2025','Contract Freelance Web Developer','Managed the agency’s website—creating new pages daily, redesigning old pages, recovering the site from a critical hack, and optimizing speed and performance across devices. Also served as the sole developer building landing pages and full client websites using WordPress, Elementor, and Shopify.'],
 ['Naavigo','Nov 2024 – Apr 2025','Software Development Intern','I developed reusable React components, integrated REST APIs, and worked on testing and deploying client applications.'],
 ['MayraWeb','Jul – Oct 2024','WordPress / Web Developer Intern','I built responsive WordPress sites with Elementor and the block editor, configured plugins and prepared sites for client handover.']
];
const faq = [
 ['How do we start?','Send a short description of your goal, your current site if you have one, and any deadline. I’ll follow up with questions and a proposed scope, timeline and quote.'],
 ['How much does a project cost?','I quote based on the number of distinct page designs, integrations, content work and support you need. Sharing a budget range helps me suggest what to prioritize first.'],
 ['Can you improve an existing site?','Yes. I can work on an existing WordPress or Shopify site, from a specific performance issue to a full redesign. We’ll identify what’s already working and what needs to change.'],
 ['How will I review the work?','We agree on the key pages and features first. You review the design and a working preview before I check the final build on desktop and mobile and prepare it for launch.'],
 ['Can you support the site after launch?','Yes. I offer ongoing maintenance for storefronts and websites. We can agree on a schedule for updates, testing, bug fixes and improvements.'],
 ['Can we work together remotely?','Yes. I’m based in India and work with international teams, including Volatus in Canada. We can agree on a time for check-ins and use written updates between calls.']
];
