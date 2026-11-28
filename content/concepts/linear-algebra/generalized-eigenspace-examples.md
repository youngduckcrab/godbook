---
title: 일반화된 고유공간의 예
title_en: Examples of Generalized Eigenspaces
aliases: [일반화된 고유공간의 계산, computing generalized eigenspaces]
kind: proposition
field: linear-algebra
msc: ["15A18"]
level: undergrad
summary: 대각화 가능한 2 × 2 행렬, 고윳값이 하나뿐이고 깊이가 3 인 4 × 4 행렬, 특성다항식이 완전히 인수분해되지 않는 4 × 4 행렬에서 거듭제곱의 핵의 사슬을 계산해 일반화된 고유공간, 깊이, 최소다항식을 구한다.
requires: [function, vector-space, subspace, linear-combination-and-span, standard-basis, linear-map, linear-maps-form-a-vector-space, kernel-and-range, dimension, eigenvalue-and-eigenvector, matrix, matrix-vector-product, matrix-product, characteristic-polynomial, characteristic-polynomial-2x2, characteristic-polynomial-of-triangular, eigenvalue-iff-root, polynomial-function, product-of-polynomial-functions, multiplicity-of-a-root, algebraic-multiplicity, split-characteristic-polynomial, order-properties-of-reals, eigenvalue-examples, power-of-linear-map, block-triangular-determinant, kernels-of-powers, generalized-eigenspace, generalized-eigenspace-decomposition, minimal-polynomial-of-linear-map, characteristic-polynomial-as-polynomial, minimal-polynomial-and-depth]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 5.1 Remarks about computing Jordan canonical basis, p.273; 4장 1.4 Complex vs real spaces, p.102"
    checked: original
    note: "출처 5.1(p.273)은 고윳값마다 Ker(A − λI)^k 를 k = 1, 2, … 에서 사슬이 멈출 때까지 계산하고, 그 차원(또는 (A − λI)^k 의 계수)만 따라가면 된다고 적으며, 멈추는 지수 m 에서 E_λ = Ker(A − λI)^m 이라 적는다. (1)–(3)의 계산은 이 방법을 따른 것이다. (3)의 Q 의 왼쪽 위 블록 J 는 출처 4장 1.4(p.102)가 실고윳값이 없는 선형변환의 예로 드는 회전 R_α 의 α = π/2 인 경우이다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV.2 Jordan Canonical Form 의 예 ex:FirstJordForm, SecJordanForm, src/jc/jc4.tex:3024–3256; IV.2 연습문제, src/jc/jc4.tex:3409–3492, 4134–4174"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 예 ex:FirstJordForm 과 SecJordanForm(jc4.tex:3024–3256)은 3 × 3 행렬마다 T − λI 의 거듭제곱과 그 핵, 퇴화차수를 표로 계산해 일반화된 핵을 얻는다. (1)–(3)은 같은 방법이다. (2)의 C 의 최소다항식을 구하는 것은 IV.2 연습문제(jc4.tex:3409–3492, 조르당 꼴의 행렬마다 특성다항식과 최소다항식을 묻는 것. 그 (e)는 고윳값이 3 하나뿐인 4 × 4 행렬이다)와 같은 종류의 물음이다. 반례 '대수적 중복도와 깊이가 다른 예'는 IV.2 연습문제(jc4.tex:4134–4174, 특성다항식이 (x − 2)⁴(x + 1) 이고 최소다항식이 (x − 2)²(x + 1) 인 변환의 조르당 꼴을 묻는 것)처럼 최소다항식의 지수가 특성다항식의 지수보다 작은 경우이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(분해의 G_j ⊆ K_j 단계 통독 — 조각마다 (T − μ_j)ⁿ 이 0 이고 다른 조각 위에서 동형, λ 가 고윳값이 아닐 때와 dim V = 0 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
일반화된 고유공간 $G_\lambda(A)$와 고윳값의 깊이는 [[generalized-eigenspace|일반화된 고유공간]]의 것이고, 최소다항식 $m_A$는 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 것이다. 특성다항식 $p_A$는 [[characteristic-polynomial|특성다항식]]의 것이고, $e_1, \dots, e_n$은 $\mathbb{R}^n$의 [[standard-basis|표준기저]]이다.

1. (대각화 가능한 $2 \times 2$ 행렬)
   $$
   A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}
   $$
   이면 $p_A = (t - 2)(t - 5)$이고, $G_2(A) = \operatorname{span}((1, -2))$, $G_5(A) = \operatorname{span}((1, 1))$이며, 두 고윳값의 깊이는 모두 $1$이고 $m_A = (X - 2)(X - 5)$이다. $2$와 $5$가 아닌 실수 $\lambda$에서는 $G_\lambda(A) = \{0\}$이다.
