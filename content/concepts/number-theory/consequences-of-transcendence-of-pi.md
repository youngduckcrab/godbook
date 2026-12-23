---
title: π 의 초월성의 따름
title_en: Consequences of the Transcendence of Pi
aliases: [π와 대수적 수의 계산, e + π 와 eπ, 대수적 수 위에서 지수함수는 단사, consequences of the transcendence of pi, e plus pi and e times pi]
kind: corollary
field: number-theory
msc: ["11J81"]
level: undergrad
summary: "π 의 0 이 아닌 정수 지수의 거듭제곱과 제곱근, π 에 0 이 아닌 대수적 수를 곱한 수와 대수적 수를 더한 수는 초월수이다. e + π 와 eπ 가운데 적어도 하나는 초월수이다. 또 서로 다른 대수적 수에서 지수함수의 값은 서로 다르다."
requires: [definition-of-pi, complex-field, square-root-exists, power-of-a-complex-number, real-power, exponential-function, rational-and-irrational-numbers, polynomial-ring, evaluation-homomorphism, complex-exponential-function, addition-law-of-complex-exponential, periodicity-of-trigonometric-functions, algebraic-number, field-of-algebraic-numbers, arithmetic-of-transcendental-numbers, transcendence-of-pi]
proof: full
sources:
  - ref: popescu-lindemann-weierstrass
    loc: "2절 π is a transcendental number, Corollary 2.1 (p.11)"
    checked: original
    note: "(4)의 진술과 증명의 얼개를 출처에서 가져왔다. 출처는 e^α = e^β 이면 α − β = 2kπi 이고 k ≠ 0 이면 π 가 대수적 수가 된다고 적는다."
  - ref: judson-abstract-algebra
    loc: "21.5절 Exercises, 연습문제 26, 27 (p.277); 21.3절 Geometric Constructions, Squaring the circle (p.274); 21.1절 Extension Fields, Example 21.7 (p.262)"
    checked: original
    note: "연습문제 26 은 α, β 가 초월수일 때 αβ 와 α + β 가운데 하나가 초월수임을 보이라는 것이다. (3)은 π 만 초월수라는 것으로 충분하다. 연습문제 27 은 α 가 F 위에서 초월적이면 F(α) 의 원소 가운데 F 에 없는 것은 모두 F 위에서 초월적임을 보이라는 것으로, (1)과 (2)를 담는 꼴이다. p.274 는 π 가 초월수여서 √π 도 초월수라는 것을 쓴다. p.262 는 π + e 가 초월수인지 대수적 수인지 알려져 있지 않다고 적는다."
  - ref: milla-transcendence-of-pi
    loc: "5장 The Squaring of the Circle, Theorem 5.1 의 증명 (p.14); 3장, Lemma 3.5 (p.11)"
    checked: original
    note: "출처는 √π 가 대수적 수이면 π = √π·√π 도 대수적 수가 된다는 것을 원적 문제의 증명에서 쓴다. (1)의 제곱근에 관한 부분과 같은 논법이다. Lemma 3.5 는 대수적 수의 제곱근이 대수적 수라는 것을 담고 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수와 초월수는 [[algebraic-number|대수적 수와 초월수]], 대수적 수 전체의 체 $\mathbb{A}$는 [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 것이다. 원주율 $\pi$는 [[definition-of-pi|원주율]], 수 $e = \exp(1)$은 [[real-power|양수의 실수 지수 거듭제곱]]의 (5), 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], 복소수에서의 $\exp$는 [[complex-exponential-function|복소 지수함수]]의 것이다.

1. (거듭제곱과 제곱근) $0$이 아닌 정수 $n$에 대하여 $\pi^n$은 초월수이다. $\sqrt{\pi}$는 초월수이다.
2. (대수적 수와의 계산) $\alpha$가 대수적 수이면 $\pi + \alpha$는 초월수이고, $\alpha \ne 0$이면 $\alpha\pi$는 초월수이다. 특히 $2\pi i$는 초월수이고, $0$이 아닌 유리수 $q$에 대하여 $q\pi$는 초월수이다. 더 일반적으로 $f \in \mathbb{A}[X]$가 상수 다항식이 아니면 $f(\iota(\pi))$는 초월수이다.
3. ($e + \pi$와 $e\pi$) $e + \pi$와 $e\pi$ 가운데 적어도 하나는 초월수이다. 따라서 둘 가운데 적어도 하나는 무리수이다.
4. (대수적 수 위에서 지수함수는 단사) $\alpha$, $\beta$가 대수적 수이고 $\exp(\alpha) = \exp(\beta)$이면 $\alpha = \beta$이다.
:::

