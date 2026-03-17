import { FiCalendar, FiMapPin, FiUsers } from 'react-icons/fi';

const EventCard = ({ event, onDelete }) => {
  return (
    <div className="group bg-white/80 backdrop-blur-md rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 p-8 border border-white/50 animate-fade-in">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3 text-sm font-semibold text-primary-600 bg-primary-100 px-3 py-1 rounded-full">
          <FiCalendar />
          {new Date(event.date).toLocaleDateString()}
        </div>
        <button
          onClick={onDelete}
          className="p-2 hover:bg-red-100 hover:text-red-600 rounded-xl transition-all opacity-0 group-hover:opacity-100 group-hover:translate-x-1"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
      
      <h3 className="text-2xl font-bold mb-4 text-gray-800 group-hover:text-primary-600 transition-colors line-clamp-2">
        {event.title}
      </h3>
      
      <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">
        {event.description}
      </p>
      
      <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
        <div className="flex items-center gap-2">
          <FiMapPin />
          {event.location}
        </div>
        <div className="flex items-center gap-2">
          <FiUsers />
          {event.attendees} attendees
        </div>
      </div>
      
      <button className="w-full bg-gradient-to-r from-primary-600 to-purple-600 text-white py-3 px-6 rounded-2xl font-semibold hover:from-primary-700 hover:to-purple-700 transform hover:scale-[1.02] transition-all shadow-lg hover:shadow-xl">
        Register Now
      </button>
    </div>
  );
};

export default EventCard;

