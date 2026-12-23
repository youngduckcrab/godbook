---
title: 최적 대응과 순수 내시 균형
title_en: Best Responses and Pure Nash Equilibria
aliases: [최적 대응, 순수 내시 균형, 순수 전략 내시 균형, 내시 균형, best response, pure Nash equilibrium, Nash equilibrium in pure strategies]
kind: definition
field: game-theory
msc: ["91A10"]
level: undergrad
summary: 남의 전략을 고정했을 때 자기 이득을 가장 크게 하는 전략을 최적 대응이라 하고, 모든 사람의 전략이 최적 대응인 프로필을 순수 내시 균형이라 한다. 최적 대응의 존재, 이득을 바꾸거나 전략의 이름을 바꿀 때의 불변, 두 사람 영합 게임에서 균형의 이득이 하나라는 것과 순수 안장점과의 일치를 증명하고, 순수 내시 균형이 없거나 여럿인 게임을 보인다.
requires: [real-order-axioms, order-properties-of-reals, finite-set, image-of-finite-set, maximum-of-finite-set, matrix, standard-basis, matrix-game, optimal-strategies-and-saddle-points, strategic-form-game]
sources:
  - ref: apt-strategic-games
    loc: "2 Basic concepts, p.2–3; 5.3 Rationalizability, Example 5.8, p.17–18"
    checked: original
    note: "최적 대응(best response)과 내시 균형의 정의가 p.3 에 있다. 출처는 순수 전략만 다루는 동안 'Nash equilibrium' 이라 부르고, 이 항목은 순수 내시 균형이라 한다. (7)과 같은 현상의 예로 출처는 p.2 의 'Matching Pennies' 와 'Battle of the Sexes' 를 든다(p.3). (7)의 (i)의 행렬은 출처의 'Matching Pennies' 와 같고 (ii)의 행렬은 다르다. Example 5.8 은 상대의 전략에 따라 최적 대응이 없는 무한 게임이고, 반례 '가장 큰 이득이 없는 전략의 집합' 이 같은 현상을 한 사람 게임으로 보인다."
  - ref: bonanno-game-theory
    loc: "1.6절, Definition 1.9, p.32, Definition 1.10, Definition 1.11, Remark 1.6, p.34; p.33–34, p.36; 1.7절, Example 1.2, p.37, p.38–39"
    checked: original
    note: "Definition 1.10 이 내시 균형, Definition 1.11 이 최적 대응(best reply, best response)이고, 둘의 관계인 (1)의 (i)이 Remark 1.6 이다. 열마다 사람 1 의 가장 큰 이득에, 행마다 사람 2 의 가장 큰 이득에 밑줄을 그어 균형을 찾는 방법이 p.34 에 있다. p.36 은 'Matching Penny game' 을 내시 균형이 없는 게임의 예로 든다. 전략의 집합이 무한한 게임의 내시 균형을 1.7절이 다룬다. Example 1.2 는 두 사람이 1 이상인 실수를 적는 게임이고 균형이 (1, 1) 하나이다. 두 전략의 집합이 0 이상인 실수 전체이고 이득이 이차식인 게임의 균형을 구하는 예가 p.38–39 에 있고, 예시 '전략의 집합이 구간인 게임의 순수 내시 균형' 이 같은 종류의 게임을 다룬다. 출처는 미분으로, 예시는 완전제곱으로 최적 대응을 구한다. 3 × 3 표에서 균형을 찾는 예가 p.33–34 에 있고 예시 '행이 셋이고 열이 셋인 게임' 이 같은 종류이다."
  - ref: knight-game-theory-course
    loc: "Chapter 4 - Best Responses, Definition of a best response, Content/Chapter_04-Best_Responses.md:26–32; Chapter 5 - Nash equilibria in pure strategies, Definition of Nash equilibria, Content/Chapter_05-Nash_Equilibria_in_pure_strategies.md:27–41; Homework 2, Homework/Homework_2.md:9–25"
    checked: original
    note: "최적 대응과 내시 균형의 정의가 있다. 두 사람 게임에서 이득에 밑줄을 그어 균형을 찾는 예가 뒤의 줄 43–67 에 있다. 확인 질문 '표에서 순수 내시 균형을 빠짐없이 찾는 방법은?' 이 같은 방법을 쓴다. 이득이 이차식인 두 사람 게임(Duopoly game)이 줄 69–131 에 있다. Homework 2 의 문제 1 은 2 × 3, 3 × 3, 2 × 2 게임의 순수 내시 균형을 찾는 문제이고, 예시 '행이 셋이고 열이 셋인 게임' 과 같은 종류이다."
  - ref: apt-simon-extensive-games
    loc: "2 Preliminaries on strategic games, p.4–5; 3 Preliminaries on strictly competitive games, Lemma 3, p.7–8, Theorem 4, p.8"
    checked: original
    note: "p.4 는 최적 대응과 '(pure) Nash equilibrium' 을 정의하고, p.5 는 동전 맞추기에 균형이 없다고 적는다. Theorem 4 는 영합 게임을 품는 더 넓은 두 사람 게임(strictly competitive)에서, 내시 균형의 이득이 두 사람 저마다의 'maxmin' 값과 같다는 정리이다. (6)의 (i)에서 이득이 하나로 정해진다는 부분이 두 사람 영합 게임에서 이 정리로도 나온다. 이 항목은 부등식을 이어 직접 보인다."
  - ref: de-jonge-automated-negotiation
    loc: "5.2.3 Pure Nash Equilibria, Definition 5.2.2, p.133, Definition 5.2.3, p.134; 5.2.4 The Prisoner’s Dilemma, p.137–138; 5.2.5 Multiple Pure Nash Equilibria, p.138"
    checked: original
    note: "두 사람 게임에서 최적 대응의 집합 BR 과 순수 내시 균형을 정의한다. p.137–138 은 죄수의 딜레마의 균형에서 두 사람이 함께 바꾸면(bilateral deviation) 둘 다 이득이 늘지만 내시 균형의 정의는 그런 바꾸기를 따지지 않는다고 적는다. 둘째 확인 질문이 같은 것을 묻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[strategic-form-game|전략형 게임]] 하나를 그 항목의 기호로 쓴다. 곧 사람의 집합은 $I = \{1, \dots, N\}$이고, 사람 $i$의 전략의 집합은 $S_i$, 전략 프로필 전체의 집합은 $S$, 이득 함수는 $u_i : S \to \mathbb{R}$이다. $S_{-i}$, $s_{-i}$, $(a, t)$, 유한 게임, 두 사람 영합 게임, 행렬 $A$, $B$로 적은 게임도 그 항목의 것이다. 전략의 집합은 무한집합이어도 된다.

