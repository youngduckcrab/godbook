---
title: 반대칭 계수의 선형계
title_en: Linear Systems with Skew-Symmetric Coefficients
aliases: [반대칭행렬, 반대칭 계수의 행렬해, 행렬값 함수의 전치, 직교성이 유지되는 선형계, skew-symmetric matrix, linear system with skew-symmetric coefficient, transpose of a matrix-valued function]
kind: theorem
field: differential-geometry
msc: ["34A30", "15A72", "53A04"]
level: undergrad
summary: "Aᵀ = −A 인 행렬을 반대칭행렬이라 하고, 행렬값 함수의 전치는 미분과 바꿀 수 있다((Xᵀ)′ = (X′)ᵀ)는 것을 보인다. 연속인 반대칭 계수 K 의 선형 연립 방정식 x′ = K(t)x 의 행렬해 X 에서 X(t)ᵀX(t) 와 det X(t) 는 t 에 무관하므로, 한 시각에서 직교행렬인 행렬해는 모든 시각에서 직교행렬이다. 계수를 오른쪽에서 곱하는 Y′ = YL (L 은 반대칭) 꼴도 전치로 같은 꼴이 되어, 초깃값마다 해가 하나뿐이고 YYᵀ 와 직교성이 유지된다."
requires: [real-number-arithmetic, interval, standard-inner-product, real-valued-function, continuous-function, continuity-of-sum-and-product, derivative, continuously-differentiable, derivative-and-monotonicity, matrix, matrix-vector-product, matrix-product, matrix-product-properties, transpose, trace, determinant, determinant-of-transpose, determinant-of-product, orthogonal-matrix, matrix-valued-functions, linear-system-existence-and-uniqueness, fundamental-matrix, liouville-formula, cosine-and-sine, derivatives-of-cosine-and-sine]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "5 Torsion, F Fundamental theorem of space curves, Theorem 5.14 의 증명, pp.52–53, torsion-new.tex:305–408"
    checked: original
    note: "출처는 공간 곡선의 기본정리를 증명하면서 t, n, b 에 대한 연립 방정식의 해에서 여섯 내적 ⟨t, t⟩, ⟨n, n⟩, ⟨b, b⟩, ⟨t, n⟩, ⟨n, b⟩, ⟨b, t⟩ 가 따르는 스칼라 연립 방정식을 적고, 상수 1, 1, 1, 0, 0, 0 이 그 초깃값 문제의 해이므로 이 내적들이 늘 그 값이라고 한다(torsion-new.tex:326–394). 그 여섯 내적은 열이 t, n, b 인 행렬 F 에 대한 FᵀF 의 성분이고, 이 항목은 이것을 (3)의 (XᵀX)′ = 0 으로 한꺼번에 보인다. 출처의 상수 목록의 둘째 줄(torsion-new.tex:334–335)에는 ⟨t, n⟩ = 0 이 두 번 적혀 있고 ⟨n, b⟩ = 0 이 없다. 출처는 해가 정해지는 최대 구간 J 가 I 전체임을 해가 무한대로 달아나지 않는다는 것으로 보이는데(torsion-new.tex:396–403), 이 항목은 선형 연립 방정식의 해가 구간 전체에서 하나뿐이라는 기본해 행렬의 (3)을 쓰므로 그 단계가 필요 없다."
  - ref: treil-linear-algebra-done-wrong
    loc: "1장 2절 연습문제 2.4 c), p.11; 1장 5절, p.21; 1장 6절, p.25; 3장 3절 연습문제 3.4, p.85"
    checked: original
    note: "출처 연습문제 3.4(p.85)는 Aᵀ = −A 인 정사각행렬을 skew-symmetric(또는 antisymmetric)이라 부르고, n 이 홀수이면 det A = 0 임을 보이라고 한다. 연습문제 2.4 c)(p.11)는 n × n antisymmetric 행렬 전체의 공간의 기저를 묻는다. 이 항목의 반대칭행렬의 정의는 출처의 것과 같다. 예시 '평면의 회전'의 X(t) 는 출처 1장 5절(p.21)의 회전 행렬 R_γ 에서 γ = t 인 것과 같은 행렬이고, 출처 1장 6절(p.25)은 R_γ 가 가역이고 역행렬이 R_{−γ} 라고 적는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 증명의 첨자 오식과 메모의 위치 셋을 고치고 Petrunin 겹침을 보완"
