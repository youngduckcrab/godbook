---
title: 기약 비음행렬과 원시 비음행렬
title_en: Irreducible and Primitive Nonnegative Matrices
aliases: [비음행렬, 기약 비음행렬, 원시 비음행렬, nonnegative matrix, irreducible nonnegative matrix, primitive nonnegative matrix, irreducible matrix, primitive matrix]
kind: definition
field: linear-algebra
msc: ["15B48", "05C50"]
level: undergrad
summary: 성분이 모두 0 이상인 정사각행렬에서, 자리마다 그 자리를 양수로 만드는 거듭제곱이 있으면 기약 비음행렬이라 하고, 거듭제곱 하나가 모든 자리를 한꺼번에 양수로 만들면 원시 비음행렬이라 한다. 두 성질은 어느 성분이 양수인지에만 달려 있다. 모든 번호를 지나는 닫힌 경로가 있으면 기약이고, 거기에 양수인 대각성분이 하나 있으면 원시이다.
requires: [matrix, matrix-vector-product, transpose, power-of-linear-map, stochastic-matrix, componentwise-order-on-rn, matrix-power-as-path-sum, ergodic-and-regular-chains, order-properties-of-reals, linearity-and-order-of-finite-sums, mathematical-induction, standard-inner-product, well-ordering-principle, pigeonhole-principle, matrix-product-over-a-ring, accessible-states]
sources:
  - ref: li-schneider-perron-frobenius
    loc: "2절 Perron-Frobenius Theory and the Fundamental Theorem of Population Demography 의 첫 부분, p.3 (기약의 정의); Corollary 2.2 뒤의 문단, p.4 (원시의 정의와 거듭제곱으로 쓴 동치 조건); 5절의 2 × 2 행렬과 마지막 예, p.11"
    checked: original
    note: "출처의 기약의 정의(p.3)는 'it is not the 1 × 1 zero matrix and it is not permutationally similar to a matrix of the form' 뒤에 왼쪽 아래 블록이 0 인 블록 위삼각 꼴을 적은 것이다. 이 항목은 거듭제곱의 성분으로 정의하고, 출처의 조건과 이어 주는 것이 (7)이다((7)의 집합 S 의 번호를 뒤로, 나머지 번호를 앞으로 모으면 출처의 꼴이 된다). 1 × 1 영행렬을 기약으로 치지 않는 것은 출처와 같다. 출처의 원시의 정의(p.4)는 'there is only one eigenvalue of P that attains the modulus ρ(P)' 이고, 바로 뒤에서 P^k 이 양인 k 가 있다는 것과 동치라고 다른 책을 인용해 적는다. 이 항목은 뒤의 조건을 정의로 삼았다. 0 이 아닌 성분의 자리에만 달려 있다는 (4)의 (iii)도 같은 문단에 있다. 5절의 마지막 예(p.11)는 기약이지만 원시가 아닌 5 × 5 행렬이다. 같은 쪽의 기약이 아닌 2 × 2 행렬은 반례 '돌아오는 길이 없는 위삼각행렬' 의 B 의 전치행렬이다."
  - ref: baez-biamonte-stochastic-mechanics
    loc: "16.5절 From matrices to graphs, pp.160–161 (그래프 G_T, Definition 31, Definition 32); 16.6절의 2 × 2 행렬, p.161; 16.9절 Problem 25, p.165 와 그 답, pp.167–168"
    checked: original
    note: "출처의 Definition 32(p.161)는 T_ij 가 0 이 아닐 때 i 에서 j 로 변을 그은 방향 그래프가 'strongly connected' 일 때 T 를 기약이라 한다. 이것이 이 항목의 정의와 같다는 것이 출처의 Problem 25 이고, 답은 거듭제곱의 성분이 양수인 것과 길이가 그 지수인 길이 있는 것이 같다는 계산이다(이 항목은 그 계산을 행렬의 거듭제곱과 경로의 합 항목에서 인용한다). 반례 '두 번호를 맞바꾸는 행렬' 의 행렬은 16.6절(p.161)이 기약이지만 −1 도 고윳값인 예로 든 행렬과 같다."
  - ref: bratus-replicator-systems
    loc: "1.5절 본문의 Theorem 1.5.1 앞 문단, p.24 (양, 비음, 기약, 원시의 정의와 포함관계)"
    checked: original
    note: "출처는 기약을 a_ij > 0 인 곳마다 변을 그은 방향 그래프가 strongly connected 인 것으로, 원시를 A^k 이 양인 정수 k 가 있는 것으로 정의하고, 'Every positive matrix is primitive, every primitive matrix is irreducible, and every irreducible matrix is non-negative; the converses do not hold' 라고 증명 없이 적는다. 이 항목의 (6)의 (i)의 앞 문장이 그 가운데 하나이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장 다섯과 출처의 위치·대응 네 곳을 고쳤다. 지휘자가 진술·증명과 반례를 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
