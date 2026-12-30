---
title: 퍼텐셜 에너지의 이계도함수와 불안정한 평형 자리
title_en: Unstable Equilibrium Positions and the Hessian of the Potential Energy
aliases: [평형 자리의 불안정 판정, 평형 자리에서의 선형화, 퍼텐셜 에너지의 안장점, 진자의 맨 위, instability of an equilibrium position, linearization at an equilibrium position]
kind: theorem
field: mechanics
msc: ["70K20", "70H14", "34D20"]
level: undergrad
summary: 평형 자리에서 자연 라그랑지언의 방정식을 선형화하면 질량 행렬과 퍼텐셜 에너지의 헤세 행렬만 남는다. 헤세 행렬이 음수인 방향을 하나라도 가지면, 질량 행렬이 자리에 따라 어떻게 달라지든 평형 자리는 불안정하다. 따라서 헤세 행렬의 행렬식이 0이 아니면 안정한지는 헤세 행렬이 양의 정부호인지로 정해진다. 행렬식이 0이면 헤세 행렬만으로는 정해지지 않을 수 있다.
requires: [natural-lagrangian, lagrange-dirichlet-stability, hessian-matrix, simultaneous-diagonalization-of-two-quadratic-forms, jacobian-matrix, linearization-at-an-equilibrium, complex-roots-of-characteristic-polynomial, local-parametrization-of-a-manifold, constrained-motion, one-sided-inverse-of-square-matrix, block-triangular-determinant, determinant-of-product, complex-factor-theorem, instability-by-linearization, constrained-motion-in-local-coordinates, continuous-image-of-compact, heine-borel-in-rn, intermediate-value-theorem, equilibrium-and-stability]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "4.2절, 식 (4.11)–(4.14) (pp.76–77); 4.3절, 식 (4.22)–(4.24) (pp.80–81); 3.1.3 소절의 진자의 위상 그림 설명 (p.64)"
    checked: original
    note: "출처는 퍼텐셜 에너지의 최소에서 방정식을 일차까지 전개해 선형 방정식 (4.13)을 얻고, 자유도가 여럿이면 라그랑지언을 이차까지 전개해 (4.23), (4.24)의 두 행렬을 얻는다. 맨 위에 있는 진자가 불안정하다는 것은 위상 그림으로 설명한다(p.64). 이 항목은 최소가 아닌 평형 자리에서도 같은 선형화를 계산하고, 상미분방정식의 선형화에 의한 불안정 판정을 써서 증명한다."
  - ref: trench-differential-equations-bvp
    loc: "4.4절 Autonomous Second Order Equations, Stability and Instability Conditions 소절, 식 (4.4.20), (4.4.21), book/chapters/04/4.4.tex:385–410; Exercise 4.4.24, 4.4.tex:780–794"
    checked: original
    note: "변수가 하나일 때 평형 자리의 한쪽 가까이에서 힘이 늘 평형 자리에서 멀어지는 쪽이면 불안정임을 보이는 문제이다. (5)의 뒤의 두 퍼텐셜이 이 조건을 만족한다. 출처의 예는 맨 위에 있는 진자이고, 예시 '진자의 맨 위와 맨 아래'와 같은 대상이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산과 수치 적분)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathcal{L}$은 $\mathbb{R}^n$의 열린집합 $U$에서 정의되고 질량 행렬이 $\mathsf{G}$, 퍼텐셜 에너지가 $W$인 [[natural-lagrangian|자연 라그랑지언]]이고, $x' = f(x)$는 그 항목의 (4)의 1계 방정식이다. $q^* \in U$는 $\operatorname{grad} W(q^*) = 0$인 점, 곧 [[lagrange-dirichlet-stability|평형 자리]]이고, 그 안정과 불안정도 그 항목의 것이다. [[hessian-matrix|헤세 행렬]] $K = \operatorname{Hess} W(q^*)$와 $\mathsf{M} = \mathsf{G}(q^*)$는 대칭행렬이고 $\mathsf{M}$은 양의 정부호이다. $\lambda_1 \le \cdots \le \lambda_n$은 $K$의 $\mathsf{M}$에 대한 [[simultaneous-diagonalization-of-two-quadratic-forms|비의 고윳값]]이다.

다음이 성립한다.

