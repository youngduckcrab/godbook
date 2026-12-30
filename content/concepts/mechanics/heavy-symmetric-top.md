---
title: 무거운 대칭 팽이
title_en: The Heavy Symmetric Top
aliases: [라그랑주 팽이, 고정점이 있는 대칭 팽이, 오일러–푸아송 방정식, 장동, 정상 세차, Lagrange top, heavy top, nutation, steady precession, Euler–Poisson equations]
kind: theorem
field: mechanics
msc: ["70E17", "70E05", "34C25"]
level: undergrad
summary: 대칭축 위의 한 점을 고정하고 고른 중력을 받으며 도는 팽이를 다룬다. 해는 모든 시각에 있고 네 양이 보존되며, 축의 기울기는 삼차 이하의 다항식 하나로 정해지는 한 변수의 방정식을 만족한다. 축이 수직이 되지 않는 조건 아래 기울기는 일정하거나 두 값 사이를 주기적으로 오간다. 기울기가 일정한 세차를 모두 찾는다.
requires: [standard-inner-product, norm-in-inner-product-space, cross-product, standard-basis, rotation-group, rn-identifications-and-concatenation, angular-velocity, inertia-matrix, interval, rigid-body-motion-equations, equilibrium-and-stability, derivative-along-solutions, euler-rigid-body-equations, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, maximal-solution-leaves-compact-sets, linear-system-existence-and-uniqueness, rotation-about-an-axis, unit-circle-parametrization, ode-integral-solutions, intermediate-value-theorem, factor-theorem, newtonian-equation-and-energy, positively-oriented-orthonormal-basis]
proof: full
sources:
  - ref: rosu-classical-mechanics
    loc: "3장 The Rigid Body, 고정점이 있는 대칭 팽이의 라그랑지언과 보존량, 식 (80)–(90), pp.49–51"
    checked: original
    note: "출처는 고정점을 원점으로 삼아 오일러 각으로 라그랑지언 (83)을 적고, 순환 좌표 둘의 운동량 (84), (85)와 에너지에서 기울기의 방정식을 유효 퍼텐셜 (89)로 얻는다. 이 항목은 오일러 각을 쓰지 않고 대칭축과 수직 방향을 물체에서 본 벡터로 적는다. 그래서 축이 수직인 자세에서도 방정식과 보존량이 뜻을 갖는다. 출처의 운동량 (84), (85)는 이 항목의 a 와 b 이고, 식 (87)은 (4)의 세차의 빠르기이다. (3)은 (89), (90)의 관계를 기울기의 코사인으로 적은 것이다. 출처는 적분 (90)에서 멈추므로 (5), (6)은 다루는 범위가 다르다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 두 주관성모멘트가 같은 경우와 질점이 하나인 경우에 거짓이던 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{R}^3$에 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. $\times$는 [[cross-product|외적]], $e_1$, $e_2$, $e_3$은 [[standard-basis|표준기저]], $\operatorname{SO}(3)$은 [[rotation-group|회전군]]의 것이다. $x \frown y$는 [[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 것이다. 두 번 미분가능한 회전 $R$의 몸에서 본 [[angular-velocity|각속도]]를 $\Omega$로 쓴다.

**무거운 대칭 팽이.** $(m_i, X_i)_{1 \le i \le r}$는 [[inertia-matrix|관성행렬]]의 질점계이고 관성행렬이 $\mathsf{I} = \operatorname{diag}(I_1, I_1, I_3)$이며 $I_1$, $I_3$은 양수라 하자. $m = \sum_i m_i$이고, 실수 $l$이 있어 $\frac{1}{m}\sum_i m_iX_i = le_3$이라 하자. 곧 질량중심이 대칭축 위에 있다. $g$는 실수이고 $\kappa = mgl$이다. $R : I \to M_{3 \times 3}$이 [[interval|구간]] $I$ 위의 두 번 미분가능한 회전이고, 힘 $F_i = -m_ige_3$ 아래 원점을 고정하고 움직이는 강체일 때([[rigid-body-motion-equations|움직이는 강체의 방정식]]의 (5)), $R$를 이 **무거운 대칭 팽이의 운동**이라 한다. $R$마다
$$
\begin{aligned}
M &= \mathsf{I}\,\Omega, \\
\Gamma &= R^Te_3, \\
A &= Re_3
\end{aligned}
$$
라 한다. $M$은 몸에서 본 각운동량, $\Gamma$는 몸에서 본 위쪽 방향, $A$는 바닥에서 본 대칭축의 방향이다. $\Gamma_3 = \langle A, e_3 \rangle$은 축과 수직선 사이의 각의 코사인이다. 다음이 성립한다.

