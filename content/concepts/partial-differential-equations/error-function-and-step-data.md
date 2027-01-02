---
title: 오차함수와 계단 자료
title_en: The Error Function and Step Data
aliases: [오차함수, 여오차함수, erf, erfc, 계단 모양의 처음 온도, error function, complementary error function, step initial data]
kind: definition
field: partial-differential-equations
msc: ["35K05", "33B20"]
level: grad
summary: 오차함수 erf 와 여오차함수 erfc 를 정하고 표준정규 누적함수와의 관계, 꼬리의 어림을 보인다. ½erfc(−x/(2√t)) 는 처음 온도가 0 과 1 로 나뉜 직선의 온도이고, 유계인 해는 이것뿐이다. erfc(x/(2√t)) 는 처음에 0 이던 반직선의 끝을 1 로 데울 때의 온도이다.
requires: [similarity-method-for-the-heat-equation, heat-equation-in-n-variables, partial-differential-equation, standard-normal-density, standard-normal-cumulative-function, gaussian-integral, oriented-integral, improper-integral, properties-of-improper-integrals, fundamental-theorem-of-calculus-second-form, derivative-and-monotonicity, derivative-rules, chain-rule, limit-at-infinity, heat-kernel, initial-value-problem-for-the-heat-equation, tychonoff-uniqueness-theorem, continuous-on-compact-is-uniformly-continuous, heine-borel-in-rn, absolute-value, continuous-map, euclidean-metric-on-rn]
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "3.3.1절 Properties of the solution, 식 (3.43)–(3.47) (pp.275–276)"
    checked: original
    note: "출처는 erf 를 식 (3.44)로 정하고 홀함수라는 것과 ±∞ 에서의 극한을 적은 뒤, 계단 모양의 처음 자료에 맞는 해를 ½erfc((x − ½)/√(4αt)) 로 적는다. 계단의 방향이 이 항목과 반대이다. (2)의 어림, 처음 자료로의 수렴, (4)의 유일성, (5)와 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, One Dimensional Heat (Diffusion) Equation 소절, heat.tex:80–130"
    checked: original
    note: "출처는 x > 0 에서 1, x < 0 에서 0 인 처음 자료의 해 Q(x, t) = 1/2 + (1/√π)∫_0^{x/(2c√t)} e^{−r²} dr 를 구하고, x = 0 에서의 값을 1/2 로 적으며, 원점에 특이점이 있다고 말한다. (3)의 u 와 같은 대상이고 계단의 방향도 같다."
  - ref: jakobsen-introduction-to-pdes
    loc: "11.2.1절 The heat equation on a semi-infinite interval, 식 (697)–(702) (p.202)"
    checked: original
    note: "출처는 오차함수를 식 (698)로 정하고, 끝의 온도가 0 이고 처음 온도가 상수 u₀ 인 반직선의 해 u₀ erf(x/(2c√t)) 를 적는다. 이 항목의 (5)는 1 에서 이것을 뺀 꼴(c = 1, u₀ = 1)이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
**오차함수.** 실수 $z$에 대하여
$$
\begin{aligned}
\operatorname{erf} z &= \frac{2}{\sqrt{\pi}}\int_0^z e^{-s^2}\,ds, \\
\operatorname{erfc} z &= 1 - \operatorname{erf} z
\end{aligned}
$$
로 정하고 차례로 **오차함수**(error function), **여오차함수**(complementary error function)라 한다. 적분은 [[oriented-integral|방향 있는 적분]]이므로 $z$는 음수여도 된다.

다음이 성립한다. 열방정식의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 $n = 1$인 경우의 것이다.

1. (기본 성질) $\operatorname{erf}$는 미분가능하고 도함수는 $\frac{2}{\sqrt{\pi}}e^{-z^2}$이며, 순증가이고 $\operatorname{erf}(-z) = -\operatorname{erf} z$이다. $-1 < \operatorname{erf} z < 1$이고 $\operatorname{erf} z$는 $z \to \infty$이면 $1$로, $z \to -\infty$이면 $-1$로 수렴한다. 또
   $$
   \begin{aligned}
   \operatorname{erfc} z &= \frac{2}{\sqrt{\pi}}\int_z^\infty e^{-s^2}\,ds \\
   &= 2\bigl(1 - \Phi(\sqrt{2}\,z)\bigr), \\
   \operatorname{erfc}(-z) &= 2 - \operatorname{erfc} z
   \end{aligned}
   $$
   이다. $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]이다.
