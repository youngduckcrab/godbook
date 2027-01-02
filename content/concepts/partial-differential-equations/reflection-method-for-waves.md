---
title: 반사와 영상
title_en: Reflection and Images for Waves
aliases: [파동의 영상법, 반사의 방법, 벽에서 반사되는 파동, 반공간의 파동방정식, 메아리, method of reflection, images for the wave equation, echo]
kind: method
field: partial-differential-equations
msc: ["35L05", "35L20", "35B06"]
level: grad
summary: 평평한 벽이 있는 영역의 파동방정식을 자료를 벽 너머로 연장해 전체 공간의 문제로 바꾸는 절차를 적는다. 값이 0 인 벽에서는 부호를 바꿔, 기울기가 0 인 벽에서는 그대로 연장한다. 연장이 매끄러울 조건, 메아리가 닿는 시각, 쐐기의 꼭지각이 π 의 자연수 분의 일일 때에만 이 방법이 통한다는 것을 증명한다.
requires: [wave-equation-in-several-dimensions, finite-propagation-speed-of-waves, dalembert-formula, wave-equation-in-the-plane, kirchhoff-formula-for-the-wave-equation, radial-waves, vibrating-string, spherical-mean-in-rn, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, symmetry-of-mixed-partial-derivatives, fundamental-theorem-of-calculus-second-form, parameter-integrals-over-open-sets, plane-isometries-in-matrix-form, smooth-bump-functions, orthogonal-matrix, interval, norm-in-inner-product-space, method-of-images]
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.6절 Generalization: reflecting boundaries, p.149"
    checked: original
    note: "출처는 u = 0 인 끝에서는 파동이 부호를 바꿔 반사하고 u_x = 0 인 끝에서는 부호를 지킨 채 반사한다고 말한다. 디리클레에는 −1, 노이만에는 +1 을 곱하는 둘째 단계가 이것이다. 출처의 관심은 이 조건을 차분법에 넣는 것이다."
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in One-Dimension 장, Over a Semi-Finite Interval 소절, wave_equ.tex:223–301"
    checked: original
    note: "공간이 한 차원이고 끝의 값이 0 인 반직선의 식을 구한다. (1)의 (iii)에서 n = 1 인 경우이다. 높은 차원의 진술의 틀은 이 강의의 것이고 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $c$는 양의 실수이다. 점 $(x, t)$, $\partial_t$, $\operatorname{lap}$, 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]], $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다. $I$는 $0$을 품고 점을 둘 이상 갖는 [[interval|구간]], $I^\circ$는 끝점을 뺀 열린구간이다.
$$
\begin{aligned}
\Omega &= \{x \in \mathbb{R}^n : x_n > 0\}, \\
\overline{\Omega} &= \{x \in \mathbb{R}^n : x_n \ge 0\}
\end{aligned}
$$
로 두고, $x_n = 0$인 점을 **벽의 점**, $x$의 마지막 좌표의 부호를 바꾼 점 $x^*$을 $x$의 **거울점**이라 한다.

**경계까지의 매끄러움.** $\varphi : \overline{\Omega} \to \mathbb{R}$가 연속이고 $\Omega$에서 $k$번 연속미분가능하며 $k$계 이하의 모든 편도함수가 $\overline{\Omega}$의 연속함수로 넓혀질 때 $\varphi$가 **경계까지 $k$번 연속미분가능**하다고 한다. 연속함수 $u : \overline{\Omega} \times I \to \mathbb{R}$가 $\Omega \times I^\circ$에서 외력이 $h$인 방정식 $\partial_t\partial_tu = c^2\operatorname{lap} u + h$의 해이고, 일계 편도함수는 $\overline{\Omega} \times I$의, 이계 편도함수는 $\overline{\Omega} \times I^\circ$의 연속함수로 넓혀질 때 $u$를 **벽까지 이어지는 해**라 한다. 넓힌 함수는 하나뿐이고 같은 기호로 쓴다.

**쓸 수 있는 때.** 영역의 벽이 평평하고, 벽에 대한 반사를 거듭해 만든 영역의 복사본들이 겹치지 않고 공간을 덮을 때이다. 반공간, 평행한 두 평면 사이, 상자, 꼭지각이 $\pi/m$인 쐐기가 그렇다. 벽의 조건은 $u = 0$(디리클레)이거나 벽에 수직인 방향의 미분계수가 $0$(노이만)이어야 한다.

**절차.**

- 1단계. 벽마다의 반사를 거듭해 영역의 복사본을 모두 구한다. 복사본이 영역과 겹치면 여기서 멈춘다.
- 2단계. 자료 $f$, $g$를 복사본으로 옮긴다. 디리클레 벽을 한 번 넘을 때마다 $-1$을, 노이만 벽이면 $1$을 곱한다.
- 3단계. 연장한 함수가 전체 공간의 공식이 요구하는 만큼 매끄러운지 벽에서 확인한다. 반공간에서는 (1)의 (i), (ii)이다.
- 4단계. 연장한 자료로 전체 공간의 해 $U$를 적는다.
- 5단계. $U$를 영역으로 제한한다. 전체 공간의 해가 하나뿐이라는 것에서 $U$도 자료와 같은 대칭을 갖고, 그래서 벽의 조건이 성립한다.

