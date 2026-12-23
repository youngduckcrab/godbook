---
title: 안정 매칭의 예
title_en: Examples of Stable Matchings
aliases: [순환 선호, 안정 매칭이 여럿인 시장, 방 친구 문제, stable roommates problem, cyclic preferences]
kind: proposition
field: game-theory
msc: ["91B68"]
level: undergrad
summary: 선호가 한 칸씩 돌아가는 시장에는 안정 매칭이 적어도 지원자의 수만큼 있고, 세 사람씩이면 정확히 셋이며 그 가운데 하나는 어느 쪽에도 가장 좋은 것이 아니다. 모든 지원자의 목록이 같은 시장에는 안정 매칭이 하나뿐이고 거절되는 쌍의 개수도 정해진다. 두 쪽으로 나누지 않고 네 사람이 서로 짝을 지을 때에는 막는 쌍이 없는 매칭이 없을 수 있다.
requires: [stable-matching, deferred-acceptance, proposer-optimal-stable-matching, stable-matching-lattice, division-theorem, image-of-finite-set, subset-of-finite-set, number-of-subsets-of-given-size, well-ordering-principle]
proof: full
sources:
  - ref: knight-game-theory-class-site
    loc: "Matching Games, src/topics/matching-games.md:45–77, 114–150; Matching Games: worked solutions, src/solutions/matching-games.md:98–155, 280–314"
    checked: original
    note: "Question 2 의 시장은 이름을 바꾸면 (2)의 시장과 같다. 출처는 두 쪽에서 돌린 알고리즘의 결과와 그 사이의 매칭이 안정 매칭임을 보여 적어도 셋이라 하고, 지원자와 자리의 짝이 세 매칭에서 목록의 첫째, 둘째, 셋째가 된다는 것과 가운데 것은 알고리즘이 주지 않는다는 것을 적는다. (1)은 이 시장을 n 명으로 넓힌 것이고, (2)는 다른 안정 매칭이 없다는 것까지 보인다. Question 4 의 (c)는 모든 reviewer 의 목록이 같으면 안정 매칭이 하나뿐임을 보이라는 문제이다. (3)의 유일성은 두 쪽을 바꾼 같은 문장이다. Question 4 의 (d)는 이때 두 쪽에서 돌린 결과가 같다는 것을 묻고, 확인 질문 '(3)의 시장에서 $M_P$와 $M_Q$는 어떤 관계입니까?' 와 같은 물음이다."
  - ref: gangam-stable-matching-lattices
    loc: "8 Discussion, PDF 쪽 p.27"
    checked: original
    note: "'the stable roommate problem' 이라는 이름이 넓힐 방향의 하나로 나온다. (4)의 이름은 이것을 옮긴 것이다."
  - ref: knight-game-theory-course
    loc: "Homework 5, Homework/Homework_5.md:9–29, Homework/Solution_5.md:59–72"
    checked: original
    note: "2번은 모든 reviewer 의 목록이 같으면 안정 매칭이 하나뿐임을 보이는 문제이고, (3)의 유일성은 두 쪽을 바꾼 같은 문장이다. 풀이는 suitor 최적인 매칭과 다른 안정 매칭을 견준다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
매칭 시장의 기호 $P$, $Q$, $E$, $\succ_x$와 $E$의 매칭, 막는 쌍, 안정 매칭은 [[stable-matching|매칭 시장과 안정 매칭]]의 것이다. $M_P$와 $M_Q$는 [[proposer-optimal-stable-matching|제안하는 쪽에 가장 좋은 안정 매칭]]의 것이고, 안정 매칭 사이의 순서 $\preceq$는 [[stable-matching-lattice|안정 매칭의 격자]]의 것이다. 거절 과정과 끝 거절 집합은 [[deferred-acceptance|게일–섀플리 정리]]의 것이다. (1)–(3)에서 $n$은 자연수이다.

