---
title: 고윳값과 무작위 걷기의 빠르기
title_en: Eigenvalues and the Speed of Convergence of Random Walks
aliases: [고윳값과 걷기의 수렴 속도, 정칙 회로망 위의 걷기의 수렴, 두 쪽으로 갈라지는 회로망, convergence rate of random walks, spectral gap and mixing, uniform distribution of a walk]
kind: theorem
field: combinatorics
msc: ["05C81", "05C50", "60J10"]
level: undergrad
summary: 정칙 회로망 위를 무작위로 걸을 때 k걸음 뒤에 한 점에 있을 확률과 1/n 의 차이를 고윳값의 k제곱으로 어림하고, 이 어림이 0 으로 가는 회로망은 연결이고 두 쪽으로 갈라지지 않는 것임을 증명한다.
requires: [set-operations, function, number-of-elements-is-unique, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, limit-of-sequence, geometric-sequence-limit, sum-over-a-finite-set, norm-in-inner-product-space, cauchy-schwarz-inequality, self-adjoint-map, power-of-linear-map, eigenvalue-and-eigenvector, graph, components-of-a-graph, bipartite-graph, weighted-network, path-space-of-a-network, symmetric-weight-operators, adjacency-matrix-and-walks, ordered-eigenvalues, expander-mixing-lemma, consequences-of-mixing-lemma]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "12절 Spectral bounds 의 Edge-counting 의 Corollary 12.22, p.91; 8절 Eigenvalues of graphs 의 First properties 의 Theorem 8.1, Corollary 8.2, Theorem 8.3 과 그 뒤의 문단, p.48; First examples 의 Example 8.7, p.50"
    checked: original
    note: "Corollary 12.22 는 이분 그래프가 아닌 d-정칙 그래프에서 S 의 점과 T 의 점을 잇는 길이 ℓ 인 걸음의 개수(출처의 p_ℓ(S, T))와 d^ℓ|S||T|/n 의 차이를 (α^ℓ/n)√(|S||T||S^c||T^c|) 로 어림한다. S = {x}, T = {y} 로 두고 d^ℓ 으로 나누면 이 항목의 (2)이다. 출처는 확률로 적지 않는다. (4)의 (i)과 (ii)에 해당하는 그래프의 사실이 8절에 있다. 라플라스 고윳값 0 의 중복된 개수가 연결 성분의 개수이고, 그래프가 이분 그래프인 것은 고윳값의 목록이 0 에 대하여 대칭일 때이다. 이 항목의 (ii)는 가장 작은 고윳값 하나만 보고 고리가 있는 회로망도 다룬다. 예시 '완전그래프 위의 걷기'가 쓰는 고윳값 n − 1 과 −1 은 Example 8.7 에 있다."
  - ref: afp-expander-graphs
    loc: "g_step_remains_orth, Expander_Graphs_Walks.thy:207; spec_bound, Expander_Graphs_Walks.thy:221–229; uniform_property, Expander_Graphs_Walks.thy:503–505"
    checked: original
    note: "spec_bound 는 차수로 나눈 사상이 합이 0 인 벡터의 노름을 많아야 Λ_a 배로 한다는 부등식이고, 이 항목의 증명이 k번 되풀이해 쓰는 것이다. uniform_property 는 시작점을 고르게 고르면 모든 시각에 고르게 놓인다는 것으로, 확인 질문 '시작점을 고르게 고르면 $k$걸음 뒤에 $y$에 있을 확률은 얼마인가?'의 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 연결 회로망, $\operatorname{nb}(x)$는 [[weighted-network|회로망과 전도도]]의 것이고, 전이확률 $p(x, y)$, 경로 공간의 확률 $\mathrm{P}^x_k$, $k$걸음 뒤에 $y$에 있을 확률 $p_k(x, y)$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이다. $c(S, T)$와 $\mathrm{M}_c$, $e_y$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_k$는 [[ordered-eigenvalues|크기순 고윳값]], $d$-정칙 회로망과 $\sigma(V, c)$는 [[expander-mixing-lemma|섞임 보조정리]]의 것이다. $0^0 = 1$이다.

