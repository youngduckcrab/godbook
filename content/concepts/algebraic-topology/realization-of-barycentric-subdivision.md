---
title: 무게중심 세분의 실현
title_en: Realization of the Barycentric Subdivision
aliases: [단체의 무게중심, 세분의 실현, 세분의 위상동형사상, barycenter of a simplex, realization of the subdivision]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체 K 의 무게중심 세분 Sd K 의 꼭짓점 c(σ) 의 점을 단체 σ 의 무게중심으로 보내는 선형사상은 실현 사이의 위상동형사상 β_K 를 준다. Sd K 의 점 y 의 상은 y 의 운반 단체의 꼭대기 단체를 운반 단체로 갖고, 부분 복합체의 세분의 실현은 그 부분 복합체의 실현으로 간다. 역사상의 좌표를 최댓값과 최솟값의 식으로 적는다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, image-and-preimage, finite-set, number-of-elements-is-unique, image-of-finite-set, well-ordering-principle, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, maximum-of-finite-set, increasing-listing-of-finite-set, real-function-space, standard-basis, linear-map, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, free-module-on-a-finite-set, continuous-map, subspace-and-continuity, continuity-of-maps-into-rn, homeomorphism, continuous-image-of-compact, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, geometric-simplex, geometric-realization, realization-is-compact-hausdorff, code-of-a-finite-set-of-integers, barycentric-subdivision, subdivision-of-subcomplexes]
sources:
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "3절 Review of Subdivision, Definition 3.1 과 그 뒤의 문단, Example 3.5, p.5"
    checked: original
    note: "출처의 Definition 3.1 은 X = (V, S)의 세분을, 꼭짓점 집합 V′이 |X| 의 부분집합이고 선형사상 |X′| → ℝ^V 가 위상동형사상 |X′| ≅ |X| 로 지나가는 단체 복합체 X′으로 정의한다. Example 3.5 는 무게중심 세분이 이 뜻의 세분이라고 진술하고 증명은 다른 문헌([8, 3.3.9])에 맡긴다. 이 항목의 (2)와 (3)이 같은 사실을 정수 꼭짓점 c(σ)의 세분에 대하여 증명한 것이고, 단사와 전사의 증명, 역사상의 식은 이 출처에 적혀 있지 않다. Definition 3.1 뒤의 문단은 세분의 열린 단체 Op(σ) 가, |σ| 의 상을 품는 가장 작은 단체 τ 의 열린 단체 Op(τ) 안으로 간다고 적고 증명은 [8, 3.3.3] 에 맡긴다. (1)의 (ii)가 무게중심 세분에서 그 τ 가 꼭대기 단체임을 말한다."
  - ref: mishra-subdivision
    loc: "2절 Subdivision of complex, Definition 2.1, Theorem 2.2, p.2; 3절 Barycentric subdivision of complex, Definition 3.1, Example 3.1, Example 3.2, p.9; Definition 3.2, p.10"
    checked: original
    note: "Definition 3.1 은 단체 [v₀ v₁ … v_p]의 무게중심을 꼭짓점의 산술평균, 같은 말로 무게중심 좌표가 모두 1/(p + 1)인 하나뿐인 점으로 정의한다. (1)의 (i)이 이 항목에서 그 두 말이 같다는 것이다. Example 3.1 과 3.2 는 1-단체와 2-단체의 무게중심을 좌표로 적는다. Definition 3.2 는 세분이 'which is a subdivision of K' 라고 적는다. Theorem 2.2 는 K 와 그 세분 L 의 단체들의 합집합이 같아 |L| 과 |K| 가 같은 부분공간이라고 하고, 두 포함을 세분의 정의(Definition 2.1)의 두 조건으로 증명한다. 거기서 위상동형사상은 항등함수이고, 이 항목에서는 두 실현이 다른 공간에 놓이므로 β_K 가 그 자리에 온다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 Topological Invariance 소절, Definition 4.1.25, p.64; 그 뒤 두 문단, pp.64–65"
    checked: original
    note: "출처는 복합체 K′이 K 의 세분이라는 것을, K′의 단체마다 K 의 어떤 단체에 들고 K 의 단체마다 K′의 유한 개 단체의 합집합이라는 것으로 정의한다. (5)가 이 두 조건을 β_K 로 옮긴 단체들에 대하여 말한다. 무게중심 σ̂ 는 무게중심 좌표가 모두 같은 점으로 적는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체와 꼭짓점 집합 $V(K)$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. $m_K$, $n_K$, 꼭짓점의 자리, $e_{K,v}$, $\operatorname{conv}_K \sigma$, 실현 $X_K$, 운반 집합 $\operatorname{car}_K$, 부분 복합체의 실현 $X_K(L)$은 [[geometric-realization|기하적 실현]]의 것이고, 실현에는 그 항목의 위상을 준다. 볼록 껍질 $\operatorname{conv}$는 [[geometric-simplex|기하적 단체]]의 것이다. 번호 $c(\sigma)$는 [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]의 것, $\operatorname{Sd} K$와 꼭대기 단체 $\operatorname{top}(s)$는 [[barycentric-subdivision|무게중심 세분]]의 것, $\Delta_\sigma$는 [[subdivision-of-subcomplexes|부분 복합체의 세분과 뿔 조건]]의 것이다. 실수의 합 $\sum$은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, $\mathbb{R}^n$의 원소의 합 $\sum$은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이다.

**자리 좌표.** $K$가 공집합이 아닌 단체 복합체이고 $x \in \mathbb{R}^{n_K}$이며 $v \in V(K)$일 때, $x$의 $v$의 자리의 좌표를
$$
x[v] = x_{v - m_K + 1}
$$
로 쓴다. 그래서 $y \in \mathbb{R}^{n_{\operatorname{Sd} K}}$이고 $\sigma \in K$이면 $y[c(\sigma)]$는 $\operatorname{Sd} K$의 꼭짓점 $c(\sigma)$의 자리의 좌표이다.

**무게중심.** $K$가 공집합이 아닌 단체 복합체이고 $\sigma \in K$일 때
$$
b_\sigma = |\sigma|^{-1} \sum_{v \in \sigma} e_{K,v} \in \mathbb{R}^{n_K}
$$
를 $\sigma$의 **무게중심**(barycenter)이라 한다. 어느 복합체에서 보는지 밝힐 때는 $b_{K,\sigma}$로 쓴다.

