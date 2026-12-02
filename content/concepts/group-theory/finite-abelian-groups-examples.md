---
title: 유한 아벨군의 예
title_en: Examples of Finite Abelian Groups
aliases: [유한 아벨군의 불변 인자 계산, examples of finite abelian groups]
kind: proposition
field: group-theory
msc: ["20K01"]
level: undergrad
summary: "셈 불변량으로 ℤ₄ × ℤ₆ × ℤ₁₀의 불변 인자의 열 2, 2, 60과 기본 인자를 구하고, 원소가 16개인 다섯 아벨군 ℤ₁₆, ℤ₂ × ℤ₈, ℤ₄ × ℤ₄, ℤ₂ × ℤ₂ × ℤ₄, ℤ₂ × ℤ₂ × ℤ₂ × ℤ₂가 서로 동형이 아님을 보인다."
requires: [set, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, divisibility, divisibility-is-transitive, euclids-lemma, finite-product, prime-power-divisors, group, number-groups, group-isomorphism, external-direct-product, finite-direct-product, direct-product-of-cyclic-groups, greatest-common-divisor, fundamental-theorem-of-finite-abelian-groups, counting-invariants-of-finite-abelian-groups, uniqueness-of-elementary-divisors, uniqueness-of-invariant-factors, classification-of-finite-abelian-groups]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.1절 Finite Abelian Groups, Example 13.5 (p.159–160); 13.4 Exercises, 연습문제 1 (p.165)"
    checked: original
    note: "출처 Example 13.5(p.159–160)는 위수 540 인 아벨군의 기본 인자 꼴 여섯 가지를 적는다. 이 항목의 (1)은 주어진 직곱의 불변 인자와 기본 인자를 셈 불변량으로 계산하는 것이고, 출처에는 그런 계산의 방법이 없다(검색어 'invariant', 'elementary divisor', 'invariant factor'; 13장 본문과 연습문제 13.4 를 처음부터 읽었다). (2)의 원소가 16 개인 다섯 군은 연습문제 13.4.1(p.165, 위수 40 이하인 아벨군을 동형인 것을 빼고 모두 찾아라)이 찾게 하는 군에 든다. 이 항목은 다섯 군이 서로 동형이 아니라는 것까지만 진술한다. 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(떼어 내기 (2)의 조건, 'invariant factor' 등이 출처에 없음을 직접 검색, 예의 불변 인자·기본 인자 재계산). 독립 검토 없음"
added: 2026-12-02
---

:::statement
덧셈 표기로 쓰는 $(\mathbb{Z}_n, +)$를 $\mathbb{Z}_n$으로 쓰고, 두 군의 직곱 $G \times H$와 셋 이상의 직곱 $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_4$ 등은 [[external-direct-product|두 군의 직곱]]과 [[finite-direct-product|여러 군의 직곱]]의 것이다. 불변 인자의 열과 기본 인자의 열은 [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]], 셈 불변량 $\nu_{p,k}$는 [[counting-invariants-of-finite-abelian-groups|유한 아벨군의 셈 불변량]]의 것이다.

1. ($\mathbb{Z}_4 \times \mathbb{Z}_6 \times \mathbb{Z}_{10}$) $G = \mathbb{Z}_4 \times \mathbb{Z}_6 \times \mathbb{Z}_{10}$의 셈 불변량은 $\nu_{2,1}(G) = 3$, $\nu_{2,2}(G) = 1$, $\nu_{3,1}(G) = 1$, $\nu_{5,1}(G) = 1$이고, 그 밖의 모든 소수 $p$와 자연수 $k$에서 $\nu_{p,k}(G) = 0$이다. $G$의 불변 인자의 열은 $2, 2, 60$이고, $G \cong \mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_{60}$이다. $G$의 기본 인자의 열에서 $2$는 두 번, $4$, $3$, $5$는 한 번씩 나오고 그 밖의 소수의 거듭제곱은 나오지 않는다. 열 $2, 2, 4, 3, 5$는 $G$의 기본 인자의 열이다.
2. (원소가 $16$개인 다섯 아벨군) $\mathbb{Z}_{16}$, $\mathbb{Z}_2 \times \mathbb{Z}_8$, $\mathbb{Z}_4 \times \mathbb{Z}_4$, $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_4$, $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$는 모두 원소가 $16$개인 아벨군이고, 불변 인자의 열은 차례로 $16$ 하나, $2, 8$, $4, 4$, $2, 2, 4$, $2, 2, 2, 2$이며, 서로 동형이 아니다. 셈 불변량 $(\nu_{2,1}, \nu_{2,2}, \nu_{2,3}, \nu_{2,4})$는 차례로 $(1, 1, 1, 1)$, $(2, 1, 1, 0)$, $(2, 2, 0, 0)$, $(3, 1, 0, 0)$, $(4, 0, 0, 0)$이다.
:::

