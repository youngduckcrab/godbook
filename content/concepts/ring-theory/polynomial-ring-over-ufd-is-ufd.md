---
title: UFD 위의 다항식환은 UFD 이다
title_en: A Polynomial Ring over a UFD Is a UFD
aliases: ["D[X] 는 유일 인수분해 정역이다", 정수 계수 다항식환은 UFD, Gauss's theorem on polynomial rings]
kind: theorem
field: ring-theory
msc: ["13F15", "13F20"]
level: undergrad
summary: D 가 유일 인수분해 정역이면 다항식환 D[X] 도 유일 인수분해 정역이다. 분해가 있다는 것은 차수에 대한 강한 귀납으로, 원시 다항식으로 쓰기와 상수의 분해를 이어 붙여 보이고, 분해가 하나뿐이라는 것은 D[X] 의 기약원이 모두 소원이라는 것에서 얻는다. 따라서 ℤ[X] 는 유일 인수분해 정역이고, D[X] 위의 다항식환도 유일 인수분해 정역이다.
requires: [strong-induction, euclidean-domain, euclidean-domain-examples, irreducible-polynomial, ring, ring-examples, integral-domain, field, ring-homomorphism, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, divisibility-in-integral-domains, universal-property-of-field-of-fractions, field-of-fractions, factorization-into-irreducibles, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, euclidean-domain-is-a-ufd, primitive-polynomial, irreducibles-of-polynomial-ring-over-ufd]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, Corollary 18.16 과 Example 18.17 (p.231), 소절 Factorization in D[x], Theorem 18.29 와 그 증명 (p.233), Corollary 18.30, Corollary 18.31, Corollary 18.32, Remark 18.33 (p.234)"
    checked: original
    note: "출처 Theorem 18.29(p.233)는 D 가 ufd 이면 D[x] 가 ufd 라는 것이고, 이 항목의 (1)이다. 출처의 증명은 존재 부분에서 F[x] 의 기약 분해 p(x) = f1(x) ⋯ fn(x) 를 잡아 각 fi 를 원시 다항식 gi 로 바꾸고 'Since g1(x) ⋯ gn(x) is primitive, a1 ⋯ an divides b' 로 상수를 모으며, 유일성 부분에서 Corollary 18.27 과 'Since F[x] is a pid, it is a ufd' 로 F[x] 의 분해의 유일성을 쓴 뒤 원시 다항식끼리 'ci and di are associates' 를 비교한다. 유일성 부분의 'Since D is a unique factorization domain, m = s' 는 앞 문장 'a1 ⋯ am = u b1 ⋯ br' 에 맞추면 m = r 이어야 한다. 이 항목은 F[x] 의 분해를 쓰지 않고, 존재는 차수에 대한 강한 귀납(원시 다항식이 차수가 1 이상인 두 인수로 쪼개지면 두 인수의 차수가 더 작다)으로, 유일성은 앞 항목의 'D[X] 의 기약원은 모두 소원이다' 와 4단원의 판정으로 했다. (2)의 첫 문장은 출처 Corollary 18.31(ℤ[x] 는 ufd)이다. 출처 Corollary 18.30(체 F 에 대해 F[x] 는 ufd)은 이 사이트에서 5단원의 체 위의 다항식의 유일 분해가 먼저 보였고, (2)의 둘째 문장은 (1)이 같은 결론을 다시 준다는 것이다. 출처는 같은 진술을 pid 가 ufd 라는 정리 뒤의 Corollary 18.16(p.231)에도 두며, (2)의 둘째 문장이 견주는 결론과 같은 길이다. 확인 질문 '$\\mathbb{Z}[X]$는 유일 인수분해 정역인데 모든 아이디얼이 주 아이디얼인가?' 는 출처 Example 18.17(p.231)이 ℤ[x] 가 ufd 이지만 pid 가 아님을 아이디얼 {5f(x) + xg(x)} 로 보이고 Remark 18.33(p.234)이 같은 사실을 다시 적는 것과 같은 결론이고 같은 꼴의 아이디얼(소수와 x 로 만든 것)이다. 확인 질문 '$D[X]$의 가역원이 아닌 상수 다항식 $\\kappa(c)$의 기약원 분해의 인수는 모두 상수인가?' 는 출처 Theorem 18.29 의 증명 첫 문장 'If p(x) is a constant polynomial, then it must have a unique factorization since D is a ufd' 가 쓰는 사실이다. 예시 '$\\mathbb{Z}[X]$에서 $12X^2 - 12$의 기약원 분해' 가 상수의 기약원 분해와 원시 기약 다항식의 곱으로 나누어 쓰는 것은 출처의 존재 증명이 p(x) = ag1(x) ⋯ gn(x) 에서 a 를 uc1 ⋯ ck 로 분해하는 것과 같은 꼴이다. 출처 Corollary 18.32(D[x1, …, xn] 는 ufd)는 여러 부정원의 다항식환을 쓰고, 이 항목의 (3)은 부정원 둘인 D[X] 위의 다항식환에 대한 것이다."
  - ref: stacks-project-algebra
    loc: "Factorization 절, Lemma 0BC1 과 그 증명, algebra.tex:29577–29598"
    checked: original
    note: "Stacks Lemma 0BC1 은 'A polynomial ring over a UFD is a UFD' 이고 이 항목의 (1)이다. Stacks 의 증명은 주 아이디얼의 오름차순 열 조건으로 분해가 있음을 얻고, 소원으로 만든 곱셈적 부분집합으로 국소화한 환 K[x] 가 UFD 라는 것과 'every prime element of R maps to a prime element of R[x]' 로 유일성을 얻는다. 이 항목의 증명은 오름차순 열과 국소화를 쓰지 않는다. Lemma 0BC1 의 둘째 문장(체 k 위의 k[x1, …, xn] 은 UFD)은 이 항목의 (2)의 둘째 문장(F[X])과 (3)(부정원 둘)과 같은 종류의 결론이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 기약원 두 종류 나눔의 출처 부정 주장을 Judson 원문 검색으로 확인하고 예의 수치와 (4)의 경계(상수, 체)를 따졌다."
added: 2026-12-03
---

:::statement
$D$가 [[unique-factorization-domain|유일 인수분해 정역]]이라 하자. 다항식환 $D[X]$와 상수 다항식 $\kappa(c)$는 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$는 [[degree-of-a-polynomial|다항식의 차수]]의 것이다. 가역원은 [[field|가역원과 체]]의 것이고, 기약원과 소원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이며, 기약원 분해는 [[factorization-into-irreducibles|기약원 분해]]의 것이다.

1. (유일 인수분해 정역) $D[X]$는 유일 인수분해 정역이다.
2. (정수와 체) $\mathbb{Z}[X]$는 유일 인수분해 정역이다. $F$가 체이면 $F[X]$는 유일 인수분해 정역이고, 이것은 [[euclidean-domain-is-a-ufd|유클리드 정역은 유일 인수분해 정역이다]]를 $F[X]$에 쓴 결론과 같다.
3. (부정원 둘) 다항식환은 단위원을 갖는 가환환이면 어느 환 위에서나 정의되고, 다항식환의 (1)에 의해 $D[X]$는 단위원을 갖는 가환환이므로 환 $D[X]$ 위의 다항식환을 만들 수 있다. 그 부정원을 $X$ 대신 $Y$로 쓴 환을 $D[X][Y]$로 쓰면, $D[X][Y]$는 유일 인수분해 정역이다.
:::

:::english
Let $D$ be a unique factorization domain. The polynomial ring $D[X]$ and constant polynomials $\kappa(c)$ are as in polynomial rings, and the degree $\deg$ is as in the degree of a polynomial. Units are as in units and fields, irreducible and prime elements are as in divisibility in integral domains, and factorizations into irreducibles are as in factorization into irreducibles.

1. (Unique factorization domain) $D[X]$ is a unique factorization domain.
2. (Integers and fields) $\mathbb{Z}[X]$ is a unique factorization domain. If $F$ is a field, then $F[X]$ is a unique factorization domain; this is the same conclusion as applying "a Euclidean domain is a unique factorization domain" to $F[X]$.
3. (Two indeterminates) Since the polynomial ring is defined over every commutative ring with unity, one can form the polynomial ring over the ring $D[X]$. Writing $D[X][Y]$ for this ring with its indeterminate written $Y$ instead of $X$, $D[X][Y]$ is a unique factorization domain.
:::

## 직관

$D[X]$의 영이 아니고 가역원이 아닌 원소를 기약원으로 쪼개려면, 먼저 계수의 공통 인수를 상수로 묶어 내고 남은 원시 다항식을 쪼갭니다. 차수가 $1$ 이상인 원시 다항식이 기약원이 아니면 차수가 $1$ 이상인 두 인수로 쪼개지는데(차수가 $0$인 인수는 원시라서 가역원이 됩니다), 그러면 두 인수의 차수가 모두 더 작으므로 차수에 대한 귀납으로 끝납니다. 묶어 낸 상수는 $D$에서 쪼개면 됩니다.

분해가 하나뿐이라는 것은 [[irreducibles-of-polynomial-ring-over-ufd|UFD 위의 다항식환의 기약원]]의 끝 문장, 곧 $D[X]$의 기약원이 모두 소원이라는 것에서 [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 판정으로 나옵니다. 이 정리를 $D[X]$에 다시 쓰면 부정원이 둘인 다항식환도 유일 인수분해 정역이 됩니다.

## 증명

:::idea
분해가 있다는 것은 "차수가 $m$인 영이 아니고 가역원이 아닌 원소는 기약원 분해를 갖는다"를 $m$에 대한 강한 귀납으로 보인다. 차수가 $0$이면 $D$의 분해를 $\kappa$로 옮기고, 차수가 $1$ 이상이면 원시 다항식으로 쓴 뒤 원시 부분을 차수가 더 작은 두 인수로 쪼갠다. 유일성은 기약원이 모두 소원이라는 것으로 판정한다.
:::

:::hint
원시 다항식 $f_1$이 $f_1 = gh$로 쪼개지고 $g$의 차수가 $0$이면 $g = \kappa(e)$이고 $e$는 $f_1$의 모든 계수를 나눕니다. 원시 다항식의 어느 번호를 쓰면 $e$가 가역원임을 알 수 있을까요?
:::

:::proof
**1.** [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $D[X]$는 정역이고, 영이 아닌 $g, h$에서 $\deg(gh) = \deg g + \deg h$이다. 다항식의 차수의 (7)과 [[polynomial-ring|다항식환]]의 (3)의 (i)($\kappa$는 단사)에 의해 $c \in D$에 대하여 $\kappa(c)$가 $D[X]$의 가역원인 것은 정확히 $c$가 $D$의 가역원일 때이고, $\deg f \ge 1$인 $f$는 가역원이 아니다. [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (3)에 의해 다음 둘을 보이면 된다.

- (i) $0$이 아니고 가역원이 아닌 모든 $f \in D[X]$가 기약원 분해를 갖는다.
- (ii) $D[X]$의 모든 기약원이 소원이다.

(ii)는 [[irreducibles-of-polynomial-ring-over-ufd|UFD 위의 다항식환의 기약원]]의 (4)의 끝 문장이다. 여기서 그 항목이 쓰는 분수체 꼴의 쌍으로는 [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (4)의 $(\operatorname{Frac} D, \iota_D)$를 잡는다.

(i)을 보이자. $0$ 이상인 정수 $m$마다 명제 $S_m$을 "차수가 $m$이고 가역원이 아닌 모든 $f \in D[X]$는 기약원 분해를 갖는다"로 두고, [[strong-induction|강한 귀납법]]을 $m = 0$, $r = 0$으로 쓴다. 영이 아닌 원소마다 차수가 있으므로 모든 $S_m$이 참이면 (i)이 성립한다.

기초 단계 $S_0$: $\deg f = 0$이고 $f$가 가역원이 아니라 하자. 다항식의 차수의 (2)에 의해 $f = \kappa(c)$이고 $c \ne 0$인 $c \in D$가 있으며, $f$가 가역원이 아니므로 $c$는 $D$의 가역원이 아니다. $D$는 유일 인수분해 정역이므로 $c$는 기약원 분해 $c_1, \dots, c_t$를 갖는다. $\kappa$는 $\kappa(1) = 1$인 환 준동형이므로 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (9)에 의해 $f = \kappa(c_1 \cdots c_t) = \kappa(c_1) \cdots \kappa(c_t)$이고, UFD 위의 다항식환의 기약원의 (2)에 의해 각 $\kappa(c_k)$는 $D[X]$의 기약원이다. 따라서 $\kappa(c_1), \dots, \kappa(c_t)$는 $f$의 기약원 분해이다.

귀납 단계: $k \ge 0$이고 $S_0, \dots, S_k$가 참이라 하자. $\deg f = k + 1 = n$이라 하자. $n \ge 1$이므로 $f$는 가역원이 아니다. [[primitive-polynomial|원시 다항식]]의 (4)에 의해 $c \ne 0$인 $c \in D$와 원시 다항식 $f_1$이 있어 $f = \kappa(c) f_1$이고 $\deg f_1 = n$이다.

먼저 $f_1$이 기약원 분해를 가짐을 보인다. $f_1$이 기약원이면 [[factorization-into-irreducibles|기약원 분해]]의 (5)에 의해 길이 $1$인 열 $f_1$이 그 분해이다. $f_1$이 기약원이 아니라 하자. $f_1 \ne 0$이고 $\deg f_1 \ge 1$이라 $f_1$은 가역원이 아니므로, 기약원의 정의에 의해 $f_1 = gh$이고 $g$도 $h$도 가역원이 아닌 $g, h \in D[X]$가 있다. $f_1 \ne 0$이므로 $g \ne 0$, $h \ne 0$이다. $\deg g = 0$이라 하면 다항식의 차수의 (2)에 의해 $g = \kappa(e)$이고 $e \ne 0$인 $e \in D$가 있다. $f_1 = \kappa(e) h$이므로 원시 다항식의 (1)에 의해 $e$는 $f_1$의 모든 계수를 나누고, 원시 다항식의 (3)의 (i)에 의해 $e$는 가역원이며, 따라서 $g$가 가역원이 되어 어긋난다. 그래서 $\deg g \ge 1$이고, 같은 논법으로 $\deg h \ge 1$이다. $\deg g + \deg h = n$이므로 $1 \le \deg g \le k$, $1 \le \deg h \le k$이고, $S_{\deg g}$와 $S_{\deg h}$에 의해 $g$와 $h$는 기약원 분해를 갖는다. 기약원 분해의 (4)에 의해 두 분해를 이어 붙인 열은 $gh = f_1$의 기약원 분해이다.

이제 $c$를 처리한다. $c$가 $D$의 가역원이면 $\kappa(c)$는 $D[X]$의 가역원이고, 기약원 분해의 (3)에 의해 $f_1$의 분해의 첫 항에 $\kappa(c)$를 곱한 열은 $\kappa(c) f_1 = f$의 기약원 분해이다. $c$가 가역원이 아니면 $\kappa(c)$는 차수가 $0$이고 가역원이 아니므로 $S_0$에 의해 기약원 분해를 갖고, 기약원 분해의 (4)에 의해 그것과 $f_1$의 분해를 이어 붙인 열은 $\kappa(c) f_1 = f$의 기약원 분해이다. 이것으로 $S_{k+1}$이 성립한다.

**2.** [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (4)에 의해 $\mathbb{Z}$([[ring-examples|환의 예]]의 (1))는 유일 인수분해 정역이므로 (1)에 의해 $\mathbb{Z}[X]$는 유일 인수분해 정역이다. $F$가 체이면 [[unique-factorization-domain|유일 인수분해 정역]]의 (1)에 의해 $F$는 유일 인수분해 정역이므로 (1)에 의해 $F[X]$는 유일 인수분해 정역이다. [[euclidean-domain|유클리드 정역]]의 (3)에 의해 $F[X]$는 유클리드 정역이므로, 유클리드 정역은 유일 인수분해 정역이다의 (2)를 $F[X]$에 쓴 결론도 같은 문장이다.

**3.** (1)에 의해 $D[X]$는 유일 인수분해 정역이다. 다항식환의 정의와 그 성질은 단위원을 갖는 가환환이면 어느 환에서나 성립하고 부정원의 글자는 성질에 영향을 주지 않으므로, (1)을 유일 인수분해 정역 $D[X]$에 쓰면 $D[X][Y]$는 유일 인수분해 정역이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}[X]$에서 $12X^2 - 12$의 기약원 분해]
$12X^2 - 12 = 12(X^2 - 1)$이고 $X^2 - 1$은 모닉이라 원시입니다. $\mathbb{Z}$에서 $12 = 2 \cdot 2 \cdot 3$이고 $X^2 - 1 = (X - 1)(X + 1)$이므로
$$12X^2 - 12 = 2 \cdot 2 \cdot 3 \cdot (X - 1)(X + 1)$$
입니다. $2$와 $3$은 소수라서 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (iii)에 의해 $\mathbb{Z}$의 기약원이고 [[irreducibles-of-polynomial-ring-over-ufd|UFD 위의 다항식환의 기약원]]의 (4)의 (i)로 기약원이고, $X - 1$과 $X + 1$은 모닉인 일차식이라 원시이며 $\mathbb{Q}$ 위에서 기약이므로 (4)의 (ii)로 기약원입니다. 같은 다항식을 $(2X - 2)(6X + 6)$으로 써도 두 인수는 기약원이 아니고(각각 $2(X - 1)$과 $2 \cdot 3 \cdot (X + 1)$), 끝까지 쪼개면 기약원 다섯 개가 연관원을 빼고 같게 나옵니다.
:::

:::example[$\mathbb{Z}[X][Y]$의 원소 $XY + 2Y$]
(3)의 환 $\mathbb{Z}[X][Y]$에서 $XY + 2Y = (X + 2)\,Y$입니다. 여기서 $X + 2$는 $\mathbb{Z}[X][Y]$의 상수 다항식(계수 환 $\mathbb{Z}[X]$의 원소)이고 $Y$는 부정원입니다. $X + 2$는 모닉인 일차식이라 원시이고 $\mathbb{Q}$ 위에서 기약이므로 UFD 위의 다항식환의 기약원의 (4)의 (ii)에 의해 $\mathbb{Z}[X]$의 기약원입니다. (2)에 의해 $\mathbb{Z}[X]$는 유일 인수분해 정역이므로 같은 항목을 $D = \mathbb{Z}[X]$와 쌍 $(\operatorname{Frac} \mathbb{Z}[X], \iota_{\mathbb{Z}[X]})$에 쓸 수 있습니다. 그 (2)에 의해 $X + 2$는 $\mathbb{Z}[X][Y]$의 기약원이고, $Y$는 모닉이라 [[primitive-polynomial|원시 다항식]]의 (2)의 (i)에 의해 원시이며 계수를 옮긴 것도 $Y$라서 [[irreducible-polynomial|기약 다항식]]의 (3)의 (ii)에 의해 체 위에서 기약이므로, (4)의 (ii)에 의해 $Y$도 기약원입니다.
:::

## 확인 질문

:::check[$D[X]$의 가역원이 아닌 상수 다항식 $\kappa(c)$의 기약원 분해의 인수는 모두 상수인가?]
그렇습니다. $\kappa(c) = g_1 \cdots g_r$이면 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 인수들의 차수의 합이 $0$이므로 모든 $g_k$의 차수가 $0$이고, 다항식의 차수의 (2)에 의해 모두 상수입니다. 그래서 상수 다항식의 기약원 분해는 $D$에서의 기약원 분해를 $\kappa$로 옮긴 것입니다.
:::

:::check[$\mathbb{Z}[X]$는 유일 인수분해 정역인데 모든 아이디얼이 주 아이디얼인가?]
아닙니다. [[euclidean-domain-examples|유클리드 정역의 예]]의 (4)에 의해 $\mathbb{Z}[X]$의 아이디얼 $2\mathbb{Z}[X] + X\mathbb{Z}[X]$는 주 아이디얼이 아닙니다. 그래서 유일 인수분해 정역이 모두 주 아이디얼 정역인 것은 아닙니다.
:::
