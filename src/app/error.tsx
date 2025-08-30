'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="matrix-card text-center">
      <h2 className="matrix-card-title text-red-400">⚠️ 오류가 발생했습니다</h2>
      <div className="matrix-card-content">
        <p className="mb-4">페이지를 불러오는 중 문제가 발생했습니다.</p>
        <button
          onClick={reset}
          className="matrix-btn matrix-btn-primary"
        >
          다시 시도
        </button>
      </div>
    </div>
  );
}