---
title: 할인하는 되풀이 게임
title_en: Discounted Repeated Games
aliases: [할인하는 되풀이 게임, 무한히 되풀이하는 게임, 무한 반복 게임, 할인된 반복 게임, 할인 인자, 할인율, 되풀이 게임의 한 번 벗어나기 원리, discounted repeated game, infinitely repeated game, discount factor]
kind: theorem
field: game-theory
msc: ["91A20"]
level: undergrad
summary: 이득이 유계인 전략형 게임을 끝없이 되풀이하면서 뒤 단계의 이득일수록 작은 무게를 주어 더하는 게임을 정의한다. 이어 가며 골라지는 프로필의 열은 재귀로 하나로 정해지고, 이득은 절대수렴하는 급수의 합이다. 첫 단계와 그 뒤로 나누는 등식, 한 단계에서만 바꾸는 경우를 살피면 충분하다는 한 번 벗어나기 원리, 단계 게임의 순수 내시 균형을 늘어놓은 것이 부분게임 완전 균형이라는 것을 증명한다.
requires: [string-of-symbols, strategic-form-game, pure-nash-equilibrium, finitely-repeated-game, extensive-form-game, recursion-theorem, sum-of-a-series, maximum-of-finite-set, geometric-sequence-limit, limits-preserve-inequalities]
proof: full
sources:
  - ref: knight-game-theory-course
    loc: "Chapter 10 - Infinitely Repeated Games, Content/Chapter_10_Infinetely_Repeated_Games.md:25–60, 101–119; Homework 3, Homework/Homework_3.md:56–63, Homework/Solution_3.md:200–235"
    checked: original
    note: "출처는 줄 46 에서 'discounting factor' 를 δ 로 도입하고 줄 52 에서 이득을 급수로 적는다. 이 항목의 θ 가 그 δ 이다(죄수의 딜레마 꼴의 δ 와 겹치지 않게 글자를 바꿨다). 급수에 1 − δ 를 곱한 것을 출처는 줄 107–117 에서 'average payoffs' 라 부르고, 이 항목은 처음부터 곱한 것을 이득으로 삼는다. 줄 48 은 δ 를 나중의 이득을 받을 확률이 시간이 갈수록 줄어드는 것으로 읽고, 줄 109 는 되풀이가 끝나지 않을 확률로 읽는다. (4)의 한 번 벗어나기 원리의 증명은 이 항목이 썼다. Homework 3 의 5번 i 은 할인 인자가 1/3 일 때 늘 같은 전략을 쓰는 되풀이 전략들의 이득을 셈하는 문제이고, (2)의 둘째 문장이 이것을 다룬다."
  - ref: knight-game-theory-class-site
    loc: "Repeated games: worked solutions, Question 1 (a), Question 2 (a), Question 3 (c), src/solutions/repeated-games.md:16–20, 98–109, 202–212"
    checked: original
    note: "Question 2 (a)는 할인한 이득의 급수와, 거기에 1 − δ 를 곱한 'average utility' 를 정의한다. 뒤의 것이 이 항목의 이득이다. Question 1 (a)는 δ 를 되풀이가 이어질 확률로 읽어 단계의 수의 기댓값을 셈한다. Question 3 (c)는 끝없이 되풀이하는 게임에는 마지막 단계가 없어 뒤에서부터 푸는 논법을 시작할 수 없다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[strategic-form-game|전략형 게임]] 하나를 그 항목의 기호로 쓴다. 사람의 집합은 $I = \{1, \dots, N\}$, 사람 $i$의 전략의 집합은 $S_i$, 전략 프로필의 집합은 $S$, 이득 함수는 $u_i : S \to \mathbb{R}$이고, $s_{-i}$와 $(a, t)$도 그 항목의 것이다. 이 게임을 **단계 게임**이라 한다. 실수 $M \ge 0$이 있어 모든 $i \in I$와 $q \in S$에서 $|u_i(q)| \le M$이라 하고, 그런 $M$ 하나를 정한다. 단계 게임이 유한 게임이면 그런 $M$이 있다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)). $\theta$는 $0 < \theta < 1$인 실수이고, **할인 인자**(discount factor)라 한다. 순수 내시 균형은 [[pure-nash-equilibrium|최적 대응과 순수 내시 균형]]의 것이다. $S^*$, $\operatorname{len}$, 빈 기호열 $\varepsilon$, 이어 붙이기, 앞부분, $t|_k$는 [[string-of-symbols|기호열]]의 것이고, $h \in S^*$, $q \in S$일 때 $h \frown \langle q \rangle$를 $hq$로 줄여 쓴다.

