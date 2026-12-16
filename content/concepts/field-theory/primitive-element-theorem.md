---
title: 원시원 정리
title_en: Primitive Element Theorem
aliases: [원시원 정리, 원시원의 존재, 단순 확대 정리, primitive element theorem, theorem of the primitive element]
kind: theorem
field: field-theory
msc: ["12F05"]
level: undergrad
summary: "표수 0 인 체 F 위에서 대수적인 원소 α₁, …, αₙ 을 붙인 체는, 그 사이의 체가 유한 개이면 γ₁ = α₁, γₖ = γₖ₋₁ + cₖ·αₖ (cₖ 는 그 단계에서 성공하는 가장 작은 자연수)로 정한 γₙ 을 원시원으로 갖는다. 표수 0 인 체 위의 분해체 안의 원소와 ℂ 의 원소는 이 가정을 만족하므로, 그런 분해체 자신과 ℂ 의 부분체에 유한 개의 대수적 원소를 붙인 체는 단순 확대이다."
proof: full
requires: [set, power-set, function, finite-set, subset-of-finite-set, mathematical-induction, well-ordering-principle, group, subgroup, power-in-a-group, ring, subring, integral-domain, real-number-arithmetic, rational-numbers-field, square-root-exists, field-extension-examples, galois-group-examples, field, finite-products-in-a-commutative-ring, characteristic-of-a-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, subfield, extension-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, finite-extension-is-algebraic, splitting-field, separable-polynomial, splitting-fields-in-complex-numbers, order-of-galois-group, fundamental-theorem-of-galois-theory, primitive-element, finitely-many-intermediate-fields, primitive-element-for-two-elements]
sources:
  - ref: judson-abstract-algebra
    loc: "23.1절 Field Automorphisms, Theorem 23.13 Primitive Element Theorem 과 그 앞 문단 (p.297); 23.3절 Applications, Theorem 23.34 의 증명 (p.307); 21.1절 Extension Fields, Example 21.20 (p.266); 23.5절 Exercises, 연습문제 5 (p.308)"
    checked: original
    note: "출처 Theorem 23.13(p.297)은 'Let E be a finite separable extension of a field F. Then there exists an α ∈ E such that E = F(α)' 이다. 이 사이트는 분리 확대를 정의하지 않으므로, (2)는 표수 0 인 체 위의 분해체로, (3)은 ℂ 의 부분체로 진술한다. 출처는 유한체의 경우를 Corollary 22.12 로 넘기고(p.297 의 정리 앞 문단) 증명에서 F(α, β) 만 보인 뒤 'The general case easily follows when we use mathematical induction' 이라 한다. (1)은 그 귀납을 원소를 하나씩 합치는 열로 적은 것이다. 이 항목은 유한체의 경우를 다루지 않는다. 출처 Theorem 23.34 의 증명(p.307)은 'any finite extension of a field of characteristic zero is a simple extension' 이라고 쓴다. 표수 0 인 체 위에서 진술하는 (2), (3)과 같은 쪽의 말이다. 예시 '분해체 $\\mathbb{Q}(\\sqrt{2}, \\sqrt{5})$'는 출처 p.297 의 Q(√3, √5) = Q(√3 + √5) 와 Example 21.20(p.266)과 같은 발상이고, 23.5절 연습문제 5(b)(p.308)가 원시원을 찾게 하는 x⁴ − 8x² + 15 = (x² − 3)(x² − 5) 의 분해체와 같은 꼴이다."
  - ref: stacks-project-fields
    loc: "Primitive elements 절, Lemma 030N, fields.tex:2300–2307, 2336–2352"
    checked: original
    note: "출처 Lemma 030N 의 마지막 문장 'Moreover, (1) and (2) hold if E/F is separable'(2307)이 원시원 정리이다. 출처는 이것을 F 의 대수적 폐포로 가는 F-준동형 σ_1, …, σ_n 을 늘어놓고 모든 V_ij 밖의 α 를 잡는 것으로 보인다(2336–2352). 이 항목은 대수적 폐포를 쓰지 않고, 중간체가 유한 개라는 것과 두 원소 경우를 되풀이해 쓴다."
  - ref: mathlib4-cyclotomic
    loc: "Mathlib/FieldTheory/PrimitiveElement.lean:206 (exists_primitive_element), :283–294 (exists_primitive_element_of_finite_intermediateField)"
    checked: original
    note: "출처 :283–294 는 중간체가 유한 개일 때 F 가 무한체이면 induction_on_adjoin 으로 원소를 하나씩 붙이며 primitive_element_inf_aux_of_finite_intermediateField(:170)를 쓴다. (1)의 귀납은 이것과 같은 길이다. 출처 :206 은 유한 분리 확대에서 진술하고, 무한체의 경우는 Judson 의 길을 따르는 primitive_element_inf_aux(:99)를 쓴다."
  - ref: leinster-galois-theory
    loc: "Digression 7.2.21 (p.111), Digression 10.2.7 (p.148), Examples 4.3.14 (i) (p.63)"
    checked: original
    note: "출처는 이 정리를 'every finite separable extension is simple' 로 이름만 들고 증명하지 않는다(Digression 7.2.21, 'is used in many modern treatments too, but not this one'). 같은 곳의 'whenever α_1, …, α_n are complex numbers algebraic over Q, there is some α ∈ C … such that Q(α_1, …, α_n) = Q(α)' 는 (3)을 F = Q 에 쓴 것과 같은 말이다. Digression 10.2.7(p.148)은 표준 증명이 유한체와 무한체의 두 경우로 나뉘고 유한체의 경우를 그 절에서 했다고 적는다. Digression 7.2.21 이 그 예로 가리키는 Examples 4.3.14 (i)(p.63)의 Q(√2, √3) = Q(√2 + √3) 은 예시 '분해체 $\\mathbb{Q}(\\sqrt{2}, \\sqrt{5})$'와 같은 발상이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(비둘기집 논법과 개수 상한, 원시원 예의 c_k 와 최소다항식 재계산)"
