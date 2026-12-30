---
title: 퍼텐셜 에너지와 에너지 보존
title_en: Potential Energy and Conservation of Energy
aliases: [에너지 보존 법칙, 역학적 에너지의 보존, 운동에너지, 보존력, 소산하는 힘, conservation of energy, kinetic energy, conservative force, dissipative force]
kind: theorem
field: mechanics
msc: ["70H33", "34C14"]
level: undergrad
summary: 힘이 퍼텐셜 에너지의 그래디언트에 음의 부호를 붙인 것이면 운동에너지와 퍼텐셜 에너지의 합이 운동을 따라 일정하다. 속도에 수직인 힘을 더해도 그렇고, 속도를 거스르는 힘을 더하면 합이 커지지 않는다. 이 합은 속도를 누르므로, 퍼텐셜 에너지가 아래로 유계이거나 낮은 에너지의 자리가 콤팩트 집합을 이루면 운동은 끝나지 않는다.
requires: [open-set-in-metric-space, positive-definite-matrix, newton-equation-of-motion, derivative-along-solutions, vector-fields-and-forms, k-times-continuously-differentiable, continuously-differentiable-map, compact-space, potential-of-a-vector-field, newtonian-equation-and-energy, rules-for-k-times-continuously-differentiable-maps, symmetric-matrix-has-eigenvalue, self-adjoint-map, curves-and-mean-value-inequality, continuous-partials-imply-differentiable, chain-rule-along-a-curve, derivative-and-monotonicity, heine-borel-in-rn, cross-product]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "1.3절, 식 (1.45) (p.38), Example 1.4와 식 (1.47) (pp.38–39)"
    checked: original
    note: "출처는 라그랑지언이 시각에 따라 달라지지 않으면 일반화 속도와 일반화 운동량의 곱의 합에서 라그랑지언을 뺀 양이 일정함을 보이고, 여러 질점의 라그랑지언에서 그 값이 운동에너지와 퍼텐셜 에너지의 합임을 계산한다. 이 항목은 라그랑지언을 쓰지 않고 뉴턴 방정식의 해를 따라 바로 미분하며, 속도에 수직인 힘과 속도를 거스르는 힘을 더한 경우를 함께 다룬다. (3)과 (4)는 이 어림을 최대 해의 존재 구간에 쓴 것이다."
  - ref: teschl-ode-dynamical-systems
    loc: "6.7절 Newton's equation in one dimension, 식 (6.42)–(6.46) (p.203), 연습문제 6.26 (p.207)"
    checked: original
    note: "출처는 질량이 1이고 변수가 하나인 방정식에서 운동에너지와 퍼텐셜 에너지의 합을 해를 따라 미분해 일정함을 보인다. (1)의 (i)에서 N = 1, G = 0인 경우이다. 연습문제 6.26은 속도에 비례하는 마찰이 있는 진자에서 에너지가 보존되는지를 묻고, 이것은 조건 (나)의 힘이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처 메모 두 곳과 각속도의 이름, 설명 글의 일반 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$N$은 자연수, $Q$는 $\mathbb{R}^N$의 [[open-set-in-metric-space|열린집합]], $\mathsf{M}$은 $N \times N$ [[positive-definite-matrix|양의 정부호]] 대칭행렬이다. 상태공간 $Q \frown \mathbb{R}^N$과 자리, 속도, 뉴턴 방정식과 그 해, 처음 상태와 최대 해는 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 것이고, 제일적분은 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 것이다. 그래디언트 $\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식]]의 것이다.

