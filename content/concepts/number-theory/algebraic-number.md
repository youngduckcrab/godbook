---
title: 대수적 수와 초월수
title_en: Algebraic and Transcendental Numbers
aliases: [대수적 수, 초월수, 대수적 수의 차수, algebraic number, transcendental number, degree of an algebraic number]
kind: definition
field: number-theory
msc: ["11J81", "11R04"]
level: undergrad
summary: "0 이 아닌 유리수 계수 다항식의 근이 되는 복소수를 대수적 수, 그렇지 않은 복소수를 초월수라 한다. 정수 계수 다항식으로 정해도 같다는 것, 실수인지에 따라 달라지지 않는다는 것, 유리수와 대수적 정수는 대수적 수라는 것, 차수가 d 인 대수적 수가 차수 d 인 정수 계수 기약 다항식의 근이라는 것을 증명한다."
requires: [real-number-arithmetic, square-root-exists, rational-and-irrational-numbers, complex-field, ring-homomorphism, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, irreducible-polynomial, rational-numbers-field, algebraic-element-and-minimal-polynomial, splitting-fields-in-complex-numbers, algebraic-integer, rational-algebraic-integers]
sources:
  - ref: judson-abstract-algebra
    loc: "21.1절 Extension Fields, Algebraic Elements 소절의 정의, Example 21.7 (p.262), Theorem 21.10, Example 21.11 (p.263)"
    checked: original
    note: "출처는 'A complex number that is algebraic over Q is an algebraic number. A transcendental number is an element of C that is transcendental over Q.'(p.262)로 정의한다. 이 사이트에서는 유리수를 ι 로 옮긴 부분체 ι(Q) 를 쓰므로 'ι(Q) 위에서 대수적' 으로 적었다. 예시 '√2 와 i' 의 두 수는 출처 Example 21.7 의 수이다. 같은 예는 π 와 e 가 실수체 위에서는 대수적이라고도 적으며, 반례 '실수 계수를 허락한 조건' 이 이것을 모든 실수와 복소수에 대하여 다룬다. (4)의 차수와 최소다항식은 출처 Theorem 21.10 의 것을 옮긴 이 사이트의 항목을 쓴다."
  - ref: chen-napkin
    loc: "Algebraic integers 장, Algebraic numbers and algebraic integers 절, alg-NT/numfield.tex:98–107, :127–137; Motivation from high school algebra 절, :46–54, :70–73"
    checked: original
    note: "출처는 대수적 수를 유리수 계수의 어떤 다항식의 근으로 정의하고(:98–102), 이어지는 Remark(:103–107)에서 유리수 계수 다항식에 수를 곱해 정수 계수로 만들 수 있으므로 정수 계수로 정해도 같다고 적는다. (1)이 그것을 진술로 만든 것이다. 출처의 정의에는 다항식이 0 이 아니어야 한다는 조건이 글로 적혀 있지 않다. 1/2 이 대수적 수이지만 대수적 정수는 아니라는 반례는 출처 :133–137 에 있다. 예시 '√2 와 i' 의 두 수의 최소다항식은 출처의 예(:46–54)에도 있고, 최소다항식이 없는 복소수를 찾으라는 연습(:70–73)은 초월수를 찾으라는 것과 같다."
  - ref: leinster-galois-theory
    loc: "4.2절 Algebraic and transcendental elements, 첫 문단, Examples 4.2.3 (p.54)"
    checked: original
    note: "4.2절 첫 문단은 유리수 계수로 정하든 정수 계수로 정하든 같다고 적는다((1)). 출처 Examples 4.2.3 (ii)는 유리수체 위에서 초월적인 복소수가 무리수라는 것을 적고((3)의 (iii)과 같다), (iii)은 '대수적' 이라고 할 때 어느 체 위에서인지 밝혀야 한다고 주의한다. 반례 '실수 계수를 허락한 조건' 은 이 주의와 같은 내용이다."
  - ref: stein-elementary-number-theory
    loc: "5.5.2 소절 Continued Fractions of Algebraic Numbers of Higher Degree, Definition 5.5.6 (p.114)"
    checked: original
    note: "출처는 대수적 수를 유리수 계수 다항식의 근으로 정의한다. 다항식이 0 이 아니어야 한다는 조건은 정의의 글에 적혀 있지 않다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "2장 Complex Number Fields, 부분체 위에서 대수적이라는 말의 정의와 Proposition 1 (p.8–9), 대수적 수와 초월수의 정의 (p.12)"
    checked: original
    note: "출처는 C 의 부분체 F 위에서 대수적이라는 것을 0 이 아닌 다항식으로 정의하고, 유리수체 위에서 대수적인 복소수를 대수적 수, 그렇지 않은 복소수를 초월수라 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수체 $\mathbb{C}$, 함수 $\iota : \mathbb{R} \to \mathbb{C}$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이고, 유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]], $\mathbb{Z}[X] \subseteq \mathbb{Q}[X] \subseteq \mathbb{R}[X]$는 [[rational-numbers-field|유리수체]]의 (4)의 것이다. $\iota(\mathbb{Q}) = \{\iota(q) : q \in \mathbb{Q}\}$는 $\mathbb{C}$의 부분체이고, $f \in \mathbb{Q}[X]$의 계수를 $\iota$로 옮긴 다항식 $f^{\iota}$는 $\iota(\mathbb{Q})[X]$의 원소이다([[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1), (2)). 체 위에서 대수적이라는 말, 최소다항식, 원소의 차수는 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이고, 기약은 [[irreducible-polynomial|기약 다항식]], 대수적 정수는 [[algebraic-integer|대수적 정수]]의 것이다.

