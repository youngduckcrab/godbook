---
title: θ-방법의 오차
title_en: Convergence of the Theta Scheme
aliases: [θ-방법의 수렴, 크랭크–니컬슨 차분법의 오차, 절단오차와 안정성, 안정하고 일관하면 수렴한다, truncation error, convergence of the Crank-Nicolson scheme, stability and consistency imply convergence]
kind: theorem
field: numerical-analysis
msc: ["65M06", "65M12", "65M15"]
level: grad
summary: "θ-방법에 참해를 넣었을 때 남는 절단오차를 도함수의 상한으로 어림하고, 안정성과 합쳐 오차의 상한을 얻는다. 크랭크–니컬슨 차분법은 격자비의 제한 없이 두 간격의 제곱에 비례하는 오차를 가진다. 안정하고 일관한 방법은 수렴한다는 일반꼴도 증명한다."
requires: [theta-scheme-for-the-heat-equation, explicit-scheme-for-the-heat-equation, mean-value-theorem, derivative-and-monotonicity, norm-in-inner-product-space, normed-space, finite-sum-of-reals, mathematical-induction]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Uniform Theory, finite_diff.tex:1622–1700; ℓ² Theory, finite_diff.tex:2162–2173; Crank-Nicolson Scheme, finite_diff.tex:3733–3863, 3954–4093"
    checked: original
    note: "출처는 안정하고 일관하면 수렴한다는 정리를 최댓값과 제곱합의 두 노름에서 적고(제곱합의 것은 증명을 다른 책에 맡긴다), 크랭크–니컬슨 차분법의 절단오차를 두 간격의 제곱으로 누른 뒤 수렴을 따로 증명한다. 절단오차를 걸음마다 더해 제곱합으로 잰 오차를 누르는 (3)의 증명은 그 증명과 같은 길이다. (4)는 그 일반 정리를 상수가 보이게 적은 것이다. 일반 θ 의 절단오차의 상수와 (1)–(3)의 증명은 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "3.2.4절 pp.270–271; 3.3.10절 pp.288–289; B.3.3절 pp.503–504; B.6.1절 pp.528–530"
    checked: original
    note: "θ 의 무게로 세 방법을 묶은 식과, 작은 간격에서 세 방법의 정확도를 견주는 글이 있다. B.3.3절은 상미분방정식에서 θ 의 무게를 쓴 방법의 절단오차를, B.6.1절은 열방정식에서 전진 오일러와 크랭크–니컬슨의 절단오차를 나머지의 차수로 구한다. (1)은 같은 양을 상수가 드러난 부등식으로 적은 것이다."
  - ref: jakobsen-introduction-to-pdes
    loc: "5.1 The finite difference method for the heat equation (pp.25–26)"
    checked: original
    note: "출처는 가운데가 뾰족한 삼각형 모양의 초깃값에서 양함수 차분법의 값을 급수로 구한 해와 그림으로 견준다. 반례 '모서리가 있는 초깃값'과 같은 초깃값이다(구간의 길이와 높이는 다르다)."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J$, $k$, $h = \pi/J$, $r = k/h^2$, $(x_j, t_m)$, $\theta$, $\mathsf{L}_\theta$, θ-방법과 노름 $\lVert \cdot \rVert$는 [[theta-scheme-for-the-heat-equation|열방정식의 θ-방법]]의 것이다. $T$는 양수, $m_1$은 $t_{m_1} \le T$인 자연수, $M_2$, $M_3$, $M_4$는 $0$ 이상인 실수이다. 함수 $u : [0, \pi] \times [0, T] \to \mathbb{R}$와 $F : [0, \pi] \times [0, T] \to \mathbb{R}$가 다음을 만족한다고 하자.

- (가) 각 $t \in [0, T]$에서 함수 $u(\cdot, t)$는 $[0, \pi]$에서 네 번 미분가능하고 네 번째 도함수의 절댓값은 $M_4$ 이하이다.
- (나) $0 < x < \pi$인 각 $x$에서 함수 $u(x, \cdot)$는 $[0, T]$에서 세 번 미분가능하고, 두 번째와 세 번째 도함수의 절댓값은 각각 $M_2$, $M_3$ 이하이다.
- (다) $0 < x < \pi$, $0 \le t \le T$에서 $u(x, \cdot)$의 $t$에서의 도함수는 $u(\cdot, t)$의 $x$에서의 두 번째 도함수와 $F(x, t)$의 합이다.
- (라) 모든 $t \in [0, T]$에서 $u(0, t) = u(\pi, t) = 0$이다.

