---
title: 슈뢰딩거 방정식
title_en: The Schrödinger Equation
summary: 양자역학의 기본 방정식인 슈뢰딩거 방정식을 다룬다. 푸리에 변환과 전파핵, 고유함수 전개, 1차원 퍼텐셜의 산란과 속박, 조화진동자와 수소 원자, 섭동과 변분, 비선형 방정식과 솔리톤, 유한차분과 분할 단계 방법을 저마다 언제 쓰고 어디서 막히는지와 함께 익히고, 해의 존재와 유일성과 보존되는 양을 증명하는 강의이다.
level: grad
order: 114
track: 해석
requires: [hyperbolic-geometry-intro, polynomials-fields-and-galois, stirling-and-de-moivre-laplace, measure-theoretic-probability, spectral-graph-theory, calculus-of-variations-intro, complex-analysis, fourier-series, symmetry-of-plane-and-space, discrete-probability, number-theory-3, language-of-math, analysis-intro, topology-intro, linear-algebra, linear-algebra-2, linear-algebra-3, riemann-integral, improper-integrals, metric-spaces-and-completeness, series-and-power-series, complex-numbers, multivariable-analysis, multivariable-analysis-2, vector-calculus, differential-forms-and-stokes, differential-topology-intro, convexity-and-linear-programming, differential-geometry-of-surfaces, differential-fields-and-elementary-integration, ordinary-differential-equations, fourier-transform-and-zeta, geometry-of-numbers-intro, mathematical-statistics-intro, hilbert-spaces-intro, functional-analysis, numerical-analysis-intro, special-relativity-intro, partial-differential-equations, sobolev-spaces-intro, special-functions-intro, laplace-and-poisson-equations, heat-equation, wave-equation, complex-linear-algebra]
status: complete
planned_units: []
---

공을 벽에 던지면 튀어나옵니다. 벽을 넘을 만큼 높이 던지지 않았다면 벽 너머에서 그 공을 찾을 일은 없습니다. 그런데 전자를 얇은 막에 쏘면 막을 넘을 에너지가 모자라도 일부가 반대편에서 나옵니다. 수소 원자가 내는 빛은 아무 색이나 띠지 않고 정해진 몇 가지 색만 띱니다. 이런 일들을 하나의 편미분방정식
$$
i\partial_tu = -\frac12\operatorname{lap} u + Vu
$$
가 설명합니다. $|u|^2$이 입자를 발견할 확률의 밀도이고, $V$가 입자에 작용하는 힘의 퍼텐셜입니다.

이 강의는 이 방정식을 푸는 방법을 배우고, 방법마다 언제 쓰고 어디서 막히는지를 따지며, 해가 있고 하나뿐이라는 것을 증명합니다. 방정식은 [[heat-equation-in-n-variables|열방정식]]과 $i$ 하나만 다르지만 성질은 많이 다릅니다. 열방정식의 해는 곧바로 매끄러워지고 시간을 되돌릴 수 없습니다. 슈뢰딩거 방정식의 해는 더 매끄러워지지 않고, 전체 확률이 보존되며, 시간을 거꾸로 돌려도 풀립니다. 그래서 최대 원리 대신 내적과 [[unitary-groups-and-their-generators|유니터리 군]]이 중심 도구가 됩니다.

강의는 열 단원으로 이루어집니다.

- **모형과 도구.** 방정식과 확률흐름과 대칭을 정하고, 복소수값 $\mathbf{L}^2$ 공간과 푸리에 변환, 유니터리 군을 준비합니다.
- **자유 입자.** 퍼텐셜이 없을 때를 푸리에 변환과 전파핵으로 풀고, 파동묶음이 퍼지는 모양과 오랜 뒤의 모습을 계산합니다.
- **구간과 상자와 원.** 갇힌 입자를 고유함수의 급수로 풉니다.
- **1차원 퍼텐셜.** 퍼텐셜에 부딪힌 파의 반사와 투과, 퍼텐셜에 붙잡힌 상태를 계산합니다.
- **조화진동자와 수소 원자.** 끝까지 풀리는 두 모형에서 에너지를 구합니다.
- **존재와 유일성.** 유계가 아닌 퍼텐셜에서 방정식이 언제 하나뿐인 해를 갖는지 증명합니다.
- **근사 방법.** 정확히 풀 수 없을 때 쓰는 변분, 섭동, 준고전 어림을 오차와 함께 다룹니다.
- **비선형 슈뢰딩거 방정식.** 빛의 펄스나 물결의 묶음을 나타내는 방정식에서 해가 언제까지 있는지와 솔리톤을 봅니다.
- **수치 방법.** 확률을 보존하는 차분법과 분할 단계 방법의 안정성과 오차를 증명합니다.
- **방법 고르기.** 문제를 보고 방법을 고르는 기준을 모으고, 한 문제를 여러 방법으로 풀어 견주고, 방법이 통하지 않는 예를 봅니다.

