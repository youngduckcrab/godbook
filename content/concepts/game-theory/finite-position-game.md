---
title: 번갈아 두는 유한한 게임
title_en: Finite Two-Player Game Given by Positions and Moves
aliases: [위치, 끝 위치, 수순, 끝까지 간 수순, 높이 함수, 첫 사람, 둘째 사람, 둘 수 없는 사람이 지는 규칙, 마지막 수를 둔 사람이 지는 규칙, position, terminal position, play, option, normal play, misère play, impartial game]
kind: definition
field: game-theory
msc: ["91A46", "91A05"]
level: undergrad
summary: "위치의 집합과 위치마다 한 번 두어 갈 수 있는 위치의 유한집합으로 두 사람이 번갈아 두는 게임을 정하고, 높이 함수가 있으면 어떤 수순도 끝없이 이어지지 않는다는 것과 위치에 대한 귀납과 재귀, 한 위치에서 갈 수 있는 위치가 유한 개라는 것을 증명한다."
requires: [set, subset, power-set, function, cartesian-product, set-operations, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, family-of-sets, adding-or-removing-an-element, mathematical-induction, strong-induction, well-ordering-principle, even-and-odd, open-sentence]
sources:
  - ref: fenner-rogers-poset-games
    loc: "1.1절 Poset games, Definition 1.1 과 그 뒤 문단 p.2, 이어지는 p.3 첫 문단; 1.4절 Black-white poset games p.6–7; 2.2절, Definition 2.1, 2.2 p.7–8"
    checked: original
    note: "출처는 유한 부분순서집합의 게임만 놓고 두 사람 Alice 와 Bob 이 번갈아 두며 'The first player unable to move (because the poset is empty) loses.' 라고 규칙을 정한다. 이 항목의 '둘 수 없는 사람이 지는 규칙'이다. 이 항목은 위치의 집합과 갈 수 있는 위치를 정하는 함수로 일반의 틀을 잡았다. 출처는 부분순서집합의 게임이 한 판마다 유한 번 만에 끝난다고 적고, 각주 1 에서 모든 수순이 유한한 무한 부분순서집합의 게임도 말한다. Definition 2.1 과 2.2 는 게임을 두 사람의 선택지의 집합으로 정하고, 거기서 갈 수 있는 위치를 정한다. 두 사람이 둘 수 있는 수가 서로 다른 게임(partisan game)이 p.6–7 에 있고, 첫째 확인 질문이 그런 게임을 묻는다."
  - ref: apt-simon-extensive-games
    loc: "4절 Extensive games, 나무와 전개형 게임의 정의 p.9–10"
    checked: original
    note: "출처는 유한한 나무의 꼭짓점을 위치로, 자식을 한 번 두어 갈 수 있는 위치로 쓴다. 이 항목의 틀에서는 서로 다른 수순이 같은 위치에 이를 수 있다. 둘 차례인 사람은 출처에서 꼭짓점마다 사람을 정하는 turn 함수로 주어진다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
집합과 부분집합은 [[set|집합]]과 [[subset|부분집합]], 멱집합 $\mathscr{P}(X)$는 [[power-set|멱집합]], 함수는 [[function|함수]], 함수의 제한 $g|_Z$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]], 유한집합은 [[finite-set|유한집합]]의 것이다. $\mathbb{Z}_{\ge 0}$은 $0$ 이상인 정수 전체의 집합이다.

**자료.** $X$가 집합이고 $\operatorname{Opt} : X \to \mathscr{P}(X)$가 함수이며 모든 $x \in X$에서 $\operatorname{Opt}(x)$가 유한집합이라 하자. $X$의 원소를 **위치**(position), $\operatorname{Opt}(x)$의 원소를 $x$에서 **한 번 두어 갈 수 있는 위치**(option)라 한다. $\operatorname{Opt}(x) = \emptyset$인 $x$를 **끝 위치**(terminal position)라 한다.

함수 $h : X \to \mathbb{Z}_{\ge 0}$이 $(X, \operatorname{Opt})$의 **높이 함수**(height function)인 것은 정확히 모든 $x \in X$와 모든 $y \in \operatorname{Opt}(x)$에서 $h(y) < h(x)$일 때이다. 높이 함수가 있는 $(X, \operatorname{Opt})$를 **번갈아 두는 유한한 게임**이라 한다. $X$는 무한집합이어도 되고 공집합이어도 된다.

