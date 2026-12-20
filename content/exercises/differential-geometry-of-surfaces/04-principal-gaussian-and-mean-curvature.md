---
written_by: Claude
status: reviewed
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Exercises 2.2 의 4, p.53; 8(a), p.54"
    note: "문제 'II 가 0 이 되는 방향의 집합'은 출처 Exercises 2.2 의 4(주곡률과 점근 방향)와 8(a)(점근 방향)와 같은 대상, 곧 II(V, V) = 0 인 방향을 다룬다. 이 문제는 K < 0 이면 그런 방향이 서로 다른 두 직선이고 K > 0 이면 없다는 것을 성분의 완전제곱으로 보인다."
  - ref: shifrin-differential-geometry
    loc: "3.1 Holonomy and the Gauss-Bonnet Theorem, Exercises 3.1 의 8, p.90"
    note: "문제 '가우스 사상의 넓이'는 출처 Exercises 3.1 의 8(회전 포물면의 전곡률을 구하고 (e)에서 가우스 사상의 상과 비교하라)과 같은 발상(∫|K| dA 를 가우스 사상의 넓이로 읽는다)을 다른 회전면 (1 + t², t) 에서 한다."
added: 2026-12-20
---

:::exercise[사상 (p₁, p₁p₂, p₂²) 의 가우스 곡률과 평균 곡률]
1단원 연습문제의 곡면 $\mathbf{y} : U_0 \to \mathbb{R}^3$, $\mathbf{y}(p) = (p_1, p_1p_2, p_2^2)$를 생각하고 $w(p) = \sqrt{p_1^2 + 4p_2^2 + 4p_2^4}$로 쓴다.

1. 다음 등식을 보여라.
   $$
   \begin{aligned}
   K_{\mathbf{y}}(p) &= \frac{-4p_2^2}{w(p)^4}, \\
   H_{\mathbf{y}}(p) &= \frac{p_1(1 + 3p_2^2)}{w(p)^3}
   \end{aligned}
   $$
2. $p = (1, 1)$에서 두 주곡률을 구하라.
3. $\mathbf{y}$에 배꼽점이 없음을 보여라.
:::

