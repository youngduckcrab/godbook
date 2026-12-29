---
title: 길이를 제한한 분할
title_en: Partitions with Bounded Length
aliases: ["항이 k 개인 분할", "길이가 k 인 분할", "partitions into k parts", "partitions with at most k parts", "partitions with difference conditions"]
kind: theorem
field: combinatorics
msc: ["05A17", "05A15", "11P81"]
level: undergrad
summary: "길이가 k 이하인 분할과 정확히 k 인 분할의 생성함수를 구한다. 이웃한 항의 차와 가장 작은 항에 하한을 둔 분할까지 한 전단사로 다루고, 항이 k 개인 분할의 개수의 점화식을 얻는다."
requires: [injective-surjective-bijective, number-of-elements-is-unique, integer-partition, young-diagram, formal-power-series, q-shifted-factorial, partition-generating-function]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.1.1–4.1.2, Definition 4.1.3, p. 205, Example 4.1.4, p. 206, Proposition 4.1.7, pp. 207–209; 4.1.3, Theorem 4.1.10, pp. 211–212; 4.1.5 Partitions with a given largest part, Proposition 4.1.15, p. 216, Corollary 4.1.18, Theorem 4.1.19, pp. 218–219; 4.5 References, p. 274; Exercise A.3.4.11 (a)(b), p. 555"
    checked: original
    note: "(1)은 Corollary 4.1.18 과 Theorem 4.1.19, (2)의 가장 큰 항에 관한 문장은 Proposition 4.1.15 의 진술이다. 출처도 영 그림을 뒤집어 증명한다. 출처는 길이가 k 인 n 의 분할의 개수를 p_k(n) 으로 쓴다. Proposition 4.1.7 의 (b), (c), (g)가 정의 바로 뒤에 적은 사실들이고 (e)가 (5)의 점화식이다. 207–209쪽은 (e)를 1 인 항이 있는지로 나누어 증명하는데, 둘째 확인 질문의 설명과 같다. Exercise A.3.4.11 의 두 등식의 k 번째 항에서 zᵏ 을 뺀 것이 (4)의 첫째 멱급수와 (2)의 멱급수이다. 274쪽이 적는 두 로저스–라마누잔 항등식의 왼쪽은 (4)의 (ii)와 (iii)의 멱급수를 모든 k 에 걸쳐 더한 것이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "3.3 Partitions of Integers, pp. 61–62; Exercises 3.3, 5, 6, p. 62"
    checked: original
    note: "61쪽이 (5)의 점화식을 1 인 항이 있는지로 나누어 얻고, 61–62쪽이 켤레로 (2)의 가장 큰 항에 관한 문장을 말한다. 연습 5 는 (2)의 생성함수를 구하는 문제이고, 예시 '점화식으로 세기'의 여덟 수는 연습 6 이 채우라고 한 표의 줄이다."
  - ref: cohen-introduction-modular-forms
    loc: "3.7절의 Exercise 3.30, 1·3, pp.24–25"
    checked: original
    note: "두 문제가 무한곱을 a 의 거듭제곱으로 펴서 얻는 k번째 계수가, 부호를 빼면 (4)의 (i)의 멱급수와 (2)의 멱급수이다. 출처는 a 에 q 를 곱해 넣는 함수 등식으로 계수를 구하게 한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수의 분할 $\lambda$, 항 $\lambda_i$($i > \ell(\lambda)$이면 $0$), 길이 $\ell(\lambda)$, 크기 $|\lambda|$는 [[integer-partition|수의 분할과 합성열]]의 것이다. $\mathbb{Z}[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]]이고, $(q; q)_k$는 [[q-shifted-factorial|q-포흐하머 기호]], $\operatorname{pt}(n)$은 [[partition-generating-function|분할의 개수와 생성함수]]의 것이다. $\frac{g}{f}$는 가역인 $f$에 대하여 $g f^{-1}$이다. 아래에서 $k$는 $0$ 이상인 정수이다.

