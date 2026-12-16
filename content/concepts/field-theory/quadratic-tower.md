---
title: 이차 탑
title_en: Quadratic Towers
aliases: [이차 탑 안에 있다, 제곱근 탑, 반복된 이차 확대, iterated quadratic extension, quadratic tower, tower of quadratic extensions]
kind: definition
field: field-theory
msc: ["12F05"]
level: undergrad
summary: "ℂ 의 부분체 F 의 근호 탑 가운데 지수가 모두 2 인 것을 F 의 이차 탑이라 하고, 꼭대기가 z 를 원소로 갖는 F 의 이차 탑이 있을 때 z 가 F 위의 이차 탑 안에 있다고 한다. 한 단계의 차수는 1 이거나 2 이고, 거꾸로 이웃한 차수가 1 이거나 2 인 부분체의 사슬은 근호를 골라 이차 탑으로 만들 수 있다."
requires: [function, mathematical-induction, ring, field, polynomial-ring, evaluation-homomorphism, subfield, extension-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, finite-extension-is-algebraic, tower-law, complex-number, complex-field, radical-extension, degree-two-extension]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, iterated quadratic 의 정의 (p.78), Lemma 5.3.8 의 증명 끝 문장 (p.79), Proposition 5.3.9 의 증명 끝 문단 (p.81); 5.1절, Example 5.1.15 (p.71)"
    checked: original
    note: "출처의 정의(p.78)는 ℝ 의 부분체 K 에 대하여 'the extension K : Q is iterated quadratic if there is some finite sequence of subfields Q = K_0 ⊆ K_1 ⊆ ⋯ ⊆ K_n = K such that [K_i : K_{i−1}] = 2 for all i' 로, 밑체가 ℚ 이고 단계마다 차수가 정확히 2 인 부분체의 사슬로 정한다. 이 항목은 ℂ 의 아무 부분체 F 를 밑체로 두고, 사슬 대신 제곱이 앞 체에 드는 원소의 열로 정하며, 차수가 1 인 단계를 허락한다. 출처 Lemma 5.3.8 의 증명 끝 문장(p.79)은 차수가 1 또는 2 인 사슬에서 'An extension of degree 1 is an equality, so by ignoring repeats' 로 출처의 정의에 맞추고, Proposition 5.3.9 의 증명 끝 문단(p.81)도 차수가 1 인 경우와 2 인 경우를 나눈다. 이 항목의 (3)은 차수가 1 또는 2 인 사슬을 그대로 이차 탑으로 만드는 진술이다. 예시 '$\\sqrt{2}$와 $i$를 붙인 탑' 은 출처 Example 5.3.2(p.78)의 사슬 ℚ ⊆ ℚ(√2) ⊆ ℚ(√2, √3) ⊆ ⋯ 와 첫 단계가 같은 예이고, 그 꼭대기 ℚ(√2, i) 는 출처 Example 5.1.15(p.71)가 {a + b√2 + ci + d√2 i : a, b, c, d ∈ Q} 로 쓰는 체이다."
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, Theorem 21.43 과 그 앞의 계산 (p.273); 21.2절 Splitting Fields, Example 21.29 (p.268)"
    checked: original
    note: "출처 Theorem 21.43(p.273)은 작도할 수 있는 실수를 체의 열 'Q = F_0 ⊂ F_1 ⊂ ⋯ ⊂ F_k such that F_i = F_{i−1}(√α_i) with α_i ∈ F_i' 로 특징짓는다. 이 항목의 이차 탑은 이 열에서 √α_i 를 근호 β_i 로 바꾼 것이다. 출처가 적은 'α_i ∈ F_i' 는 α_i = (√α_i)² 이므로 늘 참이고, 뜻이 있으려면 α_i ∈ F_{i−1} 이어야 한다. 출처의 √ 는 실수의 제곱근이므로 α_i ≥ 0 도 함께 필요한데, Theorem 21.43 의 진술은 이것을 적지 않는다(Lemma 21.42 앞의 계산(p.273)은 α = B² − 4AC > 0 이라 적는다). 이 항목의 정의는 β_i² ∈ F_{i−1} 이고 β_i 는 아무 복소수이다. 예시 '$\\sqrt{2}$와 $i$를 붙인 탑' 의 꼭대기 ℚ(√2, i) 는 출처 Example 21.29(p.268)가 x⁴ + 2x² − 8 의 분해체로 드는 체이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(차수 진술의 r = 0 경계, 출처 위치·강의 소개 대조)"
