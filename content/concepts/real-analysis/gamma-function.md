---
title: 감마함수
title_en: Gamma Function
aliases: [Γ 함수, gamma function, 오일러의 감마함수]
kind: definition
field: real-analysis
msc: ["33B15", "26A42"]
level: undergrad
summary: 양수 x 에 대하여 0 부터 무한대까지의 t^(x−1) exp(−t) 의 이상적분은 수렴하고, 그 값을 Γ(x) 로 쓰는 양의 실수 위의 함수를 감마함수라 한다. x 가 0 이하이면 이 이상적분은 0 쪽에서 무한대로 발산한다는 것, Γ(x) 가 양수라는 것, Γ(1) = 1 을 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, unbounded-interval-notation, natural-logarithm, exponential-function, real-power, continuously-differentiable, riemann-integral, limit-at-infinity, limits-of-exponential-logarithm-and-powers, improper-integral, improper-integral-on-open-interval, improper-and-riemann-integral, properties-of-improper-integrals, p-integrals, improper-integral-of-nonnegative-function, comparison-test-for-improper-integrals, fundamental-theorem-of-calculus-first-form]
sources:
  - ref: hammack-book-of-proof
    loc: 3.4절 Factorials and Permutations, 연습문제 18 (Exercises for Section 3.4), p.84
    checked: original
    note: "출처의 3.4절 연습문제 18(p.84)은 Γ : [0, ∞) → ℝ 를 Γ(x) = ∫_0^∞ t^{x−1} e^{−t} dt 로 정의된 감마함수라 소개하고, 자연수 x 에서 Γ(x) = (x − 1)! 이라는 성질을 x = 1, 2, 3, 4 에서 확인하게 한다. 이 항목은 정의역을 양의 실수 전체 (0, ∞) 로 둔다. x = 0 이면 피적분함수 t^{−1}e^{−t} 의 0 쪽 이상적분이 ∞ 로 발산하기 때문이다(이 항목의 (2)). 수렴의 증명은 출처에 없고(연습문제로만 나온다) 이 항목이 쓴다. 이름 '감마함수'는 이 연습문제에서 왔다."
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 연습문제 3.4.9 (c), 3.4.5 (a), trench_real_analysis.tex:12056–12062, 12009–12012; 답(Answers to Selected Exercises), tex:39694–39695, 39716"
    checked: original
    note: "출처의 연습문제 3.4.9 (c)(tex:12056–12062)는 ∫_0^∞ x^p e^{−x} dx 가 수렴하는 p 를 모두 찾게 한다. 이것은 이 항목의 (1), (2)에서 x = p + 1 로 둔 것과 같은 물음이고, 출처의 답(tex:39716)도 p > −1 이다. 연습문제 3.4.5 (a)(tex:12009–12012)는 0 이상인 정수 n 에 대하여 ∫_0^∞ e^{−x} xⁿ dx 를 구하게 하고, (4)의 Γ(1) 은 그 n = 0 인 값이다(출처의 답은 n!, tex:39695). 출처는 이 적분에 이름이나 기호를 붙이지 않는다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 적분 판정법의 시작점을 자연수로 좁혔고, 감마함수의 정의역을 (0, ∞) 로 두어 x ≤ 0 에서의 발산을 증명했다"
added: 2026-11-29
---

