---
title: 단안정 진행파의 가장 느린 빠르기
title_en: Minimal Speed of Monostable Travelling Waves
aliases: [가장 느린 빠르기, 최소 빠르기, 단안정 진행파, 피셔–KPP 진행파, minimal wave speed, critical speed, Fisher–KPP wave]
kind: theorem
field: partial-differential-equations
msc: ["35C07", "35K57", "34C37"]
level: grad
summary: 단안정형 반응항에서는 진행파가 있는 빠르기 전체가 어떤 양수 이상의 모든 수이다. 그 가장 느린 빠르기를 반응항의 0에서의 미분계수, 적분, 한 사람당 증가율의 상한으로 어림하고, KPP형이면 0에서의 미분계수만으로 정해진다는 것을 증명한다.
requires: [travelling-wave-of-reaction-diffusion, slope-equation-of-a-travelling-wave, types-of-scalar-reaction-terms, derivative-and-monotonicity, mean-value-theorem]
proof: full
sources:
  - ref: garnier-giletti-hamel-roques-inside-dynamics
    loc: "1절 단안정형 (A)와 식 (1.3) 뒤의 문단 (p.2), 2절의 꼬리 식 (2.8)–(2.10) (p.5), 2.1절 Remark 1 의 b) (p.7)"
    checked: original
    note: "출처는 f′(0) > 0, f′(1) < 0 인 단안정형에서 가장 느린 빠르기 c∗ ≥ 2√f′(0) 이 있고 진행파가 있는 것은 정확히 c ≥ c∗ 일 때이며 옮기는 것을 빼면 하나뿐이라고 증명 없이 적는다. 이 항목의 (1)은 f′(0) = 0 인 경우도 담는다. 꼬리에 대하여 출처는 주된 항까지 적고, (6)은 그보다 약한 부등식만 말한다. 예시 '견주는 함수로 어림 줄이기'의 반응항은 Remark 1 의 b) 의 가족에서 a = 8 인 것이고, 그곳의 식에 a = 8 을 넣으면 c∗ = 2.5 이다. 모든 증명은 이 사이트에서 썼다."
  - ref: berestycki-nadin-spreading-speeds
    loc: "1절 식 (2), (3)과 그 뒤의 문단 (p.2)"
    checked: original
    note: "출처는 KPP 형이면 식 (3)의 빠르기 w∗ 가 2√f′(0) 이고, w∗ 가 진행파의 가장 느린 빠르기라고 증명 없이 적는다. 두 말을 합친 것이 이 항목의 (3)이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$f$는 [[types-of-scalar-reaction-terms|단안정형]]이다. 곧 $[0, 1]$을 포함하는 열린구간에서 연속미분가능하고 $f(0) = f(1) = 0$이며 $(0, 1)$에서 $f > 0$이다. $F(1) = \int_0^1 f$이고
$$
K = \sup_{0 < s < 1}\frac{f(s)}{s}
$$
라 하자. $K$는 실수이고 양수이다. 진행파는 [[travelling-wave-of-reaction-diffusion|진행파와 그 빠르기의 부호]]의 것이고, $Q_c$는 [[slope-equation-of-a-travelling-wave|기울기 방정식]]의 (3)에서 $b = 0$으로 둔 함수, 곧 $(0, 1)$에서 $Q_c' = c - f/Q_c$이고 $Q_c(1-) = 0$인 단 하나의 양의 함수이다.

