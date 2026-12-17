---
title: 두 원소를 하나로
title_en: Two Elements by One
aliases: [두 원소의 원시원, 원시원 정리의 두 원소 경우, "F(α, β) = F(α + cβ)", primitive element for two elements, two generators by one]
kind: theorem
field: field-theory
msc: ["12F05"]
level: undergrad
summary: "표수 0 인 체 F 위에서 대수적인 두 원소 α, β 에 대하여, 서로 다른 두 정수 c, c′ 에서 F(α + c·β) 와 F(α + c′·β) 가 같으면 그 체는 F(α, β) 이다. F 와 F(α, β) 사이의 체가 N 개뿐이면 비둘기집 원리로 1 이상 N + 1 이하의 그런 c 가 있고, 그 가운데 가장 작은 자연수 c 에서 α + c·β 는 F(α, β) 의 원시원이다."
proof: full
requires: [set, power-set, function, injective-surjective-bijective, finite-set, pigeonhole-principle, well-ordering-principle, divisibility, group, subgroup, power-in-a-group, laws-of-exponents, ring, subring, field, characteristic-of-a-ring, polynomial-ring, evaluation-homomorphism, subfield, rational-numbers-field, square-root-exists, real-number-arithmetic, extension-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, tower-law, finite-extension-is-algebraic, field-extension-examples, primitive-element]
sources:
  - ref: judson-abstract-algebra
    loc: "23.1절 Field Automorphisms, Theorem 23.13 과 그 증명 (p.297); 21.1절 Extension Fields, Example 21.20 (p.266); 21.5절 연습문제 22 (p.277)"
    checked: original
    note: "출처 Theorem 23.13(p.297)의 증명은 F(α, β) 의 경우를 먼저 보이고 'The general case easily follows when we use mathematical induction' 이라 한다. 출처는 α, β 의 최소다항식이 함께 분해되는 체 K 를 두고, F 가 무한체이므로 모든 i 와 j ≠ 1 에서 a ≠ (α_i − α)/(β − β_j) 인 a ∈ F 를 'we can find an a in F' 로 고른 뒤, h(x) = f(γ − ax) 와 g(x) 의 공통근이 β 하나라는 것으로 β ∈ F(γ) 를 얻는다. 이 항목은 그 길 대신 (2)와 (3)의 비둘기집 길로 하고, a 를 고르는 대신 (4)에서 가장 작은 자연수를 잡는다. 마지막 단계 'So β ∈ F(γ) and α = γ − aβ is in F(γ). Hence, F(α, β) = F(γ)' 는 (2)의 증명의 마지막 단계와 같다. 예시 '$\\sqrt{2}$와 $\\sqrt{5}$에서 가장 작은 $c$는 $1$' 은 출처 Example 21.20(p.266)의 Q(√3, √5) = Q(√3 + √5) 와 21.5절 연습문제 22(p.277)의 Q(√3, √7) = Q(√3 + √7) 와 같은 발상이다. 반례 '$\\sqrt{2}$와 $-\\sqrt{2}$에서 $c = 1$은 실패한다'의 c = 1 은 출처 증명이 피하는 값 (α_i − α)/(β − β_j) 에 α = √2, β = −√2, α_i = −√2, β_j = √2 를 넣은 값 1 과 같다."
  - ref: mathlib4-cyclotomic
    loc: "Mathlib/FieldTheory/PrimitiveElement.lean:170–192 (primitive_element_inf_aux_of_finite_intermediateField), :81 (primitive_element_inf_aux_exists_c), :99 (primitive_element_inf_aux)"
    checked: original
    note: "(2)와 (3)의 길은 출처 :170–192 의 증명이다. 출처는 F 가 무한체이고 중간체가 유한 개일 때 x ∈ F 에 F⟮α + x • β⟯ 를 대응시키는 함수에 Finite.exists_ne_map_eq_of_infinite 를 써서 x ≠ y 이고 F⟮α + x • β⟯ = F⟮α + y • β⟯ 인 x, y 를 얻고, (α + x • β) − (α + y • β) = (x − y) • β 에 (x − y)⁻¹ 을 곱해 β 를 얻은 뒤 α 를 얻는다. 이 항목은 x 를 정수배 k·1 (1 ≤ k ≤ N + 1)로 좁혀 유한집합 위의 비둘기집 원리를 쓰고, 그래서 F 가 무한체라는 가정 대신 표수 0 을 쓴다. 출처 :81 과 :99 는 Judson 의 길(피해야 할 값이 유한 개)을 따른다."
  - ref: stacks-project-fields
    loc: "Primitive elements 절, Lemma 030N 의 증명, fields.tex:2328–2334"
    checked: original
    note: "출처는 F 가 무한체이고 진부분 중간체가 K_1, …, K_N 뿐일 때 모든 K_i 밖의 α 를 잡으면 원시원이라 하고, 그런 α 가 있다는 것은 'a vector space can never be equal to a finite union of proper subvector spaces; details omitted' 로 넘긴다(2332–2333). 이 항목은 그 길이 아니라 두 원소씩 (3)의 비둘기집 원리로 한다."
  - ref: macdonald-modern-algebra
    loc: "Field Extensions 장, Field Extension Basics 절의 Simple and Generated Extensions 소절: Example(exe-qsqrt2sqrt3), source/main.ptx:19282–19304"
    checked: original
    note: "출처 exe-qsqrt2sqrt3 은 Q(√2, √3) = Q(√2 + √3) 를 √2 + √3 의 거듭제곱으로 √2 와 √3 을 나타내어 보인다. 예시 '$\\sqrt{2}$와 $\\sqrt{5}$에서 가장 작은 $c$는 $1$' 은 같은 발상이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(비둘기집 논법과 개수 상한, 원시원 예의 c_k 와 최소다항식 재계산)"
