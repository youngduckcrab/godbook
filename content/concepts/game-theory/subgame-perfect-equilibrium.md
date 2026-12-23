---
title: 부분게임 완전 균형
title_en: Subgame Perfect Equilibria
aliases: [부분게임 완전 균형, 부분게임 완전 내시 균형, 한 번 벗어나기 원리, 전개형 게임의 부분게임 완전 균형, subgame perfect equilibrium, subgame perfect Nash equilibrium, one-shot deviation principle, one deviation property]
kind: theorem
field: game-theory
msc: ["91A18", "91A11"]
level: undergrad
summary: 전개형 게임의 전략 프로필이 처음부터가 아니라 어느 이력에서 시작해도 한 사람이 혼자 바꾸어 이득을 늘릴 수 없는 것이면 부분게임 완전 균형이라 한다. 부분게임마다 순수 내시 균형이라는 것과 같다는 것, 한 이력에서 한 번만 바꾸는 경우를 모두 살피면 충분하다는 한 번 벗어나기 원리, 첫 행동 뒤의 부분게임으로 나누는 판정을 증명하고, 순수 내시 균형이지만 부분게임 완전 균형이 아닌 프로필을 보인다.
requires: [string-of-symbols, finite-position-game, pure-nash-equilibrium, extensive-form-game, strategies-in-extensive-form]
proof: full
sources:
  - ref: apt-simon-extensive-games
    loc: "5.1 Definition and examples, p.15–16; 5.2 Backward induction, Lemma 8, Corollary 9, p.18"
    checked: original
    note: "출처는 모든 부분게임에서 내시 균형인 프로필을 부분게임 완전 균형이라 정의하고, 이 항목은 이력마다의 부등식으로 정의한 뒤 (1)에서 두 말이 같다는 것을 보인다. (2)의 한 번 벗어나기 원리는 Lemma 8 이고 출처의 이름은 'one deviation property' 이다. 출처는 증명을 적지 않고 다른 두 문헌을 가리킨다(p.18). (2)의 증명은 이 항목이 썼다. (3)은 Corollary 9 이다. 순수 내시 균형이지만 부분게임 완전 균형이 아닌 프로필의 예가 p.15 의 Example 8 과 p.16 에 있고 (4)가 같은 종류이다. 이 개념을 Selten 이 도입했다는 말은 p.15 에 있다. 예시 '표를 차례로 고르는 게임의 균형' 은 Example 5 (p.12)와 p.16 의 'Matching Pennies' 처럼 전략형 게임을 차례로 고르게 한 것이다."
  - ref: bonanno-game-theory
    loc: "3.4절 Subgame-perfect equilibrium, Definition 3.5, p.119; 2.4절 Relationship between backward induction and other solutions, p.76–77"
    checked: original
    note: "Definition 3.5 는 전체 게임과 모든 'proper subgame' 에서 내시 균형인 프로필로 정의하며, 앞의 선택을 다 알지 못하는 게임까지 다룬다. p.76–77 의 Figure 2.9 는 들어올지 말지를 먼저 고르는 게임에서 순수 내시 균형이 둘이고 그 가운데 하나만 뒤에서부터 정해 얻은 것인 예이고, (4)의 게임과 나무의 모양이 같고 이득의 수가 다르다. 출처는 그런 다른 하나를 'incredible threat' 이라는 말로 설명한다."
  - ref: knight-game-theory-course
    loc: "Chapter 8 - Subgame Perfection, Subgame perfect equilibria, Content/Chapter_08-Subgame_Perfection.md:81–134; Homework 3, Homework/Homework_3.md:23–33, Homework/Solution_3.md:81–143"
    checked: original
    note: "정의가 줄 85–91 에 있고, 이르지 않는 부분게임도 포함한다는 말이 줄 93 에 있다. 전략형으로 옮긴 표에서 내시 균형 셋을 찾고 그 가운데 하나만 부분게임 완전 균형임을 보이는 예가 줄 95–129 에 있다. Homework 3 의 3번도 순수 내시 균형 가운데 부분게임 완전 균형을 가리는 문제이다."
  - ref: knight-game-theory-class-site
    loc: "Subgame Perfection: worked solutions, Question 2 (b), Question 3 (b), src/solutions/subgame-perfection.md:98–136, 162–201"
    checked: original
    note: "Question 2 (b)의 게임은 (4)의 게임과 나무가 같고, 순수 내시 균형 둘 가운데 하나가 부분게임 완전 균형이 아님을 보인다. Question 3 (b)는 두 사람이 차례로 둘 가운데 하나씩 고르는 게임을 전략형으로 옮겨 순수 내시 균형을 모두 찾고 부분게임 완전 균형을 가리는 문제이고, 예시 '표를 차례로 고르는 게임의 균형' 과 같은 종류의 계산이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[extensive-form-game|전개형 게임]] 하나를 그 항목의 기호로 쓴다. 이력의 집합은 $H$, 끝 이력의 집합은 $E$, 사람의 집합은 $I$, 차례 함수는 $c$, 이득은 $u_i$이고 $\mathcal{A}(h)$와 $ha$도 그 항목의 것이다. 전략의 집합 $S_i$, 전략 프로필의 집합 $S$, $(\sigma, s_{-i})$, 결과 $\operatorname{out}(s, h)$, 전략형으로 옮긴 게임, 부분게임의 프로필 $s^h$는 [[strategies-in-extensive-form|전개형 게임의 전략과 결과]]의 것이고, 순수 내시 균형은 [[pure-nash-equilibrium|최적 대응과 순수 내시 균형]]의 것이다.

