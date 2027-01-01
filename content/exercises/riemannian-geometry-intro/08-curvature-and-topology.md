---
written_by: Claude
status: reviewed
sources:
  - ref: bishop-riemannian-geometry
    loc: "Problem 7.11, p. 50 — 문제 '가장 짧은 닫힌 측지선을 한 바퀴 돈 평행 운반'의 1과 논법이 같다(출처는 차원이 홀수일 때 방향을 줄 수 있다는 것을 묻고 풀이를 싣지 않는다). 행렬식의 등식, 2와 3의 계산은 더한 것이다"
added: 2027-01-01
---

:::exercise[곱에서 견준 두 가지 거리의 한계]
$m, \ell \ge 2$이고 $a, b > 0$이라 하자. $(M, g)$는 $m$차원, $(L, h)$는 $\ell$차원이며 둘 다 공집합이 아니고 연결이며 완비인 리만 다양체이다. $|v|_g = 1$인 모든 접벡터 $v$에서 $\operatorname{Ric}_g(v, v) \ge (m - 1)a^{-2}$이고, $|w|_h = 1$인 모든 접벡터 $w$에서 $\operatorname{Ric}_h(w, w) \ge (\ell - 1)b^{-2}$이라 하자. $M \frown L$에는 곱 계량 $k = g \oplus h$를 준다.

1. $a^2(m - 1)^{-1}$과 $b^2(\ell - 1)^{-1}$ 가운데 크거나 같은 쪽을 $\mu$라 하고 $r = \sqrt{(m + \ell - 1)\mu}$라 하자. $(M \frown L, k)$의 어느 두 점 사이의 거리도 $\pi r$ 이하임을 보여라.
2. 인자마다 보네–마이어스 정리를 써서 어느 두 점 사이의 거리도 $\pi\sqrt{a^2 + b^2}$ 이하임을 보이고, 늘 $\sqrt{a^2 + b^2} < r$임을 보여라.
3. 반지름이 $1$인 $\mathbb{S}^2$와 반지름이 $2$인 $\mathbb{S}^3(2) \subseteq \mathbb{R}^4$에 유도 계량을 주고 곱을 만들자. 1과 2가 주는 한계를 구하고, 거리의 최댓값이 2의 한계와 같음을 보여라.
:::

:::solution
**1.** [[complete-riemannian-manifolds|완비인 계량의 판정과 예]]의 (4)에 의해 $(M \frown L, k)$는 연결이고 완비이다. 리치 곡률은 쌍선형이므로 모든 $v$, $w$에서 $\operatorname{Ric}_g(v, v) \ge (m - 1)a^{-2}|v|_g^2 \ge \mu^{-1}|v|_g^2$이고 $\operatorname{Ric}_h(w, w) \ge \mu^{-1}|w|_h^2$이다. [[curvature-examples|곡률의 계산]]의 (4)의 (iii)에 의해 $|v \frown w|_k = 1$이면
$$
\begin{aligned}
&\operatorname{Ric}_k(v \frown w, v \frown w) \\
&\quad = \operatorname{Ric}_g(v, v) + \operatorname{Ric}_h(w, w) \\
&\quad \ge \mu^{-1}\bigl(|v|_g^2 + |w|_h^2\bigr) \\
&\quad = \mu^{-1} = \frac{m + \ell - 1}{r^2}
\end{aligned}
$$
이다. 곱의 차원은 $m + \ell$이므로 [[bonnet-myers-theorem|보네–마이어스 정리]]의 (2)에 의해 거리는 $\pi r$ 이하이다.

**2.** $p \frown q$와 $p' \frown q'$을 잡는다. [[hopf-rinow-theorem|호프–리노 정리]]의 (3)에 의해 $p$에서 $p'$으로 가는 가장 짧은 측지선 $\alpha : [0, 1] \to M$과 $q$에서 $q'$으로 가는 가장 짧은 측지선 $\beta : [0, 1] \to L$이 있다. 두 측지선의 속력은 $d_g(p, p')$과 $d_h(q, q')$이므로 곱 계량의 정의([[riemannian-metric-examples|리만 계량의 예]]의 (4))에 의해 $t$에서의 값이 $\alpha(t) \frown \beta(t)$인 곡선의 길이는
$$
\sqrt{d_g(p, p')^2 + d_h(q, q')^2}
$$
이다. 보네–마이어스 정리의 (2)에 의해 $d_g(p, p') \le \pi a$이고 $d_h(q, q') \le \pi b$이므로 $p \frown q$와 $p' \frown q'$ 사이의 거리는 $\pi\sqrt{a^2 + b^2}$ 이하이다.

$a^2 \le (m - 1)\mu$이고 $b^2 \le (\ell - 1)\mu$이므로
$$
\begin{aligned}
a^2 + b^2 &\le (m + \ell - 2)\mu \\
&< (m + \ell - 1)\mu = r^2
\end{aligned}
$$
이다.

**3.** [[curvature-of-spheres-and-hypersurfaces|구면과 초곡면의 곡률]]의 (1)에 의해 $m = 2$, $a = 1$, $\ell = 3$, $b = 2$로 가정이 성립한다. $\mu$는 $1$과 $\frac{4}{2} = 2$ 가운데 큰 $2$이고 $r = \sqrt{4 \cdot 2} = 2\sqrt{2}$이다. 1의 한계는 $2\sqrt{2}\,\pi$이고 2의 한계는 $\sqrt{5}\,\pi$이다.

