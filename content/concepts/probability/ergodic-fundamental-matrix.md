---
title: 에르고딕 연쇄의 근본 행렬
title_en: Fundamental Matrix of an Ergodic Chain
aliases: [에르고딕 연쇄의 근본 행렬 Z, fundamental matrix of an ergodic chain, fundamental matrix]
kind: theorem
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: 에르고딕 연쇄의 전이행렬 P 와 모든 행이 고정 확률벡터 w 인 행렬 W 에 대해 I − P + W 가 가역임을 증명하고, 그 역행렬 Z 를 근본 행렬이라 한다. Zc = c, wZ = w, Z(I − P) = (I − P)Z = I − W, WZ = ZW = W 이고, (P − W)ⁿ = Pⁿ − W 이며, 정칙 연쇄이면 Z 는 급수 Σ(P − W)ⁿ 의 합이다.
requires: [real-number-arithmetic, mathematical-induction, finite-sum-of-vectors, matrix, matrix-product, matrix-product-properties, matrix-vector-product, invertible-matrix, injective-iff-trivial-kernel, one-sided-inverse-of-square-matrix, power-of-linear-map, stochastic-matrix, limit-of-sequence, limit-of-matrix-sequence, neumann-series-of-a-matrix, examples-of-transition-matrices, ergodic-and-regular-chains, fixed-vector-of-a-regular-chain, fixed-vector-of-an-ergodic-chain]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.5절 Mean First Passage Time for Ergodic Chains, 소절 Fundamental Matrix (p.456–458), Proposition 11.1 과 그 증명 (p.457–458), Example 11.26 (p.458); 소절 Using the Fundamental Matrix to Calculate the Mean First Passage Matrix, Lemma 11.2 와 그 증명 (p.458–459); 11.5절 연습문제 1 (p.466), 22 (p.469)
    checked: original
    note: "출처는 소절 Fundamental Matrix(p.456–457)에서 정칙 연쇄에 대해 급수 I + (P − W) + (P² − W) + ⋯ 를 생각하고, 'PW = W, and W^k = W for all positive integers k'(연습문제 22 로 둔다)를 써서 (P − W)ⁿ 을 이항정리로 전개해 '(P − W)ⁿ = Pⁿ − W, for all n ≥ 1' 을 얻는다. 이 항목의 (3)은 그 등식이고, 이 항목은 이항정리 대신 WP = W 와 W² = W 를 쓰는 귀납으로 증명하며 정칙 연쇄라는 가정 없이 에르고딕 연쇄 전체에서 진술한다. 출처는 이어서 'Since the nth term in this series is equal to Pⁿ − W, the nth term goes to 0 as n goes to infinity. This is sufficient to show that this series converges, and sums to the inverse of the matrix I − P + W' 라고 쓰는데(p.457), 항이 0 으로 간다는 것만으로는 급수가 수렴하지 않는다. 이 항목의 (4)는 거듭제곱이 영행렬로 가는 행렬의 노이만 급수 항목의 (2)를 Q = P − W 에 써서 수렴과 합을 함께 얻는다. (1)은 Proposition 11.1(p.457)의 'the matrix I − P + W has an inverse' 이고, 증명은 출처와 같은 길(왼쪽에 w 를 곱해 wx = 0, 고정 열벡터는 상수, w > O)이다. 출처의 증명은 '(I − P)x = 0' 으로 넘어갈 때 Wx = (wx)c = 0 이라는 단계를 적지 않는다. 출처는 Proposition 11.1 뒤 문단(p.458)에서 그 역행렬을 'the fundamental matrix for the ergodic chain' 이라 하고 Z 로 쓴다. (2)의 Zc = c, wZ = w, Z(I − P) = I − W 는 Lemma 11.2(p.458–459)이고, (I − P)Z = I − W, WZ = ZW = W 는 이 항목이 덧붙였다. 예시 '오즈의 날씨의 근본 행렬' 은 Example 11.26(p.458)의 I − P + W 와 Z 와 같다. 11.5절 연습문제 1(p.466)도 2 × 2 전이행렬의 Z 를 구하게 한다. 반례 '맞바꾸는 두 상태 연쇄에서 진동하는 급수' 의 행렬은 Example 11.16(p.433)의 행렬이다. 확인 질문 '에르고딕 연쇄의 근본 행렬의 성분은 모두 0 이상인가?' 의 z_{1,3} = −14/75 는 Example 11.26(p.458)의 Z 의 성분이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 에렌페스트·되돌아오는 걸음·미로의 고정 벡터와 |D_n| ≤ 2K 를 다시 계산). 짝홀과 r = 1 경계에서 거짓이던 문장 2건과 표기 1건을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
