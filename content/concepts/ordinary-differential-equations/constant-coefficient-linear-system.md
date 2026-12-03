---
title: 상수계수 선형 연립 방정식
title_en: Linear Systems with Constant Coefficients
aliases: [상수계수 연립 방정식, 상수계수 선형 연립 미분방정식, x' = Ax, constant coefficient linear system]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30"]
level: undergrad
summary: 계수가 상수 실행렬 A 인 선형 연립 방정식 x′ = Ax 에서 Ψ(t, s) = exp((t − s)A) 이다. 따라서 초깃값 x(t₀) = x₀ 의 해는 exp((t − t₀)A)x₀ 이고, 해는 정확히 exp(tA)c 꼴의 곡선이며, 비동차 방정식 x′ = Ax + g(t) 의 해는 뒤아멜 공식으로 쓰인다.
requires: [interval, matrix, matrix-product, matrix-vector-product, invertible-matrix, matrix-valued-functions, integral-of-vector-valued-function, linear-system-existence-and-uniqueness, fundamental-matrix, variation-of-parameters-for-systems, matrix-exponential, derivative-of-matrix-exponential, properties-of-matrix-exponential, matrix-exponential-and-jordan-form, exponential-function, first-order-linear-equation]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "3.8절 Matrix exponentials, 3.8.1소절 Definition, Theorem 3.8.1 (p.169); 3.8.4소절 Fundamental matrix solutions (p.173); 3.9절 Nonhomogeneous systems, 3.9.1소절 First-order constant-coefficient, 식 (3.6) (p.178), (p.179); 3.8.6소절 Exercises 의 Exercise 3.8.3 (p.175)"
    checked: original
    note: "출처 Theorem 3.8.1 은 x′ = Px 의 일반해가 상수 벡터 c 에 대하여 x = e^{tP}c 이고 x(0) = c 라고 진술한다. 이 항목의 (3)과 (2)의 t₀ = 0 인 경우이다. 출처 3.8.4소절(p.173)은 X 가 아무 기본해 행렬이면 e^{tA} = X(t)[X(0)]^{−1} 이라고 적고, t = 0 에서 단위행렬이 된다는 것과 기본해 행렬에 오른쪽에서 가역행렬을 곱해도 기본해 행렬이라는 것을 근거로 든다. 이 항목의 (4)가 그 식을 시각 s 에서 쓴 것이다. 출처는 3.9.1소절에서 x′(t) + Px(t) = f(t), x(0) = b 의 해를 (3.6) x(t) = e^{−tP}∫_0^t e^{sP}f(s) ds + e^{−tP}b 로 적는다(p.178). 계수의 부호를 바꾸어 A = −P 로 두면 이 항목의 (5)의 둘째 식의 t₀ = 0 인 경우이다. 출처는 같은 소절(p.179)에서 적분인자 방법이 P 가 상수이면 되지만 그렇지 않으면 꼭 되지는 않는다고 적고(P(t) 가 대각행렬이거나 스칼라 함수와 상수 행렬의 곱이면 된다고 덧붙인다), e^{∫P} 의 도함수가 P e^{∫P} 와 다르다고 적는다. 반례 '계수가 시각에 따라 바뀌면 적분의 지수가 해를 주지 않는 예'가 그 상황의 한 예이다. 예시 '대각성분이 같은 2 × 2 위삼각행렬'의 행렬은 출처 Exercise 3.8.3(p.175)의 행렬과 같은 꼴(대각성분이 같고 (2, 1) 성분이 0)이다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.2절 Linear autonomous first-order systems, 식 (3.30) (p.66), 식 (3.47)–(3.48) (p.72); Problem 3.9 (p.72); 3.4절 General linear first-order systems (pp.81–83); 1.3절 First order autonomous equations, 식 (1.20) 뒤 문단 (p.9), Problem 1.8 (p.8)"
    checked: original
    note: "출처는 (3.30)에서 x′ = Ax 의 해가 x(t) = exp(tA)x₀ 이고 exp(tA) 가 초깃값 전체와 해 전체 사이의 동형을 준다고 적는다. 출처는 (3.48)에서 x′ = Ax + g(t), x(0) = x₀ 의 해를 x(t) = exp(tA)x₀ + ∫_0^t exp((t − s)A)g(s) ds 로 적고 뒤아멜 공식(Duhamel's formula)이라 부르며, 직접 계산으로 확인할 수 있고 뒤의 Theorem 3.12 에서 더 일반적인 결과를 증명한다고 적는다. 이 항목의 (5)의 첫째 식이 그것을 처음 시각 t₀ 에서 쓴 것이고, 증명은 선형 연립 방정식의 매개변수 변환으로 한다. 출처는 3.4절(p.81)에서 해가 exp(∫_{t₀}^t A(s) ds)x₀ 이라고 짐작하고 싶지만 행렬의 곱이 교환하지 않아 이 식은 모든 t, s 에서 [A(t), A(s)] = 0 일 때만 초깃값 문제를 푼다고 적고, p.82 의 예에서 A 가 상수이면 Π(t, t₀) = e^{(t − t₀)A} 라고 적는다. 이 항목의 (1)이 그 예이다(출처의 Π 가 이 사이트의 Ψ 이다). 반례 '계수가 시각에 따라 바뀌면 적분의 지수가 해를 주지 않는 예'에서 A(t)A(s) 와 A(s)A(t) 의 (1, 3) 성분은 차례로 t 와 s 이다. 출처는 p.83 에서 기본해 행렬 U 로 Π(t, t₀) = U(t)U(t₀)^{−1} 을 얻는다고 적는다. 이 항목의 (4)가 같은 식이다. 예시 '대각성분이 같은 2 × 2 위삼각행렬'의 행렬은 출처 Problem 3.9 (i)(p.72)의 행렬(첫째 행 (2, 1), 둘째 행 (0, 2))과 같은 꼴이다. 출처 1.3절(p.9)과 Problem 1.8(p.8)은 자율 방정식의 해를 시각으로 옮겨도 해라는 것을 적거나 묻는다. 확인 질문 '$\\varphi$가 $\\mathbb{R}$ 위에서 $x' = Ax$의 해이고 $h$가 실수이면, $t$에서의 값이 $\\varphi(t + h)$인 곡선도 해인가?'는 그 사실을 상수계수 연립 방정식에서 묻는다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(A = O, tr A < 0 경계, 교환 법칙의 유일성 증명 경로). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이고 $A$는 $n \times n$ 실행렬이며 $I$는 구간이다. 실행렬, 그 곱, 행렬 지수 $\exp$와 $E_A$는 [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 것이다. 값이 $A$인 상수 행렬값 함수 $I \to M_{n \times n}$은 [[matrix-valued-functions|행렬값 함수]]의 (2)에 의해 연속이고, 이 함수를 계수로 한 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 동차 방정식을 $x' = Ax$로 쓴다. 연속인 곡선 $g : I \to \mathbb{R}^n$에 대하여 같은 계수로 정한 방정식을 $x' = Ax + g(t)$로 쓴다. 이런 방정식을 **상수계수**(constant coefficient) 선형 연립 방정식이라 한다. 행렬해, 기본해 행렬과 $I$ 위의 $\Psi(t, s)$는 [[fundamental-matrix|기본해 행렬]]의 것을 $x' = Ax$에 대하여 쓴 것이다. 곡선의 적분은 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 것이다.

1. ($\Psi$는 행렬 지수) $I$의 모든 원소 $t$, $s$에서
   $$
   \Psi(t, s) = \exp((t - s)A)
   $$
   이다. 특히 $0 \in I$이면 모든 $t \in I$에서 $\Psi(t, 0) = \exp(tA)$이다. $I = \mathbb{R}$이면 모든 실수 $t$, $s$에서 $\Psi(t, s) = \Psi(t - s, 0)$이다.
2. (초깃값 문제) $t_0 \in I$이고 $x_0 \in \mathbb{R}^n$이면, $t \in I$에서의 값이 $\exp((t - t_0)A)x_0$인 곡선은 $I$ 위에서 초깃값 문제 $x' = Ax$, $x(t_0) = x_0$의 하나뿐인 해이다. $I'$이 구간이고 $t_0 \in I' \subseteq I$이면 $I'$ 위의 해는 이 곡선을 $I'$로 제한한 것뿐이다.
3. (해 전체) $t \in I$에서의 값이 $\exp(tA)$인 행렬값 함수 $I \to M_{n \times n}$은 $x' = Ax$의 기본해 행렬이다. 곡선 $\varphi : I \to \mathbb{R}^n$이 $I$ 위에서 $x' = Ax$의 해인 것은 정확히 모든 $t \in I$에서 $\varphi(t) = \exp(tA)c$인 $c \in \mathbb{R}^n$이 있을 때이다. 그런 $c$는 하나뿐이고, $I$의 모든 원소 $s$에서 $c = \exp(-sA)\varphi(s)$이다.
4. (아무 기본해 행렬로) $X$가 $x' = Ax$의 기본해 행렬이면 $I$의 모든 원소 $t$, $s$에서 $\exp((t - s)A) = X(t)X(s)^{-1}$이다.
5. (뒤아멜 공식) $g : I \to \mathbb{R}^n$이 연속인 곡선이고 $t_0 \in I$, $x_0 \in \mathbb{R}^n$이라 하자. $t \in I$에서의 값이
   $$
   \begin{aligned}
   &\varphi(t) = \exp((t - t_0)A)x_0 \\
   &\quad + \int_{t_0}^{t} \exp((t - s)A)g(s)\,ds
   \end{aligned}
   $$
   인 곡선 $\varphi : I \to \mathbb{R}^n$은 $I$ 위에서 초깃값 문제 $x' = Ax + g(t)$, $x(t_0) = x_0$의 하나뿐인 해이다. 또 모든 $t \in I$에서
   $$
   \begin{aligned}
   \varphi(t) &= \exp(tA)\bigl(\exp(-t_0A)x_0 \\
   &\quad + \int_{t_0}^{t} \exp(-sA)g(s)\,ds\bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$ be a natural number, $A$ an $n \times n$ real matrix and $I$ an interval. Real matrices, their products, the matrix exponential $\exp$ and $E_A$ are as in the entry on the derivative of the matrix exponential. The constant matrix-valued function $I \to M_{n \times n}$ with value $A$ is continuous by (2) of the entry on matrix-valued functions, and the homogeneous equation of the entry on existence and uniqueness for linear systems with this function as coefficient is written $x' = Ax$. For a continuous curve $g : I \to \mathbb{R}^n$, the equation with the same coefficient is written $x' = Ax + g(t)$. Such equations are called linear systems with **constant coefficients**. Matrix solutions, fundamental matrices and $\Psi(t, s)$ on $I$ are those of the entry on fundamental matrices, taken for $x' = Ax$. Integrals of curves are those of the entry on integrals of vector-valued functions.

1. ($\Psi$ is a matrix exponential) For all elements $t$, $s$ of $I$
   $$
   \Psi(t, s) = \exp((t - s)A).
   $$
   In particular, if $0 \in I$ then $\Psi(t, 0) = \exp(tA)$ for every $t \in I$. If $I = \mathbb{R}$, then $\Psi(t, s) = \Psi(t - s, 0)$ for all real numbers $t$, $s$.
2. (Initial value problem) If $t_0 \in I$ and $x_0 \in \mathbb{R}^n$, the curve whose value at $t \in I$ is $\exp((t - t_0)A)x_0$ is the only solution on $I$ of the initial value problem $x' = Ax$, $x(t_0) = x_0$. If $I'$ is an interval with $t_0 \in I' \subseteq I$, the only solution on $I'$ is the restriction of this curve to $I'$.
3. (All solutions) The matrix-valued function $I \to M_{n \times n}$ whose value at $t \in I$ is $\exp(tA)$ is a fundamental matrix of $x' = Ax$. A curve $\varphi : I \to \mathbb{R}^n$ is a solution of $x' = Ax$ on $I$ exactly when there is $c \in \mathbb{R}^n$ with $\varphi(t) = \exp(tA)c$ for every $t \in I$. Such a $c$ is unique, and $c = \exp(-sA)\varphi(s)$ for every element $s$ of $I$.
4. (With any fundamental matrix) If $X$ is a fundamental matrix of $x' = Ax$, then $\exp((t - s)A) = X(t)X(s)^{-1}$ for all elements $t$, $s$ of $I$.
5. (Duhamel's formula) Let $g : I \to \mathbb{R}^n$ be a continuous curve, $t_0 \in I$ and $x_0 \in \mathbb{R}^n$. The curve $\varphi : I \to \mathbb{R}^n$ whose value at $t \in I$ is
   $$
   \begin{aligned}
   &\varphi(t) = \exp((t - t_0)A)x_0 \\
   &\quad + \int_{t_0}^{t} \exp((t - s)A)g(s)\,ds
   \end{aligned}
   $$
   is the only solution on $I$ of the initial value problem $x' = Ax + g(t)$, $x(t_0) = x_0$. Moreover, for every $t \in I$
   $$
   \begin{aligned}
   \varphi(t) &= \exp(tA)\bigl(\exp(-t_0A)x_0 \\
   &\quad + \int_{t_0}^{t} \exp(-sA)g(s)\,ds\bigr).
   \end{aligned}
   $$
:::

## 직관

[[fundamental-matrix|기본해 행렬]]에서 $\Psi(t, s)$는 시각 $s$의 상태를 시각 $t$의 상태로 옮기는 행렬이었습니다. 계수가 시각에 따라 바뀌면 이 행렬을 식으로 쓰기 어렵지만, 계수가 상수이면 $\Psi(t, s) = \exp((t - s)A)$라는 식이 있다는 것이 (1)입니다. 이 식은 $t - s$에만 기대므로, 계수가 상수인 방정식에서는 언제 출발하는지가 중요하지 않고 얼마나 흘렀는지만 중요합니다. 1계 선형 방정식 $y' = ky$의 해가 $y_0\exp(k(x - x_0))$인 것([[first-order-linear-equation|1계 선형 방정식]]의 (5))을 $n$개의 변수로 넓힌 것입니다.

(1)의 증명은 짧습니다. [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (3)에 의해 $t$의 함수 $\exp((t - s)A)$는 $X' = AX$를 만족하고 $t = s$에서 $I_n$이며, $\Psi(\cdot, s)$는 그런 행렬해 가운데 하나뿐인 것이기 때문입니다. 나머지는 기본해 행렬과 [[variation-of-parameters-for-systems|선형 연립 방정식의 매개변수 변환]]의 진술에 이 식을 넣은 것입니다.

(5)의 둘째 식은 수의 경우의 적분인자 방법과 같은 모양입니다. 양변에 $\exp(-tA)$를 곱하면 $\exp(-tA)\varphi(t)$의 도함수가 $\exp(-tA)g(t)$가 되므로 적분하면 됩니다. 이 방법은 계수가 상수일 때의 것이고, 계수가 시각에 따라 바뀌면 적분의 지수가 해를 주지 않을 수 있습니다(반례 '계수가 시각에 따라 바뀌면 적분의 지수가 해를 주지 않는 예').

## 증명

:::idea
$t$에서의 값이 $\exp((t - s)A)$인 행렬값 함수가 $t = s$에서 $I_n$인 행렬해라는 것을 보이면, $\Psi$가 그런 행렬해로 정의되었으므로 (1)이 나온다. 나머지는 기본해 행렬과 매개변수 변환의 진술에 (1)과 행렬 지수의 성질을 넣는다.
:::

:::proof
아래에서 $x' = Ax$의 계수는 값이 $A$인 상수 행렬값 함수이므로, 기본해 행렬의 진술에서 $A(t)$는 늘 $A$이다.

**(1)** $s \in I$를 정한다. [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (3)에 의해 $t \in I$에서의 값이 $\exp((t - s)A)$인 행렬값 함수 $X$는 $I$의 모든 점에서 미분가능하고 $X'(t) = A\exp((t - s)A) = AX(t)$이며, $s \in I$이므로 $X(s) = I_n$이다. 따라서 $X$는 $x' = Ax$의 행렬해이고 $X(s) = I_n$이다. [[fundamental-matrix|기본해 행렬]]의 진술에서 $\Psi(t, s)$는 $s$에서 $I_n$인 하나뿐인 행렬해의 $t$에서의 값이므로 모든 $t \in I$에서 $\Psi(t, s) = X(t) = \exp((t - s)A)$이다.

$0 \in I$이면 $s = 0$으로 두어 $\Psi(t, 0) = \exp((t - 0)A) = \exp(tA)$이다. $I = \mathbb{R}$이면 $t - s$와 $0$이 $I$의 원소이므로 $\Psi(t - s, 0) = \exp((t - s)A) = \Psi(t, s)$이다.

**(2)** 기본해 행렬의 (5)의 (iv)를 $s = t_0$으로 쓰면, $I$ 위에서 초깃값 문제 $x' = Ax$, $x(t_0) = x_0$의 해는 $t$에서의 값이 $\Psi(t, t_0)x_0$인 곡선이고, (1)에 의해 이것은 $\exp((t - t_0)A)x_0$이다. [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 (2)의 (i)를 $g$의 값이 모두 $0_{\mathbb{R}^n}$인 경우로 쓰면, $I$ 위의 해는 하나뿐이고 $t_0 \in I' \subseteq I$인 구간 $I'$ 위의 해는 그 해를 $I'$로 제한한 것뿐이다.

**(3)** $t \in I$에서의 값이 $\exp(tA)$인 행렬값 함수를 $X$라 하자. 행렬 지수의 미분의 (3)을 $s = 0$으로 쓰면($0$이 $I$의 원소가 아니어도 그 진술의 앞 문장은 쓸 수 있다) $X$는 미분가능하고 $X'(t) = A\exp(tA) = AX(t)$이므로 $X$는 행렬해이다. [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (3)에 의해 모든 $t \in I$에서 $X(t)$는 가역이므로 기본해 행렬의 (2)의 (d)에서 (a)로 가는 방향에 의해 $X$는 기본해 행렬이다.

그러면 기본해 행렬의 (4)의 (i)에 의해 곡선 $\varphi$가 $I$ 위의 해인 것은 정확히 모든 $t$에서 $\varphi(t) = X(t)c = \exp(tA)c$인 $c \in \mathbb{R}^n$이 있을 때이고, 그런 $c$는 하나뿐이며 모든 $s \in I$에서 $c = X(s)^{-1}\varphi(s)$이다. 행렬 지수의 성질의 (3)에 의해 $X(s)^{-1} = \exp(sA)^{-1} = \exp(-sA)$이다.

**(4)** 기본해 행렬의 (5)의 (ii)에 의해 $\Psi(t, s) = X(t)X(s)^{-1}$이고, (1)에 의해 왼쪽은 $\exp((t - s)A)$이다.

**(5)** [[variation-of-parameters-for-systems|선형 연립 방정식의 매개변수 변환]]의 (1)을 이 방정식에 쓰면, $t$에서의 값이 $\Psi(t, t_0)x_0 + \int_{t_0}^{t}\Psi(t, s)g(s)\,ds$인 곡선이 $I$ 위에서 초깃값 문제의 하나뿐인 해이다. (1)에 의해 $\Psi(t, t_0) = \exp((t - t_0)A)$이고, $I$의 모든 $s$에서 $\Psi(t, s)g(s) = \exp((t - s)A)g(s)$이므로 두 피적분 곡선은 같고 적분도 같다. 따라서 이 해는 $\varphi$이다.

둘째 식은 매개변수 변환의 (2)를 (3)의 기본해 행렬 $X(t) = \exp(tA)$로 쓴 것이다. 그 진술에 의해 모든 $t \in I$에서 $\varphi(t) = X(t)c(t)$이고
$$
\begin{aligned}
c(t) &= X(t_0)^{-1}x_0 \\
&\quad + \int_{t_0}^{t} X(s)^{-1}g(s)\,ds
\end{aligned}
$$
이다. 행렬 지수의 성질의 (3)에 의해 $X(t_0)^{-1} = \exp(-t_0A)$이고 모든 $s \in I$에서 $X(s)^{-1} = \exp(-sA)$이므로 둘째 식을 얻는다.
:::

## 예시와 반례

:::example[대각성분이 같은 2 × 2 위삼각행렬]
$$
\begin{gathered}
A = \begin{pmatrix} -1 & 1 \\ 0 & -1 \end{pmatrix} = -I_2 + N, \\
N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}
\end{gathered}
$$
이면 $N^2 = O$이므로 [[matrix-exponential-and-jordan-form|행렬 지수와 조르당 꼴]]의 (3)을 $\lambda = -1$, $p = 2$, $c = t$로 쓰면
$$
\exp(tA) = \exp(-t)\begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}
$$
입니다. (2)에 의해 $x' = Ax$, $x(0) = (1, 2)$의 $\mathbb{R}$ 위의 하나뿐인 해는
$$
\begin{aligned}
\varphi(t) &= \exp(tA)\begin{pmatrix} 1 \\ 2 \end{pmatrix} \\
&= \exp(-t)\begin{pmatrix} 1 + 2t \\ 2 \end{pmatrix}
\end{aligned}
$$
입니다. 직접 확인하면, 첫째 성분의 도함수는 $-\exp(-t)(1 + 2t) + 2\exp(-t) = \exp(-t)(1 - 2t)$이고 $A\varphi(t)$의 첫째 성분 $-\exp(-t)(1 + 2t) + 2\exp(-t)$와 같습니다. 둘째 성분의 도함수 $-2\exp(-t)$도 $A\varphi(t)$의 둘째 성분 $-2\exp(-t)$와 같습니다.
:::

:::counterexample[계수가 시각에 따라 바뀌면 적분의 지수가 해를 주지 않는 예]
$n = 1$이면 $y' = a(x)y$의 해가 $\exp\bigl(\int a\bigr)$로 쓰이므로, 계수가 시각에 따라 바뀌는 연립 방정식에서도 $\Psi(t, 0) = \exp\bigl(\int_0^t A(s)\,ds\bigr)$라고 짐작하고 싶어집니다. 이 짐작은 틀릴 수 있습니다. $\mathbb{R}$ 위에서
$$
A(t) = \begin{pmatrix} 0 & t & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}
$$
로 두면 성분이 모두 연속이므로 $A$는 연속인 행렬값 함수입니다.

성분마다 적분하면 $B(t) = \int_0^t A(s)\,ds$의 $0$이 아닐 수 있는 성분은 $(1, 2)$ 성분 $t^2/2$와 $(2, 3)$ 성분 $t$뿐입니다. $B(t)^2$의 $0$이 아닐 수 있는 성분은 $(1, 3)$ 성분 $t^3/2$뿐이고 $B(t)^3 = O$이므로, [[matrix-exponential|행렬 지수]]의 (8)에 의해 $\exp(B(t))$의 $(1, 3)$ 성분은 $0 + 0 + \frac{1}{2} \cdot \frac{t^3}{2} = t^3/4$입니다.

한편 $t$에서의 값이 $(t^3/3, t, 1)$인 곡선 $\psi$는 $\psi' = (t^2, 1, 0)$이고 $A(t)\psi(t) = (t \cdot t, 1, 0)$이므로 $x' = A(t)x$의 해이고 $\psi(0) = e_3$입니다. [[fundamental-matrix|기본해 행렬]]의 (5)의 (iv)와 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 (2)의 (i)에 의해 $\psi(t) = \Psi(t, 0)e_3$이고, 이것은 $\Psi(t, 0)$의 셋째 열이므로 $\Psi(t, 0)$의 $(1, 3)$ 성분은 $t^3/3$입니다. $t = 1$이면 $1/4 \ne 1/3$이므로 $\Psi(1, 0) \ne \exp\bigl(\int_0^1 A(s)\,ds\bigr)$입니다. (1)은 계수가 상수일 때의 것입니다.
:::

## 확인 질문

:::check[$\varphi$가 $\mathbb{R}$ 위에서 $x' = Ax$의 해이고 $h$가 실수이면, $t$에서의 값이 $\varphi(t + h)$인 곡선도 해인가?]
그렇습니다. (3)에 의해 모든 $t$에서 $\varphi(t) = \exp(tA)c$인 $c$가 있고, [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (2)에 의해 $\varphi(t + h) = \exp(tA)\bigl(\exp(hA)c\bigr)$입니다. 이것은 $c$ 대신 $\exp(hA)c$를 넣은 꼴이므로 다시 (3)에 의해 해입니다. 계수가 시각에 따라 바뀌면 이렇게 시각을 옮긴 곡선이 해가 아닐 수 있습니다. 예를 들어 $n = 1$이고 계수가 $t$에서 성분 $t$ 하나인 행렬이면, $t$에서의 값이 $\exp(t^2/2)$인 함수는 해이지만 $h = 1$로 옮긴 $\exp((t + 1)^2/2)$의 도함수는 $(t + 1)\exp((t + 1)^2/2)$이고 $t = 0$에서 계수를 곱한 값 $0$과 다릅니다.
:::

:::check[$A = O$이면 (5)의 해는 무엇인가?]
모든 실수 $u$에서 $uO = O$이고 [[matrix-exponential|행렬 지수]]의 (6)에 의해 $\exp(O) = I_n$이므로 $\varphi(t) = x_0 + \int_{t_0}^{t} g(s)\,ds$입니다. 방정식이 $x' = g(t)$이므로 처음 값에 $g$의 적분을 더한 것이 해라는 익숙한 사실입니다.
:::
