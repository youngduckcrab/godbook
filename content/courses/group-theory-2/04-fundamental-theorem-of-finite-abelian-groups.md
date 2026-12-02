---
title: 유한 아벨군의 기본정리
summary: 아벨군에서 m제곱이 항등원인 원소 전체와 m제곱 전체가 부분군임을 보이고, 유한 아벨군을 소수 하나의 성분과 나머지로 나누는 p-성분 분해, 위수가 가장 큰 원소의 순환 부분군을 떼어 내는 정리를 거쳐, 유한 아벨군이 순환군의 직곱과 동형이라는 기본정리를 불변 인자 꼴과 기본 인자 꼴로 증명한 뒤, 셈 불변량으로 두 꼴이 군만으로 정해진다는 것을 보이고 유한 아벨군을 분류한다.
concepts:
  - torsion-subsets-of-abelian-groups
  - primary-decomposition-of-finite-abelian-groups
  - splitting-off-a-cyclic-subgroup
  - fundamental-theorem-of-finite-abelian-groups
  - counting-invariants-of-finite-abelian-groups
  - uniqueness-of-elementary-divisors
  - uniqueness-of-invariant-factors
  - classification-of-finite-abelian-groups
  - finite-abelian-groups-examples
---

추상대수 강의는 순환군이 $\mathbb{Z}$나 $\mathbb{Z}_n$과 동형이라는 것을 보였고, 이 강의의 3단원은 군을 나란히 놓는 직곱과 군을 두 부분군으로 나누는 내부 직곱을 다뤘습니다. 이 단원은 그 둘을 합쳐, 모든 유한 아벨군이 순환군의 직곱과 동형이라는 기본정리를 증명합니다. 3단원의 [[external-direct-product|두 군의 직곱]], [[internal-direct-product|내부 직곱]], [[finite-direct-product|여러 군의 직곱]]과 군의 작용과 실로우 정리 강의의 [[cauchy-theorem-for-abelian-groups|아벨군의 코시 정리]], [[subgroups-of-a-quotient-group|몫군의 부분군]], 다항식환과 체 강의의 [[finite-multiplicative-subgroup-is-cyclic|유한체의 곱셈군의 유한 부분군은 순환군]]을 먼저 읽는다고 가정합니다.

[[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]은 아벨군에서 $x^m = e$인 원소 전체 $T_m(G)$와 $m$제곱 전체 $P_m(G)$를 다룹니다. 둘 다 $x$를 $x^m$으로 보내는 준동형의 핵과 상이므로 부분군이고, 동형사상과 직곱이 이 두 부분군을 그대로 옮깁니다. 다음 항목의 $p$-성분은 이 부분군으로 정의합니다.

[[primary-decomposition-of-finite-abelian-groups|유한 아벨군의 p-성분 분해]]는 소수 $p$ 하나를 골라 $|G| = p^r m'$($p \nmid m'$)로 쓰고, $G$를 $T_{p^r}(G)$와 $T_{m'}(G)$의 내부 직곱으로 나눕니다. 출처는 모든 소수를 한꺼번에 나누지만, 이 항목은 두 수의 베주 등식만 쓰도록 소수를 하나씩 떼어 냅니다. 앞의 부분군은 위수가 $p$의 거듭제곱인 원소 전체이고 하나뿐인 실로우 $p$-부분군입니다. 또 유한 아벨군에는 원소의 개수의 약수마다 그만큼의 원소를 갖는 부분군이 있다는 것도 여기서 보입니다.

[[splitting-off-a-cyclic-subgroup|위수가 가장 큰 원소의 순환 부분군을 떼어 내기]]는 기본정리의 핵심 단계입니다. 위수가 가장 큰 원소 $a$에 대하여 $G$가 $\langle a \rangle$와 어떤 부분군 $K$의 내부 직곱이 된다는 것을, 출처와 달리 $p$-군이 아닌 일반 유한 아벨군에서 증명합니다. [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]는 이것을 되풀이해 $G \cong \prod_{i=1}^{t} \mathbb{Z}_{d_i}$이고 $d_1 \mid d_2$, $d_2 \mid d_3$, …, $d_{t-1} \mid d_t$인 불변 인자 꼴을 얻고, $p$-성분 분해를 함께 써서 모든 인자가 소수의 거듭제곱인 기본 인자 꼴을 얻습니다.

기본정리는 직곱으로 쓰는 방법이 있다는 것만 말합니다. 그 방법이 군만으로 정해진다는 것은 [[counting-invariants-of-finite-abelian-groups|유한 아벨군의 셈 불변량]]으로 보입니다. $p^{k-1}$제곱 전체와 $p^k$제곱 전체의 원소의 개수를 비교한 수 $\nu_{p,k}(G)$는 원소의 개수로만 정의되므로 동형사상이 바꾸지 못하고, 순환군의 직곱에서는 $p^k$로 나누어떨어지는 인자의 개수입니다. 이 수로 [[uniqueness-of-elementary-divisors|기본 인자의 유일성]]은 소수의 거듭제곱마다 나오는 횟수가 같다는 것을, [[uniqueness-of-invariant-factors|불변 인자의 유일성]]은 불변 인자의 열이 항마다 같다는 것을 보입니다. 출처는 기본정리의 존재만 증명하므로 이 세 항목의 증명은 이 사이트가 썼습니다.

[[classification-of-finite-abelian-groups|유한 아벨군의 분류]]는 존재와 유일성을 합쳐 두 유한 아벨군이 동형인 것이 정확히 불변 인자의 열이 같을 때라는 것을 진술하고, 순환군의 판정, 직곱의 소거, 원소가 $p^3$개인 아벨군과 원소가 $11$개 이하인 아벨군의 목록을 얻습니다. [[finite-abelian-groups-examples|유한 아벨군의 예]]는 주어진 직곱의 셈 불변량을 세어 불변 인자와 기본 인자를 구하는 계산을 보입니다.