**길이가 $k$인 분할의 개수.** $0$ 이상인 정수 $n$에 대하여 길이가 $k$인 $n$의 분할의 개수를 $\operatorname{pt}_k(n)$으로 쓴다. $n < 0$인 정수에서는 $\operatorname{pt}_k(n) = 0$으로 정한다. $\operatorname{pt}_0(0) = 1$이고 $n \ne 0$이면 $\operatorname{pt}_0(n) = 0$이다. $n < k$이면 $\operatorname{pt}_k(n) = 0$이고, $n \ge 0$이면 $\operatorname{pt}(n) = \sum_{k=0}^{n} \operatorname{pt}_k(n)$이다.

다음이 성립한다.

1. (길이가 $k$ 이하) $0$ 이상인 모든 정수 $n$에서 길이가 $k$ 이하인 $n$의 분할의 개수는 모든 항이 $k$ 이하인 $n$의 분할의 개수와 같다. 이 수를 $n$차 계수로 갖는 $\mathbb{Z}[[{q}]]$의 원소는 $\frac{1}{(q; q)_k}$이다.
2. (길이가 $k$) 다음이 성립한다.
   $$
   \sum_{n \ge 0} \operatorname{pt}_k(n) q^n = \frac{q^k}{(q; q)_k}
   $$
   $k \ge 1$이고 $n \ge 0$이면 $\operatorname{pt}_k(n)$은 가장 큰 항이 $k$인 $n$의 분할의 개수와 같다.
3. (차와 가장 작은 항의 하한) $e \ge 0$과 $s \ge 1$이 정수라 하자. 길이가 $k$이고, 모든 항이 $s$ 이상이며, $1 \le i < k$인 모든 $i$에서 $\lambda_i - \lambda_{i+1} \ge e$인 분할 $\lambda$ 전체의 집합을 $\mathcal{G}$, 길이가 $k$ 이하인 분할 전체의 집합을 $\mathcal{L}$이라 하자. $\mu \in \mathcal{L}$에 대하여
   $$
   \begin{gathered}
   \lambda_i = \mu_i + s + e(k - i) \\
   (1 \le i \le k)
   \end{gathered}
   $$
   로 정한 길이 $k$인 분할 $\lambda$를 대응시키는 함수 $\mathcal{L} \to \mathcal{G}$는 전단사이고
   $$
   |\lambda| = |\mu| + sk + e \cdot \frac{k(k-1)}{2}
   $$
   이다. 따라서 $\mathcal{G}$에 속하는 $n$의 분할의 개수를 $n$차 계수로 갖는 $\mathbb{Z}[[{q}]]$의 원소는
   $$
   \frac{q^{sk + ek(k-1)/2}}{(q; q)_k}
   $$
   이다.
4. (자주 쓰는 경우) 다음 분할의 개수를 $n$차 계수로 갖는 $\mathbb{Z}[[{q}]]$의 원소는 각각 오른쪽의 것이다.
   - (i) 길이가 $k$이고 항이 서로 다른 $n$의 분할: $\dfrac{q^{k(k+1)/2}}{(q; q)_k}$
   - (ii) 길이가 $k$이고 이웃한 두 항의 차가 모두 $2$ 이상인 $n$의 분할: $\dfrac{q^{k^2}}{(q; q)_k}$
   - (iii) 길이가 $k$이고 이웃한 두 항의 차가 모두 $2$ 이상이며 $1$인 항이 없는 $n$의 분할: $\dfrac{q^{k^2 + k}}{(q; q)_k}$

   길이가 $0$이나 $1$인 분할에는 이웃한 두 항이 없으므로 차의 조건은 언제나 성립한다.
5. (점화식) $k \ge 1$이면 모든 정수 $n$에서
   $$
   \begin{aligned}
   \operatorname{pt}_k(n) = {}&\operatorname{pt}_{k-1}(n - 1) \\
   &+ \operatorname{pt}_k(n - k)
   \end{aligned}
   $$
   이다.
:::

