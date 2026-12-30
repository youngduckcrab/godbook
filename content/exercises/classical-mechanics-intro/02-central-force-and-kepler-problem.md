---
written_by: Claude
status: reviewed
sources:
  - ref: brauner-analytical-mechanics
    loc: "Problem 2.5 (p.56) — 문제 '거리의 제곱에 반비례하는 항을 더한 케플러 문제'와 같은 퍼텐셜(−k/r 에 1/r² 의 상수배를 더한 것)과 같은 물음(가까운 점이 한 바퀴마다 얼마나 옮겨 가는가). 문헌은 더한 항이 작다고 하고 비네 방정식으로 푼다"
added: 2026-12-30
---

:::exercise[한 순간의 상태에서 타원 알아내기]
케플러 문제 $y'' = -15\lVert y \rVert^{-3}y$의 최대 해 $y$가 $y(0) = (2, 2, 1)$, $y'(0) = (-1, 1, 2)$를 만족한다.

1. 에너지 $E$, 각운동량 $L$, 라플라스–룽게–렌츠 벡터 $A$를 구하라.
2. $y$의 자취가 타원임을 보이고 이심률, 긴반지름, 반통경, 주기를 구하라.
3. 원점에서 가장 가까운 자취의 점과 가장 먼 점을 구하라.
4. $s$가 양수이고, 처음 자리는 그대로 두고 처음 속도를 $s(-1, 1, 2)$로 바꾼다고 하자. 자취가 타원인 $s$를 모두 구하라.
:::

:::solution
**1.** $\lVert y(0) \rVert = 3$이고 $\lVert y'(0) \rVert^2 = 6$이다. [[laplace-runge-lenz-vector|케플러 문제와 라플라스–룽게–렌츠 벡터]]의 정의에 넣으면
$$
\begin{aligned}
E &= \tfrac{1}{2} \cdot 6 - \tfrac{15}{3} = -2, \\
L &= (2, 2, 1) \times (-1, 1, 2) \\
&= (3, -5, 4), \\
A &= (-1, 1, 2) \times (3, -5, 4) \\
&\quad - \tfrac{15}{3}(2, 2, 1) \\
&= (14, 10, 2) - (10, 10, 5) \\
&= (4, 0, -3)
\end{aligned}
$$
이다. 확인하면 $\lVert L \rVert^2 = 50$이고, 같은 항목의 (3)의 양변은 $\lVert A \rVert^2 = 25$와 $15^2 + 2 \cdot (-2) \cdot 50 = 25$이다.

**2.** $L \ne 0$이고 $E < 0$이므로 [[kepler-orbits-and-hodograph|케플러 문제의 자취와 속도의 원]]의 (2)에 의해 $y$의 값은 타원 위에 있고, [[elliptic-kepler-motion|타원 운동과 케플러 방정식]]의 (3)에 의해 자취는 그 타원 전체이다. 이심률은 $\varepsilon = \lVert A \rVert/15 = \frac{1}{3}$, 긴반지름은 $a = -15/(2E) = \frac{15}{4}$, 반통경은 $p = 50/15 = \frac{10}{3}$이다. $a(1 - \varepsilon^2) = \frac{15}{4} \cdot \frac{8}{9} = \frac{10}{3}$으로 맞는다. 주기는 타원 운동과 케플러 방정식의 (4)에 의해
$$
\begin{aligned}
T &= 2\pi\sqrt{\frac{a^3}{15}} = 2\pi\sqrt{\frac{225}{64}} \\
&= \frac{15\pi}{4}
\end{aligned}
$$
이다.

**3.** $\varepsilon^{-1}\mathbf{e} = A/\lVert A \rVert = \frac{1}{5}(4, 0, -3)$이다. [[focal-conic|초점과 이심률로 쓴 이차곡선]]의 (5)에 의해 가장 가까운 점은
$$
\begin{aligned}
&\frac{p}{1 + \varepsilon} \cdot \tfrac{1}{5}(4, 0, -3) \\
&\quad = \tfrac{5}{2} \cdot \tfrac{1}{5}(4, 0, -3) \\
&\quad = \bigl(2, 0, -\tfrac{3}{2}\bigr)
\end{aligned}
$$
이고 가장 먼 점은
$$
-\frac{p}{1 - \varepsilon} \cdot \tfrac{1}{5}(4, 0, -3) = (-4, 0, 3)
$$
이다. 원점에서의 거리는 각각 $\frac{5}{2}$와 $5$이다.

