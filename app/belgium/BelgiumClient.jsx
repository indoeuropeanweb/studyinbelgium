import Breadcrumb from '../components/Breadcrumb'
import Image from 'next/image'
import { IoIosArrowForward } from "react-icons/io";
import Link from 'next/link';
import { FaArrowRightLong } from 'react-icons/fa6';

const LithuaniaClient = () => {
  return (
    <>
         <Breadcrumb heading={"Cost of Studying in Finland for Indian Students"}/>
         <div className='py-5 px-5'>
               <h2 className='font-aino text-2xl md:text-4xl'>Study in Belgium – Experience Quality European Education and Global Opportunities</h2>
               <p className='text-justify font-roboto text-lg mt-3'>Belgium is an excellent destination for Indian students looking to pursue higher education in
                  Europe. With internationally recognised universities, diverse academic programmes, modern
                  learning facilities, and a multicultural environment, the country offers valuable opportunities for
                  international education and career development.
                  <br />
                  <br />
                  Students planning to study in Belgium can explore Bachelor's, Master's, and PhD programmes
                  in fields such as Business Management, Engineering, Information Technology, Healthcare,
                  Science, and Finance. Many Belgian universities also offer English-taught programmes, making
                  the country an attractive option for international students.
                  <br />
                  <br />
                  From quality education and international exposure to student work opportunities and access to
                  the European environment, Belgium offers a rewarding academic experience for students
                  planning their future abroad.</p>
              <div className='mt-10'>
                <h2 className='font-roboto text-xl lg:text-2xl font-semibold text-gray-500'>Benefits of Studying in Belgium for Indian Students</h2>
                <h4 className=' text-base lg:text-lg font-roboto mt-3'>Studying in Belgium offers several advantages beyond academic qualifications:</h4>
                <div className='grid grid-cols-1 md:grid-cols-2 justify-center mt-4 gap-3'>
                      <ul className='mt-3 space-y-3'>
                         <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Quality Higher Education:</b> Belgium is home to internationally recognised universities
                          and higher education institutions offering academic and research-focused programmes
                          across various disciplines.</li>
                         <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>English-Taught Programmes:</b> International students can explore several programmes
                          taught in English, particularly at postgraduate level, without necessarily needing prior
                          knowledge of Dutch, French, or German.</li>
                         <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Multicultural Learning Environment:</b> Belgium welcomes students from different
                          countries, creating an international academic atmosphere where students can develop
                          global connections and cultural understanding.</li>
                         <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Diverse Course Options:</b> From Business and Management to Engineering, Computer
                          Science, Healthcare, and Social Sciences, students can choose programmes that match
                          their interests and career ambitions.</li>
                      </ul>
                   <Image className="h-auto w-auto rounded-md" src="/images/finland/study-in-finland.webp" width={300} height={500} alt="study abroad lithuania" />
                 </div>
                 <div className=''>
                  <ul className='mt-3 space-y-3'>
                         <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>European Exposure:</b> Belgium&#39;s central location provides opportunities to experience
                          different European cultures and travel to neighbouring countries during your studies.</li>
                         <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Part-Time Work Opportunities:</b> Eligible non-EU graduates may apply for an extension of
                          stay for up to 12 months to search for employment or establish a business.</li>
                         <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Student-Friendly Cities:</b> Cities such as Brussels, Leuven, Ghent, and Antwerp offer
                          diverse student communities, educational facilities, and cultural experiences.</li>
                        {/* <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block'/>&nbsp;<b>Global exposure:</b> Studying in Lithuania gives you permission to make
                           connections with other students from other countries and allows you to interact
                           with them from a global perspective.</li> */}
                  </ul>
                 </div>
               </div>
               <div className='my-10'>
                      <h2 className='font-roboto text-xl md:text-2xl mt-5 font-semibold text-gray-500'>What Makes Our Guidance Helpful?</h2>
                      <p className='font-roboto text-md lg:text-base mt-3'>Planning to study in another country involves several important decisions, from selecting the
                        right university to completing admission and visa formalities. Experienced Belgium Study
                        Abroad Consultants can help students understand their options and prepare for each stage of
                        the application process.</p>
                      {/* <h4 className='text-lg md:text-xl font-roboto mt-5'>What makes us different?</h4> */}
                      <ul className='space-y-3 mt-3'>
                          <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Personalised Career Counselling:</b> Every student has different academic qualifications
                            and career goals. Our counsellors help identify suitable study options based on
                            individual interests and future ambitions.</li>
                          <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>University and Course Selection:</b> Explore suitable Belgian universities and
                            programmes by comparing course structures, admission requirements, and available
                            study options.</li>
                          <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Admission Application Assistance:</b> Get guidance on application forms, academic
                            documents, university requirements, and application deadlines.</li>
                          <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Belgium Student Visa Guidance:</b>Understand the student visa process, required
                            documents, financial requirements, and important application procedures.</li>
                          <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Scholarship and Financial Guidance:</b> Explore available scholarship opportunities,
                           tuition fee structures, and estimated living expenses to plan your education budget.</li>
                          <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>English Language Test Preparation:</b> Get guidance on IELTS, PTE Academic,
                            Duolingo English Test, and other accepted English proficiency requirements, depending
                            on the selected university.</li>
                          <li className='font-roboto text-justify'><IoIosArrowForward className='size-6 inline-block text-primary'/>&nbsp;<b>Pre-Departure Assistance::</b> Prepare for your move to Belgium with guidance on
                            accommodation, travel arrangements, documentation, and student life.</li>
                      </ul>
                      <p className='mt-5 text-justify'>Belgium offers international students the opportunity to experience quality education, discover
                        new academic possibilities, and build valuable international connections. Whether you are
                        planning a Bachelor's degree after Class 12 or looking to pursue a specialised Master's
                        programme, choosing the right university and course is an important first step.
                        <br /> <br />
                        Connect with experienced Study in Belgium Consultants to explore suitable universities,
                        understand admission requirements, and plan your application with confidence.
                        Take the next step towards your European education goals with professional guidance from our
                        Study Abroad Consultants.
                      </p>
               </div>
               <div className="flex justify-end items-end">
                  <Link href="/belgium/state" className="text-blue-500 font-roboto hover:underline">Read about state <FaArrowRightLong className="inline-block"/></Link>
               </div>
         </div>
      </>
  )
}

export default LithuaniaClient