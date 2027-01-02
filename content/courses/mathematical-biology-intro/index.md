---
title: 수리생물학 입문
title_en: Introduction to Mathematical Biology
summary: 생물의 수와 비율이 시간에 따라 바뀌는 모형을 수학으로 다룬다. 한 종의 성장에서 시작해 나이 구조와 비음행렬, 두 종의 경쟁과 포식, 전염병 모형의 기초 재생산수, 진화 게임과 집단유전학, 확률 모형, 반응망과 튜링 불안정성을 차례로 살핀다. 모형이 실제와 맞는지가 아니라 식에서 무엇이 따라 나오는지를 증명한다.
level: undergrad
order: 100
track: 해석
requires: [language-of-math, linear-algebra, analysis-intro, riemann-integral, improper-integrals, ordinary-differential-equations, dynamical-systems-intro, linear-algebra-2, linear-algebra-3, linear-algebra-4, complex-linear-algebra, series-and-power-series, multivariable-analysis, topology-intro, complex-numbers, numerical-analysis-intro, markov-chains, convexity-and-linear-programming, number-theory-intro, abstract-algebra, combinatorics-and-graphs, discrete-probability, polynomials-fields-and-galois, number-theory-3, mathematical-statistics-intro, multivariable-analysis-2, plane-topology, differential-geometry-of-surfaces, representation-theory-of-finite-groups, spectral-graph-theory, partial-differential-equations, information-theory-intro, game-theory-intro]
status: complete
planned_units: []
---

연못에 사는 물고기의 수, 어떤 유전자를 가진 개체의 비율, 그릇 속 물질의 농도는 모두 시간에 따라 바뀝니다. 지금의 상태에서 다음 상태가 어떻게 정해지는지를 식으로 적으면 수학의 문제가 됩니다. 수는 한없이 늘어날까요, 어떤 값에서 멈출까요, 오르내리기를 되풀이할까요? 이 강의는 생물학에서 나온 식들을 놓고 이런 물음에 증명으로 답합니다.

앞쪽은 수가 늘고 주는 모형입니다. 한 종만 있을 때의 로지스틱 방정식과 한 세대씩 세는 사상에서 시작합니다. 나이나 단계로 나누어 세면 성분이 모두 $0$ 이상인 행렬이 나오고, 조건이 맞으면 그런 행렬의 스펙트럼 반지름이 오랜 뒤의 성장률을 정합니다. 두 종이 먹이를 다투거나 하나가 다른 하나를 먹으면 평면의 미분방정식이 되고, 전염병 모형에서는 기초 재생산수라는 수 하나가 $1$보다 큰지가 갈림길이 됩니다.

가운데는 비율이 바뀌는 모형입니다. 더 잘 번식하는 쪽의 비율이 커진다는 생각을 식으로 적으면 진화 게임의 복제자 방정식과 집단유전학의 선택 방정식이 나옵니다. 뒤쪽은 우연이 드는 모형과 공간이 드는 모형입니다. 수가 적을 때는 우연이 결과를 바꿀 수 있으므로 마르코프 연쇄로 정착 확률을 구합니다. 마지막으로 반응망이 언제 하나의 평형으로 가는지, 그리고 퍼지는 일이 오히려 고른 상태를 흔들 수 있다는 튜링 불안정성을 봅니다.

이 강의가 말하는 것은 식의 성질뿐입니다. 식은 생물에서 영감을 얻었지만, 어떤 식이 실제 생물이나 질병을 잘 설명하는지는 다루지 않습니다. 예에 나오는 수는 모두 계산을 보이려고 만든 것이며 실제로 잰 값이 아닙니다. 건강이나 자연 관리에 관한 조언으로 읽지 마세요. 개체수와 비율은 정수가 아닌 실수로 두고, 식을 분석하기 편할 때는 음수에서 출발한 해도 함께 봅니다.

상미분방정식(최대 해, 평형점의 안정)과 선형대수학, 해석학 입문을 배웠다고 가정합니다. 한 걸음씩 세는 모형에는 동역학계 입문에 있는 반복과 주기점을 씁니다. 출처는 단원마다 다르며, 공개된 강의록과 논문을 항목마다 적습니다. 한 종의 성장에서는 Teschl 의 책 *Ordinary Differential Equations and Dynamical Systems*(출처 항목 `teschl-ode-dynamical-systems`)와 Luís–Rodrigues 의 논문(`luis-rodrigues-discrete-population`)을 중심으로 합니다. 진술이나 증명이 출처와 다른 곳은 각 항목의 출처 메모에 적습니다.

증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택을 포함해)를 쓰지 않습니다. 이 강의가 주장하지 않는 것도 적어 둡니다. 포식 모형에서 극한 순환이 하나뿐이라는 것, 영속성의 판정이 필요조건이기도 하다는 것, 두 평형점이 모두 점근 안정인 경쟁 모형에서 둘을 가르는 곡선의 모양, 복합체 균형 평형점이 모든 해를 끌어당긴다는 것, 비선형 편미분방정식에 튜링 무늬가 실제로 생긴다는 것은 다루지 않습니다. 이 가운데 튜링 무늬는 뒤의 강의 "반응확산 방정식"의 8단원이 한 모형에서 다룹니다.
