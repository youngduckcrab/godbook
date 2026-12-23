---
title: 막는 쌍 보조정리와 정직한 신고
title_en: The Blocking Lemma and Truthful Reporting
aliases: [막는 쌍 보조정리, 목록을 바꾼 시장, 목록을 내는 게임, blocking lemma, strategy-proofness of deferred acceptance]
kind: theorem
field: game-theory
msc: ["91B68", "91A80"]
level: undergrad
summary: 매칭 시장의 어떤 매칭에서 지원자에게 가장 좋은 안정 매칭에서보다 나아진 지원자가 있으면, 나아지지 않은 지원자 하나와 어떤 자리가 그 매칭을 막는다. 여기서 지원자의 모임이 자기들의 목록을 어떻게 바꾸어도 처음 목록으로 보아 모두가 함께 나아지지는 않는다는 것이 나온다. 목록을 전략으로 하는 게임에서는 자기 목록 그대로가 우월 전략이다. 자리 쪽에서는 같은 문장이 성립하지 않는다.
requires: [stable-matching, deferred-acceptance, proposer-optimal-stable-matching, strategic-form-game, dominated-strategy, image-of-finite-set, subset-of-finite-set, well-ordering-principle]
proof: full
sources:
  - ref: afp-games-and-social-choice
    loc: "thys/Stable_Matching/Strategic.thy:21–48, 262–277, 492–625, 887–979, 983–1042"
    checked: original
    note: "계약이 있는 매칭에서 (3)과 (4)에 해당하는 정리를 형식적으로 증명한다. fp_cop_F_strategy_proof(546–560줄)가 한 사람의 경우이고, fp_cop_F_group_strategy_proof(895줄부터)가 모임의 경우이다. 출처도 모임의 모든 사람이 더 좋아지는 경우만 배제한다(582–586줄). 출처의 증명은 막는 쌍 보조정리를 거치지 않는다. 한 사람의 경우는 해트필드와 밀그럼의 정리 둘을 거치고, 모임의 경우는 받은 계약을 목록의 맨 위로 옮기는 논법을 쓴다. Corollary_2(999줄부터)는 모든 의사가 의사 쪽 최적인 배정보다 좋아하는 'individually_rational' 한 배정이 없다는 것이고, 한 자리에 한 사람이면 (2)이다. 출처는 모든 참가자에게 이런 성질을 갖는 방법이 있을 수 없다는 논의를 로스와 소토마요르의 책을 가리켜 말한다(29–30줄). 584–586줄은 한 의사가 자기 배정은 그대로 두면서 다른 의사의 배정을 바꿀 수 있다고 적고, 반례 '목록을 바꾼 사람 가운데 일부만 나아지는 경우' 의 p₄ 가 그런 사람이다."
  - ref: gangam-stable-matching-lattices
    loc: "1 Introduction, PDF 쪽 p.3; 8 Discussion, PDF 쪽 p.27"
    checked: original
    note: "p.3 은 (4)와 (5)에 해당하는 사실을 Roth, Dubins 와 Freedman 의 것으로, (3)에 해당하는 사실을 Dubins 와 Freedman 의 것으로 증명 없이 적는다. 양쪽의 모든 사람에게 정직한 목록이 우월 전략이 되는 방법이 없다는 Roth 의 결과도 적는다. p.27 은 자리 쪽(firm)의 한 사람이 목록을 바꾸어 더 좋은 짝을 얻는 상황을 말로 적고, (6)과 예시 '목록의 차례만 바꾼 자리' 가 그런 경우의 시장이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[stable-matching|매칭 시장]] 하나를 그 항목의 기호 $P$, $Q$, $E$, $E_x$, $\succ_x$, $\succeq_x$로 쓴다. $E$의 매칭, 막는 쌍, 안정 매칭, "$x$가 $M'$을 $M$보다 좋아한다"도 그 항목의 것이다. $M_P$는 [[proposer-optimal-stable-matching|지원자에게 가장 좋은 안정 매칭]]이다.

1. (막는 쌍 보조정리) $M'$이 $E$의 매칭이고, $M'$을 $M_P$보다 좋아하는 지원자 전체의 집합을 $P'$이라 하자. $P' \ne \emptyset$이면 $p \in P - P'$인 $(p, q) \in E$ 가운데 $M'$을 막는 것이 있다.
2. (모두가 나아지는 매칭은 없다) $P \ne \emptyset$이고 $M'$이 $E$의 매칭이면, $M'$을 $M_P$보다 좋아하지 않는 지원자가 있다.

