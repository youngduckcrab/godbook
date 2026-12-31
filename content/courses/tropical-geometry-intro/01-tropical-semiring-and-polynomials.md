---
title: 열대 반환과 한 변수 열대 다항식
summary: 최솟값과 덧셈으로 이루어진 열대 반환을 정의하고, 한 변수 열대 다항식의 근과 중복도를 정한다. 열대 다항식이 함수로서 일차식의 곱으로 한 가지로 쓰인다는 기본정리와, 같은 함수를 주는 계수 가운데 가장 작은 것을 구하는 법을 증명한다.
concepts:
  - tropical-semiring
  - maslov-dequantization
  - tropical-polynomial-in-one-variable
  - fundamental-theorem-of-tropical-algebra
  - least-coefficient-form
  - tropical-polynomial-examples
---

덧셈과 곱셈을 바꾸면 대수는 얼마나 달라질까요? 이 단원은 덧셈을 최솟값으로, 곱셈을 보통의 덧셈으로 바꾼 [[tropical-semiring|열대 반환]]에서 시작합니다. 결합법칙과 분배법칙은 남고 뺄셈은 사라집니다. 뺄셈 없이도 할 수 있는 일이 꽤 많다는 것을 보는 것이 이 단원의 목표입니다.

이 계산은 뜬금없이 만든 것이 아닙니다. [[maslov-dequantization|로그로 본 열대 덧셈]]은 양수의 덧셈을 로그 눈금으로 옮긴 뒤 눈금을 거칠게 하면 최솟값이 된다는 것을 부등식 하나로 보여 줍니다. 급하면 건너뛰어도 뒤를 읽는 데 지장이 없습니다.

이어서 [[tropical-polynomial-in-one-variable|한 변수 열대 다항식]]을 봅니다. 값이 $0$이 되는 점 대신, 최솟값을 주는 항이 둘 이상인 점을 근이라고 부릅니다. 그래프로 보면 꺾이는 점입니다. 계수가 다른 다항식이 같은 함수를 줄 수 있으므로, 근과 중복도가 함수만으로 정해진다는 것을 꼭 확인하고 넘어가세요.

[[fundamental-theorem-of-tropical-algebra|열대 대수학의 기본정리]]는 근을 중복도까지 세면 가장 큰 지수와 가장 작은 지수의 차와 같고, 함수가 일차식의 곱으로 한 가지로 쓰인다고 말합니다. [[least-coefficient-form|최소 계수 꼴]]은 같은 함수를 주는 계수 가운데 가장 작은 것을 찾고, 그것을 이은 꺾인 선의 기울기에서 근을 읽습니다. 이 꺾인 선이 뉴턴 다각형입니다. 증명보다 [[tropical-polynomial-examples|열대 다항식의 예]]를 먼저 훑어보고 돌아와도 좋습니다. 손으로 두세 개만 계산해 보면 정리가 무엇을 말하는지 분명해집니다.
