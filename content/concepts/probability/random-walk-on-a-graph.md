---
title: 그래프 위의 무작위 걷기
title_en: Random Walk on a Graph
aliases: [그래프 위의 랜덤워크, 단순 무작위 걷기, random walk on a graph, simple random walk on a graph]
kind: definition
field: probability
msc: ["60J10", "05C81"]
level: undergrad
summary: 꼭짓점마다 붙은 변이 있는 그래프에서 이웃 가운데 하나로 같은 확률로 옮겨 가는 전이행렬 P_G 를 정하고, Pⁿ 의 성분이 양수인 것이 길이 n 인 걸음이 있는 것과 같다는 것, P_G 가 에르고딕 연쇄인 것은 그래프가 연결 그래프일 때라는 것, 연결 그래프이면 P_G 는 w_v = deg(v)/(2|E|) 인 가역 연쇄라는 것, 정칙 연쇄인 것은 이분 그래프가 아닐 때라는 것을 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-sum-of-vectors, sum-over-a-finite-set, matrix, matrix-product, matrix-product-properties, power-of-linear-map, stochastic-matrix, matrix-power-as-path-sum, accessible-states, ergodic-and-regular-chains, fixed-vector-of-a-regular-chain, fixed-vector-of-an-ergodic-chain, examples-of-ergodic-chains, reversible-chain, graph, degree-and-handshake-lemma, walk-and-path-in-a-graph, components-of-a-graph, bipartite-graph, bipartite-iff-no-odd-cycle, even-and-odd, mathematical-induction]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.3절 Ergodic Markov Chains, 소절 Fixed Vectors 의 Example 11.22 와 Figure 11.4 (p.440–441); 11.3절 Ergodic Markov Chains 의 Example 11.16 (p.433); 11.3절 연습문제 9, 12 (p.443); 11.5절 연습문제 7, 9 (p.467)
    checked: original
    note: "출처의 Example 11.22(p.440–441)는 미로의 쥐가 'if there are k ways to leave a compartment, it chooses each of these with equal probability' 로 움직이는 연쇄를 세우고, 홀수 번호 칸에서는 짝수 번호 칸으로만, 짝수 번호 칸에서는 홀수 번호 칸으로만 가므로 정칙 연쇄가 아니며 'a glance at the maze shows that it is possible to go from every state to every other state' 이므로 에르고딕이라 한 뒤, 고정 벡터를 'proportional to the number of entries to each compartment' 로 맞혀 x = (2 3 2 3 4 3 2 3 2) 를 얻는다. 이 항목은 그 연쇄를 일반 그래프 위에서 정하고, 출처의 세 판단을 (3), (4), (5)로 진술했다. 출처의 11장은 그래프, 꼭짓점, 변, 차수라는 말을 쓰지 않는다('vertex', 'vertices', 'edge', 'degree', 'bipartite', 'connected', 'door' 로 책 전체를 찾았다. 이 낱말들은 대부분 11장 밖의 무관한 곳(삼각형의 꼭짓점, 카이제곱의 자유도, 4장 연습문제의 도로망 그림, 4장의 몬티 홀 문제 등)에 나온다. 11장에서는 'knowledge' 같은 다른 낱말 속의 글자, p.412 의 원환면 설명의 'edge', p.435 의 'degree of accuracy' 처럼 그래프와 무관한 뜻으로만 나오고, 미로의 문은 11.5절 연습문제 7 의 'doors' 하나뿐이다). 이 항목의 그래프, 차수, 걸음, 연결 그래프, 이분 그래프는 강의 '조합론과 그래프 이론'의 정의를 그대로 쓴다. 고정 확률벡터가 차수에 비례한다는 (4)와 연결 그래프에서의 정칙 연쇄 판정 (5)는 Example 11.22 의 미로에 대한 출처의 계산과 판단을 일반 그래프로 옮긴 것이고, 일반 그래프의 진술은 출처에서 찾지 못했다(위 검색어와 'random walk on', 'proportional to the number' 로 찾았고 11.3절과 11.5절의 연습문제를 처음부터 읽었다). 예시 '미로 속의 쥐는 미로 그래프 위의 무작위 걷기' 는 Example 11.22 의 연쇄 그 자체이다. 11.5절 연습문제 7(p.467)은 Figure 11.7 의 다른 미로(방 여섯)에서 같은 연쇄의 전이행렬, 에르고딕이지만 정칙 연쇄가 아님, 고정 벡터를 묻는다. 확인 질문 '양 끝에서 되돌아오는 걸음은 어떤 그래프 위의 무작위 걷기인가?' 의 걸음은 11.3절 연습문제 12(p.444)가 술 취한 사람의 걸음을 양 끝에서 되돌아오게 고친 연쇄(p.443)와 같은 연쇄이다. 11.5절 연습문제 9(p.467)의 원 위의 걸음은 p = 1/2 일 때 사이클 그래프 위의 무작위 걷기이다. 확인 질문 '완전그래프 Kₙ 위의 무작위 걷기는 언제 정칙 연쇄인가?' 의 n = 2 인 행렬은 출처 Example 11.16(p.433)이 에르고딕이지만 정칙이 아닌 연쇄로 드는 행렬과 같다. (6)의 w_v = 1/r 은 11.3절 연습문제 9(p.443)의 열의 합이 1 인 3 × 3 전이행렬의 고정 확률벡터 (1/3, 1/3, 1/3) 과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 고정 확률벡터와 상세 균형 계산 넷(D, T, E_3, E_6)을 다시 하고 일반 그래프 진술의 출처 검색을 확인."
