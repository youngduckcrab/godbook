---
title: 기본해 행렬
title_en: Fundamental Matrix
aliases: [기본해 행렬, 행렬해, 주 행렬해, 기본 행렬해, fundamental matrix, fundamental matrix solution, matrix solution, principal matrix solution]
kind: definition
field: ordinary-differential-equations
msc: ["34A30"]
level: undergrad
summary: "동차 선형 연립 방정식 x′ = A(t)x 에서 열마다 해인 행렬값 함수를 행렬해, 열들이 해 공간에서 일차독립인 행렬해를 기본해 행렬이라 한다. 행렬해가 기본해 행렬인 것은 정확히 한 시각에서 행렬식이 0 이 아닐 때이고, 해는 모두 X(t)c 꼴이며, 기본해 행렬끼리는 오른쪽에 가역행렬을 곱해 이어진다. s 에서 단위행렬인 행렬해 Ψ(t, s) 는 X(t)X(s)⁻¹ 이고 Ψ(t, s)Ψ(s, r) = Ψ(t, r) 이며, (t, s) 에 대하여 연속이다."
requires: [real-number-arithmetic, interval, real-function-space, function, mathematical-induction, linear-map, linear-independence, matrix, matrix-vector-product, matrix-product, matrix-product-properties, invertible-matrix, determinant, determinant-of-product, determinant-and-invertibility, continuous-function-on-a-rectangle, curves-and-mean-value-inequality, matrix-valued-functions, linear-system-existence-and-uniqueness, solution-space-of-linear-system, exponential-function, laws-of-exponential-function, derivative, derivative-of-power, chain-rule]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "3.4절 General linear first-order systems, 식 (3.81)–(3.83) 과 그 뒤 문단 (p.81–82), 식 (3.88)–(3.89) (p.82–83), 식 (3.90) 앞뒤 문단 (p.83), 식 (3.78) (p.81); 2.4절 Theorem 2.9 (p.44); 연습문제 3.27, 3.28 (p.85)"
    checked: original
    note: "출처 (3.81)(p.81)은 초깃값이 표준기저 δⱼ 인 해 φ(t, t₀, δⱼ) 를 열로 하는 행렬을 Π(t, t₀) 로 쓰고 principal matrix solution 이라 부르며, (3.83)(p.82)에서 Π̇ = A(t)Π, Π(t₀, t₀) = I 를 적는다. 이 항목의 Ψ(t, s) 가 출처의 Π(t, s) 이다. 이 사이트는 Π 를 곱의 기호로 쓰지 않는다는 약속이 있어 Ψ 로 쓴다. 출처는 그 뒤 문단(p.82)에서 행렬 X(t) 가 Ẋ = A(t)X 를 만족하는 것은 모든 열이 방정식을 만족할 때라고 적는데, 이것이 (1)이다. 출처 (3.88)–(3.89)(p.82–83)의 Π(t, t₁)Π(t₁, t₀) = Π(t, t₀) 와 Π(t, t₀)⁻¹ = Π(t₀, t) 가 (5)의 (iii)이고, 출처는 두 변이 같은 행렬 방정식을 풀고 t = t₁ 에서 같다는 것으로 보인다. 이 항목은 (5)의 (ii)의 식 X(t)X(s)⁻¹ 로 계산한다. 출처 p.83 은 n 개의 해를 열로 하는 행렬해 U(t) 가 det U(t) ≠ 0 일 때 fundamental matrix solution 이라 부르고, U(t)C 도 행렬해이며 Π(t, t₀) = U(t)U(t₀)⁻¹ 라고 적는다. 이 항목은 기본해 행렬을 열의 일차독립으로 정의하고 행렬식이 0 이 아닌 것과 같음을 (2)로 보인다. 출처는 p.81 에서 벡터 a₁, …, aₙ 을 행으로 하는 행렬을 (a₁, …, aₙ) 로 쓰기로 하는데, (3.81)(p.81)과 p.83 의 U(t) = (φ₁(t), …, φₙ(t)) 에서는 해들이 열이다. 이 항목은 해를 열로 놓는다. (6)의 (i)은 출처 2.4절 Theorem 2.9(p.44)가 일반 방정식의 해 φ(t, s, x) 가 한 점 둘레의 콤팩트 집합 I × I × B 위에서 연속이라고 하는 것을, 선형 방정식의 Ψ(t, s) 에서 I × I 전체로 진술한 것이다(Ψ(t, s) 의 j번째 열이 φ(t, s, δⱼ) 이다). 이 항목은 Theorem 2.9 를 쓰지 않고 Ψ(t, s) = X(t)X(s)⁻¹ 의 성분으로 보인다. (6)의 (ii)의 s 에 대한 도함수는 출처 (3.78)(p.81)의 역행렬의 도함수를 (5)의 (ii)의 식에 쓴 것이다. 연습문제 3.27, 3.28(p.85)은 주어진 A(t) 의 Π(t, t₀) 를 구하라는 것이다."
  - ref: lebl-diffyqs
    loc: "3.3절 Linear systems of ODEs, fundamental matrix 의 정의 (p.137), 초깃값의 계산 (p.138); 3.8.4소절 Fundamental matrix solutions (p.173); 연습문제 1.3.102 (p.39), 2.2.12 (p.89)"
    checked: original
    note: "출처 3.3절(p.137)은 일차독립인 해 x⃗₁, …, x⃗ₙ 을 열로 하는 행렬값 함수 X(t) 를 fundamental matrix 또는 fundamental matrix solution 이라 부르고, 일차결합 c₁x⃗₁ + ⋯ + cₙx⃗ₙ 을 X(t)c⃗ 로 쓸 수 있다고 적으며, 가역인 상수 행렬 C 에 대하여 X(t)C 도 기본해 행렬이라고 적는다. 이 항목은 같은 정의를 쓰고, X(t)C 가 기본해 행렬인 것이 정확히 C 가 가역일 때라는 것과 기본해 행렬끼리 그렇게 이어진다는 것을 (4)의 (ii), (iii)으로 진술한다. 출처 p.138 은 초깃값 x⃗(t₀) = b⃗ 를 맞추려고 X(t₀)c⃗ = b⃗ − x⃗_p(t₀) 를 c⃗ 에 대하여 푼다. (4)의 (i)의 c = X(s)⁻¹φ(s) 가 같은 계산이다. 출처 3.8.4소절(p.173)은 상수 행렬 A 의 기본해 행렬 X 에 대하여 e^{tA} = X(t)[X(0)]⁻¹ 이라 적고, 기본해 행렬에 오른쪽에서 가역인 상수 행렬을 곱해도 기본해 행렬이라고 다시 적는다. (5)의 (ii)가 그 식을 계수가 변하는 경우에 Ψ(t, s) 로 쓴 것이다. 예시 '대각인 계수의 기본해 행렬'의 둘째 성분의 방정식 x₂′ = 3t²x₂ 는 출처 연습문제 1.3.102(p.39)의 x′ = 3xt² − 3t² 에서 상수항을 뺀 것이다. 반례 '상수 행렬을 왼쪽에 곱한 행렬해'의 방정식 x₁′ = x₂, x₂′ = 0 은 y″ = 0 을 바꾼 연립이고, 출처 연습문제 2.2.12(p.89)가 y″ = 0 의 일반해를 묻는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(반례 끝 문장의 두 방향, 예시 행렬 재계산). 자기 검토에서 거짓 문장 1건, 경계 경우에서 거짓이던 직관 2건, 되풀이하던 예 1건, 메모 4건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이고, $I$는 구간이며, $A : I \to M_{n \times n}$은 연속인 행렬값 함수이다. 행렬값 함수와 그 미분가능, 도함수, 열 함수 $\mathbf{x}_k$, 역행렬 함수 $X^{-1}$은 [[matrix-valued-functions|행렬값 함수]]의 것이고, 행렬식 $\det$는 [[determinant|행렬식]], 가역과 역행렬은 [[invertible-matrix|가역행렬과 역행렬]]의 것이다. 동차 선형 연립 방정식 $x' = A(t)x$와 그 해는 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 것이고, 해 공간 $S_A$는 [[solution-space-of-linear-system|선형 연립 방정식의 해 공간]]의 것이다.

