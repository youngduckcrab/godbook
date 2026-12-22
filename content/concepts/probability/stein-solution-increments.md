---
title: 스타인 해의 차
title_en: Increments of the Stein Solution
aliases: [스타인 해의 증분, 스타인 해의 차분몫, increments of the solution of the Stein equation]
kind: lemma
field: probability
msc: ["60F05", "26A24"]
level: undergrad
summary: "반직선의 스타인 해 f_x 의 차분몫은 도함수 자리의 함수 g_x 의 두 값의 가중평균이고 절댓값이 1 이하이다. g_x(w + v) 와 (f_x(w + u) − f_x(w))/u 의 차는 (|w| + √(2π)/4)(|u| + |v|) 와, w 가 x, x − u, x − v 를 품는 가장 작은 닫힌구간에 들 때만 붙는 1 의 합 이하이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, interval, indicator-function, continuous-function, derivative, mean-value-theorem, stein-solution-for-half-line, stein-solution-bounds]
proof: full
sources:
  - ref: ross-fundamentals-stein-method
    loc: "3.6 Normal approximation in the Kolmogorov metric, Lemma 3.25 p.33; 2 Normal Approximation, Lemma 2.2 의 식 (2.1) p.6"
    checked: original
    note: "출처의 Lemma 3.25 는 (2)와 같은 부등식 |(w + u)f_x(w + u) − (w + v)f_x(w + v)| ⩽ (|w| + √(2π)/4)(|u| + |v|) 를 ‖f_x‖ ⩽ √(π/2), ‖f_x′‖ ⩽ 2 와 함께 진술하고, 증명은 적지 않고 다른 문헌에서 읽을 수 있다고 한다. 이 항목은 (2)를 (1)과 스타인 해의 어림의 (1)로 증명한다. (3)의 증명은 등식 (2.1) f_x′(w) = wf_x(w) + I[w ⩽ x] − Φ(x) 로 차를 (2)의 차와 지시함수의 차로 나눈다."
  - ref: vershynin-berry-esseen
    loc: "9 Properties of the solution of Stein’s ODE, 식 (9.2), (9.3) p.13–14 와 Lemma 9.2 (9.4) p.14"
    checked: original
    note: "출처의 Lemma 9.2 는 지시함수를 길이 ε 인 구간에서 꺾은선으로 바꾼 함수의 해 f 에서 |f′(x + y) − f′(x)| 를 4|y| 와 (1 + |x| + (1/ε)∫_0^1 1_{[a,a+ε]}(x + sy) ds) 의 곱으로 누른다. 출처는 둘째 도함수 f″ 의 어림 (9.2)를 적분해 이것을 얻는다. 이 항목의 (3)은 지시함수를 꺾은선으로 바꾸지 않아 적분 대신 구간 I_x(u, v) 의 지시함수가 나타난다. 어림하는 것도 두 도함수의 차가 아니라 도함수의 값 하나와 차분몫의 차이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\Phi$, $f_x$, $g_x$는 [[stein-solution-for-half-line|반직선의 스타인 해]]의 것이다. $x$를 실수라 하고 $c = \sqrt{2\pi}/4$로 두자. 두 수의 최대 $\max\{a, b\}$는 [[absolute-value|절댓값]]의 것이고, 세 수의 최대는 $\max\{a, b, d\} = \max\{\max\{a, b\}, d\}$로 정한다.

**구간 $I_x(u, v)$.** $u \ne 0$과 $v$가 실수일 때
$$
\begin{aligned}
p &= \max\{0, u, v\}, \\
q &= \max\{0, -u, -v\}, \\
I_x(u, v) &= [x - p,\ x + q]
\end{aligned}
$$
로 정한다. $p$, $q$는 $0$ 이상이고 $u \ne 0$이므로 $p + q > 0$이어서 [[interval|구간]]의 뜻의 닫힌구간이다.

다음이 성립한다. 아래에서 $w$, $u$, $v$, $s$, $t$는 실수이다.

1. (차분몫) $u \ne 0$이면, $w$와 $w + u$ 사이에 있고 둘과 다른 실수 $y_1$, $y_2$와 $0 \le \lambda \le 1$인 실수 $\lambda$가 있어
   $$
   \begin{aligned}
   &\frac{f_x(w + u) - f_x(w)}{u} \\
   &\quad = \lambda\,g_x(y_1) + (1 - \lambda)\,g_x(y_2)
   \end{aligned}
   $$
   이다. 따라서 이 차분몫의 절댓값은 $1$ 이하이고, 모든 $s$, $t$에서 $|f_x(s) - f_x(t)| \le |s - t|$이다.
