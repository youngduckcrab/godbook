---
title: 상자, 공, 원기둥, 원환면의 발산 정리
title_en: The Divergence Theorem on Boxes, Balls, Cylinders and Solid Tori
aliases: [공의 발산 정리, 공껍질의 발산 정리, 원기둥의 발산 정리, 두 그래프 사이의 발산 정리, divergence theorem on a ball, divergence theorem between two graphs]
kind: theorem
field: real-analysis
msc: ["26B20", "26B15"]
level: undergrad
summary: "상자, 원판, 공, 공껍질, 원기둥, 속이 찬 원환면에서 발산 정리의 경계를 눈에 보이는 겉면으로 바꾸고 그 위의 유량을 좌표로 적는다. 두 그래프 사이의 영역도 입방체로 매개하여 윗면과 아랫면의 유량을 밑면 위의 적분으로 나타낸다."
requires: [injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, standard-inner-product, norm-in-inner-product-space, matrix-of-a-linear-map, determinant, determinant-of-transpose, cofactor-expansion, cross-product, open-set-in-metric-space, open-ball, interior-and-closure, continuous-map, euclidean-metric-on-rn, rn-identifications-and-concatenation, partial-derivative, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, closed-box-in-rn, riemann-integral-on-a-box, jordan-measurable-set, integral-over-a-jordan-measurable-set, circle-curve, vector-field-and-line-integral, curl-free-vector-field, cosine-and-sine, definition-of-pi, forms-on-r3-and-cross-product, vector-fields-and-forms, cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes, integrals-over-cubes-and-known-integrals, polar-cylindrical-and-spherical-cubes, integral-in-spherical-coordinates, surface-integral-of-a-function, areas-of-closed-surfaces, boundary-of-a-cube, stokes-theorem-on-a-box, parametrized-region, divergence-theorem]
proof: full
sources:
  - ref: guichard-calculus-online
    loc: "16.9 The Divergence Theorem, Theorem 16.9.1 의 증명, Example 16.9.2, Example 16.9.3, Exercises 16.9.1, 16.9.2, 16.9.4–16.9.8"
    checked: original
    note: "정리의 증명에서 두 그래프 사이의 영역의 겉면을 위, 아래, 옆으로 나누고 옆면에서 한 방향 성분의 몫이 없다는 것을 쓴다. 출처는 첫 성분만 있는 벡터장과 x = g₂(y, z), x = g₁(y, z) 꼴의 두 면으로 적으며, 좌표의 이름을 바꾸면 (6)의 (ii)의 식에서 F 의 마지막 성분만 있는 경우가 그 계산이다. 정육면체와 원기둥의 겉면을 면마다 매개해 유량을 구하는 예가 있고, 연습문제에는 원기둥(16.9.1, 16.9.7), 상자(16.9.2), 두 그래프 사이의 영역(16.9.4), 공(16.9.5), 반구(16.9.6), 원뿔(16.9.8)이 있다. 반례 '반구를 그래프로 보면 (6)의 가정을 만족하지 않는다'의 도형은 Exercise 16.9.6 의 것이고, 출처도 그것을 0 ≤ z ≤ √(1 − x² − y²) 로 적는다. 예시 '공에서 발산이 거리의 제곱인 벡터장'의 발산은 상수배를 빼면 Exercise 16.9.5 의 것과 같다."
  - ref: liu-zhang-change-of-variables
    loc: "2. Integral over hypersurface, Theorem 2.1 의 증명 (p.2–3)"
    checked: original
    note: "ℝᵐ 에서 두 그래프 사이의 영역의 겉면을 위, 아래, 옆의 세 부분으로 나누고 위와 아래의 법벡터를 (−∂₁φ, …, −∂_{m−1}φ, 1) 의 배수로 적는다. (6)의 (ii)의 피적분함수가 이 벡터와 F 의 내적이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. "$G$를 매개한다"는 [[parametrized-region|입방체가 매개하는 영역]], $q_{p,r}$, $z_{p,r,h}$, $b_{p,r}$, $v_{R,r}$은 [[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]], 구면 입방체 $s_{p,r}$과 원환면 입방체 $w_{R,r}$은 [[areas-of-closed-surfaces|구면과 원환면의 넓이]], 면적분 $\int_c f\,dA$는 [[surface-integral-of-a-function|함수의 면적분]]의 것이다. $\overline{c_{p,r}}$은 [[circle-curve|원 곡선]] $c_{p,r}$을 옮긴 $1$-입방체([[integrals-over-cubes-and-known-integrals|입방체 위의 적분과 이미 아는 적분]]의 (1))이다. 사슬과 "적분이 같다"는 [[chain-of-cubes|입방체 사슬]], $\partial c$와 면은 [[boundary-of-a-cube|입방체의 경계]], $\operatorname{div}$와 ${\operatorname{fl}_F}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 닫힌 공 $C(p, r)$은 [[open-ball]]의 것이다. $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|노름]], $\cos$과 $\sin$은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 것이다. $r$, $h$, $R$은 양수이다. (1)–(5)와 (6)의 (iii), (iv)의 등식 $\int \operatorname{div} F = \cdots$에서 $F$는 왼쪽의 집합을 포함하는 $\mathbb{R}^n$의 열린집합 위의 [[curl-free-vector-field|연속미분가능한 벡터장]]이다.