행렬과 단위행렬 $I_n$, 영행렬 $O$는 [[matrix|행렬]]의 것이고, $Ax$는 [[matrix-vector-product|행렬과 벡터의 곱]], $A^T$는 [[transpose|전치행렬]], 거듭제곱 $A^k$($k$는 $0$ 이상인 정수, $A^0 = I_n$)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다. 행렬의 $A \le B$, $A \ge O$, $A > O$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 성분별 순서이고, $\mathbb{R}^n$의 $x \le y$, $x < y$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]이다. 곧 $A > O$와 $x > 0$은 모든 성분이 양수라는 뜻이다. $m$단계 경로와 $\Omega_m(i, j)$는 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 것이다.

$n$이 자연수이고 $A$가 $n \times n$ 실행렬이라 하자.

**비음행렬.** $A \ge O$일 때, 곧 모든 성분이 $0$ 이상일 때 $A$를 **비음행렬**(nonnegative matrix)이라 한다.

**기약 비음행렬.** 비음행렬 $A$가 **기약 비음행렬**(irreducible nonnegative matrix)인 것은 정확히 모든 $i, j \in \{1, \dots, n\}$에 대하여 $(A^k)_{i,j} > 0$인 정수 $k \ge 1$이 있을 때이다. $k$는 $i$, $j$에 따라 달라도 된다.

**원시 비음행렬.** 비음행렬 $A$가 **원시 비음행렬**(primitive nonnegative matrix)인 것은 정확히 $A^k > O$인 정수 $k \ge 1$이 있을 때이다.

다음이 성립한다. $A$, $B$는 $n \times n$ 비음행렬이고 $x, y \in \mathbb{R}^n$이다.

1. ($n = 1$) $1 \times 1$ 비음행렬 $\begin{pmatrix} a \end{pmatrix}$가 기약인 것은 정확히 $a > 0$일 때이고, 원시인 것도 정확히 $a > 0$일 때이다. 특히 $\begin{pmatrix} 0 \end{pmatrix}$은 기약 비음행렬이 아니다.
2. (부등식의 계산) $A$가 기약이 아니어도 된다.
   - (i) $B \le A$이면 $0$ 이상인 모든 정수 $k$에서 $O \le B^k \le A^k$이다.
   - (ii) $M$이 $M > O$인 $n \times n$ 행렬이고 $x \ge 0$, $x \ne 0$이면 $Mx > 0$이다. 따라서 $x \le y$이고 $x \ne y$이면 $Mx < My$이다.
3. (지수의 크기)
   - (i) $m$이 $0$ 이상인 정수일 때, $\bigl((I_n + A)^m\bigr)_{i,j} > 0$인 것은 정확히 $(A^k)_{i,j} > 0$이고 $0 \le k \le m$인 정수 $k$가 있을 때이다.
   - (ii) $i \ne j$이고 $(A^k)_{i,j} > 0$인 정수 $k \ge 1$이 있으면, 그런 $k$를 $1 \le k \le n - 1$이 되게 잡을 수 있다.
   - (iii) $A$가 기약이면 $(I_n + A)^{n-1} > O$이다. $n \ge 2$이면 거꾸로 $(I_n + A)^{n-1} > O$일 때 $A$는 기약이다.
4. (기약성에서 바로 나오는 것) $A$가 기약이라 하자.
   - (i) $A$의 모든 행과 모든 열에 양수인 성분이 있다. 따라서 $x > 0$이면 $Ax > 0$이고, $x \ge 0$, $x \ne 0$이면 $Ax \ge 0$, $Ax \ne 0$이다.
   - (ii) $A^T$도 기약이다. $A$가 원시이면 $A^T$도 원시이다.
   - (iii) $a_{i,j} > 0$인 모든 $i$, $j$에서 $b_{i,j} > 0$이면 $B$도 기약이다. $A$가 원시이면 $B$도 원시이다. 특히 $A \le B$일 때와 $B = cA$($c > 0$)일 때가 그렇다.
