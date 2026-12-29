---
title: 조성열의 예
title_en: Examples of Composition Series
aliases: [순환군의 조성열, 대칭군의 조성열, 이면체군의 조성열, composition series of cyclic groups, composition series of the symmetric group, composition series of dihedral groups]
kind: proposition
field: group-theory
msc: ["20E15", "20D30", "20B30"]
level: undergrad
summary: "유한 순환군의 조성열은 원소의 개수를 소수의 곱으로 쓰는 차례와 하나씩 대응한다. 원소가 넷인 집합의 대칭군에는 조성열이 정확히 셋, 원소가 다섯 이상인 유한집합의 대칭군에는 하나뿐이다. 이면체군의 조성열을 만들고, 가해군이 아닌 군 가운데에도 조성인자가 같지만 동형이 아닌 두 군이 있음을 보인다."
requires: [injective-surjective-bijective, finite-set, number-of-elements-is-unique, prime-number, divisibility, finite-product, group, subgroup, normal-subgroup, quotient-group, group-isomorphism, first-isomorphism-theorem, lagrange-theorem, cyclic-subgroup, order-of-an-element, order-divides-group-order, subgroups-of-finite-cyclic-group, number-groups, external-direct-product, simple-group, symmetric-group, cycle-permutation, order-of-symmetric-group, alternating-group, a4-has-no-subgroup-of-order-6, normal-subgroups-of-symmetric-group, simplicity-of-alternating-group, dihedral-group, subgroups-of-dihedral-group, solvable-group, solvable-group-examples, equivalent-subnormal-series, composition-series, jordan-holder-theorem, composition-factors-of-solvable-groups]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.2절 Solvable Groups, Example 13.15 (p.163), Example 13.16 (p.163–164), 13.4 Exercises, 연습문제 4(a), (b), (d), (f), (g) (p.166), 연습문제 18 (p.166)"
    checked: original
    note: "출처 연습문제 4 는 ℤ₁₂, ℤ₄₈, D₄, S₄, Sₙ (n ≥ 5) 등의 조성열을 모두 찾게 한다. 이 항목의 (1)이 ℤ₁₂, (2)가 S₄, (3)이 Sₙ 의 답을 준다. Example 13.15 는 ℤ₆₀ 의 조성열 둘을, Example 13.16 은 n ≥ 5 에서 Sₙ ⊃ Aₙ ⊃ {(1)} 이 조성열임을 적는다. (3)은 그것이 하나뿐이라는 것까지 진술한다. 연습문제 18 은 순환 p-군의 두 부분군 가운데 하나가 다른 하나에 포함됨을 보이게 하고, ℤ_{p³} 의 조성열을 묻는 확인 질문이 그 경우이다."
  - ref: macdonald-modern-algebra
    loc: "Solvable Groups (*), 소절 Composition Series, 순환군과 이면체군의 예, source/main.ptx:8663–8680; S₄ 와 S₅ 의 예, 8698–8732; 소절 끝의 설명, 8734–8739"
    checked: original
    note: "출처는 순환군의 조성열을 원소의 개수의 소인수분해 하나에서 만들고, 이면체군의 조성열을 회전 전체의 부분군의 조성열에 D 를 붙여 만든다. 이 항목 (4)의 열이 뒤의 것과 같다. S₄ 의 조성열과 조성인자, S₅ 의 조성인자 ℤ/2, A₅ 도 출처에 있다. 이면체군과 순환군의 조성인자가 같다는 것은 출처의 끝 설명에 있다."
  - ref: kit-abstract-algebra
    loc: "Composition Series, ℤ₁₂ 의 예와 D₆ 의 예, book/part1/composition-series.tex:116–148; S₄ 의 문제, 423–426; D₆ 의 조성인자의 예, 372–394"
    checked: original
    note: "출처는 ℤ₁₂ 의 조성열 셋과, 동형을 무시하고 본 D₆ 의 조성열 셋을 적는다. 예시 '원소가 12개인 이면체군의 조성열'은 같은 군을 부분군으로 센 것이고, 출처가 D₃ 자리에 올 수 있다고 적은 두 부분군을 따로 세면 넷이 된다. S₄ 의 조성열이 동형을 무시하면 하나뿐이라는 것은 출처의 문제이고, 힌트는 A₄ 의 원소의 위수와 지표가 2인 부분군을 보라는 것이다. 372–394줄은 D₆ 의 세 조성열의 인자를 차례로 적고, 조르당–횔더 정리로 D₆ 을 원소가 6개인 두 부분군으로 나눈 몫군이 동형임을 말한다."
  - ref: chen-napkin
    loc: "Find all groups 장, (Optional) Simple groups and Jordan–Hölder 절, Example [Fundamental theorem of arithmetic when n = 12], tex/H113/sylow.tex:241–254"
    checked: original
    note: "출처는 원소가 12개인 순환군의 조성열 셋과 그 인자를 적고 12 = 2² · 3 과 맞춘다. (1)의 끝 문장과 예시 '원소가 12개인 순환군의 조성열 셋'이 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[composition-series|조성열]]은 그 항목의 것이고, 인자는 [[equivalent-subnormal-series|부분정규열의 세분과 동치]], "조성인자가 개수까지 같다"는 [[jordan-holder-theorem|조르당–횔더 정리]]의 것이다. $S_X$는 [[symmetric-group|대칭군]], $A_X$와 $A_4$의 부분군 $V$는 [[alternating-group|교대군]]의 것과 그 (6)의 것이고, $D_n$, $r$, $s$는 [[dihedral-group|이면체군]]의 것이다. 항등치환을 $i$로 쓴다.

