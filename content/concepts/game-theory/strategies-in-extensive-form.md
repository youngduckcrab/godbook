---
title: 전개형 게임의 전략과 결과
title_en: Strategies and Outcomes in Extensive Form Games
aliases: [전개형 게임의 전략, 전략형으로 옮긴 게임, 결과 이력, strategy in an extensive form game, strategic form of an extensive form game, outcome of a strategy profile]
kind: definition
field: game-theory
msc: ["91A18"]
level: undergrad
summary: 전개형 게임에서 전략은 자기 차례인 이력마다 고를 행동을 하나씩 정하는 함수이다. 전략의 개수를 세고, 프로필이 이력마다 하나의 끝 이력을 정한다는 것과 그 끝 이력이 뒤의 행동에만 달려 있다는 것을 증명한다. 이것으로 전개형 게임을 전략형 게임으로 옮기고, 부분게임의 전략과 두 사람 게임의 전략의 정의가 이것과 맞물린다는 것을 보인다.
requires: [injective-surjective-bijective, subset-of-finite-set, number-of-elements-is-unique, finite-product, number-of-functions, string-of-symbols, finite-position-game, zermelo-theorem, strategic-form-game, extensive-form-game]
sources:
  - ref: apt-simon-extensive-games
    loc: "4 Extensive games, p.11–13"
    checked: original
    note: "전략을 자기 차례인 꼭짓점마다 다음 꼭짓점을 주는 함수로 정의하고, 나무가 꼭짓점 하나뿐이면 전략이 빈 함수 하나라고 적는다(p.11). 프로필을 잎이 아닌 꼭짓점마다 자식 하나를 주는 함수와 같게 볼 수 있다는 것((2)의 첫 문장)과, 프로필이 뿌리에서 잎까지의 길을 정한다는 것((3)에서 처음 이력인 경우)이 p.11 에, 전략형 게임으로 옮기는 것((4))이 p.12 에 있다. 이미 두지 않게 된 이력에서도 전략이 행동을 정한다는 점에 대한 논의가 p.13 에 있고, 확인 질문 '자기 전략대로 하면 이르지 않는 이력에서도 왜 행동을 정합니까?' 가 같은 물음이다. 전략형 게임을 한 사람이 먼저 고르는 게임으로 바꾸고 다시 전략형으로 옮기는 것은 Example 2, 4, 5 (p.10, 12)에 있고, 예시 '표를 차례로 고르는 게임' 이 다른 표로 같은 일을 한다."
  - ref: bonanno-game-theory
    loc: "2.3절 Strategies in perfect-information games, Definition 2.4, p.73; p.74–75"
    checked: original
    note: "Definition 2.4 가 전략을 그 사람의 꼭짓점마다의 선택의 목록으로 정의하고, 이어서 고를 수 있는 것의 개수를 곱해 전략의 개수를 센다((1)). 프로필이 끝 꼭짓점 하나를 정한다는 것과 전략형 게임으로 옮기는 것은 p.74 에 있다. 자기 전략대로 하면 이르지 않는 꼭짓점에서도 행동을 정하는 까닭도 p.74 의 첫 문단에 있고, 첫째 확인 질문이 같은 물음이다. p.74–75 의 Figure 2.6 과 2.7 은 전략형으로 옮긴 표의 두 행이 같은 예이고, 반례 '이르지 않는 이력에서만 다른 두 전략' 이 같은 현상을 보인다. 두 사람이 차례로 둘 가운데 하나씩 고르는 게임을 전략형으로 옮기고 내시 균형을 찾는 문제가 Exercise 2.9, 2.10 (p.87–88)에 있다."
  - ref: knight-game-theory-course
    loc: "Chapter 8 - Subgame Perfection, Connection between extensive and normal form games, Content/Chapter_08-Subgame_Perfection.md:24–57"
    checked: original
    note: "전개형 게임을 전략형 게임으로 옮기는 예가 있다. 전략을 자기 차례마다의 선택을 이어 적은 것으로 나타내고 표의 행과 열에 놓는다. 서로 다른 두 전개형 게임이 같은 표를 줄 수 있다는 예가 줄 48–57 에 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[extensive-form-game|전개형 게임]] 하나를 그 항목의 기호로 쓴다. 곧 행동의 집합은 $\mathcal{A}$, 이력의 집합은 $H$, 끝 이력의 집합은 $E$, 사람의 집합은 $I = \{1, \dots, N\}$, 차례 함수는 $c$, 이득은 $u_i : E \to \mathbb{R}$이고, $\mathcal{A}(h)$, $ha$, $ht$, $h$에서 시작하는 부분게임도 그 항목의 것이다. $e|_k$는 [[string-of-symbols|기호열]]의 것이다.