1. (상자) $T \subseteq \mathbb{R}^n$이 비퇴화 닫힌 상자이면 포함 입방체 $i_T$는 $T$를 매개하고 $\int_T \operatorname{div} F = \int_{\partial i_T} {\operatorname{fl}_F}$이다.
2. (원판과 두 원 사이) $p \in \mathbb{R}^2$이라 하자.
   - (i) $F$가 중심이 $p$이고 반지름이 $r$인 원을 포함하는 열린집합 위의 벡터장이면, $y(\theta) = (\cos\theta, \sin\theta)$로 쓸 때
     $$
     \begin{aligned}
     &\int_{\overline{c_{p,r}}} {\operatorname{fl}_F} \\
     &\ = r\int_0^{2\pi} \langle F(p + r\,y(\theta)), \\
     &\qquad\qquad y(\theta) \rangle\,d\theta
     \end{aligned}
     $$
     이다.
   - (ii) $q_{p,r}$은 $C(p, r)$을 매개하고, $\partial q_{p,r}$과 $\overline{c_{p,r}}$의 적분이 같으며 $\int_{C(p,r)} \operatorname{div} F = \int_{\overline{c_{p,r}}} {\operatorname{fl}_F}$이다.
   - (iii) $0 < r_1 < r_2$이고 $K_2 = \{x \in \mathbb{R}^2 : r_1 \le \lVert x - p \rVert \le r_2\}$이면
     $$
     \begin{aligned}
     \int_{K_2} \operatorname{div} F &= \int_{\overline{c_{p,r_2}}} {\operatorname{fl}_F} \\
     &\quad - \int_{\overline{c_{p,r_1}}} {\operatorname{fl}_F}
     \end{aligned}
     $$
     이다.
3. (공과 공껍질) $p \in \mathbb{R}^3$이라 하고, $E$를 구면 입방체의 정의역, $y = s_{0,1}$을 중심이 원점이고 반지름이 $1$인 구면 입방체라 하자.
   - (i) $F$가 중심이 $p$이고 반지름이 $r$인 구면을 포함하는 열린집합 위의 벡터장이면
     $$
     \begin{aligned}
     &\int_{s_{p,r}} {\operatorname{fl}_F} \\
     &= r^2\int_E \langle F(p + r\,y(t)), \\
     &\qquad\quad y(t) \rangle \cos t_2\,dt \\
     &= \int_{s_{p,r}} \langle F(x), \\
     &\qquad\quad r^{-1}(x - p) \rangle\,dA
     \end{aligned}
     $$
     이다.
   - (ii) $b_{p,r}$은 $C(p, r)$을 매개하고, $\partial b_{p,r}$과 $s_{p,r}$의 적분이 같으며 $\int_{C(p,r)} \operatorname{div} F = \int_{s_{p,r}} {\operatorname{fl}_F}$이다.
   - (iii) $0 < r_1 < r_2$라 하고 $K = \{x \in \mathbb{R}^3 : r_1 \le \lVert x - p \rVert \le r_2\}$라 하자. $b_{p,r_2}$를 $r_1 \le t_1$인 점의 상자로 제한한 입방체는 $K$를 매개하고, 그 경계와 $s_{p,r_2} - s_{p,r_1}$의 적분이 같으며
     $$
     \begin{aligned}
     \int_K \operatorname{div} F &= \int_{s_{p,r_2}} {\operatorname{fl}_F} \\
     &\quad - \int_{s_{p,r_1}} {\operatorname{fl}_F}
     \end{aligned}
     $$
     이다.