:::english
We write $\mathbb{Z}_n$ for $(\mathbb{Z}_n, +)$, written additively; direct products $G \times H$ of two groups and direct products of three or more groups such as $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_4$ are as in the corresponding entries. Sequences of invariant factors and of elementary divisors are as in the entry on the fundamental theorem of finite abelian groups, and the counting invariants $\nu_{p,k}$ are as in the entry on counting invariants.

1. ($\mathbb{Z}_4 \times \mathbb{Z}_6 \times \mathbb{Z}_{10}$) The counting invariants of $G = \mathbb{Z}_4 \times \mathbb{Z}_6 \times \mathbb{Z}_{10}$ are $\nu_{2,1}(G) = 3$, $\nu_{2,2}(G) = 1$, $\nu_{3,1}(G) = 1$, $\nu_{5,1}(G) = 1$, and $\nu_{p,k}(G) = 0$ for all other primes $p$ and natural numbers $k$. The sequence of invariant factors of $G$ is $2, 2, 60$, and $G \cong \mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_{60}$. In a sequence of elementary divisors of $G$, $2$ occurs twice, $4$, $3$, $5$ occur once each, and no other prime power occurs. The sequence $2, 2, 4, 3, 5$ is a sequence of elementary divisors of $G$.
2. (Five abelian groups with $16$ elements) $\mathbb{Z}_{16}$, $\mathbb{Z}_2 \times \mathbb{Z}_8$, $\mathbb{Z}_4 \times \mathbb{Z}_4$, $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_4$, $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$ are abelian groups with $16$ elements, their sequences of invariant factors are, in order, $16$ alone, $2, 8$, $4, 4$, $2, 2, 4$, $2, 2, 2, 2$, and they are pairwise non-isomorphic. Their counting invariants $(\nu_{2,1}, \nu_{2,2}, \nu_{2,3}, \nu_{2,4})$ are, in order, $(1, 1, 1, 1)$, $(2, 1, 1, 0)$, $(2, 2, 0, 0)$, $(3, 1, 0, 0)$, $(4, 0, 0, 0)$.
:::

## 직관

셈 불변량은 직곱의 인자 가운데 $p^k$로 나누어떨어지는 것의 개수이므로, 인자를 보며 세기만 하면 됩니다. 그 수들로부터 불변 인자의 열을 거꾸로 짤 수 있습니다. 열의 길이는 가장 큰 $\nu_{p,1}$이고, 뒤에서부터 $\nu_{p,k}$개의 항이 $p^k$로 나누어떨어지게 놓습니다.

비유로, 학생들의 과목별 합격자 수만 알 때 "가장 많이 합격한 학생부터 줄 세우기"를 하는 것과 같습니다. 여기서 과목이 $p^k$이고, 각 자리의 학생이 합격한 과목을 모두 곱한 것이 그 자리의 불변 인자입니다.

## 증명

:::idea
[[finite-direct-product|여러 군의 직곱]]의 (2)와 표기의 약속에 의해 각 군은 인자의 열의 직곱이므로, 셈 불변량의 (2)와 (5)로 인자를 보며 셈 불변량을 센다. 셈 불변량이 같은 두 유한 아벨군은 분류의 (1)에 의해 동형이고, 다르면 동형이 아니다.
:::