**쓸 수 없는 때.** 복사본이 영역과 겹치는 쐐기((3)의 (ii)), 굽은 벽, 로뱅 조건처럼 $u$와 미분계수가 섞인 조건에는 이 절차를 그대로 쓸 수 없다.

다음이 성립한다.

1. (**반공간**) $\varphi : \overline{\Omega} \to \mathbb{R}$에 대하여, $x_n \ge 0$에서 $\varphi(x)$와 같고 $x_n < 0$에서 값이 $-\varphi(x^*)$인 함수를 $\varphi^-$로, $\varphi(x^*)$인 함수를 $\varphi^+$로 쓴다.
   - (i) (홀연장) $k$가 $2$이거나 $3$이고 $\varphi$가 경계까지 $k$번 연속미분가능하다고 하자. $\varphi^-$가 $\mathbb{R}^n$에서 $k$번 연속미분가능한 것은 정확히 벽의 모든 점에서 $\varphi = 0$이고 $\partial_n\partial_n\varphi = 0$일 때이다.
   - (ii) (짝연장) $\varphi$가 경계까지 두 번 연속미분가능하면, $\varphi^+$가 두 번 연속미분가능한 것은 정확히 벽에서 $\partial_n\varphi = 0$일 때이다. $\varphi$가 경계까지 세 번 연속미분가능하면, $\varphi^+$가 세 번 연속미분가능한 것은 정확히 벽에서 $\partial_n\varphi = 0$이고 $\partial_n\partial_n\partial_n\varphi = 0$일 때이다.
   - (iii) (디리클레) $n \le 3$이고 $f$는 경계까지 세 번, $g$는 두 번 연속미분가능하며 벽에서 $f = \partial_n\partial_nf = 0$, $g = \partial_n\partial_ng = 0$이라 하자. $U$가 $\mathbb{R}^n \times \mathbb{R}$에서 초깃값이 $f^-$, $g^-$인 파동방정식의 해이면, $U$를 $\overline{\Omega} \times \mathbb{R}$로 제한한 $u$는 외력이 $0$이고 초깃값이 $f$, $g$이며 벽에서 $u = 0$인 벽까지 이어지는 해이다. 이런 해는 하나뿐이다.
   - (iv) (노이만) $n \le 3$이고 $f$, $g$의 매끄러움이 (iii)과 같으며 벽에서 $\partial_nf = \partial_n\partial_n\partial_nf = 0$, $\partial_ng = 0$이라 하자. (iii)에서 $f^-$, $g^-$를 $f^+$, $g^+$로, 벽의 조건을 $\partial_nu = 0$으로 바꾼 것이 성립한다.
2. (**메아리**) $n = 3$, $a \in \Omega$, $0 < \rho < a_3$이고 $f = 0$이라 하자. $g$는 경계까지 두 번 연속미분가능하고 $\lVert y - a \rVert \ge \rho$이면 $g(y) = 0$이라 하자. $g$를 $\mathbb{R}^3$으로 $0$으로 넓힌 것을 $\tilde{g}$라 하고, 초깃값이 $0$, $\tilde{g}$인 $\mathbb{R}^3 \times \mathbb{R}$의 해를 $v$라 하자. 디리클레 문제의 해는 $v(x, t) - v(x^*, t)$, 노이만 문제의 해는 $v(x, t) + v(x^*, t)$이다. $t \ge 0$일 때
   $$
   \begin{aligned}
   &\bigl|ct - \lVert x - a \rVert\bigr| \ge \rho \\
   &\quad \text{이면 } v(x, t) = 0, \\
   &\bigl|ct - \lVert x - a^* \rVert\bigr| \ge \rho \\
   &\quad \text{이면 } v(x^*, t) = 0
   \end{aligned}
   $$
   이다.
3. (**쐐기**) $0 < \alpha < 2\pi$이고 $W_\alpha = \{(r\cos\theta, r\sin\theta) : r > 0,\ 0 < \theta < \alpha\}$라 하자. 회전행렬 $\operatorname{Rt}$와 반사행렬 $\operatorname{Rf}$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 것이고, $0$ 이상인 정수 $k$에 대하여 $k$가 짝수이면 $A_k = \operatorname{Rt}(k\alpha)$, 홀수이면 $A_k = \operatorname{Rf}((k + 1)\alpha)$로 둔다. $A_k$는 극각이 $\theta$인 점을 $k$가 짝수이면 극각이 $k\alpha + \theta$인 점으로, 홀수이면 $(k + 1)\alpha - \theta$인 점으로 보낸다.
   - (i) $m$이 자연수이고 $\alpha = \pi/m$이라 하자. $A_0W_\alpha, \dots, A_{2m-1}W_\alpha$는 둘씩 서로소이다. $f : \mathbb{R}^2 \to \mathbb{R}$가 세 번, $g : \mathbb{R}^2 \to \mathbb{R}$가 두 번 연속미분가능하고, 둘 다 $W_\alpha$에 포함되는 어떤 닫힌 원판 밖에서 $0$이라 하자.
     $$
     \begin{aligned}
     F &= \sum_{k=0}^{2m-1} (-1)^k f \circ A_k^{-1}, \\
     G &= \sum_{k=0}^{2m-1} (-1)^k g \circ A_k^{-1}
     \end{aligned}
     $$
     를 초깃값으로 하는 $\mathbb{R}^2 \times \mathbb{R}$의 해 $U$는 $W_\alpha$에서 초깃값이 $f$, $g$이고, 극각이 $0$이거나 $\alpha$인 모든 점과 원점에서 $0$이다. $(-1)^k$을 모두 $1$로 바꾸면 그 해는 극각이 $0$이거나 $\alpha$인 점에서 변에 수직인 방향의 미분계수가 $0$이다.
   - (ii) 어떤 자연수 $m$에 대해서도 $\alpha \ne \pi/m$이라 하자. $W_\alpha$에 포함되는 어떤 닫힌 원판 밖에서 $0$인 매끄러운 $g : \mathbb{R}^2 \to \mathbb{R}$가 있어, $W_\alpha$에서 $g$와 같고 모든 $x$에서 $G(\operatorname{Rf}(0)x) = -G(x)$, $G(\operatorname{Rf}(2\alpha)x) = -G(x)$인 함수 $G : \mathbb{R}^2 \to \mathbb{R}$는 없다.