4. (원기둥) $p \in \mathbb{R}^3$이고 $Z$가 $z = z_{p,r,h}$의 상이라 하자. $z$는 $Z$를 매개하고, $\partial z$와 $z_1^+ + z_3^+ - z_3^-$의 적분이 같다. $B = C((p_1, p_2), r) \subseteq \mathbb{R}^2$이고 $E_h = \{s \in \mathbb{R}^2 : 0 \le s_1 \le 2\pi,\ 0 \le s_2 \le h\}$이면
   $$
   \begin{aligned}
   &\int_Z \operatorname{div} F \\
   &= r\int_{E_h} \bigl(F_1(z_1^+(s))\cos s_1 \\
   &\qquad\qquad + F_2(z_1^+(s))\sin s_1\bigr)\,ds \\
   &\quad + \int_B F_3((y_1, y_2, p_3 + h))\,dy \\
   &\quad - \int_B F_3((y_1, y_2, p_3))\,dy
   \end{aligned}
   $$
   이다. 세 항은 차례로 옆면 $z_1^+$, 윗면 $z_3^+$, 뒤집은 아랫면 $-z_3^-$ 위의 유량이다.
5. (속이 찬 원환면) $0 < r < R$이고 $V$가 $v_{R,r}$의 상이라 하자. $v_{R,r}$은 $V$를 매개하고, $\partial v_{R,r}$과 $w_{R,r}$의 적분이 같으며 $\int_V \operatorname{div} F = \int_{w_{R,r}} {\operatorname{fl}_F}$이다. $\nu(t) = (\cos t_2\cos t_1,\ \cos t_2\sin t_1,\ \sin t_2)$이고 $T'$이 $w_{R,r}$의 정의역이면 오른쪽은
   $$
   \begin{aligned}
   r\int_{T'} &(R + r\cos t_2) \\
   &\cdot \langle F(w_{R,r}(t)), \nu(t) \rangle\,dt
   \end{aligned}
   $$
   이다.
6. (두 그래프 사이) $n \ge 2$이고 $e : S \to \mathbb{R}^{n-1}$이 $D \subseteq \mathbb{R}^{n-1}$을 매개하는 입방체라 하자. $O$는 $D$를 포함하는 $\mathbb{R}^{n-1}$의 열린집합이고, $u, v : O \to \mathbb{R}$는 두 번 연속미분가능하며 $e(\operatorname{Int} S)$의 모든 점 $y$에서 $u(y) < v(y)$라 하자. 이어 붙인 벡터 $y \frown \zeta e_1 \in \mathbb{R}^n$($y \in \mathbb{R}^{n-1}$, $\zeta \in \mathbb{R}$)은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다.
   $$
   \begin{aligned}
   &K = \{y \frown \zeta e_1 : y \in D, \\
   &\qquad\quad u(y) \le \zeta \le v(y)\}
   \end{aligned}
   $$
   로 쓰고, $s \in S$와 $0 \le \lambda \le 1$에 대하여
   $$
   \begin{aligned}
   &c(s \frown \lambda e_1) \\
   &\ = e(s) \frown \bigl((1 - \lambda)u(e(s)) \\
   &\qquad\qquad + \lambda v(e(s))\bigr)e_1
   \end{aligned}
   $$
   로 정한다.
   - (i) $D$의 모든 점 $y$에서 $u(y) \le v(y)$이고, $c$는 $K$를 매개하며 그 행렬식은 $\det\,[De(s)]\,(v(e(s)) - u(e(s)))$이다.
   - (ii) $F$가 $K$를 포함하는 열린집합 위의 벡터장이고 $g$가 $u$나 $v$일 때
     $$
     \begin{aligned}
     &\Psi_g = \int_D \Bigl( F_n(y \frown g(y)e_1) \\
     &\quad - \sum_{q=1}^{n-1} F_q(y \frown g(y)e_1) \\
     &\qquad\qquad \cdot \partial_qg(y) \Bigr)\,dy
     \end{aligned}
     $$
     로 쓰면, 윗면에서 $(-1)^{n-1}\int_{c_n^+} {\operatorname{fl}_F} = \Psi_v$이고 아랫면에서 $(-1)^{n-1}\int_{c_n^-} {\operatorname{fl}_F} = \Psi_u$이다.
   - (iii) (가장자리에서 만나는 경우) $e(\partial S)$의 모든 점 $y$에서 $u(y) = v(y)$이면 $\partial c$와 $(-1)^{n-1}c_n^+ - (-1)^{n-1}c_n^-$의 적분이 같고 $\int_K \operatorname{div} F = \Psi_v - \Psi_u$이다.
   - (iv) (밑면이 원판인 경우) $n = 3$이고 $e = q_{p,r}$($p \in \mathbb{R}^2$)이라 하자. $\partial c$와 $c_1^+ + c_3^+ - c_3^-$의 적분이 같고
     $$
     \begin{aligned}
     \int_K \operatorname{div} F &= \int_{c_1^+} {\operatorname{fl}_F} \\
     &\quad + \Psi_v - \Psi_u
     \end{aligned}
     $$
     이다. $\lVert y - p \rVert = r$인 모든 $y$에서 $u(y) = v(y)$이면 $c_1^+$는 퇴화한 입방체이고 $\int_K \operatorname{div} F = \Psi_v - \Psi_u$이다.

$\Psi_g$와 $\nu$는 이 항목에서만 쓰는 이름이다.
:::

:::english
$r$, $h$, $R$ are positive. In the equations $\int \operatorname{div} F = \cdots$ of (1)–(5) and (6)(iii), (iv), $F$ is a continuously differentiable vector field on an open subset of $\mathbb{R}^n$ containing the set on the left.

1. (Box) If $T \subseteq \mathbb{R}^n$ is a nondegenerate closed box, the inclusion cube $i_T$ parametrizes $T$ and $\int_T \operatorname{div} F = \int_{\partial i_T} {\operatorname{fl}_F}$.
2. (Disc and annulus) Let $p \in \mathbb{R}^2$. (i) If $F$ is a vector field on an open set containing the circle with center $p$ and radius $r$, then, with $y(\theta) = (\cos\theta, \sin\theta)$, $\int_{\overline{c_{p,r}}} {\operatorname{fl}_F} = r\int_0^{2\pi} \langle F(p + r\,y(\theta)), y(\theta) \rangle\,d\theta$. (ii) $q_{p,r}$ parametrizes $C(p, r)$, $\partial q_{p,r}$ and $\overline{c_{p,r}}$ have the same integrals, and $\int_{C(p,r)} \operatorname{div} F = \int_{\overline{c_{p,r}}} {\operatorname{fl}_F}$. (iii) If $0 < r_1 < r_2$ and $K_2 = \{x \in \mathbb{R}^2 : r_1 \le \lVert x - p \rVert \le r_2\}$, then $\int_{K_2} \operatorname{div} F$ is the integral of ${\operatorname{fl}_F}$ over $\overline{c_{p,r_2}}$ minus that over $\overline{c_{p,r_1}}$.
3. (Ball and spherical shell) Let $p \in \mathbb{R}^3$, let $E$ be the domain of the sphere cubes and $y = s_{0,1}$. (i) If $F$ is a vector field on an open set containing the sphere with center $p$ and radius $r$, then $\int_{s_{p,r}} {\operatorname{fl}_F} = r^2\int_E \langle F(p + r\,y(t)), y(t) \rangle \cos t_2\,dt = \int_{s_{p,r}} \langle F(x), r^{-1}(x - p) \rangle\,dA$. (ii) $b_{p,r}$ parametrizes $C(p, r)$, $\partial b_{p,r}$ and $s_{p,r}$ have the same integrals, and $\int_{C(p,r)} \operatorname{div} F = \int_{s_{p,r}} {\operatorname{fl}_F}$. (iii) Let $0 < r_1 < r_2$ and $K = \{x \in \mathbb{R}^3 : r_1 \le \lVert x - p \rVert \le r_2\}$. The restriction of $b_{p,r_2}$ to the box of points with $r_1 \le t_1$ parametrizes $K$, its boundary has the same integrals as $s_{p,r_2} - s_{p,r_1}$, and $\int_K \operatorname{div} F = \int_{s_{p,r_2}} {\operatorname{fl}_F} - \int_{s_{p,r_1}} {\operatorname{fl}_F}$.
4. (Cylinder) Let $p \in \mathbb{R}^3$ and let $Z$ be the image of $z = z_{p,r,h}$. Then $z$ parametrizes $Z$, and $\partial z$ has the same integrals as $z_1^+ + z_3^+ - z_3^-$. With $B = C((p_1, p_2), r) \subseteq \mathbb{R}^2$ and $E_h = \{s : 0 \le s_1 \le 2\pi,\ 0 \le s_2 \le h\}$, $\int_Z \operatorname{div} F$ is the sum of the three displayed terms, which are the fluxes through the side $z_1^+$, the top $z_3^+$ and the reversed bottom $-z_3^-$.
5. (Solid torus) Let $0 < r < R$ and let $V$ be the image of $v_{R,r}$. Then $v_{R,r}$ parametrizes $V$, $\partial v_{R,r}$ and $w_{R,r}$ have the same integrals, and $\int_V \operatorname{div} F = \int_{w_{R,r}} {\operatorname{fl}_F}$. With $\nu(t) = (\cos t_2\cos t_1, \cos t_2\sin t_1, \sin t_2)$ and $T'$ the domain of $w_{R,r}$, the right side is $r\int_{T'} (R + r\cos t_2) \langle F(w_{R,r}(t)), \nu(t) \rangle\,dt$.
6. (Between two graphs) Let $n \ge 2$, let $e : S \to \mathbb{R}^{n-1}$ parametrize $D \subseteq \mathbb{R}^{n-1}$, and let $u, v$ be twice continuously differentiable on an open set $O$ containing $D$ with $u(y) < v(y)$ for all $y \in e(\operatorname{Int} S)$. Put $K = \{y \frown \zeta e_1 : y \in D,\ u(y) \le \zeta \le v(y)\}$ and $c(s \frown \lambda e_1) = e(s) \frown ((1 - \lambda)u(e(s)) + \lambda v(e(s)))e_1$ for $s \in S$, $0 \le \lambda \le 1$. (i) $u \le v$ on $D$, and $c$ parametrizes $K$ with determinant $\det\,[De(s)]\,(v(e(s)) - u(e(s)))$. (ii) If $F$ is a vector field on an open set containing $K$ and $\Psi_g$ is the integral over $D$ of $F_n(y \frown g(y)e_1) - \sum_{q=1}^{n-1} F_q(y \frown g(y)e_1)\,\partial_qg(y)$ for $g = u$ or $g = v$, then $(-1)^{n-1}\int_{c_n^+} {\operatorname{fl}_F} = \Psi_v$ and $(-1)^{n-1}\int_{c_n^-} {\operatorname{fl}_F} = \Psi_u$. (iii) If $u = v$ on $e(\partial S)$, then $\partial c$ has the same integrals as $(-1)^{n-1}c_n^+ - (-1)^{n-1}c_n^-$, and $\int_K \operatorname{div} F = \Psi_v - \Psi_u$. (iv) Let $n = 3$ and $e = q_{p,r}$. Then $\partial c$ has the same integrals as $c_1^+ + c_3^+ - c_3^-$, and $\int_K \operatorname{div} F = \int_{c_1^+} {\operatorname{fl}_F} + \Psi_v - \Psi_u$. If $u(y) = v(y)$ whenever $\lVert y - p \rVert = r$, then $c_1^+$ is degenerate and $\int_K \operatorname{div} F = \Psi_v - \Psi_u$.
:::

