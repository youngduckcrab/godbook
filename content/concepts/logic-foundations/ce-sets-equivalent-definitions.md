---
title: 계산 가능 열거 집합의 동치인 정의
title_en: Equivalent Definitions of Computably Enumerable Sets
aliases: [계산 가능 열거 집합의 동치 조건, 계산 가능 열거 집합의 여러 꼴, 반결정가능 집합, equivalent definitions of c.e. sets, semi-decidable set]
kind: theorem
field: logic-foundations
msc: ["03D25"]
level: undergrad
proof: full
summary: "0 이상인 정수의 집합 A 에 대하여, A 가 계산 가능 열거 집합인 것, 원시 재귀 관계 R 로 A = {x : ∃y R(x, y)} 라 쓸 수 있는 것, A 가 어떤 1자리 부분 재귀 함수의 정의역인 것, A 가 공집합이거나 1자리 원시 재귀 함수의 값 전체인 것, 공집합이거나 1자리 재귀 함수의 값 전체인 것, 어떤 1자리 부분 재귀 함수의 값 전체인 것은 모두 같다. 특히 계산 가능 열거 집합은 정확히 어떤 수 e 가 정하는 1자리 부분함수 ⟦e⟧₁ 이 정의되는 수 전체이다."
requires: [computably-enumerable-set, decidable-set-and-relation, kleene-normal-form-theorem, kleene-t-predicate, partial-recursive-function, unbounded-minimization, partial-functions-of-several-variables, primitive-recursive-relation, primitive-recursive-function, basic-primitive-recursive-functions, pairing-on-nonnegative-integers, notation-for-partial-recursive-functions, well-ordering-principle]
sources:
  - ref: open-logic-project-text
    loc: "Equivalent Definitions of Computably Enumerable Sets 절, Theorem thm:ce-equiv, content/computability/computability-theory/equiv-ce-defs.tex:18–127"
    checked: original
    note: "출처의 정리는 S 가 계산 가능 열거 집합인 것, 부분 계산 가능 함수의 상인 것, 공집합이거나 원시 재귀 함수의 상인 것, 부분 계산 가능 함수의 정의역인 것이 서로 같다는 것이다(18–28행). 출처는 계산 가능 열거 집합을 '공집합이거나 계산 가능 함수의 상'으로 정의하므로, 출처의 첫 조건은 이 항목의 (1)의 (v)이다. 출처의 증명은 부분 계산 가능 함수 φ_e 의 상에서 원소 a 를 하나 잡고 f(z) 를 T(e, (z)_0, (z)_1) 이면 U((z)_1), 아니면 a 로 정해 원시 재귀 함수의 상으로 바꾸고(54–81행), 계산 가능 함수 f 의 상을 g(y) = μx (f(x) = y) 의 정의역으로 보이며(88–100행), 정의역 쪽은 T(e, (z)_0, (z)_1) 이면 (z)_0, 아니면 a 인 함수의 상으로 보인다(107–126행). 이 항목은 출처의 'any element' 대신 정렬 원리로 가장 작은 원소를 잡고, 원시 재귀 함수의 상으로 바꾸는 단계를 (ii)에서 하며, 부분 재귀 함수의 상에서 (i)로 가는 단계는 원소 대신 짝 pair(x, s) 를 증인으로 쓰는 관계로 한다. 출처의 129–135행은 φ_e 의 정의역을 W_e 로 쓰고 모든 계산 가능 열거 집합이 어떤 W_e 라고 적는다. 이 항목의 (2)가 같은 사실을 ⟦e⟧₁ 로 진술하고, W_e 라는 기호는 쓰지 않는다. 반례 '공집합은 재귀 함수의 값 전체가 아니다' 의 끝의 관찰(공집합은 어디서도 정의되지 않는 부분함수의 상이다)은 출처 증명의 49–50행과 같다. 예시 '완전제곱수를 늘어놓는 함수' 의 끝의 관찰(값이 커지는 순서가 아니고 같은 값이 여러 번 나온다)은 같은 책의 Computably Enumerable Sets 절(content/computability/computability-theory/ce-sets.tex:31–37)이 정의 뒤에 적는 것과 같다."
  - ref: open-logic-project-text
    loc: "Equivalent Definitions of Computably Enumerable Sets 절, Theorem thm:exists-char, content/computability/computability-theory/equiv-ce-defs.tex:140–162"
    checked: original
    note: "출처의 정리는 S 가 계산 가능 열거 집합인 것은 정확히 계산 가능한 관계 R 로 S = {x : ∃y R(x, y)} 일 때라는 것이고(140–147행), 앞 방향은 S = W_e 를 {x : ∃y T(e, x, y)} 로 다시 쓰는 것이다(150–155행). 이 항목은 이 꼴을 계산 가능 열거 집합의 정의로 쓰고, 출처의 앞 방향의 논법이 이 항목의 (1)에서 (iii)이면 (ii)인 단계와 같다. 그 단계에서 T 가 원시 재귀 관계라는 것까지 쓰면 R 을 원시 재귀 관계로 잡을 수 있다는 (ii)는 출처가 따로 진술하지 않는다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(정의 조건 (ii)의 출처 주장을 원문 대조, k = 0 과 0 의 경우 대입)"
