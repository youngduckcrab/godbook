---
title: 최량 근사와 르베그 상수의 예
title_en: Examples of Best Approximation and Lebesgue Constants
aliases: [절댓값 함수의 최량 근사, 지수함수의 최량 근사, 볼록한 함수의 일차 최량 근사, 최량 근사 오차의 두 쪽 어림, best approximation of the absolute value, best linear approximation of a convex function, two-sided bounds for the best approximation error]
kind: theorem
field: numerical-analysis
msc: ["41A50", "41A10", "41A05"]
level: undergrad
summary: 절댓값 함수의 삼차 이하의 최량 근사와 이계도함수가 양수인 함수의 일차 이하의 최량 근사를 교대 정리로 구한다. 도함수의 크기로 최량 근사 오차를 위아래에서 어림하고, 마디가 두세 개일 때의 르베그 상수를 셈한다.
requires: [alternation-theorem, best-uniform-approximation, lebesgue-constant, minimality-of-chebyshev-polynomials, chebyshev-polynomials, polynomial-interpolation, interpolation-error-formula, polynomial-function, finite-sums-of-functions, higher-derivative, derivative-and-monotonicity, mean-value-theorem, intermediate-value-theorem, exponential-function, natural-logarithm, real-power, factorial-from-zero, square-root-exists, absolute-value, interval]
proof: full
sources:
  - ref: sachdeva-vishnoi-approximation-theory
    loc: "2.1 Uniform Approximations, p.6; p.12–13 (유리함수로 하는 근사를 소개하는 글)"
    checked: original
    note: "출처는 드라발레푸생의 정리로 최량 근사 오차를 정하는 방법을 말하고, tᵈ 가 아닌 다른 함수에서는 가장 좋은 다항식을 구하기 어려운 것이 보통이라고 적는다. 이 항목의 (1), (2)는 직접 구할 수 있는 경우이다. p.13 은 [−1, 1] 에서 |x| 의 d 차 최량 근사의 오차가 1/d 의 크기라고 증명 없이 적고, (1)은 d 가 3 이하일 때의 정확한 값이다."
  - ref: demanet-townsend-extrapolation
    loc: "2. How bad is equally spaced polynomial interpolation?, Definition 2.1 (p.7)"
    checked: original
    note: "(4)가 셈하는 수의 정의이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
최량 근사와 $E_n(f)$는 [[best-uniform-approximation|고른 노름의 최량 근사]], 교대점은 [[alternation-theorem|교대 정리]], $\operatorname{Leb}(X)$는 [[lebesgue-constant|르베그 상수]], 체비쇼프 마디는 [[minimality-of-chebyshev-polynomials|체비쇼프 다항식의 극값 성질]]의 (3)의 것이다. $a < b$는 실수이다.

1. (절댓값 함수) $[-1, 1]$에서 $f(x) = |x|$라 하자. $\mathcal{P}_0$과 $\mathcal{P}_1$에서의 최량 근사는 모두 $\tfrac{1}{2}t^0$이고 $E_0(f) = E_1(f) = \tfrac{1}{2}$이다. $\mathcal{P}_2$와 $\mathcal{P}_3$에서의 최량 근사는 모두 $t^2 + \tfrac{1}{8}t^0$이고 $E_2(f) = E_3(f) = \tfrac{1}{8}$이다.
2. (일차 이하의 최량 근사) $f : [a, b] \to \mathbb{R}$가 $2$번 미분가능하고 $[a, b]$의 모든 $x$에서 $f''(x) > 0$이라 하자. $\alpha = \dfrac{f(b) - f(a)}{b - a}$로 두면 $a < c < b$이고 $f'(c) = \alpha$인 $c$가 정확히 하나 있다. $\mathcal{P}_1$에서의 $f$의 최량 근사 $p$와 그 오차는 다음과 같고, 교대점은 $a$, $c$, $b$이다.
   $$
   \begin{aligned}
   p(x) &= \alpha x - \tfrac{1}{2}\alpha(a + c) \\
   &\quad + \tfrac{1}{2}\bigl(f(a) + f(c)\bigr), \\
   E_1(f) &= \tfrac{1}{2}\alpha(c - a) \\
   &\quad + \tfrac{1}{2}\bigl(f(a) - f(c)\bigr)
   \end{aligned}
   $$
