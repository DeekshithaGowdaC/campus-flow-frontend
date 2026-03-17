import { useState } from 'react';
import { FiMessageSquare, FiThumbsUp, FiEdit3, FiPlus } from 'react-icons/fi';

const Forum = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: 'Best way to prepare for Data Structures exam?',
      content: 'Any tips or resources for the upcoming DS exam? Struggling with trees and graphs.',
      author: 'john_doe',
      likes: 12,
      replies: 5,
      time: '2 hours ago'
    },
    {
      id: 2,
      title: 'Python library recommendations for ML projects',
      content: 'What are the must-have Python libraries for machine learning projects?',
      author: 'ai_enthusiast',
      likes: 8,
      replies: 3,
      time: '1 day ago'
    },
    {
      id: 3,
      title: 'Internship application deadlines',
      content: 'Does anyone know the deadlines for summer internship applications?',
      author: 'career_seeker',
      likes: 15,
      replies: 7,
      time: '3 days ago'
    }
  ]);

  const [newPost, setNewPost] = useState({ title: '', content: '' });
  const [showNewPost, setShowNewPost] = useState(false);

  const handleLike = (id) => {
    setPosts(prev => prev.map(post => 
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  const handleSubmitPost = (e) => {
    e.preventDefault();
    const post = {
      id: Date.now(),
      ...newPost,
      author: 'current_user',
      likes: 0,
      replies: 0,
      time: 'Just now'
    };
    setPosts([post, ...posts]);
    setNewPost({ title: '', content: '' });
    setShowNewPost(false);
  };

  return (
    <div className="pt-20 pb-16">
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center">
            <FiMessageSquare size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600">
              Student Forum
            </h1>
            <p className="text-xl text-gray-600 mt-2">Ask questions, share knowledge, and help each other</p>
          </div>
        </div>

        {/* Create Post Button */}
        {!showNewPost && (
          <button
            onClick={() => setShowNewPost(true)}
            className="w-full lg:w-auto bg-gradient-to-r from-purple-500 to-pink-600 text-white px-8 py-6 rounded-3xl font-semibold shadow-xl hover:shadow-2xl hover:from-purple-600 hover:to-pink-700 transform hover:-translate-y-1 transition-all flex items-center justify-center gap-3 mb-12"
          >
            <FiPlus size={20} />
            Ask a Question
          </button>
        )}

        {/* New Post Form */}
        {showNewPost && (
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-purple-200/50 mb-12 animate-fade-in">
            <form onSubmit={handleSubmitPost} className="space-y-6">
              <div>
                <label className="block text-lg font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <FiEdit3 />
                  What's your question?
                </label>
                <input
                  type="text"
                  placeholder="e.g. Best resources for web development..."
                  value={newPost.title}
                  onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                  className="w-full p-5 border border-gray-200 rounded-2xl text-xl font-semibold focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-3">
                  Add more details...
                </label>
                <textarea
                  rows={5}
                  placeholder="Describe your question in detail..."
                  value={newPost.content}
                  onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                  className="w-full p-5 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-vertical"
                  required
                />
              </div>
              
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-600 text-white py-4 px-8 rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] hover:from-purple-600 hover:to-pink-700 transition-all"
                >
                  Post Question
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewPost(false);
                    setNewPost({ title: '', content: '' });
                  }}
                  className="flex-1 bg-gray-100 text-gray-700 py-4 px-8 rounded-2xl font-semibold hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Posts List */}
        <div className="space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="group bg-white/80 backdrop-blur-md rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 p-8 border border-white/50 animate-fade-in">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center text-white font-semibold text-sm">
                    {post.author.slice(0,2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 line-clamp-1 group-hover:text-purple-600 mb-1">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-500">{post.author} • {post.time}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm">
                  <button
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-purple-50 rounded-xl transition-all group-hover:translate-x-1"
                  >
                    <FiThumbsUp size={16} />
                    {post.likes}
                  </button>
                  <span>{post.replies} replies</span>
                </div>
              </div>
              
              {post.content && (
                <p className="text-gray-700 mb-6 leading-relaxed line-clamp-3">
                  {post.content}
                </p>
              )}
            </div>
          ))}
        </div>

        {posts.length === 0 && !showNewPost && (
          <div className="text-center py-24">
            <FiMessageSquare size={64} className="mx-auto mb-8 text-gray-300" />
            <h3 className="text-2xl font-bold text-gray-800 mb-4">No posts yet</h3>
            <p className="text-gray-600 mb-8">Be the first to ask a question!</p>
            <button
              onClick={() => setShowNewPost(true)}
              className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all"
            >
              Ask First Question
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Forum;

