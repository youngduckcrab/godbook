---
title: 비가환환과 반단순 대수 입문
title_en: "Introduction to Noncommutative Rings and Semisimple Algebras"
summary: 곱셈이 가환이 아닌 환과 그 위의 왼쪽 가군을 정의하고, 반단순환이 나눗셈환 위의 행렬환의 직곱이라는 아르틴–웨더번 정리를 증명한다. 제이컵슨 근기와 군대수, 나눗셈환의 정리들을 거쳐 체 위의 중심 단순 대수와 브라우어 군, 사원수 대수를 다룬다.
level: undergrad
order: 83
track: 대수
requires: [quadratic-forms-and-hasse-minkowski, p-adic-numbers, number-theory-2, group-actions-and-sylow, field-theory-2, group-theory-2, complex-numbers, linear-algebra-3, ordinary-differential-equations, analytic-number-theory-intro, commutative-algebra-intro, set-theory-size-order-choice, representation-theory-of-finite-groups, language-of-math, number-theory-intro, abstract-algebra, polynomials-fields-and-galois, linear-algebra-4, complex-linear-algebra, ring-theory-2, modules-over-euclidean-domains, matrix-groups-and-lie-algebras, model-theory-intro, modules-2]
status: complete
planned_units: []
---

행렬의 환과 사원수의 환은 곱셈이 가환이 아닙니다. 이런 환은 얼마나 여러 가지일까요? 모든 비가환환을 늘어놓을 수는 없지만, 환을 자신 위의 가군으로 보았을 때 더 나눌 수 없는 조각들의 합이 된다면 답이 있습니다. 그런 환은 나눗셈환을 성분으로 하는 행렬환 몇 개의 직곱입니다. 이것이 아르틴–웨더번 정리이고, 이 강의는 이 정리를 증명한 다음 남는 두 물음을 다룹니다. 그렇게 나누어지지 않는 환에서는 무엇이 방해하는가, 그리고 나눗셈환에는 어떤 것이 있는가 하는 물음입니다.

여덟 단원으로 이루어집니다. 첫 단원은 왼쪽과 오른쪽을 구별하는 말과 왼쪽 가군, 자기준동형환을 준비합니다. 둘째와 셋째 단원에서 단순가군과 반단순가군을 다루고 아르틴–웨더번 정리를 증명합니다. 넷째 단원의 제이컵슨 근기는 반단순환이 되는 것을 방해하는 부분을 모은 아이디얼이고, 다섯째 단원은 유한군의 군대수와 나눗셈환에 관한 정리들입니다. 여섯째와 일곱째 단원은 중심이 바탕 체뿐인 단순 대수를 텐서곱으로 다루며 브라우어 군을 만듭니다. 마지막 단원은 사원수 대수를 그 노름 형식으로 분류하고, 실수체와 p진수체, 유리수체 위의 사원수 대수를 모두 구합니다.

환은 단위원 $1 \ne 0$을 갖고, 가군은 왼쪽 가군입니다. 함수는 왼쪽에 적고 합성 $\varphi \circ \psi$에서는 $\psi$를 먼저 적용하므로, 환 $R$을 왼쪽 가군으로 본 것의 자기준동형환은 $R$이 아니라 반대환 $R^{\mathrm{op}}$와 동형입니다. 왼쪽 가군, 행렬환, 가군의 직합처럼 가환환에서 이미 정의한 것을 다시 정의할 때는 가환환에서 앞의 것과 같다는 것을 함께 적습니다. 체 위의 대수는 텐서 대수를 다룰 때 정한 뜻 그대로 쓰고, 부분대수는 $1$을 품는 것만 말합니다.

내용은 Pavel Etingof 등의 *Introduction to Representation Theory*(출처 항목 `etingof-introduction-to-representation-theory`), Stacks project 의 "Brauer groups" 장(출처 항목 `stacks-project-brauer`), Thierry Coquand, Henri Lombardi, Stefan Neuwirth 의 *Constructive basic theory of central simple algebras*(출처 항목 `coquand-lombardi-neuwirth-central-simple-algebras`), Matej Brešar 의 *The Wedderburn-Artin Theorem*(출처 항목 `bresar-wedderburn-artin`), Rainer Schulze-Pillot 의 *Lecture Notes on Quadratic Forms and their Arithmetic*(출처 항목 `schulze-pillot-quadratic-forms`), 그리고 공개된 형식 증명을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 그래서 반단순가군은 단순 부분가군 유한 개의 합인 것으로 보통의 정의보다 좁게 정하고, 제이컵슨 근기는 극대 왼쪽 아이디얼의 교집합이 아니라 원소의 조건으로 정합니다. 무한히 많은 단순가군의 직합, 가군의 사영성과 단사성은 다루지 않습니다.
