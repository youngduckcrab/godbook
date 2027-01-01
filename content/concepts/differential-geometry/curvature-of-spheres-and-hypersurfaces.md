---
title: 구면과 초곡면의 곡률
title_en: "Curvature of Spheres and Hypersurfaces"
aliases: ["구면의 단면곡률", "초곡면의 단면곡률", "그래프의 단면곡률", "포물면의 곡률", "sectional curvature of the sphere", "curvature of a hypersurface", "compact hypersurface has a point of positive curvature"]
kind: proposition
field: differential-geometry
msc: ["53B25", "53A07"]
level: undergrad
summary: "반지름이 r인 구면의 단면곡률이 차원에 상관없이 반지름의 제곱의 역수로 일정하다는 것을 증명한다. 초곡면에서는 제2 기본 형식을 대각으로 만드는 정규직교 기저를 잡아 단면곡률을 두 수의 곱으로 쓰고, 그래프의 곡률을 계산한다. 콤팩트인 초곡면에는 모든 평면의 단면곡률이 양수인 점이 있다는 것도 보인다."
requires: [riemannian-metric-examples, riemann-curvature-tensor, sectional-curvature, ricci-and-scalar-curvature, second-fundamental-form-of-a-submanifold, smooth-manifold-in-rn, riemannian-metric, subspace, orthonormal-basis, principal-curvatures, compact-space, gauss-equation-of-a-submanifold, riemannian-geodesic-examples, riesz-representation-theorem, self-adjoint-map, spectral-theorem, shape-operator, smooth-manifold-examples, local-parametrization-of-a-manifold, second-derivative-test, extreme-value-theorem-for-compact-spaces, curvature-examples]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "1.2.10 Constant sectional curvature, Example 1.2.16, Figure 1.4, p.21"
    checked: original
    note: "출처는 반지름 R인 구면의 곡률이 1/R²로 일정하다고 증명 없이 적는다. (1)은 이것을 가우스 방정식으로 증명한 것이다. 그림의 원기둥은 곡률이 0인 곡면의 예이고, 반례 '콤팩트라는 가정을 뺄 수 없다'와 같은 곡면이다."
  - ref: bishop-riemannian-geometry
    loc: "4.6 Induced semi-Riemannian metrics, Example 4.5, p.27; 5.3 Length and Energy, Example 5.15, p.34"
    checked: original
    note: "Example 4.5는 반지름이 R인 구면의 등거리사상이 정규직교 틀을 아무 틀로나 옮긴다는 것에서 곡률이 일정하다는 것을 얻고, 값은 정하지 않는다. Example 5.15는 야코비 방정식의 예로 단위구면의 곡률을 적는다. (1)에서 반지름을 1로 둔 값과 맞는다."
  - ref: chua-riemannian-geometry
    loc: "Sectional curvature 소소절 (원고 380–402행), Other curvatures 소소절 (원고 432–439행), Low dimensions 소소절 (원고 441–454행), Bonnet–Myers diameter theorem 소소절의 구면의 예 (원고 1922–1935행)"
    checked: original
    note: "(1)의 리만 곡률의 식과 견줄 상수곡률의 식, 상수곡률일 때의 리치 곡률과 스칼라 곡률, (2)에서 차원이 2인 경우의 식이 차례로 있다. 구면의 예는 반지름이 r인 구면의 단면곡률이 1/r²이라는 것을 연습으로 둔다. 출처의 리만 곡률은 이 사이트의 것과 부호가 반대이다. 이 항목은 (2)–(5)를 가우스 방정식으로 계산한다."
  - ref: mantegazza-oronzio-distance-functions
    loc: "4. Applications, p.17"
    checked: original
    note: "보네–마이어스 정리의 상수가 가장 좋은 것임을 말하면서 반지름이 1/√k인 구면의 리치 곡률이 계량의 (n − 1)k배라고 증명 없이 적는다. (1)의 리치 곡률의 식과 맞는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
