---
title: 지수함수의 값의 대수적 독립
title_en: Algebraic Independence of Exponentials
aliases: [린데만–바이어슈트라스 정리의 대수적 독립 꼴, 지수의 대수적 독립, algebraic independence of exponentials of algebraic numbers]
kind: theorem
field: number-theory
msc: ["11J85", "11J81"]
level: undergrad
summary: "대수적 수 α₁, …, αₙ 에 대하여 exp(α₁), …, exp(αₙ) 이 대수적으로 독립인 것은 정확히 α₁, …, αₙ 이 유리수체 위에서 일차독립일 때이다. 단항식의 값이 다시 지수함수의 값이라는 것으로 린데만–바이어슈트라스 정리에서 얻는다."
requires: [algebraic-number, field-of-algebraic-numbers, complex-field, complex-exponential-function, addition-law-of-complex-exponential, real-power, rational-numbers-field, extension-field, span-and-independence-over-a-field, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, product-of-finite-sums, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, algebraically-independent-numbers, lindemann-weierstrass-theorem, forms-of-lindemann-weierstrass, hermite-lindemann-theorem, irrationality-of-square-root-of-nonsquare]
proof: full
sources:
  - ref: afp-transcendental-numbers
    loc: "The traditional formulation of the theorem 소절의 글 (Hermite_Lindemann.thy:2203–2210), corollary Hermite_Lindemann_original (:2232–2314)"
    checked: original
    note: "(1)에서 일차독립이면 대수적으로 독립이라는 방향이다. 출처는 수들이 서로 다르고 정수 위에서 일차독립이라고 가정하고, 지수 벡터가 다르면 지수의 합이 다르다는 것에 그 가정을 쓴 뒤 린데만–바이어슈트라스 정리를 적용한다. 이 항목의 증명도 같은 차례로 한다."
  - ref: mathlib4-transcendental-numbers
    loc: "모듈 머리의 글 (NumberTheory_Transcendental_Lindemann_Basic.lean:23–40), theorem Complex.algebraicIndependent_exp (:216–226)"
    checked: original
    note: "출처는 린데만–바이어슈트라스 정리의 고전적인 두 꼴로 이 정리와, 서로 다른 대수적 수에서의 지수함수의 값이 대수적 수의 체 위에서 일차독립이라는 것을 들고, 뒤의 것을 증명한 다음 앞의 것을 끌어낸다. 정리의 진술은 계수가 0 이상인 정수인 일차결합이 서로 다르다는 가정으로 되어 있고, 결론은 대수적 수의 체 위에서의 대수적 독립이다. (3)은 이 결론에서 나온다."
  - ref: leinster-galois-theory
    loc: "5.1절 The degree of an extension, Example 5.1.18 (p.72)"
    checked: original
    note: "예시 'e, exp(√2), exp(√3)' 에서 쓰는 1, √2, √3 의 일차독립은 이 예에 들어 있다. 출처는 차수의 연쇄법칙으로 1, √2, √3, √6 이 ℚ(√2, √3) 의 기저라는 것을 얻고, 이 항목은 제곱하여 직접 보인다."
  - ref: judson-abstract-algebra
    loc: "20.5절 Exercises, 연습문제 3 (p.256–257)"
    checked: original
    note: "1, √2, √3, √6 의 유리수 계수 일차결합 전체가 4차원이라는 것을 보이는 문제이고, 같은 예시에서 쓰는 1, √2, √3 의 일차독립이 여기에서 나온다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수와 초월수는 [[algebraic-number|대수적 수와 초월수]], 대수적 수 전체의 체 $\mathbb{A}$는 [[field-of-algebraic-numbers|대수적 수 전체의 체]], $\iota$는 [[complex-field|복소수체]], $\exp$는 [[complex-exponential-function|복소 지수함수]], $e^x$은 [[real-power|양수의 실수 거듭제곱]]의 것이다. 대수적으로 독립이라는 말은 [[algebraically-independent-numbers|대수적으로 독립인 수]]의 것이다. $\iota(\mathbb{Q})$는 $\mathbb{C}$의 부분체이고 $\mathbb{Q}$는 $\mathbb{R}$의 부분체이므로 $\mathbb{C}$는 $\iota(\mathbb{Q})$ 위의, $\mathbb{R}$는 $\mathbb{Q}$ 위의 벡터공간이다([[extension-field|확대체]]의 (1)의 (i)). 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이다.

$n$이 $0$ 이상인 정수라 하자.

