---
title: 수가 정하는 부분함수의 정의역
title_en: Domain of a Numbered Partial Function
aliases: [dmn, 수가 정하는 계산 가능 열거 집합, 계산 가능 열거 집합의 번호, W_e, domain of a numbered partial function, index of a c.e. set]
kind: definition
field: logic-foundations
msc: ["03D25"]
level: undergrad
summary: 수 e 가 정하는 1자리 부분함수 ⟦e⟧₁ 이 정의되는 수 전체를 dmn(e) 로 쓴다. 계산 가능 열거 집합은 정확히 어떤 dmn(e) 이고, 정지 집합은 자기 자신의 정의역에 드는 수 전체이다. 매개변수가 있는 재귀 관계로 정한 계산 가능 열거 집합의 수는 매개변수의 원시 재귀 함수로 얻을 수 있다.
requires: [kleene-normal-form-theorem, notation-for-partial-recursive-functions, partial-functions-of-several-variables, kleene-t-predicate, halting-problem, computably-enumerable-set, decidable-set-and-relation, primitive-recursive-function, partial-recursive-function, ce-sets-equivalent-definitions, primitive-recursive-relation, unbounded-minimization, s-m-n-theorem, pairing-on-nonnegative-integers, code-of-finite-sequence, basic-primitive-recursive-functions, complement-of-halting-set-not-ce]
sources:
  - ref: open-logic-project-text
    loc: "Equivalent Definitions of Computably Enumerable Sets 절, content/computability/computability-theory/equiv-ce-defs.tex:129–135; Applying the Fixed-Point Theorem 절, content/computability/computability-theory/application-fixed-point.tex:21–26; Reducibility 절, content/computability/computability-theory/reducibility.tex:31–42"
    checked: original
    note: "출처는 e 마다 φ_e 의 정의역을 W_e 로 쓰고 계산 가능 열거 집합 A 는 어떤 e 에서 A = W_e 라고 적는다(equiv-ce-defs.tex 129–135행). (2)가 이것에 해당한다. 출처는 다시 W₀, W₁, W₂, … 가 계산 가능 열거 집합을 늘어놓는다고 적으며(application-fixed-point.tex 21–23행), K = {x : x ∈ W_x} 라고 적는다(reducibility.tex 36행). 이 항목의 dmn(e) 는 출처의 W_e 이다. 기호를 바꾼 것은 이 사이트에서 W_k 가 길이 k 인 기호열 전체이고 W_Γ 가 도출의 관계이기 때문이다."
  - ref: open-logic-project-text
    loc: "Computably Enumerable Sets are Closed under Union and Intersection 절, content/computability/computability-theory/ce-closed-cup-cap.tex:17–42, 78–91"
    checked: original
    note: "출처는 두 계산 가능 열거 집합의 합집합과 교집합이 계산 가능 열거 집합이라는 것을 최소화로 증명하고, 교집합에서는 두 증인을 짝지은 수를 찾는다. (5)의 (i), (ii)는 같은 최소화를 수 d, e 에 대해 고르게 쓴 것이다. 출처의 마지막 증명은 φ_d 와 φ_e 의 정의역의 합집합을 μy (T(d, x, y) ∨ T(e, x, y)) 의 정의역으로 적는데(78–85행), (i)의 증인 관계가 이것과 같다."
  - ref: sep-recursive-functions
    loc: "3.3절 Computable and Computably Enumerable Sets, Proposition 3.2 뒤의 설명과 Proposition 3.3; 3.5.1절 The many-one degrees, Definition 3.4 뒤의 설명"
    checked: original
    note: "출처도 φ_e 의 정의역을 W_e 로 쓴다. Proposition 3.3 은 A = W_i, B = W_j 일 때 A ∪ B 와 A ∩ B 의 수를 내는 계산 가능 함수 un(x, y), int(x, y) 가 있다고 진술하고, (5)의 (i), (ii)가 이것에 해당한다. 3.5.1절에서 계산 가능 열거 집합 A = W_i 에 대해 φ_i(x) 가 정의되면 1 이고 아니면 정의되지 않는 f(x, y) 에 s-m-n 정리를 써서 수를 얻는데, (4)는 같은 방법을 매개변수가 여럿인 재귀 관계에 쓴 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\llbracket e \rrbracket_k$는 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이고, $k$자리 표기는 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 것이다. 정의된다와 $W_k$는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이고, $\mathrm{T}_1$은 [[kleene-t-predicate|클리니의 T 관계]]의 것이며, 정지 관계 $\mathrm{H}$와 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이다. 계산 가능 열거 집합과 $\exists y\, R(x, y)$는 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이고, 재귀 관계는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이며, 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이고, 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다. 수는 $\mathbb{Z}_{\ge 0}$의 원소이다.

