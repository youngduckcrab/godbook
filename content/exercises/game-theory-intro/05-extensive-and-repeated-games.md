---
written_by: Claude
status: reviewed
sources:
  - ref: knight-game-theory-class-site
    loc: "Repeated games, Example questions, Question 4, src/topics/repeated-games.md:113–137 (한 번 벗어나면 정해진 수의 단계만 벌하고 돌아가는 전략의 문턱. 문제 '한 단계만 벌하는 전략'은 벌하는 단계에서 벗어나면 벌이 다시 시작되는 전략을 일반 이득으로 다룬다)"
added: 2026-12-23
---

:::exercise[동점이 하나 있는 두 사람 게임]
두 사람 전개형 게임의 끝 이력과 이득 $(u_1, u_2)$가 다음과 같다. 이력은 이 끝 이력들의 앞부분 전체이다.

| 끝 이력 | 이득 | 끝 이력 | 이득 |
|---|---|---|---|
| $\langle 1, 1, 1 \rangle$ | $(2, 3)$ | $\langle 2, 1 \rangle$ | $(1, 2)$ |
| $\langle 1, 1, 2 \rangle$ | $(4, 1)$ | $\langle 2, 2 \rangle$ | $(5, 2)$ |
| $\langle 1, 2 \rangle$ | $(3, 2)$ | $\langle 2, 3 \rangle$ | $(6, 0)$ |

$\varepsilon$과 $\langle 1, 1 \rangle$에서는 사람 $1$이, $\langle 1 \rangle$과 $\langle 2 \rangle$에서는 사람 $2$가 고른다.

1. 두 사람의 전략의 개수를 구하여라.
2. 부분게임 완전 균형을 모두 구하고 그 결과와 이득을 적어라.
3. 전략형으로 옮긴 게임에, 결과가 $\langle 1, 1, 2 \rangle$인 순수 내시 균형이 없음을 보여라.
:::

:::solution
**1.** [[strategies-in-extensive-form|전개형 게임의 전략과 결과]]의 (1)에 의해 $|S_1| = |\mathcal{A}(\varepsilon)| \cdot |\mathcal{A}(\langle 1, 1 \rangle)| = 2 \cdot 2 = 4$이고 $|S_2| = |\mathcal{A}(\langle 1 \rangle)| \cdot |\mathcal{A}(\langle 2 \rangle)| = 2 \cdot 3 = 6$이다.

**2.** [[backward-induction|역진 귀납]]의 (2)의 (i)에 의해, $s$가 부분게임 완전 균형인 것은 정확히 끝이 아닌 모든 이력 $h$에서 $\hat{s}(h) \in M_s(h)$일 때이다. 긴 이력부터 본다.

- $\langle 1, 1 \rangle$: 사람 $1$은 $2$와 $4$를 견주므로 $M_s = \{2\}$이다.
- $\langle 1 \rangle$: $1$을 고르면 결과가 $\langle 1, 1, 2 \rangle$이라 사람 $2$의 이득은 $1$이고, $2$를 고르면 $2$이다. $M_s = \{2\}$이다.
- $\langle 2 \rangle$: 사람 $2$의 이득은 차례로 $2, 2, 0$이므로 $M_s = \{1, 2\}$이다.
- $\varepsilon$: $1$을 고르면 결과가 $\langle 1, 2 \rangle$이고 사람 $1$의 이득은 $3$이다. $2$를 고르면, $\hat{s}(\langle 2 \rangle) = 1$일 때 $1$, $\hat{s}(\langle 2 \rangle) = 2$일 때 $5$이다. 따라서 $M_s$는 앞의 경우 $\{1\}$, 뒤의 경우 $\{2\}$이다.

그러므로 부분게임 완전 균형은 정확히 둘이다. 둘 다 $\hat{s}(\langle 1, 1 \rangle) = 2$, $\hat{s}(\langle 1 \rangle) = 2$이다. 하나는 $\hat{s}(\varepsilon) = 1$, $\hat{s}(\langle 2 \rangle) = 1$이고 결과는 $\langle 1, 2 \rangle$, 이득은 $(3, 2)$이다. 다른 하나는 $\hat{s}(\varepsilon) = 2$, $\hat{s}(\langle 2 \rangle) = 2$이고 결과는 $\langle 2, 2 \rangle$, 이득은 $(5, 2)$이다.

