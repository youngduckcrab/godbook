---
title: 지배 순서
title_en: Dominance order
aliases: [분할의 지배 순서, 지배한다, 사전식 순서와 지배 순서, dominance order, majorization order, dominates]
kind: definition
field: combinatorics
msc: ["05A17", "06A07"]
level: undergrad
summary: 앞에서부터 더한 부분합이 어느 자리에서나 크거나 같을 때 한 분할이 다른 분할을 지배한다고 한다. 이것이 부분순서라는 것, 켤레를 잡으면 순서가 뒤집힌다는 것, 5 이하의 수에서는 전순서이지만 6 에서는 비교할 수 없는 두 분할이 있다는 것을 증명한다.
requires: [natural-numbers-are-infinite, integer-partition, young-diagram, partial-order, finite-sums-in-a-ring, well-ordering-principle, prime-number, even-and-odd, finite-set]
sources:
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.2. Other Bases, Definition 2.2.7 (p.46), Exercise 2.2.9 (p.47)"
    checked: original
    note: "출처는 같은 n 의 두 분할에 대하여 'dominance or majorization order' 를 부분합의 부등식으로 정의한다. 부분합을 견주는 자리를 1 ≤ k ≤ n 으로 잡든 모든 자연수 k 로 잡든 같다는 것도 출처의 말이다. 이 항목은 오른쪽에 합성열을 허락한다. (3)은 Exercise 2.2.9 의 진술이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.13 Proof of Theorem 4.36 (p.59); 4.15 The Frobenius character formula, Remark (p.63)"
    checked: original
    note: "출처는 0 이 아닌 첫 차 λ_i − μ_i 가 양수이면 λ > μ 라고 정하는 사전식 순서를 쓴다. (5)의 첫 문장은 지배하면 이 순서로도 크다는 말이다. 4.15 의 끝의 Remark 도 분할 위의 다른 부분순서를 정하고, 그 순서로 크거나 같으면 사전식 순서로도 크거나 같다고 적는다."
  - ref: grinberg-symmetric-group-algebra
    loc: "6.7.1. Partitions, Definition 6.7.1 (pp.715–716), Proposition 6.7.2, Definition 6.7.3 (p.716), p.717"
    checked: original
    note: "출처는 사전식 순서를 쓰고, 지배 순서는 다른 순서의 보기로 이름만 든다(p.717)."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "8. Triangularity of Kostka Numbers, Definition 8.1, Exercise 8.2 (p.11)"
    checked: original
    note: "출처는 크기가 같은 두 분할에 대하여 지배를 같은 부분합의 부등식으로 정의하고 부분순서라고 적는다. (2)는 Exercise 8.2 의 앞부분에 해당한다. 그 뒷부분은 지배 순서가 전순서가 아닌 가장 작은 n 을 묻고, (4)가 그 답이다. 예시 '$6$의 분할에서 비교할 수 없는 두 쌍'은 그 n 에서의 예이다."
  - ref: kochhar-wildon-murnaghan-nakayama
    loc: "2.3 소절의 지배 순서의 정의 (p.5)"
    checked: original
    note: "출처는 크기가 같은 두 합성열 사이에 부분합의 부등식으로 지배 순서를 정하고 길이의 부등식 ℓ(δ) ≤ ℓ(γ) 를 조건에 넣는다. 이 항목에서 왼쪽은 늘 분할이고, 두 분할에서는 길이의 부등식이 (5)로 따라 나온다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수의 분할, 합성열, 길이 $\ell(\lambda)$, 크기, 지수로 줄여 쓰는 표기는 [[integer-partition|수의 분할과 합성열]]의 것이다. 분할과 합성열의 항은 길이보다 뒤의 자리에서 $0$으로 읽는다. 켤레 분할 $\lambda'$은 [[young-diagram|영 그림과 켤레 분할]], 부분순서, 비교 가능, 전순서는 [[partial-order|부분순서와 전순서]]의 것이고, 합 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]을 $\mathbb{Z}$에서 쓴 것이다. $n$은 $0$ 이상인 정수이다.