1. (팽이의 방정식) 두 번 미분가능한 회전 $R$가 무거운 대칭 팽이의 운동인 것은 정확히 $M' = M \times \Omega + \kappa\,\Gamma \times e_3$일 때이고, $\Gamma' = \Gamma \times \Omega$는 언제나 성립한다. 따라서 운동마다 $M \frown \Gamma$는 $\mathbb{R}^6$ 위의 [[equilibrium-and-stability|자율 연립 방정식]]
   $$
   \begin{aligned}
   M' &= M \times \mathsf{I}^{-1}M \\
   &\quad + \kappa\,\Gamma \times e_3, \\
   \Gamma' &= \Gamma \times \mathsf{I}^{-1}M
   \end{aligned}
   $$
   의 해이다. 이것을 **팽이의 방정식**이라 한다. $\lVert \Gamma \rVert = 1$이 아닌 점에서도 방정식은 뜻을 갖는다.
2. (보존량과 모든 시각)
   $$
   \begin{aligned}
   E &= \tfrac{1}{2}\langle \mathsf{I}^{-1}M, M \rangle + \kappa\Gamma_3, \\
   a &= M_3, \\
   b &= \langle M, \Gamma \rangle, \\
   n &= \lVert \Gamma \rVert^2
   \end{aligned}
   $$
   은 $\mathbb{R}^6$에서 팽이의 방정식의 [[derivative-along-solutions|제일적분]]이고, 팽이의 방정식의 모든 최대 해의 정의역은 $\mathbb{R}$이다. $s$가 실수이고 $R_0 \in \operatorname{SO}(3)$, $x \in \mathbb{R}^3$이면 $R(s) = R_0$, $\Omega(s) = x$인 팽이의 운동 $R : \mathbb{R} \to M_{3 \times 3}$이 정확히 하나 있다.