**두 쪽으로 갈라지는 회로망.** $V$가 유한집합인 회로망 $(V, c)$에 대하여 $S \cup T = V$, $S \cap T = \emptyset$이고 $c(S, S) = c(T, T) = 0$인 $S, T \subseteq V$가 있으면 $(V, c)$가 **두 쪽으로 갈라진다**고 하자. 곧 전도도가 양수인 두 점은 늘 서로 다른 쪽에 있고, 특히 고리가 없다. $c_x > 0$이므로 $S$와 $T$는 공집합이 아니다. 모든 꼭짓점의 차수가 $1$ 이상인 그래프 $G$의 회로망 $(V, c^G)$가 두 쪽으로 갈라지는 것은 정확히 $G$가 [[bipartite-graph|이분 그래프]]일 때이다.

$(V, c)$가 $d$-정칙 회로망이고 $n = |V| \ge 2$, $\sigma = \sigma(V, c)$, $\mathrm{M} = \mathrm{M}_c$라 하자. $x, y \in V$이고 $k$는 $0$ 이상인 정수이다. 다음이 성립한다.

1. (사상으로 적기) $p_k(x, y) = d^{-k} (\mathrm{M}^k e_y)(x)$이고 $p_k(x, y) = p_k(y, x)$이다. 또 $\sum_{y \in V} p_k(x, y) = 1$이다.
2. (한 점에서의 어림)
   $$
   \begin{aligned}
   &\Bigl| p_k(x, y) - \frac{1}{n} \Bigr| \\
   &\quad \le \Bigl(1 - \frac{1}{n}\Bigr) \Bigl(\frac{\sigma}{d}\Bigr)^k
   \end{aligned}
   $$
   이다.
3. (모든 점을 한꺼번에)
   $$
   \begin{aligned}
   &\sum_{y \in V} \Bigl| p_k(x, y) - \frac{1}{n} \Bigr| \\
   &\quad \le \sqrt{n - 1}\, \Bigl(\frac{\sigma}{d}\Bigr)^k
   \end{aligned}
   $$
   이다. 따라서 모든 $S \subseteq V$에서, $k$걸음 뒤에 $S$에 있을 확률 $\sum_{y \in S} p_k(x, y)$와 $\frac{|S|}{n}$의 차이의 절댓값은 $\frac{\sqrt{n - 1}}{2} \bigl(\frac{\sigma}{d}\bigr)^k$ 이하이다.
4. ($\sigma < d$인 회로망)
   - (i) $\lambda^\downarrow_2(\mathrm{M}) = d$인 것은 정확히 $(V, c)$가 연결 회로망이 아닐 때이다.
   - (ii) $(V, c)$가 두 쪽으로 갈라지면 $\lambda^\downarrow_n(\mathrm{M}) = -d$이다. $(V, c)$가 연결 회로망이고 $\lambda^\downarrow_n(\mathrm{M}) = -d$이면 $(V, c)$는 두 쪽으로 갈라진다.
   - (iii) $\sigma < d$인 것은 정확히 $(V, c)$가 연결 회로망이고 두 쪽으로 갈라지지 않을 때이다. 이때 모든 $x, y \in V$에서 수열 $(p_k(x, y))_{k \ge 1}$은 $\frac{1}{n}$로 수렴한다.
