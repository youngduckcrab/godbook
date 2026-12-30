---
title: 타원 운동과 케플러 방정식
title_en: Elliptic Motion and Kepler's Equation
aliases: [케플러 방정식, 이심근점이각, 케플러 제3법칙, Kepler's equation, eccentric anomaly, Kepler's third law]
kind: theorem
field: mechanics
msc: ["70F05", "70F15"]
level: undergrad
summary: 에너지가 음수이고 각운동량이 0이 아닌 케플러 문제의 운동은 타원 전체를 되풀이해 돈다. 자리는 이심근점이각으로 적고, 이 각은 케플러 방정식을 풀어 시각에서 얻는다. 주기의 제곱은 긴반지름의 세제곱에 비례하고, 한 주기에 쓸고 간 넓이는 타원의 넓이이다.
requires: [laplace-runge-lenz-vector, kepler-orbits-and-hodograph, focal-conic, central-force-motion, newton-equation-of-motion, derivatives-of-cosine-and-sine, inverse-cosine, periodicity-of-trigonometric-functions, derivative-and-monotonicity, intermediate-value-theorem, inverse-of-strictly-monotone-function, rules-for-higher-derivatives-of-real-functions, higher-derivative, positively-oriented-orthonormal-basis, orthonormal-list, signed-area-of-periodic-curve, examples-of-isoperimetric-inequality, two-body-reduction]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "2.2.2 소절, 식 (2.27)–(2.36) (pp.50–53)"
    checked: original
    note: "출처는 쓸고 간 넓이로 주기의 식을 얻고, 타원과 바깥 원의 그림에서 이심근점이각과 케플러 방정식을 얻는다. 이 항목은 이심근점이각으로 적은 곡선이 방정식을 만족한다는 것을 직접 미분해 확인하고, 해의 유일성으로 다른 해가 없음을 보인다. 주기의 식은 이 곡선에서 읽고, 넓이의 식은 그 결과로 얻는다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.5절 The Kepler problem, 식 (8.97)과 케플러의 세 법칙 (p.249)"
    checked: original
    note: "출처는 가장 작은 거리에서 가장 큰 거리까지 시각을 거리로 적분해 주기를 얻는다. 이 값은 (4)의 주기의 식에 질량을 남겨 둔 것이다."
  - ref: trench-differential-equations-bvp
    loc: "6.4절 Motion Under a Central Force, Exercise 6.4.1, book/chapters/06/6.4.tex:250–270"
    checked: original
    note: "타원의 넓이와 Theorem 6.4.1에서 주기를 구하는 문제이다. 이 항목은 거꾸로 주기를 먼저 얻고 (5)의 넓이를 읽는다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 수치 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$k$는 양수이다. 케플러 문제와 $E$, $L$, $A$는 [[laplace-runge-lenz-vector|케플러 문제와 라플라스–룽게–렌츠 벡터]]의 것이고, 타원과 그 긴반지름, 짧은반지름은 [[focal-conic|초점과 이심률로 쓴 이차곡선]]의 것이다. 최대 해는 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 것이다. 양수 $a$와 $0 \le \varepsilon < 1$인 실수 $\varepsilon$에 대하여
