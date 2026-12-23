---
title: 함수 −x ln x
title_en: The Function −x ln x
aliases: [nlog, x log x, negMulLog, 엑스 로그 엑스]
kind: theorem
field: real-analysis
msc: ["26A09", "26A51", "94A17"]
level: undergrad
summary: 양수 x 에서 −x ln x 이고 0 에서 0 인 함수 nlog 를 정의한다. 이 함수는 0 이상인 실수 전체에서 연속이고 순오목이며, 곱을 나누는 등식과 최댓값, 그리고 두 수를 견주는 부등식 nlog(x) ≤ −x ln y + (y − x) 와 그 등호 조건을 갖는다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, square-root-exists, continuous-function, continuity-of-sum-and-product, derivative, differentiable-implies-continuous, derivative-rules, higher-derivative, natural-logarithm, laws-of-logarithm, exponential-function, convex-set, convex-function, convexity-by-derivatives]
proof: full
sources:
  - ref: mathlib4-information-theory
    loc: "NegMulLog.lean:45 (x log x 의 연속), 126 (그 이계도함수), 137 (그 순볼록), 164–222 (negMulLog 의 정의, 0 과 1 에서의 값, 부호, 곱, 연속, 도함수, 이계도함수), 224–237 (순오목, 1 − x 와의 비교); KullbackLeibler/KLFun.lean:52 (klFun), 148 (klFun_nonneg), 150 (klFun_eq_zero_iff)"
    checked: original
    note: "출처의 negMulLog(164행)는 모든 실수 x 에서 −x · log x 이고, 0 에서의 값이 0 인 것은 그 라이브러리의 로그가 0 에서 0 으로 정해져 있어서이다. 이 사이트의 ln 은 양수에서만 정해지므로 0 에서의 값을 따로 정했다. (1)의 연속은 출처의 continuous_negMulLog, 부호는 negMulLog_nonneg(0 ≤ x ≤ 1 에서 0 이상), (2)는 deriv_negMulLog 와 deriv2_negMulLog, (3)은 strictConcaveOn_negMulLog, (4)는 negMulLog_mul 이다. (6)에서 y = 1 로 둔 것이 negMulLog_le_one_sub_self 와 negMulLog_lt_one_sub_self 이다. KLFun.lean 의 klFun(x) = x log x + 1 − x 가 0 ≤ x 에서 0 이상이고 x = 1 에서만 0 이라는 두 보조정리도 같은 내용이다. 증명은 옮기지 않고 이 사이트의 항목으로 다시 썼다. 반례 '$0$에서의 미분계수'의 사실은 출처의 differentiableAt_negMulLog_iff 가 담고 있다."
  - ref: galvin-entropy-and-counting
    loc: "2.1절의 Definition 2.1 바로 뒤의 문장 (p.3)"
    checked: original
    note: "출처는 0 log 0 = 0 이라는 약속(convention)을 두고 밑이 2 인 로그를 쓴다. 이 항목은 같은 값을 함수의 정의에 넣었다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "14절 (14.2) 다음의 문장 (p.139), 22절 각주 400 (p.203)"
    checked: original
    note: "각주 400 의 함수 η 는 양수에서 −x log x 이고 0 에서 0 인 함수로, 이 항목의 정의와 같다. p.139 에서는 x log x 가 0 에서 0 이라고 두며 연속으로 보아도 되고 정의로 보아도 된다고 적는다. (1)의 연속이 앞의 말에 해당한다."
  - ref: infotheo-rocq-formalization
    loc: "lib/realType_ln.v:463 (xlnx), 465 (xlnx_0), 468 (xlnx_1), 471 (xlnx_neg), 474 (continuous_at_xlnx), 590 (xlnx_sdecreasing_0_Rinv_e); probability/divergence.v:43 (div_diff_ub), 65 (log_id_diff)"
    checked: original
    note: "출처의 xlnx 는 양수에서 x ln x 이고 그 밖에서는 0 인 함수로, 0 이상인 실수에서 이 항목의 함수에 −1 을 곱한 것이다. 0 과 1 에서의 값, 0 과 1 사이에서의 부호, 연속이 (1)에 해당한다. 590행은 0 부터 exp(−1) 까지 xlnx 가 순감소한다는 것이다. divergence.v 의 43행과 65행은 (6)의 부등식과 등호 조건이며 밑이 2 인 로그로 적혀 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}_{>0}$과 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이고 $\exp$는 [[exponential-function|지수함수]]의 것이다. $[0, \infty) = \{x \in \mathbb{R} : 0 \le x\}$로 쓴다. 이것은 [[interval|구간]]이다. 연속은 [[continuous-function|연속함수]]의 것이고, 도함수와 이계도함수는 [[derivative|미분계수와 도함수]]와 [[higher-derivative|고계 도함수]]의 것이며, 순오목은 [[convex-function|볼록함수]]의 것이다.

