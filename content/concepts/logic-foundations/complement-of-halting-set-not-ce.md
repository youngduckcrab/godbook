---
title: 정지 집합의 여집합은 계산 가능 열거 집합이 아니다
title_en: The Complement of the Halting Set Is Not Computably Enumerable
aliases: [정지 집합의 여집합, K 의 여집합, 계산 가능 열거 집합은 여집합에 대해 닫혀 있지 않다, complement of the halting set, computably enumerable sets not closed under complement]
kind: theorem
field: logic-foundations
msc: ["03D25"]
level: undergrad
proof: full
summary: 정지 집합 K 의 여집합에 수 e 가 드는 것은 정확히 e 가 ⟦e⟧₁ 의 정의역에 드는 수가 아닐 때이므로, K 의 여집합은 어떤 ⟦e⟧₁ 의 정의역에 드는 수 전체와도 e 에서 다르다. 계산 가능 열거 집합은 모두 어떤 ⟦e⟧₁ 의 정의역에 드는 수 전체이므로 K 의 여집합은 계산 가능 열거 집합이 아니다. 그래서 계산 가능 열거 집합 K 의 여집합이 계산 가능 열거 집합이 아니고, 계산 가능 열거 집합 전체는 여집합에 대해 닫혀 있지 않다.
requires: [halting-problem, ce-sets-equivalent-definitions, decidable-iff-set-and-complement-ce, computably-enumerable-set, decidable-set-and-relation, kleene-normal-form-theorem, notation-for-partial-recursive-functions, partial-functions-of-several-variables]
sources:
  - ref: open-logic-project-text
    loc: "Computably Enumerable Sets not Closed under Complement 절, Theorem thm:ce-comp, Corollary cor:comp-k, content/computability/computability-theory/complement-ce.tex:12–60"
    checked: original
    note: "출처는 계산 가능 열거 집합 A 의 여집합도 늘 계산 가능 열거 집합인가를 묻고 답이 '아니다'라고 한 뒤(12–15행), A 가 계산 가능한 것은 정확히 A 와 그 여집합이 둘 다 계산 가능 열거 집합일 때라는 정리를 증명하고(17–42행), 그 따름정리로 K₀ 의 여집합이 계산 가능 열거 집합이 아니라는 것을 K₀ 이 계산 가능 열거 집합이지만 계산 가능하지 않다는 것에서 얻는다(51–60행). 출처의 K₀ 은 수의 쌍 ⟨e, x⟩ 의 부호의 집합이고, 이 항목은 같은 논법을 자기 자신에서의 정지 집합 K 에 쓴다((2)의 둘째 증명). 앞의 정리는 이 사이트의 '결정가능 집합은 그 집합과 여집합이 계산 가능 열거 집합인 집합이다'의 (1)이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(라이스 정리의 첫째 경우의 합성을 따라감, 출처의 처치–튜링 대목 대조)"
updated: 2026-12-17
---

:::statement
정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이고, $\llbracket e \rrbracket_k$는 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이다. $1$자리 부분함수의 정의역에 드는 수 전체는 [[ce-sets-equivalent-definitions|계산 가능 열거 집합의 동치인 정의]]의 것이고, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이며, 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이다.

다음이 성립한다.

1. (대각선) 모든 수 $e$에서, $e \in \mathbb{Z}_{\ge 0} - \mathrm{K}$인 것은 정확히 $e$가 $\llbracket e \rrbracket_1$의 정의역에 드는 수 전체에 들지 않을 때이다. 따라서 $\mathbb{Z}_{\ge 0} - \mathrm{K}$가 $\llbracket e \rrbracket_1$의 정의역에 드는 수 전체와 같은 수 $e$는 없다.
2. (여집합) $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 계산 가능 열거 집합이 아니다.
3. (여집합에 대해 닫혀 있지 않다) $\mathrm{K}$는 계산 가능 열거 집합이고 $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 계산 가능 열거 집합이 아니다. 따라서 계산 가능 열거 집합의 여집합은 계산 가능 열거 집합이 아닐 수 있다.
:::

