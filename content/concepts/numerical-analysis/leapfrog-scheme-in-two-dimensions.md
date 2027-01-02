---
title: 2차원과 3차원의 도약법
title_en: The Leapfrog Scheme in Two and Three Dimensions
aliases: [2차원 도약법, 3차원 도약법, 여러 차원의 도약법, 격자의 비등방성, 2차원 파동방정식의 도약법, leapfrog scheme in two dimensions, leapfrog scheme in three dimensions, grid anisotropy]
kind: theorem
field: numerical-analysis
msc: ["65M06", "65M12"]
level: grad
summary: "직사각형과 직육면체에서 도약법을 쓰면 안정성의 조건이 방향마다의 쿠란트 수의 제곱의 합이 1 이하라는 것이 된다. 이 조건에서 오차를 어림하고, 조건이 깨지면 작은 처음 값에서도 수치해가 커진다는 것을 보인다. 두 방향의 간격이 같은 2차원 격자에서 파동의 속력이 방향에 따라 다르다는 것도 보인다."
requires: [wave-equation-in-several-dimensions, leapfrog-scheme, convergence-of-the-leapfrog-scheme, leapfrog-instability, numerical-dispersion, absolute-value, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates, inverse-cosine, hyperbolic-cosine-and-sine, exponential-function, natural-logarithm, limits-of-exponential-logarithm-and-powers, inner-product-space, norm-in-inner-product-space, triangle-inequality-for-norm, orthonormal-list, orthonormal-basis, dimension, cauchy-schwarz-inequality, convex-function, convexity-by-derivatives, taylor-theorem, explicit-scheme-for-the-heat-equation, partial-derivative, finite-sum-of-reals, euclidean-metric-on-rn]
proof: full
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.10.5절, 식 (2.93)–(2.103), p.194–198"
    checked: original
    note: "2차원의 조건 (2.97)과 3차원의 조건 (2.99)를 사인파를 넣어 얻고, 두 간격이 같을 때 방향에 따른 속력의 오차를 그림으로 보이며 45도 방향이 가장 정확하다고 적는다. 이 항목의 안정성 조건과 (4)가 이것에 해당한다. 오차의 어림 (1), 커지는 처음 값 (2), 공이 드는 조건 (3), 방향에 따른 부등식 (4)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 $2$ 또는 $3$이고 $c, \ell_1, \dots, \ell_n, k$는 양의 실수, $N_1, \dots, N_n \ge 2$는 정수이다. $1 \le a \le n$에서
$$
\begin{aligned}
h_a &= \frac{\ell_a}{N_a}, \qquad r_a = \frac{ck}{h_a}, \\
R &= r_1^2 + \dots + r_n^2
\end{aligned}
$$
로 둔다. $Q = [0, \ell_1] \times \dots \times [0, \ell_n]$이고, 정수의 열 $\nu = (\nu_1, \dots, \nu_n)$($0 \le \nu_a \le N_a$)마다 격자점 $x_\nu = (\nu_1h_1, \dots, \nu_nh_n)$을 둔다. $0 < \nu_a < N_a$가 모든 $a$에서 성립하면 $\nu$를 안쪽 번호라 한다.

안쪽 번호가 아닌 $\nu$에서 $V_\nu = 0$인 실수의 모임 $V = (V_\nu)$ 전체를 $\mathcal{W}$라 하고, 안쪽 번호에 걸친 합으로
$$
\begin{aligned}
\langle V, W \rangle &= h_1 \cdots h_n\sum_\nu V_\nu W_\nu, \\
\lVert V \rVert &= \sqrt{\langle V, V \rangle}
\end{aligned}
$$
로 둔다. $|V|_\infty$는 $|V_\nu|$의 최댓값이다. $\delta_a^2V \in \mathcal{W}$는 안쪽 번호 $\nu$에서의 값이 $V_{\nu + e_a} - 2V_\nu + V_{\nu - e_a}$인 것이다. $\nu \pm e_a$는 $\nu_a$만 $\pm 1$ 바꾼 번호이다.

