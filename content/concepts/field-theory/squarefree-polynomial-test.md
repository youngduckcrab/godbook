---
title: 제곱 인수가 없는 다항식의 판정
title_en: Testing Whether a Polynomial Is Squarefree
aliases: [제곱 인수가 없는 다항식, 다항식의 모닉 최대공약원, squarefree polynomial, squarefree factorization, monic greatest common divisor of polynomials]
kind: theorem
field: field-theory
msc: ["12Y05", "12E20", "11T06"]
level: undergrad
proof: full
summary: 체 위의 두 다항식의 모닉 최대공약원을 정하고, 영이 아닌 다항식 f 를 어떤 기약 다항식의 제곱도 나누지 않는다는 말을 정한다. 유한체 위에서는 이것이 f 와 형식적 도함수 f′ 이 서로소라는 것과 같고, f 를 둘의 모닉 최대공약원으로 나누면 어떤 기약 인수가 남는지를 정한다.
requires: [integral-domain, prime-number, prime-power-divisors, well-ordering-principle, mathematical-induction, finite-set, ring, field, field-of-fractions, finite-products-in-a-commutative-ring, finite-sums-in-a-ring, product-over-a-finite-set-in-a-commutative-ring, characteristic-of-a-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, division-algorithm-for-polynomials, formal-derivative, irreducible-polynomial, irreducible-polynomial-and-maximal-ideal, factorization-into-irreducible-polynomials, unique-factorization-of-polynomials, ideal, principal-ideal-domain, greatest-common-divisor-in-a-pid, coprime-polynomials-and-bezout, separable-polynomial, multiple-roots-and-derivative, order-of-a-finite-field, frobenius-map]
sources:
  - ref: bhargav-dwivedi-saxena-factoring-primer
    loc: "1.1절, Problem 1.1.1 (p.3), Lemma 1.1 (GCD) (p.4), 세 단계 가운데 1. Square-free Factorisation (p.4), Fig. 1 (p.5)"
    checked: original
    note: "출처는 유한체 F_q 위에서 f 의 서로 다른 기약 인수의 곱 rad(f) 를 f 를 gcd(f, ∂_x f) 로 나누어 얻는다고 하고, ∂_x f = 0 이면 f 가 p제곱이므로 프로베니우스 사상으로 p제곱근을 구한다고 적는다(증명은 없다). (3)과 (5)가 이 두 문장에 해당한다. 나눈 몫은 지수가 p 의 배수인 인수를 품지 않으므로, 도함수가 0 이 아니어도 rad(f) 와 다를 수 있다. 예시 '법 $3$의 정수 위의 $X^4 + X^3$'이 그런 경우이다. Lemma 1.1 은 gcd 와 a·f + b·g = gcd(f, g) 인 a, b 를 구할 수 있다는 진술이고 (1)의 (i), (ii)에 해당한다. Problem 1.1.1 의 기약 분해에는 최고차계수가 적혀 있지 않다."
  - ref: judson-abstract-algebra
    loc: "17.5절 Exercises, 연습문제 25 (e) (p.222); 22.1절 Structure of a Finite Field, Lemma 22.5 (p.279); 23.5절 Exercises, 연습문제 2 (c), (d), 13 (p.308)"
    checked: original
    note: "연습문제 25 (e)는 일차식들의 곱인 f 에서 'Prove that f(x) has no repeated factors if and only if f(x) and f′(x) are relatively prime' 이고, Lemma 22.5 는 f 가 분해체에서 서로 다른 일차식의 곱이라는 것과 f, f′ 이 서로소라는 것이 같다는 진술이다. 둘 다 일차식으로 나눈 꼴이고, 이 항목은 주어진 체 위의 기약 인수로 말한다. 유한체가 아닌 체에서 둘이 갈라지는 예가 반례 '유리함수를 계수로 하는 $X^2 - T$'이고, 23.5절 연습문제 13 이 같은 종류의 다항식 x^p − t 가 Z_p(t) 위에서 기약이고 separable 이 아님을 묻는다. 연습문제 2 의 (c), (d)는 Z_3, Z_2 위의 다항식 x^4 + x^2 + 1, x^3 + x^2 + 1 의 separability 를 묻는 계산이다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "5.3절, Corollary 5.3.13 과 그 증명 (pp.404–405), Exercise 5.3.6 (p.405)"
    checked: original
    note: "출처는 가환환 R 에서 (x − r)^2 | f 이면 x − r | f′ 이라는 것을 보이고, 그 역(r 이 f 와 f′ 의 공통근이면 (x − r)^2 | f)을 연습문제로 둔다. (4)가 기약 인수에 대해 말하는 것을 일차식 x − r 에 대해 말한 꼴이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$가 [[field|체]]라 하자. 다항식환 $F[X]$, 상수 다항식과 읽는 약속, 나누어떨어짐 $g \mid f$는 [[polynomial-ring|다항식환]]의 것이고, 차수, 최고차계수, 모닉은 [[degree-of-a-polynomial|다항식의 차수]], 기약은 [[irreducible-polynomial|기약 다항식]], $F$ 위의 모닉 기약 인수는 [[separable-polynomial|근이 서로 다른 다항식]], 두 다항식이 서로소라는 말은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]], 형식적 도함수 $f'$은 [[formal-derivative|형식적 도함수]]의 것이다. 유한집합 위의 곱 $\prod$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이다.

