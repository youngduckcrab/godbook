---
title: 부분정규열의 세분과 동치
title_en: Refinement and Equivalence of Subnormal Series
aliases: [부분정규열의 세분, 부분정규열의 인자, 부분정규열의 동치, 되풀이 없는 부분정규열, refinement of a subnormal series, equivalent subnormal series, isomorphic subnormal series, factor group of a series]
kind: definition
field: group-theory
msc: ["20E15", "20D30"]
level: undergrad
summary: "부분정규열에서 이웃한 두 항의 몫군을 인자라 한다. 한 열의 항이 모두 다른 열의 항이면 뒤의 열을 앞의 열의 세분이라 하고, 두 열의 인자를 전단사로 짝지어 동형이 되게 할 수 있으면 두 열이 동치라 한다. 이웃한 항이 같은 자리를 빼도 동치는 유지된다."
requires: [function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, well-ordering-principle, function-composition, inverse-function, mathematical-induction, finite-product, group, subgroup, normal-subgroup, left-coset, quotient-group, group-homomorphism, homomorphism-through-a-quotient, group-isomorphism, order-of-symmetric-group, solvable-group, subgroups-of-finite-cyclic-group, number-groups, subgroup-examples, classification-of-cyclic-groups, cyclic-subgroup]
sources:
  - ref: judson-abstract-algebra
    loc: "13.2절 Solvable Groups, 세분의 정의(번호 없음, p.163), Example 13.13 (p.163), 동형인 열의 정의(번호 없음, p.163), Example 13.14 (p.163)"
    checked: original
    note: "출처는 {Kⱼ} 가 {Hᵢ} 의 세분이라는 것을 'each Hᵢ is one of the Kⱼ' 로 정하고, 이 항목의 정의도 같다. 출처는 인자들의 모임 사이에 일대일 대응이 있는 두 열을 'isomorphic' 이라 부르며, 그 문장에는 대응하는 인자가 동형이라는 말이 적혀 있지 않지만 이어지는 Example 13.14 는 인자를 동형인 것끼리 짝짓는다. 이 항목은 군의 동형과 낱말이 겹치지 않도록 '동치'라 한다. 예시 '정수의 덧셈군의 열과 그 세분'은 출처 Example 13.13(ℤ 의 배수로 만든 열과 그 세분)과 같은 종류이고, 예시 '원소가 12개인 순환군의 동치인 두 열'은 출처 Example 13.14(ℤ₆₀ 의 두 열)와 같은 발상이다."
  - ref: kit-abstract-algebra
    loc: "Composition Series, 세분의 정의(번호 없음), book/part1/composition-series.tex:265–272; 슈라이어 세분 정리 증명의 끝부분, book/part1/composition-series.tex:353–356"
    checked: original
    note: "출처는 세분을 'every Hᵢ appears in 𝒦' 로 정한다. 출처의 증명은 같은 항이 이어지는 자리를 빼면 길이가 같고 인자가 동형인 두 세분이 남는다고 한 문장으로 적는다('Eliminating redundancies in both'). 이 항목의 (5)와 (6)은 그 단계를 따로 진술하고 증명한 것이다."
  - ref: mathlib4-group-theory
    loc: "Mathlib/Order/JordanHolder.lean:268 (Equivalent), 276–288 (refl, symm, trans), 354 (length_eq)"
    checked: original
    note: "출처의 Equivalent 는 조성열 사이에서, 첨자의 전단사가 있어 대응하는 구간이 관계 Iso 로 이어진다는 것이다. 이 항목의 동치는 같은 꼴을 부분정규열과 몫군의 동형으로 적은 것이고, (3)은 출처의 refl, symm, trans, length_eq 에 대응한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. 부분군의 열과 그 길이, 부분정규열은 [[solvable-group|가해군]]의 것이다. 그 정의에서는 이웃한 두 항이 같아도 되고, 길이가 $0$이어도 된다. 정규부분군과 몫군은 [[normal-subgroup|정규부분군]]과 [[quotient-group|몫군]], 동형 $\cong$은 [[group-isomorphism|군의 동형]]의 것이다. 아래에서 $H$는 $G$의 길이 $m$인 부분정규열 $H_0, \dots, H_m$이고, $K$는 $G$의 길이 $n$인 부분정규열 $K_0, \dots, K_n$이다.

