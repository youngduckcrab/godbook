---
title: 정지 문제
title_en: The Halting Problem
aliases: [정지 문제의 결정 불가능성, 정지 집합, 정지 관계, halting problem, undecidability of the halting problem, halting set, self-halting set]
kind: theorem
field: logic-foundations
msc: ["03D25"]
level: undergrad
proof: full
summary: 수 e 가 정하는 1자리 부분함수 ⟦e⟧₁ 이 e 자신에서 정의되는 e 전체를 정지 집합 K, ⟦e⟧₁ 이 x 에서 정의되는 ⟨e, x⟩ 전체를 정지 관계 H 라 한다. K 는 계산 가능 열거 집합이지만 결정가능 집합이 아니고, H 는 재귀 관계가 아니다. K 의 특성함수가 재귀 함수라면 χ_K(x) = 0 일 때만 끝나는 찾기가 어떤 ⟦e⟧₁ 이 되어, e 가 K 에 드는 것과 들지 않는 것이 같아지기 때문이다.
requires: [ce-sets-equivalent-definitions, notation-for-partial-recursive-functions, code-of-finite-sequence, primitive-recursive-relation, computably-enumerable-set, decidable-set-and-relation, kleene-normal-form-theorem, kleene-t-predicate, universal-partial-recursive-function, partial-recursive-function, unbounded-minimization, partial-functions-of-several-variables, primitive-recursive-function]
sources:
  - ref: open-logic-project-text
    loc: "There Are Non-Computable Sets 절, Theorem thm:K-0, thm:K, content/computability/computability-theory/non-comp-set.tex:16–61"
    checked: original
    note: "출처는 K₀ = {⟨e, x⟩ : φ_e(x) 가 정의된다} 가 계산 가능 열거 집합이지만 계산 가능하지 않다는 정리(16–34행)를 두고, K₀ 을 'halting set', K = {e : φ_e(e) 가 정의된다} 를 'self-halting set' 이라 부른다(36–40행). 이어서 K 가 계산 가능 열거 집합이지만 결정가능하지 않다는 정리를 진술하고(42–45행), χ_K(e) = 0 이면 1 이고 아니면 정의되지 않는 d 의 표기 k 에서 d(k) 가 정의되는 것과 φ_k(k) 가 정의되지 않는 것이 같아진다는 귀류로 증명하며, K 가 f(x) = μy T(x, x, y) 의 정의역이므로 계산 가능 열거 집합이라고 적는다(47–61행). 확인 질문 'K 가 계산 가능 열거 집합이라는 것은 동치인 정의의 (2)에서 바로 나오는가?' 의 '다른 길'(K 를 한 부분함수의 정의역으로 보는 것)이 이 60행과 같은 발상이다. 이 항목의 (1), (2)가 그 정리이다. 이 항목은 출처의 K 를 정지 집합, K₀ 에 해당하는 2자리 관계를 정지 관계라 부르고((3)), 출처가 K₀ 을 수의 쌍의 부호의 집합으로 두는 것과 달리 2자리 관계로 둔다. (2)의 증명의 g 는 출처의 d 와 같은 발상이고 값이 1 대신 0 이다."
  - ref: open-logic-project-text
    loc: "The Halting Problem 절, Theorem thm:halting-problem, content/computability/computability-theory/halting-problem.tex:23–82"
    checked: original
    note: "출처는 Un(e, x) 가 정의되면 1, 아니면 0 인 함수 h 가 계산 가능하지 않다는 정리를 진술하고(23–34행), 두 증명을 준다. 첫째는 h 로 전역 보편 함수 Un′ 을 만들어 보편 계산 가능 함수가 없다는 정리와 어긋나게 하는 것이고(36–60행), 둘째는 h(x, x) = 0 이면 0 이고 아니면 정의되지 않는 g 를 μy (h(x, x) = 0) 로 만들어 그 표기 e 에서 모순을 얻는 것이다(62–82행). 출처의 h 는 이 항목의 정지 관계 H 의 특성함수이고, (3)이 그 정리이다. 이 항목은 둘째 증명의 발상으로 먼저 K 에 대한 (2)를 보이고, (3)은 대각선 자리 ⟨x, x⟩ 를 넣어 (2)에서 얻는다. 같은 책의 recursive-functions 장 The Halting Problem 절(content/computability/recursive-functions/halting-problem.tex:12–90)은 정지 함수 h(e, x) 가 부분 재귀 함수가 아니라는 정리를 h(y, y) = 0 이면 1 이고 아니면 μx (x ≠ x) 인 d 의 첨자로 증명하고, e 가 첨자가 아닐 때도 h(e, x) = 0 이라고 적는다(47–48행). 앞의 것은 (2), (3)의 증명과 같은 발상이고, 뒤의 것은 예시 '정지 집합에 드는 수와 들지 않는 수'에서 0 ∉ K 인 까닭과 같은 점이다. computability-theory 장 complete-ce-sets.tex 의 44–49행은 K 를 K₀ 으로 환원할 수 있다고 적고 그 환원을 연습문제로 묻는데, (3)의 증명에서 대각선 자리 ⟨x, x⟩ 를 넣는 것이 그 환원이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(정의 조건 (ii)의 출처 주장을 원문 대조, k = 0 과 0 의 경우 대입)"