**행렬해와 기본해 행렬.** 행렬값 함수 $X : I \to M_{n \times n}$이 $x' = A(t)x$의 **행렬해**(matrix solution)라는 것은 정확히 $X$가 $I$에서 미분가능하고 모든 $t \in I$에서 $X'(t) = A(t)X(t)$일 때이다. 행렬해 $X$가 $x' = A(t)x$의 **기본해 행렬**(fundamental matrix)이라는 것은 정확히 $X$의 열 함수 $\mathbf{x}_1, \dots, \mathbf{x}_n$이 $S_A$에서 일차독립일 때이다.

**$s$에서 단위행렬인 행렬해.** $s \in I$이면 아래 (3)에 의해 $X(s) = I_n$인 행렬해 $X$가 정확히 하나 있다. $(t, s) \in I \times I$에서 그 행렬해의 $t$에서의 값을 $\Psi(t, s)$로 쓴다. 계수를 밝힐 때는 $\Psi_A(t, s)$로 쓴다.

다음이 성립한다. 아래에서 $s$, $t$, $r$은 $I$의 원소이다.

1. (열과 행렬해) 행렬값 함수 $X : I \to M_{n \times n}$이 행렬해인 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 열 함수 $\mathbf{x}_k$가 $I$ 위에서 $x' = A(t)x$의 해일 때이다. 행렬해는 연속이다. $X$가 행렬해이고 $c \in \mathbb{R}^n$이면, $t$에서의 값이 $X(t)c$인 곡선은 $I$ 위에서 $x' = A(t)x$의 해이다.
2. (판정) $X$가 행렬해이면 다음 네 조건은 서로 같다. (a) $X$는 기본해 행렬이다. (b) 어떤 $t \in I$에서 $\det X(t) \ne 0$이다. (c) 모든 $t \in I$에서 $\det X(t) \ne 0$이다. (d) 모든 $t \in I$에서 $X(t)$는 가역이다. 이때 $X^{-1}$은 연속이고 미분가능하다.
3. (행렬 초깃값 문제) $M$이 $n \times n$ 행렬이면 $X(s) = M$인 행렬해 $X$가 정확히 하나 있다. 특히 두 행렬해가 어느 한 시각에서 같은 값을 가지면 두 행렬해는 같다.
4. (기본해 행렬로 쓰기) $X$가 기본해 행렬이라 하자.
   - (i) 곡선 $\varphi : I \to \mathbb{R}^n$이 $I$ 위에서 $x' = A(t)x$의 해인 것은 정확히 모든 $t$에서 $\varphi(t) = X(t)c$인 $c \in \mathbb{R}^n$이 있을 때이다. 그런 $c$는 하나뿐이고, 모든 $s \in I$에서 $c = X(s)^{-1}\varphi(s)$이다.
   - (ii) $C$가 $n \times n$ 행렬이면 $XC$는 행렬해이고, $XC$가 기본해 행렬인 것은 정확히 $C$가 가역일 때이다.
   - (iii) $Y$가 행렬해이면 $Y = XC$인 $n \times n$ 행렬 $C$가 정확히 하나 있고, 모든 $s \in I$에서 $C = X(s)^{-1}Y(s)$이다. $Y$가 기본해 행렬인 것은 정확히 이 $C$가 가역일 때이다.
