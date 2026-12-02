---
title: 위수가 소수인 원소를 갖는 유한체
title_en: Finite Field with an Element of Prime Order
aliases: [위수가 p인 원소, 원시 p제곱근, 표수가 q인 체의 원시 p제곱근, element of order p in a finite field]
kind: lemma
field: number-theory
msc: ["11A15", "12E20"]
level: undergrad
summary: 서로 다른 두 소수 p, q 에 대하여 표수가 q 인 유한체의 곱셈군에 위수가 p 인 원소가 있음을 유한체의 존재와 곱셈군의 순환성으로 보이고, 그런 원소의 거듭제곱이 지수를 법 p 로만 본다는 것, 체에서 정수배 k·1 을 계산하는 규칙, 그런 원소를 갖는 체의 표수는 p 가 아니라는 것을 함께 진술한다.
requires: [prime-number, divisibility, well-ordering-principle, mathematical-induction, congruence-modulo-n, fermats-little-theorem, prime-power-divisors, quadratic-residue, integers-modulo-n, group, power-in-a-group, laws-of-exponents, order-of-an-element, order-of-a-power, ring, ring-basic-properties, field, finite-integral-domain-is-a-field, characteristic-of-a-ring, finite-products-in-a-commutative-ring, frobenius-map, order-of-a-finite-field, existence-and-uniqueness-of-finite-fields, finite-multiplicative-subgroup-is-cyclic]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 4.4절 A Proof of Quadratic Reciprocity Using Gauss Sums, Definition 4.4.1 과 그 뒤 문단 (p.81). 4.4.1절 Proof of Quadratic Reciprocity (p.86). 4.6절 Exercises 4.4, 4.5 (p.90). 4.2절 Example 4.2.4 (pp.74–75). 2.5.2절 Example 2.5.9 (p.43)
    checked: original
    note: "출처는 Definition 4.4.1(p.81)에서 n제곱근을 ζⁿ = 1 인 복소수 ζ 로, 원시 n제곱근을 n 이 ζⁿ = 1 인 가장 작은 양의 정수인 것으로 정하고, 그 절의 나머지에서 홀수인 소수 p 와 복소수 ζ = ζ_p = cos(2π/p) + i sin(2π/p) 를 고정한다. 이 항목은 복소수 대신 표수가 q 인 유한체의 곱셈군에서 위수가 p 인 원소를 쓴다. 위수가 p 라는 것이 출처의 '원시 p제곱근'과 같은 조건이다. 출처는 4.4.1절(p.86)의 상호법칙 증명에서 환 ℤ[ζ]/(q) 의 표수가 q 라는 것을 쓰는데, 이 항목의 (1)의 체가 그 자리를 맡는다. 출처가 쓰는 체는 복소수이고, (1)은 다항식환과 체 강의의 유한체의 존재와 곱셈군의 순환성에서 이끌어 낸 것이다. (2)는 원소의 위수 항목의 (2)(3)을 이 꼴로 옮긴 것이고, (3)은 정수배의 계산을 모은 것이다. 출처 연습문제 4.4, 4.5(p.90)의 힌트는 p ≡ 1 (mod 3), p ≡ 1 (mod 5) 일 때 (ℤ/pℤ)* 에 위수가 3, 5 인 원소가 있다는 것을 쓴다. 예시 '법 11에서 위수가 5인 원소'는 연습문제 4.5 의 힌트와 같은 대상(법 11 은 5 로 나눈 나머지가 1)이고, 거기서 쓰는 3⁵ ≡ 1 (mod 11) 은 출처 Example 4.2.4(pp.74–75)가 법 11 에서 a⁵ 를 늘어놓을 때 적은 값이다. 확인 질문 '$\\mathbb{Z}_{13}$에서 위수가 $3$인 원소를 하나 찾아라.'는 연습문제 4.4 의 힌트와 같은 대상(법 13 은 3 으로 나눈 나머지가 1)이고, 답으로 든 [3], [9] 는 출처 Example 2.5.9(p.43)가 법 13 에서 x³ − 1 의 근을 {1, 3, 9} 로 적고 a₂ = 3 을 고르는 것과 같은 원소이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(이차 상호법칙 증명 통독: 프로베니우스 계산, 오일러 판정법을 법 q 에, 소거와 ±1 의 합동). 독립 검토 없음"
