---
title: 고윳값이 세 개인 정칙 그래프
title_en: Regular Graphs with Three Distinct Eigenvalues
aliases: [강한 정칙 그래프의 스펙트럼 판정, regular graph with three eigenvalues, spectral characterization of strongly regular graphs]
kind: theorem
field: combinatorics
msc: ["05E30", "05C50"]
level: undergrad
summary: 연결인 정칙 그래프가 강한 정칙인 것은 인접 사상의 서로 다른 고윳값이 정확히 세 개일 때임을 증명하고, 세 고윳값에서 매개변수를 되찾는 식을 준다. 연결이 아닌 정칙 그래프에서는 서로 다른 고윳값이 정확히 두 개일 때이다.
requires: [real-number-arithmetic, order-properties-of-reals, graph, components-of-a-graph, subgraph, adjacency-matrix-and-walks, strongly-regular-graph, symmetric-weight-operators, largest-eigenvalue-and-degrees, eigenvalues-of-strongly-regular-graphs, spectra-of-complete-graphs-and-complements, perron-theorem-for-symmetric-weights, ordered-eigenvalues, spectrum-closed-walks-and-diameter, strongly-regular-graph-examples, hypercube-graph]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "9절 가운데 Strongly regular graphs, Theorem 9.11 과 그 증명, Example 9.12, p.55; 6절 가운데 Paley graphs, p.34; 8절 Example 8.10, p.50, Example 8.15, pp.51–52"
    checked: original
    note: "Theorem 9.11 의 마지막 문장이 (1)에서 고윳값이 셋이면 강한 정칙이라는 방향이고, 앞의 문장들이 다른 방향이다. 매개변수를 고윳값으로 적는 (2)의 식 가운데 앞의 둘은 그 증명의 끝에 있는 두 등식을 고쳐 쓴 것이다. 출처는 같은 이차식으로 만든 행렬의 열과 대각선의 성분이 일정하다는 것에서 모든 성분이 1인 행렬의 배수임을 얻고, 이 항목은 고유벡터마다 두 사상의 값을 견준다. 출처의 그래프는 연결이라는 관례 아래에 있고, 이 항목은 연결이 아닌 정칙 그래프를 (3)에서 따로 다룬다. 예시 '고윳값 $4$, $1$, $-2$에서 되찾은 매개변수'의 그래프는 p.34 가 원소 9개인 체의 페일리 그래프라고 적는 것이고, 그 고윳값이 Example 9.12 의 q = 9 인 경우이다. Example 8.15 의 한 경우가 반례 '고윳값이 셋이지만 정칙이 아닌 $K_{1,2}$'의 고윳값이고, Example 8.10 의 n = 3 인 경우가 확인 질문 '초입방체 그래프 $\\mathsf{Cu}_3$은 강한 정칙 그래프인가?'의 고윳값이다."
  - ref: sason-strongly-regular-friendship
    loc: "Theorem 5.2 의 (2), (3), (5), (6), p.21"
    checked: original
    note: "(5)가 이 항목의 (1)이고 (2)와 (3)이 그 두 방향이다. 출처의 (5)는 가장 큰 고윳값의 겹침이 1이라는 조건을 함께 적는데, 연결 그래프에서는 저절로 성립하므로 이 항목은 적지 않는다. 출처의 (6)이 (3)에서 강한 정칙이면 고윳값이 둘이라는 방향이고, 예시 '고윳값 $3$, $-1$인 연결이 아닌 그래프'는 그 가운데 완전그래프 두 개인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프와 완전그래프는 [[graph|그래프]], 연결 그래프와 연결 성분은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 유도 부분그래프 $G[C]$는 [[subgraph|부분그래프]], $k$-정칙 그래프는 [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]], 강한 정칙 그래프와 매개변수는 [[strongly-regular-graph|강한 정칙 그래프]]의 것이다. $G$의 고윳값은 인접 사상 $\mathrm{M} = \mathrm{M}_{a^G}$([[symmetric-weight-operators|대칭 무게가 정하는 두 사상]])의 고윳값이다.

$k$가 $0$ 이상인 정수이고 $G = (V, E)$가 $k$-정칙 그래프이며 $n = |V|$라 하자. 다음이 성립한다.

