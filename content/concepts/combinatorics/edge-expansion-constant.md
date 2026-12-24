---
title: 변 확장 상수
title_en: Edge Expansion Constant
aliases: [등주 상수, 등주 수, 치거 상수, 그래프의 변 확장, edge expansion, isoperimetric constant, isoperimetric number, Cheeger constant]
kind: definition
field: combinatorics
msc: ["05C40", "05C48"]
level: undergrad
summary: 점의 절반 이하를 떼어 낼 때 끊어야 하는 무게가 떼어 낸 점 하나에 얼마인지를 재고, 그 가장 작은 값을 변 확장 상수로 정의한다. 이 수가 0인 것은 정확히 그래프나 회로망이 연결이 아닐 때라는 것, 고리와 무관하다는 것, 바깥 이웃의 수의 어림, 완전그래프와 사이클에서의 값을 증명한다.
requires: [set-operations, set, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, number-of-functions, injective-surjective-bijective, image-and-preimage, real-number-arithmetic, order-properties-of-reals, absolute-value, floor-function, maximum-of-finite-set, upper-bound-and-supremum, sum-over-a-finite-set, mathematical-induction, graph, degree-and-handshake-lemma, components-of-a-graph, weighted-network, symmetric-weight-operators]
sources:
  - ref: nica-spectral-graph-theory
    loc: "2절 Invariants 의 Isoperimetric number, pp.12–14: 정의, p.12; Example 2.8, pp.12–13; Exercise 2.9, Theorem 2.10 과 그 앞의 문단, Exercise 2.11, p.13; 그 뒤의 문단, pp.13–14; Notes, p.14"
    checked: original
    note: "출처는 꼭짓점 집합 S 와 그 여집합을 잇는 변의 집합을 ∂S 로 쓰고, 꼭짓점의 절반을 넘지 않는 S 에서 |∂S|/|S| 의 최솟값을 'isoperimetric constant' β 라 한다. 이 항목의 (5)에 의해 그래프에서 같은 수이다. 이 사이트에서 ∂S 는 회로망의 바깥 이웃의 집합이므로 변의 집합에는 쓰지 않았다. 출처의 Notes 는 이 수를 h 나 i 로 쓰는 곳도 있고 'Cheeger constant' 라고도 부른다고 적는다. S 와 여집합의 경계가 같다는 것은 정의 바로 뒤에 있고 (2)에 해당한다. (3)의 그래프의 경우는 Exercise 2.9 뒤의 0 < β ≤ d 이고(출처의 그래프는 연결이다. 출처는 이어서 위쪽 어림을 d − 1 과 Theorem 2.10 의 (d/2)·(n + 1)/(n − 1) 로 줄인다), (9)의 두 값은 Exercise 2.9 의 β(K_n) = ⌈n/2⌉ 와 β(C_n) = 2/⌊n/2⌋ 이다. n − ⌊n/2⌋ = ⌈n/2⌉ 이다. (7)은 공의 크기가 자란다는 Exercise 2.11 과 같은 방향의 어림이다. 이 항목은 그래프 대신 값이 0 이상인 대칭 무게에서 정의하고, 연결이 아닌 경우를 함께 다룬다. 예시 '점이 둘인 경우'의 K_2 의 값 1 은 Example 2.8 이 쓰는 β(K_2) = 1 이다. 예시 '다리 하나로 이은 두 삼각형'은 Exercise 2.11 뒤의 문단(pp.13–14)에서 가지 하나를 S 로 잡아 |∂S| = 1 을 얻는 것과 같은 발상이다."
  - ref: afp-expander-graphs
    loc: "Λ_e 의 정의, Expander_Graphs_Definition.thy:707–708; edge_expansionD, Expander_Graphs_Definition.thy:710–712; edge_expansionD2, Expander_Graphs_Cheeger_Inequality.thy:16–18"
    checked: original
    note: "정칙인 다중그래프에서 같은 최솟값을 정의하고 Λ_e 로 쓴다. 703–705행의 글은 이 수를 'edge expansion' 이라 부르고 책에서는 보통 h 나 h(G) 로 쓴다고 적는다. 꼭짓점이 하나 이하이면 값을 0 으로 약속하는데, 이 항목은 점이 2개 이상일 때만 정의한다. 두 보조정리는 이 항목의 (1)의 어림이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이고, 대칭 무게 $a$와 $a_x$, $a(S, T)$, 그래프 $G$의 무게 $a^G$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 것이다. 최솟값은 [[upper-bound-and-supremum]]의 것이고 두 수의 최소 $\min\{s, t\}$는 [[absolute-value|절댓값]], 바닥 $\lfloor t \rfloor$는 [[floor-function|바닥 함수]]의 것이다.

