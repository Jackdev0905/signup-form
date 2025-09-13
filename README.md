# 프로젝트 개요
이 프로젝트는 Next.js + TypeScript 기반의 단계별 회원가입 폼 구현 과제입니다.
회원가입은 3단계로 나뉘며, 완료 후에는 localStorage에 회원 정보를 저장하고 로그인 기능을 제공합니다.


# 기능 요약
1) 회원가입 (Multi-Step Form)
1단계: 아이디, 비밀번호, 이메일, 전화번호
2단계: 생년월일, 성별, 주소(추가 필드)
3단계: SNS 계정 입력

2) 회원가입 - 완료 입력한 정보 localStorage에 저장

3) 로그인 - 회원가입 시 저장된 정보와 비교하여 로그인 성공 여부 판단

## 실행 방법
1) 설치
git clone https://github.com/your-repo/signup-form.git
cd signup-form
npm install

2) 실행
npm run dev

3) 브라우저 접속
http://localhost:3000/signup


## 기술 스택

Next.js (App Router): 페이지 라우팅 및 구조화
TypeScript: 정적 타입 검증으로 안전한 개발
React Hooks (useState): 상태 관리
TailwindCSS: 빠른 UI 스타일링
localStorage: 회원 정보 저장


## 발생한 이슈 & 해결 방법
1) 폼 데이터가 단계 이동 시 초기화됨
문제: useState로 관리한 form 데이터가 다른 step으로 넘어갈 때 값이 날아감
해결: formData를 부모 컴포넌트(SignupPage)에서 관리하고, 각 step에 props로 전달

2) 회원정보 저장 방식
문제: DB가 없으므로 사용자 정보를 저장해야 했음
해결: localStorage를 사용하여 JSON 형식으로 데이터 저장 및 불러오기

3) 로그인 검증
문제: 단순 문자열 비교 시 null 또는 잘못된 JSON parse 오류 발생
해결: localStorage.getItem("user") 존재 여부를 먼저 확인하고 JSON.parse 진행


## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
