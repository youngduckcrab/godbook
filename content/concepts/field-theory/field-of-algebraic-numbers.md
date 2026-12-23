---
title: 대수적 수 전체의 체
title_en: The Field of Algebraic Numbers
aliases: [대수적 수의 체, 대수적 수의 사칙연산, 대수적 수를 계수로 갖는 다항식의 근, 대수적 수의 켤레, field of algebraic numbers]
kind: theorem
field: field-theory
msc: ["12F05", "11R04"]
level: undergrad
summary: "대수적 수 전체의 집합 𝔸 가 복소수체의 부분체임을 보인다. 계수가 대수적 수이고 상수가 아닌 다항식의 복소수 근도 대수적 수이며, 복소수가 대수적 수인 것은 켤레복소수가 그럴 때, 또 실수부와 허수부가 모두 그럴 때와 같다. 최소다항식을 함께 갖는 켤레의 성질도 정리한다."
requires: [real-number-arithmetic, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, number-of-elements-is-unique, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, subfield, extension-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, tower-law, finite-extension-is-algebraic, splitting-fields-in-complex-numbers, rational-algebraic-integers, algebraic-number]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.1절 Extension Fields, Example 21.8 (p.263), Theorem 21.23, Corollary 21.24 (p.267); 21.5절 Exercises, 연습문제 14 (p.276)"
    checked: original
    note: "(1)은 출처 Corollary 21.24 이고, Theorem 21.23 의 증명처럼 두 원소를 붙인 유한 확대에서 나온다(이 사이트에서는 finite-extension-is-algebraic 의 (6)이 그 정리이다). (2)의 (i)는 대수적 확대의 대수적 확대가 대수적이라는 출처 연습문제 14 와 같은 발상으로, 계수를 붙인 유한 확대와 차수의 곱셈 공식을 쓴다. 예시 '근호를 겹친 수' 는 √(2 + √3) 이 x⁴ − 4x² + 1 의 근임을 두 번 제곱해 보이는 출처 Example 21.8 과 같은 발상이다."
  - ref: milla-transcendence-of-pi
    loc: "3절, Definition 3.1, Proposition 3.2 (p.10), Lemma 3.3–3.5 (p.11)"
    checked: original
    note: "출처 Proposition 3.2 는 대수적 수가 덧셈, 뺄셈, 곱셈, 나눗셈과 제곱근에 대하여 닫혀 있다고 말한다. 합과 곱은 거듭제곱들의 일차종속으로(Lemma 3.3, 3.4), −a, √a, 1/a 는 a 를 근으로 갖는 다항식에 −x, x², 1/x 를 넣어(Lemma 3.5) 보인다. (1)과 (2)의 (ii)가 그 내용을 품고, 증명의 길은 다르다."
  - ref: popescu-lindemann-weierstrass
    loc: "1절 Some elementary prerequisites in algebraic number theory, Remark 1.1 (p.2), Lemma 1.3 (p.4), Remark 1.2 (p.4–5)"
    checked: original
    note: "출처 Lemma 1.3 은 대수적 수 전체가 C 의 부분체라는 것을 확대의 탑으로 보인다. 켤레는 출처 Remark 1.1 이 정의한다. 출처는 최소다항식의 다른 근만을 α 의 켤레라 하고, 이 항목은 z 자신도 켤레로 친다. (4)의 (i)에서 켤레의 최소다항식이 같다는 것과 (ii)에서 쓰는 근이 모두 단순하다는 것도 Remark 1.1 에 있다."
  - ref: stein-algebraic-number-theory
    loc: "2.3절 Rings of Algebraic Integers, Proposition 2.3.1, 2.3.2 (p.25)"
    checked: original
    note: "출처 Proposition 2.3.2 는 두 대수적 수의 합과 곱이 대수적 수라는 것을 Q[α, β] 의 차원으로 보인다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.3절, Proposition 4.12 (ii) (p.50)"
    checked: original
    note: "출처는 (1)을 행렬의 고윳값과 텐서곱으로 보인다. 확대체의 차수를 쓰는 이 항목과 다른 길이다. 같은 쪽은 최소다항식의 근을 algebraic conjugates 라 부르고, 이들이 α 를 근으로 갖는 유리수 계수 다항식 모두의 근이라고 적는다. (4)의 (iii)에 해당한다."
  - ref: metamath-set-mm
    loc: "aareccl, set.mm:384450; aacjcl, set.mm:384496"
    checked: original
    note: "0 이 아닌 대수적 수의 역수와 대수적 수의 켤레복소수가 대수적 수라는 두 정리이다. (1)과 (3)의 (i)의 한 방향에 해당한다."
  - ref: chen-napkin
    loc: "Algebraic integers 장, Motivation from high school algebra 절, alg-NT/numfield.tex:56–58, :75–81; Algebraic numbers and algebraic integers 절, :159–166"
    checked: original
    note: "출처는 대수적 수 전체가 체라는 것을 명제로 적고 증명을 다음 장으로 미룬다(:159–166). 최소다항식의 다른 근이 α 를 근으로 갖는 다항식의 근이기도 하다는 것((4)의 (iii))을 설명하고(:56–58), 2 + √2 와 2 − √2, ∛2 와 그 두 켤레를 예로 든다(:75–81)."
  - ref: wright-theory-of-algebraic-numbers
    loc: "2장 Complex Number Fields, Proposition 4 (p.9–10), 켤레의 정의와 그 뒤의 주의, Theorem 5 (p.10), Theorem 5 의 증명 (p.11–12)"
    checked: original
    note: "출처의 켤레는 이 항목처럼 최소다항식의 서로 다른 n 개의 근 전체이고, 켤레 전체가 같은 최소다항식을 갖는 수 전체라는 주의가 (4)의 (i)에 해당한다. Theorem 5 는 C 의 부분체 위에서 대수적인 복소수 전체가 체라는 것이고, 켤레들의 합이나 곱을 근으로 갖는 다항식의 계수를 대칭다항식으로 다루어 증명한다. 이 항목은 확대의 차수를 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수, 초월수, 대수적 수의 차수는 [[algebraic-number|대수적 수와 초월수]]의 것이고, 부분체는 [[subfield|부분체]], 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], 켤레복소수 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 절댓값 $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다. 최소다항식은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이고, 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

