---
title: 법 n의 정수에 제곱근을 붙인 환
title_en: Quadratic Extension Ring of the Integers Modulo n
aliases: [법 n의 이차 확대환, 이차 확대환, 원소가 q²개인 체, quadratic extension ring, integers modulo n with a square root adjoined]
kind: theorem
field: number-theory
msc: ["11T30", "13B25", "11Y11"]
level: undergrad
summary: 정수 n ≥ 2와 정수 D에 대하여 ℤₙ[X]를 X² − [D]로 나눈 몫환 R_{n,D}를 정하고, X가 정하는 원소를 ξ라 한다. 이 환의 원소는 정수 u, v로 u + vξ 꼴로 쓰이고 모두 n²개이며, ξ² = D이다. n이 홀수인 소수 q이고 D가 법 q의 이차비잉여이면 이 환은 원소가 q²개인 체이고, q제곱은 u + vξ를 켤레 u − vξ로 보낸다.
requires: [divisibility, prime-number, greatest-common-divisor, congruence-modulo-n, congruence-arithmetic, inverse-modulo-n, residues-modulo-n, number-of-elements-is-unique, subset-of-finite-set, injective-surjective-bijective, double-counting, euclids-lemma, fermats-little-theorem, quadratic-residue, legendre-symbol, ring, ring-examples, ring-basic-properties, integers-modulo-n, field, integral-domain, ideal, quotient-ring, ring-homomorphism, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, division-algorithm-for-polynomials, characteristic-of-a-ring, frobenius-map]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "4.5절 Finding Square Roots, 환 R = (Z/pZ)[x]/(x² − a) 의 정의와 곱셈식, pp.87–88; SAGE Example 4.5.3, p.88"
    checked: original
    note: "출처는 소수 p 와 0 이 아닌 이차잉여 a 에서 환 R = (Z/pZ)[x]/(x² − a) 의 원소를 u + vα 로 쓰고 곱셈식 (u + vα)(z + wα) = (uz + awv) + (uw + vz)α 를 적는다. (2)의 곱셈식과 같다. 이 사이트는 법 n 이 소수가 아니어도 되고 D 가 어떤 정수여도 되게 하며, u, v 를 정수로 두고 법 n 의 합동으로 같음을 말한다. 출처의 쓰임은 a 가 이차잉여일 때 R 이 (Z/pZ) × (Z/pZ) 와 동형이라는 것으로 제곱근을 찾는 것이다."
  - ref: mathlib4-primality
    loc: "Mathlib/NumberTheory/LucasLehmer.lean, X LucasLehmer.lean:230–237, one_add_α_pow_q :410–419, card_eq :476–479, card_units_lt :481–485"
    checked: original
    note: "출처는 D = 3 인 경우를 ZMod q × ZMod q 위에 곱셈을 직접 정한 환 X q 로 만들고, 몫환 (ℤ/qℤ)[x]/(x² − 3) 으로 정의하면 좋겠지만 수고가 더 든다고 적는다. 이 사이트는 그 몫환으로 정의한다. 원소의 개수가 q² 이고 가역원이 q² 개보다 적다는 것이 (1)과 (4)에 있다. 3 이 이차비잉여일 때 (1 + α)^q = 1 − α 라는 보조정리는 (5)를 u = v = 1, D = 3 에 쓴 것이다."
  - ref: baker-sesquicentennial-of-m127
    loc: "Proof of Theorem 1, p.4"
    checked: original
    note: "출처는 F_q 의 이차 확대 K 에서 켤레가 프로베니우스 사상 α ↦ α^q 와 같다는 것을 K/F_q 의 갈루아 군의 원소가 둘이라는 것에서 얻는다. (6)의 z^q = z̄ 에 해당한다. 이 사이트는 갈루아 군 없이 오일러 판정법으로 ξ^q = −ξ 를 계산한다."
  - ref: oi-wiki-primality-and-factoring
    loc: "二次剩余, Cipolla 算法 소절, 计算方法 상자 quad-residue.md:351–363, 引理 1 과 引理 2 quad-residue.md:375–397"
    checked: original
    note: "출처는 F_p[x]/(x² − g) 의 원소를 a_0 + a_1x 로 쓰고 (2)와 같은 덧셈식과 곱셈식을 적는다. 引理 1 은 g 가 이차비잉여일 때 x^p ≡ −x 라는 것으로 (5)의 증명의 첫 계산과 같고, 引理 2 는 이항정리로 (a + b)^p ≡ a^p + b^p 를 보인다. 이 사이트는 뒤의 것을 프로베니우스 사상의 항목으로 인용한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n \ge 2$와 $D$가 정수라 하자. 환 $\mathbb{Z}_n$과 동치류 $[a]$는 [[integers-modulo-n|법 n의 정수]]와 [[ring-examples|환의 예]]의 (3)의 것이고, 다항식환 $\mathbb{Z}_n[X]$와 부정원 $X$는 [[polynomial-ring|다항식환]]의 것이다. $X^2 - [D]$가 정하는 [[ideal|주 아이디얼]]을 $I$라 하고, [[quotient-ring|몫환]]