**수가 정하는 정의역.** 수 $e$에 대하여 $\llbracket e \rrbracket_1$이 $\langle x \rangle$에서 정의되는 수 $x$ 전체의 집합을 $\operatorname{dmn}(e)$로 쓴다.
$$
\begin{aligned}
&\operatorname{dmn}(e) = \{x \in \mathbb{Z}_{\ge 0} : {} \\
&\quad \llbracket e \rrbracket_1 \text{이 } \langle x \rangle \text{에서 정의된다}\}
\end{aligned}
$$
이것은 [[ce-sets-equivalent-definitions|계산 가능 열거 집합의 동치인 정의]]에서 $\llbracket e \rrbracket_1$의 정의역에 드는 수 전체라 부른 집합이다.

다음이 성립한다.

1. (원소인 조건) $x \in \operatorname{dmn}(e)$인 것은 정확히 $\mathrm{H}(e, x)$일 때이고, 또 정확히 $\mathrm{T}_1(e, x, s)$인 수 $s$가 있을 때이다. $e$가 $1$자리 표기가 아니면 $\operatorname{dmn}(e) = \emptyset$이다. $\llbracket e \rrbracket_1 = \llbracket e' \rrbracket_1$이면 $\operatorname{dmn}(e) = \operatorname{dmn}(e')$이다.
2. (계산 가능 열거 집합) 모든 수 $e$에서 $\operatorname{dmn}(e)$는 계산 가능 열거 집합이다. 거꾸로 $A$가 계산 가능 열거 집합이면, 모든 수 $N$에서 $N < e$이고 $A = \operatorname{dmn}(e)$인 $1$자리 표기 $e$가 있다.
3. (정지 집합) $\mathrm{K} = \{e \in \mathbb{Z}_{\ge 0} : e \in \operatorname{dmn}(e)\}$이다.
4. (고르게 옮기기) $m \ge 0$이고 $R$이 $(m+2)$자리 재귀 관계이면, $m$자리 원시 재귀 함수 $\sigma$가 있어 모든 $\vec{a} \in W_m$에서 $\sigma(\vec{a})$는 $1$자리 표기이고
   $$
   \begin{aligned}
   &\operatorname{dmn}(\sigma(\vec{a})) \\
   &\quad = \{x : \exists y\, R(\vec{a}, x, y)\}
   \end{aligned}
   $$
   이다.
5. (집합의 연산) 다음과 같은 원시 재귀 함수가 있다. 그 값은 모두 $1$자리 표기이다.
   - (i) 모든 $d$, $e$에서 $\operatorname{dmn}(u(d, e)) = \operatorname{dmn}(d) \cup \operatorname{dmn}(e)$인 $2$자리 함수 $u$.
   - (ii) 모든 $d$, $e$에서 $\operatorname{dmn}(v(d, e)) = \operatorname{dmn}(d) \cap \operatorname{dmn}(e)$인 $2$자리 함수 $v$.
   - (iii) 모든 $e$, $a$에서 $\operatorname{dmn}(w(e, a)) = \operatorname{dmn}(e) \cup \{a\}$인 $2$자리 함수 $w$.
   - (iv) $f$가 $1$자리 재귀 함수일 때, 모든 $e$에서 $\operatorname{dmn}(r(e)) = \{x : f(x) \in \operatorname{dmn}(e)\}$인 $1$자리 함수 $r$.
