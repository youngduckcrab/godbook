---
title: 환 위의 기본행렬과 기본 행·열 연산
title_en: Elementary Matrices and Elementary Row and Column Operations over a Ring
aliases: [환 위의 기본행렬, 가환환 위의 기본행렬, 기본 열 연산, 열 연산, 행에 가역원 곱하기, 열 맞바꾸기, 열 더하기, 기본행렬의 곱, elementary matrix over a ring, elementary column operation, product of elementary matrices]
kind: definition
field: linear-algebra
msc: ["15A23", "15B33"]
level: undergrad
summary: 단위원을 갖는 가환환 R 위에서 두 행을 맞바꾸는 P, 한 행에 가역원을 곱하는 U, 한 행에 다른 행의 배를 더하는 R 의 세 종류 기본행렬을 정의하고, 왼쪽에 곱하면 행 연산, 오른쪽에 곱하면 열 연산이 된다는 것, 전치와 되돌리기, 행렬식, 환 준동형으로 옮긴 것, 기본행렬의 곱의 성질과 한 칸 밀어 넣은 블록 꼴을 정리한다. 실수 위에서는 선형대수 강의의 기본행렬과 같다.
requires: [function, finite-set, recursion-theorem, mathematical-induction, ring, ring-examples, integers-modulo-n, field, ring-homomorphism, finite-sums-in-a-ring, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, elementary-matrix, row-equivalence, matrix, block-triangular-determinant]
sources:
  - ref: macdonald-modern-algebra
    loc: "Matrices and Change of Basis 절의 Elementary Basis Operations 소절, Elementary Basis Change Operations(def-elementary-basis-change-operations), source/main.ptx:16252–16279; Elementary Row Operations(def-elementary-row-operations), source/main.ptx:16281–16308; Elementary Matrix(def-elementary-matrix), source/main.ptx:16310–16338; Smith Normal Form 절의 thm-snf 와 remark 뒤 문단, source/main.ptx:17109–17112; Matrix GCDs in PIDs(lem-gcd-of-a-matrix-in-pid)의 증명, source/main.ptx:17218; Qualifying Exams 부록의 June 2023 절, Section II: Rings, Modules, and Linear Algebra, Problem 6, source/main.ptx:23520–23554"
    checked: original
    note: "출처는 1 ≠ 0 인 가환환 R 위에서 기본 행(열) 연산을 세 가지, 곧 한 행(열)의 R 의 원소배를 다른 행(열)에 더하기(Type I), 한 행(열)에 R 의 가역원 곱하기(Type II), 두 행(열) 맞바꾸기(Type III)로 정의하고(16281–16302), 기본행렬을 I_n 에 기본 연산을 한 번 한 행렬로 정의한 뒤 E_{i,j}(r)((i, j) 자리에 r), E_i(u)(u 는 가역원), E_{(i,j)} 를 성분으로 적는다(16310–16332). 16314 의 문장 'applying a single elementary column operation (or, equivalently, a single elementary column operation)' 은 같은 낱말이 두 번 나오고, 16290 의 'to a different row column of A' 도 '(column)' 의 괄호가 빠진 꼴이다. 출처의 E_{i,j}(r), E_i(u), E_{(i,j)} 는 이 항목의 R_{i,j}(r), U_i(u), P_{i,j} 이다. 출처의 기본 연산 정의 블록과 기본행렬 정의 블록은 기본행렬을 왼쪽·오른쪽에 곱하는 것이 행·열 연산이라는 것, 역행렬, 전치, 행렬식을 진술하지 않는다. 기본행렬을 곱하는 것이 행·열 연산이고 기본행렬이 가역이라는 문장은 같은 장 Smith Normal Form 절의 thm-snf 와 remark 뒤 문단(source/main.ptx:17109–17112)에 증명 없이 있고, 같은 절 lem-gcd-of-a-matrix-in-pid 의 증명 끝(source/main.ptx:17218)과 Finitely Presented Modules 절의 thm-matrices-modules-and-isomorphisms 의 증명(16654, 16666: B = EA, B = AE)도 같은 사실을 쓴다. 이 항목은 (1)–(10)을 성분의 계산으로 증명한다. 출처의 Elementary Basis Change Operations(16252–16279)는 같은 세 종류의 연산을 자유 가군의 기저에 대해 정의한다. 기본행렬의 곱을 사슬로 정의하는 것은 선형대수 강의의 row-equivalence 와 같은 방식이다. Qualifying Exams 부록의 June 2023 절 Section II 의 Problem 6 풀이(23543–23545)는 type 1 연산은 행렬식을 그대로 두고, type 3 연산은 부호를 바꾸고, type 2 연산은 가역원 u 를 곱한다고 적는다. 이 항목의 (7)의 세 행렬식 1, −1, u 와 같은 사실이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인(존재 증명 통독)"
added: 2026-12-08
---

:::statement
$R$가 [[matrix-over-a-ring|환 위의 행렬]]의 뜻에서 단위원을 갖는 가환환이라 하자. $M_{m \times n}(R)$, 성분 $a_{p,q}$, 행과 열, $R^n$, $e_k$, 단위행렬 $I_m$, 영행렬 $O$, 성분마다 옮긴 행렬 $\varphi(A)$는 그 항목의 것이고, 행렬의 곱과 전치 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것, 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다. 가역원, 역원 $u^{-1}$, $R^{\times}$는 [[field|가역원과 체]]의 것이다. 아래에서 $m$, $n$은 자연수이다. 성분을 정할 때마다 [[matrix-over-a-ring|환 위의 행렬]]의 정의에 의해 그 성분을 갖는 행렬이 정확히 하나 있다.

- (맞바꿈) $j, k \in \{1, \dots, m\}$이고 $j \ne k$라 하자. $\tau(j) = k$, $\tau(k) = j$이고 $j$도 $k$도 아닌 $p$에서 $\tau(p) = p$인 [[function|함수]] $\tau : \{1, \dots, m\} \to \{1, \dots, m\}$를 정한다. $(p, q)$ 성분이 $q = \tau(p)$이면 $1$이고 $q \ne \tau(p)$이면 $0$인 $M_{m \times m}(R)$의 원소를 $P_{j,k}$로 쓴다.
- (가역원 곱하기) $k \in \{1, \dots, m\}$이고 $u \in R^{\times}$라 하자. $(p, q)$ 성분이 $p = q = k$이면 $u$, $p = q \ne k$이면 $1$, $p \ne q$이면 $0$인 $M_{m \times m}(R)$의 원소를 $U_k(u)$로 쓴다.
- (더하기) $j, k \in \{1, \dots, m\}$이고 $j \ne k$이며 $c \in R$라 하자. $(p, q)$ 성분이 $p = q$이면 $1$, $(p, q) = (k, j)$이면 $c$, 그 밖에는 $0$인 $M_{m \times m}(R)$의 원소를 $R_{k,j}(c)$로 쓴다.

