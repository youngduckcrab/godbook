---
title: 가우스 정수의 분해의 예
title_en: Examples of Factorization in the Gaussian Integers
aliases: [가우스 정수의 기약원 분해의 예, "ℤ[2i]", 유일 인수분해 정역이 아닌 부분환, examples of Gaussian integer factorization, "Z[2i] is not a UFD"]
kind: proposition
field: ring-theory
msc: ["13F15", "11R11"]
level: undergrad
summary: 11 + 13i = (1 + i)(2 + i)(5 − 2i) 와 ι(221) = (3 + 2i)(3 − 2i)(1 + 4i)(1 − 4i) 를 기약원 분해로 보이고, 켤레를 달리 짝지어 221 = 5² + 14² = 10² + 11² 를 얻는다. 허수부가 짝수인 가우스 정수 전체 ℤ[2i] 는 1 을 품는 ℤ[i] 의 부분환이어서 정역이지만, ι(4) = ι(2)ι(2) = (2i)(−2i) 에서 ι(2) 가 소원이 아닌 기약원이므로 유일 인수분해 정역이 아니다.
requires: [divisibility, prime-number, well-ordering-principle, even-and-odd, integer-cancellation, quadratic-residue, prime-power-divisors, ring, subring, integral-domain, field, polynomial-ring, divisibility-in-integral-domains, factorization-into-irreducibles, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, gaussian-integers, norm-of-gaussian-integer, gaussian-integers-are-euclidean, sum-of-two-squares-for-primes, gaussian-primes]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "16.7절 Exercises, 연습문제 12 (p.205); 18.2절 Factorization in Integral Domains, Example 18.10 (p.229); 18.4절 Exercises, 연습문제 2 (p.235), 16, 17 (p.236); Appendix B, 18.4.2 와 18.4.16 의 Hint (p.331)"
    checked: original
    note: "출처 Example 18.10(p.229)은 ℤ[√3 i] = {a + b√3 i} 가 정역이고 가역원이 ±1 뿐이며, a² + 3b² = 2 인 정수가 없으므로 2 와 1 ± √3 i 가 기약원이어서 4 = 2 · 2 = (1 − √3 i)(1 + √3 i) 가 서로 다른 두 기약원 분해라고 보인다. (3)은 같은 발상을 ℤ[2i] 와 a² + 4b² = 2 로 한 것이고, 이 항목은 그에 더해 ι(2) 가 소원이 아님을 보이고 uniqueness-when-irreducibles-are-prime 의 (2)로 결론을 낸다. 예시 '$\\mathbb{Z}[i]$에서 본 $\\iota(4)$의 두 분해' 는 출처 Example 18.10 과 같은 수 4 의 두 곱을 ℤ[i] 에서 보는 것이다. Example 18.10 이 ℤ[√3 i] 가 정역이라는 근거로 드는 연습문제 16.12(p.205)는 ℤ[√3 i] 가 정역임을 보이라는 것이고, (3)의 (i)과 같은 발상이다. 연습문제 18.16(p.236)은 ℤ[√5 i] 가 UFD 가 아님을 보이라 하고 그 Hint(p.331)는 21 을 두 가지로 분해하라고 하며, 연습문제 18.17(p.236)은 UFD 의 부분 정역이 UFD 인지 묻는다. (3)의 ℤ[2i] 는 UFD 인 ℤ[i] 의 부분 정역이 UFD 가 아닌 예이다. 연습문제 18.2(p.235)는 5, 1 + 3i, 6 + 8i, 2 를 ℤ[i] 의 기약원의 곱으로 나타내라 하고 Hint(p.331)가 5 = −i(1 + 2i)(2 + i), 6 + 8i = −i(1 + i)²(2 + i)² 를 적는다. (1)과 확인 질문 '$1 + 7i$를 $\\mathbb{Z}[i]$의 기약원의 곱으로 나타내라.' 는 같은 종류의 계산이다."
  - ref: stein-elementary-number-theory
    loc: "5.8절 Exercises, 연습문제 5.8 (p.122)"
    checked: original
    note: "출처 연습문제 5.8(p.122)은 부호와 순서를 무시하고 두 제곱수의 합으로 나타내는 방법이 셋 이상인 양의 정수를 찾으라고 한다. (2)가 ι(221) 의 기약원 인수를 켤레를 달리 짝지어 221 의 두 표현을 얻는 것은 같은 물음을 가우스 정수로 다루는 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 11 + 13i 와 221 의 분해를 다시 계산하고 Judson 에서 가우스 정수의 기약원 분류 진술을 검색으로 찾아보았으며 n = 1 경계를 따졌다."
