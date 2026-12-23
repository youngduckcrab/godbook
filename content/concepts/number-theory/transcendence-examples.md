---
title: 초월수의 예와 대수적 독립의 예
title_en: Examples of Transcendence and Algebraic Independence
aliases: [e 의 거듭제곱의 대수적 독립, e + e^√2 의 초월성, 대수적으로 독립인 수의 존재, examples of algebraically independent numbers]
kind: proposition
field: number-theory
msc: ["11J85", "11J81"]
level: undergrad
summary: "θ 가 차수 d 인 대수적 수이면 exp(1), exp(θ), …, exp(θ^(d−1)) 은 대수적으로 독립이다. 따라서 모든 n 에 대하여 대수적으로 독립인 실수 n개가 있고, e 와 e^√2 의 합과 곱은 초월수이다. 코사인과 사인의 값의 곱이나 e 와의 합과 곱도 초월수이다."
requires: [algebraic-number, field-of-algebraic-numbers, complex-field, complex-exponential-function, real-power, cosine-and-sine, trigonometric-addition-formulas, nth-root, algebraic-element-and-minimal-polynomial, eisenstein-criterion, addition-law-of-complex-exponential, arithmetic-of-transcendental-numbers, consequences-of-transcendence-of-pi, forms-of-lindemann-weierstrass, transcendence-of-logarithms, transcendence-of-trigonometric-values, algebraically-independent-numbers, algebraic-independence-of-exponentials, span-and-independence-over-a-field]
proof: full
sources:
  - ref: afp-transcendental-numbers
    loc: "corollary Hermite_Lindemann_original (Hermite_Lindemann.thy:2232–2314), corollary sum_of_exp_transcendentalI (:2329–2350)"
    checked: original
    note: "이 항목이 쓰는 두 정리의 형식 증명이 있는 자리이다. 앞의 것은 (1)–(3)에, 뒤의 것은 (4)의 e 가 든 네 수에 쓰인다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "2장 Complex Number Fields, Theorem 9 (p.12)와 그 뒤의 문단 (p.13), 3장 Extensions of Complex Number Fields, Proposition 10 과 증명 (p.14)"
    checked: original
    note: "Theorem 9 는 겔폰트–슈나이더 정리의 진술이다(출처의 표기는 Gelfand-Schneider): α 가 0 도 1 도 아닌 대수적 수이고 β 가 유리수가 아닌 대수적 수이면 α^β 은 초월수이다. 증명은 베이커의 책 Theorem 2.1 에 맡긴다. 13쪽은 이 정리가 2^√2 이 초월수인지를 묻는 힐베르트의 일곱째 문제에 답한다고 적으며, 반례 '이 강의의 정리로 판정되지 않는 수' 의 둘째 수가 그것이다. 첫째 수 e^π 은 α = −1, β = −i 로 두고 α^β 의 값으로 exp(β·iπ) 를 잡은 경우이다. Proposition 10 의 증명 첫머리는 (1)의 증명에서 1, θ, …, θ^(d−1) 의 일차독립을 보이는 논법과 같다."
  - ref: judson-abstract-algebra
    loc: "21.1절 Extension Fields, Example 21.7 (p.262)"
    checked: original
    note: "출처는 π + e 가 초월수인지 대수적 수인지 알려져 있지 않다고 적는다. 반례 '이 강의의 정리로 판정되지 않는 수' 의 셋째 수이다."
  - ref: leinster-galois-theory
    loc: "4.2절 Algebraic and transcendental elements, Examples 4.2.11 ii (p.57), 3.3절 Irreducible polynomials, Exercise 3.3.15 (p.47)"
    checked: original
    note: "앞의 것은 ∛2 의 최소다항식이 t^3 − 2 라는 것을 이 다항식이 기약이라는 것에서 얻고, 기약임을 보이는 방법의 하나로 아이젠슈타인 판정법을 든다. 예시 'e, exp(∛2), exp(∛4) 로 만든 수' 의 ∛2 와 같은 수이다. 뒤의 것은 같은 판정법으로 모든 n 에 대하여 차수가 n 인 기약다항식이 있음을 보이라는 문제이고, (2)의 증명이 쓰는 X^n − 2 와 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수, 그 차수, 초월수는 [[algebraic-number|대수적 수와 초월수]]의 것이고, 대수적으로 독립이라는 말은 [[algebraically-independent-numbers|대수적으로 독립인 수]]의 것이다. $\iota$는 [[complex-field|복소수체]], $\exp$는 [[complex-exponential-function|복소 지수함수]], $e$와 $e^x$은 [[real-power|양수의 실수 거듭제곱]], $\cos$와 $\sin$은 [[cosine-and-sine|코사인과 사인]], $\sqrt[n]{2}$는 [[nth-root|n제곱근]]의 것이다.

