---
title: 고윳값 방법
title_en: The Eigenvalue Method
aliases: [고윳값과 고유벡터로 푸는 상수계수 연립 방정식, 대각화와 행렬 지수, eigenvalue method, diagonalization and the matrix exponential]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30", "15A18"]
level: undergrad
summary: 실행렬 A 의 실고윳값 λ 에 속하는 고유벡터 v 에 대하여 exp(tA)v = exp(λt)v 이고, 곡선 exp(λt)v 는 x′ = Ax 의 해이다. A = S diag(λ₁, …, λₙ) S⁻¹ 이면 exp(tA) = S diag(exp(λ₁t), …, exp(λₙt)) S⁻¹ 이고 해는 정확히 c₁exp(λ₁t)s₁ + ⋯ + cₙexp(λₙt)sₙ 꼴이다. 서로 다른 실고윳값이 n 개이면 늘 이 경우이다.
requires: [real-number-arithmetic, matrix, matrix-vector-product, matrix-product, matrix-product-properties, matrix-over-a-ring, invertible-matrix-over-a-field, eigenvalue-over-a-field, eigenvalue-and-eigenvector, exponential-function, first-order-linear-equation, derivative-rules, curves-and-mean-value-inequality, linear-system-existence-and-uniqueness, fundamental-matrix, matrix-exponential, matrix-exponential-and-jordan-form, constant-coefficient-linear-system]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "3.4절 Eigenvalue method 머리말 (p.140), 3.4.2소절 The eigenvalue method with distinct real eigenvalues, Theorem 3.4.1, Example 3.4.4 (p.142); 3.7절 Multiple eigenvalues, Theorem 3.7.1 (p.162); 3.8.3소절 General matrices, 식 (3.5) (p.172); 3.5절 Exercise 3.5.103 (p.151)과 그 답 (p.451); 3.7.2소절 Defective eigenvalues (p.163)"
    checked: original
    note: "출처는 3.4절 머리말(p.140)에서 x = ve^{λt} 를 x′ = Px 에 넣어 λv = Pv 를 얻는다. 이 항목의 (1)이 그 계산을 거꾸로 한 것이고, 여기서는 exp(tA)v = exp(λt)v 까지 해의 유일성으로 보인다. 출처 Theorem 3.4.1(p.142)은 P 가 서로 다른 실고윳값 n 개를 가지면 일차독립인 고유벡터 n 개가 있고 일반해가 x = c₁v₁e^{λ₁t} + ⋯ + cₙvₙe^{λₙt} 이라고 진술하고, 그 뒤 문장에서 j번째 열이 v_je^{λ_jt} 인 행렬이 대응하는 기본해 행렬이라고 적는다. 이 항목의 (3)과 (2)의 (ii), (iii)이 그것이다. 출처 Theorem 3.7.1(p.162)은 고윳값이 서로 다르지 않아도 일차독립인 고유벡터가 n 개이면 같은 일반해를 진술하고, 이 항목의 (2)가 그 경우를 A = SDS⁻¹ 꼴로 담는다. 출처 3.8.3소절(p.172)은 일차독립인 고유벡터를 열로 하는 E 로 A = EDE⁻¹ 을 얻고 (3.5) e^{tA} = Ee^{tD}E^{−1} 을 적는다. 이 항목의 (2)의 (i)이 그 식이다. 예시 '서로 다른 세 실고윳값을 갖는 3 × 3 행렬'은 출처 Example 3.4.4(p.142; 고윳값 1, 2, 3 인 3 × 3 행렬의 일반해)와 같은 종류의 계산이다. 반례 '고유벡터에서 얻는 해만으로는 모자란 예'의 행렬은 출처 Exercise 3.5.103(p.151)의 x′ = y, y′ = 0 의 행렬과 같고, 출처의 답(p.451)은 그 행렬의 고윳값이 0 뿐이며 일반해가 x = C₁t + C₂, y = C₁ 이라고 적는다. 출처 3.7.2소절(p.163)은 고윳값 3 의 일차독립인 고유벡터가 하나뿐인 2 × 2 행렬에서는 고윳값 방법을 바로 쓸 수 없다고 적는다. 그 반례와 같은 발상이다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.2절 Linear autonomous first-order systems, 식 (3.31)–(3.36) (p.67)"
    checked: original
    note: "출처는 2 × 2 실행렬 A 가 대각화 가능하여 두 고유벡터 u₁, u₂ 를 열로 하는 U 로 U⁻¹AU 가 대각행렬일 때, 좌표를 바꾸어 (3.35) x(t) = U diag(e^{α₁t}, e^{α₂t}) U⁻¹x₀ 와 (3.36) x(t) = y₀,₁e^{α₁t}u₁ + y₀,₂e^{α₂t}u₂ 를 얻는다. 이 항목의 (2)의 (i), (iii)이 n × n 실행렬에서 같은 식이고, (iii)의 계수 S⁻¹φ(0) 이 출처의 y₀ = U⁻¹x₀ 이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(diffyqs 'It turns out' 원문 대조, 일차독립 증명의 u = w = 0 경우, exp(tB) 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이고 $A$는 $n \times n$ 실행렬이다. 실행렬과 그 곱, 행렬 지수 $\exp$는 [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 진술 첫 문단과 같이 쓴다. 동차 방정식 $x' = Ax$와 그 해, 기본해 행렬은 [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 것이고, 구간은 $\mathbb{R}$이다. 실수 $\lambda$가 $A$의 고윳값이라는 것과 $\lambda$에 속하는 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것을 $F = \mathbb{R}$로 쓴 것이고, 그 (9)에 의해 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것과 같다. 대각행렬 $\operatorname{diag}(\lambda_1, \dots, \lambda_n)$은 [[matrix-over-a-ring|환 위의 행렬]]의 것이다. 실수의 지수함수 $\exp$는 [[exponential-function|지수함수]]의 것이다.

