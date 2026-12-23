---
title: 비동차 파동방정식
title_en: The Inhomogeneous Wave Equation
aliases: [외력이 있는 파동방정식, 파동방정식의 뒤아멜 식, 비동차 파동방정식의 해, inhomogeneous wave equation, nonhomogeneous wave equation, wave equation with a source, Duhamel's formula for the wave equation]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L15"]
level: undergrad
summary: "외력 h 가 있는 파동방정식을 실수 전체에서 푼다. 정지 상태에서 출발한 해는 특성삼각형 위의 h 의 반복 적분을 2c 로 나눈 것이고, 여기에 달랑베르 식을 더하면 초기값 문제의 하나뿐인 해가 된다. h 와 그 x 에 대한 미분계수가 연속이면 충분하고, h 가 연속이기만 하면 이 식이 해가 아닐 수 있다."
requires: [interval, limit-of-a-function, continuous-function, derivative, derivative-rules, chain-rule, absolute-value, continuously-differentiable, fundamental-theorem-of-calculus-second-form, oriented-integral, change-of-variables, linearity-of-the-integral, metric-space-examples, continuous-map, euclidean-metric-on-rn, rn-identifications-and-concatenation, partial-derivative, second-partial-derivatives, partial-differential-equation, partial-derivatives-of-improper-parameter-integrals, derivative-of-duhamel-integral, general-solution-of-the-wave-equation, dalembert-formula, cosine-and-sine, derivatives-of-cosine-and-sine, trigonometric-addition-formulas]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in One-Dimension 장, Non-Homogeneous Wave Equation 절, wave_equ.tex:390–599; Wave Equation in Rⁿ 장, Nonhomogeneous Wave Equations 절, Duhamel's Principle, wave_equ_Rn.tex:1127–1224"
    checked: original
    note: "첫째 자리는 특성삼각형에서 그린의 공식을 써서 해의 식을 짐작한 뒤 그 식을 직접 미분해 해라는 것을 확인한다. F, f, g 가 충분히 미분가능하다고 가정하고 t > 0 에서 적는다. ∂²u₂/∂t² 의 식(507행)의 첫 항이 F(x, s) 로 적혀 있는데, s 는 적분 변수이므로 F(x, t) 여야 한다. 이어지는 예(529–559행)는 c = 2 이고 힘이 eˣ + sin t 인 문제를 식으로 풀고, 그다음 비고(561–599행)는 시간에 따라 변하지 않는 특수해 −eˣ/4 등을 뺀 나머지를 동차 문제로 푼다. 확인 질문 'h(x, t) = −c²φ″(x) 이고 φ 가 세 번 미분가능하며 φ‴ 이 연속이면 정지 상태에서 출발한 해는 무엇인가?'의 풀이가 이 방법이다. 둘째 자리는 시작 시각이 s 인 동차 문제의 해 v(x, t, s) 로 u(x, t) = ∫₀ᵗ v(x, t − s, s) ds 를 만든다. 이 항목의 증명은 둘째 길을 n = 1 에서 따르고, 적분을 미분하는 데에 뒤아멜 적분의 미분을 쓴다. 출처의 가정은 n = 1 일 때 외력이 ℝ × ℝ 에서 C¹ 이라는 것이고, 이 항목은 x 에 대한 미분계수의 연속만 가정한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$c$는 양의 실수이고 $I$는 점을 둘 이상 갖고 $0$을 원소로 갖는 [[interval|구간]]이다. 예를 들어 $\mathbb{R}$이나 $\{t : 0 \le t\}$이다. $I$의 안쪽 점, 곧 $\alpha < t < \beta$인 $\alpha, \beta \in I$가 있는 $t$ 전체의 집합을 $I^\circ$라 하고
$$
\begin{aligned}
E &= \{(x, t) \in \mathbb{R}^2 : t \in I\}, \\
G &= \{(x, t) \in \mathbb{R}^2 : t \in I^\circ\}
\end{aligned}
$$
라 하자. $G$는 $\mathbb{R}^2$의 열린집합이다. 방정식
$$
\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u + h
$$
의 $G$에서의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 (5)의 (ii)의 것이다. 곧 $G$에서 두 번 연속미분가능하고 방정식을 만족하는 함수이다. $\int_\alpha^\beta$는 [[oriented-integral|방향 있는 적분]]이므로 $t < 0$이어도 된다.

$h : E \to \mathbb{R}$에 대하여 다음을 가정한다. $h$는 연속이고, 모든 $s \in I$에서 $y$에서의 값이 $h(y, s)$인 함수 $\mathbb{R} \to \mathbb{R}$는 미분가능하며, 그 $y$에서의 미분계수를 $h_1(y, s)$라 할 때 $h_1 : E \to \mathbb{R}$는 연속이다. ($G$에서는 $h_1 = \partial_1 h$이다.) $(x, t) \in E$에 대하여
$$
\begin{aligned}
&w(x, t) = \frac{1}{2c} \\
&\ \cdot \int_0^t \biggl(\int_{x - c(t - s)}^{x + c(t - s)} h(y, s)\,dy\biggr)ds
\end{aligned}
$$
로 정한 함수를 $w : E \to \mathbb{R}$라 하자.

다음이 성립한다.

1. (**정지 상태에서 출발한 해**)
   - (i) $w$는 $E$에서 연속이고 모든 실수 $x$에서 $w(x, 0) = 0$이며, $G$에서 $\partial_2\partial_2 w = c^2\,\partial_1\partial_1 w + h$의 해이다.
   - (ii) $G$에서
     $$
     \begin{aligned}
     &\partial_1 w(x, t) \\
     &= \frac{1}{2c}\int_0^t \bigl(h(x + c(t - s), s) \\
     &\quad - h(x - c(t - s), s)\bigr)\,ds, \\
     &\partial_2 w(x, t) \\
     &= \frac{1}{2}\int_0^t \bigl(h(x + c(t - s), s) \\
     &\quad + h(x - c(t - s), s)\bigr)\,ds
     \end{aligned}
     $$
     이다. 오른쪽 식은 $E$에서 연속인 함수를 정하고 $t = 0$에서 값이 $0$이다.
2. (**초기값 문제**) $f : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능하고 $g : \mathbb{R} \to \mathbb{R}$가 연속미분가능하다고 하자. $E$에서 연속이고 $G$에서 $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u + h$의 해이며, 모든 실수 $x$에서
   $$
   \begin{aligned}
   u(x, 0) &= f(x), \\
   \lim_{\substack{t \to 0 \\ t \in I^\circ}} \partial_2 u(x, t) &= g(x)
   \end{aligned}
   $$
   인 함수 $u : E \to \mathbb{R}$가 정확히 하나 있다. 그것은 $f$, $g$의 달랑베르 식([[dalembert-formula|달랑베르 공식]])을 $E$로 제한한 것과 $w$의 합이다. $0 \in I^\circ$이면 둘째 조건은 $\partial_2 u(x, 0) = g(x)$와 같다.
3. (크기와 의존) $(x, t) \in E$이고 $M$이 $0$ 이상인 실수라 하자. $s$가 $0$과 $t$ 사이에 있고 $|y - x| \le c|t - s|$인 모든 $(y, s)$에서 $|h(y, s)| \le M$이면
   $$
   |w(x, t)| \le \frac{t^2}{2}\,M
   $$
   이다. 특히 그런 모든 $(y, s)$에서 $h(y, s) = 0$이면 $w(x, t) = 0$이다. 곧 $w(x, t)$는 꼭짓점이 $(x, t)$이고 밑변이 시각 $0$에 있는 삼각형 위의 $h$의 값만으로 정해진다.
:::

:::english
$c$ is a positive real number and $I$ is an interval with at least two points and $0 \in I$, such as $\mathbb{R}$ or $\{t : 0 \le t\}$. Let $I^\circ$ be the set of interior points of $I$, $E = \{(x, t) : t \in I\}$ and $G = \{(x, t) : t \in I^\circ\}$; $G$ is open. Solutions of $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u + h$ on $G$ are twice continuously differentiable functions on $G$ satisfying the equation. Integrals are oriented, so $t < 0$ is allowed.

Assume that $h : E \to \mathbb{R}$ is continuous, that for every $s \in I$ the function $y \in \mathbb{R}$ with value $h(y, s)$ is differentiable, and that its derivative $h_1(y, s)$ defines a continuous function $h_1 : E \to \mathbb{R}$. Put $w(x, t) = \frac{1}{2c}\int_0^t \bigl(\int_{x - c(t - s)}^{x + c(t - s)} h(y, s)\,dy\bigr)ds$ for $(x, t) \in E$.

1. (**The solution starting from rest**) (i) $w$ is continuous on $E$, $w(x, 0) = 0$ for all $x$, and $w$ is a solution of $\partial_2\partial_2 w = c^2\,\partial_1\partial_1 w + h$ on $G$. (ii) On $G$, $\partial_1 w(x, t) = \frac{1}{2c}\int_0^t \bigl(h(x + c(t - s), s) - h(x - c(t - s), s)\bigr)\,ds$ and $\partial_2 w(x, t) = \frac{1}{2}\int_0^t \bigl(h(x + c(t - s), s) + h(x - c(t - s), s)\bigr)\,ds$. The right-hand sides define continuous functions on $E$ that vanish at $t = 0$.
2. (**Initial value problem**) Let $f : \mathbb{R} \to \mathbb{R}$ be twice continuously differentiable and $g : \mathbb{R} \to \mathbb{R}$ continuously differentiable. There is exactly one function $u : E \to \mathbb{R}$ that is continuous on $E$, is a solution of $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u + h$ on $G$, and satisfies $u(x, 0) = f(x)$ and $\lim \partial_2 u(x, t) = g(x)$ as $t \to 0$ within $I^\circ$, for all real $x$. It is the sum of the restriction to $E$ of the d'Alembert expression of $f$, $g$ and $w$. If $0 \in I^\circ$, the second condition is the same as $\partial_2 u(x, 0) = g(x)$.
3. (Size and dependence) Let $(x, t) \in E$ and $M \ge 0$. If $|h(y, s)| \le M$ for all $(y, s)$ with $s$ between $0$ and $t$ and $|y - x| \le c|t - s|$, then $|w(x, t)| \le \frac{t^2}{2}M$. In particular, if $h(y, s) = 0$ for all such $(y, s)$, then $w(x, t) = 0$; that is, $w(x, t)$ is determined by the values of $h$ on the triangle with vertex $(x, t)$ and base at time $0$.
:::

## 직관

$h(y, s)$는 시각 $s$에 자리 $y$에서 줄을 미는 힘(을 줄의 밀도로 나눈 것)입니다. 아주 짧은 시간 $ds$ 동안 힘을 주면 줄의 모양은 거의 그대로이고 속도만 $h(\cdot, s)\,ds$만큼 바뀝니다. 그 뒤로는 힘이 없는 파동입니다. 처음 모양이 $0$이고 처음 속도가 $h(\cdot, s)$인 파동이 시간 $\tau = t - s$ 동안 만드는 높이는 달랑베르 공식에 의해
$$
\frac{1}{2c}\int_{x - c\tau}^{x + c\tau} h(y, s)\,dy
$$
입니다. 이 높이들을 $s$에 대하여 모두 더한 것이 $w$입니다.

(3)의 삼각형은 자리 $x$, 시각 $t$에 닿을 수 있는 힘을 모은 곳입니다. 시각 $s$에 준 힘의 소식은 $c(t - s)$까지 가므로, 시각 $s$에는 $x$에서 $c(t - s)$ 안쪽에 준 힘만 닿습니다. 삼각형의 넓이가 $ct^2$이고 앞에 $\frac{1}{2c}$가 있으므로 크기가 $M$ 이하인 힘이 만드는 높이는 $\frac{t^2}{2}M$ 이하입니다.

$h$의 $x$에 대한 미분계수가 연속이라는 가정은 이계 편도함수를 구할 때 쓰입니다. 일계 편도함수까지는 $h$가 연속이기만 하면 됩니다. 이 가정을 빼면 아래 반례처럼 $w$가 두 번 미분가능하지 않을 수 있습니다.

## 증명

:::idea
$w$는 $P(x, \tau, s) = \frac{1}{2c}\int_{x - c\tau}^{x + c\tau} h(y, s)\,dy$의 뒤아멜 적분입니다. 뒤아멜 적분의 미분을 $P$에 한 번 쓰고, 얻은 일계 편도함수가 다시 뒤아멜 적분이므로 한 번 더 씁니다. 유일성은 두 해의 차가 동차 방정식의 해라는 것에서 나옵니다.
:::

:::hint
$P(x, 0, s) = 0$이므로 첫 번째 미분에서는 적분 밖의 항이 없습니다. 두 번째 미분에서 적분 밖의 항이 $h(x, t)$가 됩니다.
:::

:::proof
**1의 증명.** $x \in \mathbb{R}$, $\tau, s \in I$에 대하여
$$
\begin{aligned}
P(x, \tau, s) &= \frac{1}{2c}\int_{x - c\tau}^{x + c\tau} h(y, s)\,dy, \\
Q(x, \tau, s) &= \tfrac{1}{2c}\bigl(h(x + c\tau, s) \\
&\qquad - h(x - c\tau, s)\bigr), \\
D(x, \tau, s) &= \tfrac{1}{2}\bigl(h(x + c\tau, s) \\
&\qquad + h(x - c\tau, s)\bigr)
\end{aligned}
$$
라 하자. $Q$와 $D$는 연속함수의 합성으로 된 식이므로 $\mathbb{R} \times I \times I$에서 연속이다. $\tau \ne 0$이면 $y = x + c\tau\theta$로 치환해([[change-of-variables|치환적분]]의 (3))
$$
\begin{aligned}
&P(x, \tau, s) \\
&\quad = \frac{\tau}{2}\int_{-1}^{1} h(x + c\tau\theta, s)\,d\theta
\end{aligned}
$$
를 얻고, $\tau = 0$이면 양쪽이 $0$이다. $((x, \tau, s), \theta)$에서의 값이 $h(x + c\tau\theta, s)$인 함수는 연속이므로 $P$는 연속이다([[partial-derivatives-of-improper-parameter-integrals|이상적분으로 정한 함수의 편도함수]]의 (2)).

$s$를 고정하고 $\Gamma(z) = \int_0^z h(y, s)\,dy$로 두면 $\Gamma'(z) = h(z, s)$이고 $P(x, \tau, s) = \frac{1}{2c}(\Gamma(x + c\tau) - \Gamma(x - c\tau))$이다([[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 둘째 꼴]]의 (1), (4)). [[chain-rule|연쇄법칙]]에 의해 $P$의 $x$에 대한 미분계수는 $Q$이고 $\tau$에 대한 미분계수는 $D$이다. 같은 방법으로 $Q$와 $D$의 미분계수는 다음과 같다.
$$
\begin{aligned}
R(x, \tau, s) &= \tfrac{1}{2c}\bigl(h_1(x + c\tau, s) \\
&\qquad - h_1(x - c\tau, s)\bigr), \\
S(x, \tau, s) &= \tfrac{1}{2}\bigl(h_1(x + c\tau, s) \\
&\qquad + h_1(x - c\tau, s)\bigr)
\end{aligned}
$$
로 두면, $x$에 대한 미분계수는 $Q$가 $R$, $D$가 $S$이고, $\tau$에 대한 미분계수는 $Q$가 $S$, $D$가 $c^2R$이다. $R$과 $S$는 연속이다.

$w(x, t) = \int_0^t P(x, t - s, s)\,ds$이므로 $w$는 $P$의 뒤아멜 적분이다. [[derivative-of-duhamel-integral|뒤아멜 적분의 미분]]의 (4)를 $U = \mathbb{R}$로 두고 $P$에 쓴다. $w$는 $E$에서 연속이고 $w(x, 0) = 0$이며, $P(x, 0, t) = 0$이므로 $G$에서
$$
\begin{aligned}
\partial_1 w(x, t) &= \int_0^t Q(x, t - s, s)\,ds, \\
\partial_2 w(x, t) &= \int_0^t D(x, t - s, s)\,ds
\end{aligned}
$$
이다. 이것이 (ii)의 식이다. 두 오른쪽은 $Q$와 $D$의 뒤아멜 적분이므로 $E$에서 연속이고 $t = 0$에서 $0$이다. 같은 (4)를 $Q$와 $D$에 다시 쓴다. $Q(x, 0, t) = 0$이고 $D(x, 0, t) = h(x, t)$이므로 $G$에서
$$
\begin{aligned}
&\partial_1\partial_1 w(x, t) \\
&\quad = \int_0^t R(x, t - s, s)\,ds, \\
&\partial_2\partial_1 w(x, t) = \partial_1\partial_2 w(x, t) \\
&\quad = \int_0^t S(x, t - s, s)\,ds, \\
&\partial_2\partial_2 w(x, t) \\
&\quad = h(x, t) \\
&\qquad + \int_0^t c^2R(x, t - s, s)\,ds
\end{aligned}
$$
이고, 모두 $G$에서 연속이다. 따라서 $w$는 $G$에서 두 번 연속미분가능하고, 첫 식과 마지막 식에서 $\partial_2\partial_2 w = h + c^2\,\partial_1\partial_1 w$이다.

**2의 증명.** $f$, $g$의 달랑베르 식을 $z : \mathbb{R}^2 \to \mathbb{R}$라 하자. $z$는 $\mathbb{R}^2$에서 동차 방정식의 해이므로 $z + w$는 $E$에서 연속이고 $G$에서 비동차 방정식의 해이다([[partial-differential-equation|편미분방정식과 고전적 해]]의 (3)의 (ii)). $t = 0$에서의 값은 $f(x)$이다. $\partial_2 z$는 $\mathbb{R}^2$에서 연속이고 $\partial_2 w$는 $t = 0$에서 $0$인 $E$의 연속함수로 넓혀지므로 $t \in I^\circ$를 $0$으로 보낼 때 $\partial_2(z + w)(x, t)$의 극한은 $\partial_2 z(x, 0) = g(x)$이다.

$u$도 조건을 만족한다고 하자. $r = u - (z + w)$는 $E$에서 연속이고 $G$에서 동차 방정식의 해이며, $r(x, 0) = 0$이고 $t \in I^\circ$를 $0$으로 보낼 때 $\partial_2 r(x, t)$는 $0$으로 수렴한다. $I^\circ$는 공집합이 아닌 열린구간이므로, [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (4)에 의해 $G$에서 $r$과 같은 $\mathbb{R}^2$의 해 $\widehat{r}$이 있다. $E$의 점마다 $G$의 점이 얼마든지 가까이 있고 두 함수가 $E$에서 연속이므로 $E$에서 $r = \widehat{r}$이다. 따라서 $\widehat{r}(x, 0) = 0$이고, $\partial_2\widehat{r}$이 연속이므로 $\partial_2\widehat{r}(x, 0) = 0$이다. [[dalembert-formula|달랑베르 공식]]의 (1)에 의해 $\widehat{r} = 0$이고, $u = z + w$이다. $0 \in I^\circ$이면 $\partial_2 u$는 $(x, 0)$에서 연속이므로 마지막 문장이 성립한다.

**3의 증명.** $s$가 $0$과 $t$ 사이에 있으면 $y$가 $x - c(t - s)$와 $x + c(t - s)$ 사이에 있을 때 $|y - x| \le c|t - s|$이므로 $|P(x, t - s, s)| \le \frac{1}{2c}\cdot 2c|t - s| \cdot M = |t - s|\,M$이다([[oriented-integral|방향 있는 적분]]의 (3)). $t \ge 0$이면
$$
|w(x, t)| \le \int_0^t (t - s)M\,ds = \frac{t^2}{2}M
$$
이고, $t < 0$이면 $|w(x, t)| \le \int_t^0 (s - t)M\,ds = \frac{t^2}{2}M$이다. $M = 0$으로 두면 둘째 문장이다. 마지막 문장은 삼각형 위에서 값이 같은 두 $h$의 차에 둘째 문장을 쓴 것이다.
:::

## 예시와 반례

:::example[시간에 따라 변하지 않는 사인 모양의 힘]
$h(x, t) = \sin x$이면 $P(x, \tau, s) = \frac{1}{2c}\bigl(\cos(x - c\tau) - \cos(x + c\tau)\bigr) = \frac{1}{c}\sin x\sin(c\tau)$이므로
$$
\begin{aligned}
w(x, t) &= \frac{\sin x}{c}\int_0^t \sin(c(t - s))\,ds \\
&= \frac{1 - \cos(ct)}{c^2}\,\sin x
\end{aligned}
$$
입니다. $\partial_2\partial_2 w = \cos(ct)\sin x$이고 $c^2\,\partial_1\partial_1 w = -(1 - \cos(ct))\sin x$이므로 둘의 차는 $\sin x = h$입니다. 줄은 힘을 버티는 모양 $\frac{1}{c^2}\sin x$로 가서 멈추지 않고 그 모양을 가운데에 두고 오르내립니다.
:::

:::example[파동과 나란히 가는 힘]
$h(x, t) = 2c\sin(x - ct)$는 속도 $c$로 오른쪽으로 가는 힘이고 $|h| \le 2c$입니다. 정지 상태에서 출발한 해는
$$
\begin{aligned}
w(x, t) &= t\cos(x - ct) \\
&\quad - \frac{1}{c}\cos x\sin(ct)
\end{aligned}
$$
입니다. 둘째 항은 동차 방정식의 해이고, 첫 항을 $z = t\cos(x - ct)$라 하면 $\partial_2\partial_2 z = 2c\sin(x - ct) - c^2t\cos(x - ct)$, $c^2\,\partial_1\partial_1 z = -c^2t\cos(x - ct)$이므로 방정식이 성립합니다. $w(x, 0) = 0$이고 $\partial_2 w(x, 0) = \cos x - \cos x = 0$입니다. 힘은 유계인데 해는 유계가 아닙니다. 파동이 가는 곳마다 힘이 따라가며 같은 쪽으로 밀기 때문입니다. $w(ct, t) = t - \frac{1}{c}\cos(ct)\sin(ct)$이고 둘째 항의 크기는 $\frac{1}{2c}$ 이하이므로, 힘을 따라가며 본 높이는 시간과 $\frac{1}{2c}$ 안쪽으로만 다르게 커집니다.
:::

:::counterexample[연속이지만 x 에 대하여 미분가능하지 않은 힘]
$h(x, t) = |x - ct|$는 $\mathbb{R}^2$에서 연속이지만 $x = ct$에서 $x$에 대하여 미분가능하지 않습니다. $\Phi(z) = \frac{1}{2}z|z|$이면 $\Phi'(z) = |z|$이므로
$$
\begin{aligned}
&\int_{x - c(t - s)}^{x + c(t - s)} |y - cs|\,dy \\
&= \Phi(x + ct - 2cs) - \Phi(x - ct)
\end{aligned}
$$
이고, $s$로 적분하면 진술의 식은
$$
\begin{aligned}
w(x, t) &= \frac{1}{4c^2}\int_{x - ct}^{x + ct}\Phi(y)\,dy \\
&\quad - \frac{t}{2c}\,\Phi(x - ct)
\end{aligned}
$$
입니다. $t \ne 0$을 고정하고 $x$로 미분하면
$$
\begin{aligned}
&\partial_1 w(x, t) \\
&= \frac{\Phi(x + ct) - \Phi(x - ct)}{4c^2} \\
&\quad - \frac{t}{2c}\,|x - ct|
\end{aligned}
$$
입니다. $\Phi$는 미분가능하므로 첫 항은 $x = ct$에서 미분가능하지만 둘째 항은 그렇지 않습니다. 따라서 $\partial_1\partial_1 w(ct, t)$가 없고 $w$는 고전적 해가 아닙니다.
:::

## 확인 질문

:::check[h(x, t) = −c²φ″(x) 이고 φ 가 세 번 미분가능하며 φ‴ 이 연속이면 정지 상태에서 출발한 해는 무엇인가?]
$h$는 가정을 만족합니다($h_1 = -c^2\varphi'''$). $(x, t)$에서의 값이 $\varphi(x)$인 함수는 $t$에 대한 이계 편도함수가 $0$이고 $0 = c^2\varphi'' + h$이므로 비동차 방정식의 해이고, 처음 모양은 $\varphi$, 처음 속도는 $0$입니다. 여기에서 $\varphi$, $0$의 달랑베르 식을 빼면 정지 상태에서 출발한 해가 되고, (2)에 의해 그것이 $w$입니다.
$$
\begin{aligned}
w(x, t) &= \varphi(x) \\
&\quad - \tfrac{1}{2}\varphi(x + ct) \\
&\quad - \tfrac{1}{2}\varphi(x - ct)
\end{aligned}
$$
$\varphi(x) = \frac{1}{c^2}\sin x$로 두면 첫째 예시를 다시 얻습니다.
:::

:::check[(3) 의 부등식이 등식이 되는 h 가 있는가?]
있습니다. $h$가 상수 $M$이면 안쪽 적분은 $2c(t - s)M$이므로 $w(x, t) = \int_0^t (t - s)M\,ds = \frac{t^2}{2}M$입니다. 모든 곳을 같은 힘으로 밀면 줄은 휘지 않고 통째로 등가속도로 움직입니다.
:::
