---
title: 시골 병원 정리
title_en: The Rural Hospitals Theorem
aliases: [안정 매칭에서 짝이 있는 사람, rural hospitals theorem]
kind: theorem
field: game-theory
msc: ["91B68"]
level: undergrad
summary: 한 매칭 시장의 모든 안정 매칭에서 짝이 있는 지원자는 같은 사람들이고 짝이 있는 자리도 같다. 그래서 안정 매칭의 쌍의 개수는 모두 같다. 두 안정 매칭에서 지원자마다 더 좋은 짝을 고르면 서로 다른 지원자가 서로 다른 자리를 고른다는 것으로 증명한다.
requires: [stable-matching, image-of-finite-set, subset-of-finite-set, well-ordering-principle]
proof: full
sources:
  - ref: afp-games-and-social-choice
    loc: "thys/Stable_Matching/Contracts.thy:1963–2074"
    checked: original
    note: "출처의 rural_hospitals_theorem(2066–2072줄)은 병원이 여러 계약을 맺을 수 있는 시장에서, 두 안정한 배정에서 의사마다 또 병원마다 계약의 개수가 같다는 것이다. 이 항목은 한 자리에 한 사람인 경우이고, 개수가 같다는 것은 짝이 있는지가 같다는 말이 된다. 증명의 길은 다르다. 출처는 의사 쪽 최적인 배정과 하나씩 견주어 개수를 더한다(Theorem_8, 2025–2055줄). 이 항목은 두 안정 매칭을 직접 합쳐 (1)과 (2)를 얻는다. 이름은 출처가 로스의 정리로 적는다(1970–1971줄)."
  - ref: gangam-stable-matching-lattices
    loc: "2.1 The stable matching problem and the lattice of stable matchings, PDF 쪽 p.6"
    checked: original
    note: "저마다 두 안정 매칭의 짝 가운데 더 좋아하는 쪽을 고르면 안정 매칭이 된다고 증명 없이 적는다. (1)은 그 가운데 매칭이 된다는 부분에 해당한다. 출처는 크기가 같고 모두가 서로 받아들이는 경우를 다룬다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[stable-matching|매칭 시장]] 하나를 그 항목의 기호 $P$, $Q$, $E$, $E_x$, $\succ_x$, $\succeq_x$로 쓴다. 안정 매칭, 가장 좋은 원소, 짝이 있는 지원자의 집합 $P^M$과 짝이 있는 자리의 집합 $Q^M$도 그 항목의 것이다.

$M$과 $M'$이 안정 매칭이라 하자. $p \in P^M \cup P^{M'}$마다, $M(p)$와 $M'(p)$ 가운데 있는 것으로 된 집합은 $E_p$의 공집합이 아닌 부분집합이다. 이 집합에서 $p$에게 가장 좋은 원소를 $J(p)$라 하여 함수 $J : P^M \cup P^{M'} \to Q$를 정한다. 다음이 성립한다.

1. (좋은 쪽을 골라도 겹치지 않는다) $J$는 단사이다.
2. (고른 자리의 처지) $p \in P^M \cup P^{M'}$이고 $q = J(p)$이면, $q$는 $M$과 $M'$에서 모두 짝이 있고 $M(q) \succeq_q p$이며 $M'(q) \succeq_q p$이다. $M(q)$와 $M'(q)$ 가운데 적어도 하나는 $p$이다.
3. (시골 병원 정리) $P^M = P^{M'}$이고 $Q^M = Q^{M'}$이다. 따라서 $|M| = |M'|$이다.
4. ($J$의 상) $J$의 상은 $Q^M$이다. 곧 $J$를 $P^M$에서 $Q^M$으로의 함수로 보면 전단사이다.
:::

:::english
One matching market is given in the notation $P$, $Q$, $E$, $E_x$, $\succ_x$, $\succeq_x$ of the entry on matching markets and stable matchings. Stable matchings, best elements, the set $P^M$ of matched applicants and the set $Q^M$ of matched positions are also those of that entry.

Let $M$ and $M'$ be stable matchings. For each $p \in P^M \cup P^{M'}$, the set consisting of those of $M(p)$ and $M'(p)$ that exist is a nonempty subset of $E_p$. Let $J(p)$ be the best element of this set for $p$. This defines a function $J : P^M \cup P^{M'} \to Q$. The following hold.