1. (선형화) $f$의 $q^* \frown 0$에서의 [[jacobian-matrix|야코비 행렬]]은 $n \times n$ 블록으로 쓴
   $$
   A = \begin{pmatrix} O & I_n \\ -\mathsf{M}^{-1}K & O \end{pmatrix}
   $$
   이다. 곡선 $y$, $w : I \to \mathbb{R}^n$에 대하여 $z = y \frown w$가 [[linearization-at-an-equilibrium|선형화]] $z' = Az$의 해인 것은 정확히, $w = y'$이고 $y$가 뉴턴 방정식 $\mathsf{M}y'' = -Ky$의 해일 때이다. 이 방정식을 평형 자리 $q^*$에서의 **선형화 방정식**이라 한다.
2. (특성다항식) 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\det(A - xI_{2n}) \\
   &\quad = (x^2 + \lambda_1) \cdots (x^2 + \lambda_n)
   \end{aligned}
   $$
   이다. $A$의 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]은 어떤 $k$에 대하여 $c^2 = -\lambda_k$인 복소수 $c$ 전체이다. 따라서 실수부가 양수인 근이 있는 것은 정확히 $\lambda_1 < 0$일 때이고, $\lambda_1 \ge 0$이면 모든 근의 실수부는 $0$이다.
3. (불안정) $\langle Kh, h \rangle < 0$인 $h \in \mathbb{R}^n$이 있으면, 곧 $\lambda_1 < 0$이면, $q^*$는 불안정이다.
4. (판정) $q^*$가 안정이면 $K$는 양의 준정부호이다. $\det K \ne 0$이면, $q^*$가 안정인 것은 정확히 $K$가 양의 정부호일 때이다.
5. (정해지지 않는 경우) $n = 1$, $U = \mathbb{R}$, $\mathsf{G} = I_1$, $q^* = 0$이면 $W(x) = x^4$, $W(x) = x^3$, $W(x) = -x^4$은 모두 $K = O$를 준다. $0$은 첫째 경우에 안정이고 나머지 두 경우에 불안정이다.
6. (매인 운동) $M \subseteq \mathbb{R}^N$이 $m$차원 매끄러운 다양체($m \ge 1$), $O$가 $M \subseteq O$인 열린집합, $W_0 : O \to \mathbb{R}$가 두 번 연속미분가능한 함수이고, $\varphi : \Omega \to \mathbb{R}^N$이 $M$의 [[local-parametrization-of-a-manifold|국소 매개화]], $u_0 \in \Omega$, $a = \varphi(u_0)$이라 하자. 매인 운동은 질량 행렬이 $\mathsf{M}_0$, 힘이 $-\operatorname{grad} W_0$인 $M$에 [[constrained-motion|매인 운동]]을 뜻한다. $\operatorname{grad}(W_0 \circ \varphi)(u_0) = 0$이고 $\langle \operatorname{Hess}(W_0 \circ \varphi)(u_0)h, h \rangle < 0$인 $h \in \mathbb{R}^m$이 있으면, 양수 $\varepsilon$이 있어 모든 양수 $\delta$에 대하여 다음을 만족하는 매인 운동 $y : [0, T] \to \mathbb{R}^N$($T > 0$)이 있다.
   $$
   \begin{aligned}
   \lVert (y(0) - a) \frown y'(0) \rVert &< \delta, \\
   \lVert (y(T) - a) \frown y'(T) \rVert &\ge \varepsilon
   \end{aligned}
   $$
:::

:::english
Let $\mathcal{L}$ be a natural Lagrangian on an open set $U \subseteq \mathbb{R}^n$ with mass matrix $\mathsf{G}$ and potential energy $W$, and let $x' = f(x)$ be its first-order equation. Let $q^* \in U$ satisfy $\operatorname{grad} W(q^*) = 0$, that is, let $q^*$ be an equilibrium position, with stability and instability as defined for equilibrium positions. The matrices $K = \operatorname{Hess} W(q^*)$ and $\mathsf{M} = \mathsf{G}(q^*)$ are symmetric and $\mathsf{M}$ is positive definite. Let $\lambda_1 \le \cdots \le \lambda_n$ be the ratio eigenvalues of $K$ with respect to $\mathsf{M}$.

The following hold.

