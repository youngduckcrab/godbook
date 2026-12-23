---
title: 대수적 수의 분모
title_en: Denominators of Algebraic Numbers
aliases: [대수적 수를 대수적 정수로 만들기, 대수적 수의 공분모, 대수적 정수와 자연수의 몫, clearing denominators of algebraic numbers]
kind: lemma
field: number-theory
msc: ["11R04"]
level: undergrad
summary: "정수 계수 다항식의 근에 최고차계수를 곱하면 대수적 정수가 된다. 따라서 유한 개의 대수적 수에 자연수 하나를 곱해 모두 대수적 정수로 만들 수 있고, 대수적 수는 모두 대수적 정수를 자연수로 나눈 꼴이다."
requires: [finite-set, mathematical-induction, real-number-arithmetic, complex-field, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, algebraic-integer, algebraic-integers-form-a-ring, rational-algebraic-integers, algebraic-number, field-of-algebraic-numbers]
proof: full
sources:
  - ref: popescu-lindemann-weierstrass
    loc: "1절, Remark 1.4 (p.7)"
    checked: original
    note: "출처는 'For any algebraic number α there is a positive integer d such that dα is an algebraic integer.' 라고 적고, 최소다항식의 계수의 공분모를 곱해 보인다. (1)은 정수 계수 다항식의 최고차계수를 곱하는 꼴이고, (2)는 출처의 문장을 유한 개로 넓힌 것이다."
  - ref: stein-algebraic-number-theory
    loc: "2.3절 Rings of Algebraic Integers, Lemma 2.3.19 와 증명 (p.32)"
    checked: original
    note: "출처는 수체의 정수환 O_K 에 대하여 QO_K = K 임을 보이면서, 최소다항식의 계수의 분모들의 최소공배수 d 를 곱하면 dα 가 대수적 정수라는 것을 적는다. (3)이 이것을 대수적 수 하나하나에 대하여 말한 것이다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "6장 Algebraic Integers and Number Rings, Lemma 28 (p.36)"
    checked: original
    note: "출처는 대수적 수 α 에 0 이 아닌 정수 n 을 곱해 대수적 정수로 만들 수 있다는 것을 보조정리로 적고 증명을 연습으로 남긴다. (1)에서 따라 나온다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수는 [[algebraic-number|대수적 수와 초월수]], 그 전체의 집합 $\mathbb{A}$는 [[field-of-algebraic-numbers|대수적 수 전체의 체]], 대수적 정수와 정수 계수 다항식을 옮긴 $f^{\iota}$는 [[algebraic-integer|대수적 정수]], 함수 $\iota$는 [[complex-field|복소수체]]의 것이다. $\mathbb{Z}[X]$와 부정원 $X$는 [[polynomial-ring|다항식환]]의 것이다.

1. (최고차계수를 곱하기) $d$가 자연수이고 $a_0, \dots, a_d$가 정수이며 $a_d \ne 0$이라 하자. 복소수 $z$가 $f = a_0 + a_1 X + \cdots + a_d X^d$에 대하여 $f^{\iota}(z) = 0$을 만족하면 $\iota(a_d)\,z$는 대수적 정수이다.
2. (유한 개를 한꺼번에)
   - (i) $n$이 $0$ 이상인 정수이고 $z_1, \dots, z_n$이 대수적 수의 열이면, $1 \le j \le n$인 모든 $j$에서 $\iota(l)\,z_j$가 대수적 정수인 자연수 $l$이 있다.
   - (ii) $T$가 $\mathbb{A}$의 유한 부분집합이면, 모든 $z \in T$에서 $\iota(l)\,z$가 대수적 정수인 자연수 $l$이 있다.
   - (iii) (배수) $\iota(l)\,z$가 대수적 정수이고 $c$가 정수이면 $\iota(cl)\,z$도 대수적 정수이다. 따라서 (i)과 (ii)에서 $l$을 그 양의 배수로 바꾸어도 된다.
3. (몫의 꼴) 복소수 $z$가 대수적 수인 것은 정확히 $z = \beta / \iota(l)$인 대수적 정수 $\beta$와 자연수 $l$이 있을 때이다.
:::

:::english
Let $\mathbb{A}$ be the set of all algebraic numbers.

1. (Multiplying by the leading coefficient) Let $d$ be a positive integer and let $a_0, \dots, a_d$ be integers with $a_d \ne 0$. If a complex number $z$ satisfies $f^{\iota}(z) = 0$ for $f = a_0 + a_1 X + \cdots + a_d X^d$, then $\iota(a_d)\,z$ is an algebraic integer.
2. (Finitely many at once)
   - (i) If $n$ is a nonnegative integer and $z_1, \dots, z_n$ is a sequence of algebraic numbers, then there is a positive integer $l$ such that $\iota(l)\,z_j$ is an algebraic integer for every $j$ with $1 \le j \le n$.
   - (ii) If $T$ is a finite subset of $\mathbb{A}$, then there is a positive integer $l$ such that $\iota(l)\,z$ is an algebraic integer for every $z \in T$.
   - (iii) (Multiples) If $\iota(l)\,z$ is an algebraic integer and $c$ is an integer, then $\iota(cl)\,z$ is an algebraic integer. Hence $l$ in (i) and (ii) may be replaced by any of its positive multiples.
