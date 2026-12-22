---
title: 거듭 세분하면 열린 별이 덮개의 원소에 든다
title_en: Open Stars Become Small After Subdivision
aliases: [작은 열린 별 보조정리, 열린 별의 지름, small stars after subdivision, Lebesgue number and subdivision]
kind: lemma
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체 K 를 N 번 무게중심 세분했을 때 꼭짓점의 열린 별을 K 의 실현으로 옮긴 집합의 지름은 세분의 메시의 두 배 이하이다. 그래서 K 의 실현의 열린 덮개가 주어지면, 충분히 큰 모든 N 에서 옮긴 열린 별마다 덮개의 한 원소에 포함된다. K 의 실현과 닫힌구간 [0, 1] 의 곱의 열린 덮개에서도, 구간을 k 등분하면 열린 별과 작은 구간의 곱마다 덮개의 한 원소에 포함된다.
requires: [subset, cartesian-product, image-and-preimage, family-of-sets, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, maximum-of-finite-set, archimedean-property, norm-in-inner-product-space, euclidean-metric-on-rn, metric-space, metric-space-examples, topology-examples, metric-subspace-topology, product-topology, max-metric-and-product-topology, homeomorphism, compact-space, closed-interval-is-compact, product-of-compact-spaces, compact-metric-closed-and-bounded, diameter, lebesgue-number-lemma, abstract-simplicial-complex, geometric-realization, realization-is-compact-hausdorff, open-star-of-a-vertex, iterated-barycentric-subdivision, mesh-of-iterated-subdivision]
sources:
  - ref: ivanov-alexander-sperner
    loc: "5. Brouwer's fixed-point theorem, Lebesgue lemma for open coverings 와 The simplicial approximation theorem 의 증명, p. 20; 3. Brouwer's invariance of dimension theorem, Theorem 3 바로 앞의 문장과 그 증명, p. 15"
    checked: original
    note: "출처는 단체 근사 정리의 증명 안에서, 덮개의 르베그 수가 ε 이고 세분의 단체의 지름의 최댓값이 ε/2 보다 작으면 열린 별의 지름이 ε 보다 작고 따라서 덮개의 한 원소에 포함된다고 말한다. (1)과 (2)가 이것을 따로 진술한 것이다. 출처의 르베그 보조정리의 증명은 자연수 m 마다 지름이 1/m 이하인 집합과 그 점을 고르고 수렴하는 부분수열로 옮겨 간다. 이 항목은 르베그 수 보조정리를 인용하고 점의 열을 고르지 않는다. p. 15 는 닫힌 무게중심 별(barycentric star)의 지름이 단체의 지름의 최댓값의 두 배보다 작다고 적는다."
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "4절 Review of Simplicial Approximation, 르베그 수의 정의, pp.6–7; Theorem 4.5 와 그 증명, p.7; 8절 The Proof of Lemma 7.6, p.15"
    checked: original
    note: "Theorem 4.5 의 증명은 X′ 의 꼭짓점 v 의 별 St(v) 의 지름이 2 Mesh(X′) 이하라는 한 문장이다. (1)이 이것이다. 정리의 가정 Mesh(X′) < λ/2 도 (2)의 증명의 조건과 같다. 출처의 르베그 수는 지름이 ε 이하인 집합이 덮개의 한 원소에 든다는 수이고, 이 항목이 쓰는 르베그 수는 반지름이 δ 인 열린 공으로 정한 것이다. 8절은 |X| × |Z| 에 두 거리의 최댓값인 거리를 주고 그 열린 덮개의 르베그 수를 잡아 두 쪽을 모두 세분한다. (3)은 |Z| 자리에 [0, 1] 을 두고 세분 대신 k 등분을 쓴 것이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 Topological Invariance 소절, Theorem 4.1.21 과 그 앞의 문장, p.65"
    checked: original
    note: "출처는 단체 근사를 찾는 생각을, 꼭짓점의 별마다 L 의 꼭짓점 w 의 h⁻¹(St(w)) 가운데 하나에 들 때까지 K 를 세분하는 것이라고 적는다. (2)를 덮개 {h⁻¹(St(w))} 에 쓴 것이 이것이다. 증명은 적지 않는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체와 꼭짓점 집합 $V(K)$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 실현 $X_K$와 $\mathbb{R}^{n_K}$는 [[geometric-realization|기하적 실현]]의 것이다. $\operatorname{Sd}^N K$와 위상동형사상 $\beta_K^N : X_{\operatorname{Sd}^N K} \to X_K$는 [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 것, $N$번 세분의 메시는 [[mesh-of-iterated-subdivision|거듭한 세분의 메시]]의 것, 열린 별 $\operatorname{st}_{\operatorname{Sd}^N K}(w)$는 [[open-star-of-a-vertex|꼭짓점의 열린 별]]의 것이다. 열린 덮개는 [[compact-space]]의 것이고, 유계와 지름 $\operatorname{diam}$은 [[diameter]]의 것이며, $X_K$에서는 $\mathbb{R}^{n_K}$의 [[euclidean-metric-on-rn|유클리드 거리]]로 잰다. 닫힌구간 $[a, b]$는 [[interval]]의 것이다. $[0, 1]$에는 보통 위상의 부분공간 위상을 주고, $X_K \times [0, 1]$에는 [[product-topology|곱위상]]을 준다.

