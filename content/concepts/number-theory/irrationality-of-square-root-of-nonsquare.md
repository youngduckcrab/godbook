---
title: 제곱수가 아닌 수의 제곱근은 무리수
title_en: The Square Root of a Non-square Is Irrational
aliases: [제곱수, 완전제곱수, perfect square, irrationality of square roots, 제곱근의 무리성]
kind: theorem
field: number-theory
msc: ["11"]
level: undergrad
summary: 정수 d 가 어떤 정수의 제곱일 때 d 를 제곱수라 한다. 0 이상인 정수 d 의 제곱근 √d 가 유리수인 것은 정확히 d 가 제곱수일 때이고, 그때 √d 는 정수이다. 따라서 제곱수가 아닌 자연수의 제곱근은 무리수이다. 또 X² − d 가 ℚ 위에서 기약인 것은 정확히 d 가 제곱수가 아닐 때이고, 제곱수가 아닌 자연수 d 에 대하여 m < √d < m + 1 인 정수 m 이 정확히 하나 있다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, square-root-exists, archimedean-property, rational-and-irrational-numbers, rational-numbers-field, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, irreducible-polynomial, gauss-lemma, sqrt2-is-irrational, field-extension-examples]
proof: full
sources:
  - ref: greicius-elementary-number-theory
    loc: "Quadratic rings of integers, Quadratic extensions of ℚ 소절, prop_quad_ext_equality (1), source/s_ring_integers.ptx:35–78; Ring of integers 소절, th_alg_int_ring (1), source/s_ring_integers.ptx:244–282"
    checked: original
    note: "출처 prop_quad_ext_equality 의 (1)(35–78행)은 d 를 0, 1 이 아니고 제곱인수가 없는 정수로 두고 '0 이 아닌 모든 유리수 q 에 대하여 q²d 는 ℚ 에서 제곱이 아니다'를 진술한다. 증명은 q²d = r² 의 분모를 없애 n²d = m² 로 만든 뒤 d 의 소인수가 양변에서 홀수 번과 짝수 번 나온다는 소인수분해의 지수로 한다. q = 1 인 경우가 이 항목의 (1)의 '√d 는 유리수가 아니다'의 특수한 경우이다. 이 항목은 d 에 제곱인수가 없다는 가정을 두지 않고, 출처 th_alg_int_ring 의 (1)(244–282행) 'O ∩ ℚ = ℤ', 곧 정수 계수 모닉 다항식의 근인 유리수는 정수라는 사실을 유리근 정리(가우스 보조정리 항목의 (3))의 꼴로 써서 증명한다. 출처의 그 증명(276–280행)은 q = r/s 를 대입해 분모를 없앤 식에서 s 가 rⁿ 을 나누어 gcd(r, s) = 1 에 어긋난다고 하는 것으로, 유리근 정리의 증명과 같은 길이다."
  - ref: stein-elementary-number-theory
    loc: 5.5절 Quadratic Irrationals, Definition 5.5.1 과 그 뒤 문단 (p.111)
    checked: original
    note: "출처는 Definition 5.5.1(p.111) 바로 뒤에서 (1 + √5)/2 를 quadratic irrational 의 예로 들고 √2, √389 의 연분수를 적는다. √5, √2, √389 가 무리수라는 것은 이 항목의 (1)의 경우이다(5, 2, 389 는 연이은 두 제곱수 4 와 9, 1 과 4, 361 과 400 사이에 있다)."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 순서는 [[real-order-axioms|실수의 순서 공리]]와 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다. (K7)에 의해 정수는 실수이다. 유리수와 무리수, $\mathbb{Q}$는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고, 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이며, 거듭제곱 $m^2$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것으로 $m^2 = mm$이다. 다항식환 $\mathbb{Q}[X]$와 부정원 $X$는 [[polynomial-ring|다항식환]]의 것이고, [[rational-numbers-field|유리수체]]의 (4)에 의해 $\mathbb{Z}[X] \subseteq \mathbb{Q}[X]$이다. 기약은 [[irreducible-polynomial|기약 다항식]]의 뜻이다.

