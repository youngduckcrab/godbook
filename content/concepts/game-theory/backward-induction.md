---
title: 역진 귀납
title_en: Backward Induction
aliases: [역진 귀납, 역진 귀납법, 부분게임 완전 균형의 존재, backward induction, existence of subgame perfect equilibria, without relevant ties]
kind: theorem
field: game-theory
msc: ["91A18"]
level: undergrad
summary: 전개형 게임에서 끝 이력 쪽부터 차례인 사람의 이득이 가장 큰 행동을 골라 가면 부분게임 완전 균형이 되고, 모든 부분게임 완전 균형이 그렇게 얻어진다. 그래서 부분게임 완전 균형이 늘 있고, 차례인 사람에게 이득의 동점이 없으면 하나뿐이다. 두 사람 영합인 경우에는 그 이득이 체르멜로 정리의 값과 같다는 것도 증명한다.
requires: [injective-surjective-bijective, image-of-finite-set, maximum-of-finite-set, finite-position-game, zermelo-theorem, strategic-form-game, pure-nash-equilibrium, extensive-form-game, strategies-in-extensive-form, subgame-perfect-equilibrium]
proof: full
sources:
  - ref: apt-simon-extensive-games
    loc: "5.2 Backward induction, Algorithm 1, p.17, Theorem 7, p.18–20, Corollary 10, p.20; 5.3 Special classes of extensive games, Corollary 11, p.20–21, Theorem 12, p.21–22"
    checked: original
    note: "Algorithm 1 은 바로 다음이 모두 끝인 꼭짓점을 골라 이득이 가장 큰 자식을 고르고 그 이득을 옮겨 적은 뒤 자식들을 지우는 일을 되풀이한다. 가장 큰 자식이 여럿이면 어느 것을 골라도 된다. Theorem 7 은 이 알고리즘의 모든 실행이 정확히 모든 부분게임 완전 균형을 준다는 정리이고 (2)가 이것에 해당한다. 이 항목은 '고른다' 대신 동점을 가르는 순서 ν 를 미리 주어 결과가 하나로 정해지게 적는다. 출처의 증명은 나무의 높이에 대한 귀납이다. (1)은 Corollary 10 이고 출처는 이것을 Kuhn 의 1950년 논문에 돌린다(p.20). (3)은 Corollary 11 이고 그 조건의 이름은 'without relevant ties' 이다. 출처는 p.20 에서 이 성질이 다른 문헌에서 도입되었다고 적는다. p.21 의 Theorem 12 는 'TDI condition' 을 만족하는 게임에서 모든 부분게임 완전 균형의 이득이 같다는 정리이고, 두 사람 영합 게임은 그 조건을 만족하므로 (4)의 (i)에서 처음 이력의 이득이 하나로 정해진다는 부분이 이 정리로도 나온다."
  - ref: bonanno-game-theory
    loc: "2.2절 Backward induction, Definition 2.3, p.69; 2.4절 Relationship between backward induction and other solutions, Theorem 2.1, p.76; 2.5절, Theorem 2.2, p.82, Theorem 2.3, p.83"
    checked: original
    note: "Definition 2.3 이 뒤에서부터 이득을 옮겨 적는 알고리즘이고, 가장 큰 것이 여럿이면 하나를 고르므로 답이 여럿일 수 있다는 말이 p.69 에 있다. 세 사람 게임에서 동점 때문에 답이 둘인 예가 p.70–72 에 있고, 반례 '동점 때문에 이득이 다른 부분게임 완전 균형이 둘인 게임' 이 같은 종류이다. Theorem 2.1 은 알고리즘으로 얻은 프로필이 전략형으로 옮긴 게임의 내시 균형이라는 것이다. Theorem 2.2 와 2.3 은 이기고 지거나 비기는 두 사람 게임에서 누가 이기도록 할 수 있는지, 또는 둘 다 비기도록 할 수 있는지가 정해진다는 것이고, (4)가 그런 게임을 품는다."
  - ref: knight-game-theory-course
    loc: "Chapter 7 - Extensive form games and backwards induction, Backwards induction, Content/Chapter_07-Extensive_form_games_and_backwards_induction.md:71–129; Homework 3, Homework/Homework_3.md:9–17, Homework/Solution_3.md:9–35"
    checked: original
    note: "유한하고 앞의 선택을 모두 아는 게임에는 순수 전략의 내시 균형이 있다는 정리가 줄 115–119 에 있고 (1)의 둘째 문장에 해당한다. 줄 93–111 에 두 사람 게임을 뒤에서부터 푸는 예가 있다. Homework 3 의 1번도 뒤에서부터 푸는 문제이다."
  - ref: knight-game-theory-class-site
    loc: "Subgame Perfection: worked solutions, Question 2 (d), src/solutions/subgame-perfection.md:145–150"
    checked: original
    note: "앞의 선택을 모두 아는 유한한 게임에는 순수 전략의 내시 균형이 있고 뒤에서부터 풀면 그 하나를 얻으며 그것이 부분게임 완전 균형이라는 정리를 증명 없이 적는다. (1)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[extensive-form-game|전개형 게임]] 하나를 그 항목의 기호로 쓴다. 이력의 집합은 $H$, 끝 이력의 집합은 $E$, 사람의 집합은 $I = \{1, \dots, N\}$, 차례 함수는 $c$, 이득은 $u_i$이고 $\mathcal{A}(h)$와 $ha$도 그 항목의 것이다. 전략 프로필의 집합 $S$, $\hat{s}$, 결과 $\operatorname{out}(s, h)$, 전략형으로 옮긴 게임은 [[strategies-in-extensive-form|전개형 게임의 전략과 결과]]의 것이고, 부분게임 완전 균형은 [[subgame-perfect-equilibrium|부분게임 완전 균형]]의 것이다.

