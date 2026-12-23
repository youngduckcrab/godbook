---
title: 체르멜로 정리
title_en: Zermelo's Theorem
aliases: [Zermelo theorem, 차례 함수, 위치의 값, 전략, 비기게 두는 전략, 이기는 전략, turn function, value of a position, strategy, win-lose game, chess-like game]
kind: theorem
field: game-theory
msc: ["91A05", "91A46"]
level: undergrad
summary: "끝 위치마다 결과가 실수로 매겨진 두 사람의 유한한 게임에서 모든 위치는 값을 하나씩 갖고, 한 사람은 결과가 그 값 이상이 되게, 다른 사람은 그 값 이하가 되게 둘 수 있다. 결과가 이김, 짐, 비김뿐이면 세 경우 가운데 정확히 하나가 성립한다."
requires: [finite-position-game, winning-and-losing-positions, function, set-operations, finite-set, subset-of-finite-set, image-of-finite-set, image-and-preimage, finite-preimages-lemma, maximum-of-finite-set, order-properties-of-reals, adding-or-removing-an-element, mathematical-induction, cartesian-product, even-and-odd]
proof: full
sources:
  - ref: bonanno-game-theory
    loc: "2.5절 Perfect-information games with two players, Theorem 2.2 p.82, Theorem 2.3 p.83"
    checked: original
    note: "Theorem 2.2 는 결과가 둘뿐인 게임에서 한 사람이 이기는 전략을 갖는다는 것으로 (5)이고, Theorem 2.3 은 비김이 있는 게임이 세 갈래 가운데 하나에 든다는 것으로 (4)이다. 증명은 뒤에서부터 이득을 매기는 알고리즘으로 개요를 적으며, Theorem 2.2 뒤에 'Although we will not give a detailed proof' 라는 말이 있다. (1)의 V 를 정하는 식이 그 알고리즘이다."
  - ref: apt-simon-extensive-games
    loc: "10절 Win or lose and chess-like games, Theorem 21 p.36–37, Theorem 22 와 그 뒤 문단 p.37; 4절의 Figure 2 p.10"
    checked: original
    note: "Theorem 21 은 (5)에, Theorem 22 는 (4)에 해당한다. 출처는 나무의 꼭짓점 수에 대한 귀납으로 Theorem 21 을 증명하고 'Note that we did not assume that the players alternate their moves.' 라고 덧붙인다. Theorem 22 는 비김을 한 번은 이김으로, 한 번은 짐으로 바꾼 두 게임에 Theorem 21 을 써서 얻는다. '비김을 짐으로 바꾸기'가 같은 발상이다. 역사에 관한 말은 p.37 의 Theorem 22 뒤 문단이다. p.36 은 'The Matching Pennies game shows that in strategic win or lose games winning strategies may not exist.' 라고 적는다. 반례 '수를 동시에 내는 게임'과 같은 현상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
번갈아 두는 유한한 게임 $(X, \operatorname{Opt})$, 끝 위치, 수순, 끝까지 간 수순, 갈 수 있는 위치 전체 $X_x$는 [[finite-position-game|번갈아 두는 유한한 게임]]의 것이고, 이기는 위치 전체 $W$는 [[winning-and-losing-positions|이기는 위치와 지는 위치]]의 것이다. 실수의 유한집합의 $\max$, $\min$은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다.

**자료.** $(X, \operatorname{Opt})$가 번갈아 두는 유한한 게임이고 $E$가 끝 위치 전체의 집합이라 하자. 함수 $c : X - E \to \{1, 2\}$를 **차례 함수**, 함수 $u : E \to \mathbb{R}$를 **결과 함수**라 한다. $c(x) = i$이면 위치 $x$에서는 $i$번 사람이 둔다. 이 항목에서는 누가 둘지를 $c$가 정하고, 두 사람이 번갈아 둔다고 가정하지 않는다.