:::english
Algebraic and transcendental numbers are those of the item on algebraic numbers, and the field $\mathbb{A}$ of all algebraic numbers is that of the field of algebraic numbers. The number $\pi$ is that of the definition of $\pi$, the number $e = \exp(1)$ is that of (5) of real powers of a positive number, the function $\iota$ and the convention of writing a real number in place of a complex number are those of the field of complex numbers, and $\exp$ on complex numbers is the complex exponential function.

1. (Powers and the square root) $\pi^n$ is transcendental for every nonzero integer $n$. The number $\sqrt{\pi}$ is transcendental.
2. (Arithmetic with algebraic numbers) If $\alpha$ is algebraic, then $\pi + \alpha$ is transcendental, and if $\alpha \ne 0$, then $\alpha\pi$ is transcendental. In particular $2\pi i$ is transcendental, and $q\pi$ is transcendental for every nonzero rational number $q$. More generally, if $f \in \mathbb{A}[X]$ is not a constant polynomial, then $f(\iota(\pi))$ is transcendental.
3. ($e + \pi$ and $e\pi$) At least one of $e + \pi$ and $e\pi$ is transcendental. Hence at least one of the two is irrational.
4. (The exponential function is injective on the algebraic numbers) If $\alpha$ and $\beta$ are algebraic and $\exp(\alpha) = \exp(\beta)$, then $\alpha = \beta$.
:::

## 직관

대수적 수 전체는 체입니다. 그래서 $\pi$에 대수적 수를 더하거나 곱한 결과가 대수적 수라면, 거꾸로 계산해 $\pi$도 대수적 수가 됩니다. (1)과 (2)는 이 말을 여러 꼴로 적은 것입니다.

초월수끼리 계산할 때는 이 논법을 쓸 수 없습니다. 하지만 합과 곱을 함께 보면 말할 수 있는 것이 있습니다. $e + \pi$와 $e\pi$가 둘 다 대수적 수라면 $e$와 $\pi$는 계수가 대수적 수인 이차식 $X^2 - (e + \pi)X + e\pi$의 두 근이고, 그런 다항식의 근은 대수적 수입니다. 이 논법은 둘 가운데 어느 쪽이 초월수인지는 말해 주지 않습니다.

(4)는 지수함수의 주기 $2\pi i$가 초월수라는 것에서 나옵니다. 지수함수의 값이 같은 두 수의 차는 $2\pi i$의 정수배이므로, $0$이 아니면 대수적 수일 수 없습니다.

## 증명

:::idea
[[transcendence-of-pi|π 의 초월성]]에 초월수의 계산 법칙을 씁니다. (4)는 $\exp(\alpha - \beta) = 1$에서 $\alpha - \beta$를 $2\pi i$의 정수배로 적습니다.
:::

:::hint
(4)에서 $\exp(z) = 1$이면 절댓값을 비교해 $\operatorname{Re} z = 0$을 얻는다.
:::

:::proof
"초월수의 계산의 (n)"은 [[arithmetic-of-transcendental-numbers|초월수의 계산]]의 (n)이다. [[transcendence-of-pi|π 의 초월성]]의 (2)에 의해 $t = \iota(\pi)$는 초월수이다.

**1의 증명.** $n$이 자연수이면 $t^n = \iota(\pi^n)$은 초월수의 계산의 (1)의 (iv)에 의해 초월수이다. $n$이 음의 정수이면 $\pi^n = 1/\pi^{-n}$이고 $-n$은 자연수이므로, 앞의 것과 초월수의 계산의 (1)의 (iii)에 의해 $\pi^n$은 초월수이다. $\iota(\sqrt{\pi})^2 = t$이므로([[square-root-exists|제곱근의 존재]]) 초월수의 계산의 (1)의 (iv)에 의해 $\sqrt{\pi}$는 초월수이다.