updated: 2026-12-16
---

:::statement
[[field|체]]는 [[field|가역원과 체]]의 뜻이고, 정수배 $n \cdot a$는 [[ring|환]]의 것이며, 부분체, 확대체, 유한 확대, 차수 $[E : F]$는 [[subfield|부분체]]와 [[extension-field|확대체]]의 것이다. 표수 $\operatorname{char} F$는 [[characteristic-of-a-ring|환의 표수]]의 것이고, 대수적은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이다. 원소 하나를 붙인 체 $F(\gamma)$와 단순 확대는 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)의 것이고, 두 원소를 붙인 체 $F(\alpha, \beta)$는 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)의 것이며, 원시원은 [[primitive-element|원시원]]의 것이다. 유한집합과 "원소를 $n$개 갖는다"는 [[finite-set|유한집합]]의 것이고, 자연수 전체의 집합은 $\mathbb{N} = \{1, 2, 3, \dots\}$이다.

**설정.** $E$가 체이고 $F$가 $E$의 부분체이며 $\operatorname{char} F = 0$이라 하자. $\alpha, \beta \in E$가 $F$ 위에서 대수적이라 하자. $E$의 부분체 $K$ 가운데 $F \subseteq K \subseteq F(\alpha, \beta)$인 것 전체의 집합을 이 항목에서 $\mathcal{S}$로 쓴다.

1. (사이의 체) 모든 정수 $c$에서 $\alpha + c \cdot \beta \in F(\alpha, \beta)$이고, $\alpha + c \cdot \beta$는 $F$ 위에서 대수적이며 $F \subseteq F(\alpha + c \cdot \beta) \subseteq F(\alpha, \beta)$이다. 곧 $F(\alpha + c \cdot \beta) \in \mathcal{S}$이다.
2. (같은 체가 되는 두 정수) $c$와 $c'$이 서로 다른 정수이고 $F(\alpha + c \cdot \beta) = F(\alpha + c' \cdot \beta)$이면
   $$
   F(\alpha + c \cdot \beta) = F(\alpha, \beta)
   $$
   이다.
3. (비둘기집) $\mathcal{S}$가 유한집합이고 원소를 $N$개 가지면, $1 \le k \le N + 1$이고 $F(\alpha + k \cdot \beta) = F(\alpha, \beta)$인 정수 $k$가 있다.
4. (가장 작은 자연수) $C = \{c \in \mathbb{N} : F(\alpha + c \cdot \beta) = F(\alpha, \beta)\}$로 두자. $C \ne \emptyset$이면 $C$의 최소 원소 $c_0$이 있고, $\alpha + c_0 \cdot \beta$는 체 $F(\alpha, \beta)$의 $F$ 위의 원시원이다. 특히 $F(\alpha, \beta)$는 $F$의 단순 확대이다. (3)의 가정 아래에서는 $C \ne \emptyset$이고 $c_0 \le N + 1$이다.
:::

