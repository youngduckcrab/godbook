---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[두 점에서의 값을 아는 단엽함수]
$F : \mathbb{D} \to \mathbb{C}$가 단사인 정칙함수이고 $F(0) = 0$, $F(1/2) = 1$이라 하자.

(1) $\dfrac12 \le |F'(0)| \le \dfrac92$임을 보이고, 두 부등식이 각각 등식이 되는 $F$를 하나씩 들어라.

(2) $B(0, 1/8) \subseteq F(\mathbb{D})$임을 보여라.

(3) 모든 복소수 $c$에 대하여 $F(0) = 0$, $F(1/2) = 1$, $F'(0) = c$인 정칙함수 $F : \mathbb{D} \to \mathbb{C}$가 있음을 보여라. (1)에서 "단사인"을 뺄 수 있는가?
:::

:::solution
**(1)** [[koebe-distortion-theorem|쾨베의 왜곡 정리와 성장 정리]]의 (6)을 $p = 0$, $R = 1$, $w = 1/2$로 쓰면 $\rho = 1/2$이고
$$
\begin{aligned}
\frac{1/2}{(3/2)^2} &\le \frac{|F(1/2) - F(0)|}{|F'(0)|} \\
&\le \frac{1/2}{(1/2)^2},
\end{aligned}
$$
곧 $\dfrac29 \le \dfrac{1}{|F'(0)|} \le 2$이다. 역수를 잡으면 $\dfrac12 \le |F'(0)| \le \dfrac92$이다.

돌린 쾨베 함수 $\mathsf{k}_\lambda(z) = z/(1 - \lambda z)^2$은 정규화한 단엽함수이다([[bieberbach-second-coefficient|단엽함수의 둘째 계수]]의 (2)의 (i)). $\mathsf{k}(1/2) = 2$이므로 $F = \tfrac12\mathsf{k}$는 조건을 만족하고 $F'(0) = 1/2$이다. $\mathsf{k}_{-1}(1/2) = (1/2)/(3/2)^2 = 2/9$이므로 $F = \tfrac92\mathsf{k}_{-1}$도 조건을 만족하고 $F'(0) = 9/2$이다.

**(2)** [[koebe-quarter-theorem|쾨베의 1/4 정리]]의 (2)에 의해 $B(0, |F'(0)|/4) \subseteq F(\mathbb{D})$이고, (1)에 의해 $|F'(0)|/4 \ge 1/8$이다.

**(3)** $F(z) = cz + (4 - 2c)z^2$으로 두면 $F(0) = 0$, $F'(0) = c$이고
$$
F\Bigl(\frac12\Bigr) = \frac{c}{2} + \frac{4 - 2c}{4} = 1
$$
이다. $c = 0$이나 $c = 5$로 두면 (1)의 부등식이 깨지므로 "단사인"은 뺄 수 없다.
:::

:::exercise[$z + az^2$이 단엽인 $a$와 그 상]
복소수 $a$에 대하여 $z \in \mathbb{D}$에서의 값이 $f_a(z) = z + az^2$인 함수 $f_a : \mathbb{D} \to \mathbb{C}$를 생각하자.

(1) $f_a$가 단사인 것은 정확히 $|a| \le 1/2$일 때임을 보여라.

(2) $|a| \le 1/2$이고 $0 < r < 1$일 때 $f_a(C(0, r))$의 넓이를 구하라.

(3) $|a| \le 1/2$이면 $B(0, 1 - |a|) \subseteq f_a(\mathbb{D})$이고, 절댓값이 $1 - |a|$이면서 $f_a(\mathbb{D})$에 속하지 않는 복소수가 있음을 보여라.
:::

:::solution
$z$, $w$에 대하여
$$
\begin{aligned}
&(z + az^2) - (w + aw^2) \\
&\quad = (z - w)\bigl(1 + a(z + w)\bigr)
\end{aligned}
$$
이다.

**(1)** $|a| \le 1/2$이고 $z$, $w \in \mathbb{D}$이면 $|a(z + w)| \le \tfrac12(|z| + |w|) < 1$이므로 $1 + a(z + w) \ne 0$이다. 그러므로 $f_a(z) = f_a(w)$이면 $z = w$이다. $|a| > 1/2$이면 $z_0 = -1/(2a)$는 $|z_0| < 1$이고 $f_a'(z_0) = 1 + 2az_0 = 0$이다. 단사인 정칙함수의 도함수는 $0$이 되지 않으므로([[injective-holomorphic-function|단사인 정칙함수]]의 (1)) $f_a$는 단사가 아니다.

**(2)** 중심이 $0$인 계수는 $c_1 = 1$, $c_2 = a$이고 나머지는 $0$이므로 [[area-of-a-holomorphic-image|단사인 정칙함수의 상의 넓이]]의 (4)에 의해
$$
\mathsf{a}\bigl(f_a(C(0, r))\bigr) = \pi\bigl(r^2 + 2|a|^2 r^4\bigr)
$$
이다.

**(3)** $|w| < 1 - |a|$라 하자. $r - |a|r^2$은 $r$이 $1$로 갈 때 $1 - |a|$로 수렴하므로 $r - |a|r^2 > |w|$인 $r \in (0, 1)$이 있다. $|z| = r$이면
$$
|f_a(z)| \ge r - |a|r^2 > |w|
$$
이므로 [[rouche-theorem|루셰 정리]]의 (2)를 $f_a$와 값이 $-w$인 상수함수에 쓰면 $N(f_a - w; 0, r) = N(f_a; 0, r)$이다. $f_a(0) = 0$이므로 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 (2)의 (ii)에 의해 오른쪽은 $1$ 이상이고, 같은 번호의 (i)에 의해 $f_a(z) = w$인 $z \in B(0, r)$가 있다. 곧 $w \in f_a(\mathbb{D})$이다.

$a = 0$이면 $f_0(\mathbb{D}) = \mathbb{D}$이고 $1$이 구하는 수이다. $a \ne 0$이면 $\zeta = -\overline{a}/|a|$로 두자. $|\zeta| = 1$이고 $a\zeta = -|a|$이므로 $c = \zeta + a\zeta^2 = \zeta(1 - |a|)$의 절댓값은 $1 - |a|$이다. $z \in \mathbb{D}$이면 $|a(z + \zeta)| \le \tfrac12(|z| + 1) < 1$이고 $z \ne \zeta$이므로 첫머리의 등식에 의해 $f_a(z) \ne c$이다. 따라서 $c \notin f_a(\mathbb{D})$이다.
:::

:::exercise[$z/(1 - z^2)$의 상과 넓이]
$z \in \mathbb{D}$에서의 값이 $f(z) = \dfrac{z}{1 - z^2}$인 함수 $f : \mathbb{D} \to \mathbb{C}$를 생각하자.

(1) $f$가 정규화한 단엽함수이고 $f(\mathbb{D}) = \mathbb{C} - \{ti : t \in \mathbb{R},\ |t| \ge 1/2\}$임을 보여라.

(2) $f(C(0, 1/\sqrt{2}))$의 넓이를 구하라.

(3) $B(0, \rho) \subseteq f(\mathbb{D})$인 가장 큰 양수 $\rho$를 구하라.
:::

:::solution
**(1)** $z \in \mathbb{D}$이면 $iz \in \mathbb{D}$이고, $G(\zeta) = 2\zeta/(1 + \zeta^2)$으로 쓰면
$$
G(iz) = \frac{2iz}{1 - z^2} = 2i\,f(z)
$$
이다. [[riemann-map-examples|리만 사상의 예]]의 (5)에 의해 $G$는 $\mathbb{D}$에서 $W = \mathbb{C} - \{\iota(t) : t \in \mathbb{R},\ 1 \le |t|\}$로의 전단사이고, $z$에 $iz$를 대응시키는 함수는 $\mathbb{D}$의 전단사이다. 그러므로 $f$는 단사이고 $f(\mathbb{D}) = \{w : 2iw \in W\}$이다. $2iw$가 실수 $s$인 것은 정확히 $w = -(s/2)i$일 때이므로 $f(\mathbb{D})$는 $|t| \ge 1/2$인 실수 $t$에서의 $ti$를 모두 뺀 평면이다. $f$는 정칙함수이고 $f(0) = 0$, $f'(z) = (1 + z^2)/(1 - z^2)^2$에서 $f'(0) = 1$이다.

**(2)** $|z| < 1$이면 $f(z) = \sum_{j=0}^{\infty} z^{2j+1}$이므로([[complex-series-examples|복소 급수의 예]]의 (2)) 중심이 $0$인 계수는 $n$이 홀수이면 $1$, 짝수이면 $0$이다. [[area-of-a-holomorphic-image|단사인 정칙함수의 상의 넓이]]의 (4)에 $r^2 = 1/2$을 넣으면 넓이는
$$
\begin{aligned}
&\pi \sum_{j=0}^{\infty} (2j + 1)\Bigl(\frac12\Bigr)^{2j+1} \\
&\quad = \frac{\pi}{2} \sum_{j=0}^{\infty} (2j + 1)\Bigl(\frac14\Bigr)^{j}
\end{aligned}
$$
이다. 짝수 번째의 항이 $0$이고 모든 항이 $0$ 이상이므로 홀수 번째만 모아도 합은 같다. $T(y) = \sum_{j=0}^{\infty} (2j + 1)y^j$로 쓰면 $f(z) = \sum_{j=0}^{\infty} z^{2j+1}$을 항별로 미분한 $f'(z) = \sum_{j=0}^{\infty} (2j + 1)z^{2j}$에서([[complex-power-series-is-holomorphic|복소 멱급수의 항별 미분]]의 (2))
$$
\begin{aligned}
T\Bigl(\frac14\Bigr) &= f'\Bigl(\frac12\Bigr) = \frac{1 + 1/4}{(1 - 1/4)^2} \\
&= \frac{5/4}{9/16} = \frac{20}{9}
\end{aligned}
$$
이다. 따라서 넓이는 $\dfrac{\pi}{2} \cdot \dfrac{20}{9} = \dfrac{10\pi}{9}$이다.

**(3)** $f(\mathbb{D})$에서 뺀 점의 절댓값은 모두 $1/2$ 이상이고 $i/2$는 뺀 점이다. 그러므로 $B(0, \rho) \subseteq f(\mathbb{D})$인 것은 정확히 $\rho \le 1/2$일 때이고 가장 큰 $\rho$는 $1/2$이다.
:::

:::exercise[홀함수인 정규화한 단엽함수]
$q : \mathbb{D} \to \mathbb{C}$가 정규화한 단엽함수이고 홀함수라 하자. 곧 $\mathbb{D}$의 모든 $z$에서 $q(-z) = -q(z)$이다.

(1) $\mathbb{D}$의 모든 $z$에서 $q(z)^2 = f(z^2)$인 정규화한 단엽함수 $f$가 있음을 보여라.

(2) $q$의 셋째 계수의 절댓값이 $1$ 이하임을 보여라.

(3) $B(0, 1/2) \subseteq q(\mathbb{D})$임을 보여라.
:::

:::solution
"둘째 계수 (n)"은 [[bieberbach-second-coefficient|단엽함수의 둘째 계수]]의 번호이다.

**(1)** $q$의 중심이 $0$인 계수를 $(c_n)_{n \ge 0}$이라 하자. $q(-z) = -q(z)$에서 계수를 비교하면([[taylor-coefficients-of-complex-power-series|복소 멱급수의 계수와 도함수]]의 (5)의 (ii)) $(-1)^n c_n = -c_n$이므로 $n$이 짝수이면 $c_n = 0$이다. $\zeta \in \mathbb{D}$이고 $z^2 = \zeta$이면 $z \in \mathbb{D}$이고, $z \ne 0$일 때
$$
\sum_{j=0}^{\infty} c_{2j+1} \zeta^j = \frac{q(z)}{z}
$$
이므로 왼쪽의 복소 멱급수는 $\mathbb{D}$의 모든 점에서 수렴한다. 그 합을 $h(\zeta)$라 하면 $h : \mathbb{D} \to \mathbb{C}$는 정칙함수이고(복소 멱급수의 계수와 도함수의 (5)의 (i), [[complex-power-series-is-holomorphic|복소 멱급수의 항별 미분]]의 (2)) $\mathbb{D}$의 모든 $z$에서 $q(z) = z\,h(z^2)$이다. $f(\zeta) = \zeta\,h(\zeta)^2$으로 두면 $f$는 정칙함수이고
$$
f(z^2) = z^2 h(z^2)^2 = q(z)^2
$$
이다. $f(0) = 0$이고 $f'(0) = h(0)^2 = c_1^2 = 1$이다.

$f(\zeta_1) = f(\zeta_2)$라 하고 $z_1^2 = \zeta_1$, $z_2^2 = \zeta_2$인 $z_1$, $z_2 \in \mathbb{D}$를 잡자. $q(z_1)^2 = q(z_2)^2$이므로 $q(z_1) = q(z_2)$이거나 $q(z_1) = -q(z_2) = q(-z_2)$이다. $q$가 단사이므로 $z_1 = z_2$이거나 $z_1 = -z_2$이고, 어느 경우든 $\zeta_1 = \zeta_2$이다. 곧 $f$는 단사이다.

**(2)** $f$의 둘째 계수를 $a_2$라 하자. 둘째 계수 (3)에 의해 $\mathbb{D}$의 모든 $z$에서 $q(z)^2 = f(z^2)$인 정규화한 단엽함수는 하나뿐이고 그 셋째 계수는 $a_2/2$이다. $q$가 그런 함수이므로 $q$의 셋째 계수는 $a_2/2$이고, 둘째 계수 (4)에 의해 그 절댓값은 $1$ 이하이다.

**(3)** $|w| < 1/2$이면 $|w^2| < 1/4$이므로 [[koebe-quarter-theorem|쾨베의 1/4 정리]]의 (1)에 의해 $w^2 = f(\zeta)$인 $\zeta \in \mathbb{D}$가 있다. $z^2 = \zeta$인 $z \in \mathbb{D}$를 잡으면 $w^2 = q(z)^2$이므로 $w = q(z)$이거나 $w = -q(z) = q(-z)$이다. 어느 경우든 $w \in q(\mathbb{D})$이다.

앞 문제의 $z/(1 - z^2)$은 홀함수인 정규화한 단엽함수이고 셋째 계수가 $1$이며 $i/2$를 값으로 갖지 않으므로, (2)의 $1$과 (3)의 $1/2$은 더 좋게 할 수 없다.
:::

:::exercise[상이 볼록한 단엽함수]
집합 $A \subseteq \mathbb{C}$가 **볼록하다**는 것을, $A$의 모든 $u$, $v$와 $0 \le t \le 1$인 모든 실수 $t$에서 $(1 - t)u + tv \in A$라는 뜻으로 쓰자.

(1) $f$가 정규화한 단엽함수이고 $f(\mathbb{D})$가 볼록하며 복소수 $c$가 $f(\mathbb{D})$에 속하지 않는다고 하자. $z \in \mathbb{D}$에서의 값이 $h(z) = f(z) - \dfrac{f(z)^2}{2c}$인 함수 $h$가 정규화한 단엽함수이고 $\dfrac{c}{2} \notin h(\mathbb{D})$임을 보여라.

(2) (1)의 $f$에서 $B(0, 1/2) \subseteq f(\mathbb{D})$임을 보이고, $1/2$을 더 큰 수로 바꿀 수 없음을 보여라.

(3) $U$가 공집합도 $\mathbb{C}$ 전체도 아닌 볼록한 열린집합이고 $p \in U$라 하자. $f$를 $U$의 점 $p$에서의 리만 사상, $\delta = \operatorname{dist}(p, \mathbb{C} - U)$라 하면 $\delta \le \dfrac{1}{f'(p)} \le 2\delta$임을 보여라.
:::

:::solution
**(1)** $0 = f(0) \in f(\mathbb{D})$이므로 $c \ne 0$이고 $h$는 정칙함수이다. $h(0) = 0$이고 $h'(0) = f'(0) - f(0)f'(0)/c = 1$이다. $h(z) = h(w)$라 하자.
$$
\begin{aligned}
&h(z) - h(w) \\
&\quad = \bigl(f(z) - f(w)\bigr) \\
&\qquad \cdot \Bigl(1 - \frac{f(z) + f(w)}{2c}\Bigr)
\end{aligned}
$$
이다. 뒤의 인수가 $0$이면 $c = \tfrac12 f(z) + \tfrac12 f(w)$이고, $f(\mathbb{D})$가 볼록하므로 $c \in f(\mathbb{D})$가 되어 가정에 어긋난다. 그러므로 $f(z) = f(w)$이고 $z = w$이다. 곧 $h$는 단사이다. 또 $h(z) = c/2$이면 $2c$를 곱해 정리한 식이 $(f(z) - c)^2 = 0$이므로 $f(z) = c$가 되어 모순이다.

**(2)** $c \notin f(\mathbb{D})$이면 (1)에 의해 $c/2$는 정규화한 단엽함수 $h$의 상에 속하지 않으므로 [[koebe-quarter-theorem|쾨베의 1/4 정리]]의 (1)에 의해 $|c/2| \ge 1/4$, 곧 $|c| \ge 1/2$이다. 따라서 $B(0, 1/2) \subseteq f(\mathbb{D})$이다.

$f(z) = \dfrac{z}{1 - z} = \dfrac12 \cdot \dfrac{1 + z}{1 - z} - \dfrac12$로 두자. [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (5)의 (i)에 의해 $f$는 단사이고 상은 $\{w : \operatorname{Re} w > -1/2\}$이다. $f(0) = 0$, $f'(0) = 1$이고 상은 볼록하지만 $-1/2$은 상에 속하지 않는다. 그러므로 $\rho > 1/2$이면 $B(0, \rho)$는 이 상의 부분집합이 아니다.

**(3)** [[simply-connected-regions-examples|단일연결 영역의 예]]의 (1)에 의해 $U$는 단일연결 영역이다. 왼쪽 부등식은 [[riemann-map-and-boundary-distance|리만 사상과 영역 바깥까지의 거리]]의 (2)이다. $g = f^{-1} : \mathbb{D} \to U$로 두면 $g(0) = p$이고 $g'(0) = 1/f'(p)$는 양의 실수이다. $z$에서의 값이 $(g(z) - p)/g'(0)$인 함수는 정규화한 단엽함수이고, 그 상은 볼록한 $U$를 옮기고 양수배한 것이므로 볼록하다. (2)에 의해 그 상은 $B(0, 1/2)$를 품으므로 $B(p, g'(0)/2) \subseteq U$이다. 거리 항목의 (1)에 의해 $g'(0)/2 \le \delta$, 곧 $1/f'(p) \le 2\delta$이다. 볼록하지 않아도 되는 일반의 경우 오른쪽은 $4\delta$였다.
:::

:::exercise[부채꼴에서 본 1/f′(p)과 거리의 비]
$0 < \alpha \le \pi$인 실수 $\alpha$에 대하여 $U_\alpha = \operatorname{Sect}(-\alpha, \alpha)$로 두고, $f_\alpha$를 $U_\alpha$의 점 $1$에서의 리만 사상, $\delta_\alpha = \operatorname{dist}(1, \mathbb{C} - U_\alpha)$라 하자. 비 $T(\alpha) = \dfrac{1}{f_\alpha'(1)\,\delta_\alpha}$를 생각한다.

(1) $\dfrac{1}{f_\alpha'(1)} = \dfrac{4\alpha}{\pi}$임을 보여라.

(2) $\alpha \le \pi/2$이면 $\delta_\alpha = \sin\alpha$이고 $\alpha \ge \pi/2$이면 $\delta_\alpha = 1$임을 보여라.

(3) $T(\alpha)$가 갖는 값 전체의 집합이 $\{x \in \mathbb{R} : 4/\pi < x \le 4\}$임을 보여라.
:::

:::solution
**(1)** [[riemann-map-examples|리만 사상의 예]]의 (3)의 (iv)를 부채꼴 $\operatorname{Sect}(-\alpha, \alpha)$에 쓰면 $\kappa = \pi/(2\alpha)$이고 가운데 각은 $0$이다. 점 $1$은 $r = 1$, $\theta = 0$이므로 미분계수는 $\kappa/2 = \pi/(4\alpha)$이다.

**(2)** $\mathbb{C} - U_\alpha$의 원소는 $0$과, $r > 0$이고 $\alpha \le |\theta| \le \pi$인 실수 $r$, $\theta$에서의 $r\exp(i\theta)$이다. $0$과 $1$의 거리는 $1$이고
$$
|r\exp(i\theta) - 1|^2 = r^2 - 2r\cos\theta + 1
$$
이다. 코사인은 $[0, \pi]$에서 순감소이고([[inverse-cosine|아크코사인]]의 (1)의 (i)) $\cos\theta = \cos|\theta|$이므로 $\cos\theta \le \cos\alpha$이고, 따라서 오른쪽은
$$
\begin{aligned}
&r^2 - 2r\cos\alpha + 1 \\
&\quad = (r - \cos\alpha)^2 + (\sin\alpha)^2
\end{aligned}
$$
이상이다. $\theta = \alpha$이면 등식이다.

$\alpha < \pi/2$이면 이 값은 $(\sin\alpha)^2$ 이상이고, $r = \cos\alpha > 0$, $\theta = \alpha$에서 $(\sin\alpha)^2$이다. $0$과의 거리 $1$은 $\sin\alpha$보다 크므로 $\delta_\alpha = \sin\alpha$이다. $\alpha \ge \pi/2$이면 $\cos\alpha \le 0$이므로 $r^2 - 2r\cos\alpha + 1 > 1$이고, $0$에서 거리 $1$이 되므로 $\delta_\alpha = 1$이다. $\alpha = \pi/2$이면 $\sin\alpha = 1$이므로 두 식의 값이 같다.

**(3)** (1), (2)에 의해
$$
T(\alpha) =
\begin{cases}
\dfrac{4\alpha}{\pi\sin\alpha} & (0 < \alpha \le \pi/2), \\[2ex]
\dfrac{4\alpha}{\pi} & (\pi/2 \le \alpha \le \pi)
\end{cases}
$$
이다. $0 < \alpha \le \pi/2$이면 [[mean-value-theorem|평균값 정리]]에 의해 $\sin\alpha = \alpha\cos t$인 $t \in (0, \alpha)$가 있고 $\cos t < 1$이므로, $\sin\alpha < \alpha$이고 $T(\alpha) > 4/\pi$이다. $\pi/2 \le \alpha \le \pi$이면 $T(\alpha) \ge 2 > 4/\pi$이다. [[riemann-map-and-boundary-distance|리만 사상과 영역 바깥까지의 거리]]의 (2)에 의해 $T(\alpha) \le 4$이다. 곧 모든 값은 오른쪽의 집합에 속한다.

거꾸로 $4/\pi < x \le 4$라 하자. $\alpha$가 $0$으로 갈 때 $(\sin\alpha)/\alpha$는 사인의 $0$에서의 미분계수 $1$로 수렴하므로 $T(\alpha)$는 $4/\pi$로 수렴하고, $T(\alpha_0) < x$인 $\alpha_0 \in (0, \pi/2)$이 있다. $T$는 $[\alpha_0, \pi]$에서 연속이고 $T(\pi) = 4$이므로 [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $T(\alpha) = x$인 $\alpha$가 있다.

$\alpha = \pi$에서 $U_\pi = \Omega$는 반직선 하나를 뺀 평면이고 비가 $4$이다. $\alpha \le \pi/2$이면 $U_\alpha$가 볼록하고 비는 $2$ 이하여서 앞 문제의 (3)과 맞는다.
:::

:::exercise[면적 정리에서 얻는 함숫값의 어림]
$h : \mathbb{D} \to \mathbb{C}$가 정칙함수이고 $b_0 = h(0)$이며, $z$에서의 값이 $g(z) = \dfrac1z + h(z)$인 함수 $g : \mathbb{D} - \{0\} \to \mathbb{C}$가 단사라 하자.

(1) $\mathbb{D} - \{0\}$의 모든 $z$에서 다음을 보여라.
$$
\Bigl| g(z) - \frac1z - b_0 \Bigr| \le \sqrt{-\ln(1 - |z|^2)}
$$

(2) $0 < |z| \le 1/2$인 모든 $z$에서 $|g(z) - b_0| > 1$임을 보여라.

(3) $g(z) = 1/z + 3z$는 $z = 1/2$에서 (1)의 부등식을 만족하지 않음을 확인하라. 어느 가정이 깨졌는가?
:::

:::solution
**(1)** $h$의 중심이 $0$인 계수를 $(b_n)_{n \ge 0}$, $x = |z|$라 하자. 자연수 $N$에 대하여 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (4)를 $k$번째 성분이 $\sqrt{k}\,|b_k|$와 $x^k/\sqrt{k}$인 $\mathbb{R}^N$의 두 원소에 쓰면
$$
\begin{aligned}
&\Bigl| \sum_{k=1}^{N} b_k z^k \Bigr|^2 \le \Bigl( \sum_{k=1}^{N} |b_k| x^k \Bigr)^2 \\
&\quad \le \Bigl( \sum_{k=1}^{N} k|b_k|^2 \Bigr) \Bigl( \sum_{k=1}^{N} \frac{x^{2k}}{k} \Bigr)
\end{aligned}
$$
이다. [[area-theorem|면적 정리]]의 (1)에 의해 첫째 인수는 $1$ 이하이다. [[logarithm-power-series|로그함수의 멱급수]]의 (1)에서 $x$ 자리에 $-x^2$을 넣으면 $\ln(1 - x^2) = -\sum_{k=1}^{\infty} x^{2k}/k$이므로 둘째 인수는 $-\ln(1 - x^2)$ 이하이다. $N$을 크게 하면 $\sum_{k=1}^{N} b_k z^k$는 $h(z) - b_0 = g(z) - 1/z - b_0$으로 수렴하므로 구하는 부등식을 얻는다.

**(2)** $0 < |z| \le 1/2$이면 $1 - |z|^2 \ge 3/4$이고, [[natural-logarithm|자연로그]]의 (3), (6)에 의해
$$
\begin{aligned}
-\ln(1 - |z|^2) &\le \ln\frac43 \le \frac43 - 1 \\
&= \frac13 < 1
\end{aligned}
$$
이다. (1)에 의해
$$
\begin{aligned}
|g(z) - b_0| &\ge \frac{1}{|z|} - \Bigl| g(z) - \frac1z - b_0 \Bigr| \\
&> 2 - 1 = 1
\end{aligned}
$$
이다.

**(3)** $b_0 = 0$이고 $z = 1/2$에서 왼쪽은 $3/2$이다. 오른쪽은 (2)의 어림에 의해 $1$보다 작으므로 부등식이 성립하지 않는다. 이 $g$는 단사가 아니다. 계수 $b_1 = 3$이 면적 정리의 (2)의 $|b_1| \le 1$에 어긋나기 때문이다. 실제로 $|z| < 1$이고 $z^2 = 1/3$인 두 점 $\pm 1/\sqrt{3}$에서 $g'(z) = -1/z^2 + 3 = 0$이다.
:::
