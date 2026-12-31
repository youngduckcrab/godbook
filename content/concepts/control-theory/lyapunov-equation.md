---
title: 랴푸노프 방정식
title_en: The Lyapunov Equation
aliases: [랴푸노프 행렬방정식, 리아푸노프 방정식, Lyapunov equation, Lyapunov matrix equation, Sylvester equation]
kind: theorem
field: control-theory
msc: ["93D05", "15A24", "34D20"]
level: undergrad
summary: 후르비츠 행렬 A와 행렬 Q에 대하여 AᵀP + PA = −Q의 해 P가 정확히 하나 있고 행렬 지수의 적분으로 쓰인다. 거꾸로 양의 정부호인 Q 하나에 양의 정부호인 해가 있으면 A는 후르비츠 행렬이다.
requires: [stabilizability-and-detectability, matrix-product-over-a-ring, stability-of-linear-systems, matrix-exponential, properties-of-matrix-exponential, complex-matrix-exponential-laws, positive-definite-matrix, self-adjoint-map, standard-inner-product, improper-integral, comparison-test-for-improper-integrals, limits-of-exponential-logarithm-and-powers, piecewise-c1-function, properties-of-improper-integrals, complex-roots-of-characteristic-polynomial, eigenvalues-of-complexified-real-matrix, conjugate-transpose, complex-field]
proof: full
sources:
  - ref: basar-meyn-perkins-control-system-theory
    loc: "4.4절 Stability of linear state space models, 식 (4.7)과 Theorem 4.6, pp.77–78, Example 4.4.1, pp.78–79; 4.8절 연습문제 4.8.6, p.86; 3.9절 연습문제 3.9.8, p.61"
    checked: original
    note: "출처의 Theorem 4.6은 양의 정부호인 Q 하나에 양의 정부호인 해가 있는 것과 점근 안정이 같다는 것이고, 이 항목의 (4)에 해당한다. 적분으로 쓴 해와 미분해서 확인하는 증명도 거기에 있다. 충분성은 출처가 랴푸노프 함수로 보이고 이 항목은 고유벡터로 보인다. 연습문제 3.9.8은 전치를 바꾼 방정식의 적분 꼴의 해를 묻는다. 예시 '두 변수의 랴푸노프 방정식 풀기'는 출처의 Example 4.4.1과 같은 발상이다. 둘 다 2 × 2 행렬에서 Q를 단위행렬로 두고 성분의 세 식을 풀어 소행렬식의 부호를 본다. 연습문제 4.8.6도 Q = I인 방정식으로 안정성을 살피게 한다."
  - ref: nguyen-control-theory-finite-dimensional
    loc: "5절 Stability, Lemma 5.1, pp.18–19; Theorem 5.2의 ii)와 그 증명, pp.19–21"
    checked: original
    note: "(1), (2)에 해당하는 해의 존재와 유일성, 부호의 유전이 Theorem 5.2의 ii)이고, 대칭인 우변에 대하여 적혀 있다. 이 항목은 우변이 대칭이 아닌 경우와 두 행렬이 서로 다른 (3)까지 진술한다. 출처는 해를 Q, 우변을 −R로 쓴다. (4)의 (iii)에서 (i)로 가는 방향은 Lemma 5.1이고, 출처는 이차형식이 지수함수의 빠르기로 줄어든다는 것으로 보인다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $A$는 $n \times n$ 실행렬이다. [[stabilizability-and-detectability|후르비츠 행렬]]은 [[complex-roots-of-characteristic-polynomial|특성다항식의 모든 복소수 근]]의 실수부가 음수인 실행렬이다. [[positive-definite-matrix|양의 정부호와 양의 준정부호]]는 대칭행렬에만 쓰는 말이다. $\exp$는 [[matrix-exponential|행렬 지수]]이고, 행렬값 함수의 [[improper-integral|이상적분]]은 성분마다 취한다.