4. (**반공간의 유일성**) $n$은 아무 자연수이고 $u_1, u_2 : \overline{\Omega} \times I \to \mathbb{R}$가 같은 외력에 대한 벽까지 이어지는 해이며 초깃값이 같다고 하자. $w = u_1 - u_2$가 모든 $t \in I$와 벽의 모든 점에서 $w = 0$이거나, 모든 $t \in I$와 벽의 모든 점에서 $\partial_nw = 0$이면 $u_1 = u_2$이다.
:::

:::english
Let $n$ be a natural number, $c > 0$, and let $I$ be an interval with at least two points containing $0$, $I^\circ$ its interior. Put $\Omega = \{x \in \mathbb{R}^n : x_n > 0\}$ and $\overline{\Omega} = \{x \in \mathbb{R}^n : x_n \ge 0\}$. Points with $x_n = 0$ are **points of the wall**, and $x^*$, obtained from $x$ by changing the sign of the last coordinate, is the **mirror point** of $x$.

**Smoothness up to the boundary.** A continuous $\varphi : \overline{\Omega} \to \mathbb{R}$ is **$k$ times continuously differentiable up to the boundary** if it is so in $\Omega$ and all its partial derivatives of order at most $k$ extend to continuous functions on $\overline{\Omega}$. A continuous $u : \overline{\Omega} \times I \to \mathbb{R}$ is a **solution up to the wall** if it solves $\partial_t\partial_tu = c^2\operatorname{lap} u + h$ in $\Omega \times I^\circ$ and its first derivatives extend continuously to $\overline{\Omega} \times I$ and its second derivatives to $\overline{\Omega} \times I^\circ$. The extensions are unique and denoted by the same symbols.

**When it applies.** The walls are flat and the copies of the domain made by repeated reflection in the walls cover space without overlapping: a half-space, the region between two parallel planes, a box, a wedge of opening $\pi/m$. The condition on the wall must be $u = 0$ (Dirichlet) or that the derivative normal to the wall is $0$ (Neumann).

**Procedure.**

- Step 1. Find all copies of the domain by repeated reflection in the walls. If a copy overlaps the domain, stop here.
- Step 2. Carry the data $f$, $g$ to the copies, with a factor $-1$ for each crossing of a Dirichlet wall and $1$ for a Neumann wall.
- Step 3. Check at the walls that the extended functions are as smooth as the formula in the whole space requires. For a half-space this is (1)(i), (ii).
- Step 4. Write down the solution $U$ in the whole space for the extended data.
- Step 5. Restrict $U$ to the domain. By uniqueness in the whole space $U$ has the same symmetry as the data, and so the wall condition holds.

**When it does not apply.** The procedure cannot be used as it stands for wedges whose copies overlap the domain ((3)(ii)), for curved walls, or for conditions mixing $u$ and its derivative, such as the Robin condition.

1. (**Half-space**) For $\varphi : \overline{\Omega} \to \mathbb{R}$ let $\varphi^-$ and $\varphi^+$ equal $\varphi(x)$ for $x_n \ge 0$ and $-\varphi(x^*)$, respectively $\varphi(x^*)$, for $x_n < 0$.
   - (i) (Odd extension) Let $k$ be $2$ or $3$ and $\varphi$ be $k$ times continuously differentiable up to the boundary. Then $\varphi^-$ is $k$ times continuously differentiable on $\mathbb{R}^n$ exactly when $\varphi = 0$ and $\partial_n\partial_n\varphi = 0$ on the wall.
   - (ii) (Even extension) If $\varphi$ is twice continuously differentiable up to the boundary, then $\varphi^+$ is twice continuously differentiable exactly when $\partial_n\varphi = 0$ on the wall. If $\varphi$ is three times continuously differentiable up to the boundary, then $\varphi^+$ is three times continuously differentiable exactly when $\partial_n\varphi = 0$ and $\partial_n\partial_n\partial_n\varphi = 0$ on the wall.
   - (iii) (Dirichlet) Let $n \le 3$, let $f$ be three times and $g$ twice continuously differentiable up to the boundary, and $f = \partial_n\partial_nf = 0$, $g = \partial_n\partial_ng = 0$ on the wall. If $U$ is the solution of the wave equation on $\mathbb{R}^n \times \mathbb{R}$ with initial data $f^-$, $g^-$, its restriction $u$ to $\overline{\Omega} \times \mathbb{R}$ is a solution up to the wall with forcing $0$, initial data $f$, $g$ and $u = 0$ on the wall. There is only one such solution.
   - (iv) (Neumann) Let $n \le 3$, $f$, $g$ as smooth as in (iii), and $\partial_nf = \partial_n\partial_n\partial_nf = 0$, $\partial_ng = 0$ on the wall. Then (iii) holds with $f^+$, $g^+$ in place of $f^-$, $g^-$ and the wall condition $\partial_nu = 0$.
