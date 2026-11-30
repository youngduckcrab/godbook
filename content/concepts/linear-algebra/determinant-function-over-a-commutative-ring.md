---
title: 가환환 위의 행렬식 함수
title_en: Determinant Functions over a Commutative Ring
aliases: [가환환 위의 행렬식의 성질, R 위의 행렬식 함수, 행렬식의 다중선형성, 위삼각행렬의 행렬식 (가환환)]
kind: theorem
field: linear-algebra
msc: ["15A15"]
level: undergrad
summary: 단위원을 갖는 가환환 R 위의 n × n 행렬에서 각 행에 대해 선형이고 같은 두 행이 있으면 0 이고 단위행렬에서 1 인 함수를 R 위의 행렬식 함수라 하고, 행렬식이 그런 함수임을 보인다. 그 조건에서 영행, 행의 상수배, 행의 맞바꿈, 다른 행의 일차결합 더하기의 효과가 나오고, 위삼각행렬의 행렬식은 대각성분의 곱이다.
requires: [set, function, finite-set, mathematical-induction, prime-number, well-ordering-principle, group-basic-properties, ring, ring-basic-properties, ring-examples, ring-homomorphism, integers-modulo-n, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, matrix-over-a-ring, determinant-over-a-commutative-ring, matrix, determinant-function, complex-number, complex-field]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "3장 2절 What properties determinant should have, pp.76–78; 3절 Constructing the determinant, 3.1 Basic properties, p.79; 3.2 Properties of determinant deduced from the basic properties 의 Proposition 3.1 과 증명, pp.79–80, Proposition 3.2 와 증명, pp.80–81; 3.3 Determinants of diagonal and triangular matrices, p.81; 3.6 Summary of properties of determinant 의 1–5, 9, 12, pp.84–85; 3절 연습문제 3.1, p.85; 5절 Cofactor expansion 의 Remark, p.92; 7절 연습문제 7.1 b)–f), 7.2, p.97"
    checked: original
    note: "출처는 기본 성질을 열에 대한 선형성, 두 열을 맞바꾸면 부호가 바뀌는 반대칭, det I = 1 로 두고(3.1, p.79), 두 열이 같으면 det A = −det A 이므로 0 이라고 추론한다(Proposition 3.1 의 증명, p.80). 이 추론은 2 ≠ 0 에 기대므로 이 항목은 선형대수 2 와 같이 조건 (ii)를 '같은 두 행이 있으면 0'으로 두고 맞바꿈의 부호를 (1)의 (iv)로 증명한다. 출처는 열에 대해 말하고 이 항목은 선형대수 2 와 같이 행에 대해 말한다. 출처의 성질은 체의 원소를 성분으로 하는 행렬에 대한 것이고, 단위원을 갖는 가환환 위에서 진술하는 것은 이 항목의 것이다. (2)의 (ii)는 출처 Proposition 3.2(p.80, 한 열에 다른 열들의 일차결합을 더해도 행렬식이 같다)를 행으로 옮긴 것이고 증명도 같은 길(선형성과 같은 두 열)이다. (1)의 (i)은 Proposition 3.1 의 1(영인 열)을 행으로 옮긴 것이고, 확인 질문 '$R$ 위의 $2 \\times 2$ 행렬의 둘째 행이 첫째 행의 $c$배이면 행렬식은 무엇인가?'는 Proposition 3.1 의 3(p.79, 한 열이 다른 열의 배이면 det A = 0)을 2 × 2 의 행으로 옮긴 것과 같은 결론이다. (5)의 (ii)는 3.3(p.81)의 '삼각행렬의 행렬식은 대각성분의 곱', (5)의 (iii)은 3.6 의 12(p.85, det(aA) = aⁿ det A)를 행렬식에 대해 진술한 것이다. 출처는 3.3 의 삼각행렬 공식을 열 연산과 가역성으로 보이지만, 이 항목은 첫째 열 전개와 크기에 대한 귀납으로 증명한다. 출처 p.92 의 Remark 는 여인수 전개를 정의로 쓰면 선형성의 증명이 조금 지루하다고 적는데, (4)가 그 증명이다(증명의 길은 선형대수 2 determinant-function-exists 의 (1)과 같다). 출처 연습문제 3.1(p.85, det A 와 det(5A) 의 관계)과 7.2(p.97, det(3A), det(−A))는 (5)의 (iii)과 같은 사실을 묻는다. 출처 7.1 의 b)–f)(p.97)는 같은 두 행, 맞바꿈, 상수배, 행 더하기, 삼각행렬에 관한 참거짓 문제이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(행 소거 없는 유일성·가역성 증명을 지휘자가 통독). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$R$가 단위원을 갖는 가환환이고 $n$이 자연수라 하자. $M_{n \times n}(R)$, 성분 $a_{j,k}$, 행, $R^n$과 그 연산, $e_k$, 단위행렬 $I_n$, 대각행렬과 $\operatorname{diag}$, 위삼각행렬은 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 소행렬 $A^{(j,k)}$와 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다. 합의 기호 $\sum$는 [[finite-sums-in-a-ring|환의 유한 합]]의 것, 열의 곱 $a_1 a_2 \cdots a_n$과 거듭제곱 $c^n$은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 같은 크기의 두 행렬이 "$p$번째 행을 뺀 모든 행에서 같다"는 것은 $p$가 아닌 모든 행 번호에서 두 행렬의 그 번호의 행이 같다는 뜻이다.

