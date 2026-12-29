---
title: 두 집합의 e-변환
title_en: The e-Transform of a Pair of Sets
aliases: [e-변환, 다이슨 e-변환, 다이슨 변환, e-transform, Dyson e-transform]
kind: lemma
field: combinatorics
msc: ["11B13", "11P70"]
level: undergrad
summary: 아벨군의 두 부분집합 A, B 에서 B 의 원소 가운데 e 만큼 옮기면 A 에 들지 않는 것을 A 쪽으로 옮겨 주는 조작이 e-변환이다. 두 집합의 크기의 합은 그대로이고 덧셈집합은 커지지 않는다는 것과, 둘째 집합이 실제로 작아지게 하는 e 를 찾는 방법을 증명한다.
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, group, number-groups, integers-modulo-n, sumset, stabilizer-of-a-set]
proof: full
sources:
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/ETransform.lean:50–69 (mulDysonETransform, mulDysonETransform.subset, mulDysonETransform.card), 72–79 (mulDysonETransform_idem), 84–89 (mulDysonETransform.smul_finset_snd_subset_fst)"
    checked: original
    note: "곱셈 표기로 같은 변환을 정의하고 Dyson e-transform 이라 부른다. 덧셈집합이 원래의 것에 포함된다는 것이 (1)의 (ii)이고, 크기의 합이 그대로라는 것이 (2)의 (ii)이다. 72–79줄은 같은 e 로 한 번 더 변환해도 그대로라는 것이고, 확인 질문 하나가 그것을 묻는다. 84–89줄은 e 만큼 옮긴 둘째 집합이 첫째 집합에 포함된다는 것으로 (1)의 (i)의 한 부분이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 아벨군이고 $A$, $B$가 $G$의 부분집합이며 $e \in G$라 하자. 덧셈집합과 평행이동은 [[sumset|덧셈집합]]의 것이고, 합집합과 교집합은 [[set-operations|집합 연산]]의 것이다.
$$
\begin{aligned}
A_{(e)} &= A \cup (e + B), \\
B_{(e)} &= B \cap \bigl((-e) + A\bigr)
\end{aligned}
$$
로 정하고, 순서쌍 $(A_{(e)}, B_{(e)})$를 $(A, B)$의 **$e$-변환**($e$-transform)이라 한다. 곧 $b \in B$에 대하여 $b \in B_{(e)}$인 것은 정확히 $e + b \in A$일 때이다. 여기서 $e$는 군의 원소이고, 덧셈 표기로 쓰는 군의 항등원은 $0$으로 쓴다. 다음이 성립한다.

1. (포함 관계)
   - (i) $A \subseteq A_{(e)}$이고 $B_{(e)} \subseteq B$이며 $e + B_{(e)} = A \cap (e + B)$이다.
   - (ii) $A_{(e)} + B_{(e)} \subseteq A + B$이다.
2. (크기) $A$와 $B$가 유한집합이라 하자.
   - (i) $A_{(e)}$와 $B_{(e)}$도 유한집합이고 $|A_{(e)} + B_{(e)}| \le |A + B|$이다.
   - (ii) $|A_{(e)}| + |B_{(e)}| = |A| + |B|$이다.
