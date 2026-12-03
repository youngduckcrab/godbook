---
title: 행렬값 함수
title_en: Matrix-Valued Functions
aliases: [행렬값 함수의 미분, 행렬값 함수의 적분, 행렬 함수, 행렬식의 도함수, 역행렬의 도함수, matrix-valued function, derivative of a matrix-valued function, derivative of a determinant]
kind: definition
field: ordinary-differential-equations
msc: ["15A99", "34A30"]
level: undergrad
summary: 구간 위의 행렬값 함수의 연속, 미분, 적분을 성분마다 정의한다. 연속이 연산자 노름 거리의 연속과 같고 닫힌구간에서 연산자 노름이 유계라는 것, 합과 곱의 미분 규칙(곱의 순서를 지킨다), 도함수의 열, 행렬식의 도함수가 한 행씩 미분한 행렬의 행렬식들의 합이라는 것, 역행렬의 연속과 도함수, 적분의 선형성과 미적분의 기본정리를 진술한다.
requires: [mathematical-induction, interval, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, real-valued-function, real-function-space, finite-sum-of-vectors, double-sum-interchange, standard-basis, matrix, matrix-vector-product, matrix-product, matrix-product-properties, matrix-of-a-linear-map, invertible-matrix, minor-matrix, determinant, adjugate-matrix, adjugate-formula, bound-for-matrix-times-vector, continuous-function, continuity-of-sum-and-product, derivative, derivative-rules, differentiable-implies-continuous, continuously-differentiable, extreme-value-theorem, riemann-integral, oriented-integral, linearity-of-the-integral, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, metric-space-examples, continuous-map, continuity-agrees-with-analysis, euclidean-metric-on-rn, continuity-of-maps-into-rn, curves-and-mean-value-inequality, operator-norm, operator-norm-properties, continuity-into-linear-maps, continuity-in-metric-spaces, absolute-value]
sources:
  - ref: lebl-diffyqs
    loc: "3.3절 Linear systems of ODEs 의 첫 문단과 미분 규칙 (p.136); 3.9.1소절 First-order constant-coefficient 의 Integrating factor, 행렬 지수와 벡터값 함수의 곱의 미분 (p.177)"
    checked: original
    note: "출처 3.3절(p.136)은 행렬값 함수를 성분이 변수에 따라 변하는 행렬로 소개하고, 도함수 A′(t) 를 ij 성분이 a′_ij(t) 인 행렬값 함수로 정한 뒤, 합, 곱 A(t)B(t), 스칼라배, 상수 행렬 C 를 앞뒤에 곱한 CA(t), A(t)C 의 미분 규칙을 증명 없이 적고 'Note the order of the multiplication in the last two expressions' 라고 적는다. 이 항목의 (3)은 그 규칙들과 같은 내용이고 성분마다의 실함수의 미분으로 증명한다. 출처 p.177 은 상수 행렬 P 에 대하여 e^{tP} 와 벡터값 함수 x(t) 의 곱을 'the product rule' 로 미분하는데, 이 항목의 (3)의 (Ax)′ 규칙과 같은 꼴이다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.4절 General linear first-order systems 의 첫 문단, 식 (3.77) (p.80), 식 (3.78) (p.81), Theorem 3.9 의 증명과 그 뒤 문단 (p.81), Lemma 3.11 의 증명 (p.83); 연습문제 3.25, 3.26 (p.85); 3.1절 The matrix exponential, 식 (3.8) (p.60)"
    checked: original
    note: "출처 3.4절(p.80)은 행렬 A(t) 가 모든 계수가 미분가능할 때 미분가능하다고 하고 Ȧ(t) 를 계수의 도함수로 된 행렬로 정한 뒤, 곱의 법칙 (3.77) 과 det(A(t)) ≠ 0 일 때의 (A(t)⁻¹)′ = −A(t)⁻¹Ȧ(t)A(t)⁻¹ (3.78) 을 적고 증명을 연습문제 3.25(힌트: AA⁻¹ = I)로 넘긴다. 이 항목의 (6)의 (ii)는 (3.78) 과 같은 식이고, 그 증명은 XX⁻¹ = Iₙ 을 곱의 법칙으로 미분하는 힌트와 같은 발상이다. 역행렬이 미분가능하다는 것은 수반행렬의 공식과 (5)로 먼저 보인다. 출처는 Theorem 3.9 의 증명(p.81)에서 L(T) = max_{[0,T]}‖A(t)‖ 로 두는데, 이 항목의 (1)의 (ii)가 그런 상수가 있다는 것이다. 출처의 행렬 노름 ‖A‖ = sup_{|x|=1}|Ax| (3.8, p.60) 은 이 사이트에서 선형사상 T_A 의 연산자 노름이다. 출처 p.81 은 행렬값 함수의 적분 ∫_{t₀}^t A(s)ds 를 식 안에서 쓴다. 이 항목은 행렬값 함수의 적분을 성분마다 정의한다(7). 행렬식의 도함수 (5)의 (ii)는 첫째 열 전개와 n 에 대한 귀납으로 증명한다. 출처 Lemma 3.11 의 증명(p.83)은 리우빌 공식을 Π(t + ε, t) = I + A(t)ε + o(ε) 와 연습문제 3.26 의 det(I + εA + o(ε)) = 1 + ε tr(A) + o(ε)(힌트: 조르당 표준형)로 얻는다. 반례 '제곱의 도함수가 2A(t)A′(t) 와 다른 행렬값 함수'는 출처 p.81 이 (3.78) 다음에 적는 'Note that the order is important!' 와 같은 내용(곱의 순서를 지켜야 한다)이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(그론월의 연속 가정과 L = 0 경우, 인수분해의 강한 귀납). 자기 검토에서 경계 경우의 문장과 메모를 고쳤다."
added: 2026-12-02
---

:::statement
$m$, $n$, $p$는 자연수이다. 행렬, $M_{m \times n}$, 성분, 열, 행, 행렬의 덧셈과 스칼라배, 영행렬, 단위행렬 $I_n$은 [[matrix|행렬]]의 것이고, 행렬의 곱은 [[matrix-product]], 행렬과 벡터의 곱 $Av$와 선형사상 $T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]], 행렬식 $\det$는 [[determinant|행렬식]], 가역과 역행렬 $A^{-1}$은 [[invertible-matrix|가역행렬과 역행렬]]의 것이다. 구간은 [[interval]], 실함수와 그 연산은 [[real-valued-function]], 연속은 [[continuous-function]], 미분가능, 미분계수, 도함수는 [[derivative]], 연속미분가능은 [[continuously-differentiable]], "$\alpha$와 $\beta$ 사이에서 적분가능"과 방향 있는 적분은 [[oriented-integral]]의 것이다. $\mathbb{R}^n$에는 표준내적의 노름 $\lVert \cdot \rVert$와 [[euclidean-metric-on-rn|유클리드 거리]]를 주고, 구간에는 $\mathbb{R}$의 보통 거리의 부분공간 거리([[metric-space-examples]]의 (1), (3))를 준다. 곡선과 그 연속, 미분가능, 미분계수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이다. $L(\mathbb{R}^n, \mathbb{R}^m)$의 연산자 노름 $\lVert \cdot \rVert_{\mathrm{op}}$은 [[operator-norm|연산자 노름]]의 것이고 연산자 노름 거리는 [[operator-norm-properties]]의 (4)의 것이며, $\lVert A \rVert_F$는 [[bound-for-matrix-times-vector|행렬과 벡터의 곱의 어림]]의 프로베니우스 노름이다.

