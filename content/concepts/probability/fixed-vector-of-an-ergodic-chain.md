---
title: 에르고딕 연쇄의 고정 벡터
title_en: Fixed Vectors of an Ergodic Chain
aliases: [에르고딕 연쇄의 고정 확률벡터, fixed probability vector of an ergodic chain, stationary distribution of an ergodic chain]
kind: theorem
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: 에르고딕 연쇄는 고정 확률벡터 w 를 하나만 가지고 그 성분은 모두 양수이며, 고정 행벡터는 w 의 배수, 고정 열벡터는 성분이 모두 같은 열이라는 것을 머뭇거리는 연쇄를 거쳐 증명한다. 모든 행이 w 인 행렬 W 에 대해 PW = WP = W 이고, 머뭇거리는 연쇄의 거듭제곱은 W 로 수렴하며, w 는 정칙 연쇄와 같은 방법으로 구할 수 있다.
requires: [real-number-arithmetic, order-properties-of-reals, mathematical-induction, finite-sum-of-vectors, matrix, matrix-product, matrix-product-properties, power-of-linear-map, stochastic-matrix, limit-of-matrix-sequence, limit-of-sequence, accessible-states, examples-of-transition-matrices, ergodic-and-regular-chains, limit-theorem-for-regular-chains, fixed-vector-of-a-regular-chain, lazy-version-of-a-chain]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.3절 Ergodic Markov Chains, 소절 Equilibrium, Theorem 11.10 과 그 증명, Theorem 11.11 뒤 문단 (p.438); 소절 Examples of Ergodic Chains, Example 11.22 (p.440–441); 11.3절 연습문제 6, 8, 9, 12 (p.443), 29 (p.445–447), 31, 32 (p.447); 11.4절 연습문제 3, 4 (p.451); 11.5절 Corollary 11.1 (p.456), 연습문제 22 (p.469)
    checked: original
    note: "출처의 Theorem 11.10(p.438)은 에르고딕 연쇄에 대해 'there is a unique probability vector w such that wP = w and w is strictly positive. Any row vector such that vP = v is a multiple of w. Any column vector x such that Px = x is a constant vector' 라고 진술하고, 증명은 'the fact that, if P is an ergodic transition matrix, then P̄ = (1/2)I + (1/2)P is a regular transition matrix with the same fixed vectors (see Exercises 25–28)' 에서 따른다고만 적는다. 이 항목의 (1), (2)는 그 진술이고, 증명은 그 길을 머뭇거리는 연쇄 항목의 (4), (5)와 정칙 연쇄의 고정 벡터 항목의 (3), (4)로 채운 것이다. (2)의 배수의 상수가 성분의 합과 w_1x_1 + ⋯ + w_rx_r 이라는 것은 이 항목이 적었다. 출처는 성분이 양수라는 것을 11.5절 Corollary 11.1(p.456)로 다시 진술하고 그 증명을 평균 귀환 시간 r_i = 1/w_i 가 유한하다는 것으로 하며, 11.3절 연습문제 32(p.447)는 'if w_i = 0 and p_ji > 0 then w_j = 0' 을 거쳐 같은 결론을 보이게 하고, 연습문제 31(p.447)은 고정 열벡터가 상수라는 것을 최댓값의 논법으로 보이게 한다('Alternate proof of Theorem 11.8'). (4)의 머뭇거리는 연쇄의 거듭제곱의 극한은 Theorem 11.10 의 증명이 쓰는 P̄ 에 정칙 연쇄의 극한 정리를 쓴 것이다. (5)는 Theorem 11.11 뒤 문단(p.438)의 'we can use the same techniques that were used for regular chains to solve for this fixed vector' 를 진술로 적은 것이다(그 문단은 고정 확률벡터가 하나뿐이라는 근거를 'Theorem 11.8 states' 로 적는다). (3)의 PW = W 와 W^k = W 는 11.5절 연습문제 22(p.469)가 정칙 연쇄에 대해 'PW = W, and W^k = W for all positive integers k' 를 보이게 하는 것을 에르고딕 연쇄로 옮긴 것이다. (6)은 11.3절 연습문제 9(p.443)의 'Interpret these results for ergodic chains' 를 에르고딕 연쇄에 대해 진술한 것이다. 예시 '가운데 상태를 거쳐 오가는 세 상태 연쇄의 고정 확률벡터' 의 행렬은 양 끝에서 가운데로 되돌아오는 걸음이고, 11.3절 연습문제 12(p.443)의 양 끝에서 되돌아오는 술 취한 사람의 걸음(상태 다섯)과 같은 발상이다. 반례 '거듭제곱이 수렴하지 않는 세 상태 에르고딕 연쇄' 는 11.3절 연습문제 6(p.443)이 a = b = 1 인 2 × 2 행렬에서 'P^n does not tend to a limit' 을 보이게 하는 것과 같은 발상이다. 반례 '양 끝에 머무는 세 상태' 는 11.3절 연습문제 8(p.443)이 고정 확률벡터가 둘 이상인 3 × 3 행렬(1행 (1, 0, 0), 3행 (0, 0, 1))을 보이게 하는 것, 11.4절 연습문제 3(p.451)이 그와 같은 꼴의 행렬에서 일차독립인 고정 벡터 둘을 찾게 하는 것과 같은 발상이다. 확인 질문 '성분이 3, 1, 2 인 고정 행벡터가 있으면 w 는 무엇인가?' 는 Example 11.22(p.441)가 고정 벡터 x = (2 3 2 3 4 3 2 3 2) 를 찾아 성분의 합으로 나눠 w 를 얻는 것과 같은 발상이고, 연습문제 29(p.445–447)의 Engle 의 방법도 정수 성분의 고정 벡터를 구한다. 확인 질문 '고정 열벡터의 첫째 성분이 5 이면 나머지 성분은 무엇인가?' 의 둘째 부분(에르고딕 연쇄가 아닌 D 의 고정 열벡터)은 11.4절 연습문제 4(p.451)가 연습문제 3 의 행렬의 고정 열벡터 전체를 묻는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 고친 직관 문장의 경계 예(행이 (1, 0), (1/3, 2/3) 인 행렬의 고정 확률벡터가 하나뿐임)와 (3)의 m ≥ r − 1 을 표본 확인했다."