3. (기울기의 방정식) $R : \mathbb{R} \to M_{3 \times 3}$이 팽이의 운동이고 $a$, $b$, $E$가 그 운동에서 (2)의 상수라 하자. $\beta = 2I_1E - \frac{I_1}{I_3}a^2$이라 하고
   $$
   \begin{aligned}
   f(z) &= (1 - z^2)(\beta - 2I_1\kappa z) \\
   &\quad - (b - az)^2
   \end{aligned}
   $$
   이라 하면 $u = \Gamma_3$은 두 번 미분가능하고
   $$
   \begin{aligned}
   I_1^2(u')^2 &= f(u), \\
   I_1^2u'' &= \tfrac{1}{2}f'(u)
   \end{aligned}
   $$
   이다. $-1 \le u \le 1$이고 $f(1) = -(b - a)^2$, $f(-1) = -(b + a)^2$이다.
4. (세차의 빠르기) $A = (A_1, A_2, u)$이고
   $$
   A_1A_2' - A_2A_1' = \frac{b - au}{I_1}
   $$
   이다. $\mathbb{R}$에서 언제나 $|u| < 1$이면 연속미분가능한 $\psi : \mathbb{R} \to \mathbb{R}$가 있어
   $$
   \begin{aligned}
   A = \bigl(&\sqrt{1 - u^2}\cos\psi, \\
   &\sqrt{1 - u^2}\sin\psi,\ u\bigr)
   \end{aligned}
   $$
   이고
   $$
   \psi' = \frac{b - au}{I_1(1 - u^2)}
   $$
   이다. $\psi$를 **세차각**이라 한다.
5. (축이 수직이 되지 않는 운동) $|a| \ne |b|$이면 언제나 $|u| < 1$이고, 다음 둘 가운데 정확히 하나가 성립한다.
   - (i) $u$는 상수이다.
   - (ii) $-1 < u_1 < u_2 < 1$, $f(u_1) = f(u_2) = 0$이고 $u_1 < z < u_2$에서 $f(z) > 0$인 $u_1$, $u_2$가 있어, $u$는 상수가 아닌 주기함수이고 $u$의 값 전체의 집합은 $[u_1, u_2]$이다. 이런 기울기의 흔들림을 **장동**(nutation)이라 한다.
6. (정상 세차) $|u_0| < 1$이고 $a_0$, $\Pi$가 실수라 하자. $u$가 상수 $u_0$이고 $M_3 = a_0$이며 $\psi'$이 상수 $\Pi$인 팽이의 운동 $R : \mathbb{R} \to M_{3 \times 3}$이 있는 것은 정확히
   $$
   I_1u_0\Pi^2 - a_0\Pi + \kappa = 0
   $$
   일 때이다. 따라서 $u_0 \ne 0$이면, $u$가 상수 $u_0$이고 $M_3 = a_0$인 운동이 있는 것은 정확히 $a_0^2 \ge 4I_1\kappa u_0$일 때이다.
:::

:::english
Let $(m_i, X_i)_{1 \le i \le r}$ be a system of point masses with inertia matrix $\mathsf{I} = \operatorname{diag}(I_1, I_1, I_3)$, $I_1, I_3 > 0$, total mass $m$, and center of mass $\frac{1}{m}\sum_i m_iX_i = le_3$ on the axis of symmetry, where $l$ is real. Let $g$ be real and $\kappa = mgl$. A twice differentiable rotation $R$ on an interval which is a rigid body moving under the forces $F_i = -m_ige_3$ with the origin fixed is called a motion of this **heavy symmetric top**. For such $R$, with angular velocity $\Omega$ seen from the body, put $M = \mathsf{I}\,\Omega$, $\Gamma = R^Te_3$ and $A = Re_3$: the angular momentum seen from the body, the upward direction seen from the body, and the direction of the axis of symmetry in space. $\Gamma_3 = \langle A, e_3\rangle$ is the cosine of the angle between the axis and the vertical. (1) A twice differentiable rotation $R$ is a motion of the heavy symmetric top if and only if $M' = M \times \Omega + \kappa\,\Gamma \times e_3$, and $\Gamma' = \Gamma \times \Omega$ always holds. Hence for every motion $M \frown \Gamma$ solves the autonomous system $M' = M \times \mathsf{I}^{-1}M + \kappa\,\Gamma \times e_3$, $\Gamma' = \Gamma \times \mathsf{I}^{-1}M$ on $\mathbb{R}^6$, called the **equations of the top**. They make sense also where $\lVert \Gamma\rVert \ne 1$. (2) $E = \frac{1}{2}\langle \mathsf{I}^{-1}M, M\rangle + \kappa\Gamma_3$, $a = M_3$, $b = \langle M, \Gamma\rangle$ and $n = \lVert \Gamma\rVert^2$ are first integrals of the equations of the top on $\mathbb{R}^6$, and every maximal solution of these equations is defined on $\mathbb{R}$. If $s \in \mathbb{R}$, $R_0 \in \operatorname{SO}(3)$ and $x \in \mathbb{R}^3$, there is exactly one motion $R : \mathbb{R} \to M_{3 \times 3}$ of the top with $R(s) = R_0$ and $\Omega(s) = x$. (3) Let $R : \mathbb{R} \to M_{3 \times 3}$ be a motion and $a, b, E$ its constants from (2). Put $\beta = 2I_1E - \frac{I_1}{I_3}a^2$ and $f(z) = (1 - z^2)(\beta - 2I_1\kappa z) - (b - az)^2$. Then $u = \Gamma_3$ is twice differentiable, $I_1^2(u')^2 = f(u)$ and $I_1^2u'' = \frac{1}{2}f'(u)$. Moreover $-1 \le u \le 1$, $f(1) = -(b - a)^2$ and $f(-1) = -(b + a)^2$. (4) $A = (A_1, A_2, u)$ and $A_1A_2' - A_2A_1' = \frac{b - au}{I_1}$. If $|u| < 1$ throughout $\mathbb{R}$, there is a continuously differentiable $\psi : \mathbb{R} \to \mathbb{R}$, called a **precession angle**, with $A = \bigl(\sqrt{1 - u^2}\cos\psi, \sqrt{1 - u^2}\sin\psi, u\bigr)$ and $\psi' = \frac{b - au}{I_1(1 - u^2)}$. (5) If $|a| \ne |b|$, then $|u| < 1$ always, and exactly one of the following holds. (i) $u$ is constant. (ii) There are $-1 < u_1 < u_2 < 1$ with $f(u_1) = f(u_2) = 0$ and $f(z) > 0$ for $u_1 < z < u_2$, such that $u$ is a nonconstant periodic function whose set of values is $[u_1, u_2]$. This oscillation of the inclination is called **nutation**. (6) (Steady precession) Let $|u_0| < 1$ and let $a_0, \Pi$ be real. There is a motion $R : \mathbb{R} \to M_{3 \times 3}$ of the top with $u$ equal to the constant $u_0$, $M_3 = a_0$ and $\psi'$ equal to the constant $\Pi$ if and only if $I_1u_0\Pi^2 - a_0\Pi + \kappa = 0$. Hence, if $u_0 \ne 0$, a motion with $u$ equal to the constant $u_0$ and $M_3 = a_0$ exists if and only if $a_0^2 \ge 4I_1\kappa u_0$.
:::

## 직관

기울여 놓은 막대는 손을 떼면 넘어집니다. 빠르게 도는 팽이는 기울여 놓아도 바로 넘어지지 않고 축이 수직선 둘레를 돕니다. 중력이 주는 돌림힘은 수직선과도, 팽이의 축과도 직교합니다. 이 돌림힘은 축 방향의 각운동량 $a$도, 수직 방향의 각운동량 $b$도 바꾸지 못합니다. 축이 아래로 넘어지려면 두 양을 지키기 위해 옆으로 돌아야 하고, 옆으로 도는 데에도 에너지가 듭니다. 쓸 수 있는 에너지가 다하면 축은 더 내려가지 못하고 다시 올라옵니다.

(3)은 이 이야기를 한 변수의 방정식으로 바꾼 것입니다. 기울기의 코사인 $u$는 $f(u) \ge 0$인 곳에만 있을 수 있습니다. $|a| \ne |b|$이면 $f$는 $1$과 $-1$에서 음수이므로 축은 수직이 되지 못하고, $u$는 두 근 사이를 오갑니다. 두 근이 하나로 겹치면 기울기가 일정합니다.

팽이의 자세를 흔히 세 각으로 적지만, 축이 수직이면 그 각들이 하나로 정해지지 않습니다. 여기서는 $M$과 $\Gamma$로 적었기 때문에 (1)–(3)은 축이 수직인 순간에도 성립합니다. 각이 필요한 것은 (4)의 세차각뿐이고, 축이 수직이 되지 않는 운동에만 씁니다.

(4)의 식에서 $b - au$의 부호가 세차의 방향입니다. $u$가 오가는 동안 이 부호가 바뀌면 축은 나아가다가 뒤로 물러나며 고리를 그립니다.

## 증명

:::idea
$M$과 $\Gamma$의 방정식을 적고 보존량으로 $M_1$, $M_2$, $\Gamma_1$, $\Gamma_2$를 없앤다. (5)에서는 $f$를 두 근으로 나눈 몫이 일차 이하의 다항식이고 $-1$과 $1$에서 음수이므로 그 사이에서도 음수라는 것을 쓴다.
:::

:::hint
$(\Gamma_1M_2 - \Gamma_2M_1)^2 + (\Gamma_1M_1 + \Gamma_2M_2)^2 = (\Gamma_1^2 + \Gamma_2^2)(M_1^2 + M_2^2)$이다.
:::

:::hint
$u$는 퍼텐셜이 $-f/(2I_1^2)$이고 에너지가 $0$인 한 변수의 뉴턴 방정식의 해이다.
:::

:::proof
"외적 (n)", "각속도 (n)", "강체 (n)"은 [[cross-product|외적]], [[angular-velocity|각속도]], [[rigid-body-motion-equations|움직이는 강체의 방정식]]의 번호이다.

**(1)** 강체 (6)의 (ii)에 의해 돌림힘은 $N = mg\,e_3 \times R(le_3) = \kappa\,e_3 \times A$이고, 외적 (6)에 의해 $R^TN = \kappa\,\Gamma \times e_3$이다. 강체 (5)에 의해 $R$가 팽이의 운동인 것은 $(R\,\mathsf{I}\,\Omega)' = N$과 같고, [[euler-rigid-body-equations|강체의 오일러 방정식]]의 (1)의 (i)에 의해 이것은 $M' = M \times \Omega + \kappa\,\Gamma \times e_3$과 같다. 각속도 (3)에 의해 $R^T$의 각속도는 $-\Omega$이므로 각속도 (2)의 (i)에 의해 $\Gamma' = -\Omega \times \Gamma = \Gamma \times \Omega$이다. $\Omega = \mathsf{I}^{-1}M$을 넣으면 팽이의 방정식이 된다. 오른쪽의 성분은 다항식이므로 [[rules-for-k-times-continuously-differentiable-maps|연속미분가능]]하고, [[continuously-differentiable-maps-are-locally-lipschitz|국소 립시츠]]의 (4)에 의해 평형점과 점근 안정의 가정을 만족한다.

**(2)** $\Omega = \mathsf{I}^{-1}M$이라 하고 해를 따라 미분한다. 외적 (2), (3)을 쓰면
$$
\begin{aligned}
E' &= \langle \Omega, M' \rangle + \kappa\Gamma_3' \\
&= \kappa\langle \Omega, \Gamma \times e_3 \rangle \\
&\quad + \kappa\langle \Gamma \times \Omega, e_3 \rangle = 0, \\
b' &= \langle M \times \Omega, \Gamma \rangle \\
&\quad + \langle M, \Gamma \times \Omega \rangle = 0, \\
n' &= 2\langle \Gamma, \Gamma \times \Omega \rangle = 0
\end{aligned}
$$
이다. 첫 줄에서 $\langle \Omega, M \times \Omega \rangle = 0$을, 둘째 식에서 $\langle \Gamma \times e_3, \Gamma \rangle = 0$을 썼고, 남은 두 항은 순서를 바꾼 삼중곱이어서 부호가 반대이다. $a' = M_1\Omega_2 - M_2\Omega_1 + \kappa\langle \Gamma \times e_3, e_3 \rangle$이고, $\Omega_1 = M_1/I_1$, $\Omega_2 = M_2/I_1$이므로 $0$이다. 이 계산은 모든 해와 모든 시각에서 성립하므로 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (2)에 의해 넷은 제일적분이다.

최대 해를 따라 $\lVert \Gamma \rVert$는 상수이고, $\tfrac{1}{2}\langle \mathsf{I}^{-1}M, M \rangle \le |E| + |\kappa|\lVert \Gamma \rVert$이므로 $\lVert M \rVert$도 유계이다. [[maximal-solution-leaves-compact-sets|콤팩트 집합을 벗어나는 최대 해]]의 (4)의 (ii)에 의해 정의역은 $\mathbb{R}$이다.

$M \frown \Gamma$를 $s$에서의 값이 $\mathsf{I}x \frown R_0^Te_3$인 최대 해라 하고 $\Omega = \mathsf{I}^{-1}M$이라 하자. 각속도 (4)에 의해 $R(s) = R_0$이고 몸에서 본 각속도가 $\Omega$인 미분가능한 회전 $R$가 정확히 하나 있고, $R' = RK_\Omega$의 오른쪽이 미분가능하므로 $R$는 두 번 미분가능하다. (1)의 계산에 의해 $\tilde{\Gamma} = R^Te_3$은 $\tilde{\Gamma}' = \tilde{\Gamma} \times \Omega$를 만족하고 $s$에서 $\Gamma$와 같다. $\Omega$를 주어진 연속함수로 보면 이것은 선형 연립 방정식이므로 [[linear-system-existence-and-uniqueness|해의 유일성]]에 의해 $\tilde{\Gamma} = \Gamma$이다. 따라서 (1)에 의해 $R$는 팽이의 운동이다. 같은 조건을 만족하는 다른 운동이 있어도 (1)에 의해 같은 최대 해를 주므로 몸에서 본 각속도가 같고, $s$에서의 값이 같으므로 $R$와 같다.

**(3)** $\lVert \Gamma \rVert = 1$이다. $\sigma = \Gamma_1M_1 + \Gamma_2M_2$라 하면 $\sigma = b - au$이고, $E$의 식에서
$$
\begin{aligned}
M_1^2 + M_2^2 &= 2I_1\Bigl(E - \frac{a^2}{2I_3} - \kappa u\Bigr) \\
&= \beta - 2I_1\kappa u
\end{aligned}
$$
이다. $u' = \Gamma_1\Omega_2 - \Gamma_2\Omega_1$이므로
$$
I_1u' = \Gamma_1M_2 - \Gamma_2M_1
$$
이다. 제곱하면 $(\Gamma_1^2 + \Gamma_2^2)(M_1^2 + M_2^2) - \sigma^2 = f(u)$이다. $u'$이 미분가능한 함수들의 곱과 합이므로 $u$는 두 번 미분가능하다. 방정식의 성분은
$$
\begin{aligned}
\Gamma_1' &= \Gamma_2\Omega_3 - \Gamma_3\Omega_2, \\
\Gamma_2' &= \Gamma_3\Omega_1 - \Gamma_1\Omega_3, \\
M_1' &= M_2\Omega_3 - M_3\Omega_2 + \kappa\Gamma_2, \\
M_2' &= M_3\Omega_1 - M_1\Omega_3 - \kappa\Gamma_1
\end{aligned}
$$
이므로
$$
\begin{aligned}
&\Gamma_1'M_2 - \Gamma_2'M_1 \\
&\quad = \Omega_3\sigma - \tfrac{u}{I_1}(M_1^2 + M_2^2), \\
&\Gamma_1M_2' - \Gamma_2M_1' \\
&\quad = \tfrac{a}{I_1}\sigma - \Omega_3\sigma - \kappa(1 - u^2)
\end{aligned}
$$
이다. 더하고 $I_1$을 곱하면
$$
\begin{aligned}
I_1^2u'' &= a(b - au) \\
&\quad - u(\beta - 2I_1\kappa u) \\
&\quad - I_1\kappa(1 - u^2)
\end{aligned}
$$
이고, $f$를 미분해 보면 이것은 $\tfrac{1}{2}f'(u)$이다. $u$는 단위벡터의 성분이므로 $-1 \le u \le 1$이고, $f(1)$과 $f(-1)$의 값은 대입한 것이다.

**(4)** $\langle A, e_3 \rangle = \langle e_3, \Gamma \rangle = u$이다. 각속도를 $w$라 하면 $A' = w \times A$이고, $A_1A_2' - A_2A_1' = \langle A \times A', e_3 \rangle$이다. $\lVert A \rVert = 1$이므로 $A \times (w \times A) = w - \langle w, A \rangle A$이다([[rotation-about-an-axis|축과 각으로 정한 회전]]의 (1)의 (iii)). $\langle w, A \rangle = \langle R\Omega, Re_3 \rangle = \Omega_3$이고
$$
\begin{aligned}
\langle w, e_3 \rangle &= \langle \Omega, \Gamma \rangle \\
&= \frac{\sigma}{I_1} + \Omega_3u
\end{aligned}
$$
이므로 $\langle A \times A', e_3 \rangle = \sigma/I_1 = (b - au)/I_1$이다.

언제나 $|u| < 1$이라 하고 $\rho = \sqrt{1 - u^2} > 0$이라 하자. $A_1^2 + A_2^2 = \rho^2$이므로 $A_1A_1' + A_2A_2' = \rho\rho'$이다. $\theta(t) = (b - au(t))/(I_1\rho(t)^2)$는 연속이고 $A_1A_2' - A_2A_1' = \rho^2\theta$이다. 이 두 식을 $A_1'$, $A_2'$에 대하여 풀면
$$
\begin{aligned}
A_1' &= \tfrac{\rho'}{\rho}A_1 - \theta A_2, \\
A_2' &= \tfrac{\rho'}{\rho}A_2 + \theta A_1
\end{aligned}
$$
이다. $(A_1(0), A_2(0)) = \rho(0)(\cos\psi_0, \sin\psi_0)$인 실수 $\psi_0$을 잡고([[unit-circle-parametrization|단위원의 매개화]]의 (4)), $\psi(t) = \psi_0 + \int_0^t \theta$라 하자. $\psi$는 연속미분가능하고 $\psi' = \theta$이다([[ode-integral-solutions|적분으로 푸는 미분방정식]]의 (2)).
$$
\begin{aligned}
q_1 &= \tfrac{1}{\rho}(A_1\cos\psi + A_2\sin\psi), \\
q_2 &= \tfrac{1}{\rho}(A_2\cos\psi - A_1\sin\psi)
\end{aligned}
$$
를 미분하고 위의 식을 넣으면 $q_1' = -\theta q_2 + \theta q_2 = 0$, $q_2' = \theta q_1 - \theta q_1 = 0$이다. $q_1(0) = 1$, $q_2(0) = 0$이므로 언제나 $q_1 = 1$, $q_2 = 0$이고, $(A_1, A_2) = \rho(\cos\psi, \sin\psi)$이다.

