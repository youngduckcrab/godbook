---
title: 유한군의 표현론 2
title_en: Representation Theory of Finite Groups II
summary: 유한군의 표현론 강의의 다음 강의입니다. 아무 체 위에서 쌍대공간과 쌍대사상, 쌍선형사상, 벡터공간의 텐서곱과 그 보편 성질을 준비한 뒤, 쌍대 표현과 표현의 텐서곱, 직곱의 표현과 부분군으로의 제한, S₅ 와 A₅ 의 지표표, 유도 표현과 프로베니우스 상호법칙, 맥키 판정, 번사이드의 pᵃqᵇ 정리로 갑니다.
level: undergrad
order: 28
track: 대수
requires: [language-of-math, number-theory-intro, abstract-algebra, group-actions-and-sylow, group-theory-2, linear-algebra, linear-algebra-2, linear-algebra-3, linear-algebra-4, complex-numbers, complex-linear-algebra, modules-over-euclidean-domains, polynomials-fields-and-galois, field-theory-2, analysis-intro, combinatorics-and-graphs, riemann-integral, multivariable-analysis, representation-theory-of-finite-groups]
status: complete
planned_units: []
---

유한군의 표현론 강의에서는 표현 하나를 기약 표현으로 나누고 그 지표를 읽었습니다. 이 강의는 이미 있는 표현에서 새 표현을 만드는 방법을 다룹니다. 표현의 쌍대를 잡고, 두 표현을 텐서곱으로 곱하고, 부분군의 표현을 군 전체의 표현으로 올리는 유도 표현을 만듭니다. 그렇게 만든 표현의 지표를 계산해 더 큰 군의 지표표를 얻고, 끝으로 지표의 산술로 군 자신에 관한 정리인 번사이드의 $p^aq^b$ 정리를 증명합니다. 대칭군 가운데서는 $S_5$의 지표표를 만듭니다. 모든 $n$에서 $S_n$의 기약 표현을 한꺼번에 만드는 일은 뒤의 강의 "대칭군의 표현론"이 합니다.

첫 단원은 표현을 쓰지 않는 선형대수의 준비입니다. 아무 체 위의 유한차원 벡터공간에서 쌍대공간과 쌍대기저, 이중 쌍대 사상, 쌍대사상, 쌍선형사상을 정의하고, 텐서곱 $V \otimes W$를 쌍대공간의 곱 위의 쌍선형 범함수 전체로 정의해 그 기저와 보편 성질을 증명합니다. 그 뒤의 단원은 복소수 위의 표현을 다룹니다.

강의 전체에 걸쳐 따로 정한 것이 있습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택을 쓰지 않습니다. 표현, 얽힘 사상, 지표, 류함수의 내적은 유한군의 표현론 강의의 것을 그대로 씁니다. 텐서곱은 유한차원 벡터공간에서만 정의하고, 벡터공간 $V$와 그 이중 쌍대공간 $V^{\vee\vee}$를 같은 것으로 보지 않고 이중 쌍대 사상이라는 동형사상으로 잇습니다.

쌍대공간과 텐서곱은 Sergei Treil 의 *Linear Algebra Done Wrong*(출처 항목 `treil-linear-algebra-done-wrong`) 8장을 바탕으로 하고, 표현의 증명은 Anupam Singh 의 강의 노트 *Representation Theory of Finite Groups*(출처 항목 `singh-representation-theory-of-finite-groups`)를, 진술과 용어는 Etingof 등의 *Introduction to Representation Theory*(출처 항목 `etingof-introduction-to-representation-theory`)를 함께 씁니다. 출처가 증명을 비워 두거나 연습문제로 돌린 곳은 직접 증명하고, 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

"유한군의 표현론"과 그 강의가 가정하는 강의들을 배웠다고 가정합니다. 그 밖에 선형대수 3 의 쌍선형 형식과, 체론 2 의 원분체를 빌립니다.
