---
title: 제어가능한 부분의 분해
title_en: Controllable Decomposition
aliases: [제어가능성 표준 분해, 제어가능한 부분, 제어할 수 없는 부분, 제어할 수 없는 고윳값, controllable decomposition, Kalman controllability form, uncontrollable part, uncontrollable eigenvalue, uncontrollable mode]
kind: theorem
field: control-theory
msc: ["93B10", "93B05", "15A21"]
level: undergrad
summary: 제어가능하지 않은 계는 좌표를 바꾸면 입력이 닿는 부분과 입력과 무관하게 저절로 움직이는 부분으로 나뉜다. 닿지 않는 부분의 특성다항식은 좌표를 어떻게 잡아도 같고, 그 복소수 근은 하우터스 판정의 계수가 모자라는 수와 정확히 같다.
requires: [linear-control-system, kalman-rank-condition, characteristic-polynomial-over-a-field, degree-of-a-polynomial, invertible-matrix, basis, factorization-of-real-polynomials, change-of-basis-and-similarity, extension-to-a-basis, determinant-product-and-transpose-over-a-commutative-ring, hautus-test, eigenvalues-of-complexified-real-matrix]
proof: full
sources:
  - ref: nguyen-control-theory-finite-dimensional
    loc: "2절, Lemma 2.4 (p.10)와 그 증명 (p.10–11)"
    checked: original
    note: "출처는 도달가능한 부분공간과 그 직교 여공간의 정규직교 기저로 좌표를 바꾼다. 이 항목은 앞부분이 도달가능한 부분공간의 기저인 기저이면 어느 것이나 된다는 것을 보인다. (2)의 거꾸로와 (3)의 유일성, (4)를 더 적는다."
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.1.1절, Proposition 3과 그 증명 (p.13)"
    checked: original
    note: "출처의 분해와 증명은 이 항목의 (1)과 같은 꼴이다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "6.4절, Example 6.4.1 (p.111–112)"
    checked: original
    note: "출처는 고윳값이 서로 다른 경우에 두 부분의 고윳값과 하우터스 판정의 계수의 관계를 말한다. (4)는 고윳값이 겹치는 경우를 포함해 닿지 않는 부분의 고윳값을 정한다. Example 6.4.1 은 예시 '두 상태가 함께 움직이는 계'처럼 도달가능한 부분공간이 (1, 1)로 생성되는 다른 계를 나눈다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $(A, B)$는 $A$가 $n \times n$, $B$가 $n \times m$인 [[linear-control-system|선형 제어계]]이다. $\mathcal{R}$은 [[kalman-rank-condition|칼만의 계수 조건]]의 도달가능한 부분공간이고 $r = \dim \mathcal{R}$이라 하자. 자연수 $k$와 $k \times k$ 실행렬 $M$에 대하여
$$
p_M = \det(XI_k - M) \in \mathbb{R}[X]
$$
로 쓴다. 이것은 [[characteristic-polynomial-over-a-field|특성다항식]] $\det(M - XI_k)$의 $(-1)^k$배이고 차수가 $k$인 [[degree-of-a-polynomial|모닉]] 다항식이다. 이 강의에서 $p_M$은 이 모닉 다항식이다.

$1 \le r < n$이고 $P$가 [[invertible-matrix|가역]]인 $n \times n$ 행렬일 때, 어떤 $r \times r$ 행렬 $A_1$, $r \times (n - r)$ 행렬 $A_{12}$, $(n - r) \times (n - r)$ 행렬 $A_2$, $r \times m$ 행렬 $B_1$이 있어
$$
\begin{aligned}
P^{-1}AP &= \begin{pmatrix} A_1 & A_{12} \\ O & A_2 \end{pmatrix}, \\
P^{-1}B &= \begin{pmatrix} B_1 \\ O \end{pmatrix}
\end{aligned}
$$
이면 $P$가 $(A, B)$를 **제어가능한 부분과 나머지로 나눈다**고 한다.