added: 2026-12-03
---

:::statement
가우스 정수와 $\mathbb{Z}[i]$, 켤레 $\overline{\alpha}$, 정수 $n$을 옮긴 $\iota(n)$, $a + bi$ 꼴은 [[gaussian-integers|가우스 정수]]의 것이고, 노름 $N(\alpha)$는 [[norm-of-gaussian-integer|가우스 정수의 노름]]의 것이다. 가역원, 연관원, 기약원, 소원, 나누어떨어짐은 [[field|가역원과 체]], [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]], [[polynomial-ring|다항식환]]의 (6)의 것이고, 유일 인수분해 정역은 [[unique-factorization-domain|유일 인수분해 정역]]의 것이다. (1), (2)는 정역 $\mathbb{Z}[i]$에서의 진술이다.

1. (기약원 세 개의 곱) $11 + 13i = (1 + i)(2 + i)(5 - 2i)$이고, $1 + i$, $2 + i$, $5 - 2i$는 기약원이며 어느 두 개도 연관원이 아니다.
2. (두 표현) $\iota(221) = (3 + 2i)(3 - 2i)(1 + 4i)(1 - 4i)$이고, 네 인수는 기약원이며 어느 두 개도 연관원이 아니다. 또
   $$
   \begin{aligned}
   (3 + 2i)(1 + 4i) &= -5 + 14i, \\
   (3 + 2i)(1 - 4i) &= 11 - 10i
   \end{aligned}
   $$
   이므로 $221 = 5^2 + 14^2 = 10^2 + 11^2$이다.
3. (유일 인수분해 정역이 아닌 부분환) 허수부가 짝수인 가우스 정수 전체를
   $$
   \mathbb{Z}[2i] = \{a + (2b)i : a, b \in \mathbb{Z}\}
   $$
   라 하자. 이 이름은 이 항목에서만 쓴다.
   - (i) $\mathbb{Z}[2i]$는 $1$을 원소로 갖는 $\mathbb{Z}[i]$의 부분환이고, $\mathbb{Z}[i]$의 연산을 제한한 연산으로 정역이다.
   - (ii) 정역 $\mathbb{Z}[2i]$의 가역원은 $1$과 $-1$뿐이다.
   - (iii) $\iota(2)$와 $2i$는 $\mathbb{Z}[2i]$의 기약원이고, $\mathbb{Z}[2i]$에서 서로 연관원이 아니다.
   - (iv) $\iota(4) = \iota(2)\iota(2) = (2i)(-2i)$이다. $\mathbb{Z}[2i]$에서 $\iota(2) \mid (2i)(-2i)$이지만 $\iota(2) \nmid 2i$이고 $\iota(2) \nmid -2i$이다. 따라서 $\iota(2)$는 $\mathbb{Z}[2i]$의 소원이 아니고, $\mathbb{Z}[2i]$는 유일 인수분해 정역이 아니다.
:::

:::english
Gaussian integers, $\mathbb{Z}[i]$, the conjugate $\overline{\alpha}$, $\iota(n)$ for an integer $n$ and the form $a + bi$ are those of the entry on Gaussian integers, and the norm $N(\alpha)$ is that of the entry on the norm of a Gaussian integer. Units, associates, irreducible elements, prime elements and divisibility are those of the entries on units and fields, on divisibility in integral domains, and item (6) of the entry on polynomial rings, and unique factorization domains are those of the entry on unique factorization domains. Items (1) and (2) are statements in the integral domain $\mathbb{Z}[i]$.