**(5)** $f(1) < 0$이고 $f(-1) < 0$인데 (3)에 의해 $f(u) \ge 0$이므로 $u$는 $1$도 $-1$도 되지 않는다. 모든 $t$에서 $u'(t) = 0$이면 $u$는 상수이다. 그렇지 않으면 $u'(t_0) \ne 0$인 $t_0$이 있고, $z_0 = u(t_0)$이라 하면 $f(z_0) > 0$이다. $f$가 연속이므로 $f(z) = 0$인 $z \in [-1, z_0]$ 가운데 가장 큰 것 $u_1$과 $f(z) = 0$인 $z \in [z_0, 1]$ 가운데 가장 작은 것 $u_2$가 있다([[intermediate-value-theorem|사잇값 정리]]에 의해 그런 $z$가 있고, 그런 $z$ 전체는 유계인 닫힌집합이다). $-1 < u_1 < z_0 < u_2 < 1$이고, 사잇값 정리에 의해 $u_1 < z < u_2$에서 $f(z) > 0$이다.

$f$는 차수가 $3$ 이하인 다항함수이므로 [[factor-theorem|인수 정리]]를 두 번 써서 $f(z) = (z - u_1)(z - u_2)h(z)$이고 $h$는 차수가 $1$ 이하인 다항함수이다. $z = 1$과 $z = -1$에서 $(z - u_1)(z - u_2) > 0$이고 $f(z) < 0$이므로 $h(1) < 0$, $h(-1) < 0$이다. $h$의 차수가 $1$ 이하이므로 $[-1, 1]$에서 $h < 0$이다. 따라서 $[-1, 1]$에서 $f(z) \ge 0$인 것은 정확히 $u_1 \le z \le u_2$일 때이다. 또
$$
\begin{aligned}
f'(u_1) &= (u_1 - u_2)h(u_1) > 0, \\
f'(u_2) &= (u_2 - u_1)h(u_2) < 0
\end{aligned}
$$
이다. $f'$은 차수가 $2$ 이하인 다항함수이고, 사잇값 정리에 의해 $f'(p) = 0$인 $p \in (u_1, u_2)$가 있다. 인수 정리에 의해 $f'(z) = (z - p)k(z)$이고 $k$의 차수는 $1$ 이하이다. $k(u_1) < 0$, $k(u_2) < 0$이므로 $[u_1, u_2]$에서 $k < 0$이고, $k$가 연속이므로 $-1 < p_- < u_1$, $u_2 < p_+ < 1$이고 $[p_-, p_+]$에서 $k < 0$인 $p_-$, $p_+$가 있다.

