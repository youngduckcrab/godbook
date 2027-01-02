---
title: 도약법의 안정성과 수렴
title_en: Stability and Convergence of the Leapfrog Scheme
aliases: [도약법의 수렴, 도약법의 안정성, 도약법의 오차 어림, convergence of the leapfrog scheme, stability of the leapfrog scheme, error estimate for the leapfrog scheme]
kind: theorem
field: numerical-analysis
msc: ["65M12", "65M15"]
level: grad
summary: "쿠란트 수가 1 이하이면 도약법의 오차가 격자 노름에서 간격의 제곱에 비례하는 수 이하라는 것을 보인다. 사인 벡터로 나누면 오차가 세 항 점화식을 만족하고, 그 풀이 sin(jθ)/sin θ 가 j 이하라는 것이 핵심이다. 쿠란트 수가 1 보다 작으면 이산 에너지로 최대 오차도 간격의 제곱 정도라는 것을 얻는다."
requires: [absolute-value, leapfrog-scheme, discrete-wave-energy, cosine-and-sine, definition-of-pi, inverse-cosine, trigonometric-addition-formulas, norm-in-inner-product-space, triangle-inequality-for-norm, cauchy-schwarz-inequality, finite-sum-of-reals]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Wave Equation 의 Algorithm 소절, finite_diff.tex:5074-5247"
    checked: original
    note: "4계 편도함수로 어긋남을 어림하고, 대칭행렬의 고유벡터로 나누어 안정성을 얻은 뒤 둘을 합쳐 수렴을 말하는 흐름이 같다. 출처는 두 시각의 값을 묶은 블록 행렬의 고윳값을 본다. 이 항목은 그 대신 점화식의 풀이를 직접 써서 상수까지 적는다. 점화식의 풀이를 쓰는 (1)–(5)와 이산 에너지를 쓰는 (6)의 증명은 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.2.3절, 식 (2.26)–(2.29), p.120–122; 2.10.3절, 식 (2.83)–(2.89), p.189–191"
    checked: original
    note: "2.2.3절은 간격을 반씩 줄이며 이어진 두 오차의 비에서 수렴의 차수를 재고 2 가 나올 것으로 예상하며, 예시 '간격을 반으로 줄일 때의 오차'가 같은 방법이다. 2.10.3절은 사인파를 넣어 C ≤ 1 이면 진동수가 실수라는 것을 얻는다. 이 항목의 (2)의 등식 sin(θₘ/2) = rσₘ 과 같은 식이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$, $\ell$, $N$, $h$, $k$, $r$과 격자열, $\delta^2$, 노름, 사인 벡터 $s^m$, $\sigma_m = \sin\tfrac{m\pi}{2N}$은 [[leapfrog-scheme|파동방정식의 도약법]]의 것이다.

1. (**세 항 점화식**) $0 < \theta < \pi$이고 실수 $y^0, y^1, y^2, \dots$와 $b^1, b^2, \dots$가 모든 $j \ge 1$에서
   $$
   y^{j+1} - 2(\cos\theta)y^j + y^{j-1} = b^j
   $$
   를 만족한다고 하자. 정수 $j$에 대하여 $S_j = \dfrac{\sin(j\theta)}{\sin\theta}$로 두면 모든 $J \ge 1$에서
   $$
   \begin{aligned}
   y^J &= S_Jy^1 - S_{J-1}y^0 \\
   &\quad + \sum_{j=1}^{J-1}S_{J-j}b^j
   \end{aligned}
   $$
   이고, 모든 $j \ge 0$에서 $|S_j| \le j$이다.

(2)–(4)와 (6)에서 $0 < r \le 1$이고, $u$는 도약법 항목의 매끄러움 가정을 $T$, $M_x$, $M_t$, $M_3$으로 만족하며, $v^j_i = u(x_i, t_j)$이고 $U^j$는 $u$의 처음 모양, 처음 속도와 외력에서 시작하는 도약법이다. $e^j = U^j - v^j$로 둔다. $J \ge 1$이고 $t_J \le T$이다.