2. (깊이가 $3$인 $4 \times 4$ 행렬)
   $$
   C = \begin{pmatrix} 2 & 0 & 1 & 0 \\ 0 & 2 & 0 & 0 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & 0 & 2 \end{pmatrix}
   $$
   이면 $p_C = (t - 2)^4$이고, $k = 0, 1, 2, 3, 4$에서 $\{x : (C - 2I_4)^k x = 0\}$의 차원은 차례로 $0, 2, 3, 4, 4$이다. $G_2(C) = \mathbb{R}^4$이고, 고윳값 $2$의 깊이는 $3$이며, $m_C = (X - 2)^3$이다.
3. (완전히 인수분해되지 않는 $4 \times 4$ 행렬)
   $$
   Q = \begin{pmatrix} 0 & -1 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 3 & 1 \\ 0 & 0 & 0 & 3 \end{pmatrix}
   $$
   이면 $p_Q = (t^2 + 1)(3 - t)^2$이고, $Q$의 고윳값은 $3$ 하나이며, $G_3(Q) = \operatorname{span}(e_3, e_4)$이고 그 차원 $2$는 $Q$에서 $3$의 대수적 중복도와 같다. 고윳값 $3$의 깊이는 $2$이다. $3$이 아닌 실수 $\lambda$에서는 $G_\lambda(Q) = \{0\}$이므로, 일반화된 고유공간들을 모두 더해도 $\operatorname{span}(e_3, e_4) \ne \mathbb{R}^4$이다. $p_Q$는 완전히 인수분해되지 않는다.
:::

:::english
Generalized eigenspaces $G_\lambda(A)$ and depths of eigenvalues are those of the entry on generalized eigenspaces, and the minimal polynomial $m_A$ is that of the entry on minimal polynomials of linear maps. The characteristic polynomial $p_A$ is that of the entry on characteristic polynomials, and $e_1, \dots, e_n$ is the standard basis of $\mathbb{R}^n$.

1. (A diagonalizable $2 \times 2$ matrix) If
   $$
   A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix},
   $$
   then $p_A = (t - 2)(t - 5)$, $G_2(A) = \operatorname{span}((1, -2))$, $G_5(A) = \operatorname{span}((1, 1))$, both eigenvalues have depth $1$, and $m_A = (X - 2)(X - 5)$. For real $\lambda$ other than $2$ and $5$, $G_\lambda(A) = \{0\}$.
2. (A $4 \times 4$ matrix with depth $3$) If
   $$
   C = \begin{pmatrix} 2 & 0 & 1 & 0 \\ 0 & 2 & 0 & 0 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & 0 & 2 \end{pmatrix},
   $$
   then $p_C = (t - 2)^4$, and for $k = 0, 1, 2, 3, 4$ the dimensions of $\{x : (C - 2I_4)^k x = 0\}$ are $0, 2, 3, 4, 4$. We have $G_2(C) = \mathbb{R}^4$, the depth of the eigenvalue $2$ is $3$, and $m_C = (X - 2)^3$.
3. (A $4 \times 4$ matrix whose characteristic polynomial does not split) If
   $$
   Q = \begin{pmatrix} 0 & -1 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 3 & 1 \\ 0 & 0 & 0 & 3 \end{pmatrix},
   $$
   then $p_Q = (t^2 + 1)(3 - t)^2$, the only eigenvalue of $Q$ is $3$, $G_3(Q) = \operatorname{span}(e_3, e_4)$, and its dimension $2$ equals the algebraic multiplicity of $3$ in $Q$. The depth of the eigenvalue $3$ is $2$. For real $\lambda \ne 3$ we have $G_\lambda(Q) = \{0\}$, so the sum of all generalized eigenspaces is $\operatorname{span}(e_3, e_4) \ne \mathbb{R}^4$. The characteristic polynomial $p_Q$ does not split.
:::

## 직관

이 항목의 계산은 모두 같은 방법을 따릅니다. 고윳값 $\lambda$마다 $A - \lambda I_n$의 거듭제곱의 핵을 지수 $1, 2, 3, \dots$에서 차례로 구하다가, 이웃한 두 핵이 같아지면 멈춥니다. [[kernels-of-powers|거듭제곱의 핵과 상의 사슬]]의 (2)에 의해 그 뒤로는 바뀌지 않으므로, 멈춘 곳의 핵이 $G_\lambda(A)$이고, $\lambda$가 고윳값이면 멈춘 지수가 깊이입니다([[generalized-eigenspace|일반화된 고유공간]]의 (6)의 (iii)).

(1)은 사슬이 지수 $1$에서 바로 멈추는 경우로, 일반화된 고유공간이 고유공간과 같습니다. (2)는 사슬이 지수 $3$까지 자라는 경우로, 고유공간은 $2$차원이지만 일반화된 고유공간은 $4$차원입니다. (3)은 특성다항식에 실근이 없는 인수 $t^2 + 1$이 있는 경우로, 그 인수에 해당하는 왼쪽 위 블록의 자리 $\operatorname{span}(e_1, e_2)$는 어느 일반화된 고유공간과도 영벡터에서만 만납니다.

