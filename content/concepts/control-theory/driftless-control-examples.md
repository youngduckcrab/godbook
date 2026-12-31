---
title: 표류항이 없는 제어계의 예
title_en: Examples of Driftless Control Systems
aliases: [하이젠베르크 제어계, 비홀로노믹 적분기, 외바퀴 모형, Heisenberg system, nonholonomic integrator, kinematic unicycle]
kind: proposition
field: control-theory
msc: ["93B05", "93D15", "93B27"]
level: undergrad
summary: 제어가 둘이고 상태가 3차원인 두 제어계는 어느 두 점이든 이을 수 있지만, 상태로 정해지고 콤팩트 집합마다 립시츠인 되먹임으로는 원점에 점근 안정하게 세울 수 없다. 회전만으로 움직이는 제어계는 구면을 벗어나지 못한다.
requires: [chow-rashevskii-theorem, brockett-necessary-condition, lie-bracket-of-vector-fields, linear-control-system, equilibrium-and-stability, continuous-map, derivatives-of-cosine-and-sine, derivative-along-solutions, orthogonal-complement, connected-space]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.2.1 소절, Example 4, pp.21–22; 1.2.3 소절, Example 9, Remark 15, p.28"
    checked: original
    note: "출처의 Heisenberg system 은 셋째 성분의 부호가 이 항목과 반대이고, 괄호도 그만큼 부호가 바뀐다. 출처는 괄호 조건에서 제어가능하다는 것까지 적는다. Remark 15 는 사인함수처럼 진동하는 제어로 괄호의 방향을 얻는다고 적는데, (1)의 (ii)가 그런 제어이다. Example 4 의 Reeds–Shepp 제어계는 (2)의 외바퀴에서 두 제어의 크기를 1 이하로 묶은 것이다."
  - ref: simic-geometric-control-theory
    loc: "2절, Example 2.8, pp.6–7; 3절, Example 3.3, pp.11–12"
    checked: original
    note: "Example 2.8 은 둘째 벡터장이 (0, 1, x) 이고 첫째가 상수인 모형으로, (1)의 제어계와 셋째 좌표를 다르게 잡은 것이다. 출처는 원점에서 (0, 0, z)로 가는 데 네 구간에서 상수인 제어로 정사각형을 돈다. Example 3.3 의 외바퀴는 (2)의 두 벡터장과 같다."
  - ref: kvalheim-koditschek-feedback-stabilization
    loc: "1절, 식 (2), p.2; 1.1 소절의 외바퀴 모형, p.3; 4절, Example 1, p.12"
    checked: original
    note: "출처는 (1)의 제어계에서 닫힌 고리의 해가 하나로 정해지는 연속인 되먹임이 없다는 것을 브로킷의 정리의 귀결로 적고, Example 1 에서 (0, 0, ε) 꼴의 벡터가 제어계의 값이 아니라는 까닭을 든다. 외바퀴 모형은 방향을 원 위의 점으로 두는데, 이 항목은 각을 실수로 둔다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$X_1$, $X_2$가 $\mathbb{R}^3$ 위의 [[lie-bracket-of-vector-fields|매끄러운 벡터장]]일 때 제어계 $x' = u_1X_1(x) + u_2X_2(x)$를 생각한다. 다음이 성립한다.