**대수적 수와 초월수.** 복소수 $z$가 **대수적 수**(algebraic number)인 것은 정확히 $z$가 $\iota(\mathbb{Q})$ 위에서 대수적일 때이다. 대수적 수가 아닌 복소수를 **초월수**(transcendental number)라 한다. 실수 $x$가 대수적 수이다, 초월수이다라는 말은 $\iota(x)$가 그렇다는 뜻이다.

**차수.** $z$가 대수적 수일 때, $z$의 $\iota(\mathbb{Q})$ 위의 차수를 **대수적 수 $z$의 차수**(degree)라 한다. 곧 $\iota(\mathbb{Q})$ 위의 최소다항식의 차수이다. 초월수에는 차수를 정의하지 않는다.

다음이 성립한다. 아래에서 $z$는 복소수이고 $x$는 실수이다.

1. (정수 계수로 정해도 같다) 다음 세 조건은 서로 동치이다.
   - (i) $z$는 대수적 수이다.
   - (ii) $f^{\iota}(z) = 0$이고 $0$이 아닌 $f \in \mathbb{Q}[X]$가 있다.
   - (iii) $f^{\iota}(z) = 0$이고 $0$이 아닌 $f \in \mathbb{Z}[X]$가 있다.
2. (실수) $x$가 대수적 수인 것은 정확히 $f(x) = 0$이고 $0$이 아닌 $f \in \mathbb{Z}[X]$가 있을 때이다. 이때 $f(x)$는 실수 $x$를 대입한 실수이다. $\mathbb{Z}[X]$를 $\mathbb{Q}[X]$로 바꾸어도 같다.
3. (유리수, 대수적 정수, 무리수)
   - (i) 유리수는 대수적 수이다.
   - (ii) 대수적 정수는 대수적 수이다.
   - (iii) 초월수인 실수는 무리수이다. 거꾸로는 성립하지 않는다. $\sqrt{2}$는 무리수이지만 대수적 수이다.
