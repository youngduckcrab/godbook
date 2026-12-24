---
title: 섞임 보조정리
title_en: Expander Mixing Lemma
aliases: [확장 그래프의 섞임 보조정리, 정칙 회로망, 정칙 회로망의 σ, expander mixing lemma, regular network, edge distribution in regular graphs]
kind: theorem
field: combinatorics
msc: ["05C50", "05C48"]
level: undergrad
summary: 모든 점에서 전도도의 합이 같은 유한한 회로망에서, 두 점집합 사이의 전도도의 합이 두 집합의 크기의 곱에 비례하는 값에서 벗어나는 정도를 가장 큰 고윳값이 아닌 고윳값들의 절댓값으로 어림한다.
requires: [subset, set-operations, bipartite-graph, function, number-of-elements-is-unique, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, sum-over-a-finite-set, inner-product-space, norm-in-inner-product-space, orthogonal-vectors, orthogonal-complement, cauchy-schwarz-inequality, linear-combination-and-span, eigenvalue-and-eigenvector, invariant-subspaces-of-self-adjoint-map, power-of-linear-map, graph, subgraph, weighted-network, symmetric-weight-operators, adjacency-matrix-and-walks, ordered-eigenvalues]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "12절 Spectral bounds 의 Edge-counting 의 첫 문단과 Theorem 12.16, pp.88–89, 그 증명, p.89; Corollary 12.17, p.90; 9절 Eigenvalue computations 의 Strongly regular graphs 의 Example 9.14, p.55; 8절 Eigenvalues of graphs 의 First properties 의 Corollary 8.2, p.48, Theorem 8.5, p.49; First examples 의 Example 8.7, p.50, Example 8.15, pp.51–52"
    checked: original
    note: "Corollary 12.17 이 그래프에서의 (3)의 첫 부등식이고, 출처의 α 가 이 항목의 σ 이다. 출처는 이분 그래프의 두 쪽에 놓인 집합에 대한 Theorem 12.16 을 먼저 증명하고 이분 이중 덮개를 거쳐 Corollary 12.17 을 얻는다. 이 항목은 평균을 뺀 두 지시함수에 코시–슈바르츠 부등식을 바로 쓴다. 출처가 1절에서 정한 관례는 그래프가 연결이고 꼭짓점이 3개 이상이라는 것이고(p.4) Corollary 12.17 은 이분 그래프가 아니라고도 가정한다. 이 항목은 고리와 변마다 다른 전도도를 허락하고 연결도 가정하지 않는다. S ∩ T 안의 변을 두 번 센다는 (4)의 셈은 Edge-counting 의 첫 문단에 있다. 예시 '페테르센 그래프'의 고윳값과 중복된 개수가 Example 9.14 에 적혀 있고, 공통 이웃의 개수로 인접행렬의 제곱을 적어 이차방정식을 얻는 것은 같은 쪽의 Theorem 9.11 의 증명과 같다. 예시 '완전그래프에서의 등호'의 고윳값은 Example 8.7, 반례 '$\\sigma$ 대신 $\\lambda^\\downarrow_2$만 쓴 부등식'의 K_{3,3} 의 고윳값은 Example 8.15 에 있다. (1)의 (i) 가운데 고윳값이 −d 이상 d 이하라는 것은 Theorem 8.5 이고, 출처는 고유함수의 절댓값이 가장 큰 꼭짓점을 본다."
  - ref: afp-expander-graphs
    loc: "g_inner 와 g_step 에 관한 Λ_test, Λ₂, Λ_a 의 정의, Expander_Graphs_Definition.thy:340–341, 410–414"
    checked: original
    note: "출처의 Λ_a 는 합이 0 이고 영함수가 아닌 함수에서 이차식의 절댓값을 노름의 제곱으로 나눈 값의 상한이고, 차수로 나눈 사상을 쓰므로 이 항목의 σ/d 에 해당한다. (1)의 (ii)와 (iii)이 두 정의를 잇는다. 출처도 고리와 겹친 변을 허락하는 정칙인 그래프를 다룬다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망 $(V, c)$와 $c_x$는 [[weighted-network|회로망과 전도도]]의 것이고, $c(S, T)$, 지시함수 $e_S$, $\mathbb{R}^V$의 내적과 인접 사상 $\mathrm{M}_c$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 것이다. 노름은 [[norm-in-inner-product-space|내적공간의 노름]], $\lambda^\downarrow_k$는 [[ordered-eigenvalues|크기순 고윳값]], 선형사상의 거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이고, 실수의 거듭제곱에서 $0^0 = 1$이다.

