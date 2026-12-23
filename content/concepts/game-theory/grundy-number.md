---
title: 그런디 수
title_en: Grundy Number
aliases: [그런디 값, 빠진 수 가운데 가장 작은 것, 님 수, Grundy value, g-number, nimber, minimum excluded value, mex]
kind: theorem
field: game-theory
msc: ["91A46"]
level: undergrad
summary: "위치마다, 한 번 두어 갈 수 있는 위치의 수에 없는 가장 작은 0 이상인 정수를 매긴 것이 그런디 수이다. 그런디 수는 정확히 하나로 정해지고, 0인 위치가 지는 위치이며, 두 조건만으로 알아볼 수 있다."
requires: [finite-position-game, winning-and-losing-positions, function, adding-or-removing-an-element, set-operations, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, image-and-preimage, well-ordering-principle, division-theorem]
proof: full
sources:
  - ref: fenner-rogers-poset-games
    loc: "2.5절 Impartial games and Sprague-Grundy theory, Definition 2.22, 2.23 p.17, Exercise 2.24, Proposition 2.26 p.18"
    checked: original
    note: "출처는 그런디 수를 g-number 라 하고, 각주 13 에서 Grundy number 나 NIM number 라고도 부른다고 적는다. mex 는 여집합이 무한집합인 자연수의 집합에 대하여 정의한다. Proposition 2.26 이 (3)이고 증명은 개요이다. Exercise 2.24 의 1 은 그런디 수가 원소의 개수를 넘지 않는다는 것이다. (4)의 둘째 부등식에서 원소의 개수를 높이 함수로 쓴 경우이고, 괄호 안에는 선택지의 개수를 넘지 않는다는 (4)의 첫 부등식이 있다. 같은 연습문제의 2 는 (6), 3 은 서로 비교할 수 없는 원소들의 게임에서 그런디 수가 원소의 개수의 홀짝이라는 것으로 '정해진 횟수만큼 두는 게임'과 같다."
  - ref: combinatorial-games-lean
    loc: "CombinatorialGames/Game/Impartial/Grundy.lean:43–49 (grundyFor), 51–77 (le_grundyFor_iff, lt_grundyFor_iff, grundyFor_ne), 158–159 (grundy_eq_zero_iff), 166–167 (grundy_nim)"
    checked: original
    note: "출처는 갈 수 있는 위치의 값의 여집합의 하한으로 같은 수를 정하고, 그보다 작은 값이 모두 나온다는 것과 갈 수 있는 위치의 값과 다르다는 것을 보인다. (2)의 두 조건이다. 출처의 값은 서수까지 허락한다. grundy_eq_zero_iff 는 (3), grundy_nim 은 (6)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
번갈아 두는 유한한 게임 $(X, \operatorname{Opt})$, 높이 함수, $\operatorname{Opt}$에 닫힌 집합은 [[finite-position-game|번갈아 두는 유한한 게임]]의 것이고, 지는 위치 전체 $L$은 [[winning-and-losing-positions|이기는 위치와 지는 위치]]의 것이다. $\mathbb{Z}_{\ge 0}$은 $0$ 이상인 정수 전체의 집합이고, 최소 원소는 [[well-ordering-principle|정렬 원리]], 유한집합 $T$의 원소의 개수 $|T|$는 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다.

**정의.** $T \subseteq \mathbb{Z}_{\ge 0}$이 유한집합일 때, 아래 (1)의 (i)에 의해 $\mathbb{Z}_{\ge 0} - T$에는 최소 원소가 있다. 이것을 $\operatorname{mex} T$로 쓴다(minimum excluded value). 번갈아 두는 유한한 게임 $(X, \operatorname{Opt})$에 대하여 아래 (2)가 주는 함수 $\operatorname{gr} : X \to \mathbb{Z}_{\ge 0}$의 $x$에서의 값을 위치 $x$의 **그런디 수**(Grundy number)라 한다.

**님 더미.** 위치의 집합이 $\mathbb{Z}_{\ge 0}$이고 모든 $n$에서 $\operatorname{Opt}(n) = \{0, 1, \dots, n - 1\}$인 게임을 **님 더미**의 게임이라 하고, 그 위치 $n$을 **크기 $n$인 님 더미**라 한다. $\operatorname{Opt}(0) = \emptyset$이다.

다음이 성립한다. $(X, \operatorname{Opt})$는 번갈아 두는 유한한 게임이다.

1. (빠진 수 가운데 가장 작은 것) $T \subseteq \mathbb{Z}_{\ge 0}$이 유한집합이라 하자.
   - (i) $\operatorname{mex} T$가 있고 $\operatorname{mex} T \le |T|$이다. 특히 $\operatorname{mex} \emptyset = 0$이다.
   - (ii) $m \in \mathbb{Z}_{\ge 0}$이 $\operatorname{mex} T$인 것은 정확히 $m \notin T$이고 $0 \le k < m$인 모든 정수 $k$가 $T$의 원소일 때이다.
