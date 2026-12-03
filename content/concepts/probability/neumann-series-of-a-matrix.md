---
title: 거듭제곱이 영행렬로 가는 행렬의 노이만 급수
title_en: Neumann Series of a Matrix Whose Powers Tend to Zero
aliases: [노이만 급수, 행렬의 기하급수, 망원 곱, Neumann series, geometric series of a matrix]
kind: theorem
field: probability
msc: ["15A09", "60J10"]
level: undergrad
summary: 정사각행렬 Q 의 거듭제곱이 영행렬로 수렴하면 I − Q 가 가역이고 행렬의 급수 I + Q + Q² + ⋯ 가 (I − Q)⁻¹ 로 수렴하며, Q 의 성분이 0 이상이면 (I − Q)⁻¹ 이 단위행렬 이상이라는 것을 증명한다. 그 바탕인 망원 곱 (I − Q)(I + Q + ⋯ + Qⁿ) = I − Qⁿ⁺¹ 은 아무 가정 없이 성립한다.
requires: [matrix, matrix-product, matrix-product-properties, power-of-linear-map, finite-sum-of-vectors, invertible-matrix, one-sided-inverse-of-square-matrix, matrix-vector-product, injective-iff-trivial-kernel, mathematical-induction, limit-of-matrix-sequence, stochastic-matrix, series-indexed-from-zero, geometric-sequence-limit, limit-of-sum-and-product, tail-of-a-sequence, real-number-arithmetic]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.2절 Absorbing Markov Chains, 소절 Probability of Absorption 의 Theorem 11.3 (p.417), 소절 The Fundamental Matrix 의 Theorem 11.4 와 그 증명 (p.418), Definition 11.3 (p.419), 연습문제 21, 22 (p.426); 11.3절 Theorem 11.8 (p.435), 연습문제 1 (p.442)
    checked: original
    note: "출처의 Theorem 11.4(p.418)는 흡수 연쇄의 Q 에 대해 'the matrix I − Q has an inverse N and N = I + Q + Q^2 + · · ·' 라고 하고, 증명의 앞부분이 이 항목의 (1), (2), (4)의 길이다: (I − Q)x = 0 이면 x = Q^n x 이고 Q^n → 0 이므로 x = 0, 그리고 (I − Q)(I + Q + Q^2 + · · · + Q^n) = I − Q^{n+1} 의 양변에 N 을 곱해 n 을 키운다. 출처는 Q^n → 0 을 Theorem 11.3(p.417)에서 흡수 연쇄의 성질로 얻는다. 이 항목은 그것을 가정으로 두고 아무 정사각행렬 Q 에 대해 진술했으며, 망원 곱 (4)는 가정 없이 진술했다. 출처의 'x' 는 열벡터이고 'Q^n x → 0' 은 극한을 정의 없이 쓴 것이다. 이 항목은 x 를 모든 열에 둔 행렬 X 를 만들어 행렬열의 극한으로 바꾸었다. 출처의 Definition 11.3(p.419)은 N 의 성분 n_ij 를 일시 상태 s_j 에 머무는 횟수의 기댓값으로 읽는다. 이 항목의 (3)은 Q ≥ O 일 때 그 성분이 0 이상이고 대각성분이 1 이상이라는 것을 행렬의 부등식으로 증명한 것이다. 이름 '노이만 급수'(Neumann series)는 출처에 나오지 않는다(검색어 'Neumann' 은 von Neumann 에 관한 1장(p.10–11)과 3장 연습문제 26(p.116), 색인에만 걸린다). 11.2절 연습문제 21(p.426)은 행의 합이 1 보다 작은 0 이상인 행렬 Q 로 w^(n) = u + uQ + ⋯ + uQ^{n−1} 을 두고 w^(n) 이 수렴한다는 것과 극한을 u 로 계산하는 법을 묻고, 연습문제 22(c)(p.426)는 Q 가 흡수 연쇄의 Q 이면 x = xQ + d 를 모든 d 에 대해 풀 수 있다는 것을 보이라고 한다. 둘 다 이 항목의 (1), (2)를 행벡터에 쓰는 문제다. 반례 '전이행렬에서는 I − P 가 가역이 아니다' 의 Pc_r = c_r 는 출처 Theorem 11.8 의 (b)(p.435)의 'Pc = c' 와 같고, 그 반례의 예의 P 는 11.3절 연습문제 1(a)(p.442)의 행렬과 같다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 이름의 부정 주장('stochastic' 은 참고문헌 1건)을 출처 전체에서 다시 찾고, Hefferon 원본 경로를 커밋 a8f619d 의 파일과 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