**최적 대응.** $i \in I$, $t \in S_{-i}$, $a \in S_i$라 하자. $a$가 $t$에 대한 사람 $i$의 **최적 대응**(best response)인 것은 정확히 모든 $b \in S_i$에서
$$
u_i(b, t) \le u_i(a, t)
$$
일 때이다.

**순수 내시 균형.** $s \in S$가 이 게임의 **순수 내시 균형**(pure Nash equilibrium)인 것은 정확히 모든 $i \in I$와 모든 $a \in S_i$에서
$$
u_i(a, s_{-i}) \le u_i(s)
$$
일 때이다. 낱말 "균형"만 따로 쓰지 않는다.

다음이 성립한다.

1. (두 정의의 관계) $s \in S$라 하자.
   - (i) $s$가 순수 내시 균형인 것은 정확히 모든 $i \in I$에서 $s(i)$가 $s_{-i}$에 대한 사람 $i$의 최적 대응일 때이다.
   - (ii) $s$가 순수 내시 균형이 아닌 것은 정확히 $u_i(s) < u_i(a, s_{-i})$인 $i \in I$와 $a \in S_i$가 있을 때이다.
2. (최적 대응의 존재) $i \in I$, $t \in S_{-i}$이고 $S_i$가 유한집합이면 $t$에 대한 사람 $i$의 최적 대응이 있다. 이때 $a \in S_i$가 최적 대응인 것은 정확히
   $$
   u_i(a, t) = \max_{b \in S_i} u_i(b, t)
   $$
   일 때이다.