## 증명

:::idea
각 행렬에서 $A - \lambda I_n$의 거듭제곱을 성분으로 계산하고 그 핵을 연립방정식으로 구한다. 특성다항식은 삼각행렬과 블록 삼각행렬의 식으로 구하고, 깊이와 최소다항식은 앞 항목들의 진술 번호로 읽는다.
:::

:::proof
**(1).** [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]에 의해 $p_A = t^2 - 7t + 10 = (t - 2)(t - 5)$이다($\operatorname{tr} A = 7$, $\det A = 12 - 2 = 10$). 이것은 $(-1)^2 (t - 2)^1 (t - 5)^1$이므로 $r = 2$, $\mu = (2, 5)$, $m = (1, 1)$이 완전 인수분해이다([[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]). [[generalized-eigenspace-decomposition|일반화된 고유공간 분해]]의 (1)에 의해 $G_2(A) = \{x : (A - 2I_2)x = 0\}$이고, $A - 2I_2 = \begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix}$이므로 그 핵은 $2x_1 + x_2 = 0$, 곧 $\operatorname{span}((1, -2))$이다. 같은 방법으로 $A - 5I_2 = \begin{pmatrix} -1 & 1 \\ 2 & -2 \end{pmatrix}$의 핵은 $x_1 = x_2$, 곧 $\operatorname{span}((1, 1))$이다. 두 일반화된 고유공간이 각각 고유공간과 같으므로 [[generalized-eigenspace|일반화된 고유공간]]의 (6)의 (iv)에 의해 두 깊이는 $1$이고, [[minimal-polynomial-and-depth|최소다항식의 지수와 깊이]]의 (1)에 의해 $m_A = (X - 2)(X - 5)$이다. 마지막 문장은 분해의 (3)이다.