행렬, 성분, $M_{r \times r}$, 덧셈과 스칼라배, 영행렬 $O$, 단위행렬 $I_r$는 [[matrix|행렬]]의 것이고, 곱은 [[matrix-product|행렬의 곱]], 거듭제곱 $Q^k$($k$는 $0$ 이상인 정수)는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱, 가역과 역행렬 $A^{-1}$은 [[invertible-matrix|가역행렬]]의 것이다. 행렬열의 수렴, 0부터 번호가 붙은 행렬열, 행렬의 급수와 그 부분합 $Q^0 + Q^1 + \cdots + Q^N$, 급수의 합 $\sum_{n=0}^{\infty}$는 [[limit-of-matrix-sequence|행렬열의 극한]]의 것이고, 성분별 순서 $\le$, $\ge O$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이다. $r$은 자연수이고 $Q$는 $r \times r$ 행렬이다. $0$ 이상인 정수 $N$에 대하여 부분합 $Q^0 + Q^1 + \cdots + Q^N$($i$번째 항이 $Q^{i-1}$인 길이 $N + 1$인 열의 합)을 $I_r + Q + \cdots + Q^N$으로도 쓴다. $N = 0$이면 이것은 $I_r$이다.

1. (가역) 0부터 번호가 붙은 행렬열 $(Q^n)_{n \ge 0}$이 $O$로 수렴하면 $I_r - Q$는 가역이다.
2. (노이만 급수) $(Q^n)_{n \ge 0}$이 $O$로 수렴하면, $0$ 이상인 모든 정수 $N$에서
   $$
   \begin{aligned}
   &I_r + Q + \cdots + Q^N \\
   &\quad = (I_r - Q)^{-1}(I_r - Q^{N+1})
   \end{aligned}
   $$
   이고, 행렬의 급수 $\sum_{n=0}^{\infty} Q^n$은 수렴하며
   $$
   \sum_{n=0}^{\infty} Q^n = (I_r - Q)^{-1}
   $$
   이다. 곧 모든 $i, j \in \{1, \dots, r\}$에서 $n$에서의 값이 $(Q^n)_{i,j}$인 0부터 번호가 붙은 수열의 급수가 수렴하고, 그 합은 $(I_r - Q)^{-1}$의 $(i, j)$ 성분이다.
3. (성분이 $0$ 이상인 경우) $(Q^n)_{n \ge 0}$이 $O$로 수렴하고 $Q \ge O$이면, $0$ 이상인 모든 정수 $N$에서
   $$
   \begin{aligned}
   O &\le I_r + Q + \cdots + Q^N \\
   &\le (I_r - Q)^{-1}
   \end{aligned}
   $$
   이다. 특히($N = 0$) $(I_r - Q)^{-1} \ge I_r \ge O$이다.
4. (망원 곱) 모든 $r \times r$ 행렬 $Q$와 $0$ 이상인 모든 정수 $N$에서
   $$
   \begin{aligned}
   &(I_r - Q)(I_r + Q + \cdots + Q^N) \\
   &\quad = I_r - Q^{N+1}, \\
   &(I_r + Q + \cdots + Q^N)(I_r - Q) \\
   &\quad = I_r - Q^{N+1}
   \end{aligned}
   $$
   이다. 이 (4)에는 $(Q^n)_{n \ge 0}$에 대한 가정이 없다.
:::

