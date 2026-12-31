---
title: 리카티 방정식의 해밀턴 행렬
title_en: The Hamiltonian Matrix of the Riccati Equation
aliases: [해밀턴 행렬, Hamiltonian matrix, stable invariant subspace]
kind: theorem
field: control-theory
msc: ["15A24", "49N10"]
level: undergrad
summary: 대수 리카티 방정식의 해는 크기가 두 배인 행렬의 불변인 그래프와 같다. 그 행렬의 고윳값은 원점에 대해 대칭으로 놓이고, 닫힌 계를 안정하게 하는 해의 그래프는 시간이 지나면 0 으로 가는 벡터 전체이다.
requires: [algebraic-riccati-equation, finite-horizon-lqr, lyapunov-equation, positive-definite-matrix, block-triangular-determinant, characteristic-polynomial, determinant-of-transpose, determinant-of-product, similarity-invariants, stability-of-linear-systems, constant-coefficient-linear-system, properties-of-matrix-exponential]
proof: full
sources:
  - ref: basar-meyn-perkins-control-system-theory
    loc: "§10.4 The Hamiltonian matrix, Theorem 10.3 (p.175), Lemma 10.4 (p.175)와 그 증명 (p.176); §10.5, 식 (10.18) (p.180), Theorem 10.5 (pp.180–181), Example 10.5.2 (p.181), Example 10.5.4 (pp.184–185); §10.7 연습문제 10.7.2 (p.195); §11.4, 식 (11.14) (p.212)"
    checked: original
    note: "(1)은 출처의 Lemma 10.4 를 특성다항식의 등식으로 적은 것이다. 출처 Theorem 10.5 는 닫힌 계의 고윳값이 H 의 고윳값 가운데 안정한 것이라고 진술하고, Example 10.5.4 는 안정한 고유벡터에서 P 를 구한다. (2)와 (3)은 이 내용을 고유벡터를 쓰지 않고 P 의 그래프로 적은 것이다. 안정화가능하고 검출가능하면 H 의 고윳값 가운데 실수부가 0 인 것이 없다는 말은 p.176 에 있다. 직관에서 말하는 (x, p)′ = H(x, p)는 출처의 (11.14)이다. 예시 '이중 적분기'의 대수 리카티 방정식은 연습문제 10.7.2 의 것이고, '상태가 하나인 경우'에서 a = g = 1, q = 0 인 계는 Example 10.5.2 의 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $A$는 $n \times n$ 실행렬, $B$는 $n \times m$ 실행렬, $Q$는 [[positive-definite-matrix|양의 준정부호]]인 $n \times n$ 행렬, $R$는 양의 정부호인 $m \times m$ 행렬이며 $G = BR^{-1}B^T$이다. $n \times n$ 실행렬 $P$에 관한 [[algebraic-riccati-equation|대수 리카티 방정식]]은
$$
A^TP + PA - PGP + Q = O
$$
이다. [[characteristic-polynomial|특성다항식]]은 $p_M(s) = \det(M - sI)$이고 $s$에는 복소수도 넣는다. [[lyapunov-equation|후르비츠 행렬]]은 특성다항식의 복소수 근의 실수부가 모두 음수인 행렬이다. $\mathbb{R}^{2n}$의 벡터를 $x, y \in \mathbb{R}^n$으로 $(x, y)$라 쓴다.

**해밀턴 행렬.** [[block-triangular-determinant|블록으로 쓴]] $2n \times 2n$ 행렬
$$
H = \begin{pmatrix} A & -G \\ -Q & -A^T \end{pmatrix}
$$
를 이 리카티 방정식의 **해밀턴 행렬**(Hamiltonian matrix)이라 한다. 다음이 성립한다.

1. (고윳값의 대칭) $p_H(-s) = p_H(s)$이다. 따라서 $\lambda$가 $H$의 특성다항식의 복소수 근이면 $-\lambda$도 근이다.
2. (해와 불변인 그래프) $n \times n$ 실행렬 $P$에 대하여 $\Gamma_P = \{(x, Px) : x \in \mathbb{R}^n\}$이라 하자. $P$가 대수 리카티 방정식의 해인 것은 정확히 모든 $z \in \Gamma_P$에서 $Hz \in \Gamma_P$일 때이다. $P$가 대칭인 해이고 $A_P = A - GP$이면
   $$
   \begin{aligned}
   &\begin{pmatrix} I_n & O \\ -P & I_n \end{pmatrix} H \begin{pmatrix} I_n & O \\ P & I_n \end{pmatrix} \\
   &\quad = \begin{pmatrix} A_P & -G \\ O & -A_P^T \end{pmatrix}
   \end{aligned}
   $$
   이고 $p_H(s) = (-1)^n p_{A_P}(s)\,p_{A_P}(-s)$이다.
