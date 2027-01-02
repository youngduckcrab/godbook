---
title: 함수의 전변동
title_en: Total Variation of a Function on the Line
aliases: [전변동, 유계변동함수, total variation, bounded variation, BV function]
kind: definition
field: real-analysis
msc: ["26A45", "35L65"]
level: grad
summary: 직선 위의 함수가 오르내린 양을 모두 더한 것을 전변동으로 정한다. 전변동이 유한하면 두 유계 단조증가함수의 차라는 것, 평행이동한 함수와의 차의 적분이 옮긴 거리와 전변동의 곱 이하라는 것, 거꾸로 그런 어림에서 전변동을 되찾는 법을 증명한다.
requires: [derivative-and-monotonicity, extended-nonnegative-reals, lipschitz-continuity, limits-of-monotone-functions, monotone-implies-integrable, partition-of-an-interval, darboux-sums, integral-on-an-open-set, integrable-functions-continuous-in-time, riemann-lebesgue-criterion, null-set-of-reals, interval]
proof: full
sources:
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "Definition 19.4, Remark 19.4 (인쇄 p.126)"
    checked: original
    note: "출처는 시험함수의 도함수와 곱한 적분의 상한으로 변동을 정하고, 조각마다 상수인 함수에서 도약의 합이 됨을 Remark 19.4 에 적는다. 이 항목은 점마다의 값으로 정한다. 그래서 거의 같은 두 함수의 전변동이 다를 수 있고, (7)이 둘을 잇는다. 정의의 틀은 표준이고 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J$는 공집합이 아닌 [[interval|구간]]이고 한 점이어도 되며 $\mathbb{R}$이어도 된다. 단조증가와 단조감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이고, $[0, \infty]$와 그 상한, 덧셈은 [[extended-nonnegative-reals]]의 것이다. 상자마다 적분가능과 $\int_{\mathbb{R}}$은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, 두 함수가 거의 같다는 말과 거의 $g \le h$라는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이다.

**전변동.** 함수 $g : J \to \mathbb{R}$에 대하여, $n$이 자연수이고 $x_0 < x_1 < \cdots < x_n$이 $J$의 점일 때의 합
$$
\sum_{i=1}^{n} |g(x_i) - g(x_{i-1})|
$$
전체의 $[0, \infty]$에서의 상한을 $J$에서의 $g$의 **전변동**(total variation)이라 하고 $\operatorname{TV}(g; J)$로 쓴다. $J$가 한 점이면 $0$으로 둔다. $J = \mathbb{R}$이면 $\operatorname{TV}(g)$로 줄여 쓴다. $\operatorname{TV}(g; J) < \infty$일 때 $g$를 $J$에서 **유계변동**(of bounded variation)이라 한다.

다음이 성립한다.

1. (기본 성질)
   - (i) $J$의 모든 $x$, $y$에서 $|g(x) - g(y)| \le \operatorname{TV}(g; J)$이다. 유계변동이면 유계이고, 전변동이 $0$인 것은 정확히 $g$가 상수일 때이다.
   - (ii) $g$가 단조증가이거나 단조감소이고 유계이면 $\operatorname{TV}(g; J) = \sup g - \inf g$이다.
   - (iii) $c \in J$이고 $J_1 = J \cap (-\infty, c]$, $J_2 = J \cap [c, \infty)$이면 $\operatorname{TV}(g; J) = \operatorname{TV}(g; J_1) + \operatorname{TV}(g; J_2)$이다.
   - (iv) $g$의 값이 모두 $D \subseteq \mathbb{R}$에 들고 $L$이 $\theta : D \to \mathbb{R}$의 [[lipschitz-continuity|립시츠 상수]]이면 $\operatorname{TV}(\theta \circ g; J) \le L\operatorname{TV}(g; J)$이다($0 \cdot \infty = 0$). $\operatorname{TV}(g + h; J) \le \operatorname{TV}(g; J) + \operatorname{TV}(h; J)$이다. $x_0$이 실수이면 $g(x + x_0)$과 $g(-x)$의 $\mathbb{R}$에서의 전변동은 $\operatorname{TV}(g)$이다.
   - (v) (계단 모양의 함수) $p_1 < \cdots < p_n$이고, $g : \mathbb{R} \to \mathbb{R}$가 이 점들로 나뉜 $n + 1$개의 열린구간에서 차례로 상수 $c_0, \dots, c_n$이며, 모든 $i$에서 $g(p_i)$가 $c_{i-1}$과 $c_i$ 사이의 수(끝도 된다)이면 $\operatorname{TV}(g) = \sum_{i=1}^{n} |c_i - c_{i-1}|$이다.
