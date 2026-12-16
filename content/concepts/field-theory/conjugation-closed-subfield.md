---
title: 켤레에 닫힌 부분체
title_en: Subfields Closed Under Complex Conjugation
aliases: [켤레에 닫혀 있다, 켤레를 취해도 닫힌 부분체, closed under complex conjugation, conjugation-closed subfield]
kind: definition
field: field-theory
msc: ["12F05"]
level: undergrad
summary: "ℂ 의 부분체 K 가 켤레에 닫혀 있다는 것은 K 의 모든 원소의 켤레복소수가 K 에 드는 것이다. 켤레를 취한 집합은 늘 부분체이고, 켤레에 닫힌 K 에 대수적 원소들을 붙인 체는 붙인 원소들의 켤레가 그 체에 들 때 정확히 켤레에 닫혀 있다. 특히 d ∈ K 의 제곱근과 d̄ 의 제곱근을 함께 붙인 체는 K 의 이차 탑의 꼭대기이고 켤레에 닫혀 있다. 켤레에 닫힌 부분체는 원소의 실수부와 절댓값의 제곱을 품는다."
requires: [real-number-arithmetic, square-root-exists, nth-root, field, subfield, extension-field, divisibility, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, finite-extension-is-algebraic, tower-law, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, splitting-fields-in-complex-numbers, degree-two-extension, quadratic-tower, joining-quadratic-towers, square-root-of-a-complex-number-formula, quadratic-tower-examples, lines-and-circles-through-points]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Digression 5.3.14 (p.82); 2.2절 Rings, 환 준동형의 정의 뒤 예 (p.20); 4.3절, Warning 4.3.19 (p.64); 6.2절, Examples 6.2.8 (iii) (p.88); 6.3절 The Galois group, Examples 6.3.6 (ii), (iii) (p.93); 8.3절 A specific example (p.124)"
    checked: original
    note: "출처 Digression 5.3.14(p.82)는 Stewart 가 평면을 복소평면으로 보고 0 과 1 에서 작도할 수 있는 점 전체가 부분체이며 'the smallest subfield of C closed under taking square roots' 이고 'the set of complex numbers contained in some iterated quadratic extension of Q' 로도 쓸 수 있다고 알린다. (4)의 S 가 제곱근에 닫힌 가장 작은 부분체라는 것은 이차 탑 잇기의 (3)의 (iii)이고, 이 항목의 (4)는 거기에 켤레를 더한 것이다. 출처 p.20 은 환 준동형의 예로 'complex conjugation is a homomorphism C → C' 를 든다. (1)의 증명이 켤레를 취하는 함수의 이 성질을 쓴다. 출처 Examples 6.3.6 (iii)(p.93)은 f ∈ ℚ[t] 의 근의 켤레가 다시 근이므로 켤레가 분해체 SF_ℚ(f) 의 자기동형으로 제한된다고 적고, (ii)는 Gal(ℚ(i) : ℚ) 의 원소 κ 를 ℚ(i) 위의 켤레로 든다. 첫째 예 '$\\iota(\\mathbb{Q})$에 $i$를 붙인 체'의 ι(ℚ)(i) 는 출처 (ii)의 ℚ(i) 와 같은 체를 옮긴 것이고, (3)의 (i)은 출처 (iii)과 같은 발상(붙인 원소들의 켤레가 다시 그 체에 든다)이다. 출처 8.3절(p.124)은 켤레가 ℚ(ξ, i)(ξ 는 2 의 양의 네제곱근)의 자기동형으로 제한된다고 적는다. 반례 '켤레에 닫힌 체에 원소 하나를 붙이면 닫힘이 깨질 수 있다'의 체 ι(ℚ)(w) 는 출처 Warning 4.3.19(p.64)의 t³ − 2 의 실수가 아닌 근 α_i 로 만든 ℚ(α_i) 를 옮긴 것이다. 출처는 세 체 ℚ(α_1), ℚ(α_2), ℚ(α_3) 이 ℂ 의 부분집합으로 모두 다르다고 적고, 그 까닭으로 ℚ(α_1) ⊆ ℝ 인데 나머지 둘은 ℝ 에 포함되지 않는다는 것을 든다. 반례의 w = ι(∛2)ε 는 출처 Examples 6.2.8 (iii)(p.88)이 t³ − 2 의 복소근으로 적는 ωξ(ω = e^{2πi/3})와 같은 수이다."
  - ref: judson-abstract-algebra
    loc: "17.6절 Additional Exercises: Solving the Cubic and Quartic Equations, 3번 (p.222); 23.1절 Field Automorphisms, Example 23.3 (p.294); 23.2절 The Fundamental Theorem, Example 23.25 (pp.301–302); 21.2절 Splitting Fields, Example 21.30 (p.268)"
    checked: original
    note: "출처 Example 23.3(p.294)은 a + bi 를 a − bi 로 보내는 켤레 σ 가 ℂ 의 자기동형이고 실수를 고정한다고 적는다. 출처 Example 23.25(pp.301–302)는 x⁴ − 2 의 분해체 ℚ(∜2, i) 의 갈루아 군의 원소로 'the automorphism defined by complex conjugation' τ 를 쓴다. 그 τ 가 ℚ(∜2, i) 의 자기동형이 되려면 그 체가 켤레에 닫혀 있어야 한다. 이 항목의 (3)의 (i)을 쓰면, i 와 ∜2 를 옮긴 수의 켤레가 각각 −i 와 그 수 자신이므로 그 체는 켤레에 닫혀 있다. 반례 '켤레에 닫힌 체에 원소 하나를 붙이면 닫힘이 깨질 수 있다'의 ε 는 출처 17.6절 Additional Exercises 의 3번(p.222)이 1 의 세제곱근으로 드는 ω = (−1 + i√3)/2 와 같은 수이다. 출처 Example 21.30(p.268)은 x³ − 3 의 근을 하나 붙인 ℚ(∛3) 에 나머지 두 복소근이 들지 않는다고 적고, 이 반례는 같은 발상을 2 의 세제곱근에 쓴 것이다(반례에서 Q(w) 에 들지 않는 w̄ 도 w³ = 2 인 수이다)."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 Judson 정리 21.43 의 오식 대조, 바로 작도할 수 있는 점의 셈과 ω₈ 의 차수, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
