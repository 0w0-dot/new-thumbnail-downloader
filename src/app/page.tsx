export default function Home() {
  return (
    <>
      <div className="text-center mb-8">
        <h1 className="matrix-title">Thumbnail Downloader</h1>
        <p className="matrix-subtitle">
          다양한 플랫폼에서 썸네일을 간편하게 다운로드
        </p>
      </div>

      <div className="matrix-grid">
        <div className="matrix-card">
          <h3 className="matrix-card-title">⚡ 고성능 다운로드</h3>
          <div className="matrix-card-content">
            <p>최신 웹 기술을 사용하여 빠르고 안정적인 썸네일 다운로드를 제공합니다.</p>
            <ul className="mt-4 space-y-2">
              <li>• 동시 다중 다운로드</li>
              <li>• 자동 품질 최적화</li>
              <li>• 배치 처리 지원</li>
            </ul>
          </div>
        </div>

        <div className="matrix-card">
          <h3 className="matrix-card-title">🎨 스마트 생성</h3>
          <div className="matrix-card-content">
            <p>AI 기반 썸네일 생성 및 편집 도구를 통해 완벽한 결과물을 만들어보세요.</p>
            <ul className="mt-4 space-y-2">
              <li>• 자동 크롭 & 리사이징</li>
              <li>• 텍스트 오버레이</li>
              <li>• 필터 & 이펙트</li>
            </ul>
          </div>
        </div>

        <div className="matrix-card">
          <h3 className="matrix-card-title">📊 실시간 관리</h3>
          <div className="matrix-card-content">
            <p>모든 작업을 실시간으로 모니터링하고 효율적으로 관리할 수 있습니다.</p>
            <ul className="mt-4 space-y-2">
              <li>• 진행 상황 추적</li>
              <li>• 히스토리 관리</li>
              <li>• 통계 분석</li>
            </ul>
          </div>
        </div>

        <div className="matrix-card">
          <h3 className="matrix-card-title">🔐 보안 시스템</h3>
          <div className="matrix-card-content">
            <p>엔터프라이즈급 보안으로 안전하게 작업하세요.</p>
            <ul className="mt-4 space-y-2">
              <li>• 암호화된 전송</li>
              <li>• 접근 제어</li>
              <li>• 감사 로깅</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="text-center mt-12">
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="/gallery" className="matrix-btn matrix-btn-primary">
            갤러리 보기
          </a>
          <a href="/requests" className="matrix-btn">
            새 요청 생성
          </a>
        </div>
      </div>

      <div className="matrix-card mt-8">
        <h3 className="matrix-card-title">🚀 시작하기</h3>
        <div className="matrix-card-content">
          <p>간단한 3단계로 시작하세요:</p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl mb-2">1</div>
              <h4 className="text-lg font-semibold mb-2">URL 입력</h4>
              <p className="text-sm opacity-80">다운로드할 이미지 URL을 입력합니다</p>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-2">2</div>
              <h4 className="text-lg font-semibold mb-2">옵션 설정</h4>
              <p className="text-sm opacity-80">크기, 품질 등 원하는 옵션을 선택합니다</p>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-2">3</div>
              <h4 className="text-lg font-semibold mb-2">다운로드</h4>
              <p className="text-sm opacity-80">처리된 썸네일을 다운로드 받습니다</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
