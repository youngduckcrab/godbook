---
title: 소원이 아닌 기약원
title_en: An Irreducible Element That Is Not Prime
aliases: [일차항이 없는 다항식의 환, 유일 인수분해 정역이 아닌 정역, irreducible but not prime, non-UFD example]
kind: proposition
field: ring-theory
msc: ["13F15"]
level: undergrad
summary: 체 F 위의 다항식 가운데 일차 계수가 0 인 것 전체 D 는 F[X] 의 부분환이고 정역이다. D 의 가역원은 0 이 아닌 상수뿐이고 X² 과 X³ 은 D 의 기약원이다. X⁶ 은 D 에서 X²·X²·X² 과 X³·X³ 의 길이가 다른 두 기약원 분해를 가지므로 D 는 유일 인수분해 정역이 아니고, X² 은 D 에서 X³·X³ 을 나누지만 X³ 을 나누지 않으므로 소원이 아니다.
requires: [ring, subring, integral-domain, field, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, divisibility-in-integral-domains, factorization-into-irreducibles, unique-factorization-domain, uniqueness-when-irreducibles-are-prime]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, Example 18.8 (p.228)과 Example 18.10 (p.229)"
    checked: original
    note: "Example 18.8(p.228)은 ℚ[x, y] 안에서 x², y², xy 로 생성한 부분환(단위원 포함)을 두고, 세 원소가 기약원이지만 xy 는 x²y² 을 나누면서 x² 도 y² 도 나누지 않으므로 소원이 아니라고 적는다. 이 항목의 (5)는 같은 발상을 한 변수의 다항식으로 옮긴 것이다(X 가 빠진 부분환에서 X² 이 X³·X³ 을 나누지만 X³ 을 나누지 않는다). Example 18.10(p.229)은 ℤ[√3 i] 에서 4 = 2·2 = (1 − √3 i)(1 + √3 i) 를 들어 유일 인수분해 정역이 아닌 정역을 보인다. 이 항목의 (4)는 같은 원소의 두 기약원 분해가 본질적으로 같지 않다는 같은 꼴의 논법이고, 이 항목에서는 두 분해의 길이가 다르다. 18.4절의 연습문제 17(p.236)은 'ufd 의 부분 정역은 모두 ufd 인가'를 묻는데, 이 항목의 D 는 F[X] 의 부분 정역이고 F[X] 는 Corollary 18.16(p.231)에 의해 ufd 이므로 그 물음의 반례가 된다. 연습문제 16(p.236)은 ℤ[√5 i] 가 ufd 가 아님을 보이라고 한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 D 의 기약원·소원·최대공약원 예를 다시 따지고 Stacks 034R 의 고르는 증명을 원문으로 확인."
added: 2026-12-03
---

:::statement
$F$가 [[field|체]]라 하자. 다항식환 $F[X]$, 계수 $\operatorname{coef}_n$, 상수 다항식과 읽는 약속, 부정원 $X$, 나누어떨어짐은 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$는 [[degree-of-a-polynomial|다항식의 차수]]의 것이다. 가역원은 [[field|가역원과 체]]의 것이고, 기약원과 소원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이며, 기약원 분해와 "본질적으로 같다"는 [[factorization-into-irreducibles|기약원 분해]]의 것이다.

$$D = \{f \in F[X] : \operatorname{coef}_1(f) = 0\}$$
로 두자. 곧 $D$는 일차 계수가 $0$인 다항식 전체의 집합이다. 아래에서 "$D$에서 $g \mid f$"는 환 $D$에서 나누어떨어짐을 뜻한다. 다음이 성립한다.