이 세 가지 꼴 가운데 하나인 $M_{m \times m}(R)$의 원소를 **$R$ 위의 $m \times m$ 기본행렬**(elementary matrix over $R$)이라 한다. 기본행렬 $G \in M_{m \times m}(R)$에 대하여, $A \in M_{m \times n}(R)$에서 $GA$를 얻는 것을 **기본 행 연산**, $A \in M_{n \times m}(R)$에서 $AG$를 얻는 것을 **기본 열 연산**이라 한다. $G$가 $P_{j,k}$, $U_k(u)$, $R_{k,j}(c)$일 때 기본 행 연산을 각각 **행 맞바꾸기**, **행에 가역원 곱하기**, **행 더하기**라 하고, 기본 열 연산을 각각 **열 맞바꾸기**, **열에 가역원 곱하기**, **열 더하기**라 한다.

**기본행렬의 곱.** $E \in M_{m \times m}(R)$라 하자. 정수 $N \ge 1$에 대하여 함수 $F : \{1, \dots, N\} \to M_{m \times m}(R)$($F_i = F(i)$로 쓴다)가 **$E$에 이르는 사슬**인 것은 정확히 $F_1 = I_m$, $F_N = E$이고, $1 \le i < N$인 각 정수 $i$에 대하여 $F_{i+1} = GF_i$인 $R$ 위의 $m \times m$ 기본행렬 $G$가 있을 때이다. $E$가 **기본행렬의 곱**(product of elementary matrices)인 것은 정확히 어떤 정수 $N \ge 1$에 대하여 $E$에 이르는 길이 $N$인 사슬이 있을 때이다.

**한 칸 밀어 넣은 꼴.** $m \ge 2$, $n \ge 2$이고 $c \in R$, $M \in M_{(m-1) \times (n-1)}(R)$라 하자. $(1, 1)$ 성분이 $c$, $q \ge 2$인 $(1, q)$ 성분과 $p \ge 2$인 $(p, 1)$ 성분이 $0$, $p \ge 2$이고 $q \ge 2$인 $(p, q)$ 성분이 $m_{p-1,\,q-1}$인 $M_{m \times n}(R)$의 원소를
$$\begin{pmatrix} c & O \\ O & M \end{pmatrix}$$
로 쓴다.

다음이 성립한다. 아래에서 $j$, $k$, $\tau$, $u$, $c$는 위의 것이다.

1. (행 연산) $A \in M_{m \times n}(R)$이고 $p \in \{1, \dots, m\}$, $q \in \{1, \dots, n\}$이면 $(P_{j,k}A)_{p,q} = a_{\tau(p),q}$이다. $(U_k(u)A)_{k,q} = u\,a_{k,q}$이고 $p \ne k$이면 $(U_k(u)A)_{p,q} = a_{p,q}$이다. $(R_{k,j}(c)A)_{k,q} = a_{k,q} + c\,a_{j,q}$이고 $p \ne k$이면 $(R_{k,j}(c)A)_{p,q} = a_{p,q}$이다. 곧 $P_{j,k}A$는 $A$의 $j$번째 행과 $k$번째 행을 맞바꾼 행렬, $U_k(u)A$는 $A$의 $k$번째 행에 $u$를 곱한 행렬, $R_{k,j}(c)A$는 $A$의 $k$번째 행에 $j$번째 행의 $c$배를 더한 행렬이고, 그 밖의 행은 $A$의 것과 같다.
2. (전치) $P_{j,k}^T = P_{j,k}$, $U_k(u)^T = U_k(u)$, $R_{k,j}(c)^T = R_{j,k}(c)$이다. 따라서 기본행렬의 전치는 같은 꼴의 기본행렬이다.
3. (열 연산) $A \in M_{n \times m}(R)$이고 $p \in \{1, \dots, n\}$, $q \in \{1, \dots, m\}$이면 $(AP_{j,k})_{p,q} = a_{p,\tau(q)}$이다. $(AU_k(u))_{p,k} = a_{p,k}\,u$이고 $q \ne k$이면 $(AU_k(u))_{p,q} = a_{p,q}$이다. $(AR_{k,j}(c))_{p,j} = a_{p,j} + c\,a_{p,k}$이고 $q \ne j$이면 $(AR_{k,j}(c))_{p,q} = a_{p,q}$이다. 곧 $AP_{j,k}$는 $A$의 $j$번째 열과 $k$번째 열을 맞바꾼 행렬, $AU_k(u)$는 $A$의 $k$번째 열에 $u$를 곱한 행렬, $AR_{k,j}(c)$는 $A$의 $j$번째 열에 $k$번째 열의 $c$배를 더한 행렬이고, 그 밖의 열은 $A$의 것과 같다.
4. (되돌리기) $u^{-1} \in R^{\times}$이고
   $$\begin{aligned} &P_{j,k}P_{j,k} = I_m, \\ &U_k(u)U_k(u^{-1}) = U_k(u^{-1})U_k(u) \\ &\quad = I_m, \\ &R_{k,j}(c)R_{k,j}(-c) \\ &\quad = R_{k,j}(-c)R_{k,j}(c) = I_m \end{aligned}$$
   이다. 따라서 각 기본행렬 $G$에 대하여 $GG' = G'G = I_m$인 같은 꼴의 기본행렬 $G'$이 있다.
5. ($m = 1$) $m = 1$이면 $j \ne k$인 $j, k \in \{1\}$이 없으므로 $P_{j,k}$와 $R_{k,j}(c)$는 없다. $R$ 위의 $1 \times 1$ 기본행렬은 $u \in R^{\times}$에 대한 $U_1(u) = \begin{pmatrix} u \end{pmatrix}$뿐이다.
6. (환 준동형으로 옮기기) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 $\varphi(u) \in S^{\times}$이고
   $$\begin{aligned} \varphi(P_{j,k}) &= P_{j,k}, \\ \varphi(U_k(u)) &= U_k(\varphi(u)), \\ \varphi(R_{k,j}(c)) &= R_{k,j}(\varphi(c)) \end{aligned}$$
   이다. 오른쪽은 $S$ 위의 기본행렬이다. 따라서 $E$가 $R$ 위의 기본행렬의 곱이면 $\varphi(E)$는 $S$ 위의 기본행렬의 곱이다.