updated: 2026-12-16
---

:::statement
$n$, $m$은 자연수이고 $I$는 [[interval|구간]]이다. 행렬, $M_{m \times n}$, 성분, 열, 영행렬, $I_n$은 [[matrix|행렬]]의 것이고, 행렬의 곱은 [[matrix-product|행렬의 곱]], 전치행렬 $A^T$는 [[transpose|전치행렬]], 대각합 $\operatorname{tr}$은 [[trace|대각합]], 행렬식 $\det$는 [[determinant|행렬식]], 직교행렬은 [[orthogonal-matrix|직교행렬]]의 것이다. 행렬값 함수, 그 성분 함수와 열 함수, 연속, 미분가능, 미분계수, 도함수, 연속미분가능과 연산 $AC$, $uA$는 [[matrix-valued-functions|행렬값 함수]]의 것이고, 동차 선형 연립 방정식 $x' = A(t)x$는 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 것이며, 행렬해는 [[fundamental-matrix|기본해 행렬]]의 것이다.

**반대칭행렬.** $n \times n$ 행렬 $A$가 **반대칭행렬**(skew-symmetric matrix)이라는 것은 정확히 $A^T = -A$일 때이다.

**행렬값 함수의 전치.** $X : I \to M_{m \times n}$이 행렬값 함수이면 $t \in I$에서의 값이 $X(t)^T$인 행렬값 함수 $I \to M_{n \times m}$을 $X^T$로 쓴다.

다음이 성립한다. 아래에서 $s$, $t \in I$이다.

1. (전치와 미분) $X : I \to M_{m \times n}$이라 하자. $X^T$의 $(k, j)$ 성분 함수는 $X$의 $(j, k)$ 성분 함수 $x_{j,k}$이다. $X$가 $t$에서 연속이면 $X^T$도 $t$에서 연속이다. $X$가 $t$에서 미분가능하면 $X^T$도 $t$에서 미분가능하고
   $$
   (X^T)'(t) = \bigl(X'(t)\bigr)^T
   $$
   이다. $X$가 연속미분가능하면 $X^T$도 연속미분가능하다.
2. (반대칭행렬) $A$, $B$가 $n \times n$ 반대칭행렬이고 $\alpha$가 실수이면 다음이 성립한다.
   - (i) $A$의 대각성분은 모두 $0$이고 $\operatorname{tr} A = 0$이다.
   - (ii) $A + B$, $\alpha A$, $-A$는 반대칭행렬이고, $n \times n$ 영행렬은 반대칭행렬이다.
   - (iii) $n = 1$이면 반대칭행렬은 $1 \times 1$ 영행렬뿐이다.
3. (보존되는 곱) $K : I \to M_{n \times n}$이 연속인 행렬값 함수이고 모든 $t \in I$에서 $K(t)$가 반대칭행렬이라 하자. $X$가 $x' = K(t)x$의 행렬해이면 모든 $s$, $t \in I$에서
   $$
   \begin{aligned}
   X(t)^T X(t) &= X(s)^T X(s), \\
   \det X(t) &= \det X(s)
   \end{aligned}
   $$
   이다.
4. (직교성의 유지) $K$는 (3)의 것이다.
   - (i) $X$가 $x' = K(t)x$의 행렬해이고 어떤 $s \in I$에서 $X(s)$가 직교행렬이면, 모든 $t \in I$에서 $X(t)$는 직교행렬이고 $\det X(t) = \det X(s)$이다.
   - (ii) $s \in I$이고 $M$이 $n \times n$ 직교행렬이면 $X(s) = M$인 $x' = K(t)x$의 행렬해 $X$가 정확히 하나 있고, 모든 $t \in I$에서 $X(t)$는 행렬식이 $\det M$인 직교행렬이다.
