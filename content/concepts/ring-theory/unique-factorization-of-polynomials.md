---
title: 체 위의 다항식의 유일 분해
title_en: Unique Factorization of Polynomials over a Field
aliases: [다항식의 유일 인수분해, 모닉 기약 다항식으로의 분해, 체 위의 다항식환은 유일 인수분해 정역, "unique factorization in F[X]", "F[X] is a UFD"]
kind: theorem
field: ring-theory
msc: ["12E05", "13F15"]
level: undergrad
summary: 체 F 위의 다항식환 F[X] 는 유일 인수분해 정역이다. 영이 아닌 다항식을 최고차계수와 모닉 기약 다항식들의 곱으로 쓰는 방법은 순서를 빼면 하나뿐이다. 곧 두 분해의 상수는 같고 모닉 기약 인수들은 순서만 다르다. 영이 아닌 다항식을 나누는 모닉 기약 다항식은 그 분해의 인수 가운데 하나이다.
requires: [ring, ring-examples, integral-domain, field, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, divisibility-in-integral-domains, principal-ideal-domain, irreducible-polynomial, factorization-into-irreducible-polynomials, factorization-of-real-polynomials, factorization-into-irreducibles, unique-factorization-domain, euclidean-domain, euclidean-domain-is-a-ufd]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, Corollary 18.16 (p.231); 같은 절 Factorization in D[x] 소절의 Corollary 18.30 (p.234); 17.5절 Exercises, 연습문제 10, 15 (p.221)"
    checked: original
    note: "출처는 'F 가 체이면 F[x] 는 ufd 이다'를 두 번 적는다. Corollary 18.16(p.231)은 Theorem 18.15(pid 는 ufd)의 바로 뒤에, Corollary 18.30(p.234)은 Theorem 18.29(D 가 ufd 이면 D[x] 도 ufd) 뒤에 놓이고, 둘 다 증명 없이 적는다. 이 항목의 (1)은 이 사이트의 euclidean-domain (3)과 euclidean-domain-is-a-ufd (2)로 얻는다. (2)와 (3)의 모닉 꼴은 이 사이트의 factorization-into-irreducible-polynomials (2)의 분해 꼴에 맞춘 것이다. 반례 '$\\mathbb{Z}_8[X]$에서 $X^2$의 두 모닉 분해'는 계수가 체가 아니면 다항식의 분해가 둘일 수 있음을 보이는 점에서 17.5절 연습문제 10(p.221, Z10[x] 에서 x² + x + 8 의 서로 다른 두 분해)과 같은 발상이다. (3)의 증명이 쓰는 '기약 다항식이 곱을 나누면 두 인수 가운데 하나를 나눈다'는 17.5절 연습문제 15(p.221, F[x] 의 기약 다항식 f(x) 가 p(x)q(x) 를 나누면 p(x) 나 q(x) 를 나눈다)와 같은 내용이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 252·198 의 호제법과 ℤ_8[X] 의 두 분해를 다시 계산하고 강한 귀납의 기초를 확인."
added: 2026-12-03
---

:::statement
$F$가 [[field|체]]라 하자. 다항식환 $F[X]$, 상수 다항식과 읽는 약속, 나누어떨어짐 $g \mid f$는 [[polynomial-ring|다항식환]]의 것이고, 최고차계수와 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 기약은 [[irreducible-polynomial|기약 다항식]]의 뜻이다. 유일 인수분해 정역은 [[unique-factorization-domain|유일 인수분해 정역]]의 것이다. 다항식의 열의 곱과 빈 곱 $1$은 환 $F[X]$에서의 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]이다.

1. (유일 인수분해 정역) $F[X]$는 유일 인수분해 정역이다.
2. (모닉 분해는 하나뿐이다) $f \in F[X]$, $f \ne 0$이라 하자. $c, c' \in F$이고 $k, l$이 $0$ 이상인 정수이며 $h_1, \dots, h_k$와 $g_1, \dots, g_l$이 모닉 기약 다항식의 열이고
   $$
   f = c\, h_1 \cdots h_k = c'\, g_1 \cdots g_l
   $$
   이라 하자. 그러면 $c = c'$이고 이 수는 $f$의 최고차계수이며, $k = l$이고, 모든 $t \in \{1, \dots, k\}$에서 $h_t = g_{\sigma(t)}$인 [[injective-surjective-bijective|전단사]] $\sigma : \{1, \dots, k\} \to \{1, \dots, k\}$가 있다.