5. (머물 수도 있는 걷기) $c'(x, x) = c(x, x) + d$이고 $x \ne y$이면 $c'(x, y) = c(x, y)$라 하자. $(V, c')$은 $2d$-정칙 회로망이고 $\sigma(V, c') = d + \lambda^\downarrow_2(\mathrm{M})$이다. $(V, c)$가 연결 회로망이면 $\sigma(V, c') < 2d$이다.
:::

:::english
Networks, connected networks and $\operatorname{nb}(x)$ are as in the entry on networks and conductances; the transition probability $p(x, y)$, the probability $\mathrm{P}^x_k$ on the path space, and the probability $p_k(x, y)$ of being at $y$ after $k$ steps are as in the entry on walks on a network and path spaces. $c(S, T)$, $\mathrm{M}_c$, $e_y$ and $\lambda^\downarrow_k$ are as in the entries on those notions, and $d$-regular networks and $\sigma(V, c)$ are as in the entry on the expander mixing lemma. We put $0^0 = 1$.

**Networks that split into two sides.** Let $(V, c)$ be a network with $V$ finite. If there are $S, T \subseteq V$ with $S \cup T = V$, $S \cap T = \emptyset$ and $c(S, S) = c(T, T) = 0$, we say that $(V, c)$ **splits into two sides**. That is, two points with positive conductance always lie on different sides, and in particular there are no loops. Since $c_x > 0$, neither $S$ nor $T$ is empty. For a graph $G$ all of whose vertices have degree at least $1$, the network $(V, c^G)$ splits into two sides if and only if $G$ is a bipartite graph.

Let $(V, c)$ be a $d$-regular network, $n = |V| \ge 2$, $\sigma = \sigma(V, c)$ and $\mathrm{M} = \mathrm{M}_c$. Let $x, y \in V$ and let $k \ge 0$ be an integer. The following hold.

1. (In terms of the operator) $p_k(x, y) = d^{-k} (\mathrm{M}^k e_y)(x)$ and $p_k(x, y) = p_k(y, x)$. Moreover $\sum_{y \in V} p_k(x, y) = 1$.
2. (The estimate at one point)
   $$
   \begin{aligned}
   &\Bigl| p_k(x, y) - \frac{1}{n} \Bigr| \\
   &\quad \le \Bigl(1 - \frac{1}{n}\Bigr) \Bigl(\frac{\sigma}{d}\Bigr)^k.
   \end{aligned}
   $$
3. (All points at once)
   $$
   \begin{aligned}
   &\sum_{y \in V} \Bigl| p_k(x, y) - \frac{1}{n} \Bigr| \\
   &\quad \le \sqrt{n - 1}\, \Bigl(\frac{\sigma}{d}\Bigr)^k.
   \end{aligned}
   $$
   Hence for every $S \subseteq V$ the probability $\sum_{y \in S} p_k(x, y)$ of being in $S$ after $k$ steps differs from $\frac{|S|}{n}$ in absolute value by at most $\frac{\sqrt{n - 1}}{2} \bigl(\frac{\sigma}{d}\bigr)^k$.
4. (Networks with $\sigma < d$)
   - (i) $\lambda^\downarrow_2(\mathrm{M}) = d$ if and only if $(V, c)$ is not a connected network.
   - (ii) If $(V, c)$ splits into two sides, then $\lambda^\downarrow_n(\mathrm{M}) = -d$. If $(V, c)$ is a connected network and $\lambda^\downarrow_n(\mathrm{M}) = -d$, then $(V, c)$ splits into two sides.
   - (iii) $\sigma < d$ if and only if $(V, c)$ is a connected network and does not split into two sides. In this case the sequence $(p_k(x, y))_{k \ge 1}$ converges to $\frac{1}{n}$ for all $x, y \in V$.
5. (Walks that may stay put) Let $c'(x, x) = c(x, x) + d$, and $c'(x, y) = c(x, y)$ if $x \ne y$. Then $(V, c')$ is a $2d$-regular network and $\sigma(V, c') = d + \lambda^\downarrow_2(\mathrm{M})$. If $(V, c)$ is a connected network, then $\sigma(V, c') < 2d$.
:::

## 직관

한 점 $x$에서 출발한 걷기는 처음에는 어디 있는지 분명합니다. 걸음을 거듭하면 있을 만한 곳이 퍼지고, 정칙 회로망에서는 어느 점에 있을 확률도 $\frac{1}{n}$에 가까워지리라고 기대할 수 있습니다. 이 항목은 그 기대가 언제 맞는지와 얼마나 빨리 이루어지는지를 한 수 $\frac{\sigma}{d}$로 답합니다.

$k$걸음 뒤에 $y$에 있을 확률은 $e_y$에 $\mathrm{M}$을 $k$번 작용하고 $d^k$으로 나눈 함수의 $x$에서의 값입니다. $e_y$의 평균 $\frac{1}{n}$은 몇 번을 작용해도 그대로이고, 평균을 뺀 나머지는 한 걸음마다 길이가 많아야 $\frac{\sigma}{d}$배가 됩니다. 남는 것은 $\frac{1}{n}$입니다. [[limit-theorem-for-regular-chains|정칙 연쇄의 극한 정리]]도 거듭제곱의 빠르기로 수렴한다는 것을 말하지만, 거기서 줄어드는 비율은 전이행렬을 거듭제곱해 모든 성분이 양수가 된 뒤의 가장 작은 성분에서 나옵니다. 여기서는 비율이 고윳값에서 나옵니다.

비율이 $1$이 되는 까닭은 둘뿐입니다. 회로망이 이어져 있지 않으면 걷기가 건너편으로 갈 수 없습니다. 두 쪽으로 갈라지면 짝수 번째와 홀수 번째 시각에 있는 쪽이 정해져 있어 끝없이 오갑니다. 뒤의 까닭은 가끔 제자리에 머물게 하면 사라지고, (5)가 그 말입니다.

(4)의 두 판정은 앞에서 본 사실을 정칙 회로망에서 다시 말한 것입니다. 둘째로 작은 라플라스 고윳값이 $d - \lambda^\downarrow_2(\mathrm{M})$이므로, (i)은 [[laplacian-eigenvalues-of-a-graph|라플라스 고윳값과 연결 성분]]의 (1)에서 그 고윳값이 양수인 것은 정확히 연결되어 있을 때라는 말과 같습니다. 가장 큰 고윳값이 $d$이므로, 연결 회로망에서 (ii)는 [[perron-theorem-for-symmetric-weights|대칭 무게의 페론 정리]]의 (5)와 같은 사실입니다.

## 증명

:::idea
$p_k(x, y)$를 $\langle \mathrm{M}^k e_y, e_x \rangle$으로 적고 섞임 보조정리의 (2)를 쓴다. (4)는 $\langle (d\,i - \mathrm{M})f, f \rangle$과 $\langle (d\,i + \mathrm{M})f, f \rangle$이 $0$인 함수가 어떤 것인지를 보는 것이다.
:::

:::hint
(3)에서는 $x$를 고정하고 $y$를 움직이는 함수 $d^{-k} \mathrm{M}^k e_x$에서 $\frac{1}{n} e_V$를 뺀 것의 노름을 보십시오.
:::

:::hint
(4)의 (ii)에서 이웃한 두 점의 값이 부호만 다르면, 경로를 따라 값의 절댓값은 어떻게 됩니까?
:::

:::proof
**(두 쪽으로 갈라지는 그래프).** $V$의 부분집합 $S$, $T$가 $S \cup T = V$, $S \cap T = \emptyset$을 만족할 때, $c^G(S, S) = c^G(T, T) = 0$인 것은 $S$ 안에도 $T$ 안에도 변이 없다는 것이고, 이분 그래프의 (1)에 의해 $(S, T)$가 $G$의 이분할이라는 것과 같다. 또 $S = \emptyset$이면 $T = V$이고 $c(T, T) = \sum_{x \in V} c_x > 0$이므로 $S \ne \emptyset$이고, $T$도 같다.

**(1).** 모든 $c_z$가 $d$이므로 $x$에서 $y$로 가는 $k$걸음 경로 $\omega$의 확률은 지나는 전도도의 곱 $c(\omega)$를 $d^k$으로 나눈 것이다. 이런 $\omega$에서 더하면 [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]]의 (4)에 의해 $p_k(x, y) = d^{-k} (\mathrm{M}^k e_y)(x) = d^{-k} \langle \mathrm{M}^k e_y, e_x \rangle$이다. $\mathrm{M}$이 자기수반이므로 $\langle \mathrm{M}^k e_y, e_x \rangle = \langle e_y, \mathrm{M}^k e_x \rangle$이고, 이것이 둘째 등식이다. 셋째 등식은 회로망 위의 걷기와 경로 공간의 (5)의 (i), (ii)이다.

**(2).** 섞임 보조정리의 (2)를 $f = e_y$, $g = e_x$에 쓰고 $d^k$으로 나눈다. 두 함수의 평균은 $\frac{1}{n}$이고 평균을 뺀 함수의 노름의 제곱은 $1 - \frac{1}{n}$이다.

**(3).** $h = d^{-k} \mathrm{M}^k e_x - \frac{1}{n} e_V$라 하면 (1)에 의해 $h(y) = p_k(x, y) - \frac{1}{n}$이다. $\mathrm{M} e_V = d\, e_V$이므로 $h = d^{-k} \mathrm{M}^k \bigl(e_x - \frac{1}{n} e_V\bigr)$이고, 섞임 보조정리의 (1)의 (ii)를 $k$번 써서
$$
\begin{aligned}
\lVert h \rVert &\le \Bigl(\frac{\sigma}{d}\Bigr)^k \Bigl\lVert e_x - \frac{1}{n} e_V \Bigr\rVert \\
&= \Bigl(\frac{\sigma}{d}\Bigr)^k \sqrt{1 - \frac{1}{n}}
\end{aligned}
$$
을 얻는다. $y$에서의 값이 $|h(y)|$인 함수와 $e_V$에 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]을 쓰면 $\sum_{y \in V} |h(y)| \le \sqrt{n} \lVert h \rVert$이고, $\sqrt{n} \sqrt{1 - \frac{1}{n}} = \sqrt{n - 1}$이다.

