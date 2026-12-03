---
title: 거듭제곱의 평균의 극한
title_en: Limit of the Averages of Powers
aliases: [크로웰의 등식, 거듭제곱의 평균, Crowell's identity, averages of powers of an ergodic chain, Cesàro limit of powers]
kind: theorem
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: 에르고딕 연쇄의 전이행렬 P 에서 Gₙ = P⁰ + ⋯ + Pⁿ⁻¹ 이 Gₙ(I − P + W) = I − Pⁿ + nW 를 만족한다는 크로웰의 등식으로 Gₙ − nW = (I − Pⁿ)Z 를 얻고, 그 성분이 n 에 상관없이 유계임을 보인다. 그래서 거듭제곱 Pⁿ 이 수렴하지 않아도 평균 (1/n)Gₙ 은 W 로 수렴하고, 정칙 연쇄에서는 wf = 0 인 f 에 대해 (P⁰ + ⋯ + Pᴺ)f 가 Zf 로 수렴한다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, invertible-matrix, mathematical-induction, finite-set, finite-sum-of-vectors, sum-over-a-finite-set, matrix, matrix-product, matrix-product-properties, power-of-linear-map, stochastic-matrix, sequence, limit-of-sequence, limit-of-matrix-sequence, accessible-states, ergodic-and-regular-chains, fixed-vector-of-a-regular-chain, fixed-vector-of-an-ergodic-chain, ergodic-fundamental-matrix]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.1절 Introduction, 연습문제 10 (p.414); 11.3절 Ergodic Markov Chains, 소절 Equilibrium, Theorem 11.11 과 그 뒤 문단 (p.438–439); 11.3절 연습문제 6 (p.443); 11.5절 Mean First Passage Time for Ergodic Chains, 연습문제 16 (p.468), 20, 21, 23 (p.469–470)
    checked: original
    note: "출처의 Theorem 11.11(p.438)은 에르고딕 연쇄에 대해 'Aₙ = (I + P + P² + ⋯ + Pⁿ)/(n + 1)' 로 두고 'Aₙ → W' 라고 진술하며, 'The following two theorems, which we will not prove here' 라고 하여 증명하지 않는다. 이 항목의 (4)의 둘째 문장이 그 꼴이고, 첫째 문장은 처음 n 개의 거듭제곱의 평균으로 쓴 것이다. 증명은 11.5절 연습문제 16(p.468, 'Crowell')이 시키는 길이다: 그 연습문제는 '(I + P + ⋯ + Pⁿ⁻¹)(I − P + W) = I − Pⁿ + nW' 를 보이고 이것에서 '(I + P + ⋯ + Pⁿ⁻¹)/n → W' 를 보이게 한다. 이 항목의 (1)이 그 등식이고, (2)는 그 등식에 오른쪽에서 Z 를 곱한 것, (3)은 그 결과가 유계라는 것이다. Theorem 11.11 뒤 문단(p.438–439)은 연쇄가 sᵢ 에서 출발할 때 Aₙ 의 (i, j) 성분이 '(X⁽⁰⁾ + X⁽¹⁾ + ⋯ + X⁽ⁿ⁾)/(n + 1)' 의 기댓값, 곧 'the expected proportion of times in state sⱼ in the first n steps' 라고 읽는다. 여기서 'the first n steps' 는 시각 0, …, n 의 n + 1 개 시각을 센다. 11.5절 연습문제 23(p.469–470)도 'the first n steps' 에 머문 횟수의 기댓값을 n 으로 나눈 것이 wⱼ 로 간다는 것을 보이게 하고, 힌트는 h = 0, …, n 의 합 p⁽⁰⁾ᵢⱼ + ⋯ + p⁽ⁿ⁾ᵢⱼ 이다. 이 항목의 (5)는 처음 분포 u 에서 그 극한을 시각 0, …, n − 1 의 n 개 시각으로 진술한 것이다. (6)은 11.5절 연습문제 20(p.469)이 정칙 연쇄와 wf = 0 인 f 에 대해 'g⁽ⁿ⁾ = (I + P + P² + ⋯ + Pⁿ)f' 와 'g⁽ⁿ⁾ → g with g = Zf' 를 보이게 하는 것과 같다. 예시 '가운데 상태를 거쳐 오가는 세 상태 연쇄의 거듭제곱의 평균' 은 11.3절 연습문제 6(p.443)이 a = b = 1 인 두 상태 연쇄에서 Pⁿ 은 수렴하지 않지만 'Aₙ = (I + P + P² + ⋯ + Pⁿ)/(n + 1)' 은 수렴함을 보이게 하는 것과 같은 발상이다. 반례 '맞바꾸는 두 상태 연쇄에서 진동하는 보상의 합' 의 행렬은 Example 11.16(p.433)의 행렬이다. 예시 '오즈의 날씨에서 쌓인 보상' 은 연습문제 20 의 보상 게임을 오즈의 날씨에 쓴 것이고, 11.5절 연습문제 21(p.469)도 연습문제 20 을 다른 연쇄(단순화한 Monopoly)에 쓰게 한다. 11.1절 연습문제 10(p.414)도 거듭제곱 Pⁿ(n = 1, …, N)의 평균 A_n 을 오즈의 날씨에서 Pⁿ 과 비교하게 한다. 확인 질문 '평균의 극한이 W 이면 거듭제곱도 W 로 가는가?' 는 11.3절 연습문제 6(p.443)과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 에렌페스트·되돌아오는 걸음·미로의 고정 벡터와 |D_n| ≤ 2K 를 다시 계산). 짝홀과 r = 1 경계에서 거짓이던 문장 2건과 표기 1건을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
