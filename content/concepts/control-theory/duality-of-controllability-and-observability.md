---
title: 제어가능성과 관측가능성의 쌍대성
title_en: Duality of controllability and observability
aliases: [쌍대계, 쌍대성, 관측가능성의 하우터스 판정, 관측할 수 없는 고윳값, 관측가능한 부분의 분해, duality, dual system, Hautus test for observability, unobservable eigenvalue, observability decomposition]
kind: theorem
field: control-theory
msc: ["93B07", "93B05"]
level: undergrad
summary: 출력을 가진 계의 두 행렬을 전치하면 입력을 가진 계가 되고, 앞의 것이 관측가능한 것은 정확히 뒤의 것이 제어가능할 때이다. 이것으로 관측가능성의 고유벡터 판정과 관측할 수 없는 부분을 떼어 내는 블록 분해를 얻는다.
requires: [matrix, observability, observability-gramian, kalman-rank-condition, reachable-set-and-controllability, orthogonal-complement, matrix-over-a-ring, rank-nullity-over-a-field, controllable-decomposition, linear-control-system, controllability-gramian, factorization-of-real-polynomials, invertible-matrix, basis, hautus-test, rank-of-transpose-over-a-field, determinant-product-and-transpose-over-a-commutative-ring, extension-to-a-basis, block-triangular-determinant]
proof: full
sources:
  - ref: nguyen-control-theory-finite-dimensional
    loc: "4절, Corollary 4.1 (p.17)"
    checked: original
    note: "출처는 칼만의 계수 조건과 관측가능성의 판정을 나란히 놓아 (2)의 첫 문장을 따름정리로 얻는다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "6.3절, Theorem 6.3 (p.109–111), Theorem 6.4 (p.111), 6.4절 (p.111–112)"
    checked: original
    note: "출처는 행렬이 시각에 따라 변하는 계의 쌍대를 다루며, 쌍대계의 행렬에 음의 부호를 붙인다. 상수 행렬의 계에서는 이 항목처럼 부호 없이 전치한 쌍을 비교한다. 6.4절에는 제어가능한 부분과 관측가능한 부분을 떼어 내는 두 표준형이 나온다."
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.1.2절, Remark 7 (p.15)"
    checked: original
    note: "출처는 관측가능성을 책에서 전개하지 않는다고 밝히고, 이 쌍대성을 그 자리에서는 증명 없이 적으며 일반적인 진술은 5.2.2절의 Lemma 9로 미룬다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $p$는 자연수이고 $A$는 $n \times n$, $C$는 $p \times n$ [[matrix|행렬]]이다. 관측가능은 [[observability|관측가능성]]의 것이고, $M_T$, $\mathcal{O}(A, C)$, $\mathcal{N}(A, C)$는 [[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 것이다. $\mathcal{K}$, $\mathcal{R}$은 [[kalman-rank-condition|칼만의 계수 조건]]의 제어가능성 행렬과 도달가능한 부분공간이고, 제어가능성은 [[reachable-set-and-controllability|도달집합과 제어가능성]]의 것이다. $E^\perp$는 $\mathbb{R}^n$에서의 [[orthogonal-complement|직교 여공간]]이다. $\iota(A)$, $\iota(C)$는 성분을 복소수로 옮긴 [[matrix-over-a-ring|행렬]]이고, $\mathbb{C}$ 위의 계수는 [[rank-nullity-over-a-field|체 위의 계수]]이다. $p_M = \det(XI_k - M)$과 $q_{A,B}$는 [[controllable-decomposition|제어가능한 부분의 분해]]의 모닉 다항식이다.

[[linear-control-system|선형 제어계]] $(A^T, C^T)$를 $(A, C)$의 **쌍대계**(dual system)라 한다. 그 제어의 값은 $\mathbb{R}^p$에 든다.

다음이 성립한다.