3. (Quotients) A complex number $z$ is an algebraic number if and only if $z = \beta / \iota(l)$ for some algebraic integer $\beta$ and some positive integer $l$.
:::

## 직관

유리수 몇 개가 있으면 공분모를 곱해 모두 정수로 만들 수 있습니다. 피자를 여러 가지 크기로 잘랐더라도 충분히 잘게 같은 조각으로 세면 모두 정수 개가 되는 것과 같습니다. 이 항목은 유리수 대신 대수적 수에서, 정수 대신 대수적 정수에서 같은 일을 합니다.

이 일이 필요한 까닭은 정수만이 가진 성질 하나를 쓰고 싶기 때문입니다. 유리수인 대수적 정수는 정수이고, $0$이 아닌 정수의 절댓값은 $1$ 이상입니다. 대수적 수로 만든 식도 알맞은 자연수를 곱해 대수적 정수로 바꾸어 두면 이 성질에 기댈 수 있습니다.

(1)의 계산은 최고차계수를 숨기는 요령입니다. $a_d z^d + \cdots = 0$에 $a_d^{d-1}$을 곱하면 첫 항이 $(a_d z)^d$이 됩니다. 나머지 항도 $a_d z$의 거듭제곱과 정수의 곱으로 쓸 수 있을 만큼 $a_d$가 남아 있습니다. $a_d \ne 0$은 이 계산에서 직접 쓰이지 않지만, 그것이 없으면 $a_d z = 0$이 되어 아무 정보도 주지 않습니다.

## 증명

:::idea
근의 방정식에 $a_d^{d-1}$을 곱해 $\iota(a_d)z$의 모닉 방정식으로 바꿉니다. 여러 개는 하나씩 처리하며 곱합니다. 대수적 정수에 정수를 곱해도 대수적 정수라서, 앞에서 이룬 것이 깨지지 않습니다.
:::

:::hint
$d = 2$로 먼저 해 보세요. $az^2 + bz + c = 0$에 $a$를 곱하면 $az$에 대한 어떤 방정식이 되나요?
:::

:::hint
(2)에서는 열의 길이에 대한 귀납법을 쓰고, 앞의 $n$개에 통하는 자연수와 마지막 하나에 통하는 자연수를 곱합니다.
:::

:::proof
**(1)** $w = \iota(a_d)\,z$로 두자. $0 \le k \le d - 1$이면 $d - 1 - k \ge 0$이다. $b_k = a_k a_d^{\,d-1-k}$로 두면 $b_k$는 정수이고, $\iota$가 환 준동형이라는 것(복소수체의 (2))과 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (ii), (iv), (9)에 의해
$$
\begin{aligned}
\iota(a_d)^{d-1}\,\iota(a_k)\,z^k &= \iota(b_k)\,\iota(a_d)^k z^k \\
&= \iota(b_k)\,w^k
\end{aligned}
$$
이다. 또 $\iota(a_d)^{d-1}\,\iota(a_d)\,z^d = \iota(a_d)^d z^d = w^d$이다. [[evaluation-homomorphism|대입 준동형]]의 (6)에 의해 $\sum_{k=0}^{d} \iota(a_k)\,z^k = f^{\iota}(z) = 0$이므로, 양변에 $\iota(a_d)^{d-1}$을 곱하고 [[finite-sums-in-a-ring|환의 유한 합]]의 (9)와 (2)를 쓰면
$$
w^d + \sum_{k=0}^{d-1} \iota(b_k)\,w^k = 0
$$
이다. $g = \sum_{k=0}^{d-1} b_k X^k + X^d \in \mathbb{Z}[X]$는 다항식환의 (5)의 (i)과 [[degree-of-a-polynomial|다항식의 차수]]의 (1)에 의해 차수가 $d$이고 최고차계수가 $1$이다. 대입 준동형의 (6)에 의해 $g^{\iota}(w) = 0$이므로 $w$는 대수적 정수이다.