1. (넓이를 재는 제어계) $X_1(x) = (1, 0, -x_2)$, $X_2(x) = (0, 1, x_1)$이라 하자. 곧
   $$
   \begin{aligned}
   x_1' &= u_1, \qquad x_2' = u_2, \\
   x_3' &= x_1u_2 - x_2u_1
   \end{aligned}
   $$
   이다.
   - (i) $[X_1, X_2](x) = (0, 0, 2)$이다. 모든 $p, q \in \mathbb{R}^3$과 $T > 0$에 대하여, $[0, T]$를 유한 개로 나눈 구간마다 상수인 제어로 시각 $0$에 $p$인 상태를 시각 $T$에 $q$로 보낼 수 있다.
   - (ii) (원을 돌기) $\varrho > 0$, $T > 0$, $\omega = \tfrac{2\pi}{T}$이고 $\sigma$는 $1$ 또는 $-1$이라 하자. 제어
     $$
     \begin{aligned}
     u_1(t) &= \varrho\omega\cos(\omega t), \\
     u_2(t) &= \sigma\varrho\omega\sin(\omega t)
     \end{aligned}
     $$
     는 시각 $0$에 $p$인 상태를 시각 $T$에 $p + (0, 0, 2\sigma\pi\varrho^2)$으로 보낸다.
   - (iii) (선형화) $x = 0$, $u = 0$에서의 선형화는 $x' = (u_1, u_2, 0)$이고, 이 [[linear-control-system|선형 제어계]]의 모든 상태궤적에서 $x_3$은 바뀌지 않는다.
   - (iv) (되먹임이 없다) [[continuous-map|연속]]인 $k_1, k_2 : \mathbb{R}^3 \to \mathbb{R}$ 가운데, $F = k_1X_1 + k_2X_2$가 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하고 $0$이 $x' = F(x)$의 점근 안정인 평형점이 되게 하는 것은 없다.
2. (외바퀴) $X_1(x) = (\cos x_3, \sin x_3, 0)$, $X_2(x) = (0, 0, 1)$이라 하자. $(x_1, x_2)$는 바퀴의 자리, $x_3$은 바퀴가 향한 각, $u_1$은 나아가는 빠르기, $u_2$는 방향을 돌리는 빠르기이다.
   - (i) $[X_1, X_2](x) = (\sin x_3, -\cos x_3, 0)$이고, (1)의 (i)의 둘째 문장이 성립한다.
   - (ii) (1)의 (iv)가 성립한다.
3. (회전) $X_1(x) = (0, -x_3, x_2)$, $X_2(x) = (x_3, 0, -x_1)$이라 하고, $p \in \mathbb{R}^3$, $p \ne 0$이라 하자.
   - (i) $X_1$, $X_2$의 거듭 괄호들의 $p$에서의 값이 생성하는 부분공간은 $\{v \in \mathbb{R}^3 : \langle v, p \rangle = 0\}$이고 2차원이다.
   - (ii) $p$에서 흐름으로 이을 수 있는 점은 모두 $\lVert x \rVert = \lVert p \rVert$를 만족한다.
:::

:::english
For smooth vector fields $X_1$, $X_2$ on $\mathbb{R}^3$, consider the control system $x' = u_1X_1(x) + u_2X_2(x)$. The following hold.

1. (A system that measures area) Let $X_1(x) = (1, 0, -x_2)$ and $X_2(x) = (0, 1, x_1)$, that is,
   $$
   \begin{aligned}
   x_1' &= u_1, \qquad x_2' = u_2, \\
   x_3' &= x_1u_2 - x_2u_1.
   \end{aligned}
   $$
   - (i) $[X_1, X_2](x) = (0, 0, 2)$. For all $p, q \in \mathbb{R}^3$ and $T > 0$, a control that is constant on each of finitely many intervals dividing $[0, T]$ takes the state $p$ at time $0$ to $q$ at time $T$.
   - (ii) (Going around a circle) Let $\varrho > 0$, $T > 0$, $\omega = \tfrac{2\pi}{T}$ and let $\sigma$ be $1$ or $-1$. The control
     $$
     \begin{aligned}
     u_1(t) &= \varrho\omega\cos(\omega t), \\
     u_2(t) &= \sigma\varrho\omega\sin(\omega t)
     \end{aligned}
     $$
     takes the state $p$ at time $0$ to $p + (0, 0, 2\sigma\pi\varrho^2)$ at time $T$.
   - (iii) (Linearization) The linearization at $x = 0$, $u = 0$ is $x' = (u_1, u_2, 0)$, and $x_3$ does not change along any trajectory of this linear control system.
   - (iv) (No feedback) There are no continuous $k_1, k_2 : \mathbb{R}^3 \to \mathbb{R}$ such that $F = k_1X_1 + k_2X_2$ satisfies the assumption of the item on equilibria and asymptotic stability and $0$ is an asymptotically stable equilibrium of $x' = F(x)$.
