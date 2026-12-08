---
title: 최선 근사
summary: 실수를 분모가 작은 분수로 얼마나 잘 근사할 수 있는지를 다룬다. 비둘기집 원리로 디리클레 근사 정리를 보이고, 무리수의 수렴분수의 오차를 다음 항으로 어림한다. 분모를 곱한 |qx − p| 로 재는 둘째 종류의 최선 유리 근사를 정의하고, 최선 근사가 정확히 수렴분수(a₁ = 1 일 때의 c₀ 은 빼고)라는 것을 증명한다. 끝으로 |x − p/q| < 1/(2q²) 이면 p/q 가 수렴분수라는 르장드르의 판정을 얻는다.
concepts:
  - dirichlet-approximation-theorem
  - convergent-error-bounds
  - best-approximation-of-the-second-kind
  - convergents-are-best-approximations
  - legendre-convergent-criterion
---

이 단원은 1단원과 2단원, 그리고 수학의 언어의 [[pigeonhole-principle|비둘기집 원리]]를 먼저 읽는다고 가정합니다.

[[dirichlet-approximation-theorem|디리클레 근사 정리]]는 연분수를 쓰지 않습니다. 실수 $x$와 자연수 $N$이 주어지면 $kx$의 소수 부분 $N + 1$개와 점 $1$을 길이 $\dfrac{1}{N + 1}$인 칸 $N + 1$개에 넣고, 같은 칸에 든 두 점에서 $1 \le q \le N$이고 $|qx - p| \le \dfrac{1}{N + 1}$인 정수 $p$, $q$를 얻습니다. 나누면 $\Bigl|x - \dfrac{p}{q}\Bigr| < \dfrac{1}{q^2}$이고, $p$와 $q$는 서로소로 잡을 수 있으며, $x$가 무리수이면 부등식이 엄격해집니다.

2단원의 수렴분수는 이런 근사를 실제로 만들어 줍니다. [[convergent-error-bounds|수렴분수의 오차 어림]]은 무리수 $x$의 연분수 전개의 수렴분수를 "$x$의 수렴분수"라 부르고, 2단원의 오차 공식에서 $\dfrac{1}{(a_{n+1} + 2) q_n^2} < |x - c_n| < \dfrac{1}{a_{n+1} q_n^2}$을 끌어냅니다. 다음 항 $a_{n+1}$이 클수록 $c_n$이 유난히 가깝다는 뜻입니다. 또 $|q_n x - p_n|$과 $|x - c_n|$은 $n$이 커질수록 엄격하게 줄어들어, 수렴분수는 모두 서로 다르고 $\dfrac{1}{q^2}$보다 가까운 기약분수를 분모가 얼마든지 큰 것까지 줍니다.

수렴분수가 "가장 좋은" 근사라는 말을 정확히 하려고 [[best-approximation-of-the-second-kind|둘째 종류의 최선 유리 근사]]를 정의합니다. 기약분수 $\dfrac{p}{q}$가 분모가 $q$ 이하인 다른 모든 분수보다 $|qx - p|$가 엄격하게 작으면 최선 근사입니다. [[convergents-are-best-approximations|수렴분수와 최선 근사]]는 분모가 $q_{n+1}$보다 작은 분수는 $|q_n x - p_n|$보다 작은 값을 낼 수 없다는 부등식을 증명하고, 여기서 $n \ge 1$인 수렴분수가 모두 최선 근사이고 거꾸로 최선 근사는 모두 수렴분수라는 것을 얻습니다. $c_0$만은 예외여서, 최선 근사인 것은 정확히 $a_1 \ge 2$일 때입니다. 황금비처럼 $a_1 = 1$이면 분모가 같은 $c_1$이 더 가깝습니다.

[[legendre-convergent-criterion|르장드르의 수렴분수 판정]]은 연분수를 계산하지 않고 수렴분수를 알아보는 방법입니다. 무리수 $x$에 $\Bigl|x - \dfrac{p}{q}\Bigr| < \dfrac{1}{2q^2}$인 분수는 최선 근사이므로 수렴분수입니다. 예를 들어 $x_0^2 - 2y_0^2 = \pm 1$인 자연수의 분수 $\dfrac{x_0}{y_0}$은 $\sqrt{2}$의 수렴분수입니다. 제곱수가 아닌 자연수 $d$에서 $x_0^2 - dy_0^2 = \pm 1$인 자연수 $x_0$, $y_0$의 분수 $\dfrac{x_0}{y_0}$이 $\sqrt{d}$의 수렴분수라는 것도 같은 계산으로 나오며, 이것이 이 판정의 대표적인 쓰임입니다.