1. (복소수) $\alpha_1, \dots, \alpha_n$이 대수적 수의 열일 때, $\exp(\alpha_1), \dots, \exp(\alpha_n)$이 대수적으로 독립인 것은 정확히 $\alpha_1, \dots, \alpha_n$이 $\iota(\mathbb{Q})$ 위에서 일차독립일 때이다.
2. (실수) $x_1, \dots, x_n$이 실수의 열이고 모두 대수적 수일 때, $e^{x_1}, \dots, e^{x_n}$이 대수적으로 독립인 것은 정확히 $x_1, \dots, x_n$이 $\mathbb{Q}$ 위에서 일차독립일 때이다.
3. (다항식의 값) $\alpha_1, \dots, \alpha_n$이 $\iota(\mathbb{Q})$ 위에서 일차독립인 대수적 수의 열이고 $f \in \mathbb{A}[X_1, \dots, X_n]$이 상수 다항식이 아니면, $f(\exp(\alpha_1), \dots, \exp(\alpha_n))$은 초월수이다.
:::

:::english
Algebraic and transcendental numbers are as usual, $\mathbb{A}$ is the field of all algebraic numbers, $\iota$ is that of the field of complex numbers, $\exp$ is the complex exponential function, and $e^x$ is that of real powers of positive numbers. Algebraic independence is that of algebraically independent numbers. Since $\iota(\mathbb{Q})$ is a subfield of $\mathbb{C}$ and $\mathbb{Q}$ is a subfield of $\mathbb{R}$, $\mathbb{C}$ is a vector space over $\iota(\mathbb{Q})$ and $\mathbb{R}$ is a vector space over $\mathbb{Q}$. Linear independence is that over a field.

Let $n$ be an integer at least $0$.

1. (Complex numbers) For a sequence $\alpha_1, \dots, \alpha_n$ of algebraic numbers, $\exp(\alpha_1), \dots, \exp(\alpha_n)$ is algebraically independent if and only if $\alpha_1, \dots, \alpha_n$ is linearly independent over $\iota(\mathbb{Q})$.
2. (Real numbers) For a sequence $x_1, \dots, x_n$ of real numbers, all of them algebraic, $e^{x_1}, \dots, e^{x_n}$ is algebraically independent if and only if $x_1, \dots, x_n$ is linearly independent over $\mathbb{Q}$.
3. (Values of polynomials) If $\alpha_1, \dots, \alpha_n$ is a sequence of algebraic numbers which is linearly independent over $\iota(\mathbb{Q})$ and $f \in \mathbb{A}[X_1, \dots, X_n]$ is not a constant polynomial, then $f(\exp(\alpha_1), \dots, \exp(\alpha_n))$ is transcendental.
:::

## 직관

지수함수는 덧셈을 곱셈으로 바꿉니다. 그래서 지수 사이에 정수를 계수로 하는 관계가 있으면 값 사이에 곱의 관계가 생깁니다. $\alpha_3 = \alpha_1 + 2\alpha_2$이면 $\exp(\alpha_3) = \exp(\alpha_1)\exp(\alpha_2)^2$입니다. 이 정리는 거꾸로, 지수들이 대수적 수일 때 값 사이의 다항식 관계는 모두 이런 까닭에서만 생긴다고 말합니다.

증명은 다항식에 값을 넣어 보면 보입니다. 단항식 $X_1^{\kappa_1}X_2^{\kappa_2}$에 $\exp(\alpha_1)$, $\exp(\alpha_2)$를 넣으면 $\exp(\kappa_1\alpha_1 + \kappa_2\alpha_2)$라는 수 하나가 됩니다. 다항식의 값은 대수적 수를 지수로 하는 지수함수의 값들의 합이 되고, 린데만–바이어슈트라스 정리는 지수가 서로 다르고 $0$이 아닌 계수가 하나라도 있으면 이런 합이 $0$이 아니라고 말합니다.

일차독립이라는 가정은 바로 여기, 서로 다른 단항식이 서로 다른 지수를 준다는 것에 쓰입니다. 이 가정이 없으면 두 단항식의 값이 같아져 서로 지워질 수 있습니다.

일차독립을 따지는 체에 주의하세요. [[forms-of-lindemann-weierstrass|린데만–바이어슈트라스 정리의 다른 꼴]]에서 $\mathbb{A}$나 $\iota(\mathbb{Q})$ 위에서 일차독립인 것은 값 $\exp(\alpha_k)$들이었고, 조건은 지수가 서로 다르다는 것이었습니다. 여기서 $\iota(\mathbb{Q})$ 위에서 일차독립이라고 가정하는 것은 지수 $\alpha_k$들이고, 결론은 값의 대수적 독립입니다. 가정도 결론도 더 셉니다.

## 증명

