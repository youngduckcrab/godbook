---
title: UFD 위의 다항식환의 기약원
title_en: Irreducible Elements of a Polynomial Ring over a UFD
aliases: [다항식환의 기약원은 소원이다, "D[X] 의 기약원", "prime elements of D[X]"]
kind: theorem
field: ring-theory
msc: ["13F20", "13F15"]
level: undergrad
summary: D 가 유일 인수분해 정역이고 (K, j) 가 D 의 분수체 꼴의 쌍이면, D 의 소원 p 의 상수 다항식은 D[X] 의 소원이고, 상수 다항식 κ(c) 가 D[X] 의 기약원인 것은 c 가 D 의 기약원일 때이며, 차수가 1 이상인 원시 다항식으로서 계수를 j 로 옮긴 것이 K 위에서 기약인 것은 D[X] 의 소원이다. D[X] 의 기약원은 정확히 이 두 종류이고, 따라서 D[X] 의 기약원은 모두 소원이다.
requires: [ring, integral-domain, field, ring-homomorphism, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, divisibility-in-integral-domains, irreducible-polynomial, principal-ideal-domain, gauss-lemma, universal-property-of-field-of-fractions, rationals-as-field-of-fractions, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, primitive-polynomial, gauss-lemma-for-ufd, primitive-polynomials-over-field-of-fractions]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "17.3절 Irreducible Polynomials, Example 17.11 (p.215); 18.2절 Factorization in Integral Domains, 소절 Factorization in D[x], Corollary 18.27, Theorem 18.29 와 그 증명 (p.233)"
    checked: original
    note: "출처는 D[x] 의 기약원을 이 항목처럼 두 종류로 나누는 진술을 두지 않는다. 출처 Theorem 18.29 의 증명(p.233)은 존재 부분에서 F[x] 의 기약 인수 fi(x) 를 원시 다항식 gi(x) 로 바꾸고 'By Corollary 18.27, each gi(x) is irreducible in D[x]' 라 하며, 유일성 부분에서 두 분해 'a1 ⋯ am f1(x) ⋯ fn(x) = b1 ⋯ br g1(x) ⋯ gs(x)' (모든 인수가 'irreducible in D[x]')에서 ai, bi 를 상수로, fi, gi 를 Corollary 18.27 로 'irreducible in F[x]' 이고 'primitive' 인 다항식으로 다룬다. 이 항목의 (4)는 그 증명이 말없이 쓰는 나눔(D[X] 의 기약원은 D 의 기약원인 상수이거나 차수가 1 이상인 원시 다항식이다)을 진술로 올린 것이다. 출처의 유일성 증명은 F[x] 의 분해의 유일성과 원시 다항식의 비교로 하고, 이 항목은 대신 D[X] 의 기약원이 모두 소원이라는 것((4)의 끝)을 보여 다음 항목이 기약원 분해의 유일성을 4단원의 판정으로 얻게 한다. (2)의 상수 다항식의 기약성은 출처의 증명 첫 문장 'If p(x) is a constant polynomial, then it must have a unique factorization since D is a ufd' 가 증명 없이 쓰는 사실이다. 예시 '$\\mathbb{Z}[X]$의 기약원 $2$, $X$, $X^2 - 3$' 의 X² − 3 이 ℚ 위에서 기약이라는 것은 출처 Example 17.11(p.215)이 x² − 2 가 ℚ 위에서 기약이라고 하는 것과 같은 종류의 다항식이다."
  - ref: stacks-project-algebra
    loc: "Factorization 절, Lemma 0BC1 의 증명, algebra.tex:29594–29595; Examples of spectra of rings 절, Example 00EZ, algebra.tex:4877–4880"
    checked: original
    note: "Stacks Lemma 0BC1 의 증명은 'every prime element of R maps to a prime element of R[x]' 라는 관찰을 증명 없이 쓰고, 이것이 이 항목의 (1)이다. Stacks 의 소원은 0 도 포함하는 정의(Definition 034P)이고 이 항목의 소원은 0 과 가역원을 뺀다. 이 항목의 (1)의 증명은 UFD 위의 가우스 보조정리의 (1)로 했다. Stacks Example 00EZ(Spec ℤ[x] 의 기술)는 ℤ[x] 에서 기약인 상수가 아닌 다항식이 'By Gauss' lemma' ℚ[x] 에서도 기약이라고 적으며, (4)의 (ii)를 D = ℤ 에서 읽은 것의 한 방향과 같은 내용이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 기약원 두 종류 나눔의 출처 부정 주장을 Judson 원문 검색으로 확인하고 예의 수치와 (4)의 경계(상수, 체)를 따졌다."
