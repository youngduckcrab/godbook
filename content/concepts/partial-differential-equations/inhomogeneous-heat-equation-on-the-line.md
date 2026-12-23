---
title: 실수 전체 위의 비동차 열방정식
title_en: The Inhomogeneous Heat Equation on the Line
aliases: [열원이 있는 무한히 긴 막대, 비동차 열방정식의 뒤아멜 원리, 열방정식의 뒤아멜 공식, inhomogeneous heat equation on the line, nonhomogeneous heat equation on the real line, "Duhamel's principle for the heat equation", diffusion with a source]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35K15"]
level: undergrad
summary: "실수 전체에서 열원이 있는 방정식 ∂₂u = ∂₁∂₁u + g 를 푼다. 순간마다의 열원을 처음 온도로 보고 남은 시간 동안 열핵으로 퍼뜨린 뒤 모두 더한 뒤아멜 적분이, 처음 온도가 0 인 해이다. 열원은 x 에 대하여 두 번 미분가능하고 이계까지의 도함수가 연속이며 시간 구간마다 유계라고 둔다. 처음 온도가 있으면 그 열핵 적분을 더하고, 이것이 A·exp(ax²) 이하로 자라는 하나뿐인 해이다."
requires: [euclidean-metric-on-rn, continuous-map, partial-differential-equation, derivative, initial-value-problem-for-the-heat-equation, heat-kernel, tychonoff-uniqueness-theorem, rn-identifications-and-concatenation, gaussian-integral, partial-derivatives-of-improper-parameter-integrals, calculus-of-complex-valued-improper-integrals, derivative-limit-theorem, one-sided-derivative, derivative-of-duhamel-integral, change-of-variables]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Non-homogeneous Heat Equation, Diffusion with a Source 소절 (heat.tex:244–314); Wave Equation in ℝⁿ 장, Nonhomogeneous Wave Equations 절의 Theorem [Duhamel's Principle] 과 증명 (wave_equ_Rn.tex:1127–1225)"
    checked: original
    note: "출처는 ∂u/∂t − c²∂²u/∂x² = g 의 해를 처음 온도의 열핵 적분과 열원의 이중 적분의 합으로 적는다. c = 1 이면 (3)의 식이다. 가정은 이 항목과 다르다. f 는 연속이고 적분가능하며, g 는 적어도 x 에 대하여 연속미분가능하고 유한한 시간 구간마다 적분가능하다고 둔다. 이 가정에서 무한대의 극한이 0 이라고 쓰지만(252–253행, 257–258행), 연속이고 적분가능하다는 것만으로는 그렇지 않다. 출처의 증명은 적분 안에서 열핵을 t 로 미분하고, 위끝에서 나오는 g(x, t)를 부분적분으로 얻는다. 이 항목은 미분을 열핵 대신 g 로 옮겨, 1단원의 뒤아멜 적분의 미분을 시각 0 까지 쓸 수 있게 한다. 이름 Duhamel's Principle 은 파동방정식의 절에 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리를 주고 점을 $(x, t)$로 쓴다. 연속은 [[continuous-map|위상공간 사이의 연속함수]], 방정식의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]], 미분가능은 [[derivative|미분계수와 도함수]]의 것이다. 열핵 적분은 [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]], $\mathsf{K}_{4\pi t}$는 [[heat-kernel|열핵]]의 것이다. $g : \mathbb{R} \times [0, \infty) \to \mathbb{R}$는 연속함수이고 $f : \mathbb{R} \to \mathbb{R}$도 연속함수이다. $T > 0$일 때
$$
\begin{aligned}
G_T &= \{(x, t) : 0 < t < T\}, \\
E_T &= \{(x, t) : 0 \le t \le T\}
\end{aligned}
$$
로 쓴다.

**실수 전체 위의 비동차 문제.** 다음을 만족하는 함수 $u : E_T \to \mathbb{R}$를 $E_T$에서의 $f$와 $g$의 **비동차 문제의 해**라 한다.

- (가) $u$는 $E_T$에서 연속이다.
- (나) $u$는 $G_T$에서 $\partial_2 u = \partial_1\partial_1 u + g$의 해이다.
- (다) 모든 실수 $x$에서 $u(x, 0) = f(x)$이다.
- (라) $0$ 이상인 실수 $B$, $b$가 있어 $E_T$에서 $|u(x, t)| \le B\exp(bx^2)$이다.

$g$를 **열원**이라 한다.

1. (유일성) $E_T$에서의 $f$와 $g$의 비동차 문제의 해는 많아야 하나이다.

(2)–(4)에서는 열원이 다음을 만족한다고 하자. 모든 $s \ge 0$에서 $x$에서의 값이 $g(x, s)$인 함수 $\mathbb{R} \to \mathbb{R}$는 두 번 미분가능하고, 그 도함수와 이계 도함수의 $x$에서의 값을 $g_1(x, s)$, $g_2(x, s)$라 할 때 $g_1, g_2 : \mathbb{R} \times [0, \infty) \to \mathbb{R}$는 연속이며, 모든 $T > 0$에 대하여 $\mathbb{R} \times [0, T]$에서 $|g|, |g_1|, |g_2| \le K_T$인 실수 $K_T$가 있다. $s \ge 0$일 때 $y$에서의 값이 $g(y, s)$인 유계 연속함수의 열핵 적분의 $(x, \tau)$에서의 값을 $P(x, \tau, s)$라 하자. 곧 $P(x, 0, s) = g(x, s)$이고, $\tau > 0$이면
$$
\begin{aligned}
&P(x, \tau, s) \\
&\quad = \int_{-\infty}^{\infty} \mathsf{K}_{4\pi\tau}(x - y)\,g(y, s)\,dy
\end{aligned}
$$
이다.

2. (**뒤아멜 원리**)
   - (i) $P$는 $x \in \mathbb{R}$, $\tau \ge 0$, $s \ge 0$에서 연속이다. 따라서 $x \in \mathbb{R}$, $t \ge 0$에서
     $$
     \begin{aligned}
     &v(x, t) \\
     &\quad = \int_0^t P(x, t - s, s)\,ds
     \end{aligned}
     $$
     로 $v : \mathbb{R} \times [0, \infty) \to \mathbb{R}$를 정할 수 있다. $s < t$에서 피적분함수는 $\int_{-\infty}^{\infty} \mathsf{K}_{4\pi(t - s)}(x - y)g(y, s)\,dy$이고 $s = t$에서는 $g(x, t)$이다.
   - (ii) $v$는 연속이고 $v(x, 0) = 0$이며, $\mathbb{R} \times (0, \infty)$에서 $\partial_2 v = \partial_1\partial_1 v + g$의 해이다. $\partial_1 v$, $\partial_1\partial_1 v$, $\partial_2 v$는 $\mathbb{R} \times [0, \infty)$에서 연속인 함수의 제한이고, 그 연속함수들의 $(x, 0)$에서의 값은 차례로 $0$, $0$, $g(x, 0)$이다.
   - (iii) $T > 0$이고 $m$, $M$이 실수이며 $E_T$에서 $m \le g \le M$이면, $E_T$에서 $mt \le v(x, t) \le Mt$이다.
3. (**비동차 문제의 해**) $0$ 이상인 실수 $A$, $a$가 모든 $y$에서 $|f(y)| \le A\exp(ay^2)$을 만족하고 $4aT < 1$이라 하자. $f$의 열핵 적분을 $w$라 하면, $E_T$에서의 $f$와 $g$의 비동차 문제의 해가 정확히 하나 있고 그것은 $w + v$를 $E_T$로 제한한 것이다. $|f| \le \beta$이고 $E_T$에서 $|g| \le M$이면 $E_T$에서
   $$
   |u(x, t)| \le \beta + Mt
   $$
   이다.
4. (시간에 따라 변하지 않는 열원) $g(x, s) = \rho(x)$이고 $\rho$의 열핵 적분을 $W$라 하면, $x \in \mathbb{R}$, $t \ge 0$에서
   $$
   v(x, t) = \int_0^t W(x, s)\,ds
   $$
   이다.
:::

:::english
Let $g : \mathbb{R} \times [0, \infty) \to \mathbb{R}$ and $f : \mathbb{R} \to \mathbb{R}$ be continuous. For $T > 0$ put $G_T = \{0 < t < T\}$ and $E_T = \{0 \le t \le T\}$ in $\mathbb{R}^2$. A **solution of the inhomogeneous problem** for $f$ and $g$ on $E_T$ is a continuous $u : E_T \to \mathbb{R}$ that solves $\partial_2 u = \partial_1\partial_1 u + g$ in $G_T$, satisfies $u(x, 0) = f(x)$ for all $x$, and satisfies $|u(x, t)| \le B\exp(bx^2)$ on $E_T$ for some reals $B, b \ge 0$. The function $g$ is called the source.

1. (Uniqueness) There is at most one solution on $E_T$.

In (2)–(4) assume that for each $s \ge 0$ the function with value $g(x, s)$ at $x$ is twice differentiable, that its first and second derivatives $g_1(x, s)$, $g_2(x, s)$ are continuous on $\mathbb{R} \times [0, \infty)$, and that for each $T > 0$ the three functions $g$, $g_1$, $g_2$ are bounded on $\mathbb{R} \times [0, T]$. Let $P(x, \tau, s)$ be the value at $(x, \tau)$ of the heat kernel integral of the function with value $g(y, s)$ at $y$. Thus $P(x, 0, s) = g(x, s)$, and for $\tau > 0$ it is the displayed integral.

2. (Duhamel's principle)
   - (i) $P$ is continuous for $x \in \mathbb{R}$, $\tau \ge 0$, $s \ge 0$. Hence $v(x, t) = \int_0^t P(x, t - s, s)\,ds$ defines a function on $\mathbb{R} \times [0, \infty)$.
   - (ii) $v$ is continuous, $v(x, 0) = 0$, and $v$ solves $\partial_2 v = \partial_1\partial_1 v + g$ in $\mathbb{R} \times (0, \infty)$. The derivatives $\partial_1 v$, $\partial_1\partial_1 v$, $\partial_2 v$ extend continuously to $\mathbb{R} \times [0, \infty)$ with values $0$, $0$, $g(x, 0)$ at $(x, 0)$.
   - (iii) If $m \le g \le M$ on $E_T$, then $mt \le v(x, t) \le Mt$ on $E_T$.
3. (Solution of the inhomogeneous problem) Suppose $|f(y)| \le A\exp(ay^2)$ for all $y$, where $A, a \ge 0$ and $4aT < 1$, and let $w$ be the heat kernel integral of $f$. The inhomogeneous problem for $f$ and $g$ on $E_T$ has exactly one solution, the restriction of $w + v$. If $|f| \le \beta$ and $|g| \le M$ on $E_T$, then $|u(x, t)| \le \beta + Mt$ on $E_T$.
4. (Source independent of time) If $g(x, s) = \rho(x)$ and $W$ is the heat kernel integral of $\rho$, then $v(x, t) = \int_0^t W(x, s)\,ds$ for $x \in \mathbb{R}$, $t \ge 0$.
:::

## 직관

끝이 없는 막대의 곳곳에서 열이 납니다. 자리 $y$, 시각 $s$에서 열이 나는 세기가 $g(y, s)$입니다. 시각 $s$부터 아주 짧은 시간 동안 난 열은 그 순간에 온도를 $g(\cdot, s)$에 비례하는 만큼 올립니다. 그 뒤로는 이 열도 다른 열과 마찬가지로 퍼질 뿐입니다. 시각 $t$까지 남은 시간은 $t - s$이므로, 그 몫은 $g(\cdot, s)$를 처음 온도로 하여 시간 $t - s$ 동안 흘린 것, 곧 $P(x, t - s, s)$입니다. 모든 순간의 몫을 더한 것이 $v$입니다. 앞 단원에서 유한한 막대를 다룰 때와 같은 생각이고, 막대의 해가 있던 자리에 열핵 적분이 들어갔습니다.

식으로 확인할 때 까다로운 곳은 $s$가 $t$에 가까운 곳입니다. 남은 시간이 $0$에 가까우면 열핵이 아주 뾰족해서, 열핵을 두 번 미분한 것은 남은 시간의 역수만큼 커집니다. 그래서 미분을 열핵에 하지 않고 열원에 합니다. 폭이 $\sqrt{\tau}$인 평균을
$$
\begin{aligned}
&P(x, \tau, s) = \frac{1}{\sqrt{\pi}}\int_{-\infty}^{\infty} \exp(-\zeta^2) \\
&\qquad \cdot g(x - 2\sqrt{\tau}\,\zeta, s)\,d\zeta
\end{aligned}
$$
로 적으면, $x$로 미분할 때 미분을 받는 것은 $g$뿐이고 $\tau = 0$도 특별한 곳이 아닙니다. 가정에서 $g$를 $x$에 대하여 두 번 미분할 수 있다고 한 까닭입니다. $t$에 대해서는 연속이기만 하면 됩니다.

처음 온도까지 있으면 두 해를 더하면 됩니다. $w$는 처음 온도를 맡고 $v$는 열원을 맡습니다. (3)의 어림은 온도가 처음의 가장 높은 값에서, 열원의 가장 센 세기보다 빨리 오를 수는 없다고 말합니다.

## 증명

:::idea
$P$를 위의 $\zeta$에 대한 적분으로 적어 $x$에 대한 두 도함수를 구합니다. $\tau > 0$에서는 $P$가 열방정식의 해이므로 $\tau$에 대한 미분계수가 $x$에 대한 이계 도함수와 같고, 이 등식이 $\tau = 0$까지 이어집니다. 그러면 1단원의 뒤아멜 원리를 쓸 수 있습니다. 유일성은 두 해의 차에 티호노프의 유일성 정리를 쓴 것입니다.
:::

:::hint
열핵 적분에서 $y = x - 2\sqrt{\tau}\,\zeta$로 치환하세요. $s$가 유계인 곳에서 피적분함수는 $\exp(-\zeta^2)$의 상수배 이하입니다.
:::

:::hint
$\tau = 0$에서의 오른쪽 미분계수는 정의로 계산하기 어렵습니다. $\tau > 0$에서의 도함수가 $\tau \to 0$일 때 수렴하면 무엇을 말할 수 있나요?
:::

:::proof
**1의 증명.** $u_1$, $u_2$가 해라 하자. $z = u_1 - u_2$는 $E_T$에서 연속이고 $G_T$에서 열방정식의 해이며([[partial-differential-equation|편미분방정식과 고전적 해]]의 (3)의 (i)) $z(x, 0) = 0$이다. 두 해의 (라)의 상수에서 $|z(x, t)| \le B'\exp(b'x^2)$인 $B'$, $b'$을 얻으므로, [[tychonoff-uniqueness-theorem|티호노프의 유일성 정리]]의 (2)를 $z$와 영함수에 쓰면 $z = 0$이다.

**2의 증명.** $I = [0, \infty)$라 하고 $X = \mathbb{R} \times I \times I$에 최대 거리를 준다. 점 $(x, t) \in \mathbb{R}^2$를 순서쌍으로 보아도 연속인지는 바뀌지 않는다([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (3)). $h$가 $g$, $g_1$, $g_2$ 가운데 하나일 때 $(x, \tau, s) \in X$와 실수 $\zeta$에 대하여
$$
\begin{aligned}
&\Phi_h((x, \tau, s), \zeta) \\
&\quad = \frac{1}{\sqrt{\pi}}\exp(-\zeta^2) \\
&\qquad \cdot h(x - 2\sqrt{\tau}\,\zeta, s)
\end{aligned}
$$
로 둔다. $\Phi_h$는 연속함수의 합성과 곱이므로 연속이다. $T > 0$이면 $s < T$인 $X$의 점 전체 $U_T$는 열린집합이고 거기서 $|\Phi_h| \le \frac{K_T}{\sqrt{\pi}}\exp(-\zeta^2)$이며, 이 상한의 이상적분은 수렴한다([[gaussian-integral|가우스 적분]]의 (5)). $U_T$ 전체는 $X$를 덮으므로, [[partial-derivatives-of-improper-parameter-integrals|이상적분으로 정한 함수의 편도함수]]의 (1)에 의해 $\Phi_h$는 국소적으로 지배되고, 그 항목의 (3)에 의해
$$
\begin{aligned}
&\Pi_h(x, \tau, s) \\
&\quad = \int_{-\infty}^{\infty} \Phi_h((x, \tau, s), \zeta)\,d\zeta
\end{aligned}
$$
는 $X$에서 연속이다.

*$P = \Pi_g$이다.* $\tau = 0$이면 $\Pi_g(x, 0, s) = g(x, s)\frac{1}{\sqrt{\pi}}\int_{-\infty}^{\infty} \exp(-\zeta^2)\,d\zeta = g(x, s)$이다. $\tau > 0$이면 $P(x, \tau, s)$의 식에서 $y = x - 2\sqrt{\tau}\,\zeta$로 치환한다([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)). $\frac{(x - y)^2}{4\tau} = \zeta^2$이고 $\frac{2\sqrt{\tau}}{\sqrt{4\pi\tau}} = \frac{1}{\sqrt{\pi}}$이므로 $\Pi_g(x, \tau, s)$를 얻는다. 이로써 $P$는 연속이다. (i)의 나머지는 $P$의 정의이다.

*$x$에 대한 미분.* $\tau$, $s$를 고정하자. $x$에서의 값이 $\Phi_g((x, \tau, s), \zeta)$인 함수의 미분계수는 $\Phi_{g_1}((x, \tau, s), \zeta)$이고, 이것은 $(x, \zeta)$의 함수로 연속이며 $\exp(-\zeta^2)$의 상수배 이하이다. 이상적분으로 정한 함수의 편도함수의 (4)를 구간 $\mathbb{R}$에 쓰면, $x$에서의 값이 $P(x, \tau, s)$인 함수는 미분가능하고 미분계수는 $\Pi_{g_1}(x, \tau, s)$이다. $g_1$에 같은 논법을 쓰면 $\Pi_{g_1}$의 $x$에 대한 미분계수는 $\Pi_{g_2}$이다.

*$\tau$에 대한 미분.* $x$, $s$를 고정하고 $\varphi(\tau) = P(x, \tau, s)$라 하자. $\varphi : I \to \mathbb{R}$는 연속이다. $\tau > 0$에서 $P(\cdot, \cdot, s)$는 유계인 연속함수의 열핵 적분이므로 열방정식의 해이다([[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 (1)). 따라서 $\varphi'(\tau) = \Pi_{g_2}(x, \tau, s)$이다. $\Pi_{g_2}$는 $\tau = 0$에서도 연속이므로, $\tau$가 $0$으로 갈 때 $\varphi'(\tau)$는 $\Pi_{g_2}(x, 0, s)$로 수렴한다. [[derivative-limit-theorem|도함수의 한쪽 극한과 미분계수]]의 (1)과 [[one-sided-derivative|한쪽 미분계수]]의 (3)에 의해 $\varphi$는 $0$에서도 미분가능하고 $\varphi'(0) = \Pi_{g_2}(x, 0, s)$이다.

이제 [[derivative-of-duhamel-integral|뒤아멜 적분의 미분]]의 (5)를 $U = \mathbb{R}$, $I = [0, \infty)$, $a_0 = a_1 = 0$, $a_2 = 1$로 쓴다. $\tau$에 대한 미분계수는 $D = \Pi_{g_2}$, $x$에 대한 미분계수는 $Q = \Pi_{g_1}$, $R = \Pi_{g_2}$이고 모두 $X$에서 연속이며, $D = R$이고 $P(x, 0, s) = g(x, s)$이다. $v$는 $P$의 뒤아멜 적분이므로 (ii)의 첫 문장이 나온다. 그 항목의 (4)의 (ii)–(iv)에 의해 편도함수들은 $\mathbb{R} \times [0, \infty)$에서 연속인
$$
\begin{aligned}
&\int_0^t \Pi_{g_1}(x, t - s, s)\,ds, \\
&\int_0^t \Pi_{g_2}(x, t - s, s)\,ds, \\
&g(x, t) + \int_0^t \Pi_{g_2}(x, t - s, s)\,ds
\end{aligned}
$$
의 제한이고, $t = 0$에서의 값은 (ii)의 것이다.

(iii) $0 \le s \le t \le T$이면 실수 전체 위의 열방정식의 초깃값 문제의 (4)에 의해 $m \le P(x, t - s, s) \le M$이다. $s$에 대하여 $0$부터 $t$까지 적분한다.

**3의 증명.** $4aT < 1$이므로 $w$는 $E_T$에서 연속이고 $G_T$에서 열방정식의 해이며, $q = 1 - 4aT$로 두면 $|w(x, t)| \le \frac{A}{\sqrt{q}}\exp\bigl(\frac{a}{q}x^2\bigr)$이다(인용한 초깃값 문제의 (1)–(3)). (2)의 (iii)에 의해 $E_T$에서 $|v| \le K_TT$이다. 따라서 $u = w + v$는 (가), (라)를 만족하고, $u(x, 0) = f(x) + 0$이므로 (다)를 만족한다. (나)는 편미분방정식과 고전적 해의 (3)의 (ii)이다. 하나뿐이라는 것은 (1)이다. $|f| \le \beta$이면 $|w| \le \beta$이고(초깃값 문제의 (4)), $|g| \le M$이면 $|v| \le Mt$이다.

**4의 증명.** $P(x, \tau, s) = W(x, \tau)$이므로 $v(x, t) = \int_0^t W(x, t - s)\,ds$이고, $s$를 $t - s$로 바꾸면([[change-of-variables|치환적분]]의 (3)) 결론이다.
:::

## 예시와 반례

:::example[물결 모양의 열원]
$g(x, s) = \cos x$라 합시다. $g_1$, $g_2$의 절댓값은 $1$ 이하이므로 가정이 성립합니다. $\cos x$를 처음 온도로 하는 유계인 해는 $W(x, t) = \exp(-t)\cos x$입니다. (4)에 의해
$$
\begin{aligned}
v(x, t) &= \int_0^t \exp(-s)\cos x\,ds \\
&= \bigl(1 - \exp(-t)\bigr)\cos x
\end{aligned}
$$
입니다. $\partial_2 v = \exp(-t)\cos x$이고 $\partial_1\partial_1 v + \cos x = \exp(-t)\cos x$이므로 정말로 해입니다. 시간이 지나면 온도는 $\cos x$로 자리를 잡습니다. $q(x) = \cos x$는 $q'' = -\cos x$를 만족하므로 앞 단원에서 본 정상상태와 같은 모양의 식입니다.
:::

:::example[시간에만 따르는 열원]
$\gamma : [0, \infty) \to \mathbb{R}$가 연속이고 $g(x, s) = \gamma(s)$라 합시다. $\gamma$는 유한한 시간 구간마다 유계이고 $g_1 = g_2 = 0$이므로 가정이 성립합니다. 상수함수의 열핵 적분은 같은 상수이므로 $P(x, \tau, s) = \gamma(s)$이고 $v(x, t) = \int_0^t \gamma(s)\,ds$입니다. 어디서나 똑같이 데우면 열이 옮겨 갈 까닭이 없고, 난 열이 그대로 쌓입니다. $\gamma = 1$이면 $v = t$이고, (2)의 (iii)의 어림 $v \le Mt$에서 등호가 됩니다.
:::

:::counterexample[한곳에 모인 열원과 자리를 잡지 않는 온도]
$\rho = \mathsf{K}_{4\pi}$이고 $g(x, s) = \rho(x)$라 합시다. 열원의 세기를 막대 전체에서 더하면 $1$이고, 세기는 $x = 0$ 가까이에 몰려 있습니다. 도함수들이 유계이므로 가정이 성립합니다. 열핵의 반군 성질에 의해 $W(x, s) = \mathsf{K}_{4\pi(1 + s)}(x)$이고
$$
\begin{aligned}
v(0, t) &= \int_0^t \frac{ds}{\sqrt{4\pi(1 + s)}} \\
&= \frac{\sqrt{1 + t} - 1}{\sqrt{\pi}}
\end{aligned}
$$
입니다. $t$가 커지면 이 값은 끝없이 커집니다. 양 끝의 온도가 $0$으로 붙들린 유한한 막대에서는 시간에 따라 변하지 않는 열원이면 온도가 정상상태로 갔습니다. 끝이 없는 막대에서는 열이 멀리 퍼지는데도 자리를 잡지 못하는 일이 생깁니다.
:::

## 확인 질문

:::check[g 가 연속이고 유계이기만 하면 이 증명은 어디에서 막히는가?]
$\tau > 0$에서 $P$의 $x$에 대한 이계 도함수가 $\tau$가 $0$에 가까울 때 유계라고 말할 수 없습니다. $n$이 자연수이고 $g(x, s) = \sin(nx)$이면 이계 도함수는 $-n^2\exp(-n^2\tau)\sin(nx)$이고, $\tau = \frac{1}{n^2}$에서 그 크기는 $\frac{1}{e\tau}$까지 됩니다. $g$의 상한 $1$만으로는 $\frac{1}{\tau}$의 상수배보다 나은 어림을 얻을 수 없습니다. $\frac{1}{\tau}$은 $0$ 가까이에서 적분이 수렴하지 않으므로 $\int_0^t$ 안에서 미분하는 데에 쓸 수 없습니다. $g_1$과 $g_2$가 유계라는 가정이 있으면 이 어려움이 사라집니다.
:::

:::check[f 가 유계가 아니면 (3)의 시각에 제한이 생기는데, v 에도 제한이 있는가?]
없습니다. $v$는 모든 $t \ge 0$에서 정해집니다. 열원이 시간 구간마다 유계라고 했으므로 순간마다의 열원을 처음 온도로 보아도 모든 시각까지 흘릴 수 있기 때문입니다. $4aT < 1$은 $f$의 열핵 적분 $w$에만 필요합니다.
:::
