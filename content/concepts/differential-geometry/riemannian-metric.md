---
title: 리만 계량
title_en: "Riemannian Metric"
aliases: ["리만 계량", "리만 다양체", "계량의 행렬", "계량의 성분", "Riemannian metric", "Riemannian manifold", "metric tensor"]
kind: definition
field: differential-geometry
msc: ["53B20", "53C20"]
level: undergrad
summary: "다양체의 접공간마다 내적을 하나씩 정하고 그것이 국소 매개화의 성분으로 보아 매끄럽게 변할 때 리만 계량이라 한다. 매개화를 바꿀 때 성분의 행렬이 바뀌는 식, 계량을 한 행렬값 사상으로 나타내는 법, 콤팩트 집합 위에서 표준 노름과 견주는 부등식을 증명한다."
requires: [smooth-manifold-in-rn, tangent-space-of-a-manifold, local-parametrization-of-a-manifold, smooth-map-on-a-subset, inner-product-space, positive-definite-matrix, jacobian-matrix, transpose, standard-inner-product, norm-in-inner-product-space, orthogonal-projection, rn-identifications-and-concatenation, finite-sum-of-reals, finite-sum-of-vectors, tangent-vector-field-on-a-manifold, compact-space, derivative-of-a-map-between-manifolds, rules-for-k-times-continuously-differentiable-maps, continuity-of-maps-into-rn, heine-borel-in-rn]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Basics of Riemannian manifolds 절 (원고 62–76행)"
    checked: original
    note: "62–66행이 접다발 위에서 매끄럽게 변하는 내적으로 리만 계량을 정하고, 68–76행이 좌표 근방에서 성분 g_ij 를 쓰고 매끄럽다고 적는다. 이 사이트의 다양체는 유클리드 공간의 부분집합이므로 접공간마다의 내적과 성분의 매끄러움으로 정의를 적었다. (1)–(4)의 증명은 직접 썼다."
  - ref: martelli-geometric-topology
    loc: "1.2.1 Metric tensor, Definition 1.2.1, p.15–16"
    checked: original
    note: "출처는 점마다 접공간에 매끄럽게 변하는 스칼라곱을 주는 것을 계량 텐서라 하고, 그것이 모든 점에서 양의 정부호이면 리만 다양체라 한다."
  - ref: bishop-riemannian-geometry
    loc: "1.3 Distance, Lemma 1.16, p.8"
    checked: original
    note: "출처는 좌표로 본 단위벡터의 집합이 콤팩트라는 것에서 양의 최솟값과 유한한 최댓값을 얻어 곡선의 두 길이를 견준다. (4)는 같은 방법을 벡터의 노름에 쓴 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 길이 함수의 기호 충돌, 인용 번호 하나, 반례의 빠진 까닭을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$N$, $m$은 자연수이고 $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]]이다. 접공간 $T_pM$은 [[tangent-space-of-a-manifold|다양체의 접공간]], $m$차원 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]], 부분집합 위의 매끄러운 사상과 실숫값 함수는 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다. 내적은 [[inner-product-space|내적과 내적공간]], 양의 정부호 대칭행렬은 [[positive-definite-matrix|양의 정부호 행렬]], 야코비 행렬 $[D\psi(u)]$는 [[jacobian-matrix|야코비 행렬]], 전치행렬 $A^T$는 [[transpose|전치행렬]]의 것이다. $\langle \cdot, \cdot \rangle$과 $\lVert \cdot \rVert$는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]이고, $\operatorname{proj}_E$는 표준내적에 대한 [[orthogonal-projection|직교사영]]이다. 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이고, 유한 합 $\sum$은 [[finite-sum-of-reals|실수의 유한 합]]과 [[finite-sum-of-vectors|벡터의 유한 합]]의 것이다.

$\psi : U \to \mathbb{R}^N$이 $M$의 국소 매개화이면 $u \in U$와 $1 \le i \le m$에 대하여 $\partial_i\psi(u) = D\psi(u)e_i$로 쓴다. 이 $m$개의 벡터는 $T_{\psi(u)}M$의 기저이다.

