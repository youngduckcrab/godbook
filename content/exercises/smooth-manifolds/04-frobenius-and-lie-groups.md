---
written_by: Claude
status: reviewed
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Frobenius Theorem, appendices.tex:77–89 — 문제 '두 함수로 기울인 평면의 접분포'와 비슷한 꼴(첫 연습문제의 접분포는 이 문제에서 f(y) = y, g = 0 인 경우이고, 둘째 연습문제는 대합적 접분포의 적분다양체를 함수의 등위집합으로 구한다)"
added: 2027-01-02
---

:::exercise[두 함수로 기울인 평면의 접분포]
$f, g : \mathbb{R} \to \mathbb{R}$가 매끄럽다고 하자. $\mathbb{R}^3$에서
$$
\begin{aligned}
X_1 &= \frac{\partial}{\partial x} + f(y)\frac{\partial}{\partial z}, \\
X_2 &= \frac{\partial}{\partial y} + g(x)\frac{\partial}{\partial z}
\end{aligned}
$$
가 모든 점에서 생성하는 $2$차원 접분포를 $D$라 하자.

1. $D$가 대합적인 것은 정확히 $f(y) = cy + a$, $g(x) = cx + b$인 실수 $a$, $b$, $c$가 있을 때임을 보여라.
2. 그때 $D$의 잎을 모두 구하라.
3. $f(y) = y^2$이고 $g = 0$이면 공집합이 아닌 $D$의 적분다양체가 하나도 없음을 보여라.
:::

