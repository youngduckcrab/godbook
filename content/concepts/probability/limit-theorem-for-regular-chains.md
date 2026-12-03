---
title: 정칙 연쇄의 극한 정리
title_en: Limit Theorem for Regular Chains
aliases: [정칙 연쇄의 기본 극한 정리, 극한 행렬, 극한 확률벡터, fundamental limit theorem for regular chains, limiting matrix]
kind: theorem
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: P 가 정칙 연쇄이고 P^q 의 모든 성분이 양수 d 이상이면, 모든 열 y 에서 Pⁿy 의 최댓값과 최솟값의 차가 q 단계마다 1 − 2d 배 이하로 줄어 Pⁿy 가 성분이 모두 같은 열로 수렴하고, 그래서 Pⁿ 은 모든 행이 같은 확률벡터 w 인 전이행렬 W 로 수렴하며, w 의 모든 성분은 d 이상이고, 모든 확률벡터 v 에서 vPⁿ 은 w 로 수렴한다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, mathematical-induction, finite-sum-of-vectors, upper-bound-and-supremum, maximum-of-finite-set, sequence, limit-of-sequence, limit-is-unique, monotone-convergence-theorem, squeeze-lemma, geometric-sequence-limit, limit-of-sum-and-product, matrix, matrix-product, matrix-product-properties, power-of-linear-map, stochastic-matrix, limit-of-matrix-sequence, examples-of-transition-matrices, ergodic-and-regular-chains, contraction-for-a-transition-matrix]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.3절 Ergodic Markov Chains, 소절 Regular Markov Chains, Theorem 11.7 과 그 뒤 문단 (p.434), Example 11.18 (p.435), Theorem 11.9 와 그 증명 (p.437); 11.4절 Fundamental Limit Theorem for Regular Chains, Theorem 11.13 과 그 증명 (p.448–449), Theorem 11.14 (p.450), 연습문제 1, 2, 5, 6 (p.451), 9 (p.452)
    checked: original
    note: "출처의 Theorem 11.7(p.434)은 정칙 연쇄의 전이행렬 P 의 거듭제곱 Pⁿ 이 모든 행이 같은 벡터 w 인 극한 행렬 W 에 다가가고 w 는 성분이 모두 양수인 확률벡터라고 진술하며, 증명은 다음 절로 미루고 그 뒤 문단에서 Pⁿy 가 성분이 모두 같은 열로 다가간다는 것을 보이면 된다는 증명의 생각을 적는다. Theorem 11.13(p.448)은 같은 내용을 다시 진술하고, 증명은 'We prove this theorem for the special case that P has no 0 entries. The extension to the general case is indicated in Exercise 5' 라고 하여 성분이 모두 양수인 경우만 한다. 그 증명은 Pⁿy 의 가장 큰 성분 M_n 과 가장 작은 성분 m_n 이 단조이고 유계라 극한을 가지며 Lemma 11.1 로 M_n − m_n ≤ (1 − 2d)ⁿ(M_0 − m_0) 이라는 것을 쓴다. 이 항목의 (2)는 그 길을 일반 정칙 연쇄에 대해 따른 것이고, 11.4절 연습문제 5(p.451)가 일러 주는 길(P^N 에 증명을 쓰고 'the difference M_n − m_n can never increase')과 같다. 이 항목은 출처의 지수 N 대신 q 를 쓴다. 출처의 양수성 증명('Then Py is the jth column of P, and this column has all entries strictly positive', p.449)은 P 의 성분이 모두 양수인 경우에 맞고, 이 항목의 (5)는 Py 대신 P^q y 의 가장 작은 성분으로 같은 논법을 일반 정칙 연쇄에 쓴 것이다. (4)의 극한 상수가 w_1y_1 + ⋯ + w_ry_r 이라는 것은 11.4절 연습문제 2(p.451)의 'the value of the limiting constant vector for Pⁿy is wy' 와 같다. (6)의 어림은 Theorem 11.13 의 증명의 M_n − m_n ≤ (1 − 2d)ⁿ(M_0 − m_0) 을 q 단계마다의 어림으로 고친 것이고, 11.4절 연습문제 9(p.452)도 Crⁿ 꼴의 수렴 속도를 묻는다. (7)은 Theorem 11.9(p.437)와 그 증명이고, 11.4절 Theorem 11.14(p.450)도 같은 사실 'for any initial probability vector u, uPⁿ → w' 를 Doeblin 의 짝짓기 논법으로 다시 증명한다. (5)의 w > O 는 11.4절 연습문제 6(p.451)이 'no entry of w is 0' 을 보이게 하는 것과 같다. 예시 '건너뛰는 첫 상태가 있는 두 상태' 는 11.4절 연습문제 1(p.451)이 2 × 2 전이행렬과 y = (1, 0) 으로 Py, P²y, P⁴y 를 계산하게 하는 것과 같은 발상이다. 반례 '두 상태를 맞바꾸는 행렬의 거듭제곱' 의 행렬은 11.3절 Example 11.16(p.433)의 행렬이다. 반례 '빠져나오지 못하는 상태가 있는 두 상태' 는 11.3절 소절 Regular Markov Chains 둘째 문단(p.434)의 흡수 연쇄의 예와 같은 발상이다(그 예는 첫째 상태가 흡수 상태이다). 확인 질문 '상태가 하나뿐이면 이 정리는 무엇을 말하는가?' 의 경우를 Theorem 11.13 의 증명(p.448)은 'We assume that r > 1, since otherwise the theorem is trivial' 이라 하여 따로 다루지 않는다. 확인 질문 '(3)의 λ 는 y 의 성분의 산술평균인가?' 가 쓰는 λ = w_1y_1 + ⋯ + w_ry_r 은 11.4절 연습문제 2(p.451)의 wy 이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 예의 수치(오즈의 w = (2/5, 1/5, 2/5) 와 d = 3/16, 세 상태 행렬의 A^q > O ⇔ q ≥ 5 와 w = (1/5, 2/5, 2/5))를 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
