---
title: 대수적 수 전체는 가산 무한 집합이다
title_en: The Algebraic Numbers Are Countable
aliases: [대수적 수의 가산성, 정수 계수 다항식 전체의 가산성, countability of algebraic numbers]
kind: theorem
field: number-theory
msc: ["11J81", "03E10"]
level: undergrad
summary: "유리수 계수 다항식 전체와 정수 계수 다항식 전체가 가산 무한 집합임을 계수의 열로 보이고, 대수적 수마다 최소다항식과 그 근들 사이에서의 차례를 짝지어 대수적 수 전체와 실수인 대수적 수 전체가 가산 무한 집합임을 증명한다."
requires: [set, function, injective-surjective-bijective, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, natural-numbers-are-infinite, countably-infinite-set, operations-on-countable-sets, rationals-are-countable, reals-and-power-set-of-naturals, string-of-symbols, strings-over-countable-alphabet-are-countable, complex-field, polynomial-ring, degree-of-a-polynomial, factor-theorem-for-polynomials, rational-numbers-field, partial-order, algebraic-element-and-minimal-polynomial, splitting-fields-in-complex-numbers, algebraic-number, field-of-algebraic-numbers, lexicographic-order-on-complex-numbers]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "aannenlem1, aannenlem2, aannenlem3, aannen, set.mm:384513–384638"
    checked: original
    note: "aannen 은 대수적 수 전체와 자연수 전체의 크기가 같다는 정리이다. 출처는 차수와 계수의 절댓값이 주어진 수 이하인 정수 계수 다항식의 근 전체가 유한집합이라는 것(aannenlem1)과 그런 집합들의 합집합이 대수적 수 전체라는 것(aannenlem2)을 거친다. 이 항목은 유한집합의 합집합 대신 최소다항식과 근의 차례로 단사를 만든다."
  - ref: mathlib4-transcendental-numbers
    loc: "Algebra_AlgebraicCard.lean:32–35 (Algebraic.infinite_of_charZero), :46–55 (Algebraic.cardinalMk_lift_le_mul), :71–74 (Algebraic.countable)"
    checked: original
    note: "출처는 대수적 원소마다 그것을 근으로 갖는 다항식을 하나 고르고(:49 의 choose), 다항식마다 근이 유한 개라는 것으로 개수를 어림한다. 이 항목은 다항식을 고르는 대신 하나로 정해지는 최소다항식을 쓴다. 무한하다는 것을 자연수의 상으로 보이는 것은 :32–35 와 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
가산과 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것이고, $\mathbb{Z}[X]$와 $\mathbb{Q}[X]$는 [[polynomial-ring|다항식환]]의 것이다. 대수적 수는 [[algebraic-number|대수적 수와 초월수]], 그 전체의 집합 $\mathbb{A}$는 [[field-of-algebraic-numbers|대수적 수 전체의 체]], 함수 $\iota$는 [[complex-field|복소수체]]의 것이다.

1. (다항식 전체) $\mathbb{Q}[X]$와 $\mathbb{Z}[X]$는 가산 무한 집합이다.
2. (대수적 수 전체) $\mathbb{A}$는 가산 무한 집합이다.
3. (실수인 대수적 수 전체) $\{x \in \mathbb{R} : \iota(x) \in \mathbb{A}\}$는 가산 무한 집합이다.
:::

:::english
Let $\mathbb{A}$ be the set of all algebraic numbers.

1. (Polynomials) $\mathbb{Q}[X]$ and $\mathbb{Z}[X]$ are countably infinite.
2. (Algebraic numbers) $\mathbb{A}$ is countably infinite.
3. (Real algebraic numbers) $\{x \in \mathbb{R} : \iota(x) \in \mathbb{A}\}$ is countably infinite.
:::

## 직관

도서관의 책마다 청구기호가 붙어 있으면, 책이 아무리 많아도 기호 순서대로 한 줄로 세울 수 있습니다. 이 증명은 대수적 수마다 청구기호를 붙이는 일입니다.

다항식의 청구기호는 계수를 차례로 적은 유한한 열입니다. 유리수는 한 줄로 세울 수 있고, 한 줄로 세울 수 있는 기호들로 만든 유한한 열도 한 줄로 세울 수 있습니다. 대수적 수의 청구기호는 최소다항식과 자연수 하나입니다. 같은 최소다항식을 가진 수가 여럿이니 "그 근들 가운데 몇 번째인가"를 덧붙여야 합니다.