$W(z) = -f(z)/(2I_1^2)$라 하자. (3)에 의해 $u$는 [[newtonian-equation-and-energy|한 변수의 뉴턴 방정식]] $y'' = -W'(y)$의 해이고 $\tfrac{1}{2}(u')^2 + W(u) = 0$이다. $p_- < z < p_+$이고 $z \ne p$이면 $(z - p)W'(z) = -(z - p)^2k(z)/(2I_1^2) > 0$이고, $W(p) < 0$, $W(p_-) > 0$, $W(p_+) > 0$이다. $u$의 값은 $[u_1, u_2]$에 있으므로 그 항목의 (3)을 $c = 0$으로 쓸 수 있다. 곡선 $(u, u')$은 주기해이고, 그 값 전체의 집합은
$$
\begin{aligned}
\{(z, v) :\ &p_- < z < p_+, \\
&\tfrac{1}{2}v^2 + W(z) = 0\}
\end{aligned}
$$
이다. 이 집합의 점의 첫째 좌표 전체는 $(p_-, p_+)$에서 $f(z) \ge 0$인 $z$ 전체, 곧 $[u_1, u_2]$이다. 따라서 $u$는 주기함수이고 상수가 아니다. (i)과 (ii)가 함께 성립할 수는 없다.

**(6)** $\rho_0 = \sqrt{1 - u_0^2} > 0$이라 하자. 먼저 그런 운동이 있다고 하자. $a = a_0$이고 (4)에 의해 $b - a_0u_0 = I_1\rho_0^2\Pi$이다. $u' = u'' = 0$이므로 (3)에 의해 $f(u_0) = f'(u_0) = 0$이다. $f(u_0) = 0$에서 $\beta - 2I_1\kappa u_0 = I_1^2\rho_0^2\Pi^2$이고, 이것을 $f'(u_0)$의 식에 넣으면
$$
\begin{aligned}
&\tfrac{1}{2}f'(u_0) = -I_1\rho_0^2 \\
&\quad \cdot \bigl(I_1u_0\Pi^2 - a_0\Pi + \kappa\bigr)
\end{aligned}
$$
이다. 이 식을 (가)라 하자. $f'(u_0) = 0$이므로 괄호 안은 $0$이다.