전이행렬, 확률벡터, 줄여 쓴 성분 $u_j$, $(uP)_j$와 모든 성분이 $1$인 $r \times 1$ 행렬 $c_r$은 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 거듭제곱 $P^n$($n$은 $0$ 이상인 정수)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. $M_{r \times r}$의 원소의 열의 합은 [[finite-sum-of-vectors|벡터의 유한 합]]의 것이고, 유한집합 위의 합 $\sum_{d \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 행렬열, 0부터 번호가 붙은 행렬열과 그 수렴은 [[limit-of-matrix-sequence|행렬열의 극한]]의 것이고, 정칙 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이다. 아래에서 $r$은 자연수이고 $P$는 에르고딕 연쇄인 $r \times r$ 전이행렬이며, $w$와 $W = c_r w$는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1), (3)의 것, $Z$는 [[ergodic-fundamental-matrix|에르고딕 연쇄의 근본 행렬]]의 것이다.

$0$ 이상인 정수 $n$마다, $i$번째 항이 $P^{i-1}$인 $M_{r \times r}$의 길이 $n$인 열의 합을
$$
G_n = P^0 + P^1 + \cdots + P^{n-1}
$$
로 쓰고($G_0 = O$), $D_n = G_n - nW$로 둔다. 정수 $n$에 대하여 $\{0, \dots, n - 1\}$은 정수 $d$ 가운데 $0 \le d \le n - 1$인 것 전체의 집합이다($n = 0$이면 공집합).

1. (크로웰의 등식) $0$ 이상인 모든 정수 $n$에서 $G_{n+1} = G_n + P^n$이고
   $$
   \begin{aligned}
   G_n W &= nW, \\
   W G_n &= nW, \\
   G_n(I_r - P) &= I_r - P^n, \\
   (I_r - P)G_n &= I_r - P^n, \\
   G_n(I_r - P + W) &= I_r - P^n \\
   &\quad + nW
   \end{aligned}
   $$
   이다.
2. (평균과의 차) $0$ 이상인 모든 정수 $n$에서 $D_n = (I_r - P^n)Z$이다. 또 모든 상태 $k$, $l$과 모든 $1 \times r$ 확률벡터 $u$에서
   $$
   \begin{aligned}
   &(D_n)_{k,l} \\
   &\quad = \sum_{d \in \{0, \dots, n-1\}} \bigl( (P^d)_{k,l} - w_l \bigr), \\
   &(uD_n)_l \\
   &\quad = \sum_{d \in \{0, \dots, n-1\}} \bigl( (uP^d)_l - w_l \bigr)
   \end{aligned}
   $$
   이다.
