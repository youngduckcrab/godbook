---
title: 동역학계 입문
title_en: Introduction to Dynamical Systems
summary: 시간이 오래 흐른 뒤에 무슨 일이 일어나는지를 식을 풀지 않고 알아내는 방법을 다룬다. 자율 연립 방정식의 흐름과 궤도, 랴푸노프 함수와 선형화에 의한 안정성, 보존량이 있는 방정식의 주기해에서 시작해, 구간에서 자신으로 가는 함수의 반복과 샤르콥스키 정리, 기호 열의 공간과 혼돈, 원의 회전과 수열의 등분포를 증명한다.
level: undergrad
order: 54
track: 해석
requires: [language-of-math, number-theory-intro, analysis-intro, topology-intro, linear-algebra, linear-algebra-2, linear-algebra-3, linear-algebra-4, riemann-integral, metric-spaces-and-completeness, series-and-power-series, complex-numbers, complex-linear-algebra, abstract-algebra, group-actions-and-sylow, multivariable-analysis, multivariable-analysis-2, improper-integrals, ordinary-differential-equations, number-theory-3, combinatorics-and-graphs, fourier-series, hilbert-spaces-intro, lebesgue-integration, discrete-probability, differential-forms-and-stokes, differential-geometry-of-curves, differential-geometry-of-surfaces]
status: in-progress
planned_units:
  - 흐름과 궤도
  - 랴푸노프 함수
  - 선형화
  - 보존계와 로트카–볼테라 방정식
  - 샤르콥스키 정리
  - 기호 동역학과 혼돈
  - 원의 회전과 등분포
---

상미분방정식 입문에서는 방정식을 풀어 해의 식을 얻거나, 식이 없더라도 해가 있고 하나뿐이라는 것을 보였습니다. 그런데 해의 식을 얻을 수 있는 방정식은 드뭅니다. 식이 없어도 물을 수 있는 것이 있습니다. 해가 어느 점으로 다가가는가, 처음 자리로 되돌아오는가, 처음 자리를 조금 바꾸면 먼 뒤의 모습이 얼마나 달라지는가? 이 강의는 이런 물음에 답하는 방법을 다룹니다.

시간이 흐르는 방식은 두 가지입니다. 하나는 실수 시각을 따라 이어지는 것으로, 오른쪽 변에 시각이 들어 있지 않은 연립 미분방정식의 해입니다. 다른 하나는 한 걸음씩 뛰는 것으로, 집합에서 자신으로 가는 함수를 거듭 적용하는 것입니다. 앞의 네 단원이 첫째 방식을, 뒤의 네 단원이 둘째 방식을 다룹니다.

첫 단원은 해를 처음 자리와 시각의 함수로 한꺼번에 보고, 해가 지나간 자리인 궤도와 궤도를 벗어나지 않는 집합을 정의합니다. 둘째 단원은 해를 따라 줄어드는 함수로 안정성을 판정하고, 셋째 단원은 평형점 가까이에서 방정식을 선형 연립 방정식으로 바꾸어 판정합니다. 넷째 단원은 해를 따라 변하지 않는 양이 있는 방정식에서 주기해를 찾습니다. 진자의 방정식과 로트카–볼테라 방정식이 여기에 듭니다. 다섯째 단원부터는 구간에서 자신으로 가는 연속함수를 거듭 적용합니다. 여섯째 단원은 어떤 주기가 있으면 어떤 주기가 반드시 따라오는지를 말하는 샤르콥스키 정리를 증명하고, 일곱째 단원은 글자의 무한 열을 한 칸씩 미는 함수를 본보기로 삼아 혼돈을 정의하고 예를 증명합니다. 마지막 단원은 원을 일정한 각만큼 거듭 돌리는 함수에서 출발해, 실수열의 소수 부분이 고르게 퍼진다는 말의 뜻과 판정법을 다룹니다.

자율 연립 방정식과 그 최대 해, 평형점, 안정과 점근 안정은 상미분방정식 입문의 정의를 그대로 씁니다. 해가 모든 실수 시각에서 있다고 미리 가정하지 않으며, 그래서 정리마다 해가 어느 시각까지 있는지를 함께 말합니다. "궤도"는 이 강의에서 해가 지나간 점의 집합이나 함수를 거듭 적용해 얻은 점의 집합이고, 군의 작용의 궤도와 같은 낱말입니다. 두 뜻이 만나는 곳은 그때마다 밝힙니다. 진자나 두 생물의 수 같은 이야기는 방정식을 떠올리는 동기로만 쓰고, 정리는 모두 방정식과 함수에 관한 명제입니다.

내용은 Gerald Teschl 의 *Ordinary Differential Equations and Dynamical Systems*(출처 항목 `teschl-ode-dynamical-systems`)를 바탕으로 하고, 첫째 방식의 예에는 Jiří Lebl 의 *Notes on Diffy Qs*(출처 항목 `lebl-diffyqs`)를, 구간 사상과 등분포에는 공개된 논문과 강의록, 형식 증명을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 푸앵카레–벤딕손 정리, 하트만–그로브만 정리와 안정 다양체, 갈림의 일반론, 엔트로피, 에르고딕 정리는 다루지 않습니다.
