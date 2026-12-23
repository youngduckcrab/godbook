---
title: 외력을 받는 줄과 공명
title_en: The Forced String and Resonance
aliases: [강제 진동하는 줄, 줄의 공명, 감쇠하는 줄, 정상 진동, 임계 감쇠, forced vibrating string, resonance of a string, damped string, steady periodic solution, critical damping]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L20", "35B34"]
level: undergrad
summary: "길이가 π 이고 양 끝을 붙잡은 줄에 모양이 sin(mx) 이고 시각에 대하여 코사인으로 변하는 외력을 줄 때의 해를 감쇠가 있는 경우까지 모두 구한다. 감쇠가 없으면 외력의 진동수가 mc 와 다를 때 해가 유계이고 같을 때 진폭이 시간에 비례해 커진다. 감쇠가 있으면 처음 상태와 상관없이 하나의 진동에 가까워지고, 그 진폭이 가장 커지는 진동수를 구한다. 감쇠의 세 경우를 근이 겹치는 경우까지 다룬다."
requires: [undetermined-coefficients, interval, absolute-value, square-root-exists, derivative, derivative-rules, chain-rule, bounded-function, exponential-function, limits-of-exponential-logarithm-and-powers, limit-at-infinity, limit-laws-at-infinity, cosine-and-sine, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, intermediate-value-theorem, partial-differential-equation, energy-of-the-wave-equation]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "2.6절 Forced oscillations and resonance (p.111–117), 4.7절 Exercise 4.7.7 (p.250), 5.3절 Steady periodic solutions, 5.3.1 소절 (p.286–289)"
    checked: original
    note: "2.6절은 용수철에 달린 물체의 방정식 mx'' + cx' + kx = F₀cos(ωt) 를 푼다. 감쇠가 없을 때 cos(ωt) 와 cos(ω₀t) 의 차를 두 사인의 곱으로 쓰는 것, 진동수가 같을 때 t sin(ωt) 꼴의 해, 감쇠가 있을 때의 진폭의 식과 그것이 가장 커지는 진동수 √(ω₀² − 2p²) 가 모두 있고, 출처는 뒤의 것을 'practical resonance frequency' 라 부른다. (3)과 (4)의 상미분방정식 계산이 이것이다. 출처의 p 가 이 항목의 κ 이다. Example 2.6.1 (p.112)은 정지 상태에서 출발한 감쇠 없는 해를 두 사인의 곱으로 적고 'beating' 을 설명하며, 예시 '거의 맞는 박자'가 같은 현상이다. p.117 의 Exercise 2.6.5 의 b)는 감쇠가 없을 때 진폭의 위쪽 어림을, Exercise 2.6.101 은 감쇠가 있을 때 진폭이 가장 큰 진동수와 그 진폭을 묻는다. 뒤의 것은 확인 질문 'c = 1, m = 1, κ = 1/2, A = 1 일 때 진폭이 가장 큰 ω 와 그 진폭은 얼마인가?'와 같은 종류이다. Exercise 2.6.103 은 감쇠 없는 공명에서 시각 t = 100 의 진폭을 묻는다. 5.3.1 소절은 줄에 자리와 상관없이 같은 외력 F₀cos(ωt) 를 주고, 공명이 진동수가 nπa/L (n 은 홀수) 일 때 일어난다고 적는다. 이 항목은 외력의 모양을 sin(mx) 로 두어 진동 하나씩 다룬다. Exercise 4.7.7 은 감쇠가 있는 줄의 급수해를 0 < k < 2πa 일 때 구하게 한다. k = 2κ 로 두면 (2)의 (i)이 모든 n 에서 쓰이는 경우이다."
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in One-Dimension 장, Separation of variables 절, wave_equ.tex:1718–1883"
    checked: original
    note: "시각에 따르지 않는 힘 2Lx − x² 이 있고 양 끝의 기울기가 0 인 줄을 코사인 급수로 놓고, 계수마다 상미분방정식을 풀어 해를 얻는 예이다. 진동 하나마다 상미분방정식으로 옮기는 것이 (1)과 같은 방법이다. 이 항목은 양 끝의 값이 0 인 줄이라 사인을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$c$는 양의 실수, $\kappa$와 $\omega$는 $0$ 이상인 실수, $A$는 실수, $m$은 자연수이고
