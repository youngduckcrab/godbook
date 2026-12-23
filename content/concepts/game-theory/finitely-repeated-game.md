---
title: 유한 번 되풀이하는 게임
title_en: Finitely Repeated Games
aliases: [유한 번 되풀이하는 게임, 유한 반복 게임, 되풀이 게임, 반복 게임, 단계 게임, T번 되풀이한 게임, finitely repeated game, repeated game, stage game]
kind: theorem
field: game-theory
msc: ["91A20"]
level: undergrad
summary: 전략형 게임 하나를 정해진 횟수만큼 되풀이하고, 앞에서 골라진 프로필을 모두 알고 다시 고르는 게임을 정의한다. 전략은 지금까지의 이력마다 고를 것을 정하는 함수이고 이득은 단계마다의 이득의 합이다. 한 번 벗어나기 원리를 증명하고, 단계 게임의 순수 내시 균형이 하나뿐이면 부분게임 완전 균형도 그것을 늘 고르는 것 하나뿐이지만 둘 이상이면 다른 일이 생길 수 있음을 보인다.
requires: [string-of-symbols, strategic-form-game, pure-nash-equilibrium, strategic-form-examples, extensive-form-game, subgame-perfect-equilibrium, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums]
proof: full
sources:
  - ref: knight-game-theory-course
    loc: "Chapter 9 - Finitely Repeated Games, Content/Chapter_09_Finitely_Repeated_Games.md:25–97, 100–148; Homework 3, Homework/Homework_3.md:35–54, Homework/Solution_3.md:146–197"
    checked: original
    note: "정의는 줄 29–41 과 58–64 에 있다. 출처의 정리(줄 74–80)는 'any sequence of stage Nash profiles gives the outcome of a subgame perfect Nash equilibrium' 이고 (3)이 이것이다. 출처의 증명(줄 85–97)은 역진 귀납의 윤곽이고, 이 항목은 (2)를 먼저 증명해 거기에서 얻는다. 단계 게임의 순수 내시 균형이 둘인 2 × 3 표를 두 번 되풀이하며 첫 단계에 단계 게임의 내시 균형이 아닌 프로필을 고르는 예가 줄 125–148 에 있고, (5)는 다른 표로 만든 같은 종류의 예이다. 마지막 단계에서는 늘 단계 게임의 내시 균형을 고른다는 말이 줄 127 에 있고 (4)의 (i)이 이것이다. 두 번 되풀이하는 죄수의 딜레마는 줄 43–70 에 있다. Homework 3 의 4번은 세 단계 게임을 두 번 되풀이할 때, 단계 게임의 내시 균형을 늘어놓은 것이 아닌 부분게임 완전 균형을 찾는 문제이고 (5)와 같은 종류이다. 그 풀이는 첫째 표의 단계 게임에 순수 내시 균형이 하나뿐이므로 'No other strategy is subgame perfect' 라고 적으며, (4)의 (ii)가 이것이다."
  - ref: knight-game-theory-class-site
    loc: "Repeated games: worked solutions, Question 3 (a), (b), src/solutions/repeated-games.md:170–200"
    checked: original
    note: "죄수의 딜레마를 정해진 횟수만큼 되풀이할 때 매 단계에 배신하는 것이 하나뿐인 부분게임 완전 균형이라는 것을 마지막 단계부터 거슬러 보인다. (4)의 (iii)에 해당하고 증명의 방향도 같다."
  - ref: bonanno-game-theory
    loc: "2.4절 Relationship between backward induction and other solutions, pp.77–80"
    checked: original
    note: "들어올지 말지를 고르는 게임을 도시마다 차례로 되풀이하는 Selten 의 'Chain-Store' 게임을 뒤에서부터 풀어, 어느 도시에서나 한 번뿐인 게임의 답이 되풀이된다는 것을 얻는다. (4)의 (ii)와 같은 현상이다. 이력마다 한 사람씩 고르고 도시마다 상대가 바뀐다는 점이 이 항목의 되풀이와 다르다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[strategic-form-game|전략형 게임]] 하나를 그 항목의 기호로 쓴다. 사람의 집합은 $I = \{1, \dots, N\}$, 사람 $i$의 전략의 집합은 $S_i$, 전략 프로필의 집합은 $S$, 이득 함수는 $u_i : S \to \mathbb{R}$이고, $s_{-i}$와 $(a, t)$도 그 항목의 것이다. 이 게임을 **단계 게임**(stage game)이라 한다. $S_i$는 무한집합이어도 된다. 순수 내시 균형은 [[pure-nash-equilibrium|최적 대응과 순수 내시 균형]]의 것이다. $S$ 위의 기호열 전체의 집합 $S^*$, 길이 $\operatorname{len}$, 빈 기호열 $\varepsilon$, 이어 붙이기, 앞부분, $t|_k$는 [[string-of-symbols|기호열]]의 것이다. $h \in S^*$, $q \in S$일 때 $h \frown \langle q \rangle$를 $hq$로 줄여 쓴다.