**뒤를 정했을 때 가장 좋은 행동.** $s \in S$, $h \in H - E$이고 $i = c(h)$일 때
$$
\begin{aligned}
&M_s(h) = \{a \in \mathcal{A}(h) : \\
&\quad u_i(\operatorname{out}(s, hb)) \le u_i(\operatorname{out}(s, ha)) \\
&\quad (b \in \mathcal{A}(h))\}
\end{aligned}
$$
로 두자. 조건은 모든 $b \in \mathcal{A}(h)$에서 부등식이 성립한다는 것이다.

**동점을 가르는 순서.** $h \in H - E$마다 [[injective-surjective-bijective|단사]] $\nu_h : \mathcal{A}(h) \to \mathbb{Z}$를 하나씩 정한 것 $\nu$를 **동점을 가르는 순서**라 한다.

다음이 성립한다.

1. (존재) 모든 전개형 게임에는 부분게임 완전 균형이 있다. 따라서 전개형 게임을 전략형으로 옮긴 게임에는 순수 내시 균형이 있다.
2. (역진 귀납) $s \in S$, $h \in H - E$이면 $M_s(h)$는 공집합이 아닌 유한집합이고, $h$를 진앞부분으로 갖는 $H - E$의 원소에서의 $\hat{s}$의 값만으로 정해진다. 또 다음이 성립한다.
   - (i) $s$가 부분게임 완전 균형인 것은 정확히 모든 $h \in H - E$에서 $\hat{s}(h) \in M_s(h)$일 때이다.
   - (ii) 동점을 가르는 순서 $\nu$마다, 모든 $h \in H - E$에서 $\hat{s}(h)$가 $M_s(h)$의 원소 가운데 $\nu_h$의 값이 가장 작은 것인 $s \in S$가 정확히 하나 있다. 이 $s$는 부분게임 완전 균형이다.
   - (iii) 동점을 가르는 순서가 있고, 모든 부분게임 완전 균형은 어떤 $\nu$에 대해 (ii)의 $s$이다.
3. (하나뿐인 경우) 모든 $h \in H - E$에서, $e$를 $u_{c(h)}(e)$로 보내는 함수가 $h$를 앞부분으로 갖는 끝 이력 전체의 집합 위에서 단사이면 부분게임 완전 균형은 정확히 하나이다. 특히 모든 $i \in I$에서 $u_i$가 $E$ 위에서 단사이면 그렇다.
4. (두 사람 영합) $N = 2$이고 모든 $e \in E$에서 $u_2(e) = -u_1(e)$라 하자. $V : H \to \mathbb{R}$를 이력을 위치로 본 게임 $(H, \operatorname{Opt})$와 차례 함수 $c$, 결과 함수 $u_1$에서 [[zermelo-theorem|체르멜로 정리]]의 (1)이 정하는 위치의 값이라 하자.
   - (i) $s$가 부분게임 완전 균형이면 모든 $h \in H$에서 $u_1(\operatorname{out}(s, h)) = V(h)$이다.
   - (ii) $s$가 전략형으로 옮긴 게임의 순수 내시 균형이면 $u_1(\operatorname{out}(s, \varepsilon)) = V(\varepsilon)$이다.
