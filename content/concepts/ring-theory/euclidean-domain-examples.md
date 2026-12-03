---
title: 유클리드 정역의 예
title_en: Examples of Euclidean Domains
aliases: [정역의 유클리드 호제법, 호제법으로 생성원 구하기, 유클리드 정역이 아닌 정역, Euclidean algorithm in a Euclidean domain, "Z[X] is not Euclidean"]
kind: proposition
field: ring-theory
msc: ["13F07"]
level: undergrad
summary: a = bq + r 이면 aR + bR = bR + rR 이므로, 유클리드 정역에서 나머지가 있는 나눗셈을 되풀이하면 두 원소가 생성하는 아이디얼의 생성원과 최대공약원을 구할 수 있다. 정수 252, 198 과 실수 계수 다항식 한 쌍에서 이를 계산한다. 정수 계수 다항식환 ℤ[X] 에서는 2ℤ[X] + Xℤ[X] 가 주 아이디얼이 아니므로 ℤ[X] 는 유클리드 정역이 아니고, 특히 차수로는 X 를 2 로 나눌 수 없다.
requires: [even-and-odd, prime-number, well-ordering-principle, greatest-common-divisor, euclidean-algorithm, real-number-arithmetic, ring, ring-basic-properties, ring-examples, integral-domain, field, ideal, polynomial-ring, degree-of-a-polynomial, divisibility-in-integral-domains, principal-ideal-domain, greatest-common-divisor-in-a-pid, euclidean-domain, euclidean-domain-is-a-pid]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "2.2절 The Division Algorithm, Example 2.12 와 그 다음 문단 (p.21–22); 2.4절 Exercises, 연습문제 15 (p.25); 17.5절 Exercises, 연습문제 4와 13 (p.220–221); 18.2절 Factorization in Integral Domains, Example 18.17 (p.231)과 Remark 18.33 (p.234); 18.4절 Exercises, 연습문제 12 (p.236)"
    checked: original
    note: "(2)의 계산은 Example 2.12(p.21)가 945 와 2415 로 나눗셈을 되풀이하고 거꾸로 대입해 105 = 2·2415 + (−5)·945 를 얻는 것과 같은 방법이고, 2.4절 연습문제 15(p.25)는 정수 쌍마다 gcd(a, b) 와 gcd(a, b) = ra + sb 인 r, s 를 구하게 하는 같은 종류의 계산이다. Example 2.12 다음 문단(p.21–22)은 나눗셈을 되풀이해 줄어드는 양의 나머지의 열 r1 > r2 > ⋯ 을 얻는 방법을 Euclidean algorithm 이라 부르며, 이 항목의 직관과 반례 '나머지가 작아지지 않는 나눗셈을 되풀이하는 경우'가 말하는 '나머지가 매번 줄어들어 계산이 끝난다'와 같은 내용이다. (3)은 17.5절 연습문제 4(p.220)가 Q[x] 등에서 다항식 쌍의 최대공약원 d(x) 와 a(x)p(x) + b(x)q(x) = d(x) 인 a(x), b(x) 를 구하게 하는 것과 같은 종류의 계산이다. (4)는 Example 18.17(p.231)이 5Z[x] 와 xZ[x] 로 만든 아이디얼에서 생성원이 상수 ±1 이어야 함을 보이고 상수항을 보아 3 이 그 아이디얼에 들지 않는다고 하는 것과 같은 발상이고, 이 항목은 5 대신 2, 3 대신 1 을 쓴다. Remark 18.33(p.234)은 Z[x] 가 ufd 이지만 pid 가 아니라고 다시 적는다. 확인 질문 '$\\mathbb{Z}[X]$에서 $2$와 $X$의 최대공약원이 있는가?'의 마지막 문장이 말하는 주 아이디얼 정역의 경우는 18.4절 연습문제 12(b)(p.236, pid 에서 gcd(a, b) = as + bt 인 s, t 가 있음을 보여라)와 같은 내용이다. (5)는 17.5절 연습문제 13(p.221) 'Z[x] 에서 나눗셈 정리가 성립하지 않음을 보여라'와 같은 내용이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 252·198 의 호제법과 ℤ_8[X] 의 두 분해를 다시 계산하고 강한 귀납의 기초를 확인."