1. (순환 선호) $P = \{p_1, \dots, p_n\}$과 $Q = \{q_1, \dots, q_n\}$이 원소를 $n$개씩 갖고 $E = P \times Q$라 하자. $1 \le i, j \le n$일 때 $j - i$를 $n$으로 나눈 [[division-theorem|나머지]]를 $r(i, j)$로 쓰고, 선호를 다음과 같이 정한다.
   - $q_j \succ_{p_i} q_k$인 것은 정확히 $r(i, j) < r(i, k)$일 때이다.
   - $p_i \succ_{q_j} p_h$인 것은 정확히 $r(i, j) > r(h, j)$일 때이다.

   그러면 이것은 매칭 시장이다. $0 \le a \le n - 1$인 정수 $a$에 대하여 $C_a = \{(p_i, q_j) : r(i, j) = a\}$는 안정 매칭이고, $C_0, \dots, C_{n-1}$은 서로 다르다. $C_b \preceq C_a$인 것은 정확히 $a \le b$일 때이고, $M_P = C_0$이며 $M_Q = C_{n-1}$이다.
2. (어느 쪽에도 가장 좋은 것이 아닌 안정 매칭) $n = 3$이면 (1)의 시장의 안정 매칭은 정확히 $C_0$, $C_1$, $C_2$이다. $C_1$은 $M_P$도 $M_Q$도 아니다.
3. (모든 지원자의 목록이 같은 시장) $P$와 $Q = \{q_1, \dots, q_n\}$이 원소를 $n$개씩 갖고 $E = P \times Q$이며, 모든 $p \in P$의 목록이 $q_1, \dots, q_n$이라 하자. 자리의 선호는 아무것이나 좋다. 안정 매칭은 하나뿐이다. 끝난 거절 과정의 끝 거절 집합의 원소는 $C(n, 2)$개이고, 하나씩 거절하는 과정으로서 끝난 것의 길이는 모두 $C(n, 2)$이다. $C(n, 2)$는 원소가 $n$개인 집합의 [[number-of-subsets-of-given-size|원소가 둘인 부분집합의 개수]]이다.
4. (방 친구 문제) $X = \{x_1, x_2, x_3, x_4\}$가 원소를 넷 갖고, $x \in X$마다 $X - \{x\}$ 위의 엄격한 전순서 $\succ_x$가 있다고 하자. $L$이 $X$의 원소가 둘인 부분집합의 집합이고 $L$의 서로 다른 두 원소가 늘 서로소일 때, $\{x, y\} \in L$이면 $y$를 $L$에서의 $x$의 짝이라 하자. $x \ne y$일 때 $x$가 $y$를 $L$보다 좋아한다는 것은 정확히 $L$에서 $x$의 짝이 없거나 $x$가 $y$를 그 짝보다 좋아할 때이고, $\{x, y\}$가 $L$을 막는다는 것은 정확히 $x$가 $y$를, $y$가 $x$를 $L$보다 좋아할 때이다. $x_1$의 목록이 $x_2, x_3, x_4$, $x_2$의 목록이 $x_3, x_1, x_4$, $x_3$의 목록이 $x_1, x_2, x_4$이면, $x_4$의 목록이 무엇이든 이런 $L$마다 $L$을 막는 $\{x, y\}$가 있다.
:::

:::english
The notation $P$, $Q$, $E$, $\succ_x$ for a matching market, matchings of $E$, blocking pairs and stable matchings are those of the entry on matching markets and stable matchings. $M_P$ and $M_Q$ are those of the entry on the stable matching that is best for the proposing side, and the order $\preceq$ between stable matchings is that of the entry on the lattice of stable matchings. Rejection processes and final rejection sets are those of the entry on the Gale–Shapley theorem. In (1)–(3), $n$ is a natural number.

