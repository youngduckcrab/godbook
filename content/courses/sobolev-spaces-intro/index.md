---
title: 약해와 소볼레프 공간 입문
title_en: Introduction to Weak Solutions and Sobolev Spaces
summary: 미분할 수 없는 대상에도 통하는 약한 도함수를 정의하고, 그것이 제곱적분의 뜻으로 있는 원소들의 힐베르트 공간을 세운다. 이 공간에서 푸아송 방정식과 계수가 변하는 타원형 방정식의 해가 하나씩 있다는 것을 증명하고, 그 해가 언제 보통의 해인지, 고윳값이 어떻게 늘어서는지, 경계에서의 값을 어떻게 읽는지를 다룬다.
level: undergrad
order: 102
track: 해석
requires: [language-of-math, analysis-intro, topology-intro, linear-algebra, linear-algebra-2, linear-algebra-3, riemann-integral, metric-spaces-and-completeness, series-and-power-series, complex-numbers, multivariable-analysis, multivariable-analysis-2, vector-calculus, differential-forms-and-stokes, differential-topology-intro, convexity-and-linear-programming, hilbert-spaces-intro, partial-differential-equations, mathematical-statistics-intro, special-functions-intro, combinatorics-and-graphs, lebesgue-integration, differential-geometry-of-surfaces, geometry-of-numbers-intro, polynomials-fields-and-galois, complex-linear-algebra, discrete-probability]
status: complete
planned_units: []
---

팽팽한 막을 테두리에 고정하고 가운데를 누르면 막은 에너지가 가장 작은 모양으로 멈춥니다. 편미분방정식 입문은 그런 모양이 있다면 푸아송 방정식을 만족한다는 것을 보였습니다. 그런데 에너지가 점점 작아지는 모양들을 늘어놓았을 때 그 끝에 정말 두 번 미분할 수 있는 함수가 있을까요? 극한을 잡으려면 빈 곳이 없는 공간이 있어야 하고, 두 번 미분가능한 함수들의 공간에는 빈 곳이 많습니다. 이 강의는 문제를 둘로 나눕니다. 먼저 공간을 넓혀 해가 반드시 있게 하고, 그다음에 그 해가 얼마나 매끄러운지를 묻습니다.

첫 단원은 열린집합마다 제곱적분의 힐베르트 공간을 만듭니다. 둘째 단원은 시험함수에 미분을 떠넘기는 방법으로 약한 도함수를 정의하고, 그것이 있는 원소들의 공간 $\mathbf{H}^1(\Omega)$를 세웁니다. 셋째 단원의 주제는 경계에서 $0$이라는 말의 뜻과, 그런 원소의 크기를 도함수로 누르는 푸앵카레 부등식입니다. 넷째 단원에서 약한 해가 정확히 하나씩 있다는 정리를 얻고, 다섯째 단원은 그 해가 영역의 안쪽에서 보통의 해라는 것을 증명합니다. 여섯째 단원은 콤팩트한 매장을 증명해 라플라스 작용소의 고윳값을 늘어놓습니다. 일곱째 단원은 상자와 원판과 고리에서 경계의 값을 읽고 노이만 문제를 풉니다. 마지막 단원은 정리의 가정이 모자랄 때 벌어지는 일을 예로 봅니다.

이 강의의 바탕은 수리통계학 입문에서 만든 열린집합 위의 적분입니다. 통계학이 필요해서가 아니라, 이 사이트에는 $\mathbb{R}^n$의 르베그 측도가 없고 아무 열린집합에서나 쓸 수 있는 적분이 그 강의에 있기 때문입니다. 그래서 $\mathbf{L}^2(\Omega)$는 콤팩트 집합 밖에서 $0$인 연속함수의 공간을 완비화한 것이고, 그 원소를 함수라고 부르지 않습니다. 함수가 원소를 하나 주는 일은 자주 있지만, 어떤 함수도 주지 않는 원소도 있습니다.

스칼라는 늘 실수입니다. 영역은 앞의 두 단원에서는 아무 열린집합이고 셋째 단원부터는 유계인 열린집합입니다. 경계가 매끄럽다는 가정은 경계의 값을 읽는 단원에서만 쓰고, 그때도 상자와 원판과 고리만 다룹니다.

힐베르트 공간과 함수해석 입문의 완비화와 리스 표현 정리, 랙스–밀그램 정리를 배웠다고 가정하고, 다변수의 적분과 변수변환, 매끄러운 범프 함수, 조화함수의 기본 성질도 씁니다. 내용은 Clason 의 유한요소법 강의록(출처 항목 `clason-finite-element-methods`), Fernández-Real 과 Ros-Oton 의 타원형 방정식 책(`fernandez-real-ros-oton-elliptic-regularity`), Dionne 의 편미분방정식 책(`dionne-partial-differential-equations`), Laugesen 의 스펙트럼 이론 강의록(`laugesen-spectral-theory-pde`)을 중심으로 합니다. 이 책들은 모두 르베그 적분을 쓰므로, 이 강의의 진술은 그에 맞추어 고쳤고 증명은 새로 쓴 것이 많습니다. 다른 곳은 각 항목의 출처 메모에 적습니다.

증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택을 포함해)를 쓰지 않습니다. 다루지 않는 것은 르베그 측도, $L^p$와 $W^{k,p}$ 공간, 영역 전체에서 매끄러운 함수로 어림하는 마이어스–세린의 정리, 경계가 $C^1$이거나 립시츠인 일반 영역, 경계까지의 $\mathbf{H}^2$ 정칙성, 최선의 지수를 갖는 소볼레프 매장, 분포 이론입니다. 이 가운데 경계가 $C^\infty$인 일반 영역과, 그런 영역에서의 경계까지의 정칙성은 뒤의 강의 "라플라스 방정식과 푸아송 방정식"이 다룹니다.
