---
title: 준소 아이디얼
title_en: Primary Ideals
aliases: [으뜸 아이디얼, P-준소 아이디얼, primary ideal, P-primary ideal]
kind: definition
field: ring-theory
msc: ["13A15"]
level: undergrad
summary: "진아이디얼 Q 가 준소 아이디얼인 것은 ab 가 Q 에 들고 a 가 Q 에 들지 않으면 b 의 어떤 거듭제곱이 Q 에 들 때이다. 준소 아이디얼의 근기는 소 아이디얼이다. 근기가 극대 아이디얼이면 준소이지만, 소 아이디얼의 거듭제곱은 준소가 아닐 수 있다."
requires: [set, mathematical-induction, ring, ideal, field, integral-domain, maximal-and-prime-ideals, product-of-ideals, product-of-finitely-many-ideals, finite-products-in-a-commutative-ring, radical-of-an-ideal, quotient-ring, ideals-of-a-quotient-ring, polynomial-ring-in-several-variables, substitution-in-several-variables, properties-of-polynomial-rings-in-several-variables, divisibility-in-integral-domains, principal-ideal-domain, prime-number, cyclic-module-and-annihilator, quotient-module, maximal-condition-on-submodules, minimal-prime-ideals, associated-prime-ideal, prime-filtration-of-a-module]
sources:
  - ref: stevens-early-proofs-nullstellensatz
    loc: "6절 'Proofs using primary decomposition', 20–21쪽, Definition 6.1과 Proposition 6.2"
    checked: original
    note: "정의와 (1)의 (ii)는 Definition 6.1과 그 다음 문장이다. 출처의 정의는 뇌터 환에 대한 것이고 진아이디얼이라는 조건을 적지 않는다. (4)의 (ii)는 Proposition 6.2 이고, 출처는 소 아이디얼이 유한생성이라는 것에서 바로 나온다고 한다. 이 항목은 극소 소 아이디얼의 (3)에서 얻는다. 반례 '근기가 소 아이디얼이라는 것만으로는 부족하다'의 아이디얼은 21쪽에서 분해가 하나가 아닌 예로 든 (x², xy) 와 같은 대상이다. '역사와 맥락'의 문장은 20쪽의 두 문단을 옮긴 것이다."
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/Ideal/IsPrimary.lean:34–39 (isPrimary_iff), 41–43 (IsPrime.isPrimary), 45–46 (isPrime_radical), 48–61 (isPrimary_of_isMaximal_radical), 63–65 (IsPrimary.inf); Mathlib/RingTheory/Ideal/AssociatedPrime/Basic.lean:288 (associatedPrimes.eq_singleton_of_isPrimary)"
    checked: original
    note: "isPrimary_iff 는 I ≠ R 을 조건에 넣은 정의이고 이 항목의 정의와 같다. 나머지는 차례로 (1)의 (i), (1)의 (ii), (2), (3), 그리고 (4)의 (i)의 한쪽(준소이면 연관 소 아이디얼이 하나)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 소 아이디얼을 피하는 논법과 준소 분해의 진술, 예와 반례의 계산을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이라 하자. [[ideal|아이디얼]]과 진아이디얼은 그 항목의 것이고, 소 아이디얼과 극대 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것, 근기는 [[radical-of-an-ideal|아이디얼의 근기]]의 것, 아이디얼의 거듭제곱은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 것이다.

**정의.** $R$의 아이디얼 $Q$가 **준소 아이디얼**(primary ideal)인 것은 정확히 $Q$가 진아이디얼이고, 모든 $a, b \in R$에 대하여 $ab \in Q$이고 $a \notin Q$이면 $b^n \in Q$인 자연수 $n$이 있을 때, 곧 $b \in \operatorname{rad} Q$일 때이다. $P$가 $R$의 소 아이디얼일 때, 준소 아이디얼 $Q$가 **$P$-준소**($P$-primary)인 것은 정확히 $\operatorname{rad} Q = P$일 때이다.

다음이 성립한다.

