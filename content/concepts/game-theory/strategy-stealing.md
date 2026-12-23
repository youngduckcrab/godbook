---
title: 전략 훔치기와 촘프
title_en: Strategy Stealing and Chomp
aliases: [전략 훔치기, 촘프, 부분순서집합 게임, 부분순서집합의 게임, strategy stealing, Chomp, poset game, two-rowed Chomp]
kind: theorem
field: game-theory
msc: ["91A46", "06A07"]
level: undergrad
summary: "유한 부분순서집합에서 원소를 하나 골라 그 이상인 것을 모두 지우는 게임은, 모든 원소와 비교되는 원소가 있으면 첫 사람이 이기게 할 수 있다. 촘프가 그 예이고, 두 줄 촘프에서는 지는 위치를 모두 구한다."
requires: [finite-position-game, winning-and-losing-positions, partial-order, bounds-in-a-partially-ordered-set, set-operations, power-set, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, cartesian-product, well-ordering-principle]
proof: full
sources:
  - ref: fenner-rogers-poset-games
    loc: "1.1절 Poset games, Definition 1.1 p.2; 1.1.1절 More examples, Chomp 와 Divisors p.4–5, A_n p.3; 1.2절의 Fact 1.5 p.5; 1.3절 Strategy stealing, 관절점의 정의 p.5, Fact 1.6 과 그 뒤 문단 p.6"
    checked: original
    note: "Definition 1.1 의 규칙은 이 항목의 게임과 같다. 출처는 다른 모든 점과 비교되는 점을 articulation point 라 부르고 Fact 1.6 에서 그런 점이 있으면 ∃-game, 곧 이기는 위치라고 한다. (2)이다. 증명도 같은 논법이고, 'We call this “strategy stealing” because Alice steals Bob’s winning strategy.' 라고 이름을 붙인 까닭을 적는다. 같은 문단은 이 증명이 이기는 첫 수가 그 점 이하라는 것 말고는 알려 주지 않으며 촘프에서 이기는 첫 수를 찾는 것이 어려워 보인다고 적는다. p.4 의 Chomp 설명은 맨 아랫줄의 왼쪽 끝 칸을 뺀 직사각형 배열로, (3)의 게임이다. p.5 의 Divisors 는 양의 정수의 1 이 아닌 약수를 나누어떨어짐으로 비교하는 게임이다. '약수를 지우는 게임'이 그것이다. 그 정수가 서로 다른 두 소수의 거듭제곱의 곱이면 촘프가 된다는 말도 거기 있는데, 그 예시의 12 가 이런 꼴이다. Fact 1.5 의 둘째 항은 대칭 사상이 움직이지 않는 점 가운데 최소인 것을 먼저 고르면 이긴다는 것이고, '정사각형 촘프'의 방법은 두 좌표를 맞바꾸는 대칭의 경우이다. p.3 의 A_n 은 서로 비교할 수 없는 원소 n 개의 게임이고, '어느 둘도 비교할 수 없는 두 원소'는 그 n = 2 인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
번갈아 두는 유한한 게임, 끝 위치, $\operatorname{Opt}$에 닫힌 집합은 [[finite-position-game|번갈아 두는 유한한 게임]]의 것이고, 이기는 위치와 지는 위치는 [[winning-and-losing-positions|이기는 위치와 지는 위치]]의 것이다. 규칙은 둘 수 없는 사람이 지는 규칙이다. 부분순서집합과 비교 가능은 [[partial-order|부분순서와 전순서]], 최대 원소와 최소 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다.

**부분순서집합의 게임.** $(P, \preceq)$가 부분순서집합이고 $P$가 유한집합이라 하자. $x \in P$에 대하여 $\mathord{\uparrow} x = \{y \in P : x \preceq y\}$라 쓴다. 위치의 집합을 $\mathscr{P}(P)$로, $A \subseteq P$에서 한 번 두어 갈 수 있는 위치의 집합을
$$
\operatorname{Opt}(A) = \{A - \mathord{\uparrow} x : x \in A\}
$$
로 정한 것을 $(P, \preceq)$의 게임이라 한다. 남아 있는 원소 $x$를 하나 골라 $x$와, $x$보다 큰 원소를 모두 지우는 것이다. $A$에서 $x \in A$를 **고른다**는 것은 $A - \mathord{\uparrow} x$로 가는 것이다.