1. (행렬과 부분공간) $\mathcal{O}(A, C) = \mathcal{K}(A^T, C^T)^T$이고, 모든 양수 $T$에서 $M_T$는 $(A^T, C^T)$의 시간 $T$의 [[controllability-gramian|제어가능성 그람 행렬]]이다. 또 $\mathcal{N}(A, C) = \mathcal{R}(A^T, C^T)^\perp$이고 $\dim \mathcal{N}(A, C) + \dim \mathcal{R}(A^T, C^T) = n$이다.
2. (쌍대성) $(A, C)$가 관측가능한 것은 정확히 $(A^T, C^T)$가 제어가능할 때이다. $B$가 $n \times m$ 행렬($m$은 자연수)이면, $(A, B)$가 제어가능한 것은 정확히 $(A^T, B^T)$가 관측가능할 때이다.
3. (하우터스 판정) 다음 셋은 서로 같다.
   - (i) $(A, C)$는 관측가능하다.
   - (ii) $v \in \mathbb{C}^n$과 $\lambda \in \mathbb{C}$가 $\iota(A)v = \lambda v$와 $\iota(C)v = 0$을 만족하면 $v = 0$이다.
   - (iii) 모든 $\lambda \in \mathbb{C}$에서 $(n + p) \times n$ 행렬 $\begin{pmatrix} \lambda I_n - \iota(A) \\ \iota(C) \end{pmatrix}$의 $\mathbb{C}$ 위의 계수는 $n$이다.
4. (관측할 수 없는 고윳값) $q = q_{A^T, C^T}$라 하자. $q$는 차수가 $\dim \mathcal{N}(A, C)$인 모닉 다항식이고 $p_A$를 나눈다. $\lambda \in \mathbb{C}$가 $q$의 [[factorization-of-real-polynomials|복소수 근]]인 것은 정확히 $\iota(A)v = \lambda v$이고 $\iota(C)v = 0$인 $v \ne 0$이 $\mathbb{C}^n$에 있을 때이다. 이런 $\lambda$를 $(A, C)$의 **관측할 수 없는 고윳값**(unobservable eigenvalue)이라 한다.
5. (분해) $s = \dim \mathcal{N}(A, C)$이고 $1 \le s < n$이라 하자. [[invertible-matrix|가역]]인 $n \times n$ 행렬 $P$의 마지막 $s$개의 열이 $\mathcal{N}(A, C)$의 [[basis|기저]]이면
   $$
   \begin{aligned}
   P^{-1}AP &= \begin{pmatrix} A_1 & O \\ A_{21} & A_2 \end{pmatrix}, \\
   CP &= \begin{pmatrix} C_1 & O \end{pmatrix}
   \end{aligned}
   $$
   이다. 여기서 $A_1$은 $(n - s) \times (n - s)$, $A_2$는 $s \times s$, $C_1$은 $p \times (n - s)$ 행렬이다. 이때 $(A_1, C_1)$은 관측가능하고 $p_{A_2} = q_{A^T, C^T}$, $p_A = p_{A_1}p_{A_2}$이다. 이런 $P$는 있다.
:::

:::english
Let $A$ be a real $n \times n$ matrix and $C$ a real $p \times n$ matrix. The linear control system $(A^T, C^T)$ is the **dual system** of $(A, C)$. Here $\iota$ denotes passing to complex entries, $p_M = \det(XI - M)$, and $q_{A,B}$ is the monic polynomial of the uncontrollable part of $(A, B)$.

