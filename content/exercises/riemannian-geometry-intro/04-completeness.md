---
written_by: Claude
status: reviewed
sources:
  - ref: chua-riemannian-geometry
    loc: "The Cheeger–Gromoll splitting theorem 절의 Line 정의 다음 문단 — 문제 '끝없이 가장 짧은 측지선'의 2와 같은 사실(출처는 첫 예제지에서 본 것이라고만 적고 증명을 싣지 않는다). 원기둥의 계산은 더한 것이다"
added: 2027-01-01
---

:::exercise[멀리 갈수록 줄어드는 평면의 계량]
$\alpha$가 실수이고 $\mathbb{R}^2$에 계량 $g_x(v, w) = (1 + \lVert x \rVert^2)^{-2\alpha}\langle v, w \rangle$를 주자. $r \ge 0$에 대하여 $G(r) = \int_0^r (1 + s^2)^{-\alpha}\,ds$라 하자.

1. 모든 $x \in \mathbb{R}^2$에서 $d_g(0, x) = G(\lVert x \rVert)$임을 보여라.
2. $(\mathbb{R}^2, g)$가 완비인 것은 정확히 $\alpha \le \frac{1}{2}$일 때임을 보여라.
:::

:::solution
[[riemannian-metric-examples|리만 계량의 예]]의 (3)의 (ii)에 의해 $g$는 리만 계량이고 $|v|_g = (1 + \lVert x \rVert^2)^{-\alpha}\lVert v \rVert$이다.

**1.** $x = 0$이면 두 쪽이 모두 $0$이다. $x \ne 0$이고 $R = \lVert x \rVert$라 하자. $s \in [0, R]$에서의 값이 $sR^{-1}x$인 곡선은 $0$에서 $x$로 가고 길이가 $G(R)$이므로 $d_g(0, x) \le G(R)$이다.

거꾸로 $\gamma : [a, b] \to \mathbb{R}^2$가 $0$에서 $x$로 가는 조각마다 연속미분가능한 곡선이라 하자. $\gamma(t) = 0$인 $t$ 가운데 가장 큰 것을 $c$라 하면 $c < b$이다. $c < e < b$인 $e$를 잡자. $[e, b]$에서 $\rho(t) = \lVert \gamma(t) \rVert$는 양수이고 조각마다 연속미분가능하며, 유한 개의 점을 빼고
$$
\rho' = \rho^{-1}\langle \gamma, \gamma' \rangle \le \lVert \gamma' \rVert
$$
이다. 따라서
$$
\begin{aligned}
\ell_g(\gamma) &\ge \int_e^b (1 + \rho^2)^{-\alpha}\rho'\,dt \\
&= G(R) - G(\rho(e))
\end{aligned}
$$
이다. $e$가 $c$로 가면 $\rho(e)$는 $0$으로 가고 $G$는 연속이며 $G(0) = 0$이므로 $\ell_g(\gamma) \ge G(R)$이다.

**2.** $\alpha \le \frac{1}{2}$이라 하자. $1 + s^2 \ge 1$이므로 $s \ge 0$에서
$$
\begin{aligned}
(1 + s^2)^{-\alpha} &\ge (1 + s^2)^{-1/2} \\
&\ge (1 + s)^{-1}
\end{aligned}
$$
이고, $G(r) \ge \ln(1 + r)$이다. $A \subseteq \mathbb{R}^2$가 닫힌집합이고 $d_g$로 유계이면 어떤 $C > 0$이 있어 모든 $x \in A$에서 $d_g(0, x) \le C$이다. 그러면 1에 의해 $\ln(1 + \lVert x \rVert) \le C$이므로 $A$는 유클리드 거리로도 유계이고, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이다. [[hopf-rinow-theorem|호프–리노 정리]]의 (2)의 (d)가 성립하므로 $g$는 완비이다.

$\alpha > \frac{1}{2}$이라 하자. $s \ge 1$에서 $(1 + s^2)^{-\alpha} \le s^{-2\alpha}$이고 $0 \le s \le 1$에서 $(1 + s^2)^{-\alpha} \le 1$이므로, $r \ge 1$이면
$$
\begin{aligned}
G(r) &\le 1 + \int_1^r s^{-2\alpha}\,ds \\
&\le 1 + \frac{1}{2\alpha - 1}
\end{aligned}
$$
이다. $G$는 증가하므로 이 어림은 $r < 1$에서도 성립한다. 따라서 $\mathbb{R}^2$ 전체가 $d_g$로 유계이고 닫힌집합이지만 콤팩트가 아니다. 호프–리노 정리의 (2)의 (d)가 깨지므로 $g$는 완비가 아니다.
:::