3. (오차의 두 쪽 어림) $n \ge 0$이 정수이고 $f : [a, b] \to \mathbb{R}$가 $n + 1$번 미분가능하며, $0 \le \mu \le K$인 실수 $\mu$, $K$가 $[a, b]$의 모든 $x$에서 $\mu \le |f^{(n+1)}(x)| \le K$를 만족한다고 하자. 그러면
   $$
   \begin{aligned}
   &\frac{2\mu}{(n + 1)!}\Bigl(\frac{b-a}{4}\Bigr)^{n+1} \\
   &\quad \le E_n(f) \\
   &\quad \le \frac{2K}{(n + 1)!}\Bigl(\frac{b-a}{4}\Bigr)^{n+1}
   \end{aligned}
   $$
   이다. 특히 $[-1, 1]$에서 $f(x) = \exp(x)$이면
   $$
   \begin{aligned}
   \frac{e^{-1}}{2^n(n+1)!} &\le E_n(f) \\
   &\le \frac{e}{2^n(n+1)!}
   \end{aligned}
   $$
   이다.
4. (작은 르베그 상수) $[-1, 1]$에서 마디 $-1$, $1$의 르베그 상수는 $1$이고, 마디 $-1$, $0$, $1$의 르베그 상수는 $\tfrac{5}{4}$이다. 체비쇼프 마디의 르베그 상수는 $n = 1$이면 $\sqrt{2}$, $n = 2$이면 $\tfrac{5}{3}$이다.
:::

:::english
Best approximations and $E_n(f)$ are those of the entry on best uniform approximation, alternation points those of the alternation theorem, $\operatorname{Leb}(X)$ that of the entry on the Lebesgue constant, and Chebyshev nodes those of (3) of the entry on extremal properties of Chebyshev polynomials. Let $a < b$ be real numbers.

1. (Absolute value) Let $f(x) = |x|$ on $[-1, 1]$. The best approximations in $\mathcal{P}_0$ and in $\mathcal{P}_1$ are both $\tfrac{1}{2}t^0$, and $E_0(f) = E_1(f) = \tfrac{1}{2}$. The best approximations in $\mathcal{P}_2$ and in $\mathcal{P}_3$ are both $t^2 + \tfrac{1}{8}t^0$, and $E_2(f) = E_3(f) = \tfrac{1}{8}$.
2. (Best approximation of degree at most one) Let $f : [a, b] \to \mathbb{R}$ be twice differentiable with $f''(x) > 0$ for all $x$ in $[a, b]$. Put $\alpha = \dfrac{f(b) - f(a)}{b - a}$. There is exactly one $c$ with $a < c < b$ and $f'(c) = \alpha$. The best approximation $p$ of $f$ in $\mathcal{P}_1$ and its error are as follows, and the alternation points are $a$, $c$, $b$.
   $$
   \begin{aligned}
   p(x) &= \alpha x - \tfrac{1}{2}\alpha(a + c) \\
   &\quad + \tfrac{1}{2}\bigl(f(a) + f(c)\bigr), \\
   E_1(f) &= \tfrac{1}{2}\alpha(c - a) \\
   &\quad + \tfrac{1}{2}\bigl(f(a) - f(c)\bigr)
   \end{aligned}
   $$