복소수, $\operatorname{Re}$, $i$는 [[complex-number|복소수]], 체 $\mathbb{C}$의 연산, 함수 $\iota$, 실수인 복소수, 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], 켤레복소수 $\overline{z}$와 켤레를 취하는 함수는 [[complex-conjugate|켤레복소수]], 절댓값 $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다. 부분체는 [[subfield|부분체]], 대수적은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]], $K(\beta)$는 [[simple-algebraic-extension|단순 대수적 확대]], $K(\alpha_1, \dots, \alpha_n)$은 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)의 것이다. 이차 탑, 꼭대기, "$F$ 위의 이차 탑 안에 있다"는 [[quadratic-tower|이차 탑]]의 것이다.

**켤레에 닫힌 부분체.** $K$가 $\mathbb{C}$의 부분체라 하자. $K$가 **켤레에 닫혀 있다**(closed under complex conjugation)는 것은 정확히 모든 $z \in K$에서 $\overline{z} \in K$일 때이다. 이것은 [[joining-quadratic-towers|이차 탑 잇기]]의 (4)와 [[square-root-of-a-complex-number-formula|복소수의 제곱근 공식]]의 (2)의 가정 "$z \in K$이면 $\overline{z} \in K$"와 같은 조건이다.

다음이 성립한다. 아래에서 $K$는 $\mathbb{C}$의 부분체이다.

