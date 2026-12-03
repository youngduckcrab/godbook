---
title: 정칙 연쇄의 고정 벡터
title_en: Fixed Vectors of a Regular Chain
aliases: [고정 행벡터, 고정 열벡터, 고정 확률벡터, 이중확률행렬, fixed row vector, fixed column vector, fixed probability vector, stationary distribution, doubly stochastic matrix]
kind: theorem
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: vP = v 인 행 v 를 고정 행벡터, Px = x 인 열 x 를 고정 열벡터라 하고, 정칙 연쇄에서는 극한 행렬의 행 w 가 하나뿐인 고정 확률벡터이며 고정 행벡터는 w 의 배수, 고정 열벡터는 성분이 모두 같은 열이고, PW = WP = W 라는 것과 w 를 r − 1 개의 방정식과 성분의 합으로 구하는 방법을 증명한다. 열의 합도 모두 1 인 전이행렬(이중확률행렬)에서는 균등한 확률벡터가 고정 확률벡터이다.
requires: [examples-of-transition-matrices, real-number-arithmetic, order-properties-of-reals, mathematical-induction, finite-set, finite-sum-of-vectors, sum-over-a-finite-set, matrix, matrix-product, matrix-product-properties, power-of-linear-map, stochastic-matrix, limit-of-matrix-sequence, ergodic-and-regular-chains, limit-theorem-for-regular-chains]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.3절 Ergodic Markov Chains, 소절 Regular Markov Chains, Theorem 11.8 과 그 증명과 그 뒤 문단, 소절 Fixed Vectors, Definition 11.6 (p.435) 과 그 뒤 문단, Example 11.19, Example 11.20 (p.436–437), 소절 Equilibrium (p.438); 11.3절 연습문제 5, 6, 7, 8, 9 (p.443); 11.5절 연습문제 15 (p.468), 22 (p.469)
    checked: original
    note: "출처의 Definition 11.6(p.435)은 wP = w 인 행벡터를 fixed row vector, Px = x 인 열벡터를 fixed column vector 라 한다. 출처는 fixed probability vector 를 따로 정의하지 않고 Theorem 11.9(p.437)와 연습문제들에서 'the unique fixed probability vector' 로 쓴다. 이 항목은 확률벡터인 고정 행벡터를 고정 확률벡터라 정의했다. Theorem 11.8(p.435)은 정칙 연쇄에서 (a) wP = w 이고 vP = v 인 행벡터는 w 의 상수배, (b) Pc = c 이고 Px = x 인 열벡터는 c 의 배수라고 진술하고, 증명은 Pⁿ⁺¹ = Pⁿ·P → WP 와 v = vPⁿ → vW 로 한다. 이 항목의 (3), (4)는 그 진술과 증명을 따르고, 상수가 v 의 성분의 합과 w_1x_1 + ⋯ + w_rx_r 이라는 것을 진술에 적었다. 그 뒤 문단의 'there is only one probability vector v such that vP = v' 와 p.436 첫 문단 'the common row of W is the unique vector w which is both a fixed row vector for P and a probability vector' 가 (3)의 마지막 문장이고, 소절 Equilibrium(p.438)도 'The fact that w is the only probability vector for which wP = w' 로 같은 사실을 쓰며 w 에서 출발한 과정을 'stationary' 라 부른다(직관의 평형 상태의 해석과 같다). (5)는 11.5절 연습문제 22(p.469)의 'PW = W, and W^k = W for all positive integers k' 와 같고, WP = W 와 W² = W 를 더했다. (6)은 Example 11.20 앞 문단(p.436)의 방법 'assume that the value at a particular state, say state one, is 1, and then use all but one of the linear equations from wP = w. This set of equations will have a unique solution' 을 진술로 적고 증명한 것이다. Example 11.20 앞 문단은 그 해가 하나뿐이라는 것의 근거를 적지 않는다. (6)의 (i)은 Example 11.19(p.436)의 'Our theorem guarantees that these equations have a unique solution' (성분의 합이 1 이라는 식과 wP = w 의 세 식) 에서 식 하나를 뺀 꼴이다. 출처의 방법은 방정식 하나를 빼고, 이 항목의 (6)은 마지막 방정식을 뺀다. (1)의 '처음 r − 1 개의 방정식이 성립하면 마지막도 성립한다' 는 그 방법이 방정식 하나를 빼도 되는 까닭이다. (2)는 11.3절 연습문제 9(p.443)의 3 × 3 경우 'if a 3-by-3 transition matrix has the property that its column sums are 1, then (1/3, 1/3, 1/3) is a fixed probability vector' 와 그 연습문제가 요구하는 n × n 판이고, (7)은 그 연습문제의 'Interpret these results for ergodic chains' 를 정칙 연쇄에 대해 진술한 것이다. 대칭 전이행렬은 11.5절 연습문제 15(p.468)에 'a symmetric transition matrix (i.e., p_ij = p_ji)' 로 나온다. 이름 '이중확률행렬'(doubly stochastic matrix)은 출처가 쓰지 않는다(책 전체에서 검색어 'doubly', 'bistochastic', 'columns? (add|sum) to', 'sum of (each|every) column' 은 0건이고 'column sum' 은 연습문제 9 와 5장의 분할표뿐이다). 예시 '세 상태 행렬의 고정 확률벡터 계산' 은 Example 11.20 의 방법을 다른 행렬에 쓴 것이고, 11.3절 연습문제 5(p.443)도 정칙 연쇄의 고정 확률벡터를 구하게 한다. 반례 '단위행렬의 고정 확률벡터' 는 11.3절 연습문제 8(p.443)이 고정 확률벡터가 둘 이상인 3 × 3 행렬을 보이게 하는 것과 같은 발상이다. 확인 질문 '두 상태를 맞바꾸는 행렬의 고정 확률벡터는 하나뿐인가?' 의 행렬은 Example 11.16(p.433)의 행렬이고, 11.3절 연습문제 6(p.443)이 a = b = 1 인 2 × 2 행렬의 고정 확률벡터를 구하게 한다. 고정 확률벡터가 하나뿐이어도 정칙 연쇄가 아닐 수 있다는 그 확인 질문의 요점은 11.3절 연습문제 7(p.443)이 a = 0, b = 1/2 인 2 × 2 행렬의 'unique fixed probability vector' 로 연쇄가 에르고딕이 아님을 보이게 하는 것과 같은 발상이다. 예시 '대칭이 아닌 이중확률행렬' 은 11.3절 연습문제 9(p.443)가 말하는 열의 합이 1 인 전이행렬의 한 예이고, 11.3절 연습문제 5(p.443)의 (b) 의 행렬(1행 (.9, .1), 2행 (.1, .9))은 대칭인 이중확률행렬이다. 확인 질문 '(6)에서 v₁ = 1 로 두는 것은 왜 괜찮은가?' 는 Example 11.20 앞 문단(p.436)의 'assume that the value at a particular state, say state one, is 1' 을 다룬다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 예의 수치(오즈의 w = (2/5, 1/5, 2/5) 와 d = 3/16, 세 상태 행렬의 A^q > O ⇔ q ≥ 5 와 w = (1/5, 2/5, 2/5))를 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
