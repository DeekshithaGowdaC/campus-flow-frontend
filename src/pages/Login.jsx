import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiLock, FiUserPlus } from 'react-icons/fi';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock authentication
    console.log('Auth:', formData);
    alert(isLogin ? 'Login successful!' : 'Registration successful!');
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-50 via-white to-purple-50">
      <div className="max-w-md w-full space-y-8 bg-white/80 backdrop-blur-md rounded-3xl p-10 shadow-2xl border border-white/50 animate-fade-in">
        <div className="text-center mb-10">
          <div className="w-24 h-24 bg-gradient-to-r from-primary-600 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
            <FiMail size={32} className="text-white" />
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-800 via-gray-700 to-primary-600 bg-clip-text text-transparent mb-2">
            {isLogin ? 'Welcome Back' : 'Join Campus Flow'}
          </h2>
          <p className="text-gray-600">
            {isLogin ? 'Sign in to your account' : 'Create your free account'}
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {!isLogin && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Full Name
              </label>
              <div className="relative">
                <FiUserPlus className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:ring-3 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-white/50"
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Email
            </label>
            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:ring-3 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-white/50"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:ring-3 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-white/50"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-primary-600 to-purple-600 text-white py-5 px-6 rounded-2xl font-semibold text-lg shadow-2xl hover:shadow-3xl hover:from-primary-700 hover:to-purple-700 transform hover:-translate-y-1 transition-all duration-300"
          >
            {isLogin ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <div className="text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-primary-600 hover:text-primary-700 font-semibold transition-colors"
          >
            {isLogin 
              ? "Don't have an account? Sign up" 
              : "Already have an account? Sign in"
            }
          </button>
        </div>

        <div className="text-xs text-gray-500 text-center">
          This is a demo. No data is stored.
        </div>

        <div className="pt-8 border-t border-gray-200">
          <Link
            to="/"
            className="block w-full text-center py-3 px-4 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all font-semibold"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;