**항과 인자.** $H_0, \dots, H_m$을 $H$의 **항**(term)이라 한다. $1 \le i \le m$인 정수 $i$에 대하여 몫군 $H_i/H_{i-1}$을 $H$의 $i$번째 **인자**(factor)라 한다. 길이가 $0$인 열에는 인자가 없다.

**세분.** $K$가 $H$의 **세분**(refinement)인 것은 정확히 $H$의 모든 항이 $K$의 항일 때, 곧 각 $i \in \{0, \dots, m\}$에 대하여 $K_j = H_i$인 $j \in \{0, \dots, n\}$이 있을 때이다.

**동치.** $H$와 $K$가 **동치**(equivalent)인 것은 정확히 [[injective-surjective-bijective|전단사]] $\beta : \{1, \dots, m\} \to \{1, \dots, n\}$이 있어 모든 $i \in \{1, \dots, m\}$에서
$$H_i/H_{i-1} \cong K_{\beta(i)}/K_{\beta(i)-1}$$
일 때이다.

**되풀이 없는 열.** $1 \le i \le m$인 모든 정수 $i$에서 $H_i \ne H_{i-1}$이면 $H$에 **되풀이가 없다**고 하고 $H$를 되풀이 없는 부분정규열이라 한다.

다음이 성립한다.

1. (원소가 하나인 인자) $1 \le i \le m$이면, $H_i/H_{i-1}$의 원소가 하나뿐인 것은 정확히 $H_i = H_{i-1}$일 때이다.
2. (세분의 성질) $H$는 $H$의 세분이고, 세분의 세분은 세분이다. $K$가 $H$의 세분인 것은 정확히 함수 $u : \{0, \dots, m\} \to \{0, \dots, n\}$으로서 $i \le i'$이면 $u(i) \le u(i')$이고 모든 $i$에서 $K_{u(i)} = H_i$인 것이 있을 때이다.
3. (동치의 성질) $H$는 $H$와 동치이다. $H$와 $K$가 동치이면 $K$와 $H$가 동치이고 $m = n$이다. $H$와 $K$가 동치이고 $K$와 부분정규열 $L$이 동치이면 $H$와 $L$이 동치이다. 여기서 $K$와 $L$은 $G$가 아닌 다른 군의 부분정규열이어도 된다.
4. (되풀이 없는 열의 길이) $H$와 $K$에 되풀이가 없고 $K$가 $H$의 세분이면 $m \le n$이고, $m = n$이면 $H$와 $K$는 같은 열이다. 특히 되풀이 없는 두 부분정규열의 항의 집합이 같으면 두 열은 같은 열이다.
5. (되풀이 빼기) $K$와 항의 집합이 같은 되풀이 없는 부분정규열이 정확히 하나 있다. 이것을 $K^{\flat}$로 쓴다. $J = \{j \in \{1, \dots, n\} : K_j \ne K_{j-1}\}$이고 $r = |J|$이면 $K^{\flat}$의 길이는 $r$이고, 전단사 $c : J \to \{1, \dots, r\}$로서 모든 $j \in J$에서
   $$
   K^{\flat}_{c(j)} = K_j, \qquad K^{\flat}_{c(j)-1} = K_{j-1}
   $$
   인 것이 있다. $K$와 $K^{\flat}$는 서로의 세분이고, $K$에 되풀이가 없으면 $K^{\flat} = K$이다.
6. (동치와 되풀이 빼기) $H$와 $K$가 동치이면 $H^{\flat}$와 $K^{\flat}$도 동치이다. (3)처럼 두 열은 서로 다른 군의 부분정규열이어도 된다.
7. (원소의 개수) $G$가 유한군인 것은 정확히 $H$의 모든 인자가 유한군일 때이다. $G$가 유한군이고 $m \ge 1$이면 $|G|$는 $i$번째 항이 $|H_i/H_{i-1}|$인 길이 $m$인 열의 [[finite-product|유한 곱]]이다. $m = 0$이면 $|G| = 1$이다.
8. (원소가 하나인 군) $G = \{e\}$이면 $G$의 되풀이 없는 부분정규열은 $H_0 = \{e\}$인 길이 $0$인 열 하나뿐이다. $G \ne \{e\}$이면 $G$의 부분정규열의 길이는 모두 $1$ 이상이다.
9. (동형사상으로 옮기기) $G'$이 군이고 $\varphi : G \to G'$이 동형사상이면, $\varphi(H_0), \dots, \varphi(H_m)$은 $G'$의 부분정규열이고 $1 \le i \le m$인 모든 $i$에서 $H_i/H_{i-1} \cong \varphi(H_i)/\varphi(H_{i-1})$이다.
:::

