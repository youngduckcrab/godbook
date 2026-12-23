---
title: 아이젠슈타인 급수
summary: 복소수를 합의 차례 없이 집합 위에서 더하는 법을 정하고, 코탄젠트의 부분분수 등식을 미분해 정수에 걸친 거듭제곱의 역수의 합을 q 의 급수로 바꾼 뒤, 정수의 쌍에 걸친 거듭제곱의 역수의 합인 아이젠슈타인 급수를 정한다. 그 q-전개를 약수의 거듭제곱의 합으로 구해 무게 4 이상인 짝수마다 상수항이 1 인 모듈러 형식 하나를 얻고, 처음 계수와 특별한 점에서의 값을 계산한다.
concepts:
  - absolutely-summable-complex-function
  - cotangent-partial-fractions-on-upper-half-plane
  - lipschitz-formula
  - eisenstein-series
  - divisor-power-sums
  - q-expansion-of-eisenstein-series
  - eisenstein-series-examples
  - eisenstein-series-over-coprime-pairs
---

지금까지 예로 든 모듈러 형식은 상수함수뿐이었습니다. 이 단원에서는 상수가 아닌 모듈러 형식을 만듭니다. 재료는 상반평면의 점 $z$와 정수의 쌍 $(m, n)$으로 만든 $1/(mz + n)^k$이고, 이런 복소수를 쌍마다 하나씩 모두 더합니다. 쌍에는 자연스러운 한 줄이 없으므로 급수로는 다루기 불편합니다. [[absolutely-summable-complex-function|복소수값 함수의 합]]은 절댓값의 합이 유한할 때 합의 차례를 정하지 않고 더하는 법을 정하고, 묶어서 더하기, 순서를 바꾸어 더하기, $n$과 $-n$을 짝지어 더하기가 모두 같은 수를 준다는 것을 한곳에 모읍니다.

다음 두 항목은 정수에 걸친 분수의 합을 $q = \exp(2\pi i z)$의 급수로 바꿉니다. [[cotangent-partial-fractions-on-upper-half-plane|상반평면에서의 코탄젠트 부분분수]]는 이미 아는 쌍곡코탄젠트의 등식을 일치 정리로 상반평면에 옮긴 것입니다. 이 등식의 양변을 거듭 미분하면 [[lipschitz-formula|립시츠 공식]]이 나옵니다. $1/(z + n)^k$을 모든 정수 $n$에 대해 더한 것이 $d^{k-1}q^d$의 급수에 상수를 곱한 것과 같다는 공식입니다.

[[eisenstein-series|아이젠슈타인 급수]] $\mathbf{G}_k$는 $(0, 0)$이 아닌 모든 쌍에 걸친 $1/(mz + n)^k$의 합입니다. $k \ge 3$이면 이 합은 절대합가능하고 $z$의 정칙함수가 됩니다. $z$를 $z + 1$이나 $-1/z$로 바꾸는 것은 쌍의 이름표를 바꾸는 일이므로, 모듈러 형식의 두 변환 등식이 쌍을 옮겨 다시 더하는 것으로 나옵니다. $k$가 홀수이면 항이 서로 지워져 영함수가 되므로 그 뒤로는 $4$ 이상인 짝수 $k$만 봅니다.

[[divisor-power-sums|약수의 거듭제곱의 합]]은 $q$의 급수들을 다시 더할 때 계수로 나타나는 산술함수입니다. $d^r q^{dm}$을 모든 자연수의 쌍 $(d, m)$에 대해 더하면 $q^n$의 계수가 $n$의 약수의 $r$제곱의 합이 됩니다. 이 함수가 서로소인 두 수에서 값의 곱이 된다는 것과, 소수 하나를 더 곱할 때의 식도 여기서 증명합니다.

이 준비가 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]에서 만납니다. 합을 $m$마다 묶어 립시츠 공식을 쓰고 약수로 다시 묶으면 $\mathbf{G}_k$의 $q$-전개가 나오고, 그래서 $\mathbf{G}_k$가 $\infty$에서 유계라는 것까지 확인되어 모듈러 형식이 됩니다. 상수항이 $1$이 되게 나눈 $\mathbf{E}_k$의 계수는 유리수입니다. 예컨대 $\mathbf{E}_4$의 $q^n$의 계수는 $n$의 약수의 세제곱의 합의 $240$배입니다.

마지막 두 항목은 이 함수들을 가까이에서 봅니다. [[eisenstein-series-examples|아이젠슈타인 급수의 예]]는 처음 계수들을 계산하고, 변환 등식만으로 $\mathbf{E}_6(i) = 0$과 $\mathbf{E}_4(\rho) = 0$을 얻습니다. [[eisenstein-series-over-coprime-pairs|서로소인 쌍 위의 아이젠슈타인 급수]]는 쌍을 최대공약수로 나누어 $\mathbf{E}_k$를 서로소인 쌍에만 걸친 합으로 다시 적습니다.
