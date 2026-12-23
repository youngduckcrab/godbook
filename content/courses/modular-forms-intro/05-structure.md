---
title: 모듈러 형식의 공간
summary: 첨점 형식을 모듈러 판별식으로 나누어 무게를 12 씩 줄이는 방법으로 모듈러 형식의 공간이 모두 유한차원임을 보이고 차원 공식을 얻는다. 모든 모듈러 형식을 𝐄₄ 와 𝐄₆ 으로 나타내고, 1차원인 공간에서 계수를 견주어 약수의 거듭제곱의 합의 항등식과 라마누잔의 미분 항등식을 증명한다.
concepts:
  - cusp-forms-are-multiples-of-discriminant
  - modular-forms-of-small-weight
  - dimension-of-spaces-of-modular-forms
  - first-coefficients-determine-modular-form
  - discriminant-from-e4-and-e6
  - e4-e6-generate-modular-forms
  - divisor-sum-identities
  - ramanujan-differential-identities
---

앞의 두 단원에서 모듈러 형식의 예를 만들었습니다. 이 단원에서는 그 밖에 무엇이 있는지를 묻습니다. 답은 놀랄 만큼 간단합니다. 무게마다 공간은 유한차원이고, 모든 모듈러 형식은 $\mathbf{E}_4$와 $\mathbf{E}_6$으로 만들 수 있습니다.

열쇠는 $\mathbf{\Delta}$로 나누는 것입니다. $\mathbf{\Delta}$는 상반평면에 영점이 없고 $q$-전개가 꼭 $q$에서 시작하므로, [[cusp-forms-are-multiples-of-discriminant|첨점 형식은 모두 Δ 의 배수]]이고 나눈 몫은 무게가 $12$ 작은 모듈러 형식입니다. 무게가 음수이면 영함수뿐이라는 것을 보이면 [[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]이 모두 정해지고, 거기서 $12$씩 올라가 [[dimension-of-spaces-of-modular-forms|공간의 차원]]을 얻습니다. 차원을 알면 [[first-coefficients-determine-modular-form|처음 몇 계수]]만 견주어 두 형식이 같은지 판정할 수 있습니다.

그다음에는 공간을 채우는 재료를 찾습니다. $\mathbf{\Delta}$ 자신이 [[discriminant-from-e4-and-e6|E₄ 의 세제곱과 E₆ 의 제곱의 차를 1728 로 나눈 것]]이고, 이 등식에서 라마누잔 함수의 값이 모두 정수라는 것이 나옵니다. 이것을 쓰면 [[e4-e6-generate-modular-forms|E₄ 와 E₆ 의 거듭제곱의 곱]]이 무게마다 기저가 된다는 것을 보일 수 있습니다.

끝의 두 항목은 이 구조를 정수에 관한 등식으로 바꿉니다. 공간이 $1$차원이면 상수항이 같은 두 형식은 같은 함수이고, 그 계수도 모두 같습니다. 이 한 가지 논법으로 [[divisor-sum-identities|약수의 거듭제곱의 합의 항등식]]을 증명합니다. 모듈러 형식이 아닌 $\mathbf{E}_2$와 도함수까지 넣으면 [[ramanujan-differential-identities|라마누잔의 미분 항등식]]이 되고, 여기서 $\sigma_1$이 든 합의 항등식도 나옵니다.
