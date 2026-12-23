---
title: 2차가격 경매
title_en: The Second-Price Auction
aliases: [비크리 경매, 2차가격 경매, 1차가격 경매, 비크리의 정리, 정직한 입찰, Vickrey auction, second-price sealed-bid auction, first-price auction, truthful bidding]
kind: theorem
field: game-theory
msc: ["91B26", "91A10"]
level: undergrad
summary: 가장 큰 수를 적어 낸 사람이 이기고 다른 사람이 적은 가장 큰 수를 치르는 2차가격 경매를 전략형 게임으로 정의하고, 자기의 값을 그대로 적는 것이 우월 전략이라는 비크리의 정리를 증명한다. 사람이 둘 이상이면 다른 입찰이 약하게 지배된다는 것, 그 밖의 순수 내시 균형, 자기가 적은 수를 치르는 1차가격 경매에서는 사정이 다르다는 것도 보인다.
requires: [strategic-form-game, pure-nash-equilibrium, dominated-strategy, maximum-of-finite-set, image-of-finite-set, finite-set, interval, order-properties-of-reals]
proof: full
sources:
  - ref: bonanno-game-theory
    loc: "1.3 Second-price auction, p.21–24, Theorem 1.1, p.24; Appendix 1.A, p.40; Exercise 1.7, p.45, 답, p.55"
    checked: original
    note: "동점이면 번호가 가장 작은 사람이 이긴다는 규칙과 이득 함수가 (2)의 게임과 같다. 출처는 사람이 둘 이상이라고 두고, 이 항목은 한 사람인 경우를 0 과의 최댓값으로 함께 다룬다. (2)가 Theorem 1.1 이고, 부록의 증명은 두 사람인 경우를 상대의 입찰이 값 이하인지 초과인지로 나눈다. p.21–22 의 표는 입찰이 다섯 가지뿐인 다른 게임이고, 거기서는 값과 다른 입찰도 우월 전략이 된다고 적는다. 반례 '적을 수 있는 수가 몇 개뿐일 때의 약한 지배' 가 같은 발상이고, Exercise 1.7 은 그 표에 둘째 사람의 이득을 채우는 문제이다. (3)은 입찰이 0 이상의 모든 실수인 경우이다."
  - ref: apt-strategic-games
    loc: "7 Mechanism Design, Example 7.1, p.22, Note 7.4 와 그 뒤, p.25"
    checked: original
    note: "같은 동점 규칙의 경매를 결정 문제로 적고, Note 7.4 에서 이긴 사람이 다른 사람의 가장 큰 입찰을 치르는 것이 중심축 메커니즘에서 나온다고 한다. (2)는 거기서 Theorem 7.3 의 따름이다. p.25 는 1차가격 경매에서 값을 그대로 적지 않는 쪽이 나은 수의 예를 든다. (6)의 (i)은 그것을 양수인 모든 값에 대해 적은 것이다. 예시 '세 사람의 2차가격 경매' 는 값이 18, 21, 24 인 Table 1(p.25)과 같은 꼴이다."
  - ref: knight-game-theory-class-site
    loc: "Auctions, src/topics/auctions.md:21–55; src/solutions/auctions.md:14–55, 64–84"
    checked: original
    note: "(2)와 (6)의 (i)을 묻는 문제와 풀이가 있다. 풀이는 다른 사람의 가장 큰 입찰을 하나의 수로 두고 나누며, 이 항목의 증명도 그렇게 한다. 예시 '세 사람의 2차가격 경매' 는 값이 10, 7, 4 인 Question 1 과 같은 꼴이다."
  - ref: roughgarden-barbados-lectures
    loc: "1.3.1소절, p.67; 4.1.1소절 The Basics of Single-Item Auctions, p.89–90"
    checked: original
    note: "'Vickrey or second-price auction' 에서 값을 그대로 적는 것이 우월 전략이라는 (2)를 증명 없이 적는다(p.67, p.90). 1차가격 경매에서 값을 그대로 적으면 이득이 0 이라 낮추어 적게 된다는 말(p.90)이 (6)의 (i)과 이어진다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
