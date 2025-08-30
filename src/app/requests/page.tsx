'use client';

import { useState } from 'react';

// Type definitions
interface Request {
  id: number;
  url: string;
  title: string;
  status: '완료' | '진행중' | '실패';
  createdAt: string;
  completedAt: string | null;
}

// Mock data for existing requests
const mockRequests: Request[] = [
  {
    id: 1,
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    title: "YouTube 영상 썸네일",
    status: "완료",
    createdAt: "2024-01-15 14:30",
    completedAt: "2024-01-15 14:31"
  },
  {
    id: 2,
    url: "https://example.com/image.jpg",
    title: "프로필 이미지 다운로드",
    status: "진행중",
    createdAt: "2024-01-15 15:00",
    completedAt: null
  },
  {
    id: 3,
    url: "https://invalid-url.com/image.png",
    title: "배너 이미지",
    status: "실패",
    createdAt: "2024-01-15 10:15",
    completedAt: null
  }
];

export default function Requests() {
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [quality, setQuality] = useState('high');
  const [format, setFormat] = useState('original');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [requests, setRequests] = useState(mockRequests);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const statusColors: Record<Request['status'], string> = {
    '완료': 'text-green-400 border-green-400',
    '진행중': 'text-yellow-400 border-yellow-400',
    '실패': 'text-red-400 border-red-400'
  } as const;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const newRequest: Request = {
      id: Date.now(),
      url,
      title: title || '새 요청',
      status: '진행중',
      createdAt: new Date().toLocaleString('ko-KR'),
      completedAt: null
    };

    setRequests([newRequest, ...requests]);
    
    // Reset form
    setUrl('');
    setTitle('');
    setWidth('');
    setHeight('');
    setIsSubmitting(false);

    // Simulate completion after 3 seconds
    setTimeout(() => {
      setRequests(prev => prev.map(req => 
        req.id === newRequest.id 
          ? { ...req, status: '완료', completedAt: new Date().toLocaleString('ko-KR') }
          : req
      ));
    }, 3000);
  };

  const handleCancel = (id: number) => {
    if (confirm('이 요청을 취소하시겠습니까?')) {
      setRequests(requests.filter(req => req.id !== id));
    }
  };

  const handleRetry = (id: number) => {
    setRequests(requests.map(req => 
      req.id === id 
        ? { ...req, status: '진행중', completedAt: null }
        : req
    ));
    
    // Simulate retry completion
    setTimeout(() => {
      setRequests(prev => prev.map(req => 
        req.id === id 
          ? { ...req, status: '완료', completedAt: new Date().toLocaleString('ko-KR') }
          : req
      ));
    }, 2000);
  };

  return (
    <>
      <div className="text-center mb-8">
        <h1 className="matrix-title">REQUEST MATRIX</h1>
        <p className="matrix-subtitle">
          새로운 썸네일 다운로드 요청 생성 및 관리
        </p>
      </div>

      {/* New Request Form */}
      <div className="matrix-card mb-8">
        <h3 className="matrix-card-title">🚀 새 요청 생성</h3>
        <form onSubmit={handleSubmit} className="matrix-card-content">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                URL <span className="text-red-400">*</span>
              </label>
              <input
                type="url"
                className="matrix-input"
                placeholder="https://example.com/image.jpg"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
                disabled={isSubmitting}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                제목
              </label>
              <input
                type="text"
                className="matrix-input"
                placeholder="요청 제목 (선택사항)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={isSubmitting}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  품질
                </label>
                <select
                  className="matrix-input"
                  value={quality}
                  onChange={(e) => setQuality(e.target.value)}
                  disabled={isSubmitting}
                >
                  <option value="low">낮음</option>
                  <option value="medium">보통</option>
                  <option value="high">높음</option>
                  <option value="original">원본</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  형식
                </label>
                <select
                  className="matrix-input"
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  disabled={isSubmitting}
                >
                  <option value="original">원본 유지</option>
                  <option value="jpg">JPG</option>
                  <option value="png">PNG</option>
                  <option value="webp">WebP</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  너비 (px)
                </label>
                <input
                  type="number"
                  className="matrix-input"
                  placeholder="자동"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  높이 (px)
                </label>
                <input
                  type="number"
                  className="matrix-input"
                  placeholder="자동"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button
              type="submit"
              className="matrix-btn matrix-btn-primary flex-1"
              disabled={isSubmitting || !url}
            >
              {isSubmitting ? (
                <>
                  <div className="matrix-loading mr-2"></div>
                  요청 처리 중...
                </>
              ) : (
                '다운로드 요청'
              )}
            </button>
            
            <button
              type="button"
              className="matrix-btn"
              onClick={() => {
                setUrl('');
                setTitle('');
                setWidth('');
                setHeight('');
              }}
              disabled={isSubmitting}
            >
              초기화
            </button>
          </div>
        </form>
      </div>

      {/* Request History */}
      <div className="matrix-card">
        <h3 className="matrix-card-title">📋 요청 내역</h3>
        <div className="matrix-card-content">
          {requests.length === 0 ? (
            <p className="text-center py-8 opacity-80">아직 요청이 없습니다.</p>
          ) : (
            <div className="space-y-4">
              {requests.map((request) => (
                <div key={request.id} className="border border-gray-700 rounded p-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg mb-2">{request.title}</h4>
                      <p className="text-sm opacity-80 mb-2 break-all">{request.url}</p>
                      <div className="flex gap-4 text-sm">
                        <span>생성: {request.createdAt}</span>
                        {request.completedAt && (
                          <span>완료: {request.completedAt}</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 border rounded text-sm ${statusColors[request.status]}`}>
                        {request.status}
                      </span>
                      
                      <div className="flex gap-2">
                        {request.status === '진행중' && (
                          <button
                            onClick={() => handleCancel(request.id)}
                            className="matrix-btn border-red-500 text-red-400 hover:bg-red-500 hover:text-white text-sm px-3 py-1"
                          >
                            취소
                          </button>
                        )}
                        
                        {request.status === '실패' && (
                          <button
                            onClick={() => handleRetry(request.id)}
                            className="matrix-btn text-sm px-3 py-1"
                          >
                            재시도
                          </button>
                        )}
                        
                        {request.status === '완료' && (
                          <a
                            href="/gallery"
                            className="matrix-btn matrix-btn-primary text-sm px-3 py-1"
                          >
                            갤러리에서 보기
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="matrix-card mt-8">
        <h3 className="matrix-card-title">⚡ 빠른 액션</h3>
        <div className="matrix-card-content">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => setUrl('https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg')}
              className="matrix-btn"
              disabled={isSubmitting}
            >
              YouTube 썸네일 예제
            </button>
            <button
              onClick={() => setUrl('https://via.placeholder.com/800x600')}
              className="matrix-btn"
              disabled={isSubmitting}
            >
              플레이스홀더 이미지
            </button>
            <a href="/gallery" className="matrix-btn text-center">
              갤러리 보기
            </a>
          </div>
        </div>
      </div>
    </>
  );
}