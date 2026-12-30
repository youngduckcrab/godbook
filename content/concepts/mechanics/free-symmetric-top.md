---
title: 자유로운 대칭 팽이
title_en: The Free Symmetric Top
aliases: [자유 대칭 팽이, 돌림힘이 없는 팽이, 자유 세차, 공 팽이, free symmetric top, free precession, spherical top]
kind: theorem
field: mechanics
msc: ["70E15"]
level: undergrad
summary: 두 주관성모멘트가 같은 물체가 돌림힘 없이 도는 운동을 끝까지 푼다. 회전은 각운동량을 축으로 하는 일정한 회전과 대칭축을 축으로 하는 일정한 회전의 곱이고, 대칭축은 각운동량 둘레를 일정한 각도와 빠르기로 돈다. 물체가 언제 처음 방향으로 돌아오는지도 정한다.
requires: [standard-inner-product, norm-in-inner-product-space, cross-product, standard-basis, rotation-about-an-axis, matrix-exponential, euler-rigid-body-equations, angular-velocity, linear-independence, linear-system-existence-and-uniqueness]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "7.3.1 소절 Free Spherical Top, pp.133–134; 7.3.2 소절 Free Symmetric Top, 식 (7.34)–(7.42)와 Example 7.7, pp.134–136; 연습문제 7.5, p.139"
    checked: original
    note: "(1)은 식 (7.34)–(7.37), (3)은 식 (7.38)–(7.41), (4)는 7.3.1 소절에 해당한다. 출처는 각속도를 세차와 자전의 두 몫으로 나누는 데서 멈추고, (2)는 그 나눔을 회전행렬 자체의 식으로 적은 것이다. 예시 '납작한 물체의 흔들림'은 출처의 Example 7.7 과 같은 관성모멘트의 비를 질점 네 개로 만든 것이다. 확인 질문 '대칭축과 각속도 사이의 각과 대칭축과 각운동량 사이의 각은 어떤 관계인가?'는 연습문제 7.5 와 같은 물음이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 두 주관성모멘트가 같은 경우와 질점이 하나인 경우에 거짓이던 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{R}^3$에 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. $\times$는 [[cross-product|외적]], $e_1$, $e_2$, $e_3$은 [[standard-basis|표준기저]]이고, $K_a$와 $\operatorname{Rot}(u, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 것, $\exp$는 [[matrix-exponential|행렬 지수]]이다. $\operatorname{Rot}(u, \theta) = I_3$인 것은 정확히 $\theta \in 2\pi\mathbb{Z}$일 때이다.

**대칭 팽이.** $I_1$, $I_3$은 양수이고 관성행렬은
$$
\mathsf{I} = \operatorname{diag}(I_1, I_1, I_3)
$$
이다. 이런 물체를 $e_3$을 **대칭축**으로 하는 **대칭 팽이**(symmetric top)라 한다. $I_1 = I_3$이어도 된다. $R : \mathbb{R} \to M_{3 \times 3}$은 [[euler-rigid-body-equations|강체의 오일러 방정식]]의 (3)의 자유 회전이다. 곧 $R$는 두 번 미분가능한 회전이고 각운동량 $\Lambda = R\,\mathsf{I}\,\Omega$가 상수이다. $w$와 $\Omega$는 $R$의 [[angular-velocity|각속도]]와 몸에서 본 각속도이고, $\Omega = (\Omega_1, \Omega_2, \Omega_3)$이다. $A(t) = R(t)e_3$은 바닥에서 본 대칭축의 방향이다. 다음이 성립한다.

1. (몸에서 본 각속도) $\Omega_3$은 상수이고
   $$
   \nu = \frac{I_3 - I_1}{I_1}\Omega_3
   $$
   이라 하면 모든 $t$에서 $\Omega(t) = \operatorname{Rot}(e_3, \nu t)\,\Omega(0)$이다. 특히 $\lVert \Omega \rVert$는 상수이다.
2. (회전의 식) 모든 $t$에서
   $$
   \begin{aligned}
   R(t) &= \exp\Bigl(\frac{t}{I_1}K_\Lambda\Bigr)R(0) \\
   &\quad \cdot \operatorname{Rot}(e_3, -\nu t)
   \end{aligned}
   $$
   이다. $\Lambda \ne 0$이면 $\hat{\Lambda} = \Lambda/\lVert \Lambda \rVert$에 대하여 $\exp\bigl(\frac{t}{I_1}K_\Lambda\bigr) = \operatorname{Rot}\bigl(\hat{\Lambda}, \frac{\lVert \Lambda \rVert}{I_1}t\bigr)$이고, $\Lambda = 0$이면 $R$는 상수이다.
