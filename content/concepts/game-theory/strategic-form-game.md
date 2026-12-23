---
title: 전략형 게임
title_en: Strategic Form Games
aliases: [전략형 게임, 전략 프로필, 이득 함수, 유한 게임, 영합 게임, 정규형 게임, strategic form game, normal form game, strategy profile, payoff function, finite game]
kind: definition
field: game-theory
msc: ["91A10", "91A06"]
level: undergrad
summary: 여러 사람이 전략을 하나씩 고르고, 고른 전략 전체가 사람마다 이득이 되는 실수를 정하는 전략형 게임을 정의한다. 전략 프로필에서 한 사람의 전략만 바꾸는 기호를 정하고, 유한 게임의 프로필의 개수, 두 행렬로 적는 두 사람 게임과 행렬 게임의 관계, 전략의 이름 바꾸기, 전략을 줄인 게임을 다룬다.
requires: [function, injective-surjective-bijective, mathematical-induction, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, image-of-finite-set, operations-on-countable-sets, number-of-functions, matrix, standard-basis, matrix-game]
sources:
  - ref: apt-strategic-games
    loc: "2 Basic concepts, p.2–3; 3.1 Elimination of strictly dominated strategies, p.5"
    checked: original
    note: "전략형 게임의 정의와 joint strategy(strategy profile), i 를 뺀 열 s 와 그 전체의 집합 S 의 아래첨자 −i 표기가 p.2–3 에 있다. 출처는 n > 1 이고 이득 함수를 p_i 로 쓰며, 전략의 집합은 'non-empty (possibly infinite) set' 이다. 이 항목은 한 사람인 경우도 허락한다. 두 사람 게임을 두 수가 적힌 표(bimatrix)로 적는 것은 p.2 에 있고, (5)의 전략을 줄인 게임은 p.5 의 restriction 이다. 출처의 restriction 은 빈 전략 집합도 허락하고 이 항목은 허락하지 않는다."
  - ref: bonanno-game-theory
    loc: "1.1절, Definition 1.1, p.9, Definition 1.3, p.12; 1.2절, p.15–16; p.35, Figure 1.14; 1.7절, p.37–38; Exercise 1.3, p.44"
    checked: original
    note: "출처는 결과의 집합과 결과로 가는 함수를 먼저 두고, 결과마다의 효용을 합성해 이득 함수를 얻은 것을 'reduced-form ordinal game in strategic form' 이라 한다. 이 항목의 전략형 게임이 그것에 해당한다. 출처는 n ≥ 2 이다. s 의 아래첨자 −i 와 한 사람의 전략만 바꾼 프로필의 표기가 p.15–16 에 있다. 세 사람 게임을 셋째 사람의 전략마다 표 하나로 적는 것은 Exercise 1.3 (a)와 Figure 1.14 에 있고 이 항목의 예시 '세 사람이 0이나 1을 고르는 게임'이 같은 방법으로 적는다. 1.7절은 전략의 집합이 무한하면 표로 적을 수 없다고 하고 이득이 식으로 주어진 게임을 다룬다. 예시 '전략의 집합이 구간인 게임'이 같은 종류이다."
  - ref: knight-game-theory-course
    loc: "Chapter 2 - Normal Form Games, Definition of a normal form game, Content/Chapter_02-Normal_Form_Games.md:33–52; Chapter 3 - Dominance, Definition of an incomplete strategy profile, Content/Chapter_03-Dominance.md:28–36"
    checked: original
    note: "출처는 N 사람의 'normal form game' 이라 부르고 사람의 집합, 전략의 집합, 이득 함수로 정의한다. 두 사람이 유한 개의 전략을 가질 때 bi-matrix 로 적는 것도 같은 곳에 있다."
  - ref: apt-simon-extensive-games
    loc: "2 Preliminaries on strategic games, p.3–4; 3 Preliminaries on strictly competitive games, p.7"
    checked: original
    note: "p.3 의 정의는 사람이 한 명인 경우를 허락하고(n ≥ 1) 전략의 집합이 무한해도 된다. 두 사람의 유한 게임을 bimatrix 로 적는 것과 s 의 아래첨자 −i 표기가 p.4 에 있다. 두 사람의 이득의 합이 모든 프로필에서 0 인 게임을 'zero-sum' 이라 한다. 이 항목의 두 사람 영합 게임과 같은 조건이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$이 자연수라 하고 $I = \{1, \dots, N\}$으로 쓰자. $Y$가 집합이고, $i \in I$마다 $Y$의 공집합이 아닌 부분집합 $S_i$가 정해져 있다고 하자. $\operatorname{Seq}(S_1, \dots, S_N)$은 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 것으로, 모든 $i \in I$에서 $s(i) \in S_i$인 [[function|함수]] $s : I \to Y$ 전체의 집합이다.

