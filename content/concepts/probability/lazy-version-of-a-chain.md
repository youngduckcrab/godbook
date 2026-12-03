---
title: 머뭇거리는 연쇄
title_en: The Lazy Version of a Chain
aliases: [머뭇거리는 연쇄, lazy chain, lazy version]
kind: theorem
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: 전이행렬 P 에 대해 (1/2)(I + P) 를 P 의 머뭇거리는 연쇄라 하고, 그것이 전이행렬이라는 것, 그 m제곱이 (1/2)ᵐPᵏ (k ≤ m) 이상이라는 것, P 가 에르고딕 연쇄이면 머뭇거리는 연쇄는 정칙 연쇄라는 것, 둘의 고정 행벡터와 고정 열벡터가 같다는 것을 증명한다. 대각성분이 모두 양수인 에르고딕 연쇄가 정칙 연쇄라는 것도 함께 보인다.
requires: [real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, mathematical-induction, matrix, matrix-product, matrix-product-properties, power-of-linear-map, stochastic-matrix, matrix-power-as-path-sum, accessible-states, ergodic-and-regular-chains, fixed-vector-of-a-regular-chain]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.3절 Ergodic Markov Chains, 소절 Equilibrium, Theorem 11.10 의 증명 (p.438); 11.3절 연습문제 25, 26, 27, 28 (p.445)
    checked: original
    note: "출처는 Theorem 11.10 의 증명(p.438)에서 에르고딕 연쇄의 전이행렬 P 에 대해 'P̄ = (1/2)I + (1/2)P is a regular transition matrix with the same fixed vectors (see Exercises 25–28)' 라고만 쓰고, 그 사실의 증명은 연습문제로 둔다. 이 항목의 (4)는 연습문제 27(p.445)의 '(1/2)(I + P) is the transition matrix of a regular chain', (5)는 연습문제 28(p.445)의 'P and (1/2)(I + P) have the same fixed vectors' 이다. 연습문제 27 의 힌트는 연습문제 26(대각성분 p_ii 가 모두 양수인 r 상태 에르고딕 연쇄는 정칙 연쇄)을 쓰게 하고, 이 항목은 (4)를 (2)의 부등식에서 직접 얻는다. (3)은 연습문제 26 이고, 지수 r − 1 을 함께 적었다. 지수 r − 1 은 연습문제 25(p.445)의 'it is possible to go from any state to any other state in at most r − 1 steps' 에서 온다(이 사이트에서는 갈 수 있는 상태 항목의 (3)의 (ii)). 이름 '머뭇거리는 연쇄'(lazy chain)는 출처에 나오지 않는다(책 전체에서 검색어 'lazy', 'idle', 'stays? (put|where)', 'remain(s)? in (the same|its) state' 는 0건이다). 출처는 이 행렬을 P̄ 로 쓰고, 이 항목도 같은 기호를 쓴다. 예시 '네 상태를 한 방향으로 도는 연쇄의 머뭇거리는 연쇄' 는 연습문제 27 을 한 방향으로 도는 네 상태에 쓴 것이다. 반례 '첫 상태에서 떠나지 않는 두 상태의 머뭇거리는 연쇄' 의 P 는 11.3절 소절 Regular Markov Chains 둘째 문단(p.434)의 정칙 연쇄가 아닌 예(1행 (1, 0), 2행 (1/2, 1/2))와 같은 발상이다. 확인 질문 '에르고딕 연쇄 P 에서 P 대신 P² 으로 만든 행렬 (1/2)(I + P²) 도 정칙 연쇄인가?' 의 행렬 S 는 Example 11.16(p.433)의 행렬이고 11.3절 연습문제 1 의 (d)(p.442)이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 고친 직관 문장의 경계 예(행이 (1, 0), (1/3, 2/3) 인 행렬의 고정 확률벡터가 하나뿐임)와 (3)의 m ≥ r − 1 을 표본 확인했다."
added: 2026-12-03
---