**이력과 전략.** $T$가 자연수라 하고
$$
\mathcal{H}_T = \{h \in S^* : \operatorname{len}(h) < T\}
$$
로 두자. $\mathcal{H}_T$의 원소를 이 되풀이의 **이력**이라 한다. $h(1), h(2), \dots$는 앞 단계들에서 골라진 프로필이고, 길이가 $k$인 이력 다음에는 $k + 1$번째 단계가 온다. 함수 $\sigma : \mathcal{H}_T \to S_i$를 사람 $i$의 **되풀이 전략**이라 하고, 그 전체의 집합을 $\mathcal{S}_i$로 쓴다. $\mathcal{S} = \operatorname{Seq}(\mathcal{S}_1, \dots, \mathcal{S}_N)$이라 하자. $f \in \mathcal{S}$이고 $h \in \mathcal{H}_T$일 때, $i$에서의 값이 $f(i)(h)$인 $S$의 원소를 $\hat{f}(h)$로 쓴다. 이것은 이력 $h$ 다음의 단계에서 모두가 $f$대로 고르는 프로필이다.

**이어 간 열과 이득.** $f \in \mathcal{S}$이고 $h \in S^*$, $\operatorname{len}(h) \le T$라 하자. (1)에 의해 길이가 $T - \operatorname{len}(h)$이고 $1 \le n \le T - \operatorname{len}(h)$인 모든 정수 $n$에서
$$
t(n) = \hat{f}(h \frown t|_{n-1})
$$
인 $t \in S^*$가 정확히 하나 있다. 이것을 **$h$에서 $f$대로 이어 간 열**이라 하고 $\operatorname{play}(f, h)$로 쓴다. $t = \operatorname{play}(f, h)$일 때
$$
W_i(f, h) = \sum_{n=1}^{T - \operatorname{len}(h)} u_i(t(n))
$$
으로 두자([[finite-sum-of-reals|유한 합]]. $\operatorname{len}(h) = T$이면 빈 합 $0$이다). $\mathcal{S}_1, \dots, \mathcal{S}_N$과 이득 $W_i(\cdot, \varepsilon)$의 전략형 게임을 단계 게임을 **$T$번 되풀이한 게임**($T$-fold repeated game)이라 한다.

**부분게임 완전 균형.** $f \in \mathcal{S}$가 $T$번 되풀이한 게임의 **부분게임 완전 균형**인 것은 정확히 모든 $h \in \mathcal{H}_T$, $i \in I$, $\sigma \in \mathcal{S}_i$에서
$$
W_i((\sigma, f_{-i}), h) \le W_i(f, h)
$$
일 때이다. $h = \varepsilon$에서의 조건은 $f$가 $T$번 되풀이한 게임의 순수 내시 균형이라는 것이다. $N \ge 2$이면 단계마다 여러 사람이 동시에 고르므로, 이 게임의 자료는 이력마다 고르는 사람을 하나로 정하는 [[extensive-form-game|전개형 게임]]의 자료가 아니다. 그래서 이 정의를 [[subgame-perfect-equilibrium|전개형 게임의 부분게임 완전 균형]]과 따로 둔다.

다음이 성립한다. $f \in \mathcal{S}$이다.