:::

:::english
We write one extensive form game in the notation of that entry. The set of histories is $H$, the set of terminal histories $E$, the set of players $I = \{1, \dots, N\}$, the turn function $c$, and the payoffs $u_i$; also $\mathcal{A}(h)$ and $ha$ are as in that entry. The set $S$ of strategy profiles, $\hat{s}$, the outcome $\operatorname{out}(s, h)$, and the strategic form are as in the entry on strategies and outcomes in extensive form games, and subgame perfect equilibria are as in the entry on subgame perfect equilibria.

**Best actions given what follows.** For $s \in S$, $h \in H - E$, and $i = c(h)$ put
$$
\begin{aligned}
&M_s(h) = \{a \in \mathcal{A}(h) : \\
&\quad u_i(\operatorname{out}(s, hb)) \le u_i(\operatorname{out}(s, ha)) \\
&\quad (b \in \mathcal{A}(h))\} .
\end{aligned}
$$
The condition is that the inequality holds for every $b \in \mathcal{A}(h)$.

**Tie-breaking orders.** A choice $\nu$ of one injection $\nu_h : \mathcal{A}(h) \to \mathbb{Z}$ for each $h \in H - E$ is called a **tie-breaking order**.

The following hold.

1. (Existence) Every extensive form game has a subgame perfect equilibrium. Hence the strategic form of an extensive form game has a pure Nash equilibrium.
2. (Backward induction) If $s \in S$ and $h \in H - E$, then $M_s(h)$ is a nonempty finite set and is determined by the values of $\hat{s}$ at the elements of $H - E$ having $h$ as a proper prefix. Moreover, the following hold.
   - (i) The profile $s$ is a subgame perfect equilibrium exactly when $\hat{s}(h) \in M_s(h)$ for every $h \in H - E$.
   - (ii) For each tie-breaking order $\nu$ there is exactly one $s \in S$ such that for every $h \in H - E$ the action $\hat{s}(h)$ is the element of $M_s(h)$ with the least value of $\nu_h$. This $s$ is a subgame perfect equilibrium.
   - (iii) There is a tie-breaking order, and every subgame perfect equilibrium is the $s$ of (ii) for some $\nu$.
3. (Uniqueness) If for every $h \in H - E$ the function taking $e$ to $u_{c(h)}(e)$ is injective on the set of all terminal histories having $h$ as a prefix, then there is exactly one subgame perfect equilibrium. In particular this holds if $u_i$ is injective on $E$ for every $i \in I$.
4. (Two-person zero-sum games) Let $N = 2$ and $u_2(e) = -u_1(e)$ for every $e \in E$. Let $V : H \to \mathbb{R}$ be the value of a position given by (1) of Zermelo's theorem for the game $(H, \operatorname{Opt})$ whose positions are the histories, with the turn function $c$ and the outcome function $u_1$.
   - (i) If $s$ is a subgame perfect equilibrium, then $u_1(\operatorname{out}(s, h)) = V(h)$ for every $h \in H$.
   - (ii) If $s$ is a pure Nash equilibrium of the strategic form, then $u_1(\operatorname{out}(s, \varepsilon)) = V(\varepsilon)$.
:::

## 직관

맨 끝에서 한 걸음 앞인 이력을 봅시다. 무엇을 고르든 바로 끝나므로, 고르는 사람의 이득이 가장 큰 행동이 무엇인지 바로 알 수 있습니다. 그 행동을 적고, 그때의 이득을 그 이력에 옮겨 적습니다. 그러면 한 걸음 더 앞의 이력에서도 다음 이력마다 이득이 적혀 있으므로 같은 일을 할 수 있습니다. 처음 이력에 이를 때까지 되풀이하면 모든 이력에 행동이 하나씩 적힙니다. 이것이 역진 귀납입니다.

