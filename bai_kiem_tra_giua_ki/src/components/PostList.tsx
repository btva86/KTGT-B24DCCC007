// src/components/PostList.tsx

import React from 'react';
import type { Post } from '../types';
import PostCard from './PostCard';

interface PostListProps {
  posts: Post[];
  onDelete: (id: string) => void;
}

const PostList: React.FC<PostListProps> = ({ posts, onDelete }) => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '20px' }}>
      {posts.length > 0 ? (
        posts.map(post => (
          <PostCard key={post.id} post={post} onDelete={onDelete} />
        ))
      ) : (
        <p style={{ gridColumn: '1 / -1', textAlign: 'center', fontSize: '1.2em', color: '#888' }}>
          Không tìm thấy bài viết nào phù hợp với điều kiện lọc.
        </p>
      )}
    </div>
  );
};

export default PostList;