1. (고유벡터에서 얻는 해) $\lambda$가 실수이고 $v \in \mathbb{R}^n$이 $Av = \lambda v$를 만족하면, 모든 실수 $t$에서
   $$
   \exp(tA)v = \exp(\lambda t)v
   $$
   이다. $t$에서의 값이 $\exp(\lambda t)v$인 곡선은 $\mathbb{R}$ 위에서 초깃값 문제 $x' = Ax$, $x(0) = v$의 해이다.
2. (대각화) $S$가 가역인 $n \times n$ 실행렬이고 $\lambda_1, \dots, \lambda_n$이 실수의 열이며 $A = S\operatorname{diag}(\lambda_1, \dots, \lambda_n)S^{-1}$이라 하자. $S$의 $k$번째 열을 $s_k$로 쓰고, 실수 $t$마다 대각성분이 차례로 $\exp(\lambda_1 t), \dots, \exp(\lambda_n t)$인 대각행렬을 이 항목에서 $\Lambda_t$로 쓴다.
   - (i) 모든 실수 $t$에서 $\exp(tA) = S\Lambda_tS^{-1}$이다.
   - (ii) $t$에서의 값이 $S\Lambda_t$인 행렬값 함수는 $x' = Ax$의 기본해 행렬이고, 그 $k$번째 열 함수의 $t$에서의 값은 $\exp(\lambda_k t)s_k$이다.
   - (iii) 곡선 $\varphi : \mathbb{R} \to \mathbb{R}^n$이 $x' = Ax$의 해인 것은 정확히 실수 $c_1, \dots, c_n$이 있어 모든 실수 $t$에서
     $$
     \begin{aligned}
     &\varphi(t) \\
     &\ = c_1\exp(\lambda_1 t)s_1 + \cdots \\
     &\quad + c_n\exp(\lambda_n t)s_n
     \end{aligned}
     $$
     일 때이다. 그런 $c_1, \dots, c_n$은 하나뿐이고, $(c_1, \dots, c_n) = S^{-1}\varphi(0)$이다.
3. (서로 다른 실고윳값이 $n$개) $\lambda_1, \dots, \lambda_n$이 서로 다른 실수의 열이고, 모든 $k$에서 $v_k$가 $\lambda_k$에 속하는 $A$의 고유벡터라 하자. $k$번째 열이 $v_k$인 $n \times n$ 실행렬 $S$는 가역이고 $A = S\operatorname{diag}(\lambda_1, \dots, \lambda_n)S^{-1}$이다. 따라서 (2)가 $s_k = v_k$로 성립한다.
:::

