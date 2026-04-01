import user1 from '../assets/users/user-1.jpg'
import user2 from '../assets/users/user-2.jpg'
import user3 from '../assets/users/user-3.jpg'
import user4 from '../assets/users/user-4.jpg'

import course1 from '../assets/courses/image-1.png'
import course2 from '../assets/courses/image-2.png'
import course3 from '../assets/courses/image-3.png'
import course4 from '../assets/courses/image-4.png'
import course5 from '../assets/courses/image-5.png'
import course6 from '../assets/courses/image-6.png'
import course7 from '../assets/courses/image-7.png'
import course8 from '../assets/courses/image-8.png'
import course9 from '../assets/courses/image-9.png'
import course10 from '../assets/courses/image-10.png'
import course11 from '../assets/courses/image-11.png'
import course12 from '../assets/courses/image-12.png'
import course13 from '../assets/courses/image-13.png'
import course14 from '../assets/courses/image-14.png'
import course15 from '../assets/courses/image-15.png'
import course16 from '../assets/courses/image-16.png'
import course17 from '../assets/courses/image-17.png'
import course18 from '../assets/courses/image-18.png'
import course19 from '../assets/courses/image-19.png'
import course20 from '../assets/courses/image-20.png'

export let avatar_user = [
  { 
    image: user1, // استخدام المتغير مباشرة
    name: "Ahmed Khalil",
    years: 7,
    job_title: "Senior Product Designer"
  },   
  { 
    image: user2, 
    name: "Aya eyad",
    years: 5,
    job_title: "Head of Marketing"
  }, 
  { 
    image: user3, 
    name: "Mohamed Khalid",
    years: 6,
    job_title: "Lead Developer"
  },   
  { 
    image: user4, 
    name: "Sara Ali",
    years: 3,
    job_title: "UI/UX Designer"
  },   
]

export const Courses = [
  {
    id: 1,
    image: course1,
    avatar: avatar_user[0],
    course_title: "UI_UX Fundamentals",
    category: "design_courses",
    lessons: 12,
    students: 120,
    stars: 5,
    price: 55,
  },
  {
    id: 2,
    image: course2,
    avatar: avatar_user[1],
    course_title: "Motion Graphic",
    category: "design_courses",
    lessons: 15,
    students: 85,
    stars: 4,
    price: 65,
  },
  {
    id: 3,
    image: course3,
    avatar: avatar_user[2],
    course_title: "Graphic Design",
    category: "design_courses",
    lessons: 20,
    students: 200,
    stars: 5,
    price: 45,
  },
  {
    id: 4,
    image: course4,
    avatar: avatar_user[3],
    course_title: "Video montage",
    category: "design_courses",
    lessons: 10,
    students: 50,
    stars: 4,
    price: 40,
  },
  {
    id: 5,
    image: course9,
    avatar: avatar_user[0],
    course_title: "React.js Essentials",
    category: "web-development",
    lessons: 25,
    students: 300,
    stars: 5,
    price: 80,
  },
  {
    id: 6,
    image: course10,
    avatar: avatar_user[1],
    course_title: "Full-Stack Development",
    category: "web-development",
    lessons: 18,
    students: 150,
    stars: 4,
    price: 75,
  },
  {
    id: 7,
    image: course11,
    avatar: avatar_user[2],
    course_title: "Database Management",
    category: "web-development",
    lessons: 30,
    students: 450,
    stars: 5,
    price: 90,
  },
  {
    id: 8,
    image: course12,
    avatar: avatar_user[3],
    course_title: "Front-End Development",
    category: "web-development",
    lessons: 45,
    students: 600,
    stars: 5,
    price: 120,
  },
  {
    id: 9,
    image: course5,
    avatar: avatar_user[0],
    course_title: "Digital Marketing",
    category: "marketing",
    lessons: 14,
    students: 95,
    stars: 4,
    price: 35,
  },
  {
    id: 10,
    image: course6,
    avatar: avatar_user[1],
    course_title: "Social Media Marketing",
    category: "marketing",
    lessons: 8,
    students: 110,
    stars: 4,
    price: 30,
  },
  {
    id: 11,
    image: course7,
    avatar: avatar_user[2],
    course_title: "Content Marketing",
    category: "marketing",
    lessons: 16,
    students: 210,
    stars: 5,
    price: 50,
  },
  {
    id: 12,
    image: course8,
    avatar: avatar_user[3],
    course_title: "Google Ads & Analytics",
    category: "marketing",
    lessons: 10,
    students: 75,
    stars: 3,
    price: 25,
  },
  {
    id: 13,
    image: course13,
    avatar: avatar_user[0],
    course_title: "Ethical Hacking",
    category: "cyber-security",
    lessons: 22,
    students: 130,
    stars: 5,
    price: 110,
  },
  {
    id: 14,
    image: course14,
    avatar: avatar_user[1],
    course_title: "Network Security",
    category: "cyber-security",
    lessons: 40,
    students: 500,
    stars: 5,
    price: 150,
  },
  {
    id: 15,
    image: course15,
    avatar: avatar_user[2],
    course_title: "Cyber Security for Web",
    category: "cyber-security",
    lessons: 12,
    students: 90,
    stars: 4,
    price: 45,
  },
  {
    id: 16,
    image: course16,
    avatar: avatar_user[3],
    course_title: "Cyber Security Basic",
    category: "cyber-security",
    lessons: 18,
    students: 65,
    stars: 4,
    price: 70,
  },
  {
    id: 17,
    image: course17,
    avatar: avatar_user[0],
    course_title: "Content Writing Basic",
    category: "content-writing",
    lessons: 18,
    students: 65,
    stars: 4,
    price: 70,
  },
  {
    id: 18,
    image: course18,
    avatar: avatar_user[1],
    course_title: "SEO Writing",
    category: "content-writing",
    lessons: 18,
    students: 65,
    stars: 4,
    price: 70,
  },
  {
    id: 19,
    image: course19,
    avatar: avatar_user[2],
    course_title: "Blog & Article Writing",
    category: "content-writing",
    lessons: 18,
    students: 65,
    stars: 4,
    price: 70,
  },
  {
    id: 20, // كان مكرر 19 عندك
    image: course20,
    avatar: avatar_user[3],
    course_title: "Copywriting Marketing",
    category: "content-writing",
    lessons: 18,
    students: 65,
    stars: 4,
    price: 70,
  },
];