---
title: e 의 초월성의 따름
title_en: Consequences of the Transcendence of e
aliases: [e^r의 초월성, 쌍곡코사인과 쌍곡사인의 유리수에서의 값, transcendence of e^r for rational r, transcendence of cosh and sinh at rational numbers]
kind: corollary
field: number-theory
msc: ["11J81"]
level: undergrad
summary: 0 이 아닌 유리수 r 에서 e^r, cosh r, sinh r 는 초월수이다. 계수가 대수적 수이고 상수가 아닌 다항식의 e^r 에서의 값도 초월수이며, 대수적 수를 계수로 하는 1, e, e², … 의 관계는 계수가 모두 0 인 것뿐이다. 1 이 아닌 양의 대수적 수의 자연로그는 무리수이다.
requires: [transcendence-of-e, algebraic-number, field-of-algebraic-numbers, arithmetic-of-transcendental-numbers, rational-and-irrational-numbers, complex-field, evaluation-homomorphism, real-power, exponential-function, natural-logarithm, hyperbolic-cosine-and-sine]
proof: full
sources:
  - ref: popescu-lindemann-weierstrass
    loc: "3절 Lindemann-Weierstrass Theorem, Corollary 3.2 (p.16)"
    checked: original
    note: "출처의 따름정리는 0 이 아닌 대수적 수 α 에서 e^α 이 초월수라는 것이다. 이 항목의 (1)은 α 가 유리수인 경우이고, e 의 초월성만으로 얻는다."
  - ref: afp-transcendental-numbers
    loc: "transcendental_sinh, transcendental_cosh (Hermite_Lindemann.thy:2391–2411); transcendental_tanh (2495–); transcendental_complex_logarithm, transcendental_Ln (2356–2370)"
    checked: original
    note: "형식 증명은 0 이 아닌 대수적 수 z 에서 sinh z 와 cosh z 가 초월수임을 지수함수의 합에 관한 정리로 보인다. 이 항목의 (3)은 z 가 유리수인 경우이고, 이차방정식 하나로 (1)에서 얻는다. 첫 확인 질문의 sinh r/cosh r 는 transcendental_tanh 에서 z 가 유리수인 경우이다. transcendental_Ln 은 0 도 1 도 아닌 대수적 수의 로그가 초월수라는 것으로, (5)보다 강한 결론이다."
  - ref: mathlib4-transcendental-numbers
    loc: "Complex.transcendental_exp, Complex.transcendental_log (NumberTheory_Transcendental_Lindemann_Basic.lean:228–236, 241–246)"
    checked: original
    note: "앞의 것은 0 이 아닌 대수적 수 a 에서 exp a 가 초월수라는 것이고 (1)은 a 가 유리수인 경우이다. 뒤의 것은 대수적 수 u 의 로그가 0 이 아니면 초월수라는 것으로, (5)보다 강한 결론이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수와 초월수는 [[algebraic-number|대수적 수와 초월수]]의 것이고, 대수적 수 전체의 체 $\mathbb{A}$는 [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 것이다. $e^x$은 [[real-power|양수의 실수 거듭제곱]], $\cosh$와 $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], $\ln$은 [[natural-logarithm|자연로그]]의 것이다. 실수 $x$를 복소수로 옮긴 것은 $\iota(x)$이다([[complex-field|복소수체]]). 유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고, $r$은 $0$이 아닌 유리수이다.

1. (유리수 지수) $e^r$은 초월수이다.
2. (다항식의 값) $f \in \mathbb{A}[X]$가 상수 다항식이 아니면 $f(\iota(e^r))$은 초월수이다.
3. (쌍곡코사인과 쌍곡사인) $\cosh r$와 $\sinh r$는 초월수이다.
4. (대수적 수를 계수로 하는 관계) $n$이 $0$ 이상인 정수이고 $\alpha_0, \dots, \alpha_n \in \mathbb{A}$가 모두 $0$은 아니면
   $$
   \alpha_0 + \alpha_1\,\iota(e) + \cdots + \alpha_n\,\iota(e)^n \ne 0
   $$
   이다.
5. (자연로그) $x$가 양의 실수이고 대수적 수이며 $x \ne 1$이면 $\ln x$는 무리수이다.
:::