대수적 수 전체의 집합을 $\mathbb{A}$로 쓴다. 곧 $\mathbb{A} \subseteq \mathbb{C}$이고, 초월수 전체의 집합은 $\mathbb{C} - \mathbb{A}$이다.

**켤레.** $z \in \mathbb{A}$이고 $m$이 $z$의 $\iota(\mathbb{Q})$ 위의 최소다항식일 때, $m(w) = 0$인 복소수 $w$를 $z$의 **$\iota(\mathbb{Q})$ 위의 켤레**(conjugate over $\iota(\mathbb{Q})$)라 한다. 켤레복소수와 구별하려고 바탕이 되는 체를 늘 밝혀 쓴다.

다음이 성립한다. 아래에서 $z$, $w$, $\alpha$는 복소수이다.

1. (체) $\mathbb{A}$는 $\iota(\mathbb{Q})$를 포함하는 $\mathbb{C}$의 부분체이다. 곧 $\alpha, \beta \in \mathbb{A}$이면 $\alpha + \beta$, $\alpha - \beta$, $\alpha\beta$는 $\mathbb{A}$의 원소이고, $\beta \ne 0$이면 $\alpha/\beta$도 그렇다. 또 $i \in \mathbb{A}$이다. 실수 $x$, $y$가 대수적 수이면 $x + y$, $x - y$, $xy$도 대수적 수이고, $y \ne 0$이면 $x/y$도 그렇다.
2. (계수가 대수적 수인 다항식의 근)
   - (i) $f \in \mathbb{A}[X]$가 상수 다항식이 아니고 $f(z) = 0$이면 $z \in \mathbb{A}$이다.
   - (ii) $n$이 자연수이고 $z^n \in \mathbb{A}$이면 $z \in \mathbb{A}$이다.
3. (켤레복소수, 실수부와 허수부, 절댓값)
   - (i) 다음 세 조건은 서로 동치이다: $z \in \mathbb{A}$이다, $\overline{z} \in \mathbb{A}$이다, 실수 $\operatorname{Re} z$와 $\operatorname{Im} z$가 둘 다 대수적 수이다.
   - (ii) $z \in \mathbb{A}$이면 실수 $|z|$는 대수적 수이다.
