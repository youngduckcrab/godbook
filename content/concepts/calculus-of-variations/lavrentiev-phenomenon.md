---
title: 라브렌티예프 현상
title_en: The Lavrentiev Phenomenon
aliases: [라브렌티에프 현상, 마니아의 예, Lavrentiev phenomenon, Lavrentiev gap phenomenon, Mania's example]
kind: theorem
field: calculus-of-variations
msc: ["49J45", "49J05"]
level: undergrad
summary: 다항식 라그랑지언 (y³ − x)²p⁶에서, 왼쪽 끝에서 기울기가 끝없이 커지는 세제곱근 함수는 적분의 값이 0이지만, 조각마다 연속미분가능한 함수의 값은 모두 정해진 양수 이상이다. 왼쪽 끝의 조건을 빼면 이 간격이 없어진다.
requires: [absolute-value, power-of-a-real-number, real-power, infimum-exists, upper-bound-and-supremum, least-upper-bound-property, maximum-of-finite-set, intermediate-value-theorem, continuous-function, closed-set, heine-borel-in-rn, continuously-differentiable, higher-derivative, convexity-by-derivatives, uniform-convergence, piecewise-c1-function, variational-functional, weak-and-strong-minimum]
proof: full
sources:
  - ref: cerf-mariconda-lavrentiev-phenomenon
    loc: "§2 의 Example 5 (p.7), §4 The Lavrentiev phenomenon 과 Example 8 (pp.10–12)"
    checked: original
    note: "라그랑지언과 끝값, 세제곱근 함수에서 값이 0 이라는 것은 출처의 Example 5 이다. 출처의 Example 8 은 립시츠 함수의 값이 어떤 양수 이상이라고 진술하고 그 계산을 다른 책에 맡긴다. (2)의 상수와 증명은 이 항목에서 계산했다. 출처의 범함수는 절대연속함수 위에서 정의되고, 이 항목은 왼쪽 끝을 뺀 모든 닫힌구간에서 조각마다 연속미분가능한 연속함수까지만 넓힌다. (3)은 출처가 1/(n + 1)에서 자른 함수열로 설명하는 것과 같은 함수이다. 라그랑지언이 마니아의 것이라는 말과 1926년이라는 연도도 이 출처에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언, 변분 문제, 허용함수와 $\mathfrak{J}_L$은 [[variational-functional|변분 문제와 범함수]]의 것이며, $x > 0$일 때의 $x^{1/3}$은 [[real-power|양수의 실수 거듭제곱]]이다. $\mathbb{R}^3$에서
$$
L(x, u, q) = (u^3 - x)^2\,q^6
$$
으로 정한 라그랑지언 $L$과 $a = 0$, $b = 1$, $A = 0$, $B = 1$의 변분 문제를 생각한다. $\mathscr{Y}$를 허용함수 전체의 집합, 곧 $y(0) = 0$, $y(1) = 1$인 $y \in \mathsf{PC}^1[0, 1]$ 전체의 집합이라 하자.

**넓힌 함수류.** 다음을 만족하는 연속함수 $y : [0, 1] \to \mathbb{R}$ 전체의 집합을 $\mathscr{Y}^*$라 하자: $y(0) = 0$, $y(1) = 1$이고, $0 < \delta < 1$인 모든 $\delta$에서 $y|_{[\delta, 1]} \in \mathsf{PC}^1[\delta, 1]$이다. $y \in \mathscr{Y}^*$이고 $0 < \delta < 1$이면
$$
J_\delta(y) = \int_\delta^1 (y^3 - x)^2\,(y')^6
$$
로 둔다. $\{J_\delta(y) : 0 < \delta < 1\}$이 위로 유계이면 그 상한을 $J(y)$라 하고, 아니면 $J(y) = \infty$로 쓴다.

다음이 성립한다.

1. (넓힌 함수류의 최소) $\mathscr{Y} \subseteq \mathscr{Y}^*$이고, $y \in \mathscr{Y}$이면 $J(y) = \mathfrak{J}_L(y)$이다. $y_*(0) = 0$이고 $0 < x \le 1$에서 $y_*(x) = x^{1/3}$인 함수 $y_*$는 $\mathscr{Y}^*$에 들고 $J(y_*) = 0$이다. $J$의 값은 모두 $0$ 이상이거나 $\infty$이므로 $0$은 $\mathscr{Y}^*$에서 $J$의 최솟값이다. $y_*$는 $\mathscr{Y}$에 들지 않는다.
2. (**라브렌티예프 현상**, Lavrentiev phenomenon)
   $$
   \eta = \frac{49}{64} \cdot \frac{1}{4^6} \cdot \Bigl(\frac{3}{5}\Bigr)^5
   $$
   이라 하면 $\eta > 0$이고, 모든 $y \in \mathscr{Y}$에서 $\mathfrak{J}_L(y) \ge \eta$이다. 따라서 $\mathscr{Y}$에서 $\mathfrak{J}_L$의 하한은 $\mathscr{Y}^*$에서 $J$의 최솟값 $0$보다 크다.
3. (왼쪽 끝을 풀면) $0 < \delta < 1$일 때 $y_\delta(x) = \max\{x, \delta\}^{1/3}$으로 정한 함수 $y_\delta : [0, 1] \to \mathbb{R}$는 $\mathsf{PC}^1[0, 1]$에 들고, $y_\delta(1) = 1$이며
   $$
   \int_0^1 (y_\delta^3 - x)^2\,(y_\delta')^6 = 0
   $$
   이다. 모든 $x \in [0, 1]$에서 $|y_\delta(x) - y_*(x)| \le \delta^{1/3}$이다. 따라서 $y(1) = 1$만 요구하면 $\mathsf{PC}^1[0, 1]$의 함수가 최솟값 $0$을 준다.
:::

:::english
On $\mathbb{R}^3$ let $L(x, u, q) = (u^3 - x)^2 q^6$, and consider the variational problem of $L$ with $a = 0$, $b = 1$, $A = 0$, $B = 1$. Let $\mathscr{Y}$ be the set of admissible functions, that is, of all $y \in \mathsf{PC}^1[0, 1]$ with $y(0) = 0$, $y(1) = 1$.

**An enlarged class.** Let $\mathscr{Y}^*$ be the set of all continuous $y : [0, 1] \to \mathbb{R}$ with $y(0) = 0$, $y(1) = 1$ and $y|_{[\delta, 1]} \in \mathsf{PC}^1[\delta, 1]$ for every $0 < \delta < 1$. For $y \in \mathscr{Y}^*$ and $0 < \delta < 1$ put $J_\delta(y) = \int_\delta^1 (y^3 - x)^2 (y')^6$. If $\{J_\delta(y) : 0 < \delta < 1\}$ is bounded above, let $J(y)$ be its supremum; otherwise write $J(y) = \infty$.

The following hold.

1. (The minimum in the enlarged class) $\mathscr{Y} \subseteq \mathscr{Y}^*$, and $J(y) = \mathfrak{J}_L(y)$ for $y \in \mathscr{Y}$. The function $y_*$ with $y_*(0) = 0$ and $y_*(x) = x^{1/3}$ for $0 < x \le 1$ belongs to $\mathscr{Y}^*$, and $J(y_*) = 0$. Every value of $J$ is at least $0$ or is $\infty$, so $0$ is the minimum of $J$ on $\mathscr{Y}^*$. The function $y_*$ does not belong to $\mathscr{Y}$.
2. (**Lavrentiev phenomenon**) Let $\eta = \frac{49}{64} \cdot \frac{1}{4^6} \cdot \bigl(\frac{3}{5}\bigr)^5$. Then $\eta > 0$ and $\mathfrak{J}_L(y) \ge \eta$ for every $y \in \mathscr{Y}$. Hence the infimum of $\mathfrak{J}_L$ on $\mathscr{Y}$ is larger than the minimum $0$ of $J$ on $\mathscr{Y}^*$.
3. (Releasing the left end) For $0 < \delta < 1$ the function $y_\delta : [0, 1] \to \mathbb{R}$ with $y_\delta(x) = \max\{x, \delta\}^{1/3}$ belongs to $\mathsf{PC}^1[0, 1]$, satisfies $y_\delta(1) = 1$, and $\int_0^1 (y_\delta^3 - x)^2 (y_\delta')^6 = 0$. For all $x \in [0, 1]$, $|y_\delta(x) - y_*(x)| \le \delta^{1/3}$. Hence, if only $y(1) = 1$ is required, functions of $\mathsf{PC}^1[0, 1]$ attain the minimum value $0$.
:::

## 직관

피적분함수는 두 인수의 곱입니다. $(u^3 - x)^2$은 곡선 $u = x^{1/3}$ 위에서 $0$이고, $q^6$은 기울기가 클 때 매우 큽니다. 곡선 위를 그대로 따라가면 비용이 들지 않습니다. 그런데 이 곡선은 $x = 0$에서 곧추서 있습니다.

조각마다 연속미분가능한 함수는 원점에서 유한한 기울기로 떠나야 하므로, 처음에는 곡선 $x^{1/3}$보다 한참 아래에 있습니다. 끝에서는 높이 $1$에 닿아야 하니 언젠가는 곡선까지 따라잡아야 합니다. 따라잡는 동안에는 곡선에서 떨어져 있어 첫째 인수가 작지 않고, 빨리 올라가야 하므로 둘째 인수가 큽니다. 원점 가까이에서 따라잡는다고 싸지지 않습니다. 따라잡는 곳이 원점에 가까울수록, 적어도 치러야 하는 비용은 도리어 커집니다.

그래서 매끄러운 함수로 $y_*$를 아무리 가깝게 흉내 내도 비용은 $0$에 다가가지 못합니다. 함수를 가까이하는 것과 비용을 가까이하는 것이 다른 일임을 보여 주는 예입니다. 꺾은선의 비용을 정확히 적분해 가장 작은 것을 찾는 방법도, 꺾은선을 아무리 잘게 해도 $0$ 가까이에 이르지 못합니다.

## 증명

:::idea
$y(x)/x^{1/3}$이 $\tfrac{1}{4}$에서 $\tfrac{1}{2}$로 올라가는 구간 $[\alpha, \beta]$를 찾는다. 이 구간에서는 첫째 인수가 $x^2$의 상수배 이상이다. 올라가는 높이를 정하고 $\int x^2 (y')^6$의 하한을 볼록함수 $q^6$의 접선으로 구한다.
:::

:::hint
$|y'| \le M$이면 $|y(x)| \le Mx$이므로, $x$가 작으면 $y(x)/x^{1/3}$은 $\tfrac{1}{8}$ 이하이다.
:::

:::hint
$q^6 \ge 6s^5q - 5s^6$이다. $s$를 $x^{-2/5}$의 상수배로 잡으면 $x^2s^5$이 상수가 된다.
:::

:::proof
"조각 (n)"은 조각마다 연속미분가능한 함수의 번호이다.

**(1).** $y \in \mathscr{Y}$이면 $y$를 $[\delta, 1]$로 제한한 것은 $\mathsf{PC}^1[\delta, 1]$에 든다. $L(x, y(x), y'(x))$는 꺾인 점을 빼고 $0$ 이상이고 어떤 실수 $\Lambda$ 이하이다. 따라서 $0 < \delta < 1$이면
$$
\begin{aligned}
\mathfrak{J}_L(y) - \Lambda\delta &\le J_\delta(y) \\
&\le \mathfrak{J}_L(y)
\end{aligned}
$$
이고, 상한은 $\mathfrak{J}_L(y)$이다.

$x > 0$에서 $x^{1/3}$은 연속미분가능하고 도함수는 $\tfrac{1}{3}x^{-2/3}$이다(양수의 실수 거듭제곱의 (7)의 (ii)). $\varepsilon > 0$이고 $0 < x < \varepsilon^3$이면 $0 < x^{1/3} < \varepsilon$이므로(같은 항목의 (6)의 (ii)) $y_*$는 $0$에서도 연속이다. 따라서 $y_* \in \mathscr{Y}^*$이다. $(x^{1/3})^3 = x$이므로 $J_\delta(y_*) = 0$이고 $J(y_*) = 0$이다. 피적분함수가 $0$ 이상이므로 모든 $J_\delta(y)$는 $0$ 이상이다. $y_*$가 $\mathsf{PC}^1[0, 1]$에 들면 조각 (5)의 (iv)에 의해 $|y_*(x)| \le Mx$인 $M$이 있어야 하는데, $0 < x \le 1$에서 $y_*(x)/x = x^{-2/3}$은 위로 유계가 아니다. 따라서 $y_* \notin \mathscr{Y}$이다.

**(2).** $y \in \mathscr{Y}$라 하자. 조각 (5)에 의해 $M \ge 1$이 있어 $y$는 $M$-립시츠이다. $y(0) = 0$이므로 $|y(x)| \le Mx$이다. $0 < x \le 1$에서
$$
g(x) = \frac{y(x)}{x^{1/3}}
$$
이라 하면 $g$는 연속이고 $g(1) = 1$이며 $g(x) \le Mx^{2/3}$이다. $\rho = (8M)^{-3/2}$이라 하면 $0 < \rho < 1$이고 $g(\rho) \le \tfrac{1}{8}$이다.

*구간 고르기.* $\{x \in [\rho, 1] : g(x) = \tfrac{1}{2}\}$은 [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 공집합이 아니고, $g$가 연속이므로 $\mathbb{R}$의 닫혀 있고 유계인 집합이다. [[heine-borel-in-rn|하이네–보렐 정리]]의 (3), (4)에 의해 가장 작은 원소 $\beta$가 있다. $\rho \le x \le \beta$이면 $g(x) \le \tfrac{1}{2}$이다. 그렇지 않은 $x$가 있으면 $g(\rho) < \tfrac{1}{2} < g(x)$이므로 $\rho$와 $x$ 사이에 $g = \tfrac{1}{2}$인 점이 있어 $\beta$의 선택에 어긋난다. 다시 사잇값 정리에 의해 $\rho < \alpha < \beta$이고 $g(\alpha) = \tfrac{1}{4}$인 $\alpha$가 있다.

*첫째 인수.* $\alpha \le x \le \beta$이면 $y(x) \le \tfrac{1}{2}x^{1/3}$이므로 $y(x)^3 \le \tfrac{1}{8}x$이고 $x - y(x)^3 \ge \tfrac{7}{8}x > 0$이다. 따라서
$$
(y(x)^3 - x)^2 \ge \tfrac{49}{64}\,x^2
$$
이다.

*높이.* $\Delta = y(\beta) - y(\alpha)$라 하면 $\alpha^{1/3} < \beta^{1/3}$이므로
$$
\Delta = \tfrac{1}{2}\beta^{1/3} - \tfrac{1}{4}\alpha^{1/3} > \tfrac{1}{4}\beta^{1/3} > 0
$$
이다.

*둘째 인수.* $x > 0$에서 $\tfrac{5}{3}x^{3/5}$의 도함수는 $x^{-2/5}$이므로 조각 (6)에 의해
$$
\begin{aligned}
T &= \int_\alpha^\beta x^{-2/5}\,dx \\
&= \tfrac{5}{3}\bigl(\beta^{3/5} - \alpha^{3/5}\bigr)
\end{aligned}
$$
이고 $0 < T \le \tfrac{5}{3}\beta^{3/5}$이다. $\lambda = \Delta/T$로 둔다. $q$의 함수 $q^6$은 이계도함수가 $30q^4 \ge 0$이므로 볼록이고, 접선은 그래프 아래에 있다([[convexity-by-derivatives|도함수로 보는 볼록]]의 (4), (1)). 곧 모든 실수 $q$, $s$에서 $q^6 \ge s^6 + 6s^5(q - s) = 6s^5q - 5s^6$이다. $s = \lambda x^{-2/5}$로 두고 $x^2$을 곱하면, $x^2s^5 = \lambda^5$이고 $x^2s^6 = \lambda^6x^{-2/5}$이므로 꺾인 점을 뺀 $x \in [\alpha, \beta]$에서
$$
\begin{aligned}
x^2\,y'(x)^6 &\ge 6\lambda^5\,y'(x) \\
&\quad - 5\lambda^6\,x^{-2/5}
\end{aligned}
$$
이다. 적분하면
$$
\begin{aligned}
\int_\alpha^\beta x^2\,(y')^6 &\ge 6\lambda^5\Delta - 5\lambda^6T \\
&= \lambda^5\Delta = \frac{\Delta^6}{T^5} \\
&\ge \frac{4^{-6}\,\beta^2}{(5/3)^5\,\beta^3} \\
&= \frac{1}{4^6}\Bigl(\frac{3}{5}\Bigr)^5\frac{1}{\beta}
\end{aligned}
$$
이다. $\beta \le 1$이고 피적분함수 $L(x, y, y')$이 $0$ 이상이므로
$$
\begin{aligned}
\mathfrak{J}_L(y) &\ge \int_\alpha^\beta (y^3 - x)^2\,(y')^6 \\
&\ge \frac{49}{64}\int_\alpha^\beta x^2\,(y')^6 \ge \eta
\end{aligned}
$$
이다.

**(3).** $y_\delta$는 $[0, \delta]$에서 상수 $\delta^{1/3}$이고 $[\delta, 1]$에서 $x^{1/3}$이므로 조각마다 연속미분가능하다. 피적분함수는 $0 < x < \delta$에서는 $y_\delta' = 0$이므로, $\delta < x < 1$에서는 $y_\delta^3 = x$이므로 $0$이다. $\delta \le x \le 1$이면 $y_\delta(x) = y_*(x)$이고, $0 \le x \le \delta$이면 $y_\delta(x)$와 $y_*(x)$가 모두 $[0, \delta^{1/3}]$에 들므로 차는 $\delta^{1/3}$ 이하이다.
:::

## 예시와 반례

:::example[직선으로 떠나 곡선에 올라타기]
$0 < \delta \le 1$이라 하고, $[0, \delta]$에서는 원점과 $(\delta, \delta^{1/3})$을 잇는 직선, $[\delta, 1]$에서는 $x^{1/3}$인 함수를 넣어 봅시다. 둘째 부분의 비용은 $0$입니다. 첫 부분의 비용은 $x = \delta t$로 바꾸면
$$
\begin{aligned}
&\int_0^\delta \Bigl(\frac{x^3}{\delta^2} - x\Bigr)^2 \delta^{-4}\,dx \\
&\quad = \frac{1}{\delta}\int_0^1 (t^3 - t)^2\,dt \\
&\quad = \frac{8}{105\,\delta}
\end{aligned}
$$
입니다. $\delta$를 줄이면 이 함수는 $y_*$로 고르게 다가가지만 비용은 끝없이 커집니다. 이 가운데 가장 싼 것은 $\delta = 1$인 직선 $y = x$이고 그 값은 $\tfrac{8}{105} \approx 0.0762$입니다.
:::

:::example[하한 $\eta$의 크기]
$\eta = \tfrac{11907}{819200000} \approx 1.45 \times 10^{-5}$입니다. (2)는 $\eta$가 $\mathscr{Y}$에서의 하한이라고 말하지 않습니다. 증명에서 버린 것이 많으므로 하한은 더 클 수 있습니다. 중요한 것은 $0$보다 큰 하나의 수가 모든 $y \in \mathscr{Y}$에 통한다는 것입니다.
:::

:::counterexample[가까운 함수의 값은 가깝다는 짐작]
$y_\delta$와 위 예의 함수는 모두 $y_*$로 고르게 다가갑니다. 앞의 것은 값이 늘 $0$이고 뒤의 것은 값이 $8/(105\delta)$로 끝없이 커집니다. 앞의 것은 $y(0) = 0$을 지키지 않고 뒤의 것은 지킵니다.
:::

## 역사와 맥락

이 현상은 1926년에 라브렌티예프가 처음 알아챘고, 그가 든 라그랑지언도 다항식이었습니다. 위의 라그랑지언은 마니아의 예로 알려진 것입니다.

## 확인 질문

:::check[이 라그랑지언은 [[existence-of-minimizers|최소화 함수의 존재]]의 네 조건 가운데 어느 것을 어기는가?]
$L_{pp} = 30(u^3 - x)^2q^4$은 $q = 0$이거나 $u^3 = x$이면 $0$이므로 볼록 조건을 어깁니다. $u^3 = x$인 점에서는 $q$가 아무리 커도 $L = 0$이므로 고르게 초선형도 아닙니다. 성장 조건도 어깁니다. $x = 0$, $u = 1/n$, $q = n$이면 $L = 1$인데 $L_y = 6u^5q^6 = 6n$입니다.
:::

:::check[(2)의 증명에서 $y$가 $\mathsf{PC}^1[0, 1]$에 든다는 것은 어디에 쓰였는가?]
$|y(x)| \le Mx$를 얻는 데 쓰였습니다. 그래서 $x$가 작을 때 $y(x)/x^{1/3}$이 $\tfrac{1}{8}$ 이하가 되고, $\tfrac{1}{4}$에서 $\tfrac{1}{2}$로 올라가는 구간이 생깁니다. $y_*$에서는 이 비가 늘 $1$이라 그런 구간이 없습니다.
:::
