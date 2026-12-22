---
title: 단조함수의 이상적분과 비의 극한
title_en: Improper Integrals of Monotone Functions and the Limit of a Ratio
aliases: [단조함수의 타우버형 보조정리, 이상적분이 수렴하면 g(x)/x 는 1 로 수렴, monotone Tauberian lemma]
kind: lemma
field: real-analysis
msc: ["40E05", "26A42"]
level: undergrad
summary: "[1, ∞) 위의 단조증가 함수 g 에 대하여 f(t) = g(exp(t))exp(−t) − 1 의 이상적분이 0 부터 ∞ 까지 수렴하면, x 가 ∞ 로 갈 때 g(x)/x 는 1 로 수렴한다. g(x) 가 x 의 λ배에서 벗어난 점마다 그 점 둘레의 정해진 길이의 구간에서 적분이 λ − 1 − ln λ 이상 쌓인다는 것을 이상적분의 코시 판정법과 부딪치게 해 증명한다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, function, interval, real-valued-function, derivative-and-monotonicity, derivative-rules, chain-rule, composition-of-continuous-functions, continuity-of-sum-and-product, continuous-function, continuously-differentiable, continuous-implies-integrable, monotone-implies-integrable, product-is-integrable, linearity-of-the-integral, monotonicity-of-the-integral, changing-finitely-many-values, finite-set, oriented-integral, fundamental-theorem-of-calculus-first-form, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, unbounded-interval-notation, limit-at-infinity, limits-of-exponential-logarithm-and-powers, improper-integral, cauchy-criterion-for-improper-integrals, comparison-test-for-improper-integrals, p-integrals, floor-function]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "12절 Asymptotic Behavior of ϑ(x), Theorem 12.1 과 그 증명의 Step 1–3 (pp. 22–23), Remark 12.3 과 그 뒤의 그림 (p. 23)"
    checked: original
    note: "출처는 일반 단조함수가 아니라 체비쇼프 함수 ϑ 에 대하여, ∫_1^∞ (ϑ(t) − t)/t² dt 가 있으면 ϑ(x)/x 가 1 로 수렴한다는 것을 보인다. 증명이 ϑ 에 대하여 쓰는 것은 증가한다는 것과 0 이상이라는 것뿐이고, 뒤의 것은 하극한이 0 이상이라고 말하는 데에만 쓴다. 이 항목은 그 증명을 단조증가 함수 g 에 옮겨 적었고 g 가 0 이상이라는 가정은 두지 않는다. 적분은 t = ln x 로 바꾼 꼴로 진술하므로 출처의 치환 t = xu 를 쓰지 않는다. 출처는 상극한이 1 보다 크다고 가정해 ϑ(x) > αx 인 얼마든지 큰 x 를 잡아 모순을 얻고(Step 1), 하극한으로 같은 일을 하며(Step 2), 이 항목은 상극한과 하극한 대신 이상적분의 코시 판정법이 주는 r 하나로 r 보다 뒤의 모든 점을 한꺼번에 다룬다. 진술 (2)의 λ − 1 − ln λ 는 λ = α 이면 출처 Step 1 의 α − 1 − log α 이고, λ = β 이면 Step 2 의 1 − β + log β 에 −1 을 곱한 것이다. 진술 (1)의 0 < h(λ) 는 출처의 Remark 12.3 이 f(x) = x − 1 − log x 의 도함수로 보인다. 출처는 (12.2)에서 I(x) 를 x 부터 ∞ 까지의 적분으로 두고 Step 1 에서 I(αx) − I(x) 를 x 부터 αx 까지의 적분과 같다고, Step 2 에서 I(x) − I(βx) 를 βx 부터 x 까지의 적분과 같다고 적는데, 적힌 I 의 정의로는 두 식 모두 부호가 반대이다. I(x) 가 0 으로 가므로 증명의 결론에는 영향이 없다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
