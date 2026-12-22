---
title: 행렬군과 리 대수 입문
title_en: Matrix Groups and Lie Algebras
summary: 행렬 공간의 거리와 닫힌 행렬군, 회전군과 특수 유니터리 군, 콤팩트성과 경로연결성, 사원수와 회전, SO(3) 의 기본군, 행렬 지수의 국소 성질과 한 매개변수 부분군, 행렬군의 리 대수와 닫힌 부분군 정리, 연속 준동형과 딸림 표현, 𝔰𝔩(2, ℂ) 와 SU(2) 의 기약 표현.
level: undergrad
order: 36
track: 대수
requires: [language-of-math, number-theory-intro, analysis-intro, abstract-algebra, group-actions-and-sylow, group-theory-2, linear-algebra, linear-algebra-2, linear-algebra-3, linear-algebra-4, complex-linear-algebra, polynomials-fields-and-galois, topology-intro, topology-2, metric-spaces-and-completeness, riemann-integral, series-and-power-series, complex-numbers, multivariable-analysis, ordinary-differential-equations, homotopy-and-fundamental-group, modules-over-euclidean-domains, number-theory-3, representation-theory-of-finite-groups, markov-chains, differential-geometry-of-curves, representation-theory-2, complex-analysis, simplicial-homology-2, differential-geometry-of-surfaces]
status: in-progress
planned_units: ["4단원. 회전군의 기본군", "5단원. 행렬 지수의 국소 성질", "6단원. 리 대수와 닫힌 부분군 정리", "7단원. 준동형과 리 대수", "8단원. 𝔰𝔩(2, ℂ) 와 SU(2) 의 표현"]
---

가역행렬 전체의 집합은 곱셈으로 군입니다. 한편 행렬은 성분이라는 수의 묶음이므로, 두 행렬이 얼마나 가까운지도 잴 수 있습니다. 이 강의는 두 구조를 함께 가진 군, 곧 일반선형군 안에서 닫혀 있는 부분군을 다룹니다. 회전행렬의 군, 유니터리 행렬의 군, 행렬식이 $1$인 행렬의 군이 모두 여기에 듭니다.

이런 군은 곧은 공간이 아니어서 직접 계산하기 어렵지만, 단위행렬 근처에서는 행렬 지수를 통해 벡터공간 하나로 펼칠 수 있습니다. 이 벡터공간이 그 군의 리 대수입니다. 이 강의의 목표는 닫힌 행렬군이 단위행렬 근처에서 그 리 대수와 위상동형이라는 닫힌 부분군 정리를 증명하고, 회전군 $\operatorname{SO}(3)$과 특수 유니터리 군 $\operatorname{SU}(2)$를 사원수, 기본군, 리 대수, 표현의 네 방향에서 살펴보는 것입니다.

내용은 Alexander Gorodnik 의 강의록 *Lie groups, algebraic groups and lattices*(출처 항목 `gorodnik-lie-groups`)와 Brian C. Hall 의 강의록 *An Elementary Introduction to Groups and Representations*(출처 항목 `hall-groups-and-representations`)를 바탕으로 합니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

강의 전체에 걸쳐 따로 정한 것이 있습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리를 쓰지 않습니다. 다른 책은 다양체로 정의한 리 군을 다루지만, 이 강의는 다양체를 정의하지 않고 행렬로 된 군만 다룹니다. 체는 실수체와 복소수체 둘뿐이고, 강의 "복소수"처럼 $\mathbb{R} \subseteq \mathbb{C}$로 보지 않고 실행렬은 함수 $\iota$로 복소 행렬로 옮깁니다. 행렬의 노름은 늘 성분의 절댓값의 제곱을 모두 더해 제곱근을 취한 프로베니우스 노름입니다.