3. (유계) 실수 $K$가 있어 모든 $k$, $l$에서 $|z_{k,l}| \le K$이다. 예를 들어 $K = \sum_{(k, l) \in \{1, \dots, r\}^2} |z_{k,l}|$가 그렇다. 그런 $K$에 대하여, $0$ 이상인 모든 정수 $n$, 모든 상태 $k$, $l$과 모든 $1 \times r$ 확률벡터 $u$에서
   $$
   \begin{aligned}
   |(D_n)_{k,l}| &\le 2K, \\
   |(uD_n)_l| &\le 2K
   \end{aligned}
   $$
   이다.
4. (평균의 극한) $n$번째 항이 $\tfrac{1}{n} G_n$인 행렬열은 $W$로 수렴한다. $n$번째 항이
   $$
   \begin{aligned}
   &\tfrac{1}{n+1} (P^0 + P^1 + \cdots + P^n) \\
   &\quad = \tfrac{1}{n+1} G_{n+1}
   \end{aligned}
   $$
   인 행렬열도 $W$로 수렴한다.
5. (출발 분포) $u$가 $1 \times r$ 확률벡터이고 $l$이 상태이면, $n$번째 항이
   $$
   \frac{1}{n} \sum_{d \in \{0, \dots, n-1\}} (uP^d)_l
   $$
   인 수열은 $w_l$로 수렴한다.
6. (정칙 연쇄에서 쌓인 보상) $P$가 정칙 연쇄이고 $f$가 $w_1 f_1 + \cdots + w_r f_r = 0$인 $r \times 1$ 행렬이면, $N$번째 항이 $G_{N+1} f$인 0부터 번호가 붙은 행렬열은 $Zf$로 수렴한다.
:::

:::english
Transition matrices, probability vectors, the abbreviated entries $u_j$, $(uP)_j$ and the $r \times 1$ matrix $c_r$ all of whose entries are $1$ are as in the entry on probability vectors and transition matrices, and the power $P^n$ ($n$ a nonnegative integer) is the matrix power of the entry on powers of linear maps and matrices. Sums of sequences in $M_{r \times r}$ are as in the entry on finite sums of vectors, and the sum $\sum_{d \in A}$ over a finite set is as in the entry on sums over a finite set. Matrix sequences, matrix sequences indexed from zero and their convergence are as in the entry on limits of matrix sequences, and regular chains are as in the entry on ergodic chains and regular chains. Below, $r$ is a natural number, $P$ is an $r \times r$ transition matrix that is an ergodic chain, $w$ and $W = c_r w$ are as in (1) and (3) of the entry on fixed vectors of an ergodic chain, and $Z$ is as in the entry on the fundamental matrix of an ergodic chain.

For each integer $n \ge 0$, write the sum of the sequence of length $n$ in $M_{r \times r}$ whose $i$th term is $P^{i-1}$ as
$$
G_n = P^0 + P^1 + \cdots + P^{n-1}
$$
($G_0 = O$), and let $D_n = G_n - nW$. For an integer $n$, $\{0, \dots, n - 1\}$ denotes the set of integers $d$ with $0 \le d \le n - 1$ (the empty set if $n = 0$).