1. (정역) $D$는 $1 \in D$인 $F[X]$의 [[subring|부분환]]이고 [[integral-domain|정역]]이다. 모든 $c \in F$에서 상수 다항식 $c$는 $D$에 속하고, $k \ne 1$인 $0$ 이상의 모든 정수 $k$에서 $X^k \in D$이며, $X \notin D$이다.
2. (가역원) $D$의 가역원은 정확히 $0$이 아닌 $c \in F$의 상수 다항식 $c$들이다.
3. (기약원) $D$에는 차수가 $1$인 원소가 없다. $X^2$과 $X^3$은 $D$의 기약원이다.
4. (두 분해) $D$에서 $X^6 = X^2 X^2 X^2 = X^3 X^3$이다. 길이 $3$인 열 $X^2, X^2, X^2$와 길이 $2$인 열 $X^3, X^3$은 $D$에서 $X^6$의 기약원 분해이고, 두 열은 본질적으로 같지 않다. 따라서 $D$는 [[unique-factorization-domain|유일 인수분해 정역]]이 아니다.
5. (소원이 아닌 기약원) $D$에서 $X^2 \mid X^3 X^3$이지만 $D$에서 $X^2 \nmid X^3$이다. 따라서 $X^2$은 $D$의 기약원이지만 $D$의 소원이 아니다.
:::

:::english
Let $F$ be a field. The polynomial ring $F[X]$, coefficients $\operatorname{coef}_n$, constant polynomials and the reading convention, the indeterminate $X$ and divisibility are those of the entry on polynomial rings, and the degree $\deg$ is that of the entry on the degree of a polynomial. Units are those of the entry on units and fields, irreducible and prime elements are those of the entry on divisibility in integral domains, and factorizations into irreducibles and "essentially equal" are those of the entry on factorization into irreducibles.

Let
$$D = \{f \in F[X] : \operatorname{coef}_1(f) = 0\},$$
the set of polynomials whose coefficient of degree $1$ is $0$. Below, "$g \mid f$ in $D$" means divisibility in the ring $D$. The following hold.

1. (Integral domain) $D$ is a subring of $F[X]$ with $1 \in D$, and it is an integral domain. For every $c \in F$ the constant polynomial $c$ lies in $D$; for every integer $k \ge 0$ with $k \ne 1$ we have $X^k \in D$; and $X \notin D$.
2. (Units) The units of $D$ are precisely the constant polynomials $c$ with $c \in F$, $c \ne 0$.
3. (Irreducibles) $D$ has no element of degree $1$. $X^2$ and $X^3$ are irreducible elements of $D$.
4. (Two factorizations) In $D$, $X^6 = X^2 X^2 X^2 = X^3 X^3$. The sequence $X^2, X^2, X^2$ of length $3$ and the sequence $X^3, X^3$ of length $2$ are factorizations into irreducibles of $X^6$ in $D$, and they are not essentially equal. Hence $D$ is not a unique factorization domain.
5. (An irreducible that is not prime) $X^2 \mid X^3 X^3$ in $D$, but $X^2 \nmid X^3$ in $D$. Hence $X^2$ is an irreducible element of $D$ but not a prime element of $D$.
:::

## 직관

$D$는 $F[X]$에서 일차항 $X$를 쓸 수 없게 한 환입니다. $F[X]$에서는 $X^2 = X \cdot X$, $X^3 = X \cdot X \cdot X$로 쪼개지지만, $D$에는 차수가 $1$인 조각이 없으므로 $X^2$과 $X^3$이 더 쪼개지지 않습니다. 레고에 빗대면, 길이 $1$인 블록이 없고 길이 $2$와 $3$인 블록만 있는 상자입니다. 길이 $6$인 막대는 길이 $2$ 세 개로도, 길이 $3$ 두 개로도 만들 수 있고, 두 방법의 블록 개수가 다르니 "조각은 어떻게 쪼개든 같다"가 깨집니다.

같은 사정이 소원 쪽에서도 보입니다. $X^2$은 $X^3 X^3 = X^6$을 나누지만, $X^3$을 나누려면 $X^3 = X^2 \cdot X$가 되어야 하는데 $X$는 $D$에 없습니다. 그래서 $X^2$은 유클리드 보조정리의 성질을 갖지 않습니다. [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)에 의해 유일 인수분해 정역의 기약원은 모두 소원이므로, (5)만으로도 $D$가 유일 인수분해 정역이 아님을 다시 알 수 있습니다.

## 증명

