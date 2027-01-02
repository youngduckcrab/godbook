---
title: 구간의 작은 부분의 전도율
title_en: A Small Inclusion in an Interval
aliases: [일차원 포함물, 계수가 바뀐 작은 구간, one-dimensional inclusion, small inclusion in an interval]
kind: proposition
field: ordinary-differential-equations
msc: ["34B05", "49Q12", "34E10"]
level: undergrad
summary: "양 끝을 0으로 고정한 구간의 방정식에서 작은 부분 구간의 전도율만 1에서 k로 바꿀 때, 해의 적분이 바뀌는 양을 정확히 구한다. 첫 계수는 원래 해의 기울기의 제곱에 (1 − k)/k를 곱한 것이고, k가 0으로 가면 한없이 커진다. 일차원에서는 작은 구멍도 구간을 끊기 때문이다."
requires: [continuous-function, derivative, riemann-integral, topological-derivative, annulus-with-linear-data, finitely-many-discontinuities, additivity-of-the-integral, antiderivative-and-integral-of-power, derivative-and-monotonicity, fundamental-theorem-of-calculus-second-form, mean-value-theorem, integration-by-parts, changing-finitely-many-values, function-diverges-to-infinity]
proof: full
sources:
  - ref: sturm-topological-sensitivities
    loc: "2절 Remark 2.7 (p.6)"
    checked: original
    note: "출처는 위상미분에서는 모양 미분에서와 달리 평균한 수반 상태가 섭동으로 바뀐 몫에서 오는 항 R이 대개 0이 아니라고 적고, 다른 문헌의 일차원 예를 그 보기로 든다. 그 예의 내용은 출처에 적혀 있지 않으며, 이 항목은 일차원에서 계수를 바꾸는 문제를 직접 푼 것이다."
  - ref: ammari-kang-voltage-potential-expansions
    loc: "1절의 식 (1.2), (1.3), Theorem 1.1과 그 뒤 문단 (pp.2–4)"
    checked: original
    note: "출처는 2차원과 3차원에서 전도율이 다른 작은 물체가 있는 문제를 다루고, 전개가 전도율이 0인 경우에도 성립한다고 적는다. (4)는 일차원에서는 사정이 다르다는 것을 보여 준다. 진술과 증명은 여기서 새로 적었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
연속은 [[continuous-function|연속함수]], 미분가능은 [[derivative|미분계수와 도함수]], 적분은 [[riemann-integral|리만 적분]], 첫 계수와 크기 함수는 [[topological-derivative|위상미분]]의 것이다. $0 < c < 1$이고 $k$는 양수이며, $\varepsilon$은 $\varepsilon < c$, $\varepsilon < 1 - c$인 양수라 하자. 함수 $\gamma_\varepsilon : [0, 1] \to \mathbb{R}$를 $c - \varepsilon < x < c + \varepsilon$이면 $\gamma_\varepsilon(x) = k$, 그 밖에서 $\gamma_\varepsilon(x) = 1$로 정한다.

**해.** 연속함수 $v : [0, 1] \to \mathbb{R}$가 다음을 만족할 때 전도율이 $\gamma_\varepsilon$인 문제의 **해**라 한다. $v(0) = v(1) = 0$이고, 모든 $x \in [0, 1]$에서 $p'(x) = -1$인 미분가능한 함수 $p : [0, 1] \to \mathbb{R}$가 있어, $0$, $1$, $c - \varepsilon$, $c + \varepsilon$이 아닌 $[0, 1]$의 모든 점 $x$에서 $v$가 미분가능하고 $\gamma_\varepsilon(x)v'(x) = p(x)$이다.

$\kappa = (1 - k)/k$로 쓴다. $u(x) = \frac{x(1 - x)}{2}$는 $[0, 1]$에서 $-u'' = 1$, $u(0) = u(1) = 0$을 만족하고 $u'(c) = \frac{1}{2} - c$이다.

