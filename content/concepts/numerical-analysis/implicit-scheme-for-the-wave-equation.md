---
title: 파동방정식의 음함수 차분법
title_en: An Implicit Scheme for the Wave Equation
aliases: [파동방정식의 음함수법, 파동방정식의 평균 음함수 차분법, implicit scheme for the wave equation, implicit finite difference method for the wave equation, averaged implicit scheme]
kind: theorem
field: numerical-analysis
msc: ["65M06", "65M12"]
level: grad
summary: "자리의 차분을 이어진 세 시각의 평균으로 바꾼 차분법은 걸음마다 연립방정식을 풀어야 하지만 쿠란트 수의 크기와 관계없이 안정하고 오차가 간격의 제곱 정도이다. 양의 부분만으로 된 이산 에너지가 보존된다. 그 대신 파동의 속력은 도약법보다 부정확하고, r = 1 이어도 정확하지 않다."
requires: [leapfrog-scheme, convergence-of-the-leapfrog-scheme, numerical-dispersion, cfl-condition-is-necessary, absolute-value, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, inverse-cosine, norm-in-inner-product-space, triangle-inequality-for-norm, taylor-theorem, strictly-diagonally-dominant-matrix, integrals-of-real-rational-functions, derivative-and-monotonicity, derivative-rules, limit-of-a-function, finite-sum-of-reals, mean-value-theorem]
proof: full
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.1.4–2.1.5절, 식 (2.13)–(2.14), p.114–116"
    checked: original
    note: "가운데 차분과 처음 속도를 다루는 방식의 출처이다. 이 항목의 차분법은 그 식에서 자리의 차분을 세 시각의 평균으로 바꾼 것이다. 진술의 틀은 열방정식의 음함수 차분법과 도약법의 것을 맞춘 것이고, 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$, $\ell$, $N$, $h$, $k$, $r$과 격자열, $\delta^2$, $\mathsf{D}$, 노름, 사인 벡터, $\sigma_m$, $F$, $G$, 매끄러움 가정은 [[leapfrog-scheme|파동방정식의 도약법]]의 것이고 외력은 $0$이다. 격자열 $U^j$가
$$
\begin{aligned}
U^0 &= F, \\
U^1 - \frac{r^2}{4}\delta^2U^1 &= F + \frac{r^2}{4}\delta^2F + kG
\end{aligned}
$$
와 모든 $j \ge 1$에서
$$
\begin{aligned}
&U^{j+1} - 2U^j + U^{j-1} \\
&= \frac{r^2}{4}\delta^2\bigl( U^{j+1} + 2U^j + U^{j-1} \bigr)
\end{aligned}
$$
을 만족할 때, 이것을 이 항목의 **음함수 차분법**이라 한다.

1. (**풀린다**) $r > 0$이 무엇이든 이런 $U^0, U^1, \dots$는 하나뿐이다. 걸음마다 대각성분이 $1 + \tfrac{r^2}{2}$이고 그 양옆이 $-\tfrac{r^2}{4}$이며 나머지가 $0$인 $N - 1$차 정사각행렬의 연립일차방정식을 하나 푼다.
2. (**조건 없는 안정성**) $d^j = \tfrac{1}{k}(U^{j+1} - U^j)$, $\overline{U}^j = \tfrac{1}{2}(U^{j+1} + U^j)$로 두면
   $$
   \frac{1}{2}\lVert d^j \rVert_h^2 + \frac{c^2}{2}\lVert \mathsf{D}\overline{U}^j \rVert_{\mathsf{D}}^2
   $$
   은 모든 $j \ge 0$에서 같은 값이다. 또 $r > 0$이 무엇이든 모든 $J \ge 0$에서
   $$
   \lVert U^J \rVert_h \le \lVert F \rVert_h + t_J\lVert G \rVert_h
   $$
   이다.
