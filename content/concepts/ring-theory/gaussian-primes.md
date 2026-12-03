---
title: 가우스 정수의 기약원
title_en: Irreducible Elements of the Gaussian Integers
aliases: [가우스 소수, 가우스 정수의 소원, "ℤ[i]의 기약원", Gaussian primes, "irreducible elements of Z[i]"]
kind: theorem
field: ring-theory
msc: ["11R04", "11A41", "13F07"]
level: undergrad
summary: 가우스 정수 α 가 ℤ[i] 의 기약원인 것은 정확히 α 가 1 + i 의 연관원이거나, 4 로 나눈 나머지가 3 인 소수 p 에 대한 ι(p) 의 연관원이거나, 노름 N(α) 가 4 로 나눈 나머지가 1 인 소수일 때이다. 기약원마다 그것이 나누는 ι(p) 의 소수 p 가 하나뿐이고, 소수 p 는 ι(2) = −i(1 + i)², 연관원이 아닌 두 켤레 기약원의 곱, 기약원 그대로의 세 가지로 갈린다.
requires: [divisibility, prime-number, well-ordering-principle, even-and-odd, integer-cancellation, congruence-modulo-n, euclids-lemma, prime-power-divisors, legendre-symbol-of-minus-one, quadratic-residue, ring, field, integral-domain, polynomial-ring, divisibility-in-integral-domains, unique-factorization-domain, gaussian-integers, norm-of-gaussian-integer, gaussian-integers-are-euclidean, sum-of-two-squares-for-primes]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.4절 Exercises, 연습문제 2 (p.235); Appendix B, 18.4.2 의 Hint (p.331)"
    checked: original
    note: "출처 연습문제 18.2(p.235)는 ℤ[i] 가 UFD 라고 적고 5, 1 + 3i, 6 + 8i, 2 를 기약원의 곱으로 나타내라고 하며, Appendix B 의 Hint(p.331)는 5 = −i(1 + 2i)(2 + i), 6 + 8i = −i(1 + i)²(2 + i)² 를 답으로 적는다. 이 분해들은 (3)의 (i)과 (ii)가 말하는 ι(2), ι(5) 의 분해를 쓴 예이다. 출처는 ℤ[i] 의 기약원 전체를 가르는 진술을 두지 않는다('Gaussian', 'Z[i]', '1 + i', 'mod 4', 'sum of two squares' 로 책 전체를 찾았고, 'Gaussian' 이 나오는 곳은 Example 16.12, 연습문제 16.11, Example 18.20, 연습문제 18.2 와 18.9, 기호표와 찾아보기뿐이다). 이 항목의 진술과 증명은 이 사이트가 앞 항목들로 쓴 것이다."
  - ref: stein-elementary-number-theory
    loc: "5.7절 Sums of Two Squares, Theorem 5.7.1 (p.117), Lemma 5.7.4 (p.118)"
    checked: original
    note: "출처는 가우스 정수를 쓰지 않는다('Gaussian', 'Z[i]', '+ bi' 로 책 전체를 찾은 곳이 없다). 이 항목의 증명이 인용하는 페르마의 두 제곱수 정리는 출처 Theorem 5.7.1(p.117)을 소수 n 에 읽은 것이고, 4 로 나눈 나머지가 3 인 소수 p 에 대해 ι(p) 가 기약원이라는 (3)의 (iii)은 그 정리에서 p 가 두 제곱수의 합이 아니라는 것을 가우스 정수의 말로 옮긴 것이다. 예시 '$1 + i$, $3 + 2i$, $\\iota(7)$' 의 ι(7) 이 기약원이라는 것은 출처가 Theorem 5.7.1 뒤(p.117)에서 7 이 두 제곱수의 합이 아니라고 하는 것을 같은 방식으로 옮긴 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 11 + 13i 와 221 의 분해를 다시 계산하고 Judson 에서 가우스 정수의 기약원 분류 진술을 검색으로 찾아보았으며 n = 1 경계를 따졌다."
added: 2026-12-03
---

:::statement
가우스 정수와 $\mathbb{Z}[i]$, 켤레 $\overline{\alpha}$, 정수 $n$을 옮긴 $\iota(n)$은 [[gaussian-integers|가우스 정수]]의 것이고, 노름 $N(\alpha)$는 [[norm-of-gaussian-integer|가우스 정수의 노름]]의 것이다. 기약원과 연관원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이고, 나누어떨어짐 $\alpha \mid \beta$는 [[polynomial-ring|다항식환]]의 (6)의 것이며, 합동 $a \equiv b \pmod n$은 [[congruence-modulo-n|합동]]의 것이다.

