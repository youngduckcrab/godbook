---
title: 응용과 비교
summary: 이항확률을 어림하는 두 극한, 곧 np 를 고정하는 포아송 근사와 p 를 고정하는 국소 극한 정리를 같은 n, p 에서 견주고, np 를 고정하면 정규 밀도 어림이 이항확률과 다른 극한으로 갈 수 있다는 것을 보인다.
concepts:
  - normal-and-poisson-approximation
---

이 단원은 앞 단원들에서 세운 정리를 이산 확률 강의의 다른 어림과 견줍니다. 이항확률 $b_{n,p}(k)$를 어림하는 극한 정리는 이 강의의 것 말고도 하나가 더 있습니다. 이산 확률 강의의 [[poisson-distribution|포아송분포와 이항분포의 극한]]입니다.

두 정리는 $n$을 키우는 방식이 다릅니다. 포아송분포의 극한은 $np = \lambda$를 고정하고 $p = \lambda/n$을 줄이며, 극한은 $\psi_\lambda(k)$라는 수입니다. [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]는 $p$를 고정하며, 그러면 $\sqrt{npq}$가 끝없이 커져 $\sqrt{npq}\,b_{n,p}(k)$와 $\varphi(x_k)$의 비를 $1$ 가까이로 어림할 수 있습니다. $np$를 고정하면 $\sqrt{npq}$는 $\sqrt\lambda$보다 작은 채로 남으므로 국소 극한 정리의 어림이 작아지지 않고, $p$를 고정하면 $np$가 끝없이 커지므로 포아송분포의 극한 정리가 다루는 경우가 아닙니다.

[[normal-and-poisson-approximation|포아송 근사와 정규 밀도 어림의 비교]]는 이 차이를 극한과 계산으로 보입니다. $np = \lambda$를 고정하고 정규 밀도 어림 $\varphi(x_k)/\sqrt{npq}$를 따라가면 그 극한은 $\varphi\bigl((k - \lambda)/\sqrt\lambda\bigr)/\sqrt\lambda$이고, $\lambda = 1$, $k = 0$에서 이 수는 포아송 값 $\exp(-1)$보다 작습니다. 같은 항목은 Grinstead 와 Snell 이 포아송 근사를 보이는 표와 같은 $n$, $p$에서 세 값(실제 확률, 포아송 근사, 정규 밀도 어림)을 나란히 두고, $n = 1000$, $p = 1/100$에서 국소 극한 정리의 가정을 만족하는 $k$가 $6$부터 $14$까지라는 것도 계산합니다.