4. ($\iota(\mathbb{Q})$ 위의 켤레) $z \in \mathbb{A}$의 차수가 $d$이고 $m$이 $z$의 $\iota(\mathbb{Q})$ 위의 최소다항식이라 하자.
   - (i) $z$의 $\iota(\mathbb{Q})$ 위의 켤레 $w$는 대수적 수이고, 그 최소다항식은 $m$, 차수는 $d$이다. 따라서 $z$는 $w$의 $\iota(\mathbb{Q})$ 위의 켤레이고, 둘의 $\iota(\mathbb{Q})$ 위의 켤레 전체는 같은 집합이다.
   - (ii) $z$의 $\iota(\mathbb{Q})$ 위의 켤레 전체의 집합은 원소를 정확히 $d$개 갖는 유한집합이고, $z$와 $\overline{z}$를 원소로 갖는다.
   - (iii) $w$가 $z$의 $\iota(\mathbb{Q})$ 위의 켤레이고 $h \in \mathbb{Q}[X]$이면, $h^{\iota}(z) = 0$인 것은 정확히 $h^{\iota}(w) = 0$일 때이다.
:::

:::english
Algebraic numbers, transcendental numbers and the degree of an algebraic number are those of algebraic and transcendental numbers. The complex conjugate of $z$ is $\overline{z}$ and its modulus is $|z|$. Let $\mathbb{A} \subseteq \mathbb{C}$ be the set of all algebraic numbers, so that $\mathbb{C} - \mathbb{A}$ is the set of all transcendental numbers.

**Conjugates.** Let $z \in \mathbb{A}$ and let $m$ be its minimal polynomial over $\iota(\mathbb{Q})$. A complex number $w$ with $m(w) = 0$ is called a **conjugate of $z$ over $\iota(\mathbb{Q})$**. The base field is always mentioned, to distinguish this from the complex conjugate.

Below, $z$, $w$, $\alpha$ are complex numbers.

1. (Field) $\mathbb{A}$ is a subfield of $\mathbb{C}$ containing $\iota(\mathbb{Q})$. That is, if $\alpha, \beta \in \mathbb{A}$, then $\alpha + \beta$, $\alpha - \beta$, $\alpha\beta$ belong to $\mathbb{A}$, and so does $\alpha/\beta$ if $\beta \ne 0$. Moreover $i \in \mathbb{A}$. If the real numbers $x$, $y$ are algebraic, then so are $x + y$, $x - y$, $xy$, and also $x/y$ if $y \ne 0$.
2. (Roots of polynomials with algebraic coefficients)
   - (i) If $f \in \mathbb{A}[X]$ is not constant and $f(z) = 0$, then $z \in \mathbb{A}$.
   - (ii) If $n$ is a positive integer and $z^n \in \mathbb{A}$, then $z \in \mathbb{A}$.
3. (Complex conjugate, real and imaginary parts, modulus)
   - (i) The following are equivalent: $z \in \mathbb{A}$; $\overline{z} \in \mathbb{A}$; the real numbers $\operatorname{Re} z$ and $\operatorname{Im} z$ are both algebraic.
   - (ii) If $z \in \mathbb{A}$, then the real number $|z|$ is algebraic.
4. (Conjugates over $\iota(\mathbb{Q})$) Let $z \in \mathbb{A}$ have degree $d$ and minimal polynomial $m$ over $\iota(\mathbb{Q})$.
   - (i) Every conjugate $w$ of $z$ over $\iota(\mathbb{Q})$ is an algebraic number with minimal polynomial $m$ and degree $d$. Hence $z$ is a conjugate of $w$ over $\iota(\mathbb{Q})$, and $z$ and $w$ have the same set of conjugates over $\iota(\mathbb{Q})$.
   - (ii) The set of conjugates of $z$ over $\iota(\mathbb{Q})$ is finite with exactly $d$ elements, and it contains $z$ and $\overline{z}$.
   - (iii) If $w$ is a conjugate of $z$ over $\iota(\mathbb{Q})$ and $h \in \mathbb{Q}[X]$, then $h^{\iota}(z) = 0$ if and only if $h^{\iota}(w) = 0$.