:::solution
**1.** 3단원 연습문제의 문제 '사상 (p₁, p₁p₂, p₂²) 의 모양 연산자의 행렬'의 1에서 $L = 0$, $M = -2p_2/w$, $N = 2p_1/w$이고, 2단원 연습문제의 같은 곡면의 계산에서 $E = 1 + p_2^2$, $F = p_1p_2$, $G = p_1^2 + 4p_2^2$, $EG - F^2 = w^2$이다. [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (2)에 의해
$$
K_{\mathbf{y}} = \frac{0 \cdot N - 4p_2^2/w^2}{w^2} = \frac{-4p_2^2}{w^4}
$$
이고
$$
\begin{aligned}
H_{\mathbf{y}} &= \frac{(1 + p_2^2)\frac{2p_1}{w} - 2p_1p_2\bigl(-\frac{2p_2}{w}\bigr) + 0}{2w^2} \\
&= \frac{2p_1 + 2p_1p_2^2 + 4p_1p_2^2}{2w^3} \\
&= \frac{p_1(1 + 3p_2^2)}{w^3}
\end{aligned}
$$
이다.

**2.** $p = (1, 1)$이면 $w = 3$이므로 $K = -4/81$, $H = 4 \cdot 1/27 = 4/27$이다. 가우스 곡률과 평균 곡률의 (3)에 의해 $k_{\mathbf{y},1}, k_{\mathbf{y},2} = H \mp \sqrt{H^2 - K}$이고
$$
H^2 - K = \frac{16}{729} + \frac{36}{729} = \frac{52}{729}
$$
이므로 $\sqrt{H^2 - K} = 2\sqrt{13}/27$이다. 따라서
$$
\begin{aligned}
k_{\mathbf{y},1}(p) &= \frac{4 - 2\sqrt{13}}{27}, \\
k_{\mathbf{y},2}(p) &= \frac{4 + 2\sqrt{13}}{27}
\end{aligned}
$$
이다. 이것은 3단원 연습문제의 그 문제의 2의 행렬의 대각합 $8/27$과 행렬식 $-4/81$로 [[principal-curvatures|주곡률과 주방향]]의 (2)의 근의 공식을 써도 같다.

**3.** 가우스 곡률과 평균 곡률의 (3)에 의해 $p$가 배꼽점인 것은 정확히 $H^2 = K$일 때이다. 1에 의해 $K \le 0$이므로 $H^2 = K$이면 $K = 0$이고 $H = 0$이다. $K = 0$이면 $p_2 = 0$이고, 이때 $p \in U_0$이므로 $p_1 \ne 0$이며 $H = p_1/|p_1|^3 \ne 0$이다. 곧 $H^2 = K$인 점은 없다.
:::

:::exercise[생성 곡선 (1 + t², t) 의 회전면의 곡률]
1단원 연습문제의 회전면 $\mathbf{x} = \mathbf{x}_\alpha$, $\alpha(t) = (1 + t^2, t)$를 생각한다.

1. 아래 등식을 보이고, 모든 $p$에서 $k_{\mathbf{x},1}(p) = k_\alpha(p_1)$, $k_{\mathbf{x},2}(p) = \lambda_\alpha(p_1)$이며 $K_{\mathbf{x}}(p) < 0$임을 보여라.
   $$
   \begin{aligned}
   k_\alpha(t) &= \frac{-2}{(1 + 4t^2)^{3/2}}, \\
   \lambda_\alpha(t) &= \frac{1}{(1 + t^2)\sqrt{1 + 4t^2}}
   \end{aligned}
   $$
2. $\mathbf{x}$에 배꼽점이 없음을 보여라.
3. $H_{\mathbf{x}}(p) = 0$인 것은 정확히 $p_1^2 = 1/2$일 때임을 보이고, $\mathbf{x}$가 극소 매개 곡면이 아님을 보여라.
4. 모든 $p$와 모든 양수 $\delta$에서, $\lVert q - p \rVert < \delta$인 $q$ 가운데 $\mathbf{x}(q)$가 $p$에서의 아핀 접평면의 한쪽에 있는 것과 반대쪽에 있는 것이 모두 있음을 보여라.
:::

:::solution
**1.** 3단원 연습문제의 문제 '생성 곡선 (1 + t², t) 의 회전면의 제2 기본 형식'의 1에서 $L = -2/\sqrt{1 + 4p_1^2}$, $N = (1 + p_1^2)/\sqrt{1 + 4p_1^2}$이고, $\lVert \alpha'(p_1) \rVert^2 = 1 + 4p_1^2$, $\alpha_1(p_1)^2 = (1 + p_1^2)^2$이다. [[curvatures-of-surface-of-revolution|회전면의 곡률]]의 (1)의 $L = \lVert \alpha' \rVert^2 k_\alpha$, $N = \alpha_1^2\lambda_\alpha$에서 나누면 보이려는 식이다. 두 값의 분모가 양수이므로 $k_\alpha < 0 < \lambda_\alpha$이다. 그 항목의 (2)의 (i)에 의해 $k_{\mathbf{x},1}(p) = k_\alpha(p_1)$, $k_{\mathbf{x},2}(p) = \lambda_\alpha(p_1)$이고, (3)에 의해 $K_{\mathbf{x}}(p) = k_\alpha\lambda_\alpha < 0$이다.

**2.** 1에서 $k_\alpha < \lambda_\alpha$이므로 회전면의 곡률의 (2)의 (ii)에 의해 어느 점도 배꼽점이 아니다.

**3.** 회전면의 곡률의 (3)에 의해 $H_{\mathbf{x}}(p) = \tfrac{1}{2}(k_\alpha + \lambda_\alpha)$이다. $t = p_1$로 쓰고 양수 $(1 + t^2)(1 + 4t^2)^{3/2}$을 곱하면 $H = 0$은
$$
-2(1 + t^2) + (1 + 4t^2) = 0,
$$
곧 $2t^2 = 1$과 같다. $p = (0, 0)$에서는 $H_{\mathbf{x}}(p) = \tfrac{1}{2}(-2 + 1) = -\tfrac{1}{2} \ne 0$이므로 $H_{\mathbf{x}}$는 영함수가 아니고, [[minimal-parametrized-surface|극소 매개 곡면]]의 정의를 만족하지 않는다.

**4.** 1에서 $K_{\mathbf{x}}(p) < 0$이고 $\mathbf{x}$는 $2$번 연속미분가능하므로 [[gauss-curvature-and-local-shape|가우스 곡률과 곡면의 국소적 모양]]의 (3)에 의해, 모든 양수 $\delta$에 대하여 $\lVert q - p \rVert < \delta$, $\lVert q' - p \rVert < \delta$이고 $g(q') < 0 < g(q)$인 $q$, $q'$이 있다. 여기서 $g$는 높이 함수 $g(q) = \langle \mathbf{x}(q) - \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle$이고, 그 부호가 아핀 접평면의 어느 쪽인지를 가른다. 이것은 $p_1^2 = 1/2$인 점, 곧 평균 곡률이 $0$인 점에서도 그렇다.
:::

