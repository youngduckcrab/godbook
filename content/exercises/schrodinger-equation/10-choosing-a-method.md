---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[갑자기 한쪽으로 당겨진 진동자]
입자가 퍼텐셜 $\frac12x^2$의 바닥 상태 $\eta_0$에 있다. 시각 $0$부터 고른 힘이 더해져 퍼텐셜이 $\frac12x^2 - \varepsilon x$($\varepsilon > 0$)가 된다.

1. 방법을 까닭과 함께 정하고, 시각 $t$의 확률밀도와 위치의 평균을 구하라.
2. 시각 $t$의 상태에서 $\frac12x^2$의 준위를 재어 $n$번째 준위가 나올 확률 $P_n(t)$를 구하라.
3. 힘을 일차의 섭동으로 보면 첫째 들뜬 준위로 가는 확률은 $\varepsilon^2(1 - \cos t)$이다. 참값과 견주고, 이 비교에 [[time-dependent-perturbation|시각에 따르는 섭동]]의 (1)의 오차의 한계를 쓸 수 있는지 말하라.
:::

:::solution
**방법을 정한다.** 퍼텐셜이 이차식이고 처음 상태가 가우스 함수이므로 가우스 꼴의 답이 정확하다. 제곱을 완성하면 새로 풀 것도 없다.
$$
\tfrac12x^2 - \varepsilon x = \tfrac12(x - \varepsilon)^2 - \tfrac12\varepsilon^2
$$
이므로 자리를 $\varepsilon$만큼 옮기고 상수를 위상으로 없애면([[symmetries-of-the-schrodinger-equation|대칭과 변환]]의 (1)과 (5)) 중심이 $-\varepsilon$인 가우스 함수에서 시작한 조화진동자이다.

**1.** $y = x - \varepsilon$으로 쓰면 [[one-wave-packet-by-several-methods|파동묶음 하나를 여러 방법으로 풀기]]의 (1)에서 $\omega = 1$, $s = 1$, $q_0 = -\varepsilon$, $p_0 = 0$이다. $|z| = 1$이고 가운데는 $y = -\varepsilon\cos t$이므로 확률밀도는
$$
\pi^{-1/2}\exp\bigl(-(x - \varepsilon + \varepsilon\cos t)^2\bigr)
$$
이고 위치의 평균은 $\varepsilon(1 - \cos t)$이다.

**2.** 시각 $t$의 상태는 절댓값이 $1$인 상수를 빼면 $s = 1$이고 가운데가 $q = \varepsilon(1 - \cos t)$, 운동량의 평균이 $p = \varepsilon\sin t$인 가우스 함수이다. [[coherent-states|결맞은 상태]]의 (3)에 의해 준위의 분포는 평균이
$$
\begin{aligned}
\lambda &= \tfrac12(q^2 + p^2) \\
&= \varepsilon^2(1 - \cos t)
\end{aligned}
$$
인 푸아송 분포이다. 곧 $P_n(t) = e^{-\lambda}\dfrac{\lambda^n}{n!}$이다.

**3.** 참값은 $P_1 = \lambda e^{-\lambda}$이고 일차의 값은 $\lambda$이다. $0 \le \lambda - \lambda e^{-\lambda} \le \lambda^2$이고 $\lambda \le 2\varepsilon^2$이므로, $\varepsilon$이 작으면 모든 시각에서 잘 맞는다. $\varepsilon = 0.3$, $t = \pi$이면 일차의 값은 $0.18$이고 참값은 $0.1503$이다. 그러나 그 항목의 (1)은 더한 작용소가 유계일 때의 것이고 $\varepsilon x$를 곱하는 것은 유계가 아니므로, 이 오차를 그 정리에서 얻을 수는 없다. 여기서는 정확한 답이 있어서 견줄 수 있었다.
:::

:::exercise[하나뿐인 묶인 상태의 에너지를 가두기]
직선에서 $V(x) = -\frac{1}{10}e^{-|x|}$이다. 해를 구하지 않고 다음을 보여라.

1. 음의 고윳값은 정확히 하나이다.
2. 그 고윳값 $E$는 $-0.02 \le E \le -0.0116$을 만족한다.
:::

