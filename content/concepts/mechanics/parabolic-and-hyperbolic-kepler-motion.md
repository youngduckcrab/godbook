---
title: 포물선 운동과 쌍곡선 운동
title_en: Parabolic and Hyperbolic Kepler Motion
aliases: [포물선 케플러 운동, 쌍곡선 케플러 운동, 쌍곡선 운동의 꺾인 각, parabolic Kepler motion, hyperbolic Kepler motion, deflection angle]
kind: theorem
field: mechanics
msc: ["70F05"]
level: undergrad
summary: 각운동량이 0이 아니고 에너지가 0 이상인 케플러 문제의 운동을 매개변수로 적는다. 에너지가 0이면 포물선 전체를, 양수이면 쌍곡선의 한 가지 전체를 한 번 지나며, 두 시간 방향 모두에서 한없이 멀어진다. 쌍곡선 운동에서 속도의 방향이 꺾이는 각은 이심률로 정해진다.
requires: [laplace-runge-lenz-vector, kepler-orbits-and-hodograph, focal-conic, newton-equation-of-motion, hyperbolic-cosine-and-sine, inverse-cosine, trigonometric-addition-formulas, derivative-and-monotonicity, intermediate-value-theorem, rules-for-higher-derivatives-of-real-functions, positively-oriented-orthonormal-basis, orthonormal-list, function-diverges-to-infinity, limit-at-infinity]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "2.2절의 분류 (p.48), 2.2.3 소절, 식 (2.37)–(2.40) (pp.53–54)"
    checked: original
    note: "출처의 2.2.3 소절은 쌍곡선인 자취의 모양과 긴반지름의 식을 다룬다. 이 항목은 여기에 시각과 자리를 잇는 매개변수의 식을 더해 적고 미분해서 확인한다. 포물선의 식도 같은 방법으로 확인한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 수치 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$k$는 양수이다. 케플러 문제와 $E$, $L$, $A$는 [[laplace-runge-lenz-vector|케플러 문제와 라플라스–룽게–렌츠 벡터]]의 것이고, $\mathcal{C}(\mathbf{e}, p)$와 포물선, 쌍곡선의 한 가지는 [[focal-conic|초점과 이심률로 쓴 이차곡선]]의 것이다. 최대 해는 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]], $\cosh$와 $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 것이고, $\infty$에서의 수렴과 발산은 [[limit-at-infinity|무한대에서의 극한]]과 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 것이다. $f_1, f_2$는 [[orthonormal-list|정규직교 열]]이고 $t_0$은 실수이다. 다음이 성립한다.

1. (포물선 운동) $p$가 양수이고 $\ell = \sqrt{kp}$라 하자. 실수 $t$마다
   $$
   \frac{p^2}{2\ell}\Bigl(\sigma + \frac{\sigma^3}{3}\Bigr) = t - t_0
   $$
   인 실수 $\sigma = \sigma(t)$가 정확히 하나 있고,
   $$
   \begin{aligned}
   y(t) &= \tfrac{1}{2}p\,(1 - \sigma(t)^2)f_1 \\
   &\quad + p\,\sigma(t)f_2
   \end{aligned}
   $$
   로 정한 $y : \mathbb{R} \to \mathbb{R}^3$은 케플러 문제의 최대 해이며
   $$
   \begin{aligned}
   &E = 0, \quad L = \ell f_1 \times f_2, \\
   &A = kf_1, \\
   &\lVert y(t) \rVert = \tfrac{1}{2}p\,(1 + \sigma(t)^2)
   \end{aligned}
   $$
   이다. 거꾸로 $L \ne 0$이고 $E = 0$인 최대 해는 모두 이 꼴이고, $p = \lVert L \rVert^2/k$, $f_1 = A/k$, $f_2 = \lVert L \rVert^{-1}L \times f_1$이다.
