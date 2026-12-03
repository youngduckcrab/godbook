---
title: 행렬 지수의 예
title_en: Examples of Matrix Exponentials
aliases: [exp(tA)의 계산, 2 × 2 행렬의 행렬 지수, examples of matrix exponentials, computing exp(tA)]
kind: proposition
field: ordinary-differential-equations
msc: ["34A30", "15A16"]
level: undergrad
summary: 서로 다른 두 실고윳값을 갖는 2 × 2 행렬과 켤레 복소수 고윳값을 갖는 2 × 2 행렬에서 exp(tA) 의 네 성분을 고윳값 방법과 실수 해로 구하고, 뒤아멜 공식으로 비동차 방정식 하나를 풀며, 고윳값이 같아도 행렬 지수가 다른 두 행렬을 본다.
requires: [real-number-arithmetic, matrix, matrix-vector-product, matrix-product, invertible-matrix, eigenvalue-over-a-field, complex-field, matrix-over-a-ring, eigenvalues-of-complexified-real-matrix, exponential-function, cosine-and-sine, oriented-integral, antiderivative-and-integral-of-power, linearity-of-the-integral, integral-of-vector-valued-function, matrix-exponential, matrix-exponential-and-jordan-form, constant-coefficient-linear-system, eigenvalue-method, real-solutions-for-complex-eigenvalues]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "3.8절 Matrix exponentials, 3.8.2소절 Simple cases (p.170–171), 3.8.3소절 General matrices, 식 (3.5), Example 3.8.1 (p.172–173), 3.8.6소절 Exercises 의 Exercise 3.8.103 (p.176); 3.9.1소절 First-order constant-coefficient, Example 3.9.1 (pp.178–179)"
    checked: original
    note: "(1)은 출처 Example 3.8.1(p.172–173; 첫째 행이 (1, 2), 둘째 행이 (2, 1) 인 행렬, 고윳값 3, −1)과 같은 방법이다. 고유벡터를 열로 하는 행렬로 대각화하고 (3.5) e^{tA} = Ee^{tD}E^{−1} 을 계산한다. 출처는 3.8.3소절(p.172)에서 고윳값과 고유벡터가 복소수여도 이 계산이 되고, A 가 실행렬이면 e^{tA} 는 실행렬이며 오일러 공식으로 정리하면 결과에 복소수가 남지 않는다고 적는다. (2)는 그 경우를 복소수 계산 없이 real-solutions-for-complex-eigenvalues 의 (2)의 두 실수 해로 구한 것이다. (4)의 B 를 2I₂ 와 제곱이 영행렬인 행렬의 합으로 나누는 것은 출처 3.8.2소절(p.170)이 A = 3I + B(B² = 0)로 나누는 것과 같은 발상이다. 출처 Exercise 3.8.103(p.176)의 행렬(첫째 행 (3, −1), 둘째 행 (1, 1))도 고윳값이 2 뿐이고 2I 와 제곱이 영행렬인 행렬의 합이며, 출처의 답은 e^{tA} 의 성분에 te^{2t} 의 항을 적는다. (4)의 B 와 같은 발상이다. 출처 Example 3.9.1(pp.178–179)은 처음 값이 있는 비동차 연립 방정식을 (3.6)의 적분으로 푼다. (3)은 같은 종류의 계산이다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.2절 Linear autonomous first-order systems, 식 (3.48) (p.72), Problem 3.9 (p.72), Problem 3.10 (p.73)"
    checked: original
    note: "(3)은 출처 (3.48)의 뒤아멜 공식을 쓴 계산이다. 출처 Problem 3.10(p.73)은 비동차 방정식 ẋ = −y − t, ẏ = x + t 를 처음 값과 함께 풀라고 하고, (3)은 같은 종류의 문제이다. 출처 Problem 3.9(p.72)는 대각성분이 같은 2 × 2 위삼각행렬 하나와 대각성분이 −1, 1 인 위삼각행렬 하나의 방정식을 풀라고 한다. (4)의 B 는 대각성분이 같은 2 × 2 아래삼각행렬이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(diffyqs 'It turns out' 원문 대조, 일차독립 증명의 u = w = 0 경우, exp(tB) 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