**정의.** 정수 $d$가 **제곱수**(perfect square)인 것은 정확히 $d = m^2$인 정수 $m$이 있을 때이다.

다음이 성립한다.

1. (제곱근이 유리수일 때) $d$가 $0$ 이상인 정수라 하자. $\sqrt{d}$가 유리수인 것은 정확히 $d$가 제곱수일 때이다. 이때 $\sqrt{d}$는 정수이고, $m^2 = d$이며 $0 \le m$인 정수 $m$은 $\sqrt{d}$ 하나뿐이다. 특히 제곱수가 아닌 자연수 $d$에 대하여 $\sqrt{d}$는 무리수이다.
2. ($X^2 - d$의 기약성) 정수 $d$에 대하여 $X^2 - d \in \mathbb{Q}[X]$가 $\mathbb{Q}$ 위에서 기약인 것은 정확히 $d$가 제곱수가 아닐 때이다.
3. ($\sqrt{d}$를 끼우는 정수) $d$가 제곱수가 아닌 자연수라 하자. 그러면 $d \ge 2$이고, $m < \sqrt{d} < m + 1$인 정수 $m$이 정확히 하나 있으며, 이 $m$은 자연수이다. 또 $0$ 이상인 정수 $m$에 대하여 $m < \sqrt{d} < m + 1$인 것은 정확히 $m^2 < d < (m + 1)^2$일 때이다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic of real numbers and on the order of real numbers; by (K7) integers are real numbers. Rational and irrational numbers and $\mathbb{Q}$ are as in the entry on rational and irrational numbers, the square root $\sqrt{a}$ is as in the entry on the existence of square roots, and $m^2 = mm$ is the power of a real number. The polynomial ring $\mathbb{Q}[X]$ and the indeterminate $X$ are as in the entry on polynomial rings, and $\mathbb{Z}[X] \subseteq \mathbb{Q}[X]$ by (4) of the entry on the field of rational numbers. Irreducibility is in the sense of the entry on irreducible polynomials.

**Definition.** An integer $d$ is a **perfect square** exactly when $d = m^2$ for some integer $m$.

The following hold.

1. (When the square root is rational) Let $d$ be an integer with $d \ge 0$. Then $\sqrt{d}$ is rational exactly when $d$ is a perfect square. In that case $\sqrt{d}$ is an integer, and $\sqrt{d}$ is the only integer $m$ with $m^2 = d$ and $0 \le m$. In particular, for a natural number $d$ that is not a perfect square, $\sqrt{d}$ is irrational.
2. (Irreducibility of $X^2 - d$) For an integer $d$, the polynomial $X^2 - d \in \mathbb{Q}[X]$ is irreducible over $\mathbb{Q}$ exactly when $d$ is not a perfect square.
3. (The integer below $\sqrt{d}$) Let $d$ be a natural number that is not a perfect square. Then $d \ge 2$, there is exactly one integer $m$ with $m < \sqrt{d} < m + 1$, and this $m$ is a natural number. Moreover, for an integer $m \ge 0$, we have $m < \sqrt{d} < m + 1$ exactly when $m^2 < d < (m + 1)^2$.
:::

## 직관

정수의 제곱근이 분수라면 그 분수는 사실 정수여야 한다는 것이 (1)의 핵심입니다. $\sqrt{d}$는 정수 계수의 모닉 다항식 $X^2 - d$의 근이고, 유리근 정리에 따르면 최고차계수가 $1$인 정수 계수 다항식의 유리수 근은 분모가 $1$일 수밖에 없기 때문입니다. 그래서 "$\sqrt{d}$가 유리수인가"라는 물음은 "$d$가 어떤 정수의 제곱인가"라는 정수만의 물음으로 바뀝니다.