added: 2026-12-03
---

:::statement
전이행렬, 확률벡터, 모든 성분이 $1$인 $r \times 1$ 행렬 $c_r$, 줄여 쓴 성분 $u_j$, $x_k$와 성분별 순서 $> O$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 거듭제곱 $P^n$($n$은 $0$ 이상인 정수)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱, 0부터 번호가 붙은 행렬열의 수렴은 [[limit-of-matrix-sequence|행렬열의 극한]]의 것이다. 에르고딕 연쇄와 정칙 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이고, 고정 행벡터, 고정 열벡터, 고정 확률벡터와 이중확률행렬은 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 것이다. 정칙 연쇄의 극한 행렬은 [[limit-theorem-for-regular-chains|정칙 연쇄의 극한 정리]]의 (4)의 것이고, 머뭇거리는 연쇄 $\bar{P}$는 [[lazy-version-of-a-chain|머뭇거리는 연쇄]]의 것이다. 아래에서 $r$은 자연수이고 $P$는 에르고딕 연쇄인 $r \times r$ 전이행렬이다.

1. (하나뿐인 고정 확률벡터) $P$의 고정 확률벡터는 정확히 하나 있다. 그것을 $w$로 쓴다. $w > O$이다.
2. (고정 벡터) $v$가 $P$의 고정 행벡터이면 $v = (v_1 + \cdots + v_r)w$이다. $x$가 $P$의 고정 열벡터이면
   $$
   x = (w_1 x_1 + \cdots + w_r x_r) c_r
   $$
   이다. 곧 고정 열벡터는 성분이 모두 같은 열이다.
3. (행렬 $W$) $W = c_r w$, 곧 모든 행이 $w$인 $r \times r$ 행렬로 둔다. $W$는 전이행렬이고, $PW = WP = W$이며, 모든 자연수 $k$에서 $W^k = W$이다. 또 $Wc_r = c_r$, $wW = w$이고, 모든 $1 \times r$ 행렬 $u$와 $r \times 1$ 행렬 $x$에서
   $$
   \begin{aligned}
   uW &= (u_1 + \cdots + u_r) w, \\
   Wx &= (w_1 x_1 + \cdots + w_r x_r) c_r
   \end{aligned}
   $$
   이다. 특히 $u$가 확률벡터이면 $uW = w$이다.
