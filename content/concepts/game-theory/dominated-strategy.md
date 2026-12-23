---
title: 지배되는 전략과 우월 전략
title_en: Dominated and Dominant Strategies
aliases: [지배되는 전략, 강하게 지배한다, 약하게 지배한다, 우월 전략, 강한 지배, 약한 지배, 죄수의 딜레마, dominated strategy, strict dominance, weak dominance, dominant strategy]
kind: definition
field: game-theory
msc: ["91A10"]
level: undergrad
summary: 남이 무엇을 고르든 이득이 더 큰 전략이 있을 때 강하게 지배된다고 하고, 늘 작지 않으면서 한 번은 더 클 때 약하게 지배된다고 한다. 남이 무엇을 고르든 최적 대응인 전략을 우월 전략이라 한다. 두 관계가 엄격한 부분순서라는 것, 순수 내시 균형과의 관계, 우월 전략으로 된 균형보다 모든 사람의 이득이 큰 프로필이 있는 예, 행렬의 행의 비교와의 관계를 증명한다.
requires: [partial-order, real-order-axioms, order-properties-of-reals, finite-set, subset-of-finite-set, image-of-finite-set, maximum-of-finite-set, matrix, componentwise-order-on-rn, optimal-strategies-and-saddle-points, strategic-form-game, pure-nash-equilibrium]
sources:
  - ref: apt-strategic-games
    loc: "2 Basic concepts, p.2–4, Note 2.1, p.4; 3.1 Elimination of strictly dominated strategies, Theorem 3.2, p.6, Example 3.5, p.7; 5.4 A comparison between the introduced notions, p.18"
    checked: original
    note: "강하게·약하게 지배한다는 정의가 p.3 에 있다. 출처는 모든 경우에 이득이 작지 않다는 조건만 있는 'dominates' 도 따로 두고, 다른 모든 전략을 그 뜻으로 지배하는 전략을 'dominant strategy' 라 한다. 이 항목의 우월 전략이 그것과 같은 조건이다. (4)의 (iii)은 Note 2.1 이고, (4)의 (iv)의 유일성은 같은 쪽에서 유한 게임일 때 Theorem 3.2 로 얻는다고 적혀 있다. 이 항목의 (4)의 (iv)는 유한 게임이라는 가정을 쓰지 않는다. (5)와 같은 현상을 출처는 'Prisoner’s Dilemma' 로 보이고(p.2–3) n 사람의 꼴을 p.4 에 적는다. 약하게 지배되는 전략이 균형에 드는 2 × 2 게임이 p.4 에 있고 (6)의 행렬과는 다르다. 우월 전략이 없으면서 내시 균형이 있는 게임으로 출처는 'Battle of the Sexes' 를 들고(p.4), 반례 '우월 전략이 없는 순수 내시 균형' 이 같은 꼴의 다른 수를 쓴다. 모든 전략이 강하게 지배되는 무한 게임이 Example 3.5(p.7)에 있고, 반례 '모든 전략이 강하게 지배되는 무한한 전략 집합' 이 같은 현상을 다른 게임으로 보인다. 강하게 지배되는 전략은 어느 것에 대해서도 최적 대응이 아니라는 (2)를 출처는 p.18 에 적는다."
  - ref: bonanno-game-theory
    loc: "1.2절, Definition 1.4, p.16, Remark 1.3, Definition 1.5, Remark 1.4, p.17, Table 1.6, p.14, Definition 1.6, p.18, Table 1.8, p.19, Definition 1.7, p.20; 1.6절, p.34; 1.7절, Example 1.2, p.37"
    checked: original
    note: "Definition 1.4 가 강한 지배, 약한 지배와 이득이 늘 같다는 'equivalent' 를, Definition 1.5 가 강하게·약하게 우월한 전략을 정의한다. (4)의 (ii)는 Definition 1.5 의 조건과 이 항목의 우월 전략이 같다는 말이고 Remark 1.4 에 있다. (1)의 (i)이 Remark 1.3 이다. 우월 전략이 둘 이상이면 서로 'equivalent' 라는 (4)의 (v)도 p.17 에 있다. 죄수의 딜레마가 p.18–20 에 있다. 한 사람의 이득만 적은 4 × 3 표에서 행을 둘씩 견주는 예(Table 1.6, p.14–17)와 예시 '행이 넷인 게임에서 사람 1의 전략 견주기', '이득이 늘 같은 두 전략' 이 같은 종류이다. p.37 은 하나뿐인 내시 균형이 약하게 지배되는 전략으로 되어 있는 무한 게임을 든다. 우월 전략으로 된 프로필이 내시 균형이라는 (4)의 (iii)이 p.34 에, 강하게 우월한 전략이 많아야 하나라는 것이 p.17 에 있다."
  - ref: knight-game-theory-course
    loc: "Chapter 3 - Dominance, Content/Chapter_03-Dominance.md:40–47, 71–77"
    checked: original
    note: "출처는 지배하는 쪽에 혼합 전략도 허락한다. 이 항목은 지배하는 쪽도 S_i 의 전략일 때만 말한다."
  - ref: apt-simon-extensive-games
    loc: "2 Preliminaries on strategic games, Lemma 2 의 증명, p.6; 3 Preliminaries on strictly competitive games, Lemma 3, p.7–8, Corollary 5 의 증명, p.8"
    checked: original
    note: "출처는 관계 'weakly dominates' 가 추이적이라는 것과, 유한 게임에서 약하게 지배되는 전략은 스스로는 약하게 지배되지 않는 전략으로 약하게 지배된다는 것을 증명 안에서 쓴다. (1)의 (ii)가 앞의 사실이고, (3)의 (ii)는 뒤의 사실의 강한 지배판이다. 추이성은 p.6 의 증명에서도 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[strategic-form-game|전략형 게임]] 하나를 그 항목의 기호로 쓴다. 곧 사람의 집합은 $I = \{1, \dots, N\}$이고, 사람 $i$의 전략의 집합은 $S_i$, 전략 프로필 전체의 집합은 $S$, 이득 함수는 $u_i : S \to \mathbb{R}$이다. $S_{-i}$, $s_{-i}$, $(a, t)$, 행렬 $A$, $B$로 적은 게임도 그 항목의 것이고, 최적 대응과 순수 내시 균형은 [[pure-nash-equilibrium|최적 대응과 순수 내시 균형]]의 것이다. 전략의 집합은 무한집합이어도 된다.

