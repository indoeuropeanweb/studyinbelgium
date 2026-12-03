import Breadcrumb from "@/app/components/Breadcrumb"
import Image from "next/image"
import Link from 'next/link';
import { FaArrowRightLong } from 'react-icons/fa6';

export const metadata = {
  title: "Universities in Finland: Top Universities & Study Options",
  description: "Explore the top universities in Finland for Indian students. Discover English-taught courses, bachelor's and master's degrees, admission requirements and study opportunities.",
  keywords: [
      "universities in Finland",
      "top universities in Finland",
      "best universities in Finland",
      "Finland universities for international students",
      "universities in Finland for Indian students",
      "study in Finland universities",
      "Finnish universities",
      "public universities in Finland",
      "universities of applied sciences in Finland",
      "English taught universities in Finland",
      "bachelor's courses in Finland",
      "master's courses in Finland",
      "Finland university admission"
  ],
  alternates: {
    canonical: "https://www.studyinfinland.in/study/universities"
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.studyinfinland.in/study/universities/",
    siteName: "Study in Finland",
    title:
    "Universities in Finland: Top Universities & Study Options",
    description:
    "Explore the top universities in Finland for Indian students. Discover English-taught courses, bachelor's and master's degrees, admission requirements and study opportunities.",
    images: [
    {
    url: "https://www.studyinfinland.in/images/study/finland-01.webp",
    alt: "Top Universities in Finland",
    },
  ],
},
}

