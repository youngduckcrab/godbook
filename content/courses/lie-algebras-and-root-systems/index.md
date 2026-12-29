---
title: 리 대수와 근계
title_en: Lie Algebras and Root Systems
summary: 유한차원 리 대수를 아이디얼과 몫에서 시작해 가해, 멱영, 반단순으로 나누고, 복소수 위의 반단순 리 대수에서 근계를 읽어 낸 뒤, 딘킨 도형으로 단순 복소 리 대수를 모두 분류한다.
level: undergrad
order: 67
track: 대수
requires: [language-of-math, number-theory-intro, analysis-intro, riemann-integral, abstract-algebra, group-actions-and-sylow, group-theory-2, linear-algebra, linear-algebra-2, linear-algebra-3, linear-algebra-4, simplicial-homology-2, differential-geometry-of-curves, complex-numbers, complex-linear-algebra, polynomials-fields-and-galois, modules-over-euclidean-domains, representation-theory-of-finite-groups, representation-theory-2, topology-intro, multivariable-analysis, ring-theory-2, combinatorics-and-graphs, groebner-bases, quadratic-forms-and-hasse-minkowski, matrix-groups-and-lie-algebras]
status: in-progress
planned_units:
  - 바일의 완전 가약성
  - 근 공간 분해
  - 리 대수의 근계와 고전 리 대수
  - 동형 정리와 분류
---

두 행렬 $A$, $B$의 곱셈 순서를 바꾸면 $AB - BA$만큼 어긋납니다. 이 어긋남을 연산으로 삼은 벡터공간이 리 대수입니다. 강의 "행렬군과 리 대수 입문"은 회전군 같은 행렬군마다 리 대수를 하나씩 짝지었습니다. 이 강의는 군을 떠나 리 대수만 봅니다. 어떤 리 대수가 있고, 서로 어떻게 다를까요?

모든 리 대수를 한꺼번에 나열하기는 어렵습니다. 그래서 군을 정규부분군과 몫군으로 나누어 보듯, 리 대수를 아이디얼과 몫으로 나누어 봅니다. 가환인 조각을 차례로 쌓아 얻는 것이 가해 리 대수이고, $\{0\}$이 아닌 가해 아이디얼을 품지 않는 것이 반단순 리 대수입니다. 앞의 네 단원은 이 두 부류의 기본 정리를 다룹니다.

복소수 위의 반단순 리 대수에는 놀랄 만큼 단단한 구조가 있습니다. 그 구조는 유클리드 공간의 유한 개의 벡터, 곧 근계에 모두 적힙니다. 근계는 다시 점 몇 개와 변 몇 개로 된 딘킨 도형 하나로 줄어듭니다. 이 강의의 목표는 이 길을 끝까지 따라가, 단순 복소 리 대수를 동형을 빼고 모두 나열하는 것입니다. 네 개의 무한한 계열과 다섯 개의 예외가 나옵니다.

리 대수의 정의와 아이디얼, 준동형, 딸림 표현, 그리고 $\mathfrak{sl}_2(\mathbb{C})$의 기약 표현은 강의 "행렬군과 리 대수 입문"의 것을 그대로 씁니다. 그 강의의 6단원의 첫 항목과 8단원의 앞부분이면 충분하고, 행렬군과 위상에 관한 부분은 몰라도 됩니다. 몫공간과 직합은 강의 "가군과 유클리드 정역 위의 구조 정리"의 것을 벡터공간에 씁니다. 근계는 실수 위의 내적공간 안에서 다룹니다.

기저체에 관한 약속이 하나 있습니다. 아이디얼과 몫, 가해와 멱영의 정의, 엥겔 정리까지는 아무 체 위에서 말하고, 그 뒤의 리 대수는 복소수 위에서만 다룹니다. $\{0\}$도 리 대수로 보며, $\{0\}$은 반단순이지만 단순은 아닙니다.

내용은 Pavel Etingof 의 강의록 *Lie groups and Lie algebras*(출처 항목 `etingof-lie-groups`), Meinolf Geck 의 강의록 *A Course on Lie algebras and Chevalley groups*(출처 항목 `geck-lie-algebras-and-chevalley-groups`)와 논문 *On the construction of semisimple Lie algebras and Chevalley groups*(출처 항목 `geck-construction-of-semisimple-lie-algebras`)를 바탕으로 합니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 보편 포락 대수와 푸앵카레–버코프–비트 정리, 생성원과 관계식으로 리 대수를 주는 세르 정리, 레비 분해, 반단순 리 대수의 기약 표현의 분류는 다루지 않습니다.