3. (Two-sided bounds for the error) Let $n \ge 0$ be an integer, let $f : [a, b] \to \mathbb{R}$ be $n + 1$ times differentiable, and let real numbers $0 \le \mu \le K$ satisfy $\mu \le |f^{(n+1)}(x)| \le K$ for all $x$ in $[a, b]$. Then
   $$
   \begin{aligned}
   &\frac{2\mu}{(n + 1)!}\Bigl(\frac{b-a}{4}\Bigr)^{n+1} \\
   &\quad \le E_n(f) \\
   &\quad \le \frac{2K}{(n + 1)!}\Bigl(\frac{b-a}{4}\Bigr)^{n+1}.
   \end{aligned}
   $$
   In particular, if $f(x) = \exp(x)$ on $[-1, 1]$, then
   $$
   \begin{aligned}
   \frac{e^{-1}}{2^n(n+1)!} &\le E_n(f) \\
   &\le \frac{e}{2^n(n+1)!}.
   \end{aligned}
   $$
4. (Small Lebesgue constants) On $[-1, 1]$ the Lebesgue constant of the nodes $-1$, $1$ is $1$, and that of the nodes $-1$, $0$, $1$ is $\tfrac{5}{4}$. The Lebesgue constant of the Chebyshev nodes is $\sqrt{2}$ for $n = 1$ and $\tfrac{5}{3}$ for $n = 2$.
:::

## 직관

교대 정리는 최량 근사를 찾는 방법이라기보다 찾은 것을 확인하는 방법입니다. 후보를 하나 짐작하고 오차가 $n + 2$개의 점에서 같은 높이로 번갈아 나는지 보면 됩니다. (1)과 (2)가 그렇게 합니다.

(2)의 그림은 이렇습니다. 아래로 볼록한 그래프의 두 끝을 잇는 현을 긋고, 현과 나란한 접선을 긋습니다. 그래프는 두 평행선 사이에 끼고, 한가운데의 평행선이 최량 근사입니다. 두 끝에서는 그래프가 이 직선보다 위에, 접점에서는 아래에 같은 만큼 떨어져 있습니다.

최량 근사를 식으로 구할 수 없는 함수에서도 (3)은 그 오차가 어느 범위에 있는지 알려 줍니다. $n + 1$계 도함수의 크기가 구간에서 크게 변하지 않으면 두 어림의 비도 크지 않습니다. 위쪽 어림은 체비쇼프 마디의 보간이 주므로, $\mu > 0$이면 체비쇼프 보간의 오차가 가장 좋은 것의 $K/\mu$배를 넘지 않습니다.

## 증명

:::idea
(1)과 (2)는 교대점을 찾아 교대 정리의 (1)과 (2)를 쓴다. (3)의 위쪽은 체비쇼프 마디에서의 보간 오차이고, 아래쪽은 최량 근사가 오차의 부호가 바뀌는 점들에서의 보간다항식이라는 것을 쓴다. (4)는 라그랑주 다항함수를 직접 적는다.
:::

:::hint
(1)에서 $u = |x|$로 두면 $u - u^2 - \tfrac{1}{8}$은 $0 \le u \le 1$에서 어디에서 가장 크고 어디에서 가장 작은가?
:::

:::hint
(3)의 아래쪽에서, 교대점 $n + 2$개 사이에 오차가 $0$인 점은 몇 개 있는가? 그 점들을 마디로 하면 최량 근사는 무엇인가?
:::

:::proof
**(1).** $p = \tfrac{1}{2}t^0$이면 $|x| - \tfrac{1}{2}$은 $[-1, 1]$에서 절댓값이 $\tfrac{1}{2}$ 이하이고 $-1$, $0$, $1$에서 $\tfrac{1}{2}$, $-\tfrac{1}{2}$, $\tfrac{1}{2}$이다. $n = 1$의 교대점 세 개이고, 앞의 두 개는 $n = 0$의 교대점이다. $p = t^2 + \tfrac{1}{8}t^0$이면 $u = |x|$에서 오차는 $u - u^2 - \tfrac{1}{8}$이다. $0 \le u \le 1$에서 $0 \le u - u^2 = \tfrac{1}{4} - (u - \tfrac{1}{2})^2 \le \tfrac{1}{4}$이므로 오차의 절댓값은 $\tfrac{1}{8}$ 이하이고, $-1$, $-\tfrac{1}{2}$, $0$, $\tfrac{1}{2}$, $1$에서 차례로 $-\tfrac{1}{8}$, $\tfrac{1}{8}$, $-\tfrac{1}{8}$, $\tfrac{1}{8}$, $-\tfrac{1}{8}$이다. $n = 3$의 교대점 다섯 개이고, 앞의 네 개는 $n = 2$의 교대점이다. 교대 정리의 (1)과 (2)가 결론이다.