$1 \le j \le J - 1$, $0 \le m < m_1$에서
$$
\begin{aligned}
F_{j,m} &= \theta F(x_j, t_{m+1}) \\
&\quad + (1 - \theta)F(x_j, t_m)
\end{aligned}
$$
으로 두고, $W$는 $u(\cdot, 0)$에서 시작하고 열원이 $F_{j,m}$인 θ-방법의 $m_1$까지의 값, $e_{j,m} = W_{j,m} - u(x_j, t_m)$이라 하자. 또
$$
\tau = \Bigl| \theta - \frac{1}{2} \Bigr|kM_2 + \frac{k^2M_3}{12} + \frac{h^2M_4}{12}
$$
으로 둔다. 다음이 성립한다.

1. (절단오차) $(j, m)$에서의 값이 $u(x_j, t_m)$인 격자함수를 $\widehat{u}$라 하면, $1 \le j \le J - 1$, $0 \le m < m_1$에서
   $$
   \bigl| (\mathsf{L}_\theta\widehat{u})_{j,m} - F_{j,m} \bigr| \le \tau
   $$
   이다.
2. (최댓값으로 잰 오차) $2r(1 - \theta) \le 1$이면 모든 $j$와 $m \le m_1$에서 $|e_{j,m}| \le t_m\tau$이다.
3. (제곱합으로 잰 오차) $2r(1 - 2\theta) \le 1$이면 모든 $m \le m_1$에서
   $$
   \Bigl( h\sum_{j=1}^{J-1}e_{j,m}^2 \Bigr)^{1/2} \le \sqrt{\pi}\,t_m\tau
   $$
   이고, 모든 $j$에서 $|e_{j,m}| \le \sqrt{J}\,t_m\tau$이다. 특히 $\theta = \tfrac{1}{2}$이면 $r$이 무엇이든
   $$
   \begin{aligned}
   &\Bigl( h\sum_{j=1}^{J-1}e_{j,m}^2 \Bigr)^{1/2} \\
   &\quad \le \sqrt{\pi}\,t_m\,\frac{k^2M_3 + h^2M_4}{12}
   \end{aligned}
   $$
   이다.
4. (안정하고 일관하면 수렴한다) $X$가 [[normed-space|노름]] $\lVert \cdot \rVert_X$를 가진 실수 또는 복소수 위의 벡터공간, $B : X \to X$가 선형사상이고, $K \ge 0$, $\varepsilon \ge 0$이며 $m_1$은 자연수라 하자. $0 \le m \le m_1$인 모든 $m$과 모든 $w \in X$에서 $\lVert B^mw \rVert_X \le K\lVert w \rVert_X$라 하자(안정성). $X$의 원소 $U^m$, $v^m$($0 \le m \le m_1$)과 $\varphi^m$($0 \le m < m_1$)이 $U^{m+1} = BU^m + k\varphi^m$과
   $$
   \lVert v^{m+1} - Bv^m - k\varphi^m \rVert_X \le k\varepsilon
   $$
   을 만족하면(일관성), $0 \le m \le m_1$에서
   $$
   \begin{aligned}
   &\lVert U^m - v^m \rVert_X \\
   &\quad \le K\lVert U^0 - v^0 \rVert_X + Kt_m\varepsilon
   \end{aligned}
   $$
   이다.
5. (어림이 쓸모 있는 범위) (1)–(3)은 (가)와 (나)를 만족하는 실수 $M_2$, $M_3$, $M_4$가 있을 때에만 오차의 상한을 준다. $(0, \pi)$의 어떤 $x$에서 $u(x, \cdot)$가 $0$에서 미분가능하지 않으면 (나)가 성립하지 않으므로 이 정리로는 아무것도 얻지 못한다.
:::

:::english
The symbols $J$, $k$, $h = \pi/J$, $r = k/h^2$, $(x_j, t_m)$, $\theta$, $\mathsf{L}_\theta$, the theta scheme and the norm $\lVert \cdot \rVert$ are those of the entry on the theta scheme. Let $T$ be positive, $m_1$ a natural number with $t_{m_1} \le T$, and $M_2$, $M_3$, $M_4$ nonnegative numbers. Suppose the functions $u : [0, \pi] \times [0, T] \to \mathbb{R}$ and $F : [0, \pi] \times [0, T] \to \mathbb{R}$ satisfy the following.