1. (기약원의 판정) 가우스 정수 $\alpha$가 $\mathbb{Z}[i]$의 기약원인 것은 정확히 다음 세 조건 가운데 하나가 성립할 때이다. 세 조건 가운데 둘이 함께 성립하지는 않는다.
   - (i) $\alpha$는 $1 + i$의 연관원이다.
   - (ii) $p \equiv 3 \pmod 4$인 [[prime-number|소수]] $p$가 있어 $\alpha$는 $\iota(p)$의 연관원이다.
   - (iii) $N(\alpha)$는 소수이고 $N(\alpha) \equiv 1 \pmod 4$이다.
2. (기약원이 나누는 소수) $\alpha$가 $\mathbb{Z}[i]$의 기약원이면, $\mathbb{Z}[i]$에서 $\alpha \mid \iota(p)$인 소수 $p$가 정확히 하나 있고, $N(\alpha) = p$이거나 $N(\alpha) = p^2$이다. $N(\alpha) = p^2$인 것은 정확히 (1)의 (ii)가 성립할 때이다.
3. (소수의 분해) $p$가 소수라 하자. $p$는 다음 세 경우 가운데 정확히 하나에 든다.
   - (i) $p = 2$이다. 이때 $\iota(2) = -i(1 + i)^2$이고 $1 + i$는 기약원이다.
   - (ii) $p \equiv 1 \pmod 4$이다. 이때 $N(\alpha) = p$인 가우스 정수 $\alpha$가 있고, 그런 $\alpha$마다 $\iota(p) = \alpha\overline{\alpha}$이며, $\alpha$와 $\overline{\alpha}$는 기약원이고 서로 연관원이 아니다.
   - (iii) $p \equiv 3 \pmod 4$이다. 이때 $\iota(p)$는 기약원이다.
:::

:::english
Gaussian integers, $\mathbb{Z}[i]$, the conjugate $\overline{\alpha}$ and $\iota(n)$ for an integer $n$ are those of the entry on Gaussian integers, and the norm $N(\alpha)$ is that of the entry on the norm of a Gaussian integer. Irreducible elements and associates are those of the entry on divisibility in integral domains, divisibility $\alpha \mid \beta$ is that of item (6) of the entry on polynomial rings, and the congruence $a \equiv b \pmod n$ is that of the entry on congruences.

1. (Criterion for irreducibility) A Gaussian integer $\alpha$ is an irreducible element of $\mathbb{Z}[i]$ if and only if one of the following three conditions holds. No two of the three conditions hold together.
   - (i) $\alpha$ is an associate of $1 + i$.
   - (ii) There is a prime $p$ with $p \equiv 3 \pmod 4$ such that $\alpha$ is an associate of $\iota(p)$.
   - (iii) $N(\alpha)$ is a prime and $N(\alpha) \equiv 1 \pmod 4$.
2. (The prime divided by an irreducible) If $\alpha$ is an irreducible element of $\mathbb{Z}[i]$, then there is exactly one prime $p$ with $\alpha \mid \iota(p)$ in $\mathbb{Z}[i]$, and $N(\alpha) = p$ or $N(\alpha) = p^2$. We have $N(\alpha) = p^2$ if and only if condition (ii) of (1) holds.
3. (Factorization of primes) Let $p$ be a prime. Then $p$ falls into exactly one of the following three cases.
   - (i) $p = 2$. Then $\iota(2) = -i(1 + i)^2$, and $1 + i$ is irreducible.
   - (ii) $p \equiv 1 \pmod 4$. Then there is a Gaussian integer $\alpha$ with $N(\alpha) = p$; for every such $\alpha$ we have $\iota(p) = \alpha\overline{\alpha}$, and $\alpha$ and $\overline{\alpha}$ are irreducible and are not associates of each other.
   - (iii) $p \equiv 3 \pmod 4$. Then $\iota(p)$ is irreducible.
:::

## 직관