$p \in \mathbb{S}^2$, $q \in \mathbb{S}^3(2)$라 하고 $p \frown q$에서 $(-p) \frown (-q)$로 가는 조각마다 연속미분가능한 곡선을 $c \frown e$로 쓰자. 보네–마이어스 정리의 (4)에 의해 $c$의 길이는 $\pi$ 이상이고 $e$의 길이는 $2\pi$ 이상이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)에 의해 $x, y \ge 0$이면
$$
\sqrt{x^2 + y^2} \ge \frac{x + 2y}{\sqrt{5}}
$$
이므로, $x = \lVert c' \rVert$, $y = \lVert e' \rVert$로 두고 적분하면 $c \frown e$의 길이는 $\frac{1}{\sqrt{5}}(\pi + 4\pi) = \sqrt{5}\,\pi$ 이상이다. 그러므로 두 점 사이의 거리는 $\sqrt{5}\,\pi$ 이상이고, 2와 합치면 이 값이 거리의 최댓값이다.
:::

:::exercise[원뿔 위의 측지선이 자신을 지나는 횟수]
$c > 0$이고 $\lambda = \sqrt{1 + c^2}$이라 하자. 꼭짓점을 뺀 원뿔
$$
\begin{aligned}
&C = \{x \in \mathbb{R}^3 : x_3 > 0, \\
&\quad x_3 = c\sqrt{x_1^2 + x_2^2}\}
\end{aligned}
$$
과 $H = \{y \in \mathbb{R}^2 : y_2 > 0\}$에 유도 계량을 준다. $R > 0$, $0 < \varphi < \pi$에서
$$
\begin{aligned}
&Q(R\cos\varphi, R\sin\varphi) \\
&= \frac{R}{\lambda}\bigl(\cos\lambda\varphi,\ \sin\lambda\varphi,\ c\bigr)
\end{aligned}
$$
로 $Q : H \to C$를 정한다.

1. $Q$가 국소 등거리사상임을 보여라.
2. $\gamma(t) = Q(t, 1)$로 정한 $\gamma : \mathbb{R} \to C$가 속력이 $1$인 측지선이고, $t_1 < t_2$이고 $\gamma(t_1) = \gamma(t_2)$인 순서쌍 $(t_1, t_2)$의 개수가 $2j < \lambda$인 자연수 $j$의 개수와 같음을 보여라.
3. $c = \sqrt{3}$일 때와 $c = 2\sqrt{2}$일 때에 그런 순서쌍을 모두 구하라. 뒤의 경우 $\gamma$가 자신과 만나는 점의 높이 $x_3$은 얼마인가?
:::

:::solution
**1.** $H$의 점의 각 $\varphi \in (0, \pi)$는 그 점의 매끄러운 함수이므로 $Q$는 매끄럽고, 셋째 좌표가 첫 두 좌표의 길이의 $c$배이므로 값은 $C$에 든다. $y = (R\cos\varphi, R\sin\varphi)$에서 $b_1 = (\cos\varphi, \sin\varphi)$, $b_2 = (-\sin\varphi, \cos\varphi)$는 $\mathbb{R}^2$의 정규직교 기저이다. $R$와 $\varphi$로 미분하면 $b_1$ 방향과 $Rb_2$ 방향의 미분을 얻으므로
$$
\begin{aligned}
d_yQ(b_1) &= \lambda^{-1}(\cos\lambda\varphi, \sin\lambda\varphi, c), \\
d_yQ(b_2) &= (-\sin\lambda\varphi, \cos\lambda\varphi, 0)
\end{aligned}
$$
이다. 앞의 벡터의 길이는 $\lambda^{-1}\sqrt{1 + c^2} = 1$이고 뒤의 벡터의 길이도 $1$이며 둘은 직교한다. 따라서 모든 $w$에서 $\lVert d_yQ(w) \rVert = \lVert w \rVert$이다. $H$와 $C$는 모두 $2$차원이므로([[flat-manifolds|평탄한 다양체의 예]]의 (3)) $Q$는 국소 등거리사상이다.