**4.** 새 각운동량 $sL$은 $0$이 아니므로 케플러 문제의 자취와 속도의 원의 (2)에 의해 자취가 타원인 것은 정확히 새 에너지가 음수일 때이다. 새 에너지는 $3s^2 - 5$이므로 답은 $0 < s < \sqrt{5/3}$인 $s$ 전체이다.
:::

:::exercise[원운동에서 빠르기를 지키고 방향만 바꾸기]
케플러 문제 $y'' = -k\lVert y \rVert^{-3}y$에서 질점이 반지름 $R$인 등속 원운동을 한다. 한 순간에 질점의 자리와 속력은 그대로 두고 속도의 방향만 바꾸어, 새 속도 $b$와 그때의 자리 $a$가
$$
\langle a, b \rangle = \lVert a \rVert\,\lVert b \rVert\sin\alpha
$$
를 만족하게 하였다. $\lvert \alpha \rvert < \pi/2$이고, $\alpha = 0$이면 속도가 다시 자리와 직교한다.

1. 새 운동의 긴반지름과 주기가 $\alpha$에 무관함을 보여라.
2. 새 운동의 이심률과, 원점까지의 가장 가까운 거리와 가장 먼 거리를 구하라.
3. $\alpha \ne 0$일 때, 방향을 바꾼 순간의 이심근점이각을 $\psi$라 하면 $\cos\psi = 0$임을 보여라.
:::

:::solution
[[effective-potential|유효 퍼텐셜과 원운동]]의 (3)의 (ii)를 $U(r) = -k/r$에 쓰면 원운동의 각운동량의 크기는 $\sqrt{R^3 \cdot kR^{-2}} = \sqrt{kR}$이고, 속력은 이것을 $R$로 나눈 $\sqrt{k/R}$이다. 따라서 $\lVert a \rVert = R$, $\lVert b \rVert^2 = k/R$이다.

**1.** 새 운동의 에너지는
$$
E = \frac{k}{2R} - \frac{k}{R} = -\frac{k}{2R}
$$
이다. 새 각운동량의 크기를 $\ell$이라 하면 [[cross-product|외적]]의 (4)에 의해
$$
\begin{aligned}
\ell^2 &= \lVert a \rVert^2\lVert b \rVert^2 - \langle a, b \rangle^2 \\
&= kR(\cos\alpha)^2
\end{aligned}
$$
이다. $\lvert \alpha \rvert < \pi/2$이면 $\cos\alpha > 0$이므로 $\ell \ne 0$이다. $E < 0$이므로 [[elliptic-kepler-motion|타원 운동과 케플러 방정식]]의 (2)에 의해 긴반지름은 $-k/(2E) = R$이고, (4)에 의해 주기는 $2\pi\sqrt{R^3/k}$이다. 둘 다 $\alpha$에 무관하고 처음 원운동의 것과 같다.

**2.** [[kepler-orbits-and-hodograph|케플러 문제의 자취와 속도의 원]]의 (2)에 의해
$$
\begin{aligned}
\varepsilon^2 &= 1 + \frac{2E\ell^2}{k^2} \\
&= 1 - (\cos\alpha)^2 = (\sin\alpha)^2
\end{aligned}
$$
이므로 $\varepsilon = \lvert \sin\alpha \rvert$이다. 가장 가까운 거리와 가장 먼 거리는 타원 운동과 케플러 방정식의 (6)에 의해 $R(1 - \lvert \sin\alpha \rvert)$과 $R(1 + \lvert \sin\alpha \rvert)$이다. $\alpha = 0$이면 두 값이 모두 $R$이고 원운동이다.

**3.** 같은 항목의 (3)에 의해 $\lVert a \rVert = R(1 - \varepsilon\cos\psi)$이다. $\lVert a \rVert = R$이므로 $\varepsilon\cos\psi = 0$이고, $\alpha \ne 0$이면 $\varepsilon \ne 0$이므로 $\cos\psi = 0$이다. 곧 방향을 바꾼 자리는 새 타원의 짧은반지름의 끝이다.
:::