3. (한 사람) $N = 1$이면 $s \in S$가 순수 내시 균형인 것은 정확히 모든 $r \in S$에서 $u_1(r) \le u_1(s)$일 때이다. $S_1$이 유한집합이면 순수 내시 균형이 있다.
4. (이득 바꾸기) $i \in I$마다 실수 $\lambda_i > 0$과 함수 $g_i : S_{-i} \to \mathbb{R}$가 정해져 있고, 모든 $s \in S$에서
   $$
   u_i'(s) = \lambda_i u_i(s) + g_i(s_{-i})
   $$
   라 하자. $S_1, \dots, S_N$과 $u_1', \dots, u_N'$의 게임과 처음 게임은 각 $t \in S_{-i}$에 대한 사람 $i$의 최적 대응이 같고, 순수 내시 균형이 같다.
5. (이름 바꾸기) 전단사 $\beta_1, \dots, \beta_N$으로 전략의 이름을 바꾼 게임에서, $s \in S$가 처음 게임의 순수 내시 균형인 것은 정확히 $\beta(s)$가 이름을 바꾼 게임의 순수 내시 균형일 때이다.
6. (두 사람 영합 게임) 두 사람 영합 게임이라 하자.
   - (i) $(a, b)$와 $(a', b')$이 순수 내시 균형이면 $(a, b')$과 $(a', b)$도 순수 내시 균형이고, 네 프로필에서 $u_1$의 값은 모두 같다.
   - (ii) $A$가 $m \times n$ [[matrix|행렬]]이고 게임이 행렬 $A$, $-A$로 적은 게임이라 하자. $(i_0, k_0)$이 순수 내시 균형인 것은 정확히 $(e_{k_0}, e_{i_0})$이 $A$가 정하는 [[matrix-game|행렬 게임]]의 [[optimal-strategies-and-saddle-points|순수 안장점]]일 때이다. 이때 $u_1(i_0, k_0)$은 그 행렬 게임의 값이다. 순수 안장점은 열 쪽의 전략을 앞에 적고, 프로필은 행을 고르는 사람 $1$의 전략을 앞에 적는다.
7. (없는 게임과 여럿인 게임)
   - (i) $A = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$일 때 행렬 $A$, $-A$로 적은 게임에는 순수 내시 균형이 없다.
   - (ii) $A = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$로 적은 게임의 순수 내시 균형은 정확히 $(1, 1)$과 $(2, 2)$이다.
   - (iii) 모든 $u_i$가 상수함수이면 모든 프로필이 순수 내시 균형이다.
:::

:::english
One strategic form game is given in the notation of that entry. Thus the set of players is $I = \{1, \dots, N\}$, the strategy set of player $i$ is $S_i$, the set of all strategy profiles is $S$, and the payoff functions are $u_i : S \to \mathbb{R}$. The notation $S_{-i}$, $s_{-i}$, $(a, t)$ and the terms finite game, two-person zero-sum game and game written with matrices $A$, $B$ are also those of that entry. The strategy sets may be infinite.

**Best responses.** Let $i \in I$, $t \in S_{-i}$ and $a \in S_i$. Then $a$ is a **best response** of player $i$ to $t$ exactly when
$$
u_i(b, t) \le u_i(a, t)
$$
for every $b \in S_i$.

**Pure Nash equilibria.** A profile $s \in S$ is a **pure Nash equilibrium** of the game exactly when
$$
u_i(a, s_{-i}) \le u_i(s)
$$
for every $i \in I$ and every $a \in S_i$. We do not use the word "equilibrium" by itself.

The following hold.

