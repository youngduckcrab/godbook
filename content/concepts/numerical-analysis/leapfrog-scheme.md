---
title: 파동방정식의 도약법
title_en: The Leapfrog Scheme for the Wave Equation
aliases: [도약법, 쿠란트 수, 파동방정식의 양함수 차분법, 파동방정식의 유한차분법, 격자열, 이산 사인 벡터, leapfrog scheme, leapfrog method, central difference scheme for the wave equation, Courant number, discrete sine vectors]
kind: definition
field: numerical-analysis
msc: ["65M06", "35L05"]
level: grad
summary: "파동방정식의 두 이계도함수를 가운데 차분으로 바꾸어, 앞의 두 시각의 값에서 다음 시각의 값을 얻는 도약법과 쿠란트 수 r = ck/h 를 정한다. 해를 넣었을 때의 어긋남을 어림하고, r = 1 이면 처음 속도가 0 인 줄의 해가 격자점에서 정확히 나온다는 것을 보인다. 이 단원이 쓰는 격자 위의 부분합 공식과 사인 벡터의 직교 기저도 여기서 마련한다."
requires: [absolute-value, cosine-and-sine, definition-of-pi, derivative, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, inverse-cosine, higher-derivative, taylor-theorem, finite-sum-of-reals, real-function-space, subspace, dimension, inner-product-space, norm-in-inner-product-space, orthogonal-vectors, orthonormal-list, orthonormal-basis, cauchy-schwarz-inequality, triangle-inequality-for-norm, explicit-scheme-for-the-heat-equation, dalembert-formula, general-solution-of-the-wave-equation, vibrating-string]
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.1.2–2.1.5절, 식 (2.10)–(2.16), p.113–116; 2.2.4절, p.122–124; 2.6.1–2.6.2절, 식 (2.35)–(2.38), p.150–151; 2.10.4절, p.191–192"
    checked: original
    note: "차분식 (2.14)와 쿠란트 수 C = c∆t/∆x (2.15)가 이 항목의 것과 같다. 이 항목은 C 를 r 로 쓴다. (2.16)은 처음 속도가 0 일 때의 첫 걸음이다. 출처의 (2.16)은 오른쪽 둘째 항의 부호가 −½C² 로 찍혀 있는데, (2.13)과 (2.14)에서 얻는 부호는 +½C² 이다. p.191 은 C = 1 이면 수치해가 모든 격자점에서 정확하다는 것을 사인파의 진동수로 설명한다. (3)은 달랑베르 식으로 증명한다. 2.2.4절은 차분식을 정확히 만족하는 다항식 해를 만드는데, 확인 질문 '도약법이 정확히 재현하는 다항식'이 같은 발상이다. 2.6.2절은 기울기가 0 인 끝에서 격자 밖의 값을 안쪽 값과 같게 두어 끝점의 차분식 (2.38)을 얻으며, (4)의 약속이 이것이다."
  - ref: dionne-numerical-analysis
    loc: "Hyperbolic Equations, finite_diff.tex:1002-1116; Wave Equation 의 Algorithm 소절, finite_diff.tex:5074-5140"
    checked: original
    note: "시각 −1 의 값을 처음 속도의 가운데 차분으로 없애는 첫 걸음과 차분식이 같다(1055-1116 행). 출처의 α 는 r² 이다. 안쪽 걸음의 어긋남을 4계 편도함수로 어림하는 것(5096-5131 행)은 (2)의 첫 부등식과 같다. 첫 걸음의 어긋남의 어림, (4)–(6)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$와 $\ell$은 양의 실수, $N \ge 2$는 정수, $k > 0$은 실수이다.
