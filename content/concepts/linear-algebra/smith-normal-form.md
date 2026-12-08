---
title: 스미스 표준형의 존재
title_en: Existence of the Smith Normal Form
aliases: [스미스 표준형, 스미스 정규형, 스미스 꼴, Smith normal form, existence of Smith normal form]
kind: theorem
field: linear-algebra
msc: ["15A21", "13F07"]
level: undergrad
summary: 정역 위의 행렬이 스미스 표준형이라는 것을 대각성분이 차례로 나누어지는 대각 꼴로 정의하고, 유클리드 정역 위의 모든 행렬은 기본행렬의 곱 P, Q 로 PAQ 가 스미스 표준형이 되게 할 수 있다는 것을 유클리드 함수의 가장 작은 값과 행렬의 크기에 대한 귀납으로 증명한다. 대각성분은 가역원 배만큼 바꿔도 되므로 정수 위에서는 양수로, 체 위의 다항식환에서는 모닉으로 잡을 수 있다.
requires: [function, well-ordering-principle, mathematical-induction, ring, field, integral-domain, euclidean-domain, polynomial-ring, principal-ideal-domain, degree-of-a-polynomial, divisibility-in-integral-domains, finite-sums-in-a-ring, matrix-over-a-ring, matrix-product-over-a-ring, elementary-matrix-over-a-ring, invertible-matrix-over-a-domain, equivalent-matrices]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Smith Normal Form 절의 Stating and Finding the Smith Normal Form of a Matrix 소절, Smith Normal Form(thm-snf), source/main.ptx:16997–17099; 같은 소절의 remark 와 그 뒤 두 문단, source/main.ptx:17101–17122; Proof and Uniqueness of Smith Normal Form 소절의 Matrix GCDs in PIDs(lem-gcd-of-a-matrix-in-pid), source/main.ptx:17172–17221; Matrix GCD of Ring Elements(lem-gcd-two-by-two)와 그 뒤 문단, source/main.ptx:17223–17283; Rational Canonical Form 절의 Rational Heads Prevail 소절, Invariant Factors are Diagonal SNF Entries(cor-invariant-factors-are-diagonal-snf-entries), source/main.ptx:18031–18045; Qualifying Exams 부록의 June 2023 절, Section II: Rings, Modules, and Linear Algebra, Problem 6, source/main.ptx:23520–23554"
    checked: original
    note: "출처 thm-snf 는 유클리드 정역 R 위의 A ∈ Mat_{m×n}(R) 에 기본 연산을 차례로 해서 비대각 성분이 0 이고 s_{1,1} | s_{2,2} | s_{3,3} | ⋯ 인 S 로 바꿀 수 있다고 진술한다(17001–17005). 진술의 'elementary column and column operations'(17002)는 'row and column' 의 오식이다. 진술은 존재만 말하지만 증명은 17078–17096 에서 유일성까지 다룬다. thm-snf 뒤의 remark(17101–17107)는 대각성분의 끝부분이 0 일 수 있고 s_{i,i} = 0 이면 그 뒤도 모두 0 이라고 적는다. 이 항목은 0 이 아닌 대각성분 d_1, …, d_r 와 그 개수 r 로 정의해 같은 꼴을 적는다. 출처의 증명은 A 의 성분의 최대공약원 gcd(A) 가 가역행렬을 곱해도 바뀌지 않는다는 lem-gcd-of-a-matrix-in-pid 와, 베주 등식으로 만든 2 × 2 가역행렬이 (x, y)ᵀ 를 (gcd(x, y), 0)ᵀ 로 보낸다는 lem-gcd-two-by-two(17223–17275)를 써서 왼쪽 위 성분을 gcd 로 바꾸고, 과정이 끝나는 것을 'R 은 UFD 이므로 a/gcd(A) 의 인수는 유한 개' 라는 것으로 보인다(17069–17070). 그 2 × 2 행렬은 기본행렬의 곱으로 주어지지 않으므로, 증명이 만드는 것은 기본 연산의 열이 아니라 가역행렬 P, Q 이다. remark 뒤의 두 문단(17109–17122)은 일반의 주 아이디얼 정역에서는 가역행렬이 기본행렬의 곱이 아닐 수 있고, 유클리드 정역에서는 유클리드 호제법으로 기본 연산만으로 스미스 표준형을 얻는다고 증명 없이 적는다. 이 항목은 진술대로 기본행렬의 곱 P, Q 를 얻는다. 최대공약원과 UFD 대신, 기본 연산으로 얻는 행렬들의 영이 아닌 성분의 유클리드 함수 값 가운데 가장 작은 것(정렬 원리)을 잡고 나머지가 있는 나눗셈으로 그보다 작은 값이 생기면 모순이라는 것으로 (2)를 증명하며, 행렬의 크기에 대한 귀납으로 (1)을 증명한다. 증명 중의 '(n−1) × (m−1) matrix B'(17019)는 (m−1) × (n−1) 의 오식이다. (3), (5), (6)은 출처에 명제로 진술되어 있지 않다(검색어 'monic', 'positive', 'up to associates', 'zero matrix', 'field' 로 Smith Normal Form 절과 Rational Canonical Form 절을 찾았다). (3)과 같은 사실을 출처 증명은 17020 에서 lem-gcd-of-a-matrix-in-pid 로 말하고, Rational Canonical Form 절의 cor-invariant-factors-are-diagonal-snf-entries(source/main.ptx:18031–18045)의 증명은 xI_n − A 의 스미스 표준형의 대각성분을 'each d_i is monic'(18042)이라고 모닉으로 잡아 쓴다. (5)의 다항식 쪽은 이 모닉 정규화가 기본행렬의 곱으로 된다는 것이다. 예시 '성분이 둘인 정수 행' 은 출처의 Special Case of SNF(ex-special-case-of-snf, source/main.ptx:17125–17133)가 1 × n 행렬의 스미스 표준형을 열 연산의 유클리드 호제법으로 얻는 것과 같은 발상이다. Qualifying Exams 부록의 June 2023 절 Section II 의 Problem 6 풀이(23532–23536)는 정수 위의 n × n 행렬을 기본 행·열 연산만으로 s_{1,1} | s_{2,2} | ⋯ | s_{n,n} 인 대각행렬로 바꿀 수 있다는 것을 써서 시작한다. (1)을 정사각 정수 행렬에 쓴 것과 같다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인(존재 증명 통독)"