아래에서 $V$는 유한집합이고 $n = |V| \ge 2$이며, $a$는 $V$ 위의 대칭 무게이고 모든 $x, y \in V$에서 $a(x, y) \ge 0$이다. 고리 $a(x, x) > 0$이 있어도 되고 $a_x = 0$인 점이 있어도 된다.

**변 확장 상수.** $S \subseteq V$, $S \ne \emptyset$, $2|S| \le n$인 $S$마다 수
$$
\frac{a(S, V - S)}{|S|}
$$
를 생각한다. 이런 $S$가 있고 이 수들의 집합은 유한집합이므로 최솟값이 있다. 이 최솟값을 $a$의 **변 확장 상수**(edge expansion constant)라 하고 $\operatorname{h}(V, a)$로 쓴다. 그래프 $G = (V, E)$에서는 $\operatorname{h}(V, a^G)$를 $G$의 변 확장 상수라 하고, $V$가 유한집합인 [[weighted-network|회로망]] $(V, c)$에서는 $\operatorname{h}(V, c)$를 이 회로망의 변 확장 상수라 한다.

다음이 성립한다. $h = \operatorname{h}(V, a)$로 줄여 쓴다.

1. (어림) $2|S| \le n$인 모든 $S \subseteq V$에서 $a(S, V - S) \ge h\,|S|$이고, 등호인 공집합이 아닌 $S$가 있다. 실수 $t$에 대하여 $t \le h$인 것은 정확히 $2|S| \le n$인 공집합이 아닌 모든 $S \subseteq V$에서 $a(S, V - S) \ge t\,|S|$일 때이다.
2. (두 쪽에 대해 대칭인 꼴) 모든 $S \subseteq V$에서 $a(S, V - S) = a(V - S, S)$이고
   $$
   \begin{aligned}
   &a(S, V - S) \\
   &\quad \ge h \cdot \min\{|S|, |V - S|\}
   \end{aligned}
   $$
   이다.
3. (범위) 모든 $x \in V$에서 $0 \le h \le a_x - a(x, x) \le a_x$이다.
4. (무게의 비교) $b$도 값이 모두 $0$ 이상인 $V$ 위의 대칭 무게이고 $t$가 $0$ 이상인 실수라 하자. $x \ne y$인 모든 $x, y \in V$에서 $b(x, y) \le t\, a(x, y)$이면 $\operatorname{h}(V, b) \le t \operatorname{h}(V, a)$이다. 특히 $x \ne y$인 모든 $x$, $y$에서 $a(x, y) = b(x, y)$이면 $\operatorname{h}(V, a) = \operatorname{h}(V, b)$이다. 곧 $h$는 고리 $a(x, x)$와 무관하다. 또 $\operatorname{h}(V, ta) = t \operatorname{h}(V, a)$이다.
5. (그래프에서 세는 것) $G = (V, E)$가 그래프이고 $S \subseteq V$이면 $a^G(S, V - S)$는 한 끝이 $S$에 있고 다른 끝이 $V - S$에 있는 변의 개수이다.
6. ($0$이 되는 때) $h = 0$인 것은 정확히 $S \ne \emptyset$, $S \ne V$이고 $a(S, V - S) = 0$인 $S \subseteq V$가 있을 때이다.
   - (i) 그래프 $G$의 변 확장 상수가 양수인 것은 정확히 $G$가 [[components-of-a-graph|연결 그래프]]일 때이다.
   - (ii) $V$가 유한집합인 회로망 $(V, c)$의 변 확장 상수가 양수인 것은 정확히 $(V, c)$가 연결 회로망일 때이다.