:::english
Algebraic and transcendental numbers are those of algebraic and transcendental numbers, and $\mathbb{A}$ is the field of all algebraic numbers. $e^x$ is that of real powers of positive numbers, $\cosh$ and $\sinh$ are the hyperbolic cosine and the hyperbolic sine, and $\ln$ is the natural logarithm. $\iota(x)$ is the real number $x$ regarded as a complex number. Rational and irrational numbers are as usual, and $r$ is a nonzero rational number.

1. (Rational exponents) $e^r$ is transcendental.
2. (Values of polynomials) If $f \in \mathbb{A}[X]$ is not a constant polynomial, then $f(\iota(e^r))$ is transcendental.
3. (Hyperbolic cosine and sine) $\cosh r$ and $\sinh r$ are transcendental.
4. (Relations with algebraic coefficients) If $n$ is a nonnegative integer and $\alpha_0, \dots, \alpha_n \in \mathbb{A}$ are not all $0$, then
   $$
   \alpha_0 + \alpha_1\,\iota(e) + \cdots + \alpha_n\,\iota(e)^n \ne 0 .
   $$
5. (Natural logarithm) If $x$ is a positive real number that is algebraic and $x \ne 1$, then $\ln x$ is irrational.
:::

## 직관

초월수 하나를 얻으면, 거기서 대수적인 계산으로 만든 수 가운데 많은 것이 저절로 초월수가 됩니다. 만든 수가 대수적 수라면 계산을 거꾸로 따라가 처음의 수도 대수적 수가 되기 때문입니다. $e^r$에서는 $r$의 분모만큼 거듭제곱하면 $e$의 정수 거듭제곱이 되고, $\cosh r$에서는 $e^r$을 근으로 갖는 이차방정식을 풀면 됩니다.

(4)는 초월수의 정의보다 강해 보입니다. 정의에서는 계수가 유리수인 관계만 없다고 했는데, (4)는 계수에 $\sqrt{2}$나 $i$를 허락해도 없다고 말합니다. 계수가 대수적 수이고 $0$이 아닌 다항식의 근은 다시 대수적 수이므로 두 말은 같은 말입니다.

(5)는 (1)을 로그 쪽에서 읽은 것입니다. $\ln x$가 $0$이 아닌 유리수 $r$이면 $x = e^r$은 초월수여야 합니다. 여기서 얻는 것은 $\ln x$가 무리수라는 것까지입니다.

## 증명

:::idea
(1)은 $e$에서 거듭제곱과 거듭제곱근, 역수로 $e^r$에 이른다. (2)는 초월수의 계산의 다항식 규칙이고, (3)은 $\cosh r$나 $\sinh r$가 대수적 수이면 $e^r$이 대수적 수를 계수로 하는 이차방정식의 근이 된다는 것이다. (4)는 대수적 수를 계수로 하는 다항식의 근이 대수적 수라는 것, (5)는 (1)의 대우이다.
:::

:::hint
$t = e^r$로 두면 $t^2 - 2(\cosh r)t + 1 = 0$이고 $t^2 - 2(\sinh r)t - 1 = 0$이다.
:::

:::proof
**1의 증명.** [[transcendence-of-e|e 는 초월수이다]]의 (2)에 의해 $e$는 초월수이다. $r > 0$이면 $r = a/b$인 자연수 $a$, $b$가 있고, $(e^r)^b = e^a$이다([[real-power|양수의 실수 거듭제곱]]의 (1)과 (4)의 (iii)). $e^a$은 초월수 $e$의 $a$제곱이고 $e^r$은 $b$제곱이 $e^a$인 수이므로, [[arithmetic-of-transcendental-numbers|초월수의 계산]]의 (1)의 (iv)에 의해 차례로 $e^a$과 $e^r$이 초월수이다. $r < 0$이면 $e^r = 1/e^{-r}$이고 $e^{-r}$은 초월수이므로 같은 항목의 (1)의 (iii)에 의해 $e^r$은 초월수이다.

**2의 증명.** (1)에 의해 $\iota(e^r)$은 초월수이므로 초월수의 계산의 (2)이다.