:::idea
지수 벡터 $\kappa$에 $s(\kappa) = \sum_j \kappa_j\alpha_j$를 대응시키면 단항식 $X^{\kappa}$의 값은 $\exp(s(\kappa))$이다. $s$가 단사인 것은 일차독립에서 나오고, 일차독립이 아니면 $s$의 값이 같은 두 지수 벡터를 찾을 수 있다.
:::

:::hint
$s(\kappa) = s(\lambda)$이면 $\sum_j (\kappa_j - \lambda_j)\alpha_j = 0$이다.
:::

:::hint
유리수 계수의 관계 $\sum_j q_j\alpha_j = 0$에서 분모를 없애 정수 계수로 만들고, 양수인 계수와 음수인 계수를 나누어 두 단항식을 만든다.
:::

:::proof
$w_j = \exp(\alpha_j)$, $w = (w_1, \dots, w_n)$으로 쓴다. 길이 $n$인 [[exponent-vectors|지수 벡터]] $\kappa$에 대하여
$$
s(\kappa) = \sum_{j=1}^{n} \iota(\kappa_j)\alpha_j
$$
로 둔다. 합은 환 $\mathbb{C}$에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다. $\mathbb{A}$는 $\iota(\mathbb{Q})$를 포함하는 체이므로 $s(\kappa) \in \mathbb{A}$이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)과 [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (5)의 (i), [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (2)의 (i)에 의해, [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 $w^{\kappa} = w_1^{\kappa_1} \cdots w_n^{\kappa_n}$은
$$
w^{\kappa} = \exp(s(\kappa)) \qquad (*)
$$
이다. $n = 0$이면 양쪽이 모두 $1$이다.

**(1)의 증명.** *일차독립이면 대수적으로 독립이다.* $\alpha_1, \dots, \alpha_n$이 $\iota(\mathbb{Q})$ 위에서 일차독립이라 하자. $s(\kappa) = s(\lambda)$이면 체 위의 생성과 일차독립의 (3)의 (iv)에 의해 모든 $j$에서 $\kappa_j = \lambda_j$이므로 $\kappa = \lambda$이다. 곧 $s$는 단사이다.

$f \in \iota(\mathbb{Q})[X_1, \dots, X_n]$이고 $f(w) = 0$이라 하자. $A = \operatorname{supp} f$는 유한집합이다([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]). $T = \{s(\kappa) : \kappa \in A\} \subseteq \mathbb{A}$로 두면 $s$는 $A$에서 $T$로의 전단사를 주므로, $c(s(\kappa)) = \operatorname{coef}_{\kappa}(f)$로 함수 $c : T \to \mathbb{A}$가 정해진다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)과 $(*)$에 의해
$$
\begin{aligned}
\sum_{x \in T} c(x)\exp(x) &= \sum_{\kappa \in A} \operatorname{coef}_{\kappa}(f)\,\exp(s(\kappa)) \\
&= \sum_{\kappa \in A} \operatorname{coef}_{\kappa}(f)\,w^{\kappa} \\
&= f(w) = 0
\end{aligned}
$$
이다. [[lindemann-weierstrass-theorem|린데만–바이어슈트라스 정리]]의 (2)에 의해 모든 $\kappa \in A$에서 $\operatorname{coef}_{\kappa}(f) = 0$이다. 받침 $A$의 원소에서는 계수가 $0$이 아니므로 $A = \emptyset$이고 $f = 0$이다.

*일차종속이면 대수적으로 종속이다.* $\alpha_1, \dots, \alpha_n$이 일차종속이라 하자. 그러면 $n \ge 1$이고, 모두 $0$은 아닌 유리수 $q_1, \dots, q_n$이 있어 $\sum_{j=1}^{n} \iota(q_j)\alpha_j = 0$이다. [[rational-numbers-field|유리수체]]의 (3)에 의해 모든 $dq_j$가 정수인 자연수 $d$가 있다. $m_j = dq_j$로 두면 $m_1, \dots, m_n$은 모두 $0$은 아닌 정수이고 $\sum_{j=1}^{n} \iota(m_j)\alpha_j = 0$이다. $m_j \ge 0$이면 $\kappa_j = m_j$, $\lambda_j = 0$으로, $m_j < 0$이면 $\kappa_j = 0$, $\lambda_j = -m_j$로 정한다. $\kappa$와 $\lambda$는 지수 벡터이고 모든 $j$에서 $\kappa_j - \lambda_j = m_j$이다. 따라서 $\kappa \ne \lambda$이고 $s(\kappa) = s(\lambda)$이다. $f = X^{\kappa} - X^{\lambda}$는 여러 변수의 다항식환의 (4)의 (i)에 의해 $0$이 아니고, $(*)$에 의해 $f(w) = \exp(s(\kappa)) - \exp(s(\lambda)) = 0$이다. 따라서 $w_1, \dots, w_n$은 대수적으로 종속이다.

**(2)의 증명.** $\alpha_j = \iota(x_j)$로 둔다. 양수의 실수 거듭제곱의 (5)와 복소 지수함수의 (2)에 의해 $\iota(e^{x_j}) = \exp(\alpha_j)$이다. $\iota$는 단사인 환 준동형이므로, 유리수 $q_1, \dots, q_n$에 대하여 $\sum_j q_jx_j = 0$인 것은 정확히 $\sum_j \iota(q_j)\alpha_j = 0$일 때이다. 따라서 $x_1, \dots, x_n$이 $\mathbb{Q}$ 위에서 일차독립인 것은 정확히 $\alpha_1, \dots, \alpha_n$이 $\iota(\mathbb{Q})$ 위에서 일차독립일 때이고, (1)에서 나온다.

**(3)의 증명.** (1)에 의해 $\exp(\alpha_1), \dots, \exp(\alpha_n)$은 대수적으로 독립이므로 [[algebraically-independent-numbers|대수적으로 독립인 수]]의 (4)에서 나온다.
:::

## 예시와 반례

:::example[e, exp(√2), exp(√3)]
$1, \sqrt{2}, \sqrt{3}$은 $\mathbb{Q}$ 위에서 일차독립입니다. 유리수 $a$, $b$, $c$에서 $a + b\sqrt{2} + c\sqrt{3} = 0$이라 합시다. $b\sqrt{2} + c\sqrt{3} = -a$를 제곱하면 $2b^2 + 3c^2 + 2bc\sqrt{6} = a^2$이고, $\sqrt{6}$이 무리수이므로 $bc = 0$입니다. $b = 0$이면 $\sqrt{3}$이 무리수라는 것에서 $c = 0$, $a = 0$이고, $c = 0$이면 $\sqrt{2}$가 무리수라는 것에서 $b = 0$, $a = 0$입니다([[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)). 따라서 (2)에 의해 $e$, $e^{\sqrt{2}}$, $e^{\sqrt{3}}$은 대수적으로 독립입니다.
:::

:::counterexample[지수가 서로 다르기만 한 경우]
$\sqrt{2}$, $\sqrt{3}$, $\sqrt{2} + \sqrt{3}$은 서로 다르지만 $\mathbb{Q}$ 위에서 일차종속입니다. 세 값 $e^{\sqrt{2}}$, $e^{\sqrt{3}}$, $e^{\sqrt{2} + \sqrt{3}}$은 $\mathbb{A}$ 위에서 일차독립이지만([[forms-of-lindemann-weierstrass|린데만–바이어슈트라스 정리의 다른 꼴]]의 (1)) $X_1X_2 - X_3$에 대입하면 $0$이 되므로 대수적으로 종속입니다.
:::

:::counterexample[유리수체를 대수적 수의 체로 바꾼 일차독립]
$1$과 $\sqrt{2}$는 $\iota(\mathbb{Q})$ 위에서는 일차독립이고 $\mathbb{A}$ 위에서는 일차종속입니다. $\sqrt{2} \cdot 1 - 1 \cdot \sqrt{2} = 0$이기 때문입니다. $\mathbb{A}$ 위에서는 대수적 수 두 개가 언제나 일차종속이므로, (1)의 가정을 $\mathbb{A}$ 위의 일차독립으로 바꾸면 $n \le 1$일 때만 쓸 수 있는 정리가 됩니다.
:::

## 확인 질문

:::check[(1)에서 $n = 0$과 $n = 1$은 각각 무엇을 말하는가?]
$n = 0$이면 빈 열은 일차독립이고 대수적으로 독립이므로 양쪽이 모두 성립합니다. $n = 1$이면 $\alpha_1$이 일차독립인 것은 $\alpha_1 \ne 0$이라는 뜻이고 $\exp(\alpha_1)$이 대수적으로 독립인 것은 초월수라는 뜻입니다. 곧 [[hermite-lindemann-theorem|에르미트–린데만 정리]]의 (1)입니다.
:::

:::check[$\frac{1}{2}\alpha_1 - \frac{1}{3}\alpha_2 = 0$이면 $\exp(\alpha_1)$과 $\exp(\alpha_2)$ 사이의 관계는 무엇인가?]
$6$을 곱하면 $3\alpha_1 - 2\alpha_2 = 0$입니다. $\kappa = (3, 0)$, $\lambda = (0, 2)$이므로 $f = X_1^3 - X_2^2$이고, 실제로 $\exp(\alpha_1)^3 = \exp(3\alpha_1) = \exp(2\alpha_2) = \exp(\alpha_2)^2$입니다.
:::