1. (Choosing the better side causes no collision) $J$ is injective.
2. (The situation of a chosen position) If $p \in P^M \cup P^{M'}$ and $q = J(p)$, then $q$ is matched in both $M$ and $M'$, and $M(q) \succeq_q p$ and $M'(q) \succeq_q p$. At least one of $M(q)$ and $M'(q)$ is $p$.
3. (The rural hospitals theorem) $P^M = P^{M'}$ and $Q^M = Q^{M'}$. Hence $|M| = |M'|$.
4. (The image of $J$) The image of $J$ is $Q^M$. That is, $J$ regarded as a function from $P^M$ to $Q^M$ is a bijection.
:::

## 직관

안정 매칭이 여럿이면 누가 누구와 짝이 되는지는 달라집니다. 그런데 누가 짝을 얻고 누가 얻지 못하는지는 달라지지 않습니다. 한 안정 매칭에서 비어 있는 자리는 다른 어떤 안정 매칭에서도 비어 있습니다. 병원이 자리이고 의사가 지원자라고 보면, 의사가 오지 않는 병원은 안정 매칭 가운데 다른 것을 골라도 여전히 의사가 오지 않는다고 읽을 수 있습니다. 정리의 이름에 나오는 병원은 이런 자리입니다.

증명은 두 안정 매칭을 겹쳐 놓고 지원자마다 더 좋은 쪽을 고르게 합니다. 두 지원자 $p$와 $p'$이 같은 자리 $q$를 골랐다고 합시다. 한 매칭 안에서는 $q$의 짝이 하나이므로 $p$는 $M$에서, $p'$은 $M'$에서 $q$를 골랐을 것입니다. $p$는 $M'$에서보다 $q$가 좋은데 $M'$에서 막는 쌍이 되지 못했으니 $q$는 $p'$을 $p$보다 좋아합니다. 같은 말을 $M$에서 하면 $q$는 $p$를 $p'$보다 좋아합니다. 둘은 함께 성립하지 않습니다.

그다음은 세기입니다. 어느 한쪽에서라도 짝이 있는 지원자는 저마다 서로 다른 자리를 고르고, 골라진 자리는 두 매칭에서 모두 짝이 있습니다. 그래서 "한쪽에서라도 짝이 있는 지원자"의 수가 "양쪽에서 모두 짝이 있는 자리"의 수를 넘지 못합니다. 그런데 지원자 쪽은 두 집합의 합집합이고 자리 쪽은 교집합이며, 한 매칭에서 짝이 있는 지원자와 자리의 수는 같습니다. 합집합의 크기가 교집합의 크기 이하라면 두 집합이 같을 수밖에 없습니다.

(2)의 부등식은 지원자가 저마다 좋은 쪽을 고를 때 골라진 자리는 두 짝 가운데 좋지 않은 쪽을 갖게 된다는 말입니다.

## 증명

:::idea
$J(p) = q$이고 $q = M(p)$이면 $p$는 $M'$에서 $q$와 짝이거나 $q$를 $M'$보다 좋아한다. 뒤의 경우 $(p, q)$가 $M'$을 막지 않으므로 $q$는 $M'$에서 $p$보다 좋은 짝을 갖는다. 이 한 가지 사실에서 (2)가 나오고, 두 번 쓰면 (1)이 나온다. (3)은 (1)과 (2)로 $|P^M \cup P^{M'}| \le |Q^M \cap Q^{M'}|$을 얻어 개수를 견준다.
:::

:::hint
(1)에서 $J(p) = J(p') = q$이고 $p \ne p'$이면 $q = M(p) = M'(p')$이거나 $q = M'(p) = M(p')$입니다. 앞의 경우에 $(p, q)$가 $M'$을, $(p', q)$가 $M$을 막지 않는다는 것을 쓰십시오.
:::