**리만 계량.** $p \in M$마다 $T_pM$ 위의 내적 $g_p$를 주는 함수 $g$가 있다고 하자. 국소 매개화 $\psi : U \to \mathbb{R}^N$과 $1 \le i, j \le m$에 대하여
$$
g^\psi_{ij}(u) = g_{\psi(u)}\bigl(\partial_i\psi(u), \partial_j\psi(u)\bigr)
$$
로 정한 함수 $g^\psi_{ij} : U \to \mathbb{R}$를 $\psi$에 대한 $g$의 **성분**이라 하고, $(i, j)$ 성분이 $g^\psi_{ij}(u)$인 $m \times m$ 행렬 $G_\psi(u)$를 $\psi$에 대한 $g$의 **행렬**이라 한다. $g$가 $M$ 위의 **리만 계량**(Riemannian metric)이라는 것은 정확히 $M$의 모든 $m$차원 국소 매개화 $\psi$와 모든 $i$, $j$에서 $g^\psi_{ij}$가 매끄러울 때이다. 이때 $(M, g)$를 **리만 다양체**(Riemannian manifold)라 한다. 문맥에서 분명하면 리만 계량을 줄여 계량이라 하고, $g^\psi_{ij}$를 $g_{ij}$로 쓴다. $M = \emptyset$이면 $g$는 공집합이고, 이것도 리만 계량이다.

$v \in T_pM$의 **$g$에 대한 노름**을 $|v|_g = \sqrt{g_p(v, v)}$로 쓴다. 표준 노름 $\lVert v \rVert$와 다른 수이다.

다음이 성립한다. (2)–(4)에서 $(M, g)$는 리만 다양체이다.

1. (판정) $p \in M$마다 $T_pM$의 내적 $g_p$가 정해져 있다고 하자. 모든 $p \in M$에 대하여 모든 성분 $g^\psi_{ij}$가 매끄러운 $p$ 근방의 국소 매개화 $\psi$가 있으면 $g$는 리만 계량이다.
2. (성분의 행렬)
   - (i) $\psi : U \to \mathbb{R}^N$이 국소 매개화이고 $u \in U$이면 모든 $h, k \in \mathbb{R}^m$에서
     $$
     \begin{aligned}
     &g_{\psi(u)}\bigl(D\psi(u)h, D\psi(u)k\bigr) \\
     &\quad = \langle G_\psi(u)h, k \rangle \\
     &\quad = \sum_{i=1}^{m}\sum_{j=1}^{m} g^\psi_{ij}(u)h_ik_j
     \end{aligned}
     $$
     이다. $G_\psi(u)$는 양의 정부호 대칭행렬이고 가역이다. 역행렬 $G_\psi(u)^{-1}$의 $(i, j)$ 성분을 $g_\psi^{ij}(u)$로 쓰면 $g_\psi^{ij} : U \to \mathbb{R}$는 매끄럽다.
   - (ii) (매개화 바꾸기) $\psi_1 : U_1 \to \mathbb{R}^N$, $\psi_2 : U_2 \to \mathbb{R}^N$이 국소 매개화이고 $V = \psi_1(U_1) \cap \psi_2(U_2)$이며 $\varphi : \psi_1^{-1}(V) \to \psi_2^{-1}(V)$가 $\varphi(u) = \psi_2^{-1}(\psi_1(u))$로 정한 매끄러운 미분동형이면, 모든 $u \in \psi_1^{-1}(V)$에서
     $$
     \begin{aligned}
     &G_{\psi_1}(u) \\
     &\ = [D\varphi(u)]^T \\
     &\quad \cdot G_{\psi_2}(\varphi(u)) \\
     &\quad \cdot [D\varphi(u)]
     \end{aligned}
     $$
     이다.
