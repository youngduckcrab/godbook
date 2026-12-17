---
title: 라이스 정리
title_en: Rice's Theorem
aliases: [라이스의 정리, 부분 재귀 함수의 성질은 결정가능하지 않다, Rice's theorem, Rice theorem, index set]
kind: theorem
field: logic-foundations
msc: ["03D25"]
level: undergrad
proof: full
summary: C 가 1자리 부분 재귀 함수로 이루어진 집합일 때, ⟦e⟧₁ 이 C 에 드는 수 e 전체가 결정가능 집합인 것은 정확히 C 가 공집합이거나 1자리 부분 재귀 함수 전체일 때이다. 공집합이 C 에 들지 않고 g 가 C 에 들면, s-m-n 정리로 x 가 정지 집합에 들 때는 g 를, 아니면 공집합을 정하는 수 σ(x) 를 원시 재귀 함수 σ 로 얻어 정지 집합의 결정을 그 집합의 결정으로 옮기기 때문이다. 그래서 ⟦e⟧₁ 이 전역인지, 0 에서 정의되는지, 17 을 값으로 갖는지, 어디서도 정의되지 않는지는 결정가능하지 않다.
requires: [halting-problem, s-m-n-theorem, kleene-normal-form-theorem, universal-partial-recursive-function, notation-for-partial-recursive-functions, partial-recursive-function, partial-functions-of-several-variables, decidable-set-and-relation, primitive-recursive-function, basic-primitive-recursive-functions, kleene-t-predicate, primitive-recursive-relation, computably-enumerable-set, ce-sets-equivalent-definitions, decidable-iff-set-and-complement-ce, code-of-finite-sequence]
sources:
  - ref: open-logic-project-text
    loc: "Rice's Theorem 절, Theorem (Rice's Theorem)과 따름정리, content/computability/computability-theory/rice-theorem.tex:23–124"
    checked: original
    note: "출처는 C 가 부분 계산 가능 함수의 집합이고 A = {n : φ_n ∈ C} 가 계산 가능하면 C 는 공집합이거나 부분 계산 가능 함수 전체라는 정리를 진술한다(23–28행). 같은 함수를 계산하는 두 첨자가 함께 들거나 함께 들지 않는 집합을 'index set' 이라 하고, 정리의 A 가 그런 집합이며 거꾸로 index set 은 그 첨자들이 계산하는 함수의 집합 C 로 A = {n : φ_n ∈ C} 꼴이라고 적는다(30–35행). 증명은 어디서도 정의되지 않는 함수 f 가 C 에 들지 않는다고 놓고(아니면 C 와 그 여집합을 바꾼다), g ∈ C 로 h(x, y) 를 Proj²₀(g(y), Un(x, x)) 로 만들어 s-m-n 정리의 s 로 x ∈ K 인 것과 s(e, x) ∈ A 인 것이 같게 한다(53–107행). 따름정리는 17 이 값으로 나오는 것, 상수인 것, 전역인 것, 정의된 곳에서 순증가하는 것의 첨자 집합이 결정가능하지 않다고 하고 모두 자명하지 않은 index set 이라고만 증명한다(111–124행). 이 항목의 (1)은 출처의 정리에 그 역(자명한 C 이면 결정가능)을 더한 것이고, (2)가 index set 의 설명, (4)의 (i), (iii)이 따름정리의 셋째, 첫째이다. 출처의 첨자 0 의 사영 Proj²₀ 은 이 사이트의 Proj^2_1 이다. 출처의 설명(37–51행)은 '입력 0 에서 멈추는가', '어디선가 멈추는가' 같은 물음도 결정할 수 없다고 적는데, (4)의 (ii)와 (iv)가 같은 물음이다. 반례 '1자리 표기인 수 전체'는 출처 30–35행의 index set 이 아닌 집합의 예이다."
  - ref: open-logic-project-text
    loc: "Totality is Undecidable 절, Proposition prop:total, content/computability/computability-theory/total.tex:12–52"
    checked: original
    note: "출처는 전역인 함수의 첨자 전체 Tot 이 계산 가능하지 않다는 명제를, x ∈ K 이면 0 이고 아니면 정의되지 않는 h(x, y) 에 s-m-n 정리를 써서 K 를 Tot 으로 옮기는 것으로 증명한다(19–52행). 이 항목의 (4)(i)이 그 명제이고, 라이스 정리의 증명이 이 논법을 C 에 드는 아무 함수 g 로 넓힌 것이라고 출처가 rice-theorem.tex 의 12–18행에서 적는다. 예시 '전역성의 경우에 정지 집합을 옮기는 σ' 는 출처의 k(x) 와 같은 발상이고, 출처의 h 가 상수 0 을 주는 곳에서 예시는 Succ 를 쓴다."
  - ref: open-logic-project-text
    loc: "Properties of Reducibility 절, content/computability/computability-theory/prop-reduce.tex:68–71"
    checked: original
    note: "출처의 연습문제는 f 가 A 를 B 로 옮기는 many-one 환원이면 χ_A = χ_B ∘ f 임을 보이라고 한다. (1)의 증명의 χ_K = Comp_1(χ_{A_C}, σ) 와 같은 발상이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(라이스 정리의 첫째 경우의 합성을 따라감, 출처의 처치–튜링 대목 대조)"
updated: 2026-12-17
---

:::statement
$\llbracket e \rrbracket_k$는 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이고, 부분 재귀 함수와 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이며, $1$자리 부분함수, 정의된다, 전역은 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이다. 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이고, $1$자리 부분함수의 값 전체는 [[ce-sets-equivalent-definitions|계산 가능 열거 집합의 동치인 정의]]의 것이다.

$1$자리 부분 재귀 함수로 이루어진 집합 $C$마다
$$
A_C = \{e \in \mathbb{Z}_{\ge 0} : \llbracket e \rrbracket_1 \in C\}
$$
로 쓴다.

다음이 성립한다.

1. (라이스 정리) $C$가 $1$자리 부분 재귀 함수로 이루어진 집합이면, $A_C$가 결정가능 집합인 것은 정확히 $C = \emptyset$이거나 $C$가 $1$자리 부분 재귀 함수 전체의 집합일 때이다. 앞의 경우 $A_C = \emptyset$이고 뒤의 경우 $A_C = \mathbb{Z}_{\ge 0}$이다.
2. (정하는 부분함수로만 정해지는 집합) $A \subseteq \mathbb{Z}_{\ge 0}$에 대하여 다음 둘은 같다.
   - (i) 모든 수 $e$, $e'$에서 $\llbracket e \rrbracket_1 = \llbracket e' \rrbracket_1$이면, $e \in A$인 것은 정확히 $e' \in A$일 때이다.
   - (ii) $1$자리 부분 재귀 함수로 이루어진 어떤 집합 $C$로 $A = A_C$이다.
3. (따름) $A \subseteq \mathbb{Z}_{\ge 0}$가 (2)의 (i)을 만족하고 결정가능 집합이면 $A = \emptyset$이거나 $A = \mathbb{Z}_{\ge 0}$이다.
4. (예) 다음 네 집합은 결정가능 집합이 아니다.
   - (i) $\llbracket e \rrbracket_1$이 전역인 수 $e$ 전체
   - (ii) $\llbracket e \rrbracket_1$이 $\langle 0 \rangle$에서 정의되는 수 $e$ 전체
   - (iii) $17$이 $\llbracket e \rrbracket_1$의 값 전체에 드는 수 $e$ 전체
   - (iv) $\llbracket e \rrbracket_1 = \emptyset$인 수 $e$ 전체
:::

:::english
$\llbracket e \rrbracket_k$ is as in "Kleene's normal form theorem". For a set $C$ of $1$-place partial recursive functions, let $A_C = \{e : \llbracket e \rrbracket_1 \in C\}$.

The following hold.

1. (Rice's theorem) If $C$ is a set of $1$-place partial recursive functions, then $A_C$ is decidable exactly when $C = \emptyset$ or $C$ is the set of all $1$-place partial recursive functions. In the first case $A_C = \emptyset$, in the second $A_C = \mathbb{Z}_{\ge 0}$.
2. For $A \subseteq \mathbb{Z}_{\ge 0}$ the following are equivalent: (i) whenever $\llbracket e \rrbracket_1 = \llbracket e' \rrbracket_1$, $e \in A$ exactly when $e' \in A$; (ii) $A = A_C$ for some set $C$ of $1$-place partial recursive functions.
3. If $A$ satisfies (2)(i) and is decidable, then $A = \emptyset$ or $A = \mathbb{Z}_{\ge 0}$.
4. The following sets are not decidable: (i) the numbers $e$ with $\llbracket e \rrbracket_1$ total; (ii) those with $\llbracket e \rrbracket_1$ defined at $\langle 0 \rangle$; (iii) those with $17$ among the values of $\llbracket e \rrbracket_1$; (iv) those with $\llbracket e \rrbracket_1 = \emptyset$.
:::

## 직관

수 $e$는 부분함수를 만드는 과정, 곧 프로그램을 적은 것이고 $\llbracket e \rrbracket_1$은 그 프로그램이 하는 일입니다. 라이스 정리는 프로그램이 하는 일에 관한 물음 가운데 결정가능한 것은 "늘 그렇다"와 "늘 아니다" 두 가지뿐이라고 말합니다. "입력 $0$에서 멈추는가", "언제나 멈추는가", "$17$을 내놓는 일이 있는가" 모두 결정가능하지 않습니다.

증명은 정지 집합을 옮겨 옵니다. 어디서도 정의되지 않는 부분함수 $\emptyset$이 $C$에 들지 않고 $g$가 $C$에 든다고 합시다. 수 $x$마다 "먼저 $\llbracket x \rrbracket_1$을 $x$에서 돌려 보고, 멈추면 그다음에 $g$를 계산한다"는 프로그램 $\sigma(x)$를 만듭니다. $x \in \mathrm{K}$이면 이 프로그램은 $g$를 계산하고, 아니면 어디서도 멈추지 않습니다. 그러니 $\sigma(x) \in A_C$인지를 알면 $x \in \mathrm{K}$인지를 알게 되는데, [[halting-problem|정지 문제]]에 의해 그럴 수는 없습니다. 프로그램 $\sigma(x)$를 $x$에서 원시 재귀 함수로 얻는 것이 [[s-m-n-theorem|s-m-n 정리]]의 (5)입니다.

라이스 정리가 막는 것은 $\llbracket e \rrbracket_1$에 관한 물음, 곧 (2)의 (i)을 만족하는 집합뿐입니다. 수 $e$ 자체에 관한 물음, 예를 들어 "$e$가 $1$자리 표기인가"는 결정가능할 수 있습니다(아래 반례).

## 증명

:::proof
[[s-m-n-theorem|s-m-n 정리]]를 "SMN", [[halting-problem|정지 문제]]를 "HP", [[kleene-normal-form-theorem|클리니 표준형 정리]]를 "NF", [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]를 "PRec", [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]을 "DR"로 줄여 번호를 인용한다.

**(1)** 먼저 두 자명한 경우를 본다. $C = \emptyset$이면 $A_C = \emptyset$이고 $\chi_{A_C} = \operatorname{Const}^1_0$이다. $C$가 $1$자리 부분 재귀 함수 전체이면 NF의 (1)에 의해 $A_C = \mathbb{Z}_{\ge 0}$이고 $\chi_{A_C} = \operatorname{Const}^1_1$이다. 상수함수는 원시 재귀 함수이므로([[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)) PRec의 (4)에 의해 재귀 함수이고, 두 경우 모두 $A_C$는 결정가능 집합이다.

이제 $C \ne \emptyset$이고 $C$가 $1$자리 부분 재귀 함수 전체가 아니라 하고, $A_C$가 결정가능 집합이 아님을 보인다.

*첫째 경우: $\emptyset \notin C$.* $C \ne \emptyset$이므로 $g \in C$를 하나 잡는다. $2$자리 부분함수
$$
\begin{aligned}
h_1 &= \operatorname{Comp}_2(g, \operatorname{Proj}^2_2), \\
h_2 &= \operatorname{Comp}_2(\operatorname{Univ}_1, \operatorname{Proj}^2_1, \operatorname{Proj}^2_1), \\
h &= \operatorname{Comp}_2(\operatorname{Proj}^2_1, h_1, h_2)
\end{aligned}
$$
를 둔다. 여기서 $\operatorname{Univ}_1$은 [[universal-partial-recursive-function|보편 부분 재귀 함수]]의 것이다. 부분함수의 합성의 정의([[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]])에 의해, $h_1$이 $\langle x, y \rangle$에서 정의되는 것은 정확히 $g$가 $\langle y \rangle$에서 정의될 때이고 그 값은 $g(y)$이며, $h_2$가 $\langle x, y \rangle$에서 정의되는 것은 정확히 $\operatorname{Univ}_1$이 $\langle x, x \rangle$에서 정의될 때이다. $\operatorname{Proj}^2_1$은 전역이므로, $h$가 $\langle x, y \rangle$에서 정의되는 것은 정확히 그 둘이 모두 성립할 때이고 그때 $h(x, y) = g(y)$이다. $g$, 사영, $\operatorname{Univ}_1$([[universal-partial-recursive-function|보편 부분 재귀 함수]]의 (1))은 부분 재귀 함수이므로 PRec의 (1)에 의해 $h$는 $2$자리 부분 재귀 함수이다.

SMN의 (5)를 $m = n = 1$로 $h$에 쓰면, $1$자리 원시 재귀 함수 $\sigma$가 있어 모든 수 $x$, $y$에서 $\llbracket \sigma(x) \rrbracket_1$이 $\langle y \rangle$에서 정의되는 것은 정확히 $h$가 $\langle x, y \rangle$에서 정의될 때이고, 그때 $\llbracket \sigma(x) \rrbracket_1(y) = h(x, y)$이다. 수 $x$를 고정하고 두 경우로 나눈다.
- $x \in \mathrm{K}$이면 HP의 (1)에 의해 $\operatorname{Univ}_1$이 $\langle x, x \rangle$에서 정의된다. 그래서 $\llbracket \sigma(x) \rrbracket_1$이 $\langle y \rangle$에서 정의되는 것은 정확히 $g$가 $\langle y \rangle$에서 정의될 때이고 그때 값은 $g(y)$이다. [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (1)(iii)에 의해 $\llbracket \sigma(x) \rrbracket_1 = g \in C$이므로 $\sigma(x) \in A_C$이다.
- $x \notin \mathrm{K}$이면 HP의 (1)에 의해 $\operatorname{Univ}_1$이 $\langle x, x \rangle$에서 정의되지 않으므로 $h$는 어떤 $\langle x, y \rangle$에서도 정의되지 않는다. 그래서 $\llbracket \sigma(x) \rrbracket_1$의 정의역은 비어 있고 $\llbracket \sigma(x) \rrbracket_1 = \emptyset \notin C$이므로 $\sigma(x) \notin A_C$이다.

따라서 모든 $x$에서 $x \in \mathrm{K}$인 것은 정확히 $\sigma(x) \in A_C$일 때이고, $\chi_{\mathrm{K}} = \operatorname{Comp}_1(\chi_{A_C}, \sigma)$이다. $A_C$가 결정가능 집합이라 하면 $\chi_{A_C}$는 재귀 함수이고, $\sigma$는 PRec의 (4)에 의해 재귀 함수이므로 PRec의 (5)에 의해 $\chi_{\mathrm{K}}$가 재귀 함수가 된다. 이것은 HP의 (2)와 어긋나므로 $A_C$는 결정가능 집합이 아니다.

*둘째 경우: $\emptyset \in C$.* $1$자리 부분 재귀 함수 가운데 $C$에 들지 않는 것 전체를 $C'$이라 하자. $\emptyset \notin C'$이다. $C$가 $1$자리 부분 재귀 함수 전체가 아니므로 $C' \ne \emptyset$이고, $C \ne \emptyset$이므로 $C$의 원소는 $C'$에 들지 않는 $1$자리 부분 재귀 함수여서 $C'$은 $1$자리 부분 재귀 함수 전체가 아니다. NF의 (1)에 의해 수 $e$마다 $\llbracket e \rrbracket_1$은 $C$와 $C'$ 가운데 정확히 하나에 드므로 $A_{C'} = \mathbb{Z}_{\ge 0} - A_C$이다. 첫째 경우에 의해 $A_{C'}$은 결정가능 집합이 아니다. $A_C$가 결정가능 집합이면 DR의 (7)에 의해 그 여집합 $A_{C'}$도 결정가능 집합이 되므로, $A_C$는 결정가능 집합이 아니다.

**(2)** (ii)에서 (i): $A = A_C$이고 $\llbracket e \rrbracket_1 = \llbracket e' \rrbracket_1$이면, $\llbracket e \rrbracket_1 \in C$인 것과 $\llbracket e' \rrbracket_1 \in C$인 것이 같으므로 $e \in A$인 것과 $e' \in A$인 것이 같다.

(i)에서 (ii): $C = \{\llbracket e \rrbracket_1 : e \in A\}$로 두면 NF의 (1)에 의해 $C$는 $1$자리 부분 재귀 함수로 이루어진 집합이다. $e \in A$이면 $\llbracket e \rrbracket_1 \in C$이므로 $e \in A_C$이다. 거꾸로 $e \in A_C$이면 $\llbracket e \rrbracket_1 = \llbracket e' \rrbracket_1$인 $e' \in A$가 있고, (i)에 의해 $e \in A$이다. 따라서 $A = A_C$이다.

**(3)** (2)에 의해 $A = A_C$인 $C$가 있다. $A$가 결정가능 집합이므로 (1)에 의해 $C = \emptyset$이거나 $C$가 $1$자리 부분 재귀 함수 전체이고, 차례로 $A = \emptyset$, $A = \mathbb{Z}_{\ge 0}$이다.

**(4)** 네 집합은 각각 다음 $C$의 $A_C$이다. NF의 (1)에 의해 $\llbracket e \rrbracket_1$은 늘 $1$자리 부분 재귀 함수이므로, 예를 들어 "$\llbracket e \rrbracket_1$이 전역"인 것은 정확히 $\llbracket e \rrbracket_1$이 (i)의 $C$에 들 때이다.
- (i) 전역인 $1$자리 부분 재귀 함수 전체
- (ii) $\langle 0 \rangle$에서 정의되는 $1$자리 부분 재귀 함수 전체
- (iii) $17$이 값 전체에 드는 $1$자리 부분 재귀 함수 전체
- (iv) $\{\emptyset\}$

$\operatorname{Succ}$와 $\operatorname{Const}^1_{17}$은 원시 재귀 함수이므로 PRec의 (4)에 의해 전역인 $1$자리 부분 재귀 함수이다. $\emptyset$은 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (4)에 의해 $1$자리 부분 재귀 함수이고, $W_1$은 비어 있지 않으므로 전역이 아니며 $\langle 0 \rangle$에서 정의되지 않고 값이 없다. 그래서
- (i), (ii)의 $C$에는 $\operatorname{Succ}$가 들고 $\emptyset$이 들지 않으며,
- (iii)의 $C$에는 $\operatorname{Const}^1_{17}$이 들고 $\emptyset$이 들지 않으며,
- (iv)의 $C$에는 $\emptyset$이 들고 $\operatorname{Succ}$가 들지 않는다.

어느 $C$도 공집합이 아니고 $1$자리 부분 재귀 함수 전체도 아니므로, (1)에 의해 네 집합은 결정가능 집합이 아니다.
:::

## 예시와 반례

:::example[전역성의 경우에 정지 집합을 옮기는 σ]
(4)의 (i), 곧 $C$가 전역인 $1$자리 부분 재귀 함수 전체인 경우에 (1)의 증명을 $g = \operatorname{Succ}$로 따라가 봅니다. $h(x, y)$는 $\operatorname{Univ}_1$이 $\langle x, x \rangle$에서 정의될 때만 정의되고 그때 $y + 1$입니다. [[halting-problem|정지 문제]]의 예시 '정지 집합에 드는 수와 들지 않는 수'에서 $24 \in \mathrm{K}$, $0 \notin \mathrm{K}$였으므로,
- $\llbracket \sigma(24) \rrbracket_1 = \operatorname{Succ}$는 전역이고 $\sigma(24) \in A_C$이며,
- $\llbracket \sigma(0) \rrbracket_1 = \emptyset$은 전역이 아니고 $\sigma(0) \notin A_C$입니다.

$\sigma$는 $x$를 계산하지 않고 $x$를 적어 넣은 프로그램의 부호만 만드는 원시 재귀 함수이고, $\sigma(x)$가 $A_C$에 드는지가 $x$가 $\mathrm{K}$에 드는지를 그대로 옮깁니다.
:::

:::counterexample[1자리 표기인 수 전체]
$e$가 $1$자리 표기인 수 $e$ 전체를 $N$이라 합시다. [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (2)에 의해 $e$가 $k$자리 표기인 $\langle e, k \rangle$ 전체는 원시 재귀 관계이므로, [[primitive-recursive-relation|원시 재귀 관계]]의 (3)(둘째 자리에 $\operatorname{Const}^1_1$을 넣는다)과 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (7)에 의해 $N$은 결정가능 집합입니다. 그런데 $N \ne \emptyset$($24 \in N$)이고 $N \ne \mathbb{Z}_{\ge 0}$($0 \notin N$)입니다.

이것은 (3)과 어긋나지 않습니다. $N$은 (2)의 (i)을 만족하지 않기 때문입니다. 같은 표기의 (4)에 의해 $\operatorname{den}(e_1) = \emptyset$인 $1$자리 표기 $e_1$이 있고, [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (2)에 의해 $\llbracket e_1 \rrbracket_1 = \emptyset = \llbracket 0 \rrbracket_1$입니다. 그런데 $e_1 \in N$이고 $0 \notin N$입니다. "$1$자리 표기인가"는 $\llbracket e \rrbracket_1$이 아니라 수 $e$의 생김새에 관한 물음입니다.
:::

## 확인 질문

:::check[(4)의 (ii)의 집합의 여집합은 계산 가능 열거 집합인가?]
아닙니다. [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (1)에 의해 (ii)의 집합은 $\{e : \exists s\, \mathrm{T}_1(e, 0, s)\}$이고, $\mathrm{T}_1$에 $0$을 넣은 관계는 [[kleene-t-predicate|클리니의 T 관계]]의 (1)과 [[primitive-recursive-relation|원시 재귀 관계]]의 (3)에 의해 원시 재귀 관계이므로, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)과 [[computably-enumerable-set|계산 가능 열거 집합]]의 정의에 의해 (ii)의 집합은 계산 가능 열거 집합입니다. (4)에 의해 이것은 결정가능 집합이 아니므로, [[decidable-iff-set-and-complement-ce|결정가능 집합은 그 집합과 여집합이 계산 가능 열거 집합인 집합이다]]의 (1)에 의해 그 여집합은 계산 가능 열거 집합이 아닙니다.
:::

:::check[(1)의 증명에서 ∅ ∈ C 인 경우를 따로 다루는 까닭은?]
첫째 경우의 $\sigma$에서 $x \notin \mathrm{K}$이면 $\llbracket \sigma(x) \rrbracket_1 = \emptyset$입니다. $\emptyset \in C$이면 $x \in \mathrm{K}$일 때와 아닐 때 모두 $\sigma(x) \in A_C$가 되어, $\sigma(x) \in A_C$인지로는 $x \in \mathrm{K}$인지를 알 수 없습니다. 그래서 그때는 $C$ 대신 $C'$을 써서 $\emptyset$이 들지 않게 하고, 여집합으로 돌아옵니다.
:::
