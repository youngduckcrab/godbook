---
title: 보스퍼 정리의 조건과 예
title_en: Examples for Vosper's Theorem
aliases: [보스퍼 정리의 반례, 보스퍼 정리의 조건, examples for Vosper's theorem]
kind: proposition
field: combinatorics
msc: ["11P70", "11B13"]
level: undergrad
summary: 보스퍼 정리의 조건을 하나씩 뺀 예를 든다. 덧셈집합이 원소를 하나만 빠뜨리는 쌍은 첫째 집합을 마음대로 골라 만들 수 있고, 한 집합이 점 하나이거나 덧셈집합이 전체이거나 법이 6 인 경우에도 등차수열이 아닌 집합이 등호를 이룬다.
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, prime-number, number-groups, integers-modulo-n, sumset, cauchy-davenport-theorem, critical-pairs-modulo-p, adding-a-progression-modulo-p, vosper-theorem]
proof: full
sources:
  - ref: bajnok-additive-combinatorics-menu
    loc: "Proof of Theorem D.8 안의 Vosper's Theorem, p. 397; D.1 Unrestricted sumsets, Problem D.5 뒤의 예와 Theorem D.8 뒤의 예, p. 177–179"
    checked: original
    note: "(2)의 쌍은 397쪽의 보스퍼 정리의 둘째 조건을 만족하는 쌍을 아무 A 에서나 만드는 방법이고, (3)의 (i)은 첫째 조건이다. (4)의 집합은 부분군과 그 밖의 원소 하나의 합집합이다. 177–178쪽은 원소가 15 개인 순환군에서 h 겹 덧셈집합이 가장 작은 집합으로 부분군의 잉여류에 다른 원소를 붙인 것들을 들고, (4)는 원소가 6 개인 군에서 두 집합으로 한 같은 발상이다. 179쪽은 덧셈집합이 전체일 때 등호를 이루는 등차수열이 아닌 집합의 예를 들며, (3)의 (ii)가 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$p$가 [[prime-number|소수]]라 하자. $\mathbb{Z}_n$은 [[integers-modulo-n|법 n의 정수]]의 덧셈군([[number-groups|수로 이루어진 군]]의 (4)), 덧셈집합과 평행이동은 [[sumset|덧셈집합]]의 것이고, $\mathbb{Z}_p$의 등차수열은 [[adding-a-progression-modulo-p|법 p의 등차수열 더하기]]의 것이다. 다음이 성립한다.

1. (등차수열이 아닌 집합) $p \ge 7$이면 $\{[0], [1], [3]\} \subseteq \mathbb{Z}_p$는 어떤 공차로도 등차수열이 아니다.
2. (하나만 빠진 덧셈집합) $A$가 $\mathbb{Z}_p$의 부분집합이고 $1 \le |A| \le p - 1$, $c \in \mathbb{Z}_p$라 하자. $B = \mathbb{Z}_p - (c + (-A))$로 두면 $B \ne \emptyset$이고
   $$
   \begin{gathered}
   A + B = \mathbb{Z}_p - \{c\}, \\
   |A + B| = |A| + |B| - 1 = p - 1
   \end{gathered}
   $$
   이다. 특히 $p \ge 7$이면 $|A| \ge 2$, $|B| \ge 2$, $|A + B| = |A| + |B| - 1 = p - 1$이고 $A$가 등차수열이 아닌 $A, B \subseteq \mathbb{Z}_p$가 있다.
3. (나머지 두 조건) $p \ge 7$이고 $A = \{[0], [1], [3]\} \subseteq \mathbb{Z}_p$라 하자.
   - (i) $|B| = 1$인 모든 $B \subseteq \mathbb{Z}_p$에서 $|A + B| = |A| + |B| - 1 = 3 \le p - 2$이다.
   - (ii) $|B| = p - 2$인 모든 $B \subseteq \mathbb{Z}_p$에서 $A + B = \mathbb{Z}_p$이고 $|A + B| = |A| + |B| - 1$이다.
4. (소수가 아닌 법) $\mathbb{Z}_6$에서 $A = \{[0], [1], [3]\}$, $B = \{[0], [3]\}$이면 $|A + B| = |A| + |B| - 1 = 4 = 6 - 2$이다. 그러나 $A = \{a, a + d, a + 2 \cdot d\}$인 $a, d \in \mathbb{Z}_6$은 없다.
:::

:::english
Let $p$ be a prime number. $\mathbb{Z}_n$ is the additive group of integers modulo $n$ (by (4) of the entry on groups of numbers), sumsets and translates are as in the entry on sumsets, and arithmetic progressions in $\mathbb{Z}_p$ are as in the entry on adding an arithmetic progression modulo $p$. The following hold.

