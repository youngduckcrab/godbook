---
title: 비리얼 정리와 라그랑주–야코비 항등식
title_en: Virial Theorem and the Lagrange–Jacobi Identity
aliases: [비리얼 정리, 라그랑주–야코비 항등식, 라그랑주-야코비 항등식, 동차 퍼텐셜, virial theorem, Lagrange–Jacobi identity, homogeneous potential]
kind: theorem
field: mechanics
msc: ["70F10", "37N05"]
level: undergrad
summary: 퍼텐셜 에너지가 자리에 대해 동차함수이면 자리의 크기를 재는 양의 이계도함수가 에너지와 퍼텐셜 에너지만으로 적힌다. 이 식에서 에너지가 양수인 만유인력의 운동은 크기가 한없이 커진다는 것, 어떤 힘에서는 음의 에너지의 운동이 반드시 유한한 시각에 끝난다는 것, 유계인 운동에서 운동에너지와 퍼텐셜 에너지의 시간 평균의 비가 정해진다는 것이 나온다.
requires: [positive-definite-matrix, open-set-in-metric-space, k-times-continuously-differentiable, real-power, energy-conservation-in-a-potential, newton-equation-of-motion, function-diverges-to-infinity, continuous-partials-imply-differentiable, chain-rule-along-a-curve, curves-and-mean-value-inequality, self-adjoint-map, derivative-and-monotonicity, fundamental-theorem-of-calculus-first-form, operator-norm, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: krishnaswami-senapati-three-body
    loc: "Box 12 (p.21)"
    checked: original
    note: "출처는 거리의 제곱에 반비례하는 퍼텐셜과 뉴턴 퍼텐셜에서 관성모멘트의 이계도함수가 각각 4E, 4E − 2V 라는 것을 푸아송 괄호로 적고, 앞의 경우에 에너지의 부호와 운동의 관계를 말한다. 이 항목은 뉴턴 방정식의 해를 따라 바로 두 번 미분하고, 차수 d 가 실수인 동차 퍼텐셜과 질량 행렬이 일반인 경우로 적는다. 시간 평균에 관한 (5)는 이 식을 적분한 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처 메모 두 곳과 각속도의 이름, 설명 글의 일반 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$N$은 자연수, $\mathsf{M}$은 $N \times N$ [[positive-definite-matrix|양의 정부호]] 대칭행렬이고, $Q$는 $\mathbb{R}^N$의 [[open-set-in-metric-space|열린집합]]으로서 $a \in Q$이고 $0 < s$이면 $sa \in Q$이다. $d$는 실수이고 $W : Q \to \mathbb{R}$는 두 번 연속미분가능하며([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]), 모든 $a \in Q$와 $0 < s$인 모든 실수 $s$에서
$$
W(sa) = s^dW(a)
$$
이다. 이런 $W$를 $d$차 **동차함수**(homogeneous function)라 한다. $s^d$는 [[real-power|양수의 실수 거듭제곱]]의 것이다. $W$를 퍼텐셜 에너지로 하는 뉴턴 방정식 $\mathsf{M}y'' = -\operatorname{grad} W(y)$와 그 에너지 $E$는 [[energy-conservation-in-a-potential|퍼텐셜 에너지와 에너지 보존]]의 것이고($G = 0$), 최대 해는 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 것이다. $y : J \to \mathbb{R}^N$은 최대 해이고 $t_0 \in J$이며, $t \in J$에서
$$
\begin{aligned}
\mathcal{I}(t) &= \langle \mathsf{M}y(t), y(t) \rangle, \\
T(t) &= \tfrac{1}{2}\langle \mathsf{M}y'(t), y'(t) \rangle
\end{aligned}
$$
로 쓴다. $E$는 이 운동의 에너지 $T(t) + W(y(t))$이고 $t$에 무관하다. 질점계이면 $\mathcal{I}$는 $\sum_i m_i\lVert y_i \rVert^2$이다. 다음이 성립한다.

1. (오일러의 식) 모든 $a \in Q$에서 $\langle \operatorname{grad} W(a), a \rangle = d\,W(a)$이다.
2. (라그랑주–야코비 항등식) $\mathcal{I}$는 두 번 미분가능하고 $\mathcal{I}' = 2\langle \mathsf{M}y, y' \rangle$이며
   $$
   \begin{aligned}
   \mathcal{I}'' &= 4T - 2d\,W(y) \\
   &= 4E - (4 + 2d)W(y)
   \end{aligned}
   $$
   이다. 특히 $d = -1$이면 $\mathcal{I}'' = 4E - 2W(y)$이고, $d = -2$이면 $\mathcal{I}'' = 4E$이다.
3. (양의 에너지) $-2 \le d$이고 $W$의 값이 모두 $0$ 이하이며 $0 < E$라 하자. $t_0 \le t$인 모든 $t \in J$에서
   $$
   \begin{aligned}
   \mathcal{I}(t) &\ge \mathcal{I}(t_0) \\
   &\quad + \mathcal{I}'(t_0)(t - t_0) \\
   &\quad + 2E(t - t_0)^2
   \end{aligned}
   $$
   이다. 따라서 $J$가 위로 유계가 아니면 $t$가 $\infty$로 갈 때 $\mathcal{I}(t)$는 $\infty$로 [[function-diverges-to-infinity|발산한다]].
4. ($d = -2$인 경우) $d = -2$이면 모든 $t \in J$에서
   $$
   \begin{aligned}
   \mathcal{I}(t) &= \mathcal{I}(t_0) \\
   &\quad + \mathcal{I}'(t_0)(t - t_0) \\
   &\quad + 2E(t - t_0)^2
   \end{aligned}
   $$
   이다. 이때 $E < 0$이면 $J$는 위로도 아래로도 유계이다.
5. (비리얼 정리) $J$가 위로 유계가 아니고, 실수 $R$가 있어 $t_0 \le t$인 모든 실수 $t$에서 $\lVert y(t) \rVert \le R$, $\lVert y'(t) \rVert \le R$라 하자. 그러면
   $$
   \begin{aligned}
   &\lim_{\tau \to \infty} \frac{1}{\tau}\int_{t_0}^{t_0 + \tau} \bigl(2T(t) \\
   &\qquad - d\,W(y(t))\bigr)\,dt = 0
   \end{aligned}
   $$
   이다. 이에 더해 $d \ne -2$이면 $T$와 $W(y)$의 $t_0$부터의 시간 평균은 수렴하고
   $$
   \begin{aligned}
   &\lim_{\tau \to \infty} \frac{1}{\tau}\int_{t_0}^{t_0 + \tau} T(t)\,dt \\
   &\quad = \frac{d}{d + 2}E, \\[4pt]
   &\lim_{\tau \to \infty} \frac{1}{\tau}\int_{t_0}^{t_0 + \tau} W(y(t))\,dt \\
   &\quad = \frac{2}{d + 2}E
   \end{aligned}
   $$
   이다.
:::

:::english
Let $N$ be a natural number, $\mathsf{M}$ a positive definite symmetric $N \times N$ matrix, and $Q \subseteq \mathbb{R}^N$ an open set such that $sa \in Q$ whenever $a \in Q$ and $0 < s$. Let $d$ be real and $W : Q \to \mathbb{R}$ twice continuously differentiable with $W(sa) = s^dW(a)$ for all $a \in Q$ and all real $s > 0$. Such a $W$ is called homogeneous of degree $d$. Consider Newton's equation $\mathsf{M}y'' = -\operatorname{grad} W(y)$ with energy $E$. Let $y : J \to \mathbb{R}^N$ be a maximal solution, $t_0 \in J$, and write $\mathcal{I}(t) = \langle \mathsf{M}y(t), y(t) \rangle$ and $T(t) = \tfrac{1}{2}\langle \mathsf{M}y'(t), y'(t) \rangle$ for $t \in J$. The energy $E = T(t) + W(y(t))$ of this motion is independent of $t$. For a system of point masses $\mathcal{I} = \sum_i m_i\lVert y_i \rVert^2$. The following hold.

1. (Euler's formula) $\langle \operatorname{grad} W(a), a \rangle = d\,W(a)$ for all $a \in Q$.
2. (Lagrange–Jacobi identity) $\mathcal{I}$ is twice differentiable, $\mathcal{I}' = 2\langle \mathsf{M}y, y' \rangle$ and $\mathcal{I}'' = 4T - 2d\,W(y) = 4E - (4 + 2d)W(y)$. In particular $\mathcal{I}'' = 4E - 2W(y)$ if $d = -1$, and $\mathcal{I}'' = 4E$ if $d = -2$.
3. (Positive energy) Suppose $-2 \le d$, all values of $W$ are at most $0$, and $0 < E$. Then $\mathcal{I}(t) \ge \mathcal{I}(t_0) + \mathcal{I}'(t_0)(t - t_0) + 2E(t - t_0)^2$ for all $t \in J$ with $t_0 \le t$. Hence, if $J$ is not bounded above, $\mathcal{I}(t)$ diverges to $\infty$ as $t \to \infty$.
4. (The case $d = -2$) If $d = -2$, then $\mathcal{I}(t) = \mathcal{I}(t_0) + \mathcal{I}'(t_0)(t - t_0) + 2E(t - t_0)^2$ for all $t \in J$. If in addition $E < 0$, then $J$ is bounded above and below.
5. (Virial theorem) Suppose $J$ is not bounded above and there is a real $R$ with $\lVert y(t) \rVert \le R$ and $\lVert y'(t) \rVert \le R$ for all real $t \ge t_0$. Then $\frac{1}{\tau}\int_{t_0}^{t_0 + \tau} (2T(t) - d\,W(y(t)))\,dt$ converges to $0$ as $\tau \to \infty$. If in addition $d \ne -2$, then the time averages of $T$ and $W(y)$ from $t_0$ converge, with limits $\frac{d}{d + 2}E$ and $\frac{2}{d + 2}E$ respectively.
:::

## 직관

$\mathcal{I}$는 질점들이 원점에서 얼마나 퍼져 있는지를 재는 수 하나입니다. 질점이 많으면 저마다의 자리를 구하는 것은 엄두를 내기 어렵지만, 퍼텐셜 에너지가 동차함수이면 이 수의 이계도함수는 에너지와 퍼텐셜 에너지만으로 적힙니다. 자리를 $s$배 하면 $W$가 $s^d$배가 된다는 성질이 $\langle \operatorname{grad} W(y), y \rangle$를 $W(y)$로 바꾸어 주기 때문입니다.

$\mathcal{I}''$이 양수이면 $\mathcal{I}$는 위로 휘어지고, 어떤 양수보다 늘 크면 결국 한없이 커집니다. 만유인력처럼 $d = -1$이고 $W$가 $0$ 이하이면 $4E - 2W(y)$는 $4E$ 이상이므로, 양의 에너지로 영원히 움직이는 계는 흩어집니다. 이것은 $\mathcal{I}$에 관한 말이므로 질점이 모두 멀어진다는 뜻은 아닙니다. 시각이 충분히 크면 그때마다 적어도 하나가 원점에서 멀리 있다는 뜻입니다.

$d = -2$이면 $\mathcal{I}''$은 상수이고 $\mathcal{I}$는 시각의 이차식입니다. $E < 0$이면 이 이차식은 언젠가 음수가 되는데 $\mathcal{I}$는 음수일 수 없으므로, 그 전에 운동이 끝나야 합니다. 방정식을 풀지 않고 해의 끝을 알아낸 것입니다.

(5)는 $\mathcal{I}'$이 유계라는 것만으로 나옵니다. 유계인 함수의 도함수를 긴 시간에 걸쳐 평균하면 $0$에 가까워집니다. 만유인력($d = -1$)이면 운동에너지의 평균은 $-E$이고 퍼텐셜 에너지의 평균은 $2E$입니다. 자리와 속도가 유계인 운동이라면 $T$의 평균이 $0$ 이상이므로 이때 $E \le 0$이기도 합니다.

## 증명

:::idea
$W(sa) = s^dW(a)$를 $s = 1$에서 미분하면 오일러의 식이다. $\mathcal{I}$를 두 번 미분하고 뉴턴 방정식을 넣으면 $4T - 2\langle \operatorname{grad} W(y), y \rangle$이다. 나머지는 이계도함수에 대한 정보를 두 번 적분하거나, $\mathcal{I}'$의 차를 $\tau$로 나누는 것이다.
:::

:::hint
$\mathcal{I}'' = 2\langle \mathsf{M}y', y' \rangle + 2\langle y, \mathsf{M}y'' \rangle$이다.
:::

:::hint
(4)에서 $\mathcal{I}(t) \ge 0$임을 쓰라. 이차항의 계수가 음수인 이차식은 $|t|$가 크면 음수이다.
:::

:::proof
$T$, $W(y)$, $\mathcal{I}$, $\mathcal{I}'$은 모두 $J$에서 연속이다. $y$는 두 번 미분가능하고 $W$는 연속이기 때문이다. $E$가 $t$에 무관한 것은 퍼텐셜 에너지와 에너지 보존의 (1)의 (i)이고, 질점계에서 $\mathcal{I}$의 식은 뉴턴 방정식과 상태공간의 (5)이다.

**(1)** $a \in Q$라 하자. $s \in (0, \infty)$에서의 값이 $sa$인 곡선은 $Q$에 들고 도함수가 $a$이다. [[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능]]의 (1)과 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $W(sa)$의 $s = 1$에서의 미분계수는 $\langle \operatorname{grad} W(a), a \rangle$이다. 양수의 실수 거듭제곱의 (7)의 (ii)에 의해 $s^dW(a)$의 $s = 1$에서의 미분계수는 $d\,W(a)$이다.

**(2)** $\mathsf{M}$이 대칭이므로 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)과 [[self-adjoint-map|자기수반사상과 대칭행렬]]의 (2)에 의해 $\mathcal{I}' = \langle \mathsf{M}y', y \rangle + \langle \mathsf{M}y, y' \rangle = 2\langle \mathsf{M}y, y' \rangle$이다. 한 번 더 미분하면 뉴턴 방정식과 (1)에 의해
$$
\begin{aligned}
\mathcal{I}'' &= 2\langle \mathsf{M}y', y' \rangle + 2\langle \mathsf{M}y, y'' \rangle \\
&= 4T + 2\langle y, \mathsf{M}y'' \rangle \\
&= 4T - 2\langle y, \operatorname{grad} W(y) \rangle \\
&= 4T - 2d\,W(y)
\end{aligned}
$$
이다. $T = E - W(y)$를 넣으면 $4E - (4 + 2d)W(y)$이다.

**(3)** $0 \le 4 + 2d$이고 $W(y) \le 0$이므로 (2)에 의해 $\mathcal{I}'' \ge 4E$이다. $t \in J$에 대하여
$$
\begin{aligned}
h(t) &= \mathcal{I}(t) - \mathcal{I}(t_0) \\
&\quad - \mathcal{I}'(t_0)(t - t_0) \\
&\quad - 2E(t - t_0)^2
\end{aligned}
$$
이라 하면 $h(t_0) = 0$, $h'(t_0) = 0$, $h'' = \mathcal{I}'' - 4E \ge 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $h'$은 단조증가이므로 $t_0 \le t$에서 $h'(t) \ge 0$이고, 같은 까닭으로 $h$는 $t_0 \le t$에서 단조증가이므로 $h(t) \ge 0$이다. $J$가 위로 유계가 아니라 하자. $r = t - t_0$이 $1$ 이상이면 $\mathcal{I}(t) \ge r\bigl(2Er - |\mathcal{I}'(t_0)|\bigr) - |\mathcal{I}(t_0)|$이고, $0 < E$이므로 실수 $M$이 주어지면 $2Er - |\mathcal{I}'(t_0)| \ge |M| + |\mathcal{I}(t_0)| + 1$인 $r \ge 1$에서 $\mathcal{I}(t) > M$이다. 이것이 $\infty$로 발산한다는 뜻이다.