3. (대칭축의 움직임) 모든 $t$에서
   $$
   \begin{aligned}
   w &= \frac{1}{I_1}\Lambda - \nu A, \\
   A' &= \frac{1}{I_1}\Lambda \times A, \\
   A(t) &= \exp\Bigl(\frac{t}{I_1}K_\Lambda\Bigr)A(0)
   \end{aligned}
   $$
   이고 $\langle \Lambda, A \rangle = I_3\Omega_3$은 상수이다. $\Lambda \ne 0$이면 $A$는 $\hat{\Lambda}$를 축으로 각속도의 크기 $\lVert \Lambda \rVert/I_1$로 돌고, $\Lambda$와 이루는 각은 변하지 않는다($A$가 $\Lambda$의 실수배이면 $A$는 상수이다). 이 움직임을 **세차**(precession)라 한다.
4. (공 팽이) $I_1 = I_3$이면 $\nu = 0$이고 $w = \Lambda/I_1$은 상수이며 $R(t) = \exp(tK_w)R(0)$이다.
5. (처음 방향으로 돌아오기) $\Lambda$와 $A(0)$이 [[linear-independence|일차독립]]이고 $T$가 실수라 하자. $R(T) = R(0)$인 것은 정확히
   $$
   \begin{gathered}
   \frac{\lVert \Lambda \rVert}{I_1}T \in 2\pi\mathbb{Z}, \\
   \nu T \in 2\pi\mathbb{Z}
   \end{gathered}
   $$
   일 때이고, 이때 모든 $t$에서 $R(t + T) = R(t)$이다. 따라서 이런 양수 $T$가 있는 것은 정확히 $\nu I_1/\lVert \Lambda \rVert$가 유리수일 때이다.
:::

:::english
Let $I_1, I_3 > 0$ and let the inertia matrix be $\mathsf{I} = \operatorname{diag}(I_1, I_1, I_3)$; such a body is called a **symmetric top** with **axis of symmetry** $e_3$. The case $I_1 = I_3$ is allowed. Let $R : \mathbb{R} \to M_{3 \times 3}$ be a free rotation, that is, a twice differentiable rotation whose angular momentum $\Lambda = R\,\mathsf{I}\,\Omega$ is constant; let $w$ be its angular velocity, $\Omega$ the angular velocity seen from the body, and $A(t) = R(t)e_3$ the direction of the axis of symmetry in space. (1) $\Omega_3$ is constant, and with $\nu = \frac{I_3 - I_1}{I_1}\Omega_3$ one has $\Omega(t) = \operatorname{Rot}(e_3, \nu t)\,\Omega(0)$ for all $t$. In particular $\lVert \Omega\rVert$ is constant. (2) For all $t$, $R(t) = \exp\bigl(\frac{t}{I_1}K_\Lambda\bigr)R(0)\operatorname{Rot}(e_3, -\nu t)$. If $\Lambda \ne 0$ and $\hat{\Lambda} = \Lambda/\lVert \Lambda\rVert$, then $\exp\bigl(\frac{t}{I_1}K_\Lambda\bigr) = \operatorname{Rot}\bigl(\hat{\Lambda}, \frac{\lVert \Lambda\rVert}{I_1}t\bigr)$; if $\Lambda = 0$, then $R$ is constant. (3) For all $t$, $w = \frac{1}{I_1}\Lambda - \nu A$, $A' = \frac{1}{I_1}\Lambda \times A$, $A(t) = \exp\bigl(\frac{t}{I_1}K_\Lambda\bigr)A(0)$, and $\langle \Lambda, A\rangle = I_3\Omega_3$ is constant. If $\Lambda \ne 0$, then $A$ rotates about the axis $\hat{\Lambda}$ with angular speed $\lVert \Lambda\rVert/I_1$, and its angle with $\Lambda$ does not change (if $A$ is a real multiple of $\Lambda$, then $A$ is constant). This movement is called **precession**. (4) If $I_1 = I_3$, then $\nu = 0$, $w = \Lambda/I_1$ is constant and $R(t) = \exp(tK_w)R(0)$. (5) Suppose that $\Lambda$ and $A(0)$ are linearly independent and let $T$ be real. Then $R(T) = R(0)$ if and only if $\frac{\lVert \Lambda\rVert}{I_1}T \in 2\pi\mathbb{Z}$ and $\nu T \in 2\pi\mathbb{Z}$, and in this case $R(t + T) = R(t)$ for all $t$. Hence a positive $T$ of this kind exists if and only if $\nu I_1/\lVert \Lambda\rVert$ is rational.
:::

