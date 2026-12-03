---
title: 부등식과 큰 수의 법칙
summary: 0 이상인 확률변수의 기댓값으로 큰 값이 나올 확률을 어림하는 마르코프 부등식과 분산으로 기댓값에서 멀어질 확률을 어림하는 체비쇼프 부등식, 이산 확률공간 위에 확률이 0 과 1 사이인 서로 독립인 사건이 몇 개까지 있을 수 있는지, 쌍마다 상관없는 확률변수의 평균이 기댓값 가까이 몰린다는 약한 큰 수의 법칙과 그 특수한 경우인 베르누이 시행의 큰 수의 법칙을 다루고, 체비쇼프 어림을 정확한 이항 확률과 견준다.
concepts:
  - markov-inequality-for-random-variables
  - chebyshev-inequality
  - no-infinite-independent-family-on-discrete-space
  - weak-law-of-large-numbers
  - law-of-large-numbers-for-bernoulli-trials
  - law-of-large-numbers-examples
---

이 단원은 5단원의 [[expectation|기댓값]]과 [[linearity-of-expectation|기댓값의 선형성]], 6단원의 [[variance|분산]]과 [[variance-of-a-sum|합의 분산]], 3단원의 [[mutually-independent-events|여러 사건의 독립]], 4단원의 [[independent-random-variables|독립인 확률변수]] 위에 서 있습니다.

[[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]은 $0$ 이상인 확률변수 $X$와 양수 $a$에서 $a\,P(X \ge a)$가 $\mathbb{E}(X)$ 이하라는 것입니다. 증명은 $X$를 $X \ge a$인 곳에서 $a$로, 나머지에서 $0$으로 깎아 내린 확률변수와 비교하는 기댓값의 단조성 한 줄이고, 등호가 되는 것은 $X$가 확률 $1$로 $0$이나 $a$일 때뿐입니다. $|X|$의 거듭제곱에 쓰면 부호가 섞인 확률변수에서 절댓값이 큰 값이 나올 확률을 어림합니다.

[[chebyshev-inequality|체비쇼프 부등식]]은 마르코프 부등식을 $(X - \mu)^2$에 쓴 것으로, 분산이 있는 확률변수 $X$가 기댓값 $\mu$에서 $\varepsilon$ 이상 떨어질 확률이 $\operatorname{Var}(X)/\varepsilon^2$ 이하라는 것입니다. 분포에 대해 기댓값과 분산밖에 모를 때 쓸 수 있는 어림이고, 등호는 $X$가 확률 $1$로 $\mu - \varepsilon$, $\mu$, $\mu + \varepsilon$ 가운데 하나일 때만 됩니다.

[[no-infinite-independent-family-on-discrete-space|이산 확률공간 위의 독립인 사건의 열]]은 서로 독립인 사건 $n$개가 표본공간을 $2^n$개의 조각으로 나누고 각 조각의 확률이 사건이나 여사건의 확률의 곱이라는 것에서 출발합니다. 그래서 확률이 $0$과 $1$ 사이인 서로 독립인 사건이 $n$개이면 확률이 양수인 결과가 $2^n$개 이상 있어야 합니다. 또 처음 $n$개가 모든 $n$에서 서로 독립인 사건의 무한열은, 확률들이 $0$과 $1$에서 한 양수만큼 떨어져 있으면 한 이산 확률공간 위에 있을 수 없습니다. 같은 시행을 거듭하는 실험을 하나의 이산 확률공간에 담지 않고 $n$마다 다른 [[product-probability-space|곱 확률공간]] 위에서 다루는 까닭이 이것입니다.

[[weak-law-of-large-numbers|약한 큰 수의 법칙]]은 그래서 $n$마다 다른 이산 확률공간 위에 확률변수 $n$개를 두고 진술합니다. 분산이 공통의 수 $R$ 이하이고 쌍마다 상관없으면, 평균의 분산이 $R/n$ 이하이므로 체비쇼프 부등식에 의해 평균이 기댓값들의 평균에서 $\varepsilon$ 이상 떨어질 확률이 $R/(n\varepsilon^2)$ 이하이고, $n$이 커지면 $0$으로 수렴합니다. 서로 독립이고 같은 분포를 따르는 경우가 그 특수한 경우이고, 그런 확률공간은 곱 확률공간으로 있습니다.

[[law-of-large-numbers-for-bernoulli-trials|베르누이 시행의 큰 수의 법칙]]은 성공 확률이 $p$인 $n$번의 베르누이 시행에서 성공의 비율이 $p$에서 $\varepsilon$ 이상 벗어날 확률이 $pq/(n\varepsilon^2)$ 이하이고, $p$가 무엇이든 $1/(4n\varepsilon^2)$ 이하라는 것입니다. 성공 횟수가 서로 독립인 베르누이 확률변수의 합이라는 것을 먼저 보이므로 약한 큰 수의 법칙의 특수한 경우이기도 하며, $p$를 모를 때 몇 번 시행하면 충분한지를 이 어림으로 정할 수 있습니다. 확률을 오래 되풀이할 때의 비율로 읽는 생각이 수학의 정리가 되는 곳입니다.

[[law-of-large-numbers-examples|큰 수의 법칙의 예]]에서는 동전 던지기의 정확한 이항 확률을 체비쇼프 어림과 견주어 어림이 몇 배나 큰지 보고, 성공의 비율과 주사위의 평균에 충분한 시행 횟수를 구합니다.