added: 2026-12-08
---

:::statement
$D$가 [[integral-domain|정역]]이라 하자. $M_{m \times n}(D)$, 성분 $a_{p,q}$, 영행렬 $O$, 단위행렬 $I_m$은 [[matrix-over-a-ring|환 위의 행렬]]의 것, 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것, 기본행렬, 기본행렬의 곱, $U_k(u)$, 한 칸 밀어 넣은 꼴 $\begin{pmatrix} c & O \\ O & M \end{pmatrix}$은 [[elementary-matrix-over-a-ring|환 위의 기본행렬과 기본 행·열 연산]]의 것, 동치는 [[equivalent-matrices|동치인 행렬]]의 것이다. 나누어떨어짐 $a \mid b$는 [[polynomial-ring|다항식환]]의 (6)의 것이고, 가역원과 $D^{\times}$는 [[field|가역원과 체]]의 것이다. 아래에서 $m$, $n$은 자연수이다.

**스미스 표준형.** $S \in M_{m \times n}(D)$가 **스미스 표준형**(Smith normal form)인 것은 정확히 다음을 만족하는 정수 $r$와 $D$의 원소 $d_1, \dots, d_r$가 있을 때이다.

- $0 \le r$, $r \le m$, $r \le n$이고, $d_1, \dots, d_r$는 모두 $0$이 아니다.
- $1 \le i < r$인 모든 $i$에서 $d_i \mid d_{i+1}$이다.
- $1 \le i \le r$이면 $S$의 $(i, i)$ 성분은 $d_i$이고, $S$의 다른 성분은 모두 $0$이다.

이때 $r$는 $(i, i)$ 성분이 $0$이 아닌 $i$의 개수이고 $d_i$는 $S$의 $(i, i)$ 성분이므로, $r$와 $d_1, \dots, d_r$는 $S$로 정해진다. $d_1, \dots, d_r$를 $S$의 **영이 아닌 대각성분**이라 한다. $A \in M_{m \times n}(D)$에 대하여 $S$가 **$A$의 스미스 표준형**인 것은 정확히 $S$가 스미스 표준형이고 $A$와 동치일 때이다.

다음이 성립한다.

