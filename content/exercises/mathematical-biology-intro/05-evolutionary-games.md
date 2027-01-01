---
written_by: Claude
status: reviewed
sources:
  - ref: bratus-replicator-systems
    loc: "1.3절 Proposition 1.3.5, p.13 — 문제 '섞은 전략에 지는 종류'와 같은 발상(늘 지는 종류의 비율이 0으로 간다). 출처는 한 종류가 다른 한 종류에 지는 경우이고, 문제는 여러 종류를 섞은 것에 지는 경우이다"
added: 2027-01-01
---
:::exercise[성분 하나를 바꿀 때의 극한]
$c$가 실수이고

$$
A = \begin{pmatrix} 1 & 4 \\ c & 2 \end{pmatrix}
$$

라 하자. $A$가 정하는 [[replicator-equation|복제자 방정식]]에서 $x$가 $\operatorname{Mix}_2$의 안쪽 점이고 $\varphi_x$가 $x$에서 출발한 최대 해라 하자. 수는 만든 것이다.

1. $t$가 $\infty$로 갈 때 $\varphi_x(t)$의 극한을 $c$의 값에 따라 구하여라.
2. 1의 극한에서 평균 이득을 $c$의 식으로 적어라. $c > 1$이면 이 값이 $1$보다 크고 $4$보다 작음을 보여라.
:::

:::solution
**1.** 복제자 방정식의 (5)의 기호로 $\alpha = 1 - c$이고 $\beta = 2 - 4 = -2$이다.

$c \le 1$이면 $0 \le \alpha$이고 $\beta < 0$이므로 (5)의 (iii)에 의해 $\varphi_x(t)$는 $e_1$로 수렴한다. $c = 1$일 때도 $\beta \ne 0$이므로 (iii)에 든다.

$c > 1$이면 $\alpha$와 $\beta$가 모두 음수이고

$$
p = \frac{\beta}{\alpha + \beta} = \frac{-2}{-1 - c} = \frac{2}{c + 1}
$$

이다. (5)의 (ii)에 의해 $\varphi_x(t)$는

$$
(p, 1 - p) = \Bigl(\frac{2}{c + 1}, \frac{c - 1}{c + 1}\Bigr)
$$

로 수렴한다.

**2.** $c \le 1$이면 극한이 $e_1$이고 평균 이득은 $a_{1,1} = 1$이다.

$c > 1$이면 극한 $q = (p, 1 - p)$는 평형점이고 지지집합이 $\{1, 2\}$이다. 복제자 방정식의 (3)의 (i)에 의해 평균 이득은 첫째 종류의 이득과 같다. 그러므로

$$
\begin{aligned}
\langle q, Aq \rangle &= p + 4(1 - p) = 4 - 3p \\
&= 4 - \frac{6}{c + 1} = \frac{4c - 2}{c + 1}
\end{aligned}
$$

이다. $c + 1 > 0$이고

$$
\begin{aligned}
(4c - 2) - (c + 1) &= 3(c - 1) > 0, \\
4(c + 1) - (4c - 2) &= 6 > 0
\end{aligned}
$$

이므로 이 값은 $1$보다 크고 $4$보다 작다.
:::

:::exercise[같은 종류끼리 만날 때에만 이득이 있으면]
$n$은 자연수이고 $a_1, \dots, a_n$은 양수이며, $A$는 대각성분이 차례로 $a_1, \dots, a_n$이고 나머지 성분이 $0$인 $n \times n$ 행렬이다. $A$가 정하는 [[replicator-equation|복제자 방정식]]을 생각하자.

1. $\{1, \dots, n\}$의 공집합이 아닌 부분집합 $J$마다, $\operatorname{Mix}_n$에 드는 평형점 가운데 지지집합이 $J$인 것이 정확히 하나 있음을 보이고 그 점과 평균 이득을 구하여라. $\operatorname{Mix}_n$에 드는 평형점은 모두 몇 개인가?
2. 1의 평형점 $q$마다 $(q, q)$가 혼합 내시 균형임을 보여라.
3. 1의 평형점 가운데 $\operatorname{Mix}_n$ 안에서 점근 안정인 것은 정확히 $e_1, \dots, e_n$임을 보여라.
:::