1. (한 대수적 수의 거듭제곱) $\theta$가 차수가 $d$인 대수적 수이면, 길이 $d$인 열 $\exp(1), \exp(\theta), \dots, \exp(\theta^{d-1})$은 대수적으로 독립이다.
2. (몇 개든 있다) $n$이 자연수이고 $\theta = \sqrt[n]{2}$이면, 길이 $n$인 실수의 열 $e, e^{\theta}, \dots, e^{\theta^{n-1}}$은 대수적으로 독립이다.
3. ($e$와 $e^{\sqrt{2}}$) $e$, $e^{\sqrt{2}}$은 대수적으로 독립이다. 특히 $e + e^{\sqrt{2}}$과 $e \cdot e^{\sqrt{2}}$은 초월수이다.
4. (코사인과 사인) $x$가 $0$이 아닌 실수이고 대수적 수이면 다음 수는 모두 초월수이다: $\cos x \sin x$, $e + \cos x$, $e + \sin x$, $e\cos x$, $e\sin x$.
:::

:::english
Algebraic numbers, their degree and transcendental numbers are as usual, and algebraic independence is that of algebraically independent numbers. $\iota$ is that of the field of complex numbers, $\exp$ is the complex exponential function, $e$ and $e^x$ are those of real powers of positive numbers, $\cos$ and $\sin$ are the cosine and the sine, and $\sqrt[n]{2}$ is the $n$th root.

1. (Powers of one algebraic number) If $\theta$ is an algebraic number of degree $d$, then the sequence $\exp(1), \exp(\theta), \dots, \exp(\theta^{d-1})$ of length $d$ is algebraically independent.
2. (Any number of them) If $n$ is a natural number and $\theta = \sqrt[n]{2}$, then the sequence $e, e^{\theta}, \dots, e^{\theta^{n-1}}$ of $n$ real numbers is algebraically independent.
3. ($e$ and $e^{\sqrt{2}}$) The sequence $e$, $e^{\sqrt{2}}$ is algebraically independent. In particular, $e + e^{\sqrt{2}}$ and $e \cdot e^{\sqrt{2}}$ are transcendental.
4. (Cosine and sine) If $x$ is a nonzero real number which is algebraic, then all of the following numbers are transcendental: $\cos x \sin x$, $e + \cos x$, $e + \sin x$, $e\cos x$, $e\sin x$.
:::

## 직관

초월수끼리 더하거나 곱한 결과는 대수적 수일 수도 있습니다. 그래서 $e$와 $\pi$의 합이나 곱에 대해서는 적어도 하나가 초월수라는 것까지만 알 수 있었습니다. 두 수가 모두 대수적 수에서의 지수함수의 값이면 사정이 다릅니다. 지수가 유리수 계수로 얽혀 있는지만 확인하면 됩니다.

(1)은 지수를 얻는 쉬운 방법입니다. 차수가 $d$인 대수적 수 $\theta$의 거듭제곱 $1, \theta, \dots, \theta^{d-1}$ 사이에는 유리수 계수의 일차관계가 없습니다. 있다면 $\theta$가 차수가 $d$보다 작은 다항식의 근이 되기 때문입니다.

(4)의 $e\cos x$ 같은 수는 지수함수의 값을 곱하고 더한 것이므로, 풀어 쓰면 서로 다른 지수를 가진 항의 합이 됩니다. 이때는 대수적 독립까지 갈 것 없이 지수가 서로 다르고 $0$이 아닌지만 보면 됩니다.