:::english
The halting set $\mathrm{K}$ is as in "the halting problem" and $\llbracket e \rrbracket_k$ as in "Kleene's normal form theorem"; the set of numbers in the domain of a $1$-place partial function is as in "equivalent definitions of computably enumerable sets".

The following hold.

1. (Diagonal) For every number $e$, $e \in \mathbb{Z}_{\ge 0} - \mathrm{K}$ exactly when $e$ is not in the set of numbers in the domain of $\llbracket e \rrbracket_1$. Hence there is no number $e$ for which $\mathbb{Z}_{\ge 0} - \mathrm{K}$ equals the set of numbers in the domain of $\llbracket e \rrbracket_1$.
2. (Complement) $\mathbb{Z}_{\ge 0} - \mathrm{K}$ is not computably enumerable.
3. (Not closed under complement) $\mathrm{K}$ is computably enumerable and $\mathbb{Z}_{\ge 0} - \mathrm{K}$ is not. Hence the complement of a computably enumerable set need not be computably enumerable.
:::

## 직관

[[ce-sets-equivalent-definitions|계산 가능 열거 집합의 동치인 정의]]의 (2)에 의해, 계산 가능 열거 집합은 모두 어떤 $\llbracket e \rrbracket_1$의 정의역에 드는 수 전체입니다. 그러니 계산 가능 열거 집합 전체를 $e = 0, 1, 2, \dots$의 순서로 늘어놓은 목록이 있는 셈입니다. $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 "$e$번째 집합에 $e$가 들면 빼고, 들지 않으면 넣는다"로 만든 집합이어서, 목록의 $e$번째 집합과 자리 $e$에서 다릅니다. 칸토어의 대각선 논법과 같은 꼴입니다.

계산의 말로 하면, $\mathrm{K}$는 "멈춘다"는 답을 기다리면 언젠가 받을 수 있는 집합이고, 그 여집합은 "멈추지 않는다"는 답을 기다려야 하는 집합입니다. 둘 다 기다려서 답을 받을 수 있다면 두 기다림을 번갈아 하여 $\mathrm{K}$를 결정할 수 있을 텐데, [[halting-problem|정지 문제]]의 (2)에 의해 그럴 수 없습니다. (2)의 둘째 증명이 이 생각입니다.

## 증명

:::proof
[[halting-problem|정지 문제]]를 "HP"로, [[ce-sets-equivalent-definitions|계산 가능 열거 집합의 동치인 정의]]를 "EQ"로 줄여 번호를 인용한다. 수 $e$마다 $\llbracket e \rrbracket_1$의 정의역에 드는 수 전체를 $D_e$로 쓴다. 곧 $D_e = \{x : \langle x \rangle \in \operatorname{dom} \llbracket e \rrbracket_1\}$이다.

**(1)** HP의 정지 집합의 정의에 의해 $e \in \mathrm{K}$인 것은 정확히 $\mathrm{H}(e, e)$일 때, 곧 $\llbracket e \rrbracket_1$이 $\langle e \rangle$에서 정의될 때, 곧 $e \in D_e$일 때이다. 따라서 $e \in \mathbb{Z}_{\ge 0} - \mathrm{K}$인 것은 정확히 $e \notin D_e$일 때이다.

어떤 수 $e$에서 $\mathbb{Z}_{\ge 0} - \mathrm{K} = D_e$라 하자. 그러면 $e \in D_e$인 것은 정확히 $e \in \mathbb{Z}_{\ge 0} - \mathrm{K}$일 때, 곧 방금 본 것에 의해 정확히 $e \notin D_e$일 때이다. 이것은 모순이므로 그런 $e$는 없다.

**(2)** $\mathbb{Z}_{\ge 0} - \mathrm{K}$가 계산 가능 열거 집합이라 하자. EQ의 (2)에 의해 $1$자리 표기 $e$가 있어 $\mathbb{Z}_{\ge 0} - \mathrm{K} = D_e$이고, 이것은 (1)과 어긋난다.