$S \subseteq V$라 하자. $\sum_{y \in V} h(y) = 1 - 1 = 0$이므로 $\sum_{y \in S} h(y)$와 $\sum_{y \in V - S} h(y)$는 부호만 다른 수이다. 두 수의 절댓값의 합이 $\sum_{y \in V} |h(y)|$ 이하이므로 $\bigl| \sum_{y \in S} h(y) \bigr| \le \frac{1}{2} \sum_{y \in V} |h(y)|$이다.

**(4).** 평균이 $0$인 $f$에 대하여, 섞임 보조정리의 (1)의 증명에서처럼
$$
\begin{aligned}
&d \lVert f \rVert^2 - \langle \mathrm{M} f, f \rangle \\
&\ = \frac{1}{2} \sum_{x \in V} \sum_{y \in V} c(x, y) \\
&\qquad \cdot \bigl(f(x) - f(y)\bigr)^2, \\
&d \lVert f \rVert^2 + \langle \mathrm{M} f, f \rangle \\
&\ = \frac{1}{2} \sum_{x \in V} \sum_{y \in V} c(x, y) \\
&\qquad \cdot \bigl(f(x) + f(y)\bigr)^2
\end{aligned}
$$
이다. 이 등식은 제곱을 펼치고 $\sum_{y \in V} c(x, y) = d$와 $c$의 대칭을 쓴 것이며 모든 $f$에서 성립한다.