**촘프.** 정수 $m, n \ge 1$에 대하여 $m$줄 $n$칸 **촘프**(Chomp)는
$$
\begin{aligned}
K_{m,n} = \{(i, j) :{} & i \in \{1, \dots, m\}, \\
& j \in \{1, \dots, n\}, \\
& (i, j) \ne (1, 1)\}
\end{aligned}
$$
에 "$(i, j) \preceq (i', j')$인 것은 정확히 $i \le i'$이고 $j \le j'$일 때"로 정한 순서를 준 부분순서집합의 게임이고, 처음 위치는 $K_{m,n}$ 전체이다. $(i, j)$는 $i$번째 줄의 $j$번째 칸이고, 뺀 칸 $(1, 1)$을 *독이 든 칸*이라 한다.

다음이 성립한다.

1. (게임이 된다) $(P, \preceq)$의 게임은 번갈아 두는 유한한 게임이고 $A$에 원소의 개수 $|A|$를 대응시키는 함수가 높이 함수이다. 끝 위치는 $\emptyset$뿐이다.
2. (전략 훔치기) $A \subseteq P$이고 $A$의 모든 원소와 비교 가능한 $z \in A$가 있으면 $A$는 이기는 위치이다. 특히 $A$에 최대 원소나 최소 원소가 있으면 $A$는 이기는 위치이다. 또 이때 $A$에서 지는 위치로 가게 하는 원소 가운데 $x \preceq z$인 $x$가 있다.
3. (촘프) $(m, n) \ne (1, 1)$이면 $K_{m,n}$은 이기는 위치이다. $K_{1,1} = \emptyset$은 지는 위치이다.
4. (두 줄 촘프) $a \ge b \ge 0$이고 $a \ge 1$인 정수 $a$, $b$에 대하여
   $$
   \begin{aligned}
   D_{a,b} ={} & \{(1, j) : 2 \le j \le a\} \\
   & \cup \{(2, j) : 1 \le j \le b\}
   \end{aligned}
   $$
   라 하자. 첫째 줄에 독이 든 칸까지 $a$칸, 둘째 줄에 $b$칸이 남은 위치이다. 두 줄 촘프의 위치 $D_{a,b}$가 지는 위치인 것은 정확히 $a = b + 1$일 때이다. 처음 위치 $K_{2,n} = D_{n,n}$에서 지는 위치로 가는 원소는 $(2, n)$ 하나뿐이다.
:::

:::english
Finite games with alternating moves, terminal positions, and sets closed under $\operatorname{Opt}$ are as in the entry on finite games with alternating moves, and winning and losing positions are as in the entry on winning and losing positions. The rule is that the player who cannot move loses. Partially ordered sets and comparability are as in the entry on partial orders, and greatest and least elements are as in the entry on bounds in a partially ordered set.

**The game on a partially ordered set.** Let $(P, \preceq)$ be a partially ordered set with $P$ finite. For $x \in P$ write $\mathord{\uparrow} x = \{y \in P : x \preceq y\}$. The game on $(P, \preceq)$ has $\mathscr{P}(P)$ as its set of positions, and the set of options of $A \subseteq P$ is
$$
\operatorname{Opt}(A) = \{A - \mathord{\uparrow} x : x \in A\} .
$$
A move consists of choosing a remaining element $x$ and removing $x$ and all elements greater than $x$. To **play** $x \in A$ at $A$ means to go to $A - \mathord{\uparrow} x$.

**Chomp.** For integers $m, n \ge 1$, **Chomp** with $m$ rows and $n$ columns is the game on the partially ordered set
$$
\begin{aligned}
K_{m,n} = \{(i, j) :{} & i \in \{1, \dots, m\}, \\
& j \in \{1, \dots, n\}, \\
& (i, j) \ne (1, 1)\}
\end{aligned}
$$
with the order in which $(i, j) \preceq (i', j')$ exactly when $i \le i'$ and $j \le j'$; the initial position is all of $K_{m,n}$. The pair $(i, j)$ is the $j$-th square of the $i$-th row, and the removed square $(1, 1)$ is called the *poisoned square*.

The following hold.