2. (**Echo**) Let $n = 3$, $a \in \Omega$, $0 < \rho < a_3$ and $f = 0$. Let $g$ be twice continuously differentiable up to the boundary with $g(y) = 0$ whenever $\lVert y - a \rVert \ge \rho$. Let $\tilde{g}$ be its extension by $0$ to $\mathbb{R}^3$ and $v$ the solution on $\mathbb{R}^3 \times \mathbb{R}$ with initial data $0$, $\tilde{g}$. The solution of the Dirichlet problem is $v(x, t) - v(x^*, t)$ and that of the Neumann problem is $v(x, t) + v(x^*, t)$. For $t \ge 0$, $v(x, t) = 0$ if $|ct - \lVert x - a \rVert| \ge \rho$, and $v(x^*, t) = 0$ if $|ct - \lVert x - a^* \rVert| \ge \rho$.
3. (**Wedges**) Let $0 < \alpha < 2\pi$ and $W_\alpha = \{(r\cos\theta, r\sin\theta) : r > 0,\ 0 < \theta < \alpha\}$. For integers $k \ge 0$ let $A_k = \operatorname{Rt}(k\alpha)$ for even $k$ and $A_k = \operatorname{Rf}((k + 1)\alpha)$ for odd $k$, where $\operatorname{Rt}$ and $\operatorname{Rf}$ are the rotation and reflection matrices. $A_k$ sends a point of polar angle $\theta$ to one of polar angle $k\alpha + \theta$ for even $k$ and $(k + 1)\alpha - \theta$ for odd $k$.
   - (i) Let $m$ be a natural number and $\alpha = \pi/m$. The sets $A_0W_\alpha, \dots, A_{2m-1}W_\alpha$ are pairwise disjoint. Let $f : \mathbb{R}^2 \to \mathbb{R}$ be three times and $g : \mathbb{R}^2 \to \mathbb{R}$ twice continuously differentiable, both $0$ outside some closed disc contained in $W_\alpha$. The solution $U$ on $\mathbb{R}^2 \times \mathbb{R}$ with initial data $F = \sum_{k=0}^{2m-1} (-1)^k f \circ A_k^{-1}$ and $G = \sum_{k=0}^{2m-1} (-1)^k g \circ A_k^{-1}$ has initial data $f$, $g$ on $W_\alpha$ and is $0$ at every point of polar angle $0$ or $\alpha$ and at the origin. If every $(-1)^k$ is replaced by $1$, the derivative normal to the side is $0$ at the points of polar angle $0$ or $\alpha$.
   - (ii) Suppose $\alpha \ne \pi/m$ for every natural number $m$. There is a smooth $g : \mathbb{R}^2 \to \mathbb{R}$, $0$ outside some closed disc contained in $W_\alpha$, such that no function $G : \mathbb{R}^2 \to \mathbb{R}$ equals $g$ on $W_\alpha$ and satisfies $G(\operatorname{Rf}(0)x) = -G(x)$ and $G(\operatorname{Rf}(2\alpha)x) = -G(x)$ for all $x$.
4. (**Uniqueness in the half-space**) Let $n$ be any natural number and $u_1, u_2 : \overline{\Omega} \times I \to \mathbb{R}$ solutions up to the wall with the same forcing and the same initial data. If $w = u_1 - u_2$ satisfies $w = 0$ at all points of the wall for all $t \in I$, or $\partial_nw = 0$ at all points of the wall for all $t \in I$, then $u_1 = u_2$.
:::

## 직관

벽 앞에서 손뼉을 치면 소리가 두 번 들립니다. 한 번은 손에서 곧바로 온 것이고, 또 한 번은 벽에서 되돌아온 것입니다. 되돌아온 소리가 지나온 거리를 재면, 벽 너머 거울 속에 있는 또 한 사람이 같은 순간에 손뼉을 쳤을 때와 똑같습니다. 반사의 방법은 이 말을 그대로 계산으로 옮긴 것입니다. 벽을 치우고 거울 속의 원천을 진짜로 놓은 다음 벽이 없는 공간의 공식을 씁니다.

거울 속 원천의 부호는 벽에서 무엇을 바라는지가 정합니다. 벽의 점은 두 원천에서 같은 거리에 있으므로 두 파동이 같은 순간에 같은 세기로 도착합니다. 부호가 반대이면 둘이 지워져 $u = 0$이 되고, 부호가 같으면 벽에 대해 대칭인 모양이 되어 수직 방향의 기울기가 $0$이 됩니다.

