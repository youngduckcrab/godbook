---
title: 단체 호몰로지 입문
title_en: Introduction to Simplicial Homology
summary: 정수를 꼭짓점으로 하는 유한 단체 복합체에서 시작해, 사슬과 경계 사상으로 단체 호몰로지를 정의하고, 0차·1차 호몰로지와 뿔, 스미스 표준형으로 하는 정수 계수 호몰로지의 계산, 사슬 사상과 단체 사상의 함자성, 완전열과 마이어–비토리스 완전열, 곡면 모양 복합체의 계산, 기하적 실현을 다루는 강의입니다.
level: undergrad
order: 23
track: 해석
requires: [language-of-math, number-theory-intro, analysis-intro, topology-intro, linear-algebra, linear-algebra-3, multivariable-analysis, riemann-integral, abstract-algebra, group-actions-and-sylow, polynomials-fields-and-galois, ring-theory-2, linear-algebra-4, complex-linear-algebra, modules-over-euclidean-domains, representation-theory-of-finite-groups, combinatorics-and-graphs, topology-2, homotopy-and-fundamental-group]
status: complete
planned_units: []
---

호모토피와 기본군 강의는 원과 원판을 기본군으로 구별했습니다. 이 강의는 공간을 꼭짓점과 변, 삼각형, 사면체 같은 조각을 붙여 만든 유한한 조합적 대상, 곧 단체 복합체로 나타내고, 그 조각들 사이의 경계 관계에서 가군을 만들어 "구멍"을 셉니다. 이것이 단체 호몰로지입니다. 계산이 유한한 행렬의 문제로 바뀌므로, 가군과 유클리드 정역 위의 구조 정리 강의의 스미스 표준형으로 정수 계수의 호몰로지를 끝까지 계산할 수 있습니다.

길은 다음과 같습니다. 먼저 단체 복합체와 부분 복합체, 꼭짓점 열의 방향 기호, 단체 사상을 정의합니다. 이어서 $p$-단체를 기저로 하는 자유 가군을 사슬로, 꼭짓점을 하나씩 빼는 교대합을 경계 사상 $\partial_p$로 두고, $\partial_{p-1} \circ \partial_p = 0$에서 순환을 경계로 나눈 몫으로 단체 호몰로지를 정의합니다. $0$차 호몰로지가 연결 성분을 세고 그래프의 $1$차 호몰로지가 독립인 사이클을 센다는 것, 뿔이 비순환이라는 것을 보인 뒤, 경계 행렬의 스미스 표준형으로 베티 수와 꼬임 계수를 읽고 오일러–푸앵카레 공식을 얻습니다. 사슬 복합체와 사슬 사상, 사슬 호모토피를 거쳐 단체 사상이 호몰로지 사이의 준동형을 준다는 것과 인접한 두 단체 사상이 같은 준동형을 준다는 것을 보이고, 짧은 완전열의 긴 완전열과 마이어–비토리스 완전열로 붙여 만든 복합체의 호몰로지를 계산합니다. 원환면·사영평면·클라인 병 모양의 복합체와 $1$차 호몰로지가 $\mathbb{Z}/k$인 복합체를 계산하고, 끝으로 복합체를 $\mathbb{R}^n$ 안의 도형으로 실현합니다.

내용은 Sanjay Mishra 의 *Simplicial Homology Groups*(출처 항목 `mishra-simplicial-homology`), Michael S. Postol 의 *Algebraic Topology for Data Scientists*(출처 항목 `postol-algebraic-topology-for-data-scientists`), Michael Joswig 의 *Computing Invariants of Simplicial Manifolds*(출처 항목 `joswig-computing-invariants`), Vanessa Robins 의 *Algebraic Topology*(출처 항목 `robins-algebraic-topology`)를 바탕으로 하고, 완전열에서 Stacks project 의 호몰로지 대수 장(출처 항목 `stacks-project-homology`)을 함께 봅니다. 출처가 증명을 생략하거나 스케치만 한 곳은 이 강의가 직접 증명하고, 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

강의 전체에 걸쳐 따로 정한 것이 있습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택을 쓰지 않습니다. 단체 복합체의 꼭짓점은 늘 정수이고, 단체 복합체는 $\mathbb{Z}$의 유한집합 위의 공집합이 아닌 부분집합들의 모임입니다. 빈 복합체도 단체 복합체로 치지만 연결된 복합체로는 치지 않습니다. 단체의 방향은 꼭짓점 열과 정수의 크기순 열을 비교한 치환의 부호로 정하므로, 꼭짓점 열의 동치류를 대상으로 두지 않습니다. 계수 $R$는 가군 강의의 뜻의 단위원을 갖는 가환환(따라서 $0 \ne 1$)이고, 주로 $\mathbb{Z}$와 체를 씁니다. $p$-단체 전체는 $K^{(p)}$, $q$-뼈대는 $K^{\le q}$, 꼭짓점 집합 $W$가 유도하는 부분 복합체는 $K[W]$로 씁니다. 경계 사상은 늘 아래첨자를 붙여 $\partial_p$로 쓰고, 오일러 지표와 복합체의 차원에는 기호를 두지 않습니다. 한 단체의 부분집합을 "면"이라 부르지 않고, 뿔에는 기호 $\ast$ 대신 $\operatorname{Cone}_w(K)$를 씁니다.

이 강의는 위상 불변성(같은 공간을 다르게 나눈 두 복합체의 호몰로지가 같다는 것), 무게중심 세분, 단체 근사 정리, 특이 호몰로지를 다루지 않습니다. 그래서 곡면 모양의 복합체에 원환면이나 사영평면의 이름을 붙여도, 그 실현이 위상수학 2 의 원환면과 위상동형이라는 것은 다루지 않습니다. 코호몰로지, 보편 계수 정리, 상대 호몰로지와 절제, 사상의 차수, $1$차 호몰로지가 기본군의 아벨화라는 것, 지속 호몰로지도 다루지 않습니다. 이 가운데 위상 불변성과 무게중심 세분, 단체 근사 정리, 그리고 구면 사이 사상의 차수(그 강의에서는 사상도라 부릅니다)는 다음 강의 "단체 호몰로지 2"가 다룹니다.

"수학의 언어"와 추상대수, 가군과 유클리드 정역 위의 구조 정리를 배웠다고 가정합니다. 그 밖에 정수론 입문의 정렬 원리, 해석학 입문의 크기순 나열과 재귀 정리, 리만 적분의 유한집합의 최댓값, 군의 작용과 실로우 정리의 치환의 부호, 조합론과 그래프 이론의 그래프와 연결 성분, 선형대수와 복소 선형대수의 가환환 위의 행렬, 다항식환과 체 강의의 이항계수, 유한군의 표현론의 아벨군 값의 유한 합을 씁니다.