1. (A product of three irreducibles) $11 + 13i = (1 + i)(2 + i)(5 - 2i)$, the elements $1 + i$, $2 + i$, $5 - 2i$ are irreducible, and no two of them are associates.
2. (Two representations) $\iota(221) = (3 + 2i)(3 - 2i)(1 + 4i)(1 - 4i)$, the four factors are irreducible, and no two of them are associates. Moreover
   $$
   \begin{aligned}
   (3 + 2i)(1 + 4i) &= -5 + 14i, \\
   (3 + 2i)(1 - 4i) &= 11 - 10i,
   \end{aligned}
   $$
   so $221 = 5^2 + 14^2 = 10^2 + 11^2$.
3. (A subring that is not a unique factorization domain) Let
   $$
   \mathbb{Z}[2i] = \{a + (2b)i : a, b \in \mathbb{Z}\}
   $$
   be the set of Gaussian integers with even imaginary part. This name is used only in this entry.
   - (i) $\mathbb{Z}[2i]$ is a subring of $\mathbb{Z}[i]$ containing $1$, and with the restricted operations it is an integral domain.
   - (ii) The units of the integral domain $\mathbb{Z}[2i]$ are exactly $1$ and $-1$.
   - (iii) $\iota(2)$ and $2i$ are irreducible elements of $\mathbb{Z}[2i]$, and they are not associates in $\mathbb{Z}[2i]$.
   - (iv) $\iota(4) = \iota(2)\iota(2) = (2i)(-2i)$. In $\mathbb{Z}[2i]$ we have $\iota(2) \mid (2i)(-2i)$ but $\iota(2) \nmid 2i$ and $\iota(2) \nmid -2i$. Hence $\iota(2)$ is not a prime element of $\mathbb{Z}[2i]$, and $\mathbb{Z}[2i]$ is not a unique factorization domain.
:::

## 직관

가우스 정수를 기약원으로 분해할 때는 노름을 먼저 봅니다. 노름은 곱을 지키므로, $\alpha$의 기약원 인수들의 노름을 곱하면 $N(\alpha)$가 됩니다. $N(11 + 13i) = 290 = 2 \cdot 5 \cdot 29$이므로 노름이 $2$, $5$, $29$인 기약원을 하나씩 찾아 나누어 보면 됩니다. 노름이 $5$인 기약원은 $2 + i$와 $2 - i$의 연관원들인데, $11 + 13i$를 실제로 나누는 것은 $2 + i$ 쪽뿐입니다($(2 - i)(c + di) = 11 + 13i$이면 $2c + d = 11$, $2d - c = 13$이어서 $5d = 37$이 되어 정수 $d$가 없습니다). 어느 쪽인지는 나누어 보아야 압니다.

(2)는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 표현이 어디서 오는지 보여 줍니다. $221 = 13 \cdot 17$이고 $\iota(13)$, $\iota(17)$은 각각 켤레인 두 기약원으로 쪼개집니다. 노름이 $221$인 가우스 정수는 두 쌍에서 하나씩 골라 곱한 것(과 그 연관원)이고, $3 + 2i$에 $1 + 4i$를 짝짓느냐 $1 - 4i$를 짝짓느냐에 따라 서로 다른 두 표현이 나옵니다.

(3)은 정역의 부분환이 유일 인수분해 정역이 아닐 수 있다는 예입니다. $\mathbb{Z}[i]$에서는 $2i = i \cdot \iota(2)$여서 $\iota(2)$와 $2i$가 연관원이고, $\iota(4)$의 두 분해는 본질적으로 같습니다. 그런데 $\mathbb{Z}[2i]$에는 $i$가 없어서 둘을 잇는 가역원이 없고, $\iota(2) = (1 + i)(1 - i)$처럼 더 쪼갤 원소도 없습니다. 가역원과 쪼개는 인수가 함께 빠지면서 분해가 둘이 됩니다. 정역 안의 다른 예로 [[irreducible-not-prime-example|소원이 아닌 기약원]]이 있습니다.

## 증명

:::idea
(1), (2)는 가우스 정수의 곱셈으로 계산하고, 각 인수의 노름이 소수이므로 기약원이며, 연관원은 노름이 같다는 것과 가우스 정수의 기약원 항목의 (3)의 (ii)로 연관원이 아님을 본다. (3)은 노름으로 본다. $\mathbb{Z}[2i]$의 원소의 노름 $a^2 + 4b^2$은 $2$가 될 수 없으므로 노름이 $4$인 $\iota(2)$, $2i$는 더 쪼개지지 않는다.
:::