1. (근기)
   - (i) $R$의 소 아이디얼 $P$는 $P$-준소 아이디얼이다.
   - (ii) $Q$가 준소 아이디얼이면 $\operatorname{rad} Q$는 소 아이디얼이다. 따라서 $Q$는 $\operatorname{rad} Q$-준소이고, $\operatorname{rad} Q$는 $Q$ 위의 하나뿐인 극소 소 아이디얼이다([[minimal-prime-ideals|극소 소 아이디얼]]의 뜻).
2. (근기가 극대인 경우) $I$가 $R$의 아이디얼이고 $\operatorname{rad} I$가 $R$의 극대 아이디얼이면 $I$는 준소 아이디얼이다. 특히 $\mathfrak{m}$이 극대 아이디얼이고 $n$이 자연수이면 $\mathfrak{m}^n$은 $\mathfrak{m}$-준소 아이디얼이다.
3. (교집합) $P$가 $R$의 소 아이디얼이고 $n$이 자연수이며 $Q_1, \dots, Q_n$이 모두 $P$-준소 아이디얼이면 $Q_1 \cap \cdots \cap Q_n$도 $P$-준소 아이디얼이다.
4. (극대 조건을 갖는 환) $R$이 [[maximal-condition-on-submodules|극대 조건]]을 갖고 $I$가 $R$의 진아이디얼이며 $P$가 $R$의 소 아이디얼이라 하자.
   - (i) $I$가 $P$-준소인 것은 정확히 $\operatorname{Ass}_R(R/I) = \{P\}$일 때이다. $\operatorname{Ass}_R$은 [[associated-prime-ideal|연관 소 아이디얼]]의 것이다.
   - (ii) $I$가 $P$-준소이면 $P^n \subseteq I$인 자연수 $n$이 있다.
5. (주 아이디얼 정역) $D$가 [[principal-ideal-domain|주 아이디얼 정역]]이면, $D$의 준소 아이디얼은 정확히 $\{0\}$과, $D$의 기약원 $p$와 자연수 $n$에 대한 $p^nD$이다. 특히 $\mathbb{Z}$의 준소 아이디얼은 정확히 $\{0\}$과, 소수 $p$와 자연수 $n$에 대한 $p^n\mathbb{Z}$이다.
6. (거듭제곱이 준소가 아닌 소 아이디얼) $k$가 [[field|체]]이고 $B = k[X_1, X_2, X_3]$이며 $X = X_1$, $Y = X_2$, $Z = X_3$이라 하자([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]). $A = B/(XY - Z^2)B$로 두고 $X$, $Y$, $Z$의 잉여류를 $x$, $y$, $z$라 하면, $P = xA + zA$는 $A$의 소 아이디얼이지만 $P^2$은 준소 아이디얼이 아니다. 자세히 말해 $xy \in P^2$이고 $x \notin P^2$이며, 모든 자연수 $n$에서 $y^n \notin P^2$이다.
:::

:::english
Let $R$ be a commutative ring with identity.

**Definition.** An ideal $Q$ of $R$ is a **primary ideal** if and only if $Q$ is proper and, for all $a, b \in R$, $ab \in Q$ and $a \notin Q$ imply that $b^n \in Q$ for some positive integer $n$, that is, $b \in \operatorname{rad} Q$. For a prime ideal $P$ of $R$, a primary ideal $Q$ is **$P$-primary** if and only if $\operatorname{rad} Q = P$.

The following hold.

1. (Radical)
   - (i) A prime ideal $P$ of $R$ is a $P$-primary ideal.
   - (ii) If $Q$ is a primary ideal, then $\operatorname{rad} Q$ is a prime ideal. Hence $Q$ is $\operatorname{rad} Q$-primary, and $\operatorname{rad} Q$ is the only minimal prime ideal over $Q$.