2. (**오차의 어림**)
   $$
   \begin{aligned}
   &\lVert e^J \rVert_h \\
   &\le \sqrt{\ell}\,\Bigl[ T\Bigl( \frac{k^2M_3}{6} + \frac{c^2kh^2M_x}{24} \Bigr) \\
   &\quad + \frac{T^2}{24}\bigl( k^2M_t + c^2h^2M_x \bigr) \Bigr]
   \end{aligned}
   $$
   이다.
3. (**수렴의 차수**) $r$을 고정하면 $\lVert e^J \rVert_h \le K_1h^2$이다. 여기서
   $$
   \begin{aligned}
   K_1 &= \sqrt{\ell}\,\Bigl[ T\Bigl( \frac{r^2M_3}{6c^2} + \frac{cr\ell M_x}{24} \Bigr) \\
   &\quad + \frac{T^2}{24}\Bigl( \frac{r^2M_t}{c^2} + c^2M_x \Bigr) \Bigr]
   \end{aligned}
   $$
   은 $h$와 $J$에 따라 달라지지 않는 수이고, $r$이 커질 때 작아지지 않는다. 따라서 $r$을 고정하지 않아도 $r \le 1$인 모든 격자에서 오차는 $r = 1$일 때의 $K_1$에 $h^2$을 곱한 것 이하이다.
4. (최대 오차) $r$을 고정하면 $|e^J|_\infty \le K_1h^{3/2}$이다.
5. (**안정성**) $0 < r \le 1$이고 $H = 0$이면, 끝에서 $0$인 아무 처음 모양과 처음 속도에서 시작하든 모든 $J \ge 0$에서
   $$
   \lVert U^J \rVert_h \le \lVert F \rVert_h + t_J\lVert G \rVert_h
   $$
   이다.
6. ($r < 1$일 때의 최대 오차) $r < 1$이면
   $$
   \begin{aligned}
   &|e^J|_\infty \\
   &\le \frac{\ell}{2c}\Bigl( 1 + \frac{r}{\sqrt{1 - r^2}} \Bigr) \\
   &\quad \cdot \Bigl[ \frac{k^2M_3}{6} + \frac{c^2kh^2M_x}{24} \\
   &\qquad + \frac{T(k^2M_t + c^2h^2M_x)}{12\sqrt{1 - r^2}} \Bigr]
   \end{aligned}
   $$
   이다. 따라서 $r < 1$을 고정하면 $|e^J|_\infty \le K_2h^2$이고 $K_2$는 $h$와 $J$에 따라 달라지지 않는 수이다.
:::

:::english
The symbols $c, \ell, N, h, k, r$, grid sequences, $\delta^2$, the norms, the sine vectors $s^m$ and $\sigma_m = \sin\tfrac{m\pi}{2N}$ are those of the leapfrog scheme for the wave equation.

1. (**Three-term recursion**) Let $0 < \theta < \pi$ and let real numbers $y^0, y^1, \dots$ and $b^1, b^2, \dots$ satisfy $y^{j+1} - 2(\cos\theta)y^j + y^{j-1} = b^j$ for all $j \ge 1$. Put $S_j = \sin(j\theta)/\sin\theta$ for integers $j$. Then for all $J \ge 1$
   $$
   \begin{aligned}
   y^J &= S_Jy^1 - S_{J-1}y^0 \\
   &\quad + \sum_{j=1}^{J-1}S_{J-j}b^j,
   \end{aligned}
   $$
   and $|S_j| \le j$ for all $j \ge 0$.

In (2)–(4) and (6) let $0 < r \le 1$, let $u$ satisfy the smoothness hypothesis of the leapfrog item with $T, M_x, M_t, M_3$, let $v^j_i = u(x_i, t_j)$, and let $U^j$ be the leapfrog scheme started from the initial shape, initial velocity and external force of $u$. Put $e^j = U^j - v^j$. Let $J \ge 1$ and $t_J \le T$.

