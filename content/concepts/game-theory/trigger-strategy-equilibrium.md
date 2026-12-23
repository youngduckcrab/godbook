---
title: 방아쇠 전략
title_en: Trigger Strategies
aliases: [방아쇠 전략, 방아쇠 전략 프로필, 할인 인자의 문턱, 되풀이한 죄수의 딜레마, trigger strategy, grim trigger, repeated prisoner's dilemma]
kind: theorem
field: game-theory
msc: ["91A20"]
level: undergrad
summary: 정한 프로필이 지금까지 늘 골라졌으면 계속 그것을 고르고, 한 번이라도 어긋났으면 단계 게임의 순수 내시 균형을 끝없이 고르는 전략을 정의한다. 할인하는 되풀이 게임에서 이것이 부분게임 완전 균형인 것은 정확히 할인 인자가 이득으로 정해지는 문턱 이상일 때임을 증명하고, 죄수의 딜레마 꼴에서 문턱을 셈해 유한 번 되풀이할 때와 견준다.
requires: [string-of-symbols, strategic-form-game, pure-nash-equilibrium, strategic-form-examples, finitely-repeated-game, discounted-repeated-game, maximum-of-finite-set]
proof: full
sources:
  - ref: knight-game-theory-course
    loc: "Chapter 10 - Infinitely Repeated Games, Conditions for cooperation in Prisoner's Dilemmas, Content/Chapter_10_Infinetely_Repeated_Games.md:62–99; Folk theorem, :101–184"
    checked: original
    note: "방아쇠 전략은 출처의 'Folk Theorem for infinitely repeated games' 의 증명에 나오는 전략(줄 153–155)이고, 문턱의 식은 줄 177 의 것과 같은 꼴이다. 출처의 정리(줄 143)는 내시 균형의 이득보다 두 사람 모두 큰 모든 이득의 짝에 대한 것이지만, 증명(줄 151–182)은 매 단계에 같은 전략의 짝을 써서 그 이득이 나온다고 가정한 경우만 다룬다. 이 항목은 그 가운데 순수 전략 프로필 a 와 e 의 경우이고, 사람은 N명이다. 줄 72–82 는 문턱을 구할 때 상대가 처음부터 늘 배신하는 전략으로 바꾸는 경우만 견준다. 죄수의 딜레마의 이득이 3, 2, 1, 0 일 때 문턱이 1/2 이라는 것이 줄 80 에 있고, 예시 '문턱이 1/2인 죄수의 딜레마 꼴' 의 이득은 다른 수이지만 문턱이 같다. 반례 '상대가 벗어났을 때만 벌하는 전략' 은 줄 64–68 의 'Grudger' 이고, 그것이 부분게임 완전 균형이 아니라는 말과 셈이 줄 84–94 에 있다."
  - ref: knight-game-theory-class-site
    loc: "Repeated games: worked solutions, Question 1 (b)–(d), Question 2 (b), Question 3 (d)–(f), src/solutions/repeated-games.md:22–57, 111–142, 214–259"
    checked: original
    note: "Question 1 과 2 는 이득이 5, 3, 1, 0 인 죄수의 딜레마에서 상대가 'Grudger' 를 쓸 때 문턱이 1/2 임을 셈하고, 예시 '문턱이 1/2인 죄수의 딜레마 꼴' 과 이득의 수가 같다. Question 3 (d)–(f)는 배신의 이득 T 만 바꾸어 문턱 (T − 3)/(T − 1)을 얻는다. Question 2 (a)는 'Grudger' 를 상대가 배신할 때까지 협력하는 전략으로 적고, (b)(iii)은 벌하는 단계에서 두 사람이 모두 끝까지 배신한다고 보아 부분게임 완전 균형이라고 결론짓는다. 두 사람이 모두 벌로 옮겨 가는 것은 이 항목의 방아쇠 전략이고, 자기의 배신에는 벌하지 않는 전략은 반례 '상대가 벗어났을 때만 벌하는 전략' 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[strategic-form-game|전략형 게임]] 가운데 유한 게임 하나를 단계 게임으로 삼고 그 항목의 기호로 쓴다. 사람의 집합은 $I = \{1, \dots, N\}$, 전략의 집합은 $S_i$, 전략 프로필의 집합은 $S$, 이득 함수는 $u_i$이고 $s_{-i}$와 $(c, t)$도 그 항목의 것이다. $\theta$는 $0 < \theta < 1$인 실수이다. 할인 인자 $\theta$로 되풀이한 게임과 그 이력, 되풀이 전략 프로필 $f$와 $\hat{f}$, $\operatorname{play}(f, h)$, 이득 $V_i(f, h)$, 부분게임 완전 균형은 [[discounted-repeated-game|할인하는 되풀이 게임]]의 것이다. 이력은 $S$ 위의 [[string-of-symbols|기호열]]이고 $\varepsilon$은 빈 기호열이다.

$e \in S$가 단계 게임의 [[pure-nash-equilibrium|순수 내시 균형]]이고, $a \in S$가 모든 $i \in I$에서
$$
u_i(e) < u_i(a)
$$
를 만족한다고 하자.

**방아쇠 전략.** 이력 $h$가 $1 \le n \le \operatorname{len}(h)$인 모든 정수 $n$에서 $h(n) = a$를 만족하면 $h$를 **$a$만 나온 이력**이라 하자. $\varepsilon$도 $a$만 나온 이력이다. $h$가 $a$만 나온 이력이면 $\hat{f}(h) = a$이고 그렇지 않으면 $\hat{f}(h) = e$인 하나뿐인 $f$를 $a$와 $e$의 **방아쇠 전략 프로필**(trigger strategy profile)이라 하고, 사람 $i$의 전략 $f(i)$를 사람 $i$의 **방아쇠 전략**(trigger strategy)이라 한다.

$i \in I$에 대하여
$$
b_i = \max_{c \in S_i} u_i(c, a_{-i})
$$
로 두자([[maximum-of-finite-set|유한집합의 최댓값]]). 다음이 성립한다. $f$는 $a$와 $e$의 방아쇠 전략 프로필이다.

1. (이득) $h$가 $a$만 나온 이력이면 $\operatorname{play}(f, h)$의 값은 모두 $a$이고 $V_i(f, h) = u_i(a)$이다. 그렇지 않은 이력 $h$에서는 $\operatorname{play}(f, h)$의 값이 모두 $e$이고 $V_i(f, h) = u_i(e)$이다. 특히 처음 이력에서 $f$대로 하면 모든 단계에서 $a$가 골라진다.
2. (균형이 되는 조건) 다음 셋은 서로 동치이다.
   - (i) $f$는 할인 인자 $\theta$로 되풀이한 게임의 부분게임 완전 균형이다.
   - (ii) $f$는 할인 인자 $\theta$로 되풀이한 게임의 순수 내시 균형이다.
   - (iii) 모든 $i \in I$에서 $b_i - u_i(a) \le \theta\,(b_i - u_i(e))$이다.
3. (문턱) 모든 $i$에서 $u_i(e) < u_i(a) \le b_i$이다.
   $$
   \theta_0 = \max_{i \in I} \frac{b_i - u_i(a)}{b_i - u_i(e)}
   $$
   로 두면 $0 \le \theta_0 < 1$이고, (2)의 세 조건이 성립하는 것은 정확히 $\theta_0 \le \theta$일 때이다. $\theta_0 = 0$인 것은 정확히 $a$도 단계 게임의 순수 내시 균형일 때이다.
4. (죄수의 딜레마 꼴) 단계 게임이 $\alpha < \beta < \gamma < \delta$로 만든 [[strategic-form-examples|전략형 게임의 예]]의 (1)의 죄수의 딜레마 꼴이고 $a = (1, 1)$, $e = (2, 2)$라 하자. 그러면 위의 가정이 성립하고
   $$
   \theta_0 = \frac{\delta - \gamma}{\delta - \beta}
   $$
   이다.
5. (유한 번 되풀이할 때와의 차이) 단계 게임과 $a$, $e$가 (4)와 같다고 하자. 모든 자연수 $T$에서, $T$번 되풀이한 게임의 부분게임 완전 균형은 늘 $(2, 2)$를 고르는 것 하나뿐이다. $\theta_0 \le \theta$이면 할인 인자 $\theta$로 되풀이한 게임에는, 처음 이력에서 그대로 하면 모든 단계에서 $(1, 1)$이 골라지는 부분게임 완전 균형이 있다. 모든 $\theta$에서, 늘 $(2, 2)$를 고르는 것도 부분게임 완전 균형이다.
:::

:::english
We take a finite game among strategic form games as the stage game and write it in the notation of that entry. The set of players is $I = \{1, \dots, N\}$, the sets of strategies are $S_i$, the set of strategy profiles is $S$, the payoff functions are $u_i$, and $s_{-i}$ and $(c, t)$ are as in that entry. Let $\theta$ be a real number with $0 < \theta < 1$. The discounted repeated game with discount factor $\theta$, its histories, profiles $f$ of repeated game strategies and $\hat{f}$, $\operatorname{play}(f, h)$, the payoffs $V_i(f, h)$, and subgame perfect equilibria are as in the entry on discounted repeated games. Histories are strings over $S$, and $\varepsilon$ is the empty string.

Let $e \in S$ be a pure Nash equilibrium of the stage game, and let $a \in S$ satisfy
$$
u_i(e) < u_i(a)
$$
for every $i \in I$.

**Trigger strategies.** If a history $h$ satisfies $h(n) = a$ for every integer $n$ with $1 \le n \le \operatorname{len}(h)$, we say that $h$ is a **history with only $a$**. The history $\varepsilon$ is also a history with only $a$. The unique $f$ with $\hat{f}(h) = a$ if $h$ is a history with only $a$ and $\hat{f}(h) = e$ otherwise is called the **trigger strategy profile** of $a$ and $e$, and the strategy $f(i)$ of player $i$ is called the **trigger strategy** of player $i$.

For $i \in I$ let
$$
b_i = \max_{c \in S_i} u_i(c, a_{-i})
$$
(the maximum of a finite set). The following hold. Here $f$ is the trigger strategy profile of $a$ and $e$.

1. (Payoffs) If $h$ is a history with only $a$, then all values of $\operatorname{play}(f, h)$ are $a$ and $V_i(f, h) = u_i(a)$. For every other history $h$, all values of $\operatorname{play}(f, h)$ are $e$ and $V_i(f, h) = u_i(e)$. In particular, when $f$ is followed from the initial history, $a$ is chosen in every stage.
2. (Condition for an equilibrium) The following are equivalent.
   - (i) $f$ is a subgame perfect equilibrium of the discounted repeated game with discount factor $\theta$.
   - (ii) $f$ is a pure Nash equilibrium of the discounted repeated game with discount factor $\theta$.
   - (iii) For every $i \in I$ we have $b_i - u_i(a) \le \theta\,(b_i - u_i(e))$.
3. (Threshold) For every $i$ we have $u_i(e) < u_i(a) \le b_i$. If we put
   $$
   \theta_0 = \max_{i \in I} \frac{b_i - u_i(a)}{b_i - u_i(e)} ,
   $$
   then $0 \le \theta_0 < 1$, and the three conditions of (2) hold exactly when $\theta_0 \le \theta$. We have $\theta_0 = 0$ exactly when $a$ is also a pure Nash equilibrium of the stage game.
4. (Prisoner's dilemma form) Let the stage game have the prisoner's dilemma form of (1) of the entry on examples of strategic form games, built from $\alpha < \beta < \gamma < \delta$, and let $a = (1, 1)$ and $e = (2, 2)$. Then the assumptions above hold and
   $$
   \theta_0 = \frac{\delta - \gamma}{\delta - \beta} .
   $$
5. (Contrast with finitely many repetitions) Let the stage game, $a$, and $e$ be as in (4). For every natural number $T$ the only subgame perfect equilibrium of the $T$-fold repeated game always chooses $(2, 2)$. If $\theta_0 \le \theta$, the discounted repeated game with discount factor $\theta$ has a subgame perfect equilibrium such that $(1, 1)$ is chosen in every stage when it is followed from the initial history. For every $\theta$, always choosing $(2, 2)$ is also a subgame perfect equilibrium.
:::

## 직관

$a$는 모두에게 $e$보다 이득이 크지만 단계 게임의 순수 내시 균형이 아닐 수 있습니다. 그러면 누군가는 혼자 바꾸어 그 단계의 이득을 $u_i(a)$에서 $b_i$까지 늘릴 수 있습니다. 방아쇠 전략은 여기에 뒤의 일을 붙입니다. 한 번이라도 $a$가 아닌 것이 나오면 그 뒤로는 끝없이 $e$입니다.

이제 벗어나면 지금 얻는 것과 뒤에서 잃는 것을 견줄 수 있습니다. 벗어난 사람의 이득은 $(1 - \theta) b_i + \theta u_i(e)$이고, 벗어나지 않으면 $u_i(a)$입니다. 앞의 것이 뒤의 것 이하라는 부등식을 정리하면 (2)의 (iii)이 됩니다. $\theta$가 크면 뒤에서 잃는 것의 무게가 커져 부등식이 성립하고, 딱 문턱일 때는 두 이득이 같아 여전히 균형입니다.

벌을 주는 쪽도 살펴야 합니다. 벌이 시작된 이력에서 $e$를 고르는 것이 어떤 사람에게 손해라면 부분게임 완전 균형이 될 수 없습니다. 여기서는 $e$가 단계 게임의 순수 내시 균형이고 무엇을 고르든 뒤가 늘 $e$이므로 혼자 바꾸어 얻을 것이 없습니다. 이것은 $\theta$와 상관없이 성립하므로, 순수 내시 균형인 것과 부분게임 완전 균형인 것이 이 $f$에서는 같은 조건이 됩니다.

(5)는 끝이 정해져 있는지에 따라 결과가 달라진다는 것을 보입니다. 끝이 있으면 마지막 단계에는 벌할 뒤가 없고, 거기서부터 거슬러 올라가며 모든 단계가 $(2, 2)$로 정해집니다. 다만 끝이 없다고 해서 $(1, 1)$만 골라지는 것은 아닙니다. 늘 $(2, 2)$를 고르는 것도 부분게임 완전 균형으로 남아 있습니다.

## 증명

:::idea
(2)의 (iii)에서 (i)으로 가는 것은 할인하는 되풀이 게임의 한 번 벗어나기 원리로 한다. (ii)에서 (iii)으로는 첫 단계에서 $b_i$를 주는 전략으로 벗어나고 그 뒤로 $e(i)$를 고르는 전략 하나와 견준다.
:::

:::hint
$a$만 나온 이력 $h$에서 사람 $i$가 $a(i)$가 아닌 $c$를 고르면 다음 이력은 어떤 이력입니까? 거기서의 $V_i(f, \cdot)$은 (1)로 압니다.
:::

:::hint
(3)에서는 $b_i - u_i(e)$가 양수임을 먼저 확인한 뒤 (2)의 (iii)을 이 수로 나누어 보세요.
:::

:::proof
$a$만 나온 이력 $h$와 $q \in S$에 대하여, $hq$가 $a$만 나온 이력인 것은 정확히 $q = a$일 때이다. $a$만 나온 이력이 아닌 $h$를 앞부분으로 갖는 이력은 모두 $a$만 나온 이력이 아니다. 이 둘을 되풀이해 쓴다.

**(1)** $h$가 $a$만 나온 이력이면, 값이 모두 $a$인 함수 $t : \mathbb{N} \to S$에서 $h \frown \langle t(1), \dots, t(n-1) \rangle$은 $a$만 나온 이력이므로 $t(n) = a$는 거기서의 $\hat{f}$의 값이다. $\operatorname{play}(f, h)$는 이 조건을 만족하는 하나뿐인 함수이므로 $t$와 같다. $h$가 $a$만 나온 이력이 아니면 값이 모두 $e$인 함수로 같은 말을 한다. 이득은 할인하는 되풀이 게임의 (2)에서 나온다.

**(2)** (i)이면 (ii)인 것은 부분게임 완전 균형의 정의에서 $h = \varepsilon$인 경우이다.

(ii)가 성립한다고 하고 $i \in I$를 잡자. $u_i(c, a_{-i}) = b_i$인 $c \in S_i$를 하나 잡자. $c = a(i)$이면 $b_i = u_i(a)$이고 $b_i - u_i(e) > 0$이므로 $i$에서 (iii)의 부등식이 성립한다. $c \ne a(i)$라 하자. $\sigma(\varepsilon) = c$이고 $h \ne \varepsilon$에서 $\sigma(h) = e(i)$인 되풀이 전략 $\sigma$를 잡고 $r = (\sigma, f_{-i})$, $p = (c, a_{-i})$라 하자. $\hat{r}(\varepsilon) = p \ne a$이고, $\langle p \rangle$를 앞부분으로 갖는 이력 $h$에서 $\hat{r}(h) = (e(i), e_{-i}) = e = \hat{f}(h)$이다. 할인하는 되풀이 게임의 (3)과 (1)의 (ii), 그리고 위의 (1)에 의해
$$
\begin{aligned}
&V_i(r, \varepsilon) \\
&\quad = (1 - \theta)\,u_i(p) + \theta\,V_i(f, \langle p \rangle) \\
&\quad = (1 - \theta)\,b_i + \theta\,u_i(e)
\end{aligned}
$$
이다. $f$가 순수 내시 균형이므로 이것은 $V_i(f, \varepsilon) = u_i(a)$ 이하이고, 정리하면 $b_i - u_i(a) \le \theta\,(b_i - u_i(e))$이다.

(iii)이 성립한다고 하자. 한 번 벗어나기 원리(할인하는 되풀이 게임의 (4))의 부등식을 확인한다. $h$를 이력, $i \in I$, $c \in S_i$라 하자.

- $h$가 $a$만 나온 이력이라 하고 $p = (c, a_{-i})$라 하자. $c = a(i)$이면 $p = \hat{f}(h)$이므로 할인하는 되풀이 게임의 (3)에 의해 등호가 성립한다. $c \ne a(i)$이면 $p \ne a$이므로 (1)에 의해 $V_i(f, hp) = u_i(e)$이고
  $$
  \begin{aligned}
  &(1 - \theta)\,u_i(p) + \theta\,u_i(e) \\
  &\quad \le (1 - \theta)\,b_i + \theta\,u_i(e) \\
  &\quad = b_i - \theta\,(b_i - u_i(e)) \\
  &\quad \le u_i(a) = V_i(f, h)
  \end{aligned}
  $$
  이다.
- $h$가 $a$만 나온 이력이 아니라 하고 $p = (c, e_{-i})$라 하자. $hp$도 $a$만 나온 이력이 아니고, $e$가 단계 게임의 순수 내시 균형이므로 $u_i(p) \le u_i(e)$이다. 따라서
  $$
  \begin{aligned}
  &(1 - \theta)\,u_i(p) + \theta\,V_i(f, hp) \\
  &\quad \le (1 - \theta)\,u_i(e) + \theta\,u_i(e) \\
  &\quad = V_i(f, h)
  \end{aligned}
  $$
  이다.

그러므로 $f$는 부분게임 완전 균형이다.

**(3)** $b_i$는 $c = a(i)$에서의 값 $u_i(a)$ 이상이고 $u_i(e) < u_i(a)$이므로 $b_i - u_i(e) > 0$이다. $0 \le b_i - u_i(a) < b_i - u_i(e)$이므로 분수는 $0$ 이상 $1$ 미만이고, 유한 개의 최댓값인 $\theta_0$도 그렇다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1), (5)). (2)의 (iii)을 양수 $b_i - u_i(e)$로 나누면 모든 $i$에서 분수가 $\theta$ 이하라는 것이고, 이것은 정확히 $\theta_0 \le \theta$일 때이다. $\theta_0 = 0$인 것은 정확히 모든 $i$에서 $b_i = u_i(a)$일 때, 곧 모든 $i$와 $c \in S_i$에서 $u_i(c, a_{-i}) \le u_i(a)$일 때이다.