5. (모든 번호를 지나는 닫힌 경로) 정수 $m \ge 1$과 $m$단계 경로 $\omega$가 있어 $\omega(0) = \omega(m)$이고, $\omega$가 $1, \dots, n$을 모두 값으로 가지며, $1 \le t \le m$인 모든 $t$에서 $a_{\omega(t-1), \omega(t)} > 0$이면 $A$는 기약이다. 특히 $1 \le k \le n - 1$인 모든 $k$에서 $a_{k+1,k} > 0$이고 $a_{1,n} > 0$이면 $A$는 기약이다.
6. (원시 비음행렬)
   - (i) $A$가 원시이면 $A$는 기약이다. $k \ge 1$이고 $A^k > O$이면 $k$ 이상인 모든 정수 $m$에서 $A^m > O$이다.
   - (ii) $A$가 기약이고 대각성분 가운데 적어도 하나가 양수이면 $A$는 원시이다. 이때 $k \ge 1$이고 $k \ge 2(n - 1)$인 모든 정수 $k$에서 $A^k > O$이다.
7. (나눌 수 없다는 뜻) $n \ge 2$라 하자. $A$가 기약인 것은 정확히 다음과 같은 집합 $S$가 없을 때이다: $S \subseteq \{1, \dots, n\}$이고 $S \ne \emptyset$, $S \ne \{1, \dots, n\}$이며, $i \in S$이고 $j \notin S$인 모든 $i$, $j$에서 $a_{i,j} = 0$이다.
8. (전이행렬) $P$가 전이행렬이면, $P$가 기약 비음행렬인 것은 정확히 [[ergodic-and-regular-chains|에르고딕 연쇄]]일 때이고, 원시 비음행렬인 것은 정확히 정칙 연쇄일 때이다.
:::

:::english
Matrices, the identity matrix $I_n$ and the zero matrix $O$ are as in the item on matrices; $Ax$ is the matrix–vector product, $A^T$ the transpose, and $A^k$ (for an integer $k \ge 0$, with $A^0 = I_n$) the matrix power. For matrices, $A \le B$, $A \ge O$ and $A > O$ refer to the entrywise order, and for vectors in $\mathbb{R}^n$, $x \le y$ and $x < y$ refer to the componentwise order. Thus $A > O$ and $x > 0$ mean that all entries are positive. An $m$-step path and the set $\Omega_m(i, j)$ are as in the item on matrix powers as path sums.

Let $n$ be a natural number and let $A$ be a real $n \times n$ matrix.

**Nonnegative matrix.** $A$ is called **nonnegative** if $A \ge O$, that is, if all its entries are at least $0$.

**Irreducible nonnegative matrix.** A nonnegative matrix $A$ is **irreducible** if and only if for all $i, j \in \{1, \dots, n\}$ there is an integer $k \ge 1$ with $(A^k)_{i,j} > 0$. The exponent $k$ may depend on $i$ and $j$.

**Primitive nonnegative matrix.** A nonnegative matrix $A$ is **primitive** if and only if there is an integer $k \ge 1$ with $A^k > O$.

The following hold. Here $A$ and $B$ are nonnegative $n \times n$ matrices and $x, y \in \mathbb{R}^n$.

1. (The case $n = 1$) A nonnegative $1 \times 1$ matrix $\begin{pmatrix} a \end{pmatrix}$ is irreducible exactly when $a > 0$, and primitive exactly when $a > 0$. In particular $\begin{pmatrix} 0 \end{pmatrix}$ is not irreducible.
2. (Working with inequalities) Here $A$ need not be irreducible.
   - (i) If $B \le A$, then $O \le B^k \le A^k$ for every integer $k \ge 0$.
   - (ii) If $M$ is an $n \times n$ matrix with $M > O$ and $x \ge 0$, $x \ne 0$, then $Mx > 0$. Hence if $x \le y$ and $x \ne y$, then $Mx < My$.
3. (Size of the exponent)
   - (i) For an integer $m \ge 0$, we have $\bigl((I_n + A)^m\bigr)_{i,j} > 0$ if and only if there is an integer $k$ with $0 \le k \le m$ and $(A^k)_{i,j} > 0$.
   - (ii) If $i \ne j$ and $(A^k)_{i,j} > 0$ for some integer $k \ge 1$, then such a $k$ can be chosen with $1 \le k \le n - 1$.
   - (iii) If $A$ is irreducible, then $(I_n + A)^{n-1} > O$. If $n \ge 2$, then conversely $(I_n + A)^{n-1} > O$ implies that $A$ is irreducible.
4. (Immediate consequences) Let $A$ be irreducible.
   - (i) Every row and every column of $A$ has a positive entry. Hence $x > 0$ implies $Ax > 0$, and $x \ge 0$, $x \ne 0$ imply $Ax \ge 0$, $Ax \ne 0$.
   - (ii) $A^T$ is irreducible. If $A$ is primitive, so is $A^T$.
   - (iii) If $b_{i,j} > 0$ for all $i$, $j$ with $a_{i,j} > 0$, then $B$ is irreducible. If $A$ is primitive, so is $B$. In particular this applies when $A \le B$ and when $B = cA$ with $c > 0$.
