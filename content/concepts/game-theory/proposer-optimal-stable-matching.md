---
title: 제안하는 쪽에 가장 좋은 안정 매칭
title_en: The Proposer-Optimal Stable Matching
aliases: [지원자에게 가장 좋은 안정 매칭, 자리에게 가장 좋은 안정 매칭, 거절의 차례와 무관함, applicant-optimal stable matching, proposer-optimal stable matching, receiver-pessimal stable matching]
kind: theorem
field: game-theory
msc: ["91B68"]
level: undergrad
summary: 거절을 어떤 차례로 하든 거절 과정은 같은 안정 매칭에서 끝난다. 그 매칭에서 모든 지원자는 안정 매칭에서 얻을 수 있는 가장 좋은 짝을 얻고, 모든 자리는 안정 매칭에서 얻을 수 있는 가장 좋지 않은 처지에 놓인다. 두 쪽을 바꾸어 얻은 매칭이 이것과 같은 것은 안정 매칭이 하나뿐일 때이다.
requires: [stable-matching, deferred-acceptance, mathematical-induction]
proof: full
sources:
  - ref: knight-game-theory-course
    loc: "Chapter 15 - Matching games, Content/Chapter_15_Matching_games.md:140–181; Homework 5, Homework/Homework_5.md:9–29, Homework/Solution_5.md:9–72"
    checked: original
    note: "144줄의 정리가 알고리즘의 모든 실행이 같은 안정 매칭을 주고 거기서 모든 suitor 가 안정 매칭에서 얻을 수 있는 가장 좋은 짝을 갖는다는 것이고, 166줄의 정리가 (3)이다. 출처는 크기가 같고 모두가 서로 받아들이는 경우를 다룬다. (1)의 증명은 출처의 증명(152–156줄)과 같은 생각이다. 출처는 처음 일어난 거절을 'without loss of generality' 로 잡고, 이 항목은 거절 집합의 번호에 대한 귀납법으로 쓴다. (3)의 증명은 출처 174–179줄의 길이고, 짝이 없는 경우를 더해 적었다. 출처는 이 매칭을 'suitor-optimal' 이라 부른다. Homework 5 의 2번이 모든 reviewer 의 순위가 같으면 안정 매칭이 하나뿐임을 보이라는 문제이고, 확인 질문 '모든 자리가 지원자를 하나의 같은 순서로 좋아하면 안정 매칭은 몇 개입니까?' 와 같다. 출처의 풀이는 suitor 최적인 매칭과 견주고, 확인 질문의 답은 두 안정 매칭을 직접 견준다. Homework 5 의 1번은 네 시장에서 두 쪽의 최적인 안정 매칭을 구하는 문제이고, 예시 '두 쪽에서 돌린 거절 과정' 이 같은 종류의 계산이다."
  - ref: afp-games-and-social-choice
    loc: "thys/Gale_Shapley/Gale_Shapley1.thy:314–363, 445–460; thys/Stable_Matching/Contracts.thy:1617–1640, 1722–1758"
    checked: original
    note: "Gale_Shapley1.thy 의 optiA 와 pessiB 가 (2)의 (i)과 (3)에 대응하고, optiA_pessiB(322–330줄)가 앞의 것에서 뒤의 것을 이끌어 낸다. 출처는 optiA 를 알고리즘의 불변량으로 두어 증명한다(optiA_inv, 332–363줄). Contracts.thy 의 doctor_optimal_match 는 한 사람이 여러 계약을 맺을 수 있는 병원이 있는 더 일반적인 시장에서 같은 것을 정하고, doctor_optimal_match_unique(1627–1640줄)가 하나뿐임을 보인다."
  - ref: gangam-stable-matching-lattices
    loc: "2.1 The stable matching problem and the lattice of stable matchings, PDF 쪽 p.6"
    checked: original
    note: "이 매칭을 'worker-optimal matching' 이라 하고 'firm-pessimal matching' 이기도 하다고 적는다."
  - ref: knight-game-theory-class-site
    loc: "Matching Games, Question 4, src/topics/matching-games.md:114–144; Matching Games: worked solutions, Question 1 (e), Question 4, src/solutions/matching-games.md:58–68, 231–314"
    checked: original
    note: "Question 4 (c)는 모든 reviewer 의 목록이 같으면 안정 매칭이 하나뿐임을 보이는 문제이고, 확인 질문 '모든 자리가 지원자를 하나의 같은 순서로 좋아하면 안정 매칭은 몇 개입니까?' 와 같다. 출처의 풀이는 사람 수에 대한 귀납으로 순위가 첫째인 suitor 와 그가 가장 좋아하는 reviewer 를 떼어 내고, 확인 질문의 답은 두 안정 매칭을 직접 견준다. Question 1 (e)는 안정 매칭의 짝이 처음으로 거절되는 때를 보아 제안하는 쪽에 가장 좋다는 것을 짧게 설명하며, (1)의 증명과 같은 생각이다. Question 4 (d)는 두 쪽에서 돌린 결과가 다른 것이 정확히 안정 매칭이 둘 이상일 때라고 적고, (4)의 (ii)가 이것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[stable-matching|매칭 시장]] 하나를 그 항목의 기호 $P$, $Q$, $E$, $E_x$, $\succ_x$, $\succeq_x$로 쓴다. 안정 매칭, 가장 좋은 원소, "$x$가 $M'$을 $M$보다 좋아한다", 두 쪽을 바꾼 시장과 $E^{\ast}$, $M^{\ast}$도 그 항목의 것이다. $\operatorname{fav}_R(p)$, 거절 과정, 끝 거절 집합, 끝난 거절 과정이 주는 매칭은 [[deferred-acceptance|게일–섀플리 정리]]의 것이다. 다음이 성립한다.