:::exercise[II 가 0 이 되는 방향의 집합]
$U$가 $\mathbb{R}^2$의 열린집합이고 $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이며 $p \in U$라 하자. $Z = \{h \in \mathbb{R}^2 : \langle \mathbf{II}_{\mathbf{x}}(p)h, h \rangle = 0\}$으로 둔다.

1. $K_{\mathbf{x}}(p) > 0$이면 $Z = \{0_{\mathbb{R}^2}\}$임을 보여라.
2. $K_{\mathbf{x}}(p) < 0$이면 $Z$가 원점을 지나는 서로 다른 두 직선의 합집합임을 보여라.
3. 1단원 연습문제의 곡면 $\mathbf{y}(p) = (p_1, p_1p_2, p_2^2)$의 $p = (1, 1)$에서 $Z$를 구하라.
:::

:::solution
$L$, $M$, $N$을 $p$에서의 값으로 쓰면 [[second-fundamental-form|제2 기본 형식]]의 (5)에 의해 $Q(h) = \langle \mathbf{II}_{\mathbf{x}}(p)h, h \rangle = Lh_1^2 + 2Mh_1h_2 + Nh_2^2$이다. [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (2)에 의해 $K_{\mathbf{x}}(p)$의 부호는 $LN - M^2$의 부호와 같다. $L \ne 0$이면 전개해서
$$
\begin{aligned}
LQ(h) &= (Lh_1 + Mh_2)^2 \\
&\quad + (LN - M^2)h_2^2 \qquad (\ast)
\end{aligned}
$$
이다.

**1.** $LN - M^2 > 0$이면 $LN > M^2 \ge 0$이므로 $L \ne 0$이다. $Q(h) = 0$이면 $(\ast)$의 오른쪽의 두 항이 모두 $0$ 이상이므로 둘 다 $0$이고, $h_2 = 0$, 그다음 $Lh_1 = 0$에서 $h_1 = 0$이다. 거꾸로 $Q(0) = 0$이다.

**2.** $d = \sqrt{M^2 - LN}$으로 두면 $d > 0$이다.

$L \ne 0$이면 $(\ast)$에 의해
$$
\begin{aligned}
LQ(h) &= \bigl(Lh_1 + (M - d)h_2\bigr) \\
&\quad \cdot \bigl(Lh_1 + (M + d)h_2\bigr)
\end{aligned}
$$
이므로, $Z$는 두 직선 $\ell_\pm = \{h : Lh_1 + (M \pm d)h_2 = 0\}$의 합집합이다. 두 일차식은 $h_1$의 계수가 $L \ne 0$으로 같고 $h_2$의 계수가 $2d \ne 0$만큼 다르므로, 한 일차식이 다른 것의 상수배가 아니다. 따라서 두 직선은 다르다. 예컨대 $(-(M + d), L) \in \ell_+$인데, 이것을 $\ell_-$의 식에 넣으면 $-L(M + d) + (M - d)L = -2dL \ne 0$이다.

$L = 0$이면 $LN - M^2 = -M^2 < 0$이므로 $M \ne 0$이고 $Q(h) = h_2(2Mh_1 + Nh_2)$이다. $Z$는 직선 $\{h_2 = 0\}$과 $\{2Mh_1 + Nh_2 = 0\}$의 합집합이고, $e_1$은 앞의 것에 들지만 뒤의 것에는 들지 않으므로($2M \ne 0$) 두 직선은 다르다.

**3.** 3단원 연습문제의 문제 '사상 (p₁, p₁p₂, p₂²) 의 모양 연산자의 행렬'의 2에서 $L = 0$, $M = -2/3$, $N = 2/3$이므로
$$
\begin{aligned}
Q(h) &= -\tfrac{4}{3}h_1h_2 + \tfrac{2}{3}h_2^2 \\
&= \tfrac{2}{3}h_2(h_2 - 2h_1)
\end{aligned}
$$
이다. 문제 '사상 (p₁, p₁p₂, p₂²) 의 가우스 곡률과 평균 곡률'의 1에서 $K = -4/81 < 0$이고, $Z$는 두 직선 $h_2 = 0$과 $h_2 = 2h_1$의 합집합이다.
:::

:::exercise[가우스 사상의 넓이]
1단원 연습문제의 회전면 $\mathbf{x} = \mathbf{x}_\alpha$, $\alpha(t) = (1 + t^2, t)$와 그 단위 법벡터 $\nu = \nu_{\mathbf{x}}$를 생각한다. $a > 0$, $c$가 실수이고 $T = \{p \in \mathbb{R}^2 : 0 \le p_1 \le a,\ c \le p_2 \le c + 2\pi\}$라 하자.

1. [[gauss-map-and-integral-of-curvature|가우스 사상과 곡률의 적분]]의 (2)의 $U_0$이 $\mathbb{R}^2$ 전체이고, $\nu$가 정칙 매개 곡면임을 보여라.
2. 다음 등식을 보여라.
   $$
   \operatorname{Area}(\nu; T) = \frac{4\pi a}{\sqrt{1 + 4a^2}}
   $$
3. 모든 $a > 0$에서 2의 값이 $2\pi$보다 작음을 보여라.
:::

:::solution
**1.** 앞 문제 '생성 곡선 (1 + t², t) 의 회전면의 곡률'의 1에서 모든 $p$에서 $K_{\mathbf{x}}(p) < 0$이므로 $U_0 = \{p : K_{\mathbf{x}}(p) \ne 0\} = \mathbb{R}^2$이고, 가우스 사상과 곡률의 적분의 (2)에 의해 $\nu = \nu|_{U_0}$은 정칙 매개 곡면이다.

**2.** $K = k_\alpha\lambda_\alpha$이므로 그 문제의 1에서
$$
\begin{gathered}
|K_{\mathbf{x}}(p)| = \frac{2}{(1 + t^2)(1 + 4t^2)^2} \quad \\
(t = p_1)
\end{gathered}
$$
이다. [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (5)의 (i)에서 $\sqrt{EG - F^2} = \sqrt{1 + 4t^2}\,(1 + t^2)$이므로 가우스 사상과 곡률의 적분의 (1)에 의해
$$
\lVert \partial_1 \nu(p) \times \partial_2 \nu(p) \rVert = \frac{2}{(1 + 4t^2)^{3/2}}
$$
이다. [[first-fundamental-form|제1 기본 형식]]의 (3)에 의해 이것은 $\nu$의 $\sqrt{E_\nu G_\nu - F_\nu^2}$이다. $T$는 $\nu$의 좌표 직사각형이므로 [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (5)에 의해
$$
\begin{aligned}
&\operatorname{Area}(\nu; T) \\
&\quad = \int_0^a \Bigl(\int_c^{c + 2\pi} \frac{2}{(1 + 4s^2)^{3/2}}\,dt\Bigr)\,ds \\
&\quad = 2\pi\int_0^a \frac{2}{(1 + 4s^2)^{3/2}}\,ds
\end{aligned}
$$
이다. $u(s) = 2s(1 + 4s^2)^{-1/2}$로 두면 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (3)과 (6)에 의해
$$
\begin{aligned}
u'(s) &= 2(1 + 4s^2)^{-1/2} \\
&\quad - 2s \cdot \tfrac{1}{2}(1 + 4s^2)^{-3/2} \cdot 8s \\
&= \frac{2(1 + 4s^2) - 8s^2}{(1 + 4s^2)^{3/2}} \\
&= \frac{2}{(1 + 4s^2)^{3/2}}
\end{aligned}
$$
이다. [[fundamental-theorem-of-calculus-first-form|미적분학의 기본정리 (첫째 꼴)]]의 (2)에 의해 적분은 $u(a) - u(0) = 2a/\sqrt{1 + 4a^2}$이고, $2\pi$를 곱하면 보이려는 식이다. 가우스 사상과 곡률의 적분의 (3)으로 말하면 이 값은 $\int_T |K|\sqrt{EG - F^2}$이다.

**3.** $4\pi a/\sqrt{1 + 4a^2} < 2\pi$는 양변이 양수이므로 $2a < \sqrt{1 + 4a^2}$과 같고, [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $4a^2 < 1 + 4a^2$과 같다. 이것은 참이다.
:::

:::exercise[가우스 곡률이 0 이지만 평면점이 아닌 점에서의 가우스 사상]
1단원 연습문제의 곡면 $\mathbf{y} : U_0 \to \mathbb{R}^3$, $\mathbf{y}(p) = (p_1, p_1p_2, p_2^2)$와 $\nu = \nu_{\mathbf{y}}$를 생각한다.

1. $p_1 \ne 0$이면 $\nu((p_1, 0)) = (0, 0, p_1/|p_1|)$이고 $\partial_1 \nu((p_1, 0)) = 0_{\mathbb{R}^3}$임을 보여라.
2. $p_2 = 0$인 점 $p \in U_0$에서 $\nu$를 열린집합으로 제한해도, $p$를 품는 열린집합 위의 정칙 매개 곡면이 되지 않음을 보여라.
3. 그런 점이 평면점이 아님을 보여라.
:::

:::solution
**1.** 1단원 연습문제의 그 문제에서 외적은 $n(p) = (2p_2^2, -2p_2, p_1)$이고, 3단원 연습문제의 문제 '사상 (p₁, p₁p₂, p₂²) 의 모양 연산자의 행렬'의 3에서
$$
\partial_1 \nu(p) = \frac{(0, 0, 1)}{w(p)} - \frac{p_1}{w(p)^3}\,n(p)
$$
이다($w = \lVert n \rVert$). $p = (p_1, 0)$이면 $n(p) = (0, 0, p_1)$, $w(p) = \sqrt{p_1^2} = |p_1|$이므로 $\nu(p) = (0, 0, p_1/|p_1|)$이고
$$
\partial_1 \nu(p) = \Bigl(0,\ 0,\ \frac{1}{|p_1|} - \frac{p_1^2}{|p_1|^3}\Bigr) = 0_{\mathbb{R}^3}
$$
이다. 여기서 $p_1^2 = |p_1|^2$이다.

**2.** $V$가 $p$를 품는 열린집합이고 $V \subseteq U_0$이라 하자. [[regular-parametrized-surface|정칙 매개 곡면]]의 (3)의 (i)에서처럼 제한의 편도함수는 원래의 것과 같으므로 $\partial_1(\nu|_V)(p) = 0_{\mathbb{R}^3}$이고, $\partial_1(\nu|_V)(p) \times \partial_2(\nu|_V)(p) = 0_{\mathbb{R}^3}$이다. 따라서 $\nu|_V$는 정칙 매개 곡면의 정의를 만족하지 않는다. 이것은 [[gauss-map-and-integral-of-curvature|가우스 사상과 곡률의 적분]]의 (2)의 마지막 문장, 곧 $K(p) = 0$이면 $\partial_1 \nu(p)$, $\partial_2 \nu(p)$가 일차독립이 아니라는 것과 맞는다. 문제 '사상 (p₁, p₁p₂, p₂²) 의 가우스 곡률과 평균 곡률'의 1에서 $K_{\mathbf{y}}(p) = -4 \cdot 0/w^4 = 0$이다.

**3.** 같은 문제의 1에서 $H_{\mathbf{y}}(p) = p_1/|p_1|^3 \ne 0$이다. [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (4)의 (iv)에 의해 평면점인 것은 정확히 $K = H = 0$일 때이므로 $p$는 평면점이 아니다. 같은 항목의 (4)의 (iii)에 의해 두 주곡률 가운데 하나만 $0$이다. 실제로 $H \ne 0$이고 $K = 0$이므로 (3)의 $k = H \mp \sqrt{H^2}$는 $0$과 $2H$이다.
:::