1. (켤레를 취한 집합) $\{\overline{z} : z \in K\}$는 $\mathbb{C}$의 부분체이다. 다음 셋은 서로 같은 조건이다: $K$가 켤레에 닫혀 있다, $\{\overline{z} : z \in K\} \subseteq K$이다, $\{\overline{z} : z \in K\} = K$이다.
2. (원소가 모두 실수인 부분체) $\mathbb{C}$는 켤레에 닫혀 있다. 원소가 모두 실수인 복소수인 $\mathbb{C}$의 부분체는 켤레에 닫혀 있다. 특히 $\iota(\mathbb{R})$와 $\iota(\mathbb{Q})$는 켤레에 닫혀 있다.
3. (원소를 붙인 체) $K$가 켤레에 닫혀 있다고 하자.
   - (i) (판정) $n$이 $0$ 이상인 정수이고 $\alpha_1, \dots, \alpha_n$이 $K$ 위에서 대수적인 복소수이며 $L = K(\alpha_1, \dots, \alpha_n)$이라 하자. $L$이 켤레에 닫혀 있는 것은 정확히 $1 \le j \le n$인 모든 $j$에서 $\overline{\alpha_j} \in L$일 때이다.
   - (ii) (두 제곱근을 함께 붙이기) $d \in K$이고 복소수 $\beta$, $\beta'$이 $\beta^2 = d$, $(\beta')^2 = \overline{d}$를 만족한다고 하자. 그러면 $\beta$와 $\beta'$은 $K$ 위에서 대수적이고, $K$, $K(\beta)$, $K(\beta, \beta')$과 $\beta$, $\beta'$은 $K$의 길이 $2$인 이차 탑이며, 그 꼭대기 $K(\beta, \beta')$은 켤레에 닫혀 있다. 또 $\overline{\beta} \in \{\beta', -\beta'\}$이고 $\overline{\beta'} \in \{\beta, -\beta\}$이다.
4. (이차 탑 안에 있는 수 전체) $F$가 켤레에 닫힌 $\mathbb{C}$의 부분체이고, $S$가 $F$ 위의 이차 탑 안에 있는 복소수 전체의 집합이라 하자. 그러면 $S$는 켤레에 닫힌 $\mathbb{C}$의 부분체이고, $F \subseteq S$이며, $z \in S$이고 $w^2 = z$인 모든 복소수 $w$가 $S$에 든다.
5. (실수부와 절댓값) $K$가 켤레에 닫혀 있으면, 모든 $z \in K$에서 $\iota(\operatorname{Re} z)$와 $\iota(|z|^2)$는 $K$의 원소이다. $K$가 켤레에 닫혀 있고 $i \in K$이면 모든 $z \in K$에서 $\iota(\operatorname{Im} z)$도 $K$의 원소이다.
:::

:::english
Complex numbers, $\operatorname{Re}$ and $i$ are as in "Complex Numbers"; the operations of the field $\mathbb{C}$, the map $\iota$, real complex numbers and the convention of writing real numbers in place of complex numbers are as in "The Field of Complex Numbers"; the complex conjugate $\overline{z}$ and the conjugation map are as in "Complex Conjugate"; the modulus $|z|$ is as in "Modulus of a Complex Number". Subfields are as in "Subfields", algebraic elements as in "Algebraic Elements and Minimal Polynomials", $K(\beta)$ as in "Simple Algebraic Extensions", and $K(\alpha_1, \dots, \alpha_n)$ as in (1) of "Finite Extensions and Algebraic Extensions". Quadratic towers, tops and "lies in a quadratic tower over $F$" are as in "Quadratic Towers".

**Subfields closed under conjugation.** Let $K$ be a subfield of $\mathbb{C}$. $K$ is **closed under complex conjugation** exactly when $\overline{z} \in K$ for every $z \in K$. This is the same condition as the hypothesis "if $z \in K$ then $\overline{z} \in K$" in (4) of "Joining Quadratic Towers" and in (2) of "A Formula for Square Roots of Complex Numbers".

The following hold. Below, $K$ is a subfield of $\mathbb{C}$.

1. (The conjugated set) $\{\overline{z} : z \in K\}$ is a subfield of $\mathbb{C}$. The following three conditions are equivalent: $K$ is closed under conjugation; $\{\overline{z} : z \in K\} \subseteq K$; $\{\overline{z} : z \in K\} = K$.
2. (Subfields of real numbers) $\mathbb{C}$ is closed under conjugation. A subfield of $\mathbb{C}$ all of whose elements are real complex numbers is closed under conjugation. In particular $\iota(\mathbb{R})$ and $\iota(\mathbb{Q})$ are closed under conjugation.
3. (Adjoining elements) Let $K$ be closed under conjugation.
   - (i) (Criterion) Let $n$ be an integer with $n \ge 0$, let $\alpha_1, \dots, \alpha_n$ be complex numbers algebraic over $K$, and let $L = K(\alpha_1, \dots, \alpha_n)$. Then $L$ is closed under conjugation exactly when $\overline{\alpha_j} \in L$ for every $j$ with $1 \le j \le n$.
   - (ii) (Adjoining two square roots together) Let $d \in K$, and let complex numbers $\beta$, $\beta'$ satisfy $\beta^2 = d$ and $(\beta')^2 = \overline{d}$. Then $\beta$ and $\beta'$ are algebraic over $K$; $K$, $K(\beta)$, $K(\beta, \beta')$ with $\beta$, $\beta'$ form a quadratic tower of $K$ of length $2$; and its top $K(\beta, \beta')$ is closed under conjugation. Moreover $\overline{\beta} \in \{\beta', -\beta'\}$ and $\overline{\beta'} \in \{\beta, -\beta\}$.
4. (All numbers in quadratic towers) Let $F$ be a subfield of $\mathbb{C}$ closed under conjugation, and let $S$ be the set of all complex numbers lying in a quadratic tower over $F$. Then $S$ is a subfield of $\mathbb{C}$ closed under conjugation, $F \subseteq S$, and every complex number $w$ with $w^2 = z$ for some $z \in S$ lies in $S$.
5. (Real part and modulus) If $K$ is closed under conjugation, then $\iota(\operatorname{Re} z)$ and $\iota(|z|^2)$ belong to $K$ for every $z \in K$. If $K$ is closed under conjugation and $i \in K$, then $\iota(\operatorname{Im} z)$ also belongs to $K$ for every $z \in K$.
:::

## 직관

켤레를 취하는 것은 복소평면을 실수축에 대해 뒤집는 일입니다. 켤레에 닫힌 부분체는 이렇게 뒤집어도 제자리로 돌아오는, 실수축에 대해 대칭인 부분체입니다.

작도에서 이 성질이 필요한 까닭은 직선과 원의 식에 있습니다. [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 (1), (2)처럼 직선과 원을 $z$와 $\overline{z}$의 식으로 쓰면, 계수에 점 $a$, $b$와 함께 그 켤레 $\overline{a}$, $\overline{b}$가 들어갑니다. 점들이 켤레에 닫힌 부분체 $K$에 있으면 계수가 모두 $K$에 들고, 교점은 $K$의 계수로 된 방정식을 풀어 얻습니다.

(3)의 (ii)는 탑을 한 단계 올릴 때 켤레에 닫힌 성질을 지키는 법입니다. $d$의 제곱근 $\beta$ 하나만 붙인 체에 $\overline{\beta}$가 드는지는 따로 확인해야 하고, 켤레에 닫힌 체에 원소 하나를 붙여 닫힘이 깨지는 예가 아래 반례입니다(거기서 붙이는 것은 세제곱근입니다). $\overline{\beta}$는 $\overline{d}$의 제곱근이므로, $\overline{d}$의 제곱근 $\beta'$도 함께 붙이면 $\overline{\beta} = \pm\beta'$이 새 체에 들어옵니다. $d$가 실수인 복소수이면 $\overline{d} = d$이므로 $\beta'$은 $\beta$이거나 $-\beta$이고, 둘째 단계는 차수가 $1$입니다.

## 증명

:::idea
(1)은 켤레를 취하는 함수가 덧셈, 곱셈, 역원과 바뀌는 것으로 부분체의 판정법을 확인한다. (3)의 (i)은 "$z$와 $\overline{z}$가 모두 $L$에 드는 $z$" 전체가 부분체이고 $K$와 $\alpha_j$를 모두 품는다는 것을 보인 뒤, $L$이 그런 부분체 가운데 가장 작다는 것을 쓴다. (3)의 (ii)는 $\overline{\beta}$가 $\overline{d}$의 제곱근이라는 것으로 (i)의 조건을 확인한다. (4)는 이차 탑 잇기의 (3), (4)를 모은 것이다.
:::

:::hint
(3)의 (ii)에서 $\overline{\beta}^2 = \overline{\beta^2} = \overline{d} = (\beta')^2$이므로 $(\overline{\beta} - \beta')(\overline{\beta} + \beta') = 0$입니다.
:::

:::proof
**1.** $\overline{K} = \{\overline{z} : z \in K\}$로 쓴다. 기호 $\overline{K}$는 이 증명 안에서만 쓴다. [[subfield|부분체]]의 (1)의 판정법을 $E = \mathbb{C}$에 쓴다. [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{1} = 1$이므로 $1 = \overline{1} \in \overline{K}$이다. $z, w \in K$이면 켤레복소수의 (2)에 의해 $\overline{z} - \overline{w} = \overline{z - w}$이고 $\overline{z}\,\overline{w} = \overline{zw}$이며, $z - w$와 $zw$는 $K$의 원소이므로 둘 다 $\overline{K}$의 원소이다. $\overline{z} \ne 0$이면 $\overline{0} = 0$이므로 $z \ne 0$이고, 켤레복소수의 (2)에 의해 $(\overline{z})^{-1} = \overline{z^{-1}}$이며 $z^{-1} \in K$이므로 $(\overline{z})^{-1} \in \overline{K}$이다. 따라서 $\overline{K}$는 $\mathbb{C}$의 부분체이다.

$K$가 켤레에 닫혀 있다는 것과 $\overline{K} \subseteq K$는 정의에 의해 같은 조건이다. $\overline{K} \subseteq K$라 하자. $z \in K$이면 $\overline{z} \in K$이고 켤레복소수의 (1)에 의해 $z = \overline{\overline{z}}$이므로 $z \in \overline{K}$이다. 따라서 $K \subseteq \overline{K}$이고 $\overline{K} = K$이다. 거꾸로 $\overline{K} = K$이면 $\overline{K} \subseteq K$이다.

**2.** $z \in \mathbb{C}$이면 $\overline{z} \in \mathbb{C}$이다. $K$의 원소가 모두 실수인 복소수이면, 켤레복소수의 (4)에 의해 모든 $z \in K$에서 $\overline{z} = z \in K$이다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)에 의해 $\iota(\mathbb{R})$와 $\iota(\mathbb{Q})$는 $\mathbb{C}$의 부분체이고, $\iota(\mathbb{R})$의 원소는 정의에 의해 실수인 복소수이며 $\iota(\mathbb{Q}) \subseteq \iota(\mathbb{R})$이다.

**3.** (i) $L$이 켤레에 닫혀 있으면, $\alpha_j \in L$([[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)의 (ii))이므로 $\overline{\alpha_j} \in L$이다.

거꾸로 모든 $j$에서 $\overline{\alpha_j} \in L$이라 하자. $M = \{z \in L : \overline{z} \in L\}$로 둔다. $M$이 $\mathbb{C}$의 부분체임을 부분체의 (1)로 보인다. $\overline{1} = 1 \in L$이므로 $1 \in M$이다. $z, w \in M$이면 $z - w$, $zw \in L$이고 $\overline{z - w} = \overline{z} - \overline{w}$, $\overline{zw} = \overline{z}\,\overline{w}$는 $L$의 원소 $\overline{z}$, $\overline{w}$로 계산한 것이므로 $L$에 든다. 따라서 $z - w$, $zw \in M$이다. $z \in M$이고 $z \ne 0$이면 $z^{-1} \in L$이고 $\overline{z} \ne 0$이며 $\overline{z^{-1}} = (\overline{z})^{-1} \in L$이므로 $z^{-1} \in M$이다. 따라서 $M$은 $\mathbb{C}$의 부분체이다.

유한 확대와 대수적 확대의 (1)의 (ii)에 의해 $K \subseteq L$이다. $z \in K$이면 $K$가 켤레에 닫혀 있으므로 $\overline{z} \in K \subseteq L$이고, 따라서 $K \subseteq M$이다. 가정에 의해 모든 $j$에서 $\alpha_j \in L$이고 $\overline{\alpha_j} \in L$이므로 $\alpha_j \in M$이다. 같은 (1)의 (ii)의 가장 작다는 성질에 의해 $L \subseteq M$이다. 곧 모든 $z \in L$에서 $\overline{z} \in L$이고, $L$은 켤레에 닫혀 있다. $n = 0$이면 $L = K$이고 조건은 비어 있으며, 결론은 가정 그대로이다.

(ii) $\beta^2 = d \in K$이고 $(\beta')^2 = \overline{d} \in K$($K$가 켤레에 닫혀 있으므로)이다. [[degree-two-extension|차수가 2인 확대]]의 (2)에 의해 $\beta$와 $\beta'$은 $K$ 위에서 대수적이다. 유한 확대와 대수적 확대의 (1)의 (i)에 의해 $K(\beta, \beta') = K(\beta)(\beta')$이다. $F_0 = K$, $F_1 = K(\beta)$, $F_2 = K(\beta, \beta')$로 두면 $F_0 = K$이고, $\beta^2 = d \in F_0$, $F_1 = F_0(\beta)$이며, $(\beta')^2 = \overline{d} \in K \subseteq F_1$, $F_2 = F_1(\beta')$이다. 따라서 [[quadratic-tower|이차 탑]]의 정의에 의해 $F_0, F_1, F_2$와 $\beta$, $\beta'$은 $K$의 길이 $2$인 이차 탑이다.

켤레복소수의 (2)에 의해 $(\overline{\beta})^2 = \overline{\beta^2} = \overline{d} = (\beta')^2$이므로
$$
(\overline{\beta} - \beta')(\overline{\beta} + \beta') = (\overline{\beta})^2 - (\beta')^2 = 0
$$
이다. $\mathbb{C}$는 체이므로 두 인수 가운데 하나는 $0$이고, $\overline{\beta} = \beta'$이거나 $\overline{\beta} = -\beta'$이다. 같은 까닭으로 $(\overline{\beta'})^2 = \overline{\overline{d}} = d = \beta^2$이므로 $\overline{\beta'} = \beta$이거나 $\overline{\beta'} = -\beta$이다. $\beta$, $\beta'$, $-\beta$, $-\beta'$은 모두 $K(\beta, \beta')$의 원소이므로 $\overline{\beta}$, $\overline{\beta'} \in K(\beta, \beta')$이다. (i)을 $n = 2$, $\alpha_1 = \beta$, $\alpha_2 = \beta'$에 쓰면 $K(\beta, \beta')$은 켤레에 닫혀 있다.

**4.** [[joining-quadratic-towers|이차 탑 잇기]]의 (3)의 (i)에 의해 $S$는 $\mathbb{C}$의 부분체이고 $F \subseteq S$이며, (3)의 (ii)에 의해 $z \in S$이고 $w^2 = z$이면 $w \in S$이다. $F$가 켤레에 닫혀 있으므로 이차 탑 잇기의 (4)의 (ii)에 의해 $z \in S$이면 $\overline{z} \in S$이다. 곧 $S$는 켤레에 닫혀 있다.

**5.** $z \in K$라 하자. $K$가 켤레에 닫혀 있으므로 $\overline{z} \in K$이다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (i)에 의해 $\iota(2) \in K$이고 $\iota(2) \ne 0$이다. 켤레복소수의 (3)에 의해 $\iota(\operatorname{Re} z) = (z + \overline{z}) / \iota(2)$이고, 오른쪽은 $K$의 원소로 계산한 것이므로 $K$에 든다. [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $\iota(|z|^2) = z \overline{z} \in K$이다. $i \in K$이면 [[square-root-of-a-complex-number-formula|복소수의 제곱근 공식]]의 (2)에 의해 $\iota(\operatorname{Im} z) \in K$이다.
:::

## 예시와 반례

:::example[$\iota(\mathbb{Q})$에 $i$를 붙인 체]
$F = \iota(\mathbb{Q})$라 합시다. (2)에 의해 $F$는 켤레에 닫혀 있습니다. $i^2 = -1 = \iota(-1) \in F$이므로 [[degree-two-extension|차수가 2인 확대]]의 (2)에 의해 $i$는 $F$ 위에서 대수적이고, [[complex-conjugate|켤레복소수]]의 (1)에 의해 $\overline{i} = -i$이며 이것은 $F(i)$의 원소입니다. (3)의 (i)을 $n = 1$, $\alpha_1 = i$에 쓰면 $F(i)$는 켤레에 닫혀 있습니다.

같은 까닭으로 $F(\iota(\sqrt{2}), i)$도 켤레에 닫혀 있습니다. $\iota(\sqrt{2})^2 = \iota(2) \in F$이므로 $\iota(\sqrt{2})$는 $F$ 위에서 대수적이고, 실수인 복소수이므로 켤레복소수의 (4)에 의해 $\overline{\iota(\sqrt{2})} = \iota(\sqrt{2})$이며, $\overline{i} = -i$이기 때문입니다.

$F(i)$에는 실수가 아닌 복소수 $i$가 있으므로 (2)로는 이 결론을 얻지 못합니다. 켤레에 닫힌 부분체는 실수축 위에만 있을 필요가 없고, 실수축에 대해 대칭이면 됩니다.
:::

:::example[(3)의 (ii)로 올린 탑: $d = 2i$]
$K = F(i)$($F = \iota(\mathbb{Q})$)는 앞 예처럼 켤레에 닫혀 있고 $d = 2i \in K$입니다. $(1 + i)^2 = 1 + 2i + i^2 = 2i$이고 $(1 - i)^2 = 1 - 2i + i^2 = -2i = \overline{d}$이므로 $\beta = 1 + i$, $\beta' = 1 - i$로 잡을 수 있습니다. 두 수가 이미 $K$에 있으므로 $K(\beta, \beta') = K$이고, 두 단계 모두 차수가 $1$입니다. $\overline{\beta} = 1 - i = \beta'$입니다.
:::

:::counterexample[켤레에 닫힌 체에 원소 하나를 붙이면 닫힘이 깨질 수 있다]
$F = \iota(\mathbb{Q})$는 켤레에 닫혀 있습니다. 그러나 $F$에 원소 하나를 붙인 체가 켤레에 닫혀 있지 않을 수 있습니다.

$c = \iota(\sqrt[3]{2})$로 두고([[nth-root|실수의 n제곱근]]), $\varepsilon = -1/2 + (\sqrt{3}/2)i$, $w = c\varepsilon$이라 합시다. 계산하면
$$
\begin{gathered}
\varepsilon^2 = \tfrac{1}{4} - \tfrac{3}{4} - \tfrac{\sqrt{3}}{2} i = \overline{\varepsilon}, \\
\varepsilon \overline{\varepsilon} = \tfrac{1}{4} + \tfrac{3}{4} = 1
\end{gathered}
$$
이므로 $\varepsilon^3 = \varepsilon \overline{\varepsilon} = 1$이고 $w^3 = c^3 \varepsilon^3 = \iota(2)$입니다. 또 $\varepsilon^2 + \varepsilon + 1 = \overline{\varepsilon} + \varepsilon + 1 = -1 + 1 = 0$입니다. [[quadratic-tower-examples|이차 탑의 예]]의 (4)에 의해 $w$는 $F$ 위에서 대수적이고 $K = F(w)$에 대해 $[K : F] = 3$입니다.

$\overline{w} \in K$라고 해 봅시다. $c$는 실수인 복소수이므로 켤레복소수의 (2), (4)에 의해 $\overline{w} = c\overline{\varepsilon}$이고, $\varepsilon^{-1} = \overline{\varepsilon}$이므로
$$
\overline{w}\, w^{-1} = \overline{\varepsilon}\, \varepsilon^{-1} = \overline{\varepsilon}^{\,2} = \overline{\varepsilon^2} = \overline{\overline{\varepsilon}} = \varepsilon
$$
이고, 따라서 $\varepsilon \in K$입니다. $\operatorname{Im} \varepsilon = \sqrt{3}/2 \ne 0$이므로 $\varepsilon$은 실수인 복소수가 아니고, [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)에 의해 $F$의 원소는 모두 실수인 복소수이므로 $\varepsilon \notin F$입니다. $\varepsilon$은 $F$의 계수로 된 방정식 $\varepsilon^2 + \varepsilon + 1 = 0$을 만족하므로 [[degree-two-extension|차수가 2인 확대]]의 (4)에 의해 $[F(\varepsilon) : F]$는 $1$이거나 $2$이고, [[simple-algebraic-extension|단순 대수적 확대]]의 (4)에 의해 $1$이 아니므로 $2$입니다. 단순 대수적 확대의 (1)에 의해 $F(\varepsilon) \subseteq K$이므로 [[tower-law|차수의 곱셈 공식]]의 (3)의 (i)에 의해 $2 = [F(\varepsilon) : F]$는 $[K : F] = 3$을 나눠야 하는데, 그렇지 않습니다. 따라서 $\overline{w} \notin K$이고, $K = F(w)$는 켤레에 닫혀 있지 않습니다.
:::

## 확인 질문

:::check[$K$가 켤레에 닫혀 있으면 $K$의 모든 원소는 실수인 복소수인가?]
아닙니다. 첫째 예의 $\iota(\mathbb{Q})(i)$는 켤레에 닫혀 있지만 실수가 아닌 복소수 $i$를 원소로 가집니다. (2)는 거꾸로, 원소가 모두 실수인 복소수이면 켤레에 닫혀 있다는 것입니다.
:::

:::check[켤레에 닫힌 두 부분체 $K_1$, $K_2$의 교집합은 켤레에 닫혀 있는가?]
그렇습니다. [[subfield|부분체]]의 (5)의 (ii)에 의해 $K_1 \cap K_2$는 $\mathbb{C}$의 부분체입니다. $z \in K_1 \cap K_2$이면 $\overline{z} \in K_1$이고 $\overline{z} \in K_2$이므로 $\overline{z} \in K_1 \cap K_2$입니다.
:::
