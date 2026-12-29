---
written_by: Claude
status: reviewed
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "7.3절 The Poincaré–Bendixson theorem, Problem 7.13 (p.227) — 문제 '두 주기해의 궤도 사이의 해'의 2와 같은 발상(시각의 두 방향의 극한집합이 평형점이 아닌 점을 함께 품으면 주기해이다)"
added: 2026-12-29
---

:::exercise[선형 방정식의 횡단 선분과 지나는 자리]
$\mathbb{R}^2$에서 $f(x) = (x_1 - 2x_2,\ 2x_1 + x_2)$라 하자.

1. $a < b$일 때 선분 $\{(s, 1) : a \le s \le b\}$가 $x' = f(x)$의 횡단 선분이 되도록 방향을 정할 수 있는 $a$, $b$를 모두 구하라.
2. $\Sigma = \{(s, 0) : 1 \le s \le 100\}$을 방향이 $e_2$인 횡단 선분으로 볼 때, $e_1 = (1, 0)$에서 출발한 해가 $\Sigma$를 지나는 시각과 그 점을 모두 구하라.
3. 2의 결과를 횡단 선분을 지나는 차례에 관한 정리와 견주고, $\omega_f(e_1)$을 구하라.
:::

:::solution
**1.** [[transversal-segment|횡단 선분]]의 방향 $\nu$는 단위벡터이고 선분은 $J\nu$의 방향으로 놓이므로 $\nu$는 $e_2$이거나 $-e_2$이다. $\langle f(s, 1), e_2 \rangle = 2s + 1$이다. $\nu = e_2$이면 조건은 $[a, b]$의 모든 $s$에서 $0 < 2s + 1$, 곧 $-\tfrac{1}{2} < a$이다. $\nu = -e_2$이면 모든 $s$에서 $2s + 1 < 0$, 곧 $b < -\tfrac{1}{2}$이다. 따라서 답은 $-\tfrac{1}{2} < a$이거나 $b < -\tfrac{1}{2}$인 것 전부이다. $a \le -\tfrac{1}{2} \le b$이면 점 $(-\tfrac{1}{2}, 1)$에서 $f$가 선분과 나란하다.

**2.** $\langle f(s, 0), e_2 \rangle = 2s > 0$이므로 $\Sigma$는 중심이 $(\tfrac{101}{2}, 0)$, 반지름이 $\tfrac{99}{2}$인 횡단 선분이다.
$$
\varphi(t) = \exp(t)(\cos 2t, \sin 2t)
$$
로 두면 $\varphi(0) = e_1$이고, 미분하면
$$
\begin{aligned}
\varphi_1' &= \varphi_1 - 2\varphi_2, \\
\varphi_2' &= \varphi_2 + 2\varphi_1
\end{aligned}
$$
이므로 $\varphi$는 $e_1$에서 출발한 해이고 모든 실수에서 정의된다. $\varphi(t)$가 양의 $x_1$축 위에 있는 것은 정확히 $2t$가 $2\pi$의 정수배일 때, 곧 $t = k\pi$($k$는 정수)일 때이고 그 점은 $(\exp(k\pi), 0)$이다. $\exp(\pi) = 23.14\ldots$, $\exp(2\pi) = 535.4\ldots$이므로 $1 \le \exp(k\pi) \le 100$인 $k$는 $0$과 $1$뿐이다. 지나는 시각은 $0$과 $\pi$이고, 점은 $(1, 0)$과 $(\exp(\pi), 0)$이다.

**3.** $\varphi$는 $\lVert \varphi(t) \rVert = \exp(t)$이므로 단사이고, [[monotone-crossings|횡단 선분을 지나는 차례]]의 (2)의 (i)에 의해 자리는 순증가이거나 순감소이어야 한다. $\nu = e_2$에서 $J\nu = -e_1$이므로 점 $(s, 0)$의 자리는 $\tfrac{101}{2} - s$이고, 두 자리 $\tfrac{99}{2}$, $\tfrac{101}{2} - \exp(\pi)$는 순감소한다. 선분을 $x_1$축을 따라 오른쪽으로 늘이면 지나는 횟수는 늘지만 자리의 차례는 그대로이다.

