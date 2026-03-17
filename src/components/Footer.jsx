const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 bg-white bg-clip-text text-transparent">
              Campus Flow
            </h3>
            <p className="text-primary-100 mb-4">
              Simplifying student life with everything you need in one place.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Pages</h4>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-primary-200 transition-colors">Home</a></li>
              <li><a href="/dashboard" className="hover:text-primary-200 transition-colors">Dashboard</a></li>
              <li><a href="/events" className="hover:text-primary-200 transition-colors">Events</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">More</h4>
            <ul className="space-y-2">
              <li><a href="/resources" className="hover:text-primary-200 transition-colors">Resources</a></li>
              <li><a href="/forum" className="hover:text-primary-200 transition-colors">Forum</a></li>
              <li><a href="/login" className="hover:text-primary-200 transition-colors">Login</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-primary-200/30 mt-8 pt-8 text-center">
          <p>&copy; 2024 Campus Flow. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

