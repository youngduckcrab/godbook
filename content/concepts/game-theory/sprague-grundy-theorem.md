---
title: 스프라그–그런디 정리
title_en: Sprague–Grundy Theorem
aliases: [스프라그-그런디 정리, 나란히 둔 게임, 게임의 합, Sprague-Grundy theorem, sum of games, disjunctive sum]
kind: theorem
field: game-theory
msc: ["91A46"]
level: undergrad
summary: "여러 게임을 나란히 놓고 한 번에 한 게임에만 두는 게임의 그런디 수는 각 게임의 그런디 수의 님 합이다. 그래서 지는 위치는 님 합이 0인 위치이고, 님 합이 0이 아니면 이기는 수를 찾을 수 있다."
requires: [finite-position-game, winning-and-losing-positions, nim-addition, grundy-number, operations-on-countable-sets, function, finite-set, disjoint-union-count, image-of-finite-set, set-operations, mathematical-induction, well-ordering-principle]
proof: full
sources:
  - ref: fenner-rogers-poset-games
    loc: "1.1절, Definition 1.2 p.3; 2.3절의 Definition 2.6 p.9; 2.5절 Impartial games and Sprague-Grundy theory, 첫 부분 p.16, 동치의 정의 p.17, Theorem 2.28 과 증명 p.18–19, Corollary 2.29 와 그 뒤 문단 p.19"
    checked: original
    note: "Theorem 2.28 은 두 게임의 합에 대한 (2)이고, 증명은 합의 그런디 수보다 작은 수로 가는 수를 이진 자리로 찾는다. 이 항목은 여러 게임을 한꺼번에 다루고 그 자리의 셈을 님 합의 (4)에 맡긴다. 출처는 두 게임의 합이 지는 위치인 것을 두 게임이 equivalent 라고 정의하고, Corollary 2.29 에서 그런디 수가 같은 것과 같다고 한다. (4)의 (i)이다. 그 뒤의 'every game is equivalent to a single NIM stack' 은 (4)의 (ii)에 해당한다. 두 게임의 합은 Definition 1.2 와 2.6 에서 정의한다. 이 항목은 동치라는 말을 정의하지 않는다. 출처는 이론을 R. P. Sprague 와 P. M. Grundy 가 세웠다고 적는다."
  - ref: combinatorial-games-lean
    loc: "CombinatorialGames/Game/Impartial/Grundy.lean:80–100 (grundyFor_add), 137–150 (nim_grundy_equiv), 152–164 (grundy_eq_iff_equiv_nim, grundy_eq_iff_equiv), 185–187 (grundy_add)"
    checked: original
    note: "grundyFor_add 와 grundy_add 는 두 게임의 합에 대한 (2)이고, nim_grundy_equiv 는 위치가 그 그런디 수만큼의 님 더미와 동치라는 것으로 (4)의 (ii)에 해당한다. grundy_eq_iff_equiv 는 그런디 수가 같은 것과 동치인 것이 같은 말이라는 것으로 (4)의 (i)이다. 출처의 게임은 유한하지 않을 수 있고 값이 서수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
번갈아 두는 유한한 게임, 높이 함수, 끝 위치는 [[finite-position-game|번갈아 두는 유한한 게임]]의 것이고, 이기는 위치와 지는 위치는 [[winning-and-losing-positions|이기는 위치와 지는 위치]], 님 합 $\oplus$와 빈 님 합 $0$은 [[nim-addition|님 합]], 그런디 수 $\operatorname{gr}$과 크기 $m$인 님 더미는 [[grundy-number|그런디 수]]의 것이다. 규칙은 둘 수 없는 사람이 지는 규칙이다.