1. (Linearization) The Jacobian matrix of $f$ at $q^* \frown 0$ is, in $n \times n$ blocks, $A = \begin{pmatrix} O & I_n \\ -\mathsf{M}^{-1}K & O \end{pmatrix}$. For curves $y, w : I \to \mathbb{R}^n$, the curve $z = y \frown w$ is a solution of the linearization $z' = Az$ if and only if $w = y'$ and $y$ is a solution of Newton's equation $\mathsf{M}y'' = -Ky$. This equation is called the linearized equation at the equilibrium position $q^*$.
2. (Characteristic polynomial) For all real $x$, $\det(A - xI_{2n}) = (x^2 + \lambda_1) \cdots (x^2 + \lambda_n)$. The complex roots of the characteristic polynomial of $A$ are exactly the complex numbers $c$ with $c^2 = -\lambda_k$ for some $k$. Hence a root with positive real part exists if and only if $\lambda_1 < 0$, and if $\lambda_1 \ge 0$ all roots have real part $0$.
3. (Instability) If $\langle Kh, h \rangle < 0$ for some $h \in \mathbb{R}^n$, that is, if $\lambda_1 < 0$, then $q^*$ is unstable.
4. (Criterion) If $q^*$ is stable, then $K$ is positive semidefinite. If $\det K \ne 0$, then $q^*$ is stable if and only if $K$ is positive definite.
5. (Undecided case) Let $n = 1$, $U = \mathbb{R}$, $\mathsf{G} = I_1$, $q^* = 0$. Each of $W(x) = x^4$, $W(x) = x^3$, $W(x) = -x^4$ gives $K = O$. The position $0$ is stable in the first case and unstable in the other two.
6. (Constrained motion) Let $M \subseteq \mathbb{R}^N$ be an $m$-dimensional smooth manifold ($m \ge 1$), $O \supseteq M$ open, $W_0 : O \to \mathbb{R}$ twice continuously differentiable, $\varphi : \Omega \to \mathbb{R}^N$ a local parametrization of $M$, $u_0 \in \Omega$ and $a = \varphi(u_0)$. Consider motions constrained to $M$ with mass matrix $\mathsf{M}_0$ and force $-\operatorname{grad} W_0$. If $\operatorname{grad}(W_0 \circ \varphi)(u_0) = 0$ and $\langle \operatorname{Hess}(W_0 \circ \varphi)(u_0)h, h \rangle < 0$ for some $h \in \mathbb{R}^m$, then there is $\varepsilon > 0$ such that for every $\delta > 0$ there is a constrained motion $y : [0, T] \to \mathbb{R}^N$ ($T > 0$) with $\lVert (y(0) - a) \frown y'(0) \rVert < \delta$ and $\lVert (y(T) - a) \frown y'(T) \rVert \ge \varepsilon$.
:::

## 직관

연필을 뾰족한 끝으로 세우면 이론상으로는 가만히 서 있을 수 있지만 조금만 기울어도 넘어집니다. 맨 위에서는 퍼텐셜 에너지가 극대이기 때문입니다. 그런데 퍼텐셜 에너지가 모든 방향으로 낮아져야만 넘어지는 것은 아닙니다. 안장처럼 한 방향으로만 낮아져도 그 방향으로 미끄러집니다. (3)은 그런 방향이 하나만 있어도 불안정하다고 말합니다.

증명은 방정식을 평형 자리 둘레에서 선형으로 바꾸는 것에서 시작합니다. 자연 라그랑지언의 방정식에는 $q_j'q_k'$이 든 항이 있어서 복잡해 보입니다. 그러나 평형점에서는 속도가 $0$이므로 속도의 이차식은 일차까지의 어림에 들어오지 않습니다. 또 $\mathsf{G}(q)$가 자리에 따라 달라지는 효과는 힘 $\operatorname{grad} W$와 곱해진 채로만 나타나는데, 평형 자리에서 힘이 $0$이므로 이것도 일차까지의 어림에서 사라집니다. 그래서 남는 것은 $\mathsf{G}$의 한 점에서의 값 $\mathsf{M}$과 헤세 행렬 $K$뿐입니다.

(3)과 (4)의 판정에는 $\mathsf{M}$이 들어오지 않습니다. 비의 고윳값의 부호는 $K$가 정하기 때문입니다. $\mathsf{M}$은 선형화 방정식에서 얼마나 빨리 멀어지는지, 곧 $\exp(\kappa t)$의 $\kappa = \sqrt{-\lambda_1}$과, 어느 방향으로 멀어지는지를 바꿉니다.