:::english
Partitions $\lambda$ of numbers, the parts $\lambda_i$ (which are $0$ for $i > \ell(\lambda)$), the length $\ell(\lambda)$, and the size $|\lambda|$ are as in the entry on integer partitions. $\mathbb{Z}[[{q}]]$ is the ring of formal power series with the indeterminate written $q$, $(q; q)_k$ is as in the entry on the $q$-Pochhammer symbol, and $\operatorname{pt}(n)$ is as in the entry on the number of partitions and its generating function. $\frac{g}{f}$ means $g f^{-1}$ for a unit $f$. Below, $k$ is an integer with $k \ge 0$.

**The number of partitions of length $k$.** For an integer $n \ge 0$ the number of partitions of $n$ of length $k$ is written $\operatorname{pt}_k(n)$. For integers $n < 0$ we put $\operatorname{pt}_k(n) = 0$. We have $\operatorname{pt}_0(0) = 1$, and $\operatorname{pt}_0(n) = 0$ for $n \ne 0$. If $n < k$ then $\operatorname{pt}_k(n) = 0$, and if $n \ge 0$ then $\operatorname{pt}(n) = \sum_{k=0}^{n} \operatorname{pt}_k(n)$.

The following hold.

1. (Length at most $k$) For every integer $n \ge 0$, the number of partitions of $n$ of length at most $k$ equals the number of partitions of $n$ with all parts at most $k$. The element of $\mathbb{Z}[[{q}]]$ whose coefficient of degree $n$ is this number is $\frac{1}{(q; q)_k}$.
2. (Length $k$) The following holds.
   $$
   \sum_{n \ge 0} \operatorname{pt}_k(n) q^n = \frac{q^k}{(q; q)_k}
   $$
   If $k \ge 1$ and $n \ge 0$, then $\operatorname{pt}_k(n)$ equals the number of partitions of $n$ whose largest part is $k$.
3. (Lower bounds for the differences and the smallest part) Let $e \ge 0$ and $s \ge 1$ be integers. Let $\mathcal{G}$ be the set of all partitions $\lambda$ of length $k$ with all parts at least $s$ and with $\lambda_i - \lambda_{i+1} \ge e$ for all $i$ with $1 \le i < k$, and let $\mathcal{L}$ be the set of all partitions of length at most $k$. The function $\mathcal{L} \to \mathcal{G}$ sending $\mu \in \mathcal{L}$ to the partition $\lambda$ of length $k$ given by
   $$
   \begin{gathered}
   \lambda_i = \mu_i + s + e(k - i) \\
   (1 \le i \le k)
   \end{gathered}
   $$
   is a bijection, and
   $$
   |\lambda| = |\mu| + sk + e \cdot \frac{k(k-1)}{2}.
   $$
   Hence the element of $\mathbb{Z}[[{q}]]$ whose coefficient of degree $n$ is the number of partitions of $n$ in $\mathcal{G}$ is
   $$
   \frac{q^{sk + ek(k-1)/2}}{(q; q)_k}.
   $$
4. (Frequently used cases) The elements of $\mathbb{Z}[[{q}]]$ whose coefficients of degree $n$ are the numbers of the following partitions are those on the right.
   - (i) Partitions of $n$ of length $k$ with distinct parts: $\dfrac{q^{k(k+1)/2}}{(q; q)_k}$
   - (ii) Partitions of $n$ of length $k$ in which the differences of adjacent parts are all at least $2$: $\dfrac{q^{k^2}}{(q; q)_k}$
   - (iii) Partitions of $n$ of length $k$ in which the differences of adjacent parts are all at least $2$ and no part is $1$: $\dfrac{q^{k^2 + k}}{(q; q)_k}$

   Partitions of length $0$ or $1$ have no adjacent parts, so the condition on differences always holds for them.
5. (Recurrence) If $k \ge 1$, then for all integers $n$
   $$
   \begin{aligned}
   \operatorname{pt}_k(n) = {}&\operatorname{pt}_{k-1}(n - 1) \\
   &+ \operatorname{pt}_k(n - k).
   \end{aligned}
   $$
