---
title: 평면 분할의 개수의 점화식
title_en: A Recurrence for the Number of Plane Partitions
aliases: ["약수의 제곱의 합과 평면 분할", "평면 분할의 개수 구하기", "recurrence for plane partitions", "n pp(n) = sum sigma_2(k) pp(n-k)"]
kind: theorem
field: combinatorics
msc: ["05A17", "11P81", "11A25"]
level: undergrad
summary: "n 과 n 의 평면 분할의 개수의 곱을, 더 작은 수의 평면 분할의 개수에 약수의 제곱의 합을 곱해 더한 것으로 쓰는 점화식을 증명한다. 맥마흔의 무한곱에 로그 도함수를 써서 얻고, 이것으로 10 까지의 값을 구한다."
requires: [cartesian-product, formal-power-series, summable-family-of-power-series, formal-infinite-product, rescaling-substitution-of-power-series, index-operator-on-power-series, field, ring-examples, real-number-arithmetic, sum-over-a-finite-set-in-an-abelian-group, finite-sums-in-a-ring, divisor-pairs, divisor-power-sums, plane-partition, macmahon-formula]
proof: full
sources:
  - ref: bal-bhatnagar-partition-frequency
    loc: "2. Enumeration of Partitions, Examples 2.1 의 (5) (p. 9); 3. Connection with arithmetic functions, Proposition 3.1 (p. 10), Remarks 의 (1), (4) (p. 11), Example 3.1 (pp. 11–12)"
    checked: original
    note: "(2)는 Example 3.1 이 평면 분할의 'well-known recursion' 으로 적는 식이다. 출처의 PL(n) 이 pp(n) 이다. (1)은 식 (3.3b)에서 z = 1, b_k = k 로 둔 것이다. 출처는 분할에 나오는 항의 개수를 세는 행렬로 이 식들을 얻고, Remarks 의 (4)에서 이런 결과가 로그 도함수로 얻어지던 것이라고 말한다. 이 항목의 증명은 그 로그 도함수의 길이다. 확인 질문 '지수를 바꾼 무한곱에서는 점화식이 어떻게 되나요?' 는 식 (3.1)과 (3.3a)에서 z = 1 로 둔 일반 꼴이다. 출처는 모든 b_k 를 r 로 둔 경우의 점화식도 적는다(p. 12)."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$의 평면 분할의 개수 $\operatorname{pp}(n)$은 [[plane-partition|평면 분할]]의 것이고, 자연수 $k$의 약수의 제곱의 합 $\sigma_2(k)$는 [[divisor-power-sums|약수의 거듭제곱의 합]]에서 지수를 $2$로 둔 것이다. 곧 $\sigma_2(k)$는 $k$의 양의 약수 $d$ 전체에서 $d^2$을 더한 수이다. 정수는 실수이고 정수끼리의 합과 곱은 어느 쪽에서 계산하든 같으므로([[real-number-arithmetic|실수의 계산 법칙]]의 (K7)) $\sigma_2(k)$를 정수로 쓴다. $\mathbb{Z}[[{q}]]$는 정수의 환 $\mathbb{Z}$([[ring-examples|환의 예]]) 위의 [[formal-power-series|형식적 멱급수환]]이고, $\operatorname{idx}$는 [[index-operator-on-power-series|계수에 번호를 곱하는 연산자]]이다. $\sum_{k=1}^{n}$은 [[finite-sums-in-a-ring|환의 유한 합]]을 $\mathbb{Z}$에서 쓴 것이고 $n = 0$이면 빈 합 $0$이다.

다음이 성립한다.

1. (생성함수로 쓴 꼴) $P = \sum_{n \ge 0} \operatorname{pp}(n)\, q^n$이라 하면
   $$
   \operatorname{idx}(P) = P \cdot \sum_{n \ge 1} \sigma_2(n)\, q^n
   $$
   이다. $\sum_{n \ge 1} \sigma_2(n)\, q^n$은 상수항이 $0$이고 $n \ge 1$이면 $n$차 계수가 $\sigma_2(n)$인 형식적 멱급수이다.
2. (점화식) $n \ge 0$인 모든 정수 $n$에서
   $$
   n \operatorname{pp}(n) = \sum_{k=1}^{n} \sigma_2(k) \operatorname{pp}(n - k)
   $$
   이다. $\operatorname{pp}(0) = 1$이므로 이 식은 $n \ge 1$에서 $\operatorname{pp}(n)$을 앞의 값들로 정한다.
3. (값) $n = 5, 6, 7, 8, 9, 10$일 때 $\operatorname{pp}(n)$은 차례로 $24$, $48$, $86$, $160$, $282$, $500$이다.
:::