4. (차수와 정수 계수 다항식) $z$가 대수적 수이고 그 차수가 $d$라 하자.
   - (i) $d \ge 1$이고, $d = 1$인 것은 정확히 $z \in \iota(\mathbb{Q})$일 때이다.
   - (ii) $f^{\iota}(z) = 0$이고 $\deg f = d$이며 최고차계수가 자연수이고 $\mathbb{Q}$ 위에서 기약인 $f \in \mathbb{Z}[X]$가 있다.
   - (iii) $h^{\iota}(z) = 0$이고 $0$이 아닌 $h \in \mathbb{Q}[X]$는 모두 $\deg h \ge d$이다.
   - (iv) $z = \iota(x)$이고 $f$가 (ii)의 것이면 $f(x) = 0$이다. $d \ge 2$이면 $f$는 유리수인 근을 갖지 않는다. $d = 1$이면 $x$는 유리수이고 $f$의 근인 실수는 $x$ 하나뿐이다.
:::

:::english
The field $\mathbb{C}$, the map $\iota : \mathbb{R} \to \mathbb{C}$ and the convention for writing reals in place of complex numbers are those of the field of complex numbers. The set $\iota(\mathbb{Q})$ is a subfield of $\mathbb{C}$, and for $f \in \mathbb{Q}[X]$ the polynomial $f^{\iota}$, obtained by applying $\iota$ to the coefficients, lies in $\iota(\mathbb{Q})[X]$.

**Algebraic and transcendental numbers.** A complex number $z$ is an **algebraic number** if and only if $z$ is algebraic over $\iota(\mathbb{Q})$. A complex number which is not algebraic is a **transcendental number**. A real number $x$ is called algebraic or transcendental when $\iota(x)$ is.

**Degree.** The **degree** of an algebraic number $z$ is its degree over $\iota(\mathbb{Q})$, that is, the degree of its minimal polynomial over $\iota(\mathbb{Q})$. No degree is defined for transcendental numbers.

Below, $z$ is a complex number and $x$ is a real number.

1. (Integer coefficients) The following are equivalent.
   - (i) $z$ is an algebraic number.
   - (ii) There is a nonzero $f \in \mathbb{Q}[X]$ with $f^{\iota}(z) = 0$.
   - (iii) There is a nonzero $f \in \mathbb{Z}[X]$ with $f^{\iota}(z) = 0$.
2. (Real numbers) $x$ is algebraic if and only if $f(x) = 0$, computed in $\mathbb{R}$, for some nonzero $f \in \mathbb{Z}[X]$. The same holds with $\mathbb{Q}[X]$ in place of $\mathbb{Z}[X]$.
3. (Rationals, algebraic integers, irrationals)
   - (i) Rational numbers are algebraic.
   - (ii) Algebraic integers are algebraic numbers.
   - (iii) A transcendental real number is irrational. The converse fails: $\sqrt{2}$ is irrational and algebraic.
4. (Degree and integer polynomials) Let $z$ be an algebraic number of degree $d$.
   - (i) $d \ge 1$, and $d = 1$ if and only if $z \in \iota(\mathbb{Q})$.
   - (ii) There is $f \in \mathbb{Z}[X]$ with $f^{\iota}(z) = 0$ and $\deg f = d$ whose leading coefficient is a positive integer and which is irreducible over $\mathbb{Q}$.
   - (iii) Every nonzero $h \in \mathbb{Q}[X]$ with $h^{\iota}(z) = 0$ satisfies $\deg h \ge d$.
   - (iv) If $z = \iota(x)$ and $f$ is as in (ii), then $f(x) = 0$. If $d \ge 2$, then $f$ has no rational root. If $d = 1$, then $x$ is rational and is the only real root of $f$.
:::

## 직관

대수적 수는 "정수 몇 개를 적어 주면 거의 정해지는 수"입니다. $\sqrt{2}$를 소수로 끝까지 적을 수는 없지만, 계수 $-2, 0, 1$을 적은 다항식 $X^2 - 2$를 건네면 상대는 그 수를 두 후보로 좁힐 수 있습니다. 주소를 적은 쪽지 한 장으로 집을 찾는 것과 같습니다. 초월수는 이런 쪽지가 하나도 없는 수입니다.

