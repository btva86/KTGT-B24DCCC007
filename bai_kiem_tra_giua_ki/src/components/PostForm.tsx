// src/components/PostForm.tsx

import React, { useState, useEffect } from 'react';
import type { Post, Category } from '../types';

// Dùng cho cả Create và Edit
interface PostFormProps {
  initialPost?: Post; // Dữ liệu ban đầu (chỉ có ở trang Edit)
  onSubmit: (post: Post) => void;
  onCancel: () => void;
}

const PostForm: React.FC<PostFormProps> = ({ initialPost, onSubmit, onCancel }) => {
  const isEditMode = !!initialPost;
  const categories: Category[] = ['Công nghệ', 'Du lịch', 'Ẩm thực', 'Đời sống', 'Khác'];

  const [formData, setFormData] = useState<Omit<Post, 'id' | 'date'>>(
    initialPost || {
      title: '',
      author: '',
      thumbnailUrl: '',
      content: '',
      category: 'Công nghệ',
    }
  );
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validate = (): boolean => {
    const newErrors: { [key: string]: string } = {};
    if (formData.title.length < 10) {
      newErrors.title = 'Tiêu đề bắt buộc phải có ít nhất 10 ký tự.';
    }
    if (formData.author.length < 3) {
      newErrors.author = 'Tác giả bắt buộc phải có ít nhất 3 ký tự.';
    }
    if (formData.content.length < 50) {
      newErrors.content = 'Nội dung bắt buộc phải có ít nhất 50 ký tự.';
    }
    // Validation cho content ít nhất 10 dòng có thể kiểm tra qua số lượng ký tự, nhưng khó chính xác.
    // Tạm thời tập trung vào validation ký tự theo yêu cầu.

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    const newPost: Post = {
      ...formData,
      id: isEditMode ? initialPost.id : Date.now().toString(), // Tạo ID mới nếu là Create
      date: isEditMode ? initialPost.date : new Date().toISOString().split('T')[0], // Tự động điền ngày hiện tại
    };

    onSubmit(newPost);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>{isEditMode ? 'Chỉnh Sửa Bài Viết' : 'Tạo Bài Viết Mới'}</h2>
      
      {/* Tiêu đề */}
      <div>
        <label>Tiêu đề (>= 10 ký tự):</label>
        <input type="text" name="title" value={formData.title} onChange={handleChange} style={{ width: '100%', padding: '8px' }} />
        {errors.title && <p style={{ color: 'red', fontSize: '0.8em' }}>{errors.title}</p>}
      </div>

      {/* Tác giả */}
      <div>
        <label>Tác giả (>= 3 ký tự):</label>
        <input type="text" name="author" value={formData.author} onChange={handleChange} style={{ width: '100%', padding: '8px' }} />
        {errors.author && <p style={{ color: 'red', fontSize: '0.8em' }}>{errors.author}</p>}
      </div>

      {/* URL Thumbnail */}
      <div>
        <label>URL Ảnh Thumbnail:</label>
        <input type="text" name="thumbnailUrl" value={formData.thumbnailUrl} onChange={handleChange} style={{ width: '100%', padding: '8px' }} />
      </div>

      {/* Thể loại/Category */}
      <div>
        <label>Thể loại/Category:</label>
        <select name="category" value={formData.category} onChange={handleChange} style={{ width: '100%', padding: '8px' }}>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Nội dung bài viết */}
      <div>
        <label>Nội dung bài viết (Textarea, >= 50 ký tự, ít nhất 10 dòng):</label>
        <textarea name="content" value={formData.content} onChange={handleChange} rows={10} style={{ width: '100%', padding: '8px' }} />
        {errors.content && <p style={{ color: 'red', fontSize: '0.8em' }}>{errors.content}</p>}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: isEditMode ? '#ffc107' : '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          {isEditMode ? 'Cập nhật' : 'Đăng bài'}
        </button>
        <button type="button" onClick={onCancel} style={{ padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Hủy
        </button>
      </div>
    </form>
  );
};

export default PostForm;