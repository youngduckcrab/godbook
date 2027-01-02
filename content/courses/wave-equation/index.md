---
title: 파동방정식
title_en: The Wave Equation
summary: 소리와 막과 빛의 퍼짐을 나타내는 쌍곡형 방정식인 파동방정식을 여러 차원에서 다룹니다. 구면 평균과 내려오는 방법, 뒤아멜의 원리, 푸리에 변환, 반사와 고유함수 전개, 라플라스 변환, 특성과 리만의 방법, 에너지, 유한차분을 저마다 언제 쓰고 어디서 막히는지와 함께 익히고, 해의 존재와 유일성과 전파 속도를 증명하는 강의입니다.
level: grad
order: 112
track: 해석
requires: [complex-analysis, fourier-series, symmetry-of-plane-and-space, discrete-probability, number-theory-3, language-of-math, analysis-intro, topology-intro, linear-algebra, linear-algebra-2, linear-algebra-3, riemann-integral, improper-integrals, metric-spaces-and-completeness, series-and-power-series, complex-numbers, multivariable-analysis, multivariable-analysis-2, vector-calculus, differential-forms-and-stokes, differential-topology-intro, convexity-and-linear-programming, differential-geometry-of-surfaces, differential-fields-and-elementary-integration, ordinary-differential-equations, fourier-transform-and-zeta, geometry-of-numbers-intro, mathematical-statistics-intro, hilbert-spaces-intro, functional-analysis, numerical-analysis-intro, special-relativity-intro, partial-differential-equations, sobolev-spaces-intro, special-functions-intro, laplace-and-poisson-equations, heat-equation]
status: complete
planned_units: []
---

손뼉을 한 번 치면 방 건너편에서는 잠시 뒤에 짧은 소리가 한 번 들립니다. 소리가 닿기 전에는 아무것도 들리지 않고, 지나간 뒤에는 벽에서 되돌아온 것 말고는 남는 소리가 없습니다. 그런데 연못에 돌을 던지면 첫 물결이 지나간 자리도 한동안 일렁입니다. 퍼지는 속력이 유한하다는 것은 어디서 나오고, 공간의 차원은 여기에 어떤 구실을 할까요?

이 강의는 파동방정식 $\partial_t\partial_tu = c^2\operatorname{lap} u$와 그 둘레의 방정식을 다룹니다. 푸는 방법을 여럿 갖추면서 방법마다 어떤 영역과 자료에 맞는지, 어떤 순서로 계산하는지, 어디서 막히는지를 적고, 얻은 식이 정말 해라는 것을 증명합니다. 해의 식이 없는 문제에서는 에너지를 셉니다. 파동이 $c$보다 빨리 퍼지지 않는다는 것도, 해가 하나뿐이라는 것도, 근삿값의 오차가 작다는 것도 에너지에서 나옵니다.

아홉 단원으로 이루어집니다. 첫 단원은 방정식이 나오는 곳과 그 대칭을 보고, 에너지로 유일성과 유한한 전파 속도를 증명합니다. 둘째 단원은 구면 평균으로 3차원의 해를 구하고 차원을 하나 내려 2차원의 해를 얻어, 손뼉과 연못의 차이를 설명합니다. 셋째 단원은 이것을 모든 차원으로 넓히고 외력이 있는 방정식을 풀며, 파동이 작아지는 빠르기와 한 점에 모이는 현상을 봅니다. 넷째 단원은 푸리에 변환으로 같은 문제를 다시 풀고, 파장마다 속력이 다른 방정식을 다룹니다. 다섯째 단원에서는 벽이 생깁니다. 반사, 정상파와 고유함수, 라플라스 변환이 그 도구입니다. 여섯째 단원은 계수가 자리에 따라 변할 때 특성을 따라가는 방법과, 두 매질의 경계에서 일어나는 반사와 투과를 다룹니다. 일곱째 단원은 두 번 미분할 수 없는 해와 비선형 항이 있는 방정식으로 나아가, 해가 언제까지 있는지 묻습니다. 여덟째 단원은 도약법을 비롯한 차분법의 안정성과 오차를 증명하고, 마지막 단원은 주어진 문제에 맞는 방법을 고르는 연습입니다.

이 강의는 강의 "편미분방정식 입문"과 "약해와 소볼레프 공간 입문"을 잇습니다. 앞의 강의는 공간이 한 차원일 때의 달랑베르 공식, 구간에서의 에너지와 변수분리, 원판 모양의 막의 진동을 다루었고, 뒤의 강의는 약한 해와 라플라시안의 고유함수를 마련했습니다. 거기에서 증명한 것은 다시 증명하지 않고 가져다 씁니다. 구면 평균과 경계가 매끄러운 영역의 발산 정리는 강의 "라플라스 방정식과 푸아송 방정식"의 것을, 여러 변수의 푸리에 변환과 라플라스 변환은 강의 "열방정식"의 것을 씁니다. 로런츠 변환이 나오는 항목은 강의 "특수상대성이론 입문"을 쓰지만, 그 항목을 건너뛰어도 뒤를 읽는 데는 지장이 없습니다.

시각 $t$는 언제나 마지막 변수이고, $\operatorname{grad}$와 $\operatorname{lap}$은 공간의 변수만 미분합니다. 속력 $c$는 지우지 않고 적습니다. 상대성이론의 강의는 시각을 첫 좌표로 두고 $c = 1$로 하므로 식을 옮길 때 주의해야 합니다.

내용은 Benoit Dionne 의 편미분방정식 책(출처 항목 `dionne-partial-differential-equations`)을 중심으로 하고, 평면파와 여러 모형과 차분법은 Hans Petter Langtangen 과 Svein Linge 의 유한차분법 책(`langtangen-linge-finite-difference-computing`)을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 그래서 다루지 않는 것이 있습니다. 일반 차원에서 해가 $t^{-(n-1)/2}$의 빠르기로 작아진다는 것, 어느 시각 뒤로 운동에너지와 퍼텐셜에너지가 정확히 같아진다는 것, 세 차원에서 $-u^3$이 더해진 방정식의 해가 모든 시각에 있다는 것은 말만 하고 증명하지 않습니다. 계수가 자리에 따라 변하는 방정식은 공간이 한 차원일 때만 해의 존재를 보입니다. 스트리카츠 부등식, 경계까지의 정칙성, 파동방정식의 유한요소법과 제어 이론, 슈뢰딩거 방정식, 헬름홀츠 방정식의 산란 문제는 이 강의의 범위 밖에 있습니다. 이 가운데 슈뢰딩거 방정식은 뒤의 강의 "슈뢰딩거 방정식"이 다룹니다.