전이행렬, 확률벡터, $c_r$, 줄여 쓴 성분 $u_j$, $(uP)_j$, $(Px)_k$와 성분별 순서 $>$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 정칙 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이다. $P$가 정칙 연쇄일 때 그 극한 행렬 $W$와 그 행 $w$는 [[limit-theorem-for-regular-chains|정칙 연쇄의 극한 정리]]의 (4)의 것이다. 곧 $(P^n)_{n \ge 0}$은 $W$로 수렴하고 $W = c_r w$이다. 아래에서 $r$은 자연수이고 $P$는 $r \times r$ 전이행렬이다.

**고정 벡터.** $1 \times r$ 행렬 $v$가 $vP = v$이면 $v$를 $P$의 **고정 행벡터**(fixed row vector)라 하고, $r \times 1$ 행렬 $x$가 $Px = x$이면 $x$를 $P$의 **고정 열벡터**(fixed column vector)라 한다. 확률벡터인 고정 행벡터를 $P$의 **고정 확률벡터**(fixed probability vector)라 한다.

**이중확률행렬.** 모든 $j \in \{1, \dots, r\}$에서 $j$번째 열의 성분의 합 $p_{1,j} + \cdots + p_{r,j}$가 $1$인 전이행렬을 **이중확률행렬**(doubly stochastic matrix)이라 한다.

