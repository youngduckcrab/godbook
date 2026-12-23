---
title: 이기는 위치와 지는 위치
title_en: Winning and Losing Positions
aliases: [이기는 위치, 지는 위치, 이기는 수, 빼기 게임, winning position, losing position, N-position, P-position, winning strategy, subtraction game]
kind: theorem
field: game-theory
msc: ["91A46"]
level: undergrad
summary: "번갈아 두는 유한한 게임의 모든 위치는 이기는 위치이거나 지는 위치 가운데 하나이고, 지는 위치의 집합은 두 조건만으로 알아볼 수 있다. 이기는 위치에서는 위치만 보고 정한 수로 첫 사람이 이기게 할 수 있다."
requires: [finite-position-game, set-operations, function, finite-set, subset-of-finite-set, finite-preimages-lemma, adding-or-removing-an-element, mathematical-induction, division-theorem, well-ordering-principle, even-and-odd]
proof: full
sources:
  - ref: fenner-rogers-poset-games
    loc: "1.1절 Poset games, p.2 의 마지막 문단과 p.3 의 첫 문단"
    checked: original
    note: "출처는 부분순서집합의 게임에서 첫 사람이 이기는 방법을 가진 것을 ∃-game 이나 winning position, 둘째 사람이 가진 것을 ∀-game 이나 losing position 이라 하고, 'P is an ∃-game iff there exists x ∈ P such that Px is a ∀-game.' 와 '(iff, for all x ∈ P , Px is an ∃-game)' 를 귀납적 정의로 적는다. (1)과 (2)이다. 조합 게임의 문헌에서 각각 N-game, P-game 이라 부르는 일이 많다는 말도 거기 있다. 'one of the two players (but clearly not both!) must have a winning strategy' 가 (4)의 내용이고, 유한 번 만에 끝난다는 것을 까닭으로 든다. 둘째 확인 질문이 그 괄호 안의 말을 묻는다."
  - ref: bonanno-game-theory
    loc: "2.5절 Perfect-information games with two players, Example 2.2 p.81–82; 부록 2.E.5 Exercise 2.11 p.88, Exercise 2.12 p.88–89; 부록 2.S 의 해답 p.103–104; 부록 3.E 의 Exercise 3.14, Scenario 4 (f) p.138"
    checked: original
    note: "Example 2.2 는 1 부터 10 까지의 수를 번갈아 불러 합을 100 이상으로 만든 사람이 이기는 게임이다. 출처의 losing position 은 89, 78, …, 1 이고, 남은 수로 보면 (5)에서 k = 10 인 경우와 같은 셈이다. Exercise 2.11 은 1 부터 7 까지와 48 로, k = 7 인 경우이다. Exercise 2.12 는 격자 위의 동전을 옮기는 게임이고 해답이 칸마다 W 와 L 을 적는다. '격자 위의 말'과 같은 발상이다. Exercise 3.14 의 Scenario 4 는 1, 2, 3 가운데 하나를 번갈아 골라 합을 40 으로 만든 사람이 이기는 게임이다. 남은 수로 보면 k = 3 인 경우이고, '성냥개비 21개'와 같은 규칙이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
번갈아 두는 유한한 게임 $(X, \operatorname{Opt})$, 끝 위치, 수순과 둔 횟수, 갈 수 있는 위치 전체 $X_x$, 첫 사람과 둘째 사람, $\operatorname{Opt}$에 닫힌 집합은 [[finite-position-game|번갈아 두는 유한한 게임]]의 것이다. 규칙은 둘 수 없는 사람이 지는 규칙이다.

$(X, \operatorname{Opt})$가 번갈아 두는 유한한 게임이라 하자. 다음이 성립한다.

1. (지는 위치) 다음을 만족하는 집합 $L \subseteq X$가 정확히 하나 있다. 모든 $x \in X$에 대하여 $x \in L$인 것은 정확히 $\operatorname{Opt}(x) \cap L = \emptyset$일 때이다. $L$의 원소를 **지는 위치**(losing position), $W = X - L$의 원소를 **이기는 위치**(winning position)라 한다.
2. (한 번 앞을 보기) $x \in X$라 하자. $x$가 이기는 위치인 것은 정확히 $\operatorname{Opt}(x)$에 지는 위치가 있을 때이고, 지는 위치인 것은 정확히 $\operatorname{Opt}(x)$의 원소가 모두 이기는 위치일 때이다. 특히 끝 위치는 지는 위치이다.
3. (판정)
   - (i) $A \subseteq X$가 다음 두 조건을 만족하면 $A = L$이다. (a) 모든 $x \in A$에서 $\operatorname{Opt}(x) \cap A = \emptyset$이다. (b) $A$의 원소가 아닌 모든 $x \in X$에서 $\operatorname{Opt}(x) \cap A \ne \emptyset$이다.
   - (ii) $Z \subseteq X$가 $\operatorname{Opt}$에 닫혀 있으면 $Z$의 게임의 지는 위치 전체는 $L \cap Z$이다.