updated: 2026-12-17
---

:::statement
$\llbracket e \rrbracket_k$는 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이고, $\mathrm{T}_k$는 [[kleene-t-predicate|클리니의 T 관계]]의 것이며, $\operatorname{Univ}_1$은 [[universal-partial-recursive-function|보편 부분 재귀 함수]]의 것이다. 정의된다는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이고, 재귀 관계, 결정가능 집합, 특성함수 $\chi_A$는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이며, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이다.

**정지 집합과 정지 관계.** $\llbracket e \rrbracket_1$이 $\langle x \rangle$에서 정의되는 $\langle e, x \rangle$ 전체의 $2$자리 관계를 **정지 관계**(halting relation)라 하고 $\mathrm{H}$로 쓴다. $\llbracket e \rrbracket_1$이 $\langle e \rangle$에서 정의되는 수 $e$ 전체의 집합, 곧 $\mathrm{K} = \{e \in \mathbb{Z}_{\ge 0} : \mathrm{H}(e, e)\}$를 **정지 집합**(halting set)이라 한다.

다음이 성립한다.

1. (계산 가능 열거) $\mathrm{H}(e, x)$인 것은 정확히 $\mathrm{T}_1(e, x, s)$인 수 $s$가 있을 때이고, 또 정확히 $\operatorname{Univ}_1$이 $\langle e, x \rangle$에서 정의될 때이다. 따라서 $\mathrm{K} = \{e : \exists s\, \mathrm{T}_1(e, e, s)\}$이고, $\mathrm{K}$는 계산 가능 열거 집합이다.
2. (정지 문제) $\mathrm{K}$는 결정가능 집합이 아니다.
3. (정지 관계) $\mathrm{H}$는 재귀 관계가 아니다.
:::

:::english
$\llbracket e \rrbracket_k$ is as in "Kleene's normal form theorem", $\mathrm{T}_k$ as in "Kleene's T predicate" and $\operatorname{Univ}_1$ as in "universal partial recursive function"; being defined is as in "composition and primitive recursion of partial functions of several variables"; recursive relations, decidable sets and the characteristic function $\chi_A$ are as in "recursive relations and decidable sets"; computably enumerable sets are as in "computably enumerable set".

**Halting relation and halting set.** The $2$-place relation consisting of all $\langle e, x \rangle$ such that $\llbracket e \rrbracket_1$ is defined at $\langle x \rangle$ is the **halting relation**, written $\mathrm{H}$. The set of numbers $e$ such that $\llbracket e \rrbracket_1$ is defined at $\langle e \rangle$, i.e., $\mathrm{K} = \{e : \mathrm{H}(e, e)\}$, is the **halting set**.

The following hold.

1. (Computably enumerable) $\mathrm{H}(e, x)$ holds exactly when there is a number $s$ with $\mathrm{T}_1(e, x, s)$, and exactly when $\operatorname{Univ}_1$ is defined at $\langle e, x \rangle$. Hence $\mathrm{K} = \{e : \exists s\, \mathrm{T}_1(e, e, s)\}$, and $\mathrm{K}$ is computably enumerable.
2. (Halting problem) $\mathrm{K}$ is not decidable.
3. (Halting relation) $\mathrm{H}$ is not a recursive relation.
:::

## 직관

$\llbracket e \rrbracket_1$은 표기 $e$를 입력에서 계산해 보는 부분함수이므로, $\mathrm{H}(e, x)$는 "프로그램 $e$를 입력 $x$에서 돌리면 언젠가 멈춘다"는 말입니다. 멈추는지 알고 싶으면 돌려 보면 됩니다. 멈추면 그때 "멈춘다"고 답할 수 있으므로 $\mathrm{K}$는 계산 가능 열거 집합입니다((1)). 그러나 멈추지 않는 경우에는 돌려 보는 것만으로는 답이 나오지 않고, (2)는 어떤 재귀 함수로도 이 답을 늘 낼 수 없다고 말합니다.

