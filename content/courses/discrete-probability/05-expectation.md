---
title: 기댓값
summary: 이산 확률공간 위의 확률변수의 기댓값을 결과마다 값과 확률을 곱해 더한 합으로 정의한다. 0 이상인 확률변수는 [0, ∞] 의 기댓값을 늘 갖고, 부호가 섞인 확률변수는 절댓값의 기댓값이 유한할 때 기댓값이 있다. 기댓값을 분포와 결합분포로 구하는 법, 선형성과 단조성, 독립인 확률변수의 곱의 기댓값을 다룬다.
concepts:
  - expectation
  - expectation-from-distribution
  - linearity-of-expectation
  - expectation-of-product-of-independent
---

이 단원은 이 강의 1단원의 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]과 [[absolutely-summable-function|절대합가능한 함수와 그 합]], 4단원의 [[random-variable-and-its-distribution|확률변수와 그 분포]], [[joint-distribution|결합분포와 주변분포]], [[independent-random-variables|확률변수의 독립]] 위에 서 있습니다. 확률변수가 "평균적으로" 얼마인지를 수 하나로 나타내는 것이 기댓값입니다.

[[expectation|기댓값]]은 결과 $\omega$마다 값 $X(\omega)$와 확률 $m(\omega)$를 곱해 모두 더한 것입니다. 결과가 무한히 많으면 이것은 무한 합이므로, 1단원의 두 가지 합에 맞추어 정의합니다. $0$ 이상인 확률변수의 기댓값은 $[0, \infty]$의 원소로 늘 정해지고 $\infty$일 수 있습니다. 부호가 섞인 확률변수는 $|X|$의 기댓값이 유한할 때만 기댓값이 있다고 하며, 그때 기댓값은 양의 부분과 음의 부분의 기댓값의 차입니다. 결과가 무한히 많아 자연수로 번호를 붙여 늘어놓을 수 있으면 이 조건은 그 급수의 절대수렴이어서, 기댓값은 늘어놓는 차례에 기대지 않습니다.

[[expectation-from-distribution|분포로 구하는 기댓값]]은 $\varphi(X)$의 기댓값을 표본공간 위의 합 대신 $X$의 값의 집합 위에서 값 $x$마다 $\varphi(x)\,m_X(x)$를 더한 합으로 구하는 정리입니다. 같은 값을 주는 결과를 한데 묶어 더하는 것이고, 이로써 기댓값은 분포만으로 정해집니다. 이항분포처럼 따르는 분포가 알려져 있으면 그 분포 위에서 더하고, 두 확률변수의 함수는 결합분포 위에서 더합니다.

[[linearity-of-expectation|기댓값의 선형성]]은 $\mathbb{E}(cX + Y) = c\,\mathbb{E}(X) + \mathbb{E}(Y)$와 그 $n$개의 합의 꼴, 그리고 단조성과 $|\mathbb{E}(X)| \le \mathbb{E}(|X|)$를 다룹니다. 선형성에는 독립이 필요 없습니다. 값이 유계인 확률변수는 늘 기댓값이 있습니다. [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]은 독립인 두 확률변수에 대하여 $\mathbb{E}(XY) = \mathbb{E}(X)\,\mathbb{E}(Y)$임을 보이고, 서로 독립인 $n$개의 곱으로 늘립니다. 이 등식은 독립이 아니면 깨질 수 있고, 등식이 성립해도 독립이라고 할 수는 없습니다.