5. ($\Psi$의 성질)
   - (i) $t$에서의 값이 $\Psi(t, s)$인 행렬값 함수는 $\Psi(s, s) = I_n$인 기본해 행렬이다.
   - (ii) $X$가 기본해 행렬이면 $\Psi(t, s) = X(t)X(s)^{-1}$이다.
   - (iii) $\Psi(t, s)\Psi(s, r) = \Psi(t, r)$이다. $\Psi(t, s)$는 가역이고 $\Psi(t, s)^{-1} = \Psi(s, t)$이다.
   - (iv) $x_0 \in \mathbb{R}^n$이면 $I$ 위에서 초깃값 문제 $x' = A(t)x$, $x(s) = x_0$의 해는 $t$에서의 값이 $\Psi(t, s)x_0$인 곡선이다. $M$이 $n \times n$ 행렬이면 $X(s) = M$인 행렬해는 $t$에서의 값이 $\Psi(t, s)M$인 행렬값 함수이다.
6. (두 변수 연속과 미분)
   - (i) 모든 $j$, $k \in \{1, \dots, n\}$에서 $(t, s)$에서의 값이 $\Psi(t, s)$의 $(j, k)$ 성분인 함수 $I \times I \to \mathbb{R}$는 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 뜻으로 연속이다.
   - (ii) $t$를 정하면 $s$에서의 값이 $\Psi(t, s)$인 행렬값 함수 $I \to M_{n \times n}$은 미분가능하고 그 $s$에서의 미분계수는 $-\Psi(t, s)A(s)$이며, 따라서 연속이다. $s$를 정하면 $t$에서의 값이 $\Psi(t, s)$인 행렬값 함수의 $t$에서의 미분계수는 $A(t)\Psi(t, s)$이다.
