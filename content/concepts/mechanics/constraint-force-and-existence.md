---
title: 구속력과 매인 운동의 존재
title_en: Constraint Forces and Existence of Constrained Motions
aliases: [구속 승수, 구속력의 식, 매인 운동의 존재와 유일성, 라그랑주 승수와 역학, 구면 진자, constraint force, Lagrange multipliers in mechanics, existence of constrained motions, spherical pendulum]
kind: theorem
field: mechanics
msc: ["70F20", "34A12"]
level: undergrad
summary: 다양체가 방정식으로 주어지면 구속력은 방정식들의 그래디언트의 일차결합이고, 그 계수는 자리와 속도의 함수로 하나로 정해진다. 그래서 매인 운동의 문제는 바깥 공간의 뉴턴 방정식이 되고, 처음 상태가 매인 운동을 하나로 정한다. 다양체가 닫혀 있고 퍼텐셜 에너지가 아래로 유계이면 매인 운동은 모든 시각에서 있다.
requires: [constrained-motion, newton-equation-of-motion, open-set-in-metric-space, smooth-map-on-a-subset, total-derivative, positive-definite-matrix, continuously-differentiable-map, k-times-continuously-differentiable-curve, compact-space, rules-for-k-times-continuously-differentiable-maps, derivative-of-a-map-between-manifolds, regular-value-of-a-smooth-map, preimage-of-a-regular-value, self-adjoint-map, kernel-and-range-of-adjoint, chain-rule-along-a-curve, curves-and-mean-value-inequality, symmetric-matrix-has-eigenvalue, heine-borel-in-rn]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "1.2.4 소절, 식 (1.40)–(1.43) (p.36); 0.4.2 소절, 식 (0.49), (0.50) (p.17); 연습문제 1.2 (p.39)와 풀이의 식 (A.23), (A.24) (p.235)"
    checked: original
    note: "출처는 승수를 시각의 함수로 라그랑지언에 더해 진자의 방정식을 얻고 승수가 막대의 힘에 해당함을 읽으며, 일반적인 제약에서는 같은 방법을 식으로 적는다. 이 항목은 접공간이 야코비 행렬의 핵이라는 것에서 승수를 얻고, 제약을 두 번 미분해 승수를 자리와 속도의 식으로 풀어 바깥 공간의 뉴턴 방정식의 해가 다양체에 남는다는 것으로 존재를 증명한다. 구면 진자를 출처는 두 각으로 적고 이 항목은 직교좌표와 승수로 적는다."
  - ref: chua-variational-principles
    loc: "Constrained variation of functionals 소절의 측지선의 예 (원고 968–981행)"
    checked: original
    note: "출처는 방정식 하나로 주어진 곡면 위의 가장 짧은 곡선을 찾는 데, 곡면을 매개화하는 길과 시각의 함수인 승수를 길이의 범함수에 더하는 길을 적는다. (2)의 구속 승수도 시각의 함수이고, 이 항목은 이것을 힘과 질량 행렬이 있는 운동방정식에서 얻는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처의 절 이름과 쪽수, 경계 경우에서 거짓이던 직관과 예의 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매인 운동과 그 구속력, 처음 상태는 [[constrained-motion|매인 운동]]의 것이고, 상태공간과 뉴턴 방정식의 최대 해는 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 것이다. $N$과 $c$는 $1 \le c \le N$인 자연수이고, $O$는 $\mathbb{R}^N$의 [[open-set-in-metric-space|열린집합]], $g : O \to \mathbb{R}^c$는 [[smooth-map-on-a-subset|매끄러운 사상]]이며
