import Breadcrumb from '../components/Breadcrumb';
import FAQ from '../components/FAQ';
import Link from 'next/link';
import { FaArrowRightLong } from 'react-icons/fa6';

export const metadata = {
  title: "Study in Finland FAQs: Admission, Fees, Visa & IELTS",
  description: "Find answers to common Study in Finland FAQs about university admissions, tuition fees, scholarships, IELTS requirements, student visas, living costs, accommodation and part-time jobs for Indian students.",
  keywords: [
        "Study in Finland FAQs",
        "Finland study FAQs",
        "Study in Finland for Indian students",
        "Finland university admission",
        "Finland student visa",
        "Finland tuition fees",
        "cost of studying in Finland",
        "Finland scholarships",
        "IELTS requirements for Finland",
        "Finland universities",
        "part-time jobs in Finland",
        "Finland student accommodation",
        "study abroad Finland",
        "Finland admission requirements"
  ],
  alternates: {
    canonical: "https://www.studyinfinland.in/faq"
  },
    robots: {
    index: true,
    follow: true,
  },
   openGraph: {
    type: "website",
    title:
      "Study in Finland FAQs: Admission, Fees, Visa & IELTS",
    description:
      "Find answers to common Study in Finland FAQs about university admissions, tuition fees, scholarships, IELTS requirements, student visas, living costs, accommodation and part-time jobs for Indian students.",
    url: "https://www.studyinfinland.in/faq/",
    siteName: "Study in Finland Centre",
    images: [
      {
        url:
          "https://www.studyinfinland.in/images/logos/logo.png",
        width: 1200,
        height: 630,
        alt: "Study in Finland FAQ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Study in Finland FAQs: Admission, Fees, Visa & IELTS",
    description:
      "Find answers to common Study in Finland FAQs about university admissions, tuition fees, scholarships, IELTS requirements, student visas, living costs, accommodation and part-time jobs for Indian students.",
    images: [
      "https://www.studyinfinland.in/images/logos/logo.png",
    ],
  },
}

const page = () => {

const faqData = [
  {
    "id": 1,
    "question": "1. Can I study in Belgium without IELTS?",
    "answer": "Yes, some Belgian universities may accept students without IELTS if they meet alternative English language requirements. Depending on the institution, students may provide a Medium of Instruction (MOI) certificate or other accepted proof of English proficiency."
  },
  {
    "id": 2,
    "question": "2. Can I study in Belgium after 12th?",
    "answer": "Yes, Indian students can apply for Bachelor's degree programmes in Belgium after completing Class 12. Admission depends on academic qualifications, subject requirements, language proficiency, and the eligibility criteria of the selected university."
  },
  {
    "id": 3,
    "question": "3. Is Belgium a good country for Indian students?",
    "answer": "Yes, Belgium is an attractive destination for Indian students because of its quality education, internationally recognised universities, multicultural environment, English-taught programmes, and European exposure."
  },
  {
    "id": 4,
    "question": "4. What is the cost of studying in Belgium for Indian students?",
    "answer": "The cost of studying in Belgium depends on the university, course, and region. For non-EU students, tuition fees in Flanders and Brussels can range from approximately €1,200 to €8,000 per academic year for 2025–2026. Fees may differ in French-speaking Belgium and at individual institutions."
  },
  {
    "id": 5,
    "question": "5. How much does it cost to live in Belgium as a student?",
    "answer": "International students generally need around €700–€1,000 per month for living expenses, depending on the city and lifestyle. Accommodation, food, transportation, health insurance, and personal expenses make up the major costs."
  },
  {
    "id": 6,
    "question": "6. Can international students work while studying in Belgium?",
    "answer": "Yes, eligible non-EU international students can work while studying in Belgium. In Flanders and Brussels, students with valid residence status can generally work up to 20 hours per week during the academic year and more during official university holidays, subject to applicable conditions."
  },
  {
    "id": 7,
    "question": "7. What are the admission requirements for universities in Belgium?",
    "answer": "Admission requirements vary by university and programme. Generally, students need academic transcripts, educational certificates, a valid passport, English language proficiency proof where required, and additional documents such as an SOP, CV, or recommendation letters for selected courses."
  },
  {
    "id": 8,
    "question": "8. Is Belgium part of the Schengen Area?",
    "answer": "Yes, Belgium is a member of the Schengen Area. Students holding a valid Belgian residence permit can travel to other Schengen countries for short visits, subject to applicable travel and immigration rules."
  },
  {
    "id": 9,
    "question": "9. Which are the best universities in Belgium for international students?",
    "answer": "Some popular universities in Belgium include KU Leuven, Ghent University, University of Antwerp, Vrije Universiteit Brussel, Université libre de Bruxelles, and UCLouvain. Students should compare universities based on their preferred courses, admission criteria, and academic interests."
  },
  {
    "id": 10,
    "question": "10. What intakes are available in Belgium?",
    "answer": "The main academic intake in Belgium is generally in September. Some universities and programmes may also offer a February intake. Availability depends on the institution and selected course, so students should check application deadlines in advance."
  },
  {
    "id": 11,
    "question": "11. Can I get a scholarship in Belgium?",
    "answer": "Yes, international students can explore different scholarship opportunities in Belgium. These include university scholarships, merit-based awards, and government-funded programmes such as the Master Mind Scholarship and other eligible international scholarship schemes."
  },
  {
    "id": 12,
    "question": "12. How long does the Belgium student visa process take?",
    "answer": "The Belgium student visa processing time varies depending on the application, documentation, and immigration authorities. Students should apply well in advance of their course commencement date and avoid making last-minute arrangements."
  },
  {
    "id": 13,
    "question": "13. Are degrees from Belgium recognised internationally?",
    "answer": "Yes, degrees awarded by recognised Belgian higher education institutions are internationally valued. Belgian universities follow established European higher education standards, providing students with qualifications that can support further studies and career opportunities internationally."
  },
  {
    "id": 14,
    "question": "14. What are the most popular courses in Belgium?",
    "answer": "Some popular courses among international students in Belgium include Business Management, Engineering, Computer Science, Information Technology, Biotechnology, Healthcare, Finance, International Relations, and Data Science."
  },
  {
    "id": 15,
    "question": "15. Is Belgium safe for international students?",
    "answer": "Belgium offers a welcoming and multicultural environment for international students. Cities such as Brussels, Leuven, Ghent, and Antwerp have established student communities, public transport facilities, and student support services. Students should follow normal safety precautions."
  },
  {
    "id": 16,
    "question": "16. Can students stay in Belgium after graduation?",
    "answer": "Yes, eligible non-EU graduates may apply for an orientation year residence permit, which allows them to stay in Belgium for up to 12 months after completing their studies to look for employment or establish a business, subject to immigration requirements."
  },
  {
    "id": 17,
    "question": "17. What accommodation options are available for students in Belgium?",
    "answer": "Students in Belgium can choose from university residences, student dormitories, shared apartments, private rental properties, and student housing facilities. Accommodation availability and rental costs vary by city, so early booking is recommended."
  },
  {
    "id": 18,
    "question": "18. Do Belgian universities offer English-taught programmes?",
    "answer": "Yes, many Belgian universities offer English-taught Bachelor's, Master's, and doctoral programmes, particularly in fields such as Business, Engineering, Technology, Science, and Management. However, programme availability depends on the university and region."
  },
  {
    "id": 19,
    "question": "19. Why choose Belgium for higher education?",
    "answer": "Students choose Belgium for its quality education system, internationally recognised universities, multicultural student environment, English-taught programmes, research opportunities, and access to the wider European environment."
  },
  {
    "id": 20,
    "question": "20. How can I apply to study in Belgium from India?",
    "answer": "Indian students can apply to Belgian universities by selecting a suitable course, checking admission requirements, preparing academic and language documents, and submitting their applications before the deadlines. After receiving admission, eligible students must complete the student visa process. Experienced Belgium Study Abroad Consultants can guide students through university selection, applications, documentation, and visa preparation."
  }
];

 const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.studyinfinland.in/",
        "name": "Study in Finland Centre",
        "url": "https://www.studyinfinland.in/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.studyinfinland.in/images/logos/logo.png"
        }
      },
      {
        "@type": "WebPage",
        "@id":
          "https://www.studyinfinland.in/",
        "url":
          "https://www.studyinfinland.in/faq/",
        "name":
          "Study in Finland FAQs: Admission, Fees, Visa & IELTS",
        "description":
          "Find answers to common Study in Finland FAQs about university admissions, tuition fees, scholarships, IELTS requirements, student visas, living costs, accommodation and part-time jobs for Indian students."
      },
      {
        "@type": "FAQPage",
        "@id":
          "https://www.studyinfinland.in/faq/",
        "mainEntity": [
          {
            "@type": "Question",
            "name":
              "Why should I study in Finland?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Finland offers affordable European education and internationally recognized degrees."
            }
          },
          {
            "@type": "Question",
            "name":
              "Can Indian students study in Finland?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Yes, Indian students can apply to Finnish universities for English-taught programs."
            }
          },
          {
            "@type": "Question",
            "name":
              "Do I need a student visa to study in Finland?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Yes, non-EU students need a student visa or temporary residence permit."
            }
          },
          {
            "@type": "Question",
            "name":
              "Can students work while studying in Finland?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Yes, international students are generally allowed to work during studies."
            }
          }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id":
          "https://www.studyinfinland.in/faq/",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item":
              "https://www.studyinfinland.in/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "FAQ",
            "item":
              "https://www.studyinfinland.in/faq/"
          }
        ]
      }
    ]
  };

  return (
    <>
         <Breadcrumb heading={'Frequently Asked Questions About Studying in Belgium'}/>
         <div className='max-w-6xl mx-auto'>
            <div className='px-5 py-10'>
              <h2 className="text-2xl lg:text-3xl font-aino mb-2">Frequently Asked Questions</h2>
              <p className="text-roboto text-md lg:text-base mb-8">Find answers to frequently asked questions about studying abroad, including university admissions, course selection, eligibility requirements, tuition fees, scholarships, student visas, IELTS and other English proficiency tests, accommodation, and part-time work opportunities. Explore expert guidance to help you plan your international education journey with confidence.</p>
               {faqData?.map((faq, index) => {
                return <FAQ panelNo={faq.id} key={index} question={faq.question} answer={faq.answer}/>
               })}
            </div>
            <div className="flex justify-end items-end mt-5">
               <Link href="/about" className="text-blue-500 font-roboto hover:underline">Read about us<FaArrowRightLong className="inline-block"/></Link>
            </div>
         </div>
        <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData),
        }}
      />
    </>
  )
}

export default page