1. (존재) $D$가 [[euclidean-domain|유클리드 정역]]이고 $A \in M_{m \times n}(D)$이면, $PAQ$가 스미스 표준형인 $m \times m$ 기본행렬의 곱 $P$와 $n \times n$ 기본행렬의 곱 $Q$가 있다. 특히 $A$의 스미스 표준형이 있다.
2. (첫째 행과 첫째 열) $D$가 유클리드 정역이고 $A \in M_{m \times n}(D)$, $A \ne O$이면, 기본행렬의 곱 $P \in M_{m \times m}(D)$, $Q \in M_{n \times n}(D)$가 있어 $B = PAQ$가 다음을 만족한다. $b_{1,1} \ne 0$이고, $b_{1,1}$은 $B$의 모든 성분을 나누며, $2 \le q \le n$이면 $b_{1,q} = 0$, $2 \le p \le m$이면 $b_{p,1} = 0$이다.
3. (모든 성분을 나누는 원소) $R$가 단위원을 갖는 가환환이고 $d \in R$가 $A \in M_{m \times n}(R)$의 모든 성분을 나누면, 자연수 $s$, $t$와 $X \in M_{s \times m}(R)$, $Y \in M_{n \times t}(R)$에 대하여 $d$는 $XAY$의 모든 성분을 나눈다.
4. (가역원 배) $S$가 $A$의 스미스 표준형이고 $d_1, \dots, d_r$가 그 영이 아닌 대각성분이며 $u_1, \dots, u_r \in D^{\times}$라 하자. $1 \le i \le r$이면 $(i, i)$ 성분이 $u_i d_i$이고 다른 성분이 모두 $0$인 행렬 $S'$도 $A$의 스미스 표준형이고, $S' = ES$인 기본행렬의 곱 $E$가 있다.
5. (정수와 다항식) $A \in M_{m \times n}(\mathbb{Z})$이면 영이 아닌 대각성분이 모두 양수인 $A$의 스미스 표준형이 있다. $F$가 체이고 $A \in M_{m \times n}(F[X])$이면 영이 아닌 대각성분이 모두 모닉 다항식인 $A$의 스미스 표준형이 있다. 두 경우 모두 (1)의 꼴, 곧 기본행렬의 곱 $P$, $Q$로 $PAQ$인 것으로 잡을 수 있다.
6. (영행렬과 체) $S$가 $A$의 스미스 표준형이면 $r = 0$인 것은 정확히 $A = O$일 때이다. $D$가 체 $F$이면 영이 아닌 대각성분이 모두 $1$인 $A$의 스미스 표준형이 있고, (1)의 꼴로 잡을 수 있다.
:::

:::english
Let $D$ be an integral domain. $M_{m \times n}(D)$, the entries $a_{p,q}$, the zero matrix $O$, and the identity matrix $I_m$ are as in the entry on matrices over a ring; the product of matrices is as in the entry on products and transposes of matrices over a ring; elementary matrices, products of elementary matrices, $U_k(u)$, and the form shifted by one place $\begin{pmatrix} c & O \\ O & M \end{pmatrix}$ are as in the entry on elementary matrices over a ring; and equivalence is as in the entry on equivalent matrices. Divisibility $a \mid b$ is that of (6) of the entry on polynomial rings, and units and $D^{\times}$ are as in the entry on units and fields. Below, $m$ and $n$ are natural numbers.

**Smith normal form.** $S \in M_{m \times n}(D)$ is in **Smith normal form** exactly when there are an integer $r$ and elements $d_1, \dots, d_r$ of $D$ such that the following hold.

- $0 \le r$, $r \le m$, $r \le n$, and $d_1, \dots, d_r$ are all nonzero.
- $d_i \mid d_{i+1}$ for all $i$ with $1 \le i < r$.
- If $1 \le i \le r$, the $(i, i)$ entry of $S$ is $d_i$, and all other entries of $S$ are $0$.

Then $r$ is the number of $i$ whose $(i, i)$ entry is nonzero and $d_i$ is the $(i, i)$ entry of $S$, so $r$ and $d_1, \dots, d_r$ are determined by $S$. We call $d_1, \dots, d_r$ the **nonzero diagonal entries** of $S$. For $A \in M_{m \times n}(D)$, $S$ is a **Smith normal form of $A$** exactly when $S$ is in Smith normal form and is equivalent to $A$.

The following hold.

1. (Existence) If $D$ is a Euclidean domain and $A \in M_{m \times n}(D)$, then there are an $m \times m$ product of elementary matrices $P$ and an $n \times n$ product of elementary matrices $Q$ such that $PAQ$ is in Smith normal form. In particular, $A$ has a Smith normal form.
2. (First row and first column) If $D$ is a Euclidean domain, $A \in M_{m \times n}(D)$, and $A \ne O$, then there are products of elementary matrices $P \in M_{m \times m}(D)$ and $Q \in M_{n \times n}(D)$ such that $B = PAQ$ satisfies the following: $b_{1,1} \ne 0$, $b_{1,1}$ divides every entry of $B$, $b_{1,q} = 0$ for $2 \le q \le n$, and $b_{p,1} = 0$ for $2 \le p \le m$.
3. (An element dividing all entries) If $R$ is a commutative ring with identity and $d \in R$ divides every entry of $A \in M_{m \times n}(R)$, then for natural numbers $s$, $t$ and $X \in M_{s \times m}(R)$, $Y \in M_{n \times t}(R)$, $d$ divides every entry of $XAY$.
4. (Unit multiples) Let $S$ be a Smith normal form of $A$, let $d_1, \dots, d_r$ be its nonzero diagonal entries, and let $u_1, \dots, u_r \in D^{\times}$. Then the matrix $S'$ whose $(i, i)$ entry is $u_i d_i$ for $1 \le i \le r$ and whose other entries are all $0$ is also a Smith normal form of $A$, and there is a product of elementary matrices $E$ with $S' = ES$.
5. (Integers and polynomials) If $A \in M_{m \times n}(\mathbb{Z})$, then $A$ has a Smith normal form whose nonzero diagonal entries are all positive. If $F$ is a field and $A \in M_{m \times n}(F[X])$, then $A$ has a Smith normal form whose nonzero diagonal entries are all monic polynomials. In both cases it can be taken of the form in (1), that is, $PAQ$ with products of elementary matrices $P$, $Q$.
6. (The zero matrix and fields) If $S$ is a Smith normal form of $A$, then $r = 0$ exactly when $A = O$. If $D$ is a field $F$, then $A$ has a Smith normal form whose nonzero diagonal entries are all $1$, and it can be taken of the form in (1).
:::

