'use client';

import { useState } from 'react';
import Image from 'next/image';

// Type definitions
interface GalleryItem {
  id: number;
  title: string;
  url: string;
  size: string;
  format: string;
  downloadDate: string;
  status: '완료' | '진행중' | '실패';
}

// Mock data for gallery items
const mockGalleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "YouTube 썸네일",
    url: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    size: "1920x1080",
    format: "JPG",
    downloadDate: "2024-01-15",
    status: "완료"
  },
  {
    id: 2,
    title: "프로필 이미지",
    url: "https://via.placeholder.com/400x400/00ff41/ffffff?text=MATRIX",
    size: "400x400",
    format: "PNG",
    downloadDate: "2024-01-14",
    status: "완료"
  },
  {
    id: 3,
    title: "배너 이미지",
    url: "https://via.placeholder.com/1200x300/0066cc/ffffff?text=BANNER",
    size: "1200x300",
    format: "JPG",
    downloadDate: "2024-01-13",
    status: "완료"
  },
  {
    id: 4,
    title: "아이콘 세트",
    url: "https://via.placeholder.com/256x256/00ffff/000000?text=ICON",
    size: "256x256",
    format: "PNG",
    downloadDate: "2024-01-12",
    status: "진행중"
  },
  {
    id: 5,
    title: "커버 이미지",
    url: "https://via.placeholder.com/800x600/00ff41/000000?text=COVER",
    size: "800x600",
    format: "JPG",
    downloadDate: "2024-01-11",
    status: "완료"
  },
  {
    id: 6,
    title: "로고 이미지",
    url: "https://via.placeholder.com/300x300/ff0066/ffffff?text=LOGO",
    size: "300x300",
    format: "SVG",
    downloadDate: "2024-01-10",
    status: "실패"
  }
];

export default function Gallery() {
  const [items, setItems] = useState(mockGalleryItems);
  const [filter, setFilter] = useState('전체');
  const [searchTerm, setSearchTerm] = useState('');

  const statusColors: Record<GalleryItem['status'], string> = {
    '완료': 'text-green-400 border-green-400',
    '진행중': 'text-yellow-400 border-yellow-400',
    '실패': 'text-red-400 border-red-400'
  } as const;

  const filteredItems = items.filter(item => {
    const matchesFilter = filter === '전체' || item.status === filter;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleDownload = (item: GalleryItem) => {
    // Simulate download
    console.log(`Downloading: ${item.title}`);
    alert(`${item.title} 다운로드를 시작합니다.`);
  };

  const handleDelete = (id: number) => {
    if (confirm('이 항목을 삭제하시겠습니까?')) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  return (
    <>
      <div className="text-center mb-8">
        <h1 className="matrix-title">GALLERY MATRIX</h1>
        <p className="matrix-subtitle">
          다운로드한 썸네일 갤러리 및 관리
        </p>
      </div>

      {/* Search and Filter Controls */}
      <div className="matrix-card mb-8">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          <div className="flex-1">
            <input
              type="text"
              placeholder="썸네일 검색..."
              className="matrix-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {['전체', '완료', '진행중', '실패'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`matrix-btn ${filter === status ? 'matrix-btn-primary' : ''}`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      {filteredItems.length === 0 ? (
        <div className="matrix-card text-center">
          <h3 className="matrix-card-title">검색 결과가 없습니다</h3>
          <p className="matrix-card-content">다른 검색어나 필터를 시도해보세요.</p>
        </div>
      ) : (
        <div className="matrix-grid">
          {filteredItems.map((item) => (
            <div key={item.id} className="matrix-card">
              <div className="aspect-video bg-gray-800 rounded mb-4 overflow-hidden relative">
                <Image
                  src={item.url}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://via.placeholder.com/400x225/00ff41/000000?text=${encodeURIComponent(item.title)}`;
                  }}
                />
              </div>
              
              <h3 className="matrix-card-title">{item.title}</h3>
              
              <div className="matrix-card-content">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>크기:</span>
                    <span>{item.size}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>형식:</span>
                    <span>{item.format}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>날짜:</span>
                    <span>{item.downloadDate}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>상태:</span>
                    <span className={`px-2 py-1 border rounded text-xs ${statusColors[item.status]}`}>
                      {item.status}
                    </span>
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleDownload(item)}
                    className="matrix-btn flex-1"
                    disabled={item.status === '진행중'}
                  >
                    다운로드
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="matrix-btn border-red-500 text-red-400 hover:bg-red-500 hover:text-white"
                  >
                    삭제
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Statistics */}
      <div className="matrix-card mt-8">
        <h3 className="matrix-card-title">📊 갤러리 통계</h3>
        <div className="matrix-card-content">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-400">{items.length}</div>
              <div className="text-sm opacity-80">전체</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">
                {items.filter(item => item.status === '완료').length}
              </div>
              <div className="text-sm opacity-80">완료</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">
                {items.filter(item => item.status === '진행중').length}
              </div>
              <div className="text-sm opacity-80">진행중</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">
                {items.filter(item => item.status === '실패').length}
              </div>
              <div className="text-sm opacity-80">실패</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}