**3.** 프로필 $s$의 결과가 $\langle 1, 1, 2 \rangle$이면 $\hat{s}(\langle 1 \rangle) = 1$이고 사람 $2$의 이득은 $1$이다. 사람 $2$가 $\langle 1 \rangle$에서의 행동만 $2$로 바꾸면 결과는 $\langle 1, 2 \rangle$이 되고 이득은 $2$이다. 따라서 $s$는 [[pure-nash-equilibrium|순수 내시 균형]]이 아니다.
:::

:::exercise[이득에 순증가함수를 씌우기]
1. 전개형 게임의 이득이 $u_1, \dots, u_N$이고, 함수 $g_1, \dots, g_N : \mathbb{R} \to \mathbb{R}$가 순증가한다고 하자. 곧 $x < y$이면 $g_i(x) < g_i(y)$이다. 이득만 $g_i(u_i(e))$로 바꾼 전개형 게임의 부분게임 완전 균형이 처음 게임의 것과 같음을 보여라.
2. 단계 게임이 $(\alpha, \beta, \gamma, \delta) = (0, 1, 2, 3)$으로 만든 죄수의 딜레마 꼴이고 할인 인자가 $\theta = \frac{1}{2}$이라 하자. 단계 게임의 모든 이득 $x$를 $x^3$으로 바꾸면, $(1, 1)$과 $(2, 2)$의 방아쇠 전략 프로필이 부분게임 완전 균형인지가 달라짐을 보여라.
:::

:::solution
**1.** 이력, 차례 함수, 전략, 결과 $\operatorname{out}(s, h)$는 이득과 관계없이 정해지므로 두 게임에서 같다. $g_i$가 순증가하므로 실수 $x$, $y$에서 $x \le y$인 것은 정확히 $g_i(x) \le g_i(y)$일 때이다($y < x$이면 $g_i(y) < g_i(x)$이다). 따라서 [[subgame-perfect-equilibrium|부분게임 완전 균형]]의 정의에 나오는 부등식 하나하나가 두 게임에서 함께 성립하거나 함께 성립하지 않는다.

**2.** $x$를 $x^3$으로 보내는 함수는 순증가하고, 바꾼 단계 게임은 $(0, 1, 8, 27)$로 만든 죄수의 딜레마 꼴이다. [[trigger-strategy-equilibrium|방아쇠 전략]]의 (4)에 의해 문턱은 처음 게임에서
$$
\frac{3 - 2}{3 - 1} = \frac{1}{2}
$$
이고 바꾼 게임에서
$$
\frac{27 - 8}{27 - 1} = \frac{19}{26}
$$
이다. 같은 항목의 (3)에 의해 방아쇠 전략 프로필은 $\theta = \frac{1}{2}$일 때 처음 게임에서는 부분게임 완전 균형이고, $\frac{1}{2} < \frac{19}{26}$이므로 바꾼 게임에서는 아니다. 되풀이한 게임의 이득은 단계 이득을 더해 만든 수이고, 순증가함수는 합의 크기 비교를 지키지 않을 수 있다.
:::

:::exercise[행동 하나를 없앤 게임]
1. 두 사람 전개형 게임의 끝 이력과 이득 $(u_1, u_2)$가 $\langle 1 \rangle$에서 $(3, 1)$, $\langle 2, 1 \rangle$에서 $(0, 0)$, $\langle 2, 2 \rangle$에서 $(1, 2)$이고, $\varepsilon$에서는 사람 $2$가, $\langle 2 \rangle$에서는 사람 $1$이 고른다. 부분게임 완전 균형에서 사람 $1$의 이득을 구하여라. 이력 $\langle 2, 2 \rangle$를 없앤 게임에서도 구하여라.
2. 전개형 게임에서 $\varepsilon \notin E$이고 모든 $u_i$가 $E$ 위에서 단사라 하자. $j = c(\varepsilon)$이고 $B$가 $\mathcal{A}(\varepsilon)$의 공집합이 아닌 부분집합이라 하자. $\varepsilon$에서 고를 수 있는 행동을 $B$로 줄이고 $a \in B$마다 $\langle a \rangle$에서 시작하는 부분게임은 그대로 둔 게임에서, 하나뿐인 부분게임 완전 균형에서의 사람 $j$의 이득이 처음 게임에서의 것 이하임을 보여라.
:::