## 직관

행렬에 왼쪽과 오른쪽에서 기본 연산을 마음대로 할 수 있다면 어디까지 단순하게 만들 수 있을까요? 체 위라면 영이 아닌 성분을 하나 골라 그것으로 나누어 같은 행과 열을 모두 지우고, 이것을 되풀이해 $(i, i)$ 성분이 $1$이나 $0$이고 나머지 성분이 모두 $0$인 행렬을 얻습니다. 정수 위에서는 나눌 수 없으므로 $1$을 만들 수 없을 수도 있습니다. 그 대신 나머지가 있는 나눗셈은 있습니다. 왼쪽 위 성분으로 같은 열의 성분을 나누고 몫만큼 빼면 나머지만 남는데, 나머지가 $0$이 아니면 그 유클리드 함수의 값은 왼쪽 위 성분의 값보다 작습니다. 그러면 그 나머지를 새 왼쪽 위 성분으로 삼아 다시 시작합니다. 유클리드 호제법을 행렬의 행과 열에서 하는 셈입니다.

이 되풀이가 끝나는 까닭을 "작아지는 과정"으로 말하는 대신, 증명은 처음부터 끝을 잡습니다. 기본 연산으로 얻을 수 있는 모든 행렬의 영이 아닌 모든 성분의 유클리드 함수 값 가운데 가장 작은 값 $k$를 정렬 원리로 잡고, 그 값을 갖는 성분을 왼쪽 위로 옮깁니다. 그 성분이 같은 행이나 열의 어떤 성분을 나누지 않으면 나눗셈의 나머지가 $k$보다 작은 값을 갖게 되어 $k$가 가장 작다는 데 어긋납니다. 나머지 성분 전체를 나누는 것도 같은 방식으로 보입니다((2)).

그러면 첫째 행과 첫째 열이 비고, 남은 $(m - 1) \times (n - 1)$ 행렬에 같은 일을 합니다. 남은 행렬의 성분은 모두 $b_{1,1}$의 배수였고 기본 연산은 성분들의 일차결합만 만드므로((3)) 다음 대각성분도 $b_{1,1}$의 배수입니다. 그래서 대각성분이 차례로 나누어집니다.

$A = O$이면 $r = 0$이고 스미스 표준형은 $O$ 자신입니다. 대각성분이 모두 $1$이 아닐 수 있는 것은 정수 위의 $\begin{pmatrix} 2 \end{pmatrix}$를 보면 알 수 있습니다. $\begin{pmatrix} 2 \end{pmatrix}$와 동치인 $1 \times 1$ 행렬은 $\begin{pmatrix} 2 \end{pmatrix}$와 $\begin{pmatrix} -2 \end{pmatrix}$뿐입니다.

## 증명

:::idea
기본 연산으로 얻을 수 있는 행렬 전체에서 영이 아닌 성분의 유클리드 함수 값이 가장 작은 것을 정렬 원리로 잡아 왼쪽 위로 옮기면, 나머지가 있는 나눗셈으로 그 성분이 모든 성분을 나눈다는 것이 나온다. 첫째 행과 열을 지우고 남은 작은 행렬에 귀납 가정을 쓴다.
:::

:::hint
$R_{p,1}(-t)$를 왼쪽에 곱하면 $(p, 1)$ 성분이 $b_{p,1} - t\,b_{1,1}$이 된다. 이것이 나머지이다.
:::

:::hint
$b_{1,1}$이 $(p, q)$ 성분($p, q \ge 2$)을 나누지 않으면, 첫째 행에 $p$번째 행을 더해 그 성분을 첫째 행으로 가져온다.
:::