벽이 둘이면 거울 속에 거울이 생깁니다. 직각인 구석에서는 거울상이 셋에서 끝나지만, 마주 본 두 벽 사이에서는 끝없이 이어집니다. 그래도 정해진 시각까지 소리가 닿을 만큼 가까운 거울상은 유한 개입니다. 벽 사이의 각이 어중간하면 거울상이 방 안에 떨어집니다. 그런 거울상을 놓으면 없던 원천이 방 안에 생기므로 다른 문제가 됩니다.

:::figure{name="reflection-method-for-waves" alt="벽의 오른쪽에서 벽으로 오는 봉우리와 거울 속에서 나오는 봉우리가 벽에서 겹친 모습이 위아래로 둘 있다. 위는 거울 속 봉우리가 뒤집혀 있어 벽에서 값이 0이고, 아래는 뒤집히지 않아 벽에서 기울기가 0이다."}
$n = 1$, $c = 1$이고 벽으로 오는 봉우리 하나가 있을 때의 해 $u$(파랑, $x \ge 0$)입니다. $u$는 벽으로 오는 파동(초록 파선)과 거울 속에서 온 파동(주황 파선)의 합입니다. 시각을 바꾸면 디리클레 벽에서는 뒤집힌 봉우리가, 노이만 벽에서는 뒤집히지 않은 봉우리가 나오는 것과, 그 사이에도 벽의 조건이 늘 성립하는 것을 볼 수 있습니다.
:::

## 왜 올바른가

**이어 붙이기.** 먼저 도구 하나를 마련합니다. $V$가 $\mathbb{R}^N$의 열린집합, $P = \{z \in V : z_i = 0\}$이고, 연속함수 $\psi : V \to \mathbb{R}$가 $V - P$에서 연속미분가능하며 모든 $j$에서 $\partial_j\psi$가 $V$의 연속함수 $q_j$로 넓혀진다고 합시다. 그러면 $\psi$는 $V$에서 연속미분가능하고 $\partial_j\psi = q_j$입니다. $P$의 점 $z$에서만 확인하면 됩니다. $j = i$이면 작은 $s$에서 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리]]를 $0$의 양쪽에 써서 $\psi(z + se_i) - \psi(z) = \int_0^s q_i(z + \tau e_i)\,d\tau$입니다. $j \ne i$이면 작은 $\varepsilon \ne 0$에서
$$
\begin{aligned}
&\psi(z + se_j + \varepsilon e_i) - \psi(z + \varepsilon e_i) \\
&\ = \int_0^s q_j(z + \tau e_j + \varepsilon e_i)\,d\tau
\end{aligned}
$$
이고, $\varepsilon \to 0$으로 보내면 $\psi(z + se_j) - \psi(z) = \int_0^s q_j(z + \tau e_j)\,d\tau$입니다. 적분이 $\varepsilon$에 대해 연속인 것은 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)입니다. 두 경우 모두 $s$로 나누어 $s \to 0$으로 보내면 됩니다. 같은 계산을 $\overline{\Omega}$ 쪽에서만 하면 다음을 얻습니다. 경계까지 연속미분가능한 함수를 벽으로 제한한 것은 벽의 좌표에 대해 연속미분가능하고, 그 편도함수는 넓힌 편도함수의 벽에서의 값입니다. 이 사실을 **벽의 규칙**이라 부르겠습니다. 시각 $t$도 벽의 좌표입니다.

**(1)의 (i), (ii).** $\gamma$가 길이 $k$ 이하인 번호 열이고 그 안에 $n$이 $r$번 나온다고 합시다. $x_n < 0$에서 $\partial_\gamma\varphi^{\pm}(x) = \pm(-1)^r\,(\partial_\gamma\varphi)(x^*)$입니다. 벽에 아래에서 다가갈 때의 극한은 $\pm(-1)^r\partial_\gamma\varphi$이고 위에서는 $\partial_\gamma\varphi$입니다. $\pm(-1)^r = 1$이면 둘은 늘 같고, $-1$이면 벽에서 $\partial_\gamma\varphi = 0$일 때에만 같습니다. 이어 붙이기를 차수마다 되풀이하면, 연장이 $k$번 연속미분가능한 것은 정확히 $\pm(-1)^r = -1$인 모든 $\gamma$에서 벽의 $\partial_\gamma\varphi$가 $0$일 때입니다.

- 홀연장에서 이런 $\gamma$는 $r$이 짝수인 것입니다. $k \le 3$이므로 $r$은 $0$이거나 $2$입니다. 벽에서 $\varphi = 0$이고 $\partial_n\partial_n\varphi = 0$이면, 벽의 규칙에 의해 이것들을 벽의 좌표로 미분한 것도 $0$입니다. 미분의 순서는 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]에 의해 바꿀 수 있습니다. 거꾸로 $\gamma = \emptyset$과 $\gamma = (n, n)$이 두 조건입니다.
- 짝연장에서는 $r$이 홀수입니다. $k = 2$이면 $r = 1$뿐이고 조건은 $\partial_n\varphi = 0$으로 모입니다. $k = 3$이면 $r = 3$인 $\partial_n\partial_n\partial_n\varphi = 0$이 더해집니다.

