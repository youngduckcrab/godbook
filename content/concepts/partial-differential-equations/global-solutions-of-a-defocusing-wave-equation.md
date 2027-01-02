---
title: 에너지가 막아 주는 반선형 파동방정식의 전체 해
title_en: Global Solutions of a Defocusing Wave Equation
aliases: [에너지가 막아 주는 경우, 반선형 파동방정식의 에너지 보존, 세제곱 항이 있는 파동방정식의 전체 해, defocusing wave equation, global existence by energy conservation]
kind: theorem
field: partial-differential-equations
msc: ["35L71", "35L05", "35B45"]
level: grad
summary: "1차원에서 힘이 0 이상인 퍼텐셜의 기울기로 되미는 방향이면, 퍼텐셜까지 더한 에너지가 보존되고 그 에너지가 해의 최댓값을 누른다. 그래서 자료의 크기에 상관없이 해가 모든 시각에 있고, 양 끝을 붙잡은 구간에서는 해가 시각에 고르게 유계이다."
requires: [semilinear-wave-equation-on-the-line, finite-propagation-speed-of-waves, energy-of-the-wave-equation, square-integrable-functions-on-an-open-set, leibniz-integral-rule, fundamental-theorem-of-calculus-first-form, derivative-and-monotonicity, even-and-odd-functions, continuously-differentiable]
proof: full
sources:
  - ref: miao-zheng-nonlinear-wave-dynamics
    loc: "1절, 식 (1.1)과 그 아래의 에너지 (p.2); 2절의 Remark 2.1 (pp.9–10); 5절 Nonlinear Klein-Gordon equation (p.40)"
    checked: original
    note: "출처는 ∂_tt u − Δu = μ|u|^{p−1}u 에서 μ = −1 을 defocusing 이라 하고, 에너지 E(u)(t) = ½∫(|∇u|² + |∂_t u|²) − μ/(p+1)∫|u|^{p+1} 이 보존된다고 적는다. p = 3, μ = −1, c = 1 이면 (1)에서 V(s) = s⁴/4 로 둔 것이다. 2절은 3차원에서 μ = −1 이고 1 < p < 5 이면 매끄러운 해가 모든 시각에 있다는 결과를 인용하고, Remark 2.1 에서 유한한 전파 속도로 콤팩트 받침의 자료로 줄인 뒤 국소 이론과 에너지 보존으로 해의 크기를 누르는 증명의 줄거리를 적는다. (2)도 에너지 보존으로 해의 크기를 눌러 유한한 시각에 끝나지 않는다는 것을 보이며, 크기는 1차원의 부등식으로 누른다. 5절은 질량항이 있는 방정식을 다루며, (3)의 (i)의 둘째 힘이 그런 꼴이다. 1차원의 일반의 퍼텐셜에 대한 (1)–(4)와 그 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$는 양의 실수이다. $V : \mathbb{R} \to \mathbb{R}$는 도함수 $V'$이 [[continuously-differentiable|연속미분가능]]한 함수이고
$$
V(s) \ge 0 \quad (s \in \mathbb{R}), \qquad V(0) = 0
$$
이라 하자. $F = -V'$으로 두고 [[semilinear-wave-equation-on-the-line|1차원 반선형 파동방정식]]
$$
\partial_t\partial_tu = c^2\,\partial_x\partial_xu - V'(u) \quad (\ast)
$$
를 생각한다. $0$은 $V$의 값이 가장 작은 곳이므로 $V'(0) = 0$이다. 해, 초깃값, 최대 존재 시각 $T^*$와 (3)의 (i)의 해 $u : \mathbb{R} \times [0, T^*) \to \mathbb{R}$는 그 항목의 것이다.