5. (A closed path through all indices) Suppose there are an integer $m \ge 1$ and an $m$-step path $\omega$ such that $\omega(0) = \omega(m)$, every one of $1, \dots, n$ is a value of $\omega$, and $a_{\omega(t-1), \omega(t)} > 0$ for all $t$ with $1 \le t \le m$. Then $A$ is irreducible. In particular $A$ is irreducible if $a_{k+1,k} > 0$ for all $k$ with $1 \le k \le n - 1$ and $a_{1,n} > 0$.
6. (Primitive matrices)
   - (i) If $A$ is primitive, then $A$ is irreducible. If $k \ge 1$ and $A^k > O$, then $A^m > O$ for every integer $m \ge k$.
   - (ii) If $A$ is irreducible and at least one diagonal entry is positive, then $A$ is primitive. In this case $A^k > O$ for every integer $k$ with $k \ge 1$ and $k \ge 2(n - 1)$.
7. (What cannot be split) Let $n \ge 2$. Then $A$ is irreducible if and only if there is no set $S$ with the following properties: $S \subseteq \{1, \dots, n\}$, $S \ne \emptyset$, $S \ne \{1, \dots, n\}$, and $a_{i,j} = 0$ for all $i \in S$ and $j \notin S$.
8. (Transition matrices) If $P$ is a transition matrix, then $P$ is an irreducible nonnegative matrix exactly when it is an ergodic chain, and a primitive nonnegative matrix exactly when it is a regular chain.
:::

## 직관

번호 $1, \dots, n$을 정류장으로 보고, $a_{i,j} > 0$일 때마다 $i$에서 $j$로 가는 일방통행 버스가 있다고 해 봅시다. $(A^k)_{i,j} > 0$이라는 것은 버스를 정확히 $k$번 타고 $i$에서 $j$에 닿는 길이 있다는 뜻입니다. 기약 비음행렬은 어느 정류장에서든 모든 정류장에 갈 수 있는 노선도이고, 원시 비음행렬은 "누구나 $k$번만 타면 어디에든 있을 수 있다"는 공통의 $k$가 있는 노선도입니다.

두 조건의 차이는 박자에 있습니다. 정류장이 둘이고 서로 오가는 버스만 있으면 어디든 갈 수 있지만, 홀수 번 타면 늘 반대편, 짝수 번 타면 늘 제자리입니다. 제자리로 돌아오는 버스가 한 곳에라도 있으면 그곳에서 몇 번이든 시간을 보낼 수 있어 이 박자가 깨집니다((6)의 (ii)).

서로 다른 두 정류장을 잇는 가장 짧은 길은 같은 정류장을 두 번 지나지 않으므로 $n - 1$번 안에 끝납니다((3)의 (ii)). $I_n + A$는 모든 정류장에 "한 번 쉬기"를 더한 것이어서, 길이가 다른 길들을 거듭제곱 하나 $(I_n + A)^{n-1}$에 모아 줍니다. 모든 성분이 양수인 이 행렬이 기약 비음행렬을 다루는 도구가 됩니다. 성분이 $0$ 이상이고 영벡터가 아닌 벡터에 곱하면 $0$인 성분이 한꺼번에 사라지기 때문입니다((2)의 (ii)).

같은 조건은 다른 곳에서도 만났습니다. 전이행렬에서는 에르고딕 연쇄와 정칙 연쇄이고((8)), 열대 행렬에서는 [[tropical-eigenvalue|열대 고윳값과 최소 순환 평균]]의 강하게 연결된 행렬입니다. 여기서는 행의 합이 $1$이라는 조건을 두지 않습니다.

## 성질의 증명

:::idea
성분이 양수인지를 묻는 모든 질문을 경로로 바꾼다. $(A^k)_{i,j} > 0$인 것은 양수인 성분만 밟는 $k$단계 경로가 있다는 것과 같다. 가장 짧은 경로는 같은 번호를 두 번 지나지 않으므로 지수를 $n - 1$ 이하로 줄일 수 있고, 경로를 이어 붙이면 지수를 늘릴 수 있다.
:::

:::hint
$i \ne j$이고 $i$에서 $j$로 가는 가장 짧은 경로가 $n$단계 이상이라면, 지나는 번호는 몇 개일까요?
:::

:::hint
$a_{l,l} > 0$이면 $l$에서 원하는 만큼 머물 수 있습니다. $i$에서 $l$로, $l$에서 $j$로 가는 짧은 경로 사이에 머무는 시간을 끼워 넣어 보세요.
:::