:::exercise[직선 위에 두께를 바꾸며 쌓은 다양체]
$L$이 공집합이 아니고 연결이며 차원이 자연수인 다양체, $h$가 그 위의 리만 계량이라 하자. $\mathbb{R}^1$의 유도 계량을 $g_0$이라 하고, 매끄럽고 값이 양수인 $\phi : \mathbb{R}^1 \to \mathbb{R}$로 $\mathbb{R}^1 \frown L$에 계량 $k = g_0 \oplus \phi^2h$를 주자.

1. $L$이 콤팩트이면 $\phi$가 무엇이든 $k$가 완비임을 보여라.
2. $h$가 완비가 아니면 $\phi$가 무엇이든 $k$가 완비가 아님을 보여라.
:::

:::solution
[[complete-riemannian-manifolds|완비인 계량의 판정과 예]]의 (4)에 의해 $\mathbb{R}^1 \frown L$은 연결이다. [[riemannian-metric-examples|리만 계량의 예]]의 (4)에 의해 $|v \frown w|_k^2 = \lVert v \rVert^2 + \phi(p)^2|w|_h^2$이다.

**1.** $\pi(p \frown q) = p$로 정한 $\pi : \mathbb{R}^1 \frown L \to \mathbb{R}^1$은 매끄럽고 $\lVert v \rVert \le |v \frown w|_k$이므로, [[riemannian-distance|리만 거리와 그 위상]]의 (5)의 (i)에 의해
$$
\lVert p - p' \rVert \le d_k(p \frown q, p' \frown q')
$$
이다. $A$가 $\mathbb{R}^1 \frown L$에서 닫힌집합이고 $d_k$로 유계라 하자. $\pi(A)$는 유계이므로 어떤 $C > 0$에 대하여
$$
A \subseteq \{te_1 : |t| \le C\} \frown L
$$
이다. 오른쪽은 두 콤팩트 집합의 곱이므로 콤팩트이고, $A$는 그 안의 닫힌집합이므로 콤팩트이다. [[hopf-rinow-theorem|호프–리노 정리]]의 (2)에 의해 $k$는 완비이다.

**2.** $d_h$로 코시 수열이지만 $L$에서 수렴하지 않는 수열 $(q_n)$을 잡자. $c = \phi(0)$이라 하고 $F : L \to \mathbb{R}^1 \frown L$을 $F(q) = 0 \frown q$로 정하면 $|d_qF(w)|_k = c|w|_h$이다. 리만 거리와 그 위상의 (5)의 (i)에 의해
$$
d_k(F(q_n), F(q_m)) \le c\,d_h(q_n, q_m)
$$
이므로 $(F(q_n))$은 $d_k$로 코시 수열이다. $k$가 완비라면 이 수열은 어떤 $p \frown q$로 수렴한다. 리만 거리와 그 위상의 (3)의 (i)에 의해 이것은 $\mathbb{R}^1 \frown L$의 부분공간위상에서의 수렴이므로, 뒤쪽 성분을 보면 $(q_n)$이 $q \in L$로 수렴한다. 모순이다. 따라서 $k$는 완비가 아니다.
:::

:::exercise[덮는 쪽에서 재는 거리]
$(M, g)$와 $(M', g')$이 공집합이 아니고 연결이며 차원이 같은 자연수인 리만 다양체이고, $(M, g)$가 완비이며, $F : M \to M'$이 국소 등거리사상이라 하자.

