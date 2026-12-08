---
title: 호모토피와 기본군
title_en: Homotopy and the Fundamental Group
summary: 연속함수와 연속 경로를 연속으로 바꾸어 가는 호모토피에서 시작해, 경로류의 곱으로 기본군을 정의하고, 수축과 호모토피 동치, 피복 사상과 들어올리기, 원의 기본군과 감는 수, 2차원 브라우어 고정점 정리와 대수학의 기본정리의 위상적 증명 같은 응용, 곱공간과 원환면의 기본군과 원에서 원으로 가는 사상을 다루는 강의입니다.
level: undergrad
order: 18
track: 해석
requires: [language-of-math, number-theory-intro, linear-algebra, analysis-intro, abstract-algebra, topology-intro, metric-spaces-and-completeness, complex-numbers, complex-analysis, topology-2, group-theory-2]
status: in-progress
planned_units:
  - 원의 기본군과 감는 수
  - 응용
  - 곱과 원환면, 원에서 원으로의 사상
---

위상수학 입문과 위상수학 2 는 연결, 경로연결, 콤팩트처럼 공간을 구별하는 성질을 다뤘습니다. 그러나 원과 원판은 둘 다 연결이고 경로연결이며 콤팩트여서, 이 세 성질만 보아서는 둘을 가를 수 없습니다. 이 강의는 "공간 안의 닫힌 연속 경로를 한 점으로 오므릴 수 있는가"를 묻는 도구를 만듭니다. 연속함수를 시간에 따라 연속으로 바꾸어 가는 호모토피, 두 끝을 붙잡아 둔 채 연속 경로를 바꾸는 경로 호모토피를 정의하고, 경로 호모토픽인 연속 경로를 모은 경로류의 곱으로 한 점을 밑점으로 하는 군, 곧 기본군을 만듭니다. 원의 기본군이 정수의 덧셈군과 동형이라는 것을 피복 사상과 들어올리기로 증명하고, 그것을 원판에서 원으로의 수축사상이 없다는 것, 원판에서 자기 자신으로 가는 연속함수의 고정점, 복소 다항식의 근의 존재 같은 응용에 씁니다.

내용은 Søren Fuglede Jørgensen 의 강의 노트 *Basic topology*(출처 항목 `fuglede-basic-topology`)의 호모토피 단원과 Jesper M. Møller 의 강의록 *The fundamental group and covering spaces*(출처 항목 `moller-fundamental-group-covering-spaces`)를 바탕으로 하고, 복소평면 안의 예와 감는 수에는 Matthias Beck, Gerald Marchesi, Dennis Pixton, Lucas Sabalka 의 *A First Course in Complex Analysis*(출처 항목 `beck-first-course-complex-analysis`)와 Jiří Lebl 의 *Guide to Cultivating Complex Analysis*(출처 항목 `lebl-guide-complex-analysis`)도 씁니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

강의 전체에 걸쳐 따로 정한 것이 있습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택, 의존 선택을 쓰지 않습니다. 이 강의의 경로는 위상수학 2 의 [[continuous-path|연속 경로]], 곧 닫힌구간 $[0, 1]$에서 위상공간으로 가는 연속함수이고, 강의 "복소해석"의 C¹ 경로와 구별해 늘 "연속 경로"라 부릅니다. 이 사이트에서 $\simeq$는 위상동형이므로, 두 연속함수가 호모토픽이라는 것과 두 연속 경로가 경로 호모토픽이라는 것에는 기호를 두지 않고 말로 씁니다. 경로 호모토픽인 연속 경로 전체인 경로류는 $[\gamma]$로 씁니다. 평면은 위상수학 입문처럼 곱집합 $\mathbb{R} \times \mathbb{R}$이고 복소수 강의의 $\mathbb{C}$와 같은 집합이며, 실수를 복소수 자리에 쓸 때는 복소수 강의처럼 $\iota$로 옮겨 읽습니다. 원은 복소수 강의의 원 $\mathbb{T}$를 그대로 씁니다.

"수학의 언어", 해석학 입문, 위상수학 입문, 위상수학 2 를 배웠다고 가정합니다. 복소평면 안의 예와 원, 감는 수를 다루는 곳에서는 강의 "복소수"와 "복소해석"을, 기본군을 다루는 곳에서는 추상대수의 군과 군 준동형을 씁니다.