**2의 증명.** 앞의 두 주장은 초월수의 계산의 (1)의 (i), (ii)이다. $2i$와 $0$이 아닌 유리수 $q$를 옮긴 $\iota(q)$는 $\mathbb{A}$의 $0$이 아닌 원소이다([[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)). 마지막 주장은 초월수의 계산의 (2)이다.

**3의 증명.** $s = \iota(e)$, $u = \iota(\pi)$로 두면 $u$가 초월수이므로, 초월수의 계산의 (3)에 의해 $s + u = \iota(e + \pi)$와 $su = \iota(e\pi)$ 가운데 적어도 하나는 초월수이다. 초월수인 실수는 무리수이다([[algebraic-number|대수적 수와 초월수]]의 (3)의 (iii)).

**4의 증명.** $z = \alpha - \beta$로 두면 $z \in \mathbb{A}$이고 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)에 의해 $\exp(z) = 1$이다. 그 항목의 (6)에 의해 $\exp(\operatorname{Re} z) = |\exp(z)| = 1$이므로 $\operatorname{Re} z = 0$이다([[exponential-function|지수함수]]의 (1)). $y = \operatorname{Im} z$로 두면 $z = iy$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $y = 2\pi m$인 정수 $m$이 있다. $m \ne 0$이면 $z = 2m i\,\iota(\pi)$는 (2)에 의해 초월수이므로 $z \in \mathbb{A}$와 어긋난다. 따라서 $m = 0$이고 $z = 0$, 곧 $\alpha = \beta$이다.
:::

## 예시와 반례

:::example[$\pi$로 만든 여러 초월수]
$\pi^2$, $1/\pi$, $\pi/180$, $\pi + \sqrt{2}$, $\sqrt{3}\,\pi$, $\pi^3 - 5\pi + 1$은 모두 초월수입니다. 앞의 둘은 (1)에서 $n = 2$, $n = -1$로 둔 것이고, 나머지는 (2)입니다. 반지름 $r$이 양의 대수적 수이면 원의 둘레 $2\pi r$와 원판의 넓이 $\pi r^2$도 (2)에 의해 초월수입니다.
:::

:::example[대수적 수 위에서 $\exp$의 값]
(4)에 의해 $\exp(\sqrt{2})$, $\exp(\sqrt{3})$, $\exp(i)$, $\exp(1)$, $\exp(0)$은 서로 다릅니다. 값을 어림하지 않아도, 지수 $\sqrt{2}, \sqrt{3}, i, 1, 0$이 서로 다른 대수적 수라는 것으로 알 수 있습니다.
:::

:::counterexample[(2)에서 $\alpha$가 초월수이면 결론이 깨지는 예]
$\alpha = -\pi$이면 $\pi + \alpha = 0$이고, $\alpha = 1/\pi$이면 $\alpha\pi = 1$입니다. 둘 다 대수적 수입니다. (1)에서 $n = 0$이면 $\pi^0 = 1$이므로 $n \ne 0$이라는 조건도 뺄 수 없습니다.
:::

:::counterexample[(4)에서 $\alpha$가 대수적 수가 아닌 예]
$\alpha = 2\pi i$, $\beta = 0$이면 $\exp(\alpha) = 1 = \exp(\beta)$이지만 $\alpha \ne \beta$입니다. $\beta$는 대수적 수이고 $\alpha$는 (2)에 의해 초월수입니다.
:::

## 확인 질문

:::check[(3)의 증명에서 $e$가 초월수라는 것을 썼는가?]
쓰지 않았습니다. 초월수의 계산의 (3)은 두 수 가운데 하나가 초월수이면 됩니다. 그래서 $e$를 아무 복소수 $s$로 바꾸어도 $s + \pi$와 $s\pi$ 가운데 적어도 하나는 초월수입니다.
:::

:::check[$e + \pi$와 $e - \pi$ 가운데 적어도 하나가 초월수라고 할 수 있는가?]
그렇습니다. 둘 다 대수적 수이면 그 차의 절반 $\pi = \frac{1}{2}\bigl((e + \pi) - (e - \pi)\bigr)$도 대수적 수가 되어 $\pi$의 초월성과 어긋납니다.
:::
