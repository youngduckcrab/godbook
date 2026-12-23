---
title: 혼합 지배와 최적 대응
title_en: Dominance by Mixed Strategies and Best Responses
aliases: [혼합 지배, 혼합 전략에 의한 강한 지배, 최적 대응이 되지 못하는 전략, 피어스의 보조정리, dominance by a mixed strategy, strictly dominated by a mixed strategy, never best response, Pearce's lemma]
kind: theorem
proof: full
field: game-theory
msc: ["91A10", "91A05"]
level: undergrad
summary: 순수 전략이 어떤 혼합 전략보다 언제나 이득이 작을 때 혼합 지배된다고 한다. 혼합 지배되는 전략은 어떤 최적 대응에서도 확률을 갖지 않는다. 두 사람 게임에서는 거꾸로 혼합 지배되지 않는 전략이 상대의 어떤 혼합 전략에 대한 최적 대응임을 최소최대 정리로 증명하고, 세 사람이면 그렇지 않은 게임이 있음을 보인다.
requires: [strategic-form-game, pure-nash-equilibrium, dominated-strategy, mixed-extension-of-a-game, mixed-nash-equilibrium-criterion, entropy-of-a-finite-distribution, sum-over-a-finite-set, finite-product-of-reals, matrix, matrix-game, matrix-vector-product, transpose, minimax-theorem-for-matrix-games, componentwise-order-on-rn, finite-set, injective-surjective-bijective, inverse-function, order-properties-of-reals]
sources:
  - ref: apt-strategic-games
    loc: "5 Iterated elimination of strategies II, p.14; 5.3 Rationalizability, p.16–17; 5.4 A comparison between the introduced notions, Theorem 5.9, Theorem 5.10, p.18–19"
    checked: original
    note: "p.14 의 'strictly dominated by a mixed strategy' 가 이 항목의 혼합 지배이고, 순수 전략으로는 강하게 지배되지 않지만 반씩 섞은 것으로 지배되는 3 × 2 게임의 예가 있다((1)의 (iii)과 같은 발상). Theorem 5.9 (i)가 (6)의 뜻이고, 출처는 분리 초평면 정리로 증명한다. 이 항목은 행렬 게임의 최소최대 정리로 증명한다. p.17 은 상대들의 전략의 짝 전체 위의 확률분포를 'correlated beliefs' 라 부른다. (5)의 q 가 그것이다."
  - ref: bonanno-game-theory
    loc: "5.3절, p.199; 5.4절, Table 5.8 과 Theorem 5.3, p.201, Definition 5.6 과 그 앞의 문단, p.202, Remark 5.5, p.204; Exercise 5.13, 5.14, p.210–211"
    checked: original
    note: "Theorem 5.3 은 두 사람 게임에서 (6)을 진술한다(증명은 없다). 출처는 'When the number of players is 3 or more' 일 때 미묘한 점이 있다며 Exercise 5.14 를 가리킨다. (7)은 그 연습문제와 같은 발상이다. 게임은 다르고, 출처는 넓이의 그림을 그려 답하게 하고 이 항목은 식으로 계산한다. 예시 '혼합 지배의 경계에 있는 행' 은 p.199 에서 세 순수 전략의 이득을 상대의 확률의 함수로 견주는 것과 같은 방법이다. 첫째 확인 질문은 Exercise 5.13 과 같은 발상이다. 출처는 지배되는 전략을 되풀이해 지우고 남은 두 전략에 대하여 묻는다."
  - ref: knight-game-theory-course
    loc: "Chapter 3 - Dominance, Content/Chapter_03-Dominance.md:40–47; Chapter 4 - Best Responses, Content/Chapter_04-Best_Responses.md:102–166, Theorem of equality in 2 player games 와 Theorem of inclusion in N player games, Content/Chapter_04-Best_Responses.md:168–187; Homework 1, Homework/Homework_1.md:56–74"
    checked: original
    note: "출처는 두 정리를 증명 없이 적는다. 앞의 것이 (6), 뒤의 것이 (3)의 (i)에 해당한다. 3장은 혼합 전략으로 강하게 지배된다는 것을 정의하고, 4장의 줄 102–166 은 최적 대응이 되는 전략의 집합과 지배되지 않는 전략의 집합을 정의한다. Homework 1 의 문제 6 은 2 × 2 게임에서 (6)을 증명하는 문제이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[strategic-form-game|전략형 게임]] 가운데 유한 게임 하나와 그 [[mixed-extension-of-a-game|혼합 확장]]을 그 두 항목의 기호로 쓴다. 곧 사람의 집합은 $I = \{1, \dots, N\}$, 전략의 집합은 $S_1, \dots, S_N$, 혼합 전략 프로필 전체의 집합은 $X$이고, $S_{-i}$, $X_{-i}$, $\operatorname{PM}(S_i)$, $\operatorname{supp}$, $\delta_a$, $\delta(t)$, $m_r$도 그 항목들의 것이다. 최적 대응은 [[pure-nash-equilibrium|최적 대응과 순수 내시 균형]]의 것을 혼합 확장에 쓴 것이고, 혼합 내시 균형은 [[mixed-nash-equilibrium-criterion|혼합 내시 균형과 그 판정]]의 것이다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

**혼합 지배.** $i \in I$, $a \in S_i$, $y \in \operatorname{PM}(S_i)$라 하자. 모든 $t \in S_{-i}$에서
$$
u_i(a, t) < u_i(y, \delta(t))
$$
일 때 $y$가 $a$를 **혼합 지배한다**(dominates as a mixed strategy)고 하고, 그런 $y$가 있을 때 $a$가 **혼합 지배된다**고 한다. "강하게 지배한다"는 [[dominated-strategy|지배되는 전략과 우월 전략]]의 것으로, 한 게임의 전략 둘 사이의 말이다. 처음 게임에서는 순수 전략 둘 사이의 말이고, 혼합 지배는 혼합 전략과 순수 전략 사이의 말이다.

다음이 성립한다. $i \in I$, $a, b \in S_i$, $y \in \operatorname{PM}(S_i)$이다.

1. (강하게 지배한다는 말과의 관계)
   - (i) $\delta_b$가 $a$를 혼합 지배하는 것은 정확히 처음 게임에서 $b$가 $a$를 강하게 지배할 때이다. 따라서 강하게 지배되는 순수 전략은 혼합 지배된다.
   - (ii) $N = 1$이면 거꾸로 혼합 지배되는 순수 전략은 강하게 지배된다.
   - (iii) $N = 2$이면 (i)의 둘째 문장의 역이 성립하지 않는 게임이 있다. 행렬
     $$
     A = \begin{pmatrix} 3 & 0 \\ 0 & 3 \\ 1 & 1 \end{pmatrix}
     $$
     과 아무 $3 \times 2$ [[matrix|행렬]] $B$로 적은 게임에서 사람 $1$의 전략 $3$은 강하게 지배되지 않지만 $\bigl(\frac{1}{2}, \frac{1}{2}, 0\bigr)$이 $3$을 혼합 지배한다.
2. (남이 섞을 때) $y$가 $a$를 혼합 지배하는 것은 정확히 모든 $r \in X_{-i}$에서 $u_i(\delta_a, r) < u_i(y, r)$일 때, 곧 전략형 게임인 혼합 확장에서 $y$가 $\delta_a$를 강하게 지배할 때이다.
3. (최적 대응) $a$가 혼합 지배된다고 하자.
   - (i) $z \in \operatorname{PM}(S_i)$가 어떤 $r \in X_{-i}$에 대한 최적 대응이면 $z(a) = 0$이다. 특히 $\delta_a$는 어떤 $r$에 대해서도 최적 대응이 아니다.
   - (ii) 모든 혼합 내시 균형 $x$에서 $x_i(a) = 0$이다.
4. (자기를 빼고 지배하기) $y$가 $a$를 혼합 지배하면 $y(a) < 1$이고,
   $$
   z = \frac{1}{1 - y(a)}\bigl(y - y(a)\delta_a\bigr)
   $$
   는 $a$를 혼합 지배하는 $\operatorname{PM}(S_i)$의 원소이며 $z(a) = 0$이다. 특히 $a$가 혼합 지배되면 $S_i$에 $a$와 다른 원소가 있다.
5. (혼합 지배되지 않는 전략) $a$가 혼합 지배되지 않는 것은 정확히, 모든 $b \in S_i$에서
   $$
   \begin{aligned}
   &\sum_{t \in S_{-i}} q(t)\,u_i(b, t) \\
   &\quad \le \sum_{t \in S_{-i}} q(t)\,u_i(a, t)
   \end{aligned}
   $$
   인 $q \in \operatorname{PM}(S_{-i})$가 있을 때이다.
6. (두 사람) $N = 2$이면, $a$가 혼합 지배되지 않는 것은 정확히 $\delta_a$가 어떤 $r \in X_{-i}$에 대한 최적 대응일 때이다.
7. (세 사람) (6)은 $N = 3$에서 성립하지 않는다. $S_1 = \{1, 2, 3, 4\}$, $S_2 = S_3 = \{1, 2\}$이고 $u_1(j, k, l)$의 값이

   | | $1$ | $2$ | $3$ | $4$ |
   |---|---|---|---|---|
   | $(1, 1)$ | $1$ | $-1$ | $-1$ | $0$ |
   | $(2, 2)$ | $-1$ | $1$ | $-1$ | $0$ |
   | $(1, 2)$ | $0$ | $0$ | $2$ | $0$ |
   | $(2, 1)$ | $0$ | $0$ | $2$ | $0$ |

   이라 하자(행은 $(k, l)$, 열은 $j$이고 $u_2$, $u_3$은 아무 함수이다). 사람 $1$의 전략 $4$는 혼합 지배되지 않지만, $\delta_4$는 어떤 $r \in X_{-1}$에 대해서도 최적 대응이 아니다.
:::

:::english
We take a finite game among the strategic form games together with its mixed extension, and use the notation of those two entries. Thus the set of players is $I = \{1, \dots, N\}$, the sets of strategies are $S_1, \dots, S_N$, the set of all mixed strategy profiles is $X$, and $S_{-i}$, $X_{-i}$, $\operatorname{PM}(S_i)$, $\operatorname{supp}$, $\delta_a$, $\delta(t)$, $m_r$ are also as in those entries. Best responses are those of the entry on best responses and pure Nash equilibria, applied to the mixed extension, and mixed Nash equilibria are those of the entry on mixed Nash equilibria and a criterion for them. Sums are sums over finite sets.

**Dominance by a mixed strategy.** Let $i \in I$, $a \in S_i$ and $y \in \operatorname{PM}(S_i)$. If
$$
u_i(a, t) < u_i(y, \delta(t))
$$
for every $t \in S_{-i}$, we say that $y$ **dominates $a$ as a mixed strategy**, and if there is such a $y$ we say that $a$ is **dominated by a mixed strategy**. "Strictly dominates" is that of the entry on dominated and dominant strategies, and is said of two strategies of one game. In the original game it is said of two pure strategies, while dominance by a mixed strategy is said of a mixed strategy and a pure strategy.

The following hold. Here $i \in I$, $a, b \in S_i$ and $y \in \operatorname{PM}(S_i)$.

1. (Relation to strict dominance)
   - (i) $\delta_b$ dominates $a$ as a mixed strategy exactly when $b$ strictly dominates $a$ in the original game. Hence a strictly dominated pure strategy is dominated by a mixed strategy.
   - (ii) If $N = 1$, then conversely a pure strategy dominated by a mixed strategy is strictly dominated.
   - (iii) For $N = 2$ there is a game in which the converse of the second sentence of (i) fails. In the game written with the matrix
     $$
     A = \begin{pmatrix} 3 & 0 \\ 0 & 3 \\ 1 & 1 \end{pmatrix}
     $$
     and any $3 \times 2$ matrix $B$, the strategy $3$ of player $1$ is not strictly dominated, but $\bigl(\frac{1}{2}, \frac{1}{2}, 0\bigr)$ dominates $3$ as a mixed strategy.
2. (When the others mix) $y$ dominates $a$ as a mixed strategy exactly when $u_i(\delta_a, r) < u_i(y, r)$ for every $r \in X_{-i}$, that is, when $y$ strictly dominates $\delta_a$ in the mixed extension, which is a strategic form game.
3. (Best responses) Let $a$ be dominated by a mixed strategy.
   - (i) If $z \in \operatorname{PM}(S_i)$ is a best response to some $r \in X_{-i}$, then $z(a) = 0$. In particular $\delta_a$ is not a best response to any $r$.
   - (ii) $x_i(a) = 0$ for every mixed Nash equilibrium $x$.
4. (Dominating without using the strategy itself) If $y$ dominates $a$ as a mixed strategy, then $y(a) < 1$, and
   $$
   z = \frac{1}{1 - y(a)}\bigl(y - y(a)\delta_a\bigr)
   $$
   is an element of $\operatorname{PM}(S_i)$ that dominates $a$ as a mixed strategy and has $z(a) = 0$. In particular, if $a$ is dominated by a mixed strategy, then $S_i$ has an element different from $a$.
5. (Strategies not dominated by a mixed strategy) $a$ is not dominated by a mixed strategy exactly when there is a $q \in \operatorname{PM}(S_{-i})$ such that for every $b \in S_i$
   $$
   \begin{aligned}
   &\sum_{t \in S_{-i}} q(t)\,u_i(b, t) \\
   &\quad \le \sum_{t \in S_{-i}} q(t)\,u_i(a, t).
   \end{aligned}
   $$
6. (Two players) If $N = 2$, then $a$ is not dominated by a mixed strategy exactly when $\delta_a$ is a best response to some $r \in X_{-i}$.
7. (Three players) (6) fails for $N = 3$. Let $S_1 = \{1, 2, 3, 4\}$, $S_2 = S_3 = \{1, 2\}$, and let the values of $u_1(j, k, l)$ be

   | | $1$ | $2$ | $3$ | $4$ |
   |---|---|---|---|---|
   | $(1, 1)$ | $1$ | $-1$ | $-1$ | $0$ |
   | $(2, 2)$ | $-1$ | $1$ | $-1$ | $0$ |
   | $(1, 2)$ | $0$ | $0$ | $2$ | $0$ |
   | $(2, 1)$ | $0$ | $0$ | $2$ | $0$ |

   (the rows are $(k, l)$, the columns are $j$, and $u_2$, $u_3$ are arbitrary functions). The strategy $4$ of player $1$ is not dominated by a mixed strategy, but $\delta_4$ is not a best response to any $r \in X_{-1}$.
:::

## 직관

어떤 순수 전략도 $a$보다 늘 낫지는 않은데, 둘을 섞으면 늘 나을 수 있습니다. (1)의 (iii)의 표에서 첫째 행은 상대가 첫째 열을 고를 때만, 둘째 행은 둘째 열을 고를 때만 셋째 행보다 낫습니다. 반씩 섞으면 상대가 무엇을 고르든 이득이 $\frac{3}{2}$이고, 셋째 행의 $1$보다 큽니다.

정의는 남이 순수 전략을 쓰는 경우만 봅니다. 남이 섞을 때의 이득은 그런 경우들의 가중평균이므로, 경우마다 작으면 평균도 작습니다. (2)가 그 말이고, 그래서 혼합 지배되는 전략은 균형을 찾을 때 확률을 $0$으로 두어도 됩니다.

(6)은 그 역입니다. $a$가 남의 어떤 혼합 전략에 대해서도 최적 대응이 아니라고 합시다. 남의 전략마다 $a$보다 나은 것이 있기는 하지만, 남의 전략에 따라 다른 것일 수 있습니다. 그런데도 남의 전략과 무관하게 $a$보다 늘 나은 혼합 전략 하나가 있다는 것이 (6)의 내용입니다. "상대마다 하나씩"을 "하나로 모두"로 바꾸는 이 일을 최소최대 정리가 합니다.

사람이 셋이면 사정이 달라집니다. 최소최대 정리가 주는 것은 남들의 전략의 짝 전체 위의 확률 $q$인데, 남들이 저마다 독립으로 섞어서는 만들 수 없는 $q$가 있습니다. (7)의 표에서 전략 $4$는 사람 $2$와 $3$이 늘 같은 것을 고르고 $(1, 1)$과 $(2, 2)$가 반씩 나올 때는 가장 좋은 전략 가운데 하나입니다. 그러나 두 사람이 독립으로 섞어 $(1, 1)$과 $(2, 2)$의 확률을 같게 하면 서로 다른 것을 고르는 일도 자주 생기고, 그때는 전략 $3$이 더 좋습니다.

## 증명

:::idea
$a$와 견준 이득의 차 $u_i(b, t) - u_i(a, t)$를 성분으로 하는 행렬 게임을 만든다. 게임의 값이 양수이면 행 쪽의 혼합 전략이 $a$를 혼합 지배하고, $0$ 이하이면 열 쪽의 혼합 전략이 (5)의 $q$가 된다.
:::

:::hint
$u_i(y, r) - u_i(\delta_a, r)$를 $t \in S_{-i}$에 대한 합으로 적어 보세요. 혼합 확장에 그런 식이 있습니다.
:::

:::hint
(5)에서 $S_i$를 행, $S_{-i}$를 열로 하는 행렬을 만들면, 행 쪽의 혼합 전략과 열 쪽의 혼합 전략은 각각 무엇에 해당합니까?
:::

:::hint
(7)에서 사람 $2$, $3$이 전략 $1$을 고를 확률을 $\lambda$, $\mu$라 하고, 전략 $1$과 $2$의 이득이 모두 $0$ 이하일 조건을 구해 보세요.
:::

:::proof
**(1).** (i) 게임의 혼합 확장의 (2)의 (ii)와 (iii)에 의해 $u_i(\delta_b, \delta(t)) = u_i(\delta((b, t))) = u_i(b, t)$이므로 두 조건이 같다. (ii) $N = 1$이면 전략형 게임의 (3)에 의해 $S_{-1} = \{\emptyset\}$이다. $y$가 $a$를 혼합 지배하면 혼합 확장의 (5)의 (iii)에 의해 $u_1(y, \delta(\emptyset)) \le u_1(\delta_b, \delta(\emptyset)) = u_1(b, \emptyset)$인 $b$가 있고, $u_1(a, \emptyset) < u_1(b, \emptyset)$이므로 $b$가 $a$를 강하게 지배한다. (iii) $y = \bigl(\frac{1}{2}, \frac{1}{2}, 0\bigr)$이면 $A^T y = \bigl(\frac{3}{2}, \frac{3}{2}\bigr)$이므로 혼합 확장의 (3)의 (ii)에 의해 두 열에서 모두 $y$의 이득은 $\frac{3}{2} > 1$이다. 행 $1$은 열 $2$에서, 행 $2$는 열 $1$에서 $0 < 1$이므로 어느 것도 행 $3$을 강하게 지배하지 않는다.

**(2).** $r \in X_{-i}$이면 혼합 확장의 (3)의 (ii), (iii)과 유한집합 위의 합의 (4)의 (i)에 의해
$$
\begin{aligned}
&u_i(y, r) - u_i(\delta_a, r) \\
&= \sum_{t \in S_{-i}} m_r(t)\bigl(u_i(y, \delta(t)) - u_i(a, t)\bigr)
\end{aligned}
$$
이다. $y$가 $a$를 혼합 지배하면 항은 모두 $0$ 이상이고, $m_r \in \operatorname{PM}(S_{-i})$이므로 $m_r(t_0) > 0$인 $t_0$의 항은 양수이다. 유한집합 위의 합의 (1)의 (iii)과 (5)의 (iii)에 의해 합은 양수이다. 거꾸로 모든 $r$에서 부등식이 성립하면, $t \in S_{-i}$마다 $r = \delta(t)$로 두고 $u_i(\delta_a, \delta(t)) = u_i(a, t)$를 쓴다.

**(3).** (i) $y$가 $a$를 혼합 지배한다고 하자. (2)와 혼합 내시 균형과 그 판정의 (1)의 (i)에 의해 $u_i(\delta_a, r) < u_i(y, r) \le M_i(r)$이다. 여기서 $M_i(r)$는 그 항목의 것으로 순수 전략마다의 이득의 최댓값이다. $z$가 $r$에 대한 최적 대응이면 그 (1)의 (ii)의 (c)에 의해 $a \notin \operatorname{supp} z$이다. $\delta_a(a) = 1$이므로 $\delta_a$는 최적 대응이 아니다. (ii) $x$가 혼합 내시 균형이면 $x_i$는 $x_{-i}$에 대한 최적 대응이다.

**(4).** $y(a) = 1$이면 $y$의 값의 합이 $1$이고 값이 $0$ 이상이므로 $y = \delta_a$이다. 그러면 $u_i(y, \delta(t)) = u_i(a, t)$가 되어 어긋난다. 따라서 $y(a) < 1$이다. $z$의 값은 $a$에서 $0$이고 $b \ne a$에서 $\frac{y(b)}{1 - y(a)} \ge 0$이며 합은 $\frac{1 - y(a)}{1 - y(a)} = 1$이므로 $z \in \operatorname{PM}(S_i)$이다. $y = (1 - y(a))z + y(a)\delta_a$이므로 혼합 확장의 (4)에 의해 $t \in S_{-i}$이면
$$
\begin{aligned}
&u_i(y, \delta(t)) - u_i(a, t) \\
&= (1 - y(a)) \\
&\quad \cdot \bigl(u_i(z, \delta(t)) - u_i(a, t)\bigr)
\end{aligned}
$$
이다. 왼쪽이 양수이고 $1 - y(a) > 0$이므로 $u_i(a, t) < u_i(z, \delta(t))$이다. $z(a) = 0$이고 $z$의 값의 합이 $1$이므로 $z(b) > 0$인 $b \ne a$가 있다.

**(5).** $y \in \operatorname{PM}(S_i)$, $q \in \operatorname{PM}(S_{-i})$일 때, 혼합 확장의 (3)의 (ii)와 유한집합 위의 합의 (7), (4)의 (i)에 의해
$$
\begin{aligned}
&\sum_{t \in S_{-i}} q(t)\,u_i(y, \delta(t)) \\
&= \sum_{b \in S_i} y(b) \sum_{t \in S_{-i}} q(t)\,u_i(b, t)
\end{aligned}
$$
이다.

*$q$가 있으면 혼합 지배되지 않는다.* $q$가 적힌 조건을 만족하고 $y$가 $a$를 혼합 지배한다고 하자. $q(t_0) > 0$인 $t_0$이 있으므로 (2)의 증명과 같은 논법으로 왼쪽은 $\sum_{t} q(t)\,u_i(a, t)$보다 크다. 한편 오른쪽은 조건과 $y(b) \ge 0$, $\sum_b y(b) = 1$에 의해 그 수 이하이다. 이것은 어긋난다.

*혼합 지배되지 않으면 $q$가 있다.* $m = |S_i|$, $n = |S_{-i}|$라 하고 전단사 $h : \{1, \dots, m\} \to S_i$와 $l : \{1, \dots, n\} \to S_{-i}$를 잡는다. $(j, k)$ 성분이
$$
d_{j,k} = u_i(h(j), l(k)) - u_i(a, l(k))
$$
인 $m \times n$ 행렬을 $D$라 하자. [[minimax-theorem-for-matrix-games|행렬 게임의 최소최대 정리]]의 (1)에 의해 $Dx^* \le v\mathbf{1}_m$이고 $D^T y^* \ge v\mathbf{1}_n$인 실수 $v$와 $x^* \in \operatorname{Mix}_n$, $y^* \in \operatorname{Mix}_m$이 있다. [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 (2)에 의해 $y = y^* \circ h^{-1}$은 $\operatorname{PM}(S_i)$의, $q = x^* \circ l^{-1}$은 $\operatorname{PM}(S_{-i})$의 원소이다. $y^*$의 값의 합이 $1$이므로 유한집합 위의 합의 (3)과 혼합 확장의 (3)의 (ii)에 의해 모든 $k$에서
$$
\begin{aligned}
&(D^T y^*)_k = \sum_{j=1}^{m} y^*_j\,d_{j,k} \\
&= u_i(y, \delta(l(k))) - u_i(a, l(k))
\end{aligned}
$$
이다. $v > 0$이면 이 수가 모든 $k$에서 양수이므로 $y$가 $a$를 혼합 지배한다. 따라서 $v \le 0$이다. $b = h(j)$이면 같은 까닭으로
$$
\begin{aligned}
&\sum_{t \in S_{-i}} q(t)\bigl(u_i(b, t) - u_i(a, t)\bigr) \\
&\quad = (Dx^*)_j \le v \le 0
\end{aligned}
$$
이고, 이것이 적힌 조건이다.

**(6).** $i$가 아닌 사람을 $j$라 하자. $S_{-i}$의 원소는 $\{j\}$ 위의 함수이고, $t$를 $t(j)$로 보내는 함수 $S_{-i} \to S_j$는 전단사이다. $r \in X_{-i}$이면 $m_r(t)$는 $i$번째 항이 $1$이고 $j$번째 항이 $r_j(t(j))$인 길이 $2$인 열의 곱이므로 $m_r(t) = r_j(t(j))$이다. 따라서 $q \in \operatorname{PM}(S_{-i})$마다 $r_j(t(j)) = q(t)$로 정한 $r_j$는 $\operatorname{PM}(S_j)$의 원소이고 $m_r = q$인 $r \in X_{-i}$가 있다. 또 모든 $r \in X_{-i}$에서 $m_r \in \operatorname{PM}(S_{-i})$이다. 혼합 확장의 (3)의 (ii)에 의해 $\sum_t m_r(t)\,u_i(b, t) = u_i(\delta_b, r)$이므로, (5)의 조건은 모든 $b$에서 $u_i(\delta_b, r) \le u_i(\delta_a, r)$인 $r \in X_{-i}$가 있다는 말이다. 혼합 내시 균형과 그 판정의 (1)의 (ii)에 의해 이것은 $\delta_a$가 그 $r$에 대한 최적 대응이라는 말이다.

**(7).** *혼합 지배되지 않는다.* $(1, 1)$과 $(2, 2)$에서 $\frac{1}{2}$, 나머지에서 $0$인 $q$를 잡으면 $\sum_t q(t)\,u_1(j, t)$는 $j = 1, 2, 3, 4$에서 차례로 $0$, $0$, $-1$, $0$이다. (5)에 의해 전략 $4$는 혼합 지배되지 않는다.

*최적 대응이 아니다.* $r \in X_{-1}$이라 하고 $\lambda = r_2(1)$, $\mu = r_3(1)$로 두자. $\delta_4$가 $r$에 대한 최적 대응이라면 $u_1(\delta_4, r) = 0$이므로 $j = 1, 2, 3$에서 $u_1(\delta_j, r) \le 0$이다.
$$
\begin{aligned}
u_1(\delta_1, r) &= \lambda\mu - (1 - \lambda)(1 - \mu) \\
&= \lambda + \mu - 1
\end{aligned}
$$
이고 $u_1(\delta_2, r)$는 그 음수배이므로 $\lambda + \mu = 1$이다. $\mu = 1 - \lambda$를 넣으면
$$
\begin{aligned}
&u_1(\delta_3, r) \\
&= -2\lambda(1 - \lambda) + 2\bigl(\lambda^2 + (1 - \lambda)^2\bigr) \\
&= 6\lambda^2 - 6\lambda + 2 \\
&= 6\bigl(\lambda - \tfrac{1}{2}\bigr)^2 + \tfrac{1}{2} > 0
\end{aligned}
$$
이 되어 어긋난다.
:::

## 예시와 반례

:::example[혼합 지배의 경계에 있는 행]
(1)의 (iii)의 $A$에서 셋째 행만 $(2, 1)$로 바꾸어 봅시다. $y = (y_1, y_2, 0)$이 셋째 행을 혼합 지배하려면 $3y_1 > 2$이고 $3y_2 > 1$이어야 하는데, 더하면 $3 > 3$이 되어 그럴 수 없습니다. (4)에 의해 셋째 성분이 $0$인 것만 보면 되므로 셋째 행은 혼합 지배되지 않습니다. (6)에 의해 셋째 행이 최적 대응이 되는 상대의 혼합 전략이 있습니다. $x = \bigl(\frac{1}{2}, \frac{1}{2}\bigr)$이면 세 행의 이득이 모두 $\frac{3}{2}$이므로 이것이 그런 $x$입니다.
:::

:::example[세 사람 게임에서 전략 하나를 뺄 때]
(7)의 표에서 전략 $3$을 빼고 $S_1 = \{1, 2, 4\}$로 하면 전략 $4$는 최적 대응이 됩니다. 사람 $2$와 $3$이 모두 $\bigl(\frac{1}{2}, \frac{1}{2}\bigr)$을 쓰면 전략 $1$과 $2$의 이득이 $\lambda + \mu - 1 = 0$과 그 음수배 $0$이기 때문입니다.
:::

:::counterexample[남의 전략마다 더 좋은 순수 전략이 있을 때]
상대의 순수 전략마다 $a$보다 나은 순수 전략이 있다는 것만으로는 $a$가 혼합 지배되지 않을 수 있습니다. (1)의 (iii)의 $A$에서 셋째 행을 $(2, 2)$로 바꾸면, 열 $1$에서는 행 $1$이, 열 $2$에서는 행 $2$가 더 좋습니다. 그러나 $x = \bigl(\frac{1}{2}, \frac{1}{2}\bigr)$에서 세 행의 이득은 $\frac{3}{2}$, $\frac{3}{2}$, $2$이므로 셋째 행이 최적 대응이고, (3)에 의해 혼합 지배되지 않습니다.
:::

## 확인 질문

:::check[확률이 양수인 순수 전략이 모두 혼합 지배되지 않으면, 그 혼합 전략은 어떤 $r$에 대한 최적 대응입니까?]
아닐 수 있습니다. 바로 위의 게임에서 $y = \bigl(\frac{1}{2}, \frac{1}{2}, 0\bigr)$을 봅시다. 행 $1$은 $x = e_1$에 대한, 행 $2$는 $x = e_2$에 대한 최적 대응이므로 둘 다 혼합 지배되지 않습니다. 그러나 $y$의 이득은 두 열에서 모두 $\frac{3}{2}$이고 행 $3$의 이득은 늘 $2$이므로, $y$는 어떤 $x$에 대해서도 최적 대응이 아닙니다.
:::

:::check[한 사람의 이득이 상수함수이면 그 사람의 어떤 순수 전략이 혼합 지배됩니까?]
어느 것도 혼합 지배되지 않습니다. 이득이 늘 같은 수 $c$이면 가중평균도 $c$이므로 $c < c$가 되어야 하기 때문입니다.
:::