**행렬값 함수.** $I$가 구간일 때 함수 $A : I \to M_{m \times n}$을 $I$ 위의 **$m \times n$ 행렬값 함수**(matrix-valued function)라 한다. $j \in \{1, \dots, m\}$, $k \in \{1, \dots, n\}$마다 $t \in I$에서의 값이 $A(t)$의 $(j, k)$ 성분인 실함수 $I \to \mathbb{R}$를 $A$의 **$(j, k)$ 성분 함수**라 하고 $a_{j,k}$로 쓴다. 곧 $a_{j,k}(t) = (A(t))_{j,k}$이다. $k \in \{1, \dots, n\}$마다 $t$에서의 값이 $A(t)$의 $k$번째 열인 곡선 $I \to \mathbb{R}^m$을 $A$의 **$k$번째 열 함수**라 하고 $\mathbf{a}_k$로 쓴다. 다른 대문자로 이름 붙인 행렬값 함수의 성분 함수와 열 함수도 같은 글자의 소문자와 굵은 소문자로 쓴다.

**연속, 미분, 적분.** $A : I \to M_{m \times n}$이 행렬값 함수이고 $t \in I$라 하자.

- $A$가 $t$에서 **연속**인 것은 정확히 모든 성분 함수 $a_{j,k}$가 $t$에서 연속일 때이다. $I$의 모든 점에서 연속일 때 $A$가 연속이라 한다.
- $A$가 $t$에서 **미분가능**한 것은 정확히 모든 $a_{j,k}$가 $t$에서 미분가능할 때이다. 이때 $(j, k)$ 성분이 $a_{j,k}'(t)$인 $m \times n$ 행렬을 $A'(t)$로 쓰고 $A$의 $t$에서의 **미분계수**라 한다. $A$가 $I$의 모든 점에서 미분가능하면 $t$에서의 값이 $A'(t)$인 행렬값 함수 $A' : I \to M_{m \times n}$을 $A$의 **도함수**라 한다. 모든 $a_{j,k}$가 연속미분가능할 때 $A$가 **연속미분가능**하다고 한다.
- $\alpha$, $\beta$가 $I$의 원소일 때, $A$가 $\alpha$와 $\beta$ 사이에서 **적분가능**한 것은 정확히 모든 $a_{j,k}$가 $\alpha$와 $\beta$ 사이에서 적분가능할 때이다. 이때 $(j, k)$ 성분이 $\int_\alpha^\beta a_{j,k}$인 $m \times n$ 행렬을 $\int_\alpha^\beta A$로 쓰고 $A$의 $\alpha$에서 $\beta$까지의 **적분**이라 한다. 적분 변수를 쓴 $\int_\alpha^\beta A(s)\,ds$도 같은 뜻이다.

**연산.** $A, B : I \to M_{m \times n}$, $C : I \to M_{n \times p}$가 행렬값 함수이고 $u : I \to \mathbb{R}$가 실함수, $x : I \to \mathbb{R}^n$이 곡선이면, $t$에서의 값이 차례로 $A(t) + B(t)$, $u(t)A(t)$, $A(t)C(t)$, $A(t)x(t)$인 함수를 $A + B$, $uA$, $AC$, $Ax$로 쓴다. 앞의 셋은 행렬값 함수이고 $Ax$는 곡선 $I \to \mathbb{R}^m$이다. 행렬 $P$와 행렬값 함수의 곱은 값이 $P$인 상수 행렬값 함수와의 곱이다.

다음이 성립한다. 아래에서 $I$는 구간, $t \in I$이고, $\ell$, $q$는 자연수이다.

1. (연속의 판정과 어림) $A : I \to M_{m \times n}$이라 하자.
   - (i) $A$가 $t$에서 연속인 것은 정확히 $s \in I$에서의 값이 $T_{A(s)}$인 함수 $I \to L(\mathbb{R}^n, \mathbb{R}^m)$이 연산자 노름 거리로 $t$에서 연속일 때이고, 또 정확히 모든 열 함수 $\mathbf{a}_k$가 $t$에서 연속일 때이다.
   - (ii) $A$가 연속이면 $s \in I$에서의 값이 $\lVert T_{A(s)} \rVert_{\mathrm{op}}$인 실함수는 연속함수이다. 또 $a < b$이고 $[a, b] \subseteq I$이면, $0 \le K$인 실수 $K$가 있어 $[a, b]$의 모든 $s$와 모든 $v \in \mathbb{R}^n$에서 $\lVert T_{A(s)} \rVert_{\mathrm{op}} \le K$이고 $\lVert A(s)v \rVert \le K\lVert v \rVert$이다.
   - (iii) 모든 $s \in I$에서 $\lVert T_{A(s)} \rVert_{\mathrm{op}} \le \lVert A(s) \rVert_F$이다.
   - (iv) (시각과 벡터를 함께 움직이기) $A$가 $t$에서 연속이고 $w \in \mathbb{R}^n$이면, 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어 $s \in I$, $v \in \mathbb{R}^n$, $|s - t| < \delta$, $\lVert v - w \rVert < \delta$인 모든 $s$, $v$에서 $\lVert A(s)v - A(t)w \rVert < \varepsilon$이다.
2. (연산과 연속) $A, B : I \to M_{m \times n}$, $C : I \to M_{n \times p}$, $u : I \to \mathbb{R}$, 곡선 $x : I \to \mathbb{R}^n$이 모두 $t$에서 연속이면 $A + B$, $uA$, $AC$, $Ax$도 $t$에서 연속이다. 값이 한 행렬인 상수 행렬값 함수는 연속이다.
3. (미분의 계산 규칙) $A, B : I \to M_{m \times n}$, $C : I \to M_{n \times p}$, $u : I \to \mathbb{R}$, 곡선 $x : I \to \mathbb{R}^n$이 모두 $t$에서 미분가능하면 $A + B$, $uA$, $AC$, $Ax$도 $t$에서 미분가능하고
   $$
   \begin{aligned}
   (A + B)'(t) &= A'(t) + B'(t), \\
   (uA)'(t) &= u'(t)A(t) \\
   &\quad + u(t)A'(t), \\
   (AC)'(t) &= A'(t)C(t) \\
   &\quad + A(t)C'(t), \\
   (Ax)'(t) &= A'(t)x(t) \\
   &\quad + A(t)x'(t)
   \end{aligned}
   $$
   이다. 값이 한 행렬인 상수 행렬값 함수는 모든 점에서 미분가능하고 미분계수는 영행렬이다. $A$가 $t$에서 미분가능하고 $P$가 $\ell \times m$ 행렬, $Q$가 $n \times q$ 행렬이면 $(PA)'(t) = PA'(t)$이고 $(AQ)'(t) = A'(t)Q$이다. $A$가 $t$에서 미분가능하면 $A$는 $t$에서 연속이다.
4. (열 함수)
   - (i) $A : I \to M_{m \times n}$이 $t$에서 미분가능한 것은 정확히 모든 열 함수 $\mathbf{a}_k$가 $t$에서 미분가능할 때이고, 그때 $A'(t)$의 $k$번째 열은 $\mathbf{a}_k'(t)$이다.
   - (ii) $X, A : I \to M_{n \times n}$이고 $X$가 $t$에서 미분가능하면, $X'(t) = A(t)X(t)$인 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 $\mathbf{x}_k'(t) = A(t)\mathbf{x}_k(t)$일 때이다.
   - (iii) $\varphi_1, \dots, \varphi_n$이 곡선 $I \to \mathbb{R}^m$의 길이 $n$인 열이면, 모든 $k$에서 $k$번째 열 함수가 $\varphi_k$인 행렬값 함수 $I \to M_{m \times n}$이 정확히 하나 있다.