**수순.** $n \ge 0$이 정수일 때, 위치의 열 $x_0, x_1, \dots, x_n$이 $0 \le k < n$인 모든 정수 $k$에서 $x_{k+1} \in \operatorname{Opt}(x_k)$를 만족하면 이것을 $x_0$에서 $x_n$으로 가는 **수순**(play)이라 하고 $n$을 둔 횟수라 한다. $n = 0$이면 위치 하나로 된 수순이다. $x_n$이 끝 위치이면 **끝까지 간 수순**이라 한다. $x_0$에서 $x$로 가는 수순이 있는 $x$ 전체의 집합을 $X_{x_0}$으로 쓴다.

**규칙.** 두 사람을 **첫 사람**과 **둘째 사람**이라 하고, 수순 $x_0, \dots, x_n$에서 $x_k$로부터 $x_{k+1}$로 가는 수는 $k$가 짝수이면 첫 사람이, 홀수이면 둘째 사람이 둔 것으로 본다. 끝까지 간 수순 $x_0, \dots, x_n$의 결과를 정하는 규칙은 두 가지이다.

- **둘 수 없는 사람이 지는 규칙**(normal play)에서는 $n$이 홀수이면 첫 사람이 이기고 $n$이 짝수이면 둘째 사람이 이긴다.
- **마지막 수를 둔 사람이 지는 규칙**(misère play)에서는 $n$이 홀수이면 둘째 사람이 이기고 $n$이 짝수이면 첫 사람이 이긴다.

규칙을 말하지 않으면 둘 수 없는 사람이 지는 규칙이다.

집합 $Z \subseteq X$가 **$\operatorname{Opt}$에 닫혀 있다**는 것은 모든 $z \in Z$에서 $\operatorname{Opt}(z) \subseteq Z$라는 것이다.

다음이 성립한다. $(X, \operatorname{Opt})$는 번갈아 두는 유한한 게임이고 $h$는 그 높이 함수이며 $x \in X$이다. (5)와 (6)에는 가정을 따로 적는다.

1. (끝이 난다) $x_0, \dots, x_n$이 수순이면 $h(x_n) + n \le h(x_0)$이다. 따라서 $n \le h(x_0)$이고, $n \ge 1$이면 $x_0 \ne x_n$이다. 모든 위치에서 시작하는 끝까지 간 수순이 있다.
2. (위치에 대한 귀납) $P \subseteq X$이고, 모든 $x \in X$에 대하여 $\operatorname{Opt}(x) \subseteq P$이면 $x \in P$라 하자. 그러면 $P = X$이다.
3. (위치에 대한 재귀) $Y$가 집합이고, $x \in X$와 함수 $u : \operatorname{Opt}(x) \to Y$의 쌍 $(x, u)$ 전체의 집합을 $\mathcal{D}$라 하며 $\Phi : \mathcal{D} \to Y$가 함수라 하자. 그러면 모든 $x \in X$에서
   $$
   g(x) = \Phi\bigl(x, g|_{\operatorname{Opt}(x)}\bigr)
   $$
   인 함수 $g : X \to Y$가 정확히 하나 있다.
4. (갈 수 있는 위치) $X_x$는 $x$를 원소로 갖고 $\operatorname{Opt}$에 닫혀 있는 유한집합이며
   $$
   X_x = \{x\} \cup \bigcup_{y \in \operatorname{Opt}(x)} X_y
   $$
   이다. $y \in X_x$이면 $X_y \subseteq X_x$이고, $y \in X_x$이고 $y \ne x$이면 $h(y) < h(x)$이다. $x$를 원소로 갖고 $\operatorname{Opt}$에 닫혀 있는 $X$의 부분집합은 모두 $X_x$를 포함한다.
5. (닫힌 부분집합의 게임) $Z \subseteq X$가 $\operatorname{Opt}$에 닫혀 있으면 $\operatorname{Opt}$를 $Z$로 제한한 것과 $Z$는 번갈아 두는 유한한 게임이고 $h|_Z$가 그 높이 함수이다. $Z$의 원소에서 시작하는 수순과 끝 위치는 두 게임에서 같다. (3)의 $g$의 제한 $g|_Z$는 $Z$의 게임에서 같은 $\Phi$로 (3)의 식을 만족하는 하나뿐인 함수이다.
6. (유한집합일 때의 판정) $X$가 유한집합이고 $\operatorname{Opt} : X \to \mathscr{P}(X)$가 함수일 때, 높이 함수가 있는 것은 정확히 $n \ge 1$이고 $x_0 = x_n$인 수순 $x_0, \dots, x_n$이 없을 때이다. 이때 $x$에 $X_x$의 [[number-of-elements-is-unique|원소의 개수]] $|X_x|$를 대응시키는 함수가 높이 함수이다.
:::