:::english
Let $G$ be a group with identity $e$. Sequences of subgroups, their length, and subnormal series are as in the entry on solvable groups. In that definition neighbouring terms may be equal, and the length may be $0$. Normal subgroups, quotient groups and isomorphism $\cong$ are as in the corresponding entries. Below, $H$ is a subnormal series $H_0, \dots, H_m$ of $G$ of length $m$, and $K$ is a subnormal series $K_0, \dots, K_n$ of $G$ of length $n$.

**Terms and factors.** We call $H_0, \dots, H_m$ the **terms** of $H$. For an integer $i$ with $1 \le i \le m$, the quotient group $H_i/H_{i-1}$ is called the $i$-th **factor** of $H$. A series of length $0$ has no factors.

**Refinement.** $K$ is a **refinement** of $H$ exactly when every term of $H$ is a term of $K$, that is, when for each $i \in \{0, \dots, m\}$ there is $j \in \{0, \dots, n\}$ with $K_j = H_i$.

**Equivalence.** $H$ and $K$ are **equivalent** exactly when there is a bijection $\beta : \{1, \dots, m\} \to \{1, \dots, n\}$ such that $H_i/H_{i-1} \cong K_{\beta(i)}/K_{\beta(i)-1}$ for all $i \in \{1, \dots, m\}$.

**Series without repetition.** If $H_i \ne H_{i-1}$ for every integer $i$ with $1 \le i \le m$, we say that $H$ has **no repetition**.

The following hold.

1. (Factors with one element) For $1 \le i \le m$, the factor $H_i/H_{i-1}$ has exactly one element if and only if $H_i = H_{i-1}$.
2. (Properties of refinement) $H$ is a refinement of $H$, and a refinement of a refinement is a refinement. $K$ is a refinement of $H$ if and only if there is a function $u : \{0, \dots, m\} \to \{0, \dots, n\}$ such that $i \le i'$ implies $u(i) \le u(i')$ and $K_{u(i)} = H_i$ for all $i$.
3. (Properties of equivalence) $H$ is equivalent to $H$. If $H$ and $K$ are equivalent, then $K$ and $H$ are equivalent and $m = n$. If $H$ and $K$ are equivalent and $K$ and a subnormal series $L$ are equivalent, then $H$ and $L$ are equivalent. Here $K$ and $L$ may be subnormal series of groups other than $G$.
4. (Lengths of series without repetition) If $H$ and $K$ have no repetition and $K$ is a refinement of $H$, then $m \le n$, and if $m = n$ then $H$ and $K$ are the same series. In particular, two subnormal series without repetition having the same set of terms are the same series.
5. (Removing repetitions) There is exactly one subnormal series without repetition having the same set of terms as $K$. We write it $K^{\flat}$. If $J = \{j \in \{1, \dots, n\} : K_j \ne K_{j-1}\}$ and $r = |J|$, then $K^{\flat}$ has length $r$, and there is a bijection $c : J \to \{1, \dots, r\}$ such that $K^{\flat}_{c(j)} = K_j$ and $K^{\flat}_{c(j)-1} = K_{j-1}$ for all $j \in J$. $K$ and $K^{\flat}$ are refinements of each other, and if $K$ has no repetition then $K^{\flat} = K$.
6. (Equivalence and removing repetitions) If $H$ and $K$ are equivalent, then $H^{\flat}$ and $K^{\flat}$ are equivalent. As in (3), the two series may be subnormal series of different groups.
7. (Number of elements) $G$ is finite if and only if all factors of $H$ are finite. If $G$ is finite and $m \ge 1$, then $|G|$ is the finite product of the sequence of length $m$ whose $i$-th term is $|H_i/H_{i-1}|$. If $m = 0$, then $|G| = 1$.
8. (The group with one element) If $G = \{e\}$, then the only subnormal series of $G$ without repetition is the series of length $0$ with $H_0 = \{e\}$. If $G \ne \{e\}$, then every subnormal series of $G$ has length at least $1$.
9. (Transport by an isomorphism) If $G'$ is a group and $\varphi : G \to G'$ is an isomorphism, then $\varphi(H_0), \dots, \varphi(H_m)$ is a subnormal series of $G'$, and $H_i/H_{i-1} \cong \varphi(H_i)/\varphi(H_{i-1})$ for all $i$ with $1 \le i \le m$.
:::