**목록을 바꾼 시장.** $\hat{P} \subseteq P$라 하자. $P$와 $Q$가 처음 시장과 같고 $E'$, $E'_x$, $\succ'_x$가 다음 두 조건을 만족하는 매칭 시장을, 처음 시장에서 **$\hat{P}$가 목록을 바꾼 시장**이라 한다.

- 모든 $p \in P - \hat{P}$에서 $E'_p = E_p$이고 $\succ'_p$는 $\succ_p$와 같다.
- 모든 $q \in Q$와 모든 $y, z \in E_q \cap E'_q$에서, $y \succ'_q z$인 것은 정확히 $y \succ_q z$일 때이다.

$\hat{P}$의 원소의 목록에는 조건이 없다. $p \in \hat{P}$의 $E'_p$는 $E_p$에 없는 자리를 원소로 가져도 된다. 이 시장의 매칭 $M'$과 $p \in P$에 대하여, $p$가 **처음 목록으로 보아** $M'$을 $M_P$보다 좋아한다는 것은 정확히 $M'(p)$가 있고 $M'(p) \in E_p$이며 $p$가 처음 시장에서 $M'(p)$를 $M_P$보다 좋아할 때이다.

3. (모임이 목록을 바꿀 때) $\hat{P} \ne \emptyset$이고 $M'$이 $\hat{P}$가 목록을 바꾼 시장의 안정 매칭이라 하자. 처음 목록으로 보아 $M'$을 $M_P$보다 좋아하지 않는 $p \in \hat{P}$가 있다.
4. (한 사람이 목록을 바꿀 때) $p \in P$이고 $M'$이 $\{p\}$가 목록을 바꾼 시장의 안정 매칭이라 하자. 그 시장에서 지원자에게 가장 좋은 안정 매칭이 그 한 경우이다. $M'(p)$가 있고 $M'(p) \in E_p$이면, $M_P(p)$가 있고 $M_P(p) \succeq_p M'(p)$이다.
5. (목록을 내는 게임) $N$이 자연수이고 $P = \{p_1, \dots, p_N\}$이며 $p_1, \dots, p_N$이 서로 다르다고 하자. $i \in \{1, \dots, N\}$에 대하여 $S_i$를 $F \subseteq E_{p_i}$와 $F$ 위의 엄격한 전순서 $>$의 순서쌍 $(F, >)$ 전체의 집합이라 하자. 전략 프로필 $s$에 대하여, 모든 $i$에서 $s(i)$를 $p_i$의 받아들이는 자리의 집합과 선호로 하고 자리 $q$의 선호는 $\succ_q$를 제한한 것으로 한 매칭 시장을 $s$의 시장이라 하고, 거기서 지원자에게 가장 좋은 안정 매칭을 $M^s$로 쓴다. 사람 $i$의 이득을
   $$
   \begin{aligned}
   u_i(s) = |\{&z \in E_{p_i} : \\
   &M^s(p_i) \succeq_{p_i} z\}|
   \end{aligned}
   $$
   로 정한다. $M^s(p_i)$가 없으면 $u_i(s) = 0$으로 둔다. 이 $N$명의 [[strategic-form-game|전략형 게임]]에서 $t_i = (E_{p_i}, \succ_{p_i})$는 사람 $i$의 [[dominated-strategy|우월 전략]]이다.
6. (자리 쪽) $P = \{p_1, p_2\}$, $Q = \{q_1, q_2\}$, $E = P \times Q$이고, $p_1$의 목록이 $q_1, q_2$, $p_2$의 목록이 $q_2, q_1$, $q_1$의 목록이 $p_2, p_1$, $q_2$의 목록이 $p_1, p_2$라 하자. $M_P(q_1) = p_1$이다. $q_1$의 목록만 $p_2$ 하나로 바꾼 시장에서 지원자에게 가장 좋은 안정 매칭을 $M'$이라 하면 $M'(q_1) = p_2$이고, $p_2 \succ_{q_1} p_1$이다.
:::

:::english
One matching market is given in the notation $P$, $Q$, $E$, $E_x$, $\succ_x$, $\succeq_x$ of the entry on matching markets and stable matchings. Matchings of $E$, blocking pairs, stable matchings and the phrase "$x$ prefers $M'$ to $M$" are also those of that entry. $M_P$ is the applicant-optimal stable matching.

1. (The blocking lemma) Let $M'$ be a matching of $E$, and let $P'$ be the set of all applicants who prefer $M'$ to $M_P$. If $P' \ne \emptyset$, then among the pairs $(p, q) \in E$ with $p \in P - P'$ there is one that blocks $M'$.
2. (No matching makes everyone better off) If $P \ne \emptyset$ and $M'$ is a matching of $E$, then there is an applicant who does not prefer $M'$ to $M_P$.