2. (**Error estimate**)
   $$
   \begin{aligned}
   &\lVert e^J \rVert_h \\
   &\le \sqrt{\ell}\,\Bigl[ T\Bigl( \frac{k^2M_3}{6} + \frac{c^2kh^2M_x}{24} \Bigr) \\
   &\quad + \frac{T^2}{24}\bigl( k^2M_t + c^2h^2M_x \bigr) \Bigr].
   \end{aligned}
   $$
3. (**Order of convergence**) For fixed $r$ we have $\lVert e^J \rVert_h \le K_1h^2$, where
   $$
   \begin{aligned}
   K_1 &= \sqrt{\ell}\,\Bigl[ T\Bigl( \frac{r^2M_3}{6c^2} + \frac{cr\ell M_x}{24} \Bigr) \\
   &\quad + \frac{T^2}{24}\Bigl( \frac{r^2M_t}{c^2} + c^2M_x \Bigr) \Bigr]
   \end{aligned}
   $$
   does not depend on $h$ and $J$, and does not decrease when $r$ increases. Hence, even if $r$ is not fixed, on all grids with $r \le 1$ the error is at most $h^2$ times the value of $K_1$ for $r = 1$.
4. (Maximal error) For fixed $r$ we have $|e^J|_\infty \le K_1h^{3/2}$.
5. (**Stability**) If $0 < r \le 1$ and $H = 0$, then for any initial shape and initial velocity vanishing at the ends $\lVert U^J \rVert_h \le \lVert F \rVert_h + t_J\lVert G \rVert_h$ for all $J \ge 0$.
6. (Maximal error for $r < 1$) If $r < 1$, then
   $$
   \begin{aligned}
   &|e^J|_\infty \\
   &\le \frac{\ell}{2c}\Bigl( 1 + \frac{r}{\sqrt{1 - r^2}} \Bigr) \\
   &\quad \cdot \Bigl[ \frac{k^2M_3}{6} + \frac{c^2kh^2M_x}{24} \\
   &\qquad + \frac{T(k^2M_t + c^2h^2M_x)}{12\sqrt{1 - r^2}} \Bigr].
   \end{aligned}
   $$
   Hence for fixed $r < 1$ we have $|e^J|_\infty \le K_2h^2$ with a number $K_2$ that does not depend on $h$ and $J$.
:::

## 직관

해를 도약법에 넣으면 걸음마다 $k^2\tau^j$만큼 어긋납니다. 오차 $e^j$는 이 작은 어긋남들이 만든 파동입니다. 그러니 물을 것은 두 가지입니다. 어긋남이 얼마나 작은가, 그리고 한 번 생긴 어긋남이 나중에 얼마나 커지는가.

첫째는 도약법 항목의 (2)가 답합니다. 둘째는 사인 벡터마다 따로 볼 수 있습니다. 사인 계수는 $y^{j+1} - 2(\cos\theta)y^j + y^{j-1} = 0$ 꼴의 점화식을 만족하고, $r \le 1$이면 $\theta$가 실수여서 풀이가 진동합니다. 한 걸음에 들어온 어긋남 $b$는 $n$걸음 뒤에 많아야 $n|b|$가 됩니다. 걸음 수가 $T/k$개이고 어긋남이 $k^2\tau$이므로 모두 더해도 $\tfrac{1}{2}T^2\max|\tau|$ 정도입니다.

상수에 $1 - r$로 나누는 것이 없다는 점을 눈여겨볼 만합니다. $|S_j| \le j$가 $\theta$와 관계없이 성립하기 때문입니다. 이산 에너지를 쓴 (6)에서는 $\sqrt{1 - r^2}$로 나누게 되고, 그 대신 최대 오차의 차수가 $2$로 좋아집니다.

## 증명

:::idea
오차가 어긋남을 외력으로 갖는 도약법이라는 것을 봅니다. 그것을 사인 계수의 점화식으로 나누어 (1)로 풀고, 다시 모아 노름을 잽니다.
:::