:::

:::english
$n$ is a natural number, $I$ is an interval, and $A : I \to M_{n \times n}$ is a continuous matrix-valued function. Matrix-valued functions and their differentiability, derivatives, column functions $\mathbf{x}_k$ and the inverse function $X^{-1}$ are those of the entry on matrix-valued functions; the determinant $\det$ is that of its entry, and invertibility and inverse matrices are those of the entry on invertible matrices. The homogeneous linear system $x' = A(t)x$ and its solutions are those of the entry on existence and uniqueness for linear systems, and the solution space $S_A$ is that of the entry on the solution space of a linear system.

**Matrix solutions and fundamental matrices.** A matrix-valued function $X : I \to M_{n \times n}$ is a **matrix solution** of $x' = A(t)x$ exactly when $X$ is differentiable on $I$ and $X'(t) = A(t)X(t)$ for all $t \in I$. A matrix solution $X$ is a **fundamental matrix** of $x' = A(t)x$ exactly when its column functions $\mathbf{x}_1, \dots, \mathbf{x}_n$ are linearly independent in $S_A$.

**The matrix solution equal to the identity at $s$.** If $s \in I$, by (3) below there is exactly one matrix solution $X$ with $X(s) = I_n$. For $(t, s) \in I \times I$ we write $\Psi(t, s)$ for the value at $t$ of that matrix solution, and $\Psi_A(t, s)$ when the coefficient is to be shown.

The following hold. Below, $s$, $t$ and $r$ are elements of $I$.

1. (Columns and matrix solutions) A matrix-valued function $X : I \to M_{n \times n}$ is a matrix solution exactly when for every $k \in \{1, \dots, n\}$ the column function $\mathbf{x}_k$ is a solution of $x' = A(t)x$ on $I$. Matrix solutions are continuous. If $X$ is a matrix solution and $c \in \mathbb{R}^n$, then the curve whose value at $t$ is $X(t)c$ is a solution of $x' = A(t)x$ on $I$.
2. (Test) If $X$ is a matrix solution, the following four conditions are equivalent. (a) $X$ is a fundamental matrix. (b) $\det X(t) \ne 0$ for some $t \in I$. (c) $\det X(t) \ne 0$ for every $t \in I$. (d) $X(t)$ is invertible for every $t \in I$. In that case $X^{-1}$ is continuous and differentiable.
3. (The matrix initial value problem) If $M$ is an $n \times n$ matrix, there is exactly one matrix solution $X$ with $X(s) = M$. In particular, two matrix solutions that take the same value at some time are equal.
4. (Writing with a fundamental matrix) Let $X$ be a fundamental matrix.
   - (i) A curve $\varphi : I \to \mathbb{R}^n$ is a solution of $x' = A(t)x$ on $I$ exactly when there is $c \in \mathbb{R}^n$ with $\varphi(t) = X(t)c$ for all $t$. Such a $c$ is unique, and $c = X(s)^{-1}\varphi(s)$ for every $s \in I$.
   - (ii) If $C$ is an $n \times n$ matrix, then $XC$ is a matrix solution, and $XC$ is a fundamental matrix exactly when $C$ is invertible.
   - (iii) If $Y$ is a matrix solution, there is exactly one $n \times n$ matrix $C$ with $Y = XC$, and $C = X(s)^{-1}Y(s)$ for every $s \in I$. $Y$ is a fundamental matrix exactly when this $C$ is invertible.
5. (Properties of $\Psi$)
   - (i) The matrix-valued function whose value at $t$ is $\Psi(t, s)$ is a fundamental matrix with $\Psi(s, s) = I_n$.
   - (ii) If $X$ is a fundamental matrix, then $\Psi(t, s) = X(t)X(s)^{-1}$.
   - (iii) $\Psi(t, s)\Psi(s, r) = \Psi(t, r)$. $\Psi(t, s)$ is invertible and $\Psi(t, s)^{-1} = \Psi(s, t)$.
   - (iv) If $x_0 \in \mathbb{R}^n$, the solution on $I$ of the initial value problem $x' = A(t)x$, $x(s) = x_0$ is the curve whose value at $t$ is $\Psi(t, s)x_0$. If $M$ is an $n \times n$ matrix, the matrix solution with $X(s) = M$ is the matrix-valued function whose value at $t$ is $\Psi(t, s)M$.