2. ($wf_x(w)$의 차)
   $$
   \begin{aligned}
   &\bigl|(w + s) f_x(w + s) \\
   &\qquad - (w + t) f_x(w + t)\bigr| \\
   &\quad \le (|w| + c)\,(|s| + |t|)
   \end{aligned}
   $$
   이다.
3. (도함수의 값과 차분몫의 차) $u \ne 0$이면
   $$
   \begin{aligned}
   &\Bigl| g_x(w + v) \\
   &\qquad - \frac{f_x(w + u) - f_x(w)}{u} \Bigr| \\
   &\quad \le (|w| + c)\,(|u| + |v|) \\
   &\qquad + \chi_{I_x(u, v)}(w)
   \end{aligned}
   $$
   이다. $\chi_{I_x(u, v)}$는 $\mathbb{R}$ 위의 $I_x(u, v)$의 [[indicator-function|지시함수]]이다.
4. (구간의 크기) $u \ne 0$이면 $I_x(u, v)$는 $x$, $x - u$, $x - v$를 모두 원소로 갖고, 이 셋을 모두 원소로 갖는 구간은 모두 $I_x(u, v)$를 포함한다. 그 길이 $p + q$는 $|u| + |v|$ 이하이다.
:::

:::english
$\Phi$, $f_x$ and $g_x$ are those of the entry on the Stein solution for a half-line. Let $x$ be a real number and put $c = \sqrt{2\pi}/4$. The maximum $\max\{a, b\}$ of two numbers is that of the entry on absolute values, and the maximum of three numbers is defined by $\max\{a, b, d\} = \max\{\max\{a, b\}, d\}$.

**The interval $I_x(u, v)$.** For real numbers $u \ne 0$ and $v$ put
$$
\begin{aligned}
p &= \max\{0, u, v\}, \\
q &= \max\{0, -u, -v\}, \\
I_x(u, v) &= [x - p,\ x + q].
\end{aligned}
$$
Since $p$ and $q$ are at least $0$ and $u \ne 0$, we have $p + q > 0$, so this is a closed interval in the sense of the entry on intervals.

The following hold, where $w$, $u$, $v$, $s$, $t$ are real numbers.

1. (Difference quotient) If $u \ne 0$, there are real numbers $y_1$, $y_2$ lying between $w$ and $w + u$ and different from both, and a real number $\lambda$ with $0 \le \lambda \le 1$, such that
   $$
   \begin{aligned}
   &\frac{f_x(w + u) - f_x(w)}{u} \\
   &\quad = \lambda\,g_x(y_1) + (1 - \lambda)\,g_x(y_2).
   \end{aligned}
   $$
   Hence the absolute value of this difference quotient is at most $1$, and $|f_x(s) - f_x(t)| \le |s - t|$ for all $s$, $t$.
2. (Differences of $wf_x(w)$)
   $$
   \begin{aligned}
   &\bigl|(w + s) f_x(w + s) \\
   &\qquad - (w + t) f_x(w + t)\bigr| \\
   &\quad \le (|w| + c)\,(|s| + |t|).
   \end{aligned}
   $$
3. (Difference between a value of the derivative and a difference quotient) If $u \ne 0$ then
   $$
   \begin{aligned}
   &\Bigl| g_x(w + v) \\
   &\qquad - \frac{f_x(w + u) - f_x(w)}{u} \Bigr| \\
   &\quad \le (|w| + c)\,(|u| + |v|) \\
   &\qquad + \chi_{I_x(u, v)}(w).
   \end{aligned}
   $$
   Here $\chi_{I_x(u, v)}$ is the indicator function of $I_x(u, v)$ on $\mathbb{R}$.
4. (Size of the interval) If $u \ne 0$, then $I_x(u, v)$ contains $x$, $x - u$ and $x - v$ as elements, and every interval containing these three as elements includes $I_x(u, v)$. Its length $p + q$ is at most $|u| + |v|$.
:::

## 직관

