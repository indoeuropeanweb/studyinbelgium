import React from 'react'
import Breadcrumb from '../components/Breadcrumb';
import { IoIosArrowForward } from "react-icons/io";
import Image from "next/image";
import Link from 'next/link';
import { FaArrowRightLong } from 'react-icons/fa6';

const LivingClient = () => {
  return (
    <>
        <Breadcrumb heading={"Start by selecting a university and programme that match your academic background, interests, and future career goals. Belgium offers courses in Business, Engineering, Information Technology, Healthcare, Finance, Management, and many other fields"}/>
        <div className='px-5 py-10'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-5 justify-center items-center'>
            <div>
          <h2 className='text-2xl md:text-4xl font-aino'>Living in Belgium</h2>
          <p className='text-md font-roboto mt-3'>
            Start by selecting a university and programme that match your academic background, interests, and future career goals. Belgium offers courses in Business, Engineering, Information Technology, Healthcare, Finance, Management, and many other fields
            <br />
            <br />
            Start by selecting a university and programme that match your academic background, interests, and future career goals. Belgium offers courses in Business, Engineering, Information Technology, Healthcare, Finance, Management, and many other fields
            <br />
            <br />
            Start by selecting a university and programme that match your academic background, interests, and future career goals. Belgium offers courses in Business, Engineering, Information Technology, Healthcare, Finance, Management, and many other fields
          </p>
            </div>
            <div className=''>
              <Image className='rounded-md' width={420} height={320} src="/images/living/living.webp" alt="living in finland for indian students" />
            </div>
            </div>
            <div className='mt-5'>
              <h4 className='font-roboto text-xl md:text-2xl'>Life as an International Student in Belgium</h4>
              <p className='text-md font-inter mt-3'>Student life in Belgium brings together academic learning, cultural experiences, and personal growth. Universities offer opportunities to meet students from different countries, participate in campus activities, and become part of an international community.</p>
              <p className='text-inter text-md mt-2'>Students can take part in:</p>
              <ul className='mt-3'>
                <li className='text-inter text-md'><IoIosArrowForward className='inline-block size-6 text-primary'/>&nbsp;University orientation programmes</li>
                <li className='text-inter text-md'><IoIosArrowForward className='inline-block size-6 text-primary'/>&nbsp;Cultural festivals and international events</li>
                <li className='text-inter text-md'><IoIosArrowForward className='inline-block size-6 text-primary'/>&nbsp;Student clubs and organisations</li>
                <li className='text-inter text-md'><IoIosArrowForward className='inline-block size-6 text-primary'/>&nbsp;Workshops and career development activities</li>
                <li className='text-inter text-md'><IoIosArrowForward className='inline-block size-6 text-primary'/>&nbsp;Sports and recreational programmes</li>
                <li className='text-inter text-md'><IoIosArrowForward className='inline-block size-6 text-primary'/>&nbsp;Networking and social events</li>
              </ul>
              <p className='text-inter text-md mt-2'>These experiences help students build friendships, develop new skills, and enjoy a balanced university lifestyle.</p>
            </div>
            <div className='mt-5'>
              <h4 className='font-roboto text-xl md:text-2xl'>Comfortable and Student-Friendly Environment</h4>
              <p className="font-roboto text-md lg:text-base text-justify">Belgium offers well-developed public transport, modern healthcare facilities, libraries, shopping areas, and recreational spaces. Students can choose between university residences, private student rooms (often called kot), shared apartments, and studios, depending on their budget and preferences.</p>
              <p className="font-roboto text-md lg:text-base text-justify">The cost of living depends on the city, accommodation, and personal lifestyle. Students in Flanders and Brussels can generally budget around €800–€1,000 per month, while expenses in French-speaking Belgium may be around €1,000–€1,300 per month. These are indicative estimates and may change with individual circumstances.</p>
              <p className="font-roboto text-md lg:text-base text-justify">With its international atmosphere, convenient facilities, and diverse cultural experiences, Belgium gives students an opportunity to enjoy life beyond the classroom.</p>
              <p className="font-roboto text-md lg:text-base text-justify">Planning to make Belgium your next study destination? Experienced Belgium Study Abroad Consultants can help you explore universities, understand accommodation options, and prepare for student life abroad. With the right Belgium Study Abroad Consultancy, you can plan your move with greater confidence.</p>
              <p className="font-roboto text-md lg:text-base text-justify">Helping students achieve their dream of studying in Belgium with expert guidance on university admissions, student visas, scholarships, and career opportunities through trusted Study Abroad Consultancy support.</p>
            </div>
            <div className="flex justify-end items-end">
               <Link href="/living/accommodation" className="text-blue-500 font-roboto hover:underline">Read Accommodation <FaArrowRightLong className="inline-block"/></Link>
            </div>
        </div>
    </>
  )
}

export default LivingClient