7. (바깥 이웃의 수) $D$가 실수이고 모든 $x \in V$에서 $a_x \le D$라 하자. $S \subseteq V$, $2|S| \le n$이고
   $$
   \begin{aligned}
   &N = \{y \in V - S : \\
   &\quad a(x, y) > 0\text{인 } x \in S\text{가 있다}\}
   \end{aligned}
   $$
   이면 $D\,|N| \ge h\,|S|$이다. 회로망이면 $N = \partial S$이다.
8. (점의 이름 바꾸기) $\varphi : V \to V'$이 전단사이고 $a'(\varphi(x), \varphi(y)) = a(x, y)$이면 $\operatorname{h}(V', a') = \operatorname{h}(V, a)$이다. 특히 동형인 두 그래프의 변 확장 상수는 같다.
9. (완전그래프와 사이클) $m = \lfloor n/2 \rfloor$이라 하자.
   - (i) $V$ 위의 [[graph|완전그래프]]의 변 확장 상수는 $n - m$이다.
   - (ii) $n \ge 3$이고 $G$가 $\{1, \dots, n\}$ 위의 그래프이며 그 변이 $1 \le k \le n - 1$인 $\{k, k + 1\}$과 $\{n, 1\}$이면, $G$의 변 확장 상수는 $\dfrac{2}{m}$이다.
:::

:::english
Finite sets and the number of elements $|A|$ are as in the entries on finite sets and on uniqueness of the number of elements. Symmetric weights $a$, the notation $a_x$ and $a(S, T)$, and the weight $a^G$ of a graph $G$ are as in the entry on the two operators defined by a symmetric weight. Minimum elements are as in the entry on upper bounds and suprema, the minimum $\min\{s, t\}$ of two numbers as in the entry on absolute value, and the floor $\lfloor t \rfloor$ as in the entry on the floor function.

Below, $V$ is a finite set with $n = |V| \ge 2$, and $a$ is a symmetric weight on $V$ with $a(x, y) \ge 0$ for all $x, y \in V$. Loops $a(x, x) > 0$ are allowed, and so are points with $a_x = 0$.

**Edge expansion constant.** For each $S \subseteq V$ with $S \ne \emptyset$ and $2|S| \le n$ consider the number
$$
\frac{a(S, V - S)}{|S|} .
$$
Such $S$ exist and the set of these numbers is finite, so it has a minimum. This minimum is called the **edge expansion constant** of $a$ and is written $\operatorname{h}(V, a)$. For a graph $G = (V, E)$ we call $\operatorname{h}(V, a^G)$ the edge expansion constant of $G$, and for a network $(V, c)$ with $V$ finite we call $\operatorname{h}(V, c)$ the edge expansion constant of the network.

The following hold. We abbreviate $h = \operatorname{h}(V, a)$.

1. (Estimate) $a(S, V - S) \ge h\,|S|$ for all $S \subseteq V$ with $2|S| \le n$, and equality holds for some nonempty such $S$. For a real number $t$ we have $t \le h$ exactly when $a(S, V - S) \ge t\,|S|$ for all nonempty $S \subseteq V$ with $2|S| \le n$.
2. (Symmetric form) For all $S \subseteq V$ we have $a(S, V - S) = a(V - S, S)$ and
   $$
   \begin{aligned}
   &a(S, V - S) \\
   &\quad \ge h \cdot \min\{|S|, |V - S|\} .
   \end{aligned}
   $$