**나란히 둔 게임.** $n \ge 0$이 정수이고 $1 \le k \le n$인 $k$마다 번갈아 두는 유한한 게임 $(X_k, \operatorname{Opt}_k)$가 정해져 있다고 하자. $Y$를 $X_1, \dots, X_n$을 모두 부분집합으로 갖는 집합(예를 들어 합집합)이라 하고
$$
X = \operatorname{Seq}(X_1, \dots, X_n)
$$
이라 하자. 이것은 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 것으로, 모든 $k$에서 $x_k \in X_k$인 열 $(x_1, \dots, x_n)$ 전체의 집합이다. $x = (x_1, \dots, x_n) \in X$에서 한 번 두어 갈 수 있는 위치는, 어떤 $k$ 하나와 $y \in \operatorname{Opt}_k(x_k)$에 대하여 $k$번째 항만 $x_k$에서 $y$로 바꾼 열이다. 이 게임 $(X, \operatorname{Opt})$를 $n$개의 게임을 **나란히 둔 게임**이라 한다. $k$번째 항을 $y$로 바꾸는 것을 "$k$번째 게임에서 $y$로 둔다"고 말한다.

다음이 성립한다. $x = (x_1, \dots, x_n)$은 $X$의 원소이고
$$
c = \operatorname{gr}(x_1) \oplus \cdots \oplus \operatorname{gr}(x_n)
$$
이다. $\operatorname{gr}(x_k)$는 $(X_k, \operatorname{Opt}_k)$에서의 그런디 수이다.

1. (게임이 된다) 나란히 둔 게임은 번갈아 두는 유한한 게임이고, $h_k$가 $(X_k, \operatorname{Opt}_k)$의 높이 함수이면 $x$에 $h_1(x_1) + \cdots + h_n(x_n)$을 대응시키는 함수가 높이 함수이다. $x$가 끝 위치인 것은 정확히 모든 $x_k$가 끝 위치일 때이다. $n = 0$이면 위치는 빈 열 하나이고 끝 위치이다. $n = 1$이면 $(X_1, \operatorname{Opt}_1)$에서 $x_1$을 길이 $1$인 열 $(x_1)$로 바꿔 쓴 것이다. 어떤 $X_k$가 공집합이면 $X = \emptyset$이다.
2. (스프라그–그런디 정리) 나란히 둔 게임에서 $\operatorname{gr}(x) = c$이다. 따라서 $x$가 지는 위치인 것은 정확히 $c = 0$일 때이다.
3. (이기는 수) $c \ne 0$이라 하자.
   - (i) $k$번째 게임에서 $y \in \operatorname{Opt}_k(x_k)$로 둔 위치가 지는 위치인 것은 정확히 $\operatorname{gr}(y) = \operatorname{gr}(x_k) \oplus c$일 때이다.
   - (ii) $\operatorname{gr}(x_k) \oplus c < \operatorname{gr}(x_k)$인 $k$가 적어도 하나 있고, 그런 $k$마다 $\operatorname{gr}(y) = \operatorname{gr}(x_k) \oplus c$인 $y \in \operatorname{Opt}_k(x_k)$가 있다.
4. (두 게임)
   - (i) $n = 2$일 때 $(x_1, x_2)$가 지는 위치인 것은 정확히 $\operatorname{gr}(x_1) = \operatorname{gr}(x_2)$일 때이다.
   - (ii) $(X_1, \operatorname{Opt}_1)$과 님 더미의 게임을 나란히 두었을 때, $x_1$과 크기 $m$인 님 더미의 위치 $(x_1, m)$이 지는 위치인 것은 정확히 $\operatorname{gr}(x_1) = m$일 때이다.
:::

:::english
Finite games with alternating moves, height functions, and terminal positions are as in the entry on finite games with alternating moves; winning and losing positions are as in the entry on winning and losing positions; the nim sum $\oplus$ and the empty nim sum $0$ are as in the entry on nim addition; the Grundy number $\operatorname{gr}$ and nim heaps of size $m$ are as in the entry on Grundy numbers. The rule is that the player who cannot move loses.