**정칙 회로망.** $d$가 실수이고 $(V, c)$가 $V$가 유한집합인 회로망일 때, 모든 $x \in V$에서 $c_x = d$이면 $(V, c)$를 **$d$-정칙 회로망**($d$-regular network)이라 한다. $c_x > 0$이므로 $d > 0$이다. 고리가 있어도 되고 연결 회로망이 아니어도 된다. $d$-정칙 그래프는 [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]]의 것이다. $G = (V, E)$가 $d$-정칙 그래프이고 $d \ge 1$이면 회로망과 전도도의 (5)의 (i)의 회로망 $(V, c^G)$는 $d$-정칙 회로망이다.

**둘째부터의 고윳값의 크기.** $(V, c)$가 $d$-정칙 회로망이고 $n = |V| \ge 2$일 때
$$
\begin{aligned}
&\sigma(V, c) \\
&= \max\bigl(\lambda^\downarrow_2(\mathrm{M}_c),\ -\lambda^\downarrow_n(\mathrm{M}_c)\bigr)
\end{aligned}
$$
로 쓴다. $G$가 $d \ge 1$인 $d$-정칙 그래프이면 $\sigma(V, c^G)$를 $\sigma(G)$로 줄여 쓴다. 이 기호는 늘 회로망이나 그래프를 괄호 안에 적어 쓰며, 치환 $\sigma$와 다른 것이다.

아래에서 $(V, c)$는 $d$-정칙 회로망이고 $n = |V| \ge 2$, $\mathrm{M} = \mathrm{M}_c$, $\sigma = \sigma(V, c)$이다. $f \in \mathbb{R}^V$의 평균을 $\bar{f} = \frac{1}{n} \sum_{x \in V} f(x)$로 쓴다. 다음이 성립한다.

1. (가장 큰 고윳값과 $\sigma$)
   - (i) $\lambda^\downarrow_1(\mathrm{M}) = d$이고 $\mathrm{M} e_V = d\, e_V$이며, $\mathrm{M}$의 모든 고윳값은 $-d$ 이상 $d$ 이하이다. 또 $0 \le \sigma \le d$이다.
   - (ii) $\bar{f} = 0$이면 $\mathrm{M} f$의 평균도 $0$이고, $|\langle \mathrm{M} f, f \rangle| \le \sigma \lVert f \rVert^2$이며 $\lVert \mathrm{M} f \rVert \le \sigma \lVert f \rVert$이다.
   - (iii) $r$이 실수이고 $\bar{f} = 0$인 모든 $f \in \mathbb{R}^V$에서 $|\langle \mathrm{M} f, f \rangle| \le r \lVert f \rVert^2$이면 $\sigma \le r$이다.
   - (iv) 모든 $x \in V$에서 $c(x, x) = 0$이면 $\lambda^\downarrow_n(\mathrm{M}) \le -\frac{d}{n - 1}$이고 $\sigma \ge \frac{d}{n - 1}$이다. 특히 $d \ge 1$인 $d$-정칙 그래프 $G$에서 $\sigma(G) > 0$이다.
2. (두 함수에서의 꼴) $k$가 $0$ 이상인 정수이고 $f, g \in \mathbb{R}^V$이면
   $$
   \begin{aligned}
   &\bigl| \langle \mathrm{M}^k f, g \rangle - d^k n \bar{f} \bar{g} \bigr| \\
   &\ \le \sigma^k \lVert f - \bar{f} e_V \rVert \\
   &\qquad \cdot \lVert g - \bar{g} e_V \rVert
   \end{aligned}
   $$
   이다. $\lVert f - \bar{f} e_V \rVert^2 = \lVert f \rVert^2 - n \bar{f}^2$이다.