## 직관

부분정규열은 $\{e\}$에서 $G$까지 놓은 계단입니다. 인자 $H_i/H_{i-1}$은 $i$번째 계단에서 새로 얹은 몫입니다. 세분은 이미 있는 디딤판을 그대로 두고 사이에 디딤판을 더 놓는 일이고, 동치는 두 계단에서 계단 하나하나의 모양을 견주어 순서를 바꾸면 짝이 맞는다는 말입니다. 동치는 인자만 견주므로, 디딤판이 되는 부분군이 서로 같다는 뜻은 아닙니다.

부분정규열의 정의가 이웃한 항이 같은 것을 허락하는 까닭은 편리함에 있습니다. 두 열을 식 하나로 세분하면 높이가 $0$인 계단이 저절로 생기는데, 그것을 그때마다 골라내지 않아도 됩니다. 대신 나중에 한꺼번에 빼는 방법이 있어야 합니다. (5)가 그 방법이고, (6)은 빼는 일이 동치를 망가뜨리지 않는다고 말합니다. 까닭은 단순합니다. 높이가 $0$인 계단은 인자의 원소가 하나뿐인 계단이고((1)), 동형인 군끼리는 원소의 개수가 같으므로, 짝을 지은 전단사는 높이가 $0$인 계단을 높이가 $0$인 계단으로 보냅니다.

## 성질의 증명

:::proof
부분정규열의 (ii)를 되풀이해 쓰면 $j \le j'$일 때 $K_j \subseteq K_{j'}$이다($j'$에 대한 귀납). 이것을 '항의 포함'이라 부르겠다.

**(1)** [[quotient-group|몫군]]의 (2)에 의해 $H_i/H_{i-1}$의 항등원은 $H_{i-1}$이므로, 원소가 하나뿐인 것은 정확히 모든 $a \in H_i$에서 $aH_{i-1} = H_{i-1}$일 때이다. [[left-coset|잉여류]]의 (5)에 의해 이것은 모든 $a \in H_i$에서 $a \in H_{i-1}$이라는 것, 곧 $H_i \subseteq H_{i-1}$이라는 것이고, $H_{i-1} \subseteq H_i$이므로 $H_i = H_{i-1}$이라는 것이다.

**(2)** 첫 문장은 정의에서 바로 나온다. $u$가 있으면 $H_i = K_{u(i)}$는 $K$의 항이므로 $K$는 $H$의 세분이다. 거꾸로 $K$가 $H$의 세분이라 하자. 각 $i$에서 $U_i = \{j \in \{0, \dots, n\} : K_j = H_i\}$는 공집합이 아니므로 [[well-ordering-principle|정렬 원리]]의 (3)에 의해 최소 원소 $u(i)$가 있다. $i \le i'$인데 $u(i') < u(i)$라 하자. 항의 포함에 의해 $H_{i'} = K_{u(i')} \subseteq K_{u(i)} = H_i \subseteq H_{i'}$이므로 $H_i = H_{i'}$이고 $U_i = U_{i'}$이어서 $u(i) = u(i')$이다. 이는 모순이다. 따라서 $u(i) \le u(i')$이다.

**(3)** 항등함수, 역함수 $\beta^{-1}$, 두 전단사의 합성을 차례로 쓰고, [[group-isomorphism|군의 동형]]의 (2)의 반사, 대칭, 추이를 인자마다 쓴다. $\{1, \dots, m\}$에서 $\{1, \dots, n\}$으로의 전단사가 있으므로 [[number-of-elements-is-unique|원소의 개수]]의 (2)에 의해 $m = n$이다.

**(4)** 되풀이 없는 열의 항은 첨자가 다르면 다르다. 실제로 $j < j'$이고 $K_j = K_{j'}$이면 항의 포함에 의해 $K_j \subseteq K_{j'-1} \subseteq K_{j'} = K_j$이어서 $K_{j'-1} = K_{j'}$이 되어 모순이다. $H$도 마찬가지이다.

