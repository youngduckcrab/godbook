---
title: 성분이 다항함수인 행렬과 행렬 계수
title_en: Matrices with Polynomial Entries and Matrix Coefficients
aliases: [행렬 계수, 다항식 행렬, 행렬 계수의 다항식, 계수 비교, matrix with polynomial entries, polynomial matrix, polynomial with matrix coefficients, comparing matrix coefficients]
kind: theorem
field: linear-algebra
msc: ["15A54"]
level: undergrad
summary: 실수 x 마다 정사각행렬이 정해진 함수의 성분이 모두 차수 d 이하의 다항함수이면, 그 함수를 x 의 거듭제곱과 상수 행렬의 곱의 합으로 쓸 수 있고 그 상수 행렬, 곧 행렬 계수는 하나뿐이라는 것을 증명한다. 모든 실수 x 에서 같은 두 식은 행렬 계수가 같다는 계수 비교, 상수 행렬과 다항함수를 곱한 것, 성분이 일차식인 행렬을 곱한 것의 행렬 계수도 계산한다.
requires: [function, real-number-arithmetic, vector-space, vector-space-basic-properties, real-function-space, finite-sum-of-vectors, matrix, matrix-product, matrix-product-properties, power-of-a-real-number, polynomial-function, coefficients-of-polynomial-function, group-homomorphism, finite-sums-in-a-ring, power-of-linear-map]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.1 Polynomials of Maps and Matrices, Lemma le:MatSatItsCharPoly 앞의 문단과 증명, src/jc/jc4.tex:366–387, 416–442"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 이 항목은 실수에서 진술한다. 출처(jc4.tex:366–387)는 'we can view a matrix of polynomials as a polynomial with matrix coefficients' 라고 적고 성분이 이차 이하의 다항식인 2 × 2 행렬 하나를 행렬 계수 셋의 합으로 쓴 예를 보인다. le:MatSatItsCharPoly 의 증명(jc4.tex:416–442)은 수반행렬을 C_{n−1}x^{n−1} + ⋯ + C_0 꼴로 다시 쓰고 두 변의 x^n, x^{n−1}, … 의 계수를 같다고 놓는다. 출처의 증명은 이렇게 다시 쓸 수 있다는 것과 계수를 같다고 놓을 수 있다는 것을 따로 증명하지 않고 쓴다. 이 항목은 출처의 '다항식 행렬'을 실수 x 마다 행렬이 정해진 함수로 두고, 행렬 계수의 존재와 유일성((1), (2)), 상수 행렬과 다항함수를 곱한 것((3)), 성분이 일차식인 행렬을 곱한 것의 행렬 계수((4))를 진술하고 증명했다. 예시 '성분이 이차 이하인 2 × 2 행렬의 행렬 계수'는 출처 jc4.tex:366–387 의 예와 같은 발상이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "3장 5절 Cofactor expansion 의 Example (Inverse of a polynomial matrix), p.94; 3장 6절 Minors and rank 의 Corollary 6.2, p.96"
    checked: original
    note: "출처 3장 5절(p.94)의 예와 Corollary 6.2(p.96)는 성분이 변수 x 의 다항식인 행렬 A(x) 를 polynomial matrix 라 부른다. 이 항목의 성분 함수가 모두 다항함수인 함수 Φ 가 그것에 해당한다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(케일리–해밀턴의 계수 비교 c_i I = AB_i − B_{i−1} 와 망원 합 통독, n = 1 과 dim V = 0 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$n$이 자연수라 하자. $n \times n$ [[matrix|행렬]]의 성분, 영행렬 $O$, 단위행렬 $I_n$과 벡터공간 $M_{n \times n}$은 [[matrix|행렬]]의 것이고, 행렬의 곱은 [[matrix-product|행렬의 곱]]의 것이다. 실수 $x$의 거듭제곱 $x^i$는 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 합의 기호 $\sum_{i=m}^{l}$과 빈 합은 [[finite-sums-in-a-ring|환의 유한 합]]의 것으로, 그 항목의 (10)에 의해 벡터공간 $M_{n \times n}$과 $\mathbb{R}$의 덧셈군에서 쓴다. $t^i$, $\mathcal{P}_d$, $0$부터 번호가 붙은 실수의 열과 그 표현 $a_0 t^0 + \cdots + a_d t^d$는 [[polynomial-function|다항함수]]의 것이고, $t^i$의 계수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 것이다.

