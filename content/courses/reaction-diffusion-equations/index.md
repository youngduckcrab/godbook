---
title: 반응확산 방정식
title_en: Reaction–Diffusion Equations
summary: "퍼지면서 그 자리에서 늘거나 줄어드는 양의 방정식을 다룬다. 비교 원리와 아랫해·윗해, 정상해와 안정성, 진행파와 퍼짐의 빠르기, 유한한 시각의 폭발, 확산이 만드는 무늬, 유한차분을 저마다 언제 쓰고 어디서 막히는지와 함께 익히고, 해의 존재와 유일성을 증명한다."
level: grad
order: 116
track: 해석
requires: [geometry-of-numbers-intro, language-of-math, analysis-intro, linear-algebra, topology-intro, linear-algebra-2, linear-algebra-3, riemann-integral, metric-spaces-and-completeness, series-and-power-series, complex-numbers, improper-integrals, combinatorics-and-graphs, multivariable-analysis, multivariable-analysis-2, ordinary-differential-equations, fourier-series, markov-chains, differential-geometry-of-surfaces, convexity-and-linear-programming, differential-forms-and-stokes, hilbert-spaces-intro, partial-differential-equations, dynamical-systems-intro, numerical-analysis-intro, hyperbolic-geometry-intro, calculus-of-variations-intro, mathematical-statistics-intro, differential-topology-intro, differential-fields-and-elementary-integration, special-functions-intro, mathematical-biology-intro, sobolev-spaces-intro, laplace-and-poisson-equations, heat-equation, wave-equation, conservation-laws-and-hamilton-jacobi]
status: complete
planned_units: []
---

섬에 풀어 놓은 동물은 해마다 얼마나 멀리 퍼질까요? 불씨는 언제 꺼지고 언제 번질까요? 숲이 얼마나 남아 있어야 그 안의 새가 사라지지 않을까요? 모두 양이 퍼지는 일과 그 자리에서 늘거나 줄어드는 일이 함께 일어나는 문제입니다. 가장 단순한 꼴은
$$
\partial_tu = \operatorname{lap} u + f(u)
$$
이고, 이것이 이 강의의 방정식입니다. $f$가 반응항입니다. 물질이나 종이 여럿이면 이런 방정식을 여럿 묶은 연립방정식이 됩니다.

확산만 있으면 모든 것이 고르게 펴지고, 반응만 있으면 자리마다 따로 움직입니다. 둘이 만나면 어느 쪽에도 없던 일이 생깁니다. 한 상태가 다른 상태를 일정한 빠르기로 밀어내고, 해가 유한한 시각에 끝없이 커지고, 고른 상태가 무너져 무늬가 됩니다. 반응항이 선형이 아니면 해의 식을 적을 수 있는 경우가 드뭅니다. 그래서 이 강의는 식을 찾는 방법과 함께, 해를 아는 함수와 견주고, 에너지를 재고, 상미분방정식의 그림에서 읽는 방법을 배웁니다. 방법마다 어떤 문제에 쓰는지, 어떤 순서로 하는지, 어디서 막히는지를 적습니다.

강의는 열 단원입니다. 모형과 척도에서 시작해 해의 존재와 유일성, 아랫해와 윗해와 정상해, 안정성과 분기를 거칩니다. 이어서 진행파와 퍼짐의 빠르기, 유한한 시각의 폭발, 연립방정식과 무늬, 수치 방법을 다루고, 문제에 맞는 방법을 고르는 연습으로 마칩니다.

**이 사이트에 이미 있는 것.** 이 주제의 몇 조각은 다른 강의에 있습니다. 두 해를 견주는 기본 도구는 강의 "열방정식"의 [[comparison-for-semilinear-heat-equations|반응항이 있는 방정식의 비교 원리]]이고, 거기서는 해의 존재를 주장하지 않았습니다. 강의 "수리생물학 입문"에는 확산이 안정한 평형점을 흔드는 조건인 [[turing-instability-criterion|튜링 불안정성의 판정]]과 [[turing-instability-in-reaction-diffusion|확산이 만드는 불안정]], 공간이 없는 전염병의 모형인 [[sir-epidemic-model|SIR 모형]]이 있습니다. 이 강의는 이것들을 다시 증명하지 않고 가져다 씁니다. 앞의 두 튜링 항목이 말하는 것은 선형화한 방정식의 일입니다.

**표기.** 공간의 점은 $x$, 시각은 마지막 변수 $t$이고, $\operatorname{lap}$과 $\operatorname{grad}$는 $x$에 대한 것입니다. 확산계수는 대개 $1$로 맞추고, 드러내야 할 때만 $\kappa$로 적습니다. 반응망을 다루는 항목에서는 같은 글자가 비율상수이고, 그때마다 밝힙니다. 연립방정식은 $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$로 쓰고, $F(s) = \int_0^s f$입니다. 기울기가 $0$인 노이만 조건은 구간과 상자에서만 씁니다.

**증명하지 않는 것.** 이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 픽의 법칙과 질량작용의 법칙은 정리가 아니라 모형의 가정입니다. 다음은 잘 알려져 있지만 이 사이트에서는 증명하지 않습니다.

- 쌍안정형과 점화형에서 처음 값의 크기를 키울 때 사라짐과 번짐을 가르는 값이 꼭 하나라는 것
- 이차원 이상의 볼록 영역에서 노이만 조건의 상수가 아닌 정상해가 안정할 수 없다는 카스텐–홀랜드와 마타노의 정리
- KPP형에서 퍼지는 경계의 자리가 일정한 빠르기에서 로그만큼 뒤처진다는 브램슨의 결과
- 튜링 불안정성에서 갈라져 나온 무늬의 안정성
- 피츠휴–나구모 방정식에서 펄스 모양 진행파의 존재
- 경쟁하는 두 종 가운데 하나만 안정한 경우의 진행파
- 쌍안정형의 디리클레 문제에서 양의 정상해가 많아야 둘이라는 것
- 계산한 진행파의 빠르기에 대한 부등식이 등식이라는 것

**다루지 않는 것.** 해의 존재는 확산계수가 모두 양의 상수이고 반응항이 $u$의 값만으로 정해지는 방정식에서 증명합니다. 확산이 밀도에 따라 달라지는 방정식과 확률적인 흔들림이 있는 방정식은 다루지 않습니다. 반응항이 자리에 따르거나 도함수의 항이 있는 방정식은 비교 원리와 [[monotone-iteration-for-steady-states|단조 반복법]]처럼 그대로 통하는 곳에서만 나옵니다. 상자가 아닌 영역의 노이만 문제, 로뱅 조건, 폭발한 뒤의 해, 폭발하는 점 가까이의 모양도 다루지 않습니다. 연립방정식의 진행파는 경쟁하는 두 종과 감염병의 모형에서만 보고, 차분법은 구간에서만 다룹니다.

내용은 Romain Laugesen 의 스펙트럼 이론 강의록(출처 항목 `laugesen-spectral-theory-pde`), Hans Petter Langtangen 과 Svein Linge 의 유한차분법 책(`langtangen-linge-finite-difference-computing`), Rui Dilão 의 반응확산과 형태 형성에 대한 글(`dilao-reaction-diffusion-morphogenesis`), Gambino, Lupo, Sammartino 의 슈나켄베르크 모형에 대한 논문(`gambino-lupo-sammartino-schnakenberg`)을 비롯한 공개 문헌과 견주었습니다. 항목마다 어디를 보았는지 적어 둡니다. 증명은 많은 곳에서 이 사이트에 있는 정리에 맞추어 새로 썼습니다.