전략형 게임, $S_{-i}$, $s_{-i}$, $(a, t)$는 [[strategic-form-game|전략형 게임]]의 것이고, 우월 전략과 "약하게 지배한다"는 [[dominated-strategy|지배되는 전략과 우월 전략]]의 것이며, 순수 내시 균형은 [[pure-nash-equilibrium|최적 대응과 순수 내시 균형]]의 것이다. $N$은 자연수이고 $I = \{1, \dots, N\}$이다. $N = 1$이어도 된다. $i \in I$마다 실수 $z_i \ge 0$이 정해져 있다고 하고, $z_i$를 사람 $i$의 **값**(value)이라 한다. 값은 게임의 자료이고 고르는 것이 아니다.

모든 $i \in I$에서 $S_i = [0, \infty)$라 하고 $S = \operatorname{Seq}(S_1, \dots, S_N)$으로 둔다. $b \in S$에서 $b(i)$를 사람 $i$의 **입찰**(bid)이라 한다. $b \in S$, $t \in S_{-i}$에 대하여 다음과 같이 둔다.

- $\operatorname{win}(b)$는 $b(i) = \max \{b(j) : j \in I\}$인 가장 작은 $i \in I$이다. 이 사람이 $b$에서 이긴다고 한다. 곧 가장 큰 입찰이 여럿이면 번호가 가장 작은 사람이 이긴다.
- $m_i(t) = \max\bigl(\{0\} \cup \{t(j) : j \in I - \{i\}\}\bigr)$이다. $N \ge 2$이면 다른 사람의 입찰 가운데 가장 큰 것이고, $N = 1$이면 $0$이다.

이득 함수가
$$
u_i(b) = \begin{cases} z_i - m_i(b_{-i}) & \operatorname{win}(b) = i \\ 0 & \operatorname{win}(b) \ne i \end{cases}
$$
인 전략형 게임을 값 $z_1, \dots, z_N$의 **2차가격 경매**(second-price auction)라 한다. 이긴 사람은 값만큼 얻고 $m_i(b_{-i})$를 치른다고 읽는다. 전략 $z_i \in S_i$를 사람 $i$의 **정직한 입찰**이라 한다.

다음이 성립한다. $i \in I$, $a \in S_i$, $t \in S_{-i}$이다.

1. (이기는 입찰) $a > m_i(t)$이면 $\operatorname{win}((a, t)) = i$이고, $a < m_i(t)$이면 $\operatorname{win}((a, t)) \ne i$이다. 모든 $b \in S$에서 $i = \operatorname{win}(b)$이면 $m_i(b_{-i}) \le b(i)$이다.
2. (비크리의 정리) 정직한 입찰 $z_i$는 사람 $i$의 우월 전략이고
   $$
   u_i(z_i, t) = \max\{0, \, z_i - m_i(t)\}
   $$
   이다.
3. (다른 입찰)
   - (i) $N \ge 2$이고 $a \ne z_i$이면 $z_i$가 $a$를 약하게 지배한다. 따라서 $z_i$는 사람 $i$의 하나뿐인 우월 전략이다.
   - (ii) $N = 1$이면 모든 $a \in S_1$에서 사람 $1$의 이득이 $z_1$이고, 모든 전략이 우월 전략이다.
4. (모두 정직할 때) 모든 $i$에서 $b(i) = z_i$인 $b$는 순수 내시 균형이다. 이때 이기는 사람은 값이 가장 큰 사람 가운데 번호가 가장 작은 사람이다.
5. (정직하지 않은 순수 내시 균형) $k \in I$이고 $c > \max\{z_j : j \in I\}$라 하자. $b(k) = c$이고 $j \ne k$이면 $b(j) = 0$인 $b$는 순수 내시 균형이고, $\operatorname{win}(b) = k$이다. $z_k$가 가장 큰 값이 아니어도 그렇다.
6. (1차가격 경매) 이득 함수만
   $$
   u_i'(b) = \begin{cases} z_i - b(i) & \operatorname{win}(b) = i \\ 0 & \operatorname{win}(b) \ne i \end{cases}
   $$
   로 바꾼 전략형 게임을 값 $z_1, \dots, z_N$의 **1차가격 경매**(first-price auction)라 한다.
   - (i) $z_i > 0$이면 이 게임에서 전략 $z_i / 2$가 $z_i$를 약하게 지배한다. 따라서 $z_i$는 우월 전략이 아니다.
   - (ii) $z_i = 0$이면 이 게임에서 $z_i$는 우월 전략이다.
:::