- (a) For each $t \in [0, T]$ the function $u(\cdot, t)$ is four times differentiable on $[0, \pi]$ and its fourth derivative is at most $M_4$ in absolute value.
- (b) For each $x$ with $0 < x < \pi$ the function $u(x, \cdot)$ is three times differentiable on $[0, T]$, and its second and third derivatives are at most $M_2$ and $M_3$ in absolute value.
- (c) For $0 < x < \pi$, $0 \le t \le T$, the derivative of $u(x, \cdot)$ at $t$ is the sum of the second derivative of $u(\cdot, t)$ at $x$ and $F(x, t)$.
- (d) $u(0, t) = u(\pi, t) = 0$ for all $t \in [0, T]$.

For $1 \le j \le J - 1$, $0 \le m < m_1$ put
$$
\begin{aligned}
F_{j,m} &= \theta F(x_j, t_{m+1}) \\
&\quad + (1 - \theta)F(x_j, t_m),
\end{aligned}
$$
let $W$ be the values up to $m_1$ of the theta scheme starting from $u(\cdot, 0)$ with source $F_{j,m}$, and let $e_{j,m} = W_{j,m} - u(x_j, t_m)$. Put
$$
\tau = \Bigl| \theta - \frac{1}{2} \Bigr|kM_2 + \frac{k^2M_3}{12} + \frac{h^2M_4}{12}.
$$
The following hold.

1. (Truncation error) If $\widehat{u}$ is the grid function with value $u(x_j, t_m)$ at $(j, m)$, then for $1 \le j \le J - 1$, $0 \le m < m_1$
   $$
   \bigl| (\mathsf{L}_\theta\widehat{u})_{j,m} - F_{j,m} \bigr| \le \tau.
   $$
2. (Error in the maximum norm) If $2r(1 - \theta) \le 1$, then $|e_{j,m}| \le t_m\tau$ for all $j$ and all $m \le m_1$.
3. (Error in the sum of squares) If $2r(1 - 2\theta) \le 1$, then for all $m \le m_1$
   $$
   \Bigl( h\sum_{j=1}^{J-1}e_{j,m}^2 \Bigr)^{1/2} \le \sqrt{\pi}\,t_m\tau,
   $$
   and $|e_{j,m}| \le \sqrt{J}\,t_m\tau$ for all $j$. In particular, if $\theta = \tfrac{1}{2}$, then whatever $r$ is,
   $$
   \begin{aligned}
   &\Bigl( h\sum_{j=1}^{J-1}e_{j,m}^2 \Bigr)^{1/2} \\
   &\quad \le \sqrt{\pi}\,t_m\,\frac{k^2M_3 + h^2M_4}{12}.
   \end{aligned}
   $$
4. (Stability and consistency imply convergence) Let $X$ be a real or complex vector space with a norm $\lVert \cdot \rVert_X$, $B : X \to X$ a linear map, $K \ge 0$, $\varepsilon \ge 0$, and $m_1$ a natural number. Suppose $\lVert B^mw \rVert_X \le K\lVert w \rVert_X$ for all $m$ with $0 \le m \le m_1$ and all $w \in X$ (stability). If elements $U^m$, $v^m$ ($0 \le m \le m_1$) and $\varphi^m$ ($0 \le m < m_1$) of $X$ satisfy $U^{m+1} = BU^m + k\varphi^m$ and
   $$
   \lVert v^{m+1} - Bv^m - k\varphi^m \rVert_X \le k\varepsilon
   $$
   (consistency), then for $0 \le m \le m_1$
   $$
   \begin{aligned}
   &\lVert U^m - v^m \rVert_X \\
   &\quad \le K\lVert U^0 - v^0 \rVert_X + Kt_m\varepsilon.
   \end{aligned}
   $$
5. (Where the estimate is useful) Parts (1)–(3) bound the error only when there are real numbers $M_2$, $M_3$, $M_4$ satisfying (a) and (b). If $u(x, \cdot)$ is not differentiable at $0$ for some $x$ in $(0, \pi)$, then (b) fails and this theorem gives nothing.
:::

## 직관

먼 길을 나침반 하나로 걷는다고 합시다. 한 걸음마다 방향이 조금씩 틀립니다. 도착했을 때 얼마나 벗어나는지는 두 가지가 정합니다. 걸음마다 새로 생기는 어긋남이 얼마인가, 그리고 이미 생긴 어긋남이 뒤의 걸음에서 커지는가입니다. 앞의 것이 절단오차이고 뒤의 것이 안정성입니다.