1. (해) 전도율이 $\gamma_\varepsilon$인 문제의 해 $u_\varepsilon$은 꼭 하나 있다. $p(x) = A_\varepsilon - x$이고
   $$
   \begin{aligned}
   A_\varepsilon &= \frac{\frac{1}{2} + 2\varepsilon c\kappa}{1 + 2\varepsilon\kappa}, \\
   u_\varepsilon(x) &= \int_0^x \frac{A_\varepsilon - t}{\gamma_\varepsilon(t)}\,dt
   \end{aligned}
   $$
   이다. $k = 1$이면 $u_\varepsilon = u$이다.
2. (적분의 변화) $\int_0^1 u = \frac{1}{12}$이고
   $$
   \begin{aligned}
   &\int_0^1 u_\varepsilon - \int_0^1 u \\
   &\quad = \frac{2\varepsilon\kappa}{1 + 2\varepsilon\kappa}\Bigl( \frac{1}{2} - c \Bigr)^2 + \frac{2\kappa\varepsilon^3}{3}
   \end{aligned}
   $$
   이다.
3. (첫 계수) 바뀐 구간의 길이 $s(\varepsilon) = 2\varepsilon$에 대한 $\int_0^1 u_\varepsilon$의 $\int_0^1 u$에서의 첫 계수는
   $$
   \frac{1 - k}{k}\Bigl( \frac{1}{2} - c \Bigr)^2 = \frac{1 - k}{k}\,u'(c)^2
   $$
   이다.
4. ($k$가 작을 때) $\varepsilon$을 고정하면, $k$의 함수 $\int_0^1 u_\varepsilon$은 $0^+$에서 $\infty$로 발산한다. $c \ne \frac{1}{2}$이면 (3)의 첫 계수도 $k$의 함수로서 $0^+$에서 $\infty$로 발산한다.
:::

:::english
Let $0 < c < 1$, $k > 0$, $0 < \varepsilon < \min(c, 1 - c)$, and let $\gamma_\varepsilon = k$ on $(c - \varepsilon, c + \varepsilon)$ and $\gamma_\varepsilon = 1$ on the rest of $[0, 1]$. A **solution** is a continuous $v : [0, 1] \to \mathbb{R}$ with $v(0) = v(1) = 0$ for which there is a differentiable $p : [0, 1] \to \mathbb{R}$ with $p' = -1$ such that $v$ is differentiable and $\gamma_\varepsilon v' = p$ at every point other than $0$, $1$, $c - \varepsilon$, $c + \varepsilon$. Write $\kappa = (1 - k)/k$ and $u(x) = x(1 - x)/2$, so that $-u'' = 1$, $u(0) = u(1) = 0$ and $u'(c) = \frac{1}{2} - c$.

1. There is exactly one solution $u_\varepsilon$. Here $p(x) = A_\varepsilon - x$ with $A_\varepsilon = (\frac{1}{2} + 2\varepsilon c\kappa)/(1 + 2\varepsilon\kappa)$, and $u_\varepsilon(x) = \int_0^x (A_\varepsilon - t)/\gamma_\varepsilon(t)\,dt$. If $k = 1$ then $u_\varepsilon = u$.
2. $\int_0^1 u = \frac{1}{12}$ and $\int_0^1 u_\varepsilon - \int_0^1 u = \frac{2\varepsilon\kappa}{1 + 2\varepsilon\kappa}\bigl( \frac{1}{2} - c \bigr)^2 + \frac{2\kappa\varepsilon^3}{3}$.
3. With respect to $s(\varepsilon) = 2\varepsilon$ the first coefficient of $\int_0^1 u_\varepsilon$ at $\int_0^1 u$ is $\frac{1 - k}{k}\bigl( \frac{1}{2} - c \bigr)^2 = \frac{1 - k}{k}u'(c)^2$.
4. For fixed $\varepsilon$, $\int_0^1 u_\varepsilon$ diverges to $\infty$ as $k \to 0^+$. If $c \ne \frac{1}{2}$, so does the first coefficient in (3).
:::

## 직관

가는 막대의 양 끝을 온도 $0$으로 두고 막대 전체를 고르게 데우는 모습을 생각합시다. $u$는 온도이고, $p = \gamma_\varepsilon u_\varepsilon'$은 열의 흐름을 부호만 바꾼 것입니다. 전도율이 갑자기 바뀌는 곳에서도 흐름은 이어져야 하므로, $u_\varepsilon'$은 끊겨도 $p$는 끊기지 않습니다. 이것이 해의 정의에서 $p$를 막대 전체에서 미분가능한 함수로 둔 까닭입니다.

