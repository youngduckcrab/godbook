---
title: 분수체 위의 다항식과 원시 다항식
title_en: Polynomials over the Field of Fractions and Primitive Polynomials
aliases: [UFD 위의 가우스 보조정리의 따름정리, 분수체 위의 분해를 정역 위로 옮기기, Gauss lemma corollaries]
kind: theorem
field: ring-theory
msc: ["13F20", "13F15", "12E05"]
level: undergrad
summary: D 가 유일 인수분해 정역이고 (K, j) 가 D 의 분수체 꼴의 쌍이면, K 위의 영이 아닌 다항식은 K 의 0 이 아닌 원소와 원시 다항식의 계수를 j 로 옮긴 것의 곱이고, 원시 다항식 f 가 K[X] 에서 g 를 나누면 D[X] 에서도 나눈다. 그래서 K[X] 에서의 분해는 같은 차수의 D[X] 에서의 분해로 옮겨지고, 차수가 1 이상인 원시 다항식이 D[X] 의 기약원인 것은 정확히 K 위에서 기약일 때이다. D = ℤ, K = ℚ 이면 다항식환과 체의 가우스 보조정리와 같은 결론이다.
requires: [prime-number, strong-induction, ring, ring-examples, integral-domain, field, ring-homomorphism, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, divisibility-in-integral-domains, irreducible-polynomial, rational-numbers-field, gauss-lemma, universal-property-of-field-of-fractions, rationals-as-field-of-fractions, common-denominator-in-field-of-fractions, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, primitive-polynomial, gauss-lemma-for-ufd]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, 소절 Factorization in D[x], Theorem 18.24 (p.232), Lemma 18.25, Lemma 18.26, Corollary 18.27, Corollary 18.28, Theorem 18.29 의 증명 (p.233)"
    checked: original
    note: "출처 Lemma 18.26(p.233)은 D 가 ufd 이고 F 가 그 분수체일 때 p(x) ∈ D[x] 가 F[x] 에서 f(x)g(x) 이면 같은 차수의 f1(x), g1(x) ∈ D[x] 로 p(x) = f1(x)g1(x) 라는 것이고, 이 항목의 (4)이다. 출처의 증명은 'it must be the case that ab | a1 b1 by Gauss’s Lemma' 에서 Theorem 18.24(원시 다항식의 곱은 원시)와 함께, content 가 연관원을 빼면 하나라는 것을 증명 없이 쓰고, 마지막에 얻는 것은 'p(x) = cf1(x)g1(x)' 라서 진술의 꼴과 c 만큼 다르다(cf1 을 새 f1 으로 읽어야 한다). 이 항목은 content 를 쓰지 않고, (2)(원시 다항식 f 와 κ(d)g = fh 이면 d 가 h 의 모든 계수를 나눈다)를 d 의 길이에 대한 강한 귀납으로 보인 뒤 (3)과 (4)를 얻었다. (4)는 출처보다 강하게 두 인수를 K 의 같은 원소 u 와 그 역원으로 옮긴다는 것까지 진술한다. 출처 Corollary 18.27 은 원시 다항식이 F[x] 에서 기약인 것과 D[x] 에서 기약인 것이 같다는 것이고, 이 항목의 (5)이다. 출처는 원시 다항식의 차수가 0 인 경우를 따로 말하지 않는다(그때는 원시 다항식이 가역원이라 양쪽 모두 기약이 아니다). 이 항목은 차수가 1 이상인 경우만 진술한다. 출처 Corollary 18.28(모닉 p(x))은 (4)를 모닉 다항식에 쓴 것이다. 출처는 D 를 분수체 안에 동일시해 'af(x) 가 D[x] 에 있다' 고 쓰고, 이 항목은 동일시하지 않고 분수체 꼴의 쌍 (K, j) 와 계수 사상 g^j 로 진술한다. (1)의 꼴(영이 아닌 K[X] 의 원소 = K 의 원소 × 원시 다항식)은 출처 Lemma 18.26 과 Theorem 18.29 의 증명이 af(x) = a1 f1(x) 로 쓰는 단계를 진술로 올린 것이다."
  - ref: judson-abstract-algebra
    loc: "17.3절 Irreducible Polynomials, Lemma 17.13 과 그 증명, Theorem 17.14 (p.216), Corollary 17.15 와 Example 17.16 (p.217)"
    checked: original
    note: "출처 Theorem 17.14 는 모닉인 p(x) ∈ Z[x] 가 Q[x] 에서 차수가 더 작은 두 다항식의 곱이면 같은 차수의 모닉 정수 계수 다항식의 곱이라는 것이다. 이 항목의 (6)은 (4)를 D = ℤ, K = ℚ 에 쓴 것이 다항식환과 체 강의의 가우스 보조정리(gauss-lemma)의 (1)과 같은 결론이라는 것이고, 그 (1)은 출처 Theorem 17.14 를 모닉을 가정하지 않는 꼴로 넓힌 것이다. 출처 Lemma 17.13(p.216)은 p(x) ∈ Q[x] 를 서로소인 정수 r, s 와 서로소인 정수 계수 a0, …, an 으로 (r/s)(a0 + a1x + ⋯ + anxn) 꼴로 쓸 수 있다는 것이고, (1)을 D = ℤ, K = ℚ 에서 진술한 것과 같은 내용이다. 그 증명(분모를 곱해 정수 계수로 만든 뒤 계수의 최대공약수를 묶어 낸다)은 예시 '유리수 계수 다항식을 유리수와 원시 다항식의 곱으로 쓰기' 의 계산과 같은 발상이다. 확인 질문 '$X^2 + X + 1$은 $\\mathbb{Z}[X]$의 기약원인가?' 와 반례 '$\\mathbb{Q}$ 위에서 기약이지만 $\\mathbb{Z}[X]$의 기약원이 아닌 $2X^2 + 4$' 에서 모닉 다항식의 유리수 근의 후보를 상수항을 나누는 정수로 좁혀 값을 보는 것은 출처 Corollary 17.15 와 Example 17.16(p.217, 후보 ±1 에서 p(1) = 1, p(−1) = 3)과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 Judson 18.26 의 'by Gauss’s Lemma' 와 18.29 의 m = s 를 원문으로 확인하고, 정역 위의 가우스 보조정리의 가정을 따졌다."