3. (**오차**) $r > 0$이 무엇이든, $u$가 $H = 0$인 매끄러움 가정을 만족하고 $U^j$가 $u$의 처음 모양과 처음 속도에서 시작하며 $J \ge 1$, $t_J \le T$이면 $e^J_i = U^J_i - u(x_i, t_J)$는
   $$
   \begin{aligned}
   &\lVert e^J \rVert_h \\
   &\le \sqrt{\ell}\,\Bigl[ T\Bigl( \frac{5k^2M_3}{12} + \frac{c^2kh^2M_x}{24} \Bigr) \\
   &\quad + \frac{T^2}{2}\Bigl( \frac{k^2M_t}{3} + \frac{c^2h^2M_x}{12} \Bigr) \Bigr]
   \end{aligned}
   $$
   를 만족한다.
4. (**분산**) $0 < \varphi \le \pi$이고 $0 \le \vartheta < \pi$일 때, $U^j_i = \cos(i\varphi - j\vartheta)$가 모든 정수 $i$와 $j \ge 1$에서 $j \ge 1$의 식을 만족하는 것은 정확히
   $$
   \frac{\sin(\vartheta/2)}{\cos(\vartheta/2)} = r\sin\frac{\varphi}{2}
   $$
   일 때이고, 이런 $\vartheta$는 $2\arctan\bigl( r\sin\tfrac{\varphi}{2} \bigr)$ 하나이다. $0 < p \le \tfrac{\pi}{2}$에서 $p = \tfrac{\varphi}{2}$인 파동의 속력과 $c$의 비는
   $$
   q_I(r, p) = \frac{\arctan(r\sin p)}{rp}
   $$
   이다. 모든 $r > 0$에서 $q_I(r, p) < \tfrac{\sin p}{p} < 1$이고, $q_I(r, p)$는 $r$에 대하여 순감소이며 $r \to \infty$일 때 $0$으로 간다. $0 < r \le 1$이면 [[numerical-dispersion|도약법의 수치 분산]]의 비 $q(r, p)$에 대하여 $q_I(r, p) < q(r, p)$이다. 특히 $r = 1$이어도 비는 $1$이 아니다.
5. (한 걸음에 모든 곳이 바뀐다) $F = 0$이고 $G$가 안쪽의 한 번호에서만 양수이고 나머지에서 $0$이면, $1 \le i \le N - 1$인 모든 $i$에서 $U^1_i > 0$이다.
:::

:::english
The symbols $c, \ell, N, h, k, r$, grid sequences, $\delta^2$, $\mathsf{D}$, the norms, the sine vectors, $\sigma_m$, $F$, $G$ and the smoothness hypothesis are those of the leapfrog scheme for the wave equation, and the external force is $0$. If grid sequences $U^j$ satisfy $U^0 = F$, $U^1 - \tfrac{r^2}{4}\delta^2U^1 = F + \tfrac{r^2}{4}\delta^2F + kG$ and
$$
\begin{aligned}
&U^{j+1} - 2U^j + U^{j-1} \\
&= \frac{r^2}{4}\delta^2\bigl( U^{j+1} + 2U^j + U^{j-1} \bigr)
\end{aligned}
$$
for all $j \ge 1$, we call this the **implicit scheme** of this item.

