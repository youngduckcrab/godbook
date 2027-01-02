---
title: 헬름홀츠 방정식과 음향 산란
title_en: The Helmholtz Equation and Acoustic Scattering
summary: 한 진동수로 진동하는 소리와 빛의 공간 방정식인 헬름홀츠 방정식을 다룬다. 기본해와 방사 조건, 공명, 구와 원에서의 분리된 해, 경계적분방정식과 변분법, 산란 단면적과 원거리장, 높은 진동수의 근사, 유한요소와 흡수층을 저마다 언제 쓰고 어디서 막히는지와 함께 익히고, 바깥 문제의 해의 존재와 유일성을 증명하는 강의이다.
level: grad
order: 117
track: 해석
requires: [polynomials-fields-and-galois, complex-linear-algebra, schrodinger-equation, complex-analysis, complex-analysis-3, conservation-laws-and-hamilton-jacobi, fourier-series, symmetry-of-plane-and-space, discrete-probability, number-theory-3, language-of-math, analysis-intro, topology-intro, linear-algebra, linear-algebra-2, linear-algebra-3, riemann-integral, improper-integrals, metric-spaces-and-completeness, series-and-power-series, complex-numbers, multivariable-analysis, multivariable-analysis-2, vector-calculus, differential-forms-and-stokes, differential-topology-intro, convexity-and-linear-programming, differential-geometry-of-surfaces, differential-fields-and-elementary-integration, ordinary-differential-equations, fourier-transform-and-zeta, geometry-of-numbers-intro, mathematical-statistics-intro, hilbert-spaces-intro, functional-analysis, numerical-analysis-intro, special-relativity-intro, partial-differential-equations, sobolev-spaces-intro, special-functions-intro, laplace-and-poisson-equations, heat-equation, wave-equation]
status: in-progress
planned_units: [분리된 해와 산란, 바깥 문제의 존재, 산란의 물리량과 매질, 수치 방법, 방법 고르기]
---

기둥 뒤에 서 있어도 옆방의 음악은 들립니다. 낮은 음은 기둥을 돌아오고, 높은 음은 기둥의 그림자에 가립니다. 같은 기둥인데 진동수에 따라 이렇게 다른 까닭은 무엇일까요? 물체에 부딪혀 흩어진 파동을 멀리에서 재면 그 물체에 대해 무엇을 알 수 있을까요?

소리의 압력은 [[wave-equation-in-several-dimensions|파동방정식]]을 따릅니다. 모든 점이 한 진동수로 진동하는 파동만 보면 시간이 식에서 빠지고, 공간의 함수 하나에 대한 방정식
$$
-\operatorname{lap} u - k^2u = f
$$
가 남습니다. 이것이 헬름홀츠 방정식입니다. 이 강의는 이 방정식을 푸는 방법을 배우고, 방법마다 언제 쓰고 어디서 막히는지를 따지며, 해가 있고 하나뿐이라는 것을 증명합니다.

항이 하나 늘었을 뿐이지만 [[harmonic-function-in-rn|라플라스 방정식]]과 성질이 많이 다릅니다. 최대 원리가 없고, 유계 영역에서는 어떤 $k$에서 해가 하나로 정해지지 않으며, 물체 바깥에서는 무한히 먼 곳의 조건을 따로 주어야 합니다.

강의는 아홉 단원으로 계획되어 있습니다.