5. (오른쪽에서 곱하는 꼴) $L : I \to M_{n \times n}$이 연속인 행렬값 함수이고 모든 $t \in I$에서 $L(t)$가 반대칭행렬이라 하자. $t$에서의 값이 $-L(t)$인 행렬값 함수를 $-L$로 쓴다. 행렬값 함수 $Y : I \to M_{n \times n}$이 **$Y' = YL$을 만족한다**는 것은 정확히 $Y$가 $I$에서 미분가능하고 모든 $t \in I$에서 $Y'(t) = Y(t)L(t)$일 때이다.
   - (i) $-L$은 연속이고 그 값은 모두 반대칭행렬이다. $Y$가 $Y' = YL$을 만족하는 것은 정확히 $Y^T$가 $x' = -L(t)x$의 행렬해일 때이다.
   - (ii) $Y$가 $Y' = YL$을 만족하면 모든 $s$, $t \in I$에서 $Y(t)Y(t)^T = Y(s)Y(s)^T$이고 $\det Y(t) = \det Y(s)$이다. 따라서 어떤 $s$에서 $Y(s)$가 직교행렬이면 모든 $t$에서 $Y(t)$는 직교행렬이다.
   - (iii) $s \in I$이고 $M$이 $n \times n$ 행렬이면 $Y' = YL$을 만족하고 $Y(s) = M$인 $Y$가 정확히 하나 있다. 특히 $Y' = YL$을 만족하는 두 행렬값 함수가 어느 한 시각에서 같은 값을 가지면 둘은 같다.
   - (iv) $Y$가 $Y' = YL$을 만족하면 모든 $k \in \{1, \dots, n\}$와 $t \in I$에서 $Y$의 $k$번째 열 함수 $\mathbf{y}_k$는 $t$에서 미분가능하고
     $$
     \begin{aligned}
     &\mathbf{y}_k'(t) \\
     &= l_{1,k}(t)\mathbf{y}_1(t) + \cdots \\
     &\quad + l_{n,k}(t)\mathbf{y}_n(t)
     \end{aligned}
     $$
     이다. 여기서 $l_{j,k}$는 $L$의 $(j, k)$ 성분 함수이고, 오른쪽은 $j$번째 항이 $l_{j,k}(t)\mathbf{y}_j(t)$인 $\mathbb{R}^n$의 벡터의 열의 합이다.
:::

:::english
Let $n$, $m$ be natural numbers and let $I$ be an interval. Matrices, $M_{m \times n}$, entries, columns, zero matrices, $I_n$, matrix products, the transpose $A^T$, the trace $\operatorname{tr}$, the determinant $\det$, and orthogonal matrices are as in the linear algebra course. Matrix-valued functions, their component functions and column functions, continuity, differentiability, derivatives, continuous differentiability, and the operations $AC$, $uA$ are as in the item on matrix-valued functions; the homogeneous linear system $x' = A(t)x$ and its matrix solutions are as in the ordinary differential equations course.

**Skew-symmetric matrices.** An $n \times n$ matrix $A$ is **skew-symmetric** exactly when $A^T = -A$.

**Transpose of a matrix-valued function.** If $X : I \to M_{m \times n}$ is a matrix-valued function, we write $X^T$ for the matrix-valued function $I \to M_{n \times m}$ whose value at $t \in I$ is $X(t)^T$.

The following hold, where $s$, $t \in I$.

1. (Transpose and differentiation) Let $X : I \to M_{m \times n}$. The $(k, j)$ component function of $X^T$ is the $(j, k)$ component function $x_{j,k}$ of $X$. If $X$ is continuous at $t$, so is $X^T$. If $X$ is differentiable at $t$, then $X^T$ is differentiable at $t$ and
   $$
   (X^T)'(t) = \bigl(X'(t)\bigr)^T.
   $$
   If $X$ is continuously differentiable, so is $X^T$.
