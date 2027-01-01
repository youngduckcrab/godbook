---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---

:::exercise[빛꼴 직선에서 빛으로 이어진 점 찾기]
$k$가 미래 빛꼴 벡터이고 $\ell = x + \mathbb{R}k$라 하자. $p$는 $H(\ell)$에 들지 않는 점이다.

1. $p \sim_0 z$인 하나뿐인 $z \in \ell$이
   $$
   z = x + \frac{q(p - x)}{2\eta(k, p - x)}\,k
   $$
   임을 보여라.
2. $\eta(k, p - x) < 0$이면 $z \prec p$이고, $\eta(k, p - x) > 0$이면 $p \prec z$임을 보여라.
3. $n = 2$, $x = 0$, $k = (5, 3, 4)$라 하자. $p = (5, 0, 0)$일 때와 $p = (0, 3, 4)$일 때 $z$를 구하고 2를 확인하여라. $p = (0, 4, -3)$이면 어떠한가?
:::

:::solution
**1.** $p \notin H(\ell)$이므로 [[lightlike-lines-and-hyperplanes|빛꼴 직선과 빛꼴 초평면]]의 (2)에 의해 $\eta(k, p - x) \ne 0$이다. $z = x + sk$라 하면 $q(k) = 0$이므로
$$
\begin{aligned}
q(p - z) &= q((p - x) - sk) \\
&= q(p - x) - 2s\,\eta(k, p - x)
\end{aligned}
$$
이다. $p \sim_0 z$는 이것이 $0$이라는 뜻이고, 그런 $s$는 $\dfrac{q(p - x)}{2\eta(k, p - x)}$ 하나뿐이다.

**2.** $\eta(k, k) = 0$이므로 $\eta(k, p - z) = \eta(k, p - x) \ne 0$이다. 특히 $p \ne z$이고 $p - z$는 빛꼴 벡터이다. $p - z$가 미래 벡터이면 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 (1)의 (i)에 의해 $\eta(k, p - z) \le 0$이고, $p - z$가 과거 벡터이면 $z - p$가 미래 벡터이므로 $\eta(k, p - z) \ge 0$이다. 그러므로 $\eta(k, p - x) < 0$이면 $p - z$는 미래 벡터, 곧 $z \prec p$이고, $\eta(k, p - x) > 0$이면 $z - p$가 미래 벡터, 곧 $p \prec z$이다.

**3.** $p = (5, 0, 0)$이면 $q(p) = -25$, $\eta(k, p) = -25$이므로 $s = \frac12$이고 $z = (\frac52, \frac32, 2)$이다. $p - z = (\frac52, -\frac32, -2)$는 미래 빛꼴 벡터이다.

$p = (0, 3, 4)$이면 $q(p) = 25$, $\eta(k, p) = 9 + 16 = 25$이므로 이번에도 $s = \frac12$이고 $z$가 같다. $z - p = (\frac52, -\frac32, -2)$가 미래 빛꼴 벡터이므로 $p \prec z$이다.

$p = (0, 4, -3)$이면 $\eta(k, p) = 12 - 12 = 0$이므로 $p \in H(\ell)$이다. $p$는 $k$의 실수배가 아니므로 $\ell$의 점이 아니고, $\ell$의 어느 점과도 빛으로 이어지지 않는다. 실제로 모든 $s$에서 $q(p - sk) = q(p) = 25$이다.
:::

:::exercise[두 점에 모두 빛으로 이어진 점]
$x \ne y$가 $\mathbb{R}^{1+n}$의 점이고 $d = y - x$, $m = \frac12(x + y)$라 하자.

1. $z = m + w$가 $z \sim_0 x$이고 $z \sim_0 y$인 것은 정확히
   $$
   \eta(w, d) = 0, \quad q(w) = -\tfrac14q(d)
   $$
   일 때임을 보여라.
2. $x \ll y$라 하자. 1의 점 $z$는 모두 $x \prec z \prec y$를 만족하고, 그런 $z$가 적어도 하나 있음을 보여라. 곧 시간꼴로 떨어진 두 점 사이는 빛 신호 둘을 이어서 갈 수 있다.
3. $n = 2$, $x = 0$, $y = (5, 3, 0)$일 때 1의 점을 모두 구하여라.
4. $n = 1$이고 $x \ll y$이면 1의 점은 몇 개인가?
:::

