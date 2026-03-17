import { useState, useEffect } from 'react';
import { FiPlus, FiFilter } from 'react-icons/fi';
import EventCard from '../components/EventCard';
import EventModal from '../components/EventModal';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [categories] = useState(['All', 'Tech', 'Cultural', 'Workshop', 'Sports']);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    // Load sample events
    const sampleEvents = [
      {
        id: 1,
        title: 'React Native Workshop',
        description: 'Learn to build cross-platform mobile apps with React Native.',
        date: '2024-12-10',
        location: 'Lab 101',
        attendees: 30,
        category: 'Tech'
      },
      {
        id: 2,
        title: 'Annual Tech Fest',
        description: '3-day technical festival with competitions and workshops.',
        date: '2024-12-18',
        location: 'Main Hall',
        attendees: 150,
        category: 'Tech'
      },
      {
        id: 3,
        title: 'Dance Workshop',
        description: 'Learn contemporary dance forms from professional instructors.',
        date: '2024-12-12',
        location: 'Dance Studio',
        attendees: 25,
        category: 'Cultural'
      },
      {
        id: 4,
        title: 'Python for Data Science',
        description: 'Hands-on Python programming for data analysis and visualization.',
        date: '2024-12-16',
        location: 'Lab 205',
        attendees: 40,
        category: 'Workshop'
      },
      {
        id: 5,
        title: 'Football Tournament',
        description: 'Inter-department football championship.',
        date: '2024-12-22',
        location: 'Sports Field',
        attendees: 200,
        category: 'Sports'
      }
    ];
    setEvents(sampleEvents);
  }, []);

  const filteredEvents = events.filter(event => {
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    const matchesSearch = event.title.toLowerCase().includes(filter.toLowerCase()) ||
                         event.description.toLowerCase().includes(filter.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addEvent = (eventData) => {
    const newEvent = {
      ...eventData,
      id: Date.now()
    };
    setEvents(prev => [newEvent, ...prev]);
  };

  const updateEvent = (eventData) => {
    setEvents(prev => prev.map(event => 
      event.id === editingEvent.id ? { ...eventData, id: event.id } : event
    ));
  };

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(event => event.id !== id));
  };

  const handleSaveEvent = (eventData) => {
    if (editingEvent) {
      updateEvent(eventData);
    } else {
      addEvent(eventData);
    }
  };

  return (
    <div className="pt-20 pb-16">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 mb-4">
              Campus Events
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl">
              Discover workshops, cultural events, and sports activities happening on campus.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => {
                setIsModalOpen(true);
                setEditingEvent(null);
              }}
              className="bg-gradient-to-r from-primary-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-xl hover:shadow-2xl hover:from-primary-700 hover:to-purple-700 transform hover:-translate-y-1 transition-all flex items-center gap-3 self-start"
            >
              <FiPlus size={20} />
              Add New Event
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/50 mb-12">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-4 flex-1 max-w-md">
              <FiFilter size={20} className="text-primary-600" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="flex-1 p-4 bg-transparent border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all appearance-none"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            
            <input
              type="text"
              placeholder="Search events..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="flex-1 max-w-md p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onDelete={() => deleteEvent(event.id)}
              />
            ))
          ) : (
            <div className="md:col-span-2 lg:col-span-3 text-center py-24">
              <div className="w-32 h-32 bg-gray-100 rounded-full mx-auto mb-8 flex items-center justify-center">
                <FiCalendar size={48} className="text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                No events found
              </h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Try adjusting your filters or add a new event to get started.
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-gradient-to-r from-primary-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all"
              >
                Create First Event
              </button>
            </div>
          )}
        </div>

        <EventModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingEvent(null);
          }}
          onSave={handleSaveEvent}
          editingEvent={editingEvent}
        />
      </section>
    </div>
  );
};

export default Events;