## 증명

:::idea
(1)–(3)은 지수가 유리수체 위에서 일차독립임을 확인하고 지수함수의 값의 대수적 독립을 쓴다. (4)는 $\exp$의 값의 합으로 풀어 쓴다.
:::

:::hint
$\sqrt[n]{2}$는 아이젠슈타인 판정법으로 기약인 $X^n - 2$의 근이다.
:::

:::hint
$e\cos x = \frac{1}{2}\exp(1 + ix) + \frac{1}{2}\exp(1 - ix)$이다.
:::

:::proof
**(1)의 증명.** $d \ge 1$이다. 유리수 $q_0, \dots, q_{d-1}$에 대하여 $\sum_{k=0}^{d-1} \iota(q_k)\theta^k = 0$이라 하자. $h = \sum_{k=0}^{d-1} q_kX^k \in \mathbb{Q}[X]$로 두면 $h^{\iota}(\theta) = 0$이다. $h \ne 0$이면 $\deg h \le d - 1$이어서 [[algebraic-number|대수적 수와 초월수]]의 (4)의 (iii)과 어긋난다. 따라서 $h = 0$이고 모든 $q_k = 0$이다. 곧 $1, \theta, \dots, \theta^{d-1}$은 $\iota(\mathbb{Q})$ 위에서 [[span-and-independence-over-a-field|일차독립]]이다. 이 수들은 대수적 수이므로 [[algebraic-independence-of-exponentials|지수함수의 값의 대수적 독립]]의 (1)에서 나온다.