1. (이어 간 열)
   - (i) $\operatorname{len}(h) \le T$인 $h \in S^*$마다 위의 조건을 만족하는 $t$가 정확히 하나 있다. $h \in \mathcal{H}_T$이면 $q = \hat{f}(h)$라 할 때 $\operatorname{play}(f, h) = \langle q \rangle \frown \operatorname{play}(f, hq)$이고
     $$
     \begin{aligned}
     &W_i(f, h) \\
     &\quad = u_i(q) + W_i(f, hq)
     \end{aligned}
     $$
     이다.
   - (ii) $\operatorname{len}(h) \le T$이고 $r \in \mathcal{S}$이며, $h$를 앞부분으로 갖는 모든 $g \in \mathcal{H}_T$에서 $\hat{f}(g) = \hat{r}(g)$이면 $\operatorname{play}(f, h) = \operatorname{play}(r, h)$이다.
   - (iii) $f$를 $\hat{f}$로 보내는 함수는 $\mathcal{S}$에서 함수 $\mathcal{H}_T \to S$ 전체의 집합으로의 전단사이다. $\sigma \in \mathcal{S}_i$이고 $r = (\sigma, f_{-i})$이면 $\hat{r}(h) = (\sigma(h), \hat{f}(h)_{-i})$이다.
2. (한 번 벗어나기 원리) $f$가 부분게임 완전 균형인 것은 정확히 모든 $h \in \mathcal{H}_T$, $i \in I$, $a \in S_i$에서, $p = (a, \hat{f}(h)_{-i})$라 할 때
   $$
   u_i(p) + W_i(f, hp) \le W_i(f, h)
   $$
   일 때이다.
3. (단계 게임의 순수 내시 균형 늘어놓기) $e_1, \dots, e_T \in S$가 단계 게임의 순수 내시 균형이고, 모든 $h \in \mathcal{H}_T$에서 $\hat{f}(h) = e_{\operatorname{len}(h) + 1}$이면 $f$는 부분게임 완전 균형이다. $e_1, \dots, e_T$ 가운데 같은 것이 있어도 된다.
4. (마지막 단계와 하나뿐인 경우)
   - (i) $f$가 부분게임 완전 균형이면, 길이가 $T - 1$인 모든 이력 $h$에서 $\hat{f}(h)$는 단계 게임의 순수 내시 균형이다. 따라서 단계 게임에 순수 내시 균형이 없으면 $T$번 되풀이한 게임에 부분게임 완전 균형이 없다.
   - (ii) 단계 게임의 순수 내시 균형이 $e$ 하나뿐이면, $T$번 되풀이한 게임의 부분게임 완전 균형은 모든 $h \in \mathcal{H}_T$에서 $\hat{f}(h) = e$인 $f$ 하나뿐이다.
   - (iii) 단계 게임이 $\alpha < \beta < \gamma < \delta$로 만든 [[strategic-form-examples|전략형 게임의 예]]의 (1)의 죄수의 딜레마 꼴이면, 하나뿐인 부분게임 완전 균형은 늘 $(2, 2)$를 고르는 것이고 두 사람의 이득은 $T\beta$이다. 모든 단계에서 $(1, 1)$을 고를 때의 이득은 $T\gamma > T\beta$이다.
5. (순수 내시 균형이 둘인 단계 게임) 단계 게임이 행렬
   $$
   \begin{aligned}
   A &= \begin{pmatrix} 4 & 0 & 0 \\ 5 & 3 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \\
   B &= \begin{pmatrix} 4 & 5 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 1 \end{pmatrix}
   \end{aligned}
   $$
   로 적은 게임이고 $T = 2$라 하자. 단계 게임의 순수 내시 균형은 정확히 $(2, 2)$와 $(3, 3)$이다. $\hat{f}(\varepsilon) = (1, 1)$, $\hat{f}(\langle (1, 1) \rangle) = (2, 2)$이고 그 밖의 모든 $q \in S$에서 $\hat{f}(\langle q \rangle) = (3, 3)$인 $f$는 부분게임 완전 균형이다. 첫 단계에서 골라지는 $(1, 1)$은 단계 게임의 순수 내시 균형이 아니고, 두 사람의 이득은 $7$이다.
:::

:::english
We write one strategic form game in the notation of that entry. The set of players is $I = \{1, \dots, N\}$, the strategies of player $i$ form the set $S_i$, the strategy profiles form the set $S$, the payoff functions are $u_i : S \to \mathbb{R}$, and $s_{-i}$ and $(a, t)$ are as in that entry. We call this game the **stage game**. The sets $S_i$ may be infinite. Pure Nash equilibria are as in the entry on best responses and pure Nash equilibria. The set $S^*$ of all strings over $S$, the length $\operatorname{len}$, the empty string $\varepsilon$, concatenation, prefixes, and $t|_k$ are as in the entry on strings. For $h \in S^*$ and $q \in S$ we abbreviate $h \frown \langle q \rangle$ to $hq$.