4. (머뭇거리는 연쇄와 정칙 연쇄) 0부터 번호가 붙은 행렬열 $(\bar{P}^n)_{n \ge 0}$은 $W$로 수렴한다. 곧 $W$는 정칙 연쇄 $\bar{P}$의 극한 행렬이다. $P$가 정칙 연쇄이면 $P$의 극한 행렬은 $W$이고 그 행은 $w$이다.
5. (계산) $v$가 $1 \times r$ 행렬이라 하자.
   - (i) $v = w$인 것은 정확히 $1 \le j \le r - 1$인 모든 $j$에서 $(vP)_j = v_j$이고 $v_1 + \cdots + v_r = 1$일 때이다.
   - (ii) $1 \le j \le r - 1$인 모든 $j$에서 $(vP)_j = v_j$이고 $v_1 = 1$이면, $s = v_1 + \cdots + v_r$은 양수이고 $w = \tfrac{1}{s} v$이다.
6. (이중확률행렬) $P$가 이중확률행렬이면 모든 $j$에서 $w_j = \tfrac{1}{r}$이다.
:::

:::english
Transition matrices, probability vectors, the $r \times 1$ matrix $c_r$ all of whose entries are $1$, the abbreviated entries $u_j$, $x_k$ and the entrywise order $> O$ are as in the entry on probability vectors and transition matrices; the power $P^n$ ($n$ a nonnegative integer) is the matrix power of the entry on powers of linear maps and matrices, and convergence of matrix sequences indexed from zero is as in the entry on limits of matrix sequences. Ergodic and regular chains are as in the entry on ergodic chains and regular chains, and fixed row vectors, fixed column vectors, fixed probability vectors and doubly stochastic matrices are as in the entry on fixed vectors of a regular chain. The limiting matrix of a regular chain is as in (4) of the limit theorem for regular chains, and the lazy chain $\bar{P}$ is as in the entry on the lazy version of a chain. Below, $r$ is a natural number and $P$ is an $r \times r$ transition matrix that is an ergodic chain.

1. (A unique fixed probability vector) $P$ has exactly one fixed probability vector. We denote it by $w$. Then $w > O$.
2. (Fixed vectors) If $v$ is a fixed row vector of $P$, then $v = (v_1 + \cdots + v_r)w$. If $x$ is a fixed column vector of $P$, then
   $$
   x = (w_1 x_1 + \cdots + w_r x_r) c_r;
   $$
   that is, a fixed column vector has all its entries equal.
3. (The matrix $W$) Let $W = c_r w$, the $r \times r$ matrix all of whose rows are $w$. Then $W$ is a transition matrix, $PW = WP = W$, and $W^k = W$ for every natural number $k$. Moreover $Wc_r = c_r$ and $wW = w$, and for every $1 \times r$ matrix $u$ and every $r \times 1$ matrix $x$
   $$
   \begin{aligned}
   uW &= (u_1 + \cdots + u_r) w, \\
   Wx &= (w_1 x_1 + \cdots + w_r x_r) c_r.
   \end{aligned}
   $$
   In particular, $uW = w$ if $u$ is a probability vector.
4. (The lazy chain and regular chains) The matrix sequence $(\bar{P}^n)_{n \ge 0}$ indexed from zero converges to $W$; that is, $W$ is the limiting matrix of the regular chain $\bar{P}$. If $P$ is a regular chain, then the limiting matrix of $P$ is $W$ and its row is $w$.
5. (Computation) Let $v$ be a $1 \times r$ matrix.
   - (i) $v = w$ exactly when $(vP)_j = v_j$ for every $j$ with $1 \le j \le r - 1$ and $v_1 + \cdots + v_r = 1$.
   - (ii) If $(vP)_j = v_j$ for every $j$ with $1 \le j \le r - 1$ and $v_1 = 1$, then $s = v_1 + \cdots + v_r$ is positive and $w = \tfrac{1}{s} v$.