2. (Unicycle) Let $X_1(x) = (\cos x_3, \sin x_3, 0)$ and $X_2(x) = (0, 0, 1)$. Here $(x_1, x_2)$ is the position of the wheel, $x_3$ the angle in which it points, $u_1$ the forward speed and $u_2$ the speed of turning.
   - (i) $[X_1, X_2](x) = (\sin x_3, -\cos x_3, 0)$, and the second sentence of (1)(i) holds.
   - (ii) (1)(iv) holds.
3. (Rotations) Let $X_1(x) = (0, -x_3, x_2)$ and $X_2(x) = (x_3, 0, -x_1)$, and let $p \in \mathbb{R}^3$, $p \ne 0$.
   - (i) The values at $p$ of the iterated brackets of $X_1$, $X_2$ span the subspace $\{v \in \mathbb{R}^3 : \langle v, p \rangle = 0\}$, which is 2-dimensional.
   - (ii) Every point to which $p$ can be joined by flows satisfies $\lVert x \rVert = \lVert p \rVert$.
:::

## 직관

외바퀴는 옆으로 미끄러지지 않습니다. 할 수 있는 것은 앞뒤로 구르는 것과 제자리에서 방향을 돌리는 것뿐입니다. 그래도 방향을 돌리고, 조금 가고, 다시 돌리면 바로 옆자리로 갈 수 있습니다. 제어는 둘이지만 상태의 세 수를 모두 원하는 값으로 만들 수 있습니다.

(1)의 제어계에서는 $(x_1, x_2)$가 평면 위를 마음대로 움직이고, $x_3$은 그 길이 원점에서 볼 때 쓸고 지나간 넓이의 두 배를 부호와 함께 셉니다. 닫힌 길을 한 바퀴 돌면 자리는 그대로이고 $x_3$만 둘러싼 넓이의 두 배만큼 바뀝니다. 반대로 돌면 부호가 바뀝니다. 그래서 $x_3$만 바꾸고 싶으면 알맞은 크기의 원을 돌면 됩니다.

두 제어계는 어디로든 갈 수 있지만, 지금 상태만 보고 매끄럽게 제어를 정해서 원점에 점근 안정하게 세우는 방법은 없습니다. 주차할 때 "지금 차가 있는 자리와 방향"만으로 핸들과 속도를 정하는 매끄러운 규칙 하나로는 안 된다는 것과 비슷합니다. 앞으로 갔다가 뒤로 가는 식의, 시각이나 지나온 길에 따라 바뀌는 계획이 필요합니다.

(3)은 반대의 경우입니다. 두 축을 중심으로 한 회전을 아무리 섞어도 원점에서의 거리는 바뀌지 않습니다. 괄호를 아무리 취해도 새 방향은 늘 구면에 접합니다.

## 증명

:::idea
괄호를 계산해 초–라솁스키 정리와 브로킷의 필요조건에 넣는다. 원을 도는 제어는 직접 적분한다.
:::

:::hint
(1)의 (ii)에서 $x_1(t) = p_1 + \varrho\sin(\omega t)$, $x_2(t) = p_2 + \sigma\varrho(1 - \cos(\omega t))$이다.
:::

:::hint
(3)의 벡터장은 모두 $x$에 [[orthogonal-complement|수직]]이다. 그런 선형 벡터장의 괄호도 그러한가?
:::

:::proof
**(1)** (i) 벡터장의 리 괄호의 정의로 계산한다. $DX_2(x)X_1(x) = (0, 0, 1)$이고 $DX_1(x)X_2(x) = (0, 0, -1)$이므로 $[X_1, X_2](x) = (0, 0, 2)$이다. 모든 $x$에서 $X_1(x)$, $X_2(x)$, $[X_1, X_2](x)$를 열로 하는 행렬의 행렬식은 $2$이므로 세 벡터는 $\mathbb{R}^3$을 생성한다. $\mathbb{R}^3$은 [[connected-space|연결]]이므로 [[chow-rashevskii-theorem|초–라솁스키 정리]]의 (3)에서 둘째 문장이 나온다.