:::solution
**1.** 처음 게임에서 사람 $1$은 $\langle 2 \rangle$에서 이득 $0$과 $1$을 견주어 $2$를 고른다. 그러면 사람 $2$는 $\varepsilon$에서 $1$과 $2$를 견주어 $2$를 고르므로 결과는 $\langle 2, 2 \rangle$이고 사람 $1$의 이득은 $1$이다. $\langle 2, 2 \rangle$를 없애면 $\langle 2 \rangle$에서 고를 수 있는 행동은 $1$뿐이다. 사람 $2$는 $1$과 $0$을 견주어 $1$을 고르므로 결과는 $\langle 1 \rangle$이고 사람 $1$의 이득은 $3$이다. 사람 $1$이 고를 수 있는 행동이 하나 줄었는데 사람 $1$의 이득은 늘었다.

**2.** 줄인 게임은 [[extensive-form-game|전개형 게임]]의 (4)로 정해지는 게임이고, 그 끝 이력은 처음 게임의 끝 이력 가운데 첫 행동이 $B$의 원소인 것이다. 이득은 여전히 단사이므로, 두 게임과 그 부분게임에는 모두 [[backward-induction|역진 귀납]]의 (3)에 의해 부분게임 완전 균형이 정확히 하나씩 있다. $a \in \mathcal{A}(\varepsilon)$에 대하여, $\langle a \rangle$에서 시작하는 부분게임의 하나뿐인 부분게임 완전 균형에서의 사람 $j$의 이득을 $v_a$라 하자.

$s$가 처음 게임의 부분게임 완전 균형이고 $a_0 = \hat{s}(\varepsilon)$이라 하자. [[subgame-perfect-equilibrium|부분게임 완전 균형]]의 (3)의 (i)에 의해 $s^{\langle a \rangle}$는 $\langle a \rangle$에서 시작하는 부분게임의 부분게임 완전 균형이므로, [[strategies-in-extensive-form|전개형 게임의 전략과 결과]]의 (6)의 (ii)에 의해 $u_j(\operatorname{out}(s, \langle a \rangle)) = v_a$이다. $\operatorname{out}(s, \varepsilon) = \operatorname{out}(s, \langle a_0 \rangle)$이므로 사람 $j$의 이득은 $v_{a_0}$이고, (3)의 (ii)에 의해 모든 $a \in \mathcal{A}(\varepsilon)$에서 $v_a \le v_{a_0}$이다. 곧 그 이득은 $\max_{a \in \mathcal{A}(\varepsilon)} v_a$이다. 줄인 게임에서도 $a \in B$에 대한 부분게임이 같으므로 같은 까닭으로 이득은 $\max_{a \in B} v_a$이다. $B \subseteq \mathcal{A}(\varepsilon)$이므로 뒤의 수가 앞의 수 이하이다.
:::

:::exercise[두 번 되풀이한 조정 게임의 균형 세기]
$A = B = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$로 적은 게임을 단계 게임으로 하여 두 번 되풀이한다.

1. 부분게임 완전 균형 $f$에서 $\hat{f}(\varepsilon)$은 $(1, 1)$이거나 $(2, 2)$임을 보여라.
2. 부분게임 완전 균형의 개수를 구하여라.
:::

:::solution
[[strategic-form-examples|전략형 게임의 예]]의 (4)에 의해 단계 게임의 순수 내시 균형은 정확히 $(1, 1)$과 $(2, 2)$이다. 두 사람의 이득은 늘 같으므로, $q \in S$에 대하여 $w_q = W_i(f, \langle q \rangle)$로 쓰면 $w_q$는 $i$와 무관하고 $\hat{f}(\langle q \rangle)$에서의 단계 이득이다. $f$가 부분게임 완전 균형이면 [[finitely-repeated-game|유한 번 되풀이하는 게임]]의 (4)의 (i)에 의해 모든 $\hat{f}(\langle q \rangle)$는 $(1, 1)$이나 $(2, 2)$이고 $w_q$는 $3$이나 $1$이다.

거꾸로 모든 $\hat{f}(\langle q \rangle)$가 그 둘 가운데 하나이면, 길이가 $1$인 이력에서 같은 항목의 (2)의 부등식은 단계 게임의 순수 내시 균형의 조건이므로 성립한다. 따라서 $f$가 부분게임 완전 균형인 것은 정확히 이것과 함께 $\varepsilon$에서 (2)의 부등식이 성립할 때이다. 아래에서 $p = \hat{f}(\varepsilon)$이라 하자.

