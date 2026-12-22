---
title: 원판, 원기둥, 공, 원환면의 입방체
title_en: Cubes for Discs, Cylinders, Balls and Solid Tori
aliases: [극좌표 입방체, 원기둥 좌표 입방체, 구면 좌표 입방체, 속이 찬 원환면, 공의 부피, 원기둥의 부피, 극좌표 변수 바꾸기, polar coordinates, cylindrical coordinates, spherical coordinates, solid torus, volume of a ball]
kind: theorem
field: real-analysis
msc: ["26B15", "58A10"]
level: undergrad
summary: "원판, 속이 찬 원기둥, 공, 속이 찬 원환면을 저마다 입방체 하나의 상으로 나타낸다. 네 입방체는 안쪽에서 단사이고 미분의 행렬식이 양수이므로, 그 위의 연속함수의 적분을 극좌표, 원기둥 좌표, 구면 좌표로 계산하는 식과 네 입체의 부피를 얻는다. 상자의 변과 면이 어디로 가는지도 적는다."
requires: [set, subset, function, image-and-preimage, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, standard-basis, matrix-of-a-linear-map, determinant, determinant-and-invertibility, open-set-in-metric-space, open-ball, interior-and-closure, continuous-map, euclidean-metric-on-rn, norm-in-inner-product-space, continuity-of-maps-into-rn, rn-identifications-and-concatenation, partial-derivative, total-derivative, invertible-linear-maps, continuously-differentiable-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, intermediate-value-theorem, riemann-integral, linearity-of-the-integral, fundamental-theorem-of-calculus-first-form, modulus-of-complex-number, polar-form, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, derivatives-of-cosine-and-sine, area-of-a-disc, closed-box-in-rn, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, iterated-integrals-on-a-box, riemann-integral-on-a-box-in-low-dimensions, jordan-measurable-set, integral-over-a-jordan-measurable-set, wedge-of-linear-forms, differential-form, change-of-variables-with-degenerate-boundary, cube-in-rn, integral-of-a-form-over-a-cube, reparametrization-of-a-cube]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "7.3 Change of Variables in Multiple Integrals, trench_real_analysis.tex:35584–35624 (단위 원판의 넓이), 35757–35775 (Polar Coordinates), 35864–35891 (Spherical Coordinates, 식 (7.3.58), (7.3.59)), 35893–35927 (Example 7.3.4), 36384–36395 (Exercise 7.3.22)"
    checked: original
    note: "단위 원판을 닫힌 상자 [0, 1] × [0, 2π] 의 상으로 나타내고 넓이 π 를 구하는 대목이 (1)의 r = 1 인 경우이다. 식 (7.3.58)의 구면 좌표는 좌표의 순서와 위도를 쓰는 것까지 b_{0,r} 의 식과 같고, 행렬식 r²cos φ 도 (3)의 것과 같다. 35621–35624행은 G(r, 0) = G(r, 2π) 이고 이 사상이 단사가 아니라서 앞의 변수 바꾸기 정리를 쓸 수 없다고 적으며, 앞의 등식은 (6)의 (i)에 있다. Example 7.3.4 는 공의 여덟 조각 가운데 하나의 부피 πa³/6 을 같은 좌표로 구한다. Exercise 7.3.22 의 (c)는 단위 공의 위쪽 절반에서 z² 의 적분을 반복 적분으로 적어 구하게 하며, 예시 '공에서 높이의 제곱의 적분'의 절반이다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Cells 절, tex/diffgeo/stokes.tex:232–251 (Area of a circle); Boundaries 절, tex/diffgeo/stokes.tex:389–426 (Boundary of a unit disk); 연습문제, tex/diffgeo/stokes.tex:911–953 (Spherical coordinates)"
    checked: original
    note: "232–251행은 [0, R] × [0, 2π] 위의 2-cell 로 원판의 넓이 πR² 을 구한다. q_{0,R} 과 같은 식이다. 911–953행의 연습문제는 순서가 (ρ, φ, θ) 이고 φ 가 여위도인 3-cell 에서 행렬식 ρ² sin φ 를 구한다. 389–426행의 예는 원판의 2-cell 에서 두 변이 서로 지워지고 한 변이 원점으로 가는 상수함수라고 적으며, (6)의 (i)과 같은 관찰이다."
  - ref: teo-mathematical-analysis-2
    loc: "6.5.2 Polar Coordinates, Theorem 6.63 (p.469), Example 6.56 (p.474–475), 6.5.3 Spherical Coordinates, Theorem 6.64 (p.479), Example 6.58 (p.481–482), Example 6.59 (p.482)"
    checked: original
    note: "두 정리는 각마다 반지름의 범위가 두 연속함수 사이인 영역에서 극좌표와 구면 좌표의 적분 식을 준다. 원판과 공이 그 특별한 경우이고, (5)의 q 와 b 부분에 해당한다. 구면 좌표의 각은 여위도이고 적분 순서는 ρ, φ, θ 이다. Example 6.58 은 반지름이 3 인 공의 위쪽 절반에서 x² + 4z 의 적분을 구면 좌표와 대칭으로 구하고, Example 6.59 는 공의 여덟 조각 가운데 하나에서 x⁴ 의 적분을 대칭으로 z⁴ 의 적분으로 바꾸어 구한다. 예시 '공에서 높이의 제곱의 적분'과 같은 종류의 적분이다. Example 6.56 은 (3)의 부피 4πa³/3 을 원판 위의 이중적분과 극좌표로 구한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 $\mathbb{R}^2$이나 $\mathbb{R}^3$의 점이고 $r$, $h$, $R$은 양수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $k$-입방체와 $Dc(t)$, $\partial_jc(t)$는 [[cube-in-rn|k-입방체]], $\int_c \omega$는 [[integral-of-a-form-over-a-cube|입방체 위의 적분]], 닫힌 공 $C(p, r)$은 [[open-ball]]의 것이다. $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]], $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], 상자의 내부 $\operatorname{Int} T$는 [[interior-and-closure]]의 것이다. $\mathbb{R}^2$의 닫힌 공을 원판이라고도 한다.