2. (**어림**) $z \ge 0$이면
   $$
   \operatorname{erfc} z \le e^{-z^2}, \quad \operatorname{erf} z \le \frac{2z}{\sqrt{\pi}}
   $$
   이다. $z > 0$이면
   $$
   \begin{aligned}
   \frac{e^{-z^2}}{z\sqrt{\pi}}\Bigl(1 - \frac{1}{2z^2}\Bigr) &< \operatorname{erfc} z \\
   &< \frac{e^{-z^2}}{z\sqrt{\pi}}
   \end{aligned}
   $$
   이다.
3. (**계단 자료의 해**) $t > 0$에서
   $$
   u(x, t) = \frac{1}{2}\operatorname{erfc}\Bigl(-\frac{x}{2\sqrt{t}}\Bigr)
   $$
   라 하자.
   - (i) $u$는 $\mathbb{R} \times (0, \infty)$에서 열방정식의 해이고 $0 < u < 1$이며 모든 $t > 0$에서 $u(0, t) = \frac{1}{2}$이다.
   - (ii) $\delta > 0$이면 $x \ge \delta$인 모든 $x$에서 $0 < 1 - u(x, t) \le \frac{1}{2}e^{-\delta^2/(4t)}$이고, $x \le -\delta$인 모든 $x$에서 $0 < u(x, t) \le \frac{1}{2}e^{-\delta^2/(4t)}$이다. 그래서 $x > 0$에서 $u(x, 0) = 1$, $x < 0$에서 $u(x, 0) = 0$으로 정하면 $u$는 $(0, 0)$을 뺀 $\mathbb{R} \times [0, \infty)$에서 연속이다.
   - (iii) $(0, 0)$에서 어떤 값을 주어도 그 점에서 연속이 되지 않는다.
   - (iv) $u(x, t) = \int_0^\infty \mathsf{K}_{4\pi t}(x - y)\,dy$이다. $\mathsf{K}_{4\pi t}$는 [[heat-kernel|열핵]]의 것이다.
4. (**유계인 해는 하나뿐이다**) $T > 0$이고 $w$가 $(0, 0)$을 뺀 $\mathbb{R} \times [0, T]$에서 연속이고 유계이며 $0 < t < T$에서 열방정식의 해라 하자. 모든 $x \ne 0$에서 $w(x, 0) = 0$이면 $w = 0$이다. 따라서 $(0, 0)$을 뺀 $\mathbb{R} \times [0, T]$에서 연속이고 유계이며 $0 < t < T$에서 열방정식의 해이고, 처음 값이 $x > 0$에서 $1$, $x < 0$에서 $0$인 함수는 (3)의 $u$뿐이다.
5. (**끝을 데운 반직선**) $x \ge 0$, $t > 0$에서 $v(x, t) = \operatorname{erfc}\bigl(x/(2\sqrt{t})\bigr)$라 하자. $v$는 $x > 0$, $t > 0$에서 열방정식의 해이고 $0 < v \le 1$이며, 모든 $t > 0$에서 $v(0, t) = 1$이고, $\delta > 0$이면 $x \ge \delta$인 모든 $x$에서 $v(x, t) \le e^{-\delta^2/(4t)}$이다. $x = 0$에서의 오른쪽 미분계수는
   $$
   \partial_1v(0, t) = -\frac{1}{\sqrt{\pi t}}
   $$
   이다.
:::

:::english
**The error function.** For a real number $z$ put $\operatorname{erf} z = \frac{2}{\sqrt{\pi}}\int_0^z e^{-s^2}\,ds$ and $\operatorname{erfc} z = 1 - \operatorname{erf} z$. These are called the **error function** and the **complementary error function**. The integral is an oriented integral, so $z$ may be negative.

