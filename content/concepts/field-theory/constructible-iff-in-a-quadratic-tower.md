---
title: 작도 가능성과 이차 탑
title_en: Constructibility and Quadratic Towers
aliases: [작도할 수 있는 점의 판정, 작도 가능성의 판정, characterization of constructible numbers]
kind: theorem
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "복소수 z 가 0 과 1 에서 작도할 수 있는 점인 것은 정확히 z 가 유리수를 옮긴 체 위의 이차 탑 안에 있을 때이다. 작도할 수 있는 점 전체는 제곱근에 닫힌 ℂ 의 부분체 가운데 가장 작은 것이고, 밑체를 작도할 수 있는 점으로 된 부분체로 바꾸어도 그 위의 이차 탑 안의 수는 모두 작도할 수 있다."
requires: [mathematical-induction, square-root-exists, subfield, simple-algebraic-extension, complex-number, complex-field, splitting-fields-in-complex-numbers, radical-extension, quadratic-tower, joining-quadratic-towers, quadratic-tower-examples, constructible-point, constructible-points-lie-in-quadratic-towers, constructible-numbers-form-a-field, square-roots-of-constructible-points]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, Theorem 21.43 과 그 증명 (p.273); 21.5절 Exercises, 연습문제 2(d) (p.276), 22 (p.277)"
    checked: original
    note: "출처 Theorem 21.43(p.273)은 실수 α 가 작도할 수 있는 수인 것이 정확히 ℚ = F₀ ⊂ F₁ ⊂ ⋯ ⊂ F_k, F_i = F_{i−1}(√α_i), α ∈ F_k 인 체의 열이 있을 때라고 'if and only if' 로 진술한다. 출처의 증명은 'The existence of the Fi's and the αi's is a direct consequence of Lemma 21.42' 로 시작하는 두 줄이고, 작도할 수 있는 수에서 체의 열을 얻는 방향만 다룬다. 체의 열에서 작도로 가는 방향은 증명에서 다루지 않는다. 이 항목은 그 방향을 '작도할 수 있는 점의 제곱근' 의 (2)와 탑의 길이에 대한 귀납으로 증명한다((4)와 (1)). 진술의 'α_i ∈ F_i' 는 √α_i 를 F_{i−1} 에 붙이므로 α_i ∈ F_{i−1} 이어야 뜻이 맞다(2단원 '작도할 수 있는 점은 이차 탑 안에 있다' 의 메모와 같은 지적이다). 출처는 실수 α 만 다루고, 이 항목은 ℂ 의 점 z 를 다룬다. 예 '$\\iota(\\sqrt{3}) + \\iota(\\sqrt{7})\\, i$의 이차 탑' 의 근호 √3, √7 은 연습문제 21.5.2(d)(p.276)의 체 Q(√3, √5, √7) 의 근호에 들어 있고, 연습문제 21.5.22(p.277)는 같은 두 수로 Q(√3, √7) = Q(√3 + √7) 을 보이라고 한다."
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Digression 5.3.14 (p.82); 4.3절, Warning 4.3.19 (p.64)"
    checked: original
    note: "출처 Digression 5.3.14(p.82)는 Stewart 의 책을 들어, 0 과 1 에서 작도할 수 있는 ℂ 의 점 전체가 'the smallest subfield of C closed under taking square roots' 이고 'the set of complex numbers contained in some iterated quadratic extension of Q' 로도 쓸 수 있다고 증명 없이 적는다. 앞의 것이 이 항목의 (3), 뒤의 것이 (1)과 (2)이다. 출처의 본문(Proposition 5.3.9, Theorem 5.3.10)은 작도할 수 있는 점의 좌표가 이차 탑 안에 있다는 방향만 증명한다. 반례 '$\\operatorname{Con}$에 포함되지 않는 밑체' 의 K = ι(ℚ)(w) 는 출처 Warning 4.3.19(p.64)가 t³ − 2 의 근 α_i 로 만드는 ℚ(α_i) 와 같은 체이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Judson 정리 21.43·Lemma 21.39 와 연습문제 겹침 대조, 제곱근 작도의 원과 예의 수치 다시 계산, x = 0 경계). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
작도할 수 있는 점과 $\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]]의 것이다. 이차 탑, 그 꼭대기, "$F$ 위의 이차 탑 안에 있다"는 [[quadratic-tower|이차 탑]]의 것이고, 함수 $\iota$와 $\iota(\mathbb{Q})$는 [[complex-field|복소수체]]와 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이다. 부분체는 [[subfield|부분체]]의 것이다.