2. (Maximal radical) If $I$ is an ideal of $R$ and $\operatorname{rad} I$ is a maximal ideal, then $I$ is primary. In particular, if $\mathfrak{m}$ is a maximal ideal and $n$ a positive integer, $\mathfrak{m}^n$ is an $\mathfrak{m}$-primary ideal.
3. (Intersections) If $P$ is a prime ideal, $n$ a positive integer and $Q_1, \dots, Q_n$ are $P$-primary ideals, then $Q_1 \cap \cdots \cap Q_n$ is a $P$-primary ideal.
4. (Rings with the maximal condition) Suppose $R$ has the maximal condition, $I$ is a proper ideal and $P$ a prime ideal of $R$.
   - (i) $I$ is $P$-primary if and only if $\operatorname{Ass}_R(R/I) = \{P\}$.
   - (ii) If $I$ is $P$-primary, then $P^n \subseteq I$ for some positive integer $n$.
5. (Principal ideal domains) If $D$ is a principal ideal domain, its primary ideals are exactly $\{0\}$ and the ideals $p^nD$ for irreducible elements $p$ of $D$ and positive integers $n$. In particular the primary ideals of $\mathbb{Z}$ are exactly $\{0\}$ and the $p^n\mathbb{Z}$ for primes $p$ and positive integers $n$.
6. (A prime ideal with a non-primary power) Let $k$ be a field, $B = k[X_1, X_2, X_3]$, $X = X_1$, $Y = X_2$, $Z = X_3$. Let $A = B/(XY - Z^2)B$ and let $x$, $y$, $z$ be the classes of $X$, $Y$, $Z$. Then $P = xA + zA$ is a prime ideal of $A$, but $P^2$ is not a primary ideal. In detail, $xy \in P^2$, $x \notin P^2$, and $y^n \notin P^2$ for every positive integer $n$.
:::

## 직관

$\mathbb{Z}$에서 소수 $p$의 배수 전체는 소 아이디얼이고, $p$의 거듭제곱 $p^n$의 배수 전체가 준소 아이디얼입니다. 정수를 소인수분해할 때 $12 = 2^2 \cdot 3$에서 $2^2$ 하나가 한 덩어리인 것처럼, 준소 아이디얼은 소 아이디얼 하나에 딸린 덩어리입니다.

정의는 소 아이디얼의 정의를 조금 늦춘 것입니다. 소 아이디얼에서는 $ab$가 들면 $a$나 $b$가 듭니다. 준소 아이디얼에서는 $ab$가 들고 $a$가 들지 않으면 $b$ 자신은 아니어도 $b$의 거듭제곱이 듭니다. $4\mathbb{Z}$에서 $2 \cdot 6 = 12 \in 4\mathbb{Z}$이고 $2 \notin 4\mathbb{Z}$이지만 $6^2 = 36 \in 4\mathbb{Z}$인 것이 그 예입니다. 몫환의 말로는 $R/Q$에서 $0$이 아닌 원소를 $0$으로 만드는 원소는 모두 거듭제곱하면 $0$이 된다는 뜻입니다.

준소 아이디얼을 소 아이디얼의 거듭제곱이라고 정의하지 않는 까닭이 두 가지 있습니다. 하나는 (6)입니다. 소 아이디얼의 거듭제곱이 준소가 아닐 수 있습니다. 다른 하나는 거듭제곱이 아닌 준소 아이디얼이 있다는 것입니다. $k[X, Y]$에서 $X^2$과 $Y$로 생성한 아이디얼은 (2)에 의해 준소이지만 소 아이디얼의 거듭제곱이 아닙니다(예시 '거듭제곱이 아닌 준소 아이디얼'). $\mathbb{Z}$에서 두 개념이 나란히 가는 것은 주 아이디얼 정역이어서 생기는 일입니다.

(2)는 근기가 극대 아이디얼이면 준소라고 말합니다. "극대"를 "소"로 바꾸면 거짓이고, (6)이 바로 그 반례입니다. $P^2$의 근기는 소 아이디얼 $P$이기 때문입니다.

:::remark[(1)–(6)의 증명]
**(1)** (i) [[radical-of-an-ideal|아이디얼의 근기]]의 (4)에 의해 $\operatorname{rad} P = P$이고, $ab \in P$, $a \notin P$이면 $b \in P$이다.