[[riemannian-metric-examples|유도 계량]], [[riemann-curvature-tensor|리만 곡률]] $R$, [[sectional-curvature|단면곡률]] $K_g$와 상수곡률, $R^0(v, w)z = g(w, z)v - g(v, z)w$, [[ricci-and-scalar-curvature|리치 곡률과 스칼라 곡률]], [[second-fundamental-form-of-a-submanifold|부분다양체의 제2 기본 형식]] $\mathbf{B}$와 법벡터, $(T_pM)^\perp$의 기호를 쓴다. $n$은 자연수이고 $\langle \cdot, \cdot \rangle$과 $\lVert \cdot \rVert$는 표준내적과 그 노름이다. (2)에서 정규직교는 내적 $g_p$에 대한 것이다.

1. (구면) $r > 0$이 실수이고 $\mathbb{S}^n(r) = \{x \in \mathbb{R}^{n+1} : \lVert x \rVert = r\}$에 유도 계량을 주자. 모든 $x \in \mathbb{S}^n(r)$와 $v, w, z \in T_x\mathbb{S}^n(r)$에서
   $$
   \begin{aligned}
   \mathbf{B}(v, w) &= -r^{-2}\langle v, w \rangle\,x, \\
   R(v, w)z &= r^{-2}R^0(v, w)z
   \end{aligned}
   $$
   이다. $\mathbf{B}$는 $\mathbb{R}^{n+1}$ 안에서의 것이다. 따라서 $\mathbb{S}^n(r)$는 상수곡률 $r^{-2}$을 갖고, $\operatorname{Ric}(v, w) = (n - 1)r^{-2}\langle v, w \rangle$, $\operatorname{scal} = n(n - 1)r^{-2}$이다.
2. (초곡면) $N$은 자연수, $\bar{M} \subseteq \mathbb{R}^N$은 $n + 1$차원 [[smooth-manifold-in-rn|다양체]], $\bar{g}$는 그 위의 [[riemannian-metric|리만 계량]], $M \subseteq \bar{M}$은 $n$차원 다양체이고 $g = \bar{g}|_M$이라 하자. $p \in M$이고 $\nu$는 $|\nu|_{\bar{g}} = 1$인 $p$에서의 $M$의 법벡터이며, $v, w \in T_pM$에서 $\beta(v, w) = \bar{g}(\mathbf{B}(v, w), \nu)$이다.
   - (i) $E \subseteq T_pM$이 $k$차원 [[subspace|부분공간]]이고 $k \ge 1$이면, $E$의 [[orthonormal-basis|정규직교 기저]] $b_1, \dots, b_k$와 실수 $\lambda_1, \dots, \lambda_k$가 있어 $\beta(b_i, b_i) = \lambda_i$이고 $i \ne j$이면 $\beta(b_i, b_j) = 0$이다.
   - (ii) $E = T_pM$으로 둔 (i)의 $b_1, \dots, b_n$과 $\lambda_1, \dots, \lambda_n$에 대하여, $i \ne j$이면
     $$
     \begin{aligned}
     &K_g(b_i, b_j) \\
     &\quad = K_{\bar{g}}(b_i, b_j) + \lambda_i\lambda_j
     \end{aligned}
     $$
     이다. $\bar{M} = \mathbb{R}^{n+1}$이고 $\bar{g}$가 유도 계량이면 $K_g(b_i, b_j) = \lambda_i\lambda_j$이다.
   - (iii) $\bar{M} = \mathbb{R}^3$, $n = 2$이고 $\bar{g}$가 유도 계량이며 $\psi$가 $M$의 국소 매개화이고 $p = \psi(u)$, $\nu = \nu_\psi(u)$이면, (ii)의 $\lambda_1$, $\lambda_2$는 정칙 매개 곡면 $\psi$의 $u$에서의 두 [[principal-curvatures|주곡률]]이다. 다만 순서는 바뀔 수 있다.
3. (그래프) $O \subseteq \mathbb{R}^n$이 열린집합이고 $h : O \to \mathbb{R}$가 매끄러우며 $M = \{x \frown h(x) : x \in O\} \subseteq \mathbb{R}^{n+1}$에 유도 계량을 주자. $h_i = \partial_ih$, $h_{ij} = \partial_i\partial_jh$, $s = \sqrt{1 + \sum_i h_i^2}$으로 쓰고 $\psi(x) = x \frown h(x)$라 하자. $\psi$는 상이 $M$인 국소 매개화이고, $\nu(x) = s(x)^{-1}\bigl((-h_1(x), \dots, -h_n(x)) \frown 1\bigr)$은 $\psi(x)$에서의 $M$의 길이 $1$인 법벡터이다. $O$의 모든 점에서 다음이 성립한다.
   - (i) $\mathbf{B}(\partial_i\psi, \partial_j\psi) = s^{-1}h_{ij}\,\nu$이다.
   - (ii) $i \ne j$이면
     $$
     \begin{aligned}
     &K_g(\partial_i\psi, \partial_j\psi) \\
     &\quad = \frac{h_{ii}h_{jj} - h_{ij}^2}{s^2(1 + h_i^2 + h_j^2)}
     \end{aligned}
     $$
     이다. 특히 $h_1, \dots, h_n$이 모두 $0$인 점에서 $K_g(\partial_i\psi, \partial_j\psi) = h_{ii}h_{jj} - h_{ij}^2$이다.