updated: 2026-12-16
---

:::statement
[[field|체]]는 [[field|가역원과 체]]의 뜻이고, 정수배 $n \cdot a$는 [[ring|환]]의 것이며, 부분체, 확대체, 유한 확대는 [[subfield|부분체]]와 [[extension-field|확대체]]의 것이다. 표수 $\operatorname{char} F$는 [[characteristic-of-a-ring|환의 표수]]의 것이고, 대수적과 최소다항식은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이다. 원소 하나를 붙인 체 $F(\gamma)$와 단순 확대는 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)의 것이고, 여러 원소를 붙인 체 $F(\alpha_1, \dots, \alpha_n)$은 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)의 것이다. 분해체는 [[splitting-field|분해체]]의 것이고, 원시원은 [[primitive-element|원시원]]의 것이다. 유한집합은 [[finite-set|유한집합]]의 것이고, 자연수 전체의 집합은 $\mathbb{N} = \{1, 2, 3, \dots\}$이다.

**설정.** $E$가 체이고 $F$가 $E$의 부분체이며 $\operatorname{char} F = 0$이라 하자. $n$이 자연수이고 $\alpha_1, \dots, \alpha_n$이 $F$ 위에서 대수적인 $E$의 원소의 열이라 하자. $E$의 부분체 $K$ 가운데 $F \subseteq K \subseteq F(\alpha_1, \dots, \alpha_n)$인 것 전체의 집합을 이 항목에서 $\mathcal{T}$로 쓴다.

