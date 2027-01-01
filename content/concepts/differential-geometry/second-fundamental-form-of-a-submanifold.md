---
title: 부분다양체의 제2 기본 형식
title_en: "The Second Fundamental Form of a Submanifold"
aliases: ["법성분", "부분다양체의 법벡터", "부분다양체의 법공간", "부분다양체의 바인가르텐 공식", "second fundamental form of a submanifold", "normal component", "Weingarten formula"]
kind: theorem
field: differential-geometry
msc: ["53B25", "53A07"]
level: undergrad
summary: "큰 리만 다양체에 든 작은 다양체에서, 큰 쪽의 공변미분과 작은 쪽의 공변미분의 차가 한 점의 접벡터 두 개로만 정해지는 대칭 쌍선형사상이라는 것을 증명한다. 값은 법벡터이고, 공간 안의 곡면에서는 곡면론의 제2 기본 형식에 단위 법벡터를 곱한 것이다."
requires: [riemannian-metric, riemannian-metric-examples, connection-on-a-manifold, levi-civita-connection, covariant-derivative-along-a-map, connection-of-a-submanifold, smooth-manifold-in-rn, orthogonal-complement, isometry-of-riemannian-manifolds, second-fundamental-form, unit-normal-of-parametrized-surface, orthogonal-projection, tangent-vector-field-on-a-manifold, local-parametrization-of-a-manifold, tangent-space-of-a-manifold]
proof: full
sources:
  - ref: bishop-riemannian-geometry
    loc: "6.11 The Christoffel Symbols, Theorem 6.14, pp.42–43, Corollary 6.15, p.43; 9.2 Comparison Theorems, p.57"
    checked: original
    note: "Theorem 6.14는 이 항목의 증명이 쓰는 접성분을 다룬다. Corollary 6.15는 부분다양체의 곡선이 측지선인 것은 큰 다양체에서의 가속도가 부분다양체와 직교할 때라고 적으며, (2)를 곡선의 속도에 쓴 것과 같다. 57쪽은 기울기의 길이가 1인 함수의 등위 초곡면에서 단위 법벡터장을 공변미분한 것과의 내적을 second fundamental form 이라 부른다. 이 항목의 (3)에 의해 그것은 𝐁와 그 법벡터의 내적에 −1을 곱한 것이다. 이 항목의 증명은 국소 매개화를 따른 공변미분으로 적었다."
  - ref: mantegazza-oronzio-distance-functions
    loc: "2. Distance functions, p.4"
    checked: original
    note: "출처는 거리함수의 등위 초곡면에서 −g(∇_XY, ∂r)를 second fundamental form 이라 한다. 이 항목은 여차원을 1로 제한하지 않고 법벡터를 값으로 갖는 쌍선형사상으로 정한다. 초곡면에서 법벡터 ∂r와 내적하면 출처의 것에 −1을 곱한 값이 된다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
리만 계량은 [[riemannian-metric|리만 계량]], 제한한 계량과 유도 계량은 [[riemannian-metric-examples|리만 계량의 예]], $\mathfrak{X}(W)$와 $\nabla_vY$는 [[connection-on-a-manifold|접속]], 레비치비타 접속은 [[levi-civita-connection|레비치비타 접속]], $\mathfrak{X}(f)$와 공변미분 $\nabla_iV$는 [[covariant-derivative-along-a-map|사상을 따른 공변미분]], 접성분 $w^\top$은 [[connection-of-a-submanifold|부분다양체의 접속은 사영이다]]의 것이다. $N$, $m$, $n$은 자연수이고 $m$차원 [[smooth-manifold-in-rn|다양체]] $M$과 $n$차원 다양체 $\bar{M}$이 $M \subseteq \bar{M} \subseteq \mathbb{R}^N$을 만족한다. $\bar{g}$는 $\bar{M}$ 위의 리만 계량, $g = \bar{g}|_M$은 $M$으로 제한한 계량이고, $\bar{\nabla}$와 $\nabla$는 $\bar{g}$와 $g$의 레비치비타 접속이다.