:::english
Strategic form games, $S_{-i}$, $s_{-i}$ and $(a, t)$ are those of the entry on strategic form games, dominant strategies and "weakly dominates" are those of the entry on dominated strategies, and pure Nash equilibria are those of the entry on best responses and pure Nash equilibria. Let $N$ be a natural number and $I = \{1, \dots, N\}$. The case $N = 1$ is allowed. For each $i \in I$ a real number $z_i \ge 0$ is given, and $z_i$ is called the **value** of player $i$. The values are data of the game and are not chosen.

Let $S_i = [0, \infty)$ for every $i \in I$ and put $S = \operatorname{Seq}(S_1, \dots, S_N)$. For $b \in S$ we call $b(i)$ the **bid** of player $i$. For $b \in S$ and $t \in S_{-i}$ put the following.

- $\operatorname{win}(b)$ is the least $i \in I$ with $b(i) = \max \{b(j) : j \in I\}$. We say that this player wins in $b$. Thus if several bids are the largest, the player with the least number among them wins.
- $m_i(t) = \max\bigl(\{0\} \cup \{t(j) : j \in I - \{i\}\}\bigr)$. This is the largest bid of the other players if $N \ge 2$, and $0$ if $N = 1$.

The strategic form game with the payoff functions
$$
u_i(b) = \begin{cases} z_i - m_i(b_{-i}) & \operatorname{win}(b) = i \\ 0 & \operatorname{win}(b) \ne i \end{cases}
$$
is called the **second-price auction** with values $z_1, \dots, z_N$. We read this as the winner receiving the value and paying $m_i(b_{-i})$. The strategy $z_i \in S_i$ is called the **truthful bid** of player $i$.

The following hold. Here $i \in I$, $a \in S_i$, $t \in S_{-i}$.