1. (원소를 하나씩 합치기) $\mathcal{T}$가 유한집합이라 하자. 그러면 자연수의 열 $c_2, \dots, c_n$($n = 1$이면 빈 열)과 $E$의 원소의 열 $\gamma_1, \dots, \gamma_n$의 짝으로서 다음을 만족하는 것이 정확히 하나 있다: $\gamma_1 = \alpha_1$이고, $2 \le k \le n$인 모든 $k$에서 $\gamma_{k-1}$은 $F$ 위에서 대수적이며 $c_k$는
   $$
   F(\gamma_{k-1} + c \cdot \alpha_k) = F(\gamma_{k-1}, \alpha_k)
   $$
   인 자연수 $c$ 가운데 가장 작은 것이고 $\gamma_k = \gamma_{k-1} + c_k \cdot \alpha_k$이다. 이 짝에 대하여 $1 \le k \le n$인 모든 $k$에서 $\gamma_k$는 $F$ 위에서 대수적이고 $F(\gamma_k) = F(\alpha_1, \dots, \alpha_k)$이다. 특히 $\gamma_n$은 체 $F(\alpha_1, \dots, \alpha_n)$의 $F$ 위의 원시원이고, $F(\alpha_1, \dots, \alpha_n)$은 $F$의 단순 확대이다.
2. (분해체 안에서) $f \in F[X]$가 영다항식이 아니고 $\deg f \ge 1$이며 $E$가 $F$ 위에서 $f$의 분해체라 하자. 그러면 $E$의 모든 원소는 $F$ 위에서 대수적이고, $E$의 원소의 모든 열 $\alpha_1, \dots, \alpha_n$에서 $\mathcal{T}$는 유한집합이므로 (1)이 성립한다. 또 $E$의 $F$ 위의 원시원이 있다.
3. ($\mathbb{C}$의 부분체) $F$가 $\mathbb{C}$의 부분체이고 $\alpha_1, \dots, \alpha_n$이 $F$ 위에서 대수적인 복소수의 열이라 하자. 그러면 $\operatorname{char} F = 0$이고, $E = \mathbb{C}$로 둔 $\mathcal{T}$는 유한집합이므로 (1)이 성립한다. 특히 $F(\alpha_1, \dots, \alpha_n)$은 $F$의 단순 확대이다.
:::

:::english
Fields are as in "Units and Fields", integer multiples $n \cdot a$ are as in the entry on rings, and subfields, extension fields and finite extensions are as in the entries on subfields and extension fields. The characteristic $\operatorname{char} F$ is as in the entry on the characteristic of a ring, and algebraic elements and minimal polynomials are as in the entry on algebraic elements and minimal polynomials. The field $F(\gamma)$ obtained by adjoining one element and simple extensions are as in (1) of the entry on simple algebraic extensions, and the field $F(\alpha_1, \dots, \alpha_n)$ obtained by adjoining several elements is as in (1) of the entry on finite and algebraic extensions. Splitting fields are as in the entry on splitting fields, and primitive elements are as in the entry on primitive elements. Finite sets are as in the entry on finite sets, and the set of natural numbers is $\mathbb{N} = \{1, 2, 3, \dots\}$.

**Setting.** Let $E$ be a field and $F$ a subfield of $E$ with $\operatorname{char} F = 0$. Let $n$ be a natural number and $\alpha_1, \dots, \alpha_n$ a sequence of elements of $E$ algebraic over $F$. In this entry we write $\mathcal{T}$ for the set of all subfields $K$ of $E$ with $F \subseteq K \subseteq F(\alpha_1, \dots, \alpha_n)$.

1. (Merging elements one at a time) Suppose $\mathcal{T}$ is a finite set. Then there is exactly one pair consisting of a sequence $c_2, \dots, c_n$ of natural numbers (the empty sequence if $n = 1$) and a sequence $\gamma_1, \dots, \gamma_n$ of elements of $E$ such that $\gamma_1 = \alpha_1$ and, for every $k$ with $2 \le k \le n$, $\gamma_{k-1}$ is algebraic over $F$, $c_k$ is the least natural number $c$ with
   $$
   F(\gamma_{k-1} + c \cdot \alpha_k) = F(\gamma_{k-1}, \alpha_k),
   $$
   and $\gamma_k = \gamma_{k-1} + c_k \cdot \alpha_k$. For this pair, for every $k$ with $1 \le k \le n$, $\gamma_k$ is algebraic over $F$ and $F(\gamma_k) = F(\alpha_1, \dots, \alpha_k)$. In particular, $\gamma_n$ is a primitive element of the field $F(\alpha_1, \dots, \alpha_n)$ over $F$, and $F(\alpha_1, \dots, \alpha_n)$ is a simple extension of $F$.