$K$는 단체 복합체이고 $N$은 $0$ 이상인 정수이다. $w \in V(\operatorname{Sd}^N K)$마다 $X_K$의 부분집합
$$
\beta_K^N\bigl(\operatorname{st}_{\operatorname{Sd}^N K}(w)\bigr)
$$
를 생각한다. $K = \emptyset$이면 이런 $w$가 없으므로 아래 (2)와 (3)의 결론은 모든 $N$에서 성립한다.

1. (옮긴 열린 별)
   - (i) $w \in V(\operatorname{Sd}^N K)$이면 $\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))$는 $X_K$의 공집합이 아닌 열린집합이고 유계이며, 그 지름은 $K$의 $N$번 세분의 메시의 $2$배 이하이다.
   - (ii) 모든 $w \in V(\operatorname{Sd}^N K)$에 대한 이 집합들은 $X_K$의 열린 덮개를 이룬다.
2. ($X_K$의 덮개) $\mathcal{U}$가 $X_K$의 열린 덮개이면 정수 $N_0 \ge 0$이 있어, $N \ge N_0$인 모든 정수 $N$과 모든 $w \in V(\operatorname{Sd}^N K)$에 대하여
   $$
   \beta_K^N\bigl(\operatorname{st}_{\operatorname{Sd}^N K}(w)\bigr) \subseteq U
   $$
   인 $U \in \mathcal{U}$가 있다.
3. ($X_K \times [0, 1]$의 덮개) $\mathcal{W}$가 $X_K \times [0, 1]$의 열린 덮개이면 정수 $N_0 \ge 0$과 자연수 $k$가 있어, $N \ge N_0$인 모든 정수 $N$과 모든 $w \in V(\operatorname{Sd}^N K)$, $1 \le j \le k$인 모든 정수 $j$에 대하여
   $$
   \begin{aligned}
   &\beta_K^N\bigl(\operatorname{st}_{\operatorname{Sd}^N K}(w)\bigr) \\
   &\quad \times \Bigl[\frac{j - 1}{k}, \frac{j}{k}\Bigr] \subseteq W
   \end{aligned}
   $$
   인 $W \in \mathcal{W}$가 있다. $k$는 $N$에 따라 달라지지 않는다.
:::

:::english
Let $K$ be a simplicial complex and $N \ge 0$ an integer. For each $w \in V(\operatorname{Sd}^N K)$ consider the subset $\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))$ of $X_K$. If $K = \emptyset$ there is no such $w$, so the conclusions of (2) and (3) hold for all $N$. The interval $[0, 1]$ carries the subspace topology and $X_K \times [0, 1]$ the product topology.

1. (Transported open stars) (i) If $w \in V(\operatorname{Sd}^N K)$, then $\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))$ is a nonempty bounded open subset of $X_K$, and its diameter is at most twice the mesh of the $N$-fold subdivision of $K$. (ii) These sets, for all $w \in V(\operatorname{Sd}^N K)$, form an open cover of $X_K$.
2. (Covers of $X_K$) If $\mathcal{U}$ is an open cover of $X_K$, then there is an integer $N_0 \ge 0$ such that for all integers $N \ge N_0$ and all $w \in V(\operatorname{Sd}^N K)$ there is $U \in \mathcal{U}$ with $\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w)) \subseteq U$.
3. (Covers of $X_K \times [0, 1]$) If $\mathcal{W}$ is an open cover of $X_K \times [0, 1]$, then there are an integer $N_0 \ge 0$ and a positive integer $k$ such that for all integers $N \ge N_0$, all $w \in V(\operatorname{Sd}^N K)$ and all integers $j$ with $1 \le j \le k$ there is $W \in \mathcal{W}$ with $\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w)) \times [\frac{j-1}{k}, \frac{j}{k}] \subseteq W$. The number $k$ does not depend on $N$.
:::

