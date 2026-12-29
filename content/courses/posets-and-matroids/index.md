---
title: 부분순서집합과 매트로이드
title_en: Posets and Matroids
summary: 유한 부분순서집합의 사슬과 반사슬에 관한 미르스키와 딜워스의 정리, 순서격자와 비르코프의 표현 정리, 입사대수와 뫼비우스 반전에서 시작해, 매트로이드의 여러 공리와 그 예, 탐욕 알고리즘, 쌍대와 마이너, 매트로이드 교집합 정리, 플랫의 순서격자와 특성다항식, 터트 다항식과 채색다항식을 다루는 강의입니다.
level: undergrad
order: 72
track: 대수
requires: [language-of-math, number-theory-intro, set-theory-size-order-choice, abstract-algebra, analysis-intro, topology-intro, linear-algebra, group-actions-and-sylow, polynomials-fields-and-galois, representation-theory-of-finite-groups, group-theory-2, combinatorics-and-graphs, ring-theory-2, graph-theory-2, representation-theory-2, groebner-bases, analytic-number-theory-intro, ramsey-and-probabilistic-method, game-theory-intro]
status: in-progress
planned_units:
  - 매트로이드의 예와 탐욕 알고리즘
  - 쌍대, 마이너, 교집합
  - 기하 순서격자와 특성다항식
  - 터트 다항식과 채색다항식
---

부분순서집합은 "작거나 같다"를 원소들 사이의 관계로 뽑아낸 것이고, 매트로이드는 "일차독립이다"를 유한집합의 부분집합들의 성질로 뽑아낸 것입니다. 이 강의는 이 두 구조를 유한한 경우에 다룹니다. 둘은 떨어져 있지 않습니다. 매트로이드의 플랫은 포함 관계로 순서격자를 이루고, 부분순서집합의 뫼비우스 함수는 그 순서격자에서 매트로이드의 특성다항식을 줍니다.

강의는 네 부분으로 이루어집니다. 첫째는 부분순서집합입니다. 원소를 사슬이나 반사슬로 나누는 데 몇 개가 필요한지(미르스키의 정리와 딜워스의 정리), 두 원소마다 상한과 하한이 있는 순서격자 가운데 분배법칙을 만족하는 것이 어떻게 생겼는지(비르코프의 표현 정리)를 봅니다. 둘째는 뫼비우스 반전입니다. 정수론의 뫼비우스 반전과 포함배제가 부분순서집합의 한 정리의 두 경우가 됩니다. 셋째는 매트로이드입니다. 독립집합, 기저, 회로, 랭크, 폐포라는 다섯 가지 말로 같은 구조를 정하고, 벡터와 그래프와 매칭에서 나온 예를 보고, 탐욕 알고리즘이 언제나 답을 주는 것이 매트로이드의 특징임을 보입니다. 이어서 쌍대와 마이너, 두 매트로이드의 공통 독립집합에 관한 정리를 다룹니다. 넷째는 세는 다항식입니다. 특성다항식, 터트 다항식, 그래프의 채색다항식을 부분집합 위의 합으로 정하고 서로 어떻게 이어지는지 봅니다.

이름과 기호의 약속은 다음과 같습니다. 이 사이트에서 "격자"는 $\mathbb{R}^n$의 부분군이므로 순서론의 격자는 "순서격자"라 부릅니다. 순서에서 아래로 닫힌 부분집합은 강의 "집합론 기초: 크기, 정렬, 선택"에서 정한 "시작 마디"라는 이름을 그대로 씁니다. 매트로이드의 rank 는 "랭크", flat 은 "플랫"이라 하고 closure 는 "매트로이드의 폐포"라 합니다. 그래프는 강의 "조합론과 그래프 이론"의 것, 곧 고리와 겹친 변이 없는 유한 그래프입니다. 축약과 쌍대는 그 범위를 벗어나므로 그래프가 아니라 매트로이드에서 합니다.

내용은 Mitchel T. Keller 와 William T. Trotter 의 *Applied Combinatorics*(출처 항목 `keller-trotter-applied-combinatorics`), Federico Ardila 의 *Algebraic and geometric methods in enumerative combinatorics*(출처 항목 `ardila-algebraic-and-geometric-methods`)를 비롯한 공개된 책과 강의록을 바탕으로 하고, 정리마다 쓴 출처와 출처와 다르게 한 점은 각 항목의 출처 메모에 적습니다. 증명을 컴퓨터로 확인한 라이브러리(출처 항목 `mathlib4-matroids-and-order`, `afp-posets-and-matroids`)의 진술과도 견주었습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 다음은 다루지 않습니다: 무한 부분순서집합과 무한 매트로이드, 다중그래프, 평면 그래프의 쌍대, 끊긴 회로와 활동도, 매트로이드 합집합 정리, 매트로이드 다면체, 매트로이드의 연결성, 가중치가 있는 교집합 알고리즘, 이진 매트로이드와 정규 매트로이드를 금지된 마이너로 가르는 정리, 크로스컷 정리, 도링–윌슨의 정리, 계수의 로그 오목성, 채색다항식의 정수 근에 관한 정리.
