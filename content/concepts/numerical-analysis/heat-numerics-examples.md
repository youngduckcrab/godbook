---
title: 열방정식의 수치 계산 견주기
title_en: Comparing Numerical Methods for the Heat Equation
aliases: [열방정식 수치해의 정확한 오차, θ-방법의 오차의 앞부분, 차분법의 수렴 차수 확인, leading error term, observed order of convergence]
kind: theorem
field: numerical-analysis
msc: ["65M06", "65M15", "65M60"]
level: grad
summary: "사인함수의 합으로 된 초깃값에서는 여러 방법의 오차를 정확한 식으로 적을 수 있다. θ-방법의 오차의 앞부분을 구해 차수가 더 좋아질 수 없음을 보이고, 오차가 서로 지워져 네제곱 차수가 되는 무게를 찾는다. 같은 문제를 여러 방법으로 풀어 오차와 걸음의 수를 견준다."
requires: [theta-scheme-for-the-heat-equation, convergence-of-the-theta-scheme, alternating-direction-implicit-method, semidiscrete-finite-elements-for-the-heat-equation, explicit-scheme-for-the-heat-equation, taylor-theorem, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, logarithm-power-series, exponential-power-series, laws-of-exponential-function, finite-sum-of-reals, limit-of-sequence]
proof: full
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "3.3.4–3.3.6절 pp.280–283; 3.3.10절 pp.288–289"
    checked: original
    note: "파 하나에 곱해지는 수를 참해의 것과 견주고, 작은 간격에서 그 차이의 앞 항을 보는 글이다. 진술의 틀만 참고했고, (1)–(5)의 식과 증명, 표의 수는 이 사이트에서 구했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J$, $k$, $h = \pi/J$, $r = k/h^2$, $x_j$, $t_m$, $\theta$, 증폭 인자 $\gamma_\nu$는 [[theta-scheme-for-the-heat-equation|열방정식의 θ-방법]]의 것이다. $T$는 양수이다.

1. (정확한 오차) $q$가 자연수이고 $a_1, \dots, a_q$가 실수이며
   $$
   \begin{aligned}
   &u(x, t) \\
   &\quad = \sum_{\nu=1}^{q}a_\nu\exp(-\nu^2t)\sin(\nu x)
   \end{aligned}
   $$
   라 하자. $W$가 $u(\cdot, 0)$에서 시작하는 θ-방법의 값이면 모든 $j$, $m$에서
   $$
   \begin{aligned}
   &W_{j,m} - u(x_j, t_m) \\
   &= \sum_{\nu=1}^{q}a_\nu\bigl( \gamma_\nu^m - \exp(-\nu^2t_m) \bigr) \\
   &\qquad\quad \cdot \sin(\nu x_j)
   \end{aligned}
   $$
   이다.
2. (오차의 앞부분) 자연수 $\nu$와 $\theta$, $T$를 정하자. 양수 $C$와 $\delta$가 있어, $h \le \delta$, $k \le \delta$이고 $m = T/k$가 자연수인 모든 $J$, $k$에서 다음이 성립한다.
   $$
   \begin{aligned}
   &\gamma_\nu^m - \exp(-\nu^2T) \\
   &= T\exp(-\nu^2T)\Bigl( \bigl( \theta - \tfrac{1}{2} \bigr)\nu^4k \\
   &\qquad\qquad + \frac{\nu^4h^2}{12} \Bigr) + \varepsilon
   \end{aligned}
   $$
   로 적으면 $|\varepsilon| \le C(k^2 + h^4)$이다. $\theta = \tfrac{1}{2}$이면
   $$
   \begin{aligned}
   &\gamma_\nu^m - \exp(-\nu^2T) \\
   &= \frac{T\exp(-\nu^2T)}{12}\bigl( \nu^4h^2 - \nu^6k^2 \bigr) \\
   &\quad + \varepsilon'
   \end{aligned}
   $$
   로 적을 때 $|\varepsilon'| \le C(k^4 + h^4)$이다.
