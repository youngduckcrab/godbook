---
title: 미분위상 입문
title_en: Introduction to Differential Topology
summary: 유클리드 공간 안의 매끄러운 다양체를 정의하고, 정칙값과 사드 정리를 도구로 1차원 다양체를 분류하고 사상의 차수, 벡터장의 지표, 모스 함수를 다룬다.
level: undergrad
order: 88
track: 해석
requires: [language-of-math, analysis-intro, linear-algebra, linear-algebra-2, linear-algebra-3, topology-intro, topology-2, metric-spaces-and-completeness, riemann-integral, series-and-power-series, improper-integrals, complex-numbers, multivariable-analysis, multivariable-analysis-2, vector-calculus, differential-forms-and-stokes, ordinary-differential-equations, combinatorics-and-graphs, lebesgue-integration, homotopy-and-fundamental-group, differential-geometry-of-curves, differential-geometry-of-surfaces, simplicial-homology-2, matrix-groups-and-lie-algebras]
status: in-progress
planned_units:
  - 1차원 다양체의 분류
  - 법 2 차수와 보르수크–울람 정리
  - 초곡면, 방향과 브라우어 차수
  - 벡터장의 지표와 푸앵카레–호프 정리
  - 모스 함수
---

곡선과 곡면에서는 미분으로 모양을 재었습니다. 미분위상은 미분을 쓰되 길이나 굽은 정도는 묻지 않고, 매끄럽게 구부려도 변하지 않는 것만 묻습니다. 원을 원으로 매끄럽게 옮길 때 역상의 점의 개수에서 변하지 않는 것이 무엇인지, 구면에 $0$이 되지 않는 접벡터장이 있는지 같은 물음이 그런 것입니다.

이 강의의 다양체는 모두 $\mathbb{R}^N$ 안의 부분집합입니다. 추상적인 다양체의 정의를 쓰지 않으므로 필요한 준비는 다변수 해석학의 역함수 정리와 위상수학의 콤팩트, 연결뿐이고, 모든 증명이 좌표로 계산할 수 있는 것에서 출발합니다. 그 위에서 쓰는 방법은 한 가지입니다. 매끄러운 사상의 정칙값을 하나 고르고, 그 역상이 다시 다양체라는 것을 이용해 역상의 점을 셉니다. 정칙값을 고를 수 있다는 것을 말해 주는 것이 사드 정리이고, 센 수가 무엇에 달려 있지 않은지를 말해 주는 것이 경계가 있는 $1$차원 다양체의 끝점이 짝수 개라는 사실입니다.

이 사이트의 다른 강의에서 구면과 공에 대한 정리 가운데 몇 가지를 호몰로지나 적분으로 증명했습니다. 이 강의에서 같은 정리를 다시 만나면 다른 증명이라고 밝힙니다.

증명 없이 받아들이는 사실을 새로 두지 않습니다. 선택 공리와 그 약한 꼴(가산 선택, 의존 선택)도 쓰지 않습니다. 고를 것이 있으면 콤팩트로 유한 개만 남기거나, 가장 작은 번호를 쓰거나, 식으로 정합니다. $\mathbb{R}^N$에 들어 있지 않은 추상적인 다양체, 벡터 다발, 횡단성의 일반론, 보르디즘은 다루지 않습니다.

주된 출처는 베네데티(Riccardo Benedetti)의 강의록 *Lectures on Differential Topology*와 올콕(Daniel Allcock)과 시브쿠마르(Abhishek Shivkumar)의 강의록이고, 단원에 따라 다른 문헌을 더 씁니다. 항목마다 출처의 자리와 출처와 다르게 한 점을 적었습니다.
