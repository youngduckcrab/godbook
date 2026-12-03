---
title: 정수의 분수체와 유리수체
title_en: The Field of Fractions of the Integers and the Rational Numbers
aliases: [Frac ℤ 와 ℚ, 유리수체는 정수의 분수체, rationals as the field of fractions of the integers]
kind: theorem
field: ring-theory
msc: ["13G05", "12E99"]
level: undergrad
summary: 정수에서 유리수체로 가는 포함 함수와 유리수체의 쌍은 ℤ 의 분수체 꼴의 쌍이다. 따라서 동치류 [(a, b)] 를 a/b 로 보내는 사상은 Frac ℤ 에서 ℚ 로 가는 환 동형사상이고, 유리수체는 정수를 모두 포함하는 ℝ 의 부분체 가운데 가장 작은 것이다.
requires: [rational-and-irrational-numbers, real-number-arithmetic, greatest-common-divisor, sqrt2-is-irrational, injective-surjective-bijective, ring, ring-examples, subring, integral-domain, field, ring-homomorphism, subfield, rational-numbers-field, field-of-fractions, universal-property-of-field-of-fractions]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.1절 Fields of Fractions, 첫머리 (p.225), Theorem 18.4 (p.227–228), Corollary 18.6 (p.228); 18.4절 Exercises, 연습문제 6, 9 (p.235), 연습문제 10, 11 (p.235–236)"
    checked: original
    note: "출처 18.1절 첫머리(p.225)는 'the rationals can be represented as formal quotients of two integers' 와 'it can be shown that the rationals are the smallest field that contains the integers' 라고 적고, 'For instance, 1/2 = 2/4 = 3/6' 의 예로 같은 유리수를 나타내는 여러 쌍을 들며, ℤ 에서 ℚ 를 만드는 방법을 정역 일반의 분수체로 옮긴다. 출처는 이 두 문장을 증명하지 않는다. 이 항목은 ℚ 를 실수 a/b 의 집합(유리수와 무리수)으로 두고, (1)은 그 집합이 ℤ 의 분수체 꼴의 쌍이라는 것으로, (2)는 Frac ℤ 와의 동형으로, (3)은 '가장 작은 체' 를 ℝ 의 부분체 안에서의 포함으로 진술한다. 출처 Corollary 18.6(p.228, 표수 0 인 체는 ℚ 와 동형인 부분체를 갖는다)과 연습문제 6(p.235)은 증명을 연습문제로 남기는 같은 방향의 진술이고, 이 항목의 (3)은 그 가운데 체가 ℝ 의 부분체이고 ℤ 를 포함하는 경우이다. 연습문제 10 (b)(p.236, 표수 0 인 체의 소부분체는 ℚ 와 동형)도 같은 방향이고, 연습문제 9(p.235, 가우스 정수 ℤ[i] 의 분수체가 Q(i) = {p + qi : p, q ∈ Q})는 이 항목의 (1), (2)와 같은 꼴의 물음을 ℤ[i] 에서, 연습문제 11 (c)(p.236)는 ℤ[√2] 에서 묻는다. 예시 'Frac ℤ 의 원소를 분수로' 는 출처 p.225 의 1/2 = 2/4 = 3/6 과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 Theorem 18.4 원문과 대조해 유일성·φ(1) = 1 이 출처에 없음을 확인."
added: 2026-12-03
---