**모닉 최대공약원.** $f, g \in F[X]$가 둘 다 영다항식은 아니라 하자. [[principal-ideal-domain|주 아이디얼 정역]]의 (4)의 (i)에 의해 $fF[X] + gF[X] = dF[X]$인 모닉 다항식 $d$가 정확히 하나 있다. 이 $d$를 $f$와 $g$의 **모닉 최대공약원**(monic greatest common divisor)이라 하고 $\gcd(f, g)$로 쓴다. 정수의 최대공약수와 같은 글자이지만 이 기호의 두 인자는 다항식이고 값은 모닉 다항식이다.

**제곱 인수가 없는 다항식.** 영이 아닌 $f \in F[X]$가 **제곱 인수가 없다**(squarefree)는 것은 정확히 $g^2 \mid f$인 기약 다항식 $g \in F[X]$가 없을 때이다. 영이 아닌 상수 다항식은 제곱 인수가 없다.

영이 아닌 $f \in F[X]$에 대하여 $f$의 $F$ 위의 모닉 기약 인수 전체의 집합을 $\operatorname{Fac}(f)$로 쓴다. 다음이 성립한다.

1. (모닉 최대공약원의 성질) $f, g \in F[X]$가 둘 다 영다항식은 아니라 하고 $d = \gcd(f, g)$라 하자.
   - (i) $d \mid f$이고 $d \mid g$이며, $d = af + bg$인 $a, b \in F[X]$가 있다. $h \in F[X]$가 $h \mid f$이고 $h \mid g$이면 $h \mid d$이다. $f$와 $g$가 서로소인 것은 정확히 $d = 1$일 때이다. $f \ne 0$이면 $\gcd(f, 0)$은 $f$의 최고차계수의 역원과 $f$의 곱이다.
   - (ii) (나머지로 바꾸기) $g \ne 0$이고 $f_1 \in F[X]$가 $g \mid f - f_1$을 만족하면 $\gcd(f, g) = \gcd(f_1, g)$이다. 특히 $r$이 $f$를 $g$로 나눈 나머지이면 $\gcd(f, g) = \gcd(g, r)$이다.
2. (모닉 기약 인수) $f \in F[X]$가 영이 아니고 $c$가 $f$의 최고차계수라 하자.
   - (i) $\operatorname{Fac}(f)$는 유한집합이고, $h \in \operatorname{Fac}(f)$마다 $h^{e_h} \mid f$이고 $h^{e_h + 1} \nmid f$인 자연수 $e_h$가 정확히 하나 있으며
     $$
     f = c \prod_{h \in \operatorname{Fac}(f)} h^{e_h}
     $$
     이다. $\operatorname{Fac}(f) = \emptyset$인 것은 정확히 $f$가 상수 다항식일 때이다.
   - (ii) $f$가 제곱 인수가 없는 것은 정확히 모든 $h \in \operatorname{Fac}(f)$에서 $e_h = 1$일 때이고, 정확히 $f = c \prod_{h \in \operatorname{Fac}(f)} h$일 때이다. 이때 $f$를 나누는 다항식도 모두 제곱 인수가 없다.
   - (iii) $S$가 모닉 기약 다항식의 유한집합이면 $\prod_{h \in S} h$는 제곱 인수가 없고, 그 모닉 기약 인수 전체의 집합은 $S$이다. 또 $u \in F[X]$에 대하여, 모든 $h \in S$에서 $h \mid u$인 것은 정확히 $\prod_{h \in S} h \mid u$일 때이다.
   - (iv) $f$가 제곱 인수가 없고 $g \in F[X]$이면 $\gcd(f, g)$는 $g$를 나누는 $h \in \operatorname{Fac}(f)$ 전체의 곱이다.

