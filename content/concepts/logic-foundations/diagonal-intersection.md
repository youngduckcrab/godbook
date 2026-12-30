---
title: 대각 교집합
title_en: "Diagonal Intersection"
aliases: [diagonal intersection, 닫힌 비유계 집합의 대각 교집합]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "정렬집합 W 로 번호 붙은 집합의 족에서, 자기보다 앞선 번호의 집합에 모두 드는 원소들의 집합을 대각 교집합으로 정한다. 비가산인 정칙 정렬집합에서 닫힌 비유계 집합의 족이 주어지면 대각 교집합도 닫힌 비유계임을 증명한다."
requires: [closed-unbounded-set, regular-and-singular-cardinals, bounds-in-a-partially-ordered-set, closure-points-and-fixed-points]
sources:
  - ref: mathlib4-set-theory
    loc: "IsClub.diag, SetTheory/Cardinal/Cofinality/Club.lean:184"
    checked: original
    note: "출처는 정칙 기수 모양의 정렬집합에서, 앞선 모든 b 에 대하여 f(b) 에 드는 a 전체의 집합이 닫힌 비유계임을 증명한다. (1)에 대응한다."
  - ref: karagila-fodor-lemma
    loc: "Theorem 3.1, p.3"
    checked: original
    note: "길이가 정칙 기수와 같은 닫힌 비유계 집합의 열에서 대각 교집합이 닫힌 비유계임을 선택 공리 없이 적은 정리이다. (1)에 대응한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
닫힌 비유계 집합은 [[closed-unbounded-set|닫힌 비유계 집합]]의 것이고, 정칙 정렬집합은 [[regular-and-singular-cardinals|정칙과 특이]], 위로 유계는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다. $(W, \preceq)$는 비가산인 정칙 정렬집합이다.

**대각 교집합.** $C : W \to \mathscr{P}(W)$를 함수라 하고 $a \in W$에서의 값을 $C_a$로 쓴다. $W$의 부분집합
$$
\begin{aligned}
\Delta_{a \in W} C_a = \{&w \in W : \\
&a \prec w \text{인 모든} \\
&a \text{에서 } w \in C_a\}
\end{aligned}
$$
를 족 $(C_a)_{a \in W}$의 **대각 교집합**(diagonal intersection)이라 한다. 다음이 성립한다.

1. (닫힌 비유계 집합의 대각 교집합) 모든 $a \in W$에서 $C_a$가 닫힌 비유계 집합이면 $\Delta_{a \in W} C_a$는 닫힌 비유계 집합이다.
2. (교집합과의 관계) $\min W \in \Delta_{a \in W} C_a$이고 $\bigcap_{a \in W} C_a \subseteq \Delta_{a \in W} C_a$이다. $D = \Delta_{a \in W} C_a$라 하면 모든 $a \in W$에서 $\{w \in D : a \prec w\} \subseteq C_a$이다.
3. (모든 $C_a$에 거의 들어가는 집합) 모든 $a \in W$에서 $C_a$가 닫힌 비유계 집합이면, 모든 $a \in W$에서 $D - C_a$가 $W$에서 위로 유계인 닫힌 비유계 집합 $D$가 있다.

닫힌 비유계 집합의 족 $(C_a)_{a \in W}$는 함수로 주어진 것이다.
:::

:::english
Closed unbounded sets, regular well-ordered sets and boundedness are as in the earlier entries. $(W, \preceq)$ is an uncountable regular well-ordered set.

**Diagonal intersection.** Let $C : W \to \mathscr{P}(W)$ be a function and write $C_a$ for its value at $a \in W$. The subset
$$
\begin{aligned}
\Delta_{a \in W} C_a = \{&w \in W : \\
&w \in C_a \text{ for} \\
&\text{all } a \prec w\}
\end{aligned}
$$
of $W$ is called the **diagonal intersection** of the family $(C_a)_{a \in W}$. The following hold.

1. (Diagonal intersections of closed unbounded sets) If $C_a$ is a closed unbounded set for every $a \in W$, then $\Delta_{a \in W} C_a$ is a closed unbounded set.
2. (Relation to the intersection) $\min W \in \Delta_{a \in W} C_a$ and $\bigcap_{a \in W} C_a \subseteq \Delta_{a \in W} C_a$. If $D = \Delta_{a \in W} C_a$, then $\{w \in D : a \prec w\} \subseteq C_a$ for every $a \in W$.
3. (A set almost contained in every $C_a$) If $C_a$ is a closed unbounded set for every $a \in W$, there is a closed unbounded set $D$ such that $D - C_a$ is bounded above in $W$ for every $a \in W$.

The family $(C_a)_{a \in W}$ of closed unbounded sets is given as a function.
:::

## 직관

닫힌 비유계 집합을 $W$개만큼 겹치면 남는 것이 없을 수 있습니다. $a$번째 집합이 $a$보다 뒤만 담고 있으면 어떤 자리도 모든 집합에 들지 못합니다. 그렇지만 자리 $w$에게 자기보다 앞선 번호 $a$의 집합에만 들라고 하면 요구가 자리마다 적어집니다. 요구의 개수가 $W$보다 적으므로 교집합의 논증이 다시 통합니다. 이것이 대각 교집합입니다.

"대각"이라는 말은 표를 그려 보면 알 수 있습니다. 가로에 $w$, 세로에 $a$를 놓고 $w \in C_a$인 칸을 칠합시다. 교집합은 한 열이 모두 칠해질 것을 요구하고, 대각 교집합은 그 열에서 대각선보다 앞쪽만 칠해질 것을 요구합니다.