$$
M = \{x \in O : g(x) = 0\}
$$
이다. 모든 $x \in M$에서 [[total-derivative|전미분]] $Dg(x) : \mathbb{R}^N \to \mathbb{R}^c$가 전사라고 하자. $Dg(x)$의 $c \times N$ 행렬도 $Dg(x)$로, 그 전치행렬을 $Dg(x)^T$로 쓴다. $\mathsf{M}$은 $N \times N$ [[positive-definite-matrix|양의 정부호]] 대칭행렬이고 $F : O \frown \mathbb{R}^N \to \mathbb{R}^N$은 [[continuously-differentiable-map|연속미분가능한 사상]]이다. $x \in O$와 $b \in \mathbb{R}^N$에 대하여
$$
\begin{aligned}
\mathsf{S}(x) &= Dg(x)\,\mathsf{M}^{-1}Dg(x)^T
\end{aligned}
$$
이라 하고, $i$번째 성분이
$$
\sum_{j=1}^{N}\sum_{k=1}^{N} \partial_j\partial_k g_i(x)\,b_jb_k
$$
인 벡터를 $D^2g(x)(b, b) \in \mathbb{R}^c$로 쓴다. $O_0 = \{x \in O : \det \mathsf{S}(x) \ne 0\}$이라 하고, $x \in O_0$과 $b \in \mathbb{R}^N$에 대하여
$$
\begin{aligned}
&\Lambda(x, b) \\
&\; = -\mathsf{S}(x)^{-1}\bigl(D^2g(x)(b, b) \\
&\qquad + Dg(x)\,\mathsf{M}^{-1}F(x, b)\bigr)
\end{aligned}
$$
로 정한다. $M = \emptyset$이어도 된다. 다음이 성립한다.