**도약법.** $F, G \in \mathcal{W}$에서 시작하여 $U^j \in \mathcal{W}$를
$$
\begin{aligned}
\mathcal{L}V &= \sum_{a=1}^{n}r_a^2\,\delta_a^2V, \\
U^0 &= F, \\
U^1 &= F + kG + \tfrac{1}{2}\mathcal{L}F, \\
U^{j+1} &= 2U^j - U^{j-1} + \mathcal{L}U^j \\
&\qquad (j \ge 1)
\end{aligned}
$$
로 정한다. $t_j = jk$이다. [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 해 가운데 $Q$의 가장자리에서 $0$인 것의 값을 구하려는 것이다. $n = 1$이면 [[leapfrog-scheme|파동방정식의 도약법]]에서 외력이 $0$인 것이다.

1. (**안정성과 오차**) $R \le 1$이라 하자.
   - (i) 모든 $J \ge 0$에서 $\lVert U^J \rVert \le \lVert F \rVert + t_J\lVert G \rVert$이다.
   - (ii) $T > 0$이고 $u : Q \times [0, T] \to \mathbb{R}$가 다음을 만족한다고 하자. 자리의 변수 하나나 시각만을 변수로 보고 나머지를 고정한 함수는 모두 $4$번 미분가능하고(시각을 변수로 볼 때 자리는 $Q$의 안쪽 점), $|\partial_a^4u| \le M_a$, $|\partial_t^3u| \le M_3$, $|\partial_t^4u| \le M_t$이며, $Q$의 안쪽에서 $\partial_t^2u = c^2(\partial_1^2u + \dots + \partial_n^2u)$이고 $Q$의 가장자리에서 $u = 0$이다. 안쪽 번호에서 $F_\nu = u(x_\nu, 0)$, $G_\nu = \partial_tu(x_\nu, 0)$이면, $J \ge 1$, $t_J \le T$일 때 $e_\nu = U^J_\nu - u(x_\nu, t_J)$는
     $$
     \begin{aligned}
     &\lVert e \rVert \le \sqrt{\ell_1 \cdots \ell_n} \\
     &\ \cdot \Bigl[ T\Bigl( \frac{k^2M_3}{6} \\
     &\quad + \frac{c^2k}{24}\sum_{a=1}^{n}h_a^2M_a \Bigr) \\
     &\quad + \frac{T^2}{24}\Bigl( k^2M_t \\
     &\qquad + c^2\sum_{a=1}^{n}h_a^2M_a \Bigr) \Bigr]
     \end{aligned}
     $$
     을 만족한다.
2. (**조건이 깨지면**) $R > 1$인 $r_1, \dots, r_n$을 고정하고 $T > 0$이라 하자. 처음 모양이
   $$
   f(x) = k^3\prod_{a=1}^{n}\sin\frac{(N_a - 1)\pi x_a}{\ell_a}
   $$
   이고 처음 속도가 $0$일 때, $f$의 값과 이계 편도함수의 절댓값은 각각 $k^3$과 $\tfrac{k\pi^2}{c^2}\max_a r_a^2$ 이하이다. 모든 실수 $M$에 대하여 $k_0 > 0$이 있어, 이 $r_a$를 갖고 $k \le k_0$인 모든 격자에서 $t_J \le T$인 가장 큰 $J$가 $|U^J|_\infty \ge M$을 만족한다.
3. (**격자가 보는 곳**) $U^j_\nu$는
   $$
   \sum_{a=1}^{n}r_a|y_a - (x_\nu)_a| \le ct_j
   $$
   인 격자점 $y$에서의 $F$, $G$의 값으로 정해진다. $j \ge 1$일 때 이 부등식을 만족하는 $y \in \mathbb{R}^n$ 전체가 중심 $x_\nu$, 반지름 $ct_j$인 닫힌 공을 품는 것은 정확히 $R \le 1$일 때이다. 간격이 모두 같으면 이 조건은 $r_1 \le \tfrac{1}{\sqrt{n}}$이다.
4. (**방향에 따른 속력**) $n = 2$이고 $h_1 = h_2$이며 $r = r_1 = r_2 \le \tfrac{1}{\sqrt{2}}$라 하자. $0 < p \le \tfrac{\pi}{2}$, $0 \le \alpha \le \tfrac{\pi}{2}$이고
   $$
   \begin{aligned}
   S &= \bigl( \sin(p\cos\alpha) \bigr)^2 \\
   &\quad + \bigl( \sin(p\sin\alpha) \bigr)^2, \\
   \vartheta &= 2\arcsin\bigl( r\sqrt{S} \bigr)
   \end{aligned}
   $$
   라 하자. 그러면 $U^j_\nu = \cos(2p(\nu_1\cos\alpha + \nu_2\sin\alpha) - j\vartheta)$는 모든 정수 $\nu_1$, $\nu_2$와 $j \ge 1$에서 도약법의 식을 만족하고, 그 속력과 $c$의 비 $q_\alpha = \tfrac{\vartheta}{2rp}$는
   $$
   q(r, p) \le q_\alpha \le q\bigl( \sqrt{2}\,r, \tfrac{p}{\sqrt{2}} \bigr) \le 1
   $$
   을 만족한다. $q$와 $\arcsin$은 [[numerical-dispersion|도약법의 수치 분산]]의 것이다. $\alpha = 0$과 $\alpha = \tfrac{\pi}{2}$에서 왼쪽 등호가, $\alpha = \tfrac{\pi}{4}$에서 가운데 등호가 성립한다. $r = \tfrac{1}{\sqrt{2}}$이면 $q_{\pi/4} = 1$이다.
5. (3차원) $n = 3$이고 세 간격이 같으면 (1)의 조건은 $r_1 \le \tfrac{1}{\sqrt{3}}$이다.
:::

:::english
Let $n$ be $2$ or $3$, let $c, \ell_1, \dots, \ell_n, k > 0$ and let $N_1, \dots, N_n \ge 2$ be integers. For $1 \le a \le n$ put $h_a = \ell_a/N_a$, $r_a = ck/h_a$, and $R = r_1^2 + \dots + r_n^2$. Let $Q = [0, \ell_1] \times \dots \times [0, \ell_n]$, and for $\nu = (\nu_1, \dots, \nu_n)$ with integers $0 \le \nu_a \le N_a$ let $x_\nu = (\nu_1h_1, \dots, \nu_nh_n)$. If $0 < \nu_a < N_a$ for all $a$, we call $\nu$ an interior index.

Let $\mathcal{W}$ be the set of all families $V = (V_\nu)$ of real numbers with $V_\nu = 0$ unless $\nu$ is interior. Summing over interior indices put $\langle V, W \rangle = h_1 \cdots h_n\sum_\nu V_\nu W_\nu$ and $\lVert V \rVert = \sqrt{\langle V, V \rangle}$, and let $|V|_\infty$ be the maximum of the $|V_\nu|$. Let $\delta_a^2V \in \mathcal{W}$ have the value $V_{\nu + e_a} - 2V_\nu + V_{\nu - e_a}$ at interior $\nu$, where $\nu \pm e_a$ changes only $\nu_a$ by $\pm 1$.

**The leapfrog scheme.** Starting from $F, G \in \mathcal{W}$ define $U^j \in \mathcal{W}$ by
$$
\begin{aligned}
\mathcal{L}V &= \sum_{a=1}^{n}r_a^2\,\delta_a^2V, \\
U^0 &= F, \\
U^1 &= F + kG + \tfrac{1}{2}\mathcal{L}F, \\
U^{j+1} &= 2U^j - U^{j-1} + \mathcal{L}U^j \\
&\qquad (j \ge 1),
\end{aligned}
$$
and put $t_j = jk$. What is sought are the values of a solution of the wave equation in several dimensions that vanishes on the boundary of $Q$. For $n = 1$ this is the leapfrog scheme for the wave equation with zero external force.

1. (**Stability and error**) Let $R \le 1$.
   - (i) $\lVert U^J \rVert \le \lVert F \rVert + t_J\lVert G \rVert$ for all $J \ge 0$.
   - (ii) Let $T > 0$ and let $u : Q \times [0, T] \to \mathbb{R}$ satisfy the following. All functions obtained by letting only one space variable or only the time vary are four times differentiable (for the time, at interior points of $Q$), $|\partial_a^4u| \le M_a$, $|\partial_t^3u| \le M_3$, $|\partial_t^4u| \le M_t$, $\partial_t^2u = c^2(\partial_1^2u + \dots + \partial_n^2u)$ in the interior of $Q$, and $u = 0$ on the boundary of $Q$. If $F_\nu = u(x_\nu, 0)$ and $G_\nu = \partial_tu(x_\nu, 0)$ for interior $\nu$, then for $J \ge 1$ with $t_J \le T$ the error $e_\nu = U^J_\nu - u(x_\nu, t_J)$ satisfies
     $$
     \begin{aligned}
     &\lVert e \rVert \le \sqrt{\ell_1 \cdots \ell_n} \\
     &\ \cdot \Bigl[ T\Bigl( \frac{k^2M_3}{6} \\
     &\quad + \frac{c^2k}{24}\sum_{a=1}^{n}h_a^2M_a \Bigr) \\
     &\quad + \frac{T^2}{24}\Bigl( k^2M_t \\
     &\qquad + c^2\sum_{a=1}^{n}h_a^2M_a \Bigr) \Bigr].
     \end{aligned}
     $$
2. (**If the condition fails**) Fix $r_1, \dots, r_n$ with $R > 1$ and let $T > 0$. Let the initial shape be $f(x) = k^3\prod_{a=1}^{n}\sin\tfrac{(N_a - 1)\pi x_a}{\ell_a}$ and the initial velocity $0$. The values and the second partial derivatives of $f$ are at most $k^3$ and $\tfrac{k\pi^2}{c^2}\max_a r_a^2$ in absolute value. For every real $M$ there is $k_0 > 0$ such that on every grid with these $r_a$ and $k \le k_0$ the largest $J$ with $t_J \le T$ satisfies $|U^J|_\infty \ge M$.
3. (**What the grid sees**) $U^j_\nu$ is determined by the values of $F$, $G$ at the grid points $y$ with $\sum_{a=1}^{n}r_a|y_a - (x_\nu)_a| \le ct_j$. For $j \ge 1$ the set of all $y \in \mathbb{R}^n$ satisfying this inequality contains the closed ball with centre $x_\nu$ and radius $ct_j$ exactly when $R \le 1$. If all spacings are equal, this condition is $r_1 \le \tfrac{1}{\sqrt{n}}$.
4. (**Speed depending on direction**) Let $n = 2$, $h_1 = h_2$ and $r = r_1 = r_2 \le \tfrac{1}{\sqrt{2}}$. Let $0 < p \le \tfrac{\pi}{2}$, $0 \le \alpha \le \tfrac{\pi}{2}$, $S = \bigl( \sin(p\cos\alpha) \bigr)^2 + \bigl( \sin(p\sin\alpha) \bigr)^2$ and $\vartheta = 2\arcsin\bigl( r\sqrt{S} \bigr)$. Then $U^j_\nu = \cos(2p(\nu_1\cos\alpha + \nu_2\sin\alpha) - j\vartheta)$ satisfies the leapfrog equation for all integers $\nu_1$, $\nu_2$ and $j \ge 1$, and the ratio $q_\alpha = \tfrac{\vartheta}{2rp}$ of its speed to $c$ satisfies $q(r, p) \le q_\alpha \le q\bigl( \sqrt{2}\,r, \tfrac{p}{\sqrt{2}} \bigr) \le 1$. Here $q$ and $\arcsin$ are those of the item on numerical dispersion. Equality holds on the left for $\alpha = 0$ and $\alpha = \tfrac{\pi}{2}$, and in the middle for $\alpha = \tfrac{\pi}{4}$. If $r = \tfrac{1}{\sqrt{2}}$, then $q_{\pi/4} = 1$.
5. (Three dimensions) If $n = 3$ and the three spacings are equal, the condition in (1) is $r_1 \le \tfrac{1}{\sqrt{3}}$.
:::

## 직관

막의 한 점은 네 이웃이, 덩어리의 한 점은 여섯 이웃이 당깁니다. 가장 잔 떨림에서는 모든 방향의 이웃이 한꺼번에 반대쪽으로 당기므로 힘이 차원의 수만큼 더해집니다. 그래서 간격이 같을 때 시각의 간격의 한계가 1차원의 $\tfrac{1}{\sqrt{n}}$배입니다.

(3)은 같은 조건을 범위로 읽습니다. 2차원 격자의 정보는 축을 따라 한 칸씩 퍼지므로 $j$걸음 동안 마름모를 채웁니다. 참된 파동은 원을 채웁니다. 마름모가 원을 품으려면 마름모의 변까지의 거리가 원의 반지름 이상이어야 하고, 그것이 $R \le 1$입니다. 꼭짓점이 아니라 변이 문제라는 점이 1차원과 다릅니다.

(2)의 격자는 $\tfrac{\ell_ar_a}{ck}$가 모두 정수인 $k$에서만 있습니다. $\ell_1 = \dots = \ell_n$이고 $r_1 = \dots = r_n$이면 $N$마다 하나씩 있습니다.

(4)는 파동이 격자의 축을 따라갈 때 가장 느리고 대각선으로 갈 때 가장 빠르다고 말합니다. 그래서 이런 격자에서 한 점에서 퍼지는 파동의 앞쪽은 정확한 원이 아니라 축 방향이 조금 눌린 모양이 됩니다.

## 증명

:::idea
사인 벡터의 곱이 $\mathcal{L}$의 고유벡터입니다. 그래서 1차원의 증명에서 $r^2\sigma_m^2$을 $\sum_a r_a^2\sigma^2$으로 바꾸면 됩니다.
:::

:::hint
$R \le 1$이면 $\sum_a r_a^2\bigl( \sin\tfrac{\mu_a\pi}{2N_a} \bigr)^2 < 1$입니다.
:::

:::hint
(4)에서는 $w$에서의 값이 $\bigl( \sin\sqrt{w} \bigr)^2$인 함수가 오목하다는 것을 씁니다. $(p\cos\alpha)^2 + (p\sin\alpha)^2 = p^2$입니다.
:::

:::proof
**곱의 사인 벡터.** $1 \le \mu_a \le N_a - 1$인 정수의 열 $\mu$마다 $s^\mu_\nu = \prod_{a=1}^{n}\sin\tfrac{\mu_a\pi\nu_a}{N_a}$로 두면 $s^\mu \in \mathcal{W}$이다. 도약법 항목의 (6)의 (i)에 의해
$$
\begin{aligned}
\mathcal{L}s^\mu &= -4\lambda_\mu s^\mu, \\
\lambda_\mu &= \sum_{a=1}^{n}r_a^2\Bigl( \sin\frac{\mu_a\pi}{2N_a} \Bigr)^2
\end{aligned}
$$
이다. $\langle s^\mu, s^{\mu'} \rangle$는 1차원의 내적 $\langle s^{\mu_a}, s^{\mu'_a} \rangle_{h_a}$들의 곱이므로 같은 항목의 (6)의 (ii)에 의해 $\mu \ne \mu'$이면 $0$이고 $\mu = \mu'$이면 양수이다. 이런 $\mu$의 수와 $\mathcal{W}$의 차원은 모두 $(N_1 - 1) \cdots (N_n - 1)$이므로, [[orthonormal-list|직교하는 열]]의 (4)와 [[orthonormal-basis|정규직교 기저]]의 (1)에 의해 $s^\mu$들은 $\mathcal{W}$의 직교하는 기저이다.

**(1).** $0 < \sin\tfrac{\mu_a\pi}{2N_a} < 1$이므로 $0 < \lambda_\mu < R \le 1$이고, $\cos\theta_\mu = 1 - 2\lambda_\mu$인 $\theta_\mu \in (0, \pi)$가 있다. $s^\mu$의 계수는 [[convergence-of-the-leapfrog-scheme|도약법의 안정성과 수렴]]의 (1)의 점화식을 $\theta = \theta_\mu$로 만족한다.

(i) $U^1$의 $\mu$번째 계수는 $(1 - 2\lambda_\mu)\widehat{F}_\mu + k\widehat{G}_\mu = (\cos\theta_\mu)\widehat{F}_\mu + k\widehat{G}_\mu$이므로, 그 항목의 (5)의 증명과 같이 $U^J$의 $\mu$번째 계수는 $\cos(J\theta_\mu)\widehat{F}_\mu + k\tfrac{\sin(J\theta_\mu)}{\sin\theta_\mu}\widehat{G}_\mu$이다. 직교성과 $\bigl| \tfrac{\sin(J\theta)}{\sin\theta} \bigr| \le J$에서 어림이 나온다.

(ii) $v^j_\nu = u(x_\nu, t_j)$로 두자. [[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]의 (1)의 (i)을 변수마다 쓰고 방정식을 쓰면, $\tau^j = k^{-2}(v^{j+1} - 2v^j + v^{j-1} - \mathcal{L}v^j)$의 절댓값은
$$
\frac{1}{12}\Bigl( k^2M_t + c^2\sum_{a=1}^{n}h_a^2M_a \Bigr)
$$
이하이다($j \ge 1$, $t_{j+1} \le T$). 또 [[taylor-theorem|테일러 정리]]의 (4)와 $\tfrac{k^2}{2}\partial_t^2u = \tfrac{c^2k^2}{2}\sum_a\partial_a^2u$에 의해 $\rho = v^1 - (F + kG + \tfrac{1}{2}\mathcal{L}F)$의 절댓값은 $\tfrac{1}{6}k^3M_3 + \tfrac{1}{24}c^2k^2\sum_a h_a^2M_a$ 이하이다. $e^j = U^j - v^j$는 $e^0 = 0$, $e^1 = -\rho$, $e^{j+1} - 2e^j + e^{j-1} - \mathcal{L}e^j = -k^2\tau^j$를 만족하므로, 점화식의 풀이에서
$$
\begin{aligned}
\lVert e^J \rVert &\le J\lVert \rho \rVert \\
&\quad + k^2\sum_{j=1}^{J-1}(J - j)\lVert \tau^j \rVert
\end{aligned}
$$
이다. $\lVert V \rVert \le \sqrt{\ell_1 \cdots \ell_n}\,|V|_\infty$, $Jk \le T$, $\sum_{j=1}^{J-1}(J - j) \le \tfrac{1}{2}J^2$을 쓴다.

**(2).** $N_a = \tfrac{\ell_ar_a}{ck}$이다. $f$를 $x_a$, $x_b$로 미분하면 인수 $\tfrac{(N_a - 1)\pi}{\ell_a} \le \tfrac{\pi r_a}{ck}$와 $\tfrac{\pi r_b}{ck}$ 이하인 수가 곱해지므로 이계 편도함수의 절댓값은 $k^3 \cdot \tfrac{\pi^2r_ar_b}{c^2k^2}$ 이하이다.

$\mu_a = N_a - 1$이면 $\sin\tfrac{\mu_a\pi}{2N_a} = \cos\tfrac{\pi}{2N_a}$이므로 $\lambda_\mu = \sum_a r_a^2\bigl( \cos\tfrac{\pi}{2N_a} \bigr)^2$이다. $k \to 0$이면 $N_a \to \infty$이고 $\lambda_\mu \to R > 1$이며, $\lambda_\mu$는 $N_a$들이 커질수록 커진다. 그러므로 $\lambda^* = \tfrac{1}{2}(1 + R) > 1$로 두면 $k_1 > 0$이 있어 $k \le k_1$인 모든 격자에서 $\lambda_\mu \ge \lambda^*$이고 모든 $a$에서 $N_a \ge 3$이다. $b_\mu = \sqrt{\lambda_\mu}$로 두고 $\chi = 2\ln\bigl( b_\mu + \sqrt{b_\mu^2 - 1} \bigr)$이라 하자. 이 $\chi$는 $\kappa = 2\ln\bigl( \sqrt{\lambda^*} + \sqrt{\lambda^* - 1} \bigr) > 0$ 이상이다. $F = k^3s^\mu$이고 $\mathcal{L}s^\mu = -4b_\mu^2s^\mu$이므로 [[leapfrog-instability|쿠란트 수가 1 보다 클 때의 불안정성]]의 (1)의 증명을 $a_N$ 자리에 $b_\mu$를 넣어 그대로 쓰면 $U^j = (-1)^jk^3\cosh(j\chi)s^\mu$이다. 같은 항목의 (2)의 증명에서 본 대로 $N_a \ge 3$이면 $\bigl| \sin\tfrac{(N_a - 1)\pi i}{N_a} \bigr| \ge \tfrac{\sqrt{3}}{2}$인 $i$가 있으므로 $|s^\mu|_\infty \ge \bigl( \tfrac{\sqrt{3}}{2} \bigr)^n$이다. 가장 큰 $J$는 $J > \tfrac{T}{k} - 1$을 만족하므로
$$
\begin{aligned}
|U^J|_\infty &\ge \frac{1}{2}\Bigl( \frac{\sqrt{3}}{2} \Bigr)^n\exp(-\kappa) \\
&\quad \cdot k^3\exp\Bigl( \frac{\kappa T}{k} \Bigr)
\end{aligned}
$$
이다. 오른쪽은 $k$만의 함수이고 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 극한]]의 (6)에 의해 $k \to 0^+$일 때 무한대로 간다.

