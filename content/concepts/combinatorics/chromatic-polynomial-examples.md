---
title: 채색다항식의 예
title_en: Examples of Chromatic Polynomials
aliases: [채색다항식의 예, 나무의 채색다항식, 완전그래프의 채색다항식, examples of chromatic polynomials]
kind: proposition
field: combinatorics
msc: ["05C31", "05C15"]
level: undergrad
summary: 변이 없는 그래프, 숲과 나무, 완전그래프, 사이클 하나로 된 그래프, 꼭짓점이 넷인 완전그래프에서 변 하나를 뺀 그래프의 채색다항식을 구한다. 동형이 아닌 두 나무의 채색다항식이 같을 수 있음을 보이고, 꼭짓점이 넷인 두 그래프의 터트 다항식을 계산해 생성나무의 개수를 얻는다.
requires: [graph, subgraph, components-of-a-graph, cycle-in-a-graph, tree, spanning-tree, graph-isomorphism, chromatic-polynomial, graphic-matroid, tutte-polynomial, finite-products-in-a-commutative-ring, finite-set, prime-number, well-ordering-principle, edges-of-a-tree, characteristic-polynomial-of-a-matroid, number-of-injections, tutte-deletion-contraction, minors-of-linear-graphic-transversal, dual-matroid, direct-sum-of-matroids, rank-function-of-a-matroid]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "6.5 Proposition 6.5.10, p.314–316; 5.14 p.228 (완전그래프의 생성나무)"
    checked: original
    note: "변이 없는 그래프, 나무, 완전그래프, 사이클 그래프의 채색다항식으로 (1)–(4)에 해당한다. 완전그래프의 증명은 색칠을 세는 같은 방법이다. 나무와 사이클은 꼭짓점에 관한 귀납으로 증명하고, 나무는 정의에서 바로 얻는 길도 적어 둔다. 여기서는 매트로이드의 특성다항식과 정의의 합을 쓴다. p.228 에는 꼭짓점이 넷인 완전그래프의 생성나무 16 개가 있다((7))."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.9 Example 5.9.1, 5.9.2, p.124; Exercises 5.9 의 5, 6, 7, p.125"
    checked: original
    note: "완전그래프와 변이 없는 그래프가 두 예이고, 나무, 완전그래프에서 변 하나를 뺀 그래프, 사이클이 연습문제이다. (5)는 연습문제 6 에서 꼭짓점이 넷인 경우이고, 확인 질문 '채색다항식이 $X(X - 1)^{n-1}$이고 꼭짓점이 $n$개인 그래프는 나무인가?'는 연습문제 5 의 한쪽 방향이다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "6.3.5 p.101 (chordal graph); 3.1 Theorem 3.1.6 의 1, p.44"
    checked: original
    note: "p.101 은 꼭짓점을 차례로 칠하여 현그래프의 채색다항식을 일차식의 곱으로 얻는다. (3), (5)와 나무의 경우가 여기에 든다. Theorem 3.1.6 의 1 은 완전그래프의 생성나무의 개수이고 (7)의 16 이 그 한 값이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 출처 메모의 번호와 쪽수, 인용 번호를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
그래프, 변이 없는 그래프, $K_n$은 [[graph|그래프]], $G - e$는 [[subgraph|부분그래프]], 연결 성분 전체의 집합 $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 길이 $n$인 사이클과 지나는 변은 [[cycle-in-a-graph|그래프의 사이클]], 숲과 나무는 [[tree|나무와 숲]], 생성나무는 [[spanning-tree|생성나무]], 동형은 [[graph-isomorphism|그래프의 동형]]의 것이다. 채색다항식 $\operatorname{Chr}_G$는 [[chromatic-polynomial|채색다항식]], 그래프 매트로이드 $M(G)$는 [[graphic-matroid|그래프 매트로이드]], 터트 다항식 $\operatorname{Tu}_M$은 [[tutte-polynomial|터트 다항식]]의 것이다. 다항식의 곱과 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, [[finite-set|유한집합]] $A$의 원소의 개수를 $|A|$로 쓴다. 아래에서 $G = (V, E)$는 그래프이고 $n = |V|$이다. 다음이 성립한다.

