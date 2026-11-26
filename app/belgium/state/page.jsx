import Breadcrumb from '@/app/components/Breadcrumb'
import React from 'react'
import { IoIosArrowForward } from 'react-icons/io';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRightLong } from 'react-icons/fa6';

export const metadata = {
  title: "Finland States: Explore Regions, Cities & Student Life",
  description: "Explore Finland states, regions and major cities. Discover student life, education opportunities, lifestyle and popular destinations for international students.",
  keywords: [
    "Finland states",
    "states in Finland",
    "regions of Finland",
    "Finland regions",
    "cities in Finland",
    "major cities in Finland",
    "Finland administrative regions",
    "study in Finland",
    "student life in Finland",
    "Finland for international students"
  ],
  alternates: {
    canonical: "https://www.studyinfinland.in/finland/state"
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title:
      "Finland States: Explore Regions, Cities & Student Life",
    description:
      "Explore Finland states, regions and major cities. Discover student life, education opportunities, lifestyle and popular destinations for international students.",
    url: "https://www.studyinfinland.in/finland/state/",
    siteName: "Study in Finland Centre",
    images: [
      {
        url: "https://www.studyinfinland.in/images/logos/logo.png",
        width: 1200,
        height: 630,
        alt: "Study in Finland Centre - State Universities in Finland",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Finland States: Explore Regions, Cities & Student Life",
    description:
      "Explore Finland states, regions and major cities. Discover student life, education opportunities, lifestyle and popular destinations for international students.",
    images: [
      "https://www.studyinfinland.in/images/logos/logo.png",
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
      "name": "Study in Finland",
      "url": "https://www.studyinfinland.in/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.studyinfinland.in/images/logos/logo.png"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.studyinfinland.in/finland/state/#webpage",
      "url": "https://www.studyinfinland.in/finland/state/",
      "name": "Finland States: Explore Regions, Cities & Student Life",
      "description":
        "Explore Finland states, regions and major cities. Discover student life, education opportunities, lifestyle and popular destinations for international students.",
      "isPartOf": {
        "@id": "https://www.studyinfinland.in/#website"
      },
      "about": {
        "@id": "https://www.studyinfinland.in/finland/state/#country"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.studyinfinland.in/finland/state/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.studyinfinland.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Finland",
          "item": "https://www.studyinfinland.in/finland/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "State",
          "item": "https://www.studyinfinland.in/finland/state/"
        }
      ]
    },
  ]
};

  return (
    <>
      <Breadcrumb heading={"More Than Education, It&#39;s the Belgium Experience"} />
      <div className='px-5 py-5'>
        <h2 className='text-2xl md:text-4xl font-aino'>Belgium</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
        <p className='text-md font-roboto mt-3 text-justify'>
            Located in Western Europe, Belgium is a popular destination for international students seeking
            quality higher education, international exposure, and promising career opportunities. Known for
            its internationally recognised universities, multicultural society, and strong academic
            environment, Belgium offers an excellent setting for students planning to pursue higher
            education in Europe.
            <br />
            The country has a well-developed education system with universities and higher education
            institutions offering Bachelor's, Master's, and doctoral programmes across various disciplines.
            Students can explore English-taught courses in fields such as Business, Engineering,
            Information Technology, Healthcare, Science, and Management.
            <br />
            With its diverse cities, European lifestyle, and opportunities for academic and professional
            development, Belgium is an attractive choice for Indian students looking to build an international
            future.
        </p>
        <Image className="rounded-md mt-5" width={540} height={360} src="/images/finland/state/finland-state.webp" alt="finland state of study"/>
        </div>
        <div className='mt-6'>
            <h2 className='text-xl md:text-2xl font-roboto text-[#5d5b5b]'>Quick Facts About Belgium</h2>
            <ul className='mt-5 space-y-2'>
             <li><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Capital City:</b> Brussels</li>
             <li><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Official Language:</b> Dutch, French, and German</li>
             <li><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Currency:</b> Euro (€)</li>
             <li><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Location:</b> Western Europe</li>
             <li><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Political Structure:</b> Federal Parliamentary Constitutional Monarchy</li>
             <li><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Regions:</b> Flanders, Wallonia, and Brussels-Capital Region</li>
             <li><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Climate:</b> Temperate maritime climate with mild summers and cool winters</li>
             <li><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>International Student Friendly:</b> Yes</li>
             <li><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Popular Study Fields:</b> Business, Engineering, IT, Healthcare, Science, and Management</li>
             <li><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Popular Student Cities:</b> Brussels, Leuven, Ghent, Antwerp, and Liège</li>
            </ul>
        </div>
        <div className='mt-10'>
          <h2 className='text-xl md:text-2xl font-roboto text-[#5d5b5b] font-semibold'>Why Indian Students Choose Belgium</h2>
            <div className='mt-3'>
              <h4 className='text-lg md:text-xl text-roboto font-semibold'>European Quality Education</h4>
              <p className='mt-2 text-roboto'>Belgium is home to several internationally recognised universities and higher education
                institutions. Students benefit from quality academic programmes, modern teaching approaches,
                research opportunities, and practical learning experiences. Belgian qualifications follow
                European higher education frameworks, offering valuable academic recognition.</p>
            </div>
            <div className='mt-3'>
              <h4 className='text-lg md:text-xl text-roboto font-semibold'>Diverse Study Opportunities</h4>
              <p className='mt-2 text-roboto'>Universities in Belgium offer a wide range of Bachelor's, Master's, and doctoral programmes
across different academic disciplines. Students can explore courses in Business Administration,
Engineering, Computer Science, Finance, Healthcare, and Social Sciences according to their
interests and career goals.</p>
            </div>
            <div className='mt-3'>
              <h4 className='text-lg md:text-xl text-roboto font-semibold'>English-Taught Programmest</h4>
              <p className='mt-2 text-roboto'>International students can find several English-taught programmes at Belgian universities,
                particularly at postgraduate level. These courses make it easier for students from India and
                other countries to pursue higher education without initially needing fluency in the country's
                regional languages.</p>
            </div>
            <div className='mt-3'>
              <h4 className='text-lg md:text-xl text-roboto font-semibold'>Multicultural Student Environment</h4>
              <p className='mt-2 text-roboto'>Belgium offers a diverse and international learning environment. Students from different cultural
                and educational backgrounds come together, creating opportunities to develop international
                friendships, improve communication skills, and gain a broader global perspective.</p>
            </div>
            <div className='mt-3'>
              <h4 className='text-lg md:text-xl text-roboto font-semibold'>Central Location in Europe</h4>
              <p className='mt-2 text-roboto'>Belgium's location in Western Europe makes it convenient for students to explore neighbouring
                European countries. Its well-connected transport network and international cities offer
                opportunities to experience different cultures and lifestyles during their academic journey.</p>
            </div>
            <div className='mt-3'>
              <h4 className='text-lg md:text-xl text-roboto font-semibold'>Student Life in Belgium</h4>
              <p className='mt-2 text-roboto'>
                Student life in Belgium combines academic learning, cultural activities, and international
                experiences. Cities such as Brussels, Leuven, Ghent, and Antwerp have established student
                communities, modern facilities, cafés, cultural attractions, and recreational activities.
                Students can participate in university events, student organisations, sports activities, and social
                gatherings while experiencing the country's rich history and multicultural lifestyle.
              </p>
            </div>
            <div className='mt-3'>
              <h4 className='text-lg md:text-xl text-roboto font-semibold'>Career Opportunities in Belgium</h4>
              <p className='mt-2 text-roboto'>Belgium has opportunities across sectors such as Information Technology, Engineering,
                Business Services, Finance, Healthcare, Logistics, and Research. International students may
                also explore eligible part-time employment opportunities while studying, subject to applicable
                regulations.
                After completing their studies, eligible non-EU graduates can apply for a 12-month orientation
                year to search for employment or establish a business in Belgium, subject to the relevant
                conditions.</p>
            </div>
            <div className="mt-3">
             <h4 className='text-xl md:text-2xl text-roboto font-semibold'>Belgium for Indian Students</h4>
            <p className='mt-2 text-roboto'>
              For Indian students looking to pursue higher education in Europe, Belgium offers a combination
              of quality academic programmes, international exposure, and diverse career possibilities. Its
              English-taught courses, recognised universities, and multicultural environment make it an
              appealing option for students planning their education abroad.
              <br />
              Whether you are interested in pursuing a Bachelor's degree after Class 12, advancing your
              qualifications through a Master's programme, or exploring research opportunities, Belgium
              offers different academic pathways to support your ambitions.
              <br />
              If you are planning to study in Belgium, experienced Belgium Study Abroad Consultants can
              help you explore suitable universities, understand admission requirements, shortlist
              programmes, and prepare your student visa application.
              <br />
              Helping Indian students move closer to their dream of studying in Belgium with expert guidance
              on university admissions, scholarships, student visas, and international education opportunities.
            </p>
            </div>
          </div>
        <div className="flex justify-end items-end mt-5">
            <Link href="/finland/nature-and-climate" className="text-blue-500 font-roboto hover:underline">Read about nature and climate <FaArrowRightLong className="inline-block"/></Link>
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