7. (행렬식) $\det P_{j,k} = -1$, $\det U_k(u) = u$, $\det R_{k,j}(c) = 1$이다.
8. (체와 실수) $R$가 [[field|체]] $F$이면 $F^{\times} = F - \{0\}$이므로 $U_k(u)$의 $u$는 $0$이 아닌 $F$의 원소 모두이다. $R = \mathbb{R}$이면 $P_{j,k}$와 $R_{k,j}(c)$는 [[elementary-matrix|기본행렬과 기본 행 연산]]의 $P_{j,k}$, $R_{k,j}(c)$와 같고, $U_k(u)$는 그 항목의 $D_k(u)$와 같다. 따라서 $\mathbb{R}$ 위의 $m \times m$ 기본행렬은 정확히 그 항목의 $m \times m$ 기본행렬이고, $\mathbb{R}$ 위의 기본행렬의 곱은 정확히 [[row-equivalence|행 동치]]의 기본행렬의 곱이다.
9. (기본행렬의 곱)
   - (i) $I_m$은 기본행렬의 곱이다. $E$가 기본행렬의 곱이고 $G$가 $m \times m$ 기본행렬이면 $GE$도 기본행렬의 곱이다. 특히 모든 $m \times m$ 기본행렬은 기본행렬의 곱이다.
   - (ii) $E$와 $E'$이 $m \times m$ 기본행렬의 곱이면 $E'E$도 기본행렬의 곱이다.
   - (iii) $E$가 기본행렬의 곱이면 $E^T$도 기본행렬의 곱이다.
   - (iv) $E$가 기본행렬의 곱이면 $EE' = E'E = I_m$인 기본행렬의 곱 $E'$이 있다.
10. (한 칸 밀어 넣은 꼴) $m \ge 2$, $n \ge 2$라 하자.
    - (i) $r \ge 2$인 자연수 $r$와 $c, c' \in R$, $M \in M_{(m-1) \times (n-1)}(R)$, $M' \in M_{(n-1) \times (r-1)}(R)$에 대하여
      $$\begin{aligned} &\begin{pmatrix} c & O \\ O & M \end{pmatrix} \begin{pmatrix} c' & O \\ O & M' \end{pmatrix} \\ &= \begin{pmatrix} cc' & O \\ O & MM' \end{pmatrix} \end{aligned}$$
      이다.
    - (ii) $\begin{pmatrix} 1 & O \\ O & I_{m-1} \end{pmatrix} = I_m$이다. $(m - 1) \times (m - 1)$ 기본행렬에 대하여, $j, k \in \{1, \dots, m - 1\}$이면
      $$\begin{aligned} &\begin{pmatrix} 1 & O \\ O & P_{j,k} \end{pmatrix} = P_{j+1,\,k+1}, \\ &\begin{pmatrix} 1 & O \\ O & U_k(u) \end{pmatrix} = U_{k+1}(u), \\ &\begin{pmatrix} 1 & O \\ O & R_{k,j}(c) \end{pmatrix} \\ &\quad = R_{k+1,\,j+1}(c) \end{aligned}$$
      이다. 따라서 $G$가 $(m - 1) \times (m - 1)$ 기본행렬이면 $\begin{pmatrix} 1 & O \\ O & G \end{pmatrix}$는 $m \times m$ 기본행렬이다.
    - (iii) $E \in M_{(m-1) \times (m-1)}(R)$가 기본행렬의 곱이면 $\begin{pmatrix} 1 & O \\ O & E \end{pmatrix}$도 기본행렬의 곱이다.
    - (iv) $B \in M_{m \times n}(R)$의 첫째 행의 $q \ge 2$인 성분과 첫째 열의 $p \ge 2$인 성분이 모두 $0$이면, $(p, q)$ 성분이 $b_{p+1,\,q+1}$인 $M \in M_{(m-1) \times (n-1)}(R)$에 대하여 $B = \begin{pmatrix} b_{1,1} & O \\ O & M \end{pmatrix}$이다.
    - (v) $m = n$이면 $\det \begin{pmatrix} c & O \\ O & M \end{pmatrix} = c \det M$이다. $R = \mathbb{R}$이고 $m = n$이면 $\begin{pmatrix} c & O \\ O & M \end{pmatrix}$는 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 블록으로 쓴 꼴에서 $g = 1$, $h = m - 1$이고 왼쪽 위 블록이 $1 \times 1$ 행렬 $\begin{pmatrix} c \end{pmatrix}$, 두 영행렬 블록, 오른쪽 아래 블록이 $M$인 행렬과 같다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of the entry on matrices over a ring. $M_{m \times n}(R)$, the entries $a_{p,q}$, rows and columns, $R^n$, $e_k$, the identity matrix $I_m$, the zero matrix $O$, and the entrywise image $\varphi(A)$ are as in that entry; the product of matrices and the transpose $A^T$ are as in the entry on products and transposes of matrices over a ring, and the determinant $\det$ is as in the entry on determinants over a commutative ring. Units, inverses $u^{-1}$, and $R^{\times}$ are as in the entry on units and fields. Below, $m$ and $n$ are natural numbers. Each time entries are specified, by the definition of matrices over a ring there is exactly one matrix with these entries.

- (Exchange) Let $j, k \in \{1, \dots, m\}$ with $j \ne k$. Define the function $\tau : \{1, \dots, m\} \to \{1, \dots, m\}$ by $\tau(j) = k$, $\tau(k) = j$, and $\tau(p) = p$ for $p$ equal to neither $j$ nor $k$. We write $P_{j,k}$ for the element of $M_{m \times m}(R)$ whose $(p, q)$ entry is $1$ if $q = \tau(p)$ and $0$ if $q \ne \tau(p)$.
- (Multiplying by a unit) Let $k \in \{1, \dots, m\}$ and $u \in R^{\times}$. We write $U_k(u)$ for the element of $M_{m \times m}(R)$ whose $(p, q)$ entry is $u$ if $p = q = k$, $1$ if $p = q \ne k$, and $0$ if $p \ne q$.
- (Addition) Let $j, k \in \{1, \dots, m\}$ with $j \ne k$, and let $c \in R$. We write $R_{k,j}(c)$ for the element of $M_{m \times m}(R)$ whose $(p, q)$ entry is $1$ if $p = q$, $c$ if $(p, q) = (k, j)$, and $0$ otherwise.

An element of $M_{m \times m}(R)$ of one of these three forms is called an **$m \times m$ elementary matrix over $R$**. For an elementary matrix $G \in M_{m \times m}(R)$, obtaining $GA$ from $A \in M_{m \times n}(R)$ is called an **elementary row operation**, and obtaining $AG$ from $A \in M_{n \times m}(R)$ is called an **elementary column operation**. When $G$ is $P_{j,k}$, $U_k(u)$, or $R_{k,j}(c)$, the elementary row operation is called a **row exchange**, **multiplying a row by a unit**, or a **row addition**, respectively, and the elementary column operation is called a **column exchange**, **multiplying a column by a unit**, or a **column addition**, respectively.

**Products of elementary matrices.** Let $E \in M_{m \times m}(R)$. For an integer $N \ge 1$, a function $F : \{1, \dots, N\} \to M_{m \times m}(R)$ (we write $F_i = F(i)$) is a **chain leading to $E$** exactly when $F_1 = I_m$, $F_N = E$, and for each integer $i$ with $1 \le i < N$ there is an $m \times m$ elementary matrix $G$ over $R$ with $F_{i+1} = GF_i$. $E$ is a **product of elementary matrices** exactly when for some integer $N \ge 1$ there is a chain of length $N$ leading to $E$.