2. (단조함수의 차) $g : \mathbb{R} \to \mathbb{R}$가 유계변동이고 $V(x) = \operatorname{TV}(g; (-\infty, x])$라 하자. $0 \le V \le \operatorname{TV}(g)$이고 $x < y$이면 $|g(y) - g(x)| \le V(y) - V(x)$이다. $V$와 $V - g$는 유계이고 단조증가이다. 따라서 $g$는 상자마다 적분가능하고, 모든 점에서 왼쪽과 오른쪽의 극한이 있으며 $\infty$와 $-\infty$에서도 극한이 있다.
3. (평행이동) $g : \mathbb{R} \to \mathbb{R}$가 유계변동이면 모든 실수 $h$에서
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |g(x + h) - g(x)|\,dx \\
   &\quad \le |h|\operatorname{TV}(g)
   \end{aligned}
   $$
   이다.
4. (점마다의 극한) $(g_m)$이 $J$ 위의 실함수의 열이고 $J$의 모든 $x$에서 $g_m(x) \to g(x)$라 하자. 실수 $C$에 대하여 $\operatorname{TV}(g_m; J) \le C$인 $m$이 한없이 많으면 $\operatorname{TV}(g; J) \le C$이다.
5. (분할에서의 상합과 하합) $a < b$이고 $g : [a, b] \to \mathbb{R}$가 유계변동이며 $P$가 작은 구간의 길이가 모두 $r$ 이하인 $[a, b]$의 [[partition-of-an-interval|분할]]이면 $U(P, g) - L(P, g) \le r\operatorname{TV}(g; [a, b])$이다. $U$, $L$은 [[darboux-sums|다르부 합]]이다.
6. (칸의 왼쪽 끝값) $g : \mathbb{R} \to \mathbb{R}$가 유계변동이고 $r > 0$이라 하자. 정수 $j$와 $rj \le x < r(j + 1)$인 $x$에서 $g_r(x) = g(rj)$로 두면
   $$
   \begin{gathered}
   \operatorname{TV}(g_r) \le \operatorname{TV}(g), \\
   \int_{\mathbb{R}} |g - g_r| \le r\operatorname{TV}(g)
   \end{gathered}
   $$
   이다.
7. (평행이동의 어림에서 되찾기) $g : \mathbb{R} \to \mathbb{R}$가 유계이고 상자마다 적분가능하며 $C \ge 0$이 실수라 하자. 모든 $h > 0$과 $R > 0$에서
   $$
   \int_{-R}^{R} |g(x + h) - g(x)|\,dx \le Ch
   $$
   인 것은 정확히, $g$와 거의 같고 $\operatorname{TV}(\widetilde{g}) \le C$인 함수 $\widetilde{g} : \mathbb{R} \to \mathbb{R}$가 있을 때이다. 이때 $\widetilde{g}$를 모든 점에서 오른쪽에서 연속이고 $g$가 연속인 모든 점에서 $g$와 같으며 $\inf g \le \widetilde{g} \le \sup g$이게 잡을 수 있다.
8. (단조를 되찾기) $g : \mathbb{R} \to \mathbb{R}$가 유계이고 상자마다 적분가능하며 모든 $h > 0$에서 거의 $g(x) \le g(x + h)$라 하자. $g$와 거의 같고 단조증가이며 모든 점에서 오른쪽에서 연속인 함수 $\widetilde{g} : \mathbb{R} \to \mathbb{R}$가 있고, $g$가 연속인 모든 점에서 $\widetilde{g} = g$이고 $\inf g \le \widetilde{g} \le \sup g$이다.
:::

