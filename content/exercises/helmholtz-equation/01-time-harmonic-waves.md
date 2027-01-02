---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[마이크 두 개로 벽의 성질 재기]
긴 관의 오른쪽 끝 $x = 0$에 벽이 있고 공기는 $x < 0$에 있다. 관 안의 압력은 $x$만의 함수이고, 진동수는 매초 $500$번, $c = 340$ m/s이다. 벽에서는 임피던스 조건 $u'(0) = ik\beta u(0)$이 성립한다($\nu$는 공기에서 벽 쪽, 곧 오른쪽을 향한다). 벽에서 $17$ cm와 $8.5$ cm 떨어진 두 점에서 잰 압력은
$$
\begin{aligned}
p_1(t) &= 0.5\cos\sigma t, \\
p_2(t) &= 0.7071\cos\sigma t \\
&\quad + 0.3536\sin\sigma t
\end{aligned}
$$
였다(단위 Pa).

1. 파장을 구하고, 두 점의 복소 진폭 $u(-0.17)$, $u(-0.085)$를 적어라.
2. $\beta$를 구하라. 벽에 부딪힌 에너지 가운데 얼마를 벽이 삼키는가?
3. 두 마이크를 그대로 두고 진동수를 바꾼다. 이 방법으로 $\beta$를 알 수 없는 진동수를 모두 구하라.
:::

:::solution
**1.** 파장은 $\frac{340}{500} = 0.68$ m이므로 두 점은 벽에서 파장의 $\frac14$과 $\frac18$만큼 떨어져 있다. 곧 $0.17k = \frac\pi2$, $0.085k = \frac\pi4$이다. [[time-harmonic-waves|한 진동수로 진동하는 파]]의 (1)의 (iii)에 의해 복소 진폭은 시각 $0$의 값에 시각 $\frac{\pi}{2\sigma}$의 값의 $i$배를 더한 것이므로
$$
\begin{aligned}
u(-0.17) &= 0.5, \\
u(-0.085) &= 0.7071 + 0.3536\,i
\end{aligned}
$$
이다.

**2.** 한 변수의 방정식 $u'' + k^2u = 0$과 벽의 조건을 만족하는 해는 상수배를 빼면
$$
\cos kx + i\beta\sin kx
$$
이다. $x = 0$에서 값이 $1$, 도함수가 $ik\beta$이기 때문이다. 벽에서 $\frac\pi2$, $\frac\pi4$만큼의 위상에 해당하는 점에서 이 값은 $-i\beta$와 $\frac{1}{\sqrt2}(1 - i\beta)$이므로
$$
\begin{aligned}
H &= \frac{u(-0.085)}{u(-0.17)} \\
&= \frac{1 - i\beta}{-\sqrt2\,i\beta} \\
&= \frac{1}{\sqrt2}\Bigl(1 + \frac i\beta\Bigr)
\end{aligned}
$$
이다. 잰 값은 $H = 1.4142 + 0.7071\,i$, 곧 $\sqrt2\,H = 2 + i$이다. 따라서 $\frac i\beta = 1 + i$이고
$$
\beta = \frac{i}{1 + i} = \frac{1 + i}{2}
$$
이다.

들어오는 파동과 반사된 파동으로 $u = a(e^{ikx} + Re^{-ikx})$라 쓰면 벽의 조건은 $1 - R = \beta(1 + R)$이므로
$$
\begin{aligned}
R &= \frac{1 - \beta}{1 + \beta} = \frac{1 - i}{3 + i} \\
&= \frac{1 - 2i}{5}
\end{aligned}
$$
이고 $|R|^2 = \frac15$이다. [[energy-flux-of-time-harmonic-waves|진동하는 파의 에너지 흐름]]의 (4)의 (ii)에 의해 들어오는 파동이 나르는 양과 벽으로 들어가는 양의 비는 $1 : (1 - |R|^2)$이다. 벽은 부딪힌 에너지의 $80\%$를 삼킨다.

**3.** 두 점의 거리는 $0.085$ m이다. $0.085k = m\pi$($m$은 자연수)이면 모든 해가 $u(x + 0.085) = (-1)^mu(x)$를 만족하므로 두 점의 값은 부호만 빼고 같다. $\beta$가 무엇이든 그러하므로 $\beta$를 알 수 없다. 이때의 진동수는
$$
\frac{kc}{2\pi} = \frac{340\,m}{0.17} = 2000\,m
$$
이다. 매초 $2000$번, $4000$번, …이다.