**지배 순서.** $\lambda$가 $n$의 분할이고 $\alpha$가 $n$의 합성열일 때, $\lambda$가 $\alpha$를 **지배한다**(dominates)는 것은 정확히 모든 자연수 $i$에서
$$
\lambda_1 + \cdots + \lambda_i \ge \alpha_1 + \cdots + \alpha_i
$$
일 때이고, 이것을 $\lambda \trianglerighteq \alpha$로 쓴다. $\alpha$가 $n$의 분할이어도 이 정의를 쓴다. 크기가 다른 분할과 합성열에는 이 기호를 쓰지 않는다. $n$의 분할 전체의 집합 위의 관계 $\trianglerighteq$를 **지배 순서**(dominance order)라 한다.

다음이 성립한다. 아래에서 $\lambda$, $\mu$는 $n$의 분할이고 $\alpha$는 $n$의 합성열이다.

1. (부분순서) $\trianglerighteq$는 $n$의 분할 전체의 집합 위의 부분순서이다. $\lambda \trianglerighteq \mu$이고 $\mu \trianglerighteq \alpha$이면 $\lambda \trianglerighteq \alpha$이다.
2. (가장 큰 것과 가장 작은 것) $n \ge 1$이면 $(n) \trianglerighteq \alpha$이고 $\lambda \trianglerighteq (1^n)$이다.
3. (켤레) $\lambda \trianglerighteq \mu$인 것은 정확히 $\mu' \trianglerighteq \lambda'$일 때이다.
4. (작은 경우) $n \le 5$이면 지배 순서는 전순서이고, $1 \le n \le 5$일 때 수의 분할과 합성열의 (6)의 목록은 큰 것부터 적은 것이다. $n = 6$이면 $(4, 1, 1)$과 $(3, 3)$은 비교 가능하지 않다.
5. (첫째로 다른 자리와 길이) $\lambda \trianglerighteq \mu$이고 $\lambda \ne \mu$이면, $\lambda_i \ne \mu_i$인 가장 작은 자연수 $i$에서 $\lambda_i > \mu_i$이다. $\lambda \trianglerighteq \mu$이면 $\lambda_1 \ge \mu_1$이고 $\ell(\lambda) \le \ell(\mu)$이다.
6. (극대인 분할과 극소인 분할) $N(\lambda) = \sum_{i=1}^{n} (\lambda_1 + \cdots + \lambda_i)$라 하면, $\lambda \trianglerighteq \mu$이고 $\lambda \ne \mu$일 때 $N(\lambda) > N(\mu)$이다. 따라서 $\mathcal{S}$가 $n$의 분할로 이루어진, 공집합이 아닌 집합이면 다음을 만족하는 $\mu, \nu \in \mathcal{S}$가 있다.
   - (i) $\lambda \in \mathcal{S}$이고 $\lambda \trianglerighteq \mu$이면 $\lambda = \mu$이다.
   - (ii) $\lambda \in \mathcal{S}$이고 $\nu \trianglerighteq \lambda$이면 $\lambda = \nu$이다.

기호 $N(\lambda)$는 이 항목에서만 쓴다. 증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1), [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z8)을 쓰고, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Integer partitions, weak compositions, the length $\ell(\lambda)$, the size and the exponent notation are as in the entry on integer partitions. Terms of partitions and weak compositions are read as $0$ in places beyond the length. The conjugate partition $\lambda'$ is as in the entry on Young diagrams; partial orders, comparable elements and total orders are as in the entry on partial orders; and sums $\sum$ are finite sums in a ring taken in $\mathbb{Z}$. Let $n$ be an integer $\ge 0$.