The following hold. Solutions of the heat equation are those of the case $n = 1$ of the entry on the heat equation in $n$ space variables.

1. (Basic properties) $\operatorname{erf}$ is differentiable with derivative $\frac{2}{\sqrt{\pi}}e^{-z^2}$, it is strictly increasing, and $\operatorname{erf}(-z) = -\operatorname{erf} z$. We have $-1 < \operatorname{erf} z < 1$, and $\operatorname{erf} z$ converges to $1$ as $z \to \infty$ and to $-1$ as $z \to -\infty$. Moreover $\operatorname{erfc} z = \frac{2}{\sqrt{\pi}}\int_z^\infty e^{-s^2}\,ds = 2\bigl(1 - \Phi(\sqrt{2}\,z)\bigr)$ and $\operatorname{erfc}(-z) = 2 - \operatorname{erfc} z$, where $\Phi$ is the standard normal cumulative function.
2. (Bounds) For $z \ge 0$ we have $\operatorname{erfc} z \le e^{-z^2}$ and $\operatorname{erf} z \le \frac{2z}{\sqrt{\pi}}$. For $z > 0$ we have $\frac{e^{-z^2}}{z\sqrt{\pi}}\bigl(1 - \frac{1}{2z^2}\bigr) < \operatorname{erfc} z < \frac{e^{-z^2}}{z\sqrt{\pi}}$.
3. (The solution for step data) For $t > 0$ let $u(x, t) = \frac{1}{2}\operatorname{erfc}\bigl(-\frac{x}{2\sqrt{t}}\bigr)$.
   - (i) $u$ solves the heat equation on $\mathbb{R} \times (0, \infty)$, $0 < u < 1$, and $u(0, t) = \frac{1}{2}$ for all $t > 0$.
   - (ii) If $\delta > 0$, then $0 < 1 - u(x, t) \le \frac{1}{2}e^{-\delta^2/(4t)}$ for all $x \ge \delta$ and $0 < u(x, t) \le \frac{1}{2}e^{-\delta^2/(4t)}$ for all $x \le -\delta$. So if we put $u(x, 0) = 1$ for $x > 0$ and $u(x, 0) = 0$ for $x < 0$, then $u$ is continuous on $\mathbb{R} \times [0, \infty)$ with $(0, 0)$ removed.
   - (iii) No value at $(0, 0)$ makes $u$ continuous at that point.
   - (iv) $u(x, t) = \int_0^\infty \mathsf{K}_{4\pi t}(x - y)\,dy$, where $\mathsf{K}_{4\pi t}$ is the heat kernel.
4. (There is only one bounded solution) Let $T > 0$ and let $w$ be continuous and bounded on $\mathbb{R} \times [0, T]$ with $(0, 0)$ removed and a solution of the heat equation for $0 < t < T$. If $w(x, 0) = 0$ for all $x \ne 0$, then $w = 0$. Hence the function $u$ of (3) is the only function that is continuous and bounded on $\mathbb{R} \times [0, T]$ with $(0, 0)$ removed, solves the heat equation for $0 < t < T$, and has initial values $1$ for $x > 0$ and $0$ for $x < 0$.
5. (A half-line heated at its end) For $x \ge 0$, $t > 0$ let $v(x, t) = \operatorname{erfc}\bigl(x/(2\sqrt{t})\bigr)$. Then $v$ solves the heat equation for $x > 0$, $t > 0$, $0 < v \le 1$, $v(0, t) = 1$ for all $t > 0$, and if $\delta > 0$ then $v(x, t) \le e^{-\delta^2/(4t)}$ for all $x \ge \delta$. The right derivative at $x = 0$ is $\partial_1v(0, t) = -\frac{1}{\sqrt{\pi t}}$.
:::

## 직관

