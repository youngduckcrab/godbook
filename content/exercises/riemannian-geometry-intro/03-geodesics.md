---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---

:::exercise[소용돌이가 측지선인 평면]
$M = \mathbb{R}^2 - \{0\}$에 계량 $g_x(v, w) = \lVert x \rVert^{-2}\langle v, w \rangle$를 주고, $F : \mathbb{R}^2 \to M$을 $F(s, \theta) = (\exp(s)\cos\theta, \exp(s)\sin\theta)$라 하자. $\mathbb{R}^2$에는 유도 계량을 준다.

1. $F$가 국소 등거리사상임을 보이고, 이것으로 $M$의 모든 최대 측지선을 구하라. 모든 $I_{p,v}$가 $\mathbb{R}$임을 보여라.
2. $p = (1, 0)$일 때 $\exp_p(v)$를 $v = (v_1, v_2)$의 식으로 나타내라. $\pi$가 $p$에서의 정규 반지름이고, $\pi$보다 큰 수는 $p$에서의 정규 반지름이 아님을 보여라.
3. $d_g((1, 0), (-1, 0))$을 구하라.
:::

:::solution
**1.** $\partial_1F$와 $\partial_2F$는 길이가 $\exp(s) = \lVert F(s, \theta) \rVert$이고 서로 수직이므로 $|DF(s, \theta)w|_g = \exp(-s)\exp(s)\lVert w \rVert = \lVert w \rVert$이다. [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]]의 (1)의 (i)에 의해 $F$는 계량을 보존하고, 차원이 같으므로 국소 등거리사상이다.

$p \in M$이고 $v \in \mathbb{R}^2$라 하자. $p = F(s_0, \theta_0)$인 $(s_0, \theta_0)$이 있고, $DF(s_0, \theta_0)$은 가역이므로 $DF(s_0, \theta_0)w = v$인 $w = (a, b)$가 있다. $t$에서의 값이 $(s_0 + at, \theta_0 + bt)$인 곡선은 $\mathbb{R}$ 전체에서 정의된 $\mathbb{R}^2$의 측지선이므로, [[riemannian-geodesic|리만 측지선]]의 (6)에 의해
$$
\begin{aligned}
\gamma(t) &= \exp(s_0 + at) \\
&\quad \cdot \bigl(\cos(\theta_0 + bt), \sin(\theta_0 + bt)\bigr)
\end{aligned}
$$
는 $M$의 측지선이고 $\gamma(0) = p$, $\gamma'(0) = v$이다. 정의역이 $\mathbb{R}$이므로 이것이 최대 측지선이고 $I_{p,v} = \mathbb{R}$이다.

$a = b = 0$이면 상수 곡선이다. $a \ne 0$, $b = 0$이면 원점에서 나가는 반직선을, $a = 0$, $b \ne 0$이면 중심이 원점인 원을 따라가고, $a$와 $b$가 모두 $0$이 아니면 원점을 끝없이 돌며 멀어지거나 가까워지는 소용돌이를 따라간다.

**2.** $p = F(0, 0)$이고 $\partial_1F(0, 0) = (1, 0)$, $\partial_2F(0, 0) = (0, 1)$이므로 1에서 $w = v$이다. 따라서 $\mathscr{E}_p = \mathbb{R}^2$이고
$$
\begin{aligned}
&\exp_p(v) = F(v) \\
&= (\exp(v_1)\cos v_2, \\
&\qquad \exp(v_1)\sin v_2)
\end{aligned}
$$
이다. 또 $\lVert p \rVert = 1$이므로 $|v|_g = \lVert v \rVert$이다.

$V = \{v : \lVert v \rVert < \pi\}$라 하자. $v, v' \in V$이고 $F(v) = F(v')$이면 노름을 견주어 $v_1 = v_1'$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $v_2 - v_2'$은 $2\pi$의 정수배이다. $|v_2 - v_2'| < 2\pi$이므로 $v_2 = v_2'$이다. 그러므로 $F$는 $V$에서 단사이다. $F$는 국소 등거리사상이므로 리만 등거리사상과 끌어온 계량의 (4)에 의해 $F(V)$는 $M$에서 열린집합이고, $F : V \to F(V)$는 전단사인 국소 등거리사상이므로 리만 등거리사상, 특히 매끄러운 미분동형이다. 따라서 $\pi$는 정규 반지름이다.