(3)–(5)에서 $F$는 [[order-of-a-finite-field|유한체]]이고 $p = \operatorname{char} F$이다.

3. (도함수가 $0$인 다항식) $f \in F[X]$에 대하여 $f' = 0$인 것은 정확히 $f = u^p$인 $u \in F[X]$가 있을 때이다. 이때 $f$의 차수가 $1$ 이상이면 $\deg f = p \deg u$이고 $\deg u < \deg f$이다. 기약 다항식 $g$에서는 $g' \ne 0$이고 $g \nmid g'$이다.
4. (판정) 영이 아닌 $f \in F[X]$에 대하여, $f$가 제곱 인수가 없는 것은 정확히 $f$와 $f'$이 서로소일 때, 곧 $\gcd(f, f') = 1$일 때이다.
5. (최대공약원으로 나눈 몫) $f \in F[X]$가 영이 아니고 $d = \gcd(f, f')$이며 $f = dw$라 하자. $c$와 $e_h$는 (2)의 것이다.
   - (i) $w$는 $c$와, $p \nmid e_h$인 $h \in \operatorname{Fac}(f)$ 전체의 곱이다. 특히 $w$는 제곱 인수가 없다.
   - (ii) $\operatorname{Fac}(f) = \operatorname{Fac}(d) \cup \operatorname{Fac}(w)$이다. $f' \ne 0$이면 $\deg d < \deg f$이다.
:::

:::english
Let $F$ be a field. The polynomial ring $F[X]$, constant polynomials with the reading convention, and divisibility $g \mid f$ are those of the entry on polynomial rings; degree, leading coefficient and monic are those of the entry on the degree of a polynomial; irreducibility, monic irreducible factors over $F$, coprimality of two polynomials, and the formal derivative $f'$ are those of the corresponding entries. The product $\prod$ over a finite set is that of the entry on products over a finite set in a commutative ring.

**Monic greatest common divisor.** Let $f, g \in F[X]$ be not both zero. By (4)(i) of the entry on principal ideal domains there is exactly one monic polynomial $d$ with $fF[X] + gF[X] = dF[X]$. This $d$ is called the **monic greatest common divisor** of $f$ and $g$ and is written $\gcd(f, g)$. The letters are those used for integers, but here the two arguments are polynomials and the value is a monic polynomial.

**Squarefree polynomials.** A nonzero $f \in F[X]$ is **squarefree** if there is no irreducible polynomial $g \in F[X]$ with $g^2 \mid f$. Nonzero constant polynomials are squarefree.

For nonzero $f \in F[X]$ write $\operatorname{Fac}(f)$ for the set of all monic irreducible factors of $f$ over $F$. The following hold.

1. (Properties of the monic gcd) Let $f, g \in F[X]$ be not both zero and let $d = \gcd(f, g)$.
   - (i) $d \mid f$ and $d \mid g$, and $d = af + bg$ for some $a, b \in F[X]$. If $h \in F[X]$ satisfies $h \mid f$ and $h \mid g$, then $h \mid d$. The polynomials $f$ and $g$ are coprime if and only if $d = 1$. If $f \ne 0$, then $\gcd(f, 0)$ is the product of $f$ and the inverse of its leading coefficient.
   - (ii) (Passing to a remainder) If $g \ne 0$ and $f_1 \in F[X]$ satisfies $g \mid f - f_1$, then $\gcd(f, g) = \gcd(f_1, g)$. In particular, if $r$ is the remainder of $f$ on division by $g$, then $\gcd(f, g) = \gcd(g, r)$.
2. (Monic irreducible factors) Let $f \in F[X]$ be nonzero with leading coefficient $c$.
   - (i) $\operatorname{Fac}(f)$ is finite, for each $h \in \operatorname{Fac}(f)$ there is exactly one natural number $e_h$ with $h^{e_h} \mid f$ and $h^{e_h + 1} \nmid f$, and
     $$
     f = c \prod_{h \in \operatorname{Fac}(f)} h^{e_h}.
     $$
     Moreover $\operatorname{Fac}(f) = \emptyset$ if and only if $f$ is a constant polynomial.
   - (ii) $f$ is squarefree if and only if $e_h = 1$ for all $h \in \operatorname{Fac}(f)$, and if and only if $f = c \prod_{h \in \operatorname{Fac}(f)} h$. In that case every polynomial dividing $f$ is squarefree.
   - (iii) If $S$ is a finite set of monic irreducible polynomials, then $\prod_{h \in S} h$ is squarefree and its set of monic irreducible factors is $S$. Moreover, for $u \in F[X]$, all $h \in S$ divide $u$ if and only if $\prod_{h \in S} h \mid u$.
   - (iv) If $f$ is squarefree and $g \in F[X]$, then $\gcd(f, g)$ is the product of all $h \in \operatorname{Fac}(f)$ that divide $g$.

In (3)–(5), $F$ is a finite field and $p = \operatorname{char} F$.

3. (Polynomials with zero derivative) For $f \in F[X]$ we have $f' = 0$ if and only if $f = u^p$ for some $u \in F[X]$. In that case, if $f$ has degree at least $1$, then $\deg f = p \deg u$ and $\deg u < \deg f$. For an irreducible polynomial $g$ we have $g' \ne 0$ and $g \nmid g'$.
4. (Test) A nonzero $f \in F[X]$ is squarefree if and only if $f$ and $f'$ are coprime, that is, $\gcd(f, f') = 1$.
5. (Quotient by the gcd) Let $f \in F[X]$ be nonzero, let $d = \gcd(f, f')$ and $f = dw$. Let $c$ and $e_h$ be as in (2).
   - (i) $w$ is the product of $c$ and all $h \in \operatorname{Fac}(f)$ with $p \nmid e_h$. In particular $w$ is squarefree.
   - (ii) $\operatorname{Fac}(f) = \operatorname{Fac}(d) \cup \operatorname{Fac}(w)$. If $f' \ne 0$, then $\deg d < \deg f$.
:::

## 직관

다항식을 인수분해하려면 인수를 알아야 할 것 같지만, 같은 인수가 되풀이되는지는 인수를 하나도 모른 채 알 수 있습니다. $f = g^2 v$를 미분하면 곱의 법칙에서 $g$가 하나 남으므로 $g$는 $f$와 $f'$을 함께 나눕니다. 그래서 되풀이된 인수는 모두 $\gcd(f, f')$ 안에 들어갑니다. 최대공약원은 (1)의 (ii)대로 나눗셈을 되풀이하면 나오고, 이것은 정수의 유클리드 호제법과 같은 계산입니다.

