---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---

:::exercise[상수곡률 곡면의 원의 둘레와 에너지]
$(M, g)$가 상수곡률 $k$를 갖는 $2$차원 리만 다양체이고 $p \in M$이며 $b_1$, $b_2$가 $T_pM$의 정규직교 기저라 하자. $r > 0$이고 $|v|_g \le r$인 모든 $v \in T_pM$이 $\mathscr{E}_p$에 든다고 하자. $0 \le \theta \le 2\pi$에서
$$
\begin{aligned}
&c_r(\theta) \\
&= \exp_p\bigl(r\cos\theta\,b_1 + r\sin\theta\,b_2\bigr)
\end{aligned}
$$
로 정한다.

1. $\ell_g(c_r) = 2\pi|\operatorname{sn}_k(r)|$이고 $E_g(c_r) = \pi\operatorname{sn}_k(r)^2$임을 보여라.
2. $\mathbb{S}^2$, $\mathbb{R}^2$, $\mathsf{U}^2$에서 반지름이 $r$인 원의 둘레를 각각 구하라. $\mathsf{U}^2$의 계량은 $x_2^{-2}\langle \cdot, \cdot \rangle$이고 나머지는 유도 계량이다. $\mathbb{S}^2$에서 $r = \pi$이면 $c_r$는 어떤 곡선인가?
3. $r$이 $0$으로 갈 때 $r^{-3}\bigl(2\pi r - \ell_g(c_r)\bigr)$의 극한을 구하라.
:::

:::solution
**1.** $u(\theta) = \cos\theta\,b_1 + \sin\theta\,b_2$라 하면 $|u|_g = 1$이고, $u'(\theta) = -\sin\theta\,b_1 + \cos\theta\,b_2$는 길이가 $1$이며 $u(\theta)$와 직교한다. $c_r(\theta) = \exp_p(ru(\theta))$이므로 연쇄법칙과 [[jacobi-fields-in-constant-curvature|상수곡률에서의 야코비 장]]의 (3)에 의해
$$
\begin{aligned}
|c_r'(\theta)|_g &= |d_{ru(\theta)}\exp_p(ru'(\theta))|_g \\
&= r \cdot r^{-1}|\operatorname{sn}_k(r)| \\
&= |\operatorname{sn}_k(r)|
\end{aligned}
$$
이다. 속력이 일정하므로 길이는 $2\pi|\operatorname{sn}_k(r)|$이고 에너지는 $\frac{1}{2} \cdot 2\pi\operatorname{sn}_k(r)^2$이다.

**2.** 세 곡면은 차례로 상수곡률 $1$, $0$, $-1$을 갖고, 모든 측지선이 $\mathbb{R}$에서 정의되므로 $r > 0$이 무엇이든 1을 쓸 수 있다. 둘레는 차례로
$$
2\pi|\sin r|,\quad 2\pi r,\quad 2\pi\sinh r
$$
이다. $\mathbb{S}^2$에서 $r = \pi$이면 둘레가 $0$이므로 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]]의 (3)에 의해 $c_\pi$는 상수 곡선이다. 그 값은 $-p$이다.