**The form shifted by one place.** Let $m \ge 2$, $n \ge 2$, $c \in R$, and $M \in M_{(m-1) \times (n-1)}(R)$. We write
$$\begin{pmatrix} c & O \\ O & M \end{pmatrix}$$
for the element of $M_{m \times n}(R)$ whose $(1, 1)$ entry is $c$, whose $(1, q)$ entries with $q \ge 2$ and $(p, 1)$ entries with $p \ge 2$ are $0$, and whose $(p, q)$ entry with $p \ge 2$ and $q \ge 2$ is $m_{p-1,\,q-1}$.

The following hold. Below, $j$, $k$, $\tau$, $u$, $c$ are as above.

1. (Row operations) If $A \in M_{m \times n}(R)$, $p \in \{1, \dots, m\}$, and $q \in \{1, \dots, n\}$, then $(P_{j,k}A)_{p,q} = a_{\tau(p),q}$. Also $(U_k(u)A)_{k,q} = u\,a_{k,q}$, and $(U_k(u)A)_{p,q} = a_{p,q}$ if $p \ne k$. Also $(R_{k,j}(c)A)_{k,q} = a_{k,q} + c\,a_{j,q}$, and $(R_{k,j}(c)A)_{p,q} = a_{p,q}$ if $p \ne k$. That is, $P_{j,k}A$ is $A$ with its $j$-th and $k$-th rows exchanged, $U_k(u)A$ is $A$ with its $k$-th row multiplied by $u$, and $R_{k,j}(c)A$ is $A$ with $c$ times its $j$-th row added to its $k$-th row; the other rows are those of $A$.
2. (Transposes) $P_{j,k}^T = P_{j,k}$, $U_k(u)^T = U_k(u)$, and $R_{k,j}(c)^T = R_{j,k}(c)$. Hence the transpose of an elementary matrix is an elementary matrix of the same form.
3. (Column operations) If $A \in M_{n \times m}(R)$, $p \in \{1, \dots, n\}$, and $q \in \{1, \dots, m\}$, then $(AP_{j,k})_{p,q} = a_{p,\tau(q)}$. Also $(AU_k(u))_{p,k} = a_{p,k}\,u$, and $(AU_k(u))_{p,q} = a_{p,q}$ if $q \ne k$. Also $(AR_{k,j}(c))_{p,j} = a_{p,j} + c\,a_{p,k}$, and $(AR_{k,j}(c))_{p,q} = a_{p,q}$ if $q \ne j$. That is, $AP_{j,k}$ is $A$ with its $j$-th and $k$-th columns exchanged, $AU_k(u)$ is $A$ with its $k$-th column multiplied by $u$, and $AR_{k,j}(c)$ is $A$ with $c$ times its $k$-th column added to its $j$-th column; the other columns are those of $A$.
4. (Undoing) $u^{-1} \in R^{\times}$, and
   $$\begin{aligned} &P_{j,k}P_{j,k} = I_m, \\ &U_k(u)U_k(u^{-1}) = U_k(u^{-1})U_k(u) \\ &\quad = I_m, \\ &R_{k,j}(c)R_{k,j}(-c) \\ &\quad = R_{k,j}(-c)R_{k,j}(c) = I_m. \end{aligned}$$
   Hence for each elementary matrix $G$ there is an elementary matrix $G'$ of the same form with $GG' = G'G = I_m$.
5. ($m = 1$) If $m = 1$, there are no $j, k \in \{1\}$ with $j \ne k$, so there is no $P_{j,k}$ and no $R_{k,j}(c)$. The $1 \times 1$ elementary matrices over $R$ are exactly the matrices $U_1(u) = \begin{pmatrix} u \end{pmatrix}$ with $u \in R^{\times}$.
6. (Transfer by ring homomorphisms) If $S$ is a commutative ring with identity and $\varphi : R \to S$ is a ring homomorphism with $\varphi(1) = 1$, then $\varphi(u) \in S^{\times}$ and
   $$\begin{aligned} \varphi(P_{j,k}) &= P_{j,k}, \\ \varphi(U_k(u)) &= U_k(\varphi(u)), \\ \varphi(R_{k,j}(c)) &= R_{k,j}(\varphi(c)). \end{aligned}$$
   The right-hand sides are elementary matrices over $S$. Hence if $E$ is a product of elementary matrices over $R$, then $\varphi(E)$ is a product of elementary matrices over $S$.
7. (Determinants) $\det P_{j,k} = -1$, $\det U_k(u) = u$, and $\det R_{k,j}(c) = 1$.
8. (Fields and real numbers) If $R$ is a field $F$, then $F^{\times} = F - \{0\}$, so the $u$ in $U_k(u)$ ranges over all nonzero elements of $F$. If $R = \mathbb{R}$, then $P_{j,k}$ and $R_{k,j}(c)$ are the matrices $P_{j,k}$ and $R_{k,j}(c)$ of the entry on elementary matrices and elementary row operations, and $U_k(u)$ is the matrix $D_k(u)$ of that entry. Hence the $m \times m$ elementary matrices over $\mathbb{R}$ are exactly the $m \times m$ elementary matrices of that entry, and the products of elementary matrices over $\mathbb{R}$ are exactly the products of elementary matrices of the entry on row equivalence.
9. (Products of elementary matrices)
   - (i) $I_m$ is a product of elementary matrices. If $E$ is a product of elementary matrices and $G$ is an $m \times m$ elementary matrix, then $GE$ is a product of elementary matrices. In particular, every $m \times m$ elementary matrix is a product of elementary matrices.
   - (ii) If $E$ and $E'$ are $m \times m$ products of elementary matrices, then $E'E$ is a product of elementary matrices.
   - (iii) If $E$ is a product of elementary matrices, then $E^T$ is a product of elementary matrices.
   - (iv) If $E$ is a product of elementary matrices, then there is a product of elementary matrices $E'$ with $EE' = E'E = I_m$.