1. (It is a game) The game on $(P, \preceq)$ is a finite game with alternating moves, and the function assigning to $A$ its number of elements $|A|$ is a height function. The only terminal position is $\emptyset$.
2. (Strategy stealing) If $A \subseteq P$ and some $z \in A$ is comparable with every element of $A$, then $A$ is a winning position. In particular, $A$ is a winning position if it has a greatest element or a least element. Moreover, among the elements whose choice leads from $A$ to a losing position there is an $x$ with $x \preceq z$.
3. (Chomp) If $(m, n) \ne (1, 1)$, then $K_{m,n}$ is a winning position. The position $K_{1,1} = \emptyset$ is a losing position.
4. (Two-rowed Chomp) For integers $a$, $b$ with $a \ge b \ge 0$ and $a \ge 1$ let
   $$
   \begin{aligned}
   D_{a,b} ={} & \{(1, j) : 2 \le j \le a\} \\
   & \cup \{(2, j) : 1 \le j \le b\} .
   \end{aligned}
   $$
   This is the position in which $a$ squares remain in the first row, counting the poisoned square, and $b$ squares remain in the second row. The position $D_{a,b}$ of two-rowed Chomp is a losing position exactly when $a = b + 1$. From the initial position $K_{2,n} = D_{n,n}$, the only element whose choice leads to a losing position is $(2, n)$.
:::

## 직관

촘프는 초콜릿 판으로 생각하면 쉽습니다. 직사각형 판의 한 칸을 고르면 줄 번호와 칸 번호가 둘 다 고른 칸 이상인 칸을 모두 먹습니다. 첫째 줄의 첫째 칸에는 독이 들어 있어서, 그 칸을 먹는 사람이 집니다. 독이 든 칸을 처음부터 빼 두면 "독을 먹을 수밖에 없는 사람이 진다"가 "둘 수 없는 사람이 진다"가 됩니다.

첫 사람이 이기게 할 수 있다는 증명은 이렇습니다. 첫 사람이 판의 맨 끝 칸 하나만 먹어 봅니다. 그것이 이기는 수이면 됩니다. 아니라면 둘째 사람에게 이기는 답이 있습니다. 그런데 그 답이 무엇이든, 맨 끝 칸은 어차피 그 답에 딸려 먹히는 칸입니다. 그러므로 첫 사람이 처음부터 그 답을 둘 수 있었습니다. 상대의 이기는 수를 먼저 두는 셈이어서 전략 훔치기라 부릅니다.

이 논법은 이기는 첫 수가 있다는 것만 알려 주고 그것이 무엇인지는 알려 주지 않습니다. 두 줄일 때는 답이 간단합니다. 첫째 줄이 둘째 줄보다 꼭 한 칸 길게 만들어 넘기면 됩니다.

## 증명

:::idea
$A$가 지는 위치라고 하면 $A - \mathord{\uparrow} z$는 이기는 위치이다. 거기서 지는 위치로 가는 수를 $A$에서 곧바로 둘 수 있어 모순이다. 두 줄 촘프는 이기는 위치와 지는 위치의 판정으로 푼다.
:::

:::hint
$x \in A - \mathord{\uparrow} z$이고 $x$와 $z$가 비교 가능하면 $x \preceq z$입니다. 이때 $\mathord{\uparrow} z$와 $\mathord{\uparrow} x$ 가운데 어느 것이 더 클까요?
:::

:::hint
(4)에서 첫째 줄의 칸 $(1, c + 1)$을 고르면 둘째 줄은 몇 칸 남을까요?
:::