3. (**섞임 보조정리**, expander mixing lemma) $S, T \subseteq V$이면
   $$
   \begin{aligned}
   &\Bigl| c(S, T) - \frac{d |S| |T|}{n} \Bigr| \\
   &\le \sigma \sqrt{|S| |T|} \\
   &\qquad \cdot \sqrt{\Bigl(1 - \frac{|S|}{n}\Bigr) \Bigl(1 - \frac{|T|}{n}\Bigr)} \\
   &\le \sigma \sqrt{|S| |T|}
   \end{aligned}
   $$
   이다. $S$와 $T$는 겹쳐도 되고 공집합이어도 된다.
4. (그래프에서) $G = (V, E)$가 $d \ge 1$인 $d$-정칙 그래프이고 $c = c^G$이면, $c(S, T)$는 $x \in S$, $y \in T$이고 $\{x, y\} \in E$인 순서쌍 $(x, y)$의 개수이다. $S \cap T = \emptyset$이면 이것은 한 끝점이 $S$에, 다른 끝점이 $T$에 있는 변의 개수이다. $S$ 안의 변의 개수를 $m_S = |\{e \in E : e \subseteq S\}|$라 하면 $c(S, S) = 2 m_S$이고
   $$
   \begin{aligned}
   &\Bigl| m_S - \frac{d |S|^2}{2n} \Bigr| \\
   &\quad \le \frac{\sigma |S|}{2} \Bigl(1 - \frac{|S|}{n}\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Networks $(V, c)$ and $c_x$ are as in the entry on networks and conductances; $c(S, T)$, the indicator functions $e_S$, the inner product on $\mathbb{R}^V$ and the adjacency operator $\mathrm{M}_c$ are as in the entry on the two operators determined by a symmetric weight. The norm, $\lambda^\downarrow_k$ and powers of a linear map are as in the entries on those notions, and $0^0 = 1$ for powers of real numbers.

**Regular networks.** Let $d$ be a real number and $(V, c)$ a network with $V$ finite. If $c_x = d$ for all $x \in V$, then $(V, c)$ is called a **$d$-regular network**. Since $c_x > 0$, we have $d > 0$. Loops are allowed and the network need not be connected. A $d$-regular graph is that of the entry on the adjacency matrix and the number of walks. If $G = (V, E)$ is a $d$-regular graph and $d \ge 1$, the network $(V, c^G)$ of (5)(i) of the entry on networks and conductances is a $d$-regular network.

**The size of the eigenvalues from the second on.** For a $d$-regular network $(V, c)$ with $n = |V| \ge 2$ we write
$$
\begin{aligned}
&\sigma(V, c) \\
&= \max\bigl(\lambda^\downarrow_2(\mathrm{M}_c),\ -\lambda^\downarrow_n(\mathrm{M}_c)\bigr).
\end{aligned}
$$
If $G$ is a $d$-regular graph with $d \ge 1$, we abbreviate $\sigma(V, c^G)$ to $\sigma(G)$. The symbol is always used with a network or a graph in parentheses and is different from a permutation $\sigma$.

Below, $(V, c)$ is a $d$-regular network, $n = |V| \ge 2$, $\mathrm{M} = \mathrm{M}_c$ and $\sigma = \sigma(V, c)$. The mean of $f \in \mathbb{R}^V$ is written $\bar{f} = \frac{1}{n} \sum_{x \in V} f(x)$. The following hold.

1. (The largest eigenvalue and $\sigma$)
   - (i) $\lambda^\downarrow_1(\mathrm{M}) = d$ and $\mathrm{M} e_V = d\, e_V$, and every eigenvalue of $\mathrm{M}$ is at least $-d$ and at most $d$. Moreover $0 \le \sigma \le d$.
   - (ii) If $\bar{f} = 0$, then the mean of $\mathrm{M} f$ is also $0$, $|\langle \mathrm{M} f, f \rangle| \le \sigma \lVert f \rVert^2$, and $\lVert \mathrm{M} f \rVert \le \sigma \lVert f \rVert$.
   - (iii) If $r$ is a real number with $|\langle \mathrm{M} f, f \rangle| \le r \lVert f \rVert^2$ for all $f \in \mathbb{R}^V$ with $\bar{f} = 0$, then $\sigma \le r$.
   - (iv) If $c(x, x) = 0$ for all $x \in V$, then $\lambda^\downarrow_n(\mathrm{M}) \le -\frac{d}{n - 1}$ and $\sigma \ge \frac{d}{n - 1}$. In particular $\sigma(G) > 0$ for every $d$-regular graph $G$ with $d \ge 1$.
2. (The form for two functions) If $k \ge 0$ is an integer and $f, g \in \mathbb{R}^V$, then
   $$
   \begin{aligned}
   &\bigl| \langle \mathrm{M}^k f, g \rangle - d^k n \bar{f} \bar{g} \bigr| \\
   &\ \le \sigma^k \lVert f - \bar{f} e_V \rVert \\
   &\qquad \cdot \lVert g - \bar{g} e_V \rVert.
   \end{aligned}
   $$
   Here $\lVert f - \bar{f} e_V \rVert^2 = \lVert f \rVert^2 - n \bar{f}^2$.
3. (**Expander mixing lemma**) If $S, T \subseteq V$, then
   $$
   \begin{aligned}
   &\Bigl| c(S, T) - \frac{d |S| |T|}{n} \Bigr| \\
   &\le \sigma \sqrt{|S| |T|} \\
   &\qquad \cdot \sqrt{\Bigl(1 - \frac{|S|}{n}\Bigr) \Bigl(1 - \frac{|T|}{n}\Bigr)} \\
   &\le \sigma \sqrt{|S| |T|}.
   \end{aligned}
   $$
   The sets $S$ and $T$ may overlap and may be empty.
4. (For graphs) If $G = (V, E)$ is a $d$-regular graph with $d \ge 1$ and $c = c^G$, then $c(S, T)$ is the number of ordered pairs $(x, y)$ with $x \in S$, $y \in T$ and $\{x, y\} \in E$. If $S \cap T = \emptyset$, this is the number of edges with one endpoint in $S$ and the other in $T$. If $m_S = |\{e \in E : e \subseteq S\}|$ is the number of edges inside $S$, then $c(S, S) = 2 m_S$ and
   $$
   \begin{aligned}
   &\Bigl| m_S - \frac{d |S|^2}{2n} \Bigr| \\
   &\quad \le \frac{\sigma |S|}{2} \Bigl(1 - \frac{|S|}{n}\Bigr).
   \end{aligned}
   $$
:::

## 직관

$S$의 점마다 전도도가 모두 $d$만큼 나갑니다. 그 가운데 $T$로 가는 몫이 $T$의 크기의 비율 $\frac{|T|}{n}$과 같다면 $c(S, T)$는 $|S| \cdot d \cdot \frac{|T|}{n}$입니다. 섞임 보조정리는 실제의 값이 이 "고르게 퍼졌을 때의 값"에서 얼마나 벗어날 수 있는지를 고윳값으로 말합니다. 어느 $S$와 $T$를 골라도 같은 상수 $\sigma$가 듭니다.

까닭은 $e_S$를 두 조각으로 나누면 보입니다. 하나는 평균만 가진 상수함수이고 다른 하나는 평균이 $0$인 나머지입니다. 상수함수에는 $\mathrm{M}$이 정확히 $d$배로 작용해서 고르게 퍼진 몫을 만들고, 나머지에는 길이를 많아야 $\sigma$배로 하면서 작용해서 오차를 만듭니다. 두 조각은 $\mathrm{M}$을 작용한 뒤에도 서로 직교하므로 섞인 항이 생기지 않습니다. 모든 $c_x$가 같다는 가정은 상수함수가 고유벡터라는 데에 쓰입니다.

$\sigma$에 $\lambda^\downarrow_2$만이 아니라 $-\lambda^\downarrow_n$도 들어가는 것은, 길이를 늘리는 데에는 고윳값의 부호가 상관없기 때문입니다. $-d$에 가까운 고윳값이 있으면 전도도가 두 쪽 사이에 몰려 있을 수 있습니다.

## 증명

:::idea
$f$와 $g$에서 평균을 빼면 $e_V$와 직교하는 함수가 된다. 그 부분공간에서는 $\mathrm{M}$이 노름을 많아야 $\sigma$배로 하므로 코시–슈바르츠 부등식을 쓴다.
:::

:::hint
$d\,i - \mathrm{M}$과 $d\,i + \mathrm{M}$의 이차식을 각각 $(f(x) - f(y))^2$과 $(f(x) + f(y))^2$의 합으로 적어 보십시오.
:::

:::hint
$\langle \mathrm{M}^k f, g \rangle$에 $f = \bar{f} e_V + f_1$, $g = \bar{g} e_V + g_1$을 넣으면 네 항 가운데 둘은 $0$입니다.
:::

:::proof
$V$는 공집합이 아닌 유한집합이므로 대칭 무게가 정하는 두 사상의 (4)의 (iii)에 의해 $c$는 $V$ 위의 대칭 무게이다. 같은 항목의 (1)의 (i)에 의해 $\langle f, e_V \rangle = n \bar{f}$이고 $\lVert e_V \rVert^2 = n$이다. 따라서 $\bar{f} = 0$인 것은 정확히 $f$가 $e_V$와 직교할 때이다.

**(1).** (i) 대칭 무게가 정하는 두 사상의 (2)의 (ii)에 의해 $\mathrm{M} e_V = d\, e_V$이고 $\mathrm{L}_c = d\, i - \mathrm{M}$이다. 같은 항목의 (3)의 (iii)에 의해 모든 $f$에서
$$
d \lVert f \rVert^2 - \langle \mathrm{M} f, f \rangle = \langle \mathrm{L}_c f, f \rangle \ge 0
$$
이다. 또 $c$의 대칭과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4), (7), 그리고 $c_x = d$에 의해
$$
\begin{aligned}
&\sum_{x \in V} \sum_{y \in V} c(x, y) \bigl(f(x) + f(y)\bigr)^2 \\
&= 2 \sum_{x \in V} c_x f(x)^2 \\
&\quad + 2 \sum_{x \in V} \sum_{y \in V} c(x, y) f(x) f(y) \\
&= 2 \bigl(d \lVert f \rVert^2 + \langle \mathrm{M} f, f \rangle\bigr)
\end{aligned}
$$
이고 왼쪽은 $0$ 이상이다. 그러므로 $-d \lVert f \rVert^2 \le \langle \mathrm{M} f, f \rangle \le d \lVert f \rVert^2$이다. $f$가 고윳값 $\mu$의 고유벡터이면 $\langle \mathrm{M} f, f \rangle = \mu \lVert f \rVert^2$이고 $\lVert f \rVert^2 > 0$이므로 $-d \le \mu \le d$이다. $d$는 $e_V$의 고윳값이므로 가장 큰 고윳값이고, 크기순 고윳값의 (3)에 의해 $\lambda^\downarrow_1(\mathrm{M}) = d$이다. $\lambda^\downarrow_2(\mathrm{M}) \le d$이고 $-\lambda^\downarrow_n(\mathrm{M}) \le d$이므로 $\sigma \le d$이다. $\lambda^\downarrow_2(\mathrm{M}) \ge \lambda^\downarrow_n(\mathrm{M})$이므로 $\sigma \ge -\lambda^\downarrow_n(\mathrm{M}) \ge -\lambda^\downarrow_2(\mathrm{M})$이고 $\sigma \ge \lambda^\downarrow_2(\mathrm{M})$이다. 두 부등식을 더하면 $2\sigma \ge 0$이다.

