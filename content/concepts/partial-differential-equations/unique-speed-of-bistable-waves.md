---
title: 쌍안정 진행파의 하나뿐인 빠르기
title_en: The Unique Speed of Bistable Travelling Waves
aliases: [쌍안정 진행파, 점화형 진행파, 쌍안정 진행파의 빠르기, bistable wave, ignition wave, unique wave speed]
kind: theorem
field: partial-differential-equations
msc: ["35C07", "35K57", "34C37"]
level: grad
summary: 쌍안정형과 점화형 반응항에서는 진행파가 있는 빠르기가 정확히 하나이고, 진행파도 옮기는 것을 빼면 하나뿐이다. 낮은 쪽과 높은 쪽에서 오는 두 기울기 곡선이 문턱에서 만나는 빠르기가 하나뿐이라는 것으로 증명하고, 그 빠르기를 양쪽에서 어림한다.
requires: [travelling-wave-of-reaction-diffusion, slope-equation-of-a-travelling-wave, types-of-scalar-reaction-terms, intermediate-value-theorem, maximal-solution-leaves-compact-sets]
proof: full
sources:
  - ref: garnier-giletti-hamel-roques-inside-dynamics
    loc: "1절 식 (1.2) (p.1), 쌍안정형 (B)의 보기와 식 (1.3) 뒤의 문단 (p.2), 2절의 꼬리 식 (2.11), (2.12) (p.5)"
    checked: original
    note: "출처는 f 의 적분이 양수인 쌍안정형과 점화형에서 진행파가 있는 빠르기 c > 0 이 하나뿐이고 모양은 옮기는 것을 빼면 하나뿐이라고 증명 없이 적는다. 이 항목은 적분이 0 이거나 음수인 쌍안정형도 다룬다((4)). 꼬리에 대하여 출처는 주된 항까지 적고 (3)은 그보다 약한 부등식만 말한다. 예시 '어림과 정확한 값'의 반응항은 출처가 쌍안정형의 보기로 드는 삼차식과 같다. 모든 증명은 이 사이트에서 썼다."
  - ref: muratov-zhong-threshold-phenomena
    loc: "2절 Proposition 2.3과 그 앞의 문단 (p.5)"
    checked: original
    note: "출처는 f′(0) ≤ 0 인 경우에 1 에서 0 으로 내려가는 진행파를 무게 e^{cx} 을 준 에너지의 최소점으로 얻고, 그 빠르기 c† > 0 과 모양이 (옮기는 것을 빼면) 하나뿐이라는 것을 다른 논문의 정리에서 가져온다. 명제의 적분 조건은 ∫₀^{u₀} f(u)du < 0 으로 인쇄되어 있고, 3절의 (3.2)(p.9)는 ∫₀¹ f > 0 을 가정한다. 이 항목의 (1)은 뒤의 부호를 쓰고, 에너지의 최소점 대신 기울기 방정식으로 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$f$는 [[types-of-scalar-reaction-terms|쌍안정형이거나 점화형]]이고 $a$는 그 문턱이다. $F(s) = \int_0^s f$, $L = \max_{[0, 1]}|f'|$라 하자. 진행파는 [[travelling-wave-of-reaction-diffusion|진행파와 그 빠르기의 부호]]의 것이고, $P_c$와 $Q_c$는 [[slope-equation-of-a-travelling-wave|기울기 방정식]]의 (2)와 (3)의 것이다. $P_c$는 $(0, a]$에서, $Q_c$는 $b = a$로 두어 $(a, 1)$에서 정해진다. $F(1) > 0$이라 하자. 점화형이면 이것은 늘 성립한다.

1. (**하나뿐인 빠르기**) 진행파가 있는 빠르기 $c^*$가 정확히 하나 있고 $c^* > 0$이다. 진행파는 옮기는 것을 빼면 하나뿐이다.
2. (어림) $f \le 0$인 쪽의 넓이를 $m = -F(a)$라 하자. $m \ge 0$이고
   $$
   \begin{aligned}
   &\sqrt{2(F(1) + m)} - \sqrt{2m} \\
   &\ \le c^* < 2\Bigl(\sup_{a < s < 1}\frac{f(s)}{s}\Bigr)^{1/2}
   \end{aligned}
   $$
   이다. 점화형이면 $m = 0$이므로 $\sqrt{2F(1)} \le c^*$이다.
