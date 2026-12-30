---
title: 충돌하는 케플러 운동
title_en: Collision Orbits of the Kepler Problem
aliases: [충돌 운동, 케플러 문제의 직선 운동, 자유낙하 시간, collision orbit, rectilinear Kepler motion, free-fall time]
kind: theorem
field: mechanics
msc: ["70F05", "70F16"]
level: undergrad
summary: 각운동량이 0인 케플러 문제의 운동은 한 반직선 위의 운동이다. 에너지의 부호에 따른 세 경우를 모두 명시한다. 어느 경우든 운동은 유한한 시각에 원점으로 다가가며 끝나거나 원점에서 나오며 시작하고, 그때 빠르기는 한없이 커진다. 멈춘 채 놓은 질점이 원점에 닿기까지 걸리는 시간도 구한다.
requires: [periodicity-of-trigonometric-functions, laplace-runge-lenz-vector, kepler-orbits-and-hodograph, central-force-motion, newton-equation-of-motion, derivatives-of-cosine-and-sine, inverse-cosine, hyperbolic-cosine-and-sine, derivative-and-monotonicity, intermediate-value-theorem, inverse-of-strictly-monotone-function, rules-for-higher-derivatives-of-real-functions, real-power, function-diverges-to-infinity, one-sided-limit]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "문제 2.8 (p.56)과 그 풀이 (p.242)"
    checked: original
    note: "출처의 문제는 고르게 퍼진 먼지구름이 스스로 끌려 모이는 시간을 묻고, 풀이는 직선 운동을 이심률이 1 인 타원의 절반으로 보아 케플러 제3법칙에서 (5)와 같은 식을 얻는다. 이 항목은 직선 운동의 식을 미분해 확인하고 거기에서 시간을 읽는다."
  - ref: trench-differential-equations-bvp
    loc: "4.3절 Elementary Mechanics, Escape Velocity 소절, book/chapters/04/4.3.tex:364–464; Exercise 4.3.20, 4.3.tex:644–651"
    checked: original
    note: "출처는 지구 중심에서의 거리의 제곱에 반비례하는 중력을 받아 곧장 올라가는 물체에서 속도를 높이의 함수로 풀어, 경계의 빠르기 이상이면 계속 올라가고 그보다 작으면 가장 높은 곳에 이른 뒤 떨어짐을 보인다. 예시 '달아나는 빠르기'와 같은 계산이다. Exercise 4.3.20은 떨어지지 않는 경우에 높이가 한없이 커짐을 보이는 문제이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 수치 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$k$는 양수이다. 케플러 문제 $y'' = -k\lVert y \rVert^{-3}y$와 에너지 $E$, 각운동량 $L$은 [[laplace-runge-lenz-vector|케플러 문제와 라플라스–룽게–렌츠 벡터]]의 것이고, 최대 해는 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 것이다. $\cosh$와 $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], 한쪽 극한과 발산은 [[one-sided-limit|한쪽 극한]]과 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 것이다.