(ii) $x_1' = u_1$, $x_2' = u_2$를 풀면
$$
\begin{aligned}
x_1(t) &= p_1 + \varrho\sin(\omega t), \\
x_2(t) &= p_2 + \sigma\varrho(1 - \cos(\omega t))
\end{aligned}
$$
이고, 이것을 $x_3' = x_1u_2 - x_2u_1$에 넣으면
$$
\begin{aligned}
x_3'(t) &= \sigma\varrho^2\omega\bigl(1 - \cos(\omega t)\bigr) \\
&\quad + \sigma\varrho\omega p_1\sin(\omega t) \\
&\quad - \varrho\omega p_2\cos(\omega t)
\end{aligned}
$$
이다. $\sin^2(\omega t) + \cos^2(\omega t) = 1$을 썼다. $\omega T = 2\pi$이고, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]에 의해 $\sin(\omega t)$와 $\cos(\omega t)$의 $[0, T]$에서의 적분은 $0$이다. 따라서 $x_3(T) - p_3 = \sigma\varrho^2\omega T = 2\sigma\pi\varrho^2$이다. 또 $x_1(T) = p_1$, $x_2(T) = p_2$이다.

(iii) $f(x, u) = u_1X_1(x) + u_2X_2(x)$는 $(0, 0)$에서 $x$에 대한 전미분이 $0$이고 $u$에 대한 전미분은 $u$를 $u_1X_1(0) + u_2X_2(0) = (u_1, u_2, 0)$으로 보낸다. 셋째 성분의 방정식이 $x_3' = 0$이므로 $x_3$은 상수이다.

(iv) $X_1(0) = (1, 0, 0)$과 $X_2(0) = (0, 1, 0)$은 일차독립이고 제어의 수 $2$는 $3$보다 작다. [[brockett-necessary-condition|브로킷의 필요조건]]의 (3)에 의해 그런 $k_1$, $k_2$는 없다.

**(2)** $DX_2(x) = 0$이고 $DX_1(x)X_2(x)$는 $X_1$을 $x_3$으로 미분한 $(-\sin x_3, \cos x_3, 0)$이므로 $[X_1, X_2](x) = (\sin x_3, -\cos x_3, 0)$이다. $X_1(x)$, $X_2(x)$, $[X_1, X_2](x)$를 열로 하는 행렬의 행렬식은 $\cos^2 x_3 + \sin^2 x_3 = 1$이다. 따라서 (1)의 (i)와 같은 까닭으로 (i)가 성립한다. $X_1(0) = (1, 0, 0)$과 $X_2(0) = (0, 0, 1)$은 일차독립이므로 (1)의 (iv)와 같은 까닭으로 (ii)가 성립한다.

**(3)** (i) 두 벡터장은 $X_i(x) = A_ix$ 꼴이고 $A_i^T = -A_i$이다. $A^T = -A$, $B^T = -B$이면 $(BA - AB)^T = AB - BA = -(BA - AB)$이므로, 벡터장의 리 괄호의 (4)와 귀납법에 의해 모든 거듭 괄호는 $A^T = -A$인 $A$에 대한 $Ax$ 꼴이다. 이때 $\langle Ap, p \rangle = \langle p, A^Tp \rangle = -\langle Ap, p \rangle$이므로 $\langle Ap, p \rangle = 0$이다. 곧 거듭 괄호의 $p$에서의 값은 모두 $\{p\}^\perp$에 들고, [[orthogonal-complement|직교 여공간]]의 (4)에 의해 $\{p\}^\perp$는 2차원이다. 한편
$$
[X_1, X_2](x) = (x_2, -x_1, 0)
$$
이다. $p_3 \ne 0$이면 $X_1(p)$와 $X_2(p)$가, $p_2 \ne 0$이면 $X_1(p)$와 $[X_1, X_2](p)$가, $p_1 \ne 0$이면 $X_2(p)$와 $[X_1, X_2](p)$가 일차독립이다. $p \ne 0$이므로 셋 가운데 하나는 일어나고, 값들은 $\{p\}^\perp$를 생성한다.

