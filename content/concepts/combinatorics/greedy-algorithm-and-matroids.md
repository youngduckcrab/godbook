---
title: 탐욕 알고리즘과 매트로이드
title_en: The Greedy Algorithm and Matroids
aliases: [탐욕 알고리즘, 탐욕 알고리즘과 매트로이드, 무게가 가장 큰 기저, 무게가 가장 작은 기저, greedy algorithm, matroids and the greedy algorithm, maximum weight basis, minimum weight basis]
kind: theorem
field: combinatorics
msc: ["05B35", "90C27"]
level: undergrad
summary: 원소마다 무게가 있을 때 무거운 것부터 보며 독립이 유지되면 넣는 방법을 탐욕 알고리즘이라 한다. 매트로이드에서는 이 방법이 언제나 무게가 가장 큰 기저를 준다. 거꾸로 부분집합으로 닫힌 모임에서 이 방법이 음이 아닌 모든 정수 무게에 대하여 언제나 가장 무거운 집합을 주면 그 모임은 매트로이드의 독립집합의 모임이다.
requires: [set, subset, set-operations, power-set, function, recursion-theorem, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, mathematical-induction, order-properties-of-reals, sum-over-a-finite-set, matroid, bases-of-a-matroid]
proof: full
sources:
  - ref: ardila-geometry-of-geometries
    loc: "4.3 Combinatorial optimization and generalized permutahedra, p.10"
    checked: original
    note: "무게가 가장 작은 원소부터 더하는 알고리즘이 무게가 가장 작은 기저를 주고, 거꾸로 이 알고리즘이 모든 무게에서 성립하는 것이 매트로이드의 특징이라는 진술이 증명 없이 있다. 여기서는 무거운 것부터 보는 꼴을 앞에 두고 가장 작은 무게는 (4)로 옮겼다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "8.1 Definition of matroid polytope, p.35"
    checked: original
    note: "무게가 가장 큰 기저를 고르는 꼴로 알고리즘을 적고, 매트로이드가 이 알고리즘이 성공하는 구조로 특징지어진다고 증명 없이 적는다."
  - ref: afp-posets-and-matroids
    loc: "Matroids/MinWeightBasis.thy:60 (exists_greater), 200 (greedy_approach_leads_to_minBasis)"
    checked: original
    note: "무게가 가장 작은 기저에 관한 형식 증명이다. 결과보다 가벼운 기저가 있으면 무게 순서로 적었을 때 어느 자리에서 더 가벼운 원소가 있다는 것을 쓴다. (2)의 (ii)의 증명은 이것과 같은 생각을 모든 자리의 비교로 적은 것이다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.2 Proposition 7.2.2 의 5, p.112"
    checked: original
    note: "독립집합의 조건 (I3) 대신, 모든 무게 함수에서 가벼운 원소부터 더하는 알고리즘이 무게가 가장 작은 극대 원소를 준다는 조건 (I3’)을 써서 매트로이드를 정할 수 있다고 적는다. (3), (4)에 해당하고 증명은 없다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 예의 수를 따졌다. 횡단 매트로이드의 마이너에 관한 출처의 문장이 뒤바뀐 것을 원문에서 확인했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드와 조건 (ㄱ), (ㄴ), (ㄷ)은 [[matroid]], 기저와 $r(M)$은 [[bases-of-a-matroid|매트로이드의 기저]]의 것이다. $\mathscr{P}(E)$는 [[power-set]]이고, 실숫값 함수의 합 $\sum_{e \in A} w(e)$와 나열은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. [[finite-set|유한집합]] $A$의 원소의 개수를 $|A|$로 쓴다.

$E$는 원소를 $n$개 갖는 유한집합이고, $\mathscr{I} \subseteq \mathscr{P}(E)$는 매트로이드의 조건 가운데 (ㄱ)과 (ㄴ)을 만족한다고 하자. 곧 $\emptyset \in \mathscr{I}$이고, $\mathscr{I}$의 원소의 부분집합은 $\mathscr{I}$의 원소이다. $w : E \to \mathbb{R}$는 함수이다. $w(e)$를 $e$의 **무게**(weight)라 하고, $A \subseteq E$의 무게를 $w(A) = \sum_{e \in A} w(e)$로 정한다.