(ii), (iii) $u = \lVert e_V \rVert^{-1} e_V$는 단위벡터이고 $\mathrm{M} u = \lambda^\downarrow_1(\mathrm{M}) u$이다. $U = \operatorname{span}(u)^\perp$는 $\bar{f} = 0$인 $f$ 전체의 집합이다. 크기순 고윳값의 (6)에 의해 $\dim U = n - 1 \ge 1$이고 $\mathrm{M}$은 $U$를 $U$ 안으로 보내며, 제한 $\mathrm{M}' = \mathrm{M}|_U$는 자기수반이다. 따라서 $\bar{f} = 0$이면 $\mathrm{M} f$의 평균도 $0$이다. 같은 항목의 (6)의 (ii)에 $j = 1$을 넣으면 $\mathrm{M}'$의 크기순 고윳값은 차례로 $\lambda^\downarrow_2(\mathrm{M}), \dots, \lambda^\downarrow_n(\mathrm{M})$이다. 이 수들은 $\lambda^\downarrow_n(\mathrm{M})$ 이상 $\lambda^\downarrow_2(\mathrm{M})$ 이하이므로, 실수 $r$에 대하여 이 수들의 절댓값이 모두 $r$ 이하인 것은 정확히 $\lambda^\downarrow_2(\mathrm{M}) \le r$이고 $-\lambda^\downarrow_n(\mathrm{M}) \le r$일 때, 곧 $\sigma \le r$일 때이다. (절댓값이 모두 $r$ 이하이면 두 부등식이 성립한다. 거꾸로 두 부등식이 성립하면 모든 $k \ge 2$에서 $-r \le \lambda^\downarrow_n(\mathrm{M}) \le \lambda^\downarrow_k(\mathrm{M}) \le \lambda^\downarrow_2(\mathrm{M}) \le r$이다.) 크기순 고윳값의 (7)을 $\mathrm{M}'$에 쓰면, 이 조건은 모든 $f \in U$에서 $|\langle \mathrm{M} f, f \rangle| \le r \lVert f \rVert^2$인 것과도, 모든 $f \in U$에서 $\lVert \mathrm{M} f \rVert \le r \lVert f \rVert$인 것과도 동치이다. $r = \sigma$로 (ii)를, 거꾸로 읽어 (iii)을 얻는다.

