---
title: 혼잡 게임과 로젠탈의 퍼텐셜
title_en: Congestion Games and Rosenthal's Potential
aliases: [혼잡 게임, 로젠탈의 정리, 로젠탈의 퍼텐셜, 자원, 두 길 게임, congestion game, Rosenthal's theorem, Rosenthal potential, resource, selfish routing]
kind: theorem
field: game-theory
msc: ["91A10", "91A14"]
level: undergrad
summary: 사람마다 유한한 자원의 집합에서 몇 개를 골라 쓰고, 자원마다 쓰는 사람의 수에 따라 비용이 정해지는 혼잡 게임을 정의한다. 자원마다 비용을 한 사람부터 차례로 더한 값의 부호를 바꾼 것이 퍼텐셜이라는 로젠탈의 정리와, 따라서 순수 내시 균형이 있다는 것을 증명한다. 비용의 합이 가장 작은 프로필이 순수 내시 균형이 아닌 예를 든다.
requires: [subset, power-set, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, adding-or-removing-an-element, finite-sum-of-reals, sum-over-a-finite-set, strategic-form-game, pure-nash-equilibrium, dominated-strategy, potential-game]
proof: full
sources:
  - ref: bilo-rosenthal-potential
    loc: "2 Preliminaries 의 'The model', p.4–5, 'Improving moves, potential function and pure Nash equilibria', p.5"
    checked: original
    note: "출처의 혼잡 게임은 비용 함수가 0 이상의 값을 갖고 단조이며 한 사람일 때의 값이 양수라고 가정한다. 이 항목은 그런 가정을 두지 않고, 자원의 집합과 전략이 공집합인 것도 허락한다. 출처의 사람은 비용을 작게 하고, 이 항목은 비용의 부호를 바꾼 것을 이득으로 삼는다. (3)의 로젠탈의 퍼텐셜은 출처가 'It is well known' 으로 진술하고 로젠탈의 1973년 논문을 든다. 증명은 이 사이트가 썼다. 출처의 식은 이 항목의 것과 부호가 반대이다. (5)의 비용의 합은 p.5 의 'social cost' 이다."
  - ref: knight-game-theory-course
    loc: "Chapter 17 - Routing Games, Content/Chapter_17_Routing_games.md:26–41, 101–113; Chapter 18 - Connection between Optimal and Nash Flows, Content/Chapter_18_Connection_between_optimal_and_nash_flows.md:27–35, 102–114"
    checked: original
    note: "출처의 'routing game' 은 나눌 수 있는 양이 그래프의 변을 따라 흐르는 모형이고, 사람의 수가 유한한 이 항목의 게임과 다르다. (3)의 합의 자리에 적분이 있는 'potential function' 이 있고, (5)의 식과 같은 꼴로 비용의 합을 변마다 모은 식이 17장 113행에 있다. 내시 흐름에서의 비용의 합이 가장 작은 값보다 큰 현상을 출처는 Braess 의 예로 보인다."
  - ref: apt-simon-extensive-games
    loc: "2 Preliminaries on strategic games, 각주 2, p.5"
    checked: original
    note: "이득이 늘게 바꾸는 열이 늘 유한하게 끝나는 성질(FIP)을 갖는 게임의 예로 'congestion games' 를 다른 문헌을 가리키며 든다. (4)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
전략형 게임, 전략 프로필, $S$, $S_{-i}$, $s_{-i}$, $(a, t)$는 [[strategic-form-game|전략형 게임]]의 것이고, 순수 내시 균형은 [[pure-nash-equilibrium|최적 대응과 순수 내시 균형]]의 것, 퍼텐셜과 개선 열은 [[potential-game|잠재 게임]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, $\mathscr{P}(E)$는 $E$의 [[power-set|멱집합]]이다.

**혼잡 게임.** $N$이 자연수이고 $I = \{1, \dots, N\}$이며 다음이 주어졌다고 하자.

- 유한집합 $E$. 그 원소를 **자원**(resource)이라 한다. $E = \emptyset$이어도 된다.
- $i \in I$마다 공집합이 아닌 집합 $S_i \subseteq \mathscr{P}(E)$. 곧 사람 $i$의 전략은 자원의 집합이다. $\emptyset \in S_i$이어도 된다.
- $e \in E$마다 함수 $d_e : \{1, \dots, N\} \to \mathbb{R}$. $d_e(k)$를 $k$명이 $e$를 쓸 때 한 사람이 내는 비용이라 한다. $d_e$가 양수라거나 단조라고 가정하지 않는다.

$S$는 $S_1, \dots, S_N$의 전략 프로필 전체의 집합이다. $s \in S$와 $e \in E$에 대하여
$$
n_e(s) = |\{i \in I : e \in s(i)\}|
$$
로 두면 $0 \le n_e(s) \le N$이고, $e \in s(i)$이면 $1 \le n_e(s)$이다. 사람 $i$의 **비용**(cost)을
$$
\kappa_i(s) = \sum_{e \in s(i)} d_e(n_e(s))
$$
로, 이득을 $u_i(s) = -\kappa_i(s)$로 정한 전략형 게임을 이 자료가 정하는 **혼잡 게임**(congestion game)이라 한다. 이득이 클수록 비용이 작다. 아래에서는 이 부호로만 쓴다.

다음이 성립한다. $i \in I$이고 $s \in S$이다.

1. (유한 게임) 혼잡 게임은 유한 게임이다. $s$가 순수 내시 균형인 것은 정확히 모든 $i \in I$와 $a \in S_i$에서 $\kappa_i(s) \le \kappa_i(a, s_{-i})$일 때이다.
2. (남의 전략이 정해졌을 때) $t \in S_{-i}$와 $e \in E$에 대하여 $m_e(t) = |\{j \in I - \{i\} : e \in t(j)\}|$로 두면, 모든 $a \in S_i$에서
   $$
   \begin{aligned}
   n_e(a, t) &= \begin{cases} m_e(t) + 1 & (e \in a) \\ m_e(t) & (e \notin a), \end{cases} \\
   \kappa_i(a, t) &= \sum_{e \in a} d_e(m_e(t) + 1)
   \end{aligned}
   $$
   이다.
3. (로젠탈의 퍼텐셜) $s$에서의 값이
   $$
   \Phi(s) = -\sum_{e \in E} \ \sum_{k=1}^{n_e(s)} d_e(k)
   $$
   인 함수 $\Phi : S \to \mathbb{R}$는 이 혼잡 게임의 퍼텐셜이다. $n_e(s) = 0$이면 안쪽의 합은 빈 합 $0$이다.
4. (순수 내시 균형의 존재) 혼잡 게임에는 순수 내시 균형이 있다. 모든 개선 열은 뒤에 프로필을 $0$개 이상 이어 순수 내시 균형에서 끝나는 개선 열로 만들 수 있고, 개선 열의 길이는 많아야 $|S| - 1$이다.
5. (비용의 합) $E(s) = \{e \in E : n_e(s) \ge 1\}$로 두면
   $$
   \sum_{i=1}^{N} \kappa_i(s) = \sum_{e \in E(s)} n_e(s)\,d_e(n_e(s))
   $$
   이다.
6. (비용의 합이 가장 작지 않은 순수 내시 균형) $N = 2$, $E = \{e, f\}$, $e \ne f$, $S_1 = S_2 = \{\{e\}, \{f\}\}$이고
   $$
   \begin{aligned}
   d_e(1) &= d_e(2) = 5, \\
   d_f(1) &= 2, \quad d_f(2) = 4
   \end{aligned}
   $$
   인 혼잡 게임의 순수 내시 균형은 $(\{f\}, \{f\})$ 하나뿐이고 그때 두 사람의 비용은 $4$, $4$이다. $(\{e\}, \{f\})$에서의 비용은 $5$, $2$이고 그 합 $7$은 $8$보다 작다.
:::

:::english
Strategic form games, strategy profiles, $S$, $S_{-i}$, $s_{-i}$ and $(a, t)$ are those of the entry on strategic form games, pure Nash equilibria are those of the entry on best responses and pure Nash equilibria, and potentials and improvement sequences are those of the entry on potential games. Sums over finite sets are those of the entry on such sums, and $\mathscr{P}(E)$ is the power set of $E$.

**Congestion games.** Let $N$ be a natural number, $I = \{1, \dots, N\}$, and suppose the following are given.

- A finite set $E$. Its elements are called **resources**. We allow $E = \emptyset$.
- For each $i \in I$, a nonempty set $S_i \subseteq \mathscr{P}(E)$. Thus a strategy of player $i$ is a set of resources. We allow $\emptyset \in S_i$.
- For each $e \in E$, a function $d_e : \{1, \dots, N\} \to \mathbb{R}$. We call $d_e(k)$ the cost paid by one player when $k$ players use $e$. We do not assume that $d_e$ is positive or monotone.

The set $S$ consists of all strategy profiles for $S_1, \dots, S_N$. For $s \in S$ and $e \in E$ put
$$
n_e(s) = |\{i \in I : e \in s(i)\}|.
$$
Then $0 \le n_e(s) \le N$, and $1 \le n_e(s)$ if $e \in s(i)$. The strategic form game in which the **cost** of player $i$ is
$$
\kappa_i(s) = \sum_{e \in s(i)} d_e(n_e(s))
$$
and the payoff is $u_i(s) = -\kappa_i(s)$ is called the **congestion game** determined by these data. The larger the payoff, the smaller the cost. Only this sign is used below.

The following hold, where $i \in I$ and $s \in S$.

1. (Finite game) A congestion game is a finite game. The profile $s$ is a pure Nash equilibrium if and only if $\kappa_i(s) \le \kappa_i(a, s_{-i})$ for all $i \in I$ and $a \in S_i$.
2. (When the strategies of the others are fixed) For $t \in S_{-i}$ and $e \in E$ put $m_e(t) = |\{j \in I - \{i\} : e \in t(j)\}|$. Then, for every $a \in S_i$,
   $$
   \begin{aligned}
   n_e(a, t) &= \begin{cases} m_e(t) + 1 & (e \in a) \\ m_e(t) & (e \notin a), \end{cases} \\
   \kappa_i(a, t) &= \sum_{e \in a} d_e(m_e(t) + 1).
   \end{aligned}
   $$
3. (Rosenthal's potential) The function $\Phi : S \to \mathbb{R}$ whose value at $s$ is
   $$
   \Phi(s) = -\sum_{e \in E} \ \sum_{k=1}^{n_e(s)} d_e(k)
   $$
   is a potential of this congestion game. If $n_e(s) = 0$, the inner sum is the empty sum $0$.
4. (Existence of a pure Nash equilibrium) A congestion game has a pure Nash equilibrium. Every improvement sequence can be made, by adding zero or more profiles at the end, into an improvement sequence ending at a pure Nash equilibrium, and the length of an improvement sequence is at most $|S| - 1$.
5. (Sum of the costs) With $E(s) = \{e \in E : n_e(s) \ge 1\}$,
   $$
   \sum_{i=1}^{N} \kappa_i(s) = \sum_{e \in E(s)} n_e(s)\,d_e(n_e(s)).
   $$
6. (A pure Nash equilibrium at which the sum of the costs is not smallest) Let $N = 2$, $E = \{e, f\}$, $e \ne f$, $S_1 = S_2 = \{\{e\}, \{f\}\}$ and
   $$
   \begin{aligned}
   d_e(1) &= d_e(2) = 5, \\
   d_f(1) &= 2, \quad d_f(2) = 4.
   \end{aligned}
   $$
   The only pure Nash equilibrium of this congestion game is $(\{f\}, \{f\})$, where the costs of the two players are $4$, $4$. At $(\{e\}, \{f\})$ the costs are $5$, $2$, and their sum $7$ is less than $8$.
:::

## 직관

자원을 길이라고 생각해 봅시다. 사람마다 지나갈 길의 묶음을 하나 고르고, 길마다 지나는 사람의 수에 따라 걸리는 시간이 정해집니다. 내가 길을 바꾸면 내가 떠난 길과 새로 들어선 길에 있던 사람들의 시간도 달라집니다. 저마다 빠른 길로 옮겨 다니면 끝나지 않을 것 같지만, (4)는 사람이 유한하고 한 번에 한 사람씩 옮긴다면 끝난다고 말합니다.

(3)의 식은 이렇게 읽을 수 있습니다. 자원 $e$에 사람들이 한 명씩 차례로 들어온다고 하고, $k$번째로 들어온 사람에게 그때의 비용 $d_e(k)$를 적어 둡니다. 적은 수를 모두 더한 것이 $-\Phi$입니다. 사람 $i$가 자기 비용을 따질 때는, 자기가 쓰는 자원마다 맨 나중에 들어온 사람이라고 보아도 됩니다. 이미 $m_e(t)$명이 있으니 자기가 내는 비용은 $d_e(m_e(t) + 1)$이고, 이것이 바로 적어 둔 수 가운데 마지막 것입니다. 그래서 $i$를 뺀 나머지가 적은 수의 합과 $i$의 비용을 더하면 $-\Phi$가 됩니다. $i$가 무엇을 고르든 앞의 것은 변하지 않습니다.

$-\Phi$는 비용의 합이 아닙니다. $k$명이 쓰는 자원에서 비용의 합은 $k\,d_e(k)$이고 $-\Phi$에 들어가는 것은 $d_e(1) + \dots + d_e(k)$입니다. 두 식이 다르므로 $\Phi$를 가장 크게 하는 프로필과 비용의 합을 가장 작게 하는 프로필은 다를 수 있습니다. (6)이 그런 게임입니다.

## 증명

:::idea
사람 $i$의 남은 사람들의 전략을 정해 두고, $\Phi$를 $i$의 이득과 $i$에 달려 있지 않은 수의 합으로 쓴다.
:::

:::hint
$n_e(a, t) = m_e(t) + 1$일 때 안쪽의 합에서 끝항을 떼어 내십시오. 끝항을 $e \in a$에 대하여 더한 것이 무엇입니까?
:::

:::proof
$n_e(s)$는 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)과 (2)에 의해 정해지고 $0 \le n_e(s) \le N$이다. $e \in s(i)$이면 $\{j \in I : e \in s(j)\}$가 $i$를 원소로 가지므로 $1 \le n_e(s)$이다. $s(i)$는 유한집합 $E$의 부분집합이므로 $\kappa_i(s)$의 합도 정해진다.

**(1)의 증명.** [[number-of-functions|함수의 개수]]의 (5)에 의해 $\mathscr{P}(E)$는 유한집합이고, 그 부분집합 $S_i$도 유한집합이다. $u_i(a, s_{-i}) \le u_i(s)$인 것은 정확히 $\kappa_i(s) \le \kappa_i(a, s_{-i})$일 때이므로 나머지가 나온다.

**(2)의 증명.** $j \in I - \{i\}$이면 $(a, t)(j) = t(j)$이고 $(a, t)(i) = a$이다. 따라서 $\{j \in I : e \in (a, t)(j)\}$는 $e \notin a$이면 $\{j \in I - \{i\} : e \in t(j)\}$이고, $e \in a$이면 이 집합에 그 원소가 아닌 $i$를 더한 것이다. 둘째 경우의 개수는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $m_e(t) + 1$이다. 비용의 식은 $(a, t)(i) = a$이고 $e \in a$이면 $n_e(a, t) = m_e(t) + 1$이라는 것에서 나온다.

**(3)의 증명.** $i \in I$라 하고, $t \in S_{-i}$마다
$$
Q_i(t) = \sum_{e \in E} \ \sum_{k=1}^{m_e(t)} d_e(k)
$$
로 두자. $a \in S_i$라 하자. $e \in E - a$이면 (2)에 의해 $\sum_{k=1}^{n_e(a, t)} d_e(k) = \sum_{k=1}^{m_e(t)} d_e(k)$이고, $e \in a$이면 (2)와 [[finite-sum-of-reals|실수의 유한 합]]의 (3)에 의해
$$
\begin{aligned}
&\sum_{k=1}^{n_e(a, t)} d_e(k) \\
&\quad = \sum_{k=1}^{m_e(t)} d_e(k) + d_e(m_e(t) + 1)
\end{aligned}
$$
이다. 유한집합 위의 합의 (5)의 (ii)로 $E$ 위의 합을 $a$ 위의 합과 $E - a$ 위의 합으로 나누고 (4)의 (i)과 이 항목의 (2)를 쓰면
$$
\begin{aligned}
&{-\Phi(a, t)} \\
&\quad = Q_i(t) + \sum_{e \in a} d_e(m_e(t) + 1) \\
&\quad = Q_i(t) + \kappa_i(a, t)
\end{aligned}
$$
이다. 곧 모든 $s \in S$에서 $u_i(s) = -\kappa_i(s) = \Phi(s) + Q_i(s_{-i})$이다. $i$가 아무 사람이었으므로 잠재 게임의 (6)에 의해 $\Phi$는 퍼텐셜이다.

**(4)의 증명.** (1)과 (3)에 의해 이 게임은 유한 잠재 게임이므로, 잠재 게임의 (1)과 (4)에서 나온다.

**(5)의 증명.** $(i, e) \in I \times E$에 대하여 $e \in s(i)$이면 $v(i, e) = d_e(n_e(s))$, 아니면 $v(i, e) = 0$으로 두자. 유한집합 위의 합의 (5)의 (iii)에 의해 $\sum_{e \in E} v(i, e) = \kappa_i(s)$이다. $e \in E(s)$이면 같은 (iii)과 (4)의 (iv)에 의해 $\sum_{i \in I} v(i, e) = n_e(s)\,d_e(n_e(s))$이고, $e \in E - E(s)$이면 모든 $i$에서 $v(i, e) = 0$이므로 이 합은 $0$이다. 같은 항목의 (7)에 의해 두 차례로 더한 값이 같고, 다시 (5)의 (iii)에 의해 $E$ 위의 합을 $E(s)$ 위의 합으로 바꿀 수 있다. $I$ 위의 합은 (2)의 (i)에 의해 $\sum_{i=1}^{N}$이다.

**(6)의 증명.** 사람 $i$의 상대가 $\{e\}$를 고르면 $i$의 비용은 $\{e\}$일 때 $d_e(2) = 5$, $\{f\}$일 때 $d_f(1) = 2$이다. 상대가 $\{f\}$를 고르면 $\{e\}$일 때 $d_e(1) = 5$, $\{f\}$일 때 $d_f(2) = 4$이다. 어느 경우에나 $\{f\}$의 비용이 작으므로 두 사람 모두 $\{f\}$가 $\{e\}$를 강하게 지배한다. [[dominated-strategy|지배되는 전략과 우월 전략]]의 (4)의 (iv)에 의해 $(\{f\}, \{f\})$가 하나뿐인 순수 내시 균형이고 비용은 $4$, $4$이다. $(\{e\}, \{f\})$에서는 $d_e(1) = 5$, $d_f(1) = 2$이다.
:::

## 예시와 반례

:::example[퍼텐셜이 가장 큰 순수 내시 균형에서 비용의 합이 더 큰 게임]
함께 쓸수록 한 사람의 비용이 주는 자원 $e$와, 비용이 늘 같은 자원 $f$, $g$가 있다고 합시다. $N = 2$, $S_1 = \{\{e\}, \{f\}\}$, $S_2 = \{\{e\}, \{g\}\}$이고 $d_e(1) = 6$, $d_e(2) = 3$, $d_f$와 $d_g$의 값은 모두 $4$입니다.

$(\{e\}, \{e\})$에서 두 사람의 비용은 $3$, $3$이고 혼자 바꾸면 $4$가 되므로 순수 내시 균형입니다. $(\{f\}, \{g\})$에서 비용은 $4$, $4$이고 혼자 $\{e\}$로 바꾸면 $6$이 되므로 이것도 순수 내시 균형입니다. (3)의 $-\Phi$는 앞의 프로필에서 $d_e(1) + d_e(2) = 9$, 뒤의 프로필에서 $4 + 4 = 8$입니다. 나머지 두 프로필에서는 $6 + 4 = 10$이므로 $\Phi$는 $(\{f\}, \{g\})$에서 가장 큽니다. 그런데 비용의 합은 앞이 $6$, 뒤가 $8$입니다. 이 게임에서는 $\Phi$의 최댓점이 비용의 합이 더 큰 쪽의 순수 내시 균형입니다.
:::

:::counterexample[자원의 비용이 사람마다 다를 때]
$d_e$가 사람에 따라 달라도 된다고 하면 (3)과 (4)는 성립하지 않을 수 있습니다. $N = 2$, $E = \{e, f\}$, $S_1 = S_2 = \{\{e\}, \{f\}\}$이라 하고, 사람 $1$은 어느 자원에서나 혼자 쓰면 $1$, 둘이 쓰면 $0$을 낸다고 합시다. 사람 $2$는 거꾸로 혼자 쓰면 $0$, 둘이 쓰면 $1$을 냅니다. 두 사람이 같은 자원을 쓰면 사람 $2$가 옮겨서 비용을 줄일 수 있고, 다른 자원을 쓰면 사람 $1$이 그럴 수 있습니다. 순수 내시 균형이 없습니다. 증명에서는 떼어 낸 끝항 $d_e(m_e(t) + 1)$이 누가 옮기든 $\Phi$의 같은 항이라는 데서 막힙니다.
:::

## 확인 질문

:::check[$E = \emptyset$이거나 모든 사람의 전략이 하나뿐인 혼잡 게임에서 (3)과 (4)는 무엇을 말합니까?]
$E = \emptyset$이면 $\mathscr{P}(E) = \{\emptyset\}$이므로 모든 $S_i = \{\emptyset\}$이고, 프로필은 하나, 모든 비용은 빈 합 $0$입니다. $\Phi$의 값도 $0$입니다. 일반적으로 모든 $S_i$의 원소가 하나이면 프로필이 하나뿐이고 그것이 순수 내시 균형입니다. 개선 열은 길이가 $0$인 것뿐이고, $|S| - 1 = 0$과 맞습니다.
:::

:::check[$d_e$의 값이 사람의 수와 무관하게 $c_e$이면 순수 내시 균형은 어떤 프로필입니까?]
$\kappa_i(s) = \sum_{e \in s(i)} c_e$가 되어 사람 $i$의 비용은 자기 전략에만 달려 있습니다. 따라서 (1)에 의해 순수 내시 균형은 저마다 $S_i$에서 $\sum_{e \in a} c_e$가 가장 작은 $a$를 고른 프로필이고, 그 전략은 모두 우월 전략입니다. 이때 $-\Phi(s) = \sum_{e \in E} n_e(s)\,c_e$는 (5)의 비용의 합과 같습니다.
:::