$K$가 $H$의 세분이라 하고 (2)의 함수 $u$를 잡는다. $i < i'$이면 $u(i) \le u(i')$이고, $K_{u(i)} = H_i \ne H_{i'} = K_{u(i')}$이므로 $u(i) < u(i')$이다. $u(0) \ge 0$이고 $u(i + 1) \ge u(i) + 1$이므로 $i$에 대한 귀납으로 모든 $i$에서 $u(i) \ge i$이다. 특히 $m \le u(m) \le n$이다.

$m = n$이라 하자. $u(m) \le m$이고 $u(i) \le u(i + 1) - 1$이므로, $m$에서 내려가는 귀납으로 모든 $i$에서 $u(i) \le i$이다. 따라서 $u(i) = i$이고 모든 $i$에서 $K_i = H_i$이다. 곧 두 열은 같다.

항의 집합이 같으면 $H$와 $K$는 서로의 세분이므로 $m \le n$이고 $n \le m$이다. 따라서 $m = n$이고 두 열은 같다.

**(5)** $j \in \{0, \dots, n\}$에 대하여 $c(j) = |\{l \in J : l \le j\}|$로 정한다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). $c(0) = 0$, $c(n) = r$이고, $1 \le j \le n$이면
$$
c(j) = \begin{cases} c(j-1) + 1 & j \in J, \\ c(j-1) & j \notin J \end{cases}
$$
이다. 이것을 '한 걸음의 식'이라 부르겠다. 따라서 $j \le j'$이면 $c(j) \le c(j')$이다.

*$c$의 값.* $0 \le s \le r$인 모든 정수 $s$에 대하여 $c(j) = s$인 $j$가 있다. $s = 0$이면 $j = 0$이다. $s \ge 1$이면 $c(n) = r \ge s$이므로 $c(j) \ge s$인 가장 작은 $j$가 있고, $c(0) = 0 < s$이므로 $j \ge 1$이며 $c(j - 1) < s \le c(j)$이다. 한 걸음의 식에 의해 $j \in J$이고 $c(j) = c(j-1) + 1$이므로 $c(j) = s$이다. 이 논법은 $1 \le s \le r$이면 $c(j) = s$인 $j \in J$가 있다는 것도 보인다. $j, j' \in J$이고 $j < j'$이면 $c(j) \le c(j' - 1) < c(j')$이므로, $c$를 $J$로 제한한 것은 $J$에서 $\{1, \dots, r\}$로의 전단사이다.

*열의 정의.* $j \le j'$이고 $c(j) = c(j')$이면 한 걸음의 식에 의해 $j < l \le j'$인 $l$은 $J$에 속하지 않으므로 $K_j = K_{j+1} = \cdots = K_{j'}$이다. 따라서 각 $s \in \{0, \dots, r\}$에 대하여 $c(j) = s$인 $j$를 잡아 $L_s = K_j$로 두면 이 값은 $j$와 관계없이 정해지고, $L_0, \dots, L_r$은 $G$의 부분군의 열이며 모든 $j$에서 $L_{c(j)} = K_j$이다. 그 항의 집합은 $K$의 항의 집합과 같다. $L_0 = K_0 = \{e\}$, $L_r = K_n = G$이다. $1 \le s \le r$이면 $c(j) = s$인 $j \in J$가 있고, 한 걸음의 식에 의해 $c(j-1) = s - 1$이므로 $L_s = K_j$, $L_{s-1} = K_{j-1}$이다. $K_{j-1}$은 군 $K_j$의 정규부분군이고 $K_{j-1} \ne K_j$이므로, $L$은 되풀이 없는 부분정규열이다. (4)에 의해 이런 열은 $L$ 하나뿐이고 $K^{\flat} = L$이다. $c$를 $J$로 제한한 전단사가 진술의 두 등식을 만족한다는 것은 방금 보았다. 항의 집합이 같으므로 $K$와 $K^{\flat}$는 서로의 세분이고, $K$에 되풀이가 없으면 유일성에 의해 $K^{\flat} = K$이다.