1. (Cyclic preferences) Let $P = \{p_1, \dots, p_n\}$ and $Q = \{q_1, \dots, q_n\}$ have $n$ elements each and let $E = P \times Q$. For $1 \le i, j \le n$, write $r(i, j)$ for the remainder of $j - i$ on division by $n$, and define the preferences as follows.
   - $q_j \succ_{p_i} q_k$ exactly when $r(i, j) < r(i, k)$.
   - $p_i \succ_{q_j} p_h$ exactly when $r(i, j) > r(h, j)$.

   Then this is a matching market. For each integer $a$ with $0 \le a \le n - 1$, $C_a = \{(p_i, q_j) : r(i, j) = a\}$ is a stable matching, and $C_0, \dots, C_{n-1}$ are distinct. We have $C_b \preceq C_a$ exactly when $a \le b$, and $M_P = C_0$ and $M_Q = C_{n-1}$.
2. (A stable matching that is best for neither side) If $n = 3$, the stable matchings of the market in (1) are exactly $C_0$, $C_1$, $C_2$. $C_1$ is neither $M_P$ nor $M_Q$.
3. (A market in which all applicants have the same list) Let $P$ and $Q = \{q_1, \dots, q_n\}$ have $n$ elements each, let $E = P \times Q$, and let the list of every $p \in P$ be $q_1, \dots, q_n$. The preferences of the positions are arbitrary. There is only one stable matching. The final rejection set of a finished rejection process has $C(n, 2)$ elements, and every finished process that rejects one pair at a time has length $C(n, 2)$. Here $C(n, 2)$ is the number of two-element subsets of a set with $n$ elements.
4. (The roommates problem) Let $X = \{x_1, x_2, x_3, x_4\}$ have four elements, and for each $x \in X$ let a strict total order $\succ_x$ on $X - \{x\}$ be given. Let $L$ be a set of two-element subsets of $X$ such that any two distinct elements of $L$ are disjoint; if $\{x, y\} \in L$, call $y$ the partner of $x$ in $L$. For $x \ne y$, $x$ prefers $y$ to $L$ exactly when $x$ has no partner in $L$ or $x$ prefers $y$ to that partner, and $\{x, y\}$ blocks $L$ exactly when $x$ prefers $y$ to $L$ and $y$ prefers $x$ to $L$. If the list of $x_1$ is $x_2, x_3, x_4$, that of $x_2$ is $x_3, x_1, x_4$, and that of $x_3$ is $x_1, x_2, x_4$, then, whatever the list of $x_4$ is, for every such $L$ there is a set $\{x, y\}$ that blocks $L$.
:::

## 직관

(1)의 시장에서는 어떤 쌍을 보아도 한쪽이 좋아하는 만큼 다른 쪽이 싫어합니다. $p_i$의 목록에서 $q_j$ 앞에 있는 자리는 $r(i, j)$개이고, $q_j$의 목록에서 $p_i$ 앞에 있는 지원자는 $n - 1 - r(i, j)$개입니다. 모든 지원자가 목록의 $a + 1$째 자리를 얻으면 모든 자리는 목록의 $n - a$째 지원자를 얻습니다. 여기서 $p_i$가 더 좋아하는 자리로 옮기려 하면, 그 자리에게 $p_i$는 지금의 짝보다 뒤에 있는 지원자입니다. 그래서 막는 쌍이 생기지 않습니다.

(2)는 안정 매칭이 두 쪽에 가장 좋은 것 둘로 끝나지 않는다는 것을 보이는 예입니다. 거절 과정은 지원자 쪽에서 돌리거나 자리 쪽에서 돌리므로 $C_0$이나 $C_2$만 주고, 그 사이의 $C_1$은 주지 않습니다.

(3)은 반대쪽 끝입니다. 모든 지원자가 같은 자리를 좋아하므로 $q_1$은 원하는 지원자를 얻고, $q_2$는 남은 지원자 가운데 원하는 지원자를 얻고, 이렇게 이어집니다. 고를 여지가 없어 안정 매칭이 하나뿐입니다. 자리의 선호를 어떻게 잡든 거절의 횟수는 같습니다. 자리의 선호에 따라 달라질 수 있는 것은 누가 거절당하는지입니다.