다음이 성립한다. (1), (2)에서는 $1 \le r < n$이다.

1. (분해) $P$의 처음 $r$개의 열이 $\mathcal{R}$의 [[basis|기저]]이면 $P$는 $(A, B)$를 제어가능한 부분과 나머지로 나누고, 그때 $(A_1, B_1)$은 제어가능하다. 이런 $P$는 있다.
2. (거꾸로) $P$가 $(A, B)$를 제어가능한 부분과 나머지로 나누면 $P$의 처음 $r$개의 열은 $\mathcal{R}$의 기저이다.
3. (제어할 수 없는 부분의 다항식) 모닉 다항식 $q_{A,B} \in \mathbb{R}[X]$를 다음과 같이 정한다. $r = n$이면 $q_{A,B} = 1$, $r = 0$이면 $q_{A,B} = p_A$이고, $1 \le r < n$이면 (1)의 $P$로 얻은 $A_2$에 대하여 $q_{A,B} = p_{A_2}$이다. $q_{A,B}$는 $P$의 선택에 무관하고 차수는 $n - r$이다. $1 \le r < n$이면 $p_A = p_{A_1}q_{A,B}$이고, 모든 경우에 $q_{A,B}$는 $p_A$를 나눈다. 가역인 $n \times n$ 행렬 $S$에 대하여 $q_{S^{-1}AS,\,S^{-1}B} = q_{A,B}$이다.
4. (제어할 수 없는 고윳값) $\lambda \in \mathbb{C}$가 $q_{A,B}$의 [[factorization-of-real-polynomials|복소수 근]]인 것은 정확히 행렬 $\begin{pmatrix} \lambda I_n - \iota(A) & \iota(B) \end{pmatrix}$의 $\mathbb{C}$ 위의 계수가 $n$보다 작을 때이다. 이런 $\lambda$를 $(A, B)$의 **제어할 수 없는 고윳값**(uncontrollable eigenvalue)이라 한다. 제어할 수 없는 고윳값이 없는 것은 정확히 $(A, B)$가 제어가능할 때이다.
:::

:::english
Let $(A, B)$ be a linear control system with $A$ of size $n \times n$ and $B$ of size $n \times m$, $\mathcal{R}$ its reachable subspace and $r = \dim \mathcal{R}$. For a real $k \times k$ matrix $M$ write $p_M = \det(XI_k - M)$, the monic characteristic polynomial. For $1 \le r < n$, an invertible $P$ is said to split $(A, B)$ into a controllable part and the rest if $P^{-1}AP = \begin{pmatrix} A_1 & A_{12} \\ O & A_2 \end{pmatrix}$ and $P^{-1}B = \begin{pmatrix} B_1 \\ O \end{pmatrix}$ with $A_1$ of size $r \times r$ and $B_1$ of size $r \times m$. In (1) and (2), $1 \le r < n$.

1. (Decomposition) If the first $r$ columns of $P$ form a basis of $\mathcal{R}$, then $P$ splits $(A, B)$ in this way and $(A_1, B_1)$ is controllable. Such $P$ exist.
2. (Converse) If $P$ splits $(A, B)$ in this way, its first $r$ columns form a basis of $\mathcal{R}$.
3. (Polynomial of the uncontrollable part) Let $q_{A,B} = 1$ if $r = n$, $q_{A,B} = p_A$ if $r = 0$, and $q_{A,B} = p_{A_2}$ with $A_2$ from (1) if $1 \le r < n$. This monic polynomial does not depend on $P$ and has degree $n - r$. If $1 \le r < n$ then $p_A = p_{A_1}q_{A,B}$; in all cases $q_{A,B}$ divides $p_A$. For an invertible $S$, $q_{S^{-1}AS,\,S^{-1}B} = q_{A,B}$.
4. (Uncontrollable eigenvalues) $\lambda \in \mathbb{C}$ is a complex root of $q_{A,B}$ if and only if $(\lambda I_n - \iota(A) \ \ \iota(B))$ has rank less than $n$ over $\mathbb{C}$. Such $\lambda$ are the **uncontrollable eigenvalues** of $(A, B)$. There are none exactly when $(A, B)$ is controllable.
:::

