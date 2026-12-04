import Breadcrumb from '@/app/components/Breadcrumb'
import React from 'react'
import { IoIosArrowForward } from 'react-icons/io'
import Script from 'next/script';
import Link from 'next/link';
import { FaArrowRightLong } from 'react-icons/fa6';


export const metadata = {
  title: "Bachelor Degree in Finland for Indian Students | Study in Finland",
  description: "Explore bachelor degree in Finland for Indian students. Discover top courses, universities, eligibility requirements, admission process and study opportunities.",
  keywords: [
      "bachelor degree in Finland",
      "bachelor's courses in Finland",
      "study bachelor's in Finland",
      "bachelor programmes in Finland",
      "bachelor's universities in Finland",
      "undergraduate courses in Finland",
      "Finland admission requirements",
      "study in Finland for Indian students",
      "English taught bachelor's programmes in Finland",
      "Finland student admission"
  ],
  alternates: {
    canonical: "https://www.studyinbelgium.in/study/bachelors"
  },
  robots: {
    index: true,
    follow: true,
  },
   openGraph: {
    type: "website",
    url: "https://www.studyinbelgium.in/study/bachelors/",
    siteName: "Study in Finland",
    title:
      "Bachelor Degree in Finland for Indian Students | Study in Finland",
    description:
      "Explore bachelor degree in Finland for Indian students. Discover top courses, universities, eligibility requirements, admission process and study opportunities.",
    images: [
      {
        url: "https://www.studyinbelgium.in/images/study/finland-01.webp",
        width: 1200,
        height: 630,
        alt: "Bachelor's Programs in Finland",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Bachelor Degree in Finland for Indian Students | Study in Finland",
    description:
      "Explore bachelor degree in Finland for Indian students. Discover top courses, universities, eligibility requirements, admission process and study opportunities.",
    images: [
      "https://www.studyinbelgium.in/images/study/finland-01.webp",
    ],
  },
}


const page = () => {

  const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.studyinbelgium.in/#organization",
      name: "Study in Finland",
      url: "https://www.studyinbelgium.in",
      logo: {
        "@type": "ImageObject",
        url: "https://www.studyinbelgium.in/images/logos/logo.webp",
      },
    },
    {
      "@type": "WebPage",
      "@id":
        "https://www.studyinbelgium.in/study/bachelors/#webpage",
      url:
        "https://www.studyinbelgium.in/study/bachelors/",
      name: "Bachelor Degree in Finland for Indian Students | Study in Finland",
      description:
        "Explore bachelor degree in Finland for Indian students. Discover top courses, universities, eligibility requirements, admission process and study opportunities.",
      isPartOf: {
        "@id": "https://www.studyinbelgium.in/#website",
      },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.studyinbelgium.in/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Study",
          item: "https://www.studyinbelgium.in/study/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Bachelor's",
          item:
            "https://www.studyinbelgium.in/study/bachelors/",
        },
      ],
    },d
  ],
};

  return (
    <>
      <Breadcrumb heading={"Start Your Bachelor's Journey in Belgium: European Education, Global Opportunities"}/>
      <div className='py-12 px-10'>
        <h2 className='text-2xl md:text-4xl font-aino'>Bachelor's Degree in Belgium</h2>
        <p className="mt-3 text-md lg:text-base text-justify text-roboto">Belgium is an attractive destination for students looking to pursue undergraduate education in Europe. Its universities and universities of applied sciences offer academic programmes across different fields, along with opportunities for research, practical learning, and international exposure.</p>
        <p className="mt-3 text-md lg:text-base text-justify text-roboto">Students planning to study in Belgium can explore subjects such as Business, Engineering,
          Information Technology, Economics, Social Sciences, and Healthcare. While many English-
          taught options are available, particularly in certain institutions, students should remember that
          several Bachelor's programmes are taught in Dutch or French.</p>
        <p className='mt-3 text-md lg:text-base text-justify text-roboto'>With the right course and university, a Bachelor's degree in Belgium can help students build a strong academic foundation and prepare for future career opportunities.</p>
        <h2 className='text-2xl md:text-4xl font-aino mt-5'>Bachelor's Courses in Belgium</h2>
        <p className='mt-3 text-md lg:text-base text-justify text-roboto'>Bachelor's degree programmes in Belgium generally take 3 years to complete, although some professional or specialised programmes may have a duration of 4 years. Universities combine academic learning with practical projects, research activities, and industry-related knowledge.</p>
        <p className='mt-3 text-md lg:text-base text-justify text-roboto'>The language of instruction depends on the university and programme. Students can find selected English-taught Bachelor's courses, while Dutch and French are also widely used in higher education.</p>
        <div className='mt-10'>
          <h2 className='text-xl md:text-2xl font-roboto text-gray-500'>Popular Bachelor's Courses in Belgium</h2>
          <p className='mt-3 text-md lg:text-base text-justify text-roboto'>Students can explore undergraduate programmes in several academic fields, including:</p>
          <ul className='mt-5 space-y-2'>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Business Administration</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;International Business</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Business Management</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Computer Science</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Information Technology</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Engineering</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Artificial Intelligence</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Economics and Finance</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Biomedical Sciences</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Social Sciences</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Communication and Media Studies</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Hospitality and Tourism Management</li>
          </ul>
        </div>
        <div className='mt-10'>
          <h2 className='text-xl md:text-2xl font-roboto text-gray-500'>Eligibility Requirements</h2>
          <p className='mt-3 text-md lg:text-base text-justify text-roboto'>Students planning to apply for a Bachelor's degree in Belgium generally need to meet the following requirements:</p>
          <ul className='mt-5 space-y-2'>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Successful completion of Class 12 or equivalent secondary education.</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Academic transcripts and school-leaving certificates.</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;A secondary school qualification that provides access to higher education in the country where it was awarded.</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Proof of English, Dutch, or French language proficiency, depending on the programme.</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;A valid passport.</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Additional documents required by the selected university.</li>
          </ul>
          <p className='mt-3 text-md lg:text-base text-justify text-roboto'>Important: Students with Indian Class 12 qualifications may need to complete an individual diploma assessment or equivalence procedure, depending on the university and language community. Some programmes may also have entrance examinations or additional academic requirements.</p>
        </div>
        <div className='mt-10'>
          <h2 className="text-xl md:text-2xl font-roboto text-gray-500">Why Choose a Bachelor's Degree in Belgium?</h2>
          <ul className='mt-5 space-y-2'>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<span className="font-semibold">European Education:</span> Study at established universities and higher education institutions with international academic recognition.</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<span className="font-semibold">International Learning Environment:</span> Experience a multicultural campus and interact with students from different backgrounds.</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<span className="font-semibold">English-Taught Options:</span> Explore selected undergraduate programmes available in English.</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<span className="font-semibold">Diverse Course Choices:</span> Choose from Business, Engineering, IT, Economics, Healthcare, and other academic fields.</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<span className="font-semibold">Practical Learning:</span> Develop subject knowledge through projects, research, and practical training opportunities.</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<span className="font-semibold">European Exposure:</span> Experience life in a country connected to major European business and academic networks.</li>
            <li className="text-md lg:text-base font-roboto"><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<span className="font-semibold">Career Development:</span> Build skills and knowledge that can support future career plans.</li>
          </ul>
          <p className='mt-3 text-md lg:text-base text-justify text-roboto'>If you are planning to study in Belgium after Class 12, experienced Belgium Study Abroad
            Consultants can help you explore suitable universities, understand eligibility requirements, and
            prepare your application. With the right Belgium Study Abroad Consultancy and professional
            Study Abroad Consultancy support, you can plan your undergraduate education with greater
            clarity.</p>
            <p className='mt-3 text-md lg:text-base text-justify text-roboto'>Helping students move closer to their dream of studying in Belgium with expert guidance on university admissions, student visas, scholarships, and career opportunities.</p>
        </div>
        <div className="flex justify-end items-end mt-5">
            <Link href="/study/masters" className="text-blue-500 font-roboto hover:underline">Read about masters programme <FaArrowRightLong className="inline-block"/></Link>
        </div>
      </div>
      <Script
        id="bachelors-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />
    </>
  )
}

export default page