**(4) 반공간의 유일성.** $w$는 외력이 $0$이고 초깃값이 $0$인 벽까지 이어지는 해입니다. 벽에서 $w = 0$이면 $Y(x, t)$를 $x$에 대한 홀연장이라 합시다. $t \in I^\circ$일 때 벽의 규칙에 의해 벽에서 $\partial_jw = \partial_i\partial_jw = 0$($i, j < n$), $\partial_t\partial_jw = 0$, $\partial_tw = \partial_t\partial_tw = 0$이고, 방정식은 연속이므로 벽에서도 성립하여
$$
\begin{aligned}
&\partial_n\partial_nw \\
&\ = \frac{1}{c^2}\partial_t\partial_tw - \sum_{j=1}^{n-1} \partial_j\partial_jw = 0
\end{aligned}
$$
입니다. 그러므로 $n$이 짝수 번 들어간 이계 이하의 편도함수가 벽에서 모두 $0$이고, 위의 논법에 의해 $Y$는 $\mathbb{R}^n \times I^\circ$에서 두 번 연속미분가능합니다. 일계 편도함수는 $I$의 끝 시각까지 연속으로 이어집니다. $x_n \ne 0$인 곳에서 $Y$는 파동방정식을 만족하고 양쪽이 연속이므로 벽에서도 만족합니다. 곧 $Y$는 $\mathbb{R}^n \times I$의 해이고 초깃값이 $0$이므로 [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (2)에 의해 $Y = 0$입니다. 벽에서 $\partial_nw = 0$이면 짝연장을 씁니다. $n$이 홀수 번 들어간 $\partial_nw$, $\partial_j\partial_nw$, $\partial_t\partial_nw$가 벽에서 $0$이므로 짝연장은 방정식을 쓰지 않고도 두 번 연속미분가능합니다. 나머지는 같습니다.

**(1)의 (iii), (iv).** (i)에 의해 $f^-$는 세 번, $g^-$는 두 번 연속미분가능합니다. 해 $U$는 $n = 1$이면 [[dalembert-formula|달랑베르 공식]]의 (1), $n = 2$이면 [[wave-equation-in-the-plane|평면의 파동방정식의 푸아송 공식]]의 (1), $n = 3$이면 [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]의 (1)이 줍니다. $x$를 $x^*$으로 보내는 것은 [[orthogonal-matrix|직교행렬]]이므로 여러 차원의 파동방정식의 (1)의 (i), (ii)에 의해 $-U(x^*, t)$도 해이고, 그 초깃값은 $-f^-(x^*) = f^-(x)$와 $g^-(x)$입니다. 해는 하나뿐이므로 $-U(x^*, t) = U(x, t)$이고, $x^* = x$인 벽에서 $U = 0$입니다. $U$는 $\mathbb{R}^n \times \mathbb{R}$에서 두 번 연속미분가능하므로 제한은 벽까지 이어지는 해입니다. 하나뿐이라는 것은 (4)입니다. 노이만에서는 $U(x^*, t) = U(x, t)$이고, $x_n$에 대한 짝함수의 도함수는 $x_n = 0$에서 $0$입니다.

**(2) 메아리.** $g$는 벽 가까이에서 $0$이므로 (1)의 조건을 모두 만족합니다. $\tilde{g}$는 두 번 연속미분가능하고 $g^{\pm}(y) = \tilde{g}(y) \pm \tilde{g}(y^*)$입니다. $(x, t)$를 $v(x^*, t)$로 보내는 함수는 초깃값이 $0$, $\tilde{g}(x^*)$인 해이므로 $U = v(x, t) \pm v(x^*, t)$입니다. 키르히호프 공식에서 $v(x, t) = t\,\mathsf{m}(\tilde{g}(x + ct\omega))$이고, $y = x + ct\omega$이면 $\lVert y - x \rVert = ct$이므로 $\lVert y - a \rVert \ge \bigl|ct - \lVert x - a \rVert\bigr|$입니다([[norm-in-inner-product-space|노름]]의 삼각부등식). 이 값이 $\rho$ 이상이면 평균을 내는 함수가 $0$입니다. 평균 $\mathsf{m}$은 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 것입니다. $\lVert x^* - a \rVert = \lVert x - a^* \rVert$이므로 둘째 줄도 같습니다.

**(3)의 (i) 통하는 쐐기.** $A_k$는 극각의 구간 $(0, \alpha)$를 $(k\alpha, (k + 1)\alpha)$로 보내고 $2m\alpha = 2\pi$이므로 복사본은 서로소입니다. 따라서 $W_\alpha$에서 $F = f$, $G = g$입니다. $S_0 = \operatorname{Rf}(0)$은 극각 $0$인 변에 대한 반사, $S_1 = \operatorname{Rf}(2\alpha)$는 극각 $\alpha$인 변에 대한 반사입니다. 행렬로 적은 평면의 강체 운동의 (2)에 의해, 첨수를 $2m$을 법으로 읽으면
$$
S_0A_k = A_{-1-k}, \quad S_1A_k = A_{1-k}
$$
입니다. 이를테면 $k$가 짝수이면 $S_0A_k = \operatorname{Rf}(-k\alpha)$이고 $A_{2m-1-k} = \operatorname{Rf}(2\pi - k\alpha)$입니다. 두 첨수 바꾸기는 모두 전단사이고 짝수와 홀수를 맞바꿉니다. $S_i^{-1} = S_i$이므로 $F \circ S_i = \sum_k (-1)^kf \circ (S_iA_k)^{-1} = -F$이고 $G$도 같습니다. (1)에서와 같이 $U(S_ix, t) = -U(x, t)$이고, $S_i$가 고정하는 변의 점에서 $U = 0$입니다. 원점은 두 반사가 모두 고정합니다. 부호를 모두 $1$로 하면 $U(S_ix, t) = U(x, t)$이므로 변에 수직인 방향의 미분계수가 $0$입니다. $F$, $G$의 매끄러움은 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]에서 나옵니다.