$x \in X$이고 $i \in \{1, 2\}$일 때, $c(y) = i$인 $y \in X_x - E$ 전체에서 정의되고 모든 $y$에서 $s(y) \in \operatorname{Opt}(y)$인 $X_x$ 값의 함수 $s$를 $x$에서 시작하는 $i$번 사람의 **전략**이라 한다. $x$에서 시작하는 수순 $x_0, \dots, x_n$에서 $i$번 사람이 **$s$대로 둔다**는 것은 $k < n$이고 $c(x_k) = i$인 모든 $k \ge 0$에서 $x_{k+1} = s(x_k)$라는 것이다. $v$가 실수일 때, 1번 사람의 전략 $s$가 **결과 $v$ 이상을 보장한다**는 것은 1번 사람이 $s$대로 두는, $x$에서 시작하는 모든 끝까지 간 수순 $x_0, \dots, x_n$에서 $u(x_n) \ge v$라는 것이고, 2번 사람의 전략이 **결과 $v$ 이하를 보장한다**는 것은 같은 꼴에서 $u(x_n) \le v$라는 것이다.

다음이 성립한다. $x$는 $X$의 원소이다.

1. (위치의 값) 다음을 만족하는 함수 $V : X \to \mathbb{R}$가 정확히 하나 있다. $x \in E$이면 $V(x) = u(x)$이고, $x \in X - E$이면
   $$
   \begin{aligned}
   &c(x) = 1 \text{이면} \\
   &\quad V(x) = \max_{y \in \operatorname{Opt}(x)} V(y), \\
   &c(x) = 2 \text{이면} \\
   &\quad V(x) = \min_{y \in \operatorname{Opt}(x)} V(y)
   \end{aligned}
   $$
   이다. $V(x)$를 위치 $x$의 **값**이라 한다. $V(x)$는 $E \cap X_x$의 어떤 원소에서의 $u$의 값이다.
2. (값을 보장하는 전략) $x$에서 시작하는 1번 사람의 전략 $s_1$과 2번 사람의 전략 $s_2$로서, $s_1$은 결과 $V(x)$ 이상을, $s_2$는 결과 $V(x)$ 이하를 보장하는 것이 있다. 더 나아가 $s_1$, $s_2$를 다음이 성립하게 잡을 수 있다. 모든 $y \in X_x$에 대하여, $y$에서 시작하는 끝까지 간 수순 $y_0, \dots, y_n$에서 $c(y_k) = 1$인 모든 $k < n$에 대하여 $y_{k+1} = s_1(y_k)$이면 $u(y_n) \ge V(y)$이고, $c(y_k) = 2$인 모든 $k < n$에 대하여 $y_{k+1} = s_2(y_k)$이면 $u(y_n) \le V(y)$이다.
3. (맞붙이기) $s_1$, $s_2$가 $x$에서 시작하는 1번 사람과 2번 사람의 전략이면, $x$에서 시작하고 두 사람이 각각 $s_1$, $s_2$대로 두는 끝까지 간 수순이 정확히 하나 있다. 따라서 실수 $v$, $v'$에 대하여 1번 사람에게 결과 $v$ 이상을 보장하는 전략이 있고 2번 사람에게 결과 $v'$ 이하를 보장하는 전략이 있으면 $v \le v'$이다. 1번 사람에게 결과 $v$ 이상을 보장하는 전략이 있는 것은 정확히 $v \le V(x)$일 때이고, 2번 사람에게 결과 $v$ 이하를 보장하는 전략이 있는 것은 정확히 $V(x) \le v$일 때이다.
4. (비김이 있는 경우) $u$의 값이 모두 $1$, $0$, $-1$ 가운데 하나이면 다음 셋 가운데 정확히 하나가 성립한다.
   - (i) 1번 사람에게 결과 $1$ 이상을 보장하는 전략이 있다.
   - (ii) 2번 사람에게 결과 $-1$ 이하를 보장하는 전략이 있다.
   - (iii) 1번 사람에게 결과 $0$ 이상을 보장하는 전략이 있고 2번 사람에게 결과 $0$ 이하를 보장하는 전략이 있다.