다음이 성립한다.

1. (아무 전이행렬) $c_r$은 $P$의 고정 열벡터이다. 모든 $1 \times r$ 행렬 $v$에서
   $$
   \begin{aligned}
   &(vP)_1 + \cdots + (vP)_r \\
   &\quad = v_1 + \cdots + v_r
   \end{aligned}
   $$
   이다. 따라서 $1 \le j \le r - 1$인 모든 $j$에서 $(vP)_j = v_j$이면 $vP = v$이다.
2. (이중확률행렬) $P$가 이중확률행렬이면, 모든 성분이 $\tfrac{1}{r}$인 $1 \times r$ 행렬은 $P$의 고정 확률벡터이다. 모든 $i$, $j$에서 $p_{i,j} = p_{j,i}$인 전이행렬은 이중확률행렬이다.
3. (고정 행벡터) $P$가 정칙 연쇄이면 $wP = w$이다. $v$가 $P$의 고정 행벡터이면 $v = (v_1 + \cdots + v_r)w$이다. 따라서 $w$는 $P$의 하나뿐인 고정 확률벡터이고, $w > O$이다.
4. (고정 열벡터) $P$가 정칙 연쇄이고 $x$가 $P$의 고정 열벡터이면
   $$
   x = (w_1 x_1 + \cdots + w_r x_r) c_r
   $$
   이다. 곧 고정 열벡터는 성분이 모두 같은 열이다.
5. ($W$의 곱) $P$가 정칙 연쇄이면 $PW = WP = W$이고, 모든 자연수 $k$에서 $W^k = W$이다.
6. (계산) $P$가 정칙 연쇄이고 $v$가 $1 \times r$ 행렬이라 하자.
   - (i) $v = w$인 것은 정확히 $1 \le j \le r - 1$인 모든 $j$에서 $(vP)_j = v_j$이고 $v_1 + \cdots + v_r = 1$일 때이다.
   - (ii) $1 \le j \le r - 1$인 모든 $j$에서 $(vP)_j = v_j$이고 $v_1 = 1$이면, $s = v_1 + \cdots + v_r$은 양수이고 $w = \tfrac{1}{s} v$이다.
7. (이중확률행렬인 정칙 연쇄) $P$가 정칙 연쇄이고 이중확률행렬이면 모든 $j$에서 $w_j = \tfrac{1}{r}$이다.
:::

:::english
Transition matrices, probability vectors, $c_r$, the abbreviated entries $u_j$, $(uP)_j$, $(Px)_k$ and the entrywise order $>$ are as in the entry on probability vectors and transition matrices, and regular chains are as in the entry on ergodic and regular chains. When $P$ is a regular chain, its limiting matrix $W$ and the row $w$ are as in (4) of the entry on the limit theorem for regular chains; that is, $(P^n)_{n \ge 0}$ converges to $W$ and $W = c_r w$. Below, $r$ is a natural number and $P$ is an $r \times r$ transition matrix.

**Fixed vectors.** A $1 \times r$ matrix $v$ with $vP = v$ is called a **fixed row vector** of $P$, and an $r \times 1$ matrix $x$ with $Px = x$ is called a **fixed column vector** of $P$. A fixed row vector that is a probability vector is called a **fixed probability vector** of $P$.

**Doubly stochastic matrix.** A transition matrix in which the sum $p_{1,j} + \cdots + p_{r,j}$ of the entries of the $j$th column is $1$ for every $j \in \{1, \dots, r\}$ is called a **doubly stochastic matrix**.

The following hold.

1. (Any transition matrix) $c_r$ is a fixed column vector of $P$. For every $1 \times r$ matrix $v$,
   $$
   \begin{aligned}
   &(vP)_1 + \cdots + (vP)_r \\
   &\quad = v_1 + \cdots + v_r.
   \end{aligned}
   $$
   Hence if $(vP)_j = v_j$ for every $j$ with $1 \le j \le r - 1$, then $vP = v$.
