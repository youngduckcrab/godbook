---
title: 여러 색의 램지 정리
title_en: Ramsey's Theorem for Several Colors
aliases: [여러 색의 램지 수, 같은 색 삼각형의 램지 수, multicolor Ramsey numbers, multicolor Ramsey theorem]
kind: theorem
field: combinatorics
msc: ["05D10", "05C55"]
level: undergrad
summary: "유한집합의 원소 2개인 부분집합을 r 가지 색으로 칠할 때, 원소가 충분히 많으면 어떤 색 i 로 모든 쌍이 칠해진 원소 sᵢ 개의 부분집합이 있다. 가장 작은 원소의 개수를 Rᵣ(s₁, …, sᵣ) 라 한다. 두 색을 한 색으로 합쳐 존재를 증명하고, 세 원소의 경우에 Rᵣ(3) ≤ 3·r! 을 증명한다."
requires: [set, subset, function, function-composition, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, mathematical-induction, adding-or-removing-an-element, image-and-preimage, number-of-subsets-of-given-size, generalized-pigeonhole-principle, factorial, graph-homogeneous-set, ramsey-number, small-ramsey-numbers]
proof: full
sources:
  - ref: conlon-fox-sudakov-graph-ramsey-theory
    loc: "1 Introduction, p.2; 2.1 Complete graphs, p.6"
    checked: original
    note: "p.2 는 q ≥ 2 와 아무 k-uniform hypergraph H_1, …, H_q 에 대하여 q 가지 색의 모든 색칠에 어떤 i 의 i 번째 색으로 칠해진 H_i 가 있게 되는 가장 작은 자연수를 램지 수로 정의한다. k = 2 이고 H_i 가 꼭짓점 s_i 개의 완전그래프인 경우가 (1)이다. p.6 은 r(t; q) ≤ q^{qt} 를 Erdős–Szekeres 의 논법을 넓혀 얻는다고 적고, t = 3 에서 상수 c, c′ 에 대하여 2^{c′q} ≤ r(3; q) ≤ c·q! 이며 c ≤ e 라고 적는다. (3)의 상한은 c 자리에 e 보다 큰 3 을 둔 것이다."
  - ref: gasarch-termination-and-ramsey
    loc: "부록 C, Notation C.7, p.36–37; Theorem C.11, p.40; Theorem C.13, p.42; Theorem C.17, p.44"
    checked: original
    note: "Theorem C.11 은 모든 c 와 m 에 대하여 R_c(m) 이 있다는 것이고, 증명은 'an easy exercise' 로 남긴다. 출처는 두 색의 경우(Theorem C.10)를 무한 램지 정리에서 이끌어 낸다. 이 항목은 두 색의 램지 수에서 색을 합치는 귀납법으로 증명한다. Theorem C.13 은 상한 R_c(m) ≤ c^{cm−c+1} 을, Theorem C.17 은 색마다 크기가 다른 R_c(a_1, …, a_c) 의 상한을 진술하고 역시 증명을 'an easy exercise' 로 남긴다. (1)의 (iii)은 상한을 식으로 풀지 않고 램지 수 사이의 부등식으로 둔다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.6 The Pigeonhole Principle, Example 1.6.8 뒤 문단, p.34"
    checked: original
    note: "출처는 R(i_1, …, i_m) 을 K_n 의 변을 m 가지 색으로 칠할 때 어떤 j 의 색 C_j 로 칠해진 K_{i_j} 가 있는 가장 작은 n 으로 정의하고, 그런 n 이 있다는 것은 Ramsey 가 증명했다고 적는다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.3 A first fact: The Ramsey number R(3, 3) = 6, Proposition 2.3.5 뒤의 문단, p.18–19"
    checked: original
    note: "출처는 완전그래프의 변을 k 가지 색으로 칠하는 경우로 넓힌 것을 Ramsey's theorem 이라 부른다고 말하고, 진술과 증명은 다른 문헌에 맡긴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍의 색칠과 "색 $j$로 동질"은 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이고, $\operatorname{R}(s, t)$는 [[ramsey-number|두 색의 램지 수]]의 것이다. $\mathscr{P}_2(V)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이고, 계승 $r!$은 [[factorial|계승]]의 것이다.