:::

## 직관

영 그림을 대각선에 대해 뒤집으면 행의 개수와 첫 행의 길이가 바뀝니다. 그래서 항의 개수를 제한하는 것과 항의 크기를 제한하는 것은 같은 수를 셉니다. 항의 크기를 $k$ 이하로 제한한 분할의 생성함수는 이미 알고 있으므로 (1)을 얻습니다.

(3)은 바닥을 깔고 그 위에 쌓는 그림입니다. 이웃한 항의 차가 $e$ 이상이고 가장 작은 항이 $s$ 이상인 분할 가운데 가장 작은 것은 $s$, $s + e$, $s + 2e$, $\dots$를 거꾸로 놓은 계단입니다. 조건을 만족하는 분할에서 이 계단을 빼면 행마다 $0$ 이상인 수가 남고, 여전히 위의 행이 아래의 행보다 짧지 않습니다. 남은 것은 아무 조건도 없는, 길이가 $k$ 이하인 분할입니다. 거꾸로 그런 분할에 계단을 얹으면 조건이 되살아납니다. 생성함수에서 계단은 $q$의 거듭제곱 하나가 되고 나머지는 $\frac{1}{(q; q)_k}$입니다.

예를 들어 항이 서로 다르다는 것은 이웃한 차가 $1$ 이상이라는 것이고, 이때 계단은 $k, k - 1, \dots, 1$이어서 크기가 $\frac{k(k+1)}{2}$입니다. 차가 $2$ 이상이면 계단은 홀수 $2k - 1, \dots, 3, 1$이고 크기가 $k^2$입니다.

## 증명

:::idea
(1)은 켤레 분할로 증명한다. (3)은 계단 $s + e(k - i)$를 더하고 빼는 것이 서로 역이라는 것을 확인한다. 나머지는 (3)에 수를 넣거나 생성함수의 계수를 비교해 얻는다.
:::

:::hint
$\lambda_k - s$와 $\lambda_i - \lambda_{i+1} - e$가 모두 $0$ 이상이라는 것이 $\mu$가 분할이라는 것과 같다.
:::

:::hint
(5)는 $(q; q)_k = (q; q)_{k-1} (1 - q^k)$를 쓴다.
:::

:::proof
**정의에 관한 확인.** 길이가 $0$인 분할은 크기가 $0$인 빈 분할뿐이다. [[integer-partition|수의 분할과 합성열]]의 (3)에 의해 $n$의 분할의 길이는 $n$ 이하이므로 $n < k$이면 $\operatorname{pt}_k(n) = 0$이고, $n$의 분할을 길이로 나누면 $\operatorname{pt}(n) = \sum_{k=0}^{n} \operatorname{pt}_k(n)$이다.

**1의 증명.** $\lambda$에 켤레 분할 $\lambda'$을 대응시키는 함수는 $n$의 분할 전체에서 자신으로 가는 [[injective-surjective-bijective|전단사]]이고 $\lambda'_1 = \ell(\lambda)$이다([[young-diagram|영 그림과 켤레 분할]]의 (3)의 (ii), (iii)). $\lambda'_1$은 $\lambda'$의 가장 큰 항이므로(빈 분할이면 $0$), $\ell(\lambda) \le k$인 것은 정확히 $\lambda'$의 모든 항이 $k$ 이하일 때이다. 따라서 두 개수는 같다([[number-of-elements-is-unique|원소의 개수의 유일성]]). 생성함수는 [[partition-generating-function|분할의 개수와 생성함수]]의 (3)의 (ii)이다.

**3의 증명.** $k = 0$이면 $\mathcal{L}$과 $\mathcal{G}$는 모두 $\{\emptyset\}$이고 주장이 성립한다. $k \ge 1$이라 하자.