:::solution
**방법을 정한다.** 묻는 것은 준위의 수와 한 준위의 위아래 한계이다. 개수는 어림 부등식으로, 위쪽 한계는 시험함수로 얻는다. 아래쪽 한계는 모든 $u$에 대한 부등식이 있어야 하고, 여기서는 한 점에 모인 퍼텐셜의 부등식을 쓴다.

**1.** $\int V = -\frac15 < 0$이므로 [[bounds-on-the-number-of-bound-states|묶인 상태의 수의 어림]]의 (5)에 의해 하나 이상이다. $\int|x|e^{-|x|}dx = 2$이므로 그 (3)에 의해
$$
N(V) \le 1 + 2\cdot\tfrac{1}{10}\cdot 2 = 1.4
$$
이고, 개수는 정수이므로 정확히 하나이다.

**2.** $b > 0$이고 시험함수를 $e^{-b|x|}$로 잡자. $\mathbf{H}^1$에 들고, $\lVert \cdot \rVert^2 = \frac1b$, 도함수의 노름의 제곱은 $b$, $\int e^{-|x|}e^{-2b|x|}dx = \frac{2}{1 + 2b}$이다. 따라서 에너지의 비는
$$
\frac{b^2}{2} - \frac{1}{10}\cdot\frac{2b}{1 + 2b}
$$
이고 $b = \frac{1}{10}$에서 $0.005 - \frac{0.02}{1.2} < -0.0116$이다. [[rayleigh-ritz-method|레일리–리츠 방법]]의 (4)의 (ii)에 의해 $E \le -0.0116$이다.

아래쪽은 [[delta-potential|한 점에 모인 퍼텐셜]]의 (1)을 쓴다. $g = \int|V| = \frac15$로 두고 $u$를 옮겨 쓰면, 모든 $y$에서
$$
\begin{aligned}
&g|f_u(y)|^2 \\
&\quad \le \tfrac12\lVert \mathsf{D}u \rVert^2 + \tfrac12g^2\lVert u \rVert^2
\end{aligned}
$$
이다. 양쪽에 $\frac{|V(y)|}{g}$를 곱해 적분하면 $\int|V||f_u|^2 \le \frac12\lVert \mathsf{D}u \rVert^2 + \frac12g^2\lVert u \rVert^2$이다. 그러므로
$$
\begin{aligned}
&\tfrac12\lVert \mathsf{D}u \rVert^2 + \int V|f_u|^2 \\
&\quad \ge -\tfrac12g^2\lVert u \rVert^2 = -0.02\,\lVert u \rVert^2
\end{aligned}
$$
이고 $u$를 고유벡터로 잡으면 $E \ge -0.02$이다.

격자로 계산한 값은 $-0.0131$이다.
:::

:::exercise[좁은 묶음에 드는 항의 수]
조화진동자 $V = \frac12x^2$에서 처음 상태가 $f(x) = (9\pi)^{-1/4}e^{-x^2/18}$이다. 에르미트 급수를 $e_0, e_2, \dots, e_{2M-2}$의 $M$항까지 더한 것으로 해를 어림한다.

1. $r = \frac45$이고 $c_n$이 [[one-wave-packet-by-several-methods|파동묶음 하나를 여러 방법으로 풀기]]의 (4)의 계수이면
   $$
   |c_{2m}|^2 = \frac35\binom{2m}{m}\frac{r^{2m}}{4^m}
   $$
   임을 보여라.
2. 모든 시각에서 오차가 $r^M$ 이하임을 보이고, 이것으로 오차 $10^{-2}$ 이하를 보장하는 $M$을 구하라.
3. 폭이 $3$ 대신 $\frac13$이면 답이 어떻게 달라지는가? 이 문제를 급수 없이 풀 수 있는가?
:::

:::solution
**1.** $s = 3$, $q_0 = p_0 = 0$이다. $c_0 = \bigl(\frac{6}{10}\bigr)^{1/2}$이고 $|c_0|^2 = \frac35$이다. 점화식에서 $c_1 = 0$이고
$$
\sqrt{n + 1}\,c_{n+1} = \tfrac45\sqrt n\,c_{n-1}
$$
이므로 홀수 번째는 모두 $0$이며 $|c_{2m}|^2 = r^2\,\frac{2m - 1}{2m}|c_{2m-2}|^2$이다. $\frac{1 \cdot 3 \cdots (2m - 1)}{2 \cdot 4 \cdots 2m} = \frac{1}{4^m}\binom{2m}{m}$이므로 적은 식이 나온다.

