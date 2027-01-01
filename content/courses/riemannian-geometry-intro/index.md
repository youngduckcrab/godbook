---
title: 리만 기하 입문
title_en: Introduction to Riemannian Geometry
summary: 다양체의 점마다 내적을 주어 길이와 각과 거리를 재는 기하를 다룬다. 계량에서 거리와 미분하는 법을 세우고, 측지선과 지수 사상, 완비성, 곡률을 차례로 정의해 기본 정리를 증명한다. 측지선이 벌어지는 속도와 가장 짧은 곡선을 살펴, 곡률의 부호가 다양체 전체의 모양을 얼마나 정하는지에 이른다.
level: undergrad
order: 101
track: 해석
requires: [language-of-math, analysis-intro, series-and-power-series, complex-numbers, topology-intro, metric-spaces-and-completeness, topology-2, linear-algebra, linear-algebra-2, linear-algebra-3, riemann-integral, multivariable-analysis, multivariable-analysis-2, vector-calculus, differential-geometry-of-curves, differential-geometry-of-surfaces, calculus-of-variations-intro, homotopy-and-fundamental-group, free-groups-and-covering-spaces, matrix-groups-and-lie-algebras, differential-topology-intro, hyperbolic-geometry-intro, simplicial-homology-2, ordinary-differential-equations, dynamical-systems-intro, control-theory-intro]
status: in-progress
planned_units: []
---

지구 표면의 두 도시 사이를 가장 짧게 가는 길은 어떻게 찾을까요? 지구를 뚫고 갈 수는 없으므로 공간의 곧은 선분은 답이 아닙니다. 곡면을 떠나지 않고 길이를 재려면 곡면의 점마다 속도의 크기를 재는 자가 있어야 합니다. 리만 기하는 이 자를 먼저 주고 시작합니다. 곡면이 공간 안에서 어떻게 휘어 있는지는 몰라도, 자만 있으면 거리와 가장 짧은 길과 곡률을 말할 수 있습니다. 곡면의 미분기하에서 본 빼어난 정리가 이런 기하가 가능하다는 첫 신호였습니다.

첫 단원은 다양체의 접공간마다 내적을 주는 리만 계량을 정의하고, 곡선의 길이와 두 점 사이의 거리를 얻습니다. 둘째 단원은 벡터장을 벡터장 방향으로 미분하는 접속을 정하고, 계량과 어울리는 접속이 하나뿐임을 봅니다. 셋째 단원은 곧은 선의 구실을 하는 측지선과 그것으로 만든 좌표인 지수 사상을 다루고, 넷째 단원은 측지선을 끝없이 늘일 수 있다는 것과 거리공간으로서의 완비가 같다는 정리를 증명합니다. 다섯째 단원의 주제는 곡률이고, 여섯째 단원은 부분다양체의 곡률과 곡률이 상수인 모형을 계산합니다. 일곱째 단원은 이웃한 측지선이 벌어지는 모양과 길이의 변분을 조사합니다. 마지막 단원은 이것을 모아 곡률의 부호가 다양체 전체의 모양을 제한한다는 정리들을 증명하고, 곡률이 상수인 완비 연결 다양체를 구면과 유클리드 공간과 쌍곡공간이 덮는다는 것을 보입니다.

다양체는 모두 $\mathbb{R}^N$의 부분집합입니다. 그러나 계량은 $\mathbb{R}^N$의 내적을 제한한 것일 필요가 없고 아무 매끄러운 계량이어도 됩니다. 다양체가 $\mathbb{R}^N$ 안에 있다는 것은 접공간과 매끄러운 사상을 구체적인 벡터와 함수로 적는 데에 씁니다. 차원은 늘 $1$ 이상이고, 합은 아인슈타인 규약 없이 $\sum$으로 적습니다.

부호의 약속은 책마다 다릅니다. 이 강의의 곡률은 $R(X, Y)Z = \nabla_X\nabla_YZ - \nabla_Y\nabla_XZ - \nabla_{[X, Y]}Z$입니다. 중심으로 삼은 두 출처(Chua 와 Bishop 의 노트)의 것과 부호가 반대이므로, 다른 글과 견줄 때에는 먼저 이 식을 살피기 바랍니다. 단면곡률은 어느 약속에서나 구면에서 양수입니다. 곡선의 에너지는 속력의 제곱을 적분한 값의 반으로 정합니다.

미분위상 입문의 다양체와 접공간, 사상의 미분을 배웠다고 가정합니다. 거리공간과 콤팩트 집합, 양의 정부호 행렬, 조각마다 연속미분가능한 곡선도 씁니다. 곡면의 미분기하와 쌍곡기하를 알면 예를 견주어 보기 좋습니다. 내용은 Chua 가 정리한 리만 기하 강의 노트(출처 항목 `chua-riemannian-geometry`)와 미분기하 노트(`chua-differential-geometry`), Bishop 의 강의 노트(`bishop-riemannian-geometry`), Martelli 의 책 *An Introduction to Geometric Topology*(`martelli-geometric-topology`)를 중심으로 합니다. 진술이나 증명이 출처와 다른 곳은 각 항목의 출처 메모에 적습니다.

증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택을 포함해)를 쓰지 않습니다. 다루지 않는 것은 텐서와 벡터 다발의 일반론, 부피와 적분, 라플라스–벨트라미 연산자와 호지 이론, 비교 정리, 절단점, 클링겐베르크의 정리, 등거리사상의 군이 리 군이라는 정리, 나시와 마이어스–스틴로드의 정리, 모스의 지수 정리, 홀로노미입니다.