$f_x$가 어디서나 매끄러웠다면 $w$ 근처의 두 기울기의 차는 거리의 상수배로 눌렸을 것입니다. 그런데 $f_x$의 그래프는 $x$에서 한 번 꺾이고, 그 점을 지날 때 기울기가 갑자기 $1$만큼 떨어집니다. (3)은 이 두 가지를 나눠 적은 것입니다. 첫째 항 $(|w| + c)(|u| + |v|)$는 꺾임이 없는 부분의 변화이고, 지시함수는 꺾임을 만났을 때만 내는 벌금입니다.

벌금을 내는 $w$는 많지 않습니다. $w + v$와, $w$에서 $w + u$까지 가는 길의 점이 $x$를 사이에 두고 갈라지려면 $w$가 $x$에서 $|u| + |v|$보다 멀리 있을 수 없습니다. 그런 $w$를 모두 담은 것이 $I_x(u, v)$입니다. $w$ 자리에 확률변수를 넣고 기댓값을 취하면 벌금은 그 확률변수가 길이 $|u| + |v|$ 이하인 구간에 들 확률이 됩니다.

첫째 항에 $|w|$가 있는 까닭은 기울기의 식 $g_x(w) = wf_x(w) + (\text{상수})$에 $w$가 곱해져 있기 때문입니다. $w$를 조금 움직이면 $f_x(w)$가 변하는 몫이 $|w|$배로 나타납니다.

## 증명

:::idea
(1)은 평균값 정리를 쓰되, $x$가 두 점 사이에 있으면 $x$에서 구간을 둘로 끊어 두 번 쓴다. (2)는 곱의 차를 $w$에 곱해진 부분과 나머지로 나누어 (1)과 스타인 해의 크기로 어림한다. (3)은 (1)로 차분몫을 $g_x$의 값으로 바꾸고, 두 $g_x$의 값의 차를 (2)와 지시함수의 차로 나눈다.
:::

:::hint
(3)에서 $g_x(w + v)$와 $g_x(w + t)$($t$는 $0$과 $u$ 사이)의 차를 정의대로 적어 보세요. $1$이 남는 것은 $w + v$와 $w + t$ 가운데 하나만 $x$ 이하일 때입니다. 그때 $w$는 어느 두 수 사이에 있습니까?
:::

:::proof
$f = f_x$, $g = g_x$로 쓴다. "해 (1)"은 [[stein-solution-for-half-line|반직선의 스타인 해]]의 (1)이고, "어림 (1)", "어림 (2)"는 [[stein-solution-bounds|스타인 해의 어림]]의 번호이다.

**1의 증명.** $w$와 $w + u$ 가운데 작은 것을 $a$, 큰 것을 $b$라 하자. $a < b$이고, $u > 0$이든 $u < 0$이든
$$
\frac{f(w + u) - f(w)}{u} = \frac{f(b) - f(a)}{b - a}
$$
이다.

$x \notin (a, b)$라 하자. 해 (1)에 의해 $f$는 $[a, b]$에서 연속이고 $(a, b)$의 모든 점은 $x$와 다르므로 거기서 미분가능하며 미분계수는 $g$의 값이다. [[mean-value-theorem|평균값 정리]]에 의해 $f(b) - f(a) = g(y_1)(b - a)$인 $y_1 \in (a, b)$가 있다. $y_2 = y_1$, $\lambda = 1$로 두면 된다.

$a < x < b$라 하자. $(a, x)$와 $(x, b)$에는 $x$가 없으므로 평균값 정리를 $[a, x]$와 $[x, b]$에 한 번씩 쓰면 $y_1 \in (a, x)$, $y_2 \in (x, b)$가 있어
$$
\begin{aligned}
&f(b) - f(a) \\
&\quad = \bigl(f(x) - f(a)\bigr) \\
&\qquad + \bigl(f(b) - f(x)\bigr) \\
&\quad = g(y_1)\,(x - a) \\
&\qquad + g(y_2)\,(b - x)
\end{aligned}
$$
이다. $\lambda = (x - a)/(b - a)$로 두면 $0 < \lambda < 1$이고 $1 - \lambda = (b - x)/(b - a)$이므로 원하는 등식이 된다.

어림 (2)에 의해 $|g(y_1)| \le 1$, $|g(y_2)| \le 1$이므로 차분몫의 절댓값은 $\lambda + (1 - \lambda) = 1$ 이하이다. $s \ne t$이면 $w = t$, $u = s - t$에 이것을 써서 $|f(s) - f(t)| \le |s - t|$를 얻고, $s = t$이면 양변이 $0$이다.