**랴푸노프 방정식.** $Q$가 $n \times n$ 실행렬일 때, $n \times n$ 실행렬 $P$에 관한 방정식
$$
A^TP + PA = -Q
$$
를 **랴푸노프 방정식**(Lyapunov equation)이라 한다.

1. (하나뿐인 해) $A$가 후르비츠 행렬이면 모든 $n \times n$ 실행렬 $Q$에 대하여 랴푸노프 방정식의 해 $P$가 정확히 하나 있고
   $$
   P = \int_0^\infty \exp(tA^T)\,Q\exp(tA)\,dt
   $$
   이다. 오른쪽의 이상적분은 모든 성분에서 수렴한다.
2. (부호) (1)에서 $Q$가 대칭행렬이면 $P$도 대칭행렬이고, 모든 $x \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &\langle Px, x \rangle \\
   &= \int_0^\infty \langle Q\exp(tA)x, \\
   &\qquad\qquad \exp(tA)x \rangle\,dt
   \end{aligned}
   $$
   이다. $Q$가 양의 준정부호이면 $P$도 양의 준정부호이고, $Q$가 양의 정부호이면 $P$도 양의 정부호이다.
3. (두 후르비츠 행렬) $A$와 $A'$이 $n \times n$ 후르비츠 행렬이고 $X$가 $n \times n$ 실행렬이며 $A^TX + XA' = O$이면 $X = O$이다.
4. (안정성의 판정) 다음 세 조건은 서로 같다.
   - (i) $A$는 후르비츠 행렬이다.
   - (ii) 양의 정부호인 모든 $Q$에 대하여 $A^TP + PA = -Q$이고 양의 정부호인 $P$가 있다.
   - (iii) $A^TP + PA = -Q$이고 둘 다 양의 정부호인 $P$와 $Q$가 있다.
5. (고유벡터에서의 등식) $A$는 아무 실행렬이고 $P$와 $S$는 대칭행렬이며 $A^TP + PA = -S$라 하자. $\lambda \in \mathbb{C}$, $v \in \mathbb{C}^n$이고 $Av = \lambda v$이면
   $$
   2(\operatorname{Re}\lambda)\,v^*Pv = -v^*Sv
   $$
   이다. $a$, $b \in \mathbb{R}^n$이고 $v = a + ib$이면 $v^*Pv = \langle Pa, a \rangle + \langle Pb, b \rangle$이고 $v^*Sv = \langle Sa, a \rangle + \langle Sb, b \rangle$이다. 여기서 $v^*$는 [[conjugate-transpose|켤레전치]]이다.
:::

:::english
Let $n$ be a natural number and $A$ a real $n \times n$ matrix. $A$ is a Hurwitz matrix if all complex roots of its characteristic polynomial have negative real part. "Positive definite" and "positive semidefinite" are used only for symmetric matrices, $\exp$ is the matrix exponential, and improper integrals of matrix-valued functions are taken entrywise.

For a real $n \times n$ matrix $Q$, the equation $A^TP + PA = -Q$ for a real $n \times n$ matrix $P$ is called the **Lyapunov equation**.

1. If $A$ is Hurwitz, then for every real $n \times n$ matrix $Q$ the Lyapunov equation has exactly one solution $P$, and $P = \int_0^\infty \exp(tA^T)\,Q\exp(tA)\,dt$, where the improper integral converges in every entry.
2. If in (1) $Q$ is symmetric, then so is $P$, and $\langle Px, x \rangle = \int_0^\infty \langle Q\exp(tA)x, \exp(tA)x \rangle\,dt$ for all $x \in \mathbb{R}^n$. If $Q$ is positive semidefinite, so is $P$; if $Q$ is positive definite, so is $P$.
3. If $A$ and $A'$ are Hurwitz $n \times n$ matrices and $X$ is a real $n \times n$ matrix with $A^TX + XA' = O$, then $X = O$.
4. The following are equivalent: (i) $A$ is Hurwitz; (ii) for every positive definite $Q$ there is a positive definite $P$ with $A^TP + PA = -Q$; (iii) there are positive definite $P$ and $Q$ with $A^TP + PA = -Q$.
5. Let $A$ be any real matrix, let $P$ and $S$ be symmetric, and let $A^TP + PA = -S$. If $\lambda \in \mathbb{C}$, $v \in \mathbb{C}^n$ and $Av = \lambda v$, then $2(\operatorname{Re}\lambda)\,v^*Pv = -v^*Sv$. If $v = a + ib$ with $a, b \in \mathbb{R}^n$, then $v^*Pv = \langle Pa, a \rangle + \langle Pb, b \rangle$ and $v^*Sv = \langle Sa, a \rangle + \langle Sb, b \rangle$, where $v^*$ is the conjugate transpose.
:::