왼쪽 반은 $0$, 오른쪽 반은 $1$인 온도에서 시작하면 경계는 곧바로 뭉개집니다. 뭉개진 부분의 너비는 $\sqrt{t}$에 비례하고, 모양은 늘 같은 $S$자 곡선을 옆으로 늘인 것입니다. 그 곡선이 오차함수입니다. 정규분포의 누적함수와 같은 곡선인 까닭은, 시각 $t$의 온도 $u(x, t)$가 $x$에서 출발해 퍼진 열핵의 무게 가운데 오른쪽 반에 놓인 몫이기 때문입니다((3)의 (iv)).

가운데 점의 온도는 처음부터 끝까지 두 온도의 평균입니다. 원점으로 다가가는 길을 $x = 2z\sqrt{t}$로 잡으면 그 길에서 온도는 $\frac{1}{2}\operatorname{erfc}(-z)$로 일정합니다. 길마다 값이 달라서 원점에서는 연속일 수 없습니다.

(2)의 어림은 멀리 있는 점이 얼마나 늦게 알아차리는지를 말합니다. 거리 $\delta$에서 온도는 $t$가 $\delta^2$보다 훨씬 작은 동안 $e^{-\delta^2/(4t)}$ 이하입니다. $0$은 아니지만 재기 어려울 만큼 작습니다.

:::figure{name="error-function-and-step-data" alt="왼쪽은 0, 오른쪽은 1인 처음 온도와 시각 0.1의 S자 온도 곡선. 아래는 x–t 평면에서 원점으로 들어가는 포물선 길과 그 위의 점이고, 이 점의 온도가 위 곡선에 표시되어 있다."}
(3)의 $u$입니다. 시각 $t$를 바꾸면 $S$자 곡선이 옆으로 늘거나 줄지만 $x = 0$에서의 값은 늘 $\frac{1}{2}$입니다. 아래의 길 $x = 2z\sqrt{t}$를 따라 $t$를 줄이면 점은 원점으로 가는데 온도는 $\frac{1}{2}\operatorname{erfc}(-z)$ 그대로입니다. $z$를 바꾸면 그 값이 달라집니다.
:::

## 증명

:::idea
계단 자료의 해는 닮음해의 방법에서 $\alpha = 0$인 경우이다. 유일성은 $t = 0$에서 바로 견주지 않고 아주 작은 시각 $\tau$에서 시작해 견준다. 그 시각에 $w$가 작지 않을 수 있는 곳은 원점 가까이와 아주 먼 곳뿐이고, 좁은 곳에 있는 유계인 열은 곧 흩어진다.
:::

:::hint
$w$의 크기가 $M$ 이하라는 것만 알 때, 너비 $4\delta$인 구간에 있는 높이 $M$의 온도가 시각 $s$ 뒤에 남기는 온도는 얼마 이하인가?
:::

:::proof
**1의 증명.** 도함수는 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]에서 나오고 양수이므로 $\operatorname{erf}$는 순증가이다([[derivative-and-monotonicity|도함수와 증가·감소]]). $\operatorname{erf}(-z) + \operatorname{erf} z$는 도함수가 $0$이고 $z = 0$에서 $0$이므로 늘 $0$이다. $\operatorname{erf} z$와 $2\Phi(\sqrt{2}z) - 1$은 $z = 0$에서 모두 $0$이고 도함수가
$$
2\sqrt{2}\cdot\frac{1}{\sqrt{2\pi}}e^{-z^2} = \frac{2}{\sqrt{\pi}}e^{-z^2}
$$
로 같으므로 같은 함수이다. 표준정규 누적함수의 (5)에서 값의 범위와 극한이 나오고 $\operatorname{erfc} z = 2 - 2\Phi(\sqrt{2}z)$이다. [[gaussian-integral|가우스 적분]]의 (4)에 의해 $\frac{2}{\sqrt{\pi}}\int_0^\infty e^{-s^2}\,ds = 1$이므로 $\operatorname{erfc} z$는 꼬리의 적분이다. 마지막 등식은 $\operatorname{erf}$가 홀함수라는 것이다.

