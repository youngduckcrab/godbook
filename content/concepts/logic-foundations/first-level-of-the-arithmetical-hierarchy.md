---
title: 산술 위계의 첫째 단
title_en: The First Level of the Arithmetical Hierarchy
aliases: [Σ⁰₁-집합은 계산 가능 열거 집합이다, Δ⁰₁-관계는 재귀 관계이다, first level of the arithmetical hierarchy, Sigma-0-1 sets are the c.e. sets]
kind: proposition
field: logic-foundations
msc: ["03D55", "03D25"]
level: undergrad
proof: full
summary: 산술 위계의 첫째 단은 이미 아는 것들이다. Σ⁰₁-집합은 정확히 계산 가능 열거 집합이고, Δ⁰₁-관계는 정확히 재귀 관계이며, k자리 Σ⁰₁-관계는 정확히 k자리 부분 재귀 함수의 정의역이다. 정지 집합 K 는 Σ⁰₁-집합이지만 Π⁰₁-집합이 아니다. 또 부분함수가 부분 재귀 함수인 것은 정확히 그 그래프가 Σ⁰₁-관계일 때이다.
requires: [arithmetical-hierarchy, partial-functions-of-several-variables, partial-recursive-function, decidable-set-and-relation, computably-enumerable-set, kleene-t-predicate, halting-problem, closure-of-the-arithmetical-hierarchy, code-of-finite-sequence, decidable-iff-set-and-complement-ce, unbounded-minimization, kleene-normal-form-theorem, complement-of-halting-set-not-ce, pairing-on-nonnegative-integers]
sources:
  - ref: sep-recursive-functions
    loc: "3.6.1절 The arithmetical hierarchy, Proposition 3.8, Proposition 3.9 와 Definition 3.15 뒤의 예; 3.3절 Computable and Computably Enumerable Sets, Proposition 3.2, Proposition 3.4, Corollary 3.1"
    checked: original
    note: "출처의 Proposition 3.8 은 관계가 계산 가능 열거인 것은 Σ⁰₁ 논리식으로 정의될 때이고, 계산 가능한 것은 Δ⁰₁ 논리식으로 정의될 때라는 것이다. 이 항목의 (1), (2)는 논리식 대신 이 사이트의 산술 위계로 진술한 것이다. 출처는 뒤의 것을 'if R is recursive then both R and R̄ are c.e.' 로 한 방향만 설명하고, 이 항목은 두 방향을 결정가능 집합의 판정에서 얻는다. (3)의 T_k 꼴은 출처의 Proposition 3.9 에 해당한다. (4)의 앞부분은 출처가 K 는 Σ⁰₁ 이고 그 여집합은 Π⁰₁ 이라고 적는 것이다. 3.3절에는 같은 사실이 위계의 말 없이 있다. Proposition 3.2 는 계산 가능 열거 집합, 계산 가능한 관계에 ∃y 를 붙인 집합, 부분 계산 가능 함수의 정의역이 같다는 것이고((1)과, k = 1 일 때 (3)의 (i), (ii)), Proposition 3.4(포스트 1944년)는 A 가 계산 가능한 것은 A 와 여집합이 모두 계산 가능 열거일 때라는 것이며((2)), Corollary 3.1 은 K 가 계산 가능 열거이고 그 여집합은 아니라는 것이다((4))."
  - ref: coq-synthetic-computability
    loc: "theories/PostsTheorem/ArithmeticalHierarchySemantic.v:100–112"
    checked: original
    note: "출처의 보조정리 semi_dec_iff_Σ1 은 k자리 관계가 반결정가능한 것이 정확히 1단의 Σ 일 때라는 것이고, 이 항목의 (3)과 같은 자리의 사실이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\Sigma^0_n(k)$, $\Pi^0_n(k)$, $\Delta^0_n(k)$와 $\Sigma^0_n$-집합 같은 말은 [[arithmetical-hierarchy|산술 위계]]의 것이다. $W_k$, $k$자리 부분함수, 정의역 $\operatorname{dom}$은 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이고, 부분 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다. 재귀 관계와 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이고, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이며, $\mathrm{T}_k$는 [[kleene-t-predicate|클리니의 T 관계]]의 것이고, 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이다. 아래에서 $k \ge 0$은 정수이다.

다음이 성립한다.