정수에서 소수가 곱셈의 벽돌이듯 $\mathbb{Z}[i]$에서는 기약원이 벽돌입니다. 이 항목은 그 벽돌을 모두 찾습니다. 실마리는 두 가지입니다. 하나는 기약원 $\alpha$가 언제나 어떤 정수의 소수 $p$를 옮긴 $\iota(p)$를 나눈다는 것이고((2)), 다른 하나는 $\iota(p)$가 어떻게 쪼개지는지를 [[sum-of-two-squares-for-primes|페르마의 두 제곱수 정리]]가 이미 알려 준다는 것입니다.

첫째 실마리는 이렇게 얻습니다. $\iota(N(\alpha)) = \alpha\overline{\alpha}$이므로 $\alpha$는 정수 $N(\alpha)$를 옮긴 것을 나눕니다. $\alpha$가 나누는 $\iota(m)$ 가운데 $m \ge 2$가 가장 작은 것을 잡으면, $m$이 두 수의 곱으로 쪼개질 때 $\alpha$가 그 가운데 하나를 나누어야 하므로 $m$은 소수입니다. 여기서 "$\alpha$가 곱을 나누면 인수 하나를 나눈다", 곧 $\mathbb{Z}[i]$에서 기약원은 소원이라는 것([[gaussian-integers-are-euclidean|가우스 정수는 유클리드 정역이다]])을 씁니다. 그러면 $N(\alpha)$는 $N(\iota(p)) = p^2$을 나누므로 $p$이거나 $p^2$입니다.

이제 소수 $p$를 $4$로 나눈 나머지에 따라 세 가지로 갈립니다((3)).

- $p = 2$: $\iota(2) = -i(1 + i)^2$으로, 같은 기약원이 두 번 나옵니다.
- $p \equiv 1 \pmod 4$: $\iota(p) = \alpha\overline{\alpha}$로, 연관원이 아닌 서로 켤레인 두 기약원으로 쪼개집니다. 예를 들어 $\iota(13) = (3 + 2i)(3 - 2i)$입니다.
- $p \equiv 3 \pmod 4$: $\iota(p)$는 더 쪼개지지 않습니다.

기약원은 이 분해들에 나오는 것과 그 연관원뿐이고, 각 기약원은 이 분해들 가운데 정확히 한 곳에만 나옵니다((2)의 "정확히 하나").

노름이 소수이면 기약원이지만([[norm-of-gaussian-integer|가우스 정수의 노름]]의 (6)), 그 역은 성립하지 않습니다. $\iota(3)$은 노름이 $9$인 기약원입니다. 그래서 (1)의 판정에는 노름만 보는 (iii) 말고 연관원으로 말하는 (i), (ii)가 따로 있습니다.

## 증명

:::idea
보조 사실로 기약원 $\alpha$마다 $\alpha \mid \iota(p)$인 소수 $p$를 얻는다. $\alpha$가 나누는 $\iota(m)$ 가운데 가장 작은 $m \ge 2$를 잡고, $\mathbb{Z}[i]$에서 기약원은 소원이라는 것으로 $m$이 소수임을 보인다. 그러면 $N(\alpha)$는 $p^2$의 약수여서 $p$이거나 $p^2$이다. $N(\alpha) = p$이면 페르마의 두 제곱수 정리로 $p = 2$이거나 $p \equiv 1 \pmod 4$이고, $N(\alpha) = p^2$이면 $\alpha$는 $\iota(p)$의 연관원이며 $\iota(p)$가 기약원이어서 같은 정리로 $p \equiv 3 \pmod 4$이다. 역방향은 노름이 소수인 원소가 기약원이라는 것과 같은 정리로 얻는다.
:::

:::hint
$m \ge 2$이고 $\alpha \mid \iota(m)$인 $m$의 집합은 $N(\alpha)$를 원소로 갖습니다. 그 최소 원소 $m$이 $m = dc$($1 < d < m$, $1 < c < m$)로 쪼개진다면 $\iota(m) = \iota(d)\iota(c)$에서 무엇이 어긋나는지 보세요.
:::

:::hint
(3)의 (ii)에서 $\alpha = a + bi$와 $\overline{\alpha} = a + (-b)i$가 연관원이라면, [[norm-of-gaussian-integer|가우스 정수의 노름]]의 (5)의 네 원소와 비교해 $b = 0$, $a = 0$, $a = -b$, $a = b$ 가운데 하나를 얻습니다. 그때 $p$는 $a^2$, $b^2$, $2a^2$ 가운데 하나입니다.
:::