다른 진동수에서는 알 수 있다. 두 점을 $-d_1 < -d_2$라 하고 $k(d_1 - d_2)$가 $\pi$의 정수배가 아니라 하자. $\alpha\cos kx + \gamma\sin kx$의 두 점에서의 값에서 $(\alpha, \gamma)$를 구하는 연립방정식의 행렬식은
$$
\begin{aligned}
&-\cos(kd_1)\sin(kd_2) \\
&\quad + \sin(kd_1)\cos(kd_2) \\
&\quad = \sin\bigl(k(d_1 - d_2)\bigr)
\end{aligned}
$$
이고 $0$이 아니다. 그러므로 $u$가 정해지고, $\beta$가 유한한 벽에서는 $u(0) \ne 0$이므로($u(0) = 0$이면 $u'(0) = 0$이 되어 소리가 없다) $\beta = \frac{u'(0)}{iku(0)}$도 정해진다. 위의 진동수에 가까우면 이 행렬식이 작아서, 재면서 생긴 작은 오차가 크게 번진다.
:::

:::exercise[둘레의 값만 듣고 가운데의 값 알기]
$n = 3$이고 $c = 340$ m/s이다. 반지름이 $a = 0.5$ m인 닫힌 공을 품는 열린집합에서 $\operatorname{lap} u + k^2u = 0$이다. 공의 겉면에 마이크를 고르게 많이 놓아 구면 위의 평균 $m$을 얻었다.

1. 매초 $300$번 진동하는 소리에서 $m$으로 가운데의 값 $u(0)$을 적어라. $m$을 재면서 생긴 오차가 $0.01$이면 $u(0)$의 오차는 얼마인가?
2. 이 방법을 쓸 수 없는 진동수를 모두 구하라.
3. 공 안의 모든 점에 마이크가 있어 공 전체의 평균
   $$
   M = \frac{3}{4\pi a^3}\int_{B(0, a)}u
   $$
   를 안다고 하자. $u(0)$과 $M$의 관계를 구하고, 2의 진동수에서는 $M$으로 언제나 $u(0)$을 알 수 있음을 보여라.
:::

:::solution
[[mean-value-property-for-the-helmholtz-equation|헬름홀츠 방정식의 평균값 성질]]의 (1)의 (i)에 의해 $0 \le r \le a$에서 반지름이 $r$인 구면의 평균은 $S_k(r)u(0)$이다.

**1.** $k = \frac{2\pi \cdot 300}{340} = 5.5440$이고 $ka = 2.7720$이므로
$$
S_k(a) = \frac{\sin 2.7720}{2.7720} = 0.1303
$$
이다. 따라서 $u(0) = \frac{m}{0.1303} = 7.673\,m$이고, $0.01$의 오차는 $0.077$쯤으로 커진다.

**2.** $S_k(a) = 0$인 것은 $ka = m'\pi$($m'$은 자연수)일 때이다. 진동수는 $\frac{kc}{2\pi} = \frac{m'c}{2a} = 340\,m'$이다. 이때는 $u(0)$이 무엇이든 평균이 $0$이다. $m = 0$이라는 것만 알고 $u(0)$은 모른다.

**3.** [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1)을 실수부와 허수부에 쓰면($3\kappa_3 = 4\pi$)
$$
\begin{aligned}
M &= \frac{3}{a^3}\int_0^ar^2S_k(r)u(0)\,dr \\
&= \frac{3u(0)}{ka^3}\int_0^ar\sin(kr)\,dr \\
&= \frac{3(\sin ka - ka\cos ka)}{(ka)^3}\,u(0)
\end{aligned}
$$
이다. $ka = m'\pi$이면 $\sin ka = 0$이고 $\cos ka = (-1)^{m'}$이므로 곱한 수는 $-\frac{3(-1)^{m'}}{(m'\pi)^2} \ne 0$이다. 예를 들어 매초 $340$번이면 $M = \frac{3}{\pi^2}u(0) = 0.3040\,u(0)$이므로 $u(0) = 3.290\,M$이다.

