---
title: 변수가 셋 이하인 이차형식이 나타내는 유리수
title_en: Rational Numbers Represented by Quadratic Forms in at Most Three Variables
aliases: [유리수를 나타내는지의 판정, 이차형식이 나타내는 유리수, rational numbers represented by a quadratic form, representation of rationals by ternary forms]
kind: theorem
field: number-theory
msc: ["11E12", "11E25"]
level: undergrad
summary: 유리수 계수의 비퇴화 이차형식이 유리수 e 를 나타내는지를 변수의 개수마다 유한 번의 계산으로 판정한다. 두 변수에서는 힐베르트 기호의 등식을 확인하고 한 곳은 빼도 된다. 세 변수에서는 이차형식이 비등방인 소수만 보면 되고, 그런 소수는 e 와 관계없이 정해진다. 계수의 부호가 모두 같은 세 변수의 이차형식은 부호가 맞는 유리수 가운데 나타내지 못하는 것이 늘 있다.
proof: full
requires: [prime-number, rational-numbers-field, legendre-symbol, legendre-symbol-of-minus-one, exponent-of-a-prime-in-a-rational-number, p-adic-numbers, squares-in-p-adic-numbers, squares-in-2-adic-numbers, diagonalization-of-quadratic-forms, isotropic-quadratic-form, real-quadratic-forms-up-to-equivalence, hilbert-symbol, hilbert-symbol-for-odd-primes, product-formula-and-quadratic-reciprocity, values-of-binary-forms-over-p-adic-numbers, hasse-invariant, isotropy-over-p-adic-numbers-by-invariants, locally-isotropic-everywhere, hasse-minkowski-theorem, meyer-theorem]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "6.1절 The local-global-principle of Minkowski and Hasse, Theorem 6.2 의 증명의 n = 1 인 부분, p.75"
    checked: original
    note: "출처는 이차공간이 모든 곳에서 a 를 나타내면 전역에서도 나타낸다는 것을 −a 를 덧붙여 증명한다. 이 항목은 이것을 앞 항목의 정리로 인용하고, 변수의 개수마다 각 곳의 조건을 하세 불변량으로 바꾸어 적는다."
  - ref: hasse-principle-blueprint
    loc: "Quadratic Forms over ℚ_p 절, Lemma represents_iff_rk_2, blueprint/src/quadratic_forms.tex:303–308"
    checked: original
    note: "(2)의 (i)에서 곳마다 확인하는 등식이다. 출처는 p진수체와 실수체에서 두 변수의 이차형식 f 가 a 를 나타내는 것이 (a, −d(f)) = ε(f) 일 때와 같다고 진술한다."
  - ref: hasse-principle-blueprint
    loc: "Quadratic Forms over ℚ_p 절, Lemma represents_zero_iff_rk_3, blueprint/src/quadratic_forms.tex:284–289"
    checked: original
    note: "(3)의 (ii)의 판정에 쓰는 등방의 조건이다."
  - ref: clark-euclidean-adc-forms
    loc: "4.3절의 끝, Proposition 26 과 증명, p.19–20"
    checked: original
    note: "출처는 네 변수 이상의 비퇴화 이차형식이 유리수체 위에서 실수의 조건만으로 정해지는 값을 모두 나타낸다고 적고 이것을 sign-universal 이라 부른다. (3)의 (iii)은 계수의 부호가 모두 같은 세 변수에서는 그렇지 않다는 것이고, 반례 '네 변수에서는 비등방인 소수가 있어도 막히지 않는 [1, 1, 1, 1]' 이 두 경우를 견준다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "represents_two_of_local_symbol, HasseMinkowski/RankFour.lean:194–232; represents_zero_iff_of_rank_three_diag, HasseMinkowski/RankCriteria.lean:222–239"
    checked: original
    note: "앞의 것은 모든 곳에서 힐베르트 기호의 등식이 성립하면 두 변수의 대각형이 유리수에서 그 수를 나타낸다는 것으로, (2)의 (i)의 한 방향이다. 뒤의 것은 (3)의 (ii)의 판정에 쓰는 등방의 조건이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "9.2절 Spinor norm, spinor genus, and strong approximation, Lemma 9.22 의 증명의 dim(V) = 3 인 부분, p.128"
    checked: original
    note: "세 차원의 이차공간이 비등방인 유한 개의 곳에서 −b 가 (행렬식을 1 로 맞춘 뒤) 제곱이 아니게 유리수 b 를 잡으면 b 를 전역에서 나타낸다는 논법을 쓴다. (3)의 (i)의 조건과 같은 생각이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 $1$, $2$, $3$ 가운데 하나이고 $a_1, \dots, a_n$과 $e$는 $0$이 아닌 [[rational-numbers-field|유리수]]이다. $q = \mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 대각형이고 $d = a_1 \cdots a_n$이다. $\mathbb{Q}$나 "모든 곳", 곧 $\mathbb{R}$와 모든 [[prime-number|소수]] $p$의 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$에서 $e$를 나타낸다는 말은 [[locally-isotropic-everywhere|모든 곳에서 국소 등방인 이차형식]]의 것이다. $K$가 $\mathbb{R}$이나 $\mathbb{Q}_p$일 때 $(a, b)_K$는 [[hilbert-symbol|힐베르트 기호]], $\mathsf{s}_K(q)$는 [[hasse-invariant|이차형식의 하세 불변량]]이고, $K = \mathbb{Q}_p$이면 $(a, b)_p$, $\mathsf{s}_p(q)$로 쓴다. 유리수에서 $p$의 지수는 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 것이다. 다음이 성립한다.

