---
title: 안정 매칭의 격자
title_en: The Lattice of Stable Matchings
aliases: [안정 매칭의 분배격자, 두 안정 매칭의 상한과 하한, lattice of stable matchings, stable matching lattice]
kind: theorem
field: game-theory
msc: ["91B68", "06D05"]
level: undergrad
summary: 두 안정 매칭에서 지원자마다 더 좋은 짝을 골라도, 지원자마다 덜 좋은 짝을 골라도 다시 안정 매칭이 된다. 모든 지원자가 싫어하지 않는 쪽을 크다고 하면 안정 매칭 전체는 부분순서집합이고, 두 매칭은 두 안정 매칭의 상한과 하한이며 분배법칙을 만족한다. 지원자에게 가장 좋은 안정 매칭이 최대 원소이고 자리에게 가장 좋은 안정 매칭이 최소 원소이다. 자리가 좋아하는 순서는 이것을 뒤집은 것이다.
requires: [stable-matching, proposer-optimal-stable-matching, rural-hospitals-theorem, partial-order, bounds-in-a-partially-ordered-set]
proof: full
sources:
  - ref: gangam-stable-matching-lattices
    loc: "2.1 The stable matching problem and the lattice of stable matchings, PDF 쪽 p.6"
    checked: original
    note: "(1), (4), (5), (6)에 해당하는 사실을 크기가 같고 모두가 서로 받아들이는 경우에 증명 없이 적는다. 큰 쪽이 거꾸로이다. 출처는 저마다 더 좋아하는 짝을 고른 매칭을 'meet' 라 하고 M₁ ∧ M₂ 로, 덜 좋아하는 짝을 고른 매칭을 'join' 이라 하고 M₁ ∨ M₂ 로 쓴다. 이 항목은 지원자에게 더 좋은 쪽을 크다고 하므로 두 기호가 서로 바뀐다. 출처의 'dominates' 가 이 항목의 ⪰ 이고, 이 말은 우월 전략 항목의 지배와 다른 뜻이다. 출처의 'worker-optimal', 'firm-optimal' 매칭이 (6)의 M_P, M_Q 이다."
  - ref: afp-games-and-social-choice
    loc: "thys/Stable_Matching/Sotomayor.thy:574–580; thys/Stable_Matching/Contracts.thy:1078–1087"
    checked: original
    note: "Sotomayor.thy 는 안정 매칭의 격자 구조를 콘웨이가 찾은 것으로 적고, 양쪽에 가장 좋은 두 매칭이 그 양 끝('extremal points')이라고 말로 적는다. Contracts.thy 는 계약이 있는 매칭에서 안정한 배정이 격자를 이룬다는 것을 어떤 함수의 고정점과의 대응에서 얻는다고 적는다. 이 항목은 고정점을 쓰지 않고 두 안정 매칭을 직접 합친다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[stable-matching|매칭 시장]] 하나를 그 항목의 기호 $P$, $Q$, $E$, $E_x$, $\succ_x$, $\succeq_x$로 쓴다. 안정 매칭, "$x$가 $M'$을 $M$보다 좋아한다", $P^M$, $Q^M$, 두 쪽을 바꾼 시장과 $M^{\ast}$도 그 항목의 것이다. $M_P$와 $M_Q$는 [[proposer-optimal-stable-matching|제안하는 쪽에 가장 좋은 안정 매칭]]의 것이다. 부분순서집합의 상한, 하한, 최대 원소, 최소 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 상한]]의 것이다.

이 시장의 안정 매칭 전체의 집합을 $\mathcal{S}$로 쓴다. [[rural-hospitals-theorem|시골 병원 정리]]의 (3)에 의해 $P^M$과 $Q^M$은 모든 $M \in \mathcal{S}$에서 같다. 이 두 집합을 $A \subseteq P$와 $B \subseteq Q$로 쓴다.