1. (Crowell's identity) For every integer $n \ge 0$, $G_{n+1} = G_n + P^n$ and
   $$
   \begin{aligned}
   G_n W &= nW, \\
   W G_n &= nW, \\
   G_n(I_r - P) &= I_r - P^n, \\
   (I_r - P)G_n &= I_r - P^n, \\
   G_n(I_r - P + W) &= I_r - P^n \\
   &\quad + nW.
   \end{aligned}
   $$
2. (Difference from the average) For every integer $n \ge 0$, $D_n = (I_r - P^n)Z$. Moreover, for all states $k$, $l$ and every $1 \times r$ probability vector $u$,
   $$
   \begin{aligned}
   &(D_n)_{k,l} \\
   &\quad = \sum_{d \in \{0, \dots, n-1\}} \bigl( (P^d)_{k,l} - w_l \bigr), \\
   &(uD_n)_l \\
   &\quad = \sum_{d \in \{0, \dots, n-1\}} \bigl( (uP^d)_l - w_l \bigr).
   \end{aligned}
   $$
3. (Boundedness) There is a real number $K$ with $|z_{k,l}| \le K$ for all $k$, $l$; for example $K = \sum_{(k, l) \in \{1, \dots, r\}^2} |z_{k,l}|$. For any such $K$, every integer $n \ge 0$, all states $k$, $l$ and every $1 \times r$ probability vector $u$,
   $$
   \begin{aligned}
   |(D_n)_{k,l}| &\le 2K, \\
   |(uD_n)_l| &\le 2K.
   \end{aligned}
   $$
4. (Limit of the averages) The matrix sequence whose $n$th term is $\tfrac{1}{n} G_n$ converges to $W$. The matrix sequence whose $n$th term is
   $$
   \begin{aligned}
   &\tfrac{1}{n+1} (P^0 + P^1 + \cdots + P^n) \\
   &\quad = \tfrac{1}{n+1} G_{n+1}
   \end{aligned}
   $$
   also converges to $W$.
5. (Initial distributions) If $u$ is a $1 \times r$ probability vector and $l$ is a state, then the sequence whose $n$th term is
   $$
   \frac{1}{n} \sum_{d \in \{0, \dots, n-1\}} (uP^d)_l
   $$
   converges to $w_l$.
6. (Accumulated reward in a regular chain) If $P$ is a regular chain and $f$ is an $r \times 1$ matrix with $w_1 f_1 + \cdots + w_r f_r = 0$, then the matrix sequence indexed from zero whose $N$th term is $G_{N+1} f$ converges to $Zf$.
:::

## 직관

$\tfrac{1}{n} G_n$의 $(k, l)$ 성분은 $k$에서 출발한 연쇄가 시각 $0, \dots, n - 1$에 $l$에 있을 확률들의 평균입니다. 곧 처음 $n$개 시각 가운데 $l$에 머문 시각의 비율의 기댓값으로 읽을 수 있습니다. 박자가 있는 연쇄에서는 $P^n$ 자체가 짝수 시각과 홀수 시각에서 다른 값을 오가지만, 평균을 내면 그 오감이 상쇄되어 $W$로 갑니다.

핵심은 $D_n = G_n - nW$가 $n$에 상관없이 유계라는 것입니다((3)). $G_n$은 $n$에 비례해 자라는데, 그 자람이 정확히 $nW$이고 남는 부분 $(I_r - P^n)Z$는 $P^n$이 전이행렬이어서 크기가 묶여 있습니다. 그래서 $n$으로 나누면 남는 부분이 사라집니다. 정칙 연쇄에서는 $P^n \to W$이므로 $D_n$ 자체가 $(I_r - W)Z = Z - W$로 수렴하고, (6)은 그것을 $wf = 0$인 열 $f$에 곱한 것입니다.

## 증명

:::idea
(1)은 $G_{n+1} = G_n + P^n$을 쓰는 귀납법이고, (2)는 (1)의 마지막 등식에 오른쪽에서 $Z$를 곱한다. (3)은 $I_r - P^n$의 한 행의 성분의 절댓값의 합이 $2$ 이하라는 것이다. (4), (5), (6)은 (2), (3)을 행렬열의 극한에 넣는다.
:::

:::hint
$P^n W = W P^n = W$를 먼저 보이고, $G_{n+1} W$, $G_{n+1}(I_r - P)$를 $G_n$의 식으로 씁니다.
:::

:::proof
행렬의 덧셈·스칼라배와 같음은 [[matrix|행렬]]의 (1), (2), 곱의 성분은 [[matrix-product|행렬의 곱]]의 (2), 곱의 결합법칙·분배법칙·스칼라·단위행렬은 [[matrix-product-properties|행렬의 곱의 성질]]의 (1)–(4), 거듭제곱의 지수법칙은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)로 인용한다. $M_{r \times r}$, $M_{1 \times r}$은 행렬의 (1)에 의해 벡터공간이므로 덧셈과 뺄셈은 벡터공간의 계산으로 한다. [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]를 "고정 벡터의 ($k$)"처럼, [[ergodic-fundamental-matrix|에르고딕 연쇄의 근본 행렬]]을 "근본 행렬의 ($k$)"처럼, [[sum-over-a-finite-set|유한집합 위의 합]]을 "합의 ($k$)"처럼, [[limit-of-matrix-sequence|행렬열의 극한]]을 "행렬열의 ($k$)"처럼 인용한다. 고정 벡터의 (3)에 의해 $PW = WP = W$이고, 확률벡터 $u$에서 $uW = w$이며, $W = c_r w$의 $(k, l)$ 성분은 곱의 성분에 의해 $1 \cdot w_l = w_l$이다.

