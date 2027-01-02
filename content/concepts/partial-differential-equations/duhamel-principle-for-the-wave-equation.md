---
title: 파동방정식의 뒤아멜 원리
title_en: Duhamel's Principle for the Wave Equation
aliases: [비동차 파동방정식의 뒤아멜 원리, 외력이 있는 파동방정식의 초깃값 문제, Duhamel's principle for the wave equation, inhomogeneous wave equation in several dimensions]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L15", "35C15"]
level: grad
summary: 외력이 있는 파동방정식의 해를 외력이 없는 문제의 해들을 출발 시각에 대하여 적분해 얻는다. 외력을 매 순간 주어지는 처음 속도로 보는 것이다. 모든 차원의 전체 공간에서 증명하고, 경계가 있는 영역이나 질량 항이 있는 방정식에도 쓸 수 있는 꼴을 따로 적는다.
requires: [wave-equation-in-odd-dimensions, wave-equation-in-even-dimensions, method-of-descent, dalembert-formula, wave-equation-in-several-dimensions, finite-propagation-speed-of-waves, derivative-of-duhamel-integral, spherical-mean-in-rn, k-times-continuously-differentiable, change-of-variables, oriented-integral, open-ball, interval, rn-identifications-and-concatenation, norm-in-inner-product-space, derivative]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Nonhomogeneous Wave Equations 절, 초깃값과 외력을 나누는 것은 wave_equ_Rn.tex:1140–1165, 정리 Duhamel's Principle 은 1168–1188, 증명은 1198–1224"
    checked: original
    note: "(1)의 틀과 계산은 출처의 것이다. 출처는 외력이 x 와 t 모두에 대하여 C^{[n/2]+1} 이라고 가정하고 해가 C² 이므로 적분과 미분을 바꿀 수 있다고 적는다. 이 사이트는 x 에 대한 도함수만 가정하고, 해가 출발 시각까지 세 변수에 대하여 연속인 편도함수를 갖는다는 것을 증명한다. (2)에서 해를 외력이 없는 해와 초깃값이 0 인 해의 합으로 적는 것도 출처의 순서이다. (3)과 (4)의 증명은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "10.3절 Inhomogenous equations - Duhamel's principle, 식 (329)–(335) (pp.141–142); 10.3.1절, 식 (336)–(343) (pp.142–143)"
    checked: original
    note: "계수가 x 에 따르고 경계 조건이 있는 방정식까지 한꺼번에 형식적으로 계산한다. (3)은 그 계산이 통하는 조건을 적은 것이다. 10.3.1절은 n = 1 의 파동방정식에 써서 외력의 몫을 특성 삼각형 위의 적분으로 적는다. (4)의 (ii)에서 h 를 보는 영역과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $c$는 양의 실수이고 $I$는 $0$을 품고 점을 둘 이상 갖는 [[interval|구간]]이다. 점 $(x, t)$, $\partial_t$, $\operatorname{lap}$, $\Omega \times I$에서의 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이다. $\int_0^t$는 [[oriented-integral|방향 있는 적분]]이므로 $t < 0$이어도 된다. $I$의 점에서의 시각에 대한 편도함수는 끝점에서는 $I$ 안에서 잡은 [[derivative|미분계수]]이다. $m$은 $\frac{n}{2} < m \le \frac{n}{2} + 1$인 자연수이다. 곧 $n = 2k$와 $n = 2k + 1$에서 $m = k + 1$이다.

(1), (2), (4)에서 $h : \mathbb{R}^n \times I \to \mathbb{R}$는 연속이고, $x$의 좌표에 대한 $m$계 이하의 편도함수가 모두 $\mathbb{R}^n \times I$에서 있고 연속이라 하자. $t$에 대한 미분가능성은 가정하지 않는다.

1. (**뒤아멜 원리**) $s \in I$마다 $\mathbb{R}^n \times \mathbb{R}$에서 초깃값이 $0$, $h(\cdot, s)$인 파동방정식의 해가 정확히 하나 있다. 그 $(x, \tau)$에서의 값을 $P(x, \tau, s)$라 하자. $P$는 $\mathbb{R}^n \times \mathbb{R} \times I$에서 연속이고
   $$
   w(x, t) = \int_0^t P(x, t - s, s)\,ds
   $$
   로 정한 $w$는 $\mathbb{R}^n \times I$에서
   $$
   \partial_t\partial_tw = c^2\operatorname{lap} w + h
   $$
   의 해이며 초깃값은 $0$, $0$이다. 이런 해는 하나뿐이다.
2. (**초깃값과 외력**) $f : \mathbb{R}^n \to \mathbb{R}$가 [[k-times-continuously-differentiable|m + 1번]], $g : \mathbb{R}^n \to \mathbb{R}$가 $m$번 연속미분가능하다고 하자. $v$가 초깃값이 $f$, $g$인 파동방정식의 해이면, $v + w$는 $\mathbb{R}^n \times I$에서 초깃값이 $f$, $g$이고 외력이 $h$인 방정식의 하나뿐인 해이다.
3. (**다른 문제에도 쓰는 꼴**) $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 열린집합이고 $q$는 실수이며, $P : \Omega \times I \times I \to \mathbb{R}$는 연속이라 하자. 변수를 $(x, \tau, s)$로 쓸 때, $s$를 고정하고 얻는 $(x, \tau)$에 대한 일계와 이계의 편도함수가 모두 $\Omega \times I \times I$에서 있고 연속이며, 모든 $(x, \tau, s)$에서
   $$
   \begin{gathered}
   \partial_\tau\partial_\tau P = c^2\operatorname{lap} P + qP, \\
   P(x, 0, s) = 0
   \end{gathered}
   $$
   이라 하자. $h(x, s) = \partial_\tau P(x, 0, s)$라 하고 $w(x, t) = \int_0^t P(x, t - s, s)\,ds$라 하자.
   - (i) $w$는 $\Omega \times I$에서 $\partial_t\partial_tw = c^2\operatorname{lap} w + qw + h$의 해이고 초깃값은 $0$, $0$이다. $\Omega \times I$에서
     $$
     \begin{aligned}
     &\partial_tw(x, t) \\
     &\ = \int_0^t \partial_\tau P(x, t - s, s)\,ds, \\
     &\partial_jw(x, t) \\
     &\ = \int_0^t \partial_jP(x, t - s, s)\,ds
     \end{aligned}
     $$
     이다.
   - (ii) (경계의 값) $\Omega \subseteq X \subseteq \mathbb{R}^n$이고 $P$가 $X \times I \times I$의 연속함수로 넓혀지며 $x \in X - \Omega$이면 넓힌 값 $P(x, \tau, s)$가 모두 $0$이라 하자. 그러면 $w$도 같은 식으로 $X \times I$의 연속함수로 넓혀지고, $x \in X - \Omega$에서 $w(x, t) = 0$이다.
4. (**시각의 방향과 영향**) $w$는 (1)의 것이다.
   - (i) $h^-(x, t) = h(x, -t)$의 (1)의 해는 $w(x, -t)$이다($-t \in I$인 $t$ 전체의 구간에서).
   - (ii) $(x, t) \in \mathbb{R}^n \times I$이고, $0$과 $t$ 사이의 모든 $s$와 $\lVert y - x \rVert \le c|t - s|$인 모든 $y$에서 $h(y, s) = 0$이면 $w(x, t) = 0$이다.
:::

:::english
Let $n$ be a natural number, $c > 0$, and let $I$ be an interval with at least two points containing $0$. Time derivatives at end points of $I$ are one-sided. Let $m$ be the natural number with $\frac{n}{2} < m \le \frac{n}{2} + 1$. In (1), (2) and (4), $h : \mathbb{R}^n \times I \to \mathbb{R}$ is continuous and all its partial derivatives of order at most $m$ in the coordinates of $x$ exist and are continuous on $\mathbb{R}^n \times I$; no differentiability in $t$ is assumed.

1. (**Duhamel's principle**) For each $s \in I$ there is exactly one solution of the wave equation on $\mathbb{R}^n \times \mathbb{R}$ with initial data $0$, $h(\cdot, s)$; let $P(x, \tau, s)$ be its value at $(x, \tau)$. Then $P$ is continuous on $\mathbb{R}^n \times \mathbb{R} \times I$, and $w(x, t) = \int_0^t P(x, t - s, s)\,ds$ is the only solution on $\mathbb{R}^n \times I$ of $\partial_t\partial_tw = c^2\operatorname{lap} w + h$ with initial data $0$, $0$.
2. (**Initial data and forcing**) If $f$ is $m + 1$ times and $g$ is $m$ times continuously differentiable and $v$ is the solution of the wave equation with initial data $f$, $g$, then $v + w$ is the only solution with initial data $f$, $g$ and forcing $h$.
3. (**A form for other problems**) Let $\Omega \subseteq \mathbb{R}^n$ be open and nonempty, $q$ real, and $P : \Omega \times I \times I \to \mathbb{R}$ continuous in $(x, \tau, s)$. Suppose all first and second partial derivatives of $P$ with respect to $(x, \tau)$ exist and are continuous on $\Omega \times I \times I$, $\partial_\tau\partial_\tau P = c^2\operatorname{lap} P + qP$ and $P(x, 0, s) = 0$. Put $h(x, s) = \partial_\tau P(x, 0, s)$ and $w(x, t) = \int_0^t P(x, t - s, s)\,ds$. (i) $w$ is a solution of $\partial_t\partial_tw = c^2\operatorname{lap} w + qw + h$ on $\Omega \times I$ with initial data $0$, $0$, and $\partial_tw = \int_0^t \partial_\tau P(x, t - s, s)\,ds$, $\partial_jw = \int_0^t \partial_jP(x, t - s, s)\,ds$. (ii) If $\Omega \subseteq X \subseteq \mathbb{R}^n$ and $P$ extends continuously to $X \times I \times I$ with value $0$ for $x \in X - \Omega$, then $w$ extends by the same formula to a continuous function on $X \times I$ which vanishes for $x \in X - \Omega$.
4. (**Direction of time, and influence**) Let $w$ be as in (1). (i) The solution in (1) for $h^-(x, t) = h(x, -t)$ is $w(x, -t)$. (ii) If $h(y, s) = 0$ for all $s$ between $0$ and $t$ and all $y$ with $\lVert y - x \rVert \le c|t - s|$, then $w(x, t) = 0$.
:::

## 직관

가만히 있는 공기를 시각 $s$에 아주 짧은 시간 $\Delta s$ 동안 힘 $h$로 밀어 봅시다. 그 짧은 사이에 공기는 거의 움직이지 못하지만 속도는 $h\,\Delta s$만큼 생깁니다. 힘을 거둔 뒤에는 처음 모양이 $0$이고 처음 속도가 $h(\cdot, s)\,\Delta s$인 파동이 혼자 퍼져 나갑니다. 시각 $t$에는 출발한 지 $t - s$만큼 지났으므로 그 값은 $P(x, t - s, s)\,\Delta s$입니다.

힘이 계속 작용하면 순간마다 이런 파동이 하나씩 생깁니다. 방정식이 선형이므로 모두 더하면 됩니다. 그 합이 $\int_0^t P(x, t - s, s)\,ds$입니다.

열방정식에서는 외력이 순간마다 처음 온도를 더해 주었습니다. 파동방정식은 시각에 대하여 이계이므로 외력이 더해 주는 것은 모양이 아니라 속도입니다. 그래서 $P$의 처음 모양은 $0$이고 처음 속도가 $h$입니다.

## 증명

:::idea
$w$를 $t$로 한 번 미분하면 끝점에서 $P(x, 0, t) = 0$이 나오고, 한 번 더 미분하면 끝점에서 $\partial_\tau P(x, 0, t) = h(x, t)$가 나온다. 그래서 (3)을 먼저 증명한다. (1)은 해의 공식에서 $P$의 편도함수가 $s$까지 넣어 연속이라는 것을 확인하면 (3)에서 나온다.
:::

:::hint
[[derivative-of-duhamel-integral|뒤아멜 적분의 미분]]의 (2)를 $P$에 한 번, $\partial_\tau P$에 한 번 쓴다.
:::

:::hint
홀수 차원에서 $P$는 $\tau^{j+1}$과, $h$를 $x$로 $j$번 미분한 것의 구면 평균을 곱해 더한 것이다. $j$는 $m - 2$ 이하이므로 두 번 더 미분해도 된다.
:::

:::proof
**3의 증명.** (i) $P$와 그 편도함수들은 모두 $\Omega \times I \times I$에서 연속이므로 [[derivative-of-duhamel-integral|뒤아멜 적분의 미분]]을 $X = \Omega$로 쓸 수 있다. 그 항목의 (2)와 $P(x, 0, t) = 0$에 의해
$$
\partial_tw(x, t) = \int_0^t \partial_\tau P(x, t - s, s)\,ds
$$
이고, 같은 (2)를 $\partial_\tau P$에 쓰면
$$
\begin{aligned}
&\partial_t\partial_tw(x, t) = h(x, t) \\
&\quad + \int_0^t \partial_\tau\partial_\tau P(x, t - s, s)\,ds
\end{aligned}
$$
이다. $x$의 $j$번째 좌표만 움직이는 열린구간을 $X$로 삼아 그 항목의 (3)을 쓰면 $\partial_jw = \int_0^t \partial_jP(x, t - s, s)\,ds$이고, 이것을 $\partial_iP$와 $\partial_\tau P$에 다시 쓰면
$$
\begin{aligned}
\partial_j\partial_iw &= \int_0^t \partial_j\partial_iP(x, t - s, s)\,ds, \\
\partial_j\partial_tw &= \int_0^t \partial_j\partial_\tau P(x, t - s, s)\,ds
\end{aligned}
$$
이다. 모든 $x \in \Omega$에서 $P(x, 0, s) = 0$이므로 $\partial_jP(x, 0, s) = 0$이고, (2)를 $\partial_jP$에 쓰면 $\partial_t\partial_jw = \int_0^t \partial_\tau\partial_jP(x, t - s, s)\,ds$이다. 이 적분들은 그 항목의 (1)에 의해, $h$는 가정에 의해 $\Omega \times I$에서 연속이다. 따라서 $w$는 $\Omega \times I$에서 연속이고 $\Omega \times I^\circ$에서 두 번 연속미분가능하며, 일계 편도함수는 $\Omega \times I$까지 연속이다. 적분 안에서 $\partial_\tau\partial_\tau P = c^2\operatorname{lap} P + qP$를 쓰면 방정식이 나온다. $t = 0$에서 $w$와 $\partial_tw$의 적분은 $0$이다.

(ii) 넓힌 $P$에 그 항목의 (1)을 쓰면 $w$의 식은 $X \times I$에서 연속인 함수를 정한다. $x \in X - \Omega$이면 피적분함수가 $0$이다.

**1의 증명.** $s$를 고정하면 $h(\cdot, s)$는 $m$번 연속미분가능하다. $n \ge 2$이면 $m = k + 1$이므로 [[wave-equation-in-odd-dimensions|홀수 차원의 파동방정식]]의 (2)와 [[wave-equation-in-even-dimensions|짝수 차원의 파동방정식]]의 (2)에 의해, $n = 1$이면 $m = 1$이므로 [[dalembert-formula|달랑베르 공식]]의 (1)의 (i)에 의해 $P(\cdot, \cdot, s)$가 정확히 하나 있다. 이것은 파동방정식의 해이고 $P(x, 0, s) = 0$, $\partial_\tau P(x, 0, s) = h(x, s)$이다. 따라서 $P$와, $P$의 $(x, \tau)$에 대한 이계 이하의 편도함수가 $(x, \tau, s) \in \mathbb{R}^n \times \mathbb{R} \times I$에 대하여 연속이라는 것만 보이면, $P$를 $\mathbb{R}^n \times I \times I$로 제한해 $q = 0$으로 쓴 (3)에서 $w$가 적은 해라는 것이 나온다. 하나뿐인 것은 [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (2)이다.

*$n = 2k + 1 \ge 3$일 때.* 홀수 차원의 파동방정식의 (5)에서 $f = 0$으로 두면
$$
\begin{aligned}
&b_k\,P(x, \tau, s) \\
&\ = \sum_{j=0}^{k-1} \beta_{k,j}c^j\tau^{j+1}H_j, \\
&H_j(x, \tau, s) \\
&\ = \mathsf{m}\bigl(h_{\omega}^{(j)}(x + c\tau\omega, s)\bigr)
\end{aligned} \quad (\dagger)
$$
이다. $h_{\omega}^{(j)}(y, s)$는 $y$에서 $\omega$ 방향으로 $j$번 미분한 것이고, $h$의 $x$에 대한 $j$계 편도함수에 $\omega$의 좌표의 곱을 곱해 더한 것이다. $j \le k - 1 = m - 2$이므로 $h_{\omega}^{(j)}(x + c\tau\omega, s)$의 $(x, \tau)$에 대한 이계 이하의 편도함수는 $h$의 $x$에 대한 $m$계 이하의 편도함수로 적히고 $(x, \tau, s, \omega)$에 대하여 연속이다. [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (5)의 (iii)에 의해 $H_j$의 $(x, \tau)$에 대한 이계 이하의 편도함수는 그것들의 평균이고, 같은 (5)의 (i)에 의해 이 평균은 $(x, \tau, s)$에 대하여 연속이다. $(\dagger)$에 의해 $P$도 그렇다.

*$n = 2k$일 때.* $h^{\uparrow}(x \frown y, s) = h(x, s)$는 공간의 차원이 $n + 1 = 2k + 1$일 때의 가정을 같은 $m$으로 만족한다. 그 $P$를 $P^{\uparrow}$라 하면 [[method-of-descent|내려오는 방법]]의 (1)과 유일성에 의해 $P(x, \tau, s) = P^{\uparrow}(x \frown 0, \tau, s)$이므로, 앞의 경우에서 나온다.

*$n = 1$일 때.* 달랑베르 식에서 $r = x + c\tau\sigma$로 [[change-of-variables|치환]]하면
$$
\begin{aligned}
&P(x, \tau, s) = \frac{1}{2c}\int_{x-c\tau}^{x+c\tau} h(r, s)\,dr \\
&\quad = \frac{\tau}{2}\int_{-1}^{1} h(x + c\tau\sigma, s)\,d\sigma
\end{aligned}
$$
이다. 평균의 (7)을 세 차원에서 쓰면 둘째 줄은 $\omega \in \mathbb{S}^2$에 대한 평균 $\tau\,\mathsf{m}\bigl(h(x + c\tau\omega_1, s)\bigr)$이고, (5)의 (i)에 의해 $(x, \tau, s)$에 대하여 연속이다. 일계 편도함수는 달랑베르 공식의 (1)의 (ii)에 의해
$$
\begin{aligned}
\partial_xP &= \tfrac{1}{2c}\bigl(h(x + c\tau, s) \\
&\qquad - h(x - c\tau, s)\bigr), \\
\partial_\tau P &= \tfrac12\bigl(h(x + c\tau, s) \\
&\qquad + h(x - c\tau, s)\bigr)
\end{aligned}
$$
이다. 이것과, 이것을 $x$, $\tau$로 한 번 더 미분한 것은 $h$와 $\partial_1h$로 적히므로 연속이다.

**2의 증명.** $v$는 $n$이 $3$ 이상인 홀수이면 홀수 차원의, 짝수이면 짝수 차원의 공식에 의해, $n = 1$이면 달랑베르 공식에 의해 있다. 여러 차원의 파동방정식의 (1)의 (i)과 (v)에 의해 $v + w$는 외력이 $h$인 해이고 초깃값은 $f$, $g$이다. 하나뿐인 것은 유한한 전파 속도와 유일성의 (2)이다.

**4의 증명.** (i) 여러 차원의 파동방정식의 (1)의 (ii)와 (v)에서 $\varepsilon = -1$로 두면 $w(x, -t)$는 외력이 $h^-$인 해이고 초깃값은 $0$, $0$이다. (1)의 유일성에 의해 이것이 $h^-$의 해이다.

(ii) $s$가 $0$과 $t$ 사이에 있고 $s \ne t$라 하자. $\tau = t - s$라 하면 $h(\cdot, s)$는 [[open-ball|닫힌 공]] $C(x, c|\tau|)$에서 $0$이다. $\tau > 0$이면 유한한 전파 속도와 유일성의 (1)을 $P(\cdot, \cdot, s)$와 영함수에 $p = x$, $t_0 = \tau$로 써서 $P(x, \tau, s) = 0$이다. $\tau < 0$이면 같은 것을 $P(x, -\tau, s)$에 쓴다. $s = t$이면 $P(x, 0, t) = 0$이다. 따라서 $w(x, t) = 0$이다.
:::

## 예시와 반례

:::example[자리에 따르지 않는 외력]
$h(x, t) = \cos t$라 합시다. 처음 속도가 상수 $\cos s$인 해는 $P(x, \tau, s) = \tau\cos s$이므로
$$
\begin{aligned}
w(x, t) &= \int_0^t (t - s)\cos s\,ds \\
&= 1 - \cos t
\end{aligned}
$$
입니다. $\partial_t\partial_tw = \cos t$이고 $\operatorname{lap} w = 0$이므로 맞습니다.
:::

:::example[파동을 따라가며 미는 외력]
$h(x, t) = \cos(x_1 - ct)$라 합시다. 처음 속도가 $\cos(x_1 - cs)$인 해는 $P(x, \tau, s) = \frac1c\sin(c\tau)\cos(x_1 - cs)$입니다. $\sin A\cos B = \frac12\bigl(\sin(A + B) + \sin(A - B)\bigr)$로 적분하면
$$
\begin{aligned}
&w(x, t) = -\frac{t}{2c}\sin(x_1 - ct) \\
&\quad + \frac{1}{2c^2}\sin(ct)\,\sin x_1
\end{aligned}
$$
입니다. 외력은 $1$을 넘지 않는데 $w$는 $t$에 비례해 커집니다. 외력이 파동과 같은 속력으로 따라가며 밀기 때문입니다.
:::

:::counterexample[외력을 처음 모양으로 넣으면]
열방정식처럼 $h(\cdot, s)$를 처음 모양으로 하고 처음 속도가 $0$인 해 $Q(x, \tau, s)$를 쓰면 틀립니다. $h = 1$이면 $Q = 1$이고 $\int_0^t Q\,ds = t$입니다. 이것은 $\partial_t\partial_tw = 1$을 만족하지 않습니다. 바른 답은 $P = \tau$에서 나오는 $\frac{t^2}{2}$입니다.
:::

:::counterexample[외력이 시각에 대하여 연속이 아니면]
$h(x, t)$가 $t < 1$에서 $0$, $t \ge 1$에서 $1$이라 합시다. 적분 $\int_0^t (t - s)h(x, s)\,ds$는 $t \le 1$에서 $0$, $t \ge 1$에서 $\frac12(t - 1)^2$입니다. 이 함수는 $t = 1$에서 두 번 미분가능하지 않으므로 우리 뜻의 해가 아닙니다. $h$의 연속을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(1)에서 $h$가 $t$에 대하여 미분가능하지 않아도 $w$가 $t$로 두 번 미분되는 까닭은 무엇입니까?]
$P(x, t - s, s)$에서 $t$는 흐른 시간 자리에만 들어갑니다. $t$로 미분하는 것은 $P$를 $\tau$로 미분하는 것이고, 그것은 $h$를 $x$로 미분한 것으로 적힙니다. $h$의 시각 자리는 적분 변수 $s$가 차지하며, 끝점에서 나오는 $h(x, t)$도 더 미분하지 않습니다.
:::

:::check[$\partial_t\partial_tw(x, 0)$의 값은 무엇입니까?]
$\partial_t\partial_tw(x, t) = h(x, t) + \int_0^t \partial_\tau\partial_\tau P(x, t - s, s)\,ds$이므로 $h(x, 0)$입니다. 정지해 있던 물체가 막 받기 시작한 가속도는 외력과 같습니다.
:::
