---
title: 곡선의 미분기하
title_en: Differential Geometry of Curves
summary: ℝⁿ 의 k번 연속미분가능한 정칙 곡선과 재매개화, 호의 길이 매개화에서 시작해 곡률, 외적과 프레네 틀, 열률과 공간 곡선의 기본정리, 평면 곡선의 부호 곡률과 각 함수, 회전 지수 정리, 강볼록 곡선의 네 꼭짓점 정리, 등주 부등식으로 나아간다. 선택 공리를 쓰지 않고 증명 없이 새로 받아들이는 사실을 두지 않는다.
level: undergrad
order: 20
track: 해석
requires: [language-of-math, number-theory-intro, analysis-intro, topology-intro, topology-2, riemann-integral, metric-spaces-and-completeness, linear-algebra, linear-algebra-2, linear-algebra-3, linear-algebra-4, abstract-algebra, group-actions-and-sylow, polynomials-fields-and-galois, series-and-power-series, complex-numbers, complex-analysis, fourier-series, multivariable-analysis, multivariable-analysis-2, vector-calculus, ordinary-differential-equations]
status: in-progress
planned_units:
  - ℝⁿ 의 곡선의 곡률
  - ℝ³ 의 외적과 프레네 틀
  - 공간 곡선의 기본정리
  - 평면 곡선의 부호 곡률과 각 함수
  - 회전 지수 정리
  - 강볼록 곡선과 네 꼭짓점 정리
  - 등주 부등식
---

벡터 미적분 강의는 곡선을 선적분의 길로 썼습니다. 이 강의는 곡선 자체의 모양을 재는 양을 다룹니다. 곡선이 얼마나 휘는지를 재는 곡률, 공간에서 곡선이 휘는 평면에서 얼마나 벗어나는지를 재는 열률, 평면 곡선이 왼쪽으로 도는지 오른쪽으로 도는지까지 재는 부호 곡률이 그것입니다. 이 양들은 곡선을 따라 움직이는 빠르기와 무관해야 하므로, 먼저 도함수가 $0$이 되지 않는 정칙 곡선과 그 재매개화, 곡선을 움직인 거리로 다시 매기는 호의 길이 매개화를 세웁니다.

그다음 곡률과 프레네 틀, 열률을 정의하고, 곡률과 열률이 곡선을 회전과 평행이동을 빼고 하나로 정한다는 공간 곡선의 기본정리를 상미분방정식의 존재와 유일성으로 증명합니다. 뒷부분은 평면 곡선입니다. 부호 곡률을 적분해 접벡터의 각을 연속으로 따라가는 각 함수를 만들고, 단순 주기 곡선의 접벡터가 한 주기 동안 정확히 한 바퀴 돈다는 회전 지수 정리, 부호 곡률이 늘 양수인 강볼록 곡선에는 곡선의 꼭짓점이 넷 이상 있다는 네 꼭짓점 정리, 주기 곡선의 길이와 부호 있는 넓이 사이의 등주 부등식을 증명합니다.

내용은 Anton Petrunin 과 Sergio Zamora Barrera 의 *What is differential geometry?: curves and surfaces*(출처 항목 `petrunin-curves-and-surfaces`)의 곡선 부분을 바탕으로 하고, 미분과 적분의 기초는 Jiří Lebl 의 *Basic Analysis* 두 권에 기댑니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의의 약속은 셋입니다. 첫째, 출처가 무한 번 미분가능한 곡선만 다루는 것과 달리, 정리마다 필요한 만큼만 미분가능성을 요구하고 "$k$번 연속미분가능한" 곡선으로 진술합니다. 둘째, 곡선은 점의 집합이 아니라 구간에서 $\mathbb{R}^n$으로 가는 함수이고, 한 바퀴 도는 곡선은 $\mathbb{R}$ 전체에서 정의된 주기 곡선으로 다룹니다. 셋째, 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택을 쓰지 않습니다.

"수학의 언어", 정수론 입문, 해석학 입문, 위상수학 입문, 리만 적분, 거리공간과 완비성, 선형대수, 선형대수 3, 급수와 멱급수, 복소수, 푸리에 급수, 다변수 해석학, 다변수 해석학 2, 벡터 미적분, 상미분방정식 입문을 배웠다고 가정합니다. 위상수학 2, 선형대수 2·4, 추상대수, 군의 작용과 실로우 정리, 다항식환과 체, 복소해석 강의는 이 강의가 빌리는 항목을 거쳐 씁니다.