2. (Doubly stochastic matrices) If $P$ is doubly stochastic, then the $1 \times r$ matrix all of whose entries are $\tfrac{1}{r}$ is a fixed probability vector of $P$. A transition matrix with $p_{i,j} = p_{j,i}$ for all $i$, $j$ is doubly stochastic.
3. (Fixed row vectors) If $P$ is a regular chain, then $wP = w$. If $v$ is a fixed row vector of $P$, then $v = (v_1 + \cdots + v_r)w$. Hence $w$ is the only fixed probability vector of $P$, and $w > O$.
4. (Fixed column vectors) If $P$ is a regular chain and $x$ is a fixed column vector of $P$, then
   $$
   x = (w_1 x_1 + \cdots + w_r x_r) c_r.
   $$
   That is, a fixed column vector has all its entries equal.
5. (Products with $W$) If $P$ is a regular chain, then $PW = WP = W$, and $W^k = W$ for every natural number $k$.
6. (Computation) Let $P$ be a regular chain and $v$ a $1 \times r$ matrix.
   - (i) $v = w$ exactly when $(vP)_j = v_j$ for every $j$ with $1 \le j \le r - 1$ and $v_1 + \cdots + v_r = 1$.
   - (ii) If $(vP)_j = v_j$ for every $j$ with $1 \le j \le r - 1$ and $v_1 = 1$, then $s = v_1 + \cdots + v_r$ is positive and $w = \tfrac{1}{s} v$.
7. (Doubly stochastic regular chains) If $P$ is a regular chain and doubly stochastic, then $w_j = \tfrac{1}{r}$ for every $j$.
:::

## 직관

$v$가 확률벡터이면 $vP$는 한 단계 뒤의 분포입니다. 고정 확률벡터는 한 단계를 지나도 바뀌지 않는 분포, 곧 평형 상태의 분포입니다. [[limit-theorem-for-regular-chains|정칙 연쇄의 극한 정리]]에 의해 정칙 연쇄는 어떤 분포에서 출발해도 $w$로 다가가므로, 평형 상태는 $w$ 하나뿐이어야 합니다. 이미 평형인 분포 $v$에서 출발하면 언제나 $v$에 머물러 있는데 그 극한은 $w$이기 때문입니다((3)).

$(Px)_i$는 $x$의 성분을 $i$번째 행으로 평균한 값입니다. 정칙 연쇄에서는 평균을 거듭하면 성분들이 한 값으로 모이므로(극한 정리의 (3)), 평균해도 바뀌지 않는 열은 처음부터 성분이 모두 같아야 합니다((4)). 성분이 모두 같은 열은 아무 전이행렬에서나 고정되므로((1)) 정칙 연쇄에서는 이것이 전부입니다. 단위행렬처럼 정칙 연쇄가 아니면 다른 고정 열벡터도 있습니다(아래 반례).

$w$를 실제로 구할 때는 방정식 $vP = v$의 $r$개의 식을 다 풀 필요가 없습니다. 성분의 합은 $P$를 곱해도 보존되므로((1)) 마지막 식은 나머지 식에서 따라 나오고, 대신 "합이 $1$"이라는 식을 붙이면 해가 하나로 정해집니다((6)). 열의 합까지 $1$이면 균등한 분포가 평형이므로, 정칙 연쇄에서는 오래 지나면 모든 상태에 같은 확률로 있게 됩니다((7)).

## 증명

:::idea
(3), (4)는 극한 정리의 $P^n \to W$에 $P$나 고정 벡터를 곱해 극한의 유일성을 쓴다. 고정 행벡터 $v$는 $vP^n = v$이므로 $v = vW$이고, $vW$를 계산하면 $(v_1 + \cdots + v_r)w$이다. (6)은 (1)로 빠진 식을 되살린 뒤 (3)을 쓴다.
:::

:::hint
$vP^n$은 $n$에 기대지 않는 상수열이므로 그 극한은 $v$ 자신입니다.
:::

:::hint
$vc_r$은 성분이 $v_1 + \cdots + v_r$인 $1 \times 1$ 행렬이고, $(vP)c_r = v(Pc_r)$입니다.
:::