거꾸로 $I_1u_0\Pi^2 - a_0\Pi + \kappa = 0$이라 하자. $\Gamma_0 = (\rho_0, 0, u_0)$은 단위벡터이므로 $R_0^Te_3 = \Gamma_0$인 $R_0 \in \operatorname{SO}(3)$이 있다([[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]]의 (3), (7)). (2)에 의해 $R(0) = R_0$이고 $M(0) = (I_1\rho_0\Pi, 0, a_0)$인 팽이의 운동 $R$가 있다. 이 운동에서 $a = a_0$이고 $b = I_1\rho_0^2\Pi + a_0u_0$이며 $\beta - 2I_1\kappa u_0 = M_1(0)^2 + M_2(0)^2 = I_1^2\rho_0^2\Pi^2$이다. 그러므로 $f(u_0) = 0$이고, (가)의 계산에 의해 $f'(u_0) = 0$이다. $u(0) = u_0$이고 $u'(0) = (\Gamma_1M_2 - \Gamma_2M_1)(0)/I_1 = 0$이다. $W'(u_0) = 0$이므로 $(u_0, 0)$은 $y'' = -W'(y)$를 옮긴 1계 방정식의 평형점이고(한 변수의 뉴턴 방정식의 (1)), 해의 유일성에 의해 $u$는 상수 $u_0$이다. (4)에 의해 $\psi' = (b - a_0u_0)/(I_1\rho_0^2) = \Pi$이다.

