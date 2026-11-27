import Breadcrumb from '@/app/components/Breadcrumb';
import Link from 'next/link';
import { FaArrowRightLong } from 'react-icons/fa6';

export const metadata = {
  title: "Language in Finland: Official Languages, Finnish & Swedish",
  description: "Discover the language in Finland, including Finnish, Swedish and English. Explore official languages, regional dialects and language use for international students.",
  keywords: [
      "language in Finland",
      "languages spoken in Finland",
      "official languages of Finland",
      "Finnish language",
      "Swedish language in Finland",
      "English in Finland",
      "Finland language for international students",
      "Finland native language",
      "Finnish culture and language",
      "learning Finnish language",
      "languages in Finland for students"
  ],
  alternates: {
    canonical:"https://www.studyinfinland.in/finland/language/"
  },
  robots: {
    index: true,
    follow: true,
  },
    openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.studyinfinland.in/finland/language/",
    siteName: "Study in finland",
    title:
      "Language in Finland: Official Languages, Finnish & Swedish",
    description:
      "Discover the language in Finland, including Finnish, Swedish and English. Explore official languages, regional dialects and language use for international students.",
    images: [
      {
        url: "https://www.studyinfinland.in/images/logos/logo.png",
        alt: "finland Language",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Language in Finland: Official Languages, Finnish & Swedish",
    description:
      "Discover the language in Finland, including Finnish, Swedish and English. Explore official languages, regional dialects and language use for international students.",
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
      name: "Language in Finland: Official Languages, Finnish & Swedish",
      url: "https://www.studyinfinland.in",
      logo: {
        "@type": "ImageObject",
        url: "https://www.studyinfinland.in/wp-content/uploads/logo.png",
      },
    },
    {
      "@type": "WebPage",
      "@id":
        "https://www.studyinfinland.in/finland/language/#webpage",
      url: "https://www.studyinfinland.in/finland/language/",
      name: "Language in Finland: Official Languages, Finnish & Swedish",
      description:
        "Discover the language in Finland, including Finnish, Swedish and English. Explore official languages, regional dialects and language use for international students.",
      isPartOf: {
        "@id": "https://www.studyinfinland.in/#website",
      },
      breadcrumb: {
        "@id":
          "https://www.studyinfinland.in/finland/language/#breadcrumb",
      },
      about: {
        "@id":
          "https://www.studyinfinland.in/finland/language/#country",
      },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://www.studyinfinland.in/finland/language/#breadcrumb",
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
          name: "finland",
          item: "https://www.studyinfinland.in/finland/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Language",
          item: "https://www.studyinfinland.in/finland/language/",
        },
      ],
    },
  ],
};

  return (
    <>
      <Breadcrumb heading={"Belgium is a Multilingual Country Offering a Student-Friendly Environment."} />
      <div className='px-5 py-5'>
        <h2 className='text-2xl md:text-4xl font-aino'>Language in Belgium</h2>
        <div className=''>
        <p className='text-md lg:text-base font-roboto mt-3 text-justify'>
          Belgium has a rich linguistic heritage, with three official languages: Dutch, French, and German.
          These languages play an important role in the country's culture, education, and everyday
          communication. Dutch is mainly spoken in Flanders, French in Wallonia, while Brussels uses
          both Dutch and French. German is spoken in a small eastern part of the country.
        </p>
        <p className="text-md lg:text-base font-roboto mt-3 text-justify">Indian students generally find it easier to communicate in international academic environments,
          as English is widely used in universities and major cities. Many Belgian universities offer
          English-taught programmes, allowing students to pursue higher education without having prior
          knowledge of Dutch, French, or German. Students planning to study in Belgium can also learn
          a local language to experience Belgian culture and improve their everyday communication.</p>
        <p className='text-md lg:text-base font-roboto mt-3 text-justify'>Helping students achieve their dream of studying in Belgium with expert guidance on university admissions, student visas, scholarships, and career opportunities.</p>
        </div>
        <div className="flex justify-end items-end mt-5">
            <Link href="/study" className="text-blue-500 font-roboto hover:underline">Read about study <FaArrowRightLong className="inline-block"/></Link>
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