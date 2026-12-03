---
title: 기댓값
summary: 이산 확률공간 위의 확률변수의 기댓값을 결과마다 값과 확률을 곱해 더한 합으로 정의한다. 0 이상인 확률변수는 [0, ∞] 의 기댓값을 늘 갖고, 부호가 섞인 확률변수는 절댓값의 기댓값이 유한할 때 기댓값이 있다. 기댓값을 분포와 결합분포로 구하는 법, 선형성과 단조성, 독립인 확률변수의 곱의 기댓값, 꼬리 합 공식, 표준 분포의 기댓값, 지시확률변수로 세는 방법, 조건부 기댓값과 전기댓값 공식을 다룬다.
concepts:
  - expectation
  - expectation-from-distribution
  - linearity-of-expectation
  - expectation-of-product-of-independent
  - tail-sum-formula-for-expectation
  - expectations-of-standard-distributions
  - expectation-by-indicators
  - conditional-expectation
---

이 단원은 이 강의 1단원의 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]과 [[absolutely-summable-function|절대합가능한 함수와 그 합]], 4단원의 [[random-variable-and-its-distribution|확률변수와 그 분포]], [[joint-distribution|결합분포와 주변분포]], [[independent-random-variables|확률변수의 독립]] 위에 서 있습니다. 확률변수가 "평균적으로" 얼마인지를 수 하나로 나타내는 것이 기댓값입니다.

[[expectation|기댓값]]은 결과 $\omega$마다 값 $X(\omega)$와 확률 $m(\omega)$를 곱해 모두 더한 것입니다. 결과가 무한히 많으면 이것은 무한 합이므로, 1단원의 두 가지 합에 맞추어 정의합니다. $0$ 이상인 확률변수의 기댓값은 $[0, \infty]$의 원소로 늘 정해지고 $\infty$일 수 있습니다. 부호가 섞인 확률변수는 $|X|$의 기댓값이 유한할 때만 기댓값이 있다고 하며, 그때 기댓값은 양의 부분과 음의 부분의 기댓값의 차입니다. 결과가 무한히 많아 자연수로 번호를 붙여 늘어놓을 수 있으면 이 조건은 그 급수의 절대수렴이어서, 기댓값은 늘어놓는 차례에 기대지 않습니다.

[[expectation-from-distribution|분포로 구하는 기댓값]]은 $\varphi(X)$의 기댓값을 표본공간 위의 합 대신 $X$의 값의 집합 위에서 값 $x$마다 $\varphi(x)\,m_X(x)$를 더한 합으로 구하는 정리입니다. 같은 값을 주는 결과를 한데 묶어 더하는 것이고, 이로써 기댓값은 분포만으로 정해집니다. 이항분포처럼 따르는 분포가 알려져 있으면 그 분포 위에서 더하고, 두 확률변수의 함수는 결합분포 위에서 더합니다.

[[linearity-of-expectation|기댓값의 선형성]]은 $\mathbb{E}(cX + Y) = c\,\mathbb{E}(X) + \mathbb{E}(Y)$와 그 $n$개의 합의 꼴, 그리고 단조성과 $|\mathbb{E}(X)| \le \mathbb{E}(|X|)$를 다룹니다. 선형성에는 독립이 필요 없습니다. 값이 유계인 확률변수는 늘 기댓값이 있습니다. [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]은 독립인 두 확률변수에 대하여 $\mathbb{E}(XY) = \mathbb{E}(X)\,\mathbb{E}(Y)$임을 보이고, 서로 독립인 $n$개의 곱으로 늘립니다. 이 등식은 독립이 아니면 깨질 수 있고, 등식이 성립해도 독립이라고 할 수는 없습니다.

뒤의 네 항목은 기댓값을 실제로 구하는 방법입니다. [[tail-sum-formula-for-expectation|꼬리 합으로 구하는 기댓값]]은 값이 $0$ 이상인 정수인 확률변수의 기댓값이 $P(X \ge 1) + P(X \ge 2) + \cdots$라는 것입니다. 값 $X(\omega)$를 "$X(\omega) \ge k$인 $k$의 개수"로 보고 더하는 차례를 바꾼 것이어서, 꼬리 확률이 간단한 분포에서 쓸모가 있습니다. [[expectations-of-standard-distributions|표준 분포의 기댓값]]은 4단원의 분포들의 기댓값을 구합니다. 이항분포 $np$와 초기하분포 $nK/N$은 지시확률변수의 합으로, 기하분포 $1/p$는 꼬리 합과 등비급수로, 포아송분포 $\lambda$는 번호를 하나 옮겨 얻습니다.

[[expectation-by-indicators|지시확률변수로 구하는 기댓값]]은 "유한 개의 사건 가운데 몇 개가 일어나는가"의 기댓값이 그 사건들의 확률의 합이라는 것을 무작위 치환의 고정점과 생일이 같은 쌍에 씁니다. 분포를 구하지 않고도 기댓값을 알 수 있고, 사건들이 독립일 필요가 없습니다. 마지막으로 [[conditional-expectation|조건부 기댓값]]은 확률이 양수인 사건 $F$가 주어졌을 때의 평균을 조건부 확률공간 위의 기댓값으로 정의하고, 표본공간을 조각으로 나누어 조각마다의 평균에 그 확률을 곱해 더하면 기댓값이 된다는 전기댓값 공식을 증명합니다. 3단원의 전확률 공식을 기댓값으로 늘린 것입니다.
