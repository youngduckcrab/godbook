---
title: 수리금융 입문
title_en: Introduction to Mathematical Finance
summary: 유한한 상태의 시장에서 차익거래가 없다는 가정만으로 가격이 얼마나 정해지는지를 다룬다. 이자와 채권에서 시작해 자산가격의 기본정리, 복제와 초과복제, 이항 모형, 미국형 옵션과 최적 정지를 증명하고, 이항 모형의 극한으로 블랙–숄스 공식을 얻는다. 끝으로 포트폴리오와 효용, 위험측도의 정리를 모형 안에서 증명한다.
level: undergrad
order: 105
track: 해석
requires: [language-of-math, analysis-intro, linear-algebra, linear-algebra-2, linear-algebra-3, riemann-integral, series-and-power-series, combinatorics-and-graphs, discrete-probability, convexity-and-linear-programming, random-walks-and-electric-networks, stochastic-processes-intro, stirling-and-de-moivre-laplace, central-limit-theorem, partial-differential-equations, information-theory-intro, convex-optimization-intro, multivariable-analysis, number-theory-intro, topology-intro, metric-spaces-and-completeness, abstract-algebra, improper-integrals, numerical-analysis-intro]
status: in-progress
planned_units:
  - 블랙–숄스 공식
  - 포트폴리오와 효용
---

내일의 주가에 따라 받는 돈이 달라지는 계약이 있습니다. 이 계약의 오늘 가격은 얼마여야 할까요? 주가가 오를 확률을 알아야 답할 수 있을 것 같지만, 먼저 물어볼 수 있는 것이 하나 더 있습니다. 이미 거래되는 자산을 섞어 똑같은 돈을 받게 만들 수 있다면, 그 섞은 것의 가격과 계약의 가격은 같아야 하지 않을까요? 두 가격이 다르면 싼 것을 사고 비싼 것을 팔아 아무 위험 없이 돈을 남길 수 있기 때문입니다. 이런 거래를 차익거래라 하고, 수리금융의 많은 정리는 차익거래가 없다는 가정 하나에서 나옵니다.

첫 단원은 확률 없이 시각만 다룹니다. 이자율과 현재가치, 대출의 상환, 채권의 가격과 할인 인자입니다. 둘째 단원은 오늘과 내일만 있는 시장에서 차익거래가 없다는 것과 상태가격이 있다는 것이 같다는 기본정리를 증명하고, 셋째 단원은 이것을 여러 시기로 넓힙니다. 여기서 마팅게일이 나타납니다. 넷째 단원은 한 시기마다 두 갈래로 나뉘는 이항 모형에서 가격과 복제를 끝까지 계산하고, 다섯째 단원은 행사할 때를 스스로 정하는 미국형 옵션을 최적 정지로 풉니다. 여섯째 단원은 이항 모형의 시기를 잘게 나눈 극한으로 블랙–숄스 공식을 얻고 그 식이 만족하는 편미분방정식을 봅니다. 일곱째 단원은 평균과 분산, 효용으로 포트폴리오를 견주는 문제를, 마지막 단원은 손실의 크기를 수 하나로 재는 위험측도를 다룹니다.

이 강의의 시장은 모두 정의입니다. 살 때와 팔 때의 가격이 같고, 얼마든지 나누거나 빌려서 거래할 수 있고, 거래에 비용이 들지 않는다고 가정합니다. 실제 시장이 이 가정을 만족한다고 주장하지 않습니다. 정리는 모형 안에서 가정과 결론을 잇는 말이고, 어떤 거래나 투자를 권하는 말이 아닙니다.

둘째 단원부터 여섯째 단원까지의 시장에는 실제로 일어날 확률을 두지 않습니다. 상태의 집합과 가격만 있고, 확률은 가격을 계산하는 도구로 나타납니다. 이 확률을 위험중립 확률이라 하며, 자주 일어나는 정도를 나타내는 수가 아닙니다. 실제의 확률이 필요한 것은 평균과 효용을 말하는 일곱째 단원과 손실의 분포를 말하는 마지막 단원뿐입니다.

이산 확률공간과 기댓값, 조건부 기댓값, 선형계획의 쌍대성, 볼록함수를 배웠다고 가정합니다. 유한 시각의 마팅게일은 랜덤워크와 전기회로망의 것을 그대로 쓰고, 블랙–숄스 공식에서는 중심극한정리와 열방정식을 씁니다. 내용은 Haugh 의 강의 노트(출처 항목 `haugh-foundations-of-financial-engineering`)와 Lorig 의 강의 노트 *An Introduction to Financial Derivatives*(`lorig-introduction-to-financial-derivatives`)를 중심으로 하고, 형식 증명 모음 MathFinLib(`coelho-mathfinlib`)과 여러 논문을 함께 씁니다. 진술이나 증명이 출처와 다른 곳은 각 항목의 출처 메모에 적습니다.

증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택을 포함해)를 쓰지 않습니다. 다루지 않는 것은 브라운 운동과 연속시간의 시장, 헤지의 오차의 극한, 배당과 선물과 외환, 이자율이 무작위로 변하는 모형, 완비가 아닌 시장의 효용 최대화의 일반론, 분포로만 정해지는 위험측도의 표현, 옵션의 가격에서 분포를 읽는 일반 공식, 실제 자료에 모수를 맞추는 일, 거래의 방향이나 양이 제한된 시장입니다.