:::hint
$\mathbb{Z}[2i]$의 가역원은 $\mathbb{Z}[i]$에서도 가역원입니다. $\mathbb{Z}[i]$의 가역원 $\pm 1$, $\pm i$ 가운데 허수부가 짝수인 것을 고르세요.
:::

:::proof
**쓰는 사실.** 정수의 순서와 계산은 [[prime-number|소수]]의 (Z1)–(Z4)와 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것, (L1)을, 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것을 쓴다. "가우스 정수의 ($k$)", "노름의 ($k$)", "나누어떨어짐의 ($k$)", "기약원의 ($k$)"는 각각 [[gaussian-integers|가우스 정수]], [[norm-of-gaussian-integer|가우스 정수의 노름]], [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]], [[gaussian-primes|가우스 정수의 기약원]]의 ($k$)이다. 곱은 가우스 정수의 (1)로 계산한다.

**소수 판정.** $5$를 $2$로 나눈 나머지는 $1$이고 $3^2 = 9 > 5$이다. $13$을 $2$, $3$으로 나눈 나머지는 $1$, $1$이고 $4^2 = 16 > 13$이다. $17$을 $2$, $3$, $4$로 나눈 나머지는 $1$, $2$, $1$이고 $5^2 = 25 > 17$이다. $29$를 $2$, $3$, $4$, $5$로 나눈 나머지는 $1$, $2$, $1$, $4$이고 $6^2 = 36 > 29$이다. [[quadratic-residue|이차잉여]]의 (8)에 의해 $5$, $13$, $17$, $29$는 소수이다.

**1.** $(1 + i)(2 + i) = (2 - 1) + (1 + 2)i = 1 + 3i$이고
$$
\begin{aligned}
&(1 + 3i)(5 - 2i) \\
&\quad = (5 + 6) + (-2 + 15)i \\
&\quad = 11 + 13i
\end{aligned}
$$
이다. 노름은 $N(1 + i) = 2$, $N(2 + i) = 5$, $N(5 - 2i) = 25 + 4 = 29$로 모두 소수이므로 노름의 (6)에 의해 세 원소는 기약원이다. 세 노름이 서로 다르므로, 연관원의 노름이 같다는 노름의 (5)에 의해 어느 두 개도 연관원이 아니다.

**2.** $N(3 + 2i) = 9 + 4 = 13$, $N(1 + 4i) = 1 + 16 = 17$이다. 노름의 (1)에 의해 $(3 + 2i)(3 - 2i) = \iota(13)$, $(1 + 4i)(1 - 4i) = \iota(17)$이고, 가우스 정수의 (5)에 의해 $\iota(13)\iota(17) = \iota(221)$이다. 정역 $\mathbb{Z}[i]$의 곱셈은 결합·교환법칙을 따르므로 첫 등식이 성립한다. 노름의 (2)에 의해 $N(3 - 2i) = 13$, $N(1 - 4i) = 17$이고, 네 인수는 노름이 소수이므로 노름의 (6)에 의해 기약원이다. 노름이 $13$인 것과 $17$인 것은 노름의 (5)에 의해 연관원이 아니다. $13 = 4 \cdot 3 + 1$, $17 = 4 \cdot 4 + 1$이므로 기약원의 (3)의 (ii)에 의해 $3 + 2i$와 $3 - 2i$는 연관원이 아니고, $1 + 4i$와 $1 - 4i$도 연관원이 아니다.

곱은 $(3 + 2i)(1 + 4i) = (3 - 8) + (12 + 2)i = -5 + 14i$, $(3 + 2i)(1 - 4i) = (3 + 8) + (-12 + 2)i = 11 - 10i$이다. 노름의 (2)에 의해 두 곱의 노름은 $13 \cdot 17 = 221$이므로 노름의 정의에서 $221 = (-5)^2 + 14^2 = 5^2 + 14^2$이고 $221 = 11^2 + (-10)^2 = 10^2 + 11^2$이다.

