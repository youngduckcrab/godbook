---
title: 행렬 지수의 미분
title_en: Derivative of the Matrix Exponential
aliases: [행렬 지수함수의 도함수, exp(tA)의 도함수, derivative of the matrix exponential, derivative of exp(tA)]
kind: theorem
field: ordinary-differential-equations
msc: ["15A16", "34A30"]
level: undergrad
summary: 실행렬 A 에 대하여 t 에서의 값이 exp(tA) 인 행렬값 함수의 각 성분은 모든 실수에서 수렴하는 멱급수가 나타내는 함수이다. 이 행렬값 함수는 연속미분가능하고 그 도함수는 A exp(tA) = exp(tA) A 이며, 시각을 s 만큼 옮긴 exp((t − s)A) 도 같은 꼴의 도함수를 갖는다.
requires: [interval, real-number-arithmetic, derivative, continuously-differentiable, factorial-from-zero, power-series, radius-of-convergence, termwise-differentiation-of-power-series, matrix, matrix-product, matrix-over-a-ring, matrix-product-over-a-ring, matrix-valued-functions, matrix-exponential, exponential-function, derivative-rules, matrix-exponential-and-jordan-form]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "3.8절 Matrix exponentials, 3.8.1소절 Definition (p.169), 3.8.2소절 Simple cases (p.170); 3.9절 Nonhomogeneous systems, 3.9.1소절 First-order constant-coefficient (p.177, p.179)"
    checked: original
    note: "출처는 3.8.1소절(p.169)에서 e^{at} 의 테일러 급수를 항별로 미분해 (e^{at})′ = ae^{at} 를 보인 뒤, 행렬 지수를 e^A = I + A + A²/2 + ⋯ 로 정의하고 수렴은 걱정하지 않겠다고 적으며, 같은 계산으로 (e^{tP})′ = Pe^{tP} 라고 적는다. 이 항목의 (2)가 그 식이고, 이 항목은 성분마다 멱급수의 항별 미분 정리를 써서 증명한다. 출처는 3.9.1소절(p.177)에서 Pe^{tP} = e^{tP}P 를 급수를 적어 보이고 (e^{tP})′ = Pe^{tP} = e^{tP}P 라고 적는다. (2)의 둘째 등식이 그것이다. 출처는 같은 소절(p.179)에서 연립 방정식의 적분인자 방법이 P 가 상수이면 되지만 그렇지 않으면 꼭 되지는 않는다고 적고(P(t) 가 대각행렬이거나 스칼라 함수와 상수 행렬의 곱이면 된다고 덧붙인다), e^{∫P} 의 도함수가 P e^{∫P} 와 다르다고 적는다. 반례 '지수 안의 행렬이 시각에 따라 바뀌는 예'는 그 부등식이 성립하는 한 예이다(B(t) 의 도함수가 출처의 P 에 해당한다). 예시 '단위행렬과 멱영행렬의 합의 도함수'의 A 를 I₂ 와 제곱이 영행렬인 행렬의 합으로 나누는 것은 출처 3.8.2소절(p.170)이 A = 3I + B(B² = 0)로 나누는 것과 같은 발상이다. 확인 질문 '$n = 1$이면 (2)는 무엇을 말하는가?'의 답은 출처 3.8.1소절(p.169)의 (e^{at})′ = ae^{at} 와 같은 식이다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.1절 The matrix exponential, 식 (3.4)–(3.7) (p.60)"
    checked: original
    note: "출처는 상수계수 연립 방정식의 피카르 반복이 Σ_{j=0}^m t^j A^j x₀ / j! 이고 그 극한을 exp(tA)x₀ 로 쓴다고 적은 뒤((3.4)–(3.6)) 행렬 지수를 (3.7)로 정의한다. 이 항목은 해를 피카르 반복의 극한으로 얻지 않고, exp(tA) 의 성분을 멱급수로 보아 직접 미분한다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(A = O, tr A < 0 경계, 교환 법칙의 유일성 증명 경로). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이고 $A$는 $n \times n$ 실행렬이다. 실행렬과 $M_{n \times n}(\mathbb{R})$은 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 그 (7)에 의해 $M_{n \times n}(\mathbb{R})$은 [[matrix|행렬]]의 $M_{n \times n}$과 같은 집합이며 성분, 덧셈, 스칼라배, 영행렬 $O$, 단위행렬 $I_n$이 그 항목의 것과 같다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (7)에 의해 실행렬의 곱은 [[matrix-product|행렬의 곱]]과 같다. 거듭제곱 $A^m$, 행렬 지수 $\exp(A)$와 그 성분 $\exp(A)_{j,k}$는 [[matrix-exponential|행렬 지수]]의 것이다. 구간은 [[interval]]의 것이고, $\mathbb{R}$은 구간이다(그 항목의 (2)). 행렬값 함수와 그 성분 함수, 미분가능, 미분계수, 도함수, 연속, 연속미분가능은 [[matrix-valued-functions|행렬값 함수]]의 것이다. 멱급수와 그 계수는 [[power-series|멱급수]]의 것이고, 모든 실수에서 수렴하는 멱급수와 멱급수가 $\mathbb{R}$ 위에 나타내는 함수는 [[radius-of-convergence]]의 것이다.