**1.** $p = (1, 2)$이면 $\varepsilon$에서의 이득은 $0 + w_{(1, 2)} \le 3$이다. 사람 $2$가 $1$로 벗어나면 $3 + w_{(1, 1)} \ge 4$이므로 부등식이 깨진다. $p = (2, 1)$이면 사람 $1$이 $1$로 벗어날 때 같은 까닭으로 깨진다. 남는 것은 $(1, 1)$과 $(2, 2)$이다.

**2.** *$p = (1, 1)$일 때.* 그대로 하면 $3 + w_{(1, 1)} \ge 4$이고, 한 사람이 벗어나면 $0 + w_{(2, 1)}$이나 $0 + w_{(1, 2)}$로 $3$ 이하이다. 부등식이 늘 성립하므로 네 이력에서 두 가지씩, $2^4 = 16$개이다.

*$p = (2, 2)$일 때.* 조건은 $w_{(1, 2)} \le 1 + w_{(2, 2)}$이고 $w_{(2, 1)} \le 1 + w_{(2, 2)}$라는 것이다. $w_{(2, 2)} = 3$이면 늘 성립하므로 나머지 셋을 고르는 $8$개이다. $w_{(2, 2)} = 1$이면 $3 \le 2$가 거짓이므로 $w_{(1, 2)} = w_{(2, 1)} = 1$이어야 하고, $w_{(1, 1)}$은 아무것이나 되므로 $2$개이다.

따라서 부분게임 완전 균형은 모두 $16 + 8 + 2 = 26$개이다.
:::

:::exercise[두 사람의 문턱이 다른 단계 게임]
단계 게임이
$$
A = \begin{pmatrix} 4 & 0 \\ 6 & 1 \end{pmatrix}, \quad B = \begin{pmatrix} 5 & 8 \\ 0 & 2 \end{pmatrix}
$$
로 적은 게임이고 $a = (1, 1)$, $e = (2, 2)$라 하자.

1. $a$와 $e$의 방아쇠 전략 프로필이 부분게임 완전 균형이 되는 $\theta$를 모두 구하여라.
2. $\frac{2}{5} \le \theta < \frac{1}{2}$일 때, 한 단계만 벗어나 이득이 느는 사람과 이력을 하나 찾아라. 사람 $1$은 한 단계만 벗어나 이득을 늘릴 수 없음을 보여라.
3. $B$의 $(1, 2)$ 성분을 실수 $t \ge 5$로 바꾼다. $\theta = \frac{3}{4}$일 때 방아쇠 전략 프로필이 부분게임 완전 균형이 되는 $t$를 모두 구하여라.
:::

:::solution
$(2, 2)$에서 사람 $1$이 벗어나면 $0 \le 1$, 사람 $2$가 벗어나면 $0 \le 2$이므로 $e$는 단계 게임의 순수 내시 균형이다. $u_1(e) = 1 < 4 = u_1(a)$, $u_2(e) = 2 < 5 = u_2(a)$이므로 [[trigger-strategy-equilibrium|방아쇠 전략]]의 가정이 성립한다.

**1.** $b_1 = 6$, $b_2 = 8$이므로 사람마다의 비는
$$
\frac{6 - 4}{6 - 1} = \frac{2}{5}, \quad \frac{8 - 5}{8 - 2} = \frac{1}{2}
$$
이고 $\theta_0 = \frac{1}{2}$이다. 같은 항목의 (3)에 의해 답은 $\frac{1}{2} \le \theta < 1$이다.

**2.** 이력 $\varepsilon$에서 사람 $2$가 $2$로 벗어나면 그 단계에서 $8$을 얻고 그 뒤로는 늘 $e$가 골라지므로 이득은 $(1 - \theta) \cdot 8 + 2\theta = 8 - 6\theta$이다. 그대로 하면 $5$이고, $\theta < \frac{1}{2}$이면 $5 < 8 - 6\theta$이다.

사람 $1$이 $a$만 나온 이력에서 $2$로 벗어나면 $6(1 - \theta) + \theta = 6 - 5\theta$이고, $\theta \ge \frac{2}{5}$이면 이것은 그대로 할 때의 $4$ 이하이다. 그 밖의 이력에서 $1$로 벗어나면 $(1 - \theta) \cdot 0 + \theta \cdot 1 = \theta$이고 그대로 할 때의 $1$보다 작다.