$$
R_{n,D} = \mathbb{Z}_n[X]/I, \qquad \xi = X + I
$$
로 정한다. $\xi$는 $n$과 $D$에 따라 정해지며, 어느 $R_{n,D}$의 원소인지는 그때마다 밝힌다.

**정수를 읽는 약속.** $R_{n,D}$의 원소가 와야 할 자리에 정수 $a$를 쓰면 그것은 $[a]$를 상수 다항식으로 읽은 것의 잉여류 $[a] + I$를 뜻한다. 특히 $0$과 $1$은 $R_{n,D}$의 $0$과 단위원이다. 정수끼리의 합, 차, 곱과 $0$ 이상인 지수의 거듭제곱은 정수로 계산한 뒤 옮긴 것과 $R_{n,D}$에서 계산한 것이 같다.

아래에서 $u$, $v$, $u'$, $v'$, $a$, $b$는 정수이고 $z$, $w$는 $R_{n,D}$의 원소이다.

1. (원소) $R_{n,D}$는 단위원을 갖는 가환환이다. 모든 원소는 $u + v\xi$ 꼴이고, $u + v\xi = u' + v'\xi$인 것은 정확히 $u \equiv u'$이고 $v \equiv v' \pmod n$일 때이다. 특히 $R_{n,D}$에서 $a = b$인 것은 정확히 $a \equiv b \pmod n$일 때이다. $R_{n,D}$의 원소는 정확히 $n^2$개이다.
2. (계산) $\xi^2 = D$이고
   $$
   \begin{aligned}
   &(u + v\xi) + (u' + v'\xi) \\
   &\quad = (u + u') + (v + v')\xi, \\
   &(u + v\xi)(u' + v'\xi) \\
   &\quad = (uu' + Dvv') \\
   &\qquad + (uv' + vu')\xi
   \end{aligned}
   $$
   이다.
3. (켤레) $z = u + v\xi$에 $\bar{z} = u - v\xi$를 대응시키는 함수 $R_{n,D} \to R_{n,D}$가 정해진다. $\bar{z}$를 $z$의 **켤레**(conjugate)라 한다. $\overline{z + w} = \bar{z} + \bar{w}$, $\overline{zw} = \bar{z}\,\bar{w}$, $\bar{1} = 1$, $\bar{\bar{z}} = z$이고
   $$z\bar{z} = u^2 - Dv^2$$
   이다. $z$가 가역원인 것은 정확히 $\gcd(u^2 - Dv^2, n) = 1$일 때이다.
4. (가역원의 개수) [[field|가역원]]의 군 $R_{n,D}^{\times}$는 유한군이고 $|R_{n,D}^{\times}| \le n^2 - 1$이다.

(5)와 (6)에서 $n = q$는 홀수인 [[prime-number|소수]]이고, $\left(\frac{D}{q}\right)$는 [[legendre-symbol|르장드르 기호]]이다.

5. ($q$제곱) $R_{q,D}$에서 $(u + v\xi)^q = u + \left(\frac{D}{q}\right) v\xi$이다.
6. (원소가 $q^2$개인 체) $R_{q,D}$가 체인 것은 정확히 $D$가 법 $q$의 [[quadratic-residue|이차비잉여]]일 때이다. 이때 다음이 성립한다.
   - (i) 모든 $z$에서 $z^q = \bar{z}$이고 $z^{q+1} = z\bar{z}$이다.
   - (ii) $b^2 \equiv a \pmod q$이고 $z^2 = a$이면 $z = b$이거나 $z = -b$이다.