(4)는 두 쪽으로 나뉘어 있다는 것이 안정 매칭의 존재에 쓰인다는 것을 보입니다. 세 사람 $x_1$, $x_2$, $x_3$이 저마다 다음 사람을 가장 좋아하고, $x_4$는 셋 모두의 목록에서 마지막입니다. $x_4$와 짝이 된 사람은 누구와라도 바꾸고 싶어 하고, 그를 가장 좋아하는 사람이 늘 있습니다.

## 증명

:::idea
(1)에서 $(p_i, q_j)$가 $C_a$를 막으면 $r(i, j) < a$이고 $r(i, j) > a$가 되어야 한다. (2)는 전단사 여섯 개를 늘어놓는다. (3)은 두 안정 매칭이 갈라지는 첫 자리를 보고, 거절된 쌍 $(p, q)$에 두 원소 집합 $\{q, M(p)\}$를 짝지어 센다. (4)는 $x_4$의 짝을 가장 좋아하는 사람을 찾는다.
:::

:::hint
(1)에서 $i$를 고정하고 $j$를 $1$부터 $n$까지 바꾸면 $r(i, j)$는 $0, \dots, n - 1$을 한 번씩 갖습니다. 나머지의 유일성으로 보이십시오.
:::

:::hint
(3)의 개수에서, 끝난 과정이 주는 매칭 $M$에 대하여 $(p, q)$가 거절된 것은 정확히 $q$가 $M(p)$보다 목록의 앞에 있을 때입니다.
:::

:::proof
"안정 매칭의 (n)"은 [[stable-matching|매칭 시장과 안정 매칭]]의 (n)을, "거절의 (n)"은 [[deferred-acceptance|게일–섀플리 정리]]의 (n)을, "격자의 (n)"은 [[stable-matching-lattice|안정 매칭의 격자]]의 (n)을 뜻한다고 하자.

**(1)의 증명.** $i$를 고정하자. $r(i, j) = r(i, k)$이면 $j - k = (j - i) - (k - i)$는 $n$의 배수이고 $-n < j - k < n$이므로 $j = k$이다. 곧 $j$에 $r(i, j)$를 대응시키는 함수는 $\{1, \dots, n\}$에서 $\{0, \dots, n - 1\}$로의 단사이다. 두 집합의 원소의 개수가 같으므로 [[image-of-finite-set|유한집합의 상]]의 2와 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 이 함수는 전단사이다. $j$를 고정하고 $i$를 바꾸어도 $h - i = (j - i) - (j - h)$를 써서 같은 결론을 얻는다. 따라서 $\succ_{p_i}$는 $Q$ 위의, $\succ_{q_j}$는 $P$ 위의 엄격한 전순서이고, 이것은 매칭 시장이다.

또 $a$를 정하면 $i$마다 $r(i, j) = a$인 $j$가 정확히 하나 있고, $j$마다 $r(i, j) = a$인 $i$가 정확히 하나 있다. 따라서 $C_a$는 $E$의 매칭이고 모든 지원자와 모든 자리가 짝을 갖는다. $a \ne b$이면 $C_a$와 $C_b$는 공통 원소가 없고 공집합이 아니므로 서로 다르다.

$(p_i, q_j) \in E$가 $C_a$를 막는다고 하자. $C_a(p_i) = q_k$라 하면 $r(i, k) = a$이고, $p_i$가 $q_j$를 $q_k$보다 좋아하므로 $r(i, j) < a$이다. $C_a(q_j) = p_h$라 하면 $r(h, j) = a$이고, $q_j$가 $p_i$를 $p_h$보다 좋아하므로 $r(i, j) > a$이다. 두 부등식은 함께 성립하지 않는다. 따라서 $C_a$는 안정 매칭이다.