거꾸로 되풀이되지 않은 인수 $g$가 $f'$을 나누지 않으려면 $g \nmid g'$이어야 합니다. $g'$의 차수는 $g$보다 작으므로 걱정할 것은 $g' = 0$인 경우뿐입니다. 표수가 $p$이면 $(X^p)' = 0$이므로 이런 일이 있을 수 있는데, 유한체에서는 계수마다 $p$제곱근이 있어서 도함수가 $0$인 다항식이 통째로 $p$제곱이 됩니다. $p$제곱은 기약일 수 없습니다. 유한체라는 가정이 쓰이는 곳은 바로 이 계수의 $p$제곱근입니다.

(5)는 되풀이된 인수가 있을 때 무엇을 하면 되는지 알려 줍니다. $f' = 0$이면 $f = u^p$이고 $u$의 차수가 더 작습니다. $f' \ne 0$이면 $f$의 기약 인수는 $d$나 $w$의 인수이고, $w$는 이미 제곱 인수가 없으며 $d$의 차수는 $f$보다 작습니다. 그래서 $u$나 $d$로 옮겨 같은 일을 되풀이하면 제곱 인수가 없는 다항식들만 남습니다. 이때 $w$ 하나만 보고 $f$의 기약 인수를 모두 얻었다고 생각하면 안 됩니다. 지수가 $p$의 배수인 인수는 $w$에 나타나지 않습니다.