:::statement
전이행렬, 상태, 성분별 순서 $\le$, $\ge O$, $> O$와 모든 성분이 $1$인 $r \times 1$ 행렬 $c_r$은 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 거듭제곱 $P^n$($n$은 $0$ 이상인 정수)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱, 실수의 거듭제곱 $\left(\tfrac{1}{2}\right)^m$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. "$i$에서 $j$로 갈 수 있다"는 [[accessible-states|갈 수 있는 상태]]의 것이고, 에르고딕 연쇄와 정칙 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이다. 아래에서 $r$은 자연수이고 $P$는 $r \times r$ 전이행렬이다.

**머뭇거리는 연쇄.** $r \times r$ 행렬
$$
\bar{P} = \tfrac{1}{2} I_r + \tfrac{1}{2} P
$$
를 $P$의 **머뭇거리는 연쇄**(lazy chain)라 한다. 아래 (1)에 의해 $\bar{P}$는 전이행렬이다. $\bar{P}$의 $(i, j)$ 성분은 $\bar{p}_{i,j}$로 쓴다.

다음이 성립한다.

1. (전이행렬) $\bar{P}$는 전이행렬이다. 모든 상태 $i$에서 $\bar{p}_{i,i} = \tfrac{1}{2} + \tfrac{1}{2} p_{i,i} \ge \tfrac{1}{2}$이고, $i \ne j$인 상태 $i$, $j$에서 $\bar{p}_{i,j} = \tfrac{1}{2} p_{i,j}$이다.
2. (거듭제곱의 아래 어림) $0$ 이상인 모든 정수 $m$과 $0 \le k \le m$인 모든 정수 $k$에서
   $$
   \bar{P}^m \ge \left(\tfrac{1}{2}\right)^m P^k
   $$
   이다.