안정한 쪽은 사정이 다릅니다. $K$가 양의 정부호이면 $A$의 특성다항식의 근은 모두 실수부가 $0$입니다. 근의 실수부가 모두 음수라는 조건이 성립하지 않으므로 선형화만 보고 안정하다고 할 수 없고, 에너지를 쓰는 [[lagrange-dirichlet-stability|라그랑주–디리클레 안정 정리]]가 필요합니다. (4)는 두 정리를 합친 것입니다.

## 증명

:::idea
$f$의 뒤쪽 성분을 $h$라 하면 $\mathsf{G}(a)h(a, b) = -\mathbf{s}(a, b)$이다. 이 식을 평형점에서 편미분하면 $h$가 $0$이므로 $\mathsf{G}$의 도함수가 든 항이 사라진다. $\lambda_1 < 0$이면 $A$는 양의 고윳값을 가지므로 선형화에 의한 불안정 판정을 쓴다.
:::

:::hint
(2)에서는 $P^T\mathsf{M}P = I_n$, $P^TKP = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$인 $P$로 두 블록의 좌표를 함께 바꾸라. $x \ne 0$이면 오른쪽에 블록 위삼각행렬을 곱해 블록 하나를 $O$로 만들 수 있다.
:::

:::hint
(6)에서는 국소 좌표의 상태를 $M$의 상태로 옮기는 사상이 위상동형사상임을 쓰라. $u_0 \frown 0$을 중심으로 하는 구면의 상은 $a \frown 0$을 품지 않는 콤팩트 집합이다.
:::

:::proof
아래에서 "자연 (n)"은 [[natural-lagrangian|자연 라그랑지언과 라그랑주 방정식]]의 번호, "동시 대각화 (n)"은 [[simultaneous-diagonalization-of-two-quadratic-forms|두 이차형식의 동시 대각화]]의 번호이다.

**(1)** 자연 (4)에 의해 $f(a \frown b) = b \frown h(a, b)$이고 $h(a, b) = -\mathsf{G}(a)^{-1}\mathbf{s}(a, b)$이며 $f$는 연속미분가능하다. 처음 $n$개의 성분이 $b$이므로 야코비 행렬의 위쪽 두 블록은 $O$, $I_n$이다. 모든 $a \frown b$에서
$$
\sum_{l=1}^{n} g_{il}(a)h_l(a, b) = -\mathbf{s}_i(a, b)
$$
이다. $\mathbf{s}(q^*, 0) = \operatorname{grad} W(q^*) = 0$이므로 $h(q^*, 0) = 0$이다. 위 식을 $2n$개의 변수 가운데 하나로 편미분해 $(q^*, 0)$에서 값을 재면, $g_{il}$을 미분한 항에는 $h_l(q^*, 0) = 0$이 곱해지므로
$$
\sum_{l=1}^{n} g_{il}(q^*)\,\partial h_l = -\partial\mathbf{s}_i
$$
가 남는다. $\mathbf{s}_i(a, b)$는 $a$의 연속미분가능한 함수에 $b_jb_k$를 곱한 것들의 합에 $\partial_iW(a)$를 더한 것이다. $b_jb_k$가 든 항은 $a$의 성분으로 미분해도 $b = 0$에서 $0$이고, $b$의 성분으로 미분하면 $b$의 성분 하나가 남으므로 역시 $b = 0$에서 $0$이다. 따라서 $\partial\mathbf{s}_i$는 $a_j$에 대해서는 $\partial_j\partial_iW(q^*)$, $b_j$에 대해서는 $0$이다. 곧 야코비 행렬의 아래쪽 두 블록을 $H_1$, $H_2$라 하면 $\mathsf{M}H_1 = -K$, $\mathsf{M}H_2 = O$이고 $H_1 = -\mathsf{M}^{-1}K$, $H_2 = O$이다.

$z = y \frown w$가 $z' = Az$의 해라는 것은 $y' = w$이고 $w' = -\mathsf{M}^{-1}Ky$라는 것이고, 이것은 $w = y'$이고 $\mathsf{M}y'' = -Ky$라는 것과 같다.