1. (한 변수) $n = 1$이면, $q$가 $\mathbb{Q}$에서 $e$를 나타내는 것은 정확히 $ed > 0$이고 모든 소수 $p$에 대하여 $ed$에서 $p$의 지수가 짝수일 때이다.
2. (두 변수) $n = 2$라 하자.
   - (i) $q$가 $\mathbb{Q}$에서 $e$를 나타내는 것은 정확히 모든 곳의 $K$에서
     $$
     (e, -d)_K = \mathsf{s}_K(q)
     $$
     일 때이다.
   - (ii) $p$가 홀수인 소수이고 $a_1$, $a_2$, $e$에서 $p$의 지수가 모두 $0$이면 $K = \mathbb{Q}_p$에서 (i)의 등식이 성립한다. 따라서 (i)에서 살필 곳은 $\mathbb{R}$, $\mathbb{Q}_2$와, $a_1$, $a_2$, $e$ 가운데 $p$의 지수가 $0$이 아닌 것이 있는 유한 개의 소수 $p$의 $\mathbb{Q}_p$뿐이다.
   - (iii) 모든 곳 가운데 하나를 $K_0$이라 하자. $K_0$을 뺀 나머지 모든 $K$에서 (i)의 등식이 성립하면 $K_0$에서도 성립하고, 따라서 $q$는 $\mathbb{Q}$에서 $e$를 나타낸다.
3. (세 변수) $n = 3$이라 하자.
   - (i) $q$가 $\mathbb{Q}$에서 $e$를 나타내는 것은 정확히 다음 두 조건이 모두 성립할 때이다.
     - (가) $a_1$, $a_2$, $a_3$ 가운데 $e$와 부호가 같은 것이 있다.
     - (나) $q$가 $\mathbb{Q}_p$에서 비등방인 모든 소수 $p$에 대하여, $-ed$는 $\mathbb{Q}_p$의 제곱이 아니다.
   - (ii) $q$가 $\mathbb{Q}_p$에서 비등방인 소수 $p$는 $2$이거나, $a_1$, $a_2$, $a_3$ 가운데 $p$의 지수가 $0$이 아닌 것이 있는 소수이다. 이 유한 개의 소수 $p$ 가운데 $(-1, -d)_p \ne \mathsf{s}_p(q)$인 것이 $q$가 비등방인 소수 전부이고, 이것은 $e$에 따라 달라지지 않는다.
   - (iii) $a_1$, $a_2$, $a_3$의 부호가 모두 같으면 $q$가 $\mathbb{Q}_p$에서 비등방인 소수 $p$가 있다. 그런 $p$에 대하여 유리수 $(8p - 1)d$는 $a_1$, $a_2$, $a_3$과 부호가 같지만, $q$는 $\mathbb{Q}$에서 이 수를 나타내지 않는다.
:::

:::english
Let $n$ be $1$, $2$ or $3$, and let $a_1, \dots, a_n$ and $e$ be nonzero rational numbers. Let $q = \mathsf{q}[a_1, \dots, a_n]$ and $d = a_1 \cdots a_n$. "All places" means $\mathbb{R}$ and $\mathbb{Q}_p$ for all prime numbers $p$. For $K = \mathbb{R}$ or $K = \mathbb{Q}_p$, let $(a, b)_K$ be the Hilbert symbol and $\mathsf{s}_K(q)$ the Hasse invariant; for $K = \mathbb{Q}_p$ we write $(a, b)_p$ and $\mathsf{s}_p(q)$. The following hold.

