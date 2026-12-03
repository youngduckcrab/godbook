---
title: UFD 위의 가우스 보조정리
title_en: Gauss's Lemma over a UFD
aliases: [원시 다항식의 곱, 가우스의 보조정리, Gauss lemma for primitive polynomials]
kind: theorem
field: ring-theory
msc: ["13F20", "13F15"]
level: undergrad
summary: 정역 D 의 소원 p 가 두 다항식의 곱의 모든 계수를 나누면 p 는 두 다항식 가운데 하나의 모든 계수를 나눈다. 따라서 원시 다항식끼리의 곱은 원시 다항식이다. 증명은 D/pD 가 정역이라는 것, 곧 법 p 로 줄인 다항식환이 정역이라는 것을 쓴다.
requires: [prime-number, divisibility, ring, ring-examples, integral-domain, field, ring-homomorphism, ideal, quotient-ring, maximal-and-prime-ideals, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, divisibility-in-integral-domains, primitive-polynomial]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, 소절 Factorization in D[x], Theorem 18.24 (p.232); 17.3절 Irreducible Polynomials, Theorem 17.14 와 그 증명 (p.216); 17.5절 Exercises, 연습문제 27 (p.222)"
    checked: original
    note: "출처는 소절 첫머리(p.232)에서 'Our first task is to obtain a more general version of Gauss’s Lemma (Theorem 17.14)' 라고 적는다. 출처 Theorem 18.24(p.232)는 D 가 ufd 이고 f(x), g(x) 가 원시이면 f(x)g(x) 가 원시라는 것이고, 이 항목의 (2)이다. 출처의 증명은 곱의 계수를 나누는 소원 p 에 대하여 p ∤ a_r 인 가장 작은 r 과 p ∤ b_s 인 가장 작은 s 를 잡아 c_{r+s} 를 보는 것이고, 이 항목의 (1)은 그 증명이 쓰는 사실을 소원 하나에 대한 진술로 올린 것이다. 출처는 c_{r+s} = a_0 b_{r+s} + ⋯ + a_{r+s} b_0 에서 범위를 넘는 첨자의 계수(f 의 차수 m 보다 큰 i 의 a_i 등)를 0 으로 읽는다는 것을 적지 않는다. 이 항목은 가장 작은 첨자 대신 몫환 D/pD 와 계수 사상으로 증명했다. 이것은 출처 Theorem 17.14 의 증명(p.216)이 ℤ 와 소수 p 에 대하여 계수를 법 p 로 줄인 두 다항식의 곱이 Zp[x] 에서 0 이 되는 것과 Zp[x] 가 정역이라는 것으로 모순을 끌어내는 것과 같은 발상이다. 이 증명이 쓰는 '정역 위의 다항식환은 정역' 은 출처 연습문제 17.27(p.222, R[x1, …, xn] 이 정역임을 보이라)의 n = 1 인 경우이다. 이 항목의 진술에는 D 가 ufd 라는 가정이 필요 없다(증명은 p 가 소원이라는 것만 쓴다). 예시 '(3X + 2)(2X + 3) 을 법 2 와 법 3 으로 줄이기' 에서 가장 작은 첨자 r, s 를 찾는 계산은 출처 Theorem 18.24 의 증명과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 Judson 18.26 의 'by Gauss’s Lemma' 와 18.29 의 m = s 를 원문으로 확인하고, 정역 위의 가우스 보조정리의 가정을 따졌다."
added: 2026-12-03
---

:::statement
$D$가 [[integral-domain|정역]]이라 하자. 다항식환 $D[X]$, 계수 $\operatorname{coef}_n$, 나누어떨어짐 $a \mid b$는 [[polynomial-ring|다항식환]]의 것이고, 소원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이며, "모든 계수를 나눈다"와 원시 다항식은 [[primitive-polynomial|원시 다항식]]의 것이다. $p \in D$에 대하여 $pD = \{pa : a \in D\}$는 [[ideal|아이디얼]]의 (6)의 주 아이디얼이고, 몫환 $D/pD$와 그 원소 $a + pD$, 표준 준동형 $\pi : D \to D/pD$($\pi(a) = a + pD$)는 [[quotient-ring|몫환]]의 것이다. 환 준동형 $\varphi$에 대하여 $h^{\varphi}$는 [[evaluation-homomorphism|대입 준동형]]의 계수 사상으로 $h$의 계수를 옮긴 다항식이다.

