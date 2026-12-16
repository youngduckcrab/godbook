---
title: 작도할 수 있는 점은 이차 탑 안에 있다
title_en: Constructible Points Lie in Quadratic Towers
aliases: [작도할 수 있는 점의 차수, 작도 가능성의 필요조건, constructible numbers have degree a power of two]
kind: theorem
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "켤레와 제곱근에 닫힌 ℂ 의 부분체가 Σ 를 품으면 Σ 에서 작도할 수 있는 점은 모두 그 부분체에 든다. 그래서 켤레에 닫힌 부분체 F 가 Σ 를 품으면 Σ 에서 작도할 수 있는 점은 F 위의 이차 탑 안에 있고, 작도할 수 있는 점은 ι(ℚ) 위에서 대수적이며 그 차수는 2 의 거듭제곱이다."
requires: [field, subfield, extension-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, complex-number, complex-field, complex-conjugate, splitting-fields-in-complex-numbers, quadratic-tower, degree-in-a-quadratic-tower, quadratic-tower-examples, lines-and-circles-through-points, constructible-point, conjugation-closed-subfield, intersections-lie-in-a-quadratic-extension]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Proposition 5.3.9 와 그 증명, Theorem 5.3.10 (pp.80–81), Proposition 5.3.12 의 증명 (p.81), Proposition 5.3.13 의 증명, Digression 5.3.14 (p.82)"
    checked: original
    note: "출처 Proposition 5.3.9(p.80)는 {(0, 0), (1, 0)} 에서 작도할 수 있는 점 (x, y) 의 두 좌표를 함께 품는 ℚ 의 'iterated quadratic extension' 이 있다고 진술하고, 작도의 단계 수 n 에 대한 귀납으로 증명한다. 귀납 단계에서 앞 점들의 좌표를 모두 품는 탑 하나를 Lemma 5.3.8 로 만든 뒤 그 위에서 deg_L(x) ∈ {1, 2} 를 보인다. Theorem 5.3.10(p.81)은 x 와 y 가 ℚ 위에서 대수적이고 그 차수가 2 의 거듭제곱이라고 진술한다. 이 항목은 출처의 좌표 대신 복소수 z 를 다루고, 탑들을 잇는 일을 '이차 탑 안에 있는 수 전체가 켤레와 제곱근에 닫힌 부분체' 라는 사실(켤레에 닫힌 부분체 (4))에 맡겨, 귀납을 그 부분체 안에서 한다. 출처는 처음 점의 집합을 {(0, 0), (1, 0)} 로 정한다(p.80, 'for simplicity'). 출처 Digression 5.3.14(p.82)는 Stewart 의 책을 들어, 평면을 ℂ 로 보면 0 과 1 에서 작도할 수 있는 점 전체가 제곱근에 닫힌 ℂ 의 가장 작은 부분체이고 'the set of complex numbers contained in some iterated quadratic extension of Q' 로도 쓸 수 있다고 적는다. 이 항목의 (3)은 그 가운데 작도할 수 있는 점이 이차 탑 안에 있다는 한쪽이다. 예시 '$2$의 세제곱근은 작도할 수 없다' 는 출처 Proposition 5.3.12 의 증명(p.81)의 마지막 단계(deg_Q(∛2) = 3 은 2 의 거듭제곱이 아니다)와 같은 발상이고, 같은 증명이 거리가 ∛2 인 두 점 A, B 에서 점 (∛2, 0) 을 작도하는 것은 반례 '처음 점이 $F$에 없는 예' 의 Σ = {0, 1, ι(∛2)} 에서 ι(∛2) 를 작도하는 것과 같은 상황이다. (4)의 초월적인 경우는 출처 Proposition 5.3.13 의 증명(p.82)이 √π 를 작도할 수 있으면 Theorem 5.3.10 에 의해 π 가 대수적이어야 한다는 것으로 원적 문제의 불가능성을 보이는 것과 같은 논법이다."
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, Theorem 21.43 과 Corollary 21.44 (p.273), Doubling the cube 문단과 Squaring the circle 문단 (p.274); 21.5절 Exercises, 연습문제 8 (p.276)"
    checked: original
    note: "출처 Theorem 21.43 은 실수 α 가 작도할 수 있는 수인 것을 ℚ = F₀ ⊂ F₁ ⊂ ⋯ ⊂ F_k, F_i = F_{i−1}(√α_i) 인 체의 열로 판정하고 'In particular, there exists an integer k > 0 such that [ℚ(α) : ℚ] = 2^k' 라고 적는다. 출처의 식에는 다음이 있다. 'α_i ∈ F_i' 라고 적는데 √α_i 를 F_{i−1} 에 붙이므로 α_i ∈ F_{i−1} 이어야 뜻이 맞다. 증명의 '[F_k : Q] = ⋯ = 2^k' 는 각 단계의 차수가 2 일 때만 맞고, 유리수 α 는 [ℚ(α) : ℚ] = 1 = 2⁰ 이라 'k > 0' 이 성립하지 않는다. Corollary 21.44 는 작도할 수 있는 수 전체의 체가 ℚ 의 대수적 확대라고 진술한다. 이 항목의 (4)는 차수 2^j 의 j 가 0 일 수 있게 진술한다. 예시 '$2$의 세제곱근은 작도할 수 없다' 는 출처 p.274 의 정육면체 배적 문단이 ∛2 가 기약 x³ − 2 의 근이라 [ℚ(∛2) : ℚ] = 3 이고 'This is impossible, since 3 is not a power of 2' 라고 하는 것과 같은 발상이고, 21.5절 연습문제 8(p.276)은 같은 발상을 3 의 세제곱근에 쓰는 문제(부피가 세 배인 정육면체)이다. 같은 쪽의 원적 문단은 π 와 √π 가 초월수라서 작도할 수 없다고 하고, 이것이 (4)의 초월적인 경우이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 Judson 정리 21.43 의 오식 대조, 바로 작도할 수 있는 점의 셈과 ω₈ 의 차수, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
