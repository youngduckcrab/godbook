---
title: 리만 계량의 예
title_en: "Examples of Riemannian Metrics"
aliases: ["유도 계량", "제한한 계량", "곱 계량", "상반공간의 계량", "induced metric", "product metric", "warped product metric"]
kind: proposition
field: differential-geometry
msc: ["53B20", "53C20"]
level: undergrad
summary: "리만 계량을 만드는 방법을 모은다. 표준내적이나 더 큰 다양체의 계량을 제한하는 것, 열린집합에서 행렬값 함수로 정하는 것, 곱과 양의 함수배, 부분공간의 내적 하나를 모든 점에 주는 것을 다루고, 극좌표의 성분과 상반공간의 계량을 계산하며, 끌어온 것이 계량이 아닌 예를 든다."
requires: [riemannian-metric, smooth-manifold-in-rn, tangent-space-of-a-manifold, local-parametrization-of-a-manifold, smooth-map-on-a-subset, standard-inner-product, rn-identifications-and-concatenation, first-fundamental-form, subspace, derivatives-of-cosine-and-sine, circle-curve, smooth-manifold-examples, extension-to-a-basis]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Basics of Riemannian manifolds 절 (원고 78–94행)"
    checked: original
    note: "78–80행이 유클리드 계량을, 88행이 ℝᵏ 에 매장된 다양체에 표준내적을 제한해 얻는 계량을 든다. 94행은 끌어온 것이 퇴화하지 않으려면 잠김이라는 조건이 필요하다고 적는다. (1)과 (6)이 이에 해당한다."
  - ref: martelli-geometric-topology
    loc: "1.2.1 Metric tensor, Example 1.2.2, Example 1.2.3, p.16; 1.2.10 Constant sectional curvature, Remark 1.2.15, p.21; 2.1.8 The half-space model, Proposition 2.1.23, p.53–54"
    checked: original
    note: "Example 1.2.2 가 유클리드 공간, Example 1.2.3 이 부분다양체로의 제한이고, Remark 1.2.15 가 계량에 양의 상수를 곱하는 것을 다룬다. (1), (5)가 이에 해당한다. 증명은 직접 썼다. (3)의 (iii)의 집합과 계량은 출처가 2.1.8절에서 쌍곡공간의 상반공간 모형으로 쓰는 것과 같고, 계량의 식은 Proposition 2.1.23 에 있다. 출처는 그 식을 원판 모형의 계량을 반전으로 옮겨 얻는다."
  - ref: bishop-riemannian-geometry
    loc: "2.2 Products, p.10; 4.6 Induced semi-Riemannian metrics, p.26"
    checked: original
    note: "2.2절이 두 인자의 계량으로 곱의 리만 계량을 만든다고 적는다. (4)에서 φ 가 상수 1 인 경우이다. 4.6절은 잠김으로 끌어온 계량이 리만 계량이라는 것을 적는다. (1)은 포함사상에 대한 이 말에 해당한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 길이 함수의 기호 충돌, 인용 번호 하나, 반례의 빠진 까닭을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$N$, $N'$, $m$, $\ell$, $n$은 자연수이다. 리만 계량과 그 성분, 행렬 $G_\psi$, 노름 $|v|_g$는 [[riemannian-metric|리만 계량]]의 것이고, 다양체와 곱 $M \frown L$은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 접공간은 [[tangent-space-of-a-manifold|다양체의 접공간]], 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]], 매끄러운 함수는 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다. $\langle \cdot, \cdot \rangle$과 $\lVert \cdot \rVert$는 [[standard-inner-product|표준내적]]과 그 노름이고, $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다. $M \subseteq \mathbb{R}^N$은 $m$차원 다양체, $L \subseteq \mathbb{R}^{N'}$은 $\ell$차원 다양체이다.

다음이 성립한다.