## 직관

$x' = Ax$의 해가 $0$으로 가는지를 알고 싶은데 고윳값을 구하기 어렵다고 합시다. 해를 따라 줄어드는 양 하나를 찾으면 됩니다. 대칭행렬 $P$로 만든 $V(x) = \langle Px, x \rangle$를 해를 따라 미분하면
$$
\begin{aligned}
\frac{d}{dt}\langle Px, x \rangle &= \langle PAx, x \rangle + \langle Px, Ax \rangle \\
&= \langle (A^TP + PA)x, x \rangle
\end{aligned}
$$
입니다. 랴푸노프 방정식은 이 양이 줄어드는 속도를 $\langle Qx, x \rangle$로 미리 정해 놓고 $V$를 찾는 문제입니다.

(2)의 식은 그 답을 말로 읽게 해 줍니다. $\langle Px, x \rangle$는 $x$에서 출발한 해가 앞으로 치를 비용 $\langle Qx(t), x(t) \rangle$을 모두 더한 것입니다. 지금 남은 비용이 줄어드는 속도는 바로 지금 치르는 비용이므로, 이것이 방정식을 만족하는 것은 자연스럽습니다. $A$가 후르비츠 행렬이면 해가 지수함수의 빠르기로 줄어들기 때문에 이 합이 유한합니다.

이 방정식은 $P$의 성분에 관한 연립일차방정식입니다. 그래서 (4)는 고윳값을 구하지 않고도 안정한지를 정하는 방법이 됩니다. $Q = I_n$을 넣고 연립방정식을 풀어 $P$가 양의 정부호인지만 보면 됩니다.

## 증명

:::idea
$\Phi(t) = \exp(tA^T)\,Q\exp(tA)$를 미분하면 $A^T\Phi + \Phi A$가 되고, $\Phi$는 $Q$에서 출발해 $0$으로 간다. 이것을 $0$부터 $\infty$까지 적분한 것이 랴푸노프 방정식이다.
:::

