// Seed content = your current Future Farms website. Used once by `npm run db:setup`, and as fallback defaults.
export const SINGLES = {
 settings:{logo:"",site_name:"Future Farms",tagline:"Agriculture Consultancy",phone:"+265 999 123 456",whatsapp:"265999123456",whatsapp_message:"Hello Future Farms, I would like to request a consultation.",email:"hello@futurefarms.example",address:"Lilongwe, Malawi",facebook:"https://www.facebook.com/",twitter:"https://twitter.com/",linkedin:"https://www.linkedin.com/",instagram:"https://www.instagram.com/",header_cta:"Request Consultation",footer_text:"Agricultural consultancy, research, training and agribusiness solutions for a food-secure, prosperous Malawi.",copyright:"Future Farms Agriculture Consultancy Firm, Lilongwe, Malawi. All rights reserved.",seo_title:"Future Farms | Agriculture Consultancy Malawi — Agricultural Extension & MEAL Consultancy",seo_description:"Future Farms Agriculture Consultancy Firm, Lilongwe, Malawi. Agriculture Consultancy Malawi, Agricultural Extension Malawi and MEAL Consultancy Malawi — research, training, agribusiness and cooperative development."},
 hero:{visible:true,images:["/images/img-1.webp"],kicker:"Agriculture Consultancy · Malawi",headline:"Growing Malawi’s",highlight:"Agriculture Future",subtitle:"Expert agricultural consultancy, research, training and agribusiness solutions for farmers, cooperatives, NGOs and development partners.",btn1_text:"Our Services",btn1_link:"#services",btn2_text:"Talk to an Expert",btn2_link:"#contact"},
 about:{visible:true,kicker:"About Us",title:"A Malawian consultancy with international standards",description:"Future Farms Agriculture Consultancy Firm partners with farmers, cooperatives, NGOs, government and agribusinesses to raise productivity, incomes and resilience. Based in Lilongwe and working nationwide, our agronomists, agribusiness specialists, researchers and MEAL experts combine deep field experience with rigorous, data-driven methods.",mission_title:"Our Mission",mission:"To deliver practical, evidence-based agricultural solutions that help Malawian farmers and institutions grow profitably and sustainably.",vision_title:"Our Vision",vision:"A food-secure, prosperous Malawi where farming is a thriving business and rural communities thrive.",values_title:"Core Values",values:["Integrity","Excellence","Farmer-Centred","Evidence-Based","Partnership","Sustainability"],badge:"Trusted across 20+ districts",images:["/images/img-2.webp","/images/img-3.webp","/images/img-4.webp","/images/img-1.webp"]},
 services_section:{visible:true,kicker:"What We Do",title:"Our Services",sub:"Nine integrated service lines — from agricultural extension in Malawi to MEAL consultancy — designed to move farmers, cooperatives and programmes from potential to performance."},
 why_section:{visible:true,kicker:"Why Future Farms",title:"Why Choose Future Farms"},
 clients_section:{visible:true,title:"Who We Work With"},
 process_section:{visible:true,kicker:"How We Work",title:"Our Process"},
 projects_section:{visible:true,kicker:"Our Projects",title:"Projects We Have Delivered",sub:""},
 gallery_section:{visible:true,kicker:"Projects & Gallery",title:"Our Work in the Field",sub:"Selected assignments across Malawi — extension, training, research and horticulture. Select a photo to view the slideshow."},
 testimonials_section:{visible:true,kicker:"Testimonials",title:"What Our Clients Say"},
 team_section:{visible:true,kicker:"Our Team",title:"Meet the Experts",sub:""},
 faq_section:{visible:true,kicker:"FAQ",title:"Frequently Asked Questions",sub:""},
 cta:{visible:true,title:"Need Agricultural Expertise? Let’s Talk",text:"Tell us about your farm, cooperative or programme — an expert will respond with practical next steps.",button1:"Chat on WhatsApp",button2:"Request Consultation"},
 contact:{visible:true,kicker:"Contact",title:"Request a Consultation",sub:"Share a few details and our team will get back to you. Prefer to talk? Call or message us directly.",details_title:"Contact Details",hours:"Mon–Fri, 8:00–17:00 CAT",location_title:"Lilongwe, Malawi",location_text:"Head office in Lilongwe, with field teams deployed across the Central, Northern and Southern regions.",regions:["Lilongwe","Kasungu","Mzimba","Salima","Dedza","Mangochi","Blantyre","Mzuzu"],map_link:"https://www.google.com/maps/search/?api=1&query=Lilongwe%2C+Malawi"},
};
export const ITEMS = {
 stats:[
 {
  "value": 25000,
  "suffix": "+",
  "label": "Farmers Reached"
 },
 {
  "value": 120,
  "suffix": "+",
  "label": "Projects Completed"
 },
 {
  "value": 20,
  "suffix": "+",
  "label": "Districts Covered"
 },
 {
  "value": 40,
  "suffix": "+",
  "label": "Partners"
 }
],
 nav:[
 {
  "label": "Home",
  "href": "#home"
 },
 {
  "label": "About Us",
  "href": "#about"
 },
 {
  "label": "Services",
  "href": "#services"
 },
 {
  "label": "Projects",
  "href": "#projects"
 },
 {
  "label": "Gallery",
  "href": "#gallery"
 },
 {
  "label": "Contact",
  "href": "#contact"
 }
],
 services:[
 {
  "title": "Agricultural Extension and Advisory Services",
  "short": "Practical, field-based advice that raises yields and incomes — from planting decisions to harvest and storage.",
  "intro": "Our extension specialists work side by side with farmers and frontline staff, translating proven agronomy into practices that fit local soils, rainfall and budgets.",
  "bullets": [
   "Crop production",
   "Livestock production and health",
   "Good Agricultural Practices (GAP)",
   "Integrated Pest Management (IPM)",
   "Climate-smart agriculture",
   "Conservation agriculture",
   "Horticulture and fruit production",
   "Irrigation and water management"
  ],
  "img": "/images/img-1.webp",
  "icon": "Sprout"
 },
 {
  "title": "Agribusiness Development and Management",
  "short": "Turn farming into a profitable enterprise with sound plans, records and investment decisions.",
  "intro": "We help farms, cooperatives and agribusinesses plan, finance and manage growth — with numbers that stand up to lenders, buyers and boards.",
  "bullets": [
   "Business plan development",
   "Farm management systems",
   "Financial and investment planning",
   "Value chain development",
   "Market linkages and market research",
   "Enterprise development and coaching"
  ],
  "img": "/images/img-2.webp",
  "icon": "BriefcaseBusiness"
 },
 {
  "title": "Agricultural Research, Surveys and Data Collection",
  "short": "Credible evidence for programme decisions — designed, collected and analysed to international standards.",
  "intro": "From baseline to endline, our research team designs instruments, trains enumerators and delivers clean datasets and reports partners can act on.",
  "bullets": [
   "Baseline, mid-term and endline surveys",
   "Household surveys",
   "Needs assessments",
   "Monitoring and evaluation studies",
   "Impact assessments",
   "Digital data collection with KoboToolbox and ODK",
   "Data analysis and report writing",
   "GIS mapping"
  ],
  "img": "/images/img-4.webp",
  "icon": "ClipboardList"
 },
 {
  "title": "Cooperative Development and Management",
  "short": "Stronger farmer organisations: well governed, financially disciplined and ready for buyers and finance.",
  "intro": "We accompany cooperatives from formation through maturity, building the governance, systems and business skills that keep members earning.",
  "bullets": [
   "Cooperative formation and registration",
   "Governance and leadership training",
   "Cooperative business development",
   "Financial management and record keeping",
   "Institutional capacity building"
  ],
  "img": "/images/img-2.webp",
  "icon": "Users"
 },
 {
  "title": "Agricultural Training and Capacity Building",
  "short": "Hands-on training that changes practice — for farmers, lead farmers and the staff who support them.",
  "intro": "Our training is practical, participatory and followed up in the field, so new skills are applied long after the workshop ends.",
  "bullets": [
   "Farmer training and field schools",
   "Training of Trainers (ToT)",
   "Extension worker training",
   "Agribusiness and entrepreneurship training",
   "Farmer organisation development",
   "Climate-smart agriculture training"
  ],
  "img": "/images/img-2.webp",
  "icon": "GraduationCap"
 },
 {
  "title": "Agricultural Project Design and Implementation",
  "short": "Well-designed projects, delivered on time — from concept note to final report.",
  "intro": "We support NGOs, government and development partners to design fundable agricultural programmes and implement them with disciplined field supervision.",
  "bullets": [
   "Proposal and concept note development",
   "Project planning and budgeting",
   "Implementation support",
   "Programme management",
   "Technical field supervision"
  ],
  "img": "/images/img-1.webp",
  "icon": "FolderKanban"
 },
 {
  "title": "Monitoring, Evaluation, Accountability and Learning (MEAL)",
  "short": "MEAL systems that prove results, surface problems early and drive learning across programmes.",
  "intro": "We build practical MEAL frameworks and run independent evaluations, giving partners and donors evidence they can trust.",
  "bullets": [
   "MEAL system and framework design",
   "Project monitoring and verification",
   "Mid-term and final evaluations",
   "Learning, adaptation and reporting"
  ],
  "img": "/images/img-4.webp",
  "icon": "ChartColumn"
 },
 {
  "title": "Agricultural Market Linkages and Value Chain Development",
  "short": "Connect farmers to reliable buyers and better prices through structured, fair market relationships.",
  "intro": "We analyse value chains, broker farmer–buyer relationships and support contract arrangements that work for both sides, season after season.",
  "bullets": [
   "Farmer–buyer linkages",
   "Market assessments",
   "Commodity marketing support",
   "Contract farming arrangements",
   "Value chain analysis"
  ],
  "img": "/images/img-3.webp",
  "icon": "Network"
 },
 {
  "title": "Agroforestry and Environmental Management",
  "short": "Restore land and build climate resilience while keeping farms productive and profitable.",
  "intro": "Our environmental team integrates trees, soil and water management into farming systems so productivity and sustainability reinforce each other.",
  "bullets": [
   "Agroforestry system design",
   "Tree-based farming",
   "Soil and water conservation",
   "Sustainable land management",
   "Climate resilience planning"
  ],
  "img": "/images/img-3.webp",
  "icon": "TreePine"
 }
],
 why:[
  {icon:"Users",title:"Expert Team",description:"Agronomists, agribusiness, research and MEAL specialists with advanced qualifications and decades of combined practice."},
  {icon:"Tractor",title:"Field Experience",description:"We work where farming happens — in fields, schemes and cooperative halls across more than 20 districts."},
  {icon:"Database",title:"Data-Driven",description:"Digital data collection, GIS and rigorous analysis behind every recommendation we make."},
  {icon:"Handshake",title:"Trusted by Partners",description:"NGOs, government, cooperatives and agribusinesses return to us for quality delivered on time."},
 ],
 clients:["Farmers","Cooperatives","NGOs","Government","Agribusiness Companies","Development Partners"].map(n=>({name:n,logo:""})),
 process:[
  {title:"Consultation",description:"We listen first — understanding your goals, context and constraints in a free initial discussion."},
  {title:"Assessment",description:"Field assessment and data establish a clear baseline and a practical, costed plan."},
  {title:"Implementation",description:"Our specialists deliver in the field, training and coaching as we go."},
  {title:"Monitoring & Reporting",description:"Progress is tracked against agreed indicators, with transparent reporting and learning."},
 ],
 gallery:[
 {
  "img": "/images/img-1.webp",
  "title": "Maize agronomy field day",
  "category": "Extension",
  "location": "Lilongwe District"
 },
 {
  "img": "/images/img-2.webp",
  "title": "Lead farmer training of trainers",
  "category": "Training",
  "location": "Kasungu District"
 },
 {
  "img": "/images/img-3.webp",
  "title": "Irrigated horticulture scheme",
  "category": "Horticulture",
  "location": "Salima District"
 },
 {
  "img": "/images/img-4.webp",
  "title": "Digital household survey",
  "category": "Research",
  "location": "Mzimba District"
 },
 {
  "img": "/images/img-1.webp",
  "title": "Conservation agriculture demo plot",
  "category": "Extension",
  "location": "Dedza District"
 },
 {
  "img": "/images/img-2.webp",
  "title": "Cooperative governance workshop",
  "category": "Training",
  "location": "Mchinji District"
 },
 {
  "img": "/images/img-3.webp",
  "title": "Dry-season vegetable production",
  "category": "Horticulture",
  "location": "Balaka District"
 },
 {
  "img": "/images/img-4.webp",
  "title": "Baseline data collection with KoboToolbox",
  "category": "Research",
  "location": "Mangochi District"
 }
],
 testimonials:[
 {
  "name": "Grace M.",
  "organisation": "Kasungu District",
  "position": "Cooperative Chairperson",
  "message": "Future Farms trained our lead farmers and followed up in the field every month. Our maize yields rose, and for the first time our cooperative sold as one group to a formal buyer.",
  "photo": "",
  "rating": 5
 },
 {
  "name": "Programme Manager",
  "organisation": "Lilongwe",
  "position": "International NGO Partner",
  "message": "Their baseline and endline work was rigorous and on schedule — clean KoboToolbox datasets, honest analysis, and a report our donor accepted without a single revision round.",
  "photo": "",
  "rating": 5
 },
 {
  "name": "John B.",
  "organisation": "Salima District",
  "position": "Horticulture Farmer",
  "message": "The irrigation and horticulture advice changed my farm. I now grow vegetables through the dry season and supply two Lilongwe markets every week.",
  "photo": "",
  "rating": 5
 }
],
 projects:[], team:[], faq:[], messages:[],
};