1. (제한한 계량)
   - (i) $v, w \in T_pM$에서 $g_p(v, w) = \langle v, w \rangle$로 정한 $g$는 $M$ 위의 리만 계량이다. 이것을 $\mathbb{R}^N$에서 온 **유도 계량**(induced metric)이라 한다. 이때 $|v|_g = \lVert v \rVert$이고, 국소 매개화 $\psi$에 대하여 $G_\psi(u) = [D\psi(u)]^T[D\psi(u)]$이다. $N = 3$, $m = 2$이면 $G_\psi(u)$는 [[first-fundamental-form|제1 기본 형식]] $\mathbf{I}_\psi(u)$이다.
   - (ii) $\bar{M} \subseteq \mathbb{R}^N$이 차원이 자연수인 다양체이고 $\bar{g}$가 $\bar{M}$ 위의 리만 계량이며 $M \subseteq \bar{M}$이라 하자. $v, w \in T_pM$에서 $g_p(v, w) = \bar{g}_p(v, w)$로 정한 $g$는 $M$ 위의 리만 계량이다. 이것을 $\bar{g}$를 $M$으로 **제한한 계량**이라 하고 $\bar{g}|_M$으로 쓴다.
2. (극좌표) $M = \mathbb{R}^2 - \{0\}$에 유도 계량을 주자. $r > 0$과 $\theta$가 실수이면, $(r, \theta)$를 품고 $\{(s, \tau) : s > 0\}$에 포함되는 열린집합 $U \subseteq \mathbb{R}^2$가 있어 $\psi(s, \tau) = (s\cos\tau, s\sin\tau)$로 정한 $\psi : U \to \mathbb{R}^2$는 $M$의 국소 매개화이고, 모든 $(s, \tau) \in U$에서
   $$
   G_\psi(s, \tau) = \begin{pmatrix} 1 & 0 \\ 0 & s^2 \end{pmatrix}
   $$
   이다. $M$의 모든 점은 이런 $\psi$의 상에 든다.
3. (열린집합의 계량) $U \subseteq \mathbb{R}^n$이 열린집합이라 하자.
   - (i) $H(p)$가 $p \in U$마다 정해진 $n \times n$ 양의 정부호 대칭행렬이고 모든 성분이 $U$에서 매끄러우면, $g_p(v, w) = \langle H(p)v, w \rangle$로 정한 $g$는 $U$ 위의 리만 계량이다. 거꾸로 $U$ 위의 모든 리만 계량은 이런 $H$ 정확히 하나로 정해지고, $H(p)$는 $u$에서의 값이 $u$인 국소 매개화 $U \to \mathbb{R}^n$에 대한 행렬이다.
   - (ii) $\lambda : U \to \mathbb{R}$가 매끄럽고 값이 모두 양수이면 $g_p(v, w) = \lambda(p)\langle v, w \rangle$는 $U$ 위의 리만 계량이고 $|v|_g = \sqrt{\lambda(p)}\,\lVert v \rVert$이다.
   - (iii) (**상반공간**) $\mathsf{U}^n = \{x \in \mathbb{R}^n : x_n > 0\}$에서 $g_p(v, w) = p_n^{-2}\langle v, w \rangle$로 정한 $g$는 리만 계량이고 $|v|_g = \lVert v \rVert / p_n$이다.
4. (곱) $g$가 $M$ 위의, $h$가 $L$ 위의 리만 계량이고 $\phi : M \to \mathbb{R}$가 매끄럽고 값이 모두 양수라 하자. $p \in M$, $q \in L$, $v, v' \in T_pM$, $w, w' \in T_qL$에서
   $$
   \begin{aligned}
   &k_{p \frown q}(v \frown w, v' \frown w') \\
   &\quad = g_p(v, v') + \phi(p)^2h_q(w, w')
   \end{aligned}
   $$
   로 정한 $k$는 $M \frown L$ 위의 리만 계량이고 $|v \frown w|_k^2 = |v|_g^2 + \phi(p)^2|w|_h^2$이다. $k$를 $g \oplus \phi^2h$로 쓰고, $\phi$의 값이 모두 $1$이면 **곱 계량**(product metric) $g \oplus h$라 한다. $\psi : U \to \mathbb{R}^N$과 $\chi : U' \to \mathbb{R}^{N'}$이 $M$과 $L$의 국소 매개화이면 $u \frown u'$에서의 값이 $\psi(u) \frown \chi(u')$인 사상은 $M \frown L$의 국소 매개화이고, 그것에 대한 $k$의 행렬은 앞의 $m$개 첨자끼리는 $G_\psi(u)$, 뒤의 $\ell$개 첨자끼리는 $\phi(\psi(u))^2$을 곱한 $h$의 행렬이며 나머지 성분은 $0$이다.