**행을 바꾼 행렬.** $A \in M_{n \times n}(R)$, $p \in \{1, \dots, n\}$, $w \in R^n$이면 $p$번째 행이 $w$이고 다른 행이 모두 $A$의 그 번호의 행과 같은 $M_{n \times n}(R)$의 원소가 정확히 하나 있다(환 위의 행렬의 (3)). 이것을 **$A$의 $p$번째 행을 $w$로 바꾼 행렬**이라 한다. $n \ge 2$이고 $j \ne k$이면, $j$번째 행이 $A$의 $k$번째 행이고 $k$번째 행이 $A$의 $j$번째 행이며 다른 행이 모두 $A$의 그 번호의 행과 같은 행렬을 **$A$의 $j$번째 행과 $k$번째 행을 맞바꾼 행렬**이라 한다.

**행렬식 함수.** [[function|함수]] $\Delta : M_{n \times n}(R) \to R$에 대한 다음 세 조건을 **행렬식 함수의 조건** (i)–(iii)이라 한다.

- (i) (각 행에 대해 선형) $p \in \{1, \dots, n\}$, $\alpha, \beta \in R$와 $A, B, C \in M_{n \times n}(R)$에 대하여, $A$, $B$, $C$가 $p$번째 행을 뺀 모든 행에서 서로 같고 $C$의 $p$번째 행이 $\alpha$($A$의 $p$번째 행) $+ \beta$($B$의 $p$번째 행)이면 $\Delta(C) = \alpha \Delta(A) + \beta \Delta(B)$이다. 덧셈과 스칼라배는 $R^n$의 것이다.
- (ii) (같은 두 행) $A \in M_{n \times n}(R)$이고 $j \ne k$인 어떤 $j, k \in \{1, \dots, n\}$에서 $A$의 $j$번째 행과 $k$번째 행이 같으면 $\Delta(A) = 0$이다.
- (iii) (단위행렬) $\Delta(I_n) = 1$이다.

$\Delta$가 세 조건을 모두 만족할 때 $\Delta$를 **$R$ 위의 $n \times n$ 행렬식 함수**(determinant function over $R$)라 한다.

다음이 성립한다. 아래에서 $\Delta : M_{n \times n}(R) \to R$는 함수이고, $A \in M_{n \times n}(R)$, $p \in \{1, \dots, n\}$, $c \in R$이다.

1. (조건 (i)에서 나오는 것) $\Delta$가 (i)을 만족한다고 하자.
   - (i) $A$의 $p$번째 행의 값이 모두 $0$이면 $\Delta(A) = 0$이다.
   - (ii) $B$가 $A$의 $p$번째 행을 $c$($A$의 $p$번째 행)로 바꾼 행렬이면 $\Delta(B) = c\,\Delta(A)$이다.
   - (iii) (유한 합) $s$가 $0$ 이상인 정수이고 $w_1, \dots, w_s \in R^n$, $c_1, \dots, c_s \in R$이며, $t \in \{1, \dots, s\}$마다 $A_t$가 $A$의 $p$번째 행을 $w_t$로 바꾼 행렬이라 하자. $B$가 $A$의 $p$번째 행을 $\sum_{t=1}^{s} c_t w_t$로 바꾼 행렬이면 $\Delta(B) = \sum_{t=1}^{s} c_t\,\Delta(A_t)$이다.
   - (iv) (맞바꿈) $n \ge 2$이고 $j \ne k$라 하자. $j$번째 행과 $k$번째 행이 같은 모든 $X \in M_{n \times n}(R)$에서 $\Delta(X) = 0$이면, $A$의 $j$번째 행과 $k$번째 행을 맞바꾼 행렬 $A'$에 대하여 $\Delta(A') = -\Delta(A)$이다.
2. (조건 (i)과 (ii)에서 나오는 것) $\Delta$가 (i)과 (ii)를 만족한다고 하자.
   - (i) (맞바꿈) $n \ge 2$이고 $j \ne k$이면, $A$의 $j$번째 행과 $k$번째 행을 맞바꾼 행렬 $A'$에 대하여 $\Delta(A') = -\Delta(A)$이다.
   - (ii) (다른 행들의 일차결합 더하기) $c_1, \dots, c_n \in R$이고 $c_p = 0$이라 하자. $A$의 $t$번째 행을 $r_t$로 쓸 때, $B$가 $A$의 $p$번째 행을 $r_p + \sum_{t=1}^{n} c_t r_t$로 바꾼 행렬이면 $\Delta(B) = \Delta(A)$이다.
   - (iii) (한 행의 배를 다른 행들에 더하기) $q \in \{1, \dots, n\}$이고 $c_1, \dots, c_n \in R$이라 하자. $B$의 $q$번째 행이 $r_q$이고, $q$가 아닌 모든 $j$에서 $B$의 $j$번째 행이 $r_j + c_j r_q$이면 $\Delta(B) = \Delta(A)$이다.