**성분 함수.** $\Phi$가 $\mathbb{R}$에서 $M_{n \times n}$로의 [[function|함수]]라 하자. $j, k \in \{1, \dots, n\}$이면 실수 $x$마다 실수 $\Phi(x)_{j,k}$가 하나씩 정해지므로 [[real-function-space|(G)]]에 의해 $x$에서의 값이 $\Phi(x)_{j,k}$인 함수 $\mathbb{R} \to \mathbb{R}$가 있다. 이 함수를 $\Phi$의 $(j, k)$ **성분 함수**라 하고 $\Phi_{j,k}$로 쓴다. 곧 $\Phi_{j,k}(x) = \Phi(x)_{j,k}$이다.

**행렬 계수.** $d$가 $0$ 이상인 정수이고, $0 \le i \le d$인 정수 $i$마다 $n \times n$ 행렬 $C_i$가 정해져 있다고 하자. 실수 $x$마다 $\sum_{i=0}^{d} x^i C_i$는 $n \times n$ 행렬이므로, (G)에 의해 $x$에서의 값이 $\sum_{i=0}^{d} x^i C_i$인 함수 $\mathbb{R} \to M_{n \times n}$가 있다. 함수 $\Phi$가 모든 실수 $x$에서 $\Phi(x) = \sum_{i=0}^{d} x^i C_i$를 만족할 때 $C_0, \dots, C_d$를 $\Phi$의 (차수 $d$ 이하의) **행렬 계수**(matrix coefficients)라 한다.

다음이 성립한다. 아래에서 $d$, $e$는 $0$ 이상인 정수이고, $C_i$, $D_i$, $B_i$는 $0 \le i \le d$인 정수 $i$마다 정해진 $n \times n$ 행렬이다.

1. (행렬 계수의 존재) (i) 모든 실수 $x$에서 $\Phi(x) = \sum_{i=0}^{d} x^i C_i$이면, $\Phi$의 $(j, k)$ 성분 함수는
   $$
   \begin{aligned}
   \Phi_{j,k} &= (C_0)_{j,k}\, t^0 + (C_1)_{j,k}\, t^1 \\
   &\quad + \cdots + (C_d)_{j,k}\, t^d
   \end{aligned}
   $$
   이고 $\mathcal{P}_d$에 든다. (ii) 거꾸로 함수 $\Phi : \mathbb{R} \to M_{n \times n}$의 모든 성분 함수가 $\mathcal{P}_d$에 들면, $0 \le i \le d$에서 $C_i$를 $(j, k)$ 성분이 $\Phi_{j,k}$의 $t^i$의 계수인 $n \times n$ 행렬로 둘 때 모든 실수 $x$에서 $\Phi(x) = \sum_{i=0}^{d} x^i C_i$이다.
2. (계수 비교) 모든 실수 $x$에서
   $$
   \sum_{i=0}^{d} x^i C_i = \sum_{i=0}^{d} x^i D_i
   $$
   이면 모든 $i$에서 $C_i = D_i$이다. 특히 모든 실수 $x$에서 $\sum_{i=0}^{d} x^i C_i = O$이면 모든 $C_i$가 $O$이고, (1)의 (ii)의 $C_0, \dots, C_d$는 $\Phi$의 차수 $d$ 이하의 행렬 계수 가운데 하나뿐인 것이다.
3. (상수 행렬과 다항함수를 곱하기) $P$, $Q$가 $n \times n$ 행렬이면 모든 실수 $x$에서
   $$
   P\Bigl(\sum_{i=0}^{d} x^i C_i\Bigr)Q = \sum_{i=0}^{d} x^i (P C_i Q)
   $$
   이다. 또 $a_0, \dots, a_e$가 $0$부터 번호가 붙은 실수의 열이고 $u = a_0 t^0 + \cdots + a_e t^e$이며 $C$가 $n \times n$ 행렬이면, 모든 실수 $x$에서 $u(x)\, C = \sum_{i=0}^{e} x^i (a_i C)$이다.
