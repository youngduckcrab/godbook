---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[어느 결과를 쓸 것인가]
다음마다 이 단원의 어느 결과를 쓰면 되는지 고르고, 묻는 것에 답하라. 쓸 수 없으면 까닭을 적어라. $T > 0$이고 힘은 시각에 대하여 연속이다.

1. 평면의 유계 열린집합에서 갈레르킨 근사 $u_m$을 계산하였다. 해로 수렴하게 하려면 부분열을 골라야 하는가?
2. 평면에서 약한 해의 등식만 확인한 $u$가 있다. 에너지 부등식은 확인하지 않았다. $u(t)$는 $H$의 노름으로 연속인가?
3. 3차원 주기 상자에서 $[0, T]$까지 고전적인 주기해 $(v, p)$를 알고 있고 평균은 늘 $0$이다. 처음 속도와 힘이 같은 르레–호프 약한 해가 $v$와 다를 수 있는가?
4. 3차원에서 처음 속도와 힘이 같은 르레–호프 약한 해 $u$, $v$가 있다. 둘 다 $\int_0^T\lVert \mathsf{D}\cdot \rVert^2 < \infty$라는 것만 안다. $u = v$인가?
5. 3차원의 르레–호프 약한 해를 시각 $a > 0$에서 끊고 $u(a)$에서 다시 시작하면 그것도 르레–호프 약한 해인가?
:::

:::solution
**1.** 고를 필요가 없다. [[uniqueness-of-weak-solutions-in-the-plane|평면의 약한 해는 하나뿐이다]]의 (4)에 의해 근사 전체가 하나뿐인 약한 해로 수렴한다. 3차원에서는 [[existence-of-leray-hopf-solutions|르레–호프 약한 해의 존재]]의 (2)가 부분열의 수렴만 준다.

**2.** 연속이다. 평면의 약한 해의 유일성 정리의 (1)은 에너지 부등식을 가정하지 않고 모든 약한 해가 $C([0, T]; H)$의 원소이며 에너지 등식을 만족한다고 말한다.

**3.** 다를 수 없다. [[leray-hopf-weak-solution|르레–호프 약한 해]]의 (5)의 (ii)에 의해 $v$는 약한 해이다. $\partial_jv_i$가 $\mathbb{R}^3 \times [0, T]$에서 연속이고 주기적이므로 $\lVert \mathsf{D}v(t) \rVert$는 유계이고 연속이며 $\int_0^T\lVert \mathsf{D}v \rVert^4 < \infty$이다. 곧 $v$는 [[weak-strong-uniqueness-for-navier-stokes|약한 해와 좋은 해의 일치]]의 좋은 해이고, 그 항목의 (2)를 쓴다.

**4.** 이 단원의 결과로는 답할 수 없다. 약한 해와 좋은 해의 일치의 (2)를 쓰려면 둘 가운데 하나에서 $\int_0^T\lVert \mathsf{D}v \rVert^4$이 유한해야 한다. 평면의 유일성 정리는 $n = 2$에서만 쓴다.

**5.** 모든 $a$에서 그렇다고 말할 수 없다. 르레–호프 약한 해의 (2)에 의해 다시 시작한 것은 약한 해이다. 그러나 에너지 부등식은 $0$에서 시작한 것만 가정했으므로 $a$에서 시작하는 부등식이 따라 나오지 않는다. 르레–호프 약한 해의 존재의 (4)는 그 항목의 (2)로 얻은 해에서, 어떤 영집합 밖의 $a$에 대하여 그렇다고 말한다.
:::

:::exercise[둥근 접시에 담은 물과 글리세린]
반지름이 $a = 10\ \mathrm{cm}$인 원판 $\Omega$에서 평면 흐름을 생각한다. 벽에서 멈추고 힘은 없다. 물은 $\nu = 10^{-6}\ \mathrm{m^2/s}$, 글리세린은 $\nu = 10^{-3}\ \mathrm{m^2/s}$로 둔다. 처음 속도 $v(0)$의 제곱평균제곱근은 $1\ \mathrm{cm/s}$이다. 곧 $\lVert v(0) \rVert^2 = \pi a^2 \cdot 10^{-4}\ \mathrm{m^2/s^2}$이다.