**(1)의 증명.** [[finite-sum-of-vectors|벡터의 유한 합]]의 정의에서 길이 $n + 1$인 열 $P^0, \dots, P^n$의 처음 $n$개가 이루는 열의 합은 $G_n$이므로 $G_{n+1} = G_n + P^n$이고, 길이 $0$인 열의 합은 영벡터이므로 $G_0 = O$이다.

먼저 $0$ 이상인 모든 정수 $n$에서 $P^n W = W P^n = W$이다. $n = 0$이면 $P^0 = I_r$이고, $P^n W = W$이면 $P^{n+1} W = (PP^n)W = P(P^n W) = PW = W$이며, 같은 방법으로 $WP^{n+1} = (WP^n)P = WP = W$이다([[mathematical-induction|수학적 귀납법]]).

이제 $n$에 대한 귀납법으로 처음 두 줄을 보인다. $n = 0$이면 $G_0 = O$이므로 네 변이 모두 $O = 0 \cdot W$이고, $O = I_r - I_r = I_r - P^0$이다. $n$에서 성립한다고 하자. 분배법칙에 의해
$$
\begin{aligned}
G_{n+1} W &= G_n W + P^n W \\
&= nW + W = (n + 1)W
\end{aligned}
$$
이고, 같은 방법으로 $W G_{n+1} = (n + 1)W$이다. 또
$$
\begin{aligned}
&G_{n+1}(I_r - P) \\
&\quad = G_n(I_r - P) + P^n(I_r - P) \\
&\quad = I_r - P^n + P^n - P^{n+1} \\
&\quad = I_r - P^{n+1}
\end{aligned}
$$
이고, $(I_r - P)G_{n+1}$도 $(I_r - P)P^n = P^n - P^{n+1}$을 써서 같은 계산으로 $I_r - P^{n+1}$이다. 마지막 줄은 분배법칙에 의해 $G_n(I_r - P + W) = G_n(I_r - P) + G_n W = I_r - P^n + nW$이다.

**(2)의 증명.** 근본 행렬의 정의에 의해 $(I_r - P + W)Z = I_r$이므로, (1)의 마지막 줄에 오른쪽에서 $Z$를 곱하면 결합법칙과 분배법칙에 의해
$$
\begin{aligned}
G_n &= (I_r - P^n + nW)Z \\
&= (I_r - P^n)Z + nWZ
\end{aligned}
$$
이다. 근본 행렬의 (2)에 의해 $WZ = W$이므로 $D_n = G_n - nW = (I_r - P^n)Z$이다.

성분의 식은 $n$에 대한 귀납법으로 보인다. (1)에 의해 $D_{n+1} = G_n + P^n - (n + 1)W = D_n + (P^n - W)$이므로 $(D_{n+1})_{k,l} = (D_n)_{k,l} + (P^n)_{k,l} - w_l$이고, 분배법칙과 $uW = w$에 의해 $uD_{n+1} = uD_n + uP^n - w$이므로 $(uD_{n+1})_l = (uD_n)_l + (uP^n)_l - w_l$이다. $n = 0$이면 $D_0 = O$, $uD_0 = O$이고 합의 (1)의 (ii)에 의해 빈 집합 위의 합은 $0$이다. $n$에서 성립하면, $\{0, \dots, n\}$은 서로소인 $\{0, \dots, n - 1\}$과 $\{n\}$의 합집합이므로 합의 (5)의 (i)과 (1)의 (iii)에 의해 $\{0, \dots, n\}$ 위의 합은 $\{0, \dots, n - 1\}$ 위의 합에 $d = n$인 항을 더한 것이고, 위의 두 식과 같다.

**(3)의 증명.** $A = \{1, \dots, r\}^2$는 합의 (7)에 의해 유한집합이다. $K = \sum_{(k, l) \in A} |z_{k,l}|$로 두면, $(k, l) \in A$마다 합의 (5)의 (iii)을 $E = \{(k, l)\}$에 쓰고(모든 항이 $0$ 이상) 합의 (1)의 (iii)을 쓰면 $|z_{k,l}| \le K$이다.