$r$과 $s_1, \dots, s_r$이 자연수라 하자. 자연수 $n$이 **$(s_1, \dots, s_r)$ 성질**을 갖는다는 것은 정확히, $|V| = n$인 모든 집합 $V$와 모든 쌍의 색칠 $c : \mathscr{P}_2(V) \to \{1, \dots, r\}$에 대하여 $|A| = s_i$이고 색 $i$로 동질인 $A \subseteq V$가 있는 $i \in \{1, \dots, r\}$이 있다는 것이다.

다음이 성립한다.

1. (여러 색의 램지 수) $(s_1, \dots, s_r)$ 성질을 갖는 자연수가 있다. 그 가운데 가장 작은 것을 $\operatorname{R}_r(s_1, \dots, s_r)$로 쓴다.
   - (i) $V$가 $|V| \ge \operatorname{R}_r(s_1, \dots, s_r)$인 유한집합이고 $c : \mathscr{P}_2(V) \to \{1, \dots, r\}$이 쌍의 색칠이면, $|A| = s_i$이고 색 $i$로 동질인 $A \subseteq V$가 있는 $i \in \{1, \dots, r\}$이 있다.
   - (ii) $\operatorname{R}_1(s) = s$이고 $\operatorname{R}_2(s, t) = \operatorname{R}(s, t)$이다.
   - (iii) $r \ge 3$이고 $q = \operatorname{R}(s_{r - 1}, s_r)$이면
     $$
     \begin{aligned}
     &\operatorname{R}_r(s_1, \dots, s_r) \\
     &\quad \le \operatorname{R}_{r - 1}(s_1, \dots, s_{r - 2}, q)
     \end{aligned}
     $$
     이다.
   - (iv) $k$가 자연수일 때 $s_1 = \cdots = s_r = k$인 램지 수를 $\operatorname{R}_r(k)$로 쓴다. $C$가 원소를 $r$개 갖는 집합이고 $V$가 $|V| \ge \operatorname{R}_r(k)$인 유한집합이면, 모든 쌍의 색칠 $c : \mathscr{P}_2(V) \to C$에 대하여 $|A| = k$이고 어떤 $j \in C$의 색 $j$로 동질인 $A \subseteq V$가 있다.
2. (같은 색의 세 쌍) $r \ge 2$이면 $\operatorname{R}_r(3) \le r(\operatorname{R}_{r - 1}(3) - 1) + 2$이다.
3. (계승 상한) $\operatorname{R}_r(3) \le 3 \cdot r!$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1), (Z3)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 2를 쓴다.
:::

:::english
Colorings of pairs and "homogeneous of color $j$" are as in the entry on homogeneous sets, and $\operatorname{R}(s, t)$ as in the entry on Ramsey numbers for two colors. The set $\mathscr{P}_2(V)$ is as in the entry on the number of subsets of a given size, and the factorial $r!$ as in the entry on factorials.

Let $r$ and $s_1, \dots, s_r$ be natural numbers. A natural number $n$ has the **$(s_1, \dots, s_r)$ property** exactly when, for every set $V$ with $|V| = n$ and every coloring of the pairs $c : \mathscr{P}_2(V) \to \{1, \dots, r\}$, there is $i \in \{1, \dots, r\}$ for which some $A \subseteq V$ with $|A| = s_i$ is homogeneous of color $i$.

The following hold.

1. (Ramsey numbers for several colors) There is a natural number with the $(s_1, \dots, s_r)$ property. The least one is denoted $\operatorname{R}_r(s_1, \dots, s_r)$.
   - (i) If $V$ is a finite set with $|V| \ge \operatorname{R}_r(s_1, \dots, s_r)$ and $c : \mathscr{P}_2(V) \to \{1, \dots, r\}$ is a coloring of the pairs, then there is $i \in \{1, \dots, r\}$ for which some $A \subseteq V$ with $|A| = s_i$ is homogeneous of color $i$.
   - (ii) $\operatorname{R}_1(s) = s$ and $\operatorname{R}_2(s, t) = \operatorname{R}(s, t)$.
   - (iii) If $r \ge 3$ and $q = \operatorname{R}(s_{r - 1}, s_r)$, then
     $$
     \begin{aligned}
     &\operatorname{R}_r(s_1, \dots, s_r) \\
     &\quad \le \operatorname{R}_{r - 1}(s_1, \dots, s_{r - 2}, q).
     \end{aligned}
     $$
   - (iv) For a natural number $k$, the Ramsey number with $s_1 = \cdots = s_r = k$ is denoted $\operatorname{R}_r(k)$. If $C$ is a set with $r$ elements and $V$ is a finite set with $|V| \ge \operatorname{R}_r(k)$, then for every coloring of the pairs $c : \mathscr{P}_2(V) \to C$ there is $A \subseteq V$ with $|A| = k$ that is homogeneous of color $j$ for some $j \in C$.
