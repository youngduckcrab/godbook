---
written_by: Claude
status: reviewed
sources:
  - ref: petrunin-euclidean-plane
    loc: "13 Geometry of the h-plane, B Inradius of h-triangle, 13.7 Exercise, p.106; C Circles, horocycles, and equidistants, p.107"
  - ref: martelli-geometric-topology
    loc: "7.4.1 Ideal triangulations, Figure 7.15, p.212"
added: 2026-12-24
---

:::exercise[중심을 옮겨 가는 반원]
$L$을 쌍곡 직선 $|z| = 5$라 하고, $0$ 이상인 실수 $m$에 대하여 $L_m$을 쌍곡 직선 $|z - m| = 9$라 하자.

1. $\beta(L, L_m) = \dfrac{|m^2 - 106|}{90}$임을 보이고, $m$에 따라 두 직선의 위치를 정하라.
2. 두 직선이 수직으로 만나는 $m$과, 만나는 점에서 이루는 각 가운데 작은 것이 $\dfrac{\pi}{3}$인 $m$을 모두 구하라.
3. $m = 28$일 때 $|z - 13| = 12$가 $L$과 $L_{28}$의 공통수선임을 보이고, 공통수선이 두 직선과 만나는 점을 구하라. 두 직선 사이의 가장 짧은 거리가 $\ln 15$임을 보여라.
:::

:::solution
**(1)** $L$과 $L_m$의 계수 $(1, 0, -25)$와 $(1, -2m, m^2 - 81)$을 정규화하면
$$
\begin{aligned}
n &= \tfrac{1}{10}(1, 0, -25), \\
n_m &= \tfrac{1}{18}(1, -2m, m^2 - 81)
\end{aligned}
$$
이다. [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]]의 (7)의 짝은
$$
\begin{aligned}
\langle n, n_m \rangle &= \frac{-2(m^2 - 81) + 50}{180} \\
&= \frac{106 - m^2}{90}
\end{aligned}
$$
이므로 $\beta(L, L_m) = \tfrac{|m^2 - 106|}{90}$이다. 이 값이 $1$인 것은 $m^2 = 16$이거나 $m^2 = 196$일 때이고, $1$보다 작은 것은 $16 < m^2 < 196$일 때이다. $m = 0$이어도 반지름이 다르므로 $L \ne L_m$이다. [[relative-position-of-hyperbolic-lines|두 쌍곡 직선의 위치와 공통수선]]의 (1)에 의해 다음과 같다.

- $4 < m < 14$이면 한 점에서 만난다.
- $m = 4$이거나 $m = 14$이면 만나지 않고 이상점을 하나 함께 갖는다. 함께 갖는 이상점은 차례로 $\jmath(-5)$와 $\jmath(5)$이다.
- $0 \le m < 4$이거나 $14 < m$이면 만나지도 않고 이상점을 함께 갖지도 않는다.

**(2)** 만나는 경우 네 각은 $\arccos\beta$가 둘, $\pi - \arccos\beta$가 둘이다(위치와 공통수선의 (2)). 수직인 것은 $\beta = 0$, 곧 $m = \sqrt{106}$일 때이다. 작은 각이 $\tfrac{\pi}{3}$인 것은 $\beta = \tfrac{1}{2}$, 곧 $|m^2 - 106| = 45$일 때이므로 $m = \sqrt{61}$과 $m = \sqrt{151}$이다. 세 값은 모두 $4$와 $14$ 사이에 있다.

**(3)** $K$를 $|z - 13| = 12$라 하면 계수는 $(1, -26, 25)$이다. $L$, $L_{28}$의 계수 $(1, 0, -25)$, $(1, -56, 703)$과의 짝은
$$
\begin{gathered}
0 - 2 \cdot (-25) - 2 \cdot 25 = 0, \\
26 \cdot 56 - 2 \cdot 703 - 2 \cdot 25 = 0
\end{gathered}
$$
이다. 정규화하면 짝에 양수가 곱해질 뿐이므로 [[perpendicular-to-a-hyperbolic-line|수선과 직선까지의 거리]]의 (4)에 의해 $K$는 두 직선과 모두 수직이다.