**3의 (i).** $\mathbb{Z}[2i] \subseteq \mathbb{Z}[i]$이고 $1 = 1 + (2 \cdot 0)i \in \mathbb{Z}[2i]$이다. $a + (2b)i$, $c + (2d)i$가 $\mathbb{Z}[2i]$의 원소이면 가우스 정수의 (1)에 의해
$$
\begin{aligned}
&(a + 2bi) - (c + 2di) \\
&\quad = (a - c) + 2(b - d)i, \\
&(a + 2bi)(c + 2di) \\
&\quad = (ac - 4bd) + 2(ad + bc)i
\end{aligned}
$$
이고 둘 다 $\mathbb{Z}[2i]$에 든다. [[subring|부분환]]의 (2)에 의해 $\mathbb{Z}[2i]$는 환 $\mathbb{Z}[i]$의 부분환이다. $\mathbb{Z}[i]$는 정역이므로(가우스 정수의 (2)) [[integral-domain|영인자와 정역]]의 (4)에 의해 $\mathbb{Z}[2i]$는 정역이다.

**보조 사실.** *$\alpha \in \mathbb{Z}[i]$의 허수부가 홀수이면 $\alpha \notin \mathbb{Z}[2i]$이다.* $\alpha = a + bi$이고 $\alpha = c + (2d)i$이면 가우스 정수의 (3)에 의해 $b = 2d$여서 $b$가 짝수인데, 짝수이면서 홀수인 정수는 없다.

**3의 (ii).** $\alpha \in \mathbb{Z}[2i]$가 $\mathbb{Z}[2i]$의 가역원이면 $\alpha\beta = 1$인 $\beta \in \mathbb{Z}[2i]$가 있고, 부분환의 (1)에 의해 이 곱은 $\mathbb{Z}[i]$의 곱이므로 $\alpha$는 $\mathbb{Z}[i]$의 가역원이다. 노름의 (4)에 의해 $\alpha$는 $1$, $-1$, $i$, $-i$ 가운데 하나이고, $\pm i$는 허수부가 $\pm 1$로 홀수이므로 보조 사실에 의해 $\mathbb{Z}[2i]$에 들지 않는다. 거꾸로 $1 \cdot 1 = 1$, $(-1)(-1) = 1$이므로 $\pm 1$은 $\mathbb{Z}[2i]$의 가역원이다.

**3의 (iii).** $\gamma$가 $\iota(2)$ 또는 $2i$라 하자. $N(\gamma) = 4$이므로 $\gamma \ne 0$이고, (ii)에 의해 $\gamma$는 $\mathbb{Z}[2i]$의 가역원이 아니다. $\gamma = \beta\delta$이고 $\beta, \delta \in \mathbb{Z}[2i]$가 모두 $\mathbb{Z}[2i]$의 가역원이 아니라고 하자. 노름의 (2)에 의해 $N(\beta)N(\delta) = 4$이고, $\beta \ne 0$, $\delta \ne 0$이므로 노름의 (3)에 의해 $N(\beta) \ge 1$이다. $N(\beta) = 1$이면 노름의 (4)에 의해 $\beta$는 $\pm 1$, $\pm i$ 가운데 하나이고 $\beta \in \mathbb{Z}[2i]$이므로 $\beta = \pm 1$인데, 이것은 (ii)에 의해 가역원이어서 어긋난다. $\delta$도 같다. $N(\beta)$는 $4 = 2^2$의 양의 약수이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $1$, $2$, $4$ 가운데 하나이고, $N(\beta) = 4$이면 $4 \cdot 1 = 4 \cdot N(\delta)$이고 $4 \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $N(\delta) = 1$이 되어 어긋난다. 따라서 $N(\beta) = 2$이고, 노름의 (7)에 의해 $\beta$는 $\pm 1 \pm i$ 꼴이어서 허수부가 홀수이다. 보조 사실에 의해 $\beta \notin \mathbb{Z}[2i]$이므로 어긋난다. 따라서 $\gamma$는 $\mathbb{Z}[2i]$의 기약원이다.

$\mathbb{Z}[2i]$에서 $2i$와 $\iota(2)$가 연관원이면 (ii)에 의해 $2i = \iota(2)$이거나 $2i = -\iota(2)$인데, 가우스 정수의 (3)에 의해 허수부를 견주면 $2 = 0$이 되어 어긋난다.