격자의 (3)에 의해 $C_b \preceq C_a$인 것은 정확히 모든 $i$에서 $C_a(p_i) \succeq_{p_i} C_b(p_i)$일 때이고, 선호의 정의에 의해 정확히 $a \le b$일 때이다.

나머지는 $0$ 이상이므로 $C_0$에서 모든 지원자는 목록의 첫째 자리와 짝이다. 따라서 어느 지원자도 다른 안정 매칭을 $C_0$보다 좋아하지 않고, $C_0$은 $\preceq$의 최대 원소이다. 격자의 (6)에 의해 $C_0 = M_P$이다. 나머지는 $n - 1$ 이하이므로 $C_{n-1}$에서 모든 자리는 목록의 첫째 지원자와 짝이고, 어느 자리도 다른 안정 매칭을 $C_{n-1}$보다 좋아하지 않는다. 격자의 (7)에 의해 모든 안정 매칭 $M$에서 $C_{n-1} \preceq M$이고, 격자의 (6)에 의해 $C_{n-1} = M_Q$이다.

**(2)의 증명.** 목록은 다음과 같다.

| 지원자 | 목록 | 자리 | 목록 |
|---|---|---|---|
| $p_1$ | $q_1, q_2, q_3$ | $q_1$ | $p_2, p_3, p_1$ |
| $p_2$ | $q_2, q_3, q_1$ | $q_2$ | $p_3, p_1, p_2$ |
| $p_3$ | $q_3, q_1, q_2$ | $q_3$ | $p_1, p_2, p_3$ |

$M$이 안정 매칭이면 안정 매칭의 (8)에 의해 $p$에 $M(p)$를 대응시키는 함수는 $P$에서 $Q$로의 전단사이다. 이런 전단사는 여섯이다. $M(p_1), M(p_2), M(p_3)$을 차례로 적으면 다음과 같다.

| $M(p_1), M(p_2), M(p_3)$ | 이름이나 막는 쌍 |
|---|---|
| $q_1, q_2, q_3$ | $C_0$ |
| $q_2, q_3, q_1$ | $C_1$ |
| $q_3, q_1, q_2$ | $C_2$ |
| $q_1, q_3, q_2$ | $(p_3, q_1)$이 막는다 |
| $q_2, q_1, q_3$ | $(p_2, q_3)$이 막는다 |
| $q_3, q_2, q_1$ | $(p_1, q_2)$가 막는다 |

넷째 줄에서 $p_3$은 $q_1$을 $q_2$보다, $q_1$은 $p_3$을 $p_1$보다 좋아한다. 다섯째 줄에서 $p_2$는 $q_3$을 $q_1$보다, $q_3$은 $p_2$를 $p_3$보다 좋아한다. 여섯째 줄에서 $p_1$은 $q_2$를 $q_3$보다, $q_2$는 $p_1$을 $p_2$보다 좋아한다. 따라서 안정 매칭은 (1)의 세 개뿐이다. (1)에 의해 $M_P = C_0$이고 $M_Q = C_2$이며 셋은 서로 다르므로 $C_1$은 어느 것도 아니다.

**(3)의 증명.** 게일–섀플리 정리에 의해 안정 매칭이 있다. $M$과 $M'$이 서로 다른 안정 매칭이라 하자. 안정 매칭의 (8)에 의해 둘 다에서 모든 사람이 짝을 갖는다. $M(q_j) \ne M'(q_j)$인 $j$가 있으므로 [[well-ordering-principle|정렬 원리]]의 2에 의해 가장 작은 것을 $j$라 하고, $p = M(q_j)$, $p' = M'(q_j)$라 하자. $i < j$이면 $M'(q_i) = M(q_i) \ne p$이고, $M'(q_j) = p' \ne p$이다. 따라서 $M'(p) = q_l$이면 $l > j$이고 $p$는 $q_j$를 $M'$보다 좋아한다. $(p, q_j)$가 $M'$을 막지 않으므로 $p' \succ_{q_j} p$이다. $M$과 $M'$을 바꾸면 $p \succ_{q_j} p'$이다. 두 식은 함께 성립하지 않으므로 모순이다.