6. (Continuity and differentiation in two variables)
   - (i) For all $j$, $k \in \{1, \dots, n\}$, the function $I \times I \to \mathbb{R}$ whose value at $(t, s)$ is the $(j, k)$ entry of $\Psi(t, s)$ is continuous in the sense of the entry on continuous functions on a closed rectangle.
   - (ii) For fixed $t$, the matrix-valued function $I \to M_{n \times n}$ whose value at $s$ is $\Psi(t, s)$ is differentiable, its derivative at $s$ is $-\Psi(t, s)A(s)$, and hence it is continuous. For fixed $s$, the derivative at $t$ of the matrix-valued function whose value at $t$ is $\Psi(t, s)$ is $A(t)\Psi(t, s)$.
:::

## 직관

해 공간은 $n$차원이므로 기저가 되는 해 $n$개를 열로 늘어놓으면 모든 해를 한꺼번에 담은 행렬 하나가 됩니다. 그것이 기본해 행렬이고, 해를 하나 고르는 일은 계수 벡터 $c$ 하나를 고르는 일 $X(t)c$가 됩니다. 기저를 바꾸는 것은 계수를 바꾸는 것이므로 기본해 행렬은 오른쪽에 가역행렬을 곱해서만 달라집니다. 왼쪽에 곱하면 각 열이 해라는 성질이 깨질 수 있습니다(아래 반례).

$\Psi(t, s)$는 "시각 $s$의 상태를 시각 $t$의 상태로 옮기는 행렬"입니다. $s$의 상태 $x_0$에서 출발한 해의 $t$에서의 값이 $\Psi(t, s)x_0$이기 때문입니다. $r$에서 $s$로 옮긴 뒤 $s$에서 $t$로 옮기는 것은 $r$에서 $t$로 한 번에 옮기는 것과 같고, 되돌아오는 행렬이 역행렬입니다. $t = s$이면 옮기지 않으므로 $\Psi(s, s) = I_n$입니다.

## 성질의 증명

:::proof
"행렬값 (n)"은 [[matrix-valued-functions|행렬값 함수]]의 번호, "존재 (n)"은 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 번호, "해 공간 (n)"은 [[solution-space-of-linear-system|선형 연립 방정식의 해 공간]]의 번호, "직사각형 (n)"은 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 번호이다. 행렬의 곱의 결합법칙과 $I_n$의 성질은 [[matrix-product-properties]]의 (1), (4)이고, $(PQ)v = P(Qv)$는 [[matrix-product]]의 (1), $I_n v = v$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)이며, 가역행렬 $P$의 $PP^{-1} = P^{-1}P = I_n$은 [[invertible-matrix|가역행렬과 역행렬]]의 (1)이다.

**(1).** 행렬값 (4)의 (i)에 의해 $X$가 $I$에서 미분가능한 것은 정확히 모든 $\mathbf{x}_k$가 $I$에서 미분가능할 때이고, 그때 행렬값 (4)의 (ii)에 의해 시각마다 $X'(t) = A(t)X(t)$인 것은 정확히 모든 $k$에서 $\mathbf{x}_k'(t) = A(t)\mathbf{x}_k(t)$일 때이다. 정의역이 $I \times \mathbb{R}^n$이므로 그래프의 조건은 저절로 성립하고, 첫 문장이 나온다. 행렬해는 미분가능하므로 행렬값 (3)의 끝 문장에 의해 연속이다. $c = (c_1, \dots, c_n)$이면 행렬과 벡터의 곱의 정의에 의해 $X(t)c = c_1\mathbf{x}_1(t) + \cdots + c_n\mathbf{x}_n(t)$이고, 해 공간 (1)에 의해 이것은 $S_A$의 원소 $c_1\mathbf{x}_1 + \cdots + c_n\mathbf{x}_n$(해 공간 (2))의 $t$에서의 값이다. 따라서 그 곡선은 해이다.

