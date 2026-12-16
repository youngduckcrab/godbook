---
title: 정수환을 아이디얼로 나눈 몫
title_en: Quotients of a Quadratic Integer Ring by Ideals
aliases: [𝒪_d/I, 유한 몫환, 영이 아닌 소 아이디얼은 극대 아이디얼, finite quotient ring, nonzero prime ideals are maximal]
kind: proposition
field: number-theory
msc: ["11R11", "11R04", "13A15"]
level: undergrad
summary: "이차 수체의 정수환 𝒪_d 의 영이 아닌 아이디얼 I 에 대하여 몫환 𝒪_d/I 는 원소가 노름 [𝒪_d : I] 개인 유한 가환환이다. 정수 m 을 ι(m) + I 로 보내는 환 준동형 ℤ → 𝒪_d/I 의 핵은 aℤ 이고, 표준 기저의 c 가 1 이면 𝒪_d/I 는 ℤ_a 와 동형이다. 그래서 영이 아닌 소 아이디얼은 극대 아이디얼이고, 노름이 소수 p 인 아이디얼은 극대 아이디얼이며 몫환은 ℤ_p 와 동형이다. 영 아이디얼은 소 아이디얼이지만 극대 아이디얼이 아니다."
requires: [prime-number, integer-cancellation, ring-homomorphism, ring-examples, field, ideal, quotient-ring, first-isomorphism-theorem-for-rings, maximal-and-prime-ideals, integral-domain, finite-integral-domain-is-a-field, splitting-fields-in-complex-numbers, ring-of-integers-of-quadratic-field, quadratic-integer-ring-as-lattice, ideals-of-quadratic-integer-ring-are-lattices, norm-of-an-ideal-in-quadratic-ring, ideal-norm-of-principal-ideal]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "3.1절, Definition 3.1.4, p.42–43; Proposition 3.1.5, p.43; 7.3절, Example 7.3.3, p.85; 연습문제 10, p.202"
    checked: original
    note: "Definition 3.1.4 는 데데킨트 정역의 조건 가운데 하나로 영이 아닌 소 아이디얼이 모두 극대 아이디얼일 것을 든다. Proposition 3.1.5 의 증명은 영이 아닌 소 아이디얼 p 의 원소 α 의 최소다항식의 상수항이 p 에 드는 0 이 아닌 정수임을 보이고, O_K/p 가 유한 정역이므로 체라는 것(연습문제 10)으로 p 가 극대임을 보인다. 이 항목의 (3)은 같은 결론을 이차 수체에서 아이디얼의 노름으로 몫환이 유한함을 써서 보인 것이고, 마지막 단계는 같다. Example 7.3.3 은 ℚ(√5) 에서 O_K = ℤ[γ], γ = (1 + √5)/2 가 x² − x − 1 의 근이고 이 다항식이 법 2 로 기약이므로 2O_K 가 소 아이디얼이라고 적는다. 반례 '노름이 소수가 아닌 극대 아이디얼'은 같은 아이디얼 ι(2)𝒪₅ 를 몫의 곱셈표로 다룬다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, Theorem [Important: prime ideals divide rational primes] alg-NT/dedekind.tex:234–240, 예 :241–244, proof :251–275; Example [Factoring 6 in the integers of ℚ(√−5)] 뒤의 문단 :421–436; Example [Ideal norm of (2+i) in the Gaussian integers] :646–651"
    checked: original
    note: "234–240행의 정리는 O_K 의 영이 아닌 소 아이디얼이 유리 소수 p 를 품고 극대라고 진술하고, 251–275행의 증명은 O_K/(p) → O_K/p 로 몫이 유한함을 보인 뒤 유한 정역이 체라는 것을 쓴다. 이 항목의 (3)은 같은 결론의 이차 수체판이다. 241–244행은 (2 + i) ⊆ ℤ[i] 에서 p = 5 이고 0 ≤ a, b ≤ 4 인 점으로 잉여류가 다 덮인다고 적는다. 421–436행은 ℤ[√−5] 의 p = (1 + √−5, 2) 에 대하여 O_K/p 를 ℤ[x]/(x² + 5, 2, 1 + x) 로 계산하게 하고 𝔽₂ 와 동형이라고 결론짓게 하며, 646–651행은 O_K/(2 + i) ≅ F₅ 라고 적는다. 둘 다 이 항목의 (2)에서 c = 1 인 경우의 예이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 표준 기저 판정을 다시 계산하고 출처 주장을 검색했다"