4. (성분이 일차식인 행렬을 곱하기) $A$, $C$가 $n \times n$ 행렬이라 하고, $B_{-1} = O$, $B_{d+1} = O$으로 두어 $-1 \le i \le d + 1$인 모든 정수 $i$에서 $B_i$를 정하자. 그러면 모든 실수 $x$에서
   $$
   \begin{aligned}
   &(A + xC)\Bigl(\sum_{i=0}^{d} x^i B_i\Bigr) \\
   &\quad = \sum_{i=0}^{d+1} x^i (AB_i + CB_{i-1}), \\
   &\Bigl(\sum_{i=0}^{d} x^i B_i\Bigr)(A + xC) \\
   &\quad = \sum_{i=0}^{d+1} x^i (B_i A + B_{i-1} C)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$ be a natural number. The entries of an $n \times n$ matrix, the zero matrix $O$, the identity matrix $I_n$ and the vector space $M_{n \times n}$ are those of the entry on matrices, and the product of matrices is that of the entry on the matrix product. The power $x^i$ of a real number $x$ is that of the entry on powers of a real number. The summation symbol $\sum_{i=m}^{l}$ and the empty sum are those of the entry on finite sums in a ring, used, by (10) of that entry, in the additive groups of the vector space $M_{n \times n}$ and of $\mathbb{R}$. $t^i$, $\mathcal{P}_d$, sequences of real numbers indexed from $0$ and the expressions $a_0 t^0 + \cdots + a_d t^d$ are those of the entry on polynomial functions, and the coefficient of $t^i$ is that of the entry on coefficients and degree of a polynomial function.

**Entry functions.** Let $\Phi$ be a function from $\mathbb{R}$ to $M_{n \times n}$. For $j, k \in \{1, \dots, n\}$, each real number $x$ determines a real number $\Phi(x)_{j,k}$, so by (G) there is a function $\mathbb{R} \to \mathbb{R}$ whose value at $x$ is $\Phi(x)_{j,k}$. This function is called the $(j, k)$ **entry function** of $\Phi$ and is written $\Phi_{j,k}$; thus $\Phi_{j,k}(x) = \Phi(x)_{j,k}$.

**Matrix coefficients.** Let $d$ be an integer $\ge 0$, and suppose that for each integer $i$ with $0 \le i \le d$ an $n \times n$ matrix $C_i$ is given. For each real number $x$, $\sum_{i=0}^{d} x^i C_i$ is an $n \times n$ matrix, so by (G) there is a function $\mathbb{R} \to M_{n \times n}$ whose value at $x$ is $\sum_{i=0}^{d} x^i C_i$. When a function $\Phi$ satisfies $\Phi(x) = \sum_{i=0}^{d} x^i C_i$ for every real number $x$, the matrices $C_0, \dots, C_d$ are called **matrix coefficients** of $\Phi$ (of degree at most $d$).

The following hold, where $d$, $e$ are integers $\ge 0$ and $C_i$, $D_i$, $B_i$ are $n \times n$ matrices given for each integer $i$ with $0 \le i \le d$.

1. (Existence of matrix coefficients) (i) If $\Phi(x) = \sum_{i=0}^{d} x^i C_i$ for every real number $x$, then the $(j, k)$ entry function of $\Phi$ is
   $$
   \begin{aligned}
   \Phi_{j,k} &= (C_0)_{j,k}\, t^0 + (C_1)_{j,k}\, t^1 \\
   &\quad + \cdots + (C_d)_{j,k}\, t^d
   \end{aligned}
   $$
   and lies in $\mathcal{P}_d$. (ii) Conversely, if every entry function of a function $\Phi : \mathbb{R} \to M_{n \times n}$ lies in $\mathcal{P}_d$, and for $0 \le i \le d$ we let $C_i$ be the $n \times n$ matrix whose $(j, k)$ entry is the coefficient of $t^i$ in $\Phi_{j,k}$, then $\Phi(x) = \sum_{i=0}^{d} x^i C_i$ for every real number $x$.
