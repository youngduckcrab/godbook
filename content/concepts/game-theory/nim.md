---
title: 님
title_en: Nim
aliases: [님 게임, 부통 정리, 미제르 님, Nim, Bouton's theorem, misère Nim]
kind: theorem
field: game-theory
msc: ["91A46"]
level: undergrad
summary: "돌 더미 여러 개에서 한 번에 한 더미의 돌을 하나 이상 가져가는 게임인 님의 지는 위치를 두 규칙에서 모두 구한다. 둘 수 없는 사람이 지는 규칙에서는 님 합이 0인 것이고, 마지막 수를 둔 사람이 지는 규칙에서는 돌이 둘 이상인 더미가 없을 때만 답이 달라진다."
requires: [finite-position-game, winning-and-losing-positions, nim-addition, grundy-number, sprague-grundy-theorem, function, set-operations, finite-set, subset-of-finite-set, finite-preimages-lemma, adding-or-removing-an-element, mathematical-induction, even-and-odd]
proof: full
sources:
  - ref: fenner-rogers-poset-games
    loc: "1절 Introduction, p.2 의 첫 문단; 1.1.1절 More examples, Nim 의 설명 p.4; 1.2절의 Fact 1.5 p.5; 2.5절 Impartial games and Sprague-Grundy theory, Corollary 2.29 뒤의 둘째 문단 p.19"
    checked: original
    note: "p.4 는 님을 사슬을 나란히 둔 부분순서집합의 게임으로 적는다. 사슬에서 점을 하나 골라 그 위를 모두 지우는 것이 더미에서 돌을 가져가는 것이다. p.19 는 그런디 수로 님을 풀고, 님 합의 가장 높은 자리가 1 인 더미를 줄이는 이기는 수를 적는다. (1)과 (2)이다. 이기는 수의 식이 출처에는 nj ⊕ (g(P))i 로 적혀 있는데 (g(P))i 는 한 자리의 값이므로, 더미의 크기는 nj ⊕ g(P) 로 읽어야 님 합이 0 이 된다. 출처는 Bouton 이 님에 이름을 붙이고 푼 해를 p.2 에서는 1901년, p.4 에서는 1902년으로 적는다. Fact 1.5 의 첫째 항은 움직이지 않는 점이 없는 대칭 사상이 있으면 둘째 사람이 상대의 수를 대칭으로 따라 두어 이긴다는 것이고, (3)에서 두 더미의 크기가 같은 경우가 그 예이다."
  - ref: combinatorial-games-lean
    loc: "CombinatorialGames/Game/Specific/Nim.lean:46–58 (nim, nim_def, moves_nim)"
    checked: original
    note: "출처는 더미 하나인 님을, 크기 o 에서 o 보다 작은 모든 크기로 갈 수 있는 게임으로 정의한다. 이 항목은 유한한 더미 여러 개를 나란히 둔 것을 님이라 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
번갈아 두는 유한한 게임, 끝 위치, 수순, 갈 수 있는 위치 전체 $X_x$, 두 규칙은 [[finite-position-game|번갈아 두는 유한한 게임]]의 것이다. 이기는 위치와 지는 위치는 [[winning-and-losing-positions|이기는 위치와 지는 위치]]의 것으로, 둘 수 없는 사람이 지는 규칙에 대한 말이다. $\oplus$는 [[nim-addition|님 합]]이다.

**님.** $k \ge 0$이 정수일 때, 더미가 $k$개인 **님**(Nim)은 [[grundy-number|님 더미]]의 게임 $k$개를 [[sprague-grundy-theorem|나란히 둔 게임]]이다. 위치는 $0$ 이상인 정수의 열 $(n_1, \dots, n_k)$이고, 한 번 둘 때 항 하나를 더 작은 $0$ 이상인 정수로 바꾼다. $n_i$를 $i$번째 더미의 크기라 한다. 크기가 $0$인 더미는 있어도 거기에 둘 수 없다. $k = 0$이거나 모든 $n_i$가 $0$인 것이 끝 위치이다.

**마지막 수를 둔 사람이 지는 규칙의 지는 위치.** $(X, \operatorname{Opt})$가 번갈아 두는 유한한 게임일 때 아래 (4)의 (i)이 주는 집합 $M \subseteq X$의 원소를 **마지막 수를 둔 사람이 지는 규칙에서 지는 위치**라 한다. 이기는 위치와 지는 위치의 $L$과는 다른 집합이다.

다음이 성립한다. (1)–(3)의 규칙은 둘 수 없는 사람이 지는 규칙이고, $(n_1, \dots, n_k)$는 님의 위치이며 $c = n_1 \oplus \cdots \oplus n_k$이다.

1. (부통) $(n_1, \dots, n_k)$의 그런디 수는 $c$이다. 따라서 $(n_1, \dots, n_k)$가 지는 위치인 것은 정확히 $c = 0$일 때이다.
2. (이기는 수) $c \ne 0$이면 $n_i \oplus c < n_i$인 $i$가 적어도 하나 있다. 지는 위치로 가는 수는 정확히, 그런 $i$ 하나를 골라 $i$번째 더미의 크기를 $n_i \oplus c$로 만드는 것들이다.
3. (더미가 하나이거나 둘일 때) 더미가 하나이면 $(n_1)$이 지는 위치인 것은 정확히 $n_1 = 0$일 때이고, 둘이면 $(n_1, n_2)$가 지는 위치인 것은 정확히 $n_1 = n_2$일 때이다.
4. (마지막 수를 둔 사람이 지는 규칙) $(X, \operatorname{Opt})$가 번갈아 두는 유한한 게임이라 하자.
   - (i) 다음을 만족하는 집합 $M \subseteq X$가 정확히 하나 있다. 모든 $x \in X$에 대하여 $x \in M$인 것은 정확히 $x$가 끝 위치가 아니고 $\operatorname{Opt}(x) \cap M = \emptyset$일 때이다.
   - (ii) $x \in X$라 하자. $M$의 원소가 아니고 끝 위치도 아닌 모든 $y \in X_x$에서 $s(y) \in \operatorname{Opt}(y) \cap M$인 $X_x$ 값의 함수 $s$가 있다. 이 규칙에서, $x \notin M$이면 첫 사람이, $x \in M$이면 둘째 사람이 자기 차례의 그런 $y$마다 $s(y)$로 두면 $x$에서 시작하는 끝까지 간 모든 수순에서 이긴다.
5. (마지막 돌을 가져간 사람이 지는 님) 님의 위치 $(n_1, \dots, n_k)$가 $M$의 원소인지는 다음과 같다.
   - (i) 모든 $n_i$가 $1$ 이하이면, $M$의 원소인 것은 정확히 $n_i = 1$인 $i$가 홀수 개일 때이다. 이때 $M$의 원소인 것은 정확히 지는 위치가 아닐 때, 곧 $c \ne 0$일 때이다.
   - (ii) $2$ 이상인 $n_i$가 있으면, $M$의 원소인 것은 정확히 $c = 0$일 때, 곧 지는 위치일 때이다.
:::

:::english
Finite games with alternating moves, terminal positions, plays, the set $X_x$ of reachable positions, and the two rules are as in the entry on finite games with alternating moves. Winning and losing positions are as in the entry on winning and losing positions; these words refer to the rule that the player who cannot move loses. The symbol $\oplus$ is the nim sum.

**Nim.** For an integer $k \ge 0$, **Nim** with $k$ heaps is the sum of $k$ copies of the game of a nim heap. The positions are the sequences $(n_1, \dots, n_k)$ of integers that are at least $0$, and a move replaces one term by a smaller integer that is at least $0$. We call $n_i$ the size of the $i$-th heap. Heaps of size $0$ are allowed, but no move can be made in them. The terminal positions are those with $k = 0$ or with all $n_i$ equal to $0$.

**Losing positions under misère play.** For a finite game with alternating moves $(X, \operatorname{Opt})$, the elements of the set $M \subseteq X$ given by (4)(i) below are called the **losing positions under misère play**, the rule under which the player who made the last move loses. This set is different from the set $L$ in the entry on winning and losing positions.

The following hold. In (1)–(3) the rule is that the player who cannot move loses, $(n_1, \dots, n_k)$ is a position of Nim, and $c = n_1 \oplus \cdots \oplus n_k$.

1. (Bouton) The Grundy number of $(n_1, \dots, n_k)$ is $c$. Hence $(n_1, \dots, n_k)$ is a losing position exactly when $c = 0$.
2. (Winning moves) If $c \ne 0$, there is at least one $i$ with $n_i \oplus c < n_i$. The moves to losing positions are exactly those that choose such an $i$ and make the size of the $i$-th heap $n_i \oplus c$.
3. (One or two heaps) With one heap, $(n_1)$ is a losing position exactly when $n_1 = 0$; with two heaps, $(n_1, n_2)$ is a losing position exactly when $n_1 = n_2$.
4. (Misère play) Let $(X, \operatorname{Opt})$ be a finite game with alternating moves.
   - (i) There is exactly one set $M \subseteq X$ such that for every $x \in X$, $x \in M$ exactly when $x$ is not terminal and $\operatorname{Opt}(x) \cap M = \emptyset$.
   - (ii) Let $x \in X$. There is a function $s$ with values in $X_x$, defined on all $y \in X_x$ that are neither elements of $M$ nor terminal, with $s(y) \in \operatorname{Opt}(y) \cap M$ for every such $y$. Under misère play, if $x \notin M$ then the first player, and if $x \in M$ then the second player, wins every complete play starting at $x$ in which that player moves to $s(y)$ at every such $y$ on their turn.
5. (Nim in which taking the last stone loses) Whether a position $(n_1, \dots, n_k)$ of Nim is in $M$ is determined as follows.
   - (i) If all $n_i$ are at most $1$, it is in $M$ exactly when the number of $i$ with $n_i = 1$ is odd. In this case it is in $M$ exactly when it is not a losing position, that is, when $c \ne 0$.
   - (ii) If some $n_i$ is at least $2$, it is in $M$ exactly when $c = 0$, that is, when it is a losing position.
:::

## 직관

돌 더미가 몇 개 있습니다. 자기 차례에 더미 하나를 골라 돌을 하나 이상, 원하는 만큼 가져갑니다. 다 가져가도 됩니다. 더 가져갈 돌이 없는 사람이 집니다. 이 게임이 님입니다.

더미가 둘이면 답이 쉽습니다. 두 더미의 크기를 같게 만들어 넘기고, 그 뒤로는 상대가 한쪽에서 가져간 만큼 다른 쪽에서 가져가면 됩니다. 더미가 셋 이상이면 "같게 만든다"를 대신하는 것이 "님 합을 $0$으로 만든다"입니다. 크기를 $2$의 거듭제곱의 합으로 써 놓고, 거듭제곱마다 나온 횟수가 모두 짝수가 되게 하는 것입니다.

마지막 돌을 가져간 사람이 지는 것으로 규칙을 바꾸면 처음에는 똑같이 둡니다. 크기가 $2$ 이상인 더미가 둘 이상 남아 있는 동안은 님 합을 $0$으로 만들어 넘기는 것이 여전히 옳습니다. 달라지는 것은 크기가 $2$ 이상인 더미가 꼭 하나 남았을 때입니다. 이때 둘 차례인 사람은 그 더미를 $0$이나 $1$로 줄여 크기 $1$인 더미의 개수를 마음대로 짝수나 홀수로 만들 수 있습니다. 두 규칙의 차이는 이때 어느 쪽을 고르느냐뿐입니다.

## 증명

:::idea
앞의 셋은 스프라그–그런디 정리를 님에 쓴 것이다. 마지막 수를 둔 사람이 지는 규칙에서는 $M$을 재귀로 정하고, (5)가 말하는 집합이 $M$의 조건을 만족하는지 확인한다. 크기 $2$ 이상인 더미가 하나뿐이면 님 합이 $0$일 수 없다는 것이 요점이다.
:::

:::hint
크기 $2$ 이상인 더미가 정확히 하나이면 나머지 더미의 님 합은 $0$이거나 $1$입니다.
:::

:::hint
크기 $2$ 이상인 더미가 둘 이상이면 한 번 둔 뒤에도 크기 $2$ 이상인 더미가 남습니다.
:::

:::proof
**(1)** [[sprague-grundy-theorem|스프라그–그런디 정리]]의 (2)와 [[grundy-number|그런디 수]]의 (6)이다.

**(2)** 스프라그–그런디 정리의 (3)에 의해 그런 $i$가 있고, $i$번째 더미를 크기 $m < n_i$로 만든 위치가 지는 위치인 것은 정확히 $m = n_i \oplus c$일 때이다. $\operatorname{Opt}(n_i)$는 $n_i$보다 작은 $0$ 이상인 정수 전체이므로 그런 수는 정확히 $n_i \oplus c < n_i$일 때 있다.

**(3)** (1)에서 $c = n_1$, $c = n_1 \oplus n_2$이고, 뒤의 것이 $0$인 것은 [[nim-addition|님 합]]의 (2)의 (iii)에 의해 정확히 $n_1 = n_2$일 때이다.

**(4)** (i) $x \in X$와 함수 $u : \operatorname{Opt}(x) \to \{0, 1\}$에 대하여 $x$가 끝 위치가 아니고 $u$가 값 $1$을 갖지 않으면 $\Phi(x, u) = 1$, 아니면 $\Phi(x, u) = 0$으로 정한다. [[finite-position-game|번갈아 두는 유한한 게임]]의 (3)에 의해 $g(x) = \Phi(x, g|_{\operatorname{Opt}(x)})$인 $g : X \to \{0, 1\}$이 정확히 하나 있고, $M = \{x : g(x) = 1\}$이 조건을 만족하는 하나뿐인 집합이다.

(ii) $y \notin M$이고 $y$가 끝 위치가 아니면 (i)에 의해 $\operatorname{Opt}(y) \cap M \ne \emptyset$이다. $X_x$는 같은 항목의 (4)에 의해 $\operatorname{Opt}$에 닫힌 유한집합이므로 그런 $y \in X_x$ 전체도 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이고, [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 2에 의해 $s$가 있다.

한 사람이 $s$대로 두는, $x$에서 시작하는 끝까지 간 수순 $x_0, \dots, x_n$을 생각한다. 그 사람은 $x \notin M$이면 첫 사람, $x \in M$이면 둘째 사람이다. 그 사람이 둘 차례인 $x_j$는 모두 $M$의 원소가 아니고 상대가 둘 차례인 $x_j$는 모두 $M$의 원소임을 $j$에 대한 [[mathematical-induction|귀납]]으로 보인다. $j = 0$이면 가정이다. $j < n$이라 하자. 그 사람의 차례이고 $x_j \notin M$이면 $x_j$는 끝 위치가 아니므로 $x_{j+1} = s(x_j) \in M$이다. 상대의 차례이고 $x_j \in M$이면 $\operatorname{Opt}(x_j) \cap M = \emptyset$이므로 $x_{j+1} \notin M$이다. 끝 위치 $x_n$은 $M$의 원소가 아니므로 $x_n$은 그 사람이 둘 차례이다. 그 사람이 첫 사람이면 $n$은 짝수, 둘째 사람이면 $n$은 홀수이고, 마지막 수를 둔 사람이 지는 규칙에서 그 사람이 이긴다.

**(5)** 크기 $1$인 더미가 $p$개이고 나머지가 크기 $0$이면 님 합은 $1$을 $p$번 님 합한 것이므로 $p$가 짝수이면 $0$, 홀수이면 $1$이다. 이것을 ($*$)라 하자. (i)의 둘째 문장은 ($*$)와 (1)에서 나온다.

님의 위치 가운데 모든 $n_i$가 $1$ 이하이고 $n_i = 1$인 $i$가 홀수 개인 것과, $2$ 이상인 $n_i$가 있고 $c = 0$인 것을 모두 모은 집합을 $A$라 하자. (4)의 (i)의 유일성에 의해 $A$가 다음 두 가지를 만족함을 보이면 $A = M$이다.

*$x \in A$이면 $x$는 끝 위치가 아니고 $\operatorname{Opt}(x) \cap A = \emptyset$이다.* 두 경우 모두 $0$이 아닌 $n_i$가 있으므로 끝 위치가 아니다. 모든 $n_i$가 $1$ 이하이면 한 번 두는 것은 크기 $1$인 더미 하나를 없애는 것이고, 크기 $1$인 더미가 짝수 개가 되므로 $A$의 원소가 아니다. $2$ 이상인 $n_i$가 있고 $c = 0$이라 하자. $2$ 이상인 것이 $n_i$ 하나뿐이면 나머지의 님 합 $e$는 ($*$)에 의해 $0$이거나 $1$이고, $0 = c = n_i \oplus e$에서 $n_i = e \le 1$이 되어 어긋난다. 따라서 $2$ 이상인 더미가 둘 이상이고 한 번 둔 뒤에도 하나 이상 남는다. 지는 위치에서 두면 이기는 위치가 되므로 둔 뒤의 님 합은 $0$이 아니다. 따라서 $A$의 원소가 아니다.

*$x \notin A$이고 $x$가 끝 위치가 아니면 $\operatorname{Opt}(x) \cap A \ne \emptyset$이다.* 모든 $n_i$가 $1$ 이하이면 크기 $1$인 더미는 짝수 개이고 $0$개가 아니다. 하나를 없애면 홀수 개가 되어 $A$의 원소이다. $2$ 이상인 $n_i$가 정확히 하나이면, 다른 더미 가운데 크기 $1$인 것이 짝수 개일 때는 $n_i$를 $1$로, 홀수 개일 때는 $0$으로 바꾸면 크기 $1$인 더미가 홀수 개가 되어 $A$의 원소이다. $2$ 이상인 더미가 둘 이상이면 $x \notin A$에서 $c \ne 0$이다. (2)의 수를 두면 님 합이 $0$이 되고, 바뀐 것은 더미 하나뿐이므로 크기 $2$ 이상인 더미가 남는다. 따라서 $A$의 원소이다.
:::

## 예시와 반례

:::example[더미 3, 5, 7]
$3 \oplus 5 = 6$이고 $6 \oplus 7 = 1$이므로 $c = 1$이고 이기는 위치입니다. $3 \oplus 1 = 2$, $5 \oplus 1 = 4$, $7 \oplus 1 = 6$은 모두 원래보다 작으므로 이기는 수가 셋입니다. 어느 더미에서든 돌을 하나만 가져가면 됩니다. $(3, 4, 6)$도 님 합이 $1$이지만 $4 \oplus 1 = 5$, $6 \oplus 1 = 7$은 커지므로, 이기는 수는 $3$을 $2$로 만드는 것 하나입니다.
:::

:::example[더미 1, 1, 3]
$c = 1 \oplus 1 \oplus 3 = 3$입니다. 둘 수 없는 사람이 지는 규칙에서는 $3$을 $0$으로 만들어 $(1, 1, 0)$을 넘깁니다. 마지막 돌을 가져간 사람이 지는 규칙에서는 $3$을 $1$로 만들어 $(1, 1, 1)$을 넘깁니다. 그 뒤로는 하나씩 가져갈 수밖에 없어 상대가 마지막 돌을 가져갑니다. 크기 $2$ 이상인 더미가 꼭 하나인 위치에서 두 규칙의 답이 갈라지는 모습입니다.
:::

:::example[더미가 없거나 모두 비었을 때]
$k = 0$이거나 모든 $n_i$가 $0$이면 $c = 0$이고 끝 위치입니다. 둘 수 없는 사람이 지는 규칙에서는 첫 사람이 집니다. 마지막 수를 둔 사람이 지는 규칙에서는 $M$의 원소가 아니고 첫 사람이 이깁니다. 크기 $1$인 더미가 $0$개이고 $0$은 짝수이므로 (5)의 (i)과 맞습니다.
:::

:::counterexample[돌의 개수의 홀짝으로 판정하기]
$(1, 2, 3)$은 돌이 모두 $6$개이고 $1 \oplus 2 \oplus 3 = 0$이므로 지는 위치입니다. $(1, 1, 2)$는 돌이 $4$개이고 $1 \oplus 1 \oplus 2 = 2$이므로 이기는 위치입니다. 돌의 개수가 짝수인지로는 지는 위치인지 알 수 없습니다.
:::

:::counterexample[두 규칙에서 모두 지는 위치]
$(2, 2)$는 두 규칙에서 모두 지는 위치입니다. 규칙을 바꾸면 이기는 위치와 지는 위치가 서로 바뀐다고 생각하기 쉽지만, 그것은 모든 더미의 크기가 $1$ 이하일 때뿐입니다. 마지막 돌을 가져간 사람이 지는 규칙으로 $(2, 2)$에서 첫 사람이 $(1, 2)$로 두면 상대는 $(1, 0)$을, $(0, 2)$로 두면 상대는 $(0, 1)$을 넘깁니다.
:::

## 역사와 맥락

Fenner 와 Rogers 는 님을 오래된 게임이라 하고, 이름을 붙이고 형식을 갖추어 설명하고 푼 것이 부통(C. L. Bouton)이라고 적습니다.

## 확인 질문

:::check[더미 1, 4, 5 에서 첫 사람은 어떻게 두어야 할까요?]
$1 \oplus 4 = 5$이고 $5 \oplus 5 = 0$이므로 지는 위치입니다. 상대가 (2)대로 두면 어떻게 두어도 집니다. 크기 $2$ 이상인 더미가 있으므로 마지막 돌을 가져간 사람이 지는 규칙에서도 마찬가지입니다.
:::

:::check[크기가 0 인 더미를 하나 더 놓으면 답이 달라질까요?]
달라지지 않습니다. 그 더미에는 둘 수 없고, $c \oplus 0 = c$이며, 크기 $1$인 더미나 크기 $2$ 이상인 더미의 개수도 그대로입니다. 그래서 다 가져간 더미를 치우든 빈 자리로 남겨 두든 같습니다.
:::