added: 2026-12-03
---

:::statement
그래프, 꼭짓점, 변, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 걸음과 길이는 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이다. 이어져 있다와 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이고, 이분할과 이분 그래프는 [[bipartite-graph|이분 그래프]]의 것이다. 전이행렬, 확률벡터와 성분별 순서 $>$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 거듭제곱 $P^n$($n$은 $0$ 이상인 정수)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. "갈 수 있다"는 [[accessible-states|갈 수 있는 상태]]의 것이고, 에르고딕 연쇄와 정칙 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이다. 고정 행벡터와 고정 확률벡터는 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 것이고, 에르고딕 연쇄의 고정 확률벡터 $w$는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)의 것이다. 상세 균형 조건은 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (2)의 것이고, 가역 연쇄는 [[reversible-chain|가역 연쇄]]의 것이다. 아래에서 $r$은 자연수이고 $G = (V, E)$는 $V = \{1, \dots, r\}$인 그래프이며, 모든 $v \in V$에서 $\deg_G(v) \ge 1$이다.

**그래프 위의 무작위 걷기.** $(u, v)$ 성분이
$$
p_{u,v} = \begin{cases} \dfrac{1}{\deg_G(u)} & (v \in \Gamma_G(u)), \\[1ex] 0 & (v \notin \Gamma_G(u)) \end{cases}
$$
인 $r \times r$ 행렬을 $P_G$로 쓰고, $P_G$를 $G$ **위의 무작위 걷기**(random walk on $G$)의 전이행렬이라 한다. 곧 지금 있는 꼭짓점의 이웃 가운데 하나로 같은 확률로 옮겨 간다. 그래프의 "걸음"(walk)은 꼭짓점의 열이고, 무작위 걷기는 전이행렬이다. 둘은 다른 대상이며 (2)가 둘을 잇는다.

다음이 성립한다. 아래에서 $u$, $v$는 $V$의 원소이다.