이제 $K$가 모든 $k$, $l$에서 $|z_{k,l}| \le K$인 실수이고 $E = I_r - P^n$이라 하자. (2)와 곱의 성분에 의해 $(D_n)_{k,l}$은 $q$번째 항이 $e_{k,q} z_{q,l}$인 길이 $r$인 실수의 열의 합이고, 합의 (2)의 (ii)에 의해 $\sum_{q \in \{1, \dots, r\}} e_{k,q} z_{q,l}$이다. [[stochastic-matrix|확률벡터와 전이행렬]]의 (2)에 의해 $I_r$과 $P^n$은 전이행렬이므로 그 성분은 $0$ 이상이다. $\delta_q = (I_r)_{k,q}$, $p_q = (P^n)_{k,q}$로 두면 $-(\delta_q + p_q) \le \delta_q - p_q \le \delta_q + p_q$이므로 [[absolute-value|절댓값]]의 (7)에 의해 $|e_{k,q}| \le \delta_q + p_q$이다. 합의 (4)의 (iii), 절댓값의 (4), $|z_{q,l}| \le K$와 [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iii), 합의 (4)의 (ii), (i)에 의해
$$
\begin{aligned}
|(D_n)_{k,l}| &\le \sum_{q} |e_{k,q}|\,|z_{q,l}| \\
&\le K \sum_{q} (\delta_q + p_q)
\end{aligned}
$$
이다(합은 $q \in \{1, \dots, r\}$ 위의 합). 전이행렬의 행의 합은 $1$이므로(확률벡터와 전이행렬의 (1)의 (i), 합의 (2)의 (ii)) 합의 (4)의 (i)에 의해 $\sum_q (\delta_q + p_q) = 1 + 1 = 2$이고, $|(D_n)_{k,l}| \le 2K$이다.

$u$가 확률벡터이면 곱의 성분과 합의 (2)의 (ii)에 의해 $(uD_n)_l = \sum_{k} u_k (D_n)_{k,l}$이다. $u_k \ge 0$이므로 $|u_k| = u_k$이고, 위와 같이
$$
\begin{aligned}
|(uD_n)_l| &\le \sum_k u_k \cdot 2K \\
&= 2K \sum_k u_k = 2K
\end{aligned}
$$
이다.

**(4)의 증명.** 자연수 $n$에서 $\tfrac{1}{n} G_n = \tfrac{1}{n} D_n + \tfrac{1}{n}(nW) = \tfrac{1}{n} D_n + W$이다. (3)에 의해 모든 $n$과 모든 $k$, $l$에서 $|(D_n)_{k,l}| \le 2K$이므로, 행렬열의 (4)에 의해 $n$번째 항이 $\tfrac{1}{n} D_n$인 행렬열은 $O$로 수렴한다. 행렬열의 (2)의 (v), (ii)에 의해 $n$번째 항이 $\tfrac{1}{n} G_n$인 행렬열은 $O + W = W$로 수렴한다. 행렬열의 (2)의 (v)를 $K = 1$로 쓰면 $n$번째 항이 $\tfrac{1}{n+1} G_{n+1}$인 행렬열도 $W$로 수렴한다. $G_{n+1}$은 길이 $n + 1$인 열 $P^0, \dots, P^n$의 합이다.

**(5)의 증명.** $i$에 $i - 1$을 대응시키는 함수는 $\{1, \dots, n\}$에서 $\{0, \dots, n - 1\}$로의 전단사이므로 $\{0, \dots, n - 1\}$은 원소를 $n$개 갖는 유한집합이다([[finite-set|유한집합]]의 정의). (2)와 합의 (4)의 (i), (iv)에 의해
$$
\begin{aligned}
(uG_n)_l &= (uD_n)_l + n w_l \\
&= \sum_{d \in \{0, \dots, n-1\}} (uP^d)_l
\end{aligned}
$$
이다. 행렬열의 (2)의 (iii)과 (4)에 의해 $n$번째 항이 $u\left(\tfrac{1}{n} G_n\right) = \tfrac{1}{n}(uG_n)$인 $1 \times r$ 행렬열은 $uW = w$로 수렴하고, 행렬열의 수렴의 정의에 의해 그 $(1, l)$ 성분 수열은 $w_l$로 수렴한다.