**법벡터와 법성분.** $p \in M$이라 하자. 모든 $z \in T_pM$에서 $\bar{g}_p(w, z) = 0$인 $w \in T_p\bar{M}$을 $p$에서의 $M$의 **법벡터**(normal vector)라 하고, 그 전체를 $(T_pM)^\perp$로 쓴다. 이것은 $T_p\bar{M}$ 안에서 잡은 $T_pM$의 [[orthogonal-complement|직교 여공간]]이고 차원은 $n - m$이다. $w \in T_p\bar{M}$이면 $w^\perp = w - w^\top$을 $w$의 **법성분**(normal component)이라 한다. $w^\perp$는 법벡터이다.

다음이 성립한다.

1. (있고 하나뿐이다) $p \in M$마다 다음을 만족하는 함수
   $$
   \mathbf{B}_p : T_pM \times T_pM \to (T_pM)^\perp
   $$
   가 정확히 하나 있다. $p$를 품는 $M$의 열린집합 $W$와 $Y \in \mathfrak{X}(W)$, $p$를 품는 $\bar{M}$의 열린집합 $\bar{W}$와 $\bar{Y} \in \mathfrak{X}(\bar{W})$가 $\bar{W} \cap M \subseteq W$이고 $\bar{W} \cap M$에서 $\bar{Y} = Y$이면, 모든 $v \in T_pM$에서
   $$
   \bar{\nabla}_v\bar{Y} = \nabla_vY + \mathbf{B}_p(v, Y(p))
   $$
   이다. $\mathbf{B}_p$는 쌍선형이고 모든 $v, w \in T_pM$에서 $\mathbf{B}_p(v, w) = \mathbf{B}_p(w, v)$이다. 점마다 $\mathbf{B}_p$를 주는 $\mathbf{B}$를 $\bar{M}$ 안의 $M$의 **제2 기본 형식**(second fundamental form)이라 하고, $\mathbf{B}_p(v, w)$를 $\mathbf{B}(v, w)$로도 쓴다.
2. (사상을 따라) $Q$가 사상을 따른 공변미분의 것이고 $f : Q \to M$이 매끄러우며 $V, Z \in \mathfrak{X}(f)$라 하자. $V$는 $f$를 따른 $\bar{M}$의 벡터장이기도 하고
   $$
   \bar{\nabla}_iV = \nabla_iV + \mathbf{B}(\partial_if, V)
   $$
   이다. $q$에서의 값이 $\mathbf{B}(V(q), Z(q))$인 사상 $\mathbf{B}(V, Z)$는 매끄럽고 $f$를 따른 $\bar{M}$의 벡터장이다. 특히 $I$가 점이 둘 이상인 구간이고 $\gamma : I \to M$이 매끄러우면 $\bar{\nabla}_t\gamma' = \nabla_t\gamma' + \mathbf{B}(\gamma', \gamma')$이다.
3. (법벡터를 미분할 때)
   - (i) (2)의 $f$와 $V$에 대하여, $\nu$가 $f$를 따른 $\bar{M}$의 벡터장이고 모든 $q \in Q$에서 $\nu(q)$가 $f(q)$에서의 법벡터이면
     $$
     \begin{aligned}
     &\bar{g}(\bar{\nabla}_i\nu, V) \\
     &\quad = -\bar{g}(\nu, \mathbf{B}(\partial_if, V))
     \end{aligned}
     $$
     이다.
   - (ii) $p \in M$이고 $\xi \in (T_pM)^\perp$이면, 매끄러운 $\nu : M \to \mathbb{R}^N$이 있어 $\nu(p) = \xi$이고 모든 $x \in M$에서 $\nu(x) \in (T_xM)^\perp$이다.
4. (계량을 바꿀 때)
   - (i) $c > 0$이 실수이면 $c\bar{g}$에 대한 $M$의 제2 기본 형식은 $\mathbf{B}$이다.
   - (ii) $\bar{M}' \subseteq \mathbb{R}^{N'}$이 $n$차원 다양체, $\bar{g}'$이 그 위의 리만 계량, $M' \subseteq \bar{M}'$이 $m$차원 다양체이고 $\mathbf{B}'$이 $\bar{M}'$ 안의 $M'$의 제2 기본 형식이라 하자. $F : \bar{M} \to \bar{M}'$이 [[isometry-of-riemannian-manifolds|국소 등거리사상]]이고 $F(M) \subseteq M'$이면, 모든 $p \in M$과 $v, w \in T_pM$에서
     $$
     \begin{aligned}
     &d_pF\bigl(\mathbf{B}(v, w)\bigr) \\
     &\quad = \mathbf{B}'\bigl(d_pF(v), d_pF(w)\bigr)
     \end{aligned}
     $$
     이다.