:::hint
$S_{j+1} - 2(\cos\theta)S_j + S_{j-1} = 0$이고 $S_0 = 0$, $S_1 = 1$입니다.
:::

:::hint
$\cos\theta_m = 1 - 2r^2\sigma_m^2$인 $\theta_m$을 잡습니다. $r \le 1$이면 오른쪽은 $-1$과 $1$ 사이에 있습니다.
:::

:::hint
(6)에서는 $A_j = \sqrt{2E_j}$로 두고 $A_j - A_{j-1}$을 어림합니다.
:::

:::proof
**(1).** $0 < \theta < \pi$이므로 $\sin\theta > 0$이다. [[trigonometric-addition-formulas|덧셈정리]]에 의해 모든 정수 $j$에서 $S_{j+1} + S_{j-1} = 2(\cos\theta)S_j$이고 $S_0 = 0$, $S_1 = 1$이다. 식의 오른쪽을 $z^J$라 하자($J \ge 1$). $z^1 = y^1$이고, $S_2 = 2\cos\theta$이므로 $z^2 = 2(\cos\theta)y^1 - y^0 + b^1 = y^2$이다. $J \ge 2$이면
$$
\begin{aligned}
&z^{J+1} - 2(\cos\theta)z^J + z^{J-1} \\
&= S_1b^J + \bigl( S_2 - 2(\cos\theta)S_1 \bigr)b^{J-1} \\
&= b^J
\end{aligned}
$$
이다. 나머지 항은 $S$의 점화식으로 모두 $0$이 된다. 따라서 귀납으로 $z^J = y^J$이다.

$|S_0| = 0$이고, $|S_j| \le j$이면 $S_{j+1} = S_j\cos\theta + \cos(j\theta)$이므로 $|S_{j+1}| \le j + 1$이다.

**사인 계수의 점화식.** $0 < r \le 1$이고 $1 \le m \le N - 1$이면 $0 < r\sigma_m < 1$이므로 $-1 < 1 - 2r^2\sigma_m^2 < 1$이고, $\cos\theta_m = 1 - 2r^2\sigma_m^2$인 $\theta_m \in (0, \pi)$가 하나 있다([[inverse-cosine|아크코사인]]의 (2)). 배각 공식에 의해 $\sin\tfrac{\theta_m}{2} = r\sigma_m$이기도 하다. 격자열 $Y^0, Y^1, \dots$와 $B^1, B^2, \dots$가 모든 $j \ge 1$에서
$$
\begin{aligned}
&Y^{j+1} - 2Y^j + Y^{j-1} \\
&\quad - r^2\delta^2Y^j = B^j
\end{aligned}
$$
이면, $\delta^2s^m = -4\sigma_m^2s^m$이므로 $m$번째 사인 계수는 (1)의 점화식을 $\theta = \theta_m$으로 만족한다. 격자열 $V$와 $j \ge 0$에 대하여 $\mathcal{S}_jV = \sum_{m=1}^{N-1}S_j(\theta_m)\widehat{V}_ms^m$으로 두자. $S_j(\theta_m)$은 $\theta = \theta_m$일 때의 $S_j$이다. 도약법 항목의 (6)의 (ii)와 $|S_j(\theta_m)| \le j$에서
$$
\lVert \mathcal{S}_jV \rVert_h \le j\lVert V \rVert_h
$$
이다.

