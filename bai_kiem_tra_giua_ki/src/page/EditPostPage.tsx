// src/pages/EditPostPage.tsx

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Post } from '../types';
import PostForm from '../components/PostForm';

interface EditPostPageProps {
  posts: Post[];
  updatePost: (post: Post) => void;
}

const EditPostPage: React.FC<EditPostPageProps> = ({ posts, updatePost }) => {
  // 1. Sử dụng useParams() để lấy ID
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // 2. Tìm bài viết cần sửa
  const postToEdit = posts.find(p => p.id === id);

  if (!postToEdit) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>❌ Lỗi: Không tìm thấy bài viết để chỉnh sửa!</h2>
        <button onClick={() => navigate('/')}>Quay lại Trang Chủ</button>
      </div>
    );
  }

  const handleUpdate = (updatedPost: Post) => {
    updatePost(updatedPost);
    // Yêu cầu: Hiển thị alert và chuyển về trang chi tiết
    alert('Cập nhật thành công!');
    navigate(`/posts/${updatedPost.id}`);
  };

  const handleCancel = () => {
    // Yêu cầu: Quay lại trang chi tiết (không lưu)
    navigate(`/posts/${postToEdit.id}`);
  };

  return (
    <PostForm
      initialPost={postToEdit} // Truyền dữ liệu hiện tại để điền sẵn
      onSubmit={handleUpdate}
      onCancel={handleCancel}
    />
  );
};

export default EditPostPage;