(i) $\lambda^\downarrow_2(\mathrm{M}) = d$라 하자. 크기순 고윳값의 (6)의 (iii)에 의해 $\langle f, e_V \rangle = 0$, $\lVert f \rVert = 1$이고 $\langle \mathrm{M} f, f \rangle = d$인 $f$가 있다. 첫째 등식의 왼쪽이 $0$이므로 $c(x, y) > 0$인 모든 $x$, $y$에서 $f(x) = f(y)$이다. $(V, c)$가 연결 회로망이면 경로를 따라 $f$의 값이 같으므로 $f$는 상수함수이고, 평균이 $0$이라 $f = 0$이다. 이것은 $\lVert f \rVert = 1$과 모순이다.

거꾸로 $(V, c)$가 연결 회로망이 아니면 $x$에서 $y$로 가는 경로가 없는 $x, y \in V$가 있다. $x$에서 경로로 갈 수 있는 점 전체의 집합을 $S$라 하면 $x \in S$이고 $y \notin S$이다. $z \in S$이고 $c(z, w) > 0$이면 $w \in S$이므로 $c(S, V - S) = 0$이다. [[consequences-of-mixing-lemma|섞임 보조정리의 따름]]의 (4)에 의해 $d - \lambda^\downarrow_2(\mathrm{M}) \le 0$이고, 섞임 보조정리의 (1)의 (i)에 의해 $\lambda^\downarrow_2(\mathrm{M}) \le d$이므로 등호이다.