"중근이 없다"와 "제곱 인수가 없다"는 다른 말입니다. [[multiple-roots-and-derivative|중근과 도함수]]의 중근은 $F$ 안의 $c$에서 $(X - c)^2$이 나누는지만 봅니다. 여기서는 차수가 $2$ 이상인 기약 인수의 제곱도 봅니다.

## 증명

:::idea
(1)과 (2)는 $F[X]$가 주 아이디얼 정역이고 모닉 기약 분해가 하나뿐이라는 것에서 나온다. (3)은 $f' = 0$이면 차수가 $p$의 배수인 항만 남는다는 것과, 유한체의 모든 원소가 $p$제곱이라는 것을 쓴다. (4)와 (5)는 곱의 법칙으로 $f = h^e v$를 미분해 $f'$을 나누는 $h$의 거듭제곱을 센다.
:::

:::hint
(3)에서 $f' = 0$이면 $\operatorname{coef}_n(f) \ne 0$인 $n$은 어떤 수입니까? 그런 계수의 $p$제곱근을 계수로 하는 다항식을 $p$제곱해 보세요.
:::

:::hint
(5)에서 $f = h^e v$, $h \nmid v$로 쓰고 $f'$에서 $h^{e-1}$을 묶어 내세요. 남은 식을 $h$가 나누는 것은 언제입니까?
:::

:::proof
"유일 분해의 ($n$)"은 [[unique-factorization-of-polynomials|체 위의 다항식의 유일 분해]]의 ($n$), "베주의 ($n$)"은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 ($n$)이다.

**1의 증명.** $F[X]$는 주 아이디얼 정역이고([[principal-ideal-domain|주 아이디얼 정역]]의 (2)) $dF[X] = fF[X] + gF[X]$이므로, [[greatest-common-divisor-in-a-pid|주 아이디얼 정역의 최대공약원]]의 (3)의 (i)에 의해 $d$는 $f$와 $g$의 최대공약원이고 $d = af + bg$인 $a$, $b$가 있다. 이것이 (i)의 첫 두 문장이다. 베주의 (1)에 의해 $f$와 $g$가 서로소인 것은 정확히 $dF[X] = F[X]$일 때이고, 주 아이디얼 정역의 (4)의 (i)에 의해 이것은 정확히 $d = 1$일 때이다. $f \ne 0$이면 $fF[X] + 0F[X] = fF[X]$이고 주 아이디얼 정역의 (3)에 의해 이것은 $c^{-1}f$가 생성하는 아이디얼과 같다($c$는 $f$의 최고차계수).

(ii)의 가정에서 $f - f_1 = gv$인 $v$가 있다. $f = f_1 + gv \in f_1F[X] + gF[X]$이고 $f_1 = f - gv \in fF[X] + gF[X]$이므로 두 아이디얼 $fF[X] + gF[X]$와 $f_1F[X] + gF[X]$는 같다. 따라서 모닉 생성원이 같다. $r$이 나머지이면 $f - r$은 $g$의 배수이고 두 아이디얼의 합은 순서에 상관없으므로 마지막 문장이 나온다.

**2의 증명.** (i) [[factorization-into-irreducible-polynomials|기약 다항식으로의 분해]]의 (2)에 의해 $f = c\,h_1 \cdots h_k$인 모닉 기약 다항식의 열 $h_1, \dots, h_k$($k \ge 0$)가 있다. 각 $h_j$는 $f$를 나누고, 유일 분해의 (3)에 의해 $f$의 모닉 기약 인수는 모두 어떤 $h_j$이므로 $\operatorname{Fac}(f) = \{h_1, \dots, h_k\}$이고 이것은 유한집합이다. $h \in \operatorname{Fac}(f)$마다 $h_j = h$인 $j$의 개수를 $e_h$라 하면 $e_h \ge 1$이고, 유한집합 위의 곱의 (7)을 $\{1, \dots, k\}$를 $h_j$의 값으로 나눈 조각에 쓰면 $f = c \prod_{h} h^{e_h}$이다(같은 항목의 (2)의 (i)과 (4)의 (ii)). 이제 $h \in \operatorname{Fac}(f)$를 잡고 $h^{e_h}$를 뗀 나머지 인수의 곱을 $v$라 하면 $f = h^{e_h} v$이다. $v$는 $c$와 $h$가 아닌 모닉 기약 다항식들의 곱이다. $h \mid v$이면 유일 분해의 (3)에 의해 $h$가 그 가운데 하나여야 하므로 $h \nmid v$이다. $h^{e_h + 1} \mid f$이면 [[integral-domain|정역]] $F[X]$에서 $h^{e_h}$를 소거해 $h \mid v$가 되므로 모순이다. 따라서 $h^{e_h + 1} \nmid f$이다. $j \le e_h$이면 $h^j \mid f$이고 $j > e_h$이면 $h^{e_h + 1} \mid h^j$이므로 $h^j \nmid f$이다. 그러므로 진술의 조건을 만족하는 자연수는 $e_h$뿐이다. $k \ge 1$인 것은 정확히 $\deg f \ge 1$일 때이므로 마지막 문장이 나온다.