1. (판정) 복소수 $z$에 대하여 $z \in \operatorname{Con}$인 것은 정확히 $z$가 $\iota(\mathbb{Q})$ 위의 이차 탑 안에 있을 때이다.
2. (같은 집합) [[joining-quadratic-towers|이차 탑 잇기]]의 (3)에서 $F = \iota(\mathbb{Q})$로 둔 집합, 곧 $\iota(\mathbb{Q})$ 위의 이차 탑 안에 있는 복소수 전체의 집합은 $\operatorname{Con}$과 같다. $\iota(\mathbb{Q})$의 모든 이차 탑의 꼭대기는 $\operatorname{Con}$에 포함된다.
3. (가장 작다) $K$가 $\mathbb{C}$의 부분체이고, "$x \in K$이고 $w^2 = x$인 모든 복소수 $w$가 $K$에 든다"를 만족한다고 하자. 그러면 $\operatorname{Con} \subseteq K$이다. $\operatorname{Con}$도 이 성질을 갖는 $\mathbb{C}$의 부분체이므로, $\operatorname{Con}$은 이 성질을 갖는 $\mathbb{C}$의 부분체 가운데 가장 작은 것이다.
4. (밑체를 키우기) $K$가 $\mathbb{C}$의 부분체이고 $K \subseteq \operatorname{Con}$이라 하자. 그러면 $K$의 모든 이차 탑의 꼭대기는 $\operatorname{Con}$에 포함된다. 따라서 $K$ 위의 이차 탑 안에 있는 복소수는 모두 $\operatorname{Con}$의 원소이다.
:::

:::english
Constructible points and $\operatorname{Con}$ are as in "Constructible Points". Quadratic towers, their tops, and "lies in a quadratic tower over $F$" are as in "Quadratic Towers", and the map $\iota$ and $\iota(\mathbb{Q})$ are as in "The Complex Field" and "Splitting Fields Inside ℂ". Subfields are as in "Subfields".

1. (Characterization) A complex number $z$ belongs to $\operatorname{Con}$ if and only if $z$ lies in a quadratic tower over $\iota(\mathbb{Q})$.
2. (The same set) The set of (3) of "Joining Quadratic Towers" with $F = \iota(\mathbb{Q})$, that is, the set of all complex numbers lying in a quadratic tower over $\iota(\mathbb{Q})$, equals $\operatorname{Con}$. The top of every quadratic tower of $\iota(\mathbb{Q})$ is contained in $\operatorname{Con}$.
3. (Smallest) Let $K$ be a subfield of $\mathbb{C}$ satisfying "every complex number $w$ with $x \in K$ and $w^2 = x$ belongs to $K$". Then $\operatorname{Con} \subseteq K$. Since $\operatorname{Con}$ is also a subfield of $\mathbb{C}$ with this property, $\operatorname{Con}$ is the smallest subfield of $\mathbb{C}$ with this property.
4. (Enlarging the base field) Let $K$ be a subfield of $\mathbb{C}$ with $K \subseteq \operatorname{Con}$. Then the top of every quadratic tower of $K$ is contained in $\operatorname{Con}$. Hence every complex number lying in a quadratic tower over $K$ belongs to $\operatorname{Con}$.
:::

## 직관

2단원에서 본 것은 한쪽 방향입니다. 작도 한 번은 이차방정식 하나를 푸는 일이므로, 작도할 수 있는 점은 유리수에서 제곱근을 차례로 붙여 가는 탑 안에 있습니다. 이 항목은 반대 방향을 더해 두 조건이 같다는 것을 보입니다. 탑의 각 단계는 이미 작도한 수의 제곱근 하나를 붙이는 일인데, [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]에 의해 그 제곱근은 작도할 수 있고, $\operatorname{Con}$은 체이므로 그 단계의 체 전체가 $\operatorname{Con}$ 안에 들어갑니다.

그래서 "자와 컴퍼스로 작도할 수 있다"는 기하의 조건은 "유리수에서 사칙연산과 제곱근만으로 쓸 수 있다"는 대수의 조건과 같습니다. (3)은 같은 사실을 다르게 말한 것입니다. 제곱근에 닫힌 부분체는 모두 $\iota(\mathbb{Q})$를 품고 탑을 한 단계씩 따라 올라가므로 $\operatorname{Con}$을 품습니다.