3. (대각성분이 양수인 전이행렬) 모든 상태 $i$에서 $p_{i,i} > 0$이라 하자. 그러면 $0$ 이상인 모든 정수 $n$과 모든 상태 $i$에서 $(P^n)_{i,i} > 0$이다. 여기에 $P$가 에르고딕 연쇄이면 $m \ge r - 1$인 모든 정수 $m$에서 $P^m > O$이고, 특히 $P^r > O$이므로 $P$는 정칙 연쇄이다.
4. (에르고딕 연쇄의 머뭇거리는 연쇄) $P$가 에르고딕 연쇄이면 $m \ge r - 1$인 모든 정수 $m$에서 $\bar{P}^m > O$이고, 특히 $\bar{P}^r > O$이므로 $\bar{P}$는 정칙 연쇄이다.
5. (같은 고정 벡터) $1 \times r$ 행렬 $v$에서 $v\bar{P} = v$인 것은 정확히 $vP = v$일 때이고, $r \times 1$ 행렬 $x$에서 $\bar{P}x = x$인 것은 정확히 $Px = x$일 때이다. 곧 $P$와 $\bar{P}$는 고정 행벡터와 고정 열벡터([[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 정의)가 같다.
:::

:::english
Transition matrices, states, the entrywise order $\le$, $\ge O$, $> O$ and the $r \times 1$ matrix $c_r$ all of whose entries are $1$ are as in the entry on probability vectors and transition matrices; the power $P^n$ ($n$ a nonnegative integer) is the matrix power of the entry on powers of linear maps and matrices, and the real power $\left(\tfrac{1}{2}\right)^m$ is as in the entry on powers of a real number. "It is possible to go from $i$ to $j$" is as in the entry on accessible states, and ergodic and regular chains are as in the entry on ergodic chains and regular chains. Below, $r$ is a natural number and $P$ is an $r \times r$ transition matrix.

**Lazy chain.** The $r \times r$ matrix
$$
\bar{P} = \tfrac{1}{2} I_r + \tfrac{1}{2} P
$$
is called the **lazy chain** of $P$. By (1) below, $\bar{P}$ is a transition matrix. The $(i, j)$ entry of $\bar{P}$ is written $\bar{p}_{i,j}$.

The following hold.

1. (Transition matrix) $\bar{P}$ is a transition matrix. For every state $i$, $\bar{p}_{i,i} = \tfrac{1}{2} + \tfrac{1}{2} p_{i,i} \ge \tfrac{1}{2}$, and for states $i \ne j$, $\bar{p}_{i,j} = \tfrac{1}{2} p_{i,j}$.
2. (Lower bound for powers) For every integer $m \ge 0$ and every integer $k$ with $0 \le k \le m$,
   $$
   \bar{P}^m \ge \left(\tfrac{1}{2}\right)^m P^k.
   $$
3. (Transition matrices with positive diagonal) Suppose $p_{i,i} > 0$ for every state $i$. Then $(P^n)_{i,i} > 0$ for every integer $n \ge 0$ and every state $i$. If moreover $P$ is an ergodic chain, then $P^m > O$ for every integer $m \ge r - 1$; in particular $P^r > O$, so $P$ is a regular chain.
4. (The lazy chain of an ergodic chain) If $P$ is an ergodic chain, then $\bar{P}^m > O$ for every integer $m \ge r - 1$; in particular $\bar{P}^r > O$, so $\bar{P}$ is a regular chain.
5. (Same fixed vectors) For a $1 \times r$ matrix $v$, $v\bar{P} = v$ exactly when $vP = v$, and for an $r \times 1$ matrix $x$, $\bar{P}x = x$ exactly when $Px = x$. That is, $P$ and $\bar{P}$ have the same fixed row vectors and the same fixed column vectors (as defined in the entry on fixed vectors of a regular chain).
:::

## 직관

전이행렬 $P$를 따라 움직이는 사람이 매 단계 동전을 던져, 앞면이면 그 자리에 머물고 뒷면이면 $P$를 따라 한 걸음 옮긴다고 합시다. 한 단계 뒤의 배분은 머무는 몫 $\tfrac{1}{2} I_r$과 옮기는 몫 $\tfrac{1}{2} P$를 더한 $\bar{P}$입니다. 동전의 앞면이 "대각성분에 $\tfrac{1}{2}$을 더한다"에, 뒷면이 "나머지 성분을 반으로 줄인다"에 해당합니다((1)).

에르고딕 연쇄가 정칙 연쇄가 아닌 것은 박자 때문이었습니다. 두 상태를 맞바꾸는 연쇄에서는 같은 상태에 짝수 단계에만 있을 수 있습니다. 머무를 수 있으면 박자가 사라집니다. $j$에 $k$단계 만에 닿을 수 있으면, $m \ge k$단계 가운데 $k$번만 옮기고 나머지는 머물러서 $m$단계 뒤에도 $j$에 있을 수 있기 때문입니다. (2)는 이것을 부등식으로 적은 것이고, 에르고딕 연쇄에서는 어느 두 상태 사이도 $r - 1$단계 이하로 닿으므로 $m \ge r - 1$이면 $\bar{P}^m$의 모든 성분이 양수입니다((4)).

머무는 것은 평형을 바꾸지 않습니다. 배분 $v$가 $P$로 한 단계 옮겨도 그대로이면, 반은 머물고 반은 옮겨도 그대로입니다. 거꾸로 반은 머물고 반은 옮긴 결과가 그대로이면 옮긴 쪽도 그대로여야 합니다((5)). 그래서 에르고딕 연쇄의 고정 벡터는 정칙 연쇄인 $\bar{P}$의 고정 벡터로 알아볼 수 있습니다.

## 증명

:::idea
(2)는 $\bar{P}^{m+1} = \tfrac{1}{2}\bar{P}^m + \tfrac{1}{2}\bar{P}^m P$에서 두 항 가운데 하나를 버리는 귀납법이다. (4)는 (2)에 갈 수 있는 상태의 "$r - 1$단계 이하"를 넣는다. (5)는 $v\bar{P} = \tfrac{1}{2}v + \tfrac{1}{2}vP$를 정리한다.
:::

:::hint
$k \le m$이면 둘째 항 $\tfrac{1}{2}\bar{P}^m P$를 버리고, $k = m + 1$이면 첫째 항 $\tfrac{1}{2}\bar{P}^m$을 버립니다. 버리는 항이 $O$ 이상인지 확인합니다.
:::

:::hint
(3)에서는 $(P^{n+1})_{i,i} \ge (P^n)_{i,i}\, p_{i,i}$를 쓰고, 그 다음 $m - k$단계 동안 $i$에 머무는 몫과 $k$단계 만에 $j$로 가는 몫을 곱합니다.
:::

:::proof
행렬의 덧셈과 스칼라배는 [[matrix|행렬]]의 (1), 행렬의 같음은 그 (2), 곱의 분배법칙·스칼라·단위행렬은 [[matrix-product-properties|행렬의 곱의 성질]]의 (2), (3), (4), 거듭제곱의 지수법칙은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)로 인용한다. 성분별 순서는 [[stochastic-matrix|확률벡터와 전이행렬]]의 (4)로 인용하고, 실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]]과 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로 인용한다. 확률벡터와 전이행렬의 (1)의 (i)에 의해 $P \ge O$이고 $Pc_r = c_r$이다.