**A market with changed lists.** Let $\hat{P} \subseteq P$. A matching market whose $P$ and $Q$ are the same as in the original market and whose $E'$, $E'_x$, $\succ'_x$ satisfy the following two conditions is called a **market in which $\hat{P}$ has changed its lists**, starting from the original market.

- For all $p \in P - \hat{P}$, $E'_p = E_p$ and $\succ'_p$ equals $\succ_p$.
- For all $q \in Q$ and all $y, z \in E_q \cap E'_q$, $y \succ'_q z$ exactly when $y \succ_q z$.

There is no condition on the lists of the elements of $\hat{P}$. For $p \in \hat{P}$, $E'_p$ may contain positions that are not in $E_p$. For a matching $M'$ of this market and $p \in P$, we say that $p$ prefers $M'$ to $M_P$ **according to the original list** exactly when $M'(p)$ exists, $M'(p) \in E_p$, and $p$ prefers $M'(p)$ to $M_P$ in the original market.

3. (When a group changes its lists) Let $\hat{P} \ne \emptyset$ and let $M'$ be a stable matching of a market in which $\hat{P}$ has changed its lists. Then there is $p \in \hat{P}$ who does not prefer $M'$ to $M_P$ according to the original list.
4. (When one person changes the list) Let $p \in P$ and let $M'$ be a stable matching of a market in which $\{p\}$ has changed its list. The applicant-optimal stable matching of that market is one such case. If $M'(p)$ exists and $M'(p) \in E_p$, then $M_P(p)$ exists and $M_P(p) \succeq_p M'(p)$.
5. (The game of submitting lists) Let $N$ be a natural number and $P = \{p_1, \dots, p_N\}$ with $p_1, \dots, p_N$ distinct. For $i \in \{1, \dots, N\}$, let $S_i$ be the set of all ordered pairs $(F, >)$ of a set $F \subseteq E_{p_i}$ and a strict total order $>$ on $F$. For a strategy profile $s$, the market of $s$ is the matching market in which, for every $i$, $s(i)$ is the set of acceptable positions and the preference of $p_i$, and the preference of a position $q$ is the restriction of $\succ_q$. Write $M^s$ for its applicant-optimal stable matching. Define the payoff of player $i$ by
   $$
   \begin{aligned}
   u_i(s) = |\{&z \in E_{p_i} : \\
   &M^s(p_i) \succeq_{p_i} z\}|
   \end{aligned}
   $$
   and put $u_i(s) = 0$ if $M^s(p_i)$ does not exist. In this $N$-person strategic form game, $t_i = (E_{p_i}, \succ_{p_i})$ is a dominant strategy of player $i$.
6. (The side of the positions) Let $P = \{p_1, p_2\}$, $Q = \{q_1, q_2\}$, $E = P \times Q$, and let the list of $p_1$ be $q_1, q_2$, that of $p_2$ be $q_2, q_1$, that of $q_1$ be $p_2, p_1$, and that of $q_2$ be $p_1, p_2$. Then $M_P(q_1) = p_1$. Let $M'$ be the applicant-optimal stable matching of the market in which only the list of $q_1$ is changed, to $p_2$ alone. Then $M'(q_1) = p_2$, and $p_2 \succ_{q_1} p_1$.
:::

## 직관

$M_P$는 안정 매칭 가운데 모든 지원자에게 가장 좋은 것입니다. 안정 매칭이 아닌 것까지 허락하면 몇몇 지원자에게 더 좋은 매칭은 있을 수 있습니다. 보조정리는 그 대가를 말합니다. 나아진 지원자가 있으면 막는 쌍이 반드시 생기고, 그 쌍은 나아지지 않은 지원자에게서 찾을 수 있습니다.

이 "나아지지 않은 지원자에게서"가 뒤의 결론을 줍니다. 몇 사람이 목록을 바꾸어 냈다고 합시다. 바뀐 시장에서 얻은 안정 매칭이 그들 모두에게 처음 목록으로 보아 더 좋다면, 보조정리에 의해 그 매칭을 막는 쌍이 있고 그 쌍의 지원자는 목록을 바꾸지 않은 사람입니다. 그 사람과 자리는 바뀐 시장에서도 똑같이 서로를 더 좋아하므로 그 매칭은 바뀐 시장에서도 안정 매칭이 아닙니다. 막는 쌍이 목록을 바꾼 사람에게서만 나온다면 이 논법은 쓸 수 없습니다.