**함수 $\operatorname{nlog}$.** 함수 $\operatorname{nlog} : [0, \infty) \to \mathbb{R}$를
$$
\begin{aligned}
&\operatorname{nlog}(x) = -x \ln x \quad (0 < x), \\
&\operatorname{nlog}(0) = 0
\end{aligned}
$$
으로 정한다.

다음이 성립한다.

1. (연속과 부호) $\operatorname{nlog}$는 연속함수이다. $\operatorname{nlog}(0) = \operatorname{nlog}(1) = 0$이고, $0 < x < 1$이면 $0 < \operatorname{nlog}(x)$이며, $1 < x$이면 $\operatorname{nlog}(x) < 0$이다. 또 $0 < x < 1$이면 $\operatorname{nlog}(x) < 2\sqrt{x}$이다.
2. (도함수) $\operatorname{nlog}$를 $\mathbb{R}_{>0}$으로 제한한 함수는 2번 미분가능하고, $x \in \mathbb{R}_{>0}$에서 그 도함수의 값은 $-\ln x - 1$, 이계도함수의 값은 $-x^{-1}$이다.
3. (순오목) $\operatorname{nlog}$는 $[0, \infty)$에서 순오목이다. 특히 $x, y \ge 0$, $x \ne y$, $0 < t < 1$이면 $(1 - t)\operatorname{nlog}(x) + t\operatorname{nlog}(y) < \operatorname{nlog}\bigl((1 - t)x + ty\bigr)$이다.
4. (곱) 모든 $x, y \ge 0$에서
   $$
   \begin{aligned}
   &\operatorname{nlog}(xy) \\
   &\quad = y\operatorname{nlog}(x) + x\operatorname{nlog}(y)
   \end{aligned}
   $$
   이다.
5. (최댓값) 모든 $x \ge 0$에서 $\operatorname{nlog}(x) \le \exp(-1)$이고, 등호가 성립하는 것은 정확히 $x = \exp(-1)$일 때이다.
6. (두 수의 비교) $x \ge 0$이고 $y > 0$이면
   $$
   \operatorname{nlog}(x) \le -x \ln y + (y - x)
   $$
   이고, 등호가 성립하는 것은 정확히 $x = y$일 때이다. 특히 $y = 1$로 두면 $\operatorname{nlog}(x) \le 1 - x$이고, 등호는 정확히 $x = 1$일 때 성립한다.
:::

:::english
$\mathbb{R}_{>0}$ and the natural logarithm $\ln$ are as in the entry on the natural logarithm, and $\exp$ is the exponential function. We write $[0, \infty) = \{x \in \mathbb{R} : 0 \le x\}$, which is an interval. Continuity, first and second derivatives, and strict concavity are as in the entries on continuous functions, derivatives, higher derivatives, and convex functions.

**The function $\operatorname{nlog}$.** Define $\operatorname{nlog} : [0, \infty) \to \mathbb{R}$ by $\operatorname{nlog}(x) = -x \ln x$ for $0 < x$ and $\operatorname{nlog}(0) = 0$.