:::

:::english
Let $n \ge 2$ and $D$ be integers. The ring $\mathbb{Z}_n$ and the classes $[a]$ are those of the entries on the integers modulo $n$ and on examples of rings, and the polynomial ring $\mathbb{Z}_n[X]$ and the indeterminate $X$ are those of the entry on polynomial rings. Let $I$ be the principal ideal given by $X^2 - [D]$, and define the quotient ring
$$
R_{n,D} = \mathbb{Z}_n[X]/I, \qquad \xi = X + I.
$$
The element $\xi$ depends on $n$ and $D$, and we always say of which $R_{n,D}$ it is an element.

**Reading integers.** An integer $a$ written where an element of $R_{n,D}$ is expected means the coset $[a] + I$ of $[a]$ read as a constant polynomial. In particular $0$ and $1$ are the zero and the unity of $R_{n,D}$. Sums, differences, products and powers with exponent at least $0$ of integers give the same result whether computed in the integers and then carried over or computed in $R_{n,D}$.

Below, $u$, $v$, $u'$, $v'$, $a$, $b$ are integers and $z$, $w$ are elements of $R_{n,D}$.

1. (Elements) $R_{n,D}$ is a commutative ring with unity. Every element has the form $u + v\xi$, and $u + v\xi = u' + v'\xi$ exactly when $u \equiv u'$ and $v \equiv v' \pmod n$. In particular $a = b$ in $R_{n,D}$ exactly when $a \equiv b \pmod n$. The ring $R_{n,D}$ has exactly $n^2$ elements.
2. (Computation) $\xi^2 = D$, and
   $$
   \begin{aligned}
   &(u + v\xi) + (u' + v'\xi) \\
   &\quad = (u + u') + (v + v')\xi, \\
   &(u + v\xi)(u' + v'\xi) \\
   &\quad = (uu' + Dvv') \\
   &\qquad + (uv' + vu')\xi.
   \end{aligned}
   $$
3. (Conjugates) There is a well-defined function $R_{n,D} \to R_{n,D}$ sending $z = u + v\xi$ to $\bar{z} = u - v\xi$. We call $\bar{z}$ the conjugate of $z$. We have $\overline{z + w} = \bar{z} + \bar{w}$, $\overline{zw} = \bar{z}\,\bar{w}$, $\bar{1} = 1$, $\bar{\bar{z}} = z$, and
   $$z\bar{z} = u^2 - Dv^2.$$
   The element $z$ is a unit exactly when $\gcd(u^2 - Dv^2, n) = 1$.
4. (Number of units) The group of units $R_{n,D}^{\times}$ is a finite group and $|R_{n,D}^{\times}| \le n^2 - 1$.

In (5) and (6), $n = q$ is an odd prime and $\left(\frac{D}{q}\right)$ is the Legendre symbol.

5. (The $q$th power) In $R_{q,D}$ we have $(u + v\xi)^q = u + \left(\frac{D}{q}\right) v\xi$.
6. (A field with $q^2$ elements) $R_{q,D}$ is a field exactly when $D$ is a quadratic nonresidue modulo $q$. In that case the following hold.
   - (i) $z^q = \bar{z}$ and $z^{q+1} = z\bar{z}$ for every $z$.
   - (ii) If $b^2 \equiv a \pmod q$ and $z^2 = a$, then $z = b$ or $z = -b$.
:::

## 직관

법 $n$으로 계산하다가 $D$의 제곱근이 필요하면, 제곱해서 $D$가 되는 새 기호 $\xi$를 하나 만들어 붙입니다. $\xi^2$이 나올 때마다 $D$로 바꾸면 모든 식이 $u + v\xi$로 줄어듭니다. 실수에 $i$를 붙이고 $i^2$을 $-1$로 바꾸어 계산하는 것과 같은 방식입니다. "제곱해서 $D$가 되는 기호"라는 말을 정확하게 만든 것이 $X^2 - [D]$로 나눈 몫환입니다.

원소는 계수 쌍 $(u, v)$로 정해지므로 $n^2$개이고, $0$은 가역원이 아니므로 가역원은 많아야 $n^2 - 1$개입니다. 이 개수가 뒤에서 위수를 묶는 데 쓰입니다.