이렇게 얻은 프로필은 어느 이력에서도 한 번 벗어나서 이득을 늘릴 수 없게 골라졌으므로, 한 번 벗어나기 원리에 의해 부분게임 완전 균형입니다. (2)는 거꾸로도 말합니다. 부분게임 완전 균형은 모두 이 방법으로 나옵니다. 여럿이 나오는 것은 가장 큰 이득을 주는 행동이 여럿이어서 어느 것을 적을지 갈릴 때뿐입니다. $\nu$는 그런 동점에서 어느 것을 적을지를 미리 정해 둔 것입니다.

동점은 고르는 사람에게는 상관이 없지만 다른 사람에게는 상관이 있을 수 있습니다. 그래서 동점이 있으면 부분게임 완전 균형마다 이득이 다를 수 있습니다. 두 사람 영합이면 그럴 수 없습니다. 고르는 사람에게 같으면 상대에게도 같기 때문입니다. (4)는 그때 옮겨 적는 수가 체르멜로 정리에서 위로 옮겨 적던 수 $V$와 같은 것이라고 말합니다.

(1)의 둘째 문장은 전략형 게임 전체로 보면 특별한 일입니다. 동전 맞추기처럼 순수 내시 균형이 없는 전략형 게임이 있기 때문입니다. 그런 게임은 전개형 게임을 옮겨서 얻을 수 없습니다.

## 증명

:::idea
동점을 가르는 순서를 정해 두면, 이력마다의 결과를 끝에서부터 재귀로 정할 수 있다. 그 재귀가 준 행동을 모으면 프로필이 되고, 한 번 벗어나기 원리가 그것이 부분게임 완전 균형임을 말해 준다. 거꾸로 부분게임 완전 균형이 주어지면 그 프로필이 고른 행동을 맨 앞에 놓는 순서를 만든다.
:::

:::hint
$M_s(h)$를 정하는 데 $\hat{s}(h)$ 자신이 쓰이지 않는다는 것을 확인해 보세요. $\operatorname{out}(s, hb)$는 어떤 이력에서의 $\hat{s}$의 값에 달려 있나요?
:::

:::hint
(4)의 (i)에서 $h$를 $u_1(\operatorname{out}(s, h))$로 보내는 함수가 $V$를 정하는 식을 만족하는지 보세요. 그 식을 만족하는 함수는 하나뿐입니다.
:::

:::proof
**(2)의 첫 문장과 (i)** $i = c(h)$라 하자. $\mathcal{A}(h)$는 전개형 게임의 (1)에 의해 유한집합이고 $h \notin E$이므로 공집합이 아니다. $b$를 $u_i(\operatorname{out}(s, hb))$로 보내는 함수의 치역은 [[image-of-finite-set|유한집합의 상]]의 1에 의해 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 1에 의해 최댓값이 있고, $M_s(h)$는 그 최댓값을 주는 행동 전체이다. 따라서 $M_s(h)$는 공집합이 아니고 유한집합 $\mathcal{A}(h)$의 부분집합이다. $b \in \mathcal{A}(h)$일 때 전개형 게임의 전략과 결과의 (5)의 (i)에 의해 $\operatorname{out}(s, hb)$는 $hb$를 앞부분으로 갖는 $H - E$의 원소에서의 $\hat{s}$의 값만으로 정해지고, 그런 원소는 $h$를 진앞부분으로 갖는다.

$\operatorname{out}(s, h) = \operatorname{out}(s, h\hat{s}(h))$이므로, $\hat{s}(h) \in M_s(h)$라는 것은 모든 $b \in \mathcal{A}(h)$에서 $u_i(\operatorname{out}(s, hb)) \le u_i(\operatorname{out}(s, h))$라는 것이다. 부분게임 완전 균형의 (2)에 의해 (i)이 나온다.

