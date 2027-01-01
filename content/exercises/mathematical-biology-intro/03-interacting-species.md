---
written_by: Claude
status: reviewed
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "7.1절, Problem 7.6 (p.215) — 문제 '계수가 있는 경쟁 모형 풀기'와 같은 발상(증가에 한계가 있는 두 종의 경쟁 방정식을 분류하기)"
  - ref: teschl-ode-dynamical-systems
    loc: "7.1절, Problem 7.2 (p.214) — 문제 '주기해를 따른 먹이의 평균'과 같은 발상(로그의 도함수를 한 주기에서 적분하기)"
added: 2027-01-01
---

:::exercise[계수가 있는 경쟁 모형 풀기]
$c$는 양수이고 두 종의 수 $y_1$, $y_2$가
$$
\begin{aligned}
y_1' &= y_1(4 - y_1 - c\,y_2), \\
y_2' &= y_2(6 - 2y_2 - y_1)
\end{aligned}
$$
를 따른다고 하자. 처음 수는 모두 양수이다. 계수는 만든 것이다.

1. $z_1 = y_1/4$, $z_2 = y_2/3$으로 두고 시각을 $\tau = 4t$로 바꾸면 두 종의 경쟁 방정식이 됨을 보이고 $a$, $b$, $\rho$를 구하여라.
2. $c$에 따라 해의 극한을 구하여라. 경계가 되는 $c$의 값도 다루어라.
3. 첫째 종만 남는 $c$가 있는가?
:::

