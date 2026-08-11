import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { PenTool, CheckCircle } from 'lucide-react';

const CreateBlog = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post('/posts', { title, content });
      navigate(`/post/${response.data._id}`);
    } catch (error) {
      console.error('Failed to create post', error);
      alert('Failed to create post');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex items-center mb-8 pb-6 border-b border-gray-100">
          <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mr-4">
            <PenTool className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Write a New Story</h1>
            <p className="text-gray-500 mt-1">Share your thoughts with the world</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Post Title"
              className="w-full text-3xl font-bold text-gray-900 placeholder-gray-300 border-0 border-b-2 border-transparent hover:border-gray-100 focus:border-indigo-500 focus:ring-0 bg-transparent px-0 py-3 transition-colors"
              required
            />
          </div>
          <div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Tell your story..."
              className="w-full min-h-[400px] text-lg text-gray-700 placeholder-gray-400 border-0 focus:ring-0 resize-y p-0 bg-transparent"
              required
            />
          </div>
          <div className="pt-6 border-t border-gray-100 flex justify-end">
            <button
              type="submit"
              disabled={loading || !title.trim() || !content.trim()}
              className="flex items-center bg-indigo-600 text-white px-8 py-3 rounded-full font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow"
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              {loading ? 'Publishing...' : 'Publish Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateBlog;