(ii) $S$, $T$로 두 쪽으로 갈라지면 $f = e_S - e_T \ne 0$이다. $x \in S$이면 $c(x, y) > 0$인 $y$는 모두 $T$에 있으므로 $\mathrm{M} f(x) = -d = -d f(x)$이고, $x \in T$이면 $\mathrm{M} f(x) = d = -d f(x)$이다. $-d$가 고윳값이고 모든 고윳값이 $-d$ 이상이므로 $\lambda^\downarrow_n(\mathrm{M}) = -d$이다.

$(V, c)$가 연결 회로망이고 $\mathrm{M} f = -d f$, $f \ne 0$이라 하자. 둘째 등식의 왼쪽이 $0$이므로 $c(x, y) > 0$인 모든 $x$, $y$에서 $f(y) = -f(x)$이다. 경로를 따라 $|f|$의 값이 같으므로 $|f|$는 $0$이 아닌 상수이다. $S = \{x : f(x) > 0\}$, $T = \{x : f(x) < 0\}$이라 하면 $S \cup T = V$이고 $S \cap T = \emptyset$이다. $x$, $y$가 같은 쪽에 있으면 $f(y) \ne -f(x)$이므로 $c(x, y) = 0$이고, $c(S, S) = c(T, T) = 0$이다.