:::proof
실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 번호로, 실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로 인용한다. 행렬의 같음은 [[matrix|행렬]]의 (2), 곱의 성분은 [[matrix-product|행렬의 곱]]의 (2), 곱의 결합법칙과 단위행렬은 [[matrix-product-properties|행렬의 곱의 성질]]의 (1)과 (4)이다. 곱의 성분에 의해, 성분이 실수 $t$인 $1 \times 1$ 행렬과 $1 \times r$ 행렬 $u$의 곱은 $tu$이고, $r \times 1$ 행렬 $c_r$과 $1 \times r$ 행렬 $u$의 곱 $c_r u$의 $(i, j)$ 성분은 $u_j$이다(길이 $1$인 열의 합, [[finite-sum-of-vectors|벡터의 유한 합]]의 (H0)). 따라서 두 $1 \times r$ 행렬 $u$, $u'$에서 $c_r u = c_r u'$이면 첫째 행을 비교하여 $u = u'$이다. [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (ii)에 의해 $1 \times r$ 행렬 $v$의 $vc_r$은 성분이 $v_1 + \cdots + v_r$인 $1 \times 1$ 행렬이다.

**(1)의 증명.** 확률벡터와 전이행렬의 (1)의 (i)에 의해 $Pc_r = c_r$이다. 결합법칙에 의해 $(vP)c_r = v(Pc_r) = vc_r$이고, 두 쪽의 성분을 비교하면 주어진 등식이다. 이제 $1 \le j \le r - 1$인 모든 $j$에서 $(vP)_j = v_j$라 하자. 그러면 길이 $r - 1$인 두 열 $(vP)_1, \dots, (vP)_{r-1}$과 $v_1, \dots, v_{r-1}$은 같은 열이므로 그 합 $S$도 같다. 벡터의 유한 합의 정의(재귀)에 의해 위 등식의 왼쪽은 $S + (vP)_r$, 오른쪽은 $S + v_r$이므로 양변에 $-S$를 더하면 $(vP)_r = v_r$이다. 따라서 모든 $j$에서 $(vP)_j = v_j$이고 $vP = v$이다.

**(2)의 증명.** 모든 성분이 $\tfrac{1}{r}$인 $1 \times r$ 행렬을 $u$로 둔다. 곱의 성분과 벡터의 유한 합의 (H4)에 의해
$$
\begin{aligned}
(uP)_j &= \tfrac{1}{r} p_{1,j} + \cdots + \tfrac{1}{r} p_{r,j} \\
&= \tfrac{1}{r} (p_{1,j} + \cdots + p_{r,j}) = \tfrac{1}{r}
\end{aligned}
$$
이므로 $uP = u$이다. $r > 0$이므로 $\tfrac{1}{r} > 0$이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (ii)와 (4)의 (iv)와 [[finite-set|유한집합]]의 (F2)에 의해 $u_1 + \cdots + u_r = r \cdot \tfrac{1}{r} = 1$이다. 따라서 $u$는 고정 확률벡터이다. 모든 $i$, $j$에서 $p_{i,j} = p_{j,i}$인 전이행렬에서는 $j$번째 열의 성분의 열 $p_{1,j}, \dots, p_{r,j}$와 $j$번째 행의 성분의 열 $p_{j,1}, \dots, p_{j,r}$이 같은 열이므로, 열의 합은 행의 합 $1$과 같다.