## 직관

던진 접시는 돌면서 흔들립니다. 두 가지 회전이 겹쳐 있기 때문입니다. 접시의 대칭축은 움직이지 않는 화살표 $\Lambda$ 둘레를 원뿔을 그리며 돌고, 그 사이에 접시는 자기 대칭축 둘레로도 돕니다. (2)는 이 두 회전이 모두 일정한 빠르기이고, 물체의 방향은 정확히 둘의 곱이라고 말합니다.

식 (3)의 $w = \frac{1}{I_1}\Lambda - \nu A$가 이 나눔입니다. 첫째 항은 바닥에 고정된 벡터이고 둘째 항은 대칭축과 함께 움직이는 벡터입니다. 대칭축 방향의 회전은 대칭축을 움직이지 않으므로 $A' = w \times A$에는 첫째 항만 남습니다.

물체에 올라탄 사람에게는 대칭축이 멈추어 있고, 각속도 $\Omega$가 대칭축 둘레로 각속도 $\nu$로 돕니다. $I_3 > I_1$인 납작한 물체에서는 $\nu$와 $\Omega_3$의 부호가 같고, $I_3 < I_1$인 길쭉한 물체에서는 반대입니다($\Omega_3 \ne 0$일 때). $I_1 = I_3$이면 $\nu = 0$이고 각속도는 어디에서 보아도 변하지 않습니다.

## 증명

:::idea
오일러 방정식에서 (1)을 얻고, (2)의 오른쪽의 몸에서 본 각속도가 $\Omega$와 같다는 것을 계산한다. 몸에서 본 각속도와 한 시각의 값이 같은 두 회전은 같다.
:::

:::hint
$\exp(\frac{t}{I_1}K_\Lambda)$는 $\Lambda$를 움직이지 않고, $\operatorname{Rot}(e_3, \theta)$는 $\mathsf{I}$와 교환한다.
:::

:::proof
"회전 (n)", "각속도 (n)"은 [[rotation-about-an-axis|축과 각으로 정한 회전]], [[angular-velocity|각속도]]의 번호이다.

**(1)** $e_1, e_2, e_3$은 양의 방향의 주축이므로 강체의 오일러 방정식의 (1)의 (ii)를 $N = 0$, $I_2 = I_1$로 쓰면 $I_3\Omega_3' = 0$이고
$$
\begin{aligned}
\Omega_1' &= \frac{I_1 - I_3}{I_1}\Omega_3\Omega_2 = -\nu\Omega_2, \\
\Omega_2' &= \frac{I_3 - I_1}{I_1}\Omega_3\Omega_1 = \nu\Omega_1
\end{aligned}
$$
이다. $\Omega_3$과 $\nu$는 상수이고, 이 식은 $\Omega' = \nu e_3 \times \Omega = K_{\nu e_3}\Omega$라는 말이다. 각속도 (5)의 (i)에 의해 $Q(t) = \operatorname{Rot}(e_3, \nu t)$는 각속도가 $\nu e_3$인 미분가능한 회전이고 $Q(0) = I_3$이므로, 각속도 (2)의 (i)에 의해 $Q(t)\Omega(0)$도 같은 방정식의 해이고 $0$에서의 값이 $\Omega(0)$이다. [[linear-system-existence-and-uniqueness|선형 연립 방정식의 해의 유일성]]에 의해 $\Omega(t) = Q(t)\Omega(0)$이다. $Q(t)$가 직교행렬이므로 노름이 변하지 않는다.

