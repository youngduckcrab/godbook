---
title: 게임이론 입문
title_en: Introduction to Game Theory
summary: 번갈아 두는 유한한 게임과 님에서 시작해 전략형 게임과 내시 균형의 존재, 두 사람 게임과 상관 균형, 전개형 게임과 되풀이 게임, 안정 매칭, 협조 게임의 코어와 섀플리 값, 애로 정리와 비크리–클라크–그로브스 메커니즘을 다루는 강의입니다.
level: undergrad
order: 53
track: 대수
requires: [language-of-math, number-theory-intro, abstract-algebra, group-actions-and-sylow, linear-algebra, linear-algebra-2, linear-algebra-4, analysis-intro, topology-intro, riemann-integral, combinatorics-and-graphs, multivariable-analysis, homotopy-and-fundamental-group, simplicial-homology-2, convexity-and-linear-programming, discrete-probability, information-theory-intro, set-theory-size-order-choice, mathematical-logic-intro]
status: in-progress
planned_units:
  - 전략형 게임과 순수 내시 균형
  - 혼합 전략과 내시의 정리
  - 두 사람 게임과 상관 균형
  - 전개형 게임과 되풀이 게임
  - 안정 매칭
  - 협조 게임과 협상
  - 투표와 메커니즘
---

여러 사람이 저마다 무언가를 고르고, 얻는 것이 자기가 고른 것뿐 아니라 남이 고른 것에도 달려 있는 상황을 생각해 봅시다. 이것을 수학의 대상으로 옮긴 것이 게임입니다. 사람의 집합, 저마다 고를 수 있는 것의 집합, 고른 결과마다 정해지는 실수(이득)를 자료로 주면, 그 뒤의 물음은 모두 집합과 함수와 부등식에 관한 물음이 됩니다. 아무도 혼자 바꾸어서는 이득을 늘릴 수 없는 선택의 짝이 있을까요? 모든 사람의 순위를 하나로 묶는 규칙으로 정해진 조건을 모두 만족하는 것이 있을까요?

여덟 단원으로 이루어집니다. 첫 단원은 두 사람이 번갈아 두고 끝이 있는 게임을 다루며, 더미에서 돌을 가져가는 게임인 님의 지는 위치를 모두 구합니다. 둘째와 셋째 단원은 모든 사람이 동시에 고르는 전략형 게임에서 내시 균형을 정의하고, 확률로 고르는 것을 허락하면 유한 게임에 내시 균형이 있다는 내시의 정리를 브라우어 고정점 정리로 증명합니다. 넷째 단원은 두 행렬로 적는 두 사람 게임과 상관 균형을, 다섯째 단원은 차례가 있는 게임과 되풀이하는 게임을 다룹니다.

뒤의 세 단원은 물음이 조금 다릅니다. 여섯째 단원은 두 무리의 사람을 짝지을 때 짝을 버리고 달아날 쌍이 없게 하는 안정 매칭을, 일곱째 단원은 함께 얻은 것을 나누는 협조 게임과 협상을, 마지막 단원은 여러 사람의 선호에서 하나의 순위나 하나의 결과를 정하는 규칙을 다룹니다. 이 세 단원은 앞 단원의 정리에 거의 기대지 않습니다.

이 강의의 정리는 모두 정의된 게임에 관한 수학 명제입니다. 사람이 실제로 어떻게 행동하는지, 어떤 제도가 좋은지를 말하지 않습니다. 이득은 실수이고 약속은 "클수록 그 사람이 더 좋아한다"는 것뿐이며, 확률로 고를 때의 이득은 기댓값으로 정의합니다. 용어도 하나의 뜻으로만 씁니다. "균형"은 "내시 균형", "상관 균형"처럼 이름을 다 적고, 두 사람 게임에서는 [[matrix-game|행렬 게임]]의 약속대로 행을 고르는 쪽의 혼합 전략을 앞에 적습니다.

내용은 여러 공개 문헌을 바탕으로 합니다. 전략형 게임에는 Krzysztof Apt 의 강의록(출처 항목 `apt-strategic-games`), 번갈아 두는 게임에는 Stephen Fenner 와 John Rogers 의 해설(출처 항목 `fenner-rogers-poset-games`), 전개형 게임에는 Krzysztof Apt 와 Sunil Simon 의 해설(출처 항목 `apt-simon-extensive-games`), 되풀이 게임에는 Vincent Knight 의 강의 자료(출처 항목 `knight-game-theory-course`)를 주로 보고, 용어는 Giacomo Bonanno 의 교재(출처 항목 `bonanno-game-theory`)도 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 카쿠타니 고정점 정리와 무한한 전략 집합을 갖는 게임의 균형, 상대의 이득을 모르는 게임, 이득의 존재를 선호에서 끌어내는 정리는 다루지 않습니다.
