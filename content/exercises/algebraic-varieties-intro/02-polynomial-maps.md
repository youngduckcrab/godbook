---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[두 수의 제곱과 곱으로 보내기]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $V = \mathbf{Z}(XZ - Y^2) \subseteq k^3$이며, $\varphi : k^2 \to V$가 $(u, v)$를 $(u^2, uv, v^2)$으로 보낸다고 하자. $k[k^2]$을 $k[U, W]$로 보고 $U$, $W$를 두 좌표함수로 쓴다.

1. $\varphi$가 전사이고, $\varphi(u, v) = \varphi(u', v')$인 것은 정확히 $(u', v') = (u, v)$이거나 $(u', v') = (-u, -v)$일 때임을 보여라.
2. $\varphi$가 유한함을 보여라.
3. $\varphi^*$가 단사이고 그 상이 짝수 차수의 항만 나타나는 다항식 전체임을 보여라.
4. $k$의 표수가 $2$이면 $\varphi$는 위상동형사상이지만 동형사상이 아님을 보여라.
5. $k[V]$가 유일 인수분해 정역이 아님을 보이고, 표수에 관계없이 $V$와 $k^2$이 동형이 아님을 보여라.
:::

:::solution
**1.** $(a, b, c) \in V$, 곧 $ac = b^2$이라 하자. $a \ne 0$이면 $u^2 = a$인 $u \in k$를 잡고 $v = b/u$로 둔다. $uv = b$이고 $v^2 = b^2/a = c$이다. $a = 0$이면 $b = 0$이므로 $u = 0$으로 두고 $v^2 = c$인 $v$를 잡는다. 따라서 $\varphi$는 전사이다.

$\varphi(u, v) = \varphi(u', v')$이라 하자. $u'^2 = u^2$이므로 $u' = \varepsilon u$인 $\varepsilon \in \{1, -1\}$이 있다. $u \ne 0$이면 $u'v' = uv$에서 $v' = \varepsilon v$이다. $u = 0$이면 $u' = 0$이고 $v'^2 = v^2$에서 $v'$은 $v$이거나 $-v$이며, 이때도 $(u', v')$은 $(u, v)$이거나 $(-u, -v)$이다. 거꾸로 $\varphi(-u, -v) = \varphi(u, v)$이다.