**Histories and strategies.** Let $T$ be a natural number and let
$$
\mathcal{H}_T = \{h \in S^* : \operatorname{len}(h) < T\} .
$$
The elements of $\mathcal{H}_T$ are the **histories** of this repetition. The values $h(1), h(2), \dots$ are the profiles chosen in the earlier stages, and a history of length $k$ is followed by stage $k + 1$. A function $\sigma : \mathcal{H}_T \to S_i$ is called a **repeated game strategy** of player $i$, and the set of all of them is denoted by $\mathcal{S}_i$. Let $\mathcal{S} = \operatorname{Seq}(\mathcal{S}_1, \dots, \mathcal{S}_N)$. For $f \in \mathcal{S}$ and $h \in \mathcal{H}_T$ we write $\hat{f}(h)$ for the element of $S$ whose value at $i$ is $f(i)(h)$. It is the profile chosen in the stage after the history $h$ when everyone follows $f$.

**Continuations and payoffs.** Let $f \in \mathcal{S}$ and let $h \in S^*$ with $\operatorname{len}(h) \le T$. By (1) there is exactly one $t \in S^*$ of length $T - \operatorname{len}(h)$ such that for every integer $n$ with $1 \le n \le T - \operatorname{len}(h)$
$$
t(n) = \hat{f}(h \frown t|_{n-1}) .
$$
We call it the **continuation of $h$ along $f$** and denote it by $\operatorname{play}(f, h)$. With $t = \operatorname{play}(f, h)$ we put
$$
W_i(f, h) = \sum_{n=1}^{T - \operatorname{len}(h)} u_i(t(n))
$$
(a finite sum; it is the empty sum $0$ if $\operatorname{len}(h) = T$). The strategic form game with the sets $\mathcal{S}_1, \dots, \mathcal{S}_N$ and the payoffs $W_i(\cdot, \varepsilon)$ is called the **$T$-fold repeated game** of the stage game.

**Subgame perfect equilibria.** A profile $f \in \mathcal{S}$ is a **subgame perfect equilibrium** of the $T$-fold repeated game exactly when for all $h \in \mathcal{H}_T$, $i \in I$, and $\sigma \in \mathcal{S}_i$
$$
W_i((\sigma, f_{-i}), h) \le W_i(f, h) .
$$
The condition at $h = \varepsilon$ says that $f$ is a pure Nash equilibrium of the $T$-fold repeated game. If $N \ge 2$, several players choose simultaneously in each stage, so the data of this game are not the data of an extensive form game, in which each history has a single player who chooses. This is why this definition is kept separate from that of subgame perfect equilibria of extensive form games.

The following hold. Here $f \in \mathcal{S}$.

1. (Continuations)
   - (i) For every $h \in S^*$ with $\operatorname{len}(h) \le T$ there is exactly one $t$ satisfying the condition above. If $h \in \mathcal{H}_T$ and $q = \hat{f}(h)$, then $\operatorname{play}(f, h) = \langle q \rangle \frown \operatorname{play}(f, hq)$ and
     $$
     \begin{aligned}
     &W_i(f, h) \\
     &\quad = u_i(q) + W_i(f, hq) .
     \end{aligned}
     $$
   - (ii) Let $\operatorname{len}(h) \le T$ and $r \in \mathcal{S}$. If $\hat{f}(g) = \hat{r}(g)$ for every $g \in \mathcal{H}_T$ having $h$ as a prefix, then $\operatorname{play}(f, h) = \operatorname{play}(r, h)$.
   - (iii) The function sending $f$ to $\hat{f}$ is a bijection from $\mathcal{S}$ to the set of all functions $\mathcal{H}_T \to S$. If $\sigma \in \mathcal{S}_i$ and $r = (\sigma, f_{-i})$, then $\hat{r}(h) = (\sigma(h), \hat{f}(h)_{-i})$.
2. (One-shot deviation principle) The profile $f$ is a subgame perfect equilibrium exactly when for all $h \in \mathcal{H}_T$, $i \in I$, and $a \in S_i$, with $p = (a, \hat{f}(h)_{-i})$,
   $$
   u_i(p) + W_i(f, hp) \le W_i(f, h) .
   $$