:::english
Sets, subsets, the power set $\mathscr{P}(X)$, functions, the restriction $g|_Z$, and finite sets are as in the corresponding entries. $\mathbb{Z}_{\ge 0}$ is the set of integers that are at least $0$.

**Data.** Let $X$ be a set and $\operatorname{Opt} : X \to \mathscr{P}(X)$ a function such that $\operatorname{Opt}(x)$ is finite for every $x \in X$. The elements of $X$ are called **positions**, and the elements of $\operatorname{Opt}(x)$ are the **options** of $x$, the positions reachable from $x$ by one move. A position $x$ with $\operatorname{Opt}(x) = \emptyset$ is called a **terminal position**.

A function $h : X \to \mathbb{Z}_{\ge 0}$ is a **height function** of $(X, \operatorname{Opt})$ exactly when $h(y) < h(x)$ for all $x \in X$ and all $y \in \operatorname{Opt}(x)$. If a height function exists, we call $(X, \operatorname{Opt})$ a **finite game with alternating moves**. The set $X$ may be infinite, and it may be empty.

**Plays.** Let $n \ge 0$ be an integer. A sequence of positions $x_0, x_1, \dots, x_n$ with $x_{k+1} \in \operatorname{Opt}(x_k)$ for every integer $k$ with $0 \le k < n$ is called a **play** from $x_0$ to $x_n$, and $n$ is its number of moves. If $n = 0$, it is a play consisting of one position. If $x_n$ is terminal, the play is called a **complete play**. We write $X_{x_0}$ for the set of all $x$ such that there is a play from $x_0$ to $x$.

**Rules.** The two players are called the **first player** and the **second player**. In a play $x_0, \dots, x_n$ the move from $x_k$ to $x_{k+1}$ is regarded as made by the first player if $k$ is even and by the second player if $k$ is odd. There are two rules that determine the result of a complete play $x_0, \dots, x_n$.

- Under the **normal play** rule (the player who cannot move loses), the first player wins if $n$ is odd and the second player wins if $n$ is even.
- Under the **misère play** rule (the player who made the last move loses), the second player wins if $n$ is odd and the first player wins if $n$ is even.

If no rule is mentioned, the normal play rule is meant.

A set $Z \subseteq X$ is **closed under $\operatorname{Opt}$** if $\operatorname{Opt}(z) \subseteq Z$ for every $z \in Z$.

The following hold. Here $(X, \operatorname{Opt})$ is a finite game with alternating moves, $h$ is a height function of it, and $x \in X$. In (5) and (6) the hypotheses are stated separately.

1. (Plays end) If $x_0, \dots, x_n$ is a play, then $h(x_n) + n \le h(x_0)$. Hence $n \le h(x_0)$, and $x_0 \ne x_n$ if $n \ge 1$. From every position there is a complete play.
2. (Induction on positions) Let $P \subseteq X$ be such that for every $x \in X$, if $\operatorname{Opt}(x) \subseteq P$ then $x \in P$. Then $P = X$.
3. (Recursion on positions) Let $Y$ be a set, let $\mathcal{D}$ be the set of all pairs $(x, u)$ of an $x \in X$ and a function $u : \operatorname{Opt}(x) \to Y$, and let $\Phi : \mathcal{D} \to Y$ be a function. Then there is exactly one function $g : X \to Y$ such that
   $$
   g(x) = \Phi\bigl(x, g|_{\operatorname{Opt}(x)}\bigr)
   $$
   for every $x \in X$.
4. (Reachable positions) The set $X_x$ is a finite set that contains $x$ and is closed under $\operatorname{Opt}$, and
   $$
   X_x = \{x\} \cup \bigcup_{y \in \operatorname{Opt}(x)} X_y .
   $$
   If $y \in X_x$, then $X_y \subseteq X_x$, and if $y \in X_x$ and $y \ne x$, then $h(y) < h(x)$. Every subset of $X$ that contains $x$ and is closed under $\operatorname{Opt}$ contains $X_x$.