added: 2026-12-03
---

:::statement
아이디얼, 주 아이디얼 $aR$, 두 아이디얼의 합 $I + J$는 [[ideal|아이디얼]]의 것이고, 다항식환 $R[X]$, 계수 $\operatorname{coef}_n$, 상수 다항식과 읽는 약속, 부정원 $X$, 나누어떨어짐은 [[polynomial-ring|다항식환]]의 것이며, 차수 $\deg$는 [[degree-of-a-polynomial|다항식의 차수]]의 것이다. 최대공약원은 [[greatest-common-divisor-in-a-pid|주 아이디얼 정역의 최대공약원]]의 것이고, 유클리드 정역은 [[euclidean-domain|유클리드 정역]]의 것이다. 환 $\mathbb{Z}$는 [[ring-examples|환의 예]]의 (1)의 것이다.

1. (호제법의 한 단계) $R$이 단위원을 갖는 가환환이고 $a, b, q, r \in R$이며 $a = bq + r$이면 $aR + bR = bR + rR$이다.
2. (정수) $\mathbb{Z}$에서 $252\mathbb{Z} + 198\mathbb{Z} = 18\mathbb{Z}$이고 $18 = 4 \cdot 252 + (-5) \cdot 198$이다. $252$와 $198$의 최대공약원은 정확히 $18$과 $-18$이다.
3. (실수 계수 다항식) $\mathbb{R}[X]$에서 $f = X^4 + X^3 + 2X^2 + X + 1$, $g = X^3 + 2X^2 + 2X + 1$로 두자. 그러면 $f\mathbb{R}[X] + g\mathbb{R}[X] = (X^2 + X + 1)\mathbb{R}[X]$이고
   $$
   \begin{aligned}
   &X^2 + X + 1 \\
   &\quad = 2^{-1} f + \bigl(-2^{-1}(X - 1)\bigr) g
   \end{aligned}
   $$
   이다. $f$와 $g$의 최대공약원은 정확히 $c \in \mathbb{R}$, $c \ne 0$인 $c\,(X^2 + X + 1)$들이다.
4. ($\mathbb{Z}[X]$는 유클리드 정역이 아니다) $\mathbb{Z}[X]$는 정역이다. 그 아이디얼 $I = 2\mathbb{Z}[X] + X\mathbb{Z}[X]$에서 $1 \notin I$이고, $I$는 주 아이디얼이 아니다. 따라서 $\mathbb{Z}[X]$는 [[principal-ideal-domain|주 아이디얼 정역]]이 아니고 유클리드 정역도 아니다.
5. (차수로는 나눌 수 없다) $\mathbb{Z}[X]$에서 $X = 2q + r$이고 "$r = 0$이거나 $\deg r < \deg 2$"인 $q, r \in \mathbb{Z}[X]$는 없다.
:::

:::english
Ideals, principal ideals $aR$ and sums $I + J$ of two ideals are those of the entry on ideals; the polynomial ring $R[X]$, coefficients $\operatorname{coef}_n$, constant polynomials and the reading convention, the indeterminate $X$ and divisibility are those of the entry on polynomial rings; the degree $\deg$ is that of the entry on the degree of a polynomial. Greatest common divisors are those of the entry on greatest common divisors in principal ideal domains, and Euclidean domains are those of the entry on Euclidean domains. The ring $\mathbb{Z}$ is that of item (1) of the entry on examples of rings.

