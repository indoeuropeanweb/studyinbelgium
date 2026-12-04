import Breadcrumb from "@/app/components/Breadcrumb";
import { IoIosArrowForward } from 'react-icons/io'
import Link from 'next/link';
import { FaArrowRightLong } from 'react-icons/fa6';

export const metadata = {
  title: "Scholarships in Finland for Indian Students: Fees & Eligibility",
  description: "Explore scholarships in Finland for Indian students. Discover university scholarships, tuition fee waivers, eligibility criteria, required documents and application process.",
  keywords: [
      "Scholarships in Finland",
      "Finland scholarships for Indian students",
      "Finland university scholarships",
      "study in Finland with scholarship",
      "Finland tuition fee waivers",
      "scholarships for international students in Finland",
      "Finland student funding",
      "merit-based scholarships in Finland",
      "Finland scholarship eligibility",
      "Finland scholarship application process"
  ],
  alternates: {
    canonical: "https://www.studyinfinland.in/study/scholarships"
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.studyinfinland.in/study/scholarships/",
    siteName: "Study in Finland",
    title:
      "Scholarships in Finland for Indian Students: Fees & Eligibility",
    description:
      "Explore scholarships in Finland for Indian students. Discover university scholarships, tuition fee waivers, eligibility criteria, required documents and application process.",
    images: [
      {
        url: "https://www.studyinfinland.in/images/study/finland-01.webp",
        alt: "Scholarships in Finland",
      },
    ],
  },
}