1. (Relation of the two definitions) Let $s \in S$.
   - (i) $s$ is a pure Nash equilibrium exactly when, for every $i \in I$, $s(i)$ is a best response of player $i$ to $s_{-i}$.
   - (ii) $s$ is not a pure Nash equilibrium exactly when there are $i \in I$ and $a \in S_i$ with $u_i(s) < u_i(a, s_{-i})$.
2. (Existence of best responses) If $i \in I$, $t \in S_{-i}$ and $S_i$ is a finite set, then player $i$ has a best response to $t$. In this case $a \in S_i$ is a best response exactly when
   $$
   u_i(a, t) = \max_{b \in S_i} u_i(b, t).
   $$
3. (One player) If $N = 1$, then $s \in S$ is a pure Nash equilibrium exactly when $u_1(r) \le u_1(s)$ for every $r \in S$. If $S_1$ is a finite set, there is a pure Nash equilibrium.
4. (Changing the payoffs) For each $i \in I$ let a real number $\lambda_i > 0$ and a function $g_i : S_{-i} \to \mathbb{R}$ be given, and for every $s \in S$ let
   $$
   u_i'(s) = \lambda_i u_i(s) + g_i(s_{-i}).
   $$
   The game with $S_1, \dots, S_N$ and $u_1', \dots, u_N'$ and the original game have the same best responses of player $i$ to each $t \in S_{-i}$, and the same pure Nash equilibria.
5. (Renaming) In the game obtained by renaming the strategies with bijections $\beta_1, \dots, \beta_N$, the profile $\beta(s)$ is a pure Nash equilibrium exactly when $s \in S$ is a pure Nash equilibrium of the original game.
6. (Two-person zero-sum games) Let the game be a two-person zero-sum game.
   - (i) If $(a, b)$ and $(a', b')$ are pure Nash equilibria, then so are $(a, b')$ and $(a', b)$, and the value of $u_1$ is the same at all four profiles.
   - (ii) Let $A$ be an $m \times n$ matrix and let the game be the one written with the matrices $A$, $-A$. Then $(i_0, k_0)$ is a pure Nash equilibrium exactly when $(e_{k_0}, e_{i_0})$ is a pure saddle point of the matrix game determined by $A$. In that case $u_1(i_0, k_0)$ is the value of that matrix game. In a pure saddle point the strategy of the column player is written first, while in a profile the strategy of player $1$, who chooses the row, is written first.
7. (Games with no equilibrium and with several)
   - (i) If $A = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$, the game written with the matrices $A$, $-A$ has no pure Nash equilibrium.
   - (ii) The pure Nash equilibria of the game written with $A = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ are exactly $(1, 1)$ and $(2, 2)$.
   - (iii) If every $u_i$ is a constant function, every profile is a pure Nash equilibrium.
:::

## 직관

최적 대응은 "남들이 $t$대로 한다면 나는 무엇을 고를 때 이득이 가장 큰가"에 대한 답입니다. 답이 여럿일 수도 있습니다. 순수 내시 균형은 모든 사람이 한꺼번에 이 답을 쓰고 있는 프로필입니다. 어느 한 사람만 전략을 바꾸고 나머지가 그대로 있다면, 바꾼 사람의 이득은 늘지 않습니다.

정의가 말하는 것은 한 사람씩 바꾸는 경우뿐입니다. 둘이 함께 바꾸면 둘 다 이득이 느는 프로필이 있어도 순수 내시 균형일 수 있습니다. (7)의 (ii)에서 $A$와 $B$를 모두 $\begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$로 바꾸면 $(2, 2)$는 순수 내시 균형이지만 두 사람 모두 $(1, 1)$에서 이득이 더 큽니다.

행렬 $A$, $B$로 적은 게임에서는 표를 보고 찾을 수 있습니다. 사람 $1$은 열을 바꾸지 못하므로 $A$의 각 열에서 가장 큰 수에 표시하고, 사람 $2$는 행을 바꾸지 못하므로 $B$의 각 행에서 가장 큰 수에 표시합니다. 두 표시가 모두 있는 칸이 순수 내시 균형입니다.