1. (**Solvability**) For every $r > 0$ there is exactly one such sequence $U^0, U^1, \dots$. Each step solves one linear system whose square matrix of size $N - 1$ has diagonal entries $1 + \tfrac{r^2}{2}$, entries $-\tfrac{r^2}{4}$ next to the diagonal, and zeros elsewhere.
2. (**Unconditional stability**) With $d^j = \tfrac{1}{k}(U^{j+1} - U^j)$ and $\overline{U}^j = \tfrac{1}{2}(U^{j+1} + U^j)$ the quantity $\tfrac{1}{2}\lVert d^j \rVert_h^2 + \tfrac{c^2}{2}\lVert \mathsf{D}\overline{U}^j \rVert_{\mathsf{D}}^2$ has the same value for all $j \ge 0$. Moreover, for every $r > 0$ and all $J \ge 0$ we have $\lVert U^J \rVert_h \le \lVert F \rVert_h + t_J\lVert G \rVert_h$.
3. (**Error**) For every $r > 0$, if $u$ satisfies the smoothness hypothesis with $H = 0$, $U^j$ starts from the initial shape and initial velocity of $u$, and $J \ge 1$, $t_J \le T$, then $e^J_i = U^J_i - u(x_i, t_J)$ satisfies
   $$
   \begin{aligned}
   &\lVert e^J \rVert_h \\
   &\le \sqrt{\ell}\,\Bigl[ T\Bigl( \frac{5k^2M_3}{12} + \frac{c^2kh^2M_x}{24} \Bigr) \\
   &\quad + \frac{T^2}{2}\Bigl( \frac{k^2M_t}{3} + \frac{c^2h^2M_x}{12} \Bigr) \Bigr].
   \end{aligned}
   $$
4. (**Dispersion**) For $0 < \varphi \le \pi$ and $0 \le \vartheta < \pi$, the values $U^j_i = \cos(i\varphi - j\vartheta)$ satisfy the equation for $j \ge 1$ at all integers $i$ and all $j \ge 1$ exactly when $\tfrac{\sin(\vartheta/2)}{\cos(\vartheta/2)} = r\sin\tfrac{\varphi}{2}$, and the only such $\vartheta$ is $2\arctan\bigl( r\sin\tfrac{\varphi}{2} \bigr)$. For $0 < p \le \tfrac{\pi}{2}$ the ratio to $c$ of the speed of the wave with $p = \tfrac{\varphi}{2}$ is $q_I(r, p) = \tfrac{\arctan(r\sin p)}{rp}$. For all $r > 0$ we have $q_I(r, p) < \tfrac{\sin p}{p} < 1$; $q_I(r, p)$ is strictly decreasing in $r$ and tends to $0$ as $r \to \infty$. If $0 < r \le 1$, then $q_I(r, p) < q(r, p)$ for the ratio $q(r, p)$ of the leapfrog scheme. In particular the ratio is not $1$ even for $r = 1$.
5. (One step changes every point) If $F = 0$ and $G$ is positive at one interior index and $0$ at all others, then $U^1_i > 0$ for all $1 \le i \le N - 1$.
:::

## 직관

도약법에서는 지금의 모양이 힘을 정합니다. 시각의 간격이 길면 그 힘이 너무 오래 작용해 지나칩니다. 음함수 차분법은 앞, 지금, 다음 시각의 모양을 $\tfrac{1}{4}$, $\tfrac{1}{2}$, $\tfrac{1}{4}$로 섞어 힘을 정합니다. 다음 시각의 모양이 힘에 들어가 있으므로 지나치게 움직이면 되돌리는 힘도 함께 커집니다.

[[discrete-wave-energy|도약법의 이산 에너지]]는 서로 다른 시각의 기울기의 곱이 들어 있어 음수가 될 수 있었습니다. 여기서는 보존되는 양이 제곱의 합입니다. 그래서 $r$에 대한 조건 없이 크기가 막힙니다.

[[cfl-condition-is-necessary|CFL 조건의 필요성]]과 어긋나는 것은 아닙니다. 그 정리는 한 걸음에 이웃 한 칸만 보는 방법을 다룹니다. 이 방법은 연립방정식을 풀므로 (5)처럼 한 걸음에 모든 격자점을 봅니다.

안정하다는 것과 정확하다는 것은 다릅니다. $r$이 크면 (3)의 어림에서 $k^2 = r^2h^2/c^2$이 커지고, (4)에 의해 파동이 아주 느리게 움직입니다. 긴 걸음을 쓰면 계산이 터지지는 않지만 파동의 위치가 틀립니다.

## 증명