**(2).** [[mean-value-theorem|평균값 정리]]에 의해 $a < c < b$이고 $f'(c) = \alpha$인 $c$가 있다. $f'' > 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $f'$은 순증가이고 $c$는 하나뿐이다. $e = f - p$로 두면 $e'(x) = f'(x) - \alpha$는 $a \le x < c$에서 음수, $c < x \le b$에서 양수이다. 같은 항목의 (3)을 $[a, c]$와 $[c, b]$에 쓰면 $e$는 $[a, c]$에서 단조감소, $[c, b]$에서 단조증가이므로 $[a, b]$에서 $e(c) \le e(x) \le \max\{e(a), e(b)\}$이다. $\alpha$의 정의에 의해 $e(b) - e(a) = f(b) - f(a) - \alpha(b - a) = 0$이고, 상수항을 넣어 셈하면
$$
\begin{aligned}
e(a) &= \tfrac{1}{2}\bigl(f(a) - f(c) + \alpha(c - a)\bigr), \\
e(c) &= -e(a)
\end{aligned}
$$
이다. $e(c) \le e(a)$이므로 $e(a) \ge 0$이고, $[a, b]$에서 $|e| \le e(a)$이다. 따라서 $\lVert e \rVert_\infty = e(a)$이고 $a < c < b$는 교대점이다. 교대 정리의 (1)과 (2)에 의해 $p$가 최량 근사이고, (3)을 $n = 1$에 쓰면 교대점은 이것뿐이다.

**(3).** *위쪽.* $X$를 $[a, b]$의 $n + 1$개의 체비쇼프 마디라 하자. [[interpolation-error-formula|보간 오차의 식과 꺾은선 보간]]의 (4)와 체비쇼프 다항식의 극값 성질의 (3)(i)에 의해 $[a, b]$의 모든 $x$에서
$$
\begin{aligned}
&|f(x) - P_X f(x)| \\
&\quad \le \frac{K}{(n+1)!} \cdot 2\Bigl(\frac{b-a}{4}\Bigr)^{n+1}
\end{aligned}
$$
이고, $P_X f \in \mathcal{P}_n$이다.

*아래쪽.* $p$를 $\mathcal{P}_n$에서의 $f$의 최량 근사, $E = E_n(f)$라 하자. $E = 0$이면 $f$는 $\mathcal{P}_n$의 원소의 제한이고 [[higher-derivative|고계 도함수]]의 (5)와 (8)(ii)에 의해 $f^{(n+1)}$은 모든 점에서 $0$이므로 $\mu = 0$이고 부등식이 성립한다. $E > 0$이라 하자. 교대 정리의 (1)의 교대점 $x_0 < \cdots < x_{n+1}$에서 $f - p$는 $0$이 아니고 부호가 번갈아 나므로, [[intermediate-value-theorem|사잇값 정리]]의 (3)에 의해 $0 \le j \le n$인 $j$마다 $x_j < y_j < x_{j+1}$이고 $f(y_j) = p(y_j)$인 $y_j$가 있다. $y_0, \dots, y_n$을 마디로 하는 열을 $Y$라 하면 $p = P_Y f$이다. 체비쇼프 다항식의 극값 성질의 (3)(ii)에 의해 $|\mathsf{w}_Y(x)| \ge 2\bigl(\tfrac{b-a}{4}\bigr)^{n+1}$인 $x \in [a, b]$가 있고, $x$는 마디가 아니다. 보간 오차의 식과 꺾은선 보간의 (2)에 의해
$$
\begin{aligned}
E &\ge |f(x) - P_Y f(x)| \\
&\ge \frac{\mu}{(n+1)!}\,|\mathsf{w}_Y(x)| \\
&\ge \frac{2\mu}{(n+1)!}\Bigl(\frac{b-a}{4}\Bigr)^{n+1}
\end{aligned}
$$
이다.