**2.** 1의 점화식에서 $|c_{2m+2}|^2 \le r^2|c_{2m}|^2$이므로 $|c_{2m+2M}|^2 \le r^{2M}|c_{2m}|^2$이다. 모두 더하면
$$
\begin{aligned}
\sum_{m \ge M}|c_{2m}|^2 &\le r^{2M}\sum_{m \ge 0}|c_{2m}|^2 \\
&= r^{2M}
\end{aligned}
$$
이다. 같은 (4)에 의해 오차의 제곱은 시각에 상관없이 왼쪽과 같으므로 오차는 $r^M$ 이하이다. $0.8^{20} = 0.0115$, $0.8^{21} = 0.0092$이므로 $M = 21$이면 된다. 실제 오차를 계산하면 $M = 17$에서 $0.0133$, $M = 18$에서 $0.0105$, $M = 19$에서 $0.0083$이므로 $19$항이면 충분하다.

**3.** $s$를 $\frac1s$로 바꾸면 $\frac{s^2 - 1}{s^2 + 1}$의 부호만 바뀌고 $\frac{2s}{1 + s^2}$은 그대로이다. 그러므로 $|c_n|^2$과 필요한 항의 수가 같다. 넓은 묶음과 좁은 묶음은 사분의 일 주기마다 서로 바뀌므로 이상한 일이 아니다. 급수는 필요 없다. 처음 상태가 가우스 함수이므로 같은 항목의 (1)이 모든 시각의 답을 식 하나로 준다. 급수는 준위의 분포를 물을 때 쓸모가 있다.
:::

:::exercise[시각에 따라 흔들리는 작은 퍼텐셜을 버려도 되는가]
$\varepsilon > 0$이고 직선에서 $V(x, t) = \varepsilon e^{-x^2}\cos t$이다. 처음 상태는 $\eta_0$이고, $u$는 참된 해, $\widetilde u$는 같은 처음 상태에서 시작한 자유 입자의 해이다.

1. $t \ge 0$에서 $\lVert u(t) - \widetilde u(t) \rVert \le 2^{3/4}\varepsilon\sqrt t$임을 보여라. 퍼텐셜의 크기만 쓴 한계 $\varepsilon t$보다 언제 좋은가?
2. 퍼텐셜이 $\varepsilon\cos t$이면 나머지의 적분이 주는 한계와 참된 오차는 얼마인가?
:::

:::solution
**방법을 정한다.** $u$의 식은 없다. $\widetilde u$를 어림한 해로 보고 나머지를 잰다. 퍼텐셜이 시각에 따르므로 [[choosing-a-method-for-the-schrodinger-equation|슈뢰딩거 방정식을 푸는 방법 고르기]]의 (2)의 (iii)을 쓴다. $V$는 연속이고 유계이므로 [[dyson-series-for-time-dependent-potentials|시각에 따르는 퍼텐셜과 다이슨 급수]]의 (7)에 의해 가정이 맞는다.

**1.** $B(t)$가 $V(\cdot, t)$를 곱하는 작용소이면 $\widetilde u$는 $\rho = -B\widetilde u$로 등식을 만족한다. [[free-schrodinger-propagator|자유 입자의 전파핵과 분산 어림]]의 (3)에서
$$
\begin{aligned}
|\widetilde u(x, \tau)| &\le (2\pi\tau)^{-1/2}\int\eta_0 \\
&= (2\pi\tau)^{-1/2}\sqrt2\,\pi^{1/4}
\end{aligned}
$$
이고 $\int e^{-2x^2}dx = \sqrt{\pi/2}$이므로
$$
\begin{aligned}
\lVert \rho(\tau) \rVert &\le \varepsilon\,\frac{\sqrt2\,\pi^{1/4}}{\sqrt{2\pi\tau}}\Bigl(\frac\pi2\Bigr)^{1/4} \\
&= 2^{-1/4}\varepsilon\,\tau^{-1/2}
\end{aligned}
$$
이다. $\tau$가 $0$에 가까우면 오른쪽은 커지지만 $\lVert \rho \rVert$는 연속이고 $\int_0^t\tau^{-1/2}d\tau = 2\sqrt t$이므로, 적분하면 $2^{3/4}\varepsilon\sqrt t$이다. $2^{3/4}\sqrt t < t$인 것은 $t > 2\sqrt2$일 때이다. 파동이 퍼져 나가 퍼텐셜이 있는 곳에 남는 것이 적어지므로, 오랜 시간에는 이 한계가 훨씬 낫다.

