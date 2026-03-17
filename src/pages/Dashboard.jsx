import { useState, useEffect } from 'react';
import { FiUsers, FiCalendar, FiCheckCircle } from 'react-icons/fi';
import EventCard from '../components/EventCard';

const Dashboard = () => {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [stats, setStats] = useState({
    registeredEvents: 5,
    tasksCompleted: 12,
    announcements: 3
  });

  useEffect(() => {
    // Sample data
    setUpcomingEvents([
      {
        id: 1,
        title: 'AI/ML Workshop',
        description: 'Hands-on workshop on Artificial Intelligence and Machine Learning fundamentals.',
        date: '2024-12-15',
        location: 'Main Auditorium',
        attendees: 45,
        category: 'Tech'
      },
      {
        id: 2,
        title: 'Cultural Fest 2024',
        description: 'Annual cultural festival with dance, music, and food stalls.',
        date: '2024-12-20',
        location: 'Sports Ground',
        attendees: 250,
        category: 'Cultural'
      }
    ]);
  }, []);

  const handleDeleteEvent = (id) => {
    setUpcomingEvents(prev => prev.filter(event => event.id !== id));
  };

  return (
    <div className="pt-20 pb-16">
      {/* Stats Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="bg-gradient-to-br from-primary-500 to-blue-600 text-white p-8 rounded-3xl shadow-2xl animate-fade-in">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                <FiCalendar size={24} />
              </div>
              <div>
                <p className="text-primary-100 text-sm uppercase tracking-wide">Registered</p>
                <p className="text-3xl font-bold">{stats.registeredEvents}</p>
              </div>
            </div>
            <p className="text-primary-100">Events this semester</p>
          </div>

          <div className="bg-gradient-to-br from-emerald-500 to-green-600 text-white p-8 rounded-3xl shadow-2xl animate-fade-in">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                <FiCheckCircle size={24} />
              </div>
              <div>
                <p className="text-emerald-100 text-sm uppercase tracking-wide">Completed</p>
                <p className="text-3xl font-bold">{stats.tasksCompleted}</p>
              </div>
            </div>
            <p className="text-emerald-100">Tasks this week</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-pink-600 text-white p-8 rounded-3xl shadow-2xl animate-fade-in">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                <FiUsers size={24} />
              </div>
              <div>
                <p className="text-purple-100 text-sm uppercase tracking-wide">New</p>
                <p className="text-3xl font-bold">{stats.announcements}</p>
              </div>
            </div>
            <p className="text-purple-100">Announcements</p>
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0">
              <FiCalendar size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-800">Upcoming Events</h2>
              <p className="text-gray-600">Stay updated with campus activities</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onDelete={() => handleDeleteEvent(event.id)}
              />
            ))}
          </div>
        </div>

        {/* Quick Announcements */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <div className="w-8 h-8 bg-yellow-400 rounded-xl flex items-center justify-center">
              !
            </div>
            Latest Announcements
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Midterm Results Out',
                date: 'Today',
                content: 'Check your midterm results on the portal.'
              },
              {
                title: 'Library Extended Hours',
                date: 'This Week',
                content: 'Library open until 12 AM during exams.'
              },
              {
                title: 'Career Fair Registration',
                date: 'Tomorrow',
                content: 'Register for the annual career fair.'
              }
            ].map((announcement, index) => (
              <div key={index} className="group bg-white/70 backdrop-blur-md p-8 rounded-2xl border border-yellow-200/50 hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mt-2 flex-shrink-0" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800 mb-1 group-hover:text-primary-600 transition-colors">
                      {announcement.title}
                    </h4>
                    <p className="text-sm text-gray-500">{announcement.date}</p>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">{announcement.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;