**2의 증명.**
$$
\begin{aligned}
&(w + s)f(w + s) - (w + t)f(w + t) \\
&\quad = w\,\bigl(f(w + s) - f(w + t)\bigr) \\
&\qquad + s\,f(w + s) - t\,f(w + t)
\end{aligned}
$$
이다. (1)에 의해 $|f(w + s) - f(w + t)| \le |s - t| \le |s| + |t|$이고, 어림 (1)에 의해 $f$의 값은 $0$과 $c$ 사이에 있다. [[triangle-inequality|삼각부등식]]에 의해 절댓값은 $|w|(|s| + |t|) + c|s| + c|t| = (|w| + c)(|s| + |t|)$ 이하이다.

**4의 증명.** $p \ge 0$, $p \ge u$, $p \ge v$이고 $q \ge 0$, $q \ge -u$, $q \ge -v$이다. 그러므로 $x$, $x - u$, $x - v$는 모두 $x - p$ 이상 $x + q$ 이하이다. $p$는 $0$, $u$, $v$ 가운데 하나이고 $q$는 $0$, $-u$, $-v$ 가운데 하나이므로, $x - p$와 $x + q$는 $x$, $x - u$, $x - v$ 가운데 있다. $J$가 이 세 수를 원소로 갖는 구간이면 $x - p$와 $x + q$는 $J$의 원소이고, [[interval|구간]]의 (4)에 의해 $I_x(u, v) \subseteq J$이다.

길이를 보자. $a \ge 0$이면 $\max\{0, a\} + \max\{0, -a\} = a$이고 $a < 0$이면 $-a$이므로, 이 합은 언제나 $|a|$이다. 또 $p \le \max\{0, u\} + \max\{0, v\}$이다. 오른쪽의 두 수가 $0$ 이상이어서 합이 $0$, $u$, $v$ 어느 것보다도 작지 않기 때문이다. 마찬가지로 $q \le \max\{0, -u\} + \max\{0, -v\}$이다. 더하면 $p + q \le |u| + |v|$이다.

**3의 증명.** (1)의 $y_1$, $y_2$, $\lambda$를 잡고 $t_1 = y_1 - w$, $t_2 = y_2 - w$로 두자. $y_1$, $y_2$가 $w$와 $w + u$ 사이에 있으므로 $t_1$, $t_2$는 $0$과 $u$ 사이에 있고 $|t_1| \le |u|$, $|t_2| \le |u|$이다. $t$가 $t_1$이거나 $t_2$일 때
$$
\begin{aligned}
&|g(w + v) - g(w + t)| \\
&\quad \le (|w| + c)(|u| + |v|) \\
&\qquad + \chi_{I_x(u, v)}(w)
\end{aligned}
$$
임을 보이자.

$H = \{y \in \mathbb{R} : y \le x\}$라 하고 $\chi_H$를 $\mathbb{R}$ 위의 그 지시함수라 하면, $g$의 정의에 의해 모든 실수 $y$에서 $g(y) = yf(y) + \chi_H(y) - \Phi(x)$이다. 따라서
$$
\begin{aligned}
&g(w + v) - g(w + t) \\
&\quad = (w + v)f(w + v) \\
&\qquad - (w + t)f(w + t) \\
&\qquad + \chi_H(w + v) - \chi_H(w + t)
\end{aligned}
$$
이다. 앞의 두 항의 차의 절댓값은 (2)에 의해 $(|w| + c)(|v| + |t|) \le (|w| + c)(|u| + |v|)$ 이하이다. 뒤의 두 항의 차는 $0$, $1$, $-1$ 가운데 하나이다. 그것이 $0$이 아니면 $w \in I_x(u, v)$임을 보이면 된다.

뒤의 두 항의 차가 $0$이 아니면 $w + v \le x < w + t$이거나 $w + t \le x < w + v$이다. 첫째 경우에는 $x - t < w \le x - v$이고 둘째 경우에는 $x - v < w \le x - t$이므로, 어느 경우이든 $w$는 $x - v$와 $x - t$ 사이에 있다. $t$가 $0$과 $u$ 사이에 있으므로 $x - t$는 $x$와 $x - u$ 사이에 있다. (4)에 의해 $x$, $x - u$는 닫힌구간 $I_x(u, v)$의 원소이므로 $x - t$도 그 원소이고, $x - v$도 그 원소이므로 $w$도 그 원소이다.