:::idea
사인 벡터로 나누면 이 방법도 도약법과 같은 꼴의 점화식이 됩니다. 이번에는 $\cos\theta_m = \tfrac{1 - \beta_m}{1 + \beta_m}$이어서 $r$이 무엇이든 $\theta_m$이 실수입니다.
:::

:::hint
$U^{j+1} + 2U^j + U^{j-1} = 2(\overline{U}^j + \overline{U}^{j-1})$이고 $U^{j+1} - U^{j-1} = 2(\overline{U}^j - \overline{U}^{j-1})$입니다.
:::

:::hint
(3)에서는 세 시각의 평균과 가운데 시각의 값의 차이를 $\partial_t^2u$의 둘째 차분으로 봅니다.
:::

:::hint
(5)에서는 $U^1$의 가장 작은 값을 봅니다.
:::

:::proof
**(1).** 첫 걸음의 식과 $j \ge 1$의 식은 안쪽 번호에서 $V - \tfrac{r^2}{4}\delta^2V = W$ 꼴이고 $V$가 구하는 격자열, $W$가 이미 정해진 격자열이다. $V_0 = V_N = 0$이므로 이것은 $(V_1, \dots, V_{N-1})$의 연립일차방정식이고 행렬은 적은 것이다. 한 행에서 대각성분이 아닌 성분의 절댓값의 합은 $\tfrac{r^2}{2}$ 이하이고 $1 + \tfrac{r^2}{2}$보다 작으므로 [[strictly-diagonally-dominant-matrix|강한 대각우세]]이고, 그 항목의 (2)에 의해 해가 정확히 하나 있다.

**(2).** $j \ge 1$의 식과 $U^{j+1} - U^{j-1}$의 내적을 잡는다. 도약법의 이산 에너지에서와 같이 $U^{j+1} - 2U^j + U^{j-1} = k(d^j - d^{j-1})$이고 $U^{j+1} - U^{j-1} = k(d^j + d^{j-1})$이므로 왼쪽은 $k^2(\lVert d^j \rVert_h^2 - \lVert d^{j-1} \rVert_h^2)$이다. 오른쪽은 도약법 항목의 (5)의 (i)에 의해
$$
\begin{aligned}
&r^2\bigl\langle \delta^2(\overline{U}^j + \overline{U}^{j-1}), \overline{U}^j - \overline{U}^{j-1} \bigr\rangle_h \\
&= -r^2h^2\bigl( \lVert \mathsf{D}\overline{U}^j \rVert_{\mathsf{D}}^2 - \lVert \mathsf{D}\overline{U}^{j-1} \rVert_{\mathsf{D}}^2 \bigr)
\end{aligned}
$$
이다. $r^2h^2 = c^2k^2$이므로 $2k^2$으로 나누면 첫 문장이 나온다.

$\beta_m = r^2\sigma_m^2 > 0$이라 하자. $\delta^2s^m = -4\sigma_m^2s^m$이므로 $m$번째 사인 계수 $y^j$는
$$
\begin{aligned}
&(1 + \beta_m)(y^{j+1} + y^{j-1}) \\
&\quad = 2(1 - \beta_m)y^j
\end{aligned}
$$
를 만족한다. $-1 < \tfrac{1 - \beta_m}{1 + \beta_m} < 1$이므로 $\cos\theta_m = \tfrac{1 - \beta_m}{1 + \beta_m}$인 $\theta_m \in (0, \pi)$가 있다([[inverse-cosine|아크코사인]]의 (2)). 첫 걸음에서는 $(1 + \beta_m)y^1 = (1 - \beta_m)\widehat{F}_m + k\widehat{G}_m$이므로 $y^1 = (\cos\theta_m)\widehat{F}_m + \tfrac{k}{1 + \beta_m}\widehat{G}_m$이다. [[convergence-of-the-leapfrog-scheme|도약법의 안정성과 수렴]]의 (1)과 덧셈정리에 의해 $J \ge 1$에서
$$
\begin{aligned}
y^J &= \cos(J\theta_m)\widehat{F}_m \\
&\quad + \frac{k}{1 + \beta_m} \cdot \frac{\sin(J\theta_m)}{\sin\theta_m}\,\widehat{G}_m
\end{aligned}
$$
이다. $\bigl| \tfrac{\sin(J\theta_m)}{\sin\theta_m} \bigr| \le J$이고 $1 + \beta_m > 1$이므로 사인 벡터의 직교성에서 둘째 문장이 나온다. $J = 0$이면 등호이다.