**(4)** 전략형 게임의 예의 (1)의 (i)에 의해 $(2, 2)$는 순수 내시 균형이고, 두 사람 모두 $u_i(e) = \beta < \gamma = u_i(a)$이다. 상대가 $1$을 고를 때 두 사람 모두 $1$의 이득은 $\gamma$, $2$의 이득은 $\delta$이므로 $b_i = \delta$이다.

**(5)** 첫 주장은 [[finitely-repeated-game|유한 번 되풀이하는 게임]]의 (4)의 (iii)이다. 둘째 주장은 (3)과 (1), 셋째 주장은 할인하는 되풀이 게임의 (5)이다.
:::

## 예시와 반례

:::example[문턱이 1/2인 죄수의 딜레마 꼴]
$(\alpha, \beta, \gamma, \delta) = (0, 1, 3, 5)$이면 $\theta_0 = \frac{5 - 3}{5 - 1} = \frac{1}{2}$입니다. 처음 단계에서 벗어나 $2$를 고르면 이득은 $5(1 - \theta) + \theta = 5 - 4\theta$이고, 벗어나지 않으면 $3$입니다.

- $\theta = \frac{1}{2}$이면 둘 다 $3$입니다. 벗어나도 늘지 않으므로 방아쇠 전략 프로필은 부분게임 완전 균형입니다.
- $\theta = \frac{3}{4}$이면 벗어날 때 $2$로 줄어듭니다.
- $\theta = \frac{1}{4}$이면 벗어날 때 $4$로 늘어나므로 순수 내시 균형도 아닙니다.
:::