전이행렬, 확률벡터, $c_r$, 줄여 쓴 성분 $y_k$, $(Py)_k$와 성분별 순서 $>$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 거듭제곱 $P^n$($n$은 $0$ 이상인 정수)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. 행렬열과 0부터 번호가 붙은 행렬열의 수렴과 극한은 [[limit-of-matrix-sequence|행렬열의 극한]]의 것이고, 정칙 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이다. 실수의 공집합이 아닌 유한 부분집합의 최댓값 $\max$와 최솟값 $\min$은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다.

$r$이 자연수이고 $P$가 정칙 연쇄인 $r \times r$ 전이행렬이라 하자. $q$를 $P^q > O$인 자연수 하나로, $d$를 $d > 0$이고 $P^q$의 모든 성분이 $d$ 이상인 실수 하나로 둔다. $r \times 1$ 행렬 $y$와 $0$ 이상인 정수 $n$에 대하여
$$
\begin{aligned}
M_n &= \max\{(P^n y)_1, \dots, (P^n y)_r\}, \\
m_n &= \min\{(P^n y)_1, \dots, (P^n y)_r\}
\end{aligned}
$$
으로 쓴다($y$는 문맥에서 정해진다). 다음이 성립한다.

1. ($d$의 존재와 크기) 그런 $d$가 있다. 예를 들어 $P^q$의 가장 작은 성분이 그런 $d$이다. 또 $r \ge 2$이면 $0 \le 1 - 2d < 1$이다.
2. (차가 줄어든다) 모든 $r \times 1$ 행렬 $y$와 $0$ 이상인 모든 정수 $n$에서
   $$
   m_n \le m_{n+1} \le M_{n+1} \le M_n
   $$
   이고
   $$
   \begin{aligned}
   &M_{n+q} - m_{n+q} \\
   &\quad \le (1 - 2d)(M_n - m_n)
   \end{aligned}
   $$
   이다.
3. (열에 곱하기) 모든 $r \times 1$ 행렬 $y$에 대하여 실수 $\lambda$가 있어, $0$ 이상인 모든 정수 $n$에서 $m_n \le \lambda \le M_n$이고 0부터 번호가 붙은 행렬열 $(P^n y)_{n \ge 0}$은 $\lambda c_r$로 수렴한다. 특히 $\min\{y_1, \dots, y_r\} \le \lambda \le \max\{y_1, \dots, y_r\}$이다.
4. (극한 행렬) $(P^n)_{n \ge 0}$은 수렴하고, 그 극한 $W$는 어떤 $1 \times r$ 확률벡터 $w$에 대하여 $W = c_r w$, 곧 모든 행이 $w$인 행렬이다. $W$는 전이행렬이다. 또 모든 $r \times 1$ 행렬 $y$에서 (3)의 $\lambda$는
   $$
   \lambda = w_1 y_1 + \cdots + w_r y_r
   $$
   이고, $(P^n y)_{n \ge 0}$은 $Wy$로 수렴한다.