$i \in I$이고 $a, b \in S_i$라 하자.

- 모든 $t \in S_{-i}$에서 $u_i(a, t) < u_i(b, t)$일 때, $b$가 $a$를 **강하게 지배한다**(strictly dominates)고 하고 $a$가 $b$로 강하게 지배된다고 한다.
- 모든 $t \in S_{-i}$에서 $u_i(a, t) \le u_i(b, t)$이고 $u_i(a, t) < u_i(b, t)$인 $t \in S_{-i}$가 있을 때, $b$가 $a$를 **약하게 지배한다**(weakly dominates)고 하고 $a$가 $b$로 약하게 지배된다고 한다.
- 모든 $c \in S_i$와 모든 $t \in S_{-i}$에서 $u_i(c, t) \le u_i(b, t)$일 때, $b$를 사람 $i$의 **우월 전략**(dominant strategy)이라 한다.

$a$를 강하게(약하게) 지배하는 $S_i$의 원소가 있을 때, $a$가 **강하게(약하게) 지배된다**고 한다. "지배한다"를 "강하게"나 "약하게" 없이 쓰지 않는다. 이 말은 그래프의 지배집합이나 확률 질량 함수가 다른 것으로 지배된다는 말과 다른 뜻이다.

다음이 성립한다. $i \in I$이고 $a, b, c \in S_i$이다.

1. (두 관계의 비교)
   - (i) $b$가 $a$를 강하게 지배하면 약하게 지배한다.
   - (ii) "$a$가 $b$로 강하게 지배된다"는 $S_i$ 위의 [[partial-order|엄격한 부분순서]]이다. "$a$가 $b$로 약하게 지배된다"도 그렇다.
   - (iii) 모든 $t \in S_{-i}$에서 $u_i(b, t) \le u_i(c, t)$이고 $b$가 $a$를 강하게 지배하면 $c$가 $a$를 강하게 지배한다. 모든 $t \in S_{-i}$에서 $u_i(a, t) \le u_i(b, t)$이고 $c$가 $b$를 강하게 지배해도 $c$가 $a$를 강하게 지배한다.
2. (강하게 지배되는 전략과 최적 대응) $a$가 강하게 지배되면, $a$는 어떤 $t \in S_{-i}$에 대해서도 최적 대응이 아니다. 따라서 모든 순수 내시 균형 $s$에서 $s(i) \ne a$이다.
3. (강하게 지배되지 않는 전략) $S_i$가 유한집합이라 하자.
   - (i) 강하게 지배되지 않는 $S_i$의 원소가 있다.
   - (ii) $a$가 강하게 지배되면, $a$를 강하게 지배하면서 스스로는 강하게 지배되지 않는 $S_i$의 원소가 있다.