:::english
$J$ is a nonempty interval, which may be a single point or $\mathbb{R}$. Increasing and decreasing are those of the item on the derivative and monotonicity, and $[0, \infty]$ with its suprema and addition is that of the item on extended nonnegative reals. Integrability on every box and $\int_{\mathbb{R}}$ are those of the item on integrals over open sets, and the phrases that two functions are almost equal and that almost $g \le h$ are those of the item on bounded functions continuous in time.

**Total variation.** For a function $g : J \to \mathbb{R}$, the supremum in $[0, \infty]$ of all sums
$$
\sum_{i=1}^{n} |g(x_i) - g(x_{i-1})|,
$$
where $n$ is a natural number and $x_0 < x_1 < \cdots < x_n$ are points of $J$, is called the **total variation** of $g$ on $J$ and written $\operatorname{TV}(g; J)$. If $J$ is a single point, it is set to be $0$. For $J = \mathbb{R}$ we abbreviate it to $\operatorname{TV}(g)$. When $\operatorname{TV}(g; J) < \infty$, $g$ is said to be **of bounded variation** on $J$.

The following hold.

1. (Basic properties)
   - (i) $|g(x) - g(y)| \le \operatorname{TV}(g; J)$ for all $x$, $y$ in $J$. A function of bounded variation is bounded, and the total variation is $0$ if and only if $g$ is constant.
   - (ii) If $g$ is increasing or decreasing and bounded, then $\operatorname{TV}(g; J) = \sup g - \inf g$.
   - (iii) If $c \in J$, $J_1 = J \cap (-\infty, c]$ and $J_2 = J \cap [c, \infty)$, then $\operatorname{TV}(g; J) = \operatorname{TV}(g; J_1) + \operatorname{TV}(g; J_2)$.
   - (iv) If all values of $g$ lie in $D \subseteq \mathbb{R}$ and $L$ is a Lipschitz constant of $\theta : D \to \mathbb{R}$, then $\operatorname{TV}(\theta \circ g; J) \le L\operatorname{TV}(g; J)$ (with $0 \cdot \infty = 0$). Also $\operatorname{TV}(g + h; J) \le \operatorname{TV}(g; J) + \operatorname{TV}(h; J)$. For real $x_0$, the total variations on $\mathbb{R}$ of $g(x + x_0)$ and $g(-x)$ are $\operatorname{TV}(g)$.
   - (v) (Step-shaped functions) Let $p_1 < \cdots < p_n$, let $g : \mathbb{R} \to \mathbb{R}$ be equal to the constants $c_0, \dots, c_n$ successively on the $n + 1$ open intervals into which these points divide the line, and let $g(p_i)$ be a number between $c_{i-1}$ and $c_i$ (endpoints allowed) for every $i$. Then $\operatorname{TV}(g) = \sum_{i=1}^{n} |c_i - c_{i-1}|$.
2. (Difference of monotone functions) Let $g : \mathbb{R} \to \mathbb{R}$ be of bounded variation and $V(x) = \operatorname{TV}(g; (-\infty, x])$. Then $0 \le V \le \operatorname{TV}(g)$, and $|g(y) - g(x)| \le V(y) - V(x)$ for $x < y$. $V$ and $V - g$ are bounded and increasing. Hence $g$ is integrable on every box, and it has left and right limits at every point and limits at $\infty$ and $-\infty$.
3. (Translation) If $g : \mathbb{R} \to \mathbb{R}$ is of bounded variation, then for every real $h$
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |g(x + h) - g(x)|\,dx \\
   &\quad \le |h|\operatorname{TV}(g).
   \end{aligned}
   $$
