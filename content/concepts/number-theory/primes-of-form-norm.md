---
title: 노름의 절댓값이 소수인 원소
title_en: Elements Whose Norm Is a Prime up to Sign
aliases: [노름이 ±p 인 원소, 소수 위의 주 아이디얼, 소원과 소수, primes as norms, prime elements of a quadratic ring of integers]
kind: theorem
field: number-theory
msc: ["11R11", "11R04"]
level: undergrad
summary: 소수 p 에 대하여 노름이 p 나 −p 인 원소가 이차 수체의 정수환 𝒪_d 에 있는 것은 정확히 p 가 관성이 아니고 p 위의 소 아이디얼이 주 아이디얼일 때이다. 이때 p 위의 소 아이디얼은 모두 주 아이디얼이고, d < 0 이면 노름은 p 이다. 𝒪_d 의 소원은 꼭 하나의 소수를 나누고 그 노름의 절댓값은 p 나 p² 이며, 소수 p 가 𝒪_d 의 소원인 것은 정확히 p 가 관성일 때이다.
requires: [prime-number, legendre-symbol, legendre-symbol-of-two, ideal, maximal-and-prime-ideals, integral-domain, divisibility-in-integral-domains, ring-of-integers-of-quadratic-field, norm-and-trace-in-quadratic-field, quadratic-integer-ring-as-lattice, norm-and-divisibility-in-quadratic-ring, ideals-of-quadratic-integer-ring-are-lattices, norm-of-an-ideal-in-quadratic-ring, conjugate-ideal, ideal-norm-of-principal-ideal, prime-ideals-of-quadratic-integer-ring, splitting-of-primes, splitting-and-legendre-of-discriminant, prime-ideals-are-factors-of-primes]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "7.1절 The Class Group, Example 7.1.4, p.78–79"
    checked: original
    note: "Example 7.1.4 는 K = ℚ(√10) 에서 (2, √10) 이 주 아이디얼 (α) 라면 α = a + b√10 의 노름이 ±2 여야 하고 x² − 10y² = ±2 는 법 5 로 해가 없다고 하며, 3O_K = (3, 2 + √10)(3, 4 + √10) 의 두 소 아이디얼도 x² − 10y² = ±3 이 법 5 로 해가 없다는 것으로 주 아이디얼이 아니라고 한다. 이 항목의 (1)의 '(i)이면 (ii)' 의 대우가 이 논법이고, 확인 질문 '$d = 10$에서 $3$ 위의 소 아이디얼은 주 아이디얼인가?' 가 출처의 3 의 경우와 같다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, The factoring algorithm 절, alg-NT/dedekind.tex:451–462; Minkowski bound and class groups 장, Computation of class numbers 절, Proposition [ℤ[√7] is a UFD] alg-NT/classgrp.tex:728–748"
    checked: original
    note: "dedekind.tex 451–462행은 ℤ[√−5] 의 𝔭 = (2, 1 + √−5) 가 주 아이디얼이 아님을 노름이 2 인 원소 a + b√−5 가 없다는 것(a² + 5b² = 2 의 해가 없다)으로 보인다. 이 항목의 (1)과 (2)의 대우가 같은 논법이고, 예시 'd = −5 에서 7' 은 같은 체의 다른 소수에 쓴 것이다. classgrp.tex 741–744행은 (2, √7 − 1) = (3 − √7) 을 적고 그 증명을 질문 'Prove this.' 로 남기며, 3 − √7 의 노름은 2 이다. 이 항목의 (1)의 (i)에서 (ii)로 가는 방향이 이런 원소로 소 아이디얼이 주 아이디얼임을 보이는 일반형이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 분해 정리의 증명 단계와 p = 2 경계를 다시 따지고 출처 오류 지적을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