**(2).** $X(t)$의 $k$번째 열은 $\mathbf{x}_k(t)$이다. (1)에 의해 열 함수들은 $S_A$의 원소이므로, 해 공간 (4)의 (i)에 의해 (a)는 "어떤 $t$에서 $\mathbf{x}_1(t), \dots, \mathbf{x}_n(t)$가 일차독립"과 같고 "모든 $t$에서 일차독립"과도 같다. [[determinant-and-invertibility|행렬식과 가역성]]의 (3)의 (a)에 의해 $X(t)$의 열들이 일차독립인 것은 정확히 $\det X(t) \ne 0$일 때이므로 (a), (b), (c)가 서로 같다. 같은 항목의 (1)에 의해 (c)와 (d)가 같다. (c)이면 $X$는 연속이므로((1)) 행렬값 (6)의 (i), (ii)에 의해 $X^{-1}$은 연속이고 미분가능하다.

**(3).** *있음.* $\mathbf{m}_1, \dots, \mathbf{m}_n$을 $M$의 열이라 하자. $k$마다 존재 (2)의 (i)에 의해 $I$ 위에서 초깃값 문제 $x' = A(t)x$, $x(s) = \mathbf{m}_k$의 해가 정확히 하나 있으므로, 이 해들은 $k$마다 하나로 정해진 곡선의 열 $\varphi_1, \dots, \varphi_n$이다. 행렬값 (4)의 (iii)에 의해 $k$번째 열 함수가 $\varphi_k$인 행렬값 함수 $X$가 있고, (1)에 의해 $X$는 행렬해이다. $X(s)$의 $k$번째 열은 $\varphi_k(s) = \mathbf{m}_k$이므로 [[matrix|행렬]]의 (3)에 의해 $X(s) = M$이다.

*하나뿐.* $X$, $Y$가 행렬해이고 $X(s) = Y(s)$이면, $k$마다 $\mathbf{x}_k$와 $\mathbf{y}_k$는 (1)에 의해 $I$ 위의 해이고 $s$에서 같은 값을 가지므로 존재 (2)의 (ii)의 끝 문장에 의해 같다. 시각마다 열이 모두 같으므로 행렬의 (3)에 의해 $X = Y$이다. 끝 문장은 이것을 그 시각에 쓴 것이다.

**(4).** (2)에 의해 모든 $s$에서 $X(s)$는 가역이다.

(i) $\varphi$가 해이고 $s \in I$라 하자. $c = X(s)^{-1}\varphi(s)$로 두면 (1)에 의해 $t$에서의 값이 $X(t)c$인 곡선 $\psi$는 해이고, $\psi(s) = X(s)\bigl(X(s)^{-1}\varphi(s)\bigr) = (X(s)X(s)^{-1})\varphi(s) = \varphi(s)$이다. 존재 (2)의 (ii)의 끝 문장에 의해 $\psi = \varphi$이다. 거꾸로 $\varphi(t) = X(t)c$이면 (1)에 의해 $\varphi$는 해이다. $c$가 그런 벡터이면 $s$에서 $\varphi(s) = X(s)c$이므로 $X(s)^{-1}\varphi(s) = (X(s)^{-1}X(s))c = c$이다. 따라서 $c$는 하나뿐이고 모든 $s$에서 $X(s)^{-1}\varphi(s)$와 같다.

(ii) 행렬값 (3)의 $(AQ)'(t) = A'(t)Q$에 의해 $XC$는 미분가능하고 $(XC)'(t) = X'(t)C = (A(t)X(t))C = A(t)(X(t)C)$이므로 행렬해이다. [[determinant-of-product|곱의 행렬식]]의 (1)에 의해 $\det(X(t)C) = \det X(t) \cdot \det C$이고 $\det X(t) \ne 0$이므로, [[real-number-arithmetic|실수의 계산 법칙]]의 (K9), (K10)에 의해 $\det(X(t)C) \ne 0$인 것은 정확히 $\det C \ne 0$일 때이다. (2)와 행렬식과 가역성의 (1)에 의해 $XC$가 기본해 행렬인 것은 정확히 $C$가 가역일 때이다.

(iii) $s \in I$이고 $C = X(s)^{-1}Y(s)$라 하자. (ii)에 의해 $XC$는 행렬해이고 $X(s)C = Y(s)$이므로 (3)에 의해 $Y = XC$이다. $Y = XC'$이기도 하면 아무 $s'$에서 $X(s')C = X(s')C'$이고 왼쪽에 $X(s')^{-1}$을 곱하면 $C = C'$이다. 그래서 $C$는 하나뿐이고 $s$를 바꾸어도 같은 행렬이다. 끝 문장은 (ii)이다.

