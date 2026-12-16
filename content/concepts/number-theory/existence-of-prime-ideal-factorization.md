---
title: 소 아이디얼 분해의 존재
title_en: Existence of Prime Ideal Factorization
aliases: [소 아이디얼 분해, 아이디얼의 소인수분해의 존재, prime ideal factorization, existence of factorization into prime ideals]
kind: theorem
field: number-theory
msc: ["11R11", "11R04"]
level: undergrad
summary: "이차 수체의 정수환 𝒪_d 에서 {0} 이 아닌 아이디얼은 모두 {0} 이 아닌 소 아이디얼의 열의 곱 P₁⋯P_r 로 쓰인다(r = 0 이면 𝒪_d). 증명은 노름에 대한 정렬 원리이고, I 를 품는 진아이디얼 가운데 노름이 가장 작은 것이 극대 아이디얼이라는 것을 쓴다. 그런 분해에서 [𝒪_d : I] 는 노름의 곱이고, 각 P_k 는 I 를 품으며, P_k 아래의 소수는 [𝒪_d : I] 를 나눈다."
requires: [prime-number, well-ordering-principle, ideal, product-of-ideals, maximal-and-prime-ideals, finite-products-in-a-commutative-ring, product-of-finitely-many-ideals, ring-of-integers-of-quadratic-field, ideals-of-quadratic-integer-ring-are-lattices, norm-of-an-ideal-in-quadratic-ring, ideal-norm-of-principal-ideal, finite-quotient-of-quadratic-ring, conjugate-ideal, ideal-generated-by-two-elements-in-quadratic-ring, cancellation-and-divisibility-of-ideals, multiplicativity-of-ideal-norm, prime-ideals-of-quadratic-integer-ring]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "3.1절 Dedekind Domains, Lemma 3.1.10 과 그 증명, p.44–45; Theorem 3.1.11 과 그 증명의 첫 문단, p.46–47; Example 3.1.13, p.47"
    checked: original
    note: "Theorem 3.1.11 은 수체의 정수환에서 0 이 아닌 아이디얼이 소 아이디얼의 곱으로 쓰이고 그 표현이 순서를 빼고 하나뿐이라고 진술한다. 존재의 증명은 곱으로 쓰이지 않는 아이디얼 가운데 극대인 I 를 잡고(그런 I 가 있는 근거는 적지 않는다), I 를 품는 극대 아이디얼 p 와 역 아이디얼 p⁻¹ 로 I ⊊ Ip⁻¹ 을 보여 귀류한다. Lemma 3.1.10 도 뇌터 성질로 '극대인 원소'를 잡는 같은 꼴이다. 이 항목은 뇌터 성질과 역 아이디얼 대신 아이디얼의 노름에 대한 정렬 원리를 쓰고, 'I 를 품는 진아이디얼 가운데 노름이 가장 작은 것'이 극대 아이디얼임을 노름의 진포함 성질로 보이며, 나머지 L 은 소거와 나눔의 (2)로 얻는다. Example 3.1.13 은 d = −6 에서 (6) = (2, 2 + √−6)²·(3, 3 + √−6)² 라고 적고, 이런 분해를 구하는 첫 생각은 (6) = (2)(3) 으로 먼저 나누는 것이라고 한다. 이 항목의 첫째 예시(d = −5 의 6𝒪)가 같은 길로 구한다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, Unique factorization works 절, Theorem [Prime factorization works] alg-NT/dedekind.tex:318–326, 그 뒤 설명 :330–385; The factoring algorithm 절, Example [Factoring $6$ in the integers of $\\QQ(\\sqrt{-5})$] :404–417; The ideal norm 절, Example [Ideal norm of (2+i) in the Gaussian integers] :646–651"
    checked: original
    note: "318–326행의 정리는 데데킨트 정역의 0 이 아닌 진아이디얼이 0 이 아닌 소 아이디얼의 유한 곱으로 쓰이고 순서를 빼고 하나뿐이라고 진술한다. 330행은 증명을 적지 않겠다고 하고, 그 뒤 설명은 정수의 소인수분해의 강한 귀납이 일반 데데킨트 정역에서는 '크기'가 없어 그대로 되지 않으며, 존재를 초른 보조정리로 보인다는 계획을 적는다(372, 374행). 이 항목은 이차 수체에서 아이디얼의 노름을 그 크기로 써서 강한 귀납(정렬 원리)으로 존재를 보이고, 고르는 공리를 쓰지 않는다. 404–417행의 예는 ℤ[√−5] 에서 (6) = 𝔭²𝔮₁𝔮₂, (2) = 𝔭², (3) = 𝔮₁𝔮₂ 라 적는다. 이 항목의 첫째 예시와 같은 분해이다. 646–651행은 ℤ[i] 에서 (2 + i) 와 (2 − i) 의 노름이 5 이고 (2 + i) 가 소 아이디얼이라고 적으며, 예시 'd = −1 에서 5 가 생성하는 주 아이디얼'은 그 두 아이디얼의 곱으로 5𝒪₋₁ 을 쓴다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 켤레 아이디얼과의 곱의 증명을 통독하고 출처 인용을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
