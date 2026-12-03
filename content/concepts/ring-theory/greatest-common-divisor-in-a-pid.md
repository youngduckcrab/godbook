---
title: 주 아이디얼 정역의 최대공약원
title_en: Greatest Common Divisors in Principal Ideal Domains
aliases: [최대공약원, 정역의 최대공약원, 공약원, greatest common divisor in an integral domain, gcd in a PID]
kind: definition
field: ring-theory
msc: ["13A05", "13F10"]
level: undergrad
summary: 정역에서 a 와 b 를 모두 나누고 a 와 b 의 모든 공약원으로 나누어떨어지는 원소를 a 와 b 의 최대공약원이라 한다. 최대공약원은 있으면 연관원을 빼고 하나뿐이고, aD + bD = dD 인 d 는 최대공약원이며 ax + by 꼴로 쓰인다. 주 아이디얼 정역에서는 최대공약원이 늘 있고, 정수에서는 gcd(m, n) 과 −gcd(m, n) 이 최대공약원이다.
requires: [prime-number, well-ordering-principle, ring, integral-domain, field, ideal, polynomial-ring, divisibility-in-integral-domains, principal-ideal-domain, greatest-common-divisor, ring-examples, degree-of-a-polynomial, irreducible-not-prime-example]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.4절 Exercises, 연습문제 12 (p.236); 18.2절 Example 18.17 (p.231); 2.2절 Theorem 2.10 (p.20); 17.2절 Proposition 17.10 (p.214)"
    checked: original
    note: "출처의 연습문제 12 는 ufd D 에서 a 와 b 의 greatest common divisor 를 'd | a, d | b 이고 a 와 b 를 모두 나누는 모든 원소가 d 를 나눈다'로 정의하고, (a) D 가 pid 이고 a, b 가 0 이 아니면 최대공약원이 연관원을 빼고 하나뿐임을, (b) gcd(a, b) = as + bt 인 s, t 가 있음을 증명하라고 한다. 이 항목은 정의를 정역에서 하고 기호 gcd 를 두지 않으며, (1)이 (a)의 '연관원을 빼고 하나뿐'이고 (3)이 (b)와 존재이다. 정수와 체 위의 다항식에서는 출처가 같은 일을 Theorem 2.10(p.20, 정수의 gcd(a, b) = ar + bs 와 공약수가 gcd 를 나눈다는 것)과 Proposition 17.10(p.214, 다항식의 최대공약수가 r(x)p(x) + s(x)q(x) 꼴이라는 것)으로 한다. 반례 '최대공약원이 있어도 $ax + by$ 꼴이 아닐 수 있다'의 상수항 논법은 Example 18.17(p.231)이 ℤ[x] 에서 3 = 5f(x) + xg(x) 가 될 수 없음을 'Examining the constant term' 으로 보이는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 D 의 기약원·소원·최대공약원 예를 다시 따지고 Stacks 034R 의 고르는 증명을 원문으로 확인."
added: 2026-12-03
---

:::statement
$D$가 [[integral-domain|정역]]이라 하자. 나누어떨어짐 $a \mid b$는 [[polynomial-ring|다항식환]]의 (6)의 것이고, 연관원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이며, 주 아이디얼 $aD$와 두 아이디얼의 합 $I + J$는 [[ideal|아이디얼]]의 것이다.

$a, b \in D$라 하자. $c \in D$가 $c \mid a$이고 $c \mid b$이면 $c$를 $a$와 $b$의 **공약원**(common divisor)이라 한다. $d \in D$가 $a$와 $b$의 **최대공약원**(greatest common divisor)인 것은 정확히 $d$가 $a$와 $b$의 공약원이고, $a$와 $b$의 모든 공약원 $c$에 대하여 $c \mid d$일 때이다. 최대공약원에는 기호를 두지 않는다. 정수의 최대공약수 $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이다.

다음이 성립한다. 아래에서 $a, b \in D$이다.