1. (A set that is not a progression) If $p \ge 7$, then $\{[0], [1], [3]\} \subseteq \mathbb{Z}_p$ is not an arithmetic progression for any common difference.
2. (A sumset missing one element) Let $A$ be a subset of $\mathbb{Z}_p$ with $1 \le |A| \le p - 1$ and let $c \in \mathbb{Z}_p$. Put $B = \mathbb{Z}_p - (c + (-A))$. Then $B \ne \emptyset$ and
   $$
   \begin{gathered}
   A + B = \mathbb{Z}_p - \{c\}, \\
   |A + B| = |A| + |B| - 1 = p - 1.
   \end{gathered}
   $$
   In particular, if $p \ge 7$ then there are $A, B \subseteq \mathbb{Z}_p$ with $|A| \ge 2$, $|B| \ge 2$ and $|A + B| = |A| + |B| - 1 = p - 1$ such that $A$ is not an arithmetic progression.
3. (The other two conditions) Let $p \ge 7$ and $A = \{[0], [1], [3]\} \subseteq \mathbb{Z}_p$.
   - (i) For every $B \subseteq \mathbb{Z}_p$ with $|B| = 1$ we have $|A + B| = |A| + |B| - 1 = 3 \le p - 2$.
   - (ii) For every $B \subseteq \mathbb{Z}_p$ with $|B| = p - 2$ we have $A + B = \mathbb{Z}_p$ and $|A + B| = |A| + |B| - 1$.
4. (A modulus that is not prime) In $\mathbb{Z}_6$ let $A = \{[0], [1], [3]\}$ and $B = \{[0], [3]\}$. Then $|A + B| = |A| + |B| - 1 = 4 = 6 - 2$. However, there are no $a, d \in \mathbb{Z}_6$ with $A = \{a, a + d, a + 2 \cdot d\}$.
:::

## 직관

[[vosper-theorem|보스퍼 정리]]의 (1)은 [[critical-pairs-modulo-p|임계쌍]]에 대해서만 말합니다. 임계쌍의 정의에는 등호 말고도 두 집합의 원소가 둘 이상이라는 것, 덧셈집합이 원소를 둘 이상 빠뜨린다는 것이 들어 있고, 법은 소수입니다. 이 항목은 조건을 하나씩 빼면 등차수열이 아닌 집합이 나타난다는 것을 보입니다.

덧셈집합이 원소 $c$ 하나만 빠뜨리는 쌍은 만들기가 아주 쉽습니다. $A$를 아무렇게나 고른 다음, 더해서 $c$가 되는 상대를 모두 버리고 남은 것을 $B$로 하면 됩니다. $A$의 원소마다 버릴 상대가 꼭 하나씩이므로 $B$의 원소는 $p - |A|$개이고, 그래서 저절로 등호가 됩니다. $A$의 모양은 아무 상관이 없습니다.

법이 소수가 아니면 부분군이 끼어듭니다. 부분군 $B$에 $B$를 더하면 커지지 않으므로, $A$를 "부분군과 점 하나"로 잡으면 덧셈집합은 잉여류 두 개로 그칩니다.

## 증명

:::idea
등차수열이 아니라는 것은 서로 다른 두 원소의 차 가운데 같은 것이 두 번 나오는지로 판정합니다. (2)는 덧셈집합의 원소 판정을 그대로 적용한 것입니다.
:::

:::hint
길이 $3$, 공차 $d$인 등차수열에서 $d$만큼 떨어진 두 원소의 순서쌍은 적어도 몇 개인가요?
:::

:::hint
$c \in A + B$인 것은 $B$와 $c + (-A)$가 만난다는 것과 같습니다.
:::

:::proof
**(1)** 길이 $3$, 공차 $d$인 등차수열 $\{a, a + d, a + 2 \cdot d\}$에는 $y - x = d$인 원소의 순서쌍 $(x, y)$가 적어도 두 개, 곧 $(a, a + d)$와 $(a + d, a + 2 \cdot d)$가 있다. $\{[0], [1], [3]\}$의 서로 다른 두 원소의 차는 $[1], [2], [3], [-1], [-2], [-3]$이다. $p \ge 7$이면 정수 $-3, -2, -1, 1, 2, 3$ 가운데 서로 다른 둘의 차는 $0$이 아니고 절댓값이 $6$ 이하이므로 $p$의 배수가 아니다. 따라서 이 여섯 원소는 서로 다르고, 같은 차를 갖는 순서쌍이 두 개 있을 수 없다. $\{[0], [1], [3]\}$은 원소가 $3$개이므로 등차수열이면 길이가 $3$이어야 한다(법 p의 등차수열 더하기의 (1)의 (i)). 그러므로 등차수열이 아니다.