**전략형 게임.** $S = \operatorname{Seq}(S_1, \dots, S_N)$이라 하자. $i \in I$마다 함수 $u_i : S \to \mathbb{R}$가 정해져 있을 때, $N$과 $S_1, \dots, S_N$과 $u_1, \dots, u_N$을 함께 $N$명의 **전략형 게임**(strategic form game)이라 한다.

- $I$의 원소를 **사람**(player)이라 하고, $S_i$의 원소를 사람 $i$의 **전략**(strategy)이라 한다.
- $S$의 원소를 **전략 프로필**(strategy profile), 줄여서 프로필이라 한다. $a_1 \in S_1, \dots, a_N \in S_N$이면 모든 $i$에서 $s(i) = a_i$인 프로필 $s$를 $(a_1, \dots, a_N)$으로도 쓴다. $N = 2$일 때의 $(a_1, a_2)$도 $\{1, 2\}$ 위의 함수를 적는 표기이다.
- $u_i$를 사람 $i$의 **이득 함수**(payoff function), $u_i(s)$를 $s$에서 사람 $i$의 **이득**(payoff)이라 한다.
- 모든 $S_i$가 [[finite-set|유한집합]]인 전략형 게임을 **유한 게임**(finite game)이라 한다.
- $N = 2$이고 모든 $s \in S$에서 $u_2(s) = -u_1(s)$인 전략형 게임을 **두 사람 영합 게임**(two-person zero-sum game)이라 한다.

$S$는 함수의 집합이므로 $S_1, \dots, S_N$을 모두 품는 $Y$를 어떻게 잡아도 같다. 그래서 $Y$는 적지 않는다.

**한 사람의 전략만 바꾸기.** $i \in I$라 하자. 정의역이 $I - \{i\}$이고 모든 $j \in I - \{i\}$에서 $t(j) \in S_j$인 함수 $t : I - \{i\} \to Y$ 전체의 집합을 $S_{-i}$로 쓴다. $s \in S$의 $I - \{i\}$로의 [[adding-or-removing-an-element|제한]]을 $s_{-i}$로 쓴다. $s_{-i} \in S_{-i}$이다. $a \in S_i$, $t \in S_{-i}$일 때 $i$에서의 값이 $a$이고 $j \in I - \{i\}$에서의 값이 $t(j)$인 $S$의 원소를 $(a, t)$로 쓴다. 이득은 $u_i((a, t))$ 대신 $u_i(a, t)$로 쓴다. $t$의 정의역이 $i$를 정하므로 $a$가 어느 자리에 들어가는지는 분명하다.

다음이 성립한다. (1)–(3)에서 전략형 게임 하나를 위의 기호로 쓴다.

1. (바꾸어 넣기) $i \in I$라 하자.
   - (i) $a \in S_i$, $t \in S_{-i}$이면 $(a, t)(i) = a$이고 $(a, t)_{-i} = t$이다.
   - (ii) $s \in S$이면 $(s(i), s_{-i}) = s$이다. $a, b \in S_i$이면 $(b, (a, s_{-i})_{-i}) = (b, s_{-i})$이다.
   - (iii) $S_i \times S_{-i}$의 순서쌍을 $S$의 원소 $(a, t)$로 보내는 함수 $S_i \times S_{-i} \to S$는 [[injective-surjective-bijective|전단사]]이다.
2. (프로필의 개수) $S$와 모든 $S_{-i}$는 공집합이 아니다. $S$가 유한집합인 것은 정확히 유한 게임일 때이고, 이때 모든 $S_{-i}$도 유한집합이며
   $$
   |S| = |S_1| \, |S_2| \cdots |S_N|
   $$
   이다.