:::english
Fields are as in "Units and Fields", integer multiples $n \cdot a$ are as in the entry on rings, and subfields, extension fields, finite extensions and the degree $[E : F]$ are as in the entries on subfields and extension fields. The characteristic $\operatorname{char} F$ is as in the entry on the characteristic of a ring, and algebraic elements are as in the entry on algebraic elements and minimal polynomials. The field $F(\gamma)$ obtained by adjoining one element and simple extensions are as in (1) of the entry on simple algebraic extensions, the field $F(\alpha, \beta)$ obtained by adjoining two elements is as in (1) of the entry on finite and algebraic extensions, and primitive elements are as in the entry on primitive elements. Finite sets and "has $n$ elements" are as in the entry on finite sets, and the set of natural numbers is $\mathbb{N} = \{1, 2, 3, \dots\}$.

**Setting.** Let $E$ be a field and $F$ a subfield of $E$ with $\operatorname{char} F = 0$. Let $\alpha, \beta \in E$ be algebraic over $F$. In this entry we write $\mathcal{S}$ for the set of all subfields $K$ of $E$ with $F \subseteq K \subseteq F(\alpha, \beta)$.

1. (Fields in between) For every integer $c$ we have $\alpha + c \cdot \beta \in F(\alpha, \beta)$, the element $\alpha + c \cdot \beta$ is algebraic over $F$, and $F \subseteq F(\alpha + c \cdot \beta) \subseteq F(\alpha, \beta)$. That is, $F(\alpha + c \cdot \beta) \in \mathcal{S}$.
2. (Two integers giving the same field) If $c$ and $c'$ are distinct integers and $F(\alpha + c \cdot \beta) = F(\alpha + c' \cdot \beta)$, then
   $$
   F(\alpha + c \cdot \beta) = F(\alpha, \beta).
   $$
3. (Pigeonholes) If $\mathcal{S}$ is a finite set with $N$ elements, then there is an integer $k$ with $1 \le k \le N + 1$ and $F(\alpha + k \cdot \beta) = F(\alpha, \beta)$.
4. (The least natural number) Let $C = \{c \in \mathbb{N} : F(\alpha + c \cdot \beta) = F(\alpha, \beta)\}$. If $C \ne \emptyset$, then $C$ has a least element $c_0$, and $\alpha + c_0 \cdot \beta$ is a primitive element of the field $F(\alpha, \beta)$ over $F$. In particular, $F(\alpha, \beta)$ is a simple extension of $F$. Under the hypothesis of (3), $C \ne \emptyset$ and $c_0 \le N + 1$.
:::

## 직관

원소 둘 $\alpha$, $\beta$를 붙인 체를 원소 하나로 만들고 싶습니다. 가장 먼저 떠오르는 후보는 둘을 섞은 $\alpha + c \cdot \beta$입니다. $c$를 $1, 2, 3, \dots$으로 바꾸어 가면 체 $F(\alpha + c \cdot \beta)$가 하나씩 생기는데, 이 체들은 모두 $F$와 $F(\alpha, \beta)$ 사이에 있습니다((1)).