2. (정의와 판정) 모든 $x \in X$에서
   $$
   \begin{aligned}
   &\operatorname{gr}(x) \\
   &\ = \operatorname{mex} \{\operatorname{gr}(y) : y \in \operatorname{Opt}(x)\}
   \end{aligned}
   $$
   인 함수 $\operatorname{gr} : X \to \mathbb{Z}_{\ge 0}$이 정확히 하나 있다. 함수 $\gamma : X \to \mathbb{Z}_{\ge 0}$이 $\operatorname{gr}$인 것은 정확히 모든 $x \in X$에서 다음 두 조건이 성립할 때이다. (a) 모든 $y \in \operatorname{Opt}(x)$에서 $\gamma(y) \ne \gamma(x)$이다. (b) $0 \le k < \gamma(x)$인 모든 정수 $k$에 대하여 $\gamma(y) = k$인 $y \in \operatorname{Opt}(x)$가 있다.
3. (지는 위치) $x \in L$인 것은 정확히 $\operatorname{gr}(x) = 0$일 때이다.
4. (크기) $\operatorname{gr}(x) \le |\operatorname{Opt}(x)|$이고, 모든 높이 함수 $h$에 대하여 $\operatorname{gr}(x) \le h(x)$이다. $Z \subseteq X$가 $\operatorname{Opt}$에 닫혀 있으면 $Z$의 게임의 그런디 수는 $\operatorname{gr}$의 제한 $\operatorname{gr}|_Z$이다.
5. (빼기 게임) $k \ge 1$일 때, [[winning-and-losing-positions|이기는 위치와 지는 위치]]의 (5)의 빼기 게임에서 $\operatorname{gr}(n)$은 $n$을 $k + 1$로 나눈 나머지이다.
6. (님 더미) 님 더미의 게임은 번갈아 두는 유한한 게임이고 $\operatorname{gr}(n) = n$이다.
:::

:::english
Finite games with alternating moves $(X, \operatorname{Opt})$, height functions, and sets closed under $\operatorname{Opt}$ are as in the entry on finite games with alternating moves, and the set $L$ of losing positions is as in the entry on winning and losing positions. $\mathbb{Z}_{\ge 0}$ is the set of integers that are at least $0$; least elements are as in the well-ordering principle, and $|T|$ is the number of elements of a finite set $T$.

**Definition.** If $T \subseteq \mathbb{Z}_{\ge 0}$ is finite, then by (1)(i) below $\mathbb{Z}_{\ge 0} - T$ has a least element. We write $\operatorname{mex} T$ for it (the minimum excluded value). For a finite game with alternating moves $(X, \operatorname{Opt})$, the value at $x$ of the function $\operatorname{gr} : X \to \mathbb{Z}_{\ge 0}$ given by (2) below is called the **Grundy number** of the position $x$.

**Nim heaps.** The game whose set of positions is $\mathbb{Z}_{\ge 0}$ and in which $\operatorname{Opt}(n) = \{0, 1, \dots, n - 1\}$ for every $n$ is called the game of a **nim heap**, and its position $n$ is called a **nim heap of size $n$**. We have $\operatorname{Opt}(0) = \emptyset$.

The following hold. Here $(X, \operatorname{Opt})$ is a finite game with alternating moves.

1. (Minimum excluded value) Let $T \subseteq \mathbb{Z}_{\ge 0}$ be finite.
   - (i) $\operatorname{mex} T$ exists and $\operatorname{mex} T \le |T|$. In particular $\operatorname{mex} \emptyset = 0$.
   - (ii) An $m \in \mathbb{Z}_{\ge 0}$ is $\operatorname{mex} T$ exactly when $m \notin T$ and every integer $k$ with $0 \le k < m$ is an element of $T$.
2. (Definition and criterion) There is exactly one function $\operatorname{gr} : X \to \mathbb{Z}_{\ge 0}$ such that
   $$
   \begin{aligned}
   &\operatorname{gr}(x) \\
   &\ = \operatorname{mex} \{\operatorname{gr}(y) : y \in \operatorname{Opt}(x)\}
   \end{aligned}
   $$
   for every $x \in X$. A function $\gamma : X \to \mathbb{Z}_{\ge 0}$ is $\operatorname{gr}$ exactly when the following two conditions hold for every $x \in X$. (a) $\gamma(y) \ne \gamma(x)$ for every $y \in \operatorname{Opt}(x)$. (b) For every integer $k$ with $0 \le k < \gamma(x)$ there is a $y \in \operatorname{Opt}(x)$ with $\gamma(y) = k$.