**(1)의 증명.** 행렬의 (1)과 (6)에 의해 $\bar{p}_{i,j} = \tfrac{1}{2}(I_r)_{i,j} + \tfrac{1}{2} p_{i,j}$이고, $(I_r)_{i,j}$는 $i = j$이면 $1$, $i \ne j$이면 $0$이다. 따라서 $\bar{p}_{i,i} = \tfrac{1}{2} + \tfrac{1}{2} p_{i,i}$이고, $i \ne j$이면 $\bar{p}_{i,j} = \tfrac{1}{2} p_{i,j}$이다. 순서의 성질 (5)의 (ii)와 (8)에 의해 $\tfrac{1}{2} > 0$이다. $p_{i,j} \ge 0$, $(I_r)_{i,j} \ge 0$이므로 순서의 성질 (4)의 (iv)에 의해 $\tfrac{1}{2} p_{i,j} \ge 0$, $\tfrac{1}{2}(I_r)_{i,j} \ge 0$이다. 순서의 성질 (2)의 (i)과 (K4)에 의해 $\bar{p}_{i,i} = \tfrac{1}{2} + \tfrac{1}{2} p_{i,i} \ge \tfrac{1}{2} + 0 = \tfrac{1}{2}$이고, 순서의 성질 (2)의 (iii)에 의해 모든 성분 $\bar{p}_{i,j}$는 $0 + 0 = 0$ 이상이다. 곧 $\bar{P} \ge O$이다. 또 곱의 분배법칙, 스칼라, 단위행렬에 의해
$$
\begin{aligned}
\bar{P} c_r &= \tfrac{1}{2} I_r c_r + \tfrac{1}{2} P c_r \\
&= \tfrac{1}{2} c_r + \tfrac{1}{2} c_r = c_r
\end{aligned}
$$
이다. 확률벡터와 전이행렬의 (1)의 (i)에 의해 $\bar{P}$는 전이행렬이다.

**(2)의 증명.** $m$에 대한 [[mathematical-induction|수학적 귀납법]]으로 "$0 \le k \le m$인 모든 정수 $k$에서 $\bar{P}^m \ge \left(\tfrac{1}{2}\right)^m P^k$"를 보인다.

$m = 0$이면 $k = 0$뿐이고, $\bar{P}^0 = I_r$, $\left(\tfrac{1}{2}\right)^0 = 1$([[power-of-a-real-number|실수의 거듭제곱]]의 정의), $P^0 = I_r$이므로 두 변이 같다. 확률벡터와 전이행렬의 (4)의 (iii)의 $A \le A$에 의해 성립한다.