$\mu \in \mathcal{L}$이고 $1 \le i \le k$에서 $\lambda_i = \mu_i + s + e(k - i)$라 하자. $\lambda_k = \mu_k + s \ge s \ge 1$이고, $1 \le i < k$이면 $\lambda_i - \lambda_{i+1} = (\mu_i - \mu_{i+1}) + e \ge e \ge 0$이다. 따라서 $\lambda = (\lambda_1, \dots, \lambda_k)$는 길이가 $k$인 분할이고, 모든 항이 $\lambda_k$ 이상이므로 $s$ 이상이며, $\lambda \in \mathcal{G}$이다. 크기는
$$
\begin{aligned}
|\lambda| &= \sum_{i=1}^{k} \mu_i + sk + e \sum_{i=1}^{k} (k - i) \\
&= |\mu| + sk + e \cdot \frac{k(k-1)}{2}
\end{aligned}
$$
이다. 여기서 $\ell(\mu) \le k$이므로 $\sum_{i=1}^{k} \mu_i = |\mu|$이고([[integer-partition|수의 분할과 합성열]]의 (2)), $\sum_{i=1}^{k} (k - i) = 0 + 1 + \cdots + (k - 1)$이다.

거꾸로 $\lambda \in \mathcal{G}$라 하자. $1 \le i \le k$이면 $\mu_i = \lambda_i - s - e(k - i)$, $i > k$이면 $\mu_i = 0$으로 둔다. $\mu_k = \lambda_k - s \ge 0$이고 $1 \le i < k$이면 $\mu_i - \mu_{i+1} = \lambda_i - \lambda_{i+1} - e \ge 0$이므로, 이 수들은 $0$ 이상이고 $\mu_i \ge \mu_{i+1}$이며 $i > k$에서 $0$이다. 같은 항목의 (2)에 의해 이 수들을 항으로 갖는 분할 $\mu$가 정확히 하나 있고 $\ell(\mu) \le k$이다. 두 대응은 같은 수를 더하고 빼는 것이므로 서로 역이다.

따라서 $N = sk + e \cdot \frac{k(k-1)}{2}$라 하면, $\mathcal{G}$에 속하는 $n$의 분할의 개수는 $n \ge N$이면 길이가 $k$ 이하인 $n - N$의 분할의 개수이고 $n < N$이면 $0$이다. (1)과 [[formal-power-series|형식적 멱급수환]]의 (4)에 의해 그 생성함수는 $q^N \cdot \frac{1}{(q; q)_k}$이다.

**2의 증명.** (3)에서 $e = 0$, $s = 1$이면 $\mathcal{G}$는 길이가 $k$인 분할 전체이고 $N = k$이다. 둘째 문장은 (1)의 증명처럼 켤레로 옮기면 $\ell(\lambda) = k$인 것이 $\lambda'_1 = k$인 것과 같다는 데서 나온다.

**4의 증명.** 항이 서로 다른 것은 $1 \le i < k$인 모든 $i$에서 $\lambda_i - \lambda_{i+1} \ge 1$인 것과 같고, $1$인 항이 없는 것은 모든 항이 $2$ 이상인 것과 같다. (3)에서 차례로 $(e, s) = (1, 1), (2, 1), (2, 2)$로 두면 $q$의 지수는 각각
$$
\begin{gathered}
k + \frac{k(k-1)}{2} = \frac{k(k+1)}{2}, \\
k + k(k - 1) = k^2, \\
2k + k(k - 1) = k^2 + k
\end{gathered}
$$
이다.

**5의 증명.** $k \ge 1$이라 하고 $T_k = \sum_{n \ge 0} \operatorname{pt}_k(n) q^n$으로 두자. $(q; q)_k = (q; q)_{k-1} (1 - q^k)$이므로([[q-shifted-factorial|q-포흐하머 기호]]의 (1)) (2)에 의해
$$
(1 - q^k) T_k = \frac{q^k}{(q; q)_{k-1}} = q\, T_{k-1}
$$
이다. 따라서 $T_k = q\, T_{k-1} + q^k T_k$이고, $n \ge 0$에서 $n$차 계수를 비교하면 주장을 얻는다. [[formal-power-series|형식적 멱급수환]]의 (4)에서 $n - 1 < 0$이나 $n - k < 0$이면 해당하는 계수가 $0$이라는 것은 음의 정수에서 $0$으로 정한 약속과 맞는다. $n < 0$이면 세 수가 모두 $0$이다.
:::