근의 차례를 정하려면 복소수를 늘어놓는 규칙이 있어야 합니다. 사전식 순서가 그 일을 합니다. 순서가 정해져 있으므로 누구도 근을 "고를" 필요가 없습니다. 근이 유한 개라는 것은 몇 번째인지가 자연수로 정해지는 데 쓰입니다.

## 증명

:::idea
가산집합으로 가는 단사가 있으면 가산입니다. 다항식에는 계수의 기호열을, 대수적 수에는 최소다항식과 "그 최소다항식의 근 가운데 자기까지의 개수"를 짝지어 단사를 만듭니다.
:::

:::hint
차수가 $n$인 다항식에 길이 $n + 1$인 기호열을 짝지어 보세요. 영다항식에는 빈 기호열이 남아 있습니다.
:::

:::hint
$z$의 최소다항식의 근 가운데 사전식 순서로 $z$와 같거나 앞선 것의 개수를 $N(z)$라 하세요. 최소다항식이 같고 $z$가 $z'$보다 앞서면 $N(z)$와 $N(z')$ 가운데 어느 쪽이 큰가요?
:::

:::proof
**무한집합의 판정.** 집합 $C$로 가는 단사 $h : \mathbb{N} \to C$가 있으면 $C$는 무한집합이다. $C$가 유한집합이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 그 부분집합 $h(\mathbb{N})$도 유한집합이고, $h$가 $\mathbb{N}$에서 $h(\mathbb{N})$으로의 전단사이므로 [[finite-set|유한집합]]의 (F3), (F4)에 의해 $\mathbb{N}$이 유한집합이 되어 [[natural-numbers-are-infinite|자연수의 무한성]]의 (1)에 어긋난다. 가산이고 무한집합인 집합은 정의에 의해 가산 무한이다.

**(1)** [[string-of-symbols|기호열]]의 $\mathbb{Q}^*$는 $\mathbb{Q}$ 위의 기호열 전체이다. 함수 $\Phi : \mathbb{Q}[X] \to \mathbb{Q}^*$를 $\Phi(0) = \varepsilon$(빈 기호열), $f \ne 0$이고 $n = \deg f$이면
$$
\Phi(f) = \langle \operatorname{coef}_0(f), \dots, \operatorname{coef}_n(f) \rangle
$$
로 정한다. $f \ne 0$이면 $\Phi(f)$의 길이는 $\deg f + 1 \ge 1$이다. $\Phi(f) = \Phi(g)$라 하자. 길이가 $0$이면 $f = g = 0$이다. 길이가 $n + 1 \ge 1$이면 $f$와 $g$는 $0$이 아니고 차수가 둘 다 $n$이며, 기호열의 (2)에 의해 $0 \le k \le n$에서 $\operatorname{coef}_k(f) = \operatorname{coef}_k(g)$이다. $k > n$에서는 두 계수가 모두 $0$이므로([[degree-of-a-polynomial|다항식의 차수]]의 (1)) $f = g$이다. 따라서 $\Phi$는 단사이다.

[[rationals-are-countable|유리수의 가산성]]의 (5)에 의해 $\mathbb{Q}$는 가산이고, [[strings-over-countable-alphabet-are-countable|기호열 전체의 가산성]]의 (2)에 의해 $\mathbb{Q}^*$는 가산이다. [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2)의 (ii)에 의해 $\mathbb{Q}[X]$는 가산이고, 그 (1)에 의해 부분집합 $\mathbb{Z}[X]$([[rational-numbers-field|유리수체]]의 (4))도 가산이다. 자연수 $n$을 상수 다항식 $n$으로 보내는 함수 $\mathbb{N} \to \mathbb{Z}[X]$는 다항식환의 (3)의 (i)에 의해 단사이다. 따라서 $\mathbb{Z}[X]$와, 이것을 포함하는 $\mathbb{Q}[X]$는 무한집합이다.