5. (유클리드 공간 안에서) $\bar{M}$이 $\mathbb{R}^N$의 열린집합이고 $\bar{g}$가 유도 계량이라 하자. $\psi : U \to \mathbb{R}^N$은 $M$의 국소 매개화이고 $u \in U$이다.
   - (i) 모든 $i, j$에서 $\mathbf{B}(\partial_i\psi(u), \partial_j\psi(u)) = \bigl(\partial_i\partial_j\psi(u)\bigr)^\perp$이다. $\gamma : I \to M$이 (2)의 곡선이면 $\mathbf{B}(\gamma', \gamma') = (\gamma'')^\perp$이다.
   - (ii) $N = 3$, $m = 2$이면 모든 $h, k \in \mathbb{R}^2$에서
     $$
     \begin{aligned}
     &\mathbf{B}\bigl(D\psi(u)h, D\psi(u)k\bigr) \\
     &\quad = \langle \mathbf{II}_\psi(u)h, k \rangle\,\nu_\psi(u)
     \end{aligned}
     $$
     이다. $\mathbf{II}_\psi$는 정칙 매개 곡면 $\psi$의 [[second-fundamental-form|제2 기본 형식]], $\nu_\psi$는 그 [[unit-normal-of-parametrized-surface|단위 법벡터]]이다.
6. ($m = n$) $m = n$이면 법벡터는 $0$뿐이고 $\mathbf{B} = 0$이다.
:::

:::english
Let $M \subseteq \bar{M} \subseteq \mathbb{R}^N$ be manifolds of positive dimensions $m$ and $n$, $\bar{g}$ a Riemannian metric on $\bar{M}$ and $g = \bar{g}|_M$, with Levi-Civita connections $\bar{\nabla}$ and $\nabla$. Let $w^\top$ denote the tangential component.

**Normal vectors.** For $p \in M$, a vector $w \in T_p\bar{M}$ with $\bar{g}_p(w, z) = 0$ for all $z \in T_pM$ is a **normal vector** of $M$ at $p$. They form the orthogonal complement $(T_pM)^\perp$ of $T_pM$ in $T_p\bar{M}$, of dimension $n - m$. The **normal component** of $w \in T_p\bar{M}$ is $w^\perp = w - w^\top$, a normal vector.

1. (Existence and uniqueness) For each $p \in M$ there is exactly one function $\mathbf{B}_p : T_pM \times T_pM \to (T_pM)^\perp$ such that $\bar{\nabla}_v\bar{Y} = \nabla_vY + \mathbf{B}_p(v, Y(p))$ for all $v \in T_pM$, whenever $W$ is an open set of $M$ containing $p$, $Y \in \mathfrak{X}(W)$, $\bar{W}$ is an open set of $\bar{M}$ containing $p$ with $\bar{W} \cap M \subseteq W$, and $\bar{Y} \in \mathfrak{X}(\bar{W})$ equals $Y$ on $\bar{W} \cap M$. It is bilinear and symmetric. The family $\mathbf{B}$ is the **second fundamental form** of $M$ in $\bar{M}$; we also write $\mathbf{B}(v, w)$.
2. (Along a map) Let $Q$ be as for covariant derivatives along a map, $f : Q \to M$ smooth and $V, Z \in \mathfrak{X}(f)$. Then $V$ is also a vector field of $\bar{M}$ along $f$ and $\bar{\nabla}_iV = \nabla_iV + \mathbf{B}(\partial_if, V)$. The map $\mathbf{B}(V, Z)$ is smooth and is a vector field of $\bar{M}$ along $f$. In particular $\bar{\nabla}_t\gamma' = \nabla_t\gamma' + \mathbf{B}(\gamma', \gamma')$ for an interval $I$ with at least two points and smooth $\gamma : I \to M$.
3. (Differentiating normal vectors)
   - (i) Let $f$, $V$ be as in (2), and let $\nu$ be a vector field of $\bar{M}$ along $f$ such that $\nu(q)$ is a normal vector at $f(q)$ for all $q \in Q$. Then $\bar{g}(\bar{\nabla}_i\nu, V) = -\bar{g}(\nu, \mathbf{B}(\partial_if, V))$.
   - (ii) For $p \in M$ and $\xi \in (T_pM)^\perp$ there is a smooth $\nu : M \to \mathbb{R}^N$ with $\nu(p) = \xi$ and $\nu(x) \in (T_xM)^\perp$ for all $x \in M$.
