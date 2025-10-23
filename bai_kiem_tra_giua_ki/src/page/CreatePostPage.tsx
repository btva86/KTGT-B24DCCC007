// src/pages/CreatePostPage.tsx

import React from 'react';
import type { Post } from '../types';
import PostForm from '../components/PostForm';
import { useNavigate } from 'react-router-dom';

interface CreatePostPageProps {
  createPost: (post: Post) => void;
}

const CreatePostPage: React.FC<CreatePostPageProps> = ({ createPost }) => {
  const navigate = useNavigate();

  const handleCreate = (newPost: Post) => {
    createPost(newPost);
    // Yêu cầu: Hiển thị alert và chuyển về trang chủ
    alert('Đăng bài thành công!');
    navigate('/');
  };

  const handleCancel = () => {
    navigate('/'); // Quay lại trang chủ
  };

  return (
    <PostForm onSubmit={handleCreate} onCancel={handleCancel} />
  );
};

export default CreatePostPage;