1. $\lambda_1(V(\Omega)) > 5.76/a^2$임을 보여라.
2. 운동에너지가 처음의 $1\%$ 이하임을 보장하는 시각을 물과 글리세린에서 구하라.
3. 처음 속도가 조금 다른 흐름 $u$를 견준다. 평면의 약한 해의 유일성 정리의 (3)이 주는 $\lVert u(t) - v(t) \rVert / \lVert u(0) - v(0) \rVert$의 한계를 두 유체에서 구하라.
4. 물에서 3의 수가 말해 주는 것과 말해 주지 않는 것을 적어라.
:::

:::solution
**1.** $v \in V(\Omega)$에 대하여 $w(y) = v(ay)$로 두면 $w$는 단위 원판 $B$의 $V(B)$의 원소이다. $\mathcal{V}(\Omega)$의 원소에서 분명하고 극한으로 옮겨진다. 변수를 바꾸면 $\lVert v \rVert^2 = a^2\lVert w \rVert^2$, $\lVert \mathsf{D}v \rVert^2 = \lVert \mathsf{D}w \rVert^2$이다. 그러므로 $\lambda_1(V(\Omega)) = a^{-2}\lambda_1(V(B))$이고, [[stokes-eigenfunctions|스토크스 고유함수]]의 (3)에 의해 이 값은 $5.76/a^2 = 576\ \mathrm{m^{-2}}$보다 크다.

**2.** [[uniqueness-of-weak-solutions-in-the-plane|평면의 약한 해는 하나뿐이다]]의 (3)에서 $\lVert v(t) \rVert^2 \le e^{-2\nu\lambda_1t}\lVert v(0) \rVert^2$이다. $e^{-2\nu\lambda_1t} \le 0.01$이면 되므로
$$
t = \frac{\ln 100}{2\nu \cdot 576\ \mathrm{m^{-2}}}
$$
이면 충분하다. 물에서는 약 $4.0 \times 10^3\ \mathrm{s}$, 곧 $67$분이고 글리세린에서는 약 $4.0\ \mathrm{s}$이다.

**3.** (D)에서 $c_2^2 = \frac12$이므로 한계는 $\exp\Bigl(\dfrac{\lVert v(0) \rVert^2}{16\nu^2}\Bigr)$이다. $\lVert v(0) \rVert^2 = 3.14 \times 10^{-6}\ \mathrm{m^4/s^2}$이므로 지수는 물에서 $1.96 \times 10^5$, 글리세린에서 $0.196$이다. 글리세린의 한계는 $e^{0.196} = 1.22$이고, 물의 한계는 자릿수가 $8$만 개가 넘는 수이다.

**4.** 물에서도 같은 처음 속도에서는 흐름이 하나뿐이고, 처음의 차이를 줄이면 나중의 차이도 줄어든다. 그러나 이 수로는 $u$에서 $v$를 실제로 예측할 수 없다. 한계가 크다고 해서 차이가 정말 그만큼 자란다는 뜻도 아니다. 실제로 두 흐름은 모두 줄어드므로 $\lVert u(t) - v(t) \rVert \le e^{-\nu\lambda_1t}(\lVert u(0) \rVert + \lVert v(0) \rVert)$이고, $67$분 뒤에는 처음 크기의 합의 $10\%$ 이하이다.
:::

:::exercise[세게 비틀리는 시간은 짧다]
$n = 3$, $f = 0$이고 $u$가 $[0, T]$에서의 르레–호프 약한 해라 하자. 처음 속도는 $u_0 \ne 0$이다.

1. $M > 0$이고, $[0, T]$에 포함되며 서로 겹치지 않는 구간 $[a_1, b_1], \dots, [a_r, b_r]$에서 어떤 영집합을 빼면 $\lVert \mathsf{D}u \rVert^2 \ge M$이라 하자. 이 구간들의 길이의 합이 $\dfrac{\lVert u_0 \rVert^2}{2\nu M}$ 이하임을 증명하라.
2. 영집합 $N$이 무엇이든, $\lVert \mathsf{D}u(s) \rVert^2 \le \dfrac{\lVert u_0 \rVert^2}{\nu T}$인 $s \in [0, T] - N$이 있음을 증명하라.
3. 부피가 $1\ \mathrm{m^3}$인 통 속의 물($\nu = 10^{-6}\ \mathrm{m^2/s}$)이 제곱평균제곱근 속도 $0.1\ \mathrm{m/s}$로 움직이기 시작한다. 기울기의 제곱평균제곱근이 $100\ \mathrm{s^{-1}}$ 이상인 시간은 모두 얼마까지인가?
:::