$u$가 상수 $u_0$이면 (4)에 의해 $\psi'$은 상수이다. 그러므로 $u_0 \ne 0$일 때 $u = u_0$, $M_3 = a_0$인 운동이 있는 것은 이차방정식 $I_1u_0\Pi^2 - a_0\Pi + \kappa = 0$의 실근이 있는 것과 같고, 이것은 판별식 $a_0^2 - 4I_1\kappa u_0$이 $0$ 이상이라는 것이다.
:::

## 예시와 반례

:::example[축을 가만히 놓은 팽이]
$\kappa > 0$이고, 처음에 팽이가 자기 축 둘레로만 돌고 축은 $u(0) = z_0$($|z_0| < 1$)으로 기울어 멈추어 있다고 합시다. $M(0) = (0, 0, a)$이고 $a \ne 0$이라 하면 $b = az_0$, $\beta = 2I_1\kappa z_0$이고
$$
\begin{aligned}
f(z) = (z_0 - z)\bigl(&2I_1\kappa(1 - z^2) \\
&- a^2(z_0 - z)\bigr)
\end{aligned}
$$
입니다. $|a| \ne |b|$이고, $z$가 $z_0$보다 조금 작으면 $f(z) > 0$이며 $f'(z_0) = -2I_1\kappa(1 - z_0^2) \ne 0$이므로 $u$는 상수가 아닙니다. (5)에 의해 축은 $z_0$에서 내려가 $u_1$에 이르렀다가 다시 $z_0$까지 올라오기를 되풀이합니다. $\psi' = a(z_0 - u)/\bigl(I_1(1 - u^2)\bigr)$이므로 $a > 0$이면 세차는 뒤로 물러나지 않고, 축이 가장 높이 올라온 순간에만 멈춥니다.
:::