added: 2026-12-03
---

:::statement
$D$가 [[unique-factorization-domain|유일 인수분해 정역]]이고 $(K, j)$가 [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (4)의 뜻으로 $D$의 분수체 꼴의 쌍이라 하자. 다항식환 $D[X]$, 계수 $\operatorname{coef}_n$, 상수 다항식 $\kappa(c)$와 읽는 약속, 나누어떨어짐은 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$는 [[degree-of-a-polynomial|다항식의 차수]]의 것이다. $g \in D[X]$에 대하여 $g^j$는 [[evaluation-homomorphism|대입 준동형]]의 계수 사상으로 $g$의 계수를 $j$로 옮긴 $K[X]$의 다항식이다. 가역원과 $D^{\times}$는 [[field|가역원과 체]]의 것이고, 기약원과 소원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이며, "$K$ 위에서 기약"은 [[irreducible-polynomial|기약 다항식]]의 뜻이고, "모든 계수를 나눈다"와 원시 다항식은 [[primitive-polynomial|원시 다항식]]의 것이다.

1. (상수 소원) $p$가 $D$의 소원이면 $\kappa(p)$는 $D[X]$의 소원이다.
2. (상수 기약원) $c \in D$에 대하여, $\kappa(c)$가 $D[X]$의 기약원인 것은 정확히 $c$가 $D$의 기약원일 때이다.
3. (원시 소원) $f \in D[X]$가 원시 다항식이고 $\deg f \ge 1$이며 $f^j$가 $K$ 위에서 기약이면 $f$는 $D[X]$의 소원이다.
4. (기약원의 두 종류) $g \in D[X]$가 $D[X]$의 기약원인 것은 정확히 다음 둘 가운데 하나가 성립할 때이다.
   - (i) $D$의 기약원 $c$가 있어 $g = \kappa(c)$이다.
   - (ii) $g$는 원시 다항식이고 $\deg g \ge 1$이며 $g^j$는 $K$ 위에서 기약이다.

   따라서 $D[X]$의 기약원은 모두 $D[X]$의 소원이다.
:::

:::english
Let $D$ be a unique factorization domain and let $(K, j)$ be a pair of fraction-field type for $D$ in the sense of (4) of the universal property of the field of fractions. The polynomial ring $D[X]$, the coefficients $\operatorname{coef}_n$, constant polynomials $\kappa(c)$ with the reading convention, and divisibility are as in polynomial rings, and the degree $\deg$ is as in the degree of a polynomial. For $g \in D[X]$, $g^j$ is the polynomial in $K[X]$ obtained by transporting the coefficients of $g$ by $j$ via the coefficient map of the evaluation homomorphism. Units and $D^{\times}$ are as in units and fields, irreducible and prime elements are as in divisibility in integral domains, "irreducible over $K$" is meant in the sense of irreducible polynomials, and "divides all coefficients" and primitive polynomials are as in primitive polynomials.

1. (Constant primes) If $p$ is a prime element of $D$, then $\kappa(p)$ is a prime element of $D[X]$.
2. (Constant irreducibles) For $c \in D$, $\kappa(c)$ is an irreducible element of $D[X]$ if and only if $c$ is an irreducible element of $D$.
3. (Primitive primes) If $f \in D[X]$ is primitive, $\deg f \ge 1$, and $f^j$ is irreducible over $K$, then $f$ is a prime element of $D[X]$.
4. (Two kinds of irreducibles) An element $g \in D[X]$ is an irreducible element of $D[X]$ if and only if one of the following holds:
   - (i) there is an irreducible element $c$ of $D$ with $g = \kappa(c)$;
   - (ii) $g$ is primitive, $\deg g \ge 1$, and $g^j$ is irreducible over $K$.

   Hence every irreducible element of $D[X]$ is a prime element of $D[X]$.
:::

## 직관

$D[X]$의 기약원은 두 갈래입니다. 하나는 차수가 $0$인 것, 곧 $D$의 기약원을 상수로 본 것이고, 다른 하나는 차수가 $1$ 이상인 것입니다. 차수가 $1$ 이상인 기약원은 계수의 공통 소인수를 묶어 낼 수 없으므로 원시이고, [[primitive-polynomials-over-field-of-fractions|분수체 위의 다항식과 원시 다항식]]의 (5)에 의해 분수체 위에서도 기약입니다. 정수 계수로 말하면 $\mathbb{Z}[X]$의 기약원은 $\pm 2$, $\pm 3$ 같은 상수와, 계수의 공통 소인수가 없고 $\mathbb{Q}$ 위에서 기약인 다항식입니다.

두 갈래 모두 소원이라는 것이 이 항목의 끝 문장입니다. 상수 쪽은 $D$에서 기약원이 소원이라는 것과 [[gauss-lemma-for-ufd|UFD 위의 가우스 보조정리]]로, 원시 쪽은 $K[X]$가 주 아이디얼 정역이라 그 안에서 기약원이 소원이라는 것과, $K[X]$의 나누어떨어짐이 원시 다항식에서는 $D[X]$로 내려온다는 것으로 얻습니다. 원시라는 가정은 이 내려오기에서 쓰입니다.

## 증명

:::idea
(1)은 "상수가 나눈다 = 모든 계수를 나눈다"와 UFD 위의 가우스 보조정리의 (1)이다. (2)는 차수의 덧셈으로 상수의 인수가 상수라는 것을 쓴다. (3)은 $K[X]$에서 $f^j$가 소원임을 보이고 분수체 위의 다항식과 원시 다항식의 (3)으로 내려온다. (4)는 원시 다항식으로 쓰기로 두 경우를 나눈다.
:::

:::hint
(4)에서 $\deg g \ge 1$이면 $g = \kappa(c) g_1$($g_1$ 원시)로 쓰고, $g_1$이 가역원이 아니라는 것에서 $\kappa(c)$가 가역원임을 얻으세요.
:::

:::proof
**쓰는 사실.** [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $D[X]$는 정역이고, 영이 아닌 $g, h$에서 $\deg(gh) = \deg g + \deg h$이다. [[polynomial-ring|다항식환]]의 (3)의 (i)에 의해 $\kappa$는 단사인 환 준동형이고 $\kappa(1) = 1$이다. 다항식의 차수의 (7)에 의해 $D[X]$의 가역원은 정확히 $u \in D^{\times}$인 상수 다항식 $\kappa(u)$이고, $\kappa$가 단사이므로 $c \in D$에 대하여 $\kappa(c) \in D[X]^{\times}$인 것은 정확히 $c \in D^{\times}$일 때이다. 따라서 $\deg g \ge 1$인 $g$는 $D[X]$의 가역원이 아니다.

**1.** $p \ne 0$이므로 $\kappa(p) \ne 0$이고, $p \notin D^{\times}$이므로 $\kappa(p) \notin D[X]^{\times}$이다. $g, h \in D[X]$이고 $\kappa(p) \mid gh$라 하자. [[primitive-polynomial|원시 다항식]]의 (1)에 의해 $p$는 $gh$의 모든 계수를 나누고, [[gauss-lemma-for-ufd|UFD 위의 가우스 보조정리]]의 (1)에 의해 $p$는 $g$의 모든 계수를 나누거나 $h$의 모든 계수를 나눈다. 원시 다항식의 (1)에 의해 $\kappa(p) \mid g$이거나 $\kappa(p) \mid h$이다. 따라서 $\kappa(p)$는 소원이다.

**2.** $c = 0$이면 $c$도 $\kappa(c) = 0$도 기약원이 아니다. $c \ne 0$이라 하자. 그러면 $\kappa(c) \ne 0$이고, 위의 사실에 의해 $\kappa(c)$가 가역원인 것과 $c$가 가역원인 것은 같다. 그래서 둘 다 가역원이 아닌 경우만 보면 된다.

$\kappa(c)$가 $D[X]$의 기약원이라 하자. $c = ab$인 $a, b \in D$를 잡으면 $\kappa(c) = \kappa(a)\kappa(b)$이므로 $\kappa(a)$나 $\kappa(b)$가 $D[X]$의 가역원이고, 따라서 $a$나 $b$가 $D$의 가역원이다. 그래서 $c$는 $D$의 기약원이다.

거꾸로 $c$가 $D$의 기약원이라 하자. $\kappa(c) = gh$인 $g, h \in D[X]$를 잡으면 $\kappa(c) \ne 0$이므로 $g \ne 0$, $h \ne 0$이고, 다항식의 차수의 (2)에 의해 $\deg \kappa(c) = 0$이므로 $\deg g + \deg h = 0$, 곧 $\deg g = \deg h = 0$이다. 다항식의 차수의 (2)에 의해 $g = \kappa(a)$, $h = \kappa(b)$인 $a, b \in D$가 있고, $\kappa(c) = \kappa(ab)$이므로 $\kappa$가 단사라서 $c = ab$이다. $c$가 기약원이므로 $a$나 $b$가 가역원이고, 따라서 $g$나 $h$가 가역원이다. 그래서 $\kappa(c)$는 $D[X]$의 기약원이다.

**3.** $f$는 원시이므로 $f \ne 0$이고, $\deg f \ge 1$이므로 $f$는 가역원이 아니다. [[irreducible-polynomial|기약 다항식]]의 (1)에 의해 $f^j$는 $K[X]$의 기약원이고, [[principal-ideal-domain|주 아이디얼 정역]]의 (2)에 의해 $K[X]$는 주 아이디얼 정역이므로 주 아이디얼 정역의 (6)에 의해 $f^j$는 $K[X]$의 소원이다. $g, h \in D[X]$이고 $D[X]$에서 $f \mid gh$라 하자. [[evaluation-homomorphism|대입 준동형]]의 (3)과 (3)의 (iii)에 의해 계수 사상은 환 준동형이고 $K[X]$에서 $f^j \mid (gh)^j = g^j h^j$이다(분수체의 보편 성질의 (1)에 의해 $j(1) = 1$이다). 따라서 $f^j \mid g^j$이거나 $f^j \mid h^j$이고, [[primitive-polynomials-over-field-of-fractions|분수체 위의 다항식과 원시 다항식]]의 (3)에 의해 $D[X]$에서 $f \mid g$이거나 $f \mid h$이다. 따라서 $f$는 소원이다.

**4.** (i)이 성립하면 (2)에 의해 $g$는 기약원이다. (ii)가 성립하면 분수체 위의 다항식과 원시 다항식의 (5)에 의해 $g$는 $D[X]$의 기약원이다.

거꾸로 $g$가 $D[X]$의 기약원이라 하자. $g \ne 0$이다. $\deg g = 0$이면 다항식의 차수의 (2)에 의해 $g = \kappa(c)$인 $c \in D$가 있고, (2)에 의해 $c$는 $D$의 기약원이므로 (i)이 성립한다. $\deg g \ge 1$이라 하자. 원시 다항식의 (4)에 의해 $c \ne 0$인 $c \in D$와 원시 다항식 $g_1$이 있어 $g = \kappa(c) g_1$이고 $\deg g_1 = \deg g \ge 1$이다. $g_1$은 가역원이 아니므로 $g$가 기약원이라는 것에서 $\kappa(c)$가 가역원이다. 그러면 $g$와 $g_1$은 $D[X]$에서 연관원이므로 원시 다항식의 (2)의 (ii)에 의해 $g$는 원시 다항식이다. 분수체 위의 다항식과 원시 다항식의 (5)에 의해 $g^j$는 $K$ 위에서 기약이므로 (ii)가 성립한다.

끝으로 $g$가 기약원이라 하자. (i)이면 [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)에 의해 $c$는 $D$의 소원이고, (1)에 의해 $g = \kappa(c)$는 $D[X]$의 소원이다. (ii)이면 (3)에 의해 $g$는 $D[X]$의 소원이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}[X]$의 기약원 $2$, $X$, $X^2 - 3$]
[[primitive-polynomials-over-field-of-fractions|분수체 위의 다항식과 원시 다항식]]의 (6)과 같이 $D = \mathbb{Z}$, $K = \mathbb{Q}$, $j$를 포함 함수로 두면 $f^j = f$입니다. 소수 $2$는 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (iii)에 의해 $\mathbb{Z}$의 기약원이므로 (4)의 (i)로 $2$는 $\mathbb{Z}[X]$의 기약원이고 소원입니다. $X$는 모닉이라 원시이고([[primitive-polynomial|원시 다항식]]의 (2)의 (i)) 차수가 $1$이라 [[irreducible-polynomial|기약 다항식]]의 (3)의 (ii)에 의해 $\mathbb{Q}$ 위에서 기약이므로 (4)의 (ii)로 기약원이고 소원입니다. $X^2 - 3$도 모닉이고, [[gauss-lemma|가우스 보조정리]]의 (3)에 의해 유리수 근은 $-3$을 나누는 정수 $\pm 1$, $\pm 3$ 가운데 있어야 하는데 값이 $-2$, $6$이라 근이 없으므로, 기약 다항식의 (5)에 의해 $\mathbb{Q}$ 위에서 기약이고 (4)의 (ii)로 $\mathbb{Z}[X]$의 소원입니다. 실제로 $X^2 - 3$이 $(X^2 + X - 3)(X - 1) = X^3 - 4X + 3$을 나누는지 보면, 두 인수 가운데 어느 것도 $X^2 - 3$의 배수가 아니므로 나누지 않습니다.
:::