$k$를 고정하고 $\varepsilon$을 작게 잡으면 그 부분의 기울기는 원래 기울기의 약 $1/k$배가 됩니다. 구간은 일차원이라 흐름이 그 부분을 돌아갈 길이 없습니다. 그래서 $k$가 $0$에 가까우면 온도 차이가 그 부분에 쌓이고, 값이 한없이 커집니다. 평면에서는 흐름이 작은 원판을 돌아갈 수 있어서 사정이 다릅니다. [[annulus-with-linear-data|일차함수를 경계값으로 준 구멍 난 원판]]의 (4)에서 첫 계수의 비율은 $\frac{2(1 - k)}{1 + k}$였고, $k$가 $0$으로 가도 $2$로 갈 뿐입니다.

바꾸는 곳도 중요합니다. 가운데 $c = \frac{1}{2}$에서는 원래 기울기 $u'(c)$가 $0$이므로 첫 계수가 $0$입니다.

## 증명

:::idea
흐름 $p$는 $A - x$ 꼴이므로 남은 미지수는 $A$ 하나이고, $u_\varepsilon(1) = 0$이 그것을 정합니다. 적분은 부분적분으로 $x(A - x)/\gamma_\varepsilon$의 적분이 됩니다.
:::

:::hint
$1/\gamma_\varepsilon$은 $1$에 $(c - \varepsilon, c + \varepsilon)$에서만 $\kappa$를 더한 함수입니다. 필요한 적분은 $\int_0^1 \gamma_\varepsilon^{-1}$, $\int_0^1 t\gamma_\varepsilon^{-1}\,dt$, $\int_0^1 t^2\gamma_\varepsilon^{-1}\,dt$ 셋입니다.
:::

:::proof
$1/\gamma_\varepsilon$은 $(c - \varepsilon, c + \varepsilon)$에서 $1/k = 1 + \kappa$이고 그 밖에서 $1$이다. $g : [0, 1] \to \mathbb{R}$가 연속이면 $g/\gamma_\varepsilon$은 두 점 밖에서 연속이고 유계이므로 리만 적분가능하고([[finitely-many-discontinuities|불연속점이 유한 개인 함수의 적분가능성]]의 (3)), 구간을 나누어([[additivity-of-the-integral|적분의 구간 덧셈]]의 (1), (3))
$$
\int_0^1 \frac{g}{\gamma_\varepsilon} = \int_0^1 g + \kappa\int_{c - \varepsilon}^{c + \varepsilon} g
$$
이다. [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)에 의해
$$
\begin{aligned}
&\int_0^1 \frac{1}{\gamma_\varepsilon} = 1 + 2\varepsilon\kappa, \\
&\int_0^1 \frac{t}{\gamma_\varepsilon(t)}\,dt = \frac{1}{2} + 2\varepsilon c\kappa, \\
&\int_0^1 \frac{t^2}{\gamma_\varepsilon(t)}\,dt \\
&\quad = \frac{1}{3} + \kappa\Bigl( 2c^2\varepsilon + \frac{2\varepsilon^3}{3} \Bigr)
\end{aligned} \qquad (\ast)
$$
이다. $1/\gamma_\varepsilon > 0$이므로 $1 + 2\varepsilon\kappa > 0$이다. 실제로 $1 + 2\varepsilon\kappa = (1 - 2\varepsilon) + 2\varepsilon/k$이고 $2\varepsilon < c + (1 - c) = 1$이다.