:::example[세 사람의 기여 게임]
전략형 게임의 예의 (2)에서 $N = 3$, $c = \frac{1}{2}$이면 모두 $1$을 고를 때의 이득은 $\frac{1}{2}$, 하나뿐인 순수 내시 균형인 모두 $0$에서의 이득은 $0$입니다. 다른 두 사람이 $1$을 고를 때 혼자 $0$으로 바꾸면 이득이 $1$이므로 $b_i = 1$이고
$$
\theta_0 = \frac{1 - \frac{1}{2}}{1 - 0} = \frac{1}{2}
$$
입니다.
:::

:::counterexample[상대가 벗어났을 때만 벌하는 전략]
죄수의 딜레마 꼴에서 두 사람이 모두 "상대가 지금까지 늘 $1$을 골랐으면 $1$, 아니면 $2$"를 쓴다고 합시다. 처음 이력에서 이어 가면 늘 $(1, 1)$이 골라지는 것은 방아쇠 전략과 같습니다. 그러나 이력 $\langle (1, 2) \rangle$에서는 사람 $1$이 $2$를, 상대가 $1$을 골랐던 사람 $2$는 $1$을 고르게 됩니다. 그 단계의 프로필은 $(2, 1)$이고 그 뒤로는 늘 $(2, 2)$입니다. 사람 $2$의 이득은 $(1 - \theta)\alpha + \theta\beta$인데, 이 이력에서 $2$로 바꾸면 늘 $(2, 2)$가 되어 이득이 $\beta$입니다. $\alpha < \beta$이므로 어떤 $\theta$에서도 부분게임 완전 균형이 아닙니다. 방아쇠 전략은 누가 벗어났든 모두가 $e$로 옮겨 가므로 이런 일이 없습니다.
:::