(5)는 (4)를 전략형 게임의 말로 옮긴 것입니다. 다른 사람들이 어떤 목록을 내든 자기의 처음 목록이 최적 대응이라는 수학 명제이고, 게임은 진술에서 정한 것입니다. (6)은 두 쪽이 다르다는 것을 보입니다. 지원자 쪽에서 돌린 거절 과정의 결과를 쓸 때, 자리는 목록을 줄여서 처음 목록으로 보아 더 좋은 짝을 얻는 일이 있습니다. 한 지원자를 더 거절하면 그 거절이 다른 거절을 낳고, 그 끝에 더 좋아하는 지원자가 올 수 있기 때문입니다.

보조정리의 증명은 거절 과정을 거꾸로 읽습니다. 나아진 지원자들이 저마다 얻은 새 자리는 거절 과정에서 그 사람을 거절한 자리입니다. 나아진 지원자가 거절되는 마지막 단계를 찾으면, 그 뒤에 밀려날 다른 지원자가 드러납니다. 증명에서는 쌍을 하나씩 거절하는 과정을 골라 씁니다. $M_P$는 거절의 차례와 무관하므로 그렇게 해도 잃는 것이 없습니다. 한 단계에서 여러 쌍을 거절하는 과정에서도 같은 논법을 할 수 있지만, 그때는 한 단계에서 거절된 쌍들끼리의 관계를 더 따져야 합니다. 확인 질문에서 이것을 다룹니다.

## 증명

:::idea
$M = M_P$로 둔다. 나아진 지원자의 새 자리 가운데 $M$에서 나아진 지원자의 짝이 아니던 자리 $q$가 있으면, $M$이 안정 매칭이므로 $M(q)$가 새 짝보다 좋고 $(M(q), q)$가 $M'$을 막는다. 그런 자리가 없으면 나아진 지원자들은 자기들끼리 자리를 바꾼 것이다. 이때는 $M$을 주는 거절 과정에서 나아진 지원자가 거절되는 가장 큰 단계를 본다. 그 지원자가 끝에 얻을 자리를 그때 가리키고 있던 다른 지원자가 막는 쌍을 준다.
:::

:::hint
$M'(P')$과 $M(P')$을 견주어, $M'(P')$이 $M(P')$에 포함되지 않는 경우를 먼저 보십시오. 이 경우에는 거절 과정이 필요하지 않습니다.
:::

:::hint
$M'(P') \subseteq M(P')$이면 개수를 세어 두 집합이 같음을 보이십시오. 그리고 $P'$의 원소가 거절되는 가장 큰 단계 $k$에서 거절된 지원자를 $p_1$이라 하고, $q = M(p_1)$을 $k$번째 단계 앞에서 가리키고 있던 지원자를 찾으십시오.
:::

:::hint
(3)은 $M'$이 처음 시장의 매칭이라고 가정하고 (1)을 쓰면 됩니다. 그 가정이 성립하는지부터 확인하십시오.
:::

:::proof
"안정 매칭의 (n)"은 [[stable-matching|매칭 시장과 안정 매칭]]의 (n)을, "거절의 (n)"은 [[deferred-acceptance|게일–섀플리 정리]]의 (n)을 뜻한다고 하고, $\operatorname{fav}_R(p)$, 거절 과정, 하나씩 거절하는 과정은 뒤의 항목의 것이라 하자.

**(1)의 증명.** $M = M_P$로 쓴다. $p \in P'$이면 $M'(p)$가 있고 $p$는 $M'(p)$를 $M$보다 좋아한다. 먼저 다음을 보인다.

(♠) $p \in P - P'$, $(p, q) \in E$이고 $p$가 $q$를 $M$보다 좋아하면, $p$는 $q$를 $M'$보다도 좋아한다.

$M'(p)$가 없으면 정의에 의해 성립한다. $M'(p)$가 있다고 하자. $p \notin P'$이므로 $p$는 $M'(p)$를 $M$보다 좋아하지 않는다. 곧 $M(p)$가 있고 $M(p) \succeq_p M'(p)$이다. 가정에 의해 $q \succ_p M(p)$이므로 $q \succ_p M'(p)$이다.

$P'$의 원소의 $M'$에서의 짝 전체의 집합을 $T'$, $M$에서 짝이 있는 $P'$의 원소의 $M$에서의 짝 전체의 집합을 $T$라 하자.

*경우 1. $T'$이 $T$에 포함되지 않을 때.* $q \in T'$이고 $q \notin T$인 $q$를 잡고 $p' = M'(q)$라 하자. $p' \in P'$이다. $p'$은 $q$를 $M$보다 좋아하므로 $M(p')$이 있어도 $q$가 아니고, $(p', q) \in E$는 $M$의 원소가 아니다. $M$이 안정 매칭이므로 $(p', q)$는 $M$을 막지 않는다. 안정 매칭의 (5)의 (ii)의 (가)는 성립하지 않으므로 (나)가 성립한다. 곧 $p = M(q)$가 있고 $p \succ_q p'$이다. $q \notin T$이므로 $p \notin P'$이다.