**Games played side by side.** Let $n \ge 0$ be an integer, and for each $k$ with $1 \le k \le n$ let $(X_k, \operatorname{Opt}_k)$ be a finite game with alternating moves. Let $Y$ be a set containing all of $X_1, \dots, X_n$ as subsets (for example, their union), and let
$$
X = \operatorname{Seq}(X_1, \dots, X_n) .
$$
This is the notation of the entry on operations on countable sets: the set of all sequences $(x_1, \dots, x_n)$ with $x_k \in X_k$ for every $k$. The options of $x = (x_1, \dots, x_n) \in X$ are the sequences obtained by changing, for one $k$ and one $y \in \operatorname{Opt}_k(x_k)$, only the $k$-th term from $x_k$ to $y$. This game $(X, \operatorname{Opt})$ is called the **sum** of the $n$ games, or the $n$ games played side by side. Changing the $k$-th term to $y$ is called moving to $y$ in the $k$-th game.

The following hold. Here $x = (x_1, \dots, x_n)$ is an element of $X$ and
$$
c = \operatorname{gr}(x_1) \oplus \cdots \oplus \operatorname{gr}(x_n) ,
$$
where $\operatorname{gr}(x_k)$ is the Grundy number in $(X_k, \operatorname{Opt}_k)$.

1. (It is a game) The sum is a finite game with alternating moves, and if $h_k$ is a height function of $(X_k, \operatorname{Opt}_k)$, then the function assigning $h_1(x_1) + \cdots + h_n(x_n)$ to $x$ is a height function. The position $x$ is terminal exactly when all $x_k$ are terminal. For $n = 0$ the only position is the empty sequence, and it is terminal. For $n = 1$ the sum is $(X_1, \operatorname{Opt}_1)$ with $x_1$ written as the sequence $(x_1)$ of length $1$. If some $X_k$ is empty, then $X = \emptyset$.
2. (Sprague–Grundy theorem) In the sum, $\operatorname{gr}(x) = c$. Hence $x$ is a losing position exactly when $c = 0$.
3. (Winning moves) Let $c \ne 0$.
   - (i) Moving to $y \in \operatorname{Opt}_k(x_k)$ in the $k$-th game leads to a losing position exactly when $\operatorname{gr}(y) = \operatorname{gr}(x_k) \oplus c$.
   - (ii) There is at least one $k$ with $\operatorname{gr}(x_k) \oplus c < \operatorname{gr}(x_k)$, and for every such $k$ there is a $y \in \operatorname{Opt}_k(x_k)$ with $\operatorname{gr}(y) = \operatorname{gr}(x_k) \oplus c$.
4. (Two games)
   - (i) For $n = 2$, $(x_1, x_2)$ is a losing position exactly when $\operatorname{gr}(x_1) = \operatorname{gr}(x_2)$.
   - (ii) In the sum of $(X_1, \operatorname{Opt}_1)$ and the game of a nim heap, the position $(x_1, m)$ consisting of $x_1$ and a nim heap of size $m$ is a losing position exactly when $\operatorname{gr}(x_1) = m$.
:::

## 직관

게임판을 여러 개 늘어놓고, 자기 차례마다 판 하나를 골라 거기에만 한 번 둡니다. 모든 판에서 둘 수 없게 된 사람이 집니다. 커다란 게임이 서로 영향을 주지 않는 조각으로 나뉘는 일은 흔하므로, 조각의 정보만으로 전체를 풀 수 있으면 셈이 크게 줄어듭니다.

판이 둘이고 두 판이 똑같으면 지는 위치입니다. 상대가 한 판에 두는 대로 다른 판에 따라 두면 되기 때문입니다. 정리의 (4)는 두 판이 똑같지 않아도 그런디 수만 같으면 마찬가지라고 말합니다. 그래서 전체의 승패를 따질 때 판 하나를 돌이 $\operatorname{gr}(x_k)$개인 더미로 바꿔 놓아도 됩니다.

바꿔 놓은 더미에서와 다르게, 진짜 판에서는 그런디 수가 커지는 쪽으로 둘 수도 있습니다. 하지만 상대가 그렇게 두면 곧바로 원래의 그런디 수로 되돌려 놓는 수가 있습니다. 커진 수보다 원래의 수가 작아서, 그런디 수의 성질에 의해 그리로 갈 수 있기 때문입니다.

## 증명