**Dominance order.** Let $\lambda$ be a partition of $n$ and $\alpha$ a weak composition of $n$. We say that $\lambda$ **dominates** $\alpha$ exactly when
$$
\lambda_1 + \cdots + \lambda_i \ge \alpha_1 + \cdots + \alpha_i
$$
for every natural number $i$, and we write $\lambda \trianglerighteq \alpha$. The same definition is used when $\alpha$ is a partition of $n$. We do not use this symbol for a partition and a weak composition of different sizes. The relation $\trianglerighteq$ on the set of all partitions of $n$ is called the **dominance order**.

The following hold, where $\lambda$, $\mu$ are partitions of $n$ and $\alpha$ is a weak composition of $n$.

1. (Partial order) $\trianglerighteq$ is a partial order on the set of all partitions of $n$. If $\lambda \trianglerighteq \mu$ and $\mu \trianglerighteq \alpha$, then $\lambda \trianglerighteq \alpha$.
2. (Largest and smallest) If $n \ge 1$, then $(n) \trianglerighteq \alpha$ and $\lambda \trianglerighteq (1^n)$.
3. (Conjugation) $\lambda \trianglerighteq \mu$ holds exactly when $\mu' \trianglerighteq \lambda'$.
4. (Small cases) If $n \le 5$, the dominance order is a total order, and for $1 \le n \le 5$ the lists in (6) of the entry on integer partitions are written from the largest to the smallest. For $n = 6$, the partitions $(4, 1, 1)$ and $(3, 3)$ are not comparable.
5. (First place of difference, and lengths) If $\lambda \trianglerighteq \mu$ and $\lambda \ne \mu$, then $\lambda_i > \mu_i$ for the smallest natural number $i$ with $\lambda_i \ne \mu_i$. If $\lambda \trianglerighteq \mu$, then $\lambda_1 \ge \mu_1$ and $\ell(\lambda) \le \ell(\mu)$.
6. (Maximal and minimal partitions) Put $N(\lambda) = \sum_{i=1}^{n} (\lambda_1 + \cdots + \lambda_i)$. If $\lambda \trianglerighteq \mu$ and $\lambda \ne \mu$, then $N(\lambda) > N(\mu)$. Hence, if $\mathcal{S}$ is a nonempty set of partitions of $n$, there are $\mu, \nu \in \mathcal{S}$ such that the following hold.
   - (i) If $\lambda \in \mathcal{S}$ and $\lambda \trianglerighteq \mu$, then $\lambda = \mu$.
   - (ii) If $\lambda \in \mathcal{S}$ and $\nu \trianglerighteq \lambda$, then $\lambda = \nu$.

The symbol $N(\lambda)$ is used only in this entry. In the proof we use, about computations and inequalities for integers, (Z1) of the entry on prime numbers and the rules of computation and (Z5)–(Z8) accepted in the statement of the well-ordering principle; that sums and differences of integers are integers is a fact accepted in the entry on even and odd numbers.
:::

## 직관

$n$명이 모인 모둠들을 큰 것부터 줄 세웠다고 합시다. "가장 큰 모둠 하나", "가장 큰 모둠 둘", …에 든 사람 수를 차례로 견주어, 어느 단계에서나 한쪽이 다른 쪽 이상이면 그쪽이 더 "몰려 있다"고 할 만합니다. 지배 순서는 이 비교입니다. 한 모둠에 모두 모인 $(n)$이 가장 몰려 있고 모두 흩어진 $(1^n)$이 가장 덜 몰려 있습니다. 어떤 단계에서는 이쪽이 크고 다른 단계에서는 저쪽이 크면 어느 쪽도 다른 쪽을 지배하지 않습니다. $(4, 1, 1)$과 $(3, 3)$이 그렇습니다. 가장 큰 모둠은 앞의 것이 크지만, 두 모둠까지 합치면 $5 < 6$으로 뒤집힙니다. 합성열에는 이 비유가 그대로 맞지 않습니다. 합성열의 항은 크기순이 아니라 적힌 순서대로 더하기 때문입니다.