같은 것을 다음과 같이 보일 수도 있다. HP의 (1)에 의해 $\mathrm{K}$는 계산 가능 열거 집합이다. $\mathbb{Z}_{\ge 0} - \mathrm{K}$도 계산 가능 열거 집합이면 [[decidable-iff-set-and-complement-ce|결정가능 집합은 그 집합과 여집합이 계산 가능 열거 집합인 집합이다]]의 (1)에 의해 $\mathrm{K}$는 결정가능 집합이고, 이것은 HP의 (2)와 어긋난다.

**(3)** 앞부분은 HP의 (1)과 이 정리의 (2)이다. 그래서 계산 가능 열거 집합 $\mathrm{K}$의 여집합은 계산 가능 열거 집합이 아니다.
:::

## 예시와 반례

:::example[두 수에서 본 대각선]
[[halting-problem|정지 문제]]의 예시 '정지 집합에 드는 수와 들지 않는 수'에서 본 두 수를 봅니다. $0$은 표기가 아니므로 $\llbracket 0 \rrbracket_1 = \emptyset$이고, 그 정의역에 드는 수 전체는 $\emptyset$입니다. $0 \notin \mathrm{K}$이므로 $0 \in \mathbb{Z}_{\ge 0} - \mathrm{K}$이고, $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 자리 $0$에서 $\emptyset$과 다릅니다. $24 = \operatorname{code}(1, 1)$에서는 $\llbracket 24 \rrbracket_1 = \operatorname{Succ}$가 모든 수에서 정의되므로 그 정의역에 드는 수 전체는 $\mathbb{Z}_{\ge 0}$입니다. $24 \in \mathrm{K}$이므로 $24 \notin \mathbb{Z}_{\ge 0} - \mathrm{K}$이고, $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 자리 $24$에서 $\mathbb{Z}_{\ge 0}$과 다릅니다. (1)은 이것이 모든 $e$에서 일어난다는 것입니다.
:::

:::counterexample[하나의 ⟦e⟧₁ 의 정의역의 여집합]
하나의 수 $e$를 고정하면, $\llbracket e \rrbracket_1$의 정의역에 드는 수 전체의 여집합은 계산 가능 열거 집합일 수 있습니다. 위의 예에서 $e = 24$이면 그 여집합은 $\emptyset$이고, $e = 0$이면 $\mathbb{Z}_{\ge 0}$이며, 둘 다 [[computably-enumerable-set|계산 가능 열거 집합]]의 (1)에 의해 계산 가능 열거 집합입니다. $\mathbb{Z}_{\ge 0} - \mathrm{K}$가 계산 가능 열거 집합이 아닌 까닭은 정의역의 여집합을 잡았기 때문이 아니라, 자리 $e$마다 $e$번째 부분함수를 보는 대각선 자리를 잡았기 때문입니다.
:::

## 확인 질문

:::check[(1)의 논법을 K 자신에 쓰면 무엇이 되는가?]
$e \in \mathrm{K}$인 것은 정확히 $e$가 $\llbracket e \rrbracket_1$의 정의역에 드는 수 전체에 들 때입니다. 그래서 $\mathrm{K}$가 어떤 $\llbracket e \rrbracket_1$의 정의역에 드는 수 전체와 같다고 해도 자리 $e$에서 "들면 든다"가 되어 모순이 나오지 않습니다. 실제로 [[halting-problem|정지 문제]]의 (1)에 의해 $\mathrm{K}$는 계산 가능 열거 집합이므로, [[ce-sets-equivalent-definitions|계산 가능 열거 집합의 동치인 정의]]의 (2)에 의해 $\mathrm{K}$와 같은 $\llbracket e \rrbracket_1$의 정의역이 있습니다.
:::

:::check[ℤ≥0 − K 는 결정가능 집합인가?]
아닙니다. $\mathbb{Z}_{\ge 0} - \mathrm{K}$가 결정가능 집합이면 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (7)에 의해 그 여집합 $\mathrm{K}$도 결정가능 집합이 되어 [[halting-problem|정지 문제]]의 (2)와 어긋납니다. [[computably-enumerable-set|계산 가능 열거 집합]]의 (1)에 의해 결정가능 집합은 계산 가능 열거 집합이므로, 이 정리의 (2)에서도 같은 답이 나옵니다.
:::