1. (연관원을 빼고 하나뿐) $d$가 $a$와 $b$의 최대공약원이라 하자. $d' \in D$가 $a$와 $b$의 최대공약원인 것은 정확히 $d'$이 $d$와 연관원일 때이다.
2. ($0$과의 최대공약원) $a$는 $a$와 $0$의 최대공약원이다. $0$과 $0$의 최대공약원은 $0$뿐이다.
3. (아이디얼의 합)
   - (i) $d \in D$이고 $aD + bD = dD$이면 $d$는 $a$와 $b$의 최대공약원이고, $d = ax + by$인 $x, y \in D$가 있다.
   - (ii) $D$가 [[principal-ideal-domain|주 아이디얼 정역]]이면 $aD + bD = dD$인 $d \in D$가 있으므로 $a$와 $b$의 최대공약원이 있다. 또 $a$와 $b$의 모든 최대공약원 $d'$에 대하여 $d'D = aD + bD$이고, $d' = ax' + by'$인 $x', y' \in D$가 있다.
4. (정수) 환 $\mathbb{Z}$([[ring-examples|환의 예]]의 (1))에서 $m$, $n$이 둘 다 $0$은 아닌 정수이면, $m$과 $n$의 최대공약원은 정확히 $\gcd(m, n)$과 $-\gcd(m, n)$이다.
:::

:::english
Let $D$ be an integral domain. Divisibility $a \mid b$ is that of (6) of the entry on polynomial rings, associates are those of the entry on divisibility in integral domains, and principal ideals $aD$ and the sum $I + J$ of two ideals are those of the entry on ideals.

Let $a, b \in D$. An element $c \in D$ with $c \mid a$ and $c \mid b$ is called a **common divisor** of $a$ and $b$. An element $d \in D$ is a **greatest common divisor** of $a$ and $b$ precisely when $d$ is a common divisor of $a$ and $b$ and $c \mid d$ for every common divisor $c$ of $a$ and $b$. No symbol is introduced for greatest common divisors. The greatest common divisor $\gcd$ of integers is that of the entry on the greatest common divisor.

The following hold, where $a, b \in D$.

1. (Unique up to associates) Let $d$ be a greatest common divisor of $a$ and $b$. An element $d' \in D$ is a greatest common divisor of $a$ and $b$ precisely when $d'$ is an associate of $d$.
2. (With $0$) $a$ is a greatest common divisor of $a$ and $0$. The only greatest common divisor of $0$ and $0$ is $0$.
3. (Sums of ideals)
   - (i) If $d \in D$ and $aD + bD = dD$, then $d$ is a greatest common divisor of $a$ and $b$, and there are $x, y \in D$ with $d = ax + by$.
   - (ii) If $D$ is a principal ideal domain, then there is $d \in D$ with $aD + bD = dD$, so $a$ and $b$ have a greatest common divisor. Moreover every greatest common divisor $d'$ of $a$ and $b$ satisfies $d'D = aD + bD$, and there are $x', y' \in D$ with $d' = ax' + by'$.
4. (Integers) In the ring $\mathbb{Z}$ (item (1) of the examples of rings), if $m$ and $n$ are integers that are not both $0$, then the greatest common divisors of $m$ and $n$ are precisely $\gcd(m, n)$ and $-\gcd(m, n)$.
:::

## 직관

정수의 최대공약수는 공약수 가운데 **가장 큰** 것입니다. 일반적인 정역에는 크기의 비교가 없으므로 "가장 크다"를 "다른 모든 공약원이 그것을 나눈다"로 바꿉니다. 나누어떨어짐을 "작다"로 읽으면, 모든 공약원보다 "크거나 같은" 공약원이 최대공약원입니다. 정수에서도 이 뜻의 최대공약원은 $\gcd(m, n)$ 하나가 아니라 $\pm\gcd(m, n)$ 둘입니다. 나누어떨어짐은 가역원 배를 구별하지 못하기 때문입니다((1), (4)).