2. (Skew-symmetric matrices) Let $A$, $B$ be $n \times n$ skew-symmetric matrices and let $\alpha$ be a real number.
   - (i) All diagonal entries of $A$ are $0$, and $\operatorname{tr} A = 0$.
   - (ii) $A + B$, $\alpha A$, $-A$ are skew-symmetric, and the $n \times n$ zero matrix is skew-symmetric.
   - (iii) If $n = 1$, the only skew-symmetric matrix is the $1 \times 1$ zero matrix.
3. (A conserved product) Let $K : I \to M_{n \times n}$ be a continuous matrix-valued function such that $K(t)$ is skew-symmetric for every $t \in I$. If $X$ is a matrix solution of $x' = K(t)x$, then for all $s$, $t \in I$
   $$
   \begin{aligned}
   X(t)^T X(t) &= X(s)^T X(s), \\
   \det X(t) &= \det X(s).
   \end{aligned}
   $$
4. (Orthogonality is preserved) Let $K$ be as in (3).
   - (i) If $X$ is a matrix solution of $x' = K(t)x$ and $X(s)$ is orthogonal for some $s \in I$, then $X(t)$ is orthogonal for every $t \in I$ and $\det X(t) = \det X(s)$.
   - (ii) If $s \in I$ and $M$ is an $n \times n$ orthogonal matrix, then there is exactly one matrix solution $X$ of $x' = K(t)x$ with $X(s) = M$, and for every $t \in I$, $X(t)$ is an orthogonal matrix with determinant $\det M$.
5. (Multiplication on the right) Let $L : I \to M_{n \times n}$ be a continuous matrix-valued function such that $L(t)$ is skew-symmetric for every $t \in I$, and write $-L$ for the matrix-valued function whose value at $t$ is $-L(t)$. A matrix-valued function $Y : I \to M_{n \times n}$ **satisfies $Y' = YL$** exactly when $Y$ is differentiable on $I$ and $Y'(t) = Y(t)L(t)$ for every $t \in I$.
   - (i) $-L$ is continuous and all its values are skew-symmetric. $Y$ satisfies $Y' = YL$ exactly when $Y^T$ is a matrix solution of $x' = -L(t)x$.
   - (ii) If $Y$ satisfies $Y' = YL$, then $Y(t)Y(t)^T = Y(s)Y(s)^T$ and $\det Y(t) = \det Y(s)$ for all $s$, $t \in I$. Hence if $Y(s)$ is orthogonal for some $s$, then $Y(t)$ is orthogonal for every $t$.
   - (iii) If $s \in I$ and $M$ is an $n \times n$ matrix, then there is exactly one $Y$ satisfying $Y' = YL$ with $Y(s) = M$. In particular, if two matrix-valued functions satisfying $Y' = YL$ take the same value at some time, they are equal.
   - (iv) If $Y$ satisfies $Y' = YL$, then for every $k \in \{1, \dots, n\}$ and $t \in I$ the $k$th column function $\mathbf{y}_k$ of $Y$ is differentiable at $t$ and
     $$
     \begin{aligned}
     &\mathbf{y}_k'(t) \\
     &= l_{1,k}(t)\mathbf{y}_1(t) + \cdots \\
     &\quad + l_{n,k}(t)\mathbf{y}_n(t),
     \end{aligned}
     $$
     where $l_{j,k}$ is the $(j, k)$ component function of $L$ and the right side is the sum of the list of vectors in $\mathbb{R}^n$ whose $j$th term is $l_{j,k}(t)\mathbf{y}_j(t)$.
:::

## 직관