3. (Lining up pure Nash equilibria of the stage game) If $e_1, \dots, e_T \in S$ are pure Nash equilibria of the stage game and $\hat{f}(h) = e_{\operatorname{len}(h) + 1}$ for every $h \in \mathcal{H}_T$, then $f$ is a subgame perfect equilibrium. Some of $e_1, \dots, e_T$ may be equal.
4. (The last stage and the case of a single equilibrium)
   - (i) If $f$ is a subgame perfect equilibrium, then $\hat{f}(h)$ is a pure Nash equilibrium of the stage game for every history $h$ of length $T - 1$. Hence, if the stage game has no pure Nash equilibrium, then the $T$-fold repeated game has no subgame perfect equilibrium.
   - (ii) If $e$ is the only pure Nash equilibrium of the stage game, then the only subgame perfect equilibrium of the $T$-fold repeated game is the $f$ with $\hat{f}(h) = e$ for every $h \in \mathcal{H}_T$.
   - (iii) If the stage game has the prisoner's dilemma form of (1) of the entry on examples of strategic form games, built from $\alpha < \beta < \gamma < \delta$, then the only subgame perfect equilibrium always chooses $(2, 2)$, and the payoff of both players is $T\beta$. When $(1, 1)$ is chosen in every stage the payoff is $T\gamma > T\beta$.
5. (A stage game with two pure Nash equilibria) Let the stage game be given by the matrices
   $$
   \begin{aligned}
   A &= \begin{pmatrix} 4 & 0 & 0 \\ 5 & 3 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \\
   B &= \begin{pmatrix} 4 & 5 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 1 \end{pmatrix}
   \end{aligned}
   $$
   and let $T = 2$. The pure Nash equilibria of the stage game are exactly $(2, 2)$ and $(3, 3)$. The $f$ with $\hat{f}(\varepsilon) = (1, 1)$, $\hat{f}(\langle (1, 1) \rangle) = (2, 2)$, and $\hat{f}(\langle q \rangle) = (3, 3)$ for every other $q \in S$ is a subgame perfect equilibrium. The profile $(1, 1)$ chosen in the first stage is not a pure Nash equilibrium of the stage game, and the payoff of both players is $7$.
:::

## 직관

같은 표를 여러 번 고르는 상황입니다. 단계마다 모두가 동시에 고르고, 그 결과를 모두가 본 뒤에 다음 단계로 갑니다. 그래서 되풀이 전략은 "몇 번째에 무엇을 고른다"만이 아니라 "지금까지 이런 일이 있었으면 무엇을 고른다"를 모두 적은 것입니다. $T = 2$이고 두 사람이 저마다 전략 둘을 가진 단계 게임이면 이력은 $1 + 4 = 5$개이고 되풀이 전략은 $2^5 = 32$개입니다.

부분게임 완전 균형은 어느 이력에서 다시 보아도 혼자 바꾸어 남은 이득의 합을 늘릴 수 없다는 조건입니다. 전개형 게임에서처럼 한 단계에서만 바꾸고 그 뒤로는 원래대로 하는 경우만 살피면 충분합니다.

한 단계에서 바꾸면 두 가지가 달라집니다. 지금 단계의 이득 $u_i(p)$가 달라지고, 이력이 달라지므로 뒤의 이득 $W_i(f, hp)$도 달라질 수 있습니다. (3)처럼 이력을 보지 않고 고르면 둘째 것은 달라지지 않으므로 지금 단계만 따지면 됩니다. (4)의 (ii)는 순수 내시 균형이 하나뿐이면 늘 이런 꼴일 수밖에 없다는 말입니다. 마지막 단계에는 뒤가 없으므로 $e$가 골라지고, 그러면 그 앞 단계에서도 무엇을 고르든 뒤가 같으므로 또 $e$가 골라집니다.

(5)에서는 뒤가 달라질 수 있습니다. 마지막 단계의 순수 내시 균형이 이득 $3$인 것과 $1$인 것 둘이므로, 첫 단계에 무엇이 골라졌는지에 따라 둘 가운데 하나를 고르게 적어 둘 수 있습니다. 첫 단계에서 벗어나 $4$ 대신 $5$를 얻으면 뒤에서 $3$ 대신 $1$을 얻습니다.

## 증명

:::idea
이득의 합에서 첫 항을 떼는 (1)의 (i)이 모든 것의 바탕이다. (2)와 (4)의 (ii)는 남은 단계의 수 $T - \operatorname{len}(h)$에 대한 귀납이다.
:::