:::solution
**1.** $\tau$에 대한 미분은 $t$에 대한 미분의 $\frac14$배이므로
$$
\begin{aligned}
\frac{dz_1}{d\tau} &= \frac{y_1'}{16} = \frac{z_1}{4}(4 - 4z_1 - 3c\,z_2) \\
&= z_1\Bigl(1 - z_1 - \frac{3c}{4}z_2\Bigr), \\
\frac{dz_2}{d\tau} &= \frac{y_2'}{12} = \frac{z_2}{4}(6 - 6z_2 - 4z_1) \\
&= \frac32\,z_2\Bigl(1 - z_2 - \frac23z_1\Bigr)
\end{aligned}
$$
이다. 따라서 $a = \dfrac{3c}{4}$, $b = \dfrac23$, $\rho = \dfrac32$인 [[competitive-planar-system-converges|두 종의 경쟁 방정식]]이다. 이 바꾸기는 거꾸로도 할 수 있으므로 한쪽의 최대 해는 다른 쪽의 최대 해로 옮겨 간다.

**2.** $b = \frac23 < 1$이다. [[competitive-lotka-volterra-classification|경쟁 모형의 네 가지 결말]]을 쓴다.

- $c < \frac43$이면 $a < 1$이다. 그 항목의 (4)에 의해 $z$는
  $$
  \Bigl(\frac{1 - a}{1 - ab},\ \frac{1 - b}{1 - ab}\Bigr)
  $$
  로 수렴한다. $ab = \frac c2$이므로 $y = (4z_1, 3z_2)$의 극한은
  $$
  \Bigl(\frac{8 - 6c}{2 - c},\ \frac{2}{2 - c}\Bigr)
  $$
  이다. 예를 들어 $c = 1$이면 $(2, 2)$이다.
- $c \ge \frac43$이면 $b \le 1 \le a$이고 $b \ne 1$이므로 그 항목의 (3)에 의해 $z$는 $(0, 1)$로, 곧 $y$는 $(0, 3)$으로 수렴한다. 경계 $c = \frac43$($a = 1$)도 이 경우에 든다.

**3.** 없다. $b < 1$이므로 경쟁 모형의 네 가지 결말의 (2)의 가정 $a \le 1 \le b$는 어떤 $c$에서도 성립하지 않고, 2에서 본 두 경우가 전부이다. $c$는 둘째 종이 첫째 종에 주는 영향만 바꾼다.
:::

:::exercise[대칭인 경쟁에서 누가 남는가]
$a > 1$이고 $b = a$, $\rho = 1$인 두 종의 경쟁 방정식
$$
\begin{aligned}
x_1' &= x_1(1 - x_1 - ax_2), \\
x_2' &= x_2(1 - x_2 - ax_1)
\end{aligned}
$$
을 생각하자. $x \in D$에서 출발한 최대 해를 $(u, v)$라 하고 $w = \ln\dfrac uv$라 하자.

1. $w' = (a - 1)(u - v)$임을 보여라.
2. $x_1 > x_2$이면 해는 $(1, 0)$으로 수렴함을 보여라.
3. $x_1 < x_2$일 때와 $x_1 = x_2$일 때의 극한을 구하여라.
:::

:::solution
[[competitive-planar-system-converges|경쟁하는 두 종의 해의 수렴]]의 (1)에 의해 $u$와 $v$는 정의역 전체에서 양수이고, $0 \le t$인 모든 실수 $t$에서 정해진다.

**1.**
$$
\begin{aligned}
w' &= \frac{u'}{u} - \frac{v'}{v} \\
&= (1 - u - av) - (1 - v - au) \\
&= (a - 1)(u - v)
\end{aligned}
$$
이다.

**2.** 집합 $\{x \in D : x_1 = x_2\}$는 불변이다. 실제로 $(u, v)$가 해이면 두 식의 대칭 때문에 $(v, u)$도 해이고, 처음 값의 두 좌표가 같으면 최대 해가 하나뿐이므로([[equilibrium-and-stability|평형점과 점근 안정]]의 (1)) 늘 $u = v$이다. 불변집합에 든 궤도와 들지 않은 궤도는 만나지 않으므로([[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 (2)의 (ii)) $x_1 > x_2$이면 어느 시각에도 $u \ne v$이고, 사잇값 정리에 의해 늘 $u > v$이다. 1에 의해 $0 < w'$이므로 $0 < t$이면
$$
w(t) > w(0) = \ln\frac{x_1}{x_2} > 0
$$
이다.

$a = b > 1$이므로 [[competitive-lotka-volterra-classification|경쟁 모형의 네 가지 결말]]의 (5)에 의해 극한은 $(1, 0)$, $(0, 1)$, $x^* = \left(\frac{1}{1 + a}, \frac{1}{1 + a}\right)$ 가운데 하나이다. $x^*$로 수렴하면 $w(t)$가 $\ln 1 = 0$으로 수렴하여 $w(t) > w(0) > 0$에 어긋난다. $(0, 1)$로 수렴하면 충분히 큰 $t$에서 $u(t) < v(t)$이므로 어긋난다. 따라서 $(1, 0)$으로 수렴한다.

**3.** $x_1 < x_2$이면 두 종의 번호를 바꾸어 2를 쓰면 $(0, 1)$로 수렴한다. $x_1 = x_2$이면 늘 $u = v$이므로 극한의 두 좌표가 같고, 세 후보 가운데 그런 것은 $x^*$뿐이다.

$a = b$이고 $\rho = 1$인 이 경우에는 갈림길이 직선 $x_1 = x_2$이고, 처음에 조금이라도 많은 종이 남는다.
:::

:::exercise[먹이의 환경 수용력만 키우기]
$K$는 양수이고 먹이의 수 $N$과 포식자의 수 $P$가
$$
\begin{aligned}
N' &= 2N\Bigl(1 - \frac NK\Bigr) - \frac{NP}{1 + N/2}, \\
P' &= P\Bigl(\frac{N}{1 + N/2} - \frac23\Bigr)
\end{aligned}
$$
를 따른다고 하자. 처음 수는 모두 양수이다. 계수는 만든 것이다.

1. 로젠즈바이그–맥아더 모형의 꼴로 바꾸어 $\kappa$, $m$, $d$, $\lambda$를 구하여라.
2. $K$에 따라 해가 오랜 뒤에 어떻게 되는지 말하여라. 경계가 되는 두 값도 다루어라.
3. 두 종이 함께 있는 평형점을 구하여라. $K$가 커질 때 먹이와 포식자 가운데 어느 쪽의 평형값이 바뀌는가?
:::

:::solution
**1.** [[rosenzweig-macarthur-model|로젠즈바이그–맥아더 모형]]의 (5)에서 $r = 2$, $a = 1$, $b = \frac12$, $e = 1$, $\delta = \frac23$이다. 따라서
$$
\begin{aligned}
\kappa &= \frac K2, \qquad m = \frac{1}{\frac12 \cdot 2} = 1, \\
d &= \frac{2/3}{2} = \frac13
\end{aligned}
$$
이고 $\lambda = \dfrac{d}{m - d} = \dfrac12$이다. 바꾼 변수는 $z = \left(\frac N2, \frac P2\right)$이다.

**2.** 그 항목에 의해 $d(1 + \kappa) < m\kappa$인 것은 $d < m$이고 $\lambda < \kappa$인 것, 곧 $K > 1$인 것과 같다. 또 $\kappa \le 2\lambda + 1 = 2$인 것은 $K \le 4$인 것과 같다.

- $K \le 1$이면 그 항목의 (4)에 의해 $z$는 $(\kappa, 0)$으로 수렴한다. 곧 $N$은 $K$로, $P$는 $0$으로 수렴한다.
- $1 < K \le 4$이면 [[rosenzweig-macarthur-dynamics|로젠즈바이그–맥아더 모형의 두 가지 움직임]]의 (2)에 의해 해는 함께 있는 평형점으로 수렴한다.
- $4 < K$이면 같은 항목의 (3)에 의해 함께 있는 평형점은 불안정이고, 그 평형점이 아닌 곳에서 출발한 해의 ω-극한집합은 주기해의 궤도이다.

**3.** $1 < K$일 때 $x^* = \left(\lambda, (1 + \lambda)\left(1 - \frac\lambda\kappa\right)\right) = \left(\frac12, \frac32\left(1 - \frac1K\right)\right)$이므로
$$
(N^*, P^*) = \Bigl(1,\ 3\Bigl(1 - \frac1K\Bigr)\Bigr)
$$
이다. 첫 식에 넣어 확인하면 $2\left(1 - \frac1K\right) = \frac{P^*}{3/2}$이다. $K = 4$이면 $\left(1, \frac94\right)$이다. $K$가 커져도 먹이의 평형값은 $1$로 그대로이고 포식자의 평형값만 커진다. $K$가 $4$를 넘으면 이 평형점은 그대로 있지만 불안정해진다.
:::

:::exercise[주기해를 따른 먹이의 평균]
$\kappa$, $m$, $d$는 $d < m$이고 $2\lambda + 1 < \kappa$인 양수이다. 여기서 $\lambda = \dfrac{d}{m - d}$이다. $(u, v)$가 로젠즈바이그–맥아더 모형의 $D$에 든 주기해이고 $T$가 그 주기라 하자.

1. $\dfrac1T\displaystyle\int_0^T \frac{u}{1 + u} = \frac{\lambda}{1 + \lambda}$임을 보여라.
2. 모든 $s \ge 0$에서 다음이 성립하고 등호는 $s = \lambda$일 때만 성립함을 보여라.
   $$
   \frac{s}{1 + s} \le \frac{\lambda}{1 + \lambda} + \frac{s - \lambda}{(1 + \lambda)^2}
   $$
3. 한 주기 동안의 먹이의 평균 $\dfrac1T\displaystyle\int_0^T u$는 평형값 $\lambda$보다 큼을 보여라.
:::

:::solution
**1.** 둘째 식은 곱 꼴이고 그 성장률은 $\dfrac{mx_1}{1 + x_1} - d$이다. [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 (2)의 (i)과 $v(T) = v(0)$에 의해
$$
\int_0^T \Bigl(\frac{mu}{1 + u} - d\Bigr) = \ln\frac{v(T)}{v(0)} = 0
$$
이다. 적분의 선형성에 의해 평균은 $\frac dm$이고, $\lambda = \frac{d}{m - d}$에서 $1 + \lambda = \frac{m}{m - d}$이므로 $\frac dm = \frac{\lambda}{1 + \lambda}$이다.

**2.** $\dfrac{s}{1 + s} - \dfrac{\lambda}{1 + \lambda} = \dfrac{s - \lambda}{(1 + s)(1 + \lambda)}$이므로 오른쪽에서 왼쪽을 뺀 것은
$$
\begin{aligned}
&\frac{s - \lambda}{1 + \lambda}\Bigl(\frac{1}{1 + \lambda} - \frac{1}{1 + s}\Bigr) \\
&\quad = \frac{(s - \lambda)^2}{(1 + \lambda)^2(1 + s)}
\end{aligned}
$$
이다. 이것은 $0$ 이상이고 $s = \lambda$일 때만 $0$이다.

**3.** $k(t) = \dfrac{(u(t) - \lambda)^2}{(1 + \lambda)^2(1 + u(t))}$라 하면 2에 의해
$$
\frac{u}{1 + u} + k = \frac{\lambda}{1 + \lambda} + \frac{u - \lambda}{(1 + \lambda)^2}
$$
이다. 양쪽의 한 주기 평균을 내고 1을 쓰면
$$
\begin{aligned}
&\frac{1}{(1 + \lambda)^2}\Bigl(\frac1T\int_0^T u - \lambda\Bigr) \\
&\quad = \frac1T\int_0^T k
\end{aligned}
$$
이다. 오른쪽이 양수임을 보이면 된다.

$[0, T]$에서 늘 $u = \lambda$라고 하자. 그러면 $u' = 0$이므로 첫 식에서 $v = (1 + \lambda)\left(1 - \frac\lambda\kappa\right)$이고, 해는 $x^*$에 머문다. 이것은 주기해가 평형점에서 출발하지 않는다는 것에 어긋난다. 따라서 $u(t_0) \ne \lambda$, 곧 $k(t_0) > 0$인 $t_0 \in [0, T]$가 있다. $k$는 연속이므로 $t_0$을 품고 길이가 양수인 닫힌구간 $[p, q] \subseteq [0, T]$가 있어 거기에서 $k \ge \frac12k(t_0)$이다. $k$는 $0$ 이상이므로 적분의 구간을 나누고 [[monotonicity-of-the-integral|적분의 단조성]]의 (3)과 (4)를 쓰면
$$
\begin{aligned}
\int_0^T k &\ge \int_p^q k \\
&\ge \frac12k(t_0)(q - p) > 0
\end{aligned}
$$
이다.

로트카–볼테라 방정식에서는 한 주기의 평균이 평형값과 같다([[lotka-volterra-system|로트카–볼테라 방정식]]의 (6)). 여기서는 먹히는 비율 $\frac{s}{1 + s}$가 $s$에 비례하지 않아서 평균이 평형값보다 커졌다.
:::

:::exercise[세 종과 두 자원]
$d_3$은 양수이고
$$
\begin{aligned}
R_1(x) &= 3 - x_1 - x_3, \\
R_2(x) &= 3 - x_2 - x_3
\end{aligned}
$$
라 하자. 첫째 종은 첫째 자원만, 둘째 종은 둘째 자원만, 셋째 종은 둘 다 쓴다.
$$
\begin{aligned}
x_1' &= x_1(R_1(x) - 1), \\
x_2' &= x_2(R_2(x) - 1), \\
x_3' &= x_3(R_1(x) + R_2(x) - d_3)
\end{aligned}
$$
처음 수는 모두 양수이고 그 해를 $(u_1, u_2, u_3)$으로 쓴다. 계수는 만든 것이다.

1. 모든 $t \ge 0$에서 해가 있고 유계임을 보여라.
2. $\dfrac{u_1u_2}{u_3}$을 $t$의 식으로 나타내어라.
3. $d_3 > 2$이면 $u_3(t)$가 $0$으로 수렴하고, $d_3 < 2$이면 $u_1(t)u_2(t)$가 $0$으로 수렴함을 보여라.
4. 세 종이 함께 있는 평형점은 언제 있는가? 모두 구하여라.
:::

:::solution
성분이 다항식이므로 [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 이 방정식은 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하고, 모든 식이 곱 꼴이므로 [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 (1)에 의해 $u_i$는 늘 양수이다.

**1.** $\beta$를 $6$과 세 처음 수 가운데 가장 큰 수라 하자. 좌표가 모두 양수이면 세 성장률은 차례로
$$
\begin{aligned}
2 - x_1 - x_3 &< 2 - x_1, \\
2 - x_2 - x_3 &< 2 - x_2, \\
6 - d_3 - x_1 - x_2 - 2x_3 &< 6 - x_3
\end{aligned}
$$
이므로, $x_i \ge \beta$이면 $i$번째 성장률은 음수이다. $0 \le t_1$이고 $u_i(t_1) > \beta$라고 하자. $[0, t_1]$에서 $u_i(t) \le \beta$인 가장 큰 $t$를 $t_0$이라 하면 $t_0 < t_1$이고 $u_i(t_0) = \beta$이며, $t_0 < t \le t_1$에서 $u_i(t) > \beta$이므로 $u_i' < 0$이다. 그러면 $u_i$는 $[t_0, t_1]$에서 단조감소하므로 $u_i(t_1) \le \beta$가 되어 모순이다. 따라서 해가 있는 모든 $t \ge 0$에서 $0 < u_i(t) \le \beta$이다. 해가 콤팩트 집합에 머물므로 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (7)의 (i)에 의해 모든 $t \ge 0$에서 해가 있다.

**2.** 종이 셋, 자원이 둘이므로 [[competitive-exclusion-with-shared-resources|자원을 나누는 경쟁의 배제 원리]]를 쓴다. $c_1 + c_3 = 0$, $c_2 + c_3 = 0$이면 되므로 $c = (1, 1, -1)$로 잡고, $\alpha = 1 + 1 - d_3 = 2 - d_3$이다. 그 항목의 (1)에 의해
$$
\begin{aligned}
&\ln\frac{u_1(t)u_2(t)}{u_3(t)} \\
&\quad = \ln\frac{x_1x_2}{x_3} - (2 - d_3)t
\end{aligned}
$$
이므로
$$
\frac{u_1(t)u_2(t)}{u_3(t)} = \frac{x_1x_2}{x_3}\exp\bigl((d_3 - 2)t\bigr)
$$
이다.

**3.** $d_3 > 2$이면 $u_1u_2 \le \beta^2$이므로
$$
\begin{aligned}
0 < u_3(t) &\le \frac{\beta^2x_3}{x_1x_2} \\
&\quad \cdot \exp\bigl(-(d_3 - 2)t\bigr)
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴한다. $d_3 < 2$이면 $u_3 \le \beta$이므로
$$
\begin{aligned}
0 < u_1(t)u_2(t) &\le \frac{\beta x_1x_2}{x_3} \\
&\quad \cdot \exp\bigl(-(2 - d_3)t\bigr)
\end{aligned}
$$
이고 역시 $0$으로 수렴한다.

**4.** 좌표가 모두 양수인 평형점에서는 세 성장률이 모두 $0$이다. 앞의 둘에서 $R_1 = R_2 = 1$이므로 셋째에서 $d_3 = 2$이다. 자원을 나누는 경쟁의 배제 원리의 (3)이 말하는 $\alpha = 0$과 같은 조건이다. $d_3 = 2$이면 $x_1 = x_2 = 2 - x_3$이므로 평형점은 정확히
$$
(2 - s,\ 2 - s,\ s), \qquad 0 < s < 2
$$
이다. 세 종이 함께 있는 평형점은 셋째 종의 $d_3$이 앞의 두 종의 값의 합과 꼭 같을 때만 있다.
:::

:::exercise[세 단계의 먹이사슬]
$k$는 양수이고
$$
\begin{aligned}
x_1' &= x_1(k - x_1 - x_2), \\
x_2' &= x_2(-1 + x_1 - x_3), \\
x_3' &= x_3(-1 + x_2)
\end{aligned}
$$
라 하자. 둘째 종은 첫째 종을, 셋째 종은 둘째 종을 먹는다. $P$는 좌표가 모두 양수인 점의 집합이다.

1. $P$에 든 평형점을 구하여라. 그것은 언제 있는가?
2. $k > 2$이면 모든 $x \in P$에서 해가 그 평형점으로 수렴함을 보여라.
3. $k = 4$일 때의 평형점을 적어라.
:::

:::solution
**1.** $P$에 든 평형점에서는 세 괄호가 모두 $0$이다. 셋째에서 $x_2 = 1$, 첫째에서 $x_1 = k - 1$, 둘째에서 $x_3 = x_1 - 1 = k - 2$이다. 이 점이 $P$에 드는 것은 정확히 $k > 2$일 때이다. $k \le 2$이면 $P$에 평형점이 없다. 경계 $k = 2$에서는 구한 점 $(1, 1, 0)$의 셋째 좌표가 $0$이다.

**2.** $q = (k - 1, 1, k - 2)$라 하자. 이 방정식은 $r = (k, -1, -1)$과
$$
A = \begin{pmatrix} -1 & -1 & 0 \\ 1 & 0 & -1 \\ 0 & 1 & 0 \end{pmatrix}
$$
의 [[global-stability-of-lotka-volterra-systems|로트카–볼테라 방정식]]이다. $c_1 = c_2 = c_3 = 1$로 두면
$$
\begin{aligned}
S(y) &= y_1(-y_1 - y_2) \\
&\quad + y_2(y_1 - y_3) + y_3y_2 \\
&= -y_1^2 \le 0
\end{aligned}
$$
이다. 그 항목의 (3)을 쓰려면 $\{x \in P : x_1 = q_1\}$에 포함된 불변집합이 $\emptyset$과 $\{q\}$뿐임을 보이면 된다.

$M$이 그런 불변집합이고 $x \in M$이라 하자. $x$에서 출발한 해 $(u_1, u_2, u_3)$은 $M$에 머물므로 늘 $u_1 = q_1 = k - 1$이다. 그러면 $u_1' = 0$이고 $u_1 > 0$이므로 $k - u_1 - u_2 = 0$, 곧 늘 $u_2 = 1$이다. 다시 $u_2' = 0$이고 $u_2 > 0$이므로 $-1 + u_1 - u_3 = 0$, 곧 $u_3 = k - 2$이다. 따라서 $x = q$이다. 그 항목의 (3)에 의해 $q$는 점근 안정이고 모든 $x \in P$에서 해는 $q$로 수렴한다.

$S(y)$는 $y_1 = 0$인 모든 $y$에서 $0$이므로 그 항목의 (2)는 $c = (1, 1, 1)$로 쓸 수 없고, 불변집합을 살피는 단계가 필요하다.

**3.** $(3, 1, 2)$이다.
:::

:::exercise[서로 돕는 두 종]
$a$와 $b$는 양수이고
$$
\begin{aligned}
x_1' &= x_1(1 - x_1 + ax_2), \\
x_2' &= x_2(1 - x_2 + bx_1)
\end{aligned}
$$
라 하자. 경쟁 방정식에서 상대의 영향을 나타내는 부호를 바꾼 것이다. $P$는 두 좌표가 모두 양수인 점의 집합이다.

1. $ab < 1$이면 $P$에 평형점이 하나 있고 $P$의 모든 점에서 출발한 해가 그리로 수렴함을 보여라.
2. $ab \ge 1$이면 $P$에 평형점이 없음을 보여라.
3. $a = b = 1$일 때 $(1, 1)$에서 출발한 해를 구하여라.
4. $a = b = 2$일 때 $(1, 1)$에서 출발한 최대 해와 그 정의역을 구하여라.
:::

:::solution
**1.** $P$의 평형점은 $x_1 = 1 + ax_2$, $x_2 = 1 + bx_1$의 양수인 해이다. 둘째를 첫째에 넣으면 $(1 - ab)x_1 = 1 + a$이므로, $ab < 1$일 때 평형점은
$$
q = \Bigl(\frac{1 + a}{1 - ab},\ \frac{1 + b}{1 - ab}\Bigr)
$$
하나이고 두 좌표는 양수이다. 이 방정식은 $r = (1, 1)$과 $A = \begin{pmatrix} -1 & a \\ b & -1 \end{pmatrix}$의 로트카–볼테라 방정식이고, 대각성분이 음수이며 $\det A = 1 - ab > 0$이다. [[global-stability-of-lotka-volterra-systems|로트카–볼테라 방정식의 전역 안정]]의 (5)에 의해 그 (2)의 가정을 만족하는 $c_1$, $c_2$가 있고, (2)에 의해 모든 $x \in P$에서 해는 $q$로 수렴한다.

**2.** $P$에 평형점이 있으면 1의 계산에서 $(1 - ab)x_1 = 1 + a > 0$이다. 그러나 $ab \ge 1$이고 $x_1 > 0$이면 왼쪽은 $0$ 이하이므로 모순이다.

**3.** $a = b$이고 처음 값의 두 좌표가 같으므로, 두 좌표가 같은 해를 찾자. $u = v = y$로 두면 두 식은 모두 $y' = y(1 - y + y) = y$가 되고, $y(0) = 1$인 해는 $y = \exp(t)$이다. $(\exp(t), \exp(t))$는 $\mathbb{R}$ 전체에서 해이므로 이것이 최대 해이다. 모든 시각에서 정해지지만 유계가 아니다.

**4.** 같은 방법으로 $y' = y(1 - y + 2y) = y(1 + y)$, $y(0) = 1$을 푼다. $\exp(t) < 2$인 구간, 곧 $t < \ln 2$에서
$$
y(t) = \frac{\exp(t)}{2 - \exp(t)}
$$
라 하면 $y(0) = 1$이고
$$
\begin{aligned}
y'(t) &= \frac{2\exp(t)}{(2 - \exp(t))^2} \\
&= y(t)(1 + y(t))
\end{aligned}
$$
이다. 따라서 $(y, y)$는 이 구간에서 해이다. $t$가 $\ln 2$에 왼쪽에서 다가가면 $y(t)$는 $\infty$로 발산하므로, 이 해를 $\ln 2$를 품는 구간까지 연속이 되게 늘릴 수 없다. 최대 해는 이 해의 확장이므로 최대 해는 $(y, y)$이고 그 정의역은 $\{t : t < \ln 2\}$이다.

1에서는 모든 해가 유계였지만, 서로 돕는 정도가 크면 식 자체가 유한한 시각까지만 해를 가질 수 있다. 실제 수가 한없이 늘어난다는 뜻이 아니라, 식이 그 시각 뒤를 말해 주지 않는다는 뜻이다.
:::
