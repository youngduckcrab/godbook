---
title: 세타 함수
summary: 양의 실수 t 에서 exp(−πn²t) 를 모든 정수 n 에 걸쳐 더한 세타 함수를 정의하고, 푸아송 합 공식으로 t 와 1/t 에서의 값을 잇는 변환식을 증명한다. 변환식으로 0 가까이와 무한대에서의 크기를 어림하고, 도함수와 t = 1 에서의 값을 조사한다.
concepts:
  - theta-function
  - theta-transformation-formula
  - theta-function-estimates
  - theta-function-examples
---

4단원의 [[poisson-summation-examples|푸아송 합 공식의 예]]에서 가우스 함수에 푸아송 합 공식을 쓰면 $t$와 $1/t$를 맞바꾸는 등식이 나왔습니다. 이 단원은 그 등식을 하나의 함수의 성질로 읽습니다. 앞의 네 단원 가운데 직접 쓰는 것은 4단원의 이 항목과 [[periodization|함수의 주기화]]에서 정한 양쪽 합의 극한뿐이고, 나머지 도구는 급수와 멱급수 강의의 [[weierstrass-m-test|바이어슈트라스 M 판정법]]과 [[termwise-differentiation-of-series|함수항 급수의 항별 미분]]입니다.

[[theta-function|세타 함수]] $\mathsf{T}(t)$는 $\exp(-\pi n^2 t)$를 모든 정수 $n$에서 더한 값입니다. $n$과 $-n$의 항이 같으므로 $1$에 양의 정수에서의 합의 두 배를 더한 것으로 정의합니다. 등비급수와 비교하면 수렴과 오차의 어림이 함께 나오고, $0$에서 떨어진 곳에서 고르게 수렴하므로 $\mathsf{T}$는 연속입니다.

[[theta-transformation-formula|세타 함수의 변환식]] $\mathsf{T}(1/t) = \sqrt{t}\,\mathsf{T}(t)$가 이 단원의 중심입니다. 증명은 4단원의 등식에 $x = 0$을 넣고 양쪽을 $\mathsf{T}$로 읽는 것이 전부입니다. $t$가 $0$에 가까울 때는 급수의 항이 천천히 줄어 $\mathsf{T}(t)$의 크기를 알기 어려운데, 변환식은 그 값을 $1/t$에서의 값, 곧 거의 $1$인 수로 바꾸어 줍니다.

[[theta-function-estimates|세타 함수의 어림]]은 두 정보를 부등식으로 적습니다. $t \ge 1$에서 $\mathsf{T}(t) - 1$은 $4\exp(-\pi t)$보다 작고, $0 < t \le 1$에서 $\mathsf{T}(t)$는 $t^{-1/2}$과 거의 같습니다.

[[theta-function-examples|세타 함수의 도함수와 값]]은 급수를 항별로 미분하고, 변환식도 미분해 봅니다. $t = 1$은 $t$와 $1/t$가 같은 점이어서, 변환식을 미분한 등식에서 $\mathsf{T}'(1) = -\frac{1}{4}\,\mathsf{T}(1)$이 나옵니다. $\mathsf{T}(1)$이 $1.08$과 $1.1$ 사이라는 것은 $\pi$의 어림과 지수함수의 멱급수만으로 증명합니다.