1. (전이행렬) $P_G$는 전이행렬이다. $p_{u,v} > 0$인 것은 정확히 $\{u, v\} \in E$일 때이고, 특히 $p_{u,u} = 0$이다.
2. (거듭제곱과 걸음) $0$ 이상인 정수 $n$에서 $(P_G^n)_{u,v} > 0$인 것은 정확히 $G$에 $u$에서 $v$로 가는 길이 $n$인 걸음이 있을 때이다. 따라서 $P_G$에서 $u$에서 $v$로 갈 수 있는 것은 정확히 $u$와 $v$가 $G$에서 이어져 있을 때이다.
3. (에르고딕 연쇄) $P_G$가 에르고딕 연쇄인 것은 정확히 $G$가 연결 그래프일 때이다.
4. (차수에 비례하는 고정 벡터)
   - (i) 양수 $\deg_G(1), \dots, \deg_G(r)$는 $P_G$의 상세 균형 조건을 만족한다. 따라서 $v$번째 성분이 $\deg_G(v)$인 $1 \times r$ 행렬은 $P_G$의 고정 행벡터이고, $v$번째 성분이 $\dfrac{\deg_G(v)}{2|E|}$인 $1 \times r$ 행렬은 $P_G$의 고정 확률벡터이다.
   - (ii) $G$가 연결 그래프이면 $P_G$는 가역 연쇄이고 모든 $v$에서
     $$
     w_v = \frac{\deg_G(v)}{2|E|}
     $$
     이다.
5. (정칙 연쇄) $G$가 연결 그래프이면, $P_G$가 정칙 연쇄인 것은 정확히 $G$가 이분 그래프가 아닐 때이다. 이때 $G$에 길이가 홀수 $L$인 닫힌 걸음이 있고 $q = 2(r - 1) + L - 1$이면 $P_G^q > O$이다.
6. (차수가 모두 같은 그래프) 자연수 $k$에서 모든 $v$의 차수가 $k$이면 $P_G$는 대칭이고 이중확률행렬이다. 이때 $G$가 연결 그래프이면 모든 $v$에서 $w_v = \tfrac{1}{r}$이다.
:::

:::english
Graphs, vertices, edges and the neighbourhood $\Gamma_G(v)$ are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degree and the handshake lemma; walks and their lengths are as in the entry on walks and paths in a graph. Being joined and connected graphs are as in the entry on connected graphs and components, and bipartitions and bipartite graphs are as in the entry on bipartite graphs. Transition matrices, probability vectors and the entrywise order $>$ are as in the entry on probability vectors and transition matrices, and the power $P^n$ ($n$ a nonnegative integer) is the matrix power of the entry on powers of linear maps and matrices. "It is possible to go" is as in the entry on accessible states, and ergodic and regular chains are as in the entry on ergodic chains and regular chains. Fixed row vectors and fixed probability vectors are as in the entry on fixed vectors of a regular chain, and the fixed probability vector $w$ of an ergodic chain is as in (1) of the entry on fixed vectors of an ergodic chain. Detailed balance is as in (2) of the entry on examples of ergodic chains, and reversible chains are as in the entry on reversible chains. Below, $r$ is a natural number, $G = (V, E)$ is a graph with $V = \{1, \dots, r\}$, and $\deg_G(v) \ge 1$ for every $v \in V$.

**Random walk on a graph.** We write $P_G$ for the $r \times r$ matrix whose $(u, v)$ entry is
$$
p_{u,v} = \begin{cases} \dfrac{1}{\deg_G(u)} & (v \in \Gamma_G(u)), \\[1ex] 0 & (v \notin \Gamma_G(u)), \end{cases}
$$
and call $P_G$ the transition matrix of the **random walk on $G$**: from the current vertex it moves to one of its neighbours, each with equal probability. A walk in a graph is a sequence of vertices, while the random walk is a transition matrix; they are different objects, and (2) connects them.

The following hold. Below, $u$, $v$ are elements of $V$.