:::counterexample[한 사람이라도 $u_i(e) < u_i(a)$가 아닌 경우]
$A = \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$로 적은 게임에서 $a = (1, 1)$, $e = (2, 2)$라 합시다. 전략 $2$가 사람 $1$에게 전략 $1$을 강하게 지배하고 $e$는 순수 내시 균형입니다. 사람 $1$에게는 $u_1(a) = u_1(e) = 1$이고 $b_1 = 2$입니다. (2)의 (iii)의 부등식은 $2 - 1 \le \theta\,(2 - 1)$이므로 $0 < \theta < 1$인 어떤 $\theta$에서도 성립하지 않습니다. 첫 단계에서 벗어난 이득은 $2(1 - \theta) + \theta = 2 - \theta > 1$입니다. 벌이 처음보다 나쁘지 않아 벗어난 이득을 상쇄하지 못합니다.
:::

## 확인 질문

:::check[(1)에 의해 $f$대로 하면 늘 $a$가 골라지므로 $e$를 고르는 이력에 이르지 않습니다. 그 이력에서의 행동을 $e$가 아닌 아무 프로필로 바꾸어도 됩니까?]
그렇지 않습니다. 벗어나는 것이 이득인지는 벗어난 뒤의 이력에서 무엇이 골라지는지에 달려 있습니다. 거기서도 $a$를 고르게 하면 $a$가 단계 게임의 순수 내시 균형이 아닐 때 벗어나서 잃는 것이 없어, 순수 내시 균형이 되지 않습니다. 또 그 이력에서 고르는 것 자체가 혼자 바꾸어 나아질 수 있으면 부분게임 완전 균형이 되지 않습니다.
:::

:::check[죄수의 딜레마 꼴에서 $\alpha$만 더 작게 바꾸면 문턱이 달라집니까?]
달라지지 않습니다. $\theta_0 = \frac{\delta - \gamma}{\delta - \beta}$에 $\alpha$가 나오지 않습니다. $\alpha$는 자기는 $1$, 상대는 $2$를 고를 때의 이득입니다. 방아쇠 전략 프로필에서 한 사람이 $a$만 나온 이력에서 벗어나면 그 사람의 이득은 $\delta$이고, 벌하는 이력에서 $1$로 벗어나면 $\alpha$를 얻는데 이것은 $\beta$보다 작기만 하면 됩니다.
:::
