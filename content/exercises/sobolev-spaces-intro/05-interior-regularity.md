---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[꺾임과 뜀을 차분몫으로 가려 보기]
$\Omega = (-1, 1)$, $V = (-\frac12, \frac12)$이고 $0 < h < \frac12$이다. $f(t) = |t|$이고, $g$는 $t < 0$에서 $0$, $t \ge 0$에서 $1$인 함수이다. $V$ 위의 차분몫을 생각한다.

1. $\lVert \Delta_{h,1}(J_\Omega f) \rVert^2 = 1 - \frac{2h}{3}$임을 보여라.
2. $\lVert \Delta_{h,1}(J_\Omega g) \rVert$를 구하고, $J_\Omega g$의 약한 도함수가 없음을 보여라.
3. 차분몫의 크기만 보고 $J_\Omega f$의 약한 도함수가 있음을 보여라.
:::

:::solution
$F$가 $f$나 $g$일 때 $\Delta_{h,1}(J_\Omega F)$는 $t \in V$에서의 값이 $h^{-1}(F(t + h) - F(t))$인 함수가 주는 원소이다.

**1.** $f$의 차분몫의 값은 $t \ge 0$이면 $1$, $t \le -h$이면 $-1$이고, $-h < t < 0$이면 $h^{-1}((t + h) + t) = 1 + \frac{2t}{h}$이다. $-\frac12 < -h$이므로
$$
\begin{aligned}
&\lVert \Delta_{h,1}(J_\Omega f) \rVert^2 \\
&\ = \frac12 + \Bigl(\frac12 - h\Bigr) \\
&\quad + \int_{-h}^{0}\Bigl(1 + \frac{2t}{h}\Bigr)^2dt
\end{aligned}
$$
이다. $s = 1 + \frac{2t}{h}$로 바꾸면 마지막 적분은 $\frac h2\int_{-1}^{1}s^2\,ds = \frac h3$이다. 따라서 합은 $1 - h + \frac h3 = 1 - \frac{2h}{3}$이다.

**2.** $g$의 차분몫의 값은 $-h \le t < 0$이면 $\frac1h$이고 $V$의 다른 점에서는 $0$이다. 그러므로 $\lVert \Delta_{h,1}(J_\Omega g) \rVert^2 = h \cdot h^{-2} = h^{-1}$이고 노름은 $h^{-1/2}$이다.

$\mathsf{D}_1(J_\Omega g)$가 있다고 하자. $x \in V$이고 $0 \le t \le 1$이면 $-\frac12 < x + th < 1$이므로 [[difference-quotients-and-interior-regularity|차분몫과 안쪽 정칙성]]의 (1)에 의해 $0 < h < \frac12$인 모든 $h$에서 $h^{-1/2} \le \lVert \mathsf{D}_1(J_\Omega g) \rVert$이다. $h$를 $0$으로 보내면 왼쪽이 한없이 커지므로 모순이다.

**3.** $W$가 열린집합이고 그 폐포가 $\Omega$에 포함되는 콤팩트 집합이라 하자. $\overline{W} \subseteq [-r, r]$인 $0 < r < 1$이 있으므로 $\delta = 1 - r$로 두면 $0 < |h| < \delta$일 때 $W + h \subseteq \Omega$이다. 모든 $t$에서 $\bigl||t + h| - |t|\bigr| \le |h|$이므로 $W$ 위의 차분몫을 주는 함수의 절댓값은 $1$ 이하이고, 길이가 $2$인 구간 안에서 적분하므로 $\lVert \Delta_{h,1}(J_\Omega f) \rVert \le \sqrt2$이다. $\sqrt2$는 $W$에 따르지 않는다. 그러므로 차분몫과 안쪽 정칙성의 (2)에 의해 $\mathsf{D}_1(J_\Omega f)$가 있다.
:::

:::exercise[제곱의 적분이 자라는 빠르기와 조화함수]
$h$는 $\mathbb{R}^n$ 위의 조화함수이고, 실수 $C \ge 0$과 $\beta \ge 0$이 있어 $1$ 이상인 모든 실수 $r$에서
$$
\int_{B(0,r)}h^2 \le C\,r^\beta
$$
이라 하자.

1. $\beta < n + 2$이면 $h$는 상수함수임을 보여라.
2. $\beta = n + 2$이면 1의 결론이 성립하지 않을 수 있음을 보여라.
:::