2. (Three pairs of the same color) If $r \ge 2$, then $\operatorname{R}_r(3) \le r(\operatorname{R}_{r - 1}(3) - 1) + 2$.
3. (Factorial bound) $\operatorname{R}_r(3) \le 3 \cdot r!$.

In the proofs we use, for the arithmetic and the order of integers, (Z1) and (Z3) of the entry on prime numbers and the arithmetic rules, (Z5)–(Z7), (L1)–(L3) and item 2 of the statement of the well-ordering principle.
:::

## 직관

색이 셋이면 그래프 하나로 "변이 있다"와 "없다"를 나누는 방법이 통하지 않습니다. 그 대신 색맹인 사람의 눈을 빌립니다. 빨강, 초록, 파랑으로 칠한 쌍을 초록과 파랑을 가리지 못하는 사람이 보면 두 색입니다. 그 사람이 찾은 "초록이거나 파랑인" 무리가 충분히 크면, 이번에는 그 무리 안에서 초록과 파랑을 가려 보고 두 색의 램지 정리를 한 번 더 씁니다. (1)의 (iii)은 이 두 단계를 부등식으로 적은 것입니다.

이렇게 얻는 상한에는 두 색의 램지 수가 거듭 들어갑니다. 같은 색의 세 쌍만 찾는다면 한 원소에서 뻗어 나가는 쌍의 색을 세는 방법도 있습니다. 한 원소 $v$에서 같은 색 $i$로 이어진 상대가 많으면, 그 상대들 사이에 색 $i$가 하나라도 있으면 $v$와 함께 세 쌍이 완성되고, 하나도 없으면 그 상대들은 색을 하나 덜 쓴 색칠입니다. 이것이 (2)입니다. (2)의 오른쪽은 $r \cdot \operatorname{R}_{r - 1}(3)$을 넘지 않으므로, 색을 하나씩 늘려 가면 (3)의 계승이 나옵니다.

## 증명

:::idea
(1)의 존재는 $r$에 대한 귀납법이다. 마지막 두 색을 한 색으로 합친 색칠에 귀납 가정을 쓰고, 합친 색으로 동질인 집합에 두 색의 램지 정리를 쓴다. (2)는 한 원소에서 나가는 쌍에 비둘기집 원리를 쓰고, (3)은 (2)를 되풀이하는 귀납법이다.
:::

:::hint
(1)의 (iii)에서 합친 색으로 동질인 집합의 크기를 얼마로 잡아야 그 안에서 두 색의 램지 정리를 쓸 수 있는지 생각해 보세요. 그 크기가 $q = \operatorname{R}(s_{r - 1}, s_r)$입니다.
:::

:::proof
**(위로 이어진다)** $n$이 $(s_1, \dots, s_r)$ 성질을 갖고 $V$가 $|V| \ge n$인 유한집합이며 $c : \mathscr{P}_2(V) \to \{1, \dots, r\}$이 쌍의 색칠이라 하자. $\{1, \dots, n\}$에서 $V$로의 단사가 있으므로([[number-of-elements-is-unique]]의 3) 그 상 $W \subseteq V$는 원소가 $n$개이다. $\mathscr{P}_2(W) \subseteq \mathscr{P}_2(V)$이므로 $c$를 $\mathscr{P}_2(W)$로 제한한 것은 $W$의 쌍의 색칠이고, $|A| = s_i$이고 색 $i$로 동질인 $A \subseteq W$가 있는 $i$가 있다. $A$는 $V$의 부분집합이고 $c$에 대해서도 색 $i$로 동질이다. 따라서 가장 작은 수가 있기만 하면 (i)이 성립한다. 이것을 (가)라 하자.

**(1)의 증명.** 먼저 $r = 1$이면 $\{1\}$로 가는 색칠은 모든 쌍에 $1$을 준다. $|V| = s_1$이면 $A = V$가 색 $1$로 동질이고 $|A| = s_1$이다. $|V| < s_1$이면 원소가 $s_1$개인 $A \subseteq V$가 없다. 따라서 $s_1$은 $(s_1)$ 성질을 갖는 가장 작은 자연수이다.

