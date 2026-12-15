---
title: 유리수인 대수적 정수
title_en: Rational Algebraic Integers
aliases: [유리수인 대수적 정수는 정수이다, rational algebraic integers are integers, A ∩ Q = Z]
kind: theorem
field: number-theory
msc: ["11R04"]
level: undergrad
summary: 유리수 q 를 복소수로 옮긴 수가 대수적 정수인 것은 정확히 q 가 정수일 때이다. 따라서 정수 a 와 자연수 b 에 대하여 ι(a)/ι(b) 가 대수적 정수인 것은 정확히 b 가 a 를 나눌 때이다.
requires: [divisibility, rational-and-irrational-numbers, rational-numbers-field, subring, subfield, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, gauss-lemma, complex-field, square-root-exists, roots-of-unity, algebraic-integer, algebraic-integers-form-a-ring]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.3 Algebraic numbers and algebraic integers, Proposition 4.13, p.50"
    checked: original
    note: "Proposition 4.13 은 'A ∩ Q = Z' 이다. 출처의 증명은 z = p/q, gcd(p, q) = 1 로 두고, 모닉 다항식 p(x) 의 최고차항만 분모에 q^n 이 있으므로 q ≠ ±1 이면 p(z) 가 정수가 아니라고 말한다. 같은 글자 p 를 분자와 다항식에 함께 쓴다. 이 항목은 이 논법 대신 가우스 보조정리 항목의 (3)의 유리근 정리를 쓴다. 역방향은 출처와 같이 정수 n 이 x − n 의 근이라는 것이다. 이 사이트는 ℚ ⊆ ℂ 로 보지 않으므로 (1)은 ι(q) 꼴로 진술한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.4 Frobenius divisibility, Theorem 4.16 의 증명, p.51–52"
    checked: original
    note: "출처는 |G|/dim V 가 유리수이고 A 의 원소이므로 Proposition 4.13 에 의해 정수라고 결론짓는다. 이 항목의 (2)가 그 꼴이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.8 Character tables, examples, A5 의 지표표, p.41"
    checked: original
    note: "A5 의 지표표에 (1 + √5)/2 와 (1 − √5)/2 가 지표의 값으로 나온다. 반례 '정수가 아닌 실수 대수적 정수 (1 + √5)/2' 의 수이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "14장 Restriction of a Representation, 14.1 Character Table of A5, p.68"
    checked: original
    note: "출처는 A5 의 지표의 값 a_3 이 a_3^2 − a_3 − 1 = 0 을 만족한다는 것에서 a_3 = (1 ± √5)/2 를 얻는다. 반례 '정수가 아닌 실수 대수적 정수 (1 + √5)/2' 와 같은 다항식 X^2 − X − 1 과 같은 수이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "15장 Central Characters, Theorem 15.7 의 증명, p.71"
    checked: original
    note: "출처는 |G|/n_i 가 'an algebraic integer as well as an algebraic number, which implies must be an integer' 라고 적는다. 이 항목의 (2)가 그 꼴이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "16장 Burnside’s pq Theorem, Lemma 16.2 의 증명과 Proposition 16.3 의 증명, p.73–75"
    checked: original
    note: "Lemma 16.2 의 증명은 대수적 정수 N(α) 가 유리수이므로 정수라고 적는다((1)). Proposition 16.3 의 증명은 대수적 정수와 같은 유리수 −1/p 가 정수여야 하므로 모순이라고 적는다. (2)의 a = −1, b = p 인 경우이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
대수적 정수와 함수 $\iota$는 [[algebraic-integer|대수적 정수]]의 것이고, 체 $\mathbb{C}$와 함수 $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]]의 것이다. 유리수와 $\mathbb{Q}$는 [[rational-and-irrational-numbers|유리수와 무리수]], 기약분수 꼴과 $\mathbb{Z} \subseteq \mathbb{Q} \subseteq \mathbb{R}$는 [[rational-numbers-field|유리수체]], 나누어떨어짐 $b \mid a$는 [[divisibility|나누어떨어짐]]의 것이다.

1. (유리수인 대수적 정수) 유리수 $q$에 대하여, $\iota(q)$가 대수적 정수인 것은 정확히 $q$가 정수일 때이다. 따라서 $\iota(\mathbb{Q})$의 원소인 대수적 정수 전체의 집합은 $\iota(\mathbb{Z})$이다.
2. (몫이 대수적 정수인 때) 정수 $a$와 자연수 $b$에 대하여, $\iota(a) / \iota(b)$가 대수적 정수인 것은 정확히 $b \mid a$일 때이다. 이때 $\iota(a)/\iota(b) = \iota(c)$이고 $c$는 $a = bc$인 정수이다.
:::