## 직관

기차의 기관사는 기차의 속력을 정할 수 있지만 바깥의 날씨는 정할 수 없습니다. 날씨는 기차의 속력에 영향을 줍니다. 비가 오면 바퀴가 미끄러집니다. 그러나 기차가 어떻게 달리든 날씨는 제 갈 길을 갑니다. 분해된 방정식이 바로 이 모양입니다.
$$
\begin{aligned}
z_1' &= A_1z_1 + A_{12}z_2 + B_1u, \\
z_2' &= A_2z_2
\end{aligned}
$$
$z_2$의 방정식에는 $u$도 $z_1$도 없습니다. $z_2$는 날씨처럼 저절로 움직이며 $A_{12}$를 거쳐 $z_1$에 영향을 줄 뿐입니다.

어떤 계든 이렇게 나눌 수 있다는 것이 (1)이고, 나누는 방법이 여럿이어도 날씨에 해당하는 부분의 특성다항식은 하나라는 것이 (3)입니다. 뒤에서 되먹임으로 고윳값을 옮기려 할 때 옮길 수 없는 고윳값이 바로 이 다항식의 근입니다.

## 증명

:::idea
$\mathcal{R}$은 $A$-불변이고 $B$의 열을 담는다. $\mathcal{R}$의 기저를 앞에 두고 전체의 기저로 늘리면 왼쪽 아래의 블록이 $O$가 된다. 특성다항식의 등식 $p_A = p_{A_1}p_{A_2}$에서 $p_{A_1}$은 $A$를 $\mathcal{R}$로 제한한 사상의 것이므로 기저에 무관하고, 그래서 $p_{A_2}$도 무관하다.
:::

:::hint
$\iota(A_2^T)\zeta = \lambda\zeta$이면, 처음 $r$개의 성분이 $0$이고 나머지가 $\zeta$인 벡터는 $\iota\bigl((P^{-1}AP)^T\bigr)$의 고유벡터인가?
:::

