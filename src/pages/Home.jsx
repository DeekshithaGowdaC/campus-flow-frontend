import { Link } from 'react-router-dom';
import { FiArrowRight, FiCalendar, FiBookOpen, FiUsers } from 'react-icons/fi';

const Home = () => {
  return (
    <div className="pt-20 pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-500 via-purple-500 to-pink-500 text-white py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Campus Flow
          </h1>
          <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto opacity-90 leading-relaxed">
            Simplifying Student Life
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <Link
              to="/dashboard"
              className="group bg-white text-primary-600 px-8 py-4 rounded-full font-semibold text-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-500 flex items-center gap-3"
            >
              Get Started
              <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
            <Link
              to="/events"
              className="group border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 backdrop-blur-sm transition-all duration-300 flex items-center gap-3"
            >
              Explore Events
              <FiCalendar />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent mb-6">
            Everything You Need
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Manage your academic life, events, resources, and community all in one place.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="group p-8 bg-white/70 backdrop-blur-md rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 border border-white/50">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-primary-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform mx-auto">
              <FiCalendar size={28} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Events</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Never miss campus events, workshops, and cultural activities.
            </p>
            <Link to="/events" className="font-semibold text-primary-600 hover:text-primary-700 group-hover:translate-x-2 transition-all flex items-center gap-2">
              View Events <FiArrowRight size={18} />
            </Link>
          </div>

          <div className="group p-8 bg-white/70 backdrop-blur-md rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 border border-white/50">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform mx-auto">
              <FiBookOpen size={28} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Resources</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Access study materials, notes, and important documents easily.
            </p>
            <Link to="/resources" className="font-semibold text-primary-600 hover:text-primary-700 group-hover:translate-x-2 transition-all flex items-center gap-2">
              Browse Resources <FiArrowRight size={18} />
            </Link>
          </div>

          <div className="group p-8 bg-white/70 backdrop-blur-md rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 border border-white/50">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform mx-auto">
              <FiUsers size={28} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Forum</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Connect with peers, ask questions, and share knowledge.
            </p>
            <Link to="/forum" className="font-semibold text-primary-600 hover:text-primary-700 group-hover:translate-x-2 transition-all flex items-center gap-2">
              Join Forum <FiArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

