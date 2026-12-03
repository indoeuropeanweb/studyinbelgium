import Breadcrumb from '../components/Breadcrumb'
import Image from 'next/image'
import Link from 'next/link';
import { FaArrowRightLong } from 'react-icons/fa6';

export const metadata = {
  title: "Indian Students in Finland: Student Success Stories & Experiences",
  description: "Explore inspiring experiences of Indian students in Finland. Discover their university journeys, courses, admission experiences and student life with expert guidance.",
  keywords: [
      "Indian students in Finland",
      "Indian students studying in Finland",
      "student experiences in Finland",
      "Indian students success stories",
      "study in Finland",
      "Finland student life",
      "Finland university admissions",
      "Finland study abroad",
      "Indian students abroad",
      "Finland education for Indians"
  ],
  alternates: {
    canonical: "https://www.studyinbelgium.in/student-ambassadors/"
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title:
      "Indian Students in Finland: Student Success Stories & Experiences",
    description:
      "Explore inspiring experiences of Indian students in Finland. Discover their university journeys, courses, admission experiences and student life with expert guidance.",
    url:
      "https://www.studyinbelgium.in/student-ambassadors/",
    siteName: "Study in Finland Centre",
    images: [
      {
        url:
          "https://www.studyinbelgium.in/images/student-ambassadors/student-01.webp",
        width: 1200,
        height: 630,
        alt: "Student Experiences in Finland",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Indian Students in Finland: Student Success Stories & Experiences",
    description:
      "Explore inspiring experiences of Indian students in Finland. Discover their university journeys, courses, admission experiences and student life with expert guidance.",
    images: [
      "https://www.studyinbelgium.in/images/student-ambassadors/student-01.webp",
    ],
  },
}

const page = () => {

  const students = [
  {
    "name": "Damanpreet Kaur",
    "university": "Howard University Of Applied Sciences",
    "country": "Belgium",
    "course": "MSc. in International Business",
    "img_url": "/images/student-ambassadors/student-01.webp",
    "testimonial": "My experience of applying to Belgium has been really good. From choosing the right course to completing my university application and visa process, I received guidance at every step. Studying International Business at Howest University of Applied Sciences is an exciting opportunity for me. I'm grateful for all the support that helped me move closer to my study abroad dream."
  },
  {
    "name": "Happy Singh",
    "university": "Howard University Of Applied Sciences",
    "country": "Belgium",
    "course": " Master in Information Management",
    "img_url": "/images/student-ambassadors/student-02.webp",
    "testimonial": "Getting the opportunity to study in Belgium feels like a big achievement for me. Initially, I had several questions about university admission, documentation and the visa process, but the proper guidance made everything much easier. I'm happy to begin my Master's in Information Management at Howest University of Applied Sciences and look forward to this new chapter of my life."
  },
  {
    "name": "Cherish Saini",
    "university": "Howard University Of Applied Sciences",
    "country": "Belgium",
    "course": "Master In International Business",
    "img_url": "/images/student-ambassadors/student-03.webp",
    "testimonial": "Studying abroad has always been something I wanted to experience, and Belgium has made that dream possible. The entire journey, from understanding admission requirements to preparing my visa documents, became much smoother with the right assistance. I'm excited to start my Master's in International Business at Howest University of Applied Sciences and explore new learning opportunities."
  },
]

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.studyinbelgium.in/",
        "name": "Study in Finland Centre",
        "url": "https://www.studyinbelgium.in/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.studyinbelgium.in/images/logos/logo.png"
        }
      },
      {
        "@type": "WebPage",
        "@id":
          "https://www.studyinbelgium.in/student-ambassadors/",
        "url":
          "https://www.studyinbelgium.in/student-ambassadors/",
        "name": "Indian Students in Finland: Student Success Stories & Experiences",
        "description":
          "Explore inspiring experiences of Indian students in Finland. Discover their university journeys, courses, admission experiences and student life with expert guidance."
      },
          {
      "@type": "BreadcrumbList",
      "@id":
        "https://www.studyinbelgium.in/student-ambassadors/#breadcrumb",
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
          name: "Student Ambassadors",
          item: "https://www.studyinbelgium.in/student-ambassadors/",
        },
      ],
    },
    ]
  };

  return (
    <>
     <Breadcrumb heading="Our Students' Experiences: Life and Study in Belgium"/>
     <section className='max-w-6xl mx-auto'>
       <div className='py-10 px-5'>
        <div className="grid grid-cols-1 gap-5 lg:gap-8">
        {students.map((student, index) => {
            return (
            <div
                key={index}
                className="group relative overflow-hidden rounded-3xl border border-[#048D4E]/10 bg-white shadow-lg transition-all duration-500"
            >
                <div className="grid grid-cols-1 gap-6 p-4 sm:p-6 md:p-7 lg:grid-cols-[200px_1fr] xl:grid-cols-[220px_1fr]">
                <div className="relative mx-auto w-full max-w-55">
                    <div className="absolute -left-3 -top-3 h-full w-full rounded-2xl bg-[#048D4E]/10 transition-all duration-500 group-hover:translate-x-2 group-hover:translate-y-2" />
                    <Image
                    className="relative z-10 h-70 sm:h-80 w-full rounded-2xl border-4 border-white object-cover shadow-xl"
                    height={360}
                    width={220}
                    src={student.img_url}
                    alt={student.name}
                    />
                    <div className="absolute bottom-4 left-4 z-20 rounded-full bg-secondary px-3 py-1 text-xs sm:text-sm font-semibold text-black shadow-md">
                    Student Ambassador
                    </div>
                </div>
                <div className="flex flex-col justify-center text-center lg:text-left">
                    <div className="mb-2 text-5xl sm:text-6xl leading-none text-dark/15">
                    ”
                    </div>
                    <h2 className="font-aino text-2xl font-bold text-primary sm:text-3xl">
                    {student.name}
                    </h2>
                    <h4 className="mt-2 font-roboto text-sm sm:text-base font-medium leading-relaxed text-tertiary">
                    {student.university}
                    </h4>
                    <div className="mt-3">
                    <h6 className="inline-block rounded-full bg-dark/10 px-4 py-1 text-xs sm:text-sm font-semibold text-primary-dark">
                        {student.course}
                    </h6>
                    </div>
                    <p className="mt-5 border-l-4 border-secondary pl-4 sm:pl-5 text-sm sm:text-[15px] leading-7 sm:leading-8 text-gray-700 italic">
                    “{student.testimonial}”
                    </p>
                    <div className="mt-5 flex items-center justify-center gap-2 lg:justify-start">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    <span className="h-2 w-2 rounded-full bg-secondary" />
                    <span className="h-2 w-2 rounded-full bg-tertiary" />
                    </div>
                </div>
                </div>
            </div>
            );
        })}
        </div>
       </div>
       <div className="flex justify-end items-end">
          <Link href="/blogs" className="text-blue-500 font-roboto hover:underline">Read blogs<FaArrowRightLong className="inline-block"/></Link>
       </div>
     </section>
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