거꾸로 공 전체의 평균은 $\tan ka = ka$일 때 쓸모가 없다. 그때에는 $\sin ka \ne 0$이므로 구면의 평균을 쓰면 된다. $\sin ka$와 $\sin ka - ka\cos ka$가 함께 $0$이면 $\cos ka$도 $0$이어야 하기 때문에, 둘을 모두 쓸 수 없는 진동수는 없다.
:::

:::exercise[두 매질 사이에 끼운 얇은 층]
공간의 차원은 $1$이다. $x < 0$에 임피던스 $Z_1$, $0 < x < d$에 $Z_2$, $x > d$에 $Z_3$인 매질이 있다. $Z_j = \rho_jc_j$, $k_j = \frac{\sigma}{c_j}$이고, 두 경계에서 $u$와 $\frac{1}{\rho}u'$이 이어진다. $x < 0$에서 $u = e^{ik_1x} + Re^{-ik_1x}$, $x > d$에서는 오른쪽으로 가는 파동만 있다.

1. $r_{12} = \dfrac{Z_2 - Z_1}{Z_2 + Z_1}$, $r_{23} = \dfrac{Z_3 - Z_2}{Z_3 + Z_2}$, $E = e^{2ik_2d}$로 쓸 때
   $$
   R = \frac{r_{12} + r_{23}E}{1 + r_{12}r_{23}E}
   $$
   임을 보여라.
2. $Z_1 \ne Z_3$이다. 반사를 없애는 $Z_2$와 가장 얇은 $d$를 구하라.
3. 초음파를 만드는 세라믹은 $Z_1 = 3 \times 10^7$, 물은 $Z_3 = 1.5 \times 10^6$(kg/m²s)이다. 층이 없을 때와 2의 층이 있을 때 물로 들어가는 에너지의 비율을 구하라. 같은 층에서 진동수를 $0.8$배, $0.9$배, $2$배로 하면 어떻게 되는가?
:::

:::solution
**1.** 층 안에서 $u = \alpha e^{ik_2x} + \gamma e^{-ik_2x}$이다. $\frac{k_j}{\rho_j} = \frac{\sigma}{Z_j}$이므로 $x = d$에서 이어지는 조건은, 층 안의 두 파동의 $x = d$에서의 값을 $\alpha' = \alpha e^{ik_2d}$, $\gamma' = \gamma e^{-ik_2d}$로 쓰면 $\frac{1}{Z_2}(\alpha' - \gamma') = \frac{1}{Z_3}(\alpha' + \gamma')$이다. 따라서 $\gamma' = r_{23}\alpha'$, 곧 $\gamma = r_{23}E\alpha$이다. $\rho = r_{23}E$라 쓰면 $x = 0$의 조건은
$$
\begin{aligned}
1 + R &= \alpha(1 + \rho), \\
1 - R &= \frac{Z_1}{Z_2}\,\alpha(1 - \rho)
\end{aligned}
$$
이다. 더하고 빼면
$$
\begin{aligned}
2 &= \alpha\,\frac{Z_1 + Z_2}{Z_2}(1 + r_{12}\rho), \\
2R &= \alpha\,\frac{Z_1 + Z_2}{Z_2}(r_{12} + \rho)
\end{aligned}
$$
이다. 첫 식의 왼쪽이 $0$이 아니므로 나누면 된다.

**2.** $R = 0$은 $r_{12} = -r_{23}E$라는 말이다. $|E| = 1$이고 $r_{12}$, $r_{23}$은 실수이므로 $r_{12} = r_{23}$, $E = -1$이거나 $r_{12} = -r_{23}$, $E = 1$이거나 둘 다 $0$이다. $r_{12} = -r_{23}$이거나 둘 다 $0$이면 $Z_1 = Z_3$이므로 뺀다. $r_{12} = r_{23}$은 $Z_2^2 = Z_1Z_3$이라는 말이고, $E = -1$인 가장 작은 $d > 0$은 $2k_2d = \pi$이다. 곧
$$
Z_2 = \sqrt{Z_1Z_3}, \quad d = \frac{\pi}{2k_2}
$$
이고, 두께는 층 안에서의 파장의 $\frac14$이다. 층의 앞면과 뒷면에서 되돌아온 파동이 반 파장 어긋나 서로 지운다.