**(4)** (2)에 의해 $\mathcal{I}'' = 4E$이므로 (3)의 $h$는 $J$ 전체에서 $h'' = 0$이다. 도함수와 증가·감소의 (1)을 두 번 쓰면 $h' = 0$, $h = 0$이다. $E < 0$이고 $r = t - t_0$이라 하자. $\mathsf{M}$은 양의 정부호이므로 $\mathcal{I}(t) \ge 0$이고, $|r| \ge 1$이면
$$
\begin{aligned}
0 &\le \mathcal{I}(t) \\
&\le |r|\bigl(\mathcal{I}(t_0) + |\mathcal{I}'(t_0)| - 2|E||r|\bigr)
\end{aligned}
$$
이다. 따라서 $|r| \le \max\{1, (\mathcal{I}(t_0) + |\mathcal{I}'(t_0)|)/(2|E|)\}$이고 $J$는 유계이다.

**(5)** (2)에 의해 $2T - d\,W(y) = \tfrac{1}{2}\mathcal{I}''$이고 이것은 연속이다. $0 < \tau$이면 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]의 (2)에 의해
$$
\begin{aligned}
&\int_{t_0}^{t_0 + \tau} \bigl(2T(t) - d\,W(y(t))\bigr)\,dt \\
&\quad = \tfrac{1}{2}\bigl(\mathcal{I}'(t_0 + \tau) - \mathcal{I}'(t_0)\bigr)
\end{aligned}
$$
이다. [[operator-norm|선형사상의 연산자 노름]]의 (2)와 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해, $\mathsf{M}$의 연산자 노름을 $C$라 하면 $t_0 \le t$에서 $|\mathcal{I}'(t)| \le 2CR^2$이다. 따라서 위의 적분의 절댓값은 $2CR^2$ 이하이고, $\tau$로 나누면 $\tau$가 $\infty$로 갈 때 $0$으로 수렴한다.

$d \ne -2$라 하자. $W(y) = E - T$이므로 $2T - d\,W(y) = (d + 2)T - dE$이다. 이것의 시간 평균이 $0$으로 수렴하므로 $T$의 시간 평균은 $dE/(d + 2)$로 수렴하고, $W(y) = E - T$의 시간 평균은 $E - dE/(d + 2) = 2E/(d + 2)$로 수렴한다.
:::

## 예시와 반례

:::example[만유인력을 주고받는 질점들]
$\gamma$가 양수이고 $Q$가 $i \ne j$일 때 $a_i \ne a_j$인 $a \in \mathbb{R}^{3n}$ 전체의 집합이며($n \ge 2$), $W(a)$가 $i < j$인 짝마다 $-\gamma m_im_j\lVert a_i - a_j \rVert^{-1}$을 더한 것이라 합시다. $a$를 $s$배 하면 거리가 모두 $s$배가 되므로 $W$는 $-1$차 동차함수이고 값은 음수입니다. (3)에 의해, 에너지가 양수이고 처음 시각 뒤의 모든 시각에서 있는 운동에서는 $\sum_i m_i\lVert y_i \rVert^2$이 한없이 커집니다. 곧 에너지가 양수이면 영원히 유계인 운동은 없습니다.
:::

:::example[원점으로 당기는 힘의 시간 평균]
$Q = \mathbb{R}^N$, $\mathsf{M} = I_N$, $W(a) = \tfrac{1}{2}\lVert a \rVert^2$이면 $d = 2$입니다. $y(t) = (\cos t)e_1$은 해이고 $E = \tfrac{1}{2}$입니다. $T = \tfrac{1}{2}\sin^2 t$와 $W(y) = \tfrac{1}{2}\cos^2 t$의 시간 평균은 둘 다 $\tfrac{1}{4}$로, (5)의 $\tfrac{2}{4}E$와 $\tfrac{2}{4}E$에 맞습니다.
:::

:::example[유한한 시각에 끝나는 운동]
$N = 1$, $\mathsf{M} = I_1$이고 $Q$가 양수 전체, $W(s) = -\tfrac{1}{2}s^{-2}$라 합시다($\mathbb{R}^1$의 원소를 실수로 적습니다). $d = -2$이고 방정식은 $y'' = -y^{-3}$입니다. $y(t) = \sqrt{1 - t^2}$은 $(-1, 1)$에서 해이고 $E = -\tfrac{1}{2}$입니다. $\mathcal{I}(t) = y(t)^2 = 1 - t^2$은 (4)의 식에 $\mathcal{I}(0) = 1$, $\mathcal{I}'(0) = 0$, $2E = -1$을 넣은 것과 같습니다. $t$가 $1$에 다가가면 $y$는 $0$에 다가가고 해는 거기에서 끝납니다.
:::

:::counterexample[유계가 아닌 운동의 시간 평균]
$W = 0$은 모든 $d$에 대해 $d$차 동차함수입니다. $y(t) = tb$($b \ne 0$, $\mathsf{M} = I_N$)이면 $T = \tfrac{1}{2}\lVert b \rVert^2$이므로 $2T - d\,W(y)$의 시간 평균은 $\lVert b \rVert^2$이고 $0$이 아닙니다. 속도는 유계이지만 자리가 유계가 아니어서 (5)의 가정이 깨집니다.
:::

## 확인 질문

:::check[$d < 0$이고 $0 \in Q$이면 $W$는 어떤 함수인가?]
$W = 0$뿐입니다. $0 \in Q$이고 $Q$가 열려 있으며 양수배에 닫혀 있으므로 $Q = \mathbb{R}^N$입니다. $W(0) = s^dW(0)$이 모든 양수 $s$에서 성립하므로 $W(0) = 0$입니다. $a \in \mathbb{R}^N$이면 $W(a) = s^{-d}W(sa)$이고, $s$가 $0^+$로 갈 때 $s^{-d}$은 $0$으로, $W(sa)$는 $W(0) = 0$으로 수렴하므로 $W(a) = 0$입니다. 그래서 음의 차수의 퍼텐셜 에너지는 원점을 뺀 영역에서 생각합니다.
:::

:::check[(3)에서 에너지가 양수라는 가정을 $0$ 이상으로 바꾸어도 되는가?]
부등식은 그대로 성립하지만 $\infty$로 발산한다는 결론은 나오지 않습니다. $W = 0$이고 $y$가 상수이면 $E = 0$이고 $\mathcal{I}$는 상수입니다.
:::