팽이 위에 서로 직각인 길이 $1$인 화살표 몇 개를 그려 두고 팽이를 돌린다고 합시다. 화살표들은 방향을 바꾸지만 길이와 서로의 각은 그대로입니다. 행렬해 $X$의 열을 화살표로 보면, $X(t)^T X(t)$의 $(j, k)$ 성분은 $j$번째 열과 $k$번째 열의 내적이므로([[standard-inner-product|표준내적]]의 (5)) (3)은 "길이와 각이 그대로"라는 말입니다. 비유와 정의가 맞아떨어지는 곳은 계수가 반대칭이라는 조건입니다. 열 $x_j$, $x_k$의 내적의 도함수를 곱의 법칙으로 쓰면 $\langle Kx_j, x_k \rangle + \langle x_j, Kx_k \rangle = \langle x_j, (K^T + K)x_k \rangle$이고, $K^T = -K$이면 이것이 $0$입니다. 팽이의 비유와 달리 (3)은 처음 화살표들이 직각이 아니어도 성립합니다. 그때는 처음의 길이와 각이 그대로 남습니다.

반대칭행렬은 대각합이 $0$이므로 리우빌 공식에서 행렬식도 변하지 않습니다. 그래서 처음에 직교행렬이었던 행렬해는 행렬식의 부호까지 지킨 채 직교행렬로 남습니다((4)).

(5)는 계수를 오른쪽에서 곱하는 꼴입니다. 전치를 하면 곱의 순서가 뒤집혀 왼쪽에서 곱하는 꼴이 되고, $L^T = -L$이므로 계수는 $-L$이 됩니다. 이때 보존되는 것은 열끼리의 내적이 아니라 행끼리의 내적인 $Y(t)Y(t)^T$이고, 직교행렬에서는 둘이 같은 조건입니다.

## 증명

:::idea
전치는 성분의 자리만 바꾸므로 미분과 바꿀 수 있다. 그러면 $(X^T X)' = X^T K^T X + X^T K X = X^T(K^T + K)X = 0$이다.
:::

:::hint
$X(t)^T X(t)$의 성분 함수마다 도함수가 $0$임을 보이면, 구간 위에서 도함수가 $0$인 실함수는 상수함수라는 것을 쓸 수 있습니다.
:::

:::hint
(5)에서는 $(Y(t)L(t))^T = L(t)^T Y(t)^T$를 씁니다.
:::

:::proof
"행렬값 (n)"은 [[matrix-valued-functions|행렬값 함수]]의 번호이고 "전치 (n)"은 [[transpose|전치행렬]]의 번호이다. 행렬의 곱셈 법칙은 [[matrix-product-properties|행렬 곱의 성질]]의 것이다.

**(1).** $s \in I$이면 전치행렬의 정의에 의해 $X(s)^T$의 $(k, j)$ 성분은 $X(s)$의 $(j, k)$ 성분 $x_{j,k}(s)$이므로, $X^T$의 $(k, j)$ 성분 함수는 $x_{j,k}$이다. $X$가 $t$에서 연속이면 행렬값 함수의 연속의 정의에 의해 모든 $x_{j,k}$가 $t$에서 연속이므로 $X^T$의 모든 성분 함수가 $t$에서 연속이고 $X^T$는 $t$에서 연속이다. $X$가 $t$에서 미분가능하면 모든 $x_{j,k}$가 $t$에서 미분가능하므로 $X^T$는 $t$에서 미분가능하고, $(X^T)'(t)$의 $(k, j)$ 성분은 $x_{j,k}'(t)$이다. 이것은 $X'(t)$의 $(j, k)$ 성분이고, 전치행렬의 정의에 의해 $(X'(t))^T$의 $(k, j)$ 성분이다. [[matrix|행렬]]의 (2)에 의해 $(X^T)'(t) = (X'(t))^T$이다. $X$가 연속미분가능하면 모든 $x_{j,k}$가 연속미분가능하므로 $X^T$의 모든 성분 함수가 연속미분가능하고 $X^T$는 연속미분가능하다.

**(2).** (i) $k \in \{1, \dots, n\}$이라 하자. 전치행렬의 정의에 의해 $A^T$의 $(k, k)$ 성분은 $a_{k,k}$이고, 행렬의 (1)에 의해 $-A$의 $(k, k)$ 성분은 $-a_{k,k}$이다. $A^T = -A$이므로 행렬의 (2)에 의해 $a_{k,k} = -a_{k,k}$이고, $2a_{k,k} = 0$이므로 $a_{k,k} = 0$이다. [[trace|대각합]]의 (3)과 (2)에 의해 $\operatorname{tr} A = \operatorname{tr} A^T = \operatorname{tr}(-A) = -\operatorname{tr} A$이므로 $2\operatorname{tr} A = 0$이고 $\operatorname{tr} A = 0$이다.