증명은 "자기 자신에 대해 거꾸로 하는" 프로그램을 만듭니다. $\mathrm{K}$의 특성함수가 재귀 함수라면, "$x$에서 $\llbracket x \rrbracket_1$이 멈추지 않으면 멈추고, 멈추면 영원히 돈다"는 부분함수 $g$를 만들 수 있고, $g$는 어떤 $\llbracket e \rrbracket_1$입니다. 이 $g$를 자기 자신 $e$에서 돌리면, 멈추는 것과 멈추지 않는 것이 같아집니다. 같은 대각선 논법이 [[no-universal-recursive-function|보편 재귀 함수는 없다]]에서는 값을 $1$만큼 바꾸는 데 쓰였고, 여기서는 "정의된다"와 "정의되지 않는다"를 맞바꾸는 데 쓰입니다.

## 증명

:::proof
[[kleene-normal-form-theorem|클리니 표준형 정리]]를 "NF", [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]을 "DR", [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]를 "PRec"로 줄여 번호를 인용한다.

**(1)** NF의 (1)에 의해 $\llbracket e \rrbracket_1$이 $\langle x \rangle$에서 정의되는 것은 정확히 $\mathrm{T}_1(e, x, s)$인 $s$가 있을 때이다. [[universal-partial-recursive-function|보편 부분 재귀 함수]]의 정의에 의해 $\operatorname{Univ}_1$이 $\langle e, x \rangle$에서 정의되는 것은 정확히 $\llbracket e \rrbracket_1$이 $\langle x \rangle$에서 정의될 때이다. $x = e$를 넣으면 $\mathrm{K} = \{e : \exists s\, \mathrm{T}_1(e, e, s)\}$이다. $Q(e, s)$를 "$\mathrm{T}_1(e, e, s)$"인 $2$자리 관계로 두면, [[kleene-t-predicate|클리니의 T 관계]]의 (1)에 의해 $\mathrm{T}_1$은 원시 재귀인 $3$자리 관계이므로 [[primitive-recursive-relation|원시 재귀 관계]]의 (3)에 의해 $Q$는 원시 재귀 관계이다(인자를 겹친 것이다). DR의 (1)에 의해 $Q$는 재귀 관계이고 $\mathrm{K} = \{e : \exists s\, Q(e, s)\}$이므로, [[computably-enumerable-set|계산 가능 열거 집합]]의 정의에 의해 $\mathrm{K}$는 계산 가능 열거 집합이다.

**(2)** $\mathrm{K}$가 결정가능 집합이라 하자. 곧 $\chi_{\mathrm{K}}$가 재귀 함수이다. $2$자리 함수 $G = \operatorname{Comp}_2(\chi_{\mathrm{K}}, \operatorname{Proj}^2_1)$, 곧 $\langle x, y \rangle$에서 값이 $\chi_{\mathrm{K}}(x)$인 함수는 PRec의 (5)에 의해 재귀 함수이다. PRec의 (1)에 의해 $g = \operatorname{Mn}(G)$는 $1$자리 부분 재귀 함수이다. $G$는 전역이므로 [[unbounded-minimization|최소화]]의 (2)에 의해 $g$가 $\langle x \rangle$에서 정의되는 것은 정확히 $\chi_{\mathrm{K}}(x) = 0$인 $y$가 있을 때, 곧 $\chi_{\mathrm{K}}(x) = 0$일 때이다. 다시 말해 $g$가 $\langle x \rangle$에서 정의되는 것은 정확히 $x \notin \mathrm{K}$일 때이다.

NF의 (3)에 의해 $g = \llbracket e \rrbracket_1$인 수 $e$가 있다. 그러면 다음 셋이 서로 같다.
- $e \in \mathrm{K}$이다.
- $\llbracket e \rrbracket_1$, 곧 $g$가 $\langle e \rangle$에서 정의된다($\mathrm{K}$의 정의).
- $e \notin \mathrm{K}$이다(위에서 본 $g$의 정의역).

$e \in \mathrm{K}$와 $e \notin \mathrm{K}$가 같다는 것은 모순이다. 따라서 $\mathrm{K}$는 결정가능 집합이 아니다.

**(3)** $\mathrm{H}$가 재귀 관계라 하자. $\operatorname{Proj}^1_1$은 재귀 함수이므로 DR의 (3)에 의해 $\mathrm{H}(\operatorname{Proj}^1_1(x), \operatorname{Proj}^1_1(x))$, 곧 $\mathrm{H}(x, x)$가 참인 $\langle x \rangle$ 전체는 재귀 관계이다. 이것은 $1$자리 관계 $\{\langle x \rangle : x \in \mathrm{K}\}$이므로, DR의 (7)에 의해 $\mathrm{K}$는 결정가능 집합이고 (2)와 어긋난다.
:::

