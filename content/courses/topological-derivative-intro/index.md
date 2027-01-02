---
title: 위상미분 입문
title_en: Introduction to Topological Derivatives
summary: 영역에 작은 구멍을 뚫으면 그 영역에서 푼 방정식과 비용이 얼마나 바뀌는지를 다룬다. 영역을 조금 미는 모양 미분과 수반법을 먼저 세우고, 평면의 푸아송 방정식에서 작은 원판을 도려내거나 재료를 바꿀 때의 위상미분을 구멍의 경계조건마다 증명한다.
level: undergrad
order: 103
track: 해석
requires: [sobolev-spaces-intro, hilbert-spaces-intro, partial-differential-equations, calculus-of-variations-intro, differential-forms-and-stokes, differential-topology-intro, differential-geometry-of-surfaces, ordinary-differential-equations, vector-calculus, improper-integrals, complex-numbers, mathematical-statistics-intro, multivariable-analysis-2, multivariable-analysis, metric-spaces-and-completeness, topology-intro, riemann-integral, series-and-power-series, linear-algebra-3, linear-algebra-2, linear-algebra, analysis-intro]
status: in-progress
planned_units:
  - 노이만 조건의 작은 구멍
  - 디리클레 조건의 작은 구멍
  - 쓰임
---

얇은 판에 구멍을 하나 뚫어 무게를 줄이려고 합니다. 어디에 뚫어야 판이 가장 덜 약해질까요? 자리마다 구멍을 뚫어 보고 그때마다 방정식을 새로 풀 수도 있지만, 자리가 많으면 할 일이 너무 많습니다. 위상미분은 구멍이 없는 판에서 방정식을 두 번만 풀고, 그 두 해로 모든 자리의 답을 한꺼번에 어림하는 방법입니다. 이름의 '위상'은 구멍을 뚫으면 영역의 위상, 곧 구멍의 수가 바뀐다는 데서 왔습니다. 구멍의 수를 다루는 대수위상이나 미분위상의 이론을 미리 알 필요는 없습니다. 미분위상 입문에서는 매끄러운 범프 함수를 빌려 씁니다.

첫 단원은 영역의 점을 조금씩 밀어 영역을 바꾸고, 영역 위의 적분을 그 변화로 미분합니다. 둘째 단원의 수반법은 방정식의 해를 거쳐 정해지는 비용을 미분할 때 해의 변화를 일일이 구하지 않아도 되게 하는 방법입니다. 셋째 단원은 이 둘을 합쳐 푸아송 방정식의 해로 정해지는 비용의 모양 미분을 구합니다. 그런데 밀기만 해서는 영역에 구멍이 생기지 않습니다. 넷째 단원은 구멍을 뚫었을 때의 변화를 구멍의 크기를 재는 함수로 나눈 극한으로 위상미분을 정의하고, 해를 식으로 적을 수 있는 원판에서 값을 셈합니다. 다섯째와 여섯째 단원이 이 강의의 중심입니다. 구멍의 가장자리에 노이만 조건을 줄 때와 디리클레 조건을 줄 때의 위상미분을 증명하고, 두 경우에 크기를 재는 함수부터 다르다는 것을 봅니다. 일곱째 단원은 구멍을 뚫는 대신 작은 원판의 전도율을 바꿉니다. 마지막 단원은 구멍을 어디에 낼지 고르는 문제와 첫 고윳값의 변화에 앞의 결과를 씁니다.

구멍은 늘 평면의 작은 원판입니다. 반지름이 $\varepsilon$인 구멍의 중심을 $z$로, 구멍이 없는 영역에서 푼 방정식의 해를 $u$로, 수반 방정식의 해를 $q$로 씁니다. 구멍의 크기를 재는 함수 $s(\varepsilon)$은 노이만 조건의 구멍과 전도율이 다른 원판에서는 넓이 $\pi\varepsilon^2$이고, 디리클레 조건의 구멍에서는 $1/\ln(1/\varepsilon)$입니다. 위상미분은 $\mathrm{D}^{\mathrm{top}}_{s}J(z)$로 쓰고, 영역을 미는 모양 미분은 $\mathrm{d}J(\Omega)[V]$로 씁니다. 어느 함수로 나누었는지에 따라 위상미분의 값이 달라지므로, 다른 글과 견줄 때에는 $s$부터 살피기 바랍니다.

약해와 소볼레프 공간 입문의 내용을 안다고 가정합니다. 힐베르트 공간의 리스 표현 정리와 랙스–밀그램 정리, 변수 바꾸기 정리와 발산 정리, 푸아송 방정식과 조화함수의 기본 성질도 씁니다. 출처로는 Gangl 의 논문(`gangl-multi-material-topology-optimization`)과 Amstutz 와 Gangl 의 논문(`amstutz-gangl-magnetostatic-topological-derivative`), Laurain 과 Sturm 의 논문(`laurain-sturm-distributed-shape-derivative`)을 비롯해 공개된 논문을 씁니다. 출처의 정리는 이 강의보다 일반적인 것이 많아서, 이 강의는 평면의 원판 구멍과 푸아송 방정식으로 좁혀 증명을 새로 적었습니다. 진술이나 증명이 출처와 다른 곳은 각 항목의 출처 메모에 적습니다.

증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택을 포함해)를 쓰지 않습니다. 다루지 않는 것은 공간의 공 모양 구멍, 타원을 비롯한 일반적인 모양의 구멍, 탄성 방정식, 이차항의 전개, 등위집합을 쓰는 최적화 알고리즘입니다.
