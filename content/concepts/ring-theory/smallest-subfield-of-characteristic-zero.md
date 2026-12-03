---
title: 표수가 0 인 체의 가장 작은 부분체
title_en: The Smallest Subfield of a Field of Characteristic Zero
aliases: [표수 0 인 체는 유리수체를 품는다, 표수 0 인 체의 소부분체, smallest subfield of a field of characteristic zero]
kind: theorem
field: ring-theory
msc: ["12E99", "13G05"]
level: undergrad
summary: 표수가 0 인 체 F 에서 정수 k 를 k·1 로 보내는 사상은 단사인 환 준동형이고, 이것은 유리수체에서 F 로 가는 단사 환 준동형 θ(a/b) = (a·1)(b·1)⁻¹ 으로 정확히 한 가지로 늘어난다. 그 상 θ(ℚ) 는 유리수체와 동형이고 F 의 모든 부분체에 들어 있는 F 의 가장 작은 부분체이다.
requires: [function, injective-surjective-bijective, function-composition, inverse-function, divisibility, power-in-a-group, laws-of-exponents, rational-and-irrational-numbers, real-number-arithmetic, ring, ring-basic-properties, ring-examples, subring, integral-domain, field, ring-homomorphism, characteristic-of-a-ring, subfield, rational-numbers-field, integers-modulo-n, field-of-fractions, universal-property-of-field-of-fractions, rationals-as-field-of-fractions, order-of-a-finite-field]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.1절 Fields of Fractions, Corollary 18.6, Corollary 18.7 (p.228); 18.4절 Exercises, 연습문제 6 (p.235), 연습문제 10 (p.235–236); 16.2절, Theorem 16.19 (p.195)"
    checked: original
    note: "(3)은 출처 Corollary 18.6(p.228, 'Let F be a field of characteristic zero. Then F contains a subfield isomorphic to Q')을 F 의 가장 작은 부분체라는 데까지 넓힌 것이다. 출처는 Corollary 18.6 의 증명을 연습으로 남긴다('We will leave the proofs of the following corollaries of Theorem 18.4 as exercises', p.228). 18.4절 연습문제 6(p.235)이 Corollary 18.6 과 같은 물음이고, 연습문제 10(p.235–236)은 소체(prime field, 고유한 부분체가 없는 체)와 소부분체를 정의하고 (b)에서 표수 0 인 체의 소부분체가 ℚ 와 동형임을 보이라고 한다. 이 항목의 (3)은 그 (b)의 내용을 '모든 부분체에 들어 있는 부분체' 로 진술한 것이다. 확인 질문 '표수가 0 인 체 F 의 부분체 K 가 θ(ℚ) 보다 작을 수 있는가?'의 답(체 θ(ℚ) 의 부분체는 θ(ℚ) 자신뿐)은 θ(ℚ) 가 연습문제 10 의 뜻으로 소체(prime field)라는 것과 같은 내용이다. 이 항목은 출처의 '소부분체' 라는 이름을 쓰지 않는다. 표수는 환의 표수 항목의 뜻이고, 출처 Theorem 16.19(p.195)는 정역의 표수가 0 이거나 소수라는 것이다. 반례 '표수가 소수인 체 ℤ₅' 는 출처 Corollary 18.7(p.228, 표수 p 인 체는 ℤ_p 와 동형인 부분체를 갖는다)이 다루는 표수 p 의 경우와 같은 대상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ℤ₂ 위의 X² + X, 상에 드는 판정, 체의 분수체 (8)을 확인."
added: 2026-12-03
---

:::statement
$F$가 [[field|체]]이고 $\operatorname{char} F = 0$이라 하자. 표수 $\operatorname{char} F$는 [[characteristic-of-a-ring|환의 표수]]의 것이고, $0$, $1$, 곱, 정수배 $k \cdot a$는 [[ring|환]]의 표기이며, 역원 $x^{-1}$은 [[field|가역원과 체]]의 것이다. 유리수의 집합 $\mathbb{Q}$와 $a/b$는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고 $\mathbb{Q}$는 [[rational-numbers-field|유리수체]]의 체이며, 부분체는 [[subfield|부분체]]의 뜻이다.