1. (One variable) If $n = 1$, then $q$ represents $e$ over $\mathbb{Q}$ exactly when $ed > 0$ and the exponent of $p$ in $ed$ is even for every prime number $p$.
2. (Two variables) Let $n = 2$.
   - (i) $q$ represents $e$ over $\mathbb{Q}$ exactly when $(e, -d)_K = \mathsf{s}_K(q)$ at every place $K$.
   - (ii) If $p$ is an odd prime number and the exponents of $p$ in $a_1$, $a_2$, $e$ are all $0$, then the equality in (i) holds for $K = \mathbb{Q}_p$. Hence in (i) one only has to examine $\mathbb{R}$, $\mathbb{Q}_2$, and $\mathbb{Q}_p$ for the finitely many prime numbers $p$ whose exponent in one of $a_1$, $a_2$, $e$ is not $0$.
   - (iii) Let $K_0$ be one of the places. If the equality in (i) holds at every place $K$ other than $K_0$, then it also holds at $K_0$, and hence $q$ represents $e$ over $\mathbb{Q}$.
3. (Three variables) Let $n = 3$.
   - (i) $q$ represents $e$ over $\mathbb{Q}$ exactly when the following two conditions both hold.
     - (a) One of $a_1$, $a_2$, $a_3$ has the same sign as $e$.
     - (b) For every prime number $p$ such that $q$ is anisotropic over $\mathbb{Q}_p$, $-ed$ is not a square in $\mathbb{Q}_p$.
   - (ii) A prime number $p$ such that $q$ is anisotropic over $\mathbb{Q}_p$ is $2$ or a prime number whose exponent in one of $a_1$, $a_2$, $a_3$ is not $0$. Among these finitely many prime numbers $p$, the ones with $(-1, -d)_p \ne \mathsf{s}_p(q)$ are precisely the prime numbers at which $q$ is anisotropic, and they do not depend on $e$.
   - (iii) If $a_1$, $a_2$, $a_3$ all have the same sign, then there is a prime number $p$ such that $q$ is anisotropic over $\mathbb{Q}_p$. For such $p$, the rational number $(8p - 1)d$ has the same sign as $a_1$, $a_2$, $a_3$, but $q$ does not represent it over $\mathbb{Q}$.
:::

## 직관

하세–민코프스키 정리에 따르면 유리수 $e$를 나타내는지는 모든 곳에서 따로 확인하면 됩니다. 그런데 "모든 곳"에는 소수가 끝없이 들어 있습니다. 이 항목은 실제로 손을 대야 하는 곳이 어디인지를 변수의 개수마다 적습니다.

변수가 늘수록 확인할 것이 줄어듭니다. 한 변수에서는 $ed$가 제곱인지를 소수마다 보아야 합니다. 두 변수에서는 계수와 $e$에 나타나는 소수, 그리고 $2$에서 부호 두 개를 비교합니다. 세 변수에서는 $e$를 소인수분해할 필요도 없습니다. 이차형식 $q$만 보고 문제가 될 소수를 먼저 찾아 두고, $e$가 주어지면 $e$의 부호와, 그 소수에서 $-ed$가 제곱인지만 봅니다. 네 변수부터는 [[meyer-theorem|마이어의 정리]]의 (3)에 따라 부호만 보면 됩니다.

두 변수에서 한 곳을 빼도 되는 것은 곱 공식 때문입니다. 등식이 깨지는 곳의 개수는 늘 짝수이므로 한 곳에서만 깨지는 일은 없습니다. 보통 계산이 가장 번거로운 $\mathbb{Q}_2$를 뺍니다.

(3)의 (iii)은 세 변수와 네 변수의 차이를 보여 줍니다. 계수가 모두 양수인 네 변수의 이차형식은 양의 유리수를 모두 나타냅니다. 세 변수로는 그럴 수 없습니다. 실수에서 비등방이면 어떤 소수에서도 비등방이어야 하고, 그 소수가 한 종류의 유리수를 막습니다.

## 증명