3. (Losing positions) $x \in L$ exactly when $\operatorname{gr}(x) = 0$.
4. (Size) $\operatorname{gr}(x) \le |\operatorname{Opt}(x)|$, and $\operatorname{gr}(x) \le h(x)$ for every height function $h$. If $Z \subseteq X$ is closed under $\operatorname{Opt}$, then the Grundy numbers of the game on $Z$ are given by the restriction $\operatorname{gr}|_Z$.
5. (Subtraction game) Let $k \ge 1$. In the subtraction game of (5) in the entry on winning and losing positions, $\operatorname{gr}(n)$ is the remainder of $n$ on division by $k + 1$.
6. (Nim heaps) The game of a nim heap is a finite game with alternating moves, and $\operatorname{gr}(n) = n$.
:::

## 직관

이기는 위치와 지는 위치는 게임 하나만 둘 때는 충분한 정보입니다. 그런데 게임 두 개를 나란히 놓고 한 번에 한쪽에만 둔다면, 각 게임이 이기는 위치라는 것만 알아서는 전체의 답을 알 수 없습니다. 이기는 위치를 더 잘게 나누는 수가 필요합니다.

그런디 수는 끝에서부터 거꾸로 매깁니다. 끝 위치는 $0$입니다. 다른 위치에서는 갈 수 있는 위치들에 적힌 수를 모아, 거기에 없는 가장 작은 $0$ 이상인 정수를 적습니다. 갈 수 있는 위치에 $0, 1, 3$이 적혀 있으면 $2$입니다. $0$이 적힌 곳으로 갈 수 없는 위치에만 $0$이 적히므로, $0$인 위치가 지는 위치입니다.

그런디 수가 $m$이면 한 번 두어 $0, 1, \dots, m - 1$의 어느 수로도 갈 수 있고 $m$ 그대로 있을 수는 없습니다. 돌이 $m$개인 더미에서 돌을 가져가는 것과 같은 모습입니다. 다만 $m$보다 큰 수로 가는 길이 있을 수 있다는 점은 더미와 다릅니다.

## 증명

:::idea
$0, 1, \dots, |T|$는 $|T| + 1$개이므로 모두 $T$에 들 수 없다. 나머지는 위치에 대한 재귀이고, 두 조건 (a), (b)는 "빠진 수 가운데 가장 작은 것"을 풀어 쓴 것이다.
:::

:::hint
(5)에서 $n$의 나머지가 $r$이고 $0 \le i < r$이면 $n$에서 얼마를 빼야 나머지가 $i$가 될까요?
:::

:::proof
**(1)** (i) $\{0, 1, \dots, |T|\}$는 원소를 $|T| + 1$개 가지므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $T$의 부분집합이 아니다. 따라서 $0 \le j \le |T|$이고 $j \notin T$인 $j$가 있다. $\mathbb{Z}_{\ge 0} - T$는 공집합이 아니고 아래로 유계이므로 정렬 원리의 3에 의해 최소 원소가 있고 그것은 $j$ 이하이다. $T = \emptyset$이면 $|T| = 0$이다. (ii) $m$이 $\mathbb{Z}_{\ge 0} - T$의 최소 원소라는 것은 $m \notin T$이고, $m$보다 작은 $0$ 이상인 정수가 $\mathbb{Z}_{\ge 0} - T$에 없다는 것이다.

**(2)** $Y = \mathbb{Z}_{\ge 0}$으로 두고, $x \in X$와 함수 $u : \operatorname{Opt}(x) \to Y$에 대하여 $\Phi(x, u)$를 $u$의 값 전체의 $\operatorname{mex}$로 정한다. $\operatorname{Opt}(x)$가 유한집합이므로 $u$의 값 전체는 [[image-of-finite-set|유한집합의 상]]의 1에 의해 유한집합이다. [[finite-position-game|번갈아 두는 유한한 게임]]의 (3)에 의해 $\operatorname{gr}$이 정확히 하나 있다. $T = \{\gamma(y) : y \in \operatorname{Opt}(x)\}$에 (1)의 (ii)를 쓰면, $\gamma(x) = \operatorname{mex} T$인 것은 정확히 (a)와 (b)가 $x$에서 성립할 때이다. 유일성을 쓴다.

**(3)** $A = \{x \in X : \operatorname{gr}(x) = 0\}$이라 하자. $x \in A$이면 (2)의 (a)에 의해 $\operatorname{Opt}(x) \cap A = \emptyset$이다. $x \notin A$이면 $\operatorname{gr}(x) \ge 1$이므로 (b)에서 $k = 0$으로 두어 $\operatorname{Opt}(x) \cap A \ne \emptyset$이다. 이기는 위치와 지는 위치의 (3)의 (i)에 의해 $A = L$이다.