**2.** [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (1)에 의해 $t$에서의 값이 $(t, 1)$인 곡선은 $H$의 측지선이고 속력이 $1$이다. [[riemannian-geodesic|리만 측지선]]의 (6)에 의해 $\gamma$도 그렇다.

$(t, 1)$의 길이를 $R(t)$, 각을 $\varphi(t)$라 하자. $R(t) = \sqrt{1 + t^2}$이고 $\varphi(t) = \frac{\pi}{2} - \arctan t$이다. $\gamma(t_1) = \gamma(t_2)$인 것은 정확히 $R(t_1) = R(t_2)$이고 $\lambda\bigl(\varphi(t_1) - \varphi(t_2)\bigr)$가 $2\pi$의 정수배일 때이다. $t_1 < t_2$이고 $R(t_1) = R(t_2)$이면 $t_1 = -\tau$, $t_2 = \tau$인 $\tau > 0$이 있고
$$
\varphi(-\tau) - \varphi(\tau) = 2\arctan\tau \in (0, \pi)
$$
이다. 그러므로 조건은 $\arctan\tau = \frac{\pi j}{\lambda}$인 자연수 $j$가 있다는 것이다. $\arctan\tau$는 $\tau > 0$에서 $(0, \frac{\pi}{2})$의 모든 값을 한 번씩 가지므로, 이런 $\tau$는 $\frac{\pi j}{\lambda} < \frac{\pi}{2}$, 곧 $2j < \lambda$인 자연수 $j$마다 정확히 하나 있고 $j$가 다르면 다르다.

**3.** $c = \sqrt{3}$이면 $\lambda = 2$이고 $2j < 2$인 자연수가 없으므로 그런 순서쌍은 없다. 이때 $\gamma$는 단사이다.

$c = 2\sqrt{2}$이면 $\lambda = 3$이고 $2j < 3$인 자연수는 $1$뿐이다. $\tau = \tan\frac{\pi}{3} = \sqrt{3}$이므로 순서쌍은 $(-\sqrt{3}, \sqrt{3})$ 하나이다. 그 점에서 $R = 2$이므로 높이는
$$
\frac{cR}{\lambda} = \frac{4\sqrt{2}}{3}
$$
이다.
:::

:::exercise[경로류마다 하나뿐인 측지선 고리]
$(M, g)$가 공집합이 아니고 연결이며 완비인 리만 다양체이고 $p \in M$이라 하자. $\exp_p(v) = p$인 $v \in T_pM$에 대하여 $s$에서의 값이 $\exp_p(sv)$인 고리를 $c_v : [0, 1] \to M$으로 쓴다.

1. $K_g \le 0$이라 하자. 모든 $a \in \pi_1(M, p)$에 대하여 $\exp_p(v) = p$이고 $[c_v] = a$인 $v \in T_pM$이 정확히 하나 있음을 보여라.
2. 1의 $a$와 $v$에 대하여, $a$에 드는 조각마다 연속미분가능한 모든 고리 $\sigma$에서 $\ell_g(\sigma) \ge |v|_g$임을 보여라.
3. $n \ge 2$라 하고 $(\mathcal{P}^n, h)$의 한 점을 $p$라 하자. $\pi_1(\mathcal{P}^n, p)$의 두 원소 각각에 대하여 $\exp_p(v) = p$이고 $[c_v]$가 그 원소인 $v$를 모두 구하고, 1에서 $K_g \le 0$을 뺄 수 없음을 보여라.
:::

:::solution
**1.** [[cartan-hadamard-theorem|카르탕–아다마르 정리]]의 (2)에 의해 $\exp_p : T_pM \to M$은 피복 사상이다. $T_pM$은 어떤 $\mathbb{R}^m$과 위상동형이므로 단일연결이다([[local-isometry-of-constant-curvature|상수곡률 계량의 국소 꼴]]의 (3), [[simply-connected-space|단일연결 공간]]의 (3)). $\exp_p(0) = p$이므로 [[lifting-correspondence|들어올림 대응]]의 (4)에 의해, $[\sigma]$를 $0$에서 시작하는 $\sigma$의 들어올림의 끝점으로 보내는 함수
$$
\phi_0 : \pi_1(M, p) \to \exp_p^{-1}(\{p\})
$$
은 전단사이다. $\exp_p(v) = p$이면 $s$에서의 값이 $sv$인 경로가 $0$에서 시작하는 $c_v$의 들어올림이므로 $\phi_0([c_v]) = v$이다. 그러므로 $[c_v] = a$인 것은 정확히 $v = \phi_0(a)$일 때이다.

**2.** $\tilde{g} = \exp_p^*g$라 하자. 카르탕–아다마르 정리의 (1)과 (2)에 의해 $\tilde{g}$는 $T_pM$ 위의 완비인 계량이고 $\exp_p : (T_pM, \tilde{g}) \to (M, g)$는 국소 등거리사상이다. [[sectional-curvature|단면곡률]]의 (4)의 (i)에 의해 $K_{\tilde{g}} \le 0$이다.

$0$에서 시작하는 $\sigma$의 들어올림을 $\tilde{\sigma}$라 하면 $\tilde{\sigma}(1) = \phi_0(a) = v$이다. [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]]의 (1)의 (ii)에 의해 $\tilde{\sigma}$는 각 시각의 둘레에서 $\sigma$에 $\exp_p$의 매끄러운 국소 역함수를 합성한 것이므로 조각마다 연속미분가능하고, [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]]의 (4)의 (ii)에 의해 $\ell_{\tilde{g}}(\tilde{\sigma}) = \ell_g(\sigma)$이다.

$s$에서의 값이 $sv$인 곡선은 $\exp_p$를 합성하면 측지선 $c_v$가 되므로 $\tilde{g}$의 측지선이고([[riemannian-geodesic|리만 측지선]]의 (6)), 그 길이는 $\ell_g(c_v) = |v|_g$이다. $(T_pM, \tilde{g})$는 완비이고 단일연결이며 $K_{\tilde{g}} \le 0$이므로, 카르탕–아다마르 정리의 (3)의 (ii)에 의해 이 측지선은 $0$에서 $v$로 가는 가장 짧은 측지선이다. 따라서
$$
\ell_g(\sigma) = \ell_{\tilde{g}}(\tilde{\sigma}) \ge |v|_g
$$
이다.

**3.** $p = q(x)$인 $x \in \mathbb{S}^n$을 잡는다. [[projections-of-rank-one|계수 1 인 사영의 다양체와 구면의 피복]]의 (3)에 의해 $q : \mathbb{S}^n \to \mathcal{P}^n$은 국소 등거리사상이고 피복 사상이므로, $T_p\mathcal{P}^n$의 모든 원소는 $w \in T_x\mathbb{S}^n$에 대하여 $v = d_xq(w)$로 정확히 한 가지로 쓰이고 $|v|_h = \lVert w \rVert$이다. 측지선은 $q$로 측지선이 되므로 $\exp_p(sv) = q(\exp_x(sw))$이다. $w \ne 0$이면 [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)의 (i)에 의해
$$
\begin{aligned}
\exp_x(w) &= \cos\lVert w \rVert\,x \\
&\quad + \frac{\sin\lVert w \rVert}{\lVert w \rVert}\,w
\end{aligned}
$$
이고, $q$의 값이 $p$인 점은 $x$와 $-x$뿐이다. 그러므로 $\exp_p(v) = p$인 것은 정확히 $|v|_h$가 $\pi$의 음이 아닌 정수배일 때이다. 이때 $x$에서 시작하는 $c_v$의 들어올림은 $s$에서의 값이 $\exp_x(sw)$인 경로이고, 그 끝점은 $|v|_h$가 $\pi$의 짝수배이면 $x$, 홀수배이면 $-x$이다.