영 그림으로 보면 칸 하나를 위쪽 행으로 옮겨 다시 영 그림이 되었을 때 새 그림이 옛 그림을 지배합니다. 이 그림을 대각선으로 뒤집으면 같은 칸이 아래쪽 행으로 내려간 것이 되므로, 켤레를 잡으면 순서가 뒤집히리라는 것 (3)을 짐작할 수 있습니다.

뒤에서 이 순서는 "글자가 같은 줄에 두 번 놓일 수 없다"는 조건에서 저절로 나옵니다. (6)은 그런 조건으로 얻은 여러 분할 가운데 하나를 골라 귀납을 시작할 때 쓰는 말입니다.

## 증명

:::idea
부분합을 견주는 관계이므로 부분순서의 성질은 정수의 부등식에서 바로 나온다. 켤레에서는 $\mu' \trianglerighteq \lambda'$이 깨지는 첫 자리를 잡고, 그 오른쪽에 남은 칸을 행으로 세어 $\lambda \trianglerighteq \mu$와 어긋남을 보인다.
:::

:::hint
모든 자리에서 부분합이 같은 두 분할은 왜 같은가?
:::

:::hint
$\lambda$의 영 그림에서 처음 $i$개의 열을 지우면 $r$행에는 칸이 몇 개 남는가? 남는 칸이 있는 행은 몇 행까지인가?
:::

:::proof
**(1)의 증명.** $\lambda \trianglerighteq \lambda$는 분명하고, 추이성은 부등식을 이어 쓴 것이다. 둘째 문장도 같다. $\lambda \trianglerighteq \mu$이고 $\mu \trianglerighteq \lambda$이면 모든 자연수 $i$에서 처음 $i$개의 항의 합이 같다. $i = 1$에서 $\lambda_1 = \mu_1$이고, $i \ge 2$이면 $i$까지의 합에서 $i - 1$까지의 합을 빼어 $\lambda_i = \mu_i$이다. 수의 분할과 합성열의 (2)에 의해 $\lambda = \mu$이다.

**(2)의 증명.** $n \ge 1$이라 하자. 모든 자연수 $i$에서 분할 $(n)$의 처음 $i$개의 항의 합은 $n$이고, 수의 분할과 합성열의 (1)에 의해 $\alpha_1 + \cdots + \alpha_i \le n$이다. $(1^n)$의 처음 $i$개의 항의 합은 $\min(i, n)$이다. $i \le \ell(\lambda)$이면 $\lambda_1, \dots, \lambda_i$가 모두 $1$ 이상이므로 그 합은 $i$ 이상이고, $i > \ell(\lambda)$이면 그 합은 $n$이다.

**(3)의 증명.** $\lambda \trianglerighteq \mu$라 하고, $\mu' \trianglerighteq \lambda'$이 아니라고 하자. 그러면 $\mu'_1 + \cdots + \mu'_i < \lambda'_1 + \cdots + \lambda'_i$인 자연수 $i$가 있고, [[well-ordering-principle|정렬 원리]]에 의해 그런 $i$ 가운데 가장 작은 것을 잡을 수 있다. $i = 1$이거나, $i \ge 2$이고 $\mu'_1 + \cdots + \mu'_{i-1} \ge \lambda'_1 + \cdots + \lambda'_{i-1}$이다. 어느 경우에나 $u = \lambda'_i$, $v = \mu'_i$라 하면 $v < u$이다.