2. (Inside a splitting field) Let $f \in F[X]$ be nonzero with $\deg f \ge 1$, and let $E$ be a splitting field of $f$ over $F$. Then every element of $E$ is algebraic over $F$, and for every sequence $\alpha_1, \dots, \alpha_n$ of elements of $E$ the set $\mathcal{T}$ is finite, so (1) holds. Moreover, $E$ has a primitive element over $F$.
3. (Subfields of $\mathbb{C}$) Let $F$ be a subfield of $\mathbb{C}$ and $\alpha_1, \dots, \alpha_n$ a sequence of complex numbers algebraic over $F$. Then $\operatorname{char} F = 0$, and the set $\mathcal{T}$ with $E = \mathbb{C}$ is finite, so (1) holds. In particular, $F(\alpha_1, \dots, \alpha_n)$ is a simple extension of $F$.
:::

## 직관

원소 여럿을 붙인 체를 원소 하나로 만드는 일은, 둘을 하나로 만드는 일을 되풀이하면 됩니다. 먼저 $\alpha_1$과 $\alpha_2$를 섞어 $\gamma_2$ 하나로 만들고, 그 $\gamma_2$와 $\alpha_3$을 다시 섞어 $\gamma_3$으로 만드는 식입니다. 한 단계마다 [[primitive-element-for-two-elements|두 원소를 하나로]]를 한 번 쓰고, 그 단계에서 성공하는 가장 작은 자연수를 섞는 비율 $c_k$로 삼습니다. 그래서 끝에 나오는 원시원은 $\alpha_1 + c_2 \cdot \alpha_2 + \cdots + c_n \cdot \alpha_n$ 꼴이고, 어느 단계에서도 무엇을 "고르지" 않습니다.

두 원소 경우가 성립하려면 그 단계의 사이의 체가 유한 개여야 합니다. 각 단계의 사이의 체는 마지막 체 $F(\alpha_1, \dots, \alpha_n)$ 아래에 있으므로, 처음에 $\mathcal{T}$가 유한집합이면 모든 단계에서 그렇습니다. (1)은 이 가정만으로 진술했고, (2)와 (3)은 이 가정이 성립하는 두 경우입니다. 분해체 안에서는 [[finitely-many-intermediate-fields|분해체의 중간체는 유한 개]]가 바로 주고, $\mathbb{C}$ 안에서는 원소들의 최소다항식을 모두 곱한 다항식의 분해체 안에 들어가 같은 항목을 씁니다.

## 증명

:::idea
(1)은 $k$에 대한 귀납으로, 단계마다 두 원소 경우의 (3)과 (4)를 쓴다. (2)는 분해체의 중간체가 유한 개라는 것으로 (1)의 가정을 확인하고, (3)은 최소다항식의 곱의 분해체로 옮겨 같은 일을 한다.
:::

:::proof
먼저 두 가지를 적어 둔다.

(가) $1 \le k \le n$이면 $F(\alpha_1, \dots, \alpha_k) \subseteq F(\alpha_1, \dots, \alpha_n)$이다. [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)의 (ii)에 의해 $F(\alpha_1, \dots, \alpha_n)$은 $F$를 포함하고 $\alpha_1, \dots, \alpha_k$를 원소로 갖는 $E$의 부분체이고, 같은 (ii)를 열 $\alpha_1, \dots, \alpha_k$에 쓰면 된다.

(나) 같은 항목의 (6)에 의해 $E$의 원소 가운데 $F$ 위에서 대수적인 것 전체의 집합 $A$는 $F$를 포함하는 $E$의 부분체이다. 모든 $\alpha_i$가 $A$에 속하므로, $\gamma_1 = \alpha_1$에서 시작해 $\gamma_k = \gamma_{k-1} + c \cdot \alpha_k$로 만든 원소는 $c$가 무엇이든 $A$에 속한다. $A$는 부분체이므로 [[subring|부분환]]의 (1)에 의해 덧셈군 $(E, +)$의 [[subgroup|부분군]]이고, [[power-in-a-group|군의 거듭제곱]]의 (5)에 의해 정수배에 닫혀 있으며 합에도 닫혀 있기 때문이다. 따라서 (1)의 조건 "$\gamma_{k-1}$은 $F$ 위에서 대수적"은 늘 성립하고, $F(\gamma_{k-1}, \alpha_k)$가 정해진다.