updated: 2026-12-16
---

:::statement
[[field|체]]는 [[field|가역원과 체]]의 뜻이고, 부분체는 [[subfield|부분체]], 확대체, 유한 확대, 차수 $[E : F]$는 [[extension-field|확대체]]의 것이다. 대수적은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]], 원소를 붙인 체 $F(\beta)$는 [[simple-algebraic-extension|단순 대수적 확대]], 여러 원소를 붙인 체 $F(\beta_1, \dots, \beta_k)$는 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)의 것이다. 체 $\mathbb{C}$는 [[complex-field|복소수체]]의 것이다. 근호 탑, 근호, 지수, 꼭대기, 근호 확대는 [[radical-extension|근호 확대]]의 것이다.

**이차 탑.** $F$가 $\mathbb{C}$의 부분체이고 $r$가 $0$ 이상인 정수라 하자. $F$의 길이 $r$인 근호 탑 가운데 지수 $n_1, \dots, n_r$이 모두 $2$인 것을 $F$의 길이 $r$인 **이차 탑**(quadratic tower)이라 한다. 지수가 모두 $2$이므로 지수는 적지 않는다. 곧 $\mathbb{C}$의 부분체의 열 $F_0, F_1, \dots, F_r$과 복소수의 열 $\beta_1, \dots, \beta_r$이 $F$의 길이 $r$인 이차 탑인 것은 정확히 다음이 성립할 때이다.

- $F_0 = F$이다.
- $1 \le i \le r$인 모든 $i$에서 $\beta_i^2 \in F_{i-1}$이고 $F_i = F_{i-1}(\beta_i)$이다.

근호 $\beta_i$와 꼭대기 $F_r$은 근호 탑의 것이다. $r = 0$이면 탑은 $F_0 = F$ 하나이고 꼭대기는 $F$이다.

**이차 탑 안에 있다.** $F$가 $\mathbb{C}$의 부분체이고 $z$가 복소수일 때, $z$가 **$F$ 위의 이차 탑 안에 있다**는 것은 정확히 꼭대기가 $z$를 원소로 갖는 $F$의 이차 탑이 있을 때이다.

다음이 성립한다. (1), (2), (5)에서 $F_0, \dots, F_r$, $\beta_1, \dots, \beta_r$은 $\mathbb{C}$의 부분체 $F$의 이차 탑이다.

1. (근호 탑의 성질) 이차 탑은 근호 탑이므로 [[radical-extension|근호 확대]]의 (1)이 그대로 성립한다. 곧 $\beta_1, \dots, \beta_r$은 모두 $F$ 위에서 대수적이고, $0 \le j \le i \le r$이면 $F_j \subseteq F_i$이며, $0 \le i \le r$인 모든 $i$에서 $F_i = F(\beta_1, \dots, \beta_i)$이고, 꼭대기 $F_r$은 $F$의 유한 확대이며 $F$의 근호 확대이다.
2. (한 단계의 차수) $1 \le i \le r$이면 $F_i$는 $F_{i-1}$의 유한 확대이고 $[F_i : F_{i-1}]$은 $1$이거나 $2$이다. $[F_i : F_{i-1}] = 1$인 것은 정확히 $\beta_i \in F_{i-1}$일 때이고, 정확히 $F_i = F_{i-1}$일 때이다.
3. (차수가 $1$ 또는 $2$인 사슬) $r$가 $0$ 이상인 정수이고, $\mathbb{C}$의 부분체의 열 $K_0, K_1, \dots, K_r$이 $K_0 = F$이며, $1 \le i \le r$인 모든 $i$에서 $K_{i-1} \subseteq K_i$이고 $K_i$는 $K_{i-1}$의 유한 확대이며 $[K_i : K_{i-1}]$이 $1$이거나 $2$라 하자. 그러면 복소수의 열 $\beta_1, \dots, \beta_r$이 있어 $K_0, \dots, K_r$과 $\beta_1, \dots, \beta_r$은 $F$의 길이 $r$인 이차 탑이다. 특히 $K_r$의 모든 원소는 $F$ 위의 이차 탑 안에 있다.
4. (밑체의 원소) $F$의 모든 원소는 $F$ 위의 이차 탑 안에 있다(길이 $0$인 탑).
5. (잘라 내기) $0 \le j \le r$이면, $k \in \{0, \dots, r - j\}$마다 $F_{j+k}$로 둔 열과 $k \in \{1, \dots, r - j\}$마다 $\beta_{j+k}$로 둔 열은 $F_j$의 길이 $r - j$인 이차 탑이다.
:::