:::statement
환 $\mathbb{Z}$, $\mathbb{R}$은 [[ring-examples|환의 예]]의 것이고, 유리수의 집합 $\mathbb{Q}$와 $a/b$는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이며, $\mathbb{Q}$는 [[rational-numbers-field|유리수체]]의 체이다. $\operatorname{Frac} \mathbb{Z}$, $[(a, b)]$, $\iota_{\mathbb{Z}}$는 [[field-of-fractions|분수체]]의 것이고($\mathbb{Z}$는 [[integral-domain|정역]]이다), 분수체 꼴의 쌍은 [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (4)의 뜻이다. $j : \mathbb{Z} \to \mathbb{Q}$는 모든 정수 $a$에서 $j(a) = a$인 포함 함수이다.

1. (분수체 꼴의 쌍) $j$는 단사인 [[ring-homomorphism|환 준동형]]이고, 모든 정수 $a$, $b$($b \ne 0$)에 대하여 체 $\mathbb{Q}$에서 $j(a)j(b)^{-1} = a/b$이다. $(\mathbb{Q}, j)$는 $\mathbb{Z}$의 분수체 꼴의 쌍이다.
2. (동형) 모든 정수 $a$, $b$($b \ne 0$)에서 $\psi([(a, b)]) = a/b$인 함수 $\psi : \operatorname{Frac} \mathbb{Z} \to \mathbb{Q}$가 정확히 하나 있고, $\psi$는 환 동형사상이며 모든 정수 $a$에서 $\psi(\iota_{\mathbb{Z}}(a)) = a$이다. 환 준동형 $\psi' : \operatorname{Frac} \mathbb{Z} \to \mathbb{Q}$로서 모든 정수 $a$에서 $\psi'(\iota_{\mathbb{Z}}(a)) = a$인 것은 $\psi$뿐이다. 특히 $\operatorname{Frac} \mathbb{Z} \cong \mathbb{Q}$이다.
3. (가장 작은 부분체) $K$가 체 $\mathbb{R}$의 [[subfield|부분체]]이고 $\mathbb{Z} \subseteq K$이면 $\mathbb{Q} \subseteq K$이다.
:::

:::english
The rings $\mathbb{Z}$ and $\mathbb{R}$ are as in the examples of rings, the set $\mathbb{Q}$ of rational numbers and $a/b$ are as in rational and irrational numbers, and $\mathbb{Q}$ is the field of the field of rational numbers. $\operatorname{Frac} \mathbb{Z}$, $[(a, b)]$ and $\iota_{\mathbb{Z}}$ are as in the field of fractions ($\mathbb{Z}$ is an integral domain), and pairs of fraction-field type are as in (4) of the universal property of the field of fractions. Let $j : \mathbb{Z} \to \mathbb{Q}$ be the inclusion, $j(a) = a$ for every integer $a$.

1. (Pair of fraction-field type) $j$ is an injective ring homomorphism, and for all integers $a$, $b$ with $b \ne 0$ we have $j(a)j(b)^{-1} = a/b$ in the field $\mathbb{Q}$. The pair $(\mathbb{Q}, j)$ is a pair of fraction-field type for $\mathbb{Z}$.
2. (Isomorphism) There is exactly one function $\psi : \operatorname{Frac} \mathbb{Z} \to \mathbb{Q}$ with $\psi([(a, b)]) = a/b$ for all integers $a$, $b$ with $b \ne 0$; it is a ring isomorphism, and $\psi(\iota_{\mathbb{Z}}(a)) = a$ for every integer $a$. The only ring homomorphism $\psi' : \operatorname{Frac} \mathbb{Z} \to \mathbb{Q}$ with $\psi'(\iota_{\mathbb{Z}}(a)) = a$ for every integer $a$ is $\psi$. In particular $\operatorname{Frac} \mathbb{Z} \cong \mathbb{Q}$.
3. (Smallest subfield) If $K$ is a subfield of the field $\mathbb{R}$ with $\mathbb{Z} \subseteq K$, then $\mathbb{Q} \subseteq K$.
:::

## 직관

분수체는 정수의 쌍을 "엇갈려 곱해 같으면 같은 것"으로 묶어 만든 체였습니다. 학교에서 배운 분수 $\tfrac{1}{2} = \tfrac{2}{4}$도 정확히 이 규칙($1 \cdot 4 = 2 \cdot 2$)으로 같다고 합니다. 이 정리는 두 가지가 같은 체라는 것을 확인합니다. 형식적으로 만든 $\operatorname{Frac} \mathbb{Z}$와 실수 가운데 $a/b$ 꼴인 수의 체 $\mathbb{Q}$ 사이에, 정수를 정수로 보내는 동형사상이 꼭 하나 있습니다.

분수체 꼴의 쌍이 되려면 두 가지가 필요합니다. 하나는 $\mathbb{Q}$의 모든 원소가 정수의 몫이라는 것인데, 이것은 유리수의 정의 그대로입니다. 다른 하나는 $\mathbb{Q}$ 안에서 계산한 몫 $j(a)j(b)^{-1}$이 실수의 몫 $a/b$와 같다는 것이고, 이것은 부분체에서 역원을 $\mathbb{R}$에서와 같이 계산한다는 데서 나옵니다. 아래의 반례처럼 $\mathbb{Q}$ 대신 $\mathbb{R}$을 놓으면 첫째가 깨집니다.

## 증명

:::idea
$\mathbb{Q}$의 모든 원소가 정수의 몫이라는 것은 유리수의 정의이므로 $(\mathbb{Q}, j)$는 분수체 꼴의 쌍이다. 나머지는 분수체의 보편 성질에 이 쌍과 $\mathbb{R}$로 가는 포함 함수를 넣은 것이다.
:::

:::hint
(3)에는 $\mathbb{Z}$에서 $\mathbb{R}$로 가는 포함 함수에 보편 성질의 (6)을 씁니다. 그때 $\psi(\operatorname{Frac} \mathbb{Z})$가 무엇인지 계산해 보세요.
:::

:::proof
**1.** [[rational-numbers-field|유리수체]]의 (1)에 의해 $\mathbb{Z}$는 체 $\mathbb{Q}$의 부분환이므로, [[ring-homomorphism|환 준동형]]의 (7)의 (ii)에 의해 포함 함수 $j$는 단사인 환 준동형이다. $\mathbb{Q}$는 $\mathbb{R}$의 부분체이므로([[rational-numbers-field|유리수체]]의 (1)), [[subfield|부분체]]의 (3)의 (i)에 의해 $0$이 아닌 $b \in \mathbb{Q}$의 체 $\mathbb{Q}$에서의 역원은 $\mathbb{R}$에서의 역원 $b^{-1}$이고, $\mathbb{Q}$에서의 곱은 실수의 곱이다. 따라서 정수 $a$, $b$($b \ne 0$)에 대하여 $\mathbb{Q}$에서 $j(a)j(b)^{-1} = ab^{-1} = a/b$이다([[real-number-arithmetic|실수의 계산 법칙]]의 $a/b = ab^{-1}$). [[rational-and-irrational-numbers|유리수와 무리수]]의 정의에 의해 $\mathbb{Q}$의 모든 원소는 정수 $a$, $b$($b \ne 0$)로 $a/b = j(a)j(b)^{-1}$이므로, $(\mathbb{Q}, j)$는 $\mathbb{Z}$의 분수체 꼴의 쌍이다.

**2.** [[universal-property-of-field-of-fractions|분수체의 보편 성질]]을 $D = \mathbb{Z}$, $E = \mathbb{Q}$, $\varphi = j$에 쓴다. 그 (2)에 의해 모든 정수 $a$, $b$($b \ne 0$)에서 $\psi([(a, b)]) = j(a)j(b)^{-1}$인 함수 $\psi$가 정확히 하나 있고, (1)에 의해 $j(a)j(b)^{-1} = a/b$이므로 이것이 진술의 $\psi$이다. 같은 (2)에 의해 $\psi(\iota_{\mathbb{Z}}(a)) = j(a) = a$이다. 위의 (1)과 보편 성질의 (4)에 의해 $\psi$는 환 동형사상이고, 보편 성질의 (3)에 의해 $\psi'$은 $\psi$와 같다. 환 동형사상 $\psi$가 있으므로 $\operatorname{Frac} \mathbb{Z} \cong \mathbb{Q}$이다.

**3.** [[subring|부분환]]의 (4)에 의해 $\mathbb{Z}$는 환 $\mathbb{R}$의 부분환이므로, 포함 함수 $k : \mathbb{Z} \to \mathbb{R}$은 단사인 환 준동형이다(환 준동형의 (7)의 (ii)). $\mathbb{R}$은 체이다([[field|가역원과 체]]의 (4)). 보편 성질을 $D = \mathbb{Z}$, $E = \mathbb{R}$, $\varphi = k$에 쓰고 그 (2)의 함수를 $\psi_{\mathbb{R}}$라 하면, 보편 성질의 (6)에 의해
$$
\begin{aligned}
&\psi_{\mathbb{R}}(\operatorname{Frac} \mathbb{Z}) \\
&\quad = \{ab^{-1} : a, b \in \mathbb{Z},\ b \ne 0\}
\end{aligned}
$$
이고 이것은 유리수의 정의에 의해 $\mathbb{Q}$이다. $K$가 $\mathbb{R}$의 부분체이고 $\mathbb{Z} = k(\mathbb{Z}) \subseteq K$이면 보편 성질의 (6)에 의해 $\mathbb{Q} = \psi_{\mathbb{R}}(\operatorname{Frac} \mathbb{Z}) \subseteq K$이다.
:::

## 예시와 반례

:::example[Frac ℤ 의 원소를 분수로]
$\psi([(6, -4)]) = 6/(-4) = -3/2$입니다. 같은 동치류의 다른 쌍 $(-3, 2)$로 계산해도($6 \cdot 2 = 12 = (-4)(-3)$이므로 $(6, -4) \sim (-3, 2)$) $\psi([(-3, 2)]) = -3/2$로 같습니다. [[rational-numbers-field|유리수체]]의 (2)의 (ii), (iii)을 $\psi$로 옮기면, $\operatorname{Frac} \mathbb{Z}$의 모든 원소는 $b \ge 1$이고 $\gcd(a, b) = 1$인 대표 $(a, b)$를 정확히 하나 갖습니다. $[(6, -4)]$의 그런 대표는 $(-3, 2)$입니다. 또 $\psi([(1, 2)] + [(1, 3)]) = \psi([(5, 6)]) = 5/6 = 1/2 + 1/3$입니다.
:::

:::counterexample[실수 전체와 포함 함수의 쌍]
$k : \mathbb{Z} \to \mathbb{R}$을 포함 함수라 하면 $k$는 단사인 환 준동형이고 $\mathbb{R}$은 체이지만, $(\mathbb{R}, k)$는 $\mathbb{Z}$의 분수체 꼴의 쌍이 아닙니다. $k(a)k(b)^{-1} = a/b$이므로 $\mathbb{R}$의 모든 원소가 이런 꼴이라면 모든 실수가 유리수일 텐데, [[sqrt2-is-irrational|√2는 무리수]]에 의해 $\sqrt{2}$는 유리수가 아닙니다. 이때 보편 성질의 (2)의 $\psi$는 단사인 환 준동형이지만 전사가 아니고, 그 상은 $\mathbb{Q}$입니다.
:::

## 확인 질문

:::check[ι_ℤ(2) 의 역원과 ι_ℤ(3) 의 역원의 합을 ψ 로 보내면?]
$5/6$입니다. [[field-of-fractions|분수체]]의 (4)의 (iv)에 의해 $\iota_{\mathbb{Z}}(2) = [(2, 1)]$의 역원은 $[(1, 2)]$, $\iota_{\mathbb{Z}}(3)$의 역원은 $[(1, 3)]$이고, 그 합은 $[(1 \cdot 3 + 2 \cdot 1,\ 2 \cdot 3)] = [(5, 6)]$입니다. $\psi([(5, 6)]) = 5/6$입니다.
:::

:::check[동치류 [(a, b)] 를 −a/b 로 보내는 함수는 환 준동형인가?]
아닙니다. 이 함수를 $\psi'$이라 하면 $[(a, b)] = [(c, d)]$일 때 $ad = bc$이므로 $-a/b = -c/d$이어서 함수로는 잘 정해지지만, $\psi'(1) = \psi'([(1, 1)]) = -1$이고 $\psi'(1 \cdot 1) = -1 \ne 1 = \psi'(1)\psi'(1)$이므로 곱을 보존하지 않습니다. (2)가 말하는 하나뿐인 환 준동형은 $\psi$이고, $\psi'$은 정수 $1$을 $-1$로 보내므로 (2)의 조건에도 맞지 않습니다.
:::