1. (Winning bids) If $a > m_i(t)$, then $\operatorname{win}((a, t)) = i$, and if $a < m_i(t)$, then $\operatorname{win}((a, t)) \ne i$. For every $b \in S$, if $i = \operatorname{win}(b)$, then $m_i(b_{-i}) \le b(i)$.
2. (Vickrey's theorem) The truthful bid $z_i$ is a dominant strategy of player $i$, and
   $$
   u_i(z_i, t) = \max\{0, \, z_i - m_i(t)\}.
   $$
3. (Other bids)
   - (i) If $N \ge 2$ and $a \ne z_i$, then $z_i$ weakly dominates $a$. Hence $z_i$ is the only dominant strategy of player $i$.
   - (ii) If $N = 1$, the payoff of player $1$ is $z_1$ for every $a \in S_1$, and every strategy is a dominant strategy.
4. (When all are truthful) The profile $b$ with $b(i) = z_i$ for every $i$ is a pure Nash equilibrium. The winner is then the player with the least number among those with the largest value.
5. (Pure Nash equilibria that are not truthful) Let $k \in I$ and $c > \max\{z_j : j \in I\}$. The profile $b$ with $b(k) = c$ and $b(j) = 0$ for $j \ne k$ is a pure Nash equilibrium, and $\operatorname{win}(b) = k$. This holds even if $z_k$ is not the largest value.
6. (The first-price auction) The strategic form game in which only the payoff functions are changed to
   $$
   u_i'(b) = \begin{cases} z_i - b(i) & \operatorname{win}(b) = i \\ 0 & \operatorname{win}(b) \ne i \end{cases}
   $$
   is called the **first-price auction** with values $z_1, \dots, z_N$.
   - (i) If $z_i > 0$, then in this game the strategy $z_i / 2$ weakly dominates $z_i$. Hence $z_i$ is not a dominant strategy.
   - (ii) If $z_i = 0$, then $z_i$ is a dominant strategy in this game.
:::

## 직관

물건 하나를 두고 저마다 수를 하나씩 적어 냅니다. 가장 큰 수를 적은 사람이 물건을 얻습니다. 얼마를 치를지는 규칙에 따라 다릅니다. 자기가 적은 수를 치르는 것이 1차가격 경매이고, 다른 사람이 적은 가장 큰 수를 치르는 것이 2차가격 경매입니다. 이득은 얻은 값에서 치른 수를 뺀 실수이고, 물건을 얻지 못하면 $0$입니다.

2차가격 경매에서 자기가 적은 수는 이기는지 지는지만 정합니다. 이겼을 때 치르는 수 $m$은 남이 정해 놓았습니다. 그래서 고를 수 있는 것은 $z_i - m$을 얻는 것과 $0$을 얻는 것 둘뿐이고, $z_i$를 적으면 둘 가운데 큰 쪽을 얻습니다. $m$이 얼마인지 몰라도 그렇습니다. 이것이 (2)입니다.

1차가격 경매에서는 적은 수가 치를 수도 정하므로 이 논법이 통하지 않습니다. 값을 그대로 적으면 이겨도 이득이 $0$입니다. 그렇다고 더 작은 수를 적는 것이 늘 나은 것도 아닙니다. 져서 얻지 못할 수 있기 때문입니다.

(5)는 우월 전략이 있는 게임에도 다른 균형이 있을 수 있다는 것을 보입니다. 한 사람이 아주 큰 수를 적고 나머지가 $0$을 적으면, 아무도 혼자 바꾸어서는 이득을 늘리지 못합니다. 이런 정리는 모두 이 게임의 이득 함수에 관한 것입니다.

## 증명

:::idea
다른 사람들의 입찰을 고정하면 사람 $i$에게는 $z_i - m_i(t)$와 $0$ 가운데 하나를 얻는 일만 남는다. $z_i$를 적으면 큰 쪽을 얻는다.
:::

:::hint
$a > m_i(t)$, $a < m_i(t)$, $a = m_i(t)$로 나누어 보라. $a = m_i(t)$이면 누가 이기는지는 번호에 달려 있다. $a = z_i$일 때 그것이 이득을 바꾸는가?
:::

:::hint
$a \ne z_i$이면 $a$와 $z_i$ 사이의 수를 다른 모든 사람이 적었다고 해 보라.
:::

:::proof
쓰는 최댓값이 있는 것은 [[image-of-finite-set|유한집합의 상]]의 (1)과 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의한 것이다.

**(1)의 증명.** $b = (a, t)$로 두자. $a > m_i(t)$이면 모든 $j \ne i$에서 $b(j) = t(j) \le m_i(t) < a = b(i)$이므로 $\operatorname{win}(b) = i$이다. $a < m_i(t)$이면 $a \ge 0$이므로 $m_i(t) > 0$이고, $t(j) = m_i(t) > a$인 $j$가 있다. $b(i)$가 최댓값이 아니므로 $\operatorname{win}(b) \ne i$이다. 둘째 문장은 $a = b(i)$, $t = b_{-i}$에 이것을 쓴 것이다.

**(2)의 증명.** $a \in S_i$에 대하여 $u_i(a, t)$는 $z_i - m_i(t)$이거나 $0$이므로 $\max\{0, z_i - m_i(t)\}$ 이하이다. $u_i(z_i, t)$가 이 최댓값과 같음을 보이면 된다. $z_i > m_i(t)$이면 (1)에 의해 $i$가 이기고 이득은 $z_i - m_i(t) > 0$이다. $z_i < m_i(t)$이면 (1)에 의해 $i$가 지고 이득은 $0$이며 $z_i - m_i(t) < 0$이다. $z_i = m_i(t)$이면 이기든 지든 이득이 $0$이고 $z_i - m_i(t) = 0$이다.

**(3)의 증명.** (i) (2)에 의해 모든 $t$에서 $u_i(a, t) \le u_i(z_i, t)$이다. $r = (a + z_i)/2$로 두면 $r$은 $a$와 $z_i$ 사이에 있고 $r > 0$이다. 모든 $j \ne i$에서 $t(j) = r$로 두면 $N \ge 2$이므로 $m_i(t) = r$이다. $a < r < z_i$이면 (1)에 의해 $u_i(a, t) = 0 < z_i - r = u_i(z_i, t)$이다. $z_i < r < a$이면 $u_i(a, t) = z_i - r < 0 = u_i(z_i, t)$이다. 따라서 $z_i$가 $a$를 약하게 지배한다. 지배되는 전략과 우월 전략 항목의 (4)의 (v)에 의해 약하게 지배되는 $a$는 우월 전략이 아니다.

(ii) 이기는 사람은 늘 $1$이고 $m_1(\emptyset) = 0$이다.

**(4)의 증명.** 모든 $i$에서 $b(i)$가 우월 전략이므로 지배되는 전략과 우월 전략 항목의 (4)의 (iii)에 의해 순수 내시 균형이다. 둘째 문장은 $\operatorname{win}$의 정의이다.

**(5)의 증명.** $c > 0$이므로 $\operatorname{win}(b) = k$이고, $m_k(b_{-k}) = 0$이므로 $u_k(b) = z_k$이다. 사람 $k$가 어떤 $a$로 바꾸어도 이득은 $z_k$이거나 $0$이므로 늘지 않는다. $j \ne k$이면 $u_j(b) = 0$이고 $m_j(b_{-j}) = c$이다. $j$가 $a$로 바꾸었을 때 이득은 $0$이거나 $z_j - c < 0$이므로 늘지 않는다.

**(6)의 증명.** (i) 정직한 입찰로 이기면 이득이 $z_i - z_i = 0$이고 지면 $0$이므로, 모든 $t$에서 $u_i'(z_i, t) = 0$이다. $u_i'(z_i / 2, t)$는 $z_i / 2$이거나 $0$이므로 $0$ 이상이다. 모든 $j \ne i$에서 $t(j) = 0$이면 $z_i / 2 > 0 = m_i(t)$이므로 (1)에 의해 $i$가 이기고 $u_i'(z_i / 2, t) = z_i / 2 > 0$이다. 지배되는 전략과 우월 전략 항목의 (4)의 (v)에 의해 $z_i$는 우월 전략이 아니다.

(ii) $u_i'(a, t)$는 $-a$이거나 $0$이므로 $0$ 이하이고, $u_i'(0, t) = 0$이다.
:::

## 예시와 반례

:::example[세 사람의 2차가격 경매]
값이 $z_1 = 3$, $z_2 = 5$, $z_3 = 2$이고 모두 정직하게 적으면 사람 $2$가 이기고 $3$을 치러 이득이 $2$입니다. 다른 두 사람의 이득은 $0$입니다. 사람 $2$가 $4$나 $10$을 적어도 이기고 치르는 수가 $3$으로 같으므로 이득은 그대로 $2$입니다. $2$를 적으면 져서 $0$이 됩니다. 사람 $1$이 이기려고 $6$을 적으면 $5$를 치러 이득이 $-2$입니다.
:::

:::example[동점일 때]
$N = 2$이고 $z_1 = z_2 = 4$이며 둘 다 $4$를 적으면 사람 $1$이 이기고 $4$를 치릅니다. 두 사람의 이득은 모두 $0$입니다. 정직한 입찰이 다른 사람의 가장 큰 입찰과 같을 때에는 동점 규칙을 바꾸어 누가 이기게 해도 이득이 $0$입니다. 그래서 (2)의 증명은 동점 규칙이 어떻든 통합니다.
:::

:::counterexample[적을 수 있는 수가 몇 개뿐일 때의 약한 지배]
(3)의 (i)은 $0$ 이상의 모든 실수를 적을 수 있다는 것을 씁니다. $N = 2$이고 두 사람이 $0$과 $2$만 적을 수 있으며 $z_1 = 2$라 합시다. 사람 $2$가 $0$을 적으면 사람 $1$은 $0$을 적어도, $2$를 적어도 이기고 $0$을 치릅니다. 사람 $2$가 $2$를 적으면 사람 $1$의 이득은 $0$을 적든 $2$를 적든 $0$입니다. 두 전략이 늘 같은 이득을 주므로 둘 다 우월 전략입니다.
:::

## 확인 질문

:::check[2차가격 경매에서 다른 사람의 입찰을 미리 알고 있으면 $z_i$보다 나은 입찰이 있습니까?]
없습니다. (2)는 모든 $t$에서 성립하므로, $t$를 알고 고른 어떤 입찰도 $z_i$보다 큰 이득을 주지 않습니다. 1차가격 경매에서는 다릅니다. $z_i > m_i(t)$이면 $m_i(t)$와 $z_i$ 사이의 수를 적어 양수인 이득을 얻고, 어떤 수가 더 좋은지는 $t$에 달려 있습니다.
:::

:::check[(5)의 $b$에서 사람 $k$의 입찰 $c$는 우월 전략입니까?]
$N \ge 2$이면 아닙니다. $c \ne z_k$이므로 (3)의 (i)에 의해 $z_k$가 $c$를 약하게 지배합니다. 다른 사람들이 $z_k$와 $c$ 사이의 수를 적으면 $c$를 적은 사람 $k$의 이득은 음수입니다. $b$가 균형인 것은 다른 사람들이 $0$을 적고 있기 때문입니다.
:::