**부분게임 완전 균형.** $s \in S$가 이 전개형 게임의 **부분게임 완전 균형**(subgame perfect equilibrium)인 것은 정확히 모든 $h \in H$, 모든 $i \in I$, 모든 $\sigma \in S_i$에서
$$
\begin{aligned}
&u_i\bigl(\operatorname{out}((\sigma, s_{-i}), h)\bigr) \\
&\quad \le u_i\bigl(\operatorname{out}(s, h)\bigr)
\end{aligned}
$$
일 때이다.

다음이 성립한다. $s \in S$이다.

1. (부분게임마다의 순수 내시 균형) $s$가 부분게임 완전 균형인 것은 정확히 모든 $h \in H$에 대하여 $s^h$가 $h$에서 시작하는 부분게임을 전략형으로 옮긴 게임의 순수 내시 균형일 때이다. 이때 $s$는 처음 게임을 전략형으로 옮긴 게임의 순수 내시 균형이고, 모든 $h \in H$에서 $s^h$는 $h$에서 시작하는 부분게임의 부분게임 완전 균형이다.
2. (한 번 벗어나기 원리) $s$가 부분게임 완전 균형인 것은 정확히 모든 $h \in H - E$와 모든 $a \in \mathcal{A}(h)$에서
   $$
   \begin{aligned}
   &u_{c(h)}\bigl(\operatorname{out}(s, ha)\bigr) \\
   &\quad \le u_{c(h)}\bigl(\operatorname{out}(s, h)\bigr)
   \end{aligned}
   $$
   일 때이다.
3. (첫 행동으로 나누기) $\varepsilon \notin E$라 하자. $s$가 부분게임 완전 균형인 것은 정확히 다음 두 조건이 모두 성립할 때이다.
   - (i) 모든 $a \in \mathcal{A}(\varepsilon)$에서 $s^{\langle a \rangle}$는 $\langle a \rangle$에서 시작하는 부분게임의 부분게임 완전 균형이다.
   - (ii) $j = c(\varepsilon)$이라 하면 모든 $a \in \mathcal{A}(\varepsilon)$에서 $u_j(\operatorname{out}(s, \langle a \rangle)) \le u_j(\operatorname{out}(s, \varepsilon))$이다.
4. (순수 내시 균형이지만 부분게임 완전 균형이 아닌 프로필) $N = 2$이고 이력은 $\varepsilon$, $\langle 1 \rangle$, $\langle 2 \rangle$, $\langle 2, 1 \rangle$, $\langle 2, 2 \rangle$이며 $c(\varepsilon) = 1$, $c(\langle 2 \rangle) = 2$인 게임에서 $(u_1, u_2)$의 값을 $\langle 1 \rangle$에서 $(1, 3)$, $\langle 2, 1 \rangle$에서 $(0, 0)$, $\langle 2, 2 \rangle$에서 $(3, 1)$로 정하자. $\hat{s}(\varepsilon) = p$, $\hat{s}(\langle 2 \rangle) = q$인 프로필을 $(p, q)$로 적으면, 전략형으로 옮긴 게임의 순수 내시 균형은 정확히 $(1, 1)$과 $(2, 2)$이고 부분게임 완전 균형은 $(2, 2)$ 하나뿐이다.
:::