1. (계산 가능 열거 집합) $A \subseteq \mathbb{Z}_{\ge 0}$가 $\Sigma^0_1$-집합인 것은 정확히 계산 가능 열거 집합일 때이고, $\Pi^0_1$-집합인 것은 정확히 $\mathbb{Z}_{\ge 0} - A$가 계산 가능 열거 집합일 때이다.
2. (재귀 관계) $\Delta^0_1(k) = \Delta^0_0(k)$이다. 곧 $k$자리 관계가 $\Delta^0_1$-관계인 것은 정확히 재귀 관계일 때이고, $A \subseteq \mathbb{Z}_{\ge 0}$가 $\Delta^0_1$-집합인 것은 정확히 결정가능 집합일 때이다.
3. (정의역) $k$자리 관계 $R$에 대하여 다음은 서로 같다.
   - (i) $R \in \Sigma^0_1(k)$이다.
   - (ii) $R = \operatorname{dom} f$인 $k$자리 부분 재귀 함수 $f$가 있다.
   - (iii) 수 $e$가 있어, 모든 $\vec{x} \in W_k$에서 $R(\vec{x})$인 것은 정확히 $\mathrm{T}_k(e, \vec{x}, s)$인 $s$가 있을 때이다.
4. (정지 집합) $\mathrm{K}$는 $\Sigma^0_1$-집합이고 $\Pi^0_1$-집합이 아니다. $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 $\Pi^0_1$-집합이고 $\Sigma^0_1$-집합이 아니다.
5. (그래프) $f$가 $k$자리 부분함수일 때, $f$가 부분 재귀 함수인 것은 정확히 $\vec{x} \in \operatorname{dom} f$이고 $f(\vec{x}) = y$인 $\langle \vec{x}, y \rangle$ 전체, 곧 $f$의 그래프가 $\Sigma^0_1(k+1)$의 원소일 때이다.
:::

:::english
Notation is as in "the arithmetical hierarchy".

1. A set of numbers is $\Sigma^0_1$ iff it is computably enumerable, and $\Pi^0_1$ iff its complement is computably enumerable.
2. $\Delta^0_1(k) = \Delta^0_0(k)$: a relation is $\Delta^0_1$ iff it is recursive, and a set is $\Delta^0_1$ iff it is decidable.
3. For a $k$-place relation $R$ the following are equivalent: (i) $R \in \Sigma^0_1(k)$; (ii) $R = \operatorname{dom} f$ for some $k$-place partial recursive function $f$; (iii) there is a number $e$ such that, for all $\vec{x}$, $R(\vec{x})$ iff $\mathrm{T}_k(e, \vec{x}, s)$ for some $s$.
4. The halting set $\mathrm{K}$ is $\Sigma^0_1$ but not $\Pi^0_1$; its complement is $\Pi^0_1$ but not $\Sigma^0_1$.
5. A $k$-place partial function $f$ is partial recursive iff its graph $\{\langle \vec{x}, y \rangle : \vec{x} \in \operatorname{dom} f,\ f(\vec{x}) = y\}$ is in $\Sigma^0_1(k+1)$.
:::

## 직관

첫째 단은 재귀 관계에 한정 기호를 하나 붙인 것입니다. "이런 $y$가 있다"가 하나 붙은 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 정의 그대로입니다. 그래서 산술 위계는 결정가능 집합과 계산 가능 열거 집합을 나누던 자를 위로 늘인 것으로 볼 수 있습니다.

(2)는 "있다" 꼴로도 "모든" 꼴로도 적을 수 있는 관계는 재귀 관계라고 말합니다. $R(\vec{x})$가 참이면 "있다" 쪽의 증인이 언젠가 나오고, 거짓이면 "모든" 쪽의 반례가 언젠가 나오므로, 둘을 함께 찾으면 늘 답이 나옵니다.

(5)는 함수를 그 그래프로 바꾸어 말하는 방법입니다. 부분함수를 계산하는 방법이 있다는 것과, "이 값이다"라는 주장이 참일 때 그것을 확인할 증거를 찾을 수 있다는 것이 같은 말입니다.

## 증명

:::idea
(1)은 정의를 옮긴 것이다. (2)는 관계를 부호의 집합으로 옮겨 "집합과 여집합이 둘 다 계산 가능 열거 집합이면 결정가능 집합이다"를 쓴다. (3)은 최소화와 클리니 표준형 정리이고, (5)의 어려운 방향은 값과 증인의 짝을 최소화로 찾는 것이다.
:::

:::hint[(5)에서 그래프로부터 함수를 되찾기]
그래프가 $\exists w\, S(\vec{x}, y, w)$이면, $\vec{x}$가 주어졌을 때 $y$와 $w$를 한꺼번에 찾아야 한다. 짝 하나를 최소화로 찾고 왼쪽 성분을 꺼낸다.
:::