:::solution
**1.** [[leray-hopf-weak-solution|르레–호프 약한 해]]의 에너지 부등식에서 $f = 0$으로 두고 $\lVert u(T) \rVert^2 \ge 0$을 버리면
$$
\int_0^T\lVert \mathsf{D}u \rVert^2\,ds \le \frac{\lVert u_0 \rVert^2}{2\nu}
$$
이다. 피적분함수가 $0$ 이상이므로 왼쪽은 구간마다의 적분의 합 이상이고, 적분은 영집합에서의 값에 따르지 않으므로 이 합은 $M\sum_{i}(b_i - a_i)$ 이상이다. 양변을 $M$으로 나눈다.

**2.** 그런 $s$가 없다고 하자. 그러면 $[0, T] - N$의 모든 $s$에서 $u(s) \notin V$이거나 $\lVert \mathsf{D}u(s) \rVert^2 > M$이다. 여기서 $M = \lVert u_0 \rVert^2/(\nu T)$이다. [[weakly-continuous-functions-with-finite-dissipation|약하게 연속이고 소산이 유한한 함수]]의 (2)의 (i)에 의해 $u(s) \notin V$인 $s$는 영집합을 이루고, 두 영집합의 합집합도 영집합이다. 따라서 구간 $[0, T]$ 하나에 1을 쓸 수 있고
$$
T \le \frac{\lVert u_0 \rVert^2}{2\nu M} = \frac T2
$$
이다. $T > 0$이므로 모순이다.

**3.** $\lVert u_0 \rVert^2 = 0.01\ \mathrm{m^5/s^2}$이고 $M = 10^4\ \mathrm{s^{-2}} \cdot 1\ \mathrm{m^3}$이다. 1의 한계는
$$
\frac{0.01}{2 \cdot 10^{-6} \cdot 10^4}\ \mathrm{s} = 0.5\ \mathrm{s}
$$
이다. 기울기가 큰 동안에는 점성이 에너지를 빨리 태우는데, 태울 에너지가 정해져 있어서 그런 시간이 길 수 없다. 이 계산은 그 짧은 시간 안에 $\lVert \mathsf{D}u \rVert$가 얼마나 커지는지는 말해 주지 않는다.
:::

:::exercise[처음 속도와 힘이 함께 다를 때]
$\Omega \subset \mathbb{R}^2$가 공집합이 아닌 유계 열린집합이고 틀은 (D)이다. $u$와 $v$가 $[0, T]$에서의 약한 해이고 힘은 각각 $f$와 $g$라 하자. $w = u - v$, $h = f - g$로 쓴다.

1. 모든 $t \in [0, T]$에서
   $$
   \begin{aligned}
   &\lVert w(t) \rVert^2 + 2\nu\int_0^t\lVert \mathsf{D}w \rVert^2 \\
   &= \lVert w(0) \rVert^2 \\
   &\quad + 2\int_0^t\bigl(\langle h, w \rangle - b(w, v, w)\bigr)
   \end{aligned}
   $$
   임을 보여라.
2. 모든 $t \in [0, T]$에서
   $$
   \begin{aligned}
   \lVert w(t) \rVert^2 &\le \Bigl(\lVert w(0) \rVert^2 \\
   &\quad + \frac{1}{\nu\lambda_1}\int_0^t\lVert h \rVert^2\Bigr)E(t), \\
   E(t) &= \exp\Bigl(\frac{1}{2\nu}\int_0^t\lVert \mathsf{D}v \rVert^2\Bigr)
   \end{aligned}
   $$
   임을 보여라.
3. $h = 0$일 때 평면의 약한 해의 유일성 정리의 (2)와 견주어라.
:::

