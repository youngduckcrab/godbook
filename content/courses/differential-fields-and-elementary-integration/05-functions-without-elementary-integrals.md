---
title: 초등함수로 적분되지 않는 함수
summary: 가우스 함수, 프레넬 적분, 사인 적분, 로그 적분, x 의 x 제곱의 원시함수가 어느 열린구간에서도 초등함수가 아님을 증명한다. 적분 문제를 유리함수의 방정식으로 바꾸고, 그 방정식에 해가 없다는 것을 극의 위수와 다항식의 차수로 확인한다.
concepts:
  - exponential-of-a-rational-function-is-transcendental
  - integrals-of-rational-function-times-exponential
  - gaussian-has-no-elementary-antiderivative
  - sums-of-exponentials-with-elementary-integrals
  - sine-integral-is-not-elementary
  - logarithmic-integral-is-not-elementary
  - integral-of-x-to-the-x
  - elementary-integration-examples
---

이 강의의 첫머리에서 물었던 것에 이제 답합니다. $e^{-x^2}$의 원시함수를 초등함수의 식으로 적을 수 없다는 것을 어떻게 증명할까요? 앞 단원의 정리에 의해, 식이 있다면 처음 함수와 같은 재료로 된 미분체 안에 등식이 하나 있어야 합니다. 이 단원은 그 등식이 없다는 것을 함수마다 확인합니다. 결론은 강합니다. 전체에서 한 식으로 적을 수 없다는 것이 아니라, 아무리 짧은 열린구간에서도 초등함수인 원시함수가 없습니다.

앞 단원의 정리를 실제의 함수에 쓰려면 붙인 원소가 초월적이고 새 상수가 생기지 않아야 합니다. [[exponential-of-a-rational-function-is-transcendental|유리함수의 지수와 로그의 초월성]]이 그것을 확인합니다. 그다음 [[integrals-of-rational-function-times-exponential|유리함수와 지수의 곱의 적분]]은 적분 문제를 유리함수 $a$에 대한 방정식 $f = a' + ag'$으로 바꿉니다. 이 방정식의 해는 극의 위수와 차수로 거의 정해지므로, 해가 없다는 것도 짧은 계산으로 보일 수 있습니다.

[[gaussian-has-no-elementary-antiderivative|가우스 함수]]가 첫 번째 적용입니다. 정규분포의 누적함수가 초등함수가 아니라는 것도 여기서 나옵니다. 코사인과 사인은 지수 두 개의 합이므로 [[sums-of-exponentials-with-elementary-integrals|지수의 합의 초등적분]]을 먼저 다루고, 이것으로 프레넬 적분과 [[sine-integral-is-not-elementary|사인 적분]]을 판정합니다. 가우스 함수에서는 차수가, 사인 적분에서는 극의 위수가 모순을 만든다는 것을 견주어 보십시오.

나머지는 로그가 들어 있는 함수입니다. [[logarithmic-integral-is-not-elementary|로그 적분]]에서는 로그를 새 변수로 보고 그 변수에 관한 극을 봅니다. [[integral-of-x-to-the-x|x 의 x 제곱]]에서는 로그를 붙인 체 위에 다시 지수를 붙여 두 층을 차례로 내려갑니다. 마지막 [[elementary-integration-examples|초등적분의 예]]는 유리함수와 로그의 곱을 유수로 판정하고, 모양은 비슷하지만 답이 다른 적분들을 나란히 놓습니다. 원시함수가 없는 함수 둘을 더하거나 빼면 있는 함수가 되기도 하므로, 항마다 따로 판정해서는 안 되는 까닭도 살펴보십시오.