3. (안정하게 하는 해) $P$가 대칭인 해이고 $A_P = A - GP$가 후르비츠 행렬이라 하자. 그러면 $H$의 특성다항식의 근 가운데 실수부가 $0$인 것은 없고
   $$
   \begin{aligned}
   \Gamma_P = \bigl\{&z \in \mathbb{R}^{2n} : \\
   &\lim_{t \to \infty} \exp(tH)z = 0\bigr\}
   \end{aligned}
   $$
   이다. 따라서 $A - GP$가 후르비츠 행렬인 대칭인 해 $P$는 많아야 하나이다.
:::

:::english
Let $n$, $m$ be natural numbers, $A$ a real $n \times n$ matrix, $B$ a real $n \times m$ matrix, $Q$ a positive semidefinite $n \times n$ matrix, $R$ a positive definite $m \times m$ matrix, and $G = BR^{-1}B^T$. The algebraic Riccati equation for a real $n \times n$ matrix $P$ is
$$
A^TP + PA - PGP + Q = O.
$$
The characteristic polynomial is $p_M(s) = \det(M - sI)$, where $s$ may also be complex. A Hurwitz matrix is a matrix such that all complex roots of its characteristic polynomial have negative real part. Vectors of $\mathbb{R}^{2n}$ are written $(x, y)$ with $x, y \in \mathbb{R}^n$.

**The Hamiltonian matrix.** The $2n \times 2n$ matrix written in blocks as
$$
H = \begin{pmatrix} A & -G \\ -Q & -A^T \end{pmatrix}
$$
is called the **Hamiltonian matrix** of this Riccati equation. The following hold.

1. (Symmetry of the eigenvalues) $p_H(-s) = p_H(s)$. Hence if $\lambda$ is a complex root of the characteristic polynomial of $H$, so is $-\lambda$.
2. (Solutions and invariant graphs) For a real $n \times n$ matrix $P$ let $\Gamma_P = \{(x, Px) : x \in \mathbb{R}^n\}$. $P$ is a solution of the algebraic Riccati equation if and only if $Hz \in \Gamma_P$ for all $z \in \Gamma_P$. If $P$ is a symmetric solution and $A_P = A - GP$, then
   $$
   \begin{aligned}
   &\begin{pmatrix} I_n & O \\ -P & I_n \end{pmatrix} H \begin{pmatrix} I_n & O \\ P & I_n \end{pmatrix} \\
   &\quad = \begin{pmatrix} A_P & -G \\ O & -A_P^T \end{pmatrix}
   \end{aligned}
   $$
   and $p_H(s) = (-1)^n p_{A_P}(s)\,p_{A_P}(-s)$.
3. (Stabilizing solutions) Let $P$ be a symmetric solution such that $A_P = A - GP$ is a Hurwitz matrix. Then no root of the characteristic polynomial of $H$ has real part $0$, and
   $$
   \begin{aligned}
   \Gamma_P = \bigl\{&z \in \mathbb{R}^{2n} : \\
   &\lim_{t \to \infty} \exp(tH)z = 0\bigr\}
   \end{aligned}.
   $$
   Hence there is at most one symmetric solution $P$ such that $A - GP$ is a Hurwitz matrix.
:::

## 직관

[[finite-horizon-lqr|유한 구간의 선형 이차 최적제어]]의 (3)에서 최적 궤적 $x$와 그 짝 $p$는 $(x, p)' = H(x, p)$를 따랐습니다. 이차항이 있는 리카티 방정식의 문제가, 크기를 두 배로 늘리면 선형 방정식이 되는 것입니다. 이때 $p = Px$라는 관계가 시간이 지나도 유지된다는 것이 곧 "$P$의 그래프가 $H$에 대해 불변이다"이고, 이것이 대수 리카티 방정식입니다.

(1)은 $H$의 고윳값이 원점을 사이에 두고 짝을 이룬다는 말입니다. 줄어드는 방향이 있으면 같은 빠르기로 커지는 방향이 있습니다. 시간이 한없이 길 때 비용이 유한하려면 커지는 방향을 피해야 합니다. 그래서 $2n$개의 방향 가운데 줄어드는 $n$개만 모은 부분공간이 필요하고, 안정하게 하는 해 $P$는 그 부분공간을 그래프로 갖는 행렬입니다.

이것은 계산법이기도 합니다. 이차방정식을 직접 풀지 않고 $H$의 고유벡터를 구해 $P$를 얻을 수 있습니다.

## 증명

:::idea
(1)은 $H$에 간단한 행렬을 곱하면 대칭이 된다는 데서 나온다. (2)는 블록끼리 곱하는 계산이다. (3)은 (2)의 좌표에서 둘째 성분이 $-A_P^T$로 움직이므로 $0$이 아니면 $0$으로 갈 수 없다는 것이다.
:::