4. ($n = 2$인 예) (3)에서 $O = \mathbb{R}^2$라 하자. $h(x, y) = \tfrac{1}{2}(x^2 + y^2)$이면 $\psi(x, y)$에서 $K_g = (1 + x^2 + y^2)^{-2}$이고, $h(x, y) = xy$이면 $K_g = -(1 + x^2 + y^2)^{-2}$이다.
5. (원점에서 가장 먼 점) $M \subseteq \mathbb{R}^{n+1}$이 $n$차원 다양체이고 유도 계량을 준다고 하자. $p \in M$이고, $p$를 품고 $M$에서 열린집합인 $M_0$가 있어 모든 $x \in M_0$에서 $\lVert x \rVert \le \lVert p \rVert$라 하자. 그러면 $p \ne 0$이고 $p \in (T_pM)^\perp$이며, $T_pM$의 모든 평면 $\sigma$에서
   $$
   K_g(\sigma) \ge \lVert p \rVert^{-2}
   $$
   이다. $M$이 공집합이 아니고 [[compact-space|콤팩트]]이면 이런 $p$가 있다. 특히 $n \ge 2$이면 $\mathbb{R}^{n+1}$ 안의 공집합이 아닌 콤팩트 $n$차원 다양체에 유도 계량을 주었을 때 단면곡률이 모두 $0$ 이하일 수는 없다.
:::

:::english
Let $n$ be a positive integer. We write $R$, $K_g$, $\operatorname{Ric}$, $\operatorname{scal}$ for the curvatures, $R^0(v, w)z = g(w, z)v - g(v, z)w$, and $\mathbf{B}$ for the second fundamental form of a submanifold. In (2), orthonormal refers to $g_p$.

1. (Spheres) Let $r > 0$ and give $\mathbb{S}^n(r) = \{x \in \mathbb{R}^{n+1} : \lVert x \rVert = r\}$ the induced metric. For all $x \in \mathbb{S}^n(r)$ and $v, w, z \in T_x\mathbb{S}^n(r)$, $\mathbf{B}(v, w) = -r^{-2}\langle v, w \rangle\,x$ and $R(v, w)z = r^{-2}R^0(v, w)z$, where $\mathbf{B}$ is taken in $\mathbb{R}^{n+1}$. Hence $\mathbb{S}^n(r)$ has constant curvature $r^{-2}$, $\operatorname{Ric}(v, w) = (n - 1)r^{-2}\langle v, w \rangle$ and $\operatorname{scal} = n(n - 1)r^{-2}$.
2. (Hypersurfaces) Let $\bar{M} \subseteq \mathbb{R}^N$ be an $(n + 1)$-manifold with a Riemannian metric $\bar{g}$, $M \subseteq \bar{M}$ an $n$-manifold, $g = \bar{g}|_M$, $p \in M$, $\nu$ a normal vector of $M$ at $p$ with $|\nu|_{\bar{g}} = 1$, and $\beta(v, w) = \bar{g}(\mathbf{B}(v, w), \nu)$ for $v, w \in T_pM$.
   - (i) If $E \subseteq T_pM$ is a $k$-dimensional subspace and $k \ge 1$, there are an orthonormal basis $b_1, \dots, b_k$ of $E$ and real numbers $\lambda_1, \dots, \lambda_k$ with $\beta(b_i, b_i) = \lambda_i$ and $\beta(b_i, b_j) = 0$ for $i \ne j$.
   - (ii) For $b_1, \dots, b_n$ and $\lambda_1, \dots, \lambda_n$ as in (i) with $E = T_pM$, $K_g(b_i, b_j) = K_{\bar{g}}(b_i, b_j) + \lambda_i\lambda_j$ for $i \ne j$. If $\bar{M} = \mathbb{R}^{n+1}$ with the induced metric, then $K_g(b_i, b_j) = \lambda_i\lambda_j$.
   - (iii) If $\bar{M} = \mathbb{R}^3$ with the induced metric, $n = 2$, $\psi$ is a local parametrization of $M$, $p = \psi(u)$ and $\nu = \nu_\psi(u)$, then $\lambda_1$, $\lambda_2$ in (ii) are, up to order, the two principal curvatures of the regular parametrized surface $\psi$ at $u$.