1. (One step of the Euclidean algorithm) If $R$ is a commutative ring with identity, $a, b, q, r \in R$ and $a = bq + r$, then $aR + bR = bR + rR$.
2. (Integers) In $\mathbb{Z}$, $252\mathbb{Z} + 198\mathbb{Z} = 18\mathbb{Z}$ and $18 = 4 \cdot 252 + (-5) \cdot 198$. The greatest common divisors of $252$ and $198$ are exactly $18$ and $-18$.
3. (Real polynomials) In $\mathbb{R}[X]$ let $f = X^4 + X^3 + 2X^2 + X + 1$ and $g = X^3 + 2X^2 + 2X + 1$. Then $f\mathbb{R}[X] + g\mathbb{R}[X] = (X^2 + X + 1)\mathbb{R}[X]$ and
   $$
   \begin{aligned}
   &X^2 + X + 1 \\
   &\quad = 2^{-1} f + \bigl(-2^{-1}(X - 1)\bigr) g.
   \end{aligned}
   $$
   The greatest common divisors of $f$ and $g$ are exactly the polynomials $c\,(X^2 + X + 1)$ with $c \in \mathbb{R}$, $c \ne 0$.
4. ($\mathbb{Z}[X]$ is not Euclidean) $\mathbb{Z}[X]$ is an integral domain. Its ideal $I = 2\mathbb{Z}[X] + X\mathbb{Z}[X]$ satisfies $1 \notin I$, and $I$ is not principal. Hence $\mathbb{Z}[X]$ is neither a principal ideal domain nor a Euclidean domain.
5. (The degree does not allow division) In $\mathbb{Z}[X]$ there are no $q, r \in \mathbb{Z}[X]$ with $X = 2q + r$ and "$r = 0$ or $\deg r < \deg 2$".
:::

## 직관

[[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역이다]]는 아이디얼의 생성원이 "값이 가장 작은 원소"라고 말하지만, 그 원소를 찾는 방법은 말하지 않습니다. 유클리드 정역 $D$의 두 원소 $a$, $b$가 생성하는 아이디얼 $aD + bD$라면, $b \ne 0$일 때 정수의 [[euclidean-algorithm|유클리드 호제법]]과 똑같이 찾을 수 있습니다. $a$를 $b$로 나눠 $a = bq + r$을 얻으면 (1)에 의해 아이디얼은 $bD + rD$로 바뀌지 않고, 나머지의 값은 $\nu(b)$보다 작습니다. 값은 $0$ 이상인 정수이므로 나눗셈을 되풀이하면 언젠가 나머지가 $0$이 되고, 그때의 나누는 원소를 $d$라 하면 아이디얼은 $dD + 0D = dD$입니다. 이 $d$는 [[greatest-common-divisor-in-a-pid|주 아이디얼 정역의 최대공약원]]의 (3)에 의해 $a$와 $b$의 최대공약원이고, 나눗셈을 거꾸로 대입하면 $ax + by$ 꼴로 쓰입니다.

(2)와 (3)은 이 계산을 정수와 실수 계수 다항식에서 해 본 것이고, (4)와 (5)는 나머지가 있는 나눗셈이 늘 되는 것은 아니라는 것을 보입니다. 정수 계수 다항식환에서는 $X$를 $2$로 나누려면 계수를 $2$로 나눠야 하는데 $\mathbb{Z}$에서는 $1$을 $2$로 나눌 수 없습니다. (4)는 이것이 차수라는 함수만의 문제가 아니라는 것, 곧 $\mathbb{Z}[X]$에는 어떤 유클리드 함수도 없다는 것을 보입니다.

## 증명

:::idea
(1)은 두 아이디얼이 서로를 품는다는 것을 보인다. (2)와 (3)은 나눗셈을 나머지가 $0$이 될 때까지 되풀이하고 (1)을 매 단계에 쓴다. (4)는 생성원이 $2$와 $X$를 모두 나누면 $\pm 1$이어야 하는데 $1$이 $I$에 들지 않는다는 것을 상수항의 홀짝으로 보인다.
:::

:::hint
(4)에서 $2 = hk$이면 차수의 합이 $0$이므로 $h$는 상수입니다.
:::