1. (변이 없는 그래프) $E = \emptyset$이면 $\operatorname{Chr}_G = X^n$이다.
2. (숲과 나무) $G$가 숲이고 $c = |\mathcal{C}_G|$이면 $\operatorname{Chr}_G = X^c (X - 1)^{n - c}$이다. 특히 $G$가 나무이면 $\operatorname{Chr}_G = X (X - 1)^{n - 1}$이다.
3. (완전그래프) 자연수 $m$에 대하여
   $$
   \begin{aligned}
   &\operatorname{Chr}_{K_m} \\
   &\quad = X (X - 1) \cdots (X - m + 1)
   \end{aligned}
   $$
   이다. 오른쪽은 $1 \le i \le m$에서 $X - i + 1$을 곱한 것이다.
4. (사이클 하나로 된 그래프) $n \ge 3$이고 $G$에 길이 $n$인 사이클이 있으며 $G$의 변이 모두 그 사이클이 지나는 변이면
   $$
   \begin{aligned}
   &\operatorname{Chr}_G \\
   &\quad = (X - 1)^n + (-1)^n (X - 1)
   \end{aligned}
   $$
   이다.
5. ($K_4$에서 변 하나를 뺀 그래프) $H = K_4 - \{3, 4\}$라 하면
   $$
   \begin{aligned}
   \operatorname{Chr}_H &= X^4 - 5X^3 + 8X^2 - 4X \\
   &= X (X - 1)(X - 2)^2
   \end{aligned}
   $$
   이다.
6. (채색다항식이 같은 두 그래프) 꼭짓점이 $1$, $2$, $3$, $4$인 두 그래프 가운데 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$인 것과 변이 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$인 것은 동형이 아니지만 채색다항식이 모두 $X (X - 1)^3$이다.
7. (두 그래프의 터트 다항식) (5)의 $H$에 대하여
   $$
   \begin{aligned}
   &\operatorname{Tu}_{M(H)} \\
   &\quad = X^3 + 2X^2 + X \\
   &\qquad + 2XY + Y + Y^2, \\
   &\operatorname{Tu}_{M(K_4)} \\
   &\quad = X^3 + 3X^2 + 2X \\
   &\qquad + 4XY + 2Y + 3Y^2 + Y^3
   \end{aligned}
   $$
   이다. $H$의 생성나무는 $8$개이고 $K_4$의 생성나무는 $16$개이다.

(5)의 이름 $H$는 이 항목 안에서만 쓴다. 증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Graphs, edgeless graphs and $K_n$ are as in the entry on graphs, $G - e$ as in the entry on subgraphs, the set $\mathcal{C}_G$ of all connected components as in the entry on connected graphs and components, cycles of length $n$ and the edges they traverse as in the entry on cycles in a graph, forests and trees as in the entry on trees, spanning trees as in their entry, and isomorphisms as in the entry on graph isomorphisms. The chromatic polynomial $\operatorname{Chr}_G$, the graphic matroid $M(G)$ and the Tutte polynomial $\operatorname{Tu}_M$ are as in their entries. Products and powers of polynomials are as in the entry on finite products in a commutative ring, and $|A|$ is the number of elements of a finite set $A$. Below, $G = (V, E)$ is a graph and $n = |V|$. The following hold.

1. (Edgeless graphs) If $E = \emptyset$, then $\operatorname{Chr}_G = X^n$.
2. (Forests and trees) If $G$ is a forest and $c = |\mathcal{C}_G|$, then $\operatorname{Chr}_G = X^c (X - 1)^{n - c}$. In particular, if $G$ is a tree, then $\operatorname{Chr}_G = X (X - 1)^{n - 1}$.
3. (Complete graphs) For a natural number $m$,
   $$
   \begin{aligned}
   &\operatorname{Chr}_{K_m} \\
   &\quad = X (X - 1) \cdots (X - m + 1).
   \end{aligned}
   $$
   The right-hand side is the product of $X - i + 1$ over $1 \le i \le m$.
4. (Graphs consisting of one cycle) If $n \ge 3$, $G$ has a cycle of length $n$, and every edge of $G$ is traversed by that cycle, then
   $$
   \begin{aligned}
   &\operatorname{Chr}_G \\
   &\quad = (X - 1)^n + (-1)^n (X - 1).
   \end{aligned}
   $$
5. ($K_4$ with one edge removed) With $H = K_4 - \{3, 4\}$,
   $$
   \begin{aligned}
   \operatorname{Chr}_H &= X^4 - 5X^3 + 8X^2 - 4X \\
   &= X (X - 1)(X - 2)^2.
   \end{aligned}
   $$