1. (Matrices and subspaces) $\mathcal{O}(A, C) = \mathcal{K}(A^T, C^T)^T$, and $M_T$ is the controllability Gramian of $(A^T, C^T)$ in time $T$. Moreover $\mathcal{N}(A, C) = \mathcal{R}(A^T, C^T)^\perp$ and the dimensions of $\mathcal{N}(A, C)$ and $\mathcal{R}(A^T, C^T)$ add up to $n$.
2. (Duality) $(A, C)$ is observable exactly when $(A^T, C^T)$ is controllable. If $B$ is a real $n \times m$ matrix, $(A, B)$ is controllable exactly when $(A^T, B^T)$ is observable.
3. (Hautus test) The following are equivalent: (i) $(A, C)$ is observable; (ii) if $v \in \mathbb{C}^n$ and $\lambda \in \mathbb{C}$ satisfy $\iota(A)v = \lambda v$ and $\iota(C)v = 0$, then $v = 0$; (iii) for every $\lambda \in \mathbb{C}$ the matrix obtained by placing $\lambda I_n - \iota(A)$ above $\iota(C)$ has rank $n$ over $\mathbb{C}$.
4. (Unobservable eigenvalues) The monic polynomial $q = q_{A^T, C^T}$ has degree $\dim \mathcal{N}(A, C)$ and divides $p_A$. A complex number $\lambda$ is a root of $q$ exactly when some $v \ne 0$ in $\mathbb{C}^n$ satisfies $\iota(A)v = \lambda v$ and $\iota(C)v = 0$; such $\lambda$ is called an **unobservable eigenvalue** of $(A, C)$.
5. (Decomposition) Let $s = \dim \mathcal{N}(A, C)$ with $1 \le s < n$. If the last $s$ columns of an invertible matrix $P$ form a basis of $\mathcal{N}(A, C)$, then $P^{-1}AP$ is block lower triangular with diagonal blocks $A_1$ (of size $n - s$) and $A_2$ (of size $s$), and $CP = (C_1 \;\; O)$. The pair $(A_1, C_1)$ is observable, $p_{A_2} = q_{A^T, C^T}$ and $p_A = p_{A_1}p_{A_2}$. Such a $P$ exists.
:::

## 직관

필름 사진의 음화와 양화를 떠올려 봅시다. 한 장을 뒤집으면 다른 장이 되고, 한 장에서 알아낸 윤곽은 다른 장에서도 윤곽입니다. 입력을 가진 계와 출력을 가진 계도 이런 사이입니다. 뒤집는 일은 행렬을 전치하는 것입니다.

입력은 $B$의 열을 통해 상태로 들어오고, 상태는 $C$의 행을 통해 출력으로 나갑니다. 전치하면 행과 열이 바뀌므로 들어오는 길과 나가는 길이 바뀝니다. 그래서 "닿을 수 있는 방향이 모자란다"는 말은 전치한 계에서 "보이지 않는 방향이 있다"는 말이 됩니다. (1)의 $\mathcal{N}(A, C) = \mathcal{R}(A^T, C^T)^\perp$이 이것을 적은 식입니다.

이 대응 덕분에 제어가능성의 정리마다 관측가능성의 정리가 하나씩 따라옵니다. (3)은 하우터스 판정을, (5)는 제어가능한 부분의 분해를 뒤집은 것입니다. 다만 (3)에서는 $A^T$가 아니라 $A$의 고유벡터를 봅니다. 고윳값이 실수일 때 고유벡터 $v$에서 출발한 상태는 $v$의 배수로만 움직이므로, 처음에 $Cv = 0$이면 끝까지 출력이 $0$입니다.

## 증명

:::idea
$(A^T, C^T)$에 제어가능성의 정리를 쓴다. (5)는 $\mathcal{N}$이 $A$-불변이고 $C$가 $\mathcal{N}$에서 $0$인 것을 블록으로 읽고, 그 식을 전치해 제어가능한 부분의 분해와 비교한다.
:::

:::hint
(5)의 두 식을 전치하면 $(A^T, C^T)$를 어떤 가역행렬로 좌표변환한 꼴이 되는가?
:::