$$
\nu = mc
$$
로 둔다. $T$는 $0$을 원소로 갖고 점을 둘 이상 갖는 [[interval|구간]]이다. 길이가 $\pi$인 줄에서 방정식
$$
\begin{aligned}
\partial_2\partial_2 u &= c^2\,\partial_1\partial_1 u \\
&\quad - 2\kappa\,\partial_2 u \\
&\quad + A\cos(\omega t)\sin(mx)
\end{aligned} \qquad (\ast)
$$
을 생각한다. $E = \{(x, t) : 0 \le x \le \pi,\ t \in T\}$이고, $E$까지 연속미분가능한 해와 그 속도 $q$는 [[energy-of-the-wave-equation|파동방정식의 에너지와 해의 유일성]]에서 $\ell = \pi$, $h(x, t) = A\cos(\omega t)\sin(mx)$로 둔 것이다. $\alpha$, $\beta$는 실수이다. 다음이 성립한다.

1. (**상미분방정식으로**) $y : \mathbb{R} \to \mathbb{R}$가 두 번 미분가능하고 모든 실수 $t$에서
   $$
   \begin{aligned}
   &y''(t) + 2\kappa\,y'(t) \\
   &\quad + \nu^2y(t) \\
   &= A\cos(\omega t)
   \end{aligned} \qquad (\ast\ast)
   $$
   이며 $y(0) = \alpha$, $y'(0) = \beta$라 하자. 그러면 $u(x, t) = y(t)\sin(mx)$로 정한 $u : E \to \mathbb{R}$는 $(\ast)$의 $E$까지 연속미분가능한 해이고, 모든 $t \in T$에서 $u(0, t) = u(\pi, t) = 0$, $0 \le x \le \pi$에서 $u(x, 0) = \alpha\sin(mx)$, $q(x, 0) = \beta\sin(mx)$이다. 이 조건을 모두 만족하는 $E$까지 연속미분가능한 해는 $u$뿐이다.