1. (다양체와 접공간) $M$은 $N - c$차원 다양체이고 $O$에서 닫힌집합이며, 모든 $x \in M$에서 $T_xM = \{h \in \mathbb{R}^N : Dg(x)h = 0\}$이다. $O_0$은 $M \subseteq O_0$인 열린집합이고 $\Lambda : O_0 \frown \mathbb{R}^N \to \mathbb{R}^c$는 연속미분가능하다.
2. (구속력의 꼴) $y : I \to \mathbb{R}^N$이 값이 모두 $M$에 있는 [[k-times-continuously-differentiable-curve|두 번 연속미분가능한 곡선]]이라 하자. $y$가 질량 행렬이 $\mathsf{M}$, 힘이 $F$인 $M$에 매인 운동인 것은 정확히, 함수 $\lambda : I \to \mathbb{R}^c$가 있어 $I$에서
   $$
   \begin{aligned}
   &\mathsf{M}y'' = F(y, y') \\
   &\qquad + Dg(y)^T\lambda
   \end{aligned}
   $$
   일 때이다. 이때 $\lambda(t) = \Lambda(y(t), y'(t))$이다. 따라서 $\lambda$는 $y$로 정해지고, $\lambda$를 $y$의 **구속 승수**라 한다. 구속력은 $Dg(y)^T\lambda$이다.
3. (존재와 유일성) $t_0$이 실수이고 $a \in M$, $b \in T_aM$이라 하자. $O_0$에서 힘이 $F(x, b') + Dg(x)^T\Lambda(x, b')$($x \in O_0$, $b' \in \mathbb{R}^N$)인 뉴턴 방정식의, $t_0$에서의 처음 상태가 $a \frown b$인 최대 해를 $y : J \to \mathbb{R}^N$이라 하자. 그러면 $y$는 $M$에 매인 운동이고, $t_0$에서의 처음 상태가 $a \frown b$인 $M$에 매인 운동은 모두 $y$를 구간으로 제한한 것이다. $y$를 처음 상태가 $a \frown b$인 **최대 매인 운동**이라 한다. $J$는 최댓값도 최솟값도 갖지 않는다.
4. (모든 시각에서 있을 조건) $M$이 $\mathbb{R}^N$에서 닫힌집합이고, $F(x, b) = -\operatorname{grad} W(x) + G(x, b)$이며 $W : O \to \mathbb{R}$는 두 번 연속미분가능하고 $G : O \frown \mathbb{R}^N \to \mathbb{R}^N$은 연속미분가능하며, $W$가 $M$ 위에서 아래로 유계라 하자.
   - (i) 모든 $x \in M$, $b \in T_xM$에서 $\langle G(x, b), b \rangle = 0$이면 최대 매인 운동의 정의역은 모두 $\mathbb{R}$이다. 특히 $G = 0$이면 그렇다.
   - (ii) 모든 $x \in M$, $b \in T_xM$에서 $\langle G(x, b), b \rangle \le 0$이면, 처음 시각이 $t_0$인 최대 매인 운동의 정의역에 $t_0 \le t$인 모든 실수 $t$가 든다.

   $M$이 [[compact-space|콤팩트]]이면 $M$은 $\mathbb{R}^N$에서 닫힌집합이고 $W$는 $M$ 위에서 아래로 유계이다.
:::

:::english
Constrained motions, constraint forces and initial states are those of the item on constrained motion; phase space and maximal solutions of Newton's equation are those of the item on Newton's equation. Let $1 \le c \le N$ be natural numbers, $O \subseteq \mathbb{R}^N$ open, $g : O \to \mathbb{R}^c$ smooth and $M = \{x \in O : g(x) = 0\}$, and suppose $Dg(x) : \mathbb{R}^N \to \mathbb{R}^c$ is surjective for every $x \in M$. Write $Dg(x)$ also for its $c \times N$ matrix. Let $\mathsf{M}$ be a positive definite symmetric $N \times N$ matrix and $F : O \frown \mathbb{R}^N \to \mathbb{R}^N$ continuously differentiable. For $x \in O$, $b \in \mathbb{R}^N$ put $\mathsf{S}(x) = Dg(x)\mathsf{M}^{-1}Dg(x)^T$ and let $D^2g(x)(b, b) \in \mathbb{R}^c$ have components $\sum_{j,k} \partial_j\partial_k g_i(x)b_jb_k$. Put $O_0 = \{x \in O : \det \mathsf{S}(x) \ne 0\}$ and, for $x \in O_0$, $\Lambda(x, b) = -\mathsf{S}(x)^{-1}\bigl(D^2g(x)(b, b) + Dg(x)\mathsf{M}^{-1}F(x, b)\bigr)$. $M = \emptyset$ is allowed. The following hold.

1. (Manifold and tangent spaces) $M$ is a manifold of dimension $N - c$, closed in $O$, and $T_xM = \{h : Dg(x)h = 0\}$ for all $x \in M$. The set $O_0$ is open and contains $M$, and $\Lambda : O_0 \frown \mathbb{R}^N \to \mathbb{R}^c$ is continuously differentiable.
2. (Form of the constraint force) Let $y : I \to \mathbb{R}^N$ be a twice continuously differentiable curve with all values in $M$. Then $y$ is a motion constrained to $M$ with mass matrix $\mathsf{M}$ and force $F$ if and only if there is a function $\lambda : I \to \mathbb{R}^c$ with $\mathsf{M}y'' = F(y, y') + Dg(y)^T\lambda$ on $I$. In that case $\lambda(t) = \Lambda(y(t), y'(t))$; so $\lambda$ is determined by $y$ and is called the constraint multiplier of $y$. The constraint force is $Dg(y)^T\lambda$.
3. (Existence and uniqueness) Let $t_0$ be real, $a \in M$, $b \in T_aM$. Let $y : J \to \mathbb{R}^N$ be the maximal solution with initial state $a \frown b$ at $t_0$ of Newton's equation on $O_0$ with force $F(x, b') + Dg(x)^T\Lambda(x, b')$. Then $y$ is a motion constrained to $M$, and every motion constrained to $M$ with initial state $a \frown b$ at $t_0$ is a restriction of $y$ to an interval. We call $y$ the maximal constrained motion with initial state $a \frown b$. $J$ has neither a maximum nor a minimum.
4. (Existence for all time) Let $M$ be closed in $\mathbb{R}^N$ and $F(x, b) = -\operatorname{grad} W(x) + G(x, b)$ with $W : O \to \mathbb{R}$ twice and $G : O \frown \mathbb{R}^N \to \mathbb{R}^N$ once continuously differentiable, and let $W$ be bounded below on $M$. (i) If $\langle G(x, b), b \rangle = 0$ for all $x \in M$, $b \in T_xM$, in particular if $G = 0$, then every maximal constrained motion is defined on $\mathbb{R}$. (ii) If $\langle G(x, b), b \rangle \le 0$ for all $x \in M$, $b \in T_xM$, then the domain of a maximal constrained motion with initial time $t_0$ contains every real $t \ge t_0$. If $M$ is compact, then $M$ is closed in $\mathbb{R}^N$ and $W$ is bounded below on $M$.
:::

## 직관

매인 운동의 정의는 구속력이 접공간에 수직이라고만 말합니다. $M$이 $g = 0$으로 주어지면 접공간에 수직인 벡터는 $g_1, \dots, g_c$의 그래디언트의 일차결합뿐입니다. 그래서 모르는 것은 벡터 전체가 아니라 계수 $\lambda_1, \dots, \lambda_c$입니다((2)).

계수를 정하는 것은 $M$을 벗어나지 않는다는 조건입니다. $g(y(t)) = 0$을 한 번 미분하면 속도가 접공간에 든다는 식이, 두 번 미분하면 가속도에 관한 식이 나옵니다. 가속도에 $\mathsf{M}^{-1}(F + Dg^T\lambda)$를 넣으면 $\lambda$에 관한 일차방정식 $c$개가 됩니다. 그 계수 행렬이 $\mathsf{S}$이고, $M$ 위에서는 늘 가역입니다. 식을 보면 구속력은 두 몫으로 이루어집니다. $Dg\,\mathsf{M}^{-1}F$는 주어진 힘이 밖으로 밀어내는 만큼을 되받는 몫이고, $D^2g(y', y')$은 굽은 길을 빠르게 돌 때 휘게 하는 몫입니다.

이렇게 얻은 $\Lambda$를 힘에 넣으면 $\lambda$가 사라진 보통의 뉴턴 방정식이 됩니다. 이 방정식은 $M$ 밖에서도 뜻이 있지만, $M$ 위의 점에서 접하는 속도로 출발한 해는 $M$을 떠나지 않습니다. 이 방정식의 해를 따라 $g(y(t))$의 이계도함수가 늘 $0$이고 처음 값과 처음 도함수도 $0$이기 때문입니다. 존재와 유일성이 뉴턴 방정식의 것에서 따라오는 까닭입니다.

이 방정식으로 푼 해를 컴퓨터로 계산하면 반올림 오차 때문에 조금씩 $M$을 벗어날 수 있습니다. 정리가 말하는 것은 정확한 해에 관한 것입니다.

## 증명

:::idea
$T_xM$은 $Dg(x)$의 핵이고 그 직교 여공간은 $Dg(x)$의 행들이 생성하므로 구속력은 $Dg(y)^T\lambda$ 꼴이다. $g(y) = 0$을 두 번 미분하면 $\mathsf{S}\lambda$가 정해진다. 거꾸로 $\lambda$를 $\Lambda(y, y')$으로 둔 뉴턴 방정식의 해에서는 $g(y)'' = 0$이다.
:::

:::hint
$z \ne 0$이면 $\langle \mathsf{S}(x)z, z \rangle = \langle \mathsf{M}^{-1}Dg(x)^Tz, Dg(x)^Tz \rangle$이다. $Dg(x)$가 전사이면 $Dg(x)^Tz \ne 0$인 까닭은 무엇인가?
:::

:::hint
$g(y)$를 두 번 미분하면 $D^2g(y)(y', y') + Dg(y)y''$이다.
:::

:::hint
(4)에서는 에너지로 속도를 누른 다음, 유한한 시간 동안 자리가 $M$의 콤팩트 부분집합에 머문다는 것을 보이라.
:::

:::proof
아래에서 "뉴턴 (n)", "매인 운동 (n)", "규칙 (n)"은 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]], [[constrained-motion|매인 운동]], [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 번호이다.

**(1)** $O$는 $N$차원 다양체이고 $Dg(x)$는 $g$의 $x$에서의 미분이므로([[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (2)) 가정은 $0$이 $g : O \to \mathbb{R}^c$의 [[regular-value-of-a-smooth-map|정칙값]]이라는 것이다. [[preimage-of-a-regular-value|정칙값의 역상]]의 (1)과 (3)에 의해 $M$은 $N - c$차원 다양체이고 $T_xM = \operatorname{Ker} Dg(x)$이며 $M$은 $O$에서 닫힌집합이다.

$\mathsf{M}$은 양의 정부호이므로 가역이고, [[positive-definite-matrix|양의 정부호 행렬]]의 (3)의 (i)과 [[self-adjoint-map|자기수반사상과 대칭행렬]]의 (2)를 쓰면 $\mathsf{M}^{-1}$도 양의 정부호 대칭행렬이다. 실제로 $x_1 = \mathsf{M}^{-1}z_1$, $x_2 = \mathsf{M}^{-1}z_2$이면 $\langle \mathsf{M}^{-1}z_1, z_2 \rangle = \langle x_1, \mathsf{M}x_2 \rangle = \langle \mathsf{M}x_1, x_2 \rangle = \langle z_1, \mathsf{M}^{-1}z_2 \rangle$이고, $z \ne 0$이면 $\mathsf{M}^{-1}z \ne 0$이므로 $\langle \mathsf{M}^{-1}z, z \rangle = \langle \mathsf{M}^{-1}z, \mathsf{M}(\mathsf{M}^{-1}z) \rangle > 0$이다. $x \in M$이고 $z \in \mathbb{R}^c$라 하자. $Dg(x)$가 전사이므로 $z = Dg(x)h$인 $h$가 있고, $Dg(x)^Tz = 0$이면 $\langle z, z \rangle = \langle Dg(x)h, z \rangle = \langle h, Dg(x)^Tz \rangle = 0$이므로 $z = 0$이다. 따라서 $z \ne 0$이면
$$
\begin{aligned}
&\langle \mathsf{S}(x)z, z \rangle \\
&= \langle \mathsf{M}^{-1}Dg(x)^Tz,\ Dg(x)^Tz \rangle \\
&> 0
\end{aligned}
$$
이고, $\mathsf{S}(x)z = 0$인 $z$는 $0$뿐이므로 $\det \mathsf{S}(x) \ne 0$이다. 곧 $M \subseteq O_0$이다. $\mathsf{S}$의 성분은 $g$의 편도함수의 곱의 합이므로 연속미분가능하고, 규칙 (7)에 의해 $\det \mathsf{S}$는 연속이므로 $O_0$은 열린집합이다. 규칙 (8)에 의해 $\mathsf{S}^{-1}$의 성분은 $O_0$에서 연속미분가능하고, 규칙 (1), (2), (4), (5)에 의해 $\Lambda$도 연속미분가능하다.

**(2)** [[kernel-and-range-of-adjoint|상과 핵의 직교 관계]]의 (7)에 의해 $(\operatorname{Ker} Dg(x))^\perp$는 $Dg(x)$의 행공간, 곧 $\{Dg(x)^Tz : z \in \mathbb{R}^c\}$이다. 따라서 (1)에 의해, $\mathsf{M}y''(t) - F(y(t), y'(t))$가 $T_{y(t)}M$의 모든 원소와 직교하는 것은 그것이 $Dg(y(t))^T\lambda(t)$와 같은 $\lambda(t) \in \mathbb{R}^c$가 있는 것과 같다. (1)의 증명에 의해 $Dg(y(t))^Tz = 0$인 $z$는 $0$뿐이므로 이런 $\lambda(t)$는 하나뿐이고, 함수 $\lambda$가 정해진다.

이제 그런 $\lambda$가 있다고 하자. $g(y(t)) = 0$을 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1), (2)로 두 번 미분하면 $Dg(y)y' = 0$이고
$$
\begin{aligned}
0 &= D^2g(y)(y', y') + Dg(y)y'' \\
&= D^2g(y)(y', y') \\
&\quad + Dg(y)\mathsf{M}^{-1}F(y, y') \\
&\quad + \mathsf{S}(y)\lambda
\end{aligned}
$$
이다. $\mathsf{S}(y)$가 가역이므로 $\lambda = \Lambda(y, y')$이다.

**(3)** $F_0(x, b') = F(x, b') + Dg(x)^T\Lambda(x, b')$은 (1)에 의해 $O_0 \frown \mathbb{R}^N$에서 연속미분가능하므로, 뉴턴 (2)에 의해 적힌 최대 해 $y : J \to \mathbb{R}^N$이 있고 $J$는 최댓값도 최솟값도 갖지 않는다. 뉴턴 (1)의 (iii)에 의해 $y$는 두 번 연속미분가능하다. $\lambda = \Lambda(y, y')$이라 하면 $\mathsf{M}y'' = F(y, y') + Dg(y)^T\lambda$이므로, $J$에서
$$
\begin{aligned}
&\bigl(g(y)\bigr)'' \\
&= D^2g(y)(y', y') \\
&\quad + Dg(y)\mathsf{M}^{-1}F(y, y') \\
&\quad + \mathsf{S}(y)\Lambda(y, y') = 0
\end{aligned}
$$
이다. $g(y(t_0)) = g(a) = 0$이고 $(g(y))'(t_0) = Dg(a)b = 0$이므로, [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (6)을 $(g(y))'$과 $g(y)$에 차례로 쓰면 둘 다 $J$에서 $0$이다. 따라서 $y$의 값은 모두 $M$에 있고, (2)에 의해 $y$는 매인 운동이다.

$z : I' \to \mathbb{R}^N$이 $t_0$에서의 처음 상태가 $a \frown b$인 매인 운동이면 (2)에 의해 $\mathsf{M}z'' = F_0(z, z')$이고 $z$의 값은 $M \subseteq O_0$에 있다. 따라서 $z$는 같은 처음 상태의 뉴턴 방정식의 해이고 뉴턴 (2)에 의해 $y$의 제한이다.

**(4)** 모든 $x \in M$에서 $w_0 \le W(x)$인 실수 $w_0$을 잡고, $\mathsf{M}$의 가장 작은 고윳값을 $\mu$라 하자. 양의 정부호 행렬의 (3)의 (i)에 의해 $\mu > 0$이다. $y : J \to \mathbb{R}^N$이 최대 매인 운동이고 $E_0 = E(y(t_0), y'(t_0))$이라 하자($E$는 매인 운동 (2)의 것이다). (ii)의 가정 아래, 매인 운동 (2)에 의해 $t_0 \le t$인 $t \in J$에서 $E(y(t), y'(t)) \le E_0$이고, [[symmetric-matrix-has-eigenvalue|대칭행렬의 실고윳값]]의 (4)에 의해
$$
\begin{aligned}
\mu\lVert y'(t) \rVert^2 &\le \langle \mathsf{M}y'(t), y'(t) \rangle \\
&\le 2(E_0 - w_0)
\end{aligned}
$$
이다. $R = \sqrt{2(E_0 - w_0)/\mu}$라 하자. $J$가 위로 유계라고 가정하고 $\beta = \sup J$라 하면, 곡선의 미분과 평균값 부등식의 (6)에 의해 $t_0 \le t$인 모든 $t \in J$에서 $\lVert y(t) - a \rVert \le R(\beta - t_0)$이다. 따라서 이 $t$에서 $y(t)$는 중심이 $a$이고 반지름이 $R(\beta - t_0) + 1$인 닫힌 공과 $M$의 공통부분 $K_0$에 든다. $K_0$은 닫힌집합이고 유계이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이고 $K_0 \subseteq O_0$이다. $y$는 $O_0$에서 힘이 $F_0$인 뉴턴 방정식의 최대 해이므로 뉴턴 (4)의 (i)에 의해 $J$는 위로 유계가 아니다. 모순이다. $J$는 구간이므로 (ii)가 나온다. (i)의 가정 아래에서는 $E(y(t), y'(t)) = E_0$이 $J$ 전체에서 성립하므로 같은 논법으로 $J$는 아래로도 유계가 아니다.

$M$이 콤팩트이면 하이네–보렐 정리의 (3)에 의해 닫힌집합이고, $M$이 공집합이 아니면 그 (4)에 의해 연속함수 $W$는 $M$에서 최솟값을 갖는다. $M = \emptyset$이면 아래로 유계라는 조건은 저절로 성립한다.
:::

## 예시와 반례

:::example[구면 진자]
질량이 $m_0$인 질점이 반지름 $a$인 구면 $M = \{x \in \mathbb{R}^3 : \lVert x \rVert = a\}$에 매여 있고, 힘이 $F = -m_0\gamma e_3$($\gamma > 0$)이라 합시다. $W(x) = m_0\gamma x_3$이면 $F = -\operatorname{grad} W$입니다. $g(x) = \tfrac{1}{2}(\lVert x \rVert^2 - a^2)$으로 두면 $Dg(x)$는 행이 $x$ 하나인 행렬이고 $D^2g(x)(b, b) = \lVert b \rVert^2$, $\mathsf{S}(x) = \lVert x \rVert^2/m_0$입니다. $M$ 위에서 $\lVert x \rVert = a$이므로
$$
\begin{aligned}
\lambda &= -\frac{m_0}{a^2}\bigl(\lVert y' \rVert^2 - \gamma y_3\bigr), \\
y'' &= -\gamma e_3 \\
&\quad + \frac{\gamma y_3 - \lVert y' \rVert^2}{a^2}\,y
\end{aligned}
$$
입니다. $M$은 콤팩트이므로 (4)에 의해 모든 운동이 모든 시각에서 있습니다. 맨 아래에 매달려 정지해 있으면 $y_3 = -a$, $y' = 0$이어서 $\lambda y = m_0\gamma e_3$, 곧 구속력이 중력과 꼭 맞섭니다. $\lambda < 0$이면 구속력은 중심을 향하고, $\lambda > 0$이면 바깥을 향합니다. 뒤의 경우는 $y_3 > 0$이고 느릴 때 생깁니다. 막대는 밀 수 있지만 실은 밀 수 없으므로, 실에 매단 추를 이 방정식으로 다루려면 $\lambda \le 0$인 동안이어야 합니다.
:::

:::counterexample[닫힌집합이 아닌 다양체]
$O = \{x \in \mathbb{R}^2 : x \ne 0\}$, $g(x) = x_2$이면 $M$은 첫째 축에서 원점을 뺀 것이고 $\mathbb{R}^2$에서 닫힌집합이 아닙니다. $\mathsf{M} = I_2$, $F = 0$이면 $y(t) = (1 - t, 0)$은 $t < 1$에서 매인 운동이고 더 늘일 수 없습니다. $W = 0$은 아래로 유계이고 속도도 유계이지만 운동은 $t = 1$에서 끝납니다.
:::

:::counterexample[같은 집합을 나쁜 방정식으로 적으면]
$\mathbb{R}^2$에서 $g(x) = x_2^2$이면 $\{x : g(x) = 0\}$은 첫째 축이고 $1$차원 다양체이지만, 그 위의 모든 점에서 $Dg(x) = 0$이므로 전사라는 가정이 깨집니다. $\mathsf{M} = I_2$이고 힘이 $(0, -1)$이면 $y(t) = (t, 0)$은 첫째 축에 매인 운동입니다. 그러나 $Dg(y)^T\lambda = 0$이므로 $y'' = (0, -1) + Dg(y)^T\lambda$인 $\lambda$는 없습니다. $g(x) = x_2$로 적으면 $\lambda = 1$입니다. 구속력은 다양체로 정해지지만, 승수는 방정식을 어떻게 적었는지에 따라 달라집니다.
:::

## 확인 질문

:::check[$g$를 $2g$로 바꾸면 승수와 구속력은 어떻게 되는가?]
$Dg$가 두 배가 되므로 $\mathsf{S}$는 네 배, 괄호 안은 두 배가 되어 $\lambda$는 절반이 됩니다. 구속력 $Dg(y)^T\lambda$는 그대로입니다. 구속력은 $\mathsf{M}y'' - F(y, y')$이어서 $g$를 고르는 것과 관계가 없습니다.
:::

:::check[$c = N$이면 이 정리는 무엇을 말하는가?]
$M$은 $0$차원 다양체이고 $T_aM = \{0\}$이므로 처음 속도는 $0$뿐이며, 매인 운동은 상수 곡선입니다. 이때 구속력은 $-F(a, 0)$이어서 주어진 힘을 그대로 지웁니다. $M$이 $\mathbb{R}^N$에서 닫혀 있지 않아도 최대 매인 운동은 모두 $\mathbb{R}$에서 정의됩니다. 상수 곡선이 $\mathbb{R}$ 전체에서 매인 운동이기 때문입니다.
:::