6. (Two graphs with the same chromatic polynomial) Of the two graphs with vertices $1$, $2$, $3$, $4$, the one with edges $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$ and the one with edges $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$ are not isomorphic, but both have chromatic polynomial $X (X - 1)^3$.
7. (Tutte polynomials of two graphs) For the $H$ of (5),
   $$
   \begin{aligned}
   &\operatorname{Tu}_{M(H)} \\
   &\quad = X^3 + 2X^2 + X \\
   &\qquad + 2XY + Y + Y^2, \\
   &\operatorname{Tu}_{M(K_4)} \\
   &\quad = X^3 + 3X^2 + 2X \\
   &\qquad + 4XY + 2Y + 3Y^2 + Y^3.
   \end{aligned}
   $$
   $H$ has $8$ spanning trees and $K_4$ has $16$ spanning trees.

The name $H$ in (5) is used only in this entry. For computations and the order of integers, the proof uses (Z1) from the entry on prime numbers and the laws of computation, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the entry on the well-ordering principle.
:::

## 직관

채색다항식을 구하는 길은 셋입니다. 첫째는 색칠을 직접 세는 것입니다. 꼭짓점을 차례로 칠할 때 쓸 수 있는 색의 개수가 앞에서 무엇을 골랐는지와 상관없이 정해지면 그 수들을 곱하면 됩니다. 완전그래프와 (5)가 그렇습니다. 둘째는 정의의 합을 그대로 계산하는 것입니다. 변의 부분집합마다 연결 성분의 개수가 간단히 나오는 숲과 사이클에서 잘 됩니다. 셋째는 매트로이드의 점화식입니다. (7)의 터트 다항식을 이렇게 구합니다.

나무의 채색다항식에는 나무의 모양이 전혀 나타나지 않고 꼭짓점의 개수만 남습니다. 잎부터 하나씩 떼어 보면, 새 꼭짓점은 언제나 이웃 하나의 색만 피하면 되기 때문입니다. 그래서 채색다항식은 그래프를 구별하는 완전한 잣대가 아닙니다.

## 증명

:::idea
(2)와 (4)는 부분집합의 합을 자유 매트로이드의 것과 견준다. (3)과 (5)는 올바른 색칠을 세고, 값으로 다항식이 정해진다는 것을 쓴다. (7)은 변 하나를 골라 삭제와 축약을 계산하는 것을 되풀이한다.
:::

:::hint
$G$가 숲이면 $M(G)$는 어떤 매트로이드입니까?
:::

:::hint
사이클 하나로 된 그래프에서 변을 하나 이상 버리면 남은 변은 사이클을 이루지 못합니다. $F \ne E$일 때 $|\mathcal{C}_{(V, F)}|$는 얼마입니까?
:::

:::proof
**(1)의 증명.** 변이 없는 그래프의 연결 성분은 $\{v\}$ 꼴의 $n$개이고, 정의의 합에는 $F = \emptyset$의 항 하나뿐이다.

**(2)의 증명.** $G$가 숲이면 $E$의 모든 부분집합 $F$에서 $(V, F)$가 숲이므로([[tree|나무와 숲]]의 (2)) $M(G)$는 자유 매트로이드이다. [[edges-of-a-tree|나무의 변의 개수]]의 (2)에 의해 $|E| = n - c$이다. 채색다항식의 (2)와 [[characteristic-polynomial-of-a-matroid|매트로이드의 특성다항식]]의 (6)의 (i)에 의해 $\operatorname{Chr}_G = X^c (X - 1)^{n - c}$이다. 나무이면 $c = 1$이다.

**(3)의 증명.** $k$가 자연수라 하자. $K_m$에서는 서로 다른 두 꼭짓점이 모두 인접하므로 올바른 $k$-색칠은 $\{1, \dots, m\}$에서 $\{1, \dots, k\}$로의 단사이고, 그 개수는 $k (k - 1) \cdots (k - m + 1)$이다([[number-of-injections|단사의 개수와 순열의 수]]의 (7)과 (2)). 이것은 오른쪽 다항식의 $k$에서의 값이므로 채색다항식의 (1)의 (iii)에 의해 등식이 성립한다.