:::english
Matrices, entries, $M_{r \times r}$, addition and scalar multiplication, the zero matrix $O$, and the identity matrix $I_r$ are as in the entry on matrices; products are as in the entry on the matrix product, the power $Q^k$ ($k$ a nonnegative integer) is the matrix power of the entry on powers of linear maps and matrices, and invertibility and the inverse $A^{-1}$ are as in the entry on invertible matrices. Convergence of sequences of matrices, sequences of matrices indexed from zero, series of matrices with their partial sums $Q^0 + Q^1 + \cdots + Q^N$, and the sum $\sum_{n=0}^{\infty}$ are as in the entry on limits of sequences of matrices, and the entrywise order $\le$, $\ge O$ is as in the entry on probability vectors and transition matrices. Let $r$ be a natural number and $Q$ an $r \times r$ matrix. For a nonnegative integer $N$, the partial sum $Q^0 + Q^1 + \cdots + Q^N$ (the sum of the sequence of length $N + 1$ whose $i$th term is $Q^{i-1}$) is also written $I_r + Q + \cdots + Q^N$. For $N = 0$ it is $I_r$.

1. (Invertibility) If the sequence of matrices indexed from zero $(Q^n)_{n \ge 0}$ converges to $O$, then $I_r - Q$ is invertible.
2. (Neumann series) If $(Q^n)_{n \ge 0}$ converges to $O$, then for every nonnegative integer $N$
   $$
   \begin{aligned}
   &I_r + Q + \cdots + Q^N \\
   &\quad = (I_r - Q)^{-1}(I_r - Q^{N+1}),
   \end{aligned}
   $$
   the series of matrices $\sum_{n=0}^{\infty} Q^n$ converges, and
   $$
   \sum_{n=0}^{\infty} Q^n = (I_r - Q)^{-1}.
   $$
   That is, for all $i, j \in \{1, \dots, r\}$ the series of the sequence indexed from zero whose value at $n$ is $(Q^n)_{i,j}$ converges, and its sum is the $(i, j)$ entry of $(I_r - Q)^{-1}$.
3. (Nonnegative case) If $(Q^n)_{n \ge 0}$ converges to $O$ and $Q \ge O$, then for every nonnegative integer $N$
   $$
   \begin{aligned}
   O &\le I_r + Q + \cdots + Q^N \\
   &\le (I_r - Q)^{-1}.
   \end{aligned}
   $$
   In particular ($N = 0$), $(I_r - Q)^{-1} \ge I_r \ge O$.
4. (Telescoping product) For every $r \times r$ matrix $Q$ and every nonnegative integer $N$,
   $$
   \begin{aligned}
   &(I_r - Q)(I_r + Q + \cdots + Q^N) \\
   &\quad = I_r - Q^{N+1}, \\
   &(I_r + Q + \cdots + Q^N)(I_r - Q) \\
   &\quad = I_r - Q^{N+1}.
   \end{aligned}
   $$
   Statement (4) makes no assumption on $(Q^n)_{n \ge 0}$.
:::

## 직관

실수 $q$에 대한 등비급수 $1 + q + q^2 + \cdots = \frac{1}{1 - q}$를 행렬로 옮긴 것입니다. 실수에서 이 등식을 받치는 것은 두 가지입니다. 하나는 $(1 - q)(1 + q + \cdots + q^N) = 1 - q^{N+1}$이라는 망원 곱이고, 다른 하나는 $|q| < 1$일 때 $q^{N+1} \to 0$이라는 것입니다. 행렬에서도 같습니다. 망원 곱 (4)는 곱을 펼치면 가운데 항들이 둘씩 지워지는 계산이어서 어떤 정사각행렬에서도 성립하고, "$|q| < 1$"의 자리를 "$Q^n$이 $O$로 간다"는 가정이 차지합니다.

