---
title: S₅ 와 A₅ 의 켤레류
title_en: Conjugacy Classes of S₅ and A₅
aliases: [S5 와 A5 의 켤레류, S₅ 의 켤레류, A₅ 의 켤레류, 다섯 문자의 대칭군의 켤레류, conjugacy classes of S5, conjugacy classes of A5]
kind: theorem
field: group-theory
msc: ["20B30", "20E45"]
level: undergrad
summary: "다섯 문자의 대칭군 S₅ 의 켤레류는 순환형에 따라 일곱이고 원소의 개수는 1, 10, 15, 20, 30, 20, 24 이다. 그 가운데 짝치환으로 이루어진 넷이 A₅ 를 이루고, A₅ 에서는 길이 5 인 순환치환의 켤레류만 원소가 12 개인 두 켤레류로 갈라져 A₅ 의 켤레류는 다섯이다. 길이 5 인 순환치환 (b₁ … b₅) 가 어느 쪽에 드는지는 k 를 b_k 로 보내는 치환의 홀짝으로 정해지고, A₅ 의 모든 원소는 A₅ 에서 그 역원과 켤레이다."
requires: [set, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, group, subgroup, cyclic-subgroup, order-of-cyclic-subgroup, lagrange-theorem, symmetric-group, order-of-symmetric-group, cycle-permutation, disjoint-cycles-commute, conjugate-of-a-cycle, cycle-type-of-a-permutation, conjugacy-classes-of-symmetric-group, sign-of-a-permutation, alternating-group, conjugacy-class, centralizer-and-normalizer, conjugacy-classes-in-a-subgroup-of-index-two]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "13장 Character Table of S5 (p.63); 14.1 Character Table of A5 (pp.66–68), Proposition 14.5 (pp.67–68), Exercise 14.6 (p.68)"
    checked: original
    note: "출처 13장 첫머리(p.63)는 Sₙ 의 두 원소가 켤레인 것은 서로소인 순환치환의 곱으로 쓴 꼴(cycle structure)이 같을 때라고 하고, S₅ 의 켤레류의 대표 1, (12), (123), (12)(34), (1234), (12)(345), (12345) 와 원소의 개수 1, 10, 20, 15, 30, 20, 24 를 표로 적는다. 개수를 세는 과정은 적지 않는다. 출처의 (12)(345) 와 이 항목의 (1 2 3)(4 5) 는 순환형이 같아 같은 켤레류 𝒞₆ 의 원소이다. 14.1절(p.66)은 A₅ 의 켤레류의 대표 1, (123), (12)(34), (12345), (13452) 와 개수 1, 20, 15, 12, 12 를 같은 방식으로 적는다. 출처의 (13452) 는 이 항목의 γ′ 이다. Proposition 14.5(pp.67–68)는 A₅ 의 모든 원소가 그 역원과 켤레라고 하고, 1, (123), (12)(34) 는 'It is clear' 라 한 뒤 (12345)⁻¹ = (54321) = (15)(24)(12345)(15)(24), (13452)⁻¹ = (25431) = (12)(35)(13452)(12)(35) 를 적는다. (5)의 두 식이 이 계산이다. Exercise 14.6(p.68)은 Sₙ 의 모든 원소가 그 역원과 켤레임을 증명하게 한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.8 Character tables, examples, Example 3.15 (pp.41–42)"
    checked: original
    note: "출처 Example 3.15(p.41)는 A₅ 의 지표표의 열을 Id, (123), (12)(34), (12345), (13245) 와 원소의 개수 1, 20, 15, 12, 12 로 적는다. (4)의 판정으로 보면 (13245) 는 k 를 b_k 로 보내는 치환이 호환 (2 3) 이므로 𝒟₅ 의 원소이다. 이어지는 설명(p.42)은 정이십면체의 회전으로 '(12345), (13254) are the rotations by 72°, respectively 144°' 라 적는데, (4)의 판정으로 (13254) 는 그 치환이 짝치환 (2 3)(4 5) 이므로 (12345) 와 같은 𝒟₄ 의 원소이고, 표의 열 (13245) 는 𝒟₅ 의 원소이다. 같은 설명은 S₅ 안에서 (12)로 켤레를 취하면 두 열 (12345), (13245) 가 맞바뀐다고 하는데, (3)과 (4)의 γ′ = (1 2)γ(1 2)⁻¹ 와 같은 내용이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$X = \{1, 2, 3, 4, 5\}$이고 $S_5 = S_X$, 항등치환 $i$는 [[symmetric-group|대칭군]], 순환치환과 호환은 [[cycle-permutation|순환치환]], $A_5 = A_X$는 [[alternating-group|교대군]], 부호 $\operatorname{sgn}$과 짝치환·홀치환은 [[sign-of-a-permutation|치환의 부호]], 순환형은 [[cycle-type-of-a-permutation|치환의 순환형]], 순환 부분군 $\langle \gamma \rangle$는 [[cyclic-subgroup|순환 부분군]]의 것이다. 켤레류를 어느 군에서 잡는지 밝히는 $\operatorname{cl}_{S_5}(a)$, $\operatorname{cl}_{A_5}(a)$와 중심화 부분군 $C_{S_5}(a)$는 [[conjugacy-classes-in-a-subgroup-of-index-two|왼쪽 잉여류가 둘인 부분군의 켤레류]]의 표기이다.

