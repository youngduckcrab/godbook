---
title: 슈페히트 표현의 유도
title_en: Induction of Specht representations
aliases: [분기 규칙의 유도 꼴, 칸 하나 붙이기와 유도, induction of Specht representations, branching rule for induction]
kind: corollary
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: n + 1 을 고정하는 치환의 부분군에서 슈페히트 표현을 유도하면, 영 그림에 붙일 수 있는 칸마다 그 칸을 붙인 모양의 슈페히트 표현이 하나씩 나온다. 분기 규칙과 프로베니우스 상호법칙에서 바로 얻고, 표준 타블로의 개수에 관한 등식이 따라 나온다.
requires: [integer-partition, young-diagram, standard-young-tableau, sum-over-a-finite-set-in-an-abelian-group, symmetric-group, order-of-symmetric-group, factorial, lagrange-theorem, representation-of-a-group, intertwining-map, direct-sum-of-representations, irreducible-representation, irreducibility-criterion, character-of-a-representation, multiplicity-of-irreducible-representation, characters-span-class-functions, induced-representation, dimension-of-induced-representation, character-of-induced-representation, frobenius-reciprocity, specht-representation, irreducible-representations-of-symmetric-group, standard-basis-theorem, induction-examples-2, branching-rule-for-symmetric-groups, complex-field, well-ordering-principle]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.16 Problems, Problem 4.50 (b) (p.63); 4.11 Examples, 1, 3 (p.57)"
    checked: original
    note: "Problem 4.50 (b) 가 칸 하나를 붙인 그림 전체 A(μ) 에 걸친 직합으로 유도 표현을 적으라는 문제이고, (1)의 분해에 해당한다. 인쇄된 (b)의 식은 S_{n-1} 에서 S_n 으로의 유도라고 적으므로 거기서 μ 는 n − 1 의 분할로 읽는다. 이 항목은 n 의 분할에서 S_{n+1} 로 유도한다. 4.11 의 예 1 은 S₂ 에서 S₃ 으로, 예 3 은 S₃ 에서 S₄ 로 기약 표현을 유도한 것이고, 예시 '$S^{(2, 1)}$을 유도하기' 와 '$1$차원 표현과 직사각형' 의 n = 2, 3 인 경우와 겹친다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "18장 Character of the Induced Representation, Exercise 18.11 (p.86); 19장 Fröbenius Reciprocity, Exercise 19.7 (pp.89–90)"
    checked: original
    note: "Exercise 18.11 은 S_n 을 S_{n+1} 의 부분군으로 보고 순열 표현을 유도하라는 연습이고, Exercise 19.7 은 S₃ 의 2차원 기약 지표를 S₄ 로 유도해 분해하라는 연습이다. 뒤의 것은 예시 '$S^{(2, 1)}$을 유도하기' 와 같은 계산이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\nu$는 $n$의 [[integer-partition|분할]]이다. 붙일 수 있는 칸 $c$와 $\nu + c$는 [[young-diagram|영 그림과 켤레 분할]]의 (6), $f^\nu$는 [[standard-young-tableau|표준 영 타블로와 그 개수]], 슈페히트 표현 $S^\nu$와 그 지표 $\chi^\nu$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 것이다. 유도 표현 $\operatorname{Ind}_H^G W$는 [[induced-representation|유도 표현]], 유도한 함수 $\operatorname{Ind}_H^G f$는 [[character-of-induced-representation|유도 표현의 지표]], 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 직합은 [[direct-sum-of-representations|표현의 직합]]의 것이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

$H = \{\sigma \in S_{n+1} : \sigma(n+1) = n+1\}$이라 하고, $r : H \to S_n$을 $\sigma$를 $\{1, \dots, n\}$으로 제한한 치환을 대응시키는 동형사상, $r^{*}S^\nu$를 $S^\nu$를 $r$로 끌어올린 $H$의 표현이라 하자([[branching-rule-for-symmetric-groups|대칭군의 분기 규칙]]의 (2)를 $n + 1$에 쓴 것). $\nu$에 붙일 수 있는 칸을 겹치지 않게 모두 늘어놓은 열을 $c_1, \dots, c_k$라 한다.

다음이 성립한다.