1. (순환군) $G$가 유한한 [[cyclic-subgroup|순환군]]이고 $n = |G| \ge 2$라 하자. $G$의 조성열 $H_0, \dots, H_k$에 소수의 열 $|H_1/H_0|, \dots, |H_k/H_{k-1}|$을 대응시키는 함수는, $G$의 조성열 전체의 집합에서 [[finite-product|유한 곱]]이 $n$인 소수의 열($k \ge 1$) 전체의 집합으로의 [[injective-surjective-bijective|전단사]]이다. 예컨대 $(\mathbb{Z}_{12}, +)$의 조성열은 정확히 셋이고, 열 $2, 2, 3$과 $2, 3, 2$와 $3, 2, 2$에 대응한다.
2. ($S_4$) $S_4$의 조성열은 정확히 셋이다. $d$가 $(1\ 2)(3\ 4)$, $(1\ 3)(2\ 4)$, $(1\ 4)(2\ 3)$ 가운데 하나일 때의
   $$\{i\},\ \{i, d\},\ V,\ A_4,\ S_4$$
   이고, 인자의 원소의 개수는 차례로 $2, 2, 3, 2$이다.
3. ($S_n$, $n \ge 5$) $X$가 [[finite-set|유한집합]]이고 $|X| \ge 5$이면 $S_X$의 조성열은 $\{i\}, A_X, S_X$ 하나뿐이다. 특히 $n \ge 5$인 정수 $n$에 대하여 $S_n$의 조성열은 $\{i\}, A_n, S_n$ 하나뿐이다.
4. ($D_n$) $n \ge 3$이고 $p_1, \dots, p_k$가 유한 곱이 $n$인 소수의 열이라 하자. $0 \le j \le k$에서 $H_j$를 $\langle r \rangle$의 원소가 $p_1 \cdots p_j$개인 하나뿐인 부분군($j = 0$이면 $\{e\}$)으로, $H_{k+1} = D_n$으로 두면 $H_0, \dots, H_{k+1}$은 $D_n$의 조성열이고, 인자의 원소의 개수는 차례로 $p_1, \dots, p_k, 2$이다. $D_n$과 $(\mathbb{Z}_{2n}, +)$는 조성인자가 개수까지 같지만 동형이 아니다.
5. (가해군이 아닌 예) $A_5 \times \mathbb{Z}_2$와 $S_5$는 조성인자가 개수까지 같지만 동형이 아니고, 둘 다 [[solvable-group|가해군]]이 아니다. 여기서 $A_5 \times \mathbb{Z}_2$는 $A_5$와 $(\mathbb{Z}_2, +)$의 [[external-direct-product|직곱]]이다.
:::