$\varepsilon = 0.01$이고 $t = 20$이면 한계는 $0.0752$이고, 분할 단계 방법으로 계산한 차이는 $0.0086$이다.

**2.** $\lVert \rho(\tau) \rVert = \varepsilon|\cos\tau|$이므로 한계는 $\varepsilon\int_0^t|\cos\tau|d\tau$이고, $t$에 비례해 커진다. 퍼텐셜이 자리에 상관없으므로 참된 해는 위상만 다른 $u = e^{-i\varepsilon\sin t}\widetilde u$이고, 참된 오차는
$$
\begin{aligned}
&|e^{-i\varepsilon\sin t} - 1| \\
&\quad = 2\Bigl|\sin\frac{\varepsilon\sin t}{2}\Bigr| \le \varepsilon
\end{aligned}
$$
이다. 나머지의 노름만 보면 부호가 바뀌며 지워지는 것이 보이지 않는다. 이 문제에서는 게이지 변환을 먼저 해 보는 것이 옳은 차례이다.
:::

:::exercise[작은 결합과 큰 결합]
[[where-methods-fail-for-the-schrodinger-equation|슈뢰딩거 방정식에서 방법이 통하지 않는 예]]의 (4)의 $E(g)$와 $E_n$을 생각하자.

1. 그 증명의 점화식으로 $E_3 = \frac{333}{16}$을 확인하라.
2. $E$는 $[0, \infty)$에서 감소하지 않고, $0 \le \theta \le 1$, $g, g' \ge 0$이면 $E(\theta g + (1 - \theta)g') \ge \theta E(g) + (1 - \theta)E(g')$임을 보여라. 이것으로 $E_2 \le 0$임을 계산 없이 보여라.
3. $g > 0$이면 $E(g) \le g^{1/3} + \frac14g^{-1/3}$임을 보여라. $g = 1000$에서 $\frac12 + \frac34g$와 견주어라.
:::

:::solution
**1.** $P_1 = x^3 + \frac32x$, $P_2 = \frac12x^5 + \frac{11}{4}x^3 + \frac{21}{4}x$이다. $n = 3$이면 $P_1P_2 + P_2P_1$은
$$
x^8 + 7x^6 + \tfrac{75}{4}x^4 + \tfrac{63}{4}x^2
$$
이므로
$$
\begin{aligned}
c_{3,3} &= \tfrac12, \\
c_{3,2} &= \tfrac12\bigl(7 \cdot \tfrac12 + 7\bigr) = \tfrac{21}{4}, \\
c_{3,1} &= \tfrac12\bigl(5 \cdot \tfrac{21}{4} + \tfrac{75}{4}\bigr) = \tfrac{45}{2}, \\
c_{3,0} &= \tfrac12\bigl(3 \cdot \tfrac{45}{2} + \tfrac{63}{4}\bigr) = \tfrac{333}{8}
\end{aligned}
$$
이고 $E_3 = \frac12c_{3,0} = \frac{333}{16}$이다.

**2.** 노름이 $1$인 $u \in \mathcal{Y}$를 정하면 $\mathsf{h}_g(u)$는 $g$의 일차함수이고 기울기 $\lVert x^2u \rVert^2$은 $0$ 이상이다. $g \le g'$이면 모든 $u$에서 $\mathsf{h}_g(u) \le \mathsf{h}_{g'}(u)$이므로 하한도 그렇다. 또
$$
\begin{aligned}
&\mathsf{h}_{\theta g + (1 - \theta)g'}(u) \\
&\quad = \theta\,\mathsf{h}_g(u) + (1 - \theta)\,\mathsf{h}_{g'}(u) \\
&\quad \ge \theta E(g) + (1 - \theta)E(g')
\end{aligned}
$$
이고 $u$에 대한 하한을 취하면 된다.

$E_2 > 0$이라 하자. 그 (4)의 (iii)을 $N = 2$로 쓰면 $g \to 0$일 때
$$
\begin{aligned}
&E(g) - \tfrac12\bigl(E(0) + E(2g)\bigr) \\
&\quad = E_2g^2 - 2E_2g^2 + O(g^3) \\
&\quad = -E_2g^2 + O(g^3)
\end{aligned}
$$
이므로 작은 $g$에서 음수이다. $\theta = \frac12$인 부등식에 어긋나므로 $E_2 \le 0$이다.

**3.** $\lambda > 0$이고 $u(x) = \lambda^{1/2}\eta_0(\lambda x)$이면 노름은 $1$이고
$$
\mathsf{h}_g(Ju) = \frac{\lambda^2}{4} + \frac{1}{4\lambda^2} + \frac{3g}{4\lambda^4}
$$
이다. $\lambda = g^{1/6}$으로 두면 $\frac14g^{1/3} + \frac14g^{-1/3} + \frac34g^{1/3}$이다. $g = 1000$에서 이것은 $10.025$이고 $\frac12 + \frac34g$는 $750.5$이다. 에르미트 함수를 많이 써서 계산한 값은 $6.694$이다. 시험함수의 폭을 퍼텐셜에 맞추는 것만으로 이만큼 좋아진다. 작은 $g$의 급수는 큰 $g$에 대하여 아무것도 말해 주지 않는다.
:::

:::exercise[성분마다 다른 걸음]
$\ell = \pi$, $V = 0$이고 [[crank-nicolson-for-the-schrodinger-equation|크랭크–니컬슨 방법]]을 $U^0 = Z^n$에서 시작한다. $iy' = L_hy$, $y(0) = Z^n$의 해를 $y$라 하자.

1. $t_m = 1$일 때 $\lVert U^m - y(1) \rVert_h \le \frac{1}{96}n^6k^2$임을 보여라. 이것으로 오차 $10^{-2}$ 이하를 보장하려면 $n = 1$과 $n = 10$에서 걸음을 얼마로 잡아야 하는가?
2. 운동량의 평균이 $p$인 파동묶음에서 같은 정확도를 지키려면 $p$를 두 배로 할 때 걸음의 수를 몇 배로 해야 하는가?
3. 이 문제에 더 나은 방법이 있는가?
:::

:::solution
**1.** 그 항목의 (3)의 (i)에서 $U^m = e^{-i\omega_nt_m}Z^n$이고 $|\omega_n - \mu_n| \le \frac{1}{12}k^2\mu_n^3$이다. $y(1) = e^{-i\mu_n}Z^n$이므로 차의 노름은 $|\omega_n - \mu_n|$ 이하이다. $\ell = \pi$이면 (1)의 (ii)의 $\mu_n$은 (3)의 (ii)에서 $p = n$인 경우의 식이므로 $0 < \mu_n \le \frac12n^2$이다. 따라서 오차는 $\frac{k^2}{12} \cdot \frac{n^6}{8}$ 이하이다.

$\frac{1}{96}n^6k^2 \le 10^{-2}$인 것은 $k \le \frac{\sqrt{0.96}}{n^3}$일 때이다. 시각 $1$에 닿게 $k = \frac1m$로 잡으면, $n = 1$에서는 $k \le 0.979$이므로 $2$걸음이고 $n = 10$에서는 $k \le 9.79 \times 10^{-4}$이므로 $1021$걸음이다. $n = 10$을 $100$걸음으로 계산하면 오차가 $0.96$이다. 노름은 그때에도 정확히 보존된다.

**2.** 걸음은 $n^{-3}$에 비례하므로, 운동량이 두 배가 되면 걸음의 수는 $8$배가 된다. 고전역학으로 생각하면 속력이 두 배일 뿐이지만, 위상은 $\frac12p^2$의 빠르기로 돌고 오차는 그 세제곱에 비례한다.

**3.** $V = 0$이면 고유함수마다 위상을 곱하는 것이 정확하다. 사인 급수로 펼쳐 $e^{-in^2t/2}$을 곱하면 걸음을 나눌 필요가 없다. [[strang-splitting-for-the-schrodinger-equation|스트랭 분해 방법]]도 운동에너지의 부분을 이렇게 정확히 풀고, 걸음은 퍼텐셜 때문에만 나눈다. 크랭크–니컬슨 방법은 퍼텐셜이 매끄럽지 않거나 격자를 고르지 않게 잡아야 할 때를 위해 남겨 둔다.
:::
