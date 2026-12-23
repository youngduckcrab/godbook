---
title: 대수적으로 독립인 수
title_en: Algebraically Independent Numbers
aliases: [대수적 독립, 대수적 종속, 대수적으로 종속, algebraic independence, algebraically independent, algebraically dependent]
kind: definition
field: field-theory
msc: ["12F20", "11J85"]
level: undergrad
summary: "복소수의 열 z₁, …, zₙ 을 근으로 갖는 부정원이 n개인 유리수 계수의 다항식이 영다항식뿐일 때 이 열이 대수적으로 독립이라 한다. 계수를 대수적 수로 넓혀도 같다는 것, 수가 하나일 때에는 초월수라는 말과 같다는 것, 열의 일부를 골라도 독립이라는 것, 상수가 아닌 다항식의 값이 초월수라는 것을 증명한다."
requires: [algebraic-number, field-of-algebraic-numbers, complex-field, subfield, injective-surjective-bijective, splitting-fields-in-complex-numbers, polynomial-ring, evaluation-homomorphism, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, properties-of-polynomial-rings-in-several-variables, integral-domain, automorphism-group-of-extension, fixed-field, galois-field-for-algebraic-numbers, product-over-a-finite-set-in-a-commutative-ring, transcendence-of-e, arithmetic-of-transcendental-numbers, consequences-of-transcendence-of-pi]
sources:
  - ref: afp-transcendental-numbers
    loc: "definition algebraically_independent_over_rat (Hermite_Lindemann.thy:2228–2230)과 그 앞의 글 (:2219–2227)"
    checked: original
    note: "출처는 유리수 계수의 여러 변수 다항식으로 정의한다. 앞의 글은 유리수 계수를 대수적 수의 계수로 바꾸어도 증명이 그대로 된다고 적는다('the proof would still go through without any modifications'). 그 증명은 바로 뒤에 오는, 지수함수의 값이 대수적으로 독립이라는 따름정리의 것이다. (1)은 아무 복소수의 열에서 두 조건이 같다는 진술이고 증명은 이 사이트가 썼다."
  - ref: mathlib4-transcendental-numbers
    loc: "모듈 머리의 글 (NumberTheory_Transcendental_Lindemann_Basic.lean:23–40), theorem Complex.algebraicIndependent_exp (:216–226)"
    checked: original
    note: "머리의 글은 유리수체 위에서의 대수적 독립이 대수적 수의 체 위에서의 대수적 독립과 같다는 것을 괄호 안에 적고('equivalently, over the field of algebraic numbers'), 정리는 뒤의 것으로 진술한다. (1)이 그 말에 해당한다."
  - ref: stacks-project-fields
    loc: "Transcendence 절, Definition 030E (fields.tex:3368–3388), Example 09I8 (fields.tex:3390–3395), Example 09I9 (fields.tex:3499–3508)"
    checked: original
    note: "Definition 030E 는 아무 확대 K/k 에서 원소들의 모임이 대수적으로 독립이라는 것을, 부정원을 그 원소로 보내는 다항식환에서 K 로의 사상이 단사라는 것으로 정한다. 이 항목의 정의는 k = ι(ℚ), K = ℂ 이고 원소가 유한 개인 경우이다. Example 09I8 은 π 가 0 이 아닌 유리수 계수 다항식의 근이 아니라는 것을 들며, (2)의 길이가 1 인 열과 같은 내용이다. Example 09I9 는 e 와 π 가 대수적으로 독립인지 알려져 있지 않다고 적으며, 첫째 확인 질문과 같은 대상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수와 초월수는 [[algebraic-number|대수적 수와 초월수]], 대수적 수 전체의 체 $\mathbb{A}$는 [[field-of-algebraic-numbers|대수적 수 전체의 체]], 함수 $\iota$는 [[complex-field|복소수체]]의 것이다. $n$이 $0$ 이상인 정수일 때 다항식환 $K[X_1, \dots, X_n]$과 상수 다항식은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 것이고, 복소수의 열 $z = (z_1, \dots, z_n)$을 대입한 값 $f(z)$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다. $\iota(\mathbb{Q})$와 $\mathbb{A}$는 $\mathbb{C}$의 [[subfield|부분체]]이고([[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1), 대수적 수 전체의 체의 (1)), 여러 변수의 대입 준동형의 (7)에 의해