**세분의 실현에서 실현으로.** $K \ne \emptyset$이면 $\operatorname{Sd} K \ne \emptyset$이다. $y \in X_{\operatorname{Sd} K}$에 대하여
$$
\beta_K(y) = \sum_{\sigma \in K} y[c(\sigma)]\, b_\sigma \in \mathbb{R}^{n_K}
$$
로 둔다. 아래 (1)의 (ii)에 의해 이것은 $X_K$의 원소이므로 함수 $\beta_K : X_{\operatorname{Sd} K} \to X_K$가 정해진다. $K = \emptyset$이면 $\operatorname{Sd} K = \emptyset$이고 $\beta_\emptyset$은 빈 함수 $X_\emptyset \to X_\emptyset$이다.

다음이 성립한다. (1), (2), (4), (5)에서 $K$는 공집합이 아닌 단체 복합체이다.

1. (무게중심과 운반 단체)
   - (i) $\sigma \in K$이면 $v \in \sigma$에서 $b_\sigma[v] = |\sigma|^{-1}$이고, $b_\sigma$의 다른 좌표는 모두 $0$이다. $b_\sigma \in \operatorname{conv}_K \sigma$이고 $\operatorname{car}_K(b_\sigma) = \sigma$이다. 따라서 $\sigma, \tau \in K$이고 $\sigma \ne \tau$이면 $b_\sigma \ne b_\tau$이다.
   - (ii) $y \in X_{\operatorname{Sd} K}$이면 $\beta_K(y) \in X_K$이고
     $$
     \begin{aligned}
     &\operatorname{car}_K(\beta_K(y)) \\
     &\quad = \operatorname{top}(\operatorname{car}_{\operatorname{Sd} K}(y))
     \end{aligned}
     $$
     이다. $v \in V(K)$에서 $\beta_K(y)[v]$는 $v \in \sigma$인 $\sigma \in K$에 걸친 $|\sigma|^{-1} y[c(\sigma)]$의 합이고, $V(K)$의 원소의 자리가 아닌 좌표는 $0$이다.
2. (선형사상의 제한) 같은 식 $T(y) = \sum_{\sigma \in K} y[c(\sigma)]\, b_\sigma$로 $y \in \mathbb{R}^{n_{\operatorname{Sd} K}}$마다 정한 함수 $T : \mathbb{R}^{n_{\operatorname{Sd} K}} \to \mathbb{R}^{n_K}$는 [[linear-map|선형사상]]이고, $\beta_K$는 $T$를 $X_{\operatorname{Sd} K}$로 제한한 것이다. 모든 $\sigma \in K$에서 $\beta_K(e_{\operatorname{Sd} K, c(\sigma)}) = b_\sigma$이다.
3. (위상동형) $\beta_K : X_{\operatorname{Sd} K} \to X_K$는 위상동형사상이다($K = \emptyset$이어도 된다). $K \ne \emptyset$이면 역사상은 다음과 같다. $x \in X_K$, $\sigma \in K$에 대하여 $V(K) \ne \sigma$이면 $M_\sigma(x) = \max\{x[v] : v \in V(K) - \sigma\}$, $V(K) = \sigma$이면 $M_\sigma(x) = 0$으로 두고
   $$
   \begin{aligned}
   &\gamma_\sigma(x) = |\sigma| \cdot \max\bigl\{0, \\
   &\quad \min\{x[v] : v \in \sigma\} - M_\sigma(x)\bigr\}
   \end{aligned}
   $$
   로 두면, $\beta_K^{-1}(x)$는 모든 $\sigma \in K$에서 $c(\sigma)$의 자리의 좌표가 $\gamma_\sigma(x)$이고 다른 좌표가 $0$인 점이다.
4. (부분 복합체) $L$이 $K$의 부분 복합체이면 $y \in X_{\operatorname{Sd} K}$에 대하여 $\beta_K(y) \in X_K(L)$인 것은 정확히 $y \in X_{\operatorname{Sd} K}(\operatorname{Sd} L)$일 때이다. 따라서
   $$
   \beta_K\bigl(X_{\operatorname{Sd} K}(\operatorname{Sd} L)\bigr) = X_K(L)
   $$
   이다. 특히 $\sigma \in K$이고 $L = \Delta_\sigma$이면 오른쪽은 $\operatorname{conv}_K \sigma$이다.
5. (단체의 상) $s \in \operatorname{Sd} K$이면
   $$
   \begin{aligned}
   &\beta_K(\operatorname{conv}_{\operatorname{Sd} K} s) \\
   &\quad = \operatorname{conv}\{b_\sigma : \sigma \in K, \\
   &\qquad\quad c(\sigma) \in s\} \\
   &\quad \subseteq \operatorname{conv}_K \operatorname{top}(s)
   \end{aligned}
   $$
   이다. $\sigma \in K$이면 $\operatorname{conv}_K \sigma$는 $s \in \operatorname{Sd} \Delta_\sigma$에 대한 $\beta_K(\operatorname{conv}_{\operatorname{Sd} K} s)$ 전체의 합집합이다.

$M_\sigma$, $\gamma_\sigma$는 이 항목 안에서만 쓰는 이름이다.
:::

:::english
Simplicial complexes and vertex sets $V(K)$ are as in the entry on simplicial complexes, and subcomplexes are as in the entry on subcomplexes and skeleta. $m_K$, $n_K$, the place of a vertex, $e_{K,v}$, $\operatorname{conv}_K \sigma$, the realization $X_K$, the carrier $\operatorname{car}_K$ and the realization $X_K(L)$ of a subcomplex are as in the entry on geometric realizations, and realizations carry the topology of that entry. The convex hull $\operatorname{conv}$ is as in the entry on geometric simplices. The code $c(\sigma)$ is as in the entry on codes of finite sets of integers, $\operatorname{Sd} K$ and the top simplex $\operatorname{top}(s)$ are as in the entry on barycentric subdivision, and $\Delta_\sigma$ is as in the entry on subdivision of subcomplexes. The sum $\sum$ of real numbers is as in the entry on sums over a finite set, and the sum $\sum$ of elements of $\mathbb{R}^n$ is as in the entry on sums over a finite set in an abelian group. Homeomorphisms are as in the entry on homeomorphisms.