:::english
The number $\operatorname{pp}(n)$ of plane partitions of $n$ is as in the entry on plane partitions, and the sum $\sigma_2(k)$ of the squares of the divisors of a positive integer $k$ is that of the entry on sums of powers of divisors with exponent $2$; that is, $\sigma_2(k)$ is the sum of $d^2$ over all positive divisors $d$ of $k$. Integers are real numbers, and sums and products of integers are the same whether computed as integers or as real numbers (by (K7) of the entry on real number arithmetic), so we treat $\sigma_2(k)$ as an integer. $\mathbb{Z}[[{q}]]$ is the ring of formal power series over the integers, and $\operatorname{idx}$ is the operator multiplying coefficients by their index. $\sum_{k=1}^{n}$ is a finite sum in the ring $\mathbb{Z}$, which is the empty sum $0$ for $n = 0$.

The following hold.

1. (In terms of generating functions) Put $P = \sum_{n \ge 0} \operatorname{pp}(n)\, q^n$. Then
   $$
   \operatorname{idx}(P) = P \cdot \sum_{n \ge 1} \sigma_2(n)\, q^n.
   $$
   Here $\sum_{n \ge 1} \sigma_2(n)\, q^n$ is the formal power series with constant term $0$ whose coefficient of degree $n$ is $\sigma_2(n)$ for $n \ge 1$.
2. (Recurrence) For every integer $n \ge 0$,
   $$
   n \operatorname{pp}(n) = \sum_{k=1}^{n} \sigma_2(k) \operatorname{pp}(n - k).
   $$
   Since $\operatorname{pp}(0) = 1$, this determines $\operatorname{pp}(n)$ for $n \ge 1$ from the preceding values.
3. (Values) For $n = 5, 6, 7, 8, 9, 10$, $\operatorname{pp}(n)$ is $24$, $48$, $86$, $160$, $282$, $500$, respectively.
:::

## 직관

무한곱은 모양이 간단하지만 계수를 구하려고 펼치면 항이 빠르게 많아집니다. 계수에 번호를 곱하는 연산자는 곱을 합으로 바꾸어 줍니다. 인수가 $a_m$인 곱 $P$에서 $\operatorname{idx}(P)$를 $P$로 나눈 것은 인수마다 $\operatorname{idx}(a_m)$을 $a_m$으로 나눈 것의 합입니다. 미분에서 $\ln$의 도함수가 하는 일과 같습니다.

수의 분할의 개수에도 같은 꼴의 점화식이 있습니다. [[partition-numbers-and-divisor-sums|분할의 개수와 약수의 합]]에서는 $\sigma_2$ 자리에 약수의 합 $\sigma_1$이 옵니다. 평면 분할에서는 인수 $(1 - q^m)^{-1}$이 $m$번 나오므로 약수 $m$이 보태는 양이 $m$에서 $m \cdot m = m^2$으로 바뀝니다. 약수의 제곱은 여기서 나옵니다.

## 증명

:::idea
맥마흔의 공식의 인수 $(1 - q^m)^{-m}$ 하나에서 $\operatorname{idx}(a_m)\, a_m^{-1}$을 구하면 $m^2 q^m (1 - q^m)^{-1}$이다. 이것을 $q$의 거듭제곱의 합으로 펼쳐 $m$에 대하여 더하고, $q^n$이 나오는 $m$이 $n$의 약수라는 것을 본다.
:::

:::hint
$f = 1 - q^m$이면 $\operatorname{idx}(f)$는 무엇인가? $\operatorname{idx}(f^m)$은?
:::

:::proof
**(1)의 증명.** $m \ge 1$이면 $f_m = 1 - q^m$, $a_m = (f_m^{\,m})^{-1}$로 둔다. $a_m = (f_m^{-1})^m = (1 - q^m)^{-m}$이다. [[macmahon-formula|평면 분할의 생성함수]]의 (2)에 의해 $(a_m)_{m \ge 1}$은 곱할 수 있고 $P = \prod_{m \ge 1} a_m$이다. $a_m$은 모두 [[field|가역원]]이므로 [[index-operator-on-power-series|계수에 번호를 곱하는 연산자]]의 (4)에 의해 $(\operatorname{idx}(a_m)\, a_m^{-1})_{m \ge 1}$은 합산 가능하고
$$
\operatorname{idx}(P) = P \sum_{m \ge 1} \operatorname{idx}(a_m)\, a_m^{-1}
$$
이다.