:::proof
[[arithmetical-hierarchy|산술 위계]]를 "AH", [[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]을 "CL", [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]을 "DEC"로 줄여 번호를 인용한다.

**(1)** AH의 (2)(i)에 의해 $\{\langle x \rangle : x \in A\} \in \Sigma^0_1(1)$인 것은 정확히 $2$자리 재귀 관계 $R$이 있어 $A = \{x : \exists y\, R(x, y)\}$일 때이다. 이것은 계산 가능 열거 집합의 정의이다. $\Pi^0_1$ 쪽은 AH의 (3)에 의해 여집합의 $\Sigma^0_1$ 쪽이다.

**(2)** CL의 (2)에 의해 $\Delta^0_0(k) \subseteq \Delta^0_1(k)$이다. $R \in \Delta^0_1(k)$라 하고 $A_R = \{\operatorname{code}(\vec{x}) : \vec{x} \in R\}$로 두자([[code-of-finite-sequence|유한열의 부호]]). CL의 (6)에 의해 $A_R$은 $\Sigma^0_1$-집합이고 $\Pi^0_1$-집합이므로, (1)에 의해 $A_R$과 $\mathbb{Z}_{\ge 0} - A_R$은 둘 다 계산 가능 열거 집합이다. [[decidable-iff-set-and-complement-ce|결정가능 집합은 그 집합과 여집합이 계산 가능 열거 집합인 집합이다]]의 (1)에 의해 $A_R$은 결정가능 집합, 곧 AH의 (2)에 의해 $\Sigma^0_0$-집합이고, 다시 CL의 (6)에 의해 $R \in \Sigma^0_0(k)$이다. 수의 집합에 관한 것은 $k = 1$인 경우와 DEC의 (7)이다.

**(3)** (i)이면 (ii)이다. $R$이 $(k+1)$자리 재귀 관계 $S$의 $\exists y\, S(\vec{x}, y)$라 하자. DEC의 (5)에 의해 $\mu y\, [S(\vec{x}, y)]$가 정의되는 $\vec{x}$에서 그 값을 갖는 $k$자리 부분함수는 부분 재귀 함수이고, [[unbounded-minimization|최소화]]의 (3)에 의해 그 정의역은 $S(\vec{x}, y)$인 $y$가 있는 $\vec{x}$ 전체, 곧 $R$이다.

(ii)이면 (iii)이다. [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (3)에 의해 $f = \llbracket e \rrbracket_k$인 수 $e$가 있고, 같은 정리의 (1)에 의해 $\vec{x} \in \operatorname{dom} \llbracket e \rrbracket_k$인 것은 정확히 $\mathrm{T}_k(e, \vec{x}, s)$인 $s$가 있을 때이다.

(iii)이면 (i)이다. 클리니 표준형 정리의 (1)에 의해 $\mathrm{T}_k(e, \vec{x}, s)$인 $\langle \vec{x}, s \rangle$ 전체는 원시 재귀 관계이고, DEC의 (1)에 의해 재귀 관계이다.

**(4)** 정지 문제의 (1)에 의해 $\mathrm{K}$는 계산 가능 열거 집합이고, [[complement-of-halting-set-not-ce|정지 집합의 여집합은 계산 가능 열거 집합이 아니다]]의 (2)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 계산 가능 열거 집합이 아니다. (1)을 $\mathrm{K}$와 $\mathbb{Z}_{\ge 0} - \mathrm{K}$에 쓴다.

**(5)** $f$가 부분 재귀 함수라 하자. 클리니 표준형 정리의 (3)과 (1)에 의해 수 $e$가 있어, $\vec{x} \in \operatorname{dom} f$인 것은 정확히 $\mathrm{T}_k(e, \vec{x}, s)$인 $s$가 있을 때이고, 그런 모든 $s$에서 $\mathrm{U}(s) = f(\vec{x})$이다($\mathrm{U}$는 클리니의 T 관계의 것이다). 그래서 $\langle \vec{x}, y \rangle$가 $f$의 그래프에 드는 것은 정확히 $\mathrm{T}_k(e, \vec{x}, s)$이고 $\mathrm{U}(s) = y$인 $s$가 있을 때이다. 클리니의 T 관계의 (1)에 의해 $\mathrm{T}_k$와 $\mathrm{U}$는 원시 재귀이므로 "$\mathrm{T}_k(e, \vec{x}, s)$이고 $\mathrm{U}(s) = y$"는 재귀 관계이고(DEC의 (2), (3)), 그래프는 $\Sigma^0_1(k+1)$의 원소이다.

거꾸로 $f$의 그래프가 $(k+2)$자리 재귀 관계 $S$의 $\exists w\, S(\vec{x}, y, w)$라 하자. [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (4)와 DEC의 (3)에 의해 $S(\vec{x}, \operatorname{left}(z), \operatorname{right}(z))$인 $\langle \vec{x}, z \rangle$ 전체는 재귀 관계이다. DEC의 (5)에 의해 $\vec{x}$에서 값이 $\mu z\, [S(\vec{x}, \operatorname{left}(z), \operatorname{right}(z))]$인 $k$자리 부분함수 $h$는 부분 재귀 함수이고, $\operatorname{Comp}_k(\operatorname{left}, h)$도 부분 재귀 함수이다(부분 재귀 함수와 재귀 함수의 (1)). 이것이 $f$임을 보인다. $\vec{x} \in \operatorname{dom} f$이면 $y = f(\vec{x})$에 $S(\vec{x}, y, w)$인 $w$가 있으므로 $z = \operatorname{pair}(y, w)$가 찾는 조건을 만족하고, $h$는 $\vec{x}$에서 정의된다. 거꾸로 $h$가 $\vec{x}$에서 정의되고 $z = h(\vec{x})$이면 $S(\vec{x}, \operatorname{left}(z), \operatorname{right}(z))$이므로 $\langle \vec{x}, \operatorname{left}(z) \rangle$가 $f$의 그래프에 든다. 곧 $\vec{x} \in \operatorname{dom} f$이고 $f(\vec{x}) = \operatorname{left}(h(\vec{x}))$이다.
:::

## 예시와 반례

:::example[표기가 아닌 수와 공집합]
(3)(iii)의 $e$는 표기가 아니어도 됩니다. $e$가 $k$자리 표기가 아니면 [[kleene-t-predicate|클리니의 T 관계]]의 (3)에 의해 $\mathrm{T}_k(e, \vec{x}, s)$인 $\vec{x}$와 $s$가 없으므로, 이런 $e$는 모두 $R = \emptyset$을 줍니다. $\emptyset$은 어디에서도 정의되지 않는 $k$자리 부분함수 $\emptyset$의 정의역이고, 이 부분함수도 부분 재귀 함수입니다.
:::

:::example[경우를 나누어 정한 부분함수]
$A$가 계산 가능 열거 집합일 때, $x \in A$이면 $f(x) = x + 1$이고 $x \notin A$이면 정의되지 않는 $1$자리 부분함수 $f$를 봅니다. 그래프는 "$x \in A$이고 $y = x + 1$"인 $\langle x, y \rangle$ 전체입니다. (1)과 [[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]의 (1)에 의해 앞의 조건은 $\Sigma^0_1$-관계이고, 뒤의 조건은 재귀 관계이므로, 같은 항목의 (2)와 (4)에 의해 그래프는 $\Sigma^0_1$-관계입니다. (5)에 의해 $f$는 부분 재귀 함수입니다. $f$를 계산하는 방법을 따로 적지 않고 그래프의 모양만 보고 얻은 결론입니다.
:::

:::counterexample[정의되지 않는 곳에 값을 주기]
위의 예에서 $A = \mathrm{K}$로 두고, 정의되지 않던 곳에 값 $0$을 주어 $x \in \mathrm{K}$이면 $g(x) = x + 1$, 아니면 $g(x) = 0$이라 합시다. $g$는 재귀 함수가 아닙니다. 재귀 함수라면 $g(x) \ne 0$인 $x$ 전체인 $\mathrm{K}$가 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (2)와 (3)에 의해 결정가능 집합이 되어 [[halting-problem|정지 문제]]의 (2)와 어긋납니다. 그래서 (5)에 의해 $g$의 그래프는 $\Sigma^0_1$-관계가 아닙니다. "$x \notin \mathrm{K}$이고 $y = 0$"이라는 조건이 들어왔기 때문입니다.
:::

## 확인 질문

:::check[$f$가 전역이고 그래프가 $\Sigma^0_1$-관계이면 그래프는 재귀 관계인가?]
그렇습니다. (5)에 의해 $f$는 부분 재귀 함수이고 전역이므로 재귀 함수이며, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3)에 의해 재귀 함수의 그래프는 재귀 관계입니다. 전역이 아니면 그렇지 않을 수 있습니다. $\mathrm{K}$에서만 정의되고 값이 $0$인 부분함수의 그래프가 재귀 관계라면 $y = 0$을 넣어 $\mathrm{K}$가 결정가능 집합이 됩니다.
:::

:::check[$\Sigma^0_1(1)$과 $\Pi^0_1(1)$의 합집합은 $1$자리 관계 전체인가?]
아닙니다. 그 까닭을 하나 봅시다. $A = \{2x : x \in \mathrm{K}\} \cup \{2x + 1 : x \notin \mathrm{K}\}$라 하면, $2x + 1 \in A$인 $x$ 전체는 $\mathbb{Z}_{\ge 0} - \mathrm{K}$이고 $2x \in A$인 $x$ 전체는 $\mathrm{K}$입니다. $A$가 $\Sigma^0_1$-집합이면 [[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]의 (1)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K}$도 $\Sigma^0_1$-집합이고, $\Pi^0_1$-집합이면 $\mathrm{K}$도 $\Pi^0_1$-집합입니다. 둘 다 (4)와 어긋납니다.
:::