:::counterexample[두 갈래 어디에도 들지 않는 $6X + 9$]
$6X + 9 = 3(2X + 3)$입니다. 소수 $3$이 모든 계수를 나누므로 원시가 아니고, 차수가 $1$이라 상수도 아니므로 (4)의 (i)도 (ii)도 아닙니다. 실제로 $3$도 $2X + 3$도 $\mathbb{Z}[X]$의 가역원 $\pm 1$이 아니므로 $6X + 9$는 기약원이 아닙니다. 그런데 $6X + 9$를 $\mathbb{Q}[X]$의 원소로 보면 차수가 $1$이라 $\mathbb{Q}$ 위에서 기약입니다. (4)의 (ii)에서 원시라는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$D$가 체 $F$이고 $(F, i_F)$를 쌍으로 잡으면 (4)는 무엇을 말하는가?]
체에는 기약원이 없으므로([[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (8)) (i)의 경우는 없습니다. 체에는 소원도 없으므로 체 위에서 원시 다항식은 영이 아닌 다항식이고, [[evaluation-homomorphism|대입 준동형]]의 (4)에 의해 $g^{i_F} = g$이므로, (4)는 "$F[X]$의 기약원은 정확히 $F$ 위에서 기약인 다항식"이라는 기약 다항식의 (1)을 다시 말합니다. 여기서 $(F, i_F)$가 $F$의 분수체 꼴의 쌍이라는 것은, 항등함수 $i_F$가 단사인 환 준동형이고 $F$의 모든 원소 $y$가 $y = i_F(y)\, i_F(1)^{-1}$이기 때문입니다.
:::

:::check[$D[X]$의 소원 $f$가 상수 다항식이 아니면 $f$는 원시 다항식인가?]
그렇습니다. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (6)에 의해 소원은 기약원이고, (4)에 의해 $f$는 (i)이나 (ii)에 듭니다. $f$가 상수가 아니므로 (i)은 아니고, (ii)에 의해 $f$는 원시이며 $f^j$는 $K$ 위에서 기약입니다.
:::