**1의 증명.** $v$가 해이고 $p$가 그 함수라 하자. $p(x) + x$의 도함수는 $0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 어떤 실수 $A$가 있어 $p(x) = A - x$이다. $V(x) = \int_0^x \frac{A - t}{\gamma_\varepsilon(t)}\,dt$는 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (2)와 (3)에 의해 $[0, 1]$에서 연속이고, $0$, $1$, $c \pm \varepsilon$이 아닌 점에서 미분가능하며 도함수는 $p/\gamma_\varepsilon = v'$이다. 따라서 $v - V$는 연속이고 세 열린구간 $(0, c - \varepsilon)$, $(c - \varepsilon, c + \varepsilon)$, $(c + \varepsilon, 1)$에서 도함수가 $0$이다. [[mean-value-theorem|평균값 정리]]에 의해 $v - V$는 세 구간을 닫은 구간마다 상수이고, 이웃한 두 구간이 끝점을 함께 가지므로 $[0, 1]$에서 상수이다. $v(0) = V(0) = 0$이므로 $v = V$이다. $v(1) = 0$과 $(\ast)$에 의해
$$
A(1 + 2\varepsilon\kappa) - \Bigl( \frac{1}{2} + 2\varepsilon c\kappa \Bigr) = 0
$$
이므로 $A = A_\varepsilon$이다. 곧 해는 많아야 하나이고 진술의 식과 같다. 거꾸로 $A = A_\varepsilon$인 $V$와 $p(x) = A_\varepsilon - x$는 위에서 본 것에 의해 조건을 모두 만족하므로 해이다.

$k = 1$이면 $\kappa = 0$, $A_\varepsilon = \frac{1}{2}$이고 $u_\varepsilon(x) = \frac{x}{2} - \frac{x^2}{2} = u(x)$이다.

**2의 증명.** 세 닫힌구간 $[0, c - \varepsilon]$, $[c - \varepsilon, c + \varepsilon]$, $[c + \varepsilon, 1]$의 각각에서 $u_\varepsilon$은 이차 다항식과 같고, 안쪽의 점에서 $u_\varepsilon' = (A_\varepsilon - x)/\gamma_\varepsilon$이다. 구간마다 $x$와 그 다항식에 [[integration-by-parts|부분적분]]의 (1)을 쓰고 더하면, 가운데 두 점에서의 값은 서로 지워지고 $1 \cdot u_\varepsilon(1) = 0 \cdot u_\varepsilon(0) = 0$이므로
$$
\begin{aligned}
\int_0^1 u_\varepsilon &= -\int_0^1 \frac{x(A_\varepsilon - x)}{\gamma_\varepsilon(x)}\,dx \\
&= \int_0^1 \frac{x^2}{\gamma_\varepsilon(x)}\,dx \\
&\quad - A_\varepsilon\int_0^1 \frac{x}{\gamma_\varepsilon(x)}\,dx
\end{aligned}
$$
이다. 세 구간의 끝점에서는 다항식의 도함수와 $(A_\varepsilon - x)/\gamma_\varepsilon(x)$가 다를 수 있지만, 유한 개의 점에서 값을 바꾸어도 적분은 같다([[changing-finitely-many-values|유한 개의 값을 바꾼 함수의 적분]]의 (1)). $e = 2\varepsilon\kappa$로 쓰면 $(\ast)$에 의해
$$
\begin{aligned}
\int_0^1 u_\varepsilon &= \frac{1}{3} + ec^2 + \frac{2\kappa\varepsilon^3}{3} \\
&\quad - \frac{\bigl( \frac{1}{2} + ec \bigr)^2}{1 + e}
\end{aligned}
$$
이다. $k = 1$이면 $\kappa = e = 0$이므로 $\int_0^1 u = \frac{1}{3} - \frac{1}{4} = \frac{1}{12}$이다. 따라서 차는 $\frac{2\kappa\varepsilon^3}{3}$에
$$
\begin{aligned}
&\frac{1}{4} + ec^2 - \frac{\bigl( \frac{1}{2} + ec \bigr)^2}{1 + e} \\
&\quad = \frac{\bigl( \frac{1}{4} + ec^2 \bigr)(1 + e) - \bigl( \frac{1}{2} + ec \bigr)^2}{1 + e} \\
&\quad = \frac{e\bigl( \frac{1}{4} - c + c^2 \bigr)}{1 + e} = \frac{e\bigl( \frac{1}{2} - c \bigr)^2}{1 + e}
\end{aligned}
$$
을 더한 것이다.