3. (차수는 더 좋아지지 않는다) $u(x, t) = \exp(-t)\sin x$이고 $J$가 짝수일 때, 시각 $T = mk$의 $x = \tfrac{\pi}{2}$에서 θ-방법의 오차를 $E$라 하자. $c$는 양수이고 $J$가 커질 때 $k/h$가 $c$로 간다고 하자.
   - (i) $\theta \ne \tfrac{1}{2}$이면 $E/k$는 $(\theta - \tfrac{1}{2})T\exp(-T) \ne 0$으로 수렴한다.
   - (ii) $\theta = \tfrac{1}{2}$이면 $E/h^2$은 $\tfrac{1}{12}(1 - c^2)T\exp(-T)$로 수렴한다. $c \ne 1$이면 이 극한은 $0$이 아니다.
4. (오차가 지워지는 무게) $r \ge \tfrac{1}{6}$을 정하고 $\theta = \tfrac{1}{2} - \tfrac{1}{12r}$로 두면 $0 \le \theta < \tfrac{1}{2}$이고 $2r(1 - 2\theta) = \tfrac{1}{3}$이다. 자연수 $\nu$와 $T$를 정하면 양수 $C'$과 $\delta'$이 있어, $h \le \delta'$이고 $k = rh^2$이며 $m = T/k$가 자연수인 모든 $J$에서 $|\gamma_\nu^m - \exp(-\nu^2T)| \le C'h^4$이다.
5. (다른 두 방법의 정확한 값)
   - (i) 정사각형에서 $u(x, y, t) = \exp(-(\nu^2 + \mu^2)t)\sin(\nu x)\sin(\mu y)$이고 $1 \le \nu, \mu \le J - 1$이라 하자. [[alternating-direction-implicit-method|번갈아 푸는 방법]]을 $u(\cdot, \cdot, 0)$에서 시작하면 $m$걸음 뒤의 격자점에서의 오차는
     $$
     \begin{aligned}
     &\bigl( (g_\nu g_\mu)^m \\
     &\quad - \exp(-(\nu^2 + \mu^2)t_m) \bigr) \\
     &\quad \cdot \sin(\nu ih)\sin(\mu jh)
     \end{aligned}
     $$
     이다.
   - (ii) $(0, 1)$을 같은 간격 $1/N$으로 나누고 $1 \le \nu \le N - 1$이라 하자. [[semidiscrete-finite-elements-for-the-heat-equation|반이산 유한요소법]]을 $F = 0$으로, 나눈 점 $i/N$에서 값이 $\sin(\nu\pi i/N)$인 $V_h$의 원소에서 시작하면 시각 $t$의 나눈 점에서의 값은 $\exp(-\lambda^h_\nu t)\sin(\nu\pi i/N)$이고
     $$
     \lambda^h_\nu = 6N^2\,\frac{1 - \cos(\nu\pi/N)}{2 + \cos(\nu\pi/N)}
     $$
     이다.
:::

:::english
The symbols $J$, $k$, $h = \pi/J$, $r = k/h^2$, $x_j$, $t_m$, $\theta$ and the amplification factor $\gamma_\nu$ are those of the entry on the theta scheme. Let $T$ be positive.

1. (Exact error) Let $q$ be a natural number, $a_1, \dots, a_q$ real numbers, and
   $$
   \begin{aligned}
   &u(x, t) \\
   &\quad = \sum_{\nu=1}^{q}a_\nu\exp(-\nu^2t)\sin(\nu x).
   \end{aligned}
   $$
   If $W$ gives the values of the theta scheme starting from $u(\cdot, 0)$, then for all $j$, $m$
   $$
   \begin{aligned}
   &W_{j,m} - u(x_j, t_m) \\
   &= \sum_{\nu=1}^{q}a_\nu\bigl( \gamma_\nu^m - \exp(-\nu^2t_m) \bigr) \\
   &\qquad\quad \cdot \sin(\nu x_j).
   \end{aligned}
   $$
2. (Leading part of the error) Fix a natural number $\nu$, and $\theta$, $T$. There are positive numbers $C$ and $\delta$ such that the following holds for all $J$, $k$ with $h \le \delta$, $k \le \delta$ and $m = T/k$ a natural number. If we write
   $$
   \begin{aligned}
   &\gamma_\nu^m - \exp(-\nu^2T) \\
   &= T\exp(-\nu^2T)\Bigl( \bigl( \theta - \tfrac{1}{2} \bigr)\nu^4k \\
   &\qquad\qquad + \frac{\nu^4h^2}{12} \Bigr) + \varepsilon,
   \end{aligned}
   $$
   then $|\varepsilon| \le C(k^2 + h^4)$. If $\theta = \tfrac{1}{2}$ and we write
   $$
   \begin{aligned}
   &\gamma_\nu^m - \exp(-\nu^2T) \\
   &= \frac{T\exp(-\nu^2T)}{12}\bigl( \nu^4h^2 - \nu^6k^2 \bigr) \\
   &\quad + \varepsilon',
   \end{aligned}
   $$
   then $|\varepsilon'| \le C(k^4 + h^4)$.