2. (Comparing coefficients) If
   $$
   \sum_{i=0}^{d} x^i C_i = \sum_{i=0}^{d} x^i D_i
   $$
   for every real number $x$, then $C_i = D_i$ for every $i$. In particular, if $\sum_{i=0}^{d} x^i C_i = O$ for every real number $x$, then every $C_i$ is $O$, and the $C_0, \dots, C_d$ of (ii) of (1) are the only matrix coefficients of $\Phi$ of degree at most $d$.
3. (Multiplying by constant matrices and by a polynomial function) If $P$, $Q$ are $n \times n$ matrices, then for every real number $x$
   $$
   P\Bigl(\sum_{i=0}^{d} x^i C_i\Bigr)Q = \sum_{i=0}^{d} x^i (P C_i Q).
   $$
   Moreover, if $a_0, \dots, a_e$ is a sequence of real numbers indexed from $0$, $u = a_0 t^0 + \cdots + a_e t^e$, and $C$ is an $n \times n$ matrix, then $u(x)\, C = \sum_{i=0}^{e} x^i (a_i C)$ for every real number $x$.
4. (Multiplying by a matrix with linear entries) Let $A$, $C$ be $n \times n$ matrices, and set $B_{-1} = O$ and $B_{d+1} = O$, so that $B_i$ is defined for every integer $i$ with $-1 \le i \le d + 1$. Then for every real number $x$
   $$
   \begin{aligned}
   &(A + xC)\Bigl(\sum_{i=0}^{d} x^i B_i\Bigr) \\
   &\quad = \sum_{i=0}^{d+1} x^i (AB_i + CB_{i-1}), \\
   &\Bigl(\sum_{i=0}^{d} x^i B_i\Bigr)(A + xC) \\
   &\quad = \sum_{i=0}^{d+1} x^i (B_i A + B_{i-1} C).
   \end{aligned}
   $$
:::

## 직관

$A - xI_n$처럼 성분이 $x$에 따라 바뀌는 행렬은 "성분마다 다항함수가 하나씩 적힌 표"로 볼 수 있습니다. 같은 표를 $x$의 거듭제곱마다 계수를 모아 적을 수도 있는데, 그러면 $x^0$의 계수만 모은 행렬, $x^1$의 계수만 모은 행렬, … 이 나옵니다. 여러 사람의 장바구니를 사람마다 적은 표를 품목별로 다시 정리하는 것과 같습니다. 내용은 그대로이고 묶는 방법만 바뀝니다. (1)은 이렇게 다시 묶을 수 있다는 것이고, $C_i$의 $(j, k)$ 성분은 $(j, k)$ 자리의 다항함수의 $t^i$의 계수입니다.

(2)는 이 다시 묶기가 하나로 정해진다는 것입니다. 두 식이 **모든** 실수 $x$에서 같으면 성분마다 두 다항함수가 같고, 다항함수의 계수는 하나로 정해지므로 행렬 계수도 같습니다. 아래 반례처럼 몇 개의 $x$에서만 같으면 이 결론이 나오지 않을 수 있습니다. 다음 항목에서 $A - xI_n$의 수반행렬을 행렬 계수로 쓰고 두 변의 계수를 비교할 때 이 (2)가 근거가 됩니다.

(4)는 $(A + xC)$를 곱하면 $x^i$의 계수에 $A$를 곱한 것과, 한 칸 아래 $x^{i-1}$의 계수에 $C$를 곱한 것이 모인다는 계산입니다. $xC$가 $x$의 지수를 하나 올리기 때문입니다. 양 끝을 영행렬 $B_{-1}$, $B_{d+1}$로 채워 두면 $x^0$과 $x^{d+1}$의 계수도 같은 식 하나로 적힙니다.

## 증명

:::idea
행렬의 성분을 취하는 것과 상수 행렬을 곱하는 것은 합과 스칼라배를 보존하므로 유한 합 안으로 들어간다. 그러면 행렬에 관한 등식이 성분마다의 다항함수에 관한 등식이 되고, 다항함수의 계수의 유일성을 쓸 수 있다. (4)는 분배법칙과 첨자 옮기기이다.
:::

:::hint
$\sum_{i=0}^{d} x^i C_i$의 $(j, k)$ 성분이 실수의 합 $\sum_{i=0}^{d} x^i (C_i)_{j,k}$임을 먼저 보인다.
:::

