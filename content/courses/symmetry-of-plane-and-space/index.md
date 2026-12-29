---
title: 평면과 공간의 대칭
title_en: Symmetry of the Plane and Space
summary: 거리를 바꾸지 않는 변환으로 도형의 대칭을 정의하고, 있을 수 있는 대칭을 모두 찾는다. 평면과 공간의 유한한 대칭의 군을 분류하고, 그 결과로 정다면체가 다섯뿐임을 증명한다. 이어서 같은 무늬가 되풀이되는 띠무늬가 일곱 가지, 벽지 무늬가 열일곱 가지임을 그림에 기대지 않고 증명한다.
level: undergrad
order: 66
track: 대수
requires: [language-of-math, linear-algebra, linear-algebra-2, linear-algebra-3, complex-numbers, abstract-algebra, group-actions-and-sylow, group-theory-2, group-theory-3, representation-theory-of-finite-groups, differential-geometry-of-curves, differential-geometry-of-surfaces, matrix-groups-and-lie-algebras, convexity-and-linear-programming, number-fields, analysis-intro, riemann-integral, topology-intro, multivariable-analysis, combinatorics-and-graphs, modules-over-euclidean-domains, number-theory-3, polynomials-fields-and-galois, free-groups-and-covering-spaces, euclidean-geometry]
status: in-progress
planned_units: []
---

정사각형은 90도 돌려도 그대로이고, 대각선을 따라 접어도 포개집니다. 눈 결정은 60도를 돌려도 같은 모양입니다. 타일을 깐 바닥이나 벽지는 한 칸씩 밀어도 같은 무늬입니다. 이런 말을 하나로 묶는 물음이 있습니다. 도형을 자기 자신에게 포개는 방법은 무엇무엇이고, 그 방법들의 모임은 어떤 모양일 수 있는가 하는 것입니다.

포개는 방법은 거리를 바꾸지 않는 변환, 곧 강체 운동입니다. 두 방법을 이어서 하면 다시 포개는 방법이고, 거꾸로 되돌리는 것도 그렇습니다. 그래서 한 도형의 대칭 전체는 군이 됩니다. 이 강의는 도형을 하나씩 살피는 대신 군을 먼저 분류합니다. 있을 수 있는 군의 목록이 정해지면, 어떤 도형을 가져와도 그 대칭은 목록에 있는 것 가운데 하나입니다.

이 방법의 힘은 두 곳에서 드러납니다. 하나는 정다면체입니다. 공간의 유한한 회전군이 몇 가지뿐이라는 사실에서 정다면체가 다섯뿐이라는 고대의 정리가 나옵니다. 다른 하나는 벽지 무늬입니다. 두 방향으로 끝없이 되풀이되는 무늬는 무수히 많지만, 그 대칭의 군은 정확히 열일곱 가지입니다. 이 사실은 흔히 그림을 늘어놓고 설명하지만, 여기서는 행렬과 벡터의 계산으로 빠진 것이 없고 겹치는 것도 없음을 증명합니다.

첫 단원은 강체 운동을 직교행렬과 벡터의 짝으로 적고 그 종류를 나눕니다. 다음 세 단원은 유한한 대칭을 다룹니다. 평면에서는 회전만 있는 것과 반사가 섞인 것의 두 계열뿐이고, 공간에서는 거기에 정다면체의 회전군 셋이 더해집니다. 뒤의 네 단원은 평행이동이 들어 있는 대칭을 다룹니다. 평행이동의 벡터들이 만드는 격자와 직교행렬 부분이 만드는 점군을 떼어 놓고 보는 것이 핵심이고, 띠무늬와 벽지 무늬의 분류는 이 둘을 다시 맞추는 방법을 세는 일이 됩니다.

선형대수 3 강의의 내적과 직교행렬, 추상대수 강의의 군과 준동형, 군의 작용과 실로우 정리 강의의 궤도, 군론 2 강의의 이면체군을 알고 있으면 됩니다. 강체 운동의 정의는 곡선의 미분기하 강의에서, 공간의 회전은 행렬군과 리 대수 입문 강의에서, 평면의 등거리사상의 분류는 유클리드 평면기하 강의에서 빌립니다. 볼록 껍질과 극점은 볼록집합과 선형계획법 강의의 것입니다. 격자와 이산 부분군의 정의, 그 기저가 있다는 것은 대수적 정수론 2 강의의 격자 단원에서 빌립니다. 군론 3 강의의 반직곱, 유한군의 표현론 강의의 유한군 위의 합, 곡면의 미분기하 강의의 아크코사인, 자유군과 피복 공간 강의의 무한 이면체군도 한두 번 씁니다. 이 강의들을 모두 읽지 않았어도, 링크를 따라가 진술을 확인하면 읽을 수 있습니다.

내용은 Thomas W. Judson 의 *Abstract Algebra: Theory and Applications*(출처 항목 `judson-abstract-algebra`), Teo Banica 의 *Invitation to finite groups*(출처 항목 `banica-invitation-to-finite-groups`), Bruno Martelli 의 *An Introduction to Geometric Topology*(출처 항목 `martelli-geometric-topology`)를 바탕으로 합니다. 여기에 더해, 볼록다면체의 면은 Bruno Martelli 의 *An introduction to Coxeter polyhedra*(출처 항목 `martelli-coxeter-polyhedra`), 유한한 정수행렬의 군과 벽지군의 정의는 Akira Ishii, Álvaro Nolla de Celis, Kazushi Ueda 의 *Dimer models and group actions*(출처 항목 `ishii-nolla-ueda-dimer-models`), 띠무늬군의 이름과 표는 Benedikt Kolbe, Vanessa Robins 의 *Tiling the Euclidean and Hyperbolic planes with ribbons*(출처 항목 `kolbe-robins-ribbons`)를 참고했고, 그 밖에 한두 항목에서만 쓴 문헌은 그 항목의 출처 메모에 적습니다. 정의나 증명이 출처와 다른 곳과, 출처의 진술에 여기서 증명을 붙인 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 공간을 채우는 무늬의 군인 공간군 230종의 분류와, 모든 차원의 결정학적 군에 관한 비베르바흐의 첫째 정리는 다루지 않습니다.