**이력과 전략.** 이 항목에서 **이력**은 $S^*$의 모든 원소이다. 이력은 저마다 길이가 유한하다. 함수 $\sigma : S^* \to S_i$를 사람 $i$의 **되풀이 전략**이라 하고 그 전체의 집합을 $\mathcal{S}_i$로, $\operatorname{Seq}(\mathcal{S}_1, \dots, \mathcal{S}_N)$을 $\mathcal{S}$로 쓴다. $f \in \mathcal{S}$이고 $h \in S^*$일 때 $i$에서의 값이 $f(i)(h)$인 $S$의 원소를 $\hat{f}(h)$로 쓴다.

**이어 간 열과 이득.** $f \in \mathcal{S}$, $h \in S^*$라 하자. (1)에 의해, 모든 자연수 $n$에서
$$
t(n) = \hat{f}\bigl(h \frown \langle t(1), \dots, t(n-1) \rangle\bigr)
$$
인 함수 $t : \mathbb{N} \to S$가 정확히 하나 있다($n = 1$이면 오른쪽은 $\hat{f}(h)$이다). 이것을 **$h$에서 $f$대로 이어 간 열**이라 하고 $\operatorname{play}(f, h)$로 쓴다. $t = \operatorname{play}(f, h)$일 때
$$
V_i(f, h) = (1 - \theta) \sum_{n=1}^{\infty} \theta^{n-1} u_i(t(n))
$$
으로 둔다([[sum-of-a-series|급수의 합]]. 수렴한다는 것은 (2)에 있다). $\mathcal{S}_1, \dots, \mathcal{S}_N$과 이득 $V_i(\cdot, \varepsilon)$의 전략형 게임을 단계 게임을 **할인 인자 $\theta$로 되풀이한 게임**(discounted repeated game)이라 한다.

**부분게임 완전 균형.** $f \in \mathcal{S}$가 할인 인자 $\theta$로 되풀이한 게임의 **부분게임 완전 균형**인 것은 정확히 모든 $h \in S^*$, $i \in I$, $\sigma \in \mathcal{S}_i$에서
$$
V_i((\sigma, f_{-i}), h) \le V_i(f, h)
$$
일 때이다. $h = \varepsilon$에서의 조건은 $f$가 할인 인자 $\theta$로 되풀이한 게임의 순수 내시 균형이라는 것이다. 이력이 무한히 많고 끝 이력이 없으므로 이 게임의 자료는 [[extensive-form-game|전개형 게임]]의 자료가 아니고, 단계의 수가 정해져 있지 않으므로 [[finitely-repeated-game|유한 번 되풀이하는 게임]]도 아니다. 그래서 정의를 따로 둔다.

다음이 성립한다. $f \in \mathcal{S}$이다.

1. (이어 간 열)
   - (i) $h \in S^*$마다 위의 조건을 만족하는 $t$가 정확히 하나 있다. $q = \hat{f}(h)$라 하면 $\operatorname{play}(f, h)(1) = q$이고 모든 자연수 $n$에서
     $$
     \begin{aligned}
     &\operatorname{play}(f, h)(n + 1) \\
     &\quad = \operatorname{play}(f, hq)(n)
     \end{aligned}
     $$
     이다.
   - (ii) $r \in \mathcal{S}$이고, $h$를 앞부분으로 갖는 모든 이력 $g$에서 $\hat{f}(g) = \hat{r}(g)$이면 $\operatorname{play}(f, h) = \operatorname{play}(r, h)$이다.
   - (iii) $f$를 $\hat{f}$로 보내는 함수는 $\mathcal{S}$에서 함수 $S^* \to S$ 전체의 집합으로의 전단사이다. $\sigma \in \mathcal{S}_i$이고 $r = (\sigma, f_{-i})$이면 $\hat{r}(h) = (\sigma(h), \hat{f}(h)_{-i})$이다.