1. (소원과 곱의 계수) $p$가 $D$의 소원이고 $f, g \in D[X]$라 하자. $p$가 $fg$의 모든 계수를 나누면, $p$는 $f$의 모든 계수를 나누거나 $g$의 모든 계수를 나눈다.
2. (원시 다항식의 곱) $f, g \in D[X]$가 원시 다항식이면 $fg$는 원시 다항식이다.
3. (법 $p$로 보기) $p$가 $D$의 소원이라 하자. 그러면 $D/pD$는 단위원 $1 + pD$를 갖는 정역이고, $\pi(1) = 1 + pD$이며, 따라서 $\pi$의 계수 사상은 $1$을 $1$로 보내는 환 준동형 $D[X] \to (D/pD)[X]$이다. $h \in D[X]$에 대하여 $h^{\pi} = 0$인 것은 정확히 $p$가 $h$의 모든 계수를 나눌 때이다.
:::

:::english
Let $D$ be an integral domain. The polynomial ring $D[X]$, the coefficients $\operatorname{coef}_n$ and divisibility $a \mid b$ are as in polynomial rings, prime elements are as in divisibility in integral domains, and "divides all coefficients" and primitive polynomials are as in primitive polynomials. For $p \in D$, $pD = \{pa : a \in D\}$ is the principal ideal of (6) of ideals, and the quotient ring $D/pD$, its elements $a + pD$ and the canonical homomorphism $\pi : D \to D/pD$ ($\pi(a) = a + pD$) are as in quotient rings. For a ring homomorphism $\varphi$, $h^{\varphi}$ is the polynomial obtained by transporting the coefficients of $h$ via the coefficient map of the evaluation homomorphism.

1. (Prime elements and coefficients of a product) Let $p$ be a prime element of $D$ and let $f, g \in D[X]$. If $p$ divides all coefficients of $fg$, then $p$ divides all coefficients of $f$ or all coefficients of $g$.
2. (Product of primitive polynomials) If $f, g \in D[X]$ are primitive, then $fg$ is primitive.
3. (Working modulo $p$) Let $p$ be a prime element of $D$. Then $D/pD$ is an integral domain with identity $1 + pD$ and $\pi(1) = 1 + pD$; hence the coefficient map of $\pi$ is a ring homomorphism $D[X] \to (D/pD)[X]$ sending $1$ to $1$. For $h \in D[X]$, we have $h^{\pi} = 0$ if and only if $p$ divides all coefficients of $h$.
:::

## 직관

소원 $p$는 "곱을 나누면 인수 가운데 하나를 나눈다"는 성질을 가진 원소입니다. (1)은 이 성질이 원소에서 다항식으로 그대로 옮겨 간다는 것입니다. "$p$가 모든 계수를 나눈다"를 "법 $p$로 보면 $0$이다"로 바꿔 읽으면, (1)은 법 $p$로 본 다항식환에서 곱이 $0$이면 인수 하나가 $0$이라는 말, 곧 그 다항식환이 정역이라는 말이 됩니다. $p$가 소원이라 $D/pD$가 정역이고, 정역 위의 다항식환은 정역이므로 (1)이 성립합니다.

(2)는 (1)을 원시 다항식에 쓴 것입니다. 두 원시 다항식의 곱의 모든 계수를 나누는 소원이 있다면 그 소원이 한쪽 인수의 모든 계수를 나누어야 하는데, 원시 다항식은 그런 소원을 갖지 않습니다.