- **시간에 대하여 고르게 진동하는 파.** 파동방정식에서 헬름홀츠 방정식을 얻고, 벽의 조건과 에너지의 흐름, 평면파의 반사를 봅니다. 평균값 성질과 해석성도 여기서 증명합니다.
- **기본해와 방사 조건.** 한 점에서 퍼지는 파동을 적고, 나가는 파동을 골라내는 조건을 세웁니다.
- **유계 영역.** 공명과, 공명이 아닐 때의 존재와 유일성을 다룹니다.
- **분리된 해와 산란.** 원과 구에 부딪힌 평면파를 급수로 풉니다.
- **바깥 문제의 존재.** 경계적분방정식과 변분법의 두 길로 바깥 문제의 해를 만듭니다.
- **산란의 물리량과 매질.** 산란 단면적과 원거리장의 관계를 보고, 매질이 고르지 않은 경우를 풉니다.
- **높은 진동수.** 파장이 물체보다 훨씬 작을 때의 근사를 다룹니다.
- **수치 방법.** 유한차분, 유한요소, 흡수층, 경계요소를 오차와 함께 봅니다.
- **방법 고르기.** 문제를 보고 방법을 고르는 기준을 모읍니다.

**먼저 배울 것.** [[wave-equation-in-several-dimensions|파동방정식]] 강의와 [[fundamental-solution-of-the-laplacian|라플라스와 푸아송 방정식]] 강의를 바로 앞에서 배웠다고 여깁니다. 약한 해와 소볼레프 공간, 힐베르트 공간과 콤팩트 작용소, [[bessel-function|베셀 함수]]와 구면조화함수를 씁니다. 음향학을 배웠다고 가정하지 않습니다. 물리의 말은 나올 때마다 수학의 말로 바꾸어 적습니다.

**이 강의의 약속.** 책마다 부호가 다르므로 처음에 정해 둡니다.

- $k$는 파수입니다. 진동수를 속력으로 나눈 양수이고, $\frac{2\pi}{k}$가 파장입니다. $k$가 $0$이거나 복소수인 경우는 그때마다 밝힙니다.
- 시간 인수는 $e^{-i\sigma t}$입니다. 곧 진폭 $u$의 파동은 $\operatorname{Re}(u(x)e^{-i\sigma t})$입니다.
- 이 약속에서 $e^{ikr}$은 바깥으로 나가는 파동이고 $e^{-ikr}$은 들어오는 파동입니다. 나가는 해의 정확한 뜻은 [[radiation-condition|방사 조건]]에서 정합니다. 시간 인수를 $e^{i\sigma t}$로 적는 책의 식은 켤레를 취해서 견주어야 합니다.
- 방정식은 $-\operatorname{lap} u - k^2u = f$로 적고, [[fundamental-solution-of-the-helmholtz-equation|기본해]]는 $3$차원에서 $\frac{e^{ikr}}{4\pi r}$입니다. 부호를 반대로 두는 책이 있습니다.
- 벽의 조건을 적을 때에는 법선 $\nu$가 어느 쪽을 향하는지를 늘 밝힙니다. 임피던스 조건의 부호가 그것에 달려 있습니다.

**차원.** 헬름홀츠 방정식의 식은 차원마다 다릅니다. 이 강의는 정리마다 차원을 적습니다. 물체의 산란은 주로 $3$차원과 평면에서 다루고, 한 차원은 손으로 끝까지 계산해 보는 예로 씁니다.

**증명하지 않는 것.** 이 강의의 모든 정리는 이 사이트에서 이미 증명한 것만 써서 증명하고, 증명 없이 받아들이는 사실을 새로 두지 않습니다. 그래서 다음은 다루지 않거나, 나올 때 증명하지 않는다고 밝힙니다.

- 진동수가 커질 때 키르히호프 근사가 참값으로 수렴한다는 것과, 공의 산란 단면적이 $2\pi a^2$으로 간다는 것
- 반평면처럼 무한히 뻗은 물체에서의 유일성
- 차수가 높은 유한요소의 이론, 반복법과 다중격자법의 수렴
- 파동을 가두는 물체에서 해의 크기가 지수함수로 커지는 현상
- 한 방향의 산란만으로 물체가 정해지는지의 물음
- 단단한 벽과 임피던스 벽의 가까이에서 약한 해가 매끄럽다는 것

항목마다 어느 공개 문헌의 어디를 견주었는지 적어 두었습니다. 증명은 많은 곳에서 이 사이트에 이미 있는 정리에 맞추어 새로 썼습니다.