$$
\begin{aligned}
&\iota(\mathbb{Q})[X_1, \dots, X_n] \\
&\quad \subseteq \mathbb{A}[X_1, \dots, X_n] \\
&\quad \subseteq \mathbb{C}[X_1, \dots, X_n]
\end{aligned}
$$
이다.

**대수적 독립.** 길이 $n$인 복소수의 열 $z_1, \dots, z_n$이 **대수적으로 독립**(algebraically independent)인 것은 정확히, $f(z_1, \dots, z_n) = 0$인 $f \in \iota(\mathbb{Q})[X_1, \dots, X_n]$이 영다항식뿐일 때이다. 대수적으로 독립이 아닌 열을 **대수적으로 종속**(algebraically dependent)이라 한다. 실수의 열 $x_1, \dots, x_n$이 대수적으로 독립이라는 말은 $\iota(x_1), \dots, \iota(x_n)$이 그렇다는 뜻이다.

$z_1, \dots, z_n$이 복소수의 열이라 하자.

1. (계수가 대수적 수여도 같다) $z_1, \dots, z_n$이 대수적으로 독립인 것은 정확히, $f(z_1, \dots, z_n) = 0$인 $f \in \mathbb{A}[X_1, \dots, X_n]$이 영다항식뿐일 때이다.
2. (짧은 열) 빈 열은 대수적으로 독립이다. 길이가 $1$인 열 $z_1$이 대수적으로 독립인 것은 정확히 $z_1$이 초월수일 때이다.
3. (일부를 고르기) $z_1, \dots, z_n$이 대수적으로 독립이라 하자. $m$이 $0$ 이상인 정수이고 $\tau : \{1, \dots, m\} \to \{1, \dots, n\}$이 [[injective-surjective-bijective|단사]]이면 열 $z_{\tau(1)}, \dots, z_{\tau(m)}$도 대수적으로 독립이다. 특히 차례를 바꾸어도 대수적으로 독립이고, 모든 $z_j$는 초월수이며, $z_1, \dots, z_n$은 서로 다르다.
4. (다항식의 값) $z_1, \dots, z_n$이 대수적으로 독립이고 $f \in \mathbb{A}[X_1, \dots, X_n]$이 상수 다항식이 아니면 $f(z_1, \dots, z_n)$은 초월수이다.
:::

:::english
Algebraic and transcendental numbers are as usual, $\mathbb{A}$ is the field of all algebraic numbers, and $\iota$ is that of the field of complex numbers. For an integer $n \ge 0$, the polynomial ring $K[X_1, \dots, X_n]$ and constant polynomials are those of polynomial rings in several variables, and the value $f(z)$ at a sequence $z = (z_1, \dots, z_n)$ of complex numbers is that of substitution in several variables. Since $\iota(\mathbb{Q})$ and $\mathbb{A}$ are subfields of $\mathbb{C}$,
$$
\begin{aligned}
&\iota(\mathbb{Q})[X_1, \dots, X_n] \\
&\quad \subseteq \mathbb{A}[X_1, \dots, X_n] \\
&\quad \subseteq \mathbb{C}[X_1, \dots, X_n].
\end{aligned}
$$

**Algebraic independence.** A sequence $z_1, \dots, z_n$ of $n$ complex numbers is **algebraically independent** if and only if the zero polynomial is the only $f \in \iota(\mathbb{Q})[X_1, \dots, X_n]$ with $f(z_1, \dots, z_n) = 0$. A sequence which is not algebraically independent is **algebraically dependent**. A sequence $x_1, \dots, x_n$ of real numbers is called algebraically independent when $\iota(x_1), \dots, \iota(x_n)$ is.

Let $z_1, \dots, z_n$ be a sequence of complex numbers.

1. (Algebraic coefficients give the same notion) The sequence $z_1, \dots, z_n$ is algebraically independent if and only if the zero polynomial is the only $f \in \mathbb{A}[X_1, \dots, X_n]$ with $f(z_1, \dots, z_n) = 0$.
2. (Short sequences) The empty sequence is algebraically independent. A sequence $z_1$ of length $1$ is algebraically independent if and only if $z_1$ is transcendental.
3. (Choosing some of the terms) Suppose that $z_1, \dots, z_n$ is algebraically independent. If $m$ is an integer at least $0$ and $\tau : \{1, \dots, m\} \to \{1, \dots, n\}$ is injective, then the sequence $z_{\tau(1)}, \dots, z_{\tau(m)}$ is algebraically independent as well. In particular, it stays algebraically independent when the order is changed, every $z_j$ is transcendental, and $z_1, \dots, z_n$ are distinct.
4. (Values of polynomials) If $z_1, \dots, z_n$ is algebraically independent and $f \in \mathbb{A}[X_1, \dots, X_n]$ is not a constant polynomial, then $f(z_1, \dots, z_n)$ is transcendental.
:::