2. (쌍곡선 운동) $a$가 양수이고 $1 < \varepsilon$이며
   $$
   b = a\sqrt{\varepsilon^2 - 1}, \quad \nu = \sqrt{\frac{k}{a^3}}
   $$
   이라 하자. 실수 $t$마다
   $$
   \varepsilon\sinh\psi - \psi = \nu(t - t_0)
   $$
   인 실수 $\psi = \psi(t)$가 정확히 하나 있고,
   $$
   \begin{aligned}
   y(t) &= a(\varepsilon - \cosh\psi(t))f_1 \\
   &\quad + b\sinh\psi(t)\,f_2
   \end{aligned}
   $$
   로 정한 $y : \mathbb{R} \to \mathbb{R}^3$은 케플러 문제의 최대 해이며
   $$
   \begin{aligned}
   &E = \frac{k}{2a}, \quad A = k\varepsilon f_1, \\
   &L = \sqrt{ka(\varepsilon^2 - 1)}\,f_1 \times f_2, \\
   &\lVert y(t) \rVert = a(\varepsilon\cosh\psi(t) - 1)
   \end{aligned}
   $$
   이다. 거꾸로 $L \ne 0$이고 $0 < E$인 최대 해는 모두 이 꼴이고, $a = k/(2E)$, $\varepsilon = \lVert A \rVert/k$, $f_1 = A/(k\varepsilon)$, $f_2 = \lVert L \rVert^{-1}L \times f_1$이다.
3. (자취와 먼 시각) $y$가 (1)이나 (2)의 해이면, $t$를 $y(t)$로 보내는 사상은 단사이고 $\{y(t) : t \in \mathbb{R}\}$는 (1)에서는 포물선 $\mathcal{C}(f_1, p)$ 전체, (2)에서는 쌍곡선의 한 가지 $\mathcal{C}(\varepsilon f_1, a(\varepsilon^2 - 1))$ 전체이다. $t$가 $\infty$로 갈 때와 $-\infty$로 갈 때 모두 $\lVert y(t) \rVert$는 $\infty$로 발산하고 $\lVert y'(t) \rVert$는 $\sqrt{2E}$로 수렴한다. 거리는 $t = t_0$일 때만 가장 작다.
4. (꺾인 각) $y$가 (2)의 해이고
   $$
   \mathbf{v}_{\pm} = \frac{\sqrt{2E}}{\varepsilon}\bigl(\mp f_1 + \sqrt{\varepsilon^2 - 1}\,f_2\bigr)
   $$
   라 하자(위 부호는 위 부호끼리 맞춘다). $y'(t)$의 성분은 $t$가 $\infty$로 갈 때 $\mathbf{v}_+$의 성분으로, $-\infty$로 갈 때 $\mathbf{v}_-$의 성분으로 수렴한다. $\langle \mathbf{v}_+, \mathbf{v}_- \rangle = 2E\cos\theta$이고 $0 < \theta < \pi$인 $\theta$가 정확히 하나 있고
   $$
   \begin{aligned}
   \cos\theta &= 1 - \frac{2}{\varepsilon^2}, \\
   \sin\frac{\theta}{2} &= \frac{1}{\varepsilon}
   \end{aligned}
   $$
   이다. $\theta$를 이 운동의 **꺾인 각**(deflection angle)이라 한다.
:::

:::english
Let $k > 0$, let $f_1, f_2$ be an orthonormal list and $t_0$ a real number. The following hold for the Kepler problem.