**(3)의 (ii) 통하지 않는 쐐기.** $q = 2\pi/\alpha$로 두면 $q > 1$입니다. $q$가 짝수 $2m$이면 $\alpha = \pi/m$이므로 $q$는 짝수가 아닙니다. 다음과 같은 $k \ge 1$과 점 $b \in W_\alpha$를 찾습니다: $A_kb \in W_\alpha$이고 $A_kb \ne b$.

- $q$가 정수가 아니면 $k < q < k + 1$인 자연수 $k$를 잡습니다. $k\alpha < 2\pi < (k + 1)\alpha$이므로 복사본 $A_kW_\alpha$의 극각의 구간은 $2\pi$를 넘어가고, 넘어간 길이는 $\alpha$보다 짧습니다. 그래서 $A_kW_\alpha \cap W_\alpha$는 공집합이 아닌 열린집합입니다. $k$가 짝수이면 $A_k$는 각이 $0 < k\alpha < 2\pi$인 회전이라 $0$ 아닌 점을 고정하지 않고, 홀수이면 반사라 한 직선의 점만 고정합니다. 그 직선을 피해 $b$를 잡습니다.
- $q$가 홀수이면 $q \ge 3$이고 $k = q$로 둡니다. $A_q = \operatorname{Rf}(2\pi + \alpha) = \operatorname{Rf}(\alpha)$는 극각 $\theta$를 $\alpha - \theta$로 보내므로 $W_\alpha$를 자신으로 옮기고, 이등분선의 점만 고정합니다.