3. (언제 공집합인가) $B_{(e)} \ne \emptyset$인 것은 정확히 $e \in A + (-B)$일 때이다. $e = a - b$($a \in A$, $b \in B$)이면 $b \in B_{(e)}$이다.
4. (언제 그대로인가) 다음 세 조건은 서로 동치이다: $B_{(e)} = B$이다; $e + B \subseteq A$이다; $A_{(e)} = A$이다.
5. (실제로 작아지는 $e$) $A$와 $B$가 유한집합이고, $b, b' \in B$이며 $b' - b$가 [[stabilizer-of-a-set|집합의 안정자]] $\operatorname{Stab}(A)$에 속하지 않는다고 하자. 그러면 $a + (b' - b) \notin A$인 $a \in A$가 있고, 그런 $a$에 대하여 $e = a - b$로 두면 $b \in B_{(e)}$이고 $b' \notin B_{(e)}$이다. 따라서
   $$
   1 \le |B_{(e)}| < |B|
   $$
   이다.
:::

:::english
Let $G$ be an abelian group written additively, let $A$, $B$ be subsets of $G$ and let $e \in G$. Sumsets and translates are as in the entry on sumsets, and unions and intersections are as in the entry on set operations. Put
$$
\begin{aligned}
A_{(e)} &= A \cup (e + B), \\
B_{(e)} &= B \cap \bigl((-e) + A\bigr).
\end{aligned}
$$
The ordered pair $(A_{(e)}, B_{(e)})$ is called the **$e$-transform** of $(A, B)$. That is, for $b \in B$ we have $b \in B_{(e)}$ exactly when $e + b \in A$. Here $e$ is an element of the group, and the identity of an additively written group is written $0$. The following hold.

1. (Inclusions)
   - (i) $A \subseteq A_{(e)}$, $B_{(e)} \subseteq B$ and $e + B_{(e)} = A \cap (e + B)$.
   - (ii) $A_{(e)} + B_{(e)} \subseteq A + B$.
2. (Sizes) Let $A$ and $B$ be finite.
   - (i) $A_{(e)}$ and $B_{(e)}$ are also finite, and $|A_{(e)} + B_{(e)}| \le |A + B|$.
   - (ii) $|A_{(e)}| + |B_{(e)}| = |A| + |B|$.
3. (When it is empty) $B_{(e)} \ne \emptyset$ exactly when $e \in A + (-B)$. If $e = a - b$ with $a \in A$ and $b \in B$, then $b \in B_{(e)}$.
4. (When nothing changes) The following three conditions are equivalent: $B_{(e)} = B$; $e + B \subseteq A$; $A_{(e)} = A$.
5. (An $e$ that really shrinks $B$) Let $A$ and $B$ be finite, let $b, b' \in B$, and suppose that $b' - b$ does not belong to the stabilizer $\operatorname{Stab}(A)$ of the set $A$. Then there is $a \in A$ with $a + (b' - b) \notin A$, and for such an $a$ and $e = a - b$ we have $b \in B_{(e)}$ and $b' \notin B_{(e)}$. Hence
   $$
   1 \le |B_{(e)}| < |B|.
   $$
:::

## 직관

두 집합 $A$와 $B$를 투명한 종이에 그려 놓고, $B$의 종이를 $e$만큼 밀어 $A$ 위에 겹칩니다. 겹쳐진 점과 $A$에만 있는 점은 그대로 두고, 밀린 $B$의 점 가운데 $A$에 없는 것은 $A$ 쪽에 새로 찍어 줍니다. $B$에는 겹쳐진 점만 남깁니다. 점을 한쪽에서 다른 쪽으로 옮겼을 뿐이므로 두 집합의 점의 수를 더한 것은 변하지 않습니다.

덧셈집합이 커지지 않는 까닭은 이렇습니다. 새로 찍은 점 $e + b$에 남은 점 $b'$을 더하면 $(e + b) + b' = b + (e + b')$입니다. $b'$이 남았다는 것은 $e + b'$이 $A$에 있다는 뜻이므로 이 합은 원래의 $A + B$에 이미 있습니다.

첫째 집합은 키우고 둘째 집합은 줄이면서 덧셈집합을 키우지 않으므로, $B$의 크기에 대한 귀납법으로 $|A + B|$의 아래 어림을 증명할 수 있습니다. 그러려면 $B$가 공집합이 되지 않으면서 실제로 작아져야 하고, 그런 $e$를 찾아 주는 것이 (5)입니다.

## 증명

:::idea
정의를 $B$의 원소마다 "$e + b$가 $A$에 있는가"로 풀어 쓰고, 합집합과 교집합의 크기의 관계를 씁니다.
:::

:::hint
(2)의 (ii)는 $|e + B_{(e)}|$를 세는 것과 같습니다. $e + B_{(e)}$는 어떤 두 집합의 교집합인가요?
:::

:::hint
(5)에서는 $b$를 $A$의 원소 $a$ 위에 놓이게 밀 때 $b'$이 어디에 놓이는지 보세요.
:::

:::proof
$b \in B$일 때 $b \in (-e) + A$인 것은 $e + b \in A$인 것과 같으므로, 진술의 첫 문장이 성립한다.

**(1)** (i) 앞의 두 포함은 정의에서 바로 나온다. $e + B_{(e)}$는 $e + b \in A$인 $b \in B$에 대한 $e + b$ 전체이므로 $A \cap (e + B)$이다. (ii) $u \in A_{(e)}$, $b' \in B_{(e)}$라 하자. $u \in A$이면 $b' \in B$이므로 $u + b' \in A + B$이다. $u = e + b$($b \in B$)이면 $u + b' = (e + b') + b$이고, $e + b' \in A$이므로 역시 $u + b' \in A + B$이다.

**(2)** (i) $e + B$는 유한집합이므로 $A_{(e)}$는 유한집합이고([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)), $B_{(e)}$는 $B$의 부분집합이다. 부등식은 (1)의 (ii)와 덧셈집합의 (4), [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에서 나온다. (ii) (1)의 (i)과 덧셈집합의 (3)의 (iii)에 의해 $|B_{(e)}| = |e + B_{(e)}| = |A \cap (e + B)|$이다. 서로소인 합집합의 원소의 개수의 (3)에 의해
$$
\begin{aligned}
&|A \cup (e + B)| + |A \cap (e + B)| \\
&\quad = |A| + |e + B| = |A| + |B|
\end{aligned}
$$
이다.

**(3)** $B_{(e)} \ne \emptyset$인 것은 $e + b = a$인 $b \in B$와 $a \in A$가 있는 것, 곧 $e = a - b$인 $a$, $b$가 있는 것과 같다. 그때 $e + b = a \in A$이므로 $b \in B_{(e)}$이다.

**(4)** $B_{(e)} = B$인 것은 모든 $b \in B$에서 $e + b \in A$인 것, 곧 $e + B \subseteq A$인 것과 같다. 이것은 $A \cup (e + B) = A$와 같다.

**(5)** $b' - b \notin \operatorname{Stab}(A)$이므로 집합의 안정자의 (1)의 (iv)에 의해 $(b' - b) + A \subseteq A$가 아니다. 따라서 $a + (b' - b) \notin A$인 $a \in A$가 있다. $e = a - b$이면 $e + b = a \in A$이고 $e + b' = a + (b' - b) \notin A$이다. 그러므로 $b \in B_{(e)}$이고 $b' \in B - B_{(e)}$이며, 유한집합의 부분집합의 (2)에 의해 $|B_{(e)}| < |B|$이다.
:::

## 예시와 반례

:::example[법 7에서 한 번 변환하기]
$\mathbb{Z}_7$에서 $A = \{[0], [1], [3]\}$, $B = \{[0], [1]\}$이라 합시다. $e = [1]$이면 $e + B = \{[1], [2]\}$이므로 $A_{(e)} = \{[0], [1], [2], [3]\}$이고, $[1] + [0] = [1] \in A$, $[1] + [1] = [2] \notin A$이므로 $B_{(e)} = \{[0]\}$입니다. 크기의 합은 $4 + 1 = 3 + 2$로 같습니다. $A_{(e)} + B_{(e)} = \{[0], [1], [2], [3]\}$은 $A + B = \{[0], [1], [2], [3], [4]\}$에 포함됩니다.
:::

:::example[작아지는 e 를 찾는 방법]
같은 $A$, $B$에서 $b = [0]$, $b' = [1]$이면 $b' - b = [1]$입니다. $a = [0]$은 $a + [1] = [1] \in A$이므로 쓸 수 없고, $a = [1]$은 $[1] + [1] = [2] \notin A$이므로 쓸 수 있습니다. (5)가 주는 값은 $e = [1] - [0] = [1]$이고, 앞의 예의 $e$입니다.
:::

:::counterexample[둘째 집합이 공집합이 되는 e]
같은 $A$, $B$에서 $e = [4]$이면 $e + B = \{[4], [5]\}$가 $A$와 만나지 않으므로 $B_{(e)} = \emptyset$입니다. 이때도 (2)의 크기의 등식 $5 + 0 = 3 + 2$는 성립하지만, $A_{(e)} + B_{(e)} = \emptyset$이어서 $|A + B|$에 대해 알려 주는 것이 없습니다.
:::

:::counterexample[안정자에 드는 차이로는 작아지지 않는 예]
(5)에서 $b' - b \notin \operatorname{Stab}(A)$라는 조건은 뺄 수 없습니다. $\mathbb{Z}_4$에서 $A = B = \{[0], [2]\}$이면 $\operatorname{Stab}(A) = \{[0], [2]\}$입니다. $e$가 $[0]$이나 $[2]$이면 $e + B = A$이므로 $B_{(e)} = B$이고, $e$가 $[1]$이나 $[3]$이면 $e + B = \{[1], [3]\}$이므로 $B_{(e)} = \emptyset$입니다. 어떤 $e$로도 $|B_{(e)}| = 1$이 되지 않습니다.
:::

## 확인 질문

:::check[$A_{(e)}$와 $B_{(e)}$에 같은 $e$로 변환을 한 번 더 하면 어떻게 될까요?]
그대로입니다. (1)의 (i)에 의해 $e + B_{(e)} \subseteq A \subseteq A_{(e)}$이므로, (4)를 $(A_{(e)}, B_{(e)})$에 쓰면 두 집합이 모두 변하지 않습니다.
:::

:::check[$0 \in B$이고 $e \in A$이면 $B_{(e)}$에 반드시 들어 있는 원소는 무엇인가요?]
$e + 0 = e \in A$이므로 $0 \in B_{(e)}$입니다. (3)에서 $a = e$, $b = 0$으로 둔 것입니다.
:::