4. (Changing the metric)
   - (i) For a real number $c > 0$, the second fundamental form of $M$ for $c\bar{g}$ is $\mathbf{B}$.
   - (ii) Let $\bar{M}' \subseteq \mathbb{R}^{N'}$ be an $n$-manifold with a Riemannian metric $\bar{g}'$, $M' \subseteq \bar{M}'$ an $m$-manifold, and $\mathbf{B}'$ its second fundamental form in $\bar{M}'$. If $F : \bar{M} \to \bar{M}'$ is a local isometry with $F(M) \subseteq M'$, then $d_pF(\mathbf{B}(v, w)) = \mathbf{B}'(d_pF(v), d_pF(w))$ for all $p \in M$ and $v, w \in T_pM$.
5. (Inside Euclidean space) Let $\bar{M}$ be an open set of $\mathbb{R}^N$ with the induced metric, $\psi : U \to \mathbb{R}^N$ a local parametrization of $M$ and $u \in U$.
   - (i) $\mathbf{B}(\partial_i\psi(u), \partial_j\psi(u)) = (\partial_i\partial_j\psi(u))^\perp$ for all $i, j$, and $\mathbf{B}(\gamma', \gamma') = (\gamma'')^\perp$ for a curve $\gamma$ as in (2).
   - (ii) If $N = 3$ and $m = 2$, then $\mathbf{B}(D\psi(u)h, D\psi(u)k) = \langle \mathbf{II}_\psi(u)h, k \rangle\,\nu_\psi(u)$ for all $h, k \in \mathbb{R}^2$, where $\mathbf{II}_\psi$ and $\nu_\psi$ are the second fundamental form and the unit normal of the regular parametrized surface $\psi$.
6. ($m = n$) If $m = n$, then $0$ is the only normal vector and $\mathbf{B} = 0$.
:::

## 직관

둥근 공 위를 일정한 속력으로 곧게 걷는 사람은 아무 가속도도 느끼지 않습니다. 그러나 공 밖에서 보면 그 사람은 공의 중심 쪽으로 계속 꺾이고 있습니다. 곡면을 벗어나지 않으려면 그만큼 꺾여야 하기 때문입니다. 제2 기본 형식은 이 꺾임을 잽니다. 밖에서 본 가속도에서 곡면 안의 가속도를 빼면 남는 것입니다.

놀라운 점은 남은 것이 길의 모양과 상관없이 그 순간의 속도만으로 정해진다는 것입니다. 벡터장을 미분할 때 나오는 "얼마나 빨리 변하는가"는 모두 접공간 안의 몫으로 들어가고, 법벡터 쪽에는 벡터의 값만 남습니다. 그래서 점마다 접벡터 둘을 넣으면 법벡터 하나가 나오는 쌍선형사상이 됩니다.

곡면론에서는 법벡터의 방향이 하나뿐이라 수로 적을 수 있었습니다. 여기서는 법벡터의 방향이 여럿일 수 있으므로 값을 벡터로 둡니다. 덕분에 법벡터의 부호를 고를 필요도 없습니다.

## 증명

:::idea
$M$의 국소 매개화 $\psi$를 $\bar{M}$으로 가는 사상으로 보고, 벡터장을 $\partial_j\psi$의 일차결합으로 적어 미분한다. 계수를 미분한 항은 접벡터이므로 법성분에는 계수의 값만 남는다.
:::

:::hint
$\bar{\nabla}_i\partial_j\psi = \bar{\nabla}_j\partial_i\psi$이다. 이것의 법성분으로 $\mathbf{B}$를 정하면 대칭이 바로 나온다.
:::

:::hint
법벡터장과 접벡터장의 내적은 늘 $0$이다. 이 식을 미분하면 (3)이 나온다.
:::

:::proof
"공변미분 (n)"은 [[covariant-derivative-along-a-map|사상을 따른 공변미분]], "사영 (n)"은 [[connection-of-a-submanifold|부분다양체의 접속은 사영이다]]의 번호이다. $w$를 $w^\top$과 $w^\perp$로 보내는 함수는 선형이고, $w$가 접벡터이면 $w^\perp = 0$이다. 법공간의 차원은 직교 여공간의 (4)에서 나온다.