5. (양의 함수배) $g$가 $M$ 위의 리만 계량이고 $f : M \to \mathbb{R}$가 매끄럽고 값이 모두 양수이면, $(fg)_p(v, w) = f(p)g_p(v, w)$로 정한 $fg$는 리만 계량이고 $|v|_{fg} = \sqrt{f(p)}\,|v|_g$이다. 특히 $c > 0$이 실수이면 $cg$는 리만 계량이고 $|v|_{cg} = \sqrt{c}\,|v|_g$이다.
6. (계량이 아닌 것) $F : \mathbb{R}^1 \to \mathbb{R}^1$, $F(te_1) = t^3e_1$에 대하여 $g_{te_1}(v, w) = \langle DF(te_1)v, DF(te_1)w \rangle$로 정한 $g$는 $g_{te_1}(v, w) = 9t^4v_1w_1$이다. 이것은 $t = 0$에서 내적이 아니므로 $\mathbb{R}^1$ 위의 리만 계량이 아니다.
7. (부분공간의 내적) $E$가 $\mathbb{R}^N$의 $m$차원 [[subspace|부분공간]]이고 $\beta$가 $E$ 위의 내적이면, $E$는 $m$차원 다양체이고 모든 점에서의 접공간이 $E$이며, 모든 $p \in E$에서 $g_p = \beta$로 정한 $g$는 리만 계량이다. $b_1, \dots, b_m$이 $E$의 기저이면 $\psi(u) = u_1b_1 + \cdots + u_mb_m$으로 정한 $\psi : \mathbb{R}^m \to \mathbb{R}^N$은 상이 $E$인 국소 매개화이고, $g^\psi_{ij}$는 값이 $\beta(b_i, b_j)$인 상수함수이다. 특히 $E = T_pM$이고 $\beta$가 $M$ 위의 리만 계량의 $p$에서의 내적일 때에 쓸 수 있다.
:::

:::english
Let $N$, $N'$, $m$, $\ell$, $n$ be positive integers, and let $M \subseteq \mathbb{R}^N$ and $L \subseteq \mathbb{R}^{N'}$ be manifolds of dimensions $m$ and $\ell$.

1. (Restricted metrics)
   - (i) $g_p(v, w) = \langle v, w \rangle$ for $v, w \in T_pM$ defines a Riemannian metric on $M$, the **induced metric** from $\mathbb{R}^N$. Here $|v|_g = \lVert v \rVert$, and $G_\psi(u) = [D\psi(u)]^T[D\psi(u)]$ for a local parametrization $\psi$. If $N = 3$ and $m = 2$, $G_\psi(u)$ is the first fundamental form $\mathbf{I}_\psi(u)$.
   - (ii) Let $\bar{M} \subseteq \mathbb{R}^N$ be a manifold of positive dimension with a Riemannian metric $\bar{g}$ and let $M \subseteq \bar{M}$. Then $g_p(v, w) = \bar{g}_p(v, w)$ for $v, w \in T_pM$ defines a Riemannian metric on $M$, the **restriction** $\bar{g}|_M$ of $\bar{g}$ to $M$.