updated: 2026-12-16
---

:::statement
$\iota$, $\iota(\mathbb{Z})$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 아이디얼, 진아이디얼, 정수 $n$에 대한 $n\mathbb{Z}$는 [[ideal|아이디얼]]의 것이다. 몫환 $\mathcal{O}_d/I$, 그 원소 $\gamma + I$, 표준 준동형은 [[quotient-ring|몫환]]의 것이고, 환 준동형, 핵 $\operatorname{Ker}$, 환 동형 $\cong$은 [[ring-homomorphism|환 준동형]]의 것이며, $\mathbb{Z}_n$은 [[ring-examples|환의 예]]의 (3)의 환이다. 소 아이디얼과 극대 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 뜻이고, 정역과 체는 [[integral-domain|영인자와 정역]]과 [[field|가역원과 체]]의 뜻이다. 아이디얼의 표준 기저 $(a, b, c)$는 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 것이고, 아이디얼의 노름 $[\mathcal{O}_d : I]$는 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 것이다.

아래 (1), (2), (5)에서 $I$는 $\{0\}$이 아닌 $\mathcal{O}_d$의 아이디얼이고 그 표준 기저는 $(a, b, c)$이다.

1. (유한 몫환) 몫환 $\mathcal{O}_d/I$는 가환환이고 원소가 정확히 $[\mathcal{O}_d : I] = ac$개인 유한집합이다. $I \ne \mathcal{O}_d$이면 $\mathcal{O}_d/I$는 단위원 $1 + I$를 갖는 가환환이고 $1 + I \ne 0 + I$이다.
2. (정수에서 오는 준동형) 각 정수 $m$에 $\iota(m) + I$를 대응시키는 함수 $f : \mathbb{Z} \to \mathcal{O}_d/I$는 환 준동형이고 $\operatorname{Ker} f = a\mathbb{Z}$이다. 따라서 $\mathbb{Z}_a \cong f(\mathbb{Z})$이다. $c = 1$이면 $f$는 전사이고 $\mathcal{O}_d/I \cong \mathbb{Z}_a$이다.
3. (영이 아닌 소 아이디얼은 극대) $\{0\}$이 아닌 $\mathcal{O}_d$의 아이디얼 $P$에 대하여 다음 넷은 서로 동치이다: $P$가 소 아이디얼이다, $P$가 극대 아이디얼이다, $\mathcal{O}_d/P$가 정역이다, $\mathcal{O}_d/P$가 체이다.
4. (영 아이디얼) $\{0\}$은 $\mathcal{O}_d$의 소 아이디얼이지만 극대 아이디얼이 아니다.
5. (노름이 소수이면 극대) $[\mathcal{O}_d : I]$가 소수 $p$이면 $I$의 표준 기저는 $(p, b, 1)$이고, $I$는 극대 아이디얼이며, $\mathcal{O}_d/I \cong \mathbb{Z}_p$이다.
:::

:::english
$\iota$, $\iota(\mathbb{Z})$ and the ring of integers $\mathcal{O}_d$ are as in the entry on the ring of integers of a quadratic field, and ideals, proper ideals and $n\mathbb{Z}$ for an integer $n$ are as in the entry on ideals. The quotient ring $\mathcal{O}_d/I$, its elements $\gamma + I$ and the canonical homomorphism are as in the entry on quotient rings; ring homomorphisms, kernels $\operatorname{Ker}$ and ring isomorphism $\cong$ are as in the entry on ring homomorphisms; and $\mathbb{Z}_n$ is the ring in (3) of the entry on examples of rings. Prime and maximal ideals are as in the entry on maximal and prime ideals, and integral domains and fields are as in the entries on zero divisors and integral domains and on units and fields. The standard basis $(a, b, c)$ of an ideal is as in the entry on $\mathbb{Z}$-bases of ideals, and the norm $[\mathcal{O}_d : I]$ of an ideal is as in the entry on the norm of an ideal.

