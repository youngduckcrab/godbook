---
title: 닫힌 비유계 집합의 교집합
title_en: "Intersections of Closed Unbounded Sets"
aliases: [클럽 집합의 교집합, intersection of clubs]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "비가산인 정칙 정렬집합 W 에서, W 보다 작은 정렬할 수 있는 집합으로 번호 붙은 닫힌 비유계 집합들의 족이 주어지면 그 교집합도 닫힌 비유계임을 증명한다. 가산인 자연수의 줄에서는 두 개의 교집합도 빌 수 있음을 반례로 보인다."
requires: [closed-unbounded-set, regular-and-singular-cardinals, well-ordered-set, comparing-cardinalities]
sources:
  - ref: mathlib4-set-theory
    loc: "IsClub.sInter, IsClub.iInter, IsClub.iInter_of_countable, IsClub.inter, SetTheory/Cardinal/Cofinality/Club.lean:138, 158, 174, 180"
    checked: original
    note: "출처의 증명도 모든 집합에서 다음 원소를 잡아 상한으로 가는 일을 자연수만큼 되풀이한다. 출처는 다음 원소를 선택으로 고르고, 여기서는 가장 작은 것으로 정했다."
  - ref: karagila-fodor-lemma
    loc: "Theorem 3.1, p.3"
    checked: original
    note: "출처는 비가산인 정칙 기수 λ 와 그보다 작은 길이의 닫힌 비유계 집합의 열에서 교집합이 닫힌 비유계임을 선택 공리 없이 적는다. 증명은 보통의 증명을 되풀이할 수 있다고 적고 구성 가능한 집합을 쓰는 다른 길을 보인다. 여기서는 보통의 증명을 고르는 자리 없이 적었다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
닫힌 비유계 집합은 [[closed-unbounded-set|닫힌 비유계 집합]]의 것이고, 정칙 정렬집합은 [[regular-and-singular-cardinals|정칙과 특이]], 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], $|I| < |W|$는 [[comparing-cardinalities|크기의 비교]]의 것이다. $(W, \preceq)$는 비가산인 정칙 정렬집합이다. 다음이 성립한다.

1. (적은 개수의 교집합) $I$가 정렬할 수 있는 집합이고 $|I| < |W|$라 하자. $C : I \to \mathscr{P}(W)$가 함수이고 모든 $i \in I$에서 값 $C_i$가 닫힌 비유계 집합이면
   $$
   \begin{aligned}
   \bigcap_{i \in I} C_i = \{&w \in W : \\
   &\text{모든 } i \in I \text{에서} \\
   &w \in C_i\}
   \end{aligned}
   $$
   는 닫힌 비유계 집합이다. $I = \emptyset$이면 이 집합은 $W$이다.
2. (두 개와 열) $C$와 $D$가 닫힌 비유계 집합이면 $C \cap D$도 그렇고, 특히 $C \cap D \ne \emptyset$이다. $C : \mathbb{N} \to \mathscr{P}(W)$가 함수이고 모든 $k \in \mathbb{N}$에서 $C_k$가 닫힌 비유계 집합이면 $\bigcap_{k \in \mathbb{N}} C_k$도 닫힌 비유계 집합이다.

(1)과 (2)의 열은 닫힌 비유계 집합들의 족이 함수로 주어져 있다는 것을 가정한다. $i$마다 어떤 성질을 갖는 닫힌 비유계 집합이 있다는 것과 그런 집합을 정해 주는 함수가 있다는 것은 다른 가정이다.
:::

:::english
Closed unbounded sets, regular well-ordered sets, well-orderability and $|I| < |W|$ are as in the earlier entries. $(W, \preceq)$ is an uncountable regular well-ordered set. The following hold.

1. (Intersections of few sets) Let $I$ be a well-orderable set with $|I| < |W|$. If $C : I \to \mathscr{P}(W)$ is a function whose value $C_i$ is a closed unbounded set for every $i \in I$, then
   $$
   \begin{aligned}
   \bigcap_{i \in I} C_i = \{&w \in W : \\
   &w \in C_i \text{ for} \\
   &\text{all } i \in I\}
   \end{aligned}
   $$
   is a closed unbounded set. If $I = \emptyset$, this set is $W$.
2. (Two sets and sequences) If $C$ and $D$ are closed unbounded sets, so is $C \cap D$, and in particular $C \cap D \ne \emptyset$. If $C : \mathbb{N} \to \mathscr{P}(W)$ is a function and $C_k$ is a closed unbounded set for every $k \in \mathbb{N}$, then $\bigcap_{k \in \mathbb{N}} C_k$ is a closed unbounded set.

In (1) and for the sequences in (2) we assume that the family of closed unbounded sets is given as a function. That for each $i$ there is a closed unbounded set with some property, and that there is a function assigning such a set to each $i$, are different assumptions.
:::

## 직관

이정표를 두 벌 세웠다고 합시다. 두 벌이 한 번도 같은 자리에 놓이지 않을 수 있을까요? 자연수의 줄에서는 그럴 수 있습니다. 짝수와 홀수가 그렇습니다. 비가산인 정칙 줄에서 두 벌이 모두 닫힌 비유계이면 그럴 수 없습니다.

첫째 벌의 이정표로 가고, 거기서 둘째 벌의 다음 이정표로 가고, 다시 첫째 벌의 다음 이정표로 갑니다. 이렇게 번갈아 간 자리들의 상한은 첫째 벌의 이정표들이 다가가는 자리이면서 둘째 벌의 이정표들이 다가가는 자리입니다. 둘 다 닫혀 있으므로 그 자리에는 두 벌의 이정표가 모두 있습니다. 벌의 수가 $W$보다 적으면 한 걸음에 모든 벌의 다음 이정표를 넘을 수 있어서 같은 방법이 통합니다.