**(1).** $p \in M$이라 하고 $\psi(u) = p$인 $M$의 국소 매개화 $\psi : U \to \mathbb{R}^N$을 잡는다. $\psi$를 $\bar{M}$으로 가는 사상으로 보고
$$
b_{ij} = \bigl(\bar{\nabla}_i\partial_j\psi(u)\bigr)^\perp
$$
라 하자. $\bar{\nabla}$의 비틀림이 없으므로 공변미분 (4)에 의해 $b_{ij} = b_{ji}$이다. $v = \sum_i \xi_i\partial_i\psi(u)$, $w = \sum_j \zeta_j\partial_j\psi(u)$에
$$
\mathbf{B}_p(v, w) = \sum_{i=1}^{m}\sum_{j=1}^{m} \xi_i\zeta_jb_{ij}
$$
를 주면 $\mathbf{B}_p$는 쌍선형이고 대칭이며 값은 법벡터이다.

$Y$, $\bar{Y}$가 진술의 것이라 하자. $U$를 줄여 $\psi(U) \subseteq \bar{W} \cap M$이라 해도 된다. $Y \circ \psi = \sum_j \eta_j\partial_j\psi$인 매끄러운 $\eta_j : U \to \mathbb{R}$가 있다(공변미분 (2)). $\bar{Y} \circ \psi = Y \circ \psi$이므로 공변미분 (1)의 (다)와 (가)에 의해
$$
\begin{aligned}
&\bar{\nabla}_{\partial_i\psi(u)}\bar{Y} = \bar{\nabla}_i(Y \circ \psi)(u) \\
&\quad = \sum_{j=1}^{m} \partial_i\eta_j(u)\,\partial_j\psi(u) \\
&\qquad + \sum_{j=1}^{m} \eta_j(u)\,\bar{\nabla}_i\partial_j\psi(u)
\end{aligned}
$$
이다. 첫째 합은 접벡터이므로 법성분은 $\sum_j \eta_j(u)b_{ij}$이다. $\xi_i$를 곱해 더하면 $(\bar{\nabla}_v\bar{Y})^\perp = \mathbf{B}_p(v, Y(p))$이다. 접성분은 사영 (1)의 (ii)에 의해 $\nabla_vY$이므로 식이 성립한다.