3. (Graphs) Let $O \subseteq \mathbb{R}^n$ be open, $h : O \to \mathbb{R}$ smooth, and give $M = \{x \frown h(x) : x \in O\} \subseteq \mathbb{R}^{n+1}$ the induced metric. Write $h_i = \partial_ih$, $h_{ij} = \partial_i\partial_jh$, $s = \sqrt{1 + \sum_i h_i^2}$ and $\psi(x) = x \frown h(x)$. Then $\psi$ is a local parametrization with image $M$, and $\nu(x) = s(x)^{-1}((-h_1(x), \dots, -h_n(x)) \frown 1)$ is a normal vector of $M$ at $\psi(x)$ of length $1$. At every point of $O$:
   - (i) $\mathbf{B}(\partial_i\psi, \partial_j\psi) = s^{-1}h_{ij}\,\nu$.
   - (ii) For $i \ne j$, $K_g(\partial_i\psi, \partial_j\psi) = \dfrac{h_{ii}h_{jj} - h_{ij}^2}{s^2(1 + h_i^2 + h_j^2)}$. In particular $K_g(\partial_i\psi, \partial_j\psi) = h_{ii}h_{jj} - h_{ij}^2$ where $h_1, \dots, h_n$ all vanish.
4. (Examples with $n = 2$) In (3) let $O = \mathbb{R}^2$. For $h(x, y) = \tfrac{1}{2}(x^2 + y^2)$ we have $K_g = (1 + x^2 + y^2)^{-2}$ at $\psi(x, y)$, and for $h(x, y) = xy$ we have $K_g = -(1 + x^2 + y^2)^{-2}$.
5. (Points farthest from the origin) Let $M \subseteq \mathbb{R}^{n+1}$ be an $n$-manifold with the induced metric and $p \in M$, and suppose that $\lVert x \rVert \le \lVert p \rVert$ for all $x$ in some open set $M_0$ of $M$ containing $p$. Then $p \ne 0$, $p \in (T_pM)^\perp$, and $K_g(\sigma) \ge \lVert p \rVert^{-2}$ for every plane $\sigma$ of $T_pM$. Such a $p$ exists if $M$ is nonempty and compact. In particular, for $n \ge 2$ the sectional curvatures of a nonempty compact $n$-manifold in $\mathbb{R}^{n+1}$ with the induced metric cannot all be $\le 0$.
:::

## 직관

구면은 어느 점에서 보나 모든 방향으로 똑같이 휘어 있습니다. 반지름이 $r$이면 어느 방향으로 걷든 중심 쪽으로 $1/r$만큼 꺾입니다. 가우스 방정식은 두 방향의 꺾임을 곱하라고 말하므로 단면곡률은 $1/r^2$입니다. 차원은 계산에 들어오지 않습니다.

일반적인 초곡면은 방향마다 꺾이는 정도가 다릅니다. 그래도 서로 직교하는 방향을 잘 고르면 섞인 항이 사라지고, 방향마다 수 하나가 남습니다. 곡면의 주곡률을 높은 차원으로 옮긴 것입니다. 두 수의 부호가 같으면 그 평면은 공처럼, 다르면 안장처럼 휘어 있습니다.

마지막 번호는 큰 공을 줄여 가며 콤팩트한 초곡면에 처음 닿게 하는 그림입니다. 닿은 점에서 초곡면은 공 안에 있으므로 공보다 덜 휠 수 없습니다. 그래서 그 점의 단면곡률은 공의 것 이상입니다.

## 증명

:::idea
구면에서는 위치벡터 자신이 법벡터장이고 그 미분이 접벡터이므로 $\mathbf{B}$가 바로 나온다. 나머지는 가우스 방정식에 $\mathbf{B}$를 넣는 계산이다.
:::