**3의 증명.** $t = e^r$로 두면 $t^{-1} = e^{-r}$이고 $2\cosh r = t + t^{-1}$, $2\sinh r = t - t^{-1}$이다. $t$를 곱하면
$$
\begin{aligned}
t^2 - 2(\cosh r)\,t + 1 &= 0, \\
t^2 - 2(\sinh r)\,t - 1 &= 0
\end{aligned}
$$
이다. $\cosh r$가 대수적 수이면 $X^2 - 2\iota(\cosh r)X + 1$은 상수 다항식이 아닌 $\mathbb{A}[X]$의 원소이고 $\iota(t)$는 그 근이므로, [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (2)의 (i)에 의해 $t$는 대수적 수이다. 이것은 (1)과 모순이다. $\sinh r$도 $X^2 - 2\iota(\sinh r)X - 1$로 같다.

**4의 증명.** $g = \sum_{k=0}^{n} \alpha_k X^k \in \mathbb{A}[X]$로 두면 $g \ne 0$이고 식의 왼쪽은 $g(\iota(e))$이다([[evaluation-homomorphism|대입 준동형]]의 (1)). $g$가 상수 다항식이면 $g(\iota(e))$는 그 상수이고 $0$이 아니다. 상수 다항식이 아니면 (2)를 $r = 1$에 써서 $g(\iota(e))$는 초월수이고, $0$은 대수적 수이므로 $g(\iota(e)) \ne 0$이다.

**5의 증명.** $s = \ln x$가 유리수라 하자. $x \ne 1$이므로 $s \ne \ln 1 = 0$이고([[natural-logarithm|자연로그]]의 (1), (3)), (1)에 의해 $e^s$은 초월수이다. 그런데 $e^s = \exp(\ln x) = x$는 대수적 수이므로([[exponential-function|지수함수]]의 (1)) 모순이다.
:::

## 예시와 반례

:::example[e 에서 얻는 초월수와 무리수]
$\sqrt{e}$와 $e^{-2/3}$은 (1)에 의해, $e^2 + \sqrt{2}\,e - 5$는 (2)에 의해 초월수입니다. $\cosh 1 = (e + e^{-1})/2$과 $\sinh 1 = (e - e^{-1})/2$은 (3)에 의해 초월수입니다. $\sqrt{2}$는 $1$이 아닌 양의 대수적 수이므로 (5)에 의해 $\ln(1 + \sqrt{2})$와 $\ln \sqrt{2}$는 무리수입니다($1 + \sqrt{2}$도 대수적 수입니다).
:::

:::counterexample[초월수 둘 사이에 대수적인 관계가 있는 예]
$\cosh 1$과 $\sinh 1$은 둘 다 초월수이지만 $(\cosh 1)^2 - (\sinh 1)^2 = 1$입니다([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2)). (4)는 $e$ 하나의 거듭제곱들 사이에 관계가 없다고 말할 뿐, 초월수 여럿 사이의 관계에 대해서는 말하지 않습니다. 이 예에서는 두 초월수의 제곱의 차가 대수적 수 $1$입니다.
:::

## 확인 질문

:::check[$r$이 $0$이 아닌 유리수일 때 $\dfrac{\sinh r}{\cosh r}$는 초월수인가?]
그렇습니다. $y = \sinh r/\cosh r$, $t = e^r$로 두면 $y = (t^2 - 1)/(t^2 + 1)$이므로 $(1 - y)t^2 = 1 + y$입니다. $1 - y = 2/(t^2 + 1) \ne 0$입니다. $y$가 대수적 수이면 $t^2 = (1 + y)/(1 - y)$도 대수적 수인데, $t^2 = e^{2r}$은 (1)에 의해 초월수이므로 모순입니다.
:::

:::check[$x$가 양의 실수일 때 $x$와 $\ln x$가 둘 다 유리수일 수 있는가?]
$x = 1$일 때만 그렇습니다. $\ln 1 = 0$입니다. $x \ne 1$이면, $x$가 유리수일 때 $x$는 대수적 수이므로 (5)에 의해 $\ln x$는 무리수입니다. $x = e$처럼 $\ln x$가 $0$이 아닌 유리수이면 $x$는 (1)에 의해 초월수입니다.
:::