updated: 2026-12-17
---

:::statement
계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이고, 재귀 관계는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이다. $k$자리 관계와 원시 재귀 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이고, 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이며, 부분 재귀 함수와 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다. $k$자리 부분함수, 정의된다, $\operatorname{dom}$은 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이다. $\llbracket e \rrbracket_k$는 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이고, $k$자리 표기는 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 것이다.

$1$자리 부분함수 $f$와 수 $x$에 대하여 $\langle x \rangle \in \operatorname{dom} f$일 때 그 값을 $f(x)$로 쓴다. 수의 집합 $\{x \in \mathbb{Z}_{\ge 0} : \langle x \rangle \in \operatorname{dom} f\}$를 $f$의 **정의역에 드는 수 전체**, $\{f(x) : \langle x \rangle \in \operatorname{dom} f\}$를 $f$의 **값 전체**라 부른다. $2$자리 관계 $R$에 대한 $\{x : \exists y\, R(x, y)\}$는 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이다.

$A \subseteq \mathbb{Z}_{\ge 0}$에 대하여 다음이 성립한다.

1. (동치인 정의) 다음은 서로 같다.
   - (i) $A$는 계산 가능 열거 집합이다. 곧 $2$자리 재귀 관계 $R$로 $A = \{x : \exists y\, R(x, y)\}$이다.
   - (ii) $2$자리 원시 재귀 관계 $R$로 $A = \{x : \exists y\, R(x, y)\}$이다.
   - (iii) $A$는 어떤 $1$자리 부분 재귀 함수의 정의역에 드는 수 전체이다.
   - (iv) $A = \emptyset$이거나, $A$는 어떤 $1$자리 원시 재귀 함수의 값 전체이다.
   - (v) $A = \emptyset$이거나, $A$는 어떤 $1$자리 재귀 함수의 값 전체이다.
   - (vi) $A$는 어떤 $1$자리 부분 재귀 함수의 값 전체이다.
2. (수가 정하는 부분함수의 정의역) 모든 수 $e$에서 $\llbracket e \rrbracket_1$의 정의역에 드는 수 전체는 계산 가능 열거 집합이다. 거꾸로 $A$가 계산 가능 열거 집합이면 $1$자리 표기 $e$가 있어 $A$는 $\llbracket e \rrbracket_1$의 정의역에 드는 수 전체이다.
3. (원시 재귀 함수로 늘어놓기) $A \ne \emptyset$이고 $R$이 $2$자리 원시 재귀 관계이며 $A = \{x : \exists y\, R(x, y)\}$라 하자. $a_0$을 $A$의 최소 원소라 하자. 수 $z$마다 $R(\operatorname{left}(z), \operatorname{right}(z))$이면 $f(z) = \operatorname{left}(z)$이고, 아니면 $f(z) = a_0$인 $1$자리 함수 $f$는 원시 재귀 함수이고, $A$는 $f$의 값 전체이다. 여기서 $\operatorname{left}$, $\operatorname{right}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이다.
:::