:::

## 직관

$\sqrt{2}$와 $\sqrt[3]{2}$가 각각 정수 계수 다항식의 근이라는 것은 금방 보입니다. 그런데 $\sqrt{2} + \sqrt[3]{2}$가 어떤 정수 계수 다항식의 근일까요? 두 다항식을 이리저리 섞어 직접 찾으려면 꽤 고생합니다. (1)은 다항식을 찾지 않고도 있다고 말해 줍니다.

방법은 수 하나하나 대신 그 수들이 사는 집의 크기를 재는 것입니다. 대수적 수를 하나 붙일 때마다 체는 유한한 배수만큼만 커집니다. 유한 번 붙인 집은 여전히 유한한 차원이고, 유한차원인 집에 사는 수는 누구든 $1, z, z^2, \dots$를 계속 늘어놓다 보면 일차종속이 되어 다항식을 하나 얻습니다. 합도 곱도 몫도 같은 집 안에 있습니다.

(2)는 같은 생각을 한 층 더 쌓은 것입니다. 계수가 이미 대수적 수이면 계수를 모두 붙인 집은 유한한 크기이고, 근을 하나 더 붙여도 유한합니다. 그래서 대수적 수에서 출발해 다항식의 근을 찾는 일을 되풀이해도 $\mathbb{A}$ 밖으로 나가지 못합니다. 상수가 아니라는 가정은 $K$ 위에서 $z$가 $0$이 아닌 다항식의 근이라고 말하는 자리에 쓰입니다. $f = 0$이면 모든 복소수가 근이므로 결론이 나오지 않습니다.

(4)의 켤레는 유리수 계수 다항식으로는 가려낼 수 없는 수들입니다. (iii)이 그 말입니다. $\sqrt{2}$가 만족하는 유리수 계수 방정식은 $-\sqrt{2}$도 모두 만족합니다.

## 증명

:::idea
(1)은 체 위에서 대수적인 원소 전체가 부분체라는 정리를 $\iota(\mathbb{Q}) \subseteq \mathbb{C}$에 쓴 것입니다. (2)는 계수를 모두 붙인 유한 확대 위에 근을 하나 더 붙이고 차수의 곱셈 공식을 씁니다. (3)은 $i$와 켤레복소수가 대수적 수라는 것에서 나옵니다.
:::

:::hint
$f$의 계수 $a_0, \dots, a_d$를 $\iota(\mathbb{Q})$에 붙인 체 $K$는 유한 확대입니다. $z$는 $K$ 위에서 대수적인가요?
:::

:::hint
$\operatorname{Re} z$와 $\operatorname{Im} z$를 $z$, $\overline{z}$, $i$로 나타내 보세요. $|z|$는 제곱하면 $z\overline{z}$입니다.
:::

:::hint
켤레 $w$는 모닉 기약 다항식 $m$의 근입니다. 그러면 $w$의 최소다항식은 무엇일 수밖에 없나요?
:::

:::proof
$F = \iota(\mathbb{Q})$로 두자. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)에 의해 $F$는 $\mathbb{C}$의 부분체이다. $\mathbb{A}$는 $\mathbb{C}$의 원소 가운데 $F$ 위에서 대수적인 것 전체이다.