10. (The form shifted by one place) Let $m \ge 2$ and $n \ge 2$.
    - (i) For a natural number $r \ge 2$, $c, c' \in R$, $M \in M_{(m-1) \times (n-1)}(R)$, and $M' \in M_{(n-1) \times (r-1)}(R)$,
      $$\begin{aligned} &\begin{pmatrix} c & O \\ O & M \end{pmatrix} \begin{pmatrix} c' & O \\ O & M' \end{pmatrix} \\ &= \begin{pmatrix} cc' & O \\ O & MM' \end{pmatrix}. \end{aligned}$$
    - (ii) $\begin{pmatrix} 1 & O \\ O & I_{m-1} \end{pmatrix} = I_m$. For $(m - 1) \times (m - 1)$ elementary matrices, if $j, k \in \{1, \dots, m - 1\}$, then
      $$\begin{aligned} &\begin{pmatrix} 1 & O \\ O & P_{j,k} \end{pmatrix} = P_{j+1,\,k+1}, \\ &\begin{pmatrix} 1 & O \\ O & U_k(u) \end{pmatrix} = U_{k+1}(u), \\ &\begin{pmatrix} 1 & O \\ O & R_{k,j}(c) \end{pmatrix} \\ &\quad = R_{k+1,\,j+1}(c). \end{aligned}$$
      Hence if $G$ is an $(m - 1) \times (m - 1)$ elementary matrix, then $\begin{pmatrix} 1 & O \\ O & G \end{pmatrix}$ is an $m \times m$ elementary matrix.
    - (iii) If $E \in M_{(m-1) \times (m-1)}(R)$ is a product of elementary matrices, then so is $\begin{pmatrix} 1 & O \\ O & E \end{pmatrix}$.
    - (iv) If all entries of the first row of $B \in M_{m \times n}(R)$ with $q \ge 2$ and all entries of its first column with $p \ge 2$ are $0$, then $B = \begin{pmatrix} b_{1,1} & O \\ O & M \end{pmatrix}$ for the $M \in M_{(m-1) \times (n-1)}(R)$ whose $(p, q)$ entry is $b_{p+1,\,q+1}$.
    - (v) If $m = n$, then $\det \begin{pmatrix} c & O \\ O & M \end{pmatrix} = c \det M$. If $R = \mathbb{R}$ and $m = n$, then $\begin{pmatrix} c & O \\ O & M \end{pmatrix}$ is the matrix written in block form, in the entry on determinants of block triangular matrices, with $g = 1$, $h = m - 1$, upper left block the $1 \times 1$ matrix $\begin{pmatrix} c \end{pmatrix}$, two zero blocks, and lower right block $M$.
:::

## 직관

실수 위에서 기본 행 연산은 연립방정식을 푸는 세 가지 조작, 곧 두 식의 순서 바꾸기, 한 식에 $0$이 아닌 수 곱하기, 한 식에 다른 식의 몇 배 더하기였습니다. 환 위에서도 같은 세 조작을 쓰되 하나만 바뀝니다. 한 행에 곱하는 수는 **가역원**이어야 합니다. 정수 위에서 한 행에 $2$를 곱하면 다시 $\tfrac{1}{2}$을 곱해 되돌릴 수 없기 때문입니다. 그래서 실수의 $D_k(c)$ 대신 가역원 $u$에 대한 $U_k(u)$를 둡니다. 정수 위의 $U_k(u)$는 $u = 1$이거나 $u = -1$인 것뿐이고, 체 위에서는 $0$이 아닌 모든 원소를 곱할 수 있습니다((8)).

왼쪽에 곱하면 행이, 오른쪽에 곱하면 열이 바뀝니다. 전치를 취하면 행과 열이 바뀌고((2)), 기본행렬의 전치는 다시 기본행렬이므로 열 연산의 성질은 행 연산의 성질을 전치로 옮겨 얻습니다((3)). 더하기 꼴만 방향이 바뀝니다. $R_{k,j}(c)$는 왼쪽에서 "$k$행에 $j$행의 $c$배"를, 오른쪽에서 "$j$열에 $k$열의 $c$배"를 더합니다. 성분 $c$가 놓인 자리 $(k, j)$를 행 번호와 열 번호로 읽으면 두 경우가 모두 기억됩니다.

기본행렬의 곱은 기본 연산을 차례로 여러 번 한 것을 행렬 하나로 모은 것입니다. 사슬 $F_1 = I_m$, $F_2$, $\dots$, $F_N = E$는 단위행렬에 기본 행 연산을 한 번씩 해 나간 기록입니다. (10)의 꼴은 첫째 행과 첫째 열을 비워 두고 나머지 자리에 작은 행렬을 넣은 것입니다. 작은 행렬에 하는 기본 연산은 큰 행렬에서 번호를 하나씩 민 기본 연산이 되므로((10)의 (ii)), 행렬의 크기에 대한 귀납에서 작은 행렬에 한 연산을 큰 행렬로 옮길 때 씁니다.

## 성질의 증명

:::proof
**정의에 쓰인 사실.** $j \ne k$이므로 각 $p$는 $p = j$, $p = k$, "$p$는 $j$도 $k$도 아니다" 가운데 정확히 하나에 해당하고, 어느 경우든 $\{1, \dots, m\}$의 원소 하나가 정해지므로 $\tau$가 있다. $\tau(\tau(p)) = p$이다($p = j$이면 $\tau(k) = j$, $p = k$이면 $\tau(j) = k$, 나머지는 $\tau(p) = p$). 따라서 $q = \tau(p)$인 것은 정확히 $p = \tau(q)$일 때이다. $R_{k,j}(c)$에서 $j \ne k$이므로 $(k, j)$는 $p = q$인 순서쌍이 아니고, 세 경우는 겹치지 않는다. 한 칸 밀어 넣은 꼴의 네 경우도 겹치지 않는다.

아래에서 합의 계산은 [[finite-sums-in-a-ring|환의 유한 합]]의 번호로, 행렬의 성분, 행, 단위행렬은 [[matrix-over-a-ring|환 위의 행렬]]의 번호로, 곱과 전치는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 번호로 적는다. 두 행렬이 같다는 것은 환 위의 행렬의 (2)의 (ii)에 의해 성분마다 같은지, 행마다 같은지로 본다. 행렬의 곱의 정의에 의해 $G \in M_{m \times m}(R)$와 $A \in M_{m \times n}(R)$이면 $(GA)_{p,q} = \sum_{l=1}^{m} g_{p,l} a_{l,q}$이다. 이것을 (★)라 하자.

**(1)의 증명.** $P_{j,k}$의 $p$번째 행은 $l = \tau(p)$에서 $1$이고 다른 $l$에서 $0$이므로, (★)의 합은 $l = \tau(p)$인 항 $1 \cdot a_{\tau(p),q} = a_{\tau(p),q}$만 남는다(환의 유한 합의 (6)의 (v)). $U_k(u)$의 $p$번째 행은 $l = p$에서만 $0$이 아닐 수 있고 그 값은 $p = k$이면 $u$, $p \ne k$이면 $1$이므로, 같은 이유로 $(U_k(u)A)_{k,q} = u\,a_{k,q}$이고 $p \ne k$이면 $(U_k(u)A)_{p,q} = a_{p,q}$이다. $R_{k,j}(c)$의 $p \ne k$인 $p$번째 행은 $l = p$에서 $1$이고 다른 곳에서 $0$이므로 $(R_{k,j}(c)A)_{p,q} = a_{p,q}$이다. $k$번째 행의 $l$번째 값을 $g_{k,l}$이라 하면, $g_{k,l} = \delta_l + c\,\varepsilon_l$이다. 여기서 $\delta_l$은 $l = k$이면 $1$, 아니면 $0$이고, $\varepsilon_l$은 $l = j$이면 $1$, 아니면 $0$이다($l = k$이면 $j \ne k$이므로 $1 + c \cdot 0 = 1$, $l = j$이면 $0 + c \cdot 1 = c$, 나머지는 $0$). 분배법칙과 환의 유한 합의 (6)의 (i), (9), (6)의 (v)에 의해
$$\begin{aligned} &(R_{k,j}(c)A)_{k,q} \\ &= \sum_{l=1}^{m} \delta_l a_{l,q} + c \sum_{l=1}^{m} \varepsilon_l a_{l,q} \\ &= a_{k,q} + c\,a_{j,q} \end{aligned}$$
이다. 마지막 문장은 행의 성분으로 다시 읽은 것이다.