4. (Pointwise limits) Let $(g_m)$ be a sequence of real functions on $J$ with $g_m(x) \to g(x)$ for every $x$ in $J$. If, for a real number $C$, there are infinitely many $m$ with $\operatorname{TV}(g_m; J) \le C$, then $\operatorname{TV}(g; J) \le C$.
5. (Upper and lower sums of a partition) If $a < b$, $g : [a, b] \to \mathbb{R}$ is of bounded variation, and $P$ is a partition of $[a, b]$ all of whose subintervals have length at most $r$, then $U(P, g) - L(P, g) \le r\operatorname{TV}(g; [a, b])$. Here $U$, $L$ are the Darboux sums.
6. (Left endpoint values of cells) Let $g : \mathbb{R} \to \mathbb{R}$ be of bounded variation and $r > 0$. Put $g_r(x) = g(rj)$ for integers $j$ and $x$ with $rj \le x < r(j + 1)$. Then
   $$
   \begin{gathered}
   \operatorname{TV}(g_r) \le \operatorname{TV}(g), \\
   \int_{\mathbb{R}} |g - g_r| \le r\operatorname{TV}(g).
   \end{gathered}
   $$
7. (Recovery from the translation estimate) Let $g : \mathbb{R} \to \mathbb{R}$ be bounded and integrable on every box, and let $C \ge 0$ be real. We have
   $$
   \int_{-R}^{R} |g(x + h) - g(x)|\,dx \le Ch
   $$
   for all $h > 0$ and $R > 0$ if and only if there is a function $\widetilde{g} : \mathbb{R} \to \mathbb{R}$ almost equal to $g$ with $\operatorname{TV}(\widetilde{g}) \le C$. In this case $\widetilde{g}$ can be chosen to be right-continuous at every point, equal to $g$ at every point where $g$ is continuous, and with $\inf g \le \widetilde{g} \le \sup g$.
8. (Recovery of monotonicity) Let $g : \mathbb{R} \to \mathbb{R}$ be bounded and integrable on every box, and suppose that almost $g(x) \le g(x + h)$ for every $h > 0$. There is an increasing function $\widetilde{g} : \mathbb{R} \to \mathbb{R}$, right-continuous at every point and almost equal to $g$, such that $\widetilde{g} = g$ at every point where $g$ is continuous, and $\inf g \le \widetilde{g} \le \sup g$.
:::

## 직관

그래프를 왼쪽에서 오른쪽으로 따라가면서 높이가 오른 만큼과 내린 만큼을 모두 더한 것이 전변동입니다. 산을 하나 넘어 제자리로 돌아오면 높이의 차이는 $0$이지만 전변동은 산의 높이의 두 배입니다. 함수가 뛰는 것을 금지하지 않으면서도 지나치게 흔들리는 것은 막아 주므로, 충격파가 있는 해를 다루기에 알맞은 양입니다.

(3)은 전변동과 적분을 잇습니다. 그래프를 옆으로 $h$만큼 밀면, 높이가 $\delta$인 계단마다 너비 $h$, 높이 $\delta$인 띠가 생깁니다. 띠의 넓이를 모두 더하면 $h$와 전변동의 곱입니다. (7)은 이 말을 거꾸로 읽습니다. 적분만 아는 사람은 한 점의 값을 알 수 없지만, 민 그래프와의 차이가 $h$에 비례하여 작다는 것에서 한 점의 값을 알맞게 고쳐 전변동이 작은 함수를 얻습니다.

이름이 비슷한 전변동거리는 두 확률분포 사이의 거리이고, 여기서 정한 함수 하나의 전변동과는 다른 말입니다.

## 증명

:::idea
(2)의 $V$는 지금까지 오르내린 양이므로 단조증가이고, (3)은 $|g(x + h) - g(x)| \le V(x + h) - V(x)$를 적분한 것이다. (7)에서는 너비 $h$의 평균 $g_h$를 쓴다. $g_h$의 두 값의 차가 차분몫 $(g(s + h) - g(s))/h$의 적분이므로 $g_h$의 전변동이 $C$ 이하이고, $g$의 연속점에서 $h \to 0$으로 보낸다.
:::

:::hint
$V(x + h) - V(x)$를 $[-R, R]$에서 적분하면 가운데가 지워지고 양 끝의 너비 $h$인 구간만 남는다.
:::

:::hint
(7)에서 $g$가 연속인 점들만 지나는 합은 $C$ 이하이다. 그런 점은 어느 구간에나 있다. 나머지 점의 값은 오른쪽에서 연속점을 따라 간 극한으로 정한다. 그 극한이 있다는 것은 (2)의 논법으로 보인다.
:::