(4)는 밑체를 $\iota(\mathbb{Q})$보다 큰 체로 바꿔도 되는 꼴입니다. 이미 작도할 수 있다고 아는 수들로 된 부분체가 있으면, 그 위에서 제곱근을 차례로 붙인 수도 작도할 수 있습니다.

## 증명

:::idea
(4)는 탑의 길이에 대한 귀납이다. 한 단계 $F_i = F_{i-1}(\beta_i)$에서 $\beta_i^2 \in F_{i-1} \subseteq \operatorname{Con}$이므로 제곱근 항목으로 $\beta_i \in \operatorname{Con}$이고, $F_{i-1}(\beta_i)$는 $F_{i-1}$과 $\beta_i$를 품는 가장 작은 부분체이므로 $\operatorname{Con}$에 포함된다. (1)의 한 방향은 (4)이고, 다른 방향은 2단원의 정리이다. (3)은 [[joining-quadratic-towers|이차 탑 잇기]]의 (3)의 (iii)이다.
:::

:::hint
$\operatorname{Con}$이 $\mathbb{C}$의 부분체라는 것과 $F_{i-1}(\beta_i)$의 정의([[simple-algebraic-extension|단순 대수적 확대]]의 (1))를 함께 쓴다.
:::

:::proof
"제곱근의 (n)"은 [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (n), "체의 (n)"은 [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (n)이다.

**4.** $K$가 $\mathbb{C}$의 부분체이고 $K \subseteq \operatorname{Con}$이며, $F_0, F_1, \dots, F_r$과 $\beta_1, \dots, \beta_r$이 $K$의 이차 탑이라 하자. $0 \le i \le r$인 모든 $i$에서 $F_i \subseteq \operatorname{Con}$임을 $i$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다.

$i = 0$이면 $F_0 = K \subseteq \operatorname{Con}$이다. $1 \le i \le r$이고 $F_{i-1} \subseteq \operatorname{Con}$이라 하자. 이차 탑의 정의에 의해 $\beta_i^2 \in F_{i-1}$이므로 $\beta_i^2 \in \operatorname{Con}$이고, 제곱근의 (2)를 $z = \beta_i^2$, $w = \beta_i$에 쓰면 $\beta_i \in \operatorname{Con}$이다. [[radical-extension|근호 확대]]의 (1)의 (i)에 의해 $\beta_i$는 $F_{i-1}$ 위에서 대수적이고 $F_i = F_{i-1}(\beta_i)$이다. 체의 (1)에 의해 $\operatorname{Con}$은 $\mathbb{C}$의 부분체이고 $F_{i-1} \subseteq \operatorname{Con}$, $\beta_i \in \operatorname{Con}$이므로, [[simple-algebraic-extension|단순 대수적 확대]]의 (1)을 $E = \mathbb{C}$, 밑체 $F_{i-1}$, $\alpha = \beta_i$에 쓰면 $F_i = F_{i-1}(\beta_i) \subseteq \operatorname{Con}$이다.

따라서 꼭대기 $F_r$은 $\operatorname{Con}$에 포함된다. 복소수 $z$가 $K$ 위의 이차 탑 안에 있으면, 꼭대기가 $z$를 원소로 갖는 $K$의 이차 탑이 있으므로 $z \in \operatorname{Con}$이다.

**1.** $z \in \operatorname{Con}$이면 [[constructible-points-lie-in-quadratic-towers|작도할 수 있는 점은 이차 탑 안에 있다]]의 (3)에 의해 $z$는 $\iota(\mathbb{Q})$ 위의 이차 탑 안에 있다. 거꾸로, 체의 (2)에 의해 $\iota(\mathbb{Q})$는 $\operatorname{Con}$에 포함되는 $\mathbb{C}$의 부분체이므로([[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)), $z$가 $\iota(\mathbb{Q})$ 위의 이차 탑 안에 있으면 (4)를 $K = \iota(\mathbb{Q})$에 써서 $z \in \operatorname{Con}$이다.

**2.** 첫 문장은 (1)을 집합으로 쓴 것이다. 둘째 문장은 (4)를 $K = \iota(\mathbb{Q})$에 쓴 것이다.

**3.** $K$가 가정을 만족하는 $\mathbb{C}$의 부분체라 하자. ℂ 안의 분해체의 (1)의 (i)에 의해 $\iota(\mathbb{Q}) \subseteq K$이다. [[joining-quadratic-towers|이차 탑 잇기]]의 (3)의 (iii)을 $F = \iota(\mathbb{Q})$에 쓰면, 그 (3)의 집합 $S$는 $K$에 포함된다. (2)에 의해 $S = \operatorname{Con}$이므로 $\operatorname{Con} \subseteq K$이다. 체의 (1)에 의해 $\operatorname{Con}$은 $\mathbb{C}$의 부분체이고, 제곱근의 (2)에 의해 "$x \in \operatorname{Con}$이고 $w^2 = x$인 모든 복소수 $w$가 $\operatorname{Con}$에 든다"를 만족한다. 따라서 $\operatorname{Con}$은 이 성질을 갖는 $\mathbb{C}$의 부분체 가운데 가장 작은 것이다.
:::

## 예시와 반례

:::example[$\iota(\sqrt{3}) + \iota(\sqrt{7})\, i$의 이차 탑]
$F = \iota(\mathbb{Q})$로 두고 근호를 $\beta_1 = \iota(\sqrt{3})$, $\beta_2 = \iota(\sqrt{7})$, $\beta_3 = i$로 잡아 $F_1 = F(\beta_1)$, $F_2 = F_1(\beta_2)$, $F_3 = F_2(\beta_3)$라 합시다. $\beta_1^2 = \iota(3)$, $\beta_2^2 = \iota(7)$, $\beta_3^2 = -1$은 모두 $F \subseteq F_{i-1}$의 원소이므로 이것은 $F$의 길이 $3$인 이차 탑입니다. 꼭대기 $F_3$은 체이고 $\beta_1, \beta_2, \beta_3$을 품으므로 $z = \iota(\sqrt{3}) + \iota(\sqrt{7})\, i = \beta_1 + \beta_2\beta_3$을 품습니다. (1)에 의해 $z \in \operatorname{Con}$이고, (2)에 의해 꼭대기 $F_3$의 원소, 예컨대 $z^2 = \iota(3 - 7) + \iota(2\sqrt{21})\, i = -4 + \iota(2\sqrt{21})\, i$([[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{3}\sqrt{7} = \sqrt{21}$)도 모두 $\operatorname{Con}$의 원소입니다.
:::

:::counterexample[$\operatorname{Con}$에 포함되지 않는 밑체]
(4)의 가정 $K \subseteq \operatorname{Con}$은 빼면 안 됩니다. $w^3 = 2$인 복소수 $w$를 하나 잡고 $K = \iota(\mathbb{Q})(w)$라 합시다. [[quadratic-tower-examples|이차 탑의 예]]의 (4)에 의해 $w$는 $\iota(\mathbb{Q})$ 위에서 대수적이므로 $K$가 정해집니다. $w$는 $K$의 원소이므로 $K$ 위의 길이 $0$인 이차 탑 안에 있습니다([[quadratic-tower|이차 탑]]의 (4)). 그러나 같은 예의 (4)에 의해 $w$는 $\iota(\mathbb{Q})$ 위의 어떤 이차 탑 안에도 없으므로, (1)에 의해 $w \notin \operatorname{Con}$입니다.
:::

## 확인 질문

:::check[$\iota(\mathbb{R})$는 (3)의 $K$가 될 수 있는가?]
될 수 없습니다. $\iota(\mathbb{R})$는 $\mathbb{C}$의 부분체이고 $-1 \in \iota(\mathbb{R})$이지만, $w^2 = -1$인 복소수는 [[complex-field|복소수체]]의 (5)에 의해 $i$와 $-i$뿐이고 둘 다 허수부가 $0$이 아니어서 $\iota(\mathbb{R})$에 들지 않습니다. 실제로 $i \in \operatorname{Con}$이므로 $\operatorname{Con} \subseteq \iota(\mathbb{R})$일 수도 없습니다.
:::

:::check[(3)의 $K$에 켤레에 닫혀 있다는 가정이 있는가?]
없습니다. (3)은 제곱근에 닫혀 있다는 것만 가정합니다. 그래도 결론 $\operatorname{Con} \subseteq K$에 의해 $K$는 $\operatorname{Con}$의 원소의 켤레를 모두 품습니다. $\operatorname{Con}$이 켤레에 닫혀 있기 때문입니다([[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (3)).
:::