3. (The orders are not better) Let $u(x, t) = \exp(-t)\sin x$, let $J$ be even, and let $E$ be the error of the theta scheme at time $T = mk$ and $x = \tfrac{\pi}{2}$. Let $c$ be positive and suppose $k/h$ tends to $c$ as $J$ grows.
   - (i) If $\theta \ne \tfrac{1}{2}$, then $E/k$ converges to $(\theta - \tfrac{1}{2})T\exp(-T) \ne 0$.
   - (ii) If $\theta = \tfrac{1}{2}$, then $E/h^2$ converges to $\tfrac{1}{12}(1 - c^2)T\exp(-T)$. If $c \ne 1$, this limit is not $0$.
4. (A weight for which the errors cancel) Fix $r \ge \tfrac{1}{6}$ and put $\theta = \tfrac{1}{2} - \tfrac{1}{12r}$. Then $0 \le \theta < \tfrac{1}{2}$ and $2r(1 - 2\theta) = \tfrac{1}{3}$. For fixed natural number $\nu$ and $T$ there are positive numbers $C'$ and $\delta'$ such that $|\gamma_\nu^m - \exp(-\nu^2T)| \le C'h^4$ for all $J$ with $h \le \delta'$, $k = rh^2$ and $m = T/k$ a natural number.
5. (Exact values for two other methods)
   - (i) On the square let $u(x, y, t) = \exp(-(\nu^2 + \mu^2)t)\sin(\nu x)\sin(\mu y)$ with $1 \le \nu, \mu \le J - 1$. If the alternating direction method starts from $u(\cdot, \cdot, 0)$, its error at the grid points after $m$ steps is
     $$
     \begin{aligned}
     &\bigl( (g_\nu g_\mu)^m \\
     &\quad - \exp(-(\nu^2 + \mu^2)t_m) \bigr) \\
     &\quad \cdot \sin(\nu ih)\sin(\mu jh).
     \end{aligned}
     $$
   - (ii) Divide $(0, 1)$ into equal parts of length $1/N$ and let $1 \le \nu \le N - 1$. If the semidiscrete finite element method with $F = 0$ starts from the element of $V_h$ whose value at the node $i/N$ is $\sin(\nu\pi i/N)$, then its value at the nodes at time $t$ is $\exp(-\lambda^h_\nu t)\sin(\nu\pi i/N)$, where
     $$
     \lambda^h_\nu = 6N^2\,\frac{1 - \cos(\nu\pi/N)}{2 + \cos(\nu\pi/N)}.
     $$
:::

## 직관

저울이 맞는지 알고 싶으면 무게를 이미 아는 추를 올려 봅니다. 사인함수의 합으로 된 초깃값이 그런 추입니다. 참해도 알고 방법이 내놓는 값도 식으로 알기 때문에 오차를 어림하지 않고 그대로 볼 수 있습니다.

(2)는 그 오차가 어디서 오는지 나누어 보여 줍니다. 자리를 나눈 탓에 생기는 $\tfrac{1}{12}\nu^4h^2$과, 시각을 나눈 탓에 생기는 $(\theta - \tfrac{1}{2})\nu^4k$입니다. [[convergence-of-the-theta-scheme|θ-방법의 오차]]의 상한에서는 두 몫이 절댓값으로 더해졌지만 실제로는 부호가 있습니다. $\theta < \tfrac{1}{2}$이면 둘이 반대쪽으로 당기고, (4)의 무게에서는 정확히 비깁니다.

모든 몫에 $\nu^4$이 붙어 있다는 것도 보아 둘 만합니다. 진동이 빠른 성분일수록 오차가 큽니다. 그래도 $\exp(-\nu^2T)$가 함께 곱해져 있어 시간이 지나면 빠른 성분의 오차는 묻힙니다.

## 증명

:::idea
증폭 인자의 로그를 간격의 거듭제곱으로 펼친다. $m$을 곱하면 $-\nu^2T$에 작은 수를 더한 것이 되고, 지수함수를 그 점에서 일차까지 펼친다.
:::