:::proof
"경로 (4)"는 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)이고, "확률 (4)"는 [[stochastic-matrix|확률벡터와 전이행렬]]의 (4), "거듭제곱 (5)"는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5), "성분별 (k)"는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 번호이다. $A \ge O$이므로 확률 (4)의 (ii)에 의해 모든 $A^k$의 성분은 $0$ 이상이다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]로 계산한다. $0$ 이상인 수의 유한 합이 양수인 것은 정확히 양수인 항이 있을 때라는 것은 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (6)에서 나온다. 항이 모두 $0$이면 합은 $0$이기 때문이다.

다음 세 가지를 되풀이해 쓴다.

- (a) (경로 (4)의 (ii)) $(A^k)_{i,j} > 0$인 것은 정확히 $1 \le t \le k$인 모든 $t$에서 $a_{\omega(t-1), \omega(t)} > 0$인 $\omega \in \Omega_k(i, j)$가 있을 때이다. 이런 $\omega$를 이 증명에서 $A$의 양의 경로라 부른다.
- (b) (경로 (4)의 (iii)) $(A^k)_{i,l} > 0$이고 $(A^m)_{l,j} > 0$이면 $(A^{k+m})_{i,j} \ge (A^k)_{i,l}(A^m)_{l,j} > 0$이다.
- (c) $\omega$가 $A$의 양의 $k$단계 경로이고 $0 \le s \le t \le k$이면 $(A^{t-s})_{\omega(s), \omega(t)} > 0$이다. 시각 $p$에서의 값이 $\omega(s + p)$인 $(t - s)$단계 경로가 $A$의 양의 경로이므로 (a)에서 나온다.

**(1)의 증명.** $A = \begin{pmatrix} a \end{pmatrix}$이면 $A^k$의 하나뿐인 성분은 $a^k$이다. $a > 0$이면 $A^1 > O$이므로 $A$는 기약이고 원시이다. $a = 0$이면 모든 $k \ge 1$에서 $a^k = 0$이므로 기약도 원시도 아니다.

**(2)의 증명.** (i) $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 0$이면 두 거듭제곱이 모두 $I_n$이다. $O \le B^k \le A^k$이라 하자. 확률 (4)의 (ii)에 의해 $B^{k+1} \ge O$이다. 확률 (4)의 (i)에 의해 $B^kB \le A^kB$이고 $A^kB \le A^kA$이므로, 확률 (4)의 (iii)에 의해 $B^{k+1} \le A^{k+1}$이다.

(ii) $M$의 $i$번째 행을 $r_i$라 하면 [[standard-inner-product|ℝⁿ 의 표준내적]]의 (3)에 의해 $(Mx)_i = \langle r_i, x \rangle$이다. $r_i > 0$이고 $x \ge 0$, $x \ne 0$이므로 성분별 (5)의 (ii)에 의해 이 수는 양수이다. $x \le y$, $x \ne y$이면 $y - x \ge 0$, $y - x \ne 0$이므로 $My - Mx = M(y - x) > 0$이다.

**(3)의 증명.** (i) $m$에 대한 귀납법으로 보인다. $m = 0$이면 두 조건이 모두 $(I_n)_{i,j} > 0$이다. $m$에서 성립한다고 하고 $C = (I_n + A)^m$이라 하자. $I_n + A \ge O$이므로 $C \ge O$이다. $(I_n + A)^{m+1} = C(I_n + A) = C + CA$이므로
$$
\begin{aligned}
&\bigl((I_n + A)^{m+1}\bigr)_{i,j} \\
&\quad = C_{i,j} + \sum_{l=1}^{n} C_{i,l}\,a_{l,j}
\end{aligned}
$$
이고 모든 항이 $0$ 이상이다. 따라서 왼쪽이 양수인 것은 정확히 $C_{i,j} > 0$이거나, $C_{i,l} > 0$이고 $a_{l,j} > 0$인 $l$이 있을 때이다.

왼쪽이 양수라 하자. $C_{i,j} > 0$이면 귀납 가정에 의해 $0 \le k \le m$인 $k$에서 $(A^k)_{i,j} > 0$이다. $C_{i,l} > 0$이고 $a_{l,j} > 0$이면 귀납 가정에 의해 $0 \le k \le m$인 $k$에서 $(A^k)_{i,l} > 0$이고, (b)에 의해 $(A^{k+1})_{i,j} > 0$이다. 거꾸로 $0 \le k \le m + 1$이고 $(A^k)_{i,j} > 0$이라 하자. $k \le m$이면 귀납 가정에 의해 $C_{i,j} > 0$이다. $k = m + 1$이면 $(A^{m+1})_{i,j}$는 $(A^m)_{i,l}\,a_{l,j}$들의 합이므로 $(A^m)_{i,l} > 0$이고 $a_{l,j} > 0$인 $l$이 있다. 귀납 가정에 의해 $C_{i,l} > 0$이므로 왼쪽은 양수이다.

