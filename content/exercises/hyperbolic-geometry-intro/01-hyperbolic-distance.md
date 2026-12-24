---
written_by: Claude
status: reviewed
sources:
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, Exercises 3.2 의 1, p.97"
added: 2026-12-24
---

:::exercise[반원 위의 두 점과 그 중점]
$z = -10 + 5i$, $w = 7 + 12i$라 하자.

1. $d_{\mathfrak{H}}(z, w)$를 자연로그로 나타내라.
2. $z$와 $w$를 지나는 쌍곡 직선의 중심과 반지름, 이상점을 구하라.
3. $z$와 $w$의 쌍곡 중점이 $u = -5 + 2\sqrt{30}\,i$임을 보여라.
:::

:::solution
**(1)** $|z - w|^2 = 17^2 + 7^2 = 338$이고 $2\operatorname{Im} z\operatorname{Im} w = 120$이다. [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)에 의해
$$
\begin{aligned}
\cosh d_{\mathfrak{H}}(z, w) &= 1 + \frac{338}{120} = \frac{229}{60} \\
&= \frac{1}{2}\Bigl(\frac{15}{2} + \frac{2}{15}\Bigr)
\end{aligned}
$$
이다. 오른쪽은 $\cosh\bigl(\ln\tfrac{15}{2}\bigr)$이고 두 수는 모두 $0$ 이상이므로 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (1)에 의해 $d_{\mathfrak{H}}(z, w) = \ln\tfrac{15}{2}$이다.

**(2)** $|z|^2 = 125$, $|w|^2 = 193$이다. [[hyperbolic-line|쌍곡 직선]]의 (3)이 주는 계수는
$$
\begin{aligned}
a &= -10 - 7 = -17, \\
b &= 193 - 125 = 68, \\
c &= 125 \cdot 7 - 193 \cdot (-10) \\
&= 2805
\end{aligned}
$$
이다. $-17$로 나누면 $|z|^2 - 4\operatorname{Re} z - 165 = 0$, 곧 $|z - 2| = 13$이다. 중심은 $2$, 반지름은 $13$이고, 쌍곡 직선의 (5)의 (i)에 의해 이상점은 $\jmath(-11)$과 $\jmath(15)$이다.