:::english
We write one extensive form game in the notation of that entry. The set of histories is $H$, the set of terminal histories $E$, the set of players $I$, the turn function $c$, and the payoffs $u_i$; also $\mathcal{A}(h)$ and $ha$ are as in that entry. The sets $S_i$ of strategies, the set $S$ of strategy profiles, $(\sigma, s_{-i})$, the outcome $\operatorname{out}(s, h)$, the strategic form, and the profile $s^h$ of a subgame are as in the entry on strategies and outcomes in extensive form games, and pure Nash equilibria are as in the entry on best responses and pure Nash equilibria.

**Subgame perfect equilibria.** A profile $s \in S$ is a **subgame perfect equilibrium** of this extensive form game exactly when for every $h \in H$, every $i \in I$, and every $\sigma \in S_i$
$$
\begin{aligned}
&u_i\bigl(\operatorname{out}((\sigma, s_{-i}), h)\bigr) \\
&\quad \le u_i\bigl(\operatorname{out}(s, h)\bigr) .
\end{aligned}
$$

The following hold. Here $s \in S$.

1. (Pure Nash equilibrium in every subgame) The profile $s$ is a subgame perfect equilibrium exactly when, for every $h \in H$, the profile $s^h$ is a pure Nash equilibrium of the strategic form of the subgame starting at $h$. In this case $s$ is a pure Nash equilibrium of the strategic form of the original game, and for every $h \in H$ the profile $s^h$ is a subgame perfect equilibrium of the subgame starting at $h$.
2. (One-shot deviation principle) The profile $s$ is a subgame perfect equilibrium exactly when for every $h \in H - E$ and every $a \in \mathcal{A}(h)$
   $$
   \begin{aligned}
   &u_{c(h)}\bigl(\operatorname{out}(s, ha)\bigr) \\
   &\quad \le u_{c(h)}\bigl(\operatorname{out}(s, h)\bigr) .
   \end{aligned}
   $$
3. (Splitting by the first action) Let $\varepsilon \notin E$. The profile $s$ is a subgame perfect equilibrium exactly when both of the following hold.
   - (i) For every $a \in \mathcal{A}(\varepsilon)$ the profile $s^{\langle a \rangle}$ is a subgame perfect equilibrium of the subgame starting at $\langle a \rangle$.
   - (ii) With $j = c(\varepsilon)$, we have $u_j(\operatorname{out}(s, \langle a \rangle)) \le u_j(\operatorname{out}(s, \varepsilon))$ for every $a \in \mathcal{A}(\varepsilon)$.
4. (A pure Nash equilibrium that is not subgame perfect) Let $N = 2$, let the histories be $\varepsilon$, $\langle 1 \rangle$, $\langle 2 \rangle$, $\langle 2, 1 \rangle$, $\langle 2, 2 \rangle$, and let $c(\varepsilon) = 1$ and $c(\langle 2 \rangle) = 2$. Let the values of $(u_1, u_2)$ be $(1, 3)$ at $\langle 1 \rangle$, $(0, 0)$ at $\langle 2, 1 \rangle$, and $(3, 1)$ at $\langle 2, 2 \rangle$. Write $(p, q)$ for the profile with $\hat{s}(\varepsilon) = p$ and $\hat{s}(\langle 2 \rangle) = q$. Then the pure Nash equilibria of the strategic form are exactly $(1, 1)$ and $(2, 2)$, and the only subgame perfect equilibrium is $(2, 2)$.
:::

## 직관

순수 내시 균형은 처음 이력에서만 따집니다. 모두가 자기 전략대로 하면 이르지 않는 이력에서는 무엇을 정해 두든 이득에 나타나지 않으므로, 거기서 그 사람 자신에게 손해인 행동을 적어 두어도 순수 내시 균형일 수 있습니다. (4)의 프로필 $(1, 1)$이 그렇습니다. 사람 $2$의 전략은 "이력 $\langle 2 \rangle$에 이르면 $1$을 고른다"이고, 그때 사람 $2$의 이득은 $0$입니다. 거기서 $2$를 고르면 $1$입니다. 사람 $1$이 처음에 $1$을 고르면 이 지시는 쓰이지 않으므로 처음 이력에서만 보면 흠이 드러나지 않습니다. 이런 전략을 문헌에서는 믿을 수 없는 위협이라 부르기도 합니다.