네 입방체를 다음과 같이 정한다. 첫째는 $\mathbb{R}^2$의 2-입방체이고 나머지는 $\mathbb{R}^3$의 3-입방체이다. 각각의 정의역 $T$는 식 아래의 부등식을 모두 만족하는 점 $t$ 전체의 닫힌 상자이다.

- **원판** $q_{p,r}$:
  $$
  \begin{gathered}
  q_{p,r}(t) = p + t_1(\cos t_2, \sin t_2), \\
  0 \le t_1 \le r,\ 0 \le t_2 \le 2\pi
  \end{gathered}
  $$
- **원기둥** $z_{p,r,h}$:
  $$
  \begin{gathered}
  \begin{aligned}
  z_{p,r,h}(t) = p + (&t_1\cos t_2, \\
  &t_1\sin t_2, t_3),
  \end{aligned} \\
  0 \le t_1 \le r,\ 0 \le t_2 \le 2\pi, \\
  0 \le t_3 \le h
  \end{gathered}
  $$
- **공** $b_{p,r}$:
  $$
  \begin{gathered}
  \begin{aligned}
  b_{p,r}(t) = p + t_1(&\cos t_3 \cos t_2, \\
  &\cos t_3 \sin t_2, \\
  &\sin t_3),
  \end{aligned} \\
  0 \le t_1 \le r,\ 0 \le t_2 \le 2\pi, \\
  -\pi/2 \le t_3 \le \pi/2
  \end{gathered}
  $$
- **속이 찬 원환면** $v_{R,r}$($0 < r < R$):
  $$
  \begin{gathered}
  \begin{aligned}
  v_{R,r}(t) = (&(R + t_1\cos t_3)\cos t_2, \\
  &(R + t_1\cos t_3)\sin t_2, \\
  &t_1\sin t_3),
  \end{aligned} \\
  0 \le t_1 \le r,\ 0 \le t_2 \le 2\pi, \\
  0 \le t_3 \le 2\pi
  \end{gathered}
  $$

공에서 $t_2$는 경도, $t_3$은 위도이다. 원환면에서 $t_2$는 $x_3$축을 도는 각, $t_3$은 단면인 원을 도는 각이다. 네 입방체는 모두 모든 자연수 $k$에서 $k$번 연속미분가능하고, $\operatorname{Int} T$에서 단사이며, 다음이 성립한다.

1. (원판) $q_{p,r}$의 상은 $C(p, r) \subseteq \mathbb{R}^2$이고
   $$
   \begin{gathered}
   \det\,[Dq_{p,r}(t)] = t_1, \\
   \operatorname{vol}(C(p, r)) = \pi r^2
   \end{gathered}
   $$
   이다. 부피는 [[area-of-a-disc|원판의 넓이]]의 (1)의 것과 같은 값이다.
2. (원기둥) $z_{p,r,h}$의 상은
   $$
   \begin{aligned}
   &Z = \{x \in \mathbb{R}^3 : \\
   &\quad (x_1 - p_1)^2 + (x_2 - p_2)^2 \le r^2, \\
   &\quad p_3 \le x_3 \le p_3 + h\}
   \end{aligned}
   $$
   이고 $\det\,[Dz_{p,r,h}(t)] = t_1$, $\operatorname{vol}(Z) = \pi r^2h$이다.