$n \ge 2$이면 $\mathbb{S}^n$은 단일연결이므로([[sphere-is-simply-connected|구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다]]의 (4)) 들어올림 대응의 (4)를 $q$에 쓸 수 있다. 상수 연속 경로의 들어올림의 끝점은 $x$이므로, 항등원을 주는 $v$는 정확히 $|v|_h \in \{0, 2\pi, 4\pi, \dots\}$인 것이고, 나머지 원소를 주는 $v$는 정확히 $|v|_h \in \{\pi, 3\pi, 5\pi, \dots\}$인 것이다. $n \ge 2$이므로 길이가 $\pi$인 $v$만 해도 무한히 많다. $(\mathcal{P}^n, h)$는 연결이고 완비이지만 곡률이 $1$이고, 1의 결론 "정확히 하나"가 성립하지 않는다.
:::

:::exercise[구면만큼 먼 두 점이 있는 상수곡률 다양체]
$k > 0$이고 $(M, g)$가 공집합이 아니고 연결인 $m$차원 리만 다양체이며 상수곡률 $k$를 갖는다고 하자.

1. $m \ge 2$이고 $(M, g)$가 완비이며 $d_g(p, q) = \pi/\sqrt{k}$인 $p, q \in M$이 있으면, $(M, g)$가 반지름이 $1/\sqrt{k}$인 구면 $\mathfrak{M}^m_k$와 등거리임을 보여라.
2. 1에서 완비를 뺄 수 없음을 $\mathbb{S}^2 - \{e_1\}$로 보여라.
3. 1에서 $m \ge 2$를 뺄 수 없음을 $k = 4$와 $\mathbb{S}^1$로 보여라.
:::

:::solution
**1.** $r = 1/\sqrt{k}$이고 $S = \mathfrak{M}^m_k$라 하자. 먼저 $S$의 거리를 본다. [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)의 (ii)에 의해 $o \in S$이고 $u \ne -o$이면 $\lVert v \rVert < \pi r$이고 $\exp_o(v) = u$인 $v$가 있으므로
$$
d_S(o, u) < \pi r
$$
이다.

[[killing-hopf-theorem|완비 상수곡률 다양체]]의 (1)에 의해 국소 등거리사상이면서 피복 사상인 $F : S \to M$이 있다. [[local-isometry-is-a-covering|완비 다양체에서 나가는 국소 등거리사상은 피복 사상이다]]의 (1)의 (i)에 의해 $F$는 전사이다. $F(u) = q$인 $u \in S$를 잡자. $F(o) = p$인 모든 $o$에서 [[riemannian-distance|리만 거리와 그 위상]]의 (5)의 (ii)에 의해
$$
d_S(o, u) \ge d_g(p, q) = \pi r
$$
이므로 $u = -o$, 곧 $o = -u$이다. 그러므로 $p$ 위의 섬유의 원소는 $-u$ 하나뿐이다. $M$은 경로연결이므로 [[number-of-sheets|피복 사상의 장수]]의 (1)에 의해 모든 섬유의 원소가 하나이고 $F$는 전단사이다. 전단사인 국소 등거리사상은 리만 등거리사상이다([[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]]의 (4)).

**2.** $M = \mathbb{S}^2 - \{e_1\}$에 유도 계량 $g$를 주자. $k = 1$이다. [[complete-riemannian-manifolds|완비인 계량의 판정과 예]]의 (6)에 의해 $M$은 연결이고 완비가 아니다. 리만 거리와 그 위상의 (5)의 (iv)와 [[bonnet-myers-theorem|보네–마이어스 정리]]의 (4)에 의해 $d_g(e_3, -e_3) \ge \pi$이다. 한편 $0 \le t \le \pi$에서
$$
\gamma(t) = \cos t\,e_3 - \sin t\,e_1
$$
은 첫째 성분이 $0$ 이하이므로 $e_1$을 지나지 않고, $M$ 안에서 $e_3$에서 $-e_3$으로 가며 길이가 $\pi$이다. 따라서 $d_g(e_3, -e_3) = \pi$이다. 그러나 $M$은 $\mathbb{R}^3$의 닫힌집합이 아니어서 콤팩트가 아니므로 $\mathbb{S}^2$와 등거리가 아니다.

**3.** $1$차원 리만 다양체는 모든 $k$에서 상수곡률 $k$를 갖는 것으로 보므로, 유도 계량을 준 $\mathbb{S}^1$은 연결이고 완비이며 상수곡률 $4$를 갖는다. 측지선과 지수 사상의 예의 (2)에 의해 원에서 두 점 사이의 거리는 두 점을 잇는 짧은 호의 길이이므로 $\mathbb{S}^1$에서 $e_1$과 $e_2$ 사이의 거리는 $\frac{\pi}{2} = \pi/\sqrt{4}$이다. 그러나 $e_1$과 $-e_1$ 사이의 거리는 $\pi$이고, 둘레가 $\pi$인 $\mathfrak{M}^1_4$에서는 어느 두 점 사이의 거리도 $\frac{\pi}{2}$ 이하이다. 리만 등거리사상은 거리를 지키므로 $\mathbb{S}^1$은 $\mathfrak{M}^1_4$와 등거리가 아니다.
:::

:::exercise[두 부호의 계량을 함께 가질 수 없는 콤팩트 다양체]
$M \subseteq \mathbb{R}^N$이 공집합이 아니고 연결이며 콤팩트인 $m$차원 다양체이고 $m \ge 1$이라 하자.

