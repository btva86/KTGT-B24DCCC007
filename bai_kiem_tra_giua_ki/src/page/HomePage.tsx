// src/pages/HomePage.tsx

import React, { useState } from 'react';
import type { Post } from '../types';
import PostCard from '../components/PostCard';

interface HomePageProps {
  posts: Post[];
  deletePost: (id: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ posts, deletePost }) => {
  const [filterText, setFilterText] = useState('');

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>Trang Chủ - Danh Sách Bài Viết</h1>
      
      {/* Hiển thị tổng số bài viết */}
      <p style={{ fontWeight: 'bold' }}>Tổng số bài viết: {posts.length}</p>

      {/* Filter theo tiêu đề */}
      <div style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
        <label>Lọc theo tiêu đề:</label>
        <input
          type="text"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder="Nhập tiêu đề bài viết..."
          style={{ width: '100%', padding: '8px', marginTop: '5px' }}
        />
        {filterText && <p style={{ fontSize: '0.9em', color: '#666' }}>Đã tìm thấy {filteredPosts.length} kết quả.</p>}
      </div>

      {/* Hiển thị danh sách bài viết (3 cột) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {filteredPosts.length > 0 ? (
          filteredPosts.map(post => (
            <PostCard key={post.id} post={post} onDelete={deletePost} />
          ))
        ) : (
          <p style={{ gridColumn: '1 / -1', textAlign: 'center' }}>Không tìm thấy bài viết nào.</p>
        )}
      </div>
    </div>
  );
};

export default HomePage;