:::hint
(2)에서 사람 $i$가 전략을 $\sigma$로 바꾼 프로필을 $r$이라 하고, $W_i(r, h) = u_i(\hat{r}(h)) + W_i(r, h\hat{r}(h))$에서 둘째 항을 먼저 어림해 보세요.
:::

:::hint
(4)의 (ii)에서 $h$보다 긴 이력마다 $\hat{f}$의 값이 $e$라고 하면, $W_i(f, hq)$는 $q$에 따라 달라집니까?
:::

:::proof
**(1)** (iii) $\hat{f}(h)(i) = f(i)(h)$이므로 함수 $F : \mathcal{H}_T \to S$마다 $f(i)(h) = F(h)(i)$인 $f$가 정확히 하나 있다. $r = (\sigma, f_{-i})$이면 $\hat{r}(h)$의 $i$에서의 값은 $\sigma(h)$이고 $j \ne i$에서의 값은 $f(j)(h)$이다.

(i) $\operatorname{len}(h) \le T$이고 $m = T - \operatorname{len}(h)$라 하자. $1 \le n \le m$이면 $h \frown t|_{n-1}$의 길이는 $\operatorname{len}(h) + n - 1 < T$이므로 조건의 오른쪽이 정해진다. $0 \le k \le m$인 정수 $k$에 대하여, 길이가 $k$이고 $1 \le n \le k$에서 $t(n) = \hat{f}(h \frown t|_{n-1})$인 $t$가 정확히 하나 있음을 $k$에 대한 귀납법으로 보이자. $k = 0$이면 $\varepsilon$뿐이다. $k < m$에서 성립하고 그 기호열이 $t'$이라 하자. 길이가 $k + 1$인 $t$가 조건을 만족하면 $t|_k$도 만족하므로 $t|_k = t'$이고 $t(k+1) = \hat{f}(h \frown t')$이다. 거꾸로 이렇게 정한 $t$는 조건을 만족한다. $k = m$일 때가 첫 주장이다.

$h \in \mathcal{H}_T$, $q = \hat{f}(h)$, $t' = \operatorname{play}(f, hq)$이고 $t = \langle q \rangle \frown t'$이라 하자. $t$의 길이는 $1 + (T - \operatorname{len}(h) - 1)$이다. $t(1) = q = \hat{f}(h \frown t|_0)$이고, $n \ge 2$이면 $t(n) = t'(n - 1) = \hat{f}(hq \frown t'|_{n-2})$이며 $hq \frown t'|_{n-2} = h \frown t|_{n-1}$이다. 따라서 $t = \operatorname{play}(f, h)$이다. 합에서 첫 항을 떼고 첨자를 옮기면([[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (1), (2)) $W_i$의 등식을 얻는다.

(ii) $t = \operatorname{play}(f, h)$이면 $h \frown t|_{n-1}$은 $h$를 앞부분으로 가지므로 $t(n) = \hat{r}(h \frown t|_{n-1})$이다. (i)의 유일성에 의해 $t = \operatorname{play}(r, h)$이다.

**(2)** $f$가 부분게임 완전 균형이고 $h$, $i$, $a$, $p$가 진술과 같다고 하자. $\sigma(h) = a$이고 $g \ne h$에서 $\sigma(g) = f(i)(g)$인 $\sigma \in \mathcal{S}_i$를 잡고 $r = (\sigma, f_{-i})$라 하자. $\hat{r}(h) = p$이고, $hp$를 앞부분으로 갖는 이력은 $h$보다 길므로 거기서 $\hat{r}$과 $\hat{f}$의 값이 같다. (1)에 의해 $W_i(r, h) = u_i(p) + W_i(r, hp) = u_i(p) + W_i(f, hp)$이고, 이것은 $W_i(f, h)$ 이하이다.

거꾸로 적힌 부등식이 모두 성립한다고 하자. $i \in I$, $\sigma \in \mathcal{S}_i$를 잡고 $r = (\sigma, f_{-i})$라 하자. $\operatorname{len}(h) \le T$인 모든 $h \in S^*$에서 $W_i(r, h) \le W_i(f, h)$임을 $T - \operatorname{len}(h)$에 대한 귀납법으로 보이자. $\operatorname{len}(h) = T$이면 양변이 $0$이다. $h \in \mathcal{H}_T$이고 길이가 $\operatorname{len}(h) + 1$인 기호열에서 성립한다고 하자. $p = \hat{r}(h)$라 하면 (1)의 (iii)에 의해 $p = (\sigma(h), \hat{f}(h)_{-i})$이고
$$
\begin{aligned}
W_i(r, h) &= u_i(p) + W_i(r, hp) \\
&\le u_i(p) + W_i(f, hp) \\
&\le W_i(f, h)
\end{aligned}
$$
이다. $i$와 $\sigma$는 임의이므로 $f$는 부분게임 완전 균형이다.

