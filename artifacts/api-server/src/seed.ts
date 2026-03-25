import { db } from "@workspace/db";
import { projectsTable, partnersTable, articlesTable, clientProjectsTable } from "@workspace/db/schema";
import { count } from "drizzle-orm";
import { logger } from "./lib/logger";

export async function seedDatabase() {
  try {
    const [projectCount] = await db.select({ value: count() }).from(projectsTable);
    const [partnerCount] = await db.select({ value: count() }).from(partnersTable);
    const [articleCount] = await db.select({ value: count() }).from(articlesTable);
    const [clientProjectCount] = await db.select({ value: count() }).from(clientProjectsTable);

    if (projectCount.value === 0) {
      logger.info("Seeding projects...");
      await db.insert(projectsTable).values([
        {
          title: "Deep Water Drilling Campaign - Gulf of Guinea",
          slug: "deep-water-drilling-gulf-guinea",
          category: "Drilling & Well Services",
          description: `CAGL Global successfully executed a comprehensive deep water drilling campaign in the Gulf of Guinea, deploying state-of-the-art drilling equipment and experienced crews to deliver multiple wells ahead of schedule.\n\nThe project involved drilling 8 wells across 3 different blocks, with depths ranging from 3,000 to 5,500 meters. Our team utilized advanced drilling optimization techniques, real-time monitoring systems, and predictive analytics to minimize non-productive time and maximize operational efficiency.\n\nKey achievements included a 15% reduction in drilling time compared to industry benchmarks, zero lost-time incidents across the entire campaign, and the successful integration of new rotary steerable system technology.`,
          featured: true,
          sortOrder: 1,
        },
        {
          title: "Well Completion Program - Niger Delta",
          slug: "well-completion-niger-delta",
          category: "Completion & Production",
          description: `A multi-well completion project in the Niger Delta region, where CAGL Global provided comprehensive completion services including sand control, perforation, and production enhancement.\n\nThe scope covered 12 wells across multiple fields, incorporating gravel pack completions, intelligent well systems, and subsea completions. Our engineering team designed custom completion strings optimized for each well unique reservoir characteristics.\n\nThe project delivered a 20% improvement in production rates compared to offset wells, with all completions performed safely and within the planned timeline.`,
          featured: true,
          sortOrder: 2,
        },
        {
          title: "Gas Monetization Plant - Southern Nigeria",
          slug: "gas-monetization-southern-nigeria",
          category: "Gas Solutions",
          description: `CAGL Global played a key role in the development of a gas monetization facility in Southern Nigeria, providing technical solutions for gas processing, compression, and flare reduction.\n\nThe project involved the design and installation of gas compression units capable of processing 50 MMSCFD, integrated with existing production infrastructure. Our gas solutions team implemented innovative flare reduction technologies that significantly decreased environmental impact.\n\nThis landmark project contributed to a 60% reduction in gas flaring at the facility and established a model for sustainable gas monetization across the region.`,
          featured: true,
          sortOrder: 3,
        },
        {
          title: "Marine Logistics Base - Port Harcourt",
          slug: "marine-logistics-port-harcourt",
          category: "Logistics & Infrastructure",
          description: `CAGL Global established and managed a comprehensive marine logistics base in Port Harcourt, supporting offshore operations across the Niger Delta.\n\nThe facility provides end-to-end logistics support including vessel management, material handling, warehousing, and transportation services. Our logistics team coordinates the movement of equipment, personnel, and supplies to multiple offshore installations.\n\nThe base serves as a critical hub for our clients operations, ensuring timely delivery of materials and equipment while maintaining the highest safety and environmental standards.`,
          featured: false,
          sortOrder: 4,
        },
        {
          title: "Technical Procurement & Project Management - West Africa",
          slug: "technical-procurement-west-africa",
          category: "Technical & Management",
          description: `CAGL Global provided specialized technical procurement and project management services for multiple clients across West Africa, delivering complex equipment and engineering solutions.\n\nOur technical team managed the procurement of drilling equipment, completion tools, and specialized chemicals from international suppliers, ensuring quality compliance and timely delivery. The project management scope included detailed engineering designs, cost estimation, and project scheduling.\n\nOver the course of the engagement, we successfully managed procurement worth over $50 million, achieving a 98% on-time delivery rate while maintaining strict quality standards.`,
          featured: false,
          sortOrder: 5,
        },
      ]);
      logger.info("Projects seeded successfully");
    }

    const partnersNeedUpdate = partnerCount.value === 0 || !(await db.select().from(partnersTable)).some(p => p.logo);
    if (partnersNeedUpdate) {
      logger.info("Seeding/updating partners with logos...");
      await db.delete(partnersTable);
      const partnerLogos = [
        { name: "Partner 1", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0d6f10177912378bd1.png" },
        { name: "Partner 2", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0d6f10177ede378bcc.jpg" },
        { name: "Partner 3", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0d3b3a5837f20cfd49.jpg" },
        { name: "Partner 4", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0daae40745edace206.jpg" },
        { name: "Partner 5", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0d3b3a585d810cfd4a.jpg" },
        { name: "Partner 6", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0daae407ea9face20c.jpg" },
        { name: "Partner 7", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0dfa8b21bb355c6c33.jpg" },
        { name: "Partner 8", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0dfa8b2158b35c6c34.jpg" },
        { name: "Partner 9", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0deb06d826d4e70979.png" },
        { name: "Partner 10", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0dfa8b210bb75c6c32.jpg" },
        { name: "Partner 11", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0dfa8b2130145c6c31.png" },
        { name: "Partner 12", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0d3b3a5896e60cfd4b.png" },
        { name: "Partner 13", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0d427f6e4f30544743.png" },
        { name: "Partner 14", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0d427f6eba60544744.jpg" },
        { name: "Partner 15", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0daae407008cace20b.jpg" },
        { name: "Partner 16", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0dfa8b21ec895c6c35.png" },
        { name: "Partner 17", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0d427f6e20a8544742.jpg" },
        { name: "Partner 18", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0d3e56b93a00998360.jpg" },
        { name: "Partner 19", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0dc1e996c696a6080b.jpg" },
        { name: "Partner 20", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0d3b3a5800ab0cfd48.jpg" },
        { name: "Partner 21", logo: "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c19f0daae40772fcace20d.jpg" },
      ];
      await db.insert(partnersTable).values(
        partnerLogos.map((p, i) => ({ name: p.name, logo: p.logo, sortOrder: i }))
      );
      logger.info("Partners seeded successfully");
    }

    if (articleCount.value === 0) {
      logger.info("Seeding articles...");
      await db.insert(articlesTable).values([
        {
          title: "CAGL Global Expands Trading Operations to Southeast Asia Hub",
          slug: "cagl-global-expands-trading-operations-to-southeast-asia-hub",
          date: "March 15, 2026",
          type: "Press Release",
          summary: "CAGL Global Company Limited announced the expansion of its crude oil trading operations into Southeast Asia, establishing a new regional hub to serve growing demand in the Asia-Pacific market.",
          content: `<p>CAGL Global Company Limited announced the expansion of its crude oil trading operations into Southeast Asia, establishing a new regional hub to serve growing demand in the Asia-Pacific market.</p><p>The new trading desk, based in Singapore, will focus on connecting West African crude oil supply with refineries across Southeast Asia, leveraging CAGL Global's established relationships with major national oil companies and international trading partners.</p><p>"This expansion represents a significant milestone in our growth strategy," said Collins Oguike, Managing Director of CAGL Global. "Southeast Asia's rapidly growing energy demand presents tremendous opportunities for our trading and services business."</p><p>The Singapore hub will initially employ 25 professionals and is expected to handle trading volumes of up to 200,000 barrels per day within its first year of operations.</p>`,
          sortOrder: 1,
        },
        {
          title: "Q4 2025 Trading Report Shows Record Volume Growth Across Assets",
          slug: "q4-2025-trading-report-record-volume-growth",
          date: "January 22, 2026",
          type: "Financial",
          summary: "CAGL Global reports record trading volumes in Q4 2025, with significant growth across all asset classes including crude oil, refined products, and gas.",
          content: `<p>CAGL Global reports record trading volumes in Q4 2025, with significant growth across all asset classes including crude oil, refined products, and gas.</p><p>The company's trading desk processed over 15 million barrels during the quarter, representing a 40% increase year-over-year. Revenue from trading activities reached new highs, driven by strategic positioning in key African crude oil markets.</p><p>Key highlights from the quarterly report include expansion into three new crude oil grades, successful launch of refined products trading division, and a 25% increase in gas trading volumes.</p>`,
          sortOrder: 2,
        },
        {
          title: "CAGL Global Signs Historic MOU with Leading African NOC",
          slug: "cagl-global-signs-historic-mou-african-noc",
          date: "December 05, 2025",
          type: "Partnership",
          summary: "CAGL Global signs a landmark Memorandum of Understanding with one of Africa's largest national oil companies, securing long-term crude oil supply agreements.",
          content: `<p>CAGL Global signs a landmark Memorandum of Understanding with one of Africa's largest national oil companies, securing long-term crude oil supply agreements.</p><p>The MOU establishes a framework for crude oil offtake agreements spanning five years, with potential volumes of up to 500,000 barrels per month. The partnership also includes provisions for technical cooperation in upstream operations and joint development of refining capacity.</p><p>This agreement represents one of the largest such deals in CAGL Global's history and significantly strengthens the company's position as a leading crude oil trading company in Africa.</p>`,
          sortOrder: 3,
        },
        {
          title: "Sustainability Targets Met Two Years Ahead of Schedule",
          slug: "sustainability-targets-met-ahead-of-schedule",
          date: "November 10, 2025",
          type: "ESG",
          summary: "CAGL Global announces achievement of its 2027 sustainability targets in 2025, including carbon intensity reductions and community investment milestones.",
          content: `<p>CAGL Global announces achievement of its 2027 sustainability targets in 2025, including carbon intensity reductions and community investment milestones.</p><p>The company has achieved a 30% reduction in carbon intensity across its operations, exceeding its original 2027 target of 25%. Additionally, community investment programs have reached over 50,000 beneficiaries across Nigeria and Ghana.</p><p>New 2030 targets have been established, including a commitment to achieve net-zero Scope 1 and 2 emissions by 2040 and to invest $10 million in renewable energy projects across West Africa.</p>`,
          sortOrder: 4,
        },
        {
          title: "CAGL Global Launches Advanced Digital Trading Platform",
          slug: "cagl-global-launches-digital-trading-platform",
          date: "October 01, 2025",
          type: "Technology",
          summary: "CAGL Global unveils its proprietary digital trading platform, integrating AI-powered analytics for real-time market insights and automated trade execution.",
          content: `<p>CAGL Global unveils its proprietary digital trading platform, integrating AI-powered analytics for real-time market insights and automated trade execution.</p><p>The platform, developed over 18 months with a team of data scientists and trading experts, provides real-time pricing analytics across multiple crude oil benchmarks, automated risk management and compliance monitoring, and predictive market modeling using machine learning algorithms.</p><p>"Our digital platform represents a quantum leap in how we approach commodity trading," said the Head of Technology. "It gives our traders unprecedented visibility into market dynamics and enables faster, more informed decision-making."</p>`,
          sortOrder: 5,
        },
      ]);
      logger.info("Articles seeded successfully");
    }

    if (clientProjectCount.value === 0) {
      logger.info("Seeding client projects...");
      const clientProjectsData = [
        { client: "NPDC/OML 34 AMT", title: "Provision of Downhole Tools and Equipment Rentals", date: "May 2018", status: "Completed", category: "Drilling & Well Services" },
        { client: "NPDC/OML 34 AMT", title: "Provision of Downhole Tools and Equipment Rentals (Phase 2)", date: "May 2018", status: "Completed", category: "Drilling & Well Services" },
        { client: "NPDC/OML 34 AMT", title: "Provision of Wellbore Cleanup tools", date: "Sept – Nov 2018", status: "Completed", category: "Completion & Production" },
        { client: "NPDC/OML 34 AMT", title: 'Supply of 7" Whipstock and Installation for Ughe 38', date: "Nov 2019", status: "Completed", category: "Drilling & Well Services" },
        { client: "NPDC/OML 34 AMT", title: 'Supply of 5" Whipstock and Installation for Ughe 38', date: "Dec 2019", status: "Completed", category: "Drilling & Well Services" },
        { client: "NPDC/OML 42 AMT", title: "Supply of Complete Marine Spread for Odidi Intervention Campaign (Catering and fuelling inclusive)", date: "February, 2018", status: "Completed", category: "Logistics & Infrastructure" },
        { client: "NPDC/OML 42 AMT", title: "Supply of Complete Marine Spread for Jones Creek Intervention Campaign (Catering and fuelling inclusive)", date: "March, 2018", status: "Completed", category: "Logistics & Infrastructure" },
        { client: "NPDC/OML 42 AMT", title: "Saturation Logging Service and Interpretation", date: "November, 2018", status: "Phase 1 Completed", category: "Technical & Management" },
        { client: "NPDC/OML 42 AMT", title: "Supply of Complete Marine Spread for Odidi Intervention Campaign (2019)", date: "February, 2019", status: "Completed", category: "Logistics & Infrastructure" },
        { client: "NPDC/OML 42 AMT", title: "Jones Creek Gas Lift Valves Supply and Installation and its Marine Spread", date: "January, 2019", status: "Phase 1 Completed", category: "Completion & Production" },
        { client: "Niger Delta Petroleum Resources (NDPR)", title: "Provision of Drilling Tool Rentals Services – Junk Mills, Cutter, Jars for the Ogbele wells campaign", date: "June 2018", status: "Completed", category: "Drilling & Well Services" },
        { client: "Niger Delta Petroleum Resources (NDPR)", title: 'Deployment and Installation of 7" Liner Hanger systems for Ogbele 11', date: "Oct – Dec., 2018", status: "Completed", category: "Completion & Production" },
        { client: "Niger Delta Petroleum Resources (NDPR)", title: 'Deployment and installation of 7" Liner Hanger systems for Ogbele 10', date: "July 2019", status: "Completed", category: "Completion & Production" },
        { client: "Niger Delta Petroleum Resources (NDPR)", title: 'Deployment and Installation of 7" Liner Hanger systems for Oma-3', date: "Jan 2019", status: "Completed", category: "Completion & Production" },
        { client: "Niger Delta Petroleum Resources (NDPR)", title: 'Supply of 7" Whipstock and Installation for Ogbele 11', date: "April 2019", status: "Completed", category: "Drilling & Well Services" },
        { client: "Niger Delta Petroleum Resources (NDPR)", title: 'Supply of 7" Whipstock and Installation for Ogbele 10', date: "March 2019", status: "Completed", category: "Drilling & Well Services" },
        { client: "Niger Delta Petroleum Resources (NDPR)", title: 'Supply of 7" Whipstock and Installation for Oma 3', date: "November 2018", status: "Completed", category: "Drilling & Well Services" },
        { client: "Niger Delta Petroleum Resources (NDPR)", title: "Abandonment/Fishing Job for Oma 3", date: "April 2019", status: "Completed", category: "Drilling & Well Services" },
        { client: "Niger Delta Petroleum Resources (NDPR)", title: "Welding of Pad Eyes & Accessories for Oma 3", date: "October 2018", status: "Completed", category: "Technical & Management" },
        { client: "Niger Delta Petroleum Resources (NDPR)", title: 'Provision of Complete 30" Hammer and Piling services', date: "Dec 2018 – Jan 2019", status: "Completed", category: "Drilling & Well Services" },
        { client: "Niger Delta Petroleum Resources (NDPR)", title: "Provision & Deployment of Wellbore clean-up tools on Ogbele 10", date: "Oct 2018", status: "Completed", category: "Completion & Production" },
        { client: "Niger Delta Petroleum Resources (NDPR)", title: "Provision of Well Test (SWT, DST, TCP) Services for Omerelu 2", date: "August – Oct 2019", status: "Completed", category: "Technical & Management" },
        { client: "Niger Delta Petroleum Resources (NDPR)", title: "Provision of Well Test (SWT, DST/TCP/ITCP) Services for Ogbele 01 ST", date: "March 2020", status: "Completed", category: "Technical & Management" },
        { client: "Niger Delta Petroleum Resources (NDPR)", title: 'Deployment and Installation of 7" Liner Hanger systems for Ogbele 01 ST', date: "Feb – March 2020", status: "Completed", category: "Completion & Production" },
        { client: "Niger Delta Petroleum Resources (NDPR)", title: "Completions Services (onshore Operations)", date: "August 2020", status: "Completed", category: "Completion & Production" },
        { client: "Eroton/Tectonic", title: "Provision and Installation of Gaslift Retrofit", date: "June 2018", status: "Phase 1 & 2 Completed", category: "Completion & Production" },
        { client: "Eroton/Tectonic", title: 'Provision of 2 3/8" – 3 ½" Tubing Punchers', date: "August 2018", status: "Completed", category: "Drilling & Well Services" },
        { client: "Dorman Long/SNEPCo", title: "Methanol Pump refurbishment & Replacement", date: "September, 2018", status: "Completed", category: "Technical & Management" },
        { client: "Equity Petroleum/SPDC", title: "Provision of Cross-Overs and drilling rental tools", date: "July 2018", status: "Completed", category: "Drilling & Well Services" },
        { client: "Pillar Oil Limited", title: 'Provision of 13 3/8" casing', date: "Jan 2020", status: "Completed", category: "Drilling & Well Services" },
        { client: "Pillar Oil Limited", title: 'Provision of 9 5/8" casing', date: "Jan 2020", status: "Completed", category: "Drilling & Well Services" },
        { client: "Pillar Oil Limited", title: "Provision of Well Test (TCP/DST/SWT) Services for Igbuku 1 well", date: "April 2022", status: "Awarded", category: "Technical & Management" },
        { client: "Nigdel United Oil Company Ltd", title: 'Provision of 9 5/8", 13 3/8", 20" casing', date: "Jan 2022", status: "Completed", category: "Drilling & Well Services" },
        { client: "Nigdel United Oil Company Ltd", title: 'Provision of 30", 24" x56 Marine Conductors', date: "Jan 2022", status: "Completed", category: "Logistics & Infrastructure" },
        { client: "Nigdel United Oil Company Ltd", title: 'Provision of 2 7/8" and 2 3/8" Tubing and Pup Joints', date: "Jan 2022", status: "Completed", category: "Drilling & Well Services" },
        { client: "Nigdel United Oil Company Ltd", title: "Provision of Wireline, CBL+VDL Services for Olobia well", date: "Jan 2022", status: "Completed", category: "Technical & Management" },
        { client: "Nigdel United Oil Company Ltd", title: "Provision of Well Test (TCP-DST) Services for Olobia well", date: "Jan 2022", status: "Completed", category: "Technical & Management" },
        { client: "Nigdel United Oil Company Ltd", title: "Provision of Gravel Pack and Pumping Services for Olobia well", date: "Jan 2022", status: "Completed", category: "Completion & Production" },
        { client: "Nigdel United Oil Company Ltd", title: "Provision of Upper and Lower Completion Equipment and Services", date: "Jan 2022", status: "Completed", category: "Completion & Production" },
        { client: "Nigdel United Oil Company Ltd", title: "Provision and Installation of Permanent Downhole Gauge", date: "Jan 2022", status: "Completed", category: "Completion & Production" },
        { client: "Nigdel United Oil Company Ltd", title: "Provision of Pressure and Fluid Sampling Services", date: "Jan 2022", status: "Completed", category: "Technical & Management" },
        { client: "Seplat", title: 'Procurement of 6" SCH 160 Coated Line Pipes for 2023 NAG Flowlines Construction', date: "Oct 2022", status: "Completed", category: "Logistics & Infrastructure" },
        { client: "Dubri/Boaz", title: "OML 96 Gas Development and Monetization Consultancy", date: "Oct 2021", status: "Completed", category: "Gas Solutions" },
        { client: "SPDC", title: "Provision of Completion Equipment and Services", date: "Feb 2023", status: "Ongoing", category: "Completion & Production" },
        { client: "SPDC", title: "Provision of Smart Completions Equipment and Services", date: "Feb 2023", status: "Ongoing", category: "Completion & Production" },
        { client: "SPDC", title: "Provision of Pumping and Simulation Services", date: "Feb 2023", status: "Ongoing", category: "Technical & Management" },
        { client: "Aradel", title: "Provision of Well Completion Services for Omerelu and Ogbele", date: "Oct 2023", status: "Ongoing", category: "Completion & Production" },
        { client: "Aradel", title: "Provision of Fishing Equipment and Services", date: "Sept 2023", status: "Ongoing", category: "Drilling & Well Services" },
        { client: "OML 24", title: "Provision of Downhole Tools", date: "Oct 2018", status: "Ongoing", category: "Drilling & Well Services" },
        { client: "OML 26", title: "Supply and Installation of Whipstocks", date: "Sept 2019", status: "Ongoing", category: "Drilling & Well Services" },
        { client: "ACE Energy Group", title: "Well Delivery Consultancy for Ace FLNG Project", date: "Oct 2023", status: "Ongoing", category: "Gas Solutions" },
      ];
      await db.insert(clientProjectsTable).values(
        clientProjectsData.map((p, i) => ({
          ...p,
          slug: `${p.client}-${p.title}-${i}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").substring(0, 120),
          sortOrder: i,
        }))
      );
      logger.info("Client projects seeded successfully");
    }

    logger.info("Database seed check complete");
  } catch (err) {
    logger.error({ err }, "Error during database seeding");
  }
}