:::english
Fields are as in "Units and Fields"; subfields, extension fields, finite extensions and the degree $[E : F]$ are as in the entries on subfields and extension fields. Algebraic elements are as in "Algebraic Elements and Minimal Polynomials", $F(\beta)$ as in "Simple Algebraic Extensions", and $F(\beta_1, \dots, \beta_k)$ as in (1) of "Finite Extensions and Algebraic Extensions". The field $\mathbb{C}$ is as in "The Field of Complex Numbers". Radical towers, radicals, exponents, tops and extensions by radicals are as in "Extensions by Radicals".

**Quadratic tower.** Let $F$ be a subfield of $\mathbb{C}$ and $r$ an integer with $r \ge 0$. A radical tower of $F$ of length $r$ all of whose exponents $n_1, \dots, n_r$ equal $2$ is called a **quadratic tower** of $F$ of length $r$. Since all exponents are $2$ we do not write them. Thus a sequence of subfields $F_0, F_1, \dots, F_r$ of $\mathbb{C}$ together with a sequence of complex numbers $\beta_1, \dots, \beta_r$ is a quadratic tower of $F$ of length $r$ exactly when

- $F_0 = F$, and
- for every $i$ with $1 \le i \le r$, $\beta_i^2 \in F_{i-1}$ and $F_i = F_{i-1}(\beta_i)$.

The radicals $\beta_i$ and the top $F_r$ are those of the radical tower. If $r = 0$, the tower is $F_0 = F$ alone and its top is $F$.

**Lying in a quadratic tower.** For a subfield $F$ of $\mathbb{C}$ and a complex number $z$, we say that $z$ **lies in a quadratic tower over $F$** exactly when there is a quadratic tower of $F$ whose top contains $z$.

The following hold. In (1), (2) and (5), $F_0, \dots, F_r$, $\beta_1, \dots, \beta_r$ is a quadratic tower of a subfield $F$ of $\mathbb{C}$.

1. (Properties of radical towers) A quadratic tower is a radical tower, so (1) of "Extensions by Radicals" applies. That is, $\beta_1, \dots, \beta_r$ are all algebraic over $F$; if $0 \le j \le i \le r$ then $F_j \subseteq F_i$; $F_i = F(\beta_1, \dots, \beta_i)$ for every $i$ with $0 \le i \le r$; and the top $F_r$ is a finite extension of $F$ and an extension of $F$ by radicals.
2. (Degree of one step) If $1 \le i \le r$, then $F_i$ is a finite extension of $F_{i-1}$ and $[F_i : F_{i-1}]$ is $1$ or $2$. Moreover $[F_i : F_{i-1}] = 1$ exactly when $\beta_i \in F_{i-1}$, and exactly when $F_i = F_{i-1}$.
3. (Chains of degree $1$ or $2$) Let $r \ge 0$ be an integer and let $K_0, K_1, \dots, K_r$ be subfields of $\mathbb{C}$ with $K_0 = F$ such that for every $i$ with $1 \le i \le r$, $K_{i-1} \subseteq K_i$, $K_i$ is a finite extension of $K_{i-1}$, and $[K_i : K_{i-1}]$ is $1$ or $2$. Then there is a sequence of complex numbers $\beta_1, \dots, \beta_r$ such that $K_0, \dots, K_r$ together with $\beta_1, \dots, \beta_r$ is a quadratic tower of $F$ of length $r$. In particular every element of $K_r$ lies in a quadratic tower over $F$.
4. (Elements of the base) Every element of $F$ lies in a quadratic tower over $F$ (the tower of length $0$).
5. (Truncation) If $0 \le j \le r$, then the sequence $F_{j+k}$ for $k \in \{0, \dots, r - j\}$ together with the sequence $\beta_{j+k}$ for $k \in \{1, \dots, r - j\}$ is a quadratic tower of $F_j$ of length $r - j$.
:::

## 직관

