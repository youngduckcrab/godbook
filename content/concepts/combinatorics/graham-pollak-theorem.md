---
title: 그레이엄–폴락 정리
title_en: The Graham–Pollak Theorem
aliases: [완전그래프의 완전 이분 분할, Graham-Pollak theorem, biclique partition, partition of a complete graph into complete bipartite graphs]
kind: theorem
field: combinatorics
msc: ["05C50", "05C70", "15A03"]
level: undergrad
summary: 꼭짓점이 n 개인 완전그래프의 변 전체를 겹치지 않게 완전 이분 그래프들로 나누려면 조각이 n − 1 개 이상 필요하다는 것을 연립일차방정식으로 증명한다. 아무 그래프에서나 조각의 수가 양수인 고윳값의 개수와 음수인 고윳값의 개수 이상이라는 것도 증명한다.
requires: [set-operations, function, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, function-space-on-a-finite-set, dimension, linear-map, kernel-and-range, rank-and-nullity, rank-nullity-theorem, inner-product-space, graph, bipartite-graph, symmetric-weight-operators, ordered-eigenvalues, courant-fischer-theorem, spectrum-closed-walks-and-diameter]
proof: full
sources:
  - ref: vishwanathan-graham-pollak
    loc: "1절 Introduction, p.1; 2절 The Proof, Theorem 1 과 그 증명, pp.1–2; 4절 On Proofs, p.4"
    checked: original
    note: "Theorem 1 이 이 항목의 (2)이다. 출처의 증명은 꼭짓점에 자연수의 이름표를 붙이는 방법을 세어 비둘기집 원리로 같은 무늬를 갖는 두 이름표를 얻고, 그 차를 합의 제곱의 전개에 넣는다. 이 항목은 같은 전개를 쓰고, 0 이 아닌 해는 차원 정리로 얻는다. 처음 증명이 실베스터의 관성 법칙을 썼다는 것은 p.1 의 말이고, 이 항목의 (4)가 관성, 곧 양수인 고윳값과 음수인 고윳값의 개수를 쓰는 꼴이다. p.4 는 원소가 둘인 체 위의 선형대수로는 조각의 수가 n/2 이상이라는 더 약한 한계를 얻는다고 적는다. 확인 질문 '증명의 해 $f$를 유리수가 아니라 원소가 둘인 체에서 찾으면 어디가 깨지는가?'와 닿는 말이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프와 완전그래프는 [[graph|그래프]], 완전 이분 그래프는 [[bipartite-graph|이분 그래프]], 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $\lambda^\downarrow_k(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 것이다.

**완전 이분 분할.** $G = (V, E)$가 그래프이고 $m \ge 0$이 정수라 하자. $1 \le k \le m$마다 $V$의 공집합이 아닌 서로소인 부분집합 $A_k$, $B_k$가 주어졌고
$$
\begin{aligned}
F_k = \bigl\{\{x, y\} :{} & x \in A_k, \\
& y \in B_k\bigr\}
\end{aligned}
$$
라 하자. $F_1, \dots, F_m$이 모두 $E$의 부분집합이고 모든 $e \in E$가 정확히 하나의 $k$에서 $F_k$의 원소이면, 쌍의 열 $(A_1, B_1), \dots, (A_m, B_m)$을 $G$의 **완전 이분 분할**(biclique partition)이라 하고 $m$을 **조각의 수**라 한다. $F_k$는 $A_k$와 $B_k$ 위의 완전 이분 그래프의 변 집합이다. $A_k \cup B_k$는 $V$가 아니어도 되고, 서로 다른 $k$의 $A_k \cup B_k$들은 겹쳐도 된다. $m = 0$이면 조건은 $E = \emptyset$이라는 것이다.

다음이 성립한다. $n = |V|$이다.