In (1), (2) and (5) below, $I$ is a nonzero ideal of $\mathcal{O}_d$ with standard basis $(a, b, c)$.

1. (Finite quotient ring) The quotient ring $\mathcal{O}_d/I$ is a commutative ring and a finite set with exactly $[\mathcal{O}_d : I] = ac$ elements. If $I \ne \mathcal{O}_d$, then $\mathcal{O}_d/I$ is a commutative ring with identity $1 + I$, and $1 + I \ne 0 + I$.
2. (The homomorphism from the integers) The function $f : \mathbb{Z} \to \mathcal{O}_d/I$ sending each integer $m$ to $\iota(m) + I$ is a ring homomorphism with $\operatorname{Ker} f = a\mathbb{Z}$. Hence $\mathbb{Z}_a \cong f(\mathbb{Z})$. If $c = 1$, then $f$ is surjective and $\mathcal{O}_d/I \cong \mathbb{Z}_a$.
3. (Nonzero prime ideals are maximal) For a nonzero ideal $P$ of $\mathcal{O}_d$, the following four are equivalent: $P$ is a prime ideal, $P$ is a maximal ideal, $\mathcal{O}_d/P$ is an integral domain, $\mathcal{O}_d/P$ is a field.
4. (The zero ideal) $\{0\}$ is a prime ideal of $\mathcal{O}_d$ but not a maximal ideal.
5. (Prime norm implies maximal) If $[\mathcal{O}_d : I]$ is a prime $p$, then the standard basis of $I$ is $(p, b, 1)$, $I$ is a maximal ideal, and $\mathcal{O}_d/I \cong \mathbb{Z}_p$.
:::

## 직관

정수환은 무한하지만, 영이 아닌 아이디얼로 나누면 바둑판이 한 조각으로 접혀 유한한 환이 남습니다. 유한한 정역에서는 $0$이 아닌 원소가 늘 역원을 가지므로(유한 정역은 체입니다), 몫이 정역이기만 하면 체가 됩니다. 그래서 정수환에서는 영이 아닌 소 아이디얼과 극대 아이디얼이 같은 것입니다. $\mathbb{Z}$에서 소수 $p$의 $p\mathbb{Z}$가 소 아이디얼이자 극대 아이디얼인 것과 같은 모습입니다.

영 아이디얼만은 예외입니다. 정수환은 정역이어서 $\{0\}$은 소 아이디얼이지만, 몫환이 정수환 자신이라 무한하고 체가 아닙니다.

## 증명

:::idea
아이디얼의 노름이 유한하므로 몫환이 유한하고, 유한 정역은 체이다. 몫환의 대표를 정수로 고를 수 있을 때($c = 1$)는 정수의 나머지 환과 같다.
:::

:::hint
(5)에서 $c \mid a$이고 $ac = p$이다. $c$와 $a$ 가운데 어느 것이 $1$이어야 하는가?
:::