**(2).** $e^0 = 0$이고, 도약법 항목의 (2)의 $\tau^j$, $\rho$로 쓰면 $e^1 = -\rho$이며 $j \ge 1$, $t_{j+1} \le T$에서
$$
\begin{aligned}
&e^{j+1} - 2e^j + e^{j-1} \\
&\quad - r^2\delta^2e^j = -k^2\tau^j
\end{aligned}
$$
이다($k \le t_J \le T$이므로 그 항목의 (2)를 쓸 수 있다). 사인 계수의 점화식과 (1)에 의해
$$
e^J = -\mathcal{S}_J\rho - k^2\sum_{j=1}^{J-1}\mathcal{S}_{J-j}\tau^j
$$
이다. 삼각부등식과 $\lVert V \rVert_h \le \sqrt{\ell}\,|V|_\infty$, $Jk \le T$, $\sum_{j=1}^{J-1}(J - j) \le \tfrac{1}{2}J^2$을 쓰면
$$
\begin{aligned}
&\lVert e^J \rVert_h \\
&\le J\lVert \rho \rVert_h + k^2\sum_{j=1}^{J-1}(J - j)\lVert \tau^j \rVert_h \\
&\le \sqrt{\ell}\,\Bigl[ \frac{T}{k}\Bigl( \frac{k^3M_3}{6} + \frac{c^2k^2h^2M_x}{24} \Bigr) \\
&\quad + \frac{T^2}{2} \cdot \frac{k^2M_t + c^2h^2M_x}{12} \Bigr]
\end{aligned}
$$
이다.

**(3), (4).** $k = rh/c$를 (2)에 넣고 $h \le \ell$을 쓰면 (3)이다. 도약법 항목의 (5)의 (iii)에서 $|e^J|_\infty \le h^{-1/2}\lVert e^J \rVert_h$이므로 (4)이다.

**(5).** $J = 0$이면 등호가 성립한다. $J \ge 1$이라 하자. $U^1 = F + kG + \tfrac{r^2}{2}\delta^2F$의 $m$번째 사인 계수는 $(1 - 2r^2\sigma_m^2)\widehat{F}_m + k\widehat{G}_m = (\cos\theta_m)\widehat{F}_m + k\widehat{G}_m$이다. (1)에 의해 $U^J$의 $m$번째 사인 계수는
$$
\begin{aligned}
&\bigl( S_J\cos\theta_m - S_{J-1} \bigr)\widehat{F}_m + kS_J\widehat{G}_m \\
&\quad = \cos(J\theta_m)\widehat{F}_m + kS_J\widehat{G}_m
\end{aligned}
$$
이다. 둘째 줄은 $\sin((J - 1)\theta) = \sin(J\theta)\cos\theta - \cos(J\theta)\sin\theta$에서 나온다. $|\cos(J\theta_m)| \le 1$이고 $|S_J| \le J$이므로 두 부분의 노름은 각각 $\lVert F \rVert_h$, $kJ\lVert G \rVert_h = t_J\lVert G \rVert_h$ 이하이다.

**(6).** $e^0, \dots, e^J$는 처음 모양이 $0$이고 $G$ 자리에 $-\tfrac{1}{k}\rho$, $H^0$ 자리에 $0$, $1 \le j \le J - 1$에서 $H^j$ 자리에 $-\tau^j$를 넣은 도약법의 처음 $J + 1$개이다. 그 이산 에너지를 $E_j$라 하고 $A_j = \sqrt{2E_j}$로 두자($0 \le j \le J - 1$). [[discrete-wave-energy|도약법의 이산 에너지]]의 (3)에 의해 $\lVert d^j \rVert_h \le A_j/\sqrt{1 - r^2}$이므로 그 항목의 (1)과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에서 $j \ge 1$일 때
$$
\begin{aligned}
&A_j^2 - A_{j-1}^2 \\
&\quad \le k\lVert \tau^j \rVert_h\,\frac{A_j + A_{j-1}}{\sqrt{1 - r^2}}
\end{aligned}
$$
이다. $A_j + A_{j-1} > 0$이면 이것으로 나누고, $A_j + A_{j-1} = 0$이면 둘 다 $0$이므로, 어느 쪽이든 $A_j \le A_{j-1} + k\lVert \tau^j \rVert_h/\sqrt{1 - r^2}$이다. $e^0 = 0$이고 $e^1 = -\rho$이므로 $A_0 = \tfrac{1}{k}\lVert \rho \rVert_h$이다. 모두 더하고 $(J - 1)k \le T$를 쓰면
$$
\begin{aligned}
A_{J-1} &\le \sqrt{\ell}\,\Bigl[ \frac{k^2M_3}{6} + \frac{c^2kh^2M_x}{24} \\
&\quad + \frac{T(k^2M_t + c^2h^2M_x)}{12\sqrt{1 - r^2}} \Bigr]
\end{aligned}
$$
이다. 이산 에너지 항목의 (3)에서 $|e^J|_\infty \le \tfrac{\sqrt{\ell}}{2c}\bigl( 1 + \tfrac{r}{\sqrt{1 - r^2}} \bigr)A_{J-1}$이므로 첫 부등식이 나온다. $k = rh/c$와 $h \le \ell$을 넣으면 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[간격을 반으로 줄일 때의 오차]
$\ell = c = 1$, $f(x) = \sin(\pi x) + \tfrac{1}{2}\sin(3\pi x)$, $g = 0$이면 해는 $\sin(\pi x)\cos(\pi t) + \tfrac{1}{2}\sin(3\pi x)\cos(3\pi t)$입니다. $t = 1.2$에서 $\lVert e^J \rVert_h$를 계산하면 다음과 같습니다.