거꾸로 식을 만족하는 함수는 하나뿐이다. $w = \sum_j \zeta_j\partial_j\psi(u)$가 주어지면 $Y(\psi(u')) = \sum_j \zeta_j\partial_j\psi(u')$은 $\psi(U)$ 위의 매끄러운 접벡터장이고 $Y(p) = w$이다. 사영 (1)의 (i)에 의해 $\bar{W}$와 $\bar{Y}$가 있으므로 $\mathbf{B}_p(v, w)$는 $\bar{\nabla}_v\bar{Y} - \nabla_vY$로 정해진다. 따라서 $\mathbf{B}_p$는 $\psi$를 고르는 데에도 따르지 않는다. 특히 $\psi$의 모든 점에서
$$
\mathbf{B}(\partial_i\psi, \partial_j\psi) = (\bar{\nabla}_i\partial_j\psi)^\perp
$$
이다.

**(2).** $q \in Q$라 하자. $q$를 품는 조각 $Q'$을 잡아 $f(Q')$이 국소 매개화 $\psi$의 상에 들게 하고 $c = \psi^{-1} \circ f|_{Q'}$이라 하자. 공변미분 (2)에 의해 $V = \sum_j \nu_j(\partial_j\psi \circ c)$이고 $\nu_j$는 매끄럽다. 공변미분 (1)의 (가)와 (5)에 의해
$$
\begin{aligned}
&\bar{\nabla}_iV = \sum_{j=1}^{m} (\partial_i\nu_j)(\partial_j\psi \circ c) \\
&\quad + \sum_{j=1}^{m}\sum_{a=1}^{m} \nu_j(\partial_ic_a) \\
&\qquad\quad \cdot (\bar{\nabla}_a\partial_j\psi) \circ c
\end{aligned}
$$
이고, 법성분은 $\sum_{a,j} (\partial_ic_a)\nu_j\,\mathbf{B}(\partial_a\psi, \partial_j\psi) \circ c$이다. $\partial_if = \sum_a (\partial_ic_a)(\partial_a\psi \circ c)$이므로 이것은 $\mathbf{B}(\partial_if, V)$이다. 접성분은 사영 (2)에 의해 $\nabla_iV$이다.

매끄러움을 보자. $f = \psi$, $V = \partial_j\psi$로 두면 방금 보인 식에서 $\mathbf{B}(\partial_a\psi, \partial_j\psi) = \bar{\nabla}_a\partial_j\psi - \nabla_a\partial_j\psi$이고 오른쪽은 매끄럽다. $Z = \sum_k \zeta_k(\partial_k\psi \circ c)$라 하면 $Q'$에서 $\mathbf{B}(V, Z) = \sum_{j,k} \nu_j\zeta_k\,\mathbf{B}(\partial_j\psi, \partial_k\psi) \circ c$이므로 매끄럽다. 마지막 식은 $f = \gamma$, $V = \gamma'$인 경우이다.

**(3).** (i) $\bar{g}(\nu, V) = 0$이므로 공변미분 (3)에 의해
$$
0 = \bar{g}(\bar{\nabla}_i\nu, V) + \bar{g}(\nu, \bar{\nabla}_iV)
$$
이다. (2)로 $\bar{\nabla}_iV$를 바꾸면 $\nu$는 접벡터 $\nabla_iV$와 직교하므로 둘째 항은 $\bar{g}(\nu, \mathbf{B}(\partial_if, V))$이다.

(ii) $x \in M$에 $T_x\bar{M}$으로의 $\xi$의 표준내적에 대한 [[orthogonal-projection|직교사영]] $Z(x)$를 주자. $\xi \in T_p\bar{M}$이므로 $Z(p) = \xi$이고, [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 (7)에 의해 $Z$는 $\bar{M}$ 위의 매끄러운 접벡터장을 $M$으로 제한한 것이다. $\nu(x) = Z(x)^\perp$라 하면 $\nu(x)$는 법벡터이고 $\nu(p) = \xi^\perp = \xi$이다. 국소 매개화 $\psi$를 따라
$$
\begin{aligned}
&\nu \circ \psi = Z \circ \psi \\
&\quad - \sum_{k=1}^{m}\sum_{l=1}^{m} g^{kl}\,\bar{g}(Z \circ \psi, \partial_l\psi)\,\partial_k\psi
\end{aligned}
$$
이다. 뺀 합은 접벡터이고 $\partial_j\psi$와의 내적이 $\bar{g}(Z \circ \psi, \partial_j\psi)$이므로 접성분이기 때문이다. $g^{kl}$과 내적은 매끄러우므로([[riemannian-metric|리만 계량]]의 (2)의 (i), (3)의 (iii)) $\nu$는 매끄럽다([[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (5)).

**(4).** (i) $c\bar{g}$와 $cg$의 레비치비타 접속은 $\bar{\nabla}$와 $\nabla$이고(레비치비타 접속의 (5)의 (ii)) 직교한다는 것도 그대로이므로, (1)의 식을 만족하는 함수는 같다.

(ii) $F|_M : (M, g) \to (M', g')$은 계량을 보존하고([[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]]의 (3)의 (ii)) 두 차원이 모두 $m$이므로 국소 등거리사상이다. $g'$은 $\bar{g}'$을 $M'$으로 제한한 계량이다. $\psi(u) = p$인 $M$의 국소 매개화 $\psi$에 대하여 $\chi = F \circ \psi$라 하면, 미분의 연쇄법칙에 의해 $dF(\partial_j\psi) = \partial_j\chi$이다. 공변미분 (6)을 $F$와 $F|_M$에 쓰면
$$
\begin{aligned}
\bar{\nabla}'_i\partial_j\chi &= dF(\bar{\nabla}_i\partial_j\psi), \\
\nabla'_i\partial_j\chi &= dF(\nabla_i\partial_j\psi)
\end{aligned}
$$
이다. 빼면 (2)에 의해 $\mathbf{B}'(\partial_i\chi, \partial_j\chi) = dF(\mathbf{B}(\partial_i\psi, \partial_j\psi))$이다. 양쪽이 쌍선형이므로 모든 $v$, $w$에서 성립한다.

**(5).** (i) $\bar{\nabla}$는 표준 접속이므로(레비치비타 접속의 (6)의 (i)) 크리스토펠 기호가 모두 $0$이고, 공변미분 (2)에 의해 $\bar{\nabla}_i = \partial_i$이다. (2)의 식에서 법성분을 잡는다.

(ii) 단위 법벡터의 (1)에 의해 $(T_{\psi(u)}M)^\perp$는 $\nu_\psi(u)$가 생성하고 $\lVert \nu_\psi(u) \rVert = 1$이다($T_{\psi(u)}M$은 $\psi$의 접평면이다. [[tangent-space-of-a-manifold|다양체의 접공간]]의 (7)). 따라서 $(\partial_i\partial_j\psi(u))^\perp = \langle \partial_i\partial_j\psi(u), \nu_\psi(u) \rangle\nu_\psi(u)$이고, 계수는 $\mathbf{II}_\psi(u)$의 $(i, j)$ 성분이다(곡면의 제2 기본 형식의 (2)). $h_ik_j$를 곱해 더한다.

**(6).** $T_pM \subseteq T_p\bar{M}$이고 차원이 같으므로 $T_pM = T_p\bar{M}$이다. 자기 자신과 직교하는 벡터는 $0$뿐이다.
:::

## 예시와 반례

:::example[단위구면의 적도와 위도선]
$\mathbb{S}^2 \subseteq \mathbb{R}^3$에 유도 계량을 주고 $0 < a \le 1$, $b = \sqrt{1 - a^2}$, $\gamma(t) = (a\cos t, a\sin t, b)$라 합시다. $M$은 $\gamma$의 상인 원이고 $\bar{M} = \mathbb{S}^2$입니다. $\gamma''(t) = (-a\cos t, -a\sin t, 0)$을 $\mathbb{S}^2$의 접평면으로 사영하면
$$
\begin{aligned}
&\mathbf{B}(\gamma', \gamma') \\
&\quad = ab\,(-b\cos t, -b\sin t, a)
\end{aligned}
$$
입니다. 이것은 원의 접선과 직교하므로 이미 법벡터입니다. 적도($a = 1$)에서는 $0$이고, 다른 위도선에서는 극 쪽을 가리킵니다.
:::

:::example[두 원의 곱]
$M = \mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$에 유도 계량을 주고 $\bar{M} = \mathbb{R}^4$라 합시다. 국소 매개화 $\psi(s, t) = (\cos s, \sin s, \cos t, \sin t)$에서 $\partial_1\partial_1\psi = (-\cos s, -\sin s, 0, 0)$, $\partial_2\partial_2\psi = (0, 0, -\cos t, -\sin t)$, $\partial_1\partial_2\psi = 0$이고 셋 모두 접공간과 직교합니다. 따라서 $\mathbf{B}(\partial_1\psi, \partial_1\psi)$와 $\mathbf{B}(\partial_2\psi, \partial_2\psi)$는 서로 직교하는 두 법벡터입니다. 법벡터 하나의 실수배로는 적을 수 없습니다.
:::

:::counterexample[연장의 미분 전체는 값으로 정해지지 않는다]
$M = \{x \in \mathbb{R}^2 : x_2 = 0\}$, $\bar{M} = \mathbb{R}^2$에 유도 계량을 줍시다. $Y(x) = x_1e_1$과 $Y'(x) = 0$은 원점에서 값이 같지만 $\nabla_{e_1}Y = e_1$이고 $\nabla_{e_1}Y' = 0$입니다. 공변미분은 점에서의 값만으로 정해지지 않습니다. 값만으로 정해지는 것은 법성분이고, 이 예에서는 둘 다 $0$입니다.
:::

## 확인 질문

:::check[$\bar{M}$ 안의 $M$의 제2 기본 형식이 $0$이 아닌데 $M$의 측지선 $\gamma$에서 $\mathbf{B}(\gamma', \gamma') = 0$일 수 있는가?]
있습니다. 원기둥 $\{x \in \mathbb{R}^3 : x_1^2 + x_2^2 = 1\}$의 세로 직선은 $\gamma'' = 0$이므로 그렇습니다. 가로 원에서는 $\gamma'' \ne 0$이고 이것이 법벡터이므로 $\mathbf{B}(\gamma', \gamma') \ne 0$입니다.
:::

:::check[$\mathbf{B}(v, v)$를 모든 $v$에서 알면 $\mathbf{B}$를 아는가?]
압니다. 쌍선형이고 대칭이므로 $2\mathbf{B}(v, w) = \mathbf{B}(v + w, v + w) - \mathbf{B}(v, v) - \mathbf{B}(w, w)$입니다.
:::
