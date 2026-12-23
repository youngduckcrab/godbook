---
title: 무게 2 의 급수와 판별식
summary: 무게 2 의 아이젠슈타인 급수가 모듈러 형식에서 어긋나는 만큼을 정확히 구하고, 그것을 로그 도함수로 갖는 함수로 모듈러 판별식을 만든다. 모듈러 판별식이 상반평면에 영점이 없는 무게 12 인 첨점 형식임을 증명하고, 그 계수인 라마누잔 τ 함수의 점화식을 얻는다.
concepts:
  - weight-two-eisenstein-series
  - transformation-of-weight-two-eisenstein-series
  - modular-discriminant
  - product-formula-for-discriminant
  - discriminant-is-a-cusp-form
  - ramanujan-tau-function
---

앞 단원의 아이젠슈타인 급수는 $1/(mz + n)^k$을 정수의 쌍에 걸쳐 더한 것이었고, $k$가 $2$보다 크다는 것이 꼭 필요했습니다. 이 단원에서는 $k = 2$인 경우를 봅니다. 이때는 절댓값의 합이 유한하지 않아서, 더하는 차례를 정해야 합이 뜻을 갖습니다.

[[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]] $\mathbf{E}_2$는 $1 - 24q - 72q^2 - 96q^3 - \cdots$라는 $q$의 급수로 정합니다. $q^n$의 계수는 $-24\sigma_1(n)$입니다. 이것이 $n$에 대해 먼저 더한 합이고, $z$를 $-1/z$로 바꾸면 $m$에 대해 먼저 더한 합이 된다는 것을 먼저 확인합니다. [[transformation-of-weight-two-eisenstein-series|E₂ 의 변환식]]에서는 두 합의 차를 구합니다. 차는 $-2\pi i/z$이고 $0$이 아니므로, $\mathbf{E}_2$는 모듈러 형식이 아닙니다. 대신 어긋나는 항이 $z$의 간단한 식으로 정확히 적힙니다. 이 단원에서 가장 긴 증명이고, 급수의 차례를 바꿀 때 무엇을 확인해야 하는지를 잘 보여 줍니다.

이 어긋남을 거꾸로 이용합니다. [[modular-discriminant|모듈러 판별식]] $\mathbf{\Delta}$는 $\mathbf{D}\mathbf{\Delta} = \mathbf{E}_2\mathbf{\Delta}$가 되도록 지수함수로 만든 함수입니다. 지수함수의 값은 $0$이 아니므로 $\mathbf{\Delta}$에는 영점이 없습니다. [[product-formula-for-discriminant|Δ 의 곱 공식]]은 같은 함수가 $q$에 $(1 - q^n)^{24}$을 차례로 곱해 가는 곱의 극한이라는 것을 보입니다. 정의에서 $\sigma_1(n)/n$이 나타난 까닭이 여기서 드러납니다.

[[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]]에서 $\mathbf{E}_2$의 어긋난 항이 무게 $12$로 바뀝니다. $\mathbf{\Delta}(-1/z)$와 $z^{12}\mathbf{\Delta}(z)$의 로그 도함수가 같고, $z = i$에서 두 값이 같기 때문입니다. 상수항이 $0$이면서 상반평면에 영점이 없는 이 형식으로 다른 모듈러 형식을 나누어도 정칙함수가 됩니다.

끝으로 $\mathbf{\Delta}$의 계수에 [[ramanujan-tau-function|라마누잔 τ 함수]]라는 이름을 붙이고, $\mathbf{D}\mathbf{\Delta} = \mathbf{E}_2\mathbf{\Delta}$의 양변에서 계수를 견주어 값을 하나씩 셈하는 점화식을 얻습니다.
