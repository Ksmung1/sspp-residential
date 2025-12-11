import { BookOpen, GraduationCap, Calendar, Users, FileText, ShieldCheck } from 'lucide-react';
import axiosInstance from '../../api';
import { useEffect, useState } from 'react';

const Academic = () => {
  const [facultyMembers, setFacultyMembers] = useState(
      [{
        name: "Sir. P",
        position: "Principal",
        image: "https://i.pinimg.com/736x/36/32/39/363239ad815ea1bc2c059cfcd124437d.jpg",
      }]
  )
  const programs = [
    {
      title: 'Science Stream',
      description: 'Comprehensive science curriculum covering Physics, Chemistry, Biology, and Mathematics.',
      subjects: ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'English'],
    },
    {
      title: 'Commerce Stream',
      description: 'Business-focused program designed for future entrepreneurs and business leaders.',
      subjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics', 'English'],
    },
    {
      title: 'Arts Stream',
      description: 'Creative and humanities program fostering critical thinking and expression.',
      subjects: ['History', 'Political Science', 'Geography', 'Psychology', 'English'],
    },
  ];

  const features = [
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: 'Comprehensive Curriculum',
      description: 'Well-structured curriculum aligned with educational standards',
    },
    {
      icon: <GraduationCap className="w-5 h-5" />,
      title: 'Expert Faculty',
      description: 'Experienced teachers dedicated to student success',
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      title: 'Regular Assessments',
      description: 'Continuous evaluation to track student progress',
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: 'Small Class Sizes',
      description: 'Personalized attention for every student',
    },
  ];

  const policies = [
    {
      icon: <FileText className="w-5 h-5" />,
      title: "Grading Policy",
      description:
        "Clear assessment criteria outlining how student performance is evaluated across assignments, exams, and projects.",
    },
    {
      icon: <GraduationCap className="w-5 h-5" />,
      title: "Homework Expectations",
      description:
        "Guidelines on daily and weekly homework to reinforce classroom learning and build strong study habits.",
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      title: "Attendance Requirements",
      description:
        "Students must complete at least 60% attendance in the academic year to be promoted to the next class",
    },
    {
      icon: <ShieldCheck className="w-5 h-5" />,
      title: "Student Conduct Guidelines",
      description:
        "Clear expectations for student behavior to maintain a respectful, safe, and supportive school community.",
    }

  ];

  useEffect(() => {
    (async () => {
      try {
        const res = await axiosInstance.get("/api/faculty-members");
        setFacultyMembers(res.data);
      } catch (err) {
        console.log(err);
      }
    })();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-[#154D88] py-10 md:py-24">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-20">
          <h1 className="text-2xl md:text-6xl font-light mb-6 text-white">Academic Programs</h1>
          <p className="text-xs md:text-xl text-gray-300 font-light">
            Explore our comprehensive academic offerings
          </p>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-24 bg-white">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-20">
          <h2 className="text-3xl font-light mb-16 text-left text-black">
            Our Academic Streams
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {programs.map((program, index) => (
              <div key={index} className="border-b border-gray-200 pb-8">
                <h3 className="text-2xl font-medium mb-4 text-black">{program.title}</h3>
                <p className="text-gray-500 mb-6 text-sm leading-relaxed">{program.description}</p>
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-medium mb-4 text-black text-sm uppercase tracking-wide">Core Subjects</h4>
                  <ul className="space-y-2">
                    {program.subjects.map((subject, idx) => (
                      <li key={idx} className="text-gray-600 text-sm flex items-center">
                        <span className="w-1 h-1 bg-black rounded-full mr-3"></span>
                        {subject}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Section */}
      <section className="py-24 bg-gray-50">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-20">
          <h2 className="text-3xl font-light mb-16 text-center text-black">
            Academic Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index}>
                <div className="mb-4 text-black">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-medium mb-2 text-black">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calendar Section */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-20">
          <h2 className="text-3xl font-light mb-12 text-center text-black">
            Academic Calendar
          </h2>
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-gray-200">
              <span className="font-medium text-black">Academic Year</span>
              <span className="text-gray-500">2024-2025</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-200">
              <span className="font-medium text-black">First Term</span>
              <span className="text-gray-500">April - September</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-200">
              <span className="font-medium text-black">Second Term</span>
              <span className="text-gray-500">October - March</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-medium text-black">Examinations</span>
              <span className="text-gray-500">Quarterly & Annual</span>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="py-24 bg-white">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-20">
          <h2 className="text-3xl font-light mb-12 text-center text-black">
            Faculty Members
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {facultyMembers.map((member) => (
              <div
                key={member.name}
                className="bg- overflow-hidden shadow-sm hover:shadow-md transition duration-200"
              >
              <div className="overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-40 object-cover object-top transition-transform duration-300 ease-out hover:scale-105"
                  />
              </div>


                <div className="p-3 text-center">
                  <h3 className="text-sm font-semibold text-black">
                    {member.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {member.position}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Policies Section */}
      <section className="py-24 bg-gray-50">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-20">
          <h2 className="text-3xl font-light mb-16 text-center text-black">
            Academic Policies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {policies.map((policies, index) => (
              <div key={index}>
                <div className="mb-4 text-black">
                  {policies.icon}
                </div>
                <h3 className="text-lg font-medium mb-2 text-black">{policies.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{policies.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academic;