5. (성분이 양수) 모든 $j \in \{1, \dots, r\}$에서 $w_j \ge d$이다. 따라서 $w > O$이다.
6. (빠르기) $r \ge 2$이고 $k$가 $0$ 이상인 정수, $n$이 $n \ge kq$인 정수이면, 모든 $r \times 1$ 행렬 $y$와 모든 $i$에서
   $$
   \begin{aligned}
   &|(P^n y)_i - \lambda| \\
   &\quad \le (1 - 2d)^k (M_0 - m_0)
   \end{aligned}
   $$
   이고($\lambda$는 (3)의 것), 모든 $i$, $j$에서 $|(P^n)_{i,j} - w_j| \le (1 - 2d)^k$이다.
7. (출발 분포) $v$가 $1 \times r$ 확률벡터이면 $(vP^n)_{n \ge 0}$은 $w$로 수렴한다.

$W$와 $w$는 $P$의 거듭제곱의 극한이므로 $q$와 $d$를 어떻게 잡았는지에 기대지 않는다. $W$를 $P$의 **극한 행렬**(limiting matrix)이라 한다.
:::

:::english
Transition matrices, probability vectors, $c_r$, the abbreviated entries $y_k$, $(Py)_k$ and the entrywise order $>$ are as in the entry on probability vectors and transition matrices, and the power $P^n$ ($n$ a nonnegative integer) is the matrix power of the entry on powers of linear maps and matrices. Convergence and limits of sequences of matrices and of sequences of matrices indexed from zero are as in the entry on limits of sequences of matrices, and regular chains are as in the entry on ergodic and regular chains. The maximum $\max$ and minimum $\min$ of a nonempty finite set of real numbers are as in the entry on the maximum and minimum of a finite set.

Let $r$ be a natural number and $P$ an $r \times r$ transition matrix that is a regular chain. Let $q$ be a natural number with $P^q > O$, and $d$ a real number with $d > 0$ such that every entry of $P^q$ is at least $d$. For an $r \times 1$ matrix $y$ and an integer $n \ge 0$ write
$$
\begin{aligned}
M_n &= \max\{(P^n y)_1, \dots, (P^n y)_r\}, \\
m_n &= \min\{(P^n y)_1, \dots, (P^n y)_r\}
\end{aligned}
$$
($y$ is fixed by the context). Then:

1. (Existence and size of $d$) Such a $d$ exists; for example, the smallest entry of $P^q$ is one. Moreover, if $r \ge 2$, then $0 \le 1 - 2d < 1$.
2. (The spread shrinks) For every $r \times 1$ matrix $y$ and every integer $n \ge 0$,
   $$
   m_n \le m_{n+1} \le M_{n+1} \le M_n
   $$
   and
   $$
   \begin{aligned}
   &M_{n+q} - m_{n+q} \\
   &\quad \le (1 - 2d)(M_n - m_n).
   \end{aligned}
   $$
3. (Multiplying a column) For every $r \times 1$ matrix $y$ there is a real number $\lambda$ such that $m_n \le \lambda \le M_n$ for every integer $n \ge 0$ and the sequence $(P^n y)_{n \ge 0}$ indexed from zero converges to $\lambda c_r$. In particular $\min\{y_1, \dots, y_r\} \le \lambda \le \max\{y_1, \dots, y_r\}$.
4. (The limiting matrix) $(P^n)_{n \ge 0}$ converges, and its limit $W$ is $W = c_r w$ for some $1 \times r$ probability vector $w$, that is, the matrix all of whose rows are $w$. $W$ is a transition matrix. Moreover, for every $r \times 1$ matrix $y$, the $\lambda$ of (3) is
   $$
   \lambda = w_1 y_1 + \cdots + w_r y_r,
   $$
   and $(P^n y)_{n \ge 0}$ converges to $Wy$.