3. (꼬리) $\varphi$가 (1)의 진행파이고 $\Lambda = c^* + \sqrt L$이라 하자. 양수 $C$, $\kappa$가 있어 $z \ge 0$에서
   $$
   C^{-1}e^{-\Lambda z} \le \varphi(z) \le Ce^{-c^*z}
   $$
   이고 $z \le 0$에서 $C^{-1}e^{\Lambda z} \le 1 - \varphi(z) \le Ce^{\kappa z}$이다. $C$를 키우면 $\varphi$와 $1 - \varphi$ 대신 $-\varphi'$을 써도 같은 부등식이 성립한다.
4. (적분이 양수가 아닐 때) $f$가 쌍안정형이라 하자. 여기서는 $F(1)$의 부호를 가정하지 않는다. 진행파가 있는 빠르기 $c^*$는 언제나 정확히 하나이고, 진행파는 옮기는 것을 빼면 하나뿐이다. $c^*$의 부호는 $F(1)$의 부호와 같고, $F(1) = 0$이면 $c^* = 0$이다.
5. (느린 빠르기에서 일어나는 일) $0 \le c < c^*$라 하자. $Q_c$는 기울기 방정식의 양의 해로 $(0, 1)$ 전체로 이어지고 $Q_c(0+) > 0$이다.
:::

:::english
Let $f$ be bistable or of ignition type with threshold $a$. Put $F(s) = \int_0^s f$ and $L = \max_{[0, 1]}|f'|$. Travelling waves are as defined earlier; $P_c$ on $(0, a]$ and $Q_c$ on $(a, 1)$ (with $b = a$) are those of (2) and (3) of the slope equation. Assume $F(1) > 0$, which always holds for the ignition type.

1. (**A single speed**) There is exactly one speed $c^*$ for which a travelling wave exists, and $c^* > 0$. The wave is unique up to shifts.
2. (Bounds) Let $m = -F(a)$ be the area on the side where $f \le 0$. Then $m \ge 0$ and $\sqrt{2(F(1) + m)} - \sqrt{2m} \le c^* < 2\bigl(\sup_{a < s < 1} f(s)/s\bigr)^{1/2}$. For the ignition type $m = 0$, so $\sqrt{2F(1)} \le c^*$.
3. (Tails) Let $\varphi$ be the wave in (1) and $\Lambda = c^* + \sqrt L$. There are positive $C$, $\kappa$ with $C^{-1}e^{-\Lambda z} \le \varphi(z) \le Ce^{-c^*z}$ for $z \ge 0$ and $C^{-1}e^{\Lambda z} \le 1 - \varphi(z) \le Ce^{\kappa z}$ for $z \le 0$. With a larger $C$ the same inequalities hold with $-\varphi'$ in place of $\varphi$ and of $1 - \varphi$.
4. (When the integral is not positive) Let $f$ be bistable, with no assumption on the sign of $F(1)$. There is always exactly one speed $c^*$ for which a travelling wave exists, and the wave is unique up to shifts. The sign of $c^*$ is that of $F(1)$, and $c^* = 0$ if $F(1) = 0$.
5. (Below the speed) Let $0 \le c < c^*$. Then $Q_c$ continues as a positive solution of the slope equation to all of $(0, 1)$, and $Q_c(0+) > 0$.
:::

## 직관

쌍안정형에서는 $0$도 $1$도 안정합니다. 앞쪽에 조금 퍼져 나간 양은 문턱 $a$보다 작으면 스스로 줄어들거나(쌍안정형) 그대로 있으므로(점화형), 앞쪽이 혼자서 경계를 끌고 갈 수 없습니다. 뒤쪽의 높은 곳이 확산으로 밀어서 문턱을 넘겨 주어야 합니다. 얼마나 빨리 넘길 수 있는지는 전체 모양이 정하고, 그래서 빠르기에 여유가 없습니다.