5. (비김이 없는 경우) $u$의 값이 모두 $1$이거나 $-1$이면 (4)의 (i)과 (ii) 가운데 정확히 하나가 성립한다.
6. (이기는 위치와의 관계) $(X, \operatorname{Opt})$로 다음 게임을 만든다. 위치의 집합은 $X \times \{1, 2\}$이고 $(x, 1)$에서 갈 수 있는 위치는 $y \in \operatorname{Opt}(x)$의 $(y, 2)$ 전체, $(x, 2)$에서 갈 수 있는 위치는 $y \in \operatorname{Opt}(x)$의 $(y, 1)$ 전체이다. 차례 함수는 $(x, i)$에서 $i$이고, 결과 함수는 끝 위치 $(x, 1)$에서 $-1$, 끝 위치 $(x, 2)$에서 $1$이다. 이것은 번갈아 두는 유한한 게임이고, 그 값 $V$에 대하여 $V(x, 1) = 1$인 것은 정확히 $x \in W$일 때이고 $V(x, 1) = -1$인 것은 정확히 $x \notin W$일 때이다. 또 $V(x, 2) = -V(x, 1)$이다.
:::

:::english
Finite games with alternating moves $(X, \operatorname{Opt})$, terminal positions, plays, complete plays, and the set $X_x$ of reachable positions are as in the entry on finite games with alternating moves, and the set $W$ of winning positions is as in the entry on winning and losing positions. The $\max$ and $\min$ of a finite set of real numbers are as in the entry on the maximum of a finite set.

**Data.** Let $(X, \operatorname{Opt})$ be a finite game with alternating moves and let $E$ be the set of all terminal positions. A function $c : X - E \to \{1, 2\}$ is called a **turn function** and a function $u : E \to \mathbb{R}$ an **outcome function**. If $c(x) = i$, then player $i$ moves at the position $x$. In this entry $c$ determines who moves, and we do not assume that the two players alternate.

For $x \in X$ and $i \in \{1, 2\}$, a **strategy** of player $i$ starting at $x$ is a function $s$ with values in $X_x$, defined on all $y \in X_x - E$ with $c(y) = i$, such that $s(y) \in \operatorname{Opt}(y)$ for every such $y$. In a play $x_0, \dots, x_n$ starting at $x$, player $i$ **moves according to $s$** if $x_{k+1} = s(x_k)$ for every $k \ge 0$ with $k < n$ and $c(x_k) = i$. For a real number $v$, a strategy $s$ of player 1 **guarantees an outcome of at least $v$** if $u(x_n) \ge v$ for every complete play $x_0, \dots, x_n$ starting at $x$ in which player 1 moves according to $s$, and a strategy of player 2 **guarantees an outcome of at most $v$** if $u(x_n) \le v$ in the same situation.

The following hold. Here $x$ is an element of $X$.

1. (Value of a position) There is exactly one function $V : X \to \mathbb{R}$ with the following property. If $x \in E$, then $V(x) = u(x)$, and if $x \in X - E$, then
   $$
   \begin{aligned}
   &\text{if } c(x) = 1, \\
   &\quad V(x) = \max_{y \in \operatorname{Opt}(x)} V(y), \\
   &\text{if } c(x) = 2, \\
   &\quad V(x) = \min_{y \in \operatorname{Opt}(x)} V(y) .
   \end{aligned}
   $$
   We call $V(x)$ the **value** of the position $x$. It is the value of $u$ at some element of $E \cap X_x$.
2. (Strategies guaranteeing the value) There are a strategy $s_1$ of player 1 and a strategy $s_2$ of player 2 starting at $x$ such that $s_1$ guarantees an outcome of at least $V(x)$ and $s_2$ guarantees an outcome of at most $V(x)$. Moreover, $s_1$ and $s_2$ can be taken so that the following holds. For every $y \in X_x$ and every complete play $y_0, \dots, y_n$ starting at $y$, if $y_{k+1} = s_1(y_k)$ for all $k < n$ with $c(y_k) = 1$, then $u(y_n) \ge V(y)$, and if $y_{k+1} = s_2(y_k)$ for all $k < n$ with $c(y_k) = 2$, then $u(y_n) \le V(y)$.
3. (Playing two strategies against each other) If $s_1$ and $s_2$ are strategies of player 1 and player 2 starting at $x$, then there is exactly one complete play starting at $x$ in which the two players move according to $s_1$ and $s_2$ respectively. Hence, for real numbers $v$ and $v'$, if player 1 has a strategy guaranteeing an outcome of at least $v$ and player 2 has a strategy guaranteeing an outcome of at most $v'$, then $v \le v'$. Player 1 has a strategy guaranteeing an outcome of at least $v$ exactly when $v \le V(x)$, and player 2 has a strategy guaranteeing an outcome of at most $v$ exactly when $V(x) \le v$.
4. (With draws) If every value of $u$ is one of $1$, $0$, $-1$, then exactly one of the following three holds.
   - (i) Player 1 has a strategy guaranteeing an outcome of at least $1$.
   - (ii) Player 2 has a strategy guaranteeing an outcome of at most $-1$.
   - (iii) Player 1 has a strategy guaranteeing an outcome of at least $0$, and player 2 has a strategy guaranteeing an outcome of at most $0$.