:::english
Computably enumerable sets are as in "computably enumerable set"; recursive relations are as in "recursive relations and decidable sets"; $k$-place relations and primitive recursive relations are as in "primitive recursive relation"; primitive recursive functions are as in "primitive recursive function"; partial recursive and recursive functions are as in "partial recursive functions and recursive functions"; $k$-place partial functions, being defined and $\operatorname{dom}$ are as in "composition and primitive recursion of partial functions of several variables"; $\llbracket e \rrbracket_k$ is as in "Kleene's normal form theorem" and $k$-place notations are as in "notation for partial recursive functions".

For a $1$-place partial function $f$ and a number $x$ with $\langle x \rangle \in \operatorname{dom} f$, write $f(x)$ for the value. Call $\{x \in \mathbb{Z}_{\ge 0} : \langle x \rangle \in \operatorname{dom} f\}$ the **numbers in the domain** of $f$ and $\{f(x) : \langle x \rangle \in \operatorname{dom} f\}$ the **set of values** of $f$.

For $A \subseteq \mathbb{Z}_{\ge 0}$ the following hold.

1. (Equivalent definitions) The following are equivalent.
   - (i) $A$ is computably enumerable, i.e., $A = \{x : \exists y\, R(x, y)\}$ for a $2$-place recursive relation $R$.
   - (ii) $A = \{x : \exists y\, R(x, y)\}$ for a $2$-place primitive recursive relation $R$.
   - (iii) $A$ is the set of numbers in the domain of some $1$-place partial recursive function.
   - (iv) $A = \emptyset$, or $A$ is the set of values of some $1$-place primitive recursive function.
   - (v) $A = \emptyset$, or $A$ is the set of values of some $1$-place recursive function.
   - (vi) $A$ is the set of values of some $1$-place partial recursive function.
2. (Domains of the partial functions given by numbers) For every number $e$, the set of numbers in the domain of $\llbracket e \rrbracket_1$ is computably enumerable. Conversely, if $A$ is computably enumerable, there is a $1$-place notation $e$ such that $A$ is the set of numbers in the domain of $\llbracket e \rrbracket_1$.
3. (Listing by a primitive recursive function) Let $A \ne \emptyset$, let $R$ be a $2$-place primitive recursive relation with $A = \{x : \exists y\, R(x, y)\}$, and let $a_0$ be the least element of $A$. The $1$-place function $f$ with $f(z) = \operatorname{left}(z)$ if $R(\operatorname{left}(z), \operatorname{right}(z))$ and $f(z) = a_0$ otherwise is primitive recursive, and $A$ is its set of values. Here $\operatorname{left}$ and $\operatorname{right}$ are as in "pairing on nonnegative integers".
:::

## 직관

계산 가능 열거 집합은 "들어 있으면 언젠가 그렇다고 답하는" 집합입니다. (1)은 이것을 세 가지 모습으로 보여 줍니다. 증인을 찾는 관계 $R$이 재귀 관계이든 원시 재귀 관계이든 같은 집합들이 나오고((i)과 (ii)), 증인을 찾는 최소화가 끝나는 입력 전체가 곧 그 집합이며((iii)), 그 집합의 원소를 하나씩 내놓는 함수가 있습니다((iv)–(vi)).