이름은 출처를 따라 "UFD 위의"라고 붙였지만, 진술과 증명에는 $D$가 유일 인수분해 정역이라는 가정이 쓰이지 않습니다. 다항식환과 체 강의의 [[gauss-lemma|가우스 보조정리]]는 정수 계수 다항식이 유리수 계수 다항식 둘의 곱이면 정수 계수 다항식 둘의 곱으로 바꿀 수 있다는 진술이고, 그 항목의 증명도 계수를 법 소수로 줄인 다항식환이 정역이라는 것을 씁니다.

## 증명

:::idea
$p$가 $h$의 모든 계수를 나누는 것을 $h^{\pi} = 0$으로 바꾼다. $(D/pD)[X]$는 정역이므로 $(fg)^{\pi} = f^{\pi} g^{\pi} = 0$이면 $f^{\pi} = 0$이거나 $g^{\pi} = 0$이다.
:::

:::hint
$p$가 소원이면 $pD$는 소 아이디얼입니다. 소 아이디얼에 대한 몫환은 어떤 환인가요?
:::

:::hint
$h^{\pi}$의 $n$차 계수는 $\pi(\operatorname{coef}_n(h)) = \operatorname{coef}_n(h) + pD$입니다. 이것이 $0 + pD$인 것은 언제인가요?
:::

:::proof
(3)을 먼저 보이고 (1), (2)의 순서로 보인다.

