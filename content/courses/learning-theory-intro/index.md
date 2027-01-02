---
title: 학습이론 입문
title_en: Introduction to Learning Theory
summary: 유한한 표본을 보고 고른 규칙이 보지 못한 자료에서도 잘 맞는지를 확률로 묻는다. 유한한 가설류에서 시작해 VC 차원과 라데마허 복잡도로 배울 수 있는 가설류를 가려내고, 선형 분류기와 커널, 부스팅, 온라인 학습, 안정성과 하한, 밴딧 문제에 이르는 기본 정리를 증명한다.
level: undergrad
order: 104
track: 해석
requires: [language-of-math, number-theory-intro, set-theory-size-order-choice, analysis-intro, series-and-power-series, riemann-integral, improper-integrals, linear-algebra, linear-algebra-2, linear-algebra-3, linear-algebra-4, topology-intro, metric-spaces-and-completeness, multivariable-analysis, polynomials-fields-and-galois, complex-numbers, combinatorics-and-graphs, discrete-probability, central-limit-theorem, ramsey-and-probabilistic-method, stochastic-processes-intro, convexity-and-linear-programming, convex-optimization-intro, information-theory-intro, hilbert-spaces-intro, mathematical-statistics-intro]
status: in-progress
planned_units:
  - 선형 분류기와 마진
  - 부스팅
  - 온라인 학습
  - 안정성, 하한과 밴딧
---

스팸 편지를 가려내는 규칙을 지난달의 편지로 만들었다고 합시다. 지난달의 편지를 모두 맞혔다면 다음 달의 편지도 잘 맞힐까요? 그럴 수도 있지만, 편지를 통째로 외운 규칙도 지난달의 편지는 모두 맞힙니다. 학습이론은 표본에서의 성적이 앞으로의 성적을 언제 보장하는지를 묻습니다. 답은 표본의 길이만이 아니라, 규칙을 어떤 후보들 가운데에서 골랐는지에 달려 있습니다.

첫 단원은 자료분포와 가설과 위험을 정의하고, 후보가 유한 개일 때의 한계와 아무 제한 없이는 배울 수 없다는 정리를 증명합니다. 둘째 단원은 확률을 쓰지 않고, 가설류가 점들을 몇 가지로 나눌 수 있는지를 재는 VC 차원을 다룹니다. 셋째 단원은 라데마허 복잡도를 써서 모든 가설의 경험위험이 한꺼번에 위험에 가까워지는 조건을 찾고, 그것이 배울 수 있다는 것과 같음을 보입니다. 넷째 단원의 주제는 선형 분류기와 마진이고, 다섯째 단원은 양의 준정부호 커널에서 힐베르트 공간을 만듭니다. 여섯째 단원은 조금 나은 규칙들을 모아 좋은 규칙을 만드는 부스팅, 일곱째 단원은 표본을 한꺼번에 받지 않고 하나씩 받으며 맞히는 온라인 학습을 다룹니다. 마지막 단원은 안정성에서 나오는 한계와 어떤 규칙도 넘을 수 없는 하한, 그리고 고른 것의 결과만 보이는 밴딧 문제를 조사합니다.

이 강의의 자료분포는 모두 가산집합 위의 확률 질량 함수입니다. 입력의 집합은 $\mathbb{R}^d$처럼 가산이 아니어도 되지만, 확률은 그 안의 가산 개의 점에만 놓입니다. 정규분포나 구간 위의 균등분포처럼 점마다의 확률이 $0$인 연속분포는 다루지 않습니다. 이 강의에서 "모든 자료분포에서"라고 하면 언제나 이 뜻이고, 모든 정리는 이런 자료분포에 대해서만 증명됩니다. 그 대신 표본의 집합마다 확률이 있으므로, 가산이 아닌 가설류에서 상한을 잡아도 확률을 말할 수 있는지 따질 필요가 없습니다.

학습 규칙은 표본마다 가설 하나가 아니라 가설의 집합을 내놓는 것으로 정합니다. 경험위험을 가장 작게 하는 가설이 여럿일 때 하나를 고르는 방법을 정하지 않아도 되고, 정리는 그 가운데 어느 것을 골라도 성립합니다. 라벨은 세는 데에는 $\{0, 1\}$, 부호를 쓰는 데에는 $\{-1, 1\}$이 편합니다. 둘을 오가는 것은 첫 항목에서 증명합니다.

이산확률과 집중 부등식, 벡터공간과 내적, 볼록함수의 기초를 배웠다고 가정합니다. 커널 단원에는 힐베르트 공간이, 하한에는 정보 이론의 발산이 쓰입니다. 내용은 Liang 의 통계적 학습이론 강의 노트(출처 항목 `liang-statistical-learning-theory`)와 Hazan 의 온라인 볼록 최적화(`hazan-online-convex-optimization`), Shashua 의 기계학습 입문 노트(`shashua-introduction-to-machine-learning`), Ma 의 강의 노트(`ma-machine-learning-theory-notes`)를 중심으로 합니다. 진술이나 증명이 출처와 다른 곳은 각 항목의 출처 메모에 적습니다.

증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택을 포함해)를 쓰지 않습니다. 다루지 않는 것은 연속인 자료분포, 덮개수와 연쇄 논법, 실숫값 함수류의 차원(fat-shattering dimension), PAC–베이즈 한계, 라벨이 여럿인 학습의 이론, 신경망, 적대적 밴딧, 불가지론적 온라인 학습, 로그 인자가 없는 날카로운 VC 한계, 표본 압축 추측입니다.