$p \notin P'$이므로 $M'(p)$가 있으면 $q = M(p) \succeq_p M'(p)$이다. $M'(q) = p' \ne p$이므로 $M'(p) \ne q$이고 $q \succ_p M'(p)$이다. $M'(p)$가 없는 경우를 합하면 $p$는 $q$를 $M'$보다 좋아한다. 또 $p \succ_q p' = M'(q)$이므로 $q$는 $p$를 $M'$보다 좋아한다. 따라서 $(p, q)$가 $M'$을 막는다.

*경우 2. $T' \subseteq T$일 때.* $p$에 $M'(p)$를 대응시키는 함수는 $P'$ 위에서 단사이므로 [[image-of-finite-set|유한집합의 상]]의 2에 의해 $|T'| = |P'|$이다. $M$에서 짝이 있는 $P'$의 원소 전체의 집합을 $P''$이라 하면 같은 까닭으로 $|T| = |P''|$이다. [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해
$$
|P'| = |T'| \le |T| = |P''| \le |P'|
$$
이므로 모두 같고, 같은 항목의 2에 의해 $T' = T$이고 $P'' = P'$이다. 곧 $P'$의 모든 원소가 $M$에서 짝이 있고, $P'$의 원소의 $M$에서의 짝은 모두 어떤 $P'$의 원소의 $M'$에서의 짝이다.

거절의 (1)의 (iii)에 의해 하나씩 거절하는 과정으로서 끝난 $R_0, \dots, R_n$이 있다. $1 \le k \le n$에서 $R_k = R_{k-1} \cup \{(p_k, q_k)\}$이고 $(p_k, q_k)$가 $R_{k-1}$에서 거절할 수 있는 쌍이라 하자. $\operatorname{fav}_{R_{k-1}}(p_k) = q_k$이므로 $(p_k, q_k) \notin R_{k-1}$이다. [[proposer-optimal-stable-matching|제안하는 쪽에 가장 좋은 안정 매칭]]의 (2)에 의해 이 과정이 주는 매칭은 $M$이다. 거절의 (3)에 의해 $M(p)$는 $\operatorname{fav}_{R_n}(p)$이고 한쪽이 없으면 다른 쪽도 없다. 여기에 거절의 (2)의 (ii)를 쓰면 다음을 얻는다.

(♣) $(p, q) \in E$일 때, $(p, q) \in R_n$인 것은 정확히 $p$가 $q$를 $M$보다 좋아할 때이다.

$P'$의 원소가 거절되는 단계의 집합 $\{k : 1 \le k \le n,\ p_k \in P'\}$은 공집합이 아니다. $P' \ne \emptyset$이고, $p \in P'$이면 (♣)에 의해 $(p, M'(p)) \in R_n$이며, $R_0 = \emptyset$이므로 $R_n$의 원소는 모두 어떤 $(p_k, q_k)$이기 때문이다. 이 집합은 $n$을 상계로 가지므로 [[well-ordering-principle|정렬 원리]]의 4에 의해 최대 원소 $k$가 있다. 이제부터 $k$는 이 수이다.

$q = M(p_k)$라 하자. $q \in T$이다. $l > k$이면 $p_l \notin P'$이고, 특히 $p_l \ne p_k$이다. 그래서 $(p_k, z) \in R_n$인 자리 $z$와 $(p_k, z) \in R_k$인 자리 $z$는 같고, $\operatorname{fav}_{R_k}(p_k) = \operatorname{fav}_{R_n}(p_k) = q$이다. $(p_k, q_k) \in R_k$이고 $(p_k, q) \notin R_k$이므로 $q \ne q_k$이다.

$T = T'$이므로 $M'(p_0) = q$인 $p_0 \in P'$이 있다. 위에서 본 것처럼 $(p_0, q) \in R_n$이고, $(p_0, q) = (p_l, q_l)$인 $l$이 있다. $p_0 \in P'$이므로 $l \le k$이고, $q_l = q \ne q_k$이므로 $l \ne k$이다. 따라서 $(p_0, q) \in R_{k-1}$이다. 거절의 (2)의 (i)을 $R_{k-1}$에 쓰면
$$
\operatorname{fav}_{R_{k-1}}(p) = q, \qquad p \succ_q p_0
$$
인 $p \in P$가 있다. $\operatorname{fav}_{R_{k-1}}(p_k) = q_k \ne q$이므로 $p \ne p_k$이다. $R_k$는 $R_{k-1}$에 $(p_k, q_k)$ 하나를 더한 것이므로 $\operatorname{fav}_{R_k}(p) = q$이고 $(p, q) \notin R_k$이다.

$(p, q) \in R_n$임을 보이자. 그렇지 않다면 $R_k \subseteq R_n$이므로, $p$의 남은 자리의 집합은 $R_k$에서보다 커지지 않으면서 $R_k$에서 $p$에게 가장 좋던 원소 $q$를 여전히 갖는다. 그러면 $\operatorname{fav}_{R_n}(p) = q$이고 $M(p) = q = M(p_k)$이다. $M$은 매칭이고 $p \ne p_k$이므로 이것은 모순이다. 따라서 $(p, q) \in R_n$이고 $(p, q) \notin R_k$이므로, $l > k$인 어떤 $l$에서 $(p, q) = (p_l, q_l)$이다. $k$를 잡은 방법에 의해 $p \notin P'$이다.

(♣)에 의해 $p$는 $q$를 $M$보다 좋아하고, (♠)에 의해 $q$를 $M'$보다도 좋아한다. 또 $p \succ_q p_0 = M'(q)$이므로 $q$는 $p$를 $M'$보다 좋아한다. 따라서 $(p, q)$가 $M'$을 막고 $p \in P - P'$이다.

$P' \ne \emptyset$이면 두 경우 가운데 하나이므로 (1)을 얻는다. $P' = \emptyset$이면 $M'$을 막는 쌍이 없을 수 있다. $M' = M_P$가 그 예이다.

**(2)의 증명.** 모든 지원자가 $M'$을 $M_P$보다 좋아한다고 하자. (1)의 $P'$은 $P$이고 공집합이 아니므로 (1)에 의해 $P - P' = \emptyset$의 원소가 있게 되어 모순이다.

**(3)의 증명.** 모든 $p \in \hat{P}$가 처음 목록으로 보아 $M'$을 $M_P$보다 좋아한다고 하자. $p \in \hat{P}$이면 $M'(p) \in E_p$이고, $p \in P - \hat{P}$이면서 $M'(p)$가 있으면 $M'(p) \in E'_p = E_p$이다. 따라서 $M' \subseteq E$이고, $M'$은 처음 시장의 $E$의 매칭이다. 처음 시장에서 $M'$을 $M_P$보다 좋아하는 지원자 전체의 집합을 $P'$이라 하면 $\hat{P} \subseteq P'$이고 $P' \ne \emptyset$이다. (1)에 의해 처음 시장에서 $M'$을 막는 $(p, q) \in E$로서 $p \in P - P'$인 것이 있다.

이 $(p, q)$가 바꾼 시장에서도 $M'$을 막는다는 것을 보이자. $p \notin \hat{P}$이므로 $q \in E_p = E'_p$이고 $(p, q) \in E'$이다. $p$의 선호는 두 시장에서 같으므로 $p$는 바꾼 시장에서도 $q$를 $M'$보다 좋아한다. $M'(q)$가 없으면 $q$는 바꾼 시장에서도 $p$를 $M'$보다 좋아한다. $M'(q)$가 있으면 $p \succ_q M'(q)$이다. $p$와 $M'(q)$는 모두 $E_q \cap E'_q$의 원소이므로 $p \succ'_q M'(q)$이다. 따라서 $(p, q)$는 바꾼 시장에서 $M'$을 막는다. 이것은 $M'$이 그 시장의 안정 매칭이라는 것과 어긋난다.

**(4)의 증명.** (3)을 $\hat{P} = \{p\}$에 쓰면 $p$는 처음 목록으로 보아 $M'$을 $M_P$보다 좋아하지 않는다. $M'(p)$가 있고 $M'(p) \in E_p$이면 이것은 $p$가 처음 시장에서 $M'(p)$를 $M_P$보다 좋아하지 않는다는 말이고, $M_P(p)$가 있고 $M_P(p) \succeq_p M'(p)$라는 말이다.

**(5)의 증명.** $i$를 하나 잡고, $c \in S_i$이고 $r$가 사람 $i$를 뺀 사람들의 전략을 정한 $S_{-i}$의 원소라 하자. $s = (t_i, r)$, $s' = (c, r)$로 두고 $u_i(s') \le u_i(s)$를 보이면 된다. $s$의 시장을 처음 시장으로 보면, $s'$의 시장은 $\{p_i\}$가 목록을 바꾼 시장이다. $j \ne i$이면 $p_j$의 목록은 두 시장에서 같고, 두 시장에서 자리 $q$의 선호는 모두 $\succ_q$를 제한한 것이기 때문이다. $s$의 시장에서 $p_i$의 받아들이는 자리의 집합은 $E_{p_i}$이고 선호는 $\succ_{p_i}$이다.