**(2)의 증명.** 전치의 정의에 의해 $(P_{j,k}^T)_{p,q} = (P_{j,k})_{q,p}$이고, 이것은 $p = \tau(q)$일 때, 곧 $q = \tau(p)$일 때 $1$이고 아니면 $0$이다. 따라서 $P_{j,k}^T = P_{j,k}$이다. $U_k(u)$의 성분은 $p$와 $q$를 바꿔도 같으므로 $U_k(u)^T = U_k(u)$이다. $(R_{k,j}(c)^T)_{p,q} = (R_{k,j}(c))_{q,p}$는 $p = q$이면 $1$, $(q, p) = (k, j)$, 곧 $(p, q) = (j, k)$이면 $c$, 그 밖에는 $0$이고, 이것은 $R_{j,k}(c)$의 $(p, q)$ 성분이다($j \ne k$이므로 $R_{j,k}(c)$가 정의된다).

**(3)의 증명.** 환 위의 행렬의 곱과 전치의 (5)의 (i), (iii)에 의해 기본행렬 $G$에 대하여 $AG = ((AG)^T)^T = (G^T A^T)^T$이다. 그래서 $(AG)_{p,q} = (G^T A^T)_{q,p}$이다. $G = P_{j,k}$이면 (2)와 (1)에 의해 이것은 $(A^T)_{\tau(q),p} = a_{p,\tau(q)}$이다. $G = U_k(u)$이면 (2)와 (1)에 의해 $q = k$일 때 $u\,(A^T)_{k,p} = a_{p,k}\,u$이고, $q \ne k$일 때 $a_{p,q}$이다. $G = R_{k,j}(c)$이면 (2)에 의해 $G^T = R_{j,k}(c)$이고, (1)을 $R_{j,k}(c)$에 쓰면 $q = j$일 때 $(A^T)_{j,p} + c\,(A^T)_{k,p} = a_{p,j} + c\,a_{p,k}$이고, $q \ne j$일 때 $a_{p,q}$이다.

**(4)의 증명.** [[field|가역원과 체]]의 (1)에 의해 $u^{-1} \in R^{\times}$이고 $(u^{-1})^{-1} = u$이다. 세 등식은 (1)로 왼쪽 인수가 오른쪽 인수의 행에 하는 일을 보고, 결과의 행이 $I_m$의 행 $e_p$와 같은지 본다(환 위의 행렬의 (4)에 의해 $I_m$의 $p$번째 행은 $e_p$이다).

- $P_{j,k}P_{j,k}$의 $p$번째 행은 $P_{j,k}$의 $\tau(p)$번째 행이고, 그 $q$번째 값은 $q = \tau(\tau(p)) = p$일 때 $1$, 아니면 $0$이다. 곧 $e_p$이다.
- $U_k(u)U_k(u^{-1})$의 $k$번째 행은 $U_k(u^{-1})$의 $k$번째 행 $u^{-1}e_k$에 $u$를 곱한 $e_k$이고, $p \ne k$인 행은 $U_k(u^{-1})$의 $p$번째 행 $e_p$이다. $u$와 $u^{-1}$을 바꾸면 다른 순서의 곱도 같다.
- $R_{k,j}(c)R_{k,j}(-c)$의 $p \ne k$인 행은 $R_{k,j}(-c)$의 $p$번째 행 $e_p$이다. $k$번째 행의 $q$번째 값은 $(R_{k,j}(-c))_{k,q} + c\,(R_{k,j}(-c))_{j,q}$이다. $R_{k,j}(-c)$의 $j$번째 행은 $e_j$이므로($j \ne k$) 이 값은 $q = k$이면 $1 + c \cdot 0 = 1$, $q = j$이면 $-c + c \cdot 1 = 0$, 그 밖에는 $0 + c \cdot 0 = 0$이다. 곧 $e_k$이다. $c$를 $-c$로 바꾸면 다른 순서의 곱도 같다.

따라서 $G'$으로 각각 $P_{j,k}$, $U_k(u^{-1})$, $R_{k,j}(-c)$를 잡으면 된다.

**(5)의 증명.** $\{1\}$의 두 원소는 같으므로 $j \ne k$인 쌍이 없다. 남는 꼴은 $U_1(u)$이고 그 유일한 성분은 $(1, 1)$ 성분 $u$이다.

**(6)의 증명.** [[ring-homomorphism|환 준동형]]의 (1)에 의해 $\varphi(0) = 0$이다. $\varphi(u)\varphi(u^{-1}) = \varphi(uu^{-1}) = \varphi(1) = 1$이고 $S$는 가환이므로 $\varphi(u) \in S^{\times}$이다. 환 위의 행렬의 (6)에 의해 $\varphi(G)$의 성분은 $G$의 성분의 $\varphi$-값이다. $P_{j,k}$와 $R_{k,j}(c)$, $U_k(u)$의 성분 $0$, $1$, $c$, $u$는 각각 $0$, $1$, $\varphi(c)$, $\varphi(u)$로 가므로 세 등식이 성분마다 성립한다. $F$가 $E$에 이르는 사슬이면, $\varphi(F_1) = \varphi(I_m) = I_m$(환 위의 행렬의 (6)의 (iii))이고 $F_{i+1} = GF_i$이면 환 위의 행렬의 곱과 전치의 (6)에 의해 $\varphi(F_{i+1}) = \varphi(G)\varphi(F_i)$이며 $\varphi(G)$는 $S$ 위의 기본행렬이다. 따라서 $i$에서의 값이 $\varphi(F_i)$인 함수가 $\varphi(E)$에 이르는 사슬이다.

**(7)의 증명.** [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)에 의해 $\det$는 행렬식 함수이고 $\det I_m = 1$이다. (1)의 증명에서 본 것처럼 $P_{j,k}$의 $p$번째 행은 $e_{\tau(p)}$이고, 이것은 $I_m$의 $\tau(p)$번째 행이다. 곧 $P_{j,k}$는 $I_m$의 $j$번째 행과 $k$번째 행을 맞바꾼 행렬이므로($j \ne k$가 있으니 $m \ge 2$이다) 그 항목의 (2)의 (i)에 의해 $\det P_{j,k} = -\det I_m = -1$이다. $U_k(u)$는 $I_m$의 $k$번째 행을 $u\,e_k$로 바꾼 행렬이므로 그 항목의 (1)의 (ii)에 의해 $\det U_k(u) = u \det I_m = u$이다. $R_{k,j}(c)$의 $k$번째 행은 $e_k + c\,e_j$이고 다른 행은 $I_m$의 것이다. $t$번째 계수가 $t = j$일 때 $c$, 그 밖에 $0$인 열 $c_1, \dots, c_m$을 잡으면 $c_k = 0$이고, 환의 유한 합의 (6)의 (v)에 의해 $\sum_{t=1}^{m} c_t e_t = c\,e_j$이다. 따라서 그 항목의 (2)의 (ii)에 의해 $\det R_{k,j}(c) = \det I_m = 1$이다.

