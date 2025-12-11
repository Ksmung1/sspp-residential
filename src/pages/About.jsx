import { Target, Eye, Award } from "lucide-react";
import mission from "../assets/mission.jpg"
const About = () => {
  const values = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Our Mission",
      description:
        "The mission of the school is to cater a maximum number of children to be a beneficiary of the programme as inclusive and fair as possible. We pledged to give a quality and holistic education to the students admitted in our institution.",
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: "Our Vision",
      description:
        "To be a leading educational institution recognized for academic excellence and character development.",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Our Values",
      description:
        "Integrity, Excellence, Respect, Innovation, and Community Service guide everything we do.",
    },
  ];

  const management = "https://www.ssppresidentialschool.org/wp-content/uploads/2023/06/Bot00701.jpg"

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-[#154D88] py-10 md:py-24">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-20">
          <h1 className="text-2xl md:text-6xl font-light mb-1 lg:mb-6 text-white">
            About Us
          </h1>
          <p className="text-xs md:text-lg text-gray-300 font-light">
            Learn more about SSPP High School and our commitment to education
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 md:py-24 bg-gray-50">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h2 className="text-3xl font-light mb-8 text-black">Our Story</h2>
              <div className="space-y-6 text-gray-600 text-justify leading-relaxed">
                <p>
                  SSPP Residential School is an English medium school which was
                  established in the year 1998. Upon its inception, the school
                  was set up with the aim of attending the educational needs of
                  the children who were severely affected by the ethnic clash
                  that happened in 1997 in Churachandpur district. The school,
                  in its present state, serves disadvantaged and poor students
                  with no relatives in and nearby the town in its residential
                  educational programme. The school provides free and quality
                  education, free uniforms and books which is sponsored by the
                  Ministry of Social Justice & Empowerment and Ministry of
                  Tribal Affairs, Government of India. The school is fully
                  funded and does not require payment of fees. It also has
                  adequate teaching aids to assist teachers in facilitating
                  education
                </p>

                <p>
                  With a dedicated team of educators, modern facilities, and a
                  comprehensive curriculum, we strive to make learning an
                  engaging and transformative experience.
                </p>
              </div>
            </div>
            <div className="bg-gray-100  flex items-center justify-center">
              <img src={mission} alt="story-image" className="h-"/>
            </div>
          </div>

          {/* Values Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
            {values.map((value, index) => (
              <div key={index}>
                <div className="mb-6 text-black">{value.icon}</div>
                <h3 className="text-xl font-medium mb-3 text-black">
                  {value.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>

          {/* Management */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
               <div className="bg-gray-100 h-96 flex items-center justify-center">
              <img src={management} alt="managements" className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="text-3xl font-light mb-8 text-black">Our Management</h2>
              <div className="space-y-6 text-gray-600 text-justify leading-relaxed">
                <p>
                  The school is managed by a committee known as ‘School Managing Committee’ set up by the GHQ Executive Committee for a term of two years. The School Management Committee comprises Chairman, Secretary, Finance Secretary and four other members with the President and General Secretary of SSPP GHQ as Ex-officio members. It is responsible for catering to the overall governance of the school and deals directly with the funding agency. The Committee looks after the financial and administrative matters of the school and is mandated to submit annual reports to the Government i.e., the funding agency. Internally, the Committee is accountable to the Standing Committee which may require its activity and financial reports as deemed necessary.
                </p>

                <p>
                  With a dedicated team of educators, modern facilities, and a
                  comprehensive curriculum, we strive to make learning an
                  engaging and transformative experience.
                </p>
              </div>
            </div>
           
          </div>
        </div>

     
      </section>

      {/* Achievements Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-20">
          <h2 className="text-3xl font-light text-center mb-16 text-black">
            Our Achievements
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-light text-black mb-3">95%</div>
              <div className="text-gray-500 text-xs md:text-sm uppercase tracking-wide">
                Pass Rate
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-light text-black mb-3">50+</div>
              <div className="text-gray-500 text-xs md:text-sm uppercase tracking-wide">
                Awards Won
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-light text-black mb-3">4+</div>
              <div className="text-gray-500 text-xs md:text-sm uppercase tracking-wide">
                Sports Teams
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-light text-black mb-3">10</div>
              <div className="text-gray-500 text-xs md:text-sm uppercase tracking-wide">
                Clubs & Societies
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