전이행렬, 확률벡터, 모든 성분이 $1$인 $r \times 1$ 행렬 $c_r$, 줄여 쓴 성분 $u_j$와 성분별 순서 $> O$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 가역과 역행렬 $A^{-1}$은 [[invertible-matrix|가역행렬]]의 것이며, 거듭제곱 $A^n$($n$은 $0$ 이상인 정수)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. 0부터 번호가 붙은 행렬열의 수렴과 행렬의 급수의 합 $\sum_{n=0}^{\infty}$는 [[limit-of-matrix-sequence|행렬열의 극한]]의 것이다. 에르고딕 연쇄와 정칙 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이고, 고정 열벡터는 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 것이다. 아래에서 $r$은 자연수이고 $P$는 에르고딕 연쇄인 $r \times r$ 전이행렬이며, $w$와 $W = c_r w$는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1), (3)의 것이다.

1. (가역) $I_r - P + W$는 가역이다. 그 역행렬
   $$
   Z = (I_r - P + W)^{-1}
   $$
   을 $P$의 **에르고딕 연쇄의 근본 행렬**(fundamental matrix of an ergodic chain)이라 한다.
2. (근본 행렬의 성질) $Zc_r = c_r$, $wZ = w$이고
   $$
   \begin{aligned}
   Z(I_r - P) &= I_r - W, \\
   (I_r - P)Z &= I_r - W, \\
   WZ &= ZW = W
   \end{aligned}
   $$
   이다.
3. ($P - W$의 거듭제곱) 모든 자연수 $n$에서 $(P - W)^n = P^n - W$이다.
4. (정칙 연쇄의 급수) $P$가 정칙 연쇄이면 0부터 번호가 붙은 행렬열 $((P - W)^n)_{n \ge 0}$은 영행렬 $O$로 수렴하고, 행렬의 급수 $\sum_{n=0}^{\infty} (P - W)^n$은 수렴하며
   $$
   \sum_{n=0}^{\infty} (P - W)^n = Z
   $$
   이다.
:::

:::english
Transition matrices, probability vectors, the $r \times 1$ matrix $c_r$ all of whose entries are $1$, the abbreviated entries $u_j$ and the entrywise order $> O$ are as in the entry on probability vectors and transition matrices; invertibility and the inverse $A^{-1}$ are as in the entry on invertible matrices, and the power $A^n$ ($n$ a nonnegative integer) is the matrix power of the entry on powers of linear maps and matrices. Convergence of matrix sequences indexed from zero and the sum $\sum_{n=0}^{\infty}$ of a matrix series are as in the entry on limits of matrix sequences. Ergodic and regular chains are as in the entry on ergodic chains and regular chains, and fixed column vectors are as in the entry on fixed vectors of a regular chain. Below, $r$ is a natural number, $P$ is an $r \times r$ transition matrix that is an ergodic chain, and $w$ and $W = c_r w$ are as in (1) and (3) of the entry on fixed vectors of an ergodic chain.

1. (Invertibility) $I_r - P + W$ is invertible. Its inverse
   $$
   Z = (I_r - P + W)^{-1}
   $$
   is called the **fundamental matrix of the ergodic chain** $P$.
2. (Properties of the fundamental matrix) $Zc_r = c_r$, $wZ = w$, and
   $$
   \begin{aligned}
   Z(I_r - P) &= I_r - W, \\
   (I_r - P)Z &= I_r - W, \\
   WZ &= ZW = W.
   \end{aligned}
   $$
3. (Powers of $P - W$) For every natural number $n$, $(P - W)^n = P^n - W$.
4. (The series for a regular chain) If $P$ is a regular chain, then the matrix sequence $((P - W)^n)_{n \ge 0}$ indexed from zero converges to the zero matrix $O$, the matrix series $\sum_{n=0}^{\infty} (P - W)^n$ converges, and
   $$
   \sum_{n=0}^{\infty} (P - W)^n = Z.
   $$
:::

## 직관