실함수는 [[real-valued-function]]의 것이고, 단조증가는 [[derivative-and-monotonicity|도함수와 증가·감소]] 항목의 것이다. $\ln$은 [[natural-logarithm|자연로그]]의 것, $\exp$는 [[exponential-function|지수함수]]의 것이며, $[1, \infty)$, $[0, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이다. 방향 있는 적분 $\int_\alpha^\beta f$는 [[oriented-integral|방향 있는 적분]]의 것이고, 국소 적분가능과 이상적분 $\int_0^\infty f$는 [[improper-integral|이상적분]]의 것이며, $\infty$에서의 수렴은 [[limit-at-infinity|무한대에서의 극한]]의 것이다.

$g : [1, \infty) \to \mathbb{R}$를 단조증가인 실함수라 하자. $0 \le t$이면 [[exponential-function|지수함수]]의 (1)과 (2)에 의해 $1 \le \exp(t)$이므로
$$
f(t) = g(\exp(t))\exp(-t) - 1
$$
로 실함수 $f : [0, \infty) \to \mathbb{R}$를 정할 수 있다. 양의 실수 $\lambda$에 대하여
$$
h(\lambda) = \lambda - 1 - \ln \lambda
$$
로 둔다. 이름 $f$와 $h$는 이 항목 안에서 쓰는 이름이다. 다음이 성립한다.

1. (준비) $f$는 $[0, \infty)$에서 국소 적분가능하다. 또 $h(1) = 0$이고, $\lambda \ne 1$인 모든 양의 실수 $\lambda$에서 $0 < h(\lambda)$이다.
2. (벗어난 점마다 쌓이는 적분) $\lambda$가 $\lambda \ne 1$인 양의 실수이고 $a$가 $0 \le a$, $0 \le a + \ln \lambda$인 실수라 하자. 다음 둘 가운데 하나가 성립하면
   $$
   h(\lambda) \le \int_a^{a + \ln \lambda} f
   $$
   이다.
   - (i) $1 < \lambda$이고 $\lambda \exp(a) \le g(\exp(a))$이다.
   - (ii) $\lambda < 1$이고 $g(\exp(a)) \le \lambda \exp(a)$이다. 이때 $a + \ln \lambda < a$이고 위의 적분은 방향 있는 적분이다.
3. (비의 극한) $\int_0^\infty f$가 수렴하면, $x$에서의 값이 $g(x)/x$인 함수 $[1, \infty) \to \mathbb{R}$는 $\infty$에서 $1$로 수렴한다. 곧
   $$
   \lim_{x \to \infty} \frac{g(x)}{x} = 1
   $$
   이다.
:::

:::english
Real-valued functions are as in the entry on real-valued functions, and "increasing" (in the weak sense) is as in the entry on derivatives and monotonicity. $\ln$ is the natural logarithm, $\exp$ is the exponential function, and $[1, \infty)$, $[0, \infty)$ are as in the entry on notation for unbounded intervals. The oriented integral $\int_\alpha^\beta f$, local integrability and the improper integral $\int_0^\infty f$, and convergence at $\infty$ are as in the corresponding entries.

Let $g : [1, \infty) \to \mathbb{R}$ be an increasing real-valued function. If $0 \le t$, then $1 \le \exp(t)$ by (1) and (2) of the entry on the exponential function, so
$$
f(t) = g(\exp(t))\exp(-t) - 1
$$
defines a real-valued function $f : [0, \infty) \to \mathbb{R}$. For a positive real number $\lambda$ put
$$
h(\lambda) = \lambda - 1 - \ln \lambda.
$$
The names $f$ and $h$ are used only within this entry. Then the following hold.

1. (Preparation) $f$ is locally integrable on $[0, \infty)$. Moreover $h(1) = 0$, and $0 < h(\lambda)$ for every positive real number $\lambda \ne 1$.
2. (Integral accumulated at each deviating point) Let $\lambda \ne 1$ be a positive real number and let $a$ be a real number with $0 \le a$ and $0 \le a + \ln \lambda$. If one of the following two holds, then
   $$
   h(\lambda) \le \int_a^{a + \ln \lambda} f.
   $$
   - (i) $1 < \lambda$ and $\lambda \exp(a) \le g(\exp(a))$.
   - (ii) $\lambda < 1$ and $g(\exp(a)) \le \lambda \exp(a)$. In this case $a + \ln \lambda < a$, and the integral above is an oriented integral.
3. (Limit of the ratio) If $\int_0^\infty f$ converges, then the function $[1, \infty) \to \mathbb{R}$ whose value at $x$ is $g(x)/x$ converges to $1$ at $\infty$, that is,
   $$
   \lim_{x \to \infty} \frac{g(x)}{x} = 1.
   $$
:::

## 직관

$x = \exp(t)$로 두면 $f(t)$는 $g(x)/x - 1$, 곧 비 $g(x)/x$가 $1$에서 벗어난 정도입니다. 그래서 (3)은 "벗어난 정도의 적분이 수렴하면 벗어난 정도 자체가 $0$으로 간다"는 말입니다. 아무 함수에서나 되는 일은 아닙니다. 적분은 짧은 구간에서만 튀는 함수를 알아채지 못하기 때문입니다.

$g$가 단조증가라는 가정이 튀는 일을 막습니다. $x_0 = \exp(a)$에서 $g(x_0) \ge \lambda x_0$($\lambda > 1$)이라 합시다. $x_0$에서 $\lambda x_0$까지 가는 동안 $g(x)$는 $\lambda x_0$ 아래로 내려오지 못하고 $x$는 아직 $\lambda x_0$에 이르지 않았으므로, 그 사이 내내 $g(x) \ge x$입니다. 한 점에서 벗어나면 $t$로 잰 길이가 $\ln \lambda$인 구간 전체에서 벗어나 있는 것이고, 거기서 쌓이는 적분은 $x_0$이 어디든 $h(\lambda)$ 이상입니다. $\lambda < 1$이고 $g(x_0) \le \lambda x_0$이면 거꾸로 $\lambda x_0$에서 $x_0$까지 되돌아보는 구간에서 $g(x) \le \lambda x_0 \le x$입니다.

이상적분이 수렴하면 멀리 있는 구간의 적분은 얼마든지 작아야 합니다. $h(\lambda)$는 $\lambda$만으로 정해지는 양수이므로, 그런 점은 어느 자리부터는 나올 수 없습니다.

증명에서 단조증가는 (2)에서 구간 전체의 $g$를 한 점의 값으로 묶을 때와 (1)의 적분가능성에 쓰이고, 이상적분의 수렴은 (3)에서 코시 판정법을 부를 때만 쓰입니다. $x$로 쓰면 같은 적분은 $(g(x) - x)/x^2$의 적분이지만, 이 항목은 $t$로 쓴 꼴만 진술합니다.

## 증명

:::idea
$\int_a^{a + \ln \lambda} (\lambda \exp(a - t) - 1)\,dt$를 계산하면 정확히 $h(\lambda)$이다. 단조성으로 $f$를 이 피적분함수와 비교해 (2)를 얻고, 이상적분의 코시 판정법에 $\varepsilon = h(\lambda)$를 넣어 (2)와 어긋나게 한다.
:::

:::hint
$\lambda \exp(a) \le g(\exp(a))$이고 $a \le t \le a + \ln \lambda$이면 $f(t)$는 어떤 수 이상입니까? $g(\exp(t))$를 $g(\exp(a))$로 바꾸어 보세요.
:::

:::hint
$F(t) = -\lambda \exp(a - t) - t$의 도함수는 $\lambda \exp(a - t) - 1$입니다. $F(a + \ln \lambda) - F(a)$를 계산하세요. $\lambda < 1$일 때도 같은 식입니다.
:::

:::hint
코시 판정법이 주는 $r$에 대하여 $a$와 $a + \ln \lambda$가 모두 $r$ 이상이면 $\left|\int_a^{a + \ln \lambda} f\right| < h(\lambda)$입니다. (2)의 두 조건이 이때 성립할 수 있습니까?
:::

:::proof
**(1)** $u(t) = g(\exp(t))$로 정한 $u : [0, \infty) \to \mathbb{R}$는 단조증가이다. 실제로 $0 \le t < t'$이면 [[exponential-function|지수함수]]의 (2)에 의해 $1 \le \exp(t) < \exp(t')$이고 $g$가 단조증가이므로 $u(t) \le u(t')$이다. $c$를 양의 실수라 하자. [[monotone-implies-integrable|단조함수의 적분가능성]]의 (4)에 의해 $u$는 $[0, c]$에서 적분가능하다. $t$에서의 값이 $\exp(-t)$인 함수는 [[composition-of-continuous-functions|연속함수의 합성]]의 (2)와 [[continuity-of-sum-and-product|연속함수의 합과 곱]]에 의해 연속이므로 [[continuous-implies-integrable|연속함수의 적분가능성]]의 (2)에 의해 $[0, c]$에서 적분가능하다. [[product-is-integrable|곱의 적분가능성]]의 (1)에 의해 두 함수의 곱이, [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 그 곱에서 상수함수 $1$을 뺀 $f$가 $[0, c]$에서 적분가능하다. $0$은 $[0, \infty)$의 최솟값이므로 [[improper-integral|이상적분]]의 (1)의 (iv)에 의해 $f$는 $[0, \infty)$에서 국소 적분가능하다.

$h(1) = 1 - 1 - 0 = 0$이다. $\lambda \ne 1$이면 [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln \lambda < \lambda - 1$이므로 $0 < h(\lambda)$이다.

**(2)** $w(t) = \lambda \exp(a - t) - 1$로 정한 실함수 $w : [0, \infty) \to \mathbb{R}$를 생각하자. $F(t) = -\lambda \exp(a - t) - t$로 정한 $F : [0, \infty) \to \mathbb{R}$는 [[chain-rule|연쇄 법칙]]의 (2), [[derivative-rules|미분의 계산 규칙]]과 지수함수의 (3)에 의해 미분가능하고
$$
F'(t) = \lambda \exp(a - t) - 1 = w(t)
$$
이다. $w$는 위와 같은 까닭으로 연속이므로 $F$는 연속미분가능하다. 지수함수의 (1)과 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)에 의해 $\exp(-\ln \lambda) = \lambda^{-1}$이므로, $b = a + \ln \lambda$로 두면 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해
$$
\begin{aligned}
\int_a^b w &= F(b) - F(a) \\
&= (-1 - a - \ln \lambda) \\
&\qquad - (-\lambda - a) \\
&= h(\lambda)
\end{aligned}
$$
이다. 이 식은 $a$와 $b$의 순서와 상관없이 성립한다. (1)에 의해 $f$는 $a$와 $b$ 사이에서 적분가능하다.

*(i)의 경우.* $1 < \lambda$이므로 자연로그의 (3)에 의해 $0 < \ln \lambda$이고 $a < b$이다. $a \le t \le b$이면 $\exp(a) \le \exp(t)$이고 $g$가 단조증가이므로 $\lambda \exp(a) \le g(\exp(a)) \le g(\exp(t))$이다. 양의 실수 $\exp(-t)$를 곱하고 $1$을 빼면, 지수함수의 덧셈 법칙의 (1)에 의해 $w(t) \le f(t)$이다. [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)에 의해 $h(\lambda) = \int_a^b w \le \int_a^b f$이다.

*(ii)의 경우.* $\lambda < 1$이므로 $\ln \lambda < 0$이고 $b < a$이다. $b \le t \le a$이면 $\exp(t) \le \exp(a)$이므로 $g(\exp(t)) \le g(\exp(a)) \le \lambda \exp(a)$이고, 같은 계산으로 $f(t) \le w(t)$이다. 따라서 $\int_b^a f \le \int_b^a w$이고, 양쪽의 부호를 바꾸면 방향 있는 적분의 정의에 의해 $h(\lambda) = \int_a^b w \le \int_a^b f$이다.

**(3)** $\int_0^\infty f$가 수렴한다고 하자. 먼저 다음을 보인다.

(가) $\lambda$가 $\lambda \ne 1$인 양의 실수이면, 실수 $s$가 있어 $s \le a$인 모든 실수 $a$에서 (2)의 (i)도 (ii)도 성립하지 않는다. 곧 $s \le a$이면, $1 < \lambda$일 때 $g(\exp(a)) < \lambda \exp(a)$이고, $\lambda < 1$일 때 $\lambda \exp(a) < g(\exp(a))$이다. 또 $0 \le s$로 잡을 수 있다.

(1)에 의해 $0 < h(\lambda)$이므로 [[cauchy-criterion-for-improper-integrals|이상적분의 코시 판정법]]의 (1)에 의해 $0 \le r$인 실수 $r$가 있어, $r \le x_1$, $r \le x_2$인 모든 실수 $x_1$, $x_2$에서 $\left|\int_{x_1}^{x_2} f\right| < h(\lambda)$이다. $s = r + |\ln \lambda|$로 두면 $0 \le s$이다. $s \le a$이면 $r \le a$이고 $r \le a - |\ln \lambda| \le a + \ln \lambda$이므로
$$
\int_a^{a + \ln \lambda} f < h(\lambda)
$$
이다. $0 \le a$이고 $0 \le a + \ln \lambda$이므로 (2)에 의해 (i)도 (ii)도 성립하지 않는다. 이것이 (가)이다.

이제 $\varepsilon$을 양의 실수라 하고 $\eta$를 $\varepsilon$과 $\frac{1}{2}$ 가운데 크지 않은 쪽이라 하자. $0 < \eta < 1$이고 $\eta \le \varepsilon$이다. (가)를 $\lambda = 1 + \eta$와 $\lambda = 1 - \eta$에 써서 $s_1$, $s_2$를 얻고, 둘 가운데 작지 않은 쪽을 $s$로 두고 $K = \exp(s)$로 둔다. $0 \le s$이므로 $1 \le K$이다. $K < x$이면 $a = \ln x$는 지수함수의 (1)과 (2)에 의해 $\exp(a) = x$이고 $s < a$이다. 따라서
$$
(1 - \eta)x < g(x) < (1 + \eta)x
$$
이고, 양의 실수 $x$로 나누면 $\left|\dfrac{g(x)}{x} - 1\right| < \eta \le \varepsilon$이다. $\varepsilon$은 아무 양의 실수였으므로 $g(x)/x$는 $\infty$에서 $1$로 수렴한다.
:::

## 예시와 반례

:::example[바닥 함수]
$g(x) = \lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 (2)에 의해 $[1, \infty)$에서 단조증가입니다. $f(t) = (\lfloor \exp(t) \rfloor - \exp(t))\exp(-t)$이고 바닥 함수의 (3)에 의해 $|f(t)| \le \exp(-t)$입니다. [[p-integrals|p-적분]]의 (4)와 [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 (2)에 의해 $\int_0^\infty f$는 수렴하므로, (3)에 의해 $\lfloor x \rfloor / x$는 $\infty$에서 $1$로 수렴합니다. 이 예에서는 $x - 1 < \lfloor x \rfloor \le x$로 바로 볼 수도 있습니다.
:::

:::example[λ = 2 와 λ = 1/2 에서 쌓이는 양]
$h(2) = 1 - \ln 2$이고 $h\left(\frac{1}{2}\right) = \ln 2 - \frac{1}{2}$입니다. 어림하면 $0.307$과 $0.193$입니다. $g(\exp(a)) \ge 2\exp(a)$이면 $a$에서 $a + \ln 2$까지의 적분이 $1 - \ln 2$ 이상이고, $\ln 2 \le a$이고 $g(\exp(a)) \le \frac{1}{2}\exp(a)$이면 $a - \ln 2$에서 $a$까지의 적분이 $-\left(\ln 2 - \frac{1}{2}\right)$ 이하입니다. $\lambda$가 $1$에 가까우면 양은 작아지지만($h(1.1) \approx 0.0047$, $h(0.9) \approx 0.0054$) 여전히 양수입니다.
:::

:::counterexample[단조증가를 빼면: 드문드문 튀는 함수]
$g : [1, \infty) \to \mathbb{R}$를, 어떤 자연수 $n$에 대하여 $x = \exp(n)$이면 $g(x) = 2x$, 그 밖의 $x$에서는 $g(x) = x$로 정합니다. $f(t)$는 $t$가 자연수이면 $1$, 아니면 $0$입니다. $0 < c$이면 $[0, c]$ 안의 자연수는 유한 개이므로 [[changing-finitely-many-values|유한 개의 값을 바꾼 함수의 적분]]의 (1)에 의해 $\int_0^c f = 0$이고, $\int_0^\infty f$는 $0$으로 수렴합니다. 그러나 $\exp(n)$에서 비는 $2$이므로 $g(x)/x$는 $\infty$에서 $1$로 수렴하지 않습니다. $g$는 $\exp(n)$ 바로 뒤에서 값이 줄어드므로 단조증가가 아닙니다.
:::

:::counterexample[(3)의 역: 비가 천천히 1 로 가는 함수]
$g(x) = x + \dfrac{x}{1 + \ln x}$로 둡니다. $1 \le x$에서 $v = (1 + \ln x)^{-1}$로 쓰면 $0 < v \le 1$이고 $g'(x) = 1 + v - v^2 \ge 1$이므로 $g$는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 순증가입니다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $g(x)/x = 1 + v$는 $\infty$에서 $1$로 수렴합니다. 그런데 $f(t) = \dfrac{1}{1 + t}$이고 $\int_0^c f = \ln(1 + c)$는 [[laws-of-logarithm|로그의 성질]]의 (5)에 의해 위로 유계가 아니므로 $\int_0^\infty f$는 수렴하지 않습니다. 그래서 (3)의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[$g(x) = 2x$일 때 $\int_0^\infty f$는 수렴하는가?]
수렴하지 않습니다. $f(t) = 2\exp(t)\exp(-t) - 1 = 1$이므로 $\int_0^c f = c$입니다. (3)으로도 알 수 있습니다. 수렴한다면 $g(x)/x$가 $1$로 수렴해야 하는데, 이 비는 늘 $2$입니다. $\lambda = 2$로 (2)의 (i)을 쓰면 적분이 $h(2) = 1 - \ln 2 \approx 0.307$ 이상이라고 하는데, 실제 값은 $\ln 2 \approx 0.693$입니다.
:::

:::check[(2)의 (ii)에서 $0 \le a + \ln \lambda$가 필요한 까닭은?]
$\lambda < 1$이면 적분하는 구간은 $a$에서 왼쪽으로 $a + \ln \lambda$까지입니다. $f$는 $[0, \infty)$에서만 정해져 있으므로 왼쪽 끝이 $0$보다 작으면 적분이 뜻을 갖지 않습니다. (3)의 증명에서는 $s = r + |\ln \lambda|$로 잡아 이 조건을 맞춥니다.
:::