1. (Parabolic motion) Let $p > 0$ and $\ell = \sqrt{kp}$. For each real $t$ there is exactly one real $\sigma = \sigma(t)$ with $\frac{p^2}{2\ell}(\sigma + \sigma^3/3) = t - t_0$, and $y(t) = \tfrac{1}{2}p(1 - \sigma^2)f_1 + p\sigma f_2$ is a maximal solution on $\mathbb{R}$ with $E = 0$, $L = \ell f_1 \times f_2$, $A = kf_1$ and $\lVert y \rVert = \tfrac{1}{2}p(1 + \sigma^2)$. Conversely every maximal solution with $L \ne 0$ and $E = 0$ has this form, with $p = \lVert L \rVert^2/k$, $f_1 = A/k$, $f_2 = \lVert L \rVert^{-1}L \times f_1$.
2. (Hyperbolic motion) Let $a > 0$, $\varepsilon > 1$, $b = a\sqrt{\varepsilon^2 - 1}$ and $\nu = \sqrt{k/a^3}$. For each real $t$ there is exactly one real $\psi = \psi(t)$ with $\varepsilon\sinh\psi - \psi = \nu(t - t_0)$, and $y(t) = a(\varepsilon - \cosh\psi)f_1 + b\sinh\psi\,f_2$ is a maximal solution on $\mathbb{R}$ with $E = k/(2a)$, $L = \sqrt{ka(\varepsilon^2 - 1)}\,f_1 \times f_2$, $A = k\varepsilon f_1$ and $\lVert y \rVert = a(\varepsilon\cosh\psi - 1)$. Conversely every maximal solution with $L \ne 0$ and $E > 0$ has this form, with $a = k/(2E)$, $\varepsilon = \lVert A \rVert/k$, $f_1 = A/(k\varepsilon)$, $f_2 = \lVert L \rVert^{-1}L \times f_1$.
3. (Trajectory and large times) Let $y$ be a solution as in (1) or (2). The map $t$ to $y(t)$ is injective, and its image is the whole parabola $\mathcal{C}(f_1, p)$ in case (1) and the whole branch of the hyperbola $\mathcal{C}(\varepsilon f_1, a(\varepsilon^2 - 1))$ in case (2). As $t \to \infty$ and as $t \to -\infty$, $\lVert y(t) \rVert$ diverges to $\infty$ and $\lVert y'(t) \rVert$ converges to $\sqrt{2E}$. The distance is least only at $t = t_0$.
4. (Deflection angle) Let $y$ be a solution as in (2) and $\mathbf{v}_{\pm} = \frac{\sqrt{2E}}{\varepsilon}(\mp f_1 + \sqrt{\varepsilon^2 - 1}\,f_2)$. The components of $y'(t)$ converge to those of $\mathbf{v}_+$ as $t \to \infty$ and to those of $\mathbf{v}_-$ as $t \to -\infty$. There is exactly one $\theta$ with $0 < \theta < \pi$ and $\langle \mathbf{v}_+, \mathbf{v}_- \rangle = 2E\cos\theta$; it satisfies $\cos\theta = 1 - 2/\varepsilon^2$ and $\sin(\theta/2) = 1/\varepsilon$. It is called the **deflection angle**.
:::

## 직관

에너지가 $0$ 이상이면 질점은 멀리서 와서 원점 곁을 한 번 지나고 다시 멀리 갑니다. 되돌아오지 않으므로 주기도 없습니다. 타원에서 $\psi$로 적었던 식에서 코사인과 사인을 쌍곡코사인과 쌍곡사인으로 바꾸고 부호를 맞추면 쌍곡선의 식이 됩니다.

에너지가 양수인 질점은 멀리서도 $\sqrt{2E}$에 가까운 빠르기를 가집니다. 멀리 가면 퍼텐셜이 $0$에 가까워져 에너지가 모두 운동에너지가 되기 때문입니다. 에너지가 $0$이면 멀어질수록 느려져 빠르기가 $0$에 다가가지만, 멈추지는 않고 거리는 한없이 커집니다.

꺾인 각은 멀리서 들어올 때와 멀리 나갈 때의 속도 방향의 차이입니다. $\varepsilon$이 크면 $\theta$는 작습니다. 빠르거나 멀리 비켜 지나가는 질점은 거의 곧게 지나간다는 뜻입니다. $\varepsilon$이 $1$에 가까우면 $\theta$는 $\pi$에 가까워, 질점은 원점을 돌아 온 쪽으로 거의 되돌아갑니다. [[kepler-orbits-and-hodograph|속도의 원]]으로도 볼 수 있습니다. $0 < E$이면 원점이 원 바깥에 있고, $\mathbf{v}_+$와 $\mathbf{v}_-$의 끝점은 원점에서 원에 그은 두 접선이 원에 닿는 점입니다.

## 증명

