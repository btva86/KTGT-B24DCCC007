// src/components/PostCard.tsx

import React from 'react';
import type { Post } from '../types';
import { Link } from 'react-router-dom';

interface PostCardProps {
  post: Post;
  onDelete: (id: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onDelete }) => {
  const handleDelete = () => {
    // Yêu cầu: Hiển thị confirm dialog trước khi xóa
    const confirmDelete = window.confirm(`Bạn có chắc muốn xóa bài viết "${post.title}"?`);
    if (confirmDelete) {
      onDelete(post.id);
    }
  };

  // Lấy 100 ký tự đầu cho mô tả ngắn
  const shortContent = post.content.substring(0, 100) + (post.content.length > 100 ? '...' : '');

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', boxShadow: '2px 2px 5px rgba(0,0,0,0.1)' }}>
      <img src={post.thumbnailUrl} alt={post.title} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px 4px 0 0' }} />
      <h3 style={{ margin: '10px 0' }}>{post.title}</h3>
      <p style={{ fontSize: '0.9em', color: '#666' }}>
        **Tác giả:** {post.author} | **Ngày:** {post.date}
      </p>
      <p style={{ fontSize: '0.95em' }}>{shortContent}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px' }}>
        {/* Button Đọc thêm */}
        <Link to={`/posts/${post.id}`}>
          <button style={{ padding: '8px 12px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
            Đọc thêm
          </button>
        </Link>
        {/* Button Xóa */}
        <button onClick={handleDelete} style={{ padding: '8px 12px', cursor: 'pointer', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}>
          Xóa
        </button>
      </div>
    </div>
  );
};

export default PostCard;