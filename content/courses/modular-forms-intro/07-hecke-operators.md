---
title: 헤케 작용소의 첫걸음
summary: 소수마다 모듈러 형식을 모듈러 형식으로 보내는 선형사상을 만들고, 그 고유벡터의 계수가 곱셈적이라는 것에서 라마누잔 τ 함수의 곱셈성을 얻는다. 첨점 형식의 계수의 크기와 법 691 의 합동식, 무게 24 의 계산도 다룬다.
concepts:
  - hecke-operator
  - hecke-operators-on-q-expansions
  - hecke-operators-commute
  - hecke-eigenform
  - multiplicativity-of-tau
  - coefficient-bound-for-cusp-forms
  - ramanujan-congruence-modulo-691
  - hecke-operator-examples
---

라마누잔 τ 함수의 값 $\boldsymbol{\tau}(2) = -24$, $\boldsymbol{\tau}(3) = 252$, $\boldsymbol{\tau}(6) = -6048$을 보면 $-24 \cdot 252 = -6048$입니다. 우연일까요? 이 단원은 우연이 아니라는 것을 증명합니다. 도구는 소수 $p$마다 하나씩 있는 [[hecke-operator|헤케 작용소]] $\mathbf{T}_p$입니다. $f(pz)$와 $f((z + b)/p)$ 꼴의 값을 모아 만들고, 모듈러 형식을 같은 무게의 모듈러 형식으로 보냅니다. [[hecke-operators-on-q-expansions|헤케 작용소와 q-전개]]는 이 작용소가 계수에 하는 일을 한 줄의 식으로 적고, [[hecke-operators-commute|헤케 작용소는 서로 바뀐다]]는 그 식에서 두 작용소의 순서를 바꾸어도 된다는 것을 얻습니다.

모든 헤케 작용소가 상수배로만 바꾸는 형식이 [[hecke-eigenform|헤케 고유형식]]입니다. 여기서 말하는 고윳값과 고유벡터는 복소 선형대수에서 체 위의 벡터공간에 대해 정한 것 그대로이고, 벡터가 함수일 뿐입니다. 고유형식의 $q$의 계수를 $1$로 맞추면 계수가 곱셈적입니다. 무게 $12$인 첨점 형식의 공간은 $1$차원이라 $\mathbf{\Delta}$는 저절로 고유형식이고, 그래서 [[multiplicativity-of-tau|τ 의 곱셈성]]이 나옵니다.

이어지는 두 항목은 헤케 작용소를 쓰지 않습니다. [[coefficient-bound-for-cusp-forms|첨점 형식의 계수의 어림]]은 기본 영역과 코시 부등식으로 계수의 크기를 누릅니다. [[ramanujan-congruence-modulo-691|라마누잔의 합동식]]은 $\boldsymbol{\tau}(n)$을 $691$로 나눈 나머지가 $n$의 약수의 $11$제곱의 합을 나눈 나머지와 같다는 정리입니다.

마지막 [[hecke-operator-examples|헤케 작용소의 예]]에서는 첨점 형식의 공간이 처음으로 $2$차원이 되는 무게 $24$에서 $\mathbf{T}_2$의 행렬을 구합니다. 성분은 모두 정수이지만 고윳값에는 $\sqrt{144169}$가 나타납니다.
