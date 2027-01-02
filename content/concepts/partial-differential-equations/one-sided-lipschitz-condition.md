---
title: 볼록 유량과 한쪽 립시츠 조건
title_en: Convex Fluxes and the One-Sided Lipschitz Condition
aliases: [한쪽 립시츠 조건, 올레이닉의 한쪽 부등식, one-sided Lipschitz condition, Oleinik inequality]
kind: theorem
field: partial-differential-equations
msc: ["35L65", "35L67", "35A02"]
level: grad
summary: 유량함수가 볼록할 때, 올라가는 기울기가 시각마다 정해진 수로 눌리는 약한 해는 엔트로피 해임을 증명한다. 위치로만 매끄럽게 한 해에서 생기는 오차의 부호가 볼록성으로 정해지는 것을 쓴다. 그런 약한 해는 초깃값마다 많아야 하나다.
requires: [entropy-solution, weak-solution-of-a-conservation-law, integrable-functions-continuous-in-time, mollification-of-integrable-functions, l1-contraction-for-entropy-solutions, entropy-condition-for-shocks, nonuniqueness-of-weak-solutions, rankine-hugoniot-condition, convex-function, convexity-by-derivatives, mean-value-theorem]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "shock_waves.tex, Existence and Uniqueness (793–1459행)"
    checked: original
    note: "출처는 이계도함수가 양수인 유량함수와 상수를 시각으로 나눈 꼴의 한쪽 조건에서 유일성을 쌍대 문제로 증명한다. 이 항목은 연속미분가능한 볼록함수와 시각마다 다른 상한으로 적고, 엔트로피 해라는 것을 보인 뒤 L¹ 축소에서 유일성을 얻는다. 예시 '희박파와 충격파'의 희박파와 반례 '팽창 충격파는 어떤 $C$로도 조건을 만족하지 않는다'의 함수는 출처의 예(548–607행)의 두 해이다. 이 증명은 이 사이트에서 썼다."
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Traffic_flow.ipynb 칸 20–21"
    checked: original
    note: "예시 '교통 흐름'에서 막힌 줄이 풀릴 때의 밀도는 출처의 파란불의 예의 식 (1 − x/t)/2 이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$T$는 양의 실수이거나 $\infty$이고 $E_T$, $G_T$, 거의 $g \le h$라는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이다. $F : \mathbb{R} \to \mathbb{R}$는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 뜻으로 국소 립시츠이고, $u$는 초깃값이 $f$인 $E_T$ 위의 [[weak-solution-of-a-conservation-law|보존법칙의 약한 해]]이며 그 값은 모두 $[\alpha, \beta]$($\alpha < \beta$)에 든다. $F$는 $[\alpha, \beta]$에서 연속미분가능하다.

**한쪽 립시츠 조건.** 함수 $C : (0, T) \to \mathbb{R}$가 $0 < t_0 < t_1 < T$인 모든 $[t_0, t_1]$에서 위로 유계이고, 모든 $t \in (0, T)$와 $h > 0$에서 거의
$$
u(x + h, t) - u(x, t) \le C(t)h
$$
이면, $u$가 $C$로 **한쪽 립시츠 조건**(one-sided Lipschitz condition)을 만족한다고 한다. $x < y$인 모든 $x$, $y$에서 $u(y, t) - u(x, t) \le C(t)(y - x)$이면 이 조건이 성립한다. $C$는 $t \to 0$일 때 한없이 커져도 된다.

다음이 성립한다.

