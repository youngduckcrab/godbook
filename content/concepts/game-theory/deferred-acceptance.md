---
title: 게일–섀플리 정리
title_en: The Gale–Shapley Theorem
aliases: [게일–섀플리 알고리즘, 지연 수락 알고리즘, 거절 과정, 안정 매칭의 존재, Gale–Shapley theorem, Gale–Shapley algorithm, deferred acceptance, existence of stable matchings]
kind: theorem
field: game-theory
msc: ["91B68"]
level: undergrad
summary: 지원자마다 아직 거절되지 않은 가장 좋은 자리를 가리키게 하고, 같은 자리를 가리키는 더 나은 지원자가 있는 쌍을 거절해 가는 과정은 유한 번 만에 끝난다. 끝났을 때 저마다 가리키는 자리가 안정 매칭을 이루므로, 모든 매칭 시장에 안정 매칭이 있다.
requires: [stable-matching, subset-of-finite-set, prime-number, mathematical-induction, well-ordering-principle]
proof: full
sources:
  - ref: knight-game-theory-course
    loc: "Chapter 15 - Matching games, The Gale-Shapley Algorithm, Content/Chapter_15_Matching_games.md:82–138"
    checked: original
    note: "출처의 알고리즘(86–92줄)은 짝이 없는 지원자를 한 사람씩 골라 목록의 첫째 자리에 제안하게 한다. 이 항목은 모든 지원자가 남은 첫째 자리를 늘 가리키게 하고 거절만 단계로 센다. 출처에서 짝을 잃은 지원자는 그 자리를 목록의 첫째에 둔 채 짝이 없는 상태로 돌아가고, 다시 골라질 때 거절되어 그 자리를 지운다(126–132줄). 출처는 알고리즘이 안정 매칭을 준다고 말하고 끝난다는 것과 안정 매칭이라는 것의 증명은 적지 않는다. 출처는 한 시장에서 고르는 차례를 바꾸어 알고리즘을 두 번 돌린다. 예시 '지원자 넷과 자리 셋에서의 거절 과정' 은 다른 시장에서 쌍을 한꺼번에 거절하며 돌린 것이다."
  - ref: afp-games-and-social-choice
    loc: "thys/Gale_Shapley/Gale_Shapley1.thy:297–307, 365–460; thys/Stable_Matching/Sotomayor.thy:320–394, 567–570"
    checked: original
    note: "Gale_Shapley1.thy 의 pref_match(303–304줄)는 '지금의 짝보다 좋아하는 자리는 그 자리가 더 좋아하는 지원자와 짝이 되어 있다' 는 불변량이고, (2)의 (i)과 (ii)를 합친 것이 같은 구실을 한다. pref_match_stable(365–368줄)이 그것에서 안정 매칭을 얻는다. 출처는 크기가 같고 모두가 서로 받아들이는 경우이다. Sotomayor.thy 의 stable_ex(392–394줄)는 알고리즘 없이, 막는 쌍에 드는 자리에 모두 짝이 없는 매칭 가운데 지원자 쪽에서 더 나아질 수 없는 것을 잡아 존재를 보이는 다른 증명이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "The Stable Matching Theorem, source/s_kitchensink_stable-match.ptx:19–23"
    checked: original
    note: "크기가 같고 모두가 서로 받아들이는 경우에 모든 사람이 동시에 움직이는 거절 과정을 말로 적고, 끝이 안정 매칭이라는 것을 증명한다. 증명의 뼈대는 (3)과 같다. 매칭을 막는 쌍이 있으면 그 쌍은 거절된 적이 있고, 거절한 쪽의 처지는 그 뒤로 나아지기만 한다. 뒤의 사실을 이 항목은 (2)의 (i)과 (iii)으로 진술해 증명한다. 한 번 사려는 사람이 생긴 판매자의 처지는 나아지기만 한다는 말(22줄)이 첫째 확인 질문의 답과 같은 내용이다."
  - ref: knight-game-theory-class-site
    loc: "Matching Games: worked solutions, Question 1 (b), Question 2 (a), (b), Question 3 (b), src/solutions/matching-games.md:32–45, 84–119, 174–195"
    checked: original
    note: "짝이 없는 지원자를 한 사람씩 고르는 알고리즘을 적고 세 명씩의 시장에서 돌린다. Question 2 (b)의 시장은 목록의 첫째가 서로 달라 거절이 한 번도 없고, 둘째 확인 질문의 경우이다. Question 3 (b)는 한 병원이 두 사람씩 받는 시장에서 돌린다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[stable-matching|매칭 시장]] 하나를 그 항목의 기호 $P$, $Q$, $E$, $E_x$, $\succ_x$, $\succeq_x$로 쓴다. $E$의 매칭, $M(x)$, 막는 쌍, 안정 매칭, 가장 좋은 원소도 그 항목의 것이다.