:::english
Algebraic integers and the function $\iota$ are as in the entry on algebraic integers; $\iota : \mathbb{R} \to \mathbb{C}$ is the embedding of the reals into the complex numbers.

1. (Rational algebraic integers) For a rational number $q$, the complex number $\iota(q)$ is an algebraic integer exactly when $q$ is an integer. Hence the set of algebraic integers lying in $\iota(\mathbb{Q})$ is $\iota(\mathbb{Z})$.
2. (When a quotient is an algebraic integer) For an integer $a$ and a positive integer $b$, the number $\iota(a)/\iota(b)$ is an algebraic integer exactly when $b \mid a$. In that case $\iota(a)/\iota(b) = \iota(c)$, where $c$ is the integer with $a = bc$.
:::

## 직관

유리수 $q = r/s$가 모닉 정수 계수 다항식 $X^d + c_{d-1}X^{d-1} + \dots + c_0$의 근이라고 합시다. $s \ge 1$로 두고 양변에 $s^d$를 곱하면 $r^d = -s\,(c_{d-1}r^{d-1} + \dots + c_0 s^{d-1})$이 되어 $s$가 $r^d$를 나눕니다. $r$과 $s$가 서로소이므로 $s$는 $1$일 수밖에 없습니다. 최고차계수가 $1$이라는 것이 분모를 막는 셈이고, [[gauss-lemma|가우스 보조정리]]의 (3)인 유리근 정리가 바로 이 논법입니다.

그래서 어떤 수가 대수적 정수이면서 유리수라는 것을 따로따로 보이면, 그 수가 정수라는 결론이 나옵니다. (2)는 이것을 몫의 꼴로 다시 쓴 것입니다. 몫 $\iota(a)/\iota(b)$가 대수적 정수임을 보이면 $b$가 $a$를 나눈다는 정수의 사실을 얻습니다.

## 증명

:::idea
$\iota(q)$가 모닉 정수 계수 다항식 $f$의 근이면, $\iota$가 단사인 환 준동형이므로 $q$ 자신이 $f$의 근입니다. 그러면 유리근 정리에 의해 $q$는 정수입니다.
:::

:::hint
[[evaluation-homomorphism|대입 준동형]]의 (5)는 $\iota(f(q)) = f^{\iota}(\iota(q))$를 줍니다.
:::

:::proof
**(1)** $q$가 정수이면 [[algebraic-integer|대수적 정수]]의 (5)의 (i)에 의해 $\iota(q)$는 대수적 정수이다.

거꾸로 $\iota(q)$가 대수적 정수라 하자. 그러면 $f^{\iota}(\iota(q)) = 0$인 모닉 다항식 $f \in \mathbb{Z}[X]$가 있다. 대수적 정수의 진술의 '정수를 복소수로 옮기기' 문단에 의해, $f$를 유리수체의 (4)로 $\mathbb{R}[X]$의 원소로 보고 $\iota : \mathbb{R} \to \mathbb{C}$로 계수를 옮긴 다항식도 $f^{\iota}$이다. $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]]의 (2)에 의해 $1$을 $1$로 보내는 단사인 환 준동형이므로, 대입 준동형의 (5)에 의해
$$
\iota(f(q)) = f^{\iota}(\iota(q)) = 0 = \iota(0)
$$
이고, $\iota$가 단사이므로 $\mathbb{R}$에서 $f(q) = 0$이다. 유리수체의 (1)에 의해 $\mathbb{Q}$는 $\mathbb{R}$의 부분체이므로 [[subfield|부분체]]의 정의에 의해 $1$을 포함하는 $\mathbb{R}$의 [[subring|부분환]]이고 $q \in \mathbb{Q}$이므로, 대입 준동형의 (8)에 의해 $f$를 $\mathbb{Q}[X]$의 원소로 보고 계산한 $f(q)$도 $0$이다. 곧 $q$는 $f \in \mathbb{Q}[X]$의 근이다.

$f$는 모닉이므로 영다항식이 아니다. 유리수체의 (2)의 (ii)에 의해 $q = r/s$이고 $s \ge 1$, $\gcd(r, s) = 1$인 정수 $r$, $s$가 있다. [[gauss-lemma|가우스 보조정리]]의 (3)의 마지막 문장에 의해 모닉인 $f$의 유리수 근 $q$는 정수이다.