6. (Doubly stochastic matrices) If $P$ is doubly stochastic, then $w_j = \tfrac{1}{r}$ for every $j$.
:::

## 직관

정칙 연쇄에서는 고정 확률벡터 $w$를 거듭제곱의 극한으로 얻었습니다. 에르고딕 연쇄는 박자 때문에 거듭제곱이 수렴하지 않을 수 있으므로(아래 반례) 그 길을 그대로 쓸 수 없습니다. 대신 [[lazy-version-of-a-chain|머뭇거리는 연쇄]] $\bar{P}$를 씁니다. 매 단계 반은 머무는 연쇄는 박자가 없어 정칙 연쇄이고, 머무는 것은 평형을 바꾸지 않으므로 $\bar{P}$와 $P$의 평형은 같습니다. 그래서 정칙 연쇄에서 얻은 고정 벡터의 성질((1), (2))이 에르고딕 연쇄로 옮겨 옵니다.

$w > O$는 "오래 지켜보면 어느 상태에도 자리가 있다"는 뜻입니다. 모든 상태끼리 갈 수 있으면 어느 상태도 평형에서 빈자리일 수 없습니다. 다른 상태로 나갈 수 없는 상태가 있으면 평형이 그 상태 하나에 모일 수 있어, 성분에 $0$이 있는 고정 확률벡터가 생깁니다. 양 끝에 머무는 걸음처럼 그런 상태가 둘이면 고정 확률벡터도 여럿입니다(아래 반례).

모든 행이 $w$인 $W$는 정칙 연쇄의 극한 행렬과 같은 대수 성질 $PW = WP = W$, $W^2 = W$를 갖습니다((3)). 이것은 극한을 쓰지 않고 $wP = w$, $Pc_r = c_r$와 $w$의 성분의 합이 $1$이라는 것만으로 나옵니다. 다만 에르고딕 연쇄의 거듭제곱 $P^n$이 $W$로 간다는 보장은 없고, (4)가 보장하는 것은 머뭇거리는 연쇄의 거듭제곱이 $W$로 간다는 것입니다.

## 증명

:::idea
$\bar{P}$는 정칙 연쇄이고 $P$와 고정 벡터가 같다. 정칙 연쇄의 고정 벡터 항목을 $\bar{P}$에 쓰고, 그 결론을 고정 벡터가 같다는 것으로 $P$에 옮긴다. (3)은 결합법칙과 $wP = w$, $Pc_r = c_r$만 쓴다.
:::

:::hint
$\bar{P}$의 극한 행렬의 행을 $w'$이라 하고, $w'$이 $P$의 고정 확률벡터이며 $P$의 고정 확률벡터는 모두 $w'$이라는 것을 보입니다.
:::

:::proof
행렬의 같음은 [[matrix|행렬]]의 (2), 곱의 성분은 [[matrix-product|행렬의 곱]]의 (2), 곱의 결합법칙·스칼라·단위행렬은 [[matrix-product-properties|행렬의 곱의 성질]]의 (1), (3), (4)로 인용한다. 실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]]과 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로 인용한다.