(ii) $Q$가 진아이디얼이므로 아이디얼의 근기의 (2)에 의해 $\operatorname{rad} Q$는 진아이디얼이다. $ab \in \operatorname{rad} Q$이고 $a \notin \operatorname{rad} Q$라 하자. $(ab)^m = a^mb^m \in Q$인 자연수 $m$이 있고 $a^m \notin Q$이므로, $Q$가 준소라는 것에서 $(b^m)^n \in Q$인 자연수 $n$이 있다. 따라서 $b \in \operatorname{rad} Q$이다. $P'$이 $Q \subseteq P'$인 소 아이디얼이면 아이디얼의 근기의 (2)와 (4)에 의해 $\operatorname{rad} Q \subseteq P'$이므로 $\operatorname{rad} Q$는 $Q$를 포함하는 소 아이디얼 가운데 최소이다.

**(2)** $\mathfrak{m} = \operatorname{rad} I$라 하자. $\mathfrak{m} \ne R$이므로 아이디얼의 근기의 (2)에 의해 $I \ne R$이다. $ab \in I$이고 $b \notin \mathfrak{m}$이라 하자. $a \in I$임을 보이면 된다. $\mathfrak{m} + bR$은 $\mathfrak{m}$을 포함하고 $\mathfrak{m}$과 다르므로 $R$이고, $1 = u + rb$인 $u \in \mathfrak{m}$과 $r \in R$이 있다. $u^m \in I$인 자연수 $m$이 있다. $u = 1 - rb$이므로 $u^m - 1 \in bR$이다. 실제로 몫환 $R/bR$에서 $u$의 잉여류는 $1$의 잉여류와 같다. 따라서 $1 = u^m + bd$인 $d \in R$이 있고 $a = au^m + abd \in I$이다.

$n \ge 1$이고 $x \in \mathfrak{m}$이면 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (3)에 의해 $x^n \in \mathfrak{m}^n$이므로 $\mathfrak{m} \subseteq \operatorname{rad}(\mathfrak{m}^n)$이고, $\mathfrak{m}^n \subseteq \mathfrak{m}$이므로 $\operatorname{rad}(\mathfrak{m}^n) \subseteq \operatorname{rad} \mathfrak{m} = \mathfrak{m}$이다. 따라서 $\operatorname{rad}(\mathfrak{m}^n) = \mathfrak{m}$이고 앞의 결과를 쓴다.

**(3)** $Q = Q_1 \cap \cdots \cap Q_n$이라 하자. 아이디얼의 근기의 (3)과 $n$에 관한 [[mathematical-induction|귀납법]]에 의해 $\operatorname{rad} Q = P$이다. $Q \subseteq Q_1$이므로 $Q$는 진아이디얼이다. $ab \in Q$이고 $a \notin Q$이면 $a \notin Q_i$인 $i$가 있고, $ab \in Q_i$이므로 $b \in \operatorname{rad} Q_i = P = \operatorname{rad} Q$이다.