5. (Without draws) If every value of $u$ is $1$ or $-1$, then exactly one of (i) and (ii) in (4) holds.
6. (Relation to winning positions) From $(X, \operatorname{Opt})$ we build the following game. The set of positions is $X \times \{1, 2\}$; the options of $(x, 1)$ are all $(y, 2)$ with $y \in \operatorname{Opt}(x)$, and the options of $(x, 2)$ are all $(y, 1)$ with $y \in \operatorname{Opt}(x)$. The turn function takes the value $i$ at $(x, i)$, and the outcome function takes the value $-1$ at a terminal position $(x, 1)$ and $1$ at a terminal position $(x, 2)$. This is a finite game with alternating moves, and its value $V$ satisfies $V(x, 1) = 1$ exactly when $x \in W$ and $V(x, 1) = -1$ exactly when $x \notin W$. Moreover, $V(x, 2) = -V(x, 1)$.
:::

## 직관

이기고 지는 것만 있던 게임에 점수를 붙여 봅시다. 끝 위치마다 실수가 하나 적혀 있고, 1번 사람은 그 수가 크기를, 2번 사람은 작기를 바란다고 읽을 수 있습니다. 비기는 게임이면 1번이 이긴 것을 $1$, 비긴 것을 $0$, 2번이 이긴 것을 $-1$로 적으면 됩니다.

끝에서부터 거꾸로 수를 옮겨 적습니다. 한 번 두면 끝나는 위치에서 1번 사람이 둘 차례이면 갈 수 있는 위치에 적힌 수 가운데 가장 큰 것을, 2번 사람 차례이면 가장 작은 것을 적습니다. 이렇게 위로 올라가면 모든 위치에 수가 하나씩 적힙니다. 이것이 $V$입니다.

$V(x)$의 뜻은 (2)와 (3)이 말해 줍니다. 1번 사람은 상대가 어떻게 두든 결과가 $V(x)$보다 작아지지 않게 둘 수 있고, 2번 사람은 $V(x)$보다 커지지 않게 둘 수 있습니다. 두 약속이 같은 수에서 만나므로 어느 쪽도 그보다 나은 것을 보장받지 못합니다. 결과로 나올 수 있는 수가 셋뿐이면 $V(x)$도 그 셋 가운데 하나이고, 이것이 "한쪽이 이기게 할 수 있거나, 다른 쪽이 이기게 할 수 있거나, 둘 다 지지 않게 할 수 있다"는 정리입니다.

이 정리는 어느 경우인지를 알려 주지는 않습니다. 원리로는 끝에서부터 적어 올라가면 알 수 있지만, 위치의 수가 너무 많으면 실제로 해낼 수 없습니다.

## 증명

:::idea
$V$는 위치에 대한 재귀로 얻는다. 1번 사람은 자기 차례마다 $V$가 그대로인 곳으로 두면 된다. 2번 사람의 차례에서는 $V$가 작아지지 않으므로 수순을 따라 $V$가 줄지 않는다. 배타성은 두 전략을 맞붙여 하나의 결과를 보면 나온다.
:::

:::hint
$c(y) = 2$이고 $z \in \operatorname{Opt}(y)$이면 $V(z)$와 $V(y)$ 가운데 어느 쪽이 클까요?
:::