5. (Positive entries) $w_j \ge d$ for every $j \in \{1, \dots, r\}$. Hence $w > O$.
6. (Speed) If $r \ge 2$, $k$ is an integer with $k \ge 0$ and $n$ is an integer with $n \ge kq$, then for every $r \times 1$ matrix $y$ and every $i$
   $$
   \begin{aligned}
   &|(P^n y)_i - \lambda| \\
   &\quad \le (1 - 2d)^k (M_0 - m_0)
   \end{aligned}
   $$
   ($\lambda$ as in (3)), and $|(P^n)_{i,j} - w_j| \le (1 - 2d)^k$ for all $i$, $j$.
7. (Initial distribution) If $v$ is a $1 \times r$ probability vector, then $(vP^n)_{n \ge 0}$ converges to $w$.

Since $W$ and $w$ are defined from the limit of the powers of $P$, they do not depend on the choice of $q$ and $d$. $W$ is called the **limiting matrix** of $P$.
:::

## 직관

$P^n y$의 $i$번째 성분은 $P^{n-1} y$의 성분을 $P$의 $i$번째 행을 무게로 평균한 값입니다. 평균을 내면 가장 큰 값은 커지지 않고 가장 작은 값은 작아지지 않으므로, 성분들이 놓인 구간 $[m_n, M_n]$은 $n$이 커질수록 안으로 오그라듭니다((2)의 앞부분). 이것만으로는 구간의 폭이 $0$으로 간다는 보장이 없습니다. 두 상태를 맞바꾸는 행렬처럼 폭이 그대로인 전이행렬도 있기 때문입니다(아래 반례).

정칙 연쇄에서는 $q$단계를 한꺼번에 보면 무게가 모두 $d$ 이상인 평균이 되고, [[contraction-for-a-transition-matrix|전이행렬의 수축 보조정리]]에 의해 폭이 $1 - 2d$배 이하로 줄어듭니다. 그래서 $q$단계마다 폭이 일정한 비율로 줄고, 오그라드는 구간들은 한 점 $\lambda$로 모입니다((3)). 열 $y$로 $j$번째 성분만 $1$인 열을 넣으면 $P^n y$는 $P^n$의 $j$번째 열이므로, 각 열이 성분이 모두 같은 열로 가고, 이것은 $P^n$의 모든 행이 같은 행 $w$로 간다는 말입니다((4)).

확률로 읽으면 $(P^n)_{i,j}$는 $i$에서 출발해 $n$단계 뒤에 $j$에 있을 확률이고, (4)는 오래 지나면 그 확률이 출발점 $i$에 기대지 않고 $w_j$에 가까워진다는 것입니다. (5)는 극한에서도 모든 상태에 양수의 확률이 남는다는 것이고, (7)은 출발점을 확률벡터 $v$로 골라도 같은 $w$로 간다는 것입니다.

## 증명

:::idea
$y$를 고정하고 $D_n = M_n - m_n$으로 둔다. 평균 성질로 $m_n$은 늘고 $M_n$은 준다. 수축 보조정리를 $P^q$에 쓰면 $D_{kq} \le (1 - 2d)^k D_0$이고, $D_n$이 줄어들므로 $D_n \to 0$이다. 단조 수렴 정리로 $m_n$의 극한 $\lambda$를 얻고 조임 정리로 각 성분을 $\lambda$로 보낸다. 열마다 $y$를 $j$번째 성분만 $1$인 열로 두어 $P^n$의 수렴을 얻는다.
:::

:::hint
$P^{n+q} y = P^q (P^n y)$이고 $P^q$는 모든 성분이 $d$ 이상인 전이행렬입니다.
:::

:::hint
$\lambda$와 $(P^n y)_i$는 둘 다 구간 $[m_n, M_n]$에 있으므로 그 차의 절댓값은 $M_n - m_n$ 이하입니다.
:::

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로, 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 번호로 인용한다. 행렬의 곱의 성분은 [[matrix-product|행렬의 곱]]의 (2)이고, 곱의 결합법칙과 단위행렬은 [[matrix-product-properties|행렬의 곱의 성질]]의 (1)과 (4)이다. 거듭제곱에 대해서는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $0$ 이상인 정수 $a$, $b$에서 $P^a P^b = P^{a+b}$이고 $P^{a+1} = P P^a$이다. [[stochastic-matrix|확률벡터와 전이행렬]]의 (2)에 의해 $0$ 이상인 모든 정수 $n$에서 $P^n$은 전이행렬이다. $j \in \{1, \dots, r\}$에 대하여 $j$번째 성분이 $1$이고 나머지 성분이 $0$인 $r \times 1$ 행렬을 $z_j$로 쓴다. 곱의 성분에 의해 $(Az_j)_i$는 $k$번째 항이 $a_{i,k} (z_j)_k$인 열의 합이고, $k \ne j$인 항이 $0$이므로 [[finite-sum-of-vectors|벡터의 유한 합]]의 (H7)에 의해 모든 $r \times r$ 행렬 $A$와 모든 $i$에서 $(Az_j)_i = a_{i,j}$이다.

