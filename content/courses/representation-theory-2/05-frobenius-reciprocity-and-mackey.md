---
title: 프로베니우스 상호법칙과 맥키 판정
summary: "부분군 H 의 표현을 유도하는 것과 G 의 표현을 H 로 제한하는 것이 얽힘 사상과 지표의 내적에서 서로 짝이라는 프로베니우스 상호법칙을 증명하고, 그것으로 기약 표현의 차원을 아벨 부분군의 왼쪽 잉여류의 개수로 어림한다. 부분군의 표현을 켤레로 옮기는 것을 정의해, 유도 표현이 기약일 조건(맥키의 기약 판정)과 정규부분군에서의 판정을 얻고, 원소가 pq 개인 비아벨군의 기약 지표, S₄ 의 부분군에서의 유도, 원소가 21 개인 군의 지표, A₅ 의 부분군에서의 유도를 계산한다."
concepts:
  - frobenius-reciprocity
  - frobenius-reciprocity-consequences
  - conjugate-representation-of-a-subgroup
  - mackey-irreducibility-criterion
  - induction-from-a-normal-subgroup
  - characters-of-groups-of-order-pq
  - induction-examples-2
---

이 강의의 4단원 "유도 표현"을 먼저 읽는다고 가정합니다. 유한군의 표현론 강의의 [[irreducible-characters|기약 지표 전체]], [[multiplicity-of-irreducible-representation|기약 성분의 개수]], [[irreducibility-criterion|기약 판정]], [[regular-representation-decomposition|정칙 표현의 분해]]와 S₄·이면체군·사원수군의 지표표도 씁니다. 이 강의의 1·2단원은 쓰지 않고, [[induction-examples-2|유도로 만든 기약 표현의 예]]의 $A_5$ 부분만 3단원의 [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]와 [[character-table-of-a5|A₅ 의 지표표]]를 씁니다.

[[frobenius-reciprocity|프로베니우스 상호법칙]]은 유도와 제한이 서로 짝이라는 정리입니다. $G$의 표현 $V$에서 $H$의 표현 $W$를 유도한 표현으로 가는 얽힘 사상은, $V$를 $H$로 제한한 표현에서 $W$로 가는 얽힘 사상과 하나씩 대응합니다. 대응은 얽힘 사상이 준 함수를 항등원에서의 값으로 바꾸는 것입니다. 지표로는 $H$ 위의 아무 함수 $f$와 $G$ 위의 류함수 $\psi$에서 $\langle \operatorname{Ind}_H^G f, \psi \rangle_G = \langle f, \psi|_H \rangle_H$이고, 이것은 유도 류함수의 식을 펼쳐 이중 합의 순서를 바꾸면 나옵니다. 그래서 유도 표현이 어떤 기약 표현을 몇 번 품는지는 그 기약 표현을 $H$로 제한한 것이 $W$를 몇 번 품는지와 같습니다. [[frobenius-reciprocity-consequences|상호법칙의 따름정리]]는 이것으로 모든 기약 지표가 $H$의 어떤 기약 지표를 유도한 것 안에 나타난다는 것과 차원의 셈을 얻고, 아벨 부분군 $A$가 있으면 기약 표현의 차원이 $[G : A]$ 이하라는 것을 보입니다.

유도 표현이 언제 기약인지를 보려면 $H$의 표현을 $G$의 원소로 "켤레로 옮겨야" 합니다. [[conjugate-representation-of-a-subgroup|켤레로 옮긴 표현]]은 $x \in G$마다 $K_x = H \cap xHx^{-1}$ 위에서 $k$를 $x^{-1}kx$로 보낸 뒤 원래 표현을 쓰는 표현 ${}^{x}\sigma$입니다. $x$를 같은 왼쪽 잉여류의 원소로 바꾸면 동형인 표현이 나오고, $H$가 정규부분군이면 $K_x = H$입니다.

[[mackey-irreducibility-criterion|맥키의 기약 판정]]은 상호법칙과 유도 류함수의 식을 합쳐, 유도한 두 함수의 내적을 $x \in G$마다 $K_x$ 위의 내적을 더한 꼴로 씁니다. 출처는 이중 잉여류의 대표를 골라 더하지만, 이 사이트는 $G$의 원소 전체에 걸쳐 더하고 $|K_x|$의 가중치를 붙여 대표를 고르지 않습니다. $x \in H$인 항들이 이미 $W$의 지표의 제곱 노름이 되므로, 유도 표현이 기약인 것은 $W$가 기약이고 $H$ 밖의 모든 $x$에서 두 지표의 내적이 $0$일 때입니다. [[induction-from-a-normal-subgroup|정규부분군에서의 유도]]는 이것을 정규부분군에 쓴 것으로, 조건은 "$N$ 밖의 원소로 켤레를 취하면 기약 지표 $\theta$가 늘 움직인다"가 되고, $[G : N] = 2$이면 $N$ 밖의 원소 하나만 보면 됩니다. 이면체군과 사원수군의 $2$차원 기약 표현을 이 판정으로 다시 봅니다.

다음 두 항목은 이 도구들로 지표를 계산합니다. [[characters-of-groups-of-order-pq|원소가 pq 개인 비아벨군의 기약 지표]]는 $p < q$가 소수일 때 그런 군의 기약 지표가 $1$차원 $p$개와 $p$차원 $(q - 1)/p$개라는 것을, 차원의 어림, 차원이 위수를 나눈다는 것, 교환자 부분군으로 보입니다. [[induction-examples-2|유도로 만든 기약 표현의 예]]는 $S_4$에서 $4$를 고정하는 원소들의 부분군에서 유도한 세 지표를 상호법칙으로 분해하고, $\mathbb{Z}_7$ 위의 일차함수로 원소가 $21$개인 비아벨군을 만들어 그 기약 지표 다섯을 모두 적은 뒤, $A_5$에서 $5$를 고정하는 원소들의 부분군과 $\langle (1\ 2\ 3\ 4\ 5) \rangle$에서 유도한 지표를 $A_5$의 기약 지표로 분해합니다. 순환 부분군에서 유도하면 $3$차원 기약 지표 $\eta_1$, $\eta_2$가 따로따로 나타납니다.