1. $M$ 위에 $K_g \le 0$인 리만 계량 $g$가 있으면 모든 $p \in M$에서 $\pi_1(M, p)$가 무한군임을 보여라.
2. $n \ge 2$이면 $\mathcal{P}^n$에 단면곡률이 $0$ 이하인 리만 계량이 없음을 보여라. 또 $m \ge 2$이면 $M$ 위에 다음 두 계량이 함께 있을 수는 없음을 보여라: $K_g \le 0$인 리만 계량 $g$와, $0$이 아닌 모든 접벡터 $v$에서 $\operatorname{Ric}_h(v, v) > 0$인 리만 계량 $h$.
3. $x \in \mathbb{R}^2$에서 $h_x(v, w) = \langle v, w \rangle + \langle x, v \rangle\langle x, w \rangle$로 정한 $h$가 $\mathbb{R}^2$ 위의 완비인 리만 계량이고 $K_h > 0$임을 보여라. 2의 뒷부분에서 콤팩트를 완비로 바꿀 수 있는가?
:::

:::solution
**1.** [[complete-riemannian-manifolds|완비인 계량의 판정과 예]]의 (1)에 의해 $(M, g)$는 완비이다. [[cartan-hadamard-theorem|카르탕–아다마르 정리]]의 (1)과 (2)에 의해 $\tilde{g} = \exp_p^*g$는 $T_pM$ 위의 완비인 계량이고 $\exp_p : (T_pM, \tilde{g}) \to (M, g)$는 국소 등거리사상이고 피복 사상이다. $T_pM$은 $\mathbb{R}^m$과 위상동형이므로 단일연결이다([[local-isometry-of-constant-curvature|상수곡률 계량의 국소 꼴]]의 (3)).

$\pi_1(M, p)$가 유한군이라고 가정하자. [[number-of-sheets|피복 사상의 장수]]의 (2)의 (ii)에 의해 $p$ 위의 섬유는 유한집합 $\{u_1, \dots, u_n\}$이다. $M$이 콤팩트이고 거리는 연속이므로([[riemannian-distance|리만 거리와 그 위상]]의 (4)의 (iii)) 모든 $x \in M$에서 $d_g(x, p) \le D$인 실수 $D$가 있다. $v \in T_pM$이라 하자. [[hopf-rinow-theorem|호프–리노 정리]]의 (3)에 의해 $\exp_p(v)$에서 $p$로 가고 길이가 $D$ 이하인 측지선 $[0, 1] \to M$이 있고, [[local-isometry-is-a-covering|완비 다양체에서 나가는 국소 등거리사상은 피복 사상이다]]의 (1)의 (ii)에 의해 이것을 $v$에서 시작하는 $\tilde{g}$의 측지선으로 들어올릴 수 있다. 들어올린 측지선은 길이가 같고 어떤 $u_i$에서 끝나므로 $d_{\tilde{g}}(v, u_i) \le D$이다.

그러므로 $T_pM$은 $d_{\tilde{g}}$에 대하여 반지름이 $D$인 닫힌 공 $n$개의 합집합이고, 따라서 유계이다. 호프–리노 정리의 (2)의 (d)에 의해 $T_pM$은 콤팩트이다. 그러나 $m \ge 1$이므로 $\mathbb{R}^m$은 콤팩트가 아니고([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)) 모순이다.

**2.** [[projections-of-rank-one|계수 1 인 사영의 다양체와 구면의 피복]]의 (2)와 (4)에 의해 $\mathcal{P}^n$은 콤팩트하고 연결이며 $n \ge 2$이면 기본군의 원소가 둘이다. 1에 의해 $\mathcal{P}^n$에는 단면곡률이 $0$ 이하인 계량이 없다.

$m \ge 2$이고 두 계량이 모두 있다고 하자. $g$에 1을 쓰면 $\pi_1(M, p)$는 무한군이고, $h$에 [[curvature-and-topology-examples|곡률과 위상: 가정을 뺀 경우]]의 (2)를 쓰면 유한군이다. 이것은 모순이다.

**3.** 포물면 $E = \{x \in \mathbb{R}^3 : x_3 = \frac{1}{2}(x_1^2 + x_2^2)\}$에 유도 계량을 주고
$$
\psi(x) = \bigl(x_1, x_2, \tfrac{1}{2}(x_1^2 + x_2^2)\bigr)
$$
로 $\psi : \mathbb{R}^2 \to E$를 정하자. $\psi$는 매끄러운 미분동형이고 $d_x\psi(v) = (v_1, v_2, \langle x, v \rangle)$이므로 $\psi$로 끌어온 계량이 $h$이다. [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]]의 (2)의 (iii)에 의해 $\psi : (\mathbb{R}^2, h) \to E$는 리만 등거리사상이다. 곡률과 위상: 가정을 뺀 경우의 (1)에 의해 $E$는 완비이고 모든 점에서 단면곡률이 양수이므로 $(\mathbb{R}^2, h)$도 그렇다(호프–리노 정리의 (4), [[sectional-curvature|단면곡률]]의 (4)의 (i)).

바꿀 수 없다. [[ricci-and-scalar-curvature|리치 곡률과 스칼라 곡률]]의 (5)의 (ii)에 의해 $0$이 아닌 모든 $v$에서 $\operatorname{Ric}_h(v, v) = K_h|v|_h^2 > 0$이고, 유도 계량은 $\mathbb{R}^2$ 위의 완비이고 곡률이 $0$인 계량이다. 연결이고 완비인 다양체 $\mathbb{R}^2$에는 두 계량이 함께 있다.
:::

:::exercise[곡률이 0 이하일 때 지수 사상과 거리]
$(M, g)$가 공집합이 아니고 연결이며 완비인 리만 다양체이고 $K_g \le 0$이며 $p \in M$이라 하자.