## 예시와 반례

:::example[점화식으로 세기]
(5)를 거듭 쓰면 $8$의 분할을 길이로 나누어 셀 수 있습니다. 예를 들어 $\operatorname{pt}_3(8) = \operatorname{pt}_2(7) + \operatorname{pt}_3(5) = 3 + 2 = 5$입니다. 앞의 $3$은 $(6, 1, 1)$, $(5, 2, 1)$, $(4, 3, 1)$처럼 $1$인 항이 있는 것이고, 뒤의 $2$는 $(4, 2, 2)$, $(3, 3, 2)$처럼 $1$인 항이 없는 것입니다. $k = 1, \dots, 8$에서 $\operatorname{pt}_k(8)$은 차례로 $1, 4, 5, 5, 3, 2, 1, 1$이고 더하면 $\operatorname{pt}(8) = 22$입니다.
:::

:::example[계단을 빼기]
$\lambda = (9, 6, 2)$는 길이가 $3$이고 이웃한 차가 $3$과 $4$입니다. (4)의 (ii)의 계단은 $(5, 3, 1)$이고, 빼면 $\mu = (4, 3, 1)$입니다. $1$인 항이 없으므로 (iii)의 계단 $(6, 4, 2)$를 뺄 수도 있고, 이때 $\mu = (3, 2)$입니다. 크기는 $17 = 9 + 8 = 12 + 5$로 맞습니다.
:::

:::example[이웃한 차가 $2$ 이상인 $10$의 분할]
(4)의 (ii)에서 길이가 $1$인 것은 $\frac{q}{1 - q}$의 $10$차 계수 $1$개, 길이가 $2$인 것은 $\frac{q^4}{(1 - q)(1 - q^2)}$의 $10$차 계수 $4$개, 길이가 $3$인 것은 $\frac{q^9}{(1 - q)(1 - q^2)(1 - q^3)}$의 $10$차 계수 $1$개입니다. 길이가 $4$ 이상이면 크기가 $16$ 이상입니다. 실제로 $(10)$, $(9, 1)$, $(8, 2)$, $(7, 3)$, $(6, 4)$, $(6, 3, 1)$의 $6$개입니다.
:::

:::counterexample[길이와 가장 큰 항을 한 분할에서 비교하기]
(1)과 (2)는 개수가 같다는 말이지 한 분할에서 길이와 가장 큰 항이 같다는 말이 아닙니다. $(3, 1)$은 길이가 $2$이고 가장 큰 항이 $3$입니다. 켤레인 $(2, 1, 1)$에서 두 수가 바뀝니다.
:::

## 확인 질문

:::check[$k = 0$이면 (1)–(4)의 식은 무엇을 말하는가?]
$(q; q)_0 = 1$이고 $q$의 지수가 모두 $0$이므로 식은 모두 $1$입니다. 길이가 $0$인 분할은 빈 분할 하나이고 그 크기는 $0$이므로 맞습니다.
:::

:::check[(5)를 생성함수 없이 설명하면 어떻게 되는가?]
길이가 $k$인 $n$의 분할 가운데 $1$인 항이 있는 것은 $1$을 하나 지워 길이가 $k - 1$인 $n - 1$의 분할로 바꿀 수 있고, $1$을 붙이면 되돌아옵니다. $1$인 항이 없는 것은 모든 항에서 $1$을 빼어 길이가 그대로 $k$인 $n - k$의 분할로 바꿀 수 있고, 모든 항에 $1$을 더하면 되돌아옵니다. 두 경우를 더한 것이 (5)입니다.
:::
