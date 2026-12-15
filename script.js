// Pakistan Jobs Alert – job data.
// Source: the live Blogger blog https://pakistanjobsalert7.blogspot.com/
// Verified 2026-12-15. Only published, in-date jobs are listed here.
// To add a new job: copy one entry, update the fields, keep "deadline" as YYYY-MM-DD.
// If no last date is announced yet, use deadline: "Not announced" (shown as-is, no countdown).
const JOBS = [
  {
    title: "PM Youth Chromebook Scheme 2026 – Sindh Students (Free Chromebook)",
    org: "Prime Minister's Youth Programme / Inter Boards Coordination Commission (IBCC)",
    posts: 14000,
    service: "Government",
    location: "Sindh",
    deadline: "Not announced",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/pm-youth-chromebook-scheme-2026-sindh.html"
  },
  {
    title: "Open Testing Service (OTS) Jobs 2026 – Test Centre Staff Opportunities, 6 Categories",
    org: "Open Testing Service (OTS)",
    posts: "6 categories",
    service: "OTS",
    location: "Across Pakistan",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/11/open-testing-service-ots-jobs-2026-test.html"
  },
  {
    title: "STS Sindh Agriculture Jobs 2026 – Field Assistant (BPS-11), 635 Posts",
    org: "Agriculture Department, Government of Sindh (via STS)",
    posts: 635,
    service: "STS",
    location: "Sindh",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/11/sts-sindh-agriculture-jobs-2026-field.html"
  },
  {
    title: "Punjab Safe Cities Authority (PSCA) Police Communication Officer Jobs 2026 – 294 Posts via NTS",
    org: "Punjab Safe Cities Authority (PSCA)",
    posts: 294,
    service: "NTS",
    location: "Lahore, Punjab",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-safe-cities-authority-psca.html"
  },
  {
    title: "Cardiac Surgery Units Jobs 2026 – 345 Posts at 15 DHQ Hospitals, Punjab",
    org: "Health & Population Department, Government of Punjab",
    posts: 345,
    service: "Government",
    location: "Punjab",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/cardiac-surgery-units-jobs-2026-345.html"
  },
  {
    title: "Federal Directorate of Education Jobs 2026 – 464 Visiting Faculty Posts",
    org: "Federal Directorate of Education, Ministry of Federal Education & Professional Training",
    posts: 464,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/federal-directorate-of-education.html"
  },
  {
    title: "Pakistan Digital Authority Jobs 2026 – 8 Senior Posts",
    org: "Pakistan Digital Authority (PDA)",
    posts: 8,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/pakistan-digital-authority-jobs-2026-8.html"
  },
  {
    title: "Public Sector Organization Karachi Jobs 2026 – 4 Posts (Notice S-13/2026)",
    org: "Public Sector Organization, Karachi",
    posts: 4,
    service: "Government",
    location: "Karachi, Sindh",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/public-sector-organization-karachi-jobs.html"
  },
  {
    title: "Special Judge Anti-Corruption Balochistan Jobs 2026 – 7 Posts, Quetta",
    org: "Office of the Special Judge Anti-Corruption, Balochistan",
    posts: 7,
    service: "Government",
    location: "Quetta, Balochistan",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/special-judge-anti-corruption.html"
  },
  {
    title: "District Courts Peshawar Jobs 2026 – 6 Process Server Posts via ETEA, Last Date 15 Dec 2026",
    org: "Office of the Senior Civil Judge (Admin), Peshawar",
    posts: 6,
    service: "ETEA",
    location: "Peshawar",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/district-courts-peshawar-jobs-2026-6.html"
  },
  {
    title: "District and Sessions Judge Torghar Jobs 2026 – 5 Posts via ETEA, Last Date 15 Dec 2026",
    org: "Office of the District & Sessions Judge, Torghar at Oghi",
    posts: 5,
    service: "ETEA",
    location: "Torghar",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/district-and-sessions-judge-torghar.html"
  },
  {
    title: "Deputy Commissioner Shangla Jobs 2026 – 5 Patwari Posts via ETEA, Last Date 15 Dec 2026",
    org: "Office of the Deputy Commissioner, Shangla",
    posts: 5,
    service: "ETEA",
    location: "Shangla",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/deputy-commissioner-shangla-jobs-2026-5.html"
  },
  {
    title: "Forest Department KP Jobs 2026 – 2 Research Assistant Posts via ETEA, Last Date 15 Dec 2026",
    org: "Research & Development Directorate, Forest Department, Khyber Pakhtunkhwa",
    posts: 2,
    service: "ETEA",
    location: "Peshawar",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/forest-department-kp-jobs-2026-2.html"
  },
  {
    title: "District Judiciary Mansehra Jobs 2026 – 5 Posts, Last Date 15 Dec 2026",
    org: "District Judiciary Mansehra",
    posts: 5,
    service: "Government",
    location: "Mansehra",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/district-judiciary-mansehra-jobs-2026-5.html"
  },
  {
    title: "District Judiciary Swat Jobs 2026 – 2 Naib Qasid Posts, Last Date 15 Dec 2026",
    org: "District Judiciary Swat",
    posts: 2,
    service: "Government",
    location: "Swat",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/district-judiciary-swat-jobs-2026-2.html"
  },
  {
    title: "Pakistan Army JCO Jobs 2026 – Army Education Corps, Last Date 15 Dec 2026",
    org: "Pakistan Army, Army Education Corps",
    posts: "Multiple posts",
    service: "Government",
    location: "Pakistan",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/pakistan-army-jco-jobs-2026-army.html"
  },
  {
    title: "Federal Shariat Court Jobs 2026 – 2 Posts, Last Date 15 Dec 2026",
    org: "Federal Shariat Court of Pakistan, Islamabad",
    posts: 2,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/federal-shariat-court-jobs-2026-2-posts.html"
  },
  {
    title: "Public Sector Organization Sindh Jobs 2026 – 11 Assistant Registrar Posts, Last Date 15 Dec 2026",
    org: "Public Sector Organization, Government of Sindh",
    posts: 11,
    service: "Government",
    location: "Sindh",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/public-sector-organization-sindh-jobs_02038555895.html"
  },
  {
    title: "Thal University Bhakkar Jobs 2026 – 11 Posts, Last Date 15 Dec 2026",
    org: "Thal University Bhakkar",
    posts: 11,
    service: "Government",
    location: "Bhakkar, Punjab",
    deadline: "2026-12-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/thal-university-bhakkar-jobs-2026-11.html"
  },
  {
    title: "Chandka Medical College Hospital Larkana Jobs 2026 – 107 Posts",
    org: "Chandka Medical College Hospital, Larkana",
    posts: 107,
    service: "Government",
    location: "Larkana, Sindh",
    deadline: "2026-12-16",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/chandka-medical-college-hospital.html"
  },
  {
    title: "Punjab Health Department Jobs 2026 – 10 Monitoring & Evaluation Posts",
    org: "Health & Population Department, Government of Punjab (Directorate of Monitoring & Evaluation)",
    posts: 10,
    service: "Government",
    location: "Lahore, Punjab",
    deadline: "2026-12-16",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-health-monitoring-evaluation.html"
  },
  {
    title: "Planning & Development Department Sindh Jobs 2026 – Junior Clerk, 1 Post",
    org: "Directorate of People's Poverty Reduction, Planning & Development Department, Government of Sindh",
    posts: 1,
    service: "Government",
    location: "Karachi, Sindh",
    deadline: "2026-12-16",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sindh-p-junior-clerk-job-2026-last-date.html"
  },
  {
    title: "Pakistan Railways Karachi Jobs 2026 – 50 Technical Posts, BPS-06",
    org: "Pakistan Railways, Karachi Division",
    posts: 50,
    service: "Government",
    location: "Karachi, Sindh",
    deadline: "2026-12-16",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/pakistan-railways-karachi-jobs-2026-50.html"
  },
  {
    title: "Regional Directorate of Colleges Hyderabad Jobs 2026 – 17 Posts, Tando Muhammad Khan",
    org: "Office of the Regional Director of Colleges, Hyderabad Region, Government of Sindh",
    posts: 17,
    service: "Government",
    location: "Tando Muhammad Khan, Sindh",
    deadline: "2026-12-16",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/regional-directorate-of-colleges.html"
  },
  {
    title: "KPPSC Advertisement No. 10/2026 – 176 Posts, BPS-15 to BPS-18",
    org: "Khyber Pakhtunkhwa Public Service Commission (KPPSC)",
    posts: 176,
    service: "KPPSC",
    location: "Khyber Pakhtunkhwa",
    deadline: "2026-12-17",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/kppsc-advertisement-no-102026-176-posts.html"
  },
  {
    title: "Khushal Khan Khattak University Karak Jobs 2026 – 20 Posts",
    org: "Khushal Khan Khattak University, Karak",
    posts: 20,
    service: "Government",
    location: "Karak, Khyber Pakhtunkhwa",
    deadline: "2026-12-17",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/khushal-khan-khattak-university-karak.html"
  },
  {
    title: "Punjab Skills Development Fund Jobs 2026 – 2 Posts, Lahore",
    org: "Punjab Skills Development Fund (PSDF)",
    posts: 2,
    service: "Government",
    location: "Lahore, Punjab",
    deadline: "2026-12-17",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-skills-development-fund-jobs.html"
  },
  {
    title: "Punjab Skills Development Fund Jobs 2026 – 2 Posts, Last Date 17 Dec 2026",
    org: "Punjab Skills Development Fund (PSDF), Lahore",
    posts: 2,
    service: "Government",
    location: "Lahore",
    deadline: "2026-12-17",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-skills-development-fund-jobs_01571947509.html"
  },
  {
    title: "Election Commission of Pakistan Sindh Jobs 2026 – 51 Posts",
    org: "Office of the Provincial Election Commissioner, Sindh (ECP)",
    posts: 51,
    service: "Government",
    location: "Sindh",
    deadline: "2026-12-17",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/election-commission-sindh-jobs-2026-51.html"
  },
  {
    title: "QATPL Jobs 2026 – Management Trainee Officer (MTO), 4 Posts via NTS",
    org: "Quaid-e-Azam Thermal Power (Pvt) Ltd (QATPL)",
    posts: 4,
    service: "NTS",
    location: "Punjab",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/qatpl-jobs-2026-management-trainee.html"
  },
  {
    title: "BERC Punjab Jobs 2026 – 23 Posts via NTS (Biomedical Equipment Resource Centre)",
    org: "Health & Population Department, Government of Punjab",
    posts: 23,
    service: "NTS",
    location: "Punjab",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/berc-punjab-jobs-2026-23-posts-via-nts.html"
  },
  {
    title: "BERC Senior Jobs 2026 – 26 Posts, Principal & District Clinical Engineer",
    org: "Health & Population Department, Government of Punjab",
    posts: 26,
    service: "Government",
    location: "Punjab",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/berc-senior-jobs-2026-26-posts.html"
  },
  {
    title: "NAVTTC Jobs 2026 – 2 Short-Term Consultant Posts",
    org: "National Vocational & Technical Training Commission (NAVTTC)",
    posts: 2,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/navttc-consultant-jobs-2026-2-posts.html"
  },
  {
    title: "NAVTTC Jobs 2026 – Director General BS-20 on Deputation, 1 Post",
    org: "National Vocational & Technical Training Commission (NAVTTC)",
    posts: 1,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/navttc-director-general-job-2026.html"
  },
  {
    title: "Punjab Social Protection Authority Jobs 2026 – 27 Posts",
    org: "Punjab Social Protection Authority (PSPA), Government of Punjab",
    posts: 27,
    service: "Government",
    location: "Lahore, Punjab",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-social-protection-authority-jobs.html"
  },
  {
    title: "Directorate General of Archaeology Punjab Jobs 2026 – 31 Daily-Wage Posts",
    org: "Directorate General of Archaeology, Tourism Department, Government of Punjab",
    posts: 31,
    service: "Government",
    location: "Lahore, Punjab",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/directorate-general-of-archaeology.html"
  },
  {
    title: "Balochistan Revenue Authority Jobs 2026 – Member Operations-II, 1 Post",
    org: "Balochistan Revenue Authority (BRA), Quetta",
    posts: 1,
    service: "Government",
    location: "Quetta, Balochistan",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/balochistan-revenue-authority-member.html"
  },
  {
    title: "Skills Development & Entrepreneurship Department Punjab Jobs 2026 – Admin Officer, 1 Post",
    org: "Skills Development & Entrepreneurship Department, Government of Punjab (PIU, Improving Workforce Readiness in Punjab Project)",
    posts: 1,
    service: "Government",
    location: "Lahore, Punjab",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/skills-development-entrepreneurship.html"
  },
  {
    title: "Ministry of Planning Development & Special Initiatives Jobs 2026 – 13 Posts",
    org: "Ministry of Planning, Development & Special Initiatives",
    posts: 13,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/ministry-of-planning-jobs-2026-13-posts.html"
  },
  {
    title: "Benazir Bhutto Shaheed University Lyari Jobs 2026 – 4 Teaching & Admin Posts",
    org: "Benazir Bhutto Shaheed University Lyari, Karachi",
    posts: 4,
    service: "Government",
    location: "Karachi, Sindh",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/benazir-bhutto-shaheed-university-lyari.html"
  },
  {
    title: "Deputy Commissioner Sukkur Jobs 2026 – 53 Posts, BPS-01 to BPS-04",
    org: "Office of the Deputy Commissioner/Collector, Sukkur, Government of Sindh",
    posts: 53,
    service: "Government",
    location: "Sukkur, Sindh",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/deputy-commissioner-sukkur-jobs-2026-53.html"
  },
  {
    title: "District Council Panjgur Jobs 2026 – 20 Posts, Last Date 18 Dec 2026",
    org: "District Council Panjgur, Balochistan",
    posts: 20,
    service: "Government",
    location: "Panjgur",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/district-council-panjgur-jobs-2026-20.html"
  },
  {
    title: "National Bank of Pakistan Jobs 2026 – Unit Head Counterpart Support, 1 Post, Last Date 18 Dec 2026",
    org: "National Bank of Pakistan",
    posts: 1,
    service: "Government",
    location: "Pakistan",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/national-bank-of-pakistan-jobs-2026.html"
  },
  {
    title: "Frontier Corps South KP Jobs 2026 – GD Sepoy, Last Date 18 Dec 2026",
    org: "Frontier Corps (South), Khyber Pakhtunkhwa",
    posts: "Multiple posts",
    service: "Government",
    location: "Dera Ismail Khan, KP",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/frontier-corps-south-kp-jobs-2026-gd.html"
  },
  {
    title: "Irrigation Department Sindh Sukkur Jobs 2026 – 11 Posts, Last Date 18 Dec 2026",
    org: "Irrigation Department Sindh, Desert Pat Feeder Circle Sukkur",
    posts: 11,
    service: "Sindh Job Portal",
    location: "Sukkur, Sindh",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/irrigation-department-sindh-sukkur-jobs.html"
  },
  {
    title: "National Bank of Pakistan Jobs 2026 – Head of Strategy / COO, Last Date 18 Dec 2026",
    org: "National Bank of Pakistan (NBP), Karachi",
    posts: 1,
    service: "Government",
    location: "Karachi, Sindh",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/national-bank-of-pakistan-jobs-2026_01911194343.html"
  },
  {
    title: "D.G. Khan Medical College Jobs 2026 – 5 Associate Professor Posts, Last Date 18 Dec 2026",
    org: "D.G. Khan Medical College, Dera Ghazi Khan",
    posts: 5,
    service: "Government",
    location: "Dera Ghazi Khan, Punjab",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/dg-khan-medical-college-jobs-2026-5.html"
  },
  {
    title: "Bank of Punjab Jobs 2026 – Relationship Officer Posts, Last Date 18 Dec 2026",
    org: "The Bank of Punjab",
    posts: "Multiple posts",
    service: "Government",
    location: "Pakistan",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/bank-of-punjab-jobs-2026-relationship.html"
  },
  {
    title: "Punjab Information Technology Board Jobs 2026 – 31 Positions",
    org: "Punjab Information Technology Board (PITB), Government of Punjab",
    posts: "31 positions",
    service: "Government",
    location: "Lahore, Punjab",
    deadline: "2026-12-19",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-information-technology-board.html"
  },
  {
    title: "District & Sessions Court Shaheed Benazirabad Jobs 2026 – 37 Posts via STS",
    org: "Office of the District and Sessions Judge, Shaheed Benazirabad",
    posts: 37,
    service: "STS",
    location: "Shaheed Benazirabad, Sindh",
    deadline: "2026-12-19",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/district-sessions-court-shaheed.html"
  },
  {
    title: "District & Sessions Court Naushahro Feroze Jobs 2026 – 6 Posts",
    org: "Office of the District & Sessions Judge, Naushahro Feroze",
    posts: 6,
    service: "NTS",
    location: "Naushahro Feroze, Sindh",
    deadline: "2026-12-19",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/district-sessions-court-naushahro.html"
  },
  {
    title: "Government Organization Balochistan Jobs 2026 – 13 Posts, Last Date 19 Dec 2026",
    org: "Government Organization, Balochistan",
    posts: 13,
    service: "Government",
    location: "Balochistan",
    deadline: "2026-12-19",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/government-organization-balochistan.html"
  },
  {
    title: "Youth Affairs Department Balochistan Jobs 2026 – 5 Posts, Last Date 19 Dec 2026",
    org: "Youth Affairs Department, Government of Balochistan",
    posts: 5,
    service: "Government",
    location: "Quetta",
    deadline: "2026-12-19",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/youth-affairs-department-balochistan.html"
  },
  {
    title: "Northern Bypass Road Loralai Jobs 2026 – 5 Posts, Last Date 19 Dec 2026",
    org: "Project Director, Northern Bypass Road Loralai, Government of Balochistan",
    posts: 5,
    service: "Government",
    location: "Loralai",
    deadline: "2026-12-19",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/northern-bypass-road-loralai-jobs-2026.html"
  },
  {
    title: "Communications Works Department Balochistan Jobs 2026 – Deputy Project Director, 1 Post, Last Date 19 Dec 2026",
    org: "Communications, Works, Physical Planning & Housing Department, Government of Balochistan",
    posts: 1,
    service: "Government",
    location: "Loralai",
    deadline: "2026-12-19",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/communications-works-department.html"
  },
  {
    title: "Provincial Highway Circle Sukkur Jobs 2026 – 4 Posts, Last Date 19 Dec 2026",
    org: "Provincial Highway Circle Sukkur, Works & Services Department Sindh",
    posts: 4,
    service: "Government",
    location: "Sukkur, Sindh",
    deadline: "2026-12-19",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/provincial-highway-circle-sukkur-jobs.html"
  },
  {
    title: "Minority Affairs Department Sindh Jobs 2026 – 6 Junior Clerk Posts, Last Date 19 Dec 2026",
    org: "Directorate of Minority Affairs, Government of Sindh",
    posts: 6,
    service: "Government",
    location: "Karachi, Hyderabad, Larkana",
    deadline: "2026-12-19",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/minority-affairs-department-sindh-jobs.html"
  },
  {
    title: "FBR Customs Balochistan Quota Jobs 2026 – 57 Posts via National Job Portal",
    org: "Federal Board of Revenue (FBR), Pakistan Customs",
    posts: 57,
    service: "Government",
    location: "Balochistan",
    deadline: "2026-12-20",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/fbr-customs-balochistan-quota-jobs-2026.html"
  },
  {
    title: "Centre of Excellence for Autism Spectrum Disorder Jobs 2026 – 18 Posts, Last Date 20 Dec 2026",
    org: "Centre of Excellence for Autism Spectrum Disorder (CEASDC), Ministry of Federal Education",
    posts: 18,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-20",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/centre-of-excellence-for-autism.html"
  },
  {
    title: "NEECA and PPIB Managing Director Jobs 2026 – 2 Posts, Last Date 20 Dec 2026",
    org: "Ministry of Energy – Power Division, Government of Pakistan",
    posts: 2,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-20",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/neeca-and-ppib-managing-director-jobs.html"
  },
  {
    title: "Capital Development Authority Capital Rescue Jobs 2026 – 54 Posts, Last Date 20 Dec 2026",
    org: "Capital Development Authority (CDA), Islamabad",
    posts: 54,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-20",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/capital-development-authority-capital.html"
  },
  {
    title: "NICVD Karachi Jobs 2026 – 6 Posts, Last Date 20 Dec 2026",
    org: "National Institute of Cardiovascular Diseases (NICVD), Karachi",
    posts: 6,
    service: "Government",
    location: "Karachi, Sindh",
    deadline: "2026-12-20",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/nicvd-karachi-jobs-2026-6-posts-last.html"
  },
  {
    title: "ZTBL Jobs 2026 – 8 Posts, Last Date 20 Dec 2026",
    org: "Zarai Taraqiati Bank Limited (ZTBL)",
    posts: 8,
    service: "Government",
    location: "Islamabad / Karachi",
    deadline: "2026-12-20",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/ztbl-jobs-2026-8-posts-last-date-20-dec.html"
  },
  {
    title: "Haripur Forest Division Jobs 2026 – 6 Forest Guard Posts, Last Date 20 Dec 2026",
    org: "KP Forest Department, Haripur Forest Division",
    posts: 6,
    service: "ETEA",
    location: "Haripur, KP",
    deadline: "2026-12-20",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/forest-department-kp-jobs-2026-forest.html"
  },
  {
    title: "Provincial Ombudsman Secretariat KP Jobs 2026 – Computer Operator & Junior Clerk, 4 Posts via ETEA",
    org: "Provincial Ombudsman Secretariat, Khyber Pakhtunkhwa",
    posts: 4,
    service: "ETEA",
    location: "Khyber Pakhtunkhwa",
    deadline: "2026-12-20",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/provincial-ombudsman-secretariat-kp.html"
  },
  {
    title: "PCAA Jobs 2026 – 7 Assistant Director Posts, Last Date 21 Dec 2026",
    org: "Pakistan Civil Aviation Authority (PCAA), Karachi",
    posts: 7,
    service: "OTS",
    location: "Karachi, Sindh",
    deadline: "2026-12-21",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/pcaa-jobs-2026-7-assistant-director.html"
  },
  {
    title: "TEVTA Gujranwala Jobs 2026 – 16 Instructor & Lab Assistant Posts, Last Date 21 Dec 2026",
    org: "TEVTA Government College of Technology, Gujranwala",
    posts: 16,
    service: "Government",
    location: "Gujranwala, Punjab",
    deadline: "2026-12-21",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/tevta-gujranwala-jobs-2026-16.html"
  },
  {
    title: "University of Sargodha Nursing College Jobs 2026 – 5 Faculty Posts, Last Date 21 Dec 2026",
    org: "University of Sargodha, University Nursing College",
    posts: 5,
    service: "Government",
    location: "Sargodha, Punjab",
    deadline: "2026-12-21",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/university-of-sargodha-nursing-college.html"
  },
  {
    title: "SICHN Shahdadpur Jobs 2026 – Doctor Posts, Last Date 21 Dec 2026",
    org: "Sindh Institute of Child Health & Neonatology (SICHN), Shahdadpur",
    posts: "Multiple posts",
    service: "Government",
    location: "Shahdadpur, Sindh",
    deadline: "2026-12-21",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sichn-shahdadpur-jobs-2026-doctor-posts.html"
  },
  {
    title: "Pakistan WAPDA Foundation Jobs 2026 – Manager Transformer Reclamation Workshop Sukkur, 1 Post (BPS-19)",
    org: "Pakistan WAPDA Foundation (PWF)",
    posts: 1,
    service: "Government",
    location: "Sukkur, Sindh",
    deadline: "2026-12-21",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/pakistan-wapda-foundation-jobs-2026.html"
  },
  {
    title: "IESCO Jobs 2026 – Chief Supply Chain Management Officer, 1 Post",
    org: "Islamabad Electric Supply Company (IESCO)",
    posts: 1,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-21",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/iesco-jobs-2026-chief-supply-chain.html"
  },
  {
    title: "SECP Jobs 2026 – 4 Posts, Joint Director, Additional Joint Director & Deputy Director",
    org: "Securities and Exchange Commission of Pakistan (SECP), Islamabad",
    posts: 4,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-21",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/secp-jobs-2026-4-posts-joint-director.html"
  },
  {
    title: "Public Sector Entity Sindh Jobs 2026 – 3 Chief Posts via OTS",
    org: "Public Sector Entity, Government of Sindh",
    posts: 3,
    service: "OTS",
    location: "Sindh",
    deadline: "2026-12-21",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/public-sector-entity-sindh-jobs-2026-3.html"
  },
  {
    title: "Rescue 1122 Punjab Jobs 2026 – 32 Security Posts via CTS",
    org: "Emergency Services Department (Rescue 1122), Government of Punjab",
    posts: 32,
    service: "CTS",
    location: "Lahore, Punjab",
    deadline: "2026-12-22",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/rescue-1122-punjab-security-jobs-2026.html"
  },
  {
    title: "District Health Officer Sukkur Jobs 2026 – 16 Categories, BPS-01 to BPS-04",
    org: "Office of the District Health Officer, Sukkur, Health Department, Government of Sindh",
    posts: "16 categories",
    service: "Government",
    location: "Sukkur, Sindh",
    deadline: "2026-12-22",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/district-health-officer-sukkur-jobs.html"
  },
  {
    title: "WASA Lahore PMU Jobs 2026 – 12 Posts, Last Date 22 Dec 2026",
    org: "Water and Sanitation Agency (WASA) Lahore, Project Management Unit",
    posts: 12,
    service: "Government",
    location: "Lahore",
    deadline: "2026-12-22",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/wasa-lahore-pmu-jobs-2026-12-posts-last.html"
  },
  {
    title: "Fazaia Postgraduate Medical Institute Jobs 2026 – FCPS-II Trainees, Last Date 22 Dec 2026",
    org: "Fazaia Postgraduate Medical Institute, PAF Hospital Islamabad",
    posts: "Multiple posts",
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-22",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/fazaia-postgraduate-medical-institute.html"
  },
  {
    title: "District and Sessions Court Panjgur Jobs 2026 – 10 Posts, Last Date 22 Dec 2026",
    org: "District & Sessions Court Panjgur",
    posts: 10,
    service: "Government",
    location: "Panjgur, Balochistan",
    deadline: "2026-12-22",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/district-and-sessions-court-panjgur.html"
  },
  {
    title: "Danish Schools Balochistan Jobs 2026 – 4 Specialist Posts, Last Date 22 Dec 2026",
    org: "School Education Department Balochistan, Danish Schools Project",
    posts: 4,
    service: "Government",
    location: "Quetta, Balochistan",
    deadline: "2026-12-22",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/danish-schools-balochistan-jobs-2026-4.html"
  },
  {
    title: "BASIP Jobs 2026 – 34 Posts, Last Date 22 Dec 2026",
    org: "Bureau of Aircraft Safety Investigation Pakistan (BASIP), Ministry of Defence",
    posts: 34,
    service: "NTAS",
    location: "Rawalpindi",
    deadline: "2026-12-22",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/basip-jobs-2026-34-posts-last-date-22.html"
  },
  {
    title: "Fazaia FCPS-II Training Sargodha Jobs 2026 – Last Date 22 Dec 2026",
    org: "Fazaia Postgraduate Medical Institute, PAF Hospital Mushaf Sargodha",
    posts: "Multiple posts",
    service: "Government",
    location: "Sargodha, Punjab",
    deadline: "2026-12-22",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/fazaia-fcps-ii-training-sargodha-jobs.html"
  },
  {
    title: "Fazaia FCPS-II Training Kamra Jobs 2026 – Last Date 22 Dec 2026",
    org: "Fazaia Postgraduate Medical Institute, PAC Hospital Kamra",
    posts: "Multiple posts",
    service: "Government",
    location: "Kamra, Punjab",
    deadline: "2026-12-22",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/fazaia-fcps-ii-training-kamra-jobs-2026.html"
  },
  {
    title: "Fazaia FCPS-II Training Karachi Jobs 2026 – Last Date 22 Dec 2026",
    org: "Fazaia Postgraduate Medical Institute, PAF Hospital Faisal Karachi",
    posts: "Multiple posts",
    service: "Government",
    location: "Karachi, Sindh",
    deadline: "2026-12-22",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/fazaia-fcps-ii-training-karachi-jobs.html"
  },
  {
    title: "PECTAA Lahore Jobs 2026 – 30 Field Force Posts, Last Date 22 Dec 2026",
    org: "Punjab Education Curriculum, Training & Assessment Authority (PECTAA), Lahore",
    posts: 30,
    service: "Government",
    location: "Punjab",
    deadline: "2026-12-22",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/pectaa-lahore-jobs-2026-30-field-force.html"
  },
  {
    title: "Punjab Wildlife Department Jobs 2026 – 3 Posts, Last Date 22 Dec 2026",
    org: "Punjab Wildlife & Parks Department, Eco-tourism Project",
    posts: 3,
    service: "Government",
    location: "Changa Manga, Punjab",
    deadline: "2026-12-22",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-wildlife-department-jobs-2026-3.html"
  },
  {
    title: "First Women Bank Jobs 2026 – 4 Posts Karachi, Last Date 22 Dec 2026",
    org: "First Women Bank Ltd",
    posts: 4,
    service: "Government",
    location: "Karachi",
    deadline: "2026-12-22",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/first-women-bank-jobs-2026-4-posts.html"
  },
  {
    title: "Quaid-e-Azam Medical College Bahawalpur Jobs 2026 – 10 Teaching Faculty Posts",
    org: "Quaid-e-Azam Medical College & Allied Institutions, Bahawalpur",
    posts: 10,
    service: "Government",
    location: "Bahawalpur, Punjab",
    deadline: "2026-12-23",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/quaid-e-azam-medical-college-bahawalpur.html"
  },
  {
    title: "Punjab Daanish Schools Teaching Jobs 2026 – 104 Posts, Last Date 23 Dec 2026",
    org: "Punjab Daanish Schools and Centres of Excellence Authority",
    posts: 104,
    service: "Government",
    location: "Phoolnagar & Sarai Mughal, Punjab",
    deadline: "2026-12-23",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-daanish-schools-teaching-jobs.html"
  },
  {
    title: "PKLI Filter Clinics Jobs 2026 – 35 Posts, Last Date 23 Dec 2026",
    org: "Pakistan Kidney and Liver Institute and Research Center (PKLI&RC), Lahore",
    posts: 35,
    service: "Government",
    location: "Punjab",
    deadline: "2026-12-23",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/pkli-filter-clinics-jobs-2026-35-posts.html"
  },
  {
    title: "Sindh Education Department Jobs 2026 – 5 Junior Clerk Posts, Last Date 23 Dec 2026",
    org: "Sindh School Education & Literacy Department, Education Works",
    posts: 5,
    service: "Sindh Job Portal",
    location: "Hyderabad / Mirpurkhas, Sindh",
    deadline: "2026-12-23",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sindh-education-department-jobs-2026-5.html"
  },
  {
    title: "Ministry of Commerce Jobs 2026 – Trade & Investment Officer Posts, Last Date 23 Dec 2026",
    org: "Ministry of Commerce, Government of Pakistan",
    posts: "Multiple posts",
    service: "Government",
    location: "Trade missions abroad",
    deadline: "2026-12-23",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/ministry-of-commerce-jobs-2026-trade.html"
  },
  {
    title: "COMSATS Lahore Jobs 2026 – Visiting Faculty, Last Date 23 Dec 2026",
    org: "COMSATS University Islamabad, Lahore Campus",
    posts: "Multiple posts",
    service: "Government",
    location: "Lahore, Punjab",
    deadline: "2026-12-23",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/comsats-lahore-jobs-2026-visiting.html"
  },
  {
    title: "NSICT&R Lahore Jobs 2026 – 125 Posts, Last Date 23 Dec 2026",
    org: "Nawaz Sharif Institute of Cancer Treatment & Research (NSICT&R), Lahore",
    posts: 125,
    service: "Government",
    location: "Lahore, Punjab",
    deadline: "2026-12-23",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/nsict-lahore-jobs-2026-125-posts-last.html"
  },
  {
    title: "University of Sargodha Jobs 2026 – 142 Teaching Posts, Last Date 23 Dec 2026",
    org: "University of Sargodha",
    posts: 142,
    service: "Government",
    location: "Sargodha, Punjab",
    deadline: "2026-12-23",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/university-of-sargodha-jobs-2026-142.html"
  },
  {
    title: "Election Commission of Pakistan AI Jobs 2026 – 5 Posts, Last Date 24 Dec 2026",
    org: "Election Commission of Pakistan (ECP), Islamabad",
    posts: 5,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-24",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/election-commission-of-pakistan-ai-jobs.html"
  },
  {
    title: "Science & IT Department Balochistan Jobs 2026 – 19 Posts, Last Date 24 Dec 2026",
    org: "Science & IT Department Balochistan, Quetta Green Digital Corridor",
    posts: 19,
    service: "Government",
    location: "Quetta, Balochistan",
    deadline: "2026-12-24",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/science-it-department-balochistan-jobs.html"
  },
  {
    title: "Gujranwala Medical College Jobs 2026 – 3 Faculty Posts, Last Date 24 Dec 2026",
    org: "Gujranwala Medical College",
    posts: 3,
    service: "Government",
    location: "Gujranwala, Punjab",
    deadline: "2026-12-24",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/gujranwala-medical-college-jobs-2026-3.html"
  },
  {
    title: "Rawalpindi Medical University Jobs 2026 – 2 Faculty Posts, Last Date 24 Dec 2026",
    org: "Rawalpindi Medical University",
    posts: 2,
    service: "Government",
    location: "Rawalpindi, Punjab",
    deadline: "2026-12-24",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/rawalpindi-medical-university-jobs-2026.html"
  },
  {
    title: "Sports & Youth Affairs Punjab Jobs 2026 – 7 Posts, CM Youth Engagement Programme",
    org: "Directorate General of Sports & Youth Affairs, Punjab",
    posts: 7,
    service: "Government",
    location: "Lahore, Punjab",
    deadline: "2026-12-25",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-sports-cm-youth-engagement.html"
  },
  {
    title: "Pakistan Navy Sailor Jobs 2026 – Batch A-2026, Last Date 25 Dec 2026",
    org: "Pakistan Navy",
    posts: "Multiple posts",
    service: "Government",
    location: "Pakistan",
    deadline: "2026-12-25",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/pakistan-navy-sailor-jobs-2026-batch.html"
  },
  {
    title: "ADOP Islamabad Jobs 2026 – 6 Posts, Last Date 25 Dec 2026",
    org: "Anti-Doping Organization of Pakistan (ADOP), Islamabad",
    posts: 6,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-25",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/adop-islamabad-jobs-2026-6-posts-last.html"
  },
  {
    title: "Supreme Court of Pakistan Jobs 2026 – 4 IT Posts, Last Date 25 Dec 2026",
    org: "Supreme Court of Pakistan, Islamabad",
    posts: 4,
    service: "HEC ETC",
    location: "Islamabad",
    deadline: "2026-12-25",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/supreme-court-of-pakistan-jobs-2026-4.html"
  },
  {
    title: "Finance Division Jobs 2026 – Director Domestic Debt, Last Date 25 Dec 2026",
    org: "Finance Division, Debt Management Office, Islamabad",
    posts: 1,
    service: "National Job Portal",
    location: "Islamabad",
    deadline: "2026-12-25",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/finance-division-jobs-2026-director.html"
  },
  {
    title: "National Bank of Pakistan Jobs 2026 – Officer Posts, Last Date 25 Dec 2026",
    org: "National Bank of Pakistan",
    posts: "Multiple posts",
    service: "Government",
    location: "Pakistan",
    deadline: "2026-12-25",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/national-bank-of-pakistan-jobs-2026_02133861677.html"
  },
  {
    title: "Meezan Bank Karachi Jobs 2026 – Manager Complaints, Last Date 25 Dec 2026",
    org: "Meezan Bank",
    posts: 1,
    service: "Private",
    location: "Karachi",
    deadline: "2026-12-25",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/meezan-bank-karachi-jobs-2026-manager.html"
  },
  {
    title: "COMSATS University Jobs 2026 – 71 Posts, Last Date 26 Dec 2026",
    org: "COMSATS University Islamabad",
    posts: 71,
    service: "Government",
    location: "Multiple campuses",
    deadline: "2026-12-26",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/comsats-university-jobs-2026-71-posts.html"
  },
  {
    title: "SICHN Larkana Jobs 2026 – Doctor & Staff Posts, Last Date 26 Dec 2026",
    org: "Sindh Institute of Child Health & Neonatology (SICHN), Larkana",
    posts: "Multiple posts",
    service: "Government",
    location: "Larkana, Sindh",
    deadline: "2026-12-26",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sichn-larkana-jobs-2026-doctor-staff.html"
  },
  {
    title: "SICHN Shaheed Benazirabad Jobs 2026 – Doctor & Lab Posts, Last Date 26 Dec 2026",
    org: "Sindh Institute of Child Health & Neonatology (SICHN), Shaheed Benazirabad",
    posts: "Multiple posts",
    service: "Government",
    location: "Shaheed Benazirabad, Sindh",
    deadline: "2026-12-26",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sichn-shaheed-benazirabad-jobs-2026.html"
  },
  {
    title: "SICHN Mirpurkhas Jobs 2026 – Doctor Posts, Last Date 26 Dec 2026",
    org: "Sindh Institute of Child Health & Neonatology (SICHN), Mirpurkhas",
    posts: "Multiple posts",
    service: "Government",
    location: "Mirpurkhas, Sindh",
    deadline: "2026-12-26",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sichn-mirpurkhas-jobs-2026-doctor-posts.html"
  },
  {
    title: "SICHN Mirpur Mathelo Jobs 2026 – Doctor & Staff Posts, Last Date 26 Dec 2026",
    org: "Sindh Institute of Child Health & Neonatology (SICHN), Mirpur Mathelo",
    posts: "Multiple posts",
    service: "Government",
    location: "Mirpur Mathelo, Sindh",
    deadline: "2026-12-26",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sichn-mirpur-mathelo-jobs-2026-doctor.html"
  },
  {
    title: "SICHN Qambar Jobs 2026 – Doctor & Staff Posts, Last Date 26 Dec 2026",
    org: "Sindh Institute of Child Health & Neonatology (SICHN), Qambar",
    posts: "Multiple posts",
    service: "Government",
    location: "Qambar, Sindh",
    deadline: "2026-12-26",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sichn-qambar-jobs-2026-doctor-staff.html"
  },
  {
    title: "SICHN Karachi Jobs 2026 – Doctor & Staff Posts, Last Date 26 Dec 2026",
    org: "Sindh Institute of Child Health & Neonatology (SICHN), Government of Sindh",
    posts: "Multiple posts",
    service: "Government",
    location: "Karachi",
    deadline: "2026-12-26",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sichn-karachi-jobs-2026-doctor-staff.html"
  },
  {
    title: "Bank of Punjab Jobs 2026 – 3 Software Posts, Last Date 26 Dec 2026",
    org: "Bank of Punjab",
    posts: 3,
    service: "Government",
    location: "Lahore",
    deadline: "2026-12-26",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/bank-of-punjab-jobs-2026-3-software.html"
  },
  {
    title: "MSF Karachi Jobs 2026 – Mental Health Supervisor, Last Date 26 Dec 2026",
    org: "MSF Belgium",
    posts: 1,
    service: "NGO",
    location: "Karachi",
    deadline: "2026-12-26",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/msf-karachi-jobs-2026-mental-health.html"
  },
  {
    title: "Ministry of Defence Jobs 2026 – Deputy Chief of Protocol, Last Date 27 Dec 2026",
    org: "Ministry of Defence, Rawalpindi",
    posts: 1,
    service: "Government",
    location: "Rawalpindi",
    deadline: "2026-12-27",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/ministry-of-defence-jobs-2026-deputy.html"
  },
  {
    title: "National Forensics Agency Jobs 2026 – 15 Posts, Last Date 27 Dec 2026",
    org: "National Forensics Agency (NFA), Islamabad",
    posts: 15,
    service: "National Job Portal",
    location: "Islamabad",
    deadline: "2026-12-27",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/national-forensics-agency-jobs-2026-15.html"
  },
  {
    title: "IBA Karachi Jobs 2026 – 2 Assistant Manager Posts, Last Date 27 Dec 2026",
    org: "Institute of Business Administration (IBA) Karachi",
    posts: 2,
    service: "Government",
    location: "Karachi",
    deadline: "2026-12-27",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/iba-karachi-jobs-2026-2-assistant.html"
  },
  {
    title: "ZTBL Jobs 2026 – 3 IT Posts, Last Date 27 Dec 2026",
    org: "Zarai Taraqiati Bank Limited (ZTBL)",
    posts: 3,
    service: "Government",
    location: "Pakistan",
    deadline: "2026-12-27",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/ztbl-jobs-2026-3-it-posts-last-date-27.html"
  },
  {
    title: "SPSC Jobs 2026 – 62 Posts, Advertisement No. 09/2026, Last Date 28 Dec 2026",
    org: "Sindh Public Service Commission (SPSC)",
    posts: 62,
    service: "SPSC",
    location: "Sindh",
    deadline: "2026-12-28",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/spsc-jobs-2026-62-posts-advertisement.html"
  },
  {
    title: "Punjab Development Program PMU Jobs 2026 – 9 Posts, Last Date 28 Dec 2026",
    org: "Punjab Development Program PMU",
    posts: 9,
    service: "Government",
    location: "Lahore, Punjab",
    deadline: "2026-12-28",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-development-program-pmu-jobs.html"
  },
  {
    title: "Provincial Health Services Academy (PHSA) Jobs 2026 – 32 Posts via ETEA",
    org: "Provincial Health Services Academy (PHSA), Health Department KP",
    posts: 32,
    service: "ETEA",
    location: "Khyber Pakhtunkhwa",
    deadline: "2026-12-28",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/provincial-health-services-academy-phsa.html"
  },
  {
    title: "STDC Karachi Jobs 2026 – Managing Director, Last Date 28 Dec 2026",
    org: "Sindh Tourism Development Corporation (STDC)",
    posts: 1,
    service: "Government",
    location: "Karachi",
    deadline: "2026-12-28",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/stdc-karachi-jobs-2026-managing.html"
  },
  {
    title: "Ministry of Planning Jobs 2026 – 4 Posts, Last Date 28 Dec 2026",
    org: "Ministry of Planning, Development & Special Initiatives",
    posts: 4,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-28",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/ministry-of-planning-jobs-2026-4-posts.html"
  },
  {
    title: "PTA Jobs 2026 – Senior Assistant, Last Date 28 Dec 2026",
    org: "Pakistan Telecommunication Authority (PTA)",
    posts: 1,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-28",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/pta-jobs-2026-senior-assistant-last.html"
  },
  {
    title: "603 Base Workshop EME Jobs 2026 – 19 Posts, Last Date 28 Dec 2026",
    org: "603 Base Workshop EME, Lahore Cantt",
    posts: 19,
    service: "Government",
    location: "Lahore",
    deadline: "2026-12-28",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/603-base-workshop-eme-jobs-2026-19.html"
  },
  {
    title: "Unique Group Hyderabad Jobs 2026 – 4 Finance Manager Posts, Apply Immediately",
    org: "Unique Group of Industries",
    posts: 4,
    service: "Private",
    location: "Hyderabad, Sindh",
    deadline: "2026-12-28",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/unique-group-hyderabad-jobs-2026-4.html"
  },
  {
    title: "SICHN Sujawal Jobs 2026 – Doctor & Staff Posts, Last Date 29 Dec 2026",
    org: "Sindh Institute of Child Health & Neonatology (SICHN)",
    posts: "Multiple posts",
    service: "Government",
    location: "Sujawal, Sindh",
    deadline: "2026-12-29",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sichn-sujawal-jobs-2026-doctor-staff.html"
  },
  {
    title: "Punjab Health Department Jobs 2026 – Community Health Inspector, Last Date 30 Dec 2026",
    org: "Punjab Health & Population Department, Maryam Nawaz Community Health Services",
    posts: "Multiple posts",
    service: "Government",
    location: "Punjab",
    deadline: "2026-12-30",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-health-department-jobs-2026.html"
  },
  {
    title: "Anti-Corruption Courts KP Jobs 2026 – 4 Posts, Last Date 30 Dec 2026",
    org: "Anti-Corruption Courts KP (Peshawar/Bannu)",
    posts: 4,
    service: "ETEA",
    location: "Peshawar / Bannu, KP",
    deadline: "2026-12-30",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/anti-corruption-courts-kp-jobs-2026-4.html"
  },
  {
    title: "Pakistan Digital Authority Jobs 2026 – Consultant, Last Date 30 Dec 2026",
    org: "Pakistan Digital Authority",
    posts: 1,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-30",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/pakistan-digital-authority-jobs-2026.html"
  },
  {
    title: "Legal Aid Society Jobs 2026 – 7 Community Mobilization Officer Posts, Last Date 30 Dec 2026",
    org: "Legal Aid Society",
    posts: 7,
    service: "NGO",
    location: "Sindh",
    deadline: "2026-12-30",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/legal-aid-society-jobs-2026-7-community.html"
  },
  {
    title: "Punjab Agriculture Department AARI Jobs 2026 – 25 Posts, Last Date 31 Dec 2026",
    org: "Government of Punjab, Agriculture Department (Ayub Agricultural Research Institute, Faisalabad)",
    posts: 25,
    service: "Government",
    location: "Faisalabad",
    deadline: "2026-12-31",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-agriculture-department-aari-jobs.html"
  },
  {
    title: "Senior Civil Judge Charsadda Jobs 2026 – 3 Process Server Posts, Last Date 31 Dec 2026",
    org: "Office of the Senior Civil Judge (Admin), Charsadda",
    posts: 3,
    service: "ETEA",
    location: "Charsadda",
    deadline: "2026-12-31",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/senior-civil-judge-charsadda-jobs-2026.html"
  },
  {
    title: "Suthra Punjab Agency Hafizabad Jobs 2026 – 33 Field Monitoring Officer Posts, Last Date 31 Dec 2026",
    org: "Suthra Punjab Agency, Hafizabad",
    posts: 33,
    service: "Government",
    location: "Hafizabad, Punjab",
    deadline: "2026-12-31",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/suthra-punjab-agency-hafizabad-jobs.html"
  },
  {
    title: "P&D Board Punjab Jobs 2026 – 13 Posts, Last Date 31 Dec 2026",
    org: "DG Monitoring & Evaluation, P&D Board Punjab, Lahore",
    posts: 13,
    service: "Government",
    location: "Lahore, Punjab",
    deadline: "2026-12-31",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/p-board-punjab-jobs-2026-13-posts-last.html"
  },
  {
    title: "Election Commission of Pakistan Jobs 2026 – 16 Posts, Last Date 31 Dec 2026",
    org: "Election Commission of Pakistan (ECP)",
    posts: 16,
    service: "Government",
    location: "Balochistan / Karachi",
    deadline: "2026-12-31",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/election-commission-of-pakistan-jobs.html"
  },
  {
    title: "SPSC Jobs 2026 – 39 Assistant Engineer Posts, Advertisement No. 10/2026, Last Date 31 Dec 2026",
    org: "Sindh Public Service Commission (SPSC)",
    posts: 39,
    service: "SPSC",
    location: "Sindh",
    deadline: "2026-12-31",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/spsc-jobs-2026-39-assistant-engineer.html"
  },
  {
    title: "PHED Sanghar Jobs 2026 – 13 Posts, Last Date 31 Dec 2026",
    org: "Public Health Engineering Division Sanghar, Sindh",
    posts: 13,
    service: "Government",
    location: "Sanghar, Sindh",
    deadline: "2026-12-31",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/phed-sanghar-jobs-2026-13-posts-last.html"
  },
  {
    title: "Ayub College of Dentistry Jobs 2026 – 39 Posts, Last Date 1 Jan 2027",
    org: "MTI Ayub Teaching Hospital / Ayub College of Dentistry",
    posts: 39,
    service: "Government",
    location: "Abbottabad",
    deadline: "2027-01-01",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/ayub-college-of-dentistry-jobs-2026-39.html"
  },
  {
    title: "District and Sessions Judge Kohistan Lower Jobs 2026 – 3 Posts, Last Date 5 Jan 2027",
    org: "District & Sessions Judge Kohistan Lower, Pattan",
    posts: 3,
    service: "ETEA",
    location: "Kohistan Lower, KP",
    deadline: "2027-01-05",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/district-and-sessions-judge-kohistan.html"
  },
  {
    title: "SPSC Consolidated Advertisement No. 09/2026 – 2,285 ASI Investigation Posts, Sindh Police",
    org: "Sindh Public Service Commission (SPSC) – Home Department (Sindh Police)",
    posts: 2285,
    service: "SPSC",
    location: "Sindh",
    deadline: "2027-01-06",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/spsc-asi-investigation-sindh-police.html"
  },
  {
    title: "Frontier Corps Balochistan North Jobs 2026 – Recruit Course 71, Last Date 6 Jan 2027",
    org: "Frontier Corps Balochistan (North)",
    posts: "Multiple posts",
    service: "Government",
    location: "Karachi recruitment",
    deadline: "2027-01-06",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/frontier-corps-balochistan-north-jobs.html"
  },
  {
    title: "District and Sessions Judge Tank Jobs 2026 – 7 Posts, Last Date 8 Jan 2027",
    org: "District & Sessions Judge Tank",
    posts: 7,
    service: "ETEA",
    location: "Tank, KP",
    deadline: "2027-01-08",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/district-sessions-judge-tank-jobs-2026.html"
  },
  {
    title: "Sindh PHED Jobs 2026 – 17 Research Assistant Posts, Last Date 11 Jan 2027",
    org: "Public Health Engineering & Rural Development Department, Sindh",
    posts: 17,
    service: "STS",
    location: "Sindh",
    deadline: "2027-01-11",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sindh-phed-jobs-2026-17-research.html"
  },
  {
    title: "BPSC Jobs 2026 – 102 Posts, Advertisement No. 10/2026, Last Date 12 Jan 2027",
    org: "Balochistan Public Service Commission (BPSC)",
    posts: 102,
    service: "BPSC",
    location: "Balochistan",
    deadline: "2027-01-12",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/bpsc-jobs-2026-102-posts-advertisement.html"
  },
  {
    title: "Pakistan Army Female Doctor Captain Jobs 2026 – Last Date 13 Jan 2027",
    org: "Pakistan Army, Army Medical Corps",
    posts: "Multiple posts",
    service: "Government",
    location: "Pakistan",
    deadline: "2027-01-13",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/pakistan-army-female-doctor-captain.html"
  },
  {
    title: "Sumitomo Corporation Karachi Jobs 2026 – Business Executive, Last Date 15 Jan 2027",
    org: "Sumitomo Corporation",
    posts: 1,
    service: "Private",
    location: "Karachi",
    deadline: "2027-01-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sumitomo-corporation-karachi-jobs-2026.html"
  },
  {
    title: "SGS Pakistan Karachi Jobs 2026 – Inspection Engineer, Last Date 15 Jan 2027",
    org: "SGS Pakistan",
    posts: 1,
    service: "Private",
    location: "Karachi",
    deadline: "2027-01-15",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sgs-pakistan-karachi-jobs-2026.html"
  },
  {
    title: "District and Sessions Court Kharan Jobs 2026 – 11 Posts, Last Date 16 Jan 2027",
    org: "Office of the District and Sessions Judge, Kharan, Balochistan",
    posts: 11,
    service: "Government",
    location: "Kharan",
    deadline: "2027-01-16",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/district-and-sessions-court-kharan-jobs.html"
  },
  {
    title: "Pakistan Army Technical Cadet Course 2026 – Registration Last Date 31 Jan 2027",
    org: "Pakistan Army",
    posts: "Multiple posts",
    service: "Government",
    location: "Pakistan",
    deadline: "2027-01-31",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/pakistan-army-technical-cadet-course.html"
  },
];

