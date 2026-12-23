---
title: "대수곡선 입문: 종결식과 베주 정리"
title_en: "Introduction to Plane Algebraic Curves: Resultants and Bézout's Theorem"
summary: 두 다항식이 공통인수를 갖는지 알아보는 종결식에서 시작해, 체 위의 사영평면과 그 위의 대수곡선, 이차곡선, 교점의 중복도를 정의하고, 베주 정리와 막스 뇌터의 정리, 케일리–바카라크 정리를 증명한 뒤 삼차곡선의 변곡점과 군 구조를 다루는 강의입니다.
level: undergrad
order: 47
track: 대수
requires: [language-of-math, number-theory-intro, abstract-algebra, polynomials-fields-and-galois, field-theory-2, ring-theory-2, linear-algebra-2, linear-algebra-4, multivariable-analysis, multivariable-analysis-2, analysis-intro, combinatorics-and-graphs, coding-theory, complex-numbers, complex-linear-algebra, modules-over-euclidean-domains, groebner-bases, quadratic-forms-and-hasse-minkowski, elliptic-curves-intro, group-theory-2, series-and-power-series]
status: in-progress
planned_units: []
---

평면에서 두 직선은 평행하지 않으면 한 점에서 만나고, 직선과 원은 많아야 두 점에서 만납니다. 차수가 $m$인 방정식이 정하는 곡선과 차수가 $n$인 방정식이 정하는 곡선은 몇 점에서 만날까요? 답은 $mn$입니다. 다만 이 답이 언제나 맞으려면 평행한 직선도 만나게 해 주는 사영평면에서, 복소수 좌표까지 허락하고, 접하는 점은 여러 번 세고, 두 곡선이 같은 조각을 품는 경우는 빼야 합니다. 이 강의는 이 네 조건을 하나씩 정확한 정의로 바꾸고, 그렇게 얻은 베주 정리를 증명하고 씁니다.

여덟 단원으로 이루어집니다. 1단원의 종결식은 두 다항식의 계수로 만든 행렬식으로, 공통인수가 있는지를 판정하고 연립방정식에서 변수를 없앱니다. 2단원은 아무 체 위의 사영평면과 직선을, 3단원은 동차다항식이 정하는 대수곡선과 그 특이점을 다루고, 4단원은 이차곡선과 파스칼 정리를 다룹니다. 5단원에서 두 곡선이 한 점에서 만나는 중복도를 정의하고, 6단원에서 베주 정리와 막스 뇌터의 정리를 증명합니다. 7단원은 그 응용으로 케일리–바카라크 정리와 특이점의 개수를 다루고, 8단원은 삼차곡선의 변곡점과 군 구조를 다룹니다.

이 강의에서 대수곡선은 점의 집합이 아니라 동차다항식입니다. $X^2Y$와 $XY^2$은 같은 점들을 지나지만 다른 곡선이고, $0$이 아닌 상수배만 같은 곡선으로 봅니다. 곡선의 미분기하에서 구간 위의 함수를 곡선이라 부른 것과는 다른 말입니다. 교점의 중복도는 점 가까이의 다항식을 높은 차수에서 잘라 낸 유한차원 벡터공간의 차원으로 정합니다. 그래서 교점의 개수에 관한 부등식과 삼차곡선의 군 구조는 유한체를 포함한 아무 체에서나 증명되고, 개수가 정확히 $mn$이라는 등식은 복소수 위에서 증명합니다.

다항식환과 체 강의의 다항식과 분해체, 환론 2 강의의 분수체와 유일 인수분해 정역, 그뢰브너 기저 강의의 여러 변수의 다항식환과 영점정리, 아무 체 위의 행렬과 차원을 배웠다고 가정합니다. 8단원은 타원곡선 입문의 덧셈을 사영평면에서 다시 봅니다. 그 밖에 빌리는 것은 항목마다 선행 항목으로 적습니다.

내용은 Lev Borisov 의 *Adventures in Algebraic Geometry*(출처 항목 `borisov-adventures-algebraic-geometry`), Jan Hilmar 와 Chris Smyth 의 *Euclid meets Bézout*(출처 항목 `hilmar-smyth-euclid-meets-bezout`), Will Traves 의 파스칼 정리의 역에 관한 논문(출처 항목 `traves-converse-pascal`)과 공개된 형식 증명을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 대수적 폐포도 쓰지 않습니다. 추상 대수다양체와 유리사상, 곡선의 종수, 리만 곡면, 특이점의 해소는 다루지 않습니다.