부분게임 완전 균형은 같은 부등식을 모든 이력에서 요구합니다. 어쩌다 어느 이력에 이르렀든 거기서부터 다시 보아도 혼자 바꾸어 이득을 늘릴 사람이 없다는 조건입니다.

모든 이력에서 모든 다른 전략과 견주려면 살펴야 할 것이 많습니다. 한 번 벗어나기 원리는 그 일을 크게 줄입니다. 이력 하나에서 행동 하나만 바꾸고 그 뒤로는 원래대로 하는 경우만 보면 됩니다. 여러 이력에서 한꺼번에 바꾸어 이득을 늘릴 수 있다면, 그 가운데 어딘가에서 한 번만 바꾸어도 이득이 느는 이력이 있다는 말입니다. 맨 뒤의 바꿈부터 하나씩 되돌린다고 생각하면 됩니다. 되돌릴 때마다 이득이 줄지 않습니다.

주의할 점은 "모든 이력에서"입니다. (4)의 $(1, 1)$은 처음 이력에서는 한 번 벗어나도 이득이 늘지 않습니다. $(1, 1)$이 부분게임 완전 균형이 아니라는 것은 이르지 않는 이력 $\langle 2 \rangle$에서 드러납니다.

## 증명

:::idea
(1)은 부분게임의 전략이 모두 처음 게임의 전략에서 $h$ 뒤를 오려 낸 것이라는 사실로 정의를 옮겨 적은 것이다. (2)의 어려운 쪽은 이력에 대한 귀납이다. 사람 $i$가 전략을 통째로 바꾸었을 때, 다음 이력부터는 바꾼 쪽이 나을 것이 없다는 귀납 가정에 지금 이력에서의 한 번 벗어나기 부등식을 이어 붙인다.
:::

:::hint
(2)에서 $h$가 사람 $i$의 차례가 아니면, 사람 $i$만 전략을 바꾼 프로필과 원래 프로필은 $h$에서 같은 행동을 고릅니다. 그러면 비교는 어느 이력으로 넘어갈까요?
:::

:::hint
(2)에서 $h$가 사람 $i$의 차례이고 바꾼 전략이 $a$를 고른다면, $\operatorname{out}(s, ha)$를 두 결과 사이에 끼워 넣어 보세요.
:::

:::proof
**(1)** $h \in H$라 하자. 전개형 게임의 전략과 결과의 (6)의 (i)에 의해, $h$에서 시작하는 부분게임에서 사람 $i$의 전략은 모두 어떤 $\sigma \in S_i$의 $\sigma^h$이고 $(\sigma^h, (s^h)_{-i}) = (\sigma, s_{-i})^h$이다. 같은 항목의 (6)의 (ii)에 의해 이 프로필과 $s^h$에서 사람 $i$의 이득은 $u_i(\operatorname{out}((\sigma, s_{-i}), h))$와 $u_i(\operatorname{out}(s, h))$이다. 따라서 $s^h$가 순수 내시 균형이라는 것은 이 $h$에서 모든 $i$와 $\sigma$에 대해 정의의 부등식이 성립한다는 것이다.

$s$가 부분게임 완전 균형이라 하자. $h = \varepsilon$이면 부분게임은 처음 게임이고 $s^\varepsilon = s$이므로 둘째 주장이 나온다. $h \in H$이고 $t$가 $h$에서 시작하는 부분게임의 이력이면, 그 부분게임의 $t$에서 시작하는 부분게임은 처음 게임의 $ht$에서 시작하는 부분게임이고 $(s^h)^t = s^{ht}$이다. 이것은 순수 내시 균형이므로 $s^h$는 부분게임 완전 균형이다.

**(2)** $s$가 부분게임 완전 균형이고 $h \in H - E$, $a \in \mathcal{A}(h)$, $i = c(h)$라 하자. 전개형 게임의 전략과 결과의 (5)의 (ii)에 의해 $\operatorname{out}((\sigma, s_{-i}), h) = \operatorname{out}(s, ha)$인 $\sigma \in S_i$가 있으므로 정의의 부등식이 적힌 부등식이다.