1. (연결 그래프일 때) $G$가 연결 그래프이면, $G$가 강한 정칙 그래프인 것은 정확히 $G$의 서로 다른 고윳값이 $3$개일 때이다.
2. (매개변수 되찾기) (1)의 조건이 성립할 때 서로 다른 세 고윳값은 $k > r > s$로 쓸 수 있고, $G$의 매개변수 $(n, k, a, c)$는
   $$
   \begin{gathered}
   c = k + rs, \quad a = c + r + s, \\
   n = \frac{(k - r)(k - s)}{k + rs}
   \end{gathered}
   $$
   를 만족한다. 곧 세 고윳값이 네 매개변수를 정한다.
3. (연결 그래프가 아닐 때) $G$가 연결 그래프가 아니면, $G$가 강한 정칙 그래프인 것은 정확히 $G$의 서로 다른 고윳값이 $2$개일 때이다. 이때 고윳값은 $k$와 $-1$이고, 모든 연결 성분 $C$에서 $|C| = k + 1$이고 $G[C]$는 완전그래프이다.
:::

:::english
Graphs, complete graphs, connected graphs, connected components, induced subgraphs $G[C]$, $k$-regular graphs, and strongly regular graphs with their parameters are as defined in the corresponding entries. The eigenvalues of $G$ are the eigenvalues of its adjacency operator $\mathrm{M} = \mathrm{M}_{a^G}$.

Let $k$ be a nonnegative integer, let $G = (V, E)$ be a $k$-regular graph, and put $n = |V|$. The following hold.

1. (Connected case) If $G$ is connected, then $G$ is strongly regular if and only if $G$ has exactly $3$ distinct eigenvalues.
2. (Recovering the parameters) When the condition in (1) holds, the three distinct eigenvalues can be written as $k > r > s$, and the parameters $(n, k, a, c)$ of $G$ satisfy
   $$
   \begin{gathered}
   c = k + rs, \quad a = c + r + s, \\
   n = \frac{(k - r)(k - s)}{k + rs}.
   \end{gathered}
   $$
   In other words, the three eigenvalues determine the four parameters.
3. (Disconnected case) If $G$ is not connected, then $G$ is strongly regular if and only if $G$ has exactly $2$ distinct eigenvalues. In this case the eigenvalues are $k$ and $-1$, and for every connected component $C$ we have $|C| = k + 1$ and $G[C]$ is a complete graph.
:::

## 직관

[[strongly-regular-graph|강한 정칙 그래프]]의 조건은 두 꼭짓점마다 공통 이웃을 세는 말이고, 고윳값의 개수는 사상 하나에 관한 말입니다. 둘을 잇는 것은 인접 사상의 제곱입니다. $\mathrm{M}^2$의 성분은 공통 이웃의 수이므로, 공통 이웃의 수가 관계만으로 정해진다는 것은 $\mathrm{M}^2$이 항등함수, $\mathrm{M}$, 모든 성분이 $1$인 사상 $J$를 섞은 것이라는 말입니다. 연결인 정칙 그래프에서 $J$는 고유공간 하나, 곧 상수함수의 방향만 남기는 사상입니다. 그러니 이 등식은 "상수함수와 직교하는 쪽에서 $\mathrm{M}$이 이차식 하나를 만족한다"는 말과 같고, 이차식의 근은 많아야 둘입니다.

연결 그래프라는 가정은 $k$에 속하는 고유벡터가 상수함수뿐이라는 데에 쓰입니다. 연결 성분이 여럿이면 $k$가 여러 번 나와 이 짝짓기가 어긋납니다. 그래서 (3)은 기준이 되는 개수부터 다릅니다.

## 증명

:::idea
고윳값이 $k > r > s$이면 $(\mathrm{M} - r i)(\mathrm{M} - s i)$는 상수함수와 직교하는 고유벡터를 모두 $0$으로 보내므로 $J$의 배수이다. 이것을 풀어 쓰면 강한 정칙 그래프의 (3)의 등식이 된다. 연결 그래프가 아니면 연결 성분마다 고윳값의 개수를 센다.
:::

:::hint
$k$에 속하는 고유공간이 $1$차원일 때, 나머지 고유벡터는 상수함수와 어떤 관계에 있습니까?
:::

:::hint
그 고유벡터들 위에서 두 사상 $(\mathrm{M} - r i)(\mathrm{M} - s i)$와 $J$는 각각 어떤 값을 갖습니까? 상수함수 위에서는 어떻습니까?
:::