:::proof
**(1).** (i) 두 점으로 된 합이 상한 이하이다. 나머지는 여기서 나온다.

(ii) 단조이면 합의 각 항의 부호가 같으므로 합은 $|g(x_n) - g(x_0)|$이고, 그 상한은 $\sup g - \inf g$이다.

(iii) $J_1$의 점들의 합과 $J_2$의 점들의 합을 더한 것은, 두 점 모임에 $c$를 더하여 합을 늘린 뒤 이으면 $J$의 합이 되므로 $\operatorname{TV}(g; J)$ 이하이다. 거꾸로 $J$의 점들의 합은 $c$를 끼워 넣어도 줄지 않고, 끼워 넣은 뒤에는 $J_1$의 합과 $J_2$의 합으로 나뉜다.

(iv) 항마다 $|\theta(g(x_i)) - \theta(g(x_{i-1}))| \le L|g(x_i) - g(x_{i-1})|$이고, 합에는 삼각부등식을 쓴다. 평행이동과 뒤집기는 점들의 모임을 옮길 뿐이다.

(v) 열린구간마다 점 $q_0 < p_1 < q_1 < p_2 < \cdots < p_n < q_n$을 잡으면 $g$는 $(-\infty, q_0]$과 $[q_n, \infty)$에서 상수이고 $[q_{i-1}, q_i]$에서 단조이다. (iii)으로 나누고 (ii)를 쓴다.

**(2).** $V$의 범위는 정의에서 나온다. (1)의 (iii)을 $J = (-\infty, y]$와 $c = x$에 쓰면 $V(y) = V(x) + \operatorname{TV}(g; [x, y])$이고, (i)에 의해 $|g(y) - g(x)| \le V(y) - V(x)$이다. 그래서 $V$와 $V - g$는 단조증가이고, $V$와 $g$가 유계이므로 둘 다 유계이다. [[monotone-implies-integrable|단조함수의 적분가능성]]의 (4)에 의해 둘은 상자마다 적분가능하고, [[limits-of-monotone-functions|단조함수의 극한]]의 (1)–(3)에 의해 말한 극한을 갖는다. $g = V - (V - g)$이다.

**(3).** $h > 0$이라 하자. (2)에 의해 모든 $R > 0$에서
$$
\begin{aligned}
&\int_{-R}^{R} |g(x + h) - g(x)|\,dx \\
&\quad \le \int_{-R}^{R} \bigl(V(x + h) - V(x)\bigr)\,dx \\
&\quad = \int_{R}^{R + h} V - \int_{-R}^{-R + h} V \\
&\quad \le h\operatorname{TV}(g)
\end{aligned}
$$
이다. $R \to \infty$로 보낸다. $h < 0$이면 $x + h = y$로 바꾸어 $|h|$의 경우가 되고, $h = 0$이면 분명하다.

**(4).** $J$의 점 $x_0 < \cdots < x_n$을 정하면, $\operatorname{TV}(g_m; J) \le C$인 $m$마다 $\sum_i |g_m(x_i) - g_m(x_{i-1})| \le C$이다. 왼쪽은 $m \to \infty$일 때 $\sum_i |g(x_i) - g(x_{i-1})|$로 수렴하므로 이것도 $C$ 이하이다.

**(5).** 작은 구간 $[x_{i-1}, x_i]$에서의 $g$의 상한과 하한의 차는 (1)의 (i)에 의해 $\operatorname{TV}(g; [x_{i-1}, x_i])$ 이하이다. 길이를 곱해 더하고 (1)의 (iii)을 쓴다.

**(6).** $x_0 < \cdots < x_n$이면 $g_r(x_i) = g(rj_i)$이고 $j_0 \le \cdots \le j_n$이므로 $g_r$의 합은, 같은 점을 한 번만 세면 $g$의 합이다. 둘째 식에서는 $rj \le x < r(j + 1)$일 때 $|g(x) - g_r(x)| \le \operatorname{TV}(g; [rj, r(j + 1)])$이므로 칸마다 적분하여 더하고 (1)의 (iii)을 쓰면 $[-rN, rN]$에서의 적분이 $r\operatorname{TV}(g)$ 이하이다.