:::

:::english
$\llbracket e \rrbracket_k$ is as in "Kleene's normal form theorem", and $k$-place notations are as in "notation for partial recursive functions". Being defined and $W_k$ are as in "composition and primitive recursion of partial functions of several variables", $\mathrm{T}_1$ is as in "Kleene's T predicate", and the halting relation $\mathrm{H}$ and the halting set $\mathrm{K}$ are as in "the halting problem". Computably enumerable sets and $\exists y\, R(x, y)$ are as in "computably enumerable set", recursive relations as in "recursive relations and decidable sets", primitive recursive functions as in "primitive recursive function", and recursive functions as in "partial recursive functions and recursive functions". A number is an element of $\mathbb{Z}_{\ge 0}$.

**Domain determined by a number.** For a number $e$, we write $\operatorname{dmn}(e)$ for the set of all numbers $x$ such that $\llbracket e \rrbracket_1$ is defined at $\langle x \rangle$. This is the set called "the set of all numbers in the domain of $\llbracket e \rrbracket_1$" in "equivalent definitions of computably enumerable sets".

The following hold.

1. (Membership) $x \in \operatorname{dmn}(e)$ exactly when $\mathrm{H}(e, x)$, and exactly when there is a number $s$ with $\mathrm{T}_1(e, x, s)$. If $e$ is not a $1$-place notation, then $\operatorname{dmn}(e) = \emptyset$. If $\llbracket e \rrbracket_1 = \llbracket e' \rrbracket_1$, then $\operatorname{dmn}(e) = \operatorname{dmn}(e')$.
2. (C.e. sets) For every number $e$, $\operatorname{dmn}(e)$ is computably enumerable. Conversely, if $A$ is computably enumerable, then for every number $N$ there is a $1$-place notation $e$ with $N < e$ and $A = \operatorname{dmn}(e)$.
3. (Halting set) $\mathrm{K} = \{e \in \mathbb{Z}_{\ge 0} : e \in \operatorname{dmn}(e)\}$.
4. (Uniformity) If $m \ge 0$ and $R$ is an $(m+2)$-place recursive relation, then there is an $m$-place primitive recursive function $\sigma$ such that for all $\vec{a} \in W_m$, $\sigma(\vec{a})$ is a $1$-place notation and $\operatorname{dmn}(\sigma(\vec{a})) = \{x : \exists y\, R(\vec{a}, x, y)\}$.
5. (Set operations) There are primitive recursive functions as follows. All their values are $1$-place notations.
   - (i) A $2$-place function $u$ with $\operatorname{dmn}(u(d, e)) = \operatorname{dmn}(d) \cup \operatorname{dmn}(e)$ for all $d$, $e$.
   - (ii) A $2$-place function $v$ with $\operatorname{dmn}(v(d, e)) = \operatorname{dmn}(d) \cap \operatorname{dmn}(e)$ for all $d$, $e$.
   - (iii) A $2$-place function $w$ with $\operatorname{dmn}(w(e, a)) = \operatorname{dmn}(e) \cup \{a\}$ for all $e$, $a$.
   - (iv) When $f$ is a $1$-place recursive function, a $1$-place function $r$ with $\operatorname{dmn}(r(e)) = \{x : f(x) \in \operatorname{dmn}(e)\}$ for all $e$.
:::

## 직관