$m$에서 성립한다고 하자. (1)과 확률벡터와 전이행렬의 (2)에 의해 $\bar{P}^m$은 전이행렬이므로 $\bar{P}^m \ge O$이다. 거듭제곱의 정의와 곱의 분배법칙, 스칼라, 단위행렬에 의해
$$
\begin{aligned}
\bar{P}^{m+1} &= \bar{P}^m \bar{P} \\
&= \tfrac{1}{2} \bar{P}^m + \tfrac{1}{2} \bar{P}^m P
\end{aligned}
$$
이다. 확률벡터와 전이행렬의 (4)의 (ii)에 의해 $\bar{P}^m P \ge O$이고, 그 (4)의 (iii)에 의해 $\tfrac{1}{2}\bar{P}^m P \ge \tfrac{1}{2} O = O$, $\tfrac{1}{2}\bar{P}^m \ge O$이다. 실수의 거듭제곱의 (1)에 의해 $\left(\tfrac{1}{2}\right)^{m+1} = \left(\tfrac{1}{2}\right)^m \cdot \tfrac{1}{2}$이다. 이제 $0 \le k \le m + 1$인 정수 $k$를 잡는다.

- $k \le m$이면, 가정에 의해 $\bar{P}^m \ge \left(\tfrac{1}{2}\right)^m P^k$이므로 (4)의 (iii)의 스칼라배에 의해 $\tfrac{1}{2}\bar{P}^m \ge \left(\tfrac{1}{2}\right)^{m+1} P^k$이다. 또 (4)의 (iii)의 합에 의해 $\bar{P}^{m+1} = \tfrac{1}{2}\bar{P}^m + \tfrac{1}{2}\bar{P}^m P \ge \tfrac{1}{2}\bar{P}^m + O = \tfrac{1}{2}\bar{P}^m$이다. 추이성에 의해 $\bar{P}^{m+1} \ge \left(\tfrac{1}{2}\right)^{m+1} P^k$이다.
- $k = m + 1$이면, 가정을 $k = m$에 쓰면 $\bar{P}^m \ge \left(\tfrac{1}{2}\right)^m P^m$이다. $P \ge O$이므로 (4)의 (i)에 의해 $\bar{P}^m P \ge \left(\left(\tfrac{1}{2}\right)^m P^m\right) P = \left(\tfrac{1}{2}\right)^m P^{m+1}$이다(곱의 스칼라와 거듭제곱의 정의). 스칼라배를 하면 $\tfrac{1}{2}\bar{P}^m P \ge \left(\tfrac{1}{2}\right)^{m+1} P^{m+1}$이고, 합에 의해 $\bar{P}^{m+1} \ge O + \tfrac{1}{2}\bar{P}^m P \ge \left(\tfrac{1}{2}\right)^{m+1} P^{m+1}$이다.

따라서 $m + 1$에서도 성립한다.

**(3)의 증명.** [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)의 (iii)을 $A = P \ge O$에 쓴다. 먼저 상태 $i$를 고정하고 $n$에 대한 귀납법으로 $(P^n)_{i,i} > 0$을 보인다. $n = 0$이면 $(P^0)_{i,i} = (I_r)_{i,i} = 1 > 0$이다(순서의 성질 (5)의 (ii)). $(P^n)_{i,i} > 0$이면, 경로의 합의 (4)의 (iii)을 지수 $n$, $1$과 상태 $i$, $i$, $i$에 쓰고 $P^1 = P$를 쓰면 $(P^{n+1})_{i,i} \ge (P^n)_{i,i}\, p_{i,i}$이다. 오른쪽은 양수끼리의 곱이므로 순서의 성질 (4)의 (i)과 [[real-number-arithmetic|실수의 계산 법칙]]의 (K9)에 의해 양수이고, 순서의 성질 (1)의 (v)에 의해 $(P^{n+1})_{i,i} > 0$이다.