$n = q$가 소수이고 $D$가 이미 법 $q$에서 제곱수이면 $\xi$는 새로운 것을 주지 못하고, $(\xi - b)(\xi + b) = 0$처럼 곱해서 $0$이 되는 원소들이 생깁니다. $D$가 이차비잉여이면 그런 일이 없고 체가 됩니다. 이때 $q$제곱은 켤레를 취하는 것과 같습니다. 정수 $u$, $v$는 $q$제곱해도 그대로이고, $\xi^q$은 [[euler-criterion|오일러 판정법]]이 재는 $D$의 거듭제곱을 $\xi$에 곱한 것, 곧 $-\xi$이기 때문입니다.

여기의 켤레는 복소수의 켤레나 이차 수체의 켤레와 하는 일이 같지만 다른 환 위의 사상입니다.

## 증명

:::idea
$X^2 - [D]$가 모닉이므로 $\mathbb{Z}_n$이 체가 아니어도 나눗셈 정리를 쓸 수 있고, 나머지는 $[u] + [v]X$ 꼴로 하나뿐이다. 체인지는 $z\bar{z}$로 판정하고, $q$제곱은 프로베니우스 사상으로 계산한다.
:::

:::hint
$q = 2m + 1$이면 $\xi^q = (\xi^2)^m \xi = D^m \xi$이다.
:::

:::hint
$q$가 $u^2 - Dv^2$을 나누고 $q \nmid v$이면 $D$가 제곱수와 합동이 된다.
:::

:::proof
$g = X^2 - [D]$라 하자. [[degree-of-a-polynomial|다항식의 차수]]의 (2), (3)에 의해 $g$는 차수가 $2$인 모닉 다항식이고, $I$는 $\mathbb{Z}_n[X]$에서 $g$로 나누어떨어지는 다항식 전체의 집합이다.