"0 이 아닌"이라는 조건은 뺄 수 없습니다. 모든 계수가 $0$인 다항식은 어떤 수를 대입해도 $0$이므로, 이것을 허락하면 모든 복소수가 대수적 수가 되어 버립니다. $0$이 아닌 상수 다항식은 허락해도 해가 없습니다. 근이 없기 때문입니다.

(1)은 분모를 없애는 이야기입니다. 계수가 유리수이면 공분모를 곱해 정수로 만들 수 있고, 근은 그대로입니다. 정수 계수라는 것은 뒤에서 크기를 잴 때 힘을 냅니다. 유리수 $p/q$를 차수 $d$인 정수 계수 다항식에 대입한 값은 분모가 $q^d$를 나누는 유리수여서, $0$이 아니라면 아주 작을 수가 없습니다. (4)는 그때 쓸 다항식을 최소다항식에서 만들어 둔 것입니다.

## 증명

:::idea
최소다항식과 유리수 계수 다항식은 $\iota$로 서로 옮길 수 있습니다. 유리수 계수를 정수 계수로 바꾸는 일은 공분모 하나를 곱하면 됩니다.
:::

:::hint
유리수 계수 다항식 $f$에 자연수 $c$를 곱해 정수 계수로 만들어 보세요. $cf$의 근은 $f$의 근과 어떻게 다른가요?
:::

:::hint
(4)에서는 $z$의 $\iota(\mathbb{Q})$ 위의 최소다항식 $m$을 먼저 $\mathbb{Q}[X]$의 다항식 $g$로 되돌립니다. $m$이 기약이면 $g$도 기약입니다. 그다음 공분모를 곱합니다.
:::

:::hint
차수가 $2$ 이상인 기약 다항식이 유리수 근 $r$을 가지면 $X - r$로 나누어떨어집니다. 이것은 기약이라는 것과 어긋납니다.
:::

:::proof
증명에서 $g \in \mathbb{Q}[X]$에 $g^{\iota}$를 대응시키는 함수 $\mathbb{Q}[X] \to \iota(\mathbb{Q})[X]$가 환 동형사상이고 $0$이 아닌 것, 차수, 최고차계수, 모닉, 기약을 그대로 옮긴다는 것은 ℂ 안의 분해체의 (2)의 (ii)이다. $c$가 자연수이고 $g \in \mathbb{Q}[X]$이면, 이 함수는 상수 다항식 $c$를 상수 다항식 $\iota(c)$로 보내므로 $(cg)^{\iota} = \iota(c)\,g^{\iota}$이고, [[evaluation-homomorphism|대입 준동형]]의 (1), (2)에 의해 $(cg)^{\iota}(z) = \iota(c)\,g^{\iota}(z)$이다. 이 등식을 $(*)$라 하자.

**(1)** (i)이면 (ii): 대수적 원소와 최소다항식의 (1)에 의해 $h(z) = 0$이고 $0$이 아닌 $h \in \iota(\mathbb{Q})[X]$가 있다. $h = f^{\iota}$인 $f \in \mathbb{Q}[X]$가 있고 $f \ne 0$이다.

(ii)이면 (iii): 유리수체의 (3)에 의해 $cf \in \mathbb{Z}[X]$인 자연수 $c$가 있다. $f \ne 0$이므로 $\operatorname{coef}_n(f) \ne 0$인 $n$이 있고, $cf$의 $n$차 계수는 $c \operatorname{coef}_n(f) \ne 0$이다([[real-number-arithmetic|실수의 계산 법칙]]의 (K12)의 (vi)). 따라서 $cf \ne 0$이다. $(*)$에 의해 $(cf)^{\iota}(z) = \iota(c) \cdot 0 = 0$이다.

