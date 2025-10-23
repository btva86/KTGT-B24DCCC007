// src/pages/DetailPostPage.tsx

import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Post } from '../types';

interface DetailPostPageProps {
  posts: Post[];
}

const DetailPostPage: React.FC<DetailPostPageProps> = ({ posts }) => {
  // 1. Sử dụng useParams() để lấy ID từ URL
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // 2. Tìm bài viết
  const post = posts.find(p => p.id === id);

  if (!post) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>❌ Lỗi: Không tìm thấy bài viết!</h2>
        <Link to="/">Quay lại Trang Chủ</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', border: '1px solid #eee', borderRadius: '8px' }}>
      <h1>{post.title}</h1>
      <p style={{ fontSize: '0.95em', color: '#555' }}>
        **Tác giả:** {post.author} | **Ngày đăng:** {post.date} | **Thể loại:** **{post.category}**
      </p>
      <img src={post.thumbnailUrl} alt={post.title} style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', margin: '15px 0', borderRadius: '4px' }} />
      <hr />
      {/* Hiển thị nội dung đầy đủ */}
      <div style={{ lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>{post.content}</div>

      <div style={{ marginTop: '30px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
        {/* Button Quay lại */}
        <button onClick={() => navigate('/')} style={{ marginRight: '10px', padding: '10px 15px', cursor: 'pointer', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px' }}>
          Quay lại
        </button>

        {/* Button Chỉnh sửa */}
        <Link to={`/posts/edit/${post.id}`}>
          <button style={{ padding: '10px 15px', cursor: 'pointer', backgroundColor: '#ffc107', color: 'white', border: 'none', borderRadius: '4px' }}>
            Chỉnh sửa
          </button>
        </Link>
      </div>
    </div>
  );
};

export default DetailPostPage;