**(7).** 그런 $\widetilde{g}$가 있으면 (3)에 의해 부등식이 성립한다. $g$와 $\widetilde{g}$, 또 둘을 $h$만큼 옮긴 것이 거의 같으므로 적분이 같기 때문이다. 거꾸로 부등식을 가정하자. $h > 0$에 대하여 $g_h(x) = \frac{1}{h}\int_x^{x + h} g$로 둔다. $x < y$이면
$$
\begin{aligned}
&g_h(y) - g_h(x) \\
&\quad = \frac{1}{h}\Bigl(\int_{x + h}^{y + h} g - \int_x^y g\Bigr) \\
&\quad = \int_x^y \frac{g(s + h) - g(s)}{h}\,ds
\end{aligned}
$$
이므로, $x_0 < \cdots < x_n$이면
$$
\begin{aligned}
&\sum_{i=1}^{n} |g_h(x_i) - g_h(x_{i-1})| \\
&\quad \le \int_{x_0}^{x_n} \frac{|g(s + h) - g(s)|}{h}\,ds \le C
\end{aligned}
$$
이다. $g$가 연속인 점 전체의 집합을 $D$라 하자. $x \in D$이면 $h \to 0$일 때 $g_h(x) \to g(x)$이므로, $D$의 점 $x_0 < \cdots < x_n$에서는
$$
\sum_{i=1}^{n} |g(x_i) - g(x_{i-1})| \le C
$$
이다. 이것을 (합)이라 하자. [[riemann-lebesgue-criterion|리만 적분가능성의 르베그 판정]]의 (1)에 의해 모든 $a < b$에서 $[a, b] - D$는 영집합이고, [[null-set-of-reals|ℝ 의 영집합]]의 (7)에 의해 $[a, b] \cap D$는 공집합이 아니다.

$x \in D$에 대하여, $D$의 $x$ 이하인 점들만으로 만든 (합)의 왼쪽 꼴의 합 전체의 상한을 $W(x)$라 한다($x$ 하나뿐인 경우의 합은 $0$으로 친다). $0 \le W \le C$이고, $D$의 점 $x < y$에서 $W(x) + |g(y) - g(x)| \le W(y)$이다. 따라서 $W$와 $W - g$는 $D$에서 단조증가이고 유계이다. 모든 실수 $c$는 $D$의 $c$보다 큰 점들의 집적점이므로, [[limits-of-monotone-functions|단조함수의 극한]]의 (2)에 의해 $D$의 점을 따라 $y$가 오른쪽에서 $c$로 갈 때 $W(y)$와 $(W - g)(y)$는 수렴하고, $g(y)$도 그렇다. 그 극한을 $\widetilde{g}(c)$로 둔다. $c \in D$이면 $\widetilde{g}(c) = g(c)$이고, 극한이므로 $\inf g \le \widetilde{g} \le \sup g$이다.

(전변동) $x_0 < \cdots < x_n$과 $\varepsilon > 0$에 대하여, 각 $i$에서 $x_i < y_i$이고 $|g(y_i) - \widetilde{g}(x_i)| < \varepsilon$인 $y_i \in D$를 $i < n$이면 $y_i < x_{i+1}$이게 잡는다. $y_0 < \cdots < y_n$이므로 (합)에 의해 $\sum_i |\widetilde{g}(x_i) - \widetilde{g}(x_{i-1})| \le C + 2n\varepsilon$이고, $\varepsilon$이 임의이므로 $\operatorname{TV}(\widetilde{g}) \le C$이다.

(오른쪽에서 연속) $c$와 $\varepsilon > 0$에 대하여 $D \cap (c, c + \delta)$의 모든 $y$에서 $|g(y) - \widetilde{g}(c)| \le \varepsilon$인 $\delta > 0$이 있다. $c < x < c + \delta$이면 $\widetilde{g}(x)$는 그런 $g(y)$들의 극한이므로 $|\widetilde{g}(x) - \widetilde{g}(c)| \le \varepsilon$이다.