**2의 증명.** $e^{-s^2} \le 1$이므로 $\operatorname{erf} z \le 2z/\sqrt{\pi}$이다. $g(z) = e^{-z^2} - \operatorname{erfc} z$로 두면 $g(0) = 0$이고 $z \to \infty$이면 $g(z) \to 0$이며
$$
g'(z) = 2e^{-z^2}\Bigl(\frac{1}{\sqrt{\pi}} - z\Bigr)
$$
이다. 그래서 $g$는 $[0, 1/\sqrt{\pi}]$에서 순증가이고 $[1/\sqrt{\pi}, \infty)$에서 순감소이다. 앞 구간에서 $g \ge g(0) = 0$이고, 뒤 구간에서 $g(z) < 0$인 $z$가 있으면 그 뒤의 값이 모두 $g(z)$ 이하가 되어 극한이 $0$이라는 것과 어긋난다. 따라서 $[0, \infty)$에서 $g \ge 0$이다.

$z > 0$이라 하자. $s > 0$에서
$$
\begin{aligned}
&\frac{d}{ds}\Bigl(-\frac{e^{-s^2}}{2s}\Bigr) \\
&\quad = e^{-s^2}\Bigl(1 + \frac{1}{2s^2}\Bigr), \\
&\frac{d}{ds}\Bigl(-\frac{e^{-s^2}}{2s}\Bigl(1 - \frac{1}{2s^2}\Bigr)\Bigr) \\
&\quad = e^{-s^2}\Bigl(1 - \frac{3}{4s^4}\Bigr)
\end{aligned}
$$
이고 괄호 안의 두 함수는 $s \to \infty$이면 $0$으로 간다. 그래서 $[z, \infty)$에서 적분하면
$$
\begin{aligned}
&\frac{e^{-z^2}}{2z}\Bigl(1 - \frac{1}{2z^2}\Bigr) \\
&\ = \int_z^\infty e^{-s^2}\Bigl(1 - \frac{3}{4s^4}\Bigr)ds \\
&\ < \int_z^\infty e^{-s^2}\,ds \\
&\ < \int_z^\infty e^{-s^2}\Bigl(1 + \frac{1}{2s^2}\Bigr)ds \\
&\ = \frac{e^{-z^2}}{2z}
\end{aligned}
$$
이다. 피적분함수의 차가 연속이고 양수이므로 부등호는 엄격하다. $2/\sqrt{\pi}$를 곱한다.

**3의 증명.** (i) $s = r/2$로 바꾸면 $\operatorname{erf}(\eta/2) = \frac{1}{\sqrt{\pi}}\int_0^\eta e^{-r^2/4}\,dr$이므로 $u(x, t) = \frac{1}{2} + \frac{1}{2}\operatorname{erf}\bigl(x/(2\sqrt{t})\bigr)$는 [[similarity-method-for-the-heat-equation|닮음해의 방법]]의 (3)의 꼴 $\varphi(x/\sqrt{t})$이다. 그 항목의 (1)의 (i)에 의해 $u$는 해이다. 값의 범위는 (1)에서 나오고 $\operatorname{erf} 0 = 0$이다.

(ii) $x \ge \delta$이면 $1 - u(x, t) = \frac{1}{2}\operatorname{erfc}\bigl(x/(2\sqrt{t})\bigr)$이고 $\operatorname{erfc}$는 순감소이므로 (2)에 의해 $\frac{1}{2}e^{-\delta^2/(4t)}$ 이하이다. $x \le -\delta$이면 $u(x, t) = \frac{1}{2}\operatorname{erfc}\bigl(|x|/(2\sqrt{t})\bigr)$에 같은 어림을 쓴다. 오른쪽은 $t \to 0+$이면 $0$으로 가므로, $x_0 \ne 0$인 점 $(x_0, 0)$에서 $\delta = |x_0|/2$로 쓰면 그 점에서 연속이다. $t > 0$인 점에서는 해이므로 연속이다.

(iii) $t \to 0+$일 때 $u(0, t) = \frac{1}{2}$이고 $u(2\sqrt{t}, t) = \frac{1}{2}\operatorname{erfc}(-1) \ne \frac{1}{2}$인데 두 점은 모두 $(0, 0)$으로 간다.