**$1 \times 1$ 행렬과의 곱.** $t$가 실수이고 $T$가 성분이 $t$인 $1 \times 1$ 행렬이라 하자. $1 \times r$ 행렬 $u$에 대하여 $Tu$의 $(1, j)$ 성분은 곱의 성분에 의해 길이 $1$인 열 $t u_j$의 합이고, [[finite-sum-of-vectors|벡터의 유한 합]]의 (H0)에 의해 $t u_j$이다. 따라서 행렬의 (1), (2)에 의해 $Tu = tu$이다. 같은 계산으로 $r \times 1$ 행렬 $y$에 대하여 $yT$의 $(i, 1)$ 성분은 $y_i t$이고, (K1)에 의해 $yT = ty$이다. [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (ii)와 곱의 성분에 의해 $uc_r$은 성분이 $u_1 + \cdots + u_r$인 $1 \times 1$ 행렬이고, $wx$는 성분이 $w_1 x_1 + \cdots + w_r x_r$인 $1 \times 1$ 행렬이다. 또 $c_r u$의 $(i, j)$ 성분은 길이 $1$인 열의 합 $1 \cdot u_j = u_j$이므로, 두 $1 \times r$ 행렬 $u$, $u'$에서 $c_r u = c_r u'$이면 첫째 행을 비교하여 $u = u'$이다.

**(1)의 증명.** [[lazy-version-of-a-chain|머뭇거리는 연쇄]]의 (4)에 의해 $\bar{P}$는 정칙 연쇄인 $r \times r$ 전이행렬이다. [[limit-theorem-for-regular-chains|정칙 연쇄의 극한 정리]]의 (4)를 $\bar{P}$에 써서 $\bar{P}$의 극한 행렬을 $c_r w'$($w'$은 $1 \times r$ 확률벡터)로 둔다. [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 (3)을 $\bar{P}$에 쓰면 $w'\bar{P} = w'$이고, $\bar{P}$의 모든 고정 행벡터 $v$는 $v = (v_1 + \cdots + v_r)w'$이며, $w' > O$이다.

머뭇거리는 연쇄의 (5)에 의해 $w'\bar{P} = w'$에서 $w'P = w'$이므로 $w'$은 $P$의 고정 확률벡터이다. $v$가 $P$의 고정 확률벡터이면 같은 (5)에 의해 $v\bar{P} = v$이므로 $v = (v_1 + \cdots + v_r)w' = 1 \cdot w' = w'$이다. 따라서 $P$의 고정 확률벡터는 $w'$ 하나뿐이다. $w = w'$이고, $w > O$이다.

**(2)의 증명.** $v$가 $P$의 고정 행벡터이면 머뭇거리는 연쇄의 (5)에 의해 $\bar{P}$의 고정 행벡터이므로, (1)의 증명의 첫 문단에 의해 $v = (v_1 + \cdots + v_r)w$이다. $x$가 $P$의 고정 열벡터이면 같은 (5)에 의해 $\bar{P}x = x$이고, 정칙 연쇄의 고정 벡터의 (4)를 $\bar{P}$와 그 극한 행렬의 행 $w' = w$에 쓰면 $x = (w_1 x_1 + \cdots + w_r x_r) c_r$이다.

**(3)의 증명.** [[examples-of-transition-matrices|전이행렬의 예]]의 (3)의 (i)에 의해 $W = c_r w$는 전이행렬이다. 확률벡터와 전이행렬의 (1)의 (i)에 의해 $Pc_r = c_r$이고, $w$가 확률벡터이므로 그 (1)의 (ii)에 의해 $wc_r = I_1$이다. 결합법칙과 단위행렬에 의해
$$
\begin{aligned}
PW &= (Pc_r)w = c_r w = W, \\
WP &= c_r(wP) = c_r w = W, \\
Wc_r &= c_r(wc_r) = c_r I_1 = c_r, \\
wW &= (wc_r)w = I_1 w = w
\end{aligned}
$$
이다. $W^2 = W(c_r w) = (Wc_r)w = c_r w = W$이다. 자연수 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $W^k = W$이다. [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $W^1 = W$이고, $W^k = W$이면 $W^{k+1} = W^k W = WW = W^2 = W$이다. 마지막으로 결합법칙과 위의 "$1 \times 1$ 행렬과의 곱"에 의해 $uW = (uc_r)w = (u_1 + \cdots + u_r)w$이고 $Wx = c_r(wx) = (w_1 x_1 + \cdots + w_r x_r) c_r$이다. $u$가 확률벡터이면 $u_1 + \cdots + u_r = 1$이므로 $uW = 1 \cdot w = w$이다.

**(4)의 증명.** (1)의 증명에서 $\bar{P}$의 극한 행렬은 $c_r w' = c_r w = W$이므로, 정칙 연쇄의 극한 정리의 (4)에 의해 $(\bar{P}^n)_{n \ge 0}$은 $W$로 수렴한다. $P$가 정칙 연쇄이면 $P$의 극한 행렬을 $c_r w''$으로 둘 때, 정칙 연쇄의 고정 벡터의 (3)에 의해 $w''$은 $P$의 고정 확률벡터이므로 (1)에 의해 $w'' = w$이고, $P$의 극한 행렬은 $c_r w = W$이다.

**(5)의 증명.** (i) $v = w$이면 (1)에 의해 $vP = v$이므로 모든 $j$에서 $(vP)_j = v_j$이고, $w$가 확률벡터이므로 $v_1 + \cdots + v_r = 1$이다. 거꾸로 두 조건이 성립하면 정칙 연쇄의 고정 벡터의 (1)에 의해 $vP = v$이고, (2)에 의해 $v = 1 \cdot w = w$이다.

(ii) 정칙 연쇄의 고정 벡터의 (1)에 의해 $vP = v$이고, (2)에 의해 $v = sw$이다. 첫째 성분을 비교하면 $1 = s w_1$이다. (1)에 의해 $w_1 > 0$이다. $s \le 0$이면 순서의 성질 (4)의 (iii)과 (K9)에 의해 $s w_1 \le 0 \cdot w_1 = 0$이 되어 $0 < 1$(순서의 성질 (5)의 (ii))과 순서의 성질 (1)의 (i)에 어긋난다. 따라서 순서의 성질 (1)의 (iii)에 의해 $s > 0$이고, $s \ne 0$이므로 $\tfrac{1}{s} v = \tfrac{1}{s}(sw) = w$이다.

**(6)의 증명.** 정칙 연쇄의 고정 벡터의 (2)에 의해 모든 성분이 $\tfrac{1}{r}$인 $1 \times r$ 행렬은 $P$의 고정 확률벡터이고, (1)에 의해 고정 확률벡터는 $w$ 하나뿐이므로 그것이 $w$이다.
:::

## 예시와 반례

:::example[가운데 상태를 거쳐 오가는 세 상태 연쇄의 고정 확률벡터]
$$
P = \begin{pmatrix} 0 & 1 & 0 \\ \tfrac{1}{3} & 0 & \tfrac{2}{3} \\ 0 & 1 & 0 \end{pmatrix}
$$
은 성분이 $0$ 이상이고 행의 합이 모두 $1$인 전이행렬입니다. $p_{1,2}$, $p_{2,1}$, $p_{2,3}$, $p_{3,2}$가 양수이므로 [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)에 의해 $1$과 $2$, $2$와 $3$ 사이를 두 방향으로 갈 수 있고, 그 (2)를 이어 쓰면 $1$과 $3$ 사이도 두 방향으로 갈 수 있습니다(같은 상태끼리는 그 (1)). 곧 $P$는 에르고딕 연쇄입니다.

(5)의 (ii)를 쓰려고 $v = (1, v_2, v_3)$로 두고 $(vP)_1 = v_1$, $(vP)_2 = v_2$를 세우면
$$
\tfrac{1}{3} v_2 = 1, \qquad 1 + v_3 = v_2
$$
이므로 $v_2 = 3$, $v_3 = 2$입니다. $s = 1 + 3 + 2 = 6$이므로
$$
w = \left( \tfrac{1}{6}, \tfrac{1}{2}, \tfrac{1}{3} \right)
$$
입니다. 쓰지 않은 셋째 식도 $(vP)_3 = \tfrac{2}{3} \cdot 3 = 2 = v_3$으로 성립합니다. (2)에 의해 $P$의 고정 열벡터는 성분이 모두 같은 열뿐입니다.
:::

:::counterexample[거듭제곱이 수렴하지 않는 세 상태 에르고딕 연쇄]
앞 예시의 $P$에서 곱의 공식으로
$$
\begin{aligned}
P^2 &= \begin{pmatrix} \tfrac{1}{3} & 0 & \tfrac{2}{3} \\ 0 & 1 & 0 \\ \tfrac{1}{3} & 0 & \tfrac{2}{3} \end{pmatrix}, \\
P^3 &= P
\end{aligned}
$$
입니다. $0$ 이상인 정수 $k$에 대한 귀납법으로 $P^{2k+1} = P$입니다. $k = 0$이면 $P^1 = P$이고, $P^{2k+1} = P$이면 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $P^{2k+3} = P^{2k+1} P^2 = P P^2 = P^3 = P$입니다. 따라서 자연수 $k$에서 $P^{2k} = P^{2k-1} P = PP = P^2$입니다. 그래서 $(P^n)_{1,1}$은 $n$이 홀수이면 $0$, $n$이 짝수인 자연수이면 $\tfrac{1}{3}$입니다.

$(P^n)_{n \ge 0}$이 어떤 행렬 $L$로 수렴한다고 하면 [[limit-of-matrix-sequence|행렬열의 극한]]의 정의에 의해 $n$번째 항이 $(P^n)_{1,1}$인 수열이 $l_{1,1}$로 수렴합니다. [[limit-of-sequence|수열의 극한]]의 (1)을 $\varepsilon = \tfrac{1}{6}$으로 쓰면 자연수 $M$이 있어 $M$ 이상인 모든 $n$에서 $l_{1,1} - \tfrac{1}{6} < (P^n)_{1,1} < l_{1,1} + \tfrac{1}{6}$입니다. $M$ 이상인 홀수 $n$에서는 $l_{1,1} - \tfrac{1}{6} < 0$, 곧 $l_{1,1} < \tfrac{1}{6}$이고, $M$ 이상인 짝수 $n$에서는 $\tfrac{1}{3} < l_{1,1} + \tfrac{1}{6}$, 곧 $\tfrac{1}{6} < l_{1,1}$이어서 둘이 어긋납니다. 따라서 $P^n$은 수렴하지 않고, 특히 (3)의 $W$로 수렴하지 않습니다. 반면 (4)에 의해 머뭇거리는 연쇄의 거듭제곱 $\bar{P}^n$은 모든 행이 $\left(\tfrac{1}{6}, \tfrac{1}{2}, \tfrac{1}{3}\right)$인 $W$로 수렴합니다.
:::

:::counterexample[양 끝에 머무는 세 상태]
$$
D = \begin{pmatrix} 1 & 0 & 0 \\ \tfrac{1}{2} & 0 & \tfrac{1}{2} \\ 0 & 0 & 1 \end{pmatrix}
$$
은 $d_{1,1} = 1$이고 $r = 3$이므로 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (4)에 의해 에르고딕 연쇄가 아닙니다. $0 \le t \le 1$인 실수 $t$마다 $v = (t, 0, 1 - t)$는 확률벡터이고, 곱의 공식으로 $vD = (t + 0, 0, 0 + (1 - t)) = v$이므로 고정 확률벡터입니다. 그래서 고정 확률벡터가 하나뿐이지 않고, $(1, 0, 0)$처럼 성분에 $0$이 있는 것도 있습니다. 또 $x = (1, \tfrac{1}{2}, 0)^T$는 $Dx = (1, \tfrac{1}{2} + 0, 0)^T = x$이므로 성분이 모두 같지 않은 고정 열벡터입니다. (1), (2)에는 에르고딕 연쇄라는 가정이 쓰입니다.
:::

## 확인 질문

:::check[성분이 3, 1, 2 인 고정 행벡터가 있으면 w 는 무엇인가?]
$P$가 에르고딕 연쇄이고 $v = (3, 1, 2)$가 고정 행벡터이면 (2)에 의해 $v = (3 + 1 + 2)w = 6w$이므로 $w = \tfrac{1}{6} v = \left(\tfrac{1}{2}, \tfrac{1}{6}, \tfrac{1}{3}\right)$입니다. 고정 행벡터 하나를 찾으면 성분의 합으로 나누기만 하면 됩니다.
:::

:::check[고정 열벡터의 첫째 성분이 5 이면 나머지 성분은 무엇인가?]
$P$가 에르고딕 연쇄이면 (2)에 의해 고정 열벡터 $x$는 어떤 실수 $a$에 대하여 $x = a c_r$이므로 모든 성분이 $a$입니다. 첫째 성분이 $5$이면 $a = 5$이고 $x = 5 c_r$, 곧 모든 성분이 $5$입니다. 에르고딕 연쇄가 아니면 그렇지 않을 수 있습니다. 위 반례의 $D$에서 $x = (1, \tfrac{1}{2}, 0)^T$의 첫째 성분 $1$과 셋째 성분 $0$은 다릅니다.
:::
