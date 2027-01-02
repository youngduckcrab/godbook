---
title: 힐베르트 공간과 함수해석 입문
title_en: Introduction to Hilbert Spaces and Functional Analysis
summary: 노름공간과 바나흐 공간, 유계 작용소와 그 노름, 수열공간, 힐베르트 공간의 직교사영과 리스 표현 정리, 정규직교 기저와 약한 수렴, 수반작용소와 스펙트럼, 콤팩트 자기수반 작용소의 스펙트럼 정리와 스투름–리우빌 문제, 가분 바나흐 공간의 정리들을 다루는 강의입니다.
level: undergrad
order: 49
track: 해석
requires: [language-of-math, number-theory-intro, analysis-intro, abstract-algebra, linear-algebra, linear-algebra-2, linear-algebra-3, topology-intro, riemann-integral, metric-spaces-and-completeness, series-and-power-series, complex-numbers, complex-analysis, polynomials-fields-and-galois, complex-linear-algebra, multivariable-analysis, convexity-and-linear-programming, discrete-probability, lebesgue-integration, ordinary-differential-equations, fourier-series, differential-geometry-of-curves, differential-geometry-of-surfaces, set-theory-size-order-choice, p-adic-numbers, modular-forms-intro, combinatorics-and-graphs, representation-theory-of-finite-groups, markov-chains, matrix-groups-and-lie-algebras, linear-algebra-4]
status: complete
planned_units: []
---

선형대수에서는 대칭행렬을 직교하는 고유벡터들로 대각화할 수 있었습니다. 그런데 벡터가 함수이고 행렬이 있던 자리에 적분이나 미분방정식의 풀이가 있으면 어떻게 될까요? 함수들의 공간은 차원이 유한하지 않아서, 단위벡터의 수열에 수렴하는 부분수열이 없을 수도 있고 선형사상이 연속이 아닐 수도 있습니다. 이 강의는 선형대수의 생각 가운데 무엇이 무한차원에서도 살아남고, 살아남으려면 어떤 조건이 필요한지를 다룹니다.

여덟 단원으로 이루어집니다. 처음 세 단원은 노름이 주어진 벡터공간과 그 가운데 빈틈이 없는 것인 바나흐 공간, 그 사이의 연속인 선형사상, 그리고 가장 기본이 되는 예인 수열공간을 다룹니다. 넷째와 다섯째 단원은 내적이 있는 경우로 좁혀, 닫힌 부분공간으로의 직교사영과 리스 표현 정리, 정규직교 기저를 다룹니다. 여섯째와 일곱째 단원의 목표는 콤팩트 자기수반 작용소의 스펙트럼 정리이고, 그것을 적분 작용소와 스투름–리우빌 문제에 씁니다. 마지막 단원은 가분 공간에서 베어 정리와 고른 유계 원리, 열린 사상 정리, 한–바나흐 정리를 증명합니다.

이 강의에서 바나흐 공간과 힐베르트 공간의 정의는 보통 책의 정의와 글자가 다릅니다. 보통은 모든 코시 수열이 수렴하는 것, 곧 거리공간 강의에서 정한 완비를 요구합니다. 이 강의는 지름이 $0$으로 가는 닫힌집합의 감소열의 교집합이 공집합이 아닌 것을 요구하고, 이것을 **칸토어 완비**라고 부릅니다. 칸토어 완비이면 완비이고, 거꾸로 완비인 공간에 조밀한 수열이 있거나 공집합이 아닌 부분집합마다 점을 하나씩 대응시키는 선택함수가 있으면 칸토어 완비입니다. 그래서 가분 공간에서는 두 정의가 같습니다. 이렇게 정하면 점을 한없이 고르는 논법 없이도 직교사영과 리스 표현 정리를 증명할 수 있습니다. "완비"라는 말은 이 강의에서도 늘 코시 수열로 정한 뜻입니다.

스칼라는 실수이거나 복소수이고, 둘을 함께 말할 때 $\mathbb{K}$로 씁니다. 복소 내적은 앞의 강의들처럼 첫째 자리에 대하여 선형입니다. 일반 노름공간의 노름에는 $\lVert x \rVert_X$처럼 늘 아래첨자를 붙이고, 첨자가 없는 $\lVert x \rVert$는 내적이 정하는 노름에만 씁니다.

내용은 Nicola Arcozzi 의 함수해석 강의록(출처 항목 `arcozzi-functional-analysis`)을 중심으로 하고, 선택 공리 없이 힐베르트 공간을 다루는 방법은 Bruce Blackadar, Ilijas Farah, Asaf Karagila 의 *Hilbert spaces without the countable axiom of choice*(출처 항목 `blackadar-farah-karagila-hilbert-spaces`)를 따릅니다. 마지막 단원은 Asaf Karagila 의 강의록(출처 항목 `karagila-zornian-functional-analysis`)과 Adrian Fellhauer 의 논문(출처 항목 `fellhauer-three-theorems-and-choice`)도 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 약위상과 반사성, 크레인–밀만 정리의 무한차원 꼴, 콤팩트가 아닌 유계 작용소의 스펙트럼 정리, 유계가 아닌 작용소, 바나흐 대수, 르베그 적분으로 정하는 함수공간은 다루지 않습니다. 이 가운데 유계가 아닌 자기수반작용소는 뒤의 강의 "슈뢰딩거 방정식"이 다룹니다.