(iii)이면 (i): $f \in \mathbb{Z}[X] \subseteq \mathbb{Q}[X]$이므로 $f^{\iota}$는 $\iota(\mathbb{Q})[X]$의 $0$이 아닌 원소이고 $f^{\iota}(z) = 0$이다. 따라서 $z$는 $\iota(\mathbb{Q})$ 위에서 대수적이다.

**(2)** ℂ 안의 분해체의 (2)의 (iii)에 의해 $f \in \mathbb{Q}[X]$에 대하여 $f(x) = 0$인 것은 정확히 $f^{\iota}(\iota(x)) = 0$일 때이다. (1)을 $z = \iota(x)$에 쓰면 된다.

**(3)** (i) $q$가 유리수이면 $\iota(q) \in \iota(\mathbb{Q})$이고, 대수적 원소와 최소다항식의 (1)에 의해 $\iota(\mathbb{Q})$의 원소는 $\iota(\mathbb{Q})$ 위에서 대수적이다.

(ii) $z$가 대수적 정수이면 $f^{\iota}(z) = 0$인 모닉 다항식 $f \in \mathbb{Z}[X]$가 있다. 모닉 다항식은 $0$이 아니므로 (1)에 의해 $z$는 대수적 수이다.

(iii) 앞의 문장은 (i)의 대우이다. [[square-root-exists|제곱근의 존재]]의 (3)에 의해 $\sqrt{2}$는 무리수이고, $f = X^2 - 2 \in \mathbb{Z}[X]$는 $0$이 아니며 $f(\sqrt{2}) = 2 - 2 = 0$이다. (2)에 의해 $\sqrt{2}$는 대수적 수이다.

**(4)** $z$의 $\iota(\mathbb{Q})$ 위의 최소다항식을 $m$이라 하자. $d = \deg m$이다.

(i) 대수적 원소와 최소다항식의 (3)의 (i)에 의해 $d \ge 1$이고, 그 (6)에 의해 $d = 1$인 것은 정확히 $z \in \iota(\mathbb{Q})$일 때이다.

