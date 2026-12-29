---
title: 변분법 입문
title_en: Introduction to the Calculus of Variations
summary: 함수 하나마다 수 하나를 주는 적분을 가장 작게 하는 함수를 찾는다. 오일러–라그랑주 방정식을 끌어내 최단강하선과 현수선을 풀고, 이계 조건과 극값곡선의 장으로 찾은 함수가 정말 최소인지 가린 뒤, 최소가 존재할 조건을 증명한다.
level: undergrad
order: 69
track: 해석
requires: [language-of-math, analysis-intro, topology-intro, riemann-integral, improper-integrals, linear-algebra, linear-algebra-2, linear-algebra-3, metric-spaces-and-completeness, series-and-power-series, multivariable-analysis, multivariable-analysis-2, vector-calculus, differential-geometry-of-curves, convexity-and-linear-programming, complex-numbers, ordinary-differential-equations, dynamical-systems-intro, differential-geometry-of-surfaces, hilbert-spaces-intro, hyperbolic-geometry-intro]
status: complete
---

두 점을 잇는 곡선 가운데 가장 짧은 것은 무엇일까요? 구슬이 가장 빨리 미끄러져 내려오는 길은 어떤 모양일까요? 이런 물음에서 찾는 것은 수가 아니라 함수입니다. 함수 하나를 넣으면 길이나 시간 같은 수 하나가 나오고, 그 수를 가장 작게 하는 함수를 찾습니다. 이런 문제를 다루는 분야가 변분법입니다.

여덟 단원으로 이루어집니다. 첫 단원은 문제를 정확히 적고, 극소의 두 가지 뜻과 증명에 쓸 보조정리를 준비합니다. 둘째 단원은 극소인 함수가 만족해야 하는 오일러–라그랑주 방정식을 끌어내고, 셋째 단원은 그 방정식으로 최단강하선과 현수선 같은 고전 문제를 풉니다. 넷째 단원은 끝점이 정해지지 않은 문제, 꺾인 점을 갖는 해, 제약이 있는 문제로 넓힙니다. 다섯째 단원은 이계 조건을, 여섯째 단원은 해밀턴 방정식과 보존량을 다룹니다. 일곱째 단원은 극값곡선의 장으로 충분조건을 세우고, 마지막 단원은 최소가 존재할 조건을 증명합니다.

문제에 넣는 함수는 처음부터 **조각마다 연속미분가능한 함수**입니다. 곧 유한 개의 점에서 꺾여도 되는 함수입니다. 꺾인 점에서는 도함수의 값을 정하지 않고 양쪽의 극한만 씁니다. 범함수는 $\mathfrak{J}_L(y) = \int_a^b L(x, y(x), y'(x))\,dx$로 쓰고, $L$의 세 변수를 $x$, $y$, $p$로, 그 편도함수를 $L_x$, $L_y$, $L_p$로 씁니다.

내용은 여러 공개 문헌을 나누어 봅니다. 여러 단원에서 E. López, A. Molgado, J. A. Vallejo 의 글(출처 항목 `lopez-molgado-vallejo-stationary-action`)과 Dexter Chua 의 강의 노트(출처 항목 `chua-variational-principles`), Raphaël Cerf 와 Carlo Mariconda 의 논문(출처 항목 `cerf-mariconda-lavrentiev-phenomenon`)을 봅니다. 극소의 필요조건과 충분조건에는 Misir J. Mardanov, Telman K. Melikov, Samin T. Malik 의 논문(출처 항목 `mardanov-melikov-malik-sufficient-conditions`)을, 최단강하선과 끝점 조건에는 Emmanuel Trélat 의 강의록(출처 항목 `trelat-control-in-finite-and-infinite-dimension`)을, 현수선과 회전면에는 Roman Höllwieser 와 Derar Altarawneh 의 논문(출처 항목 `hollwieser-altarawneh-catenary`), Shintaro Akamine 과 Rafael López 의 논문(출처 항목 `akamine-lopez-number-of-catenoids`)을 봅니다. 르장드르 변환에는 R. K. P. Zia, Edward F. Redish, Susan R. McKay 의 글(출처 항목 `zia-redish-mckay-legendre-transform`)을, 미분방정식에 관한 것에는 Gerald Teschl 의 책(출처 항목 `teschl-ode-dynamical-systems`)을, 극값곡선의 장에는 Fabio Botelho 의 논문(출처 항목 `botelho-central-fields`)과 Bahram Houchmandzadeh 의 글(출처 항목 `houchmandzadeh-hamilton-jacobi`)을, 최소의 존재에는 Kohei Soga 의 논문(출처 항목 `soga-tonelli-calculus-of-variations`)을 봅니다. 역사에는 James Ferguson 의 글(출처 항목 `ferguson-history-of-calculus-of-variations`)을 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 절대연속함수의 범위에서 말하는 토넬리의 존재 정리와 부분 정칙성, 점마다 거는 제약, 최적제어, 끝점의 높이가 다른 회전면의 전역 비교, 그래프가 아닌 최단강하 곡선, 측지선의 국소 최단성, 모스 지표는 다루지 않습니다. 변수가 여럿인 함수의 범함수도 다루지 않습니다. 그 가운데 하나인 디리클레 원리는 편미분방정식 입문 강의에 있습니다.