:::proof
기본행렬의 곱의 성질은 [[elementary-matrix-over-a-ring|환 위의 기본행렬과 기본 행·열 연산]]의 번호로, 행렬의 곱의 결합법칙, 단위행렬, 영행렬은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3), (4)로 적는다. 그 항목의 (9)의 (i), (ii)에 의해 $I_m$, 기본행렬은 기본행렬의 곱이고 두 기본행렬의 곱의 곱도 기본행렬의 곱이다. 이 사실을 아래에서 번호 없이 쓴다.

**(3)의 증명.** 각 $(l, q)$에서 $a_{l,q} = d\,c_{l,q}$인 $c_{l,q} \in R$가 있다. 행렬의 곱의 정의, [[finite-sums-in-a-ring|환의 유한 합]]의 (9)와 $R$의 가환성에 의해
$$\begin{aligned} (AY)_{l,q} &= \sum_{k=1}^{n} d\,c_{l,k}\,y_{k,q} \\ &= d \sum_{k=1}^{n} c_{l,k}\,y_{k,q} \end{aligned}$$
이므로 $d$는 $AY$의 모든 성분을 나눈다. 같은 계산을 $X(AY)$에 하면 $(XAY)_{p,q} = \sum_{l=1}^{m} x_{p,l}(AY)_{l,q}$의 각 항이 $d$의 배수이므로 $d$가 이 성분을 나눈다.

**(2)의 증명.** $\nu$를 $D$의 유클리드 함수라 하자. $m \times m$ 기본행렬의 곱 $P$와 $n \times n$ 기본행렬의 곱 $Q$로 $PAQ$ 꼴인 행렬 전체의 집합을 $\mathcal{S}$라 하고, $B \in \mathcal{S}$의 영이 아닌 성분 $b_{p,q}$에서의 값 $\nu(b_{p,q})$ 전체의 집합을 $N$이라 하자. $A = I_mAI_n \in \mathcal{S}$이고 $A \ne O$이므로 $N$은 공집합이 아니고, $N$의 원소는 $0$ 이상인 정수이므로 [[well-ordering-principle|정렬 원리]]의 (3)에 의해 $N$의 최소 원소 $k$가 있다. $\mathcal{S}$는 다음을 만족한다. $C \in \mathcal{S}$이고 $G$가 기본행렬이면 $GC \in \mathcal{S}$이고 $CG \in \mathcal{S}$이다. $C = PAQ$이면 $GC = (GP)AQ$, $CG = PA(QG)$이기 때문이다.

(가) *$C \in \mathcal{S}$이고 $c_{1,1} \ne 0$, $\nu(c_{1,1}) = k$이면 $c_{1,1}$은 $C$의 첫째 열과 첫째 행의 모든 성분을 나눈다.* $c_{1,1} \mid c_{1,1}$이다. $2 \le p \le m$이면 [[euclidean-domain|유클리드 정역]]의 조건 (ii)에 의해 $c_{p,1} = c_{1,1}t + s$이고 "$s = 0$이거나 $\nu(s) < k$"인 $t, s \in D$가 있다. 환 위의 기본행렬과 기본 행·열 연산의 (1)에 의해 $R_{p,1}(-t)C \in \mathcal{S}$의 $(p, 1)$ 성분은 $c_{p,1} - t\,c_{1,1} = s$이다. $s \ne 0$이면 $\nu(s) \in N$이고 $\nu(s) < k$이므로 $k$가 최소 원소라는 데 어긋난다. 따라서 $s = 0$이고 $c_{1,1} \mid c_{p,1}$이다. $2 \le q \le n$이면 같은 방식으로 $c_{1,q} = c_{1,1}t + s$로 나누고, 그 항목의 (3)에 의해 $CR_{1,q}(-t) \in \mathcal{S}$의 $(1, q)$ 성분이 $c_{1,q} - t\,c_{1,1} = s$이므로 $s = 0$이다.

(나) *왼쪽 위로 옮기기.* $k \in N$이므로 $\nu(b_{p,q}) = k$이고 $b_{p,q} \ne 0$인 $B \in \mathcal{S}$와 $(p, q)$가 있다. $p = 1$이면 $P' = I_m$, 아니면 $P' = P_{1,p}$로 두고, $q = 1$이면 $Q' = I_n$, 아니면 $Q' = P_{1,q}$로 두자. $B' = P'BQ' \in \mathcal{S}$이고, 그 항목의 (1)과 (3)에 의해 $P'B$의 첫째 행은 $B$의 $p$번째 행이고 $B'$의 첫째 열은 $P'B$의 $q$번째 열이므로 $b'_{1,1} = b_{p,q}$이다.