$$
h = \frac{\ell}{N}, \qquad r = \frac{ck}{h}
$$
로 두고 $r$을 **쿠란트 수**(Courant number)라 한다. $h$는 자리의 간격, $k$는 시각의 간격이다. [[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]의 격자비 $k/h^2$도 $r$로 썼지만 다른 수이다. $x_i = ih$, $t_j = jk$로 둔다. 이 단원에서 $i$는 허수단위가 아니라 자리의 번호이다.

**격자열.** $V_0 = V_N = 0$인 실수의 열 $V = (V_0, V_1, \dots, V_N)$을 (끝이 $0$인) **격자열**이라 하고, 그 전체를 $\mathcal{V}_N$이라 한다. 번호마다 더하고 실수배하여 [[real-function-space|실숫값 함수의 공간]] $\mathbb{R}^{\{0, \dots, N\}}$의 [[subspace|부분공간]]이다. $V, W \in \mathcal{V}_N$에 대하여
$$
\begin{aligned}
\langle V, W \rangle_h &= h\sum_{i=1}^{N-1} V_iW_i, \\
\lVert V \rVert_h &= \sqrt{\langle V, V \rangle_h}
\end{aligned}
$$
로 정한다. $\langle \cdot, \cdot \rangle_h$는 $\mathcal{V}_N$의 [[inner-product-space|내적]]이고 $\lVert \cdot \rVert_h$는 그 [[norm-in-inner-product-space|노름]]이다. $|V|_\infty$는 $|V_0|, \dots, |V_N|$ 가운데 가장 큰 수이다. 또 $1 \le i \le N - 1$에서
$$
(\delta^2V)_i = V_{i+1} - 2V_i + V_{i-1}
$$
이고 $(\delta^2V)_0 = (\delta^2V)_N = 0$인 격자열을 $\delta^2V$라 하고, $0 \le i \le N - 1$에서
$$
(\mathsf{D}V)_i = \frac{V_{i+1} - V_i}{h}
$$
로 둔다. $\mathsf{D}V$는 항이 $N$개인 열이다. 이런 두 열 $A$, $B$에는 $\langle A, B \rangle_{\mathsf{D}} = h\sum_{i=0}^{N-1} A_iB_i$, $\lVert A \rVert_{\mathsf{D}} = \sqrt{\langle A, A \rangle_{\mathsf{D}}}$를 쓴다.

**도약법.** $f, g : [0, \ell] \to \mathbb{R}$는 두 끝에서 값이 $0$인 함수이고 $H$는 $0 \le x \le \ell$, $t \ge 0$에서 정해진 실숫값 함수이다. $F, G, H^j \in \mathcal{V}_N$을 $1 \le i \le N - 1$에서 $F_i = f(x_i)$, $G_i = g(x_i)$, $H^j_i = H(x_i, t_j)$로 정한다. $0$ 이상인 정수 $j$마다 격자열 $U^j$를
$$
\begin{aligned}
U^0 &= F, \\
U^1 &= F + kG + \frac{r^2}{2}\,\delta^2F \\
&\quad + \frac{k^2}{2}H^0, \\
U^{j+1} &= 2U^j - U^{j-1} + r^2\delta^2U^j \\
&\quad + k^2H^j \qquad (j \ge 1)
\end{aligned}
$$
로 차례로 정한다. $U^j$의 위첨자는 거듭제곱이 아니라 시각의 번호이고, $U^j_i$가 $(x_i, t_j)$에서의 값이다. 이것을 처음 모양 $f$, 처음 속도 $g$, 외력 $H$에서 시작하는 **도약법**(leapfrog scheme)이라 한다. 외력을 말하지 않으면 $H = 0$이다. 구하려는 것은 양 끝에서 $0$이고 $\partial_t^2u = c^2\partial_x^2u + H$인 함수의 값이다.

**실수 전체의 도약법.** $f, g : \mathbb{R} \to \mathbb{R}$이고 $h, k > 0$이면 모든 정수 $i$에서 같은 식($H = 0$)으로 $U^j_i$를 정한다. 끝의 조건은 없다.

**매끄러움 가정.** $T > 0$이라 하자. 함수 $u : [0, \ell] \times [0, T] \to \mathbb{R}$와 $0$ 이상인 실수 $M_x$, $M_t$, $M_3$이 다음을 만족할 때 $u$가 **매끄러움 가정**을 만족한다고 한다.

- (가) $0 \le t \le T$인 모든 $t$에서 $x$에서의 값이 $u(x, t)$인 함수는 $[0, \ell]$에서 [[higher-derivative|4번 미분가능]]하다. 그 $m$계 도함수의 값을 $\partial_x^mu(x, t)$로 쓰면 $|\partial_x^4u| \le M_x$이다.
- (나) $0 < x < \ell$인 모든 $x$에서 $t$에서의 값이 $u(x, t)$인 함수는 $[0, T]$에서 $4$번 미분가능하다. 그 $m$계 도함수의 값을 $\partial_t^mu(x, t)$로 쓰면 $|\partial_t^3u| \le M_3$, $|\partial_t^4u| \le M_t$이다.
- (다) $0 < x < \ell$, $0 \le t \le T$에서 $\partial_t^2u = c^2\partial_x^2u + H$이다.
- (라) $0 \le t \le T$에서 $u(0, t) = u(\ell, t) = 0$이다.

이때 $f(x) = u(x, 0)$이고, $0 < x < \ell$에서 $g(x) = \partial_tu(x, 0)$, $g(0) = g(\ell) = 0$으로 둔다. $t_j \le T$이면 $v^j_i = u(x_i, t_j)$로 정한 $v^j$는 격자열이다.

다음이 성립한다.

1. (차례로 정해진다) $U^j$는 모두 하나로 정해진다. $(f, g, H)$가 $(\alpha f + \beta\tilde{f}, \alpha g + \beta\tilde{g}, \alpha H + \beta\tilde{H})$이면 값은 $\alpha U^j + \beta\tilde{U}^j$이다. $j \ge 1$에서 $U^{j-1} = 2U^j - U^{j+1} + r^2\delta^2U^j + k^2H^j$이므로 시각을 거꾸로 가는 식도 같은 꼴이다.
2. (**해를 넣었을 때의 어긋남**) $u$가 매끄러움 가정을 만족하고 $k \le T$라 하자. $j \ge 1$이고 $t_{j+1} \le T$일 때
   $$
   \begin{aligned}
   \tau^j &= \frac{1}{k^2}\bigl( v^{j+1} - 2v^j + v^{j-1} \\
   &\qquad - r^2\delta^2v^j \bigr) - H^j, \\
   \rho &= v^1 - \Bigl( F + kG + \frac{r^2}{2}\,\delta^2F \\
   &\qquad + \frac{k^2}{2}H^0 \Bigr)
   \end{aligned}
   $$
   로 두면
   $$
   \begin{aligned}
   |\tau^j|_\infty &\le \frac{k^2M_t + c^2h^2M_x}{12}, \\
   |\rho|_\infty &\le \frac{k^3M_3}{6} + \frac{c^2k^2h^2M_x}{24}
   \end{aligned}
   $$
   이다.
3. ($r = 1$) $r = 1$이고 $H = 0$이라 하자.
   - (i) $f(0) = f(\ell) = 0$인 아무 함수 $f$와 $g = 0$에서 시작하면, $f$의 홀인 $2\ell$-주기 연장 $\widetilde{f}$([[vibrating-string|양 끝을 붙잡은 줄의 진동]])에 대하여 모든 $0 \le i \le N$, $j \ge 0$에서
     $$
     \begin{aligned}
     U^j_i = \tfrac{1}{2}\bigl( &\widetilde{f}(x_i + ct_j) \\
     &+ \widetilde{f}(x_i - ct_j) \bigr)
     \end{aligned}
     $$
     이다. 따라서 처음 속도가 $0$인 줄의 해 $u$가 있으면 모든 격자점에서 $U^j_i = u(x_i, t_j)$이다.
   - (ii) $u$가 줄의 해이고 $v^j_i = u(x_i, t_j)$이면 모든 $j \ge 1$에서 $v^{j+1} = 2v^j - v^{j-1} + \delta^2v^j$이다. 따라서 $U^0 = v^0$이고 $U^1 = v^1$이면 모든 $j$에서 $U^j = v^j$이다.
4. (자유로운 끝) 왼쪽 끝의 조건이 $u(0, t) = 0$ 대신 $\partial_xu(0, t) = 0$이면, $V_0$도 구하는 값으로 두고 $V_{-1} = V_1$이라고 약속하여 $(\delta^2V)_0 = 2(V_1 - V_0)$으로 둔다. $s : [0, \ell] \to \mathbb{R}$가 $4$번 미분가능하고 $s'(0) = 0$이라 하자.
   - (i) $|s^{(3)}| \le M$이면 $\bigl| \tfrac{2}{h^2}(s(h) - s(0)) - s''(0) \bigr| \le \tfrac{1}{3}Mh$이다.
   - (ii) $s^{(3)}(0) = 0$이고 $|s^{(4)}| \le M$이면 왼쪽은 $\tfrac{1}{12}Mh^2$ 이하이다.
5. (**부분합과 크기**) $V, W \in \mathcal{V}_N$이면 다음이 성립한다.
   - (i) $\langle \delta^2V, W \rangle_h = -h^2\langle \mathsf{D}V, \mathsf{D}W \rangle_{\mathsf{D}} = \langle V, \delta^2W \rangle_h$이다.
   - (ii) $|V|_\infty \le \tfrac{1}{2}\sqrt{\ell}\,\lVert \mathsf{D}V \rVert_{\mathsf{D}}$이고 $\lVert V \rVert_h \le \tfrac{1}{2}\ell\,\lVert \mathsf{D}V \rVert_{\mathsf{D}}$이다.
   - (iii) $\lVert V \rVert_h \le \sqrt{\ell}\,|V|_\infty$이고 $|V|_\infty \le h^{-1/2}\lVert V \rVert_h$이다.
6. (**사인 벡터**) $1 \le m \le N - 1$인 정수 $m$마다
   $$
   s^m_i = \sin\frac{m\pi i}{N}, \qquad \sigma_m = \sin\frac{m\pi}{2N}
   $$
   로 정한 $s^m$은 격자열이고 $0 < \sigma_1 < \dots < \sigma_{N-1} = \cos\tfrac{\pi}{2N} < 1$이다.
   - (i) $\delta^2s^m = -4\sigma_m^2\,s^m$이다.
   - (ii) $s^1, \dots, s^{N-1}$은 $\langle \cdot, \cdot \rangle_h$에 대하여 직교하는 $\mathcal{V}_N$의 기저이다. 따라서 모든 $V \in \mathcal{V}_N$은 $V = \sum_{m=1}^{N-1}\widehat{V}_ms^m$으로 하나로 쓰이고 $\lVert V \rVert_h^2 = \sum_{m=1}^{N-1}\widehat{V}_m^2\lVert s^m \rVert_h^2$이다. $\widehat{V}_m$을 $V$의 $m$번째 **사인 계수**라 한다.
   - (iii) $\lVert \mathsf{D}V \rVert_{\mathsf{D}} \le \tfrac{2}{h}\cos\tfrac{\pi}{2N}\,\lVert V \rVert_h$이다.
:::

:::english
Let $c, \ell > 0$, let $N \ge 2$ be an integer and let $k > 0$. Put $h = \ell/N$ and $r = ck/h$; the number $r$ is called the **Courant number**. Here $h$ is the spacing in space and $k$ the spacing in time. This $r$ differs from the mesh ratio $k/h^2$ of the explicit scheme for the heat equation. Put $x_i = ih$, $t_j = jk$. In this unit $i$ is an index in space, not the imaginary unit.

**Grid sequences.** A sequence $V = (V_0, \dots, V_N)$ of real numbers with $V_0 = V_N = 0$ is called a **grid sequence** (with zero ends), and $\mathcal{V}_N$ is the space of all of them, a subspace of $\mathbb{R}^{\{0, \dots, N\}}$. For $V, W \in \mathcal{V}_N$ put $\langle V, W \rangle_h = h\sum_{i=1}^{N-1} V_iW_i$ and $\lVert V \rVert_h = \sqrt{\langle V, V \rangle_h}$, an inner product and its norm, and let $|V|_\infty$ be the largest of the $|V_i|$. Let $\delta^2V$ be the grid sequence with $(\delta^2V)_i = V_{i+1} - 2V_i + V_{i-1}$ for $1 \le i \le N - 1$ and $(\delta^2V)_0 = (\delta^2V)_N = 0$, and put $(\mathsf{D}V)_i = (V_{i+1} - V_i)/h$ for $0 \le i \le N - 1$. For sequences $A$, $B$ with $N$ terms such as $\mathsf{D}V$, put $\langle A, B \rangle_{\mathsf{D}} = h\sum_{i=0}^{N-1} A_iB_i$ and $\lVert A \rVert_{\mathsf{D}} = \sqrt{\langle A, A \rangle_{\mathsf{D}}}$.

**The leapfrog scheme.** Let $f, g : [0, \ell] \to \mathbb{R}$ vanish at both ends and let $H$ be a real function defined for $0 \le x \le \ell$, $t \ge 0$. Define $F, G, H^j \in \mathcal{V}_N$ by $F_i = f(x_i)$, $G_i = g(x_i)$, $H^j_i = H(x_i, t_j)$ for $1 \le i \le N - 1$. For integers $j \ge 0$ define grid sequences $U^j$ successively by
$$
\begin{aligned}
U^0 &= F, \\
U^1 &= F + kG + \frac{r^2}{2}\,\delta^2F \\
&\quad + \frac{k^2}{2}H^0, \\
U^{j+1} &= 2U^j - U^{j-1} + r^2\delta^2U^j \\
&\quad + k^2H^j \qquad (j \ge 1).
\end{aligned}
$$
The superscript of $U^j$ is the index of the time, not a power, and $U^j_i$ is the value at $(x_i, t_j)$. This is the **leapfrog scheme** with initial shape $f$, initial velocity $g$ and external force $H$. If no force is mentioned, $H = 0$. What is sought are the values of a function that vanishes at both ends and satisfies $\partial_t^2u = c^2\partial_x^2u + H$.

**The scheme on the whole line.** If $f, g : \mathbb{R} \to \mathbb{R}$ and $h, k > 0$, the same formulas with $H = 0$ define $U^j_i$ for all integers $i$. There is no end condition.

**Smoothness hypothesis.** Let $T > 0$. A function $u : [0, \ell] \times [0, T] \to \mathbb{R}$ satisfies the **smoothness hypothesis** with real numbers $M_x, M_t, M_3 \ge 0$ if the following hold.

- (a) For every $0 \le t \le T$ the function with value $u(x, t)$ at $x$ is four times differentiable on $[0, \ell]$; writing $\partial_x^mu(x, t)$ for its $m$-th derivative, $|\partial_x^4u| \le M_x$.
- (b) For every $0 < x < \ell$ the function with value $u(x, t)$ at $t$ is four times differentiable on $[0, T]$; writing $\partial_t^mu(x, t)$ for its $m$-th derivative, $|\partial_t^3u| \le M_3$ and $|\partial_t^4u| \le M_t$.
- (c) $\partial_t^2u = c^2\partial_x^2u + H$ for $0 < x < \ell$, $0 \le t \le T$.
- (d) $u(0, t) = u(\ell, t) = 0$ for $0 \le t \le T$.

Then put $f(x) = u(x, 0)$, $g(x) = \partial_tu(x, 0)$ for $0 < x < \ell$, and $g(0) = g(\ell) = 0$. If $t_j \le T$, then $v^j_i = u(x_i, t_j)$ defines a grid sequence $v^j$.

The following hold.

1. (Determined step by step) All $U^j$ are uniquely determined. For the data $(\alpha f + \beta\tilde{f}, \alpha g + \beta\tilde{g}, \alpha H + \beta\tilde{H})$ the values are $\alpha U^j + \beta\tilde{U}^j$. For $j \ge 1$ we have $U^{j-1} = 2U^j - U^{j+1} + r^2\delta^2U^j + k^2H^j$, so the recursion backwards in time has the same form.
2. (**The defect of a solution**) Let $u$ satisfy the smoothness hypothesis and let $k \le T$. For $j \ge 1$ with $t_{j+1} \le T$ put
   $$
   \begin{aligned}
   \tau^j &= \frac{1}{k^2}\bigl( v^{j+1} - 2v^j + v^{j-1} \\
   &\qquad - r^2\delta^2v^j \bigr) - H^j, \\
   \rho &= v^1 - \Bigl( F + kG + \frac{r^2}{2}\,\delta^2F \\
   &\qquad + \frac{k^2}{2}H^0 \Bigr).
   \end{aligned}
   $$
   Then $|\tau^j|_\infty \le \tfrac{1}{12}(k^2M_t + c^2h^2M_x)$ and $|\rho|_\infty \le \tfrac{1}{6}k^3M_3 + \tfrac{1}{24}c^2k^2h^2M_x$.
3. ($r = 1$) Let $r = 1$ and $H = 0$.
   - (i) For any function $f$ with $f(0) = f(\ell) = 0$ and $g = 0$, the odd $2\ell$-periodic extension $\widetilde{f}$ of $f$ satisfies $U^j_i = \tfrac{1}{2}\bigl( \widetilde{f}(x_i + ct_j) + \widetilde{f}(x_i - ct_j) \bigr)$ for all $0 \le i \le N$, $j \ge 0$. Hence, if there is a solution $u$ for the string with fixed ends with initial shape $f$ and initial velocity $0$, then $U^j_i = u(x_i, t_j)$ at all grid points.
   - (ii) If $u$ is a solution for the string with fixed ends and $v^j_i = u(x_i, t_j)$, then $v^{j+1} = 2v^j - v^{j-1} + \delta^2v^j$ for all $j \ge 1$. Hence, if $U^0 = v^0$ and $U^1 = v^1$, then $U^j = v^j$ for all $j$.
4. (A free end) If the condition at the left end is $\partial_xu(0, t) = 0$ instead of $u(0, t) = 0$, we regard $V_0$ as unknown too and put $(\delta^2V)_0 = 2(V_1 - V_0)$, following the convention $V_{-1} = V_1$. Let $s : [0, \ell] \to \mathbb{R}$ be four times differentiable with $s'(0) = 0$.
   - (i) If $|s^{(3)}| \le M$, then $\bigl| \tfrac{2}{h^2}(s(h) - s(0)) - s''(0) \bigr| \le \tfrac{1}{3}Mh$.
   - (ii) If $s^{(3)}(0) = 0$ and $|s^{(4)}| \le M$, then the left side is at most $\tfrac{1}{12}Mh^2$.
5. (**Summation by parts and sizes**) For $V, W \in \mathcal{V}_N$ the following hold.
   - (i) $\langle \delta^2V, W \rangle_h = -h^2\langle \mathsf{D}V, \mathsf{D}W \rangle_{\mathsf{D}} = \langle V, \delta^2W \rangle_h$.
   - (ii) $|V|_\infty \le \tfrac{1}{2}\sqrt{\ell}\,\lVert \mathsf{D}V \rVert_{\mathsf{D}}$ and $\lVert V \rVert_h \le \tfrac{1}{2}\ell\,\lVert \mathsf{D}V \rVert_{\mathsf{D}}$.
   - (iii) $\lVert V \rVert_h \le \sqrt{\ell}\,|V|_\infty$ and $|V|_\infty \le h^{-1/2}\lVert V \rVert_h$.
6. (**Sine vectors**) For integers $1 \le m \le N - 1$ put $s^m_i = \sin\tfrac{m\pi i}{N}$ and $\sigma_m = \sin\tfrac{m\pi}{2N}$. Then $s^m$ is a grid sequence and $0 < \sigma_1 < \dots < \sigma_{N-1} = \cos\tfrac{\pi}{2N} < 1$.
   - (i) $\delta^2s^m = -4\sigma_m^2\,s^m$.
   - (ii) $s^1, \dots, s^{N-1}$ is a basis of $\mathcal{V}_N$ that is orthogonal for $\langle \cdot, \cdot \rangle_h$. Hence every $V \in \mathcal{V}_N$ can be written uniquely as $V = \sum_{m=1}^{N-1}\widehat{V}_ms^m$, and $\lVert V \rVert_h^2 = \sum_{m=1}^{N-1}\widehat{V}_m^2\lVert s^m \rVert_h^2$. We call $\widehat{V}_m$ the $m$-th **sine coefficient** of $V$.
   - (iii) $\lVert \mathsf{D}V \rVert_{\mathsf{D}} \le \tfrac{2}{h}\cos\tfrac{\pi}{2N}\,\lVert V \rVert_h$.
:::

## 직관

줄을 간격 $h$로 늘어놓은 구슬로 바꾸어 생각합니다. 파동방정식은 구슬의 가속도가 두 이웃과 자기 높이의 차이에 비례한다고 말합니다. 시각도 간격 $k$로 끊으면 가속도는 이어진 세 시각의 높이로 잴 수 있습니다. 그러면 지금과 바로 앞의 높이에서 다음 높이가 바로 나옵니다.

쿠란트 수 $r = ck/h$는 한 걸음 동안 파동이 가는 거리 $ck$가 자리의 간격 $h$의 몇 배인지를 나타냅니다. $r = 1$이면 파동은 한 걸음에 꼭 한 칸을 갑니다. 이때 도약법의 식은 $U^{j+1}_i + U^{j-1}_i = U^j_{i+1} + U^j_{i-1}$이고, 이것은 [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 평행사변형 등식과 같은 식입니다. 그래서 (3)에는 해가 얼마나 매끄러운지에 관한 어림이 나오지 않습니다.

첫 걸음에는 앞 시각의 값이 없습니다. 시각 $-k$의 값 $U^{-1}$이 있다고 하고 $j = 0$에서도 도약법의 식과 $U^1 - U^{-1} = 2kG$가 성립한다고 하면, $U^{-1}$을 없앤 식이 정의에 적은 $U^1$입니다. $U^1 = F + kG$로 시작하면 첫 걸음의 어긋남에 $\tfrac{k^2}{2}\partial_t^2u$가 그대로 남지만, 정의의 식에서는 (2)에 의해 $k^3$과 $k^2h^2$의 상수배의 합 이하입니다.

(5)와 (6)은 뒤의 항목들이 쓰는 도구입니다. (5)의 (i)은 [[energy-of-the-wave-equation|파동방정식의 에너지]]를 다룰 때 쓴 부분적분의 격자판입니다. (6)은 $\delta^2$이 사인 벡터마다 수를 하나 곱하는 일이라고 말합니다. 그래서 도약법은 사인 계수 하나하나에 대한 세 항 점화식으로 나뉩니다.

## 성질의 증명

:::proof
**(1).** 오른쪽은 이미 정해진 값만 쓰고, $F$, $G$, $H^j$와 앞의 격자열에 대하여 선형이므로 $j$에 대한 귀납으로 앞의 두 문장을 얻는다. 셋째 문장은 도약법의 식에서 $U^{j+1}$과 $U^{j-1}$을 맞바꾸어 옮긴 것이다.

**(2).** $1 \le i \le N - 1$이라 하자. [[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]의 (1)의 (i)을 시각과 자리의 함수에 쓰면, (가)와 (나)에 의해
$$
\begin{aligned}
&\Bigl| \tfrac{1}{k^2}(v^{j+1}_i - 2v^j_i + v^{j-1}_i) \\
&\quad - \partial_t^2u(x_i, t_j) \Bigr| \le \tfrac{1}{12}M_tk^2, \\
&\Bigl| \tfrac{1}{h^2}(\delta^2v^j)_i - \partial_x^2u(x_i, t_j) \Bigr| \\
&\quad \le \tfrac{1}{12}M_xh^2
\end{aligned}
$$
이다. $r^2/k^2 = c^2/h^2$이고 (다)에 의해 $\partial_t^2u - c^2\partial_x^2u - H = 0$이므로 $\tau^j_i$의 어림이 나온다. $i = 0$, $N$에서는 $\tau^j_i = 0$이다.

첫 걸음에서는 (나)의 함수에 [[taylor-theorem|테일러 정리]]의 (4)를 $n = 2$로 쓰면
$$
\begin{aligned}
&\Bigl| v^1_i - F_i - kG_i \\
&\quad - \tfrac{k^2}{2}\partial_t^2u(x_i, 0) \Bigr| \le \tfrac{1}{6}M_3k^3
\end{aligned}
$$
이다. (다)에 의해 $\tfrac{k^2}{2}\partial_t^2u(x_i, 0) = \tfrac{k^2c^2}{2}\partial_x^2u(x_i, 0) + \tfrac{k^2}{2}H^0_i$이고, $\tfrac{r^2}{2}(\delta^2F)_i = \tfrac{k^2c^2}{2} \cdot \tfrac{1}{h^2}(\delta^2F)_i$와 $\tfrac{k^2c^2}{2}\partial_x^2u(x_i, 0)$의 차이는 위의 둘째 부등식에 의해 $\tfrac{k^2c^2}{2} \cdot \tfrac{1}{12}M_xh^2$ 이하이다. 둘을 더한다.

**(3).** $r = 1$이면 $ck = h$이므로 $x_i \pm ct_j = x_{i \pm j}$이다(모든 정수 $i$에서 $x_i = ih$로 둔다).

(i) 모든 정수 $i$와 $j \ge 0$에서 $a^j_i = \tfrac{1}{2}(\widetilde{f}(x_{i+j}) + \widetilde{f}(x_{i-j}))$로 두자. $\widetilde{f}$가 홀함수이고 $2\ell$-주기이므로 $a^j_0 = 0$이고 $\widetilde{f}(x_{N+j}) = \widetilde{f}(x_{j-N}) = -\widetilde{f}(x_{N-j})$에서 $a^j_N = 0$이다. $a^0_i = \widetilde{f}(x_i)$이고, $1 \le i \le N - 1$이면 $x_{i-1}$, $x_{i+1}$이 $[0, \ell]$에 들므로
$$
\begin{aligned}
a^1_i &= \tfrac{1}{2}(F_{i+1} + F_{i-1}) \\
&= F_i + \tfrac{1}{2}(\delta^2F)_i = U^1_i
\end{aligned}
$$
이다. 또 $j \ge 1$이면 $a^{j+1}_i + a^{j-1}_i$와 $a^j_{i+1} + a^j_{i-1}$은 둘 다 $\widetilde{f}(x_{i+j+1})$, $\widetilde{f}(x_{i-j-1})$, $\widetilde{f}(x_{i+j-1})$, $\widetilde{f}(x_{i-j+1})$의 합의 절반이다. 따라서 $a^{j+1}_i = a^j_{i+1} + a^j_{i-1} - a^{j-1}_i$이고, 이것은 $r = 1$인 도약법의 식이다. 귀납으로 $0 \le i \le N$에서 $U^j_i = a^j_i$이다. 처음 속도가 $0$인 줄의 해는 양 끝을 붙잡은 줄의 진동의 (3)에 의해 오른쪽 식의 값이다.

(ii) 양 끝을 붙잡은 줄의 진동의 (1)에 의해 $u$는 $\mathbb{R}^2$에서의 해 $\widehat{u}$로 넓혀진다. [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (5)를 $\widehat{u}$와 $s = k$에 쓰면 $ck = h$이므로 $1 \le i \le N - 1$에서 $v^{j+1}_i + v^{j-1}_i = v^j_{i+1} + v^j_{i-1}$이다. 이것을 옮겨 적은 것이 첫 문장이고, 둘째 문장은 귀납이다.

**(4).** $s'(0) = 0$이므로 테일러 정리의 (4)를 $n = 2$로 쓰면 $|s(h) - s(0) - \tfrac{h^2}{2}s''(0)| \le \tfrac{1}{6}Mh^3$이고, $s^{(3)}(0) = 0$일 때 $n = 3$으로 쓰면 왼쪽은 $\tfrac{1}{24}Mh^4$ 이하이다. $\tfrac{2}{h^2}$를 곱한다.

**(5).** (i) $1 \le i \le N - 1$에서 $(\delta^2V)_i = h((\mathsf{D}V)_i - (\mathsf{D}V)_{i-1})$이다. $W_0 = W_N = 0$이므로
$$
\begin{aligned}
&\sum_{i=1}^{N-1}(\delta^2V)_iW_i \\
&= h\sum_{i=0}^{N-1}(\mathsf{D}V)_iW_i \\
&\quad - h\sum_{i=0}^{N-1}(\mathsf{D}V)_iW_{i+1} \\
&= -h^2\sum_{i=0}^{N-1}(\mathsf{D}V)_i(\mathsf{D}W)_i
\end{aligned}
$$
이다. $h$를 곱하면 첫 등식이고, 오른쪽이 $V$와 $W$에 대하여 대칭이므로 둘째 등식도 성립한다.

(ii) $0 \le i \le N$이면 $V_i = h\sum_{l=0}^{i-1}(\mathsf{D}V)_l$이고 $-V_i = V_N - V_i = h\sum_{l=i}^{N-1}(\mathsf{D}V)_l$이다. 절댓값을 더하고 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (4)를 쓰면
$$
\begin{aligned}
2|V_i| &\le h\sum_{l=0}^{N-1}|(\mathsf{D}V)_l| \\
&\le h\sqrt{N}\Bigl( \sum_{l=0}^{N-1}(\mathsf{D}V)_l^2 \Bigr)^{1/2} \\
&= \sqrt{\ell}\,\lVert \mathsf{D}V \rVert_{\mathsf{D}}
\end{aligned}
$$
이다. 둘째 부등식은 이것과 (iii)의 첫 부등식에서 나온다.

(iii) $\lVert V \rVert_h^2 \le h(N - 1)|V|_\infty^2 \le \ell|V|_\infty^2$이고, $i$마다 $hV_i^2 \le \lVert V \rVert_h^2$이다.

**(6).** $\sin 0 = \sin(m\pi) = 0$이므로 $s^m$은 격자열이다. $0 < \tfrac{m\pi}{2N} < \tfrac{\pi}{2}$이고 $\sin y = \cos(\tfrac{\pi}{2} - y)$이며 코사인은 $[0, \pi]$에서 순감소이므로([[inverse-cosine|아크코사인]]의 (1)) $\sigma_m$은 $m$에 따라 순증가하고 $0$과 $1$ 사이에 있다. $\sigma_{N-1} = \sin(\tfrac{\pi}{2} - \tfrac{\pi}{2N}) = \cos\tfrac{\pi}{2N}$이다.

(i) [[trigonometric-addition-formulas|덧셈정리]]의 (1)–(3)에 의해
$$
\begin{aligned}
&s^m_{i+1} + s^m_{i-1} - 2s^m_i \\
&\quad = \Bigl( 2\cos\frac{m\pi}{N} - 2 \Bigr)s^m_i \\
&\quad = -4\sigma_m^2s^m_i
\end{aligned}
$$
이다.

(ii) $m \ne n$이면 (5)의 (i)과 이 항목의 (i)에 의해 $-4\sigma_m^2\langle s^m, s^n \rangle_h = \langle \delta^2s^m, s^n \rangle_h = \langle s^m, \delta^2s^n \rangle_h = -4\sigma_n^2\langle s^m, s^n \rangle_h$이고 $\sigma_m^2 \ne \sigma_n^2$이므로 $\langle s^m, s^n \rangle_h = 0$이다. $0 < \tfrac{m\pi}{N} < \pi$이므로 $s^m_1 > 0$이고 $s^m$은 영벡터가 아니다. $1 \le l \le N - 1$인 번호 $l$에서만 $1$이고 나머지는 $0$인 격자열 $N - 1$개가 $\mathcal{V}_N$의 기저이므로 [[dimension|차원]]은 $N - 1$이다. [[orthonormal-list|직교하는 열과 정규직교 열]]의 (4)로 $s^1, \dots, s^{N-1}$을 정규화한 것은 [[orthonormal-basis|정규직교 기저]]의 (1)에 의해 기저이고, 따라서 $s^1, \dots, s^{N-1}$도 기저이다. 노름의 식은 직교하는 열과 정규직교 열의 (3)이다.

(iii) (5)의 (i)과 이 항목의 (i), (ii)에 의해
$$
\begin{aligned}
&h^2\lVert \mathsf{D}V \rVert_{\mathsf{D}}^2 = -\langle \delta^2V, V \rangle_h \\
&\quad = \sum_{m=1}^{N-1}4\sigma_m^2\widehat{V}_m^2\lVert s^m \rVert_h^2 \\
&\quad \le 4\sigma_{N-1}^2\lVert V \rVert_h^2
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[다섯 점 격자에서 두 걸음]
$\ell = c = 1$, $N = 4$, $g = 0$이고 $F = (0, 1, 0, 0, 0)$이라 합시다.

- $r = 1$이면 $U^1 = F + \tfrac{1}{2}\delta^2F = (0, 0, \tfrac{1}{2}, 0, 0)$이고 $U^2 = (0, -\tfrac{1}{2}, 0, \tfrac{1}{2}, 0)$입니다. 봉우리가 반씩 나뉘어, 왼쪽으로 간 것은 끝에서 뒤집혀 돌아오고 오른쪽으로 간 것은 한 걸음에 한 칸씩 나아갑니다.
- $r = \tfrac{1}{2}$이면 $U^1 = (0, \tfrac{3}{4}, \tfrac{1}{8}, 0, 0)$이고 $U^2 = 2U^1 - F + \tfrac{1}{4}\delta^2U^1 = (0, \tfrac{5}{32}, \tfrac{3}{8}, \tfrac{1}{32}, 0)$입니다. 같은 시각 $t = \tfrac{1}{4}$의 $r = 1$의 값 $(0, 0, \tfrac{1}{2}, 0, 0)$과 비슷하지만 같지 않습니다.
:::

:::counterexample[쿠란트 수가 1 이지만 정확하지 않은 첫 걸음]
$r = 1$이어도 $g \ne 0$이면 $U^1$이 해의 값과 다를 수 있습니다. $\ell = \pi$, $c = 1$, $f = 0$, $g(x) = \sin x$이면 줄의 해는 $\sin x\sin t$입니다. 도약법의 첫 걸음은 $U^1_i = k\sin x_i$이고 해의 값은 $\sin k\,\sin x_i$입니다. $k > 0$이면 $\sin k < k$이므로 둘은 다릅니다. (3)의 (ii)가 첫 걸음 $U^1 = v^1$을 가정으로 두는 것은 이 때문입니다. 이 예에서는 어긋난 비율 $k/\sin k$가 그대로 남아 $U^j_i = \tfrac{k}{\sin k}\sin x_i\sin t_j$입니다.
:::

## 확인 질문

:::check[도약법이 정확히 재현하는 다항식: $u(x, t) = x(\ell - x)(1 + t)$이고 $H$를 방정식에 맞추어 정하면 오차는 얼마인가?]
$0$입니다. $\partial_t^2u = 0$, $\partial_x^2u = -2(1 + t)$이므로 $H = 2c^2(1 + t)$입니다. $x$에 대한 $4$계 도함수와 $t$에 대한 $3$계, $4$계 도함수가 모두 $0$이므로 (2)를 $M_x = M_t = M_3 = 0$으로 쓸 수 있고 $\tau^j = 0$, $\rho = 0$입니다. $v^j$가 도약법의 식과 첫 걸음을 모두 정확히 만족하므로 (1)에 의해 $U^j = v^j$입니다. $r$이 무엇이든 그렇습니다.
:::

:::check[$N = 3$일 때 사인 벡터 둘과 $\sigma_1$, $\sigma_2$는 무엇인가? 직교하는가?]
$s^1 = (0, \tfrac{\sqrt{3}}{2}, \tfrac{\sqrt{3}}{2}, 0)$, $s^2 = (0, \tfrac{\sqrt{3}}{2}, -\tfrac{\sqrt{3}}{2}, 0)$이고 $\sigma_1 = \sin\tfrac{\pi}{6} = \tfrac{1}{2}$, $\sigma_2 = \sin\tfrac{\pi}{3} = \tfrac{\sqrt{3}}{2}$입니다. $\langle s^1, s^2 \rangle_h = h(\tfrac{3}{4} - \tfrac{3}{4}) = 0$입니다. $\delta^2s^1$의 첫 안쪽 값은 $\tfrac{\sqrt{3}}{2} - \sqrt{3} = -\tfrac{\sqrt{3}}{2} = -4 \cdot \tfrac{1}{4} \cdot s^1_1$로 (6)의 (i)과 맞습니다.
:::