## 직관

열린 별은 한 꼭짓점에 붙은 조각들을 모은 것입니다. 조각마다 크기가 메시 이하이므로, 열린 별의 어떤 점에서든 가운데 꼭짓점까지는 메시 이하의 거리입니다. 두 점은 가운데 꼭짓점을 거쳐 이을 수 있으니 열린 별의 지름은 메시의 두 배를 넘지 않습니다.

콤팩트한 거리공간의 열린 덮개에는 르베그 수가 있습니다. 지름이 그 수보다 작은 집합은 덮개의 한 원소에 통째로 들어간다는 수입니다. 세분을 거듭해서 열린 별의 지름을 이 수보다 작게 만들면 (2)가 됩니다.

(3)은 $X_K$에 시간 축 $[0, 1]$을 붙인 원통에서 같은 일을 합니다. 원통을 세분하는 대신 바닥은 열린 별로, 시간은 같은 길이의 구간으로 나누어, 작은 칸마다 덮개의 한 원소에 들어가게 합니다.

## 증명

:::idea
(1)은 열린 별의 점과 가운데 꼭짓점이 한 단체의 기하적 단체에 함께 있다는 것과 삼각부등식이다. (2)는 덮개의 르베그 수 $\delta$를 잡고 메시를 $\delta/2$보다 작게 하는 것이다. (3)은 $X_K \times [0, 1]$에 최대 거리를 주고 같은 일을 하는 것이다. 이때 칸의 지름은 메시의 두 배와 $1/k$ 가운데 큰 것 이하이다.
:::

:::hint
$x \in \operatorname{st}_{\operatorname{Sd}^N K}(w)$이면 $x$와 $e_{\operatorname{Sd}^N K, w}$는 어느 단체의 기하적 단체에 함께 있습니까?
:::

:::hint
(3)에서 곱집합 위의 어떤 거리가 곱위상을 줍니까? 그 거리로 잰 $S \times I$의 지름은 $S$와 $I$의 지름으로 어떻게 어림됩니까?
:::

:::proof
$K$의 $N$번 세분의 메시를 $h_N$으로 쓰고, $w \in V(\operatorname{Sd}^N K)$에 대하여 $S_{N,w} = \beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))$로 쓴다. 이 이름들은 이 증명 안에서만 쓴다.