:::proof
**쓰는 사실.** 정수의 순서는 [[prime-number|소수]]의 (Z1)–(Z4)와 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8), (L1), (L2)를, 정수의 계산 법칙은 정렬 원리의 진술에서 받아들인 것을, 정수끼리의 합·곱이 정수라는 것과 모든 정수가 짝수이거나 홀수라는 것은 [[even-and-odd|짝수와 홀수]]의 것을 쓴다. "가우스 정수의 ($k$)", "노름의 ($k$)", "유클리드의 ($k$)", "나누어떨어짐의 ($k$)", "두 제곱수의 ($k$)"는 각각 [[gaussian-integers|가우스 정수]], [[norm-of-gaussian-integer|가우스 정수의 노름]], [[gaussian-integers-are-euclidean|가우스 정수는 유클리드 정역이다]], [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]], [[sum-of-two-squares-for-primes|페르마의 두 제곱수 정리]]의 ($k$)이다. 소수 $p$는 $p \ge 2$이고, 노름의 (2)에 의해 $N(\iota(p)) = p^2$이다.

**보조 사실 (가).** *소수 $p$, $q$에 대하여 $p \mid q$이면 $p = q$이다.* $p$는 $q$의 양의 약수이고 $p \ne 1$이므로 소수의 정의에 의해 $p = q$이다.

**보조 사실 (나).** *$2 \not\equiv 1 \pmod 4$이고 $2 \not\equiv 3 \pmod 4$이다. $p \ne 2$인 소수 $p$는 홀수이다. 따라서 모든 소수 $p$에 대하여 "$p = 2$", "$p \equiv 1 \pmod 4$", "$p \equiv 3 \pmod 4$" 가운데 정확히 하나가 성립한다.* $2 \equiv 1 \pmod 4$이면 $4 \mid 1$이고, $2 \equiv 3 \pmod 4$이면 $4 \mid -1$이어서 $-1 = 4c$인 정수 $c$에 대해 $1 = 4(-c)$이므로 $4 \mid 1$이다. 어느 쪽이든 $4$는 $1$의 양의 약수이므로 소수의 진술에 의해 $4 \le 1$인데 이것은 (L1)과 어긋난다. 소수 $p$가 짝수이면 $p = 2c$인 정수 $c$가 있어 $2 \mid p$이고, 보조 사실 (가)에 의해 $p = 2$이다. 따라서 $p \ne 2$이면 $p$는 짝수가 아니므로 홀수이다. 이제 소수 $p$가 $p = 2$이면 앞에서 본 대로 나머지 둘은 성립하지 않는다. $p \ne 2$이면 $p$는 홀수인 소수이므로 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 $p \equiv 1 \pmod 4$와 $p \equiv 3 \pmod 4$ 가운데 정확히 하나가 성립한다.

**보조 사실 (다).** *$\alpha$가 $\mathbb{Z}[i]$의 기약원이면 $N(\alpha) \ge 2$이고, $\alpha \mid \iota(p)$인 소수 $p$가 있다. 또 $\alpha \mid \iota(p)$인 소수 $p$마다 $N(\alpha) = p$이거나 $N(\alpha) = p^2$이다.*

$\alpha \ne 0$이고 $\alpha$는 가역원이 아니므로 노름의 (3), (4)에 의해 $N(\alpha) \ge 1$, $N(\alpha) \ne 1$이고, (L1)에 의해 $N(\alpha) \ge 2$이다. 유클리드의 (3)에 의해 $\alpha$는 소원이다. 집합
$$
A = \{m \in \mathbb{Z} : m \ge 2,\ \alpha \mid \iota(m)\}
$$
을 생각하자. 노름의 (1)에 의해 $\iota(N(\alpha)) = \alpha\overline{\alpha}$이므로 $\alpha \mid \iota(N(\alpha))$이고, $N(\alpha) \in A$이다. $A$는 자연수의 집합의 공집합이 아닌 부분집합이므로 정렬 원리에 의해 최소 원소 $m$을 갖는다. $m$이 소수가 아니라고 하자. $m \ge 2$이므로 [[integral-domain|영인자와 정역]]의 (3)의 (i)에 의해 $1 < d < m$, $1 < c < m$, $m = dc$인 정수 $d$, $c$가 있다. 가우스 정수의 (5)에 의해 $\iota(m) = \iota(d)\iota(c)$이고, $\alpha$는 소원이므로 $\alpha \mid \iota(d)$이거나 $\alpha \mid \iota(c)$이다. 앞의 경우 $d \in A$이고 뒤의 경우 $c \in A$인데, $d < m$, $c < m$이므로 $m$이 최소 원소라는 것과 어긋난다. 따라서 $p = m$은 소수이고 $\alpha \mid \iota(p)$이다.