added: 2026-12-01
---

:::statement
체, 가역원의 군 $F^{\times}$는 [[field|가역원과 체]]의 것이고, $0$, $1$, $a - b$, 곱 $ab$, 정수배 $k \cdot a$는 [[ring|환]]의 표기이다. 표수 $\operatorname{char} F$는 [[characteristic-of-a-ring|환의 표수]]의 것이고, 유한체는 [[order-of-a-finite-field|유한체의 원소 개수]]의 뜻이다. $\zeta \in F^{\times}$와 정수 $k$에 대한 $\zeta^k$는 군 $F^{\times}$에서의 [[power-in-a-group|거듭제곱]]이고, $\operatorname{ord}(\zeta)$는 군 $F^{\times}$에서의 [[order-of-an-element|원소의 위수]]이다. $k \ge 0$이면 이 $\zeta^k$는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (8)에 의해 체 $F$에서의 $k$제곱과 같다. $x \in F$와 $0$ 이상인 정수 $j$에 대한 $x^j$는 가환환의 유한 곱과 거듭제곱의 것이고, 정수 $k$와 $0$ 이상인 정수 $j$에 대한 $k^j$는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 정수의 거듭제곱이다. 합동은 [[congruence-modulo-n|합동]]의 것이다.

1. (존재) $p$와 $q$가 서로 다른 [[prime-number|소수]]라 하자. 그러면 원소가 $q^{p-1}$개이고 $\operatorname{char} F = q$인 체 $F$와, $\operatorname{ord}(\zeta) = p$인 $\zeta \in F^{\times}$가 있다. 특히 이 $F$는 유한체이다.
2. (위수가 $p$인 원소의 거듭제곱) $F$가 체이고 $p$가 소수이며 $\zeta \in F^{\times}$가 $\operatorname{ord}(\zeta) = p$를 만족한다고 하자. 모든 정수 $k$, $l$에 대하여 다음이 성립한다.
   - (i) $\zeta^k \in F^{\times}$이고 $\zeta^k \ne 0$이다.
   - (ii) $\zeta^k \zeta^l = \zeta^{k+l}$이고 $(\zeta^k)^l = \zeta^{kl}$이다.
   - (iii) $\zeta^k = \zeta^l$인 것은 정확히 $k \equiv l \pmod p$일 때이다. 특히 $\zeta^k = 1$인 것은 정확히 $p \mid k$일 때이고, $\zeta^0 = 1$, $\zeta^p = 1$, $\zeta \ne 1$이다.
3. (정수배의 계산) $F$가 체이고 $k$, $l$이 정수이며 $j$가 $0$ 이상인 정수라 하자. 그러면
   $$
   \begin{gathered}
   k \cdot 1 + l \cdot 1 = (k + l) \cdot 1, \\
   k \cdot 1 - l \cdot 1 = (k - l) \cdot 1, \\
   (k \cdot 1)(l \cdot 1) = (kl) \cdot 1, \\
   (k \cdot 1)^j = (k^j) \cdot 1
   \end{gathered}
   $$
   이다. 또 $k \cdot 1 = l \cdot 1$인 것은 정확히 $\operatorname{char} F \mid k - l$일 때이다. 특히 $\operatorname{char} F = q$가 소수이면, $k \cdot 1 = l \cdot 1$인 것은 정확히 $k \equiv l \pmod q$일 때이고, $k \cdot 1 = 0$인 것은 정확히 $q \mid k$일 때이다.