(iv) $y = x - 2\sqrt{t}\,s$로 바꾸면 $y \ge 0$은 $s \le x/(2\sqrt{t})$이고
$$
\begin{aligned}
&\int_0^\infty \frac{1}{\sqrt{4\pi t}}e^{-(x-y)^2/(4t)}\,dy \\
&\ = \frac{1}{\sqrt{\pi}}\int_{-\infty}^{x/(2\sqrt{t})} e^{-s^2}\,ds \\
&\ = \frac{1}{2}\operatorname{erfc}\Bigl(-\frac{x}{2\sqrt{t}}\Bigr)
\end{aligned}
$$
이다. 마지막 등호는 $s$를 $-s$로 바꾼 (1)의 꼬리의 식이다.

**4의 증명.** $|w| \le M$이라 하고, $0 < t_0 < T$인 점 $(x_0, t_0)$을 정하자. $w$가 $t = T$까지 연속이므로 이런 점에서 $w = 0$임을 보이면 된다. $\varepsilon > 0$, $0 < \delta \le 1$, $R \ge |x_0| + 2$라 하자.

집합 $\{(x, t) : \delta \le |x| \le R,\ 0 \le t \le T\}$는 콤팩트이고([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)) $(0, 0)$을 포함하지 않으므로 그 위에서 $w$는 고르게 연속이다([[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]). $w(x, 0) = 0$이므로 $0 < \tau \le t_0/2$인 $\tau$가 있어 $\delta \le |x| \le R$인 모든 $x$에서 $|w(x, \tau)| \le \varepsilon$이다. 이런 $\tau$를 하나 고른다. 연속함수
$$
\begin{aligned}
\chi(y) &= \max\{0, 2 - |y|/\delta\}, \\
\theta(y) &= \min\{1, \max\{0, |y| - R + 1\}\}
\end{aligned}
$$
를 생각하면 $|y| \le \delta$에서 $\chi \ge 1$, $|y| \ge R$에서 $\theta = 1$이므로 모든 $y$에서
$$
|w(y, \tau)| \le \varepsilon + M\bigl(\chi(y) + \theta(y)\bigr)
$$
이다. 오른쪽을 $g(y)$라 하자. $g$는 연속이고 유계이다. $g$의 열핵 적분을 $z$라 하면 $\pm w(x, \tau + s) - z(x, s)$는 $0 \le s \le T - \tau$에서 연속이고 유계이며 $0 < s < T - \tau$에서 해이고 $s = 0$에서 $0$ 이하이다. [[tychonoff-uniqueness-theorem|티호노프의 유일성 정리]]의 (1)에 의해 어디서나 $0$ 이하이므로, $s = t_0 - \tau$로 쓰면
$$
\begin{aligned}
&|w(x_0, t_0)| \le \varepsilon \\
&\ + M\int_{-\infty}^{\infty} \mathsf{K}_{4\pi s}(x_0 - y)\chi(y)\,dy \\
&\ + M\int_{-\infty}^{\infty} \mathsf{K}_{4\pi s}(x_0 - y)\theta(y)\,dy
\end{aligned}
$$
이다. $t_0/2 \le s \le t_0$이므로 $\mathsf{K}_{4\pi s} \le (2\pi t_0)^{-1/2}$이고 $\int \chi = 4\delta$이므로 첫 적분은 $4\delta/\sqrt{2\pi t_0}$ 이하이다. $\theta(y) \ne 0$이면 $|y| > R - 1$이고 $|x_0 - y| > \varrho$, $\varrho = R - 1 - |x_0| \ge 1$이므로, [[heat-kernel|열핵]]의 (3)에 의해 둘째 적분은 $4\sqrt{t_0}/(\sqrt{\pi}\,\varrho)$ 이하이다. 왼쪽은 $\varepsilon$, $\delta$, $R$에 따르지 않으므로 $\varepsilon$과 $\delta$를 작게, $R$을 크게 하면 $w(x_0, t_0) = 0$이다.

둘째 문장은 그런 함수와 (3)의 $u$의 차에 첫째 문장을 쓴 것이다.

**5의 증명.** $v(x, t) = 1 - \operatorname{erf}\bigl(x/(2\sqrt{t})\bigr)$이므로 (3)의 (i)과 같이 해이다. $\operatorname{erfc}$는 순감소이고 양수이며 $\operatorname{erfc} 0 = 1$이다. 둘째 어림은 (2)에서 나온다. $x$에 대한 도함수는 $-\frac{2}{\sqrt{\pi}}e^{-x^2/(4t)}\cdot\frac{1}{2\sqrt{t}}$이고 $x = 0$에서 $-1/\sqrt{\pi t}$이다.
:::

## 예시와 반례

:::example[계단이 둘인 처음 온도]
$a < b$이고 처음 온도가 $a < x < b$에서 $1$, 그 밖에서 $0$이면, 두 계단의 차로 보아
$$
\begin{aligned}
&u(x, t) = \frac{1}{2}\operatorname{erf}\Bigl(\frac{x - a}{2\sqrt{t}}\Bigr) \\
&\quad - \frac{1}{2}\operatorname{erf}\Bigl(\frac{x - b}{2\sqrt{t}}\Bigr)
\end{aligned}
$$
입니다. 가운데 점 $x = (a + b)/2$에서는 $\operatorname{erf}\bigl((b - a)/(4\sqrt{t})\bigr)$이고, (2)에 의해 $(b - a)/(2\sqrt{\pi t})$ 이하입니다. 너비 $b - a$의 열이 $\sqrt{t}$의 너비로 퍼지므로 온도가 $(b-a)/\sqrt{t}$의 크기로 줄어듭니다.
:::

:::example[땅의 표면 온도가 갑자기 바뀔 때]
처음에 온도가 고르던 땅의 표면을 시각 $0$부터 $1$도 높게 두면, 깊이 $x$의 온도는 확산계수 $\kappa$를 넣어 $\operatorname{erfc}\bigl(x/(2\sqrt{\kappa t})\bigr)$도 오릅니다. 반이 오르는 때는 $\operatorname{erfc} z = \frac{1}{2}$인 $z \approx 0.477$에서 $t = x^2/(4z^2\kappa) \approx 1.10\,x^2/\kappa$입니다. $\kappa = 0.7 \times 10^{-6}\ \mathrm{m^2/s}$라 가정하고 $x = 1\ \mathrm{m}$이면 약 $18$일입니다. 깊이 $2\ \mathrm{m}$에서는 네 배인 $73$일쯤 걸립니다.
:::

:::counterexample[유계라는 조건을 빼면 해가 여럿이다]
$w(x, t) = \mathsf{K}_{4\pi t}(x)$는 $t > 0$에서 열방정식의 해이고, $x \ne 0$이면 $t \to 0+$일 때 $0$으로 갑니다. $w(x, 0) = 0$($x \ne 0$)으로 정하면 $(0, 0)$을 뺀 곳에서 연속입니다. 그래도 $w$는 $0$이 아닙니다. $w(0, t) = (4\pi t)^{-1/2}$이 한없이 커지므로 (4)의 조건을 어깁니다. 원점 하나를 빼고 처음 온도를 말하면 그 점에 숨은 열을 놓칠 수 있습니다.
:::

## 확인 질문

:::check[왼쪽이 온도 2, 오른쪽이 온도 6 인 직선의 가운데 온도는 시각에 따라 어떻게 되는가?]
$2 + 4u$가 해이고 $u(0, t) = \frac{1}{2}$이므로 모든 $t > 0$에서 $4$입니다. 두 온도의 평균입니다.
:::

:::check[z 가 작을 때 (2)의 아래쪽 어림은 쓸모가 있는가?]
$z < 1/\sqrt{2}$이면 왼쪽이 음수여서 아무것도 말해 주지 않습니다. 이 어림은 $z$가 클 때 쓰는 것이고, 그때 위아래 어림의 비는 $1 - 1/(2z^2)$이므로 $1$로 갑니다.
:::