$A_0 = I$, $A_1 = S_1$, $S_1S_0 = \operatorname{Rt}(2\alpha)$이고 $A_{k+2} = S_1S_0A_k$이므로 $A_k$는 $S_0$과 $S_1$을 모두 $k$번 곱한 것입니다. 적은 $G$가 있다면 $G(A_kx) = (-1)^kG(x)$입니다. $b$가 중심이고 $W_\alpha$에 포함되며 $A_kb$를 품지 않는 닫힌 원판을 잡고, 그 밖에서 $0$이고 $g(b) = 1$인 매끄러운 $g$를 잡습니다([[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (2)). 그러면 $0 = g(A_kb) = G(A_kb) = (-1)^kG(b) = (-1)^k$이 되어 모순입니다.

**평행한 두 벽과 상자.** 벽이 $x_n = 0$과 $x_n = \ell$이면 자료를 $x_n$에 대해 홀(또는 짝)이고 $2\ell$마다 되풀이되게 연장합니다. 매끄러움은 벽마다 (1)의 (i), (ii)로 확인합니다. 이어 붙이기는 벽의 둘레에서만 하는 일이기 때문입니다. $n = 1$인 디리클레 문제는 [[vibrating-string|양 끝을 붙잡은 줄]]에서 처음부터 끝까지 풀었습니다. 상자는 좌표마다 이렇게 합니다.

**로뱅 조건과 굽은 벽.** 벽에서 $\partial_nu = \beta u$($\beta \ne 0$)이면 홀연장도 짝연장도 벽의 조건을 주지 않습니다. 부호를 어떻게 정해도 $\partial_nu$와 $u$ 가운데 하나가 $0$이 될 뿐입니다. 벽이 굽었으면 벽의 점을 모두 고정하는 반사가 공간의 등거리 변환이 아니어서, 옮긴 함수가 파동방정식을 만족한다는 근거가 없어집니다.

## 예시와 반례

:::example[방바닥 위에서 친 손뼉]
$n = 3$, $c = 1$이고 바닥 $x_3 = 0$에서 $u = 0$이라 합시다. $a = (0, 0, 2)$, $f = 0$이고 $g(y) = (1 - \lVert y - a \rVert^2)_+^3$입니다($s_+ = \max(s, 0)$). 점 $p = (0, 0, 5)$에서 들리는 소리를 구합니다.

- 1단계. 복사본은 바닥 아래의 반공간 하나입니다.
- 2단계. 거울점은 $a^* = (0, 0, -2)$이고 부호는 $-1$입니다.
- 3단계. $g$는 바닥에서 거리 $1$ 안에서 $0$이므로 조건을 만족합니다.
- 4단계. [[radial-waves|3차원의 구면파]]의 (4)에 의해, 원천에서 거리 $r > 0$인 점의 값은 $t \ge 0$에서
  $$
  \begin{aligned}
  &V(r, t) = \frac{1}{16r}\Bigl(\bigl(1 - (r - t)^2\bigr)_+^4 \\
  &\qquad - \bigl(1 - (r + t)^2\bigr)_+^4\Bigr)
  \end{aligned}
  $$
  입니다.
- 5단계. $p$에서 $a$까지의 거리는 $3$, $a^*$까지의 거리는 $7$이므로 $u(p, t) = V(3, t) - V(7, t)$입니다.

$2 < t < 4$에 곧바로 온 소리가 들리고, $t = 3$에서 $u = \frac{1}{48}$입니다. $4 \le t \le 6$에는 조용합니다. $6 < t < 8$에 부호가 바뀐 메아리가 오고, $t = 7$에서 $u = -\frac{1}{112}$입니다. 바닥의 점 $q$에서는 $\lVert q - a \rVert = \lVert q - a^* \rVert$이므로 늘 $u = 0$입니다.
:::

:::example[직각인 구석]
$\alpha = \frac{\pi}{2}$, 곧 $m = 2$이면 $W_\alpha$는 $x_1 > 0$, $x_2 > 0$인 사분면입니다. $A_0 = I$, $A_1 = \operatorname{Rf}(\pi)$, $A_2 = \operatorname{Rt}(\pi)$, $A_3 = \operatorname{Rf}(2\pi)$이므로 $a = (a_1, a_2)$의 상과 부호는 다음과 같습니다.

| 점 | 부호 |
|---|---|
| $(a_1, a_2)$ | $+$ |
| $(-a_1, a_2)$ | $-$ |
| $(-a_1, -a_2)$ | $+$ |
| $(a_1, -a_2)$ | $-$ |

두 벽에서 한 번씩 반사된 점 $(-a_1, -a_2)$의 부호가 $+$인 것에 주의하십시오. 부호가 두 번 바뀌었기 때문입니다.
:::

:::counterexample[벽에서 처음 속도가 0 이 아닐 때]
$n = 1$이고 $f = 0$, $g = 1$, $u(0, t) = 0$이라 합시다. $g$는 벽에서 $0$이 아니므로 (1)의 (iii)의 조건을 어깁니다. 홀연장 $g^-$는 벽에서 끊어져 있는데, 그래도 달랑베르 식에 넣어 적분하면 $t \ge 0$에서
$$
u(x, t) = \begin{cases} t & (x \ge ct) \\ \dfrac{x}{c} & (0 \le x \le ct) \end{cases}
$$
입니다. 이 함수는 연속이지만 $x = ct$에서 $\partial_tu$가 $1$에서 $0$으로 뛰므로 해가 아닙니다. 벽까지 이어지는 해는 아예 없습니다. 있다면 벽에서 $u = 0$이므로 $\partial_tu(0, 0) = 0$인데 초깃값은 $\partial_tu(0, 0) = 1$이라고 하기 때문입니다.
:::

:::counterexample[꼭지각이 120도인 쐐기]
$\alpha = \frac{2\pi}{3}$이면 $q = 3$입니다. 극각이 $\theta$인 원천을 두 변에 번갈아 반사하면 극각은 $2\alpha - \theta$, $2\alpha + \theta$, $4\alpha - \theta = 2\pi + \alpha - \theta$가 됩니다. 세 번째 상의 극각은 $\alpha - \theta$와 같으므로 쐐기 안에 있고, 부호는 $(-1)^3 = -1$입니다. 이 상을 놓으면 쐐기 안에 없던 원천이 생기고, 놓지 않으면 벽에서 짝이 맞지 않습니다. 라플라스 방정식에서도 같은 각이 [[method-of-images|영상법]]의 (4)에서 막힙니다. $\alpha = \frac{3\pi}{2}$이면 $q = \frac43$이고 첫 번째 상의 극각 $3\pi - \theta$가 $\pi - \theta$와 같으므로, $0 < \theta < \pi$인 원천은 한 번만 반사해도 쐐기 안에 상이 생깁니다.
:::

## 확인 질문

:::check[바닥이 디리클레가 아니라 노이만이면 첫 예시의 답은 어떻게 바뀝니까?]
$u(p, t) = V(3, t) + V(7, t)$입니다. 소리가 들리는 시각은 그대로이고 메아리의 부호만 $+$가 됩니다. 바닥의 점에서는 두 소리가 겹쳐 벽이 없을 때의 두 배가 됩니다.
:::

:::check[(1)의 (iii)에서 $\partial_n\partial_nf = 0$이라는 조건은 어디서 옵니까? 벽에서는 $f = 0$만 있으면 되지 않습니까?]
벽의 점은 움직이지 않으므로 가속도 $\partial_t\partial_tu$가 $0$입니다. 방정식에 의해 처음 순간에 $\operatorname{lap} f = 0$이어야 합니다. 벽에서 $f = 0$이면 벽의 좌표로 두 번 미분한 것은 저절로 $0$이므로 남는 것이 $\partial_n\partial_nf = 0$입니다.
:::