**(1)의 증명.** $j \in \{1, \dots, r\}$마다 확률벡터와 전이행렬의 (5)를 $y = P^q z_j$에 쓰면 집합 $\{(P^q)_{1,j}, \dots, (P^q)_{r,j}\}$는 공집합이 아닌 유한집합이므로 그 최솟값 $\delta_j$가 있다. 같은 (5)를 $j$번째 성분이 $\delta_j$인 $r \times 1$ 행렬에 쓰면 $\{\delta_1, \dots, \delta_r\}$도 공집합이 아닌 유한집합이므로 그 최솟값 $d_0$이 있다. [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (5)에 의해 모든 $i$, $j$에서 $(P^q)_{i,j} \ge \delta_j \ge d_0$이다(순서의 성질 (1)의 (v)). [[upper-bound-and-supremum|상계와 상한]]의 정의에 의해 최솟값은 그 집합의 원소이므로 $d_0 = \delta_j$인 $j$가 있고, $\delta_j = (P^q)_{i,j}$인 $i$가 있다. $P^q > O$이므로 $d_0 > 0$이다. 따라서 $d = d_0$은 조건을 만족하고, $d_0$은 $P^q$의 가장 작은 성분이다. $r \ge 2$이면 $P^q$는 모든 성분이 $d$ 이상인 전이행렬이므로 [[contraction-for-a-transition-matrix|전이행렬의 수축 보조정리]]의 (3)에 의해 $0 \le 1 - 2d < 1$이다.

이제 $r \times 1$ 행렬 $y$를 고정하고 $0$ 이상인 정수 $n$마다 $D_n = M_n - m_n$으로 둔다. 확률벡터와 전이행렬의 (5)에 의해 $M_n$, $m_n$을 정하는 집합은 공집합이 아닌 유한집합이고, 유한집합의 최댓값과 최솟값의 (1)에 의해 $m_n \le M_n$, 곧 $D_n \ge 0$이다(순서의 성질 (3)의 (i)).

**(2)의 증명.** 결합법칙에 의해 $P^{n+1} y = P (P^n y)$이므로 확률벡터와 전이행렬의 (5)를 $P$와 열 $P^n y$에 쓰면 $M_{n+1} \le M_n$이고 $m_n \le m_{n+1}$이다. $m_{n+1} \le M_{n+1}$은 위에서 보였다. 또 $P^{n+q} y = P^q (P^n y)$이고 $P^q$는 모든 성분이 $d$ 이상인 전이행렬이므로, 수축 보조정리의 (2)를 $P^q$, $d$와 열 $P^n y$에 쓰면 $M_{n+q} - m_{n+q} \le (1 - 2d)(M_n - m_n)$이다.

(2)의 앞부분에서 $M_{n+1} - m_{n+1} \le M_n - m_n$이다(순서의 성질 (3)의 (iii)과 (2)의 (iii)). $0$ 이상인 정수 $t$에 대한 [[mathematical-induction|수학적 귀납법]]과 순서의 성질 (1)의 (v)로, $0$ 이상인 정수 $n$과 $n' = n + t$에서
$m_n \le m_{n'} \le M_{n'} \le M_n$이고 $D_{n'} \le D_n$이다. 이 두 사실을 아래에서 "단조성"이라 부른다.

**(3)의 증명.** 먼저 $(D_n)_{n \ge 1}$이 $0$으로 수렴하고, 또 $r \ge 2$이면 $0$ 이상인 모든 정수 $k$와 $n \ge kq$인 모든 정수 $n$에서 $D_n \le (1 - 2d)^k D_0$임을 보인다.

$D_0 = 0$이면 단조성에 의해 모든 $n$에서 $0 \le D_n \le 0$이므로 $D_n = 0$이고(순서의 성질 (1)의 (ii)), 두 주장이 모두 성립한다. $r = 1$이면 $\{y_1\}$의 최댓값과 최솟값이 모두 $y_1$이므로 $D_0 = 0$이다. 이제 $D_0 > 0$이라 하면 $r \ge 2$이고, $\rho = 1 - 2d$로 두면 (1)에 의해 $0 \le \rho < 1$이다. $0$ 이상인 정수 $k$에 대한 귀납법으로 $D_{kq} \le \rho^k D_0$을 보인다. $k = 0$이면 $\rho^0 = 1$이므로 등식이다. $k$에서 성립하면 (2)를 $n = kq$에 쓰고 $\rho \ge 0$과 순서의 성질 (4)의 (iii)을 쓰면
$$
\begin{aligned}
D_{(k+1)q} &\le \rho D_{kq} \\
&\le \rho \cdot \rho^k D_0 = \rho^{k+1} D_0
\end{aligned}
$$
이다. $n \ge kq$이면 단조성에 의해 $D_n \le D_{kq} \le \rho^k D_0$이다. 이제 $\varepsilon > 0$이라 하자. [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $(\rho^k)$는 $0$으로 수렴하고([[absolute-value|절댓값]]으로 $|\rho| = \rho < 1$), [[limit-of-sum-and-product|합과 곱의 극한]]의 (5)에 의해 $k$번째 항이 $\rho^k D_0$인 수열도 $0$으로 수렴한다. [[limit-of-sequence|수열의 극한]]의 정의에 의해 자연수 $K$가 있어 $|\rho^K D_0| < \varepsilon$이다. 그러면 $Kq$ 이상인 모든 자연수 $n$에서 $0 \le D_n \le \rho^K D_0 < \varepsilon$이므로 $|D_n - 0| < \varepsilon$이다. $Kq$는 자연수이므로 $(D_n)_{n \ge 1}$은 $0$으로 수렴한다.

단조성에 의해 $n$번째 항이 $m_n$인 수열 $(m_n)$(첨자는 자연수)은 단조증가이고 $M_0$을 상계로 가지므로 위로 유계이다. [[monotone-convergence-theorem|단조 수렴 정리]]의 (1)에 의해 이 수열은 어떤 실수 $\lambda$로 수렴하고, 모든 자연수 $n$에서 $m_n \le \lambda$이다. $m_0 \le m_1 \le \lambda$이므로 $n = 0$에서도 성립한다. 또 $M_n = m_n + D_n$이므로 합과 곱의 극한의 (1)에 의해 $(M_n)$은 $\lambda + 0 = \lambda$로 수렴한다. 단조성에 의해 $(M_n)$은 단조감소이고 $m_0$을 하계로 가지므로, 단조 수렴 정리의 (2)와 [[limit-is-unique|극한의 유일성]]에 의해 모든 자연수 $n$에서 $\lambda \le M_n$이고, $\lambda \le M_1 \le M_0$이므로 $n = 0$에서도 성립한다.

모든 $i$와 자연수 $n$에서 유한집합의 최댓값과 최솟값의 (5)에 의해 $m_n \le (P^n y)_i \le M_n$이므로, [[squeeze-lemma|조임 정리]]의 (1)에 의해 $n$번째 항이 $(P^n y)_i$인 수열은 $\lambda$로 수렴한다. $\lambda c_r$의 $(i, 1)$ 성분은 $\lambda$이므로 [[limit-of-matrix-sequence|행렬열의 극한]]의 정의에 의해 $(P^n y)_{n \ge 0}$은 $\lambda c_r$로 수렴한다. 끝으로 $P^0 = I_r$이고 $I_r y = y$이므로 $m_0 = \min\{y_1, \dots, y_r\}$, $M_0 = \max\{y_1, \dots, y_r\}$이고, $m_0 \le \lambda \le M_0$이다.

**(4)의 증명.** $j \in \{1, \dots, r\}$마다 (3)을 $y = z_j$에 써서 얻는 실수를 $\lambda_j$로 쓰고, $j$번째 성분이 $\lambda_j$인 $1 \times r$ 행렬을 $w$로 둔다. 모든 $i$, $j$와 $n$에서 $(P^n z_j)_i = (P^n)_{i,j}$이므로 $(P^n)_{n \ge 0}$의 $(i, j)$ 성분 수열은 $\lambda_j$로 수렴한다. 곱의 성분에 의해 $W = c_r w$의 $(i, j)$ 성분은 $1 \cdot \lambda_j = \lambda_j$이다(길이 $1$인 열의 합, (H0)). 따라서 $(P^n)_{n \ge 0}$은 $W$로 수렴한다. 행렬열의 극한의 (5)의 (iii)에 의해 $W$는 전이행렬이다. $W$의 첫째 행의 성분은 $w_1, \dots, w_r$이므로 모두 $0$ 이상이고 그 합은 $1$이다. 곧 $w$는 확률벡터이다.

$y$가 $r \times 1$ 행렬이면 행렬열의 극한의 (2)의 (iii)에 의해 $(P^n y)_{n \ge 0}$은 $Wy$로 수렴하고, (3)에 의해 $\lambda c_r$로도 수렴하므로 그 (1)에 의해 $\lambda c_r = Wy$이다. 결합법칙에 의해 $Wy = c_r (wy)$이고 $wy$는 성분이 $w_1 y_1 + \cdots + w_r y_r$인 $1 \times 1$ 행렬이므로, 두 쪽의 $(1, 1)$ 성분을 비교하면 $\lambda = w_1 y_1 + \cdots + w_r y_r$이다.

**(5)의 증명.** $y = z_j$로 두면 $P^q z_j$의 성분은 $(P^q)_{1,j}, \dots, (P^q)_{r,j}$이고 모두 $d$ 이상이므로, 유한집합의 최댓값과 최솟값의 (5)에 의해 $m_q \ge d$이다. (3)과 (4)의 증명에 의해 $m_q \le \lambda_j = w_j$이므로 $w_j \ge d > 0$이다.

**(6)의 증명.** $r \ge 2$라 하자. (3)의 증명의 첫 두 문단에서 $n \ge kq$이면 $D_n \le (1 - 2d)^k D_0$이다. $(P^n y)_i$와 $\lambda$는 둘 다 $m_n$ 이상 $M_n$ 이하이므로 $(P^n y)_i - \lambda \le M_n - m_n$이고 $\lambda - (P^n y)_i \le M_n - m_n$이다. 절댓값의 (7)에 의해 $|(P^n y)_i - \lambda| \le D_n \le (1 - 2d)^k D_0$이다. $y = z_j$로 두면 $r \ge 2$이므로 $z_j$의 성분은 $1$과 $0$이 모두 나와 $M_0 - m_0 = 1$이고, $(P^n z_j)_i = (P^n)_{i,j}$이며 (4)의 증명에 의해 $\lambda = w_j$이다.

**(7)의 증명.** 행렬열의 극한의 (2)의 (iii)에 의해 $(vP^n)_{n \ge 0}$은 $vW$로 수렴한다. 결합법칙에 의해 $vW = (vc_r) w$이고, 확률벡터와 전이행렬의 (1)의 (ii)에 의해 $vc_r = I_1$이므로 $vW = I_1 w = w$이다.
:::

## 예시와 반례

:::example[건너뛰는 첫 상태가 있는 두 상태]
$$
P = \begin{pmatrix} 0 & 1 \\ \tfrac{1}{3} & \tfrac{2}{3} \end{pmatrix},
\qquad
P^2 = \begin{pmatrix} \tfrac{1}{3} & \tfrac{2}{3} \\ \tfrac{2}{9} & \tfrac{7}{9} \end{pmatrix}
$$
에서 $P^2 > O$이므로 $q = 2$로 $P$는 정칙 연쇄이고, $P^2$의 가장 작은 성분 $d = \tfrac{2}{9}$를 쓸 수 있습니다. $1 - 2d = \tfrac{5}{9}$이므로 (6)에 의해 $n \ge 2k$이면 $|(P^n)_{i,j} - w_j| \le \left(\tfrac{5}{9}\right)^k$입니다.

이 $P$는 [[examples-of-transition-matrices|전이행렬의 예]]의 (2)에서 $a = 1$, $b = \tfrac{1}{3}$인 경우이고, 그 (2)의 (ii)에 의해 $P^n$은 두 행이 $\left(\tfrac{1}{4}, \tfrac{3}{4}\right)$인 행렬로 수렴합니다. 극한은 하나뿐이므로 $w = \left(\tfrac{1}{4}, \tfrac{3}{4}\right)$이고, (5)의 $w_j \ge \tfrac{2}{9}$도 맞습니다. 실제 차는 $n = 2$에서 $|(P^2)_{1,1} - \tfrac{1}{4}| = \tfrac{1}{12}$로 어림 $\tfrac{5}{9}$보다 훨씬 작습니다. 그 (2)의 (i)에 의해 $P^n - W = \left(-\tfrac{1}{3}\right)^n (I_2 - W)$이므로 실제 차는 한 단계마다 $\tfrac{1}{3}$배가 됩니다. (6)은 수렴의 빠르기의 위쪽 어림일 뿐 정확한 빠르기를 말하지는 않습니다.
:::

:::counterexample[두 상태를 맞바꾸는 행렬의 거듭제곱]
$P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$는 에르고딕 연쇄이지만 정칙 연쇄가 아닙니다. [[examples-of-transition-matrices|전이행렬의 예]]의 (2)의 (iii)에 의해 $P^n$은 $n$이 짝수이면 $I_2$, 홀수이면 $P$이므로 $(1, 1)$ 성분 수열이 $0, 1, 0, 1, \dots$이 되어 $(P^n)_{n \ge 0}$은 수렴하지 않습니다. $y = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$이면 $P^n y$는 $y$와 $\begin{pmatrix} 0 \\ 1 \end{pmatrix}$을 번갈아 가므로 모든 $n$에서 $M_n - m_n = 1$입니다. (2)의 앞부분은 이 행렬에서도 성립하지만, 차를 줄이는 뒷부분이 없으면 결론이 깨집니다.
:::

:::counterexample[빠져나오지 못하는 상태가 있는 두 상태]
$P = \begin{pmatrix} \tfrac{1}{3} & \tfrac{2}{3} \\ 0 & 1 \end{pmatrix}$는 $p_{2,2} = 1$이므로 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (4)에 의해 정칙 연쇄가 아닙니다. 그래도 이 $P$는 [[examples-of-transition-matrices|전이행렬의 예]]의 (2)에서 $a = \tfrac{2}{3}$, $b = 0$인 경우이므로, 그 (2)의 (i)에 의해
$$
P^n = \begin{pmatrix} 3^{-n} & 1 - 3^{-n} \\ 0 & 1 \end{pmatrix}
$$
이고, 그 (2)의 (ii)에 의해 $P^n$은 두 행이 $(0, 1)$인 행렬로 수렴합니다. 극한 행렬의 모든 행이 같은 것은 정칙 연쇄가 아니어도 일어날 수 있습니다. 다만 그 행 $(0, 1)$에는 $0$인 성분이 있어 (5)의 결론은 이 행렬에서 성립하지 않습니다.
:::

## 확인 질문

:::check[상태가 하나뿐이면 이 정리는 무엇을 말하는가?]
$r = 1$이면 [[stochastic-matrix|확률벡터와 전이행렬]]의 (6)에 의해 $P = I_1$이고 모든 $n$에서 $P^n = I_1$입니다. $q = 1$, $d = 1$로 잡을 수 있고, $W = I_1$, $w = I_1$이며 (5)의 $w_1 \ge 1$도 맞습니다. (6)은 $r \ge 2$일 때만 말하는데, $r = 1$이면 $1 - 2d = -1$로 음수가 될 수 있기 때문입니다.
:::

:::check[(6)에서 k = 0 이면 어림은 무엇인가?]
$k = 0$이면 $(1 - 2d)^0 = 1$이므로 모든 $n \ge 0$에서 $|(P^n)_{i,j} - w_j| \le 1$입니다. $(P^n)_{i,j}$와 $w_j$는 둘 다 $0$ 이상 $1$ 이하이므로 이것은 처음부터 참인 어림이고, $k$가 커질 때 비로소 쓸모가 생깁니다.
:::

:::check[(3)의 λ 는 y 의 성분의 산술평균인가?]
늘 그렇지는 않습니다. (4)에 의해 $\lambda = w_1 y_1 + \cdots + w_r y_r$로 $w$를 무게로 한 평균입니다. 위 예시 '건너뛰는 첫 상태가 있는 두 상태'에서 $y = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$이면 $\lambda = \tfrac{1}{4}$이고 산술평균 $\tfrac{1}{2}$과 다릅니다. $w$가 $\left(\tfrac{1}{r}, \dots, \tfrac{1}{r}\right)$일 때에만 모든 $y$에서 산술평균이 됩니다.
:::