**(1)** [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (6)을 $E = \mathbb{C}$와 $F$에 쓰면 $\mathbb{A}$는 $F$를 포함하는 $\mathbb{C}$의 부분체이다. 부분체의 (1)에 의해 차, 곱, $0$이 아닌 원소의 역원이 $\mathbb{A}$에 속하고, $\alpha + \beta = \alpha - (0 - \beta)$, $\alpha/\beta = \alpha\beta^{-1}$이므로 합과 몫도 그렇다. $i$는 복소수체의 (5)에 의해 $0$이 아닌 $X^2 + 1 \in \mathbb{Z}[X]$를 옮긴 다항식의 근이므로, 대수적 수와 초월수의 (1)에 의해 $i \in \mathbb{A}$이다. 실수에 대한 문장은 복소수체의 (2)의 $\iota(x + y) = \iota(x) + \iota(y)$, $\iota(xy) = \iota(x)\iota(y)$와 그 (i)의 $\iota(x - y) = \iota(x) - \iota(y)$, $\iota(x/y) = \iota(x)/\iota(y)$에서 나온다.

**(2)** (i) $f$는 상수 다항식이 아니므로 $f \ne 0$이고 $d = \deg f \ge 1$이다([[degree-of-a-polynomial|다항식의 차수]]의 (2)). 그 계수 $a_0, \dots, a_d$는 $\mathbb{A}$의 원소이므로 $F$ 위에서 대수적이다. 유한 확대와 대수적 확대의 (1)의 체 $K = F(a_0, \dots, a_d)$를 두자. $K$는 $F$와 모든 $a_k$를 포함하는 $\mathbb{C}$의 부분체이고, 그 (4)에 의해 $F$의 유한 확대이다. $f$의 계수가 모두 $K$에 속하므로 [[polynomial-ring|다항식환]]의 (7)의 (i)에 의해 $f \in K[X]$이다. $f \ne 0$이고 $f(z) = 0$이므로 $z$는 $K$ 위에서 대수적이다. [[simple-algebraic-extension|단순 대수적 확대]]의 (3)의 (iii)에 의해 $K(z)$는 $K$의 유한 확대이고, [[tower-law|차수의 곱셈 공식]]의 (2)에 의해 $K(z)$는 $F$의 유한 확대이다. 유한 확대와 대수적 확대의 (3)에 의해 $K(z)$의 원소 $z$는 $F$ 위에서 대수적이다.

(ii) $\alpha = z^n$으로 두고 $f = X^n - \alpha \in \mathbb{A}[X]$를 보자. $X^n$은 차수가 $n \ge 1$이고 $-\alpha$는 상수 다항식이므로, 다항식의 차수의 (1)에 의해 $\deg f = n \ge 1$이고 $f$는 상수 다항식이 아니다. [[evaluation-homomorphism|대입 준동형]]의 (1), (2)에 의해 $f(z) = z^n - \alpha = 0$이다. (i)에 의해 $z \in \mathbb{A}$이다.

**(3)** (i) $z \in \mathbb{A}$이고 $m$이 그 $F$ 위의 최소다항식이라 하자. $\deg m \ge 1$이고 $F$의 원소는 모두 실수인 복소수이므로, ℂ 안의 분해체의 (4)의 (i)에 의해 $m(\overline{z}) = 0$이다. 따라서 $\overline{z} \in \mathbb{A}$이다. $\overline{\overline{z}} = z$이므로(켤레복소수의 (1)) 거꾸로 $\overline{z} \in \mathbb{A}$이면 $z \in \mathbb{A}$이다.

$z \in \mathbb{A}$이면 $\overline{z} \in \mathbb{A}$이고, 켤레복소수의 (3)에 의해
$$
\begin{aligned}
\iota(\operatorname{Re} z) &= (z + \overline{z})/\iota(2), \\
\iota(\operatorname{Im} z) &= (z - \overline{z})/(\iota(2)\,i)
\end{aligned}
$$
이다. $\iota(2)$와 $i$는 $\mathbb{A}$의 $0$이 아닌 원소이므로 (1)에 의해 둘 다 $\mathbb{A}$의 원소이다. 거꾸로 $\iota(\operatorname{Re} z)$와 $\iota(\operatorname{Im} z)$가 $\mathbb{A}$의 원소이면, 복소수체의 (4)에 의해 $z = \iota(\operatorname{Re} z) + \iota(\operatorname{Im} z)\,i$이므로 (1)에 의해 $z \in \mathbb{A}$이다.

(ii) 복소수의 절댓값의 (2)에 의해 $\iota(|z|)^2 = \iota(|z|^2) = z\overline{z}$이고, (i)와 (1)에 의해 이것은 $\mathbb{A}$의 원소이다. (2)의 (ii)를 $n = 2$에 쓰면 $\iota(|z|) \in \mathbb{A}$이다.

**(4)** (i) 대수적 원소와 최소다항식의 (3)의 (i)에 의해 $m$은 $F$ 위의 모닉 기약 다항식이다. $m(w) = 0$이므로 그 (5)에 의해 $w$는 $F$ 위에서 대수적이고 $m$은 $w$의 $F$ 위의 최소다항식이다. 차수는 $\deg m = d$이다. $m(z) = 0$이므로 $z$는 $w$의 $F$ 위의 켤레이고, 두 수의 켤레 전체는 모두 $\{c \in \mathbb{C} : m(c) = 0\}$이다.

(ii) $m$은 $F$ 위에서 기약이고 차수가 $d$이므로 ℂ 안의 분해체의 (3)의 (i)와 (iv)에 의해 $m$의 복소수 근 전체는 원소가 $d$개인 유한집합이다. $m(z) = 0$이고, (3)의 증명에서 보았듯이 $m(\overline{z}) = 0$이다.

(iii) $h^{\iota} \in F[X]$이다(ℂ 안의 분해체의 (2)의 (i)). $z$와 $w$의 최소다항식이 둘 다 $m$이므로, 대수적 원소와 최소다항식의 (4)에 의해 $h^{\iota}(z) = 0$인 것과 $h^{\iota}(w) = 0$인 것은 둘 다 "$F[X]$에서 $m \mid h^{\iota}$"와 동치이다.
:::

## 예시와 반례

:::example[근호를 겹친 수]
$\sqrt{1 + \sqrt{2}}$는 대수적 수입니다. $\sqrt{2}$가 대수적 수이므로 (1)에 의해 $1 + \sqrt{2}$가 그렇고, 제곱하면 이것이 되는 수는 (2)의 (ii)에 의해 그렇습니다. 직접 구하면 $x^2 - 1 = \sqrt{2}$를 제곱해 $x^4 - 2x^2 - 1 = 0$입니다. 근호를 몇 겹으로 쌓더라도 같은 말을 되풀이할 수 있습니다.
:::

:::example[계수에 √2 가 들어 있는 방정식]
$x^3 + \sqrt{2}\,x - 1 = 0$의 복소수 근은 모두 대수적 수입니다. 계수 $1$, $\sqrt{2}$, $-1$이 $\mathbb{A}$에 있고 상수 다항식이 아니므로 (2)의 (i)를 쓸 수 있습니다. 유리수 계수 방정식을 얻고 싶으면 $\sqrt{2}\,x = 1 - x^3$을 제곱합니다. $x^6 - 2x^3 - 2x^2 + 1 = 0$입니다.
:::

:::counterexample[대수적 정수 전체와 견주기]
대수적 정수 전체도 합과 곱에 닫혀 있지만 체는 아닙니다. $\iota(2)$는 대수적 정수이지만 그 역수 $\iota(1/2)$은 그렇지 않습니다([[rational-algebraic-integers|유리수인 대수적 정수]]의 (1)). $\mathbb{A}$에서는 나눗셈까지 할 수 있습니다.
:::

:::counterexample[켤레 1 + √2 와 1 − √2 의 절댓값]
$\iota(\mathbb{Q})$ 위의 켤레는 방정식으로는 구별되지 않지만 크기는 서로 다를 수 있습니다. $1 + \sqrt{2}$의 최소다항식은 $X^2 - 2X - 1$을 옮긴 것이고 다른 근은 $1 - \sqrt{2}$입니다. 앞의 것은 $2$보다 크고 뒤의 것은 절댓값이 $1/2$보다 작습니다. 켤레복소수라면 (복소수의 절댓값의 (2)에 의해) 절댓값이 같았을 것입니다.
:::

## 확인 질문

:::check[z 의 실수부만 대수적 수이면 z 도 대수적 수인가?]
그렇게 말할 수 없습니다. (3)의 (i)는 실수부와 허수부 둘 다를 요구합니다. $t$가 초월수인 실수라면 $z = 0 + ti$의 실수부 $0$은 대수적 수이지만 허수부 $t$가 아니므로 $z$는 초월수입니다.
:::

:::check[차수가 2 이고 실수가 아닌 대수적 수의 켤레는 무엇인가?]
$\iota(\mathbb{Q})$ 위의 켤레 전체는 (4)의 (ii)에 의해 원소가 $2$개이고 $z$와 $\overline{z}$를 품습니다. $z$가 실수가 아니면 $\overline{z} \ne z$이므로 켤레는 $z$와 $\overline{z}$ 둘뿐입니다. 이 경우에는 켤레라는 말의 두 뜻이 만납니다.
:::
