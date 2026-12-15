---
title: 베르트랑 공준
summary: 에르되시의 증명으로 모든 자연수 n 에 대하여 n < p ≤ 2n 인 소수 p 가 있다는 베르트랑 공준을 증명한다. n ≥ 512 에서는 중심 이항계수의 아래 어림과 소수가 없을 때의 위 어림이 어긋나는 것을, 작은 n 에서는 소수의 목록을 쓰고, 따름으로 소수와 그 두 배 사이의 소수와 n! 이 제곱수가 아니라는 것을 얻는다.
concepts:
  - bertrand-main-inequality
  - central-binomial-without-bertrand-prime
  - bertrand-postulate
  - bertrand-postulate-consequences
  - bertrand-postulate-examples
---

이 단원은 2단원 "이항계수와 체비쇼프 어림"을 먼저 읽는다고 가정합니다. 특히 [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]과 [[primes-in-central-binomial|중심 이항계수의 소인수]], [[chebyshev-theta|체비쇼프 함수 ϑ]]의 진술을 번호로 인용합니다.

[[bertrand-main-inequality|베르트랑 증명의 주 부등식]]은 실수 $x \ge 512$에서 $\ln x + \sqrt{2x} \ln(2x) + \frac{2x}{3} \ln 4 < x \ln 4$이고, 정수 꼴로 바닥을 씌워도 그렇다는 것입니다. 볼록성을 쓰지 않고, $t = \sqrt{2x}$로 바꾼 함수가 $t = 32$에서 음수이고 그 뒤로 줄어든다는 것을 미분으로 보입니다. 정수 꼴은 $n = 450$에서 성립하지 않으므로 문턱을 아무렇게나 낮출 수는 없습니다.

[[central-binomial-without-bertrand-prime|베르트랑의 소수가 없을 때의 위 어림]]은 $C(2n, n)$의 소인수를 $\sqrt{2n}$ 이하, $2n/3$ 이하, $n$과 $2n$ 사이의 세 무리로 나눠 $\ln C(2n, n)$을 어림합니다. $n < p \le 2n$인 소수가 없으면 마지막 무리가 비어 위 어림이 작아집니다.

[[bertrand-postulate|베르트랑 공준]]은 두 어림을 합칩니다. $n \ge 512$에서 소수가 없다면 $\ln C(2n, n)$이 위 어림 이하인데, 중심 이항계수의 아래 어림과 주 부등식이 그보다 큰 값을 주어 모순입니다. $n \le 511$은 소수의 목록 $2, 3, 5, 7, 13, 23, 43, 83, 163, 317, 521$로 다루고, 각 수가 소수라는 것은 그 제곱근 이하인 소수로 나누어 보는 것으로 확인합니다. 실수 $x \ge 1$에 대한 꼴과 $p < 2n$인 꼴도 함께 진술합니다.

[[bertrand-postulate-consequences|베르트랑 공준의 따름]]은 모든 소수 $p$에 $p < q < 2p$인 소수 $q$가 있다는 것과, $n \ge 2$이면 $n/2$보다 큰 소수가 $n!$에 지수 $1$로 나타나서 $n!$이 제곱수가 아니라는 것입니다. [[bertrand-postulate-examples|베르트랑 공준의 예]]는 $n = 10$에서 공준이 말하는 소수를 모두 찾고, 그 $n$에서는 큰 $n$의 논법이 모순을 주지 못한다는 것을 수치로 보입니다.