:::hint
$\Omega = \begin{pmatrix} O & I_n \\ -I_n & O \end{pmatrix}$에 대하여 $\Omega H$를 계산해 보세요.
:::

:::hint
(3)에서 $(x, y)$의 $y - Px$가 $\exp(tH)$를 따라 어떻게 움직이는지 보세요.
:::

:::proof
블록끼리의 곱은 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (1)로 계산한다. 대수 리카티 방정식의 왼쪽을 $\mathcal{E}(P) = A^TP + PA - PGP + Q$라 하자.

**(1)** $\Omega = \begin{pmatrix} O & I_n \\ -I_n & O \end{pmatrix}$라 하면 $\Omega^T = -\Omega = \Omega^{-1}$이고
$$
\Omega H = \begin{pmatrix} -Q & -A^T \\ -A & G \end{pmatrix}
$$
이다. $Q$와 $G$가 대칭이므로 $\Omega H$는 대칭이다. 따라서 $\Omega H = (\Omega H)^T = H^T\Omega^T = -H^T\Omega$이고 $H^T = -\Omega H\Omega^{-1}$이다. 전치해도 행렬식이 같고 $\det \Omega \cdot \det \Omega^{-1} = 1$이므로
$$
\begin{aligned}
p_H(s) &= \det(H^T - sI_{2n}) \\
&= \det\bigl(-\Omega(H + sI_{2n})\Omega^{-1}\bigr) \\
&= (-1)^{2n}\det(H + sI_{2n}) \\
&= p_H(-s)
\end{aligned}
$$
이다. 양 끝은 $s$의 다항식이므로 $s$가 복소수일 때도 같다.

**(2)** $x \in \mathbb{R}^n$이면
$$
\begin{aligned}
H(x, Px) = \bigl(&(A - GP)x, \\
&(-Q - A^TP)x\bigr)
\end{aligned}
$$
이다. 이것이 $\Gamma_P$에 드는 것은 정확히 $(-Q - A^TP)x = P(A - GP)x$, 곧 $\mathcal{E}(P)x = 0$일 때이다. 모든 $x$에서 그런 것은 정확히 $\mathcal{E}(P) = O$일 때이다.

$P$가 대칭인 해라 하자. $PG = (GP)^T$이므로
$$
\begin{aligned}
&H\begin{pmatrix} I_n & O \\ P & I_n \end{pmatrix} \\
&\quad = \begin{pmatrix} A_P & -G \\ -Q - A^TP & -A^T \end{pmatrix}, \\
&\begin{pmatrix} I_n & O \\ -P & I_n \end{pmatrix} \\
&\quad \cdot \begin{pmatrix} A_P & -G \\ -Q - A^TP & -A^T \end{pmatrix} \\
&\quad = \begin{pmatrix} A_P & -G \\ -\mathcal{E}(P) & PG - A^T \end{pmatrix}
\end{aligned}
$$
이고 $\mathcal{E}(P) = O$, $PG - A^T = -A_P^T$이다. $\begin{pmatrix} I_n & O \\ -P & I_n \end{pmatrix}$는 $\begin{pmatrix} I_n & O \\ P & I_n \end{pmatrix}$의 역행렬이므로 $H$와 오른쪽 행렬은 닮았고 특성다항식이 같다([[similarity-invariants|닮은 행렬의 행렬식과 대각합]]의 (3)). 블록 삼각행렬의 행렬식의 (5)에 의해
$$
\begin{aligned}
p_H(s) &= p_{A_P}(s)\det(-A_P^T - sI_n) \\
&= p_{A_P}(s)\,(-1)^n\det(A_P + sI_n) \\
&= (-1)^n p_{A_P}(s)\,p_{A_P}(-s)
\end{aligned}
$$
이다.

**(3)** (2)에 의해 $p_H$의 복소수 근 $\lambda$에서는 $p_{A_P}(\lambda) = 0$이거나 $p_{A_P}(-\lambda) = 0$이다. $A_P$가 후르비츠 행렬이므로 앞의 경우 $\operatorname{Re} \lambda < 0$이고 뒤의 경우 $\operatorname{Re} \lambda > 0$이다.

$z = (x_0, y_0) \in \mathbb{R}^{2n}$이라 하고 $\exp(tH)z = (x(t), y(t))$로 쓰자. 이것은 $(x, y)' = H(x, y)$의 해이다. $\xi(t) = y(t) - Px(t)$라 하자. (2)의 식의 왼쪽 행렬을 $(x, y)$에 곱하면 $(x, \xi)$이므로 $(x, \xi)$는 (2)의 오른쪽 행렬을 계수로 하는 방정식을 따른다. 곧
$$
\begin{aligned}
x' &= A_Px - G\xi, \\
\xi' &= -A_P^T\xi
\end{aligned}
$$
이다. 따라서 $\xi(t) = \exp(-tA_P^T)\xi(0)$이다.

