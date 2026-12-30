---
title: 포도르의 보조정리
title_en: "Fodor's Lemma"
aliases: [내림 보조정리, Fodor's lemma, pressing down lemma, 아래로 내려가는 함수, regressive function]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "비가산인 정칙 정렬집합의 정상집합에서 자기보다 작은 값을 갖는 함수를 다룬다. 어떤 값의 역상이 비유계라는 것을 선택함수 없이 증명하고, 닫힌 비유계 집합 전체의 집합에 선택함수가 있으면 어떤 값의 역상이 정상집합임을 대각 교집합으로 증명한다."
requires: [stationary-set, closed-unbounded-set, regular-and-singular-cardinals, well-ordered-set, choice-function, image-and-preimage, diagonal-intersection, well-order-gives-choice-function]
sources:
  - ref: mathlib4-set-theory
    loc: "exists_isStationary_preimage_singleton, SetTheory/Cardinal/Cofinality/Club.lean:418"
    checked: original
    note: "출처의 증명도 값마다 역상을 피하는 닫힌 비유계 집합을 골라 대각 교집합과 정상집합의 공통 원소에서 모순을 얻는다. (1)과 (3)에 대응한다. 출처가 선택으로 고르는 자리를 여기서는 선택함수의 가정으로 두었다."
  - ref: karagila-fodor-lemma
    loc: "서문 p.1, Theorem 3.1, Definition 3.2, Theorem 3.3 p.3–4, Theorem 3.4 p.4"
    checked: original
    note: "출처는 치역의 크기를 제한한 포도르의 성질을 정하고, 그것이 닫힌 비유계 집합의 필터가 교집합이나 대각 교집합에 대하여 닫혀 있다는 것과 같음을 선택 공리 없이 증명한다. (1)의 논증이 그 증명의 뒷부분에 대응한다. Theorem 3.4 는 길이가 μ 인 족에 대한 선택 공리를 가정하면 그 성질이 성립한다는 것으로, (3)에 대응한다. 서문과 두 정리는 역사와 맥락의 근거이기도 하다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
정상집합은 [[stationary-set|정상집합]]의 것이고, 닫힌 비유계 집합과 비유계는 [[closed-unbounded-set|닫힌 비유계 집합]], 정칙 정렬집합은 [[regular-and-singular-cardinals|정칙과 특이]], 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], 선택함수는 [[choice-function|선택함수]], 역상은 [[image-and-preimage|상과 역상]]의 것이다. $(W, \preceq)$는 비가산인 정칙 정렬집합이다.

$S \subseteq W$라 하고 $f : S \to W$를 모든 $s \in S$에서 $f(s) \prec s$인 함수라 하자. 이런 함수를 $S$에서 **아래로 내려가는 함수**(regressive function)라 한다. $\min W$보다 작은 원소가 없으므로 $\min W \notin S$이다. $a \in W$에 대하여 $f^{-1}(\{a\}) = \{s \in S : f(s) = a\}$이다. 다음이 성립한다.

1. (피하는 집합의 족이 있으면) 함수 $C : W \to \mathscr{P}(W)$가 있어 모든 $a \in W$에서 $C_a$가 닫힌 비유계 집합이고 $f^{-1}(\{a\}) \cap C_a = \emptyset$이면, $S$는 정상집합이 아니다.
2. (비유계인 역상) $S$가 정상집합이면 $f^{-1}(\{a\})$가 비유계인 $a \in W$가 있다. 이때 $|f^{-1}(\{a\})| = |W|$이다. 여기에는 선택함수에 관한 가정이 없다.
3. (포도르의 보조정리) $W$의 닫힌 비유계 집합 전체의 집합에 선택함수가 있고(곧 닫힌 비유계 집합들의 공집합이 아닌 모임마다 그 모임에 드는 닫힌 비유계 집합 하나를 주는 함수가 있고) $S$가 정상집합이면, $f^{-1}(\{a\})$가 정상집합인 $a \in W$가 있다. 곧 $f$는 $S$에 포함되는 어떤 정상집합 위에서 상수이다. $\mathscr{P}(W)$를 정렬할 수 있으면 그런 선택함수가 있다.
:::

