---
title: 안정화하는 리카티 해
title_en: The Stabilizing Solution of the Riccati Equation
aliases: [안정화하는 해, 최적 되먹임의 안정성, stabilizing solution, stability of the optimal closed loop]
kind: theorem
field: control-theory
msc: ["93D15", "49N10"]
level: undergrad
summary: 비용에 나타나지 않는 방향이 저절로 0 으로 간다면, 대수 리카티 방정식의 양의 준정부호인 해는 하나뿐이고 그 해로 만든 되먹임은 계를 안정하게 한다. 이 해가 양의 정부호인 것은 비용이 모든 방향을 관측할 때이다.
requires: [algebraic-riccati-equation, stabilizability-and-detectability, observability, observability-gramian, lyapunov-equation, matrix-riccati-differential-equation, positive-definite-matrix, stability-of-linear-systems, positive-semidefinite-square-root]
proof: full
sources:
  - ref: basar-meyn-perkins-control-system-theory
    loc: "§10.5 Infinite horizon regulator, Theorem 10.6 (pp.183–184), Example 10.5.2 (p.181), Example 10.5.3 (pp.182–183), Example 10.5.5 (pp.185–186); §10.7 연습문제 10.7.2, 10.7.3 (p.195)"
    checked: original
    note: "(1)과 (2)는 출처 Theorem 10.6 의 (i)의 (b), (a)이고, (3)에서 관측가능하면 P 가 양의 정부호라는 것은 출처의 (ii)이다. 출처는 이 정리를 증명 없이 적는다. 출처는 (3)의 까닭을 정리 앞의 문단(p.183)에서 설명하고, 관측할 수 없는 부분공간의 벡터에서 비용이 0 인 예(Example 10.5.3, pp.182–183)를 든다. '이중 적분기의 최적 되먹임'에서 성분마다 방정식을 푸는 방법은 출처의 Example 10.5.5(pp.185–186)와 같다. '검출가능하지 않은 경우'의 계는 출처의 Example 10.5.2 와 같은 x′ = x + u, Q = 0 이다. '이중 적분기의 최적 되먹임'의 q = 0 인 경우는 연습문제 10.7.2 의 방정식이고, 10.7.3 은 같은 계의 최소 비용을 묻는다. '안정하지만 양의 정부호가 아닌 경우'는 A 가 후르비츠 행렬이고 관측가능하지 않은 출처의 Example 10.5.3 과 같은 발상이다."
  - ref: nguyen-control-theory-finite-dimensional
    loc: "§9, Theorem 9.2 (p.41), Proposition 9.2의 증명 (p.43)"
    checked: original
    note: "출처의 대수 리카티 방정식 (9.50)은 R = I 인 경우이다. 출처의 Proposition 9.2 의 증명은 C = I 일 때 최적 되먹임을 넣은 계가 지수적으로 안정하다는 것을 비용이 유한하다는 데서 얻는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$, $p$는 자연수이고 $A$는 $n \times n$, $B$는 $n \times m$, $C$는 $p \times n$ 실행렬이다. $R$는 [[positive-definite-matrix|양의 정부호]]인 $m \times m$ 행렬이고 $G = BR^{-1}B^T$, $Q = C^TC$이다. $\langle Qx, x \rangle = \lVert Cx \rVert^2$이므로 $Q$는 양의 준정부호이고, 모든 양의 준정부호 행렬 $Q$는 $C$를 그 [[positive-semidefinite-square-root|양의 준정부호 제곱근]]으로 잡으면 이 꼴이다. [[algebraic-riccati-equation|대수 리카티 방정식]]은