:::example[수평으로 누운 축의 정상 세차]
$u_0 = 0$이면 (6)의 조건은 $a_0\Pi = \kappa$입니다. $\kappa > 0$이고 $a_0 \ne 0$이면 축은 수평을 유지하며 각속도 $\kappa/a_0$으로 돕니다. $a_0$이 클수록 세차가 느립니다. $a_0 = 0$이면 $\kappa \ne 0$일 때 그런 운동이 없습니다. 돌지 않는 팽이는 축을 수평으로 유지하지 못합니다.
:::

:::counterexample[축이 수직을 지나는 운동]
$\kappa > 0$이고 $R(t) = \operatorname{Rot}(e_1, \vartheta(t))$라 합시다. $\Omega = \vartheta'e_1$, $\Gamma = (0, \sin\vartheta, \cos\vartheta)$이므로 팽이의 방정식은 $I_1\vartheta'' = \kappa\sin\vartheta$ 하나가 됩니다. $a = b = 0$이어서 $|a| = |b|$입니다. $\vartheta(0) = 0$이고 $\vartheta'(0) > 0$이면 $I_1(\vartheta')^2 \ge I_1\vartheta'(0)^2$이므로 $\vartheta$는 계속 커지고, 축은 바로 위와 바로 아래를 번갈아 지납니다. $u = \cos\vartheta$는 $1$과 $-1$을 모두 값으로 갖습니다. (5)의 가정 $|a| \ne |b|$를 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\kappa > 0$이고 $u_0 < 0$이면 정상 세차에 필요한 $a_0$의 크기에 제한이 있는가?]
없습니다. $4I_1\kappa u_0 < 0 \le a_0^2$이므로 (6)의 조건이 언제나 성립합니다. 질량중심이 고정점보다 아래에 있는 경우이고, $a_0 = 0$이어도 $\Pi^2 = -\kappa/(I_1u_0)$인 세차가 있습니다. 실에 매단 추가 수평면에서 원을 그리는 운동과 같은 모양입니다.
:::

:::check[$\kappa = 0$이면 (6)은 무엇을 말하는가?]
조건은 $\Pi(I_1u_0\Pi - a_0) = 0$입니다. $\Pi = 0$이면 축이 멈추어 있고, $u_0 \ne 0$일 때 다른 하나는 $\Pi = a_0/(I_1u_0)$입니다. 돌림힘이 없는 대칭 팽이가 수직 방향의 각운동량 둘레로 세차하는 경우입니다. $\langle \Lambda, A \rangle = \lVert \Lambda \rVert u_0 = a_0$이므로 이 값은 $\lVert \Lambda \rVert/I_1$과 같습니다($\Lambda$가 위쪽을 향할 때).
:::