이제 $P$가 에르고딕 연쇄이고 $m \ge r - 1$이라 하자. 상태 $i$, $j$를 잡는다. $i$에서 $j$로 갈 수 있으므로 [[accessible-states|갈 수 있는 상태]]의 (3)의 (ii)에 의해 $0 \le k \le r - 1$이고 $(P^k)_{i,j} > 0$인 정수 $k$가 있다. $k \le r - 1 \le m$이므로 $m - k$는 $0$ 이상인 정수이다. 경로의 합의 (4)의 (iii)을 지수 $m - k$, $k$와 상태 $i$, $i$, $j$에 쓰면
$$
\begin{aligned}
(P^m)_{i,j} &= (P^{(m-k)+k})_{i,j} \\
&\ge (P^{m-k})_{i,i}\, (P^k)_{i,j}
\end{aligned}
$$
이다. 앞 문단에 의해 $(P^{m-k})_{i,i} > 0$이므로 오른쪽은 양수끼리의 곱이고, 앞 문단과 같은 이유로 $(P^m)_{i,j} > 0$이다. 이것이 모든 $i$, $j$에서 성립하므로 $P^m > O$이다. $r$은 자연수이고 $r \ge r - 1$이므로 $P^r > O$이고, 정칙 연쇄의 정의($q = r$)에 의해 $P$는 정칙 연쇄이다.

**(4)의 증명.** $m \ge r - 1$이고 $i$, $j$가 상태라 하자. (3)의 증명과 같이 갈 수 있는 상태의 (3)의 (ii)에 의해 $0 \le k \le r - 1$이고 $(P^k)_{i,j} > 0$인 정수 $k$가 있고, $k \le m$이다. (2)에 의해 $(\bar{P}^m)_{i,j} \ge \left(\tfrac{1}{2}\right)^m (P^k)_{i,j}$이다. $\tfrac{1}{2} > 0$이므로 실수의 거듭제곱의 (6)의 (i)에 의해 $\left(\tfrac{1}{2}\right)^m > 0$이고, 오른쪽은 양수끼리의 곱이므로 양수이다. 따라서 $(\bar{P}^m)_{i,j} > 0$이고, 이것이 모든 $i$, $j$에서 성립하므로 $\bar{P}^m > O$이다. $m = r$로 두면 $\bar{P}^r > O$이고, (1)에 의해 $\bar{P}$는 전이행렬이므로 정칙 연쇄이다.

**(5)의 증명.** 곱의 분배법칙, 스칼라, 단위행렬에 의해 $v\bar{P} = \tfrac{1}{2} v + \tfrac{1}{2} vP$이다. $vP = v$이면 $v\bar{P} = \tfrac{1}{2}v + \tfrac{1}{2}v = v$이다. 거꾸로 $v\bar{P} = v$이면, 벡터공간 $M_{1 \times r}$(행렬의 (1))에서 양변에 $-\tfrac{1}{2}v$를 더해 $\tfrac{1}{2}vP = \tfrac{1}{2}v$이고, 양변에 $2$를 곱해 $vP = v$이다. $r \times 1$ 행렬 $x$에서도 $\bar{P}x = \tfrac{1}{2}x + \tfrac{1}{2}Px$이므로 같은 계산으로 $\bar{P}x = x$인 것은 정확히 $Px = x$일 때이다.
:::

## 예시와 반례