3. (한 사람) $N = 1$이면 $S_{-1}$의 원소는 공집합인 함수 하나뿐이고, $a \in S_1$을 $(a, \emptyset)$으로 보내는 함수 $S_1 \to S$는 전단사이다.
4. (두 행렬로 적기) $m$, $n$이 자연수이고 $A$, $B$가 $m \times n$ [[matrix|행렬]], 그 $(i, k)$ 성분이 $a_{i,k}$, $b_{i,k}$라 하자. $S_1 = \{1, \dots, m\}$, $S_2 = \{1, \dots, n\}$이고 모든 $i$, $k$에서
   $$
   u_1(i, k) = a_{i,k}, \quad u_2(i, k) = b_{i,k}
   $$
   인 두 사람의 유한 게임을 **행렬 $A$, $B$로 적은 게임**이라 한다. 사람 $1$이 행을, 사람 $2$가 열을 고른다.
   - (i) $S_1 = \{1, \dots, m\}$, $S_2 = \{1, \dots, n\}$인 두 사람의 전략형 게임은 모두 $m \times n$ 행렬 $A$, $B$ 한 쌍으로 이렇게 적히고, 그 쌍은 하나뿐이다.
   - (ii) 행렬 $A$, $B$로 적은 게임이 두 사람 영합 게임인 것은 정확히 $B = -A$일 때이다. 이때 $\langle e_i, Ae_k \rangle$를 $A$가 정하는 [[matrix-game|행렬 게임]]에서 행 쪽의 순수 전략 $e_i$와 열 쪽의 순수 전략 $e_k$가 주는 이득이라 하면, 모든 $i$, $k$에서
     $$
     \begin{aligned}
     u_1(i, k) &= \langle e_i, Ae_k \rangle, \\
     u_2(i, k) &= -\langle e_i, Ae_k \rangle
     \end{aligned}
     $$
     이다.
5. (전략을 줄인 게임) $i \in I$마다 $\emptyset \ne R_i \subseteq S_i$라 하고 $R = \operatorname{Seq}(R_1, \dots, R_N)$이라 하자. 그러면 $R \subseteq S$이고 모든 $i$에서 $R_{-i} \subseteq S_{-i}$이다. $R_1, \dots, R_N$과 제한 $u_1|_R, \dots, u_N|_R$은 전략형 게임이다. 이것을 처음 게임을 **$R_1, \dots, R_N$으로 제한한 게임**이라 한다. $a \in R_i$, $t \in R_{-i}$이면 두 게임에서 만든 $(a, t)$는 같은 프로필이다.
6. (이름 바꾸기) $S_1, \dots, S_N$과 $u_1, \dots, u_N$의 게임과 $S_1', \dots, S_N'$과 $u_1', \dots, u_N'$의 게임이 있고, $i \in I$마다 전단사 $\beta_i : S_i \to S_i'$이 정해져 있다고 하자. $s \in S$에 $i$에서의 값이 $\beta_i(s(i))$인 함수 $\beta(s)$를 대응시키면 $\beta$는 $S$에서 $S' = \operatorname{Seq}(S_1', \dots, S_N')$으로의 전단사이고, $a \in S_i$, $s \in S$이면
   $$
   \beta((a, s_{-i})) = (\beta_i(a), \beta(s)_{-i})
   $$
   이다. 모든 $i \in I$와 $s \in S$에서 $u_i'(\beta(s)) = u_i(s)$일 때, 둘째 게임을 첫째 게임에서 **전략의 이름을 바꾼 게임**이라 한다. $S_i'$과 $\beta_i$가 주어지면 이 조건을 만족하는 $u_1', \dots, u_N'$은 정확히 한 벌 있다.
:::

:::english
Let $N$ be a natural number and write $I = \{1, \dots, N\}$. Let $Y$ be a set, and suppose that for each $i \in I$ a nonempty subset $S_i$ of $Y$ is given. As in the entry on subsets, images and products of countable sets, $\operatorname{Seq}(S_1, \dots, S_N)$ is the set of all functions $s : I \to Y$ with $s(i) \in S_i$ for every $i \in I$.

**Strategic form games.** Let $S = \operatorname{Seq}(S_1, \dots, S_N)$. When a function $u_i : S \to \mathbb{R}$ is given for each $i \in I$, the number $N$, the sets $S_1, \dots, S_N$ and the functions $u_1, \dots, u_N$ together are called a **strategic form game** with $N$ players.