도서관의 책마다 청구 기호가 붙어 있으면, 책을 말하는 대신 기호를 말할 수 있습니다. 앞 강의에서 수 $e$는 $1$자리 부분 재귀 함수 $\llbracket e \rrbracket_1$의 이름표였습니다. 그 함수가 값을 갖는 수만 모으면 계산 가능 열거 집합이 되므로, 같은 수 $e$가 계산 가능 열거 집합의 이름표 노릇도 합니다. $\operatorname{dmn}(e)$는 이름표 $e$가 붙은 집합입니다. 책마다 기호가 하나인 도서관과 다른 점이 둘 있습니다. 한 집합에 이름표가 끝없이 많이 붙고((2)), 표기가 아닌 수도 이름표로 쳐서 공집합을 가리키게 합니다((1)).

이름표로 말하면 집합을 다루는 일을 수를 다루는 일로 바꿀 수 있습니다. (4)와 (5)가 그 예입니다. 집합 $\operatorname{dmn}(d)$와 $\operatorname{dmn}(e)$를 다 알지 못해도, 이름표 $d$, $e$만 보고 합집합의 이름표를 계산해 낼 수 있습니다. 집합의 원소를 찾아보는 것이 아니라 "$d$의 계산이나 $e$의 계산이 멈추면 멈춘다"는 프로그램을 적기만 하면 되기 때문입니다. (4)를 쓸 때 확인할 것은 "$\exists y$ 뒤의 관계가 매개변수까지 넣어서 재귀 관계인가" 하나입니다.

## 증명

:::proof
[[kleene-normal-form-theorem|클리니 표준형 정리]]를 "NF", [[primitive-recursive-relation|원시 재귀 관계]]를 "PRR", [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]을 "DR"로 줄여 번호를 인용한다.

**(1)** 첫 문장은 $\mathrm{H}$의 정의와 [[halting-problem|정지 문제]]의 (1)이다. $e$가 $1$자리 표기가 아니면 NF의 (2)에 의해 $\llbracket e \rrbracket_1 = \emptyset$이므로 $\operatorname{dmn}(e) = \emptyset$이다. $\operatorname{dmn}(e)$는 $\llbracket e \rrbracket_1$로만 정해지므로 마지막 문장이 성립한다.

**(2)** 첫 문장과, $A$가 계산 가능 열거 집합이면 $A = \operatorname{dmn}(e_0)$인 $1$자리 표기 $e_0$이 있다는 것은 [[ce-sets-equivalent-definitions|계산 가능 열거 집합의 동치인 정의]]의 (2)이다. 수 $N$이 주어지면, NF의 (4)의 첫 문장을 $h = \llbracket e_0 \rrbracket_1$에 거듭 써서 $e_0 < e_1 < e_2 < \cdots < e_{N+1}$이고 $\llbracket e_j \rrbracket_1 = h$인 $1$자리 표기 $e_1, \dots, e_{N+1}$을 차례로 얻는다. $e_{N+1} \ge N + 1$이므로 $e = e_{N+1}$로 두면 (1)에 의해 $\operatorname{dmn}(e) = \operatorname{dmn}(e_0) = A$이다.

**(3)** $\mathrm{K}$의 정의에 의해 $e \in \mathrm{K}$인 것은 정확히 $\mathrm{H}(e, e)$일 때이고, (1)에 의해 이것은 정확히 $e \in \operatorname{dmn}(e)$일 때이다.

**(4)** $\mu y\, [R(\vec{a}, x, y)]$가 정의되는 $\langle \vec{a}, x \rangle$에서 그 값을 갖는 $(m+1)$자리 부분함수를 $h$라 하자. DR의 (5)에 의해 $h$는 부분 재귀 함수이고, [[unbounded-minimization|최소화]]의 (3)에 의해 $h$가 $\langle \vec{a}, x \rangle$에서 정의되는 것은 정확히 $R(\vec{a}, x, y)$인 $y$가 있을 때이다. [[s-m-n-theorem|s-m-n 정리]]의 (5)를 $n = 1$로 $h$에 쓰면, $m$자리 원시 재귀 함수 $\sigma$가 있어 $\sigma(\vec{a})$는 늘 $1$자리 표기이고, $\llbracket \sigma(\vec{a}) \rrbracket_1$이 $\langle x \rangle$에서 정의되는 것은 정확히 $h$가 $\langle \vec{a}, x \rangle$에서 정의될 때이다. 그래서 $x \in \operatorname{dmn}(\sigma(\vec{a}))$인 것은 정확히 $\exists y\, R(\vec{a}, x, y)$일 때이다.