:::idea
$D$의 원소끼리의 곱은 $F[X]$에서의 곱이므로 차수가 더해진다. 차수가 $1$인 원소가 없다는 것이 모든 것의 열쇠이다. $X^2$이나 $X^3$을 두 원소의 곱으로 쓰면 차수의 합이 $2$나 $3$인데, $1$을 쓸 수 없으니 한쪽의 차수가 $0$이고 그것은 가역원이다.
:::

:::hint
(1)에서 곱에 닫혀 있음은 곱의 일차 계수 $\operatorname{coef}_1(fg) = \operatorname{coef}_0(f)\operatorname{coef}_1(g) + \operatorname{coef}_1(f)\operatorname{coef}_0(g)$에서 나옵니다.
:::

:::proof
**쓰는 사실.** "다항식환의 ($n$)"은 [[polynomial-ring|다항식환]]의 ($n$), "차수의 ($n$)"은 [[degree-of-a-polynomial|다항식의 차수]]의 ($n$), "부분환의 ($n$)"은 [[subring|부분환]]의 ($n$)이다. $F$는 정역이므로([[field|가역원과 체]]의 (3)) 차수의 (6)에 의해 $F[X]$는 정역이고, $0$이 아닌 $f, g \in F[X]$에서 $\deg(fg) = \deg f + \deg g$이다.

**1.** $c \in F$이면 다항식환의 (3)에 의해 상수 다항식 $c$의 일차 계수는 $0$이므로 $c \in D$이다. 특히 $0, 1 \in D$이다. 다항식환의 (4)의 (iii)에 의해 $\operatorname{coef}_1(X^k)$는 $k = 1$이면 $1$, $k \ne 1$이면 $0$이므로 $k \ne 1$이면 $X^k \in D$이고 $X = X^1 \notin D$이다($1 \ne 0$).