:::solution
**1.** [[leray-hopf-weak-solution|르레–호프 약한 해]]의 (1)에 의해 $w$는 변화율의 계수 $-\nu\lambda_kc_k(w) + g_k$를 갖고
$$
\begin{aligned}
g_k &= -b(u, u, e_k) + b(v, v, e_k) \\
&\quad + \langle h, e_k \rangle
\end{aligned}
$$
이다. $y = \sum_{k \le K}y_ke_k$이면 [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]]의 (1)과 $\lVert y \rVert \le \lambda_1^{-1/2}\lVert \mathsf{D}y \rVert$에 의해
$$
\begin{aligned}
&\Bigl(\sum_{k \le K}g_ky_k\Bigr)^2 \le m\lVert \mathsf{D}y \rVert^2, \\
&m = 3\Bigl(N(u)^4 + N(v)^4 \\
&\qquad + \frac{\lVert h \rVert^2}{\lambda_1}\Bigr)
\end{aligned}
$$
이다. 같은 (1)에서 $N(u)^4 \le \frac12\lVert u \rVert^2\lVert \mathsf{D}u \rVert^2$이고 $\lVert u \rVert$는 유계이므로 $m$은 적분가능하다([[weakly-continuous-functions-with-finite-dissipation|약하게 연속이고 소산이 유한한 함수]]의 (3)의 (iii)). 그러므로 [[energy-identity-for-coefficient-systems|계수로 적은 에너지 등식]]의 (3)을 쓸 수 있다. 거의 모든 $s$에서 $V$의 수렴 $P_Kw \to w$와 삼중선형 형식의 (4)에 의해
$$
\begin{aligned}
G_w &= -b(u, u, w) + b(v, v, w) \\
&\quad + \langle h, w \rangle \\
&= -b(w, v, w) + \langle h, w \rangle
\end{aligned}
$$
이다.

**2.** (D)에서 $c_2 = 2^{-1/2}$이므로
$$
\begin{aligned}
&2\lvert b(w, v, w) \rvert \\
&\le \sqrt2\,\lVert w \rVert\lVert \mathsf{D}w \rVert\lVert \mathsf{D}v \rVert \\
&\le \nu\lVert \mathsf{D}w \rVert^2 + \frac{1}{2\nu}\lVert \mathsf{D}v \rVert^2\lVert w \rVert^2, \\
&2\lvert\langle h, w \rangle\rvert \\
&\le 2\lVert h \rVert\lambda_1^{-1/2}\lVert \mathsf{D}w \rVert \\
&\le \nu\lVert \mathsf{D}w \rVert^2 + \frac{1}{\nu\lambda_1}\lVert h \rVert^2
\end{aligned}
$$
이다. 1에 넣으면 $2\nu\int_0^t\lVert \mathsf{D}w \rVert^2$이 지워지고
$$
\begin{aligned}
\lVert w(t) \rVert^2 &\le \lVert w(0) \rVert^2 + \frac{1}{\nu\lambda_1}\int_0^t\lVert h \rVert^2 \\
&\quad + \int_0^t\frac{\lVert \mathsf{D}v \rVert^2}{2\nu}\lVert w \rVert^2
\end{aligned}
$$
이다. 앞의 두 항의 합은 $t$에 대하여 단조증가이므로 계수로 적은 에너지 등식의 (5)의 (i)에서 2를 얻는다.

**3.** [[uniqueness-of-weak-solutions-in-the-plane|평면의 약한 해는 하나뿐이다]]의 (2)에서는 지수의 계수가 $\frac{1}{4\nu}$인데 여기서는 $\frac{1}{2\nu}$이다. 2에서는 점성의 항을 반으로 나누어 하나를 힘의 차를 누르는 데 썼다. $h = 0$이면 그 반도 대류항에 쓸 수 있어 상수가 좋아진다. $w(0) = 0$이고 $h = 0$이면 두 식 모두 $w = 0$을 준다.
:::

:::exercise[약한 힘은 처음 속도를 잊게 한다]
앞 문제의 틀 (D)에서 $n = 2$이고 힘 $f : [0, \infty) \to \mathbf{L}^2(\Omega)^2$이 연속이며 모든 $t$에서 $\lVert f(t) \rVert \le F$라 하자. $u$와 $v$는 힘이 $f$인 $[0, \infty)$에서의 약한 해이고 $w = u - v$이다.

1. 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   &\lVert w(t) \rVert^2 \le \lVert w(0) \rVert^2 \\
   &\quad \cdot\exp\Bigl(-\nu\lambda_1t + \frac{1}{2\nu}\int_0^t\lVert \mathsf{D}v \rVert^2\Bigr)
   \end{aligned}
   $$
   임을 보여라.