3. (한 행렬로 쓰기)
   - (i) $p \in M$마다 모든 $a, b \in \mathbb{R}^N$에서
     $$
     \begin{aligned}
     &\langle \hat{G}(p)a, b \rangle \\
     &\ = g_p\bigl(\operatorname{proj}_{T_pM}a, \\
     &\qquad \operatorname{proj}_{T_pM}b\bigr)
     \end{aligned}
     $$
     인 $N \times N$ 대칭행렬 $\hat{G}(p)$가 정확히 하나 있다. 특히 $v, w \in T_pM$이면 $g_p(v, w) = \langle \hat{G}(p)v, w \rangle$이다. $\hat{G}$의 모든 성분은 $M$ 위의 매끄러운 함수이다.
   - (ii) 거꾸로 $H(p)$가 $p \in M$마다 정해진 $N \times N$ 대칭행렬이고, 모든 성분이 $M$ 위의 매끄러운 함수이며, 모든 $p \in M$과 $0$이 아닌 모든 $v \in T_pM$에서 $\langle H(p)v, v \rangle > 0$이라 하자. 그러면 $v, w \in T_pM$에서 $h_p(v, w) = \langle H(p)v, w \rangle$로 정한 $h$는 $M$ 위의 리만 계량이다.
   - (iii) $L$이 자연수이고 $Q \subseteq \mathbb{R}^L$이며 $f : Q \to M$과 $V, W : Q \to \mathbb{R}^N$이 매끄럽고, 모든 $q \in Q$에서 $V(q), W(q) \in T_{f(q)}M$이라 하자. 그러면 $q$에서의 값이 $g_{f(q)}(V(q), W(q))$인 함수 $Q \to \mathbb{R}$는 매끄럽다. $q$에서의 값이 $|V(q)|_g$인 함수는 연속이고, $V$의 값이 $0$이 되지 않으면 매끄럽다. $f$, $V$, $W$가 연속이기만 하면 앞의 두 함수는 연속이다. $Q$가 $\mathbb{R}$의 부분집합이어도 모두 성립한다. 특히 $X$, $Y$가 $M$ 위의 매끄러운 [[tangent-vector-field-on-a-manifold|접벡터장]]이면 $p$에서의 값이 $g_p(X(p), Y(p))$인 함수 $g(X, Y) : M \to \mathbb{R}$는 매끄럽다.
4. (표준 노름과 견주기)
   - (i) $C \subseteq M$이 [[compact-space|콤팩트]]이면 $0 < c \le c'$인 실수 $c$, $c'$이 있어 모든 $p \in C$와 $v \in T_pM$에서 $c\lVert v \rVert \le |v|_g \le c'\lVert v \rVert$이다.
   - (ii) $\psi : U \to \mathbb{R}^N$이 국소 매개화이고 $Q \subseteq U$가 콤팩트이면 $0 < c \le c'$인 실수 $c$, $c'$이 있어 모든 $u \in Q$와 $h \in \mathbb{R}^m$에서 $c\lVert h \rVert \le |D\psi(u)h|_g \le c'\lVert h \rVert$이다.
:::

:::english
Let $N$, $m$ be positive integers and let $M \subseteq \mathbb{R}^N$ be an $m$-dimensional smooth manifold. For a local parametrization $\psi : U \to \mathbb{R}^N$ of $M$ write $\partial_i\psi(u) = D\psi(u)e_i$; these $m$ vectors form a basis of $T_{\psi(u)}M$.

**Riemannian metric.** Let $g$ assign to each $p \in M$ an inner product $g_p$ on $T_pM$. For a local parametrization $\psi$ the functions $g^\psi_{ij}(u) = g_{\psi(u)}(\partial_i\psi(u), \partial_j\psi(u))$ on $U$ are the **components** of $g$ with respect to $\psi$, and the $m \times m$ matrix $G_\psi(u)$ with these entries is the **matrix** of $g$ with respect to $\psi$. We call $g$ a **Riemannian metric** on $M$ if and only if $g^\psi_{ij}$ is smooth for every $m$-dimensional local parametrization $\psi$ of $M$ and all $i$, $j$; then $(M, g)$ is a **Riemannian manifold**. When no confusion arises we say metric, and write $g_{ij}$ for $g^\psi_{ij}$. For $M = \emptyset$ the empty $g$ is allowed as a Riemannian metric.