4. (우월 전략)
   - (i) $b$가 우월 전략인 것은 정확히 모든 $t \in S_{-i}$에 대하여 $b$가 최적 대응일 때이다.
   - (ii) $b$가 우월 전략인 것은 정확히, $b$와 다른 $c \in S_i$마다 $b$가 $c$를 약하게 지배하거나 모든 $t \in S_{-i}$에서 $u_i(c, t) = u_i(b, t)$일 때이다.
   - (iii) 모든 $j \in I$에서 $s(j)$가 사람 $j$의 우월 전략이면 $s \in S$는 순수 내시 균형이다.
   - (iv) $b$가 $S_i$의 다른 모든 원소를 강하게 지배하면, $b$는 사람 $i$의 하나뿐인 우월 전략이고 모든 순수 내시 균형 $s$에서 $s(i) = b$이다. 모든 $j \in I$에서 $s(j)$가 $S_j$의 다른 모든 원소를 강하게 지배하면 $s$는 하나뿐인 순수 내시 균형이다.
   - (v) $b$와 $c$가 모두 우월 전략이면 모든 $t \in S_{-i}$에서 $u_i(b, t) = u_i(c, t)$이다. 우월 전략은 강하게도 약하게도 지배되지 않는다.
   - (vi) $S_i$의 원소가 하나이면 그 원소는 우월 전략이다. $N = 1$이면 $b \in S_1$이 우월 전략인 것은 정확히 $(b, \emptyset)$이 순수 내시 균형일 때이다.
5. (모든 사람의 이득이 더 큰 프로필) 행렬
   $$
   A = \begin{pmatrix} 4 & 0 \\ 6 & 1 \end{pmatrix}, \quad B = \begin{pmatrix} 4 & 6 \\ 0 & 1 \end{pmatrix}
   $$
   로 적은 게임에서는 두 사람 모두 전략 $2$가 전략 $1$을 강하게 지배한다. 따라서 $(2, 2)$가 하나뿐인 순수 내시 균형이다. 그런데 $u_1(2, 2) < u_1(1, 1)$이고 $u_2(2, 2) < u_2(1, 1)$이다.
6. (약하게 지배되는 전략과 순수 내시 균형) $A = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$일 때 행렬 $A$, $A$로 적은 게임에서는 두 사람 모두 전략 $2$가 전략 $1$을 약하게 지배하지만, $(1, 1)$은 순수 내시 균형이다.
7. (이득이나 이름을 바꿀 때) 최적 대응과 순수 내시 균형 항목의 (4)와 같이 $u_i'(s) = \lambda_i u_i(s) + g_i(s_{-i})$($\lambda_i > 0$)로 이득을 바꾸어도 $b$가 $a$를 강하게 지배하는지, 약하게 지배하는지, $b$가 우월 전략인지는 바뀌지 않는다. 전단사 $\beta_1, \dots, \beta_N$으로 전략의 이름을 바꾼 게임에서는 $\beta_i(a)$, $\beta_i(b)$에 대하여 같은 것이 성립한다.
8. (행의 비교) $A$, $B$가 $m \times n$ [[matrix|행렬]]이고 게임이 행렬 $A$, $B$로 적은 것이라 하자. $A$의 $j$번째 행을 $\mathbb{R}^n$의 원소로 본 것을 $r_j$, $B$의 $k$번째 열을 $\mathbb{R}^m$의 원소로 본 것을 $c_k$로 쓴다. 벡터 사이의 $\le$, $<$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]이다. 아래에서 $j, h \in \{1, \dots, m\}$, $k, l \in \{1, \dots, n\}$이다.
   - (i) 사람 $1$의 전략 $h$가 $j$를 강하게 지배하는 것은 정확히 $r_j < r_h$일 때이고, 약하게 지배하는 것은 정확히 $r_j \le r_h$이고 $r_j \ne r_h$일 때이다. $h$가 우월 전략인 것은 정확히 모든 $j$에서 $r_j \le r_h$일 때이다.
   - (ii) 사람 $2$의 전략 $l$이 $k$를 강하게 지배하는 것은 정확히 $c_k < c_l$일 때이고, 약하게 지배하는 것은 정확히 $c_k \le c_l$이고 $c_k \ne c_l$일 때이다.
   - (iii) $j \ne h$이고 $B = -A$라 하자. [[optimal-strategies-and-saddle-points|최적 전략과 안장점]]의 (7)이 행 $j$에 대해 두는 가정 $r_j \le r_h$는 "$h$가 $j$를 약하게 지배하거나 $r_j = r_h$이다"라는 말이고, 그 (iii)의 가정 $r_j < r_h$는 "$h$가 $j$를 강하게 지배한다"는 말이다.