2. $F < \sqrt2\,\nu^2\lambda_1$이면 양수 $\delta$와, $\nu$와 $\lVert v(0) \rVert$만으로 정해지는 $C$가 있어 $\lVert w(t) \rVert^2 \le Ce^{-\delta t}\lVert w(0) \rVert^2$임을 보여라.
3. 2에 더해 $f$가 시각에 따르지 않는다고 하자. 모든 약한 해가 같은 정상 약한 해로 다가감을 보이고, 2의 조건을 작은 자료의 유일성 정리의 조건과 견주어라.
:::

:::solution
**1.** 앞 문제의 1에서 $h = 0$으로 두고 2의 첫 어림만 쓴다. $w$의 에너지 등식은 $\lVert w(t) \rVert^2 = \lVert w(0) \rVert^2 + \int_0^tr$의 꼴이고, $r = -2\nu\lVert \mathsf{D}w \rVert^2 - 2b(w, v, w)$는 적분가능하며 거의 어디서나
$$
\begin{aligned}
r &\le -\nu\lVert \mathsf{D}w \rVert^2 + \frac{1}{2\nu}\lVert \mathsf{D}v \rVert^2\lVert w \rVert^2 \\
&\le \Bigl(-\nu\lambda_1 + \frac{1}{2\nu}\lVert \mathsf{D}v \rVert^2\Bigr)\lVert w \rVert^2
\end{aligned}
$$
이다. $z(t) = e^{\nu\lambda_1t}\lVert w(t) \rVert^2$으로 두면 [[energy-identity-for-coefficient-systems|계수로 적은 에너지 등식]]의 (1)의 (iii)에 의해
$$
\begin{aligned}
z(t) &= z(0) + \int_0^te^{\nu\lambda_1s} \\
&\quad \cdot(r + \nu\lambda_1\lVert w \rVert^2)\,ds \\
&\le z(0) + \int_0^t\frac{1}{2\nu}\lVert \mathsf{D}v \rVert^2z\,ds
\end{aligned}
$$
이다. 그 항목의 (5)의 (i)에서 $z(t) \le z(0)\exp\bigl(\frac{1}{2\nu}\int_0^t\lVert \mathsf{D}v \rVert^2\bigr)$이다.

**2.** 평면의 약한 해는 르레–호프 약한 해이므로([[uniqueness-of-weak-solutions-in-the-plane|평면의 약한 해는 하나뿐이다]]의 (1)) [[leray-hopf-weak-solution|르레–호프 약한 해]]의 (3)에서
$$
\nu\int_0^t\lVert \mathsf{D}v \rVert^2 \le \lVert v(0) \rVert^2 + \frac{F^2t}{\nu\lambda_1}
$$
이다. 1의 지수는 $\dfrac{\lVert v(0) \rVert^2}{2\nu^2} - \delta t$ 이하이고
$$
\delta = \nu\lambda_1 - \frac{F^2}{2\nu^3\lambda_1}
$$
이다. $\delta > 0$인 것은 정확히 $F^2 < 2\nu^4\lambda_1^2$일 때이다. $C = \exp\bigl(\lVert v(0) \rVert^2/(2\nu^2)\bigr)$으로 둔다.

**3.** $\ell(z) = \langle f, z \rangle$의 정상 약한 해 $v$는 [[existence-of-steady-navier-stokes-solutions|정상해의 존재]]의 (1)에 의해 있다. 시각에 따르지 않는 $v$는 약한 해의 등식의 양변을 $0$으로 만들므로 $[0, \infty)$에서의 약한 해이다. 2에서 모든 약한 해 $u$는 $\lVert u(t) - v \rVert^2 \le Ce^{-\delta t}\lVert u(0) - v \rVert^2$을 만족한다. 정상 약한 해가 둘이면 그 차는 줄어들지 않으면서 이 부등식을 만족해야 하므로 둘은 같다.

[[uniqueness-for-small-steady-flows|작은 자료의 정상해는 하나뿐이다]]의 (2)의 조건은 $\kappa\lvert\ell\rvert_* < \nu^2$이다. $\kappa = (2\lambda_1)^{-1/2}$이고 $\lvert\ell\rvert_* \le \lambda_1^{-1/2}F$이므로 $F < \sqrt2\,\nu^2\lambda_1$이면 이 조건이 성립한다. 같은 크기의 힘에서, 정상해가 하나뿐일 뿐 아니라 어디서 시작한 흐름이든 그리로 간다.
:::