핵심은 (2)입니다. 두 후보가 같은 체 $K$를 만들면 그 체 안에서 두 후보의 차 $(c' - c) \cdot \beta$를 계산할 수 있고, 표수가 $0$이므로 $(c' - c) \cdot 1$로 나누어 $\beta$를 꺼낼 수 있습니다. 그러면 $\alpha$도 $K$에 들어오므로 $K$는 $F(\alpha, \beta)$ 전체입니다. 표수 $0$은 이 나눗셈 한 번에만 쓰입니다. 가정이 쓰이는 곳은 증명의 $d = (c' - c) \cdot 1 \ne 0$입니다.

사이의 체가 $N$개뿐이면, 후보 $N + 1$개 $c = 1, \dots, N + 1$은 체를 $N + 1$번 만드는데 담을 곳은 $N$개이므로 두 후보가 같은 체에 떨어집니다. 비둘기집 원리입니다. 그래서 성공하는 $c$가 있고, 그 가운데 가장 작은 자연수를 잡으면 어떤 것을 "고를" 필요가 없습니다((4)). 사이의 체가 유한 개라는 가정은 앞 항목 [[finitely-many-intermediate-fields|분해체의 중간체는 유한 개]]가 분해체 안에서 줍니다.

## 증명

:::idea
(1)은 대수적인 원소 전체가 부분체라는 것과 붙인 체의 최소성이다. (2)는 두 후보의 차에서 $\beta$를 꺼내는 것이고, (3)은 $k$에 $F(\alpha + k \cdot \beta)$를 대응시키는 함수에 비둘기집 원리를 쓰는 것이며, (4)는 정렬 원리이다.
:::

:::proof
먼저 표수를 확인한다. $F$는 $E$의 부분체이므로 $1 \in F$인 $E$의 [[subring|부분환]]이고, [[characteristic-of-a-ring|환의 표수]]의 (5)의 (iii)에 의해 $\operatorname{char} E = \operatorname{char} F = 0$이다. 또 $E$의 부분체는 부분환이므로 부분환의 (1)에 의해 덧셈군 $(E, +)$의 [[subgroup|부분군]]이고, [[power-in-a-group|군의 거듭제곱]]의 (5)를 덧셈군에 쓰면 $E$의 부분체 $K$와 $a \in K$와 모든 정수 $n$에서 $n \cdot a \in K$이다.

**1.** [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (6)에 의해 $E$의 원소 가운데 $F$ 위에서 대수적인 것 전체의 집합 $A$는 $F$를 포함하는 $E$의 부분체이다. $\alpha, \beta \in A$이므로 위 사실에 의해 $c \cdot \beta \in A$이고 $\alpha + c \cdot \beta \in A$이다. 곧 $\alpha + c \cdot \beta$는 $F$ 위에서 대수적이다.

같은 항목의 (1)의 (ii)에 의해 $F(\alpha, \beta)$는 $F$를 포함하고 $\alpha$, $\beta$를 원소로 갖는 $E$의 부분체이므로, 위 사실에 의해 $\alpha + c \cdot \beta \in F(\alpha, \beta)$이다. [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $F(\alpha + c \cdot \beta)$는 $F$와 $\alpha + c \cdot \beta$를 포함하는 $E$의 부분체 가운데 가장 작은 것이므로 $F \subseteq F(\alpha + c \cdot \beta) \subseteq F(\alpha, \beta)$이다. 따라서 $F(\alpha + c \cdot \beta) \in \mathcal{S}$이다.

**2.** $\gamma = \alpha + c \cdot \beta$, $\gamma' = \alpha + c' \cdot \beta$, $K = F(\gamma)$로 두자. 가정에 의해 $K = F(\gamma')$이므로 $\gamma, \gamma' \in K$이다. [[laws-of-exponents|지수법칙]]의 (6)에 의해
$$
\gamma' - \gamma = c' \cdot \beta - c \cdot \beta = (c' - c) \cdot \beta
$$
이고, 환의 표수의 (1)에 의해 $(c' - c) \cdot \beta = d\beta$이다. 여기서 $d = (c' - c) \cdot 1$이다.

$d \in K$이다(위 사실, $1 \in K$). $d \ne 0$이다. $d = 0$이면 환의 표수의 (1)에 의해 $\operatorname{char} E = 0$이 $c' - c$를 나누고, [[divisibility|나누어떨어짐]]의 정의에 의해 $c' - c = 0 \cdot m = 0$인 정수 $m$이 있게 되어 $c \ne c'$과 어긋난다.

$K$는 부분체이므로 [[subfield|부분체]]의 (1)에 의해 $d^{-1} \in K$이고 $\beta = d^{-1}(\gamma' - \gamma) \in K$이다. 위 사실에 의해 $c \cdot \beta \in K$이므로 $\alpha = \gamma - c \cdot \beta \in K$이다. 따라서 $K$는 $F$를 포함하고 $\alpha$, $\beta$를 원소로 갖는 $E$의 부분체이고, 유한 확대와 대수적 확대의 (1)의 (ii)에 의해 $F(\alpha, \beta) \subseteq K$이다. (1)에 의해 $K \subseteq F(\alpha, \beta)$이므로 $K = F(\alpha, \beta)$이다.

**3.** (1)에 의해 각 $k \in \{1, \dots, N + 1\}$에 $F(\alpha + k \cdot \beta)$를 대응시키는 함수 $h : \{1, \dots, N + 1\} \to \mathcal{S}$가 있다. [[finite-set|유한집합]]의 (F2)에 의해 $\{1, \dots, N + 1\}$은 원소를 $N + 1$개 갖고, $\mathcal{S}$는 원소를 $N$개 가지며 $N + 1 > N$이다. [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $k \ne k'$이고 $h(k) = h(k')$인 $k, k' \in \{1, \dots, N + 1\}$이 있다. (2)를 $c = k$, $c' = k'$에 쓰면 $F(\alpha + k \cdot \beta) = F(\alpha, \beta)$이다.

**4.** $C$는 $\mathbb{N}$의 공집합이 아닌 부분집합이므로 [[well-ordering-principle|정렬 원리]]의 (2)에 의해 최소 원소 $c_0$이 있다. $c_0 \in C$이므로 $F(\alpha, \beta) = F(\alpha + c_0 \cdot \beta)$이다.

$M = F(\alpha, \beta)$, $\gamma = \alpha + c_0 \cdot \beta$로 두자. $M$은 체이고, $F \subseteq M$이므로 부분체의 (5)의 (i)에 의해 $F$는 $M$의 부분체이며, (1)에 의해 $\gamma \in M$이다. $F[X]$의 원소를 $\gamma$에 대입한 값은 유한 합과 유한 곱이므로 부분체의 (3)의 (iii)에 의해 $M$에서 계산한 것과 $E$에서 계산한 것이 같다. 따라서 $\gamma$는 $M$의 원소로서도 $F$ 위에서 대수적이고(영다항식이 아닌 같은 다항식이 $\gamma$를 근으로 갖는다), 단순 대수적 확대의 (1)에 의해 $M$ 안에서 붙인 체 $F(\gamma) = \{g(\gamma) : g \in F[X]\}$는 $E$ 안에서 붙인 체와 같은 집합이므로 $M$과 같다. 곧 $\gamma$는 $M$의 $F$ 위의 원시원이고, [[primitive-element|원시원]]의 (1)에 의해 $M$은 $F$의 단순 확대이다.

(3)의 가정 아래에서는 (3)의 $k$가 $1 \le k$인 정수이므로 $k \in C$이고 $C \ne \emptyset$이다. $c_0$이 최소 원소이므로 $c_0 \le k \le N + 1$이다.
:::

## 예시와 반례

:::example[$\sqrt{2}$와 $\sqrt{5}$에서 가장 작은 $c$는 $1$]
$E = \mathbb{R}$, $F = \mathbb{Q}$, $\alpha = \sqrt{2}$, $\beta = \sqrt{5}$로 둡시다. 이것들은 [[field-extension-examples|체의 확대의 예]]의 것입니다. [[characteristic-of-a-ring|환의 표수]]의 (4)에 의해 $\operatorname{char} \mathbb{R} = 0$이고, $\mathbb{Q}$는 $1$을 포함하는 $\mathbb{R}$의 부분환이므로 같은 항목의 (5)의 (iii)에 의해 $\operatorname{char} \mathbb{Q} = 0$입니다. 체의 확대의 예의 (1)에 의해 $\sqrt{2}$와 $\sqrt{5}$는 $\mathbb{Q}$ 위에서 대수적입니다.

환의 정수배의 정의에 의해 $1 \cdot \sqrt{5} = \sqrt{5}$이므로, 체의 확대의 예의 (3)은 $\mathbb{Q}(\sqrt{2} + 1 \cdot \sqrt{5}) = \mathbb{Q}(\sqrt{2}, \sqrt{5})$를 말합니다. 곧 $1 \in C$이고, $1$은 가장 작은 자연수이므로 (4)의 $c_0$은 $1$입니다. 따라서 $\sqrt{2} + \sqrt{5}$는 $\mathbb{Q}(\sqrt{2}, \sqrt{5})$의 $\mathbb{Q}$ 위의 원시원입니다.
:::

:::counterexample[$\sqrt{2}$와 $-\sqrt{2}$에서 $c = 1$은 실패한다]
$E = \mathbb{R}$, $F = \mathbb{Q}$, $\alpha = \sqrt{2}$, $\beta = -\sqrt{2}$로 둡시다. 위 예시처럼 $\operatorname{char} \mathbb{Q} = 0$이고, $\sqrt{2}$는 $\mathbb{Q}$ 위에서 대수적이며, $-\sqrt{2}$는 부분체 $\mathbb{Q}(\sqrt{2})$의 원소이므로 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (6)에 의해 대수적입니다.

먼저 $\mathbb{Q}(\sqrt{2}, -\sqrt{2}) = \mathbb{Q}(\sqrt{2})$입니다. $\mathbb{Q}(\sqrt{2})$는 $\mathbb{Q}$와 $\sqrt{2}$, $-\sqrt{2}$를 포함하므로 유한 확대와 대수적 확대의 (1)의 (ii)에 의해 $\mathbb{Q}(\sqrt{2}, -\sqrt{2}) \subseteq \mathbb{Q}(\sqrt{2})$이고, 거꾸로는 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 성립합니다.

- $c = 1$: $\alpha + 1 \cdot \beta = \sqrt{2} - \sqrt{2} = 0 \in \mathbb{Q}$이므로 단순 대수적 확대의 (4)에 의해 $\mathbb{Q}(0) = \mathbb{Q}$입니다. [[field-extension-examples|체의 확대의 예]]의 (1)에 의해 $\sqrt{2} \notin \mathbb{Q}$이므로 $\mathbb{Q} \ne \mathbb{Q}(\sqrt{2})$이고, $1 \notin C$입니다.
- $c = 2$: 정수배의 정의에 의해 $2 \cdot (-\sqrt{2}) = (-\sqrt{2}) + (-\sqrt{2})$이므로 $\alpha + 2 \cdot \beta = -\sqrt{2}$입니다. $\mathbb{Q}(-\sqrt{2})$와 $\mathbb{Q}(\sqrt{2})$는 서로의 생성원을 원소로 가지므로 단순 대수적 확대의 (1)에 의해 서로를 포함하고, 같습니다. 따라서 $2 \in C$입니다.

그러므로 (4)의 $c_0$은 $2$이고 $-\sqrt{2}$가 원시원입니다. 이 경우 $\mathcal{S}$는 $\{\mathbb{Q}, \mathbb{Q}(\sqrt{2})\}$입니다. 체의 확대의 예의 (1)에 의해 $[\mathbb{Q}(\sqrt{2}) : \mathbb{Q}] = 2$는 소수이므로, [[tower-law|차수의 곱셈 공식]]의 (6)에 의해 그 사이의 체는 $\mathbb{Q}$이거나 $\mathbb{Q}(\sqrt{2})$이기 때문입니다. $N = 2$이므로 (3)은 $3$ 이하의 성공하는 $k$를 약속하고, 실제 $c_0 = 2$는 그 안에 있습니다. 첫 후보는 실패할 수 있으므로, (3)은 후보 $N + 1$개 가운데 성공하는 것이 있다는 꼴로 말합니다.
:::

## 확인 질문

:::check[$\sqrt{2}$와 $-\sqrt{2}$에서 $c = 0$은 성공하는가?]
성공합니다. $\alpha + 0 \cdot \beta = \sqrt{2}$이고 반례에서 본 것처럼 $\mathbb{Q}(\sqrt{2}) = \mathbb{Q}(\sqrt{2}, -\sqrt{2})$입니다. 그래도 $0 \notin \mathbb{N}$이므로 (4)의 $C$에는 들지 않고, (4)가 정하는 $c_0$은 $2$입니다. (2)는 $0$이나 음의 정수에서도 성립합니다. 증명은 $c \ne c'$만 썼기 때문입니다.
:::

:::check[표수 $0$이라는 가정은 증명의 어디에서 쓰였는가?]
(2)의 증명에서 $d = (c' - c) \cdot 1 \ne 0$을 보이는 곳 한 군데입니다. 표수가 소수 $p$이면 $c' = c + p$에서 [[characteristic-of-a-ring|환의 표수]]의 (6)에 의해 $p \cdot \beta = 0$이므로 $\alpha + c' \cdot \beta = \alpha + c \cdot \beta$이고, (2)의 가정은 저절로 성립합니다. 그런데 이때 $d = p \cdot 1 = 0$이어서 $d$로 나눌 수 없으므로 증명은 $\beta$를 꺼내지 못합니다. 이 항목은 표수가 소수인 경우를 다루지 않습니다.
:::
