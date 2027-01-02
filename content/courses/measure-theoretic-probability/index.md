---
title: 측도론적 확률론
title_en: Measure-Theoretic Probability
summary: 확률공간을 측도공간으로 놓고 독립과 조건부 기댓값을 σ-대수의 말로 세운다. 마팅게일의 수렴, 독립인 항의 급수와 강법칙, 특성함수와 중심극한정리를 일반 확률공간에서 증명하고, 곱측도와 측도의 확장을 거쳐 교환가능한 열과 반복로그의 법칙까지 다룬다.
level: grad
order: 107
track: 해석
requires: [language-of-math, analysis-intro, number-theory-intro, topology-intro, linear-algebra, linear-algebra-2, riemann-integral, improper-integrals, multivariable-analysis, combinatorics-and-graphs, convexity-and-linear-programming, discrete-probability, central-limit-theorem, lebesgue-integration, ergodic-theory-intro, series-and-power-series, complex-numbers, metric-spaces-and-completeness, complex-analysis, fourier-series, stirling-and-de-moivre-laplace, hilbert-spaces-intro, fourier-transform-and-zeta, set-theory-size-order-choice, stochastic-processes-intro]
status: in-progress
planned_units:
  - 조건부 기댓값
  - 마팅게일과 멈춤 시각
  - 마팅게일의 수렴
  - 분포의 수렴과 특성함수
  - 측도의 구성
  - 응용
---

확률이 $0$인 사건이 일어났다는 조건 아래에서 평균을 말할 수 있을까요? 앞으로의 일을 모두 알 때의 답을 지금까지의 정보로 어림한다면, 정보가 쌓일수록 그 어림은 참값에 다가갈까요? 평균만 있고 분산이 없는 확률변수를 거듭 더해도 그 평균은 한 수로 모일까요? 이 물음들은 확률을 점마다의 수가 아니라 σ-대수 위의 측도로 볼 때 답할 수 있습니다.

앞의 강의 "이산 확률"과 "중심극한정리"는 점이 가산 개인 공간에서 확률을 다루었고, "확률과정 입문"은 유한한 시각으로 정해지는 집합들에 확률을 주고 그 밖의 사건은 하나씩 확률이 정해지는지 확인했습니다. 이 강의는 "르베그 적분과 측도론"의 측도공간을 그대로 확률공간으로 씁니다. 사건은 모두 σ-대수의 원소이고, 정보는 작은 σ-대수로 적습니다. 그래서 앞 강의에서 조건을 붙여 증명한 정리를 일반 확률공간에서 다시 세우고, 앞 강의에 없던 정리를 새로 증명합니다.

처음 네 단원은 정보의 말을 세웁니다. 독립을 σ-대수의 독립으로 정하고, σ-대수에 대한 조건부 기댓값을 적분의 등식으로 정한 뒤 언제 그것을 만들 수 있는지를 가립니다. 정보가 커지는 열을 따라가는 마팅게일에서는 멈춤 시각, 임의 표본 정리와 부등식을 증명하고, 거의 확실한 수렴과 $L^1$ 수렴이 언제 성립하는지를 고른 적분가능성으로 가릅니다.

다섯째와 여섯째 단원은 독립인 확률변수의 합입니다. 급수의 수렴과 콜모고로프의 강법칙, 쌍마다 독립만 가정한 에테마디의 강법칙을 증명합니다. 이어서 분포함수의 약한 수렴과 특성함수를 다루고, 일반 확률공간의 중심극한정리와 린데베르그–펠러 정리를 얻습니다.

일곱째 단원은 확률공간을 만드는 일을 맡습니다. 곱측도와 푸비니 정리, 집합대수 위의 확률을 σ-대수로 확장하는 정리, 주어진 분포를 갖는 독립 열이 여기에 있습니다. 마지막 단원은 앞의 도구를 우도비, 무한곱, 교환가능한 열에 쓰고 반복로그의 법칙을 다룹니다.

앞 강의의 정의와 기호를 이어 씁니다. 이산 확률공간에서는 이 강의의 기댓값, 분산, 독립이 앞 강의의 것과 같고, 그 사실을 해당 항목에서 확인합니다. "분포함수"는 이 강의에서 조건 셋을 만족하는 실함수의 이름이며, 이산 확률공간의 누적분포함수는 그 가운데 하나입니다. 확률변수가 생성한 σ-대수는 반직선의 역상이 생성한 것으로 정합니다.

주로 견주어 본 문헌은 Nima Moshayedi 의 강의록(출처 항목 `moshayedi-lectures-on-probability-theory`)과 Sandoval-Romero, Reyna-Castañeda, Cedeño-Pérez 의 측도론 강의록(출처 항목 `sandoval-romero-measure-and-integration`), Matthew Lorig 의 강의록(출처 항목 `lorig-applied-probability-and-stochastic-processes`)입니다. 정리의 가정을 견줄 때에는 형식 증명 라이브러리 mathlib4(출처 항목 `mathlib4-measure-theoretic-probability`)를 함께 보았습니다. 출처와 진술이나 증명이 다른 곳은 항목마다 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 추가 가정이 필요한 정리에는 그 가정을 진술에 적습니다. 다음은 다루지 않습니다: 연속시간 마팅게일, 브라운 운동과 확률적분, 도너스커 정리, 큰 편차 이론의 일반론, 에르고딕 분해, 폴란드 공간 위의 정칙 조건부 확률과 프로호로프 정리, 안정분포와 무한분해가능 분포, σ-유한이 아닌 측도의 푸비니 정리.