**3.** 층이 없으면 [[reflection-of-plane-waves|평면파의 반사와 굴절]]의 (5)에서
$$
\begin{aligned}
R &= \frac{1.5 - 30}{1.5 + 30} = -0.9048, \\
1 - R^2 &= 0.1814
\end{aligned}
$$
이므로 $18\%$만 들어간다. 2의 층에서는 $Z_2 = 6.708 \times 10^6$이고 $R = 0$이므로 모두 들어간다.

진동수를 바꾸면 $\delta = k_2d$가 바뀐다. $r = r_{12} = r_{23} = -0.6345$라 하면 $|1 + E|^2 = 4\cos^2\delta$, $|1 + r^2E|^2 = (1 - r^2)^2 + 4r^2\cos^2\delta$이므로
$$
\begin{aligned}
&1 - |R|^2 \\
&\quad = \frac{(1 - r^2)^2}{(1 - r^2)^2 + 4r^2\cos^2\delta}
\end{aligned}
$$
이다.

| 진동수 | $\delta$ | $1 - \lvert R\rvert^2$ |
|---|---|---|
| $1$배 | $\frac\pi2$ | $1$ |
| $0.9$배 | $0.45\pi$ | $0.901$ |
| $0.8$배 | $0.4\pi$ | $0.699$ |
| $2$배 | $\pi$ | $0.181$ |

두 배이면 $E = 1$이어서 층이 없을 때와 똑같다. 층은 정해 둔 진동수의 둘레에서만 일한다.
:::

:::exercise[반사가 사라지는 각]
[[reflection-of-plane-waves|평면파의 반사와 굴절]]의 두 매질에서 $m = \dfrac{\rho_2}{\rho_1}$, $n = \dfrac{c_1}{c_2}$로 쓰고 $(m, n) \ne (1, 1)$이라 하자.

1. $s \le 1$이고 $R = 0$인 각 $0 \le \theta_1 < \frac\pi2$가 있는 것은 정확히 $1 < n \le m$이거나 $m \le n < 1$일 때이고, 그때
   $$
   \sin^2\theta_1 = \frac{m^2 - n^2}{m^2 - 1}
   $$
   임을 보여라.
2. 바닷물은 $c_1 = 1480$ m/s이고, 바닥의 부드러운 진흙은 $c_2 = 1450$ m/s, $\rho_2 = 1.5\rho_1$이다. 반사가 없는 각과 그때의 굴절각을 구하라. 수직으로 내려간 소리는 얼마나 되돌아오는가?
3. $n < 1 < m$인 단단한 모래 바닥에는 그런 각이 있는가?
:::

:::solution
**1.** $s = \frac{\sin\theta_1}{n}$이다. 평면파의 반사와 굴절의 (1)에서 $R = 0$은 $Z_2\cos\theta_1 = Z_1\cos\theta_2$, 곧
$$
m\cos\theta_1 = n\cos\theta_2
$$
라는 말이다. 양쪽이 모두 $0$ 이상이므로 제곱한 것과 같고, $n^2\cos^2\theta_2 = n^2 - \sin^2\theta_1$을 넣으면
$$
(m^2 - 1)\sin^2\theta_1 = m^2 - n^2
$$
이다. $m = 1$이면 $n = 1$이어야 하므로 뺀 경우이다. $m \ne 1$이면 $\sin^2\theta_1$은 위의 식으로 정해진다. 이 수가 $0$ 이상이고 $1$보다 작으며 $n^2$ 이하($s \le 1$)일 조건을 구하면 된다.

- $m > 1$이면 $0$ 이상인 것은 $n \le m$, $1$보다 작은 것은 $n > 1$과 같다. 이때 $n^2 > 1$이므로 $s \le 1$은 저절로 성립한다.
- $m < 1$이면 $\frac{n^2 - m^2}{1 - m^2}$이므로 $0$ 이상인 것은 $n \ge m$, $1$보다 작은 것은 $n < 1$과 같다. 또 $n^2 - m^2 \le n^2(1 - m^2)$은 $n^2 \le 1$과 같으므로 $s \le 1$이 성립한다.

**2.** $n = \frac{1480}{1450} = 1.0207$이고 $m = 1.5$이므로 $1 < n \le m$이다.
$$
\begin{aligned}
\sin^2\theta_1 &= \frac{2.25 - 1.0418}{1.25} \\
&= 0.9666
\end{aligned}
$$
에서 $\theta_1 = 79.5^\circ$이고, $\sin\theta_2 = \frac{\sin\theta_1}{n}$에서 $\theta_2 = 74.4^\circ$이다. 바닥에서 $10.5^\circ$밖에 기울지 않은 소리가 모두 진흙으로 들어간다.