3. (공) $b_{p,r}$의 상은 $C(p, r) \subseteq \mathbb{R}^3$이고
   $$
   \begin{gathered}
   \det\,[Db_{p,r}(t)] = t_1^2\cos t_3, \\
   \operatorname{vol}(C(p, r)) = \frac{4}{3}\pi r^3
   \end{gathered}
   $$
   이다.
4. (속이 찬 원환면) $0 < r < R$이면 $v_{R,r}$의 상은
   $$
   \begin{aligned}
   &V = \{x \in \mathbb{R}^3 : \\
   &\quad \Bigl(\sqrt{x_1^2 + x_2^2} - R\Bigr)^2 + x_3^2 \le r^2\}
   \end{aligned}
   $$
   이고 $\det\,[Dv_{R,r}(t)] = t_1(R + t_1\cos t_3)$, $\operatorname{vol}(V) = 2\pi^2Rr^2$이다.
5. (좌표로 하는 적분) $c$가 네 입방체 가운데 하나이고 $T$가 그 정의역이라 하자. $\det\,[Dc(t)]$는 $T$에서 $0$ 이상이고 $\operatorname{Int} T$에서 양수이다. $c(T)$는 조르당 가측이고, 모든 연속함수 $f : c(T) \to \mathbb{R}$에서
   $$
   \begin{aligned}
   &\int_{c(T)} f \\
   &\quad = \int_T f(c(t))\,\det\,[Dc(t)]\,dt
   \end{aligned}
   $$
   이다. $f$가 $c(T)$를 포함하는 $\mathbb{R}^n$의 열린집합 위의 연속함수이면($n$은 $2$나 $3$)
   $$
   \int_c f\,dx_1 \wedge \cdots \wedge dx_n = \int_{c(T)} f
   $$
   이다.
6. (변과 면) 아래의 등식은 양변의 점이 정의역에 드는 모든 경우에 성립한다.
   - (i) $q_{p,r}(0, t_2) = p$이고 $q_{p,r}(t_1, 0) = q_{p,r}(t_1, 2\pi)$이다. $q_{p,r}(r, t_2) = p + r(\cos t_2, \sin t_2)$이다.
   - (ii) $z_{p,r,h}(0, t_2, t_3) = p + t_3e_3$은 $t_2$에 따르지 않고, $z_{p,r,h}(t_1, 0, t_3) = z_{p,r,h}(t_1, 2\pi, t_3)$이다.
   - (iii) $b_{p,r}(0, t_2, t_3) = p$이고, $b_{p,r}(t_1, t_2, \pi/2) = p + t_1e_3$과 $b_{p,r}(t_1, t_2, -\pi/2) = p - t_1e_3$은 $t_2$에 따르지 않으며, $b_{p,r}(t_1, 0, t_3) = b_{p,r}(t_1, 2\pi, t_3)$이다.
   - (iv) $v_{R,r}(0, t_2, t_3) = (R\cos t_2, R\sin t_2, 0)$은 $t_3$에 따르지 않고, $v_{R,r}(t_1, 0, t_3) = v_{R,r}(t_1, 2\pi, t_3)$이며 $v_{R,r}(t_1, t_2, 0) = v_{R,r}(t_1, t_2, 2\pi)$이다.
:::

:::english
$p$ is a point of $\mathbb{R}^2$ or $\mathbb{R}^3$ and $r$, $h$, $R$ are positive; all notions are those of the corresponding entries. A closed ball of $\mathbb{R}^2$ is also called a disc. We define four cubes; each domain $T$ is the closed box given by the inequalities.

- **Disc** $q_{p,r}(t) = p + t_1(\cos t_2, \sin t_2)$, $0 \le t_1 \le r$, $0 \le t_2 \le 2\pi$ (a 2-cube in $\mathbb{R}^2$).
- **Cylinder** $z_{p,r,h}(t) = p + (t_1\cos t_2, t_1\sin t_2, t_3)$, $0 \le t_1 \le r$, $0 \le t_2 \le 2\pi$, $0 \le t_3 \le h$.
- **Ball** $b_{p,r}(t) = p + t_1(\cos t_3\cos t_2, \cos t_3\sin t_2, \sin t_3)$, $0 \le t_1 \le r$, $0 \le t_2 \le 2\pi$, $-\pi/2 \le t_3 \le \pi/2$.
- **Solid torus** $v_{R,r}(t) = ((R + t_1\cos t_3)\cos t_2, (R + t_1\cos t_3)\sin t_2, t_1\sin t_3)$, $0 \le t_1 \le r$, $0 \le t_2 \le 2\pi$, $0 \le t_3 \le 2\pi$, where $0 < r < R$.

The last three are 3-cubes in $\mathbb{R}^3$. For the ball $t_2$ is the longitude and $t_3$ the latitude. All four are $k$ times continuously differentiable for every $k$ and injective on $\operatorname{Int} T$, and the following hold.