이차 탑은 "제곱근을 하나씩, 유한 번 붙여 가는 일"을 기록한 것입니다. 단계마다 앞 체의 원소 $d$를 하나 골라 $\beta^2 = d$인 복소수 $\beta$를 붙입니다. 근호 탑에서는 $\beta^n$이 앞 체에 들면 되었지만, 이차 탑은 그 지수를 모두 $2$로 묶어 둔 것입니다. 이차방정식 하나를 푸는 일이 대수적으로는 제곱근 하나를 붙이는 일이므로([[degree-two-extension|차수가 2인 확대]]의 (4)), 이차 탑은 이차방정식을 유한 번 차례로 풀어 얻는 수를 담습니다.

이 정의는 차수가 $1$인 단계를 막지 않습니다. 붙인 $\beta_i$가 이미 앞 체에 있으면 그 단계에서는 체가 늘지 않습니다((2)). 이렇게 두면 탑을 만들 때 "새 원소가 정말 새로운가"를 따지지 않아도 되어 편합니다. 반대로 이차 탑의 꼭대기의 차수를 셀 때는 차수가 $1$인 단계가 있을 수 있다는 것을 잊지 않아야 합니다. (3)은 거꾸로, 근호를 적지 않고 차수만 $1$ 또는 $2$인 사슬이 주어지면 근호를 골라 이차 탑으로 만들 수 있다는 것입니다. 차수가 $2$인 단계마다 [[degree-two-extension|차수가 2인 확대]]의 (1)이 제곱이 앞 체에 드는 원소를 줍니다.

## 증명

:::idea
(1)과 (5)는 근호 탑의 성질을 지수 $2$에 쓴 것이다. (2)는 차수가 2인 확대의 (2)이다. (3)은 사슬의 길이에 대한 귀납으로 근호를 하나씩 정한다.
:::

:::hint
(3)에서 $[K_i : K_{i-1}] = 1$인 단계의 근호로는 $\beta_i = 0$을 쓰면 됩니다. $0^2 = 0 \in K_{i-1}$이고 $K_{i-1}(0) = K_{i-1}$입니다.
:::

:::proof
**1.** 이차 탑은 지수가 모두 $2$인 근호 탑이므로 [[radical-extension|근호 확대]]의 (1)의 (ii), (iii)이 그대로 성립한다. 꼭대기 $F_r$은 그 자체가 꼭대기가 $F_r$인 근호 탑을 가지므로 근호 확대의 정의에 의해 $F$의 근호 확대이다.

**2.** $\beta_i^2 \in F_{i-1}$이고 $F_{i-1}$은 $\mathbb{C}$의 부분체이므로, [[degree-two-extension|차수가 2인 확대]]의 (2)를 $K = F_{i-1}$, $\beta = \beta_i$로 두고 쓰면 $F_i = F_{i-1}(\beta_i)$는 $F_{i-1}$의 유한 확대이고 $[F_i : F_{i-1}]$은 $1$이거나 $2$이며((iii)), 차수가 $1$인 것은 정확히 $\beta_i \in F_{i-1}$일 때이고 정확히 $F_{i-1}(\beta_i) = F_{i-1}$일 때이다((i)).

**3.** $r$에 대한 수학적 귀납법으로, "$\mathbb{C}$의 부분체의 열 $K_0, \dots, K_r$이 가정을 만족하면 복소수의 열 $\beta_1, \dots, \beta_r$이 있어 $K_0, \dots, K_r$과 $\beta_1, \dots, \beta_r$이 $F$의 이차 탑이다"를 보인다.

$r = 0$이면 탑은 $K_0 = F$ 하나이고 이차 탑의 정의를 만족한다.

$r \ge 1$이고 길이 $r - 1$에서 성립한다고 하자. $K_0, \dots, K_r$이 가정을 만족하면 $K_0, \dots, K_{r-1}$도 길이 $r - 1$에서 가정을 만족하므로, 귀납 가정에 의해 $K_0, \dots, K_{r-1}$과 $\beta_1, \dots, \beta_{r-1}$이 $F$의 이차 탑인 복소수의 열 $\beta_1, \dots, \beta_{r-1}$이 있다. 마지막 단계에서 $\beta_r$을 다음과 같이 정한다.