$y : J \to \mathbb{R}^3$은 $L = 0$인 최대 해이다. [[central-force-motion|중심력의 운동]]의 (3)의 (ii)에 의해 단위벡터 $u$가 있어 $r = \lVert y \rVert$라 하면 $y = ru$이고
$$
r'' = -\frac{k}{r^2}, \qquad E = \tfrac{1}{2}(r')^2 - \frac{k}{r}
$$
이다. 다음이 성립한다.

1. (에너지가 음수) $E < 0$이라 하고 $a = -k/(2E)$, $\nu = \sqrt{k/a^3}$이라 하자. 실수 $t_0$이 정확히 하나 있어
   $$
   J = \Bigl(t_0,\ t_0 + \frac{2\pi}{\nu}\Bigr)
   $$
   이고, 모든 $t \in J$에서
   $$
   \begin{aligned}
   r(t) &= a(1 - \cos\psi), \\
   \psi - \sin\psi &= \nu(t - t_0)
   \end{aligned}
   $$
   이다. 여기서 $\psi = \psi(t)$는 둘째 식을 만족하는 $(0, 2\pi)$의 하나뿐인 원소이다.
2. (에너지가 $0$) $E = 0$이면 $r'$은 $J$에서 $0$이 되지 않고 부호가 변하지 않는다. 실수 $t_0$이 정확히 하나 있어, $0 < r'$이면 $J = (t_0, \infty)$이고 $r' < 0$이면 $J = (-\infty, t_0)$이며, 모든 $t \in J$에서
   $$
   r(t) = \Bigl(\frac{9k}{2}\Bigr)^{1/3}\lvert t - t_0 \rvert^{2/3}
   $$
   이다.
3. (에너지가 양수) $0 < E$라 하고 $a = k/(2E)$, $\nu = \sqrt{k/a^3}$이라 하자. $r'$은 $J$에서 $0$이 되지 않고 부호가 변하지 않는다. 실수 $t_0$이 정확히 하나 있어, $0 < r'$이면 $J = (t_0, \infty)$이고 $r' < 0$이면 $J = (-\infty, t_0)$이며, 모든 $t \in J$에서
   $$
   \begin{aligned}
   r(t) &= a(\cosh\psi - 1), \\
   \sinh\psi - \psi &= \nu\lvert t - t_0 \rvert
   \end{aligned}
   $$
   이다. 여기서 $\psi = \psi(t)$는 둘째 식을 만족하는 하나뿐인 양수이다.
4. (충돌) $J$는 $\mathbb{R}$이 아니다. $c$가 실수이고 $c = \inf J$이거나 $c = \sup J$이면, $t$가 $J$ 안에서 $c$로 갈 때 $r(t)$는 $0$으로 수렴하고 $\lvert r'(t) \rvert$는 $\infty$로 발산한다. 따라서 케플러 문제의 최대 해의 정의역이 $\mathbb{R}$인 것은 정확히 그 각운동량이 $0$이 아닐 때이다.
5. (놓은 질점이 떨어지는 시간) $R$이 양수이고 어떤 $t_1 \in J$에서 $r(t_1) = R$, $r'(t_1) = 0$이면 $J$는 유계이고
   $$
   \begin{aligned}
   \sup J - t_1 &= t_1 - \inf J \\
   &= \pi\sqrt{\frac{R^3}{8k}}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $k > 0$ and let $y : J \to \mathbb{R}^3$ be a maximal solution of the Kepler problem $y'' = -ky/\lVert y \rVert^3$ with $L = 0$. Then $y = ru$ with a unit vector $u$ and $r = \lVert y \rVert$, and $r'' = -k/r^2$, $E = \tfrac{1}{2}(r')^2 - k/r$. The following hold.

1. (Negative energy) Let $E < 0$, $a = -k/(2E)$ and $\nu = \sqrt{k/a^3}$. There is exactly one real $t_0$ such that $J = (t_0, t_0 + 2\pi/\nu)$ and, for all $t \in J$, $r(t) = a(1 - \cos\psi)$, where $\psi = \psi(t)$ is the only element of $(0, 2\pi)$ with $\psi - \sin\psi = \nu(t - t_0)$.
2. (Zero energy) If $E = 0$, then $r'$ has no zero and constant sign on $J$. There is exactly one real $t_0$ such that $J = (t_0, \infty)$ if $r' > 0$, $J = (-\infty, t_0)$ if $r' < 0$, and $r(t) = (9k/2)^{1/3}\lvert t - t_0 \rvert^{2/3}$ for all $t \in J$.
3. (Positive energy) Let $E > 0$, $a = k/(2E)$ and $\nu = \sqrt{k/a^3}$. Then $r'$ has no zero and constant sign on $J$. There is exactly one real $t_0$ such that $J = (t_0, \infty)$ if $r' > 0$, $J = (-\infty, t_0)$ if $r' < 0$, and $r(t) = a(\cosh\psi - 1)$ for all $t \in J$, where $\psi = \psi(t)$ is the only positive number with $\sinh\psi - \psi = \nu\lvert t - t_0 \rvert$.
4. (Collision) $J$ is not $\mathbb{R}$. If a real number $c$ equals $\inf J$ or $\sup J$, then $r(t)$ converges to $0$ and $\lvert r'(t) \rvert$ diverges to $\infty$ as $t$ tends to $c$ in $J$. Hence a maximal solution of the Kepler problem is defined on all of $\mathbb{R}$ precisely when its angular momentum is not zero.
5. (Falling time) If $R > 0$ and $r(t_1) = R$, $r'(t_1) = 0$ for some $t_1 \in J$, then $J$ is bounded and $\sup J - t_1 = t_1 - \inf J = \pi\sqrt{R^3/(8k)}$.
:::

## 직관

각운동량이 $0$이면 원점을 비켜 갈 옆 방향의 속도가 없습니다. 위로 던진 공처럼 올라갔다가 떨어지거나, 충분히 빠르면 떨어지지 않고 멀리 갑니다. 다만 땅이 아니라 원점으로 떨어지고, 원점에 가까울수록 힘이 한없이 세집니다.

세 식은 앞에서 본 타원, 포물선, 쌍곡선 운동의 식에서 이심률을 $1$로 둔 것과 닮았습니다. 타원의 이심률이 $1$에 가까우면 짧은반지름이 $0$에 가까워 타원은 거의 선분이 됩니다. 그러나 이것은 식을 짐작하게 하는 그림일 뿐입니다. 이심률이 $1$보다 작은 타원 운동은 아무리 납작해도 모든 시각에서 있고, 직선 운동은 유한한 시각에 끝납니다. 그래서 증명은 극한을 취하지 않고 식을 직접 확인합니다.

충돌한 뒤에 어떻게 되는지는 방정식이 말해 주지 않습니다. 원점에서 힘이 정의되지 않기 때문입니다. (1)의 $\psi$를 $2\pi$ 뒤로 잇는 것은 원점에서 되튀는 운동을 뜻하지만, 그것은 새로 정하는 규칙이지 이 방정식의 해가 아닙니다.

## 증명

:::idea
세 식이 $r'' = -k/r^2$을 만족하고 정의역의 끝에서 $r$가 $0$으로 간다는 것을 확인한다. 끝에서 $0$으로 가므로 해를 더 늘일 수 없다. 주어진 해와 어느 시각의 자리와 속도가 같은 것을 고르면 유일성에 의해 같다. 이때 에너지가 속도의 크기를 정하므로 자리와 속도의 부호만 맞추면 된다.
:::

:::hint
(1)에서 $\psi' = \nu a/r$이고 $r' = \nu a^2\sin\psi/r$이다. $E$가 같고 $r$의 값이 같으면 $(r')^2$이 같다.
:::

:::proof
$h(r) = -k/r^2$이므로 중심력의 운동의 (3)의 (ii)에 의해, 값이 양수인 두 번 미분가능한 함수 $r$가 $r'' = -k/r^2$을 만족하는 것과 $ru$가 $L = 0$인 케플러 문제의 해인 것은 같은 말이다($u$는 고정한 단위벡터). 이런 $r$를 "직선 해"라 부르자. $\lVert (ru)' \rVert = \lvert r' \rvert$이므로 에너지는 $\tfrac{1}{2}(r')^2 - k/r$이다.

다음 두 가지를 거듭 쓴다.

- (가) 직선 해 $\rho : I \to \mathbb{R}$에서 $I$가 열린구간이고, $I$의 실수인 끝점마다 그 끝점으로 갈 때 $\rho$가 $0$으로 수렴하면 $\rho u$는 최대 해이다. 최대 해 $\tilde{y} : \tilde{I} \to \mathbb{R}^3$의 정의역이 $I$보다 크면 $\tilde{I}$는 $I$의 끝점 $c$ 하나를 원소로 갖는다. $\lVert \tilde{y} \rVert$는 $c$에서 연속이므로 그 값은 $0$인데, $\tilde{y}(c) \ne 0$이므로 모순이다.
- (나) $y = ru$가 최대 해이고 $\rho u$도 최대 해이며, 어떤 $t_1$에서 $r(t_1) = \rho(t_1)$, $r'(t_1) = \rho'(t_1)$이면 뉴턴 방정식의 (2)에 의해 둘은 정의역까지 같다.

**(1)** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $g(\psi) = \psi - \sin\psi$는 $[0, 2\pi]$에서 연속이고 $(0, 2\pi)$에서 $g' = 1 - \cos\psi > 0$이며 $g(0) = 0$, $g(2\pi) = 2\pi$이다. 도함수의 부호는 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에서 나온다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3), (4)에 의해 $g$는 $[0, 2\pi]$에서 단조증가이고 $(0, 2\pi)$에서 순증가이므로 $(0, 2\pi)$에서의 값은 $0$과 $2\pi$ 사이에 있고, [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 그 사이의 값을 모두 가진다. 따라서 $g$는 $(0, 2\pi)$에서 $(0, 2\pi)$로 가는 순증가 전단사이다. [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (2)에 의해 역함수도 순증가이고, [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (8)에 의해 모든 차수로 연속미분가능하다. 실수 $t_0$에 대하여 $I = (t_0, t_0 + 2\pi/\nu)$에서 $g(\psi) = \nu(t - t_0)$으로 $\psi$를 정하고 $\rho = a(1 - \cos\psi)$로 두자. $0 < \rho$이고 $\psi' = \nu/(1 - \cos\psi) = \nu a/\rho$이므로
$$
\rho' = a(\sin\psi)\psi' = \frac{\nu a^2\sin\psi}{\rho}
$$
이다. 한 번 더 미분하면
$$
\begin{aligned}
\rho'' &= \frac{\nu a^2\psi'}{\rho^2}\bigl(\rho\cos\psi - a(\sin\psi)^2\bigr) \\
&= \frac{\nu a^2\psi'}{\rho^2}\cdot a(\cos\psi - 1) \\
&= -\frac{\nu a^2\psi'}{\rho} = -\frac{\nu^2a^3}{\rho^2} = -\frac{k}{\rho^2}
\end{aligned}
$$
이다. 또 $a^2(\sin\psi)^2 = \rho(2a - \rho)$이므로 $\tfrac{1}{2}(\rho')^2 = \nu^2a^2(2a - \rho)/(2\rho) = k/\rho - k/(2a)$이고 에너지는 $-k/(2a)$이다. $\psi$는 순증가 전단사이므로 $I$의 두 끝으로 갈 때 $0$과 $2\pi$로 수렴하고, 이때 $\rho$는 $0$으로 수렴한다. (가)에 의해 $\rho u$는 최대 해이다.

$y = ru$가 진술의 해이고 $t_1 \in J$라 하자. $0 \le \tfrac{1}{2}r'(t_1)^2 = k/r(t_1) - k/(2a)$이므로 $0 < r(t_1) \le 2a$이고, $-1 \le 1 - r(t_1)/a < 1$이다. 따라서 $\cos\psi_1 = 1 - r(t_1)/a$인 $\psi_1 \in (0, \pi]$이 있다([[inverse-cosine|아크코사인]]의 (2)). $r'(t_1) < 0$이면 $\psi_1$ 대신 $2\pi - \psi_1$을 쓴다. 코사인의 값은 같고 사인의 부호가 바뀐다. 이렇게 고른 $\psi_1$에서 $\sin\psi_1$과 $r'(t_1)$의 부호가 같다($r'(t_1) = 0$이면 $r(t_1) = 2a$이고 $\psi_1 = \pi$이다). $t_0 = t_1 - \nu^{-1}g(\psi_1)$로 두면 위의 $\rho$는 $\rho(t_1) = r(t_1)$이고, 에너지가 같으므로 $\rho'(t_1)^2 = r'(t_1)^2$이며 부호도 같다. (나)에 의해 $J = I$이고 $r = \rho$이다. $t_0 = \inf J$이므로 $t_0$은 하나뿐이다.

**(2)** $E = 0$이면 $(r')^2 = 2k/r > 0$이다. $r'$은 연속이므로 사잇값 정리에 의해 부호가 변하지 않는다. $c = (9k/2)^{1/3}$이라 하고 실수 $t_0$과 $t \ne t_0$에 대하여 $\tau = \lvert t - t_0 \rvert$, $\rho = c\tau^{2/3}$로 두자. $(t_0, \infty)$에서는 $\tau' = 1$, $(-\infty, t_0)$에서는 $\tau' = -1$이므로 [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)에 의해 두 구간에서
$$
\begin{aligned}
\rho' &= \pm\tfrac{2}{3}c\tau^{-1/3}, \\
\rho'' &= -\tfrac{2}{9}c\tau^{-4/3} \\
&= -\frac{2c^3}{9}\cdot\frac{1}{\rho^2} = -\frac{k}{\rho^2}
\end{aligned}
$$
이고 $\tfrac{1}{2}(\rho')^2 = \tfrac{2}{9}c^3/\rho = k/\rho$이므로 에너지는 $0$이다. $t$가 $t_0$으로 갈 때 $\rho$는 $0$으로 수렴하므로 (가)에 의해 두 구간 위의 $\rho u$는 저마다 최대 해이다. 진술의 해 $r$와 $t_1 \in J$에 대하여 $\tau_1 = (r(t_1)/c)^{3/2}$로 두고, $0 < r'$이면 $t_0 = t_1 - \tau_1$, $r' < 0$이면 $t_0 = t_1 + \tau_1$로 둔다. $t_1$이 든 쪽의 구간에서 $\rho(t_1) = r(t_1)$이고, 에너지가 같고 부호가 같으므로 $\rho'(t_1) = r'(t_1)$이다. (나)를 쓴다.

**(3)** $(r')^2 = 2E + 2k/r > 0$이므로 $r'$의 부호는 변하지 않는다. $g(\psi) = \sinh\psi - \psi$는 $0 < \psi$에서 $g' = \cosh\psi - 1 > 0$이고 $g(0) = 0$이다. $1 \le \psi$에서 $g'(\psi) \ge \cosh 1 - 1 > 0$이므로 $g$는 위로 유계가 아니다. 따라서 $g$는 $(0, \infty)$에서 $(0, \infty)$로 가는 순증가 전단사이고, 역함수는 모든 차수로 연속미분가능하다. 먼저 $I = (t_0, \infty)$에서 $g(\psi) = \nu(t - t_0)$으로 정하고 $\rho = a(\cosh\psi - 1)$로 두면 $\psi' = \nu a/\rho$, $\rho' = \nu a^2\sinh\psi/\rho$이고
$$
\begin{aligned}
\rho'' &= \frac{\nu a^2\psi'}{\rho^2}\bigl(\rho\cosh\psi \\
&\qquad\quad - a(\sinh\psi)^2\bigr) \\
&= \frac{\nu a^2\psi'}{\rho^2}\cdot a(1 - \cosh\psi) \\
&= -\frac{\nu a^2\psi'}{\rho} = -\frac{k}{\rho^2}
\end{aligned}
$$
이다. $a^2(\sinh\psi)^2 = \rho(\rho + 2a)$이므로 $\tfrac{1}{2}(\rho')^2 = k/(2a) + k/\rho$이고 에너지는 $k/(2a)$이다. $t$가 $t_0$으로 갈 때 $\psi$와 $\rho$는 $0$으로 수렴하므로 (가)에 의해 $\rho u$는 최대 해이다. $\rho(2t_0 - t)$는 $(-\infty, t_0)$ 위에서 같은 방정식을 만족하고 도함수의 부호가 반대이며, 같은 까닭으로 최대 해를 준다. 진술의 해 $r$와 $t_1 \in J$에 대하여 $\cosh\psi_1 = 1 + r(t_1)/a$인 양수 $\psi_1$이 있다. $\cosh$는 $(0, \infty)$에서 도함수가 양수이고 $\sinh$보다 크므로 위로 유계가 아니기 때문이다. $0 < r'$이면 $t_0 = t_1 - \nu^{-1}g(\psi_1)$, $r' < 0$이면 $t_0 = t_1 + \nu^{-1}g(\psi_1)$로 두면 (2)와 같이 (나)를 쓸 수 있다.

(2)와 (3)에서 $t_0$은 $J$의 실수인 끝점이므로 하나뿐이다.

**(4)** (1)–(3)에서 $J$는 $\mathbb{R}$이 아니고, 실수인 끝점으로 갈 때 $r$는 $0$으로 수렴한다. $(r')^2 = 2E + 2k/r$이므로 무한대로 발산하는 함수의 (10)의 (ii)와 (9)에 의해 $(r')^2$은 $\infty$로 발산한다. 양수 $M$에 대하여 $M^2 < (r')^2$이면 $M < \lvert r' \rvert$이므로 $\lvert r' \rvert$도 그렇다. 각운동량이 $0$이 아니면 정의역이 $\mathbb{R}$이라는 것은 [[kepler-orbits-and-hodograph|케플러 문제의 자취와 속도의 원]]의 (1)이다.

**(5)** $E = -k/R < 0$이므로 (1)의 경우이고 $a = R/2$이다. $r(t_1) = 2a$이므로 $\cos\psi(t_1) = -1$, 곧 $\psi(t_1) = \pi$이다. 따라서 $\nu(t_1 - t_0) = \pi - \sin\pi = \pi$이고, $t_1$은 길이가 $2\pi/\nu$인 구간 $J$의 가운데이다. $\pi/\nu = \pi\sqrt{a^3/k} = \pi\sqrt{R^3/(8k)}$이다.
:::

## 예시와 반례

:::example[원운동의 주기와 견주기]
반지름이 $R$인 원운동의 주기는 $2\pi\sqrt{R^3/k}$입니다. 같은 거리 $R$에서 원운동을 하던 질점을 갑자기 멈추게 하면 떨어지기까지 $\pi\sqrt{R^3/(8k)}$만큼 걸리고, 이것은 원운동의 주기의 $\frac{1}{4\sqrt{2}}$배입니다. $k$나 $R$의 값과 상관없이 주기의 약 $0.18$배입니다.
:::

:::example[달아나는 빠르기]
거리 $R$에서 원점의 반대쪽으로 빠르기 $v$로 던진다고 합시다. $E = \tfrac{1}{2}v^2 - k/R$이므로 $v < \sqrt{2k/R}$이면 (1)의 경우이고 언젠가 떨어집니다. $\sqrt{2k/R} \le v$이면 (2)나 (3)의 경우이고 정의역이 $(t_0, \infty)$이므로 떨어지지 않습니다. 경계의 빠르기는 거리가 $R$인 원운동의 빠르기 $\sqrt{k/R}$의 $\sqrt{2}$배입니다. 원점 쪽으로 던지면 빠르기와 상관없이 떨어집니다.
:::

:::counterexample[충돌하지 않는 납작한 타원]
$k = 1$이라 합시다. $0$에서 $y = e_1$, $y' = \beta e_2$이고 $0 < \beta < 1$이면 $\beta$가 아무리 작아도 운동은 $\mathbb{R}$ 전체에서 있습니다. 각운동량의 크기가 $\beta$로 $0$이 아니기 때문입니다. 이 운동이 원점에 가장 가까이 가는 거리는 $\beta^2/(2 - \beta^2)$으로 $0$에 가깝지만 $0$은 아닙니다. $\beta = 0$이면 유한한 시각에 충돌합니다. 처음 상태를 조금 바꾸었을 때 충돌하는 운동이 충돌하지 않는 운동으로 바뀔 수 있습니다.
:::

## 확인 질문

:::check[각운동량이 $0$이고 $0 \le E$인 운동은 두 시간 방향 모두에서 충돌하는가?]
아닙니다. 한 방향에서만 충돌합니다. $0 < r'$이면 과거의 시각 $t_0$에 원점에서 나온 것이고 앞으로는 한없이 멀어집니다. $r' < 0$이면 과거에 멀리서 와서 $t_0$에 충돌합니다. 두 방향 모두에서 충돌하는 것은 $E < 0$일 때입니다.
:::

:::check[$L = 0$인 운동도 속도가 $0$이 되는 순간이 있는가?]
$E < 0$이면 꼭 한 번 있습니다. (1)에서 $\psi = \pi$일 때이고 그때 거리는 가장 큰 값 $2a$입니다. $0 \le E$이면 없습니다.
:::