1. (안정 매칭의 쌍은 거절되지 않는다) $R_0, \dots, R_n$이 거절 과정이고 $M$이 안정 매칭이면 $R_n \cap M = \emptyset$이다.
2. (거절의 차례와 무관함) 끝난 거절 과정의 끝 거절 집합은 모두 같고, 끝난 거절 과정이 주는 안정 매칭도 모두 같다. 이 안정 매칭을 $M_P$로 쓰고 **지원자에게 가장 좋은 안정 매칭**(applicant-optimal stable matching)이라 한다. $M_P$는 다음을 만족한다.
   - (i) 모든 안정 매칭 $M$과 모든 $p \in P$에서, $p$는 $M$을 $M_P$보다 좋아하지 않는다.
   - (ii) $p \in P$이고 $V_p$가 어떤 안정 매칭에서 $p$의 짝이 되는 자리 전체의 집합이라 하자. $V_p \ne \emptyset$이면 $M_P(p)$가 있고, $M_P(p)$는 $V_p$에서 $p$에게 가장 좋은 원소이다. $V_p = \emptyset$이면 $p$는 $M_P$에서 짝이 없다.
   - (iii) 안정 매칭 $L$이 "모든 안정 매칭 $M$과 모든 $p \in P$에서 $p$는 $M$을 $L$보다 좋아하지 않는다"를 만족하면 $L = M_P$이다.
3. (자리에게는 가장 좋지 않다) 모든 안정 매칭 $M$과 모든 $q \in Q$에서, $q$는 $M_P$를 $M$보다 좋아하지 않는다. 곧 $q$가 $M_P$에서 짝이 있으면 $M$에서도 짝이 있고 $M(q) \succeq_q M_P(q)$이다.
4. (두 쪽을 바꿀 때) 두 쪽을 바꾼 시장에서 (2)로 정한 안정 매칭은 $E^{\ast}$의 매칭이다. 이것을 $L^{\ast}$로 쓸 때의 $E$의 매칭 $L$을 $M_Q$로 쓰고 **자리에게 가장 좋은 안정 매칭**(position-optimal stable matching)이라 한다. $M_Q$는 안정 매칭이고 다음이 성립한다.
   - (i) 모든 안정 매칭 $M$에서, 어느 자리 $q \in Q$도 $M$을 $M_Q$보다 좋아하지 않고 어느 지원자 $p \in P$도 $M_Q$를 $M$보다 좋아하지 않는다.
   - (ii) $M_P = M_Q$인 것은 정확히 안정 매칭이 하나뿐일 때이다.
:::

:::english
One matching market is given in the notation $P$, $Q$, $E$, $E_x$, $\succ_x$, $\succeq_x$ of the entry on matching markets and stable matchings. Stable matchings, best elements, "$x$ prefers $M'$ to $M$", the market with the two sides exchanged, $E^{\ast}$ and $M^{\ast}$ are also those of that entry. The notation $\operatorname{fav}_R(p)$, rejection processes, final rejection sets, and the matching given by a finished rejection process are those of the entry on the Gale–Shapley theorem. The following hold.