1. (합의 곱) $(A_1, B_1), \dots, (A_m, B_m)$이 $G$의 완전 이분 분할이고 $f \in \mathbb{R}^V$이면
   $$
   \begin{aligned}
   &\sum_{\{x, y\} \in E} f(x) f(y) \\
   &= \sum_{k=1}^{m} \Bigl(\sum_{x \in A_k} f(x)\Bigr) \Bigl(\sum_{y \in B_k} f(y)\Bigr)
   \end{aligned}
   $$
   이다. 왼쪽은 변 $\{x, y\}$에서의 값이 $f(x)f(y)$인 함수 $E \to \mathbb{R}$의 합이다.
2. (**그레이엄–폴락 정리**, Graham–Pollak theorem) $G$가 $V$ 위의 완전그래프이면, $G$의 모든 완전 이분 분할의 조각의 수는 $n - 1$ 이상이다.
3. (등호) $G$가 $V$ 위의 완전그래프이면 조각의 수가 $n - 1$인 $G$의 완전 이분 분할이 있다.
4. (아무 그래프) $G$의 모든 완전 이분 분할의 조각의 수는 $\lambda^\downarrow_k(G) > 0$인 $k$의 개수 이상이고, $\lambda^\downarrow_k(G) < 0$인 $k$의 개수 이상이다.
:::

:::english
Graphs and complete graphs are those of "Graph", complete bipartite graphs those of "Bipartite Graph", and sums over finite sets those of "Sum over a Finite Set". The numbers $\lambda^\downarrow_k(G)$ are those of "Closed Walks, Diameter, and the Spectrum".

**Biclique partitions.** Let $G = (V, E)$ be a graph and $m \ge 0$ an integer. For each $1 \le k \le m$ let $A_k$, $B_k$ be nonempty disjoint subsets of $V$, and let $F_k = \{\{x, y\} : x \in A_k,\ y \in B_k\}$. If $F_1, \dots, F_m$ are all subsets of $E$ and every $e \in E$ belongs to $F_k$ for exactly one $k$, then the sequence of pairs $(A_1, B_1), \dots, (A_m, B_m)$ is called a **biclique partition** of $G$, and $m$ its **number of pieces**. The set $F_k$ is the edge set of the complete bipartite graph on $A_k$ and $B_k$. The set $A_k \cup B_k$ need not be $V$, and the sets $A_k \cup B_k$ for different $k$ may overlap. If $m = 0$, the condition says that $E = \emptyset$.

The following hold, with $n = |V|$.

1. (Products of sums) If $(A_1, B_1), \dots, (A_m, B_m)$ is a biclique partition of $G$ and $f \in \mathbb{R}^V$, then $\sum_{\{x, y\} \in E} f(x) f(y) = \sum_{k=1}^{m} \bigl(\sum_{x \in A_k} f(x)\bigr) \bigl(\sum_{y \in B_k} f(y)\bigr)$. The left side is the sum of the function $E \to \mathbb{R}$ whose value at the edge $\{x, y\}$ is $f(x)f(y)$.
2. (Graham–Pollak theorem) If $G$ is the complete graph on $V$, then every biclique partition of $G$ has at least $n - 1$ pieces.
3. (Equality) If $G$ is the complete graph on $V$, then $G$ has a biclique partition with $n - 1$ pieces.
4. (Arbitrary graphs) The number of pieces of any biclique partition of $G$ is at least the number of $k$ with $\lambda^\downarrow_k(G) > 0$, and at least the number of $k$ with $\lambda^\downarrow_k(G) < 0$.
:::

## 직관

완전그래프의 변을 다 쓰는 가장 쉬운 방법은 별을 하나씩 떼는 것입니다. 한 꼭짓점과 나머지 모두를 잇는 변을 한 조각으로 떼고, 남은 꼭짓점에서 되풀이하면 조각이 $n - 1$개입니다. 큰 두 덩어리 사이의 변을 한꺼번에 떼면 조각 하나에 변이 훨씬 많이 들어가니 조각의 수가 줄 것 같습니다. 정리는 어떻게 해도 $n - 1$보다 줄지 않는다고 말합니다.