4. (표수는 $p$가 아니다) $F$가 체이고 $p$가 소수이며 $\operatorname{ord}(\zeta) = p$인 $\zeta \in F^{\times}$가 있으면 $\operatorname{char} F \ne p$이고 $p \cdot 1 \ne 0$이다.
:::

:::english
Fields and the group of units $F^{\times}$ are as in the entry on units and fields; $0$, $1$, $a - b$, the product $ab$ and the integer multiple $k \cdot a$ are the notation of the entry on rings. The characteristic $\operatorname{char} F$ is as in the entry on the characteristic of a ring, and a finite field is as in the entry on the number of elements of a finite field. For $\zeta \in F^{\times}$ and an integer $k$, $\zeta^k$ is the power in the group $F^{\times}$, and $\operatorname{ord}(\zeta)$ is the order of $\zeta$ in the group $F^{\times}$. If $k \ge 0$, this $\zeta^k$ equals the $k$th power in the field $F$, by item (8) of the entry on finite products and powers in a commutative ring. For $x \in F$ and an integer $j \ge 0$, $x^j$ is as in that entry, and for an integer $k$ and an integer $j \ge 0$, $k^j$ is the integer power of the entry on prime powers and their divisors. Congruence is as in the entry on congruence.

1. (Existence) Let $p$ and $q$ be distinct primes. Then there are a field $F$ with $q^{p-1}$ elements and $\operatorname{char} F = q$, and an element $\zeta \in F^{\times}$ with $\operatorname{ord}(\zeta) = p$. In particular, this $F$ is a finite field.
2. (Powers of an element of order $p$) Let $F$ be a field, $p$ a prime, and $\zeta \in F^{\times}$ with $\operatorname{ord}(\zeta) = p$. For all integers $k$, $l$:
   - (i) $\zeta^k \in F^{\times}$ and $\zeta^k \ne 0$.
   - (ii) $\zeta^k \zeta^l = \zeta^{k+l}$ and $(\zeta^k)^l = \zeta^{kl}$.
   - (iii) $\zeta^k = \zeta^l$ exactly when $k \equiv l \pmod p$. In particular, $\zeta^k = 1$ exactly when $p \mid k$, and $\zeta^0 = 1$, $\zeta^p = 1$, $\zeta \ne 1$.
3. (Computing integer multiples) Let $F$ be a field, $k$, $l$ integers, and $j$ an integer with $j \ge 0$. Then
   $$
   \begin{gathered}
   k \cdot 1 + l \cdot 1 = (k + l) \cdot 1, \\
   k \cdot 1 - l \cdot 1 = (k - l) \cdot 1, \\
   (k \cdot 1)(l \cdot 1) = (kl) \cdot 1, \\
   (k \cdot 1)^j = (k^j) \cdot 1.
   \end{gathered}
   $$
   Moreover, $k \cdot 1 = l \cdot 1$ exactly when $\operatorname{char} F \mid k - l$. In particular, if $\operatorname{char} F = q$ is a prime, then $k \cdot 1 = l \cdot 1$ exactly when $k \equiv l \pmod q$, and $k \cdot 1 = 0$ exactly when $q \mid k$.
4. (The characteristic is not $p$) If $F$ is a field, $p$ is a prime, and there is $\zeta \in F^{\times}$ with $\operatorname{ord}(\zeta) = p$, then $\operatorname{char} F \ne p$ and $p \cdot 1 \ne 0$.
:::

## 직관

복소수에서는 $\zeta = \cos(2\pi/p) + i \sin(2\pi/p)$가 $p$번 곱해야 처음으로 $1$이 되는 수이고, 출처는 이런 수로 가우스 합을 만듭니다. 이 단원은 같은 일을 복소수 대신 표수가 $q$인 체에서 합니다. 그렇게 하면 $q$제곱이 덧셈을 지키는 [[frobenius-map|프로베니우스 사상]]을 쓸 수 있고, 체의 원소 $k \cdot 1$의 등식이 곧바로 정수의 법 $q$ 합동이 됩니다. (3)의 마지막 문장이 그것입니다.

