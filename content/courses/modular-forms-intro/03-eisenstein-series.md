---
title: 아이젠슈타인 급수
summary: 복소수를 합의 차례 없이 집합 위에서 더하는 법을 정하고, 코탄젠트의 부분분수 등식을 미분해 정수에 걸친 거듭제곱의 역수의 합을 q 의 급수로 바꾼 뒤, 약수의 거듭제곱의 합의 성질을 정리한다.
concepts:
  - absolutely-summable-complex-function
  - cotangent-partial-fractions-on-upper-half-plane
  - lipschitz-formula
  - divisor-power-sums
---

이 단원에서는 정수의 쌍 $(m, n)$마다 하나씩 있는 복소수를 모두 더합니다. 쌍에는 자연스러운 한 줄이 없으므로 급수로는 다루기 불편합니다. [[absolutely-summable-complex-function|복소수값 함수의 합]]은 절댓값의 합이 유한할 때 합의 차례를 정하지 않고 더하는 법을 정하고, 묶어서 더하기, 순서를 바꾸어 더하기, $n$과 $-n$을 짝지어 더하기가 모두 같은 수를 준다는 것을 한곳에 모읍니다.

다음 두 항목은 정수에 걸친 분수의 합을 $q = \exp(2\pi i z)$의 급수로 바꿉니다. [[cotangent-partial-fractions-on-upper-half-plane|상반평면에서의 코탄젠트 부분분수]]는 이미 아는 쌍곡코탄젠트의 등식을 일치 정리로 상반평면에 옮긴 것입니다. 이 등식의 양변을 거듭 미분하면 [[lipschitz-formula|립시츠 공식]]이 나옵니다. $1/(z + n)^k$을 모든 정수 $n$에 대해 더한 것이 $d^{k-1}q^d$의 급수에 상수를 곱한 것과 같다는 공식입니다.

[[divisor-power-sums|약수의 거듭제곱의 합]]은 $q$의 급수들을 다시 더할 때 계수로 나타나는 산술함수입니다. $d^r q^{dm}$을 모든 자연수의 쌍 $(d, m)$에 대해 더하면 $q^n$의 계수가 $n$의 약수의 $r$제곱의 합이 됩니다. 이 함수가 서로소인 두 수에서 값의 곱이 된다는 것과, 소수 하나를 더 곱할 때의 식도 여기서 증명합니다.