(ii) [[well-ordering-principle|정렬 원리]]에 의해 $(A^k)_{i,j} > 0$인 정수 $k \ge 1$ 가운데 가장 작은 것이 있다. 그것을 $k$라 하고 (a)의 양의 경로 $\omega \in \Omega_k(i, j)$를 잡는다. $k \ge n$이라 가정하자. $\{0, \dots, k\}$는 원소가 $k + 1 > n$개이므로 [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $\omega(s) = \omega(t)$인 $0 \le s < t \le k$가 있다. 이 번호를 $l$이라 하면 (c)에 의해 $(A^s)_{i,l} > 0$이고 $(A^{k-t})_{l,j} > 0$이므로, (b)에 의해 $k' = k - (t - s)$에서 $(A^{k'})_{i,j} > 0$이다. $0 \le k' < k$이다. $k' = 0$이면 $(I_n)_{i,j} > 0$이 되어 $i \ne j$에 어긋나고, $k' \ge 1$이면 $k$가 가장 작다는 것에 어긋난다. 따라서 $k \le n - 1$이다.

(iii) $A$가 기약이라 하자. $i = j$이면 $(A^0)_{i,i} = 1 > 0$이고, $i \ne j$이면 (ii)에 의해 $1 \le k \le n - 1$인 $k$에서 $(A^k)_{i,j} > 0$이다. 어느 경우든 (i)을 $m = n - 1$에 쓰면 $(I_n + A)^{n-1}$의 $(i, j)$ 성분은 양수이다.

거꾸로 $n \ge 2$이고 $(I_n + A)^{n-1} > O$라 하자. $i \ne j$이면 (i)에 의해 $(A^k)_{i,j} > 0$인 $k \ge 0$이 있고, $(A^0)_{i,j} = 0$이므로 $k \ge 1$이다. $i = j$이면 $n \ge 2$이므로 $l \ne i$인 번호 $l$이 있다. 방금 보인 것에 의해 $(A^k)_{i,l} > 0$, $(A^m)_{l,i} > 0$인 $k, m \ge 1$이 있고, (b)에 의해 $(A^{k+m})_{i,i} > 0$이다. 따라서 $A$는 기약이다.

**(4)의 증명.** (i) 번호 $i$를 잡는다. 기약이므로 $(A^k)_{i,i} > 0$인 $k \ge 1$이 있고, (a)의 양의 경로 $\omega \in \Omega_k(i, i)$가 있다. $a_{i, \omega(1)} > 0$이고 $a_{\omega(k-1), i} > 0$이므로 $i$번째 행과 $i$번째 열에 양수인 성분이 있다. $x > 0$이면 $i$번째 행 $r_i$가 $r_i \ge 0$, $r_i \ne 0$이므로 성분별 (5)의 (ii)에 의해 $(Ax)_i = \langle r_i, x \rangle > 0$이다. $x \ge 0$이고 $x_j > 0$이면 성분별 (3)의 (i)에 의해 $Ax \ge 0$이고, $a_{i,j} > 0$인 $i$를 잡으면 $(Ax)_i \ge a_{i,j}x_j > 0$이므로 $Ax \ne 0$이다.