(다) *첫째 열과 첫째 행 지우기.* (가)에 의해 $2 \le p \le m$이면 $b'_{p,1} = b'_{1,1}t_p$인 $t_p$가, $2 \le q \le n$이면 $b'_{1,q} = b'_{1,1}s_q$인 $s_q$가 있다. $l \in \{1, \dots, m\}$에 대한 [[mathematical-induction|수학적 귀납법]]으로 다음 명제를 보인다. *첫째 행이 $B'$의 첫째 행과 같고, $2 \le p \le l$이면 $(p, 1)$ 성분이 $0$이며, $l < p$이면 $(p, 1)$ 성분이 $b'_{p,1}$인 $C \in \mathcal{S}$가 있다.* $l = 1$이면 $C = B'$이다. $l < m$이고 $l$에서 $C$가 있으면, $R_{l+1,1}(-t_{l+1})C \in \mathcal{S}$는 그 항목의 (1)에 의해 $l + 1$번째 행만 바뀌고 그 첫째 성분이 $b'_{l+1,1} - t_{l+1}b'_{1,1} = 0$이므로 $l + 1$에서의 명제를 만족한다. $l = m$인 $C$에서 같은 귀납을 열에 대해 한다. $CR_{1,q}(-s_q)$는 그 항목의 (3)에 의해 $q$번째 열만 바뀌고, 그 $(1, q)$ 성분은 $b'_{1,q} - s_qb'_{1,1} = 0$이며, $p \ge 2$이면 $(p, q)$ 성분은 $c_{p,q} - s_qc_{p,1} = c_{p,q}$이다. 그래서 첫째 열은 바뀌지 않는다. 이렇게 하여 $b''_{1,1} = b'_{1,1}$이고 첫째 행과 첫째 열의 나머지 성분이 모두 $0$인 $B'' \in \mathcal{S}$를 얻는다.

(라) *$b''_{1,1}$은 $B''$의 모든 성분을 나눈다.* 첫째 행과 첫째 열의 성분은 $b''_{1,1}$이거나 $0$이다. $p, q \ge 2$이고 $b''_{1,1} \nmid b''_{p,q}$라 하자. $C = R_{1,p}(1)B'' \in \mathcal{S}$는 첫째 행에 $p$번째 행을 더한 행렬이므로 $c_{1,1} = b''_{1,1} + b''_{p,1} = b''_{1,1}$이고 $c_{1,q} = 0 + b''_{p,q}$이다. $\nu(c_{1,1}) = k$이므로 (가)에 의해 $b''_{1,1} \mid b''_{p,q}$인데, 이것은 가정에 어긋난다.

$B'' \in \mathcal{S}$이므로 $B'' = PAQ$인 기본행렬의 곱 $P$, $Q$가 있고, $b''_{1,1} = b_{p,q} \ne 0$이다. 이것이 (2)이다.

**(1)의 증명.** $m$에 대한 수학적 귀납법으로 "모든 자연수 $n$과 모든 $A \in M_{m \times n}(D)$에 대하여 (1)의 $P$, $Q$가 있다"를 보인다. 어느 $m$에서든 $A = O$이면 $P = I_m$, $Q = I_n$으로 두면 $PAQ = O$이고, $O$는 $r = 0$인 스미스 표준형이다. $A \ne O$이면 (2)의 $P$, $Q$, $B = PAQ$를 잡는다.

$m = 1$이거나 $n = 1$이면 $B$의 성분 가운데 $(1, 1)$이 아닌 것은 모두 첫째 행이나 첫째 열에 있으므로 $0$이다. 그래서 $B$는 $r = 1$, $d_1 = b_{1,1}$인 스미스 표준형이다. 특히 $m = 1$에서 명제가 성립한다.