:::hint
(4)에서 $x \sum_{i=0}^{d} x^i CB_i = \sum_{i=1}^{d+1} x^i CB_{i-1}$이고, 이 합과 $\sum_{i=0}^{d} x^i AB_i$를 모두 $i = 0$부터 $d + 1$까지의 합으로 늘린다. 늘린 자리의 항은 영행렬이다.
:::

:::proof
**쓰는 사실.** "합의 (n)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 (n)이고, 준동형은 [[group-homomorphism|군 준동형]]의 뜻이다. 벡터공간 $X$에서 $Y$로의 함수 $\varphi$가 모든 $p, q \in X$와 실수 $\beta$에서 $\varphi(p + q) = \varphi(p) + \varphi(q)$, $\varphi(\beta p) = \beta\varphi(p)$를 만족하면 $\varphi$는 덧셈군 사이의 준동형이므로 합의 (7)에 의해 다음이 성립한다. 이것을 (가)라 부른다.

> (가) 실수 $\beta_i$와 $X$의 원소 $p_i$($0 \le i \le d$)에 대하여 $\varphi\bigl(\sum_{i=0}^{d} \beta_i p_i\bigr) = \sum_{i=0}^{d} \beta_i \varphi(p_i)$이다.

또 $0$부터 번호가 붙은 실수의 열 $a_0, \dots, a_d$와 실수 $x$에 대하여 [[polynomial-function|다항함수]]의 (3)에 의해 $(a_0 t^0 + \cdots + a_d t^d)(x)$는 $i$번째 항이 $a_{i-1} x^{i-1}$인 실수의 열의 합이고, 합의 (10), (1), (5)에 의해 이것은 $\sum_{i=0}^{d} a_i x^i$이다. 이것을 (나)라 부른다. 실수의 계산은 [[real-number-arithmetic]]의 것이다.

**1의 증명.** [[matrix|행렬]]의 (1)에 의해 $M_{n \times n}$의 합과 스칼라배는 성분마다의 것이므로, $C$에 $C_{j,k}$를 대응시키는 함수 $M_{n \times n} \to \mathbb{R}$는 (가)의 조건을 만족한다. 따라서 모든 실수 $x$에서
$$
\Bigl(\sum_{i=0}^{d} x^i C_i\Bigr)_{j,k} = \sum_{i=0}^{d} x^i (C_i)_{j,k}
$$
이다. 이것을 (다)라 부른다.

(i) $\Phi(x) = \sum_{i=0}^{d} x^i C_i$이면 (다)와 (나)에 의해 모든 $x$에서 $\Phi_{j,k}(x) = \sum_{i=0}^{d} (C_i)_{j,k} x^i = \bigl((C_0)_{j,k} t^0 + \cdots + (C_d)_{j,k} t^d\bigr)(x)$이므로(실수의 곱의 교환법칙) [[function|함수]]의 같음에 의해 두 함수는 같다. 오른쪽은 $t^0, \dots, t^d$의 일차결합이므로 $\mathcal{P}_d$에 든다.

(ii) $j$, $k$마다 $\Phi_{j,k} \in \mathcal{P}_d$이므로 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (2)의 (iii)에 의해 $a_i = (C_i)_{j,k}$를 $\Phi_{j,k}$의 $t^i$의 계수라 할 때 $\Phi_{j,k} = a_0 t^0 + \cdots + a_d t^d$이다. 각 $(j, k)$에 실수가 하나씩 정해지므로 [[real-function-space|(G)]]와 행렬의 (2)에 의해 이런 $C_i$가 정확히 하나 있다. (다)와 (나)에 의해 모든 $x$에서 $\bigl(\sum_{i=0}^{d} x^i C_i\bigr)_{j,k} = \Phi_{j,k}(x) = \Phi(x)_{j,k}$이고, 행렬의 (2)에 의해 $\sum_{i=0}^{d} x^i C_i = \Phi(x)$이다.