(ii) $h(x) = \lVert x \rVert^2$이면 $L_{X_i}h(x) = 2\langle x, A_ix \rangle = 0$이므로 $h$는 $x' = X_i(x)$의 [[derivative-along-solutions|제일적분]]이고, 그 항목의 (2)에 의해 흐름을 따라 일정하다. 흐름을 유한 번 합성해도 그렇다.
:::

## 예시와 반례

:::example[셋째 좌표만 옮기기]
(1)의 제어계에서 $p = (0, 0, 0)$을 $q = (0, 0, 1)$로 보내려면 $2\pi\varrho^2 = 1$인 원, 곧 $\varrho = \tfrac{1}{\sqrt{2\pi}}$인 원을 한 바퀴 돌면 됩니다. $q = (0, 0, h)$이고 $h > 0$이 작을 때 필요한 원의 둘레는 $2\pi\varrho = \sqrt{2\pi h}$이므로 $h$보다 훨씬 깁니다. 셋째 방향으로 가는 값이 비싸다는 것이 여기에서도 보입니다.
:::

:::example[외바퀴를 옆으로 옮기기]
(2)의 제어계에서 자리 $(0, 0)$, 각 $0$인 상태를 자리 $(0, 1)$, 각 $0$인 상태로 보내 봅시다. $u = (0, \tfrac{\pi}{2})$로 시간 $1$ 동안 돌고, $u = (1, 0)$으로 시간 $1$ 동안 나아가고, $u = (0, -\tfrac{\pi}{2})$로 시간 $1$ 동안 되돌면 됩니다. 제어는 세 구간에서 상수입니다.
:::

:::counterexample[선형화만 보면 놓치는 것]
(1)의 (iii)에서 선형화는 $x_3$을 전혀 바꾸지 못합니다. 그렇지만 원래의 제어계는 어느 두 점도 이을 수 있습니다. 선형화에서 어떤 방향으로 갈 수 없다는 사실에서 원래의 제어계도 그렇다고 결론지을 수는 없습니다.
:::

:::counterexample[안정하게 세울 수 없다는 말의 범위]
(1)의 (iv)는 원점으로 가는 제어가 없다는 말이 아닙니다. (i)에 의해 어느 점에서나 원점으로 가는 제어가 있습니다. 없는 것은 상태의 연속함수로 제어를 정하고 닫힌 고리의 오른쪽이 콤팩트 집합마다 립시츠인 되먹임입니다. 또 $0$을 안정하게만 만드는 것은 쉽습니다. $k_1 = k_2 = 0$이면 모든 점이 평형점이고 $0$은 안정이지만 점근 안정이 아닙니다.
:::

## 확인 질문

:::check[(1)의 제어계에서 한 변의 길이가 a 인 정사각형을 반시계 방향으로 한 바퀴 돌면 셋째 좌표는 얼마나 바뀌는가?]
$2a^2$만큼 늘어납니다. 아래 왼쪽 꼭짓점이 $(b, c)$이면 네 변에서 $x_1u_2 - x_2u_1$을 적분한 값은 차례로 $-ca$, $(b + a)a$, $(c + a)a$, $-ba$이고 합이 $2a^2$입니다. 둘러싼 넓이의 두 배입니다.
:::

:::check[(3)에서 원점은 왜 뺐는가?]
$X_1(0) = X_2(0) = 0$이므로 거듭 괄호의 원점에서의 값은 모두 $0$이고, 원점에서는 흐름을 따라가도 움직이지 않습니다. 생성하는 부분공간은 $0$차원이라 (i)의 결론과 다릅니다.
:::
