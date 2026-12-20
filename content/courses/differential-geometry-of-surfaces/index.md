---
title: 곡면의 미분기하
title_en: Differential Geometry of Surfaces
summary: ℝ³ 의 k번 연속미분가능한 정칙 매개 곡면과 그 접평면·단위 법벡터에서 시작해 제1 기본 형식, 제2 기본 형식과 모양 연산자, 주곡률과 가우스 곡률·평균 곡률, 곡면 위의 곡선의 법곡률과 측지 곡률, 크리스토펠 기호와 가우스·코다치 방정식, 빼어난 정리, 측지선, 직교 매개화의 좌표 직사각형 위의 국소 가우스–보네 정리로 나아간다. 선택 공리를 쓰지 않고 증명 없이 새로 받아들이는 사실을 두지 않는다.
level: undergrad
order: 24
track: 해석
requires: [language-of-math, analysis-intro, topology-intro, riemann-integral, metric-spaces-and-completeness, series-and-power-series, linear-algebra, linear-algebra-2, linear-algebra-3, multivariable-analysis, multivariable-analysis-2, vector-calculus, complex-numbers, differential-geometry-of-curves, ordinary-differential-equations]
status: in-progress
planned_units:
  - "제1 기본 형식: 길이, 각, 넓이"
  - 제2 기본 형식과 모양 연산자
  - 주곡률, 가우스 곡률, 평균 곡률
  - "곡면 위의 곡선: 법곡률과 측지 곡률"
  - 크리스토펠 기호, 가우스·코다치 방정식, 빼어난 정리
  - 측지선
  - 국소 가우스–보네 (직교 매개화의 좌표 직사각형)
---

곡선의 미분기하 강의는 곡선이 얼마나 휘는지를 곡률과 열률로 쟀습니다. 이 강의는 같은 물음을 곡면에 던집니다. 곡면은 방향마다 휘는 정도가 다를 수 있어서, 한 점에서의 휨을 수 하나가 아니라 접평면 위의 대칭 선형사상인 모양 연산자로 잽니다. 그 고윳값이 주곡률이고, 그 곱과 평균이 가우스 곡률과 평균 곡률입니다.

먼저 열린집합 위의 사상으로 정칙 매개 곡면을 정의하고, 접평면과 단위 법벡터, 매개변수를 바꾸는 방법을 세웁니다. 그다음 곡면 위에서 길이와 각과 넓이를 재는 제1 기본 형식, 법벡터가 움직이는 정도를 재는 제2 기본 형식과 모양 연산자를 정의하고, 주곡률과 가우스 곡률을 계산합니다. 곡면 위의 곡선의 가속도를 접평면 쪽과 법선 쪽으로 나눈 측지 곡률과 법곡률을 본 뒤, 크리스토펠 기호로 가우스 방정식과 코다치 방정식을 세우고 가우스 곡률이 제1 기본 형식만으로 정해진다는 빼어난 정리를 증명합니다. 끝으로 측지선을 상미분방정식의 해로 다루고, 직교 매개화의 좌표 직사각형 위에서 국소 가우스–보네 정리를 증명합니다.

내용은 Anton Petrunin 과 Sergio Zamora Barrera 의 *What is differential geometry?: curves and surfaces*(출처 항목 `petrunin-curves-and-surfaces`)와 Theodore Shifrin 의 *Differential Geometry: A First Course in Curves and Surfaces*(출처 항목 `shifrin-differential-geometry`)를 바탕으로 합니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의의 약속은 셋입니다. 첫째, 곡면은 점의 집합이 아니라 $\mathbb{R}^2$의 열린집합에서 $\mathbb{R}^3$으로 가는 사상이고, 단사를 요구하지 않습니다. 그래서 접평면과 법벡터 같은 양은 상의 점이 아니라 매개변수 영역의 점에 붙입니다. 둘째, 출처가 무한 번 미분가능한 곡면을 다루는 것과 달리, 정리마다 필요한 만큼만 미분가능성을 요구하고 "$k$번 연속미분가능한" 매개 곡면으로 진술합니다. 셋째, 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택을 쓰지 않습니다.

"수학의 언어", 해석학 입문, 위상수학 입문, 리만 적분, 거리공간과 완비성, 급수와 멱급수, 선형대수, 선형대수 2, 선형대수 3, 다변수 해석학, 다변수 해석학 2, 벡터 미적분, 복소수, 곡선의 미분기하, 상미분방정식 입문을 배웠다고 가정합니다. 이 강의들의 선행 강의의 항목은 그 강의들을 거쳐 씁니다.