주 아이디얼 정역에서는 $a$와 $b$를 함께 품는 가장 작은 아이디얼 $aD + bD$가 하나의 원소 $d$로 생성되고, 그 $d$가 최대공약원입니다. $d$가 $aD + bD$에 들어 있으니 $d = ax + by$ 꼴로 쓰입니다. 정수에서 $\gcd(m, n) = mx + ny$로 쓰는 베주 항등식이 이것의 특별한 경우입니다.

## 증명

:::idea
(1)은 두 최대공약원이 서로를 나눈다는 것이다. (3)은 "$c \mid a$"를 "$a \in cD$", 곧 "$aD \subseteq cD$"로 바꿔 아이디얼의 포함으로 계산한다.
:::

:::hint
(3)의 (i)에서 공약원 $c$가 $d$를 나눈다는 것은 $aD + bD \subseteq cD$에서 나옵니다. 두 아이디얼을 품는 아이디얼은 그 합도 품습니다([[ideal|아이디얼]]의 (8)의 (ii)).
:::

:::proof
**쓰는 사실.** "나눔의 ($n$)"은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 ($n$)이다. 나눔의 (1)에 의해 $c \mid a$인 것은 정확히 $a \in cD$일 때이고, 정확히 $aD \subseteq cD$일 때이다. 나누어떨어짐의 추이는 [[polynomial-ring|다항식환]]의 (6)의 (ii)이다.

**1.** $d'$이 최대공약원이라 하자. $d$는 공약원이고 $d'$은 최대공약원이므로 $d \mid d'$이고, 같은 이유로 $d' \mid d$이다. $D$는 정역이므로 나눔의 (2)에 의해 $d$와 $d'$은 연관원이다. 거꾸로 $d'$이 $d$와 연관원이라 하자. 나눔의 (4)에 의해 $d \mid a$, $d \mid b$에서 $d' \mid a$, $d' \mid b$이고, 공약원 $c$에 대하여 $c \mid d$에서 $c \mid d'$이다. 따라서 $d'$은 최대공약원이다.

**2.** [[polynomial-ring|다항식환]]의 (6)의 (i)에 의해 $a \mid a$, $a \mid 0$이므로 $a$는 $a$와 $0$의 공약원이고, 공약원 $c$는 $c \mid a$를 만족한다. 따라서 $a$는 $a$와 $0$의 최대공약원이다. 이것을 $a = 0$에 쓰면 $0$은 $0$과 $0$의 최대공약원이다. $d$가 $0$과 $0$의 최대공약원이면, $0$은 $0$과 $0$의 공약원이므로 $0 \mid d$이고, $d = 0 \cdot k = 0$인 $k$가 있다. 따라서 $d = 0$이다.

**3.** (i) [[ideal|아이디얼]]의 (6)의 (ii)에 의해 $d \in dD = aD + bD$이므로 $d = ax + by$인 $x, y \in D$가 있다($aD + bD$의 원소는 $aD$의 원소와 $bD$의 원소의 합이다). 같은 (6)의 (ii)와 (8)의 (ii)에 의해 $a \in aD \subseteq aD + bD = dD$이므로 $d \mid a$이고, 같은 방법으로 $d \mid b$이다. $c$가 공약원이면 $aD \subseteq cD$, $bD \subseteq cD$이고, 아이디얼의 (8)의 (ii)에 의해 $aD + bD \subseteq cD$이다. 따라서 $d \in dD \subseteq cD$이고 $c \mid d$이다. 그러므로 $d$는 최대공약원이다.

(ii) 아이디얼의 (6)의 (i)과 (8)의 (ii)에 의해 $aD + bD$는 $D$의 아이디얼이고, $D$는 주 아이디얼 정역이므로 $aD + bD = dD$인 $d$가 있다. (i)에 의해 $d$는 최대공약원이다. $d'$이 최대공약원이면 (1)에 의해 $d'$은 $d$와 연관원이고, 나눔의 (2)에 의해 $d'D = dD = aD + bD$이다. (i)을 $d'$에 쓰면 $d' = ax' + by'$인 $x', y'$이 있다.

