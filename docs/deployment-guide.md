# 🚀 안전한 배포 가이드

## 서버 분리 아키텍처

### 브랜치 → 서버 매핑
- **main** → 프로덕션 서버 (엄격한 보안 검사)
- **staging** → 스테이징 서버 (E2E 테스트)
- **development** → 개발 서버 (빠른 피드백)
- **feature/\*** → 미리보기 환경

## 배포 프로세스

### 1. 자동 배포 (GitHub Actions)
```bash
# 코드 푸시 시 자동 실행
git push origin main        # → 프로덕션 배포
git push origin staging     # → 스테이징 배포  
git push origin development # → 개발 배포
```

### 2. 수동 배포 (로컬)
```bash
# 안전한 배포 스크립트 사용
node scripts/deploy-safe.js

# 또는 npm 스크립트로
npm run deploy:safe
```

## 안전 장치

### 프로덕션 배포 (main)
✅ 보안 감사 (npm audit)  
✅ 코드 품질 (ESLint, TypeScript)  
✅ 성능 테스트  
✅ 수동 승인 필요  
✅ 자동 백업 생성  
✅ 롤백 준비  

### 스테이징 배포 (staging)  
✅ 기본 검사  
✅ E2E 테스트  
✅ 성능 테스트  
✅ 자동 배포  

### 개발 배포 (development)
✅ 기본 검사 (빠른 피드백)  
✅ 자동 배포  

## 보안 설정

### GitHub 환경 보호
1. **Settings → Environments**에서 환경 생성
2. **production** 환경에 보호 규칙 설정:
   - Required reviewers: 1명 이상
   - Deployment branches: main만 허용
   - Wait timer: 0분 (선택적)

### 시크릿 관리
```yaml
# GitHub Secrets 설정 필요
DEPLOY_KEY_PROD     # 프로덕션 서버 SSH 키
DEPLOY_KEY_STAGING  # 스테이징 서버 SSH 키  
DEPLOY_KEY_DEV      # 개발 서버 SSH 키
SERVER_HOST_PROD    # 프로덕션 서버 주소
SERVER_HOST_STAGING # 스테이징 서버 주소
SERVER_HOST_DEV     # 개발 서버 주소
```

## 개발 워크플로우

### 1. 기능 개발
```bash
git checkout -b feature/new-feature
# 개발 작업...
git push origin feature/new-feature
# → 자동으로 미리보기 환경 생성
```

### 2. 개발 서버 테스트
```bash
git checkout development
git merge feature/new-feature
git push origin development
# → 개발 서버 자동 배포
```

### 3. 스테이징 테스트
```bash
git checkout staging
git merge development
git push origin staging  
# → 스테이징 서버 자동 배포 + E2E 테스트
```

### 4. 프로덕션 배포
```bash
git checkout main
git merge staging
git push origin main
# → 보안 검사 + 수동 승인 후 프로덕션 배포
```

## 롤백 절차

### 자동 롤백
- 배포 실패 시 GitHub Actions가 자동 롤백
- 헬스체크 실패 시 이전 버전으로 복구

### 수동 롤백  
```bash
# 백업 태그 확인
git tag -l "backup-*"

# 특정 백업으로 롤백
git reset --hard backup-main-2024-01-15T10-30-00-000Z
git push origin main --force
```

## 모니터링

### 배포 상태 확인
- GitHub Actions 탭에서 배포 진행 상황 확인
- 환경별 배포 상태 모니터링
- 자동 알림 (Slack, 이메일 등)

### 로그 확인
```bash
# 배포 로그 확인
gh run list
gh run view [run-id]

# 서버 상태 확인  
curl https://your-domain.com/health
```

## 문제 해결

### 일반적인 문제들

**보안 감사 실패**
```bash
npm audit fix
npm audit fix --force  # 주의해서 사용
```

**TypeScript 오류**
```bash
npx tsc --noEmit
# 오류 수정 후 다시 시도
```

**빌드 실패**
```bash
npm run build
# 빌드 오류 확인 및 수정
```

### 응급 상황
1. **즉시 롤백**: `git reset --hard [backup-tag]`
2. **서비스 중단**: 로드 밸런서에서 트래픽 차단
3. **핫픽스**: feature/hotfix 브랜치로 긴급 수정
4. **커뮤니케이션**: 팀에 상황 공유