(ii) $m = g^{\iota}$인 $g \in \mathbb{Q}[X]$가 있고, $m$이 모닉이고 $\iota(\mathbb{Q})$ 위에서 기약이므로 $g$는 차수가 $d$인 모닉 다항식이고 $\mathbb{Q}$ 위에서 기약이다. 유리수체의 (3)에 의해 $cg \in \mathbb{Z}[X]$인 자연수 $c$가 있다. $f = cg$로 두자. [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 $f$의 차수는 $d$이고, 그 최고차계수는 $c$이며, 기약 다항식의 (3)의 (iii)에 의해 $f$는 $\mathbb{Q}$ 위에서 기약이다. $(*)$에 의해 $f^{\iota}(z) = \iota(c)\,m(z) = 0$이다.

(iii) $h^{\iota}$는 $\iota(\mathbb{Q})[X]$의 $0$이 아닌 원소이고 차수가 $\deg h$이다. 대수적 원소와 최소다항식의 (3)의 (ii)에 의해 $d \le \deg h$이다.

(iv) $f^{\iota}(\iota(x)) = 0$이므로 ℂ 안의 분해체의 (2)의 (iii)에 의해 $f(x) = 0$이다. $d \ge 2$이면, $f$가 유리수인 근을 가질 때 기약 다항식의 (4)에 의해 $f$가 $\mathbb{Q}$ 위에서 기약이 아니게 되므로, $f$는 유리수인 근을 갖지 않는다. $d = 1$이면 (i)에 의해 $\iota(x) \in \iota(\mathbb{Q})$이고, $\iota$가 단사이므로(복소수체의 (2)) $x$는 유리수이다. 이때 다항식의 차수의 (1)에 의해 $f = aX + b$인 정수 $a \ne 0$, $b$가 있다. 실수 $y$가 $f(y) = 0$을 만족하면 $ay + b = 0 = ax + b$이므로 $ay = ax$이고, $a \ne 0$이므로 $y = x$이다.
:::

## 예시와 반례

:::example[√2 와 i]
$\sqrt{2}$는 $X^2 - 2$의 근이고 $i$는 $X^2 + 1$의 근입니다. 뒤의 것은 복소수체의 (5)의 $ii = -1$입니다. 둘 다 차수가 $2$입니다. $d = 1$이라면 (4)의 (i)에 의해 $\iota(\mathbb{Q})$의 원소여야 하는데, $\sqrt{2}$는 무리수이고 $i$는 허수부가 $1$이어서 $\iota(\mathbb{Q})$에 없습니다. 한편 (4)의 (iii)에 의해 차수는 $2$ 이하입니다.
:::

:::example[최고차계수가 9 인 다항식의 근 √2/3]
$x = \sqrt{2}/3$은 $9x^2 = 2$를 만족하므로 $f = 9X^2 - 2$의 근이고 대수적 수입니다. $x$가 유리수라면 $\sqrt{2} = 3x$도 유리수이므로 $x$는 무리수이고, 차수는 $2$입니다. $\iota(\mathbb{Q})$ 위의 최소다항식은 $X^2 - 2/9$를 옮긴 것입니다. 여기에 공분모 $9$를 곱한 것이 (4)의 (ii)의 $f$입니다.
:::

:::counterexample[대수적 수 1/2 은 대수적 정수가 아니다]
$\iota(1/2)$은 $2X - 1$을 옮긴 다항식의 근이므로 대수적 수입니다. 그러나 [[rational-algebraic-integers|유리수인 대수적 정수]]의 (1)에 의해 대수적 정수인 유리수는 정수뿐이므로 대수적 정수가 아닙니다. (3)의 (ii)를 거꾸로 읽을 수는 없습니다.
:::

:::counterexample[실수 계수를 허락한 조건]
정의에서 유리수 계수를 실수 계수로 바꾸면 구별이 사라집니다. 실수 $x$는 $0$이 아닌 $X - x \in \mathbb{R}[X]$의 근이기 때문입니다. 실수가 아닌 복소수 $z$도 $X^2 - 2(\operatorname{Re} z)X + |z|^2$의 근입니다. 그래서 대수적이라고 할 때는 어느 체 위에서인지가 중요합니다. 이 항목의 두 낱말은 늘 $\iota(\mathbb{Q})$ 위에서의 말입니다.
:::

## 확인 질문

:::check[차수가 3 인 대수적 수가 0 이 아닌 이차 이하의 정수 계수 다항식의 근이 될 수 있는가?]
없습니다. (4)의 (iii)에 의해, 그 수를 근으로 갖는 $0$이 아닌 유리수 계수 다항식의 차수는 모두 $3$ 이상입니다.
:::

:::check[실수 x 에 대하여 x² 이 초월수이면 x 도 초월수인가?]
그렇습니다. $x$가 대수적 수라고 해 봅시다. (2)에 의해 $f(x) = 0$이고 $0$이 아닌 $f \in \mathbb{Z}[X]$가 있습니다. $f$의 짝수 차 항과 홀수 차 항을 모으면 $f = a(X^2) + X\,b(X^2)$인 정수 계수 다항식 $a$, $b$가 있고, 둘 가운데 적어도 하나는 $0$이 아닙니다. $y = x^2$으로 두면 $a(y) = -x\,b(y)$이고 양변을 제곱하면 $a(y)^2 - y\,b(y)^2 = 0$입니다. 다항식 $a^2 - Xb^2$은 $0$이 아닙니다. $a^2$의 차수는 짝수이고 $Xb^2$의 차수는 홀수여서 서로 지워지지 않기 때문입니다. 따라서 $x^2$은 대수적 수가 됩니다.
:::
