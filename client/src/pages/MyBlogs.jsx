import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Clock, Edit, Trash2, FileText, ArrowRight } from 'lucide-react';

const MyBlogs = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchMyPosts = async () => {
      try {
        const response = await api.get('/posts');
        // Filter posts client-side for simplicity, or we could add an endpoint
        const myPosts = response.data.filter(post => post.author._id === user._id);
        setPosts(myPosts);
      } catch (error) {
        console.error('Failed to fetch posts', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      fetchMyPosts();
    }
  }, [user]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await api.delete(`/posts/${id}`);
        setPosts(posts.filter(post => post._id !== id));
      } catch (error) {
        console.error('Failed to delete post', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Your Stories</h1>
          <p className="text-gray-500 mt-1">Manage and edit your published posts</p>
        </div>
        <Link 
          to="/create"
          className="hidden sm:flex items-center bg-indigo-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-indigo-700 transition-colors shadow-sm"
        >
          Write New Story
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 border-dashed">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No stories yet</h3>
          <p className="text-gray-500 mb-6 max-w-sm mx-auto">
            You haven't written any posts yet. Start sharing your thoughts with the community!
          </p>
          <Link 
            to="/create"
            className="inline-flex items-center text-indigo-600 font-medium hover:text-indigo-700"
          >
            Start writing <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      ) : (
        <div className="grid gap-6">
          {posts.map((post) => (
            <div 
              key={post._id} 
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between group hover:shadow-md transition-shadow"
            >
              <div className="mb-4 sm:mb-0 sm:mr-6 flex-grow">
                <Link to={`/post/${post._id}`} className="block">
                  <h2 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors mb-2">
                    {post.title}
                  </h2>
                </Link>
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="w-4 h-4 mr-1.5" />
                  {new Date(post.createdAt).toLocaleDateString('en-US', {
                    month: 'short', day: 'numeric', year: 'numeric'
                  })}
                </div>
              </div>
              
              <div className="flex items-center space-x-3 sm:border-l sm:border-gray-100 sm:pl-6">
                <Link 
                  to={`/edit/${post._id}`}
                  className="flex-1 sm:flex-none flex items-center justify-center bg-gray-50 hover:bg-indigo-50 text-gray-600 hover:text-indigo-600 px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  <Edit className="w-4 h-4 mr-2 sm:mr-0 lg:mr-2" />
                  <span className="sm:hidden lg:inline">Edit</span>
                </Link>
                <button 
                  onClick={() => handleDelete(post._id)}
                  className="flex-1 sm:flex-none flex items-center justify-center bg-gray-50 hover:bg-red-50 text-gray-600 hover:text-red-600 px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  <Trash2 className="w-4 h-4 mr-2 sm:mr-0 lg:mr-2" />
                  <span className="sm:hidden lg:inline">Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBlogs;