수직이면 $R = \frac{m - n}{m + n} = 0.190$이므로 에너지의 $3.6\%$가 되돌아온다. 이 각을 지나 더 비스듬해지면 $R$의 부호가 바뀐다. $\theta_1 = 60^\circ$에서 $R = 0.163$이고 $\theta_1 = 85^\circ$에서 $R = -0.259$이다.

**3.** 1의 두 조건에 모두 맞지 않으므로 없다. 이때에는 $\sin\theta_1 > n$인 각에서 전반사가 일어난다.
:::

:::exercise[소멸파 둘이 함께 나르는 에너지]
[[reflection-of-plane-waves|평면파의 반사와 굴절]]의 기호를 쓴다. 매질 2는 이제 $0 < x_2 < d$에만 있고, $x_2 < 0$과 $x_2 > d$에는 매질 1이 있다. $s > 1$이고 $\tau = \sqrt{s^2 - 1}$, $\delta = k_2\tau d$이다.

1. 매질 2에서 $v(x) = e^{ik_2sx_1}(ae^{-k_2\tau x_2} + be^{k_2\tau x_2})$일 때 평균 에너지 흐름의 둘째 성분을 구하라. $b = 0$이면 어떻게 되는가?
2. $x_2 > d$에서 파동이 $T\exp\bigl(ik_1(x_1\sin\theta_1 + (x_2 - d)\cos\theta_1)\bigr)$뿐이라고 하자. $q = \dfrac{Z_2\cos\theta_1}{Z_1\tau}$로 쓸 때
   $$
   |T|^2 = \frac{1}{1 + \frac14\bigl(q + \frac1q\bigr)^2\sinh^2\delta}
   $$
   임을 보여라.
3. 공기($Z_1 = 408$, $c_1 = 340$) 속에 두께 $1$ mm의 물막($Z_2 = 1.48 \times 10^6$, $c_2 = 1480$)이 있고 $\theta_1 = 30^\circ$이다. 매초 $100$번과 $1000$번 진동하는 소리는 에너지의 몇 %가 지나가는가? 물이 끝없이 깊으면 어떤가?
:::

:::solution
**1.** $\overline{v}\,\partial_2v$는
$$
\begin{aligned}
&k_2\tau\bigl(\overline{a}e^{-k_2\tau x_2} + \overline{b}e^{k_2\tau x_2}\bigr) \\
&\quad \cdot \bigl(-ae^{-k_2\tau x_2} + be^{k_2\tau x_2}\bigr)
\end{aligned}
$$
이다. $|a|^2$과 $|b|^2$의 항은 실수이고, 나머지 $\overline{a}b - a\overline{b}$의 허수부는 $2\operatorname{Im}(\overline{a}b)$이다. $\frac{k_2}{\sigma\rho_2} = \frac{1}{Z_2}$이므로 [[energy-flux-of-time-harmonic-waves|진동하는 파의 에너지 흐름]]의 정의에서 둘째 성분은
$$
\frac{\tau}{Z_2}\operatorname{Im}(\overline{a}b)
$$
이다. $x_2$에 따라 변하지 않는다. $b = 0$이면 $0$이고, 이것은 그 항목의 (4)의 (iv)와 맞는다. 하나씩은 건너편으로 아무것도 나르지 못하는 두 소멸파가, 위상이 어긋나 함께 있으면 에너지를 나른다.

**2.** 매질 2의 $v$를 $e^{ik_2sx_1}y(x_2)$로 쓴다($k_2s = k_1\sin\theta_1$). $\frac{k_1\cos\theta_1}{\rho_1} = \frac{\sigma\cos\theta_1}{Z_1}$, $\frac{k_2\tau}{\rho_2} = \frac{\sigma\tau}{Z_2}$이므로 $x_2 = d$의 두 조건은 $y(d) = T$, $y'(d) = ik_2\tau q\,T$이다. $y'' = (k_2\tau)^2y$에서
$$
\begin{aligned}
y(x_2) &= T\bigl(\cosh k_2\tau(x_2 - d) \\
&\quad + iq\sinh k_2\tau(x_2 - d)\bigr)
\end{aligned}
$$
이다. $x_2 = 0$의 두 조건은 $1 + R = y(0)$, $ik_2\tau q(1 - R) = y'(0)$이므로
$$
\begin{aligned}
1 + R &= T(\cosh\delta - iq\sinh\delta), \\
1 - R &= T\Bigl(\cosh\delta + \frac iq\sinh\delta\Bigr)
\end{aligned}
$$
이다. 더하면
$$
\begin{aligned}
2 &= T\Bigl(2\cosh\delta \\
&\quad + i\bigl(\tfrac1q - q\bigr)\sinh\delta\Bigr)
\end{aligned}
$$
이다. 절댓값을 제곱하고 $\cosh^2\delta = 1 + \sinh^2\delta$와 $1 + \frac14(\frac1q - q)^2 = \frac14(\frac1q + q)^2$을 쓰면 구하는 식이다.