:::hint
$\lambda = 4s_\nu/h^2$, $y = k\lambda$로 두면 $\gamma_\nu = \dfrac{1 - (1 - \theta)y}{1 + \theta y}$이다. $\lambda$는 $\nu^2$과 얼마나 다른가?
:::

:::proof
**(1).** θ-방법의 식은 초깃값에 대하여 선형이므로 [[theta-scheme-for-the-heat-equation|열방정식의 θ-방법]]의 (3)의 (i)을 성분마다 쓰고 더한다.

**(2).** $\lambda = \tfrac{4s_\nu}{h^2} = \tfrac{2 - 2\cos\nu h}{h^2}$, $y = k\lambda$로 둔다. $|\sin z| \le |z|$이므로 $0 \le \lambda \le \nu^2$이다. 코사인에 [[taylor-theorem|테일러 정리]]의 (4)를 다섯째 차수까지 쓰면
$$
\Bigl| \lambda - \nu^2 + \frac{\nu^4h^2}{12} \Bigr| \le \frac{\nu^6h^4}{360}
$$
이다. 아래에서 $C_1, C_2, \dots$은 $\nu$, $\theta$, $T$에만 따라 달라지는 양수이다.

$k \le \tfrac{1}{2\nu^2}$이면 $0 \le y \le \tfrac{1}{2}$이고 $\gamma_\nu = \tfrac{1 - (1 - \theta)y}{1 + \theta y} > 0$이다. [[logarithm-power-series|로그함수의 멱급수]]의 (1)에 의해 $|z| \le \tfrac{1}{2}$에서 $\ln(1 + z)$와 $z - \tfrac{z^2}{2}$의 차는 $2|z|^3$ 이하이므로
$$
\begin{aligned}
\ln\gamma_\nu &= -y - \frac{(1 - \theta)^2 - \theta^2}{2}y^2 + R \\
&= -y + \Bigl( \theta - \frac{1}{2} \Bigr)y^2 + R
\end{aligned}
$$
이고 $|R| \le 4y^3 \le 4\nu^6k^3$이다. $mk = T$이므로
$$
\begin{aligned}
&m\ln\gamma_\nu \\
&\quad = -T\lambda + \Bigl( \theta - \frac{1}{2} \Bigr)Tk\lambda^2 + mR
\end{aligned}
$$
이다. $|\lambda^2 - \nu^4| \le 2\nu^2|\lambda - \nu^2| \le C_1h^2$이고 $2kh^2 \le k^2 + h^4$이므로
$$
\begin{aligned}
b &= T\Bigl( \Bigl( \theta - \frac{1}{2} \Bigr)\nu^4k + \frac{\nu^4h^2}{12} \Bigr), \\
b' &= m\ln\gamma_\nu + \nu^2T
\end{aligned}
$$
로 두면 $|b' - b| \le C_2(k^2 + h^4)$이다. $\delta$를 작게 잡아 $|b'| \le 1$이 되게 한다. $|z| \le 1$이면 $|\exp(z) - 1 - z| \le z^2$이고([[exponential-power-series|지수함수의 급수]]에서 나머지는 $z^2\bigl( \tfrac{1}{2!} + \tfrac{1}{3!} + \cdots \bigr) \le z^2$ 이하이다) $b'^2 \le C_3(k^2 + h^4)$이므로
$$
\begin{aligned}
\gamma_\nu^m &= \exp(-\nu^2T)\exp(b') \\
&= \exp(-\nu^2T)(1 + b) + \varepsilon
\end{aligned}
$$
이고 $|\varepsilon| \le C_4(k^2 + h^4)$이다.

$\theta = \tfrac{1}{2}$이면 $w = \tfrac{y}{2}$로 두어 $\ln\gamma_\nu = \ln(1 - w) - \ln(1 + w)$이다. 같은 항목의 (1)을 넷째 항까지 쓰면 짝수 거듭제곱이 지워져 $\ln\gamma_\nu = -2w - \tfrac{2w^3}{3} + R'$이고 $|R'| \le C_5k^5$이다. $2w = y$, $\tfrac{2w^3}{3} = \tfrac{y^3}{12}$이므로
$$
\begin{aligned}
&m\ln\gamma_\nu \\
&\quad = -T\lambda - \frac{Tk^2\lambda^3}{12} + mR'
\end{aligned}
$$
이다. $|\lambda^3 - \nu^6| \le C_6h^2$이고 $2k^2h^2 \le k^4 + h^4$이므로 $b = \tfrac{T}{12}(\nu^4h^2 - \nu^6k^2)$으로 두면 $|b' - b| \le C_7(k^4 + h^4)$이다. $b'^2 \le C_8(k^4 + h^4)$이므로 위와 같은 계산으로 결론을 얻는다. $C$와 $\delta$는 두 경우의 것을 함께 만족하게 잡는다.

**(3).** $J$가 짝수이면 $\tfrac{\pi}{2}$는 격자점이고 (1)에 의해 $E = \gamma_1^m - \exp(-T)$이다. $k/h$가 $c$로 가므로 $k$도 $0$으로 간다. (i)에서는 (2)의 첫 식을 $k$로 나눈다. $h^2/k$, $(k^2 + h^4)/k$는 $0$으로 간다. (ii)에서는 둘째 식을 $h^2$으로 나눈다. $k^2/h^2$은 $c^2$으로, $(k^4 + h^4)/h^2$은 $0$으로 간다.

**(4).** $r \ge \tfrac{1}{6}$이면 $0 < \tfrac{1}{12r} \le \tfrac{1}{2}$이고 $2r \cdot \tfrac{1}{6r} = \tfrac{1}{3}$이다. $k = rh^2$이면 $(\theta - \tfrac{1}{2})k = -\tfrac{h^2}{12}$이므로 (2)의 첫 식에서 괄호 안이 $0$이고, $k^2 + h^4 = (r^2 + 1)h^4$이다. $\delta'$은 $\delta' \le \delta$이고 $r\delta'^2 \le \delta$이게 잡는다.

**(5).** (i)은 [[alternating-direction-implicit-method|번갈아 푸는 방법]]의 (2)이다. (ii) $h = 1/N$, $z_i = \sin(\nu\pi i/N)$이라 하자. $z_0 = z_N = 0$이고 [[trigonometric-addition-formulas|덧셈정리]]에 의해 $z_{i+1} + z_{i-1} = 2\cos(\nu\pi h)z_i$이므로 $\kappa = \cos(\nu\pi h)$로 쓰면 질량 행렬과 강성 행렬은
$$
\begin{aligned}
Mz &= \frac{h(2 + \kappa)}{3}z, \\
Kz &= \frac{2(1 - \kappa)}{h}z
\end{aligned}
$$
를 만족한다. $2 + \kappa > 0$이고 뒤의 수를 앞의 수로 나눈 것이 $\lambda^h_\nu$이므로 $\exp(-\lambda^h_\nu t)z$는 $Mz' + Kz = 0$의 해이다. 해는 하나뿐이다.
:::

## 예시와 반례

:::example[두 성분이 섞인 해를 세 방법으로]
$u(x, t) = \exp(-t)\sin x + \tfrac{1}{2}\exp(-9t)\sin 3x$를 $t = 0.5$까지 구합니다. $\theta = \tfrac{1}{2}$과 $\theta = 1$에서는 $k = 0.5/J$로 $J$걸음을 갑니다. $\theta = 0$에서는 $r \le 0.4$가 되는 가장 적은 걸음을 씁니다. 표의 수는 격자점에서의 최대 오차입니다.

| $J$ | $\theta = 0$ (걸음) | $\theta = \tfrac{1}{2}$ | $\theta = 1$ |
|---|---|---|---|
| $10$ | $4.19 \times 10^{-3}$ ($13$) | $3.00 \times 10^{-3}$ | $1.50 \times 10^{-2}$ |
| $20$ | $1.11 \times 10^{-3}$ ($51$) | $7.10 \times 10^{-4}$ | $6.06 \times 10^{-3}$ |
| $40$ | $2.81 \times 10^{-4}$ ($203$) | $1.76 \times 10^{-4}$ | $2.73 \times 10^{-3}$ |
| $80$ | $7.05 \times 10^{-5}$ ($811$) | $4.38 \times 10^{-5}$ | $1.29 \times 10^{-3}$ |

앞의 두 열은 $J$가 두 배가 될 때마다 약 $4$분의 $1$이 되지만, 첫 열의 걸음은 네 배씩 늘어납니다. 마지막 열은 약 $2$분의 $1$씩만 줄어듭니다. $J = 80$에서 크랭크–니컬슨 차분법은 $80$걸음으로 양함수 차분법의 $811$걸음보다 작은 오차를 냅니다. 다만 한 걸음에 삼중대각 연립방정식 하나를 풀어야 합니다.
:::

:::example[오차가 지워지는 무게로 계산하기]
$u(x, t) = \exp(-t)\sin x$, $T = 1$이고 $m = J^2/10$걸음을 갑니다. $r = 10/\pi^2 \approx 1.013$으로 고정되고 (4)의 무게는 $\theta \approx 0.4178$입니다.

| $J$ | $\theta \approx 0.4178$ | $\theta = \tfrac{1}{2}$ |
|---|---|---|
| $10$ | $2.92 \times 10^{-4}$ | $2.73 \times 10^{-3}$ |
| $20$ | $1.82 \times 10^{-5}$ | $7.37 \times 10^{-4}$ |
| $40$ | $1.14 \times 10^{-6}$ | $1.88 \times 10^{-4}$ |

가운데 열은 $J$가 두 배가 될 때마다 약 $16$분의 $1$이 됩니다. 행렬을 푸는 일은 같고 무게만 바꾸었습니다.
:::

:::example[정사각형과 유한요소에서 차수 확인]
$J$나 $N$을 두 배로 했을 때 오차의 비를 봅니다. 번갈아 푸는 방법에서 $u(x, y, t) = \exp(-5t)\sin x\sin 2y$, $t = 0.5$, $k = 0.5/J$이면 최대 오차는 $J = 10, 20, 40$에서 $5.07 \times 10^{-3}$, $1.30 \times 10^{-3}$, $3.24 \times 10^{-4}$이고 비는 약 $3.9$, $4.0$입니다. 반이산 유한요소법에서 $f(x) = \sin\pi x$, $t = 0.1$이면 $\mathbf{L}^2$의 노름으로 잰 오차는 $N = 8, 16, 32$에서 $6.83 \times 10^{-3}$, $1.72 \times 10^{-3}$, $4.31 \times 10^{-4}$이고 비는 약 $4.0$입니다. 비가 $4$에 가까우면 간격의 제곱에 비례한다는 뜻입니다. 프로그램을 짠 뒤에 이 비부터 확인하면 잘못을 일찍 찾을 수 있습니다.
:::

:::counterexample[계산에서 보이지 않았다고 없는 것은 아닌 음의 값]
$J = 40$이고 $1 < x < 2$인 격자점에서 $1$, 나머지에서 $0$인 초깃값으로 크랭크–니컬슨 차분법을 $r = 3$과 $r = 10$에서 다섯 걸음씩 돌리면 음의 값이 하나도 나오지 않습니다. 그래서 이 방법이 음의 값을 내지 않는다고 적으면 틀립니다. 같은 격자와 같은 $r$에서 한 점에만 $1$을 두면 [[theta-scheme-for-the-heat-equation|열방정식의 θ-방법]]의 (5)에 의해 첫 걸음에서 그 점의 값이 약 $-0.2441$과 $-0.5636$이 됩니다. 시험한 자료가 가장 빠른 진동을 적게 담고 있었을 뿐입니다.
:::

## 확인 질문

:::check[$\theta = 0$에서 (4)와 같은 일이 일어나는 격자비는 얼마인가? 그때 최댓값으로 재는 안정성의 조건은 성립하는가?]
$\tfrac{1}{2} - \tfrac{1}{12r} = 0$에서 $r = \tfrac{1}{6}$입니다. $2r(1 - \theta) = \tfrac{1}{3} \le 1$이므로 조건이 성립합니다. 양함수 차분법은 $r = \tfrac{1}{6}$에서 사인파의 오차가 $h^4$에 비례합니다.
:::

:::check[$\nu = 1$이고 $\theta = \tfrac{1}{2}$일 때 $k$가 $h$에 아주 가까우면 오차가 유난히 작다. 이것을 믿고 $\nu = 2$인 성분에도 $k = h$를 쓰면 어떻게 되는가?]
앞부분은 $\nu^4h^2 - \nu^6k^2 = \nu^4(h^2 - \nu^2k^2)$에 비례합니다. $\nu = 2$, $k = h$이면 $16(h^2 - 4h^2) = -48h^2$이므로 지워지지 않습니다. 지워지는 간격은 성분마다 다릅니다. (4)의 무게는 $\nu$와 상관없이 지운다는 점이 다릅니다.
:::