1. (엔트로피 해) $F$가 $[\alpha, \beta]$에서 [[convex-function|볼록]]하고 $u$가 어떤 $C$로 한쪽 립시츠 조건을 만족하면 $u$는 $F$의 엔트로피 해이다.
2. (유일성) $F$가 $[\alpha, \beta]$에서 볼록하고, $u$와 $v$가 초깃값이 거의 같고 값이 $[\alpha, \beta]$에 드는 두 약한 해이며 각각 어떤 함수로 한쪽 립시츠 조건을 만족하면, $u$와 $v$는 거의 같다.
3. (오목한 유량함수) $F$가 $[\alpha, \beta]$에서 오목하면, 조건을 "모든 $t \in (0, T)$와 $h > 0$에서 거의 $u(x + h, t) - u(x, t) \ge -C(t)h$"로 바꾸어 (1)과 (2)가 성립한다.
4. (상수를 시각으로 나눈 꼴) 실수 $c \ge 0$이 있어 모든 $t \in (0, T)$와 $x < y$에서 $u(y, t) - u(x, t) \le \frac{c}{t}(y - x)$이고 $F$가 $[\alpha, \beta]$에서 볼록하면 $u$는 엔트로피 해이다.
5. (일차식인 유량함수) $F$가 $[\alpha, \beta]$에서 일차 이하의 다항식이면, 한쪽 립시츠 조건이 없어도 $u$는 엔트로피 해이다.
:::

:::english
$T$ is a positive real number or $\infty$; $E_T$, $G_T$ and the phrase "almost $g \le h$" are those of the item on bounded functions continuous in time. $F : \mathbb{R} \to \mathbb{R}$ is locally Lipschitz in the sense of the item on entropy pairs and entropy solutions, and $u$ is a weak solution of the conservation law on $E_T$ with initial value $f$, all of whose values lie in $[\alpha, \beta]$ ($\alpha < \beta$). $F$ is continuously differentiable on $[\alpha, \beta]$.

**One-sided Lipschitz condition.** If a function $C : (0, T) \to \mathbb{R}$ is bounded above on every $[t_0, t_1]$ with $0 < t_0 < t_1 < T$, and almost
$$
u(x + h, t) - u(x, t) \le C(t)h
$$
for all $t \in (0, T)$ and $h > 0$, then $u$ is said to satisfy the **one-sided Lipschitz condition** with $C$. This condition holds if $u(y, t) - u(x, t) \le C(t)(y - x)$ for all $x$, $y$ with $x < y$. $C$ may grow without bound as $t \to 0$.

The following hold.

1. (Entropy solution) If $F$ is convex on $[\alpha, \beta]$ and $u$ satisfies the one-sided Lipschitz condition with some $C$, then $u$ is an entropy solution for $F$.
2. (Uniqueness) If $F$ is convex on $[\alpha, \beta]$, and $u$ and $v$ are two weak solutions with almost equal initial values and with values in $[\alpha, \beta]$, each satisfying the one-sided Lipschitz condition with some function, then $u$ and $v$ are almost equal.
3. (Concave flux functions) If $F$ is concave on $[\alpha, \beta]$, then (1) and (2) hold with the condition replaced by "almost $u(x + h, t) - u(x, t) \ge -C(t)h$ for all $t \in (0, T)$ and $h > 0$".
4. (Constant divided by time) If there is a real $c \ge 0$ with $u(y, t) - u(x, t) \le \frac{c}{t}(y - x)$ for all $t \in (0, T)$ and $x < y$, and $F$ is convex on $[\alpha, \beta]$, then $u$ is an entropy solution.
5. (Affine flux functions) If $F$ is a polynomial of degree at most one on $[\alpha, \beta]$, then $u$ is an entropy solution even without the one-sided Lipschitz condition.
:::

## 직관

볼록한 유량함수에서 허용되는 충격파는 내려가는 계단뿐입니다. 올라가는 계단은 희박파로 풀려야 합니다. 한쪽 립시츠 조건은 이것을 계단을 말하지 않고 적은 것입니다. 오른쪽으로 갈 때 값이 갑자기 떨어지는 것은 얼마든지 허용하지만, 올라갈 때의 기울기는 $C(t)$를 넘지 못하게 합니다. 해가 조각마다 매끄러운지 알 필요가 없고 시각마다 한 부등식만 확인하면 되므로, 공식으로 주어진 해가 엔트로피 해인지 볼 때 편리합니다.

왜 이것으로 충분할까요? 해를 위치에 대하여 매끄럽게 하면 방정식에 오차가 생깁니다. 평균의 유량과 유량의 평균이 다르기 때문입니다. $F$가 볼록하면 유량의 평균이 더 크거나 같으므로 이 오차의 부호가 정해집니다. 볼록함수 $\eta$로 잰 양의 식에서 오차는 기울기 $\partial_1 u$와 곱해져 나타납니다. 그래프가 가파르게 내려가는 곳, 곧 충격파에서는 그 곱이 우리에게 유리한 부호이고, 기울기가 양수인 곳에서는 $C(t)$로 눌려 오차와 함께 $0$으로 갑니다.

