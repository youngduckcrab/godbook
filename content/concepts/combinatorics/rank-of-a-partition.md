---
title: 분할의 랭크
title_en: The Rank of a Partition
aliases: ["다이슨의 랭크", "Dyson's rank", "rank of a partition", "Rk(λ)"]
kind: definition
field: combinatorics
msc: ["05A17", "11P83", "05A15"]
level: undergrad
summary: "가장 큰 항에서 항의 개수를 뺀 수를 분할의 랭크로 정한다. 켤레 분할로 가면 부호가 바뀐다는 것과 랭크까지 세는 생성함수를 증명하고, 작은 수의 분할을 랭크의 나머지로 나누어 센다."
requires: [injective-surjective-bijective, integers-modulo-n, congruence-modulo-n, ring, field, integer-partition, young-diagram, formal-power-series, summable-family-of-power-series, q-shifted-factorial, partition-generating-function, durfee-square-identity]
sources:
  - ref: garvan-dyson-rank-conjectures
    loc: "1. Some guesses in the theory of partitions, pp. 1–2"
    checked: original
    note: "랭크의 정의(가장 큰 항에서 항의 개수를 뺀 것)와 다이슨이 랭크를 정한 까닭. 랭크의 나머지로 나눈 묶음에 관한 다이슨의 추측 (1.4), (1.5), 그 증명의 역사, 크랭크라는 이름도 여기에 있다. (3)은 (1.4)와 (1.5)에서 n = 0 인 경우이고, 예시 '$9$의 분할의 랭크'는 (1.4)에서 n = 1 인 경우이다. 출처는 법 11 에 대한 같은 추측이 거짓이라고만 적으며, (4)가 그 한 예이다."
  - ref: garvan-dyson-rank-conjectures
    loc: "2. Hecke-Rogers series, (2.2), p. 3"
    checked: original
    note: "(2)의 등식. 출처는 (2.2)의 첫째 등호로 적고 다른 논문을 가리킨다. z 와 q 의 급수로 쓴 것을 이 항목은 가환환의 가역원 z 로 썼다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수의 분할 $\lambda$, 항 $\lambda_i$($i > \ell(\lambda)$이면 $0$), 길이 $\ell(\lambda)$, 크기 $|\lambda|$, 빈 분할 $\emptyset$은 [[integer-partition|수의 분할과 합성열]]의 것이고, 켤레 분할 $\lambda'$은 [[young-diagram|영 그림과 켤레 분할]]의 것이다. $R$은 단위원을 갖는 가환환([[ring|환]]의 뜻)이고, $R[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]]이며, 무한합은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 합이다. $(x; q)_k$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것이고, $\frac{g}{f}$는 가역인 $f$에 대하여 $g f^{-1}$이다.

**분할의 랭크.** 분할 $\lambda$에 대하여
$$
\operatorname{Rk}(\lambda) = \lambda_1 - \ell(\lambda)
$$
를 $\lambda$의 **랭크**(rank)라 한다. $\lambda \ne \emptyset$이면 $\lambda_1$은 가장 큰 항이다. $\operatorname{Rk}(\emptyset) = 0$이다. 자유군의 랭크와는 다른 말이므로 "분할의 랭크"라고 쓴다.

다음이 성립한다.