(iv) 대칭 무게가 정하는 두 사상의 (7)에 의해 $\operatorname{tr} \mathrm{M} = 0$이고, 크기순 고윳값의 (5)에서 $j = 1$로 두면 $\sum_{k=1}^{n} \lambda^\downarrow_k(\mathrm{M}) = 0$이다. (i)에 의해 둘째부터의 $n - 1$개의 고윳값의 합이 $-d$이고, 그 가운데 가장 작은 것이 $\lambda^\downarrow_n(\mathrm{M})$이므로 $(n - 1) \lambda^\downarrow_n(\mathrm{M}) \le -d$이다. $\sigma \ge -\lambda^\downarrow_n(\mathrm{M})$이므로 나머지가 따른다. 그래프의 $c^G$는 모든 $c^G(x, x)$가 $0$이고, $d \ge 1$이면 꼭짓점이 둘 이상이다.

**(2).** $f_1 = f - \bar{f} e_V$, $g_1 = g - \bar{g} e_V$라 하면 두 함수의 평균은 $0$이고, [[orthogonal-vectors|직교]]의 (5)에 의해 $\lVert f \rVert^2 = \bar{f}^2 n + \lVert f_1 \rVert^2$이다. (1)의 (i)과 (ii)를 $k$에 대한 귀납으로 되풀이하면 $\mathrm{M}^k e_V = d^k e_V$이고, $\mathrm{M}^k f_1$의 평균은 $0$이며 $\lVert \mathrm{M}^k f_1 \rVert \le \sigma^k \lVert f_1 \rVert$이다($k = 0$이면 등식이다). 따라서 $\langle \mathrm{M}^k f_1, e_V \rangle = 0$이고 $\langle e_V, g_1 \rangle = 0$이므로
$$
\begin{aligned}
&\langle \mathrm{M}^k f, g \rangle \\
&= \langle \bar{f} d^k e_V + \mathrm{M}^k f_1,\ \bar{g} e_V + g_1 \rangle \\
&= d^k n \bar{f} \bar{g} + \langle \mathrm{M}^k f_1, g_1 \rangle
\end{aligned}
$$
이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $|\langle \mathrm{M}^k f_1, g_1 \rangle| \le \lVert \mathrm{M}^k f_1 \rVert \lVert g_1 \rVert \le \sigma^k \lVert f_1 \rVert \lVert g_1 \rVert$이다.