$\iota$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, $k$와 좌표벡터 $[\alpha]_{\mathcal{E}_d}$는 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 것이다. 주 아이디얼 $\alpha\mathcal{O}_d$는 [[ideal|아이디얼]]의 것, 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 뜻, 나누어떨어짐 $\alpha \mid \beta$, 연관원, 소원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다. 아이디얼의 노름 $[\mathcal{O}_d : I]$는 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 것, "$Q$ 아래의 소수"는 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 것, $t_d$, $\eta_r$, 법 $p$ 근, "갈라진다, 분기한다, 관성이다"는 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고 $p$는 [[prime-number|소수]]이다.

1. (주 아이디얼 판정) 다음 세 조건은 서로 동치이다.
   - (i) $|\operatorname{Nm}_d(\alpha)| = p$인 $\alpha \in \mathcal{O}_d$가 있다.
   - (ii) $p$는 관성이 아니고, $p$가 그 아래의 소수인 $\{0\}$이 아닌 소 아이디얼 가운데 주 아이디얼인 것이 있다.
   - (iii) $p$는 관성이 아니고, $p$가 그 아래의 소수인 $\{0\}$이 아닌 소 아이디얼은 모두 주 아이디얼이다.

   또 $|\operatorname{Nm}_d(\alpha)| = p$이면 $\alpha\mathcal{O}_d$는 $\{0\}$이 아닌 소 아이디얼이고 그 아래의 소수는 $p$이며, 어떤 법 $p$ 근 $r$에 대하여 $\alpha\mathcal{O}_d$는 아이디얼 $(p, \eta_r)$이고 $\sigma_d(\alpha)\mathcal{O}_d$는 아이디얼 $(p, \eta_{t_d - r})$이다.
2. (허이차 수체) $d < 0$이면 (1)의 (i)은 $\operatorname{Nm}_d(\alpha) = p$인 $\alpha \in \mathcal{O}_d$가 있다는 것과 같다.
3. (좌표로 쓰기) $[\alpha]_{\mathcal{E}_d} = (m, n)$이라 하자. $d \equiv 2, 3 \pmod 4$이면 $|\operatorname{Nm}_d(\alpha)| = p$인 것은 정확히 $|m^2 - dn^2| = p$일 때이고, $d \equiv 1 \pmod 4$이면 정확히 $|m^2 + mn - kn^2| = p$일 때, 곧 정확히 $|(2m + n)^2 - dn^2| = 4p$일 때이다.
4. (소원) $\pi$가 $\mathcal{O}_d$의 소원이라 하자.
   - (i) $\pi\mathcal{O}_d$는 $\{0\}$이 아닌 소 아이디얼이다. $\mathcal{O}_d$에서 $\pi \mid \iota(q)$인 소수 $q$는 정확히 하나 있고, 그것은 $\pi\mathcal{O}_d$ 아래의 소수이다.
   - (ii) 그 소수를 $q$라 하면 $|\operatorname{Nm}_d(\pi)|$는 $q$이거나 $q^2$이다.
   - (iii) $|\operatorname{Nm}_d(\pi)| = q^2$인 것은 정확히 $q$가 관성일 때이고, 정확히 $\pi$와 $\iota(q)$가 연관원일 때이다. $|\operatorname{Nm}_d(\pi)| = q$인 것은 정확히 $q$가 관성이 아닐 때이다.
5. (관성인 소수) $p$가 관성인 것은 정확히 $\iota(p)$가 $\mathcal{O}_d$의 소원일 때이다.
:::

:::english
Let $d \ne 1$ be squarefree and $p$ a prime.