(ii) $e_h \ge 2$인 $h \in \operatorname{Fac}(f)$가 있으면 $h^2 \mid f$이다. 거꾸로 기약 다항식 $g$가 $g^2 \mid f$를 만족하면, $g$의 최고차계수의 역원을 곱한 모닉 기약 다항식 $h$([[irreducible-polynomial|기약 다항식]]의 (3)의 (iii))도 $h^2 \mid f$이므로 $h \in \operatorname{Fac}(f)$이고 (i)에 의해 $e_h \ge 2$이다. 이것으로 첫 동치가 나오고, 둘째 조건은 유일 분해의 (2)에 의해 모든 $e_h$가 $1$이라는 것과 같다. $u \mid f$이고 $g^2 \mid u$이면 $g^2 \mid f$이므로 마지막 문장이 나온다.

(iii) $S$의 원소를 늘어놓으면 $\prod_{h \in S} h$는 서로 다른 모닉 기약 다항식의 열의 곱이고 모닉이다. 유일 분해의 (3)에 의해 그 모닉 기약 인수는 $S$의 원소뿐이고 $S$의 원소는 모두 인수이다. (i)의 $e_h$는 모두 $1$이므로 (ii)에 의해 제곱 인수가 없다. 뒤의 문장에서 $\prod_{h \in S} h \mid u$이면 모든 $h \in S$가 $u$를 나눈다. 거꾸로를 $|S|$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $S = \emptyset$이면 곱은 $1$이다. $t \in S$이고 $S_1 = S - \{t\}$에서 성립한다고 하자. $v = \prod_{h \in S_1} h$이면 $v \mid u$이고 $t \mid u$이다. $t$와 $v$를 함께 나누는 모닉 다항식 $w \ne 1$이 있다면 $w$의 모닉 기약 인수 $h$는 $t$를 나누므로 $h = t$이고([[irreducible-polynomial|기약 다항식]]의 (3)의 (iv)), $v$의 모닉 기약 인수이므로 $h \in S_1$이어서 모순이다. 따라서 $t$와 $v$는 서로소이고 베주의 (4)의 (ii)에 의해 $tv = \prod_{h \in S} h \mid u$이다.

(iv) $d = \gcd(f, g)$라 하자. $d \mid f$이므로 (ii)에 의해 $d$는 제곱 인수가 없고, 모닉이므로 $d = \prod_{h \in \operatorname{Fac}(d)} h$이다. (1)의 (i)에 의해 모닉 기약 다항식 $h$가 $d$를 나누는 것은 정확히 $h \mid f$이고 $h \mid g$일 때이다.