**(8)의 증명.** 체에서는 $0$이 아닌 원소가 모두 가역원이고 [[field|가역원과 체]]의 (1)에 의해 $0$은 가역원이 아니므로 $F^{\times} = F - \{0\}$이다. $R = \mathbb{R}$이면 그 항목의 (2)의 (ii)에 의해 $\mathbb{R}^{\times} = \mathbb{R} - \{0\}$이고, 환 위의 행렬의 (7)에 의해 $M_{m \times m}(\mathbb{R})$는 [[matrix|행렬]]의 $M_{m \times m}$이며 성분이 같다. 세 꼴의 성분은 [[elementary-matrix|기본행렬과 기본 행 연산]]의 $P_{j,k}$, $D_k(u)$, $R_{k,j}(c)$의 성분과 글자 그대로 같고 $u$가 $0$이 아닌 실수 전체를 지나므로 기본행렬이 같다. 환 위의 행렬의 곱과 전치의 (7)에 의해 곱도 같으므로, 사슬의 세 조건이 [[row-equivalence|행 동치]]의 사슬의 세 조건과 같고 기본행렬의 곱도 같다.

**(9)의 증명.** (i) 길이 $1$인 사슬 $F_1 = I_m$은 $I_m$에 이른다. $F$가 $E$에 이르는 길이 $N$인 사슬이면 $F_{N+1} = GE$를 덧붙인 길이 $N + 1$인 함수가 $GE$에 이르는 사슬이다. $G = GI_m$(환 위의 행렬의 곱과 전치의 (4))이므로 기본행렬은 기본행렬의 곱이다.

(ii) $F$가 $E$에 이르는 길이 $N$인 사슬, $F'$이 $E'$에 이르는 길이 $N'$인 사슬이라 하자. $\{1, \dots, N + N' - 1\}$ 위의 함수 $H$를 $i \le N$이면 $H_i = F_i$, $1 \le l \le N'$이면 $H_{N+l-1} = F'_l E$로 정한다. 두 규칙이 겹치는 곳은 $i = N$, $l = 1$뿐이고 거기서 $F'_1 E = I_m E = E = F_N$이므로 $H$가 정해진다. $H_1 = I_m$이고 $H_{N+N'-1} = F'_{N'}E = E'E$이다. $i < N$이면 $H_{i+1} = F_{i+1} = GF_i = GH_i$이다. $N \le i < N + N' - 1$이면 $i = N + l - 1$, $1 \le l < N'$이고 결합법칙(환 위의 행렬의 곱과 전치의 (3))에 의해 $H_{i+1} = F'_{l+1}E = (GF'_l)E = G(F'_l E) = GH_i$이다. 따라서 $H$는 $E'E$에 이르는 사슬이다.

(iii) 사슬의 길이 $N$에 대한 [[mathematical-induction|수학적 귀납법]]으로 "$F_N^T$는 기본행렬의 곱"을 보인다. $N = 1$이면 $F_1^T = I_m^T = I_m$이다. $F_{i+1} = GF_i$이면 $F_{i+1}^T = F_i^T G^T$이고, 귀납 가정에 의해 $F_i^T$는 기본행렬의 곱, (2)와 (i)에 의해 $G^T$는 기본행렬의 곱이므로 (ii)를 $E = G^T$, $E' = F_i^T$에 쓰면 된다.

(iv) 같은 귀납으로 "$F_N F' = F' F_N = I_m$인 기본행렬의 곱 $F'$이 있다"를 보인다. $N = 1$이면 $F' = I_m$이다. $F_{i+1} = GF_i$이고 $F_i F' = F' F_i = I_m$이라 하자. (4)의 $G'$에 대하여 $F'G'$은 (i), (ii)에 의해 기본행렬의 곱이고, 결합법칙에 의해 $(F'G')(GF_i) = F'(G'G)F_i = F'F_i = I_m$, $(GF_i)(F'G') = G(F_iF')G' = GG' = I_m$이다.

**(10)의 증명.** (i) 왼쪽 인수를 $X$, 오른쪽 인수를 $Y$라 하자. 환의 유한 합의 (2)로 첫 항을 떼면 $(XY)_{p,q} = x_{p,1}y_{1,q} + \sum_{l=2}^{n} x_{p,l} y_{l,q}$이다. $p = q = 1$이면 둘째 합의 항은 $0 \cdot y_{l,1} = 0$이므로 값은 $cc'$이다. $p = 1 < q$이면 $c \cdot 0 + 0 = 0$이고, $p > 1 = q$이면 $0 \cdot c' + \sum m_{p-1,l-1} \cdot 0 = 0$이다(환의 유한 합의 (6)의 (iv)). $p, q \ge 2$이면 첫 항은 $0$이고, 환의 유한 합의 (5)로 첨자를 하나 옮기면 둘째 합은 $\sum_{l=1}^{n-1} m_{p-1,l}\,m'_{l,q-1} = (MM')_{p-1,q-1}$이다.

(ii) $(p, q)$ 성분을 비교한다. 첫째 등식은 $I_{m-1}$의 $(p - 1, q - 1)$ 성분이 $p = q$일 때 $1$이기 때문이다. $\tau$가 $\{1, \dots, m - 1\}$ 위의 맞바꿈 함수이면, $p \ge 2$에서 $\tau'(p) = \tau(p - 1) + 1$, $\tau'(1) = 1$인 함수 $\tau'$은 $j + 1$과 $k + 1$을 맞바꾸고 나머지를 고정하는 함수이다. $p, q \ge 2$이면 $q - 1 = \tau(p - 1)$인 것은 정확히 $q = \tau'(p)$일 때이고, $p = 1$ 또는 $q = 1$이면 성분이 $1$인 곳은 $(1, 1)$뿐이며 $\tau'(1) = 1$이고 $p \ge 2$이면 $\tau'(p) \ge 2$이다. 그러므로 첫째 등식이 성립한다. 나머지 둘도 $(p, q)$와 $(p - 1, q - 1)$을 대응시켜 성분을 비교하면 같다($(p - 1, q - 1) = (k, j)$인 것은 정확히 $(p, q) = (k + 1, j + 1)$일 때이다).

(iii) $F$가 $E$에 이르는 사슬이면 $i$에서의 값이 $\begin{pmatrix} 1 & O \\ O & F_i \end{pmatrix}$인 함수를 본다. (ii)에 의해 첫 값은 $I_m$이고, $F_{i+1} = GF_i$이면 (i)에 의해 $\begin{pmatrix} 1 & O \\ O & F_{i+1} \end{pmatrix} = \begin{pmatrix} 1 & O \\ O & G \end{pmatrix}\begin{pmatrix} 1 & O \\ O & F_i \end{pmatrix}$이며 (ii)에 의해 앞의 인수는 $m \times m$ 기본행렬이다.