**3의 증명.** (2)의 식을 $2\varepsilon$으로 나누면 $\frac{\kappa}{1 + 2\varepsilon\kappa}\bigl( \frac{1}{2} - c \bigr)^2 + \frac{\kappa\varepsilon^2}{3}$이고, $\varepsilon$이 $0$으로 갈 때 $\kappa\bigl( \frac{1}{2} - c \bigr)^2$으로 수렴한다.

**4의 증명.** $\kappa = k^{-1} - 1$은 $k$의 함수로서 $0^+$에서 $\infty$로 발산한다([[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (11)의 (ii), (9)의 (i)). $0 < k < 1$이면 $\kappa > 0$이므로 (2)의 오른쪽의 첫 항은 $0$ 이상이고, 둘째 항은 $\frac{2\varepsilon^3}{3}$과 $\kappa$의 곱이므로 $\infty$로 발산한다. 같은 항목의 (8)에 의해 합도 그렇다. $c \ne \frac{1}{2}$이면 (3)의 첫 계수는 양수 $\bigl( \frac{1}{2} - c \bigr)^2$과 $\kappa$의 곱이므로 $\infty$로 발산한다.
:::

## 예시와 반례

:::example[전도율을 절반으로 줄이는 자리]
$k = \frac{1}{2}$이면 $\kappa = 1$입니다. $c = \frac{1}{4}$이면 첫 계수는 $\frac{1}{16}$이고, $\varepsilon = \frac{1}{100}$일 때 해의 적분은 (2)에 의해 약 $0.00123$만큼 늘어납니다. $2\varepsilon$에 첫 계수를 곱한 값은 $0.00125$입니다. $c = \frac{1}{2}$이면 첫 계수는 $0$이고, 늘어나는 양은 $\frac{2\varepsilon^3}{3}$, 곧 약 $6.7 \times 10^{-7}$입니다.
:::

:::example[전도율을 높이는 경우]
$k > 1$이면 $-1 < \kappa < 0$이므로 $c \ne \frac{1}{2}$일 때 첫 계수는 음수이고, 해의 적분은 작은 $\varepsilon$에서 줄어듭니다. $k$가 한없이 커져도 $\kappa$는 $-1$보다 크므로 첫 계수는 $-u'(c)^2$보다 작아지지 않습니다.
:::

:::counterexample[흐름의 조건을 빼면 해가 하나가 아니다]
해의 정의에서 $p$를 구간 전체에서 미분가능한 함수로 요구하지 않고, 세 열린구간의 각각에서 $\gamma_\varepsilon v'$의 도함수가 $-1$이라고만 하면 해가 하나로 정해지지 않습니다. $b(0) = b(1) = 0$, $b(c - \varepsilon) = b(c + \varepsilon) = 1$이고 $[0, c - \varepsilon]$, $[c - \varepsilon, c + \varepsilon]$, $[c + \varepsilon, 1]$마다 일차함수인 연속함수 $b$를 생각합시다. 세 열린구간의 각각에서 $\gamma_\varepsilon b'$은 상수이므로, $u_\varepsilon + b$도 세 구간의 조건과 두 끝점의 조건을 만족합니다. $b$는 영함수가 아니므로 $u_\varepsilon$과 다른 함수입니다.
:::

## 확인 질문

:::check[이 문제에서 ε 대신 바뀐 구간의 길이 2ε으로 나눈 까닭은 무엇인가?]
길이로 나누면 첫 계수가 $\kappa u'(c)^2$으로 간단해지고, 평면에서 구멍의 넓이로 나누는 것과 같은 꼴이 됩니다. $\varepsilon$으로 나누면 [[topological-derivative|위상미분]]의 (2)에 의해 그 두 배를 얻습니다.
:::

:::check[c = 1/2일 때 0이 아닌 첫 계수를 얻는 크기 함수가 있는가?]
$k \ne 1$이면 있습니다. (2)에 의해 변화는 $\frac{2\kappa\varepsilon^3}{3}$이므로 $s(\varepsilon) = \varepsilon^3$에 대한 첫 계수는 $\frac{2\kappa}{3}$입니다. $k = 1$이면 변화가 모든 $\varepsilon$에서 $0$이므로 어떤 크기 함수를 써도 $0$입니다.
:::