## 예시와 반례

:::example[정지 집합에 드는 수와 들지 않는 수]
$\operatorname{code}(1, 1)$은 다음 수 함수 $\operatorname{Succ}$를 나타내는 $1$자리 표기이므로([[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (3)), [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (2)에 의해 $\llbracket \operatorname{code}(1, 1) \rrbracket_1 = \operatorname{Succ}$는 모든 수에서 정의됩니다. $\operatorname{code}(1, 1) = 24$이고 $\llbracket 24 \rrbracket_1(24) = 25$입니다. 특히 $\operatorname{code}(1, 1)$ 자신에서도 정의되므로 $\operatorname{code}(1, 1) \in \mathrm{K}$입니다. 한편 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (1)에 의해 표기는 $B_{\mathrm{N}}$의 원소이거나 $\operatorname{code}(3, \dots)$, $\operatorname{code}(4, \dots)$, $\operatorname{code}(5, \dots)$ 꼴이어서 모두 빈 열이 아닌 열의 부호이고, [[code-of-finite-sequence|유한열의 부호]]의 (1)에 의해 $0$이 아닙니다. 곧 $0$은 표기가 아니므로 같은 (2)에 의해 $\llbracket 0 \rrbracket_1 = \emptyset$이고, $0 \notin \mathrm{K}$입니다. 이렇게 하나하나의 수에 대해서는 답을 알 수 있는 경우가 많습니다. (2)가 말하는 것은 모든 수에 대해 답을 내는 하나의 재귀 함수가 없다는 것입니다.
:::

:::counterexample[K 에 0 을 더한 집합]
$\mathrm{K}$에 원소 하나를 더해도 결정가능 집합이 되지 않습니다. $\mathrm{K}' = \mathrm{K} \cup \{0\}$이 결정가능 집합이라 하면, 위의 예에서 본 것처럼 $0 \notin \mathrm{K}$이므로 $x \in \mathrm{K}$인 것은 정확히 "$x \in \mathrm{K}'$이고 $x \ne 0$"일 때입니다. "$x \ne 0$"인 $1$자리 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (3), (2)에 의해 원시 재귀 관계이므로, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (2), (7)에 의해 $\mathrm{K}$가 결정가능 집합이 되어 (2)와 어긋납니다. 위의 예처럼 몇몇 수의 답을 아는 것으로는 정지 문제를 풀 수 없습니다.
:::

## 확인 질문

:::check[(2)의 증명에서 g 대신 χ_K(x) = 1 일 때만 끝나는 찾기를 쓰면 무엇이 되는가?]
$\langle x, y \rangle$에서 값이 $1 \mathbin{\dot{-}} \chi_{\mathrm{K}}(x)$인 함수의 최소화 $g'$은 정확히 $x \in \mathrm{K}$인 곳에서 정의됩니다. $g' = \llbracket e \rrbracket_1$이라 하면 "$e \in \mathrm{K}$"와 "$g'$이 $\langle e \rangle$에서 정의된다"가 같고, 이것은 $g'$의 정의역과 맞아떨어질 뿐 모순이 아닙니다. 대각선 논법이 모순을 내려면 정의되는 것과 정의되지 않는 것을 맞바꾸어야 합니다.
:::

:::check[K 가 계산 가능 열거 집합이라는 것은 동치인 정의의 (2)에서 바로 나오는가?]
[[ce-sets-equivalent-definitions|계산 가능 열거 집합의 동치인 정의]]의 (2)에서 바로 나오지는 않습니다. 그 (2)가 말하는 것은 수 하나 $e$를 고정했을 때 $\llbracket e \rrbracket_1$의 정의역에 드는 수 전체이고, $\mathrm{K}$는 $e$가 바뀌면서 자기 자신에서 정의되는지를 묻는 대각선 자리의 집합입니다. 그래서 이 항목의 (1)의 증명은 $\mathrm{T}_1(e, e, s)$라는 원시 재귀 관계를 직접 씁니다. 다른 길로는, $\langle x \rangle$에서 값이 $\operatorname{Univ}_1(x, x)$이고 $\operatorname{Univ}_1$이 $\langle x, x \rangle$에서 정의되는 곳에서만 정의되는 $1$자리 부분함수가 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (5)에 의해 부분 재귀 함수이고, 그 정의역에 드는 수 전체가 $\mathrm{K}$이므로 동치인 정의의 (1)에 의해 $\mathrm{K}$는 계산 가능 열거 집합입니다.
:::