:::solution
**1.** $q \in \operatorname{Mix}_n$이고 $\operatorname{supp} q = J$라 하자. $(Aq)_i = a_iq_i$이므로 복제자 방정식의 (3)의 (i)에 의해, $q$가 평형점인 것은 정확히 $i \in J$인 $a_iq_i$가 모두 같은 수 $m$일 때이다. 이때 $q_i = \frac{m}{a_i}$이고 이 수들의 합이 $1$이므로

$$
m = \Bigl(\sum_{j \in J} \frac{1}{a_j}\Bigr)^{-1}
$$

이어야 한다. 거꾸로 이 $m$으로 $i \in J$이면 $q_i = \frac{m}{a_i}$, $i \notin J$이면 $q_i = 0$이라 하면 $q \in \operatorname{Mix}_n$이고 $\operatorname{supp} q = J$이며 $q$는 평형점이다. 평균 이득은 (3)의 (i)에 의해 $m$이다. 공집합이 아닌 $J$가 $2^n - 1$개이므로 평형점도 $2^n - 1$개이다.

**2.** $q_k = 0$이면 $(Aq)_k = a_kq_k = 0 < m$이다. [[folk-theorem-of-evolutionary-game-theory|복제자 방정식의 평형점과 내시 균형]]의 (1)에 의해 $(q, q)$는 혼합 내시 균형이다.

**3.** $k$가 아닌 모든 $i$에서 $a_{i,k} = 0 < a_k = a_{k,k}$이므로 복제자 방정식의 평형점과 내시 균형의 (4)에 의해 $e_k$는 $\operatorname{Mix}_n$ 안에서 점근 안정이다.

나머지 평형점은 지지집합 $J$의 원소가 둘 이상인 $q$이다. $\operatorname{supp} x = J$이고 $x \ne q$인 $x \in \operatorname{Mix}_n$을 잡고 $z = x - q$라 하자. $J$ 밖에서 $z_i = 0$이고 $z$의 좌표의 합은 $0$이다. $i \in J$에서 $a_iq_i = m$이므로

$$
\begin{aligned}
&\langle x, Ax \rangle - \langle q, Ax \rangle \\
&\quad = \sum_{i \in J} z_ia_i(q_i + z_i) \\
&\quad = m\sum_{i \in J} z_i + \sum_{i \in J} a_iz_i^2 \\
&\quad = \sum_{i \in J} a_iz_i^2 > 0
\end{aligned}
$$

이다. $\hat{x} = q$로 둔 [[evolutionary-stability-and-replicator|진화적으로 안정한 전략의 점근 안정성]]의 함수를 $W$라 하자. 그 항목의 (2)에 의해 위의 값은 $W_f(x)$이다.