**2.** $k[V]$의 좌표함수를 $x, y, z$라 하면 $\varphi^*(x) = U^2$, $\varphi^*(y) = UW$, $\varphi^*(z) = W^2$이다. $U$는 $T^2 - \varphi^*(x)$의 근이고 $W$는 $T^2 - \varphi^*(z)$의 근이므로 둘 다 $\varphi^*(k[V])$ 위에서 정수적이다. [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (ii)에 의해 $k[U, W]$는 $\varphi^*(k[V])$의 정수적 확대이고, $\varphi$는 [[finite-polynomial-map|유한 다항사상]]이다.

**3.** $\varphi$는 전사이므로 상이 조밀하고, $\varphi^*$는 단사이다([[dominant-maps-and-closed-embeddings|상이 조밀한 다항사상과 닫힌 매장]]의 (2)). 짝수 차수의 항만 나타나는 다항식 전체를 $A$라 하자. $A$는 $k[U, W]$의 부분환이고 $U^2, UW, W^2 \in A$이므로 $\varphi^*$의 상은 $A$에 포함된다. 거꾸로 $i + j$가 짝수이면, 둘 다 짝수일 때 $U^iW^j = (U^2)^{i/2}(W^2)^{j/2}$이고, 둘 다 홀수일 때
$$
U^iW^j = UW\,(U^2)^{(i-1)/2}(W^2)^{(j-1)/2}
$$
이므로 $\varphi^*$의 상에 속한다.

**4.** 표수가 $2$이면 $(-u, -v) = (u, v)$이므로 1에 의해 $\varphi$는 전단사이다. $\varphi$는 연속이고, 유한하므로 닫힌 사상이다(유한 다항사상의 (3)). 연속이고 닫힌 사상인 전단사는 [[homeomorphism|위상동형사상]]이다(그 항목의 (1)). 그러나 $U \notin A$이므로 $\varphi^*$는 전사가 아니고, $\varphi$는 동형사상이 아니다([[polynomial-map-between-algebraic-sets|다항사상과 좌표환의 당김]]의 (4)).

**5.** 3에 의해 $k[V] \cong A$이다. $A$는 정역 $k[U, W]$의 부분환이므로 정역이고, $A$의 가역원은 $0$이 아닌 상수뿐이다. $U^2 = ab$이고 $a, b \in A$라 하자. $k[U, W]$는 유일 인수분해 정역이고 $U$는 그 기약원이므로, $a$는 $1$, $U$, $U^2$ 가운데 하나의 상수배이다. $a \in A$이므로 $U$의 상수배는 될 수 없고, $a$와 $b$ 가운데 하나는 상수이다. 따라서 $U^2$은 $A$의 기약원이다.

$A$에서 $U^2$은 $(UW)(UW) = U^2W^2$을 나눈다. 그런데 $UW = U^2h$인 $h \in k[U, W]$는 없으므로 $U^2$은 $UW$를 나누지 않는다. 곧 $U^2$은 기약원이지만 소원이 아니다. [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)에 의해 $A$는 유일 인수분해 정역이 아니다.

$V \cong k^2$이면 $k[V]$는 $k[U, W]$와 동형이어서(다항사상과 좌표환의 당김의 (4)) 유일 인수분해 정역이 된다. 그렇지 않으므로 $V$와 $k^2$은 동형이 아니다.
:::

:::exercise[휜 직선을 평면의 동형사상으로 펴기]
$k$가 무한체이고 $p, q \in k[T]$라 하자. $\varphi : k^1 \to k^2$이
$$
\varphi(t) = \bigl(p(t),\ t + q(p(t))\bigr)
$$
라 하자.

1. $\varphi$의 상이 $C = \mathbf{Z}(X - p(Y - q(X)))$이고 $\varphi$가 닫힌 매장임을 보여라.
2. $\alpha(C) = \{(0, t) : t \in k\}$인 동형사상 $\alpha : k^2 \to k^2$을 구하여라.
3. $X - p(Y - q(X))$가 $k[X, Y]$의 기약원임을 보여라.
4. $p = q = T^2$일 때 $\varphi$와 $C$의 식과 $\alpha$를 적어라.
:::

:::solution
**1.** $a = p(t)$이고 $b = t + q(a)$이면 $b - q(a) = t$이므로 $a = p(b - q(a))$이다. 곧 $\varphi(t) \in C$이다. 거꾸로 $(a, b) \in C$이면 $t = b - q(a)$로 둘 때 $p(t) = a$이고 $t + q(p(t)) = b$이므로 $\varphi(t) = (a, b)$이다. 따라서 상은 닫힌집합 $C$이다. $(a, b)$를 $b - q(a)$로 보내는 다항사상 $C \to k^1$은 위의 계산에 의해 $\varphi : k^1 \to C$의 역이다. 그러므로 $\varphi$는 [[dominant-maps-and-closed-embeddings|닫힌 매장]]이다.

**2.** $\alpha$를
$$
\begin{aligned}
&\alpha(a, b) \\
&\quad = \bigl(a - p(b - q(a)),\ b - q(a)\bigr)
\end{aligned}
$$
로 정한다. $\alpha(a, b) = (c, t)$라 하면 $b - q(a) = t$이고 $a = c + p(t)$이므로 $b = t + q(c + p(t))$이다. 따라서
$$
\begin{aligned}
&\beta(c, t) \\
&\quad = \bigl(c + p(t),\ t + q(c + p(t))\bigr)
\end{aligned}
$$
로 정한 다항사상 $\beta$는 $\beta \circ \alpha$가 항등함수가 되게 한다. $\alpha(\beta(c, t))$를 계산하면 둘째 좌표는 $t$이고 첫째 좌표는 $c + p(t) - p(t) = c$이므로 $\alpha \circ \beta$도 항등함수이다. 곧 $\alpha$는 동형사상이다. $(a, b) \in C$인 것은 $\alpha(a, b)$의 첫째 좌표가 $0$인 것이므로 $\alpha(C) = \{(0, t) : t \in k\}$이다.

**3.** $k$가 무한집합이므로 $k[k^2]$을 $k[X, Y]$로 본다([[coordinate-ring-of-an-algebraic-set|좌표환]]의 (2)의 (iv)). $\alpha^* : k[X, Y] \to k[X, Y]$는 전단사인 준동형이고([[polynomial-map-between-algebraic-sets|다항사상과 좌표환의 당김]]의 (4)) $\alpha^*(X) = X - p(Y - q(X))$이다. 환의 동형사상은 기약원을 기약원으로 보내고, $X$는 $k[X, Y]$의 기약원이다. 따라서 $X - p(Y - q(X))$도 기약원이다.

**4.** $\varphi(t) = (t^2,\ t + t^4)$이다. $C$의 식은
$$
\begin{aligned}
&X - (Y - X^2)^2 \\
&\quad = X - Y^2 + 2X^2Y - X^4
\end{aligned}
$$
이고, $\alpha(a, b) = \bigl(a - (b - a^2)^2,\ b - a^2\bigr)$이다.
:::

:::exercise[합과 곱으로 보내기]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $\sigma : k^2 \to k^2$이 $(s, t)$를 $(s + t,\ st)$로 보낸다고 하자.

1. $\sigma$가 유한하고 전사이며, $\sigma(s, t)$로 가는 점이 $(s, t)$와 $(t, s)$뿐임을 보여라.
2. $c \in k$일 때 직선 $\{(c, t) : t \in k\}$의 $\sigma$에 의한 상이 직선 $\ell_c = \mathbf{Z}(Y - c(X - c))$임을 보여라.
3. $\Delta = \{(t, t) : t \in k\}$이면 $\sigma(\Delta) = \mathbf{Z}(X^2 - 4Y)$임을 보여라. $k$의 표수가 $2$이면 이것은 어떤 도형인가?
4. 모든 $c \in k$에서 $\ell_c \cap \sigma(\Delta)$가 한 점임을 보이고 그 점을 구하여라.
:::

:::solution
**1.** $k[k^2] = k[S, T]$라 하고 도착하는 쪽의 좌표함수를 $X$, $Y$라 하자. $\sigma^*(X) = S + T$, $\sigma^*(Y) = ST$이다. $S$와 $T$는 모두 모닉 다항식
$$
\begin{aligned}
&(Z - S)(Z - T) \\
&\quad = Z^2 - \sigma^*(X)Z + \sigma^*(Y)
\end{aligned}
$$
의 근이므로 $\sigma^*(k[X, Y])$ 위에서 정수적이다. [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (ii)에 의해 $\sigma$는 유한하다.

$(a, b) \in k^2$이라 하자. $k$가 대수적으로 닫혀 있으므로 $Z^2 - aZ + b = (Z - s)(Z - t)$인 $s, t \in k$가 있고, 계수를 견주면 $s + t = a$, $st = b$이다. 따라서 $\sigma$는 전사이다. $\sigma(s', t') = (a, b)$이면 $(Z - s')(Z - t')$도 같은 다항식이다. $s'$은 $s$이거나 $t$이고, $t' = a - s'$이 나머지 하나이다.

**2.** $\sigma(c, t) = (c + t,\ ct)$이고 $ct = c((c + t) - c)$이므로 상은 $\ell_c$에 포함된다. $(a, b) \in \ell_c$이면 $t = a - c$로 둘 때 $\sigma(c, t) = (a, c(a - c)) = (a, b)$이다.

**3.** $\sigma(t, t) = (2t, t^2)$이고 $(2t)^2 - 4t^2 = 0$이므로 상은 $\mathbf{Z}(X^2 - 4Y)$에 포함된다. 거꾸로 $a^2 = 4b$라 하자. 표수가 $2$가 아니면 $t = a/2$로 둘 때 $t^2 = a^2/4 = b$이므로 $\sigma(t, t) = (a, b)$이다. 표수가 $2$이면 $a^2 = 0$이어서 $a = 0$이고, $t^2 = b$인 $t \in k$를 잡으면 $\sigma(t, t) = (0, b)$이다.

표수가 $2$가 아니면 이것은 포물선 $Y = X^2/4$이다. 표수가 $2$이면 $\mathbf{Z}(X^2) = \mathbf{Z}(X)$이므로 직선이다.

**4.** $(a, b)$가 교점인 것은 $b = c(a - c)$이고 $a^2 = 4b$인 것이다. $b$를 넣으면 $a^2 - 4ca + 4c^2 = (a - 2c)^2 = 0$이므로 $a = 2c$이고 $b = c^2$이다. 교점은 $\sigma(c, c) = (2c, c^2)$ 하나이다. 표수가 $2$이면 이 점은 $(0, c^2)$이다.
:::

:::exercise[평면곡선을 한 축에 비출 때]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $m \ge 1$이며
$$
F = g_0Y^m + g_1Y^{m-1} + \cdots + g_m
$$
($g_0, \dots, g_m \in k[X]$, $g_0 \ne 0$)이 $k[X, Y]$의 기약원이라 하자. $V = \mathbf{Z}(F) \subseteq k^2$이고 $\pi : V \to k^1$이 $(a, b)$를 $a$로 보낸다고 하자.

1. $\pi$가 유한한 것은 정확히 $g_0$이 상수일 때임을 보여라.
2. $F = XY^2 + Y - 1$이 기약원임을 보이고, 이때 $\pi$는 전사이고 모든 점의 역상이 유한집합이지만 $\pi$가 유한하지는 않음을 보여라.
3. $F = XY^2 + Y - 1$이고 $c \in k$가 $0$이 아니면, $(a, b)$를 $a + cb$로 보내는 $V \to k^1$은 유한함을 보여라.
:::

:::solution
$V$의 두 좌표함수를 $x$, $y$라 하자. $\operatorname{Van}(V) = F\,k[X, Y]$이고([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (6)의 (ii)), $\pi^*$의 상은 $k[x]$이다.

**1.** $g_0$이 상수이면 $g_0^{-1}F(x, Y)$는 $y$를 근으로 갖는, 계수가 $k[x]$에 속하는 모닉 다항식이다. $k[V] = k[x][y]$이므로 $\pi$는 유한하다([[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (ii)).

거꾸로 $\pi$가 유한하다고 하자. $y$는 $k[x]$ 위에서 정수적이므로, $Y$에 대하여 모닉인 $h \in k[X, Y]$로서 $h(x, y) = 0$인 것이 있다. $h \in \operatorname{Van}(V)$이므로 $h = FG$인 $G \in k[X, Y]$가 있다. 양쪽을 계수가 $k[X]$에 속하는 $Y$의 다항식으로 보고 최고차계수를 견주면, $1$은 $g_0$과 $G$의 최고차계수의 곱이다. 따라서 $g_0$은 $k[X]$의 가역원이고, 곧 상수이다.

**2.** $F = uv$라 하자. $X$에 대한 차수의 합이 $1$이므로 $u$와 $v$ 가운데 하나, 이를테면 $v$에는 $X$가 나타나지 않는다. $F = Y^2X + (Y - 1)$에서 $X$의 계수와 나머지를 견주면 $v$는 $Y^2$과 $Y - 1$을 모두 나눈다. $1 = Y^2 - (Y + 1)(Y - 1)$이므로 $v$는 $1$을 나누고 가역원이다. 따라서 $F$는 기약원이다.

$a = 0$이면 $\pi^{-1}(\{0\}) = \{(0, 1)\}$이다. $a \ne 0$이면 $aY^2 + Y - 1$은 차수가 $2$이므로 근이 하나나 둘 있다. 따라서 $\pi$는 전사이고 역상은 모두 유한집합이다. $m = 2$이고 $g_0 = X$는 상수가 아니므로 1에 의해 $\pi$는 유한하지 않다.

**3.** 이 사상을 $\rho$라 하고 $w = \rho^*(T) = x + cy$라 하자. $\rho^*$의 상은 $k[w]$이다. $x = w - cy$를 $xy^2 + y - 1 = 0$에 넣고 $-c^{-1}$을 곱하면
$$
y^3 - c^{-1}wy^2 - c^{-1}y + c^{-1} = 0
$$
이다. 따라서 $y$는 $k[w]$ 위에서 정수적이다. $x = w - cy \in k[w][y]$이므로 $k[V] = k[w][y]$이고, 환 위에서 정수적인 원소의 (3)의 (ii)에 의해 $\rho$는 유한하다.
:::

:::exercise[직선에서 자신으로의 단사 다항사상]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고, $p \in k[T]$가 주는 다항사상 $k^1 \to k^1$이 단사라 하자.

1. $k$의 표수가 $0$이면 $p = aT + b$인 $a, b \in k$($a \ne 0$)가 있음을 보여라. 따라서 이 사상은 동형사상이다.
2. $k$의 표수가 소수 $\ell$이면 $p = aT^{\ell^e} + b$인 정수 $e \ge 0$과 $a, b \in k$($a \ne 0$)가 있음을 보여라. 동형사상인 것은 언제인가?
3. $\mathbb{R}$ 위에서 $t$를 $t^3$으로 보내는 $\mathbb{R}^1 \to \mathbb{R}^1$은 전단사인 다항사상이지만 동형사상이 아님을 보여라.
:::

:::solution
$k$에는 서로 다른 두 원소가 있으므로 $p$는 상수가 아니다. 먼저 다음을 보인다.

> $q \in k[T]$가 주는 함수가 단사이고 $q' \ne 0$이면 $\deg q = 1$이다.

$k$는 무한집합이고 $q' \ne 0$이므로 $q'(t_0) \ne 0$인 $t_0 \in k$가 있다. $q$가 단사이므로 $q - q(t_0)$의 근은 $t_0$뿐이고, $k$가 대수적으로 닫혀 있으므로 $q - q(t_0) = a(T - t_0)^m$이다. 여기서 $m = \deg q \ge 1$이고 $a \ne 0$이다. $m \ge 2$이면 $t_0$은 $q - q(t_0)$의 중근이므로 $q'(t_0) = 0$이다([[multiple-roots-and-derivative|중근과 도함수]]의 (1)). 이것은 모순이므로 $m = 1$이다.

**1.** 표수가 $0$이고 $p$가 상수가 아니므로 $p' \ne 0$이다([[formal-derivative|형식적 도함수]]의 (5)). 위의 주장에 의해 $p = aT + b$이고 $a \ne 0$이다. $t$를 $a^{-1}(t - b)$로 보내는 다항사상이 그 역이다.

**2.** $p$를 $T^{\ell^e}$의 다항식으로 적을 수 있는 정수 $e \ge 0$을 생각하자. $e = 0$은 그런 정수이고, $p$가 상수가 아니므로 $\ell^e \le \deg p$이다. 이 가운데 가장 큰 $e$를 잡고 $p = q(T^{\ell^e})$라 하자. $q' = 0$이면 형식적 도함수의 (1)에 의해 $\ell$의 배수가 아닌 차수의 계수가 모두 $0$이므로 $q$는 $T^\ell$의 다항식이고, $e$를 가장 크게 잡았다는 것에 어긋난다. 따라서 $q' \ne 0$이다.

$k$가 대수적으로 닫혀 있으므로 모든 $s \in k$는 $s = t^{\ell^e}$ 꼴이다. $s = t^{\ell^e}$, $s' = t'^{\ell^e}$이고 $q(s) = q(s')$이면 $p(t) = p(t')$이므로 $t = t'$이고 $s = s'$이다. 곧 $q$가 주는 함수도 단사이다. 위의 주장에 의해 $q = aT + b$이고 $a \ne 0$이다. 따라서 $p = aT^{\ell^e} + b$이다.

이 사상의 당김은 $T$를 $aT^{\ell^e} + b$로 보내므로 그 상은 $k[T^{\ell^e}]$이다. 이것이 $k[T]$인 것은 정확히 $e = 0$일 때이다. [[polynomial-map-between-algebraic-sets|다항사상과 좌표환의 당김]]의 (4)에 의해 동형사상인 것은 정확히 $e = 0$, 곧 $\deg p = 1$일 때이다.

**3.** 모든 실수는 세제곱근을 실수에서 정확히 하나 가지므로 전단사이다. 당김 $\mathbb{R}[T] \to \mathbb{R}[T]$는 $T$를 $T^3$으로 보내므로 그 상은 $\mathbb{R}[T^3]$이고 $T$를 원소로 갖지 않는다. 따라서 동형사상이 아니다. 표수가 $0$인데도 1의 결론이 성립하지 않는 것은 $\mathbb{R}$이 대수적으로 닫혀 있지 않기 때문이다. $T^3 - t_0^3$은 $t_0 \ne 0$일 때 근이 $t_0$ 하나이지만 $(T - t_0)^3$은 아니다.
:::

:::exercise[점 둘을 뺀 직선]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고, $c \in k$가 $0$이 아닐 때
$$
W_c = \{(t, s) \in k^2 : s\,t(t - c) = 1\}
$$
라 하자. [[principal-open-sets-and-reduced-algebras|주열린집합과 좌표환이 되는 대수]]의 기호로 $V = k^1$, $f = T(T - c)$일 때의 $V_f$이고, $k^1$에서 $0$과 $c$를 뺀 열린집합과 위상동형이다.

1. $c$가 무엇이든 $W_c$는 $W_1$과 동형임을 보여라.
2. $k[W_1]$을 $k(T)$의 부분환 $k[T]_{T(T-1)}$로 볼 때, 그 가역원이 정확히 $aT^i(T - 1)^j$($a \in k$, $a \ne 0$, $i, j \in \mathbb{Z}$)임을 보여라.
3. $W_1$이 쌍곡선 $H = \mathbf{Z}(XY - 1) \subseteq k^2$과 동형이 아님을 보여라.
4. $t$를 $\dfrac{1}{1 - t}$로 보내는 함수가 $W_1$의 동형사상 $\theta$를 주고, $\theta \circ \theta \circ \theta$는 항등함수이지만 $\theta$는 항등함수가 아님을 보여라.
:::

:::solution
**1.** $(t, s) \in W_1$이면 $st(t - 1) = 1$이고
$$
\frac{s}{c^2} \cdot ct\,(ct - c) = st(t - 1) = 1
$$
이므로 $(ct,\ c^{-2}s) \in W_c$이다. $(t, s)$를 $(c^{-1}t,\ c^2s)$로 보내는 다항사상 $W_c \to W_1$이 그 역이다.

**2.** 적힌 원소는 모두 가역원이다. 거꾸로 $u$가 가역원이라 하자. $f = T(T - 1)$이라 하고 $u = g/f^r$, $u^{-1} = h/f^r$($g, h \in k[T]$, $r \ge 0$)로 적으면 $gh = f^{2r}$이다. $k[T]$는 유일 인수분해 정역이므로 $g$를 나누는 기약원은 $T$와 $T - 1$의 상수배뿐이고, $g = aT^{i'}(T - 1)^{j'}$이다. 따라서 $u = aT^{i' - r}(T - 1)^{j' - r}$이다.

**3.** $k[W_1]$에는 상수가 아닌 가역원 $T$와 $1 - T$가 있고 그 합은 $1$이다. 둘이 동형이면 $k$-대수의 동형사상은 상수를 움직이지 않으므로, $k[H]$에도 상수가 아닌 두 가역원으로서 합이 $1$인 것이 있어야 한다.

$H$는 $V = k^1$, $f = T$일 때의 $V_f$이므로 $k[H] \cong k[T]_T$이다. 2와 같은 논법으로 그 가역원은 $aT^i$($a \ne 0$, $i \in \mathbb{Z}$)뿐이다. $aT^i + bT^j = 1$이고 $i \ne 0$, $j \ne 0$, $a \ne 0$, $b \ne 0$이라 하자. 충분히 큰 $N$에 대하여 $T^N$을 곱하면 $aT^{N+i} + bT^{N+j} = T^N$이다. 왼쪽에서 $T^N$의 계수는 $0$인데 오른쪽에서는 $1$이므로 모순이다. 따라서 $W_1$과 $H$는 동형이 아니다.

**4.** $W_1$에서 $t \ne 0$이고 $t \ne 1$이다. $\theta_1(t) = \frac{1}{1 - t}$이라 하면 $\theta_1(t) \ne 0$이고, $t \ne 0$이므로 $\theta_1(t) \ne 1$이다. $\frac{1}{1 - T} \in k[W_1]$이므로 $\theta_1$은 $W_1$에서 $k^1$로의 다항사상이고 그 상은 $0$과 $1$을 뺀 집합에 포함된다. 주열린집합과 좌표환이 되는 대수의 (5)에 의해 $\theta_1$은 다항사상 $\theta : W_1 \to W_1$을 준다. 첫째 좌표를 차례로 계산하면
$$
\begin{aligned}
t &\ \text{다음은}\ \frac{1}{1 - t}, \\
\frac{1}{1 - t} &\ \text{다음은}\ \frac{1}{1 - \frac{1}{1-t}} = \frac{t - 1}{t}, \\
\frac{t - 1}{t} &\ \text{다음은}\ \frac{1}{1 - \frac{t-1}{t}} = t
\end{aligned}
$$
이다. $W_1$의 점은 첫째 좌표로 정해지므로 $\theta \circ \theta \circ \theta$는 항등함수이고, $\theta$는 역 $\theta \circ \theta$를 갖는 동형사상이다. $\theta(t) = t$인 점에서는 $t^2 - t + 1 = 0$이다. 이런 $t$는 많아야 두 개이고 $W_1$은 무한집합이므로 $\theta$는 항등함수가 아니다.
:::

:::exercise[가역행렬에서 확인하고 모든 행렬로 넓히기]
$k$가 무한체이고 $n \ge 1$이라 하자. $n \times n$ 행렬 전체의 집합 $M$을 성분을 늘어놓아 $k^{n^2}$으로 본다. $G = \{A \in M : \det A \ne 0\}$이라 하자.

1. $G$가 $M$의 조밀한 열린집합이고, $G \times G$가 $M \times M$의 조밀한 열린집합임을 보여라. $M \times M$에는 $k^{2n^2}$의 자리스키 위상을 준다.
2. $V = \{(A, t) \in M \times k : t \det A = 1\}$이라 하자. $(A, t)$를 $(A^{-1}, \det A)$로 보내는 함수가 $V$에서 $V$로의 동형사상임을 보여라.
3. 모든 $A, B \in M$에서 $\operatorname{adj}(AB) = \operatorname{adj}(B)\operatorname{adj}(A)$임을 보여라.
4. 모든 $A, B \in M$에서 $AB$와 $BA$의 특성다항식이 같음을 보여라.
:::

:::solution
**1.** $\det$는 성분의 다항식이므로 $G = D(\det)$는 열린집합이고, $G \times G$는 $(A, B)$의 성분의 다항식 $\det A \cdot \det B$가 $0$이 아닌 곳이므로 열린집합이다. 단위행렬이 있으므로 둘 다 공집합이 아니다. $k$가 무한집합이므로 $k^{n^2}$과 $k^{2n^2}$은 기약이고([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (7)), 기약인 공간의 공집합이 아닌 열린집합은 조밀하다([[irreducible-topological-space|기약인 위상공간]]의 (4)).

**2.** $(A, t) \in V$이면 $A \operatorname{adj} A = (\det A)I_n$이므로 $A^{-1} = t \operatorname{adj} A$이다([[adjugate-over-a-commutative-ring|수반행렬과 가역성]]의 (1)). $\operatorname{adj} A$의 성분은 $A$의 성분의 다항식이므로, 문제의 함수의 모든 좌표는 $A$의 성분과 $t$의 다항식이다. $\det A \cdot \det(A^{-1}) = 1$이므로 $(A^{-1}, \det A) \in V$이다. 이 함수를 두 번 거듭하면 $(A, t)$는 $(A, \det(A^{-1})) = (A, t)$로 돌아온다. 따라서 이 다항사상은 자기 자신을 역으로 갖는 동형사상이다.

**3.** $A \in G$이면 $\operatorname{adj} A = (\det A)A^{-1}$이다. $A, B \in G$이면
$$
\begin{aligned}
\operatorname{adj}(AB) &= \det(AB)\,(AB)^{-1} \\
&= (\det B)B^{-1}\,(\det A)A^{-1} \\
&= \operatorname{adj}(B)\operatorname{adj}(A)
\end{aligned}
$$
이다. $(A, B)$를 $\operatorname{adj}(AB)$로 보내는 함수와 $\operatorname{adj}(B)\operatorname{adj}(A)$로 보내는 함수는 $M \times M$에서 $M$으로의 두 다항사상이고, 조밀한 부분집합 $G \times G$에서 값이 같다. [[product-of-algebraic-sets|대수적 집합의 곱]]의 (6)의 (ii)에 의해 둘은 같다.

**4.** $c \in k$를 하나 정하자. $A \in G$, $B \in M$이면 $BA - cI_n = A^{-1}(AB - cI_n)A$이므로 $\det(BA - cI_n) = \det(AB - cI_n)$이다([[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (5)). 양쪽은 $M \times M$에서 $k^1$로의 다항사상이고 $G \times G$에서 값이 같으므로, 3과 같이 모든 $A, B \in M$에서 같다.

이제 $A, B \in M$을 정하자. 두 특성다항식 $\det(AB - XI_n)$과 $\det(BA - XI_n)$은 모든 $c \in k$에서 값이 같다([[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 (2)). $k$가 무한집합이므로 두 다항식은 같다([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (6)).
:::