$\varepsilon > \pi$이면 $(0, \pi)$와 $(0, -\pi)$는 노름이 $\varepsilon$보다 작고 $\exp_p$의 값이 모두 $(-1, 0)$이다. $\exp_p$가 단사가 아니므로 $\varepsilon$은 정규 반지름이 아니다.

**3.** $t \in [0, \pi]$에서 $F(0, t)$인 곡선은 길이가 $\pi$이므로 거리는 $\pi$ 이하이다. 거리가 $\pi$보다 작다고 하면 [[shortest-curves-in-a-normal-ball|정규 공 안의 가장 짧은 곡선]]의 (3)의 (i)에 의해 $\exp_p(v) = (-1, 0)$이고 $|v|_g < \pi$인 $v$가 있다. 노름을 견주면 $v_1 = 0$이고 $\cos v_2 = -1$이다. 그런데 $|v_2| < \pi$이고, $\cos v_2 = -1$이면 $\cos(v_2 + \pi) = 1$이어서 $v_2 + \pi$가 $2\pi$의 정수배여야 하지만 $0 < v_2 + \pi < 2\pi$이므로 모순이다. 따라서 $d_g((1, 0), (-1, 0)) = \pi$이다.
:::

:::exercise[길이가 1인 접벡터의 집합]
$m$이 자연수, $M \subseteq \mathbb{R}^N$이 공집합이 아닌 $m$차원 다양체, $g$가 $M$ 위의 리만 계량이라 하고
$$
\begin{aligned}
&SM = \{p \frown v \in TM : \\
&\quad |v|_g = 1\}
\end{aligned}
$$
이라 하자. $\mathscr{S}$는 $g$의 측지선 벡터장이다.

1. $SM$이 $2m - 1$차원 다양체임을 보여라.
2. 모든 $\xi \in SM$에서 $\mathscr{S}(\xi) \in T_\xi(SM)$임을 보여라.
3. $M$이 콤팩트이면 $SM$도 콤팩트임을 보여라. 또 유도 계량을 준 $\mathbb{R}^m$에서 $SM$을 구하고, 그것이 콤팩트인지 정하라.
:::

:::solution
$\nu(p \frown v) = g_p(v, v)e_1$로 $\nu : TM \to \mathbb{R}^1$을 정하면 $SM = \nu^{-1}(\{e_1\})$이다. $p \frown v$를 $p$와 $v$로 보내는 두 사상은 매끄러우므로 [[riemannian-metric|리만 계량]]의 (3)의 (iii)에 의해 $\nu$는 매끄럽다.