5. (행렬식) $X : I \to M_{n \times n}$이라 하고, $s \in I$에서의 값이 $\det X(s)$인 실함수를 $\det X$로 쓴다.
   - (i) $X$가 $t$에서 연속이면 $\det X$는 $t$에서 연속이다.
   - (ii) $X$가 $t$에서 미분가능하면 $\det X$는 $t$에서 미분가능하다. $i \in \{1, \dots, n\}$마다, $i$번째 행이 $X'(t)$의 $i$번째 행이고 나머지 행은 $X(t)$의 같은 번호의 행인 $n \times n$ 행렬을 $Y_i$라 하면
     $$
     \begin{aligned}
     &(\det X)'(t) \\
     &= \det Y_1 + \cdots + \det Y_n
     \end{aligned}
     $$
     이다. 오른쪽은 $i$번째 항이 $\det Y_i$인 길이 $n$인 실수의 열의 합이다. 특히 $n = 1$이면 $(\det X)'(t) = x_{1,1}'(t)$이다.
6. (역행렬) $X : I \to M_{n \times n}$이고 $I$의 모든 $s$에서 $\det X(s) \ne 0$이라 하자. 그러면 모든 $s$에서 $X(s)$는 가역이고, $s$에서의 값이 $X(s)^{-1}$인 행렬값 함수를 $X^{-1}$로 쓴다.
   - (i) $X$가 $t$에서 연속이면 $X^{-1}$도 $t$에서 연속이다.
   - (ii) $X$가 $t$에서 미분가능하면 $X^{-1}$도 $t$에서 미분가능하고
     $$
     \begin{aligned}
     &(X^{-1})'(t) \\
     &= -X(t)^{-1} X'(t) X(t)^{-1}
     \end{aligned}
     $$
     이다.
7. (적분) $A, B : I \to M_{m \times n}$, $\alpha$, $\beta \in I$, $c$는 실수이다.
   - (i) $A$가 연속이면 $A$는 $I$의 어느 두 점 사이에서도 적분가능하다.
   - (ii) $A$와 $B$가 $\alpha$와 $\beta$ 사이에서 적분가능하면 $A + B$와 $cA$도 그렇고, $\int_\alpha^\beta (A + B) = \int_\alpha^\beta A + \int_\alpha^\beta B$, $\int_\alpha^\beta cA = c\int_\alpha^\beta A$, $\int_\alpha^\beta A = -\int_\beta^\alpha A$이다.
   - (iii) $A$가 $\alpha$와 $\beta$ 사이에서 적분가능하고 $P$가 $\ell \times m$ 행렬, $Q$가 $n \times q$ 행렬이면 $PA$와 $AQ$도 그렇고 $\int_\alpha^\beta PA = P\int_\alpha^\beta A$, $\int_\alpha^\beta AQ = \bigl(\int_\alpha^\beta A\bigr)Q$이다.
   - (iv) (미적분의 기본정리) $A$가 연속이고 $r \in I$이면, $s$에서의 값이 $\int_r^s A$인 행렬값 함수 $I \to M_{m \times n}$은 연속미분가능하고 그 도함수는 $A$이다. $A$가 연속미분가능하면 $\int_\alpha^\beta A' = A(\beta) - A(\alpha)$이다.
:::

:::english
Here $m$, $n$, $p$ are natural numbers. Matrices, $M_{m \times n}$, entries, columns, rows, the sum and scalar multiple of matrices, the zero matrix, and the identity matrix $I_n$ are as in the entry on matrices; the matrix product, the product $Av$ of a matrix and a vector, the linear map $T_A$, the determinant $\det$, and invertibility with the inverse matrix $A^{-1}$ are as in their entries. Intervals, real functions and their operations, continuity, differentiability, derivatives, continuous differentiability, "integrable between $\alpha$ and $\beta$" and the oriented integral are as in their entries. $\mathbb{R}^n$ carries the norm $\lVert \cdot \rVert$ of the standard inner product and the Euclidean metric, and intervals carry the subspace metric of the usual metric on $\mathbb{R}$. Curves with their continuity, differentiability, and derivatives are as in the entry on derivatives of curves. The operator norm $\lVert \cdot \rVert_{\mathrm{op}}$ on $L(\mathbb{R}^n, \mathbb{R}^m)$ and the operator-norm metric are as in their entries, and $\lVert A \rVert_F$ is the Frobenius norm.

**Matrix-valued functions.** For an interval $I$, a function $A : I \to M_{m \times n}$ is called an **$m \times n$ matrix-valued function** on $I$. For $j \in \{1, \dots, m\}$ and $k \in \{1, \dots, n\}$, the real function $I \to \mathbb{R}$ whose value at $t \in I$ is the $(j, k)$ entry of $A(t)$ is called the **$(j, k)$ entry function** of $A$ and is written $a_{j,k}$; thus $a_{j,k}(t) = (A(t))_{j,k}$. For $k \in \{1, \dots, n\}$, the curve $I \to \mathbb{R}^m$ whose value at $t$ is the $k$th column of $A(t)$ is called the **$k$th column function** of $A$ and is written $\mathbf{a}_k$. Entry functions and column functions of matrix-valued functions named by other capital letters are written with the corresponding lowercase and bold lowercase letters.

**Continuity, derivatives, integrals.** Let $A : I \to M_{m \times n}$ be a matrix-valued function and $t \in I$.

- $A$ is **continuous** at $t$ precisely when every entry function $a_{j,k}$ is continuous at $t$. $A$ is called continuous when it is continuous at every point of $I$.
- $A$ is **differentiable** at $t$ precisely when every $a_{j,k}$ is differentiable at $t$. In that case the $m \times n$ matrix whose $(j, k)$ entry is $a_{j,k}'(t)$ is written $A'(t)$ and called the **derivative** of $A$ at $t$. If $A$ is differentiable at every point of $I$, the matrix-valued function $A' : I \to M_{m \times n}$ whose value at $t$ is $A'(t)$ is called the **derivative** of $A$. $A$ is called **continuously differentiable** when every $a_{j,k}$ is continuously differentiable.
- For elements $\alpha$, $\beta$ of $I$, $A$ is **integrable** between $\alpha$ and $\beta$ precisely when every $a_{j,k}$ is integrable between $\alpha$ and $\beta$. In that case the $m \times n$ matrix whose $(j, k)$ entry is $\int_\alpha^\beta a_{j,k}$ is written $\int_\alpha^\beta A$ and called the **integral** of $A$ from $\alpha$ to $\beta$. The notation $\int_\alpha^\beta A(s)\,ds$ with a variable of integration means the same.

**Operations.** If $A, B : I \to M_{m \times n}$ and $C : I \to M_{n \times p}$ are matrix-valued functions, $u : I \to \mathbb{R}$ is a real function, and $x : I \to \mathbb{R}^n$ is a curve, then $A + B$, $uA$, $AC$, $Ax$ denote the functions whose values at $t$ are $A(t) + B(t)$, $u(t)A(t)$, $A(t)C(t)$, $A(t)x(t)$, respectively. The first three are matrix-valued functions and $Ax$ is a curve $I \to \mathbb{R}^m$. The product of a matrix $P$ and a matrix-valued function is the product with the constant matrix-valued function whose value is $P$.

The following hold. Below, $I$ is an interval, $t \in I$, and $\ell$, $q$ are natural numbers.