**(2)의 증명.** $X^n - 2$는 [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)에 의해 $\mathbb{Q}$ 위에서 기약이고 모닉이며, 실수 $\theta = \sqrt[n]{2}$를 근으로 갖는다. [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (5)에 의해 이것이 $\theta$의 $\mathbb{Q}$ 위의 최소다항식이고, 같은 항목의 (10)을 $\iota : \mathbb{R} \to \mathbb{C}$에 쓰면 $\iota(\theta)$는 차수가 $n$인 대수적 수이다. $\iota(e^{\theta^k}) = \exp(\iota(\theta)^k)$이므로(복소 지수함수의 (2)) (1)에서 나온다.

**(3)의 증명.** (2)에서 $n = 2$로 둔다. $\sqrt[2]{2} = \sqrt{2}$이다(n제곱근의 (3)의 (ii)). $X_1 + X_2$와 $X_1X_2$는 상수 다항식이 아니므로 대수적으로 독립인 수의 (4)에 의해 합과 곱은 초월수이다.

**(4)의 증명.** $2x$는 $0$이 아닌 대수적 수이므로 [[transcendence-of-trigonometric-values|삼각함수와 쌍곡함수의 값의 초월성]]의 (1)에 의해 $\sin(2x)$는 초월수이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $\cos x\sin x = \frac{1}{2}\sin(2x)$이므로 [[arithmetic-of-transcendental-numbers|초월수의 계산]]의 (1)의 (ii)에 의해 이 수는 초월수이다.

나머지 넷에서, 코사인과 사인의 (1)과 (3)에 의해 $\exp(\pm ix) = \cos x \pm i\sin x$이다. 따라서 $c_+ = c_- = \frac{1}{2}$로 두면 $\cos x = c_+\exp(ix) + c_-\exp(-ix)$이고, $c_+ = \frac{1}{2i}$, $c_- = -\frac{1}{2i}$로 두면 같은 식이 $\sin x$이다. 어느 경우에나 $c_+$, $c_-$는 $0$이 아닌 대수적 수이고([[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)), [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해
$$
\begin{aligned}
&e + c_+\exp(ix) + c_-\exp(-ix) \\
&\quad = \exp(1) + c_+\exp(ix) + c_-\exp(-ix), \\
&e\bigl(c_+\exp(ix) + c_-\exp(-ix)\bigr) \\
&\quad = c_+\exp(1 + ix) + c_-\exp(1 - ix)
\end{aligned}
$$
이다. $x$는 $0$이 아닌 실수이므로 $1$, $ix$, $-ix$는 서로 다르고 $0$이 아니며, $1 + ix$와 $1 - ix$도 서로 다르고 $0$이 아니다. 이 수들은 모두 대수적 수이므로 [[forms-of-lindemann-weierstrass|린데만–바이어슈트라스 정리의 다른 꼴]]의 (3)에 의해 두 합은 초월수이다.
:::

## 예시와 반례

:::example[e, exp(∛2), exp(∛4) 로 만든 수]
$\theta = \sqrt[3]{2}$이면 $\theta^2 = \sqrt[3]{4}$이므로 (2)에 의해 $e$, $e^{\sqrt[3]{2}}$, $e^{\sqrt[3]{4}}$은 대수적으로 독립입니다. 세 수를 부정원처럼 다루어도 된다는 뜻이므로, 이를테면
$$
\sqrt{5}\,e^2 e^{\sqrt[3]{2}} - 7\bigl(e^{\sqrt[3]{4}}\bigr)^3 + 1
$$
도 대수적으로 독립인 수의 (4)에 의해 초월수입니다.
:::

:::counterexample[cos 1 과 sin 1 은 대수적으로 종속이다]
$\cos 1$, $\sin 1$은 저마다 초월수이고 곱도 (4)에 의해 초월수입니다. 하지만 $(\cos 1)^2 + (\sin 1)^2 = 1$이므로 $X_1^2 + X_2^2 - 1$이 두 수 사이의 관계입니다. 값으로 만든 수가 초월수인 다항식이 있다고 해서 두 수가 대수적으로 독립인 것은 아닙니다.
:::

:::counterexample[이 강의의 정리로 판정되지 않는 수]
- $e^{\pi} = \exp(\pi)$: 지수 $\pi$가 대수적 수가 아니므로 린데만–바이어슈트라스 정리의 가정이 깨집니다. 에르미트–린데만 정리의 "$z$와 $\exp(z)$ 가운데 적어도 하나"도 $\pi$가 초월수라는 것으로 이미 채워집니다.
- $2^{\sqrt{2}} = \exp(\sqrt{2}\ln 2)$: 지수 $\sqrt{2}\ln 2$가 초월수입니다([[transcendence-of-logarithms|로그의 초월성]]의 (4)).
- $e + \pi$: 지수함수의 값의 대수적 독립을 쓰려면 $\pi$도 대수적 수에서의 지수함수의 값으로 적어야 하는데, 이 강의에는 그런 표현이 없습니다. $e + \pi$와 $e\pi$ 가운데 적어도 하나가 초월수라는 것([[consequences-of-transcendence-of-pi|π 의 초월성의 따름]]의 (3))까지가 이 강의가 증명한 것입니다.

앞의 두 수는 겔폰트–슈나이더 정리가 다루는 수입니다. 이 강의는 그 정리를 증명하지 않습니다.
:::

## 확인 질문

:::check[(1)에서 거듭제곱을 하나 더 넣어 $\exp(1), \exp(\theta), \dots, \exp(\theta^{d})$로 하면 대수적으로 독립인가?]
아닙니다. $\theta$는 차수가 $d$인 유리수 계수 다항식의 근이므로 $1, \theta, \dots, \theta^{d}$은 $\iota(\mathbb{Q})$ 위에서 일차종속이고, 따라서 값은 대수적으로 종속입니다. $\theta = \sqrt{2}$이면 $\theta^2 = 2$이고 관계는 $\exp(2) = \exp(1)^2$입니다.
:::

:::check[$e^{\sqrt{2}} / e$는 초월수인가? (3)에서 바로 나오는가?]
초월수입니다. 이 수는 $e^{\sqrt{2} - 1}$이고 $\sqrt{2} - 1$은 $0$이 아닌 대수적 수입니다. (3)은 다항식의 값에 대한 말이라 몫에는 바로 쓰이지 않지만 따로 보일 수도 있습니다. 몫이 대수적 수 $\beta$라면 $X_2 - \beta X_1$이 $e$, $e^{\sqrt{2}}$ 사이의 $0$이 아닌 관계가 되어 (3)과 어긋납니다.
:::