## 직관

초월수라는 것은 한 수가 혼자서 어떤 다항식 관계도 만족하지 않는다는 뜻입니다. 초월수가 여럿이면 저마다 초월수여도 서로 사이에 관계가 있을 수 있습니다. $e$와 $e^2$은 둘 다 초월수이지만 뒤의 것은 앞의 것의 제곱입니다. 대수적으로 독립이라는 것은 이런 관계까지 하나도 없다는 말입니다. 그런 수들은 계산에서 부정원 $X_1, \dots, X_n$처럼 움직입니다.

일차독립과 견주어 보면 차이가 분명합니다. 일차독립은 $c_1z_1 + \cdots + c_nz_n = 0$ 꼴의 관계만 막습니다. 대수적 독립은 곱과 거듭제곱까지 섞은 관계를 모두 막으므로 더 센 조건입니다.

(1)은 관계의 계수를 대수적 수로 넓혀도 새로 생기는 관계가 없다고 말합니다. $\sqrt{2}$를 계수로 갖는 관계 $f$가 있으면 $\sqrt{2}$를 $-\sqrt{2}$로 바꾼 $f'$과 곱해 봅니다. $ff'$은 여전히 $z$에서 $0$이고 계수는 유리수입니다. 일반적인 경우에는 갈루아 군의 원소마다 하나씩 옮긴 다항식을 모두 곱합니다.

(4)는 이 개념을 쓰는 까닭입니다. 대수적으로 독립이라는 것을 한 번 증명해 두면, 합, 곱, 제곱의 합처럼 다항식으로 만든 수가 모두 초월수라는 것이 한꺼번에 나옵니다.

## 증명

:::idea
(1)은 계수를 갈루아 군으로 옮긴 다항식들을 곱해 유리수 계수로 만든다. (3)은 다항식에 부정원을 대입했다가 되돌린다. (4)는 값을 상수항으로 옮기고 (1)을 쓴다.
:::

:::hint
(1)에서 $f$의 계수를 모두 담는 분해체 $E$와 $G = \operatorname{Aut}(E/\iota(\mathbb{Q}))$를 잡고 $g = \prod_{\sigma \in G} f^{\sigma}$를 생각한다. $g$의 계수는 $G$의 원소로 고정된다.
:::

:::hint
(3)에서 $h(z_{\tau(1)}, \dots, z_{\tau(m)}) = 0$이면 $f = h(X_{\tau(1)}, \dots, X_{\tau(m)})$은 $z$에서 $0$이다. $f = 0$에서 $h = 0$을 얻으려면 $X_{\tau(j)}$에 $X_j$를 대입한다.
:::

:::proof
$F = \iota(\mathbb{Q})$로 쓰고, "대입의 ($k$)"는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 ($k$)를 뜻한다. $z = (z_1, \dots, z_n)$이다.

**(1)의 증명.** $F[X_1, \dots, X_n] \subseteq \mathbb{A}[X_1, \dots, X_n]$이므로, $\mathbb{A}$를 계수로 하는 조건이 성립하면 $z$는 대수적으로 독립이다.

거꾸로 $f \in \mathbb{A}[X_1, \dots, X_n]$, $f \ne 0$이고 $f(z) = 0$이라 하자. $g(z) = 0$이고 $0$이 아닌 $g \in F[X_1, \dots, X_n]$을 만들면 된다. $f$의 $0$이 아닌 계수는 유한 개이므로, [[galois-field-for-algebraic-numbers|유한 개의 대수적 수를 품는 분해체]]의 (1)에 의해 그것들을 모두 원소로 갖는 그 항목의 체 $E$가 있다. $G = \operatorname{Aut}(E/F)$([[automorphism-group-of-extension|확대의 자기동형군]])로 두면 $G$는 유한군이고 [[fixed-field|고정체]] $E^G$는 $F$이다(같은 항목의 (2)의 (ii), (iii)). $P = E[X_1, \dots, X_n]$으로 두면 $f \in P$이다(대입의 (7)).