**3의 증명.** $p$는 소수이다([[order-of-a-finite-field|유한체의 원소 개수]]의 (1)). $f' = 0$이라 하자. 형식적 도함수의 정의에 의해 모든 자연수 $n$에서 $n \cdot \operatorname{coef}_n(f) = 0$이고, [[characteristic-of-a-ring|환의 표수]]의 (3)에 의해 $\operatorname{coef}_n(f) \ne 0$이면 $p \mid n$이다. 따라서 $0$ 이상인 정수 $N$과 $a_0, \dots, a_N \in F$가 있어 $f = \sum_{j=0}^{N} a_j X^{pj}$이다. [[frobenius-map|프로베니우스 사상]]의 (3)에 의해 $j$마다 $b_j^p = a_j$인 $b_j \in F$가 정확히 하나 있다. $u = \sum_{j=0}^{N} b_j X^j$로 두자. 환의 표수의 (5)의 (ii)를 단사인 상수 다항식의 준동형 $F \to F[X]$에 쓰면 $\operatorname{char} F[X] = p$이므로 $F[X]$에서도 $p$제곱은 환 준동형이다(프로베니우스 사상의 (1)). 따라서
$$
u^p = \sum_{j=0}^{N} (b_j X^j)^p = \sum_{j=0}^{N} a_j X^{pj} = f
$$
이다. 거꾸로 $f = u^p$이면 형식적 도함수의 (4)에 의해 $f' = p \cdot (u^{p-1}u')$이고, $\operatorname{char} F[X] = p$이므로 이것은 $0$이다. $\deg f \ge 1$이면 $u \ne 0$이고 [[degree-of-a-polynomial|다항식의 차수]]의 (6)을 $p$개의 인수에 되풀이해 쓰면 $\deg f = p \deg u$이다. $p \ge 2$이고 $\deg u \ge 1$이므로 $\deg u < \deg f$이다.

$g$가 기약이고 $g' = 0$이면 $g = u^p = u \cdot u^{p-1}$이다. $\deg u \ge 1$이고 $p - 1 \ge 1$이므로 두 인수의 차수가 모두 $1$ 이상이고, 기약 다항식의 (2)에 의해 $g$는 기약이 아니다. 모순이므로 $g' \ne 0$이다. 형식적 도함수의 (1)에 의해 $\deg g' < \deg g$이므로 $g \nmid g'$이다.

**4의 증명.** 기약 다항식 $g$가 $g^2 \mid f$를 만족한다고 하자. $f = g^2 v$이면 곱의 법칙(형식적 도함수의 (3))에 의해
$$
f' = 2 \cdot (g g' v) + g^2 v'
$$
이므로 $g \mid f'$이다. $g$의 최고차계수의 역원을 곱한 모닉 다항식이 $f$와 $f'$을 함께 나누고 $1$이 아니므로 $f$와 $f'$은 서로소가 아니다. 거꾸로 $f$와 $f'$이 서로소가 아니면 $1$이 아닌 모닉 다항식이 둘을 함께 나누고, 그 차수는 $1$ 이상이므로 그것을 나누는 모닉 기약 다항식 $h$가 있다(기약 다항식으로의 분해의 (1)). $f = hv$라 하면 $f' = h'v + hv'$이므로 $h \mid h'v$이다. (3)에 의해 $h \nmid h'$이므로 [[irreducible-polynomial-and-maximal-ideal|기약 다항식과 극대 아이디얼]]의 (5)에 의해 $h \mid v$이고, $h^2 \mid f$이다. 뒤의 조건이 $\gcd(f, f') = 1$과 같다는 것은 (1)의 (i)이다.