| $N$ | $r = 0.5$ | $r = 0.8$ |
|---|---|---|
| $20$ | $2.682 \times 10^{-2}$ | $1.293 \times 10^{-2}$ |
| $40$ | $6.631 \times 10^{-3}$ | $3.185 \times 10^{-3}$ |
| $80$ | $1.653 \times 10^{-3}$ | $7.935 \times 10^{-4}$ |
| $160$ | $4.129 \times 10^{-4}$ | $1.982 \times 10^{-4}$ |

$N$을 두 배로 하면 오차가 약 $\tfrac{1}{4}$이 됩니다. (2)의 오른쪽은 $r = 0.5$, $N = 20$일 때 약 $0.83$으로 실제 오차보다 훨씬 큽니다. 이 표에서는 $r$이 큰 쪽의 오차가 더 작습니다. $r = 1$이면 $g = 0$이므로 도약법 항목의 (3)에 의해 오차가 정확히 $0$이고, 컴퓨터로 계산하면 반올림만 남아 $10^{-15}$ 정도입니다.
:::

:::counterexample[매끄러움 가정이 성립하지 않는 처음 모양]
$\ell = 1$, $f(x) = \min\{x, 1 - x\}$, $g = 0$이면 $f$가 $x = \tfrac{1}{2}$에서 미분가능하지 않으므로 매끄러움 가정을 만족하는 $u$가 없고 (2)–(4), (6)을 쓸 수 없습니다. 그래도 (5)는 쓸 수 있습니다. $r \le 1$이면 $\lVert U^J \rVert_h \le \lVert F \rVert_h \le \tfrac{1}{2}$입니다. 안정성은 처음 값이 매끄러운지 묻지 않습니다.
:::

## 확인 질문

:::check[첫 걸음을 $U^1 = F + kG$로 바꾸면 (2)의 증명은 어떤 차수를 주는가?]
첫 걸음의 어긋남에 $\tfrac{r^2}{2}\delta^2F + \tfrac{k^2}{2}H^0$이 더해지고, 이것은 $k^2$의 상수배 이하입니다. (2)의 증명에서 $J\lVert \rho \rVert_h$는 $\tfrac{T}{k} \cdot k^2$의 상수배, 곧 $k$의 상수배 이하입니다. 따라서 증명이 주는 것은 $h^2$이 아니라 $h$에 비례하는 어림입니다.
:::

:::check[$|S_j| \le j$의 등호에 가까운 것은 어떤 $\theta$인가?]
$\theta$가 $0$에 가까울 때입니다. $\theta \to 0$이면 $\sin(j\theta)/\sin\theta \to j$입니다. 사인 벡터로는 $m$이 작아 $\theta_m$이 작은 경우입니다. $\theta$가 $\pi$에 가까울 때도 절댓값이 $j$에 가까워집니다. $r = 1$이면 $\theta_m = \tfrac{m\pi}{N}$이므로 $m = N - 1$에서 이런 일이 생깁니다.
:::