$t \in \mathbb{R}$에서의 값이 $\exp(tA)$인 행렬값 함수 $\mathbb{R} \to M_{n \times n}$을 이 항목에서 $E_A$로 쓴다.

1. (성분은 멱급수) $j, k \in \{1, \dots, n\}$이면, $E_A$의 $(j, k)$ 성분 함수, 곧 $t$에서의 값이 $\exp(tA)_{j,k}$인 실함수 $\mathbb{R} \to \mathbb{R}$는 중심이 $0$이고 계수가 $\bigl((A^m)_{j,k} / m!\bigr)_{m \ge 0}$인 모든 실수에서 수렴하는 멱급수가 $\mathbb{R}$ 위에 나타내는 함수이다.
2. (도함수) $E_A$는 모든 실수 $t$에서 미분가능하고
   $$
   E_A'(t) = A\exp(tA) = \exp(tA)A
   $$
   이다. $E_A$는 연속이고 연속미분가능하다. 또 $E_A(0) = I_n$이고 $E_A'(0) = A$이다.
3. (시각을 옮긴 것) $I$가 구간이고 $s$가 실수이면, $t \in I$에서의 값이 $\exp((t - s)A)$인 행렬값 함수 $I \to M_{n \times n}$은 연속미분가능하고, $I$의 모든 원소 $t$에서 그 미분계수는
   $$
   \begin{aligned}
   &A\exp((t - s)A) \\
   &\quad = \exp((t - s)A)A
   \end{aligned}
   $$
   이다. $s \in I$이면 그 $s$에서의 값은 $I_n$이다.
:::

:::english
Let $n$ be a natural number and $A$ an $n \times n$ real matrix. Real matrices and $M_{n \times n}(\mathbb{R})$ are as in the entry on matrices over a ring; by its (7), $M_{n \times n}(\mathbb{R})$ is the same set as $M_{n \times n}$ of the entry on matrices, with the same entries, addition, scalar multiplication, zero matrix $O$ and identity matrix $I_n$. By (7) of the entry on products of matrices over a ring, the product of real matrices is the matrix product. Powers $A^m$, the matrix exponential $\exp(A)$ and its entries $\exp(A)_{j,k}$ are as in the entry on the matrix exponential. Intervals are as in the cited entry, and $\mathbb{R}$ is an interval (its (2)). Matrix-valued functions and their entry functions, differentiability, derivatives, derivative functions, continuity and continuous differentiability are as in the entry on matrix-valued functions. Power series and their coefficients are as in the cited entry, and power series converging at every real number and the function a power series represents on $\mathbb{R}$ are as in the entry on the radius of convergence.

In this entry, $E_A$ denotes the matrix-valued function $\mathbb{R} \to M_{n \times n}$ whose value at $t \in \mathbb{R}$ is $\exp(tA)$.