1. (Criteria for continuity and a bound) Let $A : I \to M_{m \times n}$.
   - (i) $A$ is continuous at $t$ precisely when the function $I \to L(\mathbb{R}^n, \mathbb{R}^m)$ whose value at $s \in I$ is $T_{A(s)}$ is continuous at $t$ for the operator-norm metric, and also precisely when every column function $\mathbf{a}_k$ is continuous at $t$.
   - (ii) If $A$ is continuous, the real function whose value at $s \in I$ is $\lVert T_{A(s)} \rVert_{\mathrm{op}}$ is continuous. Moreover, if $a < b$ and $[a, b] \subseteq I$, there is a real number $K$ with $0 \le K$ such that $\lVert T_{A(s)} \rVert_{\mathrm{op}} \le K$ and $\lVert A(s)v \rVert \le K\lVert v \rVert$ for all $s$ in $[a, b]$ and all $v \in \mathbb{R}^n$.
   - (iii) $\lVert T_{A(s)} \rVert_{\mathrm{op}} \le \lVert A(s) \rVert_F$ for every $s \in I$.
   - (iv) (Moving the time and the vector together) If $A$ is continuous at $t$ and $w \in \mathbb{R}^n$, then for every positive $\varepsilon$ there is a positive $\delta$ such that $\lVert A(s)v - A(t)w \rVert < \varepsilon$ for all $s \in I$ and $v \in \mathbb{R}^n$ with $|s - t| < \delta$ and $\lVert v - w \rVert < \delta$.
2. (Operations and continuity) If $A, B : I \to M_{m \times n}$, $C : I \to M_{n \times p}$, $u : I \to \mathbb{R}$, and a curve $x : I \to \mathbb{R}^n$ are all continuous at $t$, then $A + B$, $uA$, $AC$, $Ax$ are continuous at $t$. A constant matrix-valued function is continuous.
3. (Rules of differentiation) If $A, B : I \to M_{m \times n}$, $C : I \to M_{n \times p}$, $u : I \to \mathbb{R}$, and a curve $x : I \to \mathbb{R}^n$ are all differentiable at $t$, then $A + B$, $uA$, $AC$, $Ax$ are differentiable at $t$ and
   $$
   \begin{aligned}
   (A + B)'(t) &= A'(t) + B'(t), \\
   (uA)'(t) &= u'(t)A(t) \\
   &\quad + u(t)A'(t), \\
   (AC)'(t) &= A'(t)C(t) \\
   &\quad + A(t)C'(t), \\
   (Ax)'(t) &= A'(t)x(t) \\
   &\quad + A(t)x'(t).
   \end{aligned}
   $$
   A constant matrix-valued function is differentiable at every point with derivative the zero matrix. If $A$ is differentiable at $t$, $P$ is an $\ell \times m$ matrix and $Q$ is an $n \times q$ matrix, then $(PA)'(t) = PA'(t)$ and $(AQ)'(t) = A'(t)Q$. If $A$ is differentiable at $t$, then $A$ is continuous at $t$.
4. (Column functions)
   - (i) $A : I \to M_{m \times n}$ is differentiable at $t$ precisely when every column function $\mathbf{a}_k$ is differentiable at $t$, and then the $k$th column of $A'(t)$ is $\mathbf{a}_k'(t)$.
   - (ii) If $X, A : I \to M_{n \times n}$ and $X$ is differentiable at $t$, then $X'(t) = A(t)X(t)$ precisely when $\mathbf{x}_k'(t) = A(t)\mathbf{x}_k(t)$ for every $k \in \{1, \dots, n\}$.
   - (iii) If $\varphi_1, \dots, \varphi_n$ is a sequence of length $n$ of curves $I \to \mathbb{R}^m$, there is exactly one matrix-valued function $I \to M_{m \times n}$ whose $k$th column function is $\varphi_k$ for every $k$.
5. (Determinant) Let $X : I \to M_{n \times n}$, and write $\det X$ for the real function whose value at $s \in I$ is $\det X(s)$.
   - (i) If $X$ is continuous at $t$, then $\det X$ is continuous at $t$.
   - (ii) If $X$ is differentiable at $t$, then $\det X$ is differentiable at $t$. For each $i \in \{1, \dots, n\}$, let $Y_i$ be the $n \times n$ matrix whose $i$th row is the $i$th row of $X'(t)$ and whose other rows are the rows of $X(t)$ with the same index. Then
     $$
     \begin{aligned}
     &(\det X)'(t) \\
     &= \det Y_1 + \cdots + \det Y_n,
     \end{aligned}
     $$
     where the right-hand side is the sum of the sequence of real numbers of length $n$ whose $i$th term is $\det Y_i$. In particular, if $n = 1$ then $(\det X)'(t) = x_{1,1}'(t)$.
6. (Inverse) Let $X : I \to M_{n \times n}$ with $\det X(s) \ne 0$ for every $s$ in $I$. Then $X(s)$ is invertible for every $s$, and the matrix-valued function whose value at $s$ is $X(s)^{-1}$ is written $X^{-1}$.
   - (i) If $X$ is continuous at $t$, then so is $X^{-1}$.
   - (ii) If $X$ is differentiable at $t$, then so is $X^{-1}$, and
     $$
     \begin{aligned}
     &(X^{-1})'(t) \\
     &= -X(t)^{-1} X'(t) X(t)^{-1}.
     \end{aligned}
     $$
7. (Integrals) Let $A, B : I \to M_{m \times n}$, $\alpha$, $\beta \in I$, and let $c$ be a real number.
   - (i) If $A$ is continuous, then $A$ is integrable between any two points of $I$.
   - (ii) If $A$ and $B$ are integrable between $\alpha$ and $\beta$, then so are $A + B$ and $cA$, and $\int_\alpha^\beta (A + B) = \int_\alpha^\beta A + \int_\alpha^\beta B$, $\int_\alpha^\beta cA = c\int_\alpha^\beta A$, $\int_\alpha^\beta A = -\int_\beta^\alpha A$.
   - (iii) If $A$ is integrable between $\alpha$ and $\beta$, $P$ is an $\ell \times m$ matrix, and $Q$ is an $n \times q$ matrix, then $PA$ and $AQ$ are integrable between $\alpha$ and $\beta$, and $\int_\alpha^\beta PA = P\int_\alpha^\beta A$, $\int_\alpha^\beta AQ = \bigl(\int_\alpha^\beta A\bigr)Q$.
   - (iv) (Fundamental theorem of calculus) If $A$ is continuous and $r \in I$, the matrix-valued function $I \to M_{m \times n}$ whose value at $s$ is $\int_r^s A$ is continuously differentiable with derivative $A$. If $A$ is continuously differentiable, then $\int_\alpha^\beta A' = A(\beta) - A(\alpha)$.
:::

## 직관

행렬값 함수는 시각마다 숫자 $mn$개가 적힌 표를 하나씩 내놓는 함수입니다. 표의 한 칸만 따라가면 실함수 하나이므로, 연속, 미분, 적분을 모두 칸마다 하면 됩니다. 이것은 곡선의 미분을 좌표마다 한 것과 같은 생각입니다.

칸마다 계산해도, 곱의 미분에서는 실수의 곱과 달리 인수의 순서를 바꿀 수 없습니다. $A(t)C(t)$의 한 칸은 $a_{j,l}(t)c_{l,k}(t)$들의 합이고, 실함수의 곱의 법칙을 칸마다 쓰면 $A'$이 늘 왼쪽, $C'$이 늘 오른쪽에 남습니다. 아래 반례 '제곱의 도함수가 2A(t)A′(t) 와 다른 행렬값 함수'가 순서를 바꾸면 틀릴 수 있다는 것을 보입니다.

행렬식은 행마다 선형인 함수입니다. 그래서 행렬식의 도함수는 "한 번에 한 행만 움직이고 나머지 행은 멈춘 채로 잰 변화"를 모든 행에 대해 더한 것입니다. 실수 두 개의 곱 $fg$의 도함수가 $f'g + fg'$인 것을 $n$개의 행으로 늘린 모습입니다.

## 성질의 증명

:::proof
증명에서 다음 두 사실을 쓴다. $N$은 $0$ 이상인 정수이고 $g_1, \dots, g_N$은 $I$ 위의 실함수의 열이며, $s$에서의 값이 $g_1(s) + \cdots + g_N(s)$인 함수를 $G$라 한다(합은 [[finite-sum-of-vectors|벡터의 유한 합]]을 $\mathbb{R}$에 쓴 것).