**1.** *유일성.* 조건을 만족하는 두 짝 $(c_k)$, $(\gamma_k)$와 $(c'_k)$, $(\gamma'_k)$가 있다고 하자. $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $\gamma_k = \gamma'_k$를 보인다. $\gamma_1 = \alpha_1 = \gamma'_1$이다. $\gamma_{k-1} = \gamma'_{k-1}$이면 $c_k$와 $c'_k$는 같은 자연수의 집합 $\{c \in \mathbb{N} : F(\gamma_{k-1} + c \cdot \alpha_k) = F(\gamma_{k-1}, \alpha_k)\}$의 최소 원소이므로 [[well-ordering-principle|정렬 원리]]의 (1)에 의해 $c_k = c'_k$이고, 따라서 $\gamma_k = \gamma'_k$이다.

*존재.* $1 \le k \le n$인 $k$에 대하여 명제 $P(k)$를 "자연수의 열 $c_2, \dots, c_k$와 $E$의 원소의 열 $\gamma_1, \dots, \gamma_k$가 있어, $\gamma_1 = \alpha_1$이고 $2 \le j \le k$인 모든 $j$에서 $c_j$와 $\gamma_j$가 (1)의 조건을 만족하며, $1 \le j \le k$인 모든 $j$에서 $F(\gamma_j) = F(\alpha_1, \dots, \alpha_j)$이다"로 두고 귀납법으로 보인다.

$P(1)$: $\gamma_1 = \alpha_1$로 두면 $F(\gamma_1) = F(\alpha_1)$이다(유한 확대와 대수적 확대의 (1)의 (i)의 $k = 1$).