**먼저 배울 것.** 푸리에 변환과 $\mathbf{L}^2$ 공간, 힐베르트 공간과 유계 작용소, 약한 도함수와 소볼레프 공간, 상미분방정식, 특수함수를 씁니다. 편미분방정식을 처음 만난다면 [[heat-equation-in-n-variables|열방정식]] 강의와 [[wave-equation-in-several-dimensions|파동방정식]] 강의를 먼저 보는 편이 좋습니다. 물리학을 배웠다고 가정하지 않습니다. 물리의 말은 나올 때마다 수학의 말로 바꾸어 적습니다.

**이 강의의 약속.** 질량과 플랑크 상수를 $1$로 둔 꼴 $i\partial_tu = -\frac12\operatorname{lap} u + Vu$를 씁니다. 물리 상수가 있는 꼴과 오가는 법은 첫 항목의 (1)에 있습니다. $\frac12$을 빼고 적는 책의 식과 견줄 때에는 시간과 퍼텐셜을 그만큼 바꾸어 읽어야 합니다. 푸리에 변환은 $\int f(x)e^{-2\pi i\langle x, \xi \rangle}dx$이므로 운동량은 $\xi$가 아니라 $2\pi\xi$입니다. 내적은 첫째 자리에 대하여 선형입니다. 물리학 책의 꺾쇠를 둘로 나눈 디랙의 표기는 쓰지 않고, 벡터와 작용소와 내적으로 적습니다. 미분 연산자처럼 모든 벡터에 적용할 수 없는 작용소는 정의역을 늘 함께 적습니다.

**다루지 않는 것.** 이 강의의 모든 정리는 이 사이트에서 이미 증명한 것만 써서 증명하고, 증명 없이 받아들이는 사실을 두지 않으며 선택 공리도 쓰지 않습니다. 그래서 빠지는 것이 있습니다. 스펙트럼 측도와 본질 스펙트럼, 파동작용소와 일반 산란 이론은 다루지 않습니다. 1차원 퍼텐셜의 반사율과 투과율은 정상상태의 등식으로 증명하고, 파동묶음이 그 비율로 갈라진다는 것은 해석으로만 말합니다. 수소 원자에서는 속박 상태의 에너지를 구하고, 모든 상태를 속박 상태와 연속 상태로 펼치는 정리는 다루지 않습니다. 비선형 방정식의 스트리카츠 어림과 그것에 기대는 대역 존재와 산란, 솔리톤의 안정성도 다루지 않습니다. 비선형 방정식의 해가 모든 시각에 있다는 것은 두 경우에만 증명합니다. 1차원에서는 비선형항의 차수를 가리지 않되 모이는 쪽이고 차수가 다섯제곱 이상이면 처음 상태가 작다는 조건을 두고, 2차원에서는 세제곱 방정식만 다루며 모이는 쪽이면 질량이 작다는 조건을 둡니다. 3차원에서는 짧은 시각의 해와 폭발만 다룹니다. 전환점을 지나는 준고전 어림은 퍼텐셜이 일차함수일 때만 증명하며, 일반의 퍼텐셜에서 이어 붙이는 규칙과 그것에서 나오는 보어–조머펠트 조건은 수로 견주어 보기만 합니다. 황금률은 일차의 전이확률을 에너지로 적분한 식의 극한으로 증명하고, 그것을 실제의 물리계에 쓰는 것은 해석으로 둡니다. 비선형 방정식의 스트랭 분해가 이차의 정확도를 갖는다는 것은 계산으로만 봅니다. 스핀, 여러 입자의 통계, 자기장, 측정의 해석도 이 강의의 범위가 아닙니다.

방정식의 물리적인 내용과 계산은 Cohen, Komech, Rosu 의 공개 강의록을, 작용소 쪽은 Moretti 의 강의록을 주로 견주었습니다. 항목마다 어디를 보았는지 적어 두었습니다. 증명은 많은 곳에서 이 사이트에 이미 있는 정리에 맞추어 새로 썼습니다.