- The elements of $I$ are called **players**, and the elements of $S_i$ are called the **strategies** of player $i$.
- The elements of $S$ are called **strategy profiles**, or profiles for short. If $a_1 \in S_1, \dots, a_N \in S_N$, the profile $s$ with $s(i) = a_i$ for every $i$ is also written $(a_1, \dots, a_N)$. For $N = 2$ as well, $(a_1, a_2)$ is a notation for a function on $\{1, 2\}$.
- The function $u_i$ is called the **payoff function** of player $i$, and $u_i(s)$ the **payoff** of player $i$ at $s$.
- A strategic form game in which every $S_i$ is a finite set is called a **finite game**.
- A strategic form game with $N = 2$ and $u_2(s) = -u_1(s)$ for every $s \in S$ is called a **two-person zero-sum game**.

Since $S$ is a set of functions, it is the same whichever set $Y$ containing all of $S_1, \dots, S_N$ is taken. We therefore do not mention $Y$.

**Changing the strategy of one player.** Let $i \in I$. The set of all functions $t : I - \{i\} \to Y$ with domain $I - \{i\}$ and $t(j) \in S_j$ for every $j \in I - \{i\}$ is written $S_{-i}$. The restriction of $s \in S$ to $I - \{i\}$ is written $s_{-i}$. We have $s_{-i} \in S_{-i}$. For $a \in S_i$ and $t \in S_{-i}$, the element of $S$ whose value at $i$ is $a$ and whose value at $j \in I - \{i\}$ is $t(j)$ is written $(a, t)$. For payoffs we write $u_i(a, t)$ instead of $u_i((a, t))$. The domain of $t$ determines $i$, so it is clear in which place $a$ is put.

The following hold. In (1)–(3) one strategic form game is given in the notation above.

1. (Substitution) Let $i \in I$.
   - (i) If $a \in S_i$ and $t \in S_{-i}$, then $(a, t)(i) = a$ and $(a, t)_{-i} = t$.
   - (ii) If $s \in S$, then $(s(i), s_{-i}) = s$. If $a, b \in S_i$, then $(b, (a, s_{-i})_{-i}) = (b, s_{-i})$.
   - (iii) The function $S_i \times S_{-i} \to S$ that sends an ordered pair in $S_i \times S_{-i}$ to the element $(a, t)$ of $S$ is a bijection.
2. (Number of profiles) $S$ and all the sets $S_{-i}$ are nonempty. $S$ is a finite set exactly when the game is finite, and then every $S_{-i}$ is finite as well and
   $$
   |S| = |S_1| \, |S_2| \cdots |S_N|.
   $$
3. (One player) If $N = 1$, the only element of $S_{-1}$ is the empty function, and the function $S_1 \to S$ that sends $a \in S_1$ to $(a, \emptyset)$ is a bijection.
4. (Writing a game with two matrices) Let $m$, $n$ be natural numbers and let $A$, $B$ be $m \times n$ matrices with $(i, k)$ entries $a_{i,k}$, $b_{i,k}$. The finite two-person game with $S_1 = \{1, \dots, m\}$, $S_2 = \{1, \dots, n\}$ and
   $$
   u_1(i, k) = a_{i,k}, \quad u_2(i, k) = b_{i,k}
   $$
   for all $i$, $k$ is called **the game written with the matrices $A$, $B$**. Player $1$ chooses a row and player $2$ chooses a column.
   - (i) Every two-person strategic form game with $S_1 = \{1, \dots, m\}$ and $S_2 = \{1, \dots, n\}$ is written in this way with a pair of $m \times n$ matrices $A$, $B$, and this pair is unique.
   - (ii) The game written with the matrices $A$, $B$ is a two-person zero-sum game exactly when $B = -A$. In that case, if $\langle e_i, Ae_k \rangle$ denotes the payoff given by the pure strategy $e_i$ of the row player and the pure strategy $e_k$ of the column player in the matrix game determined by $A$, then for all $i$, $k$
     $$
     \begin{aligned}
     u_1(i, k) &= \langle e_i, Ae_k \rangle, \\
     u_2(i, k) &= -\langle e_i, Ae_k \rangle.
     \end{aligned}
     $$