**무게 순서.** $E$의 나열 $e_1, \dots, e_n$이 $w(e_1) \ge w(e_2) \ge \dots \ge w(e_n)$을 만족하면 무게가 **커지지 않는 나열**이라 하고, $w(e_1) \le w(e_2) \le \dots \le w(e_n)$을 만족하면 무게가 **작아지지 않는 나열**이라 한다. 두 가지 나열은 언제나 있다. $e = e_i$일 때 $i$를 $e$의 자리라 한다.

**탐욕 알고리즘.** $E$의 나열 $e_1, \dots, e_n$에 대하여 $G_0 = \emptyset$으로 두고, $1 \le i \le n$에서 차례로 $G'_i = G_{i-1} \cup \{e_i\}$라 하고
$$
G_i =
\begin{cases}
G'_i & (G'_i \in \mathscr{I}), \\
G_{i-1} & (G'_i \notin \mathscr{I})
\end{cases}
$$
로 정한다. $G_n$을 이 나열에 대한 **탐욕 알고리즘**(greedy algorithm)의 결과라 한다. 다음이 성립한다.

1. (결과는 더 늘릴 수 없다) 모든 $i$에서 $G_i \in \mathscr{I}$이고 $G_i = G_n \cap \{e_1, \dots, e_i\}$이다. $e \in E - G_n$이면 $G_n \cup \{e\} \notin \mathscr{I}$이다.
2. (매트로이드에서는 가장 좋다) $M = (E, \mathscr{I})$가 매트로이드이고 $e_1, \dots, e_n$이 무게가 커지지 않는 나열이라 하자.
   - (i) $G_n$은 $M$의 기저이다.
   - (ii) $r = r(M)$이라 하고 $G_n$의 원소를 자리 순서로 $g_1, \dots, g_r$, 독립집합 $I$의 원소를 자리 순서로 $b_1, \dots, b_s$라 하면, $s \le r$이고 $1 \le k \le s$에서 $w(g_k) \ge w(b_k)$이다.
   - (iii) $M$의 모든 기저 $B$에서 $w(G_n) \ge w(B)$이다. 모든 $e \in E$에서 $w(e) \ge 0$이면, $M$의 모든 독립집합 $I$에서 $w(G_n) \ge w(I)$이다.
3. (거꾸로) 값이 모두 $0$ 이상인 정수인 모든 함수 $w : E \to \mathbb{R}$와, 그 무게가 커지지 않는 모든 나열에 대하여, 탐욕 알고리즘의 결과 $G_n$이 모든 $I \in \mathscr{I}$에서 $w(G_n) \ge w(I)$를 만족한다고 하자. 그러면 $(E, \mathscr{I})$는 매트로이드이다.
4. (가장 작은 무게) $M = (E, \mathscr{I})$가 매트로이드이고 $e_1, \dots, e_n$이 무게가 작아지지 않는 나열이면, $G_n$은 $M$의 기저이고 $M$의 모든 기저 $B$에서 $w(G_n) \le w(B)$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓰고, 실수의 순서에 관하여 [[order-properties-of-reals|실수의 순서의 성질]]을 쓴다.
:::

:::english
Matroids and the conditions (ㄱ), (ㄴ), (ㄷ) are as in the entry on matroids, and bases and $r(M)$ are as in the entry on bases of a matroid. $\mathscr{P}(E)$ is the power set, and sums $\sum_{e \in A} w(e)$ of real-valued functions and enumerations are as in the entry on sums over a finite set. The number of elements of a finite set $A$ is written $|A|$.

Let $E$ be a finite set with $n$ elements, and suppose that $\mathscr{I} \subseteq \mathscr{P}(E)$ satisfies the conditions (ㄱ) and (ㄴ) of a matroid. That is, $\emptyset \in \mathscr{I}$, and every subset of a member of $\mathscr{I}$ is a member of $\mathscr{I}$. Let $w : E \to \mathbb{R}$ be a function. We call $w(e)$ the **weight** of $e$, and define the weight of $A \subseteq E$ by $w(A) = \sum_{e \in A} w(e)$.

**Order of weights.** An enumeration $e_1, \dots, e_n$ of $E$ is called an enumeration with **non-increasing** weights if $w(e_1) \ge w(e_2) \ge \dots \ge w(e_n)$, and with **non-decreasing** weights if $w(e_1) \le w(e_2) \le \dots \le w(e_n)$. Both kinds of enumeration always exist. If $e = e_i$, we call $i$ the position of $e$.

**Greedy algorithm.** For an enumeration $e_1, \dots, e_n$ of $E$, put $G_0 = \emptyset$ and, for $1 \le i \le n$ in turn, let $G'_i = G_{i-1} \cup \{e_i\}$ and
$$
G_i =
\begin{cases}
G'_i & (G'_i \in \mathscr{I}), \\
G_{i-1} & (G'_i \notin \mathscr{I}).
\end{cases}
$$
We call $G_n$ the result of the **greedy algorithm** for this enumeration. The following hold.

1. (The result cannot be extended) For every $i$ we have $G_i \in \mathscr{I}$ and $G_i = G_n \cap \{e_1, \dots, e_i\}$. If $e \in E - G_n$, then $G_n \cup \{e\} \notin \mathscr{I}$.
2. (It is optimal for a matroid) Let $M = (E, \mathscr{I})$ be a matroid and let $e_1, \dots, e_n$ be an enumeration with non-increasing weights.
   - (i) $G_n$ is a basis of $M$.
   - (ii) Let $r = r(M)$, let $g_1, \dots, g_r$ be the elements of $G_n$ in order of position, and let $b_1, \dots, b_s$ be the elements of an independent set $I$ in order of position. Then $s \le r$, and $w(g_k) \ge w(b_k)$ for $1 \le k \le s$.
   - (iii) $w(G_n) \ge w(B)$ for every basis $B$ of $M$. If $w(e) \ge 0$ for every $e \in E$, then $w(G_n) \ge w(I)$ for every independent set $I$ of $M$.
3. (Converse) Suppose that for every function $w : E \to \mathbb{R}$ all of whose values are integers at least $0$, and for every enumeration with non-increasing weights for it, the result $G_n$ of the greedy algorithm satisfies $w(G_n) \ge w(I)$ for every $I \in \mathscr{I}$. Then $(E, \mathscr{I})$ is a matroid.
4. (Smallest weight) If $M = (E, \mathscr{I})$ is a matroid and $e_1, \dots, e_n$ is an enumeration with non-decreasing weights, then $G_n$ is a basis of $M$ and $w(G_n) \le w(B)$ for every basis $B$ of $M$.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7) and (L1)–(L3), and for the order of the real numbers we use the entry on order properties of the reals.
:::