:::solution
**1.** $x \in \mathbb{R}^n$과 $j$를 고정하고 $r \ge 1 + \lVert x \rVert$라 하자. $\lVert y - x \rVert < r$이면 $\lVert y \rVert < 2r$이므로 $B(x, r) \subseteq B(0, 2r)$이고
$$
\lVert h \rVert_{B(x,r)} \le \bigl(C(2r)^\beta\bigr)^{1/2}
$$
이다. 특히 $h \in \mathcal{R}^2(B(x, r))$이다. [[interior-estimates-for-harmonic-functions|조화함수의 안쪽 어림]]의 (1)을 한 번 미분한 것에 쓰면, $n$과 $j$만으로 정해지는 실수 $C'$이 있어
$$
\begin{aligned}
|\partial_jh(x)| &\le C'r^{-n/2 - 1}\,\lVert h \rVert_{B(x,r)} \\
&\le C'(2^\beta C)^{1/2}\,r^{(\beta - n - 2)/2}
\end{aligned}
$$
이다. 지수 $\frac12(\beta - n - 2)$가 음수이므로 $r$를 한없이 크게 하면 오른쪽은 $0$으로 간다. 따라서 $\partial_jh(x) = 0$이다. $x$와 $j$는 아무 것이나 되고 $\mathbb{R}^n$은 연결이므로 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (4)에 의해 $h$는 상수함수이다.

**2.** $h(x) = x_1$은 $\mathbb{R}^n$ 위의 조화함수이고 상수함수가 아니다. $x = ry$로 바꾸면([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (3)과 (5))
$$
\int_{B(0,r)}x_1^2\,dx = r^{n+2}\int_{B(0,1)}y_1^2\,dy
$$
이므로, $C = \int_{B(0,1)}y_1^2\,dy$로 두면 모든 $r \ge 1$에서 가정이 $\beta = n + 2$로 성립한다.
:::

:::exercise[오른쪽이 다항식인 방정식을 미분 없이 적기]
$\Omega$는 $\mathbb{R}^n$의 유계 열린집합이고, $u \in \mathbf{L}^2(\Omega)$가 모든 $\varphi \in C_c^\infty(\Omega)$에서
$$
\langle u, J_\Omega(\operatorname{lap}\varphi) \rangle = -\int_\Omega x_1\varphi(x)\,dx
$$
를 만족한다고 하자. $u$에 약한 도함수가 있다는 가정은 두지 않는다.

1. $\Omega$ 위의 조화함수 $h \in \mathcal{R}^2(\Omega)$가 있어 $u$는 $x$에서의 값이 $h(x) - \frac{x_1^3}{6}$인 함수가 주는 원소임을 보여라.
2. $n = 2$이고 $\Omega = B(0, 1)$이며 $u \in \mathbf{H}^1_0(\Omega)$라 하자. $u$를 주는 연속함수와 그때의 $h$를 구하라.
:::

:::solution
**1.** $w(x) = -\frac{x_1^3}{6}$으로 두면 $w$는 매끄럽고 $\operatorname{lap}w = -x_1$이다. $\Omega$가 유계이므로 $w \in \mathcal{R}^2(\Omega)$이다. $\varphi \in C_c^\infty(\Omega)$라 하자. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)를 벡터장 $\operatorname{grad}w$와 $\varphi$에 쓰면
$$
\int_\Omega\varphi\operatorname{lap}w = -\int_\Omega\langle \operatorname{grad}\varphi, \operatorname{grad}w \rangle
$$
이다. 또 $j$마다 $j$번째 성분이 $w$이고 나머지 성분이 $0$인 벡터장과 $\partial_j\varphi \in C_c^\infty(\Omega)$에 쓰면 $\int_\Omega\partial_j\varphi\,\partial_jw = -\int_\Omega w\,\partial_j\partial_j\varphi$이고, $j$에 대하여 더하면
$$
\int_\Omega\langle \operatorname{grad}\varphi, \operatorname{grad}w \rangle = -\int_\Omega w\operatorname{lap}\varphi
$$
이다. 두 식에서
$$
\begin{aligned}
\langle J_\Omega w, J_\Omega(\operatorname{lap}\varphi) \rangle &= \int_\Omega\varphi\operatorname{lap}w \\
&= -\int_\Omega x_1\varphi(x)\,dx
\end{aligned}
$$
이다. 따라서 모든 $\varphi \in C_c^\infty(\Omega)$에서 $\langle u - J_\Omega w, J_\Omega(\operatorname{lap}\varphi) \rangle = 0$이고, [[weyl-lemma|바일의 보조정리]]의 (3)의 (i)에 의해 $u - J_\Omega w = J_\Omega h$인 조화함수 $h \in \mathcal{R}^2(\Omega)$가 있다. 곧 $u = J_\Omega(h + w)$이다.