1. (Continuity and sign) $\operatorname{nlog}$ is continuous. We have $\operatorname{nlog}(0) = \operatorname{nlog}(1) = 0$; if $0 < x < 1$ then $0 < \operatorname{nlog}(x)$, and if $1 < x$ then $\operatorname{nlog}(x) < 0$. Moreover, if $0 < x < 1$ then $\operatorname{nlog}(x) < 2\sqrt{x}$.
2. (Derivatives) The restriction of $\operatorname{nlog}$ to $\mathbb{R}_{>0}$ is twice differentiable, and at $x \in \mathbb{R}_{>0}$ its derivative is $-\ln x - 1$ and its second derivative is $-x^{-1}$.
3. (Strict concavity) $\operatorname{nlog}$ is strictly concave on $[0, \infty)$. In particular, if $x, y \ge 0$, $x \ne y$, and $0 < t < 1$, then $(1 - t)\operatorname{nlog}(x) + t\operatorname{nlog}(y) < \operatorname{nlog}\bigl((1 - t)x + ty\bigr)$.
4. (Products) For all $x, y \ge 0$, $\operatorname{nlog}(xy) = y\operatorname{nlog}(x) + x\operatorname{nlog}(y)$.
5. (Maximum) For all $x \ge 0$, $\operatorname{nlog}(x) \le \exp(-1)$, with equality exactly when $x = \exp(-1)$.
6. (Comparing two numbers) If $x \ge 0$ and $y > 0$, then
   $$
   \operatorname{nlog}(x) \le -x \ln y + (y - x),
   $$
   with equality exactly when $x = y$. In particular, taking $y = 1$, we get $\operatorname{nlog}(x) \le 1 - x$, with equality exactly when $x = 1$.
:::

## 직관

$x$가 $0$에 가까워지면 $\ln x$는 음수 쪽으로 끝없이 내려가지만, 곱해진 $x$가 더 빨리 $0$으로 가서 곱 $x \ln x$는 $0$으로 갑니다. 그래서 $\operatorname{nlog}(0) = 0$은 마음대로 붙인 값이 아니라 함수를 이어 붙이는 단 하나의 값입니다. (1)의 $2\sqrt{x}$는 얼마나 빨리 $0$으로 가는지를 재는 간단한 어림입니다.

그래프는 $0$에서 출발해 $\exp(-1) \approx 0.3679$에서 가장 높아졌다가 $1$에서 다시 $0$이 되고, 그 뒤로는 음수입니다. 가장 높은 곳의 높이도 $\exp(-1)$입니다.

(6)의 오른쪽을 $x$의 함수로 보면 $\operatorname{nlog}$의 $y$에서의 접선입니다. 도함수가 $-\ln y - 1$이고 $y$에서의 값이 $-y \ln y$이므로, 접선은 $-y \ln y + (-\ln y - 1)(x - y) = -x \ln y + (y - x)$입니다. 순오목인 함수의 그래프는 접점을 빼면 접선 아래에 있다는 것이 (6)이고, $y$를 $\exp(-1)$로 잡으면 접선이 수평이 되어 (5)가 됩니다.

(4)는 로그가 곱을 합으로 바꾸는 성질의 흔적입니다. $x$나 $y$가 $0$이어도 그대로 성립해서, 경우를 나누지 않고 쓸 수 있습니다.

## 증명

:::idea
연속은 $0$에서만 따지면 되고, $\ln$의 어림 $\ln u \le u - 1$을 $u = 1/\sqrt{x}$에 쓰면 $\operatorname{nlog}(x) < 2\sqrt{x}$를 얻는다. 순오목은 양수 위에서는 이계도함수로, 끝점 $0$이 들어가는 경우는 (4)로 직접 본다. (6)은 $\ln(y/x) \le y/x - 1$에 $x$를 곱한 것이고, (5)는 (6)의 $y = \exp(-1)$이다.
:::

:::hint
$x > 0$이면 $s = \sqrt{x}$로 두고 $\ln x = 2 \ln s$를 써 보세요.
:::

:::hint
$x > 0$, $0 < t < 1$일 때 $\operatorname{nlog}(tx)$를 (4)로 펼치면 $t\operatorname{nlog}(x)$보다 얼마나 큰지 바로 보입니다.
:::

:::proof
[[natural-logarithm|자연로그]]와 [[laws-of-logarithm|로그의 성질]]의 번호를 "자연로그의 (6)", "로그의 (2)"처럼 쓴다. 부등식의 계산은 [[order-properties-of-reals|실수의 순서의 성질]]을, 등식의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]을 쓴다.