변의 개수를 세어서는 이것이 나오지 않습니다. 대신 조각 하나를 식 하나로 봅니다. 꼭짓점마다 수 $f(x)$를 적으면, 조각 하나에 든 변에서의 $f(x)f(y)$의 합은 두 일차식의 곱입니다. 그러니 $\sum_{x \in A_k} f(x) = 0$이라는 일차방정식 하나로 조각 하나를 통째로 $0$으로 만들 수 있습니다. 조각이 $n - 2$개 이하이면 이 방정식들에 전체의 합이 $0$이라는 식을 더해도 식이 미지수보다 적어, $0$이 아닌 해가 남습니다. 그 해에서는 전체의 합의 제곱이 $0$이면서 $\sum f(x)^2 > 0$과 같아야 해서 모순입니다.

조각들이 겹치지 않는다는 가정은 변마다 $f(x)f(y)$가 정확히 한 번 나온다는 곳에 쓰이고, 완전그래프라는 가정은 합의 제곱을 펼칠 때 나오는 모든 쌍이 변이라는 곳에 쓰입니다. 실수의 제곱의 합이 $0$이면 모두 $0$이라는 것이 마지막 걸음입니다.

(4)는 같은 생각을 고윳값으로 읽은 것입니다. $m$개의 방정식을 만족하는 함수들은 차원이 $n - m$ 이상인 부분공간을 이루고, 그 위에서 인접 사상의 이차식이 $0$입니다. 이차식이 $0$인 부분공간이 크면 양수인 고윳값도 음수인 고윳값도 많을 수 없습니다.

## 증명

:::idea
변마다 $f(x)f(y)$를 더한 것을 조각마다 묶으면 (1)이다. (2)는 $\sum_{A_k} f = 0$과 $\sum_V f = 0$을 함께 푼 $0$이 아닌 해를 합의 제곱의 전개에 넣는다. (4)는 $\sum_{A_k} f = 0$의 해의 부분공간을 쿠란트–피셔 정리에 넣는다.
:::

:::hint
조각이 $n - 2$개 이하일 때, 모르는 수가 $n$개이고 식이 $n - 1$개 이하인 동차 연립일차방정식을 만들어 보십시오.
:::

:::hint
$\bigl(\sum_{x \in V} f(x)\bigr)^2$을 $\sum f(x)^2$과 변에서의 합으로 나누어 적고, 뒤의 것에 (1)을 쓰십시오.
:::

:::proof
**(1).** $e \in E$를 $e \in F_k$인 하나뿐인 $k$로 보내는 함수의 섬유가 $F_1, \dots, F_m$이므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)에 의해 왼쪽은 $\sum_{k=1}^{m} \sum_{\{x, y\} \in F_k} f(x)f(y)$이다. $A_k \cap B_k = \emptyset$이므로 $(x, y)$를 $\{x, y\}$로 보내는 함수 $A_k \times B_k \to F_k$는 전단사이다. $F_k$의 원소에서 $A_k$에 있는 쪽이 $x$, $B_k$에 있는 쪽이 $y$로 정해지기 때문이다. 그러므로 같은 항목의 (3)과 (8)에 의해 안쪽 합은 $\bigl(\sum_{x \in A_k} f(x)\bigr)\bigl(\sum_{y \in B_k} f(y)\bigr)$이다.