:::proof
**쓰는 사실.** 아이디얼은 덧셈에 대한 부분군이고, [[ideal|아이디얼]]의 (6)의 (ii)에 의해 단위원을 갖는 가환환에서 $b \in J$이면 $bR \subseteq J$이며, (8)의 (ii)에 의해 $I + J$는 $I$와 $J$를 품는 가장 작은 아이디얼이다. [[ring-basic-properties|환의 기본 성질]]의 (1)에 의해 $0R = \{0\}$이고, $I + \{0\} = I$이다.

**1.** $a \in aR$, $b \in bR$이므로 $a$, $b$, $bq$는 $aR + bR$에 속하고, $r = a - bq$도 $aR + bR$에 속한다. 따라서 $bR \subseteq aR + bR$이고 $rR \subseteq aR + bR$이므로 $bR + rR \subseteq aR + bR$이다. 거꾸로 $a = bq + r$과 $b$는 $bR + rR$에 속하므로 $aR \subseteq bR + rR$, $bR \subseteq bR + rR$이고 $aR + bR \subseteq bR + rR$이다.

**2.** 다음 나눗셈은 계산으로 확인된다.
$$
\begin{aligned}
252 &= 198 \cdot 1 + 54, \\
198 &= 54 \cdot 3 + 36, \\
54 &= 36 \cdot 1 + 18, \\
36 &= 18 \cdot 2 + 0.
\end{aligned}
$$
(1)을 차례로 쓰면 $252\mathbb{Z} + 198\mathbb{Z} = 198\mathbb{Z} + 54\mathbb{Z} = 54\mathbb{Z} + 36\mathbb{Z} = 36\mathbb{Z} + 18\mathbb{Z} = 18\mathbb{Z} + 0\mathbb{Z} = 18\mathbb{Z}$이다. 나눗셈을 거꾸로 대입하면
$$
\begin{aligned}
18 &= 54 - 36 = 54 - (198 - 3 \cdot 54) \\
&= 4 \cdot 54 - 198 \\
&= 4 \cdot (252 - 198) - 198 \\
&= 4 \cdot 252 + (-5) \cdot 198
\end{aligned}
$$
이다. [[greatest-common-divisor-in-a-pid|주 아이디얼 정역의 최대공약원]]의 (3)의 (i)에 의해 $18$은 $252$와 $198$의 최대공약원이고, 같은 항목의 (1)에 의해 최대공약원은 정확히 $18$과 연관원인 정수이다. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (ii)에 의해 그것은 $18$과 $-18$이다.

**3.** $\mathbb{R}$은 체이고([[field|가역원과 체]]의 (4)) $2 \ne 0$이므로 $2^{-1}$이 있다. 계수를 비교하면 $(X - 1)g = X^4 + X^3 - X - 1$이므로
$$
f = (X - 1)\,g + (2X^2 + 2X + 2)
$$
이고, $(2X^2 + 2X + 2)(X + 1) = 2X^3 + 4X^2 + 4X + 2 = 2g$이므로
$$
\begin{aligned}
g &= (2X^2 + 2X + 2) \\
&\quad \cdot \bigl(2^{-1}(X + 1)\bigr) + 0
\end{aligned}
$$
이다. $u = 2X^2 + 2X + 2$로 두고 (1)을 두 번 쓰면 $f\mathbb{R}[X] + g\mathbb{R}[X] = g\mathbb{R}[X] + u\mathbb{R}[X] = u\mathbb{R}[X] + 0\mathbb{R}[X] = u\mathbb{R}[X]$이다. $u$의 최고차계수는 $2$이므로 [[principal-ideal-domain|주 아이디얼 정역]]의 (3)에 의해 $u\mathbb{R}[X] = (2^{-1}u)\mathbb{R}[X] = (X^2 + X + 1)\mathbb{R}[X]$이다. 첫 나눗셈에서 $u = f - (X - 1)g$이므로 $X^2 + X + 1 = 2^{-1}u = 2^{-1}f + \bigl(-2^{-1}(X - 1)\bigr)g$이다.