**2의 증명.** $j$, $k$를 고정하자. 가정과 (다), (나)에 의해 모든 실수 $x$에서
$$
\begin{aligned}
&\bigl((C_0)_{j,k} t^0 + \cdots \\
&\qquad + (C_d)_{j,k} t^d\bigr)(x) \\
&\quad = \bigl((D_0)_{j,k} t^0 + \cdots \\
&\qquad + (D_d)_{j,k} t^d\bigr)(x)
\end{aligned}
$$
이므로 두 함수는 같다. 다항함수의 계수와 차수의 (2)의 (i)에 의해 모든 $i$에서 $(C_i)_{j,k} = (D_i)_{j,k}$이다. 모든 $j$, $k$에서 그러므로 행렬의 (2)에 의해 $C_i = D_i$이다. $D_i = O$로 두면, 합의 (6)의 (iv)와 [[vector-space-basic-properties|(B4)]]에 의해 오른쪽은 $\sum_{i=0}^{d} x^i O = O$이므로 둘째 문장이 나온다. $D_0, \dots, D_d$도 $\Phi$의 행렬 계수이면 모든 $x$에서 $\sum_{i=0}^{d} x^i C_i = \Phi(x) = \sum_{i=0}^{d} x^i D_i$이므로 모든 $i$에서 $C_i = D_i$이다.