1. (Pairs of stable matchings are not rejected) If $R_0, \dots, R_n$ is a rejection process and $M$ is a stable matching, then $R_n \cap M = \emptyset$.
2. (Independence of the order of rejections) All finished rejection processes have the same final rejection set, and all of them give the same stable matching. This stable matching is written $M_P$ and is called the **applicant-optimal stable matching**. It satisfies the following.
   - (i) For every stable matching $M$ and every $p \in P$, the applicant $p$ does not prefer $M$ to $M_P$.
   - (ii) Let $p \in P$ and let $V_p$ be the set of all positions that are the partner of $p$ in some stable matching. If $V_p \ne \emptyset$, then $M_P(p)$ exists and is the best element of $V_p$ for $p$. If $V_p = \emptyset$, then $p$ is not matched in $M_P$.
   - (iii) If a stable matching $L$ satisfies "for every stable matching $M$ and every $p \in P$, the applicant $p$ does not prefer $M$ to $L$", then $L = M_P$.
3. (It is the worst for the positions) For every stable matching $M$ and every $q \in Q$, the position $q$ does not prefer $M_P$ to $M$. That is, if $q$ is matched in $M_P$, then $q$ is also matched in $M$ and $M(q) \succeq_q M_P(q)$.
4. (Exchanging the two sides) The stable matching determined by (2) in the market with the two sides exchanged is a matching of $E^{\ast}$. The matching $L$ of $E$ for which it is $L^{\ast}$ is written $M_Q$ and is called the **position-optimal stable matching**. $M_Q$ is a stable matching and the following hold.
   - (i) For every stable matching $M$, no position $q \in Q$ prefers $M$ to $M_Q$ and no applicant $p \in P$ prefers $M_Q$ to $M$.
   - (ii) $M_P = M_Q$ exactly when there is only one stable matching.
:::

## 직관

거절 과정에는 정해지지 않은 것이 많습니다. 거절할 수 있는 쌍이 여럿일 때 무엇을 먼저 거절할지, 한꺼번에 몇 쌍을 거절할지에 따라 도중의 모습은 달라집니다. 그런데 끝은 같습니다. 끝을 과정과 상관없는 말로 적을 수 있기 때문입니다. 끝의 매칭은 "모든 지원자가 안정 매칭에서 얻을 수 있는 가장 좋은 짝을 얻는 매칭"이고, 그런 매칭은 하나뿐입니다.