**(4)** (i) $I$가 $P$-준소라 하자. $R/I$는 영가군이 아니므로 [[associated-prime-ideal|연관 소 아이디얼]]의 (3)의 (ii)에 의해 $\operatorname{Ass}_R(R/I)$는 공집합이 아니다. $P'$이 그 원소라 하고 $P' = \operatorname{Ann}_R(a + I)$, $a \notin I$라 하자. [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (5)에 의해 $P' = \{b \in R : ab \in I\}$이므로 $I \subseteq P'$이고, $I$가 $P$-준소이므로 $P' \subseteq P$이다. $P'$은 소 아이디얼이므로 $P = \operatorname{rad} I \subseteq P'$이다. 따라서 $P' = P$이다.

거꾸로 $\operatorname{Ass}_R(R/I) = \{P\}$라 하자. [[prime-filtration-of-a-module|소 아이디얼로 만든 부분가군의 열]]의 (3)에 의해 $I$ 위의 극소 소 아이디얼은 모두 $P$와 같고, 극소 소 아이디얼의 (2)와 (3)에 의해 $\operatorname{rad} I = P$이다. $ab \in I$이고 $a \notin I$이면 $b(a + I) = 0$이고 $a + I \ne 0$이므로, 연관 소 아이디얼의 (4)에 의해 $b \in P = \operatorname{rad} I$이다. 따라서 $I$는 $P$-준소이다.

(ii) 극소 소 아이디얼의 (3)에 의해 $P^n = (\operatorname{rad} I)^n \subseteq I$인 자연수 $n$이 있다.

**(5)** $D$는 정역이므로 $\{0\}$은 소 아이디얼이고 (1)의 (i)에 의해 준소이다. $p$가 기약원이면 [[principal-ideal-domain|주 아이디얼 정역]]의 (5)에 의해 $pD$는 극대 아이디얼이고 아이디얼의 유한 곱과 거듭제곱의 (8)의 (iv)에 의해 $(pD)^n = p^nD$이므로 (2)에 의해 $p^nD$는 준소이다. 거꾸로 $Q$가 $\{0\}$이 아닌 준소 아이디얼이라 하고 $Q = cD$라 하자. $\operatorname{rad} Q$는 $\{0\}$이 아닌 소 아이디얼이므로, [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (7)과 (6)에 의해 $\operatorname{rad} Q = pD$인 기약원 $p$가 있고 $p$는 소원이다. $p^m \in Q$인 자연수 $m$이 있으므로 $c \mid p^m$이다. $c \mid p^m$이면 $cD = p^nD$인 정수 $0 \le n \le m$이 있음을 $m$에 관한 귀납법으로 보인다. $m = 0$이면 $c$는 가역원이고 $n = 0$이다. $m \ge 1$이고 $cd = p^m$이라 하자. $p$는 소원이므로 $p \mid c$이거나 $p \mid d$이다. $c = pc'$이면 $c'd = p^{m-1}$이므로 귀납법의 가정에 의해 $c'D = p^nD$이고 $cD = p^{n+1}D$이다. $d = pd'$이면 $cd' = p^{m-1}$이므로 귀납법의 가정을 $c$에 쓴다. $Q \ne D$이므로 $n \ge 1$이다. $\mathbb{Z}$에서는 정역의 나누어떨어짐과 기약원의 (9)의 (iii)에 의해 기약원이 소수이거나 소수의 음수이므로 마지막 문장이 나온다.

**(6)** $E = XB + ZB$로 두자. [[substitution-in-several-variables|여러 변수의 다항식에 값 대입하기]]의 (8)의 (i)에 의해 $X$, $Z$를 $0$으로, $Y$를 $Y$로, 상수를 그 상수로 보내는 환 준동형 $\varepsilon : B \to B$가 있다. $f \in B$를 단항식의 일차결합으로 쓰면 $X$나 $Z$로 나누어떨어지는 단항식은 $E$에 들고 $\varepsilon$에서 $0$이 되며, 나머지 단항식 $Y^j$는 그대로 $Y^j$으로 간다. 따라서 $\varepsilon(f) = 0$인 것은 정확히 $f \in E$일 때이다. [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)에 의해 $B$는 정역이고 $\varepsilon(1) = 1 \ne 0$이므로 $E$는 $B$의 소 아이디얼이다. $XY - Z^2 \in E$이므로 $(XY - Z^2)B$는 진아이디얼이고, [[ideals-of-a-quotient-ring|몫환의 진아이디얼·극대 아이디얼·소 아이디얼]]의 (3)에 의해 $E$의 상 $P = xA + zA$는 $A$의 소 아이디얼이다.

$xy = z^2 \in P^2$이다. $P^2$은 $x^2$, $xz$, $z^2$으로 생성된다. 따라서 $f \in B$의 잉여류가 $P^2$에 속하는 것은 정확히 $f$가 $X^2$, $XZ$, $Z^2$, $XY - Z^2$으로 생성한 $B$의 아이디얼 $L$에 속할 때이다. $XY = (XY - Z^2) + Z^2$이므로 $L$은 $X^2$, $XZ$, $Z^2$, $XY$로도 생성된다. $f \in L$이면 $f$는 이 네 단항식의 배수의 합이고, [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (6)의 (i)과 (iii)에 의해 $f$의 받침의 지수마다 그 단항식은 네 단항식 가운데 하나로 나누어떨어진다. $X$는 네 단항식 어느 것으로도 나누어떨어지지 않고, $Y^n$은 $X$로도 $Z$로도 나누어떨어지지 않으므로 $X \notin L$이고 $Y^n \notin L$이다. 곧 $x \notin P^2$이고 $y^n \notin P^2$이다. $xy \in P^2$이므로 $P^2$은 준소가 아니다.
:::

## 예시와 반례

:::example[거듭제곱이 아닌 준소 아이디얼]
$k$가 체이고 $A = k[X, Y]$, $\mathfrak{m} = XA + YA$, $Q = X^2A + YA$라 합시다. $\mathfrak{m}$은 $X$와 $Y$에 $0$을 대입하는 준동형 $A \to k$의 핵이므로 극대 아이디얼입니다. $X, Y \in \operatorname{rad} Q$이고 $1 \notin Q$이므로 $\operatorname{rad} Q = \mathfrak{m}$이고, (2)에 의해 $Q$는 $\mathfrak{m}$-준소입니다. $Q$가 어떤 소 아이디얼의 거듭제곱이라면 근기가 $\mathfrak{m}$이므로 $\mathfrak{m}^n$ 꼴이어야 합니다. 그러나 $X \in \mathfrak{m}$이고 $X \notin Q$이므로 $Q \ne \mathfrak{m}$이고, $n \ge 2$이면 $\mathfrak{m}^n$의 원소는 모두 차수가 $2$ 이상인 항만 가지므로 $Y \in Q$는 $\mathfrak{m}^n$에 들지 않습니다.
:::

:::example[(6)의 환에서 무슨 일이 일어나는가]
$k = \mathbb{R}$이면 $XY = Z^2$은 공간의 원뿔이고, $P$는 원뿔 위의 직선 $X = Z = 0$에 해당합니다. 이 직선의 원점이 아닌 점 근처에서는 $y \ne 0$이므로 $x = z^2/y$로 쓸 수 있고, $x$는 직선에서 두 번 $0$이 되는 함수입니다. 그래서 $x$는 $P^2$에 들 만하지만, $y = 0$인 원점에서는 $y$로 나눌 수 없어서 들지 못합니다. $xy \in P^2$이고 $x \notin P^2$이라는 것이 이 사정을 식으로 적은 것입니다.
:::

:::counterexample[근기가 소 아이디얼이라는 것만으로는 부족하다]
$A = k[X, Y]$에서 $I = X^2A + XYA$를 봅시다. $X \in \operatorname{rad} I$이고 $I \subseteq XA$이며 $XA$는 소 아이디얼이므로 $\operatorname{rad} I = XA$입니다. 그러나 $XY \in I$이고 $X \notin I$이며 $Y$의 어떤 거듭제곱도 $XA$에 들지 않으므로 $I$에도 들지 않습니다. 따라서 $I$는 준소 아이디얼이 아닙니다.
:::

## 역사와 맥락

Stevens 의 글에 따르면 준소 아이디얼은 Lasker 가 다항식환에서 처음 도입했고, Lasker 는 준소 분해로 영점정리의 새 증명을 주었습니다. 지금의 정의는 Emmy Noether 의 것이고 모든 뇌터 환에 통합니다.

## 확인 질문

:::check[정의에서 a 와 b 의 자리를 바꾸면 다른 조건이 되는가?]
되지 않습니다. 환이 가환이므로 $ab = ba$이고, 정의는 모든 $a$, $b$에 대한 것입니다. $b \notin Q$이면 $a$의 어떤 거듭제곱이 $Q$에 든다는 말도 함께 들어 있습니다. 예를 들어 $4\mathbb{Z}$에서 $2 \cdot 6 \in 4\mathbb{Z}$이고 $6 \notin 4\mathbb{Z}$이며 $2^2 \in 4\mathbb{Z}$입니다.
:::

:::check[6ℤ 는 왜 준소 아이디얼이 아닌가?]
$2 \cdot 3 \in 6\mathbb{Z}$이고 $2 \notin 6\mathbb{Z}$인데, $3$의 거듭제곱은 홀수이므로 $6\mathbb{Z}$에 들지 않습니다. 근기 $6\mathbb{Z}$가 소 아이디얼이 아니라는 것으로도 알 수 있습니다.
:::
