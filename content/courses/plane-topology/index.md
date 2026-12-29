---
title: 조르당 곡선 정리와 평면의 위상
title_en: The Jordan Curve Theorem and the Topology of the Plane
summary: 평면의 콤팩트 집합 위에서 연속 로그가 있는지로 그 집합이 평면을 나누는지를 판정하고, 그것으로 조르당 곡선 정리를 증명하는 강의입니다. 단순 닫힌 곡선의 안쪽과 바깥쪽, 감는 수와 방향, 단일연결, 리만 사상의 경계까지의 연장을 다루고, 그린 정리와 유수 정리, 평면에 그린 그래프와 회전계, 푸앵카레–벤딕손 정리에 씁니다.
level: undergrad
order: 65
track: 해석
requires: [hilbert-spaces-intro, graph-theory-2, linear-algebra-4, ordinary-differential-equations, dynamical-systems-intro, improper-integrals, differential-geometry-of-surfaces, differential-forms-and-stokes, fourier-transform-and-zeta, complex-analysis-2, complex-analysis-3, number-theory-3, linear-algebra-3, multivariable-analysis-2, vector-calculus, language-of-math, linear-algebra, combinatorics-and-graphs, group-actions-and-sylow, analysis-intro, riemann-integral, differential-geometry-of-curves, topology-intro, topology-2, metric-spaces-and-completeness, multivariable-analysis, complex-numbers, complex-analysis, homotopy-and-fundamental-group, free-groups-and-covering-spaces, game-theory-intro]
status: in-progress
planned_units:
  - 그림과 회전계
  - 푸앵카레–벤딕손 정리
---

평면에 고무줄을 놓아 자기 자신과 만나지 않는 고리를 만들면 평면은 안과 밖으로 나뉩니다. 이것이 조르당 곡선 정리입니다. 원이나 다각형에서는 안과 밖을 식으로 바로 적을 수 있습니다. 그러나 연속이라는 것 말고는 아무 조건도 없는 고리에서는 접선도 없고 길이를 잴 수 없을 수도 있어, 안쪽이 있다는 것부터 증명해야 합니다. 앞의 강의들은 이 정리에 기대는 말을 피해 원, 별 모양 집합, 단순 영역, 회전계로 이야기를 좁혀 왔습니다. 이 강의는 그 정리를 증명하고, 좁혀 두었던 곳으로 돌아갑니다.

증명의 도구는 하나입니다. 콤팩트 집합 $K$ 밖의 점 $a$를 잡고, $K$의 점 $z$에 $z - a$를 대응시키는 함수의 로그를 $K$ 위에서 연속으로 정할 수 있는지를 묻습니다. $a$가 $K$에 갇혀 있으면 정할 수 없고, 갇혀 있지 않으면 정할 수 있습니다. 그래서 평면이 어떻게 나뉘는지가 $K$ 위의 함수에 관한 물음으로 바뀝니다.

증명 없이 새로 받아들이는 사실은 없고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 평면은 복소평면 $\mathbb{C}$로 다루고, $\mathbb{R}^2$의 집합은 [[plane-and-complex-plane|ℝ² 를 ℂ 로 옮기는 사상]]으로 옮겨 읽습니다. 연속 경로는 위상수학 2 의 것이고, 감는 수는 강의 "호모토피와 기본군"의 것입니다. 안팎과 좌우는 그림으로 말하지 않고 성분, 감는 수, 복소수의 식으로 말합니다.

내용은 공개된 형식 증명인 Isabelle/HOL 의 해석학 라이브러리(출처 항목 `isabelle-hol-plane-topology`)의 진술과 Ronald Brown 의 논문(출처 항목 `brown-jordan-curve-theorem`), Jiří Lebl 의 *Guide to Cultivating Complex Analysis*(출처 항목 `lebl-guide-complex-analysis`), 그 밖의 공개된 글을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.
