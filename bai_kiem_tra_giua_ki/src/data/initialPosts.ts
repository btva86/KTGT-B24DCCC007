// src/data/initialPosts.ts

import type { Post } from '../types';

export const initialPosts: Post[] = [
  {
    id: 'p1',
    title: 'Học React Router v6 với TypeScript: Nền tảng vững chắc',
    author: 'Admin KTGK',
    thumbnailUrl: 'https://picsum.photos/300/200?random=1',
    content: 'React Router v6 đã mang đến nhiều thay đổi lớn, đặc biệt là cách chúng ta quản lý định tuyến và state. Việc kết hợp nó với TypeScript giúp chúng ta nắm bắt lỗi ngay từ giai đoạn phát triển, đảm bảo ứng dụng hoạt động ổn định và dễ bảo trì hơn rất nhiều. Đây là bước đệm quan trọng cho các dự án lớn.',
    category: 'Công nghệ',
    date: '2025-10-23',
  },
  {
    id: 'p2',
    title: 'Khám phá Vịnh Hạ Long: Di sản thiên nhiên thế giới',
    author: 'Văn Du Lịch',
    thumbnailUrl: 'https://picsum.photos/300/200?random=2',
    content: 'Vịnh Hạ Long, nằm ở tỉnh Quảng Ninh, là một kỳ quan thiên nhiên với hàng nghìn đảo đá vôi lớn nhỏ. Trải nghiệm tuyệt vời nhất là thuê du thuyền, ngủ đêm trên vịnh và ngắm bình minh. Đừng quên thưởng thức hải sản tươi sống tại đây!',
    category: 'Du lịch',
    date: '2025-10-22',
  },
  {
    id: 'p3',
    title: 'Công thức Bún Chả Hà Nội chuẩn vị truyền thống',
    author: 'Ẩm Thực VN',
    thumbnailUrl: 'https://picsum.photos/300/200?random=3',
    content: 'Để làm bún chả ngon, khâu tẩm ướp thịt là quan trọng nhất. Thịt băm và thịt miếng phải được ướp với hành khô, tiêu, nước mắm và một chút đường. Nước chấm là linh hồn, cần pha chua cay mặn ngọt hài hòa với đu đủ xanh thái lát.',
    category: 'Ẩm thực',
    date: '2025-10-20',
  },
  {
    id: 'p4',
    title: 'Cách cân bằng công việc và đời sống hiệu quả',
    author: 'Thành Công',
    thumbnailUrl: 'https://picsum.photos/300/200?random=4',
    content: 'Cân bằng công việc và đời sống (Work-Life Balance) không có nghĩa là chia đều 50/50. Quan trọng là bạn cảm thấy thoải mái và có đủ năng lượng cho cả hai. Đặt ranh giới, học cách nói "không" và dành thời gian chất lượng cho bản thân là chìa khóa.',
    category: 'Đời sống',
    date: '2025-10-18',
  },
  {
    id: 'p5',
    title: 'Tóm tắt sự kiện công nghệ lớn nhất năm',
    author: 'Tech Insider',
    thumbnailUrl: 'https://picsum.photos/300/200?random=5',
    content: 'Sự kiện này đã giới thiệu một loạt các sản phẩm đột phá, từ chip xử lý thế hệ mới cho đến các thiết bị di động với khả năng AI vượt trội. Các công ty đang chạy đua để định hình lại tương lai của giao diện người dùng và điện toán đám mây.',
    category: 'Công nghệ',
    date: '2025-10-15',
  },
];