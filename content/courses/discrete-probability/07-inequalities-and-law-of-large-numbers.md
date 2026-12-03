---
title: 부등식과 큰 수의 법칙
summary: 0 이상인 확률변수의 기댓값으로 큰 값이 나올 확률을 어림하는 마르코프 부등식과, 이산 확률공간 위에 확률이 0 과 1 사이인 서로 독립인 사건이 몇 개까지 있을 수 있는지를 다룬다.
concepts:
  - markov-inequality-for-random-variables
  - no-infinite-independent-family-on-discrete-space
---

이 단원은 5단원의 [[expectation|기댓값]]과 [[linearity-of-expectation|기댓값의 선형성]], 3단원의 [[mutually-independent-events|여러 사건의 독립]], 4단원의 [[independent-random-variables|독립인 확률변수]] 위에 서 있습니다.

[[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]은 $0$ 이상인 확률변수 $X$와 양수 $a$에서 $a\,P(X \ge a)$가 $\mathbb{E}(X)$ 이하라는 것입니다. 증명은 $X$를 $X \ge a$인 곳에서 $a$로, 나머지에서 $0$으로 깎아 내린 확률변수와 비교하는 기댓값의 단조성 한 줄이고, 등호가 되는 것은 $X$가 확률 $1$로 $0$이나 $a$일 때뿐입니다. $|X|$의 거듭제곱에 쓰면 부호가 섞인 확률변수에서 절댓값이 큰 값이 나올 확률을 어림합니다.

[[no-infinite-independent-family-on-discrete-space|이산 확률공간 위의 독립인 사건의 열]]은 서로 독립인 사건 $n$개가 표본공간을 $2^n$개의 조각으로 나누고 각 조각의 확률이 사건이나 여사건의 확률의 곱이라는 것에서 출발합니다. 그래서 확률이 $0$과 $1$ 사이인 서로 독립인 사건이 $n$개이면 확률이 양수인 결과가 $2^n$개 이상 있어야 합니다. 또 처음 $n$개가 모든 $n$에서 서로 독립인 사건의 무한열은, 확률들이 $0$과 $1$에서 한 양수만큼 떨어져 있으면 한 이산 확률공간 위에 있을 수 없습니다. 같은 시행을 거듭하는 실험을 하나의 이산 확률공간에 담지 않고 $n$마다 다른 [[product-probability-space|곱 확률공간]] 위에서 다루는 까닭이 이것입니다.