제곱수는 $0, 1, 4, 9, 16, 25, \dots$처럼 띄엄띄엄 있고, 연이은 두 제곱수 $m^2$과 $(m + 1)^2$ 사이에는 제곱수가 없습니다. 그 사이에 있는 자연수, 예를 들어 $2, 3$이나 $5, 6, 7, 8$의 제곱근은 모두 무리수입니다. (3)은 이 그림을 그대로 적은 것입니다. $m^2 < d < (m + 1)^2$이면 $\sqrt{d}$는 정수 $m$과 $m + 1$ 사이에 있고, 등호가 없는 것은 $\sqrt{d}$가 정수가 아니기 때문입니다. $d$가 제곱수이면 (1)에 의해 $\sqrt{d}$는 정수이므로, 어떤 정수 $m$에 대해서도 $m < \sqrt{d} < m + 1$은 성립하지 않습니다.

[[sqrt2-is-irrational|√2는 무리수]]와 [[field-extension-examples|체의 확대의 예]]의 (1)이 다루는 "소수 $a$와 $a = 10$에서 $X^2 - a$가 기약"은 (1)과 (2)의 경우입니다.

## 증명

:::idea
$\sqrt{d}$가 유리수 $r$이면 $r$은 모닉 다항식 $X^2 - d$의 근이므로 유리근 정리에 의해 정수이고, $rr = d$이므로 $d$는 제곱수이다. (3)은 아르키메데스 성질의 (4)를 $\sqrt{d}$에 쓰고, $\sqrt{d}$가 정수가 아니라는 것으로 등호를 없앤다.
:::

:::hint
(2)는 차수가 $2$인 다항식의 기약성 판정(기약 다항식의 (5))으로 "$\mathbb{Q}$ 안에 근이 있는가"의 물음으로 바꾼다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)는 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 정수 사이의 부등식은 정수로 읽으나 실수로 읽으나 같다. 실수의 순서의 성질의 번호는 "순서 (7)의 (i)"처럼 앞에 "순서"를 붙여 짚는다. 정수 $k$는 $k = k/1$이므로 유리수이다. [[rational-numbers-field|유리수체]]의 (1)에 의해 $\mathbb{Q}$는 체 $\mathbb{R}$의 부분체이므로, 유리수끼리의 합과 곱은 실수로 계산한 것과 같다.

**제곱근의 유일성.** [[square-root-exists|제곱근의 존재]]의 (1)에 의해, $0 \le a$인 실수 $a$에 대하여 $ss = a$이고 $0 \le s$인 실수 $s$는 $\sqrt{a}$ 하나뿐이다. 아래에서 이것을 "제곱근의 유일성"이라 부른다.

**(1)** $d$를 $0$ 이상인 정수라 하자.

$d$가 제곱수라 하자. $d = kk$인 정수 $k$가 있다. $0 \le k$이면 $m = k$로, $k < 0$이면 $m = -k$로 둔다. 뒤의 경우 순서 (3)의 (ii)에 의해 $0 < m$이고 (K12)의 (iii)에 의해 $mm = (-k)(-k) = kk$이다. 어느 경우든 $m$은 $0 \le m$이고 $mm = d$인 정수이므로, 제곱근의 유일성에 의해 $\sqrt{d} = m$이다. 따라서 $\sqrt{d}$는 정수이고 유리수이다.

거꾸로 $\sqrt{d}$가 유리수라 하고 $r = \sqrt{d}$로 둔다. $f = X^2 - d$는 $\mathbb{Z}[X]$의 원소이고, 차수가 $2$인 모닉 다항식이다. [[evaluation-homomorphism|대입 준동형]]의 (1)에 의해 $f(r) = rr - d$이고, $rr = \sqrt{d}\sqrt{d} = d$이므로 $f(r) = 0$이다. 곧 $r$은 $f$의 유리수 근이다. [[gauss-lemma|가우스 보조정리]]의 (3)(유리근 정리)에 의해 모닉 다항식 $f$의 유리수 근은 정수이므로 $r$은 정수이다. $rr = d$이므로 $d$는 제곱수이다.