## 직관

깡통에 든 물이 새어 나가는 양을 잴 때에는 옆면, 뚜껑, 바닥만 봅니다. 그런데 깡통을 $(t_1, t_2, t_3)$로 매개하면 상자의 면은 여섯이고, 그 가운데 셋은 깡통의 겉면이 아닙니다. 둘은 가운데에서 바깥으로 자른 칼자국의 양쪽이라 서로 지워지고, 하나는 가운데 축으로 오그라들어 넓이가 없습니다. (4)는 이렇게 남은 세 면의 유량을 적은 것입니다.

구멍 뚫린 도형에서는 안쪽 면의 부호를 살펴야 합니다. 공껍질에서 물이 빠져나가는 길은 바깥 구면을 뚫고 나가거나 안쪽 빈 곳으로 떨어지는 것입니다. 안쪽 구면 $s_{p,r_1}$의 유량은 중심에서 멀어지는 쪽을 양수로 세므로, 빈 곳으로 떨어지는 양은 그 부호를 바꾼 것입니다.

(6)에서 윗면의 피적분함수에 $-\partial_qv$가 나오는 것은 기울어진 지붕을 생각하면 됩니다. 지붕이 오른쪽으로 올라가면 지붕의 바깥은 위이면서 왼쪽입니다. 그래서 오른쪽으로 부는 바람은 지붕을 뚫고 안으로 들어오고, 유량에 음수로 셉니다.