$R$을 원시 재귀 관계로 줄일 수 있는 까닭은 클리니 표준형에 있습니다. 부분 재귀 함수가 $x$에서 정의되는지는 "계산 기록 $s$가 있는가"이고, "$s$가 계산 기록인가"는 원시 재귀 관계 $\mathrm{T}_1$으로 판정됩니다. 찾기가 끝나지 않을 수 있다는 어려움은 모두 "$s$가 있는가"라는 한정 하나에 모이고, 그 안쪽은 원시 재귀입니다.

늘어놓는 함수 (3)은 수 $z$를 짝 $(\operatorname{left}(z), \operatorname{right}(z))$, 곧 "후보 $x$와 증인 후보 $y$"로 읽습니다. 증인이 맞으면 $x$를 내놓고, 틀리면 미리 정한 원소 $a_0$을 내놓습니다. 모든 짝을 차례로 보므로 $A$의 원소는 모두 언젠가 나오고, $A$ 밖의 수는 나오지 않습니다. 이렇게 하려면 원소를 하나 미리 알아야 하므로 $A = \emptyset$은 따로 둡니다. 공집합은 어떤 $1$자리 전역 함수의 값 전체도 될 수 없습니다. 그런 함수는 $\langle 0 \rangle$에서 값을 갖기 때문입니다.

## 증명

:::proof
[[primitive-recursive-relation|원시 재귀 관계]]를 "PRR", [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]을 "DR", [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]를 "PRec", [[kleene-normal-form-theorem|클리니 표준형 정리]]를 "NF", [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]를 "짝짓기"로 줄여 번호를 인용한다. $\operatorname{Proj}^k_i$와 함수의 합성은 [[primitive-recursive-function|원시 재귀 함수]]의 것이고, 그 (4)에 의해 원시 재귀 함수의 합성은 원시 재귀 함수이다.