:::proof
**(1)** [[quotient-ring|몫환]]의 (2)와 (4)의 (i)에 의해 $\mathcal{O}_d/I$는 가환환이다. [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 정의와 (2)에 의해 그 집합은 원소가 $[\mathcal{O}_d : I] = ac$개인 유한집합이다. $I \ne \mathcal{O}_d$이면 $I$는 진아이디얼이므로 몫환의 (4)의 (ii)에 의해 $1 + I$는 단위원이다. [[ideal|아이디얼]]의 (4)에 의해 $1 \notin I$이므로 몫환의 (3)에 의해 $1 + I \ne 0 + I$이다.

**(2)** [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)에 의해 $\iota(m + n) = \iota(m) + \iota(n)$이고 $\iota(mn) = \iota(m)\iota(n)$이며, [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (2)에 의해 $\iota(m) \in \mathcal{O}_d$이다. 몫환의 (5)의 표준 준동형 $\pi$로 $f(m) = \pi(\iota(m))$이므로
$$
\begin{aligned}
f(m + n) &= \pi(\iota(m)) + \pi(\iota(n)), \\
f(mn) &= \pi(\iota(m))\,\pi(\iota(n))
\end{aligned}
$$
이고 $f$는 환 준동형이다. 몫환의 (3)에 의해 $f(m) = 0 + I$인 것은 정확히 $\iota(m) \in I$일 때이고, [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (2)의 (ii)와 (3)에 의해 이것은 정확히 $a \mid m$, 곧 $m \in a\mathbb{Z}$일 때이다. [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (1)에 의해 $\mathbb{Z}/a\mathbb{Z} \cong f(\mathbb{Z})$이고, 몫환의 (6)에 의해 $\mathbb{Z}/a\mathbb{Z}$는 환 $\mathbb{Z}_a$와 같다.

$c = 1$이라 하자. 아이디얼의 노름의 (1)에 의해 모든 잉여류 $\gamma + I$에 좌표가 $(x, y)$이고 $0 \le y < 1$인 원소가 있다. [[prime-number]]의 (Z1)에 의해 $y = 0$이므로 그 원소는 $\iota(x)$이고, $\gamma + I = \iota(x) + I = f(x)$이다. 따라서 $f$는 전사이고, 환의 제1 동형 정리의 (3)에 의해 $\mathcal{O}_d/I \cong \mathbb{Z}/a\mathbb{Z} = \mathbb{Z}_a$이다.

**(3)** [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (2)에 의해 $P$가 극대인 것과 $\mathcal{O}_d/P$가 체인 것은 동치이고, (3)에 의해 $P$가 소인 것과 $\mathcal{O}_d/P$가 정역인 것은 동치이다. (4)에 의해 극대이면 소이다. 거꾸로 $P$가 소 아이디얼이면 $\mathcal{O}_d/P$는 정역이고, (1)에 의해 유한집합이므로 [[finite-integral-domain-is-a-field|유한 정역은 체]]의 (1)에 의해 체이다. 따라서 $P$는 극대이다.

**(4)** 이차 수체의 정수환의 (1)에 의해 $\mathcal{O}_d$는 정역이므로 극대 아이디얼과 소 아이디얼의 (6)에 의해 $\{0\}$은 소 아이디얼이다. $J = \iota(2)\mathcal{O}_d$로 두면 $2 \in J$이고 $2 \ne 0$이므로 $\{0\} \subseteq J$이고 $J \ne \{0\}$이다. [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (3)에 의해 $[\mathcal{O}_d : J] = 4 \ne 1$이므로 아이디얼의 노름의 (3)의 (iii)에 의해 $J \ne \mathcal{O}_d$이다. 따라서 $\{0\}$은 극대 아이디얼이 아니다.

**(5)** 아이디얼의 노름의 (2)에 의해 $ac = p$이다. 아이디얼의 ℤ-기저의 (3)의 (i)에 의해 $a = cq$인 정수 $q$가 있고, $a > 0$, $c > 0$이므로 $q > 0$이다($q \le 0$이면 [[prime-number]]의 (Z2)에 의해 $cq \le 0$이다). (Z1)에 의해 $q \ge 1$이다. $c$는 $p$의 양의 약수이므로 $c = 1$이거나 $c = p$이다([[prime-number|소수]]의 정의). $c = p$이면 $pa = p = p \cdot 1$이고 $p \ne 0$이므로 [[integer-cancellation|정수의 소거]]의 (2)에 의해 $a = 1$인데, $q \ge 1$이므로 (Z3)에 의해 $a = cq \ge c = p \ge 2$이어서 어긋난다. 따라서 $c = 1$이고 $a = ac = p$이다. (2)에 의해 $\mathcal{O}_d/I \cong \mathbb{Z}_p$이고, 유한 정역은 체의 (3)에 의해 $\mathbb{Z}_p$는 체이다. 환 동형사상은 가역원과 영인자를 옮기므로 $\mathcal{O}_d/I$도 체이고, 극대 아이디얼과 소 아이디얼의 (2)에 의해 $I$는 극대 아이디얼이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −2 에서 노름이 3 인 아이디얼의 몫]
$d = -2$에서 $\operatorname{Nm}_{-2}(1 + \sqrt{-2}) = 1 + 2 = 3$이므로, [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1), (2)에 의해 $I = (1 + \sqrt{-2})\mathcal{O}_{-2}$는 노름이 $3$이고 표준 기저가 $(3, 1, 1)$입니다. (5)에 의해 $I$는 극대 아이디얼이고 $\mathcal{O}_{-2}/I \cong \mathbb{Z}_3$입니다. $\sqrt{-2} = (1 + \sqrt{-2}) - 1$이므로 $\sqrt{-2} + I = -1 + I = 2 + I$이고, 이 잉여류는 $\mathbb{Z}_3$의 $[2]$에 대응합니다. 실제로 $[2]^2 = [4] = [1] = [-2]$이고, 이것은 $(\sqrt{-2})^2 = -2$가 몫에서도 성립한다는 것입니다.
:::

:::counterexample[노름이 소수가 아닌 극대 아이디얼]
(5)는 거꾸로 되지 않습니다. $d = 5$이면 $k = 1$이고 $\theta = \frac{1 + \sqrt{5}}{2}$에서 $\theta^2 = \theta + 1$입니다. $I = \iota(2)\mathcal{O}_5$는 노름이 $4$이고, (1)과 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (1)에 의해 $\mathcal{O}_5/I$의 원소는 $0$, $1$, $\theta$, $1 + \theta$의 잉여류 네 개입니다. $\iota(2)\theta \in I$이므로 몫에서 $\theta + \theta = 0$이고, 잉여류를 원소로 줄여 쓰면
$$
\begin{aligned}
\theta \cdot \theta &= \theta + 1, \\
\theta(1 + \theta) &= \theta + \theta + 1 = 1, \\
(1 + \theta)(1 + \theta) &= 1 + \theta + \theta + \theta + 1 \\
&= \theta
\end{aligned}
$$
입니다. 영이 아닌 두 잉여류의 곱이 $0$이 되는 경우가 없으므로 $\mathcal{O}_5/I$는 정역이고, (3)에 의해 $I$는 노름이 $4$인 극대 아이디얼입니다. $c = 2 \ne 1$이므로 (2)의 동형도 쓸 수 없고, 실제로 원소가 $4$개인 체는 $\mathbb{Z}_4$와 동형이 아닙니다($\mathbb{Z}_4$에서는 $[2][2] = [0]$입니다).
:::

## 확인 질문

:::check[$\mathcal{O}_d/I$의 원소가 $7$개이면 $I$는 극대 아이디얼인가?]
그렇습니다. 원소의 개수가 노름 $[\mathcal{O}_d : I]$이고 $7$은 소수이므로 (5)에 의해 $I$는 극대 아이디얼이고 $\mathcal{O}_d/I \cong \mathbb{Z}_7$입니다. $I \ne \{0\}$인 것은 $\mathcal{O}_d/\{0\}$이 무한집합이기 때문입니다.
:::

:::check[$d = -2$에서 표준 기저가 $(3, 2, 1)$인 아이디얼 $J$에서 $\sqrt{-2} + J$는 $\mathbb{Z}_3$의 어느 원소에 대응하는가?]
$\operatorname{Nm}_{-2}(2 + \sqrt{-2}) = 4 + 2 = 6$은 $3$의 배수이므로 그런 $J$가 있고, (5)에 의해 $\mathcal{O}_{-2}/J \cong \mathbb{Z}_3$입니다. $2 + \sqrt{-2} \in J$이므로 $\sqrt{-2} + J = -2 + J = 1 + J$이고, $[1]$에 대응합니다. $[1]^2 = [1] = [-2]$입니다.
:::
