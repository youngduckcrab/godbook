---
title: 매끄러운 다양체
title_en: Smooth Manifolds
summary: 차트로 정의한 매끄러운 다양체 위에서 접다발, 벡터장과 흐름, 프로베니우스 정리와 리 군, 미분형식과 적분, 드람 코호몰로지를 다루고, 푸앵카레 쌍대와 사상의 차수, 오일러 표수, 모저의 정리로 마친다.
level: grad
order: 108
track: 해석
requires: [mathematical-logic-intro, set-theory-size-order-choice, abstract-algebra, group-theory-2, modules-over-euclidean-domains, modules-2, complex-linear-algebra, ordinary-differential-equations, number-fields, complex-numbers, number-theory-3, lie-algebras-and-root-systems, algebraic-varieties-intro, analysis-intro, differential-forms-and-stokes, differential-topology-intro, discrete-probability, free-groups-and-covering-spaces, group-actions-and-sylow, homotopy-and-fundamental-group, language-of-math, lebesgue-integration, linear-algebra, linear-algebra-2, linear-algebra-3, matrix-groups-and-lie-algebras, multivariable-analysis, multivariable-analysis-2, number-theory-intro, representation-theory-2, riemann-integral, riemannian-geometry-intro, simplicial-homology-2, topology-2, topology-intro, simplicial-homology, convexity-and-linear-programming, metric-spaces-and-completeness, polynomials-fields-and-galois, vector-calculus, differential-geometry-of-surfaces, geometry-of-numbers-intro, mathematical-statistics-intro]
status: complete
---

미분위상 입문의 다양체는 모두 $\mathbb{R}^N$ 안의 부분집합이었습니다. 접벡터는 $\mathbb{R}^N$의 벡터였고, 매끄러운 사상은 둘레의 공간으로 늘려서 확인했습니다. 이 강의의 다양체는 둘레의 공간 없이 차트만으로 정의합니다. 부분공간 전체의 집합이나 군의 작용으로 나눈 공간처럼 처음부터 $\mathbb{R}^N$ 안에 있지 않은 것을 바로 다룰 수 있고, 접벡터와 미분형식도 좌표에 따르지 않는 말로 정의합니다.

두 정의가 따로 노는 것은 아닙니다. $\mathbb{R}^N$ 안의 다양체는 이 강의의 뜻으로도 다양체이고, 거꾸로 이 강의의 다양체는 모두 어떤 $\mathbb{R}^N$ 안에 매장됩니다. 그래서 미분위상 입문과 리만 기하 입문에서 증명한 것은 다시 증명하지 않고 옮겨 씁니다. 여기서 새로 증명하는 것은 벡터장이 만드는 부분공간이 언제 부분다양체로 이어지는지를 말하는 프로베니우스 정리, 리 군과 그 리 대수의 관계, 다양체 위의 적분과 스토크스 정리, 그리고 닫힌 형식과 완전 형식의 차이를 재는 드람 코호몰로지입니다. 마지막 단원에서는 콤팩트 받침 코호몰로지와 푸앵카레 쌍대, 적분으로 정한 사상의 차수, 모스 부등식과 오일러 표수, 그리고 콤팩트한 연결 다양체에서 방향과 전체 부피가 같은 두 부피형식을 서로 옮기는 모저의 정리를 증명합니다.

증명 없이 받아들이는 사실을 새로 두지 않습니다. 선택 공리와 그 약한 꼴(가산 선택, 의존 선택)도 쓰지 않습니다. 이 때문에 다양체의 정의에 번호를 붙인 차트로 덮인다는 조건을 넣었습니다. 가산인 기저를 갖는다는 흔한 조건은 여기서 정리로 나옵니다. 고를 것이 있으면 가장 작은 번호를 쓰거나, 유리수 좌표를 차례로 훑거나, 식으로 정합니다.

다루지 않는 것도 적어 둡니다. 드람 코호몰로지와 특이 코호몰로지를 견주는 드람 정리, 매장의 차원을 $2m$까지 낮추는 휘트니 정리, 일반적인 벡터 다발과 접속, 모든 유한차원 리 대수가 리 군에서 나온다는 정리와 아도의 정리, 리 군의 보편 피복군, 유한한 볼록 덮개가 없는 다양체의 쌍대, 호지 이론, 밀도와 방향 없는 적분, 횡단성과 엽층의 일반론, 콤팩트 리 군의 불변 형식과 드람 코호몰로지의 비교는 나오지 않습니다.

주된 출처는 세리(Marcello Seri)의 강의록 *Analysis on Manifolds*와 추아(Dexter Chua)가 정리한 케임브리지의 미분기하 강의 노트, 베네데티(Riccardo Benedetti)의 *Lectures on Differential Topology*이고, 단원에 따라 다른 문헌을 더 씁니다. 항목마다 출처의 자리와 출처와 다르게 한 점을 적었습니다.