최대공약원의 (3)의 (i)에 의해 $X^2 + X + 1$은 $f$와 $g$의 최대공약원이고, 같은 항목의 (1)에 의해 최대공약원은 정확히 이것과 연관원인 다항식이다. [[degree-of-a-polynomial|다항식의 차수]]의 (7)에 의해 $\mathbb{R}[X]$의 가역원은 정확히 영이 아닌 상수 다항식이므로, 그것은 정확히 $c \ne 0$인 $c\,(X^2 + X + 1)$들이다.

**4.** [[integral-domain|정역]]의 (2)에 의해 $\mathbb{Z}$는 정역이므로 차수의 (6)에 의해 $\mathbb{Z}[X]$는 정역이다. 아이디얼의 (6)의 (i)과 (8)의 (ii)에 의해 $I$는 $\mathbb{Z}[X]$의 아이디얼이다.

$1 \in I$라 하자. 그러면 $1 = 2u + Xv$인 $u, v \in \mathbb{Z}[X]$가 있다. 상수항을 보면 [[polynomial-ring|다항식환]]의 (2), (3)의 (iii), (4)의 (i)에 의해 $1 = \operatorname{coef}_0(2u) + \operatorname{coef}_0(Xv) = 2 \operatorname{coef}_0(u) + 0$이다. 그러면 $1$은 짝수이지만 $1 = 2 \cdot 0 + 1$은 홀수이기도 하므로 [[even-and-odd|짝수와 홀수]]에서 받아들인 "둘 다인 정수는 없다"에 어긋난다. 따라서 $1 \notin I$이다.

$I = h\mathbb{Z}[X]$인 $h \in \mathbb{Z}[X]$가 있다고 하자. $2 \in I$이므로 $2 = hk$인 $k \in \mathbb{Z}[X]$가 있고, $2 \ne 0$이므로 $h \ne 0$, $k \ne 0$이다. 차수의 (6)과 (2)에 의해 $\deg h + \deg k = \deg 2 = 0$이고 두 차수는 $0$ 이상이므로 $\deg h = 0$이며, 차수의 (2)에 의해 $h$는 $0$이 아닌 정수 $d$의 상수 다항식 $d$이다. $X \in I$이므로 $X = dm$인 $m \in \mathbb{Z}[X]$가 있고, 일차 계수를 보면 다항식환의 (3)의 (iii)에 의해 $1 = d \operatorname{coef}_1(m)$이다. 따라서 $\mathbb{Z}$에서 $d \mid 1$이므로 $d$는 $\mathbb{Z}$의 가역원이고(정역의 나누어떨어짐과 기약원의 (3)), 차수의 (7)에 의해 상수 다항식 $d$는 $\mathbb{Z}[X]$의 가역원이다. 같은 (3)에 의해 $I = d\mathbb{Z}[X] = \mathbb{Z}[X]$이어서 $1 \in I$가 되고, 앞 문단과 어긋난다. 따라서 $I$는 주 아이디얼이 아니다.

그러므로 $\mathbb{Z}[X]$는 주 아이디얼 정역이 아니다. $\mathbb{Z}[X]$가 유클리드 정역이라면 [[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역이다]]의 (3)에 의해 주 아이디얼 정역이어야 하므로, $\mathbb{Z}[X]$는 유클리드 정역이 아니다.

**5.** 차수의 (2)에 의해 $\deg 2 = 0$이고, 영다항식이 아닌 다항식의 차수는 $0$ 이상이므로 $\deg r < 0$인 $r$은 없다. 따라서 그런 $q$, $r$이 있다면 $r = 0$이고 $X = 2q$이다. 일차 계수를 보면 다항식환의 (3)의 (iii)에 의해 $1 = 2 \operatorname{coef}_1(q)$이므로 $1$이 짝수가 되어, 짝수와 홀수에서 받아들인 "둘 다인 정수는 없다"에 어긋난다($1 = 2 \cdot 0 + 1$은 홀수이다). $\blacksquare$
:::

## 예시와 반례