1. (Entries are power series) For $j, k \in \{1, \dots, n\}$, the $(j, k)$ entry function of $E_A$, that is, the real function $\mathbb{R} \to \mathbb{R}$ whose value at $t$ is $\exp(tA)_{j,k}$, is the function represented on $\mathbb{R}$ by the power series with center $0$ and coefficients $\bigl((A^m)_{j,k} / m!\bigr)_{m \ge 0}$, which converges at every real number.
2. (Derivative) $E_A$ is differentiable at every real number $t$, and
   $$
   E_A'(t) = A\exp(tA) = \exp(tA)A.
   $$
   $E_A$ is continuous and continuously differentiable. Moreover $E_A(0) = I_n$ and $E_A'(0) = A$.
3. (Shifted time) If $I$ is an interval and $s$ is a real number, the matrix-valued function $I \to M_{n \times n}$ whose value at $t \in I$ is $\exp((t - s)A)$ is continuously differentiable, and its derivative at every $t \in I$ is
   $$
   \begin{aligned}
   &A\exp((t - s)A) \\
   &\quad = \exp((t - s)A)A.
   \end{aligned}
   $$
   If $s \in I$, its value at $s$ is $I_n$.
:::

## 직관

수의 지수함수에서 $\exp(at)$의 도함수는 $a\exp(at)$입니다. 이 항목은 행렬에서도 같은 꼴이 성립한다는 것, 곧 $\exp(tA)$를 $t$로 미분하면 $A$가 앞이나 뒤에 하나 붙는다는 것을 말합니다. 은행 잔고가 연이율에 비례해 늘어나듯, 여러 계좌의 잔고가 서로의 잔고에 비례해 오가는 상황을 떠올릴 수 있습니다. 시각 $t$의 잔고 벡터의 변화율이 $A$ 곱하기 그 잔고 벡터라는 규칙이 $x' = Ax$이고, $\exp(tA)$의 $k$번째 열은 처음 잔고가 $e_k$였을 때 시각 $t$의 잔고에 해당합니다. 그 해석이 정말 맞다는 것은 [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]에서 이 항목을 써서 보입니다.

계산은 성분마다 합니다. [[matrix-exponential|행렬 지수]]의 (5)에 의해 $\exp(tA)$의 각 성분은 $t$의 멱급수이고, 멱급수는 항별로 미분할 수 있습니다. 항별로 미분하면 $t^m$의 계수가 $(A^{m+1})_{j,k} / m!$인 급수가 나오는데, $A^{m+1}$은 $A \cdot A^m$으로도 $A^m \cdot A$로도 쓸 수 있으므로 그 합은 $A\exp(tA)$의 성분이면서 $\exp(tA)A$의 성분입니다.

$A$를 앞에 곱하든 뒤에 곱하든 같은 것은 $A$가 상수이기 때문입니다. 지수 안의 행렬이 시각에 따라 바뀌면 수의 경우의 연쇄 법칙과 같은 식이 성립하지 않을 수 있습니다(반례 '지수 안의 행렬이 시각에 따라 바뀌는 예').

## 증명

:::idea
성분 함수는 모든 실수에서 수렴하는 멱급수이므로 항별로 미분하고, 미분한 급수의 항을 행렬 지수의 성질로 $A\exp(tA)$와 $\exp(tA)A$의 성분의 급수의 항과 맞춰 본다.
:::

:::hint
$(m + 1)$에 $(A^{m+1})_{j,k} / (m + 1)!$을 곱하면 $(A^{m+1})_{j,k} / m!$이다.
:::

:::hint
[[matrix-exponential|행렬 지수]]의 (4)를 행렬 $tA$에, 앞에 곱하는 행렬 $A$와 뒤에 곱하는 행렬 $I_n$으로 써 본다.
:::