5. (The game on a closed subset) If $Z \subseteq X$ is closed under $\operatorname{Opt}$, then $Z$ with the restriction of $\operatorname{Opt}$ to $Z$ is a finite game with alternating moves, and $h|_Z$ is a height function of it. Plays starting at an element of $Z$ and terminal positions are the same in the two games. The restriction $g|_Z$ of the $g$ in (3) is the only function satisfying the equation of (3) in the game on $Z$ with the same $\Phi$.
6. (Criterion for a finite set) Let $X$ be a finite set and $\operatorname{Opt} : X \to \mathscr{P}(X)$ a function. A height function exists exactly when there is no play $x_0, \dots, x_n$ with $n \ge 1$ and $x_0 = x_n$. In that case the function assigning to $x$ the number of elements $|X_x|$ is a height function.
:::

## 직관

바둑판 위의 돌이나 성냥개비 더미처럼, 두 사람이 번갈아 한 번씩 두는 게임을 그림 하나로 옮겨 봅시다. 지금의 모양이 위치이고, 한 번 두어 바꿀 수 있는 모양들이 $\operatorname{Opt}(x)$입니다. 이 정의에서 갈 수 있는 위치는 누가 둘 차례인지와 상관없이 같습니다. 체스처럼 두 사람의 말이 다른 게임은 "지금 누구 차례인가"를 위치에 적어 넣으면 이 틀에 들어옵니다.

높이 함수는 "앞으로 많아야 몇 번 더 둘 수 있는가"를 어림하는 수입니다. 한 번 둘 때마다 적어도 $1$씩 줄어드는 $0$ 이상인 정수이므로 게임은 언젠가 끝납니다. 같은 게임에 높이 함수는 여럿 있을 수 있고, 정의에서 쓰는 것은 그런 함수가 있다는 것뿐입니다.

높이 함수가 있으면 "끝에서부터 거꾸로" 생각할 수 있습니다. 끝 위치에서는 답을 알고, 갈 수 있는 위치의 답을 모두 알면 지금 위치의 답도 안다면, 모든 위치의 답을 압니다. (2)는 이렇게 증명하는 방법이고 (3)은 이렇게 함수를 정하는 방법입니다. (3)에서 $\Phi$가 받는 것은 지금의 위치 $x$와, $x$에서 갈 수 있는 위치들에 이미 매겨진 값입니다.

두 규칙은 마지막 수를 둔 사람이 이기는지 지는지만 다릅니다. 처음부터 끝 위치이면 아무도 두지 않으므로 "마지막 수를 둔 사람"이 없습니다. 그래서 규칙을 둔 횟수의 홀짝으로 적었습니다. 이때 둘 차례인 사람은 첫 사람이고, 첫째 규칙에서는 지고 둘째 규칙에서는 이깁니다.

## 증명

:::idea
귀납 원리 (2)를 높이에 대한 강한 귀납으로 얻고 나머지를 그 위에 세운다. (3)은 갈 수 있는 위치의 집합 $X_x$ 위에서 먼저 답을 만들어 이어 붙인다. 답이 하나뿐이어서 겹치는 곳에서 맞는다. (6)에서는 $|X_x|$가 높이 함수가 되는 것을 본다.
:::

:::hint
$\operatorname{Opt}(x)$의 원소 $y$마다 $X_y$ 위의 답 $g_y$가 하나뿐이라면, $X_y \cap X_{y'}$에서 $g_y$와 $g_{y'}$은 왜 같을까요?
:::

:::hint
(6)에서 $y \in \operatorname{Opt}(x)$이면 $X_y \subseteq X_x$입니다. $x \in X_y$이면 어떤 수순이 생길까요?
:::

:::proof
정수의 순서에 관하여 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8), (L1)–(L3)을 쓴다.

**(1)** $n$에 대한 [[mathematical-induction|귀납]]으로 $h(x_n) + n \le h(x_0)$을 보인다. $n = 0$이면 양변이 같다. $n$에서 성립하고 $x_0, \dots, x_{n+1}$이 수순이면 $h(x_{n+1}) < h(x_n)$이고 둘은 정수이므로 $h(x_{n+1}) + 1 \le h(x_n)$이다. 따라서 $h(x_{n+1}) + (n + 1) \le h(x_n) + n \le h(x_0)$이다. $h(x_n) \ge 0$이므로 $n \le h(x_0)$이다. $n \ge 1$이면 $h(x_n) < h(x_0)$이므로 $x_0 \ne x_n$이다. 마지막 문장은 (2)를 증명한 뒤에 보인다.