5. (Games with fewer strategies) For each $i \in I$ let $\emptyset \ne R_i \subseteq S_i$, and let $R = \operatorname{Seq}(R_1, \dots, R_N)$. Then $R \subseteq S$, and $R_{-i} \subseteq S_{-i}$ for every $i$. The sets $R_1, \dots, R_N$ and the restrictions $u_1|_R, \dots, u_N|_R$ form a strategic form game. It is called the original game **restricted to $R_1, \dots, R_N$**. If $a \in R_i$ and $t \in R_{-i}$, then $(a, t)$ formed in either game is the same profile.
6. (Renaming) Suppose that there are a game with $S_1, \dots, S_N$ and $u_1, \dots, u_N$ and a game with $S_1', \dots, S_N'$ and $u_1', \dots, u_N'$, and that a bijection $\beta_i : S_i \to S_i'$ is given for each $i \in I$. If to $s \in S$ we assign the function $\beta(s)$ whose value at $i$ is $\beta_i(s(i))$, then $\beta$ is a bijection from $S$ to $S' = \operatorname{Seq}(S_1', \dots, S_N')$, and for $a \in S_i$, $s \in S$
   $$
   \beta((a, s_{-i})) = (\beta_i(a), \beta(s)_{-i}).
   $$
   When $u_i'(\beta(s)) = u_i(s)$ for all $i \in I$ and $s \in S$, the second game is called **a renaming of the strategies** of the first game. If the sets $S_i'$ and the bijections $\beta_i$ are given, there is exactly one list $u_1', \dots, u_N'$ satisfying this condition.
:::

## 직관

여러 사람이 저마다 하나씩 고르고, 모두 고른 뒤에 결과가 정해지는 상황을 적는 틀입니다. 누가 무엇을 고를 수 있는지가 $S_i$이고, 모두가 고른 것을 한 줄로 적은 것이 전략 프로필 $s$입니다. 이득 $u_i(s)$는 클수록 사람 $i$에게 좋다고 읽습니다. $u_i$가 $s$ 전체의 함수라는 것이 요점입니다. 내 이득은 내가 고른 $s(i)$만으로 정해지지 않고 남이 고른 것에도 달려 있습니다.

그래서 "남들은 그대로 두고 나만 바꾸면 어떻게 되는가"를 자주 묻게 됩니다. $s_{-i}$는 프로필에서 사람 $i$의 칸을 비운 것이고, $(a, s_{-i})$는 그 빈칸에 $a$를 써 넣은 것입니다. (1)은 비운 칸에 원래 것을 넣으면 제자리로 돌아오고, 두 번 써 넣으면 나중 것만 남는다는 말입니다.

두 사람이 유한 개의 전략을 가지면 표 하나로 모든 것을 적을 수 있습니다. 행이 사람 $1$의 전략, 열이 사람 $2$의 전략이고, 칸마다 두 사람의 이득을 나란히 적습니다. 사람 $1$의 이득만 모은 것이 $A$, 사람 $2$의 이득만 모은 것이 $B$입니다. 행렬 게임은 칸마다 수 하나만 적고 열 쪽이 그 수를 작게 하려 한다고 정했습니다. 작게 하려는 것을 "부호를 바꾼 수를 크게 하려는 것"으로 읽으면 $B = -A$인 경우가 됩니다.

정의에는 누가 먼저 고르는지, 서로의 이득을 아는지에 대한 말이 없습니다. 이 틀에 적힌 것은 전략의 집합과 이득 함수뿐입니다. 전략의 집합이 유한하다는 가정도 없으므로, $S_i$가 실수의 구간이거나 함수들의 집합이어도 됩니다.

## 증명

**(1)의 증명.** (i) $(a, t)$를 정한 방법에 의해 $(a, t)(i) = a$이고, $(a, t)$의 $I - \{i\}$로의 제한은 $j \in I - \{i\}$에서 값 $t(j)$를 가지므로 $t$와 같다. (ii) $(s(i), s_{-i})$와 $s$는 모두 $I$ 위의 함수이고, $i$에서 값 $s(i)$를, $j \ne i$에서 값 $s_{-i}(j) = s(j)$를 갖는다. 따라서 같다. (i)에 의해 $(a, s_{-i})_{-i} = s_{-i}$이므로 둘째 등식이 나온다. (iii) $s \in S$이면 (ii)에 의해 $s$는 순서쌍 $(s(i), s_{-i})$에 대응하는 원소이므로 이 함수는 전사이다. $(a, t) = (a', t')$이 $S$의 같은 원소이면 (i)에 의해 $a = a'$이고 $t = t'$이므로 단사이다.