**3.** $t \ge 5$이면 $b_2 = t$이고, $e$에 대한 확인은 $(1, 2)$ 성분을 쓰지 않으므로 그대로이다. 조건은 $\frac{2}{5} \le \frac{3}{4}$과
$$
\frac{t - 5}{t - 2} \le \frac{3}{4}
$$
이다. 앞의 것은 참이고, $t - 2 > 0$이므로 뒤의 것은 $4t - 20 \le 3t - 6$, 곧 $t \le 14$이다. 답은 $5 \le t \le 14$이다.
:::

:::exercise[상대의 앞 단계 행동을 따라 하기]
단계 게임이 $\alpha < \beta < \gamma < \delta$로 만든 죄수의 딜레마 꼴이고 할인 인자가 $\theta$이다. 두 사람 모두 첫 단계에서는 $1$을 고르고, 그 뒤로는 바로 앞 단계에서 상대가 고른 행동을 고르는 되풀이 전략 프로필을 $f$라 하자. 곧 $\hat{f}(\varepsilon) = (1, 1)$이고 $\hat{f}(h \frown \langle (j, k) \rangle) = (k, j)$이다.

1. $f$가 부분게임 완전 균형인 것은 정확히
   $$
   \theta = \frac{\delta - \gamma}{\gamma - \alpha} = \frac{\beta - \alpha}{\delta - \beta}
   $$
   일 때임을 보여라.
2. $(\alpha, \beta, \gamma, \delta)$가 $(0, 1, 2, 3)$일 때와 $(0, 1, 3, 5)$일 때, $f$가 부분게임 완전 균형이 되는 $\theta$를 모두 구하여라.
:::

:::solution
**1.** 단계 게임과 $f$는 두 사람을 바꾸어도 같은 꼴이므로 사람 $1$만 본다. $V_1(f, h)$는 $\hat{f}(h)$만으로 정해진다. $\hat{f}(h) = (1, 1)$이면 그 뒤로 늘 $(1, 1)$이고, $(2, 2)$이면 늘 $(2, 2)$이므로 [[discounted-repeated-game|할인하는 되풀이 게임]]의 (2)에 의해 값은 $\gamma$와 $\beta$이다. $(2, 1)$과 $(1, 2)$는 번갈아 나온다. $\hat{f}(h) = (2, 1)$일 때의 값을 $x$, $(1, 2)$일 때의 값을 $y$라 하면 같은 항목의 (3)에 의해
$$
\begin{aligned}
x &= (1 - \theta)\delta + \theta y, \\
y &= (1 - \theta)\alpha + \theta x
\end{aligned}
$$
이고, 풀면
$$
x = \frac{\delta + \theta\alpha}{1 + \theta}, \quad y = \frac{\alpha + \theta\delta}{1 + \theta}
$$
이다.

같은 항목의 (4)를 쓴다. 사람 $1$이 한 단계만 벗어날 때의 이득은 다음과 같다. 네 경우는 모두 어떤 이력에서 나온다.

- $\hat{f}(h) = (1, 1)$에서 $2$로 벗어나면 $(2, 1)$이 골라지고 다음은 $(1, 2)$이다. 이득은 $(1 - \theta)\delta + \theta y = x$이고, 조건은 $x \le \gamma$이다.
- $\hat{f}(h) = (2, 1)$에서 $1$로 벗어나면 $(1, 1)$이 골라지고 그 뒤로도 같다. 조건은 $\gamma \le x$이다.
- $\hat{f}(h) = (1, 2)$에서 $2$로 벗어나면 $(2, 2)$가 골라지고 그 뒤로도 같다. 조건은 $\beta \le y$이다.
- $\hat{f}(h) = (2, 2)$에서 $1$로 벗어나면 $(1, 2)$가 골라지고 다음은 $(2, 1)$이다. 이득은 $(1 - \theta)\alpha + \theta x = y$이고, 조건은 $y \le \beta$이다.

따라서 $f$가 부분게임 완전 균형인 것은 정확히 $x = \gamma$이고 $y = \beta$일 때이다. $x = \gamma$는 $\delta - \gamma = \theta(\gamma - \alpha)$와 같고, $y = \beta$는 $\beta - \alpha = \theta(\delta - \beta)$와 같다. $\gamma - \alpha$와 $\delta - \beta$는 양수이므로 구하는 조건을 얻는다.