:::idea
하세–민코프스키 정리의 (2)로 각 곳의 문제로 바꾼다. 두 변수에서는 각 곳의 조건이 힐베르트 기호의 등식이고, 양쪽 기호의 곱에 곱 공식을 쓴다. 세 변수에서는 등방인 곳에서 조건이 저절로 성립한다.
:::

:::hint
(2)의 (iii)에서 등식 $(e, -d)_K = \mathsf{s}_K(q)$를 두 기호의 곱이 $1$이라는 말로 바꾸어 보세요.
:::

:::hint
(3)의 (iii)에서, 계수의 부호가 모두 같은데 모든 $\mathbb{Q}_p$에서 등방이라면 [[hasse-minkowski-theorem|하세–민코프스키 정리]]의 (4)의 (i)이 무엇을 말하나요?
:::

:::proof
“하세–민코프스키 정리의 (2)”는 [[hasse-minkowski-theorem|하세–민코프스키 정리]]의 번호이고, "등방 판정의 ($n$)"은 [[isotropy-over-p-adic-numbers-by-invariants|불변량으로 판정하는 p진수 위의 등방]]의 번호이다. $a_1, \dots, a_n$이 $0$이 아니므로 $q$는 비퇴화이고 $d$는 $q$의 대칭행렬의 행렬식이다(이차형식의 대각화의 (1)). $K$가 $\mathbb{R}$이나 $\mathbb{Q}_p$일 때 $q$를 $K$로 옮긴 것은 계수를 $K$에서 읽은 대각형이고, 이차형식의 하세 불변량의 (5)의 (i)에 의해 $\mathsf{s}_K(q) = \mathsf{s}_K(a_1, \dots, a_n)$이다.