- $[K_r : K_{r-1}] = 1$이면 [[extension-field|확대체]]의 (2)의 (ii)에 의해 $K_r = K_{r-1}$이다. $\beta_r = 0$으로 두면 $\beta_r^2 = 0 \in K_{r-1}$이고, $0 \in K_{r-1}$이므로 [[simple-algebraic-extension|단순 대수적 확대]]의 (4)에 의해 $K_{r-1}(\beta_r) = K_{r-1} = K_r$이다.
- $[K_r : K_{r-1}] = 2$이면 [[degree-two-extension|차수가 2인 확대]]의 (1)을 $K = K_{r-1}$, $L = K_r$로 두고 쓰면 $\beta^2 \in K_{r-1}$이고 $K_r = K_{r-1}(\beta)$인 복소수 $\beta$가 있다. $\beta_r = \beta$로 둔다.

어느 경우든 $\beta_r^2 \in K_{r-1}$이고 $K_r = K_{r-1}(\beta_r)$이므로, $\beta_1, \dots, \beta_r$로 $K_0, \dots, K_r$은 $F$의 길이 $r$인 이차 탑이다. 이것으로 귀납이 끝난다. 각 단계에서 쓰는 것은 "그런 $\beta$가 있다"는 것 하나뿐이다.

마지막 문장은 꼭대기가 $K_r$인 이 탑이 $K_r$의 모든 원소에 대하여 이차 탑 안에 있다는 정의를 만족한다는 것이다.

**4.** $F$ 하나로 된 길이 $0$인 열은 $F$의 이차 탑이고 꼭대기는 $F$이다.

**5.** [[radical-extension|근호 확대]]의 (2)의 (iii)에 의해 그 열은 $F_j$의 길이 $r - j$인 근호 탑이고, 지수는 원래 탑의 지수 $n_{j+k} = 2$이므로 이차 탑이다.
:::

## 예시와 반례

:::example[$\sqrt{2}$와 $i$를 붙인 탑]
$F = \iota(\mathbb{Q})$, $\beta_1 = \iota(\sqrt{2})$, $\beta_2 = i$로 두고 $F_1 = F(\beta_1)$, $F_2 = F_1(\beta_2)$라 하면 $\beta_1^2 = \iota(2) \in F$이고 $\beta_2^2 = -1 \in F_1$이므로, $F_0 = F$, $F_1$, $F_2$와 $\beta_1$, $\beta_2$는 $F$의 길이 $2$인 이차 탑입니다. (1)에 의해 꼭대기는 $F_2 = \iota(\mathbb{Q})(\iota(\sqrt{2}), i)$입니다.
:::

:::counterexample[차수가 $1$인 단계가 있는 탑]
$F = \iota(\mathbb{Q})$, $\beta_1 = i$, $\beta_2 = 1 + i$로 두면 $\beta_1^2 = -1 \in F$이고 $\beta_2^2 = 2i \in F(i)$이므로 $F$, $F(i)$, $F(i)(1 + i)$와 $\beta_1$, $\beta_2$는 $F$의 길이 $2$인 이차 탑입니다. 그런데 $1 + i \in F(i)$이므로 (2)에 의해 둘째 단계의 차수는 $1$이고 $F(i)(1 + i) = F(i)$입니다. 이 탑의 길이는 $2$이지만 꼭대기 $F(i)$의 $F$ 위의 차수는 $2$입니다. 이차 탑의 꼭대기의 차수가 $2^{\text{길이}}$라고 말할 수는 없습니다.
:::

## 확인 질문

:::check[$z$가 $F$ 위의 이차 탑 안에 있으면 $z$는 $F$ 위에서 대수적인가?]
그렇습니다. 꼭대기 $F_r$이 $z$를 원소로 갖는 $F$의 이차 탑을 잡으면 (1)에 의해 $F_r$은 $F$의 유한 확대이고, [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)에 의해 $F_r$의 모든 원소는 $F$ 위에서 대수적입니다.
:::

:::check[$F = \iota(\mathbb{Q})$이고 $\beta_1 = 2$이면 $F$, $F(\beta_1)$과 $\beta_1$은 이차 탑인가? 그 꼭대기는 무엇인가?]
이차 탑입니다. $\beta_1 = \iota(2)$이고 $\beta_1^2 = \iota(4) \in F$입니다. $\beta_1 \in F$이므로 (2)에 의해 $F(\beta_1) = F$이고, 꼭대기는 $F$ 자신입니다. 근호가 앞 체에 이미 있어도 정의에 어긋나지 않습니다.
:::