(1)–(3)에서 $R > 0$이고 $f : \mathbb{R} \to \mathbb{R}$는 두 번, $g : \mathbb{R} \to \mathbb{R}$는 한 번 연속미분가능하며 둘 다 $[-R, R]$ 밖에서 $0$이다. $u$와 $T^*$는 초깃값이 $f$, $g$인 것이고
$$
\begin{aligned}
E_0 &= \frac{1}{2}\int_{-R}^{R} (g^2 + c^2f'^2) \\
&\quad + \int_{-R}^{R} V(f)
\end{aligned}
$$
이다. 다음이 성립한다.

1. (**에너지 보존**) $0 \le t < T^*$이고 $r \ge R + ct$이면 $u(\cdot, t)$, $\partial_xu(\cdot, t)$, $\partial_tu(\cdot, t)$는 $[-r, r]$ 밖에서 $0$이고
   $$
   \begin{aligned}
   &\int_{-r}^{r} \Bigl(\frac{1}{2}(\partial_tu)^2 + \frac{c^2}{2}(\partial_xu)^2 \\
   &\qquad + V(u)\Bigr)(x, t)\,dx = E_0
   \end{aligned}
   $$
   이다.
2. (**모든 시각의 해**) $T^* = \infty$이고, 모든 $x \in \mathbb{R}$와 $t \ge 0$에서
   $$
   |u(x, t)| \le \frac{\sqrt{E_0(R + ct)}}{c}
   $$
   이다.
3. (**예와 고른 유계**)
   - (i) $m \ge 0$이라 하자. 힘 $F(s)$가 $-s^3$, $-m^2s - s^3$, $-m^2\sin s$인 세 방정식은 차례로 $V(s)$가 $\frac{1}{4}s^4$, $\frac{1}{2}m^2s^2 + \frac{1}{4}s^4$, $m^2(1 - \cos s)$인 $(\ast)$이고, (1)과 (2)를 쓸 수 있다.
   - (ii) $m > 0$이고 모든 실수 $s$에서 $V(s) \ge \frac{1}{2}m^2s^2$이면, 모든 $x \in \mathbb{R}$와 $t \ge 0$에서
     $$
     |u(x, t)| \le \sqrt{\frac{E_0}{mc}}
     $$
     이다.
4. (**양 끝을 붙잡은 구간**) $V$가 [[even-and-odd-functions|짝함수]]이고 $\ell > 0$이라 하자. $f_0 : [0, \ell] \to \mathbb{R}$는 두 번, $g_0 : [0, \ell] \to \mathbb{R}$는 한 번 연속미분가능하고 $x = 0$과 $x = \ell$에서 $f_0$, $f_0''$, $g_0$의 값이 모두 $0$이라 하자. $u$와 $T^*$가 $f_0$, $g_0$의 홀인 $2\ell$-주기 연장을 초깃값으로 하는 것이고
   $$
   \begin{aligned}
   E_0 &= \frac{1}{2}\int_0^\ell (g_0^2 + c^2f_0'^2) \\
   &\quad + \int_0^\ell V(f_0)
   \end{aligned}
   $$
   이면, $T^* = \infty$이고 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   &\int_0^\ell \Bigl(\frac{1}{2}(\partial_tu)^2 + \frac{c^2}{2}(\partial_xu)^2 \\
   &\qquad + V(u)\Bigr)(x, t)\,dx = E_0
   \end{aligned}
   $$
   이며, 모든 $x \in \mathbb{R}$와 $t \ge 0$에서
   $$
   |u(x, t)| \le \frac{1}{c}\sqrt{\frac{\ell E_0}{2}}
   $$
   이다.
:::

:::english
Let $c$ be a positive real number. Let $V : \mathbb{R} \to \mathbb{R}$ be a function whose derivative $V'$ is continuously differentiable, with
$$
V(s) \ge 0 \quad (s \in \mathbb{R}), \qquad V(0) = 0.
$$
Put $F = -V'$ and consider the semilinear wave equation in one dimension
$$
\partial_t\partial_tu = c^2\,\partial_x\partial_xu - V'(u). \quad (\ast)
$$
Since $V$ attains its least value at $0$, we have $V'(0) = 0$. Solutions, initial data, the maximal existence time $T^*$ and the solution $u : \mathbb{R} \times [0, T^*) \to \mathbb{R}$ are those of the theorem on local existence on the line.

In (1)–(3) let $R > 0$, let $f : \mathbb{R} \to \mathbb{R}$ be twice and $g : \mathbb{R} \to \mathbb{R}$ once continuously differentiable, both vanishing outside $[-R, R]$. Let $u$ and $T^*$ belong to the initial data $f$, $g$ and put
$$
\begin{aligned}
E_0 &= \frac{1}{2}\int_{-R}^{R} (g^2 + c^2f'^2) \\
&\quad + \int_{-R}^{R} V(f).
\end{aligned}
$$
Then the following hold.

1. (**Conservation of energy**) If $0 \le t < T^*$ and $r \ge R + ct$, then $u(\cdot, t)$, $\partial_xu(\cdot, t)$, $\partial_tu(\cdot, t)$ vanish outside $[-r, r]$ and
   $$
   \begin{aligned}
   &\int_{-r}^{r} \Bigl(\frac{1}{2}(\partial_tu)^2 + \frac{c^2}{2}(\partial_xu)^2 \\
   &\qquad + V(u)\Bigr)(x, t)\,dx = E_0.
   \end{aligned}
   $$
2. (**Solutions for all times**) We have $T^* = \infty$, and for all $x \in \mathbb{R}$ and $t \ge 0$
   $$
   |u(x, t)| \le \frac{\sqrt{E_0(R + ct)}}{c}.
   $$
3. (**Examples and a uniform bound**)
   - (i) Let $m \ge 0$. The equations with force $F(s)$ equal to $-s^3$, $-m^2s - s^3$ and $-m^2\sin s$ are of the form $(\ast)$ with $V(s)$ equal to $\frac{1}{4}s^4$, $\frac{1}{2}m^2s^2 + \frac{1}{4}s^4$ and $m^2(1 - \cos s)$ respectively, and (1) and (2) apply to them.
   - (ii) If $m > 0$ and $V(s) \ge \frac{1}{2}m^2s^2$ for all real $s$, then for all $x \in \mathbb{R}$ and $t \ge 0$
     $$
     |u(x, t)| \le \sqrt{\frac{E_0}{mc}}.
     $$
4. (**An interval with fixed ends**) Let $V$ be even and $\ell > 0$. Let $f_0 : [0, \ell] \to \mathbb{R}$ be twice and $g_0 : [0, \ell] \to \mathbb{R}$ once continuously differentiable, and let $f_0$, $f_0''$, $g_0$ all vanish at $x = 0$ and $x = \ell$. Let $u$ and $T^*$ belong to the odd $2\ell$-periodic extensions of $f_0$, $g_0$ as initial data and put
   $$
   \begin{aligned}
   E_0 &= \frac{1}{2}\int_0^\ell (g_0^2 + c^2f_0'^2) \\
   &\quad + \int_0^\ell V(f_0).
   \end{aligned}
   $$
   Then $T^* = \infty$, for every $t \ge 0$
   $$
   \begin{aligned}
   &\int_0^\ell \Bigl(\frac{1}{2}(\partial_tu)^2 + \frac{c^2}{2}(\partial_xu)^2 \\
   &\qquad + V(u)\Bigr)(x, t)\,dx = E_0,
   \end{aligned}
   $$
   and for all $x \in \mathbb{R}$ and $t \ge 0$
   $$
   |u(x, t)| \le \frac{1}{c}\sqrt{\frac{\ell E_0}{2}}.
   $$
:::

## 직관

1차원의 국소 존재 정리는 해가 유한한 시각에 끝나는 길이 하나뿐이라고 했습니다. 해의 값이 한없이 커지는 것입니다. 그러니 해의 값을 누르는 어림 하나만 있으면 해는 모든 시각에 있습니다.

힘이 $-u^3$이라면 줄의 각 점은 평형 위치에서 멀어질수록 세게 되밀리는 용수철에 달려 있습니다. 용수철에 저장된 에너지 $V(u)$는 음수가 되지 않습니다. 그래서 운동에너지, 줄이 늘어난 에너지, 용수철의 에너지를 더한 것이 보존되면 셋이 저마다 처음의 전체 에너지를 넘지 못합니다.

특히 $\int (\partial_xu)^2$이 눌립니다. 공간이 한 차원이면 이것으로 충분합니다. 줄이 $0$인 곳에서 출발해 높이 올라가려면 기울어져야 하고, 기울기의 제곱의 적분이 정해져 있으면 오를 수 있는 높이도 정해지기 때문입니다. 공간이 세 차원이면 그래디언트의 제곱의 적분이 작아도 한 점에서 뾰족하게 높을 수 있어서 이 논법이 통하지 않습니다.

## 증명

:::idea
에너지를 미분하면 외력이 한 일 $-\int V'(u)\,\partial_tu$가 나오고, 이것은 $-\int V(u)$의 시각 미분이다. 보존된 에너지에서 $\int (\partial_xu)^2$을 누르고, $u(x, t)$를 양쪽에서 적분한 식과 코시–슈바르츠 부등식으로 최댓값을 누른다.
:::

:::hint
$u(x, t)$를 왼쪽 끝에서 적분한 식과 오른쪽 끝에서 적분한 식 둘로 쓰고 평균을 내면 $|u| \le \frac{1}{2}\int |\partial_xu|$이다.
:::

:::proof
**높이의 어림.** $\alpha < \beta$이고 $\varphi : [\alpha, \beta] \to \mathbb{R}$가 연속미분가능하며 $\varphi(\alpha) = \varphi(\beta) = 0$이라 하자. $\alpha \le x \le \beta$이면
$$
2\varphi(x) = \int_\alpha^x \varphi' - \int_x^\beta \varphi'
$$
이므로([[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]) $|\varphi(x)| \le \frac{1}{2}\int_\alpha^\beta |\varphi'|$이고, [[square-integrable-functions-on-an-open-set|코시–슈바르츠 부등식]]((1)의 내적의 성질)에 의해
$$
|\varphi(x)| \le \frac{\sqrt{\beta - \alpha}}{2}\Bigl(\int_\alpha^\beta \varphi'^2\Bigr)^{1/2} \quad (\mathrm{a})
$$
이다.

**1의 증명.** $F(0) = -V'(0) = 0$이므로 1차원 반선형 파동방정식의 (2)의 (iii)에 의해 $|x| \ge R + ct$에서 $u(x, t) = 0$이다. 따라서 $|x| > R + ct$에서 $\partial_xu = \partial_tu = 0$이고, 연속에 의해 $|x| = R + ct$에서도 그렇다. $h = F \circ u$는 $\mathbb{R} \times [0, T^*)$에서 연속이고 같은 곳에서 $0$이다. [[finite-propagation-speed-of-waves|유한한 전파 속도]]의 (4)에 의해 $\mathfrak{E}_u(t) = \int_{\mathbb{R}} (\frac{1}{2}(\partial_tu)^2 + \frac{c^2}{2}(\partial_xu)^2)\,dx$는 $[0, T^*)$에서 연속미분가능하고
$$
\mathfrak{E}_u'(t) = -\int_{\mathbb{R}} V'(u)\,\partial_tu\,dx
$$
이다. $0 < T_1 < T^*$이고 $r_1 = R + cT_1$이라 하자. $t \in [0, T_1]$이면 $|x| \ge r_1$에서 $V(u) = V(0) = 0$이고, $V(u)$의 $t$에 대한 미분계수 $V'(u)\,\partial_tu$는 $[-r_1, r_1] \times [0, T_1]$에서 연속이므로 [[leibniz-integral-rule|라이프니츠 적분 규칙]]에 의해 $\int_{-r_1}^{r_1} V(u)\,dx$의 도함수는 $-\mathfrak{E}_u'(t)$이다. 곧 $\mathfrak{E}_u(t) + \int_{-r_1}^{r_1} V(u)\,dx$는 $[0, T_1]$에서 도함수가 $0$이므로 [[derivative-and-monotonicity|상수]]이고, $t = 0$에서의 값은 $E_0$이다. 피적분함수는 $|x| \ge R + ct$에서 $0$이므로 $r \ge R + ct$인 어느 $r$로 적분해도 같다.

**2의 증명.** $V \ge 0$이므로 (1)에 의해 $0 \le t < T^*$, $r = R + ct$에서
$$
\int_{-r}^{r} (\partial_xu(x, t))^2dx \le \frac{2E_0}{c^2}
$$
이다. 식 (a)를 $\varphi = u(\cdot, t)$, $[\alpha, \beta] = [-r, r]$에 쓰면 $|x| \le r$에서
$$
\begin{aligned}
|u(x, t)| &\le \frac{\sqrt{2(R + ct)}}{2}\cdot\frac{\sqrt{2E_0}}{c} \\
&= \frac{\sqrt{E_0(R + ct)}}{c}
\end{aligned}
$$
이고 $|x| > r$에서는 $u = 0$이다. $T^* < \infty$라면 $u$가 $\mathbb{R} \times [0, T^*)$에서 $\sqrt{E_0(R + cT^*)}/c$로 유계가 되어 1차원 반선형 파동방정식의 (3)의 (ii)에 어긋난다. 그러므로 $T^* = \infty$이다.

**3의 증명.** (i) 세 $V$는 모두 $0$ 이상이고 $V(0) = 0$이며 $-V'$이 적은 힘이다.

(ii) $r = R + ct$라 하고 $\varphi = u(\cdot, t)$로 쓰자. $\varphi^2$의 도함수는 $2\varphi\varphi'$이고 $\varphi^2$은 $\pm r$에서 $0$이므로, 높이의 어림의 첫 부분을 $\varphi^2$에 쓰면 $|x| \le r$에서 $\varphi(x)^2 \le \int_{-r}^{r} |\varphi\varphi'|$이다. $mc|\varphi\varphi'| \le \frac{1}{2}(m^2\varphi^2 + c^2\varphi'^2)$이므로
$$
\begin{aligned}
mc\,\varphi(x)^2 &\le \int_{-r}^{r} \Bigl(\frac{m^2}{2}\varphi^2 + \frac{c^2}{2}\varphi'^2\Bigr) \\
&\le \int_{-r}^{r} \Bigl(V(\varphi) + \frac{c^2}{2}\varphi'^2\Bigr) \\
&\le E_0
\end{aligned}
$$
이다.

**4의 증명.** $V$가 짝함수이므로 $F = -V'$은 홀함수이고, 1차원 반선형 파동방정식의 (5)의 (ii)에 의해 $0 \le t < T^*$에서 $u(0, t) = u(\ell, t) = 0$이다. $u$를 $[0, \ell] \times [0, T^*)$로 제한한 것은 외력이 연속함수 $F \circ u$인 [[energy-of-the-wave-equation|닫힌 띠의 해]]이고, 양 끝에서 $\partial_tu = 0$이므로 그 항목의 (2)에 의해 구간의 에너지의 도함수는 $-\int_0^\ell V'(u)\,\partial_tu\,dx$이다. (1)에서처럼 이것은 $-\int_0^\ell V(u)\,dx$의 도함수이므로 적은 양은 $[0, T^*)$에서 상수 $E_0$이다. 따라서 $\int_0^\ell (\partial_xu)^2dx \le 2E_0/c^2$이고, 식 (a)를 $[0, \ell]$에 쓰면 $0 \le x \le \ell$에서
$$
\begin{aligned}
|u(x, t)| &\le \frac{\sqrt{\ell}}{2}\cdot\frac{\sqrt{2E_0}}{c} \\
&= \frac{1}{c}\sqrt{\frac{\ell E_0}{2}}
\end{aligned}
$$
이다. $u$는 $x$의 홀함수이고 주기가 $2\ell$이므로 모든 $x$에서 같은 부등식이 성립한다. 이 상한은 $t$에 따르지 않으므로 (3)의 (ii)에 의해 $T^* = \infty$이다.
:::

## 예시와 반례

:::example[사인 모양에서 놓은 줄]
$\ell = c = 1$, $F(s) = -s^3$이고 $f_0(x) = \sin(\pi x)$, $g_0 = 0$이라 하자. $f_0'' = -\pi^2f_0$이므로 양 끝의 조건이 성립한다. $\int_0^1 \cos^2(\pi x)\,dx = \frac{1}{2}$, $\int_0^1 \sin^4(\pi x)\,dx = \frac{3}{8}$이므로
$$
E_0 = \frac{\pi^2}{4} + \frac{3}{32} \approx 2.561
$$
이다. (4)에 의해 해는 모든 시각에 있고 $|u| \le \sqrt{E_0/2} \approx 1.132$이다. 처음 높이가 $1$이므로, 줄은 아무리 오래 기다려도 처음 높이의 $1.14$배를 넘지 못한다.
:::

:::example[(2)의 어림은 실제보다 클 수 있다]
$V = 0$이면 $(\ast)$는 파동방정식이고 가정을 모두 만족한다. 이때 (2)의 오른쪽은 $E_0 > 0$이면 $t$와 함께 한없이 커진다. 그러나 달랑베르 식에서
$$
|u(x, t)| \le \max|f| + \frac{1}{2c}\int_{-R}^{R} |g|
$$
이므로 해는 유계이다. (2)는 해가 모든 시각에 있다는 것을 보이는 데는 충분하지만 해의 크기를 정확히 말해 주지는 않는다.
:::

:::counterexample[퍼텐셜이 음수가 되면 에너지가 해를 누르지 못한다]
$c = 1$, $\ell = 2\pi$이고 $V(s) = -\frac{1}{2}s^2$, 곧 $F(s) = s$라 하자. $V(0) = V'(0) = 0$이고 $V$는 짝함수이지만 $V \ge 0$이 아니다. $\lambda = \frac{\sqrt{3}}{2}$이면
$$
u(x, t) = e^{\lambda t}\sin\frac{x}{2}
$$
는 $\partial_t\partial_tu - \partial_x\partial_xu = (\lambda^2 + \frac{1}{4})u = u$를 만족하고 $x = 0$, $x = 2\pi$에서 $0$이다. $\int_0^{2\pi} \sin^2\frac{x}{2}\,dx = \int_0^{2\pi} \cos^2\frac{x}{2}\,dx = \pi$이므로
$$
\begin{aligned}
&\int_0^{2\pi} \Bigl(\frac{1}{2}(\partial_tu)^2 + \frac{1}{2}(\partial_xu)^2 - \frac{1}{2}u^2\Bigr)dx \\
&\quad = \frac{\pi e^{2\lambda t}}{2}\Bigl(\lambda^2 + \frac{1}{4} - 1\Bigr) = 0
\end{aligned}
$$
이다. 에너지는 보존되지만 그 값이 $0$인데도 $u$는 지수적으로 커진다. 양의 항들이 커지는 만큼 음의 항이 상쇄하기 때문이다. 이 $F$는 립시츠이므로 해는 모든 시각에 있다. 음의 퍼텐셜이 $s^4$의 빠르기로 내려가면 그것마저 깨질 수 있다는 것을 다음 항목에서 본다.
:::

## 확인 질문

:::check[증명의 어느 걸음이 공간이 한 차원이라는 것을 쓰나요?]
$\int (\partial_xu)^2$에서 $|u|$의 최댓값을 누르는 걸음입니다. 에너지의 보존은 차원을 가리지 않는 계산이지만, 높이의 어림은 한 변수의 미적분의 기본정리에서 나왔습니다. 3차원에서 힘이 $-u^3$인 방정식의 해가 매끄러운 자료에서 모든 시각에 있는지는 더 강한 어림이 필요한 문제이고, 이 강의에서는 증명하지 않습니다.
:::

:::check[(2)의 상한은 $t$와 함께 커지는데도 $T^* = \infty$를 얻었습니다. 왜 괜찮은가요?]
$T^* < \infty$라고 놓고 모순을 얻으면 되기 때문입니다. 그때 필요한 것은 유한한 구간 $[0, T^*)$에서의 유계뿐이고, 상한은 그 위에서 $\sqrt{E_0(R + cT^*)}/c$를 넘지 않습니다. 유한한 시각마다 유한한 상한이 있으면 해는 어느 시각에도 멈추지 않습니다.
:::