:::solution
**1.** $z - x = w + \frac12d$이고 $z - y = w - \frac12d$이므로
$$
\begin{aligned}
q(z - x) &= q(w) + \eta(w, d) + \tfrac14q(d), \\
q(z - y) &= q(w) - \eta(w, d) + \tfrac14q(d)
\end{aligned}
$$
이다. 둘 다 $0$인 것은 정확히 둘의 차 $2\eta(w, d)$와 둘의 합의 반 $q(w) + \frac14q(d)$가 모두 $0$일 때이다.

**2.** $d$는 미래 시간꼴 벡터이다. 1의 $z$에서
$$
\begin{aligned}
\eta(z - x, d) &= \eta(w, d) + \tfrac12q(d) \\
&= \tfrac12q(d) < 0
\end{aligned}
$$
이므로 $z - x \ne 0$이고, $q(z - x) = 0$이므로 $z - x$는 빛꼴이다. [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 (1)의 (ii)에 의해 $z - x$는 미래 벡터이다. 곧 $x \prec z$이다. $y - z = \frac12d - w$에서도 $\eta(y - z, d) = \frac12q(d) < 0$이므로 같은 까닭으로 $z \prec y$이다.

[[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 (4)에 의해 $d^{\perp}$은 차원이 $n \ge 1$인 공간꼴 부분공간이다. $0$이 아닌 $f \in d^{\perp}$을 잡으면 $q(f) > 0$이고, $-\frac14q(d) > 0$이므로 $f$에 알맞은 양수를 곱해 $q(w) = -\frac14q(d)$인 $w$를 얻는다.

**3.** $q(d) = -25 + 9 = -16$이므로 조건은 $\eta(w, d) = 0$, $q(w) = 4$이다. $f_1 = \frac14(3, 5, 0)$과 $f_2 = (0, 0, 1)$은 $d$와 직교하고, 서로 직교하며, $q$의 값이 $1$이다. $d^{\perp}$은 2차원이므로 $w = bf_1 + cf_2$로 쓰면 조건은 $b^2 + c^2 = 4$이다. 구하는 점은
$$
\begin{gathered}
\bigl(\tfrac52, \tfrac32, 0\bigr) + bf_1 + cf_2, \\
b^2 + c^2 = 4
\end{gathered}
$$
이다. 4-속도가 $\frac14d$인 관찰자에게 이 점들은 모두 동시이고, $m$에서 공간 거리가 $2$인 원을 이룬다.

**4.** $d^{\perp}$은 1차원이다. 그 영이 아닌 벡터 $f$의 실수배 $cf$에서 $c^2q(f) = -\frac14q(d)$인 $c$는 부호만 다른 둘이다. 그러므로 점은 둘이다.
:::

:::exercise[상계 가운데 가장 작은 것]
부분순서 $\preceq$에서, $x \preceq c$이고 $y \preceq c$인 점 $c$를 $x$, $y$의 상계라 하자. 상계 $c$가 모든 상계 $c'$에 대하여 $c \preceq c'$이면 $c$를 최소 상계라 하자.

1. $n = 1$이면 어느 두 점 $x$, $y$에도 최소 상계가 있음을 빛꼴 좌표로 보여라.
2. $n = 1$이면 닫힌 겹원뿔 둘의 교집합은 공집합이거나 다시 닫힌 겹원뿔임을 보여라.
3. $n = 2$이고 $x = (0, -3, 0)$, $y = (0, 3, 0)$이라 하자. $(3, 0, 0)$과 $(5, 0, 4)$가 상계임을 보이고, 이것을 써서 $x$, $y$에는 최소 상계가 없음을 보여라.
:::

:::solution
**1.** [[causal-automorphisms-in-two-dimensions|공간이 1차원일 때의 인과 동형]]의 (1)의 (i)에 의해 $c$가 상계인 것은 정확히 $s(c)$가 $s(x)$와 $s(y)$ 이상이고 $t(c)$가 $t(x)$와 $t(y)$ 이상일 때이다. 빛꼴 좌표가 $s(x)$, $s(y)$ 가운데 작지 않은 것과 $t(x)$, $t(y)$ 가운데 작지 않은 것인 점 $c$가 꼭 하나 있다. $c$는 상계이고, 상계 $c'$은 모두 $s(c) \le s(c')$, $t(c) \le t(c')$을 만족하므로 $c \preceq c'$이다.

**2.** 두 겹원뿔을 $[x, y]$, $[x', y']$이라 하자. $z$가 둘 다에 드는 것은 정확히 $z$가 $x$, $x'$의 상계이고 $z \preceq y$, $z \preceq y'$일 때이다. $a$를 $x$, $x'$의 최소 상계라 하고, $b$를 빛꼴 좌표가 $s(y)$, $s(y')$ 가운데 크지 않은 것과 $t(y)$, $t(y')$ 가운데 크지 않은 것인 점이라 하자. 1에서와 같은 까닭으로 $z \preceq y$이고 $z \preceq y'$인 것은 정확히 $z \preceq b$일 때이다. 따라서 교집합은 $a \preceq z$이고 $z \preceq b$인 점 전체, 곧 $[a, b]$이다. [[order-intervals-in-minkowski-space|겹원뿔과 보통 위상]]의 (1)에 의해 $a \preceq b$가 아니면 이것은 공집합이다.

**3.** [[causal-order|인과 순서와 시간 순서]]의 (1)을 쓴다. $(3, 0, 0)$까지는 시간 성분의 차가 $3$이고 공간의 거리도 둘 다 $3$이다. $(5, 0, 4)$까지는 시간 성분의 차가 $5$이고 공간의 거리는 둘 다 $\sqrt{9 + 16} = 5$이다. 그러므로 둘 다 상계이다.

최소 상계 $c = (c_0, \mathbf{c})$가 있다고 하자. 두 점에서 $\mathbf{c}$까지의 거리는 저마다 $c_0$ 이하이고, 삼각부등식에 의해 두 거리의 합은 $6$ 이상이므로 $c_0 \ge 3$이다. 또 $c \preceq (3, 0, 0)$이므로 $\lVert \mathbf{c} \rVert \le 3 - c_0 \le 0$이다. 따라서 $c_0 = 3$이고 $\mathbf{c} = 0$, 곧 $c = (3, 0, 0)$이다. 그런데 $(5, 0, 4) - (3, 0, 0) = (2, 0, 4)$이고 $4 > 2$이므로 $c \preceq (5, 0, 4)$가 아니다. 이것은 $c$가 최소 상계라는 데에 어긋난다.
:::

:::exercise[두 축만 섞는 행렬]
$a$, $b$, $c$가 실수라 하자.

1. $n = 2$이고
   $$
   A = \begin{pmatrix} a & b & 0 \\ b & a & 0 \\ 0 & 0 & c \end{pmatrix}
   $$
   일 때, $f(x) = Ax$가 전단사이고 $\sim_0$을 두 방향으로 지키는 것은 정확히 $a^2 - b^2 = c^2$이고 $c \ne 0$일 때임을 보여라.
2. 1의 조건이 성립할 때 $f$가 $\preceq$를 두 방향으로 지키는 것은 정확히 $a > 0$일 때임을 보여라.
3. $n = 1$이고 $B = \begin{pmatrix} a & b \\ b & a \end{pmatrix}$일 때, $g(x) = Bx$가 전단사이고 $\sim_0$을 두 방향으로 지키는 것은 정확히 $a^2 \ne b^2$일 때임을 보여라. $\preceq$를 두 방향으로 지키는 것은 언제인가?
:::

:::solution
**1.** 먼저
$$
\begin{aligned}
q(Ax) &= -(ax_0 + bx_1)^2 \\
&\quad + (bx_0 + ax_1)^2 + c^2x_2^2 \\
&= (a^2 - b^2)(-x_0^2 + x_1^2) \\
&\quad + c^2x_2^2
\end{aligned}
$$
이다.

$f$가 전단사이고 $\sim_0$을 두 방향으로 지킨다고 하자. [[alexandrov-zeeman-theorem|알렉산드로프–제이만 정리]]의 (1)에 의해 $f(x) = \lambda\Lambda x + v$인 $\lambda > 0$, $\Lambda \in \operatorname{O}(1, 2)$, $v$가 있다. $f(0) = 0$이므로 $v = 0$이고 $q(Ax) = \lambda^2q(x)$이다. $x = e_0$과 $x = e_2$를 넣으면 $a^2 - b^2 = \lambda^2 = c^2$이고 $c \ne 0$이다.

거꾸로 $a^2 - b^2 = c^2$이고 $c \ne 0$이라 하자. 모든 $x$에서 $q(Ax) = c^2q(x)$이므로 $\Lambda = \frac{1}{|c|}A$는 $q$를 보존하고, [[minkowski-form|민코프스키 공간]]의 (3)에 의해 $\eta$도 보존한다. 곧 $\Lambda \in \operatorname{O}(1, 2)$이다. $A = |c|\Lambda$이므로 [[causal-order|인과 순서와 시간 순서]]의 (4)에 의해 $f$는 전단사이고 $\sim_0$을 두 방향으로 지킨다.

**2.** 인과 순서와 시간 순서의 (4)에 의해, $\Lambda \in \operatorname{O}^{+}(1, 2)$이면 $f$는 $\preceq$를 두 방향으로 지키고, 아니면 $\preceq$를 뒤집는다. 뒤집으면서 지킬 수는 없다. $0 \preceq e_0$이지만 $e_0 \preceq 0$은 아니기 때문이다. $\Lambda$가 시간 방향을 지키는 것은 정확히 $\Lambda e_0 = \frac{1}{|c|}(a, b, 0)$의 시간 성분이 양수, 곧 $a > 0$일 때이다([[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]).

**3.** 빛꼴 좌표로 쓰면
$$
\begin{aligned}
s(Bx) &= (a + b)\,s(x), \\
t(Bx) &= (a - b)\,t(x)
\end{aligned}
$$
이다. $a^2 \ne b^2$이면 $a + b$와 $a - b$가 모두 $0$이 아니므로 둘 다 $\mathbb{R}$의 전단사를 주고, [[causal-automorphisms-in-two-dimensions|공간이 1차원일 때의 인과 동형]]의 (2)에 의해 $g$는 $\sim_0$을 두 방향으로 지키는 전단사이다. $a^2 = b^2$이면 $\det B = 0$이므로 $g$는 전단사가 아니다.

$a + b > 0$이고 $a - b > 0$이면 같은 항목의 (3)에 의해 $g$는 $\preceq$를 두 방향으로 지킨다. 거꾸로 $g$가 전단사이고 $\preceq$를 두 방향으로 지킨다고 하자. 빛꼴 좌표가 $(1, 0)$인 점과 $(0, 1)$인 점은 $0$보다 $\preceq$로 뒤에 있으므로 그 상도 $0$보다 뒤에 있다. 같은 항목의 (1)의 (i)에 의해 $a + b \ge 0$이고 $a - b \ge 0$이며, $a^2 \ne b^2$이므로 둘 다 양수이다. 그러므로 조건은 $a > |b|$이다.

$n = 1$에서는 $a^2 - b^2$이 음수여도 $\sim_0$이 지켜진다. $n = 2$에서는 남은 축의 $c^2$이 이것을 막는다.
:::

:::exercise[순서를 지키면 관찰자가 관찰자로 간다]
1. $n \ge 2$이고 전단사 $f : \mathbb{R}^{1+n} \to \mathbb{R}^{1+n}$이 $\preceq$를 두 방향으로 지킨다고 하자. $f$가 관성 관찰자의 세계선을 관성 관찰자의 세계선으로 보내고, 두 관찰자의 상대속력을 바꾸지 않음을 보여라.
2. 1에서 모든 관찰자에게 공통인 수 $\lambda > 0$이 있어, 한 관찰자의 세계선에서 고유시간이 $T$만큼 떨어진 두 점은 $f$로 보낸 뒤에는 $\lambda T$만큼 떨어져 있음을 보여라.
3. $n = 1$이라 하고, 실수 $b$에서 $h(b)$를 $b \ge 0$이면 $2b$, $b < 0$이면 $b$로 정하자. $s(f(x)) = h(s(x))$이고 $t(f(x)) = t(x)$인 $f$는 $\preceq$를 두 방향으로 지키지만 표준 관찰자의 세계선을 어느 관찰자의 세계선으로도 보내지 않음을 보여라.
:::

:::solution
**1.** [[alexandrov-zeeman-theorem|알렉산드로프–제이만 정리]]의 (2)에 의해 $f(x) = \lambda\Lambda x + a$인 $\lambda > 0$, $\Lambda \in \operatorname{O}^{+}(1, n)$, $a$가 있다. 관찰자 $(p, u)$의 세계선의 점 $p + \tau u$는
$$
f(p + \tau u) = f(p) + \lambda\tau\,\Lambda u
$$
로 간다. $\Lambda$는 $q$를 보존하고 시간 방향을 지키므로 $\Lambda u$는 4-속도이다. $\tau$가 실수 전체를 지나면 $\lambda\tau$도 그러므로, 세계선의 상은 관찰자 $(f(p), \Lambda u)$의 세계선이다.

4-속도가 $u$, $u'$인 두 관찰자는 4-속도가 $\Lambda u$, $\Lambda u'$인 관찰자로 가고, [[relative-velocity|상대속도]]의 (4)에 의해 상대속력은 그대로이다.

**2.** $p + \tau_1u$와 $p + \tau_2u$의 상의 차는 $\lambda(\tau_2 - \tau_1)\Lambda u$이다. 새 세계선에서 고유시간은 4-속도 $\Lambda u$의 계수로 재므로 $|\tau_2 - \tau_1| = T$이면 상에서는 $\lambda T$이다. $\lambda$는 $f$로 정해지고 관찰자와 상관없다.

**3.** $h$는 $\mathbb{R}$에서 $\mathbb{R}$로 가는 순증가인 전단사이므로 [[causal-automorphisms-in-two-dimensions|공간이 1차원일 때의 인과 동형]]의 (3)에 의해 $f$는 $\preceq$를 두 방향으로 지킨다. 표준 관찰자의 세계선의 점 $\tau e_0$은 빛꼴 좌표가 $s = t = \tau$이므로
$$
f(\tau e_0) = \begin{cases} \bigl(\tfrac32\tau, \tfrac12\tau\bigr) & (\tau \ge 0) \\[4pt] (\tau, 0) & (\tau < 0) \end{cases}
$$
이다. 상은 $(-1, 0)$, $(0, 0)$, $(3, 1)$을 포함하는데 이 세 점은 한 직선 위에 있지 않다. 관찰자의 세계선은 직선이므로 상은 어느 관찰자의 세계선도 아니다.
:::

:::exercise[거듭하면 제자리로 돌아오는 변환]
$m$이 자연수라 하고, $f^m$은 $f$를 $m$번 합성한 것이라 하자.

1. $n \ge 2$이고 전단사 $f : \mathbb{R}^{1+n} \to \mathbb{R}^{1+n}$이 $\sim_0$을 두 방향으로 지키며 $f^m$이 항등사상이라 하자. 모든 $x$, $y$에서 $q(f(y) - f(x)) = q(y - x)$임을 보여라.
2. $n = 1$이면 그렇지 않음을 보여라. 곧 $\preceq$를 두 방향으로 지키고 $f^2$이 항등사상이지만 $q(f(y) - f(x)) \ne q(y - x)$인 $x$, $y$가 있는 전단사 $f$를 하나 찾아라.
:::

:::solution
**1.** [[alexandrov-zeeman-theorem|알렉산드로프–제이만 정리]]의 (1)에 의해 $f(x) = \lambda\Lambda x + a$인 $\lambda > 0$, $\Lambda \in \operatorname{O}(1, n)$, $a$가 있다. 그러므로 모든 $x$, $y$에서
$$
\begin{aligned}
q(f(y) - f(x)) &= q(\lambda\Lambda(y - x)) \\
&= \lambda^2q(y - x)
\end{aligned}
$$
이다. 이것을 $m$번 쓰면 $q(f^m(y) - f^m(x)) = \lambda^{2m}q(y - x)$이다. $f^m$이 항등사상이므로 $x = 0$, $y = e_0$을 넣으면 $-1 = -\lambda^{2m}$이다. $\lambda > 0$이고 $\lambda^{2m} = 1$이므로 $\lambda = 1$이고, 위의 식이 결론이다.

**2.** 실수 $b$에서 $h(b)$를 $b \ge 0$이면 $2b$, $b < 0$이면 $b$로 정한다. $h$는 $\mathbb{R}$의 순증가인 전단사이고, 역함수 $h^{-1}$은 $b \ge 0$에서 $\frac12b$, $b < 0$에서 $b$이며 이것도 순증가이다.
$$
\begin{aligned}
s(f(x)) &= h(t(x)), \\
t(f(x)) &= h^{-1}(s(x))
\end{aligned}
$$
로 $f$를 정한다. 빛꼴 좌표가 점을 꼭 하나 정하므로 $f$가 정해진다. 그리고
$$
\begin{aligned}
s(f(f(x))) &= h(t(f(x))) \\
&= h(h^{-1}(s(x))) = s(x), \\
t(f(f(x))) &= h^{-1}(s(f(x))) \\
&= h^{-1}(h(t(x))) = t(x)
\end{aligned}
$$
이므로 $f^2$은 항등사상이다. 특히 $f$는 전단사이다. [[causal-automorphisms-in-two-dimensions|공간이 1차원일 때의 인과 동형]]의 (3)에 의해 $f$는 $\preceq$를 두 방향으로 지킨다.

같은 항목의 (1)에 의해 $q(x) = -s(x)t(x)$이다. $x = 0$이고 $y$가 빛꼴 좌표 $(-1, 1)$인 점이라 하자. $f(0) = 0$이고 $f(y)$의 빛꼴 좌표는 $(h(1), h^{-1}(-1)) = (2, -1)$이다. 그러므로 $q(y - x) = 1$이지만 $q(f(y) - f(x)) = 2$이다.
:::

:::exercise[한 방향의 공간에서도 아핀이면 같다]
$n = 1$이라 하자.

1. 전단사 $f$가 $\preceq$를 두 방향으로 지키고, 어떤 $2 \times 2$ 행렬 $A$와 벡터 $a$가 있어 모든 $x$에서 $f(x) = Ax + a$라 하자. $f(x) = \lambda\Lambda x + a$인 실수 $\lambda > 0$과 $\Lambda \in \operatorname{O}^{+}(1, 1)$이 있음을 보여라.
2. $s(f(x)) = 4s(x)$이고 $t(f(x)) = t(x)$일 때 $\lambda$와 $\Lambda$를 구하여라.
:::

:::solution
**1.** $f(x) - a = Ax$를 $f$로 바꾸어도 가정과 결론이 그대로이므로 $a = 0$이라 하자. [[causal-automorphisms-in-two-dimensions|공간이 1차원일 때의 인과 동형]]의 (3)에 의해 순증가인 전단사 $h_1$, $h_2$가 있어 $f$는 그 항목의 (2)의 (가)나 (나)의 꼴이다.

(가)라 하자. 실수 $b$에 대하여 빛꼴 좌표가 $(b, 0)$인 점은 $b(\frac12, \frac12)$이다. $f$가 선형이므로 $h_1(b) = s(f(b(\frac12, \frac12)))$은 $b$의 일차식 $\alpha b$이다. 빛꼴 좌표가 $(0, b)$인 점 $b(\frac12, -\frac12)$을 쓰면 $h_2(b) = \beta b$인 $\beta$도 있다. 둘 다 순증가이므로 $\alpha, \beta > 0$이다. 그러면 같은 항목의 (1)에 의해
$$
\begin{aligned}
q(Ax) &= -s(Ax)\,t(Ax) \\
&= -\alpha\beta\,s(x)\,t(x) \\
&= \alpha\beta\,q(x)
\end{aligned}
$$
이다. $\lambda = \sqrt{\alpha\beta}$, $\Lambda = \lambda^{-1}A$로 두면 $\Lambda$는 $q$를 보존하므로 [[minkowski-form|민코프스키 공간]]의 (3)에 의해 $\Lambda \in \operatorname{O}(1, 1)$이다. $e_0$의 빛꼴 좌표는 $(1, 1)$이므로 $\Lambda e_0$의 빛꼴 좌표는 $\lambda^{-1}(\alpha, \beta)$이고, 시간 성분은 그 합의 반이므로 양수이다. 곧 $\Lambda \in \operatorname{O}^{+}(1, 1)$이다.

(나)라 하자. 공간을 뒤집는 $S = \operatorname{diag}(1, -1)$은 $s$와 $t$를 맞바꾸고 $\operatorname{O}^{+}(1, 1)$의 원소이다. $x$에서의 값이 $f(Sx)$인 사상은 (가)의 꼴이고 선형이므로, 위에 의해 $f(Sx) = \lambda\Lambda x$인 $\lambda > 0$과 $\Lambda \in \operatorname{O}^{+}(1, 1)$이 있다. $S^2 = I_2$이므로 $f(x) = \lambda\Lambda Sx$이고 $\Lambda S \in \operatorname{O}^{+}(1, 1)$이다.

**2.** $\alpha = 4$, $\beta = 1$이므로 $\lambda = 2$이다. $\Lambda$는 $s$를 $2s$로, $t$를 $\frac12t$로 보낸다. $e_0$의 상은 빛꼴 좌표가 $(2, \frac12)$인 점 $(\frac54, \frac34)$이고, 빛꼴 좌표가 $(1, -1)$인 $e_1$의 상은 $(2, -\frac12)$인 점 $(\frac34, \frac54)$이다. 그러므로
$$
\Lambda = \begin{pmatrix} \frac54 & \frac34 \\[4pt] \frac34 & \frac54 \end{pmatrix}
$$
이다. 이것은 속도 $\frac35$의 부스트이다.
:::