마지막 문장은 위의 동치를 집합으로 쓴 것이다. $z \in \iota(\mathbb{Q})$이면 $z = \iota(q)$인 유리수 $q$가 있고, $z$가 대수적 정수인 것은 정확히 $q$가 정수, 곧 $z \in \iota(\mathbb{Z})$일 때이다. $\iota(\mathbb{Z}) \subseteq \iota(\mathbb{Q})$이므로 두 집합은 같다.

**(2)** $b \ne 0$이므로 $a/b$는 유리수이고, 복소수체의 (2)의 (i)에 의해 $\iota(a)/\iota(b) = \iota(a/b)$이다. (1)에 의해 이것이 대수적 정수인 것은 정확히 $a/b$가 정수일 때이다.

$a/b = c$인 정수 $c$가 있으면 양변에 $b$를 곱해 $a = bc$이므로 $b \mid a$이다. 거꾸로 $b \mid a$이면 $a = bc$인 정수 $c$가 있고, $a/b = (bc)b^{-1} = c$이므로 $a/b$는 정수이다. 어느 경우든 $\iota(a)/\iota(b) = \iota(a/b) = \iota(c)$이다.
:::

## 예시와 반례

:::example[√3 은 유리수가 아니다]
$z = \iota(\sqrt{3})$는 모닉 정수 계수 다항식 $X^2 - 3$의 근입니다. [[complex-field|복소수체]]의 (2)에 의해 $\iota(\sqrt{3})\iota(\sqrt{3}) = \iota(\sqrt{3}\sqrt{3}) = \iota(3)$이기 때문입니다. 따라서 $z$는 대수적 정수입니다. 만약 $\sqrt{3}$이 유리수라면 (1)에 의해 정수입니다. 그런데 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $1 < 3 < 4$에서 $1 = \sqrt{1} < \sqrt{3} < \sqrt{4} = 2$이므로 $\sqrt{3}$은 정수가 아닙니다. 따라서 $\sqrt{3}$은 무리수입니다.
:::

:::counterexample[정수가 아닌 실수 대수적 정수 (1 + √5)/2]
(1)에서 $q$가 유리수라는 가정을 빼면 결론이 성립하지 않습니다. 실수 $t = (1 + \sqrt{5})/2$에 대하여
$$
\begin{aligned}
tt &= \frac{1 + 2\sqrt{5} + 5}{4} \\
&= \frac{3 + \sqrt{5}}{2} = t + 1
\end{aligned}
$$
이므로 $\iota(t)$는 모닉 정수 계수 다항식 $X^2 - X - 1$의 근이고 대수적 정수입니다. 그런데 제곱근의 존재의 (2)에 의해 $4 < 5 < 9$에서 $2 < \sqrt{5} < 3$이므로 $3/2 < t < 2$이고, $t$는 정수가 아닙니다. 위의 예시와 같은 논법으로 $t$는 무리수입니다.
:::

## 확인 질문

:::check[(1 + i)/2 는 대수적 정수인가?]
아닙니다. $z = (1 + i)/2$가 대수적 정수라고 합시다. [[complex-field|복소수체]]의 (5)의 $ii = -1$로 계산하면 $zz = (1 + 2i - 1)/4 = i/2$입니다. $(-i)^4 = 1$이므로 $-i$는 [[roots-of-unity|1 의 거듭제곱근]]의 $\mu_4$의 원소이고, [[algebraic-integer|대수적 정수]]의 (5)의 (ii)에 의해 대수적 정수입니다. 따라서 [[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (1)에 의해 $(-i)\,zz = 1/2 = \iota(1)/\iota(2)$도 대수적 정수여야 합니다. 그러나 $2 \nmid 1$이므로 (2)에 어긋납니다.
:::

:::check[ι(7)/ι(3) + ω₃ 은 대수적 정수인가?]
아닙니다. 이 수가 대수적 정수라고 합시다. 1 의 거듭제곱근의 (2)에 의해 $\omega_3 \in \mu_3$이므로 [[algebraic-integer|대수적 정수]]의 (5)의 (ii)에 의해 $\omega_3$은 대수적 정수이고, [[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (1)에 의해 그 차 $\iota(7)/\iota(3)$도 대수적 정수여야 합니다. 그러나 $3 \nmid 7$이므로 (2)에 어긋납니다.
:::