작도할 수 있는 점, 작도 열, $\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]], 켤레에 닫혀 있다는 것은 [[conjugation-closed-subfield|켤레에 닫힌 부분체]], 이차 탑과 "$F$ 위의 이차 탑 안에 있다"는 [[quadratic-tower|이차 탑]]의 것이다. 대수적, 원소의 차수는 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]], $F(z)$는 [[simple-algebraic-extension|단순 대수적 확대]], 차수 $[F(z) : F]$는 [[extension-field|확대체]]의 것이다. $\Sigma$는 $\mathbb{C}$의 부분집합이다.

1. (켤레와 제곱근에 닫힌 부분체) $K$가 켤레에 닫힌 $\mathbb{C}$의 부분체이고, "$x \in K$이고 $w^2 = x$인 모든 복소수 $w$가 $K$에 든다"를 만족하며, $\Sigma \subseteq K$라 하자. 그러면 $\Sigma$에서 작도할 수 있는 점은 모두 $K$의 원소이다.
2. (이차 탑) $F$가 켤레에 닫힌 $\mathbb{C}$의 부분체이고 $\Sigma \subseteq F$이면, $\Sigma$에서 작도할 수 있는 점은 모두 $F$ 위의 이차 탑 안에 있다.
3. (작도할 수 있는 점) $z \in \operatorname{Con}$이면 $z$는 $\iota(\mathbb{Q})$ 위의 이차 탑 안에 있다.
4. (차수) $z \in \operatorname{Con}$이면 $z$는 $\iota(\mathbb{Q})$ 위에서 대수적이고, $[\iota(\mathbb{Q})(z) : \iota(\mathbb{Q})] = 2^j$인 $0$ 이상인 정수 $j$가 있다. 따라서 복소수 $z$가 $\iota(\mathbb{Q})$ 위에서 초월적이거나, 대수적이지만 그 차수가 $0$ 이상인 어떤 정수 $j$에 대해서도 $2^j$가 아니면 $z \notin \operatorname{Con}$이다.
:::

:::english
Constructible points, construction sequences and $\operatorname{Con}$ are as in "Constructible Points"; being closed under conjugation is as in "Subfields Closed Under Complex Conjugation"; quadratic towers and "lies in a quadratic tower over $F$" are as in "Quadratic Towers". Algebraic elements and degrees of elements are as in "Algebraic Elements and Minimal Polynomials", $F(z)$ as in "Simple Algebraic Extensions", and the degree $[F(z) : F]$ as in "Extension Fields". $\Sigma$ is a subset of $\mathbb{C}$.

1. (Subfields closed under conjugation and square roots) Let $K$ be a subfield of $\mathbb{C}$ closed under conjugation such that every complex number $w$ with $w^2 = x$ for some $x \in K$ lies in $K$, and suppose $\Sigma \subseteq K$. Then every point constructible from $\Sigma$ belongs to $K$.
2. (Quadratic towers) If $F$ is a subfield of $\mathbb{C}$ closed under conjugation and $\Sigma \subseteq F$, then every point constructible from $\Sigma$ lies in a quadratic tower over $F$.
3. (Constructible points) If $z \in \operatorname{Con}$, then $z$ lies in a quadratic tower over $\iota(\mathbb{Q})$.
4. (Degree) If $z \in \operatorname{Con}$, then $z$ is algebraic over $\iota(\mathbb{Q})$ and $[\iota(\mathbb{Q})(z) : \iota(\mathbb{Q})] = 2^j$ for some integer $j \ge 0$. Consequently, if a complex number $z$ is transcendental over $\iota(\mathbb{Q})$, or algebraic with degree not equal to $2^j$ for any integer $j \ge 0$, then $z \notin \operatorname{Con}$.
:::