행렬에서는 나눗셈이 없으므로 $\frac{1}{1 - q}$ 대신 역행렬 $(I_r - Q)^{-1}$이 있는지부터 보여야 합니다((1)). 가정이 쓰이는 곳은 이것입니다. $(I_r - Q)x = 0$이면 $x = Qx = Q^2x = \cdots$이므로 $x$는 $Q$를 거듭 곱해도 변하지 않는데, $Q^n$이 $O$로 가면 $Q^nx$도 $0$으로 가야 하므로 $x = 0$입니다. 역행렬이 있으면 망원 곱의 양변에 그것을 곱해 부분합을 $(I_r - Q)^{-1}(I_r - Q^{N+1})$로 쓸 수 있고, 여기서 다시 가정으로 $Q^{N+1}$을 지우면 (2)가 나옵니다.

예를 들어 저금통에 매일 넣는 돈이 몇 개의 통장으로 나뉘어 옮겨 가는데, 하루가 지날 때마다 통장 $i$의 돈 가운데 $q_{i,j}$의 몫이 통장 $j$로 가고 나머지는 빠져나간다고 합시다. 오늘 넣은 $1$이 $n$일 뒤 어디에 얼마나 남는지가 $Q^n$의 행이고, 매일 $1$씩 넣어 쌓인 양이 부분합입니다. 빠져나가는 몫이 있어서 $Q^n$이 $O$로 가면 쌓인 양은 끝없이 커지지 않고 $(I_r - Q)^{-1}$의 행으로 다가갑니다. 몫이 $0$ 이상이면 쌓인 양은 $0$ 이상이고, 쌓인 양이 다가가는 $(I_r - Q)^{-1}$은 쌓인 양보다 작지 않으며 첫날 넣은 몫 $I_r$ 이상입니다((3)). 이 비유는 $Q \ge O$인 경우에만 맞습니다.

## 증명

:::idea
망원 곱 (4)는 귀납법으로 얻는다. $(I_r - Q)$의 핵이 $0$뿐이라는 것은, 그 핵의 벡터를 모든 열에 둔 행렬 $X$가 $Q^nX = X$를 만족하는데 $Q^nX$가 $O$로 간다는 것에서 나온다. 역행렬을 망원 곱에 곱하고 극한을 취하면 급수의 합이 나온다.
:::

:::hint
$S_N = I_r + Q + \cdots + Q^N$으로 두면 $S_{N+1} = S_N + Q^{N+1}$입니다. $(I_r - Q)Q^{N+1}$을 분배법칙과 거듭제곱의 지수법칙으로 계산해 보세요.
:::

:::hint
$(I_r - Q)x = 0$인 $x \in \mathbb{R}^r$가 있으면 모든 열이 $x$인 행렬 $X$에 대하여 $(I_r - Q)X = O$입니다. 그러면 모든 $n$에서 $Q^nX$는 무엇입니까? 행렬열 $(Q^nX)$의 극한을 두 가지로 구해 보세요.
:::

:::proof
$S_N = I_r + Q + \cdots + Q^N$으로 둔다($N \ge 0$). [[finite-sum-of-vectors|벡터의 유한 합]]의 정의와 (H0)에 의해 $S_0 = Q^0 = I_r$이고, 길이 $N + 2$인 열의 처음 $N + 1$개가 $S_N$의 열이므로 $S_{N+1} = S_N + Q^{N+1}$이다. $M_{r \times r}$은 [[matrix|행렬]]의 (1)에 의해 벡터공간이므로, 행렬의 덧셈과 뺄셈은 벡터공간의 계산 법칙대로 정리한다. 곱의 결합법칙·분배법칙·스칼라·단위행렬은 [[matrix-product-properties|행렬의 곱의 성질]]의 (1)–(4)이다. 거듭제곱에 관해서는 정의 $Q^{k+1} = Q^kQ$와 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)의 $Q^1 = Q$, $Q^{k+1} = QQ^k$를 쓴다.