(4)는 이득의 크기 자체보다 "남을 고정하고 내 것만 바꿀 때의 대소"가 중요하다는 말입니다. $g_i(s_{-i})$는 내가 무엇을 고르든 똑같이 더해지는 수라서 비교에 영향을 주지 않습니다. 두 사람 영합 게임에서 한 사람에게 상수를 더해도 순수 내시 균형이 그대로인 것이 이 때문입니다.

(6)의 (i)은 두 사람 영합 게임에서만 하는 말입니다. (7)의 (ii)의 게임에서는 $(1, 1)$과 $(2, 2)$의 이득이 다르고, 둘을 섞은 $(1, 2)$는 순수 내시 균형이 아닙니다.

## 증명

**(1)의 증명.** 전략형 게임의 (1)의 (ii)에 의해 $s = (s(i), s_{-i})$이므로 $u_i(s) = u_i(s(i), s_{-i})$이다. 따라서 (i)의 두 조건은 같은 부등식들이다. (ii) 순수 내시 균형의 정의를 부정하면 $u_i(a, s_{-i}) \le u_i(s)$가 성립하지 않는 $i$와 $a$가 있다는 말이고, [[order-properties-of-reals|실수의 순서의 성질]]의 (1)의 (iii)에 의해 이것은 $u_i(s) < u_i(a, s_{-i})$라는 말이다.