1. The following are equivalent: (i) some $\alpha \in \mathcal{O}_d$ has $|\operatorname{Nm}_d(\alpha)| = p$; (ii) $p$ is not inert and some nonzero prime ideal over $p$ is principal; (iii) $p$ is not inert and every nonzero prime ideal over $p$ is principal. If $|\operatorname{Nm}_d(\alpha)| = p$, then $\alpha\mathcal{O}_d = (p, \eta_r)$ for a root $r$ modulo $p$.
2. If $d < 0$, (i) means $\operatorname{Nm}_d(\alpha) = p$.
3. In coordinates $(m, n)$: $|m^2 - dn^2| = p$ for $d \equiv 2, 3 \pmod 4$, and $|m^2 + mn - kn^2| = p$, i.e. $|(2m + n)^2 - dn^2| = 4p$, for $d \equiv 1 \pmod 4$.
4. A prime element $\pi$ of $\mathcal{O}_d$ divides $\iota(q)$ for exactly one prime $q$, namely the prime below $\pi\mathcal{O}_d$; $|\operatorname{Nm}_d(\pi)|$ is $q$ or $q^2$, and it is $q^2$ exactly when $q$ is inert, exactly when $\pi$ is associate to $\iota(q)$.
5. $p$ is inert exactly when $\iota(p)$ is a prime element of $\mathcal{O}_d$.
:::

## 직관

주 아이디얼 $\alpha\mathcal{O}_d$의 노름은 $|\operatorname{Nm}_d(\alpha)|$입니다. 그래서 노름이 $p$인 소 아이디얼이 주 아이디얼이라는 것과, 노름의 절댓값이 $p$인 원소가 있다는 것은 같은 말이 됩니다. 노름이 $p$인 원소를 찾는 문제는 (3)처럼 정수의 이차식 $m^2 - dn^2$ 같은 것이 $\pm p$가 되는지의 문제이고, 거꾸로 그런 정수가 없다는 것을 보이면 소 아이디얼이 주 아이디얼이 아님을 알게 됩니다.

$p$ 위의 소 아이디얼이 둘이면 그 둘은 서로의 켤레이고, 하나가 $\alpha$로 생성되면 다른 하나는 $\sigma_d(\alpha)$로 생성됩니다. 그래서 하나만 확인하면 됩니다.

## 증명