:::

:::english
One strategic form game is given in the notation of that entry. Thus the set of players is $I = \{1, \dots, N\}$, the strategy set of player $i$ is $S_i$, the set of all strategy profiles is $S$, and the payoff functions are $u_i : S \to \mathbb{R}$. The notation $S_{-i}$, $s_{-i}$, $(a, t)$ and the game written with matrices $A$, $B$ are also those of that entry, and best responses and pure Nash equilibria are those of the entry on best responses and pure Nash equilibria. The strategy sets may be infinite.

Let $i \in I$ and $a, b \in S_i$.

- If $u_i(a, t) < u_i(b, t)$ for every $t \in S_{-i}$, we say that $b$ **strictly dominates** $a$ and that $a$ is strictly dominated by $b$.
- If $u_i(a, t) \le u_i(b, t)$ for every $t \in S_{-i}$ and there is $t \in S_{-i}$ with $u_i(a, t) < u_i(b, t)$, we say that $b$ **weakly dominates** $a$ and that $a$ is weakly dominated by $b$.
- If $u_i(c, t) \le u_i(b, t)$ for every $c \in S_i$ and every $t \in S_{-i}$, then $b$ is called a **dominant strategy** of player $i$.

If some element of $S_i$ strictly (weakly) dominates $a$, we say that $a$ is **strictly (weakly) dominated**. We do not use "dominates" without "strictly" or "weakly". The word has a different meaning from dominating sets of graphs and from one probability mass function being dominated by another.

The following hold. Here $i \in I$ and $a, b, c \in S_i$.

1. (Comparison of the two relations)
   - (i) If $b$ strictly dominates $a$, then $b$ weakly dominates $a$.
   - (ii) "$a$ is strictly dominated by $b$" is a strict partial order on $S_i$. So is "$a$ is weakly dominated by $b$".
   - (iii) If $u_i(b, t) \le u_i(c, t)$ for every $t \in S_{-i}$ and $b$ strictly dominates $a$, then $c$ strictly dominates $a$. Also, if $u_i(a, t) \le u_i(b, t)$ for every $t \in S_{-i}$ and $c$ strictly dominates $b$, then $c$ strictly dominates $a$.
2. (Strictly dominated strategies and best responses) If $a$ is strictly dominated, then $a$ is not a best response to any $t \in S_{-i}$. Hence $s(i) \ne a$ for every pure Nash equilibrium $s$.
3. (Strategies that are not strictly dominated) Let $S_i$ be a finite set.
   - (i) There is an element of $S_i$ that is not strictly dominated.
   - (ii) If $a$ is strictly dominated, there is an element of $S_i$ that strictly dominates $a$ and is itself not strictly dominated.
4. (Dominant strategies)
   - (i) $b$ is a dominant strategy exactly when $b$ is a best response to every $t \in S_{-i}$.
   - (ii) $b$ is a dominant strategy exactly when, for every $c \in S_i$ different from $b$, either $b$ weakly dominates $c$ or $u_i(c, t) = u_i(b, t)$ for every $t \in S_{-i}$.
   - (iii) If $s(j)$ is a dominant strategy of player $j$ for every $j \in I$, then $s \in S$ is a pure Nash equilibrium.
   - (iv) If $b$ strictly dominates every other element of $S_i$, then $b$ is the only dominant strategy of player $i$, and $s(i) = b$ for every pure Nash equilibrium $s$. If $s(j)$ strictly dominates every other element of $S_j$ for every $j \in I$, then $s$ is the only pure Nash equilibrium.
   - (v) If $b$ and $c$ are both dominant strategies, then $u_i(b, t) = u_i(c, t)$ for every $t \in S_{-i}$. A dominant strategy is neither strictly nor weakly dominated.
   - (vi) If $S_i$ has only one element, that element is a dominant strategy. If $N = 1$, then $b \in S_1$ is a dominant strategy exactly when $(b, \emptyset)$ is a pure Nash equilibrium.
5. (A profile with a larger payoff for every player) In the game written with the matrices
   $$
   A = \begin{pmatrix} 4 & 0 \\ 6 & 1 \end{pmatrix}, \quad B = \begin{pmatrix} 4 & 6 \\ 0 & 1 \end{pmatrix},
   $$
   strategy $2$ strictly dominates strategy $1$ for both players. Hence $(2, 2)$ is the only pure Nash equilibrium. However, $u_1(2, 2) < u_1(1, 1)$ and $u_2(2, 2) < u_2(1, 1)$.