:::proof
"칼만 (n)"은 [[kalman-rank-condition|칼만의 계수 조건]]의 번호이다. $\hat{A} = P^{-1}AP$, $\hat{B} = P^{-1}B$로 쓴다. $P$의 $k$번째 열을 $b_k$라 하면 $\hat{A}$의 $k$번째 열은 $Ab_k$를 기저 $b_1, \dots, b_n$으로 나타낸 좌표이다([[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (7)).

**(1)** $P$의 처음 $r$개의 열이 $\mathcal{R}$의 기저라 하자. 칼만 (1)의 (ii)에 의해 $\mathcal{R}$은 $A$-불변이므로 $k \le r$이면 $Ab_k \in \mathcal{R}$이고, 그 좌표의 뒤쪽 $n - r$개는 $0$이다. $B$의 열도 $\mathcal{R}$에 들므로 $\hat{B}$의 아래쪽 $n - r$개의 행은 $0$이다. 곧 $P$는 $(A, B)$를 나눈다.

블록을 곱하면 $\hat{A}^k\hat{B}$의 위쪽 $r$개의 행은 $A_1^kB_1$이고 아래쪽은 $O$이다. 칼만 (3)에 의해 $\mathcal{K}(\hat{A}, \hat{B}) = P^{-1}\mathcal{K}(A, B)$의 계수는 $r$이므로 $0 \le k \le n - 1$에서의 $A_1^kB_1$의 열은 $\mathbb{R}^r$을 생성한다. 이 열들은 $\mathcal{R}(A_1, B_1)$에 든다(칼만 (1)의 (ii)). 따라서 $\mathcal{R}(A_1, B_1) = \mathbb{R}^r$이고 $(A_1, B_1)$은 제어가능하다. 이런 $P$가 있는 것은 [[extension-to-a-basis|일차독립인 열을 기저로 늘리기]]의 (2)에 의해 $\mathcal{R}$의 기저를 $\mathbb{R}^n$의 기저로 늘릴 수 있기 때문이다.

**(2)** $\hat{A}^k\hat{B}$의 아래쪽 $n - r$개의 행이 $0$이므로 $\mathcal{R}(\hat{A}, \hat{B})$의 원소는 뒤쪽 $n - r$개의 성분이 모두 $0$이다. 그 차원이 칼만 (3)에 의해 $r$이므로 $\mathcal{R}(\hat{A}, \hat{B}) = \operatorname{span}(e_1, \dots, e_r)$이고, $\mathcal{R}$은 여기에 $P$를 곱한 것, 곧 $P$의 처음 $r$개의 열이 생성하는 부분공간이다. 이 열들은 일차독립이다.

**(3)** $1 \le r < n$이라 하자. $XI_n - \hat{A}$는 블록 삼각행렬이므로 [[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (6)과 (8)에 의해 $p_A = p_{\hat{A}} = p_{A_1}p_{A_2}$이다. $A_1$은 $v \in \mathcal{R}$을 $Av$로 보내는 $\mathcal{R}$ 위의 선형사상을 기저 $b_1, \dots, b_r$로 나타낸 행렬이므로, 체 위의 특성다항식의 (6)에 의해 $p_{A_1}$은 $P$에 무관하다. 다른 $P$로 얻은 블록을 $A_2'$이라 하면 $p_{A_1}(p_{A_2} - p_{A_2'}) = 0$이고, 다항식의 차수의 (5)에 의해 모닉 다항식과 영이 아닌 다항식의 곱은 $0$이 아니므로 $p_{A_2} = p_{A_2'}$이다. 차수가 $n - r$인 것과 $p_A$를 나누는 것은 모든 경우에 분명하다. 칼만 (3)에 의해 $\mathcal{R}(S^{-1}AS, S^{-1}B)$는 $\mathcal{R}$에 $S^{-1}$을 곱한 것이고 차원은 $r$이다. $r = n$이면 두 다항식이 모두 $1$이고, $r = 0$이면 닮은 행렬의 특성다항식이 같으므로 두 다항식이 같다. $1 \le r < n$이면 $P$가 (1)의 것일 때 $S^{-1}P$의 처음 $r$개의 열은 $\mathcal{R}(S^{-1}AS, S^{-1}B)$의 기저이고, $S^{-1}P$로 얻는 네 블록은 $P$로 얻은 것과 같다.

**(4)** [[hautus-test|하우터스 판정]]의 (2)에 의해 오른쪽 조건은 $\iota(A^T)\eta = \lambda\eta$, $\iota(B^T)\eta = 0$인 $\eta \ne 0$이 있다는 것이다. $r = n$이면 $q_{A,B} = 1$은 근이 없고, 제어가능하므로 하우터스 판정의 (1)에 의해 그런 $\eta$도 없다. $r = 0$이면 $\operatorname{Col} B \subseteq \mathcal{R} = \{0\}$이므로 $B = O$이고, 그런 $\eta$가 있는 것은 $\lambda$가 $\iota(A^T)$의 고윳값인 것, 곧 $p_A$의 복소수 근인 것과 같다.

$1 \le r < n$이라 하자. $\hat{\eta} = \iota(P^T)\eta$로 두면 $\hat{A}^TP^T = P^TA^T$, $\hat{B}^TP^T = B^T$에서 $P^T$가 가역이므로, 조건은 $\iota(\hat{A}^T)\hat{\eta} = \lambda\hat{\eta}$, $\iota(\hat{B}^T)\hat{\eta} = 0$인 $\hat{\eta} \ne 0$이 있다는 것과 같다. $\hat{\eta}$의 처음 $r$개의 성분을 $\xi$, 나머지를 $\zeta$라 하면 이것은
$$
\begin{gathered}
\iota(A_1^T)\xi = \lambda\xi, \quad \iota(B_1^T)\xi = 0, \\
\iota(A_{12}^T)\xi + \iota(A_2^T)\zeta = \lambda\zeta
\end{gathered}
$$
이다. $(A_1, B_1)$이 제어가능하므로 하우터스 판정의 (1)에 의해 첫 줄에서 $\xi = 0$이다. 따라서 조건은 $\iota(A_2^T)\zeta = \lambda\zeta$인 $\zeta \ne 0$이 있다는 것, 곧 $\lambda$가 $p_{A_2} = q_{A,B}$의 복소수 근이라는 것과 같다([[eigenvalues-of-complexified-real-matrix|복소수로 옮긴 실행렬의 고윳값]]의 (2), $A_2$와 $A_2^T$의 특성다항식은 같다).

마지막 문장은 하우터스 판정의 (1)이다.
:::

## 예시와 반례

:::example[두 상태가 함께 움직이는 계]
$x_1' = u$, $x_2' = u$에서 $\mathcal{R}$은 $(1, 1)$이 생성합니다. $P = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$로 두면 $z = P^{-1}x = (x_1, x_2 - x_1)$이고 $z_1' = u$, $z_2' = 0$입니다. $A_1 = A_2 = (0)$이고 $q_{A,B} = X$입니다. 두 상태의 차는 아무도 바꾸지 못합니다. $p_A = X^2$이므로 $0$은 제어할 수 있는 부분의 고윳값이면서 제어할 수 없는 고윳값입니다.
:::

:::example[나머지가 앞부분에 끼어드는 경우]
$A = \begin{pmatrix} 1 & 5 \\ 0 & -2 \end{pmatrix}$, $B = e_1$이면 $\mathcal{R}$은 $e_1$이 생성하고 $P = I_2$로 이미 나뉘어 있습니다. $q_{A,B} = X + 2$입니다. 하우터스 판정의 행렬 $\begin{pmatrix} \lambda - 1 & -5 & 1 \\ 0 & \lambda + 2 & 0 \end{pmatrix}$의 계수가 $2$보다 작은 것은 정확히 $\lambda = -2$일 때입니다. 성분 $5$는 이 결론에 영향을 주지 않습니다.
:::

:::counterexample[나머지 블록 $A_2$까지 하나로 정해지지는 않는다]
$A = \operatorname{diag}(0, 1, 2)$, $B = e_1$이면 $r = 1$이고 $P = I_3$으로 얻은 $A_2$는 $\operatorname{diag}(1, 2)$입니다. $P$의 둘째 열과 셋째 열을 맞바꾸면 $A_2$는 $\operatorname{diag}(2, 1)$이 됩니다. 행렬은 달라졌지만 $q_{A,B} = (X - 1)(X - 2)$는 같습니다.
:::

## 확인 질문

:::check[$(A, B)$를 나누는 $P$로 바꾼 좌표에서 $z_2(0) = 0$이면 어떻게 되는가?]
$z_2' = A_2z_2$이므로 $z_2$는 계속 $0$입니다. 이때 $z_1$은 제어가능한 계 $z_1' = A_1z_1 + B_1u$를 따르므로 원하는 곳으로 보낼 수 있습니다. 처음 상태가 $\mathcal{R}$에 들면 그 안의 어디로든 갈 수 있다는 말입니다.
:::

:::check[$q_{A,B}$의 근이 모두 $p_{A_1}$의 근과 다른가?]
그렇지 않습니다. 위의 첫 예에서 $p_{A_1} = q_{A,B} = X$입니다. 같은 수가 두 부분에 모두 나올 수 있고, 그때도 (4)에 의해 그 수에서 하우터스 판정의 계수는 $n$보다 작습니다.
:::