(iii) $\lambda^\downarrow_2(\mathrm{M}) \le d$이고 $-\lambda^\downarrow_n(\mathrm{M}) \le d$이므로, $\sigma < d$인 것은 정확히 두 부등식이 모두 엄격할 때이다. $\sigma < d$이면 (i)과 (ii)에 의해 연결 회로망이고 두 쪽으로 갈라지지 않는다. 거꾸로 연결 회로망이고 두 쪽으로 갈라지지 않으면 (i)과 (ii)의 뒷말에 의해 두 부등식이 모두 엄격하다. $0 \le \frac{\sigma}{d} < 1$이면 [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 (2)의 오른쪽이 $0$으로 수렴한다.

**(5).** $c'$은 대칭이고 값이 $0$ 이상이며 $c'_x = c_x + d = 2d$이므로 $(V, c')$은 $2d$-정칙 회로망이다. $\mathrm{M}_{c'} = \mathrm{M} + d\, i$이고, 크기순 고윳값의 (4)의 (i)에 의해 $\lambda^\downarrow_k(\mathrm{M}_{c'}) = \lambda^\downarrow_k(\mathrm{M}) + d \ge 0$이다. 따라서 $\lambda^\downarrow_2(\mathrm{M}_{c'}) \ge 0 \ge -\lambda^\downarrow_n(\mathrm{M}_{c'})$이고 $\sigma(V, c') = \lambda^\downarrow_2(\mathrm{M}) + d$이다. 연결 회로망이면 (4)의 (i)에 의해 이것은 $2d$보다 작다.
:::

## 예시와 반례

:::example[완전그래프 위의 걷기]
$n \ge 2$인 $V$ 위의 완전그래프에서는 $d = n - 1$이고, 평균이 $0$인 $f$마다 $\mathrm{M} f = -f$이므로 $\sigma = 1$입니다. $e_x = \frac{1}{n} e_V + \bigl(e_x - \frac{1}{n} e_V\bigr)$에 $\mathrm{M}$을 $k$번 작용하면
$$
\begin{aligned}
&p_k(x, x) = \frac{1}{n} \\
&\quad + \Bigl(1 - \frac{1}{n}\Bigr) \Bigl(\frac{-1}{n - 1}\Bigr)^k
\end{aligned}
$$
입니다. (2)는 여기서 모든 $k$에서 등호입니다. $n = 4$이면 $p_1(x, x) = 0$, $p_2(x, x) = \frac{1}{3}$, $p_3(x, x) = \frac{2}{9}$로 $\frac{1}{4}$의 양쪽을 오가며 가까워집니다.
:::

:::example[두 점 사이를 오가는 걷기]
$V = \{1, 2\}$이고 $c(1, 2) = c(2, 1) = 1$, 고리가 없으면 $d = 1$이고 고윳값은 $1$과 $-1$이라 $\sigma = 1 = d$입니다. $p_k(1, 1)$은 $k$가 짝수이면 $1$, 홀수이면 $0$이므로 수렴하지 않습니다. (5)처럼 고리를 $1$씩 더하면 $\sigma(V, c') = 1 + (-1) = 0$이고, $k \ge 1$이면 바로 $p_k(1, 1) = \frac{1}{2}$입니다.
:::

:::counterexample[연결이 아닌 회로망의 가장 작은 고윳값]
꼭짓점 넷의 완전그래프와 $K_{3,3}$을 꼭짓점이 겹치지 않게 함께 놓은 그래프는 $3$-정칙이고 꼭짓점이 $10$개입니다. $K_{3,3}$의 두 쪽에 $1$과 $-1$을, 완전그래프의 꼭짓점에 $0$을 준 함수에서 $\mathrm{M} f = -3f$이므로 $\lambda^\downarrow_{10} = -3$입니다. 그러나 삼각형이 있으므로 두 쪽으로 갈라지지 않습니다. (4)의 (ii)의 뒷말에서 연결 회로망이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[$c_x$가 고르지 않은 회로망에서의 극한]
유한한 회로망에서 모든 $x$, $y$에 대하여 $p_k(x, y)$가 $\frac{1}{n}$로 수렴한다고 합시다. 회로망 위의 걷기와 경로 공간의 (6)의 (ii)에 의해 $c_x\, p_k(x, y) = c_y\, p_k(y, x)$이므로 극한을 견주면 $c_x = c_y$입니다. 그러니 $c_x$가 고르지 않으면 연결되어 있고 두 쪽으로 갈라지지 않아도 이 결론은 나오지 않습니다. 꼭짓점 $1, 2, 3$이 삼각형을 이루고 $4$가 $3$에만 이어진 그래프가 그런 예입니다.
:::

## 확인 질문

:::check[시작점을 고르게 고르면 $k$걸음 뒤에 $y$에 있을 확률은 얼마인가?]
$\frac{1}{n} \sum_{x \in V} p_k(x, y)$입니다. (1)에서 $p_k(x, y) = p_k(y, x)$이고 $\sum_{x \in V} p_k(y, x) = 1$이므로 모든 $k$와 $y$에서 정확히 $\frac{1}{n}$입니다. 이 셈에는 $\sigma < d$라는 가정이 필요하지 않습니다.
:::

:::check[$\sigma = 0$이면 (2)는 무엇을 말하는가?]
$k \ge 1$이면 오른쪽이 $0$이므로 한 걸음만 걸어도 모든 $y$에서 $p_k(x, y) = \frac{1}{n}$입니다. $k = 0$이면 $0^0 = 1$이라 오른쪽이 $1 - \frac{1}{n}$이고, $y = x$일 때 왼쪽도 $1 - \frac{1}{n}$입니다. 모든 두 점 사이의 전도도가 같고 고리의 전도도도 그와 같은 회로망이 그런 예입니다.
:::