$p$가 $\alpha \mid \iota(p)$인 소수라 하자. 노름의 (2)에 의해 $\mathbb{Z}$에서 $N(\alpha) \mid N(\iota(p)) = p^2$이다. $N(\alpha) \ge 2 > 0$이므로 $N(\alpha)$는 $p^2$의 양의 약수이고, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $N(\alpha)$는 $p^0 = 1$, $p^1 = p$, $p^2$ 가운데 하나이다. $N(\alpha) \ne 1$이므로 $N(\alpha) = p$이거나 $N(\alpha) = p^2$이다.

**보조 사실 (라).** *$p \equiv 1 \pmod 4$인 소수 $p$와 정수 $a$에 대하여 $p \ne a^2$이고 $p \ne 2a^2$이다. 또 모든 소수 $p$에 대하여 $p^2$은 소수가 아니다.* $p = a^2$이라 하자. $a \ge 0$이면 $c = a$, $a < 0$이면 $c = -a$로 두면 $c \ge 0$이고 $c^2 = a^2 = p$이다. $p \ne 0$이므로 $c \ne 0$이고 $c \ge 1$이며, $p = c \cdot c$이므로 $c$는 $p$의 양의 약수이다. 소수의 정의에 의해 $c = 1$이거나 $c = p$이다. $c = 1$이면 $p = 1$이 되어 $p \ge 2$와 어긋나고, $c = p$이면 $p \cdot 1 = p = p \cdot p$이고 $p \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $p = 1$이 되어 어긋난다. $p = 2a^2$이면 $2 \mid p$이므로 보조 사실 (가)에 의해 $p = 2$인데, 보조 사실 (나)에 의해 $2 \not\equiv 1 \pmod 4$이므로 어긋난다. 마지막으로 $p^2 = q$가 소수라면 $p \mid q$이므로 보조 사실 (가)에 의해 $p = q = p \cdot p$이고, 소거 법칙의 (2)에 의해 $p = 1$이 되어 어긋난다.

**(1)의 앞 방향.** $\alpha$가 기약원이라 하자. 보조 사실 (다)에 의해 $\alpha \mid \iota(p)$인 소수 $p$가 있고 $N(\alpha) = p$이거나 $N(\alpha) = p^2$이다.

$N(\alpha) = p$인 경우: 두 제곱수의 (1)의 (iv)⇒(ii)에 의해 $p = 2$이거나 $p \equiv 1 \pmod 4$이다. $p = 2$이면 노름의 (7)에 의해 $\alpha$는 $1 + i$의 연관원이므로 (i)이 성립한다. $p \equiv 1 \pmod 4$이면 (iii)이 성립한다.

$N(\alpha) = p^2$인 경우: $\alpha \mid \iota(p)$이므로 $\iota(p) = \alpha\beta$인 $\beta \in \mathbb{Z}[i]$가 있다. 노름의 (2)에 의해 $p^2 \cdot 1 = p^2 = N(\alpha)N(\beta) = p^2 N(\beta)$이고 $p^2 \ne 0$이므로 소거 법칙의 (2)에 의해 $N(\beta) = 1$이다. 노름의 (4)에 의해 $\beta$는 가역원이고, $\iota(p) = \beta\alpha$이므로 연관원의 정의에 의해 $\iota(p)$와 $\alpha$는 연관원이다. 나누어떨어짐의 (2)에 의해 "연관원이다"는 대칭이므로 $\alpha$는 $\iota(p)$의 연관원이다. 나누어떨어짐의 (4)에 의해 $\iota(p)$는 기약원이므로, 두 제곱수의 (1)에 의해 그 (iii)이 성립하지 않으니 (ii)도 성립하지 않는다. 곧 $p \ne 2$이고 $p \not\equiv 1 \pmod 4$이다. 보조 사실 (나)에 의해 $p \equiv 3 \pmod 4$이므로 (ii)가 성립한다.