**(3).** (2)에 $k = 1$, $f = e_S$, $g = e_T$를 넣는다. 대칭 무게가 정하는 두 사상의 (3)의 (i)에 의해 $\langle \mathrm{M} e_S, e_T \rangle = c(S, T)$이다. $e_S$의 평균은 $\frac{|S|}{n}$이고 $\lVert e_S \rVert^2 = |S|$이므로 $\lVert e_S - \frac{|S|}{n} e_V \rVert^2 = |S| - \frac{|S|^2}{n} = |S| \bigl(1 - \frac{|S|}{n}\bigr)$이고 $T$도 같다. $0 \le |S| \le n$이고 $0 \le |T| \le n$이므로 둘째 부등식도 성립한다.

**(4).** $c^G(x, y)$는 $\{x, y\} \in E$이면 $1$, 아니면 $0$이므로 $c(S, T)$는 적힌 순서쌍의 개수이다. $S \cap T = \emptyset$이면 $(x, y)$를 $\{x, y\}$로 보내는 함수는 한 끝점이 $S$에, 다른 끝점이 $T$에 있는 변 전체의 집합으로의 전단사이다. $S = T$이면 $S$ 안의 변 $\{x, y\}$마다 순서쌍이 $(x, y)$와 $(y, x)$ 둘이므로 $c(S, S) = 2 m_S$이다. (3)에 $T = S$를 넣고 $2$로 나누면 마지막 부등식이다.
:::