**(5)** 각각에 대해 (4)에 넣을 재귀 관계를 적는다. $\mathrm{T}_1$은 [[kleene-t-predicate|클리니의 T 관계]]의 (1)에 의해 원시 재귀 관계이고, 원시 재귀 관계는 DR의 (1)에 의해 재귀 관계이다. $\operatorname{pair}$, $\operatorname{left}$, $\operatorname{right}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이고 그 (4)에 의해 원시 재귀 함수이다.

- (i) $R(d, e, x, y)$를 "$\mathrm{T}_1(d, x, y)$이거나 $\mathrm{T}_1(e, x, y)$"로 둔다. PRR의 (3), (2)에 의해 원시 재귀 관계이다. $\exists y\, R(d, e, x, y)$인 것은 (1)에 의해 정확히 $x \in \operatorname{dmn}(d)$이거나 $x \in \operatorname{dmn}(e)$일 때이다.
- (ii) $R(d, e, x, y)$를 "$\mathrm{T}_1(d, x, \operatorname{left}(y))$이고 $\mathrm{T}_1(e, x, \operatorname{right}(y))$"로 둔다. PRR의 (3), (2)에 의해 원시 재귀 관계이다. 이런 $y$가 있으면 (1)에 의해 $x$는 두 집합에 모두 든다. 거꾸로 $\mathrm{T}_1(d, x, s)$이고 $\mathrm{T}_1(e, x, t)$이면 짝짓기의 (2)에 의해 $y = \operatorname{pair}(s, t)$에서 $R(d, e, x, y)$이다.
- (iii) $R(e, a, x, y)$를 "$\mathrm{T}_1(e, x, y)$이거나 $x = a$"로 둔다. PRR의 (1)–(3)에 의해 원시 재귀 관계이다. $x = a$이면 $y = 0$이 증인이므로 $\exists y\, R(e, a, x, y)$인 것은 정확히 $x \in \operatorname{dmn}(e)$이거나 $x = a$일 때이다.
- (iv) $R(e, x, y)$를 "$\mathrm{T}_1(e, f(x), y)$"로 둔다. $\langle e, x, y \rangle$에서 값이 $f(x)$인 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (5)에 의해 재귀 함수이므로, DR의 (3)에 의해 $R$은 재귀 관계이다. (1)에 의해 $\exists y\, R(e, x, y)$인 것은 정확히 $f(x) \in \operatorname{dmn}(e)$일 때이다.
:::

## 예시와 반례