## 직관

[[intersections-lie-in-a-quadratic-extension|교점은 이차 확대 안에 있다]]는 작도 한 번에 대한 말입니다. 켤레에 닫힌 체의 점들로 직선과 원을 그어 얻은 교점은 그 체에 제곱근 하나를 붙인 곳에 있고, 체가 제곱근에 닫혀 있으면 교점은 체를 벗어나지 않습니다. 작도 열은 작도를 유한 번 되풀이한 것이므로, 켤레와 제곱근에 닫힌 체 $K$가 처음 점들을 품으면 작도 열의 점이 하나씩 차례로 $K$에 들어갑니다. 이것이 (1)입니다.

(2)는 $K$로 "$F$ 위의 이차 탑 안에 있는 수 전체" $S$를 쓴 것입니다. [[conjugation-closed-subfield|켤레에 닫힌 부분체]]의 (4)가 $S$가 켤레와 제곱근에 닫힌 부분체라는 것을 이미 보였으므로, 서로 다른 점의 탑들을 하나로 잇는 일을 증명 안에서 다시 할 필요가 없습니다. (3)은 $F = \iota(\mathbb{Q})$, $\Sigma = \{0, 1\}$인 경우이고, (4)는 이차 탑 안의 수의 차수가 $2$의 거듭제곱이라는 것을 더한 것입니다.

(4)는 작도할 수 있으려면 반드시 성립해야 하는 조건입니다. 거꾸로 차수가 $2$의 거듭제곱인 수가 모두 작도할 수 있는지는 이 항목이 말하지 않습니다.

## 증명

:::idea
(1)은 작도 열의 길이에 대한 귀납이다. 앞의 점들이 모두 $K$에 있으면 다음 점은 $K$의 점들에서 바로 작도한 점이므로 교점 정리의 (4)에 의해 $K$에 있다. (2)는 (1)을 $F$ 위의 이차 탑 안의 수 전체에 쓰고, (3), (4)는 (2)와 이차 탑 안의 수의 차수에서 나온다.
:::

:::proof
**1.** $z$가 $\Sigma$에서 작도할 수 있는 점이라 하고, $\Sigma$에서 $z$에 이르는 작도 열 $z_1, \dots, z_m$을 잡는다. $0 \le k \le m$인 정수 $k$에 대하여 명제 $P(k)$를 "$1 \le l \le k$인 모든 $l$에서 $z_l \in K$이다"라 하고 $k$에 대한 귀납으로 $P(k)$를 보인다.

$P(0)$은 조건을 만족하는 $l$이 없으므로 성립한다. $1 \le k \le m$이고 $P(k - 1)$이 성립한다고 하자. 작도 열의 정의에 의해 $z_k \in \Sigma$이거나, $z_k$가 $\Sigma \cup \{z_1, \dots, z_{k-1}\}$에서 바로 작도할 수 있는 점이다. 앞의 경우는 $\Sigma \subseteq K$이므로 $z_k \in K$이다. 뒤의 경우는 $\Sigma \subseteq K$이고 $P(k - 1)$에 의해 $\Sigma \cup \{z_1, \dots, z_{k-1}\} \subseteq K$이므로, [[intersections-lie-in-a-quadratic-extension|교점은 이차 확대 안에 있다]]의 (4)를 이 집합에 쓰면 ($K$가 켤레에 닫혀 있고 (3)의 조건을 만족하므로) $z_k \in K$이다. 따라서 $P(k)$가 성립한다.

$P(m)$에 의해 $z = z_m \in K$이다.

**2.** $F$ 위의 이차 탑 안에 있는 복소수 전체의 집합을 $S$라 하자. [[conjugation-closed-subfield|켤레에 닫힌 부분체]]의 (4)에 의해 $S$는 켤레에 닫힌 $\mathbb{C}$의 부분체이고, $F \subseteq S$이며, $x \in S$이고 $w^2 = x$인 모든 복소수 $w$가 $S$에 든다. $\Sigma \subseteq F \subseteq S$이므로 (1)을 $K = S$에 쓰면, $\Sigma$에서 작도할 수 있는 점은 모두 $S$의 원소, 곧 $F$ 위의 이차 탑 안에 있다.