$r = 2$라 하자. [[ramsey-number|두 색의 램지 수]]의 (5)에 $p = 1$, $q = 2$를 넣으면 $\operatorname{R}(s_1, s_2)$는 $(s_1, s_2)$ 성질을 갖는다. $n < \operatorname{R}(s_1, s_2)$인 자연수 $n$에서는 같은 (5)의 둘째 문장이 주는 $\{1, \dots, n\}$의 쌍의 색칠 때문에 $n$은 그 성질을 갖지 않는다. 따라서 가장 작은 자연수는 $\operatorname{R}(s_1, s_2)$이다. (ii)가 증명되었다.

이제 $r \ge 2$에 대한 [[mathematical-induction|수학적 귀납법]]으로 "모든 자연수 $s_1, \dots, s_r$에 대하여 $(s_1, \dots, s_r)$ 성질을 갖는 자연수가 있다"를 보인다. $r = 2$는 위에서 보였다. $r \ge 3$이고 $r - 1$에서 성립한다고 하자. $q = \operatorname{R}(s_{r - 1}, s_r)$, $m = \operatorname{R}_{r - 1}(s_1, \dots, s_{r - 2}, q)$라 하자. 귀납 가정과 [[well-ordering-principle|정렬 원리]]의 2에 의해 $m$이 정해진다. $m$이 $(s_1, \dots, s_r)$ 성질을 갖는다는 것을 보인다. $|V| = m$이고 $c : \mathscr{P}_2(V) \to \{1, \dots, r\}$이 쌍의 색칠이라 하자. $c(e) = r$이면 $c'(e) = r - 1$, 아니면 $c'(e) = c(e)$로 $c' : \mathscr{P}_2(V) \to \{1, \dots, r - 1\}$을 정한다. $m$의 성질에 의해 다음 두 경우 가운데 하나가 성립한다.

*경우 1: 어떤 $i \le r - 2$에서 $|A| = s_i$이고 $c'$에 대하여 색 $i$로 동질인 $A$가 있다.* $e \in \mathscr{P}_2(A)$이면 $c'(e) = i \ne r - 1$이므로 $c(e) = i$이다. 따라서 $A$는 $c$에 대해서도 색 $i$로 동질이다.

*경우 2: $|B| = q$이고 $c'$에 대하여 색 $r - 1$로 동질인 $B$가 있다.* $e \in \mathscr{P}_2(B)$이면 $c(e) \in \{r - 1, r\}$이다. $|B| = \operatorname{R}(s_{r - 1}, s_r)$이므로 두 색의 램지 수의 (5)에 의해 $|A| = s_{r - 1}$이고 색 $r - 1$로 동질인 $A \subseteq B$가 있거나 $|A| = s_r$이고 색 $r$로 동질인 $A \subseteq B$가 있다.

두 경우 모두 구하는 $A$가 있으므로 $m$은 $(s_1, \dots, s_r)$ 성질을 갖는다. 귀납법이 끝났고, 정렬 원리의 2에 의해 가장 작은 수 $\operatorname{R}_r(s_1, \dots, s_r)$가 있으며 그것은 $m$ 이하이다. 이것이 (iii)이고, (i)은 (가)이다.

(iv) $|C| = r$이므로 전단사 $h : \{1, \dots, r\} \to C$가 있다. $h^{-1} \circ c : \mathscr{P}_2(V) \to \{1, \dots, r\}$에 (i)을 쓰면 $|A| = k$이고 $h^{-1} \circ c$에 대하여 색 $i$로 동질인 $A$가 있다. 이 $A$는 $c$에 대하여 색 $h(i)$로 동질이다.

**(2)의 증명.** $m = \operatorname{R}_{r - 1}(3)$, $n = r(m - 1) + 2$라 하고, $n$이 성분 $r$개가 모두 $3$인 $(3, \dots, 3)$ 성질을 갖는다는 것을 보인다. $|V| = n$이고 $c : \mathscr{P}_2(V) \to \{1, \dots, r\}$이 쌍의 색칠이라 하자. $n \ge 2$이므로 $v \in V$가 있고, [[adding-or-removing-an-element]]의 (b)에 의해 $U = V - \{v\}$는 원소를 $r(m - 1) + 1$개 갖는다. $u \in U$에 $c(\{v, u\})$를 주는 함수 $g : U \to \{1, \dots, r\}$에 [[generalized-pigeonhole-principle|일반화한 비둘기집 원리]]의 (1)을 쓰자. $|U| > (m - 1) \cdot r$이므로 $S = g^{-1}(\{i\})$의 원소가 $m$개 이상인 $i$가 있다.