:::proof
"칼만 (n)"은 [[kalman-rank-condition|칼만의 계수 조건]]의 번호, "관측 (n)"은 [[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 번호, "하우터스 (n)"은 [[hautus-test|하우터스 판정]]의 번호, "분해 (n)"은 [[controllable-decomposition|제어가능한 부분의 분해]]의 번호이다.

**(1)** $\mathcal{K}(A^T, C^T)$는 $C^T$, $A^TC^T$, …, $(A^T)^{n-1}C^T$의 열을 늘어놓은 것이고 $\bigl((A^T)^kC^T\bigr)^T = CA^k$이므로, 그 전치는 $CA^k$의 행을 쌓은 $\mathcal{O}(A, C)$이다. $M_T$에 대한 말은 $(A^T)^T = A$, $(C^T)^T = C$와 두 그람 행렬의 정의에서 나온다. 칼만 (1)의 (i)을 $(A^T, C^T)$에 쓰면, $w \in \mathcal{R}(A^T, C^T)^\perp$인 것은 정확히 $0 \le k \le n - 1$인 모든 $k$에서 $CA^kw = 0$일 때이고, 관측 (2)에 의해 이것은 $w \in \mathcal{N}(A, C)$와 같다. 차원의 등식은 직교 여공간의 (4)이다.

**(2)** 관측 (3)에 의해 $(A, C)$가 관측가능한 것은 정확히 $\dim \mathcal{N}(A, C) = 0$일 때이고, (1)에 의해 이것은 $\dim \mathcal{R}(A^T, C^T) = n$, 곧 $\mathcal{K}(A^T, C^T)$의 계수가 $n$인 것과 같다. 칼만 (2)에 의해 이것은 $(A^T, C^T)$가 제어가능하다는 것이다. 둘째 문장은 첫째 문장의 $(A, C)$에 $(A^T, B^T)$를 넣은 것이다.

**(3)** (i)은 (2)에 의해 $(A^T, C^T)$가 제어가능한 것이다. 하우터스 (1)의 (iv)를 $(A^T, C^T)$에 쓰면 이것은 (ii)와 같다. $\lambda$를 정하고 (iii)의 행렬을 $N$이라 하면, $v \in \mathbb{C}^n$에서 $Nv = 0$인 것은 정확히 $\iota(A)v = \lambda v$이고 $\iota(C)v = 0$일 때이다. [[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (3)에 의해 $N$의 계수가 $n$인 것은 정확히 이런 $v$가 $0$뿐일 때이므로, (ii)와 (iii)은 같다.

**(4)** 분해 (3)에 의해 $q$는 $p_{A^T}$를 나누고 차수는 $n - \dim \mathcal{R}(A^T, C^T)$이다. 이 차수는 (1)에 의해 $\dim \mathcal{N}(A, C)$이다. [[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (4)에 의해 $p_{A^T} = \det\bigl((XI_n - A)^T\bigr) = p_A$이다. 분해 (4)와 하우터스 (2)를 $(A^T, C^T)$에 쓰면, $\lambda$가 $q$의 복소수 근인 것은 정확히 $\iota(A)v = \lambda v$이고 $\iota(C)v = 0$인 $v \ne 0$이 있을 때이다.

**(5)** [[extension-to-a-basis|일차독립인 열을 기저로 늘리기]]의 (2)로 $\mathcal{N} = \mathcal{N}(A, C)$의 기저를 $\mathbb{R}^n$의 기저로 늘리고, $\mathcal{N}$의 기저를 뒤에 오게 다시 늘어놓으면 이런 $P$를 얻는다. $P$의 열을 $b_1, \dots, b_n$이라 하자. $k > n - s$이면 관측 (2)의 (ii)에 의해 $Ab_k \in \mathcal{N}$이고 $Cb_k = 0$이다. 그래서 $P^{-1}AP$의 $k$번째 열 $P^{-1}Ab_k$는 처음 $n - s$개의 성분이 $0$이고 $CP$의 $k$번째 열은 $0$이다. 이것이 두 블록의 꼴이다.

$(A_1, C_1)$이 관측가능함을 보이자. $v \in \mathbb{R}^{n-s}$가 $\mathcal{N}(A_1, C_1)$의 원소라 하고, $v$ 뒤에 $0$을 $s$개 붙인 벡터를 $\hat{v} \in \mathbb{R}^n$이라 하자. 블록 아래삼각행렬의 거듭제곱의 왼쪽 위 블록은 $A_1$의 거듭제곱이고 오른쪽 위 블록은 $O$이므로([[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (1)의 (iii)), $0$ 이상인 모든 정수 $k$에서
$$
\begin{aligned}
CA^kP\hat{v} &= CP(P^{-1}AP)^k\hat{v} \\
&= C_1A_1^kv = 0
\end{aligned}
$$
이다. 마지막 등식은 관측 (2)의 (i)이다. 따라서 $P\hat{v} \in \mathcal{N}$이고 $P\hat{v}$는 $b_{n-s+1}, \dots, b_n$의 일차결합이다. $P\hat{v}$는 $b_1, \dots, b_{n-s}$의 일차결합이기도 하므로 $b_1, \dots, b_n$의 일차독립에 의해 $v = 0$이다. 관측가능성의 (2)에 의해 $(A_1, C_1)$은 관측가능하다.

$Q = (P^T)^{-1}$로 두면 $Q^{-1}A^TQ = (P^{-1}AP)^T$이고 $Q^{-1}C^T = (CP)^T$이므로
$$
\begin{aligned}
Q^{-1}A^TQ &= \begin{pmatrix} A_1^T & A_{21}^T \\ O & A_2^T \end{pmatrix}, \\
Q^{-1}C^T &= \begin{pmatrix} C_1^T \\ O \end{pmatrix}
\end{aligned}
$$
이다. $\dim \mathcal{R}(A^T, C^T) = n - s$이므로 $Q$는 $(A^T, C^T)$를 제어가능한 부분과 나머지로 나눈다. 분해 (2)에 의해 $Q$의 처음 $n - s$개의 열은 $\mathcal{R}(A^T, C^T)$의 기저이고, 분해 (3)에 의해 $q_{A^T, C^T} = p_{A_2^T} = p_{A_2}$이고 $p_{A^T} = p_{A_1^T}p_{A_2^T}$이다. 전치해도 $p$는 같으므로 $p_A = p_{A_1}p_{A_2}$이다.
:::

## 예시와 반례

:::example[속도만 재는 수레를 뒤집어 보기]
$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $C = \begin{pmatrix} 0 & 1 \end{pmatrix}$의 쌍대계는
$$
\begin{aligned}
A^T &= \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}, \\
C^T &= \begin{pmatrix} 0 \\ 1 \end{pmatrix}
\end{aligned}
$$
입니다. $A^TC^T = 0$이므로 $\mathcal{R}(A^T, C^T)$는 $e_2$의 배수 전체이고 쌍대계는 제어가능하지 않습니다. 직교 여공간은 $e_1$의 배수 전체이고, 이것이 $(A, C)$의 관측할 수 없는 부분공간입니다. $Ae_1 = 0$이고 $Ce_1 = 0$이므로 관측할 수 없는 고윳값은 $0$입니다.
:::

:::counterexample[같은 $A$에서 제어가능성과 관측가능성은 따로이다]
$A = \operatorname{diag}(1, 2)$, $B = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$, $C = \begin{pmatrix} 1 & 0 \end{pmatrix}$이면 $(A, B)$는 제어가능하지만 $Ae_2 = 2e_2$이고 $Ce_2 = 0$이므로 $(A, C)$는 관측가능하지 않습니다. 쌍대성은 $(A, C)$와 $(A^T, C^T)$를 비교하는 말이고, 한 계의 $(A, B)$와 $(A, C)$를 비교하는 말이 아닙니다.
:::

:::example[출력 하나로 충분하지 않은 때]
$A = I_n$이고 $n \ge 2$이면 모든 벡터가 고유벡터입니다. $p = 1$이면 $Cv = 0$인 $v \ne 0$이 $\mathbb{R}^n$에 있으므로 $C$가 무엇이든 (3)에 의해 관측가능하지 않습니다.
:::

## 확인 질문

:::check[(3)의 (ii)에서 실수인 $\lambda$와 실벡터 $v$만 살피면 안 되는가?]
안 됩니다. $A$가 $\mathbb{R}^2$를 돌리는 $\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$이고 $C = O$이면 $A$는 실수인 고윳값이 없으므로 실수만 살피면 걸리는 것이 없습니다. 그러나 출력이 늘 $0$이므로 관측가능하지 않습니다. 복소수까지 보면 $v = (1, i)$가 $\iota(A)v = iv$, $\iota(C)v = 0$을 만족합니다.
:::

:::check[(5)에서 $\mathcal{N}(A, C)$의 기저를 앞에 놓으면 무엇이 달라지는가?]
$P^{-1}AP$가 블록 위삼각행렬이 되고 $CP$의 처음 $s$개의 열이 $0$이 됩니다. 관측가능한 부분은 오른쪽 아래 블록으로 갑니다. 블록의 자리만 바뀌고 $p_{A_2}$가 $q_{A^T, C^T}$인 것은 같습니다. 이 항목은 쌍대계의 분해를 그대로 전치한 꼴이 되도록 뒤에 놓았습니다.
:::