1. (Disc) The image of $q_{p,r}$ is $C(p, r) \subseteq \mathbb{R}^2$, $\det\,[Dq_{p,r}(t)] = t_1$ and $\operatorname{vol}(C(p, r)) = \pi r^2$, the value found in the entry on the area of a disc.
2. (Cylinder) The image of $z_{p,r,h}$ is $Z = \{x \in \mathbb{R}^3 : (x_1 - p_1)^2 + (x_2 - p_2)^2 \le r^2,\ p_3 \le x_3 \le p_3 + h\}$, $\det\,[Dz_{p,r,h}(t)] = t_1$ and $\operatorname{vol}(Z) = \pi r^2h$.
3. (Ball) The image of $b_{p,r}$ is $C(p, r) \subseteq \mathbb{R}^3$, $\det\,[Db_{p,r}(t)] = t_1^2\cos t_3$ and $\operatorname{vol}(C(p, r)) = \frac{4}{3}\pi r^3$.
4. (Solid torus) If $0 < r < R$, the image of $v_{R,r}$ is $V = \{x \in \mathbb{R}^3 : (\sqrt{x_1^2 + x_2^2} - R)^2 + x_3^2 \le r^2\}$, $\det\,[Dv_{R,r}(t)] = t_1(R + t_1\cos t_3)$ and $\operatorname{vol}(V) = 2\pi^2Rr^2$.
5. (Integration in coordinates) Let $c$ be one of the four cubes and $T$ its domain. Then $\det\,[Dc(t)]$ is nonnegative on $T$ and positive on $\operatorname{Int} T$, the set $c(T)$ is Jordan measurable, and $\int_{c(T)} f = \int_T f(c(t))\,\det\,[Dc(t)]\,dt$ for every continuous $f : c(T) \to \mathbb{R}$. If $f$ is a continuous function on an open set of $\mathbb{R}^n$ containing $c(T)$ ($n$ being $2$ or $3$), then $\int_c f\,dx_1 \wedge \cdots \wedge dx_n = \int_{c(T)} f$.
6. (Edges and faces) The following hold whenever the points lie in the domain. (i) $q_{p,r}(0, t_2) = p$, $q_{p,r}(t_1, 0) = q_{p,r}(t_1, 2\pi)$ and $q_{p,r}(r, t_2) = p + r(\cos t_2, \sin t_2)$. (ii) $z_{p,r,h}(0, t_2, t_3) = p + t_3e_3$ does not depend on $t_2$, and $z_{p,r,h}(t_1, 0, t_3) = z_{p,r,h}(t_1, 2\pi, t_3)$. (iii) $b_{p,r}(0, t_2, t_3) = p$; $b_{p,r}(t_1, t_2, \pi/2) = p + t_1e_3$ and $b_{p,r}(t_1, t_2, -\pi/2) = p - t_1e_3$ do not depend on $t_2$; $b_{p,r}(t_1, 0, t_3) = b_{p,r}(t_1, 2\pi, t_3)$. (iv) $v_{R,r}(0, t_2, t_3) = (R\cos t_2, R\sin t_2, 0)$ does not depend on $t_3$; $v_{R,r}(t_1, 0, t_3) = v_{R,r}(t_1, 2\pi, t_3)$ and $v_{R,r}(t_1, t_2, 0) = v_{R,r}(t_1, t_2, 2\pi)$.
:::

## 직관

직사각형 종이의 왼쪽 변을 한 점으로 오므리고, 위아래 두 변을 맞붙이면 원판이 됩니다. 종이의 안쪽 점들은 서로 겹치지 않고, 겹치거나 오그라드는 것은 변에서만 일어납니다. 변의 부피는 $0$이라 적분에는 영향이 없습니다. 원기둥은 이 원판을 위로 쌓은 것이고, 공과 속이 찬 원환면도 직육면체의 면 몇 개를 오므리고 맞붙인 것입니다.

행렬식은 좌표를 조금 움직였을 때 생기는 작은 네모나 작은 벽돌의 크기입니다. 원판에서 반지름을 조금 늘리면 그만큼 움직이지만, 각을 조금 늘리면 중심에서 멀수록 많이 움직입니다. 그 배율이 $t_1$입니다. 공에서는 위도 $t_3$인 곳의 위선이 반지름 $t_1\cos t_3$인 원이어서 경도 방향의 배율이 $t_1\cos t_3$이고, 위도 방향의 배율이 $t_1$이어서 곱이 $t_1^2\cos t_3$입니다. 원환면에서 $x_3$축을 도는 방향의 배율은 $x_3$축까지의 거리 $R + t_1\cos t_3$입니다.

좌표의 순서를 이렇게 잡은 까닭은 행렬식이 양수가 되게 하려는 것입니다. 그래서 입방체 위의 형식의 적분이 입체 위의 보통 적분과 부호까지 같습니다.