6. (Weakly dominated strategies and pure Nash equilibria) Let $A = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$. In the game written with the matrices $A$, $A$, strategy $2$ weakly dominates strategy $1$ for both players, but $(1, 1)$ is a pure Nash equilibrium.
7. (Changing payoffs or names) If the payoffs are changed to $u_i'(s) = \lambda_i u_i(s) + g_i(s_{-i})$ with $\lambda_i > 0$ as in (4) of the entry on best responses and pure Nash equilibria, then whether $b$ strictly dominates $a$, whether $b$ weakly dominates $a$, and whether $b$ is a dominant strategy do not change. In the game obtained by renaming the strategies with bijections $\beta_1, \dots, \beta_N$, the same holds for $\beta_i(a)$, $\beta_i(b)$.
8. (Comparing rows) Let $A$, $B$ be $m \times n$ matrices and let the game be the one written with the matrices $A$, $B$. Write $r_j$ for the $j$-th row of $A$ regarded as an element of $\mathbb{R}^n$, and $c_k$ for the $k$-th column of $B$ regarded as an element of $\mathbb{R}^m$. Between vectors, $\le$ and $<$ are the componentwise order on $\mathbb{R}^n$. Below, $j, h \in \{1, \dots, m\}$ and $k, l \in \{1, \dots, n\}$.
   - (i) Strategy $h$ of player $1$ strictly dominates $j$ exactly when $r_j < r_h$, and weakly dominates $j$ exactly when $r_j \le r_h$ and $r_j \ne r_h$. Strategy $h$ is a dominant strategy exactly when $r_j \le r_h$ for every $j$.
   - (ii) Strategy $l$ of player $2$ strictly dominates $k$ exactly when $c_k < c_l$, and weakly dominates $k$ exactly when $c_k \le c_l$ and $c_k \ne c_l$.
   - (iii) Let $j \ne h$ and $B = -A$. The assumption $r_j \le r_h$ that (7) of the entry on optimal strategies and saddle points makes on row $j$ says that "$h$ weakly dominates $j$ or $r_j = r_h$", and the assumption $r_j < r_h$ of its part (iii) says that "$h$ strictly dominates $j$".
:::

## 직관

사람 $i$의 두 전략 $a$와 $b$를 견줄 때, 남이 고른 것 $t$마다 $u_i(a, t)$와 $u_i(b, t)$를 나란히 적어 봅니다. 모든 줄에서 $b$ 쪽이 크면 강하게 지배하는 것이고, 모든 줄에서 $b$ 쪽이 작지 않으면서 한 줄에서라도 크면 약하게 지배하는 것입니다. 어떤 줄에서는 $a$가 크고 다른 줄에서는 $b$가 크면 어느 쪽도 다른 쪽을 강하게나 약하게 지배하지 않습니다. 그래서 이 관계는 두 전략을 늘 비교해 주는 순서가 아니라 부분순서입니다.

이 비교에는 남이 실제로 무엇을 고를지에 대한 추측이 들어 있지 않습니다. 최적 대응은 $t$를 하나 정했을 때의 말이고, 우월 전략은 모든 $t$에서 한꺼번에 최적 대응이라는 말입니다. 우월 전략이 있는 사람은 $t$를 몰라도 자기 이득을 가장 크게 하는 전략을 고를 수 있다고 읽을 수 있습니다. 우월 전략이 없는 게임도 있습니다. 어느 전략이 가장 좋은지가 $t$에 따라 달라지면 그렇습니다.

우월 전략은 "다른 모든 전략을 약하게 지배하는 전략"과 조금 다릅니다. 이득이 늘 같은 쌍둥이 전략이 있으면 둘은 서로를 약하게 지배하지 않지만 둘 다 우월 전략일 수 있습니다. (4)의 (ii)가 이 차이를 정확히 적은 것입니다.

(5)는 죄수의 딜레마라 불리는 게임의 한 예입니다. 상대가 무엇을 고르든 전략 $2$의 이득이 더 크다는 것은 두 사람 모두에게 맞는 말입니다. 그런데 둘이 함께 전략 $2$를 고르면 둘 다 이득이 $1$이고, 함께 전략 $1$을 고르면 둘 다 $4$입니다. 강한 지배는 사람마다 남의 전략을 고정하고 비교한 것이고, 프로필 $(1, 1)$과 $(2, 2)$의 비교는 두 사람의 전략이 함께 바뀌는 비교입니다. 서로 다른 비교이므로 모순이 아닙니다.