**5의 증명.** $h \in \operatorname{Fac}(f)$이고 $e = e_h$라 하자. $f = h^e v$이고 $h \nmid v$이다. 곱의 법칙과 거듭제곱의 도함수에 의해
$$
f' = h^{e-1}\bigl(e \cdot (h'v) + hv'\bigr)
$$
이다. $p \mid e$이면 $e \cdot (h'v) = 0$이므로 $h^e \mid f'$이고, 따라서 $h^e \mid d$이다. $p \nmid e$이면 $e \cdot (h'v) = (e \cdot 1)h'v$이고 $e \cdot 1$은 영이 아닌 상수이다. (3)에 의해 $h \nmid h'$이므로 $h$는 이것을 나누지 않고, 괄호 안을 나누지 않는다. 그러므로 $h^{e-1} \mid f'$이고 $h^e \nmid f'$이다. 이때 $h^{e-1} \mid d$이고 $h^e \nmid d$이다. $d \mid f$이므로 $h^{e+1} \nmid d$이고, $d$의 모닉 기약 인수는 $f$의 것이다. (2)의 (i)을 $d$에 쓰면 $d$에서 $h$의 지수는 $p \mid e_h$이면 $e_h$, $p \nmid e_h$이면 $e_h - 1$이다($0$이면 $h$는 $d$의 인수가 아니다). $f = dw$에서 $d$를 소거하면 $w$는 $c$와 $p \nmid e_h$인 $h$의 곱이다. (2)의 (iii)에 의해 $w$는 제곱 인수가 없다.

(ii) 기약 다항식과 극대 아이디얼의 (5)에 의해 $dw$를 나누는 모닉 기약 다항식은 $d$나 $w$를 나누고, 거꾸로 $d$나 $w$의 인수는 $f$의 인수이다. $f' \ne 0$이면 $d \mid f'$이고 [[formal-derivative|형식적 도함수]]의 (1)에 의해 $\deg d \le \deg f' < \deg f$이다.
:::

## 예시와 반례

:::example[법 $2$의 정수 위의 $X^3 + X + 1$과 $X^2 + 1$]
$F = \mathbb{Z}_2$이고 계수의 대괄호는 생략합니다. $f = X^3 + X + 1$이면 $f' = 3X^2 + 1 = X^2 + 1$입니다. $f = X(X^2 + 1) + 1$이므로 나머지가 $1$이고 $\gcd(f, f') = \gcd(f', 1) = 1$입니다. $f$는 제곱 인수가 없습니다. $f = X^2 + 1$이면 $f' = 2X = 0$이고, 실제로 $X^2 + 1 = (X + 1)^2$입니다. (3)의 $u$는 $X + 1$입니다.
:::

:::example[법 $3$의 정수 위의 $X^4 + X^3$]
$f = X^4 + X^3 = X^3(X + 1)$이면 $f' = 4X^3 + 3X^2 = X^3$입니다. 따라서 $d = \gcd(f, f') = X^3$이고 몫은 $w = X + 1$입니다. $f' \ne 0$인데도 $w$에는 $f$의 기약 인수 $X$가 나타나지 않습니다. $X$의 지수 $3$이 $p = 3$의 배수이기 때문입니다. $X$는 $d$에서 찾습니다. $d' = 0$이므로 $d = X^3$은 (3)에 의해 $u^3$ 꼴이고 $u = X$입니다.
:::

:::counterexample[유리함수를 계수로 하는 $X^2 - T$]
$D = \mathbb{Z}_2[T]$의 [[field-of-fractions|분수체]]를 $K$라 하고 $f = X^2 - T \in K[X]$를 봅니다($D$의 원소를 $K$의 원소로 읽었습니다). $f$가 $K$에 근 $a/b$를 가지면 $a, b \in D$, $b \ne 0$이고 $a^2 = T b^2$입니다. 왼쪽의 차수는 짝수이고 오른쪽의 차수는 홀수이므로 그런 근은 없습니다. 차수가 $2$이므로 $f$는 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 기약이고 제곱 인수가 없습니다. 그런데 $f' = 2X = 0$이므로 $\gcd(f, f') = f \ne 1$입니다. $K$는 표수가 $2$이지만 유한체가 아니고, $T$의 제곱근이 $K$에 없습니다. (3)의 증명이 멈추는 곳이 바로 여기입니다.
:::

:::counterexample[근이 없지만 제곱 인수가 있는 $(X^2 + 1)^2$]
법 $3$의 정수 위에서 $X^2 + 1$은 $0$, $1$, $2$에서 값이 $1$, $2$, $2$이므로 근이 없고 기약입니다. $f = (X^2 + 1)^2$은 $\mathbb{Z}_3$ 안에 근도 중근도 없지만 제곱 인수가 있습니다. 중근만 살펴서는 되풀이된 이차 인수를 놓칩니다.
:::

## 확인 질문

:::check[$F$가 원소가 $q$개인 유한체일 때 $X^q - X$에 제곱 인수가 있습니까?]
없습니다. $q$는 $p = \operatorname{char} F$의 거듭제곱이고 지수가 $1$ 이상이므로 $(X^q - X)' = -1$입니다. 영이 아닌 상수와는 서로소이므로 (4)에 의해 제곱 인수가 없습니다.
:::

:::check[$f$가 영이 아닌 상수 다항식이면 (4)의 두 조건은 어떻게 됩니까?]
둘 다 참입니다. 상수 다항식을 나누는 기약 다항식은 없으므로 $f$는 제곱 인수가 없습니다. $f' = 0$이고 $\gcd(f, 0)$은 $f$에 그 역원을 곱한 $1$입니다.
:::
