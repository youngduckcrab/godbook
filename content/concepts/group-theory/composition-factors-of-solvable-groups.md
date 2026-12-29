---
title: 가해군의 조성인자
title_en: Composition Factors of Solvable Groups
aliases: [유한 가해군의 조성열, 조성인자가 소수 위수인 군, composition factors of a solvable group, solvable group and composition series]
kind: theorem
field: group-theory
msc: ["20D10", "20F16", "20E15"]
level: undergrad
summary: "조성열이 있는 군이 가해군인 것은 조성인자의 원소의 개수가 모두 소수일 때이고, 그때 그 군은 유한군이다. 유한 가해군의 조성열의 길이와 인자는 군의 원소의 개수만으로 정해지므로, 조성인자가 같아도 두 군이 동형이 아닐 수 있다. p-군에는 모든 항이 전체 군의 정규부분군인 조성열이 있다."
requires: [injective-surjective-bijective, finite-set, number-of-elements-is-unique, mathematical-induction, prime-number, euclids-lemma, finite-product, prime-power-divisors, group, subgroup, subgroup-examples, normal-subgroup, quotient-group, group-isomorphism, first-isomorphism-theorem, cyclic-subgroup, classification-of-cyclic-groups, order-of-an-element, order-divides-group-order, subgroups-of-a-quotient-group, number-groups, external-direct-product, solvable-group, solvable-subgroups-and-images, solvable-group-examples, simple-group, p-group, center-of-p-group, cauchy-theorem, equivalent-subnormal-series, composition-series, jordan-holder-theorem, symmetric-group, simplicity-of-alternating-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.4 Exercises, 연습문제 13 (p.166); 13.2절 Solvable Groups, Example 13.15 (p.163), Example 13.17 (p.164), 가해군의 정의와 Example 13.19 (p.165)"
    checked: original
    note: "출처 연습문제 13 은 G 가 가해군인 것과, 이웃한 항의 몫군의 위수가 모두 소수인 부분군의 열이 있는 것이 같은 말임을 보이게 한다. 출처는 유한군이라는 말을 적지 않는데, 그런 열이 있는 군은 유한군이고 (ℤ, +) 는 가해군이지만 그런 열이 없다. 이 항목의 (2)는 조성열이 있다는 가정 아래 같은 사실을 조성인자로 적은 것이다. Example 13.15 는 ℤ₆₀ 의 조성열 둘을 적고, 반례 '원소의 개수는 같지만 조성인자가 다른 두 군'의 둘째 군이 ℤ₆₀ 이다. Example 13.17 은 ℤ 에 조성열이 없다는 것으로, 반례 '조성열이 없는 가해군'과 같은 대상이다. Example 13.19 는 S₄ 가 가해군임을 인자가 아벨군인 열로 보이고, 예시 '원소가 24개인 가해군의 층'이 같은 군의 조성인자를 센다."
  - ref: macdonald-modern-algebra
    loc: "Solvable Groups (*), 소절 Composition Series 끝의 설명, source/main.ptx:8734–8739; S₄ 의 예, 8698–8725"
    checked: original
    note: "출처는 조성인자의 목록이 군을 하나로 정하지 않는다고 적고, 원소가 2n 개인 이면체군과 ℤ/(2n) 을 예로 들면서 원소가 2n 개인 가해군은 모두 조성인자가 같다고 덧붙인다('any solvable group of order 2n'). 이 항목의 (4)가 이것을 아무 원소의 개수에 대하여 진술한 것이다. 8698–8725줄은 S₄ 의 조성인자가 ℤ/2, ℤ/2, ℤ/2, ℤ/3 이라고 적는다. 예시 '원소가 24개인 가해군의 층'의 개수와 같다."
  - ref: kit-abstract-algebra
    loc: "Composition Series, 원소가 p² 개인 군의 연습문제, book/part1/composition-series.tex:396–398"
    checked: original
    note: "출처는 원소가 p² 개인 군의 조성열이 동형을 무시하면 하나뿐임을 보이게 한다. 이 항목의 (3)을 r = 2 에 쓴 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
가해군은 [[solvable-group|가해군]], 단순군은 [[simple-group|단순군]], $p$-군은 [[p-group|p-군]]의 것이다. 조성열은 [[composition-series|조성열]]의 것이고, 조성인자와 "조성인자가 개수까지 같다"는 [[jordan-holder-theorem|조르당–횔더 정리]]의 것이다. 소수의 거듭제곱 $p^r$는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다.

1. (가해군인 단순군) 단순군 $S$가 가해군인 것은 정확히 $S$가 유한군이고 $|S|$가 [[prime-number|소수]]일 때이다.
2. (조성인자로 쓴 판정) $G$가 조성열이 있는 [[group|군]]이라 하자. $G$가 가해군인 것은 정확히 $G$의 조성열의 모든 인자가 유한군이고 그 원소의 개수가 소수일 때이다. 이때 $G$는 유한군이다.
3. (길이와 인자의 개수) $G$가 유한 가해군이고 $G$의 조성열의 길이가 $\ell$이라 하자.
   - (i) $p$가 소수이고 $|G| = p^r m$, $p \nmid m$이면, $G$의 조성열에서 원소가 $p$개인 인자의 개수는 $r$이다.
   - (ii) $p_1, \dots, p_k$($k \ge 1$)가 소수의 열이고 그 [[finite-product|유한 곱]]이 $|G|$이면 $\ell = k$이다. $|G| = 1$이면 $\ell = 0$이다.
4. (원소의 개수가 같은 가해군) $G$와 $G'$이 유한 가해군이고 $|G| = |G'|$이면 두 군의 조성인자는 개수까지 같다. 따라서 조성인자가 개수까지 같은 두 군이 동형이 아닐 수 있다. 예컨대 $(\mathbb{Z}_4, +)$와 $\mathbb{Z}_2 \times \mathbb{Z}_2$가 그렇고, $S_3$과 $(\mathbb{Z}_6, +)$가 그렇다.
5. ($p$-군) $p$가 소수이고 $G$가 $|G| = p^n$인 $p$-군이면, $G$의 조성열의 길이는 $n$이고, 모든 항이 $G$의 [[normal-subgroup|정규부분군]]인 조성열 $H_0, \dots, H_n$이 있다. 이때 $0 \le i \le n$인 모든 $i$에서 $|H_i| = p^i$이다.
:::

:::english
Solvable groups, simple groups and $p$-groups are as in the corresponding entries. Composition series are as in the entry on composition series; composition factors and "the same composition factors, counted with number" are as in the entry on the Jordan–Hölder theorem. Powers $p^r$ of a prime are as in the entry on prime powers and their divisors.

1. (Solvable simple groups) A simple group $S$ is solvable if and only if $S$ is finite and $|S|$ is a prime.
2. (Criterion by composition factors) Let $G$ be a group that has a composition series. $G$ is solvable if and only if every factor of a composition series of $G$ is finite with a prime number of elements. In this case $G$ is finite.
3. (Length and number of factors) Let $G$ be a finite solvable group whose composition series have length $\ell$.
   - (i) If $p$ is a prime and $|G| = p^r m$ with $p \nmid m$, then the number of factors with $p$ elements in a composition series of $G$ is $r$.
   - (ii) If $p_1, \dots, p_k$ ($k \ge 1$) is a sequence of primes whose finite product is $|G|$, then $\ell = k$. If $|G| = 1$, then $\ell = 0$.
4. (Solvable groups with the same number of elements) If $G$ and $G'$ are finite solvable groups with $|G| = |G'|$, then they have the same composition factors, counted with number. Hence two groups with the same composition factors, counted with number, need not be isomorphic. Examples are $(\mathbb{Z}_4, +)$ and $\mathbb{Z}_2 \times \mathbb{Z}_2$, and also $S_3$ and $(\mathbb{Z}_6, +)$.
5. ($p$-groups) If $p$ is a prime and $G$ is a $p$-group with $|G| = p^n$, then the composition series of $G$ have length $n$, and there is a composition series $H_0, \dots, H_n$ all of whose terms are normal subgroups of $G$. In this case $|H_i| = p^i$ for all $i$ with $0 \le i \le n$.
:::

## 직관

가해군은 아벨군인 층을 쌓은 군이고, 조성열은 단순군인 층을 쌓은 것입니다. 두 조건을 한 층에 함께 걸면 아벨군이면서 단순군인 층이 되고, 그런 군은 원소가 소수 개인 군뿐입니다. 그래서 조성열이 있는 가해군은 소수 크기의 층을 쌓은 군입니다.

층의 크기가 모두 소수이면, 층의 크기를 모두 곱한 것이 $|G|$이므로 층의 목록은 $|G|$의 소인수분해로 정해집니다. 원소가 소수 $p$개인 군은 모두 동형이니 층의 모양도 정해집니다. 그 결과 조성인자는 원소의 개수가 같은 유한 가해군끼리는 구별해 주지 못합니다. 층이 같아도 쌓는 방법이 다르면 다른 군이 됩니다. $\mathbb{Z}_4$와 $\mathbb{Z}_2 \times \mathbb{Z}_2$는 크기 $2$인 층 둘을 다르게 쌓은 것입니다.

(5)는 $p$-군이 더 고르게 쌓여 있음을 말합니다. 보통의 조성열에서는 항이 바로 다음 항에서만 정규입니다. $p$-군에서는 중심에 원소가 $p$개인 부분군이 있고, 중심의 부분군은 전체 군에서 정규입니다. 그것으로 나눈 몫도 $p$-군이므로 같은 일을 되풀이할 수 있습니다.

## 증명

:::idea
(1)에서는 가해열에서 $G$보다 처음으로 작아지는 자리를 본다. (3)은 $|G|$가 인자의 원소의 개수의 곱이라는 것과 유클리드 보조정리로 셈한다. (5)는 $n$에 대한 귀납으로, 중심에서 원소가 $p$개인 부분군을 잡아 몫군의 열을 그 위에 이어 붙인다.
:::

:::hint
(1)에서 $H_0, \dots, H_m$이 단순군 $S$의 가해열이면, $H_j = S$인 가장 작은 $j$에서 $H_{j-1}$은 무엇입니까?
:::

:::hint
(5)에서 $N$이 중심 $Z(G)$의 부분군이면 모든 $g \in G$, $x \in N$에서 $gxg^{-1} = x$입니다.
:::

:::proof
**(1)** $S$가 가해군이라 하고 가해열 $H_0, \dots, H_m$을 잡는다. $H_m = S$이므로 $H_j = S$인 가장 작은 $j$가 있고, $H_0 = \{e\} \ne S$이므로 $j \ge 1$이다. $H_{j-1}$은 $S$의 정규부분군이고 $S$가 아니므로 $\{e\}$이다. 따라서 $S/\{e\} = H_j/H_{j-1}$은 아벨군이고, [[first-isomorphism-theorem|제1 동형 정리]]의 (4)의 (i)과 [[group-isomorphism|군의 동형]]의 (3)의 (i)에 의해 $S$는 아벨군이다. 단순군의 (3)에 의해 $S$는 유한군이고 $|S|$는 소수이다. 거꾸로 $|S|$가 소수이면 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)에 의해 $S$는 순환군이고 따라서 아벨군이므로, [[solvable-group-examples|가해군의 예]]의 (1)에 의해 가해군이다.