$m \ge 2$이고 $m - 1$에서 명제가 성립한다고 하자. $n = 1$이면 위에서 끝났으므로 $n \ge 2$라 하자. 환 위의 기본행렬과 기본 행·열 연산의 (10)의 (iv)에 의해 $B = \begin{pmatrix} b & O \\ O & M \end{pmatrix}$이다. 여기서 $b = b_{1,1}$이고 $M$의 성분은 $B$의 성분이므로 $b$는 $M$의 모든 성분을 나눈다. 귀납 가정에 의해 $(m - 1) \times (m - 1)$ 기본행렬의 곱 $P_1$과 $(n - 1) \times (n - 1)$ 기본행렬의 곱 $Q_1$이 있어 $S_1 = P_1MQ_1$이 스미스 표준형이다. 그 정수를 $r_1$, 영이 아닌 대각성분을 $e_1, \dots, e_{r_1}$이라 하자. 그 항목의 (10)의 (i)을 두 번 쓰면
$$\begin{pmatrix} 1 & O \\ O & P_1 \end{pmatrix} B \begin{pmatrix} 1 & O \\ O & Q_1 \end{pmatrix} = \begin{pmatrix} b & O \\ O & S_1 \end{pmatrix}$$
이고, 그 항목의 (10)의 (iii)에 의해 왼쪽의 두 바깥 인수는 기본행렬의 곱이다. 따라서 $P' = \begin{pmatrix} 1 & O \\ O & P_1 \end{pmatrix}P$와 $Q' = Q\begin{pmatrix} 1 & O \\ O & Q_1 \end{pmatrix}$는 기본행렬의 곱이고, 결합법칙에 의해 $P'AQ' = \begin{pmatrix} b & O \\ O & S_1 \end{pmatrix}$이다. 이 행렬을 $S$라 하자. $r = r_1 + 1$, $d_1 = b$, $1 \le i \le r_1$이면 $d_{i+1} = e_i$로 두면, $S$의 $(1, 1)$ 성분은 $d_1$, $(i + 1, i + 1)$ 성분은 $d_{i+1}$이고 다른 성분은 $0$이다. $r_1 \le m - 1$, $r_1 \le n - 1$이므로 $r \le m$, $r \le n$이다. $d_i$는 모두 $0$이 아니고, $2 \le i < r$이면 $d_i = e_{i-1} \mid e_i = d_{i+1}$이다. $r \ge 2$이면, (3)에 의해 $b$는 $S_1 = P_1MQ_1$의 모든 성분을 나누므로 $d_1 = b \mid e_1 = d_2$이다. 따라서 $S$는 스미스 표준형이다.

마지막 문장: [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (2)에 의해 $P \in GL_m(D)$, $Q \in GL_n(D)$이므로 $PAQ$는 $A$와 동치이다.

**(4)의 증명.** $E$를 $U_1(u_1)U_2(u_2)\cdots U_r(u_r)$로 정한다. 곧 $r = 0$이면 $E = I_m$이고, 길이 $r + 1$인 사슬 $F_1 = I_m$, $1 \le i \le r$이면 $F_{i+1} = U_{r+1-i}(u_{r+1-i})F_i$의 끝 $F_{r+1}$이다. 환 위의 기본행렬과 기본 행·열 연산의 (1)에 의해 $U_i(u_i)$를 왼쪽에 곱하면 $i$번째 행에 $u_i$가 곱해지고 다른 행은 그대로이므로, $ES$는 $1 \le i \le r$에서 $i$번째 행에 $u_i$를 곱한 행렬, 곧 $S'$이다. $u_id_i \ne 0$이다([[integral-domain|정역]]이고 가역원은 $0$이 아니다). $d_{i+1} = d_ic$이면 $u_{i+1}d_{i+1} = (u_id_i)(u_i^{-1}u_{i+1}c)$이므로 $u_id_i \mid u_{i+1}d_{i+1}$이다. 따라서 $S'$은 스미스 표준형이고, [[equivalent-matrices|동치인 행렬]]의 (3)에 의해 $S$와 동치이며, 그 항목의 (1)에 의해 $A$와 동치이다.

**(5)의 증명.** (1)의 $P$, $Q$와 $S = PAQ$를 잡는다. $D = \mathbb{Z}$이면 [[field|가역원과 체]]의 (2)의 (i)에 의해 $-1 \in \mathbb{Z}^{\times}$이고, $d_i < 0$이면 $u_i = -1$, $d_i > 0$이면 $u_i = 1$로 두면 $u_id_i > 0$이다. $D = F[X]$이면 [[principal-ideal-domain|주 아이디얼 정역]]의 (3)에 의해 $d_i$와 연관원인 모닉 다항식 $g_i$가 있고, [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2)와 연관원의 정의에 의해 $g_i = u_id_i$인 $u_i \in F[X]^{\times}$가 있다. 두 경우 모두 (4)의 $E$에 대하여 $S' = (EP)AQ$이고 $EP$는 기본행렬의 곱이다.

**(6)의 증명.** $S$와 $A$가 동치이므로 동치인 행렬의 (2)에 의해 $A = O$인 것은 정확히 $S = O$일 때이고, $S = O$인 것은 정확히 $r = 0$일 때이다. $D$가 체 $F$이면 [[euclidean-domain|유클리드 정역]]의 (4)에 의해 $F$는 유클리드 정역이므로 (1)의 $S = PAQ$가 있고, $d_i \ne 0$은 가역원이므로 (4)를 $u_i = d_i^{-1}$로 쓰면 $u_id_i = 1$이다. 대각성분이 모두 $1$인 열은 $1 \mid 1$을 만족한다.
:::

## 예시와 반례

:::example[성분이 둘인 정수 행]
$\mathbb{Z}$ 위의 $1 \times 2$ 행렬 $A = \begin{pmatrix} 6 & 4 \end{pmatrix}$에 (2)의 증명을 따라 해 본다. 성분의 $\nu$ 값은 $36$과 $16$이므로 $4$를 왼쪽으로 옮긴다. $AP_{1,2} = \begin{pmatrix} 4 & 6 \end{pmatrix}$이다. $6 = 4 \cdot 1 + 2$이므로 오른쪽으로 $R_{1,2}(-1)$을 곱하면 둘째 열에서 첫째 열을 빼어 $\begin{pmatrix} 4 & 2 \end{pmatrix}$가 된다. 나머지 $2$의 $\nu$ 값 $4$가 $16$보다 작으므로 $4$를 고른 것은 가장 작은 값이 아니었다. 다시 $2$를 왼쪽으로 옮겨 $\begin{pmatrix} 2 & 4 \end{pmatrix}$를 얻고, $4 = 2 \cdot 2$이므로 $R_{1,2}(-2)$를 오른쪽으로 곱하면 $\begin{pmatrix} 2 & 0 \end{pmatrix}$이다. 이것은 $r = 1$, $d_1 = 2$인 스미스 표준형이다. 실제 계산에서는 가장 작은 값을 미리 알 수 없으므로 이렇게 나머지가 생길 때마다 왼쪽 위 성분을 바꿔 나가고, 증명은 이 과정이 어디선가 멈춘다는 것을 가장 작은 값으로 보장한다.
:::

:::example[체 위의 행렬]
$\mathbb{R}$ 위의 $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$에서 $R_{2,1}(-2)A = \begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix}$이고, 여기에 오른쪽으로 $R_{1,2}(-2)$를 곱하면 둘째 열에서 첫째 열의 $2$배를 빼어 $\operatorname{diag}(1, 0)$이 된다. (6)과 맞게 영이 아닌 대각성분은 $1$ 하나이다.
:::