**3.** $p$는 소원이므로 $p \ne 0$이고, [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (7)에 의해 $pD$는 $D$의 소 아이디얼이다. 소 아이디얼은 진아이디얼이므로 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (1)에 의해 $D/pD$는 단위원 $1 + pD$를 갖는 가환환이고, 같은 항목의 (3)에 의해 정역이다. [[quotient-ring|몫환]]의 (5)에 의해 $\pi$는 환 준동형이고, 정의에 의해 $\pi(1) = 1 + pD$이다. 따라서 [[evaluation-homomorphism|대입 준동형]]의 (3)에 의해 $\pi$의 계수 사상은 $1$을 $1$로 보내는 환 준동형 $D[X] \to (D/pD)[X]$이다.

$h \in D[X]$라 하자. 계수 사상의 정의에 의해 모든 $n \ge 0$에서 $\operatorname{coef}_n(h^{\pi}) = \pi(\operatorname{coef}_n(h)) = \operatorname{coef}_n(h) + pD$이다. 다항식은 계수의 함수이므로 $h^{\pi} = 0$인 것은 정확히 모든 $n$에서 $\operatorname{coef}_n(h) + pD$가 환 $D/pD$의 $0$, 곧 $0 + pD$일 때이다. 몫환의 (3)에 의해 이것은 모든 $n$에서 $\operatorname{coef}_n(h) \in pD$인 것과 같고, 정역의 나누어떨어짐과 기약원의 (1)에 의해 모든 $n$에서 $p \mid \operatorname{coef}_n(h)$인 것, 곧 $p$가 $h$의 모든 계수를 나누는 것과 같다.

**1.** $p$가 $fg$의 모든 계수를 나눈다고 하자. (3)에 의해 $(fg)^{\pi} = 0$이고, 계수 사상은 환 준동형이므로 $f^{\pi} g^{\pi} = (fg)^{\pi} = 0$이다. (3)에 의해 $D/pD$는 정역이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $(D/pD)[X]$는 정역이고, 따라서 $f^{\pi} = 0$이거나 $g^{\pi} = 0$이다. (3)에 의해 $p$는 $f$의 모든 계수를 나누거나 $g$의 모든 계수를 나눈다.

**2.** $f$, $g$는 원시이므로 영다항식이 아니고, 다항식의 차수의 (6)에 의해 $fg \ne 0$이다. $fg$의 모든 계수를 나누는 소원 $p$가 있다고 하자. (1)에 의해 $p$는 $f$의 모든 계수를 나누거나 $g$의 모든 계수를 나누는데, 어느 쪽이든 그 다항식이 원시라는 것에 어긋난다. 따라서 $fg$는 원시이다.
:::

## 예시와 반례

:::example[(3X + 2)(2X + 3) 을 법 2 와 법 3 으로 줄이기]
$D = \mathbb{Z}$([[ring-examples|환의 예]]의 (1)), $f = 3X + 2$, $g = 2X + 3$이라 하면 $fg = 6X^2 + 13X + 6$입니다. 소수 $p$가 $6$과 $13$을 나누면 $p \mid 13 - 2 \cdot 6 = 1$이 되어 어긋나므로, [[primitive-polynomial|원시 다항식]]의 (6)에 의해 $fg$는 원시입니다. $f$와 $g$도 같은 방법으로 원시이고((2)와 맞습니다), 계수를 줄여 보면 (3)이 무엇을 하는지 보입니다.

소수 $2$와 $3$은 정역의 나누어떨어짐과 기약원의 (9)의 (iii)에 의해 $\mathbb{Z}$의 소원이므로 (3)을 $p = 2$와 $p = 3$에 쓸 수 있습니다. 법 $2$로 줄이면 $f^{\pi} = (1 + 2\mathbb{Z})X$, $g^{\pi} = 1 + 2\mathbb{Z}$이고 $(fg)^{\pi} = (1 + 2\mathbb{Z})X$입니다. 이것은 $f^{\pi} g^{\pi}$와 같고 $0$이 아닙니다. 법 $3$으로 줄이면 $f^{\pi} = 2 + 3\mathbb{Z}$, $g^{\pi} = (2 + 3\mathbb{Z})X$이고 그 곱은 $(4 + 3\mathbb{Z})X = (1 + 3\mathbb{Z})X$이며, $fg$의 계수 $6$, $13$, $6$을 줄인 $(1 + 3\mathbb{Z})X$와 같습니다. 두 경우 모두, $f$와 $g$에서 $p$가 나누지 않는 계수가 처음 나오는 차수를 더한 차수($1 + 0$과 $0 + 1$)의 $fg$의 계수 $13$이 $p$의 배수가 아닙니다.
:::

:::counterexample[소원이 아닌 6 과 (2X + 2)(3X + 3)]
$D = \mathbb{Z}$에서 $(2X + 2)(3X + 3) = 6X^2 + 12X + 6$이므로 $6$은 곱의 모든 계수를 나눕니다. 그런데 $6 \nmid 2$이고 $6 \nmid 3$이므로 $6$은 $2X + 2$의 모든 계수를 나누지도, $3X + 3$의 모든 계수를 나누지도 않습니다. $6 = 2 \cdot 3$이고 $6 \nmid 2$, $6 \nmid 3$이므로 $6$은 $\mathbb{Z}$의 소원이 아니고, (1)은 $p$가 소원일 때만 말합니다.
:::

## 확인 질문

:::check[$D$가 체이면 (1)과 (2)는 무엇을 말하는가?]
정역의 나누어떨어짐과 기약원의 (8)에 의해 체에는 소원이 없으므로 (1)은 말하는 것이 없습니다. 같은 까닭으로 체 위의 원시 다항식은 정확히 영이 아닌 다항식이므로, (2)는 영이 아닌 두 다항식의 곱이 영이 아니라는 것, 곧 다항식의 차수의 (6)의 일부가 됩니다.
:::

:::check[$f$가 원시 다항식이고 $fg$가 원시 다항식이면 $g$도 원시 다항식인가?]
그렇습니다. $fg \ne 0$이므로 $g \ne 0$입니다. 소원 $p$가 $g$의 모든 계수를 나눈다면 [[primitive-polynomial|원시 다항식]]의 (1)에 의해 $g = \kappa(p) h$이고, $fg = \kappa(p)(fh)$이므로 다시 원시 다항식의 (1)에 의해 $p$가 $fg$의 모든 계수를 나누게 되어 $fg$가 원시라는 것에 어긋납니다. 여기서 $\kappa(p)$는 [[polynomial-ring|다항식환]]의 (3)의 상수 다항식입니다.
:::