**(4)의 증명.** $N$에 대한 [[mathematical-induction|수학적 귀납법]]이다. 먼저 임의의 $r \times r$ 행렬 $X$에 대하여, 행렬의 곱의 성질의 (2), (3), (4)에 의해
$$
\begin{aligned}
(I_r - Q)X &= I_rX + (-1)(QX) \\
&= X - QX, \\
X(I_r - Q) &= X - XQ
\end{aligned}
$$
이다($I_r - Q = I_r + (-1)Q$). $N = 0$이면 $(I_r - Q)S_0 = (I_r - Q)I_r = I_r - Q = I_r - Q^1$이고, 같은 방법으로 $S_0(I_r - Q) = I_r - Q^1$이다. $N$에서 두 등식이 성립한다고 하자. 분배법칙과 위의 식에 의해
$$
\begin{aligned}
&(I_r - Q)S_{N+1} \\
&\quad = (I_r - Q)S_N + (I_r - Q)Q^{N+1} \\
&\quad = (I_r - Q^{N+1}) \\
&\qquad + (Q^{N+1} - QQ^{N+1}) \\
&\quad = I_r - Q^{N+2}
\end{aligned}
$$
이다. 마지막 줄에서 $QQ^{N+1} = Q^{N+2}$를 썼다. 오른쪽에서 곱한 것도 같은 계산이고, 그때는 $Q^{N+1}Q = Q^{N+2}$(거듭제곱의 정의)를 쓴다.

**(1)의 증명.** [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)에 의해 $T_{I_r - Q}$는 선형사상이다. 그 핵이 $\{0\}$임을 보이자. $x \in \mathbb{R}^r$이고 $(I_r - Q)x = 0$이라 하자. 행렬의 (4)에 의해 모든 열이 $x$인 $r \times r$ 행렬 $X$가 있다. [[matrix-product|행렬의 곱]]의 정의에 의해 $(I_r - Q)X$의 $k$번째 열은 $(I_r - Q)x = 0$이고 $O$의 $k$번째 열도 $0$이므로, 행렬의 (3)에 의해 $(I_r - Q)X = O$이다. 위의 식에 의해 $X - QX = O$, 곧 $QX = X$이다. 그러면 $0$ 이상인 모든 정수 $n$에서 $Q^nX = X$이다. $n = 0$이면 $I_rX = X$이고, $Q^nX = X$이면 $Q^{n+1}X = (QQ^n)X = Q(Q^nX) = QX = X$이기 때문이다.