**(2)의 증명.** $0 \le n \le N$인 정수 $n$에서 $\operatorname{Seq}(S_1, \dots, S_n)$이 공집합이 아니라는 것을 $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $n = 0$이면 원소가 하나 있다(가산집합의 부분집합·상·곱집합의 (4)의 (i)). $n < N$이고 $h \in \operatorname{Seq}(S_1, \dots, S_n)$이면, $S_{n+1}$이 공집합이 아니므로 그 원소 $a$가 있고, 같은 항목의 (4)의 (ii)가 $h$와 $a$로 만든 함수가 $\operatorname{Seq}(S_1, \dots, S_{n+1})$의 원소이다. 따라서 $S \ne \emptyset$이고, $s \in S$이면 $s_{-i} \in S_{-i}$이므로 $S_{-i} \ne \emptyset$이다.

모든 $S_i$가 유한집합이면 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (4)에 의해 $S$는 유한집합이고 적힌 등식이 성립한다. 거꾸로 $S$가 유한집합이라 하자. $i \in I$에서 $S_{-i}$의 원소 $t$를 하나 잡으면 모든 $a \in S_i$가 $(a, t)$의 $i$에서의 값이므로, $s$를 $s(i)$로 보내는 함수 $S \to S_i$는 전사이다. [[image-of-finite-set|유한집합의 상]]의 (4)에 의해 $S_i$는 유한집합이다. $s$를 $s_{-i}$로 보내는 함수 $S \to S_{-i}$도 (1)의 (i)에 의해 전사이므로 $S_{-i}$도 유한집합이다.

**(3)의 증명.** $I - \{1\} = \emptyset$이고 정의역이 공집합인 함수는 $\emptyset$ 하나뿐이므로 $S_{-1} = \{\emptyset\}$이다. (1)의 (iii)에 의해 $a$를 $(a, \emptyset)$으로 보내는 함수는 전단사이다.

**(4)의 증명.** (i) $(i, k)$ 성분이 $u_1(i, k)$인 행렬이 $A$, $u_2(i, k)$인 행렬이 $B$이다. 성분이 모두 정해지므로 쌍은 하나뿐이다. (ii) $S$의 원소는 모두 $(i, k)$ 꼴이므로 "모든 $s$에서 $u_2(s) = -u_1(s)$"는 "모든 $i$, $k$에서 $b_{i,k} = -a_{i,k}$"와 같은 말이고, 이것은 $B = -A$라는 말이다. 행렬 게임의 (2)에 의해 $\langle e_i, Ae_k \rangle = a_{i,k}$이므로 적힌 두 식이 나온다.

**(5)의 증명.** $s \in R$이면 모든 $i$에서 $s(i) \in R_i \subseteq S_i$이므로 $s \in S$이다. $R_{-i} \subseteq S_{-i}$도 같은 방법으로 보인다. $R_i$는 공집합이 아니고 $u_i|_R$는 $R$에서 $\mathbb{R}$로의 함수이므로 전략형 게임의 조건이 채워진다. $(a, t)$는 $a$와 $t$의 값만으로 정해지므로 두 게임에서 같다.

**(6)의 증명.** $\beta(s)(i) = \beta_i(s(i)) \in S_i'$이므로 $\beta(s) \in S'$이다. $\beta(s) = \beta(r)$이면 모든 $i$에서 $\beta_i(s(i)) = \beta_i(r(i))$이고 $\beta_i$가 단사이므로 $s = r$이다. $s' \in S'$이면 $i$마다 $\beta_i(a_i) = s'(i)$인 $a_i \in S_i$가 하나뿐이고, $i$에서의 값이 $a_i$인 $s \in S$에서 $\beta(s) = s'$이다. 따라서 $\beta$는 전단사이다.