2. (이득의 크기) $V_i(f, h)$를 정하는 급수는 절대수렴하고 $|V_i(f, h)| \le M$이다. $t = \operatorname{play}(f, h)$이고 모든 $n$에서 $u_i(t(n)) = v$이면 $V_i(f, h) = v$이다.
3. (첫 단계와 그 뒤) $q = \hat{f}(h)$라 하면
   $$
   \begin{aligned}
   V_i(f, h) &= (1 - \theta)\,u_i(q) \\
   &\quad + \theta\,V_i(f, hq)
   \end{aligned}
   $$
   이다.
4. (한 번 벗어나기 원리) $f$가 부분게임 완전 균형인 것은 정확히 모든 $h \in S^*$, $i \in I$, $a \in S_i$에서, $p = (a, \hat{f}(h)_{-i})$라 할 때
   $$
   \begin{aligned}
   &(1 - \theta)\,u_i(p) + \theta\,V_i(f, hp) \\
   &\quad \le V_i(f, h)
   \end{aligned}
   $$
   일 때이다.
5. (단계 게임의 순수 내시 균형 늘어놓기) 자연수 $n$마다 단계 게임의 순수 내시 균형 $e_n$이 정해져 있고 모든 $h \in S^*$에서 $\hat{f}(h) = e_{\operatorname{len}(h) + 1}$이면 $f$는 부분게임 완전 균형이다. 특히 $e$가 단계 게임의 순수 내시 균형이면, 모든 $h$에서 $\hat{f}(h) = e$인 $f$는 부분게임 완전 균형이고 $V_i(f, h) = u_i(e)$이다.
:::

:::english
We write one strategic form game in the notation of that entry. The set of players is $I = \{1, \dots, N\}$, the strategies of player $i$ form the set $S_i$, the strategy profiles form the set $S$, the payoff functions are $u_i : S \to \mathbb{R}$, and $s_{-i}$ and $(a, t)$ are as in that entry. We call this game the **stage game**. Suppose there is a real number $M \ge 0$ with $|u_i(q)| \le M$ for all $i \in I$ and $q \in S$, and fix one such $M$. Such an $M$ exists if the stage game is a finite game. Let $\theta$ be a real number with $0 < \theta < 1$, called the **discount factor**. Pure Nash equilibria are as in the entry on best responses and pure Nash equilibria. The set $S^*$, the length $\operatorname{len}$, the empty string $\varepsilon$, concatenation, prefixes, and $t|_k$ are as in the entry on strings, and for $h \in S^*$ and $q \in S$ we abbreviate $h \frown \langle q \rangle$ to $hq$.

**Histories and strategies.** In this entry every element of $S^*$ is a **history**. Each history has finite length. A function $\sigma : S^* \to S_i$ is called a **repeated game strategy** of player $i$; the set of all of them is denoted by $\mathcal{S}_i$, and $\operatorname{Seq}(\mathcal{S}_1, \dots, \mathcal{S}_N)$ by $\mathcal{S}$. For $f \in \mathcal{S}$ and $h \in S^*$ we write $\hat{f}(h)$ for the element of $S$ whose value at $i$ is $f(i)(h)$.

**Continuations and payoffs.** Let $f \in \mathcal{S}$ and $h \in S^*$. By (1) there is exactly one function $t : \mathbb{N} \to S$ such that for every natural number $n$
$$
t(n) = \hat{f}\bigl(h \frown \langle t(1), \dots, t(n-1) \rangle\bigr)
$$
(for $n = 1$ the right-hand side is $\hat{f}(h)$). We call it the **continuation of $h$ along $f$** and denote it by $\operatorname{play}(f, h)$. With $t = \operatorname{play}(f, h)$ we put
$$
V_i(f, h) = (1 - \theta) \sum_{n=1}^{\infty} \theta^{n-1} u_i(t(n))
$$
(the sum of a series; its convergence is part of (2)). The strategic form game with the sets $\mathcal{S}_1, \dots, \mathcal{S}_N$ and the payoffs $V_i(\cdot, \varepsilon)$ is called the **discounted repeated game** of the stage game with discount factor $\theta$.