**3.** 모든 $|v|_g \le r$이 $\mathscr{E}_p$에 드는 작은 $r$에서만 생각하면 된다. 상수곡률에서의 야코비 장의 (1)에 의해 $\operatorname{sn}_k$의 $0$에서의 값과 1, 2, 3계 도함수의 값은 차례로 $0$, $1$, $0$, $-k$이다. [[taylor-theorem|테일러 정리]]의 (3)에 의해 $r > 0$마다 $0 < \xi < r$인 $\xi$가 있어
$$
\operatorname{sn}_k(r) = r + \frac{\operatorname{sn}_k'''(\xi)}{6}r^3
$$
이다. $r$이 작으면 $\operatorname{sn}_k(r) > 0$이고, $r$이 $0$으로 가면 $\operatorname{sn}_k'''(\xi)$는 $-k$로 간다. 따라서
$$
\begin{aligned}
&r^{-3}\bigl(2\pi r - 2\pi\operatorname{sn}_k(r)\bigr) \\
&\quad = -\frac{\pi}{3}\operatorname{sn}_k'''(\xi)
\end{aligned}
$$
의 극한은 $\frac{\pi k}{3}$이다. 작은 원의 둘레를 재면 곡률을 알 수 있다.
:::

:::exercise[시험 함수 둘로 본 구면의 측지선]
$m \ge 2$이고 $\mathbb{S}^m$에 유도 계량을 주자. $L > 0$이고 $\gamma : [0, L] \to \mathbb{S}^m$이 속력이 $1$인 측지선이며 $P$가 $\gamma$를 따라 평행하고 $|P|_g = 1$, $g(P, \gamma') = 0$인 벡터장이라 하자. $0 \le t \le L$에서
$$
\begin{aligned}
\varphi_1(t) &= \min\{t, L - t\}, \\
\varphi_2(t) &= t(L - t)
\end{aligned}
$$
라 하자.

1. $\mathcal{I}_\gamma(\varphi_1P, \varphi_1P)$와 $\mathcal{I}_\gamma(\varphi_2P, \varphi_2P)$를 구하고, 각각 음수인 $L$을 모두 구하라.
2. 1의 계산과, 구면에서 길이가 $\pi$인 가장 짧은 측지선이 있다는 것을 써서 $\pi^2 \le 10$임을 보여라.
3. $\pi < L \le \sqrt{10}$이면 1의 두 계산으로는 $\gamma$가 가장 짧은지 알 수 없다. 이때 $\gamma$가 가장 짧지 않음을 이 단원의 다른 정리로 보여라.
:::

:::solution
**1.** $\mathbb{S}^m$은 상수곡률 $1$을 가지므로 $g(R(P, \gamma')\gamma', P) = 1$이다. [[second-variation-of-energy|에너지의 둘째 변분]]의 (6)에 의해
$$
\mathcal{I}_\gamma(\varphi P, \varphi P) = \int_0^L (\varphi'^2 - \varphi^2)\,dt
$$
이다. $\varphi_1$은 $[0, \frac{L}{2}]$와 $[\frac{L}{2}, L]$에서 매끄럽고 $\varphi_1'^2 = 1$이므로
$$
\begin{aligned}
\mathcal{I}_\gamma(\varphi_1P, \varphi_1P) &= L - 2\int_0^{L/2} t^2\,dt \\
&= L - \frac{L^3}{12}
\end{aligned}
$$
이다. 음수인 것은 정확히 $L > \sqrt{12}$일 때이다. $\varphi_2' = L - 2t$이므로
$$
\begin{aligned}
&\int_0^L (L - 2t)^2\,dt = \frac{L^3}{3}, \\
&\int_0^L t^2(L - t)^2\,dt \\
&\quad = \frac{L^5}{3} - \frac{L^5}{2} + \frac{L^5}{5} = \frac{L^5}{30}
\end{aligned}
$$
이고
$$
\begin{aligned}
&\mathcal{I}_\gamma(\varphi_2P, \varphi_2P) \\
&\quad = \frac{L^3}{30}(10 - L^2)
\end{aligned}
$$
이다. 음수인 것은 정확히 $L > \sqrt{10}$일 때이다.

**2.** $L = \pi$이고 $\gamma$가 길이가 $\pi$인 가장 짧은 측지선이라 하자. $\varphi_2P$는 두 끝에서 $0$이므로 에너지의 둘째 변분의 (4)에 의해 $\mathcal{I}_\gamma(\varphi_2P, \varphi_2P) \ge 0$이고, 1에 의해 $10 - \pi^2 \ge 0$이다. ($\varphi_1$을 쓰면 더 약한 $\pi^2 \le 12$를 얻는다.)

**3.** $0 < \pi < L$이고 [[conjugate-points-along-a-geodesic|측지선을 따른 켤레점]]의 (5)에 의해 $\pi$는 $\gamma$를 따른 $0$의 켤레 시각이다. [[geodesics-beyond-conjugate-points|켤레점을 지난 측지선은 가장 짧지 않다]]의 (3)에 의해 $\ell_g(\gamma) > d_g(\gamma(0), \gamma(L))$이다. 시험 함수로 음수를 얻지 못했다는 것은 그 방향으로 줄지 않는다는 뜻일 뿐이고, 다른 방향에 대해서는 아무것도 말하지 않는다.
:::

:::exercise[경선을 따라가면 켤레점이 없다]
$J \subseteq \mathbb{R}$가 열린구간이고 $f : J \to \mathbb{R}$가 매끄러우며 값이 양수라 하자. $O = J \times \mathbb{R} \subseteq \mathbb{R}^2$에 계량 $g_{(r, \theta)}(v, w) = v_1w_1 + f(r)^2v_2w_2$를 주고, 실수 $\theta_0$에 대하여 $\gamma(t) = (t, \theta_0)$($t \in J$)이라 하자.

1. $\gamma$가 속력이 $1$인 측지선이고, $t$에서의 값이 $e_2$인 벡터장이 $\gamma$를 따른 야코비 장임을 보여라.
2. $\gamma$를 따른 켤레 시각이 없음을 보여라.
3. $J = \mathbb{R}$이고 $f(r) = 2 + \cos r$라 하자. $\beta(t) = (0, \frac{t}{3})$이 속력이 $1$인 측지선임을 보이고, $\beta$를 따른 $0$의 켤레 시각을 모두 구하라.
:::

:::solution
**1.** $|\gamma'|_g = 1$이다. $a < b$가 $J$의 점이고 $\sigma$가 $\gamma(a)$에서 $\gamma(b)$로 가는 조각마다 연속미분가능한 곡선이면 $|\sigma'|_g \ge |\sigma_1'|$이므로 길이가 $b - a$ 이상이다. 따라서 $\gamma|_{[a, b]}$는 가장 짧은 곡선이고 속력이 일정하므로 [[uniform-normal-radius|콤팩트 집합 위의 고른 정규 반지름]]의 (3)에 의해 측지선이다. $a$, $b$는 임의이므로 [[riemannian-geodesic|리만 측지선]]의 (2)의 (ii)에 의해 $\gamma$는 측지선이다.

같은 까닭에 모든 $s$에서 $t$를 $(t, \theta_0 + s)$로 보내는 곡선은 측지선이다. $F(t, s) = (t, \theta_0 + s)$에 [[jacobi-field|야코비 장]]의 (4)를 쓰면 $\partial_sF = e_2$는 $\gamma$를 따른 야코비 장이다.

**2.** $E$를 야코비 장의 (6)의 평행한 단위 벡터장이라 하자. $\gamma'$과 직교하는 접공간은 $1$차원이고 $|e_2|_g = f(t)$이므로, $y_0 = g(e_2, E)$라 하면 $e_2 = y_0E$이고 $|y_0| = f$이다. $y_0$은 연속이고 $0$이 되지 않으므로 부호가 일정하다. $E$의 부호를 골라 $y_0 = f$라 하자. 야코비 장의 (6)에 의해 $f'' + (K_g \circ \gamma)f = 0$이다.

$t_0 \ne t_1$이고 $V$가 $V(t_0) = 0$, $V(t_1) = 0$인 $\gamma$를 따른 야코비 장이라 하자. [[conjugate-points-along-a-geodesic|측지선을 따른 켤레점]]의 (1)의 (ii)에 의해 $V$는 $\gamma'$과 직교하므로 $V = yE$이고 $y'' + (K_g \circ \gamma)y = 0$이다. 그러면
$$
(y'f - yf')' = y''f - yf'' = 0
$$
이므로 어떤 실수 $c$에 대하여 $y'f - yf' = c$이고
$$
\Bigl(\frac{y}{f}\Bigr)' = \frac{c}{f^2}
$$
이다. $y/f$는 $c \ne 0$이면 순증가이거나 순감소여서 서로 다른 두 점에서 $0$일 수 없다. 따라서 $c = 0$이고 $y/f$는 상수이며, $y(t_0) = 0$이므로 $y = 0$이다. 켤레 시각은 없다.

**3.** $S(r, \theta) = (-r, \theta)$는 $f(-r) = f(r)$이므로 $O$의 리만 등거리사상이다. $S$는 $B = \{0\} \times \mathbb{R}$의 점을 모두 고정하고, 그 미분이 고정하는 벡터는 $e_2$의 실수배, 곧 $B$의 접벡터뿐이다. [[totally-geodesic-submanifold|전측지 부분다양체]]의 (3)에 의해 $B$는 전측지이다. $B$로 제한한 계량은 $9v_2w_2$로 일정하므로, $\beta$는 [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (1)에 의해 $B$의 측지선이고, 전측지 부분다양체의 (1)에 의해 $O$의 측지선이다. $|\beta'|_g = f(0) \cdot \frac{1}{3} = 1$이다.

[[curvature-examples|곡률의 계산]]의 (1)에 의해 $K_g(0, \theta) = -f''(0)/f(0) = \frac{1}{3}$이다. $\beta$를 따른 켤레 시각을 주는 야코비 장은 $\beta'$과 직교하므로 야코비 장의 (6)에 의해 $y'' + \frac{1}{3}y = 0$인 $y$로 정해진다. $y(0) = 0$인 해는 $\sin(t/\sqrt{3})$의 실수배이므로 $0$의 켤레 시각은 $j\pi\sqrt{3}$($j$는 $0$이 아닌 정수)이다.

2에 의해 경선은 같은 곡면의 곡률이 양수인 곳을 지나가면서도 켤레점을 만들지 않는다. 지나가는 곳에 곡률이 양수인 점이 있다는 것만으로는 켤레점이 있다고 할 수 없다.
:::

:::exercise[두 구면의 곱의 켤레 시각]
$a, b > 0$이고 $\mathbb{S}^2(a), \mathbb{S}^2(b) \subseteq \mathbb{R}^3$을 반지름이 $a$, $b$인 구면이라 하자. $M = \mathbb{S}^2(a) \frown \mathbb{S}^2(b) \subseteq \mathbb{R}^6$에 유도 계량을 준다. $\alpha : \mathbb{R} \to \mathbb{S}^2(a)$와 $\beta : \mathbb{R} \to \mathbb{S}^2(b)$가 속력이 $\lambda \ge 0$, $\mu \ge 0$인 측지선이고 $\lambda^2 + \mu^2 = 1$이며 $\gamma(t) = \alpha(t) \frown \beta(t)$라 하자.

1. $\gamma$가 속력이 $1$인 측지선이고, $\gamma$를 따른 야코비 장은 정확히 $\alpha$, $\beta$를 따른 야코비 장 $J_1$, $J_2$를 이어 붙인 $J_1 \frown J_2$임을 보여라.
2. $\lambda, \mu > 0$일 때 $\gamma$를 따른 $0$의 켤레 시각 가운데 양수인 것과 그 겹수를 구하라. $\lambda = 0$이면 어떻게 되는가?
3. $a = b = 1$, $\lambda = \frac{3}{5}$, $\mu = \frac{4}{5}$일 때 $0 < t \le 5\pi$인 켤레 시각을 겹수와 함께 모두 적어라.
:::

:::solution
**1.** $x \frown y$에서의 $M$의 접공간은 두 접공간의 벡터를 이어 붙인 것 전체이므로, 그곳으로의 직교사영은 성분마다의 직교사영이다. [[connection-of-a-submanifold|부분다양체의 접속은 사영이다]]의 (3)에 의해 $\gamma$를 따른 $V = V_1 \frown V_2$에 대하여
$$
\nabla_tV = (\nabla_tV_1) \frown (\nabla_tV_2)
$$
이다. $V = \gamma'$으로 두면 $\gamma$는 측지선이고, $|\gamma'|_g^2 = \lambda^2 + \mu^2 = 1$이다. [[curvature-examples|곡률의 계산]]의 (4)의 (i)에 의해 $R(V, \gamma')\gamma'$은 $R(V_1, \alpha')\alpha'$과 $R(V_2, \beta')\beta'$을 이어 붙인 것이다. 여기서 $R$는 차례로 $M$, $\mathbb{S}^2(a)$, $\mathbb{S}^2(b)$의 리만 곡률이다. 따라서 $V$의 야코비 방정식은 $V_1$과 $V_2$의 야코비 방정식이 함께 성립한다는 것과 같다.

**2.** 1에 의해 $t$의 겹수는 $\alpha$를 따른 겹수와 $\beta$를 따른 겹수의 합이다(켤레 시각이 아니면 $0$으로 센다). $\mathbb{S}^2(a)$는 상수곡률 $a^{-2}$을 갖는다. [[conjugate-points-along-a-geodesic|측지선을 따른 켤레점]]의 (5)에 의해 속력이 $1$인 측지선의 켤레 시각은 $0$이 아닌 정수 $j$에 대한 $j\pi a$이고 겹수는 $1$이다. 같은 항목의 (1)의 (i)에 의해 속력이 $\lambda > 0$인 $\alpha$에서는 $j\pi a/\lambda$이다. $\beta$도 같다. 그러므로 양수인 켤레 시각은
$$
\frac{j\pi a}{\lambda},\quad \frac{j\pi b}{\mu} \quad (j = 1, 2, \dots)
$$
이고, 두 열에 모두 나오는 수의 겹수는 $2$, 한쪽에만 나오는 수의 겹수는 $1$이다.

$\lambda = 0$이면 $\mu = 1$이고 $\alpha$는 상수 곡선이다. 측지선을 따른 켤레점의 (1)의 (ii)에 의해 상수 곡선을 따른 켤레 시각은 없으므로 켤레 시각은 $j\pi b$뿐이고 겹수는 $1$이다. $M$은 $4$차원이지만 겹수는 상한 $3$에 이르지 못한다.

**3.** 첫째 열은 $\frac{5\pi}{3}j$, 둘째 열은 $\frac{5\pi}{4}j$이다. $5\pi$ 이하인 것을 작은 것부터 적으면
$$
\begin{gathered}
\frac{5\pi}{4},\ \frac{5\pi}{3},\ \frac{5\pi}{2},\\
\frac{10\pi}{3},\ \frac{15\pi}{4},\ 5\pi
\end{gathered}
$$
이다. 앞의 다섯은 겹수가 $1$이고, $5\pi$는 $j = 3$과 $j = 4$로 두 열에 모두 나오므로 겹수가 $2$이다.
:::

:::exercise[부분다양체로 가는 가장 짧은 길은 수직으로 닿는다]
$(M, g)$가 연결이고 차원이 자연수인 리만 다양체, $S \subseteq M$이 공집합이 아니고 차원이 자연수인 다양체, $p \in M$이고 $p \notin S$라 하자. $q \in S$가 모든 $x \in S$에서 $d_g(p, q) \le d_g(p, x)$를 만족하고, $\gamma : [0, 1] \to M$이 $p$에서 $q$로 가는 가장 짧은 측지선이라 하자.

1. $v \in T_qS$라 하자. 양수 $\delta$와 $\gamma$의 조각마다 매끄러운 변분 $f : [0, 1] \times (-\delta, \delta) \to M$이 있어, 모든 $s$에서 $f(0, s) = p$이고 $f(1, s) \in S$이며 변분장의 $1$에서의 값이 $v$임을 보여라.
2. $\gamma'(1)$이 $T_qS$의 모든 벡터와 직교함을 보여라.
3. $(M, g)$가 완비이고 $S_1, S_2 \subseteq M$이 공집합이 아니고 콤팩트이며 차원이 자연수인 서로소인 다양체라 하자. $S_1$의 점에서 $S_2$의 점으로 가는 측지선 가운데 두 끝에서 $S_1$, $S_2$와 각각 수직인 것이 있음을 보여라. 두 집합이 콤팩트라는 가정을 둘 다 $M$의 닫힌집합이라는 가정으로 바꾸면 결론이 깨질 수 있음을 $\mathbb{R}^2$에서 보여라.
:::

:::solution
**1.** $p \ne q$이므로 $\gamma$의 속력 $c$는 양수이다. [[uniform-normal-radius|콤팩트 집합 위의 고른 정규 반지름]]의 (1)에 의해 콤팩트 집합 $\gamma([0, 1])$의 고른 정규 반지름 $\varepsilon$이 있다. $0 < \eta < 1$이고 $c\eta < \varepsilon$인 $\eta$를 잡고 $t_1 = 1 - \eta$, $x = \gamma(t_1)$이라 하자. $\exp_x(\eta\gamma'(t_1)) = q$이고 $|\eta\gamma'(t_1)|_g = c\eta < \varepsilon$이므로 $\exp_x^{-1}(q) = \eta\gamma'(t_1)$이다.

$S$의 국소 매개화를 써서 $\sigma(0) = q$, $\sigma'(0) = v$인 매끄러운 $\sigma : (-\delta, \delta) \to S$를 잡는다. $c\eta < \varepsilon' < \varepsilon$인 $\varepsilon'$을 잡고 $\delta$를 줄이면 모든 $s$에서 $d_g(x, \sigma(s)) < \varepsilon'$이다. 이제 $0 \le t \le t_1$에서 $f(t, s) = \gamma(t)$, $t_1 \le t \le 1$에서
$$
\begin{aligned}
&f(t, s) = \exp_x\Bigl( \\
&\quad \frac{t - t_1}{\eta}\exp_x^{-1}(\sigma(s))\Bigr)
\end{aligned}
$$
로 정한다. [[shortest-curves-in-a-normal-ball|정규 공 안의 가장 짧은 곡선]]의 (3)의 (iii)에 의해 $\exp_x^{-1}$은 매끄럽고 $|\exp_x^{-1}(\sigma(s))|_g < \varepsilon'$이므로, 아래 식은 $[t_1, 1] \times (-\delta, \delta)$를 포함하는 열린집합에서도 정의되고 매끄럽다. 위 식도 [[riemannian-geodesic|리만 측지선]]의 (4)에 의해 $\gamma$를 조금 늘려 그렇게 볼 수 있다. $t = t_1$에서 두 식의 값은 모두 $x$이고, $s = 0$이면 아래 식은 $\exp_x((t - t_1)\gamma'(t_1)) = \gamma(t)$이다. 따라서 $f$는 $\gamma$의 조각마다 매끄러운 변분이고 $f(0, s) = p$, $f(1, s) = \sigma(s) \in S$이며 변분장의 $1$에서의 값은 $\sigma'(0) = v$이다.

**2.** $v \in T_qS$에 대하여 1의 $f$를 잡고 변분장을 $V$라 하자. [[energy-of-a-curve|곡선의 에너지와 길이]]의 (4)에 의해 모든 $s$에서
$$
\begin{aligned}
E_f(s) &\ge \tfrac{1}{2}d_g(p, f(1, s))^2 \\
&\ge \tfrac{1}{2}d_g(p, q)^2 = E_f(0)
\end{aligned}
$$
이다. 곧 $E_f$는 $0$에서 최솟값을 가지므로 [[interior-extremum|극값에서 미분계수는 0 이다]]의 (3)에 의해 $E_f'(0) = 0$이다. $\gamma$는 매끄러운 측지선이므로 [[first-variation-of-energy|에너지의 첫째 변분]]의 (2)에서 적분과 나누는 점의 항이 모두 $0$이고, $V(0) = 0$이므로
$$
\begin{aligned}
0 = E_f'(0) &= g(V, \gamma')(1) \\
&= g(v, \gamma'(1))
\end{aligned}
$$
이다.

**3.** $d_g$는 [[riemannian-distance|리만 거리와 그 위상]]의 (4)의 (iii)에 의해 연속이고 $S_1 \frown S_2$는 콤팩트이므로, $d_g(p, q)$가 가장 작은 $p \in S_1$, $q \in S_2$가 있다. 서로소이므로 $p \ne q$이다. [[hopf-rinow-theorem|호프–리노 정리]]의 (3)에서 $p$에서 $q$로 가는 가장 짧은 측지선 $\gamma$를 얻는다. $q$는 $S_2$에서 $p$에 가장 가까운 점이고 $p \notin S_2$이므로 2에 의해 $\gamma'(1)$은 $T_qS_2$와 직교한다. $p$는 $S_1$에서 $q$에 가장 가까운 점이므로, 거꾸로 가는 측지선에 2를 쓰면 $\gamma'(0)$은 $T_pS_1$과 직교한다.

$\mathbb{R}^2$에서 $S_1 = \{x : x_2 = 0\}$, $S_2 = \{x : x_2 = \exp(x_1)\}$이라 하자. 둘은 닫힌집합이고 서로소이다. $\mathbb{R}^2$의 측지선은 직선을 일정한 속력으로 가는 것이므로, $S_1$과 수직으로 만나는 것은 세로 직선뿐이다. 그러나 $S_2$의 접벡터 $(1, \exp(x_1))$은 세로 방향 $(0, 1)$과의 내적이 $\exp(x_1) > 0$이므로 세로 직선은 $S_2$와 수직으로 만나지 않는다. 두 끝에서 모두 수직인 측지선은 없다.
:::

:::exercise[두 끝에서 본 벌어짐은 같다]
$(M, g)$가 차원이 자연수인 리만 다양체이고 $p \in M$, $v \in \mathscr{E}_p$라 하자. $\gamma(t) = \exp_p(tv)$($0 \le t \le 1$), $q = \gamma(1)$, $v' = -\gamma'(1)$이라 하자.

1. $v' \in \mathscr{E}_q$이고 $\exp_q(v') = p$임을 보여라.
2. 모든 $w \in T_pM$과 $w' \in T_qM$에서
   $$
   \begin{aligned}
   &g_q\bigl(d_v\exp_p(w), w'\bigr) \\
   &\quad = g_p\bigl(w, d_{v'}\exp_q(w')\bigr)
   \end{aligned}
   $$
   임을 보여라.
3. $M$이 $2$차원이고 $v \ne 0$이라 하자. $w \in T_pM$, $w' \in T_qM$이 길이가 $1$이고 차례로 $v$, $v'$과 직교하면
   $$
   |d_v\exp_p(w)|_g = |d_{v'}\exp_q(w')|_g
   $$
   임을 보여라.
:::

:::solution
**1.** $t$에서의 값이 $\gamma(1 - t)$인 곡선은 [[riemannian-geodesic|리만 측지선]]의 (5)에 의해 $[0, 1]$에서 정의된 측지선이고, $q$에서 속도 $-\gamma'(1) = v'$으로 출발하여 시각 $1$에 $p$에 이른다.

**2.** [[jacobi-fields-and-exponential-map|지수 사상의 미분과 야코비 장]]의 (1)에 의해 $J_1(t) = d_{tv}\exp_p(tw)$는 $\gamma$를 따른 야코비 장이고
$$
\begin{gathered}
J_1(0) = 0,\quad \nabla_tJ_1(0) = w, \\
J_1(1) = d_v\exp_p(w)
\end{gathered}
$$
이다. 같은 까닭에 $\tilde{J}(t) = d_{tv'}\exp_q(tw')$은 1의 거꾸로 가는 측지선을 따른 야코비 장이다. $J_2(t) = \tilde{J}(1 - t)$라 하면 [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 (5)에 의해 $\nabla_tJ_2(t) = -(\nabla_t\tilde{J})(1 - t)$이고, 두 번 미분하면 부호가 돌아오며 $R(J, \gamma')\gamma'$은 $\gamma'$의 부호를 바꾸어도 같으므로 $J_2$는 $\gamma$를 따른 야코비 장이다. 그리고
$$
\begin{gathered}
J_2(1) = 0,\quad \nabla_tJ_2(1) = -w', \\
J_2(0) = d_{v'}\exp_q(w')
\end{gathered}
$$
이다. [[jacobi-field|야코비 장]]의 (3)에 의해 $g(\nabla_tJ_1, J_2) - g(J_1, \nabla_tJ_2)$는 $t = 0$과 $t = 1$에서 같은 값을 갖는다. $t = 0$에서는 $g_p(w, d_{v'}\exp_q(w'))$이고 $t = 1$에서는 $g_q(d_v\exp_p(w), w')$이다.

**3.** $J_1(0) = 0$이고 $\nabla_tJ_1(0) = w$는 $\gamma'(0) = v$와 직교하므로, 야코비 장의 (2)의 (ii)에 의해 $J_1(1) = d_v\exp_p(w)$는 $\gamma'(1)$과 직교한다. $T_qM$은 $2$차원이고 $w'$도 $\gamma'(1) \ne 0$과 직교하며 길이가 $1$이므로 $d_v\exp_p(w)$는 $w'$의 실수배이다. 따라서
$$
|d_v\exp_p(w)|_g = |g_q(d_v\exp_p(w), w')|
$$
이다. $p$와 $q$의 자리를 바꾸면 $|d_{v'}\exp_q(w')|_g = |g_p(w, d_{v'}\exp_q(w'))|$이고, 2에 의해 두 값이 같다.

곡률이 일정하지 않은 곡면에서도, $p$에서 조금 벌린 두 측지선이 $q$ 가까이에서 벌어지는 비율과 $q$에서 조금 벌린 두 측지선이 $p$ 가까이에서 벌어지는 비율은 같다.
:::

:::exercise[곡률이 위로 눌리면 켤레점은 일찍 오지 않는다]
$(M, g)$가 리만 다양체이고 $k > 0$이며 $K_g \le k$라 하자. $0 < L < \pi/\sqrt{k}$이고 $\gamma : [0, L] \to M$이 속력이 $1$인 측지선이라 하자. $\varphi(t) = \cos\bigl(\sqrt{k}(t - \tfrac{L}{2})\bigr)$로 둔다.

1. $[0, L]$에서 $\varphi > 0$임을 확인하고, $X \in \mathfrak{X}(\gamma)$가 $X(0) = 0$, $X(L) = 0$이면 $V = \varphi X$에 대하여
   $$
   \begin{aligned}
   &\int_0^L \bigl(|\nabla_tV|_g^2 - k|V|_g^2\bigr)\,dt \\
   &\quad = \int_0^L \varphi^2|\nabla_tX|_g^2\,dt
   \end{aligned}
   $$
   임을 보여라.
2. $L$이 $\gamma$를 따른 $0$의 켤레 시각이 아님을 보여라.
3. $\mathbb{R}^3$의 포물면 $x_3 = \frac{1}{2}(x_1^2 + x_2^2)$에 유도 계량을 주자. 속력이 $1$인 측지선을 따른 서로 다른 두 켤레 시각의 차는 $\pi$ 이상임을 보여라.
:::

:::solution
**1.** $0 \le t \le L$이면 $|\sqrt{k}(t - \frac{L}{2})| \le \frac{\sqrt{k}L}{2} < \frac{\pi}{2}$이므로 $\varphi(t) > 0$이다. 또 $\varphi'' = -k\varphi$이다. $\nabla_tV = \varphi'X + \varphi\nabla_tX$이므로
$$
\begin{aligned}
&|\nabla_tV|_g^2 - k|V|_g^2 \\
&= \varphi'^2|X|_g^2 + 2\varphi\varphi'g(X, \nabla_tX) \\
&\quad + \varphi^2|\nabla_tX|_g^2 - k\varphi^2|X|_g^2
\end{aligned}
$$
이다. 한편 [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 (3)에 의해
$$
\begin{aligned}
&(\varphi\varphi'|X|_g^2)' \\
&= \varphi'^2|X|_g^2 - k\varphi^2|X|_g^2 \\
&\quad + 2\varphi\varphi'g(X, \nabla_tX)
\end{aligned}
$$
이므로 앞의 식은 $(\varphi\varphi'|X|_g^2)' + \varphi^2|\nabla_tX|_g^2$이다. 적분하면 $X(0) = X(L) = 0$이므로 첫째 항은 사라진다.

**2.** $V$가 $V(0) = 0$, $V(L) = 0$인 $\gamma$를 따른 야코비 장이라 하자. [[second-variation-of-energy|에너지의 둘째 변분]]의 (5)에 의해 $\mathcal{I}_\gamma(V, V) = 0$이다. $|\gamma'|_g = 1$이므로 [[sectional-curvature|단면곡률]]의 (1)의 (iii)에 의해
$$
\begin{aligned}
&g(R(V, \gamma')\gamma', V) \\
&\quad \le k\bigl(|V|_g^2 - g(V, \gamma')^2\bigr) \\
&\quad \le k|V|_g^2
\end{aligned}
$$
이다. $X = \varphi^{-1}V$로 두면 1에 의해
$$
\begin{aligned}
0 &= \mathcal{I}_\gamma(V, V) \\
&\ge \int_0^L \bigl(|\nabla_tV|_g^2 - k|V|_g^2\bigr)\,dt \\
&= \int_0^L \varphi^2|\nabla_tX|_g^2\,dt \ge 0
\end{aligned}
$$
이다. 적분하는 함수는 연속이고 $0$ 이상이므로 늘 $0$이고, $\varphi > 0$이므로 $\nabla_tX = 0$이다. $X$는 평행하고 $X(0) = 0$이므로 $X = 0$이고 $V = 0$이다. 따라서 $L$은 $0$의 켤레 시각이 아니다.

**3.** [[curvature-of-spheres-and-hypersurfaces|구면과 초곡면의 곡률]]의 (4)에 의해 이 곡면의 곡률은 $(1 + x_1^2 + x_2^2)^{-2} \le 1$이다. $t_0 < t_1$이고 $t_1$이 $t_0$의 켤레 시각이라 하자. [[conjugate-points-along-a-geodesic|측지선을 따른 켤레점]]의 (1)의 (i)에 의해 측지선을 $[t_0, t_1]$로 제한하고 시각을 $t_0$만큼 옮겨도 된다. $t_1 - t_0 < \pi$이면 $k = 1$로 둔 2에 어긋난다. 따라서 $t_1 - t_0 \ge \pi$이다.

구면 $\mathbb{S}^2$에서는 $K_g = 1$이고 켤레 시각의 차가 정확히 $\pi$일 수 있으므로, 2의 $\pi/\sqrt{k}$를 더 크게 바꿀 수는 없다.
:::