1. (유도의 분해)
   $$
   \operatorname{Ind}_H^{S_{n+1}} r^{*}S^\nu \cong \bigoplus_{i=1}^{k} S^{\nu + c_i}
   $$
   이다. $\nu + c_1, \dots, \nu + c_k$는 서로 다르므로 오른쪽의 표현은 어느 둘도 동형이 아니다. 곧 $n + 1$의 분할 $\lambda$에 대하여 왼쪽에서 $S^\lambda$의 기약 성분의 개수는, $\lambda = \nu + c$인 붙일 수 있는 칸 $c$가 있으면 $1$이고 없으면 $0$이다.
2. (지표)
   $$
   \operatorname{Ind}_H^{S_{n+1}} (\chi^\nu \circ r) = \sum_{c} \chi^{\nu + c}
   $$
   이다. 합은 $\nu$에 붙일 수 있는 칸 $c$ 전체에 걸친다.
3. (개수) $(n + 1) f^\nu = \sum_{c} f^{\nu + c}$이다. 합은 (2)와 같다.
4. (유도는 기약이 아니다) $k \ge 2$이고, $\operatorname{Ind}_H^{S_{n+1}} r^{*}S^\nu$는 기약 표현이 아니다.

증명에서 정수의 계산에 관하여 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙을 쓴다.
:::

:::english
Let $n$ be a natural number and $\nu$ a partition of $n$. Addable cells $c$ and $\nu + c$, the number $f^\nu$, the Specht representation $S^\nu$ with character $\chi^\nu$, induced representations $\operatorname{Ind}_H^G W$, induced functions $\operatorname{Ind}_H^G f$, isomorphism $\cong$ and direct sums are as in their entries. Real numbers in place of complex numbers are read by the convention (3) of the entry on the field of complex numbers.

Let $H = \{\sigma \in S_{n+1} : \sigma(n+1) = n+1\}$, let $r : H \to S_n$ be the isomorphism restricting $\sigma$ to $\{1, \dots, n\}$, and let $r^{*}S^\nu$ be the representation of $H$ obtained by pulling $S^\nu$ back along $r$ (statement (2) of the branching rule for $n + 1$). Let $c_1, \dots, c_k$ list the addable cells of $\nu$ without repetition.

The following hold.

1. (Decomposition of the induced representation)
   $$
   \operatorname{Ind}_H^{S_{n+1}} r^{*}S^\nu \cong \bigoplus_{i=1}^{k} S^{\nu + c_i}.
   $$
   The partitions $\nu + c_1, \dots, \nu + c_k$ are distinct, so no two representations on the right are isomorphic. That is, for a partition $\lambda$ of $n + 1$ the multiplicity of $S^\lambda$ on the left is $1$ if $\lambda = \nu + c$ for some addable cell $c$, and $0$ otherwise.
2. (Characters)
   $$
   \operatorname{Ind}_H^{S_{n+1}} (\chi^\nu \circ r) = \sum_{c} \chi^{\nu + c},
   $$
   the sum being over all addable cells $c$ of $\nu$.
3. (Counting) $(n + 1) f^\nu = \sum_{c} f^{\nu + c}$, with the sum as in (2).
4. (The induced representation is not irreducible) $k \ge 2$, and $\operatorname{Ind}_H^{S_{n+1}} r^{*}S^\nu$ is not irreducible.

For computations with integers the proof uses the rules accepted in the statement of the well-ordering principle.
:::

## 직관

제한은 칸을 하나 떼고, 유도는 칸을 하나 붙입니다. 둘이 이렇게 짝을 이루는 까닭은 [[frobenius-reciprocity|프로베니우스 상호법칙]]입니다. $S^\nu$를 유도한 것 안에 $S^\lambda$가 들어 있는 개수는 $S^\lambda$를 제한한 것 안에 $S^\nu$가 들어 있는 개수와 같고, 뒤의 개수는 분기 규칙이 이미 답했습니다.

(3)은 표현 없이도 뜻이 있는 등식입니다. $f^\lambda = \sum_c f^{\lambda - c}$는 가장 큰 글자를 떼면 바로 보이지만, 붙이는 쪽의 등식에는 $n + 1$이라는 수가 곱해져 있어 타블로를 어떻게 짝지어야 할지 얼른 보이지 않습니다. 표현으로 보면 $n + 1$은 부분군 $H$의 잉여류의 개수입니다.