:::proof
실행렬의 곱이 행렬의 곱과 같으므로(진술 첫 문단), 아래에서 [[matrix-exponential|행렬 지수]]와 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 진술을 $F = \mathbb{R}$로 써서 얻은 등식은 [[matrix-valued-functions|행렬값 함수]]의 곱으로 읽어도 된다. $j, k \in \{1, \dots, n\}$을 정하고, $0$ 이상인 정수 $m$마다 $c_m = (A^m)_{j,k}\,(m!)^{-1}$로 둔다.

**(1)** 행렬 지수의 (5)를 $F = \mathbb{R}$로 쓰면, 중심이 $0$이고 계수가 $(c_m)_{m \ge 0}$인 멱급수는 모든 실수에서 수렴하는 멱급수이고 모든 실수 $t$에서 그 합은 $\exp(tA)_{j,k}$이다. [[radius-of-convergence]]의 (7)의 (i)에 의해 이 경우 $I = \mathbb{R}$이고, 그 (ii)에 의해 이 멱급수가 $\mathbb{R}$ 위에 나타내는 함수 $f_{j,k}$의 $t$에서의 값은 $\sum_{m=0}^{\infty} c_m (t - 0)^m = \exp(tA)_{j,k}$이다. 따라서 $f_{j,k}$는 $E_A$의 $(j, k)$ 성분 함수이다.

**(2)** [[termwise-differentiation-of-power-series|멱급수의 항별 미분]]의 (2)를 모든 실수에서 수렴하는 경우로 쓰면, $f_{j,k}$는 미분가능한 함수이고 연속미분가능하며, 모든 실수 $t$에서
$$
f_{j,k}'(t) = \sum_{m=0}^{\infty} (m + 1)\,c_{m+1}\, t^m
$$
이다. [[factorial-from-zero|0부터의 계승]]의 (4)의 셋째 식에 의해 $(m + 1)\bigl((m + 1)!\bigr)^{-1} = (m!)^{-1}$이므로 $(m + 1)\,c_{m+1} = (A^{m+1})_{j,k}\,(m!)^{-1}$이다. 따라서 오른쪽 급수의 $m$번째 항은 $t^m (A^{m+1})_{j,k}\,(m!)^{-1}$이다.

이제 실수 $t$를 정한다. 행렬 지수의 (4)를 행렬 $tA$, $P = A$, $R = I_n$으로 쓰면, $m$번째 항이 $\bigl(A(tA)^m I_n\bigr)_{j,k} / m!$인 급수는 수렴하고 그 합은 $\bigl(A\exp(tA)I_n\bigr)_{j,k}$이다. 행렬 지수의 (1)의 (ii)에 의해 $(tA)^m = t^m A^m$이고, 환 위의 행렬의 곱의 (4)에 의해 $A(t^m A^m) = t^m(AA^m)$이며 오른쪽에 $I_n$을 곱해도 그대로이다. 행렬 지수의 (1)의 (i)에 의해 $AA^m = A^{m+1}$이다. 따라서 이 급수의 $m$번째 항은 $\bigl(t^m A^{m+1}\bigr)_{j,k}(m!)^{-1} = t^m (A^{m+1})_{j,k}\,(m!)^{-1}$이고(스칼라배는 성분마다의 곱이다), 이것은 앞 문단의 급수의 $m$번째 항과 같다. 항이 모두 같은 두 급수는 합도 같으므로 $f_{j,k}'(t) = \bigl(A\exp(tA)\bigr)_{j,k}$이다.

같은 (4)를 행렬 $tA$, $P = I_n$, $R = A$로 쓰면, $m$번째 항이 $\bigl(I_n(tA)^m A\bigr)_{j,k} / m!$인 급수의 합은 $\bigl(\exp(tA)A\bigr)_{j,k}$이다. $I_n(tA)^m A = t^m(A^m A) = t^m A^{m+1}$이므로(행렬 지수의 진술의 거듭제곱 문단에서 $A^{m+1} = A^m A$) 이 급수의 항도 앞의 항과 같고, $f_{j,k}'(t) = \bigl(\exp(tA)A\bigr)_{j,k}$이다.