**(3)** $|u|^2 = 25 + 120 = 145$이다. 상반평면의 쌍곡 거리의 (1)의 둘째 식으로
$$
\begin{aligned}
\cosh d_{\mathfrak{H}}(z, u) &= \frac{125 + 145 - 100}{2 \cdot 5 \cdot 2\sqrt{30}} \\
&= \frac{17}{2\sqrt{30}}, \\
\cosh d_{\mathfrak{H}}(w, u) &= \frac{193 + 145 + 70}{2 \cdot 12 \cdot 2\sqrt{30}} \\
&= \frac{17}{2\sqrt{30}}
\end{aligned}
$$
이다. 이 값을 $C$라 하면 $2C^2 - 1 = \tfrac{289}{60} - 1 = \tfrac{229}{60}$이다. $h = d_{\mathfrak{H}}(z, u) = d_{\mathfrak{H}}(w, u)$라 하자. 쌍곡탄젠트와 역쌍곡함수의 (6)에 의해 $\cosh(2h) = 2(\cosh h)^2 - 1$이므로 $\cosh(2h) = \cosh d_{\mathfrak{H}}(z, w)$이고, 같은 항목의 (1)에 의해 $h = \tfrac{1}{2}d_{\mathfrak{H}}(z, w)$이다. [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (3)에 의해 $u$는 $z$와 $w$의 쌍곡 중점이다.
:::

:::exercise[두 유클리드 원이 만나는 자리]
실수 $a$에 대하여
$$
\begin{aligned}
K &= \{z \in \mathbb{C} : |z - 13i| \le 5\}, \\
K_a &= \{z \in \mathbb{C} : \\
&\qquad |z - (a + 17i)| \le 15\}
\end{aligned}
$$
라 하자.

1. $K$와 $K_a$가 닫힌 쌍곡 원판임을 보이고, 쌍곡 중심과 쌍곡 반지름을 구하라.
2. $p$, $q$가 $\mathfrak{H}$의 서로 다른 점이고 $r$, $s$가 양의 실수일 때, 중심이 $p$, $q$이고 반지름이 $r$, $s$인 두 닫힌 쌍곡 원판의 교집합은 $d_{\mathfrak{H}}(p, q) > r + s$이면 공집합, $d_{\mathfrak{H}}(p, q) = r + s$이면 한 점, $d_{\mathfrak{H}}(p, q) < r + s$이면 무한집합임을 보여라.
3. $K \cap K_a$가 한 점인 $a$를 (2)로 모두 구하라.
:::

:::solution
**(1)** $5 < 13$이고 $15 < 17$이다. [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (2)에 의해 $K$의 둘레는 중심이 $i\sqrt{169 - 25} = 12i$이고 반지름이
$$
\operatorname{artanh}\frac{5}{13} = \frac{1}{2}\ln\frac{18}{8} = \ln\frac{3}{2}
$$
인 쌍곡원이다. $K_a$의 둘레는 중심이 $a + i\sqrt{289 - 225} = a + 8i$이고 반지름이
$$
\operatorname{artanh}\frac{15}{17} = \frac{1}{2}\ln\frac{32}{2} = \ln 4
$$
인 쌍곡원이다. 같은 항목의 (1)에 의해 쌍곡원의 유클리드 중심과 반지름은 닫힌 쌍곡 원판의 것과 같으므로 $K$와 $K_a$는 이 중심과 반지름을 갖는 닫힌 쌍곡 원판이다.

**(2)** $d = d_{\mathfrak{H}}(p, q)$라 하자. $u$가 교집합의 점이면 $d \le d_{\mathfrak{H}}(p, u) + d_{\mathfrak{H}}(u, q) \le r + s$이다. 따라서 $d > r + s$이면 교집합은 공집합이다.

$d = r + s$라 하자. $u$가 교집합의 점이면 위의 부등식이 모두 등식이므로 $d_{\mathfrak{H}}(p, u) = r$이고 $d_{\mathfrak{H}}(u, q) = s = d - r$이다. 거꾸로 이 두 등식을 만족하는 점은 교집합에 든다. [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (3)에 의해 그런 점은 정확히 하나이다.

$d < r + s$라 하자. $0$, $d - s$는 모두 $d$와 $r$보다 작으므로, $d - s \le t \le r$이고 $0 \le t \le d$인 실수 $t$가 무한히 많다. 그런 $t$마다 쌍곡 선분과 반직선의 (3)에 의해 $d_{\mathfrak{H}}(p, u) = t$이고 $d_{\mathfrak{H}}(u, q) = d - t$인 $u$가 있다. $t \le r$이고 $d - t \le s$이므로 $u$는 교집합에 들고, $t$가 다르면 $u$도 다르다.

**(3)** $12i$와 $a + 8i$는 서로 다르다. (2)에 의해 조건은 $d_{\mathfrak{H}}(12i, a + 8i) = \ln\tfrac{3}{2} + \ln 4 = \ln 6$이다. $\cosh(\ln 6) = \tfrac{37}{12}$이므로 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)에 의해
$$
1 + \frac{a^2 + 16}{192} = \frac{37}{12}
$$
이고 $a^2 = 384$이다. 곧 $a = 8\sqrt{6}$이거나 $a = -8\sqrt{6}$이다. 유클리드 거리로 보아도 두 중심 사이의 거리의 제곱이 $a^2 + 16 = 400 = (5 + 15)^2$이어서 두 원은 바깥에서 접한다.
:::

:::exercise[0에서 뻗은 비스듬한 선분]
$c$와 $\lambda$가 실수이고 $c > 0$, $\lambda > 1$이라 하자. $z = c + i$이고 $\gamma$는 $z$에서 $\lambda z$로 가는 유클리드 선분을 따라가는 선분 곡선이다.

1. $\ell_{\mathfrak{H}}(\gamma)$를 구하라.
2. $\sinh\dfrac{d_{\mathfrak{H}}(z, \lambda z)}{2}$를 구하라.
3. (1)과 (2)를 써서, $s > 1$이고 $x > 0$인 모든 실수 $s$, $x$에서 $s\sinh x < \sinh(sx)$임을 보여라.
:::

:::solution
**(1)** $\gamma$를 복소수로 적으면 $g(t) = (1 + t(\lambda - 1))z$($0 \le t \le 1$)이고 $\operatorname{Im} g(t) = 1 + t(\lambda - 1)$이다. $|z| = \sqrt{c^2 + 1}$이므로 [[hyperbolic-length|곡선의 쌍곡 길이]]의 (1)에 의해
$$
\begin{aligned}
\ell_{\mathfrak{H}}(\gamma) &= \int_0^1 \frac{(\lambda - 1)\sqrt{c^2 + 1}}{1 + t(\lambda - 1)}\,dt \\
&= \sqrt{c^2 + 1}\,\ln\lambda
\end{aligned}
$$
이다.

**(2)** [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (2)에 의해
$$
\begin{aligned}
\sinh\frac{d_{\mathfrak{H}}(z, \lambda z)}{2} &= \frac{(\lambda - 1)|z|}{2\sqrt{\lambda}} \\
&= \sqrt{c^2 + 1}\,\sinh\frac{\ln\lambda}{2}
\end{aligned}
$$
이다. 마지막 등호는 $\sinh\tfrac{\ln\lambda}{2} = \tfrac{1}{2}\bigl(\sqrt{\lambda} - \tfrac{1}{\sqrt{\lambda}}\bigr)$에서 나온다.

**(3)** $c = \sqrt{s^2 - 1}$, $\lambda = \exp(2x)$로 두면 $c > 0$, $\lambda > 1$이고 $\sqrt{c^2 + 1} = s$이다. (1)에 의해 $\ell_{\mathfrak{H}}(\gamma) = 2sx$이고, (2)에 의해 $d = d_{\mathfrak{H}}(z, \lambda z)$는 $\sinh\tfrac{d}{2} = s\sinh x$를 만족한다.

먼저 $d < \ell_{\mathfrak{H}}(\gamma)$임을 보이자. [[shortest-curves-in-the-half-plane|두 점을 잇는 가장 짧은 곡선]]의 (2)에 의해 $d \le \ell_{\mathfrak{H}}(\gamma)$이다. 등호라면 같은 항목의 (3)과 (1)에 의해 $\gamma$의 상은 한 쌍곡 직선에 포함된다. 그 계수를 $(a, b, c')$이라 하면 $1 \le t \le \lambda$이면 $tz$는 $\gamma$의 상의 점이므로, 이런 모든 $t$에서 $a|z|^2t^2 + bct + c' = 0$이다. $t$의 이차 이하의 다항식이 무한히 많은 $t$에서 $0$이므로 $a|z|^2 = bc = c' = 0$이고, $c \ne 0$이므로 $a = b = c' = 0$이다. 이것은 $b^2 - 4ac' > 0$과 어긋난다.

$\tfrac{d}{2} < sx$이고 $\sinh$는 순증가이므로 $s\sinh x = \sinh\tfrac{d}{2} < \sinh(sx)$이다.
:::

:::exercise[원판의 중심에서 같은 거리에 있는 네 점]
$R$이 양의 실수이고 $r = \tanh\dfrac{R}{2}$라 하자. 단위 원판의 네 점 $u_0 = r$, $u_1 = ir$, $u_2 = -r$, $u_3 = -ir$를 생각한다.

1. $d_{\mathbb{D}}(u_0, u_2) = 2R$이고 $\sinh\dfrac{d_{\mathbb{D}}(u_0, u_1)}{2} = \dfrac{\sinh R}{\sqrt{2}}$임을 보여라.
2. $2R - \ln 2 < d_{\mathbb{D}}(u_0, u_1) < 2R$임을 보여라.
3. 모든 실수 $\rho$에 대하여, $\mathfrak{H}$의 네 점 $z_0$, $z_1$, $z_2$, $z_3$과 양의 실수 $R$이 있어 $d_{\mathfrak{H}}(i, z_k) = R$이고, $j \ne k$이면 $2R - 1 < d_{\mathfrak{H}}(z_j, z_k)$이며 $R > \rho$임을 보여라. 유클리드 평면에서는 이런 일이 $\rho \ge 3$일 때 일어날 수 없음도 보여라.
:::

:::solution
**(1)** [[disc-model-of-hyperbolic-distance|원판 모형]]의 (2)와 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (6)에 의해, $u$, $v \in \mathbb{D}$이고 $d = d_{\mathbb{D}}(u, v)$이면
$$
\begin{aligned}
\Bigl(\sinh\frac{d}{2}\Bigr)^2 &= \frac{\cosh d - 1}{2} \\
&= \frac{|u - v|^2}{(1 - |u|^2)(1 - |v|^2)}
\end{aligned}
$$
이다. 또 쌍곡탄젠트와 역쌍곡함수의 (6)에 $x = R$을 넣으면 $\sinh R = \dfrac{2r}{1 - r^2}$이다. $|u_0 - u_2| = 2r$이므로 $\sinh\tfrac{1}{2}d_{\mathbb{D}}(u_0, u_2) = \sinh R$이고 $d_{\mathbb{D}}(u_0, u_2) = 2R$이다. $|u_0 - u_1| = \sqrt{2}\,r$이므로
$$
\begin{aligned}
\sinh\frac{d_{\mathbb{D}}(u_0, u_1)}{2} &= \frac{\sqrt{2}\,r}{1 - r^2} \\
&= \frac{\sinh R}{\sqrt{2}}
\end{aligned}
$$
이다.

**(2)** $d = d_{\mathbb{D}}(u_0, u_1)$이라 하자. $\sinh R > 0$이므로 $\sinh\tfrac{d}{2} < \sinh R$이고, $\sinh$가 순증가이므로 $d < 2R$이다. 또 $\exp\bigl(\tfrac{1}{2}\ln 2\bigr) = \sqrt{2}$이므로
$$
\begin{aligned}
&\sinh\Bigl(R - \frac{\ln 2}{2}\Bigr) \\
&\quad = \frac{1}{2}\Bigl(\frac{\exp(R)}{\sqrt{2}} - \sqrt{2}\exp(-R)\Bigr) \\
&\quad < \frac{1}{2\sqrt{2}}\bigl(\exp(R) - \exp(-R)\bigr) \\
&\quad = \sinh\frac{d}{2}
\end{aligned}
$$
이다. 부등호는 $\sqrt{2} > \tfrac{1}{\sqrt{2}}$에서 나온다. 따라서 $R - \tfrac{1}{2}\ln 2 < \tfrac{d}{2}$이다.

**(3)** $R$을 $\rho$보다 큰 양의 실수로 잡고 $z_k$를 $\operatorname{Cay}_i(z_k) = u_k$인 $\mathfrak{H}$의 점이라 하자. $\operatorname{Cay}_i(i) = 0$이고, 원판 모형의 (1)과 (3)에 의해 $d_{\mathfrak{H}}(i, z_k) = d_{\mathbb{D}}(0, u_k) = R$이다. $i$의 거듭제곱을 곱하는 함수는 $d_{\mathbb{D}}$를 보존하므로(원판 모형의 (4)) $j \ne k$일 때 $d_{\mathbb{D}}(u_j, u_k)$는 $d_{\mathbb{D}}(u_0, u_1)$이거나 $2R$이다. $\ln 2 < 1$이므로 (2)에 의해 모두 $2R - 1$보다 크다.

유클리드 평면의 한 점 $p$에서 거리가 $R$인 네 점 $p + v_0, \dots, p + v_3$이 있고 $R > 3$이라 하자. $|v_0 + v_1 + v_2 + v_3|^2 \ge 0$을 펼치고 $|v_j - v_k|^2 = 2R^2 - 2\operatorname{Re}(\overline{v_j}v_k)$를 쓰면
$$
\sum_{0 \le j < k \le 3} |v_j - v_k|^2 \le 16R^2
$$
이다. 여섯 거리가 모두 $2R - 1$보다 크다면, $R > 3$이어서 $2R - 1 > \tfrac{5}{3}R$이므로 왼쪽은 $6 \cdot \tfrac{25}{9}R^2 = \tfrac{50}{3}R^2$보다 크다. $\tfrac{50}{3} > 16$이므로 모순이다.
:::

:::exercise[$i$를 고정하는 정칙함수의 허수부]
$f : \mathfrak{H} \to \mathfrak{H}$가 정칙함수이고 $f(i) = i$라 하자. $y$는 $1$보다 큰 실수이다.

1. $\dfrac{1}{y} \le \operatorname{Im} f(iy) \le y$임을 보여라.
2. $\operatorname{Im} f(iy) = y$인 $y > 1$이 하나라도 있으면 $f$는 항등함수이고, $\operatorname{Im} f(iy) = \dfrac{1}{y}$인 $y > 1$이 하나라도 있으면 $\mathfrak{H}$의 모든 $z$에서 $f(z) = -\dfrac{1}{z}$임을 보여라.
3. $f$가 연속이고 $f(i) = i$라는 가정만으로는 (1)이 나오지 않음을 예로 보여라.
:::

:::solution
**(1)** [[hyperbolic-isometry|쌍곡 등거리사상]]의 (3)에 의해 $d_{\mathfrak{H}}(i, f(iy)) \le d_{\mathfrak{H}}(i, iy)$이다. [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (5)를 두 번 쓰면
$$
\begin{aligned}
|\ln \operatorname{Im} f(iy)| &\le d_{\mathfrak{H}}(i, f(iy)) \\
&\le d_{\mathfrak{H}}(i, iy) = \ln y
\end{aligned}
$$
이고, 이것이 구하는 부등식이다.

**(2)** 두 경우 모두 $|\ln\operatorname{Im} f(iy)| = \ln y$이므로 (1)의 부등식이 모두 등식이다. 첫째 등식에서 상반평면의 쌍곡 거리의 (5)에 의해 $\operatorname{Re} f(iy) = 0$이다. 둘째 등식에서 쌍곡 등거리사상의 (3)에 의해 $f = h_B$인 $B \in SL_2(\mathbb{R})$가 있다.

$\operatorname{Im} f(iy) = y$이면 $f$는 서로 다른 두 점 $i$, $iy$를 고정하므로 쌍곡 등거리사상의 (4)에 의해 항등함수이다. $\operatorname{Im} f(iy) = \tfrac{1}{y}$이면 $f(i) = i$, $f(iy) = \tfrac{i}{y}$이다. $z$에서의 값이 $-\tfrac{1}{z}$인 함수도 $SL_2(\mathbb{R})$의 원소가 주고 두 점에서 같은 값을 가지므로, 같은 (4)의 유일성에 의해 $f$와 같다.

**(3)** $x$, $y$가 실수이고 $y > 0$일 때 $f(x + iy) = x + iy^2$으로 정하면 $f$는 $\mathfrak{H}$에서 $\mathfrak{H}$로 가는 연속함수이고 $f(i) = i$이다. 그러나 $\operatorname{Im} f(2i) = 4 > 2$이다. (1)에 의해 이 $f$는 정칙함수가 아니다.
:::

:::exercise[쌍곡 거리로 유계인 집합]
1. $S \subseteq \mathfrak{H}$가 쌍곡 거리로 유계인 것은 정확히, $1$보다 큰 실수 $k$가 있어 $S$의 모든 점 $z$에서 $|\operatorname{Re} z| \le k$이고 $\tfrac{1}{k} \le \operatorname{Im} z \le k$일 때임을 보여라.
2. 다음 세 집합이 콤팩트인지 판정하라.
   - $S_1 = \{z \in \mathfrak{H} : |z - 3i| \le 2\}$
   - $S_2 = \{z \in \mathfrak{H} : |z - 3i| \le 3\}$
   - $S_3 = \{z \in \mathfrak{H} : \operatorname{Im} z \ge 1 + (\operatorname{Re} z)^2\}$
3. $n$번째 항이 $z_n = ni$인 수열에서, 이웃한 두 항의 쌍곡 거리는 $0$으로 수렴하지만 $(z_n)$은 쌍곡 거리로 코시 수열이 아님을 보여라.
:::

:::solution
**(1)** $S$가 유계이면 양의 실수 $\rho$가 있어 모든 $z \in S$에서 $d_{\mathfrak{H}}(i, z) \le \rho$이다. [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (5)에 의해 $\exp(-\rho) \le \operatorname{Im} z \le \exp(\rho)$이고, (7)에 의해
$$
|\operatorname{Re} z| \le |z - i| \le \exp(\rho) - 1
$$
이다. $k = \exp(\rho)$로 두면 된다.

거꾸로 그런 $k$가 있으면 $|z|^2 \le 2k^2$이고, 상반평면의 쌍곡 거리의 (1)에 의해 모든 $z \in S$에서
$$
\begin{aligned}
\cosh d_{\mathfrak{H}}(z, i) &= \frac{|z|^2 + 1}{2\operatorname{Im} z} \\
&\le \frac{k(2k^2 + 1)}{2}
\end{aligned}
$$
이다. $\cosh$의 값이 위로 유계이므로 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (1)에 의해 $d_{\mathfrak{H}}(z, i)$도 위로 유계이다.

**(2)** 세 집합은 모두 $\mathbb{C}$의 닫힌집합과 $\mathfrak{H}$의 교집합이므로 $\mathfrak{H}$에서 닫힌집합이다. [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (3)과 (4)에 의해, 콤팩트인 것은 정확히 쌍곡 거리로 유계일 때이다.

$S_1$의 점에서는 $1 \le \operatorname{Im} z \le 5$이고 $|\operatorname{Re} z| \le 2$이므로 (1)에 의해 유계이다. $S_1$은 콤팩트이다. $S_2$는 $0 < t \le 6$인 모든 $ti$를 원소로 가지므로 허수부의 양의 하한이 없고, $S_3$은 $t \ge 1$인 모든 $ti$를 원소로 가지므로 허수부의 상한이 없다. (1)에 의해 둘은 유계가 아니고 콤팩트가 아니다.

**(3)** 상반평면의 쌍곡 거리의 (5)에 의해 $d_{\mathfrak{H}}(z_n, z_{n+1}) = \ln\bigl(1 + \tfrac{1}{n}\bigr)$이고, 이것은 $0$으로 수렴한다. 그러나 모든 $n$에서 $d_{\mathfrak{H}}(z_n, z_{2n}) = \ln 2$이므로 코시 수열이 아니다.
:::

:::exercise[허수축으로 보내는 두 함수]
$\mathfrak{H}$에서 $\mathfrak{H}$로 가는 두 함수를 $f(z) = i\operatorname{Im} z$, $g(z) = i|z|$로 정한다. $z$, $w \in \mathfrak{H}$라 하자.

1. $d_{\mathfrak{H}}(f(z), f(w)) \le d_{\mathfrak{H}}(z, w)$임을 보이고 등호가 성립하는 경우를 구하라.
2. $d_{\mathfrak{H}}(g(z), g(w)) \le d_{\mathfrak{H}}(z, w)$임을 보여라. $z \ne w$일 때 등호인 것은 정확히 $z$와 $w$가 모두 허수축의 점일 때임을 보여라.
3. $f$는 거리를 늘리지 않고, 서로 다른 두 점의 거리를 보존하는 경우도 있다. 그런데도 $f$는 쌍곡 등거리사상이 아니다. [[hyperbolic-isometry|쌍곡 등거리사상]]의 (3)과 어긋나지 않는 까닭을 밝혀라.
:::

:::solution
**(1)** [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (5)에 의해
$$
\begin{aligned}
d_{\mathfrak{H}}(f(z), f(w)) &= \Bigl|\ln\frac{\operatorname{Im} w}{\operatorname{Im} z}\Bigr| \\
&\le d_{\mathfrak{H}}(z, w)
\end{aligned}
$$
이고, 등호가 성립하는 것은 정확히 $\operatorname{Re} z = \operatorname{Re} w$일 때이다.

**(2)** $z = x + iy$, $w = x' + iy'$($x$, $y$, $x'$, $y'$은 실수)이라 하고
$$
\begin{aligned}
C &= \cosh d_{\mathfrak{H}}(g(z), g(w)) \\
&= \frac{|z|^2 + |w|^2}{2|z||w|}
\end{aligned}
$$
로 두자. $C \ge 1$이다. 상반평면의 쌍곡 거리의 (1)에 의해
$$
\cosh d_{\mathfrak{H}}(z, w) = \frac{C|z||w| - xx'}{yy'}
$$
이다. 그러므로
$$
\begin{aligned}
&yy'\bigl(\cosh d_{\mathfrak{H}}(z, w) - C\bigr) \\
&\quad = C\bigl(|z||w| - yy'\bigr) - xx' \\
&\quad \ge |z||w| - yy' - xx' \ge 0
\end{aligned}
$$
이다. 첫째 부등호는 $C \ge 1$과 $|z||w| \ge yy'$에서, 둘째 부등호는 $xx' + yy' = \operatorname{Re}(\overline{z}w) \le |z||w|$에서 나온다. $yy' > 0$이므로 $\cosh d_{\mathfrak{H}}(z, w) \ge C$이고, [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (1)에 의해 부등식을 얻는다.

등호가 성립하면 두 부등호가 모두 등호이다. 둘째가 등호이면 $\operatorname{Re}(\overline{z}w) = |\overline{z}w|$이므로 $\overline{z}w$는 양의 실수이고, 양의 실수 $k$가 있어 $w = kz$이다. $z \ne w$이면 $k \ne 1$이므로 $|z| \ne |w|$이고 $C > 1$이다. 그러면 첫째가 등호이려면 $|z||w| = yy'$이어야 하고, $|z| \ge y$, $|w| \ge y'$이므로 $x = x' = 0$이다. 거꾸로 $z$와 $w$가 허수축의 점이면 $g(z) = z$, $g(w) = w$이므로 등호가 성립한다.

**(3)** $d_{\mathfrak{H}}(i, 2i) = d_{\mathfrak{H}}(f(i), f(2i))$이지만 $f(i) = f(1 + i)$이므로 $f$는 거리를 보존하지 않는다. 쌍곡 등거리사상의 (3)은 정칙함수에 대한 말이다. $f$가 정칙함수라면 $i$와 $2i$에서 등호가 성립하므로 $f$는 쌍곡 등거리사상이어야 한다. 따라서 $f$는 정칙함수가 아니다. 거리를 늘리지 않는다는 성질만으로는 같은 결론이 나오지 않는다.
:::