실행렬, 그 곱, 행렬 지수 $\exp$는 [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 진술 첫 문단과 같이 쓰고, $x' = Ax$, $x' = Ax + g(t)$와 그 해는 [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 것을 구간 $\mathbb{R}$에서 쓴다. 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이고, $\iota(A)$와 복소수의 $a + bi$ 꼴은 [[matrix-over-a-ring|환 위의 행렬]]의 (8)과 [[complex-field]]의 (4)의 것이다. 실수의 $\exp$, $\cos$, $\sin$은 [[exponential-function|지수함수]]와 [[cosine-and-sine|코사인과 사인]]의 것이다. 아래에서 $t$는 실수이고, $2 \times 2$ 행렬의 성분은 $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$의 순서로 적는다.

1. (서로 다른 두 실고윳값) 성분이 차례로 $4$, $-2$, $1$, $1$인 행렬 $A$의 고윳값은 $2$와 $3$뿐이고, $(1, 1)$과 $(2, 1)$은 차례로 $2$와 $3$에 속하는 고유벡터이다. $\exp(tA)$의 성분은 차례로
   $$
   \begin{gathered}
   2\exp(3t) - \exp(2t), \\
   2\exp(2t) - 2\exp(3t), \\
   \exp(3t) - \exp(2t), \\
   2\exp(2t) - \exp(3t)
   \end{gathered}
   $$
   이다.
2. (켤레 복소수 고윳값) 성분이 차례로 $1$, $-5$, $1$, $-3$인 행렬 $A$에서 $\iota(A)$의 고윳값은 $-1 + i$와 $-1 - i$이다. $\exp(tA)$의 성분은 차례로
   $$
   \begin{gathered}
   \exp(-t)\bigl(\cos t + 2\sin t\bigr), \\
   -5\exp(-t)\sin t, \\
   \exp(-t)\sin t, \\
   \exp(-t)\bigl(\cos t - 2\sin t\bigr)
   \end{gathered}
   $$
   이다.
3. (뒤아멜 공식) 성분이 차례로 $0$, $1$, $0$, $0$인 행렬 $A$와 $t$에서의 값이 $(0, t)$인 곡선 $g$에 대하여, $\mathbb{R}$ 위에서 초깃값 문제 $x' = Ax + g(t)$, $x(0) = (0, 0)$의 해는 $t$에서의 값이 $(t^3/6,\ t^2/2)$인 곡선이다.
4. (고윳값이 같아도 다른 지수) 성분이 차례로 $2$, $0$, $0$, $2$인 행렬 $A = 2I_2$와 성분이 차례로 $2$, $0$, $5$, $2$인 행렬 $B$는 둘 다 고윳값이 $2$뿐이다. $\exp(tA) = \exp(2t)I_2$이고, $\exp(tB)$의 성분은 차례로 $\exp(2t)$, $0$, $5t\exp(2t)$, $\exp(2t)$이다. 따라서 $t \ne 0$이면 $\exp(tA) \ne \exp(tB)$이다.
:::

:::english
Real matrices, their products and the matrix exponential $\exp$ are used as in the first paragraph of the statement of the entry on the derivative of the matrix exponential, and $x' = Ax$, $x' = Ax + g(t)$ and their solutions are those of the entry on linear systems with constant coefficients, on the interval $\mathbb{R}$. Eigenvalues are those of the entry on eigenvalues over a field, and $\iota(A)$ and the form $a + bi$ of complex numbers are those of (8) of the entry on matrices over a ring and (4) of the entry on the complex field. The real functions $\exp$, $\cos$, $\sin$ are those of the entries on the exponential function and on cosine and sine. Below, $t$ is a real number, and the entries of a $2 \times 2$ matrix are listed in the order $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$.

1. (Two distinct real eigenvalues) The matrix $A$ with entries $4$, $-2$, $1$, $1$ has exactly the eigenvalues $2$ and $3$, and $(1, 1)$ and $(2, 1)$ are eigenvectors belonging to $2$ and $3$ respectively. The entries of $\exp(tA)$ are
   $$
   \begin{gathered}
   2\exp(3t) - \exp(2t), \\
   2\exp(2t) - 2\exp(3t), \\
   \exp(3t) - \exp(2t), \\
   2\exp(2t) - \exp(3t).
   \end{gathered}
   $$
2. (Complex conjugate eigenvalues) For the matrix $A$ with entries $1$, $-5$, $1$, $-3$, the eigenvalues of $\iota(A)$ are $-1 + i$ and $-1 - i$. The entries of $\exp(tA)$ are
   $$
   \begin{gathered}
   \exp(-t)\bigl(\cos t + 2\sin t\bigr), \\
   -5\exp(-t)\sin t, \\
   \exp(-t)\sin t, \\
   \exp(-t)\bigl(\cos t - 2\sin t\bigr).
   \end{gathered}
   $$
3. (Duhamel's formula) For the matrix $A$ with entries $0$, $1$, $0$, $0$ and the curve $g$ whose value at $t$ is $(0, t)$, the solution on $\mathbb{R}$ of the initial value problem $x' = Ax + g(t)$, $x(0) = (0, 0)$ is the curve whose value at $t$ is $(t^3/6,\ t^2/2)$.
4. (Equal eigenvalues, different exponentials) The matrix $A = 2I_2$ with entries $2$, $0$, $0$, $2$ and the matrix $B$ with entries $2$, $0$, $5$, $2$ both have $2$ as their only eigenvalue. $\exp(tA) = \exp(2t)I_2$, and the entries of $\exp(tB)$ are $\exp(2t)$, $0$, $5t\exp(2t)$, $\exp(2t)$. Hence $\exp(tA) \ne \exp(tB)$ when $t \ne 0$.
:::

## 직관

$\exp(tA)$를 정의의 급수로 직접 더하기는 어렵습니다. 이 항목의 넷은 앞 항목들의 도구로 그 일을 대신하는 방법을 보여 줍니다. (1)은 실수 위의 대각화로 지수를 대각행렬의 지수로 바꾸고, (2)는 복소수 고윳값의 고유벡터에서 얻은 두 실수 해가 $\exp(tA)u$, $\exp(tA)w$라는 것을 써서 열을 맞춥니다. 어느 쪽이든 $\exp(tA)$의 열은 처음 값이 $e_1$, $e_2$인 해이므로, 해를 둘 찾아 처음 값을 맞추면 됩니다.

(4)는 고윳값만으로 행렬 지수가 정해지지 않는다는 것을 보입니다. $B$의 고유벡터는 $e_2$의 $0$이 아닌 실수배뿐이라 고유벡터로 된 기저가 없고, 그래서 $\exp(2t)$ 말고 $t\exp(2t)$가 성분에 나타납니다.

## 증명

:::proof
**(1)** $A(1, 1) = (2, 2)$이고 $A(2, 1) = (6, 3)$이므로 $(1, 1)$과 $(2, 1)$은 차례로 $2$와 $3$에 속하는 고유벡터이다. [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (3)의 (iii)에 의해 서로 다른 고윳값은 둘 이하이므로 고윳값은 $2$와 $3$뿐이다. [[eigenvalue-method|고윳값 방법]]의 (3)에 의해, 두 고유벡터를 열로 하는 $S$(성분이 차례로 $1$, $2$, $1$, $1$)는 가역이고 그 (2)의 (i)에 의해 $\exp(tA) = S\operatorname{diag}(\exp(2t), \exp(3t))S^{-1}$이다. 곱해 보면 성분이 차례로 $-1$, $2$, $1$, $-1$인 행렬이 $S$의 왼쪽 역과 오른쪽 역이므로 [[invertible-matrix|가역행렬과 역행렬]]의 (1)에 의해 이것이 $S^{-1}$이다. $S\operatorname{diag}(\exp(2t), \exp(3t))$의 성분은 차례로 $\exp(2t)$, $2\exp(3t)$, $\exp(2t)$, $\exp(3t)$이고, 여기에 $S^{-1}$을 오른쪽에서 곱하면 진술의 네 성분이 나온다. 예를 들어 $(1, 1)$ 성분은 $\exp(2t) \cdot (-1) + 2\exp(3t) \cdot 1$이다.

**(2)** $a = -1$, $b = 1$, $u = (2, 1)$, $w = (1, 0)$으로 두면 $Au = (-3, -1) = au - bw$이고 $Aw = (1, 1) = bu + aw$이다. [[real-solutions-for-complex-eigenvalues|복소수 고윳값에서 얻는 실수 해]]의 (1)에 의해 $z = \iota(u) + i\,\iota(w)$는 $\iota(A)z = (-1 + i)z$를 만족하고 $z \ne 0$이므로 $-1 + i$는 $\iota(A)$의 고윳값이다. [[eigenvalues-of-complexified-real-matrix|실행렬을 복소수로 옮긴 행렬의 고윳값]]의 (4)에 의해 그 켤레 $-1 - i$도 고윳값이다. $\iota(A)$는 $2 \times 2$이므로 체 위의 고윳값과 대각화의 (3)의 (iii)에 의해 서로 다른 고윳값은 둘 이하이고, 따라서 이 둘뿐이다.

복소수 고윳값에서 얻는 실수 해의 (2)에 의해 모든 $t$에서
$$
\begin{aligned}
\exp(tA)u &= \exp(-t)\bigl(\cos t\,u \\
&\qquad - \sin t\,w\bigr), \\
\exp(tA)w &= \exp(-t)\bigl(\sin t\,u \\
&\qquad + \cos t\,w\bigr)
\end{aligned}
$$
이다. $e_1 = w$이고 $e_2 = u - 2w$이므로, $\exp(tA)$의 첫째 열 $\exp(tA)e_1$은 $\exp(-t)(2\sin t + \cos t,\ \sin t)$이고, 둘째 열 $\exp(tA)u - 2\exp(tA)w$는 $\exp(-t)(-5\sin t,\ \cos t - 2\sin t)$이다([[matrix-vector-product|행렬과 벡터의 곱]]의 (2), (3)). 이것이 진술의 네 성분이다.

**(3)** $g$는 성분이 연속이므로 연속인 곡선이다. 실수 $r$마다 $(rA)^2 = r^2A^2 = O$이므로 [[matrix-exponential|행렬 지수]]의 (8)에 의해 $\exp(rA) = I_2 + rA$이다. [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 (5)를 $t_0 = 0$, $x_0 = (0, 0)$으로 쓰면 해는
$$
\varphi(t) = \int_0^t \exp((t - s)A)g(s)\,ds
$$
이고, $\exp((t - s)A)g(s) = (I_2 + (t - s)A)(0, s) = \bigl((t - s)s,\ s\bigr)$이다. [[integral-of-vector-valued-function|벡터값 함수의 적분]]에 의해 성분마다 적분하면, [[linearity-of-the-integral|적분의 선형성]]과 [[antiderivative-and-integral-of-power|거듭제곱의 원시함수와 적분]]에 의해 첫째 성분은 $t \cdot t^2/2 - t^3/3 = t^3/6$, 둘째 성분은 $t^2/2$이다. ($t < 0$이어도 [[oriented-integral]]의 방향 있는 적분으로 같은 계산이 된다.)

**(4)** $A = 2I_2$이면 모든 $v$에서 $Av = 2v$이므로, $Av = \lambda v$이고 $v \ne 0$이면 $\lambda = 2$이다. $Bv = \lambda v$는 $2v_1 = \lambda v_1$, $5v_1 + 2v_2 = \lambda v_2$이다. $\lambda \ne 2$이면 첫 식에서 $v_1 = 0$이고 둘째 식에서 $v_2 = 0$이므로, $B$의 고윳값도 $2$뿐이다($e_2$가 $2$에 속하는 고유벡터이다). [[matrix-exponential|행렬 지수]]의 (6)에 의해 $\exp(tA) = \exp(2tI_2) = \exp(2t)I_2$이다. $B = 2I_2 + N$이고 $N$의 $0$이 아닌 성분은 $(2, 1)$ 성분 $5$뿐이며 $N^2 = O$이므로, [[matrix-exponential-and-jordan-form|행렬 지수와 조르당 꼴]]의 (3)을 $\lambda = 2$, $p = 2$, $c = t$로 쓰면 $\exp(tB) = \exp(2t)(I_2 + tN)$이고 그 성분이 진술의 것이다. $t \ne 0$이면 $(2, 1)$ 성분 $5t\exp(2t)$는 $0$이 아니므로([[exponential-function|지수함수]]의 (1)) $\exp(tA)$의 $(2, 1)$ 성분 $0$과 다르다.
:::

## 예시와 반례

:::example[(1)과 (2)의 행렬 지수를 t = 0 에서 확인하기]
(1)의 네 성분에 $t = 0$을 넣으면 $2 - 1$, $2 - 2$, $1 - 1$, $2 - 1$, 곧 $1$, $0$, $0$, $1$이고, (2)의 네 성분에 넣으면 $\cos 0 = 1$, $\sin 0 = 0$이므로 $1$, $0$, $0$, $1$입니다. 둘 다 $I_2$이므로 [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)의 $E_A(0) = I_2$와 맞습니다. 성분마다 미분해 $t = 0$을 넣으면 (1)은 $6 - 2$, $4 - 6$, $3 - 2$, $4 - 3$, 곧 $4$, $-2$, $1$, $1$이고, (2)는 $-1 + 2$, $-5$, $1$, $-1 - 2$, 곧 $1$, $-5$, $1$, $-3$입니다. 둘 다 처음 행렬과 같으므로 같은 항목의 $E_A'(0) = A$와도 맞습니다.
:::

## 확인 질문

:::check[(2)의 행렬에서 $x' = Ax$, $x(0) = (1, 0)$의 해는 $t$가 커질 때 어떻게 되는가?]
해는 $\exp(tA)e_1$, 곧 (2)의 첫째 열 $\exp(-t)(\cos t + 2\sin t,\ \sin t)$입니다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 두 성분의 절댓값은 $3\exp(-t)$ 이하이고, [[exponential-function|지수함수]]의 (4)에 의해 $\exp(-t)$는 $t$가 커질 때 $0$에 한없이 가까워지므로 해는 원점에 다가갑니다.
:::