:::english
Let $n$ be a natural number and $A$ an $n \times n$ real matrix. Real matrices, their products and the matrix exponential $\exp$ are used as in the first paragraph of the statement of the entry on the derivative of the matrix exponential. The homogeneous equation $x' = Ax$, its solutions and fundamental matrices are those of the entry on linear systems with constant coefficients, with interval $\mathbb{R}$. That a real number $\lambda$ is an eigenvalue of $A$ and eigenvectors belonging to $\lambda$ are those of the entry on eigenvalues over a field with $F = \mathbb{R}$; by its (9) they agree with those of the entry on eigenvalues and eigenvectors. Diagonal matrices $\operatorname{diag}(\lambda_1, \dots, \lambda_n)$ are as in the entry on matrices over a ring. The real exponential function $\exp$ is that of its entry.

1. (Solutions from eigenvectors) If $\lambda$ is a real number and $v \in \mathbb{R}^n$ satisfies $Av = \lambda v$, then for every real number $t$
   $$
   \exp(tA)v = \exp(\lambda t)v.
   $$
   The curve whose value at $t$ is $\exp(\lambda t)v$ is the solution on $\mathbb{R}$ of the initial value problem $x' = Ax$, $x(0) = v$.
2. (Diagonalization) Let $S$ be an invertible $n \times n$ real matrix, $\lambda_1, \dots, \lambda_n$ a sequence of real numbers, and $A = S\operatorname{diag}(\lambda_1, \dots, \lambda_n)S^{-1}$. Write $s_k$ for the $k$-th column of $S$, and, for each real number $t$, write $\Lambda_t$ in this entry for the diagonal matrix whose diagonal entries are $\exp(\lambda_1 t), \dots, \exp(\lambda_n t)$ in order.
   - (i) For every real number $t$, $\exp(tA) = S\Lambda_tS^{-1}$.
   - (ii) The matrix-valued function whose value at $t$ is $S\Lambda_t$ is a fundamental matrix of $x' = Ax$, and the value at $t$ of its $k$-th column function is $\exp(\lambda_k t)s_k$.
   - (iii) A curve $\varphi : \mathbb{R} \to \mathbb{R}^n$ is a solution of $x' = Ax$ exactly when there are real numbers $c_1, \dots, c_n$ such that for every real number $t$
     $$
     \begin{aligned}
     &\varphi(t) \\
     &\ = c_1\exp(\lambda_1 t)s_1 + \cdots \\
     &\quad + c_n\exp(\lambda_n t)s_n.
     \end{aligned}
     $$
     Such $c_1, \dots, c_n$ are unique, and $(c_1, \dots, c_n) = S^{-1}\varphi(0)$.
3. ($n$ distinct real eigenvalues) Let $\lambda_1, \dots, \lambda_n$ be a sequence of distinct real numbers and, for every $k$, let $v_k$ be an eigenvector of $A$ belonging to $\lambda_k$. The $n \times n$ real matrix $S$ whose $k$-th column is $v_k$ is invertible and $A = S\operatorname{diag}(\lambda_1, \dots, \lambda_n)S^{-1}$. Hence (2) holds with $s_k = v_k$.
:::

## 직관

$A$가 고유벡터 $v$에 하는 일은 $\lambda$를 곱하는 것뿐입니다. 그러니 처음 상태가 $v$이면 상태는 늘 $v$의 방향에 머물고, 그 크기만 수의 방정식 $y' = \lambda y$처럼 $\exp(\lambda t)$배가 됩니다. 이것이 (1)입니다. $\lambda > 0$이면 그 방향으로 멀어지고, $\lambda < 0$이면 원점으로 다가가며, $\lambda = 0$이면 $v$에 머뭅니다.