**남은 첫째 자리.** $R \subseteq E$라 하자. $p \in P$에 대하여 $\{q \in E_p : (p, q) \notin R\}$이 공집합이 아니면, 이 집합에서 $p$에게 가장 좋은 원소를 $R$에서 $p$의 **남은 첫째 자리**라 하고 $\operatorname{fav}_R(p)$로 쓴다. 공집합이면 $\operatorname{fav}_R(p)$를 정하지 않는다. $(p, q) \in R$을 "$q$가 $p$를 거절했다"고 읽는다.

**거절 과정.** $R \subseteq E$일 때, $(p, q) \in E$가 $R$에서 **거절할 수 있는 쌍**인 것은 정확히 $\operatorname{fav}_R(p) = q$이고, $\operatorname{fav}_R(p') = q$이며 $p' \succ_q p$인 $p' \in P$가 있을 때이다. 정수 $n \ge 0$과 $E$의 부분집합의 열 $R_0, R_1, \dots, R_n$이 **길이 $n$인 거절 과정**인 것은 정확히 다음 두 조건이 성립할 때이다.

- $R_0 = \emptyset$이다.
- $1 \le k \le n$인 모든 정수 $k$에 대하여 $R_k = R_{k-1} \cup D_k$이고 $D_k \ne \emptyset$이며 $D_k$의 모든 원소가 $R_{k-1}$에서 거절할 수 있는 쌍인 집합 $D_k \subseteq E$가 있다.

$R_n$에서 거절할 수 있는 쌍이 없으면 이 거절 과정이 **끝났다**고 하고, $R_n$을 그 **끝 거절 집합**이라 한다. 모든 $k$에서 $D_k$를 원소가 하나인 집합으로 잡을 수 있으면 **하나씩 거절하는 과정**이라 한다.

다음이 성립한다. (2)와 (3)에서 $R_0, \dots, R_n$은 거절 과정이다.

1. (유한 번 만에 끝난다)
   - (i) 거절 과정의 길이는 $|E|$ 이하이다.
   - (ii) 모든 거절 과정 $R_0, \dots, R_n$에 대하여, 처음 $n + 1$개의 집합이 이것과 같은 끝난 거절 과정이 있다.
   - (iii) 하나씩 거절하는 과정으로서 끝난 것이 있다.
2. (거절된 쌍) $0 \le k \le n$이고 $R = R_k$라 하자.
   - (i) $(p, q) \in R$이면 $\operatorname{fav}_R(p') = q$이고 $p' \succ_q p$인 $p' \in P$가 있다.
   - (ii) $p \in P$이고 $q \in E_p$일 때, $(p, q) \in R$인 것은 정확히 $\operatorname{fav}_R(p)$가 없거나 $q \succ_p \operatorname{fav}_R(p)$일 때이다.
   - (iii) $k \le l \le n$이고 $\operatorname{fav}_{R_k}(p) = q$이면, $\operatorname{fav}_{R_l}(p') = q$이고 $p' \succeq_q p$인 $p' \in P$가 있다.
3. (끝에서 안정 매칭을 얻는다) 거절 과정 $R_0, \dots, R_n$이 끝났고 $R = R_n$이라 하자. $\operatorname{fav}_R(p)$가 있는 $p \in P$에 대한 $(p, \operatorname{fav}_R(p))$ 전체의 집합 $M$은 안정 매칭이다. $\operatorname{fav}_R(p)$가 있으면 $M(p) = \operatorname{fav}_R(p)$이고, 없으면 $p$는 $M$에서 짝이 없다. 이 $M$을 그 과정이 **주는 매칭**이라 한다.
4. (게일–섀플리 정리) 모든 매칭 시장에 안정 매칭이 있다.
:::

:::english
One matching market is given in the notation $P$, $Q$, $E$, $E_x$, $\succ_x$, $\succeq_x$ of the entry on matching markets and stable matchings. Matchings of $E$, $M(x)$, blocking pairs, stable matchings, and best elements are also those of that entry.

**First remaining positions.** Let $R \subseteq E$. For $p \in P$, if $\{q \in E_p : (p, q) \notin R\}$ is not empty, then the best element of this set for $p$ is called the **first remaining position** of $p$ in $R$ and is written $\operatorname{fav}_R(p)$. If the set is empty, we do not define $\operatorname{fav}_R(p)$. We read $(p, q) \in R$ as "$q$ has rejected $p$".

**Rejection processes.** For $R \subseteq E$, a pair $(p, q) \in E$ is **rejectable** in $R$ exactly when $\operatorname{fav}_R(p) = q$ and there is $p' \in P$ with $\operatorname{fav}_R(p') = q$ and $p' \succ_q p$. An integer $n \ge 0$ and a sequence $R_0, R_1, \dots, R_n$ of subsets of $E$ form a **rejection process of length $n$** exactly when the following two conditions hold.

- $R_0 = \emptyset$.
- For every integer $k$ with $1 \le k \le n$ there is a set $D_k \subseteq E$ with $R_k = R_{k-1} \cup D_k$ and $D_k \ne \emptyset$ such that every element of $D_k$ is rejectable in $R_{k-1}$.

If no pair is rejectable in $R_n$, we say that this rejection process is **finished** and call $R_n$ its **final rejection set**. If every $D_k$ can be taken to be a set with one element, the process is called a **one-at-a-time rejection process**.

The following hold. In (2) and (3), $R_0, \dots, R_n$ is a rejection process.

1. (The process ends after finitely many steps)
   - (i) The length of a rejection process is at most $|E|$.
   - (ii) For every rejection process $R_0, \dots, R_n$ there is a finished rejection process whose first $n + 1$ sets are the same as these.
   - (iii) There is a finished one-at-a-time rejection process.
2. (Rejected pairs) Let $0 \le k \le n$ and $R = R_k$.
   - (i) If $(p, q) \in R$, then there is $p' \in P$ with $\operatorname{fav}_R(p') = q$ and $p' \succ_q p$.
   - (ii) For $p \in P$ and $q \in E_p$, we have $(p, q) \in R$ exactly when $\operatorname{fav}_R(p)$ does not exist or $q \succ_p \operatorname{fav}_R(p)$.
   - (iii) If $k \le l \le n$ and $\operatorname{fav}_{R_k}(p) = q$, then there is $p' \in P$ with $\operatorname{fav}_{R_l}(p') = q$ and $p' \succeq_q p$.