**Coordinates at vertices.** If $K$ is a nonempty simplicial complex, $x \in \mathbb{R}^{n_K}$ and $v \in V(K)$, the coordinate of $x$ at the place of $v$ is written
$$
x[v] = x_{v - m_K + 1}.
$$
Thus, for $y \in \mathbb{R}^{n_{\operatorname{Sd} K}}$ and $\sigma \in K$, $y[c(\sigma)]$ is the coordinate at the place of the vertex $c(\sigma)$ of $\operatorname{Sd} K$.

**Barycenters.** If $K$ is a nonempty simplicial complex and $\sigma \in K$,
$$
b_\sigma = |\sigma|^{-1} \sum_{v \in \sigma} e_{K,v} \in \mathbb{R}^{n_K}
$$
is called the **barycenter** of $\sigma$. To indicate the complex we write $b_{K,\sigma}$.

**From the realization of the subdivision to the realization.** If $K \ne \emptyset$, then $\operatorname{Sd} K \ne \emptyset$. For $y \in X_{\operatorname{Sd} K}$ put
$$
\beta_K(y) = \sum_{\sigma \in K} y[c(\sigma)]\, b_\sigma \in \mathbb{R}^{n_K}.
$$
By (1)(ii) below this is an element of $X_K$, so a function $\beta_K : X_{\operatorname{Sd} K} \to X_K$ is defined. If $K = \emptyset$, then $\operatorname{Sd} K = \emptyset$, and $\beta_\emptyset$ is the empty function $X_\emptyset \to X_\emptyset$.

The following hold. In (1), (2), (4) and (5), $K$ is a nonempty simplicial complex.

1. (Barycenters and carriers)
   - (i) If $\sigma \in K$, then $b_\sigma[v] = |\sigma|^{-1}$ for $v \in \sigma$, and all other coordinates of $b_\sigma$ are $0$. We have $b_\sigma \in \operatorname{conv}_K \sigma$ and $\operatorname{car}_K(b_\sigma) = \sigma$. Hence $b_\sigma \ne b_\tau$ if $\sigma, \tau \in K$ and $\sigma \ne \tau$.
   - (ii) If $y \in X_{\operatorname{Sd} K}$, then $\beta_K(y) \in X_K$ and
     $$
     \begin{aligned}
     &\operatorname{car}_K(\beta_K(y)) \\
     &\quad = \operatorname{top}(\operatorname{car}_{\operatorname{Sd} K}(y)).
     \end{aligned}
     $$
     For $v \in V(K)$, $\beta_K(y)[v]$ is the sum of $|\sigma|^{-1} y[c(\sigma)]$ over the $\sigma \in K$ with $v \in \sigma$, and the coordinates that are not at the place of an element of $V(K)$ are $0$.
2. (Restriction of a linear map) The function $T : \mathbb{R}^{n_{\operatorname{Sd} K}} \to \mathbb{R}^{n_K}$ defined for each $y \in \mathbb{R}^{n_{\operatorname{Sd} K}}$ by the same formula $T(y) = \sum_{\sigma \in K} y[c(\sigma)]\, b_\sigma$ is a linear map, and $\beta_K$ is the restriction of $T$ to $X_{\operatorname{Sd} K}$. For every $\sigma \in K$ we have $\beta_K(e_{\operatorname{Sd} K, c(\sigma)}) = b_\sigma$.
3. (Homeomorphism) $\beta_K : X_{\operatorname{Sd} K} \to X_K$ is a homeomorphism (also when $K = \emptyset$). If $K \ne \emptyset$, its inverse is as follows. For $x \in X_K$ and $\sigma \in K$, put $M_\sigma(x) = \max\{x[v] : v \in V(K) - \sigma\}$ if $V(K) \ne \sigma$, and $M_\sigma(x) = 0$ if $V(K) = \sigma$, and put
   $$
   \begin{aligned}
   &\gamma_\sigma(x) = |\sigma| \cdot \max\bigl\{0, \\
   &\quad \min\{x[v] : v \in \sigma\} - M_\sigma(x)\bigr\}.
   \end{aligned}
   $$
   Then $\beta_K^{-1}(x)$ is the point whose coordinate at the place of $c(\sigma)$ is $\gamma_\sigma(x)$ for every $\sigma \in K$ and whose other coordinates are $0$.
4. (Subcomplexes) If $L$ is a subcomplex of $K$, then for $y \in X_{\operatorname{Sd} K}$ we have $\beta_K(y) \in X_K(L)$ if and only if $y \in X_{\operatorname{Sd} K}(\operatorname{Sd} L)$. Hence
   $$
   \beta_K\bigl(X_{\operatorname{Sd} K}(\operatorname{Sd} L)\bigr) = X_K(L).
   $$
   In particular, if $\sigma \in K$ and $L = \Delta_\sigma$, then the right-hand side is $\operatorname{conv}_K \sigma$.
5. (Images of simplices) If $s \in \operatorname{Sd} K$, then
   $$
   \begin{aligned}
   &\beta_K(\operatorname{conv}_{\operatorname{Sd} K} s) \\
   &\quad = \operatorname{conv}\{b_\sigma : \sigma \in K, \\
   &\qquad\quad c(\sigma) \in s\} \\
   &\quad \subseteq \operatorname{conv}_K \operatorname{top}(s).
   \end{aligned}
   $$
   If $\sigma \in K$, then $\operatorname{conv}_K \sigma$ is the union of all $\beta_K(\operatorname{conv}_{\operatorname{Sd} K} s)$ for $s \in \operatorname{Sd} \Delta_\sigma$.

$M_\sigma$ and $\gamma_\sigma$ are names used only in this entry.
:::

## 직관

[[barycentric-subdivision|무게중심 세분]]은 목록으로만 정의했습니다. 이 항목은 그 목록이 정말로 도형을 잘게 나눈 것임을 말합니다. $\operatorname{Sd} K$의 꼭짓점 $c(\sigma)$를 $K$의 실현 안의 단체 $\sigma$의 한가운데 $b_\sigma$에 놓고, 나머지 점은 곧게 이어 채우면 $X_K$가 빈틈도 겹침도 없이 덮입니다. 그래서 $X_{\operatorname{Sd} K}$와 $X_K$는 위상동형이고, $\beta_K$가 둘을 잇는 구체적인 사상입니다.

