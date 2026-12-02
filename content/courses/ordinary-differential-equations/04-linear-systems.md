---
title: 선형 연립 방정식
summary: 구간 위의 행렬값 함수의 연속, 미분, 적분을 성분마다 정의하고, 곱의 미분 규칙, 행렬식과 역행렬의 도함수, 닫힌구간에서의 연산자 노름의 어림, 적분의 미적분의 기본정리를 증명한다.
concepts:
  - matrix-valued-functions
  - linear-system-existence-and-uniqueness
  - solution-space-of-linear-system
  - fundamental-matrix
---

[[matrix-valued-functions|행렬값 함수]]는 구간의 시각마다 행렬 하나를 정하는 함수입니다. 연속, 미분, 적분을 모두 성분마다 정하므로 해석학 입문과 리만 적분 강의의 실함수의 미적분을 그대로 옮겨 씁니다. 다만 곱의 미분에서는 실수의 곱과 달리 행렬의 곱의 순서를 지켜야 합니다.

이 항목은 선형대수 2 강의의 [[determinant|행렬식]]과 [[adjugate-formula|수반행렬과 역행렬의 공식]], 다변수 해석학 강의의 [[operator-norm|연산자 노름]]과 [[continuity-into-linear-maps|선형사상값 함수의 연속]]을 씁니다. 행렬값 함수 $A$의 연속은 시각마다의 선형사상 $T_{A(t)}$가 연산자 노름 거리로 연속인 것과 같고, 그래서 연속인 $A$에는 닫힌구간마다 $\lVert A(t)v \rVert \le K\lVert v \rVert$인 상수 $K$가 있습니다. 행렬식의 도함수는 한 행씩 미분한 행렬들의 행렬식의 합이고, 행렬식이 $0$이 되지 않는 행렬값 함수 $X$의 역행렬의 도함수는 $-X^{-1}X'X^{-1}$입니다.
