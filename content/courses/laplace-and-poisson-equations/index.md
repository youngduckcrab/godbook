---
title: 라플라스 방정식과 푸아송 방정식
title_en: Laplace and Poisson Equations
summary: 정상 상태를 나타내는 타원형 방정식 두 개를 여러 차원의 일반 영역에서 다룹니다. 기본해와 그린 함수, 영상법과 등각사상, 변수분리와 고유함수 전개, 페론의 방법, 변분법, 유한차분과 유한요소를 저마다 언제 쓰고 어디서 막히는지와 함께 익히고, 해의 존재와 유일성과 매끄러움을 증명하는 강의입니다.
level: grad
order: 110
track: 해석
requires: [information-theory-intro, number-theory-3, riemannian-geometry-intro, coding-theory, symmetry-of-plane-and-space, combinatorics-and-graphs, differential-geometry-of-surfaces, plane-topology, fourier-series, language-of-math, analysis-intro, topology-intro, linear-algebra, linear-algebra-2, linear-algebra-3, riemann-integral, improper-integrals, metric-spaces-and-completeness, series-and-power-series, complex-numbers, complex-linear-algebra, polynomials-fields-and-galois, multivariable-analysis, multivariable-analysis-2, vector-calculus, differential-forms-and-stokes, differential-topology-intro, convexity-and-linear-programming, smooth-manifolds, hilbert-spaces-intro, functional-analysis, mathematical-statistics-intro, partial-differential-equations, sobolev-spaces-intro, special-functions-intro, complex-analysis, complex-analysis-2, complex-analysis-3, coxeter-groups, numerical-analysis-intro, topology-2, lebesgue-integration, geometry-of-numbers-intro, stirling-and-de-moivre-laplace]
status: complete
planned_units: []
---

방의 벽마다 온도를 정해 놓고 오래 기다리면 방 안의 온도는 더 변하지 않는 상태로 갑니다. 그때의 온도 $u$는 라플라스 방정식 $\operatorname{lap} u = 0$을 만족하고, 방 안에 난로가 있으면 푸아송 방정식 $\operatorname{lap} u = f$를 만족합니다. 전하가 만드는 퍼텐셜과 테두리에 고정한 막의 높이도 같은 방정식을 따릅니다. 방의 모양이 원판이나 직사각형이면 해를 급수로 적을 수 있습니다. 모양이 그보다 복잡하거나 공간의 차원이 높으면 어떻게 해야 할까요?

이 강의는 이 두 방정식만 다루는 대신 푸는 방법을 여럿 갖춥니다. 방법마다 어떤 영역과 어떤 자료에 맞는지, 어떤 순서로 계산하는지, 가정이 모자라면 어느 걸음이 막히는지를 적고, 얻은 식이 정말 해라는 것을 증명합니다.

아홉 단원으로 이루어집니다. 첫 단원은 방정식이 나오는 곳을 보고, 공과 경계가 매끄러운 영역에서 쓸 발산 정리를 마련합니다. 둘째 단원은 점 하나에 놓인 자료의 해인 기본해로 전체 공간의 푸아송 방정식을 풀고, 셋째 단원은 기본해를 영역에 맞게 고친 그린 함수를 영상법과 등각사상으로 구합니다. 넷째 단원의 주제는 그 공식에서 나오는 조화함수의 성질입니다. 다섯째 단원은 상자, 원기둥, 공에서 변수를 나누어 급수로 풉니다. 여섯째 단원은 공식이 없는 영역에서 해가 있다는 것을 페론의 방법으로 보이고, 경계의 어떤 점에서 해가 경계값을 놓치는지 살핍니다. 일곱째 단원은 에너지를 가장 작게 하는 방법으로 노이만 문제와 로뱅 문제를 풀고 해가 경계까지 매끄러운지를 묻습니다. 여덟째 단원은 유한차분과 유한요소로 근삿값을 계산하고 오차를 어림합니다. 마지막 단원에서는 문제를 받았을 때 방법을 고르는 절차를 세우고, 한 문제를 여러 방법으로 풀어 견줍니다.

이 강의는 강의 "편미분방정식 입문"과 "약해와 소볼레프 공간 입문"을 잇습니다. 앞의 강의는 원판, 직사각형, 반평면의 문제와 조화함수의 기본 성질을 다루었고, 뒤의 강의는 경계에서 $0$인 약한 해를 세웠습니다. 거기에서 증명한 것은 다시 증명하지 않고 가져다 씁니다. 여기서 새로 하는 일은 차원을 일반의 $n$으로 올리는 것, 경계가 매끄러운 일반 영역을 다루는 것, 경계까지의 매끄러움과 계산의 오차를 증명하는 것입니다.

부호의 약속이 두 가지 섞입니다. 기본해와 그린 함수는 앞 강의를 따라 $\operatorname{lap} u = f$의 것이고, 그래서 그린 함수는 영역 안에서 음수입니다. 변분법과 수치 방법은 에너지가 양수가 되도록 $-\operatorname{lap} u = f$로 적습니다. 책마다 약속이 다르므로 공식을 옮겨 쓸 때는 어느 쪽인지 먼저 확인해야 합니다.

다변수의 적분과 변수변환, 경계가 있는 다양체와 그 위의 발산 정리, 힐베르트 공간의 리스 표현 정리, 구면조화함수와 베셀 함수를 배웠다고 가정합니다. 등각사상의 방법에는 리만 사상 정리를, 영상법에는 유한 반사군을 씁니다. 내용은 Benoit Dionne 의 편미분방정식 책(출처 항목 `dionne-partial-differential-equations`)과 Xavier Fernández-Real, Xavier Ros-Oton 의 타원형 방정식 책(`fernandez-real-ros-oton-elliptic-regularity`)을 중심으로 하고, 수치 방법은 Christian Clason 의 유한요소법 강의록(`clason-finite-element-methods`)과 Benoit Dionne 의 수치해석 책(`dionne-numerical-analysis`)을 함께 봅니다. 이 책들은 대개 르베그 적분을 쓰고, 이 강의는 열린집합 위의 리만 적분과 그것을 완비화한 공간을 씁니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 일반 영역은 경계가 $C^\infty$인 것만 다루고, 모서리가 있는 영역은 상자나 쐐기처럼 모양을 정해 따로 봅니다. 층 퍼텐셜과 경계적분방정식은 싣지 않습니다. 경계에서 발산하는 핵의 적분작용소와 법선도함수의 뛰기 관계를 새로 세워야 하는데, 그것으로 얻는 존재 정리는 페론의 방법과 변분법이 이미 주기 때문입니다. 횔더 공간에서의 어림은 영역 안쪽과 상수 계수에 한정하므로, 경계까지의 횔더 어림과 변수 계수의 샤우더 어림은 다루지 않습니다. 위너의 판정법, $L^p$ 공간의 칼데론–지그문트 이론, 비선형 타원형 방정식, 헬름홀츠 방정식도 이 강의의 범위 밖에 있습니다.