## 예시와 반례

:::example[완전그래프에서의 등호]
$n \ge 2$이고 $G$가 $V$ 위의 완전그래프이면 $d = n - 1$입니다. $\mathrm{M} f(x)$는 $f$의 값을 모두 더한 것에서 $f(x)$를 뺀 것이므로, 평균이 $0$인 $f$에서는 $\mathrm{M} f = -f$입니다. 따라서 둘째부터의 고윳값은 모두 $-1$이고 $\sigma(G) = 1$입니다. (1)의 (iv)의 아래 한계 $\frac{d}{n - 1} = 1$과 같습니다.

$S$에서 고르게 퍼진 값과 실제 값을 견주어 봅시다. $|S| = s$이면 $c(S, S) = s(s - 1)$이고
$$
\begin{aligned}
&s(s - 1) - \frac{(n - 1) s^2}{n} \\
&\quad = -s \Bigl(1 - \frac{s}{n}\Bigr)
\end{aligned}
$$
입니다. 절댓값이 (3)의 첫 한계 $\sigma s \bigl(1 - \frac{s}{n}\bigr)$과 같으므로 여기서는 등호입니다.
:::

:::example[모든 두 점 사이의 전도도가 $1$인 회로망]
$V$가 원소를 $n \ge 2$개 갖고, 고리까지 포함해 모든 $x, y$에서 $c(x, y) = 1$이라 합시다. $d = n$인 정칙 회로망이고, 평균이 $0$인 $f$에서 $\mathrm{M} f = 0$이므로 $\sigma(V, c) = 0$입니다. 섞임 보조정리는 $c(S, T) = |S||T|$라는 등식이 되고, 이것은 바로 세어 얻는 값과 같습니다. 고리가 있어서 (1)의 (iv)의 아래 한계는 적용되지 않습니다.
:::

:::example[페테르센 그래프]
원소가 다섯인 집합에서 원소가 $2$개인 부분집합 열 개를 꼭짓점으로 하고, 서로소인 둘을 이은 그래프를 $G$라 합시다. $d = 3$이고 $n = 10$입니다. 인접한 두 꼭짓점 $\{a, b\}$, $\{c, d\}$에는 공통의 이웃이 없고, 인접하지 않은 서로 다른 두 꼭짓점 $\{a, b\}$, $\{a, c\}$에는 공통의 이웃이 하나, 곧 나머지 두 원소의 집합이 있습니다. 그래서 $\mathrm{M}^2 f(x)$는 $3f(x)$에 $x$와 다르고 인접하지 않은 $y$의 값을 더한 것입니다. 평균이 $0$인 $f$에서 이 합은 $-f(x) - \mathrm{M} f(x)$이므로 $\mathrm{M}^2 f + \mathrm{M} f - 2f = 0$이고, 둘째부터의 고윳값은 $1$이거나 $-2$입니다. $1$이 $p$개, $-2$가 $q$개이면 $p + q = 9$이고 고윳값의 합이 $0$이라 $3 + p - 2q = 0$이므로 $p = 5$, $q = 4$입니다. 따라서 $\sigma(G) = 2$입니다.

