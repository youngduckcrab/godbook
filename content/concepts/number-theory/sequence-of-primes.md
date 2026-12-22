---
title: n번째 소수
title_en: The nth Prime
aliases: [소수의 수열, 소수를 크기순으로 늘어놓은 수열, nth prime number, sequence of primes]
kind: definition
field: number-theory
msc: ["11A41", "11N05"]
level: undergrad
summary: "p₁ = 2 이고 p_{n+1} 이 p_n 보다 큰 가장 작은 소수인 수열로 n번째 소수 p_n 을 정한다. 이 수열은 순증가이고 모든 소수가 정확히 한 번 나온다. p_n 이하인 소수는 정확히 n 개이고, 실수 x 에 대하여 p_n ≤ x < p_{n+1} 인 것은 정확히 x 이하인 소수가 n 개일 때이다. 또 p_n ≥ n + 1 이므로 n 이 커지면 p_n 은 어떤 실수보다도 커진다."
requires: [set, subset, function, injective-surjective-bijective, mathematical-induction, finite-set, number-of-elements-is-unique, real-number-arithmetic, real-order-axioms, order-properties-of-reals, archimedean-property, prime-number, well-ordering-principle, recursion-theorem, floor-function, set-of-primes-is-infinite, prime-counting]
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "2절 Prime Number Theorem, π(x) 의 정의 (p. 3), Remark 2.4 (p. 5)"
    checked: original
    note: "출처는 'p_n denotes the nth prime number' 라고만 적고 π(p_n) = n 을 증명 없이 쓴다. 그 식은 이 항목의 (3)의 (i)이다. 이 항목은 재귀 정리로 수열을 정하고, 모든 소수가 나온다는 것과 (3)을 증명한다. 출처가 p. 3 에서 드는 π(10.5) = 4 는 확인 질문 '$|\\operatorname{Pr}(x)| = 4$인 실수 $x$를 모두 구하라.' 의 답에 드는 x 하나에서의 값이다."
  - ref: stein-elementary-number-theory
    loc: "1.2절 The Sequence of Prime Numbers, Theorem 1.2.1 의 증명과 그 뒤의 예 (p. 11), 1.2.2 소절 Enumerating Primes 의 체 예 (p. 12); 1.2.5 소절의 Table 1.1 (p. 16)"
    checked: original
    note: "출처는 체로 40 보다 작은 소수를 작은 것부터 늘어놓는다. 예 '처음 몇 소수' 의 열 개는 그 목록의 앞부분이고, 같은 예에서 쓰는 100 이하인 소수의 개수 25 는 Table 1.1 의 값이다. Theorem 1.2.1 의 증명은 서로 다른 소수를 모두 곱해 1 을 더한 수의 소인수를 새 소수로 잡고, 이어 2 · 3 · 5 · 7 · 11 · 13 + 1 = 59 · 509 를 들어 그 수 자신은 소수가 아닐 수 있다고 적는다. 반례 '\"가장 작은\"을 빼면: 앞의 수를 모두 곱해 1 을 더하는 수열' 의 수열도 앞의 항을 모두 곱해 1 을 더한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
소수는 [[prime-number|소수]]의 것이고, $\operatorname{Pr}(x)$와 $|\operatorname{Pr}(x)|$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이다. 최소 원소는 [[well-ordering-principle|정렬 원리]]의 것이고, 재귀적으로 정의한다는 것은 [[recursion-theorem|재귀 정리]]의 것이다.

**정의.** 소수 전체의 집합을 이 항목 안에서 $T$로 쓴다. 자연수 $m$에 대하여 $m < q$인 소수 $q$ 전체의 집합은 [[set-of-primes-is-infinite|소수 전체의 집합은 무한집합이다]]의 (2)에 의해 공집합이 아니므로, 정렬 원리의 2번과 1번에 의해 최소 원소를 정확히 하나 갖는다. 이것을 "$m$보다 큰 가장 작은 소수"라 한다.
$$
\begin{aligned}
p_1 &= 2, \\
p_{n+1} &= p_n\text{보다 큰 가장 작은 소수}
\end{aligned}
$$
로 재귀적으로 정의한 함수 $\mathbb{N} \to T$의 $n$에서의 값 $p_n$을 **$n$번째 소수**(nth prime)라 한다. 글자 $p_1, p_2, \dots$은 다른 곳에서 아무 소수의 열에도 쓰이므로, 이 뜻으로 쓸 때는 "$n$번째 소수 $p_n$"이라고 밝힌다.