1. 모든 $v, w \in T_pM$에서 $|d_v\exp_p(w)|_g \ge |w|_g$임을 보여라.
2. $M$이 단일연결이면 모든 $v, w \in T_pM$에서
   $$
   \begin{aligned}
   &d_g\bigl(\exp_p(v), \exp_p(w)\bigr) \\
   &\quad \ge |v - w|_g
   \end{aligned}
   $$
   임을 보여라. 단일연결을 빼면 성립하지 않는 예를 $\mathbb{S}^1 \frown \mathbb{R}^1$에서 들어라.
3. $M$이 단일연결이고 $q$와 $x$가 $p$가 아닌 $M$의 점이라 하자. $p$에서 $q$와 $x$로 가는 측지선 $[0, 1] \to M$의 처음 속도가 이루는 각을 $\theta$라 하고 $a = d_g(p, q)$, $b = d_g(p, x)$, $c = d_g(q, x)$라 하면
   $$
   c^2 \ge a^2 + b^2 - 2ab\cos\theta
   $$
   임을 보여라. $\mathbb{S}^2$에서는 이 부등식이 깨지는 세 점이 있음을 보여라.
:::

:::solution
**1.** $w = 0$이면 분명하다. $v = 0$이면 [[exponential-map-of-a-riemannian-manifold|지수 사상]]의 (3)에 의해 등호가 성립한다. $v \ne 0$, $w \ne 0$이라 하고 $\gamma(t) = \exp_p(tv)$, $J(t) = d_{tv}\exp_p(tw)$라 하자. [[jacobi-fields-and-exponential-map|지수 사상의 미분과 야코비 장]]의 (1)에 의해 $J$는 $J(0) = 0$, $\nabla_tJ(0) = w$인 야코비 장이다. [[conjugate-points-along-a-geodesic|측지선을 따른 켤레점]]의 (4)에 의해 $0$의 켤레 시각이 없으므로 $0 < t \le 1$에서 $J(t) \ne 0$이고, $h = |J|_g$는 $(0, 1]$에서 매끄럽고 양수이다. [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 (3)에 의해 $h' = h^{-1}g(\nabla_tJ, J)$이고, 한 번 더 미분하여 야코비 방정식을 넣으면
$$
\begin{aligned}
h'' &= \frac{|\nabla_tJ|_g^2\,|J|_g^2 - g(\nabla_tJ, J)^2}{h^3} \\
&\quad - \frac{g(R(J, \gamma')\gamma', J)}{h}
\end{aligned}
$$
이다. 첫째 항은 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)에 의해 $0$ 이상이고, 둘째 항은 $K_g \le 0$이므로 [[sectional-curvature|단면곡률]]의 (1)의 (iii)에 의해 $0$ 이상이다. 따라서 $h'' \ge 0$이다.

$\eta(t) = t\,h'(t) - h(t)$라 하자. $\eta' = t\,h'' \ge 0$이므로 $\eta$는 $(0, 1]$에서 단조증가이다. $|h'| \le |\nabla_tJ|_g$는 $(0, 1]$에서 유계이고 $t$가 $0$으로 가면 $h(t)$는 $0$으로 가므로 $\eta(t)$도 $0$으로 간다. 그러므로 $\eta \ge 0$이고
$$
\Bigl(\frac{h(t)}{t}\Bigr)' = \frac{\eta(t)}{t^2} \ge 0
$$
이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)). 그런데 $t^{-1}h(t) = |d_{tv}\exp_p(w)|_g$는 $t$가 $0$으로 갈 때 $|d_0\exp_p(w)|_g = |w|_g$로 간다. 따라서 $t = 1$에서의 값 $|d_v\exp_p(w)|_g$는 $|w|_g$ 이상이다.