**(2)** (iii) [[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (3)에 의해 $\iota(c)\bigl(\iota(l)\,z\bigr) = \iota(cl)\,z$는 대수적 정수이다.

(i) $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 $l = 1$이 조건을 만족한다. $n$에서 성립한다고 하고 대수적 수의 열 $z_1, \dots, z_{n+1}$을 보자. 귀납 가정에 의해 $1 \le j \le n$인 모든 $j$에서 $\iota(l')\,z_j$가 대수적 정수인 자연수 $l'$이 있다. 대수적 수와 초월수의 (4)의 (i), (ii)에 의해 $f^{\iota}(z_{n+1}) = 0$이고 차수가 $1$ 이상이며 최고차계수 $a$가 자연수인 $f \in \mathbb{Z}[X]$가 있고, (1)에 의해 $\iota(a)\,z_{n+1}$은 대수적 정수이다. $l = l'a$로 두면 $l$은 자연수이고, (iii)에 의해 $j \le n$에서 $\iota(l)\,z_j = \iota(a l')\,z_j$와 $\iota(l)\,z_{n+1} = \iota(l'a)\,z_{n+1}$이 모두 대수적 정수이다.

(ii) $n = |T|$이고 $\{1, \dots, n\}$에서 $T$로의 전단사를 하나 잡고([[finite-set|유한집합]]) 그 $j$에서의 값을 $z_j$라 하자. (i)을 이 열에 쓰면 된다.

**(3)** $z$가 대수적 수이면 (2)의 (i)을 $n = 1$에 써서 $\beta = \iota(l)\,z$가 대수적 정수인 자연수 $l$을 얻는다. $l \ne 0$이므로 $\iota(l) \ne 0$이고 $z = \beta/\iota(l)$이다. 거꾸로 $\beta$가 대수적 정수이고 $l$이 자연수이면, 대수적 수와 초월수의 (3)에 의해 $\beta$와 $\iota(l)$은 대수적 수이고 $\iota(l) \ne 0$이므로, 대수적 수 전체의 체의 (1)에 의해 $\beta/\iota(l)$은 대수적 수이다.
:::

## 예시와 반례

:::example[차수 2 에서 해 보기]
$z = \dfrac{1 + \sqrt{7}}{3}$은 $(3z - 1)^2 = 7$에서 $9z^2 - 6z - 6 = 0$, 곧 $3z^2 - 2z - 2 = 0$을 만족합니다. 최고차계수 $3$을 곱하면 $(3z)^2 - 2(3z) - 6 = 0$이므로 $3z$는 모닉 다항식 $X^2 - 2X - 6$의 근입니다. 실제로 $3z = 1 + \sqrt{7}$이고 $(1 + \sqrt{7})^2 = 8 + 2\sqrt{7} = 2(1 + \sqrt{7}) + 6$입니다.
:::

:::example[세 수에 한꺼번에 통하는 자연수]
$\sqrt{2}/2$, $i/3$, $5/4$를 봅시다. $2 \cdot \sqrt{2}/2 = \sqrt{2}$, $3 \cdot i/3 = i$, $4 \cdot 5/4 = 5$는 대수적 정수입니다. 증명대로 모두 곱하면 $l = 24$이고, $12$도 세 수에 모두 통합니다. 증명이 주는 $l$이 가장 작은 것일 필요는 없습니다.
:::

:::counterexample[모든 자연수의 역수로 이루어진 무한한 열]
유한 개라는 조건은 뺄 수 없습니다. $k$번째 항이 $\iota(1/k)$인 열의 모든 항에 통하는 자연수 $l$이 있다고 해 봅시다. $k = l + 1$에서 $\iota(l/(l+1))$이 대수적 정수입니다. $0 < l/(l+1) < 1$이라 $l/(l+1)$은 정수가 아니므로 [[rational-algebraic-integers|유리수인 대수적 정수]]의 (1)에 어긋납니다.
:::

:::counterexample[상수항을 곱하기]
최고차계수 대신 상수항을 곱하면 대수적 정수가 되지 않을 수 있습니다. $3X - 1$을 옮긴 다항식의 근 $\iota(1/3)$에 $-1$을 곱한 $\iota(-1/3)$은 유리수이지만 정수가 아니므로 대수적 정수가 아닙니다. $3$을 곱하면 $1$이 됩니다.
:::

## 확인 질문

:::check[다항식의 최고차계수가 음수이면 자연수 l 은 어떻게 잡는가?]
(1)은 $a_d$가 음수여도 성립합니다. $a_d < 0$이면 $\iota(a_d)\,z$가 대수적 정수이고, (2)의 (iii)을 $c = -1$에 쓰면 $\iota(-a_d)\,z$도 대수적 정수입니다. $l = -a_d$는 자연수입니다.
:::

:::check[z = 0 이면 어떤 자연수 l 이 통하는가?]
모든 자연수가 통합니다. $\iota(l) \cdot 0 = 0$이고 $0$은 대수적 정수입니다. (1)로 보면 $0$은 $X$의 근이므로 최고차계수 $1$이 통하고, (2)의 (iii)에 의해 그 배수도 모두 통합니다.
:::