**(1)의 뒤 방향.** (i)이 성립하면 노름의 (7)에 의해 $1 + i$는 기약원이고, 나누어떨어짐의 (4)에 의해 그 연관원 $\alpha$도 기약원이다. (iii)이 성립하면 노름의 (6)에 의해 $\alpha$는 기약원이다. (ii)가 성립한다고 하자. 보조 사실 (나)에 의해 $p \ne 2$이고 $p \not\equiv 1 \pmod 4$이므로 두 제곱수의 (1)의 (ii)가 성립하지 않고, 그 (1)에 의해 (iii)도 성립하지 않는다. 곧 $\iota(p)$는 기약원이고, 나누어떨어짐의 (4)에 의해 그 연관원 $\alpha$도 기약원이다.

**(1)의 세 조건은 둘이 함께 성립하지 않는다.** 노름의 (5)에 의해 연관원의 노름은 같다. (i)이면 $N(\alpha) = N(1 + i) = 1^2 + 1^2 = 2$이다. (ii)이면 노름의 (2)에 의해 $N(\alpha) = N(\iota(p)) = p^2$이다. (i)과 (iii)이 함께 성립하면 $2 \equiv 1 \pmod 4$가 되어 보조 사실 (나)와 어긋난다. (ii)와 (iii)이 함께 성립하면 $p^2$이 소수가 되어 보조 사실 (라)와 어긋난다. (i)과 (ii)가 함께 성립하면 $2 = p^2$이므로 $p \mid 2$이고, 보조 사실 (가)에 의해 $p = 2$인데 그러면 $2 = 4$가 되어 어긋난다.

**2.** 보조 사실 (다)에 의해 $\alpha \mid \iota(p)$인 소수 $p$가 있고, 그런 $p$마다 $N(\alpha)$는 $p$이거나 $p^2$이다. $q$도 $\alpha \mid \iota(q)$인 소수라 하자. 그러면 $N(\alpha)$는 $q$이거나 $q^2$이다. $p \mid p$이고 $p \mid p^2$이므로 $p \mid N(\alpha)$이고, 따라서 $p \mid q$이거나 $p \mid q \cdot q$이다. 뒤의 경우에도 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid q$이다. 보조 사실 (가)에 의해 $p = q$이다. 따라서 그런 소수는 정확히 하나이다.

$N(\alpha) = p^2$이면 (1)의 앞 방향의 둘째 경우에서 본 대로 (1)의 (ii)가 성립한다. 거꾸로 (1)의 (ii)가 성립하여 $\alpha$가 $\iota(q)$의 연관원이고 $q \equiv 3 \pmod 4$인 소수 $q$가 있다고 하자. 나누어떨어짐의 (2)에 의해 $\alpha \mid \iota(q)$이므로 앞 문단에 의해 $q = p$이고, 노름의 (5), (2)에 의해 $N(\alpha) = N(\iota(p)) = p^2$이다.

**3.** 보조 사실 (나)에 의해 $p$는 세 경우 가운데 정확히 하나에 든다.

(i) 노름의 (7)이다.

(ii) $p \equiv 1 \pmod 4$이면 두 제곱수의 (1)의 (ii)⇒(iv)에 의해 $N(\alpha) = p$인 가우스 정수 $\alpha$가 있다. $N(\alpha) = p$인 $\alpha$마다 두 제곱수의 (2)에 의해 $\iota(p) = \alpha\overline{\alpha}$이고 $\alpha$와 $\overline{\alpha}$는 기약원이다. 가우스 정수의 (3)에 의해 $\alpha = a + bi$인 정수 $a$, $b$가 있고 $p = a^2 + b^2$이며, 가우스 정수의 (4)에 의해 $\overline{\alpha} = a + (-b)i$이다. $\alpha$와 $\overline{\alpha}$가 연관원이라 하자. 나누어떨어짐의 (2)에 의해 $\overline{\alpha}$는 $\alpha$의 연관원이므로, 노름의 (5)에 의해 $\overline{\alpha}$는 $a + bi$, $(-a) + (-b)i$, $(-b) + ai$, $b + (-a)i$ 가운데 하나이다. 가우스 정수의 (3)으로 실수부와 허수부를 견주면 각각 $-b = b$, $a = -a$, ($a = -b$이고 $-b = a$), ($a = b$이고 $-b = -a$)를 얻는다. 처음 둘에서는 $b = 0$이거나 $a = 0$이므로 $p = a^2$이거나 $p = b^2$이고, 나중 둘에서는 $b^2 = a^2$이므로 $p = 2a^2$이다. 어느 경우든 보조 사실 (라)와 어긋난다. 따라서 $\alpha$와 $\overline{\alpha}$는 연관원이 아니다.