**(2)의 증명.** $E = \{u_i(b, t) : b \in S_i\}$는 $b$를 $u_i(b, t)$로 보내는 함수의 치역이고 $S_i$는 공집합이 아닌 유한집합이므로, [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 $E$는 공집합이 아닌 유한집합이다. [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 $\max E$가 있고, $\max E \in E$이므로 $u_i(a, t) = \max E$인 $a \in S_i$가 있다. $a$가 최적 대응이라는 것은 $u_i(a, t)$가 $E$의 원소이면서 $E$의 상계라는 말이고, 곧 $u_i(a, t) = \max E$라는 말이다.

**(3)의 증명.** 전략형 게임의 (3)에 의해 $S$의 원소는 모두 $(a, \emptyset)$ 꼴이고 모든 $s \in S$에서 $s_{-1} = \emptyset$이다. 그래서 "모든 $a \in S_1$에서 $u_1(a, s_{-1}) \le u_1(s)$"는 "모든 $r \in S$에서 $u_1(r) \le u_1(s)$"와 같은 말이다. $S_1$이 유한집합이면 (2)에 의해 $\emptyset$에 대한 최적 대응 $a$가 있고, (1)의 (i)에 의해 $(a, \emptyset)$이 순수 내시 균형이다.

**(4)의 증명.** $t \in S_{-i}$, $a, b \in S_i$라 하자. 전략형 게임의 (1)의 (i)에 의해 $(a, t)_{-i} = (b, t)_{-i} = t$이므로
$$
\begin{aligned}
&u_i'(a, t) - u_i'(b, t) \\
&\quad = \lambda_i(u_i(a, t) - u_i(b, t))
\end{aligned}
$$
이다. $\lambda_i > 0$이므로 실수의 순서의 성질의 (3)의 (i)과 (6)의 (iv)에 의해 $u_i'(b, t) \le u_i'(a, t)$인 것은 정확히 $u_i(b, t) \le u_i(a, t)$일 때이다. 따라서 최적 대응이 같고, (1)의 (i)에 의해 순수 내시 균형도 같다.

**(5)의 증명.** 이름을 바꾼 게임의 전략의 집합을 $S_i'$, 이득 함수를 $u_i'$이라 하자. 전략형 게임의 (6)에 의해 $a \in S_i$에서
$$
\begin{aligned}
u_i'(\beta_i(a), \beta(s)_{-i}) &= u_i'(\beta((a, s_{-i}))) \\
&= u_i(a, s_{-i})
\end{aligned}
$$
이고 $u_i'(\beta(s)) = u_i(s)$이다. $\beta_i$는 $S_i$에서 $S_i'$으로의 전사이므로, "모든 $a' \in S_i'$에서 $u_i'(a', \beta(s)_{-i}) \le u_i'(\beta(s))$"는 "모든 $a \in S_i$에서 $u_i(a, s_{-i}) \le u_i(s)$"와 같은 말이다.

**(6)의 증명.** 두 사람 영합 게임에서 $u_2 = -u_1$이므로, $(a, b)$가 순수 내시 균형인 것은 정확히 모든 $c \in S_1$과 $d \in S_2$에서
$$
u_1(c, b) \le u_1(a, b) \le u_1(a, d)
$$
일 때이다. 오른쪽 부등식은 $u_2(a, d) \le u_2(a, b)$의 양변의 부호를 바꾼 것이다.

(i) $(a, b)$와 $(a', b')$이 순수 내시 균형이라 하자. 위의 부등식을 $(a, b)$와 $(a', b')$에 번갈아 쓰면
$$
\begin{aligned}
u_1(a, b) &\le u_1(a, b') \le u_1(a', b') \\
&\le u_1(a', b) \le u_1(a, b)
\end{aligned}
$$
이다. 양 끝이 같으므로 네 수가 모두 같다. 모든 $c \in S_1$, $d \in S_2$에서 $u_1(c, b') \le u_1(a', b') = u_1(a, b')$이고 $u_1(a, b') = u_1(a, b) \le u_1(a, d)$이므로 $(a, b')$은 순수 내시 균형이다. 두 균형의 자리를 바꾸면 $(a', b)$도 그렇다.

(ii) $A$의 $(i, k)$ 성분을 $a_{i,k}$라 하자. $u_1(i, k) = a_{i,k}$이므로 위의 판정에 의해 $(i_0, k_0)$이 순수 내시 균형인 것은 정확히 모든 $i$, $k$에서 $a_{i,k_0} \le a_{i_0,k_0} \le a_{i_0,k}$일 때이다. [[optimal-strategies-and-saddle-points|최적 전략과 안장점]]의 (6)의 (i)에 의해 이것은 정확히 $(e_{k_0}, e_{i_0})$이 안장점일 때이고, 이때 게임의 값은 $a_{i_0,k_0} = u_1(i_0, k_0)$이다.

**(7)의 증명.** (i) $(1, 1)$과 $(2, 2)$에서는 사람 $2$의 이득이 $-1$이고 사람 $2$만 바꾸면 $1$이 된다. $(1, 2)$와 $(2, 1)$에서는 사람 $1$의 이득이 $-1$이고 사람 $1$만 바꾸면 $1$이 된다. (1)의 (ii)에 의해 네 프로필 모두 순수 내시 균형이 아니다. (ii) $(1, 1)$에서 사람 $1$만 바꾸면 이득이 $3$에서 $0$으로, 사람 $2$만 바꾸면 $1$에서 $0$으로 준다. $(2, 2)$에서 사람 $1$만 바꾸면 $1$에서 $0$으로, 사람 $2$만 바꾸면 $2$에서 $0$으로 준다. 따라서 둘은 순수 내시 균형이다. $(1, 2)$와 $(2, 1)$에서는 사람 $1$의 이득이 $0$이고 사람 $1$만 바꾸면 각각 $1$과 $3$이 되므로 순수 내시 균형이 아니다. (iii) 정의의 부등식의 양변이 늘 같다.

## 예시와 반례

:::example[행이 셋이고 열이 셋인 게임]
$$
\begin{aligned}
A &= \begin{pmatrix} 2 & 5 & 1 \\ 4 & 0 & 3 \\ 4 & 2 & 0 \end{pmatrix}, \\
B &= \begin{pmatrix} 3 & 1 & 2 \\ 0 & 2 & 6 \\ 5 & 1 & 4 \end{pmatrix}
\end{aligned}
$$
로 적은 게임을 봅시다. $A$의 첫째 열에서 가장 큰 수는 $4$이고 둘째와 셋째 행에 있으므로, 사람 $2$가 $1$을 고를 때 사람 $1$의 최적 대응은 $2$와 $3$입니다. 둘째 열에서는 $1$, 셋째 열에서는 $2$가 최적 대응입니다. $B$의 첫째 행에서 가장 큰 수는 $3$(열 $1$), 둘째 행은 $6$(열 $3$), 셋째 행은 $5$(열 $1$)입니다. 두 표시가 겹치는 칸은 $(2, 3)$과 $(3, 1)$이므로 순수 내시 균형은 이 둘입니다.
:::

:::example[전략의 집합이 구간인 게임의 순수 내시 균형]
$S_1 = S_2 = \{x \in \mathbb{R} : 0 \le x\}$, $u_1(x, y) = xy - xx$, $u_2(x, y) = xy - yy$라 합시다. $xy - xx = \frac{1}{4}yy - (x - \frac{1}{2}y)(x - \frac{1}{2}y)$이므로 $y$에 대한 사람 $1$의 최적 대응은 $\frac{1}{2}y$ 하나입니다. 같은 방법으로 $x$에 대한 사람 $2$의 최적 대응은 $\frac{1}{2}x$ 하나입니다. $(x, y)$가 순수 내시 균형이면 $x = \frac{1}{2}y$이고 $y = \frac{1}{2}x$이므로 $x = \frac{1}{4}x$, 곧 $x = y = 0$입니다. 거꾸로 $(0, 0)$은 두 조건을 만족합니다. $(0, 0)$이 하나뿐인 순수 내시 균형입니다.
:::

:::counterexample[가장 큰 이득이 없는 전략의 집합]
(2)에서 $S_i$가 유한집합이라는 가정을 빼면 최적 대응이 없을 수 있습니다. $N = 1$, $S_1 = \{x \in \mathbb{R} : 0 < x < 1\}$이고 $s(1) = x$일 때 $u_1(s) = x$라 합시다. 어느 $x$에서나 $\frac{x + 1}{2}$이 $S_1$에 들고 $x$보다 크므로 최적 대응이 없고, 순수 내시 균형도 없습니다.
:::

:::counterexample[이득에 음수를 곱할 때]
(4)에서 $\lambda_i > 0$이라는 가정을 빼면 순수 내시 균형이 달라질 수 있습니다. (7)의 (ii)의 게임에서 두 사람의 이득에 모두 $-1$을 곱하면 $(1, 1)$에서 사람 $1$의 이득은 $-3$이고, 사람 $1$만 전략을 $2$로 바꾸면 $0$이 되므로 $(1, 1)$은 순수 내시 균형이 아닙니다. 곱하는 수가 $0$이면 이득이 상수가 되어 (7)의 (iii)에 의해 $(1, 2)$까지 순수 내시 균형이 됩니다.
:::

## 확인 질문

:::check[표에서 순수 내시 균형을 빠짐없이 찾는 방법은?]
행렬 $A$, $B$로 적은 게임이면, $A$의 열마다 가장 큰 성분의 자리를 모두 표시하고 $B$의 행마다 가장 큰 성분의 자리를 모두 표시합니다. (2)에 의해 앞의 표시는 사람 $1$의 최적 대응, 뒤의 표시는 사람 $2$의 최적 대응이고, (1)의 (i)에 의해 두 표시가 모두 있는 자리가 정확히 순수 내시 균형입니다. 가장 큰 성분이 여러 자리에 있으면 모두 표시해야 합니다.
:::

:::check[순수 내시 균형에서 두 사람이 함께 전략을 바꾸어 둘 다 이득을 늘릴 수 있습니까?]
있을 수 있습니다. $A = B = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$로 적은 게임에서 $(2, 2)$는 순수 내시 균형입니다. 한 사람만 바꾸면 이득이 $1$에서 $0$으로 줄기 때문입니다. 두 사람이 함께 $1$로 바꾸면 둘 다 $3$을 얻습니다. 정의는 한 사람만 바꾸는 경우를 비교합니다.
:::