**(2).** $C$는 위삼각행렬이고 대각성분이 모두 $2$이므로 [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]]에 의해 $p_C = (2 - t)^4 = (t - 2)^4$이다. $N = C - 2I_4$로 두면 $N$의 열은 차례로 $0$, $0$, $e_1$, $e_3$이므로 [[matrix-vector-product|행렬과 벡터의 곱]]에 의해 $Nx = x_3 e_1 + x_4 e_3$이다. 따라서
$$
\begin{aligned}
N^2 x &= N(x_3 e_1 + x_4 e_3) = x_4 e_1, \\
N^3 x &= N(x_4 e_1) = 0
\end{aligned}
$$
이다([[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $N^{k+1}x = N(N^k x)$). 핵은 $N^0 = I_4$에서 $\{0\}$, $N$에서 $x_3 = x_4 = 0$인 $\operatorname{span}(e_1, e_2)$, $N^2$에서 $x_4 = 0$인 $\operatorname{span}(e_1, e_2, e_3)$, $N^3$과 $N^4$에서 $\mathbb{R}^4$이고, 차원은 $0, 2, 3, 4, 4$이다. 일반화된 고유공간의 정의에 의해 $G_2(C) = \{x : N^4 x = 0\} = \mathbb{R}^4$이다. $N^k$의 핵이 $\mathbb{R}^4$인 가장 작은 자연수는 $3$이므로 깊이는 $3$이다. $r = 1$, $\mu_1 = 2$, $m_1 = 4$가 $p_C$의 완전 인수분해이므로 최소다항식의 지수와 깊이의 (1)에 의해 $m_C = (X - 2)^3$이다.

**(3).** $Q$는 왼쪽 위 블록이 [[eigenvalue-examples|고윳값이 없는 행렬과 대각화할 수 없는 행렬]]의 (1)의 $J$이고 오른쪽 아래 블록이 $D = \begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}$인 블록 대각행렬이다. [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (5)와 2 × 2 행렬의 특성다항식에 의해 $p_Q = p_J\, p_D = (t^2 + 1)(3 - t)^2$이다. 모든 실수 $x$에서 $x^2 + 1 > 0$이므로([[order-properties-of-reals|실수의 순서의 성질]]의 (5)와 (2)의 (iv)) $p_Q$의 실근은 $3$뿐이고, [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (1)에 의해 $Q$의 고윳값은 $3$ 하나이다.

$P = Q - 3I_4$로 두면 $P$는 왼쪽 위 블록이 $J - 3I_2 = \begin{pmatrix} -3 & -1 \\ 1 & -3 \end{pmatrix}$이고 오른쪽 아래 블록이 $D - 3I_2 = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$인 블록 대각행렬이다. 블록 삼각행렬의 행렬식의 (1)의 (iii)을 거듭 쓰면 모든 자연수 $k$에서 $P^k$는 두 블록이 $(J - 3I_2)^k$, $(D - 3I_2)^k$인 블록 대각행렬이다. $(J - 3I_2)y = 0$이면 $-3y_1 - y_2 = 0$, $y_1 - 3y_2 = 0$에서 $y_1 = 3y_2$, $-10y_2 = 0$이므로 $y = 0$이고, [[kernels-of-powers|거듭제곱의 핵과 상의 사슬]]의 (2)를 $k = 0$에 쓰고 (6)으로 행렬에 옮기면 모든 $k$에서 $(J - 3I_2)^k y = 0$인 $y$는 $0$뿐이다. $(D - 3I_2)^2$은 영행렬이다. 따라서 $P^4 x = 0$인 것은 정확히 $x_1 = x_2 = 0$일 때이고, $G_3(Q) = \operatorname{span}(e_3, e_4)$이며 그 차원은 $2$이다. 또 $Px = 0$은 $x_1 = x_2 = 0$이고 $x_4 = 0$일 때이므로 $\{x : Px = 0\} = \operatorname{span}(e_3) \ne G_3(Q)$이고, $\{x : P^2 x = 0\} = \operatorname{span}(e_3, e_4) = G_3(Q)$이다. 따라서 깊이는 $2$이다.

$p_Q = (3 - t)^2 (t^2 + 1)$이고 $t^2 + 1$은 $3$에서 값이 $10 \ne 0$이므로 [[multiplicity-of-a-root|근의 중복도]]의 (3), (4)에 의해 $p_Q$에서 $3$의 중복도, 곧 [[algebraic-multiplicity|대수적 중복도]]는 $2$이다. $3$이 아닌 실수는 고윳값이 아니므로 일반화된 고유공간의 (3)에 의해 $G_\lambda(Q) = \{0\}$이다. 마지막으로 $p_Q$가 완전히 인수분해되었다면 완전히 인수분해되는 특성다항식의 (2)의 (i), (ii)에 의해 고윳값이 $3$뿐이므로 $p_Q = (t - 3)^4$이어야 하는데, $x = 0$에서 $p_Q(0) = 1 \cdot 9 = 9$이고 $(0 - 3)^4 = 81$이다. $\blacksquare$
:::

## 예시와 반례

:::example[(2)의 C 에서 일반화된 고유벡터의 사슬]
$e_4$에서 시작해 $N = C - 2I_4$를 거듭 걸면 $Ne_4 = e_3$, $N^2 e_4 = Ne_3 = e_1$, $N^3 e_4 = Ne_1 = 0$입니다. $e_4$는 세 번째에 처음으로 $0$이 되는 일반화된 고유벡터이고, $e_3$은 두 번째, $e_1$은 첫 번째입니다. 한편 $e_2$는 한 번에 $0$이 되는 고유벡터이고 $e_4$에서 시작한 줄에 들지 않습니다. 고유공간 $\operatorname{span}(e_1, e_2)$는 $0$ 바로 앞에 오는 두 벡터 $e_1$, $e_2$가 생성합니다.
:::

:::counterexample[대수적 중복도와 깊이가 다른 예]
최소다항식의 지수(깊이)가 특성다항식의 지수(대수적 중복도)와 같을 것이라 생각하기 쉽지만, (2)의 $C$에서는 깊이가 $3$이고 대수적 중복도가 $4$입니다. 그래서 $m_C = (X - 2)^3$은 $p_C$에 대응하는 다항식 $(X - 2)^4$([[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (1)의 (iii))와 다릅니다. 이 둘이 같은 것은 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (4)에 의해 최소다항식의 차수가 $4$일 때뿐입니다.
:::

## 확인 질문

:::check[(1)의 A 에서 G₂(A) 의 벡터 v 에 A 를 걸면 무엇이 되는가?]
깊이가 $1$이므로 $G_2(A) = \{x : (A - 2I_2)x = 0\}$이고([[generalized-eigenspace|일반화된 고유공간]]의 (6)의 (iv)), 따라서 $Av = 2v$입니다. 예컨대 $A(1, -2) = (4 - 2,\ 2 - 6) = (2, -4)$입니다.
:::

:::check[(3)의 Q 에서 (Q − 3I₄)e₄ 는 무엇이고, e₄ 는 고유벡터인가?]
$(Q - 3I_4)e_4$는 $Q - 3I_4$의 넷째 열 $(0, 0, 1, 0) = e_3$입니다. $e_3 \ne 0$이므로 $e_4$는 $3$에 속하는 고유벡터가 아니지만, $(Q - 3I_4)^2 e_4 = (Q - 3I_4)e_3 = 0$이므로 $3$에 속하는 일반화된 고유벡터입니다.
:::