$K$의 점은 $|z|^2 = 26\operatorname{Re} z - 25$를 만족한다. $L$에서는 $|z|^2 = 25$이므로 $\operatorname{Re} z = \tfrac{25}{13}$이고, $L_{28}$에서는 $|z|^2 = 56\operatorname{Re} z - 703$이므로 $\operatorname{Re} z = \tfrac{678}{30} = \tfrac{113}{5}$이다. 허수부를 셈하면 두 점은
$$
\begin{aligned}
p &= \frac{25 + 60i}{13}, \\
p' &= \frac{113 + 36i}{5}
\end{aligned}
$$
이다. 위치와 공통수선의 (4)에 의해 가장 짧은 거리 $\delta = d_{\mathfrak{H}}(p, p')$은 $\cosh\delta = \beta(L, L_{28}) = \tfrac{678}{90} = \tfrac{113}{15}$을 만족한다. $113^2 - 15^2 = 112^2$이므로 $\sinh\delta = \tfrac{112}{15}$이고
$$
\delta = \ln\frac{113 + 112}{15} = \ln 15
$$
이다.
:::

:::exercise[두 점까지의 거리로 정한 세 집합]
$\mu > 1$인 실수 $\mu$에 대하여 $p = i$, $q = \mu i$, $D = d_{\mathfrak{H}}(p, q) = \ln\mu$라 하자. $\mathfrak{H}$의 점 $z$에 대하여 $x_p = \cosh d_{\mathfrak{H}}(z, p)$, $x_q = \cosh d_{\mathfrak{H}}(z, q)$로 쓴다.

1. 양의 실수 $\lambda$에 대하여 $\{z : x_p = \lambda x_q\}$가 공집합이 아닌 것은 정확히 $\dfrac{1}{\mu} < \lambda < \mu$일 때이고, 그때 허수축과 수직인 쌍곡 직선임을 보여라.
2. $k > 2\cosh\dfrac{D}{2}$이면 $\{z : x_p + x_q = k\}$는 $p$와 $q$의 쌍곡 중점을 중심으로 하는 쌍곡원임을 보이고 반지름을 구하라. $k \le 2\cosh\dfrac{D}{2}$이면 어떤 집합인가?
3. $k$가 $0$이 아닌 실수이면 $\{z : x_p - x_q = k\}$는 $p$와 $q$의 쌍곡 수직이등분선의 등거리곡선임을 보이고 그 거리를 구하라.
4. $p$, $q$가 $\mathfrak{H}$의 아무 서로 다른 두 점일 때 (1)–(3)은 어떻게 되는가?
:::

:::solution
$z \in \mathfrak{H}$에 대하여 $y = \operatorname{Im} z$라 하자. [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)에 의해
$$
x_p = \frac{|z|^2 + 1}{2y}, \quad x_q = \frac{|z|^2 + \mu^2}{2\mu y}
$$
이다. 또 $\exp\tfrac{D}{2} = \sqrt{\mu}$이므로 $2\cosh\tfrac{D}{2} = \tfrac{\mu + 1}{\sqrt{\mu}}$, $2\sinh\tfrac{D}{2} = \tfrac{\mu - 1}{\sqrt{\mu}}$이다.

**(1)** $x_p = \lambda x_q$에 $2\mu y$를 곱해 정리하면
$$
(\mu - \lambda)|z|^2 = \mu(\lambda\mu - 1)
$$
이다. $\lambda \ge \mu$이면 $\lambda\mu > 1$이므로 왼쪽은 $0$ 이하, 오른쪽은 양수이다. $\lambda \le \tfrac{1}{\mu}$이면 $\lambda < \mu$이므로 왼쪽은 양수, 오른쪽은 $0$ 이하이다. 두 경우에는 이런 $z$가 없다. $\tfrac{1}{\mu} < \lambda < \mu$이면 이 집합은
$$
|z| = \sqrt{\frac{\mu(\lambda\mu - 1)}{\mu - \lambda}}
$$
인 반원이고, [[perpendicular-to-a-hyperbolic-line|수선과 직선까지의 거리]]의 (4)에 의해 허수축과 수직이다.

**(2)** $x_p + x_q = k$에 $2\mu y$를 곱하고 $\mu + 1$로 나누면
$$
|z|^2 - 2Yy + \mu = 0, \quad Y = \frac{k\mu}{\mu + 1}
$$
이고, 곧 $|z - iY|^2 = Y^2 - \mu$이다. $k > 2\cosh\tfrac{D}{2}$인 것은 $Y > \sqrt{\mu}$인 것과 같다. 이때 $R = \sqrt{Y^2 - \mu}$는 $Y$보다 작으므로 [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (2)에 의해 이 집합은 중심이 $i\sqrt{Y^2 - R^2} = i\sqrt{\mu}$인 쌍곡원이다. $i\sqrt{\mu}$에서 $i$와 $\mu i$까지의 거리는 모두 $\tfrac{1}{2}\ln\mu$이므로 이 점은 $p$와 $q$의 쌍곡 중점이다. 반지름 $r$는 $\tanh r = \tfrac{R}{Y}$를 만족하므로
$$
\begin{aligned}
\cosh r &= \frac{Y}{\sqrt{Y^2 - R^2}} = \frac{Y}{\sqrt{\mu}} \\
&= \frac{k}{2\cosh(D/2)}
\end{aligned}
$$
이다. $k = 2\cosh\tfrac{D}{2}$이면 $Y = \sqrt{\mu}$이고 집합은 $\{i\sqrt{\mu}\}$이다. $k < 2\cosh\tfrac{D}{2}$이면 $k \le 0$일 때는 $x_p + x_q > 0$이므로, $k > 0$일 때는 $Y^2 < \mu$이므로 공집합이다.

**(3)** $x_p - x_q = k$에 $2\mu y$를 곱해 정리하면
$$
\begin{aligned}
&(\mu - 1)|z|^2 - 2k\mu y \\
&\quad - \mu(\mu - 1) = 0
\end{aligned}
$$
이다. $Y = \tfrac{k\mu}{\mu - 1}$로 두면 $|z - iY|^2 = Y^2 + \mu$이고, 이 유클리드 원의 반지름은 $|Y|$보다 크므로 $\mathfrak{H}$에 드는 점은 무한히 많다. 따라서 이 집합은 계수가 $(A, B, E, C) = (\mu - 1, 0, -2k\mu, -\mu(\mu - 1))$인 둥근 집합이다. $\Delta = 4\mu(\mu - 1)^2 > 0$이고 $E \ne 0$이므로 [[hyperbolic-cycles|원과 호로사이클과 등거리곡선]]의 (1)에 의해, 계수가 $(\mu - 1, 0, -\mu(\mu - 1))$인 쌍곡 직선 $|z| = \sqrt{\mu}$에서 거리가
$$
\begin{aligned}
\operatorname{arsinh}\frac{|E|}{\sqrt{\Delta}} &= \operatorname{arsinh}\frac{|k|\sqrt{\mu}}{\mu - 1} \\
&= \operatorname{arsinh}\frac{|k|}{2\sinh(D/2)}
\end{aligned}
$$
인 등거리곡선이다. $|z| = \sqrt{\mu}$는 $x_p = x_q$인 점의 집합, 곧 $p$와 $q$의 쌍곡 수직이등분선이다($k = 0$으로 둔 식이다).

**(4)** $D = d_{\mathfrak{H}}(p, q)$, $\mu = \exp(D)$로 두면 $d_{\mathfrak{H}}(i, \mu i) = D$이므로 [[hyperbolic-isometry|쌍곡 등거리사상]]의 (4)에 의해 $p$를 $i$로, $q$를 $\mu i$로 보내는 $h_B$가 있다. $h_B$는 거리를 보존하고 쌍곡 직선, 쌍곡원, 등거리곡선을 같은 종류의 집합으로 보내며 수직과 중점을 지킨다. 그러므로 $\mu$ 대신 $\exp(D)$를, 허수축 대신 $p$와 $q$를 지나는 쌍곡 직선을 쓰면 (1)–(3)이 그대로 성립한다. 거리의 쌍곡코사인의 비, 합, 차를 정하는 일이 차례로 쌍곡 직선, 쌍곡원, 등거리곡선을 준다.
:::

:::exercise[한 직선을 따라가며 잰 다른 직선까지의 거리]
$L$과 $L'$이 서로 다른 쌍곡 직선이고 $\sigma$가 $L$의 거리 매개라 하자. 실수 $s$에 대하여 $\delta(s) = \operatorname{dist}(\sigma(s), L')$으로 쓰고 $\beta = \beta(L, L')$이라 한다.

1. 둘 다 $0$은 아닌 실수 $a$, $c$가 있어 $\beta^2 = 1 + 4ac$이고 모든 실수 $s$에서 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   &\sinh\delta(s) \\
   &\quad = |a\exp(s) + c\exp(-s)|
   \end{aligned}
   $$
2. 실수 $s_0$이 있어, 두 직선이 작은 각 $\theta$로 만나면 $\sinh\delta(s) = \sin\theta\,\sinh|s - s_0|$이고, 공통수선이 있고 가장 짧은 거리가 $\delta_0$이면 $\sinh\delta(s) = \sinh\delta_0\cosh(s - s_0)$임을 보여라. 여기서 작은 각은 네 각 가운데 $\dfrac{\pi}{2}$ 이하인 것이다. 이상점을 함께 가지면 어떻게 되는가?
3. 쌍곡 직선 $K$의 서로 다른 세 점에서 쌍곡 직선 $K'$까지의 거리가 모두 같으면 $K = K'$임을 보여라. 세 점을 두 점으로 바꾸면 거짓임을 보여라.
:::

:::solution
**(1)** $\sigma(0)$을 $i$로, $\sigma(1)$을 $i\exp(1)$로 보내는 $h_B$가 있다([[hyperbolic-isometry|쌍곡 등거리사상]]의 (4)). 두 점을 지나는 $L$은 허수축으로 가고 $h_B \circ \sigma$는 허수축의 거리 매개이므로, [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (1)에 의해 $h_B(\sigma(s)) = i\exp(s)$이다. $h_B(L')$의 정규화된 계수를 $n' = (a, b, c)$라 하면 $h_B$는 거리를 보존하므로 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]]의 (5)에 의해
$$
\begin{aligned}
\sinh\delta(s) &= |f_{n'}(i\exp(s))| \\
&= |a\exp(s) + c\exp(-s)|
\end{aligned}
$$
이다. 허수축의 계수가 $(0, 1, 0)$이고 짝은 $h_B$로 옮겨도 그대로이므로(같은 항목의 (6), (7)) $\beta = |b|$이고 $\beta^2 = b^2 = 1 + 4ac$이다. $a = c = 0$이면 $h_B(L')$이 허수축이 되어 $L = L'$이므로 그런 일은 없다.

**(2)** $ac \ne 0$이면 $s_0 = \tfrac{1}{2}\ln\bigl|\tfrac{c}{a}\bigr|$로 두자. $|a|\exp(s_0) = |c|\exp(-s_0) = \sqrt{|ac|}$이다.

두 직선이 만나면 $\beta < 1$이고 $\theta = \arccos\beta$이다([[relative-position-of-hyperbolic-lines|두 쌍곡 직선의 위치와 공통수선]]의 (1), (2)). $ac = \tfrac{\beta^2 - 1}{4} < 0$이므로 $a$와 $c$의 부호가 다르고
$$
\begin{aligned}
\sinh\delta(s) &= 2\sqrt{|ac|}\,\bigl|\sinh(s - s_0)\bigr| \\
&= \sqrt{1 - \beta^2}\,\sinh|s - s_0| \\
&= \sin\theta\,\sinh|s - s_0|
\end{aligned}
$$
이다. 공통수선이 있으면 $\beta = \cosh\delta_0 > 1$이고(같은 항목의 (4), (5)) $a$와 $c$의 부호가 같으므로
$$
\begin{aligned}
\sinh\delta(s) &= 2\sqrt{ac}\,\cosh(s - s_0) \\
&= \sqrt{\beta^2 - 1}\,\cosh(s - s_0) \\
&= \sinh\delta_0\cosh(s - s_0)
\end{aligned}
$$
이다. 이상점을 함께 가지면 $\beta = 1$이고 $ac = 0$이므로, 양의 실수 $k$가 있어 모든 $s$에서 $\sinh\delta(s) = k\exp(s)$이거나 모든 $s$에서 $\sinh\delta(s) = k\exp(-s)$이다.

**(3)** $K \ne K'$이라 하고 $K$, $K'$을 $L$, $L'$으로 놓자. $\sinh$는 순증가이므로 $\delta(s)$가 같은 것과 $\sinh\delta(s)$가 같은 것은 같은 말이다. 두 직선이 만나거나 공통수선이 있으면 (2)의 식에 의해 $\delta(s) = \delta(s')$인 것은 정확히 $|s - s_0| = |s' - s_0|$일 때이므로, 한 값을 갖는 $s$는 많아야 둘이다. 이상점을 함께 가지면 $\delta$가 순단조이므로 많아야 하나이다. 따라서 서로 다른 세 점에서 거리가 같을 수 없다. 거꾸로 $K = K'$이면 거리는 어디서나 $0$이다.

두 점으로는 모자란다. $K$가 허수축이고 $K'$이 $|z - 2| = 1$이면 정규화된 계수는 $\bigl(\tfrac{1}{2}, -2, \tfrac{3}{2}\bigr)$이고 $\sinh\operatorname{dist}(ti, K') = \tfrac{1}{2}\bigl(t + \tfrac{3}{t}\bigr)$이다. $t = 1$과 $t = 3$에서 이 값은 모두 $2$이지만 $K \ne K'$이다.
:::

:::exercise[직각의 두 변 위에 세운 수선]
쌍곡 직선 $K$와 $L$이 점 $q$에서 수직으로 만난다. $h$, $h'$이 양의 실수이고 $p \in K$, $p' \in L$이며 $d_{\mathfrak{H}}(q, p) = h$, $d_{\mathfrak{H}}(q, p') = h'$이라 하자. $M$은 $p$를 지나고 $K$와 수직인 쌍곡 직선, $M'$은 $p'$을 지나고 $L$과 수직인 쌍곡 직선이다.

1. $\beta(M, M') = \sinh h\sinh h'$임을 보여라.
2. $M$과 $M'$이 만날 조건, 이상점을 함께 가질 조건, 공통수선을 가질 조건을 $h$와 $h'$으로 나타내라. $h = h'$이면 $h$가 어떤 범위에 있을 때 만나는가?
3. $M$과 $M'$이 $r$에서 만나면 $\cos\angle_r(p, p') = \sinh h\sinh h'$임을 보여라.
4. 양의 실수 $t$에 대하여 $\varphi(t) = \arccos(\tanh t)$라 하자. $M$과 $M'$이 이상점을 함께 갖는 것은 정확히 $\varphi(h) + \varphi(h') = \dfrac{\pi}{2}$일 때임을 보여라.
:::

:::solution
**(1)** [[hyperbolic-line|쌍곡 직선]]의 (6)에 의해 $K$를 허수축으로, $q$를 $i$로 보내는 등거리사상이 있다. $L$은 $i$를 지나고 허수축과 수직인 $|z| = 1$로 간다([[perpendicular-to-a-hyperbolic-line|수선과 직선까지의 거리]]의 (4)와 (7)). $z$를 $-1/z$로 보내는 사상과 $\operatorname{ref}_0$은 허수축과 $|z| = 1$을 저마다 자신으로 보내고, 앞의 것은 허수축에서 $i$의 위와 아래를, 뒤의 것은 $|z| = 1$에서 왼쪽과 오른쪽을 맞바꾼다. 그러므로
$$
\begin{aligned}
p &= i\exp(h), \\
p' &= \tanh h' + \frac{i}{\cosh h'}
\end{aligned}
$$
라 해도 된다. 실제로 $|p'| = 1$이고 $\cosh d_{\mathfrak{H}}(i, p') = \tfrac{1 + 1}{2\operatorname{Im} p'} = \cosh h'$이며, $|z| = 1$에서 실수부가 양수이고 $i$에서의 거리가 $h'$인 점은 하나이다.

$M$은 $|z| = \exp(h)$이다. $M'$은
$$
\Bigl|z - \frac{\cosh h'}{\sinh h'}\Bigr| = \frac{1}{\sinh h'}
$$
이다. 이 반원의 계수는 $\bigl(1, -\tfrac{2\cosh h'}{\sinh h'}, 1\bigr)$이고, $p'$을 넣으면 $1 - 2 + 1 = 0$이며, $|z| = 1$의 계수 $(1, 0, -1)$과의 짝이 $-2 + 2 = 0$이기 때문이다. 정규화된 계수는
$$
\begin{aligned}
n &= \frac{1}{2\exp(h)}\bigl(1, 0, -\exp(2h)\bigr), \\
n' &= \frac{\sinh h'}{2}\Bigl(1, -\frac{2\cosh h'}{\sinh h'}, 1\Bigr)
\end{aligned}
$$
이고
$$
\begin{aligned}
\langle n, n' \rangle &= \frac{\sinh h'}{4\exp(h)}\bigl(-2 + 2\exp(2h)\bigr) \\
&= \sinh h\sinh h'
\end{aligned}
$$
이다. 이 값은 양수이므로 $\beta(M, M')$이다.

**(2)** $p' \notin M$이므로 $M \ne M'$이다. [[relative-position-of-hyperbolic-lines|두 쌍곡 직선의 위치와 공통수선]]의 (1)과 (5)에 의해 만나는 것은 $\sinh h\sinh h' < 1$일 때, 이상점을 함께 갖는 것은 $\sinh h\sinh h' = 1$일 때, 공통수선을 갖는 것은 $\sinh h\sinh h' > 1$일 때이다. $h = h'$이면 만나는 것은 $\sinh h < 1$, 곧 $h < \ln(1 + \sqrt{2})$일 때이다.

**(3)** (1)의 자리에서 $f_{n'}(p) = \tfrac{\sinh h'}{2\exp(h)}(\exp(2h) + 1) > 0$이고, $|p'| = 1 < \exp(h)$이므로 $f_n(p') < 0$이다. [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]]의 (7)의 $R = \{u \in M : f_{n'}(u) \ge 0\}$은 $r$에서 $p$를 향한 반직선이고, $R' = \{u \in M' : f_n(u) \ge 0\}$은 $r$에서 시작하는 $M'$의 두 반직선 가운데 $p'$을 품지 않는 것이다. 둘 사이의 각은 $\arccos(-\langle n, n' \rangle)$이므로, $p'$을 향한 반직선과의 각은
$$
\begin{aligned}
\angle_r(p, p') &= \pi - \arccos(-\langle n, n' \rangle) \\
&= \arccos(\sinh h\sinh h')
\end{aligned}
$$
이다([[hyperbolic-angle|쌍곡 각]]의 (7), [[inverse-cosine|아크코사인]]의 (3)). 이 각은 언제나 $\tfrac{\pi}{2}$보다 작다.

**(4)** [[angle-of-parallelism|평행각]]의 (1), (2)에 의해 $0 < \varphi(t) < \tfrac{\pi}{2}$이고 $\cos\varphi(t) = \tanh t$, $\sin\varphi(t) = \tfrac{1}{\cosh t}$이다. $\varphi(h')$과 $\tfrac{\pi}{2} - \varphi(h)$는 모두 $0$과 $\tfrac{\pi}{2}$ 사이에 있으므로 둘이 같은 것은 코사인이 같은 것, 곧 $\tanh h' = \tfrac{1}{\cosh h}$과 같은 말이다. 양변이 양수이므로 제곱하면
$$
\frac{(\sinh h')^2}{1 + (\sinh h')^2} = \frac{1}{1 + (\sinh h)^2}
$$
이고, 정리하면 $(\sinh h\sinh h')^2 = 1$이다. (2)에 의해 이것이 이상점을 함께 가질 조건이다.
:::

:::exercise[서로 접하는 세 호로사이클]
서로 다른 두 호로사이클이 정확히 한 점에서 만날 때 두 호로사이클이 **접한다**고 하자.

1. $t$가 실수이고 $c$, $R$가 양의 실수일 때, 호로사이클 $\operatorname{Im} z = c$와 $|z - (t + iR)| = R$가 접하는 것은 정확히 $c = 2R$일 때임을 보여라.
2. $t \ne t'$이고 $R$, $R'$이 양의 실수일 때, $\jmath(t)$를 중심으로 하고 유클리드 반지름이 $R$인 호로사이클과 $\jmath(t')$을 중심으로 하고 유클리드 반지름이 $R'$인 호로사이클이 접하는 것은 정확히 $(t - t')^2 = 4RR'$일 때임을 보여라.
3. $X_1$, $X_2$, $X_3$이 서로 다른 이상점이면, $X_j$를 중심으로 하는 호로사이클 $H_j$($j = 1, 2, 3$)를 셋이 둘씩 모두 접하게 고르는 방법이 정확히 하나 있음을 보여라.
4. (3)의 세 접점은 언제나 세 변의 길이가 모두 $\operatorname{arcosh}\dfrac{3}{2}$인 쌍곡 삼각형을 이룸을 보여라.
:::

:::solution
**(1)** $z = x + ic$가 둘째 호로사이클에 드는 것은 $(x - t)^2 = R^2 - (c - R)^2 = c(2R - c)$일 때이다. 이런 실수 $x$는 $c < 2R$이면 둘, $c = 2R$이면 하나, $c > 2R$이면 없다.

**(2)** 둘째 호로사이클을 $H'$, 첫째를 $H$라 하고 $s = t - t' \ne 0$으로 두자. $u = z - t'$로 쓰면 $z \in H'$은 $|u|^2 = 2R'\operatorname{Im} u$와, $z \in H$는 $|u - s|^2 = 2R\operatorname{Im} u$와 같다. $w = -1/u$라 하면 $\operatorname{Im} w = \tfrac{\operatorname{Im} u}{|u|^2}$이므로 앞의 식은 $\operatorname{Im} w = \tfrac{1}{2R'}$이 된다. 뒤의 식에 $u = -1/w$를 넣고 $|w|^2$을 곱하면 $|1 + sw|^2 = 2R\operatorname{Im} w$, 곧
$$
\Bigl|w + \frac{1}{s}\Bigr|^2 = \frac{2R}{s^2}\operatorname{Im} w
$$
이다. 이것은 $\jmath(-1/s)$를 중심으로 하고 유클리드 반지름이 $\tfrac{R}{s^2}$인 호로사이클이다. $z$를 $w$로 보내는 함수는 전단사이므로 두 호로사이클이 만나는 점의 개수는 그대로이고, (1)에 의해 접하는 것은 정확히 $\tfrac{1}{2R'} = \tfrac{2R}{s^2}$, 곧 $s^2 = 4RR'$일 때이다.

**(3)** $AX_3 = [1 : 0]$이고 성분이 실수이며 $\det A > 0$인 $A$가 있다([[horocycle|호로사이클]]의 (1)). $h_A$는 전단사인 등거리사상이고 호로사이클을 호로사이클로 보내며 중심도 함께 옮긴다(같은 항목의 (2)). 그러므로 $X_3 = [1 : 0]$, $X_1 = \jmath(t)$, $X_2 = \jmath(t')$, $t \ne t'$이라 해도 된다. $H_3$은 $\operatorname{Im} z = c$이고, $H_1$, $H_2$의 유클리드 반지름을 $R$, $R'$이라 하자. 중심이 다르므로 셋은 서로 다르다. (1)과 (2)에 의해 둘씩 접하는 것은 정확히
$$
\begin{gathered}
c = 2R, \quad c = 2R', \\
(t - t')^2 = 4RR'
\end{gathered}
$$
일 때이고, 이것을 만족하는 양의 실수는 $R = R' = \tfrac{|t - t'|}{2}$, $c = |t - t'|$ 하나뿐이다.

**(4)** (3)의 자리에서 $s = |t - t'|$이라 하자. $H_3$과 $H_1$, $H_3$과 $H_2$의 접점은 $t + is$, $t' + is$이고, $H_1$과 $H_2$의 접점은 $\tfrac{t + t'}{2} + \tfrac{is}{2}$이다. 마지막 점은 두 유클리드 중심 $t + \tfrac{is}{2}$, $t' + \tfrac{is}{2}$에서 모두 $\tfrac{s}{2}$만큼 떨어져 있기 때문이다. [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)에 의해 앞의 두 점의 거리의 쌍곡코사인은 $1 + \tfrac{s^2}{2s^2} = \tfrac{3}{2}$이고, 셋째 점과 앞의 두 점 가운데 하나의 거리의 쌍곡코사인은
$$
1 + \frac{s^2/4 + s^2/4}{2 \cdot s \cdot s/2} = \frac{3}{2}
$$
이다. 세 거리가 모두 같은 양수이므로 하나가 나머지 둘의 합이 될 수 없고, 세 점은 한 쌍곡 직선 위에 있지 않다([[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (2)). 등거리사상은 거리를 보존하므로 처음의 세 접점도 같다.
:::

:::exercise[세 변의 반으로 외접원을 알아보기]
쌍곡 삼각형의 세 변의 길이를 $a$, $b$, $c$라 하고 $a \le c$, $b \le c$라 하자. $u = \sinh\dfrac{a}{2}$, $v = \sinh\dfrac{b}{2}$, $w = \sinh\dfrac{c}{2}$로 둔다.

1. 세 꼭짓점이 한 호로사이클에 들면 $w = u + v$임을 보여라.
2. 세 꼭짓점이 한 등거리곡선에 들면 $w > u + v$임을 보여라.
3. 외접원이 있으면 $w < u + v$임을 보여라.
4. 세 부등식과 등식으로 외접원이 있는지 정할 수 있음을 설명하고, 두 변의 길이가 $2\ln 2$이고 외접원이 없는 쌍곡 삼각형의 나머지 변의 길이의 범위를 구하라.
:::

:::solution
**(1)** 등거리사상으로 옮겨 호로사이클을 $\operatorname{Im} z = 1$이라 해도 된다([[horocycle|호로사이클]]의 (2)). 세 꼭짓점의 실수부를 $x_1 < x_2 < x_3$이라 하면 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (2)에 의해 두 점 사이의 거리의 반의 쌍곡사인은 실수부의 차의 반이다. 가장 큰 것은 $\tfrac{x_3 - x_1}{2}$이고 이것은 나머지 둘 $\tfrac{x_2 - x_1}{2}$, $\tfrac{x_3 - x_2}{2}$의 합이다.

**(2)** 등거리곡선이 허수축에서 거리가 $\rho$인 것이라 해도 된다. [[hyperbolic-cycles|원과 호로사이클과 등거리곡선]]의 (4)에 의해 그 점은 양의 실수 $y$에 대한 $y(\varepsilon\sinh\rho + i)$이고, $\varepsilon$은 $1$과 $-1$ 가운데 곡선마다 정해진 하나이다. 허수부가 $y < y'$인 두 점의 거리의 반의 쌍곡사인은
$$
\begin{aligned}
&\frac{(y' - y)\cosh\rho}{2\sqrt{yy'}} \\
&\quad = \cosh\rho\,\sinh\Bigl(\frac{1}{2}\ln\frac{y'}{y}\Bigr)
\end{aligned}
$$
이다. 세 꼭짓점의 허수부를 $y_1 < y_2 < y_3$이라 하고 $g = \tfrac{1}{2}\ln\tfrac{y_2}{y_1}$, $g' = \tfrac{1}{2}\ln\tfrac{y_3}{y_2}$으로 두면 둘 다 양수이고
$$
\begin{aligned}
\sinh(g + g') &= \sinh g\cosh g' \\
&\quad + \cosh g\sinh g' \\
&> \sinh g + \sinh g'
\end{aligned}
$$
이다. $\cosh\rho$를 곱하면 $w > u + v$이다.

**(3)** 외심을 $p$, 외접원의 반지름을 $r$, $t = \tanh\tfrac{r}{2}$라 하자. [[disc-model-of-hyperbolic-distance|원판 모형]]의 (1), (3)에 의해 $\operatorname{Cay}_p$는 세 꼭짓점을 $t\exp(i\theta_j)$로 보낸다. 여기서 $\theta_1 < \theta_2 < \theta_3 < \theta_1 + 2\pi$로 잡는다. $|\exp(i\theta) - \exp(i\theta')| = 2\bigl|\sin\tfrac{\theta - \theta'}{2}\bigr|$이므로 원판 모형의 (2)에 의해 두 꼭짓점의 거리의 반의 쌍곡사인은
$$
\begin{aligned}
&\frac{t|\exp(i\theta_j) - \exp(i\theta_k)|}{1 - t^2} \\
&\quad = \sinh r\,\Bigl|\sin\frac{\theta_j - \theta_k}{2}\Bigr|
\end{aligned}
$$
이다($\tfrac{2t}{1 - t^2} = \sinh r$). $A = \tfrac{\theta_2 - \theta_1}{2}$, $B = \tfrac{\theta_3 - \theta_2}{2}$로 두면 $A$, $B$는 양수이고 $A + B < \pi$이므로 $\sin A$, $\sin B$, $\sin(A + B)$는 모두 양수이고, $\cos A$, $\cos B$, $\cos(A + B)$의 절댓값은 모두 $1$보다 작다. 따라서
$$
\begin{aligned}
&\sin(A + B) \\
&\quad = \sin A\cos B + \cos A\sin B \\
&\quad < \sin A + \sin B, \\
&\sin A \\
&\quad = \sin(A + B)\cos B \\
&\qquad - \cos(A + B)\sin B \\
&\quad < \sin(A + B) + \sin B
\end{aligned}
$$
이고 $A$와 $B$를 바꾸어도 같다. 셋 가운데 어느 것이든 나머지 둘의 합보다 작으므로 $w < u + v$이다.

**(4)** [[circumscribed-circle-of-a-hyperbolic-triangle|쌍곡 삼각형의 외접원]]의 (1)에 의해 (1), (2), (3)의 가정 가운데 정확히 하나가 성립한다. 결론 $w = u + v$, $w > u + v$, $w < u + v$는 둘이 함께 성립하지 않으므로 거꾸로도 성립한다. 특히 외접원이 있는 것은 정확히 $w < u + v$일 때이다.

두 변의 길이가 $2\ln 2$이고 나머지 변의 길이가 $l$이라 하자. $\sinh\ln 2 = \tfrac{3}{4}$이다. $l \le 2\ln 2$이면 가장 긴 변의 $w$는 $\tfrac{3}{4}$이고 나머지 둘의 합은 $\tfrac{3}{4}$보다 크므로 외접원이 있다. $l > 2\ln 2$이면 외접원이 없는 것은 $\sinh\tfrac{l}{2} \ge \tfrac{3}{2}$일 때이다. 삼각형이 있으려면 $l < 4\ln 2$여야 하고 이것으로 충분하다([[hyperbolic-triangle-from-sides-or-angles|세 변이나 세 각으로 정해지는 삼각형]]의 (2)). $\sinh(2\ln 2) = \tfrac{15}{8} > \tfrac{3}{2}$이므로 구하는 범위는
$$
\begin{aligned}
2\ln\frac{3 + \sqrt{13}}{2} &\le l \\
&< 4\ln 2
\end{aligned}
$$
이다. 왼쪽 끝은 $2\operatorname{arsinh}\tfrac{3}{2}$이고 약 $2.390$, 오른쪽 끝은 약 $2.773$이다.
:::

:::exercise[내접원의 접점까지의 길이]
$PQR$가 쌍곡 삼각형이고 변의 길이와 각을 늘 쓰던 대로 $a$, $b$, $c$, $\alpha$, $\beta$, $\gamma$라 하자. $I$는 내심, $r$는 내접원의 반지름이고, $I$에서 $L_P$, $L_Q$, $L_R$에 그은 수선의 발을 차례로 $T_P$, $T_Q$, $T_R$라 한다.

1. $d_{\mathfrak{H}}(P, T_Q) = d_{\mathfrak{H}}(P, T_R) = \dfrac{b + c - a}{2}$임을 보여라.
2. 다음을 보여라.
   $$
   \begin{aligned}
   &\tanh r \\
   &\quad = \sinh\frac{b + c - a}{2} \cdot \frac{\sin(\alpha/2)}{\cos(\alpha/2)}
   \end{aligned}
   $$
3. $P = 5i$, $Q = 7 + 12i$, $R = 12i$일 때 $\tanh r = \dfrac{7}{30\sqrt{2}}$임을 보이고, $\beta$로 셈한 값도 같음을 확인하라.
:::

:::solution
[[inscribed-circle-of-a-hyperbolic-triangle|쌍곡 삼각형의 내접원]]의 (2)에 의해 세 발은 모두 꼭짓점이 아닌 변의 점이다.

**(1)** [[perpendicular-to-a-hyperbolic-line|수선과 직선까지의 거리]]의 (2)를 $I$와 $L_Q$, $I$와 $L_R$에 쓰면
$$
\begin{aligned}
&\cosh d_{\mathfrak{H}}(I, P) \\
&\quad = \cosh r\cosh d_{\mathfrak{H}}(T_Q, P) \\
&\quad = \cosh r\cosh d_{\mathfrak{H}}(T_R, P)
\end{aligned}
$$
이므로 두 거리는 같다. 이 값을 $x$라 하고, $Q$, $R$에서 같은 방법으로 얻는 값을 $y$, $x'$이라 하자. 발은 변의 점이므로 $c = x + y$, $a = y + x'$, $b = x' + x$이고, $x = \tfrac{b + c - a}{2}$이다.

**(2)** $T_R$는 $[P, Q]_{\mathfrak{H}}$의 $P$가 아닌 점이므로 $\angle_P(I, T_R) = \angle_P(I, Q) = \tfrac{\alpha}{2}$이다(내접원의 (2)). $I T_R$는 $L_R$와 수직이므로 $I P T_R$는 $T_R$에서 직각인 쌍곡 직각삼각형이고, $P$의 각이 $\tfrac{\alpha}{2}$, 그 맞은편 변의 길이가 $r$, 다른 한 변의 길이가 $x$이다. [[hyperbolic-right-triangle|쌍곡 직각삼각형]]의 (2)의 셋째 식에 의해
$$
\frac{\sin(\alpha/2)}{\cos(\alpha/2)} = \frac{\tanh r}{\sinh x}
$$
이다.

**(3)** [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)에서
$$
\begin{gathered}
\cosh a = 1 + \frac{49}{288} = \frac{337}{288}, \\
\cosh b = \frac{169}{120}, \quad \cosh c = \frac{109}{60}
\end{gathered}
$$
이고 $\sinh$의 값은 차례로 $\tfrac{175}{288}$, $\tfrac{119}{120}$, $\tfrac{91}{60}$이다. 더하면
$$
\begin{gathered}
\exp(a) = \frac{16}{9}, \quad \exp(b) = \frac{12}{5}, \\
\exp(c) = \frac{10}{3}
\end{gathered}
$$
이다. 세 값에서 $a < b + c$, $b < c + a$, $c < a + b$이므로 세 점은 한 쌍곡 직선 위에 있지 않다. [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]]의 (2)에 넣으면 $\cos\alpha = \tfrac{12}{13}$, $\cos\beta = \tfrac{253}{325}$이고, $\sin\alpha = \tfrac{5}{13}$, $\sin\beta = \tfrac{204}{325}$이다. $\tfrac{\sin(\alpha/2)}{\cos(\alpha/2)} = \tfrac{\sin\alpha}{1 + \cos\alpha}$이므로 이 비는 $\alpha$에서 $\tfrac{1}{5}$, $\beta$에서 $\tfrac{204}{578} = \tfrac{6}{17}$이다.

$\exp(b + c - a) = \tfrac{12}{5} \cdot \tfrac{10}{3} \cdot \tfrac{9}{16} = \tfrac{9}{2}$이므로
$$
\begin{aligned}
\sinh\frac{b + c - a}{2} &= \frac{1}{2}\Bigl(\frac{3}{\sqrt{2}} - \frac{\sqrt{2}}{3}\Bigr) \\
&= \frac{7}{6\sqrt{2}}
\end{aligned}
$$
이고 $\tanh r = \tfrac{7}{6\sqrt{2}} \cdot \tfrac{1}{5} = \tfrac{7}{30\sqrt{2}}$이다.

$Q$에서는 $\exp(c + a - b) = \tfrac{10}{3} \cdot \tfrac{16}{9} \cdot \tfrac{5}{12} = \tfrac{200}{81}$이므로
$$
\begin{aligned}
&\sinh\frac{c + a - b}{2} \\
&\quad = \frac{1}{2}\Bigl(\frac{10\sqrt{2}}{9} - \frac{9}{10\sqrt{2}}\Bigr) \\
&\quad = \frac{119}{180\sqrt{2}}
\end{aligned}
$$
이고, $\tfrac{6}{17}$을 곱하면 $\tfrac{7 \cdot 6}{180\sqrt{2}} = \tfrac{7}{30\sqrt{2}}$으로 같다. $r$는 약 $0.166$이다.
:::