The **norm with respect to $g$** of $v \in T_pM$ is $|v|_g = \sqrt{g_p(v, v)}$. It is a different number from the standard norm $\lVert v \rVert$.

In (2)–(4), $(M, g)$ is a Riemannian manifold.

1. (Criterion) Let an inner product $g_p$ on $T_pM$ be given for each $p \in M$. If every $p \in M$ has a local parametrization $\psi$ near it for which all components $g^\psi_{ij}$ are smooth, then $g$ is a Riemannian metric.
2. (The matrix of components)
   - (i) For a local parametrization $\psi : U \to \mathbb{R}^N$, $u \in U$ and $h, k \in \mathbb{R}^m$ we have $g_{\psi(u)}(D\psi(u)h, D\psi(u)k) = \langle G_\psi(u)h, k \rangle = \sum_{i}\sum_{j} g^\psi_{ij}(u)h_ik_j$. The matrix $G_\psi(u)$ is symmetric, positive definite and invertible. Writing $g_\psi^{ij}(u)$ for the $(i, j)$ entry of $G_\psi(u)^{-1}$, the functions $g_\psi^{ij} : U \to \mathbb{R}$ are smooth.
   - (ii) (Change of parametrization) Let $\psi_1 : U_1 \to \mathbb{R}^N$, $\psi_2 : U_2 \to \mathbb{R}^N$ be local parametrizations, $V = \psi_1(U_1) \cap \psi_2(U_2)$, and let $\varphi : \psi_1^{-1}(V) \to \psi_2^{-1}(V)$ be the smooth diffeomorphism $\varphi(u) = \psi_2^{-1}(\psi_1(u))$. Then $G_{\psi_1}(u) = [D\varphi(u)]^TG_{\psi_2}(\varphi(u))[D\varphi(u)]$ for all $u \in \psi_1^{-1}(V)$.
3. (A single matrix)
   - (i) For each $p \in M$ there is exactly one symmetric $N \times N$ matrix $\hat{G}(p)$ with $\langle \hat{G}(p)a, b \rangle = g_p(\operatorname{proj}_{T_pM}a, \operatorname{proj}_{T_pM}b)$ for all $a, b \in \mathbb{R}^N$. In particular $g_p(v, w) = \langle \hat{G}(p)v, w \rangle$ for $v, w \in T_pM$. All entries of $\hat{G}$ are smooth functions on $M$.
   - (ii) Conversely, let $H(p)$ be a symmetric $N \times N$ matrix for each $p \in M$ whose entries are smooth functions on $M$, and suppose $\langle H(p)v, v \rangle > 0$ for all $p \in M$ and all nonzero $v \in T_pM$. Then $h_p(v, w) = \langle H(p)v, w \rangle$ for $v, w \in T_pM$ defines a Riemannian metric $h$ on $M$.
   - (iii) Let $L$ be a positive integer, $Q \subseteq \mathbb{R}^L$, let $f : Q \to M$ and $V, W : Q \to \mathbb{R}^N$ be smooth, and let $V(q), W(q) \in T_{f(q)}M$ for all $q \in Q$. Then the function $Q \to \mathbb{R}$ with value $g_{f(q)}(V(q), W(q))$ at $q$ is smooth. The function with value $|V(q)|_g$ is continuous, and it is smooth if $V$ is nowhere $0$. If $f$, $V$, $W$ are only continuous, the first two functions are continuous. All this also holds for $Q \subseteq \mathbb{R}$. In particular, for smooth tangent vector fields $X$, $Y$ on $M$ the function $g(X, Y) : M \to \mathbb{R}$ with value $g_p(X(p), Y(p))$ at $p$ is smooth.