3. (모닉 기약 인수는 분해에 나타난다) $f$, $c$, $h_1, \dots, h_k$가 (2)와 같고 $h \in F[X]$가 $h \mid f$인 모닉 기약 다항식이면, $h = h_t$인 $t \in \{1, \dots, k\}$가 있다.
:::

:::english
Let $F$ be a field. The polynomial ring $F[X]$, constant polynomials and the reading convention, and divisibility $g \mid f$ are those of the entry on polynomial rings, leading coefficients and monic polynomials are those of the entry on the degree of a polynomial, and irreducibility is that of the entry on irreducible polynomials. Unique factorization domains are those of the entry on unique factorization domains. Products of sequences of polynomials and the empty product $1$ are finite products in the ring $F[X]$.

1. (Unique factorization domain) $F[X]$ is a unique factorization domain.
2. (The monic factorization is unique) Let $f \in F[X]$, $f \ne 0$. Suppose $c, c' \in F$, $k$ and $l$ are nonnegative integers, $h_1, \dots, h_k$ and $g_1, \dots, g_l$ are sequences of monic irreducible polynomials, and
   $$
   f = c\, h_1 \cdots h_k = c'\, g_1 \cdots g_l.
   $$
   Then $c = c'$, this number is the leading coefficient of $f$, $k = l$, and there is a bijection $\sigma : \{1, \dots, k\} \to \{1, \dots, k\}$ with $h_t = g_{\sigma(t)}$ for all $t \in \{1, \dots, k\}$.
3. (Monic irreducible factors occur in the factorization) If $f$, $c$, $h_1, \dots, h_k$ are as in (2) and $h \in F[X]$ is a monic irreducible polynomial with $h \mid f$, then $h = h_t$ for some $t \in \{1, \dots, k\}$.
:::

## 직관

[[factorization-into-irreducible-polynomials|기약 다항식으로의 분해]]의 (2)는 영이 아닌 다항식을 최고차계수와 모닉 기약 다항식들의 곱으로 **쓸 수 있다**는 것을 보였습니다. 이 항목은 그렇게 쓰는 방법이 순서를 빼면 **하나뿐**이라는 것을 더합니다. 정수를 부호와 소수들의 곱으로 쓰는 방법이 하나뿐인 것과 같은 모양입니다.

유일 인수분해 정역의 "본질적으로 같다"는 인수를 가역원 배만큼 바꾸는 것을 허락합니다. $F[X]$의 가역원은 영이 아닌 상수이므로, 예를 들어 $\mathbb{R}[X]$에서 $2X - 2$와 $X - 1$은 같은 인수로 칩니다. 모든 기약 인수를 모닉으로 맞추고 남는 상수를 앞으로 모으면 이 자유가 사라집니다. 상수는 최고차계수로 정해지고, 기약 인수들은 순서 말고는 바꿀 여지가 없습니다. (2)가 말하는 것이 이것입니다.

(3)은 분해를 "목록"으로 쓰게 해 줍니다. 다항식을 나누는 모닉 기약 다항식을 찾고 싶으면, 분해 하나에 나타난 인수들만 보면 됩니다. 이는 모닉 기약 다항식이 소원이기 때문입니다.

## 증명

:::idea
(1)은 $F[X]$가 차수를 유클리드 함수로 갖는 유클리드 정역이라는 것에서 나온다. (2)는 최고차계수를 비교해 $c = c'$을 얻고, 남은 두 모닉 곱에 유일 인수분해 정역의 조건을 쓴 뒤 "연관원인 두 모닉 다항식은 같다"를 쓴다. (3)은 $h$가 소원이라는 것에서 나온다.
:::

:::hint
모닉 다항식의 열의 곱이 모닉이라는 것을 열의 길이에 대한 귀납으로 먼저 보이세요. 빈 곱 $1$도 모닉입니다.
:::

:::proof
**쓰는 사실.** [[degree-of-a-polynomial|다항식의 차수]]의 (2), (5), (7)과 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (1), (2), (4)를 쓴다. [[irreducible-polynomial|기약 다항식]]의 (1)에 의해 $F[X]$는 정역이고, 그 가역원은 정확히 영이 아닌 상수 다항식이며, $F$ 위의 기약 다항식은 정확히 정역 $F[X]$의 기약원이다.