강한 지배와 약한 지배는 순수 내시 균형 앞에서 다르게 움직입니다. 강하게 지배되는 전략은 순수 내시 균형에 들 수 없지만, 약하게 지배되는 전략은 들 수 있습니다. 두 전략의 이득이 어떤 $t$에서만 다르고 균형에서 남이 고른 것이 그런 $t$가 아니면, 바꾸어도 이득이 그대로이기 때문입니다.

## 증명

전략형 게임의 (2)에 의해 $S_{-i}$는 공집합이 아니다. 이것을 (1), (2), (3)에서 쓴다.

**(1)의 증명.** (i) $b$가 $a$를 강하게 지배하면 모든 $t$에서 $u_i(a, t) \le u_i(b, t)$이고, $S_{-i}$의 원소 $t$가 있으므로 $u_i(a, t) < u_i(b, t)$인 $t$가 있다.

(iii) 첫 문장의 가정 아래 모든 $t$에서 $u_i(a, t) < u_i(b, t) \le u_i(c, t)$이고, 둘째 문장의 가정 아래 모든 $t$에서 $u_i(a, t) \le u_i(b, t) < u_i(c, t)$이다. 어느 쪽이든 [[order-properties-of-reals|실수의 순서의 성질]]의 (1)의 (v)에 의해 $u_i(a, t) < u_i(c, t)$이다.

(ii) 비반사적이라는 것: $u_i(a, t) < u_i(a, t)$인 $t$는 없고 $S_{-i}$의 원소가 있으므로 $a$는 $a$를 강하게도 약하게도 지배하지 않는다. 추이적이라는 것: $a$가 $b$로, $b$가 $c$로 강하게 지배되면 (iii)에 의해 $a$가 $c$로 강하게 지배된다. $a$가 $b$로, $b$가 $c$로 약하게 지배된다고 하자. 모든 $t$에서 $u_i(a, t) \le u_i(b, t) \le u_i(c, t)$이다. 또 $u_i(a, t) < u_i(b, t)$인 $t$가 있고, 그 $t$에서 $u_i(a, t) < u_i(c, t)$이다. 따라서 $a$가 $c$로 약하게 지배된다.

**(2)의 증명.** $b \in S_i$가 $a$를 강하게 지배하면 모든 $t \in S_{-i}$에서 $u_i(a, t) < u_i(b, t)$이므로 $a$는 $t$에 대한 최적 대응이 아니다. $s$가 순수 내시 균형이면 최적 대응과 순수 내시 균형 항목의 (1)의 (i)에 의해 $s(i)$는 $s_{-i}$에 대한 최적 대응이므로 $s(i) \ne a$이다.

**(3)의 증명.** $S_{-i}$의 원소 $t$를 하나 고정한다. $T$가 $S_i$의 공집합이 아닌 부분집합이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $T$는 유한집합이므로, [[image-of-finite-set|유한집합의 상]]의 (1)과 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 모든 $c \in T$에서 $u_i(c, t) \le u_i(b, t)$인 $b \in T$가 있다. $d \in S_i$가 이 $b$를 강하게 지배하면 $u_i(b, t) < u_i(d, t)$이므로 $d \notin T$이다.

(i) $T = S_i$로 두면 $b$를 강하게 지배하는 $d \in S_i$는 없다. (ii) $T$를 $a$를 강하게 지배하는 $S_i$의 원소 전체의 집합이라 하자. 가정에 의해 $T \ne \emptyset$이다. 위의 $b \in T$를 $d \in S_i$가 강하게 지배한다면, (1)의 (ii)의 추이성에 의해 $d$는 $a$를 강하게 지배하므로 $d \in T$이다. 이것은 $d \notin T$와 어긋난다. 따라서 $b$는 강하게 지배되지 않고, $b \in T$이므로 $a$를 강하게 지배한다.

**(4)의 증명.** (i) 두 조건은 모두 "모든 $c \in S_i$와 $t \in S_{-i}$에서 $u_i(c, t) \le u_i(b, t)$"이다.

(ii) $b$가 우월 전략이고 $c \in S_i$, $c \ne b$라 하자. 모든 $t$에서 $u_i(c, t) \le u_i(b, t)$이므로, $u_i(c, t) < u_i(b, t)$인 $t$가 있으면 $b$가 $c$를 약하게 지배하고, 없으면 모든 $t$에서 등호가 성립한다. 거꾸로 적힌 조건이 성립하면 $c \ne b$인 모든 $c$와 모든 $t$에서 $u_i(c, t) \le u_i(b, t)$이고, $c = b$이면 등호이다.

