# 싹딜 보험 랜딩 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 숨은·미청구 보험금 찾기 상담 신청 랜딩(체험용 폼)을 `보험랜딩/`에 만든다.
**Architecture:** 빌드 없는 단일 정적 HTML(인라인 CSS/JS) + `assets/` 이미지. 기존 `유선랜딩/`과 같은 방식.
**Tech Stack:** HTML, CSS, 바닐라 JS, Pretendard(CDN), 힉스필드 생성 이미지(webp, ImageMagick 압축)
**Spec:** docs/superpowers/specs/2026-12-02-insurance-landing-design.md

## Global Constraints
- 브랜드 "싹딜", 메인 딥블루 #1B4DDB, 텍스트 #0F1B2D, 강조 민트 #00D6B5, 배경 #FFFFFF/#F5F8FC
- 근거 없는 금액·단정 표현 금지, 하단 유의 문구 필수
- 폼은 저장·전송하지 않음
- 모바일 375px 우선, 320px~1440px 가로 넘침 없음

## Review Focus
- 320px 화면에서 히어로 카피·폼 가로 넘침 → 넘침 없음
- 필수값 누락·동의 미체크 제출 → 오류 안내, 완료 처리 안 됨
- 휴대폰 번호 숫자만 입력 → 010-0000-0000 자동 하이픈
- 생년월일 6자리 아닌 값 → 오류 안내
- 하단 고정 버튼이 폼 영역에서 폼을 가리지 않음 → 폼 보일 때 숨김

---

### Task 1: 이미지 생성
- [ ] 힉스필드로 히어로 3D 이미지(돋보기·서류·동전, 흰/연블루, 텍스트 없음) 생성
- [ ] `보험랜딩/assets/hero.webp`로 저장, 200KB 이하로 압축

### Task 2: 페이지 구현
**Files:** Create `보험랜딩/index.html`; Modify `index.html`(루트 링크 추가)
- [ ] 스펙 구성 1~7 섹션 마크업·스타일 (모바일 우선)
- [ ] 폼 검증·하이픈·완료 안내, 동의 보기 토글, FAQ 아코디언, 하단 고정 CTA
- [ ] 브라우저 검증: 375/320/1440px 넘침, 폼 Review Focus 항목, 콘솔 오류 0
- [ ] Commit + push