1. (정수) 모든 정수 $k$에서 $\lambda(k) = k \cdot 1$인 함수 $\lambda : \mathbb{Z} \to F$는 단사인 [[ring-homomorphism|환 준동형]]이고 $\lambda(1) = 1$이다.
2. (유리수) 정수 $a$, $b$($b \ne 0$)가 무엇이든 $\theta(a/b) = (a \cdot 1)(b \cdot 1)^{-1}$인 함수 $\theta : \mathbb{Q} \to F$가 정확히 하나 있다. $\theta$는 단사인 환 준동형이고 $\theta(1) = 1$이며, 모든 정수 $k$에서 $\theta(k) = k \cdot 1$이다. 또 환 준동형 $\theta' : \mathbb{Q} \to F$가 $\theta'(1) = 1$이면 $\theta' = \theta$이다.
3. (가장 작은 부분체) $\theta(\mathbb{Q})$는 $F$의 부분체이고, $\theta$를 함수 $\theta : \mathbb{Q} \to \theta(\mathbb{Q})$로 선언한 것은 환 동형사상이다. 따라서 $\theta(\mathbb{Q}) \cong \mathbb{Q}$이다. $K$가 $F$의 부분체이면 $\theta(\mathbb{Q}) \subseteq K$이다.
:::

:::english
Let $F$ be a field with $\operatorname{char} F = 0$. The characteristic $\operatorname{char} F$ is as in the characteristic of a ring; $0$, $1$, products and integer multiples $k \cdot a$ follow the notation of rings, and inverses $x^{-1}$ are as in units and fields. The set $\mathbb{Q}$ of rational numbers and $a/b$ are as in rational and irrational numbers, $\mathbb{Q}$ is the field of the field of rational numbers, and subfields are as in subfields.

1. (Integers) The function $\lambda : \mathbb{Z} \to F$ with $\lambda(k) = k \cdot 1$ for every integer $k$ is an injective ring homomorphism, and $\lambda(1) = 1$.
2. (Rationals) There is exactly one function $\theta : \mathbb{Q} \to F$ with $\theta(a/b) = (a \cdot 1)(b \cdot 1)^{-1}$ for all integers $a$, $b$ with $b \ne 0$. It is an injective ring homomorphism, $\theta(1) = 1$, and $\theta(k) = k \cdot 1$ for every integer $k$. Moreover, if $\theta' : \mathbb{Q} \to F$ is a ring homomorphism with $\theta'(1) = 1$, then $\theta' = \theta$.
3. (Smallest subfield) $\theta(\mathbb{Q})$ is a subfield of $F$, and $\theta$ regarded as a function $\theta : \mathbb{Q} \to \theta(\mathbb{Q})$ is a ring isomorphism. Hence $\theta(\mathbb{Q}) \cong \mathbb{Q}$. If $K$ is a subfield of $F$, then $\theta(\mathbb{Q}) \subseteq K$.
:::

## 직관

체에는 $1$이 있으므로 $1 + 1$, $1 + 1 + 1$처럼 $1$을 거듭 더한 원소와 그 덧셈의 역원, 곧 정수배 $k \cdot 1$이 있습니다. 표수가 $0$이라는 것은 이 정수배가 $k \ne 0$이면 결코 $0$이 되지 않는다는 뜻이고, 그래서 $F$ 안에 정수의 복사본 $\lambda(\mathbb{Z})$가 있습니다. 체에서는 $0$이 아닌 원소로 나눌 수 있으므로 정수의 복사본끼리의 몫, 곧 유리수의 복사본도 생깁니다. [[universal-property-of-field-of-fractions|분수체의 보편 성질]]이 이 생각을 정확하게 만들어 줍니다.

