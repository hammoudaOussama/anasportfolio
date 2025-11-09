'use client';
import { Phone , Mail} from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 bg-gray-800/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-blue-400">Who I Am</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
               I'm Anas Maqboul, a dedicated fitness trainer and coach with over 10 years of experience in helping individuals achieve their health and fitness goals. My passion lies in creating personalized training programs and nutrition plans that empower my clients to transform their lives and embrace a healthier lifestyle.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                Throughout my career, I've had the privilege of working with a diverse range of clients, from beginners taking their first steps into fitness to seasoned athletes looking to optimize their performance. I believe that fitness is not just about physical strength but also about mental resilience and overall well-being.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                My approach to training is holistic and client-centered. I take the time to understand each individual's unique needs, goals, and challenges, allowing me to design effective and sustainable fitness solutions. Whether it's weight loss, muscle gain, or improving athletic performance, I am committed to guiding my clients every step of the way.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Outside of training sessions, I stay updated with the latest fitness trends and research to ensure that my clients receive the best possible guidance. I am also a firm believer in the power of community and support, fostering a motivating environment where clients can thrive together.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-6 py-6">
              <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                <div className="text-2xl font-bold text-blue-400 mb-1">50+</div>
                <div className="text-gray-400 text-sm">Satisfied Customers</div>
              </div>
              <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                <div className="text-2xl font-bold text-purple-400 mb-1">10+</div>
                <div className="text-gray-400 text-sm">Years Experience</div>
              </div>
            </div>

            
            {/* Actions */}
            <div className="flex flex-wrap gap-4 items-center">

            {/* Social Links */}
              <div className="flex space-x-3">
                <a
                  href="https://wa.me/+212684815450"
                  className="p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-all duration-300 transform hover:scale-110"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Whatsapp"
                >
                  <Phone size={20} />
                </a>
               
                <a
                  href="mailto:anassmaqboul06@gmail.com"
                  className="p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-all duration-300 transform hover:scale-110"
                  aria-label="Send Email"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Optional: Image or illustration */}
          <div className="flex justify-center">
            <img
              src="/images/profile.jpg"
              alt="Profile"
              className="rounded-2xl w-80 h-auto shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;