:::example[네 상태를 한 방향으로 도는 연쇄의 머뭇거리는 연쇄]
$4 \times 4$ 행렬 $C$를 $c_{1,2} = c_{2,3} = c_{3,4} = c_{4,1} = 1$, 나머지 성분은 $0$으로 정하면 $C$는 전이행렬입니다. 이 네 성분이 양수이므로 [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)에 의해 $1$에서 $2$로, $2$에서 $3$으로, $3$에서 $4$로, $4$에서 $1$로 갈 수 있고, 그 (2)를 이어 쓰면 모든 상태에서 모든 상태로 갈 수 있습니다(같은 상태끼리는 그 (1)). 곧 $C$는 에르고딕 연쇄입니다. 머뭇거리는 연쇄와 그 거듭제곱을 곱의 공식으로 계산하면
$$
\begin{aligned}
\bar{C} &= \tfrac{1}{2} \begin{pmatrix} 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 1 \\ 1 & 0 & 0 & 1 \end{pmatrix}, \\
\bar{C}^2 &= \tfrac{1}{4} \begin{pmatrix} 1 & 2 & 1 & 0 \\ 0 & 1 & 2 & 1 \\ 1 & 0 & 1 & 2 \\ 2 & 1 & 0 & 1 \end{pmatrix}, \\
\bar{C}^3 &= \tfrac{1}{8} \begin{pmatrix} 1 & 3 & 3 & 1 \\ 1 & 1 & 3 & 3 \\ 3 & 1 & 1 & 3 \\ 3 & 3 & 1 & 1 \end{pmatrix}
\end{aligned}
$$
입니다. 예를 들어 $(\bar{C}^3)_{1,4} = (\bar{C}^2)_{1,3} \cdot \tfrac{1}{2} + (\bar{C}^2)_{1,4} \cdot \tfrac{1}{2} = \tfrac{1}{8} + 0 = \tfrac{1}{8}$입니다. $\bar{C}^3 > O$이므로 (4)가 말하는 대로 $m = r - 1 = 3$에서 성분이 모두 양수이고, 이 연쇄에서는 $\bar{C}^2$의 $(1, 4)$ 성분이 $0$이어서 지수 $2$로는 모자랍니다. (2)를 $m = 3$, $k = 2$에 쓰면 $C^2$의 $(1, 3)$ 성분이 $1$이므로 $(\bar{C}^3)_{1,3} = \tfrac{3}{8} \ge \tfrac{1}{8}$입니다.
:::

:::counterexample[첫 상태에서 떠나지 않는 두 상태의 머뭇거리는 연쇄]
$$
\begin{aligned}
P &= \begin{pmatrix} 1 & 0 \\ \tfrac{1}{3} & \tfrac{2}{3} \end{pmatrix}, \\
\bar{P} &= \begin{pmatrix} 1 & 0 \\ \tfrac{1}{6} & \tfrac{5}{6} \end{pmatrix}
\end{aligned}
$$
에서 $\bar{p}_{1,1} = 1$이고 $r = 2$이므로 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (4)에 의해 $\bar{P}$는 정칙 연쇄가 아닙니다. $P$도 $p_{1,1} = 1$이므로 같은 이유로 에르고딕 연쇄가 아니어서 (4)의 가정이 성립하지 않습니다. 대각성분 $1$, $\tfrac{2}{3}$이 모두 양수인데도 $P$가 정칙 연쇄가 아니므로, (3)의 결론에도 에르고딕 연쇄라는 가정이 쓰입니다. 한편 (5)는 가정 없이 성립합니다. $v = (1, 0)$에서 $vP = (1, 0) = v$이고 $v\bar{P} = (1, 0) = v$입니다.
:::

## 확인 질문

:::check[P = I_r 이면 머뭇거리는 연쇄는 정칙 연쇄인가?]
$\bar{P} = \tfrac{1}{2} I_r + \tfrac{1}{2} I_r = I_r$입니다. $r = 1$이면 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (3)에 의해 $I_1$은 정칙 연쇄입니다. $r \ge 2$이면 $I_r$의 $(1, 1)$ 성분이 $1$이므로 그 (4)에 의해 정칙 연쇄가 아닙니다. 같은 (4)에 의해 $r \ge 2$이면 $I_r$는 에르고딕 연쇄도 아니므로 (4)와 어긋나지 않습니다.
:::

:::check[에르고딕 연쇄 P 에서 P 대신 P² 으로 만든 행렬 (1/2)(I + P²) 도 정칙 연쇄인가?]
그렇지 않을 수 있습니다. $S = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 $s_{1,2} = s_{2,1} = 1 > 0$이므로 [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)와 그 (1)에 의해 모든 상태에서 모든 상태로 갈 수 있는 에르고딕 연쇄입니다. 그런데 곱의 공식으로 $S^2 = I_2$이므로 $\tfrac{1}{2}(I_2 + S^2) = I_2$이고, $(1, 1)$ 성분이 $1$이므로 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (4)에 의해 정칙 연쇄가 아닙니다. $S^2 = I_2$는 에르고딕 연쇄가 아니므로 (4)를 $S^2$에 쓸 수 없습니다.
:::