다음이 성립한다. 아래에서 $m$, $n$은 자연수이고 $p_n$은 $n$번째 소수이다.

1. (순증가와 크기) $m < n$이면 $p_m < p_n$이다. 모든 $n$에서 $n + 1 \le p_n$이다.
2. (모든 소수가 한 번씩) 소수 $q$마다 $q = p_n$인 $n$이 정확히 하나 있다. 또 $p_n < q < p_{n+1}$인 소수 $q$는 없다.
3. (개수와의 관계) $x$를 실수라 하자.
   - (i) $\operatorname{Pr}(p_n) = \{p_1, \dots, p_n\}$이고 $|\operatorname{Pr}(p_n)| = n$이다.
   - (ii) $p_n \le x < p_{n+1}$인 것은 정확히 $|\operatorname{Pr}(x)| = n$일 때이다.
   - (iii) $2 \le x$이면 $p_n \le x < p_{n+1}$인 $n$이 정확히 하나 있고, 그 $n$은 $|\operatorname{Pr}(x)|$이다. $x < 2$인 것은 정확히 $|\operatorname{Pr}(x)| = 0$일 때이다.
4. (끝없이 커진다) 모든 실수 $K$에 대하여 자연수 $N$이 있어, $N$ 이상인 모든 자연수 $n$에서 $K < p_n$이다.
:::

:::english
Primes are as in the entry on prime numbers, and $\operatorname{Pr}(x)$ and $|\operatorname{Pr}(x)|$ are as in the entry on the set and number of primes up to $x$. Least elements are as in the entry on the well-ordering principle, and definition by recursion is as in the recursion theorem.

**Definition.** Write $T$ for the set of all primes, within this entry only. For a natural number $m$, the set of all primes $q$ with $m < q$ is nonempty by (2) of the entry on the infinitude of the set of primes, so by 2 and 1 of the well-ordering principle it has exactly one least element. We call it "the least prime greater than $m$". The value $p_n$ at $n$ of the function $\mathbb{N} \to T$ defined recursively by
$$
\begin{aligned}
p_1 &= 2, \\
p_{n+1} &= \text{the least prime greater than } p_n
\end{aligned}
$$
is called the **$n$th prime**. Since the letters $p_1, p_2, \dots$ are used elsewhere for arbitrary lists of primes, we say "the $n$th prime $p_n$" explicitly when this meaning is intended.

The following hold. Below, $m$ and $n$ are natural numbers and $p_n$ is the $n$th prime.

1. (Strictly increasing, and size) If $m < n$, then $p_m < p_n$. For every $n$, $n + 1 \le p_n$.
2. (Every prime exactly once) For each prime $q$ there is exactly one $n$ with $q = p_n$. Moreover, there is no prime $q$ with $p_n < q < p_{n+1}$.
3. (Relation to the count) Let $x$ be a real number.
   - (i) $\operatorname{Pr}(p_n) = \{p_1, \dots, p_n\}$ and $|\operatorname{Pr}(p_n)| = n$.
   - (ii) $p_n \le x < p_{n+1}$ exactly when $|\operatorname{Pr}(x)| = n$.
   - (iii) If $2 \le x$, there is exactly one $n$ with $p_n \le x < p_{n+1}$, and that $n$ is $|\operatorname{Pr}(x)|$. Also, $x < 2$ exactly when $|\operatorname{Pr}(x)| = 0$.
4. (Growing without bound) For every real number $K$ there is a natural number $N$ such that $K < p_n$ for every natural number $n$ with $n \ge N$.
:::

## 직관

소수를 작은 것부터 줄 세워 번호를 붙인 것이 $p_1 = 2$, $p_2 = 3$, $p_3 = 5$, $p_4 = 7$, $\dots$입니다. 정의는 이 줄 세우기를 "방금 센 소수보다 큰 것 가운데 가장 작은 것"으로 한 걸음씩 합니다. 소수가 끝없이 있으므로 걸음이 멈추지 않고, 늘 가장 작은 것을 잡으므로 건너뛰는 소수가 없습니다.