4. (이기게 두는 방법) $x \in X$라 하자. 모든 $y \in X_x \cap W$에서 $s(y) \in \operatorname{Opt}(y) \cap L$인 함수 $s : X_x \cap W \to X_x$가 있다. $s$가 그런 함수일 때, $x$에서 시작하는 수순 $x_0, \dots, x_n$에서 첫 사람이 **$s$대로 둔다**는 것은 $k < n$이고 $x_k \in W$인 모든 짝수 $k \ge 0$에서 $x_{k+1} = s(x_k)$라는 것이고, 둘째 사람이 $s$대로 둔다는 것은 같은 것이 모든 홀수 $k$에서 성립한다는 것이다.
   - (i) $x \in W$이고 첫 사람이 $s$대로 두는 수순에서는 짝수 $k$의 $x_k$가 모두 이기는 위치이고 홀수 $k$의 $x_k$가 모두 지는 위치이다. 끝까지 간 수순이면 첫 사람이 이긴다.
   - (ii) $x \in L$이고 둘째 사람이 $s$대로 두는 수순에서는 짝수 $k$의 $x_k$가 모두 지는 위치이고 홀수 $k$의 $x_k$가 모두 이기는 위치이다. 끝까지 간 수순이면 둘째 사람이 이긴다.
5. (빼기 게임) $k \ge 1$이 정수이고 $X$가 $0$ 이상인 정수 전체의 집합이며
   $$
   \begin{aligned}
   &\operatorname{Opt}(n) \\
   &\ = \{n - j : 1 \le j \le k,\ j \le n\}
   \end{aligned}
   $$
   이라 하자($j$는 정수이다). 지는 위치는 정확히 $k + 1$의 배수이다. $n$이 이기는 위치이면 $\operatorname{Opt}(n)$에 있는 지는 위치는 $n - r$ 하나이고, 여기서 $r$은 $n$을 $k + 1$로 나눈 나머지이다.
:::

:::english
Finite games with alternating moves $(X, \operatorname{Opt})$, terminal positions, plays and their numbers of moves, the set $X_x$ of reachable positions, the first and second players, and sets closed under $\operatorname{Opt}$ are as in the entry on finite games with alternating moves. The rule is that the player who cannot move loses.

Let $(X, \operatorname{Opt})$ be a finite game with alternating moves. The following hold.

1. (Losing positions) There is exactly one set $L \subseteq X$ such that for every $x \in X$, $x \in L$ exactly when $\operatorname{Opt}(x) \cap L = \emptyset$. The elements of $L$ are called **losing positions**, and the elements of $W = X - L$ are called **winning positions**.
2. (Looking one move ahead) Let $x \in X$. Then $x$ is a winning position exactly when $\operatorname{Opt}(x)$ contains a losing position, and $x$ is a losing position exactly when all elements of $\operatorname{Opt}(x)$ are winning positions. In particular, terminal positions are losing positions.
3. (Criterion)
   - (i) If $A \subseteq X$ satisfies the following two conditions, then $A = L$. (a) $\operatorname{Opt}(x) \cap A = \emptyset$ for every $x \in A$. (b) $\operatorname{Opt}(x) \cap A \ne \emptyset$ for every $x \in X$ that is not in $A$.
   - (ii) If $Z \subseteq X$ is closed under $\operatorname{Opt}$, then the set of losing positions of the game on $Z$ is $L \cap Z$.