기울기의 그림에서는 이렇게 보입니다. $0$에서 출발하는 곡선 $P_c$는 빠르기가 커지면 위로 올라가고, $1$에서 끝나는 곡선 $Q_c$는 아래로 내려갑니다. 높이 $a$인 곳에서 두 곡선의 높이를 견주면, 느릴 때는 $Q_c$가 위에 있고 빠를 때는 $P_c$가 위에 있습니다. 한쪽은 오르기만 하고 다른 쪽은 내리기만 하므로 만나는 빠르기는 하나입니다.

단안정형에서는 $0$에서 출발하는 곡선이 여럿일 수 있습니다. 그 여유가 반직선만큼의 빠르기를 주었습니다.

## 증명

:::idea
$D(c) = P_c(a) - Q_c(a+)$는 연속이고 순증가하며, $c$가 $0$에 가까우면 음수이고 크면 양수이다. $D(c) = 0$인 $c$에서 두 곡선을 이으면 진행파가 된다.
:::

:::hint
$c$가 $0$에 가까울 때 $D$의 부호는 $F(1)$의 부호로 정해집니다. $P_0$과 $Q_0$은 식으로 적힙니다.
:::

:::hint
$F(1) < 0$이면 진행파를 뒤집으세요.
:::

:::proof
기울기 방정식의 항목의 번호는 "기울기의 (n)"으로 적는다. $[0, a]$에서 $f \le 0$이고 $(a, 1)$에서 $f > 0$이므로 $c > 0$이면 $P_c$와 $Q_c$가 모두 있다. 쌍안정형이면 $(0, a)$에서 $f < 0$이므로 $c = 0$에서도 그렇다. 점화형이면 $F(1) > 0$이라는 것은 [[types-of-scalar-reaction-terms|반응항의 세 종류]]의 (3)의 (i)이다.