:::hint
(3)에서는 $\exp(tA^T)\,X\exp(tA')$를 미분해 보십시오.
:::

:::hint
(4)에서 조건 (iii)만 가지고 $A$의 고윳값을 보려면, 복소 고유벡터 $v$에 대하여 $v^*(A^TP + PA)v$를 두 가지로 계산하십시오.
:::

:::proof
**지수의 어림.** $A$가 후르비츠 행렬이면 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)에 의해 양수 $\kappa$와 $C \ge 0$이 있어, $t \ge 0$이고 $x \in \mathbb{R}^n$이면 $\lVert \exp(tA)x \rVert \le C\exp(-\kappa t)\lVert x \rVert$이다. $e_1, \dots, e_n$이 $\mathbb{R}^n$의 표준기저이면 $\exp(tA)$의 $(j, k)$ 성분은 $\langle \exp(tA)e_k, e_j \rangle$이므로 그 절댓값은 $C\exp(-\kappa t)$ 이하이다. $\exp(tA^T) = \exp(tA)^T$이므로([[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (3)) $\exp(tA^T)$의 성분도 그렇다.

**(3)** $\kappa$와 $C$를 $A$와 $A'$에 함께 쓸 수 있게 잡는다(두 $\kappa$ 가운데 작은 것, 두 $C$ 가운데 큰 것). $\Psi(t) = \exp(tA^T)\,X\exp(tA')$라 하면 복소 행렬 지수의 법칙의 (5)의 (ii)와 (6)에 의해
$$
\begin{aligned}
&\Psi'(t) \\
&= \exp(tA^T)(A^TX + XA') \\
&\qquad \cdot \exp(tA') \\
&= O
\end{aligned}
$$
이므로, 같은 항목의 (5)의 (iii)에 의해 $\Psi$는 상수함수이고 그 값은 $\Psi(0) = X$이다. $\xi$가 $X$의 성분의 절댓값의 최댓값이면 $t \ge 0$에서 $\Psi(t)$의 성분의 절댓값은 $n^2C^2\xi\exp(-2\kappa t)$ 이하이고, 이것은 $t$가 $\infty$로 갈 때 $0$으로 간다([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)). 따라서 $X = O$이다.

**(1)** $\Phi(t) = \exp(tA^T)\,Q\exp(tA)$라 하자. $\Phi$의 성분은 연속이고, $\xi$를 $Q$의 성분의 절댓값의 최댓값이라 하면 $t \ge 0$에서 그 절댓값은 $g(t) = n^2C^2\xi\exp(-2\kappa t)$ 이하이다. $T > 0$에서
$$
\int_0^T \exp(-2\kappa t)\,dt = \frac{1 - \exp(-2\kappa T)}{2\kappa}
$$
이고 $T$가 $\infty$로 갈 때 이것은 $1/(2\kappa)$로 수렴하므로 $\int_0^\infty g$는 수렴한다. [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 (2)에 의해 $P = \int_0^\infty \Phi$의 모든 성분이 수렴한다.

복소 행렬 지수의 법칙의 (5), (6)에 의해 $\Phi' = A^T\Phi + \Phi A$이다. $P_T = \int_0^T \Phi$로 두고 $0$부터 $T$까지 성분마다 적분하면
$$
\Phi(T) - Q = A^TP_T + P_TA
$$
이다. $T$가 $\infty$로 갈 때 $\Phi(T)$는 $O$로, $P_T$는 $P$로 가므로 $-Q = A^TP + PA$이다. $P_1$과 $P_2$가 해이면 $A^T(P_1 - P_2) + (P_1 - P_2)A = O$이므로 (3)을 $A' = A$에 써서 $P_1 = P_2$이다.

**(2)** $Q^T = Q$이면 방정식의 양변을 전치하여 $A^TP^T + P^TA = -Q$이다. 해가 하나뿐이므로 $P^T = P$이다. 이차형식의 식은 $\langle \Phi(t)x, x \rangle = \langle Q\exp(tA)x, \exp(tA)x \rangle$를 적분한 것이다. $Q$가 양의 준정부호이면 피적분함수가 $0$ 이상이므로 $\langle Px, x \rangle \ge 0$이다([[properties-of-improper-integrals|이상적분의 성질]]의 (3)). $Q$가 양의 정부호이고 $x \ne 0$이라 하자. $\exp(tA)$는 가역이므로([[properties-of-matrix-exponential|행렬 지수의 성질]]의 (3)) 피적분함수 $f(t)$는 모든 $t$에서 양수인 연속함수이다. $f \ge 0$이므로 $\langle Px, x \rangle \ge \int_0^1 f$이고, $\int_0^1 f = 0$이면 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (4)에 의해 $f$가 $[0, 1]$에서 $0$이어야 하므로 $\int_0^1 f > 0$이다.

**(5)** $P$와 $A$가 실행렬이므로 $v^*A^T = (Av)^* = \overline{\lambda}v^*$이다. 따라서
$$
\begin{aligned}
-v^*Sv &= v^*A^TPv + v^*PAv \\
&= (\overline{\lambda} + \lambda)\,v^*Pv
\end{aligned}
$$
이고 $\overline{\lambda} + \lambda = 2\operatorname{Re}\lambda$이다. $v = a + ib$이면
$$
\begin{aligned}
v^*Pv &= \langle Pa, a \rangle + \langle Pb, b \rangle \\
&\quad + i\bigl(\langle Pb, a \rangle - \langle Pa, b \rangle\bigr)
\end{aligned}
$$
이고, $P$가 대칭이므로 마지막 괄호는 $0$이다. $S$도 같다.

**(4)** (i)이면 (1)과 (2)에 의해 (ii)이다. (ii)이면 $Q = I_n$으로 두어 (iii)을 얻는다. (iii)을 가정하고 $\lambda$를 $A$의 특성다항식의 복소수 근이라 하자. $Av = \lambda v$인 $v \in \mathbb{C}^n$, $v \ne 0$이 있다([[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (2)). $v = a + ib$로 쓰면 $a$와 $b$ 가운데 적어도 하나는 $0$이 아니므로 (5)에 의해 $v^*Pv > 0$이고 $v^*Qv > 0$이다. 다시 (5)에 의해 $\operatorname{Re}\lambda = -v^*Qv/(2v^*Pv) < 0$이다.
:::

## 예시와 반례

:::example[두 변수의 랴푸노프 방정식 풀기]
$A = \begin{pmatrix} -1 & 1 \\ 0 & -2 \end{pmatrix}$이고 $Q = I_2$라 합시다. $P = \begin{pmatrix} p & q \\ q & r \end{pmatrix}$로 두면 방정식은 세 식
$$
\begin{aligned}
-2p &= -1, \\
p - 3q &= 0, \\
2q - 4r &= -1
\end{aligned}
$$
이 됩니다. 풀면 $p = 1/2$, $q = 1/6$, $r = 1/3$입니다. $p > 0$이고 $\det P = 1/6 - 1/36 = 5/36 > 0$이므로 $P$는 양의 정부호이고, (4)에 의해 $A$는 후르비츠 행렬입니다. 실제로 $A$의 고윳값은 $-1$과 $-2$입니다.
:::

:::counterexample[후르비츠 행렬인데 길이가 처음에 늘어나는 경우]
$A = \begin{pmatrix} -1 & 4 \\ 0 & -1 \end{pmatrix}$는 고윳값이 $-1$뿐인 후르비츠 행렬입니다. 그러나 $P = I_2$를 넣으면 $A^T + A = \begin{pmatrix} -2 & 4 \\ 4 & -2 \end{pmatrix}$이고, 이차형식은 $(1, 1)$에서 $4$이므로 음의 정부호가 아닙니다. $(1, 1)$에서 출발한 해의 길이는 처음에 늘어납니다. 줄어드는 양은 있지만 그것이 보통의 길이인 것은 아닙니다. 맞는 $P$를 찾아 주는 것이 랴푸노프 방정식입니다.
:::

:::counterexample[안정하지 않은 행렬에서 해가 여럿인 경우]
$A = \operatorname{diag}(1, -1)$이고 $Q = O$이면 $P = O$도 해이고 $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$도 해입니다. 후르비츠 행렬이라는 가정 없이는 (1)과 (3)이 성립하지 않을 수 있습니다. $n = 1$이고 $A = O$이면 이번에는 $Q \ne O$일 때 해가 하나도 없습니다.
:::

## 확인 질문

:::check[$n = 1$이고 $A$의 성분이 음수 $a$, $Q$의 성분이 $q$이면 해는 무엇인가?]
$2ap = -q$이므로 $p = -q/(2a)$입니다. (1)의 적분으로도 $\int_0^\infty q\exp(2at)\,dt = -q/(2a)$로 같습니다.
:::

:::check[$P$가 양의 정부호이고 $A^TP + PA$가 음의 준정부호이면 $A$는 후르비츠 행렬인가?]
아닐 수 있습니다. $A = O$, $P = I_n$이면 $A^TP + PA = O$는 음의 준정부호이지만 $A$의 고윳값은 $0$입니다. 이때 (5)는 $\operatorname{Re}\lambda \le 0$까지만 알려 줍니다.
:::