(ii) [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (5)의 (iii)과 (7)에 의해 $(A^{k+1})^T = (A^kA)^T = A^T(A^k)^T$이므로, 귀납법과 거듭제곱 (5)의 (ii)에 의해 $(A^T)^k = (A^k)^T$이다. 따라서 $\bigl((A^T)^k\bigr)_{i,j} = (A^k)_{j,i}$이고 두 주장이 정의에서 나온다.

(iii) 가정에 의해 $A$의 양의 경로는 모두 $B$의 양의 경로이다. (a)를 $A$와 $B$에 쓰면 $(A^k)_{i,j} > 0$일 때 $(B^k)_{i,j} > 0$이고, 두 주장이 정의에서 나온다. $A \le B$이면 $a_{i,j} > 0$일 때 $b_{i,j} \ge a_{i,j} > 0$이고, $B = cA$이면 $b_{i,j} = ca_{i,j} > 0$이다.

**(5)의 증명.** 번호 $i$, $j$를 잡는다. $\omega(0) = \omega(m)$이므로 $i = \omega(s)$인 $0 \le s \le m - 1$과 $j = \omega(t)$인 $0 \le t \le m - 1$이 있다. $s < t$이면 (c)에 의해 $(A^{t-s})_{i,j} > 0$이고 $t - s \ge 1$이다. $s \ge t$이면 (c)에 의해 $(A^{m-s})_{i, \omega(m)} > 0$, $(A^t)_{\omega(0), j} > 0$이고 $\omega(m) = \omega(0)$이므로, (b)에 의해 $(A^{m-s+t})_{i,j} > 0$이고 $m - s + t \ge 1$이다. 따라서 $A$는 기약이다.

마지막 문장에서는 $m = n$으로 두고 $0 \le t \le n - 1$에서 $\omega(t) = n - t$, $\omega(n) = n$으로 정한다. $\omega$는 $n, n - 1, \dots, 1$을 차례로 지나 $n$으로 돌아온다. $1 \le t \le n - 1$이면 $a_{\omega(t-1), \omega(t)} = a_{n-t+1, n-t} > 0$이고, $t = n$이면 $a_{\omega(n-1), \omega(n)} = a_{1,n} > 0$이다.

**(6)의 증명.** (i) $A^k > O$인 $k \ge 1$이 있으면 모든 $i$, $j$에서 그 $k$로 $(A^k)_{i,j} > 0$이므로 $A$는 기약이다. $m \ge k$에서 $A^m > O$라는 것은 $m$에 대한 귀납법으로 보인다. $m = k$이면 가정이다. $A^m > O$이면, $A$가 기약이므로 (4)의 (i)에 의해 $j$번째 열에 $a_{l,j} > 0$인 $l$이 있고, (b)에 의해 모든 $i$에서 $(A^{m+1})_{i,j} \ge (A^m)_{i,l}\,a_{l,j} > 0$이다.

(ii) $a_{l,l} > 0$이라 하자. 모든 $p \ge 0$에서 $(A^p)_{l,l} > 0$이다. 모든 시각에 $l$인 $p$단계 경로가 $A$의 양의 경로이기 때문이다. $i$, $j$를 잡는다. $(A^s)_{i,l} > 0$이고 $0 \le s \le n - 1$인 $s$가 있다. $i = l$이면 $s = 0$으로, $i \ne l$이면 기약성과 (3)의 (ii)로 잡는다. 같은 방법으로 $(A^t)_{l,j} > 0$이고 $0 \le t \le n - 1$인 $t$를 잡는다. $k \ge 1$이고 $k \ge 2(n - 1)$이면 $p = k - s - t \ge 0$이고, (b)를 두 번 쓰면
$$
\begin{aligned}
(A^k)_{i,j} &\ge (A^s)_{i,l}\,(A^p)_{l,l}\,(A^t)_{l,j} \\
&> 0
\end{aligned}
$$
이다. 따라서 $A^k > O$이고 $A$는 원시이다.

**(7)의 증명.** $A$가 기약이고 그런 $S$가 있다고 가정하자. $i \in S$와 $j \notin S$를 잡는다. $(A^k)_{i,j} > 0$인 $k \ge 1$과 (a)의 양의 경로 $\omega \in \Omega_k(i, j)$가 있다. $\omega(k) = j \notin S$이므로 $\omega(t) \notin S$인 가장 작은 $t$가 있고, $\omega(0) = i \in S$이므로 $t \ge 1$이고 $\omega(t - 1) \in S$이다. 그러면 $a_{\omega(t-1), \omega(t)} = 0$이어야 하는데, 양의 경로이므로 이 수는 양수이다. 모순이다.

$A$가 기약이 아니라 하자. 어떤 $i$, $j$에서 모든 $k \ge 1$에 대하여 $(A^k)_{i,j} = 0$이다. $S$를 $(A^k)_{i,l} > 0$인 $k \ge 1$이 있는 번호 $l$ 전체의 집합이라 하자. $j \notin S$이므로 $S \ne \{1, \dots, n\}$이다. $S \ne \emptyset$이면, $l \in S$이고 $q \notin S$일 때 $a_{l,q} = 0$이다. $a_{l,q} > 0$이라면 (b)에 의해 $(A^{k+1})_{i,q} > 0$이 되어 $q \in S$이기 때문이다. 따라서 $S$가 찾는 집합이다. $S = \emptyset$이면 $k = 1$에서 모든 $l$에 대하여 $a_{i,l} = 0$이다. 이때는 $\{i\}$가 찾는 집합이다. $n \ge 2$이므로 $\{i\} \ne \{1, \dots, n\}$이다.

**(8)의 증명.** $P \ge O$이다. 정칙 연쇄는 어떤 자연수 $q$에서 $P^q > O$인 전이행렬이므로 원시 비음행렬인 전이행렬과 같다. 에르고딕 연쇄는 모든 상태에서 모든 상태로 [[accessible-states|갈 수 있는]] 전이행렬, 곧 모든 $i$, $j$에서 $(P^k)_{i,j} > 0$인 정수 $k \ge 0$이 있는 전이행렬이다. 기약이면 에르고딕 연쇄이다. 거꾸로 $P$가 에르고딕 연쇄라 하자. $n = 1$이면 확률벡터와 전이행렬의 (6)에 의해 $P = I_1$이고 (1)에 의해 기약이다. $n \ge 2$라 하자. $i \ne j$이면 $(P^0)_{i,j} = 0$이므로 위의 $k$는 $1$ 이상이다. $i = j$이면 $l \ne i$인 번호 $l$을 잡는다. $(P^k)_{i,l} > 0$, $(P^m)_{l,i} > 0$인 $k, m \ge 1$이 있으므로 (b)에 의해 $(P^{k+m})_{i,i} > 0$이다. 따라서 $P$는 기약이다.
:::

## 예시와 반례

:::example[양수인 대각성분이 하나 있는 세 번호의 고리]
$$
A = \begin{pmatrix} 1 & 0 & 2 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}
$$
에서는 $a_{2,1} = 1$, $a_{3,2} = 1$, $a_{1,3} = 2$가 양수이므로 (5)에 의해 기약이고, $a_{1,1} = 1$이므로 (6)의 (ii)에 의해 $k \ge 4$에서 $A^k > O$입니다. 실제로 곱해 보면
$$
\begin{aligned}
A^3 &= \begin{pmatrix} 3 & 2 & 2 \\ 1 & 2 & 2 \\ 1 & 0 & 2 \end{pmatrix}, \\
A^4 &= \begin{pmatrix} 5 & 2 & 6 \\ 3 & 2 & 2 \\ 1 & 2 & 2 \end{pmatrix}
\end{aligned}
$$
입니다. $A^3$에는 아직 $0$이 있으므로 이 행렬에서는 $2(n - 1) = 4$를 더 줄일 수 없습니다.
:::