1. (Transition matrix) $P_G$ is a transition matrix. $p_{u,v} > 0$ exactly when $\{u, v\} \in E$; in particular $p_{u,u} = 0$.
2. (Powers and walks) For a nonnegative integer $n$, $(P_G^n)_{u,v} > 0$ exactly when $G$ has a walk of length $n$ from $u$ to $v$. Hence in $P_G$ it is possible to go from $u$ to $v$ exactly when $u$ and $v$ are joined in $G$.
3. (Ergodic chains) $P_G$ is an ergodic chain exactly when $G$ is a connected graph.
4. (Fixed vectors proportional to degrees)
   - (i) The positive numbers $\deg_G(1), \dots, \deg_G(r)$ satisfy detailed balance for $P_G$. Hence the $1 \times r$ matrix whose $v$th entry is $\deg_G(v)$ is a fixed row vector of $P_G$, and the $1 \times r$ matrix whose $v$th entry is $\dfrac{\deg_G(v)}{2|E|}$ is a fixed probability vector of $P_G$.
   - (ii) If $G$ is connected, then $P_G$ is a reversible chain and for every $v$
     $$
     w_v = \frac{\deg_G(v)}{2|E|}.
     $$
5. (Regular chains) If $G$ is connected, then $P_G$ is a regular chain exactly when $G$ is not bipartite. In that case, if $G$ has a closed walk of odd length $L$ and $q = 2(r - 1) + L - 1$, then $P_G^q > O$.
6. (Graphs with all degrees equal) If every vertex has degree $k$ for a natural number $k$, then $P_G$ is symmetric and doubly stochastic. If moreover $G$ is connected, then $w_v = \tfrac{1}{r}$ for every $v$.
:::

## 직관

무작위 걷기는 그래프의 변을 따라 걷되, 갈림길에서 붙은 변 가운데 하나를 같은 확률로 고릅니다. 그래서 확률이 양수인 길은 그래프의 걸음과 정확히 같고((2)), 어디서든 어디로든 갈 수 있다는 에르고딕 연쇄의 조건은 그래프가 한 덩어리라는 연결 그래프의 조건이 됩니다((3)).

평형에서 변 $\{u, v\}$를 $u$에서 $v$로 건너는 흐름은 $w_u / \deg_G(u)$입니다. $w_u$를 차수에 비례하게 두면 이 흐름이 모든 변의 양 방향에서 같아지므로 상세 균형 조건이 성립합니다((4)). 그래서 연결 그래프에서는 변이 많이 붙은 꼭짓점일수록 고정 확률벡터의 성분이 큽니다.