:::english
Composition series are as in that entry, factors are as in the entry on refinement and equivalence of subnormal series, and "the same composition factors, counted with number" is as in the entry on the Jordan–Hölder theorem. $S_X$ is the symmetric group, $A_X$ and the subgroup $V$ of $A_4$ are as in the entry on alternating groups and its (6), and $D_n$, $r$, $s$ are as in the entry on dihedral groups. We write $i$ for the identity permutation.

1. (Cyclic groups) Let $G$ be a finite cyclic group with $n = |G| \ge 2$. The function sending a composition series $H_0, \dots, H_k$ of $G$ to the sequence of primes $|H_1/H_0|, \dots, |H_k/H_{k-1}|$ is a bijection from the set of all composition series of $G$ to the set of all sequences of primes ($k \ge 1$) whose finite product is $n$. For example, $(\mathbb{Z}_{12}, +)$ has exactly three composition series, corresponding to the sequences $2, 2, 3$ and $2, 3, 2$ and $3, 2, 2$.
2. ($S_4$) $S_4$ has exactly three composition series. They are $\{i\}, \{i, d\}, V, A_4, S_4$, where $d$ is one of $(1\ 2)(3\ 4)$, $(1\ 3)(2\ 4)$, $(1\ 4)(2\ 3)$, and the numbers of elements of the factors are $2, 2, 3, 2$ in order.
3. ($S_n$, $n \ge 5$) If $X$ is a finite set with $|X| \ge 5$, the only composition series of $S_X$ is $\{i\}, A_X, S_X$. In particular, for an integer $n \ge 5$ the only composition series of $S_n$ is $\{i\}, A_n, S_n$.
4. ($D_n$) Let $n \ge 3$ and let $p_1, \dots, p_k$ be a sequence of primes whose finite product is $n$. For $0 \le j \le k$ let $H_j$ be the unique subgroup of $\langle r \rangle$ with $p_1 \cdots p_j$ elements ($\{e\}$ if $j = 0$), and let $H_{k+1} = D_n$. Then $H_0, \dots, H_{k+1}$ is a composition series of $D_n$, and the numbers of elements of its factors are $p_1, \dots, p_k, 2$ in order. $D_n$ and $(\mathbb{Z}_{2n}, +)$ have the same composition factors, counted with number, but are not isomorphic.
5. (Non-solvable examples) $A_5 \times \mathbb{Z}_2$ and $S_5$ have the same composition factors, counted with number, but are not isomorphic, and neither of them is solvable. Here $A_5 \times \mathbb{Z}_2$ is the direct product of $A_5$ and $(\mathbb{Z}_2, +)$.
:::

## 직관

순환군에는 약수마다 부분군이 하나씩 있으므로, 조성열은 $1$에서 $n$까지 소수를 하나씩 곱해 올라가는 길입니다. $12$라면 $1, 2, 4, 12$로 갈 수도 있고 $1, 2, 6, 12$나 $1, 3, 6, 12$로 갈 수도 있습니다. 길이 달라도 곱한 소수의 목록은 같다는 것이 이 경우의 조르당–횔더 정리입니다. 산술의 기본 정리가 말하는 소인수분해의 유일성과 들어맞습니다.

순환군에서는 길이 많지만, 정규부분군이 적은 군에서는 길도 적습니다. $S_4$에서는 위에서 내려오는 길이 $A_4$, $V$까지 외길이고 $V$ 안에서만 셋으로 갈라집니다. $n \ge 5$이면 $A_n$이 단순군이므로 길이 하나뿐입니다.

(4)와 (5)는 조성인자가 군을 정하지 못한다는 것을 보여 줍니다. (4)는 회전 층 위에 원소가 $2$개인 층을 얹을 때, 반사가 회전을 뒤집게 얹으면 $D_n$이 되고 뒤집지 않게 얹으면 순환군이 될 수 있음을 말합니다. (5)는 같은 일이 단순군 $A_5$와 $\mathbb{Z}_2$를 쌓을 때도 일어남을 보입니다.

## 증명

:::idea
(1)은 순환군의 부분군이 원소의 개수로 정해진다는 것이다. (2)와 (3)은 위에서부터 내려오며, 조성열의 마지막에서 둘째 항이 될 수 있는 정규부분군을 찾는다. (5)는 정규부분군과 몫군에서 인자의 개수를 더한다.
:::