*경우 1: $c(\{x, y\}) = i$인 서로 다른 $x, y \in S$가 있다.* $\{v, x, y\}$는 원소가 $3$개이고 세 쌍의 색이 모두 $i$이다.

*경우 2: 그런 $x$, $y$가 없다.* $S$의 쌍의 색은 모두 원소가 $r - 1$개인 집합 $\{1, \dots, r\} - \{i\}$에 속한다. $|S| \ge m = \operatorname{R}_{r - 1}(3)$이므로 (1)의 (iv)에 의해 $|A| = 3$이고 어떤 $j \in \{1, \dots, r\} - \{i\}$의 색 $j$로 동질인 $A \subseteq S$가 있다.

**(3)의 증명.** $r$에 대한 귀납법으로 보인다. (1)의 (ii)에 의해 $\operatorname{R}_1(3) = 3 = 3 \cdot 1!$이다. $r \ge 2$이고 $\operatorname{R}_{r - 1}(3) \le 3 \cdot (r - 1)!$이라 하자. (2)와 (Z3), [[factorial|계승]]의 1에 의해
$$
\begin{aligned}
\operatorname{R}_r(3) &\le r\bigl(3 \cdot (r - 1)! - 1\bigr) + 2 \\
&= 3 \cdot r! - (r - 2) \\
&\le 3 \cdot r!
\end{aligned}
$$
이다. 마지막 부등식은 $r \ge 2$에서 나온다.
:::

## 예시와 반례

:::example[세 색의 상한]
$r = 2$이면 (2)는 $\operatorname{R}_2(3) \le 2(3 - 1) + 2 = 6$이고, 이것은 $\operatorname{R}(3, 3) \le 6$입니다. $r = 3$이면 $\operatorname{R}_2(3) \le 6$을 넣어 $\operatorname{R}_3(3) \le 3(6 - 1) + 2 = 17$입니다. (3)은 조금 더 큰 $3 \cdot 3! = 18$을 줍니다. 한편 [[small-ramsey-numbers|작은 램지 수]]의 (3)에 의해 $\operatorname{R}(3, 3) = 6$이므로, (1)의 (iii)만 쓰면 $\operatorname{R}_3(3) \le \operatorname{R}_2(3, 6) = \operatorname{R}(3, 6)$입니다.
:::

:::example[크기가 1이나 2인 경우]
$s_1 = 1$이면 $\operatorname{R}_r(1, s_2, \dots, s_r) = 1$입니다. 원소가 하나인 집합은 색 $1$로 동질이기 때문입니다. $r = 3$이고 크기가 모두 $2$이면 $\operatorname{R}_3(2) = 2$입니다. 원소가 $2$개인 집합에는 쌍이 하나 있고, 그 쌍은 자신의 색으로 동질입니다. 원소가 $1$개인 집합에는 원소가 $2$개인 부분집합이 없습니다.
:::

:::counterexample[색의 개수를 정하지 않은 경우]
쌍마다 서로 다른 색을 주면 원소가 아무리 많은 유한집합에서도 같은 색의 두 쌍조차 없습니다. $V$의 쌍의 색칠 $c : \mathscr{P}_2(V) \to \mathscr{P}_2(V)$를 $c(e) = e$로 두면 원소가 $3$개인 동질 부분집합이 없습니다. $\operatorname{R}_r(3)$이 있다는 것은 색의 개수 $r$을 먼저 정해 놓았을 때의 이야기입니다.
:::

## 확인 질문

:::check[(3)의 상한은 r = 2 에서 참값과 같은가?]
같습니다. $3 \cdot 2! = 6$이고 $\operatorname{R}_2(3) = \operatorname{R}(3, 3) = 6$입니다. $r = 1$에서도 $3 \cdot 1! = 3 = \operatorname{R}_1(3)$입니다. $r = 3$에서는 (2)에서 얻는 $17$이 $18$보다 작으므로 같지 않습니다.
:::

:::check[원소가 1000개인 집합의 쌍을 다섯 색으로 칠하면 같은 색의 세 쌍을 갖는 세 원소가 반드시 있는가?]
그렇습니다. (3)에 의해 $\operatorname{R}_5(3) \le 3 \cdot 5! = 360 \le 1000$이므로 (1)의 (iv)를 쓸 수 있습니다.
:::
