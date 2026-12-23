---
title: 수치해석 입문
title_en: Introduction to Numerical Analysis
summary: 함수를 다항식으로 어림하고, 적분을 유한 합으로, 방정식의 해를 반복으로, 미분방정식의 해를 격자 위의 값으로 셈하는 방법을 세우고, 방법마다 오차가 얼마를 넘지 않는지를 증명한다.
level: undergrad
order: 57
track: 해석
requires: [language-of-math, linear-algebra, linear-algebra-2, linear-algebra-3, linear-algebra-4, analysis-intro, riemann-integral, series-and-power-series, improper-integrals, complex-numbers, polynomials-fields-and-galois, complex-linear-algebra, coding-theory, differential-geometry-of-surfaces, number-theory-intro, multivariable-analysis, modules-over-euclidean-domains, hilbert-spaces-intro, topology-intro, markov-chains, number-theory-3, fourier-series, multivariable-analysis-2, differential-geometry-of-curves, ordinary-differential-equations, metric-spaces-and-completeness, combinatorics-and-graphs, convexity-and-linear-programming, fourier-transform-and-zeta, prime-number-theorem, vector-calculus, partial-differential-equations]
status: complete
planned_units: []
---

적분의 값, 방정식의 근, 미분방정식의 해는 존재한다는 것이 증명되어도 식으로 적을 수 없을 때가 많습니다. 수치해석은 그런 수를 유한 번의 셈으로 어림하고, 어림과 참값의 차가 얼마를 넘지 않는지를 증명하는 분야입니다. 이 강의에서 정리로 적는 것은 셈하는 절차만이 아니라 그 **오차의 어림**입니다.

여덟 단원으로 이루어집니다. 첫 단원은 주어진 점에서 값이 맞는 다항함수와 조각마다 다항식인 함수를 만들고, 둘째 단원은 보간할 점을 어디에 두고 얼마나 가까이 어림할 수 있는지를 다룹니다. 셋째와 넷째 단원은 적분을 유한 합으로 바꿉니다. 다섯째 단원은 방정식 $f(x) = 0$을 반복으로 풀고, 여섯째와 일곱째 단원은 연립일차방정식을 직접 풀거나 반복으로 풉니다. 마지막 단원은 미분방정식의 해를 격자 위의 값으로 셈합니다.

다항식은 선형대수 2 강의의 **다항함수**, 곧 $\mathbb{R}$ 위의 함수로 다루고 차수가 $n$ 이하인 것 전체를 $\mathcal{P}_n$으로 씁니다. 오차를 말하는 정리는 함수가 몇 번 미분가능한지와 어느 구간에서 말하는지를 그때마다 밝힙니다. 어떤 방법이 다른 방법보다 낫다는 말은 오차의 부등식이나 셈의 횟수에 관한 명제로 적을 수 있을 때만 합니다.

내용은 Benoit Dionne 의 강의록 *Numerical Analysis*(출처 항목 `dionne-numerical-analysis`)와 Urbain Vaes 의 강의록 *Lecture notes in Numerical Analysis*(출처 항목 `vaes-numerical-analysis`)를 함께 보고, 형식 증명 라이브러리 mathlib4(출처 항목 `mathlib4-numerical-analysis`)를 대조에 씁니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 실제 컴퓨터의 부동소수점 산술, 고윳값을 셈하는 QR 알고리즘, 미분방정식의 다단계법, 빠른 푸리에 변환, 난수를 쓰는 적분은 다루지 않습니다.