**(2)** $P(t) = \exp\bigl(\frac{t}{I_1}K_\Lambda\bigr)$라 하자. $\frac{1}{I_1}K_\Lambda = K_{\Lambda/I_1}$이므로 각속도 (4)와 (5)의 (ii)에 의해 $P$는 각속도가 상수 $\Lambda/I_1$인 미분가능한 회전이고 $P(0) = I_3$이며, $\Lambda \ne 0$이면 $P(t) = \operatorname{Rot}(\hat{\Lambda}, \lVert \Lambda \rVert t/I_1)$이다. 회전 (2)에 의해 $P(t)\Lambda = \Lambda$이고, $\Lambda = 0$이어도 그렇다. $\tilde{R}(t) = P(t)R(0)Q(t)^T$라 하자. $Q(t)^T = \operatorname{Rot}(e_3, -\nu t)$이므로 이것이 (2)의 오른쪽이다.

각속도 (5)의 (i)에 의해 $Q^T$의 각속도와 몸에서 본 각속도는 모두 $-\nu e_3$이다. 상수 $R(0)$의 각속도는 $0$이므로 각속도 (3)을 두 번 쓰면, $P\,R(0)$의 몸에서 본 각속도는 $R(0)^TP^T\Lambda/I_1 = R(0)^T\Lambda/I_1$이고 $\tilde{R}$의 몸에서 본 각속도는
$$
\begin{aligned}
\tilde{\Omega}(t) &= \frac{1}{I_1}Q(t)R(0)^T\Lambda - \nu e_3 \\
&= \frac{1}{I_1}Q(t)\,\mathsf{I}\,\Omega(0) - \nu e_3
\end{aligned}
$$
이다. $\mathsf{I}v = I_1v + (I_3 - I_1)\langle v, e_3 \rangle e_3$이고 $Q(t)e_3 = e_3$, $\langle Q(t)v, e_3 \rangle = \langle v, e_3 \rangle$이므로 $Q(t)\,\mathsf{I} = \mathsf{I}\,Q(t)$이다. 따라서 (1)에 의해
$$
\begin{aligned}
\tilde{\Omega}(t) &= \frac{1}{I_1}\mathsf{I}\,\Omega(t) - \nu e_3 \\
&= \Omega(t) + \frac{I_3 - I_1}{I_1}\Omega_3e_3 - \nu e_3 \\
&= \Omega(t)
\end{aligned}
$$
이다. $\tilde{R}(0) = R(0)$이므로 각속도 (4)에 의해 $\tilde{R} = R$이다. $\Lambda = 0$이면 $\Omega = 0$이고 $R' = RK_\Omega = O$이다.

**(3)** (2)의 마지막 계산에 의해 $\Omega = \frac{1}{I_1}\mathsf{I}\,\Omega - \nu e_3$이다. $R$를 곱하면 $R\,\mathsf{I}\,\Omega = \Lambda$이므로 $w = \frac{1}{I_1}\Lambda - \nu A$이다. 각속도 (2)의 (i)에 의해 $A' = w \times A = \frac{1}{I_1}\Lambda \times A$이고, $Q(t)^Te_3 = e_3$이므로 (2)에서 $A(t) = P(t)R(0)e_3 = P(t)A(0)$이다. $\langle \Lambda, A \rangle = \langle R\,\mathsf{I}\,\Omega, Re_3 \rangle = \langle \mathsf{I}\,\Omega, e_3 \rangle = I_3\Omega_3$이다. $\lVert \Lambda \rVert$와 $\lVert A \rVert = 1$도 상수이므로 각이 변하지 않는다.

**(4)** $\nu = 0$이므로 (2)와 (3)의 식에서 곧바로 나온다.

**(5)** $\alpha = \lVert \Lambda \rVert T/I_1$, $\beta = \nu T$라 하자. (2)에 의해 $R(T) = R(0)$은
$$
\begin{aligned}
\operatorname{Rot}(\hat{\Lambda}, \alpha) &= R(0)\operatorname{Rot}(e_3, \beta)R(0)^T \\
&= \operatorname{Rot}(A(0), \beta)
\end{aligned}
$$
와 같다(회전 (6)). $\alpha$, $\beta \in 2\pi\mathbb{Z}$이면 두 쪽이 모두 $I_3$이다. 거꾸로 두 쪽이 같은 행렬 $B$이면 $B\hat{\Lambda} = \hat{\Lambda}$이고 $BA(0) = A(0)$이다. $B$는 행렬식이 $1$인 직교행렬이므로 $B(\hat{\Lambda} \times A(0)) = B\hat{\Lambda} \times BA(0) = \hat{\Lambda} \times A(0)$이다. $\hat{\Lambda}$, $A(0)$, $\hat{\Lambda} \times A(0)$은 $\mathbb{R}^3$의 기저이므로([[cross-product|외적]]의 (5)) $B = I_3$이고, 회전 (5)의 (iii)에 의해 $\alpha$, $\beta \in 2\pi\mathbb{Z}$이다.