**1.** [[euclidean-domain|유클리드 정역]]의 (3)에 의해 $F[X]$는 유클리드 정역이고, [[euclidean-domain-is-a-ufd|유클리드 정역은 유일 인수분해 정역이다]]의 (2)에 의해 유일 인수분해 정역이다.

**2.** 먼저 모닉 다항식의 열 $m_1, \dots, m_n$($n \ge 0$)의 곱이 모닉임을 $n$에 대한 귀납으로 보인다. $n = 0$이면 곱은 빈 곱 $1$이고, 차수의 (2)에 의해 $1 = X^0$은 모닉이다. 길이 $n$인 열의 곱이 모닉이라 하면, 유한 곱의 (2)에 의해 $m_1 \cdots m_{n+1} = (m_1 \cdots m_n)\, m_{n+1}$은 두 모닉 다항식의 곱이므로 차수의 (5)에 의해 모닉이다.

$H = h_1 \cdots h_k$, $G = g_1 \cdots g_l$로 두면 $H$와 $G$는 모닉이다. $c = 0$이면 $f = 0 \cdot H = 0$이 되어 가정과 어긋나므로 $c \ne 0$이고, 같은 방법으로 $c' \ne 0$이다. 상수 다항식 $c$의 최고차계수는 $c$이고(차수의 (2)), $c$는 $F$의 가역원이므로 차수의 (5)에 의해 $cH$의 최고차계수는 $c \cdot 1 = c$이다. 같은 방법으로 $c'G$의 최고차계수는 $c'$이다. $cH = f = c'G$이므로 $c = c'$이고 이 수는 $f$의 최고차계수이다.

$cH = cG$이고 상수 다항식 $c$는 영다항식이 아니므로, 정역 $F[X]$에서 소거하면 $H = G$이다([[integral-domain|정역]]의 (1)).

$k = 0$이라 하자. 그러면 $H = 1$은 가역원이다. $l \ge 1$이면 $g_1, \dots, g_l$은 정역 $F[X]$의 기약원의 열이므로 [[factorization-into-irreducibles|기약원 분해]]의 (2)에 의해 $G$는 가역원이 아니어서 $H = G$와 어긋난다. 따라서 $l = 0$이다. 같은 방법으로 $l = 0$이면 $k = 0$이다. $k = l = 0$이면 (2)의 결론에서 $\sigma$는 공집합 위의 함수이고 조건은 저절로 성립한다.

$k \ge 1$이고 $l \ge 1$이라 하자. $h_1, \dots, h_k$와 $g_1, \dots, g_l$은 같은 원소 $H = G$의 기약원 분해이다. (1)과 [[unique-factorization-domain|유일 인수분해 정역]]의 조건 (ii)에 의해 두 열은 본질적으로 같다. 곧 $k = l$이고, 모든 $t$에서 $h_t$와 $g_{\sigma(t)}$가 연관원인 전단사 $\sigma$가 있다. $h_t$는 모닉이므로 그 최고차계수는 $1$이고, [[principal-ideal-domain|주 아이디얼 정역]]의 (3)에 의해 $h_t$와 연관원인 모닉 다항식은 $1^{-1} h_t = h_t$뿐이다. $g_{\sigma(t)}$는 $h_t$와 연관원인 모닉 다항식이므로 $g_{\sigma(t)} = h_t$이다.

**3.** $h$는 기약 다항식이므로 $F[X]$의 기약원이고, $F[X]$는 [[principal-ideal-domain|주 아이디얼 정역]]이므로(그 항목의 (2)) 같은 항목의 (6)에 의해 $h$는 소원이다. 길이 $k + 1$인 열 $c, h_1, \dots, h_k$의 곱은 유한 곱의 (4)에 의해 $c\,(h_1 \cdots h_k) = f$이다. $h \mid f$이므로 주 아이디얼 정역의 (7)에 의해 $h \mid c$이거나 어떤 $t \in \{1, \dots, k\}$에서 $h \mid h_t$이다.