(iii) $p \equiv 3 \pmod 4$이면 $\iota(p)$는 $\iota(p)$ 자신의 연관원이므로(나누어떨어짐의 (2)) (1)의 (ii)가 성립하고, (1)에 의해 $\iota(p)$는 기약원이다. $\blacksquare$
:::

## 예시와 반례

:::example[$1 + i$, $3 + 2i$, $\iota(7)$]
세 원소는 (1)의 세 조건을 하나씩 보여 줍니다.

- $1 + i$는 (i)에 해당하므로 기약원입니다.
- $N(3 + 2i) = 9 + 4 = 13$입니다. $13$을 $2$, $3$으로 나눈 나머지는 $1$, $1$이고 $4^2 = 16 > 13$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $13$은 소수이고, $13 = 4 \cdot 3 + 1$이므로 $13 \equiv 1 \pmod 4$입니다. (iii)에 의해 $3 + 2i$는 기약원입니다.
- $7 = 4 \cdot 1 + 3$이고 $7$을 $2$로 나눈 나머지는 $1$이며 $3^2 = 9 > 7$이므로 $7$은 $7 \equiv 3 \pmod 4$인 소수입니다. (ii)에 의해 $\iota(7)$은 기약원입니다.

(2)의 소수는 차례로 $2$, $13$, $7$이고, 노름은 $2$, $13$, $49 = 7^2$입니다.
:::

:::counterexample[노름이 소수의 제곱인 $5 + 12i$]
$N(5 + 12i) = 25 + 144 = 169 = 13^2$이어서 노름만 보면 $\iota(13)$과 같습니다. 그러나 가우스 정수의 곱셈으로 $(3 + 2i)^2 = (9 - 4) + (6 + 6)i = 5 + 12i$이고, $3 + 2i$는 노름이 $13$이어서 가역원이 아니므로 $5 + 12i$는 기약원이 아닙니다. 노름이 $p^2$인 원소가 기약원인 것은 $\iota(p)$의 연관원이고 $p \equiv 3 \pmod 4$일 때뿐입니다((2)). $5 + 12i$는 $\iota(13)$, $-\iota(13)$, $13i$, $-13i$ 어느 것과도 같지 않습니다.
:::

:::counterexample[노름이 소수가 아닌 기약원 $3i$]
$N(3i) = 0^2 + 3^2 = 9$는 소수가 아니지만, $3i = i \cdot \iota(3)$은 $\iota(3)$의 연관원이고 $3 \equiv 3 \pmod 4$이므로 (1)의 (ii)에 의해 기약원입니다. "노름이 소수이면 기약원"([[norm-of-gaussian-integer|가우스 정수의 노름]]의 (6))의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[$-4 + i$는 $\mathbb{Z}[i]$의 기약원인가?]
그렇습니다. $N(-4 + i) = 16 + 1 = 17$이고, $17$을 $2$, $3$, $4$로 나눈 나머지는 $1$, $2$, $1$이며 $5^2 = 25 > 17$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $17$은 소수입니다. $17 = 4 \cdot 4 + 1$이므로 (1)의 (iii)에 의해 $-4 + i$는 기약원입니다. (2)의 소수는 $17$이고, (3)의 (ii)에 의해 $\iota(17) = (-4 + i)(-4 - i)$의 두 인수는 연관원이 아닙니다.
:::

:::check[$6i$는 $\mathbb{Z}[i]$의 기약원인가?]
아닙니다. $N(6i) = 36$입니다. $6i$가 기약원이라면 (2)에 의해 $36$은 어떤 소수 $p$에 대해 $p$이거나 $p^2$이어야 합니다. $36 = 2 \cdot 18$은 소수가 아니고, 소수 $p$가 $p^2 = 36$이면 $7^2 = 49 > 36$이므로 $p$는 $2$, $3$, $5$ 가운데 하나인데 그 제곱은 $4$, $9$, $25$입니다. 실제로 $6i = (i \cdot \iota(2)) \cdot \iota(3)$이고 두 인수의 노름 $4$, $9$는 $1$이 아니어서 두 인수는 가역원이 아닙니다.
:::