const page = () => {


const univeristiesData = [
  {
    id: 1,
    name: "KU Leuven",
    img_url: "/images/universities/ku-leuven.webp",
    rankingRecognition:
      "KU Leuven is one of Belgium's oldest and most recognised research universities. Established in 1425, it is known for its academic excellence, international outlook, and strong research environment.",
    academicStrength: [
      "Engineering",
      "Computer Science",
      "Business",
      "Medicine",
      "Biomedical Sciences",
      "Law",
      "Social Sciences"
    ]
  },
  {
    id: 2,
    name: "Ghent University",
    img_url: "/images/universities/ghent-university.webp",
    rankingRecognition:
      "Ghent University is a leading public research university with a strong international presence. It is recognised for its research activities, innovative teaching methods, and collaborations across different academic fields.",
    academicStrength: [
      "Biotechnology",
      "Engineering",
      "Environmental Sciences",
      "Life Sciences",
      "Economics",
      "Psychology",
      "Computer Science"
    ]
  },
  {
    id: 3,
    name: "University of Antwerp",
    img_url: "/images/universities/university-of-antwerp.webp",
    rankingRecognition:
      "Located in one of Belgium's major business and port cities, the University of Antwerp is known for its research-focused education and international academic environment.",
    academicStrength: [
      "Business Administration",
      "Economics",
      "Biomedical Sciences",
      "Pharmaceutical Sciences",
      "Social Sciences",
      "Law"
    ]
  },
  {
    id: 4,
    name: "Vrije Universiteit Brussel (VUB)",
    img_url: "/images/universities/vrije-universiteit-brussel.webp",
    rankingRecognition:
      "Vrije Universiteit Brussel is an internationally oriented university located in Brussels. It offers a multicultural learning environment with a strong focus on research, innovation, and global collaboration.",
    academicStrength: [
      "Business Economics",
      "Engineering",
      "Computer Science",
      "International Relations",
      "Social Sciences",
      "Life Sciences"
    ]
  },
  {
    id: 5,
    name: "Hasselt University",
    img_url: "/images/universities/hasselt-university.webp",
    rankingRecognition:
      "Hasselt University is known for its innovative teaching approach, research activities, and close connections with industry. It provides an international learning environment across several specialised fields.",
    academicStrength: [
      "Business Economics",
      "Transportation Sciences",
      "Biomedical Sciences",
      "Statistics",
      "Environmental Sciences",
      "Technology"
    ]
  },
  {
    id: 6,
    name: "UCLouvain",
    img_url: "/images/universities/UCLouvain.webp",
    rankingRecognition:
      "UCLouvain is one of Belgium's leading French-speaking universities, recognised for its academic research, international partnerships, and diverse study opportunities.",
    academicStrength: [
      "Business and Economics",
      "Engineering",
      "Computer Science",
      "Law",
      "Political Science",
      "Medicine",
      "Social Sciences"
    ]
  },
  {
    id: 7,
    name: "University of Liège (ULiège)",
    img_url: "/images/universities/university-of-liège.webp",
    rankingRecognition:
      "The University of Liège is a well-established public research university offering programmes across various academic disciplines. It is recognised for its scientific research and international academic collaborations.",
    academicStrength: [
      "Engineering",
      "Computer Science",
      "Veterinary Sciences",
      "Medicine",
      "Management",
      "Environmental Sciences",
      "Economics"
    ]
  },
  {
    id: 8,
    name: "Université libre de Bruxelles (ULB)",
    img_url: "/images/universities/université-libre-de-bruxelles.webp",
    rankingRecognition:
      "Located in Brussels, ULB is an internationally recognised research university known for its academic independence, multicultural environment, and strong research culture.",
    academicStrength: [
      "Political Science",
      "International Relations",
      "Economics",
      "Business",
      "Engineering",
      "Medicine",
      "Social Sciences"
    ]
  },
  {
    id: 9,
    name: "University of Namur (UNamur)",
    img_url: "/images/universities/university-of-namur.webp",
    rankingRecognition:
      "The University of Namur is known for its student-focused academic environment, research activities, and interdisciplinary approach to higher education.",
    academicStrength: [
      "Computer Science",
      "Economics",
      "Management",
      "Law",
      "Biology",
      "Chemistry",
      "Social Sciences"
    ]
  },
  {
    id: 10,
    name: "University of Mons (UMONS)",
    img_url: "/images/universities/university-of-mons.webp",
    rankingRecognition:
      "The University of Mons offers research-oriented education and practical learning opportunities across science, technology, and humanities-related disciplines.",
    academicStrength: [
      "Engineering",
      "Computer Science",
      "Materials Science",
      "Chemistry",
      "Business Management",
      "Psychology",
      "Social Sciences"
    ]
  }
];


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
      url: "https://www.studyinfinland.in/images/study/finland-01.webp",
      },
      },
      {
      "@type": "WebPage",
      "@id":
      "https://www.studyinfinland.in/study/universities/#webpage",
      url: "https://www.studyinfinland.in/study/universities/",
      name: "Universities in Finland: Top Universities & Study Options",
      description:
      "Explore the top universities in Finland for Indian students. Discover English-taught courses, bachelor's and master's degrees, admission requirements and study opportunities.",
      isPartOf: {
      "@id": "https://www.studyinfinland.in/#website",
      },
      breadcrumb: {
      "@id":
      "https://www.studyinfinland.in/study/universities/#breadcrumb",
      },
      inLanguage: "en",
      },
      {
      "@type": "BreadcrumbList",
      "@id":
      "https://www.studyinfinland.in/study/universities/#breadcrumb",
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
      name: "Universities",
      item: "https://www.studyinfinland.in/study/universities",
      },
      ],
      },
      ],
};


  return (
    <>
      <Breadcrumb heading={'Top Universities in Belgium: Explore Leading Institutions for Indian Students'}/>
      <div className="px-10 mt-10">
         <h2 className="font-aino text-2xl md:text-4xl">10 Belgian Universities That Deserve Your Attention</h2>
         <p className="mt-5">Belgium is home to several well-recognised universities offering quality education, research
            opportunities, and internationally focused study programmes. Students can explore a wide
            range of academic fields, including Business, Engineering, Information Technology, Medicine,
            Life Sciences, Economics, and Social Sciences.<br />
            Many Belgian universities offer English-taught programmes, particularly at the Master's level,
            making them an attractive option for international students. Whether you are planning to pursue
            a Bachelor's, Master's, or PhD, you can find institutions that match your academic interests and
            career goals.
          </p>
          <div className="mt-12">
          <h2 className="font-aino text-2xl md:text-4xl">Discover Leading Universities in Belgium</h2>
          <div className="mt-5">
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {univeristiesData.map((university) => (
                    <div
                      key={university.id}
                      className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                    >
                      <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-[#048D4E] via-[#FFB81C] to-[#BE3A34]" />

                      <div className="relative h-60 overflow-hidden">
                        <Image
                          width={400}
                          height={240}
                          src={university.img_url}
                          alt={university.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />

                        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

                        <div className="absolute bottom-5 left-5 right-5">
                          <h2 className="text-2xl font-bold text-white leading-snug">
                            {university.name}
                          </h2>
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="mb-5">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="w-2 h-2 rounded-full bg-[#FFB81C]" />
                            <h3 className="font-semibold text-[#15803D]">
                              Ranking & Recognition
                            </h3>
                          </div>

                          <p className="text-gray-600 text-sm leading-relaxed">
                            {university.rankingRecognition}
                          </p>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="w-2 h-2 rounded-full bg-[#BE3A34]" />
                            <h3 className="font-semibold text-[#15803D]">
                              Academic Strength
                            </h3>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {university.academicStrength.map((course, index) => (
                              <span
                                key={index}
                                className="px-3 py-1.5 text-xs font-medium rounded-full
                                  bg-[#048D4E]/10 text-[#048D4E]
                                  border border-[#048D4E]/20"
                              >
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    ))}
                  </div>
          </div>
          <div className="mt-10">
            <h5 className="text-lg font-bold text-gray-600">Study at the Best Universities in Belgium</h5>
            <p className="text-gray-600 mt-2">
              Whether your interests lie in Business, Engineering, Medicine, Information Technology, or
              Social Sciences, Belgian universities offer a variety of options to explore. The right choice
              depends on your academic background, preferred course, language requirements, budget, and
              future plans.
              <br />
              Planning to study in Belgium? A reliable Belgium Study Abroad Consultancy can help you
              shortlist suitable universities, understand admission requirements, prepare applications, and
              navigate the student visa process. With support from experienced Study Abroad Consultancy
              professionals, you can make informed decisions and move closer to your European education
              goals.
              <br />
              Helping students achieve their dream of studying in Belgium with expert guidance on university admissions, student visas, scholarships, and career opportunities.
            </p>
          </div>
          </div>
          <div className="flex justify-end items-end">
              <Link href="/study/programmes" className="text-blue-500 font-roboto hover:underline">Explore programmes <FaArrowRightLong className="inline-block"/></Link>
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