## 증명

:::idea
네 사상이 상자의 안쪽에서 단사이고 행렬식이 양수라는 것만 확인하면 (5)는 [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]에서 나오고, 부피는 $f = 1$인 경우입니다. 상과 단사는 극형식의 존재와 유일성으로 봅니다. 먼저 거리로 반지름을 정하고, 그다음 각을 하나씩 정합니다. 3차원의 행렬식은 서로 수직인 세 단위벡터의 행렬식 $1$에 배율을 곱한 것입니다.
:::

:::hint
공에서는 $\sin t_3$으로 위도를 먼저 정하세요. $-\pi/2 \le t_3 \le \pi/2$에서 $\cos t_3 \ge 0$이므로 $\cos t_3$도 함께 정해집니다. 원환면에서는 $\sqrt{x_1^2 + x_2^2}$이 $R + t_1\cos t_3$입니다.
:::

:::proof
먼저 되풀이해 쓰는 사실 넷을 적는다.

**(가)** $-\pi/2 \le u \le \pi/2$이면 $0 \le \cos u$이고, $-\pi/2 < u < \pi/2$이면 $0 < \cos u$이다. [[definition-of-pi|원주율]]의 (2)의 (iii)과, $\cos(\pi/2) = 0$과 [[cosine-and-sine|코사인과 사인]]의 (3)에 의한 $\cos(-\pi/2) = 0$에서 나온다. 또 $\sin(\pi/2) = 1$, $\sin(-\pi/2) = -1$이다.

**(나)** 실수 $\alpha$, $\beta$가 $\alpha^2 + \beta^2 = \rho^2$이고 $\rho > 0$이면 $\alpha = \rho\cos\theta$, $\beta = \rho\sin\theta$이고 $0 \le \theta < 2\pi$인 $\theta$가 있다. 복소수 $\alpha + \beta i$의 절댓값이 $\rho$이고([[modulus-of-complex-number|복소수의 절댓값]]) $0$이 아니므로 [[polar-form|극형식과 편각]]의 (1)과 (4)에서 나온다. $\rho = 0$이면 $\alpha = \beta = 0$이고 $\theta = 0$이 이 식을 만족한다. 거꾸로 $\cos\theta = \cos\theta'$, $\sin\theta = \sin\theta'$이고 $|\theta - \theta'| < 2\pi$이면 $\theta = \theta'$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 $\theta - \theta'$이 $2\pi$의 정수배이기 때문이다.

**(다)** $n$이 $2$나 $3$이고 $T \subseteq \mathbb{R}^n$이 $a$, $b$가 정하는 비퇴화 닫힌 상자이며 $u_j : [a_j, b_j] \to \mathbb{R}$가 연속이면
$$
\begin{aligned}
&\int_T u_1(t_1) \cdots u_n(t_n)\,dt \\
&\quad = \int_{a_1}^{b_1} u_1 \cdots \int_{a_n}^{b_n} u_n
\end{aligned}
$$
이다. [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (4)에 의해 마지막 좌표로 먼저 적분하면 $\int_{a_n}^{b_n} u_n$이 상수로 나오고, 남은 적분에 이것을 되풀이한다. 변수가 하나 남으면 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)에 의해 보통의 적분이다. 상수배는 [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3)이다.

