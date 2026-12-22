---
title: 창조적 집합
title_en: Creative Set
aliases: [creative set]
kind: definition
field: logic-foundations
msc: ["03D25"]
level: undergrad
summary: 자신은 계산 가능 열거 집합이고 여집합은 생산적인 집합을 창조적 집합이라 한다. 정지 집합은 창조적이다. 창조적 집합은 결정가능 집합이 아니고, 창조적 집합이 다대일 환원되는 계산 가능 열거 집합은 창조적이며, 창조적 집합의 여집합에는 무한 계산 가능 열거 집합이 들어 있다.
requires: [productive-set, computably-enumerable-set, halting-problem, decidable-set-and-relation, many-one-reduction, finite-set, productive-set-has-infinite-ce-subset, domain-of-a-numbered-partial-function, more-many-one-complete-ce-sets]
sources:
  - ref: spreen-partiality
    loc: "5절, 27쪽, Theorem 5.18 의 증명 다음 문단"
    checked: original
    note: "출처는 C 가 계산 가능 열거 집합이고 여집합이 A-생산적이면 C 를 A-창조적(A-creative)이라 부르고, K^A 가 A-창조적이라는 것을 바로 앞의 결과에서 얻는다. 여집합이 생산적이라는 조건은 이 항목과 같은 꼴이다."
  - ref: coq-synthetic-computability
    loc: "theories/ReducibilityDegrees/simple.v:28–33, 69–77"
    checked: original
    note: "K0_productive(28–33행)는 W c c 인 c 의 집합 K0 의 여집합이 생산적이라는 것이고 (1)의 증명에 쓰는 사실이다. many_one_complete_subpredicate(69–77행)는 다대일로 완전한 술어의 여집합이 무한이고 열거 가능한 부분 술어를 갖는다는 보조정리이다. (4)의 첫 문장과 결론이 같고, 가정은 창조적 대신 다대일로 완전이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
생산적과 생산 함수는 [[productive-set|생산적 집합]]의 것이고, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이며, 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이다. 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이고, $\le_{\mathrm{m}}$은 [[many-one-reduction|다대일 환원]]의 것이며, 무한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이다. 아래에서 $A, C \subseteq \mathbb{Z}_{\ge 0}$이다.

**창조적 집합.** $A$가 계산 가능 열거 집합이고 $\mathbb{Z}_{\ge 0} - A$가 생산적일 때, $A$를 **창조적 집합**(creative set)이라 하고 $A$가 창조적이라고 한다.

다음이 성립한다.

1. (정지 집합) $\mathrm{K}$는 창조적이다.
2. (결정가능하지 않다) $A$가 창조적이면 $A$는 결정가능 집합이 아니고, $\mathbb{Z}_{\ge 0} - A$는 계산 가능 열거 집합이 아니며, $A$와 $\mathbb{Z}_{\ge 0} - A$는 둘 다 무한집합이다.
3. (환원으로 옮기기) $A$가 창조적이고 $A \le_{\mathrm{m}} C$이며 $C$가 계산 가능 열거 집합이면 $C$도 창조적이다.
4. (서로소인 무한집합) $A$가 창조적이면 $A \cap B = \emptyset$인 무한 계산 가능 열거 집합 $B$가 있다. 더 자세히, $D$가 $A \cap D = \emptyset$인 계산 가능 열거 집합이면, $D \subseteq D'$이고 $A \cap D' = \emptyset$이며 $D' - D$가 무한집합인 계산 가능 열거 집합 $D'$이 있다.
:::

:::english
"Productive" and productive functions are as in "productive set", computably enumerable sets are as in "computably enumerable set", and the halting set $\mathrm{K}$ is as in "the halting problem". Decidable sets are as in "recursive relations and decidable sets", $\le_{\mathrm{m}}$ is as in "many-one reduction", and infinite sets are as in "finite sets and the number of elements". Below, $A, C \subseteq \mathbb{Z}_{\ge 0}$.

**Creative sets.** When $A$ is computably enumerable and $\mathbb{Z}_{\ge 0} - A$ is productive, we call $A$ a **creative set**, and say that $A$ is creative.

The following hold.

1. (The halting set) $\mathrm{K}$ is creative.
2. (Not decidable) If $A$ is creative, then $A$ is not decidable, $\mathbb{Z}_{\ge 0} - A$ is not computably enumerable, and $A$ and $\mathbb{Z}_{\ge 0} - A$ are both infinite.
3. (Transfer along reductions) If $A$ is creative, $A \le_{\mathrm{m}} C$ and $C$ is computably enumerable, then $C$ is creative.
4. (Disjoint infinite sets) If $A$ is creative, then there is an infinite computably enumerable set $B$ with $A \cap B = \emptyset$. In more detail, if $D$ is a computably enumerable set with $A \cap D = \emptyset$, then there is a computably enumerable set $D'$ with $D \subseteq D'$ and $A \cap D' = \emptyset$ such that $D' - D$ is infinite.
:::

## 직관

계산 가능 열거 집합 $A$에서는 "든다"는 답은 언젠가 확인되지만 "들지 않는다"는 답은 그렇지 않을 수 있습니다. 누군가 "들지 않는 수"를 나름대로 모아 계산 가능 열거 집합 $D$를 만들었다고 합시다. $D$가 $A$의 여집합 전체라면 $A$는 결정가능 집합이 됩니다. 창조적 집합은 이런 시도가 모두 실패할 뿐 아니라, 시도마다 실패한 자리를 계산해 보여 줄 수 있는 집합입니다. $D$의 수를 생산 함수에 넣으면 $A$에도 $D$에도 들지 않는 수가 나옵니다.