$f(x) = \exp(x)$이면 $f^{(n+1)} = f$이고(고계 도함수의 (9)) $[-1, 1]$에서 $e^{-1} \le f(x) \le e$이다. $\bigl(\tfrac{b-a}{4}\bigr)^{n+1} = 2^{-(n+1)}$을 넣는다.

**(4).** *마디 $-1$, $1$.* $\ell_0 = \tfrac{1}{2}(1 - x)$와 $\ell_1 = \tfrac{1}{2}(1 + x)$는 $[-1, 1]$에서 $0$ 이상이고 합이 $1$이다.

*마디 $-1$, $0$, $1$.* $x$에서의 값은 차례로 $\tfrac{1}{2}x(x - 1)$, $1 - x^2$, $\tfrac{1}{2}x(x + 1)$이다. $x$를 $-x$로 바꾸면 첫째와 셋째가 바뀌므로 $0 \le x \le 1$에서 보면 된다. 이때 절댓값의 합은 $\tfrac{1}{2}(x - x^2) + (1 - x^2) + \tfrac{1}{2}(x^2 + x) = 1 + x - x^2 = \tfrac{5}{4} - (x - \tfrac{1}{2})^2$이고 최댓값은 $x = \tfrac{1}{2}$에서 $\tfrac{5}{4}$이다.

*$n = 1$인 체비쇼프 마디.* 마디는 $\pm\cos\tfrac{\pi}{4} = \pm\tfrac{1}{\sqrt{2}}$이고 두 라그랑주 다항함수의 값은 $\tfrac{1}{2}(1 \pm \sqrt{2}\,x)$이다. 실수 $w$에서 $\tfrac{1}{2}|1 + w| + \tfrac{1}{2}|1 - w| = \max\{1, |w|\}$이므로 절댓값의 합은 $\max\{1, \sqrt{2}\,|x|\}$이고 최댓값은 $x = \pm 1$에서 $\sqrt{2}$이다.

*$n = 2$인 체비쇼프 마디.* 마디는 $s$, $0$, $-s$이고 $s = \cos\tfrac{\pi}{6} = \tfrac{\sqrt{3}}{2}$이다. $x$에서의 값은 차례로 $\tfrac{x(x + s)}{2s^2}$, $1 - \tfrac{x^2}{s^2}$, $\tfrac{x(x - s)}{2s^2}$이다. 대칭이므로 $0 \le x \le 1$에서 보면 된다. $0 \le x \le s$이면 절댓값의 합은 $1 - \tfrac{x^2}{s^2} + \tfrac{x}{s}$이고 $\tfrac{5}{4}$ 이하이다. $s \le x \le 1$이면 절댓값의 합은 $\tfrac{x^2}{s^2} - 1 + \tfrac{x^2}{s^2} = \tfrac{8}{3}x^2 - 1$이고 최댓값은 $x = 1$에서 $\tfrac{5}{3}$이다.
:::

## 예시와 반례

:::example[역수 함수를 일차함수로]
$[1, 2]$에서 $f(x) = 1/x$이면 $f''(x) = 2/x^3 > 0$입니다. $\alpha = \tfrac{1}{2} - 1 = -\tfrac{1}{2}$이고 $-1/c^2 = -\tfrac{1}{2}$에서 $c = \sqrt{2}$입니다. (2)에 넣으면 $p(x) = -\tfrac{1}{2}x + \tfrac{3}{4} + \tfrac{\sqrt{2}}{2}$이고 $E_1(f) = \tfrac{3}{4} - \tfrac{\sqrt{2}}{2}$, 약 $0.043$입니다.
:::