이제 $\lambda + (1 - \lambda) = 1$이므로
$$
\begin{aligned}
&g(w + v) - \frac{f(w + u) - f(w)}{u} \\
&\quad = \lambda\bigl(g(w + v) - g(y_1)\bigr) \\
&\qquad + (1 - \lambda)\bigl(g(w + v) - g(y_2)\bigr)
\end{aligned}
$$
이고, 괄호 안의 두 수의 절댓값이 모두 방금 보인 위 끝 이하이다. $\lambda$, $1 - \lambda$가 $0$ 이상이고 합이 $1$이므로 왼쪽의 절댓값도 그 위 끝 이하이다.
:::

## 예시와 반례

:::example[x = 0 에서 꺾인 점을 지나는 차분몫]
$x = 0$, $w = -1/2$, $u = 3/2$이면 $w + u = 1$이고 $0$이 두 점 사이에 있습니다. $f_0(-1/2)$은 약 $0.4382$, $f_0(0)$은 약 $0.6267$, $f_0(1)$은 약 $0.3278$입니다. $-1/2$에서 $0$까지의 차분몫은 약 $0.3770$, $0$에서 $1$까지의 차분몫은 약 $-0.2988$입니다. 증명의 $\lambda$는 $(1/2)/(3/2) = 1/3$이고
$$
\begin{aligned}
&\tfrac13 (0.3770) + \tfrac23(-0.2988) \\
&\quad \approx -0.0735
\end{aligned}
$$
입니다. 실제 차분몫 $(0.3278 - 0.4382)/(3/2)$도 약 $-0.0736$입니다. 올라가는 구간과 내려가는 구간이 서로 지워서 차분몫이 $0$에 가깝습니다.
:::

:::example[u = 1, v = −2 인 구간]
$p = \max\{0, 1, -2\} = 1$이고 $q = \max\{0, -1, 2\} = 2$이므로 $I_x(1, -2) = [x - 1, x + 2]$입니다. 길이 $3$은 $|u| + |v|$와 같습니다. $u = 1$, $v = 2$이면 $p = 2$, $q = 0$이어서 $I_x(1, 2) = [x - 2, x]$이고 길이 $2$는 $|u| + |v| = 3$보다 작습니다.
:::

:::counterexample[x = w = v = 0, u = 1/10 에서 지시함수를 빼면 (3)은 거짓이다]
$g_0(0) = 1/2$이고 차분몫 $(f_0(1/10) - f_0(0))/(1/10)$은 약 $-0.4703$이므로 (3)의 왼쪽은 약 $0.9703$입니다. 그런데 첫째 항은 $(\sqrt{2\pi}/4)(1/10)$, 약 $0.0627$뿐입니다. $w = 0$은 $I_0(1/10, 0) = [-1/10, 0]$의 원소이므로 지시함수가 $1$을 더해 부등식이 성립합니다. $g_0(0)$은 꺾이기 전의 기울기이고 $u > 0$일 때의 차분몫은 꺾인 뒤의 기울기를 재므로, $x = w = v = 0$으로 두고 $u$를 양의 값에서 $0$으로 보내면 왼쪽은 $1$로, 첫째 항은 $0$으로 갑니다.
:::

## 확인 질문

:::check[x = 0, w = 5, u = 1, v = −1 이면 (3)의 지시함수의 값은 무엇인가?]
$p = 1$, $q = 1$이므로 $I_0(1, -1) = [-1, 1]$이고 $5$는 그 원소가 아니어서 값은 $0$입니다. $w + v = 4$와 $w + u = 6$이 모두 $0$보다 크므로 꺾인 점을 만나지 않습니다.
:::

:::check[(1)에서 x 가 두 점 사이에 있을 때 평균값 정리를 한 번에 쓰지 못하는 까닭은 무엇인가?]
평균값 정리는 열린구간의 모든 점에서 미분가능한 함수에만 쓸 수 있는데 $f_x$는 $x$에서 미분가능하지 않기 때문입니다. 실제로 결론도 달라집니다. 위의 예에서 차분몫은 약 $-0.0736$인데, $(-1/2, 0]$에서 $g_0$의 값은 $0$ 이상이고, 구간 $(0, 1)$에서 $g_0(w) = wf_0(w) - 1/2$의 값은 계산해 보면 $-1/2$과 약 $-0.172$ 사이에 있습니다. 그래서 $g_0(c)$가 이 차분몫과 같은 $c$는 두 점 사이에 없습니다.
:::