**(6)의 증명.** $N$을 $0$ 이상인 정수라 하자. (2)와 분배법칙에 의해
$$
\begin{aligned}
G_{N+1} f &= \bigl( D_{N+1} + (N + 1)W \bigr) f \\
&= (I_r - P^{N+1}) Z f \\
&\quad + (N + 1) W f
\end{aligned}
$$
이다. 고정 벡터의 (3)에 의해 $Wf = (w_1 f_1 + \cdots + w_r f_r) c_r = 0 \cdot c_r = O$이므로 $G_{N+1} f = Zf - P^{N+1} Zf$이다. $P$가 정칙 연쇄이므로 고정 벡터의 (4)에 의해 $(P^n)_{n \ge 0}$은 $W$로 수렴하고, 행렬열의 (2)의 (v)에 의해 $N$번째 항이 $P^{N+1}$인 0부터 번호가 붙은 행렬열도 $W$로 수렴한다. 행렬열의 (2)의 (iii)에 의해 $P^{N+1} Zf$는 $WZf$로 수렴하고, 근본 행렬의 (2)에 의해 $WZf = Wf = O$이다. 행렬열의 (2)의 (v), (ii)에 의해 $G_{N+1} f$는 $Zf - O = Zf$로 수렴한다.
:::

## 예시와 반례

:::example[가운데 상태를 거쳐 오가는 세 상태 연쇄의 거듭제곱의 평균]
$$
P = \begin{pmatrix} 0 & 1 & 0 \\ \tfrac{1}{3} & 0 & \tfrac{2}{3} \\ 0 & 1 & 0 \end{pmatrix}
$$
에서 $p_{1,2}$, $p_{2,1}$, $p_{2,3}$, $p_{3,2}$가 양수이므로 [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)와 그 (1), (2)에 의해 모든 상태에서 모든 상태로 갈 수 있고, $P$는 에르고딕 연쇄입니다. 곱의 공식으로 $\left(\tfrac{1}{6}, \tfrac{1}{2}, \tfrac{1}{3}\right)P = \left(\tfrac{1}{6}, \tfrac{1}{2}, \tfrac{1}{3}\right)$이므로 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)에 의해 $w = \left(\tfrac{1}{6}, \tfrac{1}{2}, \tfrac{1}{3}\right)$입니다. 곱의 공식으로 $P^3 = P$이므로 $P^1, P^3, P^5, \dots$은 모두 $P$이고 $P^2, P^4, \dots$은 모두 $P^2$입니다. 또 곱의 공식으로
$$
\begin{aligned}
P^2 &= \begin{pmatrix} \tfrac{1}{3} & 0 & \tfrac{2}{3} \\ 0 & 1 & 0 \\ \tfrac{1}{3} & 0 & \tfrac{2}{3} \end{pmatrix}, \\
\tfrac{1}{2}(P + P^2) &= \begin{pmatrix} \tfrac{1}{6} & \tfrac{1}{2} & \tfrac{1}{3} \\ \tfrac{1}{6} & \tfrac{1}{2} & \tfrac{1}{3} \\ \tfrac{1}{6} & \tfrac{1}{2} & \tfrac{1}{3} \end{pmatrix}
\end{aligned}
$$
이므로 $P + P^2 = 2W$입니다. (1)의 $G_{n+1} = G_n + P^n$을 차례로 쓰면 자연수 $k$에서
$$
\begin{aligned}
G_{2k} &= I_3 + kP + (k - 1)P^2, \\
G_{2k+1} &= I_3 + kP + kP^2
\end{aligned}
$$
이고, $D_{2k} = I_3 - P^2$, $D_{2k+1} = I_3 - W$입니다. 예를 들어 $D_{2k+1} = I_3 + k(P + P^2) - (2k + 1)W = I_3 + 2kW - (2k + 1)W = I_3 - W$입니다. $D_n$은 두 행렬을 오갈 뿐이어서 (3)처럼 유계이고, $\tfrac{1}{n} G_n = \tfrac{1}{n} D_n + W$는 $W$로 갑니다. 반면 $P^n$은 $P$와 $P^2$을 오가므로 수렴하지 않습니다.
:::