:::idea
$x$에 님 합 $c$를 대응시키는 함수가 그런디 수의 두 조건을 만족하는지만 보면 된다. 한 게임에서 두면 님 합이 바뀌고, $c$보다 작은 $d$로 가는 수는 님 합의 (4)의 (ii)가 알려 주는 게임에 있다.
:::

:::hint
$d < c$일 때 $\operatorname{gr}(x_k) \oplus c \oplus d < \operatorname{gr}(x_k)$인 $k$가 있습니다. $k$번째 게임에서 어떤 그런디 수의 위치로 두면 될까요?
:::

:::proof
**(1)** $\operatorname{Opt}(x)$는 $k = 1, \dots, n$마다 $y \in \operatorname{Opt}_k(x_k)$에 $k$번째 항을 $y$로 바꾼 열을 대응시킨 함수의 치역을 합한 것이다. 치역은 [[image-of-finite-set|유한집합의 상]]의 1에 의해 유한집합이고, 유한집합 $n$개의 합집합은 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3을 써서 $n$에 대한 [[mathematical-induction|귀납]]으로 유한집합이다. $k$번째 게임에서 $y$로 두면 $h_k(y) < h_k(x_k)$이고 다른 항은 그대로이므로 합이 작아진다. $\operatorname{Opt}(x) = \emptyset$인 것은 정확히 모든 $k$에서 $\operatorname{Opt}_k(x_k) = \emptyset$일 때이다. $n = 0$, $n = 1$, $X_k = \emptyset$인 경우의 문장은 $\operatorname{Seq}$의 정의에서 나온다.

