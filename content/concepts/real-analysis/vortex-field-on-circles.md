---
title: 원을 도는 회오리 벡터장
title_en: Vortex Vector Field on Circles
aliases: [원 위의 회오리 벡터장, 회오리 벡터장의 원 적분, vortex vector field on a circle]
kind: theorem
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "회오리 벡터장 F 를 원점이 중심인 원 곡선을 따라 적분하면 피적분함수가 늘 1 이어서 한 바퀴의 적분은 2π 이다. 정사각형에서 열린 원판을 뺀 집합의 그린 정리로 원점 둘레의 정사각형 둘레의 적분 4κ 가 원의 적분과 같으므로 κ = ∫_{−1}^{1}(1 + t²)⁻¹dt = π/2 이고, 원점을 안쪽에 품는 직사각형의 둘레의 적분은 2π 이다. 중심이 아무 점인 원에서는 원점이 원판 밖에 있으면 0, 원판 안쪽에 있으면 2π 이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, riemann-integral, cosine-and-sine, curve-on-a-closed-interval, chain-of-curves, vector-field-and-line-integral, jordan-measurable-set, integral-over-a-jordan-measurable-set, simple-regions-in-the-plane, vortex-vector-field, vortex-field-on-slit-planes, rectangular-frame, vortex-field-around-rectangles, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-values-and-pi-estimates, circle-curve, green-theorem-on-a-disc]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2.2소절 Path integral of a one-form, Example 9.2.8 (p.74), Example 9.2.11 (p.75), Example 9.2.13 (p.77); 9.3.1소절 Path independent integrals, Example 9.3.7 (p.88); 9.3.3소절 Exercises, Exercise 9.3.10 (p.90); 10.6절 Green's theorem, Example 10.6.5 (p.131); 11.4.4소절 Exercises, Exercise 11.4.11 (p.168)"
    checked: original
    note: "출처 Example 9.2.8 은 ℝ² ∖ {(0, 0)} 위의 일차 미분형식 ω = −y/(x² + y²) dx + x/(x² + y²) dy 를 두고, Example 9.2.11 은 γ(t) = (cos t, sin t) (t ∈ [0, 2π]) 를 따른 ω 의 적분을 피적분함수가 1 이라는 계산으로 2π 라 하며, 같은 원을 [0, 1] 위에서 (cos 2πt, sin 2πt) 로 매긴 경로에서도 2π, (cos(−t), sin(−t)) 로 거꾸로 도는 경로에서는 −2π 를 얻는다. (1)은 반지름이 r 이고 시각의 구간이 [a, b] 인 경우의 같은 계산이다. 출처 Example 9.2.13 은 단위원을 두 바퀴 도는 β(t) = (cos 2t, sin 2t) 를 따른 −y dx + x dy 의 적분을 4π 로 계산하는데, 이 미분형식은 단위원 위에서 ω 와 같은 값을 갖는다. 예시 '같은 원을 두 바퀴'는 같은 상을 두 바퀴 도는 곡선을 [0, 4π] 위의 원 곡선으로 매긴 것이다. 출처 Example 9.3.7 은 ω 가 ∂/∂y(−y/(x² + y²)) = ∂/∂x(x/(x² + y²)) 를 만족하지만 df = ω 인 f 가 없다는 것을 Example 9.2.11 의 값 2π 로 보인다. 출처 Example 10.6.5 는 (P, Q) 를 vortex vector field 라 부르고, 안쪽(interior)에 원점을 품는 직사각형을 시계 반대 방향으로 도는 경로를 따른 적분이 2π 라는 것을, 직사각형과 원점 중심의 작은 원 사이의 영역을 축으로 잘라 네 조각에 그린 정리를 쓰고 원 위의 적분을 계산해서 보인다. 끝에서 경로가 원점을 품지 않으면 그린 정리로 적분이 0 이어서 이 적분이 원점이 경로 안에 있는지를 알려 준다고 적는다. (2)는 직사각형 대신 원점이 가운데인 정사각형 Σ_s 와 원 사이를 원판의 그린 정리 (3)(대각선으로 자른 네 조각)으로 옮긴 것이고, (4)는 출처 Example 10.6.5 의 진술이며, (5)는 같은 판정을 직사각형 대신 원에 대해 진술한 것이다. 확인 질문 'R = {(x, y) : −3 ≤ x ≤ 1, −1 ≤ y ≤ 5} 의 둘레 꺾은선 Π_R 를 따른 F 의 적분은?'은 출처 Example 10.6.5 의 주장을 원점이 가운데에 있지 않은 직사각형에 쓴 것이다. 출처 Exercise 9.3.10 은 원점을 지나지 않는 닫힌 경로가 음의 실수축과 k 개의 점에서 만나면 ω 의 적분이 |ℓ| ≤ k 인 정수 ℓ 에 대한 2πℓ 이라는 것을 보이게 한다. 출처 Exercise 11.4.11 은 tan 의 역함수 arctan 이 arctan(x) = ∫_0^x 1/(1 + t²) dt 를 만족한다는 것과 1 − 1/3 + 1/5 − ⋯ = π/4 를 보이게 하며, 이 두 결과를 함께 쓰면 ∫_0^1 1/(1 + t²) dt = π/4 가 된다. (3)은 κ = ∫_{−1}^{1}(1 + t²)⁻¹ dt = π/2 를 arctan 없이 선적분의 두 값 4κ 와 2π 를 맞대어 얻는다."
  - ref: lebl-basic-analysis
    loc: "5.5절 Improper integrals, Example 5.5.9 (p.218)"
    checked: original
    note: "출처 Example 5.5.9 는 arctan 을 써서 ∫_{−∞}^{∞} 1/(1 + x²) dx = π 를 계산한다. (3)의 ∫_{−1}^{1}(1 + t²)⁻¹ dt = π/2 는 같은 피적분함수의 [−1, 1] 위의 적분이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, Example 10.6.5 대조, ∫ln(5+4cos t) = 4π ln 2 를 mpmath로 재계산). 확인 질문의 직사각형을 항목 예와 겹치지 않게 바꿨다."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$의 원소 $(x, y)$, 벡터장, 선적분 $\int_\gamma F$, $\int_\Gamma F$, 표기 $\int_\gamma P\,dx + Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이고, 곡선열과 "$S$ 안의" 곡선열은 [[chain-of-curves|곡선열]]의 것이다. $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 주고, 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]]의 것이다. 회오리 벡터장 $F$, 그 성분 $P$, $Q$, 원점을 뺀 평면 $U_0$, 정사각형 둘레 $\Sigma_a$는 [[vortex-vector-field|회오리 벡터장]]의 것이고,