:::example[오즈의 날씨에서 쌓인 보상]
오즈의 날씨 $P$([[examples-of-transition-matrices|전이행렬의 예]]의 (1))는 정칙 연쇄이고 $w = \left(\tfrac{2}{5}, \tfrac{1}{5}, \tfrac{2}{5}\right)$입니다. 비 오는 날에 $1$을 받고 눈 오는 날에 $1$을 내는 보상 $f = (1, 0, -1)^T$는 $\tfrac{2}{5} \cdot 1 + \tfrac{1}{5} \cdot 0 + \tfrac{2}{5} \cdot (-1) = 0$을 만족합니다. $y = Zf$는 $(I_3 - P + W)y = f$의 해입니다. $I_3 - P + W$의 행은 $\left(\tfrac{9}{10}, -\tfrac{1}{20}, \tfrac{3}{20}\right)$, $\left(-\tfrac{1}{10}, \tfrac{6}{5}, -\tfrac{1}{10}\right)$, $\left(\tfrac{3}{20}, -\tfrac{1}{20}, \tfrac{9}{10}\right)$이고, $y = \left(\tfrac{4}{3}, 0, -\tfrac{4}{3}\right)^T$를 넣으면 $\tfrac{6}{5} - \tfrac{1}{5} = 1$, $-\tfrac{2}{15} + \tfrac{2}{15} = 0$, $\tfrac{1}{5} - \tfrac{6}{5} = -1$이 되어 $f$와 같습니다. $I_3 - P + W$는 가역이므로 $Zf = \left(\tfrac{4}{3}, 0, -\tfrac{4}{3}\right)^T$이고, (6)에 의해 비 오는 날에 출발하면 쌓인 보상의 기댓값은 $\tfrac{4}{3}$으로 갑니다.
:::

:::counterexample[맞바꾸는 두 상태 연쇄에서 진동하는 보상의 합]
$S = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 $s_{1,2} = s_{2,1} = 1 > 0$이므로 [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)와 그 (1)에 의해 에르고딕 연쇄입니다. $s_{1,2} = s_{2,1}$이므로 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 (2)에 의해 이중확률행렬이고, [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (6)에 의해 $w = \left(\tfrac{1}{2}, \tfrac{1}{2}\right)$입니다. $I_2 - S + W$의 행은 $\left(\tfrac{3}{2}, -\tfrac{1}{2}\right)$, $\left(-\tfrac{1}{2}, \tfrac{3}{2}\right)$이고, 곱해 보면 그 역행렬은 $Z = \begin{pmatrix} \tfrac{3}{4} & \tfrac{1}{4} \\ \tfrac{1}{4} & \tfrac{3}{4} \end{pmatrix}$입니다. $f = (1, -1)^T$는 $\tfrac{1}{2} - \tfrac{1}{2} = 0$을 만족하고 $Sf = -f$입니다. $S^2 = I_2$이므로 $S^h f$는 $h$가 짝수이면 $f$, 홀수이면 $-f$이고, $G_{N+1} f = G_N f + S^N f$는 $N = 0, 1, 2, 3, \dots$에서 $f, O, f, O, \dots$입니다. 첫째 성분이 $1$과 $0$을 오가므로 수렴하지 않습니다. $Zf = \left(\tfrac{1}{2}, -\tfrac{1}{2}\right)^T$는 두 값의 평균일 뿐입니다. $S^2 = I_2$에서 $S^n$은 $S$나 $I_2$이고 둘 다 $0$인 성분이 있으므로 $S$는 정칙 연쇄가 아니고, (6)의 가정이 성립하지 않습니다. 평균 $\tfrac{1}{n} G_n f$는 (4)에 의해 $Wf = O$로 갑니다.
:::

## 확인 질문

:::check[상태가 하나이면 G_n 과 D_n 은 무엇인가?]
$r = 1$이면 $P = I_1$, $W = I_1$이므로 $P^d = I_1$이고 $G_n = nI_1$, $D_n = nI_1 - nI_1 = O$입니다. 근본 행렬은 $Z = I_1$이고 $(I_1 - P^n)Z = O$이어서 (2)와 맞습니다.
:::

:::check[평균의 극한이 W 이면 거듭제곱도 W 로 가는가?]
그렇지 않을 수 있습니다. 예시 '가운데 상태를 거쳐 오가는 세 상태 연쇄의 거듭제곱의 평균'에서 $\tfrac{1}{n} G_n$은 $W$로 가지만 $P^n$은 $P$와 $P^2$을 오갑니다. $P$가 정칙 연쇄이면 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (4)에 의해 $P^n$도 $W$로 갑니다.
:::