**(2).** $m \le n - 2$인 완전 이분 분할 $(A_1, B_1), \dots, (A_m, B_m)$이 있다고 가정하자. $K = \{k \in \mathbb{Z} : 0 \le k \le m\}$이라 하고, 함수 $T : \mathbb{R}^V \to \mathbb{R}^K$를 $Tf(0) = \sum_{x \in V} f(x)$, $1 \le k \le m$이면 $Tf(k) = \sum_{x \in A_k} f(x)$로 정한다. 유한집합 위의 합의 (4)의 (i)에 의해 $T$는 선형사상이다. [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (4)에 의해 $\dim \mathbb{R}^V = n$이고 $\dim \mathbb{R}^K = m + 1 \le n - 1$이다. [[rank-nullity-theorem|차원 정리]]와 [[rank-and-nullity|계수와 퇴화차수]]의 (3)에 의해
$$
\begin{aligned}
\dim \operatorname{Ker} T &= n - \operatorname{rank} T \\
&\ge n - (m + 1) \ge 1
\end{aligned}
$$
이므로 $f \ne 0$인 $f \in \operatorname{Ker} T$가 있다.

유한집합 위의 합의 (8)과 (6)에 의해 $\bigl(\sum_{x \in V} f(x)\bigr)^2$은 순서쌍 $(x, y) \in V \times V$에서의 $f(x)f(y)$의 합이다. $x = y$인 순서쌍의 합은 $\sum_{x \in V} f(x)^2$이다. $x \ne y$인 순서쌍은 $V$의 원소가 둘인 부분집합 $\{x, y\}$마다 $(x, y)$와 $(y, x)$ 둘이고, $G$가 완전그래프이므로 이 부분집합들은 정확히 $E$의 원소이다. 따라서 (1)과 함께
$$
\begin{aligned}
&\Bigl(\sum_{x \in V} f(x)\Bigr)^2 \\
&= \sum_{x \in V} f(x)^2 + 2 \sum_{\{x, y\} \in E} f(x)f(y) \\
&= \sum_{x \in V} f(x)^2 \\
&\quad + 2 \sum_{k=1}^{m} \Bigl(\sum_{x \in A_k} f(x)\Bigr)\Bigl(\sum_{y \in B_k} f(y)\Bigr)
\end{aligned}
$$
이다. $Tf = 0$이므로 왼쪽은 $0$이고, 마지막 줄의 모든 항에서 앞의 인수가 $0$이다. 그러므로 $\sum_{x \in V} f(x)^2 = 0$이다. 항이 모두 $0$ 이상이므로 모든 $f(x) = 0$이고, $f \ne 0$에 모순이다. 따라서 $m \ge n - 1$이다.

**(3).** $v : \{1, \dots, n\} \to V$가 전단사라 하자. $1 \le k \le n - 1$마다 $A_k = \{v(k)\}$, $B_k = \{v(j) : k < j \le n\}$으로 둔다. $k < n$이므로 $B_k \ne \emptyset$이고 $A_k \cap B_k = \emptyset$이다. $E$의 원소는 $i < j$인 $i$, $j$로 $\{v(i), v(j)\}$로 한 가지로 적히고, 이것이 $F_k$의 원소인 것은 정확히 $k = i$일 때이다. $n = 1$이면 조각이 없고 $E = \emptyset$이다.

**(4).** $(A_1, B_1), \dots, (A_m, B_m)$이 $G$의 완전 이분 분할이고 $\mathrm{M}$이 $G$의 인접 사상이라 하자. $m \ge n$이면 고윳값이 모두 $n$개이므로 할 것이 없다. $m \le n - 1$이라 하자. $K' = \{k \in \mathbb{Z} : 1 \le k \le m\}$이고 $T' : \mathbb{R}^V \to \mathbb{R}^{K'}$이 $T'f(k) = \sum_{x \in A_k} f(x)$인 선형사상이면, (2)에서처럼 $W = \operatorname{Ker} T'$의 차원은 $n - m$ 이상이다. $m = 0$이면 $\mathbb{R}^{K'}$의 차원이 $0$이고 $W = \mathbb{R}^V$이다. $f \in W$이면 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (3)의 (i)과 (1)에 의해
$$
\begin{aligned}
\langle \mathrm{M} f, f \rangle &= 2 \sum_{\{x, y\} \in E} f(x)f(y) \\
&= 0
\end{aligned}
$$
이다. $k = m + 1$이라 하면 $1 \le k \le n$이고 $\dim W \ge n - k + 1$이다. [[courant-fischer-theorem|쿠란트–피셔 정리]]의 (3)을 $c = 0$으로 쓰면 $\lambda^\downarrow_{m+1}(G) \le 0$이므로 양수인 고윳값은 많아야 $m$개이다. 같은 정리의 (5)의 (ii)를 $c = 0$으로 쓰면 $(m + 1)$번째로 작은 고윳값이 $0$ 이상이므로 음수인 고윳값도 많아야 $m$개이다.
:::

## 예시와 반례

:::example[별이 아닌 분할]
$V = \{1, 2, 3, 4\}$ 위의 완전그래프에서 $(\{1, 2\}, \{3, 4\})$, $(\{1\}, \{2\})$, $(\{3\}, \{4\})$는 완전 이분 분할입니다. 첫 조각이 변 넷을 한꺼번에 가져가지만 남은 두 변이 끝점을 나누어 갖지 않아 조각이 하나씩 더 필요하고, 조각의 수는 $3 = n - 1$입니다. 별을 떼는 분할의 조각은 변이 $3$, $2$, $1$개이고 이 분할의 조각은 $4$, $1$, $1$개입니다.
:::

:::example[꼭짓점 다섯의 사이클에 (4)를 쓰기]
꼭짓점 다섯의 사이클의 고윳값은 $2$ 한 번, $\frac{-1 + \sqrt{5}}{2}$ 두 번, $\frac{-1 - \sqrt{5}}{2}$ 두 번입니다. 양수가 셋이므로 완전 이분 분할의 조각은 셋 이상입니다. 변이 $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 0\}$이면 $(\{1\}, \{0, 2\})$, $(\{3\}, \{2, 4\})$, $(\{4\}, \{0\})$이 조각 셋인 분할이므로 셋이 가장 적습니다.
:::