빈틈도 겹침도 없다는 것은 $X_K$의 점 $x$가 어느 작은 조각에 있는지를 $x$의 좌표에서 읽어 낼 수 있다는 것입니다. 삼각형의 점 $x = (1/2, 1/3, 1/6)$을 봅시다. 가장 큰 좌표를 갖는 꼭짓점의 집합 $\{0\}$, 둘째로 큰 값까지 넣은 $\{0, 1\}$, 셋째까지 넣은 $\{0, 1, 2\}$가 깃발이 되고, 이것이 $x$가 든 작은 삼각형입니다. 좌표를 "$1/6$만큼은 셋이 함께, 그 위로 $1/3 - 1/6$만큼은 $0$과 $1$이 함께, 그 위로 $1/2 - 1/3$만큼은 $0$ 혼자"로 층층이 나누면, 각 층은 무게중심의 배수입니다. $\sigma$의 층의 계수가 (층의 높이) × $|\sigma|$인 것은 $b_\sigma$의 좌표가 $1/|\sigma|$이기 때문입니다. (3)의 $\gamma_\sigma$는 "$\sigma$ 안의 가장 작은 좌표가 $\sigma$ 밖의 가장 큰 좌표보다 얼마나 높은가"를 재는 식이고, 그 차가 양수인 $\sigma$들이 바로 이 층들입니다.

$x$의 양수인 좌표 가운데 같은 값이 있으면 층의 수가 양수인 좌표의 수보다 적어집니다. 그런 점은 작은 조각들이 맞닿는 곳에 있습니다.

운반 단체에 관한 식 (1)의 (ii)는 작은 조각이 큰 조각 가운데 어디에 들어 있는지를 말합니다. $y$의 작은 조각을 만드는 깃발에서 가장 큰 단체의 모든 꼭짓점이 $\beta_K(y)$의 좌표에 나타나고, 그 밖의 꼭짓점은 나타나지 않습니다.

## 증명

:::idea
$\beta_K(y)$의 좌표를 깃발을 따라 적으면, 깃발의 단체 $\sigma_i$에 새로 들어온 꼭짓점마다 같은 값 $a_i$를 갖고 이 값들은 $a_0 > a_1 > \dots > a_p > 0$으로 줄어든다. 그래서 $y$의 계수가 $a_i - a_{i+1}$에서, 곧 $\gamma_\sigma$의 식으로 되찾아진다. 이것이 단사이다. 거꾸로 $x$의 양수 좌표의 값들을 큰 것부터 늘어놓아 "값이 $a_i$ 이상인 꼭짓점의 집합"을 만들면 깃발이 되고 $x$로 가는 점이 나온다. 이것이 전사이다. 연속과 역사상의 연속은 선형사상의 연속과 콤팩트성에서 나온다.
:::

:::hint
단사는 $x = \beta_K(y)$일 때 $\gamma_\sigma(x) = y[c(\sigma)]$를 보이는 것으로 충분합니다. $\sigma$가 $y$의 깃발의 항일 때와 아닐 때를 나누십시오.
:::

:::hint
$\sigma$가 깃발의 항이 아니고 좌표가 모두 양수이면, $\sigma$의 꼭짓점이 모두 드는 깃발의 항 가운데 가장 작은 것 $\sigma_i$를 잡고 $\sigma_i - \sigma$의 꼭짓점을 보십시오.
:::

:::proof
"실수의 합 (6)"처럼 쓴 것은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호, "군의 합 (5)"처럼 쓴 것은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 번호, "실현 (2)"처럼 쓴 것은 [[geometric-realization|기하적 실현]]의 번호, "세분 (2)"처럼 쓴 것은 [[barycentric-subdivision|무게중심 세분]]의 번호이다. $K \ne \emptyset$이라 하고 $S = \operatorname{Sd} K$로 줄여 쓴다. 세분 (4)에 의해 $S \ne \emptyset$이다. $K = \emptyset$인 경우는 (3)의 증명 끝에서 본다.

**준비.** (가) 유한집합 $Y$와 함수 $u : Y \to \mathbb{R}^n$, $k \in \{1, \dots, n\}$에 대하여 $\bigl(\sum_{z \in Y} u(z)\bigr)_k = \sum_{z \in Y} u(z)_k$이다. $\mathbb{R}$과 $\{1, \dots, n\}$에 쓴 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (2)와 (8)의 (ii)이고, 오른쪽이 실수의 합이라는 것은 군의 합 (2)의 (ii)이다.

(나) $J$가 공집합이 아닌 단체 복합체이고 $E \subseteq V(J)$이며 $x \in \mathbb{R}^{n_J}$의 좌표가 $E$의 원소의 자리가 아닌 곳에서 모두 $0$이면 $\sum_{k=1}^{n_J} x_k = \sum_{v \in E} x[v]$이다. 실제로 $v$를 자리 $v - m_J + 1$로 보내는 함수는 단사이므로 $E$에서 자리들의 집합 $Q \subseteq \{1, \dots, n_J\}$로의 전단사이고, 실수의 합 (3)에 의해 $\sum_{v \in E} x[v] = \sum_{k \in Q} x_k$이며, $Q$ 밖의 좌표가 $0$이므로 실수의 합 (5)의 (iii)과 (2)의 (i)에 의해 이것은 $\sum_{k=1}^{n_J} x_k$이다. $x \in X_J$이면 실현 (2)의 (i)에 의해 $\operatorname{car}_J(x) \in J$이고 $\operatorname{car}_J(x) \subseteq V(J)$이므로, $x$의 좌표는 $V(J)$의 원소의 자리가 아닌 곳에서 $0$이다. 그래서 $E = V(J)$에 (나)를 쓸 수 있다. 이것을 $J = K$와 $J = S$에 쓴다.

**(1)의 (i)의 증명.** $e_{K,v}$의 좌표는 $v$의 자리에서 $1$이고 다른 곳에서 $0$이다. (가)에 의해 $b_\sigma$의 $k$번째 좌표는 $|\sigma|^{-1}$에 $\sum_{v \in \sigma} (e_{K,v})_k$를 곱한 것이다. $k$가 $u \in \sigma$의 자리이면 자리가 $k$인 $\sigma$의 원소는 $u$뿐이므로 군의 합 (4)의 (iv)에 의해 이 합은 $1$이고, $k$가 $\sigma$의 원소의 자리가 아니면 모든 항이 $0$이므로 $0$이다. 이로써 첫 문장이 나온다. $b_\sigma$의 좌표는 $0$ 이상이고, (나)와 실수의 합 (4)의 (iv)에 의해 그 합은 $\sum_{v \in \sigma} |\sigma|^{-1} = |\sigma| \cdot |\sigma|^{-1} = 1$이다. $0$이 아닌 좌표의 자리는 정확히 $\sigma$의 원소의 자리이므로 $\operatorname{car}_K(b_\sigma) = \sigma$이고, 실현 (1)의 (iii)에 의해 $b_\sigma \in \operatorname{conv}_K \sigma$이다. $b_\sigma = b_\tau$이면 $\sigma = \operatorname{car}_K(b_\sigma) = \operatorname{car}_K(b_\tau) = \tau$이다.