:::proof
$i$는 항등함수, $e_V$는 모든 값이 $1$인 함수, $J$는 $Jf = \langle f, e_V \rangle e_V$인 사상이다. $G$가 $k$-정칙이므로 $\mathrm{M} e_V = k e_V$이고, [[largest-eigenvalue-and-degrees|가장 큰 고윳값과 차수]]의 (2)의 (i)에 의해 $k$는 $\mathrm{M}$의 가장 큰 고윳값이다.

**(1)과 (2).** $G$가 연결 그래프라 하자.

$G$가 매개변수 $(n, k', a, c)$인 강한 정칙 그래프이면 모든 차수가 $k'$이므로 $k' = k$이다. 강한 정칙 그래프의 (4)의 (ii)에 의해 $c \ne 0$이므로 $c \ge 1$이고, [[eigenvalues-of-strongly-regular-graphs|강한 정칙 그래프의 고윳값]]의 (2)에 의해 $\mathrm{M}$의 서로 다른 고윳값은 $k > r > s$의 셋이다. 그 항목의 (1)에 의해 $rs = c - k$, $r + s = a - c$, $(k - r)(k - s) = nc$이므로 (2)의 식이 나온다($c = k + rs \ge 1$이므로 나눌 수 있다).

거꾸로 $\mathrm{M}$의 서로 다른 고윳값이 정확히 셋이라 하자. $k$가 가장 크므로 나머지를 $r > s$로 쓴다. 변이 없는 그래프의 인접 사상은 영사상이어서 고윳값이 $0$ 하나이고, 완전그래프의 서로 다른 고윳값은 많아야 둘이므로([[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (2)의 (i)) $G$는 변이 없는 그래프도 완전그래프도 아니다. [[perron-theorem-for-symmetric-weights|대칭 무게의 페론 정리]]의 (2)의 (ii)에 의해 $\operatorname{Ker}(\mathrm{M} - k i)$는 $1$차원이다. [[ordered-eigenvalues|크기순 고윳값]]의 (1)의 크기순 고윳값 기저 $u_1, \dots, u_n$을 잡으면 $u_1$은 $k$에, $u_2, \dots, u_n$은 $r$이나 $s$에 속한다. $e_V$는 $u_1$의 스칼라배이므로 $j \ge 2$이면 $\langle u_j, e_V \rangle = 0$이다.
$$
\gamma = \frac{(k - r)(k - s)}{n}
$$
라 하고 사상 $P = (\mathrm{M} - r i) \circ (\mathrm{M} - s i)$를 보자. 두 인수는 서로 교환되므로 $j \ge 2$이면 $P u_j = 0 = \gamma J u_j$이다. 또 $P e_V = (k - r)(k - s) e_V = \gamma n e_V = \gamma J e_V$이다. $e_V$와 $u_2, \dots, u_n$은 $\mathbb{R}^V$의 기저이므로 $P = \gamma J$이다. 풀어 쓰면
$$
\begin{aligned}
\mathrm{M}^2 &= (r + s) \mathrm{M} - rs\, i + \gamma J \\
&= (\gamma - rs)\, i + (\gamma + r + s)\, \mathrm{M} \\
&\quad + \gamma\,(J - i - \mathrm{M})
\end{aligned}
$$
이다. 강한 정칙 그래프의 (3)의 역에 의해 $G$는 매개변수 $(n, \gamma - rs, \gamma + r + s, \gamma)$인 강한 정칙 그래프이다.

**(3).** $G$가 연결 그래프가 아니라 하자. $G$가 매개변수 $(n, k, a, c)$인 강한 정칙 그래프이면 강한 정칙 그래프의 (4)의 (i)에 의해 $c = 0$이다. 그 항목의 (4)의 (ii)가 연결 성분에 관한 결론이고, 강한 정칙 그래프의 고윳값의 (2)에 의해 $\mathrm{M}$의 고윳값은 $k$와 $-1$뿐이다. $k \ge 1$이므로 둘은 다르다.

거꾸로 $\mathrm{M}$의 서로 다른 고윳값이 정확히 둘이라 하자. $k = 0$이면 $\mathrm{M}$이 영사상이어서 고윳값이 하나이므로 $k \ge 1$이다. $C$가 연결 성분이면 $x \in C$의 이웃은 모두 $C$에 들어 있으므로 $G[C]$는 $k$-정칙인 연결 그래프이고 $|C| \ge k + 1 \ge 2$이다. 완전그래프와 여그래프의 스펙트럼의 (4)에 의해 $G[C]$의 고윳값은 모두 $G$의 고윳값이므로 서로 다른 것이 많아야 둘이다. [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 (5)에 의해 $G[C]$의 서로 다른 고윳값은 둘 이상이므로 정확히 둘이고, 같은 (5)에 의해 $G[C]$는 완전그래프이다. 모든 차수가 $k$이므로 $|C| = k + 1$이다. 연결 성분은 둘 이상이고 $k + 1 \ge 2$이므로 강한 정칙 그래프의 (4)의 (iii)에 의해 $G$는 강한 정칙 그래프이다.
:::

## 예시와 반례

:::example[고윳값 $4$, $1$, $-2$에서 되찾은 매개변수]
연결인 $4$-정칙 그래프의 서로 다른 고윳값이 $4$, $1$, $-2$라 합시다. (2)에서 $c = 4 - 2 = 2$, $a = 2 + 1 - 2 = 1$, $n = \frac{3 \cdot 6}{2} = 9$입니다. $K_3 \mathbin{\square} K_3$이 이런 그래프입니다. [[strongly-regular-graph-examples|강한 정칙 그래프의 예]]의 (3)에서 $m = 3$으로 두면 매개변수가 $(9, 4, 1, 2)$이고 고윳값이 $4$, $1$, $-2$입니다.
:::

:::example[고윳값 $3$, $-1$인 연결이 아닌 그래프]
서로소인 두 집합 $\{1, 2, 3, 4\}$와 $\{5, 6, 7, 8\}$에서 저마다 어느 두 점이나 이은 그래프는 $3$-정칙이고 고윳값이 $3$, $-1$입니다. (3)에 의해 강한 정칙 그래프이고, 매개변수는 $(8, 3, 2, 0)$입니다. 같은 고윳값 $3$, $-1$을 갖는 연결 그래프로는 $K_4$가 있는데, 완전그래프라 강한 정칙 그래프가 아닙니다. 고윳값이 둘이라는 말의 뜻이 연결인지에 따라 달라집니다.
:::

:::counterexample[고윳값이 셋이지만 정칙이 아닌 $K_{1,2}$]
$K_{1,2}$는 연결 그래프이고, 완전그래프와 여그래프의 스펙트럼의 (3)의 (i)에 의해 고윳값은 $\sqrt{2}$, $0$, $-\sqrt{2}$의 셋입니다. 그러나 차수가 $2$, $1$, $1$이라 강한 정칙 그래프가 아닙니다. (1)에서 정칙이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[고윳값이 셋이지만 연결이 아닌 정칙 그래프]
꼭짓점 넷인 사이클 그래프 두 개를 꼭짓점이 겹치지 않게 나란히 둔 그래프는 $2$-정칙이고 고윳값이 $2$, $0$, $-2$의 셋입니다. 같은 사이클에서 마주 보는 두 꼭짓점은 공통 이웃이 $2$개이고, 서로 다른 사이클에 있는 두 꼭짓점은 공통 이웃이 없습니다. 둘 다 인접하지 않은 쌍이므로 강한 정칙 그래프가 아닙니다.
:::

## 확인 질문

:::check[초입방체 그래프 $\mathsf{Cu}_3$은 강한 정칙 그래프인가?]
아닙니다. [[hypercube-graph|초입방체 그래프]]는 연결이고 $\mathsf{Cu}_3$은 $3$-정칙이며, 서로 다른 고윳값이 $3$, $1$, $-1$, $-3$의 넷입니다. (1)에 의해 강한 정칙 그래프가 아닙니다.
:::

:::check[연결인 $6$-정칙 그래프의 서로 다른 고윳값이 $6$, $1$, $-4$일 수 있는가?]
매개변수의 식에서 $c = 6 - 4 = 2$, $a = 2 + 1 - 4 = -1$입니다. (1)에 의해 이런 그래프는 강한 정칙 그래프여야 하고 그 매개변수는 $0$ 이상인 정수이므로 그런 그래프는 없습니다.
:::