**(1)** *$I$의 낮은 차수의 원소.* $r \in I$가 $0$이거나 차수가 $1$ 이하라 하자. [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (4)에 의해 $r$을 $g$로 나눈 나머지는 $r$이고, $g \mid r$이므로 그 (3)에 의해 나머지는 $0$이다. 따라서 $r = 0$이다.

$n \ge 2$이므로 $\mathbb{Z}_n[X]$는 단위원을 갖는 가환환이다(다항식환의 (1)). 상수 다항식 $1$은 $0$이 아니고 차수가 $0$이므로 $1 \notin I$이고, $I$는 진아이디얼이다. 몫환의 (4)에 의해 $R_{n,D}$는 단위원을 갖는 가환환이다.

*약속의 확인.* 정수 $a$에 $[a]$를, $c \in \mathbb{Z}_n$에 상수 다항식 $c$를, 다항식 $f$에 $f + I$를 대응시키는 세 함수는 모두 단위원을 단위원으로 보내는 환 준동형이다([[ring-homomorphism|환 준동형]]의 (7)(i), 다항식환의 (3)(i), 몫환의 (5)). 그 합성도 그러하므로 정수의 합, 차, 곱을 지키고, [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (9)에 의해 거듭제곱도 지킨다.

*꼴.* $f \in \mathbb{Z}_n[X]$를 $g$로 나눈 나머지 $r$은 $0$이거나 차수가 $1$ 이하이므로 $r = [u] + [v]X$인 정수 $u$, $v$가 있고(다항식환의 (5)), $f - r \in I$이므로 $f + I = r + I = u + v\xi$이다. 이제 $u + v\xi = u' + v'\xi$라 하자. $r = [u - u'] + [v - v']X$는 $I$에 속하고 $0$이거나 차수가 $1$ 이하이므로 $r = 0$이다. 다항식환의 (5)(iii)에 의해 $[u - u'] = [0]$, $[v - v'] = [0]$, 곧 $u \equiv u'$, $v \equiv v' \pmod n$이다. 거꾸로 두 합동이 성립하면 $[u] = [u']$, $[v] = [v']$이므로 두 원소는 같다. $v = v' = 0$인 경우가 정수에 관한 문장이다.

*개수.* $A = \{0, 1, \dots, n - 1\}$이라 하자. 모든 정수는 $A$의 정확히 하나의 원소와 법 $n$으로 합동이므로([[residues-modulo-n|법 n에 대한 나머지]]), 지금 보인 것에 의해 $(u, v)$에 $u + v\xi$를 대응시키는 함수 $A \times A \to R_{n,D}$는 [[injective-surjective-bijective|전단사]]이다. [[double-counting|두 가지로 세기]]의 (4)에 의해 $|A \times A| = n^2$이다.

**(2)** $X^2 - [D] \in I$이므로 $\xi^2 = X^2 + I = [D] + I = D$이다. 두 식은 가환환의 계산 법칙과 $\xi^2 = D$에서 나온다.

**(3)** $u + v\xi = u' + v'\xi$이면 (1)에 의해 $u \equiv u'$이고 $-v \equiv -v' \pmod n$이므로 $u - v\xi = u' - v'\xi$이다. 따라서 켤레는 $z$만으로 정해진다. 합과 $\bar{1} = 1$, $\bar{\bar{z}} = z$는 정의에서 바로 나온다. $z = u + v\xi$, $w = u' + v'\xi$이면 (2)에 의해
$$
\begin{aligned}
\bar{z}\,\bar{w} &= (uu' + D(-v)(-v')) \\
&\quad + (u(-v') + (-v)u')\xi \\
&= (uu' + Dvv') - (uv' + vu')\xi \\
&= \overline{zw}
\end{aligned}
$$
이다. 또 (2)에 의해 $z\bar{z} = (u^2 - Dv^2) + (-uv + vu)\xi = u^2 - Dv^2$이다.

$e = u^2 - Dv^2$이라 하자. $\gcd(e, n) = 1$이면 [[inverse-modulo-n|법 n에 대한 역원]]에 의해 $ec \equiv 1 \pmod n$인 정수 $c$가 있고, $z(\bar{z}c) = ec = 1$이므로 $z$는 가역원이다. 거꾸로 $zw = 1$이고 $w = u' + v'\xi$라 하자. $e' = w\bar{w}$의 정수 $u'^2 - Dv'^2$이라 하면
$$
ee' = z\bar{z}\,w\bar{w} = (zw)(\overline{zw}) = 1
$$
이 $R_{n,D}$에서 성립하므로 (1)에 의해 $ee' \equiv 1 \pmod n$이다. $e$와 $n$의 공약수는 $1$을 나누므로 $\gcd(e, n) = 1$이다.

**(4)** $0$은 가역원이 아니므로(가역원과 체의 (1)) $R_{n,D}^{\times} \subseteq R_{n,D} - \{0\}$이고, 오른쪽의 원소는 (1)에 의해 $n^2 - 1$개이다. [[subset-of-finite-set|유한집합의 부분집합]]의 1이 결론을 준다.

**(5)** (1)에 의해 $R_{q,D}$에서 $q = 0$이므로 [[characteristic-of-a-ring|환의 표수]]의 (6)에 의해 $\operatorname{char} R_{q,D} = q$이다. [[frobenius-map|프로베니우스 사상]]의 (1)에 의해 $(u + v\xi)^q = u^q + v^q \xi^q$이다. [[fermats-little-theorem|페르마의 소정리]]의 2에 의해 $u^q \equiv u$, $v^q \equiv v \pmod q$이므로 $R_{q,D}$에서 $u^q = u$, $v^q = v$이다. $q = 2m + 1$인 자연수 $m$을 잡으면 $\xi^q = (\xi^2)^m \xi = D^m \xi$이고, 르장드르 기호의 (3)에 의해 $D^m \equiv \left(\frac{D}{q}\right) \pmod q$이다. 따라서 $\xi^q = \left(\frac{D}{q}\right) \xi$이고 (5)가 나온다.

**(6)** $D$가 법 $q$의 이차비잉여라 하자. $z = u + v\xi$가 가역원이 아니라 하자. (3)에 의해 $\gcd(u^2 - Dv^2, q) \ne 1$이고 $q$가 소수이므로 $q \mid u^2 - Dv^2$이다. $q \nmid v$라면 $vc \equiv 1 \pmod q$인 정수 $c$가 있고, $u^2 \equiv Dv^2$의 양변에 $c^2$을 곱하면 $(uc)^2 \equiv D \pmod q$이어서 $D$가 이차비잉여라는 것에 어긋난다. 따라서 $q \mid v$이고, $q \mid u^2$이므로 [[euclids-lemma|유클리드 보조정리]]의 1에 의해 $q \mid u$이다. (1)에 의해 $z = 0$이다. 곧 $0$이 아닌 원소는 모두 가역원이고 $R_{q,D}$는 체이다.

거꾸로 $D$가 이차비잉여가 아니라 하자. 그러면 $b^2 \equiv D \pmod q$인 정수 $b$가 있다($q \mid D$이면 $b = 0$으로 둔다). $R_{q,D}$에서 $(\xi - b)(\xi + b) = \xi^2 - b^2 = D - D = 0$이고, (1)에 의해 $\xi - b$와 $\xi + b$는 $0$이 아니다($\xi$의 계수가 $1$이다). 체는 [[integral-domain|정역]]이므로(가역원과 체의 (3)) $R_{q,D}$는 체가 아니다.

(i) $D$가 이차비잉여이면 $\left(\frac{D}{q}\right) = -1$이므로 (5)에 의해 $z^q = u - v\xi = \bar{z}$이고, $z^{q+1} = z^q z = z\bar{z}$이다.

(ii) $R_{q,D}$에서 $b^2 = a = z^2$이므로 $(z - b)(z + b) = 0$이고, 체는 정역이므로 $z = b$이거나 $z = -b$이다.
:::

## 예시와 반례

:::example[$R_{5,2}$]
법 $5$에서 $1^2 \equiv 4^2 \equiv 1$, $2^2 \equiv 3^2 \equiv 4$이므로 $2$는 이차비잉여이고, $R_{5,2}$는 원소가 $25$개인 체입니다. $z = 1 + \xi$에서 $z^2 = 1 + 2\xi + 2 = 3 + 2\xi$, $z^4 = (3 + 2\xi)^2 = 9 + 12\xi + 8 = 17 + 12\xi = 2 + 2\xi$, $z^5 = (2 + 2\xi)(1 + \xi) = 2 + 4\xi + 4 = 6 + 4\xi = 1 - \xi$입니다. (6)의 (i)이 말하는 대로 $z^5 = \bar{z}$입니다. 또 $z\bar{z} = 1 - 2 = -1$이므로 $z^6 = -1$이고, $z$의 역원은 $-\bar{z} = -1 + \xi$입니다.
:::

:::counterexample[이차잉여를 붙인 $R_{7,2}$]
$3^2 = 9 \equiv 2 \pmod 7$이므로 $2$는 법 $7$의 이차잉여입니다. $R_{7,2}$에서 $(\xi - 3)(\xi + 3) = 2 - 9 = 0$이지만 두 인수는 $0$이 아닙니다. 그래서 이 환은 체가 아닙니다. 이때도 (5)는 성립하고, $\left(\frac{2}{7}\right) = 1$이므로 모든 원소에서 $z^7 = z$입니다. $z^7 = \bar{z}$가 아닙니다.
:::

:::example[법이 소수가 아닌 $R_{4,3}$]
$R_{4,3}$은 원소가 $16$개입니다. $z = 1 + \xi$에서 $z\bar{z} = 1 - 3 = -2$이고 $\gcd(-2, 4) = 2$이므로 $z$는 가역원이 아닙니다. $w = 2 + \xi$에서는 $w\bar{w} = 4 - 3 = 1$이므로 $w$는 가역원이고 역원은 $\bar{w} = 2 - \xi$입니다. 뒤의 등식 $(2 + \xi)(2 - \xi) = 1$은 모든 $R_{n,3}$에서 성립합니다.
:::

## 확인 질문

:::check[$n = 2$일 때 켤레는 어떤 함수인가?]
항등함수입니다. $-v \equiv v \pmod 2$이므로 (1)에 의해 $u - v\xi = u + v\xi$입니다.
:::

:::check[$q$가 홀수인 소수이고 $q \mid D$이면 (5)는 무엇을 말하는가?]
$\left(\frac{D}{q}\right) = 0$이므로 $(u + v\xi)^q = u$입니다. $R_{q,D}$에서 $\xi^2 = D = 0$이고 $q \ge 3$이므로 $\xi^q = 0$이라는 것과 맞습니다.
:::