**(1)의 부호와 어림.** $\operatorname{nlog}(0) = 0$은 정의이고, 자연로그의 (1)에 의해 $\operatorname{nlog}(1) = -\ln 1 = 0$이다. $0 < x$이면 $\operatorname{nlog}(x)$는 양수 $x$와 $-\ln x$의 곱이므로, 자연로그의 (3)에 의해 $0 < x < 1$이면 양수이고 $1 < x$이면 음수이다. $0 < x < 1$이라 하고 $s = \sqrt{x}$로 두자. [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $0 < s$이고 $x = ss$이다. 로그의 (1)과 (2)에 의해 $-\ln x = -2 \ln s = 2 \ln(s^{-1})$이고, 자연로그의 (6)에 의해 $\ln(s^{-1}) \le s^{-1} - 1 < s^{-1}$이다. 따라서
$$
\begin{aligned}
\operatorname{nlog}(x) &= 2ss \ln(s^{-1}) \\
&< 2ss\,s^{-1} = 2s = 2\sqrt{x}
\end{aligned}
$$
이다.

**(1)의 연속.** $c > 0$이라 하자. $A = \{x \in [0, \infty) : |x - c| < c\}$의 원소는 모두 양수이다. $x$에서의 값이 $-x \ln x$인 함수 $\mathbb{R}_{>0} \to \mathbb{R}$는 자연로그의 (2), [[continuous-function|연속함수]]의 (4), [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 연속함수이고, $\operatorname{nlog}|_A$는 그 제한이다. 연속함수의 (5)에 의해 $\operatorname{nlog}|_A$는 $c$에서 연속이고, 연속함수의 (6)에 의해 $\operatorname{nlog}$도 $c$에서 연속이다.

$c = 0$이라 하고 $\lambda > 0$을 실수라 하자. $\delta = \min\{1, \lambda^2/4\}$로 두면 $\delta > 0$이다. $x \in [0, \infty)$이고 $|x - 0| < \delta$라 하자. $x = 0$이면 $\operatorname{nlog}(x) - \operatorname{nlog}(0) = 0$이다. $x > 0$이면 $0 < x < 1$이므로 위의 어림에 의해 $0 < \operatorname{nlog}(x) < 2\sqrt{x}$이고, $x < \lambda^2/4$에서 제곱근의 존재의 (2)에 의해 $\sqrt{x} < \lambda/2$이다. 어느 경우에나 $|\operatorname{nlog}(x) - \operatorname{nlog}(0)| < \lambda$이다.

**(2)의 증명.** $g$를 $\operatorname{nlog}$의 $\mathbb{R}_{>0}$으로의 제한이라 하자. $x$에서의 값이 $x$인 함수의 도함수는 값이 $1$인 상수함수이고([[derivative|미분계수와 도함수]]), $\ln'(x) = x^{-1}$이다(자연로그의 (2)). [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 $g$는 미분가능하고 $g'(x) = -(x \cdot x^{-1} + \ln x) = -\ln x - 1$이다. 같은 (6)에 의해 $g'$은 미분가능하고 그 도함수의 값은 $-x^{-1}$이다. [[higher-derivative|고계 도함수]]의 (4)와 (1)에 의해 $g$는 2번 미분가능하고 $g''(x) = -x^{-1}$이다.

**(4)의 증명.** $x = 0$이면 $xy = 0$이고 양쪽은 모두 $0$이다. $y = 0$일 때도 같다. $x, y > 0$이면 로그의 (1)에 의해
$$
\begin{aligned}
\operatorname{nlog}(xy) &= -xy(\ln x + \ln y) \\
&= y(-x \ln x) + x(-y \ln y)
\end{aligned}
$$
이다.

**(3)의 증명.** $[0, \infty)$는 구간이므로 [[convex-set|볼록집합]]의 (4)에 의해 볼록집합이다. $x, y \ge 0$, $x \ne y$, $0 < t < 1$이라 하자.

$x$와 $y$가 모두 양수이면, (2)에 의해 모든 $z > 0$에서 $g''(z) = -z^{-1} < 0$이므로 [[convexity-by-derivatives|도함수로 보는 볼록]]의 (4)에 의해 $g$는 순오목이고, 원하는 부등식이 성립한다.

$x = 0$이면 $y > 0$이고 $(1 - t)x + ty = ty$이다. (4)와 (1)에 의해
$$
\begin{aligned}
\operatorname{nlog}(ty) &= y\operatorname{nlog}(t) + t\operatorname{nlog}(y) \\
&> t\operatorname{nlog}(y)
\end{aligned}
$$
이고, $(1 - t)\operatorname{nlog}(0) = 0$이므로 원하는 부등식이다. $y = 0$이면 $x > 0$이고, $t$ 대신 $1 - t$로 같은 계산을 하면 된다.

**(6)의 증명.** $x = 0$이면 왼쪽은 $0$이고 오른쪽은 $y > 0$이므로 부등호가 $<$로 성립하고, $x \ne y$이다. $x > 0$이면 자연로그의 (6)을 양수 $yx^{-1}$에 써서 $\ln(yx^{-1}) \le yx^{-1} - 1$이고, 등호는 정확히 $yx^{-1} = 1$, 곧 $x = y$일 때 성립한다. 로그의 (2)에 의해 왼쪽은 $\ln y - \ln x$이다. 양수 $x$를 곱하면 $x \ln y - x \ln x \le y - x$이고, 옮겨 적으면 원하는 부등식이다. $x > 0$을 곱했으므로 등호가 성립하는 경우는 바뀌지 않는다. $y = 1$이면 $\ln y = 0$이다.

**(5)의 증명.** (6)에서 $y = \exp(-1)$로 두자. [[exponential-function|지수함수]]의 (1)에 의해 $y > 0$이고 $\ln y = -1$이므로 오른쪽은 $x + (\exp(-1) - x) = \exp(-1)$이다. 등호는 정확히 $x = \exp(-1)$일 때 성립한다.
:::

## 예시와 반례

:::example[$1/2$과 $1/4$에서 같은 값]
$\operatorname{nlog}(1/2) = \frac{1}{2}\ln 2$이고 $\operatorname{nlog}(1/4) = \frac{1}{4}\ln 4 = \frac{1}{4} \cdot 2\ln 2 = \frac{1}{2}\ln 2$입니다. 두 값은 약 $0.3466$으로 같습니다. 가장 높은 곳 $\exp(-1) \approx 0.3679$이 $1/4$과 $1/2$ 사이에 있으니, 양쪽 비탈의 같은 높이에 있는 두 점입니다.
:::

:::example[(4)로 하는 계산]
$\frac{1}{8} = \frac{1}{2} \cdot \frac{1}{4}$이므로 (4)에 의해
$$
\begin{aligned}
\operatorname{nlog}\bigl(\tfrac{1}{8}\bigr) &= \tfrac{1}{4}\operatorname{nlog}\bigl(\tfrac{1}{2}\bigr) + \tfrac{1}{2}\operatorname{nlog}\bigl(\tfrac{1}{4}\bigr) \\
&= \tfrac{1}{8}\ln 2 + \tfrac{1}{4}\ln 2 = \tfrac{3}{8}\ln 2
\end{aligned}
$$
입니다. 바로 계산한 $\frac{1}{8}\ln 8 = \frac{3}{8}\ln 2$와 같습니다.
:::

:::counterexample[$0$에서의 미분계수]
(2)는 양수에서만 말합니다. $0$에서는 $x > 0$일 때 차분몫이
$$
\frac{\operatorname{nlog}(x) - \operatorname{nlog}(0)}{x} = -\ln x
$$
이고, [[laws-of-logarithm|로그의 성질]]의 (5)에 의해 $0$에 가까운 $x$에서 이 값은 얼마든지 커집니다. 그래서 $\operatorname{nlog}$는 $0$에서 연속이지만 미분가능하지 않습니다. 그래프가 $0$에서 수직으로 서서 출발하는 모양입니다.
:::

## 확인 질문

:::check[$x, y \ge 0$일 때 $\operatorname{nlog}(x + y) \le \operatorname{nlog}(x) + \operatorname{nlog}(y)$인가?]
그렇습니다. $x = 0$이거나 $y = 0$이면 등호입니다. 둘 다 양수이면 $\ln$이 순증가이므로 $\ln x < \ln(x + y)$이고 $\ln y < \ln(x + y)$입니다. 따라서 $-(x + y)\ln(x + y) = -x\ln(x + y) - y\ln(x + y) < -x \ln x - y \ln y$입니다.
:::

:::check[(6)에서 $y = 0$을 뺀 까닭은 무엇인가?]
$\ln y$가 정해지지 않기 때문입니다. $x = 0$, $y = 0$이라면 $x \ln y$를 $0$으로 읽어 볼 수도 있겠지만, $x > 0$이고 $y$가 $0$으로 가면 오른쪽의 $-x \ln y$가 끝없이 커져서 $y = 0$에 줄 실숫값이 없습니다.
:::