**1.** [[tangent-bundle-of-a-manifold|접벡터의 집합은 다양체이다]]의 (1)에 의해 $TM$은 $2m$차원 다양체이다. $\xi = p \frown v \in SM$이라 하자. $c(t) = p \frown (1 + t)v$는 $TM$ 안의 매끄러운 곡선이고 $c(0) = \xi$이며 $\nu(c(t)) = (1 + t)^2e_1$이다. 그러므로 $d_\xi\nu(c'(0)) = 2e_1 \ne 0$이고, $d_\xi\nu$는 $\mathbb{R}^1$로의 전사이다. $\xi$는 $SM$의 임의의 점이므로 $e_1$은 $\nu$의 정칙값이고, [[preimage-of-a-regular-value|정칙값의 역상]]의 (1)에 의해 $SM$은 $2m - 1$차원 다양체이며 $T_\xi(SM) = \operatorname{Ker} d_\xi\nu$이다.

**2.** $\xi = p \frown v \in SM$이라 하자. [[riemannian-geodesic|리만 측지선]]의 (4)에 의해 $\xi$에서 출발한 $\mathscr{S}$의 최대 적분곡선은 $c(t) = \gamma_{p,v}(t) \frown \gamma_{p,v}'(t)$이다. 측지선의 속력은 상수이므로(리만 측지선의 (2)의 (i)) 모든 $t$에서 $\nu(c(t)) = |v|_g^2e_1 = e_1$이다. $t = 0$에서 미분하면
$$
\begin{aligned}
d_\xi\nu(\mathscr{S}(\xi)) &= d_\xi\nu(c'(0)) \\
&= (\nu \circ c)'(0) = 0
\end{aligned}
$$
이므로 $\mathscr{S}(\xi) \in \operatorname{Ker} d_\xi\nu = T_\xi(SM)$이다.

**3.** [[exponential-map-of-a-riemannian-manifold|지수 사상]]의 (5)에서 $C = M$, $r = 1$로 두면 $SM$은 콤팩트이다.

$\mathbb{R}^m$의 유도 계량에서는 $T\mathbb{R}^m = \mathbb{R}^m \frown \mathbb{R}^m$이고 $|v|_g = \lVert v \rVert$이므로 $SM$은 $v$가 단위벡터인 $p \frown v$ 전체, 곧 $\mathbb{R}^m$과 단위구면의 곱이다. $p$를 한없이 크게 잡을 수 있어 유계가 아니므로 콤팩트가 아니다.
:::

:::exercise[구면에서 거리의 제곱이 매끄럽지 않은 곳]
$n$이 자연수이고 $\mathbb{S}^n$에 유도 계량 $g$를 주자. $p \in \mathbb{S}^n$이고 $\rho(q) = d_g(p, q)^2$이라 하자.

1. $\rho$가 $\mathbb{S}^n - \{-p\}$에서 매끄러움을 보여라.
2. $u \in T_p\mathbb{S}^n$이 단위벡터이고 $\sigma(s) = -\cos s\,p + \sin s\,u$라 하자. $|s| < \pi$에서 $d_g(p, \sigma(s))$를 구하라.
3. $\rho$가 $-p$를 품는 어떤 열린집합에서도 매끄럽지 않음을 보여라.
:::

:::solution
**1.** [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)의 (ii)에서 $r = 1$로 두면 $\exp_p$는 $\{v \in T_p\mathbb{S}^n : \lVert v \rVert < \pi\}$에서 $\mathbb{S}^n - \{-p\}$로 가는 매끄러운 미분동형이고, $\mathbb{S}^n - \{-p\}$는 열린집합이다. 그러므로 $\pi$는 $p$에서의 정규 반지름이다. [[shortest-curves-in-a-normal-ball|정규 공 안의 가장 짧은 곡선]]의 (3)의 (i)에 의해 $\mathbb{S}^n - \{-p\} = B_g(p, \pi)$이고, 같은 항목의 (3)의 (iii)에 의해 $\rho$는 여기서 매끄럽다.

**2.** $0 < s < \pi$이면
$$
\begin{aligned}
\sigma(s) &= \cos(\pi - s)\,p + \sin(\pi - s)\,u \\
&= \exp_p((\pi - s)u)
\end{aligned}
$$
이고 $0 < \pi - s < \pi$이므로 정규 공 안의 가장 짧은 곡선의 (2)의 (i)에 의해 거리는 $\pi - s$이다. $-\pi < s < 0$이면 $\sigma(s) = -\cos(-s)\,p + \sin(-s)(-u)$이므로 $u$ 대신 $-u$를 써서 거리 $\pi + s$를 얻는다.

$s = 0$이면 $\sigma(0) = -p$이다. 이 점은 $B_g(p, \pi)$에 들지 않으므로 거리는 $\pi$ 이상이고, $t \in [0, \pi]$에서 $\exp_p(tu)$인 곡선이 $p$에서 $-p$로 가며 길이가 $\pi$이므로 거리는 $\pi$이다. 모두 모으면 $|s| < \pi$에서
$$
d_g(p, \sigma(s)) = \pi - |s|
$$
이다.

**3.** $\rho$가 $-p$를 품는 열린집합에서 매끄럽다고 하자. $\sigma$는 매끄럽고 $\sigma(0) = -p$이므로 $\rho \circ \sigma$는 $0$ 근방에서 미분가능하다. 그러나 2에 의해
$$
\rho(\sigma(s)) = (\pi - |s|)^2
$$
이고 $s \ne 0$일 때
$$
\frac{\rho(\sigma(s)) - \rho(\sigma(0))}{s} = \frac{-2\pi|s| + s^2}{s}
$$
이다. $s$가 양수로 $0$에 가면 이 값은 $-2\pi$로, 음수로 $0$에 가면 $2\pi$로 간다. 두 값이 다르므로 모순이다.

거리의 제곱은 $p$ 가까이에서는 늘 매끄럽지만, 가장 짧은 측지선이 여러 방향에서 모여드는 $-p$에서는 꺾인다.
:::

:::exercise[점마다 뒤집는 등거리사상이 있으면]
$(M, g)$가 공집합이 아니고 연결인 리만 다양체이고, 모든 $q \in M$에 대하여 $F_q(q) = q$이고 $T_qM$의 모든 $v$에서 $d_qF_q(v) = -v$인 리만 등거리사상 $F_q : M \to M$이 있다고 하자.

1. $p \in M$, $v \in T_pM$이고 $s \in I_{p,v}$, $q = \gamma_{p,v}(s)$라 하자. 실수 $t$에 대하여 $s + t \in I_{p,v}$인 것은 정확히 $s - t \in I_{p,v}$일 때이고, 이때 $F_q(\gamma_{p,v}(s + t)) = \gamma_{p,v}(s - t)$임을 보여라.
2. 모든 $p \in M$, $v \in T_pM$에서 $I_{p,v} = \mathbb{R}$임을 보여라.
3. $\gamma = \gamma_{p,v}$이고 $s$, $t$가 실수일 때 $F_{\gamma(s)}(F_{\gamma(0)}(\gamma(t)))$를 구하라.
4. 유도 계량을 준 $\mathbb{S}^n$($n \ge 1$)에 이런 $F_q$가 모두 있고, 유도 계량을 준 $\{te_1 : t > 0\} \subseteq \mathbb{R}^1$에는 그렇지 않음을 보여라.
:::

:::solution
**1.** $w = \gamma_{p,v}'(s)$라 하자. [[riemannian-geodesic|리만 측지선]]의 (5)의 (ii)에 의해 $s + t \in I_{p,v}$인 것은 정확히 $t \in I_{q,w}$일 때이고, 이때 $\gamma_{p,v}(s + t) = \gamma_{q,w}(t)$이다. $F_q$는 리만 등거리사상이고 $d_qF_q(w) = -w$이므로, [[local-isometry-and-exponential-map|국소 등거리사상은 한 점의 미분으로 정해진다]]의 (1)에 의해 $I_{q,w} = I_{q,-w}$이고 $t \in I_{q,w}$에서
$$
F_q(\gamma_{q,w}(t)) = \gamma_{q,-w}(t)
$$
이다. 리만 측지선의 (5)의 (i)에서 $\alpha = -1$로 두면 $t \in I_{q,-w}$인 것은 정확히 $-t \in I_{q,w}$일 때이고 $\gamma_{q,-w}(t) = \gamma_{q,w}(-t) = \gamma_{p,v}(s - t)$이다. 둘을 모으면 주장을 얻는다.

**2.** $I = I_{p,v}$는 $0$을 품는 열린구간이다. $I$가 위로 유계라 하고 $b = \sup I$라 하자. $b > 0$이므로 $b/2 < s < b$인 $s$는 $I$에 든다. $s - s = 0 \in I$이므로 1에 의해 $s + s = 2s \in I$이다. 그런데 $2s > b$이므로 모순이다. $I$가 아래로 유계라고 하면 $a = \inf I < 0$이고, $a < s < a/2$인 $s$에 같은 논의를 하면 $2s < a$인 $2s \in I$를 얻어 모순이다. 따라서 $I = \mathbb{R}$이다.

**3.** 1에서 $s = 0$으로 두면 $F_{\gamma(0)}(\gamma(t)) = \gamma(-t)$이다. 다시 1에서 $t$ 대신 $-t - s$를 쓰면 $F_{\gamma(s)}(\gamma(-t)) = \gamma(s + t + s)$이다. 따라서
$$
F_{\gamma(s)}(F_{\gamma(0)}(\gamma(t))) = \gamma(t + 2s)
$$
이다. 뒤집기 둘을 이으면 측지선을 따라 미끄러지는 등거리사상이 된다.

**4.** $q \in \mathbb{S}^n$이라 하고 $F_q(x) = 2\langle q, x \rangle q - x$라 하자. 이것은 $\mathbb{R}^{n+1}$의 선형사상이고
$$
\begin{aligned}
&\lVert 2\langle q, x \rangle q - x \rVert^2 \\
&= 4\langle q, x \rangle^2 - 4\langle q, x \rangle^2 + \lVert x \rVert^2 \\
&= \lVert x \rVert^2
\end{aligned}
$$
이므로 [[orthogonal-matrix|직교행렬]]로 주어진다. 국소 등거리사상은 한 점의 미분으로 정해진다의 (4)의 (i)에 의해 $\mathbb{S}^n$의 리만 등거리사상이다. $F_q(q) = q$이고, $v \in T_q\mathbb{S}^n$이면 $\langle q, v \rangle = 0$이므로 $d_qF_q(v) = F_q(v) = -v$이다.

$M = \{te_1 : t > 0\}$에서는 $p = e_1$, $v = e_1$일 때 $\gamma_{p,v}(t) = (1 + t)e_1$이고 $I_{p,v} = \{t : t > -1\}$이다([[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (1)). $I_{p,v} \ne \mathbb{R}$이므로 2에 의해 이런 $F_q$가 모든 점에 있을 수는 없다.
:::

:::exercise[기울기의 길이가 1인 함수]
$(M, g)$가 공집합이 아니고 연결인 리만 다양체, $f : M \to \mathbb{R}$가 매끄러운 함수, $X \in \mathfrak{X}(M)$이고, 모든 $p \in M$과 $v \in T_pM$에서 $g(X(p), v) = d_pf(v)$이며 $|X(p)|_g = 1$이라 하자.

1. $\nabla_XX = 0$임을 보여라.
2. $I$가 점이 둘 이상인 구간이고 $\gamma : I \to M$이 $X$의 적분곡선이면 $\gamma$가 측지선이고, $s_0 < s_1$인 모든 $s_0, s_1 \in I$에서 $\gamma|_{[s_0, s_1]}$이 가장 짧은 측지선임을 보여라.
3. $J \subseteq \mathbb{R}$가 열린구간이고 $P = \{re_1 : r \in J\}$라 하자. $(L, h)$가 공집합이 아니고 연결인 리만 다양체이고 $\phi : P \to \mathbb{R}$가 매끄러우며 값이 양수라 하자. $P$에 유도 계량 $g_0$을, $P \frown L$에 계량 $g_0 \oplus \phi^2h$를 주면, $q \in L$과 $r_0, r_1 \in J$에서 $r_0e_1 \frown q$와 $r_1e_1 \frown q$ 사이의 거리가 $|r_0 - r_1|$임을 보여라.
:::

:::solution
**1.** $W$가 $M$의 열린집합이고 $Z \in \mathfrak{X}(W)$라 하자. $W$에서 $g(X, Z) = Zf$이고 $Xf = g(X, X) = 1$이다. 접속이 $g$와 맞고 비틀림이 없으므로
$$
\begin{aligned}
&g(\nabla_XX, Z) \\
&= X(g(X, Z)) - g(X, \nabla_XZ) \\
&= X(Zf) - g(X, [X, Z]) \\
&\quad - g(X, \nabla_ZX)
\end{aligned}
$$
이다. 여기서 $g(X, \nabla_ZX) = \frac{1}{2}Z(g(X, X)) = 0$이고 $g(X, [X, Z]) = [X, Z]f$이다. [[lie-bracket-on-a-manifold|다양체 위의 벡터장의 리 괄호]]의 (4)에 의해
$$
\begin{aligned}
g(\nabla_XX, Z) &= X(Zf) - [X, Z]f \\
&= Z(Xf) = Z(1) = 0
\end{aligned}
$$
이다. 점 $p$의 모든 접벡터는 $p$ 근방의 어떤 $Z$의 값이므로 $\nabla_XX = 0$이다.

**2.** $\gamma' = X \circ \gamma$이므로 [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 (1)의 (다)에 의해 $\nabla_t\gamma' = (\nabla_XX) \circ \gamma = 0$이고, $\gamma$는 속력이 $1$인 측지선이다. 또 $(f \circ \gamma)' = g(X \circ \gamma, \gamma') = 1$이므로 $f(\gamma(s_1)) - f(\gamma(s_0)) = s_1 - s_0$이다.

$c : [a, b] \to M$이 $\gamma(s_0)$에서 $\gamma(s_1)$로 가는 조각마다 연속미분가능한 곡선이라 하자. 유한 개의 점을 빼고
$$
\begin{aligned}
(f \circ c)'(t) &= g(X(c(t)), c'(t)) \\
&\le |c'(t)|_g
\end{aligned}
$$
이다([[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)). 적분하면 $\ell_g(c) \ge f(c(b)) - f(c(a)) = s_1 - s_0$이다. $\gamma|_{[s_0, s_1]}$의 길이가 바로 $s_1 - s_0$이므로 이것은 가장 짧은 측지선이다.

**3.** $P \frown L$은 연결인 두 공간의 곱이므로 연결이다. $f(re_1 \frown q) = r$라 하고 $X(re_1 \frown q) = e_1 \frown 0$이라 하자. $f$는 매끄럽고 $X$는 매끄러운 접벡터장이다. [[riemannian-metric-examples|리만 계량의 예]]의 (4)의 식에 의해, $v = v_1e_1$과 $w \in T_qL$에서
$$
\begin{aligned}
&(g_0 \oplus \phi^2h)(e_1 \frown 0, v \frown w) \\
&\quad = v_1 = df(v \frown w)
\end{aligned}
$$
이고 $X$의 노름은 $1$이다. 그러므로 2를 쓸 수 있다. $r_0 < r_1$이라 해도 된다($r_0 = r_1$이면 거리는 $0$이다). $t \in [r_0, r_1]$에서 값이 $te_1 \frown q$인 곡선은 $X$의 적분곡선이므로 가장 짧은 측지선이고 길이가 $r_1 - r_0$이다.

$L$ 쪽의 계량 $h$와 함수 $\phi$가 무엇이든 $r$ 방향의 직선은 가장 짧다.
:::

:::exercise[두 가장 짧은 측지선이 만난 뒤]
$(M, g)$가 공집합이 아니고 연결인 리만 다양체이고 $p \in M$이라 하자.

1. $\sigma_1, \sigma_2 : [0, \ell] \to M$이 $p$에서 같은 점 $q$로 가는 속력 $1$인 가장 짧은 측지선이고 $\ell > 0$, $\sigma_1 \ne \sigma_2$라 하자. $v = \sigma_1'(0)$이고 $T > \ell$이며 $T \in I_{p,v}$이면 $\gamma_{p,v}|_{[0, T]}$는 가장 짧은 측지선이 아님을 보여라.
2. $\mathbb{S}^1 \frown \mathbb{R}^1 \subseteq \mathbb{R}^3$에 유도 계량을 주고, $p = (1, 0, 0)$, $v = (0, a, b)$이며 $a > 0$, $a^2 + b^2 = 1$이라 하자. $T > \pi/a$이면 $\gamma_{p,v}|_{[0, T]}$는 가장 짧은 측지선이 아님을 보여라.
:::

:::solution
**1.** $\gamma = \gamma_{p,v}$가 $[0, T]$에서 가장 짧다고 하자. $\gamma|_{[0, \ell]} = \sigma_1$이므로 $\gamma(\ell) = q$이다. $[0, \ell]$에서는 $\sigma_2$를, $[\ell, T]$에서는 $\gamma$를 따라가는 곡선 $c$를 생각하자. $c$는 $p$에서 $\gamma(T)$로 가고 길이가 $\ell + (T - \ell) = T$이다. 가정에 의해 $d_g(p, \gamma(T)) = T$이므로 $c$도 가장 짧은 곡선이다.

두 조각은 속력이 모두 $1$인 측지선이므로 [[uniform-normal-radius|콤팩트 집합 위의 고른 정규 반지름]]의 (5)에 의해 $\sigma_2'(\ell) = \gamma'(\ell) = \sigma_1'(\ell)$이다. $\sigma_1$과 $\sigma_2$는 시각 $\ell$에서 점과 속도가 같으므로 [[riemannian-geodesic|리만 측지선]]의 (4)의 (ii)에 의해 $[0, \ell]$에서 $\sigma_1 = \sigma_2$이다. 이것은 가정과 모순이다.

**2.** [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (4)에 의해
$$
\gamma_{p,v}(t) = (\cos at, \sin at, bt)
$$
이고, $v^* = (0, -a, b)$로 출발한 측지선은 $\gamma_{p,v^*}(t) = (\cos at, -\sin at, bt)$이다. 둘 다 속력이 $1$이다. $\ell = \pi/a$에서 두 곡선의 값은 모두 $(-1, 0, b\pi/a)$이다.

$T > \ell$이고 $\gamma_{p,v}|_{[0, T]}$가 가장 짧다고 하자. [[riemannian-distance|리만 거리와 그 위상]]의 (4)의 (ii)에 의해 $\gamma_{p,v}|_{[0, \ell]}$도 가장 짧고 그 길이는 $\ell$이다. $\gamma_{p,v^*}|_{[0, \ell]}$은 끝점과 길이가 같으므로 역시 가장 짧다. $a > 0$이므로 두 측지선은 서로 다르다. 그러면 1에 의해 $\gamma_{p,v}|_{[0, T]}$는 가장 짧지 않으므로 모순이다.

$b$가 커지고 $a$가 $0$에 가까워질수록 $\pi/a$는 커진다. 세로에 가까운 나선일수록 오래 가장 짧을 수 있다.
:::

:::exercise[거리를 지키는 매끄러운 사상]
$(M, g)$와 $(M', g')$이 공집합이 아니고 연결인 리만 다양체이고, $F : M \to M'$이 매끄러우며 모든 $p, q \in M$에서
$$
d_{g'}(F(p), F(q)) = d_g(p, q)
$$
라 하자.

1. $F$가 계량을 보존함을 보여라.
2. $F$가 전사이고 $M$과 $M'$의 차원이 같으면 $F$가 리만 등거리사상임을 보여라.
3. 두 차원이 같아도 전사라는 조건을 빼면 2가 거짓임을 예로 보여라.
:::

:::solution
**1.** $p \in M$, $v \in T_pM$이라 하고 $p' = F(p)$라 하자. [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]]의 (1)의 (i)에 의해 $|d_pF(v)|_{g'} = |v|_g$를 보이면 된다. $v = 0$이면 분명하므로 $v \ne 0$이라 하자.

$\varepsilon$이 $p$에서의 정규 반지름이면서 $p'$에서의 정규 반지름이 되게 잡자. [[shortest-curves-in-a-normal-ball|정규 공 안의 가장 짧은 곡선]]의 (1)에 의해 그럴 수 있다. $t$가 $0 \le t$이고 $t|v|_g < \varepsilon$이면 같은 항목의 (2)의 (i)에 의해 $d_g(p, \exp_p(tv)) = t|v|_g$이다. $c(t) = F(\exp_p(tv))$라 하면 가정에 의해
$$
d_{g'}(p', c(t)) = t|v|_g < \varepsilon
$$
이다. 따라서 $c(t)$는 $B_{g'}(p', \varepsilon)$에 들고, $w(t) = \exp_{p'}^{-1}(c(t)) \in T_{p'}M'$은 정규 공 안의 가장 짧은 곡선의 (3)의 (iii)에 의해 $t$에 대하여 매끄럽다. 또 (2)의 (i)에 의해 $|w(t)|_{g'} = d_{g'}(p', c(t)) = t|v|_g$이다.

[[exponential-map-of-a-riemannian-manifold|지수 사상]]의 (3)에 의해 $d_0\exp_p$와 $d_0\exp_{p'}$은 항등사상이다. $c(t) = \exp_{p'}(w(t))$이고 $w(0) = 0$이므로 $t = 0$에서 미분하면
$$
\begin{aligned}
w'(0) &= d_0\exp_{p'}(w'(0)) = c'(0) \\
&= d_pF(v)
\end{aligned}
$$
이다($t = 0$에서의 미분은 오른쪽 미분이다). 한편 $t > 0$이면 $|t^{-1}w(t)|_{g'} = |v|_g$이고, $t$가 $0$으로 가면 $t^{-1}w(t)$는 $w'(0)$으로 간다. 노름은 연속이므로 $|d_pF(v)|_{g'} = |v|_g$이다.

**2.** 1에 의해 $F$는 계량을 보존하고 차원이 같으므로 국소 등거리사상이다. $F(p) = F(q)$이면 $d_g(p, q) = 0$이므로 $p = q$이고 $F$는 단사이다. 전사이기도 하므로 리만 등거리사상과 끌어온 계량의 (4)에 의해 리만 등거리사상이다.

**3.** $M = \{x \in \mathbb{R}^2 : \lVert x \rVert < 1\}$, $M' = \mathbb{R}^2$에 유도 계량을 주고 $F(x) = x$라 하자. 둘 다 볼록한 열린집합이므로 [[riemannian-distance-examples|리만 거리의 예]]의 (1)의 (ii)에 의해 두 거리는 모두 유클리드 거리이고 $F$는 거리를 지킨다. 그러나 $F$는 전사가 아니므로 리만 등거리사상이 아니다.
:::