## 직관

무거운 것부터 하나씩 보며, 넣어도 규칙을 어기지 않으면 넣고 어기면 버립니다. 한 번 넣은 것은 다시 빼지 않고, 한 번 버린 것은 다시 보지 않습니다. 앞을 내다보지 않는 이런 방법은 가장 좋은 답을 놓칠 수 있습니다. 지금 욕심을 내어 고른 하나가 나중에 고를 수 있었던 둘을 막을 수 있기 때문입니다.

매트로이드에서는 그런 일이 없습니다. 탐욕으로 $k - 1$개를 골랐는데 어떤 독립집합이 앞자리에서 이미 $k$개를 가졌다면, (ㄷ)에 의해 그 가운데 하나를 우리 것에 더할 수 있었습니다. 그것은 이미 지나온 자리에 있으므로 그때 넣었어야 합니다. 그래서 탐욕의 $k$번째 원소는 어떤 경쟁자의 $k$번째 원소보다도 가볍지 않습니다.

거꾸로 (ㄷ)이 깨지는 곳이 있으면 그곳에 함정을 놓을 수 있습니다. 늘릴 수 없는 작은 $I$에는 조금 더 무거운 무게를, 더 큰 $J$의 나머지에는 조금 가벼운 무게를 주면 탐욕 알고리즘은 $I$를 먼저 집고 거기서 멈춥니다. (ㄱ)과 (ㄴ)을 만족하는 모임 가운데 탐욕이 언제나 통하는 것이 바로 매트로이드입니다.

## 증명

:::idea
(2)는 $k$번째 원소끼리 견주어 (ㄷ)을 한 번 쓴다. (3)은 (ㄷ)이 깨지는 $I$, $J$에서 $|I| = k$일 때 $I$에 무게 $k + 2$, $J - I$에 $k + 1$, 나머지에 $0$을 주면 $k(k + 2) < (k + 1)^2$이라는 것이다.
:::

:::hint
$b_k$의 자리가 $g_k$의 자리보다 앞이라고 가정하고, $\{g_1, \dots, g_{k-1}\}$과 $\{b_1, \dots, b_k\}$에 (ㄷ)을 써 보십시오.
:::