**(2)** 정수 $m \ge 0$에 대하여 "$h(x) = m$인 모든 $x \in X$가 $P$의 원소이다"를 $S_m$이라 하고 [[strong-induction|강한 귀납법]]을 쓴다. $m \ge 0$이고 $m$보다 작은 $0$ 이상인 모든 정수에서 명제가 참이라 하자($m = 0$이면 가정하는 것이 없다). $h(x) = m$이고 $y \in \operatorname{Opt}(x)$이면 $0 \le h(y) < m$이므로 $y \in P$이다. 따라서 $\operatorname{Opt}(x) \subseteq P$이고 $x \in P$이다. $m = 0$일 때가 기초 단계, $m \ge 1$일 때가 귀납 단계이므로 모든 $S_m$이 참이고 $P = X$이다.

**(1)의 마지막 문장** 끝까지 간 수순이 시작할 수 있는 위치 전체의 집합을 $P$라 하고 $\operatorname{Opt}(x) \subseteq P$라 하자. $\operatorname{Opt}(x) = \emptyset$이면 $x$ 하나로 된 수순이 끝까지 간 수순이다. $y \in \operatorname{Opt}(x)$가 있으면 $y$에서 시작하는 끝까지 간 수순의 앞에 $x$를 붙인다. 어느 경우나 $x \in P$이므로 (2)에 의해 $P = X$이다.

**(4)** 다음 두 사실에는 높이 함수를 쓰지 않는다. 첫째, $x$ 하나로 된 수순이 있으므로 $x \in X_x$이고, $x$에서 $y$로 가는 수순에 $z \in \operatorname{Opt}(y)$를 덧붙인 것은 $x$에서 $z$로 가는 수순이므로 $X_x$는 $\operatorname{Opt}$에 닫혀 있다. 둘째, $Z$가 $x$를 원소로 갖고 $\operatorname{Opt}$에 닫혀 있으면 $x$에서 시작하는 수순 $x_0, \dots, x_n$의 항은 $k$에 대한 귀납에 의해 모두 $Z$의 원소이므로 $X_x \subseteq Z$이다. $y \in X_x$이면 $X_x$가 $y$를 원소로 갖고 닫혀 있으므로 둘째 사실에 의해 $X_y \subseteq X_x$이다.

줄 수식의 오른쪽 집합을 $U$라 하자. $y \in \operatorname{Opt}(x)$이면 $y \in X_x$이므로 $X_y \subseteq X_x$이고, 따라서 $U \subseteq X_x$이다. $U$는 $x$를 원소로 갖고, $\operatorname{Opt}(x)$의 원소 $y$는 $y \in X_y$이며 $X_y$는 닫혀 있으므로 $U$는 닫혀 있다. 둘째 사실에 의해 $X_x \subseteq U$이다.

$y \in X_x$이고 $y \ne x$이면 $x$에서 $y$로 가는 수순은 둔 횟수가 $1$ 이상이므로 (1)에 의해 $h(y) < h(x)$이다.

유한집합이라는 것은 $P = \{x \in X : X_x \text{는 유한집합}\}$에 (2)를 써서 보인다. $\operatorname{Opt}(x) \subseteq P$라 하고 $\operatorname{Opt}(x)$가 원소를 $r$개 갖는다고 하여 전단사 $e : \{1, \dots, r\} \to \operatorname{Opt}(x)$를 잡는다. $0 \le j \le r$인 $j$에 대한 귀납으로 $\{x\} \cup X_{e(1)} \cup \dots \cup X_{e(j)}$가 유한집합이다. $j = 0$이면 $\{x\}$이고, $j$에서 $j + 1$로 갈 때는 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3을 쓴다. $j = r$이면 이 집합은 $X_x$이므로 $x \in P$이다.

**(3)** $Z \subseteq X$가 $\operatorname{Opt}$에 닫혀 있을 때, 함수 $g : Z \to Y$가 모든 $z \in Z$에서 $g(z) = \Phi(z, g|_{\operatorname{Opt}(z)})$이면 $g$를 $Z$ 위의 답이라 하자. $Z' \subseteq Z$도 닫혀 있고 $g$가 $Z$ 위의 답이면 $g|_{Z'}$은 $Z'$ 위의 답이다.