:::proof
아래에서 "셈"은 [[counting-invariants-of-finite-abelian-groups|유한 아벨군의 셈 불변량]], "분류"는 [[classification-of-finite-abelian-groups|유한 아벨군의 분류]]의 진술이다. 여러 군의 직곱의 표기의 약속에 의해 셋 이상의 인자로 쓴 직곱은 그 인자들의 열의 직곱이고, 두 인자로 쓴 직곱과 $\mathbb{Z}_n$ 하나는 [[finite-direct-product|여러 군의 직곱]]의 (2)에 의해 길이 $2$, $1$인 열의 직곱과 동형이다. 따라서 셈의 (2)와 (5)에 의해 각 군의 $\nu_{p,k}$는 인자 가운데 $p^k$로 나누어떨어지는 것의 개수이다. 셀 때 다음 두 가지를 쓴다. (가) $j \le k$이면 [[prime-power-divisors|소수의 거듭제곱과 그 약수]](아래 "PPD")의 (2)에 의해 $p^j \mid p^k$이므로, $p^j$가 $d$를 나누지 않으면 $p^k$도 $d$를 나누지 않는다([[divisibility-is-transitive|나누어떨어짐의 추이성]]). (나) 소수 $p$가 소수들의 곱을 나누면 [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 그 소수 가운데 하나를 나누고, [[prime-number|소수]]의 정의에 의해 그것과 같다.

**(1)** 인자는 $4 = 2 \cdot 2$, $6 = 2 \cdot 3$, $10 = 2 \cdot 5$이다. $p = 2$: $2$는 셋을 모두 나누고, $4$는 $4$만 나누며($4 \nmid 6$, $4 \nmid 10$), $8$은 아무것도 나누지 않으므로 (가)에 의해 $k \ge 3$에서 $\nu_{2,k} = 0$이다. $p = 3$: $3$은 $6$만 나누고 $9$는 아무것도 나누지 않는다. $p = 5$: $5$는 $10$만 나누고 $25$는 아무것도 나누지 않는다. $p$가 $2, 3, 5$가 아닌 소수이면 (나)에 의해 $p$는 어느 인자도 나누지 않으므로 (가)에 의해 모든 $k$에서 $\nu_{p,k} = 0$이다. 이것이 진술의 셈 불변량이다.

열 $2, 2, 60$의 직곱 $H = \mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_{60}$에서 같은 방법으로 센다. $60 = 2 \cdot 2 \cdot 3 \cdot 5$이다. $2$는 셋을, $4$는 $60$만 나누고, $8$은 아무것도 나누지 않는다($60 = 8 \cdot 7 + 4$). $3$과 $5$는 $60$만 나누고, $9$와 $25$는 아무것도 나누지 않는다($60 = 9 \cdot 6 + 6$, $60 = 25 \cdot 2 + 10$). $2, 3, 5$가 아닌 소수는 (나)에 의해 어느 인자도 나누지 않는다. 따라서 $H$와 $G$의 셈 불변량은 모두 같고, 분류의 (1)에 의해 $G \cong H$이다. $2 \ge 2$, $60 \ge 2$, $2 \mid 2$, $2 \mid 60$이므로 $2, 2, 60$은 $H$의 불변 인자의 열이고, $G \cong H$이므로 $G$의 불변 인자의 열이기도 하다. [[uniqueness-of-invariant-factors|불변 인자의 유일성]]의 (4)에 의해 그것이 $G$의 불변 인자의 열이다.

기본 인자: [[uniqueness-of-elementary-divisors|기본 인자의 유일성]]의 (1)에 의해 $p^k$가 나오는 횟수는 $\nu_{p,k}(G) - \nu_{p,k+1}(G)$이므로 $2$는 $3 - 1 = 2$번, $4$는 $1 - 0 = 1$번, $3$과 $5$는 $1 - 0 = 1$번이고, 다른 소수의 거듭제곱은 $0 - 0 = 0$번이다. 열 $2, 2, 4, 3, 5$의 직곱의 셈 불변량을 같은 방법으로 세면 $\nu_{2,1} = 3$, $\nu_{2,2} = 1$, $\nu_{3,1} = \nu_{5,1} = 1$이고 나머지는 $0$이어서 $G$와 같으므로 분류의 (1)에 의해 그 직곱은 $G$와 동형이고, $2, 2, 4, 3, 5$는 모두 소수의 거듭제곱이므로 $G$의 기본 인자의 열이다.

**(2)** 다섯 군의 인자는 차례로 $16$; $2, 8$; $4, 4$; $2, 2, 4$; $2, 2, 2, 2$이다. 인자의 곱이 모두 $16$이므로 [[finite-direct-product|여러 군의 직곱]]의 (5)에 의해 모두 원소가 $16$개이고, 직곱의 (1)에 의해 아벨군이다. 각 열은 모든 항이 $2$ 이상이고 앞 항이 다음 항을 나누므로 그 군의 불변 인자의 열이다. $p = 2$에서 $2^k$로 나누어떨어지는 인자를 세면($k = 1, 2, 3, 4$) 진술의 표가 나오고, $32$는 어느 인자도 나누지 않으므로(인자는 모두 $16$ 이하의 자연수이고 소수의 진술에 의해 양의 약수는 그 수 이하이다) (가)에 의해 $k \ge 5$이면 $0$이며, $2$가 아닌 소수 $p$는 (나)에 의해 $2$들의 곱인 인자를 나누지 않으므로 모든 $k$에서 $0$이다. 다섯 군의 셈 불변량의 네 수의 짝이 서로 다르므로 셈의 (2)에 의해 어느 두 군도 동형이 아니다. $\blacksquare$
:::

## 예시와 반례

:::example[원소의 위수의 최댓값으로 가르기]
(2)의 다섯 군에서 [[fundamental-theorem-of-finite-abelian-groups|기본정리]]의 (2)의 (iii)에 의해 원소의 위수의 최댓값은 불변 인자의 열의 마지막 항, 곧 차례로 $16, 8, 4, 4, 2$입니다. 최댓값만으로는 $\mathbb{Z}_4 \times \mathbb{Z}_4$와 $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_4$를 가를 수 없지만, 셈 불변량 $\nu_{2,1}$은 $2$와 $3$으로 다릅니다.
:::

:::counterexample[불변 인자의 열이 아닌 인자의 열 $4, 6, 10$]
$G = \mathbb{Z}_4 \times \mathbb{Z}_6 \times \mathbb{Z}_{10}$을 정의하는 인자의 열 $4, 6, 10$은 $4 \nmid 6$이므로 불변 인자의 열이 아닙니다. 그래서 이 열의 마지막 항 $10$은 원소의 위수의 최댓값이 아닙니다. (1)에 의해 불변 인자의 열은 $2, 2, 60$이고, 기본정리의 (2)의 (iii)에 의해 최댓값은 $60$입니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_6 \times \mathbb{Z}_{15}$의 불변 인자의 열은 무엇인가?]
$3, 30$입니다. 인자 $6, 15$에서 $\nu_{3,1} = 2$, $\nu_{2,1} = 1$, $\nu_{5,1} = 1$이고 그 밖은 $0$입니다($9 \nmid 6$, $9 \nmid 15$, $4 \nmid 6$, $4 \nmid 15$, $25 \nmid 6$, $25 \nmid 15$이고, $7$ 이상인 소수는 $6 = 2 \cdot 3$과 $15 = 3 \cdot 5$를 나누지 않습니다). 열 $3, 30$($3 \mid 30$)의 직곱에서도 $3$은 둘을, $2$와 $5$는 $30$만 나누고 $9$, $4$, $25$는 아무것도 나누지 않으므로 셈 불변량이 같고, (1)과 같은 논법으로 $3, 30$이 불변 인자의 열입니다.
:::