이분 그래프에서는 걸음이 두 쪽을 번갈아 지나므로, 같은 쪽으로 돌아오는 걸음의 길이는 늘 짝수입니다. 그래서 어떤 거듭제곱에서도 모든 성분이 양수일 수 없습니다. [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 짝홀 보조정리의 가정도 같은 모양입니다. 양수인 성분이 홀수 번호인 상태와 짝수 번호인 상태 사이에만 있습니다. 이분 그래프가 아니면 길이가 홀수인 닫힌 걸음이 있고, 그것을 한 번 돌거나 돌지 않는 것으로 박자를 맞출 수 있어 정칙 연쇄가 됩니다((5)).

## 증명

:::idea
(1)은 행마다 이웃의 수가 차수라는 것, (2)는 경로의 합의 판정 기준에서 확률이 양수인 경로가 곧 그래프의 걸음이라는 것이다. (4)는 $\deg_G(u)\, p_{u,v}$가 $u$와 $v$에 대칭이라는 것과 악수 보조정리, (5)는 이분 그래프에서의 걸음의 짝홀과, 홀수 길이의 닫힌 걸음으로 만든 모든 길이의 닫힌 걸음이다.
:::

:::hint
(5)에서 꼭짓점 $x$를 지나는 길이 $L$인 닫힌 걸음이 있으면, 이웃으로 갔다 오는 길이 $2$인 닫힌 걸음과 이어 붙여 $L - 1$ 이상인 모든 길이의 닫힌 걸음을 $x$에서 만들 수 있습니다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]]과 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로, 실수의 열의 합은 [[finite-sum-of-vectors|벡터의 유한 합]]의 번호로, 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호로 인용한다. $V = \{1, \dots, r\}$이므로 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 $n$단계 경로는 함수 $\{0, \dots, n\} \to V$이고, [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 걸음도 함수 $\{0, \dots, n\} \to V$이다. 모든 $u$에서 $\deg_G(u) \ge 1 > 0$이므로 순서의 성질 (6)의 (i)에 의해 $\tfrac{1}{\deg_G(u)} > 0$이다. [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $\deg_G(u) = |\Gamma_G(u)|$이다.

**(1)의 증명.** 정의에 의해 성분은 $0$ 이상이고, $p_{u,v} > 0$인 것은 정확히 $v \in \Gamma_G(u)$, 곧 $\{u, v\} \in E$일 때이다. [[graph|그래프]]의 (2)의 (i)에 의해 $u \notin \Gamma_G(u)$이므로 $p_{u,u} = 0$이다. $u$번째 행의 합은 유한집합 위의 합의 (2)의 (ii)에 의해 $\sum_{v \in V} p_{u,v}$이고, $\Gamma_G(u) \subseteq V$이므로 (5)의 (ii)와 (4)의 (iv)에 의해
$$
\begin{aligned}
\sum_{v \in V} p_{u,v} &= \sum_{v \in \Gamma_G(u)} \tfrac{1}{\deg_G(u)} \\
&\quad + \sum_{v \in V - \Gamma_G(u)} 0 \\
&= |\Gamma_G(u)| \cdot \tfrac{1}{\deg_G(u)} + 0 = 1
\end{aligned}
$$
이다. 따라서 [[stochastic-matrix|확률벡터와 전이행렬]]의 정의에 의해 $P_G$는 전이행렬이다.

**(2)의 증명.** $P_G \ge O$이므로 경로의 합의 (4)의 (ii)에 의해 $(P_G^n)_{u,v} > 0$인 것은 정확히 $\omega(0) = u$, $\omega(n) = v$이고 $1 \le t \le n$인 모든 정수 $t$에서 $p_{\omega(t-1), \omega(t)} > 0$인 함수 $\omega : \{0, \dots, n\} \to V$가 있을 때이다. (1)에 의해 이 조건은 모든 $t$에서 $\{\omega(t - 1), \omega(t)\} \in E$라는 것이고, 이것은 $\omega$가 $u$에서 $v$로 가는 길이 $n$인 걸음이라는 정의 그대로이다. "갈 수 있다"와 "이어져 있다"의 정의를 나란히 놓으면 뒤의 주장이 나온다.

**(3)의 증명.** $P_G$가 에르고딕 연쇄인 것은 정의에 의해 모든 $u$, $v$에서 $u$에서 $v$로 갈 수 있을 때이고, (2)에 의해 이것은 모든 $u$, $v$가 $G$에서 이어져 있을 때, 곧 $G$가 연결 그래프일 때이다.

**(4)의 증명.** (i) $\deg_G(u)\, p_{u,v}$는 $\{u, v\} \in E$이면 (K8)의 (iii)에 의해 $1$이고 그렇지 않으면 (K9)에 의해 $0$이다. $\{u, v\} = \{v, u\}$이므로 이 값은 $\deg_G(v)\, p_{v,u}$와 같다. 따라서 양수 $\deg_G(1), \dots, \deg_G(r)$는 상세 균형 조건을 만족하고, 에르고딕 연쇄의 예의 (2)의 (i)에 의해 $d$($v$번째 성분이 $\deg_G(v)$)는 고정 행벡터이다. $s = \deg_G(1) + \cdots + \deg_G(r)$이라 하면 유한집합 위의 합의 (2)의 (ii)와 악수 보조정리의 (2)에 의해 $s = \sum_{v \in V} \deg_G(v) = 2|E|$이고, $\deg_G(1) \ge 1$이므로 $E \ne \emptyset$, $s > 0$이다. [[matrix-product-properties|행렬의 곱의 성질]]의 (3)에 의해 $(s^{-1}d)P_G = s^{-1}(dP_G) = s^{-1}d$이고, $s^{-1}d$의 성분은 $0$ 이상이며 그 합은 (H4)에 의해 $s^{-1}s = 1$이다. 따라서 $s^{-1}d$는 고정 확률벡터이다.

(ii) $G$가 연결 그래프이면 (3)에 의해 $P_G$는 에르고딕 연쇄이다. (i)과 [[reversible-chain|가역 연쇄]]의 (2)에 의해 $P_G$는 가역 연쇄이고 $w_v = s^{-1}\deg_G(v) = \dfrac{\deg_G(v)}{2|E|}$이다.

**(5)의 증명.** $G$가 연결 그래프라 하자.

*이분 그래프이면 정칙 연쇄가 아니다.* $(A, B)$가 $G$의 이분할이라 하자. $\deg_G(1) \ge 1$이므로 변 $\{x, y\} \in E$가 있다. [[bipartite-graph|이분 그래프]]의 정의의 조건 (ii)에 의해 $\{x, y\} \cap A$는 원소를 $1$개 가지므로 $x$, $y$ 가운데 하나만 $A$에 있다. 필요하면 $x$와 $y$를 바꾸어 $x \in A$로 두면, 이분 그래프의 (1)에 의해 $y \in B$이다. 어떤 자연수 $q$에서 $P_G^q > O$라 하면 $(P_G^q)_{x,x} > 0$이고 $(P_G^q)_{x,y} > 0$이므로, (2)에 의해 $x$에서 $x$로 가는 길이 $q$인 걸음과 $x$에서 $y$로 가는 길이 $q$인 걸음이 있다. 이분 그래프의 (3)에 의해 $q$는 짝수이면서 홀수이다. 이것은 [[even-and-odd|짝수와 홀수]]에 어긋나므로 $P_G$는 정칙 연쇄가 아니다.

*이분 그래프가 아니면 정칙 연쇄이다.* [[bipartite-iff-no-odd-cycle|이분 그래프와 홀수 사이클]]의 (2)에 의해 $G$에 길이가 홀수인 닫힌 걸음 $c$가 있다. 그 길이를 $L$, $x = c(0) = c(L)$로 둔다. (2)에 의해 $(P_G^L)_{x,x} > 0$이다. $\Gamma_G(x) \ne \emptyset$이므로 $y \in \Gamma_G(x)$를 하나 잡으면 $x$, $y$, $x$는 길이 $2$인 닫힌 걸음이고, (2)에 의해 $(P_G^2)_{x,x} > 0$이다. 아래에서 경로의 합의 (4)의 (iii) $(A^{m+n})_{i,k} \ge (A^m)_{i,j}(A^n)_{j,k}$를 $A = P_G \ge O$에 쓴다.

$0$ 이상인 정수 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $(P_G^{2k})_{x,x} > 0$이다. $k = 0$이면 $(I_r)_{x,x} = 1 > 0$이고, $(P_G^{2k})_{x,x} > 0$이면 $(P_G^{2k+2})_{x,x} \ge (P_G^{2k})_{x,x}(P_G^2)_{x,x} > 0$이다(두 양수의 곱은 순서의 성질 (4)의 (i)과 (K9)에 의해 양수이고, $\ge$ 다음의 $>$는 (1)의 (v)로 잇는다. 아래에서도 같다). 따라서 $m \ge L - 1$인 모든 정수 $m$에서 $(P_G^m)_{x,x} > 0$이다. $L$은 홀수이므로 $L - 1$은 짝수이다. $m$이 짝수이면 위의 귀납의 경우이고, $m$이 홀수이면 $m \ne L - 1$이므로 $m \ge L$이고 $m - L$은 $0$ 이상인 짝수 $2k$이므로 $(P_G^m)_{x,x} \ge (P_G^L)_{x,x}(P_G^{2k})_{x,x} > 0$이다.

이제 $q = 2(r - 1) + L - 1$로 두고 $u, v \in V$라 하자. $G$가 연결 그래프이므로 (3)에 의해 $P_G$는 에르고딕 연쇄이고, [[accessible-states|갈 수 있는 상태]]의 (3)의 (ii)에 의해 $0 \le a \le r - 1$, $(P_G^a)_{u,x} > 0$인 정수 $a$와 $0 \le b \le r - 1$, $(P_G^b)_{x,v} > 0$인 정수 $b$가 있다. $m = q - a - b$는 $m \ge L - 1$이므로
$$
\begin{aligned}
(P_G^q)_{u,v} &\ge (P_G^a)_{u,x} \, (P_G^{m+b})_{x,v} \\
&\ge (P_G^a)_{u,x} \, (P_G^m)_{x,x} \\
&\quad \times (P_G^b)_{x,v} > 0
\end{aligned}
$$
이다. 따라서 $P_G^q > O$이다. [[bipartite-iff-no-odd-cycle|이분 그래프와 홀수 사이클]]의 (1)에 의해 길이가 $1$인 닫힌 걸음은 없으므로 $L \ge 3$이고 $q \ge 2$는 자연수이다. 따라서 $P_G$는 정칙 연쇄이다.

**(6)의 증명.** 모든 $u$에서 $\deg_G(u) = k$이면 $p_{u,v}$는 $\{u, v\} \in E$일 때 $\tfrac{1}{k}$, 아닐 때 $0$이고, $\{u, v\} = \{v, u\}$이므로 $p_{u,v} = p_{v,u}$이다. [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 (2)에 의해 대칭인 전이행렬은 이중확률행렬이다. $G$가 연결 그래프이면 (3)과 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (6)에 의해 $w_v = \tfrac{1}{r}$이다.
:::

## 예시와 반례

:::example[미로 속의 쥐는 미로 그래프 위의 무작위 걷기]
[[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (5)의 이웃의 집합 $N_1, \dots, N_9$로 $E = \{\{i, j\} : i \in V,\ j \in N_i\}$($V = \{1, \dots, 9\}$)를 두면, 그 항목의 $N_i$들은 $j \in N_i$일 때 $i \in N_j$를 만족하므로 $\Gamma_G(i) = N_i$이고 $\deg_G(i) = g_i$입니다. 따라서 그 항목의 행렬 $H$는 $P_G$입니다. 변은 $\tfrac{1}{2}(g_1 + \cdots + g_9) = 12$개이고, (4)에 의해 $w = \tfrac{1}{24}(2, 3, 2, 3, 4, 3, 2, 3, 2)$입니다. $(\{1, 3, 5, 7, 9\}, \{2, 4, 6, 8\})$은 이분할이므로(모든 변이 홀수 번호 하나와 짝수 번호 하나를 잇는다) (5)에 의해 $H$는 정칙 연쇄가 아닙니다. 그 항목에서 계산으로 얻은 것을 그래프의 말로 다시 얻었습니다.
:::

:::example[삼각형에 꼭짓점 하나를 단 그래프]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{1, 3\}, \{2, 3\}, \{3, 4\}\}$이면 차수는 $2, 2, 3, 1$이고 $2|E| = 8$입니다.
$$
P_G = \begin{pmatrix} 0 & \tfrac{1}{2} & \tfrac{1}{2} & 0 \\ \tfrac{1}{2} & 0 & \tfrac{1}{2} & 0 \\ \tfrac{1}{3} & \tfrac{1}{3} & 0 & \tfrac{1}{3} \\ 0 & 0 & 1 & 0 \end{pmatrix}
$$
이고 $G$는 연결 그래프이므로 (4)에 의해 $w = \left(\tfrac{1}{4}, \tfrac{1}{4}, \tfrac{3}{8}, \tfrac{1}{8}\right)$입니다. 곱의 공식으로 $wP_G$의 첫째 성분은 $\tfrac{1}{4} \cdot \tfrac{1}{2} + \tfrac{3}{8} \cdot \tfrac{1}{3} = \tfrac{1}{4}$, 넷째 성분은 $\tfrac{3}{8} \cdot \tfrac{1}{3} = \tfrac{1}{8}$로 맞습니다. $1, 2, 3, 1$은 길이 $3$인 닫힌 걸음이므로 $G$는 이분 그래프가 아니고, (5)에 의해 정칙 연쇄이며 $q = 2 \cdot 3 + 3 - 1 = 8$에서 $P_G^8 > O$입니다. 직접 계산하면 $P_G^4 > O$이고 $(P_G^3)_{4,4} = 0$이므로, 모든 성분이 양수가 되는 가장 작은 지수는 $4$입니다. (5)의 $q$는 가장 작은 지수가 아니라 넉넉한 상한입니다.
:::

:::counterexample[연결 그래프가 아니면 고정 확률벡터가 여럿]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{3, 4\}\}$이면 모든 차수가 $1$이고 $P_G$는 $1$과 $2$를 맞바꾸고 $3$과 $4$를 맞바꾸는 행렬입니다. $1$과 $3$은 이어져 있지 않으므로 (3)에 의해 에르고딕 연쇄가 아닙니다. $0 \le t \le 1$인 $t$마다 $v = \left(\tfrac{t}{2}, \tfrac{t}{2}, \tfrac{1 - t}{2}, \tfrac{1 - t}{2}\right)$는 곱의 공식으로 $vP_G = v$인 확률벡터입니다. (4)의 (i)이 주는 $\left(\tfrac{1}{4}, \tfrac{1}{4}, \tfrac{1}{4}, \tfrac{1}{4}\right)$은 $t = \tfrac{1}{2}$인 것 하나일 뿐이고, 차수에 비례하는 벡터가 하나뿐인 고정 확률벡터라는 (4)의 (ii)는 연결 그래프에서만 말합니다.
:::

## 확인 질문

:::check[양 끝에서 되돌아오는 걸음은 어떤 그래프 위의 무작위 걷기인가?]
[[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (4)의 $B$는 $E = \{\{1, 2\}, \{2, 3\}, \{3, 4\}, \{4, 5\}\}$인 그래프(꼭짓점을 한 줄로 이은 것) 위의 무작위 걷기입니다. 차수는 $1, 2, 2, 2, 1$이고 $\deg_G(1) = 1$이므로 $b_{1,2} = 1$, 가운데 꼭짓점에서는 양쪽으로 $\tfrac{1}{2}$씩입니다. $2|E| = 8$이므로 (4)에 의해 $w = \tfrac{1}{8}(1, 2, 2, 2, 1)$이고, $(\{1, 3, 5\}, \{2, 4\})$가 이분할이므로 (5)에 의해 정칙 연쇄가 아닙니다. 둘 다 그 항목의 결과와 같습니다.
:::

:::check[완전그래프 Kₙ 위의 무작위 걷기는 언제 정칙 연쇄인가?]
$K_n$에서는 모든 꼭짓점의 차수가 $n - 1$이므로 $n \ge 2$이면 $P_G$의 대각 밖의 성분은 모두 $\tfrac{1}{n - 1}$입니다. 두 꼭짓점이 늘 변으로 이어져 있어 $K_n$은 연결 그래프이므로 (6)에 의해 $w$의 성분은 모두 $\tfrac{1}{n}$입니다. [[bipartite-graph|이분 그래프]]의 (5)의 (iii)에 의해 $K_n$이 이분 그래프인 것은 $n \le 2$일 때이므로, (5)에 의해 $n \ge 3$이면 정칙 연쇄이고 $n = 2$이면 정칙 연쇄가 아닙니다. $n = 2$이면 $P_G = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$입니다. $n = 1$이면 $\deg_G(1) = 0$이라 이 항목의 가정을 만족하지 않습니다.
:::