$|\operatorname{Pr}(x)|$는 수 $x$에서 개수를 읽는 것이고 $p_n$은 개수 $n$에서 수를 읽는 것이라, 둘은 같은 줄을 반대 방향으로 읽습니다. (3)의 (ii)가 그 말입니다. 개수가 $n$인 $x$는 $p_n$부터 $p_{n+1}$ 바로 앞까지입니다. 그래서 $|\operatorname{Pr}(x)|$에 관한 사실에 $x = p_n$을 넣으면 $p_n$에 관한 사실이 됩니다.

## 증명

:::idea
최소 원소로 정했으므로 이웃한 두 항 사이에는 소수가 없다. 소수 $q$에 대하여 $p_n \le q$인 가장 큰 $n$을 보면 $q$는 $p_n$일 수밖에 없다. 개수에 관한 (3)은 이것을 $\operatorname{Pr}(x)$에 옮긴 것이다.
:::

:::hint
$n < p_n$이므로 $p_n \le q$인 $n$은 $q$보다 작습니다. 그런 $n$ 가운데 가장 큰 것이 있습니다.
:::

:::hint
(3)의 (ii)에서 "$|\operatorname{Pr}(x)| = n$이면"의 방향은, $p_M \le x < p_{M+1}$인 $M$을 먼저 찾고 $M = n$임을 보이면 됩니다.
:::

:::proof
**정의가 뜻을 갖는다는 것.** $2$는 소수이므로 $2 \in T$이다. 자연수 $k$와 $m \in T$에 $m$보다 큰 가장 작은 소수를 대응시키는 것은 값이 하나로 정해져 있으므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수 $\mathbb{N} \times T \to T$이고, 재귀 정리에 의해 위의 두 식을 만족하는 함수 $\mathbb{N} \to T$가 정확히 하나 있다. 정의에 의해 모든 $n$에서 $p_n < p_{n+1}$이고, $p_n < q$인 모든 소수 $q$에서 $p_{n+1} \le q$이다.

**(1)** $m$을 고정하고 $n = m + k$라 하여 자연수 $k$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $k = 1$이면 $p_m < p_{m+1}$이고, $p_m < p_{m+k}$이면 $p_{m+k} < p_{m+k+1}$과 (Z6)에 의해 $p_m < p_{m+k+1}$이다. 또 $1 + 1 \le 2 = p_1$이고, $n + 1 \le p_n$이면 $p_n < p_{n+1}$과 (Z1)에 의해 $(n + 1) + 1 \le p_n + 1 \le p_{n+1}$이다.

**(2)** 둘째 문장을 먼저 보인다. $p_n < q$인 소수 $q$는 $p_{n+1} \le q$이므로 $q < p_{n+1}$일 수 없다. 이제 $q$를 소수라 하고 $E = \{n \in \mathbb{N} : p_n \le q\}$로 두자. $2 \le q$이므로 $1 \in E$이고, $n \in E$이면 (1)에 의해 $n < p_n \le q$이므로 $E$는 위로 유계이다. [[well-ordering-principle|정렬 원리]]의 4번에 의해 $E$는 최대 원소 $n$을 갖는다. $n + 1 \notin E$이므로 $p_n \le q < p_{n+1}$이다. 둘째 문장에 의해 $p_n < q$일 수 없으므로 $q = p_n$이다. (1)에 의해 서로 다른 번호의 값은 다르므로 이런 $n$은 하나뿐이다.

**(3)** (i) $1 \le i \le n$이면 (1)에 의해 $p_i \le p_n$이므로 $p_i \in \operatorname{Pr}(p_n)$이다. 거꾸로 $q \in \operatorname{Pr}(p_n)$이면 (2)에 의해 $q = p_i$인 $i$가 있고, $n < i$라면 (1)에 의해 $p_n < p_i = q$가 되어 $q \le p_n$과 어긋나므로 $i \le n$이다. 따라서 $\operatorname{Pr}(p_n) = \{p_1, \dots, p_n\}$이다. $i$에 $p_i$를 대응시키는 함수 $\{1, \dots, n\} \to \operatorname{Pr}(p_n)$은 전사이고 (1)에 의해 단사이므로 전단사이고, [[finite-set|유한집합]]의 정의에 의해 $\operatorname{Pr}(p_n)$은 원소를 $n$개 갖는다.