**(4)** $T = \{\operatorname{gr}(y) : y \in \operatorname{Opt}(x)\}$는 $\operatorname{Opt}(x)$의 상이므로 유한집합의 상의 1에 의해 $|T| \le |\operatorname{Opt}(x)|$이고, (1)의 (i)에 의해 첫 부등식이 나온다. $\operatorname{gr}(x) \le h(x)$인 $x$ 전체를 $P$라 하고 $\operatorname{Opt}(x) \subseteq P$라 하자. $\operatorname{gr}(x) = 0$이면 $x \in P$이다. $\operatorname{gr}(x) = m \ge 1$이면 (b)에 의해 $\operatorname{gr}(y) = m - 1$인 $y \in \operatorname{Opt}(x)$가 있고 $m - 1 \le h(y) < h(x)$이므로 $m \le h(x)$이다. 위치에 대한 귀납(번갈아 두는 유한한 게임의 (2))에 의해 $P = X$이다. 마지막 문장은 같은 항목의 (5)이다.

**(5)** $\gamma(n)$을 $n$을 $k + 1$로 나눈 나머지라 하고 (2)의 두 조건을 확인한다. $n = q(k + 1) + r$, $0 \le r \le k$라 하자. (a) $1 \le j \le k$, $j \le n$이고 $n - j$의 나머지도 $r$이면 $n - j = q'(k + 1) + r$이므로 $j = (q - q')(k + 1)$이다. $j \ge 1$이므로 $q - q' \ge 1$이고 $j \ge k + 1$이 되어 어긋난다. (b) $0 \le i < r$이면 $j = r - i$는 $1 \le j \le r \le k$이고 $j \le r \le n$이며 $n - j = q(k + 1) + i$의 나머지는 $i$이다.

**(6)** $\operatorname{Opt}(n)$은 유한집합이고 $h(n) = n$이 높이 함수이다. $\gamma(n) = n$은 (2)의 두 조건을 만족한다.
:::

## 예시와 반례

:::example[1개, 3개, 4개를 가져가기]
성냥개비에서 한 번에 $1$개, $3$개, $4$개 가운데 하나를 가져가는 게임의 그런디 수를 $n = 0$부터 차례로 구하면
$$
0, 1, 0, 1, 2, 3, 2
$$
입니다. 예를 들어 $n = 4$에서는 $3$, $1$, $0$으로 갈 수 있고 거기 적힌 수는 $1, 1, 0$이므로 $2$입니다. $n = 5$에서는 $4$, $2$, $1$로 갈 수 있고 적힌 수가 $2, 0, 1$이므로 $3$입니다. $n = 6$에서는 $5$, $3$, $2$로 갈 수 있고 적힌 수가 $3, 1, 0$이므로 $2$입니다. $n \le 6$인 지는 위치는 $0$과 $2$입니다.
:::

:::example[정해진 횟수만큼 두는 게임]
$X = \mathbb{Z}_{\ge 0}$이고 $\operatorname{Opt}(0) = \emptyset$, $n \ge 1$이면 $\operatorname{Opt}(n) = \{n - 1\}$이라 합시다. (5)의 $k = 1$인 경우이므로 $\operatorname{gr}(n)$은 $n$이 짝수이면 $0$, 홀수이면 $1$입니다. $h(n) = n$이 높이 함수이므로 $n \ge 2$이면 $\operatorname{gr}(n) < h(n)$입니다. 오래 이어지는 게임이라고 그런디 수가 큰 것은 아닙니다.
:::

:::counterexample[두면 그런디 수가 커지는 수]
'1개, 3개, 4개를 가져가기'의 $n = 6$은 그런디 수가 $2$인데, $1$개를 가져가면 그런디 수가 $3$인 $n = 5$로 갑니다. (2)는 갈 수 있는 위치의 그런디 수가 더 작다고 말하지 않습니다. 다르다고만 말합니다.
:::

:::counterexample[이기는 수의 개수와 다른 그런디 수]
크기 $5$인 님 더미의 그런디 수는 $5$이지만 지는 위치로 가는 수는 모두 가져가는 것 하나입니다. 그런디 수는 이기는 방법의 수가 아닙니다.
:::

## 확인 질문

:::check[갈 수 있는 위치가 둘뿐인 위치의 그런디 수는 얼마까지 커질 수 있을까요?]
(4)에 의해 $2$ 이하입니다. $2$가 되는 것은 갈 수 있는 두 위치의 그런디 수가 $0$과 $1$일 때이고, 크기 $2$인 님 더미가 그렇습니다.
:::

:::check[어떤 위치에서 갈 수 있는 위치들의 그런디 수가 1, 2, 5 라면 그 위치는 이기는 위치일까요?]
아닙니다. $0$이 없으므로 그런디 수는 $0$이고 지는 위치입니다. 갈 수 있는 위치가 모두 이기는 위치이므로 상대에게 이기는 위치를 넘길 수밖에 없습니다.
:::