## 증명

:::idea
위치로만 매끄럽게 한 $u^\varepsilon$은 연속미분가능하고 $\partial_2 u^\varepsilon + \partial_1(F(u^\varepsilon)) = -\partial_1 r^\varepsilon$을 만족한다. $r^\varepsilon = F(u)^\varepsilon - F(u^\varepsilon)$은 볼록성 때문에 $0$ 이상이다. $\eta'(u^\varepsilon)\varphi$를 곱해 적분하고 부분적분하면 나쁜 부호의 항은 $C(t)$로 눌린다.
:::

:::hint
$-\int r^\varepsilon\,\eta''(u^\varepsilon)\,\partial_1 u^\varepsilon\,\varphi$에서 $r^\varepsilon$, $\eta''$, $\varphi$는 모두 $0$ 이상이다. $\partial_1 u^\varepsilon$은 위로만 눌려 있다. 어느 쪽의 어림이 필요한가?
:::

:::proof
**준비.** $h \in \mathfrak{B}_T$의 단면을 위치로만 매끄럽게 한 함수를 [[mollification-of-integrable-functions|상자마다 적분가능한 함수의 평행이동과 매끄럽게 하기]]의 (5)와 같이 $h^\varepsilon$으로 쓴다. 이 항목을 "매끄럽게 (5)"로 인용한다. $F$를 $[\alpha, \beta]$ 밖에서 양 끝의 접선으로 바꾼 함수는 $\mathbb{R}$에서 연속미분가능하다. $u$의 값이 $[\alpha, \beta]$에 들므로 $u$는 그 유량함수의 약한 해이기도 하고, [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 (7)에 의해 엔트로피 해라는 것도 두 유량함수에서 같다. $F$가 $[\alpha, \beta]$에서 볼록하면 바꾼 함수의 도함수도 단조증가이므로 [[convexity-by-derivatives|도함수로 보는 볼록]]의 (2)에 의해 $\mathbb{R}$에서 볼록하고, 오목과 일차식도 같다. 그래서 $F$가 $\mathbb{R}$에서 연속미분가능하고 볼록(오목, 일차 이하)이라고 가정한다.

매끄럽게 (2)의 (ii)를 단면마다 쓰면 $\alpha \le u^\varepsilon \le \beta$이다. 보존법칙의 약한 해의 (8)에 의해 $u^\varepsilon$은 $E_T$에서 연속이고 $G_T$에서 연속미분가능하며 $\partial_2 u^\varepsilon = -\partial_1(F(u)^\varepsilon)$이다.
$$
r^\varepsilon = F(u)^\varepsilon - F(u^\varepsilon)
$$
으로 두면, 매끄럽게 (5)에 의해 $r^\varepsilon$과 $\partial_1 r^\varepsilon$은 $G_T$에서 연속이고
$$
\partial_2 u^\varepsilon + \partial_1(F(u^\varepsilon)) = -\partial_1 r^\varepsilon
$$
이다.

**공통의 식.** $\eta$를 두 번 연속미분가능한 볼록함수라 하고 $0 \le \varphi \in C_c^1(G_T)$라 하자. $F$가 연속미분가능하므로 $q_\eta' = \eta'F'$이고, $\eta(u^\varepsilon)$과 $q_\eta(u^\varepsilon)$은 $G_T$에서 연속미분가능하며
$$
\begin{aligned}
&\partial_2(\eta(u^\varepsilon)) + \partial_1(q_\eta(u^\varepsilon)) \\
&= \eta'(u^\varepsilon)\bigl(\partial_2 u^\varepsilon + \partial_1(F(u^\varepsilon))\bigr) \\
&= -\eta'(u^\varepsilon)\,\partial_1 r^\varepsilon
\end{aligned}
$$
이다. 보존법칙의 약한 해의 (2)의 (i)을 쓰고, 이어서 시각마다 $x$에 대하여 부분적분하면
$$
\begin{aligned}
&\int_{G_T} \bigl(\eta(u^\varepsilon)\,\partial_2\varphi + q_\eta(u^\varepsilon)\,\partial_1\varphi\bigr) \\
&= \int_{G_T} \eta'(u^\varepsilon)\,\varphi\,\partial_1 r^\varepsilon \\
&= -\int_{G_T} r^\varepsilon\,\eta''(u^\varepsilon)\,\partial_1 u^\varepsilon\,\varphi \\
&\quad - \int_{G_T} r^\varepsilon\,\eta'(u^\varepsilon)\,\partial_1\varphi
\end{aligned}
$$
이다. 이것을 (식)이라 하자.

$\varphi$가 그 밖에서 $0$인 상자 $K = [-R, R] \times [t_0, t_1] \subseteq G_T$를 잡고, $\Lambda$를 $[\alpha, \beta]$에서의 $F$의 립시츠 상수라 하자. $|r^\varepsilon| \le |F(u)^\varepsilon - F(u)| + \Lambda|u - u^\varepsilon|$이므로 매끄럽게 (5)에 의해
$$
\int_K |r^\varepsilon| \to 0 \qquad (\varepsilon \to 0)
$$
이다. 또 $\eta$와 $q_\eta$는 $[\alpha, \beta]$에서 [[mean-value-theorem|평균값 정리]]에 의해 립시츠 연속이므로 (식)의 왼쪽은 $\int_{G_T} (\eta(u)\,\partial_2\varphi + q_\eta(u)\,\partial_1\varphi)$로 수렴한다. (식)의 마지막 항은 $\sup_{[\alpha, \beta]}|\eta'| \cdot \sup|\partial_1\varphi| \cdot \int_K |r^\varepsilon|$ 이하이므로 $0$으로 간다.

**(1).** $F$가 볼록하므로 매끄럽게 (3)을 단면마다 쓰면 $r^\varepsilon \ge 0$이다. $t \in (0, T)$와 $h > 0$에서 핵이 $0$ 이상이므로
$$
\begin{aligned}
&u^\varepsilon(x + h, t) - u^\varepsilon(x, t) \\
&= \int_{\mathbb{R}} \varrho_\varepsilon(x - y)\bigl(u(y + h, t) \\
&\qquad - u(y, t)\bigr)\,dy \\
&\le C(t)h
\end{aligned}
$$
이고, 따라서 $\partial_1 u^\varepsilon(x, t) \le C(t)$이다. $[t_0, t_1]$에서 $C \le C_K$인 실수 $C_K \ge 0$을 잡으면 $r^\varepsilon\eta''(u^\varepsilon)\varphi \ge 0$이므로
$$
\begin{aligned}
&-\int_{G_T} r^\varepsilon\,\eta''(u^\varepsilon)\,\partial_1 u^\varepsilon\,\varphi \\
&\ge -C_K \sup_{[\alpha, \beta]}\eta'' \cdot \sup\varphi \cdot \int_K r^\varepsilon
\end{aligned}
$$
이고, 오른쪽은 $0$으로 간다. (식)에서 $\varepsilon \to 0$으로 보내면 $\int_{G_T} (\eta(u)\,\partial_2\varphi + q_\eta(u)\,\partial_1\varphi) \ge 0$이다. 이것이 모든 $\eta$와 $\varphi$에서 성립하므로 엔트로피 짝과 엔트로피 해의 (3)의 (ii)에 의해 $u$는 엔트로피 해이다.

**(2).** (1)에 의해 둘 다 엔트로피 해이므로 [[l1-contraction-for-entropy-solutions|엔트로피 해의 L¹ 축소와 유일성]]의 (2)를 쓴다.

**(3).** $-F$가 볼록하므로 $r^\varepsilon \le 0$이고, 위와 같이 $\partial_1 u^\varepsilon \ge -C(t) \ge -C_K$이다. $-r^\varepsilon\eta''(u^\varepsilon)\varphi \ge 0$이므로 (식)의 첫 항은 $-C_K\sup_{[\alpha, \beta]}\eta'' \cdot \sup\varphi \cdot \int_K |r^\varepsilon|$ 이상이고, 나머지는 같다.

**(4).** $C(t) = c/t$는 $[t_0, t_1]$에서 $c/t_0$ 이하이므로 (1)의 특별한 경우이다.

**(5).** $F(s) = c_1 s + c_0$이면 매끄럽게 하기의 선형성과 핵의 적분이 $1$인 것에서 $r^\varepsilon = 0$이다. (식)의 오른쪽이 $0$이므로 극한에서 모든 $\eta$의 부등식이 등식으로 성립한다.
:::

## 예시와 반례

:::example[희박파와 충격파]
버거스 방정식의 희박파 $u(x, t) = x/t$($0 < x < t$), 왼쪽에서 $0$, 오른쪽에서 $1$은 $x < y$일 때 $u(y, t) - u(x, t) \le \frac{1}{t}(y - x)$를 만족합니다. (4)에 의해 엔트로피 해입니다. 초깃값이 뛰므로 $t \to 0$일 때 $C(t) = \frac{1}{t}$이 한없이 커지는 것을 피할 수 없습니다. 내려가는 충격파는 $x$에 대하여 단조감소이므로 $C = 0$으로 조건을 만족합니다.
:::

:::counterexample[팽창 충격파는 어떤 $C$로도 조건을 만족하지 않는다]
$x < t/2$이면 $0$, $x \ge t/2$이면 $1$인 약한 해에서는 $h$가 작아도 너비 $h$인 구간의 $x$에서 $u(x + h, t) - u(x, t) = 1$입니다. $h < 1/C(t)$이면 조건이 깨지므로 $C(t)$를 아무리 크게 잡아도 안 됩니다. [[nonuniqueness-of-weak-solutions|약한 해가 유일하지 않은 예]]에서 본 희박파가 같은 초깃값에서 (2)가 말하는 하나뿐인 해입니다.
:::

:::counterexample[볼록하지 않은 유량함수에서는 거짓이다]
$F(s) = s^3$이고 $x < t$이면 $u = 1$, $x \ge t$이면 $u = -1$이라 합시다. 현의 기울기가 $\frac{-1 - 1}{-1 - 1} = 1$이므로 [[rankine-hugoniot-condition|랭킨–위고니오 조건]]에 의해 약한 해입니다. $u(\cdot, t)$는 단조감소이므로 $C = 0$으로 한쪽 립시츠 조건을 만족합니다. 그러나 $k = -\frac{1}{2}$에서 $F(k) = -\frac{1}{8}$이 현의 값 $-\frac{1}{2}$보다 크므로 [[entropy-condition-for-shocks|충격파의 엔트로피 조건]]에 의해 엔트로피 해가 아닙니다.
:::

:::example[교통 흐름]
$F(\rho) = \rho(1 - \rho)$는 오목하므로 (3)을 씁니다. 밀도가 앞으로 갈수록 갑자기 높아지는 것은 허용되고, 낮아질 때의 기울기가 눌려야 합니다. 막힌 줄이 풀릴 때 밀도는 $x$에 대하여 기울기 $-\frac{1}{2t}$로 낮아지므로 $C(t) = \frac{1}{2t}$입니다.
:::

## 확인 질문

:::check[증명에서 $\eta''(u^\varepsilon)\,\partial_1 u^\varepsilon$의 절댓값을 눌러서 쓰지 않은 까닭은 무엇인가?]
충격파가 있는 곳에서 $\partial_1 u^\varepsilon$은 크기가 $\frac{1}{\varepsilon}$ 정도인 음수입니다. 절댓값으로 누르면 $\int_K r^\varepsilon$이 $0$으로 가는 것만으로는 곱이 작다고 할 수 없습니다. 부호가 유리한 쪽이므로 버릴 수 있다는 것을 씁니다.
:::

:::check[유량함수가 상수이면 (5)는 무엇을 말하는가?]
약한 해의 식에서 $F(u)$의 항이 사라지므로 모든 시각에서 $u(\cdot, t)$는 $f$와 거의 같습니다. 이것이 엔트로피 해라는 말이고, $f$가 어느 방향으로 뛰든 상관없습니다.
:::
