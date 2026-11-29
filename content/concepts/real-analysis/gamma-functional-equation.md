---
title: 감마함수의 점화식과 계승
title_en: Functional Equation of the Gamma Function and Factorials
aliases: [감마함수의 함수방정식, Γ(x+1) = xΓ(x), gamma function and factorial]
kind: theorem
field: real-analysis
msc: ["33B15", "26A42"]
level: undergrad
summary: 양수 x 에 대하여 Γ(x + 1) = xΓ(x) 이고, 0 이상인 정수 n 에 대하여 Γ(n + 1) = n! 이다. 양 끝이 이상인 적분의 부분적분으로 점화식을 얻고, 0부터의 계승의 점화식으로 계승과의 일치를 얻는다.
requires: [real-number-arithmetic, order-properties-of-reals, unbounded-interval-notation, exponential-function, real-power, continuously-differentiable, limit-at-infinity, function-diverges-to-infinity, limits-of-exponential-logarithm-and-powers, improper-integral, improper-integral-on-open-interval, properties-of-improper-integrals, factorial-from-zero, gamma-function]
proof: full
sources:
  - ref: hammack-book-of-proof
    loc: 3.4절 Factorials and Permutations, 연습문제 18 (Exercises for Section 3.4), p.84
    checked: original
    note: "출처의 3.4절 연습문제 18(p.84)은 자연수 x 에서 Γ(x) = (x − 1)! 이라는 성질을 적고 x = 1, 2, 3, 4 에서 확인하게 하며, 그것으로 n! = Γ(n + 1) 이라고 적는다. 이 항목의 (2)는 그 성질을 0 이상인 모든 정수에서 증명한 것이다. 점화식 Γ(x + 1) = xΓ(x) 와 그 증명은 출처에 나오지 않고(연습문제는 확인만 시킨다) 이 항목이 쓴다. 출처는 이어 Γ 로 실수 n 의 n! 을 정할 수 있다고 하고 'Extra credit: Compute π!' 이라고 적는다. 이 항목은 정수가 아닌 x 의 Γ(x) 의 값은 구하지 않는다. 확인 질문 'Γ(4) 를 감마함수의 정의의 적분으로 쓰면 무엇이고 그 값은?'은 연습문제 18 이 확인하게 하는 x = 4 인 경우이다."
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 연습문제 3.4.5 (a), trench_real_analysis.tex:12009–12012; 답(Answers to Selected Exercises), tex:39694–39695"
    checked: original
    note: "출처의 연습문제 3.4.5 (a)(tex:12009–12012)는 n = 0, 1, … 에 대하여 ∫_0^∞ e^{−x} xⁿ dx 를 구하게 한다. 이 항목의 (2)가 그 값 n! 이다. 출처는 방법을 적지 않고, 답(tex:39694–39695)으로 n! 만 적는다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 적분 판정법의 시작점을 자연수로 좁혔고, 감마함수의 정의역을 (0, ∞) 로 두어 x ≤ 0 에서의 발산을 증명했다"
added: 2026-11-29
---

:::statement
감마함수 $\Gamma : (0, \infty) \to \mathbb{R}$와 $g_x(t) = t^{x-1}\exp(-t)$는 [[gamma-function|감마함수]]의 것이고, $0$ 이상인 정수 $n$의 계승 $n!$은 [[factorial-from-zero|0부터의 계승]]의 것이다. 양 끝이 이상인 적분은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이다.

1. (점화식) $0 < x$이면 $\Gamma(x + 1) = x\,\Gamma(x)$이다.
2. (계승) $0$ 이상인 모든 정수 $n$에서 $\Gamma(n + 1) = n!$이다. 특히 모든 자연수 $n$에서 $\Gamma(n) = (n - 1)!$이다.
3. (거꾸로 쓴 점화식) $0 < x$이면 $\Gamma(x) = \Gamma(x + 1)\,x^{-1}$이다.
:::

:::english
The gamma function $\Gamma : (0, \infty) \to \mathbb{R}$ and $g_x(t) = t^{x-1}\exp(-t)$ are those of the entry on the gamma function, and the factorial $n!$ of an integer $n \ge 0$ is that of the entry on factorials from zero. Integrals improper at both ends are those of the corresponding entry.

1. (Recurrence) If $0 < x$, then $\Gamma(x + 1) = x\,\Gamma(x)$.
2. (Factorials) For every integer $n \ge 0$, $\Gamma(n + 1) = n!$. In particular $\Gamma(n) = (n - 1)!$ for every natural number $n$.
3. (Recurrence read backwards) If $0 < x$, then $\Gamma(x) = \Gamma(x + 1)\,x^{-1}$.
:::

## 직관