복제자 방정식의 (1)의 (ii)에 의해 $\varphi_x(t)$의 지지집합은 늘 $J$이므로, [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (1)에 의해 $W(\varphi_x(t))$의 도함수는 $W_f(\varphi_x(t))$이다. 이 값은 $\varphi_x(t) \ne q$이면 위의 계산으로 양수이고, $\varphi_x(t) = q$이면 $f(q) = 0$이므로 $0$이다. 그러므로 $W(\varphi_x(t))$는 [[derivative-and-monotonicity|단조증가]]이고, $0 \le t$이면 $W(\varphi_x(t)) \ge W(x)$이다. $W(x)$는 상대 엔트로피 $\operatorname{D}(q \,\|\, x)$이고 $x \ne q$이므로 [[relative-entropy|상대 엔트로피]]의 (2)에 의해 양수이다.

$t$가 $\infty$로 갈 때 $\varphi_x(t)$가 $q$로 수렴한다면 $W$가 연속이므로 $W(\varphi_x(t))$는 $W(q) = 0$으로 수렴해야 한다. 이것은 $W(\varphi_x(t)) \ge W(x) > 0$에 어긋난다. 따라서 $\varphi_x(t)$는 $q$로 수렴하지 않는다.

$J$의 서로 다른 두 원소 $i$, $j$를 잡으면, 작은 양수 $\varepsilon$에서 $q + \varepsilon(e_i - e_j)$는 지지집합이 $J$인 $\operatorname{Mix}_n$의 점이고 $q$와 다르며 $q$에 얼마든지 가깝다. 그러므로 $q$는 $\operatorname{Mix}_n$ 안에서 점근 안정이 아니다. 따라서 점근 안정인 것은 정확히 $e_1, \dots, e_n$이다. $n = 1$이면 평형점은 $e_1$ 하나뿐이다.
:::

:::exercise[한쪽의 이득이 다른 쪽의 손해일 때]
$n$은 $2$ 이상인 자연수이고 $A$는 $A^T = -A$인 $n \times n$ 실행렬이다. $A$가 정하는 [[replicator-equation|복제자 방정식]]에 [[time-averages-of-the-replicator-equation|안쪽 평형점]] $q$가 있다고 하자. 모든 좌표가 양수인 $x \in \mathbb{R}^n$에서

$$
W(x) = \sum_{i=1}^{n} q_i\ln\frac{q_i}{x_i}
$$

라 하자.

1. 모든 $x \in \mathbb{R}^n$에서 $\langle x, Ax \rangle = 0$이고 $Aq = 0$임을 보여라. 이것으로 $W$가 [[derivative-along-solutions|제일적분]]임을 보여라.
2. $q$가 $\operatorname{Mix}_n$ 안에서 안정이지만 점근 안정은 아님을 보여라.
3. $x$가 안쪽 점이면, $0 \le t$인 모든 $t$와 모든 $i$에서 $\delta \le \varphi_{x,i}(t)$인 양수 $\delta$가 있음을 보여라. $q$가 하나뿐인 안쪽 평형점이면 $\varphi_x$의 시간 평균이 $q$로 수렴함을 보여라.
:::

:::solution
**1.** $\langle x, Ax \rangle = \langle A^Tx, x \rangle = -\langle Ax, x \rangle$이므로 $\langle x, Ax \rangle = 0$이다. $q$가 안쪽 점인 평형점이므로 복제자 방정식의 (3)의 (iii)에 의해 $Aq$의 성분은 모두 $\langle q, Aq \rangle = 0$이다. 곧 $Aq = 0$이다.

$W$는 $\hat{x} = q$로 둔 [[evolutionary-stability-and-replicator|진화적으로 안정한 전략의 점근 안정성]]의 함수이고 $\operatorname{supp} q$는 $\{1, \dots, n\}$ 전체이다. 그 항목의 (2)에 의해 모든 좌표가 양수인 모든 $x$에서

$$
\begin{aligned}
W_f(x) &= \langle x, Ax \rangle - \langle q, Ax \rangle \\
&= -\langle A^Tq, x \rangle = \langle Aq, x \rangle = 0
\end{aligned}
$$

이다. 따라서 $W$는 제일적분이다.

**2.** [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 (6)을 $M = \operatorname{Mix}_n$과 $\operatorname{Mix}_n$의 안쪽 점 전체의 집합 $N$에 쓴다. $\operatorname{Mix}_n$은 닫힌집합이고 $N$은 $\operatorname{Mix}_n$과 모든 좌표가 양수인 점들의 열린집합의 교집합이므로, (6)의 (v)에 의해 $r_0$이 있다. $N$ 위에서 $W(x)$는 상대 엔트로피 $\operatorname{D}(q \,\|\, x)$이므로, [[relative-entropy|상대 엔트로피]]의 (2)에 의해 $W(q) = 0$이고 $x \ne q$이면 $W(x) > 0$이다. 1에 의해 $W_f = 0$이므로 (6)의 (iv)에 의해 그 항목의 조건 (c)가 성립하고, (ii)에 의해 $q$는 $\operatorname{Mix}_n$ 안에서 안정이다.

$x$가 $q$와 다른 안쪽 점이면 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (2)에 의해 모든 $t$에서 $W(\varphi_x(t)) = W(x) > 0$이다. $W$가 연속이고 $W(q) = 0$이므로 $\varphi_x(t)$는 $q$로 수렴하지 않는다. $n \ge 2$이므로 $q + \varepsilon(e_1 - e_2)$ 꼴의 그런 점이 $q$에 얼마든지 가까이 있다. 따라서 $q$는 $\operatorname{Mix}_n$ 안에서 점근 안정이 아니다.

**3.** $x$가 안쪽 점이고 $y = \varphi_x(t)$라 하자. $y$도 안쪽 점이고 $W(y) = W(x)$이다. $0 < y_j \le 1$이므로 모든 $j$에서 $-q_j\ln y_j \ge 0$이다. 따라서 $i$마다

$$
\begin{aligned}
-q_i\ln y_i &\le -\sum_{j=1}^{n} q_j\ln y_j \\
&= W(x) - \sum_{j=1}^{n} q_j\ln q_j
\end{aligned}
$$

이다. 오른쪽을 $C$라 하면 $C$는 $t$와 상관없고 $y_i \ge \exp(-C/q_i)$이다. $i$에 대한 $\exp(-C/q_i)$ 가운데 가장 작은 수를 $\delta$로 잡으면 된다.

그러므로 [[time-averages-of-the-replicator-equation|복제자 방정식의 시간 평균과 안쪽 평형점]]의 (2)의 가정이 성립한다. $q$가 하나뿐인 안쪽 평형점이면 그 (iii)에 의해 시간 평균은 $q$로 수렴한다. 해는 $x \ne q$이면 $q$로 수렴하지 않지만 시간 평균은 수렴한다.
:::

:::exercise[섞은 전략에 지는 종류]
$n$은 자연수이고 $A$는 $(i, j)$ 성분이 $a_{i,j}$인 $n \times n$ 실행렬이다. $i \in \{1, \dots, n\}$과 $y \in \operatorname{Mix}_n$이 있어 모든 $j$에서

$$
a_{i,j} < \sum_{k=1}^{n} y_ka_{k,j}
$$

라 하자. $x$는 $\operatorname{Mix}_n$의 안쪽 점이고 $\varphi_x$는 $A$가 정하는 [[replicator-equation|복제자 방정식]]의 최대 해이다.

1. $t$가 $\infty$로 갈 때 $\varphi_{x,i}(t)$가 $0$으로 수렴함을 보여라.
2. 다음 행렬에서 셋째 종류의 비율이 $0$으로 수렴함을 보여라. $a_{3,j} < a_{k,j}$가 모든 $j$에서 성립하는 $k$가 있는가?

   $$
   A = \begin{pmatrix} 4 & 0 & 1 \\ 0 & 4 & 1 \\ 1 & 1 & 0 \end{pmatrix}
   $$
3. 2의 행렬에서 $x_1 > x_2$이면 $\varphi_x(t)$가 $e_1$로 수렴하고, $x_1 = x_2$이면 $\bigl(\frac12, \frac12, 0\bigr)$으로 수렴함을 보여라.
:::

:::solution
**1.** $j$마다 부등식의 오른쪽에서 왼쪽을 뺀 수는 양수이다. 그 가운데 가장 작은 것을 $\varepsilon$이라 하자. [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 (2)의 (i)에 의해 모든 $k$와 모든 양수 $t$에서

$$
\begin{aligned}
&\ln\varphi_{x,k}(t) - \ln x_k \\
&\quad = \int_0^t \bigl((A\varphi_x)_k - \langle \varphi_x, A\varphi_x \rangle\bigr)
\end{aligned}
$$

이다. $i$의 식에서 $y_k$를 곱해 더한 식을 빼면, $y_1 + \cdots + y_n = 1$이므로 평균 이득이 사라진다. 모든 $z \in \operatorname{Mix}_n$에서

$$
\begin{aligned}
&(Az)_i - \sum_{k=1}^{n} y_k(Az)_k \\
&\quad = \sum_{j=1}^{n} z_j\Bigl(a_{i,j} - \sum_{k=1}^{n} y_ka_{k,j}\Bigr) \le -\varepsilon
\end{aligned}
$$

이므로, $C = \ln x_i - \sum_k y_k\ln x_k$라 하면 모든 양수 $t$에서

$$
\ln\varphi_{x,i}(t) - \sum_{k=1}^{n} y_k\ln\varphi_{x,k}(t) \le C - \varepsilon t
$$

이다. $\varphi_{x,k}(t) \le 1$이므로 $-\sum_k y_k\ln\varphi_{x,k}(t) \ge 0$이다. 따라서 $\ln\varphi_{x,i}(t) \le C - \varepsilon t$이고

$$
0 < \varphi_{x,i}(t) \le \exp(C - \varepsilon t)
$$

이다. 오른쪽이 $0$으로 가므로 $\varphi_{x,i}(t)$도 $0$으로 수렴한다.

**2.** $i = 3$, $y = \bigl(\frac12, \frac12, 0\bigr)$이라 하자. $j = 1, 2, 3$에서 $\sum_k y_ka_{k,j}$는 차례로 $2, 2, 1$이고 셋째 행은 $1, 1, 0$이므로 가정이 성립한다. 1에 의해 셋째 종류의 비율은 $0$으로 수렴한다.

그런 $k$는 없다. $k = 1$이면 $a_{3,2} = 1 > 0 = a_{1,2}$이고, $k = 2$이면 $a_{3,1} = 1 > 0 = a_{2,1}$이며, $k = 3$이면 두 수가 같다.

**3.** $\varphi_x = (u, v, w)$라 하고 $\rho = v/u$라 하자. 둘째 이득에서 첫째 이득을 빼면 $4v - 4u = 4u(\rho - 1)$이므로, 복제자 방정식의 (4)에 의해

$$
\rho' = 4u\rho\,(\rho - 1)
$$

이다. $g(t) = \int_0^t 4u(s)\rho(s)\,ds$라 하면 $(\rho - 1)\exp(-g)$의 도함수는 $0$이다. 그러므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 모든 $t$에서

$$
\rho(t) - 1 = (\rho(0) - 1)\exp(g(t))
$$

이다. 특히 $\rho - 1$의 부호는 변하지 않는다.

$x_1 = x_2$이면 $\rho = 1$, 곧 $u = v$이다. 2에 의해 $w \to 0$이고 $u = v = \frac{1 - w}{2}$이므로 $\varphi_x(t)$는 $\bigl(\frac12, \frac12, 0\bigr)$으로 수렴한다.

$x_1 > x_2$이면 모든 $t$에서 $0 < \rho < 1$이고 $\rho' < 0$이다. $w \to 0$이므로 $t_0 \ge 0$이 있어 $t_0 \le t$이면 $w(t) \le \frac12$이다. 이때 $u > v$이므로 $u \ge \frac{1 - w}{2} \ge \frac14$이다. $\rho \le \rho(0)$이므로 $t_0 \le t$에서

$$
\rho' = -4u\rho\,(1 - \rho) \le -(1 - \rho(0))\rho
$$

이다. $c = 1 - \rho(0) > 0$이라 하면 $t_0 \le t$에서 $\rho(t)\exp(ct)$의 도함수는 $0$ 이하이고, 따라서 $\rho(t) \le \rho(t_0)\exp(-c(t - t_0))$이며 $\rho(t) \to 0$이다. $v = \rho u \le \rho$이므로 $v \to 0$이고, $u = 1 - v - w \to 1$이다. 곧 $\varphi_x(t)$는 $e_1$로 수렴한다.
:::

:::exercise[먹이와 포식자의 주기해를 비율로 옮기기]
$$
A = \begin{pmatrix} 0 & -1 & 1 \\ 1 & 0 & -1 \\ 0 & 0 & 0 \end{pmatrix}
$$

이 정하는 [[replicator-equation|복제자 방정식]]을 생각하자. $\Psi$와 $\theta_y$는 [[replicator-lotka-volterra-equivalence|복제자 방정식과 로트카–볼테라 방정식]]의 것이다.

1. $A$에서 나오는 로트카–볼테라 방정식을 적어라. 이 복제자 방정식의 안쪽 평형점을 모두 구하여라.
2. $x$가 안쪽 점이고 평형점이 아니면 $\varphi_x$가 주기해임을 보여라.
3. 2에서 $y = \Psi(x)$이고 $P$가 $\theta_y$의 주기이면 $3P$가 $\varphi_x$의 주기임을 보여라.
4. 2의 해에서 한 주기 동안의 비율의 평균을 구하여라.
:::

:::solution
**1.** $r_1 = a_{1,3} - a_{3,3} = 1$, $r_2 = a_{2,3} - a_{3,3} = -1$이고, $A$의 셋째 행이 $0$이므로 $B$는 $A$의 왼쪽 위 $2 \times 2$ 부분이다. 그러므로 방정식은

$$
\begin{aligned}
y_1' &= y_1(1 - y_2), \\
y_2' &= y_2(y_1 - 1)
\end{aligned}
$$

이다. 이것은 $\alpha = 1$인 [[lotka-volterra-system|로트카–볼테라 방정식]]이다.

안쪽 점 $q$가 평형점인 것은 복제자 방정식과 로트카–볼테라 방정식의 (3)의 (i)에 의해 정확히 $\Psi(q)$가 위 방정식의 평형점일 때이다. $\Psi(q)$의 좌표는 모두 양수이고, 로트카–볼테라 방정식의 (2)에 의해 그런 평형점은 $(1, 1)$뿐이다. 따라서 안쪽 평형점은

$$
\Psi^{-1}(1, 1) = \Bigl(\frac13, \frac13, \frac13\Bigr)
$$

하나이다.

**2.** $y = \Psi(x)$의 좌표는 모두 양수이고, $x$가 평형점이 아니므로 $y \ne (1, 1)$이다. 로트카–볼테라 방정식의 (5)에 의해 $\theta_y$는 주기해이고 모든 실수에서 정의된다. $P$를 $\theta_y$의 주기라 하고, $\kappa$를 복제자 방정식과 로트카–볼테라 방정식의 (2)의 역함수라 하자. $T = \kappa(P)$라 하면 $T > 0$이고 그 항목의 (2)에 의해

$$
\Psi(\varphi_x(T)) = \theta_y(P) = y = \Psi(x)
$$

이다. $\varphi_x(T)$의 셋째 좌표도 양수이고 $\Psi$는 단사이므로 $\varphi_x(T) = x$이다. $x$가 평형점이 아니므로 $\varphi_x$는 주기해이고 $T$는 그 주기이다.

**3.** 로트카–볼테라 방정식의 (6)에 의해 $\theta_y$의 두 성분을 $0$부터 $P$까지 적분한 값은 모두 $P$이다. 그러므로

$$
\begin{aligned}
\kappa(P) &= \int_0^P \bigl(1 + \theta_{y,1} + \theta_{y,2}\bigr) \\
&= P + P + P = 3P
\end{aligned}
$$

이고, 2에 의해 이것은 $\varphi_x$의 주기이다.

**4.** $T$를 $\varphi_x$의 주기라 하고, $z = z_x(T)$를 $0$부터 $T$까지의 시간 평균이라 하자. [[time-averages-of-the-replicator-equation|복제자 방정식의 시간 평균과 안쪽 평형점]]의 (1)의 (i)에 의해 $z$는 안쪽 점이다. $\varphi_x(T) = x$이므로 그 (ii)의 오른쪽은 모든 $i$에서 $\ln 1 = 0$이다. 따라서 $(Az)_1 = (Az)_2 = (Az)_3$이고, 복제자 방정식의 (3)의 (i)에 의해 $z$는 평형점이다. 1에 의해 $z = \bigl(\frac13, \frac13, \frac13\bigr)$이다. 한 주기의 평균은 어느 주기해에서나 세 종류가 같다.
:::

:::exercise[세 종류가 모두 남는 조건]
$a$, $b$가 양수이고

$$
A = \begin{pmatrix} 0 & 2 & a \\ 2 & 0 & a \\ b & b & 0 \end{pmatrix}
$$

라 하자. $A$가 정하는 [[replicator-equation|복제자 방정식]]을 생각하자.

1. $\operatorname{Mix}_3$의 경계점인 평형점을 모두 구하여라.
2. 이 방정식이 [[average-lyapunov-function|영속적]]인 것은 정확히 $b > 1$일 때임을 보여라.
3. $b > 1$일 때, 안쪽 점에서 출발한 해의 시간 평균의 극한을 구하여라.
:::

:::solution
세 종류의 이득은 차례로 $2x_2 + ax_3$, $2x_1 + ax_3$, $b(x_1 + x_2)$이다.

**1.** 복제자 방정식의 (3)의 (i)에 의해 지지집합에서 이득이 같은 점을 찾으면 된다.

지지집합의 원소가 하나이면 $e_1$, $e_2$, $e_3$이다.

지지집합이 $\{1, 2\}$이면 $2x_2 = 2x_1$이므로 $q = \bigl(\frac12, \frac12, 0\bigr)$이다.

지지집합이 $\{1, 3\}$이면 $ax_3 = bx_1$이므로

$$
q' = \Bigl(\frac{a}{a + b}, 0, \frac{b}{a + b}\Bigr)
$$

이다. 첫째와 둘째 종류를 맞바꾸어도 행렬이 같으므로, 지지집합이 $\{2, 3\}$인 것은 $q'$의 첫째와 둘째 좌표를 맞바꾼 점 $q''$이다. 경계점인 평형점은 이 여섯이다.

**2.** $b > 1$이라 하자. 여섯 점마다 없는 종류의 이득에서 평균 이득을 뺀 값을 적는다.

- $e_1$의 평균 이득은 $0$이고, 둘째 종류는 $2$, 셋째 종류는 $b$이다. $e_2$도 같다.
- $e_3$의 평균 이득은 $0$이고, 첫째와 둘째 종류는 모두 $a$이다.
- $q$의 평균 이득은 $1$이고 셋째 종류의 이득은 $b$이므로 차는 $b - 1$이다.
- $q'$의 평균 이득은 $\frac{ab}{a + b}$이고 둘째 종류의 이득은 $\frac{2a}{a + b} + \frac{ab}{a + b}$이므로 차는 $\frac{2a}{a + b}$이다. $q''$도 같다.

모두 양수이다. 따라서 어느 안쪽 점 $p$로도 [[permanence-criterion-for-replicator|복제자 방정식의 영속성 판정]]의 (2)의 합이 양수이고, 그 (1)에 의해 이 방정식은 영속적이다.

$b \le 1$이라 하자. 안쪽 점 $x$가 평형점이면 첫째와 둘째 이득이 같으므로 $x_1 = x_2$이다. 이 수를 $u$라 하면 $x_3 = 1 - 2u$이고, 첫째와 셋째 이득이 같으므로

$$
\begin{aligned}
2u + a(1 - 2u) &= 2bu, \\
a(1 - 2u) &= 2u(b - 1)
\end{aligned}
$$

이다. $a > 0$이고 $1 - 2u > 0$이므로 아랫줄의 왼쪽은 양수인데 오른쪽은 $0$ 이하이다. 그러므로 안쪽 평형점이 없고, [[average-lyapunov-function|평균 랴푸노프 함수와 영속성]]의 (1)의 (ii)에 의해 이 방정식은 영속적이 아니다.

**3.** $b > 1$이면 2의 식에서

$$
\begin{aligned}
u &= \frac{a}{2(a + b - 1)}, \\
1 - 2u &= \frac{b - 1}{a + b - 1}
\end{aligned}
$$

이고 두 수는 양수이다. 거꾸로 $(u, u, 1 - 2u)$에서 세 이득이 같으므로, 이 점이 하나뿐인 안쪽 평형점이다. 방정식이 영속적이므로 평균 랴푸노프 함수와 영속성의 (1)의 (ii)에 의해 시간 평균은 이 점으로 수렴한다.
:::

:::exercise[평형점을 먼저 정한 하이퍼사이클]
$n$은 $2$ 이상인 자연수이다.

1. $q$가 $\operatorname{Mix}_n$의 안쪽 점이고 $c$가 양수라 하자. 안쪽 평형점이 $q$이고 그곳의 평균 이득이 $c$인 [[hypercycle-equation|하이퍼사이클]]의 비율 $k_1, \dots, k_n$이 정확히 하나 있음을 보이고, 그 비율을 구하여라.
2. $n = 3$이고 $q = \bigl(\frac12, \frac13, \frac16\bigr)$, $c = 1$일 때 $k_1, k_2, k_3$을 구하여라.
3. $n = 3$인 하이퍼사이클에서 $x \in \operatorname{Mix}_3$이 $x_3 = 0$, $0 < x_1$, $0 < x_2$를 만족하면 $\varphi_x(t)$가 $e_2$로 수렴함을 보여라. 이것이 하이퍼사이클이 영속적이라는 것과 어긋나지 않는 까닭을 적어라.
:::

:::solution
**1.** $k_1, \dots, k_n$이 그런 비율이라 하자. [[replicator-equation|복제자 방정식]]의 (3)의 (iii)에 의해 $q$에서 모든 이득이 평균 이득 $c$와 같다. $i + 1$번째 이득은 $k_{i+1}q_i$이므로

$$
k_{i+1} = \frac{c}{q_i}
$$

이다. 번호는 순환하는 것으로 읽으며 $k_1 = \frac{c}{q_n}$이다. 거꾸로 이렇게 정한 $k_1, \dots, k_n$은 양수이고 $q$에서 모든 이득이 $c$이므로, 같은 (3)의 (iii)에 의해 $q$는 평형점이고 평균 이득은 $c$이다. 안쪽 평형점은 하이퍼사이클의 (1)에 의해 이것뿐이다.

**2.** $k_2 = \frac{1}{q_1} = 2$, $k_3 = \frac{1}{q_2} = 3$, $k_1 = \frac{1}{q_3} = 6$이다. 확인하면 $s = \frac16 + \frac12 + \frac13 = 1$이고 평균 이득은 $\frac1s = 1$이다.

**3.** 복제자 방정식의 (1)의 (ii)에 의해 $\varphi_x = (u, v, 0)$이고 $u$, $v$는 늘 양수이며 $u + v = 1$이다. 첫째 이득은 $k_1 \cdot 0 = 0$이고 둘째 이득은 $k_2u$이다. $\rho = v/u$라 하면 $u = \frac{1}{1 + \rho}$이고 복제자 방정식의 (4)에 의해

$$
\rho' = k_2u\rho = k_2\Bigl(1 - \frac{1}{1 + \rho}\Bigr) > 0
$$

이다. 그러므로 $\rho$는 순증가이고, $0 \le t$이면 $\rho(t) \ge \rho(0)$이므로

$$
\rho'(t) \ge k_2\Bigl(1 - \frac{1}{1 + \rho(0)}\Bigr)
$$

이다. 오른쪽은 $t$와 상관없는 양수이다. 그것을 $m$이라 하면 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)을 $\rho(t) - mt$에 써서 $\rho(t) \ge \rho(0) + mt$를 얻는다. 따라서 $u = \frac{1}{1 + \rho} \to 0$이고 $v \to 1$이다. 곧 $\varphi_x(t)$는 $e_2$로 수렴한다.

영속적이라는 것은 안쪽 점에서 출발한 해에 대한 말이고, $x$는 안쪽 점이 아니다. 셋째 종류가 조금이라도 있으면 사정이 다르다. $e_2$에서 셋째 종류의 이득은 $k_3$이고 평균 이득은 $0$이므로 셋째 성장률이 양수이다. 그래서 [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 (3)의 (ii)에 의해 안쪽 점에서 출발한 해는 $e_2$로 수렴하지 않는다.
:::