**(3)** $\operatorname{len}(h) \le T$이면 $\operatorname{play}(f, h)$의 $n$번째 값은 $e_{\operatorname{len}(h) + n}$이므로, $W_i(f, h)$는 $h$의 길이만으로 정해진다. $h \in \mathcal{H}_T$, $a \in S_i$이고 $e = e_{\operatorname{len}(h) + 1}$, $p = (a, e_{-i})$라 하자. $hp$와 $he$는 길이가 같으므로 $W_i(f, hp) = W_i(f, he)$이고, $e$가 단계 게임의 순수 내시 균형이므로 $u_i(p) \le u_i(e)$이다. 따라서
$$
\begin{aligned}
&u_i(p) + W_i(f, hp) \\
&\quad \le u_i(e) + W_i(f, he) \\
&\quad = W_i(f, h)
\end{aligned}
$$
이고, (2)에 의해 $f$는 부분게임 완전 균형이다.

**(4)** (i) $\operatorname{len}(h) = T - 1$이면 모든 $q \in S$에서 $W_i(f, hq) = 0$이다. (2)의 부등식은 모든 $i$와 $a \in S_i$에서 $u_i(a, \hat{f}(h)_{-i}) \le u_i(\hat{f}(h))$라는 것이므로 $\hat{f}(h)$는 순수 내시 균형이다. $S \ne \emptyset$이므로([[strategic-form-game|전략형 게임]]의 (2)) 길이가 $T - 1$인 이력이 있고, 둘째 문장이 나온다.

