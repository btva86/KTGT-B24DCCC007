

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import type { Post } from './types';
import { initialPosts } from './data/initialPosts';
import Navbar from './components/Navbar';
import HomePage from './page/HomePage';
import DetailPostPage from './page/DetailPostPage';
import CreatePostPage from './page/CreatePostPage';
import EditPostPage from './page/EditPostPage';

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const createPost = (newPost: Post) => {
    setPosts(prev => [newPost, ...prev]);
  };

  const updatePost = (updatedPost: Post) => {
    setPosts(prev => prev.map(post => (post.id === updatedPost.id ? updatedPost : post)));
  };

  const deletePost = (id: string) => {
    setPosts(prev => prev.filter(post => post.id !== id));
  };

  return (
    <Router>
      <Navbar />
      <div style={{ padding: '20px' }}>
        <Routes>
          {/* TRUYỀN PROPS ĐÚNG CÁCH */}
          
          {/* 1. HomePage: Cần posts và deletePost */}
          <Route path="/" element={<HomePage posts={posts} deletePost={deletePost} />} />
          <Route path="/posts" element={<HomePage posts={posts} deletePost={deletePost} />} />

          {/* 2. CreatePostPage: Cần createPost */}
          <Route path="/posts/create" element={<CreatePostPage createPost={createPost} />} />

          {/* 3. DetailPostPage: Cần posts để tìm bài viết theo ID */}
          <Route path="/posts/:id" element={<DetailPostPage posts={posts} />} />

          {/* 4. EditPostPage: Cần posts và updatePost */}
          <Route path="/posts/edit/:id" element={<EditPostPage posts={posts} updatePost={updatePost} />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;