**2.** $(0, 1, 2, 3)$이면 두 비가 모두 $\frac{1}{2}$이므로 $\theta = \frac{1}{2}$ 하나뿐이다. $(0, 1, 3, 5)$이면 두 비가 $\frac{2}{3}$와 $\frac{1}{4}$로 다르므로 그런 $\theta$가 없다. 처음 이력에서 $f$대로 하면 두 경우 모두 늘 $(1, 1)$이 골라지지만, 부분게임 완전 균형인지는 다른 이력에서의 부등식에도 달려 있다.
:::

:::exercise[한 단계만 벌하는 전략]
단계 게임이 $\alpha < \beta < \gamma < \delta$로 만든 죄수의 딜레마 꼴이고 할인 인자가 $\theta$이다. $\hat{f}(\varepsilon) = (1, 1)$이고, 길이가 $1$ 이상인 이력 $h$에서는 마지막 단계에 골라진 프로필이 $(1, 1)$이나 $(2, 2)$이면 $\hat{f}(h) = (1, 1)$, $(1, 2)$나 $(2, 1)$이면 $\hat{f}(h) = (2, 2)$인 되풀이 전략 프로필을 $f$라 하자.

1. $f$가 부분게임 완전 균형인 것은 정확히 $\delta - \gamma \le \theta(\gamma - \beta)$일 때임을 보여라.
2. $f$가 부분게임 완전 균형이 되는 할인 인자가 있는 것은 정확히 $\beta + \delta < 2\gamma$일 때임을 보여라. $(0, 1, 3, 4)$일 때 그런 $\theta$를 모두 구하고 방아쇠 전략의 문턱과 견주어라.
:::

:::solution
**1.** 두 사람을 바꾸어도 같은 꼴이므로 사람 $1$만 본다. $\hat{f}(h) = (1, 1)$이면 그 뒤로 늘 $(1, 1)$이므로 [[discounted-repeated-game|할인하는 되풀이 게임]]의 (2)에 의해 이득은 $\gamma$이다. $\hat{f}(h) = (2, 2)$이면 다음 단계부터 늘 $(1, 1)$이므로 (3)에 의해 이득은
$$
v = (1 - \theta)\beta + \theta\gamma
$$
이다. 같은 항목의 (4)로 한 단계만 벗어난 이득을 견준다.

*$\hat{f}(h) = (1, 1)$일 때.* $2$로 벗어나면 $(2, 1)$이 골라지고 다음은 벌하는 단계이다. 조건은
$$
(1 - \theta)\delta + \theta v \le \gamma
$$
이다. $\gamma - \theta v = \gamma - \theta(1 - \theta)\beta - \theta^2\gamma = (1 - \theta)\bigl((1 + \theta)\gamma - \theta\beta\bigr)$이므로, $1 - \theta > 0$으로 나누면 $\delta \le (1 + \theta)\gamma - \theta\beta$, 곧 $\delta - \gamma \le \theta(\gamma - \beta)$이다.

*$\hat{f}(h) = (2, 2)$일 때.* $1$로 벗어나면 $(1, 2)$가 골라지고 다음도 벌하는 단계이다. 조건은 $(1 - \theta)\alpha + \theta v \le v$, 곧 $\alpha \le v$이다. $\alpha < \beta < v$이므로 늘 성립한다.

두 경우를 합치면 구하는 조건을 얻는다.

**2.** 1에 의해 그런 $\theta < 1$이 있으면 $\gamma - \beta > 0$이므로 $\delta - \gamma < \gamma - \beta$이다. 거꾸로 $\delta - \gamma < \gamma - \beta$이면 $\theta = \frac{\delta - \gamma}{\gamma - \beta}$가 $0$과 $1$ 사이에 있고 조건을 만족한다. 이 부등식은 $\beta + \delta < 2\gamma$와 같다.

$(0, 1, 3, 4)$이면 조건은 $1 \le 2\theta$이므로 $\frac{1}{2} \le \theta < 1$이다. [[trigger-strategy-equilibrium|방아쇠 전략]]의 (4)에 의해 방아쇠 전략의 문턱은 $\frac{4 - 3}{4 - 1} = \frac{1}{3}$이다. $\frac{1}{3} \le \theta < \frac{1}{2}$이면 방아쇠 전략 프로필은 부분게임 완전 균형이지만 $f$는 아니다.
:::