**2.** $U(x) = \frac18(1 - \lVert x \rVert^2)x_1$로 두자. $\partial_1\partial_1$과 $\partial_2\partial_2$를 $\lVert x \rVert^2x_1 = x_1^3 + x_1x_2^2$에 쓰면 $6x_1$과 $2x_1$이므로 $\operatorname{lap}U = -x_1$이다. $U$는 닫힌 원판에서 연속이고 경계에서 $0$이며 편도함수가 유계이므로 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $J_\Omega U \in \mathbf{H}^1_0(\Omega)$이다.

1에서 $w$에 한 셈은 두 번 연속미분가능한 유계 함수이면 통하므로 $J_\Omega U$도 $u$와 같은 식을 만족한다. 그러므로 $z = u - J_\Omega U \in \mathbf{H}^1_0(\Omega)$는 모든 $\varphi \in C_c^\infty(\Omega)$에서 $\langle z, J_\Omega(\operatorname{lap}\varphi) \rangle = 0$을 만족한다. 바일의 보조정리의 (5)에 의해 이것은 $z$가 $-\operatorname{lap}z = 0$을 약한 꼴로 만족한다는 말이고, 디리클레 문제의 약한 해는 하나뿐이므로([[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (2)) $z = 0$이다. 곧 $u = J_\Omega U$이고
$$
\begin{aligned}
h(x) &= U(x) + \frac{x_1^3}{6} \\
&= \frac{x_1}{8} + \frac{x_1^3 - 3x_1x_2^2}{24}
\end{aligned}
$$
이다. $\operatorname{lap}(x_1^3 - 3x_1x_2^2) = 6x_1 - 6x_1 = 0$이므로 $h$는 실제로 조화함수이다.
:::

:::exercise[한쪽으로만 누른 막의 모양]
1. $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 연결 열린집합이고 경계의 모든 점에서 바깥 공 조건을 만족한다고 하자. $f_0 : \Omega \to \mathbb{R}$는 매끄럽고 유계이며 $f_0 \ge 0$이고, $f_0(q) > 0$인 점 $q \in \Omega$가 있다. 연속함수 $U : \overline{\Omega} \to \mathbb{R}$가 $\Omega$에서 두 번 연속미분가능하고 $-\operatorname{lap}U = f_0$이며 $\partial\Omega$에서 $0$이라 하자. 이런 $U$가 정확히 하나 있고, $\Omega$의 모든 점에서 $U > 0$임을 보여라.
2. $\Omega = (-1, 1)$에서 $U(t) = (1 - t^2)(1 + 3t^2)$을 살펴, $\Omega$의 모든 점에서 $U > 0$이라고 해서 $f_0 \ge 0$인 것은 아님을 보여라.
:::

:::solution
**1.** 경계값을 주는 함수를 $0$으로 잡으면 [[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (2)의 (다)에 의해 $U$가 정확히 하나 있다.

$\overline{\Omega}$는 공집합이 아닌 콤팩트 집합이므로 $U$는 $\overline{\Omega}$의 어떤 점 $x_0$에서 최솟값 $m$을 갖는다. $m < 0$이라 하자. 경계에서 $U = 0$이므로 $x_0 \in \Omega$이다. $\Omega$에서 $\operatorname{lap}U = -f_0 \le 0$이고 $\Omega$는 연결이므로 [[weighted-means-of-superharmonic-functions|무게를 준 평균과 강한 최소 원리]]의 (2)에 의해 $U$는 $\Omega$에서 상수 $m$이다. 그러면 $q$에서 $f_0(q) = -\operatorname{lap}U(q) = 0$이 되어 가정에 어긋난다. 따라서 $m \ge 0$이고 $\Omega$에서 $U \ge 0$이다.

이제 그 항목의 (3)에 의해 $\Omega$의 모든 점에서 $U = 0$이거나 $\Omega$의 모든 점에서 $U > 0$이다. 앞의 경우에는 다시 $f_0(q) = 0$이 되므로 뒤의 경우이다.

**2.** $-1 < t < 1$이면 $1 - t^2 > 0$이고 $1 + 3t^2 > 0$이므로 $U(t) > 0$이고, $U(-1) = U(1) = 0$이다. $U(t) = 1 + 2t^2 - 3t^4$이므로
$$
f_0(t) = -U''(t) = 36t^2 - 4
$$
이고, 이것은 매끄럽고 유계이지만 $f_0(0) = -4 < 0$이다.
:::

:::exercise[한 점에서 꺾인 정도와 두 번째 약한 도함수]
$\Omega = (-1, 1)$이고 $\beta > 1$이다. $f_\beta(t) = |t|^\beta$로 두자. $f_\beta$는 $\Omega$에서 연속미분가능하고, $f_\beta'(0) = 0$이며 $t \ne 0$에서 $f_\beta'(t) = \beta t|t|^{\beta - 2}$이다.

1. $\beta > \frac32$이면 $J_\Omega f_\beta \in \mathbf{H}^2(\Omega)$임을 보이고 $\lVert \mathsf{D}_1\mathsf{D}_1J_\Omega f_\beta \rVert^2$을 구하라.
2. $1 < \beta \le \frac32$이면 $J_\Omega f_\beta \in \mathbf{H}^1(\Omega)$이지만 $J_\Omega f_\beta \notin \mathbf{H}^2_{\mathrm{loc}}(\Omega)$임을 보여라.
3. $k$번 연속미분가능한 $f \in \mathcal{R}^2(\Omega)$가 주는 원소가 $\mathbf{H}^{k+1}_{\mathrm{loc}}(\Omega)$의 원소라고 말할 수 있는가? $k = 1$에서 답하라.
:::

:::solution
$t \ne 0$에서 $w(t) = \beta(\beta - 1)|t|^{\beta - 2}$으로 두자. $t \ne 0$이면 $f_\beta''(t) = w(t)$이다.

**1.** $f_\beta$와 $f_\beta'$은 유계인 연속함수이므로 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)에 의해 $\mathsf{D}_1J_\Omega f_\beta = J_\Omega f_\beta'$이다. $2\beta - 4 > -1$이므로
$$
\begin{aligned}
&\int_{\Omega - \{0\}}w^2 \\
&\quad = 2\beta^2(\beta - 1)^2\int_0^1t^{2\beta - 4}\,dt \\
&\quad = \frac{2\beta^2(\beta - 1)^2}{2\beta - 3}
\end{aligned}
$$
이다([[integral-on-an-open-set|열린집합 위의 적분]]의 (9)의 (ii)). 따라서 $w \in \mathcal{R}^2(\Omega - \{0\})$이고 $w$는 $\mathbf{L}^2(\Omega)$의 원소 $J_\Omega w$를 준다. $\beta - 1 > 0$이어서 $f_\beta'$은 $0$에서도 연속이므로, $0$의 양쪽에서 적분하여 이으면 $-1 \le t \le 1$에서
$$
\begin{aligned}
f_\beta'(t) &= -\beta + \int_{-1}^{t}w(s)\,ds \\
&= -\beta + \langle J_\Omega w, J_\Omega\chi_{(-1,t)} \rangle
\end{aligned}
$$
이다. 여기서 $f_\beta'(-1) = -\beta$, $f_\beta'(1) = \beta$로 읽고 적분은 이상적분이다. [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (3)에 의해 $J_\Omega f_\beta' \in \mathbf{H}^1(\Omega)$이고 그 약한 도함수는 $J_\Omega w$이다. 곧 $J_\Omega f_\beta \in \mathbf{H}^2(\Omega)$이고 구하는 값은 위의 적분이다. 예를 들어 $\beta = \frac74$이면 $\frac{441}{64}$이다.

**2.** $\mathbf{H}^1(\Omega)$의 원소인 것은 1의 첫 문장과 같다. $J_\Omega f_\beta \in \mathbf{H}^2_{\mathrm{loc}}(\Omega)$라 하자. $V = (-\frac12, \frac12)$, $V_+ = (0, \frac12)$이라 하면 $\operatorname{res}_V(J_\Omega f_\beta) \in \mathbf{H}^2(V)$이므로 $\mathsf{D}_1J_{V_+}f_\beta'$이 있다. $f_\beta'$은 $V_+$에서 연속미분가능하므로 이미 아는 함수의 약한 도함수의 (1)의 (ii)에 의해 $w \in \mathcal{R}^2(V_+)$이어야 한다. 그러나 $2\beta - 4 \le -1$이고 $\beta(\beta - 1) > 0$이므로 $\int_0^{1/2}w^2 = \infty$이다. 모순이다.

**3.** 말할 수 없다. $\beta = \frac32$이면 $f_\beta$는 연속미분가능하지만 2에 의해 $J_\Omega f_\beta \notin \mathbf{H}^2_{\mathrm{loc}}(\Omega)$이다. [[higher-sobolev-spaces-and-continuity|더 높은 차수의 소볼레프 공간과 연속성]]의 (5)가 $k$번 연속미분가능한 함수에 주는 차수는 $k$까지이다.
:::

:::exercise[ㄱ자 모양의 꺾인 점에는 공이 들어가지 않는다]
$O_1 = (0, 1) \times (0, 2)$, $O_2 = (0, 2) \times (0, 1)$이고 $\Omega = O_1 \cup O_2$, $p = (1, 1)$이라 하자.

1. $p \in \partial\Omega$이고, $\Omega$는 $p$에서 바깥 공 조건을 만족하지 않음을 보여라.
2. $O_1 \cap O_2$는 경계의 모든 점에서 바깥 공 조건을 만족함을 보여라. 두 열린집합이 경계의 모든 점에서 바깥 공 조건을 만족할 때 그 합집합도 그런가?
:::

:::solution
**1.** $0 < s < 1$이면 $(1 - s, 1) \in O_1$이고 $s$를 $0$으로 보내면 이 점은 $p$로 간다. $p$는 $O_1$의 점도 $O_2$의 점도 아니므로 $p \in \partial\Omega$이다.

$\lVert z - p \rVert = R > 0$이라 하고 $v = z - p$로 두자. $B(z, R)$에 $\Omega$의 점이 있음을 보이면 된다. 벡터 $y$에 대하여
$$
\lVert p + y - z \rVert^2 = \lVert y \rVert^2 - 2\langle y, v \rangle + R^2
$$
이므로, $p + y \in B(z, R)$인 것은 정확히 $\lVert y \rVert^2 < 2\langle y, v \rangle$일 때이다. $v \ne 0$이므로 $v_1 \ne 0$이거나 $v_2 \ne 0$이다. $\Omega$는 두 좌표를 바꾸어도 그대로이므로 $v_1 \ne 0$이라 해도 된다. $0 < s < 1$이라 하자.

*$v_1 < 0$일 때.* $y = (-s, 0)$으로 두면 $p + y = (1 - s, 1) \in O_1$이고, 조건은 $s^2 < 2s|v_1|$이다. $s < 2|v_1|$이면 성립한다.

*$v_1 > 0$일 때.* $y = (s, -s^2)$으로 두면 $p + y = (1 + s, 1 - s^2) \in O_2$이고, 조건은 $s^2 + s^4 < 2sv_1 - 2s^2v_2$, 곧
$$
s + s^3 + 2sv_2 < 2v_1
$$
이다. $s$가 $0$으로 가면 왼쪽은 $0$으로 가고 오른쪽은 양수이므로 작은 $s$에서 성립한다.

어느 경우에나 $B(z, R) \cap \Omega \ne \emptyset$이다.

**2.** $O_1$과 $O_2$는 볼록 열린집합이므로 [[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (1)의 (i)에 의해 각각 경계의 모든 점에서 바깥 공 조건을 만족하고, (iii)에 의해 $O_1 \cap O_2$도 그렇다. 합집합에서는 그렇지 않을 수 있다. 1의 $\Omega = O_1 \cup O_2$가 예이다.

교집합의 경계의 점에서는 한쪽 집합을 피하는 공이 교집합도 피하지만, 합집합을 피하는 공은 두 집합을 모두 피해야 하기 때문이다.
:::

:::exercise[가장 가까운 조화함수]
$\Omega$는 $\mathbb{R}^n$의 열린집합이다.

1. $u \in \mathbf{L}^2(\Omega)$이면 $\Omega$ 위의 조화함수 $h \in \mathcal{R}^2(\Omega)$ 가운데 $\lVert u - J_\Omega h \rVert$를 가장 작게 하는 것이 정확히 하나 있음을 보여라.
2. $n = 2$이고 $\Omega = B(0, 1)$이라 하자. $g \in \mathcal{R}^2(\Omega)$가 조화함수이면
   $$
   \int_\Omega\Bigl(\lVert x \rVert^2 - \frac12\Bigr)g(x)\,dx = 0
   $$
   임을 보여라.
3. $n = 2$, $\Omega = B(0, 1)$이고 $u$가 $x$에서의 값이 $x_1^2$인 함수가 주는 원소일 때 1의 $h$와 $\lVert u - J_\Omega h \rVert^2$을 구하라.
:::

:::solution
**1.** $\Omega$ 위의 조화함수 $h \in \mathcal{R}^2(\Omega)$가 주는 원소 전체의 집합을 $A$라 하자. [[interior-estimates-for-harmonic-functions|조화함수의 안쪽 어림]]의 (3)에 의해 $A$는 $\mathbf{L}^2(\Omega)$의 닫힌 부분공간이다. 부분공간은 공집합이 아닌 볼록집합이므로 [[closest-point-in-a-hilbert-space|힐베르트 공간의 가장 가까운 점]]의 (2)에 의해 $A$에서 $u$에 가장 가까운 원소가 정확히 하나 있다. 연속인 두 함수가 같은 원소를 주면 두 함수는 같으므로([[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (2)의 (iii)) 그 원소를 주는 조화함수도 하나뿐이다.

**2.** $0 < r < 1$이라 하자. $g$는 조화함수이므로 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 (3)에 의해 중심이 $0$이고 반지름이 $\rho \le r$인 원 위의 $g$의 적분($\theta$에 대한 적분)은 $2\pi g(0)$이다. [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해
$$
\begin{aligned}
&\int_{C(0,r)}\Bigl(\lVert x \rVert^2 - \frac12\Bigr)g(x)\,dx \\
&\quad = 2\pi g(0)\int_0^r\rho\Bigl(\rho^2 - \frac12\Bigr)d\rho \\
&\quad = 2\pi g(0)\,\frac{r^4 - r^2}{4}
\end{aligned}
$$
이다. 피적분함수는 $\mathcal{R}^2(\Omega)$의 두 원소의 곱이므로 절대적분가능하고, $r$가 $1$로 커지는 수열을 따라가면 [[integral-on-an-open-set|열린집합 위의 적분]]의 (3)의 (ii)에 의해 왼쪽은 $\Omega$ 위의 적분으로 수렴한다. 오른쪽은 $0$으로 수렴한다.

**3.** $x_1^2 = \frac12\lVert x \rVert^2 + \frac12(x_1^2 - x_2^2)$이므로
$$
\begin{gathered}
h_0(x) = \frac14 + \frac{x_1^2 - x_2^2}{2}, \\
x_1^2 - h_0(x) = \frac12\Bigl(\lVert x \rVert^2 - \frac12\Bigr)
\end{gathered}
$$
이다. $h_0$은 조화함수이다. $h \in \mathcal{R}^2(\Omega)$가 조화함수이면 $h_0 - h$도 그렇고, 2에 의해 $u - J_\Omega h_0$은 $J_\Omega(h_0 - h)$와 직교하므로
$$
\begin{aligned}
&\lVert u - J_\Omega h \rVert^2 \\
&\quad = \lVert u - J_\Omega h_0 \rVert^2 + \lVert J_\Omega(h_0 - h) \rVert^2
\end{aligned}
$$
이다. 따라서 구하는 $h$는 $h_0$이다. 거리의 제곱은 $s = \rho^2$으로 바꾸어
$$
\begin{aligned}
&\frac14 \cdot 2\pi\int_0^1\rho\Bigl(\rho^2 - \frac12\Bigr)^2d\rho \\
&\quad = \frac\pi4\int_0^1\Bigl(s - \frac12\Bigr)^2ds = \frac{\pi}{48}
\end{aligned}
$$
이다.
:::