1. (**가장 느린 빠르기**) 양수 $c^*$가 있어, 빠르기 $c$의 진행파가 있는 것은 정확히 $c \ge c^*$일 때이다. $c \ge c^*$이면 빠르기 $c$의 진행파는 옮기는 것을 빼면 하나뿐이다.
2. (어림)
   $$
   \begin{aligned}
   &\max\bigl\{2\sqrt{f'(0)}, \sqrt{2F(1)}\bigr\} \\
   &\ \le c^* \le 2\sqrt K
   \end{aligned}
   $$
   이다.
3. (**KPP형**) $f$가 KPP형이면 $c^* = 2\sqrt{f'(0)}$이다.
4. (**견주는 함수로 정하기**) $c \ge c^*$인 것은 정확히, $(0, 1)$에서 양수이고 연속미분가능하며 $w(0+) = 0$이고 $w' \le c - f/w$인 함수 $w$가 있을 때이다.
5. (순서) $f_1$, $f_2$가 단안정형이고 $[0, 1]$에서 $f_1 \le f_2$이면, 그 가장 느린 빠르기는 $c_1^* \le c_2^*$이다.
6. (꼬리) $c \ge c^*$이고 $\varphi$가 빠르기 $c$의 진행파라 하자.
   - (i) $z \ge 0$에서 $\varphi(z) \ge \varphi(0)e^{-cz}$이다.
   - (ii) $f'(0) > 0$이고 $0 < \kappa < \tfrac12\bigl(c - \sqrt{c^2 - 4f'(0)}\bigr)$이면, 양수 $C$가 있어 $z \ge 0$에서 $\varphi(z) \le Ce^{-\kappa z}$이다.
   - (iii) $f'(1) < 0$이면 양수 $C$, $\kappa$가 있어 $z \le 0$에서 $1 - \varphi(z) \le Ce^{\kappa z}$이다.
7. (느린 빠르기에서 일어나는 일) $c < c^*$이면 $Q_c(0+) > 0$이다.
:::

:::english
Let $f$ be monostable: continuously differentiable on an open interval containing $[0, 1]$, $f(0) = f(1) = 0$, and $f > 0$ on $(0, 1)$. Put $F(1) = \int_0^1 f$ and $K = \sup_{0 < s < 1} f(s)/s$, which is a positive real number. Travelling waves are as defined earlier, and $Q_c$ is the function in (3) of the slope equation with $b = 0$: the only positive function on $(0, 1)$ with $Q_c' = c - f/Q_c$ and $Q_c(1-) = 0$.

1. (**Minimal speed**) There is a positive $c^*$ such that a travelling wave with speed $c$ exists exactly when $c \ge c^*$. For $c \ge c^*$ the wave with speed $c$ is unique up to shifts.
2. (Bounds) $\max\bigl\{2\sqrt{f'(0)}, \sqrt{2F(1)}\bigr\} \le c^* \le 2\sqrt K$.
3. (**KPP type**) If $f$ is of KPP type, then $c^* = 2\sqrt{f'(0)}$.
4. (**Comparison functions**) $c \ge c^*$ exactly when there is a positive continuously differentiable $w$ on $(0, 1)$ with $w(0+) = 0$ and $w' \le c - f/w$.
5. (Order) If $f_1$, $f_2$ are monostable and $f_1 \le f_2$ on $[0, 1]$, then their minimal speeds satisfy $c_1^* \le c_2^*$.
6. (Tails) Let $c \ge c^*$ and let $\varphi$ be a travelling wave with speed $c$. (i) $\varphi(z) \ge \varphi(0)e^{-cz}$ for $z \ge 0$. (ii) If $f'(0) > 0$ and $0 < \kappa < \tfrac12\bigl(c - \sqrt{c^2 - 4f'(0)}\bigr)$, there is a positive $C$ with $\varphi(z) \le Ce^{-\kappa z}$ for $z \ge 0$. (iii) If $f'(1) < 0$, there are positive $C$, $\kappa$ with $1 - \varphi(z) \le Ce^{\kappa z}$ for $z \le 0$.
7. (Below the minimal speed) If $c < c^*$, then $Q_c(0+) > 0$.
:::

## 직관

단안정형에서 $0$은 불안정한 상태입니다. 아무도 없던 땅에 조금만 들어가도 수가 늘어납니다. 그래서 진행파의 앞쪽에서는 두 가지가 함께 일어납니다. 뒤에서 확산으로 흘러들고, 그 자리에서 스스로 늘어납니다. 앞쪽에 얼마나 미리 퍼져 있는지에 따라 경계는 더 빨리 나아가는 것처럼 보일 수 있습니다. 미리 넓게 깔려 있으면 각 자리가 차례로 자라기만 해도 경계가 움직입니다. 그래서 빠른 쪽에는 제한이 없습니다.

느린 쪽에는 제한이 있습니다. 앞쪽에서 $u$가 작으면 방정식은 거의 $\varphi'' + c\varphi' + f'(0)\varphi = 0$입니다. $c$가 $2\sqrt{f'(0)}$보다 작으면 이 방정식의 해는 진동하므로 단조롭게 $0$으로 갈 수 없습니다. 자라는 힘에 견주어 빠르기가 모자라면 앞쪽이 얌전히 가라앉지 못하는 것입니다.

(4)는 실제로 쓰는 도구입니다. 가장 느린 빠르기를 정확히 몰라도, 부등식 하나를 만족하는 함수 $w$를 아무거나 찾으면 위쪽 어림을 얻습니다. $w$로 직선을 쓰면 (2)의 $2\sqrt K$가 나오고, KPP형에서는 이 어림이 아래쪽 어림과 맞닿습니다.

## 증명

:::idea
$1$에서 끝나는 해 $Q_c$는 어떤 $c$에서도 있다. 진행파가 있는지는 $Q_c$가 왼쪽 끝 $0$에서 $0$이 되는지로 정해진다. $Q_c(0+)$는 $c$에 대하여 단조감소하고 립시츠 연속이므로 $0$이 되는 $c$의 집합은 왼쪽이 닫힌 반직선이다.
:::

:::hint
$w$가 (4)의 조건을 만족하면 $Q_c \le w$입니다. 기울기 방정식의 (4)에서 어느 것을 쓰면 됩니까?
:::

:::hint
$\sqrt{2F(1)} \le c^*$는 $Q_0(0+)$의 값과, $c$가 바뀔 때 $Q_c$가 얼마나 변하는지에서 나옵니다.
:::

:::proof
기울기 방정식의 항목의 번호는 "기울기의 (n)"으로 적는다. [[mean-value-theorem|평균값 정리]]에 의해 $f(s)/s \le \max_{[0, 1]}|f'|$이므로 $K$는 실수이고, $K \ge f'(0)$이다.

**(4)의 한쪽.** $w$가 (4)의 조건을 만족한다고 하자. $I = (0, 1)$, $A = c$, $g = f$, $p = Q_c$로 두고 기울기의 (4)의 (iv)를 쓰면 $Q_c \le w$이다. 따라서 $Q_c(0+) = 0$이다.

**(1).** 기울기의 (1)에 의해 빠르기 $c$의 진행파가 있으면 그 기울기 $p$는 $(0, 1)$에서 양수이고 $p(1-) = 0$이므로 $p = Q_c$이고, $Q_c(0+) = 0$이다. 거꾸로 $Q_c(0+) = 0$이면 $Q_c$가 진행파를 준다. 그러므로 진행파가 있는 빠르기의 집합은 $S = \{c : Q_c(0+) = 0\}$이고, 같은 빠르기의 두 진행파는 같은 기울기 $Q_c$를 가지므로 서로 옮긴 것이다.

기울기의 (3)의 (iii)에서 $u \to 0+$로 보내면 $c < c'$일 때
$$
0 \le Q_c(0+) - Q_{c'}(0+) \le c' - c
$$
이다. 따라서 $c \in S$이고 $c < c'$이면 $Q_{c'}(0+) = 0$이므로 $c' \in S$이다. 또 $S$의 수열이 $c$로 수렴하면 이 부등식에 의해 $Q_c(0+) = 0$이므로 $S$는 닫힌집합이다. $c \ge 2\sqrt K$이면 $w(u) = \tfrac c2u$가
$$
c - \frac{f(u)}{w(u)} \ge c - \frac{2K}{c} \ge \frac c2 = w'(u)
$$
를 만족하므로 위에서 보인 것에 의해 $c \in S$이다. 마지막으로 $F(1) > 0$이므로 진행파의 (2)에 의해 $S$의 원소는 모두 양수이다. 그러므로 $S$는 공집합이 아니고 아래로 유계인 닫힌집합이며, $c^* = \min S > 0$이고 $S = [c^*, \infty)$이다.

**(7)과 (4)의 나머지.** $c < c^*$이면 $c \notin S$이고 $Q_c(0+) \ge 0$이므로 $Q_c(0+) > 0$이다. $c \ge c^*$이면 $w = Q_c$가 (4)의 조건을 만족한다.

**(2).** 위쪽 어림은 이미 보였다. $c = c^*$에서 $Q_c$는 $0$에서 $0$이므로 기울기의 (5)의 (ii)를 $A = c$, $g = f$, $g_0 = f'(0)$으로 쓰면 $c^2 \ge 4f'(0)$이다. 또 기울기의 (3)의 (ii)에서 $Q_0(0+) = \sqrt{2F(1)}$이므로 $\sqrt{2F(1)} = Q_0(0+) - Q_{c^*}(0+) \le c^*$이다.

**(3).** KPP형이면 $f(s)/s \le f'(0)$이므로 $K = f'(0)$이고, (2)의 양쪽이 맞닿는다.

**(5).** $c = c_2^*$라 하고 $w$를 $f_2$에 대한 $Q_c$라 하자. $w(0+) = 0$이고 $w' = c - f_2/w \le c - f_1/w$이므로, (4)에 의해 $c \ge c_1^*$이다.

**(6).** $p = Q_c$라 하면 $-\varphi' = p(\varphi)$이다. $p' < c$이고 $p(0+) = 0$이므로 $p(u) \le cu$이다. 따라서 $\varphi' \ge -c\varphi$이고 $(\varphi e^{cz})' \ge 0$이다. 이것이 (i)이다. (ii)의 가정에서는 기울기의 (5)의 (iii)에 의해 $p(u)/u$가 $u \to 0+$일 때 $\tfrac12(c \pm \sqrt{c^2 - 4f'(0)})$ 가운데 하나로 수렴하므로, $u_1$이 있어 $0 < u \le u_1$에서 $p(u) \ge \kappa u$이다. $\varphi(z_1) = u_1$이면 $z \ge z_1$에서 $(\varphi e^{\kappa z})' \le 0$이므로 $\varphi(z)e^{\kappa z}$은 $z \ge 0$에서 유계이다. (iii)에서는 $f'(1) < 0$이므로 $1$ 가까이에서 $f(u) \ge \tfrac12|f'(1)|(1 - u)$이다. 기울기의 (3)의 (ii)에 의해 양수 $\kappa$가 있어 그곳에서 $p(u) \ge \kappa(1 - u)$이다. $v = 1 - \varphi$는 $v' = p(\varphi) \ge \kappa v$를 $z$가 어떤 $z_2$ 이하일 때 만족하므로 $ve^{-\kappa z}$은 그곳에서 [[derivative-and-monotonicity|단조증가]]이고, $z \le 0$에서 유계이다.
:::

## 예시와 반례

:::example[로지스틱 반응항]
$f(s) = s(1 - s)$는 KPP형이고 $f'(0) = 1$이므로 $c^* = 2$입니다. 확산계수가 $\kappa$, 증가율이 $r$이면 단위를 되돌려 $2\sqrt{\kappa r}$입니다. 예를 들어 $\kappa = 0.5$ (km²/년), $r = 0.02$ (1/년)이라고 하면 가장 느린 빠르기는 $0.2$ (km/년)입니다. 수용량은 빠르기에 들어가지 않습니다.

(2)의 다른 아래쪽 어림은 $\sqrt{2 \cdot \tfrac16} \approx 0.577$로, 여기서는 $2$보다 약합니다.
:::

:::example[0에서 미분계수가 0인 반응항]
$f(s) = s^2(1 - s)$이면 $f'(0) = 0$이므로 첫째 아래쪽 어림은 아무것도 말하지 않습니다. 둘째 어림은 $\sqrt{2(\tfrac13 - \tfrac14)} \approx 0.408$이고, $K = \max s(1 - s) = \tfrac14$이므로 위쪽 어림은 $1$입니다.

정확한 값은 $c^* = \tfrac{1}{\sqrt2} \approx 0.707$입니다. $\beta = \tfrac{1}{\sqrt2}$라 하고 $p(u) = \beta u(1 - u)$라 하면 $p' = \beta - 2\beta u$이고 $\beta - f/p = \beta - u/\beta = \beta - 2\beta u$이므로, $p$는 빠르기 $\beta$의 기울기 방정식의 해이고 $p = Q_\beta$입니다. 따라서 $c^* \le \beta$입니다.

$c < \beta$인 빠르기의 진행파가 있다고 합시다. $c > 0$이고 $Q_c > Q_\beta$이며, $Q_c' < c$이고 $Q_c(0+) = 0$이므로 $Q_c(u) \le cu$입니다. 그러면 모든 $u$에서 $\beta(1 - u) < c$이고, $u \to 0$으로 보내면 $\beta \le c$가 되어 어긋납니다.
:::

:::example[견주는 함수로 어림 줄이기]
$f(s) = s(1 - s)(1 + 8s)$라 합시다. $f'(0) = 1$이므로 $c^* \ge 2$입니다. $(1 - s)(1 + 8s)$는 $s = \tfrac7{16}$에서 가장 크고 그 값이 $K = \tfrac{81}{32}$이므로 $c^* \le 2\sqrt K \approx 3.18$입니다.

$w(u) = 2u(1 - u)$를 (4)에 넣어 봅니다. $w' = 2 - 4u$이고 $c - f/w = c - \tfrac12 - 4u$이므로 $c \ge 2.5$이면 조건이 성립합니다. 따라서 $2 \le c^* \le 2.5$입니다. 직선을 포물선으로 바꾼 것만으로 위쪽 어림이 크게 줄었습니다.
:::

:::counterexample[0에서의 미분계수만으로는 정해지지 않는다]
$f(s) = s^2(1 - s)$에서는 $2\sqrt{f'(0)} = 0$이지만 $c^* = \tfrac{1}{\sqrt2}$입니다. (3)의 등식은 KPP형이라는 가정을 버리면 일반적으로 성립하지 않습니다.
:::

## 확인 질문

:::check[반응항이 3s(1 − s)이면 가장 느린 빠르기는 얼마인가?]
KPP형이고 $f'(0) = 3$이므로 $2\sqrt3 \approx 3.46$입니다.
:::

:::check[s(1 − s)²의 가장 느린 빠르기는 얼마인가? s(1 − s)보다 작은 반응항인데 더 느린가?]
$f(s)/s = (1 - s)^2 \le 1 = f'(0)$이므로 KPP형이고 $c^* = 2$입니다. 더 느리지 않습니다. (5)는 $c_1^* \le c_2^*$만 말하고, 두 반응항은 $0$에서의 미분계수가 같아서 여기서는 등호입니다. 이 $f$는 $f'(1) = 0$이지만 (1)–(5)에는 $f'(1)$에 대한 가정이 없습니다.
:::