:::hint
(3)에서 $I$를 $J$의 원소로 늘릴 수 없다면, $I$의 원소를 $J - I$의 원소보다 조금만 무겁게 했을 때 탐욕 알고리즘은 무엇을 고릅니까?
:::

:::proof
**나열이 있다는 것의 증명.** $n$에 관한 [[mathematical-induction|귀납법]]을 쓴다. $n = 0$이면 빈 나열이다. $e \in E$를 하나 빼고 얻은 $n - 1$개의 나열이 무게가 커지지 않으면, 무게가 $w(e)$ 이상인 항이 모두 앞에 모여 있으므로 그 바로 뒤에 $e$를 끼워 넣는다. 무게가 작아지지 않는 나열은 이것을 거꾸로 읽은 것이다.

**(1)의 증명.** 정의에 의해 $G_{i-1} \subseteq G_i \subseteq G_{i-1} \cup \{e_i\}$이고, $\emptyset \in \mathscr{I}$이므로 $i$에 관한 귀납으로 $G_i \in \mathscr{I}$이다. $G_n$의 원소 가운데 $G_i$에 없는 것은 $e_{i+1}, \dots, e_n$ 가운데 하나이므로 $G_i = G_n \cap \{e_1, \dots, e_i\}$이다. $e = e_i \notin G_n$이면 $e_i$를 넣지 않았으므로 $G_{i-1} \cup \{e_i\} \notin \mathscr{I}$이다. $G_n \cup \{e_i\}$는 이 집합을 품으므로 (ㄴ)에 의해 $\mathscr{I}$의 원소가 아니다.

**(2)의 증명.** (i): (1)에 의해 $G_n$은 독립집합이고, $G_n$을 품는 독립집합이 $G_n$과 다르면 그 집합의 원소 $e \notin G_n$에 대하여 $G_n \cup \{e\}$가 (ㄴ)에 의해 독립이 되어 (1)에 모순이다. 따라서 $G_n$은 기저이고 $|G_n| = r$이다.

(ii): [[bases-of-a-matroid|매트로이드의 기저]]의 (1)의 (ii)에 의해 $s \le r$이다. $1 \le k \le s$이고 $b_k$의 자리가 $g_k$의 자리보다 앞이라고 가정하자. $I' = \{g_1, \dots, g_{k-1}\}$과 $J' = \{b_1, \dots, b_k\}$는 독립집합이고 $|I'| = k - 1 < k = |J'|$이므로 (ㄷ)에 의해 $I' \cup \{b_i\}$가 독립인 $b_i \in J' - I'$이 있다. $b_i$의 자리를 $t$라 하면 $t$는 $b_k$의 자리 이하이고, 따라서 $g_k$의 자리보다 작다. $G_{t-1}$은 $G_n$의 원소 가운데 자리가 $t$보다 앞인 것의 모임이므로 $G_{t-1} \subseteq I'$이다. 따라서 $G_{t-1} \cup \{b_i\} \subseteq I' \cup \{b_i\}$는 독립이고, 알고리즘은 $b_i$를 넣는다. 그러면 $b_i$는 $G_n$의 원소이면서 $g_k$보다 앞자리에 있으므로 $b_i \in I'$이 되어 모순이다. 그러므로 $g_k$의 자리는 $b_k$의 자리 이하이고, 나열의 무게가 커지지 않으므로 $w(g_k) \ge w(b_k)$이다.

(iii): $B$가 기저이면 $s = r$이므로 (ii)의 부등식을 모두 더하면 $w(G_n) \ge w(B)$이다. 모든 무게가 $0$ 이상이면, 독립집합 $I$에 대하여
$$
\begin{aligned}
w(I) &= \sum_{k=1}^{s} w(b_k) \le \sum_{k=1}^{s} w(g_k) \\
&\le \sum_{k=1}^{r} w(g_k) = w(G_n)
\end{aligned}
$$
이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii), (5)의 (iii)).