**(5).** (i) (3)을 $M = I_n$에 쓰면 $t$에서의 값이 $\Psi(t, s)$인 행렬값 함수는 행렬해이고 $\Psi(s, s) = I_n$이다. [[determinant|행렬식]]의 (1)의 (iii)에 의해 $\det I_n = 1 \ne 0$이므로 (2)에 의해 기본해 행렬이다. 이 함수가 하나로 정해지고 $(t, s)$마다 값이 정해지므로 $\Psi$는 [[real-function-space|실숫값 함수의 공간]]의 (G)에 의해 $I \times I$ 위의 함수이다.

(ii) (4)의 (ii)에 의해 $t$에서의 값이 $X(t)X(s)^{-1}$인 행렬값 함수는 행렬해이고 $s$에서의 값이 $I_n$이므로, (3)에 의해 (i)의 행렬해와 같다.

(iii) (i)에 의해 기본해 행렬 $X$가 있다. (ii)에 의해
$$
\begin{aligned}
&\Psi(t, s)\Psi(s, r) \\
&\quad = X(t)X(s)^{-1}X(s)X(r)^{-1} \\
&\quad = X(t)X(r)^{-1} = \Psi(t, r)
\end{aligned}
$$
이다. 이 식에서 $r = t$로 두면 $\Psi(t, s)\Psi(s, t) = \Psi(t, t) = I_n$이고, $t$와 $s$를 바꾸면 $\Psi(s, t)\Psi(t, s) = I_n$이다. 가역의 정의에 의해 $\Psi(t, s)$는 가역이고 역행렬은 $\Psi(s, t)$이다.

(iv) (1)에 의해 $t$에서의 값이 $\Psi(t, s)x_0$인 곡선은 해이고 $s$에서의 값은 $I_n x_0 = x_0$이므로, 존재 (2)의 (i)의 유일성에 의해 그 초깃값 문제의 해이다. (4)의 (ii)에 의해 $t$에서의 값이 $\Psi(t, s)M$인 행렬값 함수는 행렬해이고 $s$에서의 값은 $M$이므로, (3)에 의해 $X(s) = M$인 행렬해이다.

**(6).** $I$의 원소 $s_0$을 하나 정하고, $t$에서의 값이 $\Psi(t, s_0)$인 기본해 행렬을 $X$, $Y = X^{-1}$이라 하자. (2)에 의해 $Y$는 연속이고 미분가능하며, (5)의 (ii)에 의해 모든 $t$, $s$에서 $\Psi(t, s) = X(t)Y(s)$이다.

(i) [[matrix-product]]의 (2)에 의해 $\Psi(t, s)$의 $(j, k)$ 성분은 $l$번째 항이 $x_{j,l}(t)y_{l,k}(s)$인 길이 $n$인 실수의 열의 합이다. $l$마다 $(t, s)$에서의 값이 $x_{j,l}(t)$인 함수와 $y_{l,k}(s)$인 함수는 성분 함수 $x_{j,l}$, $y_{l,k}$가 연속이므로 직사각형 (2)의 (i)에 의해 연속이고, 그 곱은 직사각형 (2)의 (ii)에 의해 연속이다. 항이 연속인 함수의 열의 합은 항의 개수에 대한 [[mathematical-induction|수학적 귀납법]]으로 연속이다. 항이 없으면 값이 $0$인 상수함수이고(직사각형 (2)의 (i)), 처음 $m$개의 합이 연속이면 거기에 다음 항을 더한 것은 직사각형 (2)의 (ii)에 의해 연속이다.

(ii) $t$를 정하고 $P = X(t)$라 하자. $s$에서의 값이 $\Psi(t, s)$인 행렬값 함수는 $PY$이다. 행렬값 (3)의 $(PA)'(s) = PA'(s)$와 행렬값 (6)의 (ii)에 의해 이 함수는 미분가능하고
$$
\begin{aligned}
&(PY)'(s) \\
&\quad = -X(t)X(s)^{-1}X'(s)X(s)^{-1} \\
&\quad = -X(t)X(s)^{-1}A(s) \\
&\qquad \cdot X(s)X(s)^{-1} \\
&\quad = -\Psi(t, s)A(s)
\end{aligned}
$$
이다. 미분가능한 행렬값 함수는 행렬값 (3)의 끝 문장에 의해 연속이다. 뒤 문장은 (5)의 (i)과 행렬해의 정의이다. $\blacksquare$
:::