$\gamma = (1\ 2\ 3\ 4\ 5)$, $\gamma' = (1\ 3\ 4\ 5\ 2)$로 두고
$$
\begin{aligned}
\mathcal{C}_1 &= \{i\}, \\
\mathcal{C}_2 &= \operatorname{cl}_{S_5}((1\ 2)), \\
\mathcal{C}_3 &= \operatorname{cl}_{S_5}((1\ 2)(3\ 4)), \\
\mathcal{C}_4 &= \operatorname{cl}_{S_5}((1\ 2\ 3)), \\
\mathcal{C}_5 &= \operatorname{cl}_{S_5}((1\ 2\ 3\ 4)), \\
\mathcal{C}_6 &= \operatorname{cl}_{S_5}((1\ 2\ 3)(4\ 5)), \\
\mathcal{C}_7 &= \operatorname{cl}_{S_5}(\gamma)
\end{aligned}
$$
와
$$
\begin{aligned}
\mathcal{D}_1 &= \{i\}, \\
\mathcal{D}_2 &= \operatorname{cl}_{A_5}((1\ 2)(3\ 4)), \\
\mathcal{D}_3 &= \operatorname{cl}_{A_5}((1\ 2\ 3)), \\
\mathcal{D}_4 &= \operatorname{cl}_{A_5}(\gamma), \\
\mathcal{D}_5 &= \operatorname{cl}_{A_5}(\gamma')
\end{aligned}
$$
로 둔다. 이 이름들은 이 항목과 이 항목을 인용하는 항목에서 쓴다.

1. ($S_5$의 켤레류) $S_5$의 켤레류는 정확히 $\mathcal{C}_1, \dots, \mathcal{C}_7$의 일곱이고, 이 일곱은 서로 다르며 원소의 개수는 차례로 $1$, $10$, $15$, $20$, $30$, $20$, $24$이다. $\mathcal{C}_2$, $\mathcal{C}_4$, $\mathcal{C}_5$, $\mathcal{C}_7$은 각각 길이 $2$, $3$, $4$, $5$인 순환치환 전체의 집합이다. $\mathcal{C}_3$은 $a, b, c, d$가 $X$의 서로 다른 원소인 $(a\ b)(c\ d)$ 전체의 집합이고, $\mathcal{C}_6$은 $a, b, c, d, e$가 $X$의 서로 다른 원소인 $(a\ b\ c)(d\ e)$ 전체의 집합이다.
2. (홀짝) $\mathcal{C}_2$, $\mathcal{C}_5$, $\mathcal{C}_6$의 원소는 홀치환이고 $\mathcal{C}_1$, $\mathcal{C}_3$, $\mathcal{C}_4$, $\mathcal{C}_7$의 원소는 짝치환이다. 따라서
   $$
   A_5 = \mathcal{C}_1 \cup \mathcal{C}_3 \cup \mathcal{C}_4 \cup \mathcal{C}_7
   $$
   이고 $|A_5| = 60$이다.
3. ($A_5$의 켤레류) $\mathcal{D}_1 = \mathcal{C}_1$, $\mathcal{D}_2 = \mathcal{C}_3$, $\mathcal{D}_3 = \mathcal{C}_4$이다. $C_{S_5}(\gamma) = \langle \gamma \rangle \subseteq A_5$이고 $|\langle \gamma \rangle| = 5$이며, $\gamma' = (1\ 2)\gamma(1\ 2)^{-1}$이고
   $$
   \mathcal{C}_7 = \mathcal{D}_4 \cup \mathcal{D}_5, \quad \mathcal{D}_4 \cap \mathcal{D}_5 = \varnothing
   $$
   이다. 군 $A_5$의 켤레류는 정확히 $\mathcal{D}_1, \dots, \mathcal{D}_5$의 다섯이고, 이 다섯은 서로 다르며 원소의 개수는 차례로 $1$, $15$, $20$, $12$, $12$이다.
4. (길이 $5$인 순환치환이 드는 쪽) $b_1, \dots, b_5$가 $X$의 서로 다른 원소이면, 모든 $k \in X$에서 $\pi(k) = b_k$인 $\pi \in S_5$가 정확히 하나 있고 $(b_1\ b_2\ b_3\ b_4\ b_5) = \pi\gamma\pi^{-1}$이다. $(b_1\ b_2\ b_3\ b_4\ b_5) \in \mathcal{D}_4$인 것은 정확히 $\pi$가 짝치환일 때이고, $(b_1\ b_2\ b_3\ b_4\ b_5) \in \mathcal{D}_5$인 것은 정확히 $\pi$가 홀치환일 때이다. 또 $\rho \in S_5$이고 $g \in A_5$라 하자.
   - (i) $g \in \mathcal{D}_2$인 것은 정확히 $\rho g \rho^{-1} \in \mathcal{D}_2$일 때이고, $g \in \mathcal{D}_3$인 것은 정확히 $\rho g \rho^{-1} \in \mathcal{D}_3$일 때이다.
   - (ii) $\rho$가 짝치환이면 $g \in \mathcal{D}_4$인 것은 정확히 $\rho g \rho^{-1} \in \mathcal{D}_4$일 때이다. $\rho$가 홀치환이면 $g \in \mathcal{D}_4$인 것은 정확히 $\rho g \rho^{-1} \in \mathcal{D}_5$일 때이다.
5. (역원과 켤레) 모든 $g \in A_5$에서 $g^{-1} \in \operatorname{cl}_{A_5}(g)$이다. 특히 $(1\ 5)(2\ 4)$와 $(1\ 2)(3\ 5)$는 $A_5$의 원소이고
   $$
   \begin{aligned}
   &(1\ 5)(2\ 4)\,\gamma\,((1\ 5)(2\ 4))^{-1} \\
   &\quad = \gamma^{-1} = (1\ 5\ 4\ 3\ 2), \\
   &(1\ 2)(3\ 5)\,\gamma'\,((1\ 2)(3\ 5))^{-1} \\
   &\quad = \gamma'^{-1} = (1\ 2\ 5\ 4\ 3)
   \end{aligned}
   $$
   이다.
6. ($\gamma$의 거듭제곱)
   $$
   \begin{aligned}
   \gamma^2 &= (1\ 3\ 5\ 2\ 4), \\
   \gamma^3 &= (1\ 4\ 2\ 5\ 3), \\
   \gamma^4 &= \gamma^{-1} = (1\ 5\ 4\ 3\ 2)
   \end{aligned}
   $$
   이고 $\gamma^5 = i$이다. $\gamma, \gamma^4 \in \mathcal{D}_4$이고 $\gamma^2, \gamma^3 \in \mathcal{D}_5$이다.
7. (제곱) $j \in \{1, \dots, 7\}$이고 $g \in \mathcal{C}_j$이면, $g^2$는 $j = 1, 2, 3, 4, 5, 6, 7$에 따라 차례로 $\mathcal{C}_1$, $\mathcal{C}_1$, $\mathcal{C}_1$, $\mathcal{C}_4$, $\mathcal{C}_3$, $\mathcal{C}_4$, $\mathcal{C}_7$의 원소이다. 예를 들어 $(1\ 2\ 3\ 4)^2 = (1\ 3)(2\ 4)$, $((1\ 2\ 3)(4\ 5))^2 = (1\ 3\ 2)$이다.
:::

:::english
Let $X = \{1, 2, 3, 4, 5\}$, $S_5 = S_X$ with identity $i$, and $A_5 = A_X$; cycles, transpositions, $\operatorname{sgn}$, even and odd permutations, cycle types and the cyclic subgroup $\langle \gamma \rangle$ are those of the corresponding entries, and $\operatorname{cl}_{S_5}(a)$, $\operatorname{cl}_{A_5}(a)$, $C_{S_5}(a)$ are the subscripted notation of the entry on conjugacy classes in a subgroup of index two. Put $\gamma = (1\ 2\ 3\ 4\ 5)$, $\gamma' = (1\ 3\ 4\ 5\ 2)$, let $\mathcal{C}_1 = \{i\}$ and $\mathcal{C}_2, \dots, \mathcal{C}_7$ be the classes in $S_5$ of $(1\ 2)$, $(1\ 2)(3\ 4)$, $(1\ 2\ 3)$, $(1\ 2\ 3\ 4)$, $(1\ 2\ 3)(4\ 5)$, $\gamma$, and let $\mathcal{D}_1 = \{i\}$ and $\mathcal{D}_2, \dots, \mathcal{D}_5$ be the classes in $A_5$ of $(1\ 2)(3\ 4)$, $(1\ 2\ 3)$, $\gamma$, $\gamma'$. These names are used in this entry and in entries citing it.

1. (Classes of $S_5$) The conjugacy classes of $S_5$ are exactly the seven distinct sets $\mathcal{C}_1, \dots, \mathcal{C}_7$, with $1$, $10$, $15$, $20$, $30$, $20$, $24$ elements. $\mathcal{C}_2$, $\mathcal{C}_4$, $\mathcal{C}_5$, $\mathcal{C}_7$ are the sets of all cycles of length $2$, $3$, $4$, $5$; $\mathcal{C}_3$ is the set of all $(a\ b)(c\ d)$ and $\mathcal{C}_6$ the set of all $(a\ b\ c)(d\ e)$ with distinct letters.
2. (Parity) The elements of $\mathcal{C}_2$, $\mathcal{C}_5$, $\mathcal{C}_6$ are odd and those of $\mathcal{C}_1$, $\mathcal{C}_3$, $\mathcal{C}_4$, $\mathcal{C}_7$ are even; hence $A_5 = \mathcal{C}_1 \cup \mathcal{C}_3 \cup \mathcal{C}_4 \cup \mathcal{C}_7$ and $|A_5| = 60$.
3. (Classes of $A_5$) $\mathcal{D}_1 = \mathcal{C}_1$, $\mathcal{D}_2 = \mathcal{C}_3$, $\mathcal{D}_3 = \mathcal{C}_4$; $C_{S_5}(\gamma) = \langle \gamma \rangle \subseteq A_5$ has $5$ elements; $\gamma' = (1\ 2)\gamma(1\ 2)^{-1}$ and $\mathcal{C}_7$ is the disjoint union of $\mathcal{D}_4$ and $\mathcal{D}_5$. The conjugacy classes of $A_5$ are exactly the five distinct sets $\mathcal{D}_1, \dots, \mathcal{D}_5$, with $1$, $15$, $20$, $12$, $12$ elements.
4. (Which side a $5$-cycle lies on) If $b_1, \dots, b_5$ are distinct elements of $X$, there is exactly one $\pi \in S_5$ with $\pi(k) = b_k$ for all $k$, and $(b_1\ b_2\ b_3\ b_4\ b_5) = \pi\gamma\pi^{-1}$; this cycle lies in $\mathcal{D}_4$ exactly when $\pi$ is even and in $\mathcal{D}_5$ exactly when $\pi$ is odd. For $\rho \in S_5$ and $g \in A_5$: (i) $g \in \mathcal{D}_2$ iff $\rho g \rho^{-1} \in \mathcal{D}_2$, and likewise for $\mathcal{D}_3$; (ii) if $\rho$ is even, $g \in \mathcal{D}_4$ iff $\rho g \rho^{-1} \in \mathcal{D}_4$; if $\rho$ is odd, $g \in \mathcal{D}_4$ iff $\rho g \rho^{-1} \in \mathcal{D}_5$.
5. (Inverses) Every $g \in A_5$ satisfies $g^{-1} \in \operatorname{cl}_{A_5}(g)$. In particular $(1\ 5)(2\ 4), (1\ 2)(3\ 5) \in A_5$, conjugating $\gamma$ by the first gives $\gamma^{-1} = (1\ 5\ 4\ 3\ 2)$, and conjugating $\gamma'$ by the second gives $\gamma'^{-1} = (1\ 2\ 5\ 4\ 3)$.
6. (Powers of $\gamma$) $\gamma^2 = (1\ 3\ 5\ 2\ 4)$, $\gamma^3 = (1\ 4\ 2\ 5\ 3)$, $\gamma^4 = \gamma^{-1} = (1\ 5\ 4\ 3\ 2)$ and $\gamma^5 = i$; $\gamma, \gamma^4 \in \mathcal{D}_4$ and $\gamma^2, \gamma^3 \in \mathcal{D}_5$.
7. (Squares) If $g \in \mathcal{C}_j$, then $g^2$ lies in $\mathcal{C}_1$, $\mathcal{C}_1$, $\mathcal{C}_1$, $\mathcal{C}_4$, $\mathcal{C}_3$, $\mathcal{C}_4$, $\mathcal{C}_7$ for $j = 1, \dots, 7$; for instance $(1\ 2\ 3\ 4)^2 = (1\ 3)(2\ 4)$ and $((1\ 2\ 3)(4\ 5))^2 = (1\ 3\ 2)$.
:::

## 직관

$S_5$에서 두 치환이 켤레인 것은 순환형이 같을 때이므로, 켤레류는 치환의 "모양"마다 하나입니다. 다섯 점을 나누는 모양은 $1+1+1+1+1$, $2+1+1+1$, $2+2+1$, $3+1+1$, $4+1$, $3+2$, $5$의 일곱 가지이고, 모양마다 치환을 세면 $1 + 10 + 15 + 20 + 30 + 20 + 24 = 120$이 되어 빠진 것이 없음을 확인할 수 있습니다.

$A_5$로 내려가면 켤레를 취하는 데 쓸 수 있는 원소가 절반으로 줄어듭니다. 그래도 $(1\ 2)(3\ 4)$는 홀치환 $(1\ 2)$와, $(1\ 2\ 3)$은 홀치환 $(4\ 5)$와 교환되므로, 홀치환으로 켤레를 취한 것을 짝치환으로 다시 얻을 수 있어 켤레류가 그대로 남습니다. 길이 $5$인 순환치환 $\gamma$와 교환되는 것은 $\gamma$의 거듭제곱 다섯뿐이고 모두 짝치환이어서 이런 여유가 없습니다. 그래서 $24$개의 길이 $5$인 순환치환은 $12$개씩 둘로 갈라지고, 어느 쪽인지는 $(1\ 2\ 3\ 4\ 5)$의 글자를 $(b_1\ \cdots\ b_5)$로 바꾸는 치환의 홀짝이 정합니다.

## 증명

:::idea
(1)은 일곱 대표의 순환형이 서로 다르다는 것과, 모양마다 서로 다른 원소를 셀 수 있는 만큼 적어서 합이 $|S_5| = 120$이 된다는 것으로 끝납니다. (3)은 [[conjugacy-classes-in-a-subgroup-of-index-two|왼쪽 잉여류가 둘인 부분군의 켤레류]]를 대표마다 쓰는 것이고, (4)–(6)은 순환치환의 켤레의 식과 부호의 곱셈으로 계산합니다.
:::

:::hint
- 순환치환 $(a_1\ \cdots\ a_k)$를 $\pi$로 켤레하면 글자를 바꾼 $(\pi(a_1)\ \cdots\ \pi(a_k))$가 됩니다([[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)). 두 순환치환의 곱의 켤레는 켤레의 곱입니다.
- 서로소인 일곱 집합이 각각 적어도 $n_j$개의 원소를 갖고 $n_1 + \cdots + n_7$이 전체의 원소의 개수와 같으면 모두 등호입니다.
:::

:::proof
**보조 사실.** $b_1, \dots, b_5$가 $X$의 서로 다른 원소이면 $(b_1\ b_2\ b_3\ b_4\ b_5)$는 길이 $5$인 순환치환이고, $\gamma$도 길이 $5$인 순환치환이다. [[conjugate-of-a-cycle|순환치환의 켤레]]의 (2)를 $\tau = \gamma$, $\mu = (b_1\ \cdots\ b_5)$에 쓰면 모든 $k \in X$에서 $\pi(k) = b_k$인 $\pi \in S_5$가 있고 $\pi\gamma\pi^{-1} = (b_1\ \cdots\ b_5)$이다. 이런 $\pi$는 $X$의 모든 원소에서의 값이 정해져 있으므로 하나뿐이다. 또 $\pi, \alpha, \beta \in S_5$이면 $\pi\alpha\beta\pi^{-1} = (\pi\alpha\pi^{-1})(\pi\beta\pi^{-1})$이다.

**1의 증명.** *대표의 순환형.* $(1\ 2)$와 $(3\ 4)$, $(1\ 2\ 3)$과 $(4\ 5)$는 [[cycle-permutation|순환치환]]의 (6)에 의해 각각 서로소인 순환치환이다. 따라서 [[cycle-type-of-a-permutation|치환의 순환형]]의 (6)과 (2)에 의해, 일곱 대표 $i$, $(1\ 2)$, $(1\ 2)(3\ 4)$, $(1\ 2\ 3)$, $(1\ 2\ 3\ 4)$, $(1\ 2\ 3)(4\ 5)$, $\gamma$에서 원소가 $2$, $3$, $4$, $5$개인 궤도의 개수의 넷은 차례로
$$
\begin{aligned}
&(0, 0, 0, 0),\ (1, 0, 0, 0),\ (2, 0, 0, 0), \\
&(0, 1, 0, 0),\ (0, 0, 1, 0), \\
&(1, 1, 0, 0),\ (0, 0, 0, 1)
\end{aligned}
$$
이다. 이 일곱은 서로 다르므로 대표들은 순환형이 서로 다르고, [[conjugacy-classes-of-symmetric-group|대칭군의 켤레류]]의 (1)에 의해 어느 두 대표도 켤레가 아니다. [[conjugacy-class|켤레류]]의 (1)에 의해 $\mathcal{C}_1, \dots, \mathcal{C}_7$은 서로 다르고, 켤레류 전체가 분할이므로 서로소이다. 켤레류의 (3)에 의해 $\operatorname{cl}_{S_5}(i) = \{i\} = \mathcal{C}_1$이다.

*원소를 적기.* $X$의 원소가 둘인 부분집합 $\{a, b\}$($a < b$)는 $a = 1, 2, 3, 4$에 대하여 차례로 $4$, $3$, $2$, $1$개, 모두 $10$개이다. 원소가 셋인 부분집합은 여집합이 원소가 둘인 부분집합이므로 이것과 하나씩 대응해 $10$개이다. 또 [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)에 의해 원소가 셋인 집합 위의 치환은 $3! = 6$개, 원소가 넷인 집합 위의 치환은 $4! = 24$개이다.

- $P_2$: 호환 $(a\ b)$($a < b$) 전체. 순환치환의 (2)에 의해 받침 $\{a, b\}$가 호환을 정하므로 서로 다른 원소 $10$개이다.
- $P_3$: $f \in X$와 $X - \{f\} = \{b_1, b_2, b_3, b_4\}$($b_1 < b_2 < b_3 < b_4$)마다 $(b_1\ b_2)(b_3\ b_4)$, $(b_1\ b_3)(b_2\ b_4)$, $(b_1\ b_4)(b_2\ b_3)$. [[disjoint-cycles-commute|서로소인 순환치환은 교환된다]]의 (2)에 의해 이 원소들이 고정하는 점은 $f$뿐이고, $f$가 같은 셋은 $b_1$의 상이 $b_2$, $b_3$, $b_4$로 서로 다르다. 따라서 서로 다른 원소 $5 \cdot 3 = 15$개이다.
- $P_4$: 원소가 셋인 부분집합 $\{b_1, b_2, b_3\}$($b_1 < b_2 < b_3$)마다 $(b_1\ b_2\ b_3)$, $(b_1\ b_3\ b_2)$. 받침이 부분집합을 정하고, 같은 부분집합의 둘은 $b_1$의 상이 다르다. 서로 다른 원소 $20$개이다.
- $P_5$: $f \in X$와 $X - \{f\} = \{b_1, b_2, b_3, b_4\}$($b_1 < b_2 < b_3 < b_4$), $\{b_2, b_3, b_4\}$ 위의 치환 $\alpha$마다 $(b_1\ \alpha(b_2)\ \alpha(b_3)\ \alpha(b_4))$. 이 원소 $\sigma$가 고정하는 점은 $f$뿐이고, 순환치환의 (4)에 의해 $\sigma(b_1)$, $\sigma^2(b_1)$, $\sigma^3(b_1)$이 $\alpha(b_2)$, $\alpha(b_3)$, $\alpha(b_4)$이므로 $\sigma$가 $\alpha$를 정한다. 서로 다른 원소 $5 \cdot 6 = 30$개이다.
- $P_6$: 원소가 둘인 부분집합 $\{d, e\}$와 $X - \{d, e\} = \{b_1, b_2, b_3\}$($b_1 < b_2 < b_3$)마다 $(b_1\ b_2\ b_3)(d\ e)$, $(b_1\ b_3\ b_2)(d\ e)$. 이 원소를 $\tau(d\ e)$로 쓰면 서로소인 순환치환은 교환되고 순환치환의 (5)에 의해 $(d\ e)^2 = i$이므로 $(\tau(d\ e))^2 = \tau^2$이다. 순환치환의 (4)와 (1)에 의해 $\tau^2 = \tau^{-1}$은 받침이 $\{b_1, b_2, b_3\}$인 순환치환이므로, $(\tau(d\ e))^2$가 고정하는 점 전체가 $\{d, e\}$이다. 같은 $\{d, e\}$의 둘은 $b_1$의 상이 $b_2$, $b_3$으로 다르다. 서로 다른 원소 $20$개이다.
- $P_7$: $\{2, 3, 4, 5\}$ 위의 치환 $\alpha$마다 $(1\ \alpha(2)\ \alpha(3)\ \alpha(4)\ \alpha(5))$. 순환치환의 (4)에 의해 이 원소 $\sigma$에서 $\sigma^k(1) = \alpha(k + 1)$($k = 1, 2, 3, 4$)이므로 $\sigma$가 $\alpha$를 정한다. 서로 다른 원소 $24$개이다.

*적은 원소가 든 켤레류.* $P_2$, $P_4$, $P_5$, $P_7$의 원소는 길이가 $2$, $3$, $4$, $5$인 순환치환이므로 켤레류의 (6)에 의해 차례로 $\mathcal{C}_2$, $\mathcal{C}_4$, $\mathcal{C}_5$, $\mathcal{C}_7$에 든다. $a, b, c, d, f$가 $X$의 서로 다른 원소이면 보조 사실로 $\pi(1) = a$, $\pi(2) = b$, $\pi(3) = c$, $\pi(4) = d$, $\pi(5) = f$인 $\pi \in S_5$가 있고, 순환치환의 켤레의 (1)에 의해
$$
\begin{aligned}
&\pi(1\ 2)(3\ 4)\pi^{-1} = (a\ b)(c\ d), \\
&\pi(1\ 2\ 3)(4\ 5)\pi^{-1} = (a\ b\ c)(d\ f)
\end{aligned}
$$
이다. 따라서 $a, b, c, d$가 서로 다른 모든 $(a\ b)(c\ d)$는 $\mathcal{C}_3$에, $a, b, c, d, e$가 서로 다른 모든 $(a\ b\ c)(d\ e)$는 $\mathcal{C}_6$에 들고, 특히 $P_3 \subseteq \mathcal{C}_3$, $P_6 \subseteq \mathcal{C}_6$이다.

*개수.* $P_1 = \{i\}$로 두면 $j = 1, \dots, 7$에서 $P_j \subseteq \mathcal{C}_j$이고 $\mathcal{C}_j$들이 서로소이므로 $P_j$들도 서로소이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)을 거듭 쓰면 $P_1 \cup \cdots \cup P_7$은 원소를 $1 + 10 + 15 + 20 + 30 + 20 + 24 = 120$개 갖고, 대칭군의 원소의 개수의 (6)에 의해 $|S_5| = 120$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $P_1 \cup \cdots \cup P_7 = S_5$이다. 이제 $g \in \mathcal{C}_j$이면 $g$는 어떤 $P_k$에 들고 $P_k \subseteq \mathcal{C}_k$이며 $\mathcal{C}_j \cap \mathcal{C}_k = \varnothing$($k \ne j$)이므로 $k = j$이다. 곧 $\mathcal{C}_j = P_j$이고 원소의 개수가 적은 대로이다. $S_5$의 모든 원소 $a$는 어떤 $\mathcal{C}_j$에 들므로 켤레류의 (1)에 의해 $\operatorname{cl}_{S_5}(a) = \mathcal{C}_j$이고, 따라서 켤레류는 이 일곱뿐이다.

*모양.* 길이 $2$인 순환치환 전체는 켤레류의 (6)에 의해 $\mathcal{C}_2$에 포함되고, $\mathcal{C}_2 = P_2$의 원소는 모두 호환이므로 둘은 같다. $\mathcal{C}_4$, $\mathcal{C}_5$, $\mathcal{C}_7$도 같다. $\mathcal{C}_3 = P_3$의 원소는 모두 $(a\ b)(c\ d)$ 꼴이고 그런 원소는 모두 $\mathcal{C}_3$에 들므로 $\mathcal{C}_3$은 그 전체이다. $\mathcal{C}_6$도 같다.

**2의 증명.** [[sign-of-a-permutation|치환의 부호]]의 (4)에 의해 호환과 길이 $4$인 순환치환의 부호는 $-1$이고 길이 $3$, $5$인 순환치환의 부호는 $1$이며, 그 (1)에 의해
$$
\begin{aligned}
\operatorname{sgn}((1\ 2)(3\ 4)) &= (-1)(-1) = 1, \\
\operatorname{sgn}((1\ 2\ 3)(4\ 5)) &= 1 \cdot (-1) = -1
\end{aligned}
$$
이다. 그 (3)에 의해 부호는 켤레류 위에서 상수이고 $\operatorname{sgn}\,i = 1$이므로 적은 홀짝이 맞다. [[alternating-group|교대군]]의 정의에 의해 $A_5$는 짝치환 전체이므로 $A_5 = \mathcal{C}_1 \cup \mathcal{C}_3 \cup \mathcal{C}_4 \cup \mathcal{C}_7$이고, 서로소인 합집합이므로 $|A_5| = 1 + 15 + 20 + 24 = 60$이다.

**3의 증명.** 교대군의 (2)에 의해 $[S_5 : A_5] = 2$이므로 [[conjugacy-classes-in-a-subgroup-of-index-two|왼쪽 잉여류가 둘인 부분군의 켤레류]]를 $G = S_5$, $H = A_5$로 쓴다. 켤레류의 (3)에 의해 $\mathcal{D}_1 = \{i\} = \mathcal{C}_1$이다.

$(1\ 2)$와 $(3\ 4)$는 서로소이므로 교환되고, 따라서 $(1\ 2) \cdot (1\ 2)(3\ 4) = (1\ 2)(3\ 4) \cdot (1\ 2)$이다. $(1\ 2)$는 홀치환이므로 $(1\ 2) \in C_{S_5}((1\ 2)(3\ 4))$이고 $(1\ 2) \notin A_5$이다. 그 항목의 (3)에 의해 $\mathcal{D}_2 = \mathcal{C}_3$이다. 같은 방식으로 홀치환 $(4\ 5)$는 $(1\ 2\ 3)$과 서로소이어서 교환되므로 $\mathcal{D}_3 = \mathcal{C}_4$이다.

*$\gamma$의 중심화 부분군.* 켤레류의 (2)에 의해 $[S_5 : C_{S_5}(\gamma)] = |\mathcal{C}_7| = 24$이고, [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $120 = 24 \cdot |C_{S_5}(\gamma)|$이므로 $|C_{S_5}(\gamma)| = 5$이다. [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (1)에 의해 $\langle \gamma \rangle \subseteq C_{S_5}(\gamma)$이고, 순환치환의 (4)와 [[order-of-cyclic-subgroup|순환 부분군의 원소의 개수]]의 (3)에 의해 $|\langle \gamma \rangle| = \operatorname{ord}(\gamma) = 5$이다. 유한집합의 부분집합의 (2)에 의해 $C_{S_5}(\gamma) = \langle \gamma \rangle$이다. (2)에 의해 $\gamma \in A_5$이고 $A_5$는 부분군이므로 $\gamma$의 모든 거듭제곱을 원소로 가져 $\langle \gamma \rangle \subseteq A_5$이다.

*갈라짐.* 따라서 $C_{S_5}(\gamma) \subseteq A_5$이고, 그 항목의 (4)를 $a = \gamma$, $y = (1\ 2)$에 쓰면 $\mathcal{C}_7$은 $\operatorname{cl}_{A_5}(\gamma)$와 $\operatorname{cl}_{A_5}((1\ 2)\gamma(1\ 2)^{-1})$의 서로소인 합집합이고 둘은 원소를 각각 $24/2 = 12$개 갖는다. 순환치환의 켤레의 (1)과 순환치환의 (3)에 의해
$$
\begin{aligned}
(1\ 2)\gamma(1\ 2)^{-1} &= (2\ 1\ 3\ 4\ 5) \\
&= (1\ 3\ 4\ 5\ 2) = \gamma'
\end{aligned}
$$
이므로 $\mathcal{C}_7 = \mathcal{D}_4 \cup \mathcal{D}_5$이고 $\mathcal{D}_4 \cap \mathcal{D}_5 = \varnothing$이다.

*$A_5$의 켤레류 전체.* 그 항목의 (5)에 의해 $A_5$의 켤레류는 $A_5$의 원소를 갖는 $S_5$의 켤레류, 곧 (2)에 의해 $\mathcal{C}_1$, $\mathcal{C}_3$, $\mathcal{C}_4$, $\mathcal{C}_7$ 안에 놓이고, 앞의 경우 나누기에 의해 그것은 $\mathcal{D}_1$; $\mathcal{D}_2$; $\mathcal{D}_3$; $\mathcal{D}_4$와 $\mathcal{D}_5$이다. 이 다섯은 원소를 갖고 서로소이므로 서로 다르며, 원소의 개수는 $1$, $15$, $20$, $12$, $12$이다.

**4의 증명.** $\pi$의 존재와 유일성과 $(b_1\ \cdots\ b_5) = \pi\gamma\pi^{-1}$은 보조 사실이다. 이 순환치환을 $\mu$라 하자. $\pi$가 짝치환이면 $\pi \in A_5$이므로 $\mu \in \operatorname{cl}_{A_5}(\gamma) = \mathcal{D}_4$이다. $\pi$가 홀치환이면 부호의 (1)과 (4)에 의해 $\pi(1\ 2)$는 짝치환이고, $(1\ 2)^{-1} = (1\ 2)$와 $\gamma' = (1\ 2)\gamma(1\ 2)^{-1}$에 의해
$$
\begin{aligned}
&\pi(1\ 2)\,\gamma'\,(\pi(1\ 2))^{-1} \\
&\quad = \pi(1\ 2)(1\ 2)\gamma(1\ 2)(1\ 2)\pi^{-1} \\
&\quad = \pi\gamma\pi^{-1} = \mu
\end{aligned}
$$
이므로 $\mu \in \operatorname{cl}_{A_5}(\gamma') = \mathcal{D}_5$이다. (3)에 의해 $\mathcal{D}_4 \cap \mathcal{D}_5 = \varnothing$이므로 두 "정확히"가 성립한다.

(i) $\mathcal{D}_2 = \mathcal{C}_3$, $\mathcal{D}_3 = \mathcal{C}_4$는 $S_5$의 켤레류이고, $g$와 $\rho g \rho^{-1}$은 $S_5$에서 켤레이므로 켤레류의 (1)에 의해 같은 $S_5$의 켤레류에 든다.

(ii) $g \in \mathcal{D}_4 \cup \mathcal{D}_5 = \mathcal{C}_7$이라 하자. (1)에 의해 $g$는 길이 $5$인 순환치환 $(b_1\ \cdots\ b_5)$이고, 보조 사실의 $\pi$로 $g = \pi\gamma\pi^{-1}$이다. 그러면 순환치환의 켤레의 (1)에 의해 $\rho g \rho^{-1} = (\rho(b_1)\ \cdots\ \rho(b_5))$이고, 모든 $k$에서 $(\rho\pi)(k) = \rho(b_k)$이므로 이 순환치환에 대한 보조 사실의 치환은 $\rho\pi$이다. 부호의 (1)에 의해 $\operatorname{sgn}(\rho\pi) = \operatorname{sgn}\rho \cdot \operatorname{sgn}\pi$이다. 따라서 $\rho$가 짝치환이면 $\pi$와 $\rho\pi$의 홀짝이 같아 $g$와 $\rho g \rho^{-1}$은 같은 쪽에 들고, $\rho$가 홀치환이면 홀짝이 달라 다른 쪽에 든다. $g \in A_5 - \mathcal{C}_7$이면 (3)과 (i)에 의해 $g$와 $\rho g \rho^{-1}$은 둘 다 $\mathcal{D}_4 \cup \mathcal{D}_5$ 밖에 있다. 따라서 (ii)가 성립한다.

**5의 증명.** *두 식.* $(1\ 5)$와 $(2\ 4)$, $(1\ 2)$와 $(3\ 5)$는 서로소인 호환이므로 (2)에 의해 두 곱은 짝치환, 곧 $A_5$의 원소이다. $\rho = (1\ 5)(2\ 4)$는 $1, 2, 3, 4, 5$를 차례로 $5, 4, 3, 2, 1$로 보내므로 순환치환의 켤레의 (1)에 의해 $\rho\gamma\rho^{-1} = (5\ 4\ 3\ 2\ 1)$이고, 순환치환의 (1)과 (3)에 의해 이것은 $\gamma^{-1} = (1\ 5\ 4\ 3\ 2)$이다. $\rho' = (1\ 2)(3\ 5)$는 $1, 3, 4, 5, 2$를 차례로 $2, 5, 4, 3, 1$로 보내므로 $\rho'\gamma'\rho'^{-1} = (2\ 5\ 4\ 3\ 1)$이고, 순환치환의 (1)과 (3)에 의해 이것은 $\gamma'^{-1} = (1\ 2\ 5\ 4\ 3)$이다.

*모든 원소.* $g \in A_5$이면 (3)에 의해 $g$는 $\mathcal{D}_1, \dots, \mathcal{D}_5$ 가운데 하나에 든다. $g = i$이면 $g^{-1} = g$이다. $g \in \mathcal{D}_2$이면 $g = (a\ b)(c\ d)$이고 서로소인 두 호환이 교환되므로 $g^2 = (a\ b)^2(c\ d)^2 = i$, 곧 $g^{-1} = g$이다. $g \in \mathcal{D}_3$이면 $g$는 길이 $3$인 순환치환이고 순환치환의 (1)에 의해 $g^{-1}$도 그렇다. $\mathcal{D}_3 = \mathcal{C}_4$는 길이 $3$인 순환치환 전체이므로 $g^{-1} \in \mathcal{D}_3 = \operatorname{cl}_{A_5}(g)$이다. $g \in \mathcal{D}_4$이면 $g = h\gamma h^{-1}$인 $h \in A_5$가 있다. 위의 식 $\gamma^{-1} = \rho\gamma\rho^{-1}$로 $g^{-1} = h\gamma^{-1}h^{-1} = (h\rho)\gamma(h\rho)^{-1}$이고 $h\rho \in A_5$이므로 $g^{-1} \in \operatorname{cl}_{A_5}(\gamma) = \operatorname{cl}_{A_5}(g)$이다. $g \in \mathcal{D}_5$이면 $\gamma'$과 $\rho'$으로 같은 논법을 쓴다. 마지막 두 경우에 $\operatorname{cl}_{A_5}(g) = \operatorname{cl}_{A_5}(\gamma)$ 같은 등식은 켤레류의 (1)이다.

**6의 증명.** 순환치환의 정의에 의해 $\gamma(k) = k + 1$($k = 1, 2, 3, 4$)이고 $\gamma(5) = 1$이다. 따라서 $\gamma^2$는 $1, 3, 5, 2, 4$를 차례로 $3, 5, 2, 4, 1$로 보내고, 이것은 $(1\ 3\ 5\ 2\ 4)$의 값과 같다. 두 치환은 $X$의 모든 원소에서 값이 같으므로 같다. 같은 방식으로 $\gamma^3 = \gamma^2\gamma$는 $1, 4, 2, 5, 3$을 차례로 $4, 2, 5, 3, 1$로 보내므로 $(1\ 4\ 2\ 5\ 3)$이다. 순환치환의 (4)에 의해 $\gamma^5 = i$이므로 $\gamma^4 = \gamma^{-1}$이고, (5)에 의해 이것은 $(1\ 5\ 4\ 3\ 2)$이다.

$\gamma \in \mathcal{D}_4$는 정의이고 $\gamma^4 = \gamma^{-1} \in \operatorname{cl}_{A_5}(\gamma) = \mathcal{D}_4$는 (5)이다. $\gamma^2 = (1\ 3\ 5\ 2\ 4)$에 (4)를 쓰면 $\pi$는 $1$을 고정하고 $2, 3, 4, 5$를 차례로 $3, 5, 2, 4$로 보내므로 $\pi = (2\ 3\ 5\ 4)$이고, 부호의 (4)에 의해 홀치환이다. 따라서 $\gamma^2 \in \mathcal{D}_5$이다. $\gamma^3 = (1\ 4\ 2\ 5\ 3)$에서는 $\pi$가 $1$을 고정하고 $2, 3, 4, 5$를 차례로 $4, 2, 5, 3$으로 보내므로 $\pi = (2\ 4\ 5\ 3)$은 홀치환이고 $\gamma^3 \in \mathcal{D}_5$이다.

**7의 증명.** $h, g \in S_5$이면 $(hgh^{-1})^2 = hg^2h^{-1}$이므로, $g$가 대표와 켤레이면 $g^2$는 대표의 제곱과 켤레이다. 따라서 켤레류의 (1)에 의해 일곱 대표의 제곱이 든 켤레류만 보면 된다. 순환치환의 (5)에 의해 $(1\ 2)^2 = i$이고, 서로소인 순환치환은 교환되므로 $((1\ 2)(3\ 4))^2 = (1\ 2)^2(3\ 4)^2 = i$이다. 순환치환의 (4)와 (1)에 의해 $(1\ 2\ 3)^2 = (1\ 2\ 3)^{-1} = (3\ 2\ 1)$은 길이 $3$인 순환치환이고, 같은 방식으로 $((1\ 2\ 3)(4\ 5))^2 = (1\ 2\ 3)^2 = (1\ 3\ 2)$이다. $(1\ 2\ 3\ 4)^2$는 $1, 2, 3, 4, 5$를 차례로 $3, 4, 1, 2, 5$로 보내므로 $(1\ 3)(2\ 4)$이다. $\gamma^2$는 (6)에 의해 길이 $5$인 순환치환이다. (1)의 모양에 의해 이 제곱들은 차례로 $\mathcal{C}_1$, $\mathcal{C}_1$, $\mathcal{C}_1$, $\mathcal{C}_4$, $\mathcal{C}_3$, $\mathcal{C}_4$, $\mathcal{C}_7$에 든다. $\blacksquare$
:::