**(3).** 1차원과 같은 귀납으로 $U^j_\nu$는 $\sum_a|\nu'_a - \nu_a| \le j$인 $\nu'$에서의 $F$, $G$로 정해진다. $y = x_{\nu'}$이면 $|\nu'_a - \nu_a| = \tfrac{|y_a - (x_\nu)_a|}{h_a}$이고 $\tfrac{ck}{h_a} = r_a$이므로 적은 부등식과 같다.

$z = y - x_\nu$로 두자. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (4)에 의해 $\lVert z \rVert \le ct_j$이면 $\sum_a r_a|z_a| \le \sqrt{R}\,ct_j$이고, $z_a = ct_j\tfrac{r_a}{\sqrt{R}}$이면 $\lVert z \rVert = ct_j$이면서 등호가 성립한다. 따라서 공이 드는 것은 정확히 $\sqrt{R} \le 1$일 때이다. 간격이 같으면 $R = nr_1^2$이다. (5)도 이것이다.

**(4).** $\varphi_1 = 2p\cos\alpha$, $\varphi_2 = 2p\sin\alpha$라 하자. 덧셈정리에 의해 $\mathcal{L}U^j = -4r^2SU^j$이고 $U^{j+1} - 2U^j + U^{j-1} = -4\bigl( \sin\tfrac{\vartheta}{2} \bigr)^2U^j$이다(여기서 $\mathcal{L}$은 모든 정수 $\nu_1$, $\nu_2$에서 같은 식으로 정한 것이다). $S \le 2$이므로 $r\sqrt{S} \le 1$이고 $\vartheta$가 정해지며 $\bigl( \sin\tfrac{\vartheta}{2} \bigr)^2 = r^2S$이다. 사인파의 파수는 $\tfrac{2p}{h_1}$이고 진동수는 $\tfrac{\vartheta}{k}$이므로 속력과 $c$의 비는 $\tfrac{\vartheta h_1}{2pkc} = \tfrac{\vartheta}{2rp}$이다.

$0 \le w \le \tfrac{\pi^2}{4}$에서 $\Phi(w) = \bigl( \sin\sqrt{w} \bigr)^2$으로 두자. $w > 0$이면 $\Phi'(w) = \tfrac{\sin(2\sqrt{w})}{2\sqrt{w}}$이고, $\tfrac{\Phi(w)}{w} \to 1$이므로 $\Phi'(0) = 1$이다. 도약법의 수치 분산의 (5)에 의해 $\Phi'$은 $[0, \tfrac{\pi^2}{4}]$에서 순감소이다($w = \tfrac{\pi^2}{4}$에서 값은 $0$이다). [[convexity-by-derivatives|도함수로 보는 볼록]]의 (2)를 $-\Phi$에 쓰면 $\Phi$는 [[convex-function|오목]]이다. $w_1 = (p\cos\alpha)^2$, $w_2 = (p\sin\alpha)^2$으로 두면 $w_1 + w_2 = p^2$이고 $S = \Phi(w_1) + \Phi(w_2)$이다. 오목이고 $\Phi(0) = 0$이므로 $\Phi(w_a) \ge \tfrac{w_a}{p^2}\Phi(p^2)$이고, 더하면 $S \ge \Phi(p^2) = (\sin p)^2$이다. 또 오목에서 $S \le 2\Phi\bigl( \tfrac{p^2}{2} \bigr) = 2\bigl( \sin\tfrac{p}{\sqrt{2}} \bigr)^2$이다. $\arcsin$이 순증가이므로
$$
\begin{aligned}
&\frac{\arcsin(r\sin p)}{rp} \le q_\alpha \\
&\quad \le \frac{\arcsin\bigl( \sqrt{2}\,r\sin\tfrac{p}{\sqrt{2}} \bigr)}{rp}
\end{aligned}
$$
이고, $rp = \sqrt{2}\,r \cdot \tfrac{p}{\sqrt{2}}$이므로 양 끝은 $q(r, p)$와 $q\bigl( \sqrt{2}\,r, \tfrac{p}{\sqrt{2}} \bigr)$이다. $\sqrt{2}\,r \le 1$이므로 오른쪽 끝은 수치 분산의 (2)에 의해 $1$ 이하이고 $\sqrt{2}\,r = 1$이면 $1$이다. $\alpha = 0$, $\tfrac{\pi}{2}$이면 $S = (\sin p)^2$이고 $\alpha = \tfrac{\pi}{4}$이면 $S = 2\bigl( \sin\tfrac{p}{\sqrt{2}} \bigr)^2$이다.
:::

## 예시와 반례

:::example[정사각형 막의 오차]
$c = \ell_1 = \ell_2 = 1$, $N_1 = N_2 = N$이고 $u = \sin(\pi x_1)\sin(2\pi x_2)\cos(\sqrt{5}\,\pi t)$라 합시다. $r_1 = r_2 = 0.5$이면 $R = 0.5$이고, $t = 1$에서 오차의 노름은 $N = 20, 40, 80$일 때 $5.21 \times 10^{-3}$, $1.31 \times 10^{-3}$, $3.28 \times 10^{-4}$입니다. 간격을 반으로 줄이면 약 $\tfrac{1}{4}$이 됩니다.
:::

:::counterexample[1차원의 조건만 지킨 계산]
같은 막에서 $r_1 = r_2 = 0.8$이면 두 수 모두 $1$보다 작지만 $R = 1.28 > 1$입니다. 배정밀도로 $t = 1$까지 계산하면 오차의 노름이 $N = 20$에서는 $4.9 \times 10^{-4}$로 좋아 보이지만, $N = 40$에서는 $10^4$ 정도, $N = 80$에서는 $10^{25}$ 정도가 됩니다. 이 처음 값은 사인 벡터 하나여서 정확히 계산하면 커지지 않습니다. 커진 것은 반올림이 섞은 잔 떨림이므로 값은 프로그램에 따라 다릅니다. 성긴 격자에서 괜찮아 보인다고 조건을 어겨도 되는 것은 아닙니다.
:::

:::example[방향에 따른 속력의 비]
$p = \tfrac{\pi}{4}$는 한 파장의 길이가 간격의 $4$배인 파동입니다. 비 $q_\alpha$는 다음과 같습니다.

| $\alpha$ | $r = 0.5$ | $r = 1/\sqrt{2}$ |
|---|---|---|
| $0$ | $0.9202$ | $0.9428$ |
| $\pi/8$ | $0.9469$ | $0.9717$ |
| $\pi/4$ | $0.9729$ | $1$ |
:::

## 확인 질문

:::check[$r_1 = 0.8$, $r_2 = 0.6$이면 안정한가? 마름모는 어떤 모양인가?]
$R = 0.64 + 0.36 = 1$이므로 (1)의 조건을 꼭 만족합니다. (3)의 집합은 $0.8|z_1| + 0.6|z_2| \le ct_j$인 마름모이고, 변이 반지름 $ct_j$인 원에 접합니다. 닿는 점은 $z = ct_j(\pm 0.8, \pm 0.6)$입니다.
:::

:::check[$n = 3$이고 세 간격이 같을 때 $r_1 = 0.6$이면 어떻게 되는가?]
$R = 3 \cdot 0.36 = 1.08 > 1$이므로 (2)에 의해 커지는 처음 값이 있습니다. 2차원이라면 $R = 0.72$로 안정합니다. 같은 간격을 쓰더라도 차원이 늘면 시각의 간격을 더 줄여야 합니다.
:::