:::example[(4)로 읽은 완전그래프]
꼭짓점이 $n \ge 2$개인 완전그래프의 고윳값은 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 (5)에 의해 $n - 1$과 $-1$뿐이고, 그 합이 $0$이라 $n - 1$이 한 번, $-1$이 $n - 1$번입니다. (4)의 음수인 쪽이 $m \ge n - 1$이므로 (2)를 다시 얻습니다.
:::

:::counterexample[조각이 겹쳐도 된다면]
$V = \{1, 2, 3, 4\}$ 위의 완전그래프의 모든 변은 $(\{1, 2\}, \{3, 4\})$와 $(\{1, 3\}, \{2, 4\})$의 변 집합 둘 가운데 적어도 하나에 듭니다. 조각이 둘이라 $n - 1 = 3$보다 적습니다. 변 $\{1, 4\}$와 $\{2, 3\}$이 두 번 덮여서 분할이 아니고, 합의 제곱을 펼칠 때 이 두 변의 항이 두 번 나와 증명의 등식이 깨집니다.
:::

## 확인 질문

:::check[$n = 1$이면 정리는 무엇을 말하는가?]
변이 없는 그래프이므로 조각이 하나도 없는 분할이 있고, $m \ge 0$이라는 말이 됩니다. 조각은 $A_k$와 $B_k$가 공집합이 아니라 변을 하나 이상 가지므로 이때 조각이 있는 분할은 없습니다.
:::

:::check[증명의 해 $f$를 유리수가 아니라 원소가 둘인 체에서 찾으면 어디가 깨지는가?]
$0$이 아닌 해가 있다는 것은 체이면 그대로입니다. 그러나 원소가 둘인 체에서는 $2 = 0$이고 $1^2 + 1^2 = 0$이어서, $\sum f(x)^2 = 0$에서 $f = 0$이 나오지 않습니다. 마지막 걸음에 실수의 순서가 쓰입니다.
:::