:::hint
(2)에서 $S_4$는 가해군이므로 인자의 원소는 소수 개입니다. $S_4$의 정규부분군으로서 몫군의 원소가 소수 개인 것은 무엇입니까? 호환과 길이 $3$인 순환치환이 몫군에서 어디로 가는지 보십시오.
:::

:::hint
(5)에서 $S_5$의 정규부분군은 셋뿐입니다. $A_5 \times \mathbb{Z}_2$에는 원소가 $2$개인 정규부분군이 있습니까?
:::

:::proof
**(1)** $G$는 아벨군이므로 가해군이고, [[composition-factors-of-solvable-groups|가해군의 조성인자]]의 (2)에 의해 조성열의 인자의 원소는 소수 개이다. $n \ge 2$이므로 길이 $k$는 $1$ 이상이고, [[equivalent-subnormal-series|부분정규열의 세분과 동치]]의 (7)에 의해 그 곱은 $n$이다. 따라서 진술의 함수가 정해진다.

*단사.* $H_0, \dots, H_k$에 $p_1, \dots, p_k$가 대응하면, 같은 항목의 (7)을 군 $H_j$의 부분정규열 $H_0, \dots, H_j$에 써서 $1 \le j \le k$에서 $|H_j| = p_1 \cdots p_j$이다. [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (2)에 의해 $H_j$는 이 수로 정해진다.

*전사.* $p_1, \dots, p_k$가 곱이 $n$인 소수의 열이라 하자. $d_0 = 1$, $d_j = p_1 \cdots p_j$로 두면 $d_j = d_{j-1}p_j$이고 $d_j \mid n$이다($d_1 = p_1 = d_0p_1$). $H_j$를 원소가 $d_j$개인 $G$의 부분군으로 잡으면 유한 순환군의 부분군의 (3)에 의해 $H_{j-1} \subseteq H_j$이고, $G$가 아벨군이므로 정규부분군이다. $H_0 = \{e\}$, $H_k = G$이고 [[quotient-group|몫군]]의 (5)에 의해 $|H_j/H_{j-1}| = p_j$가 소수이므로 [[simple-group|단순군]]의 (2)에 의해 인자는 단순군이다.

곱이 $12$인 소수의 열을 찾자. $12 = 2 \cdot 2 \cdot 3$이므로 가해군의 조성인자의 (3)을 $\mathbb{Z}_{12}$에 쓰면 그런 열의 길이는 $3$이고 $2$가 둘, $3$이 하나이다. $3$이 놓일 자리는 셋이다.

**(2)** 먼저 진술의 열이 조성열임을 보인다. $\{i, d\}$는 $d^2 = i$이므로 부분군이고, $V$는 원소가 $4$개이며 $D = V - \{i\}$의 서로 다른 두 원소의 곱이 어느 순서로든 나머지 한 원소이므로 아벨군이다. 따라서 $\{i, d\}$는 $V$의 정규부분군이다. [[solvable-group-examples|가해군의 예]]의 (3)에 의해 $V$는 $A_4$의, $A_4$는 $S_4$의 정규부분군이다. 원소의 개수가 $1, 2, 4, 12, 24$이므로 인자의 원소는 $2, 2, 3, 2$개이고 모두 단순군이다.

$H_0, \dots, H_m$이 $S_4$의 조성열이라 하자. $|S_4| = 24 = 2 \cdot 2 \cdot 2 \cdot 3$이고 $S_4$는 가해군이므로 가해군의 조성인자의 (3)에 의해 $m = 4$이고 인자의 원소는 $2$개이거나 $3$개이다.

*$H_3 = A_4$이다.* $q = |S_4/H_3|$는 $2$이거나 $3$이다. $q = 3$이라 하자. $\tau$가 호환이면 $\tau^2 = i$이므로 몫군에서 $\tau H_3$의 위수는 $2$를 나누고, [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $3$도 나누므로 $1$이다. 곧 모든 호환이 $H_3$에 속하고, $(1\ 2)(1\ 3)$도 $H_3$에 속한다. 이 원소는 $1$을 $3$으로, $3$을 $2$로, $2$를 $1$로 보내는 순환치환 $(1\ 3\ 2)$여서 위수가 $3$인데, $|H_3| = 8$이므로 모순이다. 따라서 $q = 2$이고 $|H_3| = 12$이다. [[a4-has-no-subgroup-of-order-6|A₄에는 원소가 6개인 부분군이 없다]]의 (1)에 의해 $H_3$은 모든 원소의 제곱을 품는다. $\sigma$가 길이 $3$인 순환치환이면 $\sigma = \sigma^4 = (\sigma^2)^2 \in H_3$이다. 그러므로 $H_3 \cap A_4$는 $i$와 길이 $3$인 순환치환 여덟 개를 품는 $A_4$의 부분군이고, 원소의 개수가 $12$의 약수이면서 $9$ 이상이므로 $12$이다. 따라서 $H_3 \cap A_4 = A_4 = H_3$이다.

*$H_2 = V$이다.* $|H_2|$는 $6$이거나 $4$이고, 같은 항목의 (2)에 의해 $A_4$에는 원소가 $6$개인 부분군이 없으므로 $|H_2| = 4$이다. $H_2$의 원소의 위수는 $4$를 나누므로 위수가 $3$인 원소는 없고, 교대군의 (5)에 의해 $H_2 \subseteq V$이다. 원소의 개수가 같으므로 $H_2 = V$이다.

*$H_1$.* $H_1$은 $V$의 부분군이고 인자 $H_2/H_1$의 원소가 $2$개이거나 $3$개인데 $|V| = 4$이므로 $|H_1| = 2$이다. 따라서 $H_1 = \{i, d\}$($d \in D$)이다. $D$의 원소가 셋이므로 조성열은 셋이다.

**(3)** [[normal-subgroups-of-symmetric-group|대칭군의 정규부분군]]의 (1)에 의해 $S_X$의 정규부분군은 서로 다른 셋 $\{i\}$, $A_X$, $S_X$뿐이고, [[simplicity-of-alternating-group|교대군의 단순성]]의 (1)에 의해 $A_X$는 단순군이다. 교대군의 (2)에 의해 $|S_X/A_X| = 2$이므로 $\{i\}, A_X, S_X$는 조성열이다.

$H_0, \dots, H_m$이 $S_X$의 조성열이면 조르당–횔더 정리의 (1)에 의해 $m = 2$이다. $H_1$은 $S_X$의 정규부분군이고 조성열에 되풀이가 없으므로 $H_1 \ne \{i\}$, $H_1 \ne S_X$이다. 따라서 $H_1 = A_X$이다.

**(4)** $\langle r \rangle$은 원소가 $n$개인 순환군이므로 (1)의 증명에 의해 $H_0, \dots, H_k$는 $\langle r \rangle$의 조성열이고 $H_k = \langle r \rangle$이다. [[subgroups-of-dihedral-group|이면체군의 부분군]]의 (1)에 의해 $\langle r \rangle$은 $D_n$의 정규부분군이고 몫군의 원소가 $2$개이므로 $H_0, \dots, H_{k+1}$은 $D_n$의 조성열이다. 같은 항목의 (5)에 의해 $D_n$은 가해군이고 $|D_n| = 2n = |\mathbb{Z}_{2n}|$이므로, 가해군의 조성인자의 (4)에 의해 두 군의 조성인자는 개수까지 같다. 이면체군의 (7)에 의해 $D_n$은 아벨군이 아니므로 두 군은 동형이 아니다.

**(5)** $G = A_5 \times \mathbb{Z}_2$로 두자. 직곱의 (4)에 의해 $N = A_5 \times \{[0]\}$은 $A_5$와 동형인 $G$의 정규부분군이고, 둘째 성분을 주는 사영의 핵이므로 [[first-isomorphism-theorem|제1 동형 정리]]에 의해 $G/N \cong \mathbb{Z}_2$이다. $S_5$에서는 $A_5$가 정규부분군이고 $S_5/A_5$는 원소가 $2$개인 군이므로 $\mathbb{Z}_2$와 동형이다. 단순군 $S$에 대하여 조르당–횔더 정리의 (4)의 (i)과 (ii)를 두 군에 쓰면, $S$와 동형인 인자의 개수는 두 군 모두에서 $A_5$에서의 개수와 $\mathbb{Z}_2$에서의 개수의 합이다. 따라서 조성인자가 개수까지 같다.

직곱의 (4)에 의해 $\{i\} \times \mathbb{Z}_2$는 원소가 $2$개인 $G$의 정규부분군이다. (3)에서 쓴 것처럼 $S_5$의 정규부분군은 $\{i\}$, $A_5$, $S_5$뿐이고 원소의 개수는 $1$, $60$, $120$이다. 동형사상은 정규부분군을 원소의 개수가 같은 정규부분군으로 보내므로 $G$와 $S_5$는 동형이 아니다. 두 군의 조성열에는 원소가 $60$개인 인자가 있고 $60$은 소수가 아니므로, 가해군의 조성인자의 (2)에 의해 둘 다 가해군이 아니다.
:::

## 예시와 반례

:::example[원소가 12개인 순환군의 조성열 셋]
$(\mathbb{Z}_{12}, +)$에서 세 조성열을 원소로 적으면 가운데 두 항은 다음과 같습니다.
$$
\begin{gathered}
\{[0], [6]\} \subseteq \langle [3] \rangle, \\
\{[0], [6]\} \subseteq \langle [2] \rangle, \\
\{[0], [4], [8]\} \subseteq \langle [2] \rangle
\end{gathered}
$$
$\langle [3] \rangle = \{[0], [3], [6], [9]\}$이고 $\langle [2] \rangle = \{[0], [2], [4], [6], [8], [10]\}$입니다. 인자의 원소의 개수는 차례로 $2, 2, 3$과 $2, 3, 2$와 $3, 2, 2$입니다.
:::

:::example[원소가 12개인 이면체군의 조성열]
$D_6$에서 $6 = 2 \cdot 3 = 3 \cdot 2$이므로 (4)는 조성열 둘을 줍니다. 이 밖에도 조성열이 있습니다. [[subgroups-of-dihedral-group|이면체군의 부분군]]의 (4)에 의해 $\langle r^2 \rangle \cup \langle r^2 \rangle s$와 $\langle r^2 \rangle \cup \langle r^2 \rangle (rs)$는 원소가 $6$개인 정규부분군이고, $\langle r^2 \rangle$을 원소가 $3$개인 정규부분군으로 갖습니다. 그래서 $\{e\}, \langle r^2 \rangle$ 다음에 이 둘 가운데 하나를 놓고 $D_6$으로 끝내는 조성열이 둘 더 있습니다. (4)는 조성열을 모두 적은 것이 아닙니다.
:::

:::counterexample[S₄의 조성열 가운데 항이 모두 정규부분군인 것]
그런 조성열은 없습니다. (2)의 세 조성열은 모두 $\{i, d\}$를 항으로 갖습니다. $\{i, d\}$가 $S_4$의 정규부분군이면 모든 $\sigma \in S_4$에서 $\sigma d \sigma^{-1} = d$여야 하는데, 예컨대 $d = (1\ 2)(3\ 4)$이고 $\sigma = (2\ 3)$이면 $\sigma d \sigma^{-1} = (1\ 3)(2\ 4) \ne d$입니다. $d = (1\ 3)(2\ 4)$이면 같은 $\sigma$가 $(1\ 2)(3\ 4)$를, $d = (1\ 4)(2\ 3)$이면 $\sigma = (1\ 2)$가 $(2\ 4)(1\ 3)$을 줍니다.
:::

## 확인 질문

:::check[$p$가 소수일 때 $(\mathbb{Z}_{p^3}, +)$의 조성열은 몇 개인가?]
하나입니다. 곱이 $p^3$인 소수의 열은 $p, p, p$뿐이므로 (1)에 의해 조성열도 하나뿐입니다. 항은 원소가 $1$, $p$, $p^2$, $p^3$개인 부분군입니다.
:::

:::check[$S_4$에도 조성열이 하나뿐이라고 할 수 있는가?]
부분군으로 보면 셋입니다. 다만 세 조성열에서 달라지는 것은 $\{i, d\}$ 하나이고, 이 항들은 모두 원소가 $2$개인 군이라 서로 동형입니다. 항을 동형인 것끼리 구별하지 않으면 한 가지로 보입니다.
:::