:::example[대각성분이 모두 0 인 원시 비음행렬]
$$
A = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}
$$
에는 $1 \to 2 \to 1$로 도는 길이 $2$인 고리와 $1 \to 2 \to 3 \to 1$로 도는 길이 $3$인 고리가 있습니다. 뒤의 고리가 모든 번호를 지나므로 $A$는 기약입니다. 대각성분은 모두 $0$이지만 두 고리의 길이가 어긋나 박자가 깨집니다.
$$
\begin{aligned}
A^4 &= \begin{pmatrix} 1 & 1 & 1 \\ 2 & 1 & 1 \\ 1 & 1 & 0 \end{pmatrix}, \\
A^5 &= \begin{pmatrix} 2 & 1 & 1 \\ 2 & 2 & 1 \\ 1 & 1 & 1 \end{pmatrix}
\end{aligned}
$$
이므로 $A$는 원시입니다. $A^4$에 $0$이 있으므로, 양수인 대각성분이 없으면 (6)의 (ii)의 $2(n - 1)$이 통하지 않을 수도 있습니다.
:::

:::counterexample[두 번호를 맞바꾸는 행렬]
$J = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$에서는 $J$의 $(1, 2)$, $(2, 1)$ 성분과 $J^2 = I_2$의 대각성분이 양수이므로 $J$는 기약입니다. 그러나 $J^k$은 $k$가 짝수이면 $I_2$, 홀수이면 $J$이므로 언제나 $0$인 성분이 있습니다. 따라서 $J$는 원시가 아닙니다.
:::

:::counterexample[돌아오는 길이 없는 위삼각행렬]
$B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$이면 $B^k = \begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$이므로 모든 $k$에서 $(2, 1)$ 성분이 $0$이고 $B$는 기약이 아닙니다. (7)의 집합은 $S = \{2\}$입니다. 모든 행과 모든 열에 양수인 성분이 있으므로 (4)의 (i)의 거꾸로는 성립하지 않습니다.
:::

## 확인 질문

:::check[$A$가 기약 비음행렬이면 $I_n + A$는 원시 비음행렬인가?]
그렇습니다. $A \le I_n + A$이므로 (4)의 (iii)에 의해 $I_n + A$는 기약이고, 대각성분 $1 + a_{i,i}$가 양수이므로 (6)의 (ii)에 의해 원시입니다. $A$ 자신은 원시가 아니어도 됩니다.
:::

:::check[$A$가 기약 비음행렬이면 $A^2$도 기약 비음행렬인가? 원시 비음행렬이면 어떤가?]
기약만으로는 부족합니다. $J = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$는 기약이지만 $J^2 = I_2$는 기약이 아닙니다. 원시이면 $A^2$도 원시입니다. $A^k > O$인 $k \ge 1$을 잡으면 $2k \ge k$이므로 (6)의 (i)에 의해 $(A^2)^k = A^{2k} > O$입니다.
:::