(ii) 전치 (1)에 의해 $(A + B)^T = A^T + B^T = -A + (-B) = -(A + B)$이고 $(\alpha A)^T = \alpha A^T = \alpha(-A) = -(\alpha A)$이다(행렬의 (1)에 의해 $M_{n \times n}$은 벡터공간이다). $-A = (-1)A$이므로 $-A$도 반대칭행렬이다. 영행렬 $O$는 모든 성분이 $0$이므로 $O^T$의 모든 성분도 $0$이고, $O^T = O = -O$이다.

(iii) $n = 1$이면 $A$의 성분은 $(1, 1)$ 성분 하나이고 (i)에 의해 그것은 $0$이다. (ii)에 의해 $1 \times 1$ 영행렬은 반대칭행렬이다.

**(3).** $X$는 $I$에서 미분가능하고 모든 $t$에서 $X'(t) = K(t)X(t)$이다. (1)에 의해 $X^T$는 $I$에서 미분가능하고, 행렬값 (3)의 곱의 법칙에 의해 행렬값 함수 $X^T X$는 $I$에서 미분가능하며 $t \in I$에서
$$
\begin{aligned}
&(X^T X)'(t) \\
&= (X^T)'(t)X(t) + X(t)^T X'(t) \\
&= \bigl(K(t)X(t)\bigr)^T X(t) \\
&\quad + X(t)^T K(t)X(t)
\end{aligned}
$$
이다. 전치 (4)와 $K(t)^T = -K(t)$에 의해 $(K(t)X(t))^T = X(t)^T K(t)^T = X(t)^T(-K(t))$이고, 행렬의 곱의 결합법칙과 스칼라 법칙, 분배법칙에 의해 위의 값은 $-X(t)^T K(t)X(t) + X(t)^T K(t)X(t)$, 곧 영행렬이다. 따라서 $X^T X$의 모든 성분 함수는 $I$에서 미분가능하고 도함수가 모든 점에서 $0$이므로 [[derivative-and-monotonicity|도함수와 단조성]]의 (1)에 의해 상수함수이다. 행렬의 (2)에 의해 모든 $s$, $t$에서 $X(t)^T X(t) = X(s)^T X(s)$이다.

(2)의 (i)에 의해 모든 $t$에서 $\operatorname{tr} K(t) = 0$이므로 [[liouville-formula|리우빌 공식]]의 (4)에 의해 $\det X$는 상수함수이고, 모든 $s$, $t$에서 $\det X(t) = \det X(s)$이다.

**(4).** (i) [[orthogonal-matrix|직교행렬]]의 정의에 의해 $X(s)^T X(s) = I_n$이고, (3)에 의해 모든 $t$에서 $X(t)^T X(t) = I_n$이므로 $X(t)$는 직교행렬이다. 행렬식의 등식은 (3)이다.

(ii) [[fundamental-matrix|기본해 행렬]]의 (3)에 의해 $X(s) = M$인 행렬해가 정확히 하나 있다. (i)에 의해 모든 $t$에서 $X(t)$는 직교행렬이고 $\det X(t) = \det X(s) = \det M$이다.

**(5).** (i) 값이 $-1$인 상수함수는 연속이므로([[continuous-function]]) 행렬값 (2)에 의해 $-L = (-1)L$은 연속이고, (2)의 (ii)에 의해 그 값 $-L(t)$는 반대칭행렬이다.