그래서 닫힌 비유계 집합은 "거의 전체"인 집합처럼 다룰 수 있습니다. 거의 전체인 것을 적은 개수만 겹치면 여전히 거의 전체입니다.

## 증명

:::idea
$x$마다 모든 $C_i$에서 $x$ 다음에 나오는 원소들의 상한을 $n(x)$로 하고, $n$에 관하여 닫힌 자리를 찾습니다.
:::

:::proof
"닫힘 (n)"은 [[closed-unbounded-set|닫힌 비유계 집합]]의 번호이다.

**1의 증명.** $I = \emptyset$이면 교집합은 $W$이고 닫힘 (4)의 (i)에 의해 닫힌 비유계 집합이다. $I \ne \emptyset$이라 하고 $E = \bigcap_{i \in I} C_i$라 하자.

$A \subseteq E$가 공집합이 아니고 위로 유계이면 모든 $i \in I$에서 $A \subseteq C_i$이므로 $\sup A \in C_i$이다. 따라서 $\sup A \in E$이고 $E$는 닫혀 있다.

$x \in W$와 $i \in I$에 대하여 $C_i$가 비유계이므로 $x \prec c$인 $c \in C_i$가 있다. 그 가운데 가장 작은 것을 $c_i(x)$라 하자. $|I| < |W|$이므로 닫힘 (1)의 (ii)에 의해 $n(x) = \sup \{c_i(x) : i \in I\}$가 $W$에 있다. $w \in W$라 하자. 닫힘 (2)에 의해 $w \prec s$이고 $x \prec s$인 모든 $x$에서 $n(x) \prec s$인 극한 원소 $s$가 있다. $i \in I$이고 $x \prec s$이면 $x \prec c_i(x) \preceq n(x) \prec s$이고 $c_i(x) \in C_i$이다. 따라서 $s$는 $C_i$의 극한점이고, 닫힘 (3)에 의해 $s \in C_i$이다. $i$는 아무 원소였으므로 $s \in E$이다. 곧 $E$는 비유계이다.

**2의 증명.** $I = \{1, 2\}$, $C_1 = C$, $C_2 = D$로 두고 (1)을 쓴다. $W$가 무한집합이므로 $|I| < |W|$이다. $W \ne \emptyset$이므로 비유계인 집합은 공집합이 아니다. 열의 경우는 $I = \mathbb{N}$으로 둔 것이고, 닫힘 (1)의 (i)에 의해 $|\mathbb{N}| < |W|$이다.
:::

## 예시와 반례

:::example[이름 붙은 두 집합의 교집합]
$\mathbb{R}$을 정렬할 수 있다고 하고 $W = H(\mathbb{N})$이라 합시다. $C$가 닫힌 비유계 집합이면 $C$에 속하는 극한 서수 전체의 집합도, 그 가운데 $\omega \cdot \omega$보다 큰 것 전체의 집합도 닫힌 비유계 집합입니다. [[closed-unbounded-set|닫힌 비유계 집합]]의 (4)의 예들과 교집합을 잡은 것입니다.
:::

:::counterexample[$W$가 비가산이 아니면]
$W = (\mathbb{N}, \le)$은 정칙이지만 가산입니다. $\mathbb{N}$에서 위로 유계인 집합은 유한집합이고 공집합이 아닌 유한집합의 상한은 그 최대 원소이므로, $\mathbb{N}$의 모든 부분집합은 "닫혀 있다"의 조건을 만족합니다. 따라서 닫혀 있고 비유계인 집합은 $\mathbb{N}$의 무한 부분집합 전부입니다. 짝수 전체와 홀수 전체가 그런 집합이지만 교집합은 공집합이어서 (2)가 깨집니다. 증명에서 깨지는 곳은 번갈아 간 열의 상한을 $W$ 안에서 잡는 곳입니다. $|\mathbb{N}| < |W|$가 아니므로 열에 상한이 있다는 보장이 없습니다.
:::

:::counterexample[닫혀 있다는 조건이 없으면]
비가산인 정칙 정렬집합 $W$에서 극한 원소 전체의 집합과 극한 원소가 아닌 원소 전체의 집합은 둘 다 비유계이지만 서로소입니다. 뒤의 집합이 닫혀 있지 않습니다.
:::

:::counterexample[$|I| = |W|$이면]
$I = W$이고 $C_a = \{w \in W : a \prec w\}$이면 $C_a$는 모두 닫힌 비유계 집합입니다. 그러나 $w \in C_w$가 아니므로 모든 $C_a$에 드는 $w$는 없고, 교집합은 공집합입니다.
:::

## 확인 질문

:::check[$C$가 닫힌 비유계 집합이면 $W - C$도 닫힌 비유계 집합일 수 있는가?]
없습니다. 둘이 모두 닫힌 비유계 집합이면 (2)에 의해 교집합이 공집합이 아니어야 하는데 $C \cap (W - C) = \emptyset$입니다.
:::

:::check[(1)의 증명에서 $c_i(x)$를 정하는 데 선택함수가 필요한가?]
필요하지 않습니다. $C_i$는 함수 $C$가 정해 준 집합이고, $c_i(x)$는 정렬집합 $W$의 공집합이 아닌 부분집합의 최소 원소로 정해집니다.
:::