:::idea
타원의 경우와 같다. 매개변수를 시각으로 미분한 식이 거리의 역수에 비례하므로 성분을 두 번 미분하기 쉽다. 주어진 해는 자취 위의 한 점에서 매개변수의 값을 찾아, 보존량이 같은 두 해가 한 점에서 만나면 시각만 옮긴 것이라는 사실을 쓴다.
:::

:::hint
$r = \lVert y \rVert$라 하면 (1)에서 $\sigma' = \ell/(pr)$, (2)에서 $\psi' = \nu a/r$이다.
:::

:::proof
"자취 (n)"은 [[kepler-orbits-and-hodograph|케플러 문제의 자취와 속도의 원]], "이차곡선 (n)"은 [[focal-conic|초점과 이심률로 쓴 이차곡선]]의 번호이다. $f_3 = f_1 \times f_2$라 하면 [[positively-oriented-orthonormal-basis|양의 방향 정규직교 기저]]의 (3), (4)에 의해 $f_1, f_2, f_3$은 양의 방향 정규직교 기저이고 $f_1 \times f_3 = -f_2$, $f_2 \times f_3 = f_1$이다. $y = \xi f_1 + \eta f_2$로 쓴다. $L = \ell f_3$이면 $y' \times L = \ell\eta'f_1 - \ell\xi'f_2$이므로
$$
\begin{aligned}
A &= \Bigl(\ell\eta' - \frac{k\xi}{r}\Bigr)f_1 \\
&\quad - \Bigl(\ell\xi' + \frac{k\eta}{r}\Bigr)f_2
\end{aligned}
$$
이다($r = \lVert y \rVert$).

**매개변수.** $g_1(\sigma) = \sigma + \sigma^3/3$, $g_2(\psi) = \varepsilon\sinh\psi - \psi$라 하자. $g_1' = 1 + \sigma^2 \ge 1$이고 $g_2' = \varepsilon\cosh\psi - 1 \ge \varepsilon - 1 > 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $g_1$, $g_2$는 순증가이다. $g_1(\sigma) - \sigma$와 $g_2(\psi) - (\varepsilon - 1)\psi$는 도함수가 $0$ 이상이고 $0$에서의 값이 $0$이므로 그 항목의 (3)에 의해, $0 \le x$이면 $x \le g_1(x)$, $(\varepsilon - 1)x \le g_2(x)$이고 $x \le 0$이면 부등호가 반대이다. 따라서 $g_1$, $g_2$는 위로도 아래로도 유계가 아니고, [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $\mathbb{R}$에서 $\mathbb{R}$로 가는 순증가 전단사이다. [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (8)에 의해 역함수는 모든 차수로 연속미분가능하고, $\sigma(t)$와 $\psi(t)$도 그렇다. 둘은 순증가이고 $\mathbb{R}$로의 전사이므로, $t$가 $\infty$로 갈 때 $\infty$로, $-\infty$로 갈 때 $-\infty$로 발산한다. $t = t_0$에서의 값은 $0$이다.

**(1)의 앞부분.** $\xi = \tfrac{1}{2}p(1 - \sigma^2)$, $\eta = p\sigma$이면 $\xi^2 + \eta^2 = \tfrac{1}{4}p^2(1 + \sigma^2)^2$이므로 $r = \tfrac{1}{2}p(1 + \sigma^2)$이다. 정의식을 미분하면 $\frac{p^2}{2\ell}(1 + \sigma^2)\sigma' = 1$, 곧 $\sigma' = \ell/(pr)$이다. 따라서
$$
\xi' = -\frac{\ell\sigma}{r}, \quad \eta' = \frac{\ell}{r}, \quad r' = \frac{\ell\sigma}{r}
$$
이고, $r - p\sigma^2 = \xi$이므로
$$
\begin{aligned}
\xi'' &= -\frac{\ell(\sigma'r - \sigma r')}{r^2} \\
&= -\frac{\ell^2(r - p\sigma^2)}{pr^3} = -\frac{\ell^2}{p}\cdot\frac{\xi}{r^3}, \\
\eta'' &= -\frac{\ell r'}{r^2} = -\frac{\ell^2\sigma}{r^3} \\
&= -\frac{\ell^2}{p}\cdot\frac{\eta}{r^3}
\end{aligned}
$$
이다. $\ell^2/p = k$이므로 $y$는 케플러 문제의 해이고, 정의역이 $\mathbb{R}$이므로 최대 해이다. $\lVert y' \rVert^2 = \ell^2(1 + \sigma^2)/r^2 = 2\ell^2/(pr) = 2k/r$이므로 $E = 0$이다. $\xi\eta' - \eta\xi' = \ell(\xi + p\sigma^2)/r = \ell$이므로 $L = \ell f_3$이다. $\ell^2 - k\xi = k(p - \xi) = kr$이고 $-\ell^2\sigma + kp\sigma = 0$이므로 $A = kf_1$이다.

**(2)의 앞부분.** $C = \cosh\psi$, $S = \sinh\psi$, $\xi = a(\varepsilon - C)$, $\eta = bS$라 하자. $C^2 - S^2 = 1$이므로
$$
\begin{aligned}
\xi^2 + \eta^2 &= a^2\bigl(\varepsilon^2 - 2\varepsilon C + C^2 \\
&\qquad + (\varepsilon^2 - 1)(C^2 - 1)\bigr) \\
&= a^2(\varepsilon C - 1)^2
\end{aligned}
$$
이고, $1 < \varepsilon C$이므로 $r = a(\varepsilon C - 1)$이다. 정의식을 미분하면 $\psi' = \nu a/r$이다. 따라서
$$
\begin{aligned}
\xi' &= -\frac{\nu a^2S}{r}, \qquad \eta' = \frac{\nu abC}{r}, \\
r' &= a\varepsilon S\psi'
\end{aligned}
$$
이고, $Cr - a\varepsilon S^2 = a(\varepsilon - C) = \xi$, $Sr - a\varepsilon SC = -aS$이므로
$$
\begin{aligned}
\xi'' &= -\frac{\nu a^2\psi'}{r^2}\bigl(Cr - a\varepsilon S^2\bigr) \\
&= -\frac{\nu^2a^3}{r^3}\,\xi, \\
\eta'' &= \frac{\nu ab\psi'}{r^2}\bigl(Sr - a\varepsilon SC\bigr) \\
&= -\frac{\nu^2a^3}{r^3}\,\eta
\end{aligned}
$$
이다. $\nu^2a^3 = k$이므로 $y$는 케플러 문제의 최대 해이다. $a^2S^2 + b^2C^2 = a^2(\varepsilon^2C^2 - 1) = r(r + 2a)$이므로
$$
\begin{aligned}
\tfrac{1}{2}\lVert y' \rVert^2 &= \frac{\nu^2a^2(r + 2a)}{2r} \\
&= \frac{k}{2a} + \frac{k}{r}
\end{aligned}
$$
이고 $E = k/(2a)$이다. $\xi\eta' - \eta\xi' = \nu a^2b(\varepsilon C - C^2 + S^2)/r = \nu ab$이고 $\nu a^2 = \sqrt{ka}$이므로 $L = \ell f_3$, $\ell = \nu ab = \sqrt{ka(\varepsilon^2 - 1)}$이다. 끝으로
$$
\begin{aligned}
\ell\eta' - \frac{k\xi}{r} &= \frac{ka}{r}\bigl((\varepsilon^2 - 1)C \\
&\qquad\quad - \varepsilon + C\bigr) \\
&= \frac{ka\varepsilon(\varepsilon C - 1)}{r} = k\varepsilon, \\
\ell\xi' + \frac{k\eta}{r} &= \frac{-\nu^2a^3bS + kbS}{r} = 0
\end{aligned}
$$
이므로 $A = k\varepsilon f_1$이다.

**(1), (2)의 뒷부분.** $z$가 $L \ne 0$이고 $0 \le E$인 최대 해라 하자. 자취 (1), (2)에 의해 정의역은 $\mathbb{R}$이고 $1 \le \varepsilon = \lVert A \rVert/k$이다. $f_3 = L/\lVert L \rVert$, $f_1 = A/(k\varepsilon)$, $f_2 = f_3 \times f_1$로 두고 $z(0) = \xi f_1 + \eta f_2$라 하자. $p = \lVert L \rVert^2/k$라 하면 $z(0) \in \mathcal{C}(\varepsilon f_1, p)$이다.

$E = 0$이면 $\varepsilon = 1$이고, 이차곡선 (3)에 의해 $\sigma_0 = \eta/p$로 두면 $\xi = \tfrac{1}{2}p(1 - \sigma_0^2)$이다. $t_0 = -\frac{p^2}{2\ell}g_1(\sigma_0)$으로 정한 (1)의 해를 $y$라 하면 $y(0) = z(0)$이다.

$0 < E$이면 $1 < \varepsilon$이고 $a = k/(2E)$라 하면 자취 (2)에 의해 $p = a(\varepsilon^2 - 1)$이다. $\sinh$는 전단사이므로 $\eta = b\sinh\psi_0$인 $\psi_0$이 있다. 이차곡선 (4)에 의해 $(a\varepsilon - \xi)^2 = a^2(1 + (\sinh\psi_0)^2) = a^2(\cosh\psi_0)^2$이고 $\xi < a\varepsilon$이므로 $\xi = a(\varepsilon - \cosh\psi_0)$이다. $t_0 = -\nu^{-1}g_2(\psi_0)$으로 정한 (2)의 해를 $y$라 하면 $y(0) = z(0)$이다.

두 경우 모두 $y$와 $z$의 $L$과 $A$가 같으므로 자취 (3)에 의해 $z = y$이다. $a$, $\varepsilon$, $p$, $f_1$, $f_2$가 진술과 같은 것은 앞부분의 $E$, $L$, $A$의 식에서 나온다.

**(3)** 앞부분의 $E$, $L$, $A$와 자취 (2)에 의해 $y(t)$는 진술의 집합의 원소이다. 거꾸로 그 집합의 원소는 뒷부분의 증명에서처럼 어떤 매개변수의 값에서 나오고, $\sigma(t)$와 $\psi(t)$는 $\mathbb{R}$로의 전사이다. $\eta = p\sigma$와 $\eta = b\sinh\psi$는 매개변수의 순증가 함수이므로 $t$를 $y(t)$로 보내는 사상은 단사이다.

$r$는 $\tfrac{1}{2}p(1 + \sigma^2) \ge \tfrac{1}{2}p\lvert \sigma \rvert$이거나, $\lvert \sinh\psi \rvert < \cosh\psi$이고 $0 \le x$일 때 $x \le \sinh x$이므로 $r \ge a(\varepsilon\lvert \psi \rvert - 1)$이다. 따라서 무한대로 발산하는 함수의 (8)에 의해 두 시간 방향에서 $r$는 $\infty$로 발산한다. $\lVert y' \rVert^2 = 2E + 2k/r$는 그 항목의 (10)의 (i)과 (12)의 (ii)에 의해 $2E$로 수렴하고, 제곱근은 연속이므로 $\lVert y' \rVert$는 $\sqrt{2E}$로 수렴한다. $r$가 가장 작은 것은 $\sigma = 0$이나 $\psi = 0$일 때, 곧 $t = t_0$일 때뿐이다.

**(4)** $\nu a = \sqrt{k/a} = \sqrt{2E}$이고 $r = a(\varepsilon C - 1)$이므로
$$
\begin{aligned}
\xi' &= -\sqrt{2E}\,\frac{S/C}{\varepsilon - 1/C}, \\
\eta' &= \sqrt{2E}\,\frac{\sqrt{\varepsilon^2 - 1}}{\varepsilon - 1/C}
\end{aligned}
$$
이다. $t$가 $\infty$로 가면 $\psi$와 $C$가 $\infty$로 발산하므로 $1/C$은 $0$으로 수렴한다. $(S/C)^2 = 1 - 1/C^2$이고 $S/C$의 부호는 $\psi$의 부호이므로 $S/C$는 $t$가 $\infty$로 갈 때 $1$로, $-\infty$로 갈 때 $-1$로 수렴한다. 따라서 $y'$의 $f_1$, $f_2$에 대한 성분은 $\mathbf{v}_\pm$의 것으로 수렴한다. $\mathbb{R}^3$의 표준 성분은 이 둘의 일차결합이므로 역시 수렴한다.

두 벡터의 내적은
$$
\begin{aligned}
\langle \mathbf{v}_+, \mathbf{v}_- \rangle &= \frac{2E}{\varepsilon^2}\bigl(-1 + (\varepsilon^2 - 1)\bigr) \\
&= 2E\Bigl(1 - \frac{2}{\varepsilon^2}\Bigr)
\end{aligned}
$$
이고 $-1 < 1 - 2/\varepsilon^2 < 1$이므로, [[inverse-cosine|아크코사인]]의 (1)에 의해 $\cos\theta = 1 - 2/\varepsilon^2$인 $\theta \in (0, \pi)$가 정확히 하나 있다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $2(\sin\tfrac{\theta}{2})^2 = 1 - \cos\theta = 2/\varepsilon^2$이고, $0 < \tfrac{\theta}{2} < \pi$에서 사인은 양수이므로 $\sin\tfrac{\theta}{2} = 1/\varepsilon$이다.
:::

## 예시와 반례

:::example[꺾인 각이 직각인 운동]
$\varepsilon = \sqrt{2}$이면 $\cos\theta = 0$이므로 $\theta = \pi/2$입니다. 이때 $b = a$이고 $\mathbf{v}_{\pm} = \sqrt{E}(\mp f_1 + f_2)$이며 두 벡터는 서로 수직입니다. $\varepsilon = 2$이면 $\sin\tfrac{\theta}{2} = \tfrac{1}{2}$이고 $\cos\theta = \tfrac{1}{2}$이므로 $\theta = \pi/3$입니다.
:::

:::example[포물선 운동이 직각만큼 도는 시간]
(1)에서 $\sigma = 1$이면 $\xi = 0$, $\eta = p$입니다. 원점에 가장 가까운 점에서 여기까지 가는 데 걸리는 시간은
$$
\frac{p^2}{2\ell}\cdot\frac{4}{3} = \frac{2}{3}\sqrt{\frac{p^3}{k}}
$$
입니다. $\sigma$가 크면 $t - t_0$은 $\sigma^3$에, 거리는 $\sigma^2$에 거의 비례하므로, 거리는 시간의 $\tfrac{2}{3}$제곱과 비슷한 빠르기로 커집니다.
:::

:::counterexample[에너지가 음수이면 멀어지지 않는다]
$E < 0$이면 $\lVert y \rVert \le -k/E$입니다. $0 \le \tfrac{1}{2}\lVert y' \rVert^2 = E + k/\lVert y \rVert$이기 때문입니다. 그래서 (3)의 발산은 $E$가 아무리 $0$에 가까운 음수여도 거짓입니다. 매개변수의 식도 코사인과 사인으로 바뀝니다.
:::

## 확인 질문

:::check[꺾인 각 $\theta$가 $0$이나 $\pi$가 되는 운동이 있는가?]
$L \ne 0$이고 $0 < E$이면 없습니다. $\sin\tfrac{\theta}{2} = 1/\varepsilon$이고 $1 < \varepsilon$이므로 $0 < \theta < \pi$입니다. $\varepsilon$을 크게 하면 $0$에, $1$에 가깝게 하면 $\pi$에 얼마든지 가까워집니다.
:::

:::check[포물선 운동에도 (4)와 같은 극한의 속도가 있는가?]
$E = 0$이면 $\lVert y' \rVert$가 $0$으로 수렴하므로 극한의 속도는 $0$이고 방향이 없습니다. 단위벡터 $\lVert y' \rVert^{-1}y'$을 보면 $t$가 $\infty$로 갈 때 $-f_1$로, $-\infty$로 갈 때 $f_1$로 갑니다. 들어올 때와 나갈 때의 방향이 정반대인 셈입니다.
:::