## 예시와 반례

:::example[대각인 계수의 기본해 행렬]
$I = \mathbb{R}$, $n = 2$이고
$$
A(t) = \begin{pmatrix} 1 & 0 \\ 0 & 3t^2 \end{pmatrix}
$$
라 합시다. 방정식은 $x_1' = x_1$, $x_2' = 3t^2x_2$입니다.
$$
X(t) = \begin{pmatrix} \exp(t) & 0 \\ 0 & \exp(t^3) \end{pmatrix}
$$
은 행렬해입니다. [[exponential-function|지수함수]]의 (3), [[derivative-of-power|거듭제곱의 도함수]]의 (1)과 [[chain-rule|연쇄법칙]]의 (2)에 의해 $X'(t)$의 대각성분은 $\exp(t)$와 $3t^2\exp(t^3)$이고, $A(t)X(t)$의 대각성분도 같으며 나머지 성분은 둘 다 $0$이기 때문입니다. $\det X(0) = 1 \ne 0$이므로 (2)에 의해 기본해 행렬입니다. $X(s)$의 역행렬은 대각성분이 $\exp(-s)$, $\exp(-s^3)$인 대각행렬입니다(곱하면 지수함수의 (5)에 의해 $I_2$). (5)의 (ii)와 [[laws-of-exponential-function|지수함수의 법칙]]의 (2)에 의해
$$
\begin{aligned}
&\Psi(t, s) \\
&\quad = \begin{pmatrix} \exp(t - s) & 0 \\ 0 & \exp(t^3 - s^3) \end{pmatrix}
\end{aligned}
$$
입니다. $C = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$은 $\det C = 1$이므로 가역이고, (4)의 (ii)에 의해 $X(t)C = \begin{pmatrix} \exp(t) & \exp(t) \\ 0 & \exp(t^3) \end{pmatrix}$도 기본해 행렬입니다. 그 둘째 열은 두 해 $(\exp(t), 0)$과 $(0, \exp(t^3))$의 합입니다.
:::

:::counterexample[상수 행렬을 왼쪽에 곱한 행렬해]
$I = \mathbb{R}$, $n = 2$이고 $A(t)$의 값이 모두 $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이라 합시다. $X(t) = \begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}$이면 $X'(t) = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이고 $A(t)X(t)$도 이 행렬이므로 $X$는 행렬해이고, $X(0) = I_2$이므로 $X(t) = \Psi(t, 0)$입니다. 가역행렬 $C = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$을 왼쪽에 곱한 $CX(t) = \begin{pmatrix} 0 & 1 \\ 1 & t \end{pmatrix}$의 도함수는 $\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$인데, $A(t)CX(t) = \begin{pmatrix} 1 & t \\ 0 & 0 \end{pmatrix}$이므로 $CX$는 행렬해가 아닙니다. (4)의 (ii)는 오른쪽에 곱할 때만 말합니다. 오른쪽에 곱한 $X(t)C = \begin{pmatrix} t & 1 \\ 1 & 0 \end{pmatrix}$은 도함수 $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$이 $A(t)X(t)C$와 같습니다.
:::

## 확인 질문

:::check[예시 '대각인 계수의 기본해 행렬'의 방정식에서 $x(1) = (2, 3)$인 해는 무엇인가?]
(5)의 (iv)에 의해 $t$에서의 값이 $\Psi(t, 1)(2, 3)$인 곡선, 곧 $\bigl(2\exp(t - 1),\ 3\exp(t^3 - 1)\bigr)$입니다.
:::

:::check[행렬해 $X$가 $\det X(0) = 0$을 만족하면 $X$는 기본해 행렬일 수 있는가?]
없습니다. (2)에 의해 기본해 행렬이면 모든 시각에서 행렬식이 $0$이 아니어야 합니다. 더 나아가 (2)의 (c)가 성립하지 않으므로 그와 같은 (b)도 성립하지 않고, 곧 $\det X(t)$는 모든 $t$에서 $0$입니다.
:::