끝난 거절 과정의 끝 거절 집합을 $R$, 그 과정이 주는 매칭을 $M$이라 하자. 거절의 (3)과 안정 매칭의 (8)에 의해 $M$은 안정 매칭이고 $p$에 $M(p)$를 대응시키는 함수는 $P$에서 $Q$로의 전단사이며 $M(p) = \operatorname{fav}_R(p)$이다. 거절의 (2)의 (ii)에 의해 $(p, q) \in R$인 것은 정확히 $q \succ_p M(p)$일 때이다. $R$의 원소 $(p, q)$에 $Q$의 원소가 둘인 부분집합 $\{q, M(p)\}$를 대응시키자. $a < b$일 때 $\{q_a, q_b\}$가 $(p, q)$의 상인 것은 정확히 $q = q_a$이고 $M(p) = q_b$일 때, 곧 $q = q_a$이고 $p = M(q_b)$일 때이다. $q \succ_p M(p)$이면 $q$의 번호가 $M(p)$의 번호보다 작기 때문이다. 그리고 $(M(q_b), q_a)$는 실제로 $R$의 원소이다. 따라서 이 대응은 $R$에서 $Q$의 원소가 둘인 부분집합 전체로의 전단사이고, 유한집합의 상의 2와 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $|R| = C(n, 2)$이다.

거절할 수 있는 쌍 $(p, q)$는 $\operatorname{fav}_{R_{k-1}}(p) = q$이므로 $R_{k-1}$에 들지 않는다. 그래서 하나씩 거절하는 과정에서는 한 단계마다 거절 집합의 원소가 정확히 하나씩 늘고, 길이는 $|R| = C(n, 2)$이다.

**(4)의 증명.** $L$에서 짝이 없는 사람이 둘 이상이면, 그 가운데 서로 다른 $x$와 $y$는 서로를 $L$보다 좋아하므로 $\{x, y\}$가 $L$을 막는다. 짝이 있는 사람의 수는 짝수이고 $X$의 원소는 넷이므로, 그렇지 않은 경우에는 네 사람이 모두 짝을 갖는다.

이때 $x_4$의 짝은 $x_1$, $x_2$, $x_3$ 가운데 하나이다. 그것을 $x$라 하자. $x_1$, $x_2$, $x_3$의 목록의 첫째는 각각 $x_2$, $x_3$, $x_1$이므로, 셋 가운데 $x$를 목록의 첫째로 갖는 사람 $y$가 있고 $y \ne x$이다. $x$의 짝이 $x_4$이므로 $y$의 짝은 $x$가 아니다. $y$는 목록의 첫째인 $x$를 자기 짝보다 좋아한다. $x$의 목록에서 $x_4$는 마지막이므로 $x$는 $y$를 $x_4$보다 좋아한다. 따라서 $\{x, y\}$가 $L$을 막는다.
:::

## 예시와 반례

:::example[목록이 모두 같은 네 지원자의 거절 과정]
$n = 4$이고 모든 지원자의 목록이 $q_1, q_2, q_3, q_4$이며 자리의 목록이 다음과 같다고 합시다.

| 자리 | 목록 |
|---|---|
| $q_1$ | $p_3, p_1, p_2, p_4$ |
| $q_2$ | $p_3, p_2, p_4, p_1$ |
| $q_3$ | $p_2, p_3, p_1, p_4$ |
| $q_4$ | $p_1, p_2, p_3, p_4$ |

거절할 수 있는 쌍을 단계마다 모두 거절합니다. 가운데 칸은 $p_1, p_2, p_3, p_4$의 남은 첫째 자리입니다.

