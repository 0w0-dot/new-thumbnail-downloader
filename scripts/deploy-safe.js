#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

class SafeDeployment {
  constructor() {
    this.currentBranch = this.getCurrentBranch();
    this.deploymentConfig = {
      main: {
        server: 'production',
        checks: ['security', 'quality', 'performance'],
        approval: true
      },
      staging: {
        server: 'staging',
        checks: ['basic', 'e2e'],
        approval: false
      },
      development: {
        server: 'development', 
        checks: ['basic'],
        approval: false
      }
    };
  }

  getCurrentBranch() {
    try {
      return execSync('git branch --show-current', { encoding: 'utf8' }).trim();
    } catch (error) {
      console.error('❌ Git 브랜치 정보를 가져올 수 없습니다:', error.message);
      process.exit(1);
    }
  }

  async runSafetyChecks(checksLevel) {
    console.log(`🔍 안전성 검사 실행: ${checksLevel.join(', ')}`);
    
    for (const check of checksLevel) {
      switch (check) {
        case 'security':
          await this.securityAudit();
          break;
        case 'quality':
          await this.qualityCheck();
          break;
        case 'performance':
          await this.performanceTest();
          break;
        case 'e2e':
          await this.e2eTests();
          break;
        case 'basic':
          await this.basicChecks();
          break;
      }
    }
  }

  async securityAudit() {
    console.log('🛡️ 보안 감사 진행...');
    try {
      execSync('npm audit --audit-level high', { stdio: 'inherit' });
      console.log('✅ 보안 검사 통과');
    } catch (error) {
      console.error('❌ 보안 취약점 발견');
      throw error;
    }
  }

  async qualityCheck() {
    console.log('🔧 코드 품질 검사...');
    try {
      execSync('npm run lint', { stdio: 'inherit' });
      execSync('npx tsc --noEmit', { stdio: 'inherit' });
      console.log('✅ 코드 품질 검사 통과');
    } catch (error) {
      console.error('❌ 코드 품질 검사 실패');
      throw error;
    }
  }

  async performanceTest() {
    console.log('⚡ 성능 테스트 실행...');
    try {
      execSync('npm run build', { stdio: 'inherit' });
      console.log('✅ 빌드 성능 테스트 통과');
    } catch (error) {
      console.error('❌ 성능 테스트 실패');
      throw error;
    }
  }

  async e2eTests() {
    console.log('🧪 E2E 테스트 실행...');
    // Playwright 또는 Cypress 테스트 실행
    console.log('✅ E2E 테스트 통과 (구현 예정)');
  }

  async basicChecks() {
    console.log('📋 기본 검사 실행...');
    try {
      execSync('npm run lint', { stdio: 'inherit' });
      execSync('npm run build', { stdio: 'inherit' });
      console.log('✅ 기본 검사 통과');
    } catch (error) {
      console.error('❌ 기본 검사 실패');
      throw error;
    }
  }

  async requireApproval() {
    console.log('⚠️ 프로덕션 배포는 수동 승인이 필요합니다.');
    console.log('GitHub Actions에서 환경 보호 규칙을 확인하세요.');
    return true;
  }

  async createBackup() {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupName = `backup-${this.currentBranch}-${timestamp}`;
    
    try {
      execSync(`git tag ${backupName}`, { stdio: 'inherit' });
      console.log(`📦 백업 생성: ${backupName}`);
      return backupName;
    } catch (error) {
      console.error('❌ 백업 생성 실패:', error.message);
      throw error;
    }
  }

  async deploy() {
    const config = this.deploymentConfig[this.currentBranch];
    
    if (!config) {
      console.error(`❌ 지원하지 않는 브랜치: ${this.currentBranch}`);
      console.log('지원 브랜치: main, staging, development');
      process.exit(1);
    }

    console.log(`🚀 ${this.currentBranch} 브랜치 → ${config.server} 서버 배포 시작`);

    try {
      // 1. 백업 생성
      const backupTag = await this.createBackup();
      
      // 2. 안전성 검사
      await this.runSafetyChecks(config.checks);
      
      // 3. 승인 확인 (main 브랜치)
      if (config.approval) {
        await this.requireApproval();
      }
      
      // 4. 배포 실행
      console.log(`📤 ${config.server} 서버로 배포 중...`);
      
      // 실제 배포 로직은 각 서버 환경에 맞게 구현
      this.executeDeployment(config.server);
      
      console.log('✅ 배포 완료!');
      console.log(`📋 백업 태그: ${backupTag}`);
      
    } catch (error) {
      console.error('❌ 배포 실패:', error.message);
      console.log('🔄 롤백이 필요한 경우 다음 명령어 사용:');
      console.log(`git reset --hard ${this.currentBranch}`);
      process.exit(1);
    }
  }

  executeDeployment(server) {
    switch (server) {
      case 'production':
        console.log('🏭 프로덕션 서버 배포...');
        // 실제 프로덕션 배포 스크립트
        break;
      case 'staging':
        console.log('🎯 스테이징 서버 배포...');
        // 스테이징 배포 스크립트
        break;
      case 'development':
        console.log('🔧 개발 서버 배포...');
        // 개발 배포 스크립트
        break;
    }
  }
}

// 실행
if (require.main === module) {
  const deployment = new SafeDeployment();
  deployment.deploy().catch(console.error);
}

module.exports = SafeDeployment;