거꾸로 적힌 부등식이 모두 성립한다고 하자. $i \in I$, $\sigma \in S_i$를 잡고 $r = (\sigma, s_{-i})$라 하자. $u_i(\operatorname{out}(r, h)) \le u_i(\operatorname{out}(s, h))$인 $h \in H$ 전체의 집합을 $P$라 하자. $h \in H$이고 모든 $a \in \mathcal{A}(h)$에서 $ha \in P$라 하자. $h \in E$이면 두 결과가 모두 $h$이므로 $h \in P$이다. $h \notin E$이면 $a = \hat{r}(h)$로 두자. 귀납 가정에 의해
$$
\begin{aligned}
u_i(\operatorname{out}(r, h)) &= u_i(\operatorname{out}(r, ha)) \\
&\le u_i(\operatorname{out}(s, ha))
\end{aligned}
$$
이다. $c(h) \ne i$이면 전개형 게임의 전략과 결과의 (2)에 의해 $a = \hat{s}(h)$이고 $\operatorname{out}(s, ha) = \operatorname{out}(s, h)$이다. $c(h) = i$이면 가정에 의해 $u_i(\operatorname{out}(s, ha)) \le u_i(\operatorname{out}(s, h))$이다. 어느 경우에나 $h \in P$이다. 이력을 위치로 본 게임(전개형 게임의 (2))에서 위치에 대한 귀납([[finite-position-game|번갈아 두는 유한한 게임]]의 (2))에 의해 $P = H$이다. $i$와 $\sigma$는 임의이므로 $s$는 부분게임 완전 균형이다.

**(3)** (2)의 부등식을 $h = \varepsilon$인 것과 나머지로 나누자. $h = \varepsilon$인 것은 (ii)이다. $\varepsilon$이 아닌 $h \in H - E$는 [[string-of-symbols|기호열]]의 (4)의 (ii)에 의해 $h = \langle a \rangle \frown t$로 하나로 적히고, $a \in \mathcal{A}(\varepsilon)$이며 $t$는 $\langle a \rangle$에서 시작하는 부분게임의 끝 이력이 아닌 이력이다. 거꾸로 그런 $a$와 $t$는 모두 이렇게 나온다. 전개형 게임의 전략과 결과의 (6)의 (ii)에 의해 $h$에서의 (2)의 부등식은 $s^{\langle a \rangle}$에 대한 $t$에서의 (2)의 부등식이다. 따라서 $\varepsilon$이 아닌 $h$에서의 부등식이 모두 성립하는 것은, 부분게임에 (2)를 쓰면, 정확히 (i)이 성립할 때이다.

**(4)** 결과는 $(1, 1)$과 $(1, 2)$에서 $\langle 1 \rangle$, $(2, 1)$에서 $\langle 2, 1 \rangle$, $(2, 2)$에서 $\langle 2, 2 \rangle$이다. $(1, 1)$에서 사람 $1$이 바꾸면 이득이 $1$에서 $0$이 되고 사람 $2$가 바꾸면 $3$ 그대로이다. $(2, 2)$에서 사람 $1$이 바꾸면 $3$에서 $1$이, 사람 $2$가 바꾸면 $1$에서 $0$이 된다. $(1, 2)$에서는 사람 $1$이 바꾸어 $1$에서 $3$이 되고, $(2, 1)$에서는 사람 $1$이 바꾸어 $0$에서 $1$이 된다. 따라서 순수 내시 균형은 $(1, 1)$과 $(2, 2)$이다.

$(1, 1)$에서는 이력 $\langle 2 \rangle$에서 $u_2(\operatorname{out}(s, \langle 2, 2 \rangle)) = 1 > 0 = u_2(\operatorname{out}(s, \langle 2 \rangle))$이므로 (2)에 의해 부분게임 완전 균형이 아니다. $(2, 2)$에서는 $\langle 2 \rangle$에서 $0 \le 1$, $\varepsilon$에서 $1 \le 3$이므로 (2)에 의해 부분게임 완전 균형이다. (1)에 의해 순수 내시 균형이 아닌 프로필은 부분게임 완전 균형이 아니다.
:::

## 예시와 반례

:::example[표를 차례로 고르는 게임의 균형]
전개형 게임의 전략과 결과의 예시 '표를 차례로 고르는 게임'을 봅시다. 사람 $2$의 전략을 행 $1$, $2$에 대한 답의 짝 $k_1, k_2$로 적습니다. 그 표에서 순수 내시 균형은 셋입니다.