**(2)** $z \in \mathbb{A}$라 하자. $z$의 $\iota(\mathbb{Q})$ 위의 최소다항식은 하나로 정해지고, [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 (ii)에 의해 그것은 정확히 하나의 $p_z \in \mathbb{Q}[X]$에 대하여 $p_z^{\iota}$이다. $p_z^{\iota} \ne 0$이므로 [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)에 의해 그 복소수 근 전체의 집합 $R_z$는 유한집합이다. [[lexicographic-order-on-complex-numbers|복소수의 사전식 순서]]로
$$
L_z = \{w \in R_z : w \preceq_{\mathrm{lex}} z\}
$$
라 하면, $L_z$는 유한집합 $R_z$의 부분집합이므로 유한집합이고 $z \in L_z$이므로 $N(z) = |L_z|$는 자연수이다.

$z$에 $(p_z, N(z))$를 대응시키는 함수 $\mathbb{A} \to \mathbb{Q}[X] \times \mathbb{N}$이 단사임을 보인다. $z, z' \in \mathbb{A}$이고 $p_z = p_{z'}$, $z \ne z'$이라 하자. 그러면 $R_z = R_{z'}$이다. 사전식 순서는 전순서이므로(그 (1)) $z \prec_{\mathrm{lex}} z'$이거나 $z' \prec_{\mathrm{lex}} z$이고, 두 이름을 바꾸어도 되므로 앞의 경우라 하자. 추이성에 의해 $L_z \subseteq L_{z'}$이다. $z' \in L_{z'}$이지만, $z' \preceq_{\mathrm{lex}} z$는 $z \prec_{\mathrm{lex}} z'$과 함께 성립할 수 없으므로([[partial-order|부분순서와 전순서]]의 (1)의 (iii)) $z' \notin L_z$이다. 따라서 $L_z \ne L_{z'}$이고, 유한집합의 부분집합의 (2)에 의해 $N(z) < N(z')$이다. 그러므로 $(p_z, N(z)) \ne (p_{z'}, N(z'))$이다.

(1)과 가산집합의 부분집합·상·곱집합의 (6), (3)에 의해 $\mathbb{Q}[X] \times \mathbb{N}$은 가산이고, 그 (2)의 (ii)에 의해 $\mathbb{A}$는 가산이다. 자연수 $n$에 $\iota(n)$을 대응시키는 함수 $\mathbb{N} \to \mathbb{A}$는 대수적 수와 초월수의 (3)의 (i)에 의해 정해지고 $\iota$가 단사이므로 단사이다. 따라서 $\mathbb{A}$는 무한집합이다.

**(3)** 이 집합을 $S$라 하자. $x \in S$에 $\iota(x)$를 대응시키는 함수 $S \to \mathbb{A}$는 단사이므로 (2)에 의해 $S$는 가산이다. 대수적 수와 초월수의 (3)의 (i)에 의해 $\mathbb{N} \subseteq S$이므로 $S$는 무한집합이다.
:::

## 예시와 반례

:::example[X² − 2 의 두 근에 붙는 기호]
$\sqrt{2}$와 $-\sqrt{2}$의 최소다항식은 모두 $X^2 - 2$를 옮긴 것이고 $\Phi(X^2 - 2) = \langle -2, 0, 1 \rangle$입니다. 사전식 순서로 $-\sqrt{2}$가 앞이므로 $N(-\sqrt{2}) = 1$, $N(\sqrt{2}) = 2$입니다. 두 수는 다항식이 같고 차례가 다릅니다.
:::

:::example[X² + 1 의 두 근에 붙는 기호]
$i$와 $-i$의 최소다항식은 $X^2 + 1$을 옮긴 것입니다. 두 근의 실수부가 모두 $0$이므로 허수부로 차례가 정해져 $N(-i) = 1$, $N(i) = 2$입니다. 실수의 순서만으로는 이 둘의 차례를 정할 수 없습니다.
:::

:::counterexample[계수가 실수인 다항식 전체]
$\mathbb{R}[X]$에는 같은 말을 할 수 없습니다. 실수마다 상수 다항식이 하나씩 있어 $\mathbb{R}$에서 $\mathbb{R}[X]$로의 단사가 있으므로, $\mathbb{R}[X]$가 가산이면 $\mathbb{R}$도 가산이 됩니다. 그러나 실수 전체는 가산집합이 아닙니다([[reals-and-power-set-of-naturals|실수 전체의 크기]]의 (4)). 증명에서 계수의 집합이 가산이라는 것은 기호열 전체가 가산이라는 단계에 쓰였습니다.
:::

## 확인 질문

:::check[최소다항식을 짝짓지 않고 차례 N(z) 만 짝지으면 왜 안 되는가?]
단사가 아니기 때문입니다. 유리수 $q$의 최소다항식 $X - q$를 옮긴 것은 근이 하나뿐이어서 모든 유리수 $q$에서 $N(\iota(q)) = 1$입니다.
:::

:::check[차수가 2 인 대수적 수 전체도 가산 무한 집합인가?]
그렇습니다. $\mathbb{A}$의 부분집합이므로 가산입니다. 자연수 $n$마다 $n + \sqrt{2}$는 무리수이고 $(X - n)^2 - 2$의 근이므로 차수가 $2$이고, $n$이 다르면 다른 수이므로 무한집합입니다.
:::