$[\lambda]$에서 처음 $i$개의 열을 뺀 나머지 칸을 행으로 센다. $j > i$인 칸 $(r, j)$가 있는 행 $r$에서는 $\lambda_r > i$이고 그런 칸은 $\lambda_r - i$개이다. 영 그림과 켤레 분할의 (3)의 (i)에 의해 $\lambda_r \ge i$인 것은 정확히 $r \le u$일 때이다. 따라서 $r > u$인 행에는 남은 칸이 없고, $r \le u$인 행에는 $\lambda_r - i \ge 0$개가 남는다. $\mu$에서도 마찬가지이므로
$$
\begin{aligned}
n - (\lambda'_1 + \cdots + \lambda'_i) &= \sum_{r=1}^{u} (\lambda_r - i), \\
n - (\mu'_1 + \cdots + \mu'_i) &= \sum_{r=1}^{v} (\mu_r - i)
\end{aligned}
$$
이다. $i$를 잡은 방법에 의해 첫째 줄의 왼쪽은 둘째 줄의 왼쪽보다 작다. 그런데 $v < u$이고 $r \le u$에서 $\lambda_r - i \ge 0$이므로
$$
\begin{aligned}
\sum_{r=1}^{u} (\lambda_r - i) &\ge \sum_{r=1}^{v} (\lambda_r - i) \\
&\ge \sum_{r=1}^{v} (\mu_r - i)
\end{aligned}
$$
이다. 둘째 부등식은 $v \ge 1$이면 $\lambda \trianglerighteq \mu$에서 나오고 $v = 0$이면 양쪽이 $0$이다. 이것은 앞의 부등식과 어긋난다. 따라서 $\mu' \trianglerighteq \lambda'$이다.