**두 안정 매칭을 합치기.** $M, M' \in \mathcal{S}$라 하자. $p \in A$에 대하여 $M(p)$와 $M'(p)$ 가운데 $p$에게 더 좋은 쪽을 $J(p)$, 덜 좋은 쪽을 $K(p)$라 한다. $M(p) = M'(p)$이면 둘 다 그 자리이다. 다음과 같이 둔다.
$$
\begin{aligned}
M \vee M' &= \{(p, J(p)) : p \in A\} \\
M \wedge M' &= \{(p, K(p)) : p \in A\}
\end{aligned}
$$

**지원자가 좋아하는 순서.** $M, M' \in \mathcal{S}$일 때, 모든 $p \in P$에서 $p$가 $M$을 $M'$보다 좋아하지 않으면 $M \preceq M'$으로 쓴다. 곧 큰 쪽이 지원자에게 좋은 쪽이다.

다음이 성립한다. $M, M', M'' \in \mathcal{S}$이다.

1. (다시 안정 매칭이다) $M \vee M'$과 $M \wedge M'$은 안정 매칭이다.
2. (자리에서 보면) $q \in B$라 하자. $M \vee M'$에서 $q$의 짝은 $M(q)$와 $M'(q)$ 가운데 $q$에게 덜 좋은 쪽이고, $M \wedge M'$에서 $q$의 짝은 $q$에게 더 좋은 쪽이다. $M(q) = M'(q)$이면 둘 다 그 지원자이다.
3. (부분순서) $\preceq$는 $\mathcal{S}$ 위의 [[partial-order|부분순서]]이다. $M \preceq M'$인 것은 정확히 모든 $p \in A$에서 $M'(p) \succeq_p M(p)$일 때이고, 정확히 $M \vee M' = M'$일 때이며, 정확히 $M \wedge M' = M$일 때이다.
4. (상한과 하한) $(\mathcal{S}, \preceq)$에서 $M \vee M'$은 $\{M, M'\}$의 상한이고 $M \wedge M'$은 $\{M, M'\}$의 하한이다.
5. (분배법칙) 다음 두 등식이 성립한다.
   $$
   \begin{aligned}
   &M \vee (M' \wedge M'') \\
   &\quad = (M \vee M') \wedge (M \vee M''), \\
   &M \wedge (M' \vee M'') \\
   &\quad = (M \wedge M') \vee (M \wedge M'')
   \end{aligned}
   $$
6. (양 끝) $M_P$는 $(\mathcal{S}, \preceq)$의 최대 원소이고 $M_Q$는 최소 원소이다.
7. (자리가 좋아하는 순서) $M \preceq M'$인 것은 정확히 모든 $q \in Q$에서 $q$가 $M'$을 $M$보다 좋아하지 않을 때이다.

(4)에 의해 $\mathcal{S}$의 어느 두 원소에도 상한과 하한이 있다. 부분순서집합 $(\mathcal{S}, \preceq)$를 **안정 매칭의 격자**(lattice of stable matchings)라 한다. $\mathbb{R}^n$의 부분군인 격자와는 다른 뜻이다.
:::

:::english
One matching market is given in the notation $P$, $Q$, $E$, $E_x$, $\succ_x$, $\succeq_x$ of the entry on matching markets and stable matchings. Stable matchings, the phrase "$x$ prefers $M'$ to $M$", $P^M$, $Q^M$, the market with the two sides exchanged and $M^{\ast}$ are also those of that entry. $M_P$ and $M_Q$ are those of the entry on the stable matching that is best for the proposing side. The supremum, infimum, greatest element and least element of a partially ordered set are those of the entry on upper bounds and suprema in partially ordered sets.

Write $\mathcal{S}$ for the set of all stable matchings of this market. By (3) of the rural hospitals theorem, $P^M$ and $Q^M$ are the same for all $M \in \mathcal{S}$. Write $A \subseteq P$ and $B \subseteq Q$ for these two sets.

**Combining two stable matchings.** Let $M, M' \in \mathcal{S}$. For $p \in A$, let $J(p)$ be the one of $M(p)$ and $M'(p)$ that is better for $p$, and $K(p)$ the one that is worse. If $M(p) = M'(p)$, both are that position. Put
$$
\begin{aligned}
M \vee M' &= \{(p, J(p)) : p \in A\} \\
M \wedge M' &= \{(p, K(p)) : p \in A\}
\end{aligned}
$$

**The order of what applicants prefer.** For $M, M' \in \mathcal{S}$, write $M \preceq M'$ if no $p \in P$ prefers $M$ to $M'$. That is, the larger side is the one that is better for the applicants.

The following hold, where $M, M', M'' \in \mathcal{S}$.

1. (They are again stable matchings) $M \vee M'$ and $M \wedge M'$ are stable matchings.
2. (Seen from the positions) Let $q \in B$. The partner of $q$ in $M \vee M'$ is the one of $M(q)$ and $M'(q)$ that is worse for $q$, and the partner of $q$ in $M \wedge M'$ is the one that is better for $q$. If $M(q) = M'(q)$, both are that applicant.
3. (Partial order) $\preceq$ is a partial order on $\mathcal{S}$. We have $M \preceq M'$ exactly when $M'(p) \succeq_p M(p)$ for all $p \in A$, exactly when $M \vee M' = M'$, and exactly when $M \wedge M' = M$.
4. (Supremum and infimum) In $(\mathcal{S}, \preceq)$, $M \vee M'$ is the supremum of $\{M, M'\}$ and $M \wedge M'$ is the infimum of $\{M, M'\}$.
5. (Distributive laws) The following two equalities hold.
   $$
   \begin{aligned}
   &M \vee (M' \wedge M'') \\
   &\quad = (M \vee M') \wedge (M \vee M''), \\
   &M \wedge (M' \vee M'') \\
   &\quad = (M \wedge M') \vee (M \wedge M'')
   \end{aligned}
   $$
6. (The two ends) $M_P$ is the greatest element of $(\mathcal{S}, \preceq)$ and $M_Q$ is the least element.
7. (The order of what positions prefer) $M \preceq M'$ exactly when no $q \in Q$ prefers $M'$ to $M$.

By (4), any two elements of $\mathcal{S}$ have a supremum and an infimum. The partially ordered set $(\mathcal{S}, \preceq)$ is called the **lattice of stable matchings**. This is a different meaning from a lattice that is a subgroup of $\mathbb{R}^n$.
:::

## 직관

안정 매칭이 둘 있으면 거기서 새 안정 매칭을 만들 수 있습니다. 지원자마다 두 짝 가운데 좋은 쪽을 고르게 하는 것입니다. 서로 다른 두 지원자가 같은 자리를 고르지 않는다는 것은 시골 병원 정리에서 이미 보았습니다. 남은 물음은 그렇게 만든 매칭에 막는 쌍이 있느냐입니다.

지원자 $p$가 새 짝보다 $q$를 좋아한다면, 새 짝이 두 짝 가운데 좋은 쪽이므로 $p$는 $q$를 두 매칭 모두에서의 짝보다 좋아합니다. 그런데 $q$의 새 짝은 두 매칭 가운데 어느 하나에서의 짝입니다. 그래서 $(p, q)$가 새 매칭을 막는다면 그 하나도 막습니다. 두 매칭이 모두 안정 매칭이었으므로 그럴 수 없습니다. 이 논법은 $p$가 좋은 쪽을 가졌다는 것을 썼습니다. 모두가 덜 좋은 쪽을 고를 때에는 자리에서 봅니다. 지원자들이 덜 좋은 쪽을 고르는 것은 자리들이 좋은 쪽을 고르는 것과 같으므로, 두 쪽의 구실을 바꾸면 같은 논법이 됩니다.

순서 $\preceq$는 지원자 모두의 의견이 같을 때에만 크기를 견줍니다. 어떤 지원자는 $M$을, 다른 지원자는 $M'$을 좋아하면 두 매칭은 비교 가능하지 않습니다. 그래도 $M \vee M'$은 둘보다 크거나 같고, 둘보다 크거나 같은 안정 매칭 가운데 가장 작습니다. (7)은 같은 순서를 자리에서 읽으면 뒤집힌다는 말입니다. 안정 매칭끼리 견줄 때, 모든 지원자가 싫어하지 않는 쪽은 어느 자리도 더 좋아하지 않는 쪽입니다.

## 증명

:::idea
$M \vee M'$은 시골 병원 정리의 함수 $J$가 정하는 매칭이고, (2)의 앞 절반은 그 정리의 (2)이다. 두 쪽을 바꾼 시장에 같은 것을 쓰면 $M \wedge M'$을 얻는다. 막는 쌍이 없다는 것은 자리의 짝이 $M$이나 $M'$에서의 짝이라는 것에서 나온다. (3)–(5)는 지원자마다 전순서의 큰 쪽과 작은 쪽에 관한 문장으로 바꾼다.
:::

:::hint
$(p, q)$가 $M \vee M'$을 막는다고 하고, $q$의 짝이 $M(q)$이면 $(p, q)$가 $M$을 막는다는 것을 보이십시오.
:::

:::hint
$M^{\ast}$과 $M'^{\ast}$에 (1)과 (2)의 앞 절반을 쓰면, 자리마다 더 좋은 짝을 고른 매칭이 나옵니다. 그 매칭에서 지원자 $p$의 짝이 무엇인지 보십시오.
:::

:::proof
"안정 매칭의 (n)"은 [[stable-matching|매칭 시장과 안정 매칭]]의 (n)을, "시골 병원의 (n)"은 [[rural-hospitals-theorem|시골 병원 정리]]의 (n)을 뜻한다고 하자. $p \notin A$는 어느 안정 매칭에서도 짝이 없고 $q \notin B$도 그렇다. $p \in A$에 대한 $J(p)$는 시골 병원 정리의 $J(p)$와 같다.

**$M \vee M'$에 대한 (1)과 (2).** $L = M \vee M'$으로 두자. 시골 병원의 (1)에 의해 $J : A \to Q$는 단사이고 모든 $p \in A$에서 $(p, J(p)) \in E$이므로, 안정 매칭의 (1)의 (ii)에 의해 $L$은 $E$의 매칭이고 $P^L = A$이며 $L(p) = J(p)$이다. 시골 병원의 (4)에 의해 $Q^L = B$이다.

$q \in B$이고 $p = L(q)$라 하자. $J(p) = q$이므로 시골 병원의 (2)에 의해 $M(q) \succeq_q p$이고 $M'(q) \succeq_q p$이며 $p$는 $M(q)$와 $M'(q)$ 가운데 하나이다. 따라서 $p$는 둘 가운데 $q$에게 덜 좋은 쪽이다.

$(p, q) \in E$가 $L$을 막는다고 하자. $p$는 $q$를 $L$보다 좋아하므로 $p \notin A$이거나 $q \succ_p J(p)$이다. $p \notin A$이면 $p$는 $M$과 $M'$에서 짝이 없다. $q \succ_p J(p)$이면 $J(p) \succeq_p M(p)$이고 $J(p) \succeq_p M'(p)$이므로 $q \succ_p M(p)$이고 $q \succ_p M'(p)$이다. 어느 쪽이든 $p$는 $q$를 $M$보다 좋아하고 $M'$보다도 좋아한다. 한편 $q$는 $p$를 $L$보다 좋아한다. $q \notin B$이면 $q$는 $M$에서 짝이 없으므로 $p$를 $M$보다 좋아하고, $(p, q)$가 $M$을 막는다. $q \in B$이면 $L(q)$는 $M(q)$이거나 $M'(q)$이고 $p \succ_q L(q)$이므로, $(p, q)$는 앞의 경우 $M$을, 뒤의 경우 $M'$을 막는다. 어느 것이나 $M$과 $M'$이 안정 매칭이라는 것과 어긋난다. 따라서 $L$은 안정 매칭이다.

**$M \wedge M'$에 대한 (1)과 (2).** 안정 매칭의 (4)에 의해 $M^{\ast}$과 $M'^{\ast}$은 두 쪽을 바꾼 시장의 안정 매칭이고, 짝은 $M$, $M'$에서와 같다. 바꾼 시장에서는 $B$가 짝이 있는 지원자의 집합이고 $A$가 짝이 있는 자리의 집합이다. 앞 문단을 바꾼 시장에 쓰자. $q \in B$마다 $M(q)$와 $M'(q)$ 가운데 $q$에게 더 좋은 쪽을 짝으로 하는 매칭은 바꾼 시장의 안정 매칭이다. 이것을 $L^{\ast}$로 쓸 때의 $E$의 매칭을 $L$이라 하면, 안정 매칭의 (4)에 의해 $L$은 안정 매칭이다. 그리고 $L$에서 $p \in A$의 짝은 $M(p)$와 $M'(p)$ 가운데 $p$에게 덜 좋은 쪽, 곧 $K(p)$이다. $L \in \mathcal{S}$이므로 $P^L = A$이고 $L = \{(p, K(p)) : p \in A\} = M \wedge M'$이다. $q \in B$의 짝은 $q$에게 더 좋은 쪽이다.

**(3)의 증명.** 안정 매칭의 (6)의 (i)에 의해, $p$가 $M$을 $M'$보다 좋아하지 않는 것은 정확히 $p$가 $M'$을 $M$보다 좋아하거나 둘 다에서 짝이 없거나 $M(p) = M'(p)$일 때이다. $p \notin A$이면 이것은 늘 성립하고, $p \in A$이면 $M'(p) \succeq_p M(p)$라는 말이다. 이로써 첫째 판정을 얻는다.

- 반사성은 $M(p) \succeq_p M(p)$에서 나온다.
- $M \preceq M'$이고 $M' \preceq M$이면 모든 $p \in A$에서 $M(p) = M'(p)$이고, $p \notin A$는 둘 다에서 짝이 없다. 안정 매칭의 (6)의 (ii)에 의해 $M = M'$이다.
- $M \preceq M'$이고 $M' \preceq M''$이면 모든 $p \in A$에서 $M''(p) \succeq_p M'(p) \succeq_p M(p)$이므로 $M \preceq M''$이다.

모든 $p \in A$에서 $M'(p) \succeq_p M(p)$인 것은 정확히 모든 $p \in A$에서 $J(p) = M'(p)$일 때이고, 정확히 모든 $p \in A$에서 $K(p) = M(p)$일 때이다. 안정 매칭의 (6)의 (ii)에 의해 앞의 것은 $M \vee M' = M'$, 뒤의 것은 $M \wedge M' = M$이라는 말이다.

**(4)의 증명.** (1)에 의해 두 매칭은 $\mathcal{S}$의 원소이다. (3)의 첫째 판정으로 견준다. 모든 $p \in A$에서 $J(p) \succeq_p M(p)$이고 $J(p) \succeq_p M'(p)$이므로 $M \vee M'$은 $\{M, M'\}$의 상계이다. $L \in \mathcal{S}$가 $\{M, M'\}$의 상계이면 모든 $p \in A$에서 $L(p) \succeq_p M(p)$이고 $L(p) \succeq_p M'(p)$이다. $J(p)$는 $M(p)$와 $M'(p)$ 가운데 하나이므로 $L(p) \succeq_p J(p)$이고, $M \vee M' \preceq L$이다. 따라서 $M \vee M'$은 상한이다.

같은 방법으로 $M(p) \succeq_p K(p)$이고 $M'(p) \succeq_p K(p)$이므로 $M \wedge M'$은 하계이다. $L \in \mathcal{S}$가 하계이면 $M(p) \succeq_p L(p)$이고 $M'(p) \succeq_p L(p)$이며 $K(p)$는 $M(p)$와 $M'(p)$ 가운데 하나이므로 $K(p) \succeq_p L(p)$이다. 따라서 $L \preceq M \wedge M'$이고 $M \wedge M'$은 하한이다.

**(5)의 증명.** 양변은 모두 $\mathcal{S}$의 원소이므로, 안정 매칭의 (6)의 (ii)에 의해 $p \in A$마다 양변에서의 짝이 같음을 보이면 된다. $a = M(p)$, $b = M'(p)$, $c = M''(p)$로 두고, 자리 $y$, $z \in E_p$ 가운데 $p$에게 더 좋은 쪽을 $y \sqcup z$, 덜 좋은 쪽을 $y \sqcap z$로 쓰자($y = z$이면 둘 다 $y$이다). 보일 것은
$$
\begin{aligned}
a \sqcup (b \sqcap c) &= (a \sqcup b) \sqcap (a \sqcup c) \\
a \sqcap (b \sqcup c) &= (a \sqcap b) \sqcup (a \sqcap c)
\end{aligned}
$$
이다. 두 식은 $b$와 $c$를 바꾸어도 그대로이므로 $b \succeq_p c$라 해도 된다. 그러면 $b \sqcap c = c$이고 $a \sqcup b \succeq_p a \sqcup c$이므로 첫 식의 양변은 $a \sqcup c$이다. 또 $b \sqcup c = b$이고 $a \sqcap b \succeq_p a \sqcap c$이므로 둘째 식의 양변은 $a \sqcap b$이다.

**(6)의 증명.** $M_P$와 $M_Q$는 $\mathcal{S}$의 원소이다. [[proposer-optimal-stable-matching|제안하는 쪽에 가장 좋은 안정 매칭]]의 (2)의 (i)에 의해 모든 $M \in \mathcal{S}$에서 $M \preceq M_P$이고, 그 (4)의 (i)에 의해 $M_Q \preceq M$이다.

**(7)의 증명.** $M \preceq M'$이라 하자. (3)에 의해 $M \vee M' = M'$이므로 (2)에 의해 $q \in B$마다 $M'(q)$는 $M(q)$와 $M'(q)$ 가운데 $q$에게 덜 좋은 쪽이고 $M(q) \succeq_q M'(q)$이다. 따라서 $q$는 $M'$을 $M$보다 좋아하지 않는다. $q \notin B$는 $M'$에서 짝이 없으므로 역시 그렇다.

거꾸로 어느 $q \in Q$도 $M'$을 $M$보다 좋아하지 않는다고 하자. 두 쪽을 바꾼 시장에서 이것은 $M'^{\ast} \preceq M^{\ast}$이라는 말이다. 방금 보인 것을 바꾼 시장의 $M'^{\ast}$과 $M^{\ast}$에 쓰면, 어느 $p \in P$도 $M^{\ast}$을 $M'^{\ast}$보다 좋아하지 않는다. 짝은 $M$, $M'$에서와 같으므로 $M \preceq M'$이다.
:::

## 예시와 반례

:::example[비교할 수 없는 두 안정 매칭]
목록이 다음과 같다고 합시다. 앞의 두 사람과 두 자리, 뒤의 두 사람과 두 자리가 서로 얽히지 않은 시장입니다.

| 지원자 | 목록 | 자리 | 목록 |
|---|---|---|---|
| $p_1$ | $q_1, q_2$ | $q_1$ | $p_2, p_1$ |
| $p_2$ | $q_2, q_1$ | $q_2$ | $p_1, p_2$ |
| $p_3$ | $q_3, q_4$ | $q_3$ | $p_4, p_3$ |
| $p_4$ | $q_4, q_3$ | $q_4$ | $p_3, p_4$ |

안정 매칭은 넷입니다. 앞쪽은 $p_1$과 $p_2$가 저마다 첫째 자리를 얻거나 저마다 둘째 자리를 얻고, 뒤쪽도 그렇습니다. 어느 쪽에서 한 사람이라도 짝이 없으면 그 쪽의 빈 자리와 막는 쌍을 이룹니다. 앞쪽만 첫째 자리를 얻는 매칭을 $M$, 뒤쪽만 첫째 자리를 얻는 매칭을 $M'$이라 합시다.

$$
\begin{aligned}
M = \{&(p_1, q_1), (p_2, q_2), \\
&(p_3, q_4), (p_4, q_3)\} \\
M' = \{&(p_1, q_2), (p_2, q_1), \\
&(p_3, q_3), (p_4, q_4)\}
\end{aligned}
$$

$p_1$은 $M$을, $p_3$은 $M'$을 더 좋아하므로 둘은 비교 가능하지 않습니다. $M \vee M'$은 넷 모두 첫째 자리를 얻는 매칭이고 $M_P$와 같습니다. $M \wedge M'$은 넷 모두 둘째 자리를 얻는 매칭이고 $M_Q$와 같습니다. $M \vee M'$에서 자리는 모두 목록의 둘째 지원자와 짝입니다.
:::

:::counterexample[막는 쌍이 있는 매칭 둘에서 좋은 쪽을 고르기]
$M$과 $M'$이 안정 매칭이라는 가정을 빼면 지원자마다 좋은 쪽을 고른 것이 매칭이 아닐 수 있습니다. $P = \{p_1, p_2\}$, $Q = \{q_1, q_2\}$이고 모두가 서로 받아들이며 두 지원자의 목록이 모두 $q_1, q_2$라 합시다. $M = \{(p_1, q_1), (p_2, q_2)\}$와 $M' = \{(p_1, q_2), (p_2, q_1)\}$에서 두 지원자가 고르는 좋은 쪽은 모두 $q_1$입니다. $q_1$이 두 지원자 가운데 누구를 더 좋아하든 $M$과 $M'$ 가운데 하나에는 막는 쌍이 있습니다. $q_1$이 $p_1$을 더 좋아하면 $(p_1, q_1)$이 $M'$을 막고, $p_2$를 더 좋아하면 $(p_2, q_1)$이 $M$을 막습니다.
:::

## 역사와 맥락

안정 매칭을 다룬 Peter Gammie 의 형식 증명에 붙은 해설은 안정 매칭의 격자 구조를 콘웨이가 찾은 것으로 적습니다(출처 항목 `afp-games-and-social-choice`).

## 확인 질문

:::check[안정 매칭이 정확히 셋인 시장에서 그 셋은 서로 비교 가능합니까?]
그렇습니다. 안정 매칭이 하나보다 많으므로 [[proposer-optimal-stable-matching|제안하는 쪽에 가장 좋은 안정 매칭]]의 (4)의 (ii)에 의해 $M_P \ne M_Q$입니다. 셋을 $M_P$, $M_Q$, $M$이라 하면 (6)에 의해 $M_Q \preceq M \preceq M_P$입니다. 넷이면 예시 '비교할 수 없는 두 안정 매칭'처럼 비교 가능하지 않은 둘이 있을 수 있습니다.
:::

:::check[안정 매칭 $M$과 $M'$에서 $M \vee M' = M \wedge M'$이면 $M = M'$입니까?]
그렇습니다. (4)에 의해 $M \wedge M' \preceq M \preceq M \vee M'$이고 양 끝이 같으므로 $M = M \vee M'$입니다. $M'$도 같은 까닭으로 $M \vee M'$과 같습니다.
:::