$\lVert \varphi(t) \rVert = \exp(t)$는 $\infty$로 발산하므로 어떤 점 $y$에 대해서도 큰 $t$에서 $\varphi(t)$는 $y$에서 멀다. 따라서 $\omega_f(e_1) = \emptyset$이다.
:::

:::exercise[상수 하나로 없어지는 평형점]
실수 $k$에 대하여 $\mathbb{R}^2$에서 $f(x) = (x_2 - x_1^2,\ x_2 - x_1 + k)$라 하자.

1. 평형점이 없는 $k$를 모두 구하라.
2. 1의 $k$에서는 주기해가 없고, 어떤 해도 $0$ 이상인 시각에 콤팩트 집합 하나에 머물지 않음을 보여라.
3. $k = 0$이라 하자. 주기해의 궤도가 있다면 그 안쪽에는 $(0, 0)$이나 $(1, 1)$이 있음을 보여라.
:::

:::solution
**1.** $f(x) = 0$인 것은 정확히 $x_2 = x_1^2$이고 $x_1^2 - x_1 + k = 0$일 때이다. $x_1^2 - x_1 + k = (x_1 - \tfrac{1}{2})^2 + k - \tfrac{1}{4}$이므로 이런 $x_1$이 없는 것은 정확히 $k > \tfrac{1}{4}$일 때이다.