**3의 (iv).** 가우스 정수의 (5)에 의해 $\iota(2)\iota(2) = \iota(4)$이고, $(2i)(-2i) = (0 + 4) + (0 + 0)i = \iota(4)$이다. $-2i = 0 + (2 \cdot (-1))i \in \mathbb{Z}[2i]$이고 $\iota(2) \in \mathbb{Z}[2i]$이므로, $\mathbb{Z}[2i]$에서 $\iota(2) \mid (2i)(-2i)$이다. $\mathbb{Z}[2i]$에서 $\iota(2) \mid 2i$라 하면 $2i = \iota(2)(c + 2di) = 2c + (4d)i$인 정수 $c$, $d$가 있고, 가우스 정수의 (3)에 의해 $2 = 4d$, 곧 $1 = 2d$이어서 $1$이 짝수가 되어 어긋난다. $\iota(2) \mid -2i$이면 $-2i = \iota(2)\gamma$에서 $2i = \iota(2)(-\gamma)$이므로 앞의 경우로 돌아간다. 따라서 $\iota(2)$는 $\mathbb{Z}[2i]$의 소원이 아니다. (iii)에 의해 $\iota(2)$는 $\mathbb{Z}[2i]$의 기약원이므로, [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)에 의해 $\mathbb{Z}[2i]$는 유일 인수분해 정역이 아니다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}[i]$에서 본 $\iota(4)$의 두 분해]
$\mathbb{Z}[i]$에서는 $2i = i \cdot \iota(2)$이고 $-2i = (-i)\iota(2)$이며 $i$, $-i$는 가역원이므로, $\iota(2)\iota(2)$와 $(2i)(-2i)$는 연관원끼리 짝지어집니다. 더구나 $\iota(2) = (1 + i)(1 - i)$는 $\mathbb{Z}[i]$의 기약원이 아니므로 두 곱은 기약원 분해도 아닙니다. 노름의 (7)에 의해 $\iota(2) = -i(1 + i)^2$이므로 $\iota(4) = (-i)^2(1 + i)^4 = -(1 + i)^4$이고, 두 곱 모두 기약원 분해로 쓰면 이 하나의 꼴이 됩니다. 같은 원소의 분해가 둘이 되는 것은 (3)의 작은 환 $\mathbb{Z}[2i]$에서의 일입니다.
:::

## 확인 질문

:::check[$1 + 7i$를 $\mathbb{Z}[i]$의 기약원의 곱으로 나타내라.]
$N(1 + 7i) = 50 = 2 \cdot 5^2$입니다. 실수부와 허수부가 모두 홀수이므로 $1 + i$로 나누어 보면 $(1 + i)(4 + 3i) = (4 - 3) + (3 + 4)i = 1 + 7i$입니다. $N(4 + 3i) = 25$이고, $(2 - i)(1 + 2i) = (2 + 2) + (4 - 1)i = 4 + 3i$이며 $1 + 2i = i(2 - i)$입니다. 따라서
$$
1 + 7i = i(1 + i)(2 - i)^2
$$
이고, $1 + i$와 $2 - i$는 노름이 소수 $2$, $5$여서 기약원입니다.
:::

:::check[$\iota(3)$은 $\mathbb{Z}[2i]$의 기약원인가?]
그렇습니다. $N(\iota(3)) = 9$이고, (3)의 (ii)에 의해 $\iota(3)$은 $\mathbb{Z}[2i]$의 가역원이 아닙니다. 가역원이 아닌 두 인수로 쪼개지면 두 인수의 노름은 $1$이 아니고 곱이 $9 = 3^2$이므로 둘 다 $3$이어야 하는데, $a^2 + b^2 = 3$인 정수는 없습니다($a^2$, $b^2$은 $0$, $1$, $4$, $\dots$이고 $|a| \ge 2$이면 $a^2 \ge 4 > 3$). 실제로 $\iota(3)$은 $\mathbb{Z}[i]$에서도 기약원입니다([[gaussian-primes|가우스 정수의 기약원]]의 (1)의 (ii)).
:::