1. (켤레) 모든 분할 $\lambda$에서 $\operatorname{Rk}(\lambda') = -\operatorname{Rk}(\lambda)$이다. $n \ge 1$이고 $\lambda$가 $n$의 분할이면 $-(n - 1) \le \operatorname{Rk}(\lambda) \le n - 1$이다.
2. (랭크의 생성함수) $z$가 $R$의 [[field|가역원]]이면
   $$
   \begin{aligned}
   &\sum_{\lambda} z^{\operatorname{Rk}(\lambda)} q^{|\lambda|} \\
   &\quad = \sum_{k \ge 0} \frac{q^{k^2}}{(zq; q)_k\, (z^{-1}q; q)_k}
   \end{aligned}
   $$
   이다. 왼쪽은 수의 분할 전체에 걸친 합이다.
3. (고르게 나뉘는 작은 예) $4$의 분할 다섯 개의 랭크는 $5$로 나눈 나머지가 모두 다르고, $5$의 분할 일곱 개의 랭크는 $7$로 나눈 나머지가 모두 다르다.
4. (법 $11$에서는 고르지 않다) $6$의 분할은 $11$개이지만, 랭크가 $4$나 $7$과 법 $11$로 합동인 것은 없다.
:::

:::english
Partitions $\lambda$ of numbers, the parts $\lambda_i$ (which are $0$ for $i > \ell(\lambda)$), the length $\ell(\lambda)$, the size $|\lambda|$ and the empty partition $\emptyset$ are as in the entry on integer partitions, and the conjugate partition $\lambda'$ is as in the entry on Young diagrams. $R$ is a commutative ring with unity (in the sense of the entry on rings), $R[[{q}]]$ is the ring of formal power series with the indeterminate written $q$, and infinite sums are sums of summable families of power series. $(x; q)_k$ is as in the entry on the $q$-Pochhammer symbol, and $\frac{g}{f}$ means $g f^{-1}$ for a unit $f$.

**The rank of a partition.** For a partition $\lambda$ the number
$$
\operatorname{Rk}(\lambda) = \lambda_1 - \ell(\lambda)
$$
is called the **rank** of $\lambda$. If $\lambda \ne \emptyset$, then $\lambda_1$ is the largest part. We have $\operatorname{Rk}(\emptyset) = 0$. Since this is different from the rank of a free group, we write "the rank of a partition".

The following hold.

1. (Conjugation) $\operatorname{Rk}(\lambda') = -\operatorname{Rk}(\lambda)$ for every partition $\lambda$. If $n \ge 1$ and $\lambda$ is a partition of $n$, then $-(n - 1) \le \operatorname{Rk}(\lambda) \le n - 1$.
2. (Generating function of the rank) If $z$ is a unit of $R$, then
   $$
   \begin{aligned}
   &\sum_{\lambda} z^{\operatorname{Rk}(\lambda)} q^{|\lambda|} \\
   &\quad = \sum_{k \ge 0} \frac{q^{k^2}}{(zq; q)_k\, (z^{-1}q; q)_k}.
   \end{aligned}
   $$
   The left-hand side is a sum over all partitions of numbers.
3. (Small cases that split evenly) The ranks of the five partitions of $4$ all have different remainders on division by $5$, and the ranks of the seven partitions of $5$ all have different remainders on division by $7$.
4. (Not evenly modulo $11$) There are $11$ partitions of $6$, but none of them has rank congruent to $4$ or $7$ modulo $11$.
:::

## 직관

영 그림에서 $\lambda_1$은 첫 행의 칸의 개수이고 $\ell(\lambda)$는 첫 열의 칸의 개수입니다. 랭크는 그림이 가로로 긴지 세로로 긴지를 재는 수입니다. 행과 열을 맞바꾸면 가로와 세로가 바뀌므로 부호가 바뀝니다.

$\operatorname{pt}(4) = 5$, $\operatorname{pt}(5) = 7$이라는 것은 [[partition-generating-function|분할의 개수와 생성함수]]에서 보았습니다. $5n + 4$의 분할의 개수가 늘 $5$의 배수라면, 그 분할들을 개수가 같은 다섯 묶음으로 나누는 자연스러운 방법이 있는지 묻게 됩니다. (3)은 가장 작은 경우에 랭크의 나머지가 그 일을 한다는 것입니다. (4)는 $6$의 분할 $11$개에서는 같은 방법이 통하지 않는다는 것입니다.

(2)는 더피 정사각형으로 얻습니다. 한 변이 $k$인 정사각형을 떼어 내면 오른쪽 조각과 아래쪽 조각이 남습니다. 정사각형은 가로와 세로가 같으므로 랭크에 영향을 주지 않고, 오른쪽 조각의 첫 행의 길이만큼 랭크가 늘고 아래쪽 조각의 행의 개수만큼 줄어듭니다. 그래서 한 조각은 $z$로, 다른 조각은 $z^{-1}$로 셉니다.

## 증명

:::idea
(2)는 더피 정사각형으로 분할을 $(k, \alpha, \beta)$로 나누고, $\alpha$를 켤레로 바꾸어 두 조각을 모두 "항이 $k$ 이하인 분할"로 만든다.
:::

:::hint
$\operatorname{Rk}(\lambda) = \alpha_1 - \ell(\beta)$이고 $\alpha_1 = \ell(\alpha')$이다.
:::

:::proof
**1의 증명.** [[young-diagram|영 그림과 켤레 분할]]의 (3)의 (iii)에 의해 $\lambda'_1 = \ell(\lambda)$이고 $\ell(\lambda') = \lambda_1$이므로 $\operatorname{Rk}(\lambda') = \ell(\lambda) - \lambda_1 = -\operatorname{Rk}(\lambda)$이다. $n \ge 1$이고 $\lambda$가 $n$의 분할이면 $1 \le \lambda_1 \le n$이고 $1 \le \ell(\lambda) \le n$이므로 둘째 문장이 나온다.

**2의 증명.** $n$의 분할은 유한 개이므로 왼쪽의 족은 합산 가능하다([[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (2)의 (ii)).

[[durfee-square-identity|더피 정사각형]]의 (2)에 의해 분할 $\lambda$에는 순서쌍 $(k, \alpha, \beta)$가 하나씩 대응한다. 여기서 $k \ge 0$이고, $\alpha$는 길이가 $k$ 이하인 분할, $\beta$는 모든 항이 $k$ 이하인 분할이다. 이 대응은 전단사이고, $|\lambda| = k^2 + |\alpha| + |\beta|$, $\ell(\lambda) = k + \ell(\beta)$, $\lambda_1 = k + \alpha_1$이다. 따라서 $\operatorname{Rk}(\lambda) = \alpha_1 - \ell(\beta)$이다.

$\gamma = \alpha'$이라 하자. $\ell(\alpha) \le k$인 것은 $\gamma_1 \le k$인 것, 곧 $\gamma$의 모든 항이 $k$ 이하인 것과 같고, $\ell(\gamma) = \alpha_1$, $|\gamma| = |\alpha|$이며 $\alpha = \gamma'$이다(1의 증명에서 쓴 (3)의 (i)–(iii)). 그러므로 분할 $\lambda$는 $k \ge 0$과 모든 항이 $k$ 이하인 두 분할 $\gamma$, $\beta$의 순서쌍 $(k, \gamma, \beta)$와 일대일로 대응하고
$$
\begin{aligned}
|\lambda| &= k^2 + |\gamma| + |\beta|, \\
\operatorname{Rk}(\lambda) &= \ell(\gamma) - \ell(\beta)
\end{aligned}
$$
이다.

$k$를 정하고 그런 $\lambda$에 걸쳐 더하자. 합산 가능한 두 족의 합의 곱에 관한 등식([[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (5)의 (iii))에 의해 그 합은
$$
\begin{aligned}
q^{k^2} &\Bigl( \sum_{\gamma} z^{\ell(\gamma)} q^{|\gamma|} \Bigr) \\
&\cdot \Bigl( \sum_{\beta} (z^{-1})^{\ell(\beta)} q^{|\beta|} \Bigr)
\end{aligned}
$$
이다. 두 합은 모든 항이 $\{1, \dots, k\}$에 속하는 분할에 걸친 것이다. [[partition-generating-function|분할의 개수와 생성함수]]의 (4)에 의해 앞의 합은 $\prod_{i=1}^{k} (1 - zq^i)^{-1} = \frac{1}{(zq; q)_k}$이고, 뒤의 합은 $z$를 $z^{-1}$로 바꾼 $\frac{1}{(z^{-1}q; q)_k}$이다($k = 0$이면 둘 다 $1$이다). $\lambda$ 전체의 합을 $k$에 따라 묶으면(위 항목의 (4)) (2)를 얻는다.

**3의 증명.** $4$와 $5$의 분할 전체는 [[integer-partition|수의 분할과 합성열]]의 (6)에 있다. 랭크는 다음과 같다.

| $4$의 분할 | 랭크 | $5$로 나눈 나머지 |
|---|---|---|
| $(4)$ | 3 | 3 |
| $(3, 1)$ | 1 | 1 |
| $(2^2)$ | 0 | 0 |
| $(2, 1^2)$ | $-1$ | 4 |
| $(1^4)$ | $-3$ | 2 |

| $5$의 분할 | 랭크 | $7$로 나눈 나머지 |
|---|---|---|
| $(5)$ | 4 | 4 |
| $(4, 1)$ | 2 | 2 |
| $(3, 2)$ | 1 | 1 |
| $(3, 1^2)$ | 0 | 0 |
| $(2^2, 1)$ | $-1$ | 6 |
| $(2, 1^3)$ | $-2$ | 5 |
| $(1^5)$ | $-4$ | 3 |

**4의 증명.** 같은 (6)에 의해 $6$의 분할은 $11$개이다. 다음은 서로 다른 $6$의 분할 $11$개이므로 전부이다.

| $6$의 분할 | 랭크 | $11$로 나눈 나머지 |
|---|---|---|
| $(6)$ | 5 | 5 |
| $(5, 1)$ | 3 | 3 |
| $(4, 2)$ | 2 | 2 |
| $(4, 1^2)$ | 1 | 1 |
| $(3^2)$ | 1 | 1 |
| $(3, 2, 1)$ | 0 | 0 |
| $(3, 1^3)$ | $-1$ | 10 |
| $(2^3)$ | $-1$ | 10 |
| $(2^2, 1^2)$ | $-2$ | 9 |
| $(2, 1^4)$ | $-3$ | 8 |
| $(1^6)$ | $-5$ | 6 |

나머지 $4$와 $7$은 나오지 않는다.
:::

## 예시와 반례

:::example[$9$의 분할의 랭크]
$9$의 분할 $30$개를 랭크로 나누면 다음과 같습니다. (1)에 의해 랭크가 $-r$인 것과 $r$인 것의 개수는 같습니다.

| 랭크 | 개수 |
|---|---|
| $0$ | 4 |
| $1$, $-1$ | 3씩 |
| $2$, $-2$ | 3씩 |
| $3$, $-3$ | 2씩 |
| $4$, $-4$ | 2씩 |
| $5$, $-5$ | 1씩 |
| $6$, $-6$ | 1씩 |
| $8$, $-8$ | 1씩 |

$5$로 나눈 나머지가 $0$인 것은 랭크가 $0$, $5$, $-5$인 $4 + 1 + 1 = 6$개입니다. 나머지가 $1$인 것은 랭크가 $1$, $6$, $-4$인 $3 + 1 + 2 = 6$개이고, 나머지가 $2$인 것은 랭크가 $2$, $-3$, $-8$인 $3 + 2 + 1 = 6$개입니다. 부호를 바꾸면 나머지 $4$와 $3$에서도 $6$개씩입니다.
:::

:::example[(2)에서 $z = 1$]
$z = 1$이면 왼쪽은 분할의 생성함수 $\frac{1}{(q; q)_{\infty}}$이고 오른쪽은 $\sum_{k \ge 0} \frac{q^{k^2}}{(q; q)_k^2}$입니다. [[durfee-square-identity|더피 정사각형]]의 (4)에서 $z = 1$로 둔 등식과 같습니다.
:::

:::counterexample[$n = 9$와 랭크 $7$]
(1)에 의해 $9$의 분할의 랭크는 $-8$ 이상 $8$ 이하이지만 그 사이의 모든 정수가 나오지는 않습니다. $\lambda_1 - \ell(\lambda) = 7$이라 합시다. $\ell(\lambda) = 1$이면 $\lambda = (9)$이고 랭크는 $8$입니다. $\ell(\lambda) \ge 2$이면 $\lambda_1 \ge 9$인데, 항이 둘 이상이므로 크기가 $10$ 이상이 되어 $9$의 분할이 아닙니다.
:::

## 역사와 맥락

Garvan 의 논문에 따르면 다이슨(Freeman Dyson)은 1944년에 케임브리지의 학부생으로서 "Some guesses in the theory of partitions"라는 글을 쓰고 랭크를 정의했습니다. 그는 랭크를 $5$로 나눈 나머지가 $5n + 4$의 분할을 개수가 같은 다섯 묶음으로 나누고, $7$로 나눈 나머지가 $7n + 5$의 분할을 개수가 같은 일곱 묶음으로 나눈다고 추측했습니다. 같은 논문은 앳킨(Atkin)과 스위너턴다이어(Swinnerton-Dyer)가 1954년에 이 추측을 처음 증명했다고 적습니다. 이 항목은 그 증명을 다루지 않습니다.

법 $11$에 대한 같은 꼴의 추측은 거짓이라고 논문은 적습니다. (4)가 $n = 0$, 곧 $6$의 분할에서 그것을 보여 줍니다. 다이슨은 법 $11$에서 그 일을 할 다른 수가 있으리라 보고 거기에 크랭크(crank)라는 이름을 붙였습니다.

## 확인 질문

:::check[자기켤레 분할의 랭크는 얼마인가? 랭크가 그 값이면 자기켤레인가?]
$\lambda' = \lambda$이면 (1)에 의해 $\operatorname{Rk}(\lambda) = -\operatorname{Rk}(\lambda)$이므로 랭크는 $0$입니다. 거꾸로는 성립하지 않습니다. $(3, 3, 1)$은 $3 - 3 = 0$이지만 켤레 분할은 $(3, 2, 2)$입니다.
:::

:::check[(2)에서 $z = -1$로 두면 $4$차 계수는 얼마인가?]
왼쪽에서 랭크가 짝수인 $4$의 분할의 개수에서 홀수인 것의 개수를 뺀 수입니다. 랭크는 $3, 1, 0, -1, -3$이므로 $1 - 4 = -3$입니다.
:::