**2.** [[cartan-hadamard-theorem|카르탕–아다마르 정리]]의 (3)에 의해 $\exp_p : T_pM \to M$은 매끄러운 미분동형이다. 그 역함수를 $G$라 하자. $\exp_p(v)$에서 $\exp_p(w)$로 가는 조각마다 연속미분가능한 $\sigma : [0, 1] \to M$을 잡고 $\tau = G \circ \sigma$라 하면 $\sigma = \exp_p \circ \tau$이므로 1에 의해 유한 개의 점을 빼고
$$
\begin{aligned}
|\sigma'(t)|_g &= |d_{\tau(t)}\exp_p(\tau'(t))|_g \\
&\ge |\tau'(t)|_g
\end{aligned}
$$
이다. 오른쪽의 노름은 $T_pM$의 내적 $g_p$의 것이다. $v = w$이면 보일 것이 없다. $v \ne w$이면 $u = |w - v|_g^{-1}(w - v)$라 하자. $|u|_g = 1$이므로 코시–슈바르츠 부등식의 (2)에 의해
$$
\begin{aligned}
\ell_g(\sigma) &\ge \int_0^1 |\tau'(t)|_g\,dt \\
&\ge \int_0^1 g_p(\tau'(t), u)\,dt \\
&= g_p(w - v, u) = |w - v|_g
\end{aligned}
$$
이다. $\sigma$에 대하여 하한을 잡으면 부등식을 얻는다.

$\mathbb{S}^1 \frown \mathbb{R}^1$의 유도 계량은 연결이고 완비이며 곡률이 $0$이다([[flat-manifolds|평탄한 다양체의 예]]의 (2)). $p = (1, 0, 0)$에서 $v = (0, 2\pi, 0)$과 $w = 0$을 잡으면 [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (4)에 의해 $\exp_p(v) = p = \exp_p(w)$이므로 왼쪽은 $0$이고 오른쪽은 $2\pi$이다.

**3.** 카르탕–아다마르 정리의 (3)의 (ii)에 의해 $p$에서 $q$와 $x$로 가는 측지선 $[0, 1] \to M$은 하나씩이고 가장 짧다. 처음 속도를 $v$, $w$라 하면 $\exp_p(v) = q$, $\exp_p(w) = x$이고 $|v|_g = a$, $|w|_g = b$이며 둘 다 $0$이 아니다. 2에 의해
$$
\begin{aligned}
c^2 &\ge |v - w|_g^2 \\
&= |v|_g^2 + |w|_g^2 - 2g_p(v, w) \\
&= a^2 + b^2 - 2ab\cos\theta
\end{aligned}
$$
이다.

$\mathbb{S}^2$에서 $p = e_3$, $q = e_1$, $x = e_2$라 하자. 세 점은 둘씩 직교하므로 $a = b = c = \frac{\pi}{2}$이고, $e_3$에서 $e_1$과 $e_2$로 가는 가장 짧은 측지선은 $e_1$ 방향과 $e_2$ 방향으로 떠나므로 $\cos\theta = 0$이다. 그런데
$$
c^2 = \frac{\pi^2}{4} < \frac{\pi^2}{2} = a^2 + b^2
$$
이다.
:::

:::exercise[가장 짧은 닫힌 측지선을 한 바퀴 돈 평행 운반]
$M \subseteq \mathbb{R}^N$이 공집합이 아니고 연결이며 콤팩트인 $m$차원 다양체이고 $m \ge 2$라 하자. $g$는 $M$ 위의 리만 계량이고 모든 평면의 단면곡률이 양수라 하자. $M$에 방향을 줄 수 있다고는 가정하지 않는다. $\alpha$는 어떤 상수 연속 경로와도 자유 호모토픽이 아닌 고리이고, 닫힌 측지선 $\gamma : [0, 1] \to M$이 $\alpha$와 자유 호모토픽인 고리 전체의 집합 $\mathcal{F}$의 가장 짧은 고리라 하자. $p = \gamma(0)$이고 $\Pi = \Pi^\gamma_{0,1} : T_pM \to T_pM$이라 하자.

1. $\det \Pi = (-1)^{m-1}$임을 보여라.
2. $n \ge 2$이고 $e_1, \dots, e_{n+1}$이 $\mathbb{R}^{n+1}$의 표준기저라 하자. $0 \le t \le 1$에서
   $$
   \gamma(t) = q(\cos\pi t\,e_1 + \sin\pi t\,e_2)
   $$
   로 정한 $\gamma$가 $(\mathcal{P}^n, h)$의 닫힌 측지선이고, 상수 연속 경로와 자유 호모토픽이 아니며, 자유 호모토픽인 고리 가운데 가장 짧음을 보여라. $\Pi$를 직접 구해 1과 맞는지 확인하라.
3. 단면곡률이 양수라는 가정을 $0$ 이상이라는 것으로 바꾸면 1이 성립하지 않음을 $\mathbb{S}^1 \frown \mathbb{S}^1$로 보여라.
:::

:::solution
**1.** $u = \gamma'(0) = \gamma'(1)$이라 하면 $u \ne 0$이다. $\gamma'$은 평행하므로 $\Pi u = u$이다. [[parallel-transport|평행 운반]]의 (2)에 의해 $\Pi$는 내적을 지킨다. 따라서 $W = \{w \in T_pM : g(w, u) = 0\}$에 대하여 $\Pi(W) \subseteq W$이고, $\Pi$를 $W$로 제한한 $S : W \to W$는 [[orthogonal-map|직교사상]]이다. $\dim W = m - 1$이다. $u$에 $W$의 기저를 이어 붙인 $T_pM$의 기저에 관한 $\Pi$의 행렬은 첫째 열이 단위벡터이고 나머지 부분이 $S$의 행렬이므로 $\det \Pi = \det S$이다([[determinant-with-leading-columns|처음 몇 열이 단위벡터의 배수인 행렬의 행렬식]]의 (1)). 이 수를 $d$라 하자.

$i$를 $W$의 항등사상이라 하자. 직교사상의 (6)에 의해 $S \circ S^* = i$이고, 수반사상의 행렬식은 본래의 행렬식과 같다([[adjoint-map|수반사상]]의 (5), [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)). 그러므로 $d^2 = 1$이고 $d$는 $1$이거나 $-1$이다. 또 $S - i = -S \circ (S - i)^*$이므로 [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 (3)과 (5)에 의해
$$
\begin{aligned}
&\det(S - i) \\
&\quad = (-1)^{m-1}d\,\det(S - i)
\end{aligned}
$$
이다.

$d \ne (-1)^{m-1}$이라고 가정하자. 그러면 $(-1)^{m-1}d = -1$이므로 $\det(S - i) = 0$이고, $Sw = w$이고 $|w|_g = 1$인 $w \in W$가 있다. $V(0) = w$이고 $\gamma$를 따라 평행한 벡터장을 $V$라 하면 $V(1) = \Pi w = V(0)$이고, 모든 시각에서 $|V|_g = 1$이며 $V$는 $\gamma'$과 직교한다. $V$가 주는 지수 변분을 $f$라 하자. [[first-variation-of-energy|에너지의 첫째 변분]]의 (3)에 의해 모든 $s$에서 $f(0, s) = f(1, s)$이므로 $f_s$는 고리이다. [[second-variation-of-energy|에너지의 둘째 변분]]의 (3)의 (iii)과 (6)에 의해 $E_f'(0) = 0$이고
$$
\begin{aligned}
&E_f''(0) = \mathcal{I}_\gamma(V, V) \\
&\quad = -\int_0^1 K_g(V, \gamma')\,|\gamma'|_g^2\,dt < 0
\end{aligned}
$$
이다. 그러므로 $s$가 $0$이 아니고 $0$에 충분히 가까우면 $E_f(s) < E_f(0)$이고([[second-derivative-test|이계도함수 판정법]]의 (3)), [[energy-of-a-curve|곡선의 에너지와 길이]]의 (2)에 의해
$$
\begin{aligned}
\ell_g(f_s)^2 &\le 2E_f(s) \\
&< 2E_f(0) = \ell_g(\gamma)^2
\end{aligned}
$$
이다. $f(t, \cdot)$은 속력이 $1$인 측지선이므로 모든 $t$에서 $d_g(\gamma(t), f_s(t)) \le |s|$이다. 콤팩트 집합 $M$의 고른 정규 반지름보다 $|s|$가 작으면 [[homotopy-of-nearby-loops|가까운 고리는 호모토픽하다]]의 (1)에 의해 $f_s$는 $\gamma$와 자유 호모토픽이고 따라서 $f_s \in \mathcal{F}$이다. 이것은 $\gamma$가 $\mathcal{F}$의 가장 짧은 고리라는 것에 어긋난다. 그러므로 $d = (-1)^{m-1}$이다.

**2.** $\sigma(t) = \cos\pi t\,e_1 + \sin\pi t\,e_2$는 $\mathbb{S}^n$의 측지선이고 [[projections-of-rank-one|계수 1 인 사영의 다양체와 구면의 피복]]의 (3)에 의해 $q$는 국소 등거리사상이므로 $\gamma = q \circ \sigma$는 측지선이다. 그 식 $d_xq(v) = \operatorname{vec}(xv^T + vx^T)$에서
$$
d_{-x}q(-v) = d_xq(v)
$$
이다. $\sigma(1) = -e_1$이고 $\sigma'(1) = -\pi e_2 = -\sigma'(0)$이므로 $\gamma(1) = \gamma(0)$이고 $\gamma'(1) = \gamma'(0)$이다. 곧 $\gamma$는 닫힌 측지선이고 길이는 $\pi$이다.

$\beta$가 $\mathcal{P}^n$의 고리이고 그 들어올림 $\tilde{\beta}$가 $\mathbb{S}^n$의 고리이면, $\mathbb{S}^n$은 단일연결이므로([[sphere-is-simply-connected|구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다]]의 (4)) $\tilde{\beta}$는 상수 연속 경로와 경로 호모토픽이고 $\beta = q \circ \tilde{\beta}$도 그렇다. 거꾸로 $\beta$가 상수 연속 경로와 자유 호모토픽이면 가까운 고리는 호모토픽하다의 (2)의 (iv)에 의해 $\beta(0)$의 상수 연속 경로와 경로 호모토픽이고, [[lifting-correspondence|들어올림 대응]]의 (1)에 의해 $\tilde{\beta}$의 끝점은 시작점과 같다. $\gamma$의 들어올림 $\sigma$는 $e_1$에서 $-e_1$로 가므로 $\gamma$는 상수 연속 경로와 자유 호모토픽이 아니다. $\beta$가 $\gamma$와 자유 호모토픽이고 조각마다 연속미분가능하면 $\beta$도 상수 연속 경로와 자유 호모토픽이 아니므로, $\tilde{\beta}$는 어떤 점 $x$에서 $-x$로 간다. 그 길이는 $\beta$의 길이와 같고 $x$와 $-x$ 사이의 거리 $\pi$ 이상이다([[bonnet-myers-theorem|보네–마이어스 정리]]의 (4)). 따라서 $\gamma$는 가장 짧다.

$3 \le j \le n + 1$이면 $e_j$는 모든 $\sigma(t)$와 직교하는 상수 벡터장이다. [[second-fundamental-form-of-a-submanifold|부분다양체의 제2 기본 형식]]의 (2)와 [[curvature-of-spheres-and-hypersurfaces|구면과 초곡면의 곡률]]의 (1)에 의해 $\sigma$를 따라
$$
\begin{aligned}
0 = e_j' &= \nabla_te_j - \langle \sigma', e_j \rangle\sigma \\
&= \nabla_te_j
\end{aligned}
$$
이므로 $e_j$는 평행하다. 평행 운반의 (5)에 의해
$$
\begin{aligned}
&\Pi\bigl(d_{e_1}q(e_j)\bigr) = d_{-e_1}q(e_j) \\
&\quad = -d_{e_1}q(e_j)
\end{aligned}
$$
이고, $\Pi\bigl(d_{e_1}q(e_2)\bigr) = d_{e_1}q(e_2)$이다. $d_{e_1}q(e_2), \dots, d_{e_1}q(e_{n+1})$은 $T_p\mathcal{P}^n$의 기저이므로 $\Pi$의 행렬은 대각행렬이고 대각성분은 $1$ 하나와 $-1$이 $n - 1$개이다. 따라서 $\det \Pi = (-1)^{n-1}$이고 1과 맞는다.

**3.** [[closed-geodesic-examples|닫힌 측지선의 예]]의 (1)의 국소 등거리사상 $P : \mathbb{R}^2 \to \mathbb{S}^1 \frown \mathbb{S}^1$을 쓰자. 곡률은 $0$이고, $\gamma(t) = P(2\pi t, 0)$은 그 항목의 (1)의 (iii)에 의해 감는 쌍이 $(1, 0)$인 고리 가운데 가장 짧은 닫힌 측지선이며, (1)의 (ii)에 의해 상수 연속 경로와 자유 호모토픽이 아니다. $\mathbb{R}^2$의 상수 벡터장은 평행하므로 평행 운반의 (5)에 의해 $j = 1, 2$에서
$$
\Pi\bigl(d_{(0,0)}P(e_j)\bigr) = d_{(2\pi,0)}P(e_j)
$$
이고, $P(x_1 + 2\pi, x_2) = P(x_1, x_2)$이므로 오른쪽은 $d_{(0,0)}P(e_j)$와 같다. 그러므로 $\Pi$는 항등사상이고 $\det \Pi = 1$이다. $m = 2$이므로 $(-1)^{m-1} = -1$과 다르다.
:::