$j$, $k$가 아무것이었으므로 $E_A$의 모든 성분 함수는 $t$에서 미분가능하고, 행렬값 함수의 미분의 정의에 의해 $E_A$는 $t$에서 미분가능하며 $E_A'(t)$의 $(j, k)$ 성분은 $f_{j,k}'(t)$이다. 성분이 모두 같은 두 행렬은 같으므로([[matrix-over-a-ring|환 위의 행렬]]의 (2)의 (ii)) $E_A'(t) = A\exp(tA) = \exp(tA)A$이다. 모든 $f_{j,k}$가 연속미분가능하므로 정의에 의해 $E_A$는 연속미분가능하고, 행렬값 함수의 (3)의 마지막 문장에 의해 연속이다.

[[radius-of-convergence]]의 (7)의 (ii)에 의해 $f_{j,k}(0) = c_0 = (A^0)_{j,k}\,(0!)^{-1} = (I_n)_{j,k}$이다($A^0 = I_n$, $0! = 1$). 따라서 $E_A(0) = I_n$이고, $E_A'(0) = AE_A(0) = AI_n = A$이다.

**(3)** $I$를 구간, $s$를 실수라 하고, $g(t) = t - s$로 정한 함수 $g : I \to \mathbb{R}$를 둔다. [[continuously-differentiable]]의 (4)에 의해 $g$는 연속미분가능하고 모든 점에서 $g'(t) = 1$이다. $t \in I$이면 (1)을 실수 $t - s$에서 쓴 것에 의해 $\exp((t - s)A)_{j,k} = f_{j,k}(t - s) = (f_{j,k} \circ g)(t)$이므로, 주어진 행렬값 함수의 $(j, k)$ 성분 함수는 $f_{j,k} \circ g$이다. (2)의 증명에서 $f_{j,k} : \mathbb{R} \to \mathbb{R}$는 연속미분가능하므로 연속미분가능한 함수의 (5)에 의해 $f_{j,k} \circ g$는 연속미분가능하고, $t \in I$에서
$$
\begin{aligned}
(f_{j,k} \circ g)'(t) &= f_{j,k}'(t - s) \cdot 1 \\
&= \bigl(A\exp((t - s)A)\bigr)_{j,k}
\end{aligned}
$$
이다. 마지막 등식은 (2)의 증명에서 보인 $f_{j,k}'(u) = (A\exp(uA))_{j,k}$를 $u = t - s$로 쓴 것이고, 같은 곳에서 이것은 $\bigl(\exp((t - s)A)A\bigr)_{j,k}$와도 같다. (2)에서처럼 성분을 모으면 주어진 행렬값 함수는 연속미분가능하고 $t$에서의 미분계수는 $A\exp((t - s)A) = \exp((t - s)A)A$이다. $s \in I$이면 $s$에서의 값의 $(j, k)$ 성분은 $f_{j,k}(0) = (I_n)_{j,k}$이므로 그 값은 $I_n$이다.
:::

## 예시와 반례

:::example[단위행렬과 멱영행렬의 합의 도함수]
$$
\begin{gathered}
A = \begin{pmatrix} 1 & 0 \\ 4 & 1 \end{pmatrix} = I_2 + N, \\
N = \begin{pmatrix} 0 & 0 \\ 4 & 0 \end{pmatrix}
\end{gathered}
$$
로 둡니다. $N^2$의 성분은 모두 $0$이므로 [[matrix-exponential-and-jordan-form|행렬 지수와 조르당 꼴]]의 (3)을 $\lambda = 1$, $p = 2$, $c = t$로 쓰면 $\exp(tA) = \exp(t)(I_2 + tN)$, 곧
$$
\exp(tA) = \begin{pmatrix} \exp(t) & 0 \\ 4t\exp(t) & \exp(t) \end{pmatrix}
$$
입니다. 성분마다 미분하면 [[exponential-function|지수함수]]의 (3)과 [[derivative-rules|미분법]]의 (4)에 의해 $(2, 1)$ 성분의 도함수는 $4\exp(t) + 4t\exp(t)$이고 대각성분의 도함수는 $\exp(t)$입니다. 한편 곱을 계산하면
$$
A\exp(tA) = \exp(t)\begin{pmatrix} 1 & 0 \\ 4 + 4t & 1 \end{pmatrix}
$$
이고 $\exp(tA)A$도 같은 행렬이므로 (2)와 맞습니다.
:::