3. (Range) $0 \le h \le a_x - a(x, x) \le a_x$ for all $x \in V$.
4. (Comparison of weights) Let $b$ also be a symmetric weight on $V$ with nonnegative values and let $t$ be a nonnegative real number. If $b(x, y) \le t\, a(x, y)$ for all $x, y \in V$ with $x \ne y$, then $\operatorname{h}(V, b) \le t \operatorname{h}(V, a)$. In particular, if $a(x, y) = b(x, y)$ for all $x \ne y$, then $\operatorname{h}(V, a) = \operatorname{h}(V, b)$; that is, $h$ does not depend on the loops $a(x, x)$. Moreover $\operatorname{h}(V, ta) = t \operatorname{h}(V, a)$.
5. (What is counted in a graph) If $G = (V, E)$ is a graph and $S \subseteq V$, then $a^G(S, V - S)$ is the number of edges with one end in $S$ and the other end in $V - S$.
6. (When it is $0$) $h = 0$ exactly when there is $S \subseteq V$ with $S \ne \emptyset$, $S \ne V$ and $a(S, V - S) = 0$.
   - (i) The edge expansion constant of a graph $G$ is positive exactly when $G$ is connected.
   - (ii) The edge expansion constant of a network $(V, c)$ with $V$ finite is positive exactly when $(V, c)$ is a connected network.
7. (Number of outer neighbours) Let $D$ be a real number with $a_x \le D$ for all $x \in V$. If $S \subseteq V$, $2|S| \le n$ and
   $$
   \begin{aligned}
   &N = \{y \in V - S : \\
   &\quad a(x, y) > 0 \text{ for some } x \in S\},
   \end{aligned}
   $$
   then $D\,|N| \ge h\,|S|$. For a network, $N = \partial S$.
8. (Renaming the points) If $\varphi : V \to V'$ is a bijection and $a'(\varphi(x), \varphi(y)) = a(x, y)$, then $\operatorname{h}(V', a') = \operatorname{h}(V, a)$. In particular, isomorphic graphs have the same edge expansion constant.
9. (Complete graphs and cycles) Let $m = \lfloor n/2 \rfloor$.
   - (i) The edge expansion constant of the complete graph on $V$ is $n - m$.
   - (ii) If $n \ge 3$ and $G$ is the graph on $\{1, \dots, n\}$ with edges $\{k, k + 1\}$ for $1 \le k \le n - 1$ and $\{n, 1\}$, then the edge expansion constant of $G$ is $\dfrac{2}{m}$.
:::

## 직관

도로망의 도시 몇 곳을 나머지에서 떼어 놓으려면 길을 몇 개나 막아야 할까요? 많은 도시를 떼어 내면서 길은 조금만 막아도 되는 곳이 있으면, 그 자리가 도로망의 약한 목입니다. 변 확장 상수는 떼어 낸 도시 하나에 막은 길이 몇 개꼴인지를 재고, 그 몫이 가장 작은 경우의 값을 적은 것입니다. 그러니 이 수가 크면 어디를 떼어 내려 해도 길을 많이 막아야 합니다.

절반 이하만 보는 까닭은 한 번 나누면 두 쪽이 함께 떨어지기 때문입니다. 작은 쪽으로 나누어 몫을 재면 충분하고, 절반이 넘는 $S$까지 허락하면 $S = V$에서 끊을 것이 없어 최솟값이 늘 $0$이 됩니다. (2)는 이 약속을 두 쪽에 대해 대칭으로 적은 것입니다.

연결인지 아닌지는 예와 아니요로 답하는 물음이고, 변 확장 상수는 그 답을 수로 바꾼 것입니다. (6)에 의해 $0$이면 연결이 아니고, 양수이면 연결입니다. 다만 양수라는 것만으로는 튼튼하다고 하기 어렵습니다. 긴 사이클은 연결이지만 (9)의 (ii)에 의해 그 값이 $0$에 가깝습니다.

고리는 어느 쪽에도 끊을 것을 보태지 않으므로 값에 영향을 주지 않습니다. 그러나 (7)의 $D$는 $a_x$의 상계이고 $a_x$에는 고리의 무게도 들어 있으므로, 고리를 붙이면 (7)의 어림은 약해질 수 있습니다.

## 성질의 증명

:::proof
아래에서 (S3)–(S7)은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (3)–(7)이다. $x \in S$, $y \in V - S$인 항만 더하므로 $a(S, V - S)$에는 $x = y$인 항이 없고, 모든 항이 $0$ 이상이므로 (S4)의 (ii)에 의해 $a(S, V - S) \ge 0$이다.