:::statement
$\mathbb{R}_{>0}$과 $\ln$은 [[natural-logarithm]], $\exp$는 [[exponential-function]], 양수의 실수 거듭제곱 $t^r$은 [[real-power]]의 것이다. [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 (3)에 의해 $\mathbb{R}_{>0} = (0, \infty)$이다. 국소 적분가능, 한 끝이 이상인 이상적분, 이상적분이 $\infty$로 발산한다는 것, 더 큰 정의역의 약속은 [[improper-integral|이상적분]]의 것이고, 양 끝이 이상인 적분 $\int_0^\infty$는 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이다.

실수 $x$에 대하여 $g_x(t) = t^{x-1} \exp(-t)$로 정한 함수 $g_x : (0, \infty) \to \mathbb{R}$를 생각한다. $g_x$는 연속함수이고 모든 값이 양수이며, 따라서 $(0, \infty)$에서 국소 적분가능하다.

**감마함수.** 아래 (1)에 의해 $0 < x$이면 $g_x$의 이상적분이 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 뜻으로 수렴한다. 그 값을
$$
\Gamma(x) = \int_0^\infty t^{x-1} \exp(-t)\,dt
$$
로 쓰고, $x$에서의 값이 $\Gamma(x)$인 함수 $\Gamma : (0, \infty) \to \mathbb{R}$를 **감마함수**(gamma function)라 한다. $0$ 이하인 $x$에서는 $\Gamma(x)$를 정의하지 않는다(아래 (2)). 기호 $\Gamma$는 복소해석 강의에서 경로열의 이름으로 쓰는 $\Gamma$와 같은 글자이지만 다른 대상이고, 감마함수는 늘 $\Gamma(x)$처럼 인수와 함께 쓴다. 적분 변수 $t$는 기호 안에서만 쓰는 이름이다.

다음이 성립한다. 아래에서 $x$는 실수이다.

1. (수렴) $1$부터의 이상적분 $\int_1^\infty g_x$는 모든 실수 $x$에서 수렴한다. $0 < x$이면 $0$ 쪽의 이상적분 $\int_0^1 g_x$도 수렴하고, 따라서 $g_x$의 $(0, \infty)$ 위의 이상적분이 수렴하며
   $$
   \Gamma(x) = \int_0^1 g_x + \int_1^\infty g_x
   $$
   이다.
2. ($0$ 이하에서는 발산) $x \le 0$이면 $\int_0^1 g_x$는 $\infty$로 발산하고, $g_x$의 $(0, \infty)$ 위의 이상적분은 발산한다.
3. (부호) $0 < x$이면 $0 < \Gamma(x)$이다.
4. ($\Gamma(1)$) $\Gamma(1) = 1$이다.
:::

:::english
$\mathbb{R}_{>0}$ and $\ln$ are those of the entry on the natural logarithm, $\exp$ is that of the entry on the exponential function, and the real power $t^r$ of a positive number is that of the corresponding entry. By item (3) of the entry on the notation for unbounded intervals, $\mathbb{R}_{>0} = (0, \infty)$. Local integrability, improper integrals with one improper end, an improper integral diverging to $\infty$, and the convention for larger domains are those of the entry on improper integrals, and the integral $\int_0^\infty$ improper at both ends is that of the corresponding entry.

For a real number $x$, consider the function $g_x : (0, \infty) \to \mathbb{R}$ defined by $g_x(t) = t^{x-1} \exp(-t)$. The function $g_x$ is continuous with all values positive, and hence locally integrable on $(0, \infty)$.

**Gamma function.** By (1) below, if $0 < x$ then the improper integral of $g_x$ converges in the sense of integrals improper at both ends. Its value is written
$$
\Gamma(x) = \int_0^\infty t^{x-1} \exp(-t)\,dt ,
$$
and the function $\Gamma : (0, \infty) \to \mathbb{R}$ whose value at $x$ is $\Gamma(x)$ is called the **gamma function**. For $x \le 0$, $\Gamma(x)$ is not defined (see (2) below). The symbol $\Gamma$ is the same letter as the $\Gamma$ used as the name of a path sequence in the course on complex analysis, but it denotes a different object, and the gamma function is always written with its argument, as in $\Gamma(x)$. The variable of integration $t$ is a name used only inside the symbol.

The following hold. Below, $x$ is a real number.

1. (Convergence) The improper integral $\int_1^\infty g_x$ from $1$ converges for every real $x$. If $0 < x$, the improper integral $\int_0^1 g_x$ at the end $0$ also converges, hence the improper integral of $g_x$ over $(0, \infty)$ converges and
   $$
   \Gamma(x) = \int_0^1 g_x + \int_1^\infty g_x .
   $$
2. (Divergence for $x \le 0$) If $x \le 0$, then $\int_0^1 g_x$ diverges to $\infty$, and the improper integral of $g_x$ over $(0, \infty)$ diverges.
3. (Sign) If $0 < x$, then $0 < \Gamma(x)$.
4. ($\Gamma(1)$) $\Gamma(1) = 1$.
:::

## 직관

정수론 입문의 계승 $n!$은 자연수에서만 정의됩니다. 감마함수는 적분으로 정의되어 모든 양의 실수에서 값을 가지며, 다음 항목에서 보듯 $\Gamma(n + 1) = n!$이므로 계승을 양의 실수로 넓힌 것으로 볼 수 있습니다. 비유하자면 정해진 역에서만 서는 기차의 정차역(자연수에서의 계승)을 이은 철길이 감마함수입니다. 비유가 맞지 않는 곳은, 역을 지나는 철길이 하나뿐이 아니라는 점입니다. 자연수에서의 값만으로는 함수가 하나로 정해지지 않고(예컨대 이웃한 두 자연수 사이를 선분으로 이은 함수도 자연수에서 같은 값을 갖습니다), 감마함수는 이 적분으로 정한 하나입니다.

적분이 수렴하는지는 두 끝에서 따로 봅니다. $\infty$ 쪽에서는 $\exp(-t)$가 어떤 거듭제곱보다도 빨리 작아져 $t^{x-1}$을 이기므로 모든 $x$에서 수렴합니다. $0$ 쪽에서는 $\exp(-t)$가 $1$ 가까이에 있어 피적분함수가 $t^{x-1}$처럼 움직이고, $t^{x-1}$의 $0$부터의 이상적분은 정확히 $x > 0$일 때 수렴합니다. 그래서 정의역이 양의 실수 전체입니다.

## 증명

:::idea
$1$에서 나눈다. $\infty$ 쪽은 $g_x$와 $t^{-2}$의 비가 $0$으로 가므로 극한 비교 판정법으로, $0$ 쪽은 $\exp(-1)\,t^{x-1} \le g_x(t) \le t^{x-1}$로 p-적분과 비교한다.
:::

:::hint
$t \in (0, 1]$이면 $\exp(-1) \le \exp(-t) \le 1$입니다.
:::

:::hint
$\Gamma(1)$의 피적분함수는 $\exp(-t)$이고, $[0, \infty)$ 위의 $\exp(-t)$의 이상적분은 p-적분 항목에 있습니다.
:::

:::proof
"이상적분 (5)"처럼 쓴 것은 [[improper-integral|이상적분]]의 번호이고, "양 끝 (1)"은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 번호, "비교 (3)"은 [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 번호, "거듭제곱 (4)"는 [[real-power]]의 번호, "순서 성질 (6)"은 [[order-properties-of-reals]]의 번호이다.

**첫머리의 사실.** 거듭제곱 (7)의 (ii)에 의해 $t^{x-1}$은 $\mathbb{R}_{>0}$ 위에서 연속미분가능하다. [[continuously-differentiable|연속미분가능한 함수]]의 (4)(일차함수 $-t$), (5)(합성)와 [[exponential-function|지수함수]]의 (3)에 의해 $\exp(-t)$도 연속미분가능하고, 같은 항목의 (3)(곱)과 (1)에 의해 $g_x$는 연속미분가능하므로 연속함수이다. 거듭제곱 (4)의 (i)과 지수함수의 (1)에 의해 두 인수가 양수이므로 $g_x(t) > 0$이다. 이상적분 (1)의 (iii)에 의해 $g_x$는 $(0, \infty)$에서 국소 적분가능하다. $(0, 1]$, $[1, \infty)$는 $(0, \infty)$의 부분집합인 구간이므로 이상적분 (1)의 (ii)에 의해 제한도 국소 적분가능하고, 더 큰 정의역의 약속으로 $\int_0^1 g_x$, $\int_1^\infty g_x$는 그 제한의 이상적분이다.

**1의 증명.** *$\infty$ 쪽.* $J = [1, \infty)$ 위의 $k(t) = t^{-2}$는 양수이고 [[p-integrals|p-적분]]의 (1)을 $a = 1$, $p = 2$에 쓰면 $\int_1^\infty k$는 수렴한다. 거듭제곱 (4)의 (ii)에 의해 $t^{x-1} = t^{x+1} t^{-2}$이고 $t^{-2} = (t^2)^{-1}$이므로, $J$ 위에서 $g_x(t)/k(t) = t^{x+1}\exp(-t)$이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)을 $p = x + 1$에 쓰면 이 함수는 $\mathbb{R}_{>0}$ 위에서 $\infty$에서 $0$으로 수렴하고, [[limit-at-infinity|무한대에서의 극한]]의 (6)의 (ii)로 $J$에 제한한 뒤 이상적분 (2)의 (ii)를 쓰면 $J$의 오른쪽 끝에서 $0$으로 수렴한다. 비교 (3)의 (ii)에 의해 $\int_1^\infty g_x$는 수렴한다.

*$0$ 쪽.* $E = (0, 1]$에서 $0 < t \le 1$이므로 지수함수의 (2)에 의해 $\exp(-1) \le \exp(-t) \le \exp(0) = 1$이고, $0 < t^{x-1}$이므로 순서 성질 (4)의 (iii)에 의해
$$
\exp(-1)\,t^{x-1} \le g_x(t) \le t^{x-1}
$$
이다. 이것을 (가)라 부른다. $t^{x-1} = t^{-(1-x)}$이므로 p-적분의 (2)를 $b = 1$, $p = 1 - x$에 쓰면 $\int_0^1 t^{x-1}\,dt$는 정확히 $1 - x < 1$, 곧 $0 < x$일 때 수렴하고, $x \le 0$이면 $\infty$로 발산한다. $0 < x$이면 (가)의 오른쪽 부등식과 $0 < g_x$에 의해 비교 (4)로 왼쪽 끝에 옮긴 비교 (1)의 (i)이 쓰여 $\int_0^1 g_x$가 수렴한다.

두 조각이 모두 수렴하면 $1 \in (0, \infty)$이므로 양 끝이 이상인 적분의 정의에 의해 $g_x$의 이상적분이 수렴하고, 그 값이 두 조각의 합이다.

**2의 증명.** $x \le 0$이라 하자. 앞에서 $\int_0^1 t^{x-1}\,dt$는 수렴하지 않는다. $\exp(-1)\,t^{x-1}$의 이상적분이 수렴한다면 [[properties-of-improper-integrals|이상적분의 성질]]의 (5)로 왼쪽 끝에 옮긴 (1)을 상수 $\exp(1)$에 써서($\exp(1)\exp(-1) = 1$, 지수함수의 (5)) $t^{x-1}$의 이상적분이 수렴하게 되므로, $\exp(-1)\,t^{x-1}$의 이상적분은 수렴하지 않는다. (가)의 왼쪽 부등식과 $0 < \exp(-1)\,t^{x-1}$에 의해 비교 (4)로 왼쪽 끝에 옮긴 비교 (1)의 (ii)가 쓰여 $\int_0^1 g_x$는 $\infty$로 발산한다. 이상적분 (6)의 (iv)에 의해 이것은 수렴하지 않는다. $g_x$의 $(0, \infty)$ 위의 이상적분이 수렴한다면 양 끝 (1)에 의해 나누는 점 $1$에서 $\int_0^1 g_x$가 수렴해야 하므로, 이 이상적분은 발산한다.

**3의 증명.** $0 < x$라 하자. $g_x > 0$이므로 이상적분의 성질의 (5)로 왼쪽 끝에 옮긴 (3)에 의해 $0 \le \int_0^1 g_x$이다. [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (1)에 의해 $\int_1^2 g_x \le \int_1^\infty g_x$이다. $[1, 2]$에서 $t^{x-1}$은 거듭제곱 (6)의 (ii)에 의해 단조이므로 $m = \min\{1^{x-1}, 2^{x-1}\} = \min\{1, 2^{x-1}\}$ 이상이고(거듭제곱 (4)의 (iv)로 $1^{x-1} = 1$), $m > 0$이다. 지수함수의 (2)에 의해 $\exp(-t) \ge \exp(-2) > 0$이므로 $[1, 2]$에서 $g_x(t) \ge m\exp(-2)$이고, [[riemann-integral]]의 (2)의 (ii)와 (4)에 의해 $\int_1^2 g_x \ge m\exp(-2) > 0$이다. (1)의 식과 순서 성질 (2)의 (iv)에 의해 $\Gamma(x) > 0$이다.

**4의 증명.** 거듭제곱 (1)에 의해 $t^0 = 1$이므로 $g_1(t) = \exp(-t)$이다. $\exp(-t)$로 정한 함수 $\mathbb{R} \to \mathbb{R}$를 $[0, \infty)$로 제한한 것의 이상적분은 p-적분의 (4)를 $a = 1$에 쓰면 수렴하고 값이 $1$이다. 양 끝 (4)에 의해 그 함수를 $(0, \infty)$로 제한한 $g_1$의 이상적분도 수렴하고 값이 같다. 곧 $\Gamma(1) = 1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[x = 1/2 에서 두 조각 누르기]
$x = 1/2$이면 $g_{1/2}(t) = t^{-1/2}\exp(-t)$입니다. $0$ 쪽은 증명의 부등식 (가)와 [[p-integrals|p-적분]]의 (2)($b = 1$, $p = 1/2$, 값 $1^{1/2}/(1/2) = 2$)로
$$
2\exp(-1) \le \int_0^1 g_{1/2} \le 2
$$
입니다([[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 (4)로 옮긴 (1)의 (iii)과, [[properties-of-improper-integrals|이상적분의 성질]]의 (5)로 옮긴 (1), (3)). $1$ 이상에서는 $t^{-1/2} \le 1$([[real-power]]의 (6)의 (ii))이므로 $0 < g_{1/2}(t) \le \exp(-t)$이고, p-적분의 (4)와 [[improper-integral|이상적분]]의 (5)에서 $\int_1^\infty \exp(-t)\,dt = 1 - \int_0^1 \exp(-t)\,dt = \exp(-1)$이므로 $\int_1^\infty g_{1/2} \le \exp(-1)$입니다. 따라서
$$
2\exp(-1) < \Gamma(1/2) \le 2 + \exp(-1)
$$
입니다(왼쪽은 (3)의 증명처럼 $\int_1^\infty g_{1/2} > 0$이므로 등호가 아닙니다). 여기서 $\int_0^1 \exp(-t)\,dt = 1 - \exp(-1)$은 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)를 $-\exp(-t)$에 쓴 것입니다.
:::

:::counterexample[x = −1 에서 1 부터의 조각만 수렴하는 예]
$x = -1$이면 $g_{-1}(t) = t^{-2}\exp(-t)$입니다. (1)에 의해 $\int_1^\infty g_{-1}$은 수렴하지만, (2)에 의해 $\int_0^1 g_{-1}$은 $\infty$로 발산하므로 $(0, \infty)$ 위의 이상적분은 발산합니다. $\infty$ 쪽이 좋아도 $0$ 쪽 하나가 정의를 막습니다. $x = 0$에서도 같아서, 정의역을 $0$을 포함하는 $[0, \infty)$로 잡을 수 없습니다.
:::

## 확인 질문

:::check[x = 3 일 때 0 부터 1 까지의 조각은 1/3 이하인가?]
그렇습니다. 증명의 부등식 (가)에 의해 $(0, 1]$에서 $0 < g_3(t) \le t^2$이고, [[p-integrals|p-적분]]의 (2)를 $b = 1$, $p = -2$에 쓰면 $\int_0^1 t^2\,dt = 1^3/3 = 1/3$이므로, [[properties-of-improper-integrals|이상적분의 성질]]의 (5)로 옮긴 (3)에 의해 $\int_0^1 g_3 \le 1/3$입니다.
:::

:::check[x = 2 일 때 0 부터 1 까지의 조각은 리만 적분이기도 한가?]
그렇습니다. $(0, 1]$에서 $0 < g_2(t) = t\exp(-t) \le 1$이므로 $g_2$는 거기서 유계이고, [[improper-and-riemann-integral|이상적분과 리만 적분의 일치]]의 (2)의 (ii)에 의해 $0$에서의 값을 어떻게 정해 $[0, 1]$로 넓혀도 리만 적분가능하며 그 적분이 $\int_0^1 g_2$와 같습니다. $0 < x < 1$이면 $x - 1 < 0$이어서 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)에 의해 $t^{x-1}$이 $0^+$에서 $\infty$로 발산하고, 부등식 (가)의 왼쪽에 의해 $g_x$는 $(0, 1]$에서 유계가 아니므로, 같은 항목의 (3)에 의해 이렇게 할 수 없습니다.
:::