**(2)** $|c + (-A)| = |A|$이므로([[sumset|덧셈집합]]의 (3)의 (iii)) $|B| = p - |A| \ge 1$이다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)). $B \cap (c + (-A)) = \emptyset$이므로 덧셈집합의 (6)에 의해 $c \notin B + A = A + B$이고, $|A + B| \le p - 1$이다. [[cauchy-davenport-theorem|코시–대븐포트 정리]]의 (1)에 의해 $|A + B| \ge \min\{p, |A| + |B| - 1\} = p - 1$이다. 따라서 $|A + B| = p - 1 = |A| + |B| - 1$이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $A + B = \mathbb{Z}_p - \{c\}$이다. $p \ge 7$이면 $A = \{[0], [1], [3]\}$, $c = [0]$으로 둔다. (1)에 의해 $A$는 등차수열이 아니고 $|B| = p - 3 \ge 4$이다.

**(3)** (i) $A + B$는 $A$의 평행이동이므로 원소가 $3$개이고 $3 \le p - 2$이다. (ii) $|A| + |B| = p + 1 > p$이므로 덧셈집합의 (7)의 (ii)에 의해 $A + B = \mathbb{Z}_p$이고, $|A| + |B| - 1 = p$이다.

**(4)** $A + B = A \cup ([3] + A) = \{[0], [1], [3]\} \cup \{[3], [4], [0]\} = \{[0], [1], [3], [4]\}$이므로 $|A + B| = 4 = 3 + 2 - 1$이다. $A = \{a, a + d, a + 2 \cdot d\}$라 하자. $a + (a + 2 \cdot d) = 2 \cdot (a + d)$이므로 $A$의 원소 하나를 두 배 한 것이 나머지 두 원소의 합과 같다. 그런데 $2 \cdot [0] = [0]$이고 $[1] + [3] = [4]$, $2 \cdot [1] = [2]$이고 $[0] + [3] = [3]$, $2 \cdot [3] = [0]$이고 $[0] + [1] = [1]$이므로 그런 원소는 없다.
:::

## 예시와 반례

:::example[법 7에서 하나만 빠진 쌍]
$\mathbb{Z}_7$에서 $A = \{[0], [1], [3]\}$, $c = [0]$이면 $-A = \{[0], [6], [4]\}$이고 $B = \{[1], [2], [3], [5]\}$입니다. $A + B$는 $B$, $[1] + B = \{[2], [3], [4], [6]\}$, $[3] + B = \{[4], [5], [6], [1]\}$의 합집합이므로 $[0]$만 빠진 여섯 원소이고, $6 = 3 + 4 - 1$입니다. $A$는 등차수열이 아니고, $B$도 여집합이 $-A$이므로 등차수열이 아닙니다.
:::

:::example[법 6에서 부분군과 점 하나]
(4)에서 $B = \{[0], [3]\}$은 $\mathbb{Z}_6$의 부분군이고 $A = B \cup \{[1]\}$입니다. $A + B$는 두 잉여류 $B$와 $[1] + B$의 합집합입니다. $B$를 $B$에 더해도 커지지 않아서 생긴 등호이고, 등차수열과는 관계가 없습니다.
:::

:::counterexample[법 5에서는 같은 집합이 등차수열인 예]
(1)의 조건 $p \ge 7$은 필요합니다. $\mathbb{Z}_5$에서는 $[0], [3], [6] = [1]$이므로 $\{[0], [1], [3]\}$은 공차 $[3]$인 등차수열입니다. $[3] = [-2]$여서 (1)의 증명에 나오는 여섯 차가 서로 다르지 않습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_5$에서 $|A| \ge 2$, $|B| \ge 2$이고 $|A + B| = |A| + |B| - 1 = 4$이면 $A$와 $B$는 공차가 같은 등차수열인가요?]
그렇습니다. $|A| + |B| = 5$이므로 한 집합의 원소가 $2$개입니다. $|A| = 2$이면 $A$는 어떤 $d$에 대하여 공차 $d$인 등차수열이고, $|A + B| = |A| + |B| - 1 < 5$이므로 법 p의 등차수열 더하기의 (4)에 의해 $B$도 공차 $d$인 등차수열입니다. $|B| = 2$이면 자리를 바꾸면 됩니다. 곧 $p = 5$에서는 덧셈집합이 하나만 빠져도 결론이 성립합니다.
:::

:::check[$\mathbb{Z}_{11}$에서 $A = \{[0], [1], [3]\}$이고 $A + B = \mathbb{Z}_{11} - \{[5]\}$이며 $|B| = 8$이면 $B$는 무엇인가요?]
$[5] \notin A + B$이므로 $B$는 $[5] + (-A) = \{[5], [4], [2]\}$와 만나지 않습니다. 원소가 $8 = 11 - 3$개이므로 $B = \mathbb{Z}_{11} - \{[2], [4], [5]\}$입니다.
:::