$M^{s'}(p_i)$가 없으면 $u_i(s') = 0 \le u_i(s)$이다. $M^{s'}(p_i)$가 있으면 $c$의 첫째 성분의 원소이므로 $E_{p_i}$의 원소이다. (4)에 의해 $M^s(p_i)$가 있고 $M^s(p_i) \succeq_{p_i} M^{s'}(p_i)$이다. $M^{s'}(p_i) \succeq_{p_i} z$이면 $M^s(p_i) \succeq_{p_i} z$이므로
$$
\begin{aligned}
&\{z \in E_{p_i} : M^{s'}(p_i) \succeq_{p_i} z\} \\
&\quad \subseteq \{z \in E_{p_i} : M^s(p_i) \succeq_{p_i} z\}
\end{aligned}
$$
이고, 유한집합의 부분집합의 1에 의해 $u_i(s') \le u_i(s)$이다.

**(6)의 증명.** 처음 시장에서 두 지원자의 목록의 첫째 자리가 $q_1$, $q_2$로 서로 다르다. 그래서 $R_0 = \emptyset$에서 거절할 수 있는 쌍이 없고, 거절의 (3)에 의해 $M_P = \{(p_1, q_1), (p_2, q_2)\}$이다. $q_1$의 목록을 $p_2$ 하나로 바꾸면 $(p_1, q_1)$이 $E$에서 빠지므로 $p_1$의 목록은 $q_2$ 하나이고, 나머지 목록은 그대로이다. $\emptyset$에서 $p_1$과 $p_2$의 남은 첫째 자리는 모두 $q_2$이고 $q_2$는 $p_1$을 $p_2$보다 좋아하므로 $(p_2, q_2)$를 거절할 수 있다. 그 뒤 $p_2$의 남은 첫째 자리는 $q_1$이고, 두 지원자가 서로 다른 자리를 가리키므로 과정이 끝난다. 따라서 $M' = \{(p_1, q_2), (p_2, q_1)\}$이고 $M'(q_1) = p_2$이다.
:::

## 예시와 반례

:::example[세 지원자가 자리를 돌려 바꾼 매칭과 막는 쌍]
목록이 다음과 같다고 합시다.

| 지원자 | 목록 | 자리 | 목록 |
|---|---|---|---|
| $p_1$ | $q_1, q_2$ | $q_1$ | $p_3, p_4, p_1$ |
| $p_2$ | $q_2, q_3$ | $q_2$ | $p_1, p_2$ |
| $p_3$ | $q_3, q_1$ | $q_3$ | $p_2, p_3$ |
| $p_4$ | $q_1, q_4$ | $q_4$ | $p_4$ |

거절은 $(p_1, q_1)$, $(p_2, q_2)$, $(p_3, q_3)$, $(p_4, q_1)$의 차례로 하나씩 일어나고
$$
\begin{aligned}
M_P = \{&(p_1, q_2), (p_2, q_3), \\
&(p_3, q_1), (p_4, q_4)\}
\end{aligned}
$$
입니다. $M' = \{(p_1, q_1), (p_2, q_2), (p_3, q_3), (p_4, q_4)\}$에서는 $p_1$, $p_2$, $p_3$이 목록의 첫째 자리를 얻으므로 $P' = \{p_1, p_2, p_3\}$입니다. 셋이 $M_P$에서의 자리 $q_1$, $q_2$, $q_3$을 서로 바꾼 것이므로 증명의 경우 2입니다. $P'$의 원소가 거절되는 가장 큰 단계는 셋째 단계이고, 거절된 $p_3$이 끝에 얻는 자리는 $q_1$입니다. 그때 $q_1$을 가리키던 지원자는 $p_4$입니다. $p_4$는 $q_1$을 $M'(p_4) = q_4$보다, $q_1$은 $p_4$를 $M'(q_1) = p_1$보다 좋아하므로 $(p_4, q_1)$이 $M'$을 막습니다. $p_4$는 $P'$의 원소가 아닙니다.
:::

:::example[목록의 차례만 바꾼 자리]
(6)의 자리는 목록에서 한 사람을 뺐습니다. 빼지 않고 차례만 바꾸어도 같은 일이 생길 수 있습니다. 모두가 서로 받아들이고 목록이 다음과 같다고 합시다.

| 지원자 | 목록 | 자리 | 목록 |
|---|---|---|---|
| $p_1$ | $q_2, q_1, q_3$ | $q_1$ | $p_1, p_2, p_3$ |
| $p_2$ | $q_1, q_2, q_3$ | $q_2$ | $p_2, p_1, p_3$ |
| $p_3$ | $q_1, q_3, q_2$ | $q_3$ | $p_1, p_3, p_2$ |

$q_1$이 $p_3$을 거절하면 과정이 끝나고 $M_P(q_1) = p_2$입니다. $q_1$의 목록만 $p_1, p_3, p_2$로 바꾸면 $q_1$은 $p_2$를 거절합니다. $p_2$가 $q_2$를 가리키자 $q_2$가 $p_1$을 거절하고, $p_1$이 $q_1$을 가리키자 $q_1$이 $p_3$을 거절합니다. $p_3$은 $q_3$을 가리키고 과정이 끝납니다. 바꾼 시장에서 $q_1$의 짝은 $p_1$이고, 처음 목록에서 $q_1$은 $p_1$을 $p_2$보다 좋아합니다.
:::

:::counterexample[목록을 바꾼 사람 가운데 일부만 나아지는 경우]
(3)은 $\hat{P}$의 모든 원소가 함께 나아지지 않는다는 말이고, 일부가 나아지는 것까지 막지는 않습니다. 앞의 예시 '세 지원자가 자리를 돌려 바꾼 매칭과 막는 쌍'의 시장에서 $p_4$가 목록을 $q_4$ 하나로 바꾸면, 네 지원자의 목록의 첫째 자리가 서로 다르므로 지원자에게 가장 좋은 안정 매칭은 $M'$입니다. $\hat{P} = \{p_3, p_4\}$로 보고 $p_3$의 목록은 그대로 두었다고 하면, $p_3$은 처음 목록으로 보아 $M'$을 $M_P$보다 좋아합니다. $p_4$의 짝은 두 매칭에서 모두 $q_4$이므로 $p_4$는 나아지지 않습니다.
:::

## 확인 질문

:::check[여러 쌍을 한꺼번에 거절하는 단계가 있는 과정에서 증명의 경우 2를 하려면 무엇이 달라집니까?]
$P'$의 원소가 거절되는 가장 큰 단계 $k$에서 거절된 $P'$의 원소 하나를 $p_1$, 그 자리를 $q_1$, $q = M(p_1)$, $M'(q) = p_0$이라 합시다. $(p_0, q)$가 $R_{k-1}$에 있지 않고 바로 $k$번째 단계에서 $p_1$과 함께 거절될 수 있습니다. 또 $R_{k-1}$에서 $q$를 가리키던 지원자가 같은 단계에서 거절될 수도 있습니다. 그래서 $R_{k-1}$에서 남은 첫째 자리가 $q$인 지원자 가운데 $q$에게 가장 좋은 이를 $p$로 잡습니다. 이런 $p$는 $k$번째 단계에서 거절되지 않습니다. $(p_0, q)$가 $R_{k-1}$에 있으면 [[deferred-acceptance|게일–섀플리 정리]]의 (2)의 (i)에 의해, $k$번째 단계에서 거절되면 거절할 수 있는 쌍의 정의에 의해, $q$를 가리키면서 $q$에게 $p_0$보다 좋은 지원자가 있으므로 $p \succ_q p_0$입니다. $R_{k-1}$에서 $p_1$의 남은 첫째 자리는 $q_1 \ne q$이므로 $p \ne p_1$입니다. 나머지는 그대로입니다. 지원자에게 가장 좋은 안정 매칭은 차례와 무관하므로 증명은 하나씩 거절하는 과정으로 충분합니다.
:::

:::check[(4)에서 $M'(p) \notin E_p$인 일이 있습니까?]
있습니다. $E_p$에 없는 자리를 목록에 적으면 그 자리와 짝이 될 수 있습니다. $P = \{p\}$, $Q = \{q\}$, $E = \emptyset$이고 바꾼 시장에서 $E' = \{(p, q)\}$이면 $M' = \{(p, q)\}$이고 $M'(p) = q \notin E_p$입니다. $q$는 $p$의 처음 목록에 없는 자리이므로 처음 목록으로 견줄 수 없고, (4)는 이런 경우에 아무것도 말하지 않습니다. (5)에서는 $E_{p_i}$의 자리만 목록에 적으므로 이런 일이 없습니다.
:::