**(3)의 증명.** (ㄷ)만 보이면 된다. $I, J \in \mathscr{I}$이고 $|I| < |J|$인데 $I \cup \{e\} \in \mathscr{I}$인 $e \in J - I$가 없다고 가정하자. $k = |I|$라 하고
$$
w(e) =
\begin{cases}
k + 2 & (e \in I), \\
k + 1 & (e \in J - I), \\
0 & (e \in E - (I \cup J))
\end{cases}
$$
로 정한다. $k + 2 > k + 1 > 0$이므로 무게가 커지지 않는 나열은 $I$의 원소를 먼저, 그다음에 $J - I$의 원소를, 끝에 나머지를 늘어놓는다. $I$의 부분집합은 $\mathscr{I}$에 속하므로 처음 $k$걸음에서 $I$의 원소를 모두 넣어 $G_k = I$이다. $e \in J - I$이면 $I \cup \{e\} \notin \mathscr{I}$이므로 그다음 걸음들에서는 아무것도 넣지 않는다. 그 뒤에 넣는 원소의 무게는 $0$이다. 따라서 $w(G_n) = k(k + 2)$이다. 한편 $J$의 원소의 무게는 모두 $k + 1$ 이상이고 $|J| \ge k + 1$이므로
$$
\begin{aligned}
w(J) &\ge (k + 1)^2 = k(k + 2) + 1 \\
&> w(G_n)
\end{aligned}
$$
이다. 이것은 가정에 모순이다.

**(4)의 증명.** 함수 $-w$에 (2)를 쓴다. $w$의 무게가 작아지지 않는 나열은 $-w$의 무게가 커지지 않는 나열이고, 탐욕 알고리즘은 나열만으로 정해지므로 결과가 같다. $-w(G_n) \ge -w(B)$이므로 $w(G_n) \le w(B)$이다.
:::

## 예시와 반례

:::example[두 묶음에서 하나씩 고르기]
$E = \{1, 2, 3, 4\}$이고 독립집합이 $\{1, 2\}$에서 많아야 하나, $\{3, 4\}$에서 많아야 하나를 고른 집합이라 합시다. 무게가 $w(1) = 5$, $w(2) = 4$, $w(3) = 1$, $w(4) = 2$이면 나열은 $1, 2, 4, 3$이고, $1$을 넣고 $2$를 버리고 $4$를 넣고 $3$을 버려 $\{1, 4\}$를 얻습니다. 무게 $7$은 네 기저의 무게 $6, 7, 5, 6$ 가운데 가장 큽니다.
:::

:::example[벡터에서 무거운 기저 고르기]
유한 개의 벡터에 무게가 있을 때, 무거운 것부터 보며 이미 고른 벡터들의 일차결합이 아니면 넣습니다. 이렇게 얻은 것이, 주어진 벡터들에서 골라 그 벡터들이 생성하는 부분공간의 기저가 되게 한 것 가운데 무게의 합이 가장 큰 것입니다. 벡터의 성분이 무게와 어떤 관계인지는 상관이 없습니다.
:::

:::counterexample[매칭에서는 탐욕이 실패한다]
꼭짓점 $1, 2, 3, 4$를 차례로 이은 그래프의 변에 무게 $w(\{1, 2\}) = 2$, $w(\{2, 3\}) = 3$, $w(\{3, 4\}) = 2$를 주고 매칭 가운데 무거운 것을 찾아봅시다. 매칭 전체의 모임은 (ㄱ)과 (ㄴ)을 만족합니다. 탐욕 알고리즘은 $\{2, 3\}$을 먼저 넣고 나머지를 버려 무게 $3$을 얻지만, $\{\{1, 2\}, \{3, 4\}\}$의 무게는 $4$입니다. 매칭 전체의 모임이 매트로이드가 아니라는 것이 이렇게 드러납니다.
:::

:::counterexample[음수인 무게가 있으면 기저끼리만 견준다]
$E = \{1\}$이고 $\{1\}$이 독립이며 $w(1) = -1$이면 탐욕 알고리즘의 결과는 $\{1\}$이고 무게는 $-1$입니다. 독립집합 $\emptyset$의 무게 $0$보다 작습니다. (2)의 (iii)의 둘째 문장에 무게가 $0$ 이상이라는 조건이 있는 까닭입니다.
:::

## 확인 질문

:::check[무게가 모두 같으면 (2)는 무엇을 말하는가?]
모든 기저의 무게가 (공통의 무게)와 $r(M)$의 곱이므로 비교는 저절로 성립합니다. 남는 말은 (i), 곧 어떤 순서로 보든 탐욕으로 얻은 것이 기저라는 것입니다.
:::

:::check[(3)에서 무게를 하나만 확인해도 되는가?]
안 됩니다. 무게가 모두 $0$이면 어떤 모임에서도 $w(G_n) = 0 = w(I)$이므로 아무것도 알 수 없습니다. 증명은 (ㄷ)이 깨지는 $I$, $J$에 맞춘 무게를 씁니다.
:::