added: 2026-12-03
---

:::statement
$D$가 [[unique-factorization-domain|유일 인수분해 정역]]이고 $(K, j)$가 [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (4)의 뜻으로 $D$의 분수체 꼴의 쌍이라 하자. $0$, $1$, 곱, 역원 $x^{-1}$은 [[ring|환]]과 [[field|가역원과 체]]의 표기이다. 다항식환 $D[X]$, $K[X]$, 계수 $\operatorname{coef}_n$, 상수 다항식 $\kappa(c)$와 읽는 약속, 나누어떨어짐 $g \mid f$는 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$는 [[degree-of-a-polynomial|다항식의 차수]]의 것이다. $g \in D[X]$에 대하여 $g^j$는 [[evaluation-homomorphism|대입 준동형]]의 계수 사상으로 $g$의 계수를 $j$로 옮긴 $K[X]$의 다항식이다(분수체의 보편 성질의 (1)에 의해 $j(1) = 1$이다). 기약원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이고, "$K$ 위에서 기약"은 [[irreducible-polynomial|기약 다항식]]의 뜻이며, "모든 계수를 나눈다"와 원시 다항식은 [[primitive-polynomial|원시 다항식]]의 것이다.

1. ($K[X]$의 원소의 꼴) $A \in K[X]$, $A \ne 0$이면, $x \ne 0$인 $x \in K$와 원시 다항식 $a \in D[X]$가 있어 $A = \kappa(x)\, a^j$이고 $\deg a = \deg A$이다.
2. (계수를 나누는 원소) $f \in D[X]$가 원시 다항식이고, $d \in D$, $d \ne 0$이며 $g, h \in D[X]$가 $\kappa(d) g = fh$를 만족하면, $d$는 $h$의 모든 계수를 나눈다. 따라서 $h = \kappa(d) h'$인 $h' \in D[X]$가 정확히 하나 있고, 이 $h'$에 대하여 $g = f h'$이다.
3. ($D[X]$에서 나누기) $f \in D[X]$가 원시 다항식이고 $g \in D[X]$이며 $K[X]$에서 $f^j \mid g^j$이면, $D[X]$에서 $f \mid g$이다.
4. (분해를 $D$ 위로 옮기기) $f \in D[X]$이고 $A, B \in K[X]$가 영다항식이 아니며 $f^j = AB$이면, $u \ne 0$인 $u \in K$와 $a, b \in D[X]$가 있어
   $$\kappa(u) A = a^j, \qquad \kappa(u^{-1}) B = b^j$$
   이고, $f = ab$, $\deg a = \deg A$, $\deg b = \deg B$이다. 이때 $a$는 원시 다항식으로 잡을 수 있다.
5. (기약성) $f \in D[X]$가 원시 다항식이고 $\deg f \ge 1$이면, $f$가 $D[X]$의 기약원인 것은 정확히 $f^j$가 $K$ 위에서 기약일 때이다.
6. (정수와 유리수) [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (4)에 의해 $\mathbb{Z}$([[ring-examples|환의 예]]의 (1))는 유일 인수분해 정역이고, [[rationals-as-field-of-fractions|정수의 분수체와 유리수체]]의 (1)에 의해 포함 함수 $j : \mathbb{Z} \to \mathbb{Q}$에 대한 $(\mathbb{Q}, j)$는 $\mathbb{Z}$의 분수체 꼴의 쌍이다. 이 쌍에서 모든 $f \in \mathbb{Z}[X]$에 대하여 $f^j = f$이다. 따라서
   - (i) $f \in \mathbb{Z}[X]$이고 $A, B \in \mathbb{Q}[X]$가 영다항식이 아니며 $f = AB$이면, $uA \in \mathbb{Z}[X]$이고 $u^{-1} B \in \mathbb{Z}[X]$인 $0$이 아닌 유리수 $u$가 있다. 이것은 [[gauss-lemma|가우스 보조정리]]의 (1)의 결론과 같다.
   - (ii) $f \in \mathbb{Z}[X]$가 원시 다항식이고 $\deg f \ge 1$이면, $f$가 $\mathbb{Z}[X]$의 기약원인 것은 정확히 $f$가 $\mathbb{Q}$ 위에서 기약일 때이다.
:::

:::english
Let $D$ be a unique factorization domain and let $(K, j)$ be a pair of fraction-field type for $D$ in the sense of (4) of the universal property of the field of fractions. We use the notation of rings and of units and fields for $0$, $1$, products and inverses $x^{-1}$. The polynomial rings $D[X]$, $K[X]$, the coefficients $\operatorname{coef}_n$, constant polynomials $\kappa(c)$ with the reading convention, and divisibility $g \mid f$ are as in polynomial rings, and the degree $\deg$ is as in the degree of a polynomial. For $g \in D[X]$, $g^j$ is the polynomial in $K[X]$ obtained by transporting the coefficients of $g$ by $j$ via the coefficient map of the evaluation homomorphism (by (1) of the universal property of the field of fractions, $j(1) = 1$). Irreducible elements are as in divisibility in integral domains, "irreducible over $K$" is meant in the sense of irreducible polynomials, and "divides all coefficients" and primitive polynomials are as in primitive polynomials.

1. (The form of elements of $K[X]$) If $A \in K[X]$ and $A \ne 0$, then there are $x \in K$ with $x \ne 0$ and a primitive polynomial $a \in D[X]$ such that $A = \kappa(x)\, a^j$ and $\deg a = \deg A$.
2. (Elements dividing coefficients) If $f \in D[X]$ is primitive, $d \in D$ with $d \ne 0$, and $g, h \in D[X]$ satisfy $\kappa(d) g = fh$, then $d$ divides all coefficients of $h$. Hence there is exactly one $h' \in D[X]$ with $h = \kappa(d) h'$, and for this $h'$ we have $g = f h'$.
3. (Dividing in $D[X]$) If $f \in D[X]$ is primitive, $g \in D[X]$, and $f^j \mid g^j$ in $K[X]$, then $f \mid g$ in $D[X]$.
4. (Moving a factorization down to $D$) If $f \in D[X]$, $A, B \in K[X]$ are nonzero, and $f^j = AB$, then there are $u \in K$ with $u \ne 0$ and $a, b \in D[X]$ such that
   $$\kappa(u) A = a^j, \qquad \kappa(u^{-1}) B = b^j,$$
   and $f = ab$, $\deg a = \deg A$, $\deg b = \deg B$. Here $a$ can be chosen primitive.
5. (Irreducibility) If $f \in D[X]$ is primitive and $\deg f \ge 1$, then $f$ is an irreducible element of $D[X]$ if and only if $f^j$ is irreducible over $K$.
6. (Integers and rationals) By (4) of the uniqueness of factorizations when irreducibles are prime, $\mathbb{Z}$ is a unique factorization domain, and by (1) of the rationals as the field of fractions of the integers, $(\mathbb{Q}, j)$ for the inclusion $j : \mathbb{Z} \to \mathbb{Q}$ is a pair of fraction-field type for $\mathbb{Z}$. For this pair, $f^j = f$ for every $f \in \mathbb{Z}[X]$. Hence
   - (i) if $f \in \mathbb{Z}[X]$, $A, B \in \mathbb{Q}[X]$ are nonzero and $f = AB$, then there is a nonzero rational number $u$ with $uA \in \mathbb{Z}[X]$ and $u^{-1} B \in \mathbb{Z}[X]$; this is the same conclusion as (1) of Gauss's lemma;
   - (ii) if $f \in \mathbb{Z}[X]$ is primitive and $\deg f \ge 1$, then $f$ is an irreducible element of $\mathbb{Z}[X]$ if and only if $f$ is irreducible over $\mathbb{Q}$.
:::

## 직관

유리수 계수 다항식은 분모를 통분해 정수 계수 다항식으로 만들고, 다시 계수의 공통 인수를 묶어 내면 "유리수 × 원시 다항식"이 됩니다. (1)은 이것을 유일 인수분해 정역과 그 분수체 꼴의 쌍에서 말한 것입니다. 이 꼴이 있으면 $K[X]$의 다항식에서 상수 부분과 원시 부분을 나눠 볼 수 있습니다.

(2)가 이 항목의 중심입니다. 원시 다항식 $f$와의 곱 $fh$를 $d$가 계수마다 나누면 $d$는 $h$를 나눌 수밖에 없다는 것입니다. $d$를 소원 하나씩 떼어 보면, 떼어 낸 소원 $p$가 $fh$의 모든 계수를 나누므로 [[gauss-lemma-for-ufd|UFD 위의 가우스 보조정리]]의 (1)에 의해 $f$나 $h$의 모든 계수를 나누는데, $f$는 원시라서 $h$ 쪽입니다. (3)은 분모를 없앤 뒤 (2)를 쓰면 $K[X]$의 나누어떨어짐이 $D[X]$로 내려온다는 것이고, (4)는 이것으로 $K[X]$의 분해를 차수를 그대로 둔 채 $D[X]$의 분해로 바꿉니다.

(5)에서 원시라는 가정은 "$D[X]$에서 기약이면" 쪽이 아니라 "$K$ 위에서 기약이면" 쪽에서 쓰입니다. $K[X]$에서는 $0$이 아닌 상수가 모두 가역원이라 상수 인수가 보이지 않지만, $D[X]$에서는 가역원이 아닌 상수 인수가 분해를 만들 수 있기 때문입니다. (6)은 이 모든 것을 $\mathbb{Z}$와 $\mathbb{Q}$에 쓴 것이고, (i)은 다항식환과 체 강의의 가우스 보조정리의 (1)을 다른 길로 다시 얻습니다.

## 증명

:::idea
(1)은 공분모와 원시 다항식으로 쓰기를 잇는다. (2)는 $d$의 길이에 대한 강한 귀납이고, 소원 하나를 떼어 낼 때 UFD 위의 가우스 보조정리의 (1)을 쓴다. (3)은 공분모로 $K[X]$의 몫을 $D[X]$로 옮긴 뒤 (2)를 쓰고, (4)는 (1)과 (3)으로, (5)는 (4)와 차수로 보인다.
:::

:::hint
(2)에서 $d$가 가역원이 아니면 소원 $p \mid d$를 잡으세요. $p$는 $\kappa(d) g$의 모든 계수를 나누므로 $fh$의 모든 계수를 나눕니다.
:::

:::hint
(4)에서 (1)로 $A = \kappa(x) a^j$라 쓰면 $f^j = a^j \bigl(\kappa(x) B\bigr)$이므로 (3)을 쓸 수 있습니다. $u = x^{-1}$로 두어 보세요.
:::

:::proof
**쓰는 사실.** $K$는 체이므로 [[field|가역원과 체]]의 (3)에 의해 정역이고, [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $D[X]$와 $K[X]$는 정역이므로 [[integral-domain|정역]]의 (1)의 소거법칙을 두 환에서 쓴다. [[polynomial-ring|다항식환]]의 (3)의 (i)에 의해 $\kappa$는 환 준동형이므로 $\kappa(y)\kappa(z) = \kappa(yz)$, $\kappa(1) = 1$이다. 분수체의 보편 성질의 (1)에 의해 $j(1) = 1$이고 $c \ne 0$이면 $j(c) \ne 0$이며, $j$는 단사이다. 그래서 [[evaluation-homomorphism|대입 준동형]]의 (3)에 의해 $j$의 계수 사상은 환 준동형이고 상수 다항식 $c$를 $j(c)$로 보내므로 $(\kappa(c) g)^j = \kappa(j(c))\, g^j$이며, (3)의 (i)과 (ii)에 의해 계수 사상은 단사이고 영이 아닌 $g$에서 $\deg g^j = \deg g$이다. 다항식의 차수의 (7)에 의해 $D[X]$의 가역원은 정확히 $c \in D^{\times}$인 상수 다항식 $c$이고, $K[X]$의 가역원은 정확히 영이 아닌 상수 다항식이다.

**1.** [[common-denominator-in-field-of-fractions|분수체에서의 공분모]]의 (2)에 의해 $d \ne 0$인 $d \in D$와 $g \in D[X]$가 있어 $\kappa(j(d)) A = g^j$이고, $A \ne 0$이므로 $g \ne 0$, $\deg g = \deg A$이다. [[primitive-polynomial|원시 다항식]]의 (4)에 의해 $c \ne 0$인 $c \in D$와 원시 다항식 $a$가 있어 $g = \kappa(c) a$이고 $\deg a = \deg g$이다. 그러면
$$\kappa(j(d))\, A = g^j = \kappa(j(c))\, a^j$$
이다. $j(d) \ne 0$은 $K$의 가역원이므로 양변에 $\kappa(j(d)^{-1})$을 곱하면 $A = \kappa(x)\, a^j$이고, 여기서 $x = j(d)^{-1} j(c)$이다. $j(c) \ne 0$이고 $K$는 정역이므로 $x \ne 0$이다. 또 $\deg a = \deg g = \deg A$이다.

**2.** $f$를 고정한다. $D$의 $0$이 아닌 원소의 길이는 [[unique-factorization-domain|유일 인수분해 정역]]의 (2)의 것이다. $0$ 이상인 정수 $m$마다 명제 $S_m$을 "길이가 $m$인 모든 $d \in D$와 $\kappa(d) g = fh$인 모든 $g, h \in D[X]$에 대하여 $d$는 $h$의 모든 계수를 나눈다"로 둔다. [[strong-induction|강한 귀납법]]을 $m = 0$, $r = 0$으로 쓴다.

기초 단계: $d$의 길이가 $0$이면 유일 인수분해 정역의 (2)의 (i)에 의해 $d \in D^{\times}$이고, [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (3)에 의해 $d$는 $D$의 모든 원소를 나누므로 $h$의 모든 계수를 나눈다.

귀납 단계: $k \ge 0$이고 $S_0, \dots, S_k$가 참이라 하자. $d$의 길이가 $k + 1$이고 $\kappa(d) g = fh$라 하자. 유일 인수분해 정역의 (2)의 (i)에 의해 $d \notin D^{\times}$이므로, 유일 인수분해 정역의 (3)에 의해 $p \mid d$인 기약원 $p$가 있고, [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)에 의해 $p$는 소원이다. $d = pd'$이라 하면 $d' \ne 0$이고, 유일 인수분해 정역의 (2)의 (iv)에 의해 $d'$의 길이는 $k$이다. 다항식환의 (3)의 (iii)에 의해 모든 $n$에서 $\operatorname{coef}_n(fh) = \operatorname{coef}_n(\kappa(d) g) = d\operatorname{coef}_n(g)$이고 $p \mid d$이므로, 다항식환의 (6)의 (iii)에 의해 $p$는 $fh$의 모든 계수를 나눈다. [[gauss-lemma-for-ufd|UFD 위의 가우스 보조정리]]의 (1)에 의해 $p$는 $f$의 모든 계수를 나누거나 $h$의 모든 계수를 나누는데, $f$는 원시이므로 앞의 것은 아니다. 따라서 $p$는 $h$의 모든 계수를 나누고, 원시 다항식의 (1)에 의해 $h = \kappa(p) h_1$이고 모든 $n$에서 $\operatorname{coef}_n(h) = p\operatorname{coef}_n(h_1)$인 $h_1 \in D[X]$가 있다. 그러면
$$
\begin{aligned}
\kappa(p)\bigl(\kappa(d') g\bigr) &= \kappa(d) g \\
&= fh = \kappa(p)(f h_1)
\end{aligned}
$$
이고, $\kappa(p) \ne 0$이므로 소거하면 $\kappa(d') g = f h_1$이다. $S_k$에 의해 $d'$은 $h_1$의 모든 계수를 나눈다. 곧 모든 $n$에서 $\operatorname{coef}_n(h_1) = d' e_n$인 $e_n \in D$가 있고, $\operatorname{coef}_n(h) = p d' e_n = d e_n$이므로 $d$는 $h$의 모든 계수를 나눈다. 이것으로 $S_{k+1}$이 성립한다.

$D$의 $0$이 아닌 모든 원소는 길이를 가지므로 앞부분이 성립한다. 원시 다항식의 (1)에 의해 $h = \kappa(d) h'$인 $h' \in D[X]$가 정확히 하나 있다. 그러면 $\kappa(d) g = f\kappa(d) h' = \kappa(d)(f h')$이고, $\kappa(d) \ne 0$을 소거하면 $g = f h'$이다.

**3.** $g^j = f^j Q$인 $Q \in K[X]$가 있다. $Q = 0$이면 $g^j = 0$이고 계수 사상이 단사이므로 $g = 0$이며, 다항식환의 (6)의 (i)에 의해 $f \mid 0$이다. $Q \ne 0$이라 하자. 공분모의 (2)에 의해 $d \ne 0$인 $d \in D$와 $h \in D[X]$가 있어 $\kappa(j(d)) Q = h^j$이다. 그러면
$$
\begin{aligned}
(\kappa(d) g)^j &= \kappa(j(d))\, g^j = \kappa(j(d))\, f^j Q \\
&= f^j h^j = (fh)^j
\end{aligned}
$$
이고, 계수 사상이 단사이므로 $\kappa(d) g = fh$이다. (2)에 의해 $g = f h'$인 $h' \in D[X]$가 있으므로 $D[X]$에서 $f \mid g$이다.

**4.** (1)에 의해 $x \ne 0$인 $x \in K$와 원시 다항식 $a \in D[X]$가 있어 $A = \kappa(x) a^j$이고 $\deg a = \deg A$이다. 그러면 $f^j = AB = a^j\bigl(\kappa(x) B\bigr)$이므로 $K[X]$에서 $a^j \mid f^j$이고, (3)에 의해 $f = ab$인 $b \in D[X]$가 있다. 따라서 $a^j b^j = (ab)^j = f^j = a^j\bigl(\kappa(x) B\bigr)$이다. $A \ne 0$이므로 $a \ne 0$이고 $a^j \ne 0$이니, 소거하면 $b^j = \kappa(x) B$이다. $u = x^{-1}$로 두면 $u \ne 0$이고 $\kappa(u) A = \kappa(x^{-1} x) a^j = a^j$, $\kappa(u^{-1}) B = \kappa(x) B = b^j$이다. $\deg a = \deg A$는 위에서 보였고, $B \ne 0$이고, 다항식의 차수의 (2)에 의해 $\kappa(x)$는 차수가 $0$이고 최고차계수 $x \ne 0$이 $K$의 가역원이므로, 다항식의 차수의 (5)에 의해 $b^j = \kappa(x) B \ne 0$, $\deg b^j = \deg B$이다. 따라서 $b \ne 0$이고 $\deg b = \deg b^j = \deg B$이다. 이 $a$는 원시이다.

**5.** $f$는 원시이므로 $f \ne 0$이고, $f^j \ne 0$, $\deg f^j = \deg f \ge 1$이다. $\deg f \ge 1$이므로 $f$는 $D[X]$의 가역원이 아니다.

$f^j$가 $K$ 위에서 기약이라 하자. [[irreducible-polynomial|기약 다항식]]의 (1)에 의해 $f^j$는 정역 $K[X]$의 기약원이다. $f = gh$인 $g, h \in D[X]$를 잡자. $f \ne 0$이므로 $g \ne 0$, $h \ne 0$이고, $f^j = g^j h^j$이므로 $g^j$와 $h^j$ 가운데 하나는 $K[X]$의 가역원, 곧 영이 아닌 상수 다항식이다. $g^j$가 그렇다고 하자($h^j$이면 $g$와 $h$를 바꿔 같은 논법을 쓴다). $\deg g = \deg g^j = 0$이므로 다항식의 차수의 (2)에 의해 $g = \kappa(c)$이고 $c \ne 0$인 $c \in D$가 있다. $f = \kappa(c) h$이므로 원시 다항식의 (1)에 의해 $c$는 $f$의 모든 계수를 나누고, 원시 다항식의 (3)의 (i)에 의해 $c \in D^{\times}$이다. 따라서 $g$는 $D[X]$의 가역원이다. $f$는 $0$도 가역원도 아니고 $f = gh$이면 $g$나 $h$가 가역원이므로 $f$는 $D[X]$의 기약원이다.

거꾸로 $f$가 $D[X]$의 기약원이라 하자. $f^j$가 $K$ 위에서 기약이 아니라고 하면, 기약 다항식의 (2)에 의해 $f^j = AB$이고 $\deg A \ge 1$, $\deg B \ge 1$인 영이 아닌 $A, B \in K[X]$가 있다. (4)에 의해 $f = ab$이고 $\deg a = \deg A \ge 1$, $\deg b = \deg B \ge 1$인 $a, b \in D[X]$가 있다. 차수가 $1$ 이상이므로 $a$도 $b$도 $D[X]$의 가역원이 아니고, 이것은 $f$가 기약원이라는 것에 어긋난다. 따라서 $f^j$는 $K$ 위에서 기약이다.

**6.** 앞의 두 문장은 인용한 항목의 진술 그대로이다. [[rational-numbers-field|유리수체]]의 (1)에 의해 $\mathbb{Z}$는 $1$을 포함하는 $\mathbb{Q}$의 부분환이고 같은 항목의 (4)에 의해 $\mathbb{Z}[X] \subseteq \mathbb{Q}[X]$이며 $j$는 그 포함 함수이므로, 대입 준동형의 (8)에 의해 모든 $f \in \mathbb{Z}[X]$에서 $f^j = f$이다. (i) (4)를 이 쌍에 쓰면 $u \ne 0$인 $u \in \mathbb{Q}$와 $a, b \in \mathbb{Z}[X]$가 있어 $\kappa(u) A = a^j = a$, $\kappa(u^{-1}) B = b^j = b$이고, 읽는 약속에 의해 이것은 $uA \in \mathbb{Z}[X]$, $u^{-1} B \in \mathbb{Z}[X]$를 뜻한다. (ii)는 (5)를 이 쌍에 쓰고 $f^j = f$를 넣은 것이다.
:::

## 예시와 반례

:::example[유리수 계수 다항식을 유리수와 원시 다항식의 곱으로 쓰기]
$(\mathbb{Q}, j)$는 (6)의 쌍이고 $A = \tfrac{2}{3}X^2 + \tfrac{4}{9}X - \tfrac{2}{9}$라 하자. (1)의 증명을 따르면 분모를 없애는 $d = 9$에서 $9A = 6X^2 + 4X - 2$이고, 소수 $2$가 모든 계수를 나누므로 $6X^2 + 4X - 2 = 2(3X^2 + 2X - 1)$입니다. 소수 $p$가 $3$과 $2$를 나누면 $p \mid 3 - 2 = 1$이 되어 어긋나므로 [[primitive-polynomial|원시 다항식]]의 (6)에 의해 $3X^2 + 2X - 1$은 원시입니다. 따라서 $x = \tfrac{2}{9}$, $a = 3X^2 + 2X - 1$로 $A = \tfrac{2}{9}(3X^2 + 2X - 1)$입니다. 실제로 $\tfrac{2}{9} \cdot 3 = \tfrac{2}{3}$, $\tfrac{2}{9} \cdot 2 = \tfrac{4}{9}$, $\tfrac{2}{9} \cdot (-1) = -\tfrac{2}{9}$입니다.
:::

:::example[유리수 계수 분해를 정수 계수 분해로 옮기기]
$f = 3X^2 + 2X - 1 \in \mathbb{Z}[X]$는 $\mathbb{Q}[X]$에서
$$f = \Bigl(\tfrac{3}{2}X - \tfrac{1}{2}\Bigr)(2X + 2)$$
로 쪼개집니다($\tfrac{3}{2} \cdot 2 = 3$, $\tfrac{3}{2} \cdot 2 - \tfrac{1}{2} \cdot 2 = 2$, $-\tfrac{1}{2} \cdot 2 = -1$). $A = \tfrac{3}{2}X - \tfrac{1}{2}$, $B = 2X + 2$로 두고 (4)의 증명을 따르면 $A = \tfrac{1}{2}(3X - 1)$이므로 $x = \tfrac{1}{2}$, $u = 2$이고, $a = 2A = 3X - 1$, $b = \tfrac{1}{2}B = X + 1$입니다. $f = (3X - 1)(X + 1)$은 정수 계수의 분해이고 두 인수의 차수는 $A$, $B$의 차수와 같습니다.
:::

:::counterexample[$\mathbb{Q}$ 위에서 기약이지만 $\mathbb{Z}[X]$의 기약원이 아닌 $2X^2 + 4$]
$X^2 + 2$는 모닉이므로 [[gauss-lemma|가우스 보조정리]]의 (3)에 의해 유리수 근은 $2$를 나누는 정수 $\pm 1$, $\pm 2$ 가운데 하나여야 하는데, 그 값은 $3$, $6$이라 근이 없습니다. 차수가 $2$이므로 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $X^2 + 2$는 $\mathbb{Q}$ 위에서 기약이고, 기약 다항식의 (3)의 (iii)에 의해 $2X^2 + 4 = 2(X^2 + 2)$도 $\mathbb{Q}$ 위에서 기약입니다. 그런데 $\mathbb{Z}[X]$에서 $2X^2 + 4 = 2 \cdot (X^2 + 2)$이고, [[degree-of-a-polynomial|다항식의 차수]]의 (7)에 의해 $\mathbb{Z}[X]$의 가역원은 상수 $\pm 1$뿐이므로 $2$도 $X^2 + 2$도 가역원이 아닙니다. 그래서 $2X^2 + 4$는 $\mathbb{Z}[X]$의 기약원이 아닙니다. $2X^2 + 4$는 소수 $2$가 모든 계수를 나누어 원시가 아니므로 (5)와 어긋나지 않습니다.
:::

## 확인 질문

:::check[$X^2 + X + 1$은 $\mathbb{Z}[X]$의 기약원인가?]
기약원입니다. 모닉이므로 [[primitive-polynomial|원시 다항식]]의 (2)의 (i)에 의해 원시이고 차수는 $2$입니다. 가우스 보조정리의 (3)에 의해 유리수 근의 후보는 $\pm 1$인데 값이 $3$, $1$이라 근이 없으므로, 기약 다항식의 (5)에 의해 $\mathbb{Q}$ 위에서 기약입니다. (6)의 (ii)에 의해 $\mathbb{Z}[X]$의 기약원입니다.
:::

:::check[$f = 2X$, $d = 2$, $g = X$, $h = 1$이면 $\kappa(d) g = fh$인데 $d$는 $h$의 모든 계수를 나누는가?]
나누지 않습니다. $2 \cdot X = 2X \cdot 1$이지만 $h = 1$의 상수항 $1$을 $2$가 나누지 않습니다. 소수 $2$가 $f = 2X$의 모든 계수를 나누므로 $f$는 원시가 아니고, (2)는 $f$가 원시일 때만 말합니다.
:::