$z \in \Gamma_P$이면 $\xi(0) = 0$이므로 $\xi$는 늘 $0$이고, $x(t) = \exp(tA_P)x_0$, $y(t) = Px(t)$이다. $A_P$가 후르비츠 행렬이므로 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)에 의해 $x(t)$와 $y(t)$는 $0$으로 간다.

거꾸로 $\exp(tH)z$가 $0$으로 가면 $\xi(t)$도 $0$으로 간다. $A_P^T$는 $A_P$와 특성다항식이 같으므로 후르비츠 행렬이고, 같은 항목의 (2)에 의해 $\kappa > 0$과 $C \ge 0$이 있어 $t \ge 0$에서
$$
\begin{aligned}
\lVert \xi(0) \rVert &= \lVert \exp(tA_P^T)\xi(t) \rVert \\
&\le C\exp(-\kappa t)\lVert \xi(t) \rVert
\end{aligned}
$$
이다. $t$가 $\infty$로 가면 오른쪽이 $0$으로 가므로 $\xi(0) = 0$, 곧 $z \in \Gamma_P$이다.

$P$와 $P'$이 둘 다 그런 해이면 $\Gamma_P = \Gamma_{P'}$이다. 모든 $x$에서 $(x, Px) \in \Gamma_{P'}$이므로 $Px = P'x$이고 $P = P'$이다.
:::

## 예시와 반례

:::example[이중 적분기]
$x' = y$, $y' = u$에서 $R = 1$, $Q = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$이라 합시다. $G = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$이고
$$
H = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & -1 \\ -1 & 0 & 0 & 0 \\ 0 & 0 & -1 & 0 \end{pmatrix}
$$
입니다. $p_H(s) = s^4 + 1$이고 근은 $(\pm 1 \pm i)/\sqrt{2}$의 네 개입니다. $P = \begin{pmatrix} \sqrt{2} & 1 \\ 1 & \sqrt{2} \end{pmatrix}$는 대수 리카티 방정식의 해이고 $A_P = \begin{pmatrix} 0 & 1 \\ -1 & -\sqrt{2} \end{pmatrix}$입니다. $p_{A_P}(s) = s^2 + \sqrt{2}s + 1$의 근은 네 개 가운데 실수부가 음수인 둘이고
$$
\begin{aligned}
&(s^2 + \sqrt{2}s + 1)(s^2 - \sqrt{2}s + 1) \\
&\quad = s^4 + 1
\end{aligned}
$$
입니다.
:::

:::example[상태가 하나인 경우]
$x' = ax + bu$이고 $g = b^2/R$, $Q = q$이면 $H = \begin{pmatrix} a & -g \\ -q & -a \end{pmatrix}$이고 $p_H(s) = s^2 - (a^2 + gq)$입니다. $a = g = 1$, $q = 0$이면 고윳값은 $1$과 $-1$입니다. 방정식 $2P - P^2 = 0$의 해는 $P = 0$과 $P = 2$이고, $A_P$는 각각 $1$과 $-1$입니다. $H$의 고유벡터는 $(1, 0)$과 $(1, 2)$이고, 두 해의 그래프입니다. 안정하게 하는 해는 $P = 2$입니다.
:::

:::counterexample[실수부가 0 인 고윳값이 있는 경우]
$a = 0$, $g = 1$, $q = 0$이면 $H = \begin{pmatrix} 0 & -1 \\ 0 & 0 \end{pmatrix}$이고 고윳값은 $0$뿐입니다. 방정식은 $-P^2 = 0$이므로 해는 $P = 0$ 하나이고, $A_P = 0$은 후르비츠 행렬이 아닙니다. $\exp(tH)(x, y) = (x - ty, y)$가 $0$으로 가는 것은 $(x, y) = (0, 0)$일 때뿐이므로, $0$으로 가는 벡터의 집합은 $\Gamma_0 = \{(x, 0)\}$과 다릅니다.
:::

## 확인 질문

:::check[H 의 대각합은 얼마인가요?]
$\operatorname{tr} A + \operatorname{tr}(-A^T) = 0$입니다. (1)에서 고윳값이 $\lambda$와 $-\lambda$로 짝을 이루는 것과 맞습니다.
:::

:::check[안정하게 하는 해 P 가 있을 때 (x₀, p₀) 에서 출발한 (x, p)′ = H(x, p)의 해가 0 으로 가려면 p₀ 를 어떻게 잡아야 하나요?]
(3)에 의해 $p_0 = Px_0$이어야 하고, 그러면 충분합니다. $x_0$마다 알맞은 $p_0$이 정확히 하나 있습니다.
:::