## 증명

:::idea
프로베니우스 상호법칙으로 유도의 성분의 개수를 제한의 성분의 개수로 바꾸고, 붙이는 칸과 떼는 칸을 맞바꾼다.
:::

:::hint
$\nu = \lambda - c$인 떼어 낼 수 있는 칸 $c$가 있는 것과 $\lambda = \nu + c$인 붙일 수 있는 칸 $c$가 있는 것은 같다.
:::

:::proof
**(1)의 증명.** $[\nu + c_i] = [\nu] \cup \{c_i\}$이고 $c_i \notin [\nu]$이므로 $\nu + c_i$들은 서로 다르고, [[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (4)에 의해 $S^{\nu + c_i}$는 어느 둘도 동형이 아니다.

$\lambda$를 $n + 1$의 분할이라 하자. $r^{*}S^\nu$는 $H$의 기약 표현이고(대칭군의 분기 규칙의 (2)) $S^\lambda$는 $S_{n+1}$의 기약 표현이다. 프로베니우스 상호법칙의 (3)의 (iii)에 의해 $\operatorname{Ind}_H^{S_{n+1}} r^{*}S^\nu$에서 $S^\lambda$의 [[multiplicity-of-irreducible-representation|기약 성분의 개수]]는 $S^\lambda$를 $H$로 제한한 표현에서 $r^{*}S^\nu$의 기약 성분의 개수와 같다. 대칭군의 분기 규칙의 (3)에 의해 이 수는 $\nu = \lambda - c$인 떼어 낼 수 있는 칸 $c$가 있으면 $1$이고 없으면 $0$이다. 영 그림과 켤레 분할의 (6)의 (ii)에 의해, $\nu = \lambda - c$이면 $c$는 $\nu$에 붙일 수 있는 칸이고 $\nu + c = \lambda$이며, 거꾸로 $\lambda = \nu + c$이면 $c$는 $\lambda$에서 떼어 낼 수 있는 칸이고 $\lambda - c = \nu$이다. 이로써 개수에 관한 말이 증명되었다.

오른쪽의 직합에서 $S^\lambda$의 기약 성분의 개수도 $\lambda$가 $\nu + c_1, \dots, \nu + c_k$ 가운데 하나이면 $1$, 아니면 $0$이다(표현의 직합의 (2)와 기약 성분의 개수의 (1), (2)). $S_{n+1}$의 모든 기약 표현은 어느 $S^\lambda$와 동형이므로(대칭군의 기약 표현의 분류의 (5)), [[characters-span-class-functions|기약 지표는 류함수 공간을 펼친다]]의 (5)에 의해 두 표현은 동형이다.

**(2)의 증명.** 대칭군의 분기 규칙의 (1)의 (i)에 의해 $r^{*}S^\nu$의 지표는 $\chi^\nu \circ r$이고, 유도 표현의 지표의 (5)에 의해 (1)의 왼쪽의 지표는 $\operatorname{Ind}_H^{S_{n+1}}(\chi^\nu \circ r)$이다. [[character-of-a-representation|표현의 지표]]의 (3), (4)에 의해 이것은 오른쪽의 지표의 합과 같다.

**(3)의 증명.** (1)의 양쪽의 차원을 비교한다. [[standard-basis-theorem|표준 폴리타블로이드 기저]]의 (2)에 의해 $\dim_{\mathbb{C}} S^\nu = f^\nu$이고 오른쪽의 차원은 $\sum_c f^{\nu + c}$이다. [[dimension-of-induced-representation|유도 표현의 차원]]의 (4)에 의해 왼쪽의 차원은 $[S_{n+1} : H] \cdot f^\nu$이다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3), (5)에 의해 $|S_{n+1}| = (n+1)!$이고 $|H| = n!$이므로 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $[S_{n+1} : H] = n + 1$이다.

**(4)의 증명.** 영 그림과 켤레 분할의 (4)에 의해 $\nu$에서 떼어 낼 수 있는 칸은 하나 이상이고, (6)의 (iii)에 의해 붙일 수 있는 칸은 그보다 하나 많다. 따라서 $k \ge 2$이다. (1)의 오른쪽은 어느 둘도 동형이 아닌 기약 표현 $k$개의 직합이므로 [[irreducibility-criterion|지표로 하는 기약 판정]]의 (1)에 의해 그 지표와 자신의 내적은 $k$이고, 같은 항목의 (3)에 의해 기약 표현이 아니다.
:::

## 예시와 반례

:::example[$S^{(2, 1)}$을 유도하기]
$\nu = (2, 1)$에 붙일 수 있는 칸은 $(1, 3)$, $(2, 2)$, $(3, 1)$의 셋이고, 붙인 모양은 차례로 $(3, 1)$, $(2, 2)$, $(2, 1, 1)$입니다. 따라서 $S^{(2, 1)}$을 $S_4$로 유도한 표현은 $S^{(3, 1)} \oplus S^{(2, 2)} \oplus S^{(2, 1^2)}$과 동형입니다. 차원은 $4 \cdot 2 = 8 = 3 + 2 + 3$입니다.

앞의 표현론 강의에서는 같은 분해를 $S_3$과 $S_4$의 지표표로 계산했습니다([[induction-examples-2|유도로 만든 기약 표현의 예]]). 여기서는 지표의 값을 하나도 쓰지 않고 칸만 보았습니다.
:::

:::example[$1$차원 표현과 직사각형]
$\nu = (n)$에 붙일 수 있는 칸은 첫째 행의 끝과 둘째 행의 처음입니다. 그래서 자명한 표현을 유도하면 $S^{(n+1)} \oplus S^{(n, 1)}$이 나오고, (3)은 $n + 1 = 1 + n$입니다. $n = 1$이면 $S_1$의 자명한 표현에서 $S^{(2)} \oplus S^{(1^2)}$이 나옵니다.

$\nu = (2, 2)$에서는 $S^{(3, 2)} \oplus S^{(2, 2, 1)}$이고 $5 \cdot 2 = 5 + 5$입니다. $\nu$에서 뗄 수 있는 칸이 하나뿐이어서, 붙일 수 있는 칸은 가장 적은 수인 둘입니다.
:::

:::counterexample[$S^{(2, 1)}$을 유도했다가 다시 제한하면]
유도한 표현을 다시 $H$로 제한해도 처음의 표현으로 돌아오지 않습니다. $S^{(3, 1)}$, $S^{(2, 2)}$, $S^{(2, 1^2)}$를 제한하면 칸을 떼어 차례로 $(2, 1)$과 $(3)$, $(2, 1)$, $(1^3)$과 $(2, 1)$이 나옵니다. 모두 모으면 $S^{(2, 1)}$에 해당하는 성분이 셋이고 $S^{(3)}$과 $S^{(1^3)}$에 해당하는 성분이 하나씩입니다. 차원은 $3 \cdot 2 + 1 + 1 = 8$입니다.
:::

## 확인 질문

:::check[$S^{(3, 1)}$을 $S_5$로 유도하면 무엇이 나오고 (3)은 어떤 등식인가?]
붙일 수 있는 칸은 $(1, 4)$, $(2, 2)$, $(3, 1)$이고 모양은 $(4, 1)$, $(3, 2)$, $(3, 1, 1)$입니다. (3)은 $5 \cdot 3 = 4 + 5 + 6$입니다.
:::

:::check[$S_1$의 자명한 표현에서 시작해 $S_2$, $S_3$, …, $S_n$으로 차례로 유도하면 $S^\lambda$에 해당하는 성분은 몇 개가 되는가?]
단계마다 칸을 하나씩 붙이므로, $(1)$에서 $\lambda$까지 칸을 하나씩 붙여 가는 방법의 개수만큼 나옵니다. 거꾸로 읽으면 $\lambda$에서 $(1)$까지 칸을 하나씩 떼는 방법이므로 그 개수는 분기 규칙의 (6)에 의해 $f^\lambda$입니다. $n = 3$이면 $S^{(3)}$, $S^{(2, 1)}$, $S^{(1^3)}$이 $1$, $2$, $1$개이고 차원은 $1 + 4 + 1 = 6$으로, 정칙 표현의 분해와 같은 개수입니다.
:::