**전략.** $i \in I$에 대하여 $D_i = \{h \in H - E : c(h) = i\}$로 두자. 함수 $\sigma : D_i \to \mathcal{A}$ 가운데 모든 $h \in D_i$에서 $\sigma(h) \in \mathcal{A}(h)$인 것을 사람 $i$의 **전략**(strategy)이라 하고, 사람 $i$의 전략 전체의 집합을 $S_i$로 쓴다. $S = \operatorname{Seq}(S_1, \dots, S_N)$, $s_{-i}$, $(\sigma, s_{-i})$는 [[strategic-form-game|전략형 게임]]의 것이고, $S$의 원소를 이 전개형 게임의 **전략 프로필**이라 한다.

$s \in S$일 때 $h \in H - E$에
$$
\hat{s}(h) = s(c(h))(h)
$$
를 대응시키는 함수 $\hat{s} : H - E \to \mathcal{A}$를 쓴다. $\hat{s}(h)$는 $h$에서 고를 차례인 사람의 전략이 $h$에서 정한 행동이다.

다음이 성립한다. $s, r \in S$이고 $i \in I$이다.

1. (전략의 개수) $S_i$는 공집합이 아닌 유한집합이다. $|S_i|$는 [[number-of-elements-is-unique|원소의 개수]]이다. $D_i = \emptyset$이면 $S_i$의 원소는 정의역이 공집합인 함수 하나뿐이다. $D_i$의 원소가 $m \ge 1$개이고 서로 다른 $h_1, \dots, h_m$이면
   $$
   |S_i| = |\mathcal{A}(h_1)| \cdots |\mathcal{A}(h_m)|
   $$
   이다.
2. (한 함수로 적기) $s$를 $\hat{s}$로 보내는 함수는 $S$에서, 모든 $h$에서 $f(h) \in \mathcal{A}(h)$인 함수 $f : H - E \to \mathcal{A}$ 전체의 집합으로의 [[injective-surjective-bijective|전단사]]이다. $\sigma \in S_i$이고 $r = (\sigma, s_{-i})$이면 $h \in D_i$에서 $\hat{r}(h) = \sigma(h)$이고, $h \in H - E$이고 $h \notin D_i$이면 $\hat{r}(h) = \hat{s}(h)$이다.
3. (결과) $s$마다 다음을 만족하는 함수 $\operatorname{out}(s, \cdot) : H \to E$가 정확히 하나 있다. $h \in E$이면 $\operatorname{out}(s, h) = h$이고, $h \in H - E$이면
   $$
   \operatorname{out}(s, h) = \operatorname{out}\bigl(s, h\hat{s}(h)\bigr)
   $$
   이다. $\operatorname{out}(s, h)$를 **$h$에서 시작해 $s$대로 고른 결과**라 한다. 이것은 $h$를 앞부분으로 갖고, $\operatorname{len}(h) \le k < \operatorname{len}(e)$인 모든 정수 $k$에서 $e(k + 1) = \hat{s}(e|_k)$인 하나뿐인 끝 이력 $e$이다.
4. (전략형으로 옮긴 게임) $S_1, \dots, S_N$과
   $$
   U_i(s) = u_i(\operatorname{out}(s, \varepsilon))
   $$
   로 정한 $U_1, \dots, U_N$은 $N$명의 유한 전략형 게임이다. 이것을 이 전개형 게임을 **전략형으로 옮긴 게임**(strategic form)이라 한다.