**(2)** $C_0, \dots, C_\ell$이 $G$의 조성열이라 하자. $G$가 가해군이면 [[solvable-subgroups-and-images|가해군의 부분군과 준동형상]]의 (1)과 (4)에 의해 모든 $C_i$와 모든 인자 $C_i/C_{i-1}$이 가해군이고, 인자는 단순군이므로 (1)에 의해 원소가 소수 개이다. 거꾸로 모든 인자의 원소가 소수 개이면 (1)에서 본 것처럼 모든 인자가 아벨군이므로 $C_0, \dots, C_\ell$은 가해열이다. 이때 [[equivalent-subnormal-series|부분정규열의 세분과 동치]]의 (7)에 의해 $G$는 유한군이다. 조성열을 다르게 잡아도 이 논법은 그대로이다.

**(3)** $C_0, \dots, C_\ell$이 $G$의 조성열이고 $a_i = |C_i/C_{i-1}|$이라 하자. (2)에 의해 $a_i$는 모두 소수이다.

*(i).* $\ell = 0$이면 $G = \{e\}$이고 $r = 0$이므로 성립한다. $\ell \ge 1$이라 하자. 부분정규열의 세분과 동치의 (7)에 의해 $|G| = a_1 \cdots a_\ell$이다. $1 \le i \le \ell$인 $i$마다, $a_j = p$인 $j \in \{1, \dots, i\}$의 개수를 $s_i$라 할 때
$$a_1 \cdots a_i = p^{s_i} b_i, \qquad p \nmid b_i$$
인 자연수 $b_i$가 있음을 $i$에 대한 귀납으로 보인다. $i = 1$이면 $a_1 = p$일 때 $b_1 = 1$, $a_1 \ne p$일 때 $b_1 = a_1$이다. $p$는 다른 소수를 나누지 않으므로 뒤의 경우도 맞다. $i$에서 성립한다고 하자. $a_{i+1} = p$이면 $s_{i+1} = s_i + 1$이고 $b_{i+1} = b_i$로 둔다. $a_{i+1} \ne p$이면 $s_{i+1} = s_i$이고 $b_{i+1} = b_i a_{i+1}$로 두면, [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \nmid b_{i+1}$이다. $i = \ell$에서 $|G| = p^{s_\ell} b_\ell$이고, 소수의 거듭제곱과 그 약수의 (5)에 의해 이런 쌍은 하나뿐이므로 $s_\ell = r$이다.

*(ii).* $|G| = 1$이면 [[composition-series|조성열]]의 (2)에 의해 $\ell = 0$이다. $p_1 \cdots p_k = |G|$이고 $k \ge 1$이라 하자. (i)의 귀납은 $a_1, \dots, a_\ell$이 소수의 열이라는 것만 썼으므로 $p_1, \dots, p_k$에도 쓸 수 있다. 따라서 모든 소수 $p$에 대하여 $a_i = p$인 $i \in \{1, \dots, \ell\}$의 개수와 $p_j = p$인 $j \in \{1, \dots, k\}$의 개수는 모두 $r$로 같다. $A_i = \mathbb{Z}_{a_i}$, $B_j = \mathbb{Z}_{p_j}$로 두면, 두 군은 원소의 개수가 같을 때만 동형이므로 조르당–횔더 정리의 (5)의 조건이 성립한다. 따라서 $\{1, \dots, \ell\}$에서 $\{1, \dots, k\}$로의 전단사가 있고 $\ell = k$이다.

**(4)** $S$가 단순군이라 하자. $S$가 유한군이고 $|S|$가 소수이면, 인자가 $S$와 동형인 것은 정확히 원소가 $|S|$개일 때이다. 원소가 소수 $p$개인 군은 순환군이고, 원소의 개수가 같은 유한 순환군은 [[classification-of-cyclic-groups|순환군의 분류]]의 (4)에 의해 동형이기 때문이다. 따라서 (3)의 (i)에 의해 $S$와 동형인 인자의 개수는 $|G| = |G'|$으로 정해져 두 군에서 같다. $S$가 그렇지 않으면 (2)에 의해 두 군 모두에서 그 개수가 $0$이다.

$\mathbb{Z}_4$와 $\mathbb{Z}_2 \times \mathbb{Z}_2$는 원소가 $4$개인 아벨군이고, $S_3$과 $\mathbb{Z}_6$은 원소가 $6$개이며 가해군의 예의 (1)과 (2)에 의해 모두 가해군이다. $\mathbb{Z}_4$에서 $[1]$의 위수는 $4$이지만 $\mathbb{Z}_2 \times \mathbb{Z}_2$의 모든 원소 $x$에서 $x + x$는 항등원이므로 앞의 두 군은 동형이 아니다. $S_3$은 아벨군이 아니고 $\mathbb{Z}_6$은 아벨군이므로 뒤의 두 군도 동형이 아니다.

**(5)** 가해군의 예의 (4)에 의해 $G$는 유한 가해군이고, $n \ge 1$이면 $|G|$는 $p$가 $n$번 나오는 열의 곱이므로 (3)의 (ii)에 의해 조성열의 길이는 $n$이다. $n = 0$이면 길이가 $0$이다.

원하는 열이 있음을 $n$에 대한 귀납으로 보인다. $n = 0$이면 $H_0 = \{e\}$이다. $n \ge 1$이고 원소가 $p^{n-1}$개인 군에서 성립한다고 하자. [[center-of-p-group|p-군의 중심]]의 (1)에 의해 $p \mid |Z(G)|$이므로, [[cauchy-theorem|코시 정리]]의 (1)을 유한군 $Z(G)$에 쓰면 원소가 $p$개인 $Z(G)$의 부분군 $N$이 있다. $x \in N$이면 모든 $g \in G$에서 $gxg^{-1} = x \in N$이므로 $N$은 $G$의 정규부분군이다. p-군의 (6)에 의해 $|G/N| = p^{n-1}$이므로, 귀납 가정에 의해 $G/N$의 조성열 $S_0, \dots, S_{n-1}$로서 모든 $S_j$가 $G/N$의 정규부분군이고 $|S_j| = p^j$인 것이 있다.

$|N|$이 소수이므로 $\{e\}, N$은 $N$의 조성열이다. 조성열의 (5)의 (ii)로 두 열을 이어 붙이면 $H_0 = \{e\}$이고 $0 \le j \le n - 1$에서 $H_{j+1} = H_{S_j}$인 $G$의 길이 $n$인 조성열을 얻는다. 여기서 $H_{S_j} = \{g \in G : gN \in S_j\}$이다. [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (3)과 (5)에 의해 $H_{S_j}$는 $G$의 정규부분군이고, (4)에 의해 $|H_{S_j}| = p^j \cdot p = p^{j+1}$이다. $H_0$도 $G$의 정규부분군이다.

끝으로, 모든 항이 정규이든 아니든 길이 $n$인 조성열 $H_0, \dots, H_n$에서는 인자의 원소가 모두 $p$개이므로 $|H_0| = 1$에서 귀납으로 $|H_i| = p^i$이다.
:::

## 예시와 반례

:::example[원소가 24개인 가해군의 층]
$24 = 2 \cdot 2 \cdot 2 \cdot 3$이므로, 원소가 $24$개인 가해군의 조성열은 길이가 언제나 $4$이고 원소가 $2$개인 인자가 셋, $3$개인 인자가 하나입니다. $(\mathbb{Z}_{24}, +)$도 $S_4$도 그렇습니다. 인자가 놓이는 순서는 군과 조성열에 따라 달라질 수 있습니다.
:::

:::counterexample[원소의 개수는 같지만 조성인자가 다른 두 군]
(4)에서 두 군이 모두 가해군이라는 가정은 필요합니다. $A_5$와 $(\mathbb{Z}_{60}, +)$는 모두 원소가 $60$개입니다. $A_5$는 [[simplicity-of-alternating-group|교대군의 단순성]]의 (1)에 의해 단순군이므로 조성열의 길이가 $1$이고, $60 = 2 \cdot 2 \cdot 3 \cdot 5$이므로 $\mathbb{Z}_{60}$의 조성열의 길이는 $4$입니다.
:::

:::counterexample[조성열이 없는 가해군]
$(\mathbb{Z}, +)$는 아벨군이므로 가해군이지만, 조성열의 (6)에 의해 조성열이 없습니다. (2)에서 조성열이 있다고 가정한 까닭입니다. 가해열의 인자가 아벨군이라는 것만으로는 인자를 유한 번 더 쪼개어 단순군에 닿는다는 보장이 없습니다.
:::

## 확인 질문

:::check[원소가 $30$개인 가해군의 조성인자는 무엇인가?]
$30 = 2 \cdot 3 \cdot 5$이므로 (3)에 의해 조성열의 길이는 $3$이고, 원소가 $2$개, $3$개, $5$개인 인자가 하나씩 있습니다. 조성인자는 $\mathbb{Z}_2$, $\mathbb{Z}_3$, $\mathbb{Z}_5$와 동형인 군입니다.
:::

:::check[유한군 $G$의 조성열에 원소가 $60$개인 인자가 있으면 $G$는 가해군이 아닌가?]
그렇습니다. $60$은 소수가 아니므로 (2)의 조건이 깨집니다. 조성열을 다르게 잡아도 (2)의 판정은 달라지지 않으므로, 이런 인자를 하나 찾으면 충분합니다.
:::