고유벡터로 된 기저가 있으면 아무 처음 상태도 고유벡터들의 일차결합으로 쓸 수 있고, 방정식이 선형이므로 각 조각이 따로 $\exp(\lambda_k t)$배가 됩니다. 이것이 (2)의 (iii)이고, 그 계수가 $S^{-1}\varphi(0)$입니다. 행렬로 쓰면 $\exp(tA)$를 구하는 일이 대각행렬의 지수를 구하는 일로 바뀝니다((2)의 (i)). [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (5)에 의해 (2)의 가정은 정확히 $A$가 실수 위에서 대각화 가능하다는 것이고, 서로 다른 실고윳값이 $n$개이면 늘 그렇습니다(3).

고유벡터로 된 기저가 없으면 이 방법만으로는 해를 다 얻지 못합니다(반례 '고유벡터에서 얻는 해만으로는 모자란 예'). 복소수 고윳값이 있으면 실고유벡터가 모자라는데, 그때는 [[real-solutions-for-complex-eigenvalues|복소수 고윳값에서 얻는 실수 해]]가 실수 해를 줍니다.

## 증명

:::idea
(1)은 곡선 $\exp(\lambda t)v$가 해이고 $t = 0$에서 $v$라는 것을 미분으로 보이고 해의 유일성을 쓴다. (2)는 행렬 지수의 닮음 성질과 대각행렬의 지수, (3)은 서로 다른 고윳값의 고유벡터가 일차독립이라는 것에서 나온다.
:::

:::proof
**(1)** $\lambda$와 $v$가 주어졌다고 하자. [[first-order-linear-equation|1계 선형 방정식]]의 (5)를 $k = \lambda$, $C = 1$, 구간 $\mathbb{R}$로 쓰면 $t$에서의 값이 $\exp(\lambda t)$인 함수 $u$는 $y' = \lambda y$의 해이므로 미분가능하고 모든 $t$에서 $u'(t) = \lambda u(t)$이다. $t$에서의 값이 $\psi(t) = \exp(\lambda t)v$인 곡선 $\psi$의 $j$번째 성분 함수는 $u$의 $v_j$배이므로 [[derivative-rules|미분법]]의 (1)에 의해 미분가능하고 그 미분계수는 $v_j\lambda u(t)$이다. [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 곡선의 미분의 정의에 의해 $\psi$는 미분가능하고
$$
\begin{aligned}
\psi'(t) &= \lambda\exp(\lambda t)v = \exp(\lambda t)(Av) \\
&= A\bigl(\exp(\lambda t)v\bigr) = A\psi(t)
\end{aligned}
$$
이다. 셋째 등식은 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)이다. 또 [[exponential-function|지수함수]]의 (1)에 의해 $\exp(0) = 1$이므로 $\psi(0) = v$이다. 따라서 $\psi$는 $\mathbb{R}$ 위에서 초깃값 문제 $x' = Ax$, $x(0) = v$의 해이다. [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 (2)를 $I = \mathbb{R}$, $t_0 = 0$, $x_0 = v$로 쓰면 이 초깃값 문제의 해는 $t$에서의 값이 $\exp(tA)v$인 곡선 하나뿐이므로, 모든 $t$에서 $\exp(tA)v = \psi(t) = \exp(\lambda t)v$이다.

**(2)** $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$으로 쓴다. 실수 $t$를 정하면 [[matrix-product-properties|행렬의 곱의 성질]]의 스칼라 성질에 의해 $tA = S(tD)S^{-1}$이고, $tD$는 대각성분이 차례로 $t\lambda_1, \dots, t\lambda_n$인 대각행렬이다.

(i) [[matrix-exponential|행렬 지수]]의 (7)의 첫 문장에 의해 $\exp(S(tD)S^{-1}) = S\exp(tD)S^{-1}$이고, [[matrix-exponential-and-jordan-form|행렬 지수와 조르당 꼴]]의 (2)의 (iii)을 $c = t$, $F = \mathbb{R}$로 쓰면 $\exp(tD) = \Lambda_t$이다.

(ii) 이 행렬값 함수를 $X$라 하자. (i)과 결합법칙에 의해 $\exp(tA)S = S\Lambda_tS^{-1}S = S\Lambda_t = X(t)$이다. 상수계수 선형 연립 방정식의 (3)에 의해 $t$에서의 값이 $\exp(tA)$인 행렬값 함수는 기본해 행렬이고 $S$는 가역이므로, [[fundamental-matrix|기본해 행렬]]의 (4)의 (ii)에 의해 $X$는 기본해 행렬이다. [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (5)를 $F = \mathbb{R}$로 쓰면 $A = SDS^{-1}$에서 모든 $k$에서 $As_k = \lambda_k s_k$이다. 행렬의 곱의 정의에 의해 $X(t) = \exp(tA)S$의 $k$번째 열은 $\exp(tA)s_k$이고, (1)에 의해 이것은 $\exp(\lambda_k t)s_k$이다.

(iii) 기본해 행렬의 (4)의 (i)을 (ii)의 $X$로 쓰면, $\varphi$가 해인 것은 정확히 모든 $t$에서 $\varphi(t) = X(t)c$인 $c \in \mathbb{R}^n$이 있을 때이고, 그런 $c$는 하나뿐이며 $c = X(0)^{-1}\varphi(0)$이다. 행렬과 벡터의 곱의 (1)의 행 규칙에 의해 $X(t)c$는 $k$번째 열에 $c_k$를 곱해 더한 것, 곧 $c_1\exp(\lambda_1 t)s_1 + \cdots + c_n\exp(\lambda_n t)s_n$이다. 또 $\exp(0) = 1$이므로 $\Lambda_0 = I_n$, $X(0) = SI_n = S$이고 $c = S^{-1}\varphi(0)$이다.

**(3)** 체 위의 고윳값과 대각화의 (3)의 (ii)를 $F = \mathbb{R}$, $T = T_A$로 쓰면 $v_1, \dots, v_n$은 일차독립이다. 따라서 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)의 (바)에서 (가)로 가는 방향에 의해 $S$는 가역이고, 그 (7)에 의해 이것은 실행렬로서 가역이라는 것과 같다. 모든 $k$에서 $Av_k = \lambda_k v_k$이므로 체 위의 고윳값과 대각화의 (5)에 의해 $A = S\operatorname{diag}(\lambda_1, \dots, \lambda_n)S^{-1}$이다.
:::

## 예시와 반례

:::example[서로 다른 세 실고윳값을 갖는 3 × 3 행렬]
$$
A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -1 \end{pmatrix}
$$
이라 합시다. $e_1$, $(1, 1, 0)$, $e_3$에 $A$를 곱하면 차례로 $e_1$, $(2, 2, 0)$, $-e_3$이므로 이 셋은 서로 다른 실고윳값 $1$, $2$, $-1$에 속하는 고유벡터입니다. 처음 값 $x(0) = (0, 1, 1)$은 $-e_1 + (1, 1, 0) + e_3$이므로 (3)과 (2)의 (iii)에 의해 $\mathbb{R}$ 위의 해는
$$
\begin{aligned}
\varphi(t) &= -\exp(t)e_1 + \exp(2t)(1, 1, 0) \\
&\quad + \exp(-t)e_3
\end{aligned}
$$
곧 $\varphi(t) = \bigl(\exp(2t) - \exp(t),\ \exp(2t),\ \exp(-t)\bigr)$입니다. 직접 확인하면, 첫째 성분의 도함수 $2\exp(2t) - \exp(t)$는 $A\varphi(t)$의 첫째 성분 $\varphi_1(t) + \varphi_2(t)$와 같고, 둘째·셋째 성분의 도함수 $2\exp(2t)$, $-\exp(-t)$도 $2\varphi_2(t)$, $-\varphi_3(t)$와 같습니다.
:::

:::counterexample[고유벡터에서 얻는 해만으로는 모자란 예]
$$
A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}
$$
이면 $Av = \lambda v$는 $v_2 = \lambda v_1$, $0 = \lambda v_2$입니다. $\lambda \ne 0$이면 $v_2 = 0$이고 따라서 $v_1 = 0$이므로, $A$의 고윳값은 $0$뿐이고 고유벡터는 $(v_1, 0)$ ($v_1 \ne 0$) 꼴뿐입니다. (1)이 주는 해 $\exp(0 \cdot t)(v_1, 0) = (v_1, 0)$들을 더해도 둘째 성분은 늘 $0$입니다. 그런데 $t$에서의 값이 $(t, 1)$인 곡선은 도함수가 $(1, 0)$이고 $A(t, 1) = (1, 0)$이므로 해이며, 둘째 성분이 $1$입니다. 따라서 이 $A$는 (2)의 꼴로 쓸 수 없습니다. 쓸 수 있다면 (2)의 (iii)에 의해 모든 해가 고유벡터 $s_k$에서 얻은 해들의 일차결합이어야 하기 때문입니다.
:::

## 확인 질문

:::check[$A = \lambda I_n$이면 (2)의 (i)은 무엇을 말하는가?]
$S = I_n$, 모든 $\lambda_k = \lambda$로 두면 $A = I_n\operatorname{diag}(\lambda, \dots, \lambda)I_n^{-1}$이므로 (2)의 (i)에 의해 $\exp(tA) = \operatorname{diag}(\exp(\lambda t), \dots, \exp(\lambda t)) = \exp(\lambda t)I_n$입니다. 모든 영이 아닌 벡터가 $\lambda$에 속하는 고유벡터이므로, 모든 해가 $\exp(\lambda t)$에 처음 값을 곱한 것입니다.
:::

:::check[$Av = 0$이면 (1)의 해는 무엇인가?]
$\lambda = 0$이므로 $\exp(0 \cdot t) = 1$이고, 해는 값이 늘 $v$인 상수 곡선입니다. 실제로 상수 곡선의 도함수는 $0$이고 $Av = 0$입니다.
:::