**(2)** $\gamma(x) = \operatorname{gr}(x_1) \oplus \cdots \oplus \operatorname{gr}(x_n)$으로 정한 $\gamma : X \to \mathbb{Z}_{\ge 0}$이 [[grundy-number|그런디 수]]의 (2)의 두 조건을 만족함을 보인다. $k$번째 게임에서 $y$로 둔 위치를 $x'$이라 하면 [[nim-addition|님 합]]의 (4)의 (i)에 의해
$$
\gamma(x') = \gamma(x) \oplus \operatorname{gr}(x_k) \oplus \operatorname{gr}(y)
$$
이다.

(a) 그런디 수의 (2)에 의해 $\operatorname{gr}(y) \ne \operatorname{gr}(x_k)$이므로 님 합의 (2)의 (iii)에 의해 $\operatorname{gr}(x_k) \oplus \operatorname{gr}(y) \ne 0$이고 $\gamma(x') \ne \gamma(x)$이다.

(b) $0 \le d < \gamma(x) = c$라 하자. 님 합의 (4)의 (ii)에 의해 $m = \operatorname{gr}(x_k) \oplus c \oplus d < \operatorname{gr}(x_k)$인 $k$가 있다. 그런디 수의 (2)의 (b)에 의해 $\operatorname{gr}(y) = m$인 $y \in \operatorname{Opt}_k(x_k)$가 있고, 그리로 두면 $\gamma(x') = c \oplus \operatorname{gr}(x_k) \oplus m = d$이다.

따라서 $\gamma = \operatorname{gr}$이다. 뒤의 문장은 그런디 수의 (3)이다. $n = 0$이면 빈 님 합이 $0$이고 빈 열은 끝 위치이므로 맞는다.

**(3)** (i) 둔 뒤의 그런디 수는 $c \oplus \operatorname{gr}(x_k) \oplus \operatorname{gr}(y)$이고, 님 합의 (2)의 (iii)에 의해 이것이 $0$인 것은 정확히 $\operatorname{gr}(y) = \operatorname{gr}(x_k) \oplus c$일 때이다. (ii) 님 합의 (4)의 (ii)에서 $d = 0$으로 두면 $k$가 있고, 그런디 수의 (2)의 (b)에 의해 $y$가 있다.

**(4)** (i) (2)와 님 합의 (2)의 (iii)이다. (ii) 크기 $m$인 님 더미의 그런디 수는 그런디 수의 (6)에 의해 $m$이다.
:::

## 예시와 반례

:::example[성냥개비 두 무더기, 다른 규칙]
첫째 무더기에서는 한 번에 $1$개나 $2$개, 둘째 무더기에서는 $1$개, $2$개, $3$개 가운데 하나를 가져갈 수 있고, 한 번에 한 무더기에서만 가져간다고 합시다. [[grundy-number|그런디 수]]의 (5)에 의해 첫째의 그런디 수는 $3$으로 나눈 나머지, 둘째의 그런디 수는 $4$로 나눈 나머지입니다.

$(5, 7)$의 그런디 수는 $2 \oplus 3 = 1$이므로 이기는 위치입니다. $2 \oplus 1 = 3$은 $2$보다 작지 않고 $3 \oplus 1 = 2 < 3$이므로, 둘째 무더기에서 그런디 수가 $2$인 위치 $6$으로 갑니다. 첫째 무더기에서는 $5$에서 갈 수 있는 $4$, $3$의 그런디 수가 $1$, $0$이어서 $3$이 없습니다. 이기는 수는 둘째 무더기에서 $1$개를 가져가는 것 하나입니다.
:::

:::example[게임이 하나이거나 없을 때]
$n = 1$이면 (2)는 $\operatorname{gr}$의 값이 그대로라는 말이고, (3)의 (i)에서 $c = \operatorname{gr}(x_1)$이므로 $\operatorname{gr}(y) = 0$인 곳으로 두라는 말이 됩니다. $n = 0$이면 둘 판이 없어 첫 사람이 바로 집니다.
:::

:::counterexample[이기는 위치 둘을 나란히 두기]
돌이 $1$개인 더미와 $2$개인 더미는 따로 보면 모두 이기는 위치입니다. 그런데 $(1, 1)$은 $1 \oplus 1 = 0$이어서 지는 위치이고 $(1, 2)$는 $1 \oplus 2 = 3$이어서 이기는 위치입니다. 각 게임의 승패만으로는 나란히 둔 게임의 승패를 알 수 없습니다. 지는 위치 둘을 나란히 두면 $0 \oplus 0 = 0$이므로 늘 지는 위치입니다.
:::

:::counterexample[마지막 수를 둔 사람이 지는 규칙]
크기 $1$인 님 더미 둘 $(1, 1)$과 크기 $2$인 님 더미 둘 $(2, 2)$는 그런디 수가 모두 $0$입니다. 그런데 마지막 수를 둔 사람이 지는 규칙에서는 $(1, 1)$에서 첫 사람이 이기고, $(2, 2)$에서는 둘째 사람이 이기게 할 수 있습니다. $(2, 2)$에서 첫 사람이 한 더미를 $1$로 줄이면 둘째 사람은 다른 더미를 $0$으로, $0$으로 줄이면 $1$로 만듭니다. 이 정리는 둘 수 없는 사람이 지는 규칙에 대한 것입니다.
:::

## 확인 질문

:::check[같은 위치를 세 번 나란히 두면 그런디 수는 얼마일까요?]
$\operatorname{gr}(x) \oplus \operatorname{gr}(x) \oplus \operatorname{gr}(x) = \operatorname{gr}(x)$입니다. 둘은 서로 지워지고 하나만 남습니다.
:::

:::check[$\operatorname{gr}(x_k) \oplus c > \operatorname{gr}(x_k)$인 $k$번째 게임에도 이기는 수가 있을 수 있을까요?]
있을 수 있습니다. (3)의 (i)은 $\operatorname{gr}(y) = \operatorname{gr}(x_k) \oplus c$이기만 하면 된다고 말합니다. [[grundy-number|그런디 수]]의 예에서 $1$개, $3$개, $4$개를 가져가는 게임의 $6$은 그런디 수가 $2$이고 그런디 수가 $3$인 $5$로 갈 수 있습니다. 이것을 크기 $3$인 님 더미와 나란히 두면 $c = 1$이고 첫째 게임에서 그런디 수를 $3$으로 올리는 것도 이기는 수입니다. 다만 그런 $y$가 늘 있는 것은 아닙니다.
:::
