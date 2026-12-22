---
title: 타원곡선 입문
title_en: Introduction to Elliptic Curves
summary: 방정식 y² = x³ + ax + b 의 해에 무한원점을 더한 집합이 어떻게 군이 되는지에서 시작해, 배점 공식, 유한체 위의 점의 개수와 하세 정리, 타원곡선을 쓰는 암호와 소인수분해, 유리수 위의 꼬임점, 합동수, 유리수점의 군이 유한생성이라는 모델 정리의 한 경우를 다루는 강의입니다.
level: undergrad
order: 34
track: 대수
requires: [language-of-math, number-theory-intro, number-theory-2, number-theory-3, linear-algebra, analysis-intro, abstract-algebra, group-actions-and-sylow, group-theory-2, polynomials-fields-and-galois, ring-theory-2, modules-over-euclidean-domains, groebner-bases, lebesgue-integration, representation-theory-of-finite-groups, combinatorics-and-graphs, analytic-number-theory-intro, linear-algebra-4]
status: in-progress
planned_units:
  - 점의 덧셈과 군 구조
  - 배점과 위수가 작은 점
  - 유한체 위의 점의 개수와 하세 정리
  - 스칼라배, 암호, 소인수분해
  - 유리수 위의 꼬임점
  - 합동수
  - 유리 2-꼬임이 모두 있는 곡선의 모델 정리
---

방정식 $y^2 = x^3 + ax + b$의 해 $(x, y)$를 하나 또는 둘 알면, 그 점들을 지나거나 그 점에서 접하는 직선이 곡선과 다시 만나는 점에서 또 다른 해를 얻을 때가 많습니다. 이 작도를 조금 고치면 해의 집합에 덧셈이 생기고, 놀랍게도 그 덧셈은 군의 법칙을 모두 만족합니다. 타원곡선은 이렇게 방정식의 해를 군으로 다룰 수 있게 해 주는 곡선이고, 유한체 위에서는 암호와 소인수분해에, 유리수 위에서는 합동수처럼 오래된 문제에 쓰입니다.

강의는 표수가 $2$도 $3$도 아닌 체 위의 방정식 $y^2 = x^3 + ax + b$와 그 점의 집합에서 시작합니다. 점의 덧셈을 정의해 결합법칙까지 식으로 증명하고, 배점의 공식과 위수가 $2$, $3$인 점을 구합니다. 유한체 위에서는 점의 개수를 세고 그 개수가 $q + 1$에서 $2\sqrt{q}$보다 멀리 떨어지지 않는다는 하세 정리를 증명합니다. 그다음 스칼라배를 빠르게 계산하는 법과 그것을 쓰는 암호, 렌스트라의 소인수분해를 봅니다. 유리수 위에서는 위수가 유한한 점의 좌표가 정수라는 나겔–루츠 정리, 합동수와 타원곡선의 관계를 다루고, $x^3 + ax + b$의 세 근이 모두 유리수인 곡선에서 유리수점의 군이 유한생성임을 증명합니다.

수학의 언어와 정수론 입문, 추상대수의 군과 체, 다항식환과 체의 다항식과 유한체 위에 서 있습니다. 유한체에서 제곱인 원소를 세는 데는 정수론 2 의 이차잉여를 본보기로 삼고, 유리수의 분모를 다루는 데는 환론 2 의 "$n$에서 $p$의 지수"를, 유한생성 아벨군에는 군론 2 와 가군 강의를 씁니다.

내용은 William Stein 의 *Elementary Number Theory: Primes, Congruences, and Secrets*(출처 항목 `stein-elementary-number-theory`) 6장을 뼈대로 하고, 덧셈의 결합법칙은 Sander Zwegers 의 짧은 논문(출처 항목 `zwegers-group-law`)을 따릅니다. Stein 의 책은 여러 정리를 증명 없이 소개하므로, 증명의 근거는 항목마다 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 사영평면은 두지 않으며, 무한원점은 좌표를 갖는 점과 다르다는 것만 정한 대상 하나입니다.
