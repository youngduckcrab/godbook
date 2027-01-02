---
title: 나비에–스토크스 방정식
title_en: The Navier–Stokes Equations
summary: "점성이 있는 비압축 유체의 방정식을 다룬다. 모형과 정확해, 발산이 없는 벡터장과 압력, 스토크스 방정식, 정상해, 르레–호프 약한 해, 주기 상자에서의 매끄러운 해, 경계층과 안정성, 수치 방법을 저마다 어디까지 증명할 수 있는지와 함께 익힌다. 3차원의 매끄러운 해가 언제나 이어지는지는 풀리지 않은 문제로 남는다."
level: grad
order: 115
track: 해석
requires: [fourier-series, discrete-probability, modular-forms-intro, complex-linear-algebra, polynomials-fields-and-galois, geometry-of-numbers-intro, differential-geometry-of-surfaces, calculus-of-variations-intro, language-of-math, analysis-intro, topology-intro, linear-algebra, linear-algebra-2, linear-algebra-3, riemann-integral, improper-integrals, metric-spaces-and-completeness, series-and-power-series, complex-numbers, complex-analysis, multivariable-analysis, multivariable-analysis-2, differential-forms-and-stokes, differential-topology-intro, ordinary-differential-equations, convexity-and-linear-programming, fourier-transform-and-zeta, stirling-and-de-moivre-laplace, random-walks-and-electric-networks, mathematical-statistics-intro, hilbert-spaces-intro, functional-analysis, numerical-analysis-intro, partial-differential-equations, sobolev-spaces-intro, special-functions-intro, laplace-and-poisson-equations, heat-equation, vector-calculus, differential-geometry-of-curves, lebesgue-integration, simplicial-homology-2, schrodinger-equation]
status: complete
planned_units: []
---

꿀은 숟가락에서 천천히 늘어지며 흘러내리고, 수도꼭지를 세게 튼 물은 어지럽게 튑니다. 둘을 지배하는 법칙은 같습니다. 유체의 작은 조각마다 뉴턴의 운동 법칙을 적고, 이웃한 조각끼리 미끄러질 때 생기는 마찰을 더하고, 부피가 변하지 않는다는 조건을 붙이면 나비에–스토크스 방정식이 됩니다. 모르는 것은 자리와 시각마다의 속도 $u$와 압력 $p$입니다.

이 방정식은 이백 년 가까이 쓰였지만 아직 다 알지 못합니다. 처음에 매끄럽던 3차원의 흐름이 언제까지나 매끄러운지는 풀리지 않은 문제입니다. 어려움의 까닭은 속도가 자기 자신을 실어 나르는 비선형항 $(u \cdot \nabla)u$입니다. 이 강의는 이 항이 사라지는 흐름에서 시작해, 이 항을 에너지로 다스릴 수 있는 데까지 가고, 어디에서 막히는지를 봅니다.

열 단원으로 이루어집니다. 첫 단원은 방정식이 나오는 곳과, 크기 바꾸기와 소용돌이도와 에너지처럼 뒤에서 늘 쓰는 등식을 다룹니다. 둘째 단원은 비선형항이 사라지는 모양을 골라 정확한 해를 구합니다. 셋째 단원은 발산이 없는 벡터장의 공간을 세우고 압력이 어디에서 나오는지를 밝힙니다. 넷째 단원은 비선형항을 뺀 스토크스 방정식을, 다섯째 단원은 시각에 따르지 않는 나비에–스토크스 방정식을 다룹니다. 여섯째 단원은 시각에 따르는 방정식의 르레–호프 약한 해를 만들고 언제 유일한지를 봅니다. 일곱째 단원은 주기 상자에서 매끄러운 해를 다루고, 여덟째 단원은 점성이 작을 때의 경계층과 흐름의 안정성을 다룹니다. 아홉째 단원은 수치 방법이고, 마지막 단원은 주어진 문제에 맞는 방법을 고르는 연습입니다.