**Subgame perfect equilibria.** A profile $f \in \mathcal{S}$ is a **subgame perfect equilibrium** of the discounted repeated game with discount factor $\theta$ exactly when for all $h \in S^*$, $i \in I$, and $\sigma \in \mathcal{S}_i$
$$
V_i((\sigma, f_{-i}), h) \le V_i(f, h) .
$$
The condition at $h = \varepsilon$ says that $f$ is a pure Nash equilibrium of the discounted repeated game with discount factor $\theta$. There are infinitely many histories and no terminal histories, so the data of this game are not the data of an extensive form game, and since the number of stages is not fixed it is not a finitely repeated game either. This is why the definition is given separately.

The following hold. Here $f \in \mathcal{S}$.

1. (Continuations)
   - (i) For every $h \in S^*$ there is exactly one $t$ satisfying the condition above. With $q = \hat{f}(h)$ we have $\operatorname{play}(f, h)(1) = q$ and, for every natural number $n$,
     $$
     \begin{aligned}
     &\operatorname{play}(f, h)(n + 1) \\
     &\quad = \operatorname{play}(f, hq)(n) .
     \end{aligned}
     $$
   - (ii) Let $r \in \mathcal{S}$. If $\hat{f}(g) = \hat{r}(g)$ for every history $g$ having $h$ as a prefix, then $\operatorname{play}(f, h) = \operatorname{play}(r, h)$.
   - (iii) The function sending $f$ to $\hat{f}$ is a bijection from $\mathcal{S}$ to the set of all functions $S^* \to S$. If $\sigma \in \mathcal{S}_i$ and $r = (\sigma, f_{-i})$, then $\hat{r}(h) = (\sigma(h), \hat{f}(h)_{-i})$.
2. (Size of the payoffs) The series defining $V_i(f, h)$ converges absolutely and $|V_i(f, h)| \le M$. If $t = \operatorname{play}(f, h)$ and $u_i(t(n)) = v$ for every $n$, then $V_i(f, h) = v$.
3. (The first stage and the rest) With $q = \hat{f}(h)$ we have
   $$
   \begin{aligned}
   V_i(f, h) &= (1 - \theta)\,u_i(q) \\
   &\quad + \theta\,V_i(f, hq) .
   \end{aligned}
   $$
4. (One-shot deviation principle) The profile $f$ is a subgame perfect equilibrium exactly when for all $h \in S^*$, $i \in I$, and $a \in S_i$, with $p = (a, \hat{f}(h)_{-i})$,
   $$
   \begin{aligned}
   &(1 - \theta)\,u_i(p) + \theta\,V_i(f, hp) \\
   &\quad \le V_i(f, h) .
   \end{aligned}
   $$
5. (Lining up pure Nash equilibria of the stage game) If for each natural number $n$ a pure Nash equilibrium $e_n$ of the stage game is given and $\hat{f}(h) = e_{\operatorname{len}(h) + 1}$ for every $h \in S^*$, then $f$ is a subgame perfect equilibrium. In particular, if $e$ is a pure Nash equilibrium of the stage game, then the $f$ with $\hat{f}(h) = e$ for every $h$ is a subgame perfect equilibrium, and $V_i(f, h) = u_i(e)$.
:::

## 직관

끝없이 되풀이하면 이득을 그냥 더할 수 없습니다. 날마다 $1$을 얻는 것과 날마다 $2$를 얻는 것이 모두 발산하기 때문입니다. 그래서 $n$번째 단계의 이득에 $\theta^{n-1}$을 곱해 더합니다. 이득이 유계이면 등비급수에 눌려 늘 수렴합니다. 앞에 $1 - \theta$를 곱해 두면 무게 $(1 - \theta)\theta^{n-1}$의 합이 $1$이 되어, 이득이 단계마다의 이득의 가중평균이 됩니다. 단계마다 $v$를 얻으면 전체의 이득도 $v$입니다.

$\theta$가 $1$에 가까우면 뒤의 단계가 앞의 단계와 거의 같은 무게를 갖고, $0$에 가까우면 첫 단계가 대부분을 정합니다. (3)이 이것을 한 줄로 적은 것입니다. 지금 단계의 이득과 그 뒤의 이득을 $1 - \theta$ 대 $\theta$로 섞습니다.