**2.** $f$의 성분은 다항식이므로 $f$는 연속미분가능하고 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다([[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)). $U = \mathbb{R}^2$이고 $\varpi(U) = \mathbb{C}$는 단일연결 영역이다. $k > \tfrac{1}{4}$이면 평형점이 없으므로 [[equilibrium-inside-a-periodic-orbit|주기해의 궤도 안쪽의 평형점]]의 (4)의 (i)과 (ii)가 두 결론을 준다.

**3.** $k = 0$이면 $x_1^2 - x_1 = 0$에서 평형점은 $(0, 0)$과 $(1, 1)$이다. 주기해의 궤도 $O$가 있으면 같은 (4)의 (i)에 의해 $\operatorname{ins}(O)$에 평형점이 있고, 그것은 둘 가운데 하나이다.

(3은 주기해가 있다고도 없다고도 말하지 않는다. 있을 때 어디를 둘러싸는지만 말한다.)
:::

:::exercise[평형점이 없는 불변인 단순 닫힌 곡선]
$U$는 $\mathbb{R}^2$의 열린집합이고 $f : U \to \mathbb{R}^2$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다고 하자.

1. $\mathcal{J} \subseteq U$가 단순 닫힌 곡선이고 $x' = f(x)$에 대하여 불변이며 평형점을 품지 않으면, $\mathcal{J}$는 주기해의 궤도임을 보여라.
2. $V : U \to \mathbb{R}$가 연속이고 모든 해를 따라 상수라 하자. $O$가 주기해의 궤도이고 공집합이 아닌 열린집합 $G \subseteq U$의 모든 점 $x$에서 $\omega_f(x) = O$이면, $V$는 $G$에서 상수임을 보여라.
3. $\mathbb{R}^2$에서 $f(x) = (x_2,\ -x_1 - x_1^3)$이라 하자. $x \ne 0$이면 $\varphi_x$는 주기해임을 보이고, 주기해의 궤도 $O$를 어떻게 잡아도, 공집합이 아닌 어떤 열린집합의 모든 점 $x$에서 $\omega_f(x) = O$가 되지는 않음을 보여라.
:::

:::solution
**1.** $x \in \mathcal{J}$를 잡는다. $\mathcal{J}$는 콤팩트하고 불변이므로 $\varphi_x$는 $\mathcal{J}$에 머문다. [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (2)에 의해 $\omega_f(x) \subseteq \mathcal{J}$이고 여기에는 평형점이 없으므로, [[poincare-bendixson-theorem|푸앵카레–벤딕손 정리]]의 (1)에 의해 $O = \omega_f(x)$는 주기해의 궤도이다. $O = \mathcal{J}$를 보이면 된다.

같은 정리의 (7)의 (i)에 의해 $O$는 단순 닫힌 곡선이고 $O \subseteq \mathcal{J}$이다. $y \in \mathcal{J} - O$가 있다고 하자. [[simple-closed-curve|단순 닫힌 곡선]]의 (1)의 (iii)에 의해 $y$에서 출발하는 $\mathcal{J}$의 매개화 $\gamma$가 있다. $\gamma^{-1}(O)$는 $0$도 $1$도 품지 않는 $[0, 1]$의 닫힌집합이므로 $0 < c < d < 1$인 어떤 $c$, $d$에 대하여 $[c, d]$에 포함된다. $A = \gamma([c, d])$는 단순 호이고 $O \subseteq A$이다. $A$는 공집합이 아닌 열린집합을 포함하지 않으므로([[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 (3)) $A$에 들지 않는 점 $p \in \operatorname{ins}(O)$와 $q \in \operatorname{outs}(O)$가 있다. $O$가 $p$와 $q$를 가르므로 [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 (5)에 의해 더 큰 콤팩트 집합 $A$도 둘을 가른다. 이것은 단순 호는 평면을 나누지 않는다의 (2)에 어긋난다. 따라서 $O = \mathcal{J}$이다.

**2.** $x \in G$이면 $t$에서의 값이 $V(\varphi_x(t))$인 함수는 값이 $V(x)$인 상수함수이다. [[omega-limit-set|ω-극한집합]]의 (7)에 의해 $\omega_f(x) = O$의 모든 점에서 $V$의 값은 $V(x)$이다. $O$의 점 $z$를 하나 정하면 $G$의 모든 $x$에서 $V(x) = V(z)$이다.

**3.** $f$의 성분은 다항식이므로 $f$는 평형점과 점근 안정의 가정을 만족한다. $V(x) = 2x_2^2 + 2x_1^2 + x_1^4$으로 두면
$$
\begin{aligned}
V_f(x) &= (4x_1 + 4x_1^3)x_2 \\
&\quad + 4x_2(-x_1 - x_1^3) = 0
\end{aligned}
$$
이므로 $V$는 제일적분이고, [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (2)에 의해 해를 따라 상수이다. 평형점은 $x_2 = 0$, $x_1(1 + x_1^2) = 0$에서 $0$뿐이다.

$x \ne 0$이고 $c = V(x) > 0$이라 하자. $K = \{z : V(z) \le c\}$는 닫혀 있고, $2\lVert z \rVert^2 \le V(z)$이므로 유계이다. $0 \le s \le 1$이면 실수 $a$, $b$에 대하여 $\bigl((1 - s)a + sb\bigr)^2 \le (1 - s)a^2 + sb^2$이고(차이는 $s(1 - s)(a - b)^2$이다), 이것을 $a$, $b$와 $a^2$, $b^2$에 차례로 쓰면 네제곱에서도 같은 부등식이 성립한다. 따라서 $V((1 - s)y + sz) \le (1 - s)V(y) + sV(z)$이고, $K$의 두 점을 잇는 선분은 $K$에 포함된다. $\{z : V(z) < c\}$는 $0$을 품는 열린집합이고, $V(z) = c$이면 $s > 1$인 모든 $s$에서 $V(sz) > c$이므로 $\partial K = \{z : V(z) = c\}$이다. [[jordan-curve-examples|단순 닫힌 곡선의 안쪽과 바깥쪽의 예]]의 (1)을 $K$를 $\mathbb{C}$로 옮긴 것에 쓰면 $\partial K$는 단순 닫힌 곡선이다. $\partial K$는 해를 따른 도함수와 제일적분의 (4)의 (ii)에 의해 불변이고 $0$을 품지 않는다. 1에 의해 $\partial K$는 주기해의 궤도이고, 푸앵카레–벤딕손 정리의 (1)에 의해 그 점 $x$에서 출발한 해도 주기해이다.

공집합이 아닌 열린집합 $G$의 모든 점 $x$에서 $\omega_f(x) = O$라 하면 2에 의해 $V$가 $G$에서 상수이다. 그런데 $G$의 $0$이 아닌 점 $z$를 잡으면 $s$가 $1$보다 조금 클 때 $sz \in G$이고 $V(sz) > V(z)$이므로 어긋난다.
:::

:::exercise[타원으로 가두어 찾는 주기해와 그 주기]
$\mathbb{R}^2$에서 $g(x) = 3 + 2x_1 - \lVert x \rVert^2$이라 하고
$$
f(x) = (-4x_2,\ x_1) + g(x)x
$$
라 하자. $V(x) = x_1^2 + 4x_2^2$으로 둔다.

1. $V_f(x) = 2g(x)V(x)$이고, 평형점은 $0$뿐임을 보여라.
2. $x \ne 0$이면 $\omega_f(x)$는 주기해의 궤도임을 보여라.
3. 모든 주기해의 가장 작은 주기는 $\pi$임을 보여라.
:::

:::solution
$f$의 성분은 다항식이므로 $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. $g(x) = 4 - \lVert x - e_1 \rVert^2$이다.

**1.** $\langle \operatorname{grad} V(x), f(x) \rangle$는
$$
\begin{aligned}
&2x_1(-4x_2 + g(x)x_1) \\
&\quad + 8x_2(x_1 + g(x)x_2) \\
&\ = 2g(x)(x_1^2 + 4x_2^2)
\end{aligned}
$$
이다. $f(x) = 0$이고 $x \ne 0$이면 $V_f(x) = 0$, $V(x) > 0$에서 $g(x) = 0$이고, 그러면 $(-4x_2, x_1) = 0$이 되어 $x = 0$이다. 이것은 어긋난다.

**2.** 두 가지를 확인한다.

- $0 < V(x) < 1$이면 $|x_1| < 1$이고
  $$
  \begin{aligned}
  \lVert x - e_1 \rVert^2 &= \lVert x \rVert^2 - 2x_1 + 1 \\
  &< 1 + 2 + 1 = 4
  \end{aligned}
  $$
  이므로 $g(x) > 0$이다.
- $V(x) > 36$이면 $\lVert x \rVert^2 \ge \tfrac{1}{4}V(x) > 9$이므로 $\lVert x - e_1 \rVert \ge \lVert x \rVert - 1 > 2$이고 $g(x) < 0$이다.

$x \ne 0$이라 하자. $0 < a < 1$, $a \le V(x)$인 $a$와 $b > 36$, $b \ge V(x)$인 $b$를 잡고 $K = \{z : a \le V(z) \le b\}$라 하자. $K$는 닫혀 있고 유계이므로 콤팩트이고, $x \in K$이며, 1에 의해 평형점을 품지 않는다. $V(z) = a$이면 $V_f(z) > 0$, $V(z) = b$이면 $V_f(z) < 0$이므로 [[trapping-region|해를 가두는 영역과 주기해]]의 (2)의 (ii)에 의해 $\omega_f(x)$는 주기해의 궤도이다.

**3.** $\varphi_x$가 주기해라 하자. $x \ne 0$이다. $x(t) = \varphi_x(t)$로 쓰고 $w(t) = x_1(t) + 2i\,x_2(t)$로 두면
$$
\begin{aligned}
w' &= (-4x_2 + gx_1) + 2i(x_1 + gx_2) \\
&= (2i + g)w
\end{aligned}
$$
이다. 여기서 $g$는 $g(x(t))$이다. $r(t) = \exp\bigl(\int_0^t g(x(s))\,ds\bigr) > 0$이라 하면 $\exp(-2it)w(t)/r(t)$의 도함수가 $0$이므로
$$
w(t) = r(t)\exp(2it)\,w(0)
$$
이다. $w(0) \ne 0$이므로, $T$가 주기이면 $r(T)\exp(2iT) = 1$이고 $\exp(2iT) = 1$, 곧 $T$는 $\pi$의 정수배이다. 따라서 $\pi$가 주기임을 보이면 된다.

$w(\pi) = r(\pi)w(0)$이므로 $x(\pi) = r(\pi)x$이다. $z = sx$($s > 0$)이면 $\langle z, Jz \rangle = 0$이므로
$$
\begin{aligned}
\langle f(z), Jz \rangle &= \langle (-4z_2, z_1), (-z_2, z_1) \rangle \\
&= 4z_2^2 + z_1^2 > 0
\end{aligned}
$$
이다. 그러므로 $x$와 $r(\pi)x$를 모두 품는 반직선 $\{sx : s > 0\}$ 위의 선분은 방향이 $Jx/\lVert x \rVert$인 [[transversal-segment|횡단 선분]]이다. $\varphi_x$는 주기해이므로 [[monotone-crossings|횡단 선분을 지나는 차례]]의 (2)의 (ii)에 의해 $x$의 궤도는 이 선분과 많아야 한 점에서 만난다. 따라서 $x(\pi) = x$이고 $\pi$는 $\varphi_x$의 주기이다.

(주기해의 궤도가 하나뿐인지는 이 풀이가 말하지 않는다. 몇 개이든 가장 작은 주기는 모두 $\pi$이다.)
:::

:::exercise[사분면에서 평형점으로 수렴하는 해]
$U = \{x \in \mathbb{R}^2 : x_1 > 0,\ x_2 > 0\}$이고
$$
f(x) = (4 - x_1 - x_1x_2,\ x_1x_2 - 2x_2)
$$
라 하자.

1. $U$에는 평형점이 하나뿐임을 보이고, 그 점이 점근 안정인지 판정하라.
2. $B(x) = 1/x_2$을 써서 $U$에 주기해가 없음을 보여라.
3. $K$가 $U$의 콤팩트 부분집합이고 $x \in U$이며, $0 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in K$라 하자. $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 1의 평형점으로 수렴함을 보여라.
:::

:::solution
$f$의 성분은 다항식이므로 $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다.

**1.** $x_2 \ne 0$이므로 $x_1x_2 - 2x_2 = 0$에서 $x_1 = 2$이고, $4 - 2 - 2x_2 = 0$에서 $x_2 = 1$이다. $p = (2, 1)$이 하나뿐인 평형점이다. 그 점의 야코비 행렬은
$$
\begin{aligned}
[Df(p)] &= \begin{pmatrix} -1 - p_2 & -p_1 \\ p_2 & p_1 - 2 \end{pmatrix} \\
&= \begin{pmatrix} -2 & -2 \\ 1 & 0 \end{pmatrix}
\end{aligned}
$$
이고 대각합은 $-2$, 행렬식은 $2$이다. [[planar-equilibrium-types|평면의 평형점의 종류]]의 (2)의 (i)에 의해 $p$는 점근 안정이다.

**2.** $B$는 $U$에서 연속미분가능하고
$$
\begin{aligned}
B(x)f_1(x) &= \frac{4 - x_1}{x_2} - x_1, \\
B(x)f_2(x) &= x_1 - 2
\end{aligned}
$$
이므로
$$
q(x) = -\frac{1}{x_2} - 1 < 0
$$
이다. $U$는 볼록한 열린집합이므로 [[bendixson-dulac-criterion|벤딕손–뒬락 판정법]]의 (3)에 의해 주기해가 없다. ($B = 1$이면 $\partial_1 f_1 + \partial_2 f_2 = x_1 - x_2 - 3$이고 이것은 $U$에서 부호를 바꾸므로 그대로는 판정할 수 없다.)

**3.** [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (1)과 (2)에 의해 $\omega_f(x)$는 정의되고 공집합이 아니며 $K$에 포함된다. $\omega_f(x)$에 평형점이 없으면 [[poincare-bendixson-theorem|푸앵카레–벤딕손 정리]]의 (1)에 의해 주기해가 있어 2에 어긋난다. 따라서 $p \in \omega_f(x)$이다. $p$는 점근 안정이므로 [[generalized-poincare-bendixson-theorem|푸앵카레–벤딕손 정리의 일반형]]의 (3)에 의해 $\varphi_x(t)$는 $p$로 수렴한다.
:::

:::exercise[두 주기해의 궤도 사이의 해]
$U$는 $\mathbb{R}^2$의 열린집합이고 $f : U \to \mathbb{R}^2$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다고 하자. $O$와 $O'$이 주기해의 궤도이고 $O' \subseteq \operatorname{ins}(O)$이며
$$
E = \bigl(\operatorname{ins}(O) \cup O\bigr) - \operatorname{ins}(O')
$$
가 $U$에 포함된다고 하자. $E$에는 평형점이 없고, $E$에 포함되는 주기해의 궤도는 $O$와 $O'$뿐이라 하자. $x \in E - (O \cup O')$이다.

1. $\omega_f(x)$와 $\omega_{-f}(x)$는 각각 $O$이거나 $O'$임을 보여라.
2. $\omega_f(x) \ne \omega_{-f}(x)$임을 보여라.
3. $\rho = \lVert x \rVert^2$으로 쓰고 $f(x) = (1 - \rho)(\rho - 4)x + Jx$라 하자. $1 < \lVert x \rVert < 2$일 때 $\omega_f(x)$와 $\omega_{-f}(x)$를 구하라.
:::

:::solution
**1.** [[poincare-bendixson-theorem|푸앵카레–벤딕손 정리]]의 (7)의 (i)에 의해 $\operatorname{ins}(O) \cap U$와 $\operatorname{ins}(O') \cap U$는 불변이고, $O$도 불변이다. 합집합과 여집합도 불변이므로([[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 (2)) $E$는 불변이다. $\operatorname{ins}(O) \cup O$는 콤팩트이고 $\operatorname{ins}(O')$은 열린집합이므로 $E$는 콤팩트이다. 따라서 $I_x = \mathbb{R}$이고 $\varphi_x$는 $E$에 머문다. $\omega_f(x)$와 $\omega_{-f}(x)$는 $E$에 포함되어 평형점을 품지 않으므로, 푸앵카레–벤딕손 정리의 (1)과 (5)에 의해 $E$에 포함되는 주기해의 궤도이다. 가정에 의해 $O$이거나 $O'$이다.

**2.** 둘이 같은 궤도 $P$라 하자. $P$는 $O$나 $O'$이고 $x \notin P$이다. $x$는 평형점이 아니고, $\varphi_x$가 주기해이면 그 궤도가 $E$에 포함되는 $O$도 $O'$도 아닌 주기해의 궤도가 되므로, [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (3)에 의해 $\varphi_x$는 단사이다.

$p \in P$를 하나 정하고 중심이 $p$인 [[transversal-segment|횡단 선분]] $\Sigma$를 잡는다(그 항목의 (2)의 (i)). $p$의 자리는 $0$이다. 같은 항목의 (5)에 의해, 얼마든지 큰 시각에 $\varphi_x$는 $\Sigma$를 $p$에 얼마든지 가까운 점에서 지난다. $\Sigma$는 (1)의 (ii)에 의해 방향을 바꾸면 $x' = -f(x)$의 횡단 선분이기도 하므로, 음수이고 절댓값이 얼마든지 큰 시각에도 그렇다. $x \notin P$이고 서로 다른 궤도는 만나지 않으므로 지나는 점은 $p$가 아니고 그 자리는 $0$이 아니다.

[[monotone-crossings|횡단 선분을 지나는 차례]]의 (2)의 (i)에 의해 지나는 시각에 자리를 대응시키는 함수는 순증가이거나 순감소이다. 순증가라 하고(순감소이면 자리의 부호를 바꾼 수로 같은 논법을 쓴다) 지나는 시각 $t_0$을 하나 잡아 그 자리를 $\alpha \ne 0$이라 하자.

- $\alpha > 0$이면 $t_0$보다 큰 지나는 시각의 자리는 모두 $\alpha$보다 크다. 얼마든지 큰 시각에 자리의 절댓값이 $\alpha$보다 작아진다는 것에 어긋난다.
- $\alpha < 0$이면 $t_0$보다 작은 지나는 시각의 자리는 모두 $\alpha$보다 작다. 음수이고 절댓값이 얼마든지 큰 시각에 자리의 절댓값이 $|\alpha|$보다 작아진다는 것에 어긋난다.

따라서 두 극한집합은 다르다.

**3.** $f$의 성분은 다항식이므로 $f$는 처음의 가정을 만족한다. $\lVert x \rVert$가 $1$이나 $2$이면 $f(x) = Jx$이므로 두 원은 $(r\cos t, r\sin t)$ 꼴의 주기해의 궤도이다. 반지름이 $2$인 것을 $O$, $1$인 것을 $O'$이라 하면 $E = \{z : 1 \le \lVert z \rVert \le 2\}$이다. $\langle f(z), Jz \rangle = \lVert z \rVert^2$이므로 $E$에는 평형점이 없다. $1 < \lVert x \rVert < 2$이면 해는 1에서 본 대로 $E$에 머물고 두 원의 점에는 닿지 않으며, 해를 따라
$$
\rho' = 2\rho(1 - \rho)(\rho - 4) > 0
$$
이므로 $\rho$는 순증가이다. 따라서 $\varphi_x$는 주기해가 아니고, 가정이 모두 성립한다. $0 \le t$이면 $\rho$의 값은 $\lVert x \rVert^2 > 1$ 이상이므로 $\omega_f(x)$에는 $O'$의 점이 없다. 1에 의해 $\omega_f(x) = O$이고, 2에 의해 $\omega_{-f}(x) = O'$이다.
:::