$$
\begin{aligned}
b &= a\sqrt{1 - \varepsilon^2}, \\
\nu &= \sqrt{\frac{k}{a^3}}, \qquad T = \frac{2\pi}{\nu}
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (케플러 방정식) 실수 $s$마다
   $$
   \psi - \varepsilon\sin\psi = s
   $$
   인 실수 $\psi$가 정확히 하나 있다. 이 식을 **케플러 방정식**(Kepler's equation)이라 하고, 그 $\psi$를 $\Psi_\varepsilon(s)$로 쓴다. $\Psi_\varepsilon : \mathbb{R} \to \mathbb{R}$는 [[higher-derivative|무한 번 미분가능]]한 순증가 전단사이고, $\Psi_\varepsilon(0) = 0$이며 모든 $s$에서 $\Psi_\varepsilon(s + 2\pi) = \Psi_\varepsilon(s) + 2\pi$이다.
2. (해) $f_1, f_2$가 [[orthonormal-list|정규직교 열]]이고 $t_0$이 실수이면, $\psi(t) = \Psi_\varepsilon(\nu(t - t_0))$으로 두고
   $$
   \begin{aligned}
   y(t) &= a(\cos\psi(t) - \varepsilon)f_1 \\
   &\quad + b\sin\psi(t)\,f_2
   \end{aligned}
   $$
   로 정한 $y : \mathbb{R} \to \mathbb{R}^3$은 케플러 문제의 최대 해이고
   $$
   \begin{aligned}
   E &= -\frac{k}{2a}, \\
   L &= \sqrt{ka(1 - \varepsilon^2)}\,f_1 \times f_2, \\
   A &= k\varepsilon f_1
   \end{aligned}
   $$
   이다. 거꾸로 $L \ne 0$이고 $E < 0$인 최대 해는 모두 어떤 $a$, $\varepsilon$, $f_1$, $f_2$, $t_0$에서 이 꼴이다. $a = -k/(2E)$이고 $\varepsilon = \lVert A \rVert/k$이며, $0 < \varepsilon$이면 $f_1 = A/(k\varepsilon)$, $f_2 = \lVert L \rVert^{-1}L \times f_1$이다. $\psi(t)$를 시각 $t$에서의 **이심근점이각**(eccentric anomaly)이라 한다.

(3)–(6)에서 $y$와 $\psi$는 (2)의 것이고 $\ell = \lVert L \rVert$이다.

3. (거리와 자취) 모든 $t$에서
   $$
   \lVert y(t) \rVert = a(1 - \varepsilon\cos\psi(t))
   $$
   이고, $\{y(t) : t \in \mathbb{R}\}$는 긴반지름이 $a$, 짧은반지름이 $b$인 타원 $\mathcal{C}(\varepsilon f_1, a(1 - \varepsilon^2))$ 전체이다.
4. (주기) $y(s) = y(t)$인 것은 정확히 어떤 정수 $n$에서 $s - t = nT$일 때이다. 특히 모든 $t$에서 $y(t + T) = y(t)$이고, 이런 양수 가운데 가장 작은 것이 $T$이며
   $$
   T^2 = \frac{4\pi^2}{k}\,a^3
   $$
   이다. 주기는 $\varepsilon$에 따라 달라지지 않는다.
5. (넓이) 길이가 $T$인 시간 동안 $y$가 쓸고 간 넓이([[central-force-motion|중심력의 운동]]의 (5))는
   $$
   \tfrac{1}{2}\ell T = \pi ab
   $$
   이다. 이것은 $\mathbb{R}^2$의 곡선 $(a\cos t, b\sin t)$를 $2\pi$-주기 곡선으로 본 [[signed-area-of-periodic-curve|부호 있는 넓이]]와 같다.
6. (가장 가까운 때와 가장 먼 때) $0 < \varepsilon$이면, 거리가 가장 작은 값 $a(1 - \varepsilon)$이 되는 것은 정확히 어떤 정수 $n$에서 $t = t_0 + nT$일 때이고, 가장 큰 값 $a(1 + \varepsilon)$이 되는 것은 정확히 어떤 정수 $n$에서 $t = t_0 + \bigl(n + \tfrac{1}{2}\bigr)T$일 때이다. $\varepsilon = 0$이면 거리는 늘 $a$이다.
:::

:::english
Let $k > 0$. For $a > 0$ and $0 \le \varepsilon < 1$ put $b = a\sqrt{1 - \varepsilon^2}$, $\nu = \sqrt{k/a^3}$ and $T = 2\pi/\nu$. The following hold.

1. (Kepler's equation) For each real $s$ there is exactly one real $\psi$ with $\psi - \varepsilon\sin\psi = s$. This is **Kepler's equation**; write $\psi = \Psi_\varepsilon(s)$. The function $\Psi_\varepsilon : \mathbb{R} \to \mathbb{R}$ is an infinitely differentiable strictly increasing bijection, $\Psi_\varepsilon(0) = 0$ and $\Psi_\varepsilon(s + 2\pi) = \Psi_\varepsilon(s) + 2\pi$.
2. (The solutions) Let $f_1, f_2$ be an orthonormal list, $t_0$ real and $\psi(t) = \Psi_\varepsilon(\nu(t - t_0))$. Then $y(t) = a(\cos\psi(t) - \varepsilon)f_1 + b\sin\psi(t)f_2$ is a maximal solution of the Kepler problem on $\mathbb{R}$ with $E = -k/(2a)$, $L = \sqrt{ka(1 - \varepsilon^2)}\,f_1 \times f_2$ and $A = k\varepsilon f_1$. Conversely every maximal solution with $L \ne 0$ and $E < 0$ has this form for some $a, \varepsilon, f_1, f_2, t_0$; here $a = -k/(2E)$, $\varepsilon = \lVert A \rVert/k$, and if $\varepsilon > 0$ then $f_1 = A/(k\varepsilon)$ and $f_2 = \lVert L \rVert^{-1}L \times f_1$. The number $\psi(t)$ is the **eccentric anomaly** at time $t$.

In (3)–(6) $y$ and $\psi$ are as in (2) and $\ell = \lVert L \rVert$.

3. (Distance and trajectory) $\lVert y(t) \rVert = a(1 - \varepsilon\cos\psi(t))$, and $\{y(t) : t \in \mathbb{R}\}$ is the whole ellipse $\mathcal{C}(\varepsilon f_1, a(1 - \varepsilon^2))$ with semi-axes $a$ and $b$.
4. (Period) $y(s) = y(t)$ precisely when $s - t = nT$ for some integer $n$. In particular $T$ is the least positive number with $y(t + T) = y(t)$ for all $t$, and $T^2 = 4\pi^2a^3/k$, independently of $\varepsilon$.
5. (Area) The area swept out by $y$ in a time interval of length $T$ is $\tfrac{1}{2}\ell T = \pi ab$. This equals the signed area of $(a\cos t, b\sin t)$ regarded as a $2\pi$-periodic curve in $\mathbb{R}^2$.
6. (Nearest and farthest times) If $\varepsilon > 0$, the distance takes its least value $a(1 - \varepsilon)$ precisely at $t = t_0 + nT$ and its greatest value $a(1 + \varepsilon)$ precisely at $t = t_0 + (n + \tfrac{1}{2})T$ with $n$ an integer. If $\varepsilon = 0$, the distance is always $a$.
:::

## 직관

자취가 타원이라는 것과 어느 시각에 타원의 어디에 있는지를 아는 것은 다른 문제입니다. 뒤의 문제에는 좋은 변수가 필요합니다. 타원은 반지름이 $a$인 원을 한 방향으로 $b/a$배 줄인 것이고, $\psi$는 그 원에서 잰 각입니다. 중심에서 잰 각이지 초점에서 잰 각이 아닙니다. 초점에서 잰 각은 [[central-force-motion|중심력의 운동]]의 $\varphi$이고, 둘은 원점을 어디로 삼는지가 다릅니다.

케플러 방정식 $\psi - \varepsilon\sin\psi = \nu(t - t_0)$은 넓이로 읽을 수 있습니다. 쓸고 간 넓이는 시간에 비례하는데, 중심에서 잰 부채꼴의 넓이는 $\psi$에 비례하고, 중심과 초점이 어긋난 만큼의 삼각형을 빼야 초점에서 쓸고 간 넓이가 됩니다. 빼는 삼각형이 $\varepsilon\sin\psi$의 항입니다.

이 방정식을 풀어 $\psi$를 $t$의 익숙한 식으로 쓰려고 하지는 않습니다. (1)이 말하는 것은 해가 꼭 하나이고 매끄럽게 달라진다는 것이고, (2)–(6)을 증명하는 데에는 이것으로 충분합니다.

세 가지 사실에는 이름이 있습니다. 자취가 원점을 초점으로 하는 타원이라는 (3)이 케플러 제1법칙, 쓸고 간 넓이가 시간에 비례한다는 것이 제2법칙, 주기의 제곱이 긴반지름의 세제곱에 비례한다는 (4)가 제3법칙입니다. 두 물체의 상대 운동에서는 $k$에 두 질량의 합이 들어 있으므로([[two-body-reduction|두 질점의 문제를 하나로 줄이기]]의 (5)), 비례상수도 두 질량의 합에 따라 달라집니다.

## 증명

:::idea
식으로 적은 곡선이 방정식을 만족한다는 것은 $\psi' = \nu a/\lVert y \rVert$를 써서 미분하면 된다. 거꾸로 주어진 해는 자리가 타원 위에 있으므로 맞는 $\psi$를 골라 식으로 적은 해와 한 점에서 만나게 할 수 있고, 보존량이 같은 두 해가 한 점에서 만나면 시각만 옮긴 것이다.
:::

:::hint
$r = a(1 - \varepsilon\cos\psi)$로 두면 $\psi - \varepsilon\sin\psi = \nu(t - t_0)$을 미분한 식은 $\psi' = \nu a/r$이다. 자리의 두 성분을 각각 두 번 미분하라.
:::

:::hint
$(\cos\psi)(1 - \varepsilon\cos\psi) - \varepsilon(\sin\psi)^2 = \cos\psi - \varepsilon$이다.
:::

:::proof
"자취 (n)"은 [[kepler-orbits-and-hodograph|케플러 문제의 자취와 속도의 원]], "이차곡선 (n)"은 [[focal-conic|초점과 이심률로 쓴 이차곡선]], "고계 (n)"은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 번호이다.

**(1)** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1), (2)에 의해 $g(\psi) = \psi - \varepsilon\sin\psi$는 무한 번 미분가능하고 $g'(\psi) = 1 - \varepsilon\cos\psi \ge 1 - \varepsilon > 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 순증가이다. $\lvert g(\psi) - \psi \rvert \le \varepsilon < 1$이므로 실수 $s$에 대하여 $g(s - 1) < s < g(s + 1)$이고, [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $g(\psi) = s$인 $\psi$가 있다. 따라서 $g : \mathbb{R} \to \mathbb{R}$는 순증가 전단사이고 $\Psi_\varepsilon$은 그 역함수이다. [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (2)에 의해 $\Psi_\varepsilon$은 순증가이고, 고계 (8)을 모든 차수에 쓰면 무한 번 미분가능하다. $g(0) = 0$이고 $g(\psi + 2\pi) = g(\psi) + 2\pi$이므로 나머지가 나온다.

**(2)의 앞부분과 (3)의 첫 식.** $f_3 = f_1 \times f_2$라 하면 [[positively-oriented-orthonormal-basis|양의 방향 정규직교 기저]]의 (3)에 의해 $f_1, f_2, f_3$은 양의 방향 정규직교 기저이다. $C = \cos\psi$, $S = \sin\psi$, $\xi = a(C - \varepsilon)$, $\eta = bS$라 하고 $r = a(1 - \varepsilon C)$라 하자. $0 < a(1 - \varepsilon) \le r$이고 $b^2 = a^2(1 - \varepsilon^2)$이므로
$$
\begin{aligned}
\xi^2 + \eta^2 &= a^2\bigl(C^2 - 2\varepsilon C + \varepsilon^2 \\
&\qquad + (1 - \varepsilon^2)(1 - C^2)\bigr) \\
&= a^2(1 - \varepsilon C)^2 = r^2
\end{aligned}
$$
이고 $\lVert y \rVert = r$이다. $\psi - \varepsilon\sin\psi = \nu(t - t_0)$을 미분하면 $\psi'(1 - \varepsilon C) = \nu$, 곧 $\psi' = \nu a/r$이다. 따라서
$$
\begin{aligned}
\xi' &= -\frac{\nu a^2S}{r}, \qquad \eta' = \frac{\nu abC}{r}, \\
r' &= a\varepsilon S\psi'
\end{aligned}
$$
이다. 한 번 더 미분한다. $Cr - a\varepsilon S^2 = a(C - \varepsilon) = \xi$이고 $Sr + a\varepsilon SC = aS$이므로
$$
\begin{aligned}
\xi'' &= -\frac{\nu a^2\psi'}{r^2}\bigl(Cr - a\varepsilon S^2\bigr) \\
&= -\frac{\nu^2a^3}{r^3}\,\xi, \\
\eta'' &= -\frac{\nu ab\psi'}{r^2}\bigl(Sr + a\varepsilon SC\bigr) \\
&= -\frac{\nu^2a^3}{r^3}\,\eta
\end{aligned}
$$
이다. $\nu^2a^3 = k$이므로 $y'' = -kr^{-3}y$이고 $y$는 케플러 문제의 해이다. 정의역이 $\mathbb{R}$이므로 최대 해이다.

보존량을 셈한다. $a^2S^2 + b^2C^2 = a^2(1 - \varepsilon^2C^2) = r(2a - r)$이므로
$$
\begin{aligned}
\tfrac{1}{2}\lVert y' \rVert^2 &= \frac{\nu^2a^2(2a - r)}{2r} \\
&= \frac{k}{r} - \frac{k}{2a}
\end{aligned}
$$
이고 $E = -k/(2a)$이다. 또
$$
\begin{aligned}
\xi\eta' - \eta\xi' &= \frac{\nu a^2b}{r}\bigl(C^2 - \varepsilon C + S^2\bigr) \\
&= \nu ab
\end{aligned}
$$
이므로 $L = \nu ab\,f_3$이고, $\nu a^2 = \sqrt{ka}$이므로 $\nu ab = \sqrt{ka(1 - \varepsilon^2)}$이다. 이 양수를 $\ell$로 쓴다. 양의 방향 정규직교 기저의 (4)에 의해 $f_1 \times f_3 = -f_2$, $f_2 \times f_3 = f_1$이므로 $y' \times L = \ell\eta'f_1 - \ell\xi'f_2$이다. $\nu^2a^3 = k$를 쓰면
$$
\begin{aligned}
\ell\eta' - \frac{k\xi}{r} &= \frac{ka}{r}\bigl((1 - \varepsilon^2)C \\
&\qquad\quad - C + \varepsilon\bigr) \\
&= \frac{ka\varepsilon(1 - \varepsilon C)}{r} = k\varepsilon, \\
-\ell\xi' - \frac{k\eta}{r} &= \frac{\nu^2a^3bS - kbS}{r} = 0
\end{aligned}
$$
이므로 $A = k\varepsilon f_1$이다.

**(2)의 뒷부분.** $z : \mathbb{R} \to \mathbb{R}^3$이 $L \ne 0$, $E < 0$인 최대 해라 하자(자취 (1)). $\ell = \lVert L \rVert$, $\varepsilon = \lVert A \rVert/k$, $a = -k/(2E)$, $f_3 = L/\ell$로 두면 자취 (2)에 의해 $\varepsilon < 1$이고 $\ell^2/k = a(1 - \varepsilon^2)$이다. $f_1$은 $0 < \varepsilon$이면 $A/(k\varepsilon)$, $\varepsilon = 0$이면 $L$에 수직인 아무 단위벡터라 하고 $f_2 = f_3 \times f_1$로 두면 $f_1, f_2, f_3$은 양의 방향 정규직교 기저이다. $L = \ell f_1 \times f_2$이고 $\ell = \sqrt{ka(1 - \varepsilon^2)}$, $A = k\varepsilon f_1$이다.

$z(0) = \xi f_1 + \eta f_2$라 하면 자취 (2)와 이차곡선 (2)에 의해
$$
\frac{(\xi + a\varepsilon)^2}{a^2} + \frac{\eta^2}{b^2} = 1
$$
이므로, [[inverse-cosine|아크코사인]]의 (4)의 (ii)에 의해 $\xi = a(\cos\psi_0 - \varepsilon)$, $\eta = b\sin\psi_0$인 $\psi_0$이 있다. $t_0 = -\nu^{-1}(\psi_0 - \varepsilon\sin\psi_0)$으로 두고 이 $a$, $\varepsilon$, $f_1$, $f_2$, $t_0$으로 정한 해를 $y$라 하면 $\Psi_\varepsilon(\nu(0 - t_0)) = \psi_0$이므로 $y(0) = z(0)$이다. 두 해의 $L$과 $A$가 같으므로 자취 (3)에 의해 $z = y$이다.

이 표시에서 $a$와 $\varepsilon$은 하나로 정해지고, $0 < \varepsilon$이면 $f_1$도 그렇다. (2)의 앞부분의 $E$와 $A$의 식 때문이다. $f_2$는 $\lVert L \rVert^{-1}L = f_1 \times f_2$에서 $\lVert L \rVert^{-1}L \times f_1 = f_2$이다.

**(3)** 첫 식은 보였다. $A/k = \varepsilon f_1$이고 $\ell^2/k = a(1 - \varepsilon^2)$이므로 자취 (2)에 의해 $y(t)$는 $\mathcal{C}(\varepsilon f_1, a(1 - \varepsilon^2))$의 원소이다. 거꾸로 이 집합의 원소는 위에서처럼 어떤 실수 $\psi_1$로 $a(\cos\psi_1 - \varepsilon)f_1 + b\sin\psi_1 f_2$ 꼴이고, $\psi$는 $\mathbb{R}$에서 $\mathbb{R}$로 가는 전사이므로 $\psi(t) = \psi_1$인 $t$가 있다.

**(4)** $y(s) = y(t)$인 것은 정확히 $\cos\psi(s) = \cos\psi(t)$이고 $\sin\psi(s) = \sin\psi(t)$일 때이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 정확히 어떤 정수 $n$에서 $\psi(s) = \psi(t) + 2\pi n$일 때이다. (1)에서 $\Psi_\varepsilon(\sigma + 2\pi n) = \Psi_\varepsilon(\sigma) + 2\pi n$이고 $\Psi_\varepsilon$은 단사이므로, 이것은 $\nu(s - t) = 2\pi n$, 곧 $s - t = nT$와 같다. $T^2 = 4\pi^2/\nu^2 = 4\pi^2a^3/k$이다.

**(5)** 중심력의 운동의 (5)에 의해 넓이는 $\tfrac{1}{2}\ell T = \tfrac{1}{2}\nu ab \cdot 2\pi/\nu = \pi ab$이다. [[examples-of-isoperimetric-inequality|등주 부등식의 예]]의 (3)에 의해 $(a\cos t, b\sin t)$의 부호 있는 넓이도 $\pi ab$이다.

**(6)** $r = a(1 - \varepsilon\cos\psi)$이므로 $0 < \varepsilon$이면 $r$가 가장 작은 것은 정확히 $\cos\psi = 1$일 때, 가장 큰 것은 정확히 $\cos\psi = -1$일 때이다. 삼각함수의 주기성의 (2), (3)에 의해 이것은 각각 $\psi \in 2\pi\mathbb{Z}$, $\psi - \pi \in 2\pi\mathbb{Z}$와 같다. $\psi - \varepsilon\sin\psi = \nu(t - t_0)$이고 이때 $\sin\psi = 0$이므로 $\nu(t - t_0)$은 각각 $2\pi n$, $2\pi n + \pi$이다. 거꾸로 $\nu(t - t_0)$이 이 값이면 $\Psi_\varepsilon$의 값이 하나이므로 $\psi$도 이 값이다.
:::

## 예시와 반례

:::example[원운동]
$\varepsilon = 0$이면 케플러 방정식은 $\psi = s$이고 $a = b$이므로
$$
\begin{aligned}
y(t) &= a\cos(\nu(t - t_0))f_1 \\
&\quad + a\sin(\nu(t - t_0))f_2
\end{aligned}
$$
입니다. 반지름이 $a$이고 각속도가 $\nu$인 등속 원운동입니다. $\nu^2a^3 = k$는 [[effective-potential|유효 퍼텐셜과 원운동]]의 (3)의 (ii)와 같은 식입니다.
:::

:::example[네 등분한 시각의 자리]
$t_0 = 0$이라 합시다. $t = T/2$이면 $\psi = \pi$이므로 가장 먼 점에 있습니다. 그러나 $t = T/4$일 때 $\psi$는 $\pi/2$가 아닙니다($0 < \varepsilon$). $\psi = \pi/2$, 곧 짧은지름의 끝에 이르는 시각은
$$
\begin{aligned}
\frac{1}{\nu}\Bigl(\frac{\pi}{2} - \varepsilon\Bigr) = \frac{T}{4} - \frac{\varepsilon T}{2\pi}
\end{aligned}
$$
로 $T/4$보다 빠릅니다. 초점에 가까운 절반을 지나는 데 걸리는 시간이 먼 절반을 지나는 시간보다 짧습니다.
:::

:::counterexample[다른 힘에서는 주기와 크기의 관계가 다르다]
$y'' = -\nu_0^2y$($0 < \nu_0$)에서 $L \ne 0$인 운동의 자취도 타원이지만, 원점은 초점이 아니라 중심이고, 주기 $2\pi/\nu_0$은 타원의 크기에 따라 달라지지 않습니다. $T^2$이 $a^3$에 비례한다는 것은 타원이라는 모양이 아니라 힘의 법칙에서 나옵니다.
:::

## 확인 질문

:::check[에너지가 같은 두 타원 운동의 주기는 같은가?]
같습니다. $a = -k/(2E)$이고 $T$는 $a$와 $k$로 정해집니다. 각운동량이 달라 이심률이 다르고 짧은반지름이 다르더라도 한 바퀴 도는 시간은 같습니다.
:::

:::check[(2)에서 주어진 해의 $\varepsilon$이 $0$이면 $f_1$은 하나로 정해지는가?]
아닙니다. $A = 0$이므로 $A$에서 방향을 얻을 수 없습니다. $L$에 수직인 단위벡터 가운데 아무것이나 고를 수 있고, 고른 것에 따라 $t_0$이 달라집니다. 원에는 원점에 가장 가까운 점이 따로 없기 때문입니다.
:::