**(3).** $v^j_i = u(x_i, t_j)$로 두고 $j \ge 1$, $t_{j+1} \le T$에서
$$
\begin{aligned}
\tau^j &= \frac{1}{k^2}\Bigl( v^{j+1} - 2v^j + v^{j-1} \\
&\quad - \frac{r^2}{4}\delta^2(v^{j+1} + 2v^j + v^{j-1}) \Bigr)
\end{aligned}
$$
라 하자. $1 \le i \le N - 1$을 고정하고 $w(t) = \partial_t^2u(x_i, t) = c^2\partial_x^2u(x_i, t)$로 둔다. 도약법 항목의 (2)의 증명에서 쓴 두 어림에 의해 $k^{-2}(v^{j+1}_i - 2v^j_i + v^{j-1}_i)$와 $w(t_j)$의 차이는 $\tfrac{1}{12}k^2M_t$ 이하이고, $\tfrac{c^2}{h^2}(\delta^2v^l)_i$와 $w(t_l)$의 차이는 $\tfrac{1}{12}c^2h^2M_x$ 이하이다. $\tfrac{r^2}{k^2} = \tfrac{c^2}{h^2}$이므로 $\tau^j_i$와
$$
\begin{aligned}
&w(t_j) - \tfrac{1}{4}\bigl( w(t_{j+1}) \\
&\qquad + 2w(t_j) + w(t_{j-1}) \bigr) \\
&= -\tfrac{1}{4}\bigl( w(t_{j+1}) \\
&\qquad - 2w(t_j) + w(t_{j-1}) \bigr)
\end{aligned}
$$
의 차이는 $\tfrac{1}{12}(k^2M_t + c^2h^2M_x)$ 이하이다. $w$는 두 번 미분가능하고 $|w''| \le M_t$이므로 [[taylor-theorem|테일러 정리]]의 (4)를 $n = 1$로 두 번 쓰면 둘째 차분의 절댓값은 $k^2M_t$ 이하이다. 따라서
$$
|\tau^j|_\infty \le \frac{k^2M_t}{3} + \frac{c^2h^2M_x}{12}
$$
이다.

첫 걸음에서 $\rho = v^1 - v^0 - kG - \tfrac{r^2}{4}\delta^2(v^1 + v^0)$이라 하자. 테일러 정리의 (4)에 의해 $v^1_i - v^0_i - kG_i$와 $\tfrac{k^2}{2}w(0)$의 차이는 $\tfrac{1}{6}k^3M_3$ 이하이고, $\tfrac{r^2}{4}\delta^2(v^1 + v^0)_i$와 $\tfrac{k^2}{4}(w(k) + w(0))$의 차이는 $\tfrac{k^2}{4} \cdot \tfrac{1}{6}c^2h^2M_x$ 이하이다. $|w'| \le M_3$이므로 [[mean-value-theorem|평균값 정리]]에 의해 $\tfrac{k^2}{4}|w(k) - w(0)| \le \tfrac{1}{4}k^3M_3$이다. 모두 더하면
$$
|\rho|_\infty \le \frac{5}{12}k^3M_3 + \frac{c^2k^2h^2M_x}{24}
$$
이다.