이 강의는 강의 "라플라스 방정식과 푸아송 방정식"과 "열방정식"을 잇습니다. 정확해를 구할 때 남는 선형 방정식은 대개 그 두 강의에서 푼 문제입니다. 약한 해의 이론은 "약해와 소볼레프 공간 입문"의 공간 위에 세우고, 시간에 대한 적분에는 "르베그 적분과 측도론"의 것을 씁니다. 소용돌이도와 벡터 퍼텐셜에는 "벡터 미적분"의 말을 씁니다. 거기에서 증명한 것은 다시 증명하지 않습니다.

공간의 점은 $x \in \mathbb{R}^n$이고 대개 $n$은 $2$나 $3$이며, 시각은 마지막 변수 $t$입니다. $\nu$는 동점성계수입니다. 다른 강의에서 바깥쪽 단위법벡터를 $\nu$로 적었으므로 여기서는 그것을 $\hat{n}$으로 적습니다. $|v|$는 $\mathbb{R}^n$의 벡터의 길이이고 $\lVert v \rVert$는 함수의 크기입니다. 첫 단원 뒤로는 밀도를 $1$로 둡니다.

할 수 있는 것과 없는 것을 미리 적어 둡니다. 르레–호프 약한 해의 존재는 2차원과 3차원의 모든 유계 열린집합과 주기 상자에서 증명합니다. 유일성은 2차원에서 증명하고, 3차원에서는 둘 가운데 하나가 더 좋은 해일 때에만 증명합니다. 3차원의 르레–호프 약한 해가 처음 속도와 힘만으로 정해지는지는 이 강의가 답하지 않습니다. 전체 공간 $\mathbb{R}^3$에서는 힘이 없을 때에도 처음 속도가 같은 르레–호프 약한 해가 무한히 많은 예가 있다는 컴퓨터 보조 증명이 프리프린트(Hou, Wang, Yang, arXiv:2509.25116)로 나와 있습니다. 이 사이트는 그 증명을 확인하지 않았고, 유일하다는 것도 유일하지 않다는 것도 증명하지 않습니다.

매끄러운 해의 이론은 주기 상자에서만 다룹니다. 거기서 2차원의 해는 언제까지나 매끄럽다는 것을 증명하지만, 3차원에서는 처음 속도가 작을 때에만 증명합니다. 처음 속도가 클 때의 답은 풀리지 않은 문제입니다. 벽이 있는 영역에서는 스토크스 방정식의 해가 경계까지 매끄럽다는 정리가 필요한데 이 강의는 그것을 증명하지 않고, 전체 공간도 따로 다루지 않습니다. 벽이 있는 영역의 시각에 따르는 약한 해에 대해서는 압력을 만들지 않습니다. 프란틀의 경계층 방정식은 형식 계산으로 이끌어 낼 뿐 해의 존재를 말하지 않고, 점성이 없는 오일러 방정식의 해는 있다고 가정할 때만 씁니다. 수치 방법의 단원에서 계산한 흐름이 참해에 다가간다는 것을 증명하는 것은 스토크스 방정식의 크루제–라비아르 요소와 주기 상자의 투영법입니다. 정상해가 둘인 예에서 그것이 나타나는 속도의 크기와 같은 수는 계산한 값일 뿐 정리가 아닙니다. 압축되는 유체, 난류의 통계 이론, 물의 겉면처럼 움직이는 경계, 3차원의 유한요소는 다루지 않습니다.

내용은 Thierry Schoeffel 의 유체역학 강의록(출처 항목 `schoeffel-fluid-mechanics`), Martin Bazant 의 한 방향 흐름에 관한 논문(`bazant-unidirectional-flows`), Yasunori Maekawa 와 Anna Mazzucato 의 점성이 사라지는 극한에 관한 글(`maekawa-mazzucato-inviscid-limit`)과 여러 강의록, 논문을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 유체가 뉴턴 유체라는 것과 벽에 달라붙는다는 것은 정리가 아니라 모형의 가정으로 적습니다.