**(3)** $R_1(z)$를 "$R(\operatorname{left}(z), \operatorname{right}(z))$"인 $1$자리 관계로 두면, 짝짓기의 (4)에 의해 $\operatorname{left}$, $\operatorname{right}$가 원시 재귀 함수이므로 PRR의 (3)에 의해 $R_1$은 원시 재귀 관계이다. $\operatorname{Const}^1_{a_0}$은 원시 재귀 함수이므로([[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)) PRR의 (5)를 $m = 1$, $g_1 = \operatorname{left}$, $g_0 = \operatorname{Const}^1_{a_0}$으로 쓰면 $f$는 원시 재귀 함수이다.

$f$의 값은 모두 $A$의 원소이다. $R_1(z)$이면 $\operatorname{right}(z)$가 $\operatorname{left}(z)$의 증인이므로 $f(z) = \operatorname{left}(z) \in A$이고, 아니면 $f(z) = a_0 \in A$이다. 거꾸로 $x \in A$이면 $R(x, y)$인 $y$가 있고, $z = \operatorname{pair}(x, y)$로 두면 짝짓기의 (2)에 의해 $\operatorname{left}(z) = x$, $\operatorname{right}(z) = y$이므로 $R_1(z)$이고 $f(z) = x$이다. 따라서 $A$는 $f$의 값 전체이다.

**(1)** (i) → (iii) → (ii) → (iv) → (v) → (vi) → (i)의 차례로 보인다.

(i)이면 (iii): [[computably-enumerable-set|계산 가능 열거 집합]]의 (3)에 의해 $\mu y\, [R(x, y)]$가 정의되는 $\langle x \rangle$에서 그 값을 갖는 $1$자리 부분함수는 부분 재귀 함수이고, 그 정의역은 $\{\langle x \rangle : x \in A\}$이다. 곧 $A$는 이 부분함수의 정의역에 드는 수 전체이다.

(iii)이면 (ii): $A$가 $1$자리 부분 재귀 함수 $h$의 정의역에 드는 수 전체라 하자. NF의 (3)에 의해 $h = \llbracket e \rrbracket_1$인 수 $e$가 있다. NF의 (1)에 의해 $h$가 $\langle x \rangle$에서 정의되는 것은 정확히 $\mathrm{T}_1(e, x, s)$인 수 $s$가 있을 때이고, $\mathrm{T}_1(e, x, s)$인 $\langle x, s \rangle$ 전체의 관계 $\mathrm{T}_{1,e}$는 원시 재귀 관계이다. 따라서 $R = \mathrm{T}_{1,e}$로 $A = \{x : \exists s\, R(x, s)\}$이다.

(ii)이면 (iv): $A = \emptyset$이면 할 것이 없다. $A \ne \emptyset$이면 $A$는 $0$ 이상인 정수의 공집합이 아닌 집합이므로 아래로 유계이고, [[well-ordering-principle|정렬 원리]]의 (3)에 의해 최소 원소 $a_0$을 갖는다. (3)에 의해 $A$는 $1$자리 원시 재귀 함수의 값 전체이다.

(iv)이면 (v): PRec의 (4)에 의해 원시 재귀 함수는 재귀 함수이다.

(v)이면 (vi): $A$가 $1$자리 재귀 함수의 값 전체이면, 재귀 함수는 부분 재귀 함수이므로 (vi)이다. $A = \emptyset$이면, $\operatorname{Const}^2_1$은 원시 재귀 함수이므로 PRec의 (4), (1)에 의해 $\operatorname{Mn}(\operatorname{Const}^2_1)$은 $1$자리 부분 재귀 함수이다. $\operatorname{Const}^2_1$은 전역이고 값이 $0$인 자리가 없으므로 [[unbounded-minimization|최소화]]의 (2)에 의해 이 부분함수는 어디서도 정의되지 않고, 그 값 전체는 $\emptyset$이다.

(vi)이면 (i): $A$가 $1$자리 부분 재귀 함수 $h$의 값 전체라 하자. NF의 (3)에 의해 $h = \llbracket e \rrbracket_1$인 수 $e$가 있다. $Q(y, z)$를 "$\mathrm{T}_1(e, \operatorname{left}(z), \operatorname{right}(z))$이고 $\mathrm{U}(\operatorname{right}(z)) = y$"인 $2$자리 관계로 둔다. [[kleene-t-predicate|클리니의 T 관계]]의 (1)에 의해 $\mathrm{T}_1$은 원시 재귀 관계이고 $\mathrm{U}$는 원시 재귀 함수이다. $\langle y, z \rangle$에서 값이 차례로 $e$, $\operatorname{left}(z)$, $\operatorname{right}(z)$인 함수 $\operatorname{Const}^2_e$, $\operatorname{Comp}_2(\operatorname{left}, \operatorname{Proj}^2_2)$, $\operatorname{Comp}_2(\operatorname{right}, \operatorname{Proj}^2_2)$는 원시 재귀 함수이므로 PRR의 (3)에 의해 앞 조건은 원시 재귀 관계이다. 뒤 조건은 $\mathrm{U}$의 그래프(PRR의 (6))에 $\operatorname{Comp}_2(\operatorname{right}, \operatorname{Proj}^2_2)$와 $\operatorname{Proj}^2_1$을 넣은 것이므로 PRR의 (3)에 의해 원시 재귀 관계이다. PRR의 (2)에 의해 $Q$는 원시 재귀 관계이고 DR의 (1)에 의해 재귀 관계이다.

$A = \{y : \exists z\, Q(y, z)\}$임을 보인다. $y \in A$이면 $\langle x \rangle \in \operatorname{dom} h$이고 $h(x) = y$인 $x$가 있다. NF의 (1)에 의해 $\mathrm{T}_1(e, x, s)$인 $s$가 있고, 그런 $s$에서 $\mathrm{U}(s) = h(x) = y$이다. $z = \operatorname{pair}(x, s)$로 두면 짝짓기의 (2)에 의해 $Q(y, z)$이다. 거꾸로 $Q(y, z)$이면 $x = \operatorname{left}(z)$, $s = \operatorname{right}(z)$에서 $\mathrm{T}_1(e, x, s)$이므로 NF의 (1)에 의해 $h$는 $\langle x \rangle$에서 정의되고 $h(x) = \mathrm{U}(s) = y$이다. 따라서 $y \in A$이다.

**(2)** 수 $e$에서, NF의 (1)에 의해 $\llbracket e \rrbracket_1$은 $1$자리 부분 재귀 함수이므로 (1)의 (iii)이면 (i)에 의해 그 정의역에 드는 수 전체는 계산 가능 열거 집합이다. 거꾸로 $A$가 계산 가능 열거 집합이면 (1)에 의해 $A$는 $1$자리 부분 재귀 함수 $h$의 정의역에 드는 수 전체이고, NF의 (3)에 의해 $h = \llbracket e \rrbracket_1$인 $1$자리 표기 $e$가 있다.
:::

## 예시와 반례

:::example[완전제곱수를 늘어놓는 함수]
$R(x, y)$를 "$y \cdot y = x$"로 두면 $A = \{x : \exists y\, R(x, y)\}$는 완전제곱수 전체이고 최소 원소는 $a_0 = 0$입니다. (3)의 $f$는 $z$를 짝 $(\operatorname{left}(z), \operatorname{right}(z))$로 읽어 $\operatorname{right}(z) \cdot \operatorname{right}(z) = \operatorname{left}(z)$이면 $\operatorname{left}(z)$, 아니면 $0$을 냅니다. $\operatorname{pair}(a, b) = 2^a(2b + 1) - 1$이므로 $z = 0, 1, \dots, 9$에서 짝은
$$
\begin{gathered}
(0, 0), (1, 0), (0, 1), (2, 0), (0, 2), \\
(1, 1), (0, 3), (3, 0), (0, 4), (1, 2)
\end{gathered}
$$
이고, $f$의 값은 차례로 $0, 0, 0, 0, 0, 1, 0, 0, 0, 0$입니다. $4 = 2 \cdot 2$는 $z = \operatorname{pair}(4, 2) = 16 \cdot 5 - 1 = 79$에서 처음 나옵니다. 같은 원소가 여러 번 나오고 크기 순서로 나오지도 않지만, 값 전체는 정확히 완전제곱수 전체입니다.
:::

:::counterexample[공집합은 재귀 함수의 값 전체가 아니다]
(iv), (v)에서 "$A = \emptyset$이거나"를 빼면 동치가 깨집니다. $\emptyset$은 (i)을 만족하지만([[computably-enumerable-set|계산 가능 열거 집합]]의 (1)), $1$자리 함수 $f$는 $\langle 0 \rangle$에서 값 $f(0)$을 가지므로 그 값 전체는 $f(0)$을 원소로 가져 비어 있지 않습니다. 부분함수를 허락한 (vi)에서는 어디서도 정의되지 않는 부분 재귀 함수의 값 전체가 $\emptyset$이므로 이 단서가 필요 없습니다.
:::

## 확인 질문

:::check[(3)에서 a₀ 대신 아무 수나 쓰면 무엇이 잘못되는가?]
$R_1(z)$가 아닌 $z$에서 내놓는 수가 $A$에 들지 않으면, $f$의 값 전체가 $A$보다 커집니다. 예를 들어 완전제곱수 예에서 $a_0$ 대신 $2$를 쓰면 $f(1) = 2$가 되는데 $2$는 완전제곱수가 아닙니다. 그래서 내놓는 수는 $A$의 원소여야 하고, $A$의 원소를 하나 정하려고 최소 원소를 씁니다.
:::

:::check[(ii)이면 (i)은 어떻게 보이는가?]
원시 재귀 관계는 재귀 관계이므로([[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)) (ii)의 $R$이 그대로 (i)의 $R$이 됩니다. 증명의 차례에서 (ii)이면 (i)은 (ii) → (iv) → (v) → (vi) → (i)을 거쳐서도 나오지만, 직접 보는 편이 짧습니다.
:::