**3.** $s = \frac{1480}{340} \cdot \frac12 = 2.1765$이므로 전반사가 일어나는 각이다. $\tau = 1.9331$, $q = 1625$이다.

| 진동수 | $\delta$ | $\lvert T\rvert^2$ |
|---|---|---|
| $100$ | $0.000821$ | $0.692$ |
| $1000$ | $0.00821$ | $0.0220$ |

양쪽의 매질이 같으므로 $|T|^2$이 곧 지나간 에너지의 비율이다. 낮은 소리는 $69\%$가, 높은 소리는 $2.2\%$만 지나간다. 물이 끝없이 깊으면 평면파의 반사와 굴절의 (3)에 의해 $|R| = 1$이고 물속의 파동은 소멸파 하나이므로 1에 의해 물속으로 나르는 것이 없다. 건너편에 공기가 다시 있어야 둘째 소멸파가 생겨 소리가 건너간다. 막이 두꺼우면 $\sinh\delta$ 때문에 빨리 막힌다. $10$ cm이면 매초 $1000$번에서 $|T|^2 \approx 1.8 \times 10^{-6}$이다.
:::

:::exercise[에너지가 어디로도 흐르지 않는 진폭]
$\Omega \subseteq \mathbb{R}^n$은 연결 열린집합이고 $u : \Omega \to \mathbb{C}$는 $\operatorname{lap} u + k^2u = 0$의 해이다.

1. $\Omega$의 모든 점에서 $\operatorname{Flx}_u = 0$이면 $u$가 실수값 해의 복소수배임을 보여라.
2. $\Omega$가 연결이 아니면 1이 성립하지 않는 예를 들어라.
3. $u(x) = \cos(kx_1) + i\cos(kx_2)$($n = 2$)에서 흐름이 $0$이 아닌 점을 찾아라. 두 정상파를 겹친 것이 정상파가 아닐 수 있는 까닭은 무엇인가?
:::