:::example[작은 수가 정하는 정의역]
[[code-of-finite-sequence|유한열의 부호]]의 정의로 계산하면 $\operatorname{code}(1) = \operatorname{pair}(0, 1) + 1 = 3$이고 $\operatorname{code}(1, 1) = \operatorname{pair}(3, 1) + 1 = 2^3 \cdot 3 = 24$입니다. [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (3)에 의해 $24$는 $\operatorname{Succ}$를 나타내는 $1$자리 표기이므로 $\llbracket 24 \rrbracket_1 = \operatorname{Succ}$이고 $\operatorname{dmn}(24) = \mathbb{Z}_{\ge 0}$입니다. 특히 $24 \in \operatorname{dmn}(24)$이므로 $24 \in \mathrm{K}$입니다.

한편 $\operatorname{code}(0) = \operatorname{pair}(0, 0) + 1 = 1$이고 $\operatorname{code}(0, 0) = \operatorname{pair}(1, 0) + 1 = 2$입니다. $2$는 $\operatorname{Zero}$를 나타내는 $0$자리 표기이지만 $1$자리 표기는 아니므로, (1)에 의해 $\operatorname{dmn}(2) = \emptyset$입니다. $0$은 빈 열의 부호여서 표기가 아니고, 그래서 $\operatorname{dmn}(0) = \emptyset$입니다.
:::

:::example[배수의 집합을 고르게]
수 $a$마다 $a$의 배수인 $0$ 이상의 정수 전체를 $D_a$라 합시다. $R(a, x, y)$를 "$a \cdot y = x$"로 두면 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (2)와 [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (3)에 의해 원시 재귀 관계이고 $D_a = \{x : \exists y\, R(a, x, y)\}$입니다. (4)에 의해 모든 $a$에서 $\operatorname{dmn}(\sigma(a)) = D_a$인 원시 재귀 함수 $\sigma$가 있습니다. $a = 0$이면 $D_0 = \{0\}$이고 $a = 1$이면 $D_1 = \mathbb{Z}_{\ge 0}$인데, 이 두 경우도 따로 다룰 필요가 없습니다.
:::

:::counterexample[정의역이 같은 두 부분함수]
(1)의 마지막 문장의 역은 성립하지 않습니다. $\operatorname{Succ}$와 값이 늘 $0$인 $\operatorname{Const}^1_0$은 둘 다 원시 재귀 함수이므로 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (3)에 의해 $\llbracket d \rrbracket_1 = \operatorname{Succ}$, $\llbracket e \rrbracket_1 = \operatorname{Const}^1_0$인 수 $d$, $e$가 있습니다. $\operatorname{dmn}(d) = \operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}$이지만 $\llbracket d \rrbracket_1(0) = 1$이고 $\llbracket e \rrbracket_1(0) = 0$이므로 $\llbracket d \rrbracket_1 \ne \llbracket e \rrbracket_1$입니다. $\operatorname{dmn}(e)$는 어디서 값을 갖는지만 말하고 값이 무엇인지는 말하지 않습니다.
:::

:::counterexample[여집합을 정하는 수]
(5)에 여집합은 없습니다. 모든 $e$에서 $\operatorname{dmn}(c(e)) = \mathbb{Z}_{\ge 0} - \operatorname{dmn}(e)$인 함수 $c : \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$은 재귀 함수이든 아니든 없습니다. $\mathrm{K}$는 계산 가능 열거 집합이므로 (2)에 의해 $\mathrm{K} = \operatorname{dmn}(e)$인 $e$가 있는데, 그런 $c$가 있으면 (2)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K}$가 계산 가능 열거 집합이 되어 [[complement-of-halting-set-not-ce|정지 집합의 여집합은 계산 가능 열거 집합이 아니다]]의 (2)와 어긋납니다.
:::

## 확인 질문

:::check[dmn(e) 가 공집합이면 e 는 1자리 표기가 아닌가?]
그렇지 않습니다. 공집합은 계산 가능 열거 집합이므로([[computably-enumerable-set|계산 가능 열거 집합]]의 (1)) (2)에 의해 $\operatorname{dmn}(e) = \emptyset$인 $1$자리 표기 $e$도 있습니다. 예를 들어 어디서도 끝나지 않는 찾기를 적은 표기가 그렇습니다. (1)이 말하는 것은 한 방향, 곧 표기가 아니면 공집합이라는 것뿐입니다.
:::

:::check[(5)의 (iii)을 (i)에서 바로 얻을 수 있는가?]
얻을 수 있습니다. $R(a, x, y)$를 "$x = a$"로 두면 원시 재귀 관계이고, (4)에 의해 모든 $a$에서 $\operatorname{dmn}(\tau(a)) = \{a\}$인 $1$자리 원시 재귀 함수 $\tau$가 있습니다. (i)의 $u$로 $w(e, a) = u(e, \tau(a))$로 두면 [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 $w$는 원시 재귀 함수이고 $\operatorname{dmn}(w(e, a)) = \operatorname{dmn}(e) \cup \{a\}$입니다.
:::