:::english
Stationary sets, closed unbounded sets, unboundedness, regular well-ordered sets, well-orderability, choice functions and preimages are as in the earlier entries. $(W, \preceq)$ is an uncountable regular well-ordered set.

Let $S \subseteq W$ and let $f : S \to W$ be a function with $f(s) \prec s$ for every $s \in S$. Such a function is called a **regressive function** on $S$. Since no element is smaller than $\min W$, we have $\min W \notin S$. For $a \in W$, $f^{-1}(\{a\}) = \{s \in S : f(s) = a\}$. The following hold.

1. (If there is a family of avoiding sets) If there is a function $C : W \to \mathscr{P}(W)$ such that $C_a$ is a closed unbounded set with $f^{-1}(\{a\}) \cap C_a = \emptyset$ for every $a \in W$, then $S$ is not stationary.
2. (An unbounded preimage) If $S$ is stationary, there is $a \in W$ such that $f^{-1}(\{a\})$ is unbounded. In this case $|f^{-1}(\{a\})| = |W|$. No assumption on choice functions is made here.
3. (Fodor's lemma) If the set of all closed unbounded sets of $W$ has a choice function (that is, a function assigning to every nonempty collection of closed unbounded sets one closed unbounded set belonging to that collection) and $S$ is stationary, there is $a \in W$ such that $f^{-1}(\{a\})$ is stationary. That is, $f$ is constant on some stationary set contained in $S$. If $\mathscr{P}(W)$ is well-orderable, there is such a choice function.
:::

## 직관

정상집합 $S$의 자리마다 돌을 하나 놓고, 모든 돌을 지금보다 낮은 자리로 옮긴다고 합시다. 어디로 옮길지는 마음대로입니다. 돌들을 골고루 흩어 놓을 수 있을까요? 포도르의 보조정리는 그럴 수 없다고 말합니다. 어떤 낮은 자리 하나에 무시할 수 없이 많은 돌이 모입니다.

까닭은 이렇습니다. 자리 $a$로 옮긴 돌이 적으면 $a$에 대한 돌들의 출발지를 피하는 이정표의 집합 $C_a$가 있습니다. 모든 $a$에서 그렇다면 대각 교집합 $D$를 잡습니다. $S$의 돌 가운데 $D$에서 출발한 것이 있고, 그 돌은 자기보다 낮은 자리 $a$로 갑니다. 그러면 출발지는 $a$보다 뒤에 있으므로 $C_a$에 속해야 하는데, $C_a$는 바로 그런 출발지를 피하는 집합입니다.

$a$마다 $C_a$를 하나씩 정하는 데에 선택함수가 쓰입니다. "정상집합"을 "비유계"로 약하게 하면 (2)처럼 가정 없이도 됩니다. 유계인 집합에는 가장 작은 상계가 있어서 고를 것이 없기 때문입니다.

## 증명

:::idea
피하는 집합들의 대각 교집합과 $S$의 공통 원소 $s$에서 $a = f(s)$를 봅니다.
:::

:::proof
**1의 증명.** [[diagonal-intersection|대각 교집합]]의 (1)에 의해 $D = \Delta_{a \in W} C_a$는 닫힌 비유계 집합이다. $s \in S \cap D$라 하고 $a = f(s)$라 하자. $a \prec s$이고 $s \in D$이므로 $s \in C_a$이다. 그런데 $s \in f^{-1}(\{a\})$이므로 $f^{-1}(\{a\}) \cap C_a = \emptyset$에 어긋난다. 따라서 $S \cap D = \emptyset$이고 $S$는 정상집합이 아니다.

**2의 증명.** 모든 $a \in W$에서 $f^{-1}(\{a\})$가 비유계가 아니라 하자. 그러면 $f^{-1}(\{a\})$는 위로 유계이고, 그 상계 가운데 가장 작은 것을 $b(a)$라 하자. $C_a = \{w \in W : b(a) \prec w\}$로 정한 함수 $C : W \to \mathscr{P}(W)$의 값은 [[closed-unbounded-set|닫힌 비유계 집합]]의 (4)의 (i)에 의해 닫힌 비유계 집합이고 $f^{-1}(\{a\}) \cap C_a = \emptyset$이다. (1)에 의해 $S$는 정상집합이 아니다. 비유계인 집합의 크기가 $|W|$라는 것은 닫힌 비유계 집합의 (1)의 (iii)이다.

**3의 증명.** $W$의 닫힌 비유계 집합 전체의 집합을 $\mathcal{C}$라 하고 $c$를 $\mathcal{C}$의 선택함수라 하자. 모든 $a \in W$에서 $f^{-1}(\{a\})$가 정상집합이 아니라 하면, $\{C \in \mathcal{C} : f^{-1}(\{a\}) \cap C = \emptyset\}$는 $\mathcal{C}$의 공집합이 아닌 부분집합이다. $c$의 이 집합에서의 값을 $C_a$로 정하면 (1)에 의해 $S$는 정상집합이 아니다. $f$는 $f^{-1}(\{a\})$ 위에서 값이 $a$인 상수이다.

$\mathscr{P}(W)$를 정렬할 수 있으면 그 부분집합 $\mathcal{C}$도 정렬할 수 있고, [[well-order-gives-choice-function|정렬할 수 있는 집합의 선택함수]]의 (1)에 의해 $\mathcal{C}$에 선택함수가 있다.
:::

## 예시와 반례

:::example[겹치지 않게 내려갈 수 없다]
$S$가 정상집합이고 $f : S \to W$가 모든 $s$에서 $f(s) \prec s$이면 $f$는 단사가 아닙니다. (2)에 의해 어떤 값은 $|W|$개의 자리에서 나옵니다. $\mathbb{R}$을 정렬할 수 있다고 하고 $W = H(\mathbb{N})$이라 하면, 가산인 극한 서수마다 그보다 작은 서수를 하나씩 서로 겹치지 않게 짝짓는 방법은 없습니다.
:::

:::counterexample[정상집합이 아니면]
$S$를 $W$의 어떤 원소의 다음 원소인 것 전체의 집합이라 하고 $f(b^{+}) = b$로 정합시다. 모든 $s \in S$에서 $f(s) \prec s$이고 $S$는 비유계이지만 $f$는 단사입니다. $S$는 극한 원소를 갖지 않으므로 정상집합이 아닙니다.
:::

:::counterexample[자연수에서]
$W = (\mathbb{N}, \le)$은 정칙이지만 가산입니다. $S = \{n \in \mathbb{N} : n \ge 2\}$는 $\mathbb{N}$의 모든 무한 부분집합과 만나지만, $f(n) = n - 1$은 $S$에서 아래로 내려가는 단사입니다.
:::

## 역사와 맥락

카라길라의 논문 *Fodor's lemma can fail everywhere*는 이 보조정리를 선택 공리 없이 따집니다. 논문은 닫힌 비유계 집합의 족이 주어졌을 때 교집합과 대각 교집합이 닫힌 비유계라는 것을 선택 공리 없는 집합론 ZF의 정리로 적고(Theorem 3.1), 선택 공리의 약한 꼴 아래에서 포도르의 성질이 성립함을 증명합니다(Theorem 3.4). 또 정칙 기수에서 포도르의 보조정리가 성립하지 않는 ZF의 모형을 만든다고 적습니다. 이 문단은 문헌의 서술을 옮긴 것이고 이 사이트에서 증명한 것이 아닙니다.

## 확인 질문

:::check[(3)의 결론의 $a$는 하나뿐인가?]
하나뿐이 아닐 수 있습니다. $S$가 서로소인 정상집합 $S_1$, $S_2$의 합집합이고 두 원소 $a_1 \ne a_2$가 $S$의 모든 원소보다 작으면, $S_1$에서 값이 $a_1$, $S_2$에서 값이 $a_2$인 함수는 두 역상이 모두 정상집합입니다.
:::

:::check[$f(s) \prec s$를 $f(s) \preceq s$로 바꾸면 어떻게 되는가?]
성립하지 않습니다. $S = W$이고 $f(s) = s$이면 역상은 모두 원소가 하나인 집합이므로 비유계가 아닙니다.
:::