5. (뒤에만 달려 있다) $h \in H$라 하자.
   - (i) $h$를 앞부분으로 갖는 모든 $g \in H - E$에서 $\hat{s}(g) = \hat{r}(g)$이면 $\operatorname{out}(s, h) = \operatorname{out}(r, h)$이다.
   - (ii) $h \in H - E$, $a \in \mathcal{A}(h)$이고 $i = c(h)$라 하자. $\sigma(h) = a$이고 $g \in D_i$, $g \ne h$에서 $\sigma(g) = s(i)(g)$인 $\sigma \in S_i$가 정확히 하나 있고
     $$
     \begin{aligned}
     &\operatorname{out}\bigl((\sigma, s_{-i}), h\bigr) \\
     &\quad = \operatorname{out}(s, ha)
     \end{aligned}
     $$
     이다.
6. (부분게임의 전략) $h \in H$라 하고, $h$에서 시작하는 부분게임의 전략의 집합, 결과, 전략형으로 옮긴 게임의 이득을 $S_i^h$, $\operatorname{out}^h$, $U_i^h$로 쓰자. $\sigma \in S_i$에 대하여 $\sigma^h(t) = \sigma(ht)$로 정한 $\sigma^h$는 $S_i^h$의 원소이다. $s^h$를 $j \in I$에서의 값이 $s(j)^h$인 부분게임의 전략 프로필이라 하자.
   - (i) $\sigma$를 $\sigma^h$로 보내는 함수 $S_i \to S_i^h$는 전사이고, $(\sigma, s_{-i})^h = (\sigma^h, (s^h)_{-i})$이다.
   - (ii) $h$에서 시작하는 부분게임의 모든 이력 $t$에서 $h \frown \operatorname{out}^h(s^h, t) = \operatorname{out}(s, ht)$이다. 따라서 $U_i^h(s^h) = u_i(\operatorname{out}(s, h))$이다.
   - (iii) $t$가 $h$에서 시작하는 부분게임의 이력이면 $(s^h)^t = s^{ht}$이다.
7. (두 사람인 경우) $N = 2$라 하고, 이력을 위치로 본 번갈아 두는 유한한 게임 $(H, \operatorname{Opt})$에 차례 함수 $c$와 결과 함수 $u_1$을 주어 [[zermelo-theorem|체르멜로 정리]]의 자료로 보자. $\sigma \in S_i$에, $h \in D_i$를 $h\sigma(h)$로 보내는 함수 $\sigma'$을 대응시키면 이것은 $S_i$에서 체르멜로 정리의 뜻으로 $\varepsilon$에서 시작하는 $i$번 사람의 전략 전체로의 전단사이다. $s \in S$이면, $\varepsilon$에서 시작하고 두 사람이 $s(1)'$, $s(2)'$대로 두는 하나뿐인 끝까지 간 수순의 끝 위치는 $\operatorname{out}(s, \varepsilon)$이다.
:::

:::english
We write one extensive form game in the notation of that entry. That is, the set of actions is $\mathcal{A}$, the set of histories $H$, the set of terminal histories $E$, the set of players $I = \{1, \dots, N\}$, the turn function $c$, and the payoffs $u_i : E \to \mathbb{R}$; also $\mathcal{A}(h)$, $ha$, $ht$, and the subgame starting at $h$ are as in that entry. The notation $e|_k$ is that of the entry on strings.

**Strategies.** For $i \in I$ put $D_i = \{h \in H - E : c(h) = i\}$. A function $\sigma : D_i \to \mathcal{A}$ with $\sigma(h) \in \mathcal{A}(h)$ for every $h \in D_i$ is called a **strategy** of player $i$, and the set of all strategies of player $i$ is written $S_i$. The set $S = \operatorname{Seq}(S_1, \dots, S_N)$ and the notation $s_{-i}$ and $(\sigma, s_{-i})$ are those of the entry on strategic form games, and the elements of $S$ are called the **strategy profiles** of the extensive form game.

For $s \in S$ we use the function $\hat{s} : H - E \to \mathcal{A}$ assigning to $h \in H - E$
$$
\hat{s}(h) = s(c(h))(h) .
$$
Thus $\hat{s}(h)$ is the action prescribed at $h$ by the strategy of the player whose turn it is at $h$.

