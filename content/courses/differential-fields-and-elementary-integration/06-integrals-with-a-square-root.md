---
title: 제곱근이 든 적분
summary: 다항식의 제곱근을 유리함수체에 붙인 체에서 원소를 점마다 전개해 극과 유수를 정하고, 다항식을 제곱근으로 나눈 식이 초등적으로 적분될 조건을 다항식의 등식으로 바꾼다. 제1종 타원적분과 타원의 호의 길이가 초등함수가 아니라는 것을 증명한다.
concepts:
  - square-root-field-of-a-polynomial
  - expansions-of-a-square-root-field
  - elements-without-poles-are-constant
  - integrals-with-a-square-root
  - elliptic-integrals-are-not-elementary
  - square-root-integral-examples
---

$\dfrac{1}{\sqrt{1 - x^2}}$은 아크사인을 미분한 것이고 $\dfrac{1}{\sqrt{1 + x^2}}$은 로그로 적분됩니다. 그런데 근호 안의 차수를 하나나 둘 올린 $\dfrac{1}{\sqrt{1 + x^3}}$과 $\dfrac{1}{\sqrt{1 + x^4}}$은 어떤 치환을 해도 풀리지 않습니다. 이 단원은 그 까닭을 증명합니다.

유리함수를 적분할 때는 분모의 근마다 극과 유수를 보았습니다. 제곱근이 든 식에서도 같은 일을 하려고 먼저 [[square-root-field-of-a-polynomial|다항식의 제곱근을 붙인 체]]를 정하고, 그 원소를 한 점의 가까이에서 로랑 급수로 쓰는 방법을 [[expansions-of-a-square-root-field|제곱근을 붙인 체의 국소 전개]]에서 마련합니다. 근호 안의 다항식이 $0$이 되는 점과 무한대에서는 변수를 바꾸어야 합니다. 변수를 바꾸면 미분에 비율이 곱해진다는 것을 눈여겨보십시오.

극이 어디에도 없는 원소는 상수라는 [[elements-without-poles-are-constant|극이 없는 원소는 상수이다]]가 다음 디딤돌입니다. 제곱근의 부호를 바꾼 켤레와 더하고 곱해 유리함수의 문제로 바꿉니다. 이것과 초등적분에 관한 리우빌 정리를 합치면 [[integrals-with-a-square-root|제곱근이 든 식이 초등적으로 적분될 조건]]을 얻습니다. 무한대의 유수가 $0$이면 로그는 필요 없고, 다항식 하나가 있는지만 확인하면 됩니다.

판정을 쓰는 일은 차수를 비교하는 것으로 끝나는 때가 많습니다. [[elliptic-integrals-are-not-elementary|제1종 타원적분은 초등적이 아니다]]에서는 삼차 이상의 다항식의 제곱근의 역수를 다루고, 삼차식에서는 중근이 있는지가 답을 가른다는 것을 봅니다. [[square-root-integral-examples|제곱근이 든 적분의 예]]에서는 제곱근 자체와 타원의 호의 길이를 다루고, 겉모양이 비슷한데도 적분되는 식을 나란히 놓습니다.