:::exercise[퍼텐셜이 로그인 중심력]
퍼텐셜이 $U(r) = \ln r$인 중심력을 생각한다. 운동방정식은 $y'' = -\lVert y \rVert^{-2}y$이다.

1. 양수 $r_0$마다 반지름이 $r_0$인 등속 원운동이 있고, 그 속력은 $r_0$과 관계없이 $1$임을 보여라.
2. 원운동의 안정성([[effective-potential|유효 퍼텐셜과 원운동]]의 (4)의 (i))의 결론이 모든 $r_0$에서 성립함을 보여라.
3. $y : J \to \mathbb{R}^3$이 $L \ne 0$인 최대 해라 하자. $J = \mathbb{R}$이고, 양수 $r_1$, $r_2$가 있어 모든 $t$에서 $r_1 \le \lVert y(t) \rVert \le r_2$임을 보여라.
:::

:::solution
**1.** $U'(r_0) = 1/r_0 > 0$이므로 유효 퍼텐셜과 원운동의 (3)의 (ii)에 의해 원운동이 있고 $\ell = \sqrt{r_0^3 \cdot r_0^{-1}} = r_0$이다. (3)의 (i)의 식에서 속력은 $r_0 \cdot \ell r_0^{-2} = 1$이다.

**2.** $\ell = r_0$이라 하자. $V_\ell(r) = \ln r + \ell^2/(2r^2)$이고
$$
\begin{aligned}
V_\ell'(r) &= \frac{1}{r} - \frac{\ell^2}{r^3}, \\
V_\ell''(r) &= -\frac{1}{r^2} + \frac{3\ell^2}{r^4}
\end{aligned}
$$
이다. $V_\ell'(r_0) = 0$이고 $V_\ell''(r_0) = 2/r_0^2 > 0$이므로, [[second-derivative-test|이계도함수 판정법]]의 (2)에 의해 $V_\ell$은 $r_0$에서 엄격한 극소이다. 따라서 유효 퍼텐셜과 원운동의 (4)의 (i)을 쓸 수 있다.

**3.** $\ell = \lVert L \rVert$, $r = \lVert y \rVert$라 하고 $E$를 $y$의 에너지라 하자. 유효 퍼텐셜과 원운동의 (1)에 의해 $r$는 거리의 방정식의 해이고 $V_\ell(r(t)) \le E$이다. [[central-force-motion|중심력의 운동]]의 (4)에 의해 $y = r\mathbf{w}(\varphi)$, $\varphi' = \ell/r^2$이고 $y$가 최대 해이므로, 유효 퍼텐셜과 원운동의 (2)에 의해 $r$는 거리의 방정식의 최대 해이다.