$h \mid c$라 하자. $c = he$인 $e \in F[X]$가 있고, (2)에서처럼 $c \ne 0$이므로 상수 다항식 $c$는 가역원이다. 그러면 $1 = c^{-1}c = h\,(e\,c^{-1})$이므로 $h$는 가역원이 되어, 기약원이 가역원이 아니라는 것과 어긋난다. 따라서 $h \mid h_t$인 $t$가 있다. $h$와 $h_t$가 모두 모닉 기약 다항식이므로 [[irreducible-polynomial|기약 다항식]]의 (3)의 (iv)에 의해 $h = h_t$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{R}[X]$에서 $3X^4 - 3$의 모닉 분해]
$\mathbb{R}$은 체이고([[field|가역원과 체]]의 (4)) $3X^4 - 3 = 3\,(X - 1)(X + 1)(X^2 + 1)$입니다. $X - 1$과 $X + 1$은 차수가 $1$이므로 기약이고([[irreducible-polynomial|기약 다항식]]의 (3)의 (ii)), $X^2 + 1 = (X - 0)^2 + 1^2$은 [[factorization-of-real-polynomials|실계수 다항식의 분해]]의 (1)을 $a = 0$, $b = 1$에 쓰면 $\mathbb{R}$ 위에서 기약입니다. 세 인수 모두 모닉이므로 이것은 (2)의 꼴이고, 앞의 상수 $3$은 최고차계수입니다.

(2)에 의해 이 다항식을 상수와 모닉 기약 다항식들의 곱으로 쓰는 다른 방법은 세 인수의 순서를 바꾼 것뿐입니다. (3)에 의해 $3X^4 - 3$을 나누는 모닉 기약 다항식은 $X - 1$, $X + 1$, $X^2 + 1$의 셋뿐입니다. 예를 들어 $X^2 - 1$은 $3X^4 - 3$을 나누는 모닉 다항식이지만 $(X - 1)(X + 1)$로 쪼개지므로 기약이 아니고, 그래서 이 목록에 없습니다.
:::

:::counterexample[$\mathbb{Z}_8[X]$에서 $X^2$의 두 모닉 분해]
계수의 환이 체가 아니면 (2)와 같은 결론이 깨질 수 있습니다. [[ring-examples|환의 예]]의 (3)의 환 $\mathbb{Z}_8$ 위의 다항식환에서 $(X + [4])(X + [4])$를 계산하면 일차 계수는 $[4] + [4] = [8] = [0]$이고 상수항은 $[4][4] = [16] = [0]$이므로
$$
X \cdot X = X^2 = (X + [4])(X + [4])
$$
입니다. $X$와 $X + [4]$는 모두 차수가 $1$인 모닉 다항식이지만 상수항이 $[0] \ne [4]$로 다르므로 서로 다른 다항식입니다. 그래서 $X^2$을 모닉 일차식 두 개의 곱으로 쓰는 방법이 순서를 바꾸는 것 말고도 더 있습니다. $\mathbb{Z}_8$은 $[2][4] = [0]$이어서 정역이 아니고, 따라서 이 사이트의 기약원과 유일 인수분해 정역의 정의는 $\mathbb{Z}_8[X]$에 쓰이지 않습니다.
:::

## 확인 질문

:::check[영이 아닌 상수 다항식 $5 \in \mathbb{R}[X]$에서 (2)의 $c$와 $k$는 무엇인가?]
$5 = 5 \cdot (\text{빈 곱})$이므로 $c = 5$, $k = 0$입니다. (2)에 의해 다른 방법은 없습니다. 만약 $5 = c'\,g_1 \cdots g_l$이고 $l \ge 1$이면 (2)에 의해 $l = k = 0$이어야 하므로 그럴 수 없습니다.
:::

:::check[$\mathbb{R}[X]$에서 $2X^2 - 2 = 2\,(X - 1)(X + 1) = (2X - 2)(X + 1)$은 (2)에 어긋나는가?]
어긋나지 않습니다. 두 번째 식은 앞에 상수가 없는 대신 $2X - 2$의 최고차계수가 $2$여서 모닉이 아니므로 (2)의 꼴이 아닙니다. 기약원 분해로 보면 $2X - 2, X + 1$은 차수가 $1$인 두 기약 다항식([[irreducible-polynomial|기약 다항식]]의 (3)의 (ii))의 열로서 $2X^2 - 2$의 기약원 분해이고, (1)에 의해 $2X^2 - 2$의 다른 기약원 분해, 예를 들어 $X - 1, 2X + 2$와 본질적으로 같습니다. $2X - 2 = 2\,(X - 1)$, $2X + 2 = 2\,(X + 1)$이고 $2$는 $\mathbb{R}[X]$의 가역원이므로 $X - 1$과 $2X - 2$, $X + 1$과 $2X + 2$가 각각 연관원이기 때문입니다.
:::