**(2)** $P$를 동시 대각화 (1)의 행렬, $\Lambda = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이라 하자. $(P^T\mathsf{M})P = I_n$에서 [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (1)에 의해 $P^{-1} = P^T\mathsf{M}$이므로 $P^{-1}\mathsf{M}^{-1}KP = P^TKP = \Lambda$이다. $Q = \begin{pmatrix} P & O \\ O & P \end{pmatrix}$라 하면 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (1)에 의해
$$
Q^{-1}AQ = \begin{pmatrix} O & I_n \\ -\Lambda & O \end{pmatrix}
$$
이다. 이 행렬을 $A_1$이라 하면 $Q^{-1}(A - xI_{2n})Q = A_1 - xI_{2n}$이므로 [[determinant-of-product|곱의 행렬식]]의 (3)에 의해 $\det(A - xI_{2n}) = \det(A_1 - xI_{2n})$이다. $x \ne 0$이면
$$
\begin{aligned}
&\begin{pmatrix} -xI_n & I_n \\ -\Lambda & -xI_n \end{pmatrix}\begin{pmatrix} I_n & x^{-1}I_n \\ O & I_n \end{pmatrix} \\
&\; = \begin{pmatrix} -xI_n & O \\ -\Lambda & -x^{-1}\Lambda - xI_n \end{pmatrix}
\end{aligned}
$$
이고 왼쪽 둘째 행렬의 행렬식은 블록 삼각행렬의 행렬식의 (2)에 의해 $1$이다. 따라서 같은 항목의 (3)에 의해 $\det(A_1 - xI_{2n})$은 $k = 1, \dots, n$에 대한 $(-x)(-x^{-1}\lambda_k - x) = \lambda_k + x^2$의 곱이다. 두 쪽은 $x$의 다항식이므로 연속이고, $x = 0$에서도 같다.

$A$의 특성다항식의 계수로 만든 복소 다항함수를 $P_A$라 하자. $\lambda_k \ge 0$이면 $c_k = \sqrt{\lambda_k}\,i$, $\lambda_k < 0$이면 $c_k = \sqrt{-\lambda_k}$라 하면 모든 복소수 $z$에서 $z^2 + \lambda_k = (z - c_k)(z + c_k)$이다. 이 $n$개의 곱을 $R(z)$라 하면 $P_A - R$는 모든 실수에서 $0$이다. 영함수가 아닌 복소 다항함수의 근은 유한 개이므로([[complex-factor-theorem|복소 인수 정리와 인수분해]]의 (4), (5)) $P_A = R$이다. 따라서 근은 $\pm c_k$ 전체, 곧 어떤 $k$에서 $c^2 = -\lambda_k$인 $c$ 전체이다. $\lambda_k \ge 0$이면 $\pm c_k$의 실수부는 $0$이고, $\lambda_k < 0$이면 $c_k$는 양수이다.

**(3)** 동시 대각화 (5)에 의해 $K$가 양의 준정부호인 것은 정확히 $\lambda_1 \ge 0$일 때이므로, $\langle Kh, h \rangle < 0$인 $h$가 있는 것은 $\lambda_1 < 0$인 것과 같다. 이때 (2)에 의해 $A$의 특성다항식은 실수부가 양수인 근을 가지므로 [[instability-by-linearization|선형화에 의한 불안정 판정]]의 (1)에 의해 $q^* \frown 0$은 불안정이다.

**(4)** 첫 문장은 (3)의 대우이다. $\det K \ne 0$이라 하자. 동시 대각화 (3)에 $x = 0$을 넣으면 $\det K = \det\mathsf{M} \cdot \lambda_1 \cdots \lambda_n$이므로 $\lambda_1 \ne 0$이다. $\lambda_1 > 0$이면 $K$는 양의 정부호이고 라그랑주–디리클레 안정 정리의 (2)의 (ii)에 의해 $q^*$는 안정이다. $\lambda_1 < 0$이면 $K$는 양의 정부호가 아니고 (3)에 의해 $q^*$는 불안정이다.

**(5)** 세 함수 모두 $W'(0) = W''(0) = 0$이다. $x^4$은 $0$에서 엄격한 극소이므로 라그랑주–디리클레 안정 정리의 (2)의 (i)에 의해 안정이다. $-x^4$은 $0$의 양쪽에서, $x^3$은 $0$의 왼쪽에서 $W(0)$보다 큰 값을 갖지 않으므로 같은 정리의 (4)에 의해 불안정이다.

**(6)** $\mathcal{L}$을 [[constrained-motion-in-local-coordinates|매인 운동의 국소 좌표와 라그랑주 방정식]]의 (1)의 $\Omega$에서의 자연 라그랑지언이라 하자. 퍼텐셜 에너지는 $W_0 \circ \varphi$이므로 (3)에 의해 $u_0$은 불안정인 평형 자리이다. 곧 양수 $\varepsilon_0$이 있어, 모든 양수 $\delta_1$에 대하여 $u_0 \frown 0$에서 $\delta_1$보다 가까운 처음 상태를 가진 최대 해 $u : J \to \mathbb{R}^m$ 가운데 "$0$ 이상인 모든 $t$가 $J$에 들고 그 모든 $t$에서 $\lVert (u(t) - u_0) \frown u'(t) \rVert < \varepsilon_0$"이 성립하지 않는 것이 있다. $\varepsilon_0$을 줄여도 그대로이므로 $C(u_0, \varepsilon_0) \subseteq \Omega$라 하자.

$D = C(u_0 \frown 0, \varepsilon_0)$은 $\Omega \frown \mathbb{R}^m$에 포함되는 콤팩트 집합이고, $S_0$을 $D$의 점 가운데 중심에서의 거리가 $\varepsilon_0$인 것 전체라 하자. $u \frown w$를 $\varphi(u) \frown D\varphi(u)w$로 보내는 사상 $\Phi$는 같은 항목의 (3)에 의해 상으로의 위상동형사상이다. $S_0$은 콤팩트이므로 $\Phi(S_0)$도 [[continuous-image-of-compact|콤팩트]]이고, $\Phi$가 단사이므로 $\Phi(u_0 \frown 0) = a \frown 0$은 $\Phi(S_0)$에 들지 않는다. $a \frown 0$에서의 거리는 $\Phi(S_0)$ 위의 연속함수이고 값이 모두 양수이므로, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 양수인 최솟값 $\varepsilon$을 갖는다.

$\delta > 0$이라 하자. $\Phi$가 연속이므로 $0 < \delta_1 < \varepsilon_0$이 있어 $u_0 \frown 0$에서 $\delta_1$보다 가까운 점의 상은 $a \frown 0$에서 $\delta$보다 가깝다. 이 $\delta_1$에 대하여 위의 최대 해 $u$를 잡는다. $0$ 이상인 모든 $t \in J$에서 $\lVert (u(t) - u_0) \frown u'(t) \rVert < \varepsilon_0$이라면 상태가 콤팩트 집합 $D$에 머물므로 자연 (5)의 (ii)에 의해 $J$는 위로 유계가 아니고, $u$를 잡은 방법에 어긋난다. 따라서 이 노름이 $\varepsilon_0$ 이상인 $t \ge 0$이 있고, $t = 0$에서는 $\delta_1 < \varepsilon_0$보다 작으므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 이 노름이 $\varepsilon_0$과 같은 $T > 0$이 있다. $y = \varphi \circ u$를 $[0, T]$로 제한한 것은 같은 항목의 (2)에 의해 매인 운동이고, $y \frown y' = \Phi(u \frown u')$이므로 두 부등식이 성립한다.
:::

## 예시와 반례

:::example[진자의 맨 위와 맨 아래]
$\ell > 0$, $\gamma > 0$이고 $n = 1$, $U = \mathbb{R}$, $\mathsf{G} = (\ell^2)$, $W(\theta) = -\gamma\ell\cos\theta$라 합시다. $\theta$는 맨 아래에서 잰 각이고 방정식은 $\ell\theta'' = -\gamma\sin\theta$입니다. 평형 자리는 $\sin\theta = 0$인 $\theta$이고 $W''(\theta) = \gamma\ell\cos\theta$입니다. 맨 아래 $\theta = 0$에서 $K = (\gamma\ell)$은 양의 정부호이므로 안정하고, 맨 위 $\theta = \pi$에서 $K = (-\gamma\ell)$이므로 불안정합니다. 비의 고윳값은 차례로 $\gamma/\ell$와 $-\gamma/\ell$입니다. $\det K \ne 0$이므로 (4)만으로 모든 평형 자리가 판정됩니다.
:::

:::example[자리에 따라 달라지는 질량]
$n = 1$, $U = \mathbb{R}$, $\mathsf{G}(q) = (1 + q^2)$, $W(q) = -\tfrac{1}{2}q^2$이면 자연 라그랑지언의 (3)의 성분식은
$$
(1 + q^2)q'' + q(q')^2 = q
$$
입니다. $0$에서의 선형화 방정식은 $y'' = y$입니다. $q^2q''$과 $q(q')^2$은 $q$, $q'$, $q''$의 삼차식이어서 사라졌습니다. $\lambda_1 = -1$이므로 $0$은 불안정합니다. $\mathsf{G}(q) = (4 + q^2)$로 바꾸면 선형화 방정식은 $4y'' = y$이고 $\lambda_1 = -\tfrac{1}{4}$입니다. 여전히 불안정하고, 선형화 방정식의 해 $\exp(t/2)$는 앞의 $\exp(t)$보다 천천히 커집니다.
:::

:::counterexample[안장점 가까이에 머무는 해]
$n = 2$, $U = \mathbb{R}^2$, $\mathsf{G} = I_2$, $W(x) = \tfrac{1}{2}(x_1^2 - x_2^2)$이면 $K = \operatorname{diag}(1, -1)$이고 원점은 불안정합니다. 그러나 $q(t) = (s\cos t, 0)$은 $s$가 작으면 언제까지나 원점 가까이에 머무는 해입니다. 불안정하다는 것은 가까이에서 출발한 해가 모두 멀어진다는 뜻이 아니라, 아무리 가까이에서 출발해도 멀어지는 해가 있다는 뜻입니다. 이 예에서는 $(0, s\cosh t)$가 그런 해입니다.
:::

:::counterexample[속도에 비례하는 힘이 더해진 언덕]
$\omega > 1$이고 $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$라 합시다. $\mathbb{R}^2$에서 힘이 $F(a, b) = a + 2\omega Jb$인 뉴턴 방정식 $y'' = y + 2\omega Jy'$을 봅시다. $\langle Jb, b \rangle = 0$이므로 $\tfrac{1}{2}\lVert b \rVert^2 - \tfrac{1}{2}\lVert a \rVert^2$은 여전히 보존되고, 퍼텐셜 에너지 $-\tfrac{1}{2}\lVert a \rVert^2$의 헤세 행렬은 $-I_2$입니다. 그런데 원점은 안정합니다. $\nu$가 $\nu^2 - 2\omega\nu + 1 = 0$의 근이고 $R(t) = \cos(\nu t)I_2 + \sin(\nu t)J$이면 $R' = \nu JR$, $R'' = -\nu^2R$이므로, 모든 $c \in \mathbb{R}^2$에서 $y = Rc$는
$$
\begin{aligned}
y + 2\omega Jy' &= (1 - 2\omega\nu)y \\
&= -\nu^2y = y''
\end{aligned}
$$
을 만족합니다. $\omega > 1$이므로 근은 서로 다른 두 실수 $\nu_1$, $\nu_2$이고, $c_1 + c_2 = a$, $J(\nu_1c_1 + \nu_2c_2) = b$는 $c_1$, $c_2$에 대해 풀립니다. 따라서 모든 해는 이런 유계인 해 둘의 합이고 속도도 유계입니다. [[equilibrium-and-stability|평형점과 점근 안정]]의 (5)의 (ii)에 의해 원점은 안정합니다. (3)은 힘이 자연 라그랑지언에서 나올 때의 정리이고, 속도에 비례하는 힘이 더해지면 그대로 쓸 수 없습니다.
:::

## 확인 질문

:::check[K 의 고윳값이 아니라 비의 고윳값으로 부호를 따져도 되는 까닭은 무엇인가요?]
[[simultaneous-diagonalization-of-two-quadratic-forms|두 이차형식의 동시 대각화]]의 (5)에 의해 음수인 비의 고윳값의 개수는 $K$의 음의 관성지수이고, 이것은 $\mathsf{M}$과 관계없이 $K$만으로 정해집니다. 그래서 부호만 필요할 때는 $K$의 고윳값을 보아도 됩니다. 진동수나 멀어지는 빠르기를 구할 때는 비의 고윳값이 필요합니다.
:::

:::check[퍼텐셜 에너지가 W(x) = x₁² + x₂⁴ 이면 원점은 안정할까요?]
$\mathsf{G}$가 무엇이든 안정합니다. $\operatorname{Hess} W(0) = \operatorname{diag}(2, 0)$이므로 (3)과 (4)는 아무것도 말해 주지 않지만, $W$는 원점에서만 $0$이고 다른 곳에서는 양수이므로 엄격한 극소입니다. [[lagrange-dirichlet-stability|라그랑주–디리클레 안정 정리]]의 (2)의 (i)을 쓰면 됩니다.
:::