:::idea
[[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1) $[\mathcal{O}_d : \alpha\mathcal{O}_d] = |\operatorname{Nm}_d(\alpha)|$와 [[prime-ideals-are-factors-of-primes|소 아이디얼은 소수의 분해에서 나온다]]의 (2), (3)을 맞춘다. 소원은 주 아이디얼 $\pi\mathcal{O}_d$가 소 아이디얼이라는 것으로 소 아이디얼의 경우로 옮긴다.
:::

:::proof
**쓰는 사실.** "주 노름의 (n)"은 [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (n), "소 아이디얼의 (n)"은 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 (n), "목록의 (n)"은 [[prime-ideals-are-factors-of-primes|소 아이디얼은 소수의 분해에서 나온다]]의 (n), "나눔의 (n)"은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (n)이다. [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (1)에 의해 $\mathcal{O}_d$는 정역이다.

**1의 증명.** (i)이면 (ii): $|\operatorname{Nm}_d(\alpha)| = p$라 하자. $\operatorname{Nm}_d(0) = 0$이므로 $\alpha \ne 0$이고, 주 노름의 (1)에 의해 $[\mathcal{O}_d : \alpha\mathcal{O}_d] = p$이다. 소 아이디얼의 (6)에 의해 $\alpha\mathcal{O}_d$는 $\{0\}$이 아닌 소 아이디얼이고 그 아래의 소수는 $p$이다. 목록의 (3)의 (i)에 의해 $p$는 관성이 아니고 $\alpha\mathcal{O}_d$는 어떤 법 $p$ 근 $r$에 대하여 아이디얼 $(p, \eta_r)$이다. 따라서 (ii)가 성립하고, [[conjugate-ideal|켤레 아이디얼]]의 (2)와 소수의 분해의 (3)의 (ii)에 의해 $\sigma_d(\alpha)\mathcal{O}_d = \sigma_d(\alpha\mathcal{O}_d)$는 아이디얼 $(p, \eta_{t_d - r})$이다.

(ii)이면 (iii): $Q = \alpha\mathcal{O}_d$가 $p$ 위의 $\{0\}$이 아닌 소 아이디얼이라 하자. 목록의 (2)에 의해 $p$ 위의 $\{0\}$이 아닌 소 아이디얼 전체의 집합은 $\{P, \sigma_d(P)\}$이거나 $\{P\}$이고 $Q$는 그 원소이다. 집합이 $\{P\}$이면 $Q = P$가 유일한 원소이다. 집합이 $\{P, \sigma_d(P)\}$이면 $Q = P$일 때 나머지 원소는 $\sigma_d(Q)$이고, $Q = \sigma_d(P)$일 때 켤레 아이디얼의 (1)에 의해 나머지 원소 $P = \sigma_d(\sigma_d(P)) = \sigma_d(Q)$이다. 켤레 아이디얼의 (2)에 의해 $\sigma_d(Q) = \sigma_d(\alpha)\mathcal{O}_d$는 주 아이디얼이다.

(iii)이면 (i): $p$가 관성이 아니므로 목록의 (2)에 의해 $p$ 위의 $\{0\}$이 아닌 소 아이디얼 $P$가 있고, (iii)에 의해 $P = \alpha\mathcal{O}_d$인 $\alpha$가 있다. 목록의 (3)의 (i)에 의해 $[\mathcal{O}_d : P] = p$이고 $P \ne \{0\}$이므로 $\alpha \ne 0$이며, 주 노름의 (1)에 의해 $|\operatorname{Nm}_d(\alpha)| = p$이다.

**2의 증명.** $d < 0$이면 [[norm-and-trace-in-quadratic-field|노름과 대각합]]의 (5)에 의해 $\operatorname{Nm}_d(\alpha) \ge 0$이므로 $|\operatorname{Nm}_d(\alpha)| = \operatorname{Nm}_d(\alpha)$이다.

**3의 증명.** [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)의 노름 식 그대로이다. $d \equiv 1 \pmod 4$이면 $d = 4k + 1$이므로 $4(m^2 + mn - kn^2) = (2m + n)^2 - dn^2$이다.

**4의 증명.** (i) 소원의 정의에 의해 $\pi \ne 0$이고, 나눔의 (7)에 의해 $\pi\mathcal{O}_d$는 소 아이디얼이며 $\pi \in \pi\mathcal{O}_d$이므로 $\{0\}$이 아니다. 그 아래의 소수를 $p_0$이라 하자. 소수 $q$에 대하여 나눔의 (1)에 의해 $\pi \mid \iota(q)$인 것은 정확히 $\iota(q) \in \pi\mathcal{O}_d$일 때이고, 목록의 (2)에 의해 이것은 정확히 $q = p_0$일 때이다.

(ii) 주 노름의 (1)에 의해 $|\operatorname{Nm}_d(\pi)| = [\mathcal{O}_d : \pi\mathcal{O}_d]$이고, 소 아이디얼의 (3)에 의해 이것은 $q$이거나 $q^2$이다.

(iii) 목록의 (3)에 의해 $[\mathcal{O}_d : \pi\mathcal{O}_d] = q^2$인 것은 정확히 $q$가 관성일 때이고, $q$인 것은 정확히 $q$가 관성이 아닐 때이다. 소 아이디얼의 (3)의 (ii)에 의해 노름이 $q^2$인 것은 정확히 $\pi\mathcal{O}_d = \iota(q)\mathcal{O}_d$일 때이고, $\mathcal{O}_d$가 정역이므로 나눔의 (2)에 의해 이것은 정확히 $\pi$와 $\iota(q)$가 연관원일 때이다.

**5의 증명.** $\iota(p) \ne 0$이므로 나눔의 (7)에 의해 $\iota(p)$가 소원인 것은 정확히 $\iota(p)\mathcal{O}_d$가 소 아이디얼일 때이고, 관성의 정의에 의해 이것은 정확히 $p$가 관성일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 2 에서 7]
$d = 2$이면 $\operatorname{Nm}_2(3 + \sqrt{2}) = 9 - 2 = 7$입니다. (1)에 의해 $7$은 $\mathcal{O}_2$에서 관성이 아니고 $7$ 위의 소 아이디얼은 모두 주 아이디얼이며, 그것은 $(3 + \sqrt{2})\mathcal{O}_2$와 $(3 - \sqrt{2})\mathcal{O}_2$입니다. 실제로 $3^2 - 2 = 7$이라 $3$은 법 $7$ 근이고 짝 근 $-3$과 합동이 아니므로 $7$은 갈라지며, $3 + \sqrt{2} = \eta_{-3}$이 아이디얼 $(7, \eta_{-3})$에 들고 두 아이디얼의 노름이 모두 $7$이므로 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (4)에 의해 $(3 + \sqrt{2})\mathcal{O}_2$는 아이디얼 $(7, \eta_{-3})$입니다.
:::

:::example[d = −5 에서 7]
$-5 \equiv 2 \pmod 7$이고 $7 \equiv 7 \pmod 8$이므로 [[legendre-symbol-of-two|2의 르장드르 기호]]의 (3)에 의해 $\left(\frac{-5}{7}\right) = \left(\frac{2}{7}\right) = 1$이고, [[splitting-and-legendre-of-discriminant|르장드르 기호로 가르는 소수의 분해]]의 (2)에 의해 $7$은 $\mathcal{O}_{-5}$에서 갈라집니다. 그런데 $m^2 + 5n^2 = 7$인 정수는 없습니다. $n = 0$이면 $m^2 = 7$이어야 하고, $|n| \ge 2$이면 $5n^2 \ge 20$이며, $|n| = 1$이면 $m^2 = 2$이어야 합니다. (2)와 (3)에 의해 노름이 $7$인 원소가 없으므로, (1)에 의해 $7$ 위의 두 소 아이디얼은 어느 것도 주 아이디얼이 아닙니다.
:::

:::counterexample[d = −1 에서 노름이 25 인 원소 5]
(4)의 (ii)의 거꾸로, "노름의 절댓값이 $q$나 $q^2$이면 소원이다"는 성립하지 않습니다. $d = -1$에서 $\operatorname{Nm}_{-1}(5) = 25 = 5^2$이고 $\iota(5) = (2 + i)(2 - i)$입니다. $\iota(5)$가 $2 + i$나 $2 - i$를 나눈다면 [[norm-and-divisibility-in-quadratic-ring|노름과 나누어떨어짐]]의 (1)에 의해 $25$가 $5$를 나누어야 하므로, $\iota(5)$는 두 인수의 곱을 나누지만 어느 인수도 나누지 않습니다. 따라서 $\iota(5)$는 소원이 아닙니다($5$는 $d = -1$에서 갈라지므로 (5)와도 맞습니다). 노름의 절댓값이 $q^2$인 원소가 소원이려면 (4)의 (iii)에 의해 $q$가 관성이어야 합니다.
:::

## 확인 질문

:::check[$d = 10$에서 $3$ 위의 소 아이디얼은 주 아이디얼인가?]
아닙니다. $3$은 $r = 1, 2$가 법 $3$ 근이라 갈라집니다. 주 아이디얼이라면 (1)과 (3)에 의해 $m^2 - 10n^2 = \pm 3$인 정수가 있어야 하는데, 법 $5$로 보면 $m^2 \equiv \pm 3$이어야 하고 제곱수를 $5$로 나눈 나머지는 $0, 1, 4$뿐이라 $3$이나 $2$가 될 수 없습니다.
:::

:::check[$d = -3$에서 $\iota(2)$는 소원인가?]
그렇습니다. 소수의 분해의 (6)에 의해 $-3 \equiv 5 \pmod 8$이라 $2$는 관성이고, (5)에 의해 $\iota(2)$는 $\mathcal{O}_{-3}$의 소원입니다. (4)의 (iii)과 맞게 $\operatorname{Nm}_{-3}(2) = 4 = 2^2$입니다.
:::