1. $q, q' \in M'$이고 $p \in M$이 $F(p) = q$를 만족한다고 하자. 집합 $\{d_g(p, p') : p' \in M,\ F(p') = q'\}$에 최솟값이 있고 그것이 $d_{g'}(q, q')$임을 보여라.
2. $T = \mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$에 유도 계량을 주자. $T$의 두 점 사이의 거리 가운데 가장 큰 값을 구하라.
:::

:::solution
**1.** $F(p') = q'$이면 [[riemannian-distance|리만 거리와 그 위상]]의 (5)의 (ii)에 의해 $d_{g'}(q, q') \le d_g(p, p')$이다. 그러므로 등호가 성립하는 $p'$을 하나 찾으면 된다.

[[local-isometry-is-a-covering|완비 다양체에서 나가는 국소 등거리사상은 피복 사상이다]]의 (1)의 (i)에 의해 $(M', g')$은 완비이다. [[hopf-rinow-theorem|호프–리노 정리]]의 (3)에 의해 $q$에서 $q'$으로 가는 가장 짧은 측지선 $\alpha : [0, 1] \to M'$이 있다. 완비 다양체에서 나가는 국소 등거리사상은 피복 사상이다의 (1)의 (ii)에 의해 $F \circ \tilde{\alpha} = \alpha$이고 $\tilde{\alpha}(0) = p$인 측지선 $\tilde{\alpha} : [0, 1] \to M$이 있다. $p' = \tilde{\alpha}(1)$이라 하면 $F(p') = q'$이고, [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]]의 (4)의 (ii)에 의해
$$
\begin{aligned}
d_g(p, p') &\le \ell_g(\tilde{\alpha}) = \ell_{g'}(\alpha) \\
&= d_{g'}(q, q')
\end{aligned}
$$
이다.

**2.** [[closed-geodesic-examples|닫힌 측지선의 예]]의 (1)의 (i)의 $P : \mathbb{R}^2 \to T$는 국소 등거리사상이고, $P(y) = P(y')$인 것은 정확히 $y' - y \in 2\pi\mathbb{Z}^2$일 때이다. $\mathbb{R}^2$는 완비이고 그 리만 거리는 [[riemannian-distance-examples|리만 거리의 예]]의 (1)의 (ii)에 의해 유클리드 거리이다. 따라서 1에 의해 $T$의 거리 $d$는
$$
\begin{aligned}
&d(P(x), P(y)) \\
&\quad = \min_{z \in \mathbb{Z}^2} \lVert y - x + 2\pi z \rVert
\end{aligned}
$$
이다. 성분마다 $|y_i - x_i + 2\pi z_i| \le \pi$인 정수 $z_i$를 고를 수 있으므로 $d(P(x), P(y)) \le \sqrt{2}\,\pi$이다. 한편 $x = 0$, $y = (\pi, \pi)$이면 모든 정수 $z_i$에서 $|\pi + 2\pi z_i| = \pi|1 + 2z_i| \ge \pi$이므로 거리는 정확히 $\sqrt{2}\,\pi$이다. 가장 큰 값은 $\sqrt{2}\,\pi$이다.
:::

:::exercise[끝없이 가장 짧은 측지선]
$(M, g)$가 공집합이 아니고 연결이며 차원이 자연수인 완비 리만 다양체이고 $M$이 콤팩트가 아니라 하자. $p \in M$이라 하자.

1. $d_g(p, \cdot)$가 위로 유계가 아님을 보여라.
2. $|v|_g = 1$인 $v \in T_pM$이 있어, $0 \le s < t$인 모든 $s$, $t$에서 $d_g(\gamma_{p,v}(s), \gamma_{p,v}(t)) = t - s$임을 보여라. (자연수 $n$마다 $[0, n]$에서 가장 짧은 방향의 집합을 생각하라.)
3. $M = \mathbb{S}^1 \frown \mathbb{R}^1 \subseteq \mathbb{R}^3$에 유도 계량을 주고 $p = (1, 0, 0)$이라 할 때, 2의 조건을 만족하는 $v$를 모두 구하라.
:::

:::solution
**1.** 위로 유계라면 $M$은 $M$의 닫힌집합이고 $d_g$로 유계이므로 [[hopf-rinow-theorem|호프–리노 정리]]의 (2)에 의해 콤팩트이다. 가정에 어긋난다.

**2.** 호프–리노 정리의 (2)에 의해 $\mathscr{E}_p = T_pM$이다. 자연수 $n$마다
$$
\begin{aligned}
K_n = \{&v \in T_pM : |v|_g = 1, \\
&d_g(p, \gamma_{p,v}(n)) = n\}
\end{aligned}
$$
이라 하자. 세 가지를 확인한다.

- $K_n$은 공집합이 아니다. 1에 의해 $r = d_g(p, q) > n$인 $q$가 있다. 호프–리노 정리의 (1)의 (i)에서 $|w|_g = r$, $\exp_p(w) = q$인 $w$를 얻고 $v = r^{-1}w$라 하자. $\gamma_{p,v}$는 $[0, r]$에서 길이가 $r = d_g(p, q)$이므로, [[riemannian-distance|리만 거리와 그 위상]]의 (4)의 (ii)에 의해 $d_g(p, \gamma_{p,v}(n)) = n$이다.
- $K_n$은 콤팩트이다. [[exponential-map-of-a-riemannian-manifold|지수 사상]]의 (5)에서 $C = \{p\}$로 두면 $|v|_g = 1$인 $v$ 전체의 집합은 콤팩트이다. $v$를 $d_g(p, \exp_p(nv))$로 보내는 함수는 지수 사상의 (1)과 리만 거리와 그 위상의 (4)의 (iii)에 의해 연속이므로, $K_n$은 콤팩트 집합 안의 닫힌집합이다.
- $K_{n+1} \subseteq K_n$이다. $v \in K_{n+1}$이면 $\gamma_{p,v}$는 $[0, n + 1]$에서 가장 짧으므로 앞과 같은 까닭에 $d_g(p, \gamma_{p,v}(n)) = n$이다.

[[cantor-intersection-theorem|칸토어 교집합 정리]]의 (3)에 의해 모든 $K_n$에 드는 $v$가 있다. $0 \le s < t$이면 $t \le n$인 자연수 $n$을 잡는다. $\gamma_{p,v}$는 $[0, n]$에서 가장 짧으므로 리만 거리와 그 위상의 (4)의 (ii)에 의해 $\gamma_{p,v}(s)$와 $\gamma_{p,v}(t)$의 거리는 그 사이의 길이 $t - s$이다.

**3.** [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (4)에 의해 $|v|_g = 1$인 $v \in T_pM$은 $a^2 + b^2 = 1$인 $v = (0, a, b)$이고
$$
\gamma_{p,v}(t) = (\cos at, \sin at, bt)
$$
이다. $a \ne 0$이라 하고 $t = 2\pi/|a|$로 두자. $\gamma_{p,v}(t) = (1, 0, bt)$이고, $p$에서 이 점까지는 길이가 $|b|t$인 세로 선분으로 갈 수 있다. $|b| < 1$이므로 $d_g(p, \gamma_{p,v}(t)) < t$이고, 이런 $v$는 조건을 만족하지 않는다.

$a = 0$이면 $v = (0, 0, \pm 1)$이고, $0 \le s < t$에서
$$
\lVert \gamma_{p,v}(t) - \gamma_{p,v}(s) \rVert = t - s
$$
이다. 리만 거리와 그 위상의 (5)의 (iv)에 의해 리만 거리는 이 값 이상이고, 사이의 길이가 $t - s$이므로 리만 거리는 $t - s$이다. 답은 $(0, 0, 1)$과 $(0, 0, -1)$ 둘이다.
:::

:::exercise[반지름이 다른 두 원의 곱에서 짧은 고리]
$a, b > 0$이 실수이고 $\mathbb{S}^1(a) = \{y \in \mathbb{R}^2 : \lVert y \rVert = a\}$라 하자. $T_{a,b} = \mathbb{S}^1(a) \frown \mathbb{S}^1(b) \subseteq \mathbb{R}^4$에 유도 계량을 주고, $T = \mathbb{S}^1 \frown \mathbb{S}^1$이라 하자. $D(y) = (ay_1, by_2)$로 정한 $D : \mathbb{R}^2 \to \mathbb{R}^2$와
$$
H(x) = (ax_1, ax_2, bx_3, bx_4)
$$
로 정한 $H : T \to T_{a,b}$를 쓴다.

1. $\alpha$가 감는 쌍이 $z$인 $T$의 고리일 때, $H \circ \alpha$와 자유 호모토픽인 $T_{a,b}$의 고리 가운데 가장 짧은 것의 길이를 구하라.
2. $a \le b$이면, 상수 연속 경로와 자유 호모토픽이 아닌 $T_{a,b}$의 고리 가운데 가장 짧은 것의 길이가 $2\pi a$임을 보여라.
3. $a = 1$, $b = 2$라 하자. $T_{a,b}$의 고리의 자유 호모토피류 가운데 길이가 $4\pi$ 이하인 조각마다 연속미분가능한 고리를 원소로 갖는 것은 모두 몇 개인가?
:::

:::solution
$H$는 연속이고 연속인 역함수를 가지므로 위상동형사상이다. 따라서 $T$의 고리 $\alpha$, $\beta$가 자유 호모토픽인 것은 정확히 $H \circ \alpha$, $H \circ \beta$가 자유 호모토픽일 때이고, $T_{a,b}$의 모든 고리는 $H \circ \alpha$의 꼴이다. [[closed-geodesic-examples|닫힌 측지선의 예]]의 (1)의 (ii)에 의해 $T_{a,b}$의 자유 호모토피류는 $z \in \mathbb{Z}^2$마다 하나씩이다.

**1.** $P : \mathbb{R}^2 \to T$를 닫힌 측지선의 예의 (1)의 사상이라 하자. $H \circ P$의 값은 $y$에서
$$
\begin{aligned}
(&a\cos y_1, a\sin y_1, \\
&b\cos y_2, b\sin y_2)
\end{aligned}
$$
이므로 $\lVert d_y(H \circ P)(w) \rVert^2 = a^2w_1^2 + b^2w_2^2 = \lVert Dw \rVert^2$이다.

$\beta$가 $T$의 고리이고 감는 쌍이 $z$이며 $H \circ \beta$가 조각마다 연속미분가능하다고 하자. $\beta$도 조각마다 연속미분가능하다. $P$는 국소 등거리사상이어서 국소적으로 매끄러운 미분동형이므로 $\beta$의 들어올림 $\tilde{\beta}$도 그렇다. 위의 식에서 $H \circ \beta = H \circ P \circ \tilde{\beta}$의 길이는 $D \circ \tilde{\beta}$의 유클리드 길이이고, 그것은 끝점 사이의 거리 이상이다.
$$
\begin{aligned}
&\lVert D(\tilde{\beta}(1) - \tilde{\beta}(0)) \rVert = \lVert D(2\pi z) \rVert \\
&\quad = 2\pi\sqrt{a^2z_1^2 + b^2z_2^2}
\end{aligned}
$$
$\tilde{\beta}(s) = 2\pi sz$이면 $D \circ \tilde{\beta}$가 선분이거나 상수 곡선이므로 등호가 성립한다. 구하는 길이는 $2\pi\sqrt{a^2z_1^2 + b^2z_2^2}$이다.

**2.** 상수 연속 경로의 감는 쌍은 $0$이므로, 상수 연속 경로와 자유 호모토픽이 아닌 고리는 $z \ne 0$인 것이다. $z_1$, $z_2$는 정수이고 적어도 하나가 $0$이 아니므로 $a^2z_1^2 + b^2z_2^2 \ge a^2(z_1^2 + z_2^2) \ge a^2$이고, $z = (1, 0)$에서 등호가 성립한다. 따라서 가장 짧은 길이는 $2\pi a$이다.

**3.** 1에 의해 조건은 $z_1^2 + 4z_2^2 \le 4$이다. $z_2 = 0$이면 $z_1 \in \{-2, -1, 0, 1, 2\}$이고, $z_2 = \pm 1$이면 $z_1 = 0$이며, $|z_2| \ge 2$이면 없다. 모두 $7$개이다. 그 가운데 $(\pm 2, 0)$과 $(0, \pm 1)$의 가장 짧은 길이는 똑같이 $4\pi$이다.
:::

:::exercise[가장 짧은 허리가 있는 관과 없는 관]
$\mathbb{S}^1$의 유도 계량을 $h$, $\mathbb{R}^1$의 유도 계량을 $g_0$이라 하고, 매끄럽고 값이 양수인 $\varphi : \mathbb{R} \to \mathbb{R}$를 잡아 $M = \mathbb{R}^1 \frown \mathbb{S}^1$에 계량
$$
|v \frown w|_k^2 = \lVert v \rVert^2 + \varphi(t)^2\lVert w \rVert^2
$$
을 주자. 여기서 $v \frown w$는 $te_1 \frown q$에서의 접벡터이다. 실수 $t$에 대하여 $\rho_t(s) = (t, \cos 2\pi s, \sin 2\pi s)$라 하고, $\rho_0$과 자유 호모토픽인 $M$의 고리 전체의 집합을 $\mathcal{F}$라 하자.

1. $\mathcal{F}$에 드는 조각마다 연속미분가능한 $\gamma(s) = \tau(s)e_1 \frown \sigma(s)$의 길이가 $2\pi\min\{\varphi(\tau(s)) : 0 \le s \le 1\}$ 이상임을 보여라.
2. $\mathcal{F}$에 가장 짧은 고리가 있는 것은 정확히 $\varphi$가 최솟값을 가질 때임을 보이고, 그때 길이를 구하라.
3. $\varphi(t) = \sqrt{1 + t^2}$일 때와 $\varphi(t) = 1 + \exp(t)$일 때를 각각 답하라.
:::

:::solution
**1.** $\gamma$에서 $\rho_0$으로의 자유 호모토피의 뒤쪽 성분은 $\mathbb{S}^1$의 고리 $\sigma$에서 $\sigma_0(s) = (\cos 2\pi s, \sin 2\pi s)$로의 자유 호모토피이다. 여기에 상수 $(1, 0)$을 이어 붙이면, $T = \mathbb{S}^1 \frown \mathbb{S}^1$의 고리 $\sigma \frown (1, 0)$과 $\sigma_0 \frown (1, 0)$은 자유 호모토픽이다. 뒤의 것의 들어올림은 $s$를 $(2\pi s, 0)$으로 보내므로 감는 쌍이 $(1, 0)$이다. [[closed-geodesic-examples|닫힌 측지선의 예]]의 (1)의 (ii)와 (iii)에 의해 $\sigma \frown (1, 0)$의 감는 쌍도 $(1, 0)$이고 그 길이는 $2\pi$ 이상이다. 곧
$$
\int_0^1 \lVert \sigma'(s) \rVert\,ds \ge 2\pi
$$
이다. $\varphi \circ \tau$는 $[0, 1]$에서 연속이므로 최솟값 $\mu > 0$이 있고
$$
\begin{aligned}
\ell_k(\gamma) &\ge \int_0^1 \varphi(\tau(s))\lVert \sigma'(s) \rVert\,ds \\
&\ge 2\pi\mu
\end{aligned}
$$
이다.

**2.** 모든 $\rho_t$는 $\mathcal{F}$에 든다($(s, u)$에서의 값이 $\rho_{ut}(s)$인 사상이 $\rho_0$에서 $\rho_t$로의 자유 호모토피이다). 또 $\ell_k(\rho_t) = 2\pi\varphi(t)$이다.

$\varphi$가 $t_0$에서 최솟값 $\mu_0$을 가지면, 1에 의해 $\mathcal{F}$에 드는 조각마다 연속미분가능한 고리의 길이는 모두 $2\pi\mu_0$ 이상이고 $\rho_{t_0}$의 길이가 $2\pi\mu_0$이다. $\rho_{t_0}$은 가장 짧은 고리이고 그 길이는 $2\pi\mu_0$이다.

$\varphi$가 최솟값을 갖지 않는다고 하자. $\gamma$가 1의 고리이고 $\varphi \circ \tau$의 최솟값이 $\mu = \varphi(\tau(s_0))$이면, $\mu$는 $\varphi$의 최솟값이 아니므로 $\varphi(t) < \mu$인 $t$가 있다. 그러면 $\ell_k(\rho_t) = 2\pi\varphi(t) < 2\pi\mu \le \ell_k(\gamma)$이다. $\gamma$보다 짧은 고리가 늘 있으므로 가장 짧은 고리는 없다.

**3.** $\sqrt{1 + t^2}$은 $t = 0$에서 최솟값 $1$을 가지므로 가장 짧은 고리가 있고 그 길이는 $2\pi$이다. $1 + \exp(t)$는 순증가이므로 최솟값을 갖지 않고, 가장 짧은 고리가 없다. 뒤의 경우에도 고리들의 길이는 모두 $2\pi$보다 크다. 길이의 하한이 양수여도 그 하한을 길이로 갖는 고리는 없을 수 있다.
:::

:::exercise[나팔을 여러 번 감는 고리]
[[closed-geodesic-examples|닫힌 측지선의 예]]의 (2)의 $L$, $k$와 $P : \mathsf{U}^2 \to L$을 쓰자. $t$가 실수이고 $n$이 자연수일 때
$$
\sigma_n(s) = (t, \cos 2\pi ns, \sin 2\pi ns)
$$
라 하고 $q = \sigma_n(0)$이라 하자.

1. 기본군의 원소 $[\sigma_n] \in \pi_1(L, q)$의 가장 짧은 고리의 길이가
   $$
   2\operatorname{arsinh}\bigl(\pi n\exp(t)\bigr)
   $$
   임을 보여라.
2. 이 길이가 $\ell_k(\sigma_n)$보다 작고 $2\ln(1 + 2\pi n\exp(t))$ 이하임을 보여라. $n$이 한없이 커질 때 두 길이의 비는 어떻게 되는가?
:::

:::solution
$P(x) = (-\ln x_2, \cos x_1, \sin x_1)$은 국소 등거리사상이고 피복 사상이다. $y = \exp(-t)$라 하고 $p = (0, y)$, $p_n = (2\pi n, y)$로 두면 $P(p) = P(p_n) = q$이고, $\tilde{\sigma}_n(s) = (2\pi ns, y)$는 $p$에서 시작하는 $\sigma_n$의 들어올림이다.

**1.** $\gamma$가 $[\sigma_n]$에 드는 조각마다 연속미분가능한 고리이고 $\tilde{\gamma}$가 $p$에서 시작하는 들어올림이라 하자. [[homotopy-lifting|호모토피 들어올림]]의 (3)의 (iii)에 의해 $\tilde{\gamma}(1) = \tilde{\sigma}_n(1) = p_n$이다. $P$는 국소적으로 매끄러운 미분동형이므로 $\tilde{\gamma}$도 조각마다 연속미분가능하고, [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]]의 (4)의 (ii)에 의해 $\gamma$와 길이가 같다. $\mathsf{U}^2$의 계량을 $g$라 하면 $\ell_k(\gamma) \ge d_g(p, p_n)$이다.

[[riemannian-distance-examples|리만 거리의 예]]의 (3)에 의해 $p$에서 $p_n$으로 가고 길이가 $d_g(p, p_n)$인 조각마다 연속미분가능한 곡선이 있다. 이것을 $[0, 1]$에서 다시 매긴 것을 $\tilde{\gamma}$라 하자. $\mathsf{U}^2$는 볼록이므로 $(s, u)$에서의 값이 $(1 - u)\tilde{\gamma}(s) + u\tilde{\sigma}_n(s)$인 사상은 $\mathsf{U}^2$ 안의 경로 호모토피이고, $P$를 합성하면 $P \circ \tilde{\gamma}$에서 $\sigma_n$으로의 경로 호모토피이다. 따라서 $P \circ \tilde{\gamma}$는 $[\sigma_n]$의 가장 짧은 고리이고 길이는 $d_g(p, p_n)$이다.

리만 거리의 예의 (3)과 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (6)에 의해
$$
\begin{aligned}
d_g(p, p_n) &= 2\operatorname{arsinh}\frac{2\pi n}{2y} \\
&= 2\operatorname{arsinh}\bigl(\pi n\exp(t)\bigr)
\end{aligned}
$$
이다.

**2.** $u = \pi n\exp(t) > 0$이라 하면 $\ell_k(\sigma_n) = 2\pi n\exp(t) = 2u$이다. $\operatorname{arsinh} 0 = 0$이고 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (5)에 의해 $\operatorname{arsinh}$의 미분계수 $(1 + y^2)^{-1/2}$은 $y > 0$에서 $1$보다 작으므로 평균값 정리에 의해 $2\operatorname{arsinh} u < 2u$이다. 또 $\sqrt{u^2 + 1} \le u + 1$이므로
$$
\begin{aligned}
\operatorname{arsinh} u &= \ln\bigl(u + \sqrt{u^2 + 1}\bigr) \\
&\le \ln(1 + 2u)
\end{aligned}
$$
이다. 따라서 길이는 $2\ln(1 + 2u) = 2\ln(1 + 2\pi n\exp(t))$ 이하이다. 두 길이의 비는 $\ln(1 + 2u)/u$ 이하이고 $n$이 커지면 $u$도 한없이 커지므로 비는 $0$으로 간다. 관이 가는 쪽으로 깊이 들어갔다 나오면, 감는 수가 커져도 길이는 로그만큼만 늘어난다.
:::