**최솟값의 존재.** $n \ge 2$이므로 $x \in V$이면 $\{x\}$가 조건을 만족한다. $V$의 부분집합은 유한 개이므로([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)) 조건을 만족하는 $S$도 유한 개이고, 그 수들의 집합은 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 공집합이 아닌 유한집합이다. [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최솟값이 있다.

**(1).** $S = \emptyset$이면 양변이 $0$이다. $S \ne \emptyset$이면 최솟값의 정의에서 $h \le a(S, V - S)/|S|$이고 양변에 $|S| > 0$을 곱한다. 최솟값은 그 집합의 원소이므로 등호인 $S$가 있다. 둘째 문장은 유한집합의 최댓값과 최솟값의 (5)에 의해 $t \le h$인 것이 정확히 모든 몫이 $t$ 이상일 때라는 것이다.

**(2).** (S7)과 $a(x, y) = a(y, x)$에 의해 $a(S, V - S) = a(V - S, S)$이다. $2|S| \le n$이면 $|S| \le n - |S| = |V - S|$이므로 부등식은 (1)이다. $2|S| > n$이면 $2|V - S| = 2n - 2|S| < n$이고 $V - (V - S) = S$이므로, (1)을 $V - S$에 써서 $a(V - S, S) \ge h\,|V - S|$이다. 이때 $\min\{|S|, |V - S|\} = |V - S|$이다.

**(3).** 모든 몫이 $0$ 이상이므로 $h \ge 0$이다. (1)을 $S = \{x\}$에 쓰면 $h \le a(\{x\}, V - \{x\}) = a_x - a(x, x)$이고((S5)의 (ii)), $a(x, x) \ge 0$이다.

**(4).** $2|S| \le n$인 공집합이 아닌 $S$ 가운데 (1)에서 $a$에 대해 등호인 것을 잡는다. $a(S, V - S)$에는 $x \ne y$인 항만 있으므로
$$
\begin{aligned}
\operatorname{h}(V, b)\,|S| &\le b(S, V - S) \\
&\le t\, a(S, V - S) \\
&= t \operatorname{h}(V, a)\,|S|
\end{aligned}
$$
이고, $|S| > 0$으로 나눈다. $x \ne y$에서 $a = b$이면 $t = 1$로 두 방향에 쓰면 된다. 끝으로 $ta$에 대한 몫은 모두 $a$에 대한 몫의 $t$배이고 $t \ge 0$이므로, $a$의 최솟값을 주는 $S$가 $ta$의 최솟값도 준다.

**(5).** $P = \{(x, y) \in S \times (V - S) : \{x, y\} \in E\}$라 하자. $a^G(x, y)$는 $P$ 위에서 $1$이고 $S \times (V - S)$의 다른 곳에서 $0$이므로, (S7), (S5)의 (iii), (S4)의 (iv)에 의해 $a^G(S, V - S) = |P|$이다. $(x, y)$를 $\{x, y\}$로 보내는 함수는 $P$에서 문제의 변 전체의 집합으로의 전단사이다. 변은 원소가 $2$개이므로, 한 끝이 $S$에 있고 다른 끝이 $V - S$에 있으면 어느 끝이 $x$이고 어느 끝이 $y$인지 하나로 정해지기 때문이다.

**(6).** $h = 0$이면 (1)에서 등호인 $S$가 $a(S, V - S) = 0$, $S \ne \emptyset$이고 $2|S| \le n < 2n$이므로 $S \ne V$이다. 거꾸로 그런 $S$가 있으면 $\min\{|S|, |V - S|\} \ge 1$이므로 (2)에서 $h \le 0$이고, (3)에 의해 $h = 0$이다.

(i) $G$가 연결 그래프가 아니라고 하자. 연결 성분 $S \in \mathcal{C}_G$를 하나 잡으면 $S \ne \emptyset$이고, [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)에 의해 $S \ne V$이다. 같은 항목의 (4)의 (ii)에 의해 $S$의 꼭짓점의 이웃은 모두 $S$에 있으므로 $a^G(S, V - S) = 0$이다. 거꾸로 $S \ne \emptyset$, $S \ne V$이고 $a^G(S, V - S) = 0$이면, (5)에 의해 $S$의 꼭짓점의 이웃은 모두 $S$에 있다. $v \in S$이면 같은 항목의 (4)의 (i)에 의해 $[v]_G \subseteq S \ne V$이므로 $v$와 이어져 있지 않은 꼭짓점이 있고, $G$는 연결 그래프가 아니다.

(ii) $G_c$를 [[weighted-network|회로망과 전도도]]의 (5)의 (ii)의 그래프라 하자. $x \ne y$일 때 $\{x, y\}$가 $G_c$의 변인 것은 정확히 $c(x, y) > 0$일 때이다. 그러므로 $c(S, V - S) = 0$인 것은 정확히 $a^{G_c}(S, V - S) = 0$일 때이고, 앞의 판정에 의해 $\operatorname{h}(V, c) > 0$인 것은 정확히 $G_c$의 변 확장 상수가 양수일 때이다. (i)과 회로망과 전도도의 (5)의 (ii)에 의해 이것은 정확히 $(V, c)$가 연결 회로망일 때이다.

**(7).** $y \in V - S$이고 $y \notin N$이면 모든 $x \in S$에서 $a(x, y) = 0$이다. 따라서 (S7)과 (S5)의 (iii)에 의해
$$
\begin{aligned}
a(S, V - S) &= \sum_{y \in N} \sum_{x \in S} a(y, x) \\
&\le \sum_{y \in N} a_y \le D\,|N|
\end{aligned}
$$
이고, (1)에 의해 왼쪽은 $h\,|S|$ 이상이다. 회로망에서 $N = \partial S$인 것은 바깥 이웃의 정의이다.

**(8).** $S$를 $\varphi(S)$로 보내는 함수는 $V$의 부분집합 전체에서 $V'$의 부분집합 전체로의 전단사이고, $|\varphi(S)| = |S|$이며, (S3)에 의해 $a'(\varphi(S), V' - \varphi(S)) = a(S, V - S)$이다. 그러므로 두 최솟값은 같은 수들의 집합의 최솟값이다. $\varphi$가 $G$에서 $G'$으로의 동형사상이고 $a = a^G$이면 $a' = a^{G'}$이다(대칭 무게가 정하는 두 사상의 (6)).

**(9).** 바닥 함수의 (1)의 (i)에 의해 정수 $k$에서 $2k \le n$인 것은 정확히 $k \le m$일 때이다. $n \ge 2$이므로 $m \ge 1$이다.

(i) 서로 다른 두 꼭짓점이 모두 인접하므로 $a(S, V - S) = |S|\,(n - |S|)$이고 몫은 $n - |S|$이다. $|S| \le m$에서 $n - |S| \ge n - m$이고, $|S| = m$이면 등호이다.

(ii) $1 \le k \le n - 1$이면 $\sigma(k) = k + 1$, $\sigma(n) = 1$로 둔다. 변은 $\{k, \sigma(k)\}$($1 \le k \le n$)이다. $k \ne l$이면 $\{k, \sigma(k)\} \ne \{l, \sigma(l)\}$이다. 같다면 $k = \sigma(l)$, $l = \sigma(k)$이어서 $\sigma(\sigma(k)) = k$인데, $\sigma(\sigma(k))$는 $k + 2$이거나 $k + 2 - n$이고 $n \ge 3$이므로 $k$가 아니다.

$S \ne \emptyset$, $S \ne V$라 하자. $k \in S$이고 $\sigma(k) \notin S$인 $k$가 있다. 없다면 $S$의 원소 하나에서 $\sigma$를 되풀이해 얻는 점이 모두 $S$에 있는데, $\sigma$를 $n - 1$번까지 되풀이하면 $1, \dots, n$이 모두 나오므로 $S = V$이다. 같은 이유를 $V - S$에 쓰면 $l \notin S$이고 $\sigma(l) \in S$인 $l$이 있다. $k \ne l$이므로 $\{k, \sigma(k)\}$와 $\{l, \sigma(l)\}$은 $S$와 $V - S$를 잇는 서로 다른 두 변이다. (5)에 의해 $a^G(S, V - S) \ge 2$이고, $|S| \le m$이면 몫은 $2/|S| \ge 2/m$이다.

$S = \{1, \dots, m\}$이면 $m < n$이므로 $k \in S$이고 $\sigma(k) \notin S$인 $k$는 $m$뿐이고, $l \notin S$이고 $\sigma(l) \in S$인 $l$은 $n$뿐이다. $S$와 $V - S$를 잇는 변은 이 두 종류뿐이므로 $a^G(S, V - S) = 2$이고 몫은 $2/m$이다.
:::

## 예시와 반례

:::example[점이 둘인 경우]
$V = \{1, 2\}$이면 $2|S| \le 2$인 공집합이 아닌 $S$는 $\{1\}$과 $\{2\}$이고, 두 몫은 모두 $a(1, 2)$입니다. 그래서 $\operatorname{h}(V, a) = a(1, 2)$입니다. 고리 $a(1, 1)$, $a(2, 2)$는 들어가지 않습니다. 완전그래프 $K_2$에서는 $1$이고, (9)의 (i)의 $n - m = 2 - 1$과 맞습니다.
:::

:::example[다리 하나로 이은 두 삼각형]
꼭짓점이 $1, \dots, 6$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$, $\{4, 5\}$, $\{5, 6\}$, $\{4, 6\}$과 $\{3, 4\}$인 그래프를 봅시다. $S = \{1, 2, 3\}$을 떼어 내려면 $\{3, 4\}$ 하나만 끊으면 되므로 몫은 $1/3$입니다. 그래프가 연결이므로 (6)에 의해 다른 $S$에서도 끊는 변이 $1$개 이상이고 $|S| \le 3$이니 몫은 $1/3$ 이상입니다. 변 확장 상수는 $1/3$입니다. 꼭짓점이 여섯인 사이클에서도 $2/3$이고 완전그래프 $K_6$에서는 $3$이니, 이 그래프에는 뚜렷한 목이 있는 셈입니다.
:::

:::counterexample[모든 차수가 크지만 변 확장 상수가 0인 그래프]
완전그래프 $K_5$ 두 개를 변으로 잇지 않고 나란히 둔 그래프에서는 모든 꼭짓점의 차수가 $4$입니다. 한쪽을 $S$로 잡으면 끊을 변이 없으므로 변 확장 상수는 $0$입니다. (3)은 차수가 $h$의 상계라고 말할 뿐이고, 차수로 $h$를 아래에서 어림할 수는 없습니다.
:::

:::counterexample[절반이 넘는 집합에서의 몫]
$K_3$에서 $|S| = 2$이면 $a(S, V - S)/|S| = 2/2 = 1$이지만, (9)의 (i)에 의해 $h = 3 - 1 = 2$입니다. (1)의 어림 $a(S, V - S) \ge h\,|S|$는 $2|S| \le n$이라는 조건이 없으면 틀립니다. 이 $S$에서 쓸 수 있는 것은 (2)이고, $2 \ge 2 \cdot \min\{2, 1\}$로 등호입니다.
:::

## 확인 질문

:::check[그래프에 변을 하나 더하면 변 확장 상수가 줄어들 수 있는가?]
줄어들지 않습니다. 원래 그래프를 $G$, 변을 더한 그래프를 $G'$이라 하면 모든 $x$, $y$에서 $a^G(x, y) \le a^{G'}(x, y)$이므로 (4)를 $t = 1$에 써서 $\operatorname{h}(V, a^G) \le \operatorname{h}(V, a^{G'})$입니다. 그대로일 수는 있습니다. 변이 없는 꼭짓점 넷에 변을 하나 더해도 연결 그래프가 아니어서 값은 $0$입니다.
:::

:::check[모든 꼭짓점의 차수가 4 이하이고 변 확장 상수가 2인 그래프에서, 꼭짓점의 절반 이하인 열 점짜리 집합 $S$의 바깥에는 $S$와 이웃한 꼭짓점이 적어도 몇 개 있는가?]
(7)에 $D = 4$, $h = 2$, $|S| = 10$을 넣으면 $4|N| \ge 20$이므로 $5$개 이상입니다. 끊어야 하는 변은 $20$개 이상인데, 바깥의 꼭짓점 하나가 받을 수 있는 변이 $4$개까지이기 때문입니다.
:::
