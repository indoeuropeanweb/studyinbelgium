import Breadcrumb from '../components/Breadcrumb'
import Image from 'next/image'
import { IoIosArrowForward } from "react-icons/io";
import Link from 'next/link';
import { FaArrowRightLong } from 'react-icons/fa6';

const StudyClient = () => {
  return (
    <>
         <Breadcrumb heading={"Make Your Mark in Europe with a Degree from Belgium"}/>
         <div className='py-5 px-5'>
               <h2 className='font-aino text-2xl md:text-4xl'>Why Study in Belgium?</h2>
               <p className='text-justify font-roboto text-md lg:text-base mt-3'>Belgium has become an attractive study destination for international students looking for quality education, internationally recognised degrees, and global career exposure. With reputed universities, English-taught programmes, and a multicultural learning environment, Belgium offers students the opportunity to gain valuable European qualifications.</p>
              <p className='text-justify font-roboto text-md lg:text-base mt-3'>Whether you plan to pursue a Bachelor's, Master's, or PhD degree, Belgium provides diverse academic options across business, engineering, technology, healthcare, management, and other fields. Its location in the heart of Europe also offers opportunities to experience different cultures and international perspectives.</p>
              <div className='mt-5'>
                <h4 className='text-xl md:text-2xl font-roboto text-gray-500'>What Makes Belgium an Attractive Study Destination? </h4>
                <p className='text-justify font-roboto text-md lg:text-base mt-2'>Students choose Belgium for its combination of academic quality, international exposure, and European opportunities.</p>
                <div className='grid grid-cols-1 md:grid-cols-2 justify-center mt-4 gap-3'>
                      <ul className='mt-3 space-y-3'>
                         <li className='font-roboto text-justify text-md lg:text-base'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Member of the European Union and Schengen Area</li>
                         <li className='font-roboto text-justify text-md lg:text-base'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Internationally recognised higher education qualifications</li>
                         <li className='font-roboto text-justify text-md lg:text-base'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;English-taught programmes across various academic fields</li>
                         <li className='font-roboto text-justify text-md lg:text-base'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Reputed universities and universities of applied sciences</li>
                         <li className='font-roboto text-justify text-md lg:text-base'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Opportunities for research, innovation, and practical learning</li>
                         <li className='font-roboto text-justify text-md lg:text-base'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Multicultural campuses and international student communities</li>
                         <li className='font-roboto text-justify text-md lg:text-base'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Access to European business and professional networks</li>
                         <li className='font-roboto text-justify text-md lg:text-base'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Diverse academic options across Bachelor's, Master's, and PhD levels</li>
                      </ul>
                   <Image className="h-auto w-auto rounded-md" src="/images/study/study.webp" width={400} height={250} alt="study abroad Belgium" />
                 </div>
                 <div className=''>
                  <ul className='mt-3 space-y-3'>
                         {/* <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block'/>&nbsp;International students have a variety of <Link className='font-semibold hover:underline' href='/study/bachelors'>Bachelor's</Link>, <Link className='font-semibold hover:underline' href='/study/masters'>Master's</Link>, and <Link className='font-semibold hover:underline' href='/study/phd'>PhD</Link> programs to choose from.</li>
                         <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block'/>&nbsp;<Link className='font-semibold hover:underline' href='/study/admission'>Admission process</Link> is straightforward with various intakes and flexible study modes.</li>
                         <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<Link className='font-semibold hover:underline' href='/study/visa-and-residence-permit'>Student-friendly visa process</Link> for Indian students intending to study in Lithuania</li>
                         <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Great research, internship, and career development opportunities in academics</li> */}
                         <li className='font-roboto text-justify text-md lg:text-base'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;Opportunities to explore different European countries</li>
                         <li className='font-roboto text-justify text-md lg:text-base'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;A mix of modern infrastructure, rich culture, and student-friendly cities</li>
                  </ul>
                 </div>
               </div>
               <div className='mt-5'>
                      <h2 className='font-roboto text-xl md:text-2xl my-5 text-gray-500'>Why Study at Universities in Belgium?</h2>
                      <p className='font-inter text-base'>Belgian universities offer a learning environment that combines academic knowledge, research, and practical experience. Students can choose from different institutions and programmes based on their educational background and career interests.</p>
                      <ul className='space-y-3 mt-5'>
                          <li className='font-roboto text-justify'>
                           <h5 className='font-semibold font-roboto text-md lg:text-base'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;&nbsp;Internationally Recognised Education</h5>
                           <p className='font-roboto text-md lg:text-base mt-2'>Belgian higher education institutions follow established European academic frameworks. Students can pursue recognised qualifications that support further education and professional opportunities internationally.</p>
                          </li>
                          <li className='font-roboto text-justify'>
                           <h5 className='font-semibold font-roboto text-md lg:text-base'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;&nbsp;Diverse Study Programmes</h5>
                           <p className='font-roboto text-md lg:text-base mt-2'>Universities in Belgium offer programmes in fields such as business, engineering, information technology, sciences, healthcare, and social sciences. Students can explore English-taught options, particularly at postgraduate level.</p>
                          </li>
                          <li className='font-roboto text-justify'>
                           <h5 className='font-semibold font-roboto text-md lg:text-base'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;&nbsp;International Student Experience</h5>
                           <p className='font-roboto text-md lg:text-base mt-2'>Belgium welcomes students from different countries, creating a multicultural academic environment. Studying alongside international classmates helps students develop communication skills and a broader global perspective.</p>
                          </li>
                          <li className='font-roboto text-justify'>
                           <h5 className='font-semibold font-roboto text-md lg:text-base'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;&nbsp;Research and Practical Learning</h5>
                           <p className='font-roboto text-md lg:text-base mt-2'>Belgian institutions place importance on research, innovation, and academic development. Students can benefit from modern learning facilities, research opportunities, and industry-related exposure, depending on their programme.</p>
                          </li>
                      </ul>
               </div>
               <div className='my-5'>
                    <h2 className='text-xl md:text-2xl font-roboto text-gray-500'>Build Your Future in Europe</h2>
                    <p className='text-md lg:text-base font-roboto mt-2'>Studying in Belgium is more than earning a degree. It is an opportunity to develop professional skills, experience a multicultural environment, and gain international exposure. With diverse academic programmes, established industries, and strong connections across Europe, Belgium can be a valuable destination for students planning their future careers.</p>
                    <p className='text-md lg:text-base font-roboto mt-2'>With guidance from experienced Belgium Study Abroad Consultants, students can explore suitable universities, shortlist programmes, understand admission requirements, and prepare for their education journey.</p>
                    <p className='font-semibold text-md lg:text-base font-roboto mt-2'>Helping students achieve their dream of <Link className='font-semibold hover:underline' href="https://indoeuropean.in/destinations/study-in-europe">Study in Belgium</Link> with expert guidance on university admissions, student visas, scholarships, and career opportunities.</p>
               </div>
                <div className="flex justify-end items-end">
                  <Link href="/study/universities" className="text-blue-500 font-roboto hover:underline">Read about Universities <FaArrowRightLong className="inline-block"/></Link>
               </div>
         </div>
      </>
  )
}

export default StudyClient