$Y$가 $Y' = YL$을 만족한다고 하자. (1)에 의해 $Y^T$는 $I$에서 미분가능하고, 전치 (4)와 $L(t)^T = -L(t)$에 의해
$$
\begin{aligned}
(Y^T)'(t) &= \bigl(Y(t)L(t)\bigr)^T \\
&= L(t)^T Y(t)^T \\
&= \bigl(-L(t)\bigr)Y(t)^T
\end{aligned}
$$
이다. 따라서 $Y^T$는 $x' = -L(t)x$의 행렬해이다. 거꾸로 $Y^T$가 그 행렬해라고 하자. 전치 (1)에 의해 $Y = (Y^T)^T$이므로, 이 항목의 (1)을 $X = Y^T$에 쓰면 $Y$는 $I$에서 미분가능하고 $Y'(t) = ((Y^T)'(t))^T$이다. 전치 (4)와 전치 (1)에 의해
$$
\begin{aligned}
Y'(t) &= \bigl((Y^T)'(t)\bigr)^T \\
&= \bigl(-L(t)Y(t)^T\bigr)^T \\
&= (Y(t)^T)^T(-L(t))^T \\
&= Y(t)L(t)
\end{aligned}
$$
이다. 마지막 등식은 $(-L(t))^T = -L(t)^T = L(t)$이기 때문이다.

(ii) (i)에 의해 $X = Y^T$는 $x' = -L(t)x$의 행렬해이고, 계수 $-L$은 연속이며 값이 반대칭행렬이므로 (3)을 $K = -L$에 쓸 수 있다. 전치 (1)에 의해 $X(t)^T X(t) = Y(t)Y(t)^T$이므로 이것은 $t$에 무관하다. [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)에 의해 $\det Y(t) = \det X(t)$이므로 이것도 $t$에 무관하다. $Y(s)$가 직교행렬이면 직교행렬의 (2)의 (나)에 의해 $Y(s)Y(s)^T = I_n$이므로 모든 $t$에서 $Y(t)Y(t)^T = I_n$이고, 같은 (2)의 (나)에 의해 $Y(t)$는 직교행렬이다.

(iii) 기본해 행렬의 (3)에 의해 $Z(s) = M^T$인 $x' = -L(t)x$의 행렬해 $Z$가 정확히 하나 있다. $Y = Z^T$로 두면 $Y^T = Z$이므로 (i)에 의해 $Y$는 $Y' = YL$을 만족하고, 전치 (1)에 의해 $Y(s) = (M^T)^T = M$이다. $Y_1$, $Y_2$가 $Y' = YL$을 만족하고 $Y_1(s) = Y_2(s) = M$이면 (i)에 의해 $Y_1^T$, $Y_2^T$는 $x' = -L(t)x$의 행렬해이고 $s$에서 같은 값 $M^T$를 가지므로 기본해 행렬의 (3)에 의해 $Y_1^T = Y_2^T$이다. 전치 (1)에 의해 $Y_1 = Y_2$이다. 뒤 문장은 앞 문장을 그 시각과 그 공통의 값에 쓴 것이다.