**(2)의 증명.** $y \in \mathbb{R}^{n_S}$이면 (가)에 의해 모든 $k \in \{1, \dots, n_K\}$에서
$$
T(y)_k = \sum_{\sigma \in K} y[c(\sigma)]\,(b_\sigma)_k \qquad \text{(다)}
$$
이다. $(y + y')[c(\sigma)] = y[c(\sigma)] + y'[c(\sigma)]$이고 실수 $\alpha$에서 $(\alpha y)[c(\sigma)] = \alpha\, y[c(\sigma)]$이므로([[real-function-space|실숫값 함수의 공간]]), 실수의 합 (4)의 (i)에 의해 $T(y + y')$과 $T(y) + T(y')$의 좌표가 같고 $T(\alpha y)$와 $\alpha T(y)$의 좌표가 같다. 따라서 $T$는 선형사상이다. $\beta_K$의 식은 $T$의 식을 $X_S$의 점에 쓴 것이다. $\sigma \in K$이면 세분 (1)에 의해 $c(\sigma) \in V(S)$이고, $\tau \in K$에서 $e_{S, c(\sigma)}[c(\tau)]$는 $c(\tau) = c(\sigma)$일 때, 곧 세분 (1)의 전단사에 의해 $\tau = \sigma$일 때 $1$이고 아니면 $0$이다. 군의 합 (4)의 (iv)에 의해 $T(e_{S, c(\sigma)}) = b_\sigma$이다. 실현 (2)의 (iv)에 의해 $e_{S, c(\sigma)} \in X_S$이므로 $\beta_K(e_{S, c(\sigma)}) = b_\sigma$이다.

뒤에서 쓸 좌표의 식 둘을 적는다. (다)에 (1)의 (i)을 쓰면, $v \in V(K)$이고 $K_v = \{\sigma \in K : v \in \sigma\}$일 때 실수의 합 (5)의 (iii)에 의해
$$
T(y)[v] = \sum_{\sigma \in K_v} |\sigma|^{-1} y[c(\sigma)] \qquad \text{(라)}
$$
이고, $V(K)$의 원소의 자리가 아닌 $k$에서는 모든 $(b_\sigma)_k = 0$이므로 $T(y)_k = 0$이다. 또 실수의 합 (7), (4)의 (i)과 $\sum_{k=1}^{n_K} (b_\sigma)_k = 1$에 의해
$$
\begin{aligned}
\sum_{k=1}^{n_K} T(y)_k &= \sum_{\sigma \in K} y[c(\sigma)] \sum_{k=1}^{n_K} (b_\sigma)_k \\
&= \sum_{\sigma \in K} y[c(\sigma)] \qquad \text{(마)}
\end{aligned}
$$
이다.

**(1)의 (ii)의 증명.** $y \in X_S$이고 $x = T(y)$, $s = \operatorname{car}_S(y)$, $\tau = \operatorname{top}(s)$라 하자. 실현 (2)의 (i)에 의해 $s \in S$이고 $y$의 좌표는 $0$ 이상이며 합이 $1$이다. (다)에 의해 $x$의 좌표는 $0$ 이상이다. 세분 (1)의 전단사와 실수의 합 (3), (나)에 의해 $\sum_{\sigma \in K} y[c(\sigma)] = \sum_{w \in V(S)} y[w] = \sum_{k=1}^{n_S} y_k = 1$이므로, (마)에 의해 $x$의 좌표의 합은 $1$이다.

$\sigma \in K$이고 $y[c(\sigma)] \ne 0$이면 $c(\sigma) \in s$이고 세분 (3)의 (ii)에 의해 $\sigma \subseteq \tau$이다. 그래서 $v \in V(K) - \tau$이면 $v \in \sigma$인 모든 $\sigma \in K$에서 $y[c(\sigma)] = 0$이고, (라)에 의해 $x[v] = 0$이다. $v \in \tau$이면 $c(\tau) = \max s \in s$이므로 $y[c(\tau)] > 0$이고, (라)의 항은 모두 $0$ 이상이며 그 가운데 $\sigma = \tau$의 항 $|\tau|^{-1} y[c(\tau)]$가 양수이므로 실수의 합 (5)의 (iii)에 의해 $x[v] > 0$이다. $V(K)$의 원소의 자리가 아닌 좌표는 $0$이다. 따라서 $\operatorname{car}_K(x) = \tau \in K$이고, 실현 (2)의 (i)에 의해 $x \in X_K$이다. 좌표에 관한 마지막 문장은 (라)와 그 다음 문장이다.

**(3)의 증명, 단사.** $y \in X_S$이고 $x = \beta_K(y)$라 하자. 모든 $\sigma \in K$에서
$$
\gamma_\sigma(x) = y[c(\sigma)] \qquad \text{(바)}
$$
임을 보인다. $x \in X_K$이므로 $x$의 좌표는 $0$ 이상이고, 따라서 모든 $\sigma \in K$에서 $M_\sigma(x) \ge 0$이다.

$\operatorname{car}_S(y)$를 주는 $K$의 깃발을 $(\sigma_0, \dots, \sigma_p)$라 하자(세분 (2)의 (ii)). $t_i = y[c(\sigma_i)] > 0$이고, 깃발의 항이 아닌 $\sigma \in K$에서는 $y[c(\sigma)] = 0$이다. $0 \le i \le p$에서
$$
a_i = \sum_{j \in \{i, \dots, p\}} |\sigma_j|^{-1} t_j
$$
로 두고 $a_{p+1} = 0$으로 둔다. 실수의 합 (5)의 (ii)와 (1)의 (iii)에 의해 $a_i - a_{i+1} = |\sigma_i|^{-1} t_i > 0$이므로 $a_0 > a_1 > \dots > a_p > a_{p+1} = 0$이다.

$v \in \sigma_p$이면 $v \in \sigma_i$인 가장 작은 $i$를 $i(v)$라 하자([[well-ordering-principle|정렬 원리]]). 깃발의 항은 차례로 포함되므로 $v \in \sigma_j$인 것은 정확히 $j \ge i(v)$일 때이고, (라)의 합에서 깃발의 항이 아닌 $\sigma$의 항은 $0$이므로 실수의 합 (5)의 (iii)과 (3)에 의해 $x[v] = a_{i(v)}$이다. $v \in V(K) - \sigma_p$이면 (라)에 의해 $x[v] = 0$이다.

*깃발의 항 $\sigma_i$.* $v \in \sigma_i$이면 $i(v) \le i$이므로 $x[v] = a_{i(v)} \ge a_i$이다. $i \ge 1$이면 $\sigma_i - \sigma_{i-1}$의 원소에서, $i = 0$이면 $\sigma_0$의 모든 원소에서 $i(v) = i$이고 $x[v] = a_i$이며, 그런 원소가 있다. 따라서 $\min\{x[v] : v \in \sigma_i\} = a_i$이다. $v \in V(K) - \sigma_i$이면 $v \in \sigma_p$일 때 $i(v) \ge i + 1$이므로 $x[v] \le a_{i+1}$이고, $v \notin \sigma_p$일 때 $x[v] = 0 \le a_{i+1}$이다. $i < p$이면 $\sigma_{i+1} - \sigma_i$의 원소에서 $x[v] = a_{i+1}$이므로 $M_{\sigma_i}(x) = a_{i+1}$이다. $i = p$이면 $V(K) - \sigma_p$의 모든 원소에서 $x[v] = 0$이거나 $V(K) = \sigma_p$이므로 $M_{\sigma_p}(x) = 0 = a_{p+1}$이다. 어느 경우에나
$$
\begin{aligned}
\gamma_{\sigma_i}(x) &= |\sigma_i|\,\max\{0, a_i - a_{i+1}\} \\
&= |\sigma_i| \cdot |\sigma_i|^{-1} t_i = t_i
\end{aligned}
$$
이다.

*깃발의 항이 아닌 $\sigma \in K$.* $\min\{x[v] : v \in \sigma\} \le M_\sigma(x)$임을 보이면 $\gamma_\sigma(x) = 0 = y[c(\sigma)]$이다. $x[v] = 0$인 $v \in \sigma$가 있으면 최솟값이 $0 \le M_\sigma(x)$이다. 그런 $v$가 없으면 $\sigma \subseteq \sigma_p$이다. $\{i(v) : v \in \sigma\}$의 최댓값을 $i$라 하면 모든 $v \in \sigma$에서 $i(v) \le i$이므로 $\sigma \subseteq \sigma_i$이고, $a_0 > \dots > a_p$이므로 $\min\{x[v] : v \in \sigma\} = a_i$이다. $\sigma \ne \sigma_i$이므로 $u \in \sigma_i - \sigma$가 있고 $x[u] = a_{i(u)} \ge a_i$이다. 따라서 $M_\sigma(x) \ge x[u] \ge a_i$이다. 이로써 (바)가 성립한다.

$\beta_K(y) = \beta_K(y')$이면 (바)에 의해 모든 $\sigma \in K$에서 $y[c(\sigma)] = y'[c(\sigma)]$, 곧 세분 (1)에 의해 $V(S)$의 모든 원소의 자리에서 두 점의 좌표가 같고, (나)에서 본 것처럼 다른 좌표는 둘 다 $0$이므로 $y = y'$이다. 따라서 $\beta_K$는 단사이다.

**(3)의 증명, 전사.** $x \in X_K$이고 $\rho = \operatorname{car}_K(x)$라 하자. $\rho \in K$이고, $v \in \rho$에서 $x[v] > 0$, $v \in V(K) - \rho$에서 $x[v] = 0$이다. $A = \{x[v] : v \in \rho\}$는 [[image-of-finite-set]]의 1에 의해 양수로 이루어진 공집합이 아닌 유한집합이다. $|A| = p + 1$($p \ge 0$)이라 하고, $A$의 [[increasing-listing-of-finite-set|크기순 나열]] $u$에 대하여 $0 \le i \le p$에서 $a_i = u(p + 1 - i)$, $a_{p+1} = 0$으로 두면 $A = \{a_0, \dots, a_p\}$이고 $a_0 > a_1 > \dots > a_p > a_{p+1} = 0$이다. $0 \le i \le p$에서
$$
\sigma_i = \{v \in V(K) : x[v] \ge a_i\}
$$
로 둔다. $a_i > 0$이므로 $\sigma_i \subseteq \rho$이고, $a_i \in A$이므로 $\sigma_i \ne \emptyset$이다. 따라서 $\sigma_i \in K$이다. $i < p$이면 $a_{i+1} < a_i$이므로 $\sigma_i \subseteq \sigma_{i+1}$이고, $x[v] = a_{i+1}$인 $v$는 $\sigma_{i+1}$에 들고 $\sigma_i$에 들지 않으므로 $\sigma_i \ne \sigma_{i+1}$이다. 곧 $(\sigma_0, \dots, \sigma_p)$는 $K$의 깃발이다.

$y \in \mathbb{R}^{n_S}$를 $c(\sigma_i)$($0 \le i \le p$)의 자리에서 $|\sigma_i|(a_i - a_{i+1}) > 0$이고 다른 곳에서 $0$인 점으로 둔다. 번호가 서로 다르므로 이 점은 정해진다. 먼저 $T(y) = x$임을 보인다. $0 \le j \le p$에서
$$
\sum_{i \in \{j, \dots, p\}} (a_i - a_{i+1}) = a_j \qquad \text{(사)}
$$
이다. $j = p$이면 $a_p - 0$이고, $j < p$이면 실수의 합 (5)의 (ii)와 (1)의 (iii)에 의해 왼쪽은 $(a_j - a_{j+1})$에 $j + 1$일 때의 합을 더한 것이므로, $j$를 $p$에서 하나씩 줄이는 [[mathematical-induction|귀납]]으로 $(a_j - a_{j+1}) + a_{j+1} = a_j$이다. $v \in \rho$이고 $x[v] = a_j$라 하면 $v \in \sigma_i$인 것은 정확히 $a_j \ge a_i$, 곧 $i \ge j$일 때이므로 (라), 실수의 합 (5)의 (iii)과 (3), (사)에 의해 $T(y)[v] = \sum_{i \in \{j, \dots, p\}} (a_i - a_{i+1}) = a_j = x[v]$이다. $v \in V(K) - \rho$이면 $v$는 어느 $\sigma_i$에도 들지 않으므로 $T(y)[v] = 0 = x[v]$이다. $V(K)$의 원소의 자리가 아닌 좌표는 둘 다 $0$이다. 따라서 $T(y) = x$이다.

이제 $y \in X_S$임을 본다. $y$의 좌표는 $0$ 이상이고, $0$이 아닌 좌표의 자리는 $c(\sigma_0), \dots, c(\sigma_p)$의 자리이므로 $\operatorname{car}_S(y) = \{c(\sigma_0), \dots, c(\sigma_p)\} \in S$이다. (나)와 세분 (1), 실수의 합 (3), (마)에 의해
$$
\begin{aligned}
\sum_{k=1}^{n_S} y_k &= \sum_{\sigma \in K} y[c(\sigma)] \\
&= \sum_{k=1}^{n_K} T(y)_k = \sum_{k=1}^{n_K} x_k = 1
\end{aligned}
$$
이다. 실현 (2)의 (i)에 의해 $y \in X_S$이고, $\beta_K(y) = T(y) = x$이다. 따라서 $\beta_K$는 전사이다.

**(3)의 증명, 역사상과 위상동형.** $x \in X_K$이고 $y = \beta_K^{-1}(x)$이면 (바)에 의해 모든 $\sigma \in K$에서 $y[c(\sigma)] = \gamma_\sigma(x)$이고, $V(S)$의 원소의 자리가 아닌 좌표는 $0$이다. 이것이 역사상의 식이다. $T$는 선형사상이므로 [[continuity-of-maps-into-rn|ℝⁿ 으로 가는 함수의 연속]]의 (4)의 (iii)에 의해 연속이고, [[subspace-and-continuity|부분공간과 연속]]의 (2)와 (3)의 (i)에 의해 $\beta_K : X_S \to X_K$는 연속이다. [[realization-is-compact-hausdorff|실현은 콤팩트 하우스도르프 공간이다]]의 (1)의 (iii)과 (2)에 의해 $X_S$는 콤팩트이고 $X_K$는 하우스도르프 공간이므로, [[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (3)의 (i)에 의해 연속인 전단사 $\beta_K$는 위상동형사상이다. $K = \emptyset$이면 $\beta_\emptyset$은 $\emptyset$에서 $\emptyset$으로의 전단사이고, 이 함수와 그 역함수에서 $\emptyset$의 역상은 $\emptyset$이므로 둘 다 연속이다. 따라서 위상동형사상이다.

**(4)의 증명.** $y \in X_S$이고 $s = \operatorname{car}_S(y)$라 하자. 실현 (4)의 (i)에 의해 $\beta_K(y) \in X_K(L)$인 것은 정확히 $\operatorname{car}_K(\beta_K(y)) \in L$일 때이고, (1)의 (ii)에 의해 이것은 $\operatorname{top}(s) \in L$과 같다. [[subdivision-of-subcomplexes|부분 복합체의 세분과 뿔 조건]]의 (1)에 의해 이것은 $s \in \operatorname{Sd} L$과 같고, 실현 (4)의 (i)을 $S$와 그 부분 복합체 $\operatorname{Sd} L$에 쓰면 $y \in X_S(\operatorname{Sd} L)$과 같다. $\beta_K$가 전사이므로 상의 등식이 나온다. $\sigma \in K$이면 $\Delta_\sigma$는 [[simplicial-complex-examples|단체 복합체의 예]]의 (1)에 의해 $\{\sigma\}$가 생성하는 $K$의 부분 복합체이므로, 실현 (4)의 (iii)에 의해 $X_K(\Delta_\sigma) = \operatorname{conv}_K \sigma$이다.

**(5)의 증명.** $s \in S$라 하자. (2)에 의해 $T$는 $\{e_{S,w} : w \in s\}$의 원소 $e_{S, c(\sigma)}$를 $b_\sigma$로 보내고, $w \in s$마다 $w = c(\sigma)$인 $\sigma \in K$가 하나뿐이므로(세분 (1)) 그 상은 $\{b_\sigma : \sigma \in K,\ c(\sigma) \in s\}$이다. (1)의 (i)에 의해 서로 다른 $\sigma$의 $b_\sigma$는 다르므로 $T$는 이 유한집합 위에서 단사이다. [[geometric-simplex|기하적 단체]]의 (1)의 (iv)에 의해 등식이 성립한다. $c(\sigma) \in s$이면 세분 (3)의 (ii)에 의해 $\sigma \subseteq \operatorname{top}(s)$이고, (1)의 (i)과 실현 (3)에 의해 $b_\sigma \in \operatorname{conv}_K \sigma \subseteq \operatorname{conv}_K \operatorname{top}(s)$이다. $\operatorname{conv}_K \operatorname{top}(s)$는 볼록이므로 [[geometric-simplex|기하적 단체]]의 (1)의 (i)과 (ii)에 의해 포함이 성립한다.

$\sigma \in K$이면 (4)의 마지막 문장에 의해 $\operatorname{conv}_K \sigma = \beta_K(X_S(\operatorname{Sd} \Delta_\sigma))$이고, $X_S(\operatorname{Sd} \Delta_\sigma)$는 $s \in \operatorname{Sd} \Delta_\sigma$에 대한 $\operatorname{conv}_S s$ 전체의 합집합이므로 둘째 문장이 나온다.
:::

## 예시와 반례

:::example[변 하나의 실현]
$K = \{\{0\}, \{1\}, \{0, 1\}\}$이면 $m_K = 0$, $n_K = 2$이고, $\operatorname{Sd} K$의 꼭짓점은 $1$, $4$, $5$이므로 $m_{\operatorname{Sd} K} = 1$, $n_{\operatorname{Sd} K} = 5$입니다. $b_{\{0\}} = (1, 0)$, $b_{\{1\}} = (0, 1)$, $b_{\{0, 1\}} = (1/2, 1/2)$이고, $y \in X_{\operatorname{Sd} K}$에서
$$
\begin{aligned}
\beta_K(y) = y[1]\,(1, 0) &+ y[4]\,(0, 1) \\
&+ y[5]\,(1/2, 1/2)
\end{aligned}
$$
입니다. 둘째와 셋째 좌표 $y_2$, $y_3$은 꼭짓점이 아닌 정수 $2$, $3$의 자리여서 늘 $0$입니다. $x = (3/4, 1/4)$의 원상은 (3)에 의해 $\{0\}$의 자리에서 $3/4 - 1/4 = 1/2$, $\{1\}$의 자리에서 $\max\{0, 1/4 - 3/4\} = 0$, $\{0, 1\}$의 자리에서 $2 \cdot 1/4 = 1/2$, 곧 $(1/2, 0, 0, 0, 1/2)$입니다. 되돌리면 $\frac{1}{2}(1, 0) + \frac{1}{2}(1/2, 1/2) = (3/4, 1/4)$입니다.
:::

:::example[삼각형의 한 점이 든 작은 조각]
$K$가 $\{0, 1, 2\}$ 위의 꽉 찬 단체이고 $x = (1/2, 1/3, 1/6)$이라 합시다. (3)의 식에서 $0$이 아닌 것은 셋입니다.
$$
\begin{aligned}
\gamma_{\{0\}}(x) &= 1 \cdot (1/2 - 1/3) = 1/6, \\
\gamma_{\{0, 1\}}(x) &= 2 \cdot (1/3 - 1/6) = 1/3, \\
\gamma_{\{0, 1, 2\}}(x) &= 3 \cdot (1/6 - 0) = 1/2
\end{aligned}
$$
합은 $1/6 + 1/3 + 1/2 = 1$입니다. $x$는 깃발 $(\{0\}, \{0, 1\}, \{0, 1, 2\})$가 주는 작은 삼각형, 곧 $\operatorname{conv}\{b_{\{0\}}, b_{\{0, 1\}}, b_{\{0, 1, 2\}}\}$ 안에 있습니다. $x' = (2/5, 2/5, 1/5)$이면 $\gamma_{\{0, 1\}}(x') = 2 \cdot (1/5) = 2/5$, $\gamma_{\{0, 1, 2\}}(x') = 3/5$이고 나머지는 $0$이어서, $x'$은 $b_{\{0, 1\}}$과 $b_{\{0, 1, 2\}}$를 잇는 작은 변 위에 있습니다.
:::

:::counterexample[변의 가운데 점과 역사상]
변 하나의 $K$에서 $x = (1, 0)$과 $x' = (0, 1)$의 가운데 점은 $(1/2, 1/2) = b_{\{0, 1\}}$이고 $\beta_K^{-1}(1/2, 1/2) = (0, 0, 0, 0, 1)$입니다. 그런데 $\beta_K^{-1}(1, 0) = (1, 0, 0, 0, 0)$과 $\beta_K^{-1}(0, 1) = (0, 0, 0, 1, 0)$의 가운데 점은 $(1/2, 0, 0, 1/2, 0)$입니다. 둘이 다르므로 $\beta_K^{-1}$은 선형사상을 제한한 것이 아닙니다. (2)는 $\beta_K$에 대한 것이고 역사상에는 성립하지 않습니다. 변이 가운데에서 꺾여 $\mathbb{R}^5$ 안에 놓이기 때문입니다.
:::

:::counterexample[꼭짓점의 점을 무게중심이 아닌 곳으로 보내기]
변 하나의 $K$에서 $c(\{0\})$, $c(\{1\})$, $c(\{0, 1\})$의 점을 각각 $e_{K,0}$, $e_{K,1}$, $e_{K,1}$로 보내는 선형사상을 $X_{\operatorname{Sd} K}$로 제한하면, 서로 다른 두 점 $e_{\operatorname{Sd} K, 4}$와 $e_{\operatorname{Sd} K, 5}$가 같은 점 $(0, 1)$로 갑니다. 이 사상은 연속이고 전사이지만 단사가 아니어서 위상동형사상이 아닙니다. 변의 가운데에 놓일 점을 끝점에 놓았기 때문에 두 조각 가운데 하나가 한 점으로 줄었습니다.
:::

## 확인 질문

:::check[좌표에서 깃발 읽기]
$K$가 $\{0, 1, 2\}$ 위의 꽉 찬 단체이고 $x = (1/4, 0, 3/4)$일 때 $\operatorname{car}_{\operatorname{Sd} K}(\beta_K^{-1}(x))$와 그 자리의 좌표는 무엇입니까?

---

양수 좌표의 값은 $3/4$, $1/4$이고 깃발은 $(\{2\}, \{0, 2\})$입니다. 번호는 $16$, $17$이므로 운반 단체는 $\{16, 17\}$이고, 좌표는 $16$의 자리에서 $3/4 - 1/4 = 1/2$, $17$의 자리에서 $2 \cdot 1/4 = 1/2$입니다. 꼭대기 단체 $\{0, 2\}$가 $x$의 운반 단체입니다.
:::

:::check[꼭짓점 하나인 복합체]
$K = \{\{v\}\}$일 때 $\beta_K$는 어떤 함수이고 (3)의 식은 무엇이 됩니까?

---

$\operatorname{Sd} K = \{\{c(\{v\})\}\}$이므로 두 실현 모두 $\mathbb{R}^1$의 점 $e_1$ 하나이고 $\beta_K$는 이 점을 이 점으로 보냅니다. $V(K) = \{v\}$이므로 $M_{\{v\}}(e_1) = 0$이고 $\gamma_{\{v\}}(e_1) = 1 \cdot \max\{0, 1 - 0\} = 1$입니다. $V(K) = \sigma$일 때 $M_\sigma = 0$으로 둔 약속이 여기서 쓰입니다.
:::

:::check[운반 단체와 작은 조각]
$y, y' \in X_{\operatorname{Sd} K}$이고 $\operatorname{car}_K(\beta_K(y)) = \operatorname{car}_K(\beta_K(y'))$이면 $\operatorname{car}_{\operatorname{Sd} K}(y) = \operatorname{car}_{\operatorname{Sd} K}(y')$입니까?

---

아닙니다. (1)의 (ii)에 의해 같은 것은 꼭대기 단체뿐입니다. 삼각형에서 $(1/2, 1/3, 1/6)$과 $(2/5, 2/5, 1/5)$는 운반 단체가 둘 다 $\{0, 1, 2\}$이지만, 원상의 운반 단체는 각각 원소가 $3$개와 $2$개입니다.
:::