**(6)** $\beta$가 $H$와 $K$의 동치를 주는 전단사라 하자. $I = \{i : 1 \le i \le m,\ H_i \ne H_{i-1}\}$, $J = \{j : 1 \le j \le n,\ K_j \ne K_{j-1}\}$로 둔다. 동형인 두 군 가운데 하나의 원소가 하나뿐이면 다른 하나도 그러하므로, (1)에 의해 $i \in I$인 것은 정확히 $\beta(i) \in J$일 때이다. 따라서 $\beta$를 $I$로 제한한 것은 $I$에서 $J$로의 전단사이다. (5)가 $H$와 $K$에 주는 전단사를 $b : I \to \{1, \dots, r\}$, $c : J \to \{1, \dots, r'\}$이라 하자. $\gamma = c \circ \beta|_I \circ b^{-1}$은 $\{1, \dots, r\}$에서 $\{1, \dots, r'\}$으로의 전단사이고, $s = b(i)$($i \in I$)이면 (5)의 등식에 의해
$$
\begin{aligned}
H^{\flat}_s/H^{\flat}_{s-1} &= H_i/H_{i-1} \\
&\cong K_{\beta(i)}/K_{\beta(i)-1} \\
&= K^{\flat}_{\gamma(s)}/K^{\flat}_{\gamma(s)-1}
\end{aligned}
$$
이다. 곧 $H^{\flat}$와 $K^{\flat}$는 동치이다.

**(7)** $G$가 유한군이면 [[subgroup|부분군]]의 (8)과 [[quotient-group|몫군]]의 (5)에 의해 모든 인자가 유한군이다.