이때 $P(t + T) = P(t)P(T) = P(t)$이고 $Q(t + T) = Q(t)$이므로 $R(t + T) = R(t)$이다. $\lambda = \lVert \Lambda \rVert/I_1 > 0$이라 하자. $\lambda T = 2\pi j$, $\nu T = 2\pi k$인 양수 $T$와 정수 $j$, $k$가 있으면 $j \ge 1$이고 $\nu/\lambda = k/j$는 유리수이다. 거꾸로 $\nu/\lambda = k/j$이고 $j$가 자연수, $k$가 정수이면 $T = 2\pi j/\lambda$가 두 조건을 만족한다.
:::

## 예시와 반례

:::example[납작한 물체의 흔들림]
질량이 $1$인 질점을 $e_1$, $-e_1$, $e_2$, $-e_2$에 놓으면 $\mathsf{I} = \operatorname{diag}(2, 2, 4)$이고 $\nu = \Omega_3$입니다. $\Omega(0) = (p, 0, q)$이면 $\lVert \Lambda \rVert/I_1 = \sqrt{p^2 + 4q^2}$입니다. $q > 0$이고 $p$가 $q$에 견주어 작으면 대칭축이 흔들리는 빠르기는 $2q$에 가깝습니다. 자기 축 둘레로 도는 빠르기 $q$의 두 배쯤입니다. $p = \sqrt{5}$, $q = 1$이면 $\sqrt{p^2 + 4q^2} = 3$이고 $\nu = 1$이므로 (5)에 의해 물체는 시간 $2\pi$마다 처음 방향으로 돌아옵니다.
:::

:::example[처음 방향으로 돌아오지 않는 운동]
같은 물체에서 $p = 2$, $q = 1$이면 $\lVert \Lambda \rVert/I_1 = \sqrt{8} = 2\sqrt{2}$이고 $\nu = 1$입니다. $\Lambda$와 $A(0)$은 일차독립이고 $1/(2\sqrt{2}) = \sqrt{2}/4$는 유리수가 아니므로, $\Omega$는 주기가 $2\pi$인데도 물체의 방향은 되풀이되지 않습니다.
:::

:::counterexample[두 주관성모멘트가 다를 때]
$\mathsf{I} = \operatorname{diag}(1, 2, 3)$이고 어느 시각에 $\Omega = (1, 1, 0)$이면 $3\Omega_3' = (1 - 2) \cdot 1 \cdot 1 = -1$입니다. $\Omega_3$이 상수가 아니므로 (1)이 성립하지 않습니다.
:::

## 확인 질문

:::check[대칭축과 각속도 사이의 각과 대칭축과 각운동량 사이의 각은 어떤 관계인가?]
$\Omega_3 > 0$이라 하고 몸에서 본 벡터로 재면 됩니다. $h = \sqrt{\Omega_1^2 + \Omega_2^2}$이라 하면 $e_3$과 $\Omega$ 사이의 각 $\alpha$는 $\tan\alpha = h/\Omega_3$이고, $e_3$과 $\mathsf{I}\,\Omega$ 사이의 각 $\theta$는 $\tan\theta = I_1h/(I_3\Omega_3)$입니다. 따라서 $\tan\alpha = \frac{I_3}{I_1}\tan\theta$입니다. $h > 0$일 때 납작한 물체($I_3 > I_1$)에서는 각속도가 각운동량보다 대칭축에서 더 멀리 기울어 있습니다.
:::

:::check[대칭축이 바닥에서 보아 움직이지 않는 자유 회전은 어떤 것인가?]
$A' = \frac{1}{I_1}\Lambda \times A = 0$이어야 하므로 $\Lambda$와 $A$가 일차종속일 때입니다. $\Lambda = 0$이어서 멈추어 있거나, $\Lambda$가 $A$의 $0$이 아닌 실수배여서 대칭축 둘레로만 도는 경우입니다.
:::