위수가 $p$인 원소는 눈금이 $p$개인 시계의 바늘과 같습니다. 한 번 곱할 때마다 바늘이 한 칸 가고, $p$칸을 가면 처음 자리로 돌아오므로 지수는 $p$로 나눈 나머지만 중요합니다. 이것이 (2)의 (iii)이고, "한 칸"이 $\zeta$를 한 번 곱하는 것, "처음 자리"가 $\zeta^0 = 1$에 해당합니다. 음의 지수는 바늘을 거꾸로 돌리는 것입니다.

이런 원소가 있는지는 체의 원소의 개수에 달려 있습니다. 원소가 $Q$개인 유한체의 곱셈군은 원소가 $Q - 1$개인 순환군이라서, $p \mid Q - 1$이면 위수가 $p$인 원소가 있습니다. $p \ne q$이면 페르마의 소정리에 의해 $Q = q^{p-1}$에서 $p \mid Q - 1$입니다. $p \ne q$라는 가정은 증명에서 이 페르마의 소정리를 쓰는 데에만 들어가고, $p = q$이면 결론이 성립하지 않습니다(반례).

## 증명

:::idea
원소가 $Q = q^{p-1}$개인 체 $F$를 만들고, 곱셈군의 생성원 $b$를 잡는다. 페르마의 소정리로 $Q - 1 = pt$가 되므로 $\zeta = b^t$의 위수는 $p$이다. (2)와 (3)은 위수와 정수배의 성질을 이 꼴로 옮긴 것이고, (4)는 표수가 $p$이면 프로베니우스 사상으로 $(\zeta - 1)^p = 0$이 되어 $\zeta = 1$이라는 것이다.
:::