$\sigma \in G$마다 $f$의 계수를 $\sigma$로 옮긴 다항식 $f^{\sigma} \in P$를 생각하고
$$
g = \prod_{\sigma \in G} f^{\sigma} \in P
$$
로 둔다.

*$g \ne 0$이다.* $\sigma$는 단사이므로 $f^{\sigma} \ne 0$이다(대입의 (3)의 (i)). $P$는 [[integral-domain|정역]]이므로([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)) [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (8)에 의해 $g \ne 0$이다.

*$g$의 계수는 $F$의 원소이다.* $\rho \in G$라 하자. $\rho$의 계수 사상은 $1$을 $1$로 보내는 환 준동형이고 $(f^{\sigma})^{\rho} = f^{\rho \circ \sigma}$이므로(대입의 (3)), 유한집합 위의 곱의 (5)의 (i)에 의해
$$
g^{\rho} = \prod_{\sigma \in G} f^{\rho \circ \sigma}
$$
이다. $\sigma$에 $\rho \circ \sigma$를 대응시키는 함수 $G \to G$는 전단사이므로 같은 항목의 (3)에 의해 오른쪽은 $g$이다. 곧 $g$의 모든 계수가 모든 $\rho \in G$로 고정되므로 $E^G = F$의 원소이고, $g \in F[X_1, \dots, X_n]$이다.

*$g(z) = 0$이다.* $P$는 $\mathbb{C}[X_1, \dots, X_n]$의 부분환이므로 위의 곱은 $\mathbb{C}[X_1, \dots, X_n]$에서의 곱이기도 하다(유한집합 위의 곱의 (5)의 (ii)). $z$를 대입하는 함수는 환 준동형이므로(대입의 (2)) $g(z) = \prod_{\sigma \in G} f^{\sigma}(z)$이다. $\sigma = i_E$인 인수는 $f(z) = 0$이므로 $g(z) = 0$이다.

**(2)의 증명.** $n = 0$이면 $F[X_1, \dots, X_n]$의 원소는 모두 상수 다항식이고 그 값은 그 상수이다([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (3)의 (ii), 대입의 (1)). 값이 $0$이면 영다항식이므로 빈 열은 대수적으로 독립이다.

$n = 1$이라 하자. 길이가 $1$인 [[exponent-vectors|지수 벡터]]는 $0$ 이상인 정수 $k$에 대한 $(k)$이다. [[polynomial-ring|다항식환]] $F[X]$의 원소 $h$에 대하여, 모든 $k$에서 $(k)$에서의 계수가 $\operatorname{coef}_k(h)$인 $\hat{h} \in F[X_1]$이 있고, $F[X_1]$의 원소는 모두 이런 꼴로 정확히 한 번씩 나타난다. $h \ne 0$인 것은 정확히 $\hat{h} \ne 0$일 때이고, 대입한 값의 정의에 의해 $\hat{h}(z_1) = h(z_1)$이다(대입의 (1), [[evaluation-homomorphism|대입 준동형]]의 (1)). 따라서 $f(z_1) = 0$이고 $0$이 아닌 $f \in F[X_1]$이 있는 것은 정확히 $h(z_1) = 0$이고 $0$이 아닌 $h \in F[X]$가 있을 때, 곧 $z_1$이 대수적 수일 때이다.

**(3)의 증명.** $h \in F[X_1, \dots, X_m]$이고 $h(z_{\tau(1)}, \dots, z_{\tau(m)}) = 0$이라 하자. 대입의 (8)로
$$
f = h(X_{\tau(1)}, \dots, X_{\tau(m)}) \in F[X_1, \dots, X_n]
$$
을 정한다. $h$를 $\mathbb{C}[X_1, \dots, X_m]$의 원소로 보고 만들어도 같은 다항식이므로, 대입의 (8)의 (ii)를 환 $\mathbb{C}$에서 쓰면 $f(z) = h(z_{\tau(1)}, \dots, z_{\tau(m)}) = 0$이므로 $f = 0$이다. $k \in \{1, \dots, n\}$에 대하여 $u_k \in F[X_1, \dots, X_m]$을, $k = \tau(j)$인 $j$가 있으면 $u_k = X_j$로($\tau$가 단사이므로 $j$는 하나뿐이다), 없으면 $u_k = 0$으로 정한다. 대입의 (8)의 (iii)과 (i)에 의해
$$
\begin{aligned}
f(u_1, \dots, u_n) &= h(u_{\tau(1)}, \dots, u_{\tau(m)}) \\
&= h(X_1, \dots, X_m) = h
\end{aligned}
$$
이다. $f = 0$이므로 $h = 0$이다.

$\tau$를 전단사로 잡으면 차례를 바꾼 열도 독립이다. $m = 1$, $\tau(1) = j$로 잡으면 (2)에 의해 $z_j$는 초월수이다. $j \ne k$이고 $z_j = z_k$이면 $X_j - X_k$는 $0$이 아니고($X_j$와 $X_k$는 서로 다른 단항식이다) $z$에서 $0$이므로 독립이 아니다. 따라서 $z_1, \dots, z_n$은 서로 다르다.

**(4)의 증명.** $\beta = f(z)$가 대수적 수라고 가정하자. $f - \beta \in \mathbb{A}[X_1, \dots, X_n]$이고 대입의 (1)과 (2)에 의해 $(f - \beta)(z) = 0$이다. (1)에 의해 $f - \beta = 0$이므로 $f$는 상수 다항식 $\beta$이다. 이것은 가정과 모순이다.
:::

## 예시와 반례

:::example[계수를 켤레로 바꾸어 곱하기]
복소수 $z_1$, $z_2$가 $z_1^2 - \sqrt{2}\,z_2 + 1 = 0$을 만족한다고 합시다. $f = X_1^2 - \sqrt{2}\,X_2 + 1$의 계수를 담는 체로 $E = \iota(\mathbb{Q})(\sqrt{2})$를 잡으면 $G$의 원소는 둘이고
$$
\begin{aligned}
g &= f \cdot \bigl(X_1^2 + \sqrt{2}\,X_2 + 1\bigr) \\
&= (X_1^2 + 1)^2 - 2X_2^2
\end{aligned}
$$
입니다. $g$는 유리수 계수이고 $0$이 아니며 $g(z_1, z_2) = 0$입니다. 그래서 $z_1$, $z_2$는 정의의 뜻 그대로 대수적으로 종속입니다.
:::

:::counterexample[저마다 초월수이지만 대수적으로 종속인 열]
$e$는 초월수이고([[transcendence-of-e|e 는 초월수이다]]의 (2)) 따라서 $e^2$도 초월수이지만([[arithmetic-of-transcendental-numbers|초월수의 계산]]의 (1)의 (iv)), $f = X_1^2 - X_2$에서 $f(e, e^2) = 0$이므로 열 $e, e^2$은 대수적으로 종속입니다. $\pi$, $\pi + \sqrt{2}$도 그렇습니다. $X_2 - X_1 - \sqrt{2}$가 대수적 수를 계수로 하는 관계이므로 (1)에 의해 종속입니다.
:::

:::counterexample[대수적 수가 하나 섞인 열]
$\sqrt{2}$를 항으로 갖는 열은 나머지 항이 무엇이든 (3)에 의해 대수적으로 종속입니다. 일차독립에서 영벡터가 하는 일을 대수적 독립에서는 대수적 수가 합니다.
:::

## 확인 질문

:::check[$e$, $\pi$가 대수적으로 독립이라면 $e + \pi$와 $e\pi$에 대해 무엇을 알 수 있는가?]
(4)에 의해 둘 다 초월수입니다. 이 강의가 증명하는 것은 둘 가운데 적어도 하나가 초월수라는 것이고([[consequences-of-transcendence-of-pi|π 의 초월성의 따름]]의 (3)), $e$, $\pi$가 대수적으로 독립이라는 것은 증명하지 않습니다.
:::

:::check[$z_1, \dots, z_n$이 대수적으로 독립이면 $z_1^2, \dots, z_n^2$도 그러한가?]
그렇습니다. $h(z_1^2, \dots, z_n^2) = 0$이면 $f = h(X_1^2, \dots, X_n^2)$이 $z$에서 $0$이므로 $f = 0$입니다. $f$의 지수 벡터 $(2\alpha_1, \dots, 2\alpha_n)$에서의 계수는 $h$의 $(\alpha_1, \dots, \alpha_n)$에서의 계수이므로 $h = 0$입니다. 하지만 $z_1, z_1^2$처럼 원래 항과 제곱을 함께 늘어놓으면 종속입니다.
:::