**3의 증명.** [[matrix-product-properties|행렬 곱의 성질]]의 (2)와 (3)에 의해 $P(M + M')Q = PMQ + PM'Q$, $P(\beta M)Q = \beta(PMQ)$이다(세 행렬의 곱은 그 항목의 (1)에 의해 괄호에 상관없다). 곧 $M$에 $PMQ$를 대응시키는 함수는 (가)의 조건을 만족하므로 첫 등식이 나온다. 둘째 등식은, 실수 $\beta$에 $\beta C$를 대응시키는 함수가 벡터공간 $\mathbb{R}$에서 $M_{n \times n}$으로의 함수로서 (V8)과 (V6)에 의해 (가)의 조건을 만족하므로, (나)와 (가)에 의해
$$
\begin{aligned}
u(x)\, C &= \Bigl(\sum_{i=0}^{e} a_i x^i\Bigr) C \\
&= \sum_{i=0}^{e} (a_i x^i) C = \sum_{i=0}^{e} x^i (a_i C)
\end{aligned}
$$
이다. 마지막 등식은 실수의 곱의 교환법칙과 [[vector-space|벡터공간]]의 (V6) $(x^i a_i)C = x^i(a_i C)$이다.

**4의 증명.** 행렬 곱의 성질의 (2)와 (3)에 의해 $(A + xC)M = AM + x(CM)$이다. 첫 등식만 보이고, 둘째 등식은 같은 계산에서 곱의 순서를 모두 바꾸면 된다($M(A + xC) = MA + x(MC)$). $M = \sum_{i=0}^{d} x^i B_i$라 하자. (3)을 $P = A$, $Q = I_n$에 쓰면 행렬 곱의 성질의 (4)에 의해 $AM = \sum_{i=0}^{d} x^i (AB_i)$이고, 같은 방식으로 $CM = \sum_{i=0}^{d} x^i (CB_i)$이다. $M'$에 $xM'$를 대응시키는 함수 $M_{n \times n} \to M_{n \times n}$는 (V7)과 (V6)에 의해 (가)의 조건을 만족하므로
$$
\begin{aligned}
x(CM) &= \sum_{i=0}^{d} x^{i+1} (CB_i) \\
&= \sum_{i=1}^{d+1} x^i (CB_{i-1})
\end{aligned}
$$
이다. 첫 등식에서 (V6)과 실수의 거듭제곱의 정의 $x \cdot x^i = x^{i+1}$을 썼고, 둘째 등식은 합의 (5)를 $t = 1$로 쓴 것이다. 행렬 곱의 성질의 (3)과 (B3)에 의해 $AO = A(0\,O) = 0(AO) = O$이고 같은 방식으로 $CO = O$이며, (B4)에 의해 실수 $\beta$에 대하여 $\beta O = O$이다. 따라서 $x^0 (CB_{-1}) = O$이고 $x^{d+1}(AB_{d+1}) = O$이므로, 합의 (2)(첫 항 떼기와 끝항 떼기)에 의해
$$
\begin{aligned}
\sum_{i=1}^{d+1} x^i (CB_{i-1}) &= \sum_{i=0}^{d+1} x^i (CB_{i-1}), \\
\sum_{i=0}^{d} x^i (AB_i) &= \sum_{i=0}^{d+1} x^i (AB_i)
\end{aligned}
$$
이다(영벡터를 더해도 그대로이다). 합의 (6)의 (i)과 (V7)에 의해 $(A + xC)M = \sum_{i=0}^{d+1} \bigl(x^i (AB_i) + x^i (CB_{i-1})\bigr) = \sum_{i=0}^{d+1} x^i (AB_i + CB_{i-1})$이다.
:::

## 예시와 반례

:::example[성분이 이차 이하인 2 × 2 행렬의 행렬 계수]
실수 $x$마다
$$
\Phi(x) = \begin{pmatrix} 1 - x & x^2 \\ 2x & 3 + x^2 \end{pmatrix}
$$
인 함수 $\Phi : \mathbb{R} \to M_{2 \times 2}$를 봅니다. 성분 함수는 $t^0 - t$, $t^2$, $2t$, $3t^0 + t^2$이고 모두 $\mathcal{P}_2$에 듭니다. (1)의 (ii)에 의해 $t^0$, $t^1$, $t^2$의 계수를 자리마다 모으면
$$
\begin{aligned}
C_0 &= \begin{pmatrix} 1 & 0 \\ 0 & 3 \end{pmatrix}, \quad C_1 = \begin{pmatrix} -1 & 0 \\ 2 & 0 \end{pmatrix}, \\
C_2 &= \begin{pmatrix} 0 & 1 \\ 0 & 1 \end{pmatrix}
\end{aligned}
$$
이고 모든 $x$에서 $\Phi(x) = C_0 + xC_1 + x^2 C_2$입니다. 예컨대 $x = 2$이면 $C_0 + 2C_1 + 4C_2$의 $(2, 2)$ 성분은 $3 + 0 + 4 = 7 = 3 + 2^2$입니다. (2)에 의해 차수 $2$ 이하의 행렬 계수는 이것뿐입니다.
:::

:::counterexample[두 실수에서만 같은 두 식의 행렬 계수가 다른 예]
실수 $x$마다 $xI_2$와 $x^2 I_2$를 봅니다. 차수 $2$ 이하의 행렬 계수로 쓰면 앞의 것은 $(O, I_2, O)$, 뒤의 것은 $(O, O, I_2)$입니다. $x = 0$이면 두 행렬이 모두 $O$이고 $x = 1$이면 모두 $I_2$이므로 두 실수에서 같지만, 행렬 계수는 다릅니다. $x = 2$에서는 $2I_2 \ne 4I_2$입니다. (2)의 가정 "모든 실수 $x$에서"를 몇 개의 실수로 줄이면 결론이 깨질 수 있습니다.
:::

## 확인 질문

:::check[$n \times n$ 행렬 $A$에 대하여 $x$에서의 값이 $(A + xI_n)(A - xI_n)$인 함수의 행렬 계수는 무엇인가?]
$A^2$, $O$, $-I_n$입니다. $A - xI_n = A + x(-I_n)$이므로 행렬 계수는 $B_0 = A$, $B_1 = -I_n$이고($d = 1$), (4)를 $C = I_n$으로 쓰면 $x^0$, $x^1$, $x^2$의 계수는 $AB_0 + I_nB_{-1} = AA = A^2$([[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)), $AB_1 + I_nB_0 = -A + A = O$, $AB_2 + I_nB_1 = -I_n$입니다. 곧 모든 $x$에서 $(A + xI_n)(A - xI_n) = A^2 - x^2 I_n$입니다.
:::

:::check[$u = 2t^0 - t^2$와 $n \times n$ 행렬 $C$에 대하여 $x$에서의 값이 $u(x)\,C$인 함수의 차수 $2$ 이하의 행렬 계수는 무엇인가?]
$2C$, $O$, $-C$입니다. $u$의 계수는 $a_0 = 2$, $a_1 = 0$, $a_2 = -1$이므로 (3)에 의해 $u(x)\,C = x^0(2C) + x^1(0C) + x^2((-1)C)$이고, $0C = O$, $(-1)C = -C$입니다. (2)에 의해 행렬 계수는 이것뿐입니다.
:::