:::exercise[되풀이되는 힘과 되풀이되는 흐름]
앞 문제의 2의 가정에 더해 $\tau > 0$이 있어 모든 $t \ge 0$에서 $f(t + \tau) = f(t)$라 하자. 앞 문제의 결과를 써서 다음을 보여라.

1. $u$가 힘이 $f$인 약한 해이면 수열 $u(k\tau)$($k = 0, 1, 2, \dots$)는 $H$에서 수렴한다.
2. 그 극한 $a$에서 시작한 약한 해 $v$는 모든 $t \ge 0$에서 $v(t + \tau) = v(t)$이다.
3. 주기가 $\tau$인 약한 해는 $v$ 하나이고, 모든 약한 해가 $v$로 다가간다.
:::

:::solution
**1.** $u^\tau(t) = u(t + \tau)$는 [[leray-hopf-weak-solution|르레–호프 약한 해]]의 (2)에 의해 힘이 $f(t + \tau) = f(t)$인 약한 해이다. 앞 문제의 2를 $u^\tau$와 $u$에 쓰면
$$
\begin{aligned}
&\lVert u(t + \tau) - u(t) \rVert \\
&\le C^{1/2}e^{-\delta t/2}\lVert u(\tau) - u(0) \rVert
\end{aligned}
$$
이다. $t = k\tau$로 두면 이웃한 두 항의 거리가 공비 $e^{-\delta\tau/2} < 1$인 등비수열로 눌린다. 그러므로 $(u(k\tau))$는 코시 수열이고, $H$는 완비이므로 수렴한다.

**2.** $a = \lim_ku(k\tau)$라 하자. $v$는 처음 속도가 $a$인 하나뿐인 약한 해이고, $s$에서의 값이 $u(k\tau + s)$인 함수는 처음 속도가 $u(k\tau)$이고 힘이 $f$인 약한 해이다. 앞 문제의 2에서, 기준이 되는 해를 $v$로 두면
$$
\begin{aligned}
&\lVert u(k\tau + \tau) - v(\tau) \rVert \\
&\le C^{1/2}\lVert u(k\tau) - a \rVert
\end{aligned}
$$
이다. 여기서 $C$는 $\lVert a \rVert$로 정해져 $k$에 따르지 않는다. $k \to \infty$로 보내면 $v(\tau) = a = v(0)$이다. $v(t + \tau)$와 $v(t)$는 처음 속도와 힘이 같은 약한 해이므로 [[uniqueness-of-weak-solutions-in-the-plane|평면의 약한 해는 하나뿐이다]]의 (2)에 의해 같다.

**3.** 앞 문제의 2에 의해 모든 약한 해 $u$에서 $\lVert u(t) - v(t) \rVert \to 0$이다. $u$도 주기가 $\tau$이면 $\lVert u(t) - v(t) \rVert$는 주기가 $\tau$이고 $0$으로 수렴하므로 늘 $0$이다.

$f$가 시각에 따르지 않으면 모든 $\tau > 0$을 쓸 수 있으므로 $v$는 시각에 따르지 않는다. 이때 $v$는 앞 문제의 3의 정상 약한 해이다.
:::

:::exercise[평균이 0 인 떨림이 남기는 힘]
$n = 2$이고 틀은 주기 상자 (P)이다. $m \ge 2$인 자연수마다
$$
\psi_m = \frac1m\sin(x_1 + x_2)\sin(mx_2)
$$
와 $u_m = J_Q\nabla^\perp\psi_m$을 생각한다. $\nabla^\perp\psi = (\partial_2\psi, -\partial_1\psi)$이다.

1. $(u_m)$이 $H_{\mathrm{per}}$에서 $0$으로 약하게 수렴함을 보여라.
2. $\varphi = (\sin 2(x_1 + x_2), -\sin 2(x_1 + x_2))$로 두면 $b(u_m, u_m, J_Q\varphi) \to \pi^2$임을 보여라. $b(0, 0, J_Q\varphi) = 0$이므로 비선형항은 약한 극한과 바꿀 수 없다.
3. 갈레르킨 근사의 극한을 잡을 때에는 비선형항의 극한을 얻는다. 거기서 쓰는 가정 가운데 어느 것이 여기서 깨지는가?
:::

