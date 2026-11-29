---
title: 이상적분
summary: 유계가 아닌 구간의 기호를 정하고, 국소 적분가능한 함수의 한 끝이 이상인 적분과 양 끝이 이상인 적분을 정의한다. 끝에서의 수렴을 구간의 한 점으로 정해 끝이 실수일 때와 무한대일 때를 한 문장으로 다루고, 리만 적분이 있는 곳에서는 이상적분이 그것과 같다는 것을 증명한다. 이어서 이상적분의 선형성·단조성·부분적분, 코시 판정법, 거듭제곱·지수·로그의 이상적분, 치환을 증명한다.
concepts:
  - unbounded-interval-notation
  - improper-integral
  - improper-integral-on-open-interval
  - improper-and-riemann-integral
  - properties-of-improper-integrals
  - cauchy-criterion-for-improper-integrals
  - p-integrals
  - change-of-variables-in-improper-integrals
---

리만 적분 강의의 [[riemann-integral|리만 적분]]은 닫힌구간 위의 유계함수에만 있습니다. 이 단원은 정의역에서 끝점 하나가 빠졌거나 구간이 한쪽으로 끝없이 뻗은 경우로 적분을 넓힙니다. 이 강의의 1단원에서 본 [[one-sided-limit|한쪽 극한]]과 [[limit-at-infinity|무한대에서의 극한]]이 "끝까지 보낸다"는 말의 뜻을 줍니다.

먼저 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]가 $a$ 이상인 실수 전체 같은 네 집합에 $[a, \infty)$ 같은 이름을 붙입니다. 기호 속의 $\infty$는 수가 아니라 기호의 일부입니다. 이 강의는 이 기호를 이 단원부터 씁니다.

[[improper-integral|이상적분]]은 구간 안의 닫힌구간마다 적분가능한 함수, 곧 국소 적분가능한 함수에 대하여 $\int_a^x f$가 구간의 끝에서 수렴할 때 그 극한을 값으로 삼습니다. 끝에서의 수렴은 "구간의 한 점 $r$보다 오른쪽의 모든 점에서 가깝다"로 정해 끝이 실수 $b$일 때와 끝이 없을 때를 한 문장으로 쓰고, 그것이 한쪽 극한이나 무한대에서의 극한과 같다는 것을 그 항목에서 증명합니다. [[improper-integral-on-open-interval|양 끝이 이상인 적분]]은 두 끝이 모두 문제인 구간을 안쪽의 한 점에서 둘로 나누어 정의하고, 나누는 점에 무관하다는 것과 두 끝을 차례로 보내는 극한과 같다는 것을 보입니다.

[[improper-and-riemann-integral|이상적분과 리만 적분의 일치]]는 같은 기호 $\int_a^b$에 두 정의가 다른 값을 주지 않는다는 것을 보입니다. 리만 적분가능한 함수의 끝점을 지워도 이상적분이 같은 값을 주고, 끝점을 뺀 구간에서 국소 적분가능하고 유계인 함수는 끝점에 어떤 값을 붙여도 리만 적분가능합니다. 그래서 이상적분이 리만 적분에 없던 값을 주는 것은 함수가 유계가 아니거나 구간이 유계가 아닐 때입니다.

뒤의 네 항목은 이상적분을 계산하고 다루는 도구입니다. [[properties-of-improper-integrals|이상적분의 성질]]은 닫힌구간 위의 선형성, 단조성, 부분적분을 끝까지 옮기고, [[cauchy-criterion-for-improper-integrals|이상적분의 코시 판정법]]은 값을 모르고도 수렴을 판정하게 합니다. [[p-integrals|p-적분]]은 $x^{-p}$, $\exp(-ax)$, $\ln x$의 이상적분이 언제 수렴하고 값이 무엇인지를 모두 구해, 다른 이상적분과 견줄 기준으로 삼습니다. [[change-of-variables-in-improper-integrals|이상적분의 치환]]은 닫힌구간의 치환적분을 이상적분으로 옮기고, 치환하는 함수가 구간의 끝까지 가야 한다는 것을 가정으로 둡니다.