$|S| = 5$이면 (4)는 $\bigl|m_S - \frac{15}{4}\bigr| \le \frac{5}{2}$, 곧 $\frac{5}{4} \le m_S \le \frac{25}{4}$입니다. 변의 개수는 정수이므로 꼭짓점 다섯 개를 어떻게 골라도 그 안에 변이 $2$개 이상 $6$개 이하 있습니다.
:::

:::counterexample[$\sigma$ 대신 $\lambda^\downarrow_2$만 쓴 부등식]
[[bipartite-graph|완전 이분 그래프]] $K_{3,3}$은 $d = 3$이고 $n = 6$입니다. 두 쪽을 $A$, $B$라 하면, $A$ 위의 값의 합과 $B$ 위의 값의 합이 모두 $0$인 함수는 $\mathrm{M}$이 $0$으로 보냅니다. 이런 함수의 부분공간은 $4$차원이고, 나머지 고유벡터는 $e_V$와 $e_A - e_B$이며 고윳값은 $3$과 $-3$입니다. 따라서 $\lambda^\downarrow_2 = 0$이고 $\sigma = 3$입니다. $S = T = A$이면 $c(A, A) = 0$인데 고르게 퍼진 값은 $\frac{3 \cdot 9}{6} = \frac{9}{2}$입니다. 차이가 $0$이 아니므로 (3)의 $\sigma$를 $\lambda^\downarrow_2$로 바꾸면 거짓이 됩니다. $\sigma = 3$이면 오른쪽이 $3 \cdot 3 \cdot \frac{1}{2} = \frac{9}{2}$로 등호입니다.
:::

:::counterexample[$c_x$가 고르지 않은 회로망에서의 평균]
$V = \{1, 2, 3\}$이고 $1$과 $2$, $2$와 $3$ 사이의 전도도가 $1$, 나머지가 $0$이라 합시다. $f = (1, 0, -1)$의 평균은 $0$이고 $\mathrm{M} f = (0, 0, 0)$이지만, $f = (1, -2, 1)$은 평균이 $0$인데 $\mathrm{M} f = (-2, 2, -2)$의 평균은 $-\frac{2}{3}$입니다. (1)의 (ii)에서 평균이 $0$이라는 성질이 지켜지려면 모든 $c_x$가 같다는 가정이 필요합니다.
:::

## 확인 질문

:::check[(3)에서 $T = V$이면 무엇인가?]
$1 - \frac{|T|}{n} = 0$이므로 첫 한계가 $0$이고 $c(S, V) = d|S|$입니다. $S$의 점마다 $c_x = d$이니 바로 더해도 같은 값입니다. 둘째 한계 $\sigma \sqrt{|S| n}$은 $0$이 아닐 수 있으므로 첫 한계보다 느슨합니다.
:::

:::check[$d$-정칙 그래프 $G$의 꼭짓점이 $n$개이고 $\sigma(G) = 1$이면, 꼭짓점이 $\frac{n}{2}$개인 $S$ 안의 변은 몇 개쯤인가?]
$n$이 짝수라 하고 (4)에 $|S| = \frac{n}{2}$를 넣으면 가운데 값은 $\frac{d}{2n} \cdot \frac{n^2}{4} = \frac{dn}{8}$이고, 오차는 $\frac{1}{2} \cdot \frac{n}{2} \cdot \frac{1}{2} = \frac{n}{8}$ 이하입니다. 전체 변의 개수가 $\frac{dn}{2}$이므로 $S$ 안의 변은 전체의 $\frac{1}{4}$쯤이고, $S$를 어떻게 골라도 $\frac{(d - 1)n}{8}$개 이상 $\frac{(d + 1)n}{8}$개 이하입니다.
:::