**4.** $g = \gcd(m, n)$이라 하자. [[ideal|아이디얼]]의 (7)에 의해 주 아이디얼 $m\mathbb{Z}$, $n\mathbb{Z}$, $g\mathbb{Z}$는 그 항목에서 정한 같은 이름의 집합이고, 그 (8)의 (iii)에 의해 $m\mathbb{Z} + n\mathbb{Z} = g\mathbb{Z}$이다. (3)의 (i)에 의해 $g$는 $m$과 $n$의 최대공약원이다. (1)에 의해 최대공약원은 정확히 $g$와 연관원인 정수이고, 나눔의 (9)의 (ii)에 의해 그것은 $g$와 $-g$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}$에서 $12$와 $18$의 최대공약원]
$\gcd(12, 18) = 6$이므로 (4)에 의해 $12$와 $18$의 최대공약원은 $6$과 $-6$입니다. 공약원은 $\pm 1, \pm 2, \pm 3, \pm 6$이고 이들은 모두 $6$을 나누며, $-6$도 나눕니다. (3)의 $x$, $y$의 한 예는 $6 = 12 \cdot (-1) + 18 \cdot 1$이고, $-6$에는 $-6 = 12 \cdot 1 + 18 \cdot (-1)$입니다.
:::

:::counterexample[최대공약원이 있어도 $ax + by$ 꼴이 아닐 수 있다]
[[irreducible-not-prime-example|소원이 아닌 기약원]]의 정역 $D$(체 $F$ 위의 다항식 가운데 일차 계수가 $0$인 것 전체)에서 $a = X^2$, $b = X^3$을 봅시다.

- $1$은 $X^2$과 $X^3$의 최대공약원입니다. [[polynomial-ring|다항식환]]의 (6)의 (i)에 의해 $1$은 공약원입니다. $c$가 공약원이면 $c \mid X^2$이고, $X^2$은 $D$의 기약원이므로(소원이 아닌 기약원의 (3)) [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (5)에 의해 $c$는 가역원이거나 $X^2$과 연관원입니다. 연관원이면 그 항목의 (4)에 의해 $D$에서 $X^2 \mid X^3$이 되어 소원이 아닌 기약원의 (5)에 어긋나므로, $c$는 가역원이고 그 항목의 (3)에 의해 $c \mid 1$입니다.
- 그러나 $X^2 x + X^3 y = 1$인 $x, y \in D$는 없습니다. [[polynomial-ring|다항식환]]의 (4)의 (ii)에 의해 $X^2 x$와 $X^3 y$의 상수항은 $0$이므로, 그 합의 상수항도 $0$이지만 $1$의 상수항은 $1$입니다.

(3)의 (ii)에 의해 주 아이디얼 정역에서는 이런 일이 없으므로, 이것은 $D$가 주 아이디얼 정역이 아니라는 또 하나의 이유입니다. $X^2 D + X^3 D$는 상수항이 $0$인 원소만 품으므로 $1D = D$가 아닙니다.
:::

## 확인 질문

:::check[(4)에서 $m = n = 0$을 빼는 까닭은 무엇이고, 그때 최대공약원은 무엇인가?]
$\gcd(0, 0)$은 정의되지 않으므로 (4)의 문장을 쓸 수 없습니다. 그래도 최대공약원은 있고, (2)에 의해 $0$과 $0$의 최대공약원은 $0$뿐입니다. 나누어떨어짐으로 정한 최대공약원은 크기를 쓰지 않으므로 이 경우에도 뜻을 가집니다.
:::

:::check[$\mathbb{Z}$에서 $5$와 $0$의 최대공약원은 무엇인가?]
(2)에 의해 $5$는 $5$와 $0$의 최대공약원이고, (1)과 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (ii)에 의해 최대공약원은 정확히 $5$와 $-5$입니다. $\gcd(5, 0) = 5$이므로 (4)와도 맞습니다.
:::