4. (How to win) Let $x \in X$. There is a function $s : X_x \cap W \to X_x$ with $s(y) \in \operatorname{Opt}(y) \cap L$ for every $y \in X_x \cap W$. Let $s$ be such a function. In a play $x_0, \dots, x_n$ starting at $x$, the first player **moves according to $s$** if $x_{k+1} = s(x_k)$ for every even $k \ge 0$ with $k < n$ and $x_k \in W$, and the second player moves according to $s$ if the same holds for every odd $k$.
   - (i) If $x \in W$ and the first player moves according to $s$, then $x_k$ is a winning position for every even $k$ and a losing position for every odd $k$. If the play is complete, the first player wins.
   - (ii) If $x \in L$ and the second player moves according to $s$, then $x_k$ is a losing position for every even $k$ and a winning position for every odd $k$. If the play is complete, the second player wins.
5. (Subtraction game) Let $k \ge 1$ be an integer, let $X$ be the set of all integers that are at least $0$, and let
   $$
   \begin{aligned}
   &\operatorname{Opt}(n) \\
   &\ = \{n - j : 1 \le j \le k,\ j \le n\} .
   \end{aligned}
   $$
   Here $j$ ranges over integers. The losing positions are exactly the multiples of $k + 1$. If $n$ is a winning position, then the only losing position in $\operatorname{Opt}(n)$ is $n - r$, where $r$ is the remainder of $n$ on division by $k + 1$.
:::

## 직관

"이기는 위치"와 "지는 위치"는 지금 둘 차례인 사람의 눈으로 붙인 이름입니다. 둘 수 없으면 지므로 끝 위치는 지는 위치입니다. 상대에게 지는 위치를 넘길 수 있으면 지금은 이기는 위치이고, 어떻게 두어도 상대가 이기는 위치를 받는다면 지금은 지는 위치입니다. 끝 위치에서 거꾸로 올라오며 이름을 붙이면 모든 위치에 이름이 하나씩 붙습니다.

이름을 붙여 놓으면 이기는 방법은 간단합니다. 늘 상대에게 지는 위치를 넘기면 됩니다. 상대가 무엇을 두든 이기는 위치가 돌아오고, 게임은 유한 번 만에 끝나므로 언젠가 상대가 끝 위치를 받습니다. 방법을 정한 함수 $s$는 지금의 위치만 보고 다음 수를 정합니다. 지금까지 어떻게 두었는지는 기억하지 않아도 됩니다.

실제로 게임을 풀 때는 (3)을 씁니다. 작은 경우를 손으로 따져 지는 위치의 모양을 짐작한 다음, 짐작한 집합 $A$에 대하여 두 가지만 확인합니다. $A$ 안에서 두면 $A$ 밖으로 나간다는 것과, $A$ 밖에서는 $A$ 안으로 들어가는 수가 있다는 것입니다. 끝 위치에서는 갈 수 있는 곳이 없으므로 (b)가 성립할 수 없고, 그래서 끝 위치는 저절로 $A$에 들어 있습니다.

## 증명

:::idea
위치마다 "지는가"를 $0$과 $1$로 적는 함수를 위치에 대한 재귀로 정한다. 판정은 유일성을 다시 읽은 것이다. 이기게 두는 방법에서는 둔 횟수의 홀짝을 따라 이기는 위치와 지는 위치가 번갈아 나온다.
:::

:::hint
(4)에서 끝까지 간 수순의 마지막 위치는 지는 위치입니다. 첫 사람이 $s$대로 두었다면 지는 위치는 몇 번째에 나타날까요?
:::

:::hint
(5)에서 $k + 1$의 배수에서 $1$ 이상 $k$ 이하인 수를 빼면 왜 $k + 1$의 배수가 아닐까요?
:::

:::proof
**(1)** $Y = \{0, 1\}$로 두고, $x \in X$와 함수 $u : \operatorname{Opt}(x) \to Y$에 대하여 $u$가 값 $1$을 가지면 $\Phi(x, u) = 0$, 갖지 않으면 $\Phi(x, u) = 1$로 정한다. [[finite-position-game|번갈아 두는 유한한 게임]]의 (3)에 의해 모든 $x$에서 $g(x) = \Phi(x, g|_{\operatorname{Opt}(x)})$인 $g : X \to Y$가 있다. $L = \{x \in X : g(x) = 1\}$로 두면 $x \in L$인 것은 정확히 $g(y) = 1$인 $y \in \operatorname{Opt}(x)$가 없을 때, 곧 $\operatorname{Opt}(x) \cap L = \emptyset$일 때이다. $L'$도 같은 조건을 만족하면 $L'$의 원소에서 $1$, 나머지에서 $0$인 함수도 같은 식을 만족하므로 $g$와 같고, 따라서 $L' = L$이다.