const page = () => {

    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.studyinfinland.in/#organization",
          name: "Study in Finland",
          url: "https://www.studyinfinland.in",
          logo: {
            "@type": "ImageObject",
            url: "https://www.studyinfinland.in/",
          },
        },
        {
          "@type": "WebPage",
          "@id":
            "https://www.studyinfinland.in/study/scholarships/#webpage",
          url: "https://www.studyinfinland.in/study/scholarships/",
          name: "Scholarships in Finland for Indian Students: Fees & Eligibility",
          description:
            "Explore scholarships in Finland for Indian students. Discover university scholarships, tuition fee waivers, eligibility criteria, required documents and application process.",
          isPartOf: {
            "@id": "https://www.studyinfinland.in/#website",
          },
          breadcrumb: {
            "@id":
              "https://www.studyinfinland.in/study/scholarships/#breadcrumb",
          },
          inLanguage: "en",
        },
        {
          "@type": "BreadcrumbList",
          "@id":
            "https://www.studyinfinland.in/study/scholarships/#breadcrumb",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://www.studyinfinland.in/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Study",
              item: "https://www.studyinfinland.in/study/",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Scholarships",
              item: "https://www.studyinfinland.in/study/scholarships/",
            },
          ],
        },
      ],
    };

  return (
    <>
         <Breadcrumb heading={"Scholarships in Belgium for International Students"}/>
         <div className='py-5 px-5'>
           <h2 className='font-aino text-2xl md:text-4xl'>Scholarships in Belgium for Indian Students</h2>
               <p className="text-justify font-roboto text-md lg:text-base mt-3">Belgium offers several scholarship opportunities for international students who want to pursue higher education in Europe. These scholarships are provided by government bodies, universities, and international funding programmes to support talented students with their educational expenses.</p>
               <p className='text-justify font-roboto text-md lg:text-base mt-3'>Students planning to study in Belgium can explore merit-based scholarships, tuition fee waivers, research funding, and financial assistance for selected Bachelor's, Master's, and PhD programmes. Scholarship availability and eligibility depend on the university, course, academic performance, and nationality.</p>
               <p className='text-justify font-roboto text-md lg:text-base mt-3'>With proper research and early preparation, students can explore suitable funding options and make their European education more affordable.</p>
              <div className="mt-10"> 
                  <div className="mt-5">
                  <h4 className="text-lg lg:text-xl font-semibold font-roboto text-gray-500">Scholarship Opportunities in Belgium</h4>
                  <p className="text-md lg:text-base font-roboto mt-3">Students can explore different types of scholarships and financial support programmes, including:</p>
                  <ul className="mt-3 space-y-2">
                    <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<span className="font-semibold">Master Mind Scholarships:</span> 
                    The Master Mind Scholarship is offered by the Flemish Ministry of Education and Training to outstanding international students pursuing eligible Master's programmes at participating institutions in Flanders and Brussels.
                    <br />
                    For the 2026–2027 academic year, the scholarship included a grant of €10,225 per academic year and a tuition fee waiver, subject to the programme's conditions. The scholarship call for 2026–2027 is closed, and its conditions for 2027–2028 are under review.
                    </li>
                    <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<span className="font-semibold">ARES Scholarships:</span> ARES provides international training and study opportunities through participating institutions in Belgium's French-speaking community. These opportunities are intended for eligible applicants from partner countries, particularly professionals interested in development-related fields.
                    <br />
                    The available programmes may include specialised Master's courses, Bachelor's programmes, and professional training. Applicants must meet the nationality, academic, and professional experience requirements of the relevant call.
                    </li>
                    <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<span className="font-semibold">Erasmus Mundus Scholarships:</span> Erasmus Mundus Joint Masters offer scholarship opportunities for students who want to pursue international Master's programmes organised by partnerships of higher education institutions.\
                    <br />
                    Some programmes include Belgian universities as participating institutions. Selected scholarships can contribute towards participation costs, travel, visa, and living expenses, depending on the programme's funding conditions.
                    </li>
                    <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<span className="font-semibold">University-Specific Scholarships:</span> Several Belgian universities offer their own scholarships, grants, or financial incentives for international students. These may be based on academic performance, programme selection, nationality, or other eligibility conditions.
                    <br />
                    Students should check the official scholarship pages of universities such as KU Leuven, Ghent University, University of Antwerp, and Vrije Universiteit Brussel for available opportunities.
                    </li>
                    <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<span className="font-semibold">Research and PhD Funding:</span> International students interested in research and doctoral studies can explore research grants, funded PhD positions, and institutional funding opportunities in Belgium. <br /> These opportunities may support research activities in areas such as Engineering, Life Sciences, Technology, Medicine, and Social Sciences. Funding conditions vary by university and research project.</li>
                  </ul>
                  </div>
                  <div className="mt-5">
                  <h4 className="text-lg lg:text-xl font-semibold font-roboto text-gray-500">Scholarship Eligibility</h4>
                  <p className="text-md font-inter mt-2">Scholarship eligibility requirements vary depending on the funding programme and university. However, students may generally need:</p>
                  <ul className="mt-3 space-y-2">
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Strong academic performance and previous educational qualifications.</li>
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Admission or an application to an eligible Belgian university programme.</li>
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;English, Dutch, or French language proficiency, depending on the course.</li>
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;A Statement of Purpose (SOP) or motivation letter.</li>
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;An updated CV or resume.</li>
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Letters of recommendation, if required.</li>
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Relevant academic or professional experience for selected scholarships.</li>
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Nationality or country-specific eligibility, where applicable.</li>
                  </ul>
                  <p className="text-md font-inter mt-2">Some scholarships may also require additional entrance assessments, research proposals, or specific academic achievements.</p>
                  </div>
                  <div className="mt-5">
                  <h4 className="text-xl md:text-2xl font-roboto text-gray-500">Documents Required</h4>
                  <p className="text-md lg:text-base font-inter mt-2">Students applying for scholarships in Belgium may commonly need:</p>
                  <ul className="mt-5 space-y-2">
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Academic transcripts and certificates.</li>
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Valid passport copy.</li>
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;University admission or application confirmation.</li>
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Statement of Purpose (SOP) or motivation letter.</li>
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Updated CV or resume.</li>
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;English or other language proficiency proof, if required.</li>
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Letters of recommendation, where applicable.</li>
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Research proposal for selected research programmes.</li>
                    <li className="text-md font-inter"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Additional scholarship application forms and supporting documents.</li>
                  </ul>
                  <p className="text-sm text-gray-500">
                    The exact document checklist depends on the scholarship provider and university.
                  </p>
                  </div>
                <div className="mt-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-1 w-12 bg-primary rounded-full"></div>
                  <h4 className="text-2xl md:text-3xl font-bold font-roboto text-gray-500">
                    How to Apply for Scholarships in Belgium
                  </h4>
                </div>

<div className="relative">
  <div className="absolute left-5 top-0 h-full w-1 bg-[#048D4E]/20 rounded-full"></div>

  <div className="space-y-6">
    {/* Step 1 - Primary */}
    <div className="relative flex gap-5">
      <div className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold shadow-lg">
        1
      </div>

      <div className="flex-1 bg-white border border-primary/20 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300">
        <h5 className="text-lg font-semibold text-primary">
          Choose Your University and Course
        </h5>
        <p className="mt-2 text-gray-600 text-sm leading-relaxed">
          Select a Belgian university and academic programme that matches your educational background and future career goals.
        </p>
      </div>
    </div>

    {/* Step 2 - Secondary */}
    <div className="relative flex gap-5">
      <div className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full bg-secondary text-[#3d3d3d] font-bold shadow-lg">
        2
      </div>

      <div className="flex-1 bg-white border border-secondary/30 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300">
        <h5 className="text-lg font-semibold text-primary">
          Explore Available Scholarships
        </h5>
        <p className="mt-2 text-gray-600 text-sm leading-relaxed">
          Check government-funded, university-specific, and international scholarship opportunities. Review their eligibility criteria, benefits, and application deadlines.
        </p>
      </div>
    </div>

    {/* Step 3 - Tertiary */}
    <div className="relative flex gap-5">
      <div className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full bg-[#C8102E] text-white font-bold shadow-lg">
        3
      </div>

      <div className="flex-1 bg-white border border-[#C8102E]/20 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300">
        <h5 className="text-lg font-semibold text-primary">
          Check Your Eligibility
        </h5>
        <p className="mt-2 text-gray-600 text-sm leading-relaxed">
          Understand the academic, language, nationality, and other requirements before applying for a scholarship.
        </p>
      </div>
    </div>

    {/* Step 4 - Blue */}
    <div className="relative flex gap-5">
      <div className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full bg-[#2563EB] text-white font-bold shadow-lg">
        4
      </div>

      <div className="flex-1 bg-white border border-[#2563EB]/20 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300">
        <h5 className="text-lg font-semibold text-primary">
          Prepare Your Documents
        </h5>
        <p className="mt-2 text-gray-600 text-sm leading-relaxed">
          Arrange your academic records, motivation letter, CV, recommendation letters, and other required documents.
        </p>
      </div>
    </div>

    {/* Step 5 - Purple */}
    <div className="relative flex gap-5">
      <div className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full bg-[#9333EA] text-white font-bold shadow-lg">
        5
      </div>

      <div className="flex-1 bg-white border border-[#9333EA]/20 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300">
        <h5 className="text-lg font-semibold text-primary">
          Submit Your Application
        </h5>
        <p className="mt-2 text-gray-600 text-sm leading-relaxed">
          Follow the scholarship provider's application procedure. Some scholarships require a separate application, while others consider students through their university admission process.
        </p>
      </div>
    </div>

    {/* Step 6 - Teal */}
    <div className="relative flex gap-5">
      <div className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full bg-[#0D9488] text-white font-bold shadow-lg">
        6
      </div>

      <div className="flex-1 bg-white border border-[#0D9488]/20 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300">
        <h5 className="text-lg font-semibold text-primary">
          Wait for the Selection Results
        </h5>
        <p className="mt-2 text-gray-600 text-sm leading-relaxed">
          Scholarship providers and universities review applications based on their selection criteria. Successful candidates receive information about the scholarship award and next steps.
        </p>
      </div>
    </div>
  </div>
</div>
                <div className="my-5">
                  <h5 className="text-lg lg:text-xl font-semibold font-roboto text-gray-500">
                    Make Your Study in Belgium Plans More Affordable
                  </h5>
                  <p className="text-md lg:text-base font-roboto mt-2">
                    Scholarships in Belgium can help international students manage education expenses while accessing quality European higher education. From government-funded opportunities to university grants and international programmes, students have different funding options to explore.
                  </p>
                  <p className="text-md lg:text-base font-roboto mt-2">
                   Finding the right scholarship requires careful research, a strong academic profile, and timely applications. With support from an experienced Belgium Study Abroad Consultancy, students can explore suitable universities, understand scholarship requirements, and prepare their applications.
                  </p>
                  <p className="text-md lg:text-base font-roboto mt-2">
                   If you are planning to study in Belgium, professional Study Abroad Consultancy guidance can help you understand admission procedures, scholarship options, and student visa requirements.
                  </p>
                  <p className="text-md lg:text-base font-roboto mt-2">
                  Helping students move closer to their dream of studying in Belgium with expert guidance on university admissions, student visas, scholarships, and career opportunities.
                  </p>
              </div>
            </div>
          </div>
          <div className="flex justify-end items-end mt-5">
              <Link href="/living" className="text-blue-500 font-roboto hover:underline">Read about living in finland <FaArrowRightLong className="inline-block"/></Link>
          </div>
         </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />
      </>
  )
}

export default page