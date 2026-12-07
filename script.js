// Pakistan Jobs Alert – job data.
// Source: the live Blogger blog https://pakistanjobsalert7.blogspot.com/
// Verified 2026-12-06. Only published, in-date jobs are listed here.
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
    title: "PPSC Advertisement No. 13/2026 – 225 Posts in CTD Punjab Police & Other Departments",
    org: "Punjab Public Service Commission (PPSC)",
    posts: 225,
    service: "PPSC",
    location: "Punjab",
    deadline: "2026-12-07",
    url: "https://pakistanjobsalert7.blogspot.com/2026/11/ppsc-advertisement-no-132026-225-posts.html"
  },
  {
    title: "Karachi Port Trust Jobs 2026 – 36 Posts, Balochistan Quota",
    org: "Karachi Port Trust (KPT)",
    posts: 36,
    service: "Government",
    location: "Karachi, Sindh",
    deadline: "2026-12-07",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/karachi-port-trust-jobs-2026-36-posts.html"
  },
  {
    title: "Karachi Shipyard & Engineering Works Jobs 2026 – Manager (Ship Electric), 1 Post",
    org: "Karachi Shipyard & Engineering Works Limited (KSEW)",
    posts: 1,
    service: "Government",
    location: "Karachi, Sindh",
    deadline: "2026-12-07",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/karachi-shipyard-jobs-2026-manager-ship.html"
  },
  {
    title: "Revenue Department Makran Division Jobs 2026 – 45 Posts via AI Recruitment Portal",
    org: "Revenue Department, Makran Division, Government of Balochistan",
    posts: 45,
    service: "Government",
    location: "Makran Division, Balochistan",
    deadline: "2026-12-07",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/revenue-department-makran-division-jobs.html"
  },
  {
    title: "Sui Southern Gas Company Jobs 2026 – 5 Engineer & Finance Posts",
    org: "Sui Southern Gas Company Limited (SSGC)",
    posts: 5,
    service: "Government",
    location: "Karachi, Sindh",
    deadline: "2026-12-07",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sui-southern-gas-company-jobs-2026-5.html"
  },
  {
    title: "PAEC Foundation Chashma Jobs 2026 – 10 Posts (Notice 6/2026)",
    org: "PAEC Foundation",
    posts: 10,
    service: "Government",
    location: "Chashma, Mianwali",
    deadline: "2026-12-07",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/paec-foundation-chashma-jobs-2026-10.html"
  },
  {
    title: "Ministry of Science & Technology Jobs 2026 – 29 PM&E Cell Posts",
    org: "Ministry of Science & Technology (MoST), Government of Pakistan",
    posts: 29,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-07",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/ministry-of-science-technology-jobs.html"
  },
  {
    title: "Cantonment Board Peshawar Jobs 2026 – 9 Teacher Posts, Last Date 7 Dec 2026",
    org: "Cantonment Board Peshawar — Cantt Public Girls High School",
    posts: 9,
    service: "Government",
    location: "Peshawar",
    deadline: "2026-12-07",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/cantonment-board-peshawar-jobs-2026-9.html"
  },
  {
    title: "Sindh Forensic DNA Lab Jobs 2026 – 4 Posts, Last Date 7 Dec 2026",
    org: "Sindh Forensic DNA and Serology Laboratory, University of Karachi",
    posts: 4,
    service: "Government",
    location: "Karachi",
    deadline: "2026-12-07",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sindh-forensic-dna-lab-jobs-2026-4.html"
  },
  {
    title: "Punjab Skills Development Fund Jobs 2026 – 3 Posts, Last Date 8 Dec 2026",
    org: "Punjab Skills Development Fund (PSDF), Lahore",
    posts: 3,
    service: "Government",
    location: "Lahore",
    deadline: "2026-12-08",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-skills-development-fund-jobs_01165321602.html"
  },
  {
    title: "Public Sector Organization Peshawar Jobs 2026 – 9 Posts, Last Date 8 Dec 2026",
    org: "Public Sector Organization, Government of Khyber Pakhtunkhwa (PO Box 596, GPO Peshawar)",
    posts: 9,
    service: "Government",
    location: "Peshawar",
    deadline: "2026-12-08",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/public-sector-organization-peshawar.html"
  },
  {
    title: "Health & Population Department Punjab Jobs 2026 – 150 HSIU Posts via NTS",
    org: "Health & Population Department, Government of Punjab (HSIU)",
    posts: 150,
    service: "NTS",
    location: "Punjab",
    deadline: "2026-12-09",
    url: "https://pakistanjobsalert7.blogspot.com/2026/11/health-population-department-punjab.html"
  },
  {
    title: "NADRA Technologies Limited Jobs 2026 – 3 Internal Audit Posts",
    org: "NADRA Technologies Limited (NTL)",
    posts: 3,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-09",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/nadra-technologies-limited-jobs-2026-3.html"
  },
  {
    title: "Health Department Dera Bugti Jobs 2026 – 4 Vaccinator Posts, Last Date 9 Dec 2026",
    org: "Health Department Balochistan, District Health Office South Dera Bugti",
    posts: 4,
    service: "Government",
    location: "Dera Bugti",
    deadline: "2026-12-09",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/health-department-dera-bugti-jobs-2026.html"
  },
  {
    title: "Public Sector Organization Peshawar Jobs 2026 – 6 Posts, Last Date 9 Dec 2026",
    org: "Public Sector Organization, Khyber Pakhtunkhwa (PO Box 111, GPO Peshawar)",
    posts: 6,
    service: "Government",
    location: "Peshawar",
    deadline: "2026-12-09",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/public-sector-organization-peshawar_01197124582.html"
  },
  {
    title: "Supreme Court of Pakistan Jobs 2026 – 32 Posts via HEC ETC",
    org: "Supreme Court of Pakistan",
    posts: 32,
    service: "Government",
    location: "Pakistan",
    deadline: "2026-12-10",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/supreme-court-of-pakistan-jobs-2026-32.html"
  },
  {
    title: "District Health Officer Chaman Jobs 2026 – 11 Seats, Walk-in 10 Dec",
    org: "District Health Officer Chaman, Health Department, Government of Balochistan",
    posts: "11 seats",
    service: "Government",
    location: "Chaman, Balochistan",
    deadline: "2026-12-10",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/dho-chaman-balochistan-jobs-2026-11.html"
  },
  {
    title: "TESCO Jobs 2026 – 12 Posts via ETEA, BPS-17",
    org: "Tribal Areas Electricity Supply Company (TESCO), WAPDA",
    posts: 12,
    service: "ETEA",
    location: "Peshawar, Khyber Pakhtunkhwa",
    deadline: "2026-12-10",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/tesco-peshawar-jobs-2026-12-posts-via.html"
  },
  {
    title: "Khyber College of Dentistry Jobs 2026 – 21 Positions via ETEA",
    org: "Khyber College of Dentistry, Peshawar",
    posts: "21 positions",
    service: "ETEA",
    location: "Peshawar, Khyber Pakhtunkhwa",
    deadline: "2026-12-10",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/khyber-college-of-dentistry-jobs-2026.html"
  },
  {
    title: "District Judiciary Khyber Jobs 2026 – 14 Posts",
    org: "District Judiciary Khyber",
    posts: 14,
    service: "ETEA",
    location: "Khyber, Khyber Pakhtunkhwa",
    deadline: "2026-12-10",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/district-judiciary-khyber-jobs-2026-14.html"
  },
  {
    title: "Peshawar Institute of Cardiology Jobs 2026 – 18 Positions via ETEA",
    org: "Peshawar Institute of Cardiology – MTI (PIC-MTI)",
    posts: "18 positions",
    service: "ETEA",
    location: "Peshawar, Khyber Pakhtunkhwa",
    deadline: "2026-12-10",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/peshawar-institute-of-cardiology-jobs.html"
  },
  {
    title: "Directorate General of Fisheries KP Jobs 2026 – 36 Posts, Minority Quota",
    org: "Directorate General of Fisheries, Khyber Pakhtunkhwa",
    posts: 36,
    service: "ETEA",
    location: "Peshawar, Khyber Pakhtunkhwa",
    deadline: "2026-12-10",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/directorate-general-of-fisheries-kp.html"
  },
  {
    title: "Punjab Daanish Schools Jobs 2026 – 3 Physics Teacher Posts, Sialkot & Hafizabad",
    org: "Punjab Daanish Schools & Centres of Excellence Authority, Government of Punjab",
    posts: 3,
    service: "Government",
    location: "Sialkot & Hafizabad, Punjab",
    deadline: "2026-12-10",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-daanish-schools-jobs-2026-3.html"
  },
  {
    title: "Government Girls Inter College Tasp Panjgur Jobs 2026 – 4 Posts, Last Date 10 Dec 2026",
    org: "Government Girls Inter College Tasp, Panjgur",
    posts: 4,
    service: "Government",
    location: "Panjgur",
    deadline: "2026-12-10",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/government-girls-inter-college-tasp.html"
  },
  {
    title: "Government Girls Inter College Essai Panjgur Jobs 2026 – 3 Posts, Last Date 10 Dec 2026",
    org: "Government Girls Inter College Essai, Panjgur",
    posts: 3,
    service: "Government",
    location: "Panjgur",
    deadline: "2026-12-10",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/government-girls-inter-college-essai.html"
  },
  {
    title: "Lahore Museum Jobs 2026 – 8 Posts, Last Date 10 Dec 2026",
    org: "Lahore Museum, Lahore",
    posts: 8,
    service: "Government",
    location: "Lahore",
    deadline: "2026-12-10",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/lahore-museum-jobs-2026-8-posts-last.html"
  },
  {
    title: "Deputy Commissioner Mardan Jobs 2026 – 21 Posts via ETEA, Last Date 10 Dec 2026",
    org: "Office of the Deputy Commissioner, Mardan",
    posts: 21,
    service: "ETEA",
    location: "Mardan",
    deadline: "2026-12-10",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/deputy-commissioner-mardan-jobs-2026-21.html"
  },
  {
    title: "UET Mardan Jobs 2026 – 1 Lecturer Post, Last Date 10 Dec 2026",
    org: "University of Engineering and Technology Mardan",
    posts: 1,
    service: "ETEA",
    location: "Mardan",
    deadline: "2026-12-10",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/uet-mardan-jobs-2026-1-lecturer-post.html"
  },
  {
    title: "Pakistan Army Sipahi Jobs 2026 – 8 Trades, Last Date 10 Dec 2026",
    org: "Pakistan Army",
    posts: "Multiple posts",
    service: "Government",
    location: "Pakistan",
    deadline: "2026-12-10",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/pakistan-army-sipahi-jobs-2026-8-trades.html"
  },
  {
    title: "Shah Abdul Latif University Khairpur Jobs 2026 – 6 Admin Posts, Last Date 10 Dec 2026",
    org: "Shah Abdul Latif University, Khairpur",
    posts: 6,
    service: "Government",
    location: "Khairpur",
    deadline: "2026-12-10",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/shah-abdul-latif-university-khairpur.html"
  },
  {
    title: "Pakistan Airports Authority Jobs 2026 – 2 Assistant Director SQMS Posts",
    org: "Pakistan Airports Authority (PAA)",
    posts: 2,
    service: "Government",
    location: "Pakistan",
    deadline: "2026-12-11",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/pakistan-airports-authority-assistant.html"
  },
  {
    title: "The Urban Unit Lahore Jobs 2026 – 2 Posts",
    org: "The Urban Unit, Planning & Development Board, Government of Punjab",
    posts: 2,
    service: "Government",
    location: "Lahore, Punjab",
    deadline: "2026-12-11",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/the-urban-unit-punjab-jobs-2026-2-posts.html"
  },
  {
    title: "Punjab Daanish School Mailsi Jobs 2026 – 5 Teaching Posts",
    org: "Punjab Daanish Schools & Centres of Excellence Authority, Government of Punjab",
    posts: 5,
    service: "Government",
    location: "Mailsi, District Vehari, Punjab",
    deadline: "2026-12-11",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-daanish-school-mailsi-jobs-2026.html"
  },
  {
    title: "National Bank of Pakistan Jobs 2026 – 4 Posts, Last Date 11 Dec 2026",
    org: "National Bank of Pakistan",
    posts: 4,
    service: "Government",
    location: "Pakistan",
    deadline: "2026-12-11",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/national-bank-of-pakistan-jobs-2026-4.html"
  },
  {
    title: "Punjab Daanish Schools Head Office Jobs 2026 – 3 Posts, Last Date 11 Dec 2026",
    org: "Punjab Daanish Schools and Centres of Excellence Authority, Lahore",
    posts: 3,
    service: "Government",
    location: "Lahore",
    deadline: "2026-12-11",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-daanish-schools-head-office-jobs.html"
  },
  {
    title: "Rawalpindi Institute of Cardiology Jobs 2026 – 7 Posts at Nawaz Sharif Cardiology Centre Samli via NTS",
    org: "Rawalpindi Institute of Cardiology / NSCC Samli, Murree",
    posts: 7,
    service: "NTS",
    location: "Murree, Punjab",
    deadline: "2026-12-12",
    url: "https://pakistanjobsalert7.blogspot.com/2026/11/rawalpindi-institute-of-cardiology-jobs.html"
  },
  {
    title: "Election Commission of Pakistan Punjab Jobs 2026 – 57 Posts",
    org: "Office of the Provincial Election Commissioner, Punjab (ECP)",
    posts: 57,
    service: "Government",
    location: "Punjab",
    deadline: "2026-12-12",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/election-commission-punjab-jobs-2026-57.html"
  },
  {
    title: "BPSC Advertisement No. 05/2026 – 150 Posts",
    org: "Balochistan Public Service Commission (BPSC)",
    posts: 150,
    service: "BPSC",
    location: "Quetta, Balochistan",
    deadline: "2026-12-12",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/bpsc-advertisement-052026-150-posts.html"
  },
  {
    title: "PIMS Islamabad Jobs 2026 – 183 Posts, 45 Categories",
    org: "Pakistan Institute of Medical Sciences (PIMS), Islamabad",
    posts: 183,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-13",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/pims-islamabad-jobs-2026-183-posts-45.html"
  },
  {
    title: "Ministry of Energy Petroleum Division Jobs 2026 – 2 Posts",
    org: "Ministry of Energy, Petroleum Division",
    posts: 2,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-13",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/petroleum-division-jobs-2026-2-posts.html"
  },
  {
    title: "CPPA-G Jobs 2026 – Deputy Manager & Assistant Manager IT Posts via OTS",
    org: "Central Power Purchasing Agency (Guarantee) Limited (CPPA-G)",
    posts: 2,
    service: "OTS",
    location: "Islamabad",
    deadline: "2026-12-14",
    url: "https://pakistanjobsalert7.blogspot.com/2026/11/cppa-g-jobs-2026-deputy-manager.html"
  },
  {
    title: "MOIB NIMAR Jobs 2026 – 4 IT & Technical Posts via NTS",
    org: "Ministry of Information & Broadcasting – Digital Communication Department (Project NIMAR)",
    posts: 4,
    service: "NTS",
    location: "Islamabad",
    deadline: "2026-12-14",
    url: "https://pakistanjobsalert7.blogspot.com/2026/11/moib-nimar-jobs-2026-4-it-technical.html"
  },
  {
    title: "SPSC Consolidated Advertisement No. 07/2026 – 67 Posts, BS-16 to BS-19",
    org: "Sindh Public Service Commission (SPSC)",
    posts: 67,
    service: "SPSC",
    location: "Sindh",
    deadline: "2026-12-14",
    url: "https://pakistanjobsalert7.blogspot.com/2026/11/spsc-consolidated-advertisement-no.html"
  },
  {
    title: "FPSC Jobs 2026 – Consolidated Advertisement No. 4A/2026 & 4B/2026, 230 Posts",
    org: "Federal Public Service Commission (FPSC)",
    posts: 230,
    service: "FPSC",
    location: "Pakistan",
    deadline: "2026-12-14",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/fpsc-jobs-2026-consolidated.html"
  },
  {
    title: "Punjab Safe Cities Authority (PSCA) Jobs 2026 – 68 Posts, 77 Seats",
    org: "Punjab Safe Cities Authority (PSCA)",
    posts: "68 posts, 77 seats",
    service: "Government",
    location: "Lahore, Punjab",
    deadline: "2026-12-14",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/punjab-safe-cities-authority-psca-jobs.html"
  },
  {
    title: "Sindh IT Company Jobs 2026 – Chief Operating Officer, 1 Post",
    org: "Sindh IT Company (Private) Limited, Government of Sindh",
    posts: 1,
    service: "Government",
    location: "Karachi, Sindh",
    deadline: "2026-12-14",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sindh-it-company-coo-job-2026-last-date.html"
  },
  {
    title: "SNGPL Jobs 2026 – Managing Director / CEO, 1 Post",
    org: "Sui Northern Gas Pipelines Limited (SNGPL)",
    posts: 1,
    service: "Government",
    location: "Lahore, Punjab",
    deadline: "2026-12-14",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/sngpl-managing-director-ceo-job-2026.html"
  },
  {
    title: "Election Commission of Pakistan KP Jobs 2026 – 53 Posts",
    org: "Office of the Provincial Election Commissioner, Khyber Pakhtunkhwa (ECP)",
    posts: 53,
    service: "Government",
    location: "Khyber Pakhtunkhwa",
    deadline: "2026-12-14",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/election-commission-of-pakistan-kp-jobs.html"
  },
  {
    title: "National Defence University Jobs 2026 – 11 Posts, Last Date 14 Dec 2026",
    org: "National Defence University, Islamabad",
    posts: 11,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-14",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/national-defence-university-jobs-2026.html"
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
    title: "Election Commission of Pakistan Sindh Jobs 2026 – 51 Posts",
    org: "Office of the Provincial Election Commissioner, Sindh (ECP)",
    posts: 51,
    service: "Government",
    location: "Sindh",
    deadline: "2026-12-18",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/election-commission-sindh-jobs-2026-51.html"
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
    title: "Election Commission of Pakistan AI Jobs 2026 – 5 Posts, Last Date 24 Dec 2026",
    org: "Election Commission of Pakistan (ECP), Islamabad",
    posts: 5,
    service: "Government",
    location: "Islamabad",
    deadline: "2026-12-24",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/election-commission-of-pakistan-ai-jobs.html"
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
    title: "SPSC Consolidated Advertisement No. 09/2026 – 2,285 ASI Investigation Posts, Sindh Police",
    org: "Sindh Public Service Commission (SPSC) – Home Department (Sindh Police)",
    posts: 2285,
    service: "SPSC",
    location: "Sindh",
    deadline: "2027-01-06",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/spsc-asi-investigation-sindh-police.html"
  },
  {
    title: "District and Sessions Court Kharan Jobs 2026 – 11 Posts, Last Date 16 Jan 2027",
    org: "Office of the District and Sessions Judge, Kharan, Balochistan",
    posts: 11,
    service: "Government",
    location: "Kharan",
    deadline: "2027-01-16",
    url: "https://pakistanjobsalert7.blogspot.com/2026/12/district-and-sessions-court-kharan-jobs.html"
  }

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