**(4)의 증명.** 사이클이 지나는 변은 $n$개이므로 $|E| = n$이고(그래프의 사이클의 (1)), 그 항목의 같은 곳에 의해 사이클은 $n$개의 꼭짓점을 모두 지나므로 $G$는 연결 그래프이다. $E$는 $M(G)$의 회로이다([[graphic-matroid|그래프 매트로이드]]의 (2)의 (ii)). 따라서 $F \subseteq E$이고 $F \ne E$이면 $F$는 독립이고 $|\mathcal{C}_{(V, F)}| = n - |F|$이다(그래프 매트로이드의 (1)). $|\mathcal{C}_{(V, E)}| = 1$이다. 한편 원소가 $n$개인 집합 $E$ 위의 자유 매트로이드의 특성다항식은
$$
\sum_{F \subseteq E} (-1)^{|F|} X^{n - |F|} = (X - 1)^n
$$
이고 $F = E$의 항은 $(-1)^n$이다. $\operatorname{Chr}_G$의 합은 이 합에서 $F = E$의 항만 $(-1)^n X$로 바꾼 것이므로
$$
\begin{aligned}
&\operatorname{Chr}_G \\
&\quad = (X - 1)^n - (-1)^n + (-1)^n X
\end{aligned}
$$
이다.

**(5)의 증명.** $H$의 변은 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$, $\{2, 4\}$이다. $k$가 자연수라 하자. 올바른 $k$-색칠은 $1$과 $2$에 서로 다른 두 색을 주고 $3$과 $4$에 저마다 그 두 색이 아닌 색을 주는 것이다. $1$, $2$의 색은 $k (k - 1)$가지로 정할 수 있고, $k \ge 2$이면 그때마다 $3$과 $4$의 색을 $(k - 2)^2$가지로 정할 수 있다. $k = 1$이면 올바른 색칠이 없고 $k (k - 1)(k - 2)^2 = 0$이다. 따라서 채색다항식의 (1)의 (iii)에 의해 $\operatorname{Chr}_H = X (X - 1)(X - 2)^2$이고, 곱을 펼치면
$$
\begin{aligned}
&(X^2 - X)(X^2 - 4X + 4) \\
&\quad = X^4 - 5X^3 + 8X^2 - 4X
\end{aligned}
$$
이다.

**(6)의 증명.** 두 그래프는 동형이 아닌 나무이다(그래프 매트로이드의 (5)의 (iii)). (2)를 $n = 4$에 쓴다.

**(7)의 증명.** [[tutte-deletion-contraction|터트 다항식의 삭제와 축약]]의 (1)의 (iii)을 되풀이해 쓴다. 변 $\{i, j\}$를 $ij$로 줄여 쓴다. 아래의 삭제와 축약의 랭크는 [[minors-of-linear-graphic-transversal|선형, 그래프, 횡단 매트로이드의 마이너]]의 (2)에서 얻는다.

먼저 $H$에서 $e = 12$를 고른다. $e$를 지나는 사이클이 있으므로 $e$는 쌍대고리가 아니고, $M(H)$는 단순하므로 고리도 아니다. $M(H) - \{e\}$는 변이 $13$, $23$, $24$, $14$인 그래프의 매트로이드이다. 이 네 변은 길이 $4$인 사이클의 변 전체이므로 회로이고, 크기가 $3$ 이하인 부분집합은 모두 독립이다. 따라서 이 매트로이드는 $U_{3,4}$와 동형이다. $U_{3,4} = U_{1,4}^{*}$이므로([[dual-matroid|쌍대 매트로이드]]의 (4)의 (i)) 터트 다항식의 (1), (5)와 삭제와 축약 항목의 (4)의 (i)에 의해 그 터트 다항식은 $X^3 + X^2 + X + Y$이다.

$M(H)/\{e\}$에서 $A \subseteq \{13, 23, 14, 24\}$의 랭크는 $3 - |\mathcal{C}_{(V, \{12\} \cup A)}|$이다. $13$이나 $23$이 $A$에 있으면 $3$이 $\{1, 2\}$에 이어지고, $14$나 $24$가 $A$에 있으면 $4$가 $\{1, 2\}$에 이어진다. 그러므로 $A$의 랭크는 $A$가 $\{13, 23\}$과 만나면 $1$, 아니면 $0$인 수와, $A$가 $\{14, 24\}$와 만나면 $1$, 아니면 $0$인 수의 합이다. 이것은 $U_{1,2}$와 동형인 두 매트로이드의 직합의 랭크이다([[direct-sum-of-matroids|매트로이드의 직합과 분할 매트로이드]]의 (1)). 랭크 함수는 매트로이드를 정하므로([[rank-function-of-a-matroid|매트로이드의 랭크 함수]]의 (1)의 (ii)) 터트 다항식은 $(X + Y)^2$이다. 두 식을 더하면
$$
\begin{aligned}
&(X^3 + X^2 + X + Y) \\
&\qquad + (X^2 + 2XY + Y^2) \\
&\quad = X^3 + 2X^2 + X \\
&\qquad + 2XY + Y + Y^2
\end{aligned}
$$
이다.