*답은 많아야 하나이다.* $g$, $g'$이 $Z$ 위의 답이라 하자. $X - Z$의 원소와, $g(z) = g'(z)$인 $z \in Z$를 모두 모은 집합을 $P$라 한다. $\operatorname{Opt}(x) \subseteq P$라 하자. $x \notin Z$이면 $x \in P$이다. $x \in Z$이면 $\operatorname{Opt}(x) \subseteq Z$이므로 $g$와 $g'$은 $\operatorname{Opt}(x)$ 위에서 같고, $g(x) = \Phi(x, g|_{\operatorname{Opt}(x)}) = \Phi(x, g'|_{\operatorname{Opt}(x)}) = g'(x)$이다. 따라서 $x \in P$이고, (2)에 의해 $P = X$, 곧 $g = g'$이다. $Z = X$로 두면 (3)의 유일성이다.

*$X_x$ 위의 답이 있다.* $X_x$ 위의 답이 있는 $x$ 전체의 집합을 $P$라 하고 $\operatorname{Opt}(x) \subseteq P$라 하자. $y \in \operatorname{Opt}(x)$마다 $X_y$ 위의 답은 정확히 하나이고, 그것을 $g_y$라 한다. $y, y' \in \operatorname{Opt}(x)$이면 $X_y \cap X_{y'}$은 닫혀 있고 $g_y$와 $g_{y'}$을 거기로 제한한 것은 둘 다 그 위의 답이므로 같다. 그래서 $U = \bigcup_{y \in \operatorname{Opt}(x)} X_y$의 원소 $z$에, $z \in X_y$인 $y$에서의 값 $g_y(z)$를 대응시키는 함수 $v : U \to Y$가 정해진다. (4)에 의해 $X_x = U \cup \{x\}$이다. $z \in U$이면 어떤 $y \in \operatorname{Opt}(x)$에서 $z \in X_y$이고 $h(z) \le h(y) < h(x)$이므로 $x \notin U$이다. $\operatorname{Opt}(x) \subseteq U$이므로 $v$에 $x$에서의 값 $\Phi(x, v|_{\operatorname{Opt}(x)})$를 더하여 함수 $g : X_x \to Y$를 정할 수 있다. $x$에서는 정한 대로 식이 성립한다. $z \in X_y$, $y \in \operatorname{Opt}(x)$이면 $g$는 $X_y$ 위에서 $g_y$와 같고 $\operatorname{Opt}(z) \subseteq X_y$이므로 $z$에서도 식이 성립한다. 따라서 $x \in P$이고 (2)에 의해 $P = X$이다.

*이어 붙인다.* $x \in X$마다 $X_x$ 위의 하나뿐인 답을 $g_x$라 하고 $g(x) = g_x(x)$로 정한다. $z \in X_x$이면 $X_z \subseteq X_x$이고 $g_x|_{X_z}$는 $X_z$ 위의 답이므로 $g_z$와 같다. 따라서 $g(z) = g_z(z) = g_x(z)$이고, $g$는 $X_x$ 위에서 $g_x$와 같다. $\operatorname{Opt}(x) \subseteq X_x$이므로 $g(x) = g_x(x) = \Phi(x, g|_{\operatorname{Opt}(x)})$이다.

**(5)** $z \in Z$이면 $\operatorname{Opt}(z)$는 $Z$의 유한 부분집합이고 $y \in \operatorname{Opt}(z)$에서 $h(y) < h(z)$이다. $Z$의 원소에서 시작하는 수순의 항은 (4)의 둘째 사실에 의해 모두 $Z$의 원소이고, 수순과 끝 위치의 정의는 $\operatorname{Opt}$의 값만 쓰므로 두 게임에서 같다. $g|_Z$는 $Z$ 위의 답이고, 답은 많아야 하나이다.

**(6)** 높이 함수가 있으면 (1)에 의해 $n \ge 1$인 수순에서 $x_0 \ne x_n$이다. 거꾸로 $n \ge 1$이고 $x_0 = x_n$인 수순이 없다고 하자. $X$가 유한집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $\operatorname{Opt}(x)$와 $X_x$는 유한집합이다. $y \in \operatorname{Opt}(x)$라 하자. (4)에서 높이 함수 없이 보인 것에 의해 $X_y \subseteq X_x$이고 $x \in X_x$이다. $x \in X_y$이면 $y$에서 $x$로 가는 수순의 앞에 $x$를 붙인 것이 둔 횟수가 $1$ 이상이고 $x$에서 $x$로 가는 수순이 되므로 가정에 어긋난다. 따라서 $X_y \ne X_x$이고, 같은 항목의 2에 의해 $|X_y| < |X_x|$이다.
:::

## 예시와 반례

:::example[성냥개비 가져가기]
$X = \mathbb{Z}_{\ge 0}$이고 $\operatorname{Opt}(n) = \{n - j : j \in \{1, 2, 3\},\ j \le n\}$이라 합시다. 성냥개비 $n$개에서 번갈아 $1$개, $2$개, $3$개 가운데 하나를 가져가는 게임입니다. $h(n) = n$이 높이 함수이고 끝 위치는 $0$뿐입니다. $X$는 무한집합이지만 $5$에서 갈 수 있는 위치는 $X_5 = \{0, 1, 2, 3, 4, 5\}$입니다.

$5, 2, 0$은 끝까지 간 수순이고 둔 횟수가 $2$이므로, 둘 수 없는 사람이 지는 규칙에서는 둘째 사람이, 마지막 수를 둔 사람이 지는 규칙에서는 첫 사람이 이깁니다. $5, 4, 1, 0$은 둔 횟수가 $3$이어서 결과가 반대입니다.
:::

:::example[재귀로 세는 끝까지 간 수순의 수]
같은 게임에서 $n$에서 시작하는 끝까지 간 수순의 개수를 $g(n)$이라 하면, $g(0) = 1$이고 $n \ge 1$이면 $g(n)$은 $\operatorname{Opt}(n)$의 원소에서의 $g$의 값을 모두 더한 것입니다. (3)에서 $Y = \mathbb{Z}$이고, $\Phi(x, u)$를 $x$가 끝 위치이면 $1$, 아니면 $u$의 값의 합으로 정한 것입니다. 차례로 $1, 1, 2, 4, 7, 13$이므로 $5$에서 시작하는 끝까지 간 수순은 $13$개입니다.
:::

:::counterexample[제자리로 돌아올 수 있는 말]
$X = \{a, b, c\}$이고 $\operatorname{Opt}(a) = \{b\}$, $\operatorname{Opt}(b) = \{a, c\}$, $\operatorname{Opt}(c) = \emptyset$이라 합시다. 수순 $a, b, a$가 있으므로 (6)에 의해 높이 함수가 없습니다. $a, b, a, b, \dots$처럼 얼마든지 길게 둘 수 있으므로, 끝 위치 $c$로 가는 수순이 있어도 게임이 끝난다는 보장이 없습니다.
:::

:::counterexample[제자리로 돌아오지 않지만 끝나지 않는 게임]
$X = \mathbb{Z}_{\ge 0}$이고 $\operatorname{Opt}(n) = \{n + 1\}$이라 합시다. 수가 늘기만 하므로 $n \ge 1$이고 $x_0 = x_n$인 수순은 없습니다. 그러나 $0, 1, 2, \dots, n$이 모든 $n$에서 수순이므로 높이 함수 $h$가 있다면 (1)에 의해 모든 $n$에서 $n \le h(0)$이어야 하고, 이것은 거짓입니다. (6)에서 $X$가 유한집합이라는 가정이 필요한 예입니다.
:::

## 확인 질문

:::check[둘 차례인 사람이 누구인지에 따라 둘 수 있는 수가 다르면 어떻게 할까요?]
위치에 차례를 적어 넣으면 됩니다. 판의 모양 전체의 집합을 $B$라 하고 $X = B \times \{1, 2\}$로 두어, $\operatorname{Opt}(b, 1)$은 $1$번 사람이 두어 얻는 모양 $b'$의 $(b', 2)$ 전체, $\operatorname{Opt}(b, 2)$는 $2$번 사람이 두어 얻는 모양 $b'$의 $(b', 1)$ 전체로 정합니다. 다만 $\operatorname{Opt}(x)$가 유한집합이고 높이 함수가 있는지는 게임마다 따로 확인해야 합니다.
:::

:::check[높이 함수 $h$에서 끝 위치가 아닌데 $h(x) = 0$일 수 있을까요?]
없습니다. $y \in \operatorname{Opt}(x)$가 있으면 $0 \le h(y) < h(x)$이므로 $h(x) \ge 1$입니다. 거꾸로 끝 위치에서 $h(x) = 0$일 필요는 없습니다. $h$가 높이 함수이면 모든 값에 $1$을 더한 함수도 높이 함수입니다.
:::