3. (The end gives a stable matching) Let the rejection process $R_0, \dots, R_n$ be finished and let $R = R_n$. The set $M$ of all $(p, \operatorname{fav}_R(p))$ for those $p \in P$ for which $\operatorname{fav}_R(p)$ exists is a stable matching. If $\operatorname{fav}_R(p)$ exists, then $M(p) = \operatorname{fav}_R(p)$, and otherwise $p$ is not matched in $M$. We call $M$ the matching **given by** the process.
4. (The Gale–Shapley theorem) Every matching market has a stable matching.
:::

## 직관

지원자마다 목록에서 아직 지워지지 않은 첫째 자리를 가리키게 합니다. 한 자리를 여러 지원자가 가리키면, 그 자리는 가리키는 사람 가운데 가장 좋아하는 이를 남기고 다른 이를 거절할 수 있습니다. 거절된 지원자는 그 자리를 목록에서 지우고 다음 자리를 가리킵니다. 거절할 것이 없어질 때까지 되풀이합니다.

자리가 누군가를 남겨 두는 것은 짝을 정하는 것이 아닙니다. 나중에 더 좋아하는 지원자가 그 자리를 가리키면 남아 있던 이도 거절될 수 있습니다. 그래서 이 방법을 지연 수락이라 부릅니다. 모든 짝은 과정이 끝났을 때 한꺼번에 정해집니다.

