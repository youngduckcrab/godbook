---
title: 대수기하 입문
title_en: Introduction to Algebraic Varieties
summary: 다항식의 공통 영점으로 이루어진 도형을 환과 체의 말로 다루는 강의이다. 자리스키 위상과 기약 성분, 좌표환에서 시작해 다항사상과 유리사상, 사영 다양체와 정칙사상, 차원과 접공간을 거쳐, 사영 다양체의 상이 닫혀 있다는 것과 매끄러운 삼차곡면에 직선이 정확히 27개 있다는 것을 증명한다.
level: undergrad
order: 82
track: 대수
requires: [coding-theory, representation-theory-2, group-actions-and-sylow, riemann-integral, representation-theory-of-finite-groups, partitions-and-q-series, modules-2, complex-linear-algebra, modules-over-euclidean-domains, plane-algebraic-curves, block-designs-and-finite-geometry, quadratic-number-fields, language-of-math, number-theory-intro, set-theory-size-order-choice, topology-intro, abstract-algebra, polynomials-fields-and-galois, combinatorics-and-graphs, ring-theory-2, groebner-bases, model-theory-intro, commutative-algebra-intro, field-theory-2]
status: in-progress
planned_units:
  - 그라스만 다양체와 삼차곡면의 직선
---

원은 $X^2 + Y^2 = 1$의 해를 모은 것이고, 구면과 포물선도 그렇습니다. 식을 몇 개 적으면 도형이 하나 생깁니다. 대수기하는 이 도형을 그 위에서 다항식으로 적히는 함수를 통해 연구합니다. 그림을 그릴 수 없는 차원이나 거리가 없는 체에서도, 함수의 환은 계산할 수 있기 때문입니다. 도형이 한 조각인지, 두 도형이 같은 모양인지, 점마다 몇 방향으로 움직일 수 있는지를 모두 환에 대한 물음으로 바꾸어 답합니다.

이 강의는 두 정리를 목표로 합니다. 하나는 사영 다양체를 정칙사상으로 보낸 상이 언제나 닫혀 있다는 정리입니다. 평면의 쌍곡선 $XY = 1$을 한 축에 비추면 점 하나가 빠지는데, 무한원점을 더한 도형에서는 이렇게 점이 빠지는 일이 없습니다. 다른 하나는 대수적으로 닫힌 체 위의 매끄러운 삼차곡면에 직선이 정확히 $27$개 있다는 정리입니다. 어떤 삼차곡면이든 매끄럽기만 하면 수가 같습니다.

모두 여덟 단원입니다. 첫 단원은 다항식의 공통 영점에 위상을 주고 그것을 기약 성분으로 나누며, 좌표환을 정합니다. 둘째 단원은 두 대수적 집합 사이의 다항사상을 좌표환 사이의 준동형으로 바꾸어 읽습니다. 셋째 단원은 분모를 허락한 유리함수와, 일부 점에서만 정해져도 되는 유리사상을 다룹니다. 넷째 단원은 무한원점을 더한 사영공간에서 동차다항식의 영점을 보고, 다섯째 단원은 아핀과 사영을 한꺼번에 담는 준사영 다양체와 정칙사상을 정해 첫째 목표를 증명합니다. 여섯째 단원은 차원을, 일곱째 단원은 접공간과 매끄러운 점을 다룹니다. 마지막 단원은 직선 전체를 점으로 갖는 그라스만 다양체를 만들어 모든 삼차곡면에 직선이 있다는 것을 보이고, 직선을 품는 평면마다 이차식의 판별식을 계산해 둘째 목표에 이릅니다.

바탕은 대수적으로 닫힌 체 $k$이고, 복소수체는 그 한 예입니다. 표수가 $0$이 아니어도 됩니다. 아무 체에서나 성립하는 것은 아무 체에서 적고, 실수나 유한체에서 깨지는 것은 예로 보입니다. 책에 따라 "다양체"라는 말에 기약이라는 조건을 넣기도 합니다. 이 강의는 넣지 않고, 필요할 때마다 기약이라고 적습니다. 공집합은 기약으로 치지 않고, 공집합에는 좌표환을 정하지 않습니다. 이름이 같은 미분기하의 다양체와는 다른 대상입니다.

가환대수 입문의 영점정리, 극소 소 아이디얼, 분수환, 정수적 확대, 뇌터 정규화, 크룰 차원을 가장 많이 씁니다. 여러 변수의 다항식환과 대수적 집합은 그뢰브너 기저 강의에서, 닫힌집합과 부분공간 위상과 연속은 위상수학 입문에서 배웠다고 가정합니다. 평면곡선은 대수곡선 입문에서 식 하나로 다루었고, 여기서는 점의 집합으로 다시 만납니다.

내용은 Lev Borisov 의 *Adventures in algebraic geometry*(출처 항목 `borisov-adventures-algebraic-geometry`), Evan Chen 의 *An Infinitely Large Napkin* 의 대수기하 부분(출처 항목 `chen-napkin`), The Stacks project 의 위상과 가환대수 장(출처 항목 `stacks-project-topology`, `stacks-project-algebra`), Gessica Alecci, Michele Graffeo, Alexander Stokes 의 *Classical Algebraic Geometry and Discrete Integrable Systems*(출처 항목 `alecci-graffeo-stokes-classical-algebraic-geometry`)를 주로 보고 짰습니다. 마지막 단원에서는 그라스만 다양체에 Evgeny Smirnov 의 *Grassmannians, flag varieties, and Gelfand-Zetlin polytopes*(출처 항목 `smirnov-grassmannians-flag-varieties`)를, 삼차곡면에 János Kollár 의 강의록(출처 항목 `kollar-rational-and-nonrational-varieties`)과 Stephen McKean 의 논문(출처 항목 `mckean-rational-lines-cubic-surfaces`)을 함께 보았습니다. Borisov, Chen, Alecci 등의 글은 복소수체 위에서 이야기하고 증명을 다른 책으로 넘기는 곳이 있습니다. 진술의 범위나 증명이 출처와 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 다루지 않는 것은 다음과 같습니다. 층과 스킴, 조각을 이어 붙여 만드는 추상 다양체, 인자와 선다발, 미분형식과 종수, 특이점의 해소, 정칙 국소환이 정역이라는 것, 표수가 소수인 체 위의 일반적인 다양체에 매끄러운 점이 있다는 것, 사영 다양체의 차수와 힐베르트 다항식, 여섯 점의 부풀리기로 본 삼차곡면, 슈베르트 계산입니다.