4. (Comparison with the standard norm)
   - (i) If $C \subseteq M$ is compact, there are real numbers $0 < c \le c'$ with $c\lVert v \rVert \le |v|_g \le c'\lVert v \rVert$ for all $p \in C$ and $v \in T_pM$.
   - (ii) If $\psi : U \to \mathbb{R}^N$ is a local parametrization and $Q \subseteq U$ is compact, there are real numbers $0 < c \le c'$ with $c\lVert h \rVert \le |D\psi(u)h|_g \le c'\lVert h \rVert$ for all $u \in Q$ and $h \in \mathbb{R}^m$.
:::

## 직관

계량은 다양체의 점마다 놓인 자와 각도기입니다. 접공간은 그 점에서 움직일 수 있는 방향과 빠르기를 모은 것이므로, 거기에 내적이 있으면 속도의 크기와 두 방향이 이루는 각을 말할 수 있습니다. 표준내적을 그대로 쓸 수도 있지만 꼭 그럴 필요는 없습니다. 지도를 생각해 봅시다. 종이 위의 1센티미터가 실제로 몇 킬로미터인지는 지도의 자리마다 다를 수 있고, 가로와 세로의 축척도 다를 수 있습니다. 자리마다의 축척을 적어 둔 표가 행렬 $G_\psi(u)$입니다.

같은 계량도 매개화를 바꾸면 행렬이 달라집니다. (2)의 (ii)는 달라지는 방식을 적은 것이고, 이 식 덕분에 매끄러운지는 점마다 매개화 하나에서만 확인하면 됩니다. (3)은 매개화를 쓰지 않고 계량 전체를 행렬 하나로 적는 방법입니다. 이 사이트의 다양체가 $\mathbb{R}^N$ 안에 있기 때문에 쓸 수 있습니다.

(4)는 아무 계량이든 콤팩트한 범위에서는 표준 노름의 상수배 사이에 낀다고 말합니다. 그래서 가까움이나 수렴을 따질 때에는 어느 자로 재어도 됩니다.

## 증명

:::idea
매개화를 바꾸는 식은 $\psi_1 = \psi_2 \circ \varphi$에 연쇄법칙을 쓴 것이다. 계량을 행렬 하나로 쓰려면 접공간에 직교사영한 뒤 계량으로 잰다. 견주는 부등식은 길이 $1$인 접벡터의 집합이 콤팩트라는 데서 나온다.
:::

:::hint
$B = [D\psi(u)]$라 하자. $a \in \mathbb{R}^N$을 접공간에 직교사영한 벡터는 $Bh$의 꼴이다. $h$를 $B$와 $a$로 나타내어 보라.
:::

:::proof
국소 매개화 $\psi$에서 $\partial_1\psi(u), \dots, \partial_m\psi(u)$가 $T_{\psi(u)}M$의 기저라는 것은 [[tangent-space-of-a-manifold|다양체의 접공간]]의 (2)이다.

**(2)의 식과 가역성.** $D\psi(u)h = \sum_ih_i\partial_i\psi(u)$이므로 내적의 쌍선형성에서 (i)의 식이 나온다. 내적은 대칭이므로 $G_\psi(u)$는 대칭이다. $h \ne 0$이면 $D\psi(u)h \ne 0$이므로 $\langle G_\psi(u)h, h \rangle > 0$이다. 따라서 $G_\psi(u)$는 양의 정부호이고, [[positive-definite-matrix|양의 정부호 행렬]]의 (6)의 (i)에 의해 가역이다.