거꾸로 모든 인자가 유한군이라 하자. $H_0 = \{e\}$는 원소가 하나인 유한집합이다. $1 \le i \le m$이고 $H_{i-1}$이 유한집합이라 하자. [[left-coset|잉여류]]의 (4)와 (6)에 의해 $H_i/H_{i-1}$은 $H_i$의 분할이고 그 조각은 모두 원소를 $|H_{i-1}|$개 갖는다. 조각의 개수가 $|H_i/H_{i-1}|$이므로 [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (7)에 의해 $H_i$는 유한집합이고
$$|H_i| = |H_i/H_{i-1}| \cdot |H_{i-1}|$$
이다. 이것을 '한 층의 식'이라 부르겠다. 귀납에 의해 모든 $H_i$가, 특히 $G = H_m$이 유한집합이다.

$G$가 유한군이고 $a_i = |H_i/H_{i-1}|$이라 하자. $1 \le i \le m$에서 $|H_i| = a_1 \cdots a_i$이다. $i = 1$이면 한 층의 식과 $|H_0| = 1$에서 나오고, $i$에서 성립하면 한 층의 식에 의해 $|H_{i+1}| = |H_i| \cdot a_{i+1} = (a_1 \cdots a_i) \cdot a_{i+1}$이며 이것은 유한 곱의 정의에 의해 $a_1 \cdots a_{i+1}$이다. $i = m$이면 진술의 식이다. $m = 0$이면 $G = H_0 = \{e\}$이다.

**(8)** $G = \{e\}$이면 모든 항이 $\{e\}$이므로 길이가 $1$ 이상인 열에는 되풀이가 있다. 길이 $0$인 열 $H_0 = \{e\}$는 부분정규열이고 되풀이가 없다. $G \ne \{e\}$이면 [[solvable-group|가해군]]의 (2)에 의해 길이 $0$인 부분정규열이 없다.

**(9)** [[group-isomorphism|군의 동형]]의 (3)의 (iv)에 의해 $\varphi(H_i)$는 $G'$의 부분군이고 $\varphi$를 $H_i$로 제한한 $\varphi_i : H_i \to \varphi(H_i)$는 동형사상이다. $\varphi(H_0)$은 $G'$의 항등원만으로 이루어지고 $\varphi(H_m) = G'$이며 $\varphi(H_{i-1}) \subseteq \varphi(H_i)$이다. $g \in H_i$, $x \in H_{i-1}$이면 $\varphi(g)\varphi(x)\varphi(g)^{-1} = \varphi(gxg^{-1}) \in \varphi(H_{i-1})$이므로 $\varphi(H_{i-1})$은 군 $\varphi(H_i)$의 정규부분군이다.

[[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (4)를 $\varphi_i$에 쓰면 모든 $a \in H_i$에서 $aH_{i-1}$을 $\varphi(a)\varphi(H_{i-1})$로 보내는 준동형 $H_i/H_{i-1} \to \varphi(H_i)/\varphi(H_{i-1})$이 있고, 동형사상 $\varphi_i^{-1}$에 쓰면 $\varphi(a)\varphi(H_{i-1})$을 $aH_{i-1}$로 보내는 준동형이 있다. 두 함수는 서로의 역함수이므로 앞의 것은 동형사상이다.
:::

## 예시와 반례

:::example[원소가 12개인 순환군의 동치인 두 열]
[[number-groups|수로 이루어진 군]]의 (4)의 군 $(\mathbb{Z}_{12}, +)$는 $[1]$이 생성하는 순환군입니다. [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (2)에 의해 $12$의 약수 $d$마다 원소가 $d$개인 부분군이 하나씩 있으니, 이것을 $E_d$로 쓰겠습니다. 두 열
$$
\begin{aligned}
H &: E_1,\ E_4,\ E_{12}, \\
K &: E_1,\ E_3,\ E_{12}
\end{aligned}
$$
을 봅니다. 아벨군이므로 둘 다 부분정규열입니다. $H$의 인자는 원소가 차례로 $4$개, $3$개이고, $K$의 인자는 원소가 $3$개, $4$개입니다. 순환군의 부분군과 몫군은 순환군이고, 원소의 개수가 같은 유한 순환군은 동형이므로([[classification-of-cyclic-groups|순환군의 분류]]의 (4)) $\beta(1) = 2$, $\beta(2) = 1$인 전단사가 동치를 줍니다. 그러나 $E_4 \ne E_3$이므로 두 열은 같은 열이 아니고, 어느 쪽도 다른 쪽의 세분이 아닙니다.
:::

:::example[정수의 덧셈군의 열과 그 세분]
$(\mathbb{Z}, +)$에서 $H : \{0\}, 6\mathbb{Z}, \mathbb{Z}$와 $K : \{0\}, 12\mathbb{Z}, 6\mathbb{Z}, 6\mathbb{Z}, 2\mathbb{Z}, \mathbb{Z}$를 봅니다. $H$의 세 항이 모두 $K$의 항이므로 $K$는 $H$의 세분입니다. $K$의 길이는 $5$이고, $K_2 = K_3 = 6\mathbb{Z}$이므로 $J = \{1, 2, 4, 5\}$입니다. (5)의 전단사는 $1, 2, 4, 5$를 차례로 $1, 2, 3, 4$로 보내고 $K^{\flat} : \{0\}, 12\mathbb{Z}, 6\mathbb{Z}, 2\mathbb{Z}, \mathbb{Z}$의 길이는 $4$입니다. 첫째 인자 $12\mathbb{Z}/\{0\}$은 무한군이므로 (7)과 어긋나지 않습니다. 나머지 인자의 원소는 $2$개, $3$개, $2$개입니다.
:::

:::counterexample[길이와 원소의 개수의 곱은 같지만 동치가 아닌 두 열]
위 예시의 $E_d$로 $H : E_1, E_4, E_{12}$와 $L : E_1, E_2, E_{12}$를 만듭니다. 둘 다 길이가 $2$이고, 인자의 원소의 개수의 곱은 $4 \cdot 3 = 2 \cdot 6 = 12$입니다. 그러나 $L$에는 원소가 $4$개인 인자가 없으므로 $H$와 $L$은 동치가 아닙니다. 동치는 길이나 곱을 견주는 것보다 강한 조건입니다.
:::

## 확인 질문

:::check[$K$가 $H$의 세분이고 $H$가 $K$의 세분이면 두 열은 같은 열인가?]
그렇지 않을 수 있습니다. $K$에 되풀이가 있으면 $K$와 $K^{\flat}$는 서로의 세분이지만 길이가 다릅니다. 예컨대 $G \ne \{e\}$일 때 $\{e\}, G$와 $\{e\}, G, G$가 그렇습니다. 두 열에 모두 되풀이가 없으면 항의 집합이 같으므로 (4)에 의해 같은 열입니다.
:::

:::check[$H$와 $K$가 동치이고 $H$에 되풀이가 없으면 $K$에도 되풀이가 없는가?]
그렇습니다. (1)에 의해 되풀이가 없다는 것은 원소가 하나뿐인 인자가 없다는 것입니다. 동치를 주는 전단사는 인자를 동형인 인자와 짝짓고, 동형인 군은 원소의 개수가 같으므로 $K$에도 그런 인자가 없습니다.
:::

:::check[원소가 $1$개인 군 $G = \{e\}$의 길이 $3$인 부분정규열 $K$에 대하여 $K^{\flat}$는 무엇인가?]
모든 항이 $\{e\}$이므로 $J = \emptyset$이고 $r = 0$입니다. 따라서 $K^{\flat}$는 항이 $\{e\}$ 하나뿐인 길이 $0$인 열입니다. (8)이 말하는 것과 같습니다.
:::