:::counterexample[대각행렬이어도 스미스 표준형이 아닐 수 있다]
$\mathbb{Z}$ 위의 $\operatorname{diag}(2, 3)$은 대각행렬이지만 스미스 표준형이 아니다. 영이 아닌 대각성분이 $2$, $3$이고 $2 \nmid 3$이기 때문이다. 그러나 기본 연산으로 스미스 표준형에 이를 수 있다. 첫째 행에 둘째 행을 더하면 $\begin{pmatrix} 2 & 3 \\ 0 & 3 \end{pmatrix}$, 둘째 열에서 첫째 열을 빼면 $\begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}$, 두 열을 맞바꾸면 $\begin{pmatrix} 1 & 2 \\ 3 & 0 \end{pmatrix}$, 둘째 행에서 첫째 행의 $3$배를 빼면 $\begin{pmatrix} 1 & 2 \\ 0 & -6 \end{pmatrix}$, 둘째 열에서 첫째 열의 $2$배를 빼면 $\operatorname{diag}(1, -6)$이다. 차례로 $R_{1,2}(1)$, $R_{1,2}(-1)$, $P_{1,2}$, $R_{2,1}(-3)$, $R_{1,2}(-2)$를 왼쪽, 오른쪽, 오른쪽, 왼쪽, 오른쪽에 곱한 것이다. 마지막으로 $U_2(-1)$을 왼쪽에 곱하면 영이 아닌 대각성분이 $1$, $6$인 스미스 표준형을 얻는다. 대각행렬 $\operatorname{diag}(2, 3)$과 스미스 표준형 $\operatorname{diag}(1, 6)$은 동치이다.
:::

## 확인 질문

:::check[스미스 표준형의 대각성분 사이의 나누어떨어짐은 왜 0을 따로 다루지 않아도 되는가?]
정의에서 $d_1, \dots, d_r$는 모두 $0$이 아니고, $r$보다 뒤의 대각성분은 모두 $0$입니다. 그래서 $0$이 아닌 성분끼리만 $d_i \mid d_{i+1}$을 요구합니다. $0$이 아닌 $d$에 대하여 $d \mid 0$이고 $0 \nmid d$이므로, 대각성분 전체를 차례로 나누어지는 열로 보면 $0$은 늘 끝에 모입니다.
:::

:::check[1 × 1 행렬 (a)의 스미스 표준형은 무엇인가?]
$a = 0$이면 $\begin{pmatrix} 0 \end{pmatrix}$이고 $r = 0$입니다. $a \ne 0$이면 $1 \times 1$ 행렬은 모두 대각행렬이고 영이 아닌 성분 하나에는 나누어떨어짐 조건이 없으므로 $\begin{pmatrix} a \end{pmatrix}$ 자신이 스미스 표준형입니다. [[equivalent-matrices|동치인 행렬]]의 (7)에 의해 $\begin{pmatrix} a \end{pmatrix}$의 스미스 표준형은 $a$의 연관원 $b$에 대한 $\begin{pmatrix} b \end{pmatrix}$ 꼴입니다.
:::