:::hint
(4)에서 (i)과 (iii)이 함께 성립한다면, (i)의 전략과 (iii)의 2번 사람의 전략을 맞붙였을 때 결과는 얼마일까요?
:::

:::proof
**(1)** $Y = \mathbb{R}$로 두고 $x \in X$와 함수 $t : \operatorname{Opt}(x) \to \mathbb{R}$에 대하여 $\Phi(x, t)$를 $x \in E$이면 $u(x)$, $x \notin E$이고 $c(x) = 1$이면 $t$의 값의 최댓값, $c(x) = 2$이면 $t$의 값의 최솟값으로 정한다. $x \notin E$이면 $\operatorname{Opt}(x)$가 공집합이 아닌 유한집합이므로 $t$의 값 전체는 [[image-of-finite-set|유한집합의 상]]의 1에 의해 공집합이 아닌 유한집합이고, [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 1에 의해 최댓값과 최솟값이 있다. [[finite-position-game|번갈아 두는 유한한 게임]]의 (3)에 의해 $V$가 정확히 하나 있다.

$V(x)$가 $E \cap X_x$의 어떤 원소에서의 $u$의 값인 $x$ 전체를 $P$라 하고 $\operatorname{Opt}(x) \subseteq P$라 하자. $x \in E$이면 $x \in X_x$이고 $V(x) = u(x)$이다. $x \notin E$이면 $V(x)$는 어떤 $y \in \operatorname{Opt}(x)$의 $V(y)$이고, 이것은 $E \cap X_y$의 원소에서의 $u$의 값이며 $X_y \subseteq X_x$이다. 따라서 $x \in P$이고, 같은 항목의 (2)에 의해 $P = X$이다.

**(2)** 같은 항목의 (4)에 의해 $X_x$는 $\operatorname{Opt}$에 닫힌 유한집합이다. $c(y) = 1$인 $y \in X_x - E$ 전체의 집합 $I_1$은 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이고, 그런 $y$마다 (1)에 의해 $V(z) = V(y)$인 $z \in \operatorname{Opt}(y)$가 있다. [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 2에 의해 모든 $y \in I_1$에서 $s_1(y) \in \operatorname{Opt}(y)$이고 $V(s_1(y)) = V(y)$인 함수 $s_1 : I_1 \to X_x$가 있다. 같은 방법으로 $c(y) = 2$인 $y$ 전체 $I_2$에서 $s_2(y) \in \operatorname{Opt}(y)$이고 $V(s_2(y)) = V(y)$인 $s_2 : I_2 \to X_x$를 얻는다.

$y \in X_x$이고 $y_0, \dots, y_n$이 $y$에서 시작하는 끝까지 간 수순이며 $c(y_k) = 1$인 모든 $k < n$에서 $y_{k+1} = s_1(y_k)$라 하자. $k < n$이면 $V(y_{k+1}) \ge V(y_k)$이다. $c(y_k) = 1$이면 두 값이 같고, $c(y_k) = 2$이면 $V(y_k)$가 $\operatorname{Opt}(y_k)$에서의 $V$의 값의 최솟값이기 때문이다. $k$에 대한 [[mathematical-induction|귀납]]으로 $u(y_n) = V(y_n) \ge V(y_0) = V(y)$이다. $s_2$에 대해서는 $c(y_k) = 2$일 때 두 값이 같고 $c(y_k) = 1$일 때 $V(y_{k+1}) \le V(y_k)$이므로 $u(y_n) \le V(y)$이다. $y = x$로 두면 첫 문장을 얻는다.

**(3)** $X_x - E$의 원소 $y$에 $c(y) = 1$이면 $s_1(y)$, $c(y) = 2$이면 $s_2(y)$를 대응시키는 함수를 $s$라 하자. $y \in X_x$에서 시작하고 두 사람이 $s_1$, $s_2$대로 두는 끝까지 간 수순은, $k < n$인 모든 $k$에서 $y_{k+1} = s(y_k)$인 끝까지 간 수순이다. $X_x$의 게임(번갈아 두는 유한한 게임의 (5))에서 그런 수순이 정확히 하나인 $y$ 전체를 $P$라 하고 $\operatorname{Opt}(y) \subseteq P$라 하자. $y \in E$이면 $y$ 하나로 된 수순뿐이다. $y \notin E$이면 그런 수순은 $n \ge 1$이고, $s(y)$에서 시작하는 그런 수순의 앞에 $y$를 붙인 것과 같으므로 정확히 하나이다. 따라서 $P = X_x$이다.

$s_1$이 결과 $v$ 이상을, $s_2$가 결과 $v'$ 이하를 보장하면 이 하나뿐인 수순의 끝 위치 $e$에서 $v \le u(e) \le v'$이다. $v \le V(x)$이면 (2)의 $s_1$이 결과 $v$ 이상을 보장한다. 거꾸로 1번 사람에게 결과 $v$ 이상을 보장하는 전략이 있으면 (2)의 $s_2$와 맞붙여 $v \le V(x)$이다. 2번 사람에 대해서도 같다.

**(4)** (1)에 의해 $V(x)$는 $1$, $0$, $-1$ 가운데 하나이다. (3)에 의해 (i)은 $1 \le V(x)$, 곧 $V(x) = 1$과, (ii)는 $V(x) \le -1$, 곧 $V(x) = -1$과, (iii)은 $0 \le V(x)$이고 $V(x) \le 0$, 곧 $V(x) = 0$과 같다.

**(5)** (1)에 의해 $V(x)$는 $1$이거나 $-1$이고, (4)의 증명과 같이 (i)은 $V(x) = 1$, (ii)는 $V(x) = -1$과 같다.

**(6)** $h$가 $(X, \operatorname{Opt})$의 높이 함수이면 $(x, i)$에 $h(x)$를 대응시키는 함수가 새 게임의 높이 함수이고, $(x, i)$에서 갈 수 있는 위치의 집합은 $\operatorname{Opt}(x)$와 원소의 개수가 같은 유한집합이다. $(x, i)$가 끝 위치인 것은 정확히 $x$가 끝 위치일 때이다. (1)에 의해 $V$의 값은 $1$이거나 $-1$이다.

$x \in W$이면 $V(x, 1) = 1$, $V(x, 2) = -1$이고 $x \notin W$이면 $V(x, 1) = -1$, $V(x, 2) = 1$인 $x$ 전체를 $P$라 하고 $\operatorname{Opt}(x) \subseteq P$라 하자. $x$가 끝 위치이면 $x \notin W$이고 결과 함수의 정의에 의해 $x \in P$이다. $x$가 끝 위치가 아니라 하자. [[winning-and-losing-positions|이기는 위치와 지는 위치]]의 (2)에 의해 $x \in W$이면 $\operatorname{Opt}(x)$에 $W$의 원소가 아닌 $y$가 있고 $V(y, 2) = 1$, $V(y, 1) = -1$이므로 $V(x, 1)$은 최댓값 $1$, $V(x, 2)$는 최솟값 $-1$이다. $x \notin W$이면 $\operatorname{Opt}(x)$의 모든 원소 $y$가 $W$에 속하여 $V(y, 2) = -1$, $V(y, 1) = 1$이므로 $V(x, 1) = -1$, $V(x, 2) = 1$이다. 따라서 $x \in P$이고, 위치에 대한 귀납에 의해 $P = X$이다.
:::

## 예시와 반례

:::example[더 많이 가져가기]
성냥개비 $4$개에서 1번 사람부터 번갈아 $1$개나 $2$개를 가져가고, 성냥개비가 없어지면 더 많이 가져간 사람이 이긴다고 합시다. 위치는 (남은 개수, 1번이 앞선 개수, 다음에 둘 사람)입니다. 결과는 1번이 앞서면 $1$, 같으면 $0$, 뒤지면 $-1$입니다.

남은 것이 $1$개이면 가져갈 수밖에 없으므로
$$
\begin{aligned}
V(1, 1, 2) &= 0, \\
V(1, -1, 1) &= 0, \\
V(1, 1, 1) &= 1
\end{aligned}
$$
입니다. 남은 것이 $2$개이면 $V(2, 0, 1) = 1$(모두 가져갑니다)이고 $V(2, 2, 2) = 0$입니다. 뒤의 것은 2번이 $2$개를 가져가 결과 $0$이 되고, $1$개를 가져가면 $V(1, 1, 1) = 1$이기 때문입니다. $3$개에서 2번 차례인 $(3, 1, 2)$에서는 $1$개를 가져가면 $V(2, 0, 1) = 1$, $2$개를 가져가면 $V(1, -1, 1) = 0$이므로 $V(3, 1, 2) = 0$입니다. 처음 위치에서는 $1$개를 가져가도 $2$개를 가져가도 값이 $0$이므로 $V(4, 0, 1) = 0$이고, (4)의 (iii)인 경우입니다.
:::

:::example[처음부터 끝 위치인 경우]
$x \in E$이면 두 사람의 전략은 정의역이 공집합인 함수 하나뿐이고, $x$에서 시작하는 끝까지 간 수순은 $x$ 하나로 된 것뿐입니다. $V(x) = u(x)$이고 (4)의 세 경우는 $u(x)$가 $1$, $-1$, $0$인 경우입니다.
:::

:::example[비김을 짐으로 바꾸기]
$u$의 값이 $1$, $0$, $-1$일 때 값 $0$을 $-1$로 바꾼 결과 함수를 $u'$이라 합시다. $u'$에는 비김이 없으므로 (5)를 쓸 수 있습니다. $u'$에서 1번 사람이 결과 $1$을 보장하는 전략은 $u$에서도 그렇고 거꾸로도 그렇습니다. $u'$에서 2번 사람이 결과 $-1$을 보장하는 전략은 $u$에서 결과 $0$ 이하를 보장하는 전략입니다. 그래서 (5)만으로도 "1번이 이기게 할 수 있거나 2번이 지지 않게 할 수 있다"를 얻습니다.
:::

:::counterexample[수를 동시에 내는 게임]
두 사람이 동전의 앞면이나 뒷면을 동시에 내고, 같으면 1번이 이겨 결과가 $1$, 다르면 2번이 이겨 결과가 $-1$이라 합시다. 1번이 무엇을 내기로 정하든 2번이 다른 것을 내면 $-1$이고, 2번이 무엇을 내기로 정하든 1번이 같은 것을 내면 $1$입니다. 어느 쪽도 이김을 보장하지 못합니다. 이 게임은 상대가 둔 것을 보고 두는 게임이 아니어서 이 항목의 자료로 적은 것이 아닙니다. 1번이 먼저 내고 2번이 그것을 본 뒤에 낸다면 이 항목의 틀에 들어오고, 그때는 2번이 이기게 할 수 있습니다.
:::

## 역사와 맥락

Apt 와 Simon 은 비김이 있는 게임에 관한 이 결과가 체르멜로의 1913년 논문에 돌려지지만, 그 논문에는 생각만 있고 결과가 형식을 갖추어 진술되지는 않았다는 지적이 있다고 적습니다. Bonanno 는 체스의 규칙이 모든 판이 유한하게 끝나도록 보장하는지에 대해 의견이 일치하지 않는 듯하다고 적고, 틱택토와 체커는 세 갈래 가운데 셋째에 들지만 체스가 어느 갈래에 드는지는 2015년 현재 알려져 있지 않다고 적습니다.

## 확인 질문

:::check[전략을 "지금 위치"의 함수로만 정하면, 지금까지의 수순을 보고 두는 사람에게는 손해일까요?]
보장할 수 있는 결과에서는 손해가 아닙니다. 지금까지의 수순 전체를 위치로 삼은 게임을 생각하면, 수순마다 그 마지막 위치의 $V$를 적은 함수가 (1)의 식을 만족하므로 처음 위치의 값이 같습니다. (3)에 의해 보장할 수 있는 결과의 한계는 값으로 정해지므로 두 게임에서 같습니다.
:::

:::check[1번 사람의 결과를 $V(x)$ 이상으로 보장하는 전략은 하나뿐일까요?]
그렇지 않을 수 있습니다. '더 많이 가져가기'의 처음 위치에서는 $1$개를 가져가는 것도 $2$개를 가져가는 것도 값이 $0$인 위치로 갑니다. (2)는 그런 전략이 있다는 것만 말합니다.
:::