$$
\kappa = \int_{-1}^{1} \frac{1}{1 + t^2}\,dt
$$
는 [[vortex-field-on-slit-planes|회오리 벡터장과 잘린 평면]]의 것이다. 원, 원 곡선 $c_{p,r}$와 그 연장 $\tilde{c}_{p,r}$는 [[circle-curve|원 곡선]]의 것이다. 직사각형 $R$와 그 두 경계 곡선열 $\Gamma$, $\hat{\Gamma}$는 [[vortex-field-around-rectangles|직사각형을 도는 회오리 벡터장]]의 것이고, 둘레 꺾은선 $\Pi_R$는 [[rectangular-frame|직사각형 틀]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이고, 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다.

다음이 성립한다.

1. (원점이 중심인 원) $r$가 양수이고 $a < b$인 실수 $a$, $b$에 대하여, 중심이 $0_{\mathbb{R}^2}$이고 반지름이 $r$인 원은 $U_0$의 부분집합이고, 모든 실수 $t$에서
   $$
   \begin{aligned}
   &-r\,P(\tilde{c}_{0,r}(t))\sin t \\
   &\quad + r\,Q(\tilde{c}_{0,r}(t))\cos t = 1
   \end{aligned}
   $$
   이다. 따라서 $\int_{\tilde{c}_{0,r}|_{[a, b]}} F = b - a$이다. 특히 $\int_{c_{0,r}} F = 2\pi$이고, $\int_{\tilde{c}_{0,r}|_{[0, 4\pi]}} F = 4\pi$이다.
2. (정사각형 둘레와 원) $0 < r < s$인 실수 $r$, $s$에 대하여 $\Sigma_s$와 $c_{0,r}$는 $U_0$ 안의 곡선열이고
   $$
   \int_{\Sigma_s} F = \int_{c_{0,r}} F = 2\pi
   $$
   이다. 곧 모든 양수 $s$에서 $\int_{\Sigma_s} F = 2\pi$이다.
3. ($\kappa$의 값) $4\kappa = 2\pi$이다. 곧
   $$
   \kappa = \int_{-1}^{1} \frac{1}{1 + t^2}\,dt = \frac{\pi}{2}
   $$
   이다.
4. (원점을 안쪽에 품는 직사각형) $a < 0 < b$이고 $c < 0 < d$인 실수 $a$, $b$, $c$, $d$로 $R = \{(x, y) : a \le x \le b,\ c \le y \le d\}$라 하면, $\Gamma$, $\hat{\Gamma}$, $\Pi_R$는 $U_0$ 안의 곡선열이고
   $$
   \int_\Gamma F = \int_{\hat{\Gamma}} F = \int_{\Pi_R} F = 2\pi
   $$
   이다.
5. (중심이 아무 점인 원) $p \in \mathbb{R}^2$이고 $r$가 양수라 하자.
   - (i) $r < \lVert p \rVert$이면 $C(p, r) \subseteq U_0$이고 $\int_{c_{p,r}} F = 0$이다.
   - (ii) $\lVert p \rVert < r$이면 중심이 $p$이고 반지름이 $r$인 원은 $U_0$의 부분집합이고 $\int_{c_{p,r}} F = 2\pi$이다. 이때 $0_{\mathbb{R}^2} \in B(p, r)$이다.
   - (iii) $\lVert p \rVert = r$이면 $0_{\mathbb{R}^2}$는 그 원 위에 있고, 따라서 $c_{p,r}$는 $U_0$ 안의 곡선이 아니다.
:::

:::english
Points $(x, y)$ of $\mathbb{R}^2$, vector fields, line integrals $\int_\gamma F$, $\int_\Gamma F$ and the notation $\int_\gamma P\,dx + Q\,dy$ are as in the entry on line integrals of vector fields, and chains of curves and chains "in $S$" are as in the entry on chains of curves. $\mathbb{R}^2$ carries the standard inner product, its norm $\lVert \cdot \rVert$ and the Euclidean metric; $B(p, r)$ and $C(p, r)$ are the open and closed balls. The vortex vector field $F$, its components $P$, $Q$, the punctured plane $U_0$ and the square boundary $\Sigma_a$ are as in the entry on the vortex vector field, and
$$
\kappa = \int_{-1}^{1} \frac{1}{1 + t^2}\,dt
$$
is as in the entry on the vortex vector field and slit planes. Circles, the circle curve $c_{p,r}$ and its extension $\tilde{c}_{p,r}$ are as in the entry on the circle curve. The rectangle $R$ and its two boundary chains $\Gamma$, $\hat{\Gamma}$ are as in the entry on the vortex vector field around rectangles, and the perimeter polygon $\Pi_R$ is as in the entry on rectangular frames.

1. (Circles centered at the origin) For $r > 0$ and real $a < b$, the circle with center $0_{\mathbb{R}^2}$ and radius $r$ is a subset of $U_0$, and for every real $t$
   $$
   \begin{aligned}
   &-r\,P(\tilde{c}_{0,r}(t))\sin t \\
   &\quad + r\,Q(\tilde{c}_{0,r}(t))\cos t = 1.
   \end{aligned}
   $$
   Hence $\int_{\tilde{c}_{0,r}|_{[a, b]}} F = b - a$. In particular $\int_{c_{0,r}} F = 2\pi$ and $\int_{\tilde{c}_{0,r}|_{[0, 4\pi]}} F = 4\pi$.
2. (Square boundary and circle) For real $0 < r < s$, $\Sigma_s$ and $c_{0,r}$ are chains in $U_0$ and
   $$
   \int_{\Sigma_s} F = \int_{c_{0,r}} F = 2\pi.
   $$
   That is, $\int_{\Sigma_s} F = 2\pi$ for every $s > 0$.
3. (The value of $\kappa$) $4\kappa = 2\pi$; that is,
   $$
   \kappa = \int_{-1}^{1} \frac{1}{1 + t^2}\,dt = \frac{\pi}{2}.
   $$
4. (Rectangles containing the origin in their inside) If $a < 0 < b$ and $c < 0 < d$ are real and $R = \{(x, y) : a \le x \le b,\ c \le y \le d\}$, then $\Gamma$, $\hat{\Gamma}$, $\Pi_R$ are chains in $U_0$ and
   $$
   \int_\Gamma F = \int_{\hat{\Gamma}} F = \int_{\Pi_R} F = 2\pi.
   $$
5. (Circles with arbitrary center) Let $p \in \mathbb{R}^2$ and $r > 0$.
   - (i) If $r < \lVert p \rVert$, then $C(p, r) \subseteq U_0$ and $\int_{c_{p,r}} F = 0$.
   - (ii) If $\lVert p \rVert < r$, then the circle with center $p$ and radius $r$ is a subset of $U_0$ and $\int_{c_{p,r}} F = 2\pi$. In this case $0_{\mathbb{R}^2} \in B(p, r)$.
   - (iii) If $\lVert p \rVert = r$, then $0_{\mathbb{R}^2}$ lies on that circle, so $c_{p,r}$ is not a curve in $U_0$.
:::

## 직관

회오리 벡터장 $F(z)$는 원점에서 $z$로 가는 방향을 시계 반대 방향으로 직각만큼 돌린 방향을 가리키고, 그 크기는 $1/\lVert z \rVert$입니다. 원점이 중심이고 반지름이 $r$인 원 곡선은 바로 그 방향으로 속력 $r$로 움직이므로, 두 벡터의 내적은 어디서나 $(1/r) \cdot r = 1$입니다((1)). 그래서 시각 $a$에서 $b$까지 돌면 적분은 걸린 시간 $b - a$이고, 한 바퀴면 $2\pi$, 두 바퀴면 $4\pi$입니다.

회오리 벡터장 항목은 원점 둘레의 정사각형 둘레를 따른 적분이 $4\kappa$라는 것을 사인과 코사인 없이 계산했습니다. 원점 밖에서는 $F$에 회전이 없으므로, 정사각형과 그 안의 작은 원 사이에서 그린 정리를 쓰면 두 적분이 같습니다((2)). 같은 수를 두 길로 계산했으니 $4\kappa = 2\pi$이고, 원주율이 적분 $\int_{-1}^{1} (1 + t^2)^{-1}\,dt$의 두 배라는 등식이 나옵니다((3)). 회오리 벡터장 항목의 어림 $1 \le \kappa \le 2$는 이 등식으로 $2 \le \pi \le 4$가 됩니다.

원의 중심이 원점이 아니어도, 원점이 원판 밖에 있으면 원판 전체에서 회전이 없어 적분은 $0$이고, 원점이 원판 안쪽에 있으면 원을 둘러싼 정사각형 둘레로 옮겨 $2\pi$입니다((5)). 원점이 원 위에 있으면 원 곡선이 $F$가 정의되지 않은 점을 지나므로 적분을 말할 수 없습니다.

## 증명

:::idea
(1)은 피적분함수를 직접 계산합니다. (2)는 [[green-theorem-on-a-disc|원판의 그린 정리]]의 (3)을 중심이 원점인 원과 $U_0$에 쓰고, (3)은 (2)와 회오리 벡터장의 (3)을 맞댑니다. (4)는 직사각형을 도는 회오리 벡터장의 (2)에 (3)을 넣은 것이고, (5)는 원판의 그린 정리의 (2)와 (3)을 중심이 $p$인 원에 씁니다.
:::

:::hint
(1)에서 $\tilde{c}_{0,r}(t) = (r\cos t, r\sin t)$이므로 $x^2 + y^2 = r^2$입니다.
:::

:::hint
(5)의 (ii)에서 원을 둘러싼 정사각형의 반지름을 $s = 2r$로 잡으면, 원점은 그 정사각형의 안쪽에 있고 열린 원판 $B(p, r)$에도 있습니다.
:::

:::proof
증명에서 "원 곡선 (n)"은 [[circle-curve|원 곡선]]의 번호이고, "원판의 그린 정리 (n)"은 [[green-theorem-on-a-disc|원판의 그린 정리]]의 번호이며, "회오리 벡터장 (n)"은 [[vortex-vector-field|회오리 벡터장]]의 번호이다. 회오리 벡터장 (1)에 의해 $U_0$은 열린집합이고 $P$, $Q$는 $U_0$에서 연속미분가능하며 $F$는 $U_0$ 위의 벡터장이다. 회오리 벡터장 (2)에 의해 $U_0$의 모든 점에서 $\partial_1 Q - \partial_2 P = 0$이다.

**1의 증명.** 원 위의 점 $z$는 $\lVert z \rVert = \lVert z - 0_{\mathbb{R}^2} \rVert = r > 0$이므로 $z \ne 0_{\mathbb{R}^2}$이고, 원은 $U_0$의 부분집합이다. $t$가 실수이면 $\tilde{c}_{0,r}(t) = (r\cos t, r\sin t)$이고, [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $x^2 + y^2 = r^2((\cos t)^2 + (\sin t)^2) = r^2$이다. 따라서 $P(\tilde{c}_{0,r}(t)) = -r\sin t\,(r^2)^{-1}$, $Q(\tilde{c}_{0,r}(t)) = r\cos t\,(r^2)^{-1}$이고
$$
\begin{aligned}
&-r\,P(\tilde{c}_{0,r}(t))\sin t \\
&\quad + r\,Q(\tilde{c}_{0,r}(t))\cos t \\
&= r^2 (\sin t)^2 (r^2)^{-1} + r^2 (\cos t)^2 (r^2)^{-1} \\
&= (\sin t)^2 + (\cos t)^2 = 1
\end{aligned}
$$
이다. 원 곡선 (2)의 (iii)을 $U = U_0$에 쓰면 $\tilde{c}_{0,r}|_{[a, b]}$는 $U_0$ 안의 곡선이고 $\int_{\tilde{c}_{0,r}|_{[a, b]}} F$는 값이 $1$인 상수함수의 $a$에서 $b$까지의 적분이므로, [[riemann-integral|리만 적분]]의 (5)에 의해 $b - a$이다. $c_{0,r} = \tilde{c}_{0,r}|_{[0, 2\pi]}$이므로 $\int_{c_{0,r}} F = 2\pi - 0 = 2\pi$이고, $[0, 4\pi]$에서는 $4\pi - 0 = 4\pi$이다.

**2의 증명.** 원판의 그린 정리 (3)을 $p = 0_{\mathbb{R}^2}$, 반지름 $r$, $s$에 쓰고 그 $E$, $\Pi$, $A$를 쓴다. $A = E - B(0_{\mathbb{R}^2}, r)$이고 $\lVert 0_{\mathbb{R}^2} - 0_{\mathbb{R}^2} \rVert = 0 < r$이므로 $0_{\mathbb{R}^2} \in B(0_{\mathbb{R}^2}, r)$이고 $0_{\mathbb{R}^2} \notin A$이다. 곧 $A \subseteq U_0$이다. 원판의 그린 정리 (3)의 (ii)를 $U = U_0$와 연속미분가능한 $P$, $Q$에 쓰면
$$
\begin{aligned}
&\int_\Pi P\,dx + Q\,dy - \int_{c_{0,r}} P\,dx + Q\,dy \\
&= \int_A (\partial_1 Q - \partial_2 P)
\end{aligned}
$$
이다. $\partial_1 Q - \partial_2 P$를 $A$로 제한한 함수는 값이 $0$인 상수함수이고, 원판의 그린 정리 (3)의 (i)에 의해 $A$는 조르당 가측이므로 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 오른쪽은 $0 \cdot \operatorname{vol}(A) = 0$이다. 원판의 그린 정리 (3)의 (i)에 의해 $\Pi$는 $A$ 안의, 따라서 $U_0$ 안의 닫힌 곡선열이고, (3)의 (iii)에 의해 $\Pi = \Sigma_s$이다. 원은 $A$의 부분집합이므로 원 곡선 (1)의 (iii)에 의해 $c_{0,r}$도 $U_0$ 안의 곡선이다. 표기 $\int P\,dx + Q\,dy$는 $\int F$와 같으므로 (1)과 함께 $\int_{\Sigma_s} F = \int_{c_{0,r}} F = 2\pi$이다. 양수 $s$가 주어지면 $r = s/2$가 $0 < r < s$를 만족하므로 모든 양수 $s$에서 $\int_{\Sigma_s} F = 2\pi$이다.

**3의 증명.** 회오리 벡터장 (3)을 $a = 1$에 쓰면 $\int_{\Sigma_1} F = 4\int_{-1}^{1} (1 + t^2)^{-1}\,dt = 4\kappa$이다. (2)에 의해 $\int_{\Sigma_1} F = 2\pi$이므로 $4\kappa = 2\pi$이고, 양변에 $4^{-1}$을 곱하면 $\kappa = \pi/2$이다.

**4의 증명.** [[vortex-field-around-rectangles|직사각형을 도는 회오리 벡터장]]의 (2)에 의해 $\Gamma$, $\hat{\Gamma}$, $\Pi_R$는 $U_0$ 안의 곡선열이고 세 적분은 모두 $4\kappa$이다. (3)에 의해 $4\kappa = 2\pi$이다.

**5의 증명.** (i) $z \in C(p, r)$이면 $\lVert z - p \rVert \le r < \lVert p \rVert$이다. $z = 0_{\mathbb{R}^2}$이면 $\lVert z - p \rVert = \lVert p \rVert$가 되어 어긋나므로 $z \ne 0_{\mathbb{R}^2}$이다. 곧 $C(p, r) \subseteq U_0$이다. 원판의 그린 정리 (2)를 $U = U_0$와 $P$, $Q$에 쓰면 $\int_{c_{p,r}} F = \int_{C(p, r)} (\partial_1 Q - \partial_2 P)$이고, 피적분함수를 $C(p, r)$로 제한한 것은 값이 $0$인 상수함수이다. 원판의 그린 정리 (1)의 (iii)에 의해 $C(p, r)$는 조르당 가측이므로 조르당 가측 집합 위의 적분의 (4)에 의해 이 적분은 $0$이다.

(ii) 원 위의 점 $z$는 $\lVert z - p \rVert = r$이다. $z = 0_{\mathbb{R}^2}$이면 $\lVert p \rVert = r$이 되어 어긋나므로 원은 $U_0$의 부분집합이다. $\lVert 0_{\mathbb{R}^2} - p \rVert = \lVert p \rVert < r$이므로 $0_{\mathbb{R}^2} \in B(p, r)$이다.

$s = 2r$로 두고 원판의 그린 정리 (3)을 중심 $p = (p_1, p_2)$, 반지름 $r$, $s$에 쓴다. 그 $A = E - B(p, r)$는 $0_{\mathbb{R}^2}$를 원소로 갖지 않으므로 $A \subseteq U_0$이다. 원판의 그린 정리 (3)의 (i)에 의해 $\Pi$는 $A$ 안의, 따라서 $U_0$ 안의 닫힌 곡선열이고, (2)의 증명과 같은 까닭으로
$$
\int_\Pi F - \int_{c_{p,r}} F = \int_A 0 = 0
$$
이다. 원판의 그린 정리 (3)에 의해 $\Pi$는 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (8)의 꺾은선에서 $a = p_1 - s$, $b = p_1 + s$, $c = p_2 - s$, $d = p_2 + s$로 둔 것이고, [[rectangular-frame|직사각형 틀]]에 의해 이것은 $R = \{(x, y) : p_1 - s \le x \le p_1 + s,\ p_2 - s \le y \le p_2 + s\}$의 둘레 꺾은선 $\Pi_R$이다.

원점이 $R$의 안쪽에 있음을 본다. $\lVert p \rVert^2 = p_1^2 + p_2^2 \ge p_1^2 = |p_1|\,|p_1|$이므로([[absolute-value|절댓값]], [[order-properties-of-reals|실수의 순서]]) [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $|p_1| \le \lVert p \rVert$이고, 같은 까닭으로 $|p_2| \le \lVert p \rVert$이다. 따라서 $|p_1| \le \lVert p \rVert < r < 2r = s$이므로 $p_1 - s < 0 < p_1 + s$이고, 같은 까닭으로 $p_2 - s < 0 < p_2 + s$이다. (4)에 의해 $\int_{\Pi_R} F = 2\pi$이고, 따라서 $\int_{c_{p,r}} F = \int_\Pi F = 2\pi$이다.

(iii) $\lVert 0_{\mathbb{R}^2} - p \rVert = \lVert p \rVert = r$이므로 $0_{\mathbb{R}^2}$는 그 원 위에 있다. 원 곡선 (1)의 (iii)에 의해 $c_{p,r}$의 상은 그 원이므로 $0_{\mathbb{R}^2}$를 원소로 갖고, $U_0$의 부분집합이 아니다.
:::

## 예시와 반례

:::example[같은 원을 두 바퀴]
$\tilde{c}_{0,1}|_{[0, 4\pi]}$는 [[circle-curve|원 곡선]]의 (1)의 (ii)에 의해 상이 단위원의 부분집합이고, 그 상은 $c_{0,1}$의 상, 곧 단위원 전체를 품습니다($[0, 2\pi] \subseteq [0, 4\pi]$). 그래서 두 곡선의 상은 단위원으로 같습니다. 그런데 (1)에 의해 $\int_{c_{0,1}} F = 2\pi$이고 $\int_{\tilde{c}_{0,1}|_{[0, 4\pi]}} F = 4\pi$입니다. 같은 집합을 지나도 몇 바퀴 도는지에 따라 선적분이 달라집니다.
:::

:::example[중심이 (1, 0) 인 세 원]
$p = (1, 0)$이면 $\lVert p \rVert = 1$입니다. 반지름이 $2$이면 $\lVert p \rVert < 2$이므로 (5)의 (ii)에 의해 $\int_{c_{p,2}} F = 2\pi$입니다. 반지름이 $1/2$이면 $1/2 < \lVert p \rVert$이므로 (5)의 (i)에 의해 $\int_{c_{p,1/2}} F = 0$입니다. 반지름이 $1$이면 $\tilde{c}_{p,1}(\pi) = (1 + \cos\pi, \sin\pi) = (0, 0)$이어서 원 곡선이 원점을 지나고, (5)의 (iii)대로 $F$를 따른 선적분은 정해지지 않습니다. 여기서 $\cos\pi = -1$, $\sin\pi = 0$은 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)입니다.
:::

## 확인 질문

:::check[R = {(x, y) : −3 ≤ x ≤ 1, −1 ≤ y ≤ 5} 의 둘레 꺾은선 Π_R 를 따른 F 의 적분은?]
$-3 < 0 < 1$이고 $-1 < 0 < 5$이므로 (4)에 의해 $\int_{\Pi_R} F = 2\pi$입니다. 원점이 가운데에 있지 않아도 값은 같습니다.
:::

:::check[회오리 벡터장 항목의 어림 1 ≤ κ ≤ 2 와 (3)을 합치면 π 에 대해 무엇을 알 수 있는가?]
(3)에 의해 $\kappa = \pi/2$이므로 $1 \le \pi/2 \le 2$, 곧 $2 \le \pi \le 4$입니다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)의 $3 < \pi < 16/5$보다 거친 어림이지만, 정사각형 둘레의 적분만으로 얻은 것입니다.
:::