끝이 안정 매칭이 되는 까닭은 두 쪽의 처지가 서로 반대로 움직이기 때문입니다. 지원자가 가리키는 자리는 과정이 나아갈수록 목록의 아래로 내려갑니다. 자리가 남겨 둔 지원자는 과정이 나아갈수록 그 자리에게 더 좋은 사람으로만 바뀝니다((2)의 (iii)). 지원자 $p$가 끝에 얻은 것보다 $q$를 좋아한다면 $q$는 $p$의 목록에서 이미 지워진 자리입니다. 그러면 $q$는 $p$를 거절한 적이 있고, 그때부터 끝까지 $p$보다 좋은 이를 갖고 있습니다. 그래서 $(p, q)$는 막는 쌍이 되지 못합니다.

거절에는 까닭이 있어야 합니다. 쌍 $(p, q)$를 거절하려면 지금 $q$를 가리키는 더 좋은 지원자가 있어야 합니다. 여러 쌍을 한꺼번에 거절해도 괜찮은 것은, 한 자리를 가리키는 지원자 가운데 그 자리에게 가장 좋은 이는 거절할 수 있는 쌍에 들지 않아서 그 까닭이 함께 사라지지 않기 때문입니다. 어떤 쌍을 어떤 차례로 거절할지는 정해 두지 않았습니다.

## 증명

:::idea
단계마다 거절 집합이 커지므로 과정의 길이는 $|E|$를 넘지 못한다. 가장 중요한 것은 (2)의 (i)이다. $q$를 가리키는 지원자 가운데 $q$에게 가장 좋은 이는 다음 단계에서도 거절되지 않으므로, 한 번 생긴 거절의 까닭은 사람이 바뀔지언정 없어지지 않는다. 이것을 $k$에 대한 귀납법으로 보인다. 끝에서는 한 자리를 두 사람이 가리킬 수 없고, 막는 쌍이 있다면 이미 거절된 쌍이라 (2)의 (i)과 어긋난다.
:::

:::hint
(2)의 (i)의 귀납 단계에서 까닭이 되던 $p'$이 이번 단계에서 거절될 수도 있습니다. $p'$ 대신 $\operatorname{fav}_{R_{k-1}}$이 $q$인 지원자 가운데 $q$에게 가장 좋은 이를 보십시오.
:::

:::hint
(3)에서 $(p, q)$가 $M$을 막는다고 하면, $p$는 $q$를 자기의 남은 첫째 자리보다 좋아하거나 남은 자리가 없습니다. 어느 쪽이든 $(p, q)$는 거절된 쌍입니다.
:::

:::proof
$R \subseteq R' \subseteq E$이면 $\{q \in E_p : (p, q) \notin R'\} \subseteq \{q \in E_p : (p, q) \notin R\}$이다. 따라서 다음이 성립한다. 이것을 (가)라 하자.