$$
A^TP + PA - PGP + C^TC = O
$$
이다. $(A, C)$가 [[stabilizability-and-detectability|검출가능]]하다는 것은 $A + LC$가 [[lyapunov-equation|후르비츠 행렬]]인 $n \times p$ 실행렬 $L$이 있다는 뜻이고, 안정화가능은 같은 항목의 것, [[observability|관측가능]]은 그 항목의 것이다. $\mathcal{N}$은 [[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 $(A, C)$의 관측할 수 없는 부분공간, 곧 모든 $t \ge 0$에서 $C\exp(tA)x_0 = 0$인 $x_0 \in \mathbb{R}^n$ 전체의 집합이다. 다음이 성립한다.

1. (닫힌 계의 안정성) $(A, C)$가 검출가능하고 $P$가 대수 리카티 방정식의 양의 준정부호인 해이면 $A - GP$는 후르비츠 행렬이다.
2. (하나뿐인 해) $(A, B)$가 안정화가능하고 $(A, C)$가 검출가능하면, 대수 리카티 방정식의 양의 준정부호인 해는 정확히 하나이다. 그것은 [[algebraic-riccati-equation|무한 구간의 최적제어와 대수 리카티 방정식]]의 $P_*$이고, 모든 $x_0$에서 무한 구간의 최적 궤적 $\exp(t(A - GP_*))x_0$은 $t$가 $\infty$로 갈 때 $0$으로 간다.
3. (양의 정부호일 조건) $(A, B)$가 안정화가능하다고 하자. $P_*x_0 = 0$인 것은 정확히 $x_0 \in \mathcal{N}$일 때이다. 따라서 $P_*$가 양의 정부호인 것은 정확히 $(A, C)$가 관측가능할 때이다.
:::

:::english
Let $n$, $m$, $p$ be natural numbers and let $A$, $B$, $C$ be real matrices of sizes $n \times n$, $n \times m$, $p \times n$. Let $R$ be a positive definite $m \times m$ matrix, $G = BR^{-1}B^T$ and $Q = C^TC$. Since $\langle Qx, x \rangle = \lVert Cx \rVert^2$, $Q$ is positive semidefinite, and every positive semidefinite matrix $Q$ has this form if we take its positive semidefinite square root as $C$. The algebraic Riccati equation is
$$
A^TP + PA - PGP + C^TC = O.
$$
That $(A, C)$ is detectable means that there is a real $n \times p$ matrix $L$ such that $A + LC$ is a Hurwitz matrix; stabilizable is as in the same entry, and observable is as in its entry. $\mathcal{N}$ is the unobservable subspace of $(A, C)$ of the entry on the observability Gramian, that is, the set of all $x_0 \in \mathbb{R}^n$ with $C\exp(tA)x_0 = 0$ for all $t \ge 0$. The following hold.

1. (Stability of the closed loop) If $(A, C)$ is detectable and $P$ is a positive semidefinite solution of the algebraic Riccati equation, then $A - GP$ is a Hurwitz matrix.
2. (Unique solution) If $(A, B)$ is stabilizable and $(A, C)$ is detectable, the algebraic Riccati equation has exactly one positive semidefinite solution. It is the $P_*$ of the entry on infinite-horizon optimal control, and for every $x_0$ the optimal trajectory $\exp(t(A - GP_*))x_0$ on the infinite interval tends to $0$ as $t \to \infty$.
3. (When it is positive definite) Let $(A, B)$ be stabilizable. $P_*x_0 = 0$ if and only if $x_0 \in \mathcal{N}$. Hence $P_*$ is positive definite if and only if $(A, C)$ is observable.
:::

## 직관

최적제어가 언제나 계를 안정하게 하는 것은 아닙니다. 비용이 보지 못하는 방향으로 상태가 멀어져도 최적제어는 신경 쓰지 않습니다. $C$를 "벌점을 매기는 눈"으로 생각하면, 필요한 것은 눈에 보이지 않는 움직임이 스스로 가라앉는다는 조건입니다. 이것이 검출가능입니다.

그 조건이 있으면 논리는 간단합니다. 최적 궤적의 비용은 유한합니다. 비용이 유한하면 보이는 출력 $Cx$와 제어가 잦아들어야 하고, 보이지 않는 부분은 저절로 잦아들므로 상태 전체가 $0$으로 갑니다. 증명은 이것을 고유벡터 하나하나에 대하여 확인합니다.

(3)은 $P_*$가 언제 어떤 방향에서도 양의 값을 갖는지를 말합니다. $\langle P_*x_0, x_0 \rangle = 0$은 "$x_0$에서 출발하면 아무것도 하지 않아도 벌점이 없다"는 뜻입니다. 모든 움직임이 눈에 보이면 그런 $x_0$은 $0$뿐입니다.

## 증명

:::idea
대수 리카티 방정식을 닫힌 계의 행렬 $A - GP$에 대한 랴푸노프 방정식으로 고쳐 쓴다. 실수부가 $0$ 이상인 고윳값의 고유벡터가 있으면 출력도 제어도 $0$이 되어 검출가능하다는 것에 어긋난다. 두 해의 차이는 계수가 후르비츠 행렬인 동차 방정식을 만족하므로 $O$이다.
:::

:::hint
$A_P = A - GP$라 하면 대수 리카티 방정식은 $A_P^TP + PA_P = -(C^TC + PGP)$입니다.
:::

:::hint
두 해 $P_1$, $P_2$의 차이 $X$에 대하여 $(A - GP_1)^TX + X(A - GP_2)$를 계산하세요. 두 해를 서로 다른 쪽에 두는 것이 요령입니다.
:::

:::proof
"랴푸노프 (n)"은 [[lyapunov-equation|랴푸노프 방정식]]의 번호이다.

**(1)** $A_P = A - GP$, $S = C^TC + PGP$라 하자. $P$와 $G$가 대칭이므로
$$
\begin{aligned}
&A_P^TP + PA_P \\
&\quad = A^TP + PA - 2PGP = -S
\end{aligned}
$$
이다. $\langle PGPa, a \rangle = \langle GPa, Pa \rangle$이고 $G$는 양의 준정부호이므로([[matrix-riccati-differential-equation|행렬 리카티 미분방정식]]) $S$는 양의 준정부호이다.

$\lambda \in \mathbb{C}$가 $A_P$의 특성다항식의 근이고 $\operatorname{Re} \lambda \ge 0$이라 하자. $A_Pv = \lambda v$인 $v \in \mathbb{C}^n$, $v \ne 0$을 잡고 $v = a + ib$($a, b \in \mathbb{R}^n$)로 쓰자. 랴푸노프 (5)에 의해
$$
\begin{aligned}
&2(\operatorname{Re} \lambda)\bigl(\langle Pa, a \rangle + \langle Pb, b \rangle\bigr) \\
&\quad = -\langle Sa, a \rangle - \langle Sb, b \rangle
\end{aligned}
$$
이다. 왼쪽은 $0$ 이상이고 오른쪽은 $0$ 이하이므로 둘 다 $0$이다. 따라서 $\langle Sa, a \rangle = \lVert Ca \rVert^2 + \langle GPa, Pa \rangle = 0$이고 $Ca = 0$, $\langle GPa, Pa \rangle = 0$이다. [[positive-definite-matrix|양의 정부호 행렬]]의 (5)의 (ii)에 의해 $GPa = 0$이다. $b$도 같으므로 $Cv = 0$이고 $GPv = 0$이다. 그러면 $Av = A_Pv + GPv = \lambda v$이고, 검출가능의 $L$에 대하여 $(A + LC)v = \lambda v$이다. 곧 $\lambda$는 후르비츠 행렬 $A + LC$의 특성다항식의 근이고 $\operatorname{Re} \lambda \ge 0$이다. 이것은 모순이다.

**(2)** $(A, B)$가 안정화가능하므로 [[algebraic-riccati-equation|무한 구간의 최적제어와 대수 리카티 방정식]]의 (2)에 의해 $P_*$는 양의 준정부호인 해이다. $P_1$, $P_2$가 양의 준정부호인 해이고 $X = P_1 - P_2$라 하자. $P_1$이 대칭이므로
$$
\begin{aligned}
&(A - GP_1)^TX + X(A - GP_2) \\
&\quad = A^TX + XA \\
&\qquad - P_1G(P_1 - P_2) \\
&\qquad - (P_1 - P_2)GP_2 \\
&\quad = (A^TP_1 + P_1A - P_1GP_1) \\
&\qquad - (A^TP_2 + P_2A - P_2GP_2) \\
&\quad = -C^TC + C^TC = O
\end{aligned}
$$
이다. (1)에 의해 $A - GP_1$과 $A - GP_2$는 후르비츠 행렬이므로 랴푸노프 (3)에 의해 $X = O$이다. 최적 궤적은 같은 항목의 (3)에 의해 $\exp(t(A - GP_*))x_0$이고, $A - GP_*$가 후르비츠 행렬이므로 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)에 의해 $0$으로 간다.

**(3)** 양의 정부호 행렬의 (5)의 (ii)에 의해 $P_*x_0 = 0$인 것은 정확히 $\langle P_*x_0, x_0 \rangle = 0$일 때이고, 이 값은 $x_0$에서 출발한 무한 구간의 비용의 최솟값이다. 모든 $t \ge 0$에서 $C\exp(tA)x_0 = 0$이면 제어 $0$의 비용이 $0$이므로 최솟값은 $0$이다. 거꾸로 최솟값이 $0$이라 하고 그것을 이루는 $u = -R^{-1}B^TP_*x$와 그 궤적 $x$를 잡자. $\lVert Cx \rVert^2 + \langle Ru, u \rangle$는 $0$ 이상인 연속함수이고 모든 $[0, T]$에서 적분이 $0$이므로 늘 $0$이다. $R$가 양의 정부호이므로 $u$는 늘 $0$이고, $x(t) = \exp(tA)x_0$이며 $C\exp(tA)x_0 = 0$이다.

$P_*$는 양의 준정부호이므로 양의 정부호인 것은 정확히 $P_*x_0 = 0$인 $x_0$이 $0$뿐일 때이다. 앞의 문단에 의해 이것은 $\mathcal{N} = \{0\}$과 같고, [[observability|관측가능성]]의 (2)에 의해 $(A, C)$가 관측가능하다는 것과 같다.
:::

## 예시와 반례

:::example[이중 적분기의 최적 되먹임]
$x' = y$, $y' = u$, $R = 1$에서 $G = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$입니다. $P = \begin{pmatrix} \alpha & \beta \\ \beta & \gamma \end{pmatrix}$로 두고 $Q = \begin{pmatrix} 1 & 0 \\ 0 & q \end{pmatrix}$($q \ge 0$)라 하면 방정식은
$$
\begin{aligned}
1 - \beta^2 &= 0, \\
\alpha - \beta\gamma &= 0, \\
2\beta - \gamma^2 + q &= 0
\end{aligned}
$$
입니다. $\beta = -1$이면 $\alpha\gamma - \beta^2 = -\gamma^2 - 1 < 0$이므로 $P$가 양의 준정부호가 아닙니다. 따라서 $\beta = 1$이고 $\alpha = \gamma = \sqrt{2 + q}$입니다($\alpha \ge 0$이므로 $\gamma = -\sqrt{2 + q}$는 안 됩니다).

- $q = 1$이면 $P_* = \begin{pmatrix} \sqrt{3} & 1 \\ 1 & \sqrt{3} \end{pmatrix}$이고 되먹임은 $u = -x - \sqrt{3}\,y$입니다.
- $q = 0$이면 $P_* = \begin{pmatrix} \sqrt{2} & 1 \\ 1 & \sqrt{2} \end{pmatrix}$이고 되먹임은 $u = -x - \sqrt{2}\,y$입니다.

둘째 경우에 벌점은 위치에만 있지만, 위치를 계속 보면 속도도 알 수 있으므로 관측가능하고 $P_*$는 양의 정부호입니다.
:::

:::counterexample[검출가능하지 않은 경우]
$x' = x + u$, $C = 0$, $R = 1$이면 $A + LC = 1$이므로 검출가능하지 않습니다. 대수 리카티 방정식 $2P - P^2 = 0$의 양의 준정부호인 해는 $0$과 $2$로 둘입니다. $A - GP$는 $P = 0$일 때 $1$, $P = 2$일 때 $-1$입니다. (1)과 (2)의 결론이 모두 성립하지 않고, 최적제어 $u = 0$은 계를 안정하게 하지 않습니다.
:::

:::counterexample[안정하지만 양의 정부호가 아닌 경우]
$x' = -x + u$, $C = 0$, $R = 1$이면 $L = 0$으로 충분하므로 검출가능하지만 관측가능하지 않습니다. 방정식은 $-2P - P^2 = 0$이고 양의 준정부호인 해는 $P = 0$ 하나입니다. $A - GP = -1$이므로 (1)과 (2)대로 안정하지만 $P_* = 0$은 양의 정부호가 아닙니다.
:::

## 확인 질문

:::check[Q 가 양의 정부호이면 (A, C)는 언제나 검출가능한가요?]
그렇습니다. $Q = C^TC$가 양의 정부호이면 $Cx = 0$인 $x$는 $0$뿐입니다. $x_0 \ne 0$이면 $t = 0$에서 $C\exp(tA)x_0 = Cx_0 \ne 0$이므로 $\mathcal{N} = \{0\}$이고 관측가능합니다. $Q$가 가역이므로 $L = -(A + I_n)Q^{-1}C^T$로 두면 $A + LC = A - (A + I_n) = -I_n$이 후르비츠 행렬이어서 검출가능하기도 합니다.
:::

:::check[(1)에서 (A, B)가 안정화가능하다고 가정하지 않아도 되나요?]
됩니다. 양의 준정부호인 해 $P$가 있다는 것을 이미 가정했기 때문입니다. 이때 $K = -R^{-1}B^TP$로 두면 $A + BK = A - GP$가 후르비츠 행렬이므로 $(A, B)$는 저절로 안정화가능합니다.
:::