2. (Polar coordinates) Give $M = \mathbb{R}^2 - \{0\}$ the induced metric. For real $r > 0$ and $\theta$ there is an open set $U \subseteq \mathbb{R}^2$ containing $(r, \theta)$ and contained in $\{(s, \tau) : s > 0\}$ such that $\psi : U \to \mathbb{R}^2$, $\psi(s, \tau) = (s\cos\tau, s\sin\tau)$, is a local parametrization of $M$, and $G_\psi(s, \tau)$ is the diagonal matrix with entries $1$, $s^2$ for all $(s, \tau) \in U$. Every point of $M$ lies in the image of such a $\psi$.
3. (Metrics on open sets) Let $U \subseteq \mathbb{R}^n$ be open.
   - (i) If $H(p)$ is a symmetric positive definite $n \times n$ matrix for each $p \in U$ with entries smooth on $U$, then $g_p(v, w) = \langle H(p)v, w \rangle$ defines a Riemannian metric on $U$. Conversely every Riemannian metric on $U$ comes from exactly one such $H$, and $H(p)$ is its matrix with respect to the local parametrization $U \to \mathbb{R}^n$ with value $u$ at $u$.
   - (ii) If $\lambda : U \to \mathbb{R}$ is smooth with positive values, $g_p(v, w) = \lambda(p)\langle v, w \rangle$ is a Riemannian metric on $U$ with $|v|_g = \sqrt{\lambda(p)}\,\lVert v \rVert$.
   - (iii) (**Upper half-space**) On $\mathsf{U}^n = \{x \in \mathbb{R}^n : x_n > 0\}$, $g_p(v, w) = p_n^{-2}\langle v, w \rangle$ is a Riemannian metric with $|v|_g = \lVert v \rVert / p_n$.