- 행 $1$과 $1, 1$: 이득 $3, 1$
- 행 $1$과 $1, 2$: 이득 $3, 1$
- 행 $2$와 $2, 2$: 이득 $1, 2$

(2)로 확인하면, 이력 $\langle 1 \rangle$에서 사람 $2$의 이득은 $1$을 고를 때 $1$, $2$를 고를 때 $0$이고, $\langle 2 \rangle$에서는 $1$을 고를 때 $0$, $2$를 고를 때 $2$입니다. 그래서 부분게임 완전 균형에서는 $k_1 = 1$, $k_2 = 2$일 수밖에 없고, 처음 이력에서 행 $1$의 이득 $3$이 행 $2$의 이득 $1$보다 큽니다. 부분게임 완전 균형은 둘째 것 하나뿐입니다. 첫째 것은 부분게임 완전 균형과 결과가 같지만 $\langle 2 \rangle$에서의 행동이 다릅니다.
:::

:::example[처음 이력이 끝 이력인 게임의 균형]
$H = \{\varepsilon\}$이면 프로필은 하나뿐이고, (2)의 조건에 나오는 $h \in H - E$가 없으므로 그 프로필은 부분게임 완전 균형입니다. 정의로 보아도 양변이 모두 $u_i(\varepsilon)$입니다.
:::

:::counterexample[한 사람뿐인 게임에서 순수 내시 균형이지만 부분게임 완전 균형이 아닌 전략]
$N = 1$이고 이력은 $\varepsilon$, $\langle 1 \rangle$, $\langle 2 \rangle$, $\langle 2, 1 \rangle$, $\langle 2, 2 \rangle$, 이득은 $u_1(\langle 1 \rangle) = 5$, $u_1(\langle 2, 1 \rangle) = 0$, $u_1(\langle 2, 2 \rangle) = 1$이라 합시다. 처음에 $1$을 고르고 $\langle 2 \rangle$에서 $1$을 고르는 전략의 이득은 $5$이고 이보다 큰 이득은 없으므로 순수 내시 균형입니다. 그러나 $\langle 2 \rangle$에서 $2$로 바꾸면 거기서부터의 이득이 $0$에서 $1$로 늘므로 부분게임 완전 균형이 아닙니다. 상대가 없어도 일어나는 일입니다.
:::

:::counterexample[처음 이력에서만 한 번 벗어나 본 경우]
(4)의 프로필 $(1, 1)$은 처음 이력에서 (2)의 부등식을 만족합니다. 다른 행동 $2$를 고르면 $u_1(\operatorname{out}(s, \langle 2 \rangle)) = 0 \le 1$입니다. $s$대로 할 때 지나는 이력 가운데 끝 이력이 아닌 것은 $\varepsilon$뿐이므로, 지나는 이력에서만 (2)의 부등식을 확인해서는 부분게임 완전 균형인지 알 수 없습니다.
:::

## 역사와 맥락

Apt 와 Simon 은 부분게임 완전 균형을 Reinhard Selten 이 1965년 논문에서 도입했다고 적습니다.

## 확인 질문

:::check[부분게임 완전 균형 $s$에서 한 사람이 두 이력에서 한꺼번에 행동을 바꾸면 이득이 늘 수 있습니까?]
혼자 바꾸는 것이면 늘 수 없습니다. 정의의 $\sigma$는 $s(i)$와 여러 이력에서 다른 전략이어도 되기 때문입니다. (2)에서 확인하는 부등식은 한 이력에서만 바꾼 것이지만, 그것이 모든 이력에서 성립하면 정의의 부등식이 모두 따라 나옵니다. 두 사람이 함께 바꾸는 경우에 대해서는 아무것도 말하지 않습니다.
:::

:::check[부분게임 완전 균형 $s$에서 사람 $c(h)$가 아닌 다른 사람 $j$에 대해서도 $u_j(\operatorname{out}(s, ha)) \le u_j(\operatorname{out}(s, h))$입니까?]
그렇지 않을 수 있습니다. (4)의 $(2, 2)$는 부분게임 완전 균형이고 처음 이력에서 고르는 사람은 $1$입니다. $a = 1$이면 $u_2(\operatorname{out}(s, \langle 1 \rangle)) = 3$으로 $u_2(\operatorname{out}(s, \varepsilon)) = 1$보다 큽니다. (2)의 부등식은 그 이력에서 고르는 사람의 이득에 대한 것입니다.
:::