**3.** [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)에 의해 $\iota(\mathbb{Q})$는 $\mathbb{C}$의 부분체이고, 켤레에 닫힌 부분체의 (2)에 의해 켤레에 닫혀 있다. [[complex-field|복소수체]]의 (2)의 (i)에 의해 $0 = \iota(0)$, $1 = \iota(1)$이므로 $\{0, 1\} \subseteq \iota(\mathbb{Q})$이다. $\operatorname{Con}$은 $\{0, 1\}$에서 작도할 수 있는 점 전체이므로, (2)를 $F = \iota(\mathbb{Q})$, $\Sigma = \{0, 1\}$에 쓰면 된다.

**4.** (3)에 의해 $z$는 $\iota(\mathbb{Q})$ 위의 이차 탑 안에 있으므로, [[degree-in-a-quadratic-tower|이차 탑 안의 원소의 차수]]의 (4)에 의해 $z$는 $\iota(\mathbb{Q})$ 위에서 대수적이고 $[\iota(\mathbb{Q})(z) : \iota(\mathbb{Q})] = 2^j$인 $0$ 이상인 정수 $j$가 있다. 뒤의 문장은 이것의 대우이다.
:::

## 예시와 반례

:::example[$2$의 세제곱근은 작도할 수 없다]
$w^3 = 2$인 복소수 $w$를 생각합시다. [[quadratic-tower-examples|이차 탑의 예]]의 (4)에 의해 $w$는 $\iota(\mathbb{Q})$ 위에서 대수적이고 $[\iota(\mathbb{Q})(w) : \iota(\mathbb{Q})] = 3$입니다. $2^0 = 1$, $2^1 = 2$이고 $j \ge 2$이면 $2^j \ge 4$이므로 $3$은 어떤 $2^j$도 아닙니다. 따라서 (4)에 의해 $w \notin \operatorname{Con}$입니다. 특히 실수인 복소수 $\iota(\sqrt[3]{2})$는 작도할 수 있는 점이 아닙니다.
:::

:::counterexample[처음 점이 $F$에 없는 예]
(2)의 가정 $\Sigma \subseteq F$는 뺄 수 없습니다. $\Sigma = \{0, 1, \iota(\sqrt[3]{2})\}$, $F = \iota(\mathbb{Q})$라 합시다. [[constructible-point|작도할 수 있는 점]]의 (1)에 의해 $\iota(\sqrt[3]{2})$는 $\Sigma$에서 작도할 수 있는 점이지만, 위의 예처럼 $\iota(\mathbb{Q})$ 위의 어떤 이차 탑 안에도 없습니다.

이때 (2)는 다른 $F$로 쓸 수 있습니다. $\iota(\sqrt[3]{2})$는 위의 예처럼 $\iota(\mathbb{Q})$ 위에서 대수적이므로 $F = \iota(\mathbb{Q})(\iota(\sqrt[3]{2}))$를 둘 수 있습니다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)에 의해 $\iota(\mathbb{R})$는 $\iota(\mathbb{Q})$와 $\iota(\sqrt[3]{2})$를 품는 부분체이므로, [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $F \subseteq \iota(\mathbb{R})$이고 $F$의 원소는 모두 실수인 복소수입니다. 켤레에 닫힌 부분체의 (2)에 의해 $F$는 켤레에 닫혀 있고, $\Sigma \subseteq F$입니다. 따라서 $\Sigma$에서 작도할 수 있는 점은 모두 이 $F$ 위의 이차 탑 안에 있습니다.
:::

## 확인 질문

:::check[$\Sigma$가 원소 하나인 집합이면 $\Sigma$에서 작도할 수 있는 점은 무엇인가?]
$\Sigma = \{a\}$이면 $a \ne b$인 $a, b \in \Sigma$가 없으므로 $\Sigma$로 그은 직선과 원이 없고, 바로 작도할 수 있는 점도 없습니다. 작도 열의 첫 항 $z_1$은 $\Sigma$의 원소일 수밖에 없고, 귀납으로 모든 항이 $a$입니다. 따라서 작도할 수 있는 점은 $a$ 하나이고, 이것은 (1)에서 $K$가 $a$를 품기만 하면 결론이 성립한다는 것과 맞습니다.
:::

:::check[(4)의 $j$가 $0$인 작도할 수 있는 점은 어떤 점인가?]
$[\iota(\mathbb{Q})(z) : \iota(\mathbb{Q})] = 2^0 = 1$인 것은 [[simple-algebraic-extension|단순 대수적 확대]]의 (4)에 의해 정확히 $z \in \iota(\mathbb{Q})$일 때입니다. 예컨대 $0$, $1$이 그렇습니다. 그래서 (4)는 $j \ge 1$이 아니라 $j \ge 0$으로 진술합니다.
:::