**(1)의 증명.** (i) 그런 $w$가 있으므로 $K \ne \emptyset$이다. $J = \operatorname{Sd}^N K$라 하자. [[open-star-of-a-vertex|꼭짓점의 열린 별]]의 (1)의 (i)과 (ii)에 의해 $\operatorname{st}_J(w)$는 $X_J$의 열린집합이고 $e_{J,w}$를 원소로 갖는다. $\beta_K^N$은 위상동형사상이므로([[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 (2)의 (iii)) [[homeomorphism|위상동형사상]]의 (2)의 (i)에 의해 $S_{N,w}$는 $X_K$의 열린집합이고 공집합이 아니다.

$x \in \operatorname{st}_J(w)$이고 $s = \operatorname{car}_J(x)$라 하자. 꼭짓점의 열린 별의 (4)의 (ii)에 의해 $s \in J$이고 $x$와 $e_{J,w}$는 둘 다 $\operatorname{conv}_J s$의 점이다. [[mesh-of-iterated-subdivision|거듭한 세분의 메시]]의 (2)에 의해
$$
\lVert \beta_K^N(x) - \beta_K^N(e_{J,w}) \rVert \le h_N
$$
이다. $x, x' \in \operatorname{st}_J(w)$이면 삼각부등식에 의해 $\lVert \beta_K^N(x) - \beta_K^N(x') \rVert \le 2h_N$이다. 그러므로 [[diameter|지름]]의 (1)에 의해 $S_{N,w}$는 유계이고, 같은 항목의 (2)의 (iii)에 의해 지름은 $2h_N$ 이하이다.

(ii) $K = \emptyset$이면 빈 집합족이 $X_\emptyset = \emptyset$을 덮는다. $K \ne \emptyset$이면 꼭짓점의 열린 별의 (2)에 의해 $\operatorname{st}_J(w)$ 전체의 합집합은 $X_J$이고, $\beta_K^N$은 $X_K$ 위로의 전사이므로 $S_{N,w}$ 전체의 합집합은 $X_K$이다. 열린집합이라는 것은 (i)이다.

**(2)의 증명.** $K = \emptyset$이면 $N_0 = 0$으로 충분하다. $K \ne \emptyset$이라 하자. $X_K$는 유클리드 거리의 부분공간 거리를 준 거리공간이고, 그 거리위상은 실현의 위상이다([[geometric-realization|기하적 실현]]의 정의). [[realization-is-compact-hausdorff|실현은 콤팩트 하우스도르프 공간이라는 정리]]의 (1)의 (iii)에 의해 $X_K$는 콤팩트이므로, [[lebesgue-number-lemma|르베그 수 보조정리]]의 (1)에 의해 $\mathcal{U}$의 르베그 수 $\delta > 0$이 있다. 거듭한 세분의 메시의 (6)을 $\varepsilon = \delta/2$에 쓰면, $N \ge N_0$인 모든 $N$에서 $h_N < \delta/2$인 정수 $N_0 \ge 0$이 있다. $N \ge N_0$이고 $w \in V(\operatorname{Sd}^N K)$이면 (1)에 의해 $S_{N,w}$는 공집합이 아니고 유계이며 $\operatorname{diam} S_{N,w} \le 2h_N < \delta$이다. 르베그 수 보조정리의 (3)에 의해 $S_{N,w} \subseteq U$인 $U \in \mathcal{U}$가 있다.

**(3)의 증명.** $K = \emptyset$이면 $N_0 = 0$, $k = 1$로 충분하다. $K \ne \emptyset$이라 하자. $X_K$에는 위의 거리를, $[0, 1]$에는 보통 거리의 부분공간 거리를 주고, $X_K \times [0, 1]$에 [[metric-space-examples|거리공간의 예]]의 (4)의 최대 거리 $d_{\max}$를 준다. $[0, 1]$의 부분공간 거리의 거리위상은 부분공간 위상이고([[metric-subspace-topology|거리 부분공간의 위상]]의 (2)), [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)에 의해 $d_{\max}$의 거리위상은 $X_K \times [0, 1]$의 곱위상이다. [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)에 의해 $[0, 1]$은 콤팩트이고, [[product-of-compact-spaces|튜브 보조정리와 두 콤팩트 공간의 곱]]의 (2)에 의해 $X_K \times [0, 1]$은 콤팩트이다. 그래서 르베그 수 보조정리의 (1)에 의해 $d_{\max}$에 관한 $\mathcal{W}$의 르베그 수 $\delta > 0$이 있다.

(2)의 증명에서처럼 $N \ge N_0$인 모든 $N$에서 $2h_N < \delta$인 정수 $N_0 \ge 0$이 있고, [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $1/k < \delta$인 자연수 $k$가 있다. $k$는 $\delta$에만 딸려 있고 $N$과 무관하다. $N \ge N_0$, $w \in V(\operatorname{Sd}^N K)$, $1 \le j \le k$라 하고 $I_j = \bigl[\tfrac{j-1}{k}, \tfrac{j}{k}\bigr]$로 두자. $I_j \subseteq [0, 1]$이고 $S_{N,w} \times I_j$는 공집합이 아니다. $S_{N,w} \times I_j$의 두 점 $(x, t)$, $(x', t')$에서 $\lVert x - x' \rVert \le 2h_N$이고 $|t - t'| \le 1/k$이므로
$$
\begin{aligned}
&d_{\max}\bigl((x, t), (x', t')\bigr) \\
&\quad \le \max\{2h_N,\ 1/k\} < \delta
\end{aligned}
$$
이다. 가운데 수는 점에 무관하므로 지름의 (1)과 (2)의 (iii)에 의해 $S_{N,w} \times I_j$는 유계이고 그 지름은 $\delta$보다 작다. 르베그 수 보조정리의 (3)에 의해 $S_{N,w} \times I_j \subseteq W$인 $W \in \mathcal{W}$가 있다.
:::

## 예시와 반례

:::example[변 하나와 열린집합 둘로 된 덮개]
$K = \{\{0\}, \{1\}, \{0, 1\}\}$이면 $X_K$의 점은 $(1 - t, t)$($0 \le t \le 1$)입니다. $t < 2/3$인 점 전체 $U_1$과 $t > 1/3$인 점 전체 $U_2$로 된 열린 덮개를 봅시다. $N$번 세분하면 꼭짓점은 $t = i/2^N$($0 \le i \le 2^N$)인 점으로 가고, 그 열린 별은 $|t - i/2^N| < 1/2^N$인 점 전체로 갑니다. 이것이 $U_1$에도 $U_2$에도 포함되지 않으려면 $t \ge 2/3$인 점과 $t \le 1/3$인 점을 모두 가져야 하므로 $t$의 길이 $2/2^N$이 $1/3$보다 커야 합니다. $N \ge 3$이면 $2/2^N \le 1/4$이므로 모든 열린 별이 $U_1$이나 $U_2$에 포함됩니다. $N = 2$이면 $t = 1/2$인 꼭짓점의 열린 별이 $1/4 < t < 3/4$로 가서 어느 쪽에도 포함되지 않습니다. $N = 0$과 $N = 1$에서도 $0 < t < 1$ 전체를 품는 열린 별이 있습니다. 그래서 이 덮개에서 가장 작은 $N_0$은 $3$입니다.
:::

:::counterexample[열린 별의 지름을 메시 하나로 어림하기]
(1)의 $2$를 $1$로 바꿀 수는 없습니다. 위의 변을 한 번 세분하면 가운데 꼭짓점의 열린 별은 $0 < t < 1$인 점 전체로 갑니다. 이 집합에는 두 끝점에 얼마든지 가까운 점들이 있으므로 지름은 $\sqrt{2}$이고, 한 번 세분의 메시는 $\sqrt{2}/2$입니다. 열린 별은 꼭짓점의 양쪽으로 조각을 하나씩 품으므로 조각보다 두 배 깁니다.
:::

:::counterexample[덮개를 보기 전에 세분할 횟수를 정하기]
$N_0$은 $K$만으로 정해지지 않습니다. 위의 변에서 $0 < \eta < 1/2$인 $\eta$에 대하여 $t < 1/2 + \eta$인 점 전체와 $t > 1/2 - \eta$인 점 전체로 된 열린 덮개를 봅시다. $N \ge 1$이면 $t = 1/2$인 꼭짓점의 열린 별은 $|t - 1/2| < 1/2^N$인 점 전체로 갑니다. $1/2^N > \eta$이면 이 집합은 덮개의 어느 원소에도 포함되지 않습니다. $\eta$를 작게 잡으면 필요한 세분의 횟수가 얼마든지 커집니다.
:::

## 확인 질문

:::check[차원이 0인 복합체]
$K = \{\{0\}, \{2\}\}$일 때 (2)와 (3)의 $N_0$으로 $0$을 쓸 수 있습니까? (3)의 $k$도 늘 $1$로 둘 수 있습니까?

---

$N_0 = 0$으로 충분합니다. 모든 $N$에서 메시가 $0$이라 열린 별은 점 하나로 가고, 그 점은 덮개의 어떤 원소에 들어 있습니다. (3)에서도 증명의 $2h_N$이 $0$이므로 $N_0 = 0$으로 됩니다. $k$는 덮개에 따라 커야 할 수 있습니다. 예를 들어 $X_K \times \{t \in [0, 1] : t < 2/3\}$과 $X_K \times \{t \in [0, 1] : t > 1/3\}$으로 된 열린 덮개에서는 점 하나와 $[0, 1]$의 곱이 어느 원소에도 포함되지 않으므로 $k = 1$로는 안 됩니다.
:::

:::check[콤팩트성이 쓰이는 곳]
(2)의 증명에서 $X_K$가 콤팩트라는 것은 어디에 쓰입니까?

---

덮개 $\mathcal{U}$의 르베그 수 $\delta$가 있다는 데에 쓰입니다. $\delta$는 $X_K$의 모든 점에서 한꺼번에 통하는 수라서, 메시를 $\delta/2$보다 작게 하는 것만으로 모든 꼭짓점의 열린 별을 한 번에 다룰 수 있습니다. 메시가 작아진다는 것과 (1)에는 콤팩트성을 쓰지 않았습니다.
:::

:::check[더 많이 세분해도 되는가?]
(2)의 증명은 어떤 $N_0$에서 $h_{N_0} < \delta/2$임을 압니다. 그보다 더 많이 세분한 $N \ge N_0$에서도 결론이 성립하는 까닭은 무엇입니까?

---

메시는 세분할수록 커지지 않습니다([[mesh-of-iterated-subdivision|거듭한 세분의 메시]]의 (4)). 그래서 한 번 $\delta/2$보다 작아지면 $N \ge N_0$인 모든 $N$에서 $h_N < \delta/2$이고, 같은 $\delta$로 증명의 나머지가 그대로 됩니다. 덮개와 르베그 수는 세분과 무관하게 $X_K$에서 정해진 것이라 다시 잡지 않아도 됩니다.
:::