(iv) 행렬값 (4)의 (i)에 의해 $\mathbf{y}_k$는 $t$에서 미분가능하고 $\mathbf{y}_k'(t)$는 $Y'(t) = Y(t)L(t)$의 $k$번째 열이다. 행렬의 곱의 정의에 의해 그 열은 $Y(t)$와 $L(t)$의 $k$번째 열의 곱이고, [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해 이것은 $j$번째 항이 ($L(t)$의 $k$번째 열의 $j$번째 값 $l_{j,k}(t)$)$\cdot$($Y(t)$의 $j$번째 열 $\mathbf{y}_j(t)$)인 열의 합이다. $\blacksquare$
:::

## 예시와 반례

:::example[평면의 회전]
$n = 2$, $I = \mathbb{R}$이고 $K(t)$가 늘 $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$인 상수 행렬값 함수라 합시다. 이 행렬의 전치는 $\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$이므로 반대칭행렬입니다. [[cosine-and-sine|코사인과 사인]]의 $\cos$, $\sin$으로
$$
X(t) = \begin{pmatrix} \cos t & -\sin t \\ \sin t & \cos t \end{pmatrix}
$$
로 두면 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해
$$
\begin{aligned}
X'(t) &= \begin{pmatrix} -\sin t & -\cos t \\ \cos t & -\sin t \end{pmatrix} \\
&= K(t)X(t)
\end{aligned}
$$
이므로 $X$는 행렬해입니다. 코사인과 사인의 (2)에 의해 $X(0) = I_2$는 직교행렬이므로, (4)의 (i)에 의해 모든 $t$에서 $X(t)$는 행렬식이 $1$인 직교행렬입니다. $X(t)^T X(t) = I_2$의 $(1, 1)$ 성분은 $(\cos t)^2 + (\sin t)^2 = 1$이고, 이것은 코사인과 사인의 (4)와 같은 등식입니다.
:::

:::example[직교행렬이 아닌 초깃값]
$n = 2$, $I = \mathbb{R}$이고 $K(t) = t\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이라 합시다. 성분 함수가 $0$, $-t$, $t$, $0$이므로 $K$는 연속이고, (2)의 (ii)에 의해 모든 값이 반대칭행렬입니다. [[fundamental-matrix|기본해 행렬]]의 (3)에 의해 $X(0) = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$인 행렬해 $X$가 하나 있고, 그것을 구하지 않아도 (3)에 의해 모든 $t$에서
$$
\begin{aligned}
X(t)^T X(t) &= \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} \\
&= \begin{pmatrix} 1 & 2 \\ 2 & 5 \end{pmatrix}
\end{aligned}
$$
이고 $\det X(t) = 1$입니다. [[standard-inner-product|표준내적]]의 (5)에 의해 $X(t)^T X(t)$의 $(j, k)$ 성분은 $X(t)$의 $j$번째 열과 $k$번째 열의 내적이므로, $X(t)$의 첫째 열의 길이는 늘 $1$, 둘째 열의 길이는 늘 $\sqrt{5}$이고 두 열의 내적은 늘 $2$입니다.
:::

:::counterexample[반대칭이 아닌 계수]
$n = 1$, $I = [0, 1]$이고 $K(t) = \begin{pmatrix} (1 + t)^{-1} \end{pmatrix}$라 합시다. [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)에 의해 $K$는 연속입니다. $X(t) = \begin{pmatrix} 1 + t \end{pmatrix}$로 두면 $X'(t) = \begin{pmatrix} 1 \end{pmatrix} = K(t)X(t)$이므로 $X$는 행렬해이고, $X(0) = \begin{pmatrix} 1 \end{pmatrix}$은 직교행렬입니다. 그러나 [[orthogonal-matrix|직교행렬]]의 (7)에 의해 $X(1) = \begin{pmatrix} 2 \end{pmatrix}$는 직교행렬이 아닙니다. (2)의 (iii)에 의해 $1 \times 1$ 반대칭행렬은 영행렬뿐이므로 $K(t)$는 반대칭이 아니고, (4)의 반대칭 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$n = 1$이면 (3)은 무엇을 말하는가?]
(2)의 (iii)에 의해 $K(t)$는 늘 영행렬이므로 행렬해 $X$는 $X'(t) = \begin{pmatrix} 0 \end{pmatrix}$을 만족하고, 성분 함수가 상수함수입니다([[derivative-and-monotonicity|도함수와 단조성]]의 (1)). (3)의 $X(t)^T X(t) = \begin{pmatrix} x(t)^2 \end{pmatrix}$이 상수라는 말은 이것과 맞습니다.
:::

:::check[$K$가 (3)의 것이고 행렬해 $X$가 $X(s) = 2I_n$을 만족하면 $X(t)^T X(t)$와 $\det X(t)$는 무엇인가?]
(3)에 의해 $X(t)^T X(t) = (2I_n)^T(2I_n) = 4I_n$이고, [[determinant-of-product|곱의 행렬식]]의 (4)에 의해 $\det X(t) = \det(2I_n) = 2^n$입니다. 곧 $X(t)$는 직교행렬의 $2$배입니다.
:::