$\beta((a, s_{-i}))$의 $i$에서의 값은 $\beta_i(a)$이고, $j \ne i$에서의 값은 $\beta_j(s(j)) = \beta(s)(j)$이다. 이것은 $(\beta_i(a), \beta(s)_{-i})$의 값과 같다. $\beta$가 전단사이므로 $s' \in S'$마다 $\beta(s) = s'$인 $s$가 하나뿐이고, $u_i'(s')$은 그 $s$에서의 $u_i(s)$로 정하는 수밖에 없으며 이렇게 정하면 조건이 성립한다.

## 예시와 반례

:::example[행이 둘이고 열이 셋인 게임]
$$
\begin{aligned}
A &= \begin{pmatrix} 4 & 0 & 2 \\ 1 & 3 & 2 \end{pmatrix}, \\
B &= \begin{pmatrix} 1 & 5 & 0 \\ 2 & 2 & 6 \end{pmatrix}
\end{aligned}
$$
로 적은 게임에서 $S_1 = \{1, 2\}$, $S_2 = \{1, 2, 3\}$이고 프로필은 $2 \cdot 3 = 6$개입니다. $s = (1, 3)$이면 $u_1(s) = 2$, $u_2(s) = 0$입니다. $s_{-1}$은 $2$를 $3$으로 보내는 함수이고, 사람 $1$만 전략을 $2$로 바꾼 프로필 $(2, s_{-1})$은 $(2, 3)$이며 $u_1(2, s_{-1}) = 2$입니다. $s_{-2}$는 $1$을 $1$로 보내는 함수이고 $u_2(2, s_{-2}) = b_{1,2} = 5$입니다. $u_1(2, s_{-1})$과 $u_2(2, s_{-2})$에서 $2$가 들어가는 자리가 서로 다릅니다.
:::

:::example[세 사람이 0이나 1을 고르는 게임]
$N = 3$, $S_1 = S_2 = S_3 = \{0, 1\}$이라 하고, 고른 수의 합이 짝수이면 $u_1(s) = 1$, 홀수이면 $u_1(s) = 0$, $u_2(s) = s(1) + s(2)$, $u_3(s) = s(1) - s(3)$이라 합시다. 프로필은 $2 \cdot 2 \cdot 2 = 8$개입니다. 셋째 사람이 $0$을 고를 때의 표와 $1$을 고를 때의 표 두 장으로 적을 수 있습니다. $s = (1, 0, 1)$이면 $u_1(s) = 1$이고, 사람 $2$만 $1$로 바꾸면 $(1, 1, 1)$이 되어 $u_1$은 $0$, $u_2$는 $2$가 됩니다.
:::

:::example[전략의 집합이 구간인 게임]
$N = 2$, $S_1 = S_2 = \{x \in \mathbb{R} : 0 \le x\}$, $u_1(x, y) = xy - xx$, $u_2(x, y) = xy - yy$도 전략형 게임입니다. 전략의 집합이 무한집합이므로 유한 게임이 아니고, (2)에 의해 프로필도 무한히 많아 칸이 유한 개인 표로는 적을 수 없습니다. 이득은 식으로 정해져 있으므로 $u_1(1, 3) = 2$, $u_2(1, 3) = -6$처럼 구하면 됩니다.
:::

:::counterexample[S₂가 공집합일 때]
전략의 집합이 공집합이 아니라는 가정을 빼면 (1)의 (ii)는 아무 말도 하지 않게 됩니다. $N = 2$, $S_1 = \{1\}$, $S_2 = \emptyset$이면 $s(2) \in \emptyset$인 함수 $s$가 없으므로 $S = \emptyset$입니다. 한 사람이 고를 것이 없으면 다른 사람에게 전략이 있어도 프로필이 하나도 없습니다.
:::

## 확인 질문

:::check[두 사람 게임에서 $u_1(s) + u_2(s) = 3$이 모든 $s$에서 성립하면 두 사람 영합 게임입니까?]
아닙니다. $u_2(s) = 3 - u_1(s)$이므로 정의의 등식 $u_2(s) = -u_1(s)$가 성립하는 $s$가 하나도 없습니다. 한 사람의 이득이 늘면 다른 사람의 이득이 그만큼 준다는 점은 같으므로, $u_2$ 대신 $u_2 - 3$을 쓰면 두 사람 영합 게임이 됩니다.
:::

:::check[$N = 3$일 때 $s_{-2}$는 길이 $2$인 열입니까?]
이 항목의 정의로는 아닙니다. $s_{-2}$의 정의역은 $\{1, 3\}$이고, 길이 $2$인 열의 정의역은 $\{1, 2\}$입니다. 정의역을 그대로 남겨 두었기 때문에 비어 있는 자리가 $2$라는 것을 $s_{-2}$만 보고 알 수 있습니다. 문헌에서는 $(s(1), s(3))$이라는 짧아진 열로 적기도 합니다.
:::