정지 집합에서는 그 수가 $D$의 수 자신입니다. $\mathrm{K}$와 서로소인 $\operatorname{dmn}(e)$를 만든 사람은 이름표 $e$가 $\mathrm{K}$에 드는지에 답하지 못합니다.

(4)는 창조적 집합이 여집합에 넉넉한 자리를 남겨 둔다는 말입니다. 여집합이 무한집합이라는 것보다 강해서, 그 안에 계산으로 늘어놓을 수 있는 무한집합이 있습니다.

## 증명

:::proof
**(1)** $\mathrm{K}$는 정지 문제의 (1)에 의해 계산 가능 열거 집합이고, $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 생산적 집합의 (2)에 의해 생산적이다.

**(2)** 생산적 집합의 (1)을 $P = \mathbb{Z}_{\ge 0} - A$에 쓰면 $\mathbb{Z}_{\ge 0} - A$는 계산 가능 열거 집합이 아니고, 그것과 그 여집합 $A$는 무한집합이다. $A$가 결정가능 집합이면 재귀 관계와 결정가능 집합의 (7)에 의해 $\mathbb{Z}_{\ge 0} - A$도 결정가능 집합이고, 계산 가능 열거 집합의 (1)에 의해 계산 가능 열거 집합이 되어 모순이다.

**(3)** 다대일 환원의 (2)에 의해 $\mathbb{Z}_{\ge 0} - A \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - C$이다. $\mathbb{Z}_{\ge 0} - A$가 생산적이므로 생산적 집합의 (3)에 의해 $\mathbb{Z}_{\ge 0} - C$도 생산적이고, $C$는 계산 가능 열거 집합이다.

**(4)** $D \subseteq \mathbb{Z}_{\ge 0} - A$이므로, 생산적 집합 $\mathbb{Z}_{\ge 0} - A$와 그 부분집합 $D$에 [[productive-set-has-infinite-ce-subset|생산적 집합의 무한 계산 가능 열거 부분집합]]의 (3)을 쓰면 $D \subseteq D' \subseteq \mathbb{Z}_{\ge 0} - A$이고 $D' - D$가 무한집합인 계산 가능 열거 집합 $D'$을 얻는다. $D = \emptyset$으로 두면 $B = D' = D' - D$가 첫 문장의 집합이다.
:::

## 예시와 반례

:::example[정의역에 관한 창조적 집합]
$\operatorname{dmn}(e)$를 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이라 합시다. [[more-many-one-complete-ce-sets|다대일로 완전한 계산 가능 열거 집합의 예]]의 (2), (3)에 의해 $\{e : 0 \in \operatorname{dmn}(e)\}$과 $\{e : \operatorname{dmn}(e) \ne \emptyset\}$은 계산 가능 열거 집합이고 $\mathrm{K}$가 두 집합으로 다대일 환원됩니다. (1)과 (3)에 의해 두 집합은 창조적입니다.
:::

:::counterexample[여집합은 생산적이지만 창조적이지 않은 집합]
$\{e : \operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}\}$의 여집합은 [[productive-set|생산적 집합]]의 (4)의 (iii)에 의해 생산적입니다. 그러나 같은 (4)의 (ii)에 의해 이 집합 자신도 생산적이므로 계산 가능 열거 집합이 아니고, 따라서 창조적이지 않습니다. 정의의 앞 조건을 빼면 이런 집합까지 들어옵니다.
:::

:::counterexample[계산 가능 열거 집합이지만 창조적이지 않은 집합]
짝수 전체의 집합은 결정가능 집합이므로 계산 가능 열거 집합이지만 (2)에 의해 창조적이지 않습니다. 자신도 여집합도 무한집합이고, 여집합인 홀수 전체가 무한 계산 가능 열거 집합이므로 (4)의 첫 문장의 결론은 이 집합에서도 성립합니다. (4)의 결론만으로 창조적인지를 판정할 수는 없습니다.
:::

## 확인 질문

:::check[어떤 집합과 그 여집합이 둘 다 창조적일 수 있는가?]
없습니다. 둘 다 창조적이면 둘 다 계산 가능 열거 집합인데, (2)에 의해 창조적 집합의 여집합은 계산 가능 열거 집합이 아닙니다. 이와 달리 자신과 여집합이 둘 다 생산적인 집합은 있습니다. [[productive-set|생산적 집합]]의 (4)의 (ii)와 (iii)이 그런 짝입니다.
:::

:::check[K 와 서로소인 계산 가능 열거 집합 D 가 주어지면, 둘 중 어디에도 들지 않는 수를 어떻게 찾는가?]
$D = \operatorname{dmn}(e)$인 수 $e$를 하나 알면 $e$ 자신이 그런 수입니다. $\operatorname{dmn}(e) \subseteq \mathbb{Z}_{\ge 0} - \mathrm{K}$이므로 [[productive-set|생산적 집합]]의 (2)에 의해 $e \in (\mathbb{Z}_{\ge 0} - \mathrm{K}) - \operatorname{dmn}(e)$이기 때문입니다. 특히 $\mathrm{K} \cup D$는 $\mathbb{Z}_{\ge 0}$ 전체가 아닙니다.
:::