(ii)에서 $\varphi$가 매끄러운 미분동형인 것은 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (4)이다. $\psi_1^{-1}(V)$ 위에서 $\psi_1 = \psi_2 \circ \varphi$이므로 연쇄법칙에 의해 $D\psi_1(u) = D\psi_2(\varphi(u))D\varphi(u)$이다([[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (2), (3)). $A = [D\varphi(u)]$라 하면 모든 $h, k \in \mathbb{R}^m$에서
$$
\begin{aligned}
&\langle G_{\psi_1}(u)h, k \rangle \\
&\quad = \langle G_{\psi_2}(\varphi(u))Ah, Ak \rangle \\
&\quad = \langle A^TG_{\psi_2}(\varphi(u))Ah, k \rangle
\end{aligned}
$$
이다. $h = e_j$, $k = e_i$를 넣으면 두 행렬의 모든 성분이 같다. 여기까지는 $g$의 성분이 매끄럽다는 것을 쓰지 않았다.

**(1).** $\psi_1 : U_1 \to \mathbb{R}^N$을 $M$의 국소 매개화라 하고 $u_0 \in U_1$이라 하자. 가정에 의해 $\psi_1(u_0)$ 근방의 국소 매개화 $\psi_2$로서 성분이 모두 매끄러운 것이 있다. (2)의 (ii)에 의해 $u_0$을 품는 열린집합 $\psi_1^{-1}(V)$ 위에서 $g^{\psi_1}_{ij}$는 $g^{\psi_2}_{kl} \circ \varphi$와 $[D\varphi]$의 성분의 곱을 유한 번 더한 것이다. 이들은 매끄럽고, 매끄러운 함수의 합성과 곱과 합은 매끄럽다([[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (4), (5)). $u_0$은 임의의 점이었으므로 같은 항목의 (7)에 의해 $g^{\psi_1}_{ij}$는 매끄럽다.

**(2)의 역행렬.** $G_\psi$의 성분이 매끄럽고 행렬식이 $0$이 되지 않으므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (8)에 의해 역행렬의 성분도 매끄럽다.

**(3).** (i) $p \in M$을 고정하자. $a$, $b$에 $g_p(\operatorname{proj}_{T_pM}a, \operatorname{proj}_{T_pM}b)$를 대응시키는 함수는 [[orthogonal-projection|직교사영]]의 (4)의 (i)에 의해 쌍선형이고 대칭이다. 이것을 $\beta_p(a, b)$로 쓰면, $\hat{G}(p)$가 조건을 만족하는 것은 정확히 그 $(i, j)$ 성분이 $\beta_p(e_j, e_i)$일 때이다. 따라서 $\hat{G}(p)$는 정확히 하나 있고 대칭이다. $v \in T_pM$이면 $\operatorname{proj}_{T_pM}v = v$이므로 둘째 문장이 성립한다.

매끄러움을 보이자. $\psi : U \to \mathbb{R}^N$을 국소 매개화라 하고 $B(u) = [D\psi(u)]$라 하자. $B(u)$의 열은 일차독립이므로 $B(u)^TB(u)$는 양의 정부호이고 가역이다(양의 정부호 행렬의 (9)와 (6)의 (i)).
$$
L(u) = \bigl(B(u)^TB(u)\bigr)^{-1}B(u)^T
$$
로 두면 $L(u)$의 성분은 매끄럽다(위와 같은 규칙의 (8)). $a \in \mathbb{R}^N$에 대하여 $B(u)L(u)a \in T_{\psi(u)}M$이고 $B(u)^T(a - B(u)L(u)a) = 0$이므로, $a - B(u)L(u)a$는 $B(u)$의 모든 열과 직교한다. 곧 $\operatorname{proj}_{T_{\psi(u)}M}a = B(u)L(u)a$이다. (2)의 (i)에 $h = L(u)a$, $k = L(u)b$를 넣으면
$$
\hat{G}(\psi(u)) = L(u)^TG_\psi(u)L(u)
$$
이다. 오른쪽의 성분은 매끄러우므로 국소 매개화, 그래프, 방정식의 (5)에 의해 $\hat{G}$의 성분은 $M$ 위에서 매끄럽다.

(ii) $h_p$는 $T_pM$ 위에서 쌍선형이고 대칭이며 가정에 의해 $v \ne 0$이면 $h_p(v, v) > 0$이므로 내적이다. 국소 매개화 $\psi$에 대한 성분은 $\langle H(\psi(u))\partial_i\psi(u), \partial_j\psi(u) \rangle$이고, 이것은 매끄러운 함수의 곱을 유한 번 더한 것이므로 매끄럽다.

(iii) (i)에 의해
$$
\begin{aligned}
&g_{f(q)}(V(q), W(q)) \\
&\quad = \langle \hat{G}(f(q))V(q), W(q) \rangle
\end{aligned}
$$
이다. 오른쪽은 $\hat{G} \circ f$, $V$, $W$의 성분의 곱을 유한 번 더한 것이므로, 세 사상이 매끄러우면 매끄럽고 연속이면 연속이다([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1), (2)). $|V(q)|_g$는 $0$ 이상인 함수 $g_{f(q)}(V(q), V(q))$의 제곱근이다. 제곱근은 $0$ 이상인 실수의 집합에서 연속이고 양수의 집합에서 매끄럽다(부분집합 위의 매끄러운 사상의 (8)의 (iii)). $V$의 값이 $0$이 되지 않으면 근호 안은 늘 양수이므로 같은 번호의 (ii)에 의해 매끄럽다. $Q \subseteq \mathbb{R}$이면 $\{te_1 : t \in Q\} \subseteq \mathbb{R}^1$에 쓰면 된다. 마지막 문장은 $Q = M$이고 $f$가 항등사상인 경우이다.

**(4).** (i) $C = \emptyset$이면 $c = c' = 1$로 둔다. $C \ne \emptyset$이라 하고
$$
\begin{aligned}
S = \{&p \frown v : p \in C,\ v \in T_pM, \\
&\lVert v \rVert = 1\} \subseteq \mathbb{R}^{2N}
\end{aligned}
$$
라 하자. $C$는 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 닫혀 있고 유계이므로 $S$는 유계이다. $K = \{p \frown v : p \in C,\ v \in \mathbb{R}^N\}$은 $\mathbb{R}^{2N}$에서 닫혀 있다. $1 \le k \le N$이면 $p$에서의 값이 $\operatorname{proj}_{T_pM}e_k$인 사상은 $M$에서 매끄럽다([[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 (7)). 따라서 $p \frown v$에서의 값이
$$
\begin{aligned}
&v - \operatorname{proj}_{T_pM}v \\
&\quad = v - \sum_{k=1}^{N}v_k\operatorname{proj}_{T_pM}e_k
\end{aligned}
$$
인 사상은 $K$ 위에서 연속이고, $S$는 $K$의 점 가운데 이 값이 $0$이고 $\lVert v \rVert = 1$인 것 전체이다. 그러므로 $S$는 $K$에서, 따라서 $\mathbb{R}^{2N}$에서 닫혀 있다. 같은 정리에 의해 $S$는 콤팩트이다. $m \ge 1$이므로 $S \ne \emptyset$이다.

(3)의 (iii)에 의해 $p \frown v$에서의 값이 $|v|_g$인 함수는 $S$에서 연속이고, $v \ne 0$이므로 값이 모두 양수이다. 하이네–보렐 정리의 (4)에 의해 이 함수는 $S$에서 최솟값 $c > 0$과 최댓값 $c'$을 갖는다. $v \in T_pM$이 영벡터가 아니면 $\lVert v \rVert^{-1}v$에 이 부등식을 쓰고 $\lVert v \rVert$를 곱한다([[norm-in-inner-product-space|내적공간의 노름]]의 (3)). $v = 0$이면 세 수가 모두 $0$이다.

(ii) $Q = \emptyset$이면 $c = c' = 1$로 둔다. 아니면 $\{u \frown h : u \in Q,\ \lVert h \rVert = 1\} \subseteq \mathbb{R}^{2m}$은 공집합이 아니고 닫혀 있고 유계이므로 콤팩트이다. $u \frown h$에서의 값이 $|D\psi(u)h|_g = \langle G_\psi(u)h, h \rangle^{1/2}$인 함수는 여기서 연속이고 양수이므로, 그 최솟값을 $c$, 최댓값을 $c'$으로 두고 (i)과 같이 한다.
:::

## 예시와 반례

:::example[평면의 기울어진 자]
$M = \mathbb{R}^2$에서 모든 점 $p$에
$$
\begin{aligned}
&g_p(v, w) = 2v_1w_1 + v_1w_2 \\
&\quad + v_2w_1 + 2v_2w_2
\end{aligned}
$$
를 줍시다. 행렬은 성분이 $2, 1, 1, 2$인 대칭행렬이고, $g_p(v, v) = v_1^2 + v_2^2 + (v_1 + v_2)^2$이므로 양의 정부호입니다. 성분이 상수이므로 $g$는 리만 계량입니다. 이 자로 재면 $|e_1|_g = \sqrt{2}$이고, $g_p(e_1, e_2) = 1$이므로 $e_1$과 $e_2$는 직교하지 않습니다. 이때 (4)의 상수로는 $c = 1$, $c' = \sqrt{3}$을 쓸 수 있습니다. $(v_1 + v_2)^2$이 $0$ 이상이고 $2\lVert v \rVert^2$ 이하이기 때문입니다.
:::

:::example[원점에 가까울수록 눈금이 촘촘한 자]
$M = \{te_1 : t > 0\} \subseteq \mathbb{R}^1$에서 $g_{te_1}(v, w) = t^{-2}v_1w_1$로 정하면 성분이 $t^{-2}$ 하나이고 매끄러우며 양수이므로 리만 계량입니다. $|e_1|_g = t^{-1}$은 $t$가 $0$에 가까워지면 한없이 커지고, $t$가 커지면 $0$에 가까워집니다. 그래서 $M$ 전체에서 통하는 상수 $c$, $c'$은 없습니다. $M$은 콤팩트가 아니므로 (4)에 어긋나지 않습니다.
:::

:::counterexample[점마다 내적이지만 매끄럽지 않은 것]
$M = \mathbb{R}^1$에서 $g_{te_1}(v, w) = (1 + |t|)v_1w_1$로 정하면 점마다 내적입니다. 그러나 성분 $1 + |t|$는 $t = 0$에서 미분가능하지 않으므로 $g$는 리만 계량이 아닙니다.
:::

:::counterexample[성분은 매끄럽지만 내적이 아닌 점이 있는 것]
$M = \mathbb{R}^2$에서 $g_p(v, w) = v_1w_1 + p_1v_2w_2$로 정하면 성분은 매끄럽습니다. $p_1 > 0$인 점에서는 내적이지만 $p_1 = 0$인 점에서는 $g_p(e_2, e_2) = 0$이고 $p_1 < 0$인 점에서는 음수입니다. 따라서 $\mathbb{R}^2$ 위의 리만 계량이 아닙니다. 열린집합 $\{p : p_1 > 0\}$으로 제한하면 리만 계량입니다.
:::

## 확인 질문

:::check[$m = 1$이면 계량을 정하는 데 함수가 몇 개 필요한가?]
국소 매개화 하나의 상에서는 하나입니다. 행렬 $G_\psi(u)$는 $1 \times 1$이고 그 성분은 $g_{11}(u) = |\partial_1\psi(u)|_g^2$입니다. 이 함수가 매끄럽고 양수이면 됩니다. 역행렬의 성분은 $g_{11}(u)^{-1}$입니다.
:::

:::check[$g$와 $h$가 $M$ 위의 리만 계량이면 점마다 더한 $g_p + h_p$도 리만 계량인가? 뺀 것은 어떤가?]
더한 것은 리만 계량입니다. 두 내적의 합은 대칭이고 쌍선형이며, $v \ne 0$이면 $g_p(v, v) + h_p(v, v) > 0$입니다. 성분은 두 매끄러운 함수의 합입니다. 뺀 것은 그렇지 않을 수 있습니다. $h = g$이고 $M \ne \emptyset$이면 뺀 것은 모든 점에서 영이므로 내적이 아닙니다.
:::