(1)은 앞의 것을 셉니다. 참해를 방법의 식에 그대로 넣으면 딱 맞지 않고 조금 남습니다. 이 나머지에서 시각의 간격 $k$의 일차항에는 $\theta - \tfrac{1}{2}$이 붙습니다. 무게를 정확히 반씩 나누면 일차항이 없어지고 $k^2$부터 남습니다. 앞뒤 시각의 기울기를 평균한 값이 두 시각 사이의 평균 기울기에 훨씬 가깝기 때문입니다.

(2)와 (3)은 [[theta-scheme-for-the-heat-equation|θ-방법의 두 안정성]]을 각각 씁니다. 안정하면 한 걸음에 생긴 어긋남 $k\tau$는 뒤에서 커지지 않고, $m$걸음 동안 모두 더해도 $mk\tau = t_m\tau$입니다. (4)는 같은 셈을 열방정식과 상관없는 꼴로 적은 것입니다.

(5)는 이 정리의 한계입니다. $\tau$에는 해의 높은 도함수의 크기가 들어 있습니다. 초깃값에 모서리가 있으면 시각 $0$ 근처에서 그 크기가 한없이 커집니다. 그때 방법이 틀린다는 뜻은 아닙니다. 이 정리가 말해 주지 않는다는 뜻입니다.

## 증명

:::idea
절단오차는 시각의 부분과 자리의 부분으로 나눈다. 시각의 부분에서는 새 도함수와 앞 도함수의 가중평균을 반씩의 평균과 나머지로 적는다. 오차 $e$는 같은 θ-방법을 만족하되 열원이 절단오차인 격자함수이므로 안정성을 바로 쓴다.
:::

:::hint
$q$가 새 도함수, $p$가 앞 도함수이면 $\theta q + (1 - \theta)p = \tfrac{1}{2}(p + q) + (\theta - \tfrac{1}{2})(q - p)$이다.
:::

:::hint
가운데 $c$에서 양쪽으로 $y$만큼 간 구간을 생각하고, $s(c + y) - s(c - y) - y(s'(c + y) + s'(c - y))$를 $y$로 미분해 보라.
:::

