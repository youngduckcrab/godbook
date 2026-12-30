---
title: 군 코호몰로지 입문
title_en: "Introduction to Group Cohomology"
summary: 군이 덧셈을 지키며 작용하는 아벨군에서 코호몰로지 군을 식으로 정의하고 계산한다. 낮은 차수의 코호몰로지로 교차 준동형과 군의 확대를 가려내고, 긴 완전열과 차원 이동, 유한 순환군의 계산, 제한과 여제한과 팽창을 거쳐 유한군과 체의 확대에 쓴다.
level: undergrad
order: 87
track: 대수
requires: [number-theory-2, complex-linear-algebra, matrix-groups-and-lie-algebras, field-theory-2, group-theory-3, modules-2, simplicial-homology, polynomials-fields-and-galois, noncommutative-algebra-intro, modules-over-euclidean-domains, representation-theory-of-finite-groups, group-actions-and-sylow, abstract-algebra, group-theory-2, complex-numbers, combinatorics-and-graphs, language-of-math, number-theory-intro, set-theory-size-order-choice, free-groups-and-covering-spaces, quadratic-number-fields, dirichlet-theorem, ring-theory-2]
status: in-progress
planned_units:
  - "유한군에 쓰기"
---

정규부분군 $A$와 몫군 $Q$를 알면 큰 군을 알 수 있을까요? $A$가 아벨군이고 $Q$가 $A$에 어떻게 작용하는지 알면, 이 물음의 답은 두 원소를 넣으면 $A$의 원소가 나오는 함수 $Q \times Q \to A$로 적힙니다. 그런 함수가 만족해야 하는 등식이 있고, 같은 군을 주는 함수끼리의 차이도 등식으로 적힙니다. 두 등식은 모든 $n$에 통하는 한 줄의 식에 각각 $n = 2$와 $n = 1$을 넣은 것입니다. 그 식이 정하는 아벨군 $H^n(G, A)$가 이 강의의 주제입니다.

이 강의는 $H^n(G, A)$를 $G$의 원소 $n$개를 넣는 함수로 바로 정의합니다. 군환 $\mathbb{Z}[G]$ 위의 사영 분해나 단사 분해를 쓰지 않으므로, 코호몰로지류는 언제나 함수로 적을 수 있고 계산은 원소를 넣어 확인할 수 있습니다. 대신 어떤 분해를 써도 답이 같다는 일반론은 다루지 않습니다.

군은 곱 표기로 쓰고 항등원을 $e$로, 군이 작용하는 아벨군은 덧셈 표기로 씁니다. 작용은 왼쪽 작용입니다. 체의 $0$이 아닌 원소의 군이나 큰 군 안의 정규부분군처럼 곱 표기가 자연스러운 곳에서는 곱 표기로 바꾸어 쓰고 그때마다 밝힙니다. 코사슬 복합체는 앞에서 정의한 사슬 복합체에 번호를 거꾸로 붙인 것으로 보므로, 사슬 사상과 호몰로지에 관한 정리를 그대로 인용합니다.

내용은 Lean 수학 라이브러리의 군 코호몰로지 파일들(출처 항목 `mathlib4-group-cohomology`), Uzu Lim 의 *Cohomology of p-adic fields and Local class field theory*(출처 항목 `lim-cohomology-of-p-adic-fields`), Sumana Hatui 와 Pooja Singla 의 *An Introduction to Projective Representations of Groups*(출처 항목 `hatui-singla-projective-representations`), 그리고 유체론의 공개된 형식 증명(출처 항목 `class-field-theory-lean`)을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 그래서 전사인 준동형의 원상을 무한히 많이 골라야 하는 자리에서는 군이나 가군이 유한하다고 가정하거나, 원상을 고르는 함수가 주어졌다고 가정합니다. 군 호몰로지와 −1차보다 낮은 차수의 테이트 코호몰로지, 컵곱, 스펙트럼 열, 무한 갈루아 확대의 코호몰로지는 다루지 않습니다.