그런데 모든 지원자의 가장 좋은 짝을 모은 것이 매칭이 되는지는 따로 보여야 합니다. 지원자 둘이 같은 자리를 가장 좋은 짝으로 가질지도 모르기 때문입니다. 증명은 그런 일이 없다는 것을 직접 보이지 않고, 거절 과정이 안정 매칭의 쌍을 하나도 거절하지 않는다는 것을 보입니다. 안정 매칭 $M$의 쌍 $(p, q)$가 처음으로 거절된다면, $q$가 더 좋아하는 $p'$이 그때 $q$를 가리키고 있습니다. $p'$은 $M$에서의 짝에게 아직 거절되지 않았는데도 $q$를 가리키므로 $q$를 그 짝보다 좋아합니다. 그러면 $(p', q)$가 $M$을 막습니다.

(3)은 한 쪽에 좋은 것이 다른 쪽에는 좋지 않다는 말입니다. $M_P$와 다른 안정 매칭 $M$에서 자리 $q$의 짝이 바뀌었다고 합시다. $M_P$에서의 $q$의 짝 $p$에게 $q$는 안정 매칭에서 얻을 수 있는 가장 좋은 짝이므로, $p$는 $M$에서의 처지보다 $q$를 좋아합니다. 그런데도 $(p, q)$가 $M$을 막지 않으려면 $q$가 $M$에서 더 좋은 짝을 갖고 있어야 합니다.

여기서 "가장 좋은"은 안정 매칭 가운데서 견준 말입니다. 막는 쌍이 있는 매칭까지 넣으면 몇몇 지원자에게 $M_P$보다 좋고 다른 지원자에게 나쁘지 않은 매칭이 있을 수 있습니다.

## 증명

:::idea
(1)은 거절 집합의 번호에 대한 귀납법이다. 처음 거절되는 쌍 $(p, q) \in M$이 있으면 거절의 까닭이 되는 $p'$과 $q$가 $M$을 막는다. (2)는 (1)에서 곧바로 나온다. 안정 매칭에서의 짝이 거절되지 않았으므로 끝에 남은 첫째 자리는 그 짝 이상으로 좋고, 끝난 과정 둘을 서로 견주면 같다. (3)은 (2)와 막는 쌍이 없다는 것을 함께 쓰고, (4)는 (2)와 (3)을 바꾼 시장에 쓴다.
:::

:::hint
(1)에서 $(p, q) \in M$이 $R_{k-1}$에서 거절할 수 있는 쌍이라 하고, $\operatorname{fav}_{R_{k-1}}(p') = q$이고 $p' \succ_q p$인 $p'$을 잡으십시오. $M(p')$이 있을 때 $q$와 $M(p')$ 가운데 $p'$이 더 좋아하는 것은 무엇입니까?
:::

:::hint
(4)의 (ii)에서 $M_P = M_Q$이고 $M$이 안정 매칭이면, $p$는 $M$을 $M_P$보다 좋아하지도 않고 $M_P$를 $M$보다 좋아하지도 않습니다.
:::

:::proof
이 증명에서 "안정 매칭의 (n)"은 [[stable-matching|매칭 시장과 안정 매칭]]의 (n)을, "거절의 (n)"은 [[deferred-acceptance|게일–섀플리 정리]]의 (n)을 뜻한다.

**(1)의 증명.** $0 \le k \le n$인 정수 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $R_k \cap M = \emptyset$을 보인다. $R_0 = \emptyset$이므로 $k = 0$이면 성립한다. $1 \le k \le n$이고 $R_{k-1} \cap M = \emptyset$이라 하자. $R = R_{k-1}$로 두고, $R_k = R \cup D_k$가 $M$의 원소 $(p, q)$를 갖는다고 하자. 귀납 가정에 의해 $(p, q) \in D_k$이므로 $(p, q)$는 $R$에서 거절할 수 있는 쌍이고, $\operatorname{fav}_R(p') = q$이고 $p' \succ_q p$인 $p'$이 있다.

$M(q) = p$이므로 $q$는 $p'$을 $M$보다 좋아한다. 또 $M(q) = p \ne p'$이므로 $M(p')$이 있다면 $M(p') \ne q$이다. $M(p') = q'$이 있으면 귀납 가정에 의해 $(p', q') \notin R$이므로, $q = \operatorname{fav}_R(p')$은 $q'$을 원소로 갖는 집합에서 $p'$에게 가장 좋은 원소이고 $q \succ_{p'} q'$이다. $M(p')$이 없는 경우를 합하면 $p'$은 $q$를 $M$보다 좋아한다. $q \in E_{p'}$이므로 $(p', q) \in E$이고, $(p', q)$가 $M$을 막는다. 이것은 $M$이 안정 매칭이라는 것과 어긋난다. 따라서 $R_k \cap M = \emptyset$이다.

**(2)의 증명.** 거절의 (1)의 (iii)에 의해 끝난 거절 과정이 있다. $R$을 끝난 거절 과정 하나의 끝 거절 집합, $L$을 그 과정이 주는 매칭이라 하자. 거절의 (3)에 의해 $L$은 안정 매칭이고, $\operatorname{fav}_R(p)$가 있으면 $L(p) = \operatorname{fav}_R(p)$, 없으면 $p$는 $L$에서 짝이 없다. 먼저 다음을 보인다.

(가) 모든 안정 매칭 $M$과 모든 $p \in P$에서 $p$는 $M$을 $L$보다 좋아하지 않는다.

$M(p)$가 없으면 정의에 의해 성립한다. $M(p) = q$가 있으면 (1)에 의해 $(p, q) \notin R$이므로, $\operatorname{fav}_R(p)$가 있고 $L(p) = \operatorname{fav}_R(p) \succeq_p q$이다. 따라서 $p$는 $q$를 $L$보다 좋아하지 않는다.

이제 안정 매칭 $L'$도 (가)를 만족한다고 하자($L$ 대신 $L'$을 넣은 문장이다). $p \in P$라 하자. $L$에 대한 (가)를 $M = L'$으로, $L'$에 대한 (가)를 $M = L$로 쓰면 $p$는 $L'$을 $L$보다 좋아하지도, $L$을 $L'$보다 좋아하지도 않는다. 안정 매칭의 (6)의 (i)과 (ii)에 의해 $L = L'$이다. 다른 끝난 거절 과정이 주는 매칭도 (가)를 만족하므로 $L$과 같다. 이로써 주는 매칭이 모두 같다는 것과 (i), (iii)을 보였다.

끝 거절 집합이 같다는 것을 보이자. 거절의 (2)의 (ii)에 의해, $q \in E_p$일 때 $(p, q) \in R$인 것은 정확히 $p$가 $L$에서 짝이 없거나 $q \succ_p L(p)$일 때이다. 따라서 $R$은 $L = M_P$로 정해진다.

(ii) $q \in V_p$이고 $M$이 $M(p) = q$인 안정 매칭이면, $p$는 $q$를 $M_P$보다 좋아하지 않으므로 $M_P(p)$가 있고 $M_P(p) \succeq_p q$이다. $M_P$ 자신이 안정 매칭이므로 $M_P(p)$는 있으면 $V_p$의 원소이다. 두 문장이 함께 (ii)를 준다.

**(3)의 증명.** $q$가 $M_P$를 $M$보다 좋아한다고 하자. 정의에 의해 $p = M_P(q)$가 있고, $M(q)$가 없거나 $p \succ_q M(q)$이다. 어느 쪽이든 $M(q) = p$는 아니므로, $M(p)$가 있다면 $M(p) \ne q$이다. (2)의 (i)에 의해 $p$는 $M$을 $M_P$보다 좋아하지 않는다. $M_P(p) = q$이므로 이것은 $M(p)$가 없거나 $q \succeq_p M(p)$라는 말이고, $M(p) \ne q$이므로 $p$는 $q$를 $M$보다 좋아한다. 따라서 $(p, q)$가 $M$을 막게 되어 모순이다. "곧" 뒤의 문장은 "매칭을 매칭보다 좋아한다"의 정의를 푼 것이다.

**(4)의 증명.** 안정 매칭의 (4)에 의해, $M$에 $M^{\ast}$을 대응시키는 것은 처음 시장의 안정 매칭 전체에서 바꾼 시장의 안정 매칭 전체로의 전단사이고, $M$과 $M^{\ast}$에서 짝이 같다. 따라서 $M_Q$는 안정 매칭이고, 매칭끼리 견주는 말도 두 시장에서 같은 뜻이다.

(i) 바꾼 시장에 (2)의 (i)과 (3)을 쓴 것이다.

(ii) 안정 매칭이 하나뿐이면 $M_P$와 $M_Q$가 모두 안정 매칭이므로 $M_P = M_Q$이다. 거꾸로 $M_P = M_Q$이고 $M$이 안정 매칭이라 하자. $p \in P$는 (2)의 (i)에 의해 $M$을 $M_P$보다 좋아하지 않고, (i)에 의해 $M_Q = M_P$를 $M$보다 좋아하지 않는다. 안정 매칭의 (6)의 (i)과 (ii)에 의해 $M = M_P$이다.
:::

## 예시와 반례

:::example[두 쪽에서 돌린 거절 과정]
세 사람씩 모두 서로 받아들이고 목록이 다음과 같다고 합시다.

| 지원자 | 목록 | 자리 | 목록 |
|---|---|---|---|
| $p_1$ | $q_1, q_2, q_3$ | $q_1$ | $p_2, p_1, p_3$ |
| $p_2$ | $q_2, q_1, q_3$ | $q_2$ | $p_1, p_3, p_2$ |
| $p_3$ | $q_1, q_3, q_2$ | $q_3$ | $p_1, p_2, p_3$ |

처음에 $p_1$, $p_2$, $p_3$의 남은 첫째 자리는 $q_1$, $q_2$, $q_1$입니다. $q_1$이 $p_3$을 거절하면 $p_3$이 $q_3$을 가리키고 과정이 끝납니다. $M_P = \{(p_1, q_1), (p_2, q_2), (p_3, q_3)\}$입니다.

두 쪽을 바꾸면 $q_1$, $q_2$, $q_3$의 남은 첫째 지원자는 $p_2$, $p_1$, $p_1$입니다. $p_1$은 $q_2$를 $q_3$보다 좋아하므로 $q_3$을 거절하고, $q_3$은 다음으로 $p_2$를 가리킵니다. $p_2$는 $q_1$을 $q_3$보다 좋아하므로 $q_3$을 거절하고, $q_3$은 $p_3$을 가리키며 끝납니다. $M_Q = \{(p_1, q_2), (p_2, q_1), (p_3, q_3)\}$입니다.

$M_P \ne M_Q$이므로 안정 매칭은 둘 이상입니다. $p_1$과 $p_2$는 $M_P$를, $q_1$과 $q_2$는 $M_Q$를 더 좋아합니다. $p_3$과 $q_3$의 짝은 두 매칭에서 같습니다. $M$이 안정 매칭이면 $p_3$은 $M$을 $M_P$보다 좋아하지 않고 $M_Q$를 $M$보다 좋아하지도 않습니다. $p_3$의 짝이 $M_P$와 $M_Q$에서 모두 $q_3$이므로 $M$에서도 $q_3$입니다.
:::

:::counterexample[두 지원자에게 더 좋은, 막는 쌍이 있는 매칭]
(2)의 (i)은 $M$이 안정 매칭일 때의 말입니다. 목록이 다음과 같다고 합시다.

| 지원자 | 목록 | 자리 | 목록 |
|---|---|---|---|
| $p_1$ | $q_2, q_1$ | $q_1$ | $p_1, p_3, p_2$ |
| $p_2$ | $q_1, q_2$ | $q_2$ | $p_2, p_1$ |
| $p_3$ | $q_1$ | | |

거절은 $(p_2, q_1)$, $(p_1, q_2)$, $(p_3, q_1)$의 차례로 일어나고 $M_P = \{(p_1, q_1), (p_2, q_2)\}$입니다. $E$의 매칭 $M = \{(p_1, q_2), (p_2, q_1)\}$을 $p_1$과 $p_2$는 $M_P$보다 좋아하고, $p_3$은 두 매칭 모두에서 짝이 없습니다. $M$은 안정 매칭이 아닙니다. $p_3$에게는 짝이 없고 $q_1$은 $p_3$을 $p_2$보다 좋아하므로 $(p_3, q_1)$이 $M$을 막습니다.
:::

## 확인 질문

:::check[모든 자리가 지원자를 하나의 같은 순서로 좋아하면 안정 매칭은 몇 개입니까?]
하나입니다. $P$ 위의 엄격한 전순서 $\succ$가 있고 모든 $q \in Q$에서 $\succ_q$가 $\succ$를 $E_q$로 제한한 것이라 합시다. 안정 매칭 $M$과 $M'$이 다르다고 합시다. [[stable-matching|매칭 시장과 안정 매칭]]의 (6)에 의해 둘 가운데 하나를 다른 것보다 좋아하는 지원자가 있습니다. 그런 지원자 가운데 $\succ$로 가장 앞선 이를 $p$라 하고, $M$과 $M'$의 이름을 바꾸어 $p$가 $M'$을 $M$보다 좋아한다고 합시다. $q = M'(p)$라 하면, $(p, q)$가 $M$을 막지 않으므로 $r = M(q)$가 있고 $r \succ p$입니다. $M'(q) = p \ne r$이므로 $r$의 짝은 $M$에서 $q$이고 $M'$에서는 $q$가 아닙니다. 그러면 $r$도 둘 가운데 하나를 더 좋아하는 지원자이고 $p$보다 앞섭니다. 이것은 $p$를 잡은 방법과 어긋납니다.
:::

:::check[안정 매칭 $M$에서 모든 지원자가 자기 목록의 첫째 자리와 짝이면 $M = M_P$입니까?]
그렇습니다. 어느 지원자도 목록의 첫째 자리보다 좋은 자리를 갖지 않으므로 어떤 매칭도 $M$보다 좋아하지 않습니다. (2)의 (iii)에 의해 $M = M_P$입니다. 이때는 $E$의 매칭이라는 것만으로 안정 매칭이 됩니다. 막는 쌍 $(p, q)$가 있으려면 $p$가 $q$를 $M$보다 좋아해야 하기 때문입니다.
:::