:::example[지수함수를 일차함수로]
$[-1, 1]$에서 $f(x) = \exp(x)$이면 $\alpha = \tfrac{1}{2}(e - e^{-1})$, $c = \ln\alpha$입니다. (2)로 셈하면 $p(x)$는 약 $1.1752x + 1.2643$이고 $E_1(f)$는 약 $0.279$입니다. (3)의 $n = 1$은 $E_1(f)$가 약 $0.092$ 이상 $0.680$ 이하라고 말합니다. 접선 $1 + x$의 오차는 $x = 1$에서 $e - 2$, 약 $0.718$입니다.
:::

:::counterexample[이계도함수의 부호가 바뀌는 함수]
$[-1, 1]$에서 $f(x) = x^3$이면 $f''(x) = 6x$의 부호가 $0$에서 바뀌어 (2)의 가정이 깨집니다. $\alpha = 1$이고 $f'(c) = 3c^2 = 1$인 $c$는 $\pm\tfrac{1}{\sqrt{3}}$의 두 개입니다. 교대 정리의 (4)에 의해 $\mathcal{P}_1$에서의 최량 근사는 $\tfrac{3}{4}t$이고 기울기가 $\alpha$와 다릅니다.
:::

:::counterexample[도함수가 0 이 되는 점이 있을 때]
$[-1, 1]$에서 $f(x) = x^4$, $n = 1$이면 $f''(x) = 12x^2$은 $0$에서 $0$이므로 (3)에서 쓸 수 있는 $\mu$는 $0$뿐이고 아래쪽 어림은 $0 \le E_1(f)$입니다. $E_1(f)$ 자체는 $0$이 아닙니다. $\tfrac{1}{2}t^0$의 오차가 $-1$, $0$, $1$에서 $\tfrac{1}{2}$, $-\tfrac{1}{2}$, $\tfrac{1}{2}$이므로 $E_1(f) = \tfrac{1}{2}$입니다.
:::

## 확인 질문

:::check[절댓값 함수의 두 구간]
(1)의 결과로 $[-2, 2]$에서 $|x|$의 $\mathcal{P}_2$에서의 최량 근사를 구해 보세요.

$[-1, 1]$에서 $h(y) = |2y| = 2|y|$로 옮겨 봅니다. 고른 노름의 최량 근사의 (2)의 (iii)에 의해 $E_2(h) = \tfrac{1}{4}$이고 $h$의 최량 근사는 $2t^2 + \tfrac{1}{4}t^0$입니다. $y = x/2$를 넣으면 답은 $\tfrac{1}{2}t^2 + \tfrac{1}{4}t^0$이고 오차는 $\tfrac{1}{4}$입니다.
:::

:::check[체비쇼프 마디가 언제나 작은가]
마디가 세 개일 때 (4)에서 르베그 상수가 더 작은 것은 어느 쪽인가요?

같은 간격 마디 $-1$, $0$, $1$의 $\tfrac{5}{4}$가 체비쇼프 마디의 $\tfrac{5}{3}$보다 작습니다. 르베그 상수의 (4)와 (5)가 말하는 차이는 $n$이 클 때 나타납니다.
:::

:::check[두 쪽 어림이 등호가 되는 함수]
(3)에서 $\mu = K$이면 $f$는 어떤 함수인가요?

$|f^{(n+1)}|$이 상수 $K$입니다. $K > 0$이면 두 어림이 같아 $E_n(f) = \tfrac{2K}{(n+1)!}\bigl(\tfrac{b-a}{4}\bigr)^{n+1}$입니다. $f = t^{n+1}$이면 $K = (n+1)!$이고 교대 정리의 (4)의 값과 맞습니다.
:::