:::example[음의 나머지로 $252$와 $198$의 호제법을 한 단계 줄이기]
[[euclidean-domain|유클리드 정역]]의 (2)의 $\nu(n) = n^2$은 나머지가 음수여도 됩니다. (2)의 둘째 나눗셈 대신 $198 = 54 \cdot 4 + (-18)$을 쓰면 $\nu(-18) = 324 < 2916 = \nu(54)$이고, 다음 나눗셈은 $54 = (-18) \cdot (-3) + 0$입니다. (1)에 의해 $252\mathbb{Z} + 198\mathbb{Z} = 198\mathbb{Z} + 54\mathbb{Z} = 54\mathbb{Z} + (-18)\mathbb{Z} = (-18)\mathbb{Z}$이고, 이것은 (2)의 $18\mathbb{Z}$와 같은 아이디얼입니다. 나눗셈 세 번으로 끝났고, 이번에 얻은 생성원 $-18$은 $18$과 연관원이며 (2)가 말하는 다른 최대공약원입니다.
:::

:::counterexample[나머지가 작아지지 않는 나눗셈을 되풀이하는 경우]
(1)은 $a = bq + r$이기만 하면 성립하므로 $252 = 198 \cdot 0 + 252$에도 쓰여 $252\mathbb{Z} + 198\mathbb{Z} = 198\mathbb{Z} + 252\mathbb{Z}$를 줍니다. 그러나 이 "나머지" $252$는 $\nu(252) = 63504 > 39204 = \nu(198)$이어서 유클리드 함수의 조건 (ii)의 나머지가 아닙니다. 이런 나눗셈만 되풀이하면 $198 = 252 \cdot 0 + 198$, $252 = 198 \cdot 0 + 252$, … 로 같은 두 수가 번갈아 나올 뿐 계산이 끝나지 않습니다. 호제법이 끝나는 것은 나머지의 값이 매번 줄어들기 때문입니다.
:::

## 확인 질문

:::check[$\mathbb{R}[X]$에서 $X^2 - 1$과 $X + 2$의 최대공약원은 무엇인가?]
$X^2 - 1 = (X + 2)(X - 2) + 3$입니다. (1)에 의해 아이디얼은 $(X + 2)\mathbb{R}[X] + 3\mathbb{R}[X]$이고, $3$은 영이 아닌 상수여서 가역원이므로 $3\mathbb{R}[X] = \mathbb{R}[X]$이고 합도 $\mathbb{R}[X] = 1\mathbb{R}[X]$입니다. 따라서 $1$이 최대공약원이고, 최대공약원은 정확히 영이 아닌 상수 다항식들입니다.
:::

:::check[$\mathbb{Z}[X]$에서 $2$와 $X$의 최대공약원이 있는가?]
있습니다. $d$가 $2$와 $X$의 공약원이라 합시다. $2 = dk$이면 $2 \ne 0$이므로 $d \ne 0$, $k \ne 0$이고, [[degree-of-a-polynomial|다항식의 차수]]의 (6)과 (2)에 의해 $\deg d + \deg k = 0$이어서 $d$는 $0$이 아닌 정수의 상수 다항식입니다. $X = dm$의 일차 계수를 보면 $1 = d \operatorname{coef}_1(m)$이므로 $\mathbb{Z}$에서 $d \mid 1$이고, $d$는 $1$이나 $-1$입니다([[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (3)과 (9)의 (ii)). 거꾸로 $1$과 $-1$은 모든 다항식을 나누므로, $1$은 공약원이고 모든 공약원 $\pm 1$로 나누어떨어집니다. 따라서 $1$과 $-1$이 최대공약원입니다. 그러나 (4)에 의해 $1 \notin 2\mathbb{Z}[X] + X\mathbb{Z}[X]$이므로 $1$은 $2u + Xv$ 꼴로 쓰이지 않습니다. 최대공약원이 있어도 주 아이디얼 정역이 아니면 $ax + by$ 꼴로 쓰인다는 보장이 없습니다.
:::