2. (외력이 없을 때) $A = 0$일 때 (1)의 $y$는 다음과 같다.
   - (i) $\kappa < \nu$이면 $\mu = \sqrt{\nu^2 - \kappa^2}$로 두어
     $$
     \begin{aligned}
     y(t) &= \exp(-\kappa t)\Bigl(\alpha\cos(\mu t) \\
     &\quad + \frac{\beta + \kappa\alpha}{\mu}\sin(\mu t)\Bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $\kappa = \nu$이면
     $$
     \begin{aligned}
     y(t) &= \exp(-\nu t)\bigl(\alpha \\
     &\qquad + (\beta + \nu\alpha)t\bigr)
     \end{aligned}
     $$
     이다.
   - (iii) $\kappa > \nu$이면 $\mu = \sqrt{\kappa^2 - \nu^2}$, $r_1 = -\kappa + \mu$, $r_2 = -\kappa - \mu$로 두어 $r_2 < r_1 < 0$이고
     $$
     \begin{aligned}
     y(t) &= \frac{\beta - r_2\alpha}{2\mu}\exp(r_1t) \\
     &\quad - \frac{\beta - r_1\alpha}{2\mu}\exp(r_2t)
     \end{aligned}
     $$
     이다.

   $\kappa > 0$이면 세 경우 모두 $\lim_{t \to \infty} y(t) = 0$이다.
3. (**감쇠가 없을 때의 외력과 공명**) $\kappa = 0$이고 $\alpha = \beta = 0$이라 하자.
   - (i) $\omega \ne \nu$이면
     $$
     y(t) = A\,\frac{\cos(\omega t) - \cos(\nu t)}{\nu^2 - \omega^2}
     $$
     이고 모든 실수 $t$에서 $|y(t)| \le \frac{2|A|}{|\nu^2 - \omega^2|}$이다.
   - (ii) $\omega = \nu$이면
     $$
     y(t) = \frac{A}{2\nu}\,t\sin(\nu t)
     $$
     이고, $A \ne 0$이면 $y$는 $\{t : t \ge 0\}$에서 유계가 아니다. 이것을 **공명**(resonance)이라 한다.
4. (**감쇠가 있을 때의 외력**) $\kappa > 0$이라 하고 $D = (\nu^2 - \omega^2)^2 + 4\kappa^2\omega^2$으로 두자. $D > 0$이고, $\mathbb{R}$에서
   $$
   \begin{aligned}
   y_*(t) &= \frac{A}{D}\bigl((\nu^2 - \omega^2)\cos(\omega t) \\
   &\qquad + 2\kappa\omega\sin(\omega t)\bigr)
   \end{aligned}
   $$
   는 $(\ast\ast)$를 만족한다.
   - (i) $\mathbb{R}$에서 두 번 미분가능하고 $(\ast\ast)$를 만족하는 모든 $y$에 대하여 $\lim_{t \to \infty}(y(t) - y_*(t)) = 0$이다. $y_*(t)\sin(mx)$를 $(\ast)$의 **정상 진동**이라 한다.
   - (ii) 모든 $t$에서 $|y_*(t)| \le \frac{|A|}{\sqrt{D}}$이고, 등호가 성립하는 $t$가 있다. $\frac{|A|}{\sqrt{D}}$를 정상 진동의 **진폭**이라 한다.
   - (iii) $c$, $m$, $\kappa$, $A \ne 0$을 고정하고 $\omega \ge 0$을 바꿀 때, $2\kappa^2 < \nu^2$이면 진폭은 $\omega = \sqrt{\nu^2 - 2\kappa^2}$에서만 가장 크고 그 값은 $\frac{|A|}{2\kappa\sqrt{\nu^2 - \kappa^2}}$이다. $2\kappa^2 \ge \nu^2$이면 $\omega = 0$에서만 가장 크고 그 값은 $\frac{|A|}{\nu^2}$이다.
5. (외력의 합) $J$가 자연수이고, $1 \le j \le J$에서 $u_j$가 $(\ast)$의 외력을 연속함수 $h_j : E \to \mathbb{R}$로 바꾼 방정식의, 같은 $c$, $\kappa$에 대한 $E$까지 연속미분가능한 해라 하자. 그러면 $u_1 + \cdots + u_J$는 외력이 $h_1 + \cdots + h_J$인 방정식의 $E$까지 연속미분가능한 해이고, 처음 모양과 처음 속도, 양 끝의 값도 각각의 합이다. $u_1, \dots, u_J$가 양 끝에서 $0$이면 처음 값과 양 끝의 값이 이 합과 같은 해는 이것뿐이다.
:::

:::english
$c$ is a positive real number, $\kappa$ and $\omega$ are nonnegative real numbers, $A$ is a real number, $m$ is a natural number and $\nu = mc$. $T$ is an interval with at least two points that contains $0$. For the string of length $\pi$ consider the equation $(\ast)$ $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u - 2\kappa\,\partial_2 u + A\cos(\omega t)\sin(mx)$. Put $E = \{(x, t) : 0 \le x \le \pi,\ t \in T\}$; solutions continuously differentiable up to $E$ and their velocity $q$ are those of the item on the energy with $\ell = \pi$ and $h(x, t) = A\cos(\omega t)\sin(mx)$. Let $\alpha$, $\beta$ be real numbers.

1. (**Reduction to an ordinary differential equation**) Let $y : \mathbb{R} \to \mathbb{R}$ be twice differentiable with $(\ast\ast)$ $y''(t) + 2\kappa\,y'(t) + \nu^2y(t) = A\cos(\omega t)$ for all real $t$, $y(0) = \alpha$ and $y'(0) = \beta$. Then $u(x, t) = y(t)\sin(mx)$ is a solution of $(\ast)$ continuously differentiable up to $E$, with $u(0, t) = u(\pi, t) = 0$ for $t \in T$ and $u(x, 0) = \alpha\sin(mx)$, $q(x, 0) = \beta\sin(mx)$ for $0 \le x \le \pi$. It is the only solution continuously differentiable up to $E$ that satisfies all these conditions.
2. (No external force) If $A = 0$, the $y$ of (1) is as follows. (i) If $\kappa < \nu$, put $\mu = \sqrt{\nu^2 - \kappa^2}$; then $y(t) = \exp(-\kappa t)\bigl(\alpha\cos(\mu t) + \frac{\beta + \kappa\alpha}{\mu}\sin(\mu t)\bigr)$. (ii) If $\kappa = \nu$, then $y(t) = \exp(-\nu t)\bigl(\alpha + (\beta + \nu\alpha)t\bigr)$. (iii) If $\kappa > \nu$, put $\mu = \sqrt{\kappa^2 - \nu^2}$, $r_1 = -\kappa + \mu$, $r_2 = -\kappa - \mu$; then $r_2 < r_1 < 0$ and $y(t) = \frac{\beta - r_2\alpha}{2\mu}\exp(r_1t) - \frac{\beta - r_1\alpha}{2\mu}\exp(r_2t)$. If $\kappa > 0$, then $\lim_{t \to \infty} y(t) = 0$ in all three cases.
3. (**Force without damping, and resonance**) Let $\kappa = 0$ and $\alpha = \beta = 0$. (i) If $\omega \ne \nu$, then $y(t) = A\,\frac{\cos(\omega t) - \cos(\nu t)}{\nu^2 - \omega^2}$ and $|y(t)| \le \frac{2|A|}{|\nu^2 - \omega^2|}$ for all real $t$. (ii) If $\omega = \nu$, then $y(t) = \frac{A}{2\nu}\,t\sin(\nu t)$, and if $A \ne 0$, then $y$ is unbounded on $\{t : t \ge 0\}$. This is called **resonance**.
4. (**Force with damping**) Let $\kappa > 0$ and $D = (\nu^2 - \omega^2)^2 + 4\kappa^2\omega^2$. Then $D > 0$, and $y_*(t) = \frac{A}{D}\bigl((\nu^2 - \omega^2)\cos(\omega t) + 2\kappa\omega\sin(\omega t)\bigr)$ satisfies $(\ast\ast)$ on $\mathbb{R}$. (i) For every $y$ that is twice differentiable on $\mathbb{R}$ and satisfies $(\ast\ast)$, $\lim_{t \to \infty}(y(t) - y_*(t)) = 0$. We call $y_*(t)\sin(mx)$ the **steady oscillation** of $(\ast)$. (ii) $|y_*(t)| \le \frac{|A|}{\sqrt{D}}$ for all $t$, with equality for some $t$. The number $\frac{|A|}{\sqrt{D}}$ is the **amplitude** of the steady oscillation. (iii) Fix $c$, $m$, $\kappa$ and $A \ne 0$ and let $\omega \ge 0$ vary. If $2\kappa^2 < \nu^2$, the amplitude is largest exactly at $\omega = \sqrt{\nu^2 - 2\kappa^2}$, with value $\frac{|A|}{2\kappa\sqrt{\nu^2 - \kappa^2}}$. If $2\kappa^2 \ge \nu^2$, it is largest exactly at $\omega = 0$, with value $\frac{|A|}{\nu^2}$.
5. (Sums of forces) Let $J$ be a natural number and, for $1 \le j \le J$, let $u_j$ be a solution, continuously differentiable up to $E$, of the equation obtained from $(\ast)$ by replacing the force by a continuous function $h_j : E \to \mathbb{R}$, with the same $c$ and $\kappa$. Then $u_1 + \cdots + u_J$ is a solution, continuously differentiable up to $E$, of the equation with force $h_1 + \cdots + h_J$, and its initial shape, initial velocity and end values are the corresponding sums. If $u_1, \dots, u_J$ vanish at both ends, it is the only solution with these initial and end values.
:::

## 직관

힘의 모양이 $\sin(mx)$이면 줄은 그 모양으로만 움직이고, 줄 전체의 움직임이 높이 $y(t)$ 하나로 줄어듭니다. $\partial_1\partial_1$이 $\sin(mx)$에 $-m^2$을 곱하는 일만 하기 때문입니다. $y$의 방정식은 용수철에 달린 물체의 방정식과 같고, $\nu = mc$가 외력이 없을 때 스스로 진동하는 빠르기입니다.

그네를 제 박자에 맞춰 밀면 점점 높이 올라가고 박자가 다르면 어떤 때는 돕고 어떤 때는 방해합니다. (3)이 그 두 경우입니다. 박자가 다르면 해는 크기가 정해진 범위를 벗어나지 않고, 같으면 진폭이 $\frac{|A|}{2\nu}t$로 커집니다.

감쇠가 있으면 처음 상태의 흔적은 시간이 지나면서 사라지고 외력이 만드는 진동만 남습니다. 진폭은 어떤 $\omega$에서도 유한합니다. 다만 $\kappa$가 작으면 $\nu$ 가까운 진동수에서 아주 큽니다. (4)의 (iii)에서 가장 큰 진폭의 분모에 $\kappa$가 있습니다.

(2)의 세 경우는 $r^2 + 2\kappa r + \nu^2 = 0$의 근으로 나뉩니다. 근이 실수가 아니면 흔들리면서 줄어들고, 서로 다른 실수이면 두 지수함수의 합으로 줄어듭니다. 겹치면 지수함수가 하나밖에 나오지 않으므로 $t$를 곱한 것이 하나 더 필요합니다. 공명에서 $t$가 곱해지는 것도 닮은 일입니다. 외력의 진동수가 줄 자신의 진동수와 겹치기 때문입니다. [[undetermined-coefficients|미정계수법]]이 이 현상을 일반적인 상수계수 방정식에서 다루고, 여기의 공명은 그 한 경우입니다.

## 증명

:::idea
$y(t)\sin(mx)$를 방정식에 넣고, 해가 하나뿐이라는 것은 에너지로 얻은 유일성 정리에 맡깁니다. 그러면 (2)–(4)의 식은 넣어서 확인하기만 하면 됩니다.
:::

:::hint
(4)의 (ii)는 $(P\cos\theta + Q\sin\theta)^2 + (P\sin\theta - Q\cos\theta)^2 = P^2 + Q^2$을 씁니다.
:::

:::hint
(4)의 (iii)은 $D$를 $s = \omega^2$의 이차식으로 보고 완전제곱으로 고칩니다.
:::

:::proof
**1의 증명.** $(\ast\ast)$에서 $y'' = A\cos(\omega t) - 2\kappa y' - \nu^2y$의 오른쪽은 연속이므로 $y$는 두 번 연속미분가능하다. $U(x, t) = y(t)\sin(mx)$는 $\mathbb{R}^2$에서 두 번 연속미분가능하고
$$
\begin{aligned}
&\partial_2\partial_2 U - c^2\,\partial_1\partial_1 U + 2\kappa\,\partial_2 U \\
&= (y'' + m^2c^2y + 2\kappa y')\sin(mx) \\
&= A\cos(\omega t)\sin(mx)
\end{aligned}
$$
이다. [[energy-of-the-wave-equation|파동방정식의 에너지와 해의 유일성]]의 (1)의 (ii)에 의해 $E$로 제한한 $u$는 $E$까지 연속미분가능한 해이고 $q(x, t) = y'(t)\sin(mx)$이다. $\sin 0 = \sin(m\pi) = 0$이므로 끝의 조건이 성립하고 처음 조건은 분명하다. 유일성은 같은 항목의 (4)를 $t_* = 0$으로 쓴 것이다.

특히 $(\ast\ast)$와 $y(0) = \alpha$, $y'(0) = \beta$를 만족하는 $y$는 하나뿐이다. 두 개가 있으면 $T = \mathbb{R}$로 두었을 때 $y(t)\sin(mx)$가 같고, $x = \frac{\pi}{2m}$에서 $\sin(mx) = 1$이기 때문이다. 그러므로 (2)와 (3)에서는 주어진 식이 $(\ast\ast)$와 처음 값을 만족하는지만 확인하면 된다.

**2의 증명.** (i) $z(t) = a\cos(\mu t) + b\sin(\mu t)$이면 $z'' = -\mu^2z$이고, $y = \exp(-\kappa t)z$이면 $y' = \exp(-\kappa t)(z' - \kappa z)$, $y'' = \exp(-\kappa t)(z'' - 2\kappa z' + \kappa^2z)$이다. 따라서
$$
\begin{aligned}
&y'' + 2\kappa y' + \nu^2y \\
&= \exp(-\kappa t)\bigl(z'' \\
&\qquad + (\nu^2 - \kappa^2)z\bigr) = 0
\end{aligned}
$$
이다. $y(0) = a$, $y'(0) = \mu b - \kappa a$이므로 $a = \alpha$, $b = \frac{\beta + \kappa\alpha}{\mu}$이다.

(ii) 같은 계산에서 $\kappa = \nu$이고 $z(t) = a + bt$이면 $z'' = 0$이므로 $y$는 해이다. $y(0) = a$, $y'(0) = b - \nu a$이다.

(iii) $\nu > 0$이므로 $0 < \mu < \kappa$이고 $r_2 < r_1 < 0$이다. $r_1$과 $r_2$는 $r^2 + 2\kappa r + \nu^2 = 0$의 두 근이므로 $\exp(r_1t)$와 $\exp(r_2t)$, 따라서 그 상수배의 합은 해이다. $r_1 - r_2 = 2\mu$이므로
$$
\begin{aligned}
y(0) &= \frac{(r_1 - r_2)\alpha}{2\mu} = \alpha, \\
y'(0) &= \frac{r_1(\beta - r_2\alpha)}{2\mu} \\
&\quad - \frac{r_2(\beta - r_1\alpha)}{2\mu} = \beta
\end{aligned}
$$
이다.

$\kappa > 0$이라 하자. (i)에서 $|y(t)| \le \exp(-\kappa t)\bigl(|\alpha| + \frac{|\beta + \kappa\alpha|}{\mu}\bigr)$이고, $r < 0$이면 $\exp(rt)$와 $t\exp(rt)$는 $t \to \infty$일 때 $0$으로 수렴하므로([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)) 세 경우 모두 극한이 $0$이다.

**3의 증명.** (i) $\cos(\omega t)$에 "두 번 미분하고 $\nu^2$배를 더하기"를 하면 $(\nu^2 - \omega^2)\cos(\omega t)$이고 $\cos(\nu t)$에 하면 $0$이다. 따라서 $(\ast\ast)$가 성립한다. $t = 0$에서 값과 미분계수가 $0$이다. $|\cos| \le 1$에서 어림이 나온다.

(ii) $y = \frac{A}{2\nu}t\sin(\nu t)$이면 $y' = \frac{A}{2\nu}\sin(\nu t) + \frac{A}{2}t\cos(\nu t)$이고
$$
\begin{aligned}
y'' &= A\cos(\nu t) \\
&\quad - \frac{A\nu}{2}\,t\sin(\nu t) \\
&= A\cos(\nu t) - \nu^2y
\end{aligned}
$$
이다. $y(0) = y'(0) = 0$이다. 자연수 $k$에 대하여 $t_k = \frac{1}{\nu}\bigl(\frac{\pi}{2} + 2k\pi\bigr)$로 두면 $\sin(\nu t_k) = 1$이므로 $|y(t_k)| = \frac{|A|}{2\nu}t_k$이고, $A \ne 0$이면 이 값들은 유계가 아니다.

**4의 증명.** $D = 0$이면 $\nu^2 = \omega^2$이고 $\kappa\omega = 0$인데, $\kappa > 0$이므로 $\omega = 0$이고 $\nu = 0$이 되어 $\nu > 0$과 어긋난다. $P = \nu^2 - \omega^2$, $Q = 2\kappa\omega$로 두면 $D = P^2 + Q^2$이다. $z = P\cos(\omega t) + Q\sin(\omega t)$에 대하여
$$
\begin{aligned}
&z'' + 2\kappa z' + \nu^2z \\
&= (\nu^2 - \omega^2)z + 2\kappa z' \\
&= (P^2 + Q^2)\cos(\omega t) \\
&\quad + (PQ - QP)\sin(\omega t) \\
&= D\cos(\omega t)
\end{aligned}
$$
이다. $2\kappa z' = Q(-P\sin(\omega t) + Q\cos(\omega t))$를 썼다. 그러므로 $y_* = \frac{A}{D}z$는 $(\ast\ast)$를 만족한다.

(i) $y - y_*$는 $A = 0$인 $(\ast\ast)$를 만족하므로 (2)의 세 식 가운데 하나이고, $\kappa > 0$이므로 $0$으로 수렴한다.

(ii) $\theta = \omega t$에서 $(P\cos\theta + Q\sin\theta)^2 = P^2 + Q^2 - (P\sin\theta - Q\cos\theta)^2 \le D$이므로 $|y_*(t)| \le \frac{|A|}{D}\sqrt{D}$이다. 등호는 $P\sin(\omega t) = Q\cos(\omega t)$일 때 성립한다. $\omega = 0$이면 $Q = 0$이고 모든 $t$에서 그렇다. $\omega > 0$이면 $s(t) = P\sin(\omega t) - Q\cos(\omega t)$가 $s\bigl(t + \frac{\pi}{\omega}\bigr) = -s(t)$를 만족하는 연속함수이므로, [[intermediate-value-theorem|사잇값 정리]]에 의해 $s(t) = 0$인 $t$가 있다.

(iii) $s = \omega^2 \ge 0$이라 하면
$$
\begin{aligned}
D &= (\nu^2 - s)^2 + 4\kappa^2s \\
&= \bigl(s - (\nu^2 - 2\kappa^2)\bigr)^2 \\
&\quad + 4\kappa^2(\nu^2 - \kappa^2)
\end{aligned}
$$
이다. $2\kappa^2 < \nu^2$이면 $D$는 $s = \nu^2 - 2\kappa^2$에서만 가장 작고 그 값은 $4\kappa^2(\nu^2 - \kappa^2) > 0$이다. $2\kappa^2 \ge \nu^2$이면 $s \ge 0 \ge \nu^2 - 2\kappa^2$에서 $D$는 $s$에 대하여 순증가하므로 $s = 0$에서만 가장 작고 그 값은 $\nu^4$이다. $D$가 가장 작을 때 진폭이 가장 크다.

**5의 증명.** 편미분과 연속은 합에서 보존되므로 기울기와 속도는 각각의 합이고, 방정식의 왼쪽과 오른쪽을 더하면 된다. 유일성은 [[energy-of-the-wave-equation|파동방정식의 에너지와 해의 유일성]]의 (4)이다.
:::

## 예시와 반례

:::example[거의 맞는 박자]
$c = 1$, $m = 1$, $\kappa = 0$, $A = 1$, $\omega = \frac{9}{10}$이라 합시다. $\nu = 1$이고 $\nu^2 - \omega^2 = \frac{19}{100}$입니다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]로 두 코사인의 차를 곱으로 바꾸면
$$
\begin{aligned}
y(t) &= \frac{100}{19}\Bigl(\cos\frac{9t}{10} - \cos t\Bigr) \\
&= \frac{200}{19}\sin\frac{t}{20}\,\sin\frac{19t}{20}
\end{aligned}
$$
입니다. 빠른 진동 $\sin\frac{19t}{20}$의 진폭을 느리게 변하는 $\frac{200}{19}\bigl|\sin\frac{t}{20}\bigr|$이 정하는 모양입니다. 이 진폭은 $t = 10\pi$까지 커지다가 다시 작아져 $t = 20\pi$에서 $0$이 되고, $\frac{200}{19}$을 넘지 않습니다. 공명이라면 끝없이 커졌을 것입니다.
:::

:::example[모드마다 다른 감쇠]
$c = 1$, $\kappa = 2$이고 외력이 없다고 합시다. $m = 1$이면 $\kappa > \nu$이고 $r_1 = -2 + \sqrt{3}$, $r_2 = -2 - \sqrt{3}$입니다. $m = 2$이면 $\kappa = \nu$로 근이 겹치고, $m \ge 3$이면 $\kappa < \nu$로 흔들리면서 줄어듭니다. 처음 속도가 $0$이고 처음 모양이 $\sin(2x)$이면
$$
\begin{aligned}
&u(x, t) \\
&= \exp(-2t)(1 + 2t)\sin(2x)
\end{aligned}
$$
입니다. $t \ge 0$에서 $1 + 2t > 0$이므로 줄은 편평한 자리를 한 번도 지나지 않고 돌아갑니다. (5)에 의해, 처음 모양이 여러 $\sin(mx)$의 유한 합이면 이런 해들을 더하면 됩니다.
:::

:::counterexample[진동수가 겹치는데 유계인 해]
$c = 1$, $\kappa = 0$이고 외력이 $\cos t\,\sin(2x)$라 합시다. $\omega = 1$은 모양이 $\sin x$인 진동의 빠르기 $1 \cdot c$와 같습니다. 그러나 외력의 모양은 $\sin(2x)$이므로 $m = 2$, $\nu = 2$이고, 정지 상태에서 출발한 해는
$$
\begin{aligned}
&u(x, t) \\
&= \tfrac{1}{3}\bigl(\cos t - \cos(2t)\bigr)\sin(2x)
\end{aligned}
$$
로 유계입니다. 공명에서 외력의 진동수와 견줄 것은 줄의 아무 진동수가 아니라 외력과 모양이 같은 진동의 진동수입니다.
:::

## 확인 질문

:::check[시각 t 를 고정하고 ω 를 ν 로 보내면 (3) 의 (i) 의 식은 (ii) 의 식으로 가는가?]
그렇습니다. $s$에서의 값이 $\cos(st)$인 함수의 $\nu$에서의 미분계수는 $-t\sin(\nu t)$이므로
$$
\begin{aligned}
&\frac{\cos(\omega t) - \cos(\nu t)}{\nu^2 - \omega^2} \\
&= -\frac{1}{\nu + \omega} \\
&\quad \cdot \frac{\cos(\omega t) - \cos(\nu t)}{\omega - \nu}
\end{aligned}
$$
은 $\frac{1}{2\nu}\,t\sin(\nu t)$로 갑니다. 각 시각에서는 이어지지만, $\omega \ne \nu$인 해는 모두 유계이고 $\omega = \nu$인 해는 유계가 아닙니다.
:::

:::check[c = 1, m = 1, κ = 1/2, A = 1 일 때 진폭이 가장 큰 ω 와 그 진폭은 얼마인가?]
$2\kappa^2 = \frac{1}{2} < 1 = \nu^2$이므로 $\omega = \sqrt{1 - \frac{1}{2}} = \frac{1}{\sqrt{2}}$에서 가장 크고, 그 값은 $\frac{1}{2 \cdot \frac{1}{2}\sqrt{1 - \frac{1}{4}}} = \frac{2}{\sqrt{3}}$입니다. $\omega = \nu = 1$에서는 $D = 4 \cdot \frac{1}{4} = 1$이므로 진폭이 $1$입니다. 감쇠가 있으면 진폭이 가장 큰 진동수는 $\nu$보다 작습니다.
:::