:::hint
(3)에서 $|P^M| = |Q^M|$을 써서 $|P^M \cup P^{M'}| \le |P^M|$을 얻으십시오.
:::

:::proof
$A = P^M$, $A' = P^{M'}$, $B = Q^M$, $B' = Q^{M'}$으로 두고, "안정 매칭의 (n)"은 [[stable-matching|매칭 시장과 안정 매칭]]의 (n)을 뜻한다고 하자. $J$의 정의는 $M$과 $M'$을 바꾸어도 그대로이다.

**보조 사실.** $p \in A \cup A'$, $J(p) = q = M(p)$이고 $M'(p) = q$가 아니면($M'(p)$가 없는 경우를 포함한다), $M'(q)$가 있고 $M'(q) \succ_q p$이다.

$M'(p)$가 있으면 $J(p) = q$가 가장 좋은 원소이고 $M'(p) \ne q$이므로 $q \succ_p M'(p)$이다. $M'(p)$가 없는 경우를 합하면 $p$는 $q$를 $M'$보다 좋아한다. $(p, q) \in M \subseteq E$이고 $(p, q) \notin M'$이며 $(p, q)$는 $M'$을 막지 않는다. 안정 매칭의 (5)의 (ii)를 $M'$에 쓰면 그 (가), 곧 $M'(p)$가 있고 $M'(p) \succ_p q$라는 것은 성립하지 않으므로 그 (나)가 성립한다. 곧 $M'(q)$가 있고 $M'(q) \succ_q p$이다.

$M$과 $M'$을 바꾼 문장도 성립한다.

**(1)의 증명.** $p, p' \in A \cup A'$, $p \ne p'$이고 $J(p) = J(p') = q$라 하자. $q$는 $M(p)$이거나 $M'(p)$이고, $M(p')$이거나 $M'(p')$이다. $M$과 $M'$은 매칭이므로 $M(p) = M(p') = q$일 수도 $M'(p) = M'(p') = q$일 수도 없다. 따라서 $M$과 $M'$의 이름을 바꾸어 $M(p) = q$이고 $M'(p') = q$라 해도 된다. $M'(q) = p' \ne p$이므로 $M'(p) = q$가 아니고, 보조 사실에 의해 $p' = M'(q) \succ_q p$이다. 또 $M(q) = p \ne p'$이므로 $M(p') = q$가 아니고, $M$과 $M'$을 바꾼 보조 사실을 $p'$에 쓰면 $p = M(q) \succ_q p'$이다. 엄격한 전순서에서 두 식은 함께 성립하지 않으므로 모순이다.

**(2)의 증명.** $M$과 $M'$의 이름을 바꾸어 $q = M(p)$라 해도 된다. 그러면 $M(q) = p$이다. $M'(p) = q$이면 $M'(q) = p$이고, 그렇지 않으면 보조 사실에 의해 $M'(q)$가 있고 $M'(q) \succ_q p$이다. 어느 쪽이든 결론이 성립한다.

**(3)의 증명.** (1)과 [[image-of-finite-set|유한집합의 상]]의 2에 의해 $J$의 상 $T$는 원소를 $|A \cup A'|$개 갖는다. (2)에 의해 $T \subseteq B \cap B'$이다. [[subset-of-finite-set|유한집합의 부분집합]]의 1과 안정 매칭의 (1)의 (i)에 의해
$$
\begin{aligned}
|A \cup A'| &= |T| \le |B \cap B'| \\
&\le |B| = |A| \le |A \cup A'|
\end{aligned}
$$
이다. 처음과 끝이 같으므로 [[well-ordering-principle|정렬 원리]]의 (Z6)과 (L2)에 의해 사이의 수가 모두 같다. 유한집합의 부분집합의 2에 의해 $A = A \cup A'$, $B = B \cap B'$, $T = B \cap B'$이다. $M$과 $M'$을 바꾸면 $A' = A \cup A'$, $B' = B \cap B'$이다. 따라서 $A = A'$이고 $B = B'$이며, 안정 매칭의 (1)의 (i)에 의해 $|M| = |A| = |A'| = |M'|$이다.

**(4)의 증명.** (3)의 증명에서 $T = B \cap B' = B = Q^M$이고 $A \cup A' = P^M$이다. (1)에 의해 $J$는 단사이므로 $P^M$에서 $Q^M$으로의 전단사이다.
:::

## 예시와 반례

:::example[짝이 바뀌어도 짝이 없는 사람은 그대로인 시장]
목록이 다음과 같다고 합시다.

| 지원자 | 목록 | 자리 | 목록 |
|---|---|---|---|
| $p_1$ | $q_1, q_2$ | $q_1$ | $p_2, p_1, p_4$ |
| $p_2$ | $q_2, q_1$ | $q_2$ | $p_1, p_2, p_3$ |
| $p_3$ | $q_2, q_3$ | $q_3$ | $p_3$ |
| $p_4$ | $q_1$ | | |

$M = \{(p_1, q_1), (p_2, q_2), (p_3, q_3)\}$과 $M' = \{(p_1, q_2), (p_2, q_1), (p_3, q_3)\}$은 모두 안정 매칭입니다. $M$에서 $p_1$과 $p_2$는 목록의 첫째 자리와 짝이고, $q_2$는 $p_2$를 $p_3$보다, $q_1$은 $p_1$을 $p_4$보다 좋아합니다. $M'$에서 $q_1$, $q_2$, $q_3$은 목록의 첫째 지원자와 짝입니다. 두 매칭에서 모두 짝이 없는 사람은 $p_4$ 하나입니다. 정리에 의해 이 시장의 다른 안정 매칭이 있더라도 $p_4$만 짝이 없습니다. 이 두 매칭에서 $J(p_1) = q_1$, $J(p_2) = q_2$, $J(p_3) = q_3$이고 $J$가 고른 자리 $q_1$은 두 짝 $p_1$, $p_2$ 가운데 덜 좋아하는 $p_1$에게 골라졌습니다.
:::

:::counterexample[안정 매칭보다 쌍이 많은 매칭]
(3)은 안정 매칭끼리의 말입니다. $P = \{p_1, p_2\}$, $Q = \{q_1, q_2\}$이고 $p_1$의 목록이 $q_1, q_2$, $p_2$의 목록이 $q_1$, $q_1$의 목록이 $p_1, p_2$, $q_2$의 목록이 $p_1$이라 합시다. $\{(p_1, q_1)\}$은 안정 매칭입니다. $p_1$이 $q_1$을 $q_2$보다 좋아하고 $q_1$이 $p_1$을 $p_2$보다 좋아하기 때문입니다. $E$의 매칭 $\{(p_1, q_2), (p_2, q_1)\}$은 쌍이 둘이고 모든 사람이 짝을 얻지만, $(p_1, q_1)$이 이것을 막습니다. 정리에 의해 이 시장의 안정 매칭은 모두 쌍이 하나이고, $p_2$와 $q_2$는 어느 안정 매칭에서도 짝이 없습니다.
:::

## 역사와 맥락

안정 매칭을 다룬 Peter Gammie 의 형식 증명에 붙은 해설은 이 정리를 로스의 정리로 부르며, 여건이 어려운 병원에 의사를 더 보내면서 안정 매칭을 유지하는 방법이 있는가 하는 물음에, 없다고 답하는 정리로 소개합니다(출처 항목 `afp-games-and-social-choice`).

## 확인 질문

:::check[어떤 지원자가 한 안정 매칭에서 짝이 없다면, 거절 과정을 끝까지 돌려 얻는 안정 매칭에서는 짝이 있을 수 있습니까?]
없습니다. 거절 과정이 주는 매칭도 안정 매칭이므로 (3)에 의해 짝이 있는 지원자의 집합이 같습니다. 지원자 쪽에서 돌리든 두 쪽을 바꾸어 돌리든 마찬가지입니다.
:::

:::check[$|P| < |Q|$이고 모든 쌍이 서로 받아들이면, 자리 가운데 어느 안정 매칭에서도 짝이 없는 것이 있습니까?]
있습니다. $M$을 안정 매칭이라 하면 $|Q^M| = |P^M| \le |P| < |Q|$이므로 $M$에서 짝이 없는 자리가 있습니다. (3)에 의해 그 자리는 모든 안정 매칭에서 짝이 없습니다.
:::