3단원의 집합에 대한 근본 행렬에서는 $Q_A$의 거듭제곱이 $O$로 가서 $I_t - Q_A$가 가역이었습니다. 이 항목의 $Z$는 그 $N_A$와 다른 행렬입니다. 에르고딕 연쇄의 $P$는 $Pc_r = c_r$이므로 $I_r - P$는 $c_r$을 영벡터로 보내고, 가역일 수 없습니다. $W$를 더하는 것은 이 방향만 고치는 일입니다. $I_r - P + W$는 $c_r$을 $c_r$로 보내고, $w$와 곱해 $0$이 되는 열에서는 $I_r - P$와 같게 움직입니다. 고정 열벡터는 $c_r$의 배수뿐이므로 ([[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (2)) 이렇게 고치면 영벡터로 가는 열이 남지 않습니다.

정칙 연쇄에서는 $P^n - W$가 "$n$단계 뒤의 분포가 평형에서 벗어난 정도"이고 $n$이 커지면 $O$로 갑니다. (3), (4)에 의해 $Z = I_r + \sum_{n \ge 1}(P^n - W)$는 그 벗어남을 모든 시각에 걸쳐 더한 것입니다. 에르고딕 연쇄가 정칙 연쇄가 아니면 이 급수는 수렴하지 않을 수 있지만(아래 반례), $Z$는 역행렬로 여전히 정해집니다.

## 증명

:::idea
(1)은 $(I_r - P + W)x = 0$인 $x$가 $0$뿐임을 보인다. 왼쪽에 $w$를 곱하면 $wx = 0$이고, 그러면 $Px = x$이어서 $x$는 상수인 열이며, $wx = 0$이 그 상수를 $0$으로 만든다. (2)는 $I_r - P + W$를 $c_r$, $w$, $I_r - W$에 곱한 식에 $Z$를 곱한다. (3)은 $WP = PW = W$, $W^2 = W$로 하는 귀납이고, (4)는 노이만 급수이다.
:::

:::hint
$\mathbb{R}^r$의 벡터 $x$를 열로 갖는 $r \times 1$ 행렬 $X$를 만들어 고정 열벡터의 성질을 씁니다.
:::

:::proof
행렬의 덧셈·스칼라배·같음과 열은 [[matrix|행렬]]의 (1)–(5), 곱의 성분은 [[matrix-product|행렬의 곱]]의 (2), 곱의 결합법칙·분배법칙·스칼라·단위행렬은 [[matrix-product-properties|행렬의 곱의 성질]]의 (1)–(4)로 인용한다. $M_{r \times r}$은 행렬의 (1)에 의해 벡터공간이므로 행렬의 덧셈과 뺄셈은 벡터공간의 계산으로 한다. [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]를 "고정 벡터의 ($k$)"처럼 인용한다. 고정 벡터의 (3)에 의해 $PW = WP = W$, $W^2 = W$, $Wc_r = c_r$, $wW = w$이고, 고정 벡터의 (1)에 의해 $wP = w$이며, [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (i)에 의해 $Pc_r = c_r$이다. 또 $w$가 확률벡터이므로 그 (1)의 (ii)에 의해 $wc_r = I_1$이다.

**(1)의 증명.** [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)에 의해 $T_{I_r - P + W}$는 선형사상이다. 그 핵이 $\{0\}$임을 보이자. $x \in \mathbb{R}^r$이고 $(I_r - P + W)x = 0$이라 하자. 행렬의 (4)에 의해 첫째 열이 $x$인 $r \times 1$ 행렬 $X$가 있고, 그 $(i, 1)$ 성분은 $x$의 $i$번째 값이다. 행렬의 곱의 정의에 의해 $(I_r - P + W)X$의 첫째 열은 $(I_r - P + W)x = 0$이므로, 행렬의 (3)에 의해 $(I_r - P + W)X = O$이다. 분배법칙과 위의 식에 의해
$$
\begin{aligned}
w(I_r - P + W) &= w - wP + wW \\
&= w - w + w = w
\end{aligned}
$$
이므로, 결합법칙에 의해 $wX = w(I_r - P + W)X = wO = O$이다. 여기서 $wX$와 $O$는 $1 \times 1$ 행렬이다. 그러면 $WX = c_r(wX) = c_r O = O$이고, $(I_r - P)X = (I_r - P + W)X - WX = O$, 곧 $PX = X$이다. 따라서 $X$는 $P$의 고정 열벡터이고, 고정 벡터의 (2)에 의해 $X = (w_1 X_{1,1} + \cdots + w_r X_{r,1}) c_r$이다. 곱의 성분에 의해 $wX$의 성분은 $w_1 X_{1,1} + \cdots + w_r X_{r,1}$이고 $wX = O$이므로 이 수는 $0$이다. 따라서 $X = 0 \cdot c_r = O$이고, $x$의 모든 값이 $0$이므로 $x = 0$이다. 핵이 $\{0\}$이므로 [[injective-iff-trivial-kernel|단사와 핵]]의 (1)에 의해 $T_{I_r - P + W}$는 단사이고, [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (라)에서 (가)로 가는 동치에 의해 $I_r - P + W$는 가역이다.

**(2)의 증명.** $A = I_r - P + W$로 두면 $AZ = ZA = I_r$이다([[invertible-matrix|가역행렬]]의 (1)). 분배법칙에 의해
$$
\begin{aligned}
Ac_r &= c_r - Pc_r + Wc_r \\
&= c_r - c_r + c_r = c_r
\end{aligned}
$$
이므로 결합법칙에 의해 $Zc_r = Z(Ac_r) = (ZA)c_r = c_r$이다. (1)의 증명에서 $wA = w$이므로 $wZ = (wA)Z = w(AZ) = w$이다. 그러면 $WZ = c_r(wZ) = c_r w = W$이고 $ZW = (Zc_r)w = c_r w = W$이다. 또 $AZ = I_r$을 분배법칙으로 풀면 $(I_r - P)Z + WZ = I_r$이므로 $(I_r - P)Z = I_r - WZ = I_r - W$이다. 같은 방법으로 $ZA = I_r$에서 $Z(I_r - P) + ZW = I_r$이므로 $Z(I_r - P) = I_r - W$이다.

**(3)의 증명.** 자연수 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 1$이면 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 두 변이 모두 $P - W$이다. $(P - W)^n = P^n - W$라 하자. 거듭제곱의 (5)의 (ii)와 분배법칙에 의해
$$
\begin{aligned}
(P - W)^{n+1} &= (P^n - W)(P - W) \\
&= P^{n+1} - P^n W \\
&\quad - WP + W^2
\end{aligned}
$$
이다. $P^n W = W$는 $n$에 대한 귀납법으로 나온다. $n = 1$이면 $PW = W$이고, $P^n W = W$이면 $P^{n+1} W = (PP^n)W = P(P^n W) = PW = W$이다(거듭제곱의 정의). 따라서 $(P - W)^{n+1} = P^{n+1} - W - W + W = P^{n+1} - W$이다.

**(4)의 증명.** 고정 벡터의 (4)에 의해 $P$의 극한 행렬은 $W$이므로, 0부터 번호가 붙은 행렬열 $(P^n)_{n \ge 0}$은 $W$로 수렴한다. [[limit-of-matrix-sequence|행렬열의 극한]]의 (2)의 (ii), (v)에 의해 $n$번째 항이 $P^n - W$인 행렬열은 $W - W = O$로 수렴하고, (3)에 의해 이것은 $n$번째 항이 $(P - W)^n$인 행렬열이다. 0부터 번호가 붙은 행렬열의 수렴은 자연수 부분의 수렴이므로 $((P - W)^n)_{n \ge 0}$은 $O$로 수렴한다. [[neumann-series-of-a-matrix|거듭제곱이 영행렬로 가는 행렬의 노이만 급수]]의 (2)를 $Q = P - W$에 쓰면, $I_r - Q = I_r - P + W$이므로 급수 $\sum_{n=0}^{\infty} (P - W)^n$은 수렴하고 그 합은 $(I_r - P + W)^{-1} = Z$이다.
:::

## 예시와 반례

:::example[오즈의 날씨의 근본 행렬]
[[examples-of-transition-matrices|전이행렬의 예]]의 (1)의 오즈의 날씨 $P$는 $P^2 > O$이므로 정칙 연쇄이고, 따라서 에르고딕 연쇄입니다. $v = (1, v_2, v_3)$로 두고 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (5)의 (ii)를 쓰면 $(vP)_1 = \tfrac{1}{2} + \tfrac{1}{2} v_2 + \tfrac{1}{4} v_3 = 1$, $(vP)_2 = \tfrac{1}{4} + \tfrac{1}{4} v_3 = v_2$에서 $v_2 = \tfrac{1}{2}$, $v_3 = 1$이고 $s = \tfrac{5}{2}$이므로 $w = \left(\tfrac{2}{5}, \tfrac{1}{5}, \tfrac{2}{5}\right)$입니다. 그러면
$$
\begin{aligned}
&I_3 - P + W \\
&\quad = \begin{pmatrix} \tfrac{9}{10} & -\tfrac{1}{20} & \tfrac{3}{20} \\ -\tfrac{1}{10} & \tfrac{6}{5} & -\tfrac{1}{10} \\ \tfrac{3}{20} & -\tfrac{1}{20} & \tfrac{9}{10} \end{pmatrix}
\end{aligned}
$$
이고, 그 역행렬은
$$
Z = \begin{pmatrix} \tfrac{86}{75} & \tfrac{1}{25} & -\tfrac{14}{75} \\ \tfrac{2}{25} & \tfrac{21}{25} & \tfrac{2}{25} \\ -\tfrac{14}{75} & \tfrac{1}{25} & \tfrac{86}{75} \end{pmatrix}
$$
입니다. 두 행렬을 곱하면 $I_3$입니다. 각 행의 성분의 합은 $\tfrac{86 + 3 - 14}{75} = 1$, $\tfrac{2 + 21 + 2}{25} = 1$, $\tfrac{-14 + 3 + 86}{75} = 1$이므로 $Zc_3 = c_3$이고, $wZ$의 첫째 성분은 $\tfrac{2}{5} \cdot \tfrac{86}{75} + \tfrac{1}{5} \cdot \tfrac{2}{25} - \tfrac{2}{5} \cdot \tfrac{14}{75} = \tfrac{172 + 6 - 28}{375} = \tfrac{2}{5}$로 $w_1$과 같습니다. (2)가 말하는 대로입니다. $Z$에는 음수인 성분이 있습니다.
:::

:::counterexample[맞바꾸는 두 상태 연쇄에서 진동하는 급수]
$S = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 $s_{1,2} = s_{2,1} = 1 > 0$이므로 [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)와 그 (1)에 의해 에르고딕 연쇄입니다. $s_{1,2} = s_{2,1}$이므로 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 (2)에 의해 $S$는 이중확률행렬이고, [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (6)에 의해 $w = \left(\tfrac{1}{2}, \tfrac{1}{2}\right)$이며, $W$는 모든 성분이 $\tfrac{1}{2}$인 행렬입니다.
$$
\begin{aligned}
I_2 - S + W &= \begin{pmatrix} \tfrac{3}{2} & -\tfrac{1}{2} \\ -\tfrac{1}{2} & \tfrac{3}{2} \end{pmatrix}, \\
Z &= \begin{pmatrix} \tfrac{3}{4} & \tfrac{1}{4} \\ \tfrac{1}{4} & \tfrac{3}{4} \end{pmatrix}
\end{aligned}
$$
이고, 곱해 보면 $(I_2 - S + W)Z = I_2$입니다. 한편 $B = S - W$로 두면 곱의 공식으로 $S^2 = I_2$이고, (3)에 의해 $B = S - W$, $B^2 = I_2 - W$입니다. $I_2 - W = -B$이므로, 급수 $\sum_{n=0}^{\infty} B^n$의 부분합은 $N = 0$일 때 $I_2$, $N = 1$일 때 $I_2 + B$, $N = 2$일 때 $I_2 + B - B = I_2$, … 로 번갈아 나옵니다. 그 $(1, 1)$ 성분은 $1$과 $\tfrac{1}{2}$을 번갈아 가므로, 이 수열이 어떤 수 $l$로 수렴한다고 하면 [[limit-of-sequence|수열의 극한]]의 (1)을 $\varepsilon = \tfrac{1}{4}$로 써서 $l > \tfrac{3}{4}$이고 $l < \tfrac{3}{4}$이어야 해서 어긋납니다. 따라서 이 급수는 수렴하지 않습니다. $S^2 = I_2$에서 자연수 $n$마다 $S^n$은 $S$나 $I_2$이고 둘 다 $0$인 성분이 있으므로 $S$는 정칙 연쇄가 아닙니다. (4)의 가정이 성립하지 않는 것이고, (1)의 $Z$는 그대로 있습니다.
:::

## 확인 질문

:::check[상태가 하나이면 근본 행렬은 무엇인가?]
$r = 1$이면 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (3)에 의해 $P = I_1$이고, $w = I_1$, $W = c_1 w = I_1$입니다. $I_1 - I_1 + I_1 = I_1$이므로 $Z = I_1$입니다. (3)에서 $P - W = O$이고 $P^n - W = O$로 두 변이 같습니다.
:::

:::check[에르고딕 연쇄의 근본 행렬의 성분은 모두 0 이상인가?]
그렇지 않을 수 있습니다. 예시 '오즈의 날씨의 근본 행렬'에서 $z_{1,3} = -\tfrac{14}{75} < 0$입니다. 다만 (2)의 $Zc_r = c_r$에 의해 각 행의 성분의 합은 $1$입니다.
:::