$e^j = U^j - v^j$는 $e^0 = 0$, $e^1 - \tfrac{r^2}{4}\delta^2e^1 = -\rho$와, $j \ge 1$의 식의 오른쪽에 $-k^2\tau^j$를 더한 식을 만족한다. $m$번째 사인 계수로 쓰면 $y^0 = 0$, $y^1 = -\tfrac{\widehat{\rho}_m}{1 + \beta_m}$이고
$$
\begin{aligned}
&y^{j+1} - 2(\cos\theta_m)y^j + y^{j-1} \\
&\quad = -\frac{k^2\widehat{\tau^j}_m}{1 + \beta_m}
\end{aligned}
$$
이다. $1 + \beta_m > 1$이므로 도약법의 안정성과 수렴의 (2)의 증명과 같이
$$
\begin{aligned}
\lVert e^J \rVert_h &\le J\lVert \rho \rVert_h \\
&\quad + k^2\sum_{j=1}^{J-1}(J - j)\lVert \tau^j \rVert_h
\end{aligned}
$$
이고, $Jk \le T$와 $\lVert V \rVert_h \le \sqrt{\ell}\,|V|_\infty$를 쓰면 된다.

**(4).** $\cos(i\varphi - j\vartheta)$를 넣으면 덧셈정리에 의해 $j \ge 1$의 식은
$$
\begin{aligned}
&-4\Bigl( \sin\frac{\vartheta}{2} \Bigr)^2U^j_i \\
&= -4r^2\Bigl( \sin\frac{\varphi}{2} \Bigr)^2\Bigl( \cos\frac{\vartheta}{2} \Bigr)^2U^j_i
\end{aligned}
$$
이다($2\cos\vartheta + 2 = 4\bigl( \cos\tfrac{\vartheta}{2} \bigr)^2$을 썼다). 도약법의 수치 분산의 (1)의 증명에서 본 대로 $U^1_0$과 $U^2_0$은 동시에 $0$이 아니므로 계수가 같아야 한다. $0 \le \tfrac{\vartheta}{2} < \tfrac{\pi}{2}$에서 $\cos\tfrac{\vartheta}{2} > 0$이므로 적은 식이고, [[integrals-of-real-rational-functions|아크탄젠트]]의 정의에 의해 $\tfrac{\vartheta}{2} = \arctan\bigl( r\sin\tfrac{\varphi}{2} \bigr)$이다. 속력의 비는 수치 분산 항목에서와 같이 $\tfrac{\vartheta}{r\varphi} = \tfrac{\arctan(r\sin p)}{rp}$이다.

$y > 0$에서 $y - (1 + y^2)\arctan y$는 $0$에서 $0$이고 도함수가 $-2y\arctan y < 0$이므로 음수이다. $\tfrac{\arctan y}{y}$의 도함수는 $\tfrac{y - (1 + y^2)\arctan y}{y^2(1 + y^2)} < 0$이고, $y \to 0^+$일 때 $\arctan'(0) = 1$로 간다. 따라서 $\tfrac{\arctan y}{y}$는 순감소이고 $1$보다 작다. $y = r\sin p$로 두면 $q_I(r, p) = \tfrac{\arctan y}{y} \cdot \tfrac{\sin p}{p}$이므로 $r$에 대하여 순감소이고 $\tfrac{\sin p}{p}$보다 작다. $\tfrac{\sin p}{p} < 1$은 수치 분산의 (5)이고, $r \le 1$이면 $\tfrac{\sin p}{p} < q(r, p)$이다($r < 1$이면 그 항목의 (4), $r = 1$이면 $q(1, p) = 1$). $\arctan$의 값이 $\tfrac{\pi}{2}$보다 작으므로 $q_I(r, p) < \tfrac{\pi}{2rp}$이고 $r \to \infty$일 때 $0$으로 간다.