The following hold. Here $s, r \in S$ and $i \in I$.

1. (Number of strategies) $S_i$ is a nonempty finite set. If $D_i = \emptyset$, then the only element of $S_i$ is the function with empty domain. If $D_i$ has $m \ge 1$ elements, the distinct histories $h_1, \dots, h_m$, then
   $$
   |S_i| = |\mathcal{A}(h_1)| \cdots |\mathcal{A}(h_m)| .
   $$
2. (Writing a profile as one function) The function taking $s$ to $\hat{s}$ is a bijection from $S$ to the set of all functions $f : H - E \to \mathcal{A}$ with $f(h) \in \mathcal{A}(h)$ for every $h$. If $\sigma \in S_i$ and $r = (\sigma, s_{-i})$, then $\hat{r}(h) = \sigma(h)$ for $h \in D_i$, and $\hat{r}(h) = \hat{s}(h)$ for $h \in H - E$ with $h \notin D_i$.
3. (Outcomes) For each $s$ there is exactly one function $\operatorname{out}(s, \cdot) : H \to E$ with the following property. If $h \in E$, then $\operatorname{out}(s, h) = h$, and if $h \in H - E$, then
   $$
   \operatorname{out}(s, h) = \operatorname{out}\bigl(s, h\hat{s}(h)\bigr) .
   $$
   We call $\operatorname{out}(s, h)$ the **outcome of following $s$ from $h$**. It is the only terminal history $e$ that has $h$ as a prefix and satisfies $e(k + 1) = \hat{s}(e|_k)$ for every integer $k$ with $\operatorname{len}(h) \le k < \operatorname{len}(e)$.
4. (Strategic form) The sets $S_1, \dots, S_N$ and the functions $U_1, \dots, U_N$ given by
   $$
   U_i(s) = u_i(\operatorname{out}(s, \varepsilon))
   $$
   form a finite strategic form game with $N$ players. We call it the **strategic form** of the extensive form game.
5. (Dependence on what follows) Let $h \in H$.
   - (i) If $\hat{s}(g) = \hat{r}(g)$ for every $g \in H - E$ having $h$ as a prefix, then $\operatorname{out}(s, h) = \operatorname{out}(r, h)$.
   - (ii) Let $h \in H - E$, $a \in \mathcal{A}(h)$, and $i = c(h)$. There is exactly one $\sigma \in S_i$ with $\sigma(h) = a$ and $\sigma(g) = s(i)(g)$ for all $g \in D_i$ with $g \ne h$, and
     $$
     \begin{aligned}
     &\operatorname{out}\bigl((\sigma, s_{-i}), h\bigr) \\
     &\quad = \operatorname{out}(s, ha) .
     \end{aligned}
     $$
6. (Strategies in subgames) Let $h \in H$, and write $S_i^h$, $\operatorname{out}^h$, $U_i^h$ for the sets of strategies, the outcomes, and the payoffs of the strategic form of the subgame starting at $h$. For $\sigma \in S_i$ the function $\sigma^h$ given by $\sigma^h(t) = \sigma(ht)$ is an element of $S_i^h$. Let $s^h$ be the strategy profile of the subgame whose value at $j \in I$ is $s(j)^h$.
   - (i) The function $S_i \to S_i^h$ taking $\sigma$ to $\sigma^h$ is surjective, and $(\sigma, s_{-i})^h = (\sigma^h, (s^h)_{-i})$.
   - (ii) For every history $t$ of the subgame starting at $h$ we have $h \frown \operatorname{out}^h(s^h, t) = \operatorname{out}(s, ht)$. Hence $U_i^h(s^h) = u_i(\operatorname{out}(s, h))$.
   - (iii) If $t$ is a history of the subgame starting at $h$, then $(s^h)^t = s^{ht}$.