전개형 게임과 유한 번 되풀이하는 게임에서는 한 번 벗어나기 원리를 끝에서부터의 귀납으로 증명했습니다. 여기에는 끝이 없어 그 귀납을 시작할 곳이 없습니다. 대신 할인이 그 일을 합니다. 두 전략이 이득에서 낼 수 있는 차이는 처음부터 $2M$ 이하이고, 한 단계 앞으로 당겨 볼 때마다 그 차이에 $\theta$가 곱해집니다. 이것을 되풀이하면 차이의 상한이 $0$으로 갑니다. 이득이 유계라는 가정과 $\theta < 1$이 쓰이는 곳이 여기입니다.

## 증명

:::idea
(1)은 "지금까지의 이력"을 값으로 갖는 함수를 재귀 정리로 만든다. (4)의 어려운 쪽은 전략을 바꾸어 늘어날 수 있는 이득이 모든 이력에서 한꺼번에 $2M\theta^K$ 이하라는 것을 $K$에 대한 귀납법으로 보인다.
:::

:::hint
(1)에서 $t$를 바로 재귀로 정하기는 어렵습니다. $t(n)$이 앞의 값 전부에 달려 있기 때문입니다. $n$에서의 값이 이력 $h \frown \langle t(1), \dots, t(n-1) \rangle$인 함수라면 어떨까요?
:::

:::hint
(4)에서 "모든 이력 $h$에서 $V_i(r, h) \le V_i(f, h) + 2M\theta^K$"를 가정하고, (3)으로 $V_i(r, h)$의 둘째 항에 이것을 써 보세요.
:::

:::proof
**(1)** (iii) $\hat{f}(h)(i) = f(i)(h)$이므로 함수 $F : S^* \to S$마다 $f(i)(h) = F(h)(i)$인 $f$가 정확히 하나 있다. $r = (\sigma, f_{-i})$이면 $\hat{r}(h)$의 $i$에서의 값은 $\sigma(h)$이고 $j \ne i$에서의 값은 $f(j)(h)$이다.

(i) [[recursion-theorem|재귀 정리]]에 의해 $g(1) = h$이고 모든 자연수 $n$에서 $g(n + 1) = g(n) \frown \langle \hat{f}(g(n)) \rangle$인 함수 $g : \mathbb{N} \to S^*$가 정확히 하나 있다. $t(n) = \hat{f}(g(n))$으로 두면 $n$에 대한 귀납법으로 $g(n) = h \frown \langle t(1), \dots, t(n-1) \rangle$이므로 $t$는 조건을 만족한다. 거꾸로 $t$가 조건을 만족하면 $h \frown \langle t(1), \dots, t(n-1) \rangle$을 $n$에서의 값으로 갖는 함수가 $g$의 두 등식을 만족하므로 $g$와 같고 $t(n) = \hat{f}(g(n))$이다. 따라서 $t$는 하나뿐이다.

$t = \operatorname{play}(f, h)$이고 $q = \hat{f}(h) = t(1)$이라 하자. $t'(n) = t(n + 1)$로 두면
$$
\begin{aligned}
&t'(n) = \hat{f}\bigl(h \frown \langle t(1), \dots, t(n) \rangle\bigr) \\
&\ = \hat{f}\bigl(hq \frown \langle t'(1), \dots, t'(n-1) \rangle\bigr)
\end{aligned}
$$
이므로 유일성에 의해 $t' = \operatorname{play}(f, hq)$이다.

(ii) $t = \operatorname{play}(f, h)$이면 $h \frown \langle t(1), \dots, t(n-1) \rangle$은 $h$를 앞부분으로 가지므로 $t$는 $r$에 대한 조건도 만족한다. (i)의 유일성에 의해 $t = \operatorname{play}(r, h)$이다.

**(2)** $|\theta^{n-1} u_i(t(n))| \le M\theta^{n-1}$이고 [[sum-of-a-series|급수의 합의 기호]]의 (6)의 (i)에 의해 $\sum_{n=1}^{\infty} M\theta^{n-1} = \frac{M}{1 - \theta}$이다. 같은 항목의 (4)의 (iii)과 (5)에 의해 급수는 절대수렴하고 그 합의 절댓값은 $\frac{M}{1 - \theta}$ 이하이다. $1 - \theta > 0$을 곱하면 $|V_i(f, h)| \le M$이다. 모든 $u_i(t(n))$이 $v$이면 합은 $\frac{v}{1 - \theta}$이다.