:::solution
**1.** $u = 0$이면 분명하다. $u(p) \ne 0$인 $p$를 잡고 $\alpha = \frac{\overline{u(p)}}{|u(p)|}$, $\alpha u = v + iw$($v$, $w$는 실수값)라 하자. $v(p) > 0$, $w(p) = 0$이다. $|\alpha| = 1$이므로 $\alpha u$의 흐름도 $0$이고
$$
\begin{aligned}
&\operatorname{Im}\bigl(\overline{\alpha u}\operatorname{grad}(\alpha u)\bigr) \\
&\quad = v\operatorname{grad}w - w\operatorname{grad}v = 0
\end{aligned}
$$
이다. 어떤 공 $B(p, \delta) \subseteq \Omega$에서 $v > 0$이고, 거기서 $\operatorname{grad}\frac wv = 0$이므로 $\frac wv$는 상수이다. $w(p) = 0$이므로 그 공에서 $w = 0$이다. $k$가 실수이므로 $w$도 해이다. $\Omega$가 연결이므로 [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (2)에 의해 $\Omega$ 전체에서 $w = 0$이다. 곧 $u = \overline{\alpha}v$이다.

$u$가 $0$이 되는 점에서는 $\frac wv$의 논법이 통하지 않는다. 그런 점을 건너가는 일을 해석성이 대신했다.

**2.** 서로소인 두 공에서 하나에는 $\cos(kx_1)$, 다른 하나에는 $i\cos(kx_1)$로 두면 흐름은 어디서나 $0$이다. 그러나 $u = \gamma v$이고 $v$가 실수값이면, 첫째 공의 어떤 점에서 $\gamma$는 $0$이 아닌 실수의 배수, 둘째 공의 어떤 점에서 $\gamma$는 $i$의 실수배여야 하므로 모순이다.

**3.** $\overline{u}\operatorname{grad}u$의 허수부는 $v = \cos kx_1$, $w = \cos kx_2$에서
$$
k\bigl(\sin kx_1\cos kx_2,\ -\cos kx_1\sin kx_2\bigr)
$$
이다. $x = (\frac{\pi}{2k}, 0)$에서 $(k, 0)$이므로 흐름이 $0$이 아니다. 두 정상파의 위상이 $\frac14$ 주기 어긋나 있어서 $v$와 $w$의 비가 자리마다 다르다. 두 정상파가 같은 위상이면(계수의 비가 실수이면) 합도 정상파이다.
:::

:::exercise[평평한 창 하나]
$n = 2$ 또는 $3$이고 $G \subseteq \mathbb{R}^n$은 연결이며 경계가 매끄러운 유계 열린집합, $\nu$는 $G$의 바깥쪽 단위법벡터이다. $u$의 실수부와 허수부는 $C^2(G) \cap C^1(\overline{G})$의 원소이고 $G$에서 $\operatorname{lap} u + k^2u = 0$, $\partial G$에서 $\partial_\nu u = ik\beta u$이다. $\beta : \partial G \to \mathbb{C}$는 연속이고 $\operatorname{Re}\beta \ge 0$이다.

1. $\operatorname{Re}\beta(p) > 0$인 $p \in \partial G$에서 $u(p) = 0$이고 $\partial_\nu u(p) = 0$임을 보여라.
2. 벽의 한 조각이 평평하고 그 조각의 모든 점에서 $\operatorname{Re}\beta > 0$이라 하자. 곧 $q \in \partial G$, $\delta > 0$과 단위벡터 $\theta$가 있어 $G \cap B(q, \delta)$는 $\langle x - q, \theta \rangle > 0$인 $x \in B(q, \delta)$ 전체이다. $u = 0$임을 보여라.
3. 창의 부호를 잘못 적어 $\operatorname{Re}\beta \le 0$이 되었다면 1과 2의 결론은 어떻게 되는가? $\beta$의 실수부가 벽 전체에서 $0$이면 어떤가?
:::

:::solution
**1.** [[energy-flux-of-time-harmonic-waves|진동하는 파의 에너지 흐름]]의 (2)의 (ii)에서 $f = 0$이고, 벽에서는 그 항목의 (3)에 의해
$$
\begin{aligned}
0 &= \int_{\partial G}\operatorname{Im}(\overline{u}\,\partial_\nu u)\,d\sigma \\
&= k\int_{\partial G}\operatorname{Re}\beta\,|u|^2\,d\sigma
\end{aligned}
$$
이다. 피적분함수는 연속이고 $0$ 이상이므로 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (1)에 의해 모든 점에서 $0$이다. $\operatorname{Re}\beta(p) > 0$이면 $u(p) = 0$이고, 벽의 조건에서 $\partial_\nu u(p) = 0$이다.

**2.** 평평한 조각 $\Gamma$는 $B(q, \delta)$에서 $\langle x - q, \theta \rangle = 0$인 점 전체이고 거기서 $\nu = -\theta$이다. 1에 의해 $\Gamma$에서 $u = 0$이고 $\langle \operatorname{grad} u, \theta \rangle = 0$이다. $u$와 일계 편도함수는 $\overline{G}$까지 연속이므로 [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (4)의 (ii)에 의해 $G$에서 $u = 0$이다.

벽의 나머지가 모두 단단해도($\beta = 0$) 그렇다. 소리를 삼키는 평평한 창 하나가 있으면, 원천 없이 저 혼자 울리는 소리는 어떤 $k$에서도 없다. 창에서는 소리가 $0$이어야 하고, 창에서 값과 기울기가 함께 $0$인 해는 방 전체에서 $0$이기 때문이다.

**3.** $\operatorname{Re}\beta \le 0$이면 위의 적분은 $0$ 이하인 함수의 적분이므로 역시 피적분함수가 $0$이고, $\operatorname{Re}\beta < 0$인 조각에서 같은 결론을 얻는다. 벽 전체의 부호가 한쪽이기만 하면 된다. 한 곳에서는 양수이고 다른 곳에서는 음수이면 한 곳에서 들어온 에너지가 다른 곳으로 나갈 수 있어 이 논법이 통하지 않는다.

$\operatorname{Re}\beta = 0$이면 적분이 아무것도 말해 주지 않고, 결론도 거짓일 수 있다. 원점을 중심으로 반지름이 $a$인 공($n = 3$)에서 $u(x) = \frac{\sin(kr)}{r}$은 [[mean-value-property-for-the-helmholtz-equation|헬름홀츠 방정식의 평균값 성질]]의 (3)의 $g$의 $k$배이므로 매끄러운 해이다. $\tan(ka) = ka$이면 $r = a$에서 도함수 $\frac{k\cos(ka)}{a} - \frac{\sin(ka)}{a^2}$가 $0$이므로 $\beta = 0$인 단단한 벽의 조건을 만족한다.
:::

:::exercise[어느 정리로 답하는가]
다음 물음마다 이 단원의 어느 정리로 답하는지 고르고, 가정을 확인하여 답하라. $k > 0$이고 해는 $\operatorname{lap} u + k^2u = 0$의 해이다.

- (가) 평면의 원판 $B(0, \frac3k)$에서 양수인 실수값 해가 있는가?
- (나) 평면의 원판 $B(0, \frac2k)$에서 양수인 실수값 해가 있는가?
- (다) 연결 열린집합 $\Omega$의 해 $u$가 $\Omega$의 작은 공 하나에서 $\sin(kx_1)$과 같다. 다른 곳에서는 어떤가?
- (라) 해의 열 $(u_m)$이 $\Omega$의 모든 콤팩트 집합 위에서 $u$로 고르게 수렴한다. $\operatorname{Flx}_{u_m}$도 $\operatorname{Flx}_u$로 수렴하는가?
- (마) $\mathbb{R}^3$에서 $\operatorname{lap} u = u$의 유계인 복소수값 해는 무엇인가? $\operatorname{lap} u = -u$이면 어떤가?
:::

:::solution
**(가)** 없다. [[mean-value-property-for-the-helmholtz-equation|헬름홀츠 방정식의 평균값 성질]]의 (2)에서 $n = 2$이면 $r_0 = \frac{j_{0,1}}{k}$이고 $j_{0,1} = 2.4048\ldots < 3$이므로 $C(0, r_0)$은 원판에 포함된다. 따라서 $\lVert y \rVert = r_0$이고 $u(y) = 0$인 점이 있다.

**(나)** 있다. 같은 정리의 (2)는 $r_0 > \frac2k$이므로 쓸 수 없고, (3)이 예를 준다. $\operatorname{J}_0(k\lVert x \rVert)$는 $\lVert x \rVert < r_0$에서 양수이다. 정리를 쓸 수 없다는 것만으로는 답이 되지 않으므로 예를 들어야 한다.

**(다)** $\Omega$ 전체에서 $\sin(kx_1)$과 같다. $u(x) - \sin(kx_1)$은 해이고 작은 공에서 $0$이므로 [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (2)를 쓴다. $\Omega$가 연결이라는 것이 필요하다.

**(라)** 그렇다. 해의 해석성의 (3)에 의해 $u$는 해이고 $(\partial_ju_m)$도 콤팩트 집합 위에서 $\partial_ju$로 고르게 수렴한다. 콤팩트 집합 위에서 연속함수 $u$, $\partial_ju$는 유계이므로 곱 $\overline{u_m}\,\partial_ju_m$도 고르게 수렴한다. 일반적인 함수의 열에서는 값이 고르게 수렴해도 도함수가 수렴하지 않을 수 있지만, 모두 같은 $k$의 해이면 그런 일이 없다.

**(마)** $\operatorname{lap} u = u$는 $\kappa = i$인 $\operatorname{lap} u + \kappa^2u = 0$이고 $\operatorname{Im}\kappa = 1 > 0$이므로 평균값 성질의 (4)에 의해 $u = 0$뿐이다. $\operatorname{lap} u = -u$는 $\kappa = 1$이므로 이 정리를 쓸 수 없고, 실제로 [[time-harmonic-waves|한 진동수로 진동하는 파]]의 (2)의 (i)의 평면파 $e^{i\langle x, \xi \rangle}$($\lVert \xi \rVert = 1$)가 모두 유계인 해이다.
:::