**(2)의 (ii)** 이력을 위치로 본 게임에서 다음과 같이 재귀로 $g : H \to E$를 정한다. $h \in E$이면 $g(h) = h$이다. $h \notin E$이면, $u_{c(h)}(g(hb))$가 가장 큰 $b \in \mathcal{A}(h)$ 가운데 $\nu_h(b)$가 가장 작은 것을 $f(h)$라 하고 $g(h) = g(hf(h))$이다. 가장 큰 값을 주는 $b$ 전체는 위와 같은 까닭으로 공집합이 아닌 유한집합이고, $\nu_h$가 단사이므로 $f(h)$는 정확히 하나이다. $f(h)$와 $g(h)$는 $h$와 $g|_{\operatorname{Opt}(h)}$만으로 정해지므로 [[finite-position-game|번갈아 두는 유한한 게임]]의 (3)에 의해 이런 $g$는 정확히 하나 있고, 함수 $f : H - E \to \mathcal{A}$도 정해진다.

모든 $h$에서 $f(h) \in \mathcal{A}(h)$이므로 전개형 게임의 전략과 결과의 (2)에 의해 $\hat{s} = f$인 $s \in S$가 정확히 하나 있다. $g$는 $h \in E$에서 $h$이고 $h \notin E$에서 $g(h\hat{s}(h))$이므로, 같은 항목의 (3)의 유일성에 의해 모든 $h$에서 $g(h) = \operatorname{out}(s, h)$이다. 그러므로 $f(h)$를 정한 방법은 $\hat{s}(h)$가 $M_s(h)$의 원소 가운데 $\nu_h$의 값이 가장 작은 것이라는 말이다.

$r \in S$도 이 조건을 만족한다고 하자. $\operatorname{out}(r, \cdot)$은 $h \in E$에서 $h$이고, $h \notin E$에서는 $u_{c(h)}(\operatorname{out}(r, hb))$가 가장 큰 $b$ 가운데 $\nu_h(b)$가 가장 작은 것 $\hat{r}(h)$에 대해 $\operatorname{out}(r, h\hat{r}(h))$이다. 곧 $g$를 정하는 재귀를 만족하므로 $\operatorname{out}(r, \cdot) = g$이고, $\hat{r}(h)$도 $f(h)$와 같다. 따라서 $r = s$이다. (i)에 의해 $s$는 부분게임 완전 균형이다.

**(2)의 (iii)** $\varepsilon$이 아닌 이력을 그 맨 끝 기호로 보내는 함수의 치역을 $B$라 하면 $B$는 유한집합이고 모든 $\mathcal{A}(h)$는 $B$의 부분집합이다. $B$의 원소를 서로 다르게 $b_1, \dots, b_m$으로 늘어놓고 $\kappa(b_k) = k$로 두면, $\kappa$를 $\mathcal{A}(h)$로 제한한 것들은 동점을 가르는 순서이다. $s$가 부분게임 완전 균형이라 하자. $h \in H - E$마다 $\nu_h(\hat{s}(h)) = 0$, $a \in \mathcal{A}(h)$, $a \ne \hat{s}(h)$에서 $\nu_h(a) = \kappa(a)$로 정하면 $\kappa$의 값이 $1$ 이상이므로 $\nu_h$는 단사이다. (i)에 의해 $\hat{s}(h) \in M_s(h)$이고 $\nu_h$의 값이 $0$으로 가장 작으므로 $s$는 이 $\nu$에 대한 (ii)의 프로필이다.

**(1)** (2)의 (iii)에 의해 동점을 가르는 순서가 있고 (ii)에 의해 부분게임 완전 균형이 있다. 부분게임 완전 균형의 (1)에 의해 그것은 전략형으로 옮긴 게임의 순수 내시 균형이다.