:::solution
**1.** [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 (3)의 (ii)에 의해
$$
[X_1, X_2] = (g'(x) - f'(y))\frac{\partial}{\partial z}
$$
이다. $\alpha X_1 + \beta X_2$의 $\frac{\partial}{\partial x}$, $\frac{\partial}{\partial y}$ 성분은 $\alpha$, $\beta$이므로, $\frac{\partial}{\partial z}$의 실수배 가운데 $D$에 드는 것은 $0$뿐이다. 따라서 $[X_1, X_2]$가 $D$에 접하는 것은 정확히 모든 $x$, $y$에서 $g'(x) = f'(y)$일 때이다. 이것은 $D$가 대합적인 것과 같다([[distribution-on-a-manifold|접분포와 적분다양체]]의 정의와 (1)).

모든 $x$, $y$에서 $g'(x) = f'(y)$이면 $c = f'(0)$에 대하여 $g' = c$이고 $f' = g'(0) = c$이므로, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 $f(y) = cy + a$, $g(x) = cx + b$이다. 거꾸로 이 꼴이면 $g' = f' = c$이다.

**2.** $F(x, y, z) = z - cxy - ax - by$로 둔다. $\frac{\partial F}{\partial z} = 1$이므로 $F$는 모든 점에서 계수가 $1$이고
$$
\begin{aligned}
X_1F &= -cy - a + f(y) = 0, \\
X_2F &= -cx - b + g(x) = 0
\end{aligned}
$$
이므로 차원을 비교하면 $\ker d_pF = D_p$이다. 접분포와 적분다양체의 (5)에 의해 $r \in \mathbb{R}$마다
$$
\begin{aligned}
N_r = \{&(x, y, z) : \\
&z = cxy + ax + by + r\}
\end{aligned}
$$
은 $D$의 적분다양체이고, 그래프이므로 $\mathbb{R}^2$의 연속 상이어서 연결이다. $L$이 $N_r$의 점 $p$를 지나는 잎이면 [[maximal-integral-manifold|최대 적분다양체]]의 (1)에 의해 $N_r \subseteq L$이다. $F$를 $L$로 제한한 것의 미분은 $d_pF$를 $T_pL = D_p$로 제한한 것이므로 $0$이고, $L$은 연결이므로 [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (5)에 의해 $F$는 $L$에서 상수이다. 곧 $L \subseteq N_r$이다. 따라서 잎은 정확히 $N_r$, $r \in \mathbb{R}$이다.

**3.** $N$이 $D$의 적분다양체이고 $p = (x_0, y_0, z_0) \in N$이라 하자. $X_1$, $X_2$는 $N$의 모든 점에서 $N$에 접하므로, 도함수로 본 벡터장과 리 괄호의 (4)의 (iii)에 의해 $[X_1, X_2]$도 $N$에 접한다. 곧 $N$의 모든 점에서 $-2y\frac{\partial}{\partial z}$가 $D$에 들어야 하고, 1에서 본 대로 $N$의 모든 점에서 $y = 0$이다. 그런데 $X_2|_N$의 $p$를 지나는 적분곡선은 포함사상으로 옮기면 $X_2$의 적분곡선이고([[flow-on-an-abstract-manifold|벡터장의 흐름]]의 (6)), $t$에서의 $y$좌표가 $y_0 + t$이므로 작은 $t \ne 0$에서 $y \ne 0$인 $N$의 점이 된다. 모순이다. ($y = 0$인 점에서는 $[X_1, X_2]$의 값이 $0$이지만 그 점을 지나는 적분다양체도 없다.)
:::

:::exercise[클라인 병의 두 접분포]
정수 $k$, $l$에 대하여 $\gamma_{k,l}(s, t) = (s + k, (-1)^kt + l)$로 정한 $\mathbb{R}^2$의 변환 전체를 $\Gamma$라 하자.

1. $\Gamma$가 합성에 대하여 군이고, [[quotient-by-a-free-action|작용으로 나눈 몫다양체]] $K = \Gamma \backslash \mathbb{R}^2$이 콤팩트한 $2$차원 다양체임을 보여라. 표준 몫사상을 $q$라 하자.
2. $D^1_{q(p)} = d_pq\bigl(\mathbb{R}\frac{\partial}{\partial s}\bigr)$, $D^2_{q(p)} = d_pq\bigl(\mathbb{R}\frac{\partial}{\partial t}\bigr)$가 $K$의 $1$차원 접분포로 잘 정해지고, $q(s, t)$를 지나는 잎이 각각 $q(\mathbb{R} \times \{t\})$와 $q(\{s\} \times \mathbb{R})$임을 보여라.
3. $D^1$의 잎마다 $q(s + T, t) = q(s, t)$가 모든 $s$에서 성립하는 가장 작은 $T > 0$을 구하라. 이 값이 다른 잎과 다른 잎은 몇 개인가?
4. 모든 점에서 $0$이 아니고 $D^1$에 접하는 $K$의 벡터장은 있지만, $D^2$에 접하는 그런 벡터장은 없음을 보여라.
:::

:::solution
**1.** 계산하면 $\gamma_{k,l} \circ \gamma_{k',l'} = \gamma_{k+k',\,l+(-1)^kl'}$이고 $\gamma_{0,0}$은 항등사상이며 $\gamma_{k,l}$의 역은 $\gamma_{-k,\,-(-1)^kl}$이다. 따라서 $\Gamma$는 군이다. $\gamma_{k,l}$은 등거리사상이다. $k \ne 0$이면 첫째 좌표가, $k = 0$이고 $l \ne 0$이면 둘째 좌표가 $1$ 이상 움직이므로 항등사상이 아닌 $\gamma \in \Gamma$에서 $\lVert \gamma(p) - p \rVert \ge 1$이다. 작용으로 나눈 몫다양체의 (5)와 (1)에 의해 $K$는 $2$차원 다양체이고 $q$는 국소 미분동형이다. 모든 점은 $\gamma_{k,0}$으로 $0 \le s \le 1$이 되게, 이어서 $\gamma_{0,l}$로 $0 \le t \le 1$이 되게 옮길 수 있으므로 $K = q([0, 1]^2)$은 콤팩트하다.

**2.** $d\gamma_{k,l}$은 $\frac{\partial}{\partial s}$를 $\frac{\partial}{\partial s}$로, $\frac{\partial}{\partial t}$를 $(-1)^k\frac{\partial}{\partial t}$로 보낸다. $q \circ \gamma = q$이므로 $d_{\gamma(p)}q \circ d_p\gamma = d_pq$이고, 두 직선은 궤도의 어느 점으로 계산해도 같다. $q$가 미분동형 $O \to q(O)$를 주는 열린집합 $O$에서 좌표 벡터장을 이 미분동형으로 민 것이 $q(O)$ 위의 국소 틀이므로 $D^1$, $D^2$는 $1$차원 접분포이다. [[distribution-on-a-manifold|접분포와 적분다양체]]의 (4)에 의해 대합적이다.

$D^1$의 잎을 구하자. $p \in \mathbb{R}^2$마다 $p$를 중심으로 하는 작은 열린 정사각형 $O$를 $q|_O$가 미분동형이 되게 잡으면, $(q|_O)^{-1}$은 $D^1$의 평평한 차트이고 그 판은 $q(O \cap (\mathbb{R} \times \{t\}))$의 꼴이다. $L$이 잎이면 [[maximal-integral-manifold|최대 적분다양체]]의 (4)에 의해 $L$과 만나는 판은 모두 $L$에 포함되고 $L$에서 열려 있다.

- $t$를 정하고 $A = \{s \in \mathbb{R} : q(s, t) \in L\}$이라 하자. $s_0 \in \mathbb{R}$이면 $(s_0, t)$ 둘레의 정사각형이 주는 판은 $L$에 포함되거나 $L$과 만나지 않으므로, $s_0$의 근방은 $A$에 포함되거나 $A$와 만나지 않는다. 따라서 $A$는 열려 있고 닫혀 있어 $\emptyset$이거나 $\mathbb{R}$이다. 곧 $L$은 $q(\mathbb{R} \times \{t\})$ 꼴의 집합들의 합집합이다.
- $q(\mathbb{R} \times \{t\})$와 $q(\mathbb{R} \times \{t'\})$은 같거나 서로소이다($\gamma_{k,l}$은 가로선을 가로선 위로 보낸다). $L$에 포함된 것은 판의 합집합이므로 $L$에서 열려 있다. $L$은 연결이므로 이런 집합 하나이다.

$D^2$에서는 $\gamma_{k,l}$이 세로선을 세로선 위로 보내므로 $s$와 $t$의 자리를 바꾸어 같은 논법을 쓰면 잎이 $q(\{s\} \times \mathbb{R})$이다.

**3.** $q(s + T, t) = q(s, t)$인 것은 정확히 $T = k$이고 $t = (-1)^kt + l$인 정수 $k$, $l$이 있을 때이다. $k$가 짝수이면 $l = 0$으로 늘 성립하고, $k$가 홀수이면 $2t = l$이 정수일 때만 성립한다. 따라서 가장 작은 $T > 0$은 $2t \in \mathbb{Z}$이면 $1$, 아니면 $2$이다. $q(\mathbb{R} \times \{t\}) = q(\mathbb{R} \times \{t'\})$인 것은 정확히 $t' - t$나 $t' + t$가 정수일 때이므로, $2t \in \mathbb{Z}$인 잎은 $t = 0$의 잎과 $t = \frac12$의 잎 둘이다. 나머지 잎의 값은 모두 $2$이다.

**4.** $\frac{\partial}{\partial s}$는 $\Gamma$의 모든 원소의 미분으로 자신에게 가므로 $Z_{q(p)} = d_pq\bigl(\frac{\partial}{\partial s}\big|_p\bigr)$가 잘 정해진다. 국소적으로 $q|_O$로 민 것이므로 매끄럽고, $0$이 되지 않으며 $D^1$에 접한다.

$Y \in \mathfrak{X}(K)$가 $D^2$에 접하고 $0$이 되지 않는다고 하자. $(d_pq)^{-1}(Y_{q(p)}) = y(p)\frac{\partial}{\partial t}\big|_p$로 함수 $y : \mathbb{R}^2 \to \mathbb{R}$를 정하면 $y$는 매끄럽고 $0$이 되지 않는다. $p = (0, 0)$, $\gamma = \gamma_{1,0}$으로 두면 $q(\gamma(p)) = q(p)$이므로
$$
\begin{aligned}
&d_{\gamma(p)}q\Bigl(y(\gamma(p))\frac{\partial}{\partial t}\Bigr) \\
&\quad = d_pq\Bigl(y(p)\frac{\partial}{\partial t}\Bigr) \\
&\quad = d_{\gamma(p)}q\Bigl(-y(p)\frac{\partial}{\partial t}\Bigr)
\end{aligned}
$$
이고 $y(1, 0) = -y(0, 0)$이다. $y(s, 0)$은 $s$의 연속함수이므로 [[intermediate-value-theorem|중간값 정리]]에 의해 $0$과 $1$ 사이에서 $0$이 된다. 모순이다.
:::

:::exercise[회전하며 나아가는 변환의 군]
각 $t$ 회전의 행렬을 $R(t)$, $J = R(\pi/2)$라 하자. $G = \mathbb{R}^2 \times \mathbb{R}$에
$$
(v, t)(v', t') = (v + R(t)v',\ t + t')
$$
로 곱을 준다.

1. $G$가 리 군임을 보이고, $(w, \tau) \in \mathfrak{g} = \mathbb{R}^2 \times \mathbb{R}$에 대한 왼쪽 불변 벡터장과 리 괄호를 구하라.
2. $\exp(w, \tau)$를 구하고, $\exp$의 상이 $G$에서 $\{(v, 2\pi k) : v \ne 0,\ k \in \mathbb{Z},\ k \ne 0\}$을 뺀 것임을 보여라.
3. $G$의 중심 $Z$를 구하고, 리 군 $G/Z$의 지수사상은 전사임을 보여라.
:::

:::solution
$R(t) = (\cos t)I_2 + (\sin t)J$이고 $R(s)R(t) = R(s + t)$이며 $R'(t) = JR(t)$이다.

**1.** 두 곱 $((v, t)(v', t'))(v'', t'')$과 $(v, t)((v', t')(v'', t''))$은 모두 $(v + R(t)v' + R(t + t')v'',\ t + t' + t'')$이다. 항등원은 $e = (0, 0)$이고 $(v, t)^{-1} = (-R(-t)v, -t)$이다. 곱과 역은 성분의 매끄러운 식이므로 $G$는 리 군이다.

$L_{(v,t)}$는 $(v', t')$을 $(v + R(t)v', t + t')$으로 보내므로 그 미분은 $(w, \tau)$를 $(R(t)w, \tau)$로 보낸다. 따라서
$$
X^{(w,\tau)}_{(v,t)} = (R(t)w,\ \tau)
$$
이다. $v$의 좌표를 $v_1$, $v_2$라 하면 이 벡터장의 성분은 $t$에만 따르므로, [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 (3)의 (ii)에서 $t$로 미분한 항만 남는다. $[X^{(w,\tau)}, X^{(w',\tau')}]$의 $(v, t)$에서의 값은 $(\tau JR(t)w' - \tau' JR(t)w,\ 0)$이고, $e$에서의 값을 읽으면
$$
\begin{aligned}
&[(w, \tau), (w', \tau')] \\
&\quad = (\tau Jw' - \tau' Jw,\ 0)
\end{aligned}
$$
이다.

**2.** $\gamma(r) = (v(r), t(r))$이 $\gamma(0) = e$인 $X^{(w,\tau)}$의 적분곡선이면 $t(r) = r\tau$이고 $v'(r) = R(r\tau)w$이다. $\tau = 0$이면 $v(r) = rw$이다. $\tau \ne 0$이면
$$
\begin{aligned}
v(r) = \frac{1}{\tau}\bigl(&(\sin r\tau)I_2 \\
&+ (1 - \cos r\tau)J\bigr)w
\end{aligned}
$$
이다(미분하면 $(\cos r\tau)w + (\sin r\tau)Jw = R(r\tau)w$이고 $v(0) = 0$이다). $B(\tau) = (\sin \tau)I_2 + (1 - \cos \tau)J$로 쓰면 [[exponential-map-of-a-lie-group|리 군의 지수사상]]의 정의에 의해
$$
\begin{aligned}
\exp(w, 0) &= (w, 0), \\
\exp(w, \tau) &= \Bigl(\frac{1}{\tau}B(\tau)w,\ \tau\Bigr) \ (\tau \ne 0)
\end{aligned}
$$
이다. $\exp(w, \tau)$의 둘째 성분은 $\tau$이므로 $\tau$마다 첫째 성분이 어떤 값을 갖는지 보면 된다.

- $\tau = 0$이면 $\mathbb{R}^2$ 전체이다.
- $\tau \notin 2\pi\mathbb{Z}$이면 $\det B(\tau) = (\sin \tau)^2 + (1 - \cos \tau)^2 = 2 - 2\cos \tau \ne 0$이므로 $B(\tau)$는 가역이고 $\mathbb{R}^2$ 전체이다.
- $\tau = 2\pi k$, $k \ne 0$이면 $B(\tau) = O$이므로 $0$뿐이다.

이것이 구하는 결론이다. $G$는 연결이지만 $\exp$는 전사가 아니다.

**3.** $(v, t) \in Z$라 하자. $(v', 0)$과 교환하면 $v + R(t)v' = v' + v$이므로, 모든 $v'$에서 $R(t)v' = v'$이고 $t \in 2\pi\mathbb{Z}$이다. $(0, t')$과 교환하면 $v = R(t')v$이므로 $t' = \pi$에서 $v = -v$, 곧 $v = 0$이다. 거꾸로 $(0, 2\pi k)(v', t') = (v', 2\pi k + t') = (v', t')(0, 2\pi k)$이다. 따라서
$$
Z = \{(0, 2\pi k) : k \in \mathbb{Z}\}
$$
이다.

[[closed-subgroups-of-lie-groups|리 군의 닫힌 부분군과 몫]]의 (3)의 (ii)와 (5)의 (ii)에 의해 $Z$는 닫혀 있고, 중심은 정규부분군이므로 $G/Z$는 리 군이며 $q : G \to G/Z$는 리 군 준동형이다. 리 군의 지수사상의 (3)의 (i)에 의해 $q(\exp_G(\xi)) = \exp_{G/Z}(d_eq(\xi))$이므로 $q(\exp_G(\mathfrak{g}))$는 $\exp_{G/Z}$의 상에 포함된다. $G/Z$의 원소 $q(v, t)$에서 $(v, t)$가 $\exp_G$의 상에 들지 않으면 2에 의해 $t = 2\pi k$이고, $(v, 2\pi k) = (v, 0)(0, 2\pi k)$이므로 $q(v, t) = q(v, 0) = q(\exp_G(v, 0))$이다. 따라서 $\exp_{G/Z}$는 전사이다.
:::

:::exercise[연결 리 부분군의 정규화 부분군]
$G$가 리 군이고 $H$가 $G$의 연결인 리 부분군이며 $\mathfrak{h}$가 그 리 대수라 하자. $N = \{g \in G : gHg^{-1} = H\}$이라 하자. $H$가 닫혀 있다고는 가정하지 않는다.

1. $N = \{g \in G : \operatorname{Ad}(g)\mathfrak{h} = \mathfrak{h}\}$이고 $N$은 $G$의 닫힌 부분군임을 보여라.
2. $N$의 리 대수가 $\mathfrak{n} = \{v \in \mathfrak{g} : [v, \mathfrak{h}] \subseteq \mathfrak{h}\}$임을 보여라.
3. $G = GL_2(\mathbb{R})$에서 $H$가 다음일 때 $N$과 $\mathfrak{n}$을 구하라.
   - (i) 대각성분이 양수인 대각행렬 전체
   - (ii) $\begin{pmatrix} 1 & x \\ 0 & 1 \end{pmatrix}$, $x \in \mathbb{R}$ 전체
:::

:::solution
**1.** $\operatorname{Ad}(g)\mathfrak{h} = \mathfrak{h}$라 하자. [[lie-subgroup-correspondence|리 부분군과 부분 리 대수의 대응]]의 (2)의 (iii)에 의해 연결인 $H$는 $\exp(\mathfrak{h})$가 생성하는 부분군이다. [[exponential-map-of-a-lie-group|리 군의 지수사상]]의 (5)의 (i)에 의해 $g\exp(\mathfrak{h})g^{-1} = \exp(\operatorname{Ad}(g)\mathfrak{h}) = \exp(\mathfrak{h})$이므로, 이것이 생성하는 부분군 $gHg^{-1}$은 $H$이다.

거꾸로 $gHg^{-1} = H$라 하자. $v \in \mathfrak{h}$이면 모든 실수 $t$에서 $\exp(t\operatorname{Ad}(g)v) = g\exp(tv)g^{-1} \in H$이므로 그 대응의 (2)의 (ii)에 의해 $\operatorname{Ad}(g)v \in \mathfrak{h}$이다. 곧 $\operatorname{Ad}(g)\mathfrak{h} \subseteq \mathfrak{h}$이고, $\operatorname{Ad}(g)$는 단사이므로 차원이 같아 $\operatorname{Ad}(g)\mathfrak{h} = \mathfrak{h}$이다.

$N$이 부분군인 것은 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (3)이다. $w_1, \dots, w_k$를 $\mathfrak{h}$의 기저라 하면 방금 본 것처럼
$$
\begin{aligned}
N = \{&g \in G : \text{모든 } i \text{에서} \\
&\operatorname{Ad}(g)w_i \in \mathfrak{h}\}
\end{aligned}
$$
이다. $g$를 $\operatorname{Ad}(g)w_i$로 보내는 사상은 연속이고(리 군의 지수사상의 (5)의 (ii)) 유한차원 벡터공간의 부분공간 $\mathfrak{h}$는 닫혀 있으므로 $N$은 닫혀 있다.

**2.** [[closed-subgroups-of-lie-groups|리 군의 닫힌 부분군과 몫]]의 (1)에 의해 $N$의 리 대수는 모든 $t$에서 $\exp(tv) \in N$인 $v$ 전체이다.

그런 $v$와 $w \in \mathfrak{h}$에 대하여 $\operatorname{Ad}(\exp(tv))w$는 $\mathfrak{h}$ 안의 곡선이고 $\mathfrak{h}$는 닫힌 부분공간이므로 $t = 0$에서의 미분계수도 $\mathfrak{h}$의 원소이다. 리 군의 지수사상의 (5)의 (ii)에 의해 그것은 $[v, w]$이다. 곧 $v \in \mathfrak{n}$이다.

거꾸로 $v \in \mathfrak{n}$이면 모든 $t$와 $j \ge 0$에서 $\operatorname{ad}(tv)^j\mathfrak{h} \subseteq \mathfrak{h}$이다. 리 군의 지수사상의 (5)의 (iii)에 의해 $\operatorname{Ad}(\exp(tv))w = \sum_{j=0}^\infty \frac{1}{j!}\operatorname{ad}(tv)^jw$이고 부분합이 모두 $\mathfrak{h}$에 들며 $\mathfrak{h}$는 닫혀 있으므로, $w \in \mathfrak{h}$이면 $\operatorname{Ad}(\exp(tv))w \in \mathfrak{h}$이다. 1에 의해 $\exp(tv) \in N$이다. ($\mathfrak{g} = \{0\}$이면 따질 것이 없다.)

**3.** [[lie-group|리 군과 그 리 대수]]의 (8)에 의해 $[A, B] = AB - BA$이고, 리 군의 닫힌 부분군과 몫의 (4)에 의해 $\operatorname{Ad}(g)A = gAg^{-1}$이다. $(i, j)$ 성분만 $1$이고 나머지가 $0$인 $2 \times 2$ 행렬을 $E_{ij}$로 쓴다.

*(i)* $\mathfrak{h}$는 대각행렬 전체이다. $g \in N$이면 $gE_{11}g^{-1}$은 제곱이 자신이고 계수가 $1$인 대각행렬이므로 $E_{11}$이거나 $E_{22}$이다. $g = (g_{ij})$라 하자. $gE_{11} = E_{11}g$이면 두 행렬의 $(1, 2)$ 성분과 $(2, 1)$ 성분을 비교해 $g_{12} = g_{21} = 0$이다. $gE_{11} = E_{22}g$이면 $(1, 1)$ 성분과 $(2, 2)$ 성분을 비교해 $g_{11} = g_{22} = 0$이다. 거꾸로 가역인 대각행렬과 대각성분이 $0$인 가역행렬은 $E_{11}$, $E_{22}$를 그대로 두거나 맞바꾸므로 $N$의 원소이다. 따라서
$$
\begin{aligned}
N = {}&\Bigl\{\begin{pmatrix} a & 0 \\ 0 & d \end{pmatrix} : ad \ne 0\Bigr\} \\
&\cup \Bigl\{\begin{pmatrix} 0 & b \\ c & 0 \end{pmatrix} : bc \ne 0\Bigr\}
\end{aligned}
$$
이다. $v = (v_{ij})$이면 $[v, E_{11}] = -v_{12}E_{12} + v_{21}E_{21}$이므로 $v \in \mathfrak{n}$이면 $v_{12} = v_{21} = 0$이고, 대각행렬끼리는 교환하므로 $\mathfrak{n} = \mathfrak{h}$이다. $N \ne H$이지만 두 리 대수는 같다.

*(ii)* $\mathfrak{h} = \mathbb{R}E_{12}$이다. $g \in N$인 것은 정확히 $gE_{12} = \lambda E_{12}g$인 실수 $\lambda \ne 0$이 있을 때이다. 왼쪽은 $g_{11}E_{12} + g_{21}E_{22}$이고 오른쪽은 $\lambda g_{21}E_{11} + \lambda g_{22}E_{12}$이므로 $g_{21} = 0$이고 $g_{11} = \lambda g_{22}$이다. 가역인 $g$가 $g_{21} = 0$이면 $g_{11}g_{22} \ne 0$이어서 $\lambda = g_{11}/g_{22}$로 둘 수 있으므로, $N$은 $g_{21} = 0$인 가역행렬 전체이다. 또
$$
\begin{aligned}
[v, E_{12}] &= -v_{21}E_{11} + (v_{11} - v_{22})E_{12} \\
&\quad + v_{21}E_{22}
\end{aligned}
$$
이므로 $\mathfrak{n}$은 $v_{21} = 0$인 행렬 전체이다.
:::

:::exercise[서로 다른 두 직선의 순서쌍]
$M = \{(\ell, \ell') \in \mathbb{R}\mathrm{P}^1 \times \mathbb{R}\mathrm{P}^1 : \ell \ne \ell'\}$이라 하고, $K$를 $A^2 = I_2$이고 $A \ne I_2$, $A \ne -I_2$인 실행렬 $A$ 전체라 하자. $G = GL_2(\mathbb{R})$이고 $T$는 $G$의 대각행렬 전체이다. 단원 2의 연습문제 "제곱이 정해진 행렬의 집합"의 풀이에 의해 $K = \{A : \operatorname{tr} A = 0,\ \det A = -1\}$은 $M_{2 \times 2}(\mathbb{R})$의 $2$차원 부분다양체이다.

1. $g \cdot (\ell, \ell') = (g\ell, g\ell')$이 $G$의 $M$ 위의 매끄러운 작용이고 $M$이 $G/T$와 미분동형임을 보여라.
2. $A$를 $(\ker(A - I_2), \ker(A + I_2))$로 보내는 사상이 $K$에서 $M$으로 가는 미분동형임을 보여라.
3. $M$이 $\mathbb{S}^1 \times \mathbb{R}$와 미분동형임을 보여라.
:::

:::solution
**1.** $\mathbb{R}\mathrm{P}^1$은 하우스도르프이므로 $M$은 $\mathbb{R}\mathrm{P}^1 \times \mathbb{R}\mathrm{P}^1$의 열린집합이다. $g$가 가역이면 $\ell \ne \ell'$에서 $g\ell \ne g\ell'$이므로 작용이 정해진다. 직선 $[v_0]$의 근방에는 $\sigma([v]) = (1, v_2/v_1)$이나 $\sigma([v]) = (v_1/v_2, 1)$처럼 직선에 그 위의 $0$이 아닌 벡터를 매끄럽게 주는 사상이 있고, 그 근방에서 $g[v] = [g\,\sigma([v])]$이다. $v$를 $[v]$로 보내는 사상은 매끄러우므로([[real-projective-space-and-grassmannian|실사영공간과 그라스만 다양체]]의 (4)의 (i)) $(g, \ell)$을 $g\ell$로 보내는 사상은 매끄럽고, 따라서 $M$ 위의 작용도 매끄럽다.

$(\ell, \ell') \in M$이면 $\ell = [v]$, $\ell' = [v']$인 $v$, $v'$은 일차독립이므로 이들을 열로 갖는 $g \in G$가 있고 $g \cdot ([e_1], [e_2]) = (\ell, \ell')$이다. 곧 $M$은 궤도 하나이다. $g$가 $([e_1], [e_2])$를 고정하는 것은 정확히 $ge_1$이 $e_1$의, $ge_2$가 $e_2$의 실수배일 때, 곧 $g \in T$일 때이다. [[closed-subgroups-of-lie-groups|리 군의 닫힌 부분군과 몫]]의 (5)의 (iii)에 의해 $gT$를 $([ge_1], [ge_2])$로 보내는 $\alpha : G/T \to M$은 미분동형이다.

**2.** $G$는 $g \cdot A = gAg^{-1}$로 $K$에 작용한다($(gAg^{-1})^2 = I_2$이고, $gAg^{-1} = \pm I_2$이면 $A = \pm I_2$이다). $(g, A)$를 $gAg^{-1}$로 보내는 사상은 행렬의 공간으로 가는 사상으로서 매끄럽고 값이 부분다양체 $K$에 들므로, [[submanifold-of-an-abstract-manifold|부분다양체와 잠긴 부분다양체]]의 (2)의 (i)에 의해 $K$로 가는 사상으로도 매끄럽다.

$C = \operatorname{diag}(1, -1) \in K$라 하자. $A \in K$이면 $(A - I_2)(A + I_2) = O$이다. $A \ne I_2$이고 $A \ne -I_2$이므로 $A + I_2$와 $A - I_2$는 모두 $O$가 아니고, 이 식에 의해 둘 다 가역이 아니다. 따라서 두 핵은 $1$차원이고, 두 핵의 공통인 벡터는 $Av = v = -v$에서 $0$이므로 두 핵은 서로 다른 직선이다. 각각에서 $0$이 아닌 벡터를 잡아 열로 놓은 $g \in G$는 $Ag = gC$, 곧 $A = g \cdot C$를 만족한다. 그래서 $K$는 궤도 하나이다. $gC = Cg$인 것은 $(1, 2)$ 성분과 $(2, 1)$ 성분을 비교하면 정확히 $g \in T$일 때이므로 $C$의 안정자는 $T$이고, 같은 정리에 의해 $gT$를 $gCg^{-1}$로 보내는 $\beta : G/T \to K$는 미분동형이다.

$A = gCg^{-1}$이면 $\ker(A - I_2) = [ge_1]$, $\ker(A + I_2) = [ge_2]$이므로 문제의 사상은 $\alpha \circ \beta^{-1}$이고 미분동형이다.

**3.** 2에 의해 $K$가 $\mathbb{S}^1 \times \mathbb{R}$와 미분동형임을 보이면 된다. $\operatorname{tr} A = 0$인 행렬을
$$
A = \begin{pmatrix} a & b + r \\ b - r & -a \end{pmatrix}
$$
로 쓰면 $\det A = -a^2 - b^2 + r^2$이므로 $A \in K$인 것은 정확히 $a^2 + b^2 = 1 + r^2$일 때이다. $(z, r) \in \mathbb{S}^1 \times \mathbb{R}$를 $a = \sqrt{1 + r^2}\,z_1$, $b = \sqrt{1 + r^2}\,z_2$인 이 행렬로 보내는 사상은 $K$로 가는 매끄러운 사상이고, $A$를 $\bigl((a, b)/\sqrt{1 + r^2},\ r\bigr)$로 보내는 매끄러운 역함수를 갖는다. 따라서 미분동형이다.
:::

:::exercise[연결인 2차원 리 군]
$P = \{(a, b) \in \mathbb{R}^2 : a > 0\}$에 곱 $(a, b)(a', b') = (aa', ab' + b)$를 준 리 군을 생각하자. ($x$를 $ax + b$로 보내는 변환의 합성이다.)

1. $[x, y] \ne 0$인 원소 $x$, $y$가 있는 $2$차원 실 리 대수에는 $[u, w] = w$인 기저 $u$, $w$가 있음을 보여라. $P$의 리 대수에서 그런 기저를 하나 구하라.
2. $P$는 단일연결이고 그 중심은 항등원뿐임을 보여라.
3. 아벨군이 아닌 연결 $2$차원 리 군은 모두 $P$와 동형임을 보여라.
4. 연결 $2$차원 리 군을 동형인 것끼리 묶으면 꼭 네 가지임을 보여라. 그 가운데 콤팩트한 것은 무엇인가?
:::

:::solution
**1.** $w = [x, y] \ne 0$이라 하자. $x$, $y$는 일차독립이므로 기저이고, 괄호가 쌍선형이고 교대이므로 모든 괄호의 값은 $w$의 실수배이다. $w$와 일차독립인 $u'$을 잡으면 $[u', w] = \lambda w$이다. $\lambda = 0$이면 기저 $u'$, $w$의 괄호가 모두 $0$이 되어 $[x, y] \ne 0$과 어긋나므로 $\lambda \ne 0$이다. $u = \lambda^{-1}u'$으로 두면 $[u, w] = w$이다.

$P$에서 $L_{(a,b)}$의 미분은 $(\alpha, \beta)$를 $(a\alpha, a\beta)$로 보낸다. $u = (1, 0)$, $w = (0, 1)$에 대한 왼쪽 불변 벡터장은 $X^u = a\frac{\partial}{\partial a}$, $X^w = a\frac{\partial}{\partial b}$이고
$$
\begin{aligned}
[X^u, X^w] &= a\,\frac{\partial a}{\partial a}\,\frac{\partial}{\partial b} \\
&= a\frac{\partial}{\partial b} = X^w
\end{aligned}
$$
이므로 $[u, w] = w$이다.

**2.** $(a, b)$를 $(\ln a, b)$로 보내는 것은 $P$에서 $\mathbb{R}^2$으로 가는 위상동형사상이고, $\mathbb{R}^2$은 복소평면과 위상동형이므로 [[simply-connected-space|단일연결 공간]]의 (3)과 (4)의 (iii)에 의해 $P$는 단일연결이다.

$(a, b)$가 중심의 원소라 하자. $(1, 1)$과 교환하면 $(a, a + b) = (a, b + 1)$이므로 $a = 1$이다. $(2, 0)$과 교환하면 $(2a, b) = (2a, 2b)$이므로 $b = 0$이다. 곧 $(a, b) = (1, 0)$이다.

**3.** $G$가 아벨군이 아닌 연결 $2$차원 리 군이라 하자. [[exponential-map-of-a-lie-group|리 군의 지수사상]]의 (7)의 (ii)에 의해 $\mathfrak{g}$는 가환이 아니다. 1에 의해 $P$의 리 대수 $\mathfrak{p}$와 $\mathfrak{g}$에 모두 $[u, w] = w$인 기저가 있으므로, 기저를 기저로 보내는 선형사상은 리 대수의 동형사상 $\theta : \mathfrak{p} \to \mathfrak{g}$이다. $P$는 단일연결이고 $G$는 연결이므로 [[lifting-lie-algebra-homomorphisms|리 대수 준동형을 리 군으로 올리기]]의 (2)에 의해 $d_e\varphi = \theta$인 리 군 준동형 $\varphi : P \to G$가 있고 $\varphi$는 피복 사상이다. $P$가 연결이므로 그 항목의 (1)의 (ii)에 의해 $\operatorname{Ker} \varphi$는 $P$의 중심에 포함되고, 2에 의해 $\varphi$는 단사이다.

$d_e\varphi$가 동형사상이고 [[lie-group|리 군과 그 리 대수]]의 (4)의 (i)에 의해 계수가 일정하므로 $\varphi$는 국소 미분동형이다. 따라서 $\varphi(P)$는 연결인 $G$의 열린 부분군이고, 그 항목의 (5)의 (ii)에 의해 $\varphi(P) = G$이다. 전단사인 리 군 준동형이므로 (4)의 (i)에 의해 $\varphi$는 리 군의 동형사상이다.

**4.** 연결 $2$차원 리 군이 아벨군이면 리 군의 지수사상의 (8)에 의해 $\mathbb{R}^2$, $\mathbb{T} \times \mathbb{R}$, $\mathbb{T}^2$ 가운데 하나와 동형이다($\mathbb{T}$는 절댓값이 $1$인 복소수의 곱셈군이다). 아벨군이 아니면 3에 의해 $P$와 동형이다. 네 군은 모두 연결 $2$차원 리 군이다.

이들은 서로 동형이 아니다. $P$만 아벨군이 아니다. $\mathbb{T}^2$은 콤팩트하고 $\mathbb{R}^2$과 $\mathbb{T} \times \mathbb{R}$는 콤팩트하지 않다. $\mathbb{T} \times \mathbb{R}$에는 제곱이 항등원인 항등원 아닌 원소 $(-1, 0)$이 있지만 $\mathbb{R}^2$에는 그런 원소가 없다. 따라서 꼭 네 가지이고, $P$도 콤팩트하지 않으므로($a$의 값이 유계가 아니다) 콤팩트한 것은 $\mathbb{T}^2$뿐이다.
:::