$S = \{r \in (0, \infty) : V_\ell(r) \le E\}$가 콤팩트임을 보인다. $r \in S$라 하자. $\ln r < V_\ell(r) \le E$이므로 $r < \exp(E)$이다. 또 [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln r \ge 1 - 1/r$이므로 $s = 1/r$로 쓰면
$$
\tfrac{1}{2}\ell^2s^2 - s \le E - 1
$$
이다. $s \ge 4/\ell^2$이면 $\frac{1}{2}\ell^2s^2 \ge 2s$이므로 $s \le E - 1$이다. 곧 $s_0 = \max\{4/\ell^2, E - 1\}$이라 하면 언제나 $s \le s_0$이다. 그러므로 $S$의 원소는 모두 $[1/s_0, \exp(E)]$에 있다. $r(t) \in S$이므로 이 구간은 공집합이 아니다. $V_\ell$은 연속이므로 $S$는 이 닫힌구간에서 닫힌집합이고, 유계인 닫힌집합이므로 [[heine-borel-in-rn|ℝⁿ의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이다.

거리의 방정식은 자리의 집합이 $(0, \infty)$, 질량이 $1$, 퍼텐셜 에너지가 $V_\ell$인 뉴턴 방정식이고 그 에너지는 $E$이다. [[energy-conservation-in-a-potential|퍼텐셜 에너지와 에너지 보존]]의 (4)에 의해 $J = \mathbb{R}$이고 모든 $t$에서 $r(t) \in S$이다. $r_1 = 1/s_0$, $r_2 = \exp(E)$로 잡으면 된다.

케플러 문제에서는 에너지가 $0$ 이상이면 거리가 끝없이 커진다. 로그 퍼텐셜은 위로 유계가 아니어서 에너지가 아무리 커도 달아나지 못한다.
:::

:::exercise[원점을 사이에 두고 마주 보는 두 순간의 속도]
$y : \mathbb{R} \to \mathbb{R}^3$은 $L \ne 0$인 케플러 문제의 최대 해이고, $\ell = \lVert L \rVert$, $\mathbf{q} = \ell^{-2}L \times A$는 [[kepler-orbits-and-hodograph|속도의 원]]의 중심이다.

1. $y(t_1) = -\sigma y(t_2)$인 양수 $\sigma$가 있으면 $y'(t_1) + y'(t_2) = 2\mathbf{q}$임을 보여라.
2. $E < 0$이고 $0 < \varepsilon$이라 하자. 원점에서 가장 가까울 때의 속력을 $v_1$, 가장 멀 때의 속력을 $v_2$라 하면
   $$
   \begin{aligned}
   \varepsilon &= \frac{v_1 - v_2}{v_1 + v_2}, \\
   E &= -\tfrac{1}{2}v_1v_2
   \end{aligned}
   $$
   임을 보여라.
:::

:::solution
**1.** [[laplace-runge-lenz-vector|케플러 문제와 라플라스–룽게–렌츠 벡터]]의 (5)를 두 시각에 쓰고 더하면
$$
\begin{aligned}
&\ell^2\bigl(y'(t_1) + y'(t_2)\bigr) \\
&= 2L \times A \\
&\quad + kL \times \Bigl(\frac{y(t_1)}{\lVert y(t_1) \rVert} + \frac{y(t_2)}{\lVert y(t_2) \rVert}\Bigr)
\end{aligned}
$$
이다. $\sigma > 0$이므로 $\lVert y(t_1) \rVert = \sigma\lVert y(t_2) \rVert$이고 괄호 안은 $0$이다. $\ell^2$으로 나누면 된다.

**2.** $f_1 = A/(k\varepsilon)$이라 하자. $\mathbf{e} = \varepsilon f_1$이므로 [[focal-conic|초점과 이심률로 쓴 이차곡선]]의 (5)에 의해 가장 가까울 때 $y/\lVert y \rVert = f_1$이고 가장 멀 때 $y/\lVert y \rVert = -f_1$이다. $L \times A = k\varepsilon L \times f_1$이므로 1에서 쓴 식에 의해 두 속도는
$$
\frac{k(\varepsilon + 1)}{\ell^2}L \times f_1, \quad \frac{k(\varepsilon - 1)}{\ell^2}L \times f_1
$$
이다. $L$과 $f_1$은 직교하므로 [[cross-product|외적]]의 (4)에 의해 $\lVert L \times f_1 \rVert = \ell$이다. $E < 0$이면 $\varepsilon < 1$이므로
$$
v_1 = \frac{k(1 + \varepsilon)}{\ell}, \qquad v_2 = \frac{k(1 - \varepsilon)}{\ell}
$$
이다. 두 식의 차와 합은 $2k\varepsilon/\ell$과 $2k/\ell$이고, 그 몫은 $\varepsilon$이다. 또 케플러 문제의 자취와 속도의 원의 (2)에 의해 $\varepsilon^2 - 1 = 2E\ell^2/k^2$이므로
$$
v_1v_2 = \frac{k^2(1 - \varepsilon^2)}{\ell^2} = -2E
$$
이다.

$y(0) = (2, 2, 1)$, $y'(0) = (-1, 1, 2)$, $k = 15$이면 $\ell = 5\sqrt{2}$, $\varepsilon = \frac{1}{3}$, $E = -2$이고, $v_1 = 2\sqrt{2}$, $v_2 = \sqrt{2}$, $v_1v_2 = 4$로 맞는다.
:::

:::exercise[타원 운동에서 거리와 그 역수의 시간 평균]
$y$는 [[elliptic-kepler-motion|타원 운동과 케플러 방정식]]의 (2)의 해이고 $a$, $\varepsilon$, $\nu$, $T$, $\psi$, $t_0$은 그 항목의 것이다. $r = \lVert y \rVert$라 하자. $t_0$부터 한 주기 동안의 평균을 생각한다.

1. $r\psi' = \nu a$임을 보여라.
2. $\displaystyle\frac{1}{T}\int_{t_0}^{t_0 + T} \frac{1}{r(t)}\,dt = \frac{1}{a}$임을 보여라.
3. $\displaystyle\frac{1}{T}\int_{t_0}^{t_0 + T} r(t)\,dt = a\Bigl(1 + \frac{\varepsilon^2}{2}\Bigr)$임을 보여라.
4. 운동에너지와 퍼텐셜 에너지의 한 주기 평균을 구하고, [[virial-and-lagrange-jacobi|비리얼 정리와 라그랑주–야코비 항등식]]의 (5)와 맞추어 보아라.
:::

:::solution
**1.** $\psi - \varepsilon\sin\psi = \nu(t - t_0)$을 미분하면 $(1 - \varepsilon\cos\psi)\psi' = \nu$이다. 타원 운동과 케플러 방정식의 (3)에 의해 $r = a(1 - \varepsilon\cos\psi)$이므로 양변에 $a$를 곱하면 $r\psi' = \nu a$이다.

같은 항목의 (1)에서 $\Psi_\varepsilon(0) = 0$, $\Psi_\varepsilon(2\pi) = 2\pi$이므로 $\psi(t_0) = 0$, $\psi(t_0 + T) = 2\pi$이다.

**2.** 1에 의해 $1/r = \psi'/(\nu a)$이다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 적분은 $2\pi/(\nu a) = T/a$이고, $T$로 나누면 $1/a$이다.

**3.** 1에 의해 $r = r^2\psi'/(\nu a) = \frac{a}{\nu}(1 - \varepsilon\cos\psi)^2\psi'$이다. [[change-of-variables|치환적분]]의 (2)에 의해
$$
\begin{aligned}
&\int_{t_0}^{t_0 + T} r(t)\,dt \\
&\quad = \frac{a}{\nu}\int_0^{2\pi} (1 - \varepsilon\cos s)^2\,ds
\end{aligned}
$$
이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해
$$
\begin{aligned}
&(1 - \varepsilon\cos s)^2 \\
&\quad = 1 - 2\varepsilon\cos s + \tfrac{1}{2}\varepsilon^2(1 + \cos(2s))
\end{aligned}
$$
이고, 이것은
$$
s - 2\varepsilon\sin s + \tfrac{1}{2}\varepsilon^2\bigl(s + \tfrac{1}{2}\sin(2s)\bigr)
$$
의 도함수이다. 따라서 오른쪽 적분은 $2\pi\bigl(1 + \frac{1}{2}\varepsilon^2\bigr)$이다. $\frac{a}{\nu}$를 곱하고 $T = 2\pi/\nu$로 나누면 $a\bigl(1 + \frac{1}{2}\varepsilon^2\bigr)$이다.

**4.** 퍼텐셜 에너지 $-k/r$의 평균은 2에 의해 $-k/a = 2E$이다. $E = -k/(2a)$이기 때문이다. 운동에너지는 $E + k/r$이므로 그 평균은 $E - 2E = -E$이다.

$-k/r$은 $d = -1$차 동차함수이고, $r$의 값은 $[a(1 - \varepsilon), a(1 + \varepsilon)]$에 있으며 $\lVert y' \rVert^2 = 2(E + k/r)$이므로 $y$와 $y'$은 유계이다. 비리얼 정리와 라그랑주–야코비 항등식의 (5)가 주는 극한은 운동에너지가 $\frac{-1}{1}E = -E$, 퍼텐셜 에너지가 $\frac{2}{1}E = 2E$로, 한 주기 평균과 같다.

거리의 평균은 긴반지름 $a$가 아니다. $\varepsilon > 0$이면 먼 곳에서 느리게 움직여 오래 머물기 때문에 $a$보다 크다.
:::

:::exercise[거리의 제곱에 반비례하는 항을 더한 케플러 문제]
$k$가 양수이고 $\delta$가 실수이며, 퍼텐셜이
$$
U(r) = -\frac{k}{r} + \frac{\delta}{r^2}
$$
인 중심력을 생각한다. $y$는 최대 해이고 $\ell = \lVert L \rVert$는 양수이며 $\ell^2 + 2\delta > 0$이라 하자. $\lambda = \sqrt{\ell^2 + 2\delta}$라 하고, [[central-force-motion|중심력의 운동]]의 (4)와 같이 $y = r\mathbf{w}(\varphi)$로 쓴다.

1. $0$ 이상인 실수 $\varepsilon$과 실수 $\varphi_0$이 있어 언제나
   $$
   \begin{aligned}
   &r\Bigl(1 + \varepsilon\cos\Bigl(\frac{\lambda}{\ell}(\varphi - \varphi_0)\Bigr)\Bigr) \\
   &\quad = \frac{\lambda^2}{k}
   \end{aligned}
   $$
   임을 보여라.
2. $0 < \varepsilon < 1$이라 하자. 거리가 가장 작아지는 순간이 끝없이 되풀이되고, 이어지는 두 순간 사이에 $\varphi$가 $2\pi\ell/\lambda$만큼 늘어남을 보여라. $\delta$의 부호에 따라 이 각을 $2\pi$와 견주어라.
:::

:::solution
**1.** $U$의 유효 퍼텐셜은
$$
\begin{aligned}
V_\ell(r) &= -\frac{k}{r} + \frac{2\delta + \ell^2}{2r^2} \\
&= -\frac{k}{r} + \frac{\lambda^2}{2r^2}
\end{aligned}
$$
이다. 이것은 케플러 문제의 퍼텐셜 $-k/r$에서 각운동량의 크기가 $\lambda$일 때의 유효 퍼텐셜이다. 따라서 두 문제의 거리의 방정식은 같다.

$y$가 최대 해이므로 [[effective-potential|유효 퍼텐셜과 원운동]]의 (1)과 (2)에 의해 $r$는 이 거리의 방정식의 최대 해이다. $\chi = \frac{\lambda}{\ell}\varphi$라 하면 $\varphi' = \ell/r^2$이므로 $\chi' = \lambda/r^2$이다. 같은 항목의 (2)를 케플러 문제에 쓰면 $z = r\mathbf{w}(\chi)$는 각운동량의 크기가 $\lambda$인 케플러 문제의 최대 해이다. [[kepler-orbits-and-hodograph|케플러 문제의 자취와 속도의 원]]의 (1)과 (2)에 의해 $z$의 정의역은 $\mathbb{R}$이고, $z$의 각운동량에 수직인 벡터 $\mathbf{e}$가 있어
$$
r = \lVert z \rVert = \frac{\lambda^2}{k} - \langle \mathbf{e}, z \rangle
$$
이다. $\mathbf{e}$는 $f_1$, $f_2$가 생성하는 평면에 있으므로 $\varepsilon = \lVert \mathbf{e} \rVert$와 어떤 실수 $\chi_0$으로 $\mathbf{e} = \varepsilon\mathbf{w}(\chi_0)$이라 쓸 수 있다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)에 의해 $\langle \mathbf{w}(\chi_0), \mathbf{w}(\chi) \rangle = \cos(\chi - \chi_0)$이므로
$$
r\bigl(1 + \varepsilon\cos(\chi - \chi_0)\bigr) = \frac{\lambda^2}{k}
$$
이다. $\varphi_0 = \frac{\ell}{\lambda}\chi_0$으로 두면 된다.

**2.** 1에서 보았듯이 운동은 모든 실수 $t$에서 정의된다. $p = \lambda^2/k$라 하면 1의 식에서 $p/(1 + \varepsilon) \le r \le p/(1 - \varepsilon)$이므로
$$
\varphi' = \frac{\ell}{r^2} \ge \frac{\ell(1 - \varepsilon)^2}{p^2}
$$
이고 오른쪽은 양의 상수이다. 따라서 $\varphi$는 순증가이고 위로도 아래로도 유계가 아니며, 연속이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 모든 실수를 값으로 갖는다.

거리가 가장 작은 값 $p/(1 + \varepsilon)$인 것은 정확히 $\cos\bigl(\frac{\lambda}{\ell}(\varphi - \varphi_0)\bigr) = 1$일 때, 곧 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 정확히 어떤 정수 $n$에서 $\varphi = \varphi_0 + 2\pi n\ell/\lambda$일 때이다. $\varphi$가 순증가하며 이 값들을 하나씩 지나므로, 이어지는 두 순간 사이에 $\varphi$는 $2\pi\ell/\lambda$만큼 늘어난다.

$\delta = 0$이면 $\lambda = \ell$이고 이 각은 $2\pi$이다. $\delta > 0$이면 $\lambda > \ell$이므로 $2\pi$보다 작아서, 한 바퀴를 다 돌기 전에 가장 가까운 점이 온다. $\delta < 0$이면 $2\pi$보다 크다.
:::

:::exercise[끝없이 돌면서 유한한 시각에 원점에 닿는 운동]
퍼텐셜이 $U(r) = -r^{-2}$인 중심력을 생각한다. $f_1$, $f_2$는 정규직교 열이고 $\mathbf{w}(\theta) = (\cos\theta)f_1 + (\sin\theta)f_2$이다. $t < 0$에서
$$
\begin{aligned}
r(t) &= \sqrt{-2t}, \\
\varphi(t) &= -\tfrac{1}{2}\ln(-2t)
\end{aligned}
$$
라 하자.

1. $y(t) = r(t)\mathbf{w}(\varphi(t))$가 $\lVert L \rVert = 1$인 운동이고 정의역이 $(-\infty, 0)$인 최대 해임을 보여라. 에너지는 얼마인가?
2. 자취가 $r = \exp(-\varphi)$를 만족하고, $t$가 $0$에 가까워지는 동안 $y$가 원점을 무한히 많이 돎을 보여라.
3. 케플러 문제에서 이런 일이 일어나지 않는 까닭을 정리 하나로 말하라.
:::

:::solution
**1.** $\ell = 1$이면 $V_1(r) = -r^{-2} + \frac{1}{2}r^{-2} = -\frac{1}{2}r^{-2}$이고 거리의 방정식은 $r'' = -V_1'(r) = -r^{-3}$이다. 한편 $r^2 = -2t$를 미분하면 $rr' = -1$, 곧 $r' = -1/r$이고
$$
r'' = \frac{r'}{r^2} = -\frac{1}{r^3}
$$
이므로 $r$는 거리의 방정식의 해이다. [[natural-logarithm|자연로그]]의 (2)와 [[chain-rule|연쇄 법칙]]에 의해
$$
\varphi'(t) = -\frac{1}{2} \cdot \frac{-2}{-2t} = \frac{1}{-2t} = \frac{1}{r(t)^2}
$$
이다. [[effective-potential|유효 퍼텐셜과 원운동]]의 (2)에 의해 $y$는 $L = f_1 \times f_2$인 운동이다.

$y$가 $0$을 포함하는 더 큰 구간의 해 $\tilde{y}$로 늘어난다고 하자. $\tilde{y}$는 연속이고 $t$가 왼쪽에서 $0$으로 갈 때 $\lVert y(t) \rVert = \sqrt{-2t}$는 $0$으로 수렴하므로 $\tilde{y}(0) = 0$이다. 운동의 값은 $0$이 될 수 없으므로 모순이다. 따라서 $y$는 최대 해이다.

에너지는 유효 퍼텐셜과 원운동의 (1)에 의해
$$
\begin{aligned}
E &= \tfrac{1}{2}(r')^2 + V_1(r) \\
&= \frac{1}{2r^2} - \frac{1}{2r^2} = 0
\end{aligned}
$$
이다.

**2.** [[laws-of-logarithm|로그의 성질]]의 (4)에 의해 $\ln r = \frac{1}{2}\ln(-2t) = -\varphi$이므로 $r = \exp(-\varphi)$이다. 같은 항목의 (5)에 의해 $t$가 왼쪽에서 $0$으로 갈 때 $\ln(-2t)$는 $-\infty$로 발산하므로 $\varphi$는 $\infty$로 발산한다. $\varphi$는 연속이고 순증가이므로 어느 $t_1 < 0$에서 시작해도 $t_1$과 $0$ 사이에 $2\pi$만큼씩 무한히 많이 늘어난다. 곧 유한한 시간 $-t_1$ 동안 원점을 무한히 많이 돈다.

**3.** [[kepler-orbits-and-hodograph|케플러 문제의 자취와 속도의 원]]의 (1)이다. 케플러 문제에서는 각운동량이 $0$이 아니면 최대 해의 정의역이 $\mathbb{R}$이다. 케플러 문제의 유효 퍼텐셜에서는 $r$가 작을 때 $\ell^2/(2r^2)$이 $-k/r$을 이기지만, 여기서는 두 항의 차수가 같고 $\ell^2 < 2$이면 당기는 쪽이 이긴다.
:::