**$D$의 성질.** 쌍안정형이면 $c \ge 0$에서, 점화형이면 $c > 0$에서 $D(c) = P_c(a) - Q_c(a+)$라 하자. $c < c'$이면 기울기의 (2)의 (iii)과 (3)의 (iii)에 의해 $0 < P_{c'}(a) - P_c(a) \le (c' - c)a$이고 $0 \le Q_c(a+) - Q_{c'}(a+) \le (c' - c)(1 - a)$이므로
$$
0 < D(c') - D(c) \le c' - c
$$
이다. 곧 $D$는 연속이고 순증가한다. $c > 0$이면 $P_c(a) \ge ca$이고 $Q_c(a+) \le Q_0(a+)$이므로 $D(c) \ge ca - Q_0(a+)$이고, $c$가 크면 $D(c) > 0$이다.

$D_0 = \sqrt{2m} - \sqrt{2(F(1) + m)}$라 하자. 기울기의 (3)의 (ii)에서 $Q_0(a+) = \sqrt{2(F(1) - F(a))} = \sqrt{2(F(1) + m)}$이다. 쌍안정형이면 $P_0(a) = \sqrt{2m}$이므로 $D(0) = D_0$이다. 점화형이면 $m = 0$, $P_c(a) = ca$이고 $c \to 0+$일 때 $Q_c(a+) \to Q_0(a+)$이므로 $D(c) \to D_0$이다. 두 경우 모두 $c > 0$에서
$$
D(c) \le D_0 + c
$$
이다.

**(1).** $F(1) > 0$이므로 $D_0 < 0$이고, [[intermediate-value-theorem|사잇값 정리]]와 순증가에 의해 $D(c^*) = 0$인 $c^* > 0$이 정확히 하나 있다. 빠르기 $c$의 진행파가 있다고 하자. 진행파의 (2)에 의해 $c > 0$이다. 그 기울기 $p$는 $p(0+) = p(1-) = 0$이므로 유일성에 의해 $(0, a]$에서 $P_c$이고 $(a, 1)$에서 $Q_c$이다. $p$는 $a$에서 연속이므로 $D(c) = 0$이고 $c = c^*$이다. 같은 까닭으로 기울기는 하나뿐이고, 기울기의 (1)에 의해 진행파는 옮기는 것을 빼면 하나뿐이다. 거꾸로 $c = c^*$라 하자. $Q_c(a+) = P_c(a) > 0$이므로 $Q_c$는 $a$를 지나 왼쪽으로 이어지고, $a$에서 $P_c$와 값이 같으므로 해의 유일성에 의해 $(0, a]$에서 $P_c$와 같다. 이은 함수는 $(0, 1)$에서 양수인 기울기 방정식의 해이고 양 끝에서 $0$이므로 진행파를 준다.

**(2).** $0 = D(c^*) \le D_0 + c^*$가 아래쪽 어림이다. $K = \sup_{(a, 1)} f(s)/s$, $c = 2\sqrt K$, $w(u) = \tfrac c2u$라 하자. $(a, 1)$에서 $c - f/w \ge c - \tfrac{2K}{c} = \tfrac c2 = w'$이므로 기울기의 (4)의 (iv)에 의해 $Q_c \le w$이고
$$
Q_c(a+) \le \tfrac12ca < ca \le P_c(a)
$$
이다. 따라서 $D(c) > 0$이고 $c^* < c$이다.

**(3).** $c = c^*$라 하고 $p$를 진행파의 기울기라 하자. $(0, a]$에서 $cu \le p(u) \le \Lambda u$이므로(기울기의 (2)의 (ii)), $\varphi \le a$인 곳에서 $-\Lambda\varphi \le \varphi' \le -c\varphi$이다. $\varphi(z_1) = a$이면 $z \ge z_1$에서 $\varphi e^{cz}$은 단조감소하고 $\varphi e^{\Lambda z}$은 단조증가한다. $z$가 $0$과 $z_1$ 사이에 있는 동안에는 두 함수 모두 양의 상수 사이에 있으므로 첫째 부등식이 나온다. $f'(1) < 0$이므로 $1$ 가까이에서 $f(u) \ge \tfrac12|f'(1)|(1 - u)$이고, 기울기의 (3)의 (ii)에 의해 양수 $\kappa$가 있어 $1$ 가까이에서 $\kappa(1 - u) \le p(u) \le \Lambda(1 - u)$이다. $v = 1 - \varphi$는 $z$가 어떤 $z_2$ 이하일 때 $\kappa v \le v' \le \Lambda v$를 만족하므로 둘째 부등식이 같은 방법으로 나온다. $-\varphi' = p(\varphi)$이고 $-\varphi'$은 연속인 양수이므로 $-\varphi'$에 대한 말은 위의 $p$의 어림에서 나온다.

**(4).** $F(1) > 0$이면 (1)이다. $F(1) = 0$이라 하자. 진행파의 (2)에 의해 빠르기는 $0$뿐이다. $D(0) = D_0 = 0$이므로 (1)의 뒷부분의 논증을 $c = 0$에서 그대로 쓰면 진행파가 있고, 기울기가 하나뿐이라는 것도 같다. $F(1) < 0$이라 하자. 반응항의 세 종류의 (4)에 의해 $\tilde f(s) = -f(1 - s)$는 쌍안정형이고 적분은 $-F(1) > 0$이다. 진행파의 (3)에 의해 $f$의 빠르기 $c$의 진행파와 $\tilde f$의 빠르기 $-c$의 진행파가 하나씩 맞으므로(두 번 뒤집으면 처음으로 돌아온다), $\tilde f$에 (1)을 쓰면 된다. 부호는 진행파의 (2)이다.

**(5).** 점화형이고 $c = 0$이면 $Q_0$은 $(0, a]$에서 상수 $Q_0(a+) = \sqrt{2F(1)}$로 이어진다. 나머지 경우에는 $D(c) < 0$이므로 $Q_c(a+) > P_c(a) > 0$이고, $Q_c$는 $a$를 지나 왼쪽으로 이어진다. 두 해의 그래프는 만나지 않으므로 $(0, a]$에서 $Q_c$는 정해지는 동안 $P_c$보다 크다. 또 그곳에서 $Q_c' = c - f/Q_c \ge 0$이므로 $Q_c(u) \le Q_c(a)$이다. 따라서 $0 < \delta < a$마다 그래프가 $[\delta, a]$ 위에서 콤팩트 집합에 머물고, [[maximal-solution-leaves-compact-sets|콤팩트 집합을 벗어난다는 정리]]에 의해 $Q_c$는 $(0, a]$ 전체로 이어진다. 단조이므로 $Q_c(0+) \ge 0$이 있고, $0$이면 기울기의 (2)의 유일성에 의해 $Q_c = P_c$가 되어 어긋난다.
:::

## 예시와 반례

:::example[어림과 정확한 값]
$f(s) = s(1 - s)(s - a)$의 빠르기는 $\tfrac{1 - 2a}{\sqrt2}$입니다. [[travelling-wave-of-reaction-diffusion|진행파의 정의]]의 예시에서 이 빠르기의 진행파를 식으로 찾았고, (4)에 의해 다른 빠르기의 진행파는 없습니다.

$a = 0.1$이면 $c^* \approx 0.566$입니다. 어림과 견주어 봅니다. $F(1) = \tfrac{0.8}{12} \approx 0.0667$이고 $m = -F(0.1) \approx 0.000158$이므로 아래쪽 어림은 $0.366 - 0.018 \approx 0.348$입니다. $f(s)/s = (1 - s)(s - 0.1)$의 최댓값은 $0.45^2 = 0.2025$이므로 위쪽 어림은 $2 \times 0.45 = 0.9$입니다.
:::

:::example[문턱이 반을 넘을 때]
$a = 0.7$이면 $c^* = \tfrac{1 - 1.4}{\sqrt2} \approx -0.283$입니다. 적분 $F(1) = -\tfrac{0.4}{12}$이 음수이므로 $1$이던 땅이 $0$으로 바뀌어 갑니다. 높은 곳에 있던 개체군이라도 문턱이 높으면 경계가 물러납니다.
:::

:::example[점화형의 어림]
$s \le \tfrac12$에서 $f(s) = 0$, $s > \tfrac12$에서 $f(s) = (s - \tfrac12)^2(1 - s)$라 합시다. $s = \tfrac12$에서도 연속미분가능하고 $f'(1) = -\tfrac14$입니다. $t = s - \tfrac12$로 바꾸면 $F(1) = \int_0^{1/2} t^2(\tfrac12 - t)\,dt = \tfrac1{48} - \tfrac1{64} = \tfrac1{192}$이므로 $c^* \ge \sqrt{\tfrac1{96}} \approx 0.102$입니다. $f(s)/s$의 최댓값은 $s \approx 0.809$에서 약 $0.0225$이므로 $c^* < 0.301$입니다. 수치로 두 곡선을 맞추어 보면 $c^*$는 약 $0.12$입니다. 이 마지막 수는 계산한 것이고 증명한 것은 아닙니다.
:::

:::counterexample[단안정형에서는 빠르기가 하나가 아니다]
$f(s) = s(1 - s)$에서는 $2$ 이상의 모든 빠르기에 진행파가 있습니다. 위의 증명이 통하지 않는 곳은 $P_c$입니다. $0$ 가까이에서 $f > 0$이므로 $0$에서 출발하는 해가 하나라는 것을 보이는 논증의 부호가 반대가 됩니다.
:::

## 확인 질문

:::check[쌍안정형 반응항에서 서 있는 진행파가 있다면 무엇을 알 수 있는가?]
$c^* = 0$이므로 $F(1) = 0$입니다. 거꾸로 $F(1) = 0$이면 (4)에 의해 서 있는 진행파가 있습니다. $0$과 $1$에서 퍼텐셜의 높이가 같은 경우입니다.
:::

:::check[쌍안정형 f에서 F(1) > 0이다. 0 ≤ s ≤ a에서는 그대로 두고 a < s < 1에서만 f를 키워 다른 쌍안정형으로 만들면 빠르기는 어떻게 되는가?]
느려지지 않습니다. $P_c$는 그대로입니다. $f_1 \le f_2$이면 $f_2$의 $Q_c$는 $w' = c - f_2/w \le c - f_1/w$를 만족하므로 기울기의 (4)의 (iv)에 의해 $f_1$의 $Q_c$ 이상입니다. 그러므로 $D_2 \le D_1$이고, $D_1$의 영점에서 $D_2 \le 0$이므로 $D_2$의 영점은 그보다 작지 않습니다.
:::