7. (Two players) Let $N = 2$, and regard the finite game with alternating moves $(H, \operatorname{Opt})$ whose positions are the histories, with the turn function $c$ and the outcome function $u_1$, as data for the entry on Zermelo's theorem. Assign to $\sigma \in S_i$ the function $\sigma'$ taking $h \in D_i$ to $h\sigma(h)$. This is a bijection from $S_i$ to the set of all strategies of player $i$ starting at $\varepsilon$ in the sense of Zermelo's theorem. If $s \in S$, then the terminal position of the only complete play starting at $\varepsilon$ in which the two players move according to $s(1)'$ and $s(2)'$ is $\operatorname{out}(s, \varepsilon)$.
:::

## 직관

전략은 게임이 시작되기 전에 써 두는 지시서로 읽을 수 있습니다. "이 이력에 이르면 이것을 고른다"를 자기 차례인 이력마다 빠짐없이 적습니다. 모두의 지시서를 모으면 어느 이력에서든 다음에 무엇이 골라지는지가 정해지므로, 그대로 따라가면 끝 이력 하나에 닿습니다. 그것이 $\operatorname{out}(s, h)$입니다. 처음 이력에서뿐 아니라 어느 이력에서 시작해도 정해진다는 점이 뒤에서 쓰입니다.

$\hat{s}$는 여러 사람의 지시서를 한 장에 옮겨 적은 것입니다. 이력마다 고를 사람이 한 명이므로 겹치는 줄이 없습니다. 한 사람의 전략만 바꾸면 그 사람의 차례인 줄만 바뀝니다.

이렇게 하면 차례가 있는 게임을 전략형 게임으로 옮길 수 있습니다. 각자 지시서를 동시에 하나씩 내고, 그것들이 정하는 끝 이력의 이득을 받는 게임입니다. 그래서 순수 내시 균형 같은 말을 전개형 게임에도 쓸 수 있습니다. 대신 지시서의 수는 빠르게 늘어납니다. 차례가 셋이고 매번 둘 가운데 하나를 고르는 사람도 전략은 $8$개입니다.

(5)는 이력 $h$부터의 결과가 $h$ 뒤의 지시에만 달려 있다는 말입니다. 특히 $h$에서의 지시 하나만 $a$로 바꾸면, 결과는 $ha$에서 원래 지시서대로 간 것과 같습니다. (6)은 지시서에서 $h$ 뒤의 부분만 오려 낸 것이 부분게임의 지시서라는 말입니다.

## 증명

**(1)의 증명.** $D_i$는 유한집합 $H$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다. 그 원소의 개수를 $m$이라 하고 $D_i$의 서로 다른 원소를 $h_1, \dots, h_m$으로 늘어놓자. $\sigma \in S_i$를 $k$에서의 값이 $\sigma(h_k)$인 함수로 보내면 $S_i$에서 $\operatorname{Seq}(\mathcal{A}(h_1), \dots, \mathcal{A}(h_m))$으로의 전단사이다. 전개형 게임의 (1)에 의해 $\mathcal{A}(h_k)$는 유한집합이고 $h_k \notin E$이므로 $|\mathcal{A}(h_k)| \ge 1$이다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (4)에 의해 $S_i$는 유한집합이고, $m = 0$이면 원소가 하나, $m \ge 1$이면 적힌 곱이다. [[finite-product|유한 곱]]의 (P5)에 의해 그 곱은 양의 정수이므로 $S_i \ne \emptyset$이다.

**(2)의 증명.** $s(c(h)) \in S_{c(h)}$이므로 $\hat{s}(h) \in \mathcal{A}(h)$이다. 적힌 조건을 만족하는 $f$에 대하여 $\hat{s} = f$라는 것은 모든 $i$와 $h \in D_i$에서 $s(i)(h) = f(h)$라는 것이다. $H - E$의 원소는 저마다 $D_1, \dots, D_N$ 가운데 정확히 하나의 원소이므로, 이런 $s$는 $s(i) = f|_{D_i}$로 정한 것 하나뿐이고 이것은 $S$의 원소이다. $r = (\sigma, s_{-i})$이면 $r(i) = \sigma$이고 $j \ne i$에서 $r(j) = s(j)$이므로 나머지가 나온다.