:::counterexample[지수 안의 행렬이 시각에 따라 바뀌는 예]
수의 함수에서는 미분가능한 $b$에 대하여 $\exp(b(t))$의 도함수가 $b'(t)\exp(b(t))$입니다. 행렬에서는 이것이 깨질 수 있습니다. 실수 $t$에 대하여
$$
B(t) = \begin{pmatrix} 0 & t & 0 \\ 0 & 0 & t^2 \\ 0 & 0 & 0 \end{pmatrix}
$$
로 둡니다. $B(t)^2$의 성분 가운데 $0$이 아닐 수 있는 것은 $(1, 3)$ 성분 $t \cdot t^2 = t^3$뿐이고, $B(t)^3 = B(t)^2B(t)$의 첫째 행은 $t^3$에 $B(t)$의 셋째 행 $(0, 0, 0)$을 곱한 것이므로 $B(t)^3 = O$입니다. [[matrix-exponential|행렬 지수]]의 (8)을 $p = 3$으로 쓰면
$$
\exp(B(t)) = \begin{pmatrix} 1 & t & t^3/2 \\ 0 & 1 & t^2 \\ 0 & 0 & 1 \end{pmatrix}
$$
이고, 그 $(1, 3)$ 성분 $t^3/2$의 도함수는 $3t^2/2$입니다. 한편 $B$를 성분마다 미분한 $B'(t)$의 $0$이 아닌 성분은 $(1, 2)$ 성분 $1$과 $(2, 3)$ 성분 $2t$이고, 곱의 $(1, 3)$ 성분을 계산하면 $B'(t)\exp(B(t))$에서는 $1 \cdot t^2 = t^2$, $\exp(B(t))B'(t)$에서는 $t \cdot 2t = 2t^2$입니다. $t = 1$이면 세 수 $3/2$, $1$, $2$가 모두 다르므로, $t = 1$에서 $\exp(B(t))$의 미분계수는 $B'(1)\exp(B(1))$과도 $\exp(B(1))B'(1)$과도 다릅니다. (2)는 지수 안이 $tA$처럼 상수 행렬의 실수배일 때의 것입니다.
:::

## 확인 질문

:::check[모든 실수 $t$에서 $\exp(tA) = I_n$인 실행렬 $A$는 무엇인가?]
$A = O$뿐입니다. 그런 $A$이면 $E_A$는 값이 $I_n$인 상수 행렬값 함수이므로 [[matrix-valued-functions|행렬값 함수]]의 (3)에 의해 모든 점에서 미분계수가 영행렬이고, (2)에 의해 $A = E_A'(0) = O$입니다. 거꾸로 $A = O$이면 모든 실수 $t$에서 $tO = O$이고(영행렬의 스칼라배의 성분은 모두 $0$이다), [[matrix-exponential|행렬 지수]]의 (6)에 의해 $\exp(tO) = \exp(O) = I_n$입니다.
:::

:::check[$n = 1$이면 (2)는 무엇을 말하는가?]
$A = (a)$이면 [[matrix-exponential|행렬 지수]]의 (6)에 의해 $\exp(tA) = \exp((ta)) = (\exp(ta))$이므로 $E_A$의 유일한 성분 함수는 $t$에서의 값이 $\exp(at)$인 실함수입니다. (2)는 그 도함수가 $a\exp(at)$라는 것, 곧 수의 지수함수에 대한 익숙한 공식입니다. 이 경우 $A$를 앞에 곱하는 것과 뒤에 곱하는 것은 $1 \times 1$ 행렬끼리의 곱이라 같다는 것이 처음부터 분명합니다.
:::