**(2)** $x \in W$인 것은 $x \notin L$인 것이고, (1)에 의해 정확히 $\operatorname{Opt}(x) \cap L \ne \emptyset$일 때이다. $x \in L$인 것은 정확히 $\operatorname{Opt}(x)$가 $L$의 원소를 갖지 않을 때, 곧 $\operatorname{Opt}(x) \subseteq W$일 때이다. 끝 위치에서는 $\operatorname{Opt}(x) = \emptyset$이다.

**(3)** (i) 두 조건을 합하면 모든 $x \in X$에서 "$x \in A$인 것은 정확히 $\operatorname{Opt}(x) \cap A = \emptyset$일 때"이므로 (1)의 유일성에 의해 $A = L$이다. (ii) $z \in Z$이면 $\operatorname{Opt}(z) \subseteq Z$이므로 $\operatorname{Opt}(z) \cap (L \cap Z) = \operatorname{Opt}(z) \cap L$이다. 따라서 $L \cap Z$는 $Z$의 게임에서 (1)의 조건을 만족하고, 유일성을 쓴다.

**(4)** 번갈아 두는 유한한 게임의 (4)에 의해 $X_x$는 유한집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $X_x \cap W$도 유한집합이다. $y \in X_x \cap W$이면 (2)에 의해 $\operatorname{Opt}(y) \cap L$의 원소가 있고, $X_x$가 닫혀 있으므로 그 원소는 $X_x$에 속한다. [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 2를 $I = X_x \cap W$, $A = X_x$와 열린 문장 "$z \in \operatorname{Opt}(y) \cap L$"에 쓰면 $s$를 얻는다.

(i) $k$에 대한 귀납으로 보인다. $x_0 = x \in W$이다. $k < n$이라 하자. $k$가 짝수이고 $x_k \in W$이면 $x_{k+1} = s(x_k) \in L$이다. $k$가 홀수이고 $x_k \in L$이면 $x_{k+1} \in \operatorname{Opt}(x_k)$이므로 (2)에 의해 $x_{k+1} \in W$이다. 끝까지 간 수순이면 (2)에 의해 $x_n \in L$이므로 $n$은 짝수가 아니다. 따라서 $n$은 홀수이고 첫 사람이 이긴다.

(ii) $x_0 = x \in L$이고, $k < n$일 때 $k$가 짝수이고 $x_k \in L$이면 (2)에 의해 $x_{k+1} \in W$, $k$가 홀수이고 $x_k \in W$이면 $x_{k+1} = s(x_k) \in L$이다. 끝까지 간 수순이면 $x_n \in L$이므로 $n$은 짝수이고 둘째 사람이 이긴다.

**(5)** $h(n) = n$이 높이 함수이고 $\operatorname{Opt}(n)$은 원소가 많아야 $k$개이므로 번갈아 두는 유한한 게임이다. $n \ge 0$을 [[division-theorem|나눗셈 정리]]에 의해 $n = q(k+1) + r$, $0 \le r \le k$로 쓴다. $n \ge 0$이므로 $q \ge 0$이고, 따라서 $r \le n$이다. $j \in \{1, \dots, k\}$, $j \le n$이고 $n - j$가 $k + 1$의 배수라 하자. $n - j = q'(k+1)$이면 $n = q'(k+1) + j$이고 $0 \le j < k + 1$이므로 나머지의 유일성에 의해 $j = r$이다.

$A$를 $0$ 이상인 $k + 1$의 배수 전체라 하자. $n \in A$이면 $r = 0$이므로 $j = r$인 $j \in \{1, \dots, k\}$가 없고 $\operatorname{Opt}(n) \cap A = \emptyset$이다. $n \notin A$이면 $1 \le r \le k$이고 $r \le n$이므로 $n - r = q(k+1) \in \operatorname{Opt}(n) \cap A$이다. (3)의 (i)에 의해 $A = L$이고, 위에서 본 것에 의해 $\operatorname{Opt}(n) \cap L$의 원소는 $n - r$ 하나이다.
:::

## 예시와 반례

:::example[성냥개비 21개]
$1$개, $2$개, $3$개 가운데 하나를 가져가는 게임은 (5)의 $k = 3$입니다. 지는 위치는 $0, 4, 8, 12, 16, 20$과 같은 $4$의 배수입니다. $21 = 5 \cdot 4 + 1$이므로 첫 사람은 $1$개를 가져가 $20$을 넘기고, 그 뒤로는 상대가 $j$개를 가져갈 때마다 $4 - j$개를 가져갑니다. $20$개에서 시작하면 둘째 사람이 이기게 할 수 있습니다.
:::

:::example[격자 위의 말]
$X$를 $0$ 이상인 정수의 순서쌍 전체로 하고, 한 번 둘 때 두 좌표 가운데 하나를 $1$ 줄인다고 합시다. $h(a, b) = a + b$가 높이 함수입니다. $A = \{(a, b) : a + b \text{는 짝수}\}$로 두면, 한 번 둘 때마다 $a + b$의 홀짝이 바뀌므로 (a)가 성립하고, $a + b$가 홀수이면 $a + b \ge 1$이어서 둘 수 있고 두면 짝수가 되므로 (b)가 성립합니다. 따라서 지는 위치는 $a + b$가 짝수인 것입니다. 이 게임에서는 어떻게 두든 끝까지 간 수순의 둔 횟수가 늘 $a + b$이므로, 결과는 두 사람이 어떻게 두는지와 상관이 없습니다.
:::

:::example[자기보다 작은 약수 빼기]
$X$를 양의 정수 전체로 하고 $\operatorname{Opt}(n) = \{n - d : d \text{는 } n \text{의 양의 약수이고 } d < n\}$이라 합시다. $h(n) = n$이 높이 함수이고 끝 위치는 $1$뿐입니다. 지는 위치는 정확히 홀수입니다. $n$이 홀수이면 약수 $d$도 홀수이므로 $n - d$는 짝수입니다. $n$이 짝수이면 $1 < n$이므로 $n - 1$로 갈 수 있고 이것은 홀수입니다. (3)의 (i)을 씁니다. 예를 들어 $12$에서는 약수 $1$이나 $3$을 빼면 지는 위치 $11$, $9$를 넘깁니다.
:::

:::counterexample[한 조건만 만족하는 집합]
성냥개비를 $1$개나 $2$개 가져가는 게임에서 지는 위치는 $3$의 배수입니다. $A = \{0\}$은 (3)의 (a)를 만족하지만, $3$에서 갈 수 있는 $1$, $2$가 $A$에 없으므로 (b)를 만족하지 않습니다. $A = X$는 (b)를 만족하지만 $1$에서 $0$으로 갈 수 있으므로 (a)를 만족하지 않습니다. 둘 다 $L$이 아닙니다.
:::

:::counterexample[규칙을 바꾸면 달라지는 위치]
성냥개비를 $1$개나 $2$개 가져가고 마지막 수를 둔 사람이 지는 규칙으로 둔다고 합시다. $1$개가 남으면 가져갈 수밖에 없어 집니다. $0$개는 둘 수 없는 사람이 이기는 위치이고, $2$개에서는 $1$개를 가져가 이깁니다. 둘 수 없는 사람이 지는 규칙에서는 $0$이 지는 위치이고 $1$이 이기는 위치였습니다. 이 항목의 $L$과 $W$는 둘 수 없는 사람이 지는 규칙에 대한 것입니다.
:::

## 확인 질문

:::check[지는 위치에서 시작한 첫 사람은 반드시 질까요?]
둘째 사람이 (4)의 $s$대로 두면 집니다. 둘째 사람이 다르게 두면 이길 수도 있습니다. 성냥개비를 $1$개, $2$개, $3$개 가운데 하나 가져가는 게임의 지는 위치 $4$에서 첫 사람이 $1$개를 가져가고 둘째 사람이 $1$개만 가져가면, 첫 사람은 남은 $2$개를 모두 가져가 이깁니다. "지는 위치"는 상대에게 이기게 두는 방법이 있다는 뜻입니다.
:::

:::check[한 위치에서 이기는 방법을 첫 사람과 둘째 사람이 함께 가질 수 있을까요?]
없습니다. 두 사람이 각자의 방법대로 두면 끝까지 간 수순이 하나 생기고, 그 둔 횟수는 홀수이거나 짝수 가운데 하나이므로 이긴 사람은 하나뿐입니다. (1)과 (4)에 의해 위치마다 정확히 한 사람이 그런 방법을 갖습니다.
:::