다음으로 $K_4$에서 $34$를 고른다. $34$를 지나는 사이클이 있으므로 $34$는 고리도 쌍대고리도 아니고, $M(K_4) - \{34\} = M(H)$이다. $N = M(K_4)/\{34\}$라 하자. $N$에서 $A$의 랭크는 $3 - |\mathcal{C}_{(V, \{34\} \cup A)}|$이다. $\{12\}$의 랭크는 $1$이고, $\{13, 23\}$의 랭크는 $2$로 바탕 집합의 랭크와 같으므로 $12$는 $N$의 고리도 쌍대고리도 아니다. $A \subseteq \{13, 14, 23, 24\}$이면 앞과 같이 $A$의 랭크는 $\{13, 14\}$와 만나는지, $\{23, 24\}$와 만나는지를 $0$과 $1$로 적어 더한 것이므로 $N - \{12\}$의 터트 다항식은 $(X + Y)^2$이다. $N/\{12\}$에서 $A$의 랭크는 $\{12, 34\} \cup A$의 $M(K_4)$에서의 랭크에서 $2$를 뺀 것이고, $A \ne \emptyset$이면 $1$, $A = \emptyset$이면 $0$이다. 따라서 이것은 $U_{1,4}$와 동형이고 터트 다항식은 $X + Y + Y^2 + Y^3$이다. 그러므로 $\operatorname{Tu}_N$은
$$
\begin{aligned}
&X^2 + 2XY + Y^2 \\
&\quad + X + Y + Y^2 + Y^3
\end{aligned}
$$
이고, 여기에 $\operatorname{Tu}_{M(H)}$를 더하면 진술의 식이다.

$H$와 $K_4$는 연결 그래프이므로 그래프 매트로이드의 기저는 생성나무의 변의 집합이고, 그 개수는 터트 다항식의 $(1, 1)$에서의 값이다. 두 값은
$$
\begin{aligned}
&1 + 2 + 1 + 2 + 1 + 1 = 8, \\
&1 + 3 + 2 + 4 + 2 + 3 + 1 = 16
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[터트 다항식에서 채색다항식으로]
(5)와 (7)이 맞는지 서로 견주어 볼 수 있습니다. $\operatorname{Tu}_{M(H)}$의 $X$에 $1 - X$를, $Y$에 $0$을 넣으면 $(1 - X)^3 + 2(1 - X)^2 + (1 - X) = (1 - X)(2 - X)^2$입니다. 랭크가 $3$이므로 부호 $(-1)^3$을 곱하면 특성다항식 $(X - 1)(X - 2)^2$이고, 연결 성분이 하나이므로 $X$를 곱하면 $X(X - 1)(X - 2)^2$입니다.
:::

:::example[짝수 사이클과 홀수 사이클]
(4)의 식에 $2$를 넣으면 $1 + (-1)^n$입니다. $n$이 짝수이면 $2$이고 홀수이면 $0$입니다. 짝수 길이의 사이클은 두 색으로 번갈아 칠하는 방법이 두 가지이고, 홀수 길이의 사이클은 두 색으로 칠할 수 없습니다.
:::

:::counterexample[채색다항식은 그래프를 정하지 않는다]
(6)의 두 나무는 하나가 길게 늘어선 모양이고 다른 하나가 별 모양입니다. 앞의 것에는 차수가 $3$인 꼭짓점이 없고 뒤의 것에는 있습니다. 채색다항식이 같다고 해서 그래프가 동형이라고 할 수 없습니다.
:::

## 확인 질문

:::check[(4)의 식에 $n = 3$을 넣으면 (3)의 $m = 3$인 식과 같은가?]
같습니다. $(X - 1)^3 - (X - 1) = (X - 1)(X^2 - 2X) = X(X - 1)(X - 2)$입니다. 삼각형의 그래프는 $K_3$이기도 합니다.
:::

:::check[채색다항식이 $X(X - 1)^{n-1}$이고 꼭짓점이 $n$개인 그래프는 나무인가?]
그렇습니다. $X^1$의 계수가 $\pm 1$로 $0$이 아니고 상수항은 $0$이므로 연결 성분이 하나입니다. $X^{n-1}$의 계수가 $-(n - 1)$이므로 변이 $n - 1$개입니다($n = 1$이면 변이 없습니다). 그러면 $n - |E| = 1$이 연결 성분의 개수와 같아 [[edges-of-a-tree|나무의 변의 개수]]의 (2)에 의해 숲이고, 연결 그래프이므로 나무입니다.
:::