:::proof
**(1)** $P$가 유한집합이므로 $A \subseteq P$도 유한집합이고, $\operatorname{Opt}(A)$는 $A$의 원소 $x$에 $A - \mathord{\uparrow} x$를 대응시키는 함수의 치역이므로 [[image-of-finite-set|유한집합의 상]]의 1에 의해 유한집합이다. $x \in A$이면 $x \in \mathord{\uparrow} x$이므로 $A - \mathord{\uparrow} x$는 $x$를 원소로 갖지 않는 $A$의 부분집합이고, [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $|A - \mathord{\uparrow} x| < |A|$이다. $\operatorname{Opt}(A) = \emptyset$인 것은 정확히 $A$에 원소가 없을 때이다.

**(2)** $B = A - \mathord{\uparrow} z$라 하자. $B$가 지는 위치이면 $x = z$로 둔다. $B$가 이기는 위치이면 [[winning-and-losing-positions|이기는 위치와 지는 위치]]의 (2)에 의해 $B - \mathord{\uparrow} x$가 지는 위치인 $x \in B$가 있다. $x \in A$이고 $z \preceq x$가 아니며 $x$와 $z$는 비교 가능하므로 $x \preceq z$이다. 순서의 추이성에 의해 $z \preceq y$이면 $x \preceq y$이므로 $\mathord{\uparrow} z \subseteq \mathord{\uparrow} x$이고
$$
B - \mathord{\uparrow} x = A - \mathord{\uparrow} x
$$
이다. 어느 경우나 $x \in A$, $x \preceq z$이고 $A - \mathord{\uparrow} x$는 지는 위치이다. 같은 (2)에 의해 $A$는 이기는 위치이다. 최대 원소와 최소 원소는 $A$의 모든 원소와 비교 가능하다.

**(3)** $K_{m,n}$에서 정한 관계가 부분순서임은 정수의 순서가 반사적, 반대칭적, 추이적이라는 것([[partial-order|부분순서와 전순서]]의 (6)의 (i))을 성분마다 쓰면 된다. $(m, n) \ne (1, 1)$이면 $(m, n) \in K_{m,n}$이고, 모든 $(i, j) \in K_{m,n}$에서 $i \le m$, $j \le n$이므로 $(m, n)$은 최대 원소이다. (2)를 쓴다. $K_{1,1} = \emptyset$은 끝 위치이므로 지는 위치이다.

**(4)** $n \ge 1$을 정하고 $K_{2,n}$의 게임에서 생각한다. $n \ge a \ge b \ge 0$, $a \ge 1$인 $D_{a,b}$ 전체의 집합을 $Z$라 하자. $D_{a,b}$의 첫째 줄의 칸은 $a - 1$개, 둘째 줄의 칸은 $b$개이므로 $D_{a,b} = D_{a',b'}$이면 $a = a'$, $b = b'$이다.

$D_{a,b}$에서 갈 수 있는 위치를 구한다. 첫째 줄의 칸 $(1, c + 1)$($1 \le c < a$)을 고르면 두 줄 모두에서 번호가 $c + 1$ 이상인 칸이 지워지므로 $D_{c, \min\{b, c\}}$로 간다. 둘째 줄의 칸 $(2, c + 1)$($0 \le c < b$)을 고르면 둘째 줄에서 번호가 $c + 1$ 이상인 칸만 지워지므로 $D_{a,c}$로 간다. $1 \le c$이고 $\min\{b, c\} \le c$이며, 또 $c < b \le a$이므로 모두 $Z$의 원소이다. 따라서 $Z$는 $\operatorname{Opt}$에 닫혀 있다.

$a = b + 1$인 $D_{a,b} \in Z$ 전체의 집합을 $A$라 하자. $Z$의 게임에서 이기는 위치와 지는 위치의 (3)의 (i)의 두 조건을 확인한다.

(a) $D_{b+1,b}$에서 $1 \le c < b + 1$로 첫째 줄의 칸을 고르면 $c \le b$이므로 $D_{c,c}$로 가고, $c \ne c + 1$이므로 이것은 $A$의 원소가 아니다. $0 \le c < b$로 둘째 줄의 칸을 고르면 $D_{b+1,c}$로 가고, $b + 1 \ne c + 1$이므로 $A$의 원소가 아니다.

(b) $D_{a,b} \in Z$이고 $a \ne b + 1$이라 하자. $a = b$이면 $b = a \ge 1$이므로 둘째 줄의 칸 $(2, b)$를 골라 $D_{b,b-1} \in A$로 갈 수 있다. $a > b$이면 $a \ge b + 2$이므로 $c = b + 1 < a$로 첫째 줄의 칸을 골라 $D_{b+1,b} \in A$로 갈 수 있다.

따라서 $Z$의 게임의 지는 위치 전체는 $A$이고, 같은 항목의 (3)의 (ii)에 의해 $K_{2,n}$의 게임에서도 $D_{a,b}$가 지는 위치인 것은 정확히 $a = b + 1$일 때이다. $n$을 $a$ 이상으로 잡으면 모든 $D_{a,b}$에 쓸 수 있고, $D_{a,b}$에서 갈 수 있는 위치는 $n$과 상관없다.

$D_{n,n}$에서 첫째 줄의 칸을 고르면 $D_{c,c}$($c < n$)로 가서 이기는 위치이다. 둘째 줄의 칸 $(2, c + 1)$을 고르면 $D_{n,c}$로 가고 이것이 지는 위치인 것은 정확히 $c = n - 1$, 곧 고른 칸이 $(2, n)$일 때이다.
:::

## 예시와 반례

:::example[정사각형 촘프]
$n \ge 2$일 때 $K_{n,n}$에서는 $(2, 2)$를 고르는 것이 이기는 첫 수입니다. 그러면 첫째 줄에 $n - 1$칸, 첫째 열에 $n - 1$칸이 독이 든 칸과 ㄱ자 모양으로 남습니다. 첫째 줄에 $p$칸, 첫째 열에 $q$칸이 남은 위치를 $(p, q)$라 하면, 줄의 칸과 열의 칸은 서로 비교할 수 없으므로 한 번 둘 때 $p$와 $q$ 가운데 하나만 작아집니다. $p = q$인 위치에서 두면 $p \ne q$가 되고, $p \ne q$이면 큰 쪽을 작은 쪽에 맞출 수 있습니다. 이 위치들은 $\operatorname{Opt}$에 닫혀 있으므로 [[winning-and-losing-positions|이기는 위치와 지는 위치]]의 (3)에 의해 지는 위치는 $p = q$인 것입니다.
:::

:::example[세 줄 네 칸 촘프]
$K_{3,4}$에서 갈 수 있는 위치를 모두 따져 보면 지는 위치로 가는 첫 수는 $(2, 3)$ 하나입니다. $(2, 3)$을 고르면 첫째 줄에 독이 든 칸까지 $4$칸, 둘째 줄과 셋째 줄에 $2$칸씩 남습니다. (3)의 증명에서는 맨 끝 칸 $(3, 4)$를 생각했지만, 그 칸을 고르는 것은 이기는 수가 아닙니다.
:::

:::example[약수를 지우는 게임]
$N \ge 2$인 정수의 $1$이 아닌 양의 약수 전체에 "$x$가 $y$를 나눈다"로 순서를 줍니다. 약수를 하나 골라 그 배수인 약수를 모두 지우는 게임입니다. $N$이 최대 원소이므로 (2)에 의해 첫 사람이 이기게 할 수 있습니다. $N = 12$이면 약수는 $2, 3, 4, 6, 12$이고, 첫 사람이 $12$만 지우면 $2, 3, 4, 6$이 남습니다. 상대가 $2$를 고르면 $3$만, $3$을 고르면 $2$와 $4$만 남아 첫 사람이 나머지를 한 번에 지웁니다. 상대가 $4$를 고르면 $6$을, $6$을 고르면 $4$를 골라 서로 비교할 수 없는 $2$와 $3$을 남기고, 그 뒤 하나씩 지우면 첫 사람이 마지막에 둡니다. 여기서는 최대 원소를 고르는 것이 이기는 수입니다.
:::

:::counterexample[어느 둘도 비교할 수 없는 두 원소]
$P = \{x, y\}$이고 $x$와 $y$를 비교할 수 없으면 한 번에 하나씩만 지워지므로 둘째 사람이 마지막에 둡니다. $P$는 지는 위치입니다. (2)에서 모든 원소와 비교 가능한 원소가 있다는 가정을 뺄 수 없습니다.
:::

:::counterexample[비교 가능한 원소가 없어도 이기는 위치인 경우]
서로 비교할 수 없는 세 원소로 된 부분순서집합에서는 어떻게 두든 세 번 두므로 첫 사람이 이깁니다. (2)의 조건은 이기는 위치이기에 충분하지만 필요하지는 않습니다.
:::

## 확인 질문

:::check[두 줄 촘프에서 첫째 줄에 5칸, 둘째 줄에 2칸이 남았다면 어떻게 두어야 할까요?]
$D_{5,2}$이고 $5 \ne 3$이므로 이기는 위치입니다. 첫째 줄의 넷째 칸 $(1, 4)$를 골라 $D_{3,2}$로 갑니다. 다른 수는 모두 이기는 위치를 넘깁니다. 첫째 줄에서 다른 칸을 고르면 $D_{4,2}$, $D_{2,2}$, $D_{1,1}$이 되고 둘째 줄에서 고르면 $D_{5,1}$, $D_{5,0}$이 됩니다.
:::

:::check[독이 든 칸을 빼지 않고 "마지막 칸을 먹는 사람이 이긴다"로 바꾸면 어떻게 될까요?]
첫 사람이 첫 칸 $(1, 1)$을 고르면 판 전체를 먹고 바로 이깁니다. $(1, 1)$이 최소 원소이기 때문입니다. 독이 든 칸을 뺐을 때는 $m, n \ge 2$이면 최소 원소가 없어서 이렇게 끝나지 않습니다.
:::