**(5).** $F = 0$이므로 $1 \le i \le N - 1$에서
$$
\begin{aligned}
&\Bigl( 1 + \frac{r^2}{2} \Bigr)U^1_i \\
&= \frac{r^2}{4}\bigl( U^1_{i-1} + U^1_{i+1} \bigr) + kG_i
\end{aligned}
$$
이다. 안쪽의 값 가운데 가장 작은 것 $U^1_i$가 $0$ 이하라고 하자. $U^1_0 = U^1_N = 0$이므로 $U^1_{i \pm 1} \ge U^1_i$이고, 오른쪽은 $\tfrac{r^2}{2}U^1_i$ 이상이므로 $U^1_i \ge 0$이다. 따라서 $U^1_i = 0$이고 모든 값이 $0$ 이상이다. 그러면 위 식의 오른쪽의 항이 모두 $0$이어야 하므로 $G_i = 0$이고 $U^1_{i-1} = U^1_{i+1} = 0$이다. 이것을 이웃한 안쪽 번호에 되풀이하면 안쪽의 모든 번호에서 $G = 0$이 되어 가정에 어긋난다.
:::

## 예시와 반례

:::example[도약법이 쓸 수 없는 걸음]
$\ell = c = 1$, $f(x) = \sin(\pi x) + \tfrac{1}{2}\sin(3\pi x)$, $g = 0$일 때 $t = 1.2$에서의 $\lVert e^J \rVert_h$입니다.

| $N$ | $r = 1$ | $r = 2$ |
|---|---|---|
| $20$ | $1.05 \times 10^{-1}$ | $2.83 \times 10^{-1}$ |
| $40$ | $2.65 \times 10^{-2}$ | $7.87 \times 10^{-2}$ |
| $80$ | $6.61 \times 10^{-3}$ | $1.98 \times 10^{-2}$ |
| $160$ | $1.65 \times 10^{-3}$ | $4.95 \times 10^{-3}$ |

$r = 2$에서도 커지지 않고 $N$을 두 배로 할 때마다 오차가 약 $\tfrac{1}{4}$이 됩니다. 그러나 같은 처음 값을 $r = 0.8$인 도약법으로 계산하면 $N = 20$에서 오차가 $1.3 \times 10^{-2}$입니다. 걸음마다 연립방정식을 풀면서도 도약법보다 부정확합니다.
:::

:::counterexample[안정하지만 쓸모없는 긴 걸음]
$r = 2$이면 $\varphi = \tfrac{\pi}{4}, \tfrac{\pi}{2}, \pi$인 파동의 속력의 비가 $0.8318$, $0.6082$, $0.3524$입니다. 한 파장에 $8$칸을 둔 파동도 여섯 파장을 갈 시간에 약 한 파장이 뒤처집니다. (2)는 값이 커지지 않는다는 것만 말하고, 파동이 제때 도착한다는 것은 말하지 않습니다.
:::

## 확인 질문

:::check[$N = 2$이면 음함수 차분법의 한 걸음은 어떤 식인가? $r$이 아주 크면 어떻게 되는가?]
안쪽 번호가 $i = 1$ 하나이므로 $y^j = U^j_1$로 쓰면 $\bigl( 1 + \tfrac{r^2}{2} \bigr)(y^{j+1} + y^{j-1}) = 2\bigl( 1 - \tfrac{r^2}{2} \bigr)y^j$입니다. $r$이 크면 계수의 비 $\tfrac{1 - r^2/2}{1 + r^2/2}$이 $-1$에 가까워져 $y^{j+1} \approx -2y^j - y^{j-1}$이 됩니다. 처음 속도가 $0$이면 값이 걸음마다 부호를 바꾸며 천천히 변하고, 절댓값은 $|y^0|$을 넘지 않습니다.
:::

:::check[보존되는 양에 음수가 될 수 있는 항이 없다는 것이 왜 중요한가?]
합이 일정하고 두 항이 모두 $0$ 이상이면 항마다 처음의 합을 넘지 못합니다. 그래서 $\lVert d^j \rVert_h$와 $\lVert \mathsf{D}\overline{U}^j \rVert_{\mathsf{D}}$가 모든 $j$에서 $r$과 관계없는 방식으로 막힙니다. 도약법에서는 같은 결론을 얻는 데 $r < 1$이 필요했습니다.
:::