**(3)의 증명.** 전개형 게임의 (2)에 의해 $(H, \operatorname{Opt})$는 번갈아 두는 유한한 게임이다. $h \in H$와 함수 $v : \operatorname{Opt}(h) \to E$에 대하여 $\Phi(h, v)$를 $h \in E$이면 $h$, $h \notin E$이면 $v(h\hat{s}(h))$로 정하면 [[finite-position-game|번갈아 두는 유한한 게임]]의 (3)에 의해 적힌 식을 만족하는 함수가 정확히 하나 있다.

$h \in H$와 $e \in E$에 대하여, $h$가 $e$의 앞부분이고 $\operatorname{len}(h) \le k < \operatorname{len}(e)$인 모든 정수 $k$에서 $e(k + 1) = \hat{s}(e|_k)$일 때 $e$가 $h$에 대한 조건을 만족한다고 하자. $h$에 대한 조건을 만족하는 $e \in E$가 정확히 $\operatorname{out}(s, h)$ 하나인 $h$ 전체의 집합을 $P$라 하자. $k < \operatorname{len}(e)$이면 $e|_k$는 $e$의 진앞부분이므로 $H - E$의 원소이고 $\hat{s}(e|_k)$가 정해진다. $\operatorname{Opt}(h) \subseteq P$라 하자. $h \in E$이면 $h$를 앞부분으로 갖는 이력은 전개형 게임의 (1)에 의해 $h$뿐이고 $e = h$는 조건을 만족한다. $h \notin E$라 하자. $e \in E$가 조건을 만족하면 $e \ne h$이므로 $\operatorname{len}(h) < \operatorname{len}(e)$이고, $k = \operatorname{len}(h)$에서의 조건은 $e$의 다음 기호가 $\hat{s}(h)$라는 것, 곧 $h\hat{s}(h)$가 $e$의 앞부분이라는 것이다. 따라서 $e$가 $h$에 대한 조건을 만족하는 것은 정확히 $h\hat{s}(h)$에 대한 조건을 만족할 때이다. $h\hat{s}(h) \in P$이므로 그런 $e$는 $\operatorname{out}(s, h\hat{s}(h)) = \operatorname{out}(s, h)$ 하나이다. 위치에 대한 귀납(번갈아 두는 유한한 게임의 (2))에 의해 $P = H$이다.

**(4)의 증명.** 모든 $S_i$는 $\mathscr{P}\bigl((H - E) \times \mathcal{A}\bigr)$의 부분집합이고 (1)에 의해 공집합이 아닌 유한집합이다. $U_i$는 (3)에 의해 $S$에서 $\mathbb{R}$로의 함수이다.

**(5)의 증명.** (i) $e = \operatorname{out}(r, h)$라 하자. $\operatorname{len}(h) \le k < \operatorname{len}(e)$이면 $e|_k$는 $h$를 앞부분으로 갖는 $H - E$의 원소이므로 $e(k + 1) = \hat{r}(e|_k) = \hat{s}(e|_k)$이다. (3)에 의해 $e = \operatorname{out}(s, h)$이다. (ii) $\sigma$의 값이 $D_i$의 모든 원소에서 정해져 있고 $a \in \mathcal{A}(h)$이므로 그런 $\sigma \in S_i$는 정확히 하나이다. $r = (\sigma, s_{-i})$라 하면 (2)에 의해 $\hat{r}(h) = a$이고 $g \in H - E$, $g \ne h$이면 $\hat{r}(g) = \hat{s}(g)$이다. $ha$를 앞부분으로 갖는 이력은 길이가 $\operatorname{len}(h)$보다 크므로 $h$가 아니다. 따라서 (3)과 (i)에 의해 $\operatorname{out}(r, h) = \operatorname{out}(r, ha) = \operatorname{out}(s, ha)$이다.

**(6)의 증명.** 부분게임에서 사람 $i$의 차례인 이력 전체의 집합은 $\{t : ht \in D_i\}$이고, 그런 $t$에서 고를 수 있는 행동의 집합은 $\mathcal{A}(ht)$이므로 $\sigma^h \in S_i^h$이다.