**(3)의 증명.** [[limit-of-matrix-sequence|행렬열의 극한]]의 (2)의 (v)에 의해 $n$번째 항이 $P^{n+1}$인 행렬열은 $W$로 수렴한다. [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $P^1 = P P^0 = P$이고 $P^{n+1} = P^n P^1 = P^n P$이므로, 행렬열의 극한의 (2)의 (iii)에 의해 같은 행렬열은 $WP$로도 수렴한다. 그 (1)에 의해 $W = WP$이다. 결합법칙에 의해 $WP = c_r(wP)$이므로 $c_r w = c_r (wP)$이고, 첫째 행을 비교하면 $w = wP$이다.

$v$가 고정 행벡터라 하자. $0$ 이상인 정수 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $vP^n = v$이다. $n = 0$이면 $vI_r = v$이고, $vP^n = v$이면 $vP^{n+1} = (vP^n)P = vP = v$이다. 따라서 $(vP^n)_{n \ge 0}$은 모든 항이 $v$이므로 행렬열의 극한의 (2)의 (v)에 의해 $v$로 수렴하고, 그 (2)의 (iii)에 의해 $vW$로도 수렴하므로 그 (1)에 의해 $v = vW$이다. 결합법칙에 의해 $vW = (vc_r)w = (v_1 + \cdots + v_r)w$이다.

$v$가 고정 확률벡터이면 $v_1 + \cdots + v_r = 1$이므로 $v = w$이다. $w$는 정칙 연쇄의 극한 정리의 (4)에 의해 확률벡터이고 위에서 $wP = w$이므로 고정 확률벡터이다. $w > O$는 그 (5)이다.

**(4)의 증명.** (3)의 증명과 같은 귀납법으로 모든 $n$에서 $P^n x = x$이므로, 행렬열의 극한의 (2)의 (v), (iii), (1)에 의해 $x = Wx$이다. 결합법칙에 의해 $Wx = c_r(wx)$이고 $wx$는 성분이 $w_1 x_1 + \cdots + w_r x_r$인 $1 \times 1$ 행렬이므로, $c_r(wx) = (w_1 x_1 + \cdots + w_r x_r) c_r$이다.

**(5)의 증명.** 결합법칙과 (1)에 의해 $PW = (Pc_r)w = c_r w = W$이고, (3)에 의해 $WP = c_r(wP) = c_r w = W$이다. $w$는 확률벡터이므로 확률벡터와 전이행렬의 (1)의 (ii)에 의해 $wc_r = I_1$이고, $W^2 = c_r (w c_r) w = c_r I_1 w = c_r w = W$이다. 자연수 $k$에 대한 귀납법으로 $W^k = W$이다. $W^1 = W I_r = W$이고, $W^k = W$이면 거듭제곱의 (5)의 (ii)에 의해 $W^{k+1} = W W^k = W^2 = W$이다.

**(6)의 증명.** (i) $v = w$이면 (3)에 의해 $vP = v$이고, $w$가 확률벡터이므로 성분의 합이 $1$이다. 거꾸로 두 조건이 성립하면 (1)에 의해 $vP = v$이고, (3)에 의해 $v = 1 \cdot w = w$이다.

(ii) (1)에 의해 $vP = v$이고, (3)에 의해 $v = sw$이다. 첫째 성분을 비교하면 $1 = s w_1$이다. (3)에 의해 $w_1 > 0$이므로, $s \le 0$이면 순서의 성질 (4)의 (iv)에 의해 $s w_1 \le 0$이 되어 $1 > 0$(순서의 성질 (5)의 (ii))에 어긋난다. 따라서 $s > 0$이고, $\tfrac{1}{s} v = \tfrac{1}{s}(sw) = w$이다.

**(7)의 증명.** (2)에 의해 모든 성분이 $\tfrac{1}{r}$인 행렬은 고정 확률벡터이고, (3)에 의해 고정 확률벡터는 $w$ 하나뿐이므로 그것이 $w$이다.
:::

## 예시와 반례

:::example[세 상태 행렬의 고정 확률벡터 계산]
$$
P = \begin{pmatrix} \tfrac{2}{5} & \tfrac{2}{5} & \tfrac{1}{5} \\ \tfrac{1}{5} & \tfrac{3}{5} & \tfrac{1}{5} \\ \tfrac{1}{5} & \tfrac{1}{5} & \tfrac{3}{5} \end{pmatrix}
$$
은 성분이 모두 양수인 전이행렬이므로 $q = 1$로 정칙 연쇄입니다. (6)의 (ii)를 쓰려고 $v = (1, v_2, v_3)$로 두고 $(vP)_1 = v_1$, $(vP)_2 = v_2$를 세우면
$$
\begin{aligned}
\tfrac{2}{5} + \tfrac{1}{5} v_2 + \tfrac{1}{5} v_3 &= 1, \\
\tfrac{2}{5} + \tfrac{3}{5} v_2 + \tfrac{1}{5} v_3 &= v_2
\end{aligned}
$$
입니다. 첫 식은 $v_2 + v_3 = 3$, 둘째 식은 $2 v_2 - v_3 = 2$이므로 $v_2 = \tfrac{5}{3}$, $v_3 = \tfrac{4}{3}$입니다. $s = 1 + \tfrac{5}{3} + \tfrac{4}{3} = 4$이므로
$$
w = \left( \tfrac{1}{4}, \tfrac{5}{12}, \tfrac{1}{3} \right)
$$
입니다. 쓰지 않은 셋째 식도 $(vP)_3 = \tfrac{1}{5} + \tfrac{1}{3} + \tfrac{4}{5} = \tfrac{4}{3} = v_3$으로 성립하며, 이것이 (1)이 말하는 것입니다.
:::

:::example[대칭이 아닌 이중확률행렬]
$$
P = \begin{pmatrix} \tfrac{1}{3} & \tfrac{2}{3} & 0 \\ 0 & \tfrac{1}{3} & \tfrac{2}{3} \\ \tfrac{2}{3} & 0 & \tfrac{1}{3} \end{pmatrix}
$$
은 행의 합과 열의 합이 모두 $1$이므로 이중확률행렬이지만, $p_{1,2} = \tfrac{2}{3}$이고 $p_{2,1} = 0$이므로 대칭은 아닙니다. 곱의 공식으로 $P^2$의 대각성분은 $\tfrac{1}{9}$, 나머지 성분은 $\tfrac{4}{9}$이므로 $P^2 > O$이고 $P$는 정칙 연쇄입니다. 따라서 (7)에 의해 $w = \left(\tfrac{1}{3}, \tfrac{1}{3}, \tfrac{1}{3}\right)$입니다. (2)의 뒷부분은 대칭이면 이중확률행렬이라는 한 방향만 말합니다.
:::

:::counterexample[단위행렬의 고정 확률벡터]
$P = I_2$이면 모든 $1 \times 2$ 행렬 $v$에서 $vP = v$이므로 모든 확률벡터가 고정 확률벡터입니다. 예를 들어 $(1, 0)$과 $\left(\tfrac{1}{2}, \tfrac{1}{2}\right)$이 둘 다 고정 확률벡터입니다. $I_2$는 $(1, 1)$ 성분이 $1$이므로 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (4)에 의해 정칙 연쇄가 아니고, (3)의 유일성은 정칙 연쇄라는 가정 없이는 성립하지 않을 수 있습니다. 고정 열벡터도 모든 $2 \times 1$ 행렬이므로 (4)의 결론도 깨집니다.
:::

## 확인 질문

:::check[성분의 합이 0 인 고정 행벡터는 무엇인가?]
$P$가 정칙 연쇄이면 (3)에 의해 $v = 0 \cdot w$이므로 영행렬뿐입니다. 정칙 연쇄의 고정 행벡터는 영행렬이 아니면 성분의 합도 $0$이 아니고, 그 합으로 나누면 $w$가 됩니다.
:::

:::check[(6)에서 v₁ = 1 로 두는 것은 왜 괜찮은가?]
(3)에 의해 $w_1 > 0$이므로 $v = \tfrac{1}{w_1} w$는 $v_1 = 1$이고 $vP = v$를 만족합니다. 그러니 $v_1 = 1$을 만족하는 해가 있고, (6)의 (ii)에 의해 어떤 해든 그 합으로 나누면 $w$입니다. $w_1$이 $0$일 수 있었다면 이 방법은 해를 놓칠 수 있었습니다.
:::

:::check[두 상태를 맞바꾸는 행렬의 고정 확률벡터는 하나뿐인가?]
그렇습니다. $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이면 $vP = (v_2, v_1)$이므로 $vP = v$는 $v_1 = v_2$이고, 확률벡터이면 $v = \left(\tfrac{1}{2}, \tfrac{1}{2}\right)$뿐입니다. [[examples-of-transition-matrices|전이행렬의 예]]의 (2)의 (iii)에 의해 $P^n$은 $I_2$이거나 $P$이고 둘 다 $0$인 성분이 있으므로 이 $P$는 정칙 연쇄가 아닙니다. 따라서 고정 확률벡터가 하나뿐이라고 정칙 연쇄인 것은 아닙니다. (3)은 정칙 연쇄이면 하나뿐이라는 한 방향만 말합니다.
:::