$m \ge 1$을 하나 정한다. 같은 항목의 (1)에 의해 $\operatorname{idx}(f_m) = -m q^m$이고
$$
\begin{aligned}
\operatorname{idx}(f_m^{\,m}) &= m f_m^{\,m-1} \operatorname{idx}(f_m) \\
&= -m^2 q^m f_m^{\,m-1}
\end{aligned}
$$
이다. 같은 항목의 (3)을 $f_m^{\,m}$에 쓰면
$$
\begin{aligned}
\operatorname{idx}(a_m)\, a_m^{-1} &= -\operatorname{idx}(f_m^{\,m})\, (f_m^{\,m})^{-1} \\
&= m^2 q^m (1 - q^m)^{-1} \\
&= \sum_{j \ge 1} m^2 q^{mj}
\end{aligned}
$$
이다. 마지막 등식은 [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (2)의 (iv)에서 $(1 - q^m)^{-1} = \sum_{r \ge 0} q^{mr}$이고, [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (5)의 (ii)로 $m^2 q^m$을 곱한 뒤 $j = r + 1$로 첨자를 바꾼 것이다.

$n \ge 0$이면 $mj = n$인 $(m, j) \in \mathbb{N} \times \mathbb{N}$은 $m, j \le n$이므로 유한 개이다. 따라서 합산 가능한 멱급수의 족의 (2)의 (ii)에 의해 $(m^2 q^{mj})_{(m, j) \in \mathbb{N} \times \mathbb{N}}$은 합산 가능하고, 같은 항목의 (4)에 의해
$$
\sum_{m \ge 1} \sum_{j \ge 1} m^2 q^{mj} = \sum_{(m, j) \in \mathbb{N} \times \mathbb{N}} m^2 q^{mj}
$$
이다. 오른쪽의 $n$차 계수는 $mj = n$인 $(m, j)$ 위의 $m^2$의 합이다. $n = 0$이면 그런 쌍이 없으므로 $0$이다. $n \ge 1$이면 $mj = n$인 $j$는 $m$이 $n$의 약수일 때 정확히 하나 있고 아니면 없으므로, 이 합은 $n$의 양의 약수 $m$ 위의 $m^2$의 합 $\sigma_2(n)$이다. 그러므로 $\sum_{m \ge 1} \operatorname{idx}(a_m)\, a_m^{-1} = \sum_{n \ge 1} \sigma_2(n)\, q^n$이고 (1)이 나온다.

**(2)의 증명.** (1)의 왼쪽의 $n$차 계수는 $n \operatorname{pp}(n)$이다. 오른쪽의 $n$차 계수는 형식적 멱급수의 곱의 정의에 의해 $\sum_{k=1}^{n} \sigma_2(k) \operatorname{pp}(n - k)$이다. 둘째 인수의 상수항이 $0$이므로 $k = 0$인 항은 없다. [[plane-partition|평면 분할]]의 (4)에 의해 $\operatorname{pp}(0) = 1$이다. $n \ge 1$이면 (2)의 오른쪽은 $\operatorname{pp}(0), \dots, \operatorname{pp}(n-1)$로 정해지고, $n x$의 값이 정해지면 정수 $x$가 정해지므로 $\operatorname{pp}(n)$이 정해진다.

**(3)의 증명.** 약수의 제곱을 더하면 $\sigma_2(1), \dots, \sigma_2(10)$은 $1, 5, 10, 21, 26, 50, 50, 85, 91, 130$이다. 평면 분할의 (4)에 의해 $\operatorname{pp}(0), \dots, \operatorname{pp}(4)$는 $1, 1, 3, 6, 13$이다. (2)의 오른쪽을 $k = 1, 2, \dots, n$의 차례로 적어 더하면 다음 표와 같다. 줄마다 마지막 칸은 합을 $n$으로 나눈 몫이고, 다음 줄에서 쓴다.

| $n$ | $\sigma_2(k) \operatorname{pp}(n - k)$ | 합 | $\operatorname{pp}(n)$ |
|---|---|---|---|
| $5$ | $13$, $30$, $30$, $21$, $26$ | $120$ | $24$ |
| $6$ | $24$, $65$, $60$, $63$, $26$, $50$ | $288$ | $48$ |
| $7$ | $48$, $120$, $130$, $126$, $78$, $50$, $50$ | $602$ | $86$ |
| $8$ | $86$, $240$, $240$, $273$, $156$, $150$, $50$, $85$ | $1280$ | $160$ |
| $9$ | $160$, $430$, $480$, $504$, $338$, $300$, $150$, $85$, $91$ | $2538$ | $282$ |
| $10$ | $282$, $800$, $860$, $1008$, $624$, $650$, $300$, $255$, $91$, $130$ | $5000$ | $500$ |
:::

## 예시와 반례

:::example[$\operatorname{pp}(11)$ 구하기]
$\sigma_2(11) = 1 + 121 = 122$입니다. $\sigma_2(1), \dots, \sigma_2(11)$을 $\operatorname{pp}(10), \dots, \operatorname{pp}(0)$에 차례로 곱하면
$$
\begin{aligned}
&500,\ 1410,\ 1600,\ 1806,\ 1248,\ 1200, \\
&650,\ 510,\ 273,\ 130,\ 122
\end{aligned}
$$
이고 합은 $9449 = 11 \cdot 859$입니다. 그래서 $\operatorname{pp}(11) = 859$입니다. 같은 $11$의 분할은 $56$개입니다.
:::

:::example[인수 하나에서 확인하기]
$m = 2$이면 $a_2 = (1 - q^2)^{-2} = 1 + 2q^2 + 3q^4 + 4q^6 + \cdots$이고 $\operatorname{idx}(a_2) = 4q^2 + 12q^4 + 24q^6 + \cdots$입니다. 한편 $a_2$에 $4(q^2 + q^4 + q^6 + \cdots)$을 곱하면 $q^2$, $q^4$, $q^6$의 계수가 $4 \cdot 1$, $4(1 + 2)$, $4(1 + 2 + 3)$이어서 $4, 12, 24$로 같습니다. $4 = 2^2$은 짝수마다 약수 $2$가 보태는 양입니다.
:::

:::counterexample[$\sigma_2$ 대신 $\sigma_1$을 쓴 점화식]
첫 값을 $1$로 두고 $\sigma_2$를 약수의 합 $\sigma_1$로 바꾸어 계산하면 평면 분할의 개수가 나오지 않습니다. $n = 2$에서 오른쪽이 $1 \cdot 1 + 3 \cdot 1 = 4$이므로 값이 $2$가 되는데 $\operatorname{pp}(2) = 3$입니다. 이렇게 얻는 수는 $1, 1, 2, 3, 5, 7, 11, \dots$로 이어지는 수의 분할의 개수입니다.
:::

:::counterexample[행의 수를 제한한 개수에 같은 식을 쓰면]
행이 두 개 이하인 평면 분할의 개수는 $n = 0, 1, 2, 3$에서 $1, 1, 3, 5$입니다. 이 수에 (2)의 식을 쓰면 $n = 3$에서 오른쪽이 $1 \cdot 3 + 5 \cdot 1 + 10 \cdot 1 = 18$이고 왼쪽은 $3 \cdot 5 = 15$입니다. 무한곱에서 $m \ge 3$인 인수의 지수가 $m$이 아니라 $2$이므로 약수 $3$은 $3^2 = 9$가 아니라 $3 \cdot 2 = 6$을 보탭니다. $10$을 $1 + 6 = 7$로 고치면 $3 + 5 + 7 = 15$로 맞습니다.
:::

## 확인 질문

:::check[$\operatorname{pp}(0) = 1$ 하나만 알고 (2)로 $\operatorname{pp}(3)$까지 구해 보세요.]
$\operatorname{pp}(1) = \sigma_2(1) \cdot 1 = 1$입니다. $2 \operatorname{pp}(2) = 1 \cdot 1 + 5 \cdot 1 = 6$이므로 $\operatorname{pp}(2) = 3$이고, $3 \operatorname{pp}(3) = 1 \cdot 3 + 5 \cdot 1 + 10 \cdot 1 = 18$이므로 $\operatorname{pp}(3) = 6$입니다. 직접 센 값과 같습니다.
:::

:::check[지수를 바꾼 무한곱에서는 점화식이 어떻게 되나요?]
$b_1, b_2, \dots$가 $0$ 이상인 정수이고 $\sum_{n \ge 0} c_n q^n = \prod_{m \ge 1} (1 - q^m)^{-b_m}$이면, 증명의 $m^2 q^{mj}$이 $m b_m q^{mj}$으로 바뀝니다. 그래서 $n c_n = \sum_{k=1}^{n} g(k)\, c_{n-k}$이고, $g(k)$는 $k$의 양의 약수 $d$ 위의 $d\, b_d$의 합입니다. 모든 $b_m$이 $1$이면 $g = \sigma_1$이고 $b_m = m$이면 $g = \sigma_2$입니다.
:::

:::check[(2)의 오른쪽의 항은 하나하나가 $n$으로 나누어떨어지나요?]
그렇지 않습니다. $n = 5$이면 첫 항이 $\sigma_2(1) \operatorname{pp}(4) = 13$이고 $5$로 나누어떨어지지 않습니다. 합 $120$만 $5$로 나누어떨어집니다. 합이 $n$의 배수라는 것은 왼쪽이 $n$과 정수 $\operatorname{pp}(n)$의 곱이라는 데서 나옵니다.
:::