$P(k)$에서 $P(k + 1)$ ($k < n$): $\alpha = \gamma_k$, $\beta = \alpha_{k+1}$로 두자. (나)에 의해 둘 다 $F$ 위에서 대수적이다. 유한 확대와 대수적 확대의 (1)의 (i)에 의해
$$
\begin{aligned}
&F(\alpha_1, \dots, \alpha_{k+1}) \\
&\quad = F(\alpha_1, \dots, \alpha_k)(\alpha_{k+1}) \\
&\quad = F(\gamma_k)(\alpha_{k+1}) \\
&\quad = F(\gamma_k, \alpha_{k+1})
\end{aligned}
$$
이다. 가운데 등호는 $P(k)$의 $F(\gamma_k) = F(\alpha_1, \dots, \alpha_k)$이다. 두 원소를 하나로의 $\mathcal{S}$, 곧 $E$의 부분체 $K$ 가운데 $F \subseteq K \subseteq F(\gamma_k, \alpha_{k+1})$인 것 전체의 집합은, (가)에 의해 $F(\gamma_k, \alpha_{k+1}) = F(\alpha_1, \dots, \alpha_{k+1}) \subseteq F(\alpha_1, \dots, \alpha_n)$이므로 $\mathcal{T}$의 부분집합이다. [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\mathcal{S}$는 유한집합이다. 두 원소를 하나로의 (3)과 (4)에 의해 $\{c \in \mathbb{N} : F(\gamma_k + c \cdot \alpha_{k+1}) = F(\gamma_k, \alpha_{k+1})\}$은 공집합이 아니고 최소 원소가 있다. 그것을 $c_{k+1}$로, $\gamma_{k+1} = \gamma_k + c_{k+1} \cdot \alpha_{k+1}$로 두면 $c_{k+1}$과 $\gamma_{k+1}$은 (1)의 조건을 만족하고
$$
\begin{aligned}
F(\gamma_{k+1}) &= F(\gamma_k, \alpha_{k+1}) \\
&= F(\alpha_1, \dots, \alpha_{k+1})
\end{aligned}
$$
이다. 따라서 $P(k + 1)$이 성립한다.

$P(n)$이 존재를 준다. 유일성에 의해 그 짝은 하나이고, (나)에 의해 모든 $\gamma_k$는 대수적이다.

*원시원.* $M = F(\alpha_1, \dots, \alpha_n)$으로 두자. $M$은 체이고 [[subfield|부분체]]의 (5)의 (i)에 의해 $F$는 $M$의 부분체이며, 단순 대수적 확대의 (1)과 위에서 보인 것에 의해 $\gamma_n \in F(\gamma_n) = M$이다. $F[X]$의 원소를 $\gamma_n$에 대입한 값은 유한 합과 유한 곱이므로 부분체의 (3)의 (iii)에 의해 $M$에서 계산한 것과 $E$에서 계산한 것이 같다. 그러므로 $\gamma_n$은 $M$의 원소로서도 $F$ 위에서 대수적이고, [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $M$ 안에서 붙인 체 $\{g(\gamma_n) : g \in F[X]\}$는 $E$ 안에서 붙인 $F(\gamma_n) = M$과 같은 집합이다. 곧 $\gamma_n$은 $M$의 $F$ 위의 원시원이고, [[primitive-element|원시원]]의 (1)에 의해 $M$은 $F$의 단순 확대이다.

**2.** [[finitely-many-intermediate-fields|분해체의 중간체는 유한 개]]의 (4)의 (i)에 의해 $E$, $F$, $f$는 [[fundamental-theorem-of-galois-theory|갈루아 이론의 기본정리]]의 설정을 만족한다. [[order-of-galois-group|분해체의 갈루아 군의 위수]]의 (1)에 의해 $E$는 $F$의 유한 확대이고, 유한 확대와 대수적 확대의 (3)에 의해 $E$의 모든 원소는 $F$ 위에서 대수적이다.

$\alpha_1, \dots, \alpha_n$이 $E$의 원소의 열이면 $L = F(\alpha_1, \dots, \alpha_n)$은 $F$를 포함하는 $E$의 부분체이므로 기본정리의 설정의 $\mathcal{K}$에 속하고, $\mathcal{T} = \{K \in \mathcal{K} : K \subseteq L\}$이다. 분해체의 중간체는 유한 개의 (2)의 (i)에 의해 $\mathcal{T}$는 유한집합이다.

$E$의 원시원: 유한 확대와 대수적 확대의 (5)에 의해 $0$ 이상인 정수 $m$과 $F$ 위에서 대수적인 $E$의 원소의 열 $\beta_1, \dots, \beta_m$이 있어 $E = F(\beta_1, \dots, \beta_m)$이다. $m = 0$이면 $E = F$이고, 원시원의 (4)에 의해 $0$이 $E$의 $F$ 위의 원시원이다. $m \ge 1$이면 방금 본 것과 (1)을 열 $\beta_1, \dots, \beta_m$에 써서, 체 $F(\beta_1, \dots, \beta_m) = E$의 $F$ 위의 원시원을 얻는다.

**3.** [[splitting-fields-in-complex-numbers|복소수 안의 분해체]]의 (1)의 (i)에 의해 $\operatorname{char} F = 0$이다. $1 \le i \le n$인 $i$마다 $m_i$를 $\alpha_i$의 $F$ 위의 최소다항식이라 하고, 가환환 $F[X]$에서의 곱 $f = m_1 \cdots m_n$을 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 것으로 둔다.

$f \ne 0$이다. [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (3)에 의해 $m_i$는 모닉이므로 영다항식이 아니고, $F$는 체이므로 [[field|가역원과 체]]의 (3)에 의해 [[integral-domain|정역]]이며, [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $F[X]$도 정역이다. 가환환의 유한 곱의 (7)에 의해 $f \ne 0$이다.

$f(\alpha_j) = 0$이다($1 \le j \le n$). 대수적 원소와 최소다항식의 (2)에 의해 $g \in F[X]$에 $g(\alpha_j)$를 대응시키는 함수 $F[X] \to \mathbb{C}$는 $1$을 $1$로 보내는 환 준동형이므로, 가환환의 유한 곱의 (9)에 의해 $f(\alpha_j)$는 복소수의 열 $m_1(\alpha_j), \dots, m_n(\alpha_j)$의 곱이다. 그 (3)에 의해 $m_j(\alpha_j) = 0$이고, $\mathbb{C}$는 체이므로 정역이어서 가환환의 유한 곱의 (7)에 의해 그 곱은 $0$이다.

$\deg f \ge 1$이다. $\deg f = 0$이면 다항식의 차수의 (2)에 의해 $f$는 $0$이 아닌 상수 다항식 $a$이고, [[evaluation-homomorphism|대입 준동형]]의 (1)에 의해 $f(\alpha_1) = a \ne 0$이 되어 방금 본 것과 어긋난다($n \ge 1$이다).

이제 $f$, $R$, $F(R)$을 복소수 안의 분해체의 (3)의 것으로 두자. $\alpha_j \in R$이므로 같은 (3)의 (ii)에 의해 $F(R)$은 $F$를 포함하고 모든 $\alpha_j$를 원소로 갖는 $\mathbb{C}$의 부분체이고, 유한 확대와 대수적 확대의 (1)의 (ii)에 의해 $F(\alpha_1, \dots, \alpha_n) \subseteq F(R)$이다. 분해체의 중간체는 유한 개의 (4)의 (ii)와 (1)에 의해, $F(R)$의 부분체 $K$ 가운데 $F \subseteq K$인 것 전체의 집합 $\mathcal{K}$는 유한집합이다. $K \in \mathcal{T}$이면 $K \subseteq F(\alpha_1, \dots, \alpha_n) \subseteq F(R)$이므로 부분체의 (5)의 (i)에 의해 $K$는 $F(R)$의 부분체이고 $K \in \mathcal{K}$이다. 따라서 $\mathcal{T} \subseteq \mathcal{K}$이고, 유한집합의 부분집합의 (1)에 의해 $\mathcal{T}$는 유한집합이다. (1)에 의해 $F(\alpha_1, \dots, \alpha_n)$은 $F$의 단순 확대이다.
:::

## 예시와 반례

:::example[분해체 $\mathbb{Q}(\sqrt{2}, \sqrt{5})$]
$E = \mathbb{Q}(\sqrt{2}, \sqrt{5})$와 $f = (X^2 - 2)(X^2 - 5)$는 [[galois-group-examples|갈루아 군의 예]]의 설정의 것이고, 그 (1)에 의해 $E$는 $\mathbb{Q}$ 위에서 $f$의 분해체입니다. [[characteristic-of-a-ring|환의 표수]]의 (4)와 (5)의 (iii)에 의해 $\operatorname{char} \mathbb{Q} = \operatorname{char} \mathbb{R} = 0$이고, [[subfield|부분체]]의 (5)의 (i)에 의해 $\mathbb{Q}$는 $E$의 부분체입니다. 따라서 (2)가 쓰입니다.

열 $\alpha_1 = \sqrt{2}$, $\alpha_2 = \sqrt{5}$에 (1)을 쓰면, [[field-extension-examples|체의 확대의 예]]의 (3)에 의해 $\mathbb{Q}(\sqrt{2} + 1 \cdot \sqrt{5}) = \mathbb{Q}(\sqrt{2}, \sqrt{5})$이고 $1$은 가장 작은 자연수이므로 $c_2 = 1$이고 $\gamma_2 = \sqrt{2} + \sqrt{5}$입니다. 이것이 (2)가 약속하는 $E$의 원시원의 하나입니다.
:::

:::example[열 $\sqrt{2}, -\sqrt{2}, \sqrt{5}$에서 나오는 원시원]
위 예시의 $E$에서 열 $\alpha_1 = \sqrt{2}$, $\alpha_2 = -\sqrt{2}$, $\alpha_3 = \sqrt{5}$를 봅시다. [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)의 (ii)에 의해 $\mathbb{Q}(\sqrt{2}, -\sqrt{2}, \sqrt{5})$와 $\mathbb{Q}(\sqrt{2}, \sqrt{5})$는 서로를 포함하므로 같습니다.

- $k = 2$: $c = 1$이면 $\sqrt{2} + 1 \cdot (-\sqrt{2}) = 0$이고 [[simple-algebraic-extension|단순 대수적 확대]]의 (4)에 의해 $\mathbb{Q}(0) = \mathbb{Q}$입니다. 한편 [[field-extension-examples|체의 확대의 예]]의 (1)에 의해 $\sqrt{2} \notin \mathbb{Q}$이므로 $\mathbb{Q}(\sqrt{2}, -\sqrt{2}) \ne \mathbb{Q}$이고, $c = 1$은 실패합니다. $c = 2$이면 $\sqrt{2} + 2 \cdot (-\sqrt{2}) = -\sqrt{2}$이고, $\mathbb{Q}(-\sqrt{2})$와 $\mathbb{Q}(\sqrt{2}, -\sqrt{2})$는 서로를 포함하므로 같습니다. 따라서 $c_2 = 2$, $\gamma_2 = -\sqrt{2}$입니다.
- $k = 3$: $\delta = -\sqrt{2} + 1 \cdot \sqrt{5} = \sqrt{5} - \sqrt{2}$로 두면, [[real-number-arithmetic|실수의 계산 법칙]]으로 전개해
  $$
  \begin{aligned}
  \delta^3 &= 5\sqrt{5} - 15\sqrt{2} \\
  &\quad + 6\sqrt{5} - 2\sqrt{2} \\
  &= 11\sqrt{5} - 17\sqrt{2}
  \end{aligned}
  $$
  이고 $11\delta - \delta^3 = 6\sqrt{2}$입니다. 따라서 $\sqrt{2} = \tfrac{1}{6}(11\delta - \delta^3) \in \mathbb{Q}(\delta)$이고 $\sqrt{5} = \delta + \sqrt{2} \in \mathbb{Q}(\delta)$입니다. 유한 확대와 대수적 확대의 (1)의 (ii)에 의해 $\mathbb{Q}(-\sqrt{2}, \sqrt{5}) \subseteq \mathbb{Q}(\sqrt{2}, \sqrt{5}) \subseteq \mathbb{Q}(\delta)$이고, 거꾸로 $\delta \in \mathbb{Q}(-\sqrt{2}, \sqrt{5})$이므로 단순 대수적 확대의 (1)에 의해 $\mathbb{Q}(\delta) \subseteq \mathbb{Q}(-\sqrt{2}, \sqrt{5})$입니다. 따라서 $c = 1$이 성공하고, $1$은 가장 작은 자연수입니다. 곧 $c_3 = 1$, $\gamma_3 = \sqrt{5} - \sqrt{2}$입니다.

같은 체를 원소 두 개로 붙인 앞 예시에서는 $\sqrt{2} + \sqrt{5}$가 나왔지만, 이 열에서는 $\sqrt{5} - \sqrt{2}$가 나옵니다. (1)이 주는 원시원은 체 $F(\alpha_1, \dots, \alpha_n)$만이 아니라 원소의 열에 따라 정해집니다.
:::

## 확인 질문

:::check[$n = 1$일 때 (1)은 무엇을 말하는가?]
$c$의 열은 빈 열이고 $\gamma_1 = \alpha_1$입니다. (1)은 $\alpha_1$이 체 $F(\alpha_1)$의 $F$ 위의 원시원이라는 것, 곧 $F(\alpha_1)$이 단순 확대라는 것을 말하고, 이것은 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)의 정의에서 바로 나옵니다. 이 경우에는 $\mathcal{T}$가 유한집합이라는 가정이 쓰이지 않습니다.
:::

:::check[(2)에서 $E = F$이면 원시원은 무엇인가?]
증명의 $m = 0$인 경우입니다. [[primitive-element|원시원]]의 (4)에 의해 $F$의 모든 원소, 예를 들어 $0$이 $E$의 $F$ 위의 원시원입니다. (1)은 $n \ge 1$인 열에 대한 진술이므로 이 경우를 따로 다룹니다.
:::