(i) $\tau \in S_i^h$라 하자. (1)에 의해 $S_i$의 원소 $\rho$가 있다. $g \in D_i$에서 $g = ht$인 $t$가 있으면 $\tau(t)$, 없으면 $\rho(g)$를 값으로 갖는 함수를 $\sigma$라 하면, 그런 $t$는 기호열의 (3)의 (iv)에 의해 하나뿐이므로 $\sigma$가 정해지고 $\sigma \in S_i$, $\sigma^h = \tau$이다. $(\sigma, s_{-i})^h$와 $(\sigma^h, (s^h)_{-i})$는 $i$에서 값이 모두 $\sigma^h$, $j \ne i$에서 값이 모두 $s(j)^h$이다.

(ii) $s^h$를 한 함수로 적은 것의 $t$에서의 값은 $s(c(ht))(ht) = \hat{s}(ht)$이다. $e' = \operatorname{out}^h(s^h, t)$라 하면 $he' \in E$이고 $he'$은 $ht$를 앞부분으로 갖는다. $\operatorname{len}(t) \le k < \operatorname{len}(e')$이면 $e'(k + 1) = \hat{s}(h \frown e'|_k)$이다. $f = he'$, $l = \operatorname{len}(h) + k$로 쓰면 이것은 $f(l + 1) = \hat{s}(f|_l)$이고, $l$은 $\operatorname{len}(ht) \le l < \operatorname{len}(f)$인 모든 정수이다. 따라서 (3)에 의해 $he' = \operatorname{out}(s, ht)$이다. $t = \varepsilon$으로 두면 $U_i^h(s^h) = u_i(h \frown \operatorname{out}^h(s^h, \varepsilon)) = u_i(\operatorname{out}(s, h))$이다.

(iii) $j \in I$에서의 값은 두 프로필 모두 $q$를 $s(j)(htq)$로 보내는 함수이다.

**(7)의 증명.** 전개형 게임의 (2)에 의해 $\varepsilon$에서 갈 수 있는 위치 전체의 집합은 $H$이므로, 체르멜로 정리의 $i$번 사람의 전략은 $D_i$에서 정의되고 $h$에서의 값이 $\operatorname{Opt}(h)$의 원소인 함수이다. $a$를 $ha$로 보내는 함수 $\mathcal{A}(h) \to \operatorname{Opt}(h)$가 전단사이므로 $\sigma$를 $\sigma'$으로 보내는 함수도 전단사이다. 전개형 게임의 (2)에 의해 $\varepsilon$에서 $e \in E$로 가는 수순은 $e|_0, e|_1, \dots, e|_{\operatorname{len}(e)}$이고, 두 사람이 $s(1)'$, $s(2)'$대로 둔다는 것은 $k < \operatorname{len}(e)$인 모든 $k \ge 0$에서 $e|_{k+1} = e|_k \frown \langle \hat{s}(e|_k) \rangle$, 곧 $e(k + 1) = \hat{s}(e|_k)$라는 것이다. (3)에 의해 $e = \operatorname{out}(s, \varepsilon)$이다.

## 예시와 반례

:::example[세 사람이 차례로 고르는 게임의 전략]
전개형 게임의 예시 '세 사람이 차례로 고르는 게임'에서 $D_1 = \{\varepsilon, \langle 1, 2 \rangle\}$, $D_2 = \{\langle 1 \rangle\}$, $D_3 = \{\langle 2 \rangle\}$입니다. (1)에 의해 전략은 차례로 $2 \cdot 2 = 4$개, $2$개, $3$개이고 프로필은 $4 \cdot 2 \cdot 3 = 24$개입니다. $s$를
$$
\begin{gathered}
\hat{s}(\varepsilon) = 2, \quad \hat{s}(\langle 1, 2 \rangle) = 1, \\
\hat{s}(\langle 1 \rangle) = 2, \quad \hat{s}(\langle 2 \rangle) = 3
\end{gathered}
$$
으로 정하면 $\operatorname{out}(s, \varepsilon) = \langle 2, 3 \rangle$이고, 이력 $\langle 1 \rangle$에서 시작한 결과는 $\operatorname{out}(s, \langle 1 \rangle) = \langle 1, 2, 1 \rangle$입니다. $s$대로 하면 $\langle 1 \rangle$에 이르지 않지만, 거기서 시작한 결과도 정해져 있습니다.
:::