3. (이웃한 두 행) $\Delta$가 (i)을 만족하고, $p \in \{1, \dots, n - 1\}$이고 $p$번째 행과 $p + 1$번째 행이 같은 모든 행렬에서 값이 $0$이면, $\Delta$는 (ii)를 만족한다.
4. (행렬식) $A$에서의 값이 $\det A$인 함수 $M_{n \times n}(R) \to R$는 $R$ 위의 $n \times n$ 행렬식 함수이다. 따라서 (1)과 (2)를 $\Delta = \det$에 쓸 수 있고, 특히 $\det I_n = 1$이며 $A$에 영행이 있거나 같은 두 행이 있으면 $\det A = 0$이다.
5. (행렬식의 계산)
   - (i) (첫째 열이 $c\,e_1$) $n \ge 2$이고 $M \in M_{n \times n}(R)$의 첫째 열이 $c\,e_1$, 곧 $m_{1,1} = c$이고 $2 \le j \le n$인 모든 $j$에서 $m_{j,1} = 0$이면 $\det M = c \det M^{(1,1)}$이다.
   - (ii) (위삼각행렬) $U \in M_{n \times n}(R)$가 위삼각행렬이면 $\det U = u_{1,1} u_{2,2} \cdots u_{n,n}$이다. 오른쪽은 $k$번째 항이 $u_{k,k}$인 길이 $n$인 열의 곱이다. 특히 $\det \operatorname{diag}(d_1, \dots, d_n) = d_1 d_2 \cdots d_n$이고 $\det(cI_n) = c^n$이다.
   - (iii) (스칼라배) $\det(cA) = c^n \det A$이다. 특히 $\det(-A) = (-1)^n \det A$이다.
6. (실수의 경우) $R = \mathbb{R}$이면, 함수 $\Delta : M_{n \times n}(\mathbb{R}) \to \mathbb{R}$가 $\mathbb{R}$ 위의 $n \times n$ 행렬식 함수인 것은 정확히 [[determinant-function|행렬식 함수]]의 뜻에서 $n \times n$ 행렬식 함수일 때이다.
:::

:::english
Let $R$ be a commutative ring with unity and $n$ a natural number. The set $M_{n \times n}(R)$, the entries $a_{j,k}$, rows, $R^n$ and its operations, $e_k$, the identity matrix $I_n$, diagonal matrices and $\operatorname{diag}$, and upper triangular matrices are those of the matrix-over-a-ring entry; minors $A^{(j,k)}$ and the determinant $\det$ are those of the entry on the determinant over a commutative ring. The summation sign $\sum$ is that of finite sums in a ring, and the product $a_1 a_2 \cdots a_n$ of a sequence and the power $c^n$ are those of finite products in a commutative ring. Two matrices of the same size "agree in all rows except the $p$th" if for every row index other than $p$ their rows with that index are equal.

**Replacing rows.** If $A \in M_{n \times n}(R)$, $p \in \{1, \dots, n\}$ and $w \in R^n$, there is exactly one element of $M_{n \times n}(R)$ whose $p$th row is $w$ and whose other rows equal the rows of $A$ with the same index ((3) of the matrix-over-a-ring entry). It is called **the matrix obtained from $A$ by replacing its $p$th row by $w$**. If $n \ge 2$ and $j \ne k$, the matrix whose $j$th row is the $k$th row of $A$, whose $k$th row is the $j$th row of $A$, and whose other rows equal those of $A$ is called **the matrix obtained from $A$ by interchanging its $j$th and $k$th rows**.

**Determinant functions.** For a function $\Delta : M_{n \times n}(R) \to R$, the following three conditions are called the **conditions (i)–(iii) for a determinant function**.

- (i) (Linear in each row) For $p \in \{1, \dots, n\}$, $\alpha, \beta \in R$ and $A, B, C \in M_{n \times n}(R)$, if $A$, $B$, $C$ agree in all rows except the $p$th and the $p$th row of $C$ is $\alpha$(the $p$th row of $A$) $+ \beta$(the $p$th row of $B$), then $\Delta(C) = \alpha \Delta(A) + \beta \Delta(B)$. Addition and scalar multiplication are those of $R^n$.
- (ii) (Two equal rows) If $A \in M_{n \times n}(R)$ and the $j$th and $k$th rows of $A$ are equal for some $j \ne k$ in $\{1, \dots, n\}$, then $\Delta(A) = 0$.
- (iii) (Identity matrix) $\Delta(I_n) = 1$.

When $\Delta$ satisfies all three conditions, $\Delta$ is called an **$n \times n$ determinant function over $R$**.

The following hold, where $\Delta : M_{n \times n}(R) \to R$ is a function, $A \in M_{n \times n}(R)$, $p \in \{1, \dots, n\}$ and $c \in R$.

