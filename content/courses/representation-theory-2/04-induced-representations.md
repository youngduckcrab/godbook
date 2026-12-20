---
title: 유도 표현
summary: "부분군 H 의 표현 W 에서 G 의 표현 Ind_H^G W 를 f(xh) = σ(h)⁻¹f(x) 인 함수 f : G → W 전체로 만들고, 그 차원이 [G : H]·dim W 임을 잉여류마다의 조각으로 보인다. 조각을 옮기는 사상의 대각합으로 유도 표현의 지표 공식을 얻고, H = G, 자명한 표현, 이면체군과 사원수군의 예를 계산하며, 유도가 단계별로 해도 같고 직합과 동형을 지킨다는 것을 증명한다."
concepts:
  - trace-of-a-block-permuting-map
  - induced-representation
  - dimension-of-induced-representation
  - character-of-induced-representation
  - induced-representation-examples
  - transitivity-of-induction
---

유한군의 표현론 강의를 먼저 읽는다고 가정합니다. 특히 그 강의의 [[character-of-a-representation|표현의 지표]], [[character-determines-representation|지표가 표현을 정한다]], [[permutation-representation|순열 표현]], 이면체군과 사원수군의 지표표를 씁니다. 이 단원은 이 강의의 앞 단원들을 쓰지 않습니다.

먼저 선형대수의 도구 하나를 준비합니다. [[trace-of-a-block-permuting-map|조각을 옮기는 사상의 대각합]]은 벡터공간이 부분공간 여럿의 내부 직합이고 선형사상이 각 조각을 어떤 조각 안으로 보낼 때, 대각합은 제자리로 돌아오는 조각 위의 대각합만 더한 것이라는 정리입니다. 다른 조각으로 옮겨지는 조각은 행렬의 대각선에 아무것도 남기지 않기 때문입니다.

[[induced-representation|유도 표현]]은 부분군 $H$의 표현 $(W, \sigma)$에서 $G$의 표현을 만듭니다. 공간은 모든 $x \in G$, $h \in H$에서 $f(xh) = \sigma(h)^{-1} f(x)$인 함수 $f : G \to W$ 전체이고, $G$는 함수의 변수를 왼쪽에서 옮겨 작용합니다. 군환을 쓰지 않고 함수만으로 정의하므로, 모든 것을 유한집합 위의 함수 공간 안에서 다룹니다. 이런 $f$는 왼쪽 잉여류 $xH$ 하나에서 한 점의 값 $f(x)$로 정해집니다. [[dimension-of-induced-representation|유도 표현의 차원]]은 이것을 정확히 하여, 유도 표현이 잉여류마다 하나씩인 조각 $V_C$의 내부 직합이고 각 조각이 $W$와 동형임을 보입니다. 그래서 차원은 $[G : H] \cdot \dim W$이고, $g$는 조각 $V_C$를 $V_{g \cdot C}$로 옮깁니다.

이 두 사실을 합치면 [[character-of-induced-representation|유도 표현의 지표]]가 나옵니다. $g$에서의 지표는 $g$가 고정하는 잉여류 $C$마다 $W$의 지표의 $a^{-1}ga$ ($a \in C$)에서의 값을 더한 것이고, 잉여류의 원소를 고르지 않으려고, $W$의 지표를 $H$ 밖에서 $0$으로 늘린 함수에 $x^{-1}gx$ ($x \in G$)를 넣은 값을 모두 더해 $|H|$로 나누어도 같은 값이 나옵니다. 이 식은 $H$ 위의 아무 함수에 쓸 수 있어, 함수를 유도하는 선형사상 $\operatorname{Ind}_H^G : \mathbb{C}^H \to \mathbb{C}^G$를 줍니다. 그 값은 늘 류함수이고, 항등원에서는 $[G : H]$배가 되며, 정규부분군에서 유도하면 그 밖에서 $0$입니다.

[[induced-representation-examples|유도 표현의 예]]는 지표 공식과 "지표가 같으면 표현이 동형"이라는 사실로 유도 표현을 알아봅니다. $H = G$이면 원래 표현이 돌아오고, 자명한 표현을 유도하면 잉여류 위의 순열 표현, 특히 $H = \{e\}$이면 정칙 표현이 됩니다. 이면체군의 회전 부분군과 사원수군의 $\langle a \rangle$에서 $1$차원 지표를 유도하면 지표표에 이미 있던 $2$차원 표현이 나옵니다. 끝으로 [[transitivity-of-induction|유도의 추이성]]은 $K \subseteq H \subseteq G$일 때 두 단계로 유도한 것과 한 번에 유도한 것이 같고, 유도가 표현의 직합과 동형을 지킨다는 것을 증명합니다. 여기서도 함수에 대한 등식을 먼저 보이고 표현에 대한 진술은 지표로 얻습니다.