:::example[표를 차례로 고르는 게임]
행렬
$$
A = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}, \quad B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}
$$
로 적은 게임을, 사람 $1$이 먼저 행을 고르고 사람 $2$가 그것을 보고 열을 고르는 것으로 바꿉시다. 끝 이력은 $\langle i, k \rangle$이고 이득은 $A$, $B$의 $(i, k)$ 성분입니다. 사람 $1$의 전략은 $2$개이고, 사람 $2$의 전략은 행 $1$에 대한 답 $k_1$과 행 $2$에 대한 답 $k_2$의 짝이므로 $4$개입니다. 전략형으로 옮긴 게임의 두 사람의 이득은 다음과 같습니다.

| | $1, 1$ | $1, 2$ | $2, 1$ | $2, 2$ |
|---|---|---|---|---|
| 행 $1$ | $3, 1$ | $3, 1$ | $0, 0$ | $0, 0$ |
| 행 $2$ | $0, 0$ | $1, 2$ | $0, 0$ | $1, 2$ |

맨 윗줄이 $k_1, k_2$입니다. 행과 열을 동시에 고르는 처음 게임의 표는 $2 \times 2$였으므로, 차례를 주면 다른 게임이 됩니다.
:::

:::example[한 번도 고르지 않는 사람]
$D_i = \emptyset$이면 사람 $i$의 전략은 정의역이 공집합인 함수 하나뿐입니다. 전략형으로 옮긴 게임에도 사람 $i$는 전략이 하나인 사람으로 남고 이득 $U_i(s)$도 남의 전략에 따라 정해집니다. 처음 이력이 끝 이력인 게임에서는 모든 사람이 그렇고, 프로필이 하나뿐이며 $U_i$의 값은 $u_i(\varepsilon)$입니다.
:::

:::counterexample[이르지 않는 이력에서만 다른 두 전략]
한 사람이 처음에 $1$이나 $2$를 고르고, $1$이면 끝나고 $2$이면 다시 $1$이나 $2$를 고르고 끝난다고 합시다. $\sigma(\varepsilon) = \rho(\varepsilon) = 1$이고 $\sigma(\langle 2 \rangle) = 1$, $\rho(\langle 2 \rangle) = 2$인 두 전략은 서로 다르지만 처음 이력에서의 결과는 모두 $\langle 1 \rangle$입니다. 이득을 어떻게 정하든 $U_1$의 값이 같으므로, 전략형으로 옮긴 게임의 표만 보아서는 두 전략을 가려낼 수 없습니다.
:::

## 확인 질문

:::check[자기 전략대로 하면 이르지 않는 이력에서도 왜 행동을 정합니까?]
이르지 않는 이력에서의 행동이 정해져 있어야 "다른 것을 골랐다면 어떻게 되었을까"를 말할 수 있기 때문입니다. $\operatorname{out}(s, ha)$는 $s$가 $h$에서 $a$를 고르지 않아도 정해져 있어야 하는 끝 이력입니다. 사람 $i$가 앞에서 다른 것을 골랐을 때 사람 $i$ 자신이 그 뒤에 무엇을 하는지도 여기에 들어갑니다. 자기가 앞에서 고른 행동 때문에 이르지 않게 된 이력을 빼고 전략을 정의하는 방법도 있지만, 그러면 모든 이력에서 결과가 정해지지는 않습니다.
:::

:::check[이력이 7개이고 끝 이력이 4개인 두 사람 게임에서, 사람 $1$이 처음에 둘 가운데 하나를 고르고 사람 $2$가 그 뒤에 둘 가운데 하나를 고르면 끝난다면 프로필은 몇 개입니까?]
$8$개입니다. $D_1 = \{\varepsilon\}$이고 $D_2$는 길이가 $1$인 이력 둘이므로 (1)에 의해 $|S_1| = 2$, $|S_2| = 2 \cdot 2 = 4$입니다. 끝 이력은 $4$개이므로, 서로 다른 프로필이 같은 결과를 갖는 일이 반드시 있습니다.
:::