거꾸로 $\mu' \trianglerighteq \lambda'$이면 방금 보인 것을 $\mu'$, $\lambda'$에 써서 $(\lambda')' \trianglerighteq (\mu')'$이고, 영 그림과 켤레 분할의 (3)의 (ii)에 의해 $\lambda \trianglerighteq \mu$이다.

**(4)의 증명.** $n \le 1$이면 분할이 하나뿐이다. $2 \le n \le 5$일 때 처음 $1, 2, \dots, n - 1$개의 항의 합은 목록의 차례대로 다음과 같다($i \ge n$이면 합은 모두 $n$이다).

- $n = 2$: $(2)$는 $2$, $(1^2)$은 $1$이다.
- $n = 3$: $(3)$은 $3, 3$이고, $(2, 1)$은 $2, 3$, $(1^3)$은 $1, 2$이다.
- $n = 4$: $(4)$는 $4, 4, 4$이고, $(3, 1)$은 $3, 4, 4$, $(2^2)$은 $2, 4, 4$, $(2, 1^2)$은 $2, 3, 4$, $(1^4)$는 $1, 2, 3$이다.
- $n = 5$: $(5)$는 $5, 5, 5, 5$이고, $(4, 1)$은 $4, 5, 5, 5$, $(3, 2)$는 $3, 5, 5, 5$, $(3, 1^2)$은 $3, 4, 5, 5$, $(2^2, 1)$은 $2, 4, 5, 5$, $(2, 1^3)$은 $2, 3, 4, 5$, $(1^5)$는 $1, 2, 3, 4$이다.

각 목록에서 이웃한 두 분할은 앞의 것의 합이 자리마다 뒤의 것 이상이다. (1)의 추이성에 의해 목록의 앞에 있는 것이 뒤에 있는 것을 지배하고, 따라서 어느 두 분할도 비교 가능하다. $n = 6$이면 $(4, 1, 1)$의 합은 $4, 5, 6$, $(3, 3)$의 합은 $3, 6, 6$으로 시작한다. $4 > 3$이고 $5 < 6$이므로 어느 쪽도 다른 쪽을 지배하지 않는다.

**(5)의 증명.** $\lambda \ne \mu$이면 수의 분할과 합성열의 (2)에 의해 $\lambda_i \ne \mu_i$인 자연수 $i$가 있고, 가장 작은 것을 잡는다. $i$보다 앞의 항은 모두 같으므로 처음 $i$개의 항의 합을 견주면 $\lambda_i \ge \mu_i$이고, 같지 않으므로 $\lambda_i > \mu_i$이다. $\lambda \trianglerighteq \mu$이면 $i = 1$에서 $\lambda_1 \ge \mu_1$이다. (3)에 의해 $\mu' \trianglerighteq \lambda'$이므로 $\ell(\mu) = \mu'_1 \ge \lambda'_1 = \ell(\lambda)$이다.

**(6)의 증명.** $\lambda \trianglerighteq \mu$이고 $\lambda \ne \mu$이면 $1 \le i \le n$인 모든 $i$에서 처음 $i$개의 항의 합은 $\lambda$의 것이 $\mu$의 것 이상이고, (5)의 $i$에서는 더 크다. 그 $i$에서 $\lambda_i \ge 1$이므로 $i \le \ell(\lambda) \le n$이다. 모두 더하면 $N(\lambda) > N(\mu)$이다. $\mathcal{S}$는 유한집합의 부분집합이므로 유한집합이고, $N$의 값이 가장 큰 $\mu \in \mathcal{S}$와 가장 작은 $\nu \in \mathcal{S}$가 있다. $\lambda \in \mathcal{S}$, $\lambda \trianglerighteq \mu$이고 $\lambda \ne \mu$이면 $N(\lambda) > N(\mu)$가 되어 어긋난다. $\nu$도 같다. $\square$
:::

## 예시와 반례

:::example[$(4, 2, 1)$과 $(3, 2, 2)$, 그리고 그 켤레]
처음 항부터 더한 합은 $(4, 2, 1)$이 $4, 6, 7$이고 $(3, 2, 2)$가 $3, 5, 7$이므로 $(4, 2, 1) \trianglerighteq (3, 2, 2)$입니다. 켤레 분할은 차례로 $(3, 2, 1, 1)$과 $(3, 3, 1)$이고, 합은 $3, 5, 6, 7$과 $3, 6, 7, 7$입니다. 이번에는 $(3, 3, 1) \trianglerighteq (3, 2, 1, 1)$이어서 순서가 뒤집혔습니다.
:::

:::example[$6$의 분할에서 비교할 수 없는 두 쌍]
$(4, 1, 1)$과 $(3, 3)$은 비교할 수 없습니다. (3)에 의해 켤레인 $(3, 1, 1, 1)$과 $(2, 2, 2)$도 비교할 수 없습니다. 합이 $3, 4, 5, 6$과 $2, 4, 6, 6$이어서 첫째 자리와 셋째 자리에서 크기가 엇갈립니다.
:::

:::counterexample[합성열을 크기순으로 놓으면 달라지는 $(2, 2)$와 $(1, 3)$]
$(2, 2)$는 합성열 $(1, 3)$을 지배합니다. 합이 $2, 4$와 $1, 4$이기 때문입니다. 그러나 $(1, 3)$을 크기순으로 놓은 $(3, 1)$은 지배하지 못합니다. $2 < 3$입니다. 합성열이 섞이면 지배하는지는 항을 적은 순서에 따라 달라집니다. 그래서 합성열은 늘 적힌 차례 그대로 견줍니다.
:::

## 확인 질문

:::check[$\lambda \trianglerighteq \mu$이고 $\lambda_1 = \mu_1$이면 $\lambda = \mu$인가?]
아닙니다. $(2, 2)$와 $(2, 1, 1)$은 첫 항이 같고 $(2, 2) \trianglerighteq (2, 1, 1)$이지만 서로 다릅니다. (5)가 말하는 것은 처음으로 다른 자리(여기서는 둘째 자리)에서 앞의 것이 크다는 것입니다.
:::

:::check[$6$의 분할 $(4, 2)$는 $(3, 3)$과 $(4, 1, 1)$을 모두 지배하는가?]
그렇습니다. $(4, 2)$의 합은 $4, 6, 6$이고 $(3, 3)$은 $3, 6, 6$, $(4, 1, 1)$은 $4, 5, 6$입니다. 비교할 수 없는 두 분할이 같은 분할에 함께 지배될 수 있습니다.
:::