**(라)** 네 식은 $\mathbb{R}^2$이나 $\mathbb{R}^3$ 전체에서 같은 식으로 정해진다. 좌표 함수, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1), (2), [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (6)에 의해 그 성분은 모든 $k$에서 $k$번 연속미분가능하고, [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 정의에 의해 사상도 그렇다. 그러므로 네 사상은 모든 $k$에서 $k$번 연속미분가능한 입방체이고, 이 전체에서의 식이 확장이며, 편도함수는 식을 성분마다 편미분한 것이다. $[Dc(t)]$의 $j$번째 열은 $\partial_jc(t)$이다.

아래에서 $t$, $t'$은 $T$의 점이고, 단사를 보일 때는 $\operatorname{Int} T$의 점이다. [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (5)에 의해 $\operatorname{Int} T$는 부등식을 모두 $<$로 바꾼 것이다.

**1의 상, 단사, 행렬식.** $q = q_{p,r}$로 쓴다. $\lVert q(t) - p \rVert = t_1 \le r$이므로([[cosine-and-sine|코사인과 사인]]의 (4)) 상은 $C(p, r)$에 포함된다. 거꾸로 $x \in C(p, r)$이면 $t_1 = \lVert x - p \rVert$로 두고 (나)를 $x - p$의 두 성분과 $\rho = t_1$에 쓰면 $q(t) = x$인 $t \in T$가 있다. $t, t' \in \operatorname{Int} T$이고 $q(t) = q(t')$이면 $p$까지의 거리에서 $t_1 = t_1' > 0$이고, 나누면 $\cos t_2 = \cos t_2'$, $\sin t_2 = \sin t_2'$이다. $|t_2 - t_2'| < 2\pi$이므로 (나)에 의해 $t_2 = t_2'$이다. 두 편도함수는 $(\cos t_2, \sin t_2)$, $(-t_1\sin t_2, t_1\cos t_2)$이므로 [[determinant|행렬식]]의 (4)에 의해 행렬식은 $t_1(\cos t_2)^2 + t_1(\sin t_2)^2 = t_1$이다.

**2의 상, 단사, 행렬식.** $z_{p,r,h}(t)$의 앞의 두 성분은 $q_{(p_1, p_2), r}(t_1, t_2)$의 성분이고 셋째 성분은 $p_3 + t_3$이므로 상과 단사는 1에서 나온다. 셋째 편도함수는 $e_3$이고 앞의 두 편도함수의 셋째 성분은 $0$이므로, [[determinant|행렬식]]의 (4)의 $3 \times 3$ 식에서 $q$의 행렬식 $t_1$만 남는다.

**3차원의 세 벡터.** $t_2$, $t_3$에 대하여
$$
\begin{aligned}
y &= (\cos t_3\cos t_2,\ \cos t_3\sin t_2, \\
&\qquad \sin t_3), \\
w &= (-\sin t_2,\ \cos t_2,\ 0), \\
y^\circ &= (-\sin t_3\cos t_2,\ -\sin t_3\sin t_2, \\
&\qquad \cos t_3)
\end{aligned}
$$
로 쓴다. $\lVert y \rVert^2 = (\cos t_3)^2 + (\sin t_3)^2 = 1$이고, $\partial_2 y = \cos t_3\,w$, $\partial_3 y = y^\circ$이다. 열이 차례로 $y$, $w$, $y^\circ$인 행렬의 행렬식은 같은 $3 \times 3$ 식으로
$$
\begin{aligned}
&(\cos t_3)^2(\cos t_2)^2 \\
&\quad + (\sin t_2)^2\bigl((\cos t_3)^2 + (\sin t_3)^2\bigr) \\
&\quad + (\sin t_3)^2(\cos t_2)^2 \\
&= (\cos t_2)^2 + (\sin t_2)^2 = 1
\end{aligned}
$$
이다.

**3의 상, 단사, 행렬식.** $b = b_{p,r}$로 쓰면 $b(t) = p + t_1y$이다. $\lVert b(t) - p \rVert = t_1 \le r$이므로 상은 $C(p, r)$에 포함된다. 거꾸로 $x \in C(p, r)$이고 $t_1 = \lVert x - p \rVert$라 하자. $t_1 = 0$이면 $t = (0, 0, 0)$이다. $t_1 > 0$이면 $\bar{y} = t_1^{-1}(x - p)$는 $\lVert \bar{y} \rVert = 1$이므로 $-1 \le \bar{y}_3 \le 1$이다. $\sin$은 연속이고 (가)에 의해 $\sin(-\pi/2) = -1$, $\sin(\pi/2) = 1$이므로 [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $\sin t_3 = \bar{y}_3$인 $t_3 \in [-\pi/2, \pi/2]$가 있다. $\bar{y}_1^2 + \bar{y}_2^2 = 1 - \bar{y}_3^2 = (\cos t_3)^2$이고 (가)에 의해 $\cos t_3 \ge 0$이므로, (나)를 $\rho = \cos t_3$에 쓰면 $\bar{y}_1 = \cos t_3\cos t_2$, $\bar{y}_2 = \cos t_3\sin t_2$인 $t_2 \in [0, 2\pi)$가 있다. 그러면 $b(t) = x$이다.

$t, t' \in \operatorname{Int} T$이고 $b(t) = b(t')$이면 $p$까지의 거리에서 $t_1 = t_1' > 0$이고, 나누면 두 $y$가 같다. 셋째 성분에서 $\sin t_3 = \sin t_3'$이므로 $(\cos t_3)^2 = (\cos t_3')^2$이고, (가)에 의해 두 코사인은 양수이므로 같다. $|t_3 - t_3'| < \pi$이므로 (나)에 의해 $t_3 = t_3'$이다. 앞의 두 성분을 $\cos t_3 > 0$으로 나누면 (나)에 의해 $t_2 = t_2'$이다.

편도함수는 차례로 $y$, $t_1\cos t_3\,w$, $t_1y^\circ$이다. [[wedge-of-linear-forms|1-교대형식의 쐐기곱과 행렬식]]의 (2)에 의해, 세 벡터를 열로 하는 행렬의 행렬식은 $dx_1 \wedge dx_2 \wedge dx_3$의 값이고 벡터마다 선형이다. 그래서 행렬식은 $t_1\cos t_3 \cdot t_1 \cdot 1 = t_1^2\cos t_3$이다.

**4의 상, 단사, 행렬식.** $v = v_{R,r}$, $\rho = R + t_1\cos t_3$으로 쓴다. $|\cos t_3| \le 1$이므로 $\rho \ge R - r > 0$이다. $x = v(t)$이면 $x_1^2 + x_2^2 = \rho^2$이므로 $\sqrt{x_1^2 + x_2^2} = \rho$이고 $(\rho - R)^2 + x_3^2 = t_1^2 \le r^2$이다. 거꾸로 $x \in V$이고 $\rho = \sqrt{x_1^2 + x_2^2}$이라 하자. $t_1 = \sqrt{(\rho - R)^2 + x_3^2}$으로 두면 $t_1 \le r$이고, (나)에 의해 $\rho - R = t_1\cos t_3$, $x_3 = t_1\sin t_3$인 $t_3 \in [0, 2\pi)$가 있다. 다시 (나)에 의해 $x_1 = \rho\cos t_2$, $x_2 = \rho\sin t_2$인 $t_2 \in [0, 2\pi)$가 있고, $\rho = R + t_1\cos t_3$이므로 $v(t) = x$이다.

$t, t' \in \operatorname{Int} T$이고 $v(t) = v(t') = x$이면 $\sqrt{x_1^2 + x_2^2}$에서 $t_1\cos t_3 = t_1'\cos t_3'$이고 셋째 성분에서 $t_1\sin t_3 = t_1'\sin t_3'$이다. 제곱해 더하면 $t_1 = t_1' > 0$이고 (나)에 의해 $t_3 = t_3'$이다. 앞의 두 성분을 같은 양수 $\rho$로 나누면 (나)에 의해 $t_2 = t_2'$이다.

편도함수는 차례로 $y$, $\rho w$, $t_1y^\circ$이므로 3에서와 같이 행렬식은 $\rho\,t_1$이다.

**5의 증명.** $T$에서 $t_1 \ge 0$이고, 공에서는 (가)에 의해 $\cos t_3 \ge 0$이며, 원환면에서는 $R + t_1\cos t_3 > 0$이므로 네 행렬식은 $0$ 이상이다. $\operatorname{Int} T$에서는 $t_1 > 0$이고 공에서 $\cos t_3 > 0$이므로 양수이다. 그러면 $\operatorname{Int} T$의 모든 점 $t$에서 [[determinant-and-invertibility|행렬식과 가역성]]의 (1)과 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 $Dc(t)$는 가역이고, $c$는 $\operatorname{Int} T$에서 단사이다. [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]의 (4)의 (ii)를 (라)의 확장에 쓰면 $c(T)$는 조르당 가측이고
$$
\int_{c(T)} f = \int_T f(c(t))\,|\det\,[Dc(t)]|\,dt
$$
이다. $T$에서 행렬식이 $0$ 이상이므로 절댓값을 떼면 첫째 등식이다. 둘째 등식은 [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (7)의 (ii)와 견주면 된다.

**부피.** 같은 (4)의 (ii)에 의해 $\operatorname{vol}(c(T)) = \int_T \det\,[Dc(t)]\,dt$이다. (다)와 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)을 쓴다. $\sin' = \cos$이고 $\sin(2\pi) = \sin 0 = 0$이다.

- 원판: $\int_0^r u\,du \cdot 2\pi = \dfrac{r^2}{2} \cdot 2\pi = \pi r^2$.
- 원기둥: $\dfrac{r^2}{2} \cdot 2\pi \cdot h = \pi r^2h$.
- 공: $\int_0^r u^2\,du \cdot 2\pi \cdot \int_{-\pi/2}^{\pi/2} \cos u\,du = \dfrac{r^3}{3} \cdot 2\pi \cdot 2 = \dfrac{4}{3}\pi r^3$.
- 원환면: $\det = Rt_1 + t_1^2\cos t_3$이므로 두 항으로 나누면
  $$
  \begin{aligned}
  &R \cdot \frac{r^2}{2} \cdot 2\pi \cdot 2\pi \\
  &\qquad + \frac{r^3}{3} \cdot 2\pi \cdot \int_0^{2\pi} \cos u\,du \\
  &\quad = 2\pi^2Rr^2 + 0
  \end{aligned}
  $$
  이다.

[[area-of-a-disc|원판의 넓이]]의 (1)은 같은 집합 $C(p, r) \subseteq \mathbb{R}^2$의 같은 뜻의 부피를 $\pi r^2$이라 한다.

**6의 증명.** 식에 값을 넣은 것이다. $\cos 0 = \cos(2\pi) = 1$, $\sin 0 = \sin(2\pi) = 0$과, (가)의 $\pi/2$와 $-\pi/2$에서의 값을 쓴다.
:::

## 예시와 반례

:::example[극좌표로 하는 적분]
$\mathbb{R}^2$의 원판 $D = C(p, 2)$에서 $f(x) = \lVert x - p \rVert^4$의 적분을 구합시다. $f(q_{p,2}(t)) = t_1^4$이므로 (5)에 의해
$$
\begin{aligned}
\int_D f &= \int_0^2 u^4 \cdot u\,du \cdot 2\pi \\
&= \frac{2^6}{6} \cdot 2\pi = \frac{64\pi}{3}
\end{aligned}
$$
입니다. $\int_{q_{p,2}} f\,dx_1 \wedge dx_2$도 같은 값입니다.
:::

:::example[공에서 높이의 제곱의 적분]
$p = 0_{\mathbb{R}^3}$, $B = C(p, 1)$이고 $f(x) = x_3^2$이면 $f(b_{p,1}(t)) = t_1^2(\sin t_3)^2$이고 행렬식은 $t_1^2\cos t_3$입니다. $u$에서의 값이 $(\sin u)^3/3$인 함수의 도함수가 $(\sin u)^2\cos u$이므로
$$
\begin{aligned}
\int_B f &= \int_0^1 u^4\,du \cdot 2\pi \\
&\qquad \cdot \int_{-\pi/2}^{\pi/2} (\sin u)^2\cos u\,du \\
&= \frac{1}{5} \cdot 2\pi \cdot \frac{2}{3} = \frac{4\pi}{15}
\end{aligned}
$$
입니다.
:::

:::counterexample[각을 0 에서 4π 까지 잡으면 형식의 적분은 넓이의 두 배가 된다]
$q_{p,r}$와 같은 식을 $0 \le t_1 \le r$, $0 \le t_2 \le 4\pi$인 상자 위에서 쓴 2-입방체를 $c$라 합시다. $c$의 상은 여전히 원판 $C(p, r)$이고 행렬식도 $t_1$이지만, 안쪽에서 $(t_1, t_2)$와 $(t_1, t_2 + 2\pi)$가 같은 점으로 가므로 단사가 아닙니다. 이때
$$
\begin{aligned}
&\int_c dx_1 \wedge dx_2 \\
&\quad = \int_0^r u\,du \cdot 4\pi = 2\pi r^2
\end{aligned}
$$
으로 넓이의 두 배입니다. 원판을 두 번 덮었기 때문입니다.
:::

## 확인 질문

:::check[공의 입방체에서 위도와 경도의 순서를 바꾸면 무엇이 달라지는가?]
둘째 좌표를 위도, 셋째 좌표를 경도로 하면 행렬식이 $-t_1^2\cos t_2$가 되어 안쪽에서 음수입니다. 상과 부피는 그대로이지만, [[reparametrization-of-a-cube|입방체의 매개변수 바꾸기]]의 (4)의 (iv)에 의해 형식의 적분은 모두 부호가 바뀝니다. 그래서 $\int_c dx_1 \wedge dx_2 \wedge dx_3 = -\dfrac{4}{3}\pi r^3$입니다. 위도 대신 북극에서 잰 각 $\pi/2 - t_3$을 쓰면 한 좌표가 뒤집혀 부호가 한 번 더 바뀝니다. (반지름, 북극에서 잰 각, 경도)의 순서에서 행렬식이 양수인 까닭입니다.
:::

:::check[r = R 이나 r > R 이면 원환면의 식은 어디서 깨지는가?]
$\rho = R + t_1\cos t_3 > 0$을 쓰는 곳에서 깨집니다. $r > R$이면 $t_1$이 $R$보다 크고 $t_3$이 $\pi$에 가까운 안쪽 점에서 $\rho < 0$이고 행렬식 $t_1\rho$가 음수입니다. $r = R$이면 안쪽에서는 여전히 $\rho > R - r = 0$이라 행렬식이 양수이지만, $t_1 = R$, $t_3 = \pi$에서 $\rho = 0$이 되어 가운데의 구멍이 한 점으로 막힙니다. 그런 점은 상자의 면에 있습니다.
:::

:::check[속이 찬 원환면의 부피가 단면의 넓이와 어떤 길이의 곱으로 읽히는가?]
$2\pi^2Rr^2 = (\pi r^2)(2\pi R)$이므로, 단면인 반지름 $r$의 원판의 넓이에 단면의 중심이 지나가는 원의 둘레 $2\pi R$를 곱한 것입니다. 바깥쪽($\cos t_3 > 0$)에서 더 길게 도는 몫과 안쪽($\cos t_3 < 0$)에서 덜 도는 몫이 $\int_0^{2\pi} \cos u\,du = 0$으로 지워집니다.
:::