(iii) (i)에 의해 모든 $j$에서 $s(j)$는 $s_{-j}$에 대한 최적 대응이다. 최적 대응과 순수 내시 균형 항목의 (1)의 (i)에 의해 $s$는 순수 내시 균형이다.

(iv) $b$가 다른 모든 원소를 강하게 지배하면 정의에 의해 $b$는 우월 전략이다. $c \ne b$이면 (2)에 의해 $c$는 어떤 $t$에 대해서도 최적 대응이 아니므로, $S_{-i} \ne \emptyset$과 (i)에 의해 $c$는 우월 전략이 아니고, (2)에 의해 순수 내시 균형 $s$에서 $s(i) \ne c$이다. 따라서 $s(i) = b$이다. 둘째 문장에서는 (iii)에 의해 $s$가 순수 내시 균형이고, 순수 내시 균형 $r$에서는 모든 $j$에서 $r(j) = s(j)$이므로 $r = s$이다.

(v) 우월 전략의 정의를 $b$와 $c$에 한 번씩 쓰면 $u_i(c, t) \le u_i(b, t)$이고 $u_i(b, t) \le u_i(c, t)$이므로 같다. $b$가 우월 전략이면 모든 $d \in S_i$와 $t$에서 $u_i(d, t) \le u_i(b, t)$이므로 $u_i(b, t) < u_i(d, t)$인 $t$가 없다. 따라서 $b$는 약하게 지배되지 않고, (1)의 (i)에 의해 강하게 지배되지도 않는다.

(vi) 원소가 하나이면 우월 전략의 조건은 $u_i(b, t) \le u_i(b, t)$뿐이다. $N = 1$이면 전략형 게임의 (3)에 의해 $S_{-1} = \{\emptyset\}$이므로 $b$가 우월 전략이라는 것은 $b$가 $\emptyset$에 대한 최적 대응이라는 말이고, 이것은 $(b, \emptyset)$이 순수 내시 균형이라는 말이다.

**(5)의 증명.** 사람 $1$에게는 $4 < 6$, $0 < 1$이므로 $2$가 $1$을 강하게 지배한다. 사람 $2$에게는 첫째 행에서 $4 < 6$, 둘째 행에서 $0 < 1$이므로 역시 $2$가 $1$을 강하게 지배한다. (4)의 (iv)에 의해 $(2, 2)$가 하나뿐인 순수 내시 균형이다. $u_1(2, 2) = u_2(2, 2) = 1$이고 $u_1(1, 1) = u_2(1, 1) = 4$이다.

**(6)의 증명.** 상대가 $1$을 고르면 두 전략의 이득이 모두 $0$이고, 상대가 $2$를 고르면 전략 $1$의 이득은 $0$, 전략 $2$의 이득은 $1$이다. 따라서 두 사람 모두 $2$가 $1$을 약하게 지배한다. $(1, 1)$에서는 누가 혼자 바꾸어도 이득이 $0$이므로 순수 내시 균형이다.

**(7)의 증명.** 최적 대응과 순수 내시 균형 항목의 (4)의 증명에서 본 대로 $u_i'(b, t) - u_i'(a, t) = \lambda_i(u_i(b, t) - u_i(a, t))$이다. $\lambda_i > 0$이므로 $a$와 $b$의 이득 사이의 $\le$와 $<$는 두 게임에서 같고, 세 정의는 이 부등식만으로 적혀 있다. 이름을 바꾼 게임의 이득 함수를 $u_i'$이라 하면, 전략형 게임의 (6)에 의해 모든 $s \in S$에서 $u_i'(\beta_i(a), \beta(s)_{-i}) = u_i(a, s_{-i})$이다. $\beta$가 전사이고 $S_{-i}$의 원소는 모두 $s_{-i}$ 꼴이므로($s = (a, t)$로 두면 $s_{-i} = t$이다. 이름을 바꾼 게임에서도 같다), 이름을 바꾼 게임에서 남의 전략은 모두 $\beta(s)_{-i}$ 꼴이다. 또 $\beta_i$는 전단사이다. 따라서 세 정의의 조건이 그대로 옮겨진다.