(3)은 이것을 다르게 말한 것입니다. $D$는 어느 $C_a$에도 통째로 들어가지는 않을 수 있지만, 앞부분을 버리고 나면 들어갑니다. $W$개의 조건을 한 집합으로 거의 만족시키는 방법입니다.

## 증명

:::idea
$x$에서는 $x$ 이하의 번호 $a$만 살펴 $C_a$의 다음 원소들의 상한을 $n(x)$로 합니다. $s$가 $n$에 관하여 닫혀 있으면 $s$보다 앞선 모든 번호 $a$에서 $s$가 $C_a$의 극한점입니다.
:::

:::proof
"닫힘 (n)"은 [[closed-unbounded-set|닫힌 비유계 집합]]의 번호이다. $D = \Delta_{a \in W} C_a$라 하자.

**1의 증명.** $A \subseteq D$가 공집합이 아니고 위로 유계라 하고 $s = \sup A$라 하자. $a \prec s$라 하고 $s \in C_a$를 보인다. $a$는 $A$의 상계가 아니므로 $a \prec d$인 $d \in A$가 있다. $A' = \{x \in A : d \preceq x\}$라 하자. $A'$의 상계는 $d$ 이상이므로 $A$의 상계이기도 하고, 따라서 $\sup A' = s$이다. $x \in A'$이면 $a \prec d \preceq x$이고 $x \in D$이므로 $x \in C_a$이다. 곧 $A' \subseteq C_a$이고, $C_a$가 닫혀 있으므로 $s \in C_a$이다. 따라서 $s \in D$이고 $D$는 닫혀 있다.

$x, a \in W$이면 $C_a$가 비유계이므로 $x \prec c$인 $c \in C_a$가 있다. 그 가운데 가장 작은 것을 $c_a(x)$라 하자. $|W_{\preceq x}| < |W|$이므로 닫힘 (1)의 (ii)에 의해 $n(x) = \sup \{c_a(x) : a \preceq x\}$가 $W$에 있다. $w \in W$라 하자. 닫힘 (2)에 의해 $w \prec s$이고 $x \prec s$인 모든 $x$에서 $n(x) \prec s$인 극한 원소 $s$가 있다.

$a \prec s$라 하자. $x \prec s$이면 $a$와 $x$ 가운데 큰 것을 $y$라 할 때 $y \prec s$이고 $a \preceq y$이다. 따라서 $x \preceq y \prec c_a(y) \preceq n(y) \prec s$이고 $c_a(y) \in C_a$이다. 곧 $s$는 $C_a$의 극한점이고 닫힘 (3)에 의해 $s \in C_a$이다. $a \prec s$는 아무 원소였으므로 $s \in D$이다. 따라서 $D$는 비유계이다.

**2의 증명.** $a \prec \min W$인 $a$가 없으므로 $\min W \in D$이다. 모든 $a$에서 $w \in C_a$이면 $a \prec w$인 $a$에서도 그렇다. $w \in D$이고 $a \prec w$이면 정의에 의해 $w \in C_a$이다.

**3의 증명.** $D = \Delta_{a \in W} C_a$는 (1)에 의해 닫힌 비유계 집합이다. (2)에 의해 $D - C_a \subseteq W_{\preceq a}$이므로 $a$가 $D - C_a$의 상계이다.
:::

## 예시와 반례

:::example[교집합은 비었지만 대각 교집합은 전체인 경우]
$C_a = \{w \in W : a \prec w\}$라 합시다. $w \in C_w$인 $w$가 없으므로 $\bigcap_{a \in W} C_a = \emptyset$입니다. 그러나 $a \prec w$이면 $w \in C_a$이므로 $\Delta_{a \in W} C_a = W$입니다.
:::

:::example[닫힌 점은 대각 교집합이다]
$f : W \to W$를 함수라 하고 $C_a = \{w \in W : f(a) \prec w\}$라 하면 $C_a$는 모두 닫힌 비유계 집합입니다. $w \in \Delta_{a \in W} C_a$인 것은 $a \prec w$인 모든 $a$에서 $f(a) \prec w$라는 것이므로, 이 대각 교집합은 [[closure-points-and-fixed-points|닫힌 점과 고정점]]의 $\operatorname{Cl}(f)$입니다.
:::

:::counterexample[자연수에서]
$W = (\mathbb{N}, \le)$은 정칙이지만 가산입니다. $C_a = \{w \in \mathbb{N} : 2a < w\}$는 닫혀 있고 비유계입니다. $w \ge 2$이면 $a = w - 1 < w$에서 $2a \ge w$이므로 $w \notin C_a$입니다. 따라서 대각 교집합은 $\{1\}$이고 비유계가 아닙니다.
:::

## 확인 질문

:::check[$C_{\min W}$만 극한 원소 전체의 집합이고 나머지 $C_a$는 모두 $W$이면 대각 교집합은 무엇인가?]
$\min W$와 극한 원소 전체로 된 집합입니다. $w \ne \min W$이면 $\min W \prec w$이므로 $w \in C_{\min W}$, 곧 $w$가 극한 원소일 것이 요구되고, 다른 $a$의 조건은 늘 만족됩니다. 번호가 앞선 집합 하나가 거의 모든 자리에 영향을 줍니다.
:::

:::check[모든 $a$에서 $C_a = C$로 같으면 대각 교집합은 무엇인가?]
$C \cup \{\min W\}$입니다. $w \ne \min W$이면 $a \prec w$인 $a$가 있으므로 조건은 $w \in C$이고, $\min W$에는 조건이 없습니다.
:::