:::hint
[[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]의 (2)는 원소가 (소수)$^n$개인 체를 줍니다. 그 항목의 $p$를 이 항목의 $q$로, $n$을 $p - 1$로 읽어 보세요.
:::

:::hint
위수가 $N$인 원소 $b$와 $N = t \cdot p$에 대하여 $b^t$의 위수는 무엇인가요? [[order-of-a-power|거듭제곱의 위수]]의 (4)를 보세요.
:::

:::proof
아래에서 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이다. "지수법칙의 ($k$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 ($k$)이다.

**(1)** $p$, $q$는 소수이므로 소수의 거듭제곱과 그 약수의 (2)에 의해 $p \ge 2$, $q \ge 2$이다. 따라서 (Z7)에 의해 $p - 1 \ge 1$이고, $p - 1$은 자연수이다.

[[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]의 (2)를, 그 항목의 소수 $p$를 $q$로, 자연수 $n$을 $p - 1$로 읽어 쓰면 다음을 얻는다. $Q = q^{p-1}$이라 하면 체 $F$(그 항목의 $E$)로서 $\operatorname{char} F = q$이고 원소가 $Q$개인 유한체인 것이 있다. 소수의 거듭제곱과 그 약수의 (2)에 의해 $q \le Q$이므로 (Z6)에 의해 $Q \ge 2$이고, (Z7)에 의해 $Q - 1 \ge 1$이다.

[[finite-multiplicative-subgroup-is-cyclic|체의 곱셈군의 유한 부분군은 순환군이다]]의 (4)에 의해 $F^{\times} = \langle b \rangle$이고 $\operatorname{ord}(b) = |F| - 1 = Q - 1$인 $b \in F^{\times}$가 있다.

$p \nmid q$이다. $p \mid q$이면 $p$는 양의 정수이므로 $q$의 양의 약수이고, $q$가 소수이므로 $p = 1$이거나 $p = q$이다. $p \ge 2$이므로 $p \ne 1$이고((L1)), 가정에 의해 $p \ne q$이므로 어긋난다. 따라서 [[fermats-little-theorem|페르마의 소정리]]의 (1)에 의해 $q^{p-1} \equiv 1 \pmod p$이다. 여기서 $q^{p-1}$은 합동의 계산의 거듭제곱이고, $p - 1 \ge 1$이므로 소수의 거듭제곱과 그 약수의 진술 첫머리에 의해 $Q$와 같다. 합동의 정의에 의해 $p \mid Q - 1$, 곧 $Q - 1 = pt$인 정수 $t$가 있다. $t \le 0$이면 $p > 0$이므로 (Z2)에 의해 $pt \le 0$이 되어 $Q - 1 \ge 1$에 어긋난다((Z6), (Z8), (L1)). 따라서 (Z5)에 의해 $t > 0$이고 (Z1)에 의해 $t$는 자연수이다.

$Q - 1 = t \cdot p$이고 $t \mid Q - 1$이므로, [[order-of-a-power|거듭제곱의 위수]]의 (4)를 $a = b$, $n = Q - 1$, $d = t$, $n' = p$에 쓰면 $\operatorname{ord}(b^t) = p$이다. $\zeta = b^t$라 하면 [[power-in-a-group|군의 거듭제곱]]의 (1)에 의해 $\zeta \in F^{\times}$이다. 이 $F$와 $\zeta$가 (1)의 것이다.

**(2)** (i) 군의 거듭제곱의 (1)에 의해 $\zeta^k$는 군 $F^{\times}$의 원소이다. [[field|가역원과 체]]의 (1)에 의해 $0$은 가역원이 아니므로 $\zeta^k \ne 0$이다.

(ii) [[laws-of-exponents|지수법칙]]의 (1)과 (2)이다.

(iii) [[order-of-an-element|원소의 위수]]의 (3)을 $n = \operatorname{ord}(\zeta) = p$에 쓰면 첫 문장이고, 같은 항목의 (2)를 쓰면 둘째 문장의 첫 부분이다. $p \mid 0$이고($0 = p \cdot 0$) $p \mid p$이므로($p = p \cdot 1$) $\zeta^0 = 1$, $\zeta^p = 1$이다. 군의 거듭제곱의 (1)에 의해 $\zeta = \zeta^1$이다. $\zeta^1 = 1$이면 $p \mid 1$이고, 소수의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $p \le 1$이 되어 $p \ge 2$에 어긋난다((L1)). 따라서 $\zeta \ne 1$이다.

**(3)** [[laws-of-exponents|지수법칙]]의 (6)을 덧셈군 $(F, +)$와 원소 $1$에 쓰면 $k \cdot 1 + l \cdot 1 = (k + l) \cdot 1$이고 $-(l \cdot 1) = (-l) \cdot 1$이다. 따라서
$$
\begin{aligned}
k \cdot 1 - l \cdot 1 &= k \cdot 1 + (-l) \cdot 1 \\
&= (k - l) \cdot 1
\end{aligned}
$$
이다. [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 $(k \cdot 1)(l \cdot 1) = (kl) \cdot 1$이다.

거듭제곱의 등식을 $j$에 대해 보인다. $j = 0$이면 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)에 의해 $(k \cdot 1)^0 = 1$이고, 소수의 거듭제곱과 그 약수의 진술 첫머리에 의해 $k^0 = 1$이며, [[ring|환]]의 정수배의 정의에 의해 $1 \cdot 1 = 1$이다. 따라서 $(k \cdot 1)^0 = (k^0) \cdot 1$이다. $j \ge 1$인 경우는 [[mathematical-induction|수학적 귀납법]]으로 보인다. $j = 1$이면 가환환의 유한 곱의 (6)의 (i)과 지수법칙의 (i)에 의해 $(k \cdot 1)^1 = k \cdot 1 = (k^1) \cdot 1$이다. 자연수 $j$에서 $(k \cdot 1)^j = (k^j) \cdot 1$이라 하면, 가환환의 유한 곱의 (6)의 (i), 귀납 가정, 위에서 본 곱의 등식, 지수법칙의 (i)에 의해
$$
\begin{aligned}
(k \cdot 1)^{j+1} &= (k \cdot 1)^j (k \cdot 1) \\
&= \bigl((k^j) \cdot 1\bigr)(k \cdot 1) \\
&= (k^j k) \cdot 1 = (k^{j+1}) \cdot 1
\end{aligned}
$$
이다.

$k \cdot 1 = l \cdot 1$이면 $(k - l) \cdot 1 = k \cdot 1 - l \cdot 1 = l \cdot 1 - l \cdot 1 = 0$이다. 거꾸로 $(k - l) \cdot 1 = 0$이면 첫 등식에 의해 $k \cdot 1 = \bigl((k - l) + l\bigr) \cdot 1 = (k - l) \cdot 1 + l \cdot 1 = 0 + l \cdot 1 = l \cdot 1$이다. 곧 $k \cdot 1 = l \cdot 1$인 것은 정확히 $(k - l) \cdot 1 = 0$일 때이고, [[characteristic-of-a-ring|환의 표수]]의 (1)에 의해 이것은 정확히 $\operatorname{char} F \mid k - l$일 때이다. $\operatorname{char} F = q$가 소수이면, 합동의 정의에 의해 $q \mid k - l$인 것은 정확히 $k \equiv l \pmod q$일 때이다. 마지막 문장은 $l = 0$으로 둔 것이다. 환의 정수배의 정의에 의해 $0 \cdot 1 = 0$이고 $k - 0 = k$이다.

**(4)** $\operatorname{char} F = p$라 하자. (2)의 (iii)에 의해 $\zeta^p = 1$이고, 진술 첫머리에 의해 이것은 체 $F$에서의 $p$제곱이다. [[frobenius-map|프로베니우스 사상]]의 (1)을 $n = 1$, 곧 $p^1 = p$(지수법칙의 (i))에 쓰면, 가환환의 유한 곱의 (6)의 (v)의 $1^p = 1$과 함께 $(\zeta - 1)^p = \zeta^p - 1^p = 1 - 1 = 0$이다. [[field|가역원과 체]]의 (3)에 의해 $F$는 정역이므로, 가환환의 유한 곱의 (7)에 의해 $\zeta - 1 = 0$, 곧 $\zeta = 1$이다. 이것은 (2)의 (iii)의 $\zeta \ne 1$에 어긋나므로 $\operatorname{char} F \ne p$이다.

$p \cdot 1 = 0$이라 하자. [[characteristic-of-a-ring|환의 표수]]의 (1)에 의해 $\operatorname{char} F \mid p$이다. 체는 정역이므로 환의 표수의 (3)에 의해 $\operatorname{char} F$는 $0$이거나 소수이다. $\operatorname{char} F = 0$이면 $0 \mid p$이므로 환의 표수의 진술 첫머리에 의해 $p = 0$이 되어 $p \ge 2$에 어긋난다. $\operatorname{char} F$가 소수이면 그것은 $p$의 양의 약수이고 $1$이 아니므로($\ge 2$), $p$가 소수라는 것에 의해 $p$와 같아 앞 문단에 어긋난다. 따라서 $p \cdot 1 \ne 0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 11에서 위수가 5인 원소]
($11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$이고 $4^2 > 11$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $11$은 소수이고, $5 = 2 \cdot 2 + 1$이고 $3^2 > 5$이므로 $5$도 소수입니다.) [[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)에 의해 $\mathbb{Z}_{11}$은 체이고, [[characteristic-of-a-ring|환의 표수]]의 (4)에 의해 표수가 $11$입니다. $\zeta = [3]$은 $[0]$이 아니므로 체의 정의에 의해 가역원입니다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (8)과 (10)의 (ii)에 의해 $\zeta^k = [3^k]$ ($k \ge 0$)이므로
$$
\begin{gathered}
\zeta = [3],\quad \zeta^2 = [9], \\
\zeta^3 = [27] = [5],\quad \zeta^4 = [81] = [4], \\
\zeta^5 = [243] = [1]
\end{gathered}
$$
입니다($243 = 22 \cdot 11 + 1$). [[order-of-an-element|원소의 위수]]의 (2)에 의해 $\operatorname{ord}(\zeta)$는 $5$의 양의 약수, 곧 $1$이나 $5$이고, [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $[3] \ne [1]$이므로 위수의 (1)에 의해 $\operatorname{ord}(\zeta) = 5$입니다.

(2)의 (iii)에 의해 $-1 \equiv 4 \pmod 5$이므로 $\zeta^{-1} = \zeta^4 = [4]$이고, 실제로 $[3][4] = [12] = [1]$입니다. (3)의 예로, $16 \equiv 5 \pmod{11}$이므로 $\mathbb{Z}_{11}$에서 $16 \cdot 1 = 5 \cdot 1$이고, [[power-in-a-group|군의 거듭제곱]]의 (7)에 의해 양쪽은 $[16] = [5]$입니다. 여기서는 $5 \mid 11 - 1$이어서 원소가 $11$개인 체로 충분했습니다. (1)의 증명이 만드는 체는 원소가 $11^4 = 14641$개입니다.
:::

:::counterexample[표수가 p인 체]
(1)에서 $p \ne q$를 빼면 결론이 성립하지 않습니다. (4)에 의해 표수가 소수 $p$인 체의 곱셈군에는 위수가 $p$인 원소가 없습니다. 예를 들어 표수가 $3$인 체 $\mathbb{Z}_3$([[characteristic-of-a-ring|환의 표수]]의 (4))에서 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (10)의 (ii)에 의해 $[2]^3 = [8] = [2] \ne [1]$이고 $[1]^3 = [1]$이지만 $\operatorname{ord}([1]) = 1$입니다.
:::

:::counterexample[ℤ₅에서 위수가 3인 원소]
원소가 $q$개인 체 $\mathbb{Z}_q$만으로는 모자랄 수 있습니다. $\mathbb{Z}_5$의 $0$이 아닌 원소는 $[1]$, $[2]$, $[3]$, $[4]$이고([[integers-modulo-n|법 n의 정수]]의 (1)), [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (10)의 (ii)에 의해 세제곱은
$$
\begin{gathered}
[1]^3 = [1],\quad [2]^3 = [8] = [3], \\
[3]^3 = [27] = [2],\quad [4]^3 = [64] = [4]
\end{gathered}
$$
입니다. 세제곱이 $[1]$인 것은 $[1]$뿐이고 [[order-of-an-element|원소의 위수]]의 (1)에 의해 $\operatorname{ord}([1]) = 1$이므로, $\mathbb{Z}_5^{\times}$에는 위수가 $3$인 원소가 없습니다. (1)은 이 경우 원소가 $5^2 = 25$개인 체를 줍니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_{13}$에서 위수가 $3$인 원소를 하나 찾아라.]
($13 = 2 \cdot 6 + 1 = 3 \cdot 4 + 1$이고 $4^2 > 13$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $13$은 소수입니다.) $[3]$이 그런 원소입니다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (10)의 (ii)에 의해 $[3]^3 = [27] = [1]$이므로($27 = 2 \cdot 13 + 1$) [[order-of-an-element|원소의 위수]]의 (2)에 의해 위수는 $3$의 양의 약수 $1$이나 $3$이고, $[3] \ne [1]$이므로 $3$입니다. $[9]^3 = [729] = [1]$이고($729 = 56 \cdot 13 + 1$) $[9] \ne [1]$이므로 같은 까닭으로 $[9]$도 위수가 $3$입니다.
:::

:::check[$\operatorname{ord}(\zeta) = 7$일 때 $\zeta^{23}\zeta^{-9}$는 무엇인가?]
($7 = 2 \cdot 3 + 1$이고 $3^2 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $7$은 소수입니다.) (2)의 (ii)에 의해 $\zeta^{23}\zeta^{-9} = \zeta^{14}$이고, $7 \mid 14$이므로 (2)의 (iii)에 의해 $\zeta^{14} = 1$입니다.
:::