(iv) 정의에 의해 두 행렬의 성분이 모두 같다.

(v) $m = n$이고 $X = \begin{pmatrix} c & O \\ O & M \end{pmatrix}$이라 하자. $X$의 첫째 열은 $c\,e_1$이므로 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (i)에 의해 $\det X = c \det X^{(1,1)}$이고, [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (1)의 (i)에 의해 $(X^{(1,1)})_{i,l} = x_{i+1,l+1} = m_{i,l}$이므로 $X^{(1,1)} = M$이다. $R = \mathbb{R}$이면 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 정의의 네 경우($g = 1$)는 차례로 $(1, 1)$ 성분 $c$, $(1, l)$ 성분 $0$($l \ge 2$), $(i, 1)$ 성분 $0$($i \ge 2$), $(i, l)$ 성분 $m_{i-1,l-1}$이고, 이것은 위의 정의와 같다. 환 위의 행렬의 (7)에 의해 두 행렬은 같은 집합의 같은 원소이다.
:::

## 예시와 반례

:::example[정수 위의 기본 행 연산과 기본 열 연산]
$R = \mathbb{Z}$이고
$$A = \begin{pmatrix} 3 & 5 \\ 1 & 2 \end{pmatrix}$$
라 하자. [[field|가역원과 체]]의 (2)의 (i)에 의해 $\mathbb{Z}^{\times} = \{1, -1\}$이므로 $\mathbb{Z}$ 위의 $2 \times 2$ 기본행렬은 $P_{1,2}$, $U_1(\pm 1)$, $U_2(\pm 1)$, $R_{2,1}(c)$, $R_{1,2}(c)$($c \in \mathbb{Z}$)이다.

(1)에 의해 $R_{1,2}(-3)A$는 첫째 행에 둘째 행의 $-3$배를 더한 행렬이다.
$$R_{1,2}(-3)A = \begin{pmatrix} 0 & -1 \\ 1 & 2 \end{pmatrix}$$
(3)에 의해 이 행렬에 오른쪽으로 $R_{2,1}(-2)$를 곱하면 첫째 열에 둘째 열의 $-2$배를 더한다.
$$\begin{pmatrix} 0 & -1 \\ 1 & 2 \end{pmatrix} R_{2,1}(-2) = \begin{pmatrix} 2 & -1 \\ -3 & 2 \end{pmatrix}$$
같은 $R_{2,1}(-2)$를 왼쪽에 곱하면 둘째 행에 첫째 행의 $-2$배를 더하고, 오른쪽에 곱하면 첫째 열에 둘째 열의 $-2$배를 더한다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)으로 계산하면 $\det A = 3 \cdot 2 - 1 \cdot 5 = 1$이고, 두 연산 뒤의 행렬의 행렬식도 $2 \cdot 2 - (-3)(-1) = 1$이다.
:::

:::example[가역원 곱하기와 그 되돌리기]
$R = \mathbb{Z}_5$([[ring-examples|환의 예]]의 (3)의 환, [[integers-modulo-n|법 n의 정수]])에서 $[2][3] = [6] = [1]$이므로 $[2]$는 가역원이고 $[2]^{-1} = [3]$이다. $3 \times 3$ 행렬 $U_2([2])$는 대각성분이 $[1], [2], [1]$이고 나머지가 $[0]$인 행렬이고, (4)에 의해
$$U_2([2])\,U_2([3]) = I_3$$
이다. 실제로 곱의 $(2, 2)$ 성분은 $[2][3] = [1]$이고 다른 대각성분은 $[1][1] = [1]$이다. (7)에 의해 $\det U_2([2]) = [2]$이다.
:::

:::counterexample[가역원이 아닌 수를 곱하면 되돌릴 수 없다]
$R = \mathbb{Z}$에서 대각성분이 $1$, $2$인 대각행렬 $\operatorname{diag}(1, 2)$는 기본행렬이 아니다. $2$는 $\mathbb{Z}$의 가역원이 아니므로 $U_2(2)$가 정의되지 않고, 대각성분이 $1$이 아니므로 맞바꿈이나 더하기 꼴도 아니다. 실제로 $\operatorname{diag}(1, 2)B = I_2$인 $B \in M_{2 \times 2}(\mathbb{Z})$가 있다면 행렬의 곱의 정의에 의해 곱의 $(2, 2)$ 성분은 $0 \cdot b_{1,2} + 2b_{2,2} = 2b_{2,2}$이고 이것이 $1$이어야 하지만, $2b_{2,2} = 1$인 정수 $b_{2,2}$는 없다. 일반적으로 $u \in R$가 가역원이 아니고 $D$가 $(k, k)$ 성분이 $u$이고 다른 대각성분이 $1$인 $m \times m$ 대각행렬이면, 행렬의 곱의 정의에 의해 $DB$와 $BD$의 $(k, k)$ 성분은 모두 $ub_{k,k}$이므로 $DB = I_m$이거나 $BD = I_m$인 $B \in M_{m \times m}(R)$는 없다. 같은 행렬을 실수 위에서 보면 $U_2(2) = D_2(2)$인 기본행렬이다((8)).
:::

## 확인 질문

:::check[R₂,₁(c)를 왼쪽에 곱할 때와 오른쪽에 곱할 때 각각 무엇이 바뀌는가?]
(1)에 의해 $R_{2,1}(c)A$는 $A$의 둘째 행에 첫째 행의 $c$배를 더하고 나머지 행은 그대로 둡니다. (3)에 의해 $AR_{2,1}(c)$는 $A$의 첫째 열에 둘째 열의 $c$배를 더하고 나머지 열은 그대로 둡니다. 성분 $c$가 놓인 자리 $(2, 1)$에서 왼쪽 곱은 "$2$행에 $1$행을", 오른쪽 곱은 "$1$열에 $2$열을" 더하는 것으로 읽힙니다.
:::

:::check[R 위의 1 × 1 기본행렬의 곱은 무엇인가?]
(5)에 의해 $1 \times 1$ 기본행렬은 $\begin{pmatrix} u \end{pmatrix}$($u \in R^{\times}$)뿐이고, 두 $1 \times 1$ 행렬의 곱의 성분은 성분의 곱입니다. 사슬은 $\begin{pmatrix} 1 \end{pmatrix}$에서 시작해 가역원을 차례로 곱하므로, 가역원의 곱은 가역원이라는 [[field|가역원과 체]]의 (1)과 수학적 귀납법에 의해 $1 \times 1$ 기본행렬의 곱은 $\begin{pmatrix} v \end{pmatrix}$($v \in R^{\times}$) 꼴입니다. 거꾸로 $v \in R^{\times}$이면 $\begin{pmatrix} v \end{pmatrix} = U_1(v)$는 (9)의 (i)에 의해 기본행렬의 곱입니다. 따라서 $1 \times 1$ 기본행렬의 곱은 정확히 성분이 가역원인 $1 \times 1$ 행렬입니다.
:::