$\lambda(\mathbb{Z})$ 자체는 부분체가 아닙니다. 아래의 반례처럼 $\lambda(2)$의 역원이 $\lambda(\mathbb{Z})$ 밖에 있습니다. 부분체가 되려면 몫까지 넣어야 하고, 몫까지 넣은 것이 $\theta(\mathbb{Q})$입니다. 모든 부분체는 $1$을 포함하고 뺄셈, 곱셈, $0$이 아닌 원소의 역원에 닫혀 있으므로 $\theta(\mathbb{Q})$를 통째로 포함합니다.

## 증명

:::idea
$\lambda$의 핵이 $\{0\}$이라는 것이 표수 $0$의 뜻이다. $(\mathbb{Q}, \text{포함 함수})$가 정수의 분수체 꼴의 쌍이므로 보편 성질이 $\lambda$를 $\mathbb{Q}$ 위로 늘여 준다. 가장 작다는 것은 보편 성질의 (6)이다.
:::

:::hint
(2)의 마지막 문장은 환 준동형이 정수배를 정수배로 보낸다는 것에서 나옵니다. $\theta'(k) = \theta'(k \cdot 1)$을 계산해 보세요.
:::

:::proof
**1.** $\lambda$는 $\mathbb{Z}$에서 $F$로의 함수이다. 정수 $k$, $l$에 대하여 [[laws-of-exponents|지수법칙]]의 (6)에 의해 $\lambda(k + l) = (k + l) \cdot 1 = k \cdot 1 + l \cdot 1$이고, [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 $\lambda(kl) = (kl) \cdot 1 = (k \cdot 1)(l \cdot 1)$이다. 따라서 $\lambda$는 환 준동형이다. $\lambda(1) = 1 \cdot 1 = 1$이다. 표수의 (1)에 의해 $\lambda(k) = k \cdot 1 = 0$인 것은 정확히 $0 \mid k$일 때, 곧 $k = 0$일 때이다([[divisibility|나누어떨어짐]]). 따라서 $\operatorname{Ker} \lambda = \{0\}$이고 [[ring-homomorphism|환 준동형]]의 (2)에 의해 $\lambda$는 단사이다.

**2.** $\operatorname{Frac} \mathbb{Z}$, $[(a, b)]$, $\iota_{\mathbb{Z}}$는 [[field-of-fractions|분수체]]의 것이다. [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (2)를 $D = \mathbb{Z}$, $E = F$, $\varphi = \lambda$에 써서 얻은 단사인 환 준동형을 $\psi_F : \operatorname{Frac} \mathbb{Z} \to F$라 하면 $\psi_F([(a, b)]) = (a \cdot 1)(b \cdot 1)^{-1}$이고 $\psi_F(1) = 1$이다. [[rationals-as-field-of-fractions|정수의 분수체와 유리수체]]의 (2)의 환 동형사상을 $\psi : \operatorname{Frac} \mathbb{Z} \to \mathbb{Q}$라 하자. $\psi([(a, b)]) = a/b$이다. 환 준동형의 (6)의 (iii)에 의해 [[inverse-function|역함수]] $\psi^{-1} : \mathbb{Q} \to \operatorname{Frac} \mathbb{Z}$는 환 동형사상이고, 같은 항목의 (6)의 (i)에 의해 [[function-composition|합성]] $\theta = \psi_F \circ \psi^{-1}$은 환 준동형이다. $\theta(x) = 0$이면 $\psi_F(\psi^{-1}(x)) = 0 = \psi_F(0)$이고 $\psi_F$가 단사이므로 $\psi^{-1}(x) = 0$, 곧 $x = \psi(0) = 0$이다(환 준동형의 (1)). 따라서 $\operatorname{Ker} \theta = \{0\}$이고 환 준동형의 (2)에 의해 $\theta$는 단사이다. 정수 $a$, $b$($b \ne 0$)에 대하여 $\psi^{-1}(a/b) = [(a, b)]$이므로 $\theta(a/b) = \psi_F([(a, b)]) = (a \cdot 1)(b \cdot 1)^{-1}$이다. $\mathbb{Q}$의 모든 원소가 이런 $a/b$이므로([[rational-and-irrational-numbers|유리수와 무리수]]의 정의) 이 식을 만족하는 함수는 $\theta$ 하나뿐이다. $\theta(1) = \psi_F(\psi^{-1}(1)) = \psi_F(1) = 1$이다($\psi$의 $\psi(1) = 1$은 보편 성질의 (2)). 정수 $k$에서 $k = k/1$이므로 $\theta(k) = (k \cdot 1)(1 \cdot 1)^{-1} = k \cdot 1$이다.

$\theta' : \mathbb{Q} \to F$가 환 준동형이고 $\theta'(1) = 1$이라 하자. 정수 $k$에 대하여 유리수체의 (5)에 의해 $\mathbb{Q}$에서 $k \cdot 1 = k$이므로, 환 준동형의 (1)에 의해 $\theta'(k) = \theta'(k \cdot 1) = k \cdot \theta'(1) = k \cdot 1$이다. 따라서 $\theta' \circ \psi : \operatorname{Frac} \mathbb{Z} \to F$는 환 준동형이고(환 준동형의 (6)의 (i)), 모든 정수 $k$에서 $(\theta' \circ \psi)(\iota_{\mathbb{Z}}(k)) = \theta'(k) = k \cdot 1 = \lambda(k)$이다(정수의 분수체와 유리수체의 (2)의 $\psi(\iota_{\mathbb{Z}}(k)) = k$). 보편 성질의 (3)에 의해 $\theta' \circ \psi = \psi_F$이고, 오른쪽에 $\psi^{-1}$을 합성하면 $\theta' = \psi_F \circ \psi^{-1} = \theta$이다.

**3.** $\psi^{-1}$은 전사이므로 $\theta(\mathbb{Q}) = \psi_F(\psi^{-1}(\mathbb{Q})) = \psi_F(\operatorname{Frac} \mathbb{Z})$이다. 보편 성질의 (6)에 의해 이것은 $F$의 부분체이다. 함수 $\theta : \mathbb{Q} \to \theta(\mathbb{Q})$는 환 준동형의 (3)의 (iii)에 의해 환 준동형이고, 단사이며 전사이므로 환 동형사상이다. 따라서 $\theta(\mathbb{Q}) \cong \mathbb{Q}$이다.

$K$가 $F$의 부분체라 하자. 부분체의 (3)의 (iii)에 의해 포함 함수 $\iota : K \to F$는 $1$을 $1$로 보내는 환 준동형이므로, 정수 $k$와 체 $K$에서의 정수배 $k \cdot 1$에 대하여 환 준동형의 (1)에 의해 $\iota(k \cdot 1) = k \cdot \iota(1) = k \cdot 1$이다. 곧 $F$의 원소 $k \cdot 1$은 $K$에 속하고, $\lambda(\mathbb{Z}) \subseteq K$이다. 보편 성질의 (6)에 의해 $\theta(\mathbb{Q}) = \psi_F(\operatorname{Frac} \mathbb{Z}) \subseteq K$이다.
:::

## 예시와 반례

:::example[실수체에서 θ 는 포함 함수이다]
[[characteristic-of-a-ring|환의 표수]]의 (4)에 의해 $\operatorname{char} \mathbb{R} = 0$이고, [[field|가역원과 체]]의 (4)에 의해 $\mathbb{R}$은 체입니다. $F = \mathbb{R}$이면 정수 $k$에서 $\mathbb{R}$의 정수배 $k \cdot 1$은 실수 $k$입니다. [[rational-numbers-field|유리수체]]의 (5)에 의해 $\mathbb{Q}$에서 $k \cdot 1 = k$이고, [[subfield|부분체]]의 (3)의 (iii)의 포함 함수가 $1$을 $1$로 보내는 환 준동형이므로 [[ring-homomorphism|환 준동형]]의 (1)에 의해 $\mathbb{R}$에서도 $k \cdot 1 = k$이기 때문입니다. 따라서 $\theta(a/b) = ab^{-1} = a/b$입니다. 곧 $\theta$는 $\mathbb{Q}$에서 $\mathbb{R}$로 가는 포함 함수이고 $\theta(\mathbb{Q}) = \mathbb{Q}$입니다. (3)은 이때 [[rationals-as-field-of-fractions|정수의 분수체와 유리수체]]의 (3)과 같은 말입니다. 예컨대 $\theta(3/4) = 3 \cdot 4^{-1} = 3/4$입니다.
:::

:::counterexample[정수배 전체는 부분체가 아니다]
$\operatorname{char} F = 0$이면 $\lambda(\mathbb{Z}) = \{k \cdot 1 : k \in \mathbb{Z}\}$는 $F$의 부분체가 아닙니다. $\lambda(2) = 2 \cdot 1$은 $\lambda$가 단사이므로 $0$이 아니고, 그 역원이 $\lambda(\mathbb{Z})$에 있다면 $(2 \cdot 1)^{-1} = k \cdot 1$인 정수 $k$가 있습니다. (2)에 의해 $\theta(1/2) = (1 \cdot 1)(2 \cdot 1)^{-1} = (2 \cdot 1)^{-1} = k \cdot 1 = \theta(k)$이고, $\theta$가 단사이므로 $1/2 = k$가 되어야 하는데 $0 < 1/2 < 1$이므로 $1/2$는 정수가 아닙니다. 그래서 표수가 소수 $p$인 체에서 정수배 전체로 정의하는 [[order-of-a-finite-field|유한체의 원소의 개수]]의 소체 $\mathbb{P}_F$는 표수 $0$에서 같은 식으로 정하면 부분체가 되지 않습니다.
:::

:::counterexample[표수가 소수인 체 ℤ₅]
[[characteristic-of-a-ring|환의 표수]]의 (4)에 의해 $\operatorname{char} \mathbb{Z}_5 = 5$입니다. 이때 $\lambda(5) = 5 \cdot [1] = [5] = [0] = \lambda(0)$이므로([[integers-modulo-n|법 n의 정수]]) $\lambda$는 단사가 아니고, 환 준동형 $\theta' : \mathbb{Q} \to \mathbb{Z}_5$로서 $\theta'(1) = [1]$인 것은 없습니다. 있다면 (2)의 증명처럼 환 준동형의 (1)에 의해 $\theta'(5) = \theta'(5 \cdot 1) = 5 \cdot [1] = [5] = [0]$인데, $5 \cdot 5^{-1} = 1$이므로 $[1] = \theta'(1) = \theta'(5)\theta'(5^{-1}) = [0]\,\theta'(5^{-1}) = [0]$이 되어 어긋납니다.
:::

## 확인 질문

:::check[표수가 0 인 체 F 에서 θ(1/2) + θ(1/2) 는?]
$1$입니다. $\theta$는 환 준동형이므로 $\theta(1/2) + \theta(1/2) = \theta(1/2 + 1/2) = \theta(1) = 1$입니다. (2)의 식으로 쓰면 $(2 \cdot 1)^{-1} + (2 \cdot 1)^{-1} = 1$이고, 이것은 $F$에서 $1 + 1$의 역원을 두 번 더하면 $1$이라는 뜻입니다.
:::

:::check[표수가 0 인 체 F 의 부분체 K 가 θ(ℚ) 보다 작을 수 있는가?]
작을 수 없습니다. (3)에 의해 $F$의 모든 부분체 $K$는 $\theta(\mathbb{Q}) \subseteq K$를 만족합니다. 특히 $K \subseteq \theta(\mathbb{Q})$이기도 하면 $K = \theta(\mathbb{Q})$입니다. 그래서 체 $\theta(\mathbb{Q})$의 부분체는 $\theta(\mathbb{Q})$ 자신뿐입니다([[subfield|부분체]]의 (5)의 (i)).
:::
