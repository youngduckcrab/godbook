---
title: 열방정식
title_en: The Heat Equation
summary: "퍼짐을 나타내는 포물형 방정식인 열방정식을 여러 차원에서 다룬다. 닮음해, 푸리에 변환과 열핵, 영상법, 라플라스 변환, 변수분리와 고유함수 전개, 뒤아멜의 원리, 에너지와 반군, 유한차분과 유한요소를 저마다 언제 쓰고 어디서 막히는지와 함께 익히고, 해의 존재와 유일성과 매끄러움을 증명한다."
level: grad
order: 111
track: 해석
requires: [complex-linear-algebra, polynomials-fields-and-galois, geometry-of-numbers-intro, differential-geometry-of-surfaces, calculus-of-variations-intro, language-of-math, analysis-intro, topology-intro, linear-algebra, linear-algebra-2, linear-algebra-3, riemann-integral, improper-integrals, metric-spaces-and-completeness, series-and-power-series, complex-numbers, complex-analysis, multivariable-analysis, multivariable-analysis-2, differential-forms-and-stokes, differential-topology-intro, ordinary-differential-equations, convexity-and-linear-programming, fourier-transform-and-zeta, stirling-and-de-moivre-laplace, random-walks-and-electric-networks, mathematical-statistics-intro, hilbert-spaces-intro, functional-analysis, numerical-analysis-intro, partial-differential-equations, sobolev-spaces-intro, special-functions-intro, laplace-and-poisson-equations]
status: complete
planned_units: []
---

뜨거운 물에 찬 숟가락을 담그면 숟가락의 손잡이는 언제 뜨거워질까요? 땅 위의 더위는 땅속 몇 미터까지 내려갈까요? 이런 물음의 답은 온도 $u$가 자리와 시각에 따라 어떻게 변하는지에 있고, 가장 단순한 물질에서 그 법칙은 열방정식 $\partial_tu = \operatorname{lap} u$입니다. 잉크가 물에 퍼지는 것도, 좌우로 비틀거리며 걷는 입자의 자리의 분포도 같은 방정식을 따릅니다.

열방정식의 해는 시각이 조금만 지나도 매끄러워지고, 한 곳의 열은 곧바로 어디에나 조금씩 미치며, 시간을 거꾸로 돌릴 수는 없습니다. 이 강의는 방정식을 푸는 방법을 여럿 갖추면서, 이런 성질이 식에서 어떻게 나오는지를 증명합니다. 방법마다 어떤 영역과 자료에 맞는지, 어떤 순서로 계산하는지, 어디서 막히는지를 적습니다.

아홉 단원으로 이루어집니다. 첫 단원은 방정식이 나오는 곳과, 길이의 잣대가 없는 문제를 한 번에 푸는 닮음해를 다룹니다. 둘째 단원은 여러 변수의 푸리에 변환을 마련하고, 셋째 단원은 그것으로 전체 공간의 초깃값 문제를 풀어 유일성과 안쪽에서의 매끄러움까지 증명합니다. 넷째 단원은 경계가 평면인 영역을 영상법과 라플라스 변환으로, 다섯째 단원은 유계 영역을 라플라시안의 고유함수로 풉니다. 여섯째 단원은 최대 원리와 하르나크 부등식처럼 해의 식을 몰라도 알 수 있는 성질을, 일곱째 단원은 해를 함수의 공간 안에서 움직이는 점으로 보는 약해와 반군을 다룹니다. 여덟째 단원은 유한차분과 유한요소로 계산할 때의 안정성과 오차를 증명하고, 마지막 단원은 주어진 문제에 맞는 방법을 고르는 연습입니다.

이 강의는 강의 "편미분방정식 입문"과 "약해와 소볼레프 공간 입문"을 잇습니다. 앞의 강의는 구간과 실수 전체와 반직선 위의 열방정식을 다루었고, 티호노프의 유일성 정리도 거기서 증명했습니다. 뒤의 강의는 경계에서 $0$인 약한 해와 라플라시안의 고유함수를 세웠습니다. 거기에서 증명한 것은 다시 증명하지 않고 가져다 씁니다. 여기서 새로 하는 일은 공간의 차원을 일반의 $n$으로 올리는 것, 일반의 유계 영역과 여러 경계 조건을 다루는 것, 그리고 방법을 견주는 것입니다. 경계가 매끄러운 영역에서 쓰는 도구는 강의 "라플라스 방정식과 푸아송 방정식"의 것을 씁니다.

공간의 점은 $x \in \mathbb{R}^n$, 시각은 마지막 변수 $t$이고, $\operatorname{lap}$은 $x$에 대한 라플라시안입니다. 확산계수는 대개 $1$로 맞추고, 필요할 때만 $\kappa$로 적습니다. "편미분방정식 입문"에서는 이 계수를 $k$로 적었지만, 이 강의에서 $k$는 수치 방법의 시각 간격입니다.

내용은 Benoit Dionne 의 편미분방정식 책(출처 항목 `dionne-partial-differential-equations`), Espen R. Jakobsen 의 강의록(`jakobsen-introduction-to-pdes`), Hans Petter Langtangen 과 Svein Linge 의 유한차분법 책(`langtangen-linge-finite-difference-computing`), Christian Clason 의 유한요소법 강의록(`clason-finite-element-methods`)을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 푸리에 법칙처럼 물질에 대한 말은 정리가 아니라 모형의 가정으로 적습니다. 계수가 매끄럽지 않은 방정식의 드 조르지–내시–모저 이론, 샤우더 어림, 양의 해의 적분 표현, 닮음해가 아닌 스테판 문제의 존재와 유일성, 고윳값의 개수에 대한 바일의 법칙, 공간의 차원이 둘 이상인 유한요소는 다루지 않습니다.
