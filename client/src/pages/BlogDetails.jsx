import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { Clock, User, Trash2, Edit, MessageSquare } from 'lucide-react';

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPostAndComments = async () => {
      try {
        const [postRes, commentsRes] = await Promise.all([
          api.get(`/posts/${id}`),
          api.get(`/comments/post/${id}`)
        ]);
        setPost(postRes.data);
        setComments(commentsRes.data);
      } catch (error) {
        console.error('Failed to fetch data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPostAndComments();
  }, [id]);

  const handleDeletePost = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await api.delete(`/posts/${id}`);
        navigate('/');
      } catch (error) {
        console.error('Failed to delete post', error);
      }
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      const response = await api.post('/comments', {
        text: commentText,
        postId: id
      });
      setComments([response.data, ...comments]);
      setCommentText('');
    } catch (error) {
      console.error('Failed to add comment', error);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      try {
        await api.delete(`/comments/${commentId}`);
        setComments(comments.filter(c => c._id !== commentId));
      } catch (error) {
        console.error('Failed to delete comment', error);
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

  if (!post) {
    return <div className="text-center py-12 text-gray-500">Post not found</div>;
  }

  const isOwner = user && user._id === post.author?._id;

  return (
    <div className="max-w-3xl mx-auto">
      <article className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12 mb-8">
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center justify-center text-gray-500 space-x-6">
            <div className="flex items-center">
              <User className="w-5 h-5 mr-2 text-gray-400" />
              <span className="font-medium text-gray-700">{post.author?.username}</span>
            </div>
            <div className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-gray-400" />
              <span>
                {new Date(post.createdAt).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </span>
            </div>
          </div>
          
          {isOwner && (
            <div className="flex items-center justify-center space-x-4 mt-8 pt-6 border-t border-gray-100">
              <Link 
                to={`/edit/${post._id}`}
                className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-4 py-2 rounded-full transition-colors"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Post
              </Link>
              <button 
                onClick={handleDeletePost}
                className="flex items-center text-sm font-medium text-red-600 hover:text-red-700 bg-red-50 px-4 py-2 rounded-full transition-colors"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Post
              </button>
            </div>
          )}
        </header>

        <div className="prose prose-lg prose-indigo max-w-none text-gray-800 leading-relaxed whitespace-pre-wrap">
          {post.content}
        </div>
      </article>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12">
        <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
          <MessageSquare className="w-6 h-6 mr-3 text-indigo-600" />
          Responses ({comments.length})
        </h3>
        
        {user ? (
          <form onSubmit={handleAddComment} className="mb-10">
            <div className="flex flex-col">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="What are your thoughts?"
                className="w-full border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 min-h-[120px] resize-y mb-4 shadow-sm"
                required
              />
              <button
                type="submit"
                className="align-self-end w-full md:w-auto px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Respond
              </button>
            </div>
          </form>
        ) : (
          <div className="bg-gray-50 rounded-xl p-6 mb-10 text-center border border-gray-100">
            <p className="text-gray-600 mb-4">You must be logged in to leave a response.</p>
            <Link to="/login" className="inline-block bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2.5 rounded-lg font-medium transition-colors">
              Log in to Respond
            </Link>
          </div>
        )}

        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment._id} className="group flex space-x-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold text-lg">
                  {comment.author?.username?.charAt(0).toUpperCase()}
                </div>
              </div>
              <div className="flex-grow bg-gray-50 rounded-2xl p-5 border border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900">{comment.author?.username}</span>
                  <div className="flex items-center space-x-3 text-sm text-gray-500">
                    <span>
                      {new Date(comment.createdAt).toLocaleDateString('en-US', {
                        month: 'short', day: 'numeric'
                      })}
                    </span>
                    {user && user._id === comment.author?._id && (
                      <button 
                        onClick={() => handleDeleteComment(comment._id)}
                        className="text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                        title="Delete comment"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-gray-700 whitespace-pre-wrap">{comment.text}</p>
              </div>
            </div>
          ))}
          {comments.length === 0 && (
            <p className="text-center text-gray-500 py-8">No responses yet. Be the first to share your thoughts!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
