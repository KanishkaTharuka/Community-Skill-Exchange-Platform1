import { FiMail, FiPhone, FiMapPin, FiArrowRight } from 'react-icons/fi';

const PlatformFooter = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Newsletter Section */}
        <div className="mb-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Stay Informed</h2>
          <p className="text-lg mb-6">Sign up for our community newsletter</p>
          <div className="max-w-md mx-auto flex">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow px-4 py-3 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-r-lg font-medium transition-colors duration-300 flex items-center">
              Subscribe <FiArrowRight className="ml-2" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Community Skill Exchange</h3>
            <address className="not-italic">
              <p className="flex items-start mb-3">
                <FiMapPin className="mt-1 mr-3 flex-shrink-0" />
                <span>123 Community Hub, Skill Street<br />Boston, MA 02114</span>
              </p>
              <p className="flex items-center mb-3">
                <FiPhone className="mr-3" />
                <span>617.555.1234</span>
              </p>
              <p className="flex items-center">
                <FiMail className="mr-3" />
                <span>contact@skillsxchange.org</span>
              </p>
            </address>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Discover</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Community Events</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Available Skills</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">How It Works</a></li>
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Get Involved</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Teach a Skill</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Join a Workshop</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Start a Local Group</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Volunteer</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Donate</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Partner With Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contact Support</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Policies */}
            <div className="md:col-span-2">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <h5 className="font-medium text-white mb-2">About</h5>
                  <ul className="text-sm space-y-1">
                    <li><a href="#" className="hover:text-blue-400">Our Mission</a></li>
                    <li><a href="#" className="hover:text-blue-400">Team</a></li>
                    <li><a href="#" className="hover:text-blue-400">Careers</a></li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-white mb-2">Privacy</h5>
                  <ul className="text-sm space-y-1">
                    <li><a href="#" className="hover:text-blue-400">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-blue-400">Terms of Service</a></li>
                    <li><a href="#" className="hover:text-blue-400">Cookie Policy</a></li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-white mb-2">Community</h5>
                  <ul className="text-sm space-y-1">
                    <li><a href="#" className="hover:text-blue-400">Guidelines</a></li>
                    <li><a href="#" className="hover:text-blue-400">Safety</a></li>
                    <li><a href="#" className="hover:text-blue-400">Feedback</a></li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-white mb-2">Legal</h5>
                  <ul className="text-sm space-y-1">
                    <li><a href="#" className="hover:text-blue-400">Copyright</a></li>
                    <li><a href="#" className="hover:text-blue-400">Disclaimer</a></li>
                    <li><a href="#" className="hover:text-blue-400">501(c)(3) Status</a></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="text-sm text-gray-500">
              <p>Community Skill Exchange is a non-profit 501(c)(3) organization.</p>
              <p className="mt-2">Donations are tax deductible to the full extent allowed by law.</p>
              <p className="mt-4">© {new Date().getFullYear()} Community Skill Exchange Platform</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PlatformFooter;