**(1)의 증명.** $q = \mathsf{q}[d]$이다. [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 (5)의 (ii)에 의해 $q$가 $e$를 나타내는 것은 정확히 $e = ds^2$인 유리수 $s \ne 0$이 있을 때이다. $e = ds^2$이면 $ed = (ds)^2$이고, $ed = t^2$인 유리수 $t$가 있으면 $e = d(t/d)^2$이고 $t \ne 0$이다. 따라서 조건은 $ed$가 유리수의 제곱이라는 것과 같다. $ed \ne 0$이므로 $ed$가 유리수의 제곱이면 $ed > 0$이고, $ed > 0$일 때 유리수의 제곱인 것은 유리수에서 소수의 지수의 (6)의 (ii)에 의해 정확히 모든 소수의 지수가 짝수일 때이다.

**(2)의 증명.** (i) 하세–민코프스키 정리의 (2)에 의해 $q$가 $\mathbb{Q}$에서 $e$를 나타내는 것은 정확히 모든 곳에서 $e$를 나타낼 때이다. $K$가 $\mathbb{R}$이나 $\mathbb{Q}_p$이면 [[values-of-binary-forms-over-p-adic-numbers|p진수 위의 두 변수 이차형식이 나타내는 값]]의 (1)에 의해, $K$에서 $e$를 나타내는 것은 정확히 $(e, -a_1a_2)_K = (a_1, a_2)_K$일 때이다. $a_1a_2 = d$이고 $(a_1, a_2)_K = \mathsf{s}_K(q)$이다.

(ii) $-d = -a_1a_2$에서 $p$의 지수는 유리수에서 소수의 지수의 (1)의 (ii)와 (3)의 (i)에 의해 $0$이다. [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (4)에 의해 $(e, -d)_p = 1$이고 $(a_1, a_2)_p = 1$이다. $0$이 아닌 유리수에서 지수가 $0$이 아닌 소수는 분자나 분모를 나누는 소수뿐이므로 유한 개이다.

(iii) $K$가 $\mathbb{R}$이나 $\mathbb{Q}_p$일 때 $h_K = (e, -d)_K\,(a_1, a_2)_K$라 하자. 두 기호는 $1$이거나 $-1$이므로 (i)의 등식은 $h_K = 1$과 같다. $h_K$는 두 짝 $(e, -d)$, $(a_1, a_2)$에 대한 [[product-formula-and-quadratic-reciprocity|곱 공식과 이차 상호법칙]]의 $h_K$이다. $K_0$을 뺀 나머지 모든 $K$에서 $h_K = 1$이므로 그 항목의 (2)에 의해 $h_{K_0} = 1$이다. 이제 모든 곳에서 등식이 성립하고, (i)에 의해 $q$는 $\mathbb{Q}$에서 $e$를 나타낸다.

**(3)의 증명.** (i) 하세–민코프스키 정리의 (2)에 의해, $\mathbb{R}$와 모든 $\mathbb{Q}_p$에서 $e$를 나타낸다는 것이 (가), (나)와 같음을 보이면 된다. [[real-quadratic-forms-up-to-equivalence|실수체 위의 이차형식의 분류]]의 (1)과 (5)에 의해 $\mathbb{R}$에서 $e$를 나타내는 것은 (가)와 같다. $p$가 소수라 하자. 등방 판정의 (3)의 (iii)에 의해 $\mathbb{Q}_p$에서 $e$를 나타내는 것은 정확히 $-ed$가 $\mathbb{Q}_p$의 제곱이 아니거나 $(-1, -d)_p = \mathsf{s}_p(q)$일 때이고, 등방 판정의 (1)의 (iii)에 의해 뒤의 조건은 $q$가 $\mathbb{Q}_p$에서 등방이라는 것이다. 따라서 $\mathbb{Q}_p$에서 $e$를 나타내지 않는 것은 정확히 $q$가 $\mathbb{Q}_p$에서 비등방이고 $-ed$가 $\mathbb{Q}_p$의 제곱일 때이다. 모든 $p$에서 이런 일이 없다는 것이 (나)이다.

(ii) $p$가 홀수이고 $a_1$, $a_2$, $a_3$에서 $p$의 지수가 모두 $0$이라 하자. $-1$과 $-d$에서도 $p$의 지수가 $0$이므로 홀수인 소수의 힐베르트 기호의 (4)에 의해 $(-1, -d)_p = 1$이고, 이차형식의 하세 불변량의 (5)의 (ii)에 의해 $\mathsf{s}_p(q) = 1$이다. 등방 판정의 (1)의 (iii)에 의해 $q$는 $\mathbb{Q}_p$에서 등방이다. 남은 소수는 유한 개이고, 그 소수에서 비등방인지는 같은 판정이 정한다. 이 판정에 $e$는 나타나지 않는다.

(iii) 세 계수의 부호가 모두 같으므로 실수체 위의 이차형식의 분류의 (6)에 의해 $q$는 $\mathbb{R}$에서 비등방이다. 모든 소수 $p$의 $\mathbb{Q}_p$에서 $q$가 등방이라면, 하세–민코프스키 정리의 (4)의 (i)을 $K_0 = \mathbb{R}$에 써서 $q$가 $\mathbb{R}$에서 등방이 되어 모순이다. 따라서 $q$가 $\mathbb{Q}_p$에서 비등방인 소수 $p$가 있다.

그런 $p$에 대하여 $e = (8p - 1)d$라 하자. $d$는 부호가 같은 세 수의 곱이므로 $a_1$과 부호가 같고, $8p - 1 > 0$이므로 $e$도 그렇다. $-ed = (1 - 8p)d^2$이다. $p$가 홀수이면 $1 - 8p \equiv 1 \pmod p$이므로 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (1)의 (ii)에 의해 $1 - 8p$는 $\mathbb{Q}_p$의 제곱이다. $p = 2$이면 $1 - 8p = -15 \equiv 1 \pmod 8$이므로 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)에 의해 $\mathbb{Q}_2$의 제곱이다. 어느 쪽이든 $-ed$는 $\mathbb{Q}_p$의 제곱이고, (i)의 (나)가 성립하지 않으므로 $q$는 $\mathbb{Q}$에서 $e$를 나타내지 않는다.
:::

## 예시와 반례

:::example[x² + 14y² 이 나타내는 유리수: 2 와 3]
$q = \mathsf{q}[1, 14]$이면 $d = 14$이고, 첫 계수가 $1$이므로 모든 곳에서 $\mathsf{s}_K(q) = (1, 14)_K = 1$입니다.

$e = 2$를 봅시다. (2)의 (ii)에 의해 살필 곳은 $\mathbb{R}$, $\mathbb{Q}_2$, $\mathbb{Q}_7$입니다. $2 > 0$이므로 $(2, -14)_{\mathbb{R}} = 1$이고, $2 \equiv 3^2 \pmod 7$이라 $2$가 $\mathbb{Q}_7$의 제곱이므로 $(2, -14)_7 = 1$입니다. (iii)에 의해 $\mathbb{Q}_2$는 확인하지 않아도 됩니다. $q$는 $2$를 나타내고, 실제로 $\left(\frac{2}{3}\right)^2 + 14\left(\frac{1}{3}\right)^2 = \frac{18}{9} = 2$입니다.

$e = 3$이면 $\mathbb{Q}_7$에서 막힙니다. $(3, -14)_7$은 홀수인 소수의 힐베르트 기호의 (3)의 (ii)에 의해 [[legendre-symbol|르장드르 기호]] $\left(\frac{3}{7}\right) = -1$과 같습니다. 그래서 $x^2 + 14y^2 = 3$에는 유리수해가 없습니다.
:::

:::example[x² + y² + 3z² 이 나타내지 못하는 양의 유리수]
$q = \mathsf{q}[1, 1, 3]$이면 $d = 3$이고 모든 $p$에서 $\mathsf{s}_p(q) = 1$입니다. (3)의 (ii)에 의해 비등방일 수 있는 소수는 $2$와 $3$입니다. $-3 \equiv 1 \pmod 4$이므로 $(-1, -3)_2 = 1$이고, $(-1, -3)_3 = \left(\frac{-1}{3}\right) = -1$입니다([[legendre-symbol-of-minus-one|−1의 르장드르 기호]]). 비등방인 소수는 $3$ 하나입니다.

그래서 양의 유리수 $e$를 나타내지 못하는 것은 정확히 $-3e$가 $\mathbb{Q}_3$의 제곱일 때입니다. $e$가 자연수이면, $e$에서 $3$의 지수가 홀수이고 그 거듭제곱을 뗀 나머지가 법 $3$으로 $2$일 때입니다. $20$ 이하에서는 $6$과 $15$입니다. (iii)이 $p = 3$에서 주는 수는 $23 \cdot 3 = 69$이고, $23 \equiv 2 \pmod 3$이므로 역시 이런 수입니다.
:::

:::counterexample[계수의 소수만 살핀 x² + y² = 21]
세 변수의 (3)의 (ii)와 달리, 두 변수에서는 $e$의 소수도 살펴야 합니다. $q = \mathsf{q}[1, 1]$의 계수에는 $2$ 말고 살필 소수가 없습니다. $e = 21$이면 $(21, -1)_{\mathbb{R}} = 1$이고 $21 \equiv 1 \pmod 4$이므로 $(21, -1)_2 = 1$입니다. 그런데 $(21, -1)_3 = \left(\frac{-1}{3}\right) = -1$이고 $(21, -1)_7 = \left(\frac{-1}{7}\right) = -1$입니다. $x^2 + y^2 = 21$에는 유리수해가 없습니다. 두 소수에서 함께 깨지는 것은 (iii)과 맞습니다.
:::

:::counterexample[네 변수에서는 비등방인 소수가 있어도 막히지 않는 [1, 1, 1, 1]]
(3)의 (iii)을 네 변수로 옮길 수 없습니다. $\mathsf{q}[1, 1, 1, 1]$은 $\mathbb{R}$와 $\mathbb{Q}_2$에서 비등방입니다. 그러나 마이어의 정리의 (3)에 의해 양의 유리수를 모두 나타냅니다. $\mathbb{Q}_2$ 위의 네 변수의 비퇴화 이차형식은 비등방이어도 $0$이 아닌 $2$진수를 모두 나타내기 때문입니다.
:::

## 확인 질문

:::check[$\mathsf{q}[1, 1, -3]$은 어떤 유리수를 나타냅니까?]
$d = -3$이고 모든 $p$에서 $\mathsf{s}_p(q) = 1$입니다. $(-1, 3)_2 = -1$이고 $(-1, 3)_3 = -1$이므로 $2$와 $3$에서 비등방입니다. 계수에 양수와 음수가 모두 있으므로 (가)는 늘 성립합니다. 따라서 $e$를 나타내는 것은 정확히 $-ed = 3e$가 $\mathbb{Q}_2$의 제곱도 $\mathbb{Q}_3$의 제곱도 아닐 때입니다. 예를 들어 $e = 3$이면 $9$가 제곱이므로 나타내지 못합니다.
:::

:::check[계수에 $0$이 있으면 어떻게 합니까?]
$0$인 계수를 지웁니다. $0$인 계수가 붙은 좌표는 값에 영향을 주지 않으므로 나타내는 수가 같습니다. 남은 계수의 개수로 (1), (2), (3)이나 마이어의 정리의 (3)을 씁니다. 계수가 모두 $0$이면 값이 $0$뿐이어서 아무 $e$도 나타내지 않습니다.
:::