## 증명

:::idea
발산 정리의 (2)에서 $A$로 쓸 사슬은 입방체의 경계의 (7)이 준다. 남은 일은 각 겉면에서 외적을 계산해 적분을 좌표로 적는 것이다. (6)의 행렬식은 마지막 열이나 마지막 행으로 전개하여 계산한다.
:::

:::hint
- 공껍질의 입방체에서 지워지는 면과 퇴화하는 면은 공의 입방체에서와 같다. 달라지는 면은 어느 것인가?
- (6)의 (ii): 행렬식의 마지막 행에서 앞의 행들의 $\partial_qg$배를 뺀다.
:::

:::proof
**1의 증명.** $[Di_T(t)]$는 단위행렬이고 $i_T$는 단사이므로 $i_T$는 $T$를 매개한다. 등식은 [[stokes-theorem-on-a-box|상자 위의 스토크스 정리]]의 (4)이다.

**매개한다는 것.** 네 입방체 $q_{p,r}$, $z_{p,r,h}$, $b_{p,r}$, $v_{R,r}$은 두 번 연속미분가능하고 안쪽에서 단사이며 안쪽에서 행렬식이 양수이다([[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 (5)와 그 앞의 문장). 따라서 저마다 자기의 상을 매개한다. $0 < r_1 < r_2$일 때 $q_{p,r_2}$와 $b_{p,r_2}$를 $r_1 \le t_1$인 점의 상자로 제한한 입방체도, 그 상자의 내부가 원래 상자의 내부에 포함되므로 같은 조건을 만족한다. $\lVert q_{p,r_2}(t) - p \rVert = t_1$이고 $\lVert b_{p,r_2}(t) - p \rVert = t_1$이므로 그 상은 $K_2$와 $K$이다.

**2의 증명.** (i) ${\operatorname{fl}_F} = F_1\,dx_2 - F_2\,dx_1$이고 $c_{p,r}'(\theta) = r(-\sin\theta, \cos\theta)$이므로 피적분함수는 $r(F_1\cos\theta + F_2\sin\theta)$이다. (ii) 입방체의 경계의 (7)의 (i)과 [[divergence-theorem|발산 정리]]의 (2)를 쓴다. (iii) 제한한 입방체를 $q'$이라 하자. $(q')_2^+ = (q')_2^-$이므로 입방체의 경계의 (6)에 의해 $\partial q'$과 $(q')_1^+ - (q')_1^-$의 적분이 같고, 두 면은 $\overline{c_{p,r_2}}$와 $\overline{c_{p,r_1}}$이다. 발산 정리의 (2)를 쓴다.

**3의 증명.** (i) $s = s_{p,r}$이라 하면 [[areas-of-closed-surfaces|구면과 원환면의 넓이]]의 (2)에 의해 $\partial_1s(t) \times \partial_2s(t) = r\cos t_2\,(s(t) - p) = r^2\cos t_2\,y(t)$이다. [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (7)의 (ii)에 의해 ${\operatorname{fl}_F}$의 피적분함수는 $r^2\cos t_2\,\langle F(s(t)), y(t) \rangle$이다. 외적의 노름이 $r^2\cos t_2$이고 $y(t) = r^{-1}(s(t) - p)$이므로 이것은 면적분의 피적분함수이기도 하다. (ii) $s_{p,r}$과 $(b_{p,r})_1^+$는 정의역과 값이 같은 입방체이다. 입방체의 경계의 (7)의 (iii)과 발산 정리의 (2)를 쓴다. (iii) 제한한 입방체를 $b'$이라 하자. $(b')_2^+ = (b')_2^-$이고, $(b')_3^+(s) = p + s_1e_3$과 $(b')_3^-(s) = p - s_1e_3$은 $s_2$에 따르지 않아 퇴화한다. 입방체의 경계의 (6)에 의해 $\partial b'$과 $(b')_1^+ - (b')_1^- = s_{p,r_2} - s_{p,r_1}$의 적분이 같다. 발산 정리의 (2)를 쓴다.

**4의 증명.** 입방체의 경계의 (7)의 (ii)와 발산 정리의 (2)에 의해 $\int_Z \operatorname{div} F$는 세 면 위의 적분을 그 부호로 더한 것이다. 구면과 원환면의 넓이의 (6)의 (i)에 의해 $z_1^+$의 두 편도함수의 외적은 $(r\cos s_1, r\sin s_1, 0)$이므로 첫 항이 나온다. 같은 (6)의 (ii)에 의해 $z_3^-$의 외적은 $(0, 0, s_1)$이고, $z_3^+$는 $z_3^-$에 상수벡터 $he_3$을 더한 것이므로 외적이 같다. 따라서 두 면의 피적분함수는 $F_3$의 값에 $s_1$을 곱한 것이고, 원판, 원기둥, 공, 원환면의 입방체의 (5)를 $q_{(p_1, p_2), r}$에 쓰면 $B$ 위의 적분이다.

**5의 증명.** $w_{R,r}$과 $(v_{R,r})_1^+$는 정의역과 값이 같다. 입방체의 경계의 (7)의 (iv), 발산 정리의 (2), 구면과 원환면의 넓이의 (5)의 (iii)을 쓴다.

**6의 증명.** (i) $e(\operatorname{Int} S)$에서 $u < v$이고 $D = \overline{e(\operatorname{Int} S)}$이며([[parametrized-region|입방체가 매개하는 영역]]의 (1)의 (ii)) $v - u$는 연속이므로 $D$에서 $u \le v$이다. $S \frown \{\lambda e_1 : 0 \le \lambda \le 1\}$은 비퇴화 닫힌 상자이다([[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (8)). $e$의 두 번 연속미분가능한 확장을 값이 $O$에 드는 열린집합으로 줄이고 같은 식을 쓰면 $c$의 확장이 되고, [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (4), (5)에 의해 두 번 연속미분가능하다. $y = e(s)$를 고정하고 $\lambda$를 $0$에서 $1$까지 바꾸면 마지막 좌표는 $u(y)$와 $v(y)$ 사이의 수를 모두 지나므로($u(y) = v(y)$이면 그 한 값) 상은 $K$이다. 안쪽의 두 점에서 $c$의 값이 같으면 $e$의 값이 같아 $s$가 같고, $v(e(s)) - u(e(s)) > 0$이므로 $\lambda$도 같다. $j < n$이면 $\partial_jc$의 처음 $n - 1$개의 값은 $\partial_je(s)$의 것이고, $\partial_nc$는 마지막 값만 $v(e(s)) - u(e(s))$이고 나머지가 $0$이다. 마지막 열로 전개하면([[cofactor-expansion|여인수 전개]]의 (1)) 마지막 자리의 항만 남고 그 소행렬은 $[De(s)]$이므로, 행렬식은 적힌 것과 같다. 안쪽에서는 두 인수가 모두 양수이다.

(ii) $g = v$라 하자. $s \in S$이고 $y = e(s)$, $x = y \frown v(y)e_1$이라 하면 $c_n^+(s) = x$이고, 그 $j$번째 편도함수는 $\partial_je(s)$에 $\sum_{q=1}^{n-1} \partial_qv(y)\,(\partial_je(s))_q$를 마지막 값으로 이어 붙인 벡터이다. 벡터 끼워 넣기와 ℝ³ 의 교대형식의 (4)에서 $i = n$으로 두면 $(-1)^{n-1}$과 ${\operatorname{fl}_F}$의 값의 곱은, 이 편도함수들을 처음 $n - 1$개의 열로, $F(x)$를 마지막 열로 갖는 행렬의 행렬식이다. $q < n$마다 마지막 행에서 $q$번째 행의 $\partial_qv(y)$배를 빼면 행렬식은 그대로이고([[determinant-of-transpose|전치행렬의 행렬식]]의 (1)과 (7)), 마지막 행은 마지막 자리의 수
$$
F_n(x) - \sum_{q=1}^{n-1} F_q(x)\,\partial_qv(y)
$$
만 남는다. 마지막 행으로 전개하면(여인수 전개의 (2)) 행렬식은 이 수에 $\det\,[De(s)]$를 곱한 것이다. $S$에서 적분하고 입방체가 매개하는 영역의 (2)를 $e$에 쓰면 $\Psi_v$이다. $g = u$일 때는 $c_n^-$에서 같은 계산을 한다.

(iii) $i < n$이면 $c_i^+$와 $c_i^-$의 점은 $e(\partial S)$의 점 위에 있고, 거기서 $u = v$이므로 값이 마지막 매개변수 $\lambda$에 따르지 않는다. 곧 퇴화한 입방체이다. 입방체의 경계의 (6)에 의해 $i = n$인 두 항만 남긴 사슬과 $\partial c$의 적분이 같다. 발산 정리의 (2)와 (ii)를 쓴다.

(iv) $q_{p,r}(t_1, 0) = q_{p,r}(t_1, 2\pi)$이므로 $c_2^+ = c_2^-$이고, $q_{p,r}(0, t_2) = p$이므로 $c_1^-$의 값은 $t_2$에 따르지 않아 퇴화한다. 입방체의 경계의 (6)에 의해 $\partial c$와 $c_1^+ + c_3^+ - c_3^-$의 적분이 같고, $n = 3$이면 $(-1)^{n-1} = 1$이다. 원 위에서 $u = v$이면 $c_1^+$의 값도 $\lambda$에 따르지 않는다.
:::

## 예시와 반례

:::example[공에서 발산이 거리의 제곱인 벡터장]
$F(x) = (x_1x_3^2,\ x_2x_1^2,\ x_3x_2^2)$이면 $\operatorname{div} F = \lVert x \rVert^2$입니다. 겉면에서 바로 계산하려면 $\int_E (y_1^2y_3^2 + y_2^2y_1^2 + y_3^2y_2^2)\cos t_2\,dt$를 구해야 합니다. 안쪽에서는 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (3)에 의해
$$
\begin{aligned}
\int_{C(0, r)} \lVert x \rVert^2\,dx &= 4\pi\int_0^r \rho^4\,d\rho \\
&= \frac{4}{5}\pi r^5
\end{aligned}
$$
이고, 이것이 $s_{0,r}$ 위의 유량입니다.
:::

:::example[안장 모양 지붕을 얹은 영역]
$D = \{y \in \mathbb{R}^2 : 0 \le y_1 \le 1,\ 0 \le y_2 \le 1\}$, $u = 0$, $v(y) = y_1y_2$라 하고 $F(x) = (x_1, 0, 0)$이라 합시다. $\operatorname{div} F = 1$이므로 왼쪽은 부피 $\int_D y_1y_2\,dy = \frac{1}{4}$입니다. 윗면의 몫은 $\Psi_v = \int_D (-y_1 \cdot y_2)\,dy = -\frac{1}{4}$이고 아랫면은 $0$입니다. 옆면 가운데 $x_1 = 1$인 것은 $0 \le x_3 \le x_2 \le 1$인 삼각형이고 거기서 $F_1 = 1$이라 몫은 넓이 $\frac{1}{2}$입니다. $x_1 = 0$에서는 $F = 0$이고, $x_2 = 0$과 $x_2 = 1$에서는 $F_2 = 0$입니다. 합은 $-\frac{1}{4} + \frac{1}{2} = \frac{1}{4}$입니다.
:::

:::counterexample[반구를 그래프로 보면 (6)의 가정을 만족하지 않는다]
$D$가 단위원판이고 $u = 0$, $v(y) = \sqrt{1 - \lVert y \rVert^2}$이면 $K$는 위쪽 반공입니다. 그러나 $v$는 원판을 포함하는 어떤 열린집합 위의 연속미분가능한 함수로도 넓혀지지 않습니다. $y = (\tau, 0)$에서 $\tau$가 $1$에 가까워지면 $\partial_1v = -\tau/\sqrt{1 - \tau^2}$의 절댓값이 얼마든지 커지기 때문입니다. 그래서 (6)을 쓸 수 없습니다. 이 도형은 공의 입방체를 $0 \le t_3 \le \pi/2$로 제한하면 매개할 수 있고, 발산 정리는 그 입방체로 씁니다.
:::

## 확인 질문

:::check[(4)에서 아랫면에만 빼기가 붙는 까닭은 무엇인가?]
$z_3^+$와 $z_3^-$는 원판을 같은 방식으로 매개해 외적이 모두 위쪽을 향합니다. 윗면에서는 위쪽이 원기둥의 바깥이지만 아랫면에서는 위쪽이 안쪽입니다. 바깥으로 나가는 양을 세려면 아랫면의 부호를 바꾸어야 하고, 경계 사슬의 계수 $-1$이 그 일을 합니다.
:::

:::check[(6)의 (iii)을 원판에 쓰지 못하고 (iv)를 따로 둔 까닭은 무엇인가?]
원판을 매개하는 $q_{p,r}$에서는 $e(\partial S)$가 둘레의 원만이 아니라 중심과 반지름 하나도 포함합니다. (iii)의 가정은 거기서도 $u = v$일 것을 요구하는데, 그 점들 가운데에는 $u < v$인 것이 보통입니다. (iv)는 반지름 위의 면이 서로 지워지고 중심 위의 면이 퇴화한다는 것을 써서 둘레에서의 조건만 남깁니다.
:::