**(3)** $t = \operatorname{play}(f, h)$, $t' = \operatorname{play}(f, hq)$라 하자. (1)의 (i)에 의해 $t(1) = q$, $t(n + 1) = t'(n)$이다. 급수의 합의 기호의 (2)로 첫 항을 떼고, (7)로 첨자를 옮기고, (3)으로 $\theta$를 앞으로 내면
$$
\begin{aligned}
&\sum_{n=1}^{\infty} \theta^{n-1} u_i(t(n)) \\
&\quad = u_i(q) + \sum_{n=1}^{\infty} \theta^{n} u_i(t'(n)) \\
&\quad = u_i(q) + \theta \sum_{n=1}^{\infty} \theta^{n-1} u_i(t'(n))
\end{aligned}
$$
이다. 양변에 $1 - \theta$를 곱한다.

**(4)** $f$가 부분게임 완전 균형이고 $h$, $i$, $a$, $p$가 진술과 같다고 하자. $\sigma(h) = a$이고 $g \ne h$에서 $\sigma(g) = f(i)(g)$인 $\sigma \in \mathcal{S}_i$를 잡고 $r = (\sigma, f_{-i})$라 하자. $\hat{r}(h) = p$이고, $hp$를 앞부분으로 갖는 이력은 $h$보다 길므로 거기서 $\hat{r}$과 $\hat{f}$의 값이 같다. (3)과 (1)의 (ii)에 의해
$$
\begin{aligned}
&V_i(r, h) \\
&\quad = (1 - \theta)\,u_i(p) + \theta\,V_i(r, hp) \\
&\quad = (1 - \theta)\,u_i(p) + \theta\,V_i(f, hp)
\end{aligned}
$$
이고, 왼쪽은 $V_i(f, h)$ 이하이다.

거꾸로 적힌 부등식이 모두 성립한다고 하자. $i \in I$, $\sigma \in \mathcal{S}_i$를 잡고 $r = (\sigma, f_{-i})$라 하자. $0$ 이상인 모든 정수 $K$에 대하여, 모든 $h \in S^*$에서
$$
V_i(r, h) \le V_i(f, h) + 2M\theta^K
$$
임을 $K$에 대한 귀납법으로 보이자. $K = 0$이면 (2)에 의해 $V_i(r, h) \le M$이고 $-M \le V_i(f, h)$이므로 성립한다. $K$에서 모든 이력에 대해 성립한다고 하고 $h \in S^*$를 잡자. $p = \hat{r}(h)$라 하면 (1)의 (iii)에 의해 $p = (\sigma(h), \hat{f}(h)_{-i})$이다. (3), 이력 $hp$에서의 귀납 가정, 가정한 부등식을 차례로 쓰면
$$
\begin{aligned}
V_i(r, h) &= (1 - \theta)\,u_i(p) + \theta\,V_i(r, hp) \\
&\le (1 - \theta)\,u_i(p) \\
&\quad + \theta\,V_i(f, hp) + 2M\theta^{K+1} \\
&\le V_i(f, h) + 2M\theta^{K+1}
\end{aligned}
$$
이다. 이로써 귀납이 끝난다.

이제 $h$를 하나 정하자. $0 < \theta < 1$이므로 $\theta^K$은 $0$으로 수렴하고([[geometric-sequence-limit|등비수열의 극한]]의 (1)), 모든 자연수 $K$에서 $V_i(r, h) - V_i(f, h) \le 2M\theta^K$이므로 $V_i(r, h) - V_i(f, h) \le 0$이다([[limits-preserve-inequalities|극한과 부등식]]). $h$, $i$, $\sigma$는 임의이므로 $f$는 부분게임 완전 균형이다.

**(5)** $\operatorname{play}(f, h)$의 $n$번째 값은 $e_{\operatorname{len}(h) + n}$이므로 $V_i(f, h)$는 $h$의 길이만으로 정해진다. $h \in S^*$, $a \in S_i$이고 $e = e_{\operatorname{len}(h) + 1}$, $p = (a, e_{-i})$라 하자. $hp$와 $he$는 길이가 같으므로 $V_i(f, hp) = V_i(f, he)$이고, $u_i(p) \le u_i(e)$이다. 따라서 (3)에 의해
$$
\begin{aligned}
&(1 - \theta)\,u_i(p) + \theta\,V_i(f, hp) \\
&\quad \le (1 - \theta)\,u_i(e) + \theta\,V_i(f, he) \\
&\quad = V_i(f, h)
\end{aligned}
$$
이고, (4)에 의해 $f$는 부분게임 완전 균형이다. 모든 $e_n$이 $e$이면 (2)에 의해 $V_i(f, h) = u_i(e)$이다.
:::

## 예시와 반례

:::example[두 프로필을 번갈아 고르기]
단계 게임이 $A = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$로 적은 게임이면 $(1, 1)$과 $(2, 2)$가 모두 순수 내시 균형입니다. 홀수 번째 단계에는 $(1, 1)$, 짝수 번째 단계에는 $(2, 2)$를 고르는 $f$는 (5)에 의해 부분게임 완전 균형입니다. 처음 이력에서 두 사람의 이득을 $x$, $y$라 하고 짝수 번째 단계부터의 이득을 $x'$, $y'$이라 하면 (3)에서
$$
\begin{aligned}
x &= 3(1 - \theta) + \theta x', \\
x' &= (1 - \theta) + \theta x, \\
y &= (1 - \theta) + \theta y', \\
y' &= 2(1 - \theta) + \theta y
\end{aligned}
$$
이고, 풀면 $x = \frac{3 + \theta}{1 + \theta}$, $y = \frac{1 + 2\theta}{1 + \theta}$입니다. $\theta = \frac{1}{2}$이면 $x = \frac{7}{3}$, $y = \frac{4}{3}$입니다.
:::

:::example[한 사람이 끝없이 되풀이하는 게임]
$N = 1$이고 단계 게임이 유한 게임이며 $u_1$의 가장 큰 값이 $v$라 합시다. $V_1(r, h) \le v$가 모든 $r$에서 성립하고, 늘 $v$를 주는 전략을 고르면 등호가 됩니다. 그래서 $f$가 부분게임 완전 균형인 것은 정확히 모든 이력에서 $V_1(f, h) = v$일 때이고, 무게가 모두 양수이므로 이것은 정확히 모든 이력에서 $v$를 주는 전략을 고를 때입니다.
:::

:::counterexample[단계 게임의 이득이 유계가 아닌 경우]
$N = 1$, $S_1 = \mathbb{N}$, $u_1(k) = k$이고 $\theta = \frac{1}{2}$라 합시다. $n$번째 단계에 $2^n$을 고르는 되풀이 전략에서 급수의 $n$번째 항은 $2^{-(n-1)} \cdot 2^n = 2$이므로 급수가 발산합니다. 유계라는 가정이 없으면 이득이 모든 되풀이 전략에서 정해지지는 않습니다.
:::

:::counterexample[어떤 단계의 이득이 작은 부분게임 완전 균형]
위의 예시 '두 프로필을 번갈아 고르기'에서 사람 $1$은 짝수 번째 단계마다 $3$이 아니라 $1$을 얻습니다. 그래도 혼자 $1$로 바꾸면 그 단계에서 $(1, 2)$가 되어 $0$을 얻으므로 이득이 늘지 않습니다. 부분게임 완전 균형이라는 말은 이득이 크다는 말이 아니라 혼자 바꾸어 늘릴 수 없다는 말입니다.
:::

## 확인 질문

:::check[$1 - \theta$를 곱하지 않은 급수의 합을 이득으로 삼으면 부분게임 완전 균형이 달라집니까?]
달라지지 않습니다. 정의의 부등식의 양변에 양수 $\frac{1}{1 - \theta}$을 곱한 것이 되기 때문입니다. 곱해 두면 (2)처럼 이득의 크기를 단계 게임의 이득과 바로 견줄 수 있습니다.
:::

:::check[(4)에서 처음 이력 $h = \varepsilon$의 부등식만 확인하면 $f$가 되풀이한 게임의 순수 내시 균형이라고 할 수 있습니까?]
할 수 없습니다. $h = \varepsilon$의 부등식은 첫 단계에서만 바꾸는 경우를 다룹니다. $N = 1$, $S_1 = \{1, 2\}$, $u_1(1) = 0$, $u_1(2) = 1$이고 $f$가 처음 이력에서만 $2$를, 나머지 이력에서는 모두 $1$을 고른다고 합시다. 첫 단계를 바꾸면 이득이 $1 - \theta$에서 $0$으로 줄지만, 늘 $2$를 고르면 이득이 $1$입니다.
:::