(거의 같음) (2)에 의해 $\widetilde{g}$는 상자마다 적분가능하고, $g \ne \widetilde{g}$인 점은 $D$ 밖에 있으므로 구간마다 영집합이다. [[integral-on-an-open-set|열린집합 위의 적분]]의 (6)의 (iv)에 의해 모든 $R > 0$에서 $\int_{-R}^{R} |g - \widetilde{g}| = 0$이다.

**(8).** (7)의 식에서 $x < y$이면 $\int_x^y (g(s + h) - g(s))\,ds \ge 0$이므로 $g_h$는 단조증가이다. $h \to 0$으로 보내면 $g$는 $D$에서 단조증가이다. $D$의 점을 따라 오른쪽에서 간 극한으로 $\widetilde{g}$를 정하면, 단조함수의 극한의 (2)에 의해 정해지고 단조증가이며, $D$에서 $g$와 같다. 오른쪽에서 연속이라는 것과 거의 같다는 것은 (7)과 같이 보인다. 단조함수는 상자마다 적분가능하다.
:::

## 예시와 반례

:::example[사인함수 한 바퀴]
$[0, 2\pi]$에서 $\sin$은 $0$에서 $1$로 오르고 $-1$로 내리고 다시 $0$으로 오릅니다. 세 구간에서 단조이므로 전변동은 $1 + 2 + 1 = 4$입니다. $\mathbb{R}$에서는 바퀴마다 $4$씩 늘어나므로 $\infty$입니다. 유계인 것과 유계변동인 것은 다릅니다.
:::

:::example[덩어리의 평행이동]
$g$가 $[0, 1)$에서 $1$이고 나머지에서 $0$이면 $\operatorname{TV}(g) = 2$입니다. $0 < h \le 1$이면 $g(x + h) - g(x)$는 너비 $h$인 두 구간에서 크기가 $1$이므로 적분이 $2h$이고, (3)이 등식으로 성립합니다. $h > 1$이면 두 덩어리가 떨어져 적분은 $2$이고 $2h$보다 작습니다.
:::

:::counterexample[거의 같은데 전변동이 다른 함수]
$x = 0$에서만 $1$이고 나머지에서 $0$인 함수의 전변동은 $2$이지만, 이 함수는 상수 $0$과 거의 같습니다. 이 함수에 (7)을 쓰면 $C = 0$으로 가정이 성립하고 $\widetilde{g} = 0$을 얻습니다. 한 점의 값을 고쳐야 한다는 단서를 (7)에서 뺄 수 없습니다.
:::

:::counterexample[연속이지만 유계변동이 아닌 함수]
$0 < x \le 1$에서 $g(x) = x\cos\frac{\pi}{x}$, $g(0) = 0$이라 합시다. $[0, 1]$에서 연속입니다. $x = \frac{1}{j}$에서 $g(x) = \frac{(-1)^j}{j}$이므로 이웃한 두 점에서의 차의 크기는 $\frac{1}{j} + \frac{1}{j + 1}$이고, $j = 1, \dots, n$까지의 합은 $n$이 커질 때 한없이 커집니다. 그래도 연속함수이므로 적분가능합니다.
:::

## 확인 질문

:::check[유계변동이 아닌 함수도 (7)의 부등식의 왼쪽이 $h \to 0$일 때 $0$으로 가는가?]
유계이고 상자마다 적분가능하면 $R$을 정했을 때 왼쪽은 $0$으로 갑니다. 다만 $h$에 비례하여 작아진다고는 할 수 없습니다. 유계변동은 그 빠르기를 말해 줍니다.
:::

:::check[(6)에서 $\operatorname{TV}(g_r)$이 $\operatorname{TV}(g)$보다 작을 수 있는가?]
그렇습니다. $g$가 $[0, 1)$에서 $1$이고 나머지에서 $0$인 덩어리를 $\frac{1}{4}$만큼 옮긴 것을 $r = 2$로 어림하면 점 $0, 2, -2, \dots$에서의 값이 모두 $0$이므로 $g_r = 0$입니다. 칸보다 좁은 봉우리는 보이지 않습니다.
:::