const jobsEl = document.querySelector(".jobs");
const emptyEl = document.getElementById("empty");
const searchEl = document.getElementById("search");
let activeFilter = "All";

function fmtDate(iso) {
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function daysLeft(iso) {
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const end = new Date(iso + "T00:00:00");
  return Math.round((end - now) / 86400000);
}

function render() {
  const q = searchEl.value.trim().toLowerCase();
  const list = JOBS.filter(j => {
    if (activeFilter !== "All" && j.service !== activeFilter) return false;
    if (!q) return true;
    return (j.title + " " + j.org + " " + j.location + " " + j.service).toLowerCase().includes(q);
  });
  emptyEl.hidden = list.length > 0;
  jobsEl.innerHTML = list.map(j => {
    const left = daysLeft(j.deadline);
    const badge = isNaN(left)
      ? `<span class="badge soon">Register now</span>`
      : left < 0
      ? `<span class="badge closed">Closed</span>`
      : left <= 3
        ? `<span class="badge soon">${left === 0 ? "Last day today!" : left + (left === 1 ? " day left" : " days left")}</span>`
        : `<span class="badge">${left} days left</span>`;
    return `<article class="card">
      <h2><a href="${j.url}" target="_blank" rel="noopener">${j.title}</a></h2>
      <p><strong>${j.org}</strong> – ${j.location}</p>
      <div class="meta">
        <span class="badge">${j.service}</span>
        <span class="badge">${j.posts} Posts</span>
        <span class="badge deadline">Last Date: ${fmtDate(j.deadline)}</span>
        ${badge}
      </div>
      <a class="apply" href="${j.url}" target="_blank" rel="noopener">View Details &amp; Apply →</a>
    </article>`;
  }).join("");
}

document.getElementById("filters").addEventListener("click", e => {
  const btn = e.target.closest("button[data-filter]");
  if (!btn) return;
  document.querySelectorAll("#filters button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = btn.dataset.filter;
  render();
});
searchEl.addEventListener("input", render);
render();