$f, g \in D$라 하자. 다항식환의 (2)에 의해 $\operatorname{coef}_1(f - g) = \operatorname{coef}_1(f) - \operatorname{coef}_1(g) = 0$이다. 곱의 계수의 정의와 [[finite-sums-in-a-ring|환의 유한 합]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{coef}_1(fg) &= \operatorname{coef}_0(f)\operatorname{coef}_1(g) \\
&\quad + \operatorname{coef}_1(f)\operatorname{coef}_0(g) = 0
\end{aligned}
$$
이다. 따라서 $f - g \in D$, $fg \in D$이고 $D \ne \emptyset$이므로 부분환의 (2)에 의해 $D$는 $F[X]$의 부분환이다. $1 \in D$이므로 [[integral-domain|영인자와 정역]]의 (4)에 의해 $D$는 정역이다. 부분환의 (1)에 의해 $D$의 원소의 합, 차, 곱은 $F[X]$에서 계산한 것과 같고, 이후 이것을 말없이 쓴다.

**2.** $c \in F$, $c \ne 0$이면 $c^{-1} \in F$이고 상수 다항식 $c$, $c^{-1}$은 (1)에 의해 $D$에 속하며, 다항식환의 (3)의 (i)에 의해 그 곱은 $1$이다. 따라서 $c$는 $D$의 가역원이다. 거꾸로 $u$가 $D$의 가역원이면 $uv = 1$인 $v \in D$가 있고, 이 등식은 $F[X]$에서도 성립하므로 $u$는 $F[X]$의 가역원이다. 차수의 (7)에 의해 $u$는 $0$이 아닌 $c \in F$의 상수 다항식 $c$이다.

**3.** $f \in D$이고 $f \ne 0$이며 $\deg f = 1$이면, 차수의 정의에 의해 $\operatorname{coef}_1(f) \ne 0$이므로 $f \notin D$가 되어 어긋난다. 따라서 $D$에는 차수가 $1$인 원소가 없다.

$m = 2$ 또는 $m = 3$이라 하자. (1)에 의해 $X^m \in D$이고, 차수의 (2)에 의해 $X^m \ne 0$이고 $\deg X^m = m \ne 0$이므로 (2)에 의해 $X^m$은 $D$의 가역원이 아니다. $g, h \in D$이고 $X^m = gh$라 하자. $X^m \ne 0$이므로 $g \ne 0$, $h \ne 0$이고, $\deg g + \deg h = m$이다. 앞 문단에 의해 $\deg g \ne 1$, $\deg h \ne 1$이다. $m = 2$이면 $0$ 이상의 정수 두 개의 합이 $2$이고 어느 것도 $1$이 아니므로 한쪽이 $0$이다. $m = 3$이면 합이 $3$인 두 수 가운데 한쪽이 $1$이 아니려면 $(0, 3)$이나 $(3, 0)$이어야 하므로 역시 한쪽이 $0$이다. 차수가 $0$인 쪽은 차수의 (2)에 의해 $0$이 아닌 상수 다항식이고 (2)에 의해 $D$의 가역원이다. 따라서 $X^m$은 $D$의 기약원이다.

**4.** [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (1)과 지수법칙 (6)의 (ii)에 의해 $X^2 X^2 X^2 = X^{2+2+2} = X^6$이고 $X^3 X^3 = X^6$이다. (3)에 의해 두 열은 기약원의 열이므로 $D$에서 $X^6$의 기약원 분해이다. 본질적으로 같은 두 열은 길이가 같은데 $3 \ne 2$이므로 두 열은 본질적으로 같지 않다. 같은 원소의 두 기약원 분해가 본질적으로 같지 않으므로 유일 인수분해 정역의 정의의 (ii)가 성립하지 않는다.

**5.** (1)에 의해 $X^4 \in D$이고 $X^2 X^4 = X^6 = X^3 X^3$이므로 $D$에서 $X^2 \mid X^3 X^3$이다. $D$에서 $X^2 \mid X^3$이라 하면 $X^3 = X^2 h$인 $h \in D$가 있다. $X^3 \ne 0$이므로 $h \ne 0$이고 $3 = 2 + \deg h$에서 $\deg h = 1$인데, 이것은 (3)에 어긋난다. 따라서 $D$에서 $X^2 \nmid X^3$이다. 소원의 정의를 $b = c = X^3$으로 보면 $X^2$은 소원이 아니고, (3)에 의해 $X^2$은 기약원이다. $\blacksquare$
:::

## 예시와 반례

:::example[$F = \mathbb{R}$일 때 $D$의 두 원소의 곱]
$F = \mathbb{R}$로 두고([[field|가역원과 체]]의 (4)) $f = 1 + X^2$, $g = X^3 - 2X^2$이라 합시다. 둘 다 일차 계수가 $0$이므로 $D$의 원소입니다. 곱은
$$fg = -2X^2 + X^3 - 2X^4 + X^5$$
이고 일차 계수가 $0$이므로 (1)대로 $D$의 원소입니다. $\deg(fg) = 5 = 2 + 3$이고, $g = X^2(X - 2)$로 쓰면 $X - 2$의 일차 계수가 $1$이므로 이 식은 $D$ 안의 곱이 아닙니다.
:::

:::counterexample[$F[X]$에서는 $X^2$이 기약원이 아니다]
$F[X]$에서 $X^2 = X \cdot X$이고, 차수의 (7)에 의해 $X$는 $F[X]$의 가역원이 아닙니다(차수가 $1$). 따라서 $X^2$은 $F[X]$의 기약원이 아닙니다. 기약원인지는 원소만이 아니라 어느 환에서 보는지에 달려 있습니다. $F[X]$에서는 $X^2 X^2 X^2$과 $X^3 X^3$이 모두 $X$ 여섯 개의 곱으로 더 쪼개지므로, (4)와 같은 어긋남이 생기지 않습니다.
:::

## 확인 질문

:::check[$X^4$는 $D$의 기약원인가?]
아닙니다. (1)에 의해 $X^2 \in D$이고 $X^4 = X^2 X^2$이며, (3)에 의해 $X^2$은 기약원이어서 가역원이 아닙니다. 두 인수가 모두 가역원이 아니므로 $X^4$는 기약원이 아닙니다.
:::

:::check[$D$에서 $X^5$의 기약원 분해를 하나 들 수 있는가?]
$X^5 = X^2 X^3$이고 (3)에 의해 $X^2$과 $X^3$은 $D$의 기약원이므로, 길이 $2$인 열 $X^2, X^3$이 $D$에서 $X^5$의 기약원 분해입니다.
:::