$W : Q \to \mathbb{R}$는 두 번 연속미분가능하고([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]), $G : Q \frown \mathbb{R}^N \to \mathbb{R}^N$은 [[continuously-differentiable-map|연속미분가능한 사상]]이다. $G = 0$이어도 된다. 힘이 $F(a, b) = -\operatorname{grad} W(a) + G(a, b)$인 뉴턴 방정식
$$
\begin{aligned}
\mathsf{M}y'' &= -\operatorname{grad} W(y) \\
&\quad + G(y, y')
\end{aligned}
$$
을 생각한다. $W$를 이 방정식의 **퍼텐셜 에너지**(potential energy)라 하고,
$$
\begin{aligned}
E(a, b) &= \tfrac{1}{2}\langle \mathsf{M}b, b \rangle \\
&\quad + W(a)
\end{aligned}
$$
로 정한 함수 $E : Q \frown \mathbb{R}^N \to \mathbb{R}$를 **에너지**(energy), 그 첫째 항 $\tfrac{1}{2}\langle \mathsf{M}b, b \rangle$를 **운동에너지**(kinetic energy)라 한다. $G$에 대한 다음 두 조건을 쓴다. (가)이면 (나)이다.

- (가) 모든 $a \in Q$, $b \in \mathbb{R}^N$에서 $\langle G(a, b), b \rangle = 0$이다.
- (나) 모든 $a \in Q$, $b \in \mathbb{R}^N$에서 $\langle G(a, b), b \rangle \le 0$이다.

$\mathsf{M}$의 가장 작은 고윳값을 $\mu$라 하면 $0 < \mu$이다. 다음이 성립한다.

1. (에너지의 변화) $y : I \to \mathbb{R}^N$이 해이면 $t$에서의 값이 $E(y(t), y'(t))$인 함수는 미분가능하고 그 도함수의 $t$에서의 값은 $\langle G(y(t), y'(t)), y'(t) \rangle$이다.
   - (i) (가)이면 $E$는 제일적분이고, 해마다 $E(y(t), y'(t))$는 $t$에 무관하다. 특히 $G = 0$이면 그렇다.
   - (ii) (나)이면 해마다 $t$에서의 값이 $E(y(t), y'(t))$인 함수는 단조감소이다.
2. (속도의 한계) $w_0$이 실수이고 $a \in Q$이며 $w_0 \le W(a)$이면 모든 $b \in \mathbb{R}^N$에서
   $$
   \mu\lVert b \rVert^2 \le 2\bigl(E(a, b) - w_0\bigr)
   $$
   이다.
3. (아래로 유계인 퍼텐셜 에너지) $Q = \mathbb{R}^N$이고 $W$가 아래로 유계라 하자. (나)이면 $t_0$에서의 처음 상태가 주어진 최대 해의 정의역에 $t_0 \le t$인 모든 실수 $t$가 든다. (가)이면 모든 최대 해의 정의역은 $\mathbb{R}$이다.
4. (낮은 에너지의 자리에 갇힌 운동) $c$가 실수이고 $Q_c = \{a \in Q : W(a) \le c\}$가 [[compact-space|콤팩트 집합]]이며, $a \in Q$, $b \in \mathbb{R}^N$이 $E(a, b) \le c$를 만족한다고 하자. $y : J \to \mathbb{R}^N$이 $t_0$에서의 처음 상태가 $a \frown b$인 최대 해라 하자. (나)이면 $t_0 \le t$인 모든 실수 $t$가 $J$에 들고 그 모든 $t$에서 $y(t) \in Q_c$이다. (가)이면 $J = \mathbb{R}$이고 모든 $t$에서 $y(t) \in Q_c$이다.
:::

:::english
Let $N$ be a natural number, $Q \subseteq \mathbb{R}^N$ open and $\mathsf{M}$ a positive definite symmetric $N \times N$ matrix. The phase space, positions, velocities, Newton's equation, its solutions, initial states and maximal solutions are those of the item on Newton's equation.

Let $W : Q \to \mathbb{R}$ be twice continuously differentiable and $G : Q \frown \mathbb{R}^N \to \mathbb{R}^N$ continuously differentiable; $G = 0$ is allowed. Consider Newton's equation with force $F(a, b) = -\operatorname{grad} W(a) + G(a, b)$, that is $\mathsf{M}y'' = -\operatorname{grad} W(y) + G(y, y')$. We call $W$ the potential energy, the function $E(a, b) = \tfrac{1}{2}\langle \mathsf{M}b, b \rangle + W(a)$ on the phase space the energy, and its first term the kinetic energy. We use two conditions on $G$, the first of which implies the second:

- (A) $\langle G(a, b), b \rangle = 0$ for all $a \in Q$, $b \in \mathbb{R}^N$;
- (B) $\langle G(a, b), b \rangle \le 0$ for all $a \in Q$, $b \in \mathbb{R}^N$.

Let $\mu$ be the smallest eigenvalue of $\mathsf{M}$; then $0 < \mu$. The following hold.

1. (Change of energy) If $y : I \to \mathbb{R}^N$ is a solution, the function with value $E(y(t), y'(t))$ at $t$ is differentiable with derivative $\langle G(y(t), y'(t)), y'(t) \rangle$. (i) Under (A), $E$ is a first integral and $E(y(t), y'(t))$ is independent of $t$ for every solution; in particular this holds if $G = 0$. (ii) Under (B), $E(y(t), y'(t))$ is a decreasing (not necessarily strictly) function of $t$ for every solution.
2. (Bound on the velocity) If $w_0$ is real, $a \in Q$ and $w_0 \le W(a)$, then $\mu\lVert b \rVert^2 \le 2(E(a, b) - w_0)$ for all $b \in \mathbb{R}^N$.
3. (Potential energy bounded below) Let $Q = \mathbb{R}^N$ and let $W$ be bounded below. Under (B) the domain of the maximal solution with given initial state at $t_0$ contains every real $t \ge t_0$. Under (A) the domain of every maximal solution is $\mathbb{R}$.
4. (Motions confined to positions of low energy) Let $c$ be real, let $Q_c = \{a \in Q : W(a) \le c\}$ be compact, and let $a \in Q$, $b \in \mathbb{R}^N$ satisfy $E(a, b) \le c$. Let $y : J \to \mathbb{R}^N$ be the maximal solution with initial state $a \frown b$ at $t_0$. Under (B) every real $t \ge t_0$ belongs to $J$ and $y(t) \in Q_c$ for these $t$. Under (A) we have $J = \mathbb{R}$ and $y(t) \in Q_c$ for all $t$.
:::

## 직관

산비탈에서 구슬을 굴리면 내려갈수록 빨라지고 올라갈수록 느려집니다. $W(a)$를 자리 $a$의 높이처럼 생각하면, 힘 $-\operatorname{grad} W(a)$는 가장 가파르게 내려가는 쪽을 향합니다. 높이가 줄어든 만큼 운동에너지가 늘어나므로 둘의 합은 그대로입니다. 비유가 맞지 않는 곳은, $W$의 그래프가 실제 언덕일 필요가 없고 $W$가 음수여도 된다는 것입니다. $W$에 상수를 더해도 힘은 달라지지 않으므로 에너지의 값 자체보다 값의 차가 뜻을 가집니다.

부호에 주의해야 합니다. 이 사이트의 다른 항목에서 벡터장 $F$의 [[potential-of-a-vector-field|퍼텐셜]]은 $\operatorname{grad} g = F$인 $g$입니다. 여기의 퍼텐셜 에너지 $W$는 $F = -\operatorname{grad} W$인 함수이므로, 그 말로는 $-W$가 $F$의 퍼텐셜입니다. $N = 1$이고 $\mathsf{M} = I_1$이며 $Q$가 구간이면 이 항목의 $E$는 [[newtonian-equation-and-energy|한 변수 뉴턴 방정식과 에너지]]의 $E$와 같고, 그 항목은 $W$를 퍼텐셜이라 부릅니다.

힘 $G$가 하는 일은 $\langle G, y' \rangle$로 나타납니다. 속도에 수직인 힘은 방향만 바꾸고 빠르기를 바꾸지 않으므로 에너지에 손대지 않습니다. 저항처럼 속도와 반대쪽으로 작용하는 힘은 에너지를 줄입니다.

에너지는 일정하다는 것 말고도 쓸모가 있습니다. $W$의 값이 어떤 수보다 작아질 수 없으면, 정해진 에너지로 낼 수 있는 빠르기에 한계가 생깁니다((2)). 속도가 유계이면 유한한 시간에 멀리 달아나지 못하므로 운동은 끝나지 않습니다((3)). 방정식을 풀지 않고도 해가 모든 시각에서 있음을 알게 됩니다.

## 증명

:::idea
$\tfrac{1}{2}\langle \mathsf{M}y', y' \rangle$를 미분하면 $\mathsf{M}$이 대칭이므로 $\langle \mathsf{M}y'', y' \rangle$이고, $W(y)$를 미분하면 $\langle \operatorname{grad} W(y), y' \rangle$이다. 방정식을 넣으면 둘의 합에는 $G$의 항만 남는다. (3)과 (4)는 이렇게 얻은 속도의 한계를 최대 해가 모든 시각까지 있을 조건에 넣는 것이다.
:::

:::hint
$\langle \mathsf{M}y', y' \rangle$를 내적의 곱의 규칙으로 미분하고, $\langle \mathsf{M}y', y'' \rangle = \langle y', \mathsf{M}y'' \rangle$임을 쓰라.
:::

:::hint
(4)에서는 운동에너지가 $0$ 이상이므로 $W(y(t)) \le E(y(t), y'(t)) \le c$이다. 콤팩트 집합 $Q_c$ 위에서 연속함수 $W$는 최솟값을 갖는다.
:::

:::proof
$W$가 두 번 연속미분가능하므로 $\operatorname{grad} W$는 연속미분가능하고([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (i)), $a \frown b$를 $a$로 보내는 선형사상과의 합성과 $G$를 더한 $F$도 연속미분가능하다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (5)). 따라서 이 방정식은 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 뉴턴 방정식이다. 아래에서 "뉴턴 (n)"은 그 항목의 번호이다. 같은 규칙으로 $E$도 연속미분가능하다. $\tfrac{1}{2}\langle \mathsf{M}b, b \rangle$는 $b$의 성분의 곱에 상수를 곱해 더한 것이기 때문이다. (가)이면 (나)인 것은 정의에서 바로 나온다. [[symmetric-matrix-has-eigenvalue|대칭행렬의 실고윳값]]의 (3)에 의해 $\mu = \inf \mathcal{R}_{\mathsf{M}}$이 $\mathsf{M}$의 가장 작은 고윳값이고, 양의 정부호 행렬의 (3)의 (i)에 의해 $0 < \mu$이다.

**(1)** $y$가 해이면 $y$와 $y'$은 미분가능하다. $\mathsf{M}$은 대칭이므로 [[self-adjoint-map|자기수반사상과 대칭행렬]]의 (2)와 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)에 의해
$$
\begin{aligned}
&\bigl(\tfrac{1}{2}\langle \mathsf{M}y', y' \rangle\bigr)' \\
&= \tfrac{1}{2}\langle \mathsf{M}y'', y' \rangle + \tfrac{1}{2}\langle \mathsf{M}y', y'' \rangle \\
&= \langle \mathsf{M}y'', y' \rangle
\end{aligned}
$$
이다. [[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능]]의 (1)에 의해 $W$는 $y(t)$에서 미분가능하고 그 벡터는 $\operatorname{grad} W(y(t))$이므로, [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $(W \circ y)' = \langle \operatorname{grad} W(y), y' \rangle$이다. 둘을 더하면 도함수는
$$
\begin{aligned}
&\langle \mathsf{M}y'' + \operatorname{grad} W(y), y' \rangle \\
&\quad = \langle G(y, y'), y' \rangle
\end{aligned}
$$
이다. (가)이면 이것이 늘 $0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $E(y(t), y'(t))$는 상수이다. 뉴턴 (1)의 (ii)에 의해 1계 방정식 $x' = f(x)$의 해는 모두 $y \frown y'$ 꼴이므로, [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (2)에 의해 $E$는 제일적분이다. (나)이면 도함수가 $0$ 이하이므로 도함수와 증가·감소의 (3)에 의해 단조감소이다.

**(2)** 대칭행렬의 실고윳값의 (4)에 의해 $\mu\lVert b \rVert^2 \le \langle \mathsf{M}b, b \rangle = 2(E(a, b) - W(a)) \le 2(E(a, b) - w_0)$이다.

**(3)** 모든 $a \in \mathbb{R}^N$에서 $w_0 \le W(a)$인 실수 $w_0$을 잡는다. $y : J \to \mathbb{R}^N$이 최대 해이고 $E_0 = E(y(t_0), y'(t_0))$이라 하자. (나)이면 (1)의 (ii)에 의해 $t_0 \le t$인 $t \in J$에서 $E(y(t), y'(t)) \le E_0$이므로 (2)에 의해 $\lVert y'(t) \rVert^2 \le 2(E_0 - w_0)/\mu$이다. 따라서 $R = \sqrt{2(E_0 - w_0)/\mu}$와 $t_1 = t_0$으로 뉴턴 (4)의 (ii)를 쓰면 $J$는 위로 유계가 아니고, $J$는 구간이므로 $t_0 \le t$인 모든 실수 $t$가 $J$에 든다. (가)이면 모든 $t \in J$에서 $E(y(t), y'(t)) = E_0$이므로 같은 $R$가 $t \le t_0$에서도 맞고, $J$는 아래로도 유계가 아니다. 따라서 $J = \mathbb{R}$이다.

**(4)** $0 \le \langle \mathsf{M}b, b \rangle$이므로 $W(a) \le E(a, b) \le c$이고 $a \in Q_c$이다. 따라서 $Q_c$는 공집합이 아니고, $W$는 연속이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 $Q_c$ 위에서 최솟값 $w_0$을 갖는다. (나)이면 $t_0 \le t$인 $t \in J$에서 $W(y(t)) \le E(y(t), y'(t)) \le E(a, b) \le c$이므로 $y(t) \in Q_c$이고, (2)에 의해 $\lVert y'(t) \rVert^2 \le 2(c - w_0)/\mu$이다. $K_0 = Q_c$로 뉴턴 (4)의 (i)을 쓰면 $J$는 위로 유계가 아니다. (가)이면 모든 $t \in J$에서 $E(y(t), y'(t)) = E(a, b)$이므로 같은 어림이 $J$ 전체에서 성립하고, $J$는 아래로도 유계가 아니다.
:::

## 예시와 반례

:::example[속도에 수직인 힘]
질점 하나가 $\mathbb{R}^3$의 열린집합 $Q$에서 움직이고 $B : Q \to \mathbb{R}^3$이 연속미분가능한 사상이라 합시다. $G(a, b) = b \times B(a)$로 두면 [[cross-product|외적]]의 (3)에 의해 $\langle G(a, b), b \rangle = 0$이므로 (가)가 성립합니다. 따라서 $W$와 이 힘이 함께 있어도 에너지 $E$는 일정합니다. $W = 0$이면 운동에너지, 곧 빠르기가 일정합니다. $E$의 식에 $B$가 나타나지 않는다는 것에 주의하세요.
:::

:::example[저항이 있는 운동]
$k$가 양수이고 $G(a, b) = -kb$이면 $\langle G(a, b), b \rangle = -k\lVert b \rVert^2 \le 0$이므로 (나)입니다. $Q = \mathbb{R}^N$이고 $W(a) = \tfrac{1}{2}\lVert a \rVert^2$이면 $W$는 $0$ 이상이므로 (3)에 의해 모든 운동이 처음 시각 뒤의 모든 시각에서 있고, 에너지는 커지지 않습니다.
:::

:::counterexample[아래로 유계가 아닌 퍼텐셜 에너지]
$N = 1$, $Q = \mathbb{R}$, $\mathsf{M} = I_1$이고 $\mathbb{R}^1$의 원소를 실수로 적읍시다. $W(s) = -\tfrac{1}{2}s^4$이면 방정식은 $y'' = 2y^3$입니다. $y(t) = (1 - t)^{-1}$은 $t < 1$에서 $y' = (1 - t)^{-2}$, $y'' = 2(1 - t)^{-3} = 2y^3$이므로 해이고, $t$가 $1$에 다가갈 때 한없이 커집니다. 따라서 $0$에서의 자리와 속도가 모두 $1$인 최대 해는 $t = 1$에 이르지 못합니다. 에너지는 $\tfrac{1}{2}(1 - t)^{-4} - \tfrac{1}{2}(1 - t)^{-4} = 0$으로 일정합니다. 에너지가 보존된다는 것만으로는 해가 모든 시각에서 있다고 할 수 없습니다.
:::

:::counterexample[저항이 있는 운동의 과거]
$N = 1$, $Q = \mathbb{R}$, $\mathsf{M} = I_1$, $W = 0$이고 $G(a, b) = -b^3$이라 합시다. $-b^4 \le 0$이므로 (나)이고 $W$는 아래로 유계입니다. $y(t) = \sqrt{1 + 2t}$는 $-\tfrac{1}{2} < t$에서 $y' = (1 + 2t)^{-1/2}$, $y'' = -(1 + 2t)^{-3/2} = -(y')^3$이므로 해입니다. 과거로 갈수록 속도가 커져 $t$가 $-\tfrac{1}{2}$에 다가갈 때 한없이 커집니다. (3)에서 (나)일 때 처음 시각 뒤만 말하는 까닭입니다.
:::

## 확인 질문

:::check[퍼텐셜 에너지가 상수함수이고 힘 $G$가 없으면 에너지 보존은 무엇을 말하는가?]
$\operatorname{grad} W = 0$이므로 $\mathsf{M}y'' = 0$이고 $y'$은 상수입니다. 에너지 보존은 $\langle \mathsf{M}y', y' \rangle$가 일정하다는 것이어서, 속도 자체가 일정하다는 것보다 적은 정보를 줍니다. 에너지는 실수 하나이므로 운동을 모두 정하지 못합니다.
:::

:::check[에너지가 일정한 곡선은 언제나 뉴턴 방정식의 해인가?]
아닙니다. $N = 2$, $\mathsf{M} = I_2$, $W = 0$이면 반지름 $1$인 원을 빠르기 $1$로 도는 곡선 $(\cos t, \sin t)$의 에너지는 $\tfrac{1}{2}$로 일정하지만, 두 번 미분하면 $0$이 아니므로 $y'' = 0$의 해가 아닙니다. $\langle \mathsf{M}y'' + \operatorname{grad} W(y), y' \rangle = 0$은 괄호 안의 벡터가 속도에 수직이라는 것뿐입니다.
:::