:::proof
**사다리꼴의 어림.** $s$가 $[t, t + k]$에서 세 번 미분가능하고 $|s'''| \le M_3$이면
$$
\begin{aligned}
&\Bigl| \frac{s(t + k) - s(t)}{k} \\
&\quad - \frac{s'(t) + s'(t + k)}{2} \Bigr| \le \frac{k^2M_3}{12}
\end{aligned}
$$
임을 보인다. $c = t + \tfrac{k}{2}$이고 $0 \le y \le \tfrac{k}{2}$에서
$$
\begin{aligned}
E(y) &= s(c + y) - s(c - y) \\
&\quad - y\bigl( s'(c + y) + s'(c - y) \bigr)
\end{aligned}
$$
로 두자. $E(0) = 0$이고 $E'(y) = -y\bigl( s''(c + y) - s''(c - y) \bigr)$이다. [[mean-value-theorem|평균값 정리]]에 의해 $|E'(y)| \le 2M_3y^2$이므로 함수 $\tfrac{2}{3}M_3y^3 - E(y)$와 $\tfrac{2}{3}M_3y^3 + E(y)$의 도함수는 $0$ 이상이고, [[derivative-and-monotonicity|이 두 함수는 단조증가]]한다. 둘 다 $0$에서 $0$이므로 $|E(\tfrac{k}{2})| \le \tfrac{2}{3}M_3\tfrac{k^3}{8} = \tfrac{k^3M_3}{12}$이다. $k$로 나눈다.

**(1).** $x = x_j$, $s = u(x, \cdot)$, $p = s'(t_m)$, $q = s'(t_{m+1})$로 둔다. $u(\cdot, t_m)$, $u(\cdot, t_{m+1})$의 $x$에서의 두 번째 도함수를 $p_2$, $q_2$라 하면 (다)에 의해 $p = p_2 + F(x, t_m)$, $q = q_2 + F(x, t_{m+1})$이다. 따라서
$$
\begin{aligned}
&(\mathsf{L}_\theta\widehat{u})_{j,m} - F_{j,m} \\
&= \frac{s(t_{m+1}) - s(t_m)}{k} \\
&\quad - \bigl( \theta q + (1 - \theta)p \bigr) \\
&\quad + \theta\Bigl( q_2 - \frac{\delta^2\widehat{u}_{j,m+1}}{h^2} \Bigr) \\
&\quad + (1 - \theta)\Bigl( p_2 - \frac{\delta^2\widehat{u}_{j,m}}{h^2} \Bigr)
\end{aligned}
$$
이다. 마지막 두 줄의 합의 절댓값은 (가)와 [[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]의 (1)의 (i)에 의해 $\tfrac{h^2M_4}{12}$ 이하이다. 앞의 두 줄의 합은
$$
\begin{aligned}
&\frac{s(t_{m+1}) - s(t_m)}{k} - \frac{p + q}{2} \\
&\quad - \Bigl( \theta - \frac{1}{2} \Bigr)(q - p)
\end{aligned}
$$
이고, 사다리꼴의 어림과 평균값 정리의 $|q - p| \le kM_2$에 의해 그 절댓값은 $\tfrac{k^2M_3}{12} + |\theta - \tfrac{1}{2}|kM_2$ 이하이다.

**(2).** $\mathsf{L}_\theta$는 선형이므로 $\mathsf{L}_\theta e = F_{j,m} - (\mathsf{L}_\theta\widehat{u})_{j,m}$이고 (1)에 의해 그 절댓값은 $\tau$ 이하이다. $e$의 가장자리 값은 처음 시각에서 $0$이고 (라)에 의해 양 끝에서 $0$이다. [[theta-scheme-for-the-heat-equation|열방정식의 θ-방법]]의 (2)의 (i)에서 $\beta = 0$, $G = \tau$로 둔다.

**(3).** $e$는 $0$에서 시작하고 열원이 $\rho_{j,m} = F_{j,m} - (\mathsf{L}_\theta\widehat{u})_{j,m}$인 θ-방법의 값이다. $\lVert \rho_{(m)} \rVert \le \sqrt{J - 1}\,\tau$이므로 같은 항목의 (3)의 (iii)에 의해
$$
\lVert e_{(m)} \rVert \le km\sqrt{J - 1}\,\tau
$$
이다. 양쪽에 $\sqrt{h}$를 곱하고 $h(J - 1) \le \pi$를 쓰면 첫 부등식이다. $|e_{j,m}| \le \lVert e_{(m)} \rVert$이고 $J - 1 \le J$이므로 둘째 부등식도 나온다. $\theta = \tfrac{1}{2}$이면 $2r(1 - 2\theta) = 0 \le 1$이고 $\tau$의 첫 항이 $0$이다.

**(4).** $\rho^m = v^{m+1} - Bv^m - k\varphi^m$으로 두면 $U^{m+1} - v^{m+1} = B(U^m - v^m) - \rho^m$이다. $m$에 대한 귀납으로
$$
\begin{aligned}
&U^m - v^m = B^m(U^0 - v^0) \\
&\quad - \sum_{l=0}^{m-1}B^{m-1-l}\rho^l
\end{aligned}
$$
이다($m = 0$이면 합은 $0$이다). 지수가 모두 $m_1$ 이하이므로 안정성에 의해 오른쪽의 노름은 $K\lVert U^0 - v^0 \rVert_X + mKk\varepsilon$ 이하이다.

**(5).** 세 번 미분가능한 함수는 미분가능하므로 (나)의 정의에서 바로 나온다.
:::

## 예시와 반례

:::example[사인파 하나에서 상한과 실제 오차]
$u(x, t) = \exp(-t)\sin x$, $F = 0$이면 $M_2 = M_3 = M_4 = 1$로 둘 수 있습니다. $\theta = \tfrac{1}{2}$, $k = 1/J$로 $t = 1$까지 갑니다. 격자비는 $r = J/\pi^2$이라 격자를 잘게 할수록 커집니다.

| $J$ | $r$ | 제곱합으로 잰 오차 | (3)의 상한 |
|---|---|---|---|
| $10$ | $1.01$ | $3.42 \times 10^{-3}$ | $1.61 \times 10^{-2}$ |
| $20$ | $2.03$ | $8.53 \times 10^{-4}$ | $4.01 \times 10^{-3}$ |
| $40$ | $4.05$ | $2.13 \times 10^{-4}$ | $1.00 \times 10^{-3}$ |

$J$를 두 배로 할 때마다 오차와 상한이 모두 약 $4$분의 $1$이 됩니다. 실제 오차는 상한의 약 $5$분의 $1$입니다. 상한을 셈할 때는 걸음마다 생기는 어긋남을 모두 가장 큰 값으로 보았고, 이미 생긴 어긋남이 뒤의 걸음에서 줄어드는 것도 세지 않았기 때문입니다.
:::

:::example[걸음을 얼마나 줄여야 하는가]
같은 $u$에서 $T = 1$이고 오차의 상한을 $10^{-4}$ 근처로 맞추려 합니다. $h^2/12 \le 5 \times 10^{-5}$이려면 $h \le 0.0245$, 곧 $J \ge 129$입니다. 그때 $\theta = \tfrac{1}{2}$이면 $k^2/12 \le 5 \times 10^{-5}$에서 $k \le 0.0244$이므로 $41$걸음이면 됩니다. $\theta = 1$이면 $k/2 + k^2/12 \le 5 \times 10^{-5}$에서 $k$가 약 $10^{-4}$이라 약 만 걸음이 필요합니다. $\theta = 0$이면 안정성의 조건 $k \le h^2/2$만으로 $k$가 약 $3 \times 10^{-4}$ 이하이고, 정확도의 조건 때문에 역시 약 만 걸음입니다.
:::

:::counterexample[모서리가 있는 초깃값]
$f(x)$가 $x \le \tfrac{\pi}{2}$에서 $x$, 그 뒤에서 $\pi - x$라 합시다. $f$는 $\tfrac{\pi}{2}$에서 미분가능하지 않으므로 $t = 0$에서 (가)가 성립하지 않습니다. 정리는 오차에 대해 아무 말도 하지 않습니다. 그래도 $t = 0.5$, $k = 0.5/J$로 계산해 급수로 구한 값과 견주면 최대 오차는 다음과 같습니다.

| $J$ | $\theta = \tfrac{1}{2}$ | $\theta = 1$ |
|---|---|---|
| $10$ | $1.01 \times 10^{-2}$ | $2.21 \times 10^{-2}$ |
| $20$ | $2.50 \times 10^{-3}$ | $8.24 \times 10^{-3}$ |
| $40$ | $6.24 \times 10^{-4}$ | $3.46 \times 10^{-3}$ |

오차가 줄어드는 것이 보이지만 이것은 계산의 결과이고 위의 정리가 보장한 것이 아닙니다.
:::

:::counterexample[일관하지만 안정하지 않은 방법]
$\theta = 0$이고 $r = 1$로 고정한다고 합시다. $u(x, t) = \exp(-t)\sin x$에서 (1)의 $\tau$는 $k = h^2$이므로 $h^2$에 비례해 $0$으로 갑니다. 곧 방법의 식은 참해와 잘 맞습니다. 그러나 $2r(1 - 2\theta) = 2 > 1$이므로 [[theta-scheme-for-the-heat-equation|열방정식의 θ-방법]]의 (3)의 (iv)에 의해, $J$가 충분히 크면 초깃값에 섞인 아주 작은 $\sin((J - 1)x)$ 성분이 걸음마다 일정한 배수 넘게 커집니다. 작은 절단오차만으로는 수렴을 말할 수 없습니다.
:::

## 확인 질문

:::check[$\theta = \tfrac{1}{2} + k$로 두면, $2r(1 - \theta) \le 1$인 격자에서 오차는 어떤 크기인가? $k \le \tfrac{1}{2}$이라 하자.]
$|\theta - \tfrac{1}{2}|kM_2 = k^2M_2$이므로 $\tau = k^2M_2 + \tfrac{k^2M_3}{12} + \tfrac{h^2M_4}{12}$입니다. 여전히 $k^2$과 $h^2$에 비례하는 크기입니다. 무게를 반보다 조금 크게 잡아도 간격에 맞추어 줄이면 정확도의 차수를 잃지 않습니다.
:::

:::check[$J$를 두 배로 하고 시각의 간격도 반으로 줄였다. $\theta = 1$일 때 오차의 상한은 대략 몇 분의 1이 되는가?]
$k$의 일차항이 남으므로 간격이 충분히 작으면 약 $2$분의 $1$입니다. $h^2$의 항은 $4$분의 $1$이 되지만 작은 간격에서는 $\tfrac{1}{2}kM_2$가 더 큽니다($M_2 > 0$일 때). $\theta = 1$에서 $4$분의 $1$을 얻으려면 $k$를 $4$분의 $1$로 줄여야 합니다.
:::