이때 $\sqrt{d}$는 정수이고, $m^2 = d$이며 $0 \le m$인 정수 $m$은 제곱근의 유일성에 의해 $\sqrt{d}$와 같다.

마지막으로 $d$가 제곱수가 아닌 자연수이면 $0 \le d$이고, 위에서 보인 것에 의해 $\sqrt{d}$는 유리수가 아니다. 곧 $\sqrt{d}$는 무리수이다.

**(2)** $d$를 정수라 하고 $f = X^2 - d$로 둔다. $f$는 $\mathbb{Q}[X]$에서 차수가 $2$이므로, [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $f$가 $\mathbb{Q}$ 위에서 기약인 것은 정확히 $f$가 $\mathbb{Q}$ 안에 근을 갖지 않을 때이다. 따라서 "$f$가 $\mathbb{Q}$ 안에 근을 갖는 것은 정확히 $d$가 제곱수일 때"를 보이면 된다.

$d = kk$인 정수 $k$가 있으면, $k \in \mathbb{Q}$이고 대입 준동형의 (1)에 의해 $f(k) = kk - d = 0$이므로 $k$는 $f$의 근이다. 거꾸로 $r \in \mathbb{Q}$가 $f$의 근이면 $rr - d = 0$이고, $f \in \mathbb{Z}[X]$가 모닉이므로 가우스 보조정리의 (3)에 의해 $r$은 정수이다. $rr = d$이므로 $d$는 제곱수이다.

**(3)** $d$를 제곱수가 아닌 자연수라 하자. $1 = 1 \cdot 1$은 제곱수이므로 $d \ne 1$이다. $d$는 자연수이므로 $1 \le d$이고, $d \ne 1$이므로 $1 < d$이며, (Z1)에 의해 $2 \le d$이다.

(1)에 의해 $\sqrt{d}$는 무리수이다. [[archimedean-property|아르키메데스 성질]]의 (4)를 실수 $t = \sqrt{d}$에 쓰면 $n - 1 \le \sqrt{d} < n$인 정수 $n$이 정확히 하나 있다. $m = n - 1$로 두면 $m$은 정수이고 $m \le \sqrt{d} < m + 1$이다. $m$은 유리수이고 $\sqrt{d}$는 무리수이므로 $m \ne \sqrt{d}$이고, 따라서 $m < \sqrt{d} < m + 1$이다.

정수 $k$가 $k < \sqrt{d} < k + 1$을 만족하면 정수 $l = k + 1$이 $l - 1 \le \sqrt{d} < l$을 만족하므로, 아르키메데스 성질의 (4)의 유일성에 의해 $l = n$이고 $k = l - 1 = n - 1 = m$이다. 따라서 그런 정수 $m$은 하나뿐이다.

$m$이 자연수임을 보이자. $0 \le 1 < d$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{1} < \sqrt{d}$이고, 같은 (2)의 $\sqrt{aa} = a$에 의해 $\sqrt{1} = \sqrt{1 \cdot 1} = 1$이다. 따라서 $1 < \sqrt{d} < m + 1$이고, 순서 (1)의 (v)와 순서 (2)의 (ii)(양변에서 $1$을 뺀다)에 의해 $0 < m$이다. (Z1)에 의해 $1 \le m$이므로 $m$은 자연수이다.

마지막으로 $m$을 $0 \le m$인 정수라 하자. $0 \le m$, $0 \le \sqrt{d}$이므로 순서 (7)의 (i)과 (iii)에 의해 $m < \sqrt{d}$인 것은 정확히 $mm < \sqrt{d}\sqrt{d} = d$일 때이다. $0 \le m < m + 1$이므로 $0 \le m + 1$이고, 같은 까닭으로 $\sqrt{d} < m + 1$인 것은 정확히 $d < (m + 1)(m + 1)$일 때이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $mm = m^2$, $(m + 1)(m + 1) = (m + 1)^2$이므로, $m < \sqrt{d} < m + 1$인 것은 정확히 $m^2 < d < (m + 1)^2$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[√28 과 √19]
$28$이 제곱수인지 보겠습니다. $28 = kk$인 정수 $k$가 있다면 (1)의 증명처럼 $0 \le k$로 잡을 수 있습니다. $0$ 이상인 정수 $k$는 $k \le 5$이거나 $6 \le k$이므로 $kk \le 25$이거나 $36 \le kk$이고, 어느 쪽도 $28$이 아닙니다. 따라서 $28$은 제곱수가 아니고, (1)에 의해 $\sqrt{28}$은 무리수입니다. $5^2 = 25 < 28 < 36 = 6^2$이므로 (3)의 정수는 $m = 5$이고 $5 < \sqrt{28} < 6$입니다.

$28 = 4 \cdot 7$처럼 $28$은 제곱인수 $4$를 갖지만, 이 항목은 그런 가정을 두지 않습니다. [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{28} = \sqrt{4}\sqrt{7} = 2\sqrt{7}$입니다.

같은 방법으로 $4^2 = 16 < 19 < 25 = 5^2$이므로 $19$는 제곱수가 아니고, $\sqrt{19}$는 무리수이며 $4 < \sqrt{19} < 5$입니다. (2)에 의해 $X^2 - 19$는 $\mathbb{Q}$ 위에서 기약입니다.
:::

:::example[X² − 49 는 기약이 아니다]
$49 = 7 \cdot 7$은 제곱수이므로 (2)에 의해 $X^2 - 49$는 $\mathbb{Q}$ 위에서 기약이 아닙니다. 실제로 $X^2 - 49 = (X - 7)(X + 7)$이고, (1)에 의해 $\sqrt{49} = 7$은 정수입니다.
:::

:::counterexample[정수가 아닌 유리수 9/4]
(1)은 정수 $d$에 대한 것입니다. 유리수 $\dfrac{9}{4}$는 정수가 아니므로 제곱수가 아니지만, $\dfrac{3}{2} \cdot \dfrac{3}{2} = \dfrac{9}{4}$이고 $0 \le \dfrac{3}{2}$이므로 제곱근의 유일성에 의해 $\sqrt{\dfrac{9}{4}} = \dfrac{3}{2}$이고 이것은 유리수입니다. 정수가 아닌 $0$ 이상의 유리수에서는 "제곱수가 아니면 제곱근이 무리수"가 그대로 옮겨지지 않습니다.
:::

## 확인 질문

:::check[$\sqrt{50}$은 유리수인가? (3)의 정수 $m$은?]
$7^2 = 49 < 50 < 64 = 8^2$입니다. $0$ 이상인 정수 $k$는 $k \le 7$이거나 $8 \le k$이므로 $kk \le 49$이거나 $64 \le kk$이고, 따라서 $50$은 제곱수가 아닙니다. (1)에 의해 $\sqrt{50}$은 무리수이고, (3)의 정수는 $m = 7$입니다. 곧 $7 < \sqrt{50} < 8$입니다.
:::

:::check[$d = 0$일 때 (1)과 (2)는 어떻게 되는가?]
$0 = 0 \cdot 0$이므로 $0$은 제곱수입니다. (1)에 의해 $\sqrt{0}$은 정수이고, 실제로 $\sqrt{0} = 0$입니다. (2)에 의해 $X^2 - 0 = X^2$은 $\mathbb{Q}$ 위에서 기약이 아니고, 실제로 $X^2 = X \cdot X$는 차수가 $1$인 두 다항식의 곱입니다. (3)은 자연수 $d$에 대한 것이므로 $d = 0$에는 쓰지 않습니다.
:::