4. (Products) Let $g$ and $h$ be Riemannian metrics on $M$ and $L$ and let $\phi : M \to \mathbb{R}$ be smooth with positive values. Then $k_{p \frown q}(v \frown w, v' \frown w') = g_p(v, v') + \phi(p)^2h_q(w, w')$, for $p \in M$, $q \in L$, $v, v' \in T_pM$, $w, w' \in T_qL$, defines a Riemannian metric on $M \frown L$, and $|v \frown w|_k^2 = |v|_g^2 + \phi(p)^2|w|_h^2$. We write $k = g \oplus \phi^2h$; if $\phi$ is constantly $1$ this is the **product metric** $g \oplus h$. If $\psi : U \to \mathbb{R}^N$ and $\chi : U' \to \mathbb{R}^{N'}$ are local parametrizations of $M$ and $L$, the map with value $\psi(u) \frown \chi(u')$ at $u \frown u'$ is a local parametrization of $M \frown L$, and the matrix of $k$ with respect to it is $G_\psi(u)$ on the first $m$ indices, $\phi(\psi(u))^2$ times the matrix of $h$ on the last $\ell$ indices, and $0$ elsewhere.
5. (Positive multiples) If $g$ is a Riemannian metric on $M$ and $f : M \to \mathbb{R}$ is smooth with positive values, then $(fg)_p(v, w) = f(p)g_p(v, w)$ defines a Riemannian metric with $|v|_{fg} = \sqrt{f(p)}\,|v|_g$. In particular, for real $c > 0$, $cg$ is a Riemannian metric and $|v|_{cg} = \sqrt{c}\,|v|_g$.
6. (Not a metric) For $F : \mathbb{R}^1 \to \mathbb{R}^1$, $F(te_1) = t^3e_1$, put $g_{te_1}(v, w) = \langle DF(te_1)v, DF(te_1)w \rangle$. Then $g_{te_1}(v, w) = 9t^4v_1w_1$. This is not an inner product at $t = 0$, so $g$ is not a Riemannian metric on $\mathbb{R}^1$.
7. (An inner product on a subspace) Let $E$ be an $m$-dimensional subspace of $\mathbb{R}^N$ and $\beta$ an inner product on $E$. Then $E$ is an $m$-dimensional manifold whose tangent space at every point is $E$, and $g_p = \beta$ for all $p \in E$ defines a Riemannian metric. If $b_1, \dots, b_m$ is a basis of $E$, then $\psi : \mathbb{R}^m \to \mathbb{R}^N$, $\psi(u) = u_1b_1 + \cdots + u_mb_m$, is a local parametrization with image $E$, and $g^\psi_{ij}$ is constant with value $\beta(b_i, b_j)$. In particular this applies to $E = T_pM$ with the inner product at $p$ of a Riemannian metric on $M$.
:::

## 직관

계량을 만드는 가장 손쉬운 길은 이미 있는 자를 빌리는 것입니다. 구면은 $\mathbb{R}^3$ 안에 있으므로 구면의 접벡터를 $\mathbb{R}^3$의 자로 재면 됩니다. 이것이 유도 계량이고, 곡면론의 제1 기본 형식은 이것을 매개화의 좌표로 적은 것입니다.

열린집합에서는 접공간이 모두 $\mathbb{R}^n$이므로 계량은 양의 정부호 행렬을 값으로 갖는 매끄러운 함수와 같습니다. 밖에서 빌려 온 자가 아니어도 됩니다. 상반공간의 계량은 바닥 $x_n = 0$에 가까울수록 같은 화살표를 더 길게 재는 자입니다. 모든 방향을 똑같이 늘리므로 각은 표준내적으로 잰 것과 같습니다.

극좌표의 행렬은 둘째 좌표 $\tau$를 조금 바꿀 때 실제로 움직이는 거리가 반지름 $s$에 비례한다는 것을 말합니다. 평면의 계량은 그대로인데 좌표를 바꾸니 성분이 상수가 아니게 되었습니다. 성분이 상수가 아니라는 것만으로는 평면과 다른 기하라고 말할 수 없습니다.

## 증명

:::idea
대부분은 계량을 $\langle H(p)v, w \rangle$의 꼴로 쓰고 $H$의 성분이 매끄럽다는 것만 보면 된다. 극좌표는 역함수 정리로 국소 매개화임을 보이고 야코비 행렬을 곱한다.
:::

:::hint
(1)의 (ii)에서 $\bar{g}$를 나타내는 행렬값 사상은 $\bar{M}$ 전체에서 정해져 있다. 그것을 $M$으로 제한하면 무엇이 되는가?
:::

:::proof
아래에서 "계량 (n)"은 [[riemannian-metric|리만 계량]]의 번호이다.

**(1).** (ii) 계량 (3)의 (i)을 $\bar{g}$에 써서 얻은 행렬값 사상을 $\hat{G}$라 하자. $M \subseteq \bar{M}$이므로 $p \in M$이면 $T_pM \subseteq T_p\bar{M}$이고([[tangent-space-of-a-manifold|다양체의 접공간]]의 (5)), $v, w \in T_pM$에서 $g_p(v, w) = \langle \hat{G}(p)v, w \rangle$이다. $\hat{G}$를 $M$으로 제한한 것의 성분은 매끄럽고 $v \ne 0$이면 $\bar{g}_p(v, v) > 0$이므로 계량 (3)의 (ii)에 의해 $g$는 리만 계량이다.

(i) 계량 (3)의 (ii)에서 모든 $p$에 단위행렬을 준 경우이다. $\partial_i\psi(u)$는 $[D\psi(u)]$의 $i$번째 열이므로 $\langle \partial_i\psi(u), \partial_j\psi(u) \rangle$는 $[D\psi(u)]^T[D\psi(u)]$의 $(i, j)$ 성분이다. 마지막 문장은 제1 기본 형식의 (1)이다.

**(2).** $\psi$를 $\{(s, \tau) : s > 0\}$ 전체에서 같은 식으로 정하면 매끄럽고 값이 $M$에 든다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]에 의해
$$
[D\psi(s, \tau)] = \begin{pmatrix} \cos\tau & -s\sin\tau \\ \sin\tau & s\cos\tau \end{pmatrix}
$$
이고 행렬식은 $s > 0$이므로 전미분은 가역이다. [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (1)의 (iii)에 의해 $(r, \theta)$를 품는 열린집합 $U$가 있어 $\psi(U)$는 열린집합이고 $\psi : U \to \psi(U)$는 매끄러운 미분동형이다. [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (3)에 의해 $\psi|_U$는 $M$의 국소 매개화이다. 위 행렬의 두 열의 노름의 제곱은 $1$과 $s^2$이고 두 열의 내적은 $0$이므로 (1)의 (i)에서 행렬의 식이 나온다. $x \in M$이면 $r = \lVert x \rVert > 0$이고, $r^{-1}x$는 노름이 $1$이므로 $r^{-1}x = (\cos\theta, \sin\theta)$인 실수 $\theta$가 있다([[circle-curve|원 곡선]]의 (1)의 (iii)).

**(3).** $U$의 모든 점에서 접공간은 $\mathbb{R}^n$이다(다양체의 접공간의 (5)). (i)의 앞부분은 계량 (3)의 (ii)이다. 거꾸로 $g$가 $U$ 위의 리만 계량이면, $u$에서의 값이 $u$인 사상 $U \to \mathbb{R}^n$은 국소 매개화이고 그 전미분은 항등사상이므로 계량 (2)의 (i)에 의해 $H(p)$를 이 매개화에 대한 행렬로 두면 된다. $\langle H(p)e_j, e_i \rangle = g_p(e_j, e_i)$이므로 $H$는 하나뿐이다.

(ii)는 $H(p) = \lambda(p)I_n$인 경우이고, (iii)은 $\mathsf{U}^n$이 열린집합이고 $\lambda(p) = p_n^{-2}$가 그 위에서 매끄럽고 양수인 경우이다.

**(4).** $M \frown L$은 $m + \ell$차원 다양체이고([[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (3)), $p \frown q$에서의 접공간의 원소는 $v \in T_pM$, $w \in T_qL$로 $v \frown w$라 정확히 한 가지로 쓰인다(다양체의 접공간의 (6)). 따라서 $k_{p \frown q}$가 정해진다. $g$, $h$에 대한 계량 (3)의 (i)의 행렬값 사상을 $\hat{G}$, $\hat{H}$라 하고, $H(p \frown q)$를 앞의 $N$개 첨자끼리는 $\hat{G}(p)$, 뒤의 $N'$개 첨자끼리는 $\phi(p)^2\hat{H}(q)$이고 나머지 성분은 $0$인 대칭행렬이라 하자. 그러면
$$
\begin{aligned}
&k_{p \frown q}(v \frown w, v' \frown w') \\
&\quad = \langle H(p \frown q)(v \frown w), v' \frown w' \rangle
\end{aligned}
$$
이고 $H$의 성분은 매끄럽다. $v \frown w \ne 0$이면 $v \ne 0$이거나 $w \ne 0$이므로 $|v|_g^2 + \phi(p)^2|w|_h^2 > 0$이다. 계량 (3)의 (ii)에 의해 $k$는 리만 계량이다.

$U \frown U'$은 $\mathbb{R}^{m+\ell}$의 열린집합이고(ℝᴺ 안의 매끄러운 다양체의 (1)의 (i)과 (3)), $\psi(U) \frown \chi(U')$은 $M \frown L$에서 열린집합이다. $u \frown u'$에서의 값이 $\psi(u) \frown \chi(u')$인 전단사는 매끄럽고, 그 역은 $p \frown q$에서의 값이 $\psi^{-1}(p) \frown \chi^{-1}(q)$이므로 매끄럽다. 국소 매개화, 그래프, 방정식의 (3)에 의해 이것은 국소 매개화이다. 그 편도함수는 $i \le m$이면 $\partial_i\psi(u) \frown 0$, $i = m + j$이면 $0 \frown \partial_j\chi(u')$이므로 행렬은 진술과 같다.

**(5).** 국소 매개화 $\psi$에 대한 $fg$의 성분은 매끄러운 함수 $(f \circ \psi)g^\psi_{ij}$이고, $f(p) > 0$이므로 $f(p)g_p$는 내적이다.

**(6).** $DF(te_1)v = 3t^2v$이므로 식이 나온다. $t = 0$이면 $g_0(e_1, e_1) = 0$인데 $e_1 \ne 0$이므로 $g_0$은 내적이 아니다.

**(7).** 첫 문장의 다양체와 접공간은 [[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (4)이다. $\psi$는 선형사상이므로 매끄럽고 $D\psi(u) = \psi$는 단사이며 상은 $E$이다. $\psi^{-1} : E \to \mathbb{R}^m$은 $\mathbb{R}^N$ 위의 선형사상의 제한이므로 매끄럽다($E$의 기저를 $\mathbb{R}^N$의 기저로 늘려 나머지 기저벡터를 $0$으로 보낸다. [[extension-to-a-basis|일차독립인 열을 기저로 늘리기]]의 (2)). 따라서 $\psi$는 국소 매개화이다. $\partial_i\psi(u) = b_i$이므로 $g^\psi_{ij}(u) = \beta(b_i, b_j)$이고, 상수함수는 매끄러우므로 계량 (1)에 의해 $g$는 리만 계량이다.
:::

## 예시와 반례

:::example[구면의 두 각]
$\mathbb{S}^2 \subseteq \mathbb{R}^3$에 유도 계량을 주고 $0 < s < \pi$에서 $\psi(s, \tau) = (\sin s\cos\tau, \sin s\sin\tau, \cos s)$를 생각합시다. 두 편도함수는
$$
\begin{aligned}
\partial_1\psi &= (\cos s\cos\tau, \\
&\qquad \cos s\sin\tau, -\sin s), \\
\partial_2\psi &= (-\sin s\sin\tau, \\
&\qquad \sin s\cos\tau, 0)
\end{aligned}
$$
입니다. 첫째의 노름의 제곱은 $1$, 둘째는 $\sin^2 s$, 내적은 $0$입니다. 따라서 $\psi$가 국소 매개화가 되도록 정의역을 줄이면 행렬은 대각성분이 $1$, $\sin^2 s$인 대각행렬입니다. 극좌표의 $s^2$이 $\sin^2 s$로 바뀌었습니다.
:::

:::example[원기둥은 곱이다]
원 $\mathbb{S}^1$과 $\mathbb{R}^1$에 유도 계량을 주면, $\mathbb{S}^1 \frown \mathbb{R}^1 \subseteq \mathbb{R}^3$의 곱 계량은 $\mathbb{R}^3$에서 온 유도 계량과 같습니다. $\langle v \frown w, v' \frown w' \rangle = \langle v, v' \rangle + \langle w, w' \rangle$이기 때문입니다.
:::

:::counterexample[성분이 달라도 같은 계량일 수 있다]
$\mathbb{R}^2$의 대각선 $M = \{(t, t) : t \in \mathbb{R}\}$에 유도 계량을 주고 $\psi(te_1) = (t, t)$로 매개화하면 성분은 $g_{11} = 2$입니다. $\chi(te_1) = (t/\sqrt{2}, t/\sqrt{2})$로 매개화하면 같은 계량의 성분이 $1$입니다. 성분은 계량만이 아니라 매개화에도 달려 있으므로, 성분이 다르다는 것에서 계량이 다르다고 말할 수 없습니다.
:::

## 확인 질문

:::check[$U = \{(s, \tau) : s > 0\} \subseteq \mathbb{R}^2$에서 행렬이 대각성분 $1$, $s^2$인 대각행렬인 계량은 평면의 계량인가?]
$U$ 위의 리만 계량입니다. $s > 0$이므로 행렬은 양의 정부호이고 성분은 매끄러워 (3)의 (i)을 쓸 수 있습니다. 그러나 이것은 $U$에 표준내적을 제한한 유도 계량과 다릅니다. 유도 계량의 행렬은 모든 점에서 단위행렬이기 때문입니다. (2)는 $U$의 작은 열린집합을 $\mathbb{R}^2 - \{0\}$으로 옮기면 이 계량이 평면의 유도 계량에 맞는다고 말합니다.
:::

:::check[$n = 1$일 때 상반공간 $\mathsf{U}^1$의 계량은 무엇인가?]
$\mathsf{U}^1 = \{te_1 : t > 0\}$이고 $g_{te_1}(v, w) = t^{-2}v_1w_1$입니다. 접벡터 $e_1$의 길이는 $1/t$이므로, $0$에 가까운 점에서는 같은 화살표를 더 길게 잽니다.
:::