1. (Consequences of (i)) Suppose $\Delta$ satisfies (i).
   - (i) If all entries of the $p$th row of $A$ are $0$, then $\Delta(A) = 0$.
   - (ii) If $B$ is obtained from $A$ by replacing its $p$th row by $c$(the $p$th row of $A$), then $\Delta(B) = c\,\Delta(A)$.
   - (iii) (Finite sums) Let $s \ge 0$ be an integer, $w_1, \dots, w_s \in R^n$, $c_1, \dots, c_s \in R$, and for $t \in \{1, \dots, s\}$ let $A_t$ be obtained from $A$ by replacing its $p$th row by $w_t$. If $B$ is obtained from $A$ by replacing its $p$th row by $\sum_{t=1}^{s} c_t w_t$, then $\Delta(B) = \sum_{t=1}^{s} c_t\,\Delta(A_t)$.
   - (iv) (Interchange) Let $n \ge 2$ and $j \ne k$. If $\Delta(X) = 0$ for every $X \in M_{n \times n}(R)$ whose $j$th and $k$th rows are equal, then $\Delta(A') = -\Delta(A)$, where $A'$ is obtained from $A$ by interchanging its $j$th and $k$th rows.
2. (Consequences of (i) and (ii)) Suppose $\Delta$ satisfies (i) and (ii).
   - (i) (Interchange) If $n \ge 2$ and $j \ne k$, then $\Delta(A') = -\Delta(A)$, where $A'$ is obtained from $A$ by interchanging its $j$th and $k$th rows.
   - (ii) (Adding a linear combination of the other rows) Let $c_1, \dots, c_n \in R$ with $c_p = 0$. Writing $r_t$ for the $t$th row of $A$, if $B$ is obtained from $A$ by replacing its $p$th row by $r_p + \sum_{t=1}^{n} c_t r_t$, then $\Delta(B) = \Delta(A)$.
   - (iii) (Adding multiples of one row to the other rows) Let $q \in \{1, \dots, n\}$ and $c_1, \dots, c_n \in R$. If the $q$th row of $B$ is $r_q$ and the $j$th row of $B$ is $r_j + c_j r_q$ for every $j \ne q$, then $\Delta(B) = \Delta(A)$.
3. (Adjacent rows) If $\Delta$ satisfies (i) and vanishes on every matrix whose $p$th and $(p + 1)$th rows are equal for some $p \in \{1, \dots, n - 1\}$, then $\Delta$ satisfies (ii).
4. (The determinant) The function $M_{n \times n}(R) \to R$ whose value at $A$ is $\det A$ is an $n \times n$ determinant function over $R$. Hence (1) and (2) apply to $\Delta = \det$; in particular $\det I_n = 1$, and $\det A = 0$ if $A$ has a zero row or two equal rows.
5. (Computing determinants)
   - (i) (First column $c\,e_1$) If $n \ge 2$ and the first column of $M \in M_{n \times n}(R)$ is $c\,e_1$, that is, $m_{1,1} = c$ and $m_{j,1} = 0$ for all $2 \le j \le n$, then $\det M = c \det M^{(1,1)}$.
   - (ii) (Upper triangular matrices) If $U \in M_{n \times n}(R)$ is upper triangular, then $\det U = u_{1,1} u_{2,2} \cdots u_{n,n}$, the product of the sequence of length $n$ whose $k$th term is $u_{k,k}$. In particular $\det \operatorname{diag}(d_1, \dots, d_n) = d_1 d_2 \cdots d_n$ and $\det(cI_n) = c^n$.
   - (iii) (Scalar multiples) $\det(cA) = c^n \det A$. In particular $\det(-A) = (-1)^n \det A$.
6. (The real case) If $R = \mathbb{R}$, a function $\Delta : M_{n \times n}(\mathbb{R}) \to \mathbb{R}$ is an $n \times n$ determinant function over $\mathbb{R}$ exactly when it is an $n \times n$ determinant function in the sense of the determinant-function entry.
:::

## 직관

[[determinant-over-a-commutative-ring|가환환 위의 행렬식]]은 첫째 열 전개라는 식으로 정의되었습니다. 이 항목은 그 식이 선형대수 2 에서 행렬식을 정하던 세 성질, 곧 각 행에 대한 선형성, 같은 두 행에서의 $0$, 단위행렬에서의 $1$을 가진다는 것을 성분이 어느 가환환의 원소이든 보입니다. 일상의 비유로는 장부에서 다른 줄을 그대로 두고 한 줄의 금액만 고치면 합계가 그 줄의 금액에 대한 일차식으로 바뀌는 것과 같습니다. 줄이 행에, 한 줄만 고치는 것이 "$p$번째 행을 뺀 모든 행에서 같다"는 가정에, 합계가 바뀌는 방식이 조건 (i)의 일차식에 해당합니다.

(1)과 (2)는 세 조건에서 바로 나오는 계산 규칙입니다. 한 행에 상수를 곱하면 값도 그만큼 곱해지고, 두 행을 맞바꾸면 부호가 바뀌고, 한 행에 다른 행들의 배를 더해도 값이 그대로입니다. 맞바꿈의 부호는 "$x + y$를 두 자리에 넣은 값"을 네 조각으로 펼치는 계산으로 얻고, $2$로 나누는 일이 없으므로 $1 + 1 = 0$인 $\mathbb{Z}_2$ 같은 환에서도 됩니다. 아래 반례가 보이듯 그런 환에서는 거꾸로 "맞바꾸면 부호가 바뀐다"만으로 (ii)를 대신할 수 없는 경우가 있습니다.

(5)의 (ii)는 위삼각행렬의 첫째 열이 $u_{1,1} e_1$이라 첫째 열 전개에서 한 항만 남는다는 데서 나옵니다. 성분이 다항식인 위삼각행렬에도 그대로 쓰입니다.

## 증명

:::idea
(1)–(3)은 선형대수 2 의 행렬식 함수 항목과 같은 논증을 환의 계산 법칙으로 다시 하는 것이고, (4)는 첫째 열 전개가 세 조건을 만족함을 크기에 대한 귀납으로 보이는 것이다. (5)의 (ii)도 크기에 대한 귀납이다.
:::

:::hint
맞바꿈: $A$의 $j$번째 행을 $x$, $k$번째 행을 $y$라 할 때 두 자리에 $x + y$를 함께 넣은 행렬의 값은 (가정에 의해) $0$이다. 조건 (i)을 두 번 써서 그 값을 네 항으로 펼친다.
:::

:::hint
(4)의 조건 (ii)는 (3)에 의해 이웃한 두 행만 보면 된다. $p$번째 행과 $p + 1$번째 행이 같으면 첫째 열 전개의 $p$번째 항과 $p + 1$번째 항이 부호만 다르고 나머지 항은 $0$이다.
:::

:::proof
**쓰는 사실.** $R$의 계산은 [[ring|환]]의 정의와 가환성, [[ring-basic-properties|환의 기본 성질]]의 번호로 인용한다. 그 (6)에 의해 $(-1)a = -a$이다. 덧셈군에서 역원의 유일성, $-0 = 0$, $-(-x) = x$는 [[group-basic-properties|군의 기본 성질]]의 (2), (4), (5)이다. [[matrix-over-a-ring|환 위의 행렬]]을 "행렬 항목", [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]을 "행렬식 항목"으로 줄여 부른다. 행렬 항목의 (1)의 (i)에 의해 $R^n$의 두 원소가 같은 것은 정확히 모든 자리에서 값이 같을 때이고, $\alpha x + \beta y$의 $q$번째 값은 $\alpha x_q + \beta y_q$이다. 행렬은 행렬 항목의 (3)에 의해 행으로 정해진다. 합은 [[finite-sums-in-a-ring|환의 유한 합]], 곱과 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 번호로 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z7), (L3)으로 인용한다.

**(1)의 증명.** (i) $p$번째 행 $x$의 값이 모두 $0$이면 모든 $q$에서 $0 = 0x_q + 0x_q$이므로 $x = 0x + 0x$이다(환의 기본 성질의 (1)). 세 행렬을 모두 $A$로 두고 $\alpha = \beta = 0$으로 (i)을 쓰면 $\Delta(A) = 0\Delta(A) + 0\Delta(A) = 0$이다.

(ii) $B$의 $p$번째 행은 $c x + 0x$($x$는 $A$의 $p$번째 행)이고 $A$, $A$, $B$는 $p$번째 행을 뺀 모든 행에서 같으므로 (i)에 의해 $\Delta(B) = c\Delta(A) + 0\Delta(A) = c\Delta(A)$이다.

(iii) $s$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다(시작점 $0$). $s = 0$이면 $\sum_{t=1}^{0} c_t w_t$는 빈 합 $0$이므로 $B$의 $p$번째 행의 값이 모두 $0$이고, (1)의 (i)에 의해 $\Delta(B) = 0$이며 오른쪽도 빈 합 $0$이다. $s$에서 참이라 하고 길이 $s + 1$인 열을 생각하자. 환의 유한 합의 (2)에 의해 $\sum_{t=1}^{s+1} c_t w_t = 1\bigl(\sum_{t=1}^{s} c_t w_t\bigr) + c_{s+1} w_{s+1}$이다(행렬 항목의 (1)의 (ii)). $B'$을 $A$의 $p$번째 행을 $\sum_{t=1}^{s} c_t w_t$로 바꾼 행렬이라 하면 $B$, $B'$, $A_{s+1}$은 $p$번째 행을 뺀 모든 행에서 같으므로 (i)과 귀납 가정에 의해 $\Delta(B) = \Delta(B') + c_{s+1}\Delta(A_{s+1}) = \sum_{t=1}^{s} c_t \Delta(A_t) + c_{s+1}\Delta(A_{s+1})$이고, 환의 유한 합의 (2)에 의해 이것은 $\sum_{t=1}^{s+1} c_t \Delta(A_t)$이다.

(iv) $A$의 $j$번째 행을 $x$, $k$번째 행을 $y$라 하자. $u, v \in R^n$마다 $j$번째 행이 $u$, $k$번째 행이 $v$이고 다른 행이 $A$의 것인 행렬을 $H(u, v)$라 하고 $h(u, v) = \Delta(H(u, v))$로 쓴다($j \ne k$이므로 행렬 항목의 (3)에 의해 하나 있다). $H(x, y) = A$이고 $H(y, x) = A'$이다. $v$를 고정하면 $H(x + y, v)$, $H(x, v)$, $H(y, v)$는 $j$번째 행을 뺀 모든 행에서 같고 $x + y = 1x + 1y$이므로 (i)에 의해 $h(x + y, v) = h(x, v) + h(y, v)$이다. 같은 방법으로 $k$번째 행에 (i)을 쓰면 모든 $u$에서 $h(u, x + y) = h(u, x) + h(u, y)$이다. $z = x + y$로 두면
$$
\begin{aligned}
h(z, z) &= h(x, z) + h(y, z) \\
&= h(x, x) + h(x, y) \\
&\quad + h(y, x) + h(y, y)
\end{aligned}
$$
이다. $H(z, z)$, $H(x, x)$, $H(y, y)$는 $j$번째 행과 $k$번째 행이 같으므로 가정에 의해 값이 $0$이다. 따라서 $0 = \Delta(A) + \Delta(A')$이고, 덧셈군에서 역원의 유일성에 의해 $\Delta(A') = -\Delta(A)$이다.

**(2)의 증명.** (i) (ii)에 의해 $j$번째 행과 $k$번째 행이 같은 모든 행렬에서 $\Delta$는 $0$이므로 (1)의 (iv)가 그대로 쓰인다.

(ii) $B$의 $p$번째 행은 $1 r_p + 1\bigl(\sum_{t=1}^{n} c_t r_t\bigr)$이다. $C$를 $A$의 $p$번째 행을 $\sum_{t=1}^{n} c_t r_t$로 바꾼 행렬이라 하면 (i)에 의해 $\Delta(B) = \Delta(A) + \Delta(C)$이다($A$의 $p$번째 행을 $r_p$로 바꾼 행렬은 $A$이다). (1)의 (iii)에 의해 $\Delta(C) = \sum_{t=1}^{n} c_t \Delta(A_t)$이고, $A_t$는 $A$의 $p$번째 행을 $r_t$로 바꾼 행렬이다. $t \ne p$이면 $A_t$의 $p$번째 행과 $t$번째 행이 둘 다 $r_t$이므로 (ii)에 의해 $\Delta(A_t) = 0$이고, $t = p$이면 $c_p = 0$이다. 따라서 모든 항이 $0$이고 환의 유한 합의 (3)과 (6)의 (iv)에 의해 $\Delta(C) = 0$, 곧 $\Delta(B) = \Delta(A)$이다.

(iii) $t \in \{0, 1, \dots, n\}$마다 $B_t$를, $q$번째 행이 $r_q$이고 $q$가 아닌 $j$에서 $j \le t$이면 $j$번째 행이 $r_j + c_j r_q$, $j > t$이면 $r_j$인 행렬이라 하자. $B_0 = A$이고 $B_n = B$이다. $t$에 대한 귀납법으로 $\Delta(B_t) = \Delta(A)$를 보인다. $t = 0$이면 맞다. $t < n$에서 맞다고 하자. $t + 1 = q$이면 $B_{t+1} = B_t$이다. $t + 1 \ne q$이면 $B_{t+1}$은 $B_t$의 $(t + 1)$번째 행을 $r_{t+1} + c_{t+1} r_q$로 바꾼 행렬이다. $B_t$의 $(t + 1)$번째 행은 $r_{t+1}$이고 $q$번째 행은 $r_q$이다. $d_q = c_{t+1}$이고 다른 $d_l$은 $0$인 열 $d_1, \dots, d_n$을 잡으면 $d_{t+1} = 0$이고, 환의 유한 합의 (6)의 (v)에 의해 $\sum_{l=1}^{n} d_l (B_t \text{의 } l \text{번째 행}) = c_{t+1} r_q$이다. (2)의 (ii)를 $B_t$와 $p = t + 1$에 쓰면 $\Delta(B_{t+1}) = \Delta(B_t) = \Delta(A)$이다.

**(3)의 증명.** $p \in \{1, \dots, n - 1\}$이면 (L3)과 (Z7)에 의해 $p \ne p + 1$이고 $p + 1 \in \{1, \dots, n\}$이므로, 가정과 (1)의 (iv)에 의해 이웃한 두 행을 맞바꾸면 $\Delta$의 부호가 바뀐다. 자연수 $d$마다 명제 $S_d$를 "$p, q \in \{1, \dots, n\}$이고 $q - p = d$이며 $A$의 $p$번째 행과 $q$번째 행이 같으면 $\Delta(A) = 0$"으로 두고 귀납법으로 보인다. $S_1$은 (Z7)에 의해 $q = p + 1$이므로 가정 그대로이다. $S_d$가 참이고 $q - p = d + 1$이라 하자. (Z7)에 의해 $p < q - 1 < q$이고 $q - 1 \in \{1, \dots, n - 1\}$이다. $B$를 $A$의 $(q - 1)$번째 행과 $q$번째 행을 맞바꾼 행렬이라 하면 $B$의 $p$번째 행은 $A$의 $p$번째 행이고 $(q - 1)$번째 행은 $A$의 $q$번째 행이므로 둘이 같다. $S_d$에 의해 $\Delta(B) = 0$이고, 이웃한 맞바꿈에 의해 $\Delta(B) = -\Delta(A)$이다. 따라서 $\Delta(A) = -(-\Delta(A)) = -0 = 0$이다. 이제 $j \ne k$이고 $A$의 두 행이 같으면 (Z5)에 의해 작은 쪽을 $p$, 큰 쪽을 $q$로 둘 수 있고 $q - p$는 자연수이므로(Z1), $S_{q-p}$에 의해 $\Delta(A) = 0$이다.

**(4)의 증명.** 자연수 $n$마다 명제 $P_n$을 "$\det$를 $M_{n \times n}(R)$로 제한한 함수는 $R$ 위의 $n \times n$ 행렬식 함수이다"로 두고 귀납법으로 보인다.

$P_1$: 행렬식 항목의 (2)에 의해 $\det A = a_{1,1}$이다. $C$의 첫째 행이 $\alpha$($A$의 첫째 행) $+ \beta$($B$의 첫째 행)이면 $c_{1,1} = \alpha a_{1,1} + \beta b_{1,1}$이므로 (i)이 성립한다. $\{1\}$에는 $j \ne k$인 두 번호가 없으므로 (ii)는 저절로 성립하고, $(I_1)_{1,1} = 1$이므로 (iii)이 성립한다.

$P_{n-1}$이 참이고 $n \ge 2$라 하자. $A \in M_{n \times n}(R)$와 $j$마다 $t_j(A) = (-1)^{j+1} a_{j,1} \det A^{(j,1)}$로 두면 첫째 열 전개에 의해 $\det A = \sum_{j=1}^{n} t_j(A)$이다. 거듭제곱의 (6)의 (i)에 의해 $(-1)^{j+2} = -(-1)^{j+1}$이고 $(-1)^2 = 1$이다.

조건 (i). $p$, $\alpha$, $\beta$와 $A$, $B$, $C$가 (i)의 가정을 만족한다고 하자. 모든 $j$에서 $t_j(C) = \alpha t_j(A) + \beta t_j(B)$임을 보인다. $j = p$이면 $c_{p,1} = \alpha a_{p,1} + \beta b_{p,1}$이고, 행렬식 항목의 (1)의 (ii)에 의해 $A^{(p,1)} = B^{(p,1)} = C^{(p,1)}$이므로 분배법칙과 가환성에 의해 등식이 성립한다. $j \ne p$이면 세 행렬의 $j$번째 행이 같으므로 $a_{j,1} = b_{j,1} = c_{j,1}$이고, 행렬식 항목의 (1)의 (ii)에 의해 $A^{(j,1)}$, $B^{(j,1)}$, $C^{(j,1)}$은 $r$번째 행을 뺀 모든 행에서 서로 같고 $C^{(j,1)}$의 $r$번째 행은 $\alpha$($A^{(j,1)}$의 $r$번째 행) $+ \beta$($B^{(j,1)}$의 $r$번째 행)이다. $P_{n-1}$의 조건 (i)에 의해 $\det C^{(j,1)} = \alpha \det A^{(j,1)} + \beta \det B^{(j,1)}$이고, 분배법칙과 가환성에 의해 등식이 성립한다. 환의 유한 합의 (6)의 (i)과 (9)에 의해 $\det C = \alpha \det A + \beta \det B$이다.

조건 (ii). (3)에 의해, $p \in \{1, \dots, n - 1\}$이고 $A$의 $p$번째 행과 $p + 1$번째 행이 같으면 $\det A = 0$임을 보이면 된다. $j \notin \{p, p + 1\}$이면 행렬식 항목의 (1)의 (iii)에 의해 $A^{(j,1)}$의 두 행이 같으므로 $P_{n-1}$의 조건 (ii)에 의해 $\det A^{(j,1)} = 0$이고 $t_j(A) = 0$이다. 또 $a_{p,1} = a_{p+1,1}$이고 같은 곳에 의해 $A^{(p,1)} = A^{(p+1,1)}$이므로, 이 성분을 $x$, 이 행렬을 $N$이라 하면 $t_{p+1}(A) = (-1)^{p+2} x \det N = -t_p(A)$이다. 길이 $n$인 열 $u$를 $p$번째 항이 $t_p(A)$이고 나머지가 $0$인 열로, $w$를 $p + 1$번째 항이 $t_{p+1}(A)$이고 나머지가 $0$인 열로 두면 모든 $j$에서 $t_j(A) = u_j + w_j$이다. 환의 유한 합의 (6)의 (i)과 (v)에 의해 $\det A = t_p(A) + t_{p+1}(A) = 0$이다.

조건 (iii). $j \ne 1$이면 $(I_n)_{j,1} = 0$이므로 $t_j(I_n) = 0$이다. 행렬식 항목의 (1)의 (iv)에 의해 $(I_n)^{(1,1)} = I_{n-1}$이고 $P_{n-1}$에 의해 그 행렬식은 $1$이므로 $t_1(I_n) = (-1)^2 \cdot 1 \cdot 1 = 1$이다. 환의 유한 합의 (6)의 (v)에 의해 $\det I_n = 1$이다.

세 조건이 성립하므로 $P_n$이 참이다. 마지막 문장은 (1)의 (i)과 조건 (ii), (iii)이다.

**(5)의 증명.** (i) 첫째 열 전개에서 $j \ge 2$인 항은 $m_{j,1} = 0$이므로 $0$이고(환의 기본 성질의 (1)), 환의 유한 합의 (6)의 (v)에 의해 $\det M = (-1)^2 c \det M^{(1,1)} = c \det M^{(1,1)}$이다.

(ii) $n$에 대한 귀납법으로 보인다. $n = 1$이면 행렬식 항목의 (2)와 거듭제곱의 (1)에 의해 두 쪽 모두 $u_{1,1}$이다. $n - 1$에서 참이고 $n \ge 2$라 하자. 위삼각행렬이므로 $j \ge 2$이면 $u_{j,1} = 0$이고, (i)에 의해 $\det U = u_{1,1} \det U^{(1,1)}$이다. 행렬식 항목의 (1)의 (vi)에 의해 $U^{(1,1)}$은 위삼각행렬이고 $i$번째 대각성분이 $u_{i+1, i+1}$이므로, 귀납 가정에 의해 $\det U^{(1,1)}$은 $i$번째 항이 $u_{i+1,i+1}$인 길이 $n - 1$인 열의 곱이다. 이 열은 $u_{1,1}, \dots, u_{n,n}$에서 맨 앞을 뗀 열이므로 거듭제곱 항목의 (4)에 의해 $\det U = u_{1,1} u_{2,2} \cdots u_{n,n}$이다. 대각행렬 $\operatorname{diag}(d_1, \dots, d_n)$은 $j > k$에서 성분이 $0$이므로 위삼각행렬이고 $k$번째 대각성분이 $d_k$이다. $cI_n = \operatorname{diag}(c, \dots, c)$이고, 모든 항이 $c$인 길이 $n$인 열의 곱은 정의에 의해 $c^n$이다.

(iii) $t \in \{0, 1, \dots, n\}$마다 $B_t$를, $j \le t$이면 $j$번째 행이 $c$($A$의 $j$번째 행), $j > t$이면 $A$의 $j$번째 행인 행렬이라 하자. $B_0 = A$이고 $B_n = cA$이다. $t < n$이면 $B_{t+1}$은 $B_t$의 $(t + 1)$번째 행을 $c$($B_t$의 $(t + 1)$번째 행)으로 바꾼 행렬이므로, (4)와 (1)의 (ii)에 의해 $\det B_{t+1} = c \det B_t$이다. 귀납법과 거듭제곱의 (6)의 (i)에 의해 $\det B_t = c^t \det A$이고, $t = n$으로 두면 된다. $c = -1$이면 환의 기본 성질의 (6)에 의해 $(-1)A = -A$이다.

**(6)의 증명.** 행렬 항목의 (7)에 의해 $M_{n \times n}(\mathbb{R})$는 [[matrix|행렬]]의 $M_{n \times n}$과 같은 집합이고 행, 단위행렬이 같으며, 행렬 항목의 (1)의 (v)에 의해 $\mathbb{R}^n$의 덧셈과 스칼라배도 같다. 환 $\mathbb{R}$의 원소는 실수이다([[ring-examples|환의 예]]의 (2)). 따라서 이 항목의 조건 (i)–(iii)은 [[determinant-function|행렬식 함수]]의 조건 (i)–(iii)과 글자 그대로 같은 조건이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 5 의 정수 행렬에서 첫째 열 비우기]
$\mathbb{Z}_5$는 단위원 $[1]$을 갖는 가환환이다([[ring-examples|환의 예]]의 (3)).
$$
A = \begin{pmatrix} [1] & [2] & [3] \\ [2] & [1] & [0] \\ [3] & [4] & [1] \end{pmatrix}
$$
에서 (2)의 (iii)을 $q = 1$, $c_2 = [-2]$, $c_3 = [-3]$으로 쓴다. [[integers-modulo-n|법 n의 정수]]의 계산으로 둘째 행은 $([2] - [2], [1] - [4], [0] - [6]) = ([0], [2], [4])$, 셋째 행은 $([3] - [3], [4] - [6], [1] - [9]) = ([0], [3], [2])$가 된다. (4)와 (2)의 (iii)에 의해 행렬식은 그대로이고, (5)의 (i)과 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해
$$
\begin{aligned}
\det A &= [1]\bigl([2][2] - [3][4]\bigr) \\
&= [4] - [12] = [2]
\end{aligned}
$$
이다. 같은 성분의 정수 행렬을 첫째 열 전개하면 $1 \cdot 1 - 2 \cdot (-10) + 3 \cdot (-3) = 12$이고, 법 $5$로 줄이는 함수는 $1$을 $1$로 보내는 환 준동형이므로([[ring-homomorphism|환 준동형]]의 (7)의 (i)) 그 항목의 (4)에 의해 $[12] = [2]$와 맞는다.
:::

:::example[복소 위삼각행렬]
$$
U = \begin{pmatrix} i & 2 & 1 - i \\ 0 & 3 & 5 \\ 0 & 0 & -i \end{pmatrix} \in M_{3 \times 3}(\mathbb{C})
$$
는 위삼각행렬이므로 (5)의 (ii)에 의해 $\det U = i \cdot 3 \cdot (-i) = 3 \cdot (-(ii)) = 3$이다([[complex-field]]의 (5)). 첫째 행과 셋째 행을 맞바꾼 행렬 $\begin{pmatrix} 0 & 0 & -i \\ 0 & 3 & 5 \\ i & 2 & 1 - i \end{pmatrix}$는 위삼각행렬이 아니지만 (2)의 (i)에 의해 행렬식이 $-3$이다. 첫째 열 전개로 확인하면 첫째 열이 $0, 0, i$이므로 $(-1)^4 \cdot i \cdot \det \begin{pmatrix} 0 & -i \\ 3 & 5 \end{pmatrix} = i(0 - 3(-i)) = i \cdot 3i = -3$이다.
:::

:::counterexample[ℤ₂ 위에서 부호 조건만 만족하는 함수]
$\mathbb{Z}_2$에서는 $[1] + [1] = [0]$이므로 모든 $x$에서 $-x = x$이다. $\Delta : M_{2 \times 2}(\mathbb{Z}_2) \to \mathbb{Z}_2$를 $\Delta(A) = a_{1,1} a_{2,1}$로 두자. $\Delta$는 첫째 행의 값으로는 $a_{1,1}$에, 둘째 행의 값으로는 $a_{2,1}$에 대해 선형이므로 조건 (i)을 만족하고, 두 행을 맞바꾸면 값이 $a_{2,1} a_{1,1} = \Delta(A) = -\Delta(A)$이므로 "맞바꾸면 부호가 바뀐다"도 만족한다. 그러나 $A = \begin{pmatrix} [1] & [0] \\ [1] & [0] \end{pmatrix}$는 두 행이 같은데 $\Delta(A) = [1] \ne [0]$이다. 실수 위에서는 [[determinant-function|행렬식 함수]]의 (5)의 (b)에 의해 (i)과 맞바꿈의 부호 조건에서 (ii)가 나오지만, 그 증명은 $2 \ne 0$을 쓴다. 그래서 이 항목은 (ii)를 조건으로 두고 맞바꿈의 부호를 (1)의 (iv)로 이끌어 낸다.
:::

## 확인 질문

:::check[$R$ 위의 $2 \times 2$ 행렬의 둘째 행이 첫째 행의 $c$배이면 행렬식은 무엇인가?]
$0$이다. 둘째 행을 $c$(첫째 행)으로 두면, (4)와 (1)의 (ii)에 의해 그 행렬식은 $c$와 두 행이 모두 첫째 행인 행렬의 행렬식의 곱이고, 조건 (ii)에 의해 뒤의 것이 $0$이다. $c = 0$이면 영행이 있는 경우이다.
:::

:::check[$\mathbb{Z}_6$ 위의 $3 \times 3$ 행렬 $A$에 대하여 $\det([2]A)$와 $\det A$는 어떤 관계인가?]
(5)의 (iii)에 의해 $\det([2]A) = [2]^3 \det A = [8]\det A = [2]\det A$이다. 예컨대 $\det A = [3]$이면 $\det([2]A) = [6] = [0]$이다.
:::