$\iota$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 아이디얼과 진아이디얼은 [[ideal|아이디얼]]의 것, 소 아이디얼과 극대 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것이다. 아이디얼의 열과 그 곱 $P_1 \cdots P_r$, 빈 곱은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 것이고, 아이디얼의 노름 $[\mathcal{O}_d : I]$는 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 것, "아이디얼이 아이디얼을 나눈다"는 [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 것, "$P$ 아래의 소수"는 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 것이다. 정수의 열의 곱은 환 $\mathbb{Z}$에서 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고, 아이디얼은 모두 $\mathcal{O}_d$의 아이디얼이다.

**정의.** $I$가 아이디얼이고 $r$이 $0$ 이상인 정수일 때, $\{0\}$이 아닌 소 아이디얼의 열 $P_1, \dots, P_r$이 $I = P_1 \cdots P_r$을 만족하면 이 열을 $I$의 **소 아이디얼 분해**(prime ideal factorization)라 한다.

1. (존재) $\{0\}$이 아닌 아이디얼은 모두 소 아이디얼 분해를 갖는다.
2. (분해의 성질) $I$가 $\{0\}$이 아닌 아이디얼이고 $P_1, \dots, P_r$이 $I$의 소 아이디얼 분해라 하자.
   - (i) $[\mathcal{O}_d : I] = [\mathcal{O}_d : P_1] \cdots [\mathcal{O}_d : P_r]$이다.
   - (ii) 모든 $k \in \{1, \dots, r\}$에서 $I \subseteq P_k$이고, $P_k$는 $I$를 나눈다.
   - (iii) $r = 0$인 것은 정확히 $I = \mathcal{O}_d$일 때이다.
   - (iv) 모든 $k \in \{1, \dots, r\}$에서 $P_k$ 아래의 소수는 $[\mathcal{O}_d : I]$를 나눈다.
3. (영 아이디얼) $\{0\}$은 소 아이디얼 분해를 갖지 않는다.
:::

:::english
Notation is as in the entries on the ring of integers $\mathcal{O}_d$, ideals, maximal and prime ideals, finite products of ideals, the norm $[\mathcal{O}_d : I]$, divisibility of ideals, and the prime below a prime ideal.

**Definition.** For an ideal $I$ and an integer $r \ge 0$, a sequence $P_1, \dots, P_r$ of nonzero prime ideals with $I = P_1 \cdots P_r$ is a **prime ideal factorization** of $I$.

1. (Existence) Every nonzero ideal has a prime ideal factorization.
2. (Properties) Let $P_1, \dots, P_r$ be a prime ideal factorization of a nonzero ideal $I$. (i) $[\mathcal{O}_d : I] = [\mathcal{O}_d : P_1] \cdots [\mathcal{O}_d : P_r]$. (ii) $I \subseteq P_k$ and $P_k$ divides $I$ for every $k$. (iii) $r = 0$ exactly when $I = \mathcal{O}_d$. (iv) The prime below each $P_k$ divides $[\mathcal{O}_d : I]$.
3. (The zero ideal) $\{0\}$ has no prime ideal factorization.
:::

## 직관

정수의 소인수분해가 있다는 것은 "더 작은 수로 쪼개지면 쪼갠 조각에 귀납 가정을 쓴다"는 강한 귀납으로 보입니다. 아이디얼에서는 노름이 그 크기 노릇을 합니다. $I \ne \mathcal{O}_d$이면 $I$를 품는 진아이디얼 가운데 노름이 가장 작은 $J$를 봅니다. $J$를 품는 다른 진아이디얼이 있다면 그 노름은 $J$의 노름의 진약수라 더 작아야 하는데, 그것도 $I$를 품으므로 그럴 수 없습니다. 그래서 $J$는 극대 아이디얼, 곧 소 아이디얼입니다. $J$는 $I$를 품으므로 $I$를 나누어 $I = JL$이 되고, $[\mathcal{O}_d : J] \ge 2$이므로 $L$의 노름은 $I$의 노름보다 작습니다. $L$을 분해해 $J$를 앞에 붙이면 $I$의 분해가 됩니다.

이 강한 귀납은 "가장 작은 반례"를 잡는 꼴로 씁니다. 반례가 있다면 노름이 가장 작은 반례가 있고, 위의 $L$이 그보다 작은 노름을 가지므로 분해를 가져 어긋남이 생깁니다. 집합에서 원소를 고르는 단계는 없고, 쓰는 것은 자연수 집합의 최소 원소뿐입니다.

## 증명

:::idea
분해를 갖지 않는 아이디얼의 노름 가운데 가장 작은 $n$을 잡아 어긋남을 이끈다. $I$를 품는 진아이디얼의 노름 가운데 가장 작은 것 $m$을 갖는 $J$는 극대 아이디얼이고, $I = JL$에서 $[\mathcal{O}_d : L] = n/m < n$이다.
:::

:::hint
$J \subseteq K$이면 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (4)에 의해 $[\mathcal{O}_d : K]$는 $[\mathcal{O}_d : J]$를 나눈다.
:::

:::proof
**쓰는 사실.** "노름의 (n)"은 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (n), "유한 곱의 (n)"은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (n), "소거와 나눔의 (n)"은 [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 (n), "곱셈성의 (n)"은 [[multiplicativity-of-ideal-norm|아이디얼 노름의 곱셈성]]의 (n)이다. 노름의 (2)에 의해 $\{0\}$이 아닌 아이디얼의 노름은 자연수이고, 노름의 (3)의 (iii)에 의해 그것이 $1$인 것은 정확히 그 아이디얼이 $\mathcal{O}_d$일 때이다. 유한 곱의 (1)에 의해 길이 $0$인 열의 곱은 $\mathcal{O}_d$이므로, 길이 $0$인 열은 $\mathcal{O}_d$의 소 아이디얼 분해이다.

**1의 증명.** 소 아이디얼 분해를 갖지 않는 $\{0\}$이 아닌 아이디얼들의 노름 전체의 집합을 $A$라 하자. $A$는 자연수의 집합이다. $A$가 공집합이 아니라 하자. [[well-ordering-principle|정렬 원리]]의 (2)에 의해 $A$의 최소 원소 $n$이 있고, $A$의 정의에 의해 노름이 $n$이고 소 아이디얼 분해를 갖지 않는 $\{0\}$이 아닌 아이디얼 $I$가 있다. $\mathcal{O}_d$는 분해를 가지므로 $I \ne \mathcal{O}_d$이다.

이제 $I \subseteq K$이고 $K \ne \mathcal{O}_d$인 아이디얼 $K$의 노름 $[\mathcal{O}_d : K]$ 전체의 집합을 $B$라 하자. $I \subseteq K$이면 $K \ne \{0\}$이므로 $B$의 원소는 자연수이고, $K = I$에서 $n \in B$이다. 정렬 원리의 (2)에 의해 $B$의 최소 원소 $m$이 있고, $B$의 정의에 의해 $I \subseteq J$, $J \ne \mathcal{O}_d$, $[\mathcal{O}_d : J] = m$인 아이디얼 $J$가 있다. $J \ne \mathcal{O}_d$이므로 $m \ge 2$이다.

$J$는 극대 아이디얼이다. $J$는 진아이디얼이고, $K$가 $J \subseteq K$인 아이디얼이며 $K \ne \mathcal{O}_d$이면 $I \subseteq K$이므로 $[\mathcal{O}_d : K] \in B$이고 $m \le [\mathcal{O}_d : K]$이다. 한편 노름의 (4)에 의해 $[\mathcal{O}_d : K]$는 $m$을 나누므로 $[\mathcal{O}_d : K] \le m$이고, 따라서 두 노름이 같아 노름의 (4)에 의해 $K = J$이다. 극대 아이디얼의 정의에 의해 $J$는 극대 아이디얼이고, [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (4)에 의해 소 아이디얼이며, $I \subseteq J$이므로 $J \ne \{0\}$이다.

$I \subseteq J$이고 $J \ne \{0\}$이므로 소거와 나눔의 (2)에 의해 $I = JL$인 아이디얼 $L$이 있고, 같은 (2)의 (i)에 의해 $L \ne \{0\}$이다. 곱셈성의 (2)에 의해 $n = m\,[\mathcal{O}_d : L]$이고, $m \ge 2$이므로 $[\mathcal{O}_d : L] < n$이다. $n$은 $A$의 최소 원소이므로 $[\mathcal{O}_d : L] \notin A$이고, $L \ne \{0\}$이므로 $L$은 소 아이디얼 분해 $Q_1, \dots, Q_s$를 갖는다. 길이 $1$인 열 $J$와 열 $Q_1, \dots, Q_s$를 이어 붙인 열 $J, Q_1, \dots, Q_s$는 $\{0\}$이 아닌 소 아이디얼의 열이고, 유한 곱의 (1)과 (4)에 의해 그 곱은
$$
J\,(Q_1 \cdots Q_s) = JL = I
$$
이다. 이것은 $I$가 분해를 갖지 않는다는 것과 어긋난다. 따라서 $A$는 공집합이고, $\{0\}$이 아닌 아이디얼은 모두 소 아이디얼 분해를 갖는다.

**2의 증명.** (i)은 곱셈성의 (3)이다. (ii) $r \ge 1$이므로 유한 곱의 (6)의 (ii)에 의해 $I = P_1 \cdots P_r \subseteq P_k$이고, $P_k \ne \{0\}$이므로 소거와 나눔의 (2)에 의해 $P_k$는 $I$를 나눈다. (iii) $r = 0$이면 유한 곱의 (1)에 의해 $I = \mathcal{O}_d$이다. $r \ge 1$이면 (ii)에 의해 $I \subseteq P_1$이고 $P_1$은 진아이디얼이므로 $I \ne \mathcal{O}_d$이다. (iv) $p$가 $P_k$ 아래의 소수이면 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 (3)에 의해 $[\mathcal{O}_d : P_k]$는 $p$이거나 $p^2$이므로 $p$는 $[\mathcal{O}_d : P_k]$를 나눈다. (ii)와 곱셈성의 (2)에 의해 $[\mathcal{O}_d : P_k]$는 $[\mathcal{O}_d : I]$를 나누므로 $p$는 $[\mathcal{O}_d : I]$를 나눈다.

**3의 증명.** 소 아이디얼 분해의 항은 $\{0\}$이 아니므로 곱셈성의 (3)에 의해 그 곱은 $\{0\}$이 아니다. 따라서 $\{0\} = P_1 \cdots P_r$인 분해는 없다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −5 에서 6 이 생성하는 주 아이디얼]
$d = -5$에서 $P$를 아이디얼 $(2, 1 + \sqrt{-5})$, $Q$를 아이디얼 $(3, 1 + \sqrt{-5})$라 합시다. 표준 기저는 차례로 $(2, 1, 1)$, $(3, 1, 1)$이고 노름은 $2$, $3$이므로 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 (6)에 의해 둘 다 소 아이디얼입니다. [[conjugate-ideal|켤레 아이디얼]]의 (4)로 구하면 $\sigma_{-5}(P) = P$이고 $\sigma_{-5}(Q)$의 표준 기저는 $(3, 2, 1)$이며, 소 아이디얼의 (5)의 (i)에 의해
$$
2\mathcal{O}_{-5} = P^2, \qquad 3\mathcal{O}_{-5} = Q\,\sigma_{-5}(Q)
$$
입니다. [[product-of-ideals|아이디얼의 곱]]의 (3)에 의해 $6\mathcal{O}_{-5} = (2\mathcal{O}_{-5})(3\mathcal{O}_{-5})$이므로 유한 곱의 (4)에 의해 열 $P, P, Q, \sigma_{-5}(Q)$가 $6\mathcal{O}_{-5}$의 소 아이디얼 분해입니다. (2)의 (i)대로 노름은 $2 \cdot 2 \cdot 3 \cdot 3 = 36$이고, 이것은 [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (3)의 $6^2$과 같습니다.
:::

:::example[d = −1 에서 5 가 생성하는 주 아이디얼]
$d = -1$에서 $(2 + i)(2 - i) = 5$이므로 아이디얼의 곱의 (3)에 의해 $5\mathcal{O}_{-1} = ((2 + i)\mathcal{O}_{-1})((2 - i)\mathcal{O}_{-1})$입니다. 주 아이디얼의 노름의 (1)에 의해 두 인수의 노름은 $\operatorname{Nm}_{-1}(2 \pm i) = 5$로 소수이므로, 소 아이디얼의 (6)에 의해 둘 다 $5$ 아래의 소 아이디얼이고 열 $(2 + i)\mathcal{O}_{-1}, (2 - i)\mathcal{O}_{-1}$이 $5\mathcal{O}_{-1}$의 소 아이디얼 분해입니다. 두 인수는 표준 기저가 $(5, 2, 1)$과 $(5, 3, 1)$로 서로 다릅니다.
:::

:::counterexample[영 아이디얼]
"모든 아이디얼은 소 아이디얼의 곱이다"에서 $\{0\}$을 빼지 않으면 분해의 항이 $\{0\}$이 아니라는 조건과 어긋납니다. [[finite-quotient-of-quadratic-ring|유한 몫환]]의 (4)에 의해 $\{0\}$ 자신은 소 아이디얼이어서 $\{0\} = \{0\}$이라는 길이 $1$인 곱으로 쓰이지만, 이 항은 $\{0\}$이므로 정의의 분해가 아니고, (3)에 의해 $\{0\}$이 아닌 소 아이디얼의 곱으로는 쓰이지 않습니다. (2)의 (i)도 $\{0\}$에는 뜻이 없습니다. 노름은 $\{0\}$이 아닌 아이디얼에만 정해져 있기 때문입니다.
:::

## 확인 질문

:::check[$I$의 노름이 소수 $q$이면 $I$의 소 아이디얼 분해는 어떤 꼴인가?]
길이 $1$인 열 $I$ 하나입니다. (2)의 (i)에서 $q$는 $2$ 이상인 수 $r$개의 곱이므로 $r = 0$이면 $q = 1$이 되어 안 되고, $r \ge 2$이면 $q$가 $2$ 이상인 두 수 $[\mathcal{O}_d : P_1] \cdots [\mathcal{O}_d : P_{r-1}]$과 $[\mathcal{O}_d : P_r]$의 곱이 되어 [[prime-number|소수]]의 정의와 어긋납니다. 따라서 $r = 1$이고 $I = P_1$입니다.
:::

:::check[1의 증명에서 $J$가 극대 아이디얼이라는 것은 $B$의 어떤 성질에서 나왔는가?]
$m$이 $B$의 최소 원소라는 것입니다. $J$보다 큰 진아이디얼 $K$의 노름은 $B$에 들어 $m$ 이상이고, 노름의 (4)에 의해 $m$ 이하이므로 $m$과 같아 $K = J$가 됩니다.
:::