:::hint
(2)에서 $\beta(v, w) = g(S(v), w)$인 선형사상 $S$는 자기수반이다.
:::

:::hint
(5)에서는 $p$를 지나는 $M$ 안의 곡선 $\gamma$에 대하여 $\lVert \gamma(t) \rVert^2$의 이계 도함수를 본다.
:::

:::proof
"형식 (n)"은 [[second-fundamental-form-of-a-submanifold|부분다양체의 제2 기본 형식]], "방정식 (n)"은 [[gauss-equation-of-a-submanifold|부분다양체의 가우스 방정식]]의 번호이다.

**(1).** $T_x\mathbb{S}^n(r) = \{v : \langle x, v \rangle = 0\}$이므로([[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)) $x$에서의 법벡터는 $x$의 실수배이다. $\psi(u) = x$인 국소 매개화 $\psi$를 잡으면, $\psi$ 자신이 $\psi$를 따른 $\mathbb{R}^{n+1}$의 벡터장이고 값이 법벡터이다. 형식 (3)의 (i)을 $\nu = \psi$, $V = \partial_j\psi$로 쓰면 $\bar{\nabla}_i = \partial_i$이므로
$$
\begin{aligned}
&\langle \partial_i\psi, \partial_j\psi \rangle \\
&\quad = -\langle \psi, \mathbf{B}(\partial_i\psi, \partial_j\psi) \rangle
\end{aligned}
$$
이다. 양쪽이 쌍선형이므로 모든 $v, w \in T_x\mathbb{S}^n(r)$에서 $\langle v, w \rangle = -\langle x, \mathbf{B}(v, w) \rangle$이다. $\mathbf{B}(v, w) = \lambda x$라 하면 $\lambda r^2 = -\langle v, w \rangle$이다.

방정식 (3)에 넣으면 모든 $y \in T_x\mathbb{S}^n(r)$에서
$$
\begin{aligned}
&\langle R(v, w)z, y \rangle \\
&= r^{-4}\bigl(\langle v, y \rangle\langle w, z \rangle \\
&\qquad - \langle v, z \rangle\langle w, y \rangle\bigr)\lVert x \rVert^2 \\
&= r^{-2}\langle R^0(v, w)z, y \rangle
\end{aligned}
$$
이다. $R(v, w)z$와 $R^0(v, w)z$는 접벡터이므로 $R(v, w)z = r^{-2}R^0(v, w)z$이다. 단면곡률의 (3)에 의해 상수곡률 $r^{-2}$을 갖고, 리치 곡률과 스칼라 곡률의 식은 그 항목의 (4)에서 나온다.

**(2).** (i) $v \in E$마다 $w$에서의 값이 $\beta(v, w)$인 함수 $E \to \mathbb{R}$는 선형이므로, 모든 $w \in E$에서 $\beta(v, w) = g(S(v), w)$인 $S(v) \in E$가 정확히 하나 있다([[riesz-representation-theorem|리스 표현 정리]]의 (1)). 유일하다는 것에서 $S$는 선형이고, $\beta$가 대칭이므로 $S$는 [[self-adjoint-map|자기수반]]이다. [[spectral-theorem|실스펙트럼 정리]]의 (1)에 의해 $E$의 정규직교 기저 $b_1, \dots, b_k$와 실수 $\lambda_i$가 있어 $S(b_i) = \lambda_ib_i$이다. $\beta(b_i, b_j) = \lambda_ig(b_i, b_j)$이다.

(ii) 방정식 (4)의 (ii)에서 $v = b_i$, $w = b_j$로 둔다. $\mathbb{R}^{n+1}$의 유도 계량의 리만 곡률은 $0$이다(리만 곡률의 (5)의 (ii)).

(iii) $\xi, \eta \in \mathbb{R}^2$이고 $v = D\psi(u)\xi$, $w = D\psi(u)\eta$이면 형식 (5)의 (ii)와 [[shape-operator|모양 연산자]]의 (3)에 의해
$$
\begin{aligned}
&\beta(v, w) = \langle \mathbf{II}_\psi(u)\xi, \eta \rangle \\
&\quad = \langle \operatorname{Shape}_\psi(u)(v), w \rangle
\end{aligned}
$$
이다. $w = b_1, b_2$로 두면 $\operatorname{Shape}_\psi(u)(b_i) = \lambda_ib_i$이므로 $\lambda_1$, $\lambda_2$는 모양 연산자의 고윳값이고, 그 행렬은 기저 $b_1, b_2$에 관하여 대각행렬이다. 주곡률을 $k_1 \le k_2$라 하면 주곡률과 주방향의 (1)에 의해 $\lambda_1$과 $\lambda_2$는 저마다 $k_1$이나 $k_2$이고, (2)에 의해 $\lambda_1 + \lambda_2 = k_1 + k_2$이다. 따라서 순서를 빼면 같다.

**(3).** [[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (2)에 의해 $M$은 $n$차원 다양체이고 $\psi : O \to M$은 매끄러운 미분동형이므로 국소 매개화이다([[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (3)). $\partial_i\psi = e_i \frown h_i$이므로 $\langle \nu, \partial_i\psi \rangle = s^{-1}(-h_i + h_i) = 0$이고 $\lVert \nu \rVert^2 = s^{-2}\bigl(\sum_i h_i^2 + 1\bigr) = 1$이다. 접공간의 기저와 모두 직교하므로 $\nu$는 법벡터이다.

(i) $\partial_i\partial_j\psi = 0_{\mathbb{R}^n} \frown h_{ij}$이다. 법공간은 $\nu$가 생성하므로 형식 (5)의 (i)에 의해 $\mathbf{B}(\partial_i\psi, \partial_j\psi) = \langle \partial_i\partial_j\psi, \nu \rangle\nu = s^{-1}h_{ij}\nu$이다.

(ii) $i \ne j$라 하고 방정식 (2)에서 $v = \partial_i\psi$, $w = \partial_j\psi$로 둔다. $\mathbb{R}^{n+1}$의 리만 곡률은 $0$이고 $\lVert \nu \rVert = 1$이므로 오른쪽은 $s^{-2}(h_{ii}h_{jj} - h_{ij}^2)$이다. $\langle \partial_i\psi, \partial_j\psi \rangle = h_ih_j$이고 $\lVert \partial_i\psi \rVert^2 = 1 + h_i^2$이므로 방정식 (2)의 $A$는
$$
\begin{aligned}
&(1 + h_i^2)(1 + h_j^2) - h_i^2h_j^2 \\
&\quad = 1 + h_i^2 + h_j^2
\end{aligned}
$$
이다.

**(4).** $n = 2$이면 $1 + h_1^2 + h_2^2 = s^2$이므로 (3)의 (ii)의 분모는 $s^4$이다. 첫째 함수는 $h_1 = x$, $h_2 = y$, $h_{11} = h_{22} = 1$, $h_{12} = 0$이고, 둘째 함수는 $h_1 = y$, $h_2 = x$, $h_{11} = h_{22} = 0$, $h_{12} = 1$이다. 둘 다 $s^2 = 1 + x^2 + y^2$이다.

**(5).** $p = 0$이면 $M_0 = \{0\}$이다. 그러면 $p$를 지나는 $M$ 안의 매끄러운 곡선은 $0$ 가까운 시각에서 모두 상수이므로 $T_pM = \{0\}$이고, $\dim T_pM = n \ge 1$에 어긋난다.

$v \in T_pM$이라 하고 $\gamma(0) = p$, $\gamma'(0) = v$인 $M$ 안의 매끄러운 곡선 $\gamma$를 잡는다. $\varphi(t) = \lVert \gamma(t) \rVert^2$은 $0$에서 극대이므로 $\varphi'(0) = 2\langle p, v \rangle = 0$이다. $v$는 아무 접벡터이므로 $p$는 법벡터이다. 또 $\varphi''(0) \le 0$이다. $\varphi''(0) > 0$이면 [[second-derivative-test|이계도함수 판정법]]의 (2)에 의해 $0$에서 엄격한 극소여서 극대일 수 없기 때문이다. $\varphi''(0) = 2\langle p, \gamma''(0) \rangle + 2\lVert v \rVert^2$이고, $p$가 법벡터이므로 형식 (5)의 (i)에 의해 $\langle p, \gamma''(0) \rangle = \langle p, \mathbf{B}(v, v) \rangle$이다. 따라서
$$
\langle p, \mathbf{B}(v, v) \rangle \le -\lVert v \rVert^2
$$
이다. $\nu = \lVert p \rVert^{-1}p$로 두면 (2)의 $\beta$는 모든 $v$에서 $\beta(v, v) \le -\lVert p \rVert^{-1}\lVert v \rVert^2$을 만족한다.

$\sigma$가 $T_pM$의 평면이면 $E = \sigma$로 둔 (2)의 (i)의 $b_1$, $b_2$에서 $\lambda_1, \lambda_2 \le -\lVert p \rVert^{-1}$이고, 방정식 (4)의 (ii)에 의해 $K_g(\sigma) = \lambda_1\lambda_2 \ge \lVert p \rVert^{-2}$이다.

$M$이 공집합이 아니고 콤팩트이면 연속함수 $\lVert x \rVert$가 $M$에서 최댓값을 갖는 점 $p$가 있다([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)). $M_0 = M$으로 둔다. $n \ge 2$이면 $T_pM$에 평면이 있으므로 마지막 말이 나온다.
:::

## 예시와 반례

:::example[타원면의 꼭짓점]
$0 < a \le b \le c$이고 $M = \{x \in \mathbb{R}^3 : x_1^2/a^2 + x_2^2/b^2 + x_3^2/c^2 = 1\}$이라 합시다. $p = (0, 0, c)$ 가까이에서 $M$은 $h(x, y) = c\sqrt{1 - x^2/a^2 - y^2/b^2}$의 그래프이고, 원점에서 $h_1 = h_2 = 0$, $h_{11} = -c/a^2$, $h_{22} = -c/b^2$, $h_{12} = 0$입니다. (3)에 의해 $K_g(p) = c^2/(a^2b^2)$입니다. $p$는 원점에서 가장 먼 점이고, $c^2/(a^2b^2) \ge 1/c^2$이므로 (5)와 맞습니다.
:::

:::example[높은 차원의 안장]
$h(x) = \tfrac{1}{2}(x_1^2 + x_2^2 - x_3^2)$의 그래프는 $\mathbb{R}^4$ 안의 $3$차원 다양체입니다. 원점에서 $h_{11} = h_{22} = 1$, $h_{33} = -1$이므로 (3)에 의해 $K_g(e_1, e_2) = 1$이고 $K_g(e_1, e_3) = K_g(e_2, e_3) = -1$입니다. 여기서 $e_i$는 $e_i \frown 0$으로 봅니다. 한 점에서도 평면에 따라 곡률의 부호가 다릅니다.
:::

:::counterexample[초곡면이 아니면 (5)의 마지막 말은 거짓이다]
$\mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$는 콤팩트인 $2$차원 다양체이지만 유도 계량의 단면곡률이 모든 점에서 $0$입니다([[curvature-examples|곡률의 계산]]의 (4)). $\mathbb{R}^3$의 초곡면이 아니어서 법벡터의 방향이 둘이고, 가우스 방정식의 $\langle \mathbf{B}(v, v), \mathbf{B}(w, w) \rangle$가 $0$이 됩니다.
:::

:::counterexample[콤팩트라는 가정을 뺄 수 없다]
원기둥 $\{x \in \mathbb{R}^3 : x_1^2 + x_2^2 = 1\}$은 단면곡률이 모두 $0$입니다. 원점에서의 거리에 최댓값이 없습니다.
:::

## 확인 질문

:::check[$n = 1$이면 (1)은 무엇을 말하는가?]
원 $\mathbb{S}^1(r)$에서 $\mathbf{B}(v, v) = -r^{-2}\lVert v \rVert^2x$입니다. 단위 속력으로 도는 곡선의 가속도가 중심을 향하고 크기가 $1/r$이라는 말입니다. 접공간에 평면이 없으므로 $R = 0$이고, 상수곡률이라는 말은 약속에 의해 성립합니다.
:::

:::check[(2)의 (ii)에서 모든 $\lambda_i$가 $0$이 아니고 $n \ge 3$이면, $\mathbb{R}^{n+1}$의 초곡면의 $K_g(b_i, b_j)$가 모두 음수일 수 있는가?]
없습니다. $\lambda_1$, $\lambda_2$, $\lambda_3$ 가운데 둘은 부호가 같으므로 그 둘의 곱은 양수입니다. $n = 2$이면 안장처럼 음수일 수 있습니다.
:::