계승은 $(n + 1)! = (n + 1) \cdot n!$이라는 점화식과 $0! = 1$로 정해집니다. 감마함수가 계승을 넓힌 것이라면 같은 점화식을 따라야 하고, 실제로 $\Gamma(x + 1) = x\Gamma(x)$이며 $\Gamma(1) = 1$입니다. 그러면 계승과 감마함수는 $0$ 이상인 정수에서 같은 출발점과 같은 규칙을 갖게 되어 값이 모두 같습니다. 비유하자면 같은 층에서 출발해 같은 규칙으로 계단을 오르는 두 사람이 매 층에서 만나는 것입니다.

점화식은 부분적분에서 나옵니다. $t^x$를 미분하면 $x t^{x-1}$이 되고 $\exp(-t)$의 원시함수는 $-\exp(-t)$이므로, $t^x\exp(-t)$의 적분이 $x$배의 $t^{x-1}\exp(-t)$의 적분으로 바뀝니다. 경계에서 남는 항 $t^x\exp(-t)$는 $0$ 쪽에서는 $t^x$ 때문에, $\infty$ 쪽에서는 $\exp(-t)$ 때문에 $0$으로 갑니다. $0 < x$라는 가정은 $\Gamma(x)$가 정의된다는 것과, $0$ 쪽 경계의 항이 $0$으로 간다는 것에 쓰입니다.

(3)은 $\Gamma(x)$를 $\Gamma(x + 1)$로 나타냅니다. $x$가 $0$ 쪽으로 작아질 때 $\Gamma(x + 1)$의 값을 알면 $\Gamma(x)$를 그것과 $x^{-1}$의 곱으로 얻습니다.

## 증명

:::idea
$(0, \infty)$ 위에서 $u(t) = t^x$, $v(t) = -\exp(-t)$로 두고 양 끝이 이상인 적분의 부분적분을 쓴다. $u v'$은 $g_{x+1}$이고 $u' v$는 $-x\,g_x$이다. (2)는 $n$에서의 값이 $\Gamma(n + 1)$인 함수가 계승의 점화식을 만족한다는 것으로 얻는다.
:::

:::hint
$t > 0$이면 $0 < \exp(-t) \le 1$이므로 $0 \le t^x\exp(-t) \le t^x$입니다. 오른쪽이 $0^+$에서 $0$으로 갑니다.
:::

:::hint
[[factorial-from-zero|0부터의 계승]]의 (2)는 $q(0) = 1$, $q(k + 1) = q(k)(k + 1)$을 만족하는 함수가 계승뿐이라고 말합니다.
:::