이제 행렬열 $(Q^nX)_{n \ge 1}$을 두 가지로 본다. 모든 항이 $X$이므로 [[limit-of-matrix-sequence|행렬열의 극한]]의 (2)의 (v)에 의해 $X$로 수렴한다. 한편 가정에 의해 $(Q^n)_{n \ge 1}$은 $O$로 수렴하므로 행렬열의 극한의 (2)의 (iii)에 의해 $(Q^nX)_{n \ge 1}$은 $OX$로 수렴하고, $OX$의 성분은 $0 \cdot x_{1,k} + \cdots + 0 \cdot x_{r,k} = 0$이므로([[real-number-arithmetic|실수의 계산 법칙]]의 (K9)와 벡터의 유한 합의 (H5)) $OX = O$이다. 행렬열의 극한의 (1)에 의해 $X = O$이고, $x$는 $X$의 첫째 열이므로 $x = 0$이다. 따라서 $T_{I_r - Q}$의 핵은 $\{0\}$이고 [[injective-iff-trivial-kernel|단사와 핵]]의 (1)에 의해 $T_{I_r - Q}$는 단사이다. [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (라)에서 (가)로 가는 동치에 의해 $I_r - Q$는 가역이다.

**(2)의 증명.** (1)에 의해 $G = (I_r - Q)^{-1}$이 있고 $G(I_r - Q) = I_r$이다. (4)의 첫 등식의 양변에 왼쪽에서 $G$를 곱하면 결합법칙에 의해
$$
\begin{aligned}
S_N &= I_rS_N = G(I_r - Q)S_N \\
&= G(I_r - Q^{N+1}) = G - GQ^{N+1}
\end{aligned}
$$
이다. 가정에 의해 $(Q^n)_{n \ge 0}$이 $O$로 수렴하므로 행렬열의 극한의 (2)의 (v)에 의해 $N$번째 항이 $Q^{N+1}$인 행렬열이 $O$로 수렴하고, (2)의 (iii)에 의해 $N$번째 항이 $GQ^{N+1}$인 행렬열은 $GO = O$로 수렴한다. (2)의 (ii)와 (v)에 의해 $(S_N)_{N \ge 1}$은 $G - O = G$로 수렴한다. 행렬의 급수의 정의에 의해 $\sum_{n=0}^{\infty} Q^n$은 수렴하고 그 합은 $G$이다. 성분으로 쓴 문장은 행렬열의 극한의 (3)의 (ii)이다.

**(3)의 증명.** $Q \ge O$이면 [[stochastic-matrix|확률벡터와 전이행렬]]의 (4)의 (ii)에 의해 모든 $n \ge 0$에서 $Q^n \ge O$이다. $S_N \ge O$를 귀납법으로 보인다. $S_0 = I_r \ge O$이고, $S_N \ge O$이면 같은 항목의 (4)의 (iii)에 의해 $S_{N+1} = S_N + Q^{N+1} \ge O + O = O$이다. (2)에 의해 $(S_N)_{N \ge 1}$은 $G$로 수렴하므로 행렬열의 극한의 (5)의 (ii)에 의해 $G \ge O$이다. 그러면 (2)의 첫 등식에서 $G - S_N = GQ^{N+1}$이고, $G \ge O$, $Q^{N+1} \ge O$이므로 확률벡터와 전이행렬의 (4)의 (ii)에 의해 $G - S_N \ge O$, 곧 (4)의 (iii)에 의해 $S_N \le G$이다. $N = 0$이면 $S_0 = I_r$이므로 $I_r \le G$이다.
:::

## 예시와 반례

:::example[성분이 모두 1/4 인 2 × 2 행렬]
$Q = \begin{pmatrix} \tfrac{1}{4} & \tfrac{1}{4} \\ \tfrac{1}{4} & \tfrac{1}{4} \end{pmatrix}$이면 성분마다 곱해 $Q^2 = \tfrac{1}{2}Q$입니다. 귀납법으로 모든 자연수 $n$에서 $Q^n = (\tfrac{1}{2})^{n-1}Q$입니다($Q^{n+1} = Q^nQ = (\tfrac{1}{2})^{n-1}Q^2 = (\tfrac{1}{2})^nQ$). 그래서 $Q^n$의 모든 성분은 $\tfrac{1}{4}(\tfrac{1}{2})^{n-1} = \tfrac{1}{2}(\tfrac{1}{2})^n$이고, [[geometric-sequence-limit|등비수열의 극한]]의 (1)과 [[limit-of-sum-and-product|극한의 합과 곱]]의 (5)에 의해 $0$으로 수렴합니다. 곧 $(Q^n)_{n \ge 0}$은 $O$로 수렴합니다.
$$
\begin{aligned}
I_2 - Q &= \begin{pmatrix} \tfrac{3}{4} & -\tfrac{1}{4} \\ -\tfrac{1}{4} & \tfrac{3}{4} \end{pmatrix}, \\
G &= \begin{pmatrix} \tfrac{3}{2} & \tfrac{1}{2} \\ \tfrac{1}{2} & \tfrac{3}{2} \end{pmatrix}
\end{aligned}
$$
로 두면 성분마다 곱해 $(I_2 - Q)G = I_2$이므로 [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (1)에 의해 $(I_2 - Q)^{-1} = G$입니다. (2)에 의해 $\sum_{n=0}^{\infty} Q^n = G$이고, (3)대로 $G \ge I_2$입니다. 성분으로 확인하면 $(1, 2)$ 성분의 급수는 $0 + \sum_{n=1}^{\infty} \tfrac{1}{2}(\tfrac{1}{2})^n = \tfrac{1}{2}$로 $G$의 $(1, 2)$ 성분과 같습니다.
:::

:::counterexample[전이행렬에서는 I − P 가 가역이 아니다]
$P$가 $r \times r$ 전이행렬이면 [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (i)에 의해 $Pc_r = c_r$이므로 $(I_r - P)c_r = c_r - c_r = O$입니다. $I_r - P$가 가역이라면 $c_r = (I_r - P)^{-1}(I_r - P)c_r = (I_r - P)^{-1}O = O$가 되어 $c_r$의 성분이 $1$이라는 것과 어긋나므로, $I_r - P$는 가역이 아닙니다. 따라서 (1)에 의해 어떤 전이행렬도 $(P^n)_{n \ge 0}$이 $O$로 수렴하지 않습니다. 예를 들어 $P = \begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{2} \\ \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}$는 모든 자연수 $n$에서 $P^n = P$여서 $P$로 수렴하고, 노이만 급수의 부분합 $I_2 + P + \cdots + P^N = I_2 + NP$의 $(1, 2)$ 성분 $\tfrac{N}{2}$는 끝없이 커집니다.
:::

:::counterexample[I − Q 가 가역이어도 급수가 발산하는 행렬]
$Q = 2I_2$이면 $I_2 - Q = -I_2$는 자기 자신이 역행렬이어서 가역입니다. 그러나 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (iv)에 의해 $Q^n = 2^nI_2$이고, [[series-indexed-from-zero]]의 (13)의 (i)에 의해 부분합의 $(1, 1)$ 성분은 $\sum_{n=0}^{N} 2^n = 2^{N+1} - 1$입니다. 이 수열이 수렴한다면 [[limit-of-sum-and-product|극한의 합과 곱]]의 (5)에 의해 $1$을 더한 수열, 곧 $(2^n)$의 $1$-꼬리도 수렴하고 [[tail-of-a-sequence|수열의 꼬리]]의 (2)에 의해 $(2^n)$도 수렴할 텐데, [[geometric-sequence-limit|등비수열의 극한]]의 (3)에 의해 $(2^n)$은 발산합니다. 그래서 급수는 발산하고, 같은 이유로 $(Q^n)_{n \ge 0}$도 $O$로 수렴하지 않습니다. (1)의 역은 성립하지 않고, (2)에는 $I_r - Q$가 가역이라는 것보다 강한 가정이 필요합니다. 망원 곱 (4)는 여기서도 $(-I_2)(2^{N+1} - 1)I_2 = (1 - 2^{N+1})I_2 = I_2 - Q^{N+1}$로 성립합니다.
:::

## 확인 질문

:::check[$Q^2 = O$이면 $(I_r - Q)^{-1}$은 무엇인가?]
$I_r + Q$입니다. (4)를 $N = 1$에 쓰면 $(I_r - Q)(I_r + Q) = I_r - Q^2 = I_r$이고 $(I_r + Q)(I_r - Q) = I_r$이므로, 역행렬의 정의에 의해 $(I_r - Q)^{-1} = I_r + Q$입니다. 이 경우 $Q^n = O$($n \ge 2$)이므로 가정도 성립하고, (2)의 급수는 둘째 항까지만 $O$가 아닙니다. 예를 들어 $Q = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이면 $(I_2 - Q)^{-1} = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$입니다.
:::

:::check[r = 1 이면 (2)는 무엇을 말하는가?]
$Q$가 성분이 $q$인 $1 \times 1$ 행렬이면, 곱의 성분 $(Q^{n+1})_{1,1} = (Q^n)_{1,1}\,q$를 써서 귀납법으로 $Q^n$이 성분이 $q^n$인 $1 \times 1$ 행렬임을 압니다. [[geometric-sequence-limit|등비수열의 극한]]에 의해 $(q^n)$이 $0$으로 수렴하는 것은 정확히 $|q| < 1$일 때입니다($q = 1$이면 $1$로 수렴하고 그 밖에는 발산합니다). 이때 (2)는 $(I_1 - Q)^{-1}$이 성분이 $\frac{1}{1 - q}$인 $1 \times 1$ 행렬이고 $\sum_{n=0}^{\infty} q^n = \frac{1}{1 - q}$라는 것, 곧 [[series-indexed-from-zero]]의 (13)의 (ii)의 등비급수입니다.
:::