:::solution
$s = x_1 + x_2$로 쓰면
$$
\begin{aligned}
(u_m)_1 &= \sin s\cos(mx_2) \\
&\quad + \frac1m\cos s\sin(mx_2), \\
(u_m)_2 &= -\frac1m\cos s\sin(mx_2)
\end{aligned}
$$
이다.

**1.** 곱을 합으로 고치면 $u_m$의 성분은 $\sin$과 $\cos$에 $x_1 + (1 \pm m)x_2$를 넣은 것의 일차결합이다. 그러므로 평균이 $0$이고 발산이 $0$이며 $u_m \in H_{\mathrm{per}}$이다. [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 (4)의 기저 원소를 하나 고르면 그 파수는 $m$이 클 때 $(1, 1 \pm m)$과 다르므로 내적이 $0$이다. $\lvert (u_m)_1 \rvert \le 2$, $\lvert (u_m)_2 \rvert \le 1$이므로 $\lVert u_m \rVert$은 유계이다. [[weak-convergence-in-a-hilbert-space|힐베르트 공간의 약한 수렴]]의 (4)의 (i)에서 $u_m$은 $0$으로 약하게 수렴한다.

**2.** $\partial_1\varphi_1 + \partial_2\varphi_2 = 0$이므로 $\varphi \in \mathcal{V}_{\mathrm{per}}$이다. $(u_m)_2$는 $1/m$ 이하이므로
$$
\begin{aligned}
&b(u_m, u_m, J_Q\varphi) \\
&= -\sum_{i,j}\int_Q(u_m)_j(u_m)_i\,\partial_j\varphi_i
\end{aligned}
$$
에서 $i = j = 1$이 아닌 항은 $0$으로 간다. 남는 항에서도 $(u_m)_1^2$을 $\sin^2s\cos^2(mx_2)$로 바꾼 오차는 $0$으로 간다. $\cos^2(mx_2) = \frac12 + \frac12\cos(2mx_2)$이고 $\partial_1\varphi_1 = 2\cos 2s$이므로 남는 적분은
$$
\begin{aligned}
&-\int_Q\sin^2s\cos 2s\,dx \\
&\quad - \int_Q\sin^2s\cos 2s\cos(2mx_2)\,dx
\end{aligned}
$$
이다. 둘째 적분은 $x_1$에 대하여 먼저 적분하면 안쪽이 $x_2$와 관계없는 수이고, $\cos(2mx_2)$의 적분이 $0$이므로 $0$이다. $\sin^2s\cos 2s = \frac12\cos 2s - \frac12\cos^22s$이고 $\int_Q\cos 2s = 0$, $\int_Q\cos^22s = 2\pi^2$이므로 첫 항은 $\pi^2$이다.

**3.** 깨지는 것은 소산의 고른 어림이다. [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]]의 (5)는 $\lVert \mathsf{D}u_m \rVert \le M$을 가정한다. 여기서는 $\lVert \mathsf{D}u_m \rVert = \lVert \operatorname{lap}\psi_m \rVert$이고
$$
\begin{aligned}
&\operatorname{lap}\psi_m = -\Bigl(m + \frac2m\Bigr)\sin s\sin(mx_2) \\
&\quad + 2\cos s\cos(mx_2)
\end{aligned}
$$
이므로 이 값은 $m$에 견주어 커진다. 시각에 따르는 경우에도 같다. [[weakly-continuous-functions-with-finite-dissipation|약하게 연속이고 소산이 유한한 함수]]의 (4)와 (5)는 $\int_0^T\lVert \mathsf{D}u_m \rVert^2 \le M$을 가정하고 $\int_0^T\lVert u_m - u \rVert^2 \to 0$을 얻는다. 갈레르킨 근사에서는 에너지 등식이 이 $M$을 준다. 위의 $u_m$에서는 $\lVert u_m \rVert^2 \to \int_Q\sin^2s\cos^2(mx_2) = \pi^2$이므로 $u_m$이 $H$의 노름으로 $0$에 다가가지 않는다.

속도의 평균이 사라져도 속도의 곱의 평균은 남는다. 2의 극한은 힘 $-\partial_1(\frac12\sin^2s)\,(1, 0)$이 있는 것처럼 느린 흐름에 작용한다.
:::