:::proof
"성질 (6)"처럼 쓴 것은 [[properties-of-improper-integrals|이상적분의 성질]]의 번호이고, "감마 (1)"은 [[gamma-function|감마함수]]의 번호, "거듭제곱 (7)"은 [[real-power]]의 번호이다. $J = (0, \infty) = \mathbb{R}_{>0}$([[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 (3))이다.

**1의 증명.** $0 < x$라 하자. $u(t) = t^x$, $v(t) = -\exp(-t)$로 정한 $u$, $v : J \to \mathbb{R}$를 생각하자. 거듭제곱 (7)의 (ii)에 의해 $u$는 연속미분가능하고 $u'(t) = x\,t^{x-1}$이다. [[continuously-differentiable|연속미분가능한 함수]]의 (4)(일차함수 $-t$), (5)(합성), (3)(상수배 $-1$)과 [[exponential-function|지수함수]]의 (3)에 의해 $v$는 연속미분가능하고 $v'(t) = -\exp(-t)\cdot(-1) = \exp(-t)$이다. 따라서 $u v'(t) = t^x\exp(-t) = g_{x+1}(t)$이고 $u' v(t) = -x\,t^{x-1}\exp(-t) = -x\,g_x(t)$이다($(x + 1) - 1 = x$).

경계의 항: $u v(t) = -t^x\exp(-t)$이다. $t > 0$이면 지수함수의 (1), (2)에 의해 $0 < \exp(-t) < \exp(0) = 1$이고 거듭제곱 (4)의 (i)에 의해 $0 < t^x$이므로 [[order-properties-of-reals]]의 (4)의 (i), (iv)에 의해 $0 \le t^x\exp(-t) \le t^x$이고, 같은 항목의 (3)의 (iii)에 의해 $-t^x \le u v(t) \le 0$이다.
- $0^+$에서: [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)에 의해 $0 < x$이면 $t^x$는 $0^+$에서 $0$으로 수렴하고, [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (12)의 (ii)에 의해 $-t^x$도 그렇다. 같은 항목의 (12)의 (i), (vii)(조임)에 의해 $uv$는 $0^+$에서 $0$으로 수렴하고, [[improper-integral|이상적분]]의 (2)의 (iv)에 의해 $J$의 왼쪽 끝에서 $0$으로 수렴한다. 여기서 $0 < x$를 쓴다.
- $\infty$에서: 같은 극한 항목의 (6)을 $p = x$에 쓰면 $t^x\exp(-t)$는 $\infty$에서 $0$으로 수렴하고, (12)의 (ii)와 이상적분 (2)의 (ii)에 의해 $uv$는 $J$의 오른쪽 끝에서 $0$으로 수렴한다.

감마 (1)에 의해 $g_x$의 $J$ 위의 이상적분은 수렴하고 값이 $\Gamma(x)$이므로, 성질 (6)의 (i)을 상수 $-x$에 쓰면 $u' v = (-x) g_x$의 이상적분도 수렴하고 값이 $-x\,\Gamma(x)$이다. 성질 (6)의 (ii)를 $K_1 = K_2 = 0$으로 쓰면 $u v' = g_{x+1}$의 이상적분이 수렴하고
$$
\begin{aligned}
\Gamma(x + 1) &= \int_0^\infty u v' \\
&= 0 - 0 - \bigl(-x\,\Gamma(x)\bigr) \\
&= x\,\Gamma(x)
\end{aligned}
$$
이다. $\Gamma(x + 1)$은 $x + 1 > 0$이므로 감마함수의 정의에 의해 $g_{x+1}$의 이상적분이고, 위 값과 같다.

**2의 증명.** $0$ 이상인 정수 $k$에 대하여 $q(k) = \Gamma(k + 1)$로 정한 함수 $q$를 생각하자($k + 1 \ge 1 > 0$). 감마 (4)에 의해 $q(0) = \Gamma(1) = 1$이고, (1)을 $x = k + 1 > 0$에 쓰면 $q(k + 1) = \Gamma(k + 2) = (k + 1)\,\Gamma(k + 1) = q(k)\,(k + 1)$이다([[real-number-arithmetic]]의 (K1)). [[factorial-from-zero|0부터의 계승]]의 (2)에 의해 $0$ 이상인 모든 정수 $k$에서 $q(k) = k!$, 곧 $\Gamma(k + 1) = k!$이다. 자연수 $n$에 대하여 $n - 1$은 $0$ 이상인 정수이므로 $\Gamma(n) = \Gamma((n - 1) + 1) = (n - 1)!$이다.

**3의 증명.** $0 < x$이면 $x \ne 0$이므로 (1)의 양변에 $x^{-1}$을 곱하면 $\Gamma(x + 1)\,x^{-1} = \Gamma(x)$이다((K2), (K1), (K6)과 (K4)). $\blacksquare$
:::

## 예시와 반례

:::example[Γ(5) 와 Γ(5/2) 를 점화식으로]
(2)에 의해 $\Gamma(5) = 4! = 24$입니다. 정수가 아닌 값에서는 (1)이 한 칸씩 내려 줍니다. (1)을 $x = 3/2$와 $x = 1/2$에 쓰면
$$
\begin{aligned}
\Gamma(5/2) &= \tfrac32\,\Gamma(3/2) \\
&= \tfrac32 \cdot \tfrac12\,\Gamma(1/2) = \tfrac34\,\Gamma(1/2)
\end{aligned}
$$
입니다. $\Gamma(1/2)$의 값은 이 항목에서 구하지 않지만, [[gamma-function|감마함수]]의 (3)에 의해 양수이므로 $\Gamma(5/2) < \Gamma(1/2)$입니다.
:::

:::counterexample[x = 0 에서 쓸 수 없는 점화식]
(1)에 $x = 0$을 넣으면 오른쪽은 $0 \cdot \Gamma(0)$이지만, [[gamma-function|감마함수]]의 (2)에 의해 $t^{-1}\exp(-t)$의 $(0, \infty)$ 위의 이상적분은 발산하므로 $\Gamma(0)$이 정의되지 않습니다. 왼쪽의 $\Gamma(1) = 1$을 "$0 \cdot \Gamma(0)$"으로 쓸 수는 없습니다. 증명에서 $0 < x$는 경계의 항 $t^x\exp(-t)$가 $0^+$에서 $0$으로 간다는 데 쓰였고, $x = 0$이면 그 항은 $-\exp(-t)$이고, $0 < t < 1$에서 [[exponential-function|지수함수]]의 (2)에 의해 $-\exp(-t) < -\exp(-1) < 0$이므로 $0^+$에서 $0$으로 가지 않습니다.
:::

## 확인 질문

:::check[Γ(4) 를 감마함수의 정의의 적분으로 쓰면 무엇이고 그 값은?]
$\Gamma(4) = \int_0^\infty t^3\exp(-t)\,dt$이고([[real-power]]의 (1)로 $t^{4-1} = t^3$), (2)에 의해 $3! = 6$입니다.
:::

:::check[0 < x < 1 이면 Γ(x) 는 Γ(x + 1) 보다 큰가?]
그렇습니다. $0 < x < 1$이면 [[order-properties-of-reals]]의 (6)의 (ii)에 의해 $1 < x^{-1}$이고, [[gamma-function|감마함수]]의 (3)에 의해 $\Gamma(x + 1) > 0$이므로 (3)에서 $\Gamma(x) = \Gamma(x + 1)x^{-1} > \Gamma(x + 1)$입니다.
:::