| 단계 | 남은 첫째 자리 | 거절하는 쌍 |
|---|---|---|
| 1 | $q_1, q_1, q_1, q_1$ | $(p_1, q_1)$, $(p_2, q_1)$, $(p_4, q_1)$ |
| 2 | $q_2, q_2, q_1, q_2$ | $(p_1, q_2)$, $(p_4, q_2)$ |
| 3 | $q_3, q_2, q_1, q_3$ | $(p_4, q_3)$ |
| 끝 | $q_3, q_2, q_1, q_4$ | 없음 |

거절된 쌍은 모두 $3 + 2 + 1 = 6 = C(4, 2)$개입니다. 하나뿐인 안정 매칭은 $\{(p_3, q_1), (p_2, q_2), (p_1, q_3), (p_4, q_4)\}$입니다.
:::

:::example[네 사람씩의 순환 선호에서 두 매칭 합치기]
$n = 4$인 (1)의 시장에서 $p_2$의 목록은 $q_2, q_3, q_4, q_1$이고 $q_1$의 목록은 $p_2, p_3, p_4, p_1$입니다. $C_1$과 $C_2$는 다음과 같습니다.
$$
\begin{aligned}
C_1 = \{&(p_1, q_2), (p_2, q_3), \\
&(p_3, q_4), (p_4, q_1)\} \\
C_2 = \{&(p_1, q_3), (p_2, q_4), \\
&(p_3, q_1), (p_4, q_2)\}
\end{aligned}
$$
$C_1$에서는 지원자가 모두 목록의 둘째 자리와, 자리가 모두 목록의 셋째 지원자와 짝입니다. $C_2$에서는 거꾸로 지원자가 셋째 자리와, 자리가 둘째 지원자와 짝입니다. 지원자마다 더 좋은 쪽을 고르면 $C_1$이므로 $C_1 \vee C_2 = C_1$이고, $C_1 \wedge C_2 = C_2$입니다. 두 매칭 모두 $M_P = C_0$과도 $M_Q = C_3$과도 다릅니다.
:::

:::counterexample[자리의 목록 하나를 바꾼 순환 선호]
(2)의 셋이라는 수는 두 쪽의 목록이 맞물려 있다는 것에서 나옵니다. (2)의 시장에서 $q_1$의 목록만 $p_1, p_2, p_3$으로 바꾸면 $C_1$과 $C_2$는 더는 안정 매칭이 아닙니다. $p_1$은 $q_1$을 목록의 첫째로 두고 $q_1$도 $p_1$을 첫째로 두므로, 둘이 짝이 아닌 매칭은 $(p_1, q_1)$이 막습니다. $C_0$은 지원자가 모두 목록의 첫째 자리를 얻으므로 여전히 안정 매칭입니다.
:::

## 확인 질문

:::check[(4)에서 $x_4$를 빼고 $x_1$, $x_2$, $x_3$만 남기면 막는 쌍이 없는 매칭이 있습니까?]
없습니다. 목록에서 $x_4$를 지우면 $x_1$은 $x_2, x_3$, $x_2$는 $x_3, x_1$, $x_3$은 $x_1, x_2$입니다. 셋 가운데 적어도 한 사람은 짝이 없습니다. 셋 모두 짝이 없으면 아무 둘이나 막습니다. 두 사람이 짝이면 남은 한 사람을 $x$라 합시다. $x$를 목록의 첫째로 갖는 사람 $y$는 $x$를 지금의 짝보다 좋아하고, $x$는 짝이 없으므로 $\{x, y\}$가 막습니다.
:::

:::check[(3)의 시장에서 $M_P$와 $M_Q$는 어떤 관계입니까?]
같습니다. 안정 매칭이 하나뿐이므로 [[proposer-optimal-stable-matching|제안하는 쪽에 가장 좋은 안정 매칭]]의 (4)의 (ii)에 의해 $M_P = M_Q$입니다.
:::