**(3)** (1)에 의해 있다. $s$, $r$이 부분게임 완전 균형이라 하고, $\operatorname{out}(s, h) = \operatorname{out}(r, h)$인 $h \in H$ 전체의 집합을 $P$라 하자. $h \in E$이면 $h \in P$이다. $h \in H - E$이고 모든 $b \in \mathcal{A}(h)$에서 $hb \in P$라 하자. $i = c(h)$이고 $e_b = \operatorname{out}(s, hb) = \operatorname{out}(r, hb)$라 하면 $M_s(h) = M_r(h)$이다. $b \ne b'$이면 $e_b$와 $e_{b'}$은 $\operatorname{len}(h) + 1$번째 기호가 다르므로 서로 다른 끝 이력이고 둘 다 $h$를 앞부분으로 가지므로, 가정에 의해 $u_i(e_b) \ne u_i(e_{b'})$이다. 따라서 $M_s(h)$의 원소는 하나뿐이고, (2)의 (i)에 의해 $\hat{s}(h)$와 $\hat{r}(h)$는 모두 그 원소 $a$이다. 그러면 $\operatorname{out}(s, h) = e_a = \operatorname{out}(r, h)$이므로 $h \in P$이다. 위치에 대한 귀납에 의해 $P = H$이고, 같은 논법으로 모든 $h \in H - E$에서 $\hat{s}(h) = \hat{r}(h)$이므로 $s = r$이다. 모든 $u_i$가 $E$ 위에서 단사이면 그 부분집합 위에서도 단사이므로 둘째 문장이 나온다.

**(4)** (i) $W(h) = u_1(\operatorname{out}(s, h))$라 하자. $h \in E$이면 $W(h) = u_1(h)$이다. $h \in H - E$라 하자. $\hat{s}(h) \in M_s(h)$이고 $W(h) = W(h\hat{s}(h))$이다. $c(h) = 1$이면 $W(h)$는 $b \in \mathcal{A}(h)$에서의 $W(hb)$ 가운데 가장 크다. $c(h) = 2$이면 $-W(h)$가 $-W(hb)$ 가운데 가장 크므로 $W(h)$는 $W(hb)$ 가운데 가장 작다. $\operatorname{Opt}(h) = \{hb : b \in \mathcal{A}(h)\}$이므로 $W$는 체르멜로 정리의 (1)에서 $V$를 정하는 식을 만족하고, 그런 함수는 하나뿐이므로 $W = V$이다.

(ii) 가정에 의해 전략형으로 옮긴 게임은 [[strategic-form-game|두 사람 영합 게임]]이다. (1)에 의해 부분게임 완전 균형 $r$이 있고, $r$도 순수 내시 균형이다. [[pure-nash-equilibrium|최적 대응과 순수 내시 균형]]의 (6)의 (i)에 의해 두 순수 내시 균형에서 사람 $1$의 이득이 같으므로 $u_1(\operatorname{out}(s, \varepsilon)) = u_1(\operatorname{out}(r, \varepsilon)) = V(\varepsilon)$이다.
:::

## 예시와 반례

:::example[세 사람이 차례로 고르는 게임을 뒤에서부터 풀기]
전개형 게임의 예시 '세 사람이 차례로 고르는 게임'을 그 표의 이득으로 풉니다. 괄호 안은 $(u_1, u_2, u_3)$입니다.

- $\langle 1, 2 \rangle$에서 사람 $1$: $1$이면 $-1$, $2$이면 $1$이므로 $2$를 적고 $(1, 0, 2)$를 옮겨 적습니다.
- $\langle 1 \rangle$에서 사람 $2$: $1$이면 $1$, $2$이면 방금 옮겨 적은 $0$이므로 $1$을 적고 $(2, 1, 0)$을 옮겨 적습니다.
- $\langle 2 \rangle$에서 사람 $3$: $1$, $4$, $3$ 가운데 $4$가 가장 크므로 $2$를 적고 $(0, 2, 4)$를 옮겨 적습니다.
- $\varepsilon$에서 사람 $1$: $1$이면 $2$, $2$이면 $0$이므로 $1$을 적습니다.

결과는 $\langle 1, 1 \rangle$이고 이득은 $(2, 1, 0)$입니다. 동점이 한 번도 없었고, $u_1$의 여섯 값이 모두 다르고 $\langle 1 \rangle$ 뒤에서 $u_2$의 값 $1, 3, 0$과 $\langle 2 \rangle$ 뒤에서 $u_3$의 값 $1, 4, 3$도 서로 다르므로 (3)에 의해서도 부분게임 완전 균형은 이것 하나뿐입니다. 사람 $1$의 이득이 가장 큰 끝 이력은 $\langle 2, 3 \rangle$이지만, 거기로 가려면 사람 $3$이 자기 이득이 $4$가 아니라 $3$인 행동을 골라야 합니다.
:::

:::example[행렬의 행과 열을 차례로 고르기]
$A = \begin{pmatrix} 4 & 1 \\ 0 & 3 \end{pmatrix}$이고, 사람 $1$이 행 $i$를 고른 뒤 사람 $2$가 그것을 보고 열 $k$를 골라 $u_1 = a_{i,k}$, $u_2 = -a_{i,k}$가 된다고 합시다. 행 $1$ 뒤에는 $1$이, 행 $2$ 뒤에는 $0$이 옮겨 적히므로 $V(\varepsilon) = 1$입니다. 행마다의 최솟값 가운데 가장 큰 것입니다.

차례를 바꾸어 사람 $2$가 열을 먼저 고르고 사람 $1$이 그것을 보고 행을 고르면, 열 $1$ 뒤에는 $4$, 열 $2$ 뒤에는 $3$이 옮겨 적히므로 $V(\varepsilon) = 3$입니다. 같은 행렬이라도 먼저 고르는 사람에 따라 값이 다릅니다. 영합인 이 게임에서는 두 사람 모두 나중에 고를 때의 이득이 더 큽니다.
:::

:::counterexample[동점 때문에 이득이 다른 부분게임 완전 균형이 둘인 게임]
사람 $1$이 $1$을 고르면 이득 $(1, 0)$으로 끝나고, $2$를 고르면 사람 $2$가 $1$을 골라 $(0, 5)$로, 또는 $2$를 골라 $(2, 5)$로 끝난다고 합시다. 사람 $2$에게는 두 행동의 이득이 모두 $5$여서 $M_s(\langle 2 \rangle) = \{1, 2\}$입니다. 사람 $2$가 $1$을 적으면 사람 $1$은 $1$을 골라 이득이 $(1, 0)$이고, 사람 $2$가 $2$를 적으면 사람 $1$은 $2$를 골라 $(2, 5)$입니다. 부분게임 완전 균형은 이 둘이고 두 사람의 이득이 모두 다릅니다. (3)의 가정은 $\langle 2 \rangle$에서 깨집니다.
:::

:::counterexample[동전 맞추기의 표]
$A = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$일 때 행렬 $A$, $-A$로 적은 전략형 게임에는 순수 내시 균형이 없습니다. (1)에 의해 이 게임은 어떤 전개형 게임을 전략형으로 옮긴 게임도 아니고, 그런 게임에서 전략의 이름만 바꾸어 얻을 수도 없습니다.
:::

## 역사와 맥락

Apt 와 Simon 은 모든 유한한 전개형 게임에 부분게임 완전 균형이 있다는 따름정리에 H. W. Kuhn 의 1950년 논문을 출처로 적습니다.

## 확인 질문

:::check[(3)의 조건이 성립하지 않으면 부분게임 완전 균형은 반드시 여럿입니까?]
아닙니다. 사람 $1$이 $1$을 고르면 $(1, 0)$으로 끝나고, $2$를 고르면 사람 $2$가 $1$을 골라 $(1, 0)$으로, 또는 $2$를 골라 $(3, 1)$로 끝난다고 합시다. $u_1$이 끝 이력 $\langle 1 \rangle$과 $\langle 2, 1 \rangle$에서 같은 값 $1$을 가지므로 $h = \varepsilon$에서 (3)의 조건이 깨집니다. 그러나 사람 $2$는 $\langle 2 \rangle$에서 $2$를 골라야 하고, 그러면 사람 $1$은 $1$과 $3$ 가운데 $3$을 고르므로 부분게임 완전 균형은 하나뿐입니다. 고르는 사람에게 실제로 견주게 되는 이득 사이에 동점이 없으면 됩니다.
:::

:::check[역진 귀납으로 얻은 결과보다 모든 사람의 이득이 더 큰 끝 이력이 있을 수 있습니까?]
있을 수 있습니다. 사람 $1$이 $1$을 고르면 $(1, 1)$로 끝나고, $2$를 고르면 사람 $2$가 $1$을 골라 $(0, 3)$으로, 또는 $2$를 골라 $(2, 2)$로 끝난다고 합시다. 사람 $2$는 $\langle 2 \rangle$에서 $1$을 고르고, 그래서 사람 $1$은 $1$을 골라 이득이 $(1, 1)$입니다. 끝 이력 $\langle 2, 2 \rangle$에서는 두 사람의 이득이 모두 $2$입니다.
:::
