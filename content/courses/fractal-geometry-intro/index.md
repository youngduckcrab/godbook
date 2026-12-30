---
title: 프랙털 기하 입문
title_en: Introduction to Fractal Geometry
summary: 축소 사상 몇 개로 만드는 집합과 그 차원을 다루는 강의입니다. 콤팩트 집합 사이의 거리로 끌개의 존재를 증명하고 칸토어의 삼분 집합, 시에르핀스키 삼각형, 코흐 곡선을 만듭니다. 상자 차원과 하우스도르프 차원을 정의해 자기닮음 집합의 차원을 구하고, 그래프와 사영, 가케야 집합, 줄리아 집합과 망델브로 집합으로 나아갑니다.
level: undergrad
order: 89
track: 해석
requires: [convexity-and-linear-programming, plane-topology, multivariable-analysis, number-theory-3, riemann-integral, analysis-intro, ergodic-theory-intro, dynamical-systems-intro, linear-algebra-2, language-of-math, abstract-algebra, combinatorics-and-graphs, number-theory-intro, linear-algebra, multivariable-analysis-2, linear-algebra-3, improper-integrals, lebesgue-integration, mathematical-logic-intro, topology-2, complex-numbers, complex-analysis, polynomials-fields-and-galois, complex-analysis-3, complex-analysis-2, prime-number-theorem, hilbert-spaces-intro, topology-intro, metric-spaces-and-completeness, euclidean-geometry, series-and-power-series]
status: in-progress
planned_units:
  - 자기닮음 집합의 차원
  - 그래프, 사영, 가케야 집합
  - 줄리아 집합과 망델브로 집합
---

선분을 반으로 줄인 것은 $2$개를 모아야 처음 것이 되고, 정사각형을 반으로 줄인 것은 $4 = 2^2$개를 모아야 합니다. 지수 $1$과 $2$가 차원입니다. 그런데 닫힌구간 $[0, 1]$에서 가운데 삼분의 일을 빼고, 남은 두 구간에서 다시 가운데 삼분의 일을 빼는 일을 끝없이 되풀이하면, 남은 집합은 자신을 $\frac13$로 줄인 것 $2$개로 이루어집니다. $2 = 3^s$인 $s$는 $1$보다 작은 수 $\frac{\ln 2}{\ln 3}$입니다. 이 수를 이 집합의 차원이라고 불러도 될까요? 이 강의는 이런 집합을 만드는 방법과, 정수가 아닐 수 있는 차원을 재는 방법을 다룹니다.

앞부분은 집합을 만드는 틀입니다. 공집합이 아닌 콤팩트 집합들 사이에 하우스도르프 거리를 주면, 축소 사상 몇 개로 집합을 줄여 붙이는 일이 콤팩트 집합들의 공간 위의 축소 사상이 됩니다. 그래서 줄여 붙여도 변하지 않는 콤팩트 집합, 곧 끌개가 정확히 하나 있습니다. 끌개의 점마다 글자의 무한 열로 된 주소를 붙이고, 칸토어의 삼분 집합, 시에르핀스키 삼각형, 코흐 곡선을 이 틀에서 만듭니다.

가운데 부분은 차원입니다. 상자 차원은 집합을 덮는 데 필요한 작은 상자의 개수가 얼마나 빨리 느는지를 재고, 하우스도르프 차원은 크기가 제각각인 집합들로 덮을 때의 비용을 잽니다. 위에서 재는 일은 덮개 하나를 보이면 되지만 아래에서 재는 일은 모든 덮개를 다루어야 합니다. 집합 위에 질량을 나누어 놓는 방법이 그 일을 합니다. 두 방법을 합치면 조각들이 많이 겹치지 않는 자기닮음 집합의 차원이 방정식 $r_1^s + \cdots + r_N^s = 1$의 해와 같다는 정리를 얻습니다.

뒷부분은 쓰임입니다. 연속이지만 어디서도 미분가능하지 않은 함수의 그래프, 평면의 집합을 직선에 사영한 그림자, 모든 방향의 길이 $1$인 선분을 담으면서 넓이가 $0$인 집합을 봅니다. 끝으로 복소수의 이차식 $z^2 + c$를 되풀이할 때 나타나는 줄리아 집합과 망델브로 집합을 다룹니다.

이름의 약속은 다음과 같습니다. 하우스도르프 거리는 $\operatorname{hdist}$로 쓰고, 공집합이 아닌 콤팩트 집합 사이에서만 정의합니다. 부호 이론 강의의 해밍 거리 $d_{\mathrm H}$와 헷갈리지 않게 하려는 것입니다. 축소사상계에서는 사상마다 축소 상수를 함께 정해 두고, 상수 $0$도 허락합니다. "칸토어 집합"이라는 말은 넓은 뜻으로도 쓰이므로 이 강의에서는 언제나 "칸토어의 삼분 집합"이라고 씁니다.

앞의 강의에서 여러 도구를 빌립니다. 완비 거리공간과 축소 사상은 강의 "거리공간과 완비성", 글자의 무한 열의 공간과 이동 사상은 "동역학계 입문", 무한 열 위의 확률은 "에르고딕 이론 입문"의 것입니다. 이 도구들은 쓰는 자리마다 해당 항목으로 이어 두었습니다.

주로 견주어 본 문헌은 Krzysztof Leśniak, Nina Snigireva, Filip Strobin 의 축소사상계 해설(출처 항목 `lesniak-snigireva-strobin-ifs-manual`), Michael Barnsley 와 Andrew Vince 의 카오스 게임 논문(출처 항목 `barnsley-vince-chaos-game`), Pablo Shmerkin 의 사영에 관한 해설(출처 항목 `shmerkin-projections-of-fractals`)입니다. 문헌이 증명을 다른 책에 맡긴 것은 이 사이트의 도구로 증명하고, 문헌과 다른 곳은 항목마다 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 다음은 다루지 않습니다: 카라테오도리의 정리와 보렐 측도로 본 하우스도르프 측도, 임의의 가산 합집합의 차원, 보렐집합에 대한 프로스트만의 보조정리와 사영과 곱, 하우스도르프 측도의 정규화와 부피 사이의 정확한 상수, 채우기 차원, 자기아핀 집합, 바이어슈트라스 함수의 그래프의 하우스도르프 차원, 가케야 집합의 하우스도르프 차원, 사영의 길이가 양수라는 정리, 밀어내는 주기점의 조밀성(일반의 경우), 유리함수의 줄리아 집합, 망델브로 집합의 연결성.