(가) $R \subseteq R' \subseteq E$이고 $\operatorname{fav}_R(p) = q$이며 $(p, q) \notin R'$이면 $\operatorname{fav}_{R'}(p) = q$이다. $q$는 큰 집합에서 가장 좋은 원소이고 작은 집합에도 속하므로 작은 집합에서도 가장 좋은 원소이기 때문이다.

또 $\operatorname{fav}_R(p) = q$이면 $(p, q) \notin R$이다. 그래서 $R$에서 거절할 수 있는 쌍은 $R$의 원소가 아니다.

**(1)의 증명.** (i) $R_0, \dots, R_n$이 거절 과정이고 $1 \le k \le n$이면, $D_k$의 원소는 $R_{k-1}$의 원소가 아니므로 $R_{k-1} \subseteq R_k$이고 $R_{k-1} \ne R_k$이다. [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $|R_{k-1}| < |R_k|$이고, [[prime-number]]의 (Z1)에 의해 $|R_{k-1}| + 1 \le |R_k|$이다. $|R_0| = 0$에서 시작하는 [[mathematical-induction|수학적 귀납법]]에 의해 $0 \le k \le n$인 모든 $k$에서 $k \le |R_k|$이다. $R_n \subseteq E$이므로 유한집합의 부분집합의 1에 의해 $n \le |R_n| \le |E|$이다.

(ii) 거절 과정 $R_0, \dots, R_n$이 주어졌다고 하자. 이것과 처음 $n + 1$개의 집합이 같은 거절 과정의 길이 전체의 집합은 $n$을 원소로 갖고, (i)에 의해 $|E|$로 위로 유계이다. [[well-ordering-principle|정렬 원리]]의 4에 의해 최대 원소 $n'$이 있다. 길이가 $n'$인 그런 과정 $R_0, \dots, R_{n'}$이 끝나지 않았다면, $R_{n'}$에서 거절할 수 있는 쌍 $(p, q)$가 있으므로 $R_{n'+1} = R_{n'} \cup \{(p, q)\}$를 이어 길이가 $n' + 1$인 과정을 얻는다. 이것은 $n'$이 최대라는 것과 어긋난다. 따라서 이 과정은 끝났다.

(iii) 하나씩 거절하는 과정의 길이 전체의 집합은 $R_0 = \emptyset$만으로 된 과정의 길이 $0$을 원소로 갖는다. (ii)의 증명에서 이은 것은 쌍 하나를 더한 집합이므로, 같은 논법으로 이 집합의 최대 원소를 길이로 갖는 하나씩 거절하는 과정은 끝난 것이다.

**(2)의 증명.** (i) $0 \le k \le n$인 정수 $k$에 대한 수학적 귀납법으로 보인다. $R_0 = \emptyset$이므로 $k = 0$이면 보일 것이 없다. $1 \le k \le n$이고 $R_{k-1}$에서 성립한다고 하자. $R = R_{k-1}$, $R' = R_k = R \cup D_k$로 두고 $(p, q) \in R'$이라 하자.

먼저 $\operatorname{fav}_R(p') = q$이고 $p' \succ_q p$인 $p'$이 있다. $(p, q) \in R$이면 귀납 가정이고, $(p, q) \in D_k$이면 거절할 수 있는 쌍의 정의이다. 이제 $T = \{r \in P : \operatorname{fav}_R(r) = q\}$라 하자. $r \in T$이면 $q \in E_r$이므로 $r \in E_q$이고, $T$는 $p'$을 원소로 갖는 $E_q$의 부분집합이다. [[stable-matching|매칭 시장과 안정 매칭]]의 (2)에 의해 $T$에서 $q$에게 가장 좋은 원소 $r$이 있다. $r \succeq_q p' \succ_q p$이므로 $r \succ_q p$이다.

$r$은 $T$에서 가장 좋으므로 $\operatorname{fav}_R(r') = q$이고 $r' \succ_q r$인 $r'$은 없다. 따라서 $(r, q)$는 $R$에서 거절할 수 있는 쌍이 아니고 $(r, q) \notin D_k$이다. $\operatorname{fav}_R(r) = q$이므로 $(r, q) \notin R$이기도 하다. 그러므로 $(r, q) \notin R'$이고 (가)에 의해 $\operatorname{fav}_{R'}(r) = q$이다. $r$이 찾는 지원자이다.

(ii) $\operatorname{fav}_R(p)$가 없으면 모든 $q \in E_p$에서 $(p, q) \in R$이다. $\operatorname{fav}_R(p)$가 있고 $q \succ_p \operatorname{fav}_R(p)$이면, $\operatorname{fav}_R(p)$가 거절되지 않은 자리 가운데 가장 좋으므로 $(p, q) \in R$이다. 거꾸로를 보이려면 다음을 보이면 된다: $(p, q) \in R_k$이고 $q' \in E_p$이며 $(p, q') \notin R_k$이면 $q \succ_p q'$이다. $q' = \operatorname{fav}_{R_k}(p)$로 두면 원하는 결론이 된다.

$k$에 대한 수학적 귀납법으로 보인다. $R_0 = \emptyset$이면 보일 것이 없다. $1 \le k \le n$이고 $R_{k-1}$에서 성립한다고 하자. $(p, q) \in R_k$, $(p, q') \notin R_k$라 하자. $R_{k-1} \subseteq R_k$이므로 $(p, q') \notin R_{k-1}$이다. $(p, q) \in R_{k-1}$이면 귀납 가정에 의해 $q \succ_p q'$이다. $(p, q) \in D_k$이면 $q = \operatorname{fav}_{R_{k-1}}(p)$이므로 $q \succeq_p q'$이고, $(p, q) \in R_k$와 $(p, q') \notin R_k$에서 $q \ne q'$이므로 $q \succ_p q'$이다.

(iii) $R_k \subseteq R_l$이다. $(p, q) \notin R_l$이면 (가)에 의해 $\operatorname{fav}_{R_l}(p) = q$이므로 $p' = p$로 둔다. $(p, q) \in R_l$이면 $R = R_l$로 둔 (i)이 $p'$을 준다.

**(3)의 증명.** $A$를 $\operatorname{fav}_R(p)$가 있는 $p \in P$ 전체의 집합이라 하자. $p, p' \in A$이고 $p \ne p'$이며 $\operatorname{fav}_R(p) = \operatorname{fav}_R(p') = q$라면, $p, p' \in E_q$이므로 $p' \succ_q p$이거나 $p \succ_q p'$이다. 앞의 경우 $(p, q)$가, 뒤의 경우 $(p', q)$가 $R$에서 거절할 수 있는 쌍이므로 과정이 끝났다는 것과 어긋난다. 따라서 $p$에 $\operatorname{fav}_R(p)$를 대응시키는 함수 $A \to Q$는 단사이고, 모든 $p \in A$에서 $(p, \operatorname{fav}_R(p)) \in E$이다. 매칭 시장과 안정 매칭의 (1)의 (ii)에 의해 $M$은 $E$의 매칭이고 $P^M = A$이며 $M(p) = \operatorname{fav}_R(p)$이다.

$(p, q) \in E$가 $M$을 막는다고 하자. $p$가 $q$를 $M$보다 좋아하므로 $\operatorname{fav}_R(p)$가 없거나 $q \succ_p \operatorname{fav}_R(p)$이다. (2)의 (ii)에 의해 $(p, q) \in R$이고, (2)의 (i)에 의해 $\operatorname{fav}_R(p') = q$이고 $p' \succ_q p$인 $p'$이 있다. 그러면 $M(q) = p'$이고 $M(q) \succ_q p$이므로 $q$는 $p$를 $M$보다 좋아하지 않는다. 이것은 모순이다. 따라서 $M$은 안정 매칭이다.

**(4)의 증명.** (1)의 (iii)에 의해 끝난 거절 과정이 있고, (3)에 의해 그 과정이 주는 매칭은 안정 매칭이다.
:::

## 예시와 반례

:::example[지원자 넷과 자리 셋에서의 거절 과정]
목록이 다음과 같다고 합시다.

| 지원자 | 목록 | 자리 | 목록 |
|---|---|---|---|
| $p_1$ | $q_1, q_2, q_3$ | $q_1$ | $p_4, p_2, p_1, p_3$ |
| $p_2$ | $q_1, q_3$ | $q_2$ | $p_1, p_3, p_4$ |
| $p_3$ | $q_1, q_2$ | $q_3$ | $p_2, p_1$ |
| $p_4$ | $q_2, q_1$ | | |

거절할 수 있는 쌍을 단계마다 모두 거절합니다. 표의 가운데 칸은 $p_1, p_2, p_3, p_4$의 남은 첫째 자리입니다.

| 단계 | 남은 첫째 자리 | 거절하는 쌍 |
|---|---|---|
| 1 | $q_1, q_1, q_1, q_2$ | $(p_1, q_1)$, $(p_3, q_1)$ |
| 2 | $q_2, q_1, q_2, q_2$ | $(p_3, q_2)$, $(p_4, q_2)$ |
| 3 | $q_2, q_1, \text{없음}, q_1$ | $(p_2, q_1)$ |
| 끝 | $q_2, q_3, \text{없음}, q_1$ | 없음 |

길이가 $3$인 끝난 거절 과정이고, 주는 매칭은 $\{(p_1, q_2), (p_2, q_3), (p_4, q_1)\}$입니다. $p_3$은 짝이 없습니다. $q_1$은 첫 단계에서 $p_2$를 남겨 두었지만 셋째 단계에서 더 좋아하는 $p_4$가 오자 $p_2$를 거절합니다. $p_2$의 거절 때문에 $q_1$이 $p_1$과 $p_3$을 거절한 까닭도 $p_2$에서 $p_4$로 바뀝니다. (2)의 (i)이 말하는 것이 이것입니다.
:::

:::counterexample[끝나지 않은 과정의 남은 첫째 자리]
(3)에서 과정이 끝났다는 가정을 빼면 결론이 깨질 수 있습니다. $P = \{p_1, p_2\}$, $Q = \{q_1\}$, $E = P \times Q$이면 길이 $0$인 거절 과정 $R_0 = \emptyset$에서 두 지원자의 남은 첫째 자리가 모두 $q_1$입니다. $\{(p_1, q_1), (p_2, q_1)\}$은 $E$의 매칭이 아닙니다.
:::

:::counterexample[까닭 없이 거절한 쌍]
거절할 수 있는 쌍만 거절한다는 조건을 빼면 끝에서 안정 매칭을 얻지 못할 수 있습니다. $P = \{p_1\}$, $Q = \{q_1\}$, $E = \{(p_1, q_1)\}$이고 $R = E$라 합시다. $R$에서 거절할 수 있는 쌍은 없고, 남은 첫째 자리가 있는 지원자도 없어서 얻는 매칭은 $\emptyset$입니다. $(p_1, q_1)$이 $\emptyset$을 막습니다. $R$은 거절 과정에 나오지 않는 집합입니다. $q_1$을 가리키는 다른 지원자가 없으므로 $\emptyset$에서 $(p_1, q_1)$은 거절할 수 있는 쌍이 아닙니다.
:::

## 역사와 맥락

안정 매칭을 다룬 Peter Gammie 의 형식 증명에 붙은 해설은 이 알고리즘을 게일과 섀플리의 1962년 논문의 것으로 적습니다. 같은 자료는 알고리즘을 쓰지 않는 소토마요르의 1996년 존재 증명도 형식화합니다(출처 항목 `afp-games-and-social-choice`).

## 확인 질문

:::check[한 자리가 거절 과정의 어느 때에 누군가의 남은 첫째 자리였다면, 그 과정이 끝나서 주는 매칭에서 그 자리에 짝이 있습니까?]
있습니다. $\operatorname{fav}_{R_k}(p) = q$이면 (2)의 (iii)을 $l = n$으로 쓸 때 $\operatorname{fav}_{R_n}(p') = q$이고 $p' \succeq_q p$인 $p'$이 있습니다. (3)에 의해 $q$의 짝은 $p'$입니다. $q$의 끝의 짝은 도중에 $q$를 가리켰던 모든 지원자 이상으로 $q$가 좋아하는 사람입니다.
:::

:::check[어떤 매칭 시장에서 지원자들의 목록의 첫째 자리가 서로 다르다면, 거절 과정의 길이는 얼마입니까?]
$0$입니다. $R_0 = \emptyset$에서 남은 첫째 자리는 목록의 첫째 자리이고, 같은 자리를 가리키는 두 지원자가 없으므로 거절할 수 있는 쌍이 없습니다. 그래서 $R_0$만으로 된 과정이 이미 끝났고, 목록이 비어 있지 않은 지원자는 모두 목록의 첫째 자리와 짝이 됩니다.
:::