(ii) $p_n \le x < p_{n+1}$이라 하자. 소수 $q$가 $q \le x$이면 $q < p_{n+1}$이고, (2)의 둘째 문장에 의해 $p_n < q$일 수 없으므로 $q \le p_n$이다. 거꾸로 $q \le p_n$이면 $q \le x$이다. 따라서 $\operatorname{Pr}(x) = \operatorname{Pr}(p_n)$이고 (i)에 의해 $|\operatorname{Pr}(x)| = n$이다.

다음으로 $2 \le x$이면 $p_M \le x < p_{M+1}$인 자연수 $M$이 있음을 보인다. $E = \{k \in \mathbb{N} : p_k \le x\}$는 $1$을 원소로 갖고, $k \in E$이면 $k < p_k \le x$이므로 [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $k \le \lfloor x \rfloor$이다. 정렬 원리의 4번에 의해 $E$는 최대 원소 $M$을 갖고, $M + 1 \notin E$이므로 $p_M \le x < p_{M+1}$이다.

이제 $|\operatorname{Pr}(x)| = n$이라 하자. $1 \le n$이므로 [[prime-counting|x 이하인 소수의 집합과 개수]]의 (1)의 (ii)에 의해 $x < 2$일 수 없고 $2 \le x$이다. 위의 $M$에 대하여 앞에서 보인 방향에 의해 $|\operatorname{Pr}(x)| = M$이므로 $M = n$이고 $p_n \le x < p_{n+1}$이다.

(iii) $2 \le x$이면 그런 $n$이 있음을 (ii)에서 보였고, (ii)에 의해 그것은 $|\operatorname{Pr}(x)|$일 수밖에 없다. 이때 $1 \le |\operatorname{Pr}(x)|$이므로 $|\operatorname{Pr}(x)| = 0$이면 $x < 2$이다. 거꾸로 $x < 2$이면 같은 항목의 (1)의 (ii)에 의해 $|\operatorname{Pr}(x)| = 0$이다.

**(4)** [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $K < N$인 자연수 $N$이 있다. $N \le n$이면 (1)에 의해 $K < N \le n < p_n$이다.
:::

## 예시와 반례

:::example[처음 몇 소수]
$p_1, \dots, p_{10}$은 $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$입니다. (1)의 부등식 $n + 1 \le p_n$은 $n = 1$, $n = 2$에서 등호이고 $n = 3$부터는 $<$입니다($p_3 = 5 > 4$이고 한 번 벌어진 차는 (1)에 의해 줄지 않습니다). $100$ 이하인 소수는 $25$개이고 그 가운데 가장 큰 것은 $97$, 그다음 소수는 $101$이므로 $p_{25} = 97$, $p_{26} = 101$입니다. (3)의 (ii)에 의해 $|\operatorname{Pr}(x)| = 25$인 실수 $x$는 정확히 $97 \le x < 101$인 것입니다.
:::

:::counterexample["가장 작은"을 빼면: 앞의 수를 모두 곱해 1 을 더하는 수열]
$a_1 = 2$이고 $a_{n+1} = a_1 a_2 \cdots a_n + 1$로 정하면 앞의 항보다 큰 수가 차례로 나오지만 $n$번째 소수의 수열은 아닙니다. 처음 다섯 항은 $2, 3, 7, 43, 1807$입니다. $5$를 건너뛰므로 (2)의 첫 문장이 깨지고, $1807 = 13 \cdot 139$는 소수도 아닙니다. 정의에서 "소수"와 "가장 작은"이 모두 필요합니다.
:::

## 확인 질문

:::check[$|\operatorname{Pr}(p_n - 1)|$은 얼마인가?]
$n - 1$입니다. $n = 1$이면 $p_1 - 1 = 1 < 2$이므로 (3)의 (iii)에 의해 $0$입니다. $2 \le n$이면 $p_{n-1} < p_n$에서 $p_{n-1} \le p_n - 1 < p_n$이므로 (3)의 (ii)에 의해 $n - 1$입니다.
:::

:::check[$|\operatorname{Pr}(x)| = 4$인 실수 $x$를 모두 구하라.]
$p_4 = 7$이고 $p_5 = 11$이므로 (3)의 (ii)에 의해 정확히 $7 \le x < 11$인 실수입니다. $x$가 정수일 필요는 없습니다. 예를 들어 $|\operatorname{Pr}(10.9)| = 4$입니다.
:::