(ii) 그런 $f$는 (1)의 (iii)에 의해 정확히 하나 있고, (3)에 의해 부분게임 완전 균형이다. 거꾸로 $f$가 부분게임 완전 균형이라 하고, 모든 $h \in \mathcal{H}_T$에서 $\hat{f}(h) = e$임을 $T - \operatorname{len}(h)$에 대한 강한 귀납법으로 보이자. $h$보다 긴 모든 이력에서 $\hat{f}$의 값이 $e$라 하자. $m = T - \operatorname{len}(h) - 1$이라 하면 모든 $q \in S$에서 $\operatorname{play}(f, hq)$는 길이가 $m$이고 값이 모두 $e$이므로 $W_i(f, hq) = m\,u_i(e)$이다([[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (2)). 그래서 (2)의 부등식의 양변에서 같은 수 $m\,u_i(e)$를 빼면 모든 $i$와 $a \in S_i$에서 $u_i(a, \hat{f}(h)_{-i}) \le u_i(\hat{f}(h))$이다. 곧 $\hat{f}(h)$는 단계 게임의 순수 내시 균형이므로 $e$이다.

(iii) 전략형 게임의 예의 (1)의 (i)에 의해 순수 내시 균형은 $(2, 2)$ 하나뿐이고 그 이득은 두 사람 모두 $\beta$이다. (ii)를 쓴다. $(1, 1)$의 이득은 두 사람 모두 $\gamma$이고 $T > 0$, $\gamma > \beta$이다.

**(5)** $B$는 $A$의 행과 열을 바꾼 것이다. 열마다 $A$에서 가장 큰 성분은 $5$, $3$, $1$이고 행 $2$, $2$, $3$에만 있으며, 행마다 $B$에서 가장 큰 성분은 $5$, $3$, $1$이고 열 $2$, $2$, $3$에만 있다. 두 조건을 모두 만족하는 자리는 $(2, 2)$와 $(3, 3)$뿐이므로 이 둘이 순수 내시 균형 전체이다([[pure-nash-equilibrium|최적 대응과 순수 내시 균형]]의 (1)의 (i), (2)).

(2)의 부등식을 확인하자. $h = \langle q \rangle$이면 $W_i(f, hp) = 0$이고 $\hat{f}(h)$가 순수 내시 균형이므로 성립한다. $h = \varepsilon$이면 두 사람 모두 $W_i(f, \varepsilon) = 4 + 3 = 7$이다. 사람 $1$이 $a$를 고르고 사람 $2$가 $1$을 고를 때, $a = 2$이면 $5 + 1 = 6$, $a = 3$이면 $0 + 1 = 1$이고 $a = 1$이면 $7$이다. 사람 $2$가 바꿀 때도 같다. 모두 $7$ 이하이므로 $f$는 부분게임 완전 균형이다.
:::

## 예시와 반례

:::example[한 번만 되풀이한 게임]
$T = 1$이면 이력은 $\varepsilon$ 하나이고 $W_i(f, \varepsilon) = u_i(\hat{f}(\varepsilon))$입니다. 그래서 한 번 되풀이한 게임은 단계 게임에서 전략의 이름을 바꾼 게임이고, $f$가 부분게임 완전 균형인 것은 정확히 $\hat{f}(\varepsilon)$이 단계 게임의 순수 내시 균형일 때입니다.
:::

:::example[한 사람이 되풀이하는 게임]
$N = 1$이고 $u_1$이 가장 큰 값 $v$를 가지면 단계 게임의 순수 내시 균형은 $v$를 주는 전략 전부입니다. 이때 $f$가 부분게임 완전 균형인 것은 정확히 모든 이력에서 $v$를 주는 전략을 고를 때입니다. 그러면 남은 이득이 얻을 수 있는 가장 큰 값이고, 어느 이력에서라도 $v$보다 작은 이득을 주는 전략을 고르면 그 이력에서 바꾸어 이득의 합을 늘릴 수 있기 때문입니다. $v$를 주는 전략이 둘 이상이면 이력마다 다른 것을 골라도 됩니다.
:::

:::counterexample[순수 내시 균형이지만 부분게임 완전 균형이 아닌 되풀이 전략]
죄수의 딜레마 꼴을 두 번 되풀이하는데, 이력 $\langle (1, 1) \rangle$에서만 두 사람 모두 $1$을 고르고 나머지 이력에서는 모두 $2$를 고르는 $f$를 생각합시다. $f$대로 하면 $(2, 2)$, $(2, 2)$가 골라져 이득이 $2\beta$입니다. 한 사람만 바꾸어서는 첫 단계의 프로필이 $(1, 1)$이 되지 않으므로 상대는 두 단계 모두 $2$를 고르고, 바꾼 사람의 이득은 단계마다 $\beta$ 이하입니다. 그래서 $f$는 순수 내시 균형입니다. 그러나 이력 $\langle (1, 1) \rangle$에서 한 사람이 $2$로 바꾸면 남은 이득이 $\gamma$에서 $\delta$로 늘므로 부분게임 완전 균형이 아닙니다. 단계 게임의 순수 내시 균형이 하나뿐이어도 되풀이한 게임의 순수 내시 균형은 하나뿐이 아닐 수 있습니다.
:::

:::counterexample[벌의 크기가 모자란 경우]
(5)의 표에서 $(3, 3)$의 이득 $1$을 $\frac{5}{2}$로 바꾸어도 단계 게임의 순수 내시 균형은 $(2, 2)$와 $(3, 3)$입니다. 그러나 같은 $f$는 부분게임 완전 균형이 아닙니다. 첫 단계에서 사람 $1$이 $2$로 바꾸면 이득이 $5 + \frac{5}{2} = \frac{15}{2}$가 되어 $7$보다 큽니다.
:::

## 확인 질문

:::check[(4)의 (ii)에서 부분게임 완전 균형을 순수 내시 균형으로 바꾸어도 됩니까?]
안 됩니다. 반례의 $f$가 단계 게임의 순수 내시 균형이 하나뿐인 게임을 되풀이한 것의 순수 내시 균형이면서 늘 $e$를 고르는 것과 다릅니다. $f$대로 할 때 이르지 않는 이력에서 다르게 고르기 때문입니다.
:::

:::check[(5)의 단계 게임을 두 번 되풀이할 때, 둘째 단계에서 $(1, 1)$을 고르게 하는 부분게임 완전 균형이 있습니까?]
없습니다. 둘째 단계 앞의 이력은 길이가 $1 = T - 1$이므로 (4)의 (i)에 의해 거기서 골라지는 프로필은 단계 게임의 순수 내시 균형, 곧 $(2, 2)$나 $(3, 3)$입니다.
:::