**(8)의 증명.** (i) $S_{-1}$의 원소는 $k \in \{1, \dots, n\}$마다 하나씩 있고, $u_1(j, k)$는 $r_j$의 $k$번째 값이다. 그래서 강한 지배의 조건은 모든 $k$에서 $r_j$의 $k$번째 값이 $r_h$의 $k$번째 값보다 작다는 것, 곧 $r_j < r_h$이다. 약한 지배의 조건은 모든 $k$에서 이하이고 어느 $k$에서 작다는 것이고, 이것은 $r_j \le r_h$이고 $r_j \ne r_h$라는 말이다. 우월 전략의 조건도 정의를 그대로 옮긴 것이다. (ii) $u_2(j, k)$는 $c_k$의 $j$번째 값이므로 같은 방법으로 보인다. (iii) (i)에 의해 $h$가 $j$를 약하게 지배하는 것은 $r_j \le r_h$이고 $r_j \ne r_h$라는 말이므로, $r_j \le r_h$는 $h$가 $j$를 약하게 지배하거나 $r_j = r_h$라는 말이다. 뒤의 것은 (i)의 첫 문장이다.

## 예시와 반례

:::example[행이 넷인 게임에서 사람 1의 전략 견주기]
사람 $1$의 이득이 $A = \begin{pmatrix} 1 & 5 & 2 \\ 3 & 6 & 4 \\ 3 & 7 & 4 \\ 0 & 8 & 1 \end{pmatrix}$인 게임에서 (8)의 (i)로 행을 견줍니다. 행 $2$와 행 $3$은 모두 행 $1$을 강하게 지배합니다. 행 $3$은 행 $2$를 약하게 지배하지만, 첫째와 셋째 성분이 같으므로 강하게 지배하지는 않습니다. 행 $4$는 둘째 성분이 가장 크고 첫째 성분이 가장 작으므로 다른 행을 강하게도 약하게도 지배하지 않고, 다른 행으로 그렇게 지배되지도 않습니다. 둘째 열에서 행 $4$가 가장 크고 첫째 열에서 가장 크지 않으므로 우월 전략은 없습니다.
:::

:::example[이득이 늘 같은 두 전략]
$A = \begin{pmatrix} 2 & 3 \\ 2 & 3 \\ 1 & 3 \end{pmatrix}$이면 사람 $1$의 전략 $1$과 $2$는 모두 우월 전략입니다. 둘은 서로를 강하게도 약하게도 지배하지 않습니다. 그래서 전략 $1$은 우월 전략이지만 다른 모든 전략을 약하게 지배하지는 않습니다. 전략 $3$은 둘 모두로 약하게 지배됩니다.
:::

:::counterexample[모든 전략이 강하게 지배되는 무한한 전략 집합]
(3)에서 $S_i$가 유한집합이라는 가정을 빼면 결론이 깨질 수 있습니다. $N = 1$, $S_1 = \{x \in \mathbb{R} : 0 < x < 1\}$이고 $s(1) = x$일 때 $u_1(s) = x$라 합시다. $S_{-1}$의 원소는 하나뿐이므로 $x < y$이면 $y$가 $x$를 강하게 지배하고, $x$마다 $\frac{x + 1}{2}$이 $x$를 강하게 지배합니다. 강하게 지배되지 않는 전략이 하나도 없습니다.
:::

:::counterexample[우월 전략이 없는 순수 내시 균형]
(4)의 (iii)의 역은 성립하지 않습니다. $A = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$로 적은 게임에서 $(1, 1)$은 순수 내시 균형이지만([[pure-nash-equilibrium|최적 대응과 순수 내시 균형]]의 (7)의 (ii)), $A$의 첫째 행은 둘째 열에서, 둘째 행은 첫째 열에서 더 작으므로 사람 $1$에게는 우월 전략이 없습니다. 사람 $2$에게도 없습니다.
:::

## 확인 질문

:::check[약하게 지배되는 전략을 쓰는 순수 내시 균형에서, 그 사람이 지배하는 쪽으로 바꾸면 이득은 어떻게 됩니까?]
그대로입니다. $s$가 순수 내시 균형이고 $b$가 $s(i)$를 약하게 지배한다고 합시다. 약하게 지배하므로 $u_i(s) \le u_i(b, s_{-i})$이고, 순수 내시 균형이므로 $u_i(b, s_{-i}) \le u_i(s)$입니다. 두 이득이 다른 $t$는 $s_{-i}$가 아닌 곳에만 있습니다. 바꾼 프로필에서 다른 사람의 이득은 달라질 수 있습니다.
:::

:::check[사람 $1$이 우월 전략을 갖고 $S_2$가 유한집합인 두 사람 게임에는 순수 내시 균형이 있습니까?]
있습니다. $b$를 사람 $1$의 우월 전략이라 합시다. $S_2$가 유한집합이므로 사람 $1$이 $b$를 쓸 때의 사람 $2$의 최적 대응 $c$가 있습니다. (4)의 (i)에 의해 $b$는 사람 $2$가 $c$를 쓸 때에도 최적 대응이므로 $(b, c)$가 순수 내시 균형입니다.
:::