- (가) 모든 $g_l$이 $t$에서 연속이면 $G$는 $t$에서 연속이다. 모든 $g_l$이 $t$에서 미분가능하면 $G$는 $t$에서 미분가능하고 $G'(t) = g_1'(t) + \cdots + g_N'(t)$이다.
- (나) $\alpha$, $\beta \in I$이고 모든 $g_l$이 $\alpha$와 $\beta$ 사이에서 적분가능하면 $G$도 그렇고 $\int_\alpha^\beta G = \int_\alpha^\beta g_1 + \cdots + \int_\alpha^\beta g_N$이다.

$N$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $N = 0$이면 $G$는 값이 $0$인 상수함수이므로 [[continuous-function]]의 (4)에 의해 연속이고, [[derivative]]의 (1)에 의해 미분가능하며 미분계수는 $0$(빈 합)이고, [[oriented-integral]]의 (4)에 의해 적분가능하며 적분은 $0$(빈 합)이다. $N$에서 성립한다고 하고 길이 $N + 1$인 열을 생각하자. [[finite-sum-of-vectors|벡터의 유한 합]]의 정의에 의해 $G(s) = \bigl(g_1(s) + \cdots + g_N(s)\bigr) + g_{N+1}(s)$이므로, 귀납 가정과 [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (1), [[derivative-rules|미분의 계산 규칙]]의 (2), [[linearity-of-the-integral]]의 (6)에 의해 $N + 1$에서도 성립한다(미분계수와 적분의 식은 다시 합의 정의로 묶는다).

또 행렬이나 $\mathbb{R}^m$의 원소의 같음은 [[matrix|행렬]]의 (2)와 함수의 같음([[real-function-space]])에 의해 성분마다 확인한다.

**(1)의 증명.** (i) $s \in I$에서의 값이 $T_{A(s)}$인 함수를 $F : I \to L(\mathbb{R}^n, \mathbb{R}^m)$이라 하자. [[matrix-of-a-linear-map|선형사상의 행렬]]의 (2)에 의해 $[F(s)] = A(s)$이므로 [[continuity-into-linear-maps|선형사상값 함수의 연속]]의 $F$의 $(j, k)$ 성분 함수는 $a_{j,k}$이고, [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)에 의해 $F(s)e_k = A(s)e_k$는 $A(s)$의 $k$번째 열이므로 $F$의 $k$번째 열 함수는 $\mathbf{a}_k$이다. $I$는 거리공간이다([[metric-space-examples]]의 (1), (3)). [[continuity-into-linear-maps|선형사상값 함수의 연속]]의 (2)에 의해 $F$가 $t$에서 연속인 것은 정확히 모든 $a_{j,k}$가 위상의 뜻으로 $t$에서 연속일 때이고, [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 그것은 모든 $a_{j,k}$가 [[continuous-function]]의 뜻으로 $t$에서 연속일 때, 곧 $A$가 $t$에서 연속일 때이다. 또 [[continuity-into-linear-maps|선형사상값 함수의 연속]]의 (3)에 의해 $F$가 $t$에서 연속인 것은 정확히 모든 $\mathbf{a}_k$가 $t$에서 연속일 때이다.

(ii) $A$가 연속이면 (i)에 의해 $F$는 연속이고, [[operator-norm-properties]]의 (5)의 (ii)에 의해 $s$에서의 값이 $\lVert F(s) \rVert_{\mathrm{op}}$인 함수 $I \to \mathbb{R}$는 연속이며, [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 이것은 연속함수이다. $a < b$이고 $[a, b] \subseteq I$이면 [[extreme-value-theorem|최대·최소 정리]]의 (3)에 의해 $[a, b]$의 모든 $s$에서 $\lVert F(s) \rVert_{\mathrm{op}} \le \lVert F(c) \rVert_{\mathrm{op}}$인 $c \in [a, b]$가 있다. $K = \lVert F(c) \rVert_{\mathrm{op}}$로 두면 [[operator-norm|연산자 노름]]의 (1)에 의해 $0 \le K$이고, $s \in [a, b]$, $v \in \mathbb{R}^n$이면 그 항목의 (2)와 $0 \le \lVert v \rVert$, [[order-properties-of-reals]]의 (4)의 (iii)에 의해 $\lVert A(s)v \rVert = \lVert F(s)v \rVert \le \lVert F(s) \rVert_{\mathrm{op}} \lVert v \rVert \le K\lVert v \rVert$이다.

(iii) [[operator-norm|연산자 노름]]의 (5)의 (ii)를 $T = T_{A(s)}$에 쓰면 $[T] = A(s)$이므로 $\lVert T_{A(s)} \rVert_{\mathrm{op}} \le \lVert A(s) \rVert_F$이다.

(iv) $\varepsilon > 0$이라 하고 $K_0 = \lVert F(t) \rVert_{\mathrm{op}}$로 두자. (i)에 의해 $F$는 $t$에서 연속이므로 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)과 [[operator-norm-properties]]의 (4)에 의해 양수 $\delta_1$이 있어 $s \in I$, $|s - t| < \delta_1$이면 $\lVert F(s) - F(t) \rVert_{\mathrm{op}} < \varepsilon / (2(\lVert w \rVert + 1))$이다. $\delta$를 $\delta_1$, $1$, $\varepsilon / (2(K_0 + 1))$ 가운데 가장 작은 것으로 두자([[absolute-value]]의 (10)을 두 번 쓴다). $s \in I$, $v \in \mathbb{R}^n$이고 $|s - t| < \delta$, $\lVert v - w \rVert < \delta$이면 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 $\lVert v \rVert \le \lVert w \rVert + \lVert v - w \rVert < \lVert w \rVert + 1$이고, [[operator-norm-properties]]의 (3)의 (iii)에 의해
$$
\begin{aligned}
&\lVert A(s)v - A(t)w \rVert \\
&\quad \le \lVert F(s) - F(t) \rVert_{\mathrm{op}} \lVert v \rVert \\
&\qquad + K_0\lVert v - w \rVert \\
&\quad < \frac{\varepsilon}{2} + \frac{K_0\varepsilon}{2(K_0 + 1)} \le \varepsilon
\end{aligned}
$$
이다. 마지막 부등식은 $0 \le K_0 < K_0 + 1$에서 나온다. 앞의 $<$는 $\lVert v \rVert < \lVert w \rVert + 1$과 $0 \le K_0$, $\lVert v - w \rVert < \varepsilon/(2(K_0 + 1))$을 [[order-properties-of-reals]]의 (4)로 곱해 얻는다(앞 항은 $\lVert F(s) - F(t) \rVert_{\mathrm{op}} = 0$이어도 $\varepsilon/2$보다 작다).

**(2)의 증명.** (1)의 (i)에 의해 $s$에서의 값이 $T_{A(s)}$, $T_{B(s)}$, $T_{C(s)}$인 함수는 $t$에서 연속이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (4)에 의해 $T_{A(s) + B(s)} = T_{A(s)} + T_{B(s)}$이고 $T_{u(s)A(s)} = u(s)T_{A(s)}$이며, [[matrix-product]]의 (1)에 의해 $T_{A(s)C(s)} = T_{A(s)} \circ T_{C(s)}$이다. 실함수 $u$는 위상의 뜻으로도 $t$에서 연속이다([[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)). 따라서 [[operator-norm-properties]]의 (5)의 (ii)에 의해 $s$에서의 값이 $T_{(A+B)(s)}$, $T_{(uA)(s)}$, $T_{(AC)(s)}$인 함수와 $s$에서의 값이 $T_{A(s)}x(s) = A(s)x(s)$인 곡선은 $t$에서 연속이다. 앞의 셋에 (1)의 (i)을 쓰면 $A + B$, $uA$, $AC$가 $t$에서 연속이다. 상수 행렬값 함수의 성분 함수는 상수함수이므로 [[continuous-function]]의 (4)에 의해 연속이다.

**(3)의 증명.** $j$, $k$를 고정한다. [[matrix|행렬]]의 (1)에 의해 $A + B$와 $uA$의 $(j, k)$ 성분 함수는 $a_{j,k} + b_{j,k}$와 $u\,a_{j,k}$이므로, [[derivative-rules|미분의 계산 규칙]]의 (2), (4)에 의해 $t$에서 미분가능하고 미분계수는 $a_{j,k}'(t) + b_{j,k}'(t)$, $u'(t)a_{j,k}(t) + u(t)a_{j,k}'(t)$이다. 이것은 차례로 $A'(t) + B'(t)$, $u'(t)A(t) + u(t)A'(t)$의 $(j, k)$ 성분이다. [[matrix-product]]의 (2)에 의해 $AC$의 $(j, k)$ 성분 함수의 $s$에서의 값은 $a_{j,1}(s)c_{1,k}(s) + \cdots + a_{j,n}(s)c_{n,k}(s)$이다. (가)와 [[derivative-rules|미분의 계산 규칙]]의 (4)에 의해 이 함수는 $t$에서 미분가능하고, 미분계수는 $l$번째 항이 $a_{j,l}'(t)c_{l,k}(t) + a_{j,l}(t)c_{l,k}'(t)$인 길이 $n$인 열의 합이다. [[finite-sum-of-vectors|벡터의 유한 합]]의 (H3)에 의해 이것은 $\bigl(a_{j,1}'(t)c_{1,k}(t) + \cdots + a_{j,n}'(t)c_{n,k}(t)\bigr) + \bigl(a_{j,1}(t)c_{1,k}'(t) + \cdots + a_{j,n}(t)c_{n,k}'(t)\bigr)$이고, [[matrix-product]]의 (2)에 의해 $A'(t)C(t) + A(t)C'(t)$의 $(j, k)$ 성분이다.

$Ax$의 $j$번째 성분 함수는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $s$에서의 값이 $a_{j,1}(s)x_1(s) + \cdots + a_{j,n}(s)x_n(s)$인 함수이다. $x$가 $t$에서 미분가능하므로 곡선의 미분의 정의에 의해 모든 $x_k$가 $t$에서 미분가능하고 $x'(t)$의 $k$에서의 값은 $x_k'(t)$이다. 위와 같은 계산으로 이 성분 함수는 $t$에서 미분가능하고 그 미분계수는 $A'(t)x(t) + A(t)x'(t)$의 $j$에서의 값이다. 따라서 곡선의 미분의 정의에 의해 $Ax$는 $t$에서 미분가능하고 $(Ax)'(t) = A'(t)x(t) + A(t)x'(t)$이다.

상수 행렬값 함수의 성분 함수는 상수함수이므로 [[derivative]]의 (1)에 의해 모든 점에서 미분가능하고 미분계수는 $0$이다. 곧 미분계수는 영행렬이다. $P$가 $\ell \times m$ 행렬이면 [[matrix-product]]의 (2)에 의해 $PA$의 $(j, k)$ 성분 함수의 $s$에서의 값은 $p_{j,1}a_{1,k}(s) + \cdots + p_{j,m}a_{m,k}(s)$이고, (가)와 [[derivative-rules|미분의 계산 규칙]]의 (1)에 의해 그 $t$에서의 미분계수는 $p_{j,1}a_{1,k}'(t) + \cdots + p_{j,m}a_{m,k}'(t)$, 곧 $PA'(t)$의 $(j, k)$ 성분이다. $AQ$도 같은 계산으로 $(AQ)'(t) = A'(t)Q$이다. 마지막 문장은 [[differentiable-implies-continuous|미분가능하면 연속]]의 (1)을 성분 함수마다 쓴 것이다.

**(4)의 증명.** (i) [[matrix|행렬]]의 열의 정의에 의해 $\mathbf{a}_k$의 $j$번째 성분 함수는 $a_{j,k}$이다. 곡선의 미분의 정의에 의해 $\mathbf{a}_k$가 $t$에서 미분가능한 것은 정확히 모든 $j$에서 $a_{j,k}$가 그럴 때이므로, $A$가 $t$에서 미분가능한 것은 정확히 모든 $\mathbf{a}_k$가 그럴 때이다. 그때 $A'(t)$의 $k$번째 열의 $j$번째 값은 $a_{j,k}'(t)$이고, 이것은 $\mathbf{a}_k'(t)$의 $j$번째 값이다.

(ii) [[matrix-product]]의 정의에 의해 $A(t)X(t)$의 $k$번째 열은 $A(t)\mathbf{x}_k(t)$이다. [[matrix|행렬]]의 (3)에 의해 $X'(t) = A(t)X(t)$인 것은 정확히 모든 $k$에서 두 행렬의 $k$번째 열이 같을 때이고, (i)에 의해 $X'(t)$의 $k$번째 열은 $\mathbf{x}_k'(t)$이다.

(iii) $s \in I$마다 [[matrix|행렬]]의 (4)에 의해 $k$번째 열이 $\varphi_k(s)$인 $m \times n$ 행렬이 정확히 하나 있으므로, [[real-function-space|(G)]]에 의해 $s$에서의 값이 그 행렬인 함수 $\Phi : I \to M_{m \times n}$이 있고, 그 $k$번째 열 함수는 $\varphi_k$이다. 같은 성질을 갖는 행렬값 함수 $\Psi$가 있으면 모든 $s$와 $k$에서 $\Psi(s)$와 $\Phi(s)$의 $k$번째 열이 같으므로 [[matrix|행렬]]의 (3)에 의해 $\Psi(s) = \Phi(s)$이고, 따라서 $\Psi = \Phi$이다.

**(5)의 증명.** $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로, 모든 구간 $I$, 모든 $t \in I$, 모든 $X : I \to M_{n \times n}$에 대하여 (i)과 (ii)가 성립함을 보인다.

$n = 1$이면 [[determinant|행렬식]]의 (2)에 의해 모든 $s$에서 $\det X(s) = x_{1,1}(s)$이므로 $\det X = x_{1,1}$이다. 따라서 (i)이 성립하고, $X$가 $t$에서 미분가능하면 $\det X$는 $t$에서 미분가능하며 $(\det X)'(t) = x_{1,1}'(t)$이다. $Y_1$은 $X'(t)$의 첫째 행을 행으로 갖는 $1 \times 1$ 행렬이므로 $Y_1 = X'(t)$이고 $\det Y_1 = x_{1,1}'(t)$이며, 길이 $1$인 열의 합은 그 항이다([[finite-sum-of-vectors|벡터의 유한 합]]의 (H0)).

$n \ge 2$라 하고 $n - 1$에서 성립한다고 하자. $j \in \{1, \dots, n\}$마다 $s \in I$에서의 값이 [[minor-matrix|소행렬]] $X(s)^{(j,1)}$인 $(n - 1) \times (n - 1)$ 행렬값 함수를 $M_j$라 하고, $g_j = \det M_j$라 하자. [[minor-matrix|소행렬]]의 (2)에 의해 $M_j$의 $(i, l)$ 성분 함수는 $x_{s_j(i), l+1}$이다. [[determinant|행렬식]]의 (3)에 의해 모든 $s \in I$에서
$$
\begin{aligned}
\det X(s) &= (-1)^{1+1} x_{1,1}(s) g_1(s) \\
&\quad + \cdots \\
&\quad + (-1)^{n+1} x_{n,1}(s) g_n(s)
\end{aligned}
$$
이다.

(i) $X$가 $t$에서 연속이면 $M_j$의 성분 함수가 모두 $t$에서 연속이므로 귀납 가정에 의해 $g_j$는 $t$에서 연속이다. [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (1)에 의해 $s$에서의 값이 $(-1)^{j+1}x_{j,1}(s)g_j(s)$인 함수는 $t$에서 연속이고, (가)에 의해 $\det X$는 $t$에서 연속이다.

(ii) $X$가 $t$에서 미분가능하다고 하자. $M_j$의 성분 함수가 모두 $t$에서 미분가능하므로 $M_j$는 $t$에서 미분가능하고, [[minor-matrix|소행렬]]의 (2)를 행렬 $X'(t)$에 쓰면 $M_j'(t) = X'(t)^{(j,1)}$이다. $r \in \{1, \dots, n - 1\}$마다, $r$번째 행이 $M_j'(t)$의 $r$번째 행이고 나머지 행은 $M_j(t)$의 같은 번호의 행인 $(n - 1) \times (n - 1)$ 행렬을 $Z_{j,r}$라 하자. 귀납 가정에 의해 $g_j$는 $t$에서 미분가능하고
$$
g_j'(t) = \det Z_{j,1} + \cdots + \det Z_{j,n-1}
$$
이다. [[derivative-rules|미분의 계산 규칙]]의 (1), (4)와 (가)에 의해 $\det X$는 $t$에서 미분가능하고, [[finite-sum-of-vectors|벡터의 유한 합]]의 (H3)으로 나누면 $(\det X)'(t) = S_1 + S_2$이다. 여기서 $S_1$은 $j$번째 항이 $(-1)^{j+1}x_{j,1}'(t)g_j(t)$인 길이 $n$인 열의 합이고, $S_2$는 $j$번째 항이 $(-1)^{j+1}x_{j,1}(t)g_j'(t)$인 길이 $n$인 열의 합이다.

이제 $\det Y_1 + \cdots + \det Y_n$을 계산한다. $i$를 고정하자. $Y_i$와 $X(t)$는 $i$번째 행을 뺀 모든 행에서 같다. [[determinant|행렬식]]의 (3)에 의해 $\det Y_i$는 $j$번째 항이 $(-1)^{j+1}(Y_i)_{j,1}\det Y_i^{(j,1)}$인 길이 $n$인 열의 합이다.

- $j = i$인 항: $(Y_i)_{i,1} = x_{i,1}'(t)$이고, [[minor-matrix|소행렬]]의 (3)의 (i)에 의해 $Y_i^{(i,1)} = X(t)^{(i,1)} = M_i(t)$이다. 따라서 이 항은 $(-1)^{i+1}x_{i,1}'(t)g_i(t)$이다.
- $j \ne i$인 항: $(Y_i)_{j,1} = x_{j,1}(t)$이다. $r$을 $i < j$이면 $i$, $i > j$이면 $i - 1$로 두면, [[minor-matrix|소행렬]]의 (3)의 (ii)에 의해 $s_j(r) = i$이고 $Y_i^{(j,1)}$와 $M_j(t)$는 $r$번째 행을 뺀 모든 행에서 같으며, $Y_i^{(j,1)}$의 $r$번째 행의 $l$번째 값은 $(Y_i)_{i, s_1(l)} = x_{i, l+1}'(t)$이다(그 항목의 (1)에 의해 $s_1(l) = l + 1$). 한편 그 항목의 (2)에 의해 $M_j'(t)$의 $r$번째 행의 $l$번째 값은 $x_{s_j(r), l+1}'(t) = x_{i,l+1}'(t)$이다. 따라서 $Y_i^{(j,1)} = Z_{j,r}$이고, 이 항은 $(-1)^{j+1}x_{j,1}(t)\det Z_{j,r}$이다.

$i$, $j \in \{1, \dots, n\}$에 대하여 실수 $u_{i,j}$, $w_{i,j}$를 다음과 같이 정한다. $u_{i,i} = (-1)^{i+1}x_{i,1}'(t)g_i(t)$이고 $j \ne i$이면 $u_{i,j} = 0$이다. $w_{i,i} = 0$이고, $j \ne i$이면 $w_{i,j} = (-1)^{j+1}x_{j,1}(t)\det Z_{j,r}$이다($r$은 위에서 $i$와 $j$로 정한 수). 위의 두 경우에 의해 $\det Y_i$의 전개의 $j$번째 항은 $u_{i,j} + w_{i,j}$이므로, (H3)과 (H7)에 의해
$$
\begin{aligned}
\det Y_i &= (-1)^{i+1}x_{i,1}'(t)g_i(t) \\
&\quad + (w_{i,1} + \cdots + w_{i,n})
\end{aligned}
$$
이다. $i$에 대하여 더하면 (H3)에 의해 $\det Y_1 + \cdots + \det Y_n$은 $S_1$과, $i$번째 항이 $w_{i,1} + \cdots + w_{i,n}$인 열의 합의 합이고, [[double-sum-interchange|이중 합의 순서 바꾸기]]의 (2)에 의해 뒤의 합은 $j$번째 항이 $w_{1,j} + \cdots + w_{n,j}$인 열의 합과 같다.

$j$를 고정하자. 열 $w_{1,j}, \dots, w_{n,j}$의 $j$번째 항은 $0$이다. (H6)을 $k = j$로 쓰면, 이 열의 합은 $j$번째 항을 지운 길이 $n - 1$인 열 $c_1, \dots, c_{n-1}$의 합과 같다. [[minor-matrix|소행렬]]의 정의에 의해 $c_r = w_{s_j(r), j}$이고, 그 항목의 (1)에 의해 $s_j(r) \ne j$이며 $s_j(r)$에 위와 같이 대응하는 수는 $r$ 자신이다. 따라서 $c_r = (-1)^{j+1}x_{j,1}(t)\det Z_{j,r}$이고, (H4)에 의해
$$
\begin{aligned}
&w_{1,j} + \cdots + w_{n,j} \\
&\quad = (-1)^{j+1}x_{j,1}(t)\,g_j'(t)
\end{aligned}
$$
이다. 곧 뒤의 합은 $S_2$이고, $\det Y_1 + \cdots + \det Y_n = S_1 + S_2 = (\det X)'(t)$이다.

**(6)의 증명.** $n \ge 2$라 하자. [[adjugate-formula|수반행렬과 역행렬의 공식]]의 (2)에 의해 모든 $s$에서 $X(s)$는 가역이고 $X(s)^{-1}$의 $(k, j)$ 성분은 $(\det X(s))^{-1}(-1)^{j+k}\det X(s)^{(j,k)}$이다. $s$에서의 값이 $X(s)^{(j,k)}$인 $(n - 1) \times (n - 1)$ 행렬값 함수의 성분 함수는 [[minor-matrix|소행렬]]의 정의에 의해 $X$의 성분 함수 가운데 하나이므로, $X$가 $t$에서 연속(미분가능)이면 이 행렬값 함수도 그렇고, (5)에 의해 그 행렬식은 $t$에서 연속(미분가능)이다. $\det X$는 (5)에 의해 $t$에서 연속(미분가능)이고 값이 $0$이 아니므로 [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (2)와 [[derivative-rules|미분의 계산 규칙]]의 (5)에 의해 $1/\det X$도 그렇다. 곱의 연속과 미분가능([[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (1), [[derivative-rules|미분의 계산 규칙]]의 (1), (4))에 의해 $X^{-1}$의 모든 성분 함수가 $t$에서 연속(미분가능)이다. $n = 1$이면 [[determinant|행렬식]]의 (2)에 의해 $x_{1,1}(s) = \det X(s) \ne 0$이고, [[adjugate-formula|수반행렬과 역행렬의 공식]]의 (6)에 의해 $X(s)^{-1}$의 유일한 성분은 $x_{1,1}(s)^{-1}$이므로 같은 이유로 결론이 성립한다. 이것으로 (i)과 (ii)의 미분가능이 증명되었다.

(ii)의 식: [[invertible-matrix|가역행렬과 역행렬]]의 (1)에 의해 모든 $s$에서 $X(s)X(s)^{-1} = I_n$이므로 $XX^{-1}$은 값이 $I_n$인 상수 행렬값 함수이고, (3)에 의해 $(XX^{-1})'(t)$는 영행렬 $O$이다. 또 (3)의 곱의 규칙에 의해 $(XX^{-1})'(t) = X'(t)X(t)^{-1} + X(t)(X^{-1})'(t)$이다. 양변에 왼쪽에서 $X(t)^{-1}$을 곱하면, [[matrix-product-properties|행렬 곱의 성질]]의 (1), (2), (4)와 $X(t)^{-1}X(t) = I_n$, 그리고 영행렬과의 곱이 영행렬이라는 것([[matrix-product]]의 (2)와 [[finite-sum-of-vectors|벡터의 유한 합]]의 (H5))에 의해
$$
\begin{aligned}
&X(t)^{-1}X'(t)X(t)^{-1} \\
&\quad + (X^{-1})'(t) = O
\end{aligned}
$$
이다. 따라서 $(X^{-1})'(t) = -X(t)^{-1}X'(t)X(t)^{-1}$이다.

**(7)의 증명.** (i) $A$가 연속이면 모든 $a_{j,k}$가 연속함수이므로 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $I$의 어느 두 점 사이에서도 적분가능하다. (ii) 성분마다 [[linearity-of-the-integral]]의 (6)과 [[oriented-integral]]의 (1)을 쓴다. (iii) $PA$의 $(j, k)$ 성분 함수의 $s$에서의 값은 $p_{j,1}a_{1,k}(s) + \cdots + p_{j,m}a_{m,k}(s)$이므로, (나)와 [[linearity-of-the-integral]]의 (6)에 의해 $PA$는 $\alpha$와 $\beta$ 사이에서 적분가능하고 그 적분의 $(j, k)$ 성분은 $p_{j,1}\int_\alpha^\beta a_{1,k} + \cdots + p_{j,m}\int_\alpha^\beta a_{m,k}$, 곧 [[matrix-product]]의 (2)에 의해 $P\int_\alpha^\beta A$의 $(j, k)$ 성분이다. $AQ$도 같다. (iv) 함수 $s$에서의 값이 $\int_r^s A$인 행렬값 함수의 $(j, k)$ 성분 함수는 $s$에서의 값이 $\int_r^s a_{j,k}$인 함수이고, [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 이것은 연속미분가능하며 도함수는 $a_{j,k}$이다. $A$가 연속미분가능하면 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 모든 $j$, $k$에서 $\int_\alpha^\beta a_{j,k}' = a_{j,k}(\beta) - a_{j,k}(\alpha)$이고, 이것은 $A(\beta) - A(\alpha)$의 $(j, k)$ 성분이다.
:::

## 예시와 반례

:::example[행렬식의 도함수와 역행렬의 도함수를 직접 확인하기]
$I = \mathbb{R}$ 위의 $2 \times 2$ 행렬값 함수
$$
X(t) = \begin{pmatrix} 1 & t \\ t & 1 + 2t^2 \end{pmatrix}
$$
를 생각합시다. 성분 함수 $1$, $t$, $t$, $1 + 2t^2$은 [[derivative]]의 (1)과 [[derivative-rules|미분의 계산 규칙]]의 (6)에 의해 미분가능한 함수이므로 $X$는 미분가능하고
$$
X'(t) = \begin{pmatrix} 0 & 1 \\ 1 & 4t \end{pmatrix}
$$
입니다. [[determinant|행렬식]]의 (4)에 의해 $\det X(t) = (1 + 2t^2) - t^2 = 1 + t^2$이므로 $(\det X)'(t) = 2t$입니다. (5)의 $Y_1$, $Y_2$로 계산하면
$$
\begin{aligned}
\det Y_1 &= \det \begin{pmatrix} 0 & 1 \\ t & 1 + 2t^2 \end{pmatrix} = -t, \\
\det Y_2 &= \det \begin{pmatrix} 1 & t \\ 1 & 4t \end{pmatrix} = 3t
\end{aligned}
$$
이고, 합은 $2t$로 같습니다.

모든 $t$에서 $\det X(t) = 1 + t^2 \ne 0$이므로 (6)이 쓰입니다. $t = 1$에서 [[adjugate-formula|수반행렬과 역행렬의 공식]]의 (3)에 의해
$$
\begin{aligned}
X(1)^{-1} &= \frac{1}{2}\begin{pmatrix} 3 & -1 \\ -1 & 1 \end{pmatrix}, \\
X'(1) &= \begin{pmatrix} 0 & 1 \\ 1 & 4 \end{pmatrix}
\end{aligned}
$$
이고, 곱을 계산하면 $-X(1)^{-1}X'(1)X(1)^{-1}$은 대각성분이 $1/2$, $-1/2$이고 나머지 성분이 $0$인 행렬입니다. 한편 $X(t)^{-1}$의 성분 함수는 $(1 + 2t^2)/(1 + t^2)$, $-t/(1 + t^2)$, $1/(1 + t^2)$이고, 몫의 법칙으로 $t = 1$에서의 미분계수를 구하면 차례로 $1/2$, $0$, $-1/2$이어서 (6)의 (ii)와 같습니다.
:::

:::counterexample[제곱의 도함수가 2A(t)A′(t) 와 다른 행렬값 함수]
$I = \mathbb{R}$ 위의
$$
\begin{aligned}
A(t) &= \begin{pmatrix} 1 & t \\ 0 & 0 \end{pmatrix}, \\
A'(t) &= \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}
\end{aligned}
$$
를 생각합시다. 곱을 계산하면 모든 $t$에서 $A(t)A(t) = A(t)$이므로 $(AA)'(t) = A'(t)$입니다. 한편
$$
\begin{aligned}
A(t)A'(t) &= \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \\
A'(t)A(t) &= \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}
\end{aligned}
$$
이어서 $A'(t)A(t) + A(t)A'(t) = A'(t)$는 (3)과 맞지만, $2A(t)A'(t)$의 $(1, 2)$ 성분은 $2$이고 $(AA)'(t)$의 $(1, 2)$ 성분은 $1$입니다. 실함수처럼 $(f^2)' = 2ff'$로 줄여 쓰면 이 경우에 틀립니다. 두 곱 $A'(t)A(t)$와 $A(t)A'(t)$가 다르기 때문입니다.
:::

## 확인 질문

:::check[$(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$ 성분 함수가 차례로 $1$, $2t$, $3t^2$, $0$인 $2 \times 2$ 행렬값 함수 $A$의 $\int_0^1 A$는 무엇인가?]
성분마다 적분하면 $\int_0^1 1\,dt = 1$, $\int_0^1 2t\,dt = 1$, $\int_0^1 3t^2\,dt = 1$, $\int_0^1 0\,dt = 0$이므로 $\int_0^1 A = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$입니다.
:::

:::check[예시 '행렬식의 도함수와 역행렬의 도함수를 직접 확인하기'의 $X$에서 $\det X'(t)$와 $(\det X)'(t)$는 같은가?]
같지 않습니다. $\det X'(t) = 0 \cdot 4t - 1 \cdot 1 = -1$이고 $(\det X)'(t) = 2t$입니다. 행렬식의 도함수는 도함수의 행렬식이 아니라 (5)의 (ii)처럼 한 행씩 미분한 행렬들의 행렬식의 합입니다.
:::
