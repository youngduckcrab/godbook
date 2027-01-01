---
title: 평면 분할
title_en: Plane Partitions
aliases: [역평면분할, 정수표, 평면 분할의 크기, 평면 분할의 개수, plane partition, reverse plane partition]
kind: definition
field: combinatorics
msc: ["05A17"]
level: undergrad
summary: 행과 열을 따라 커지지 않고 0 이 아닌 값이 유한 개뿐인, 0 이상인 정수의 이차원 배열을 평면 분할이라 한다. 크기가 n 인 평면 분할이 유한 개라는 것과, 평면 분할이 포개어 쌓은 영 그림의 열과 같은 자료라는 것을 보인다. 행과 열을 따라 줄지 않는 표인 역평면분할을 정하고, 상자 안에 드는 평면 분할과 짝지운다.
requires: [function, cartesian-product, injective-surjective-bijective, mathematical-induction, finite-set, number-of-elements-is-unique, subset-of-finite-set, natural-numbers-are-infinite, prime-number, well-ordering-principle, even-and-odd, number-of-functions, number-groups, sum-over-a-finite-set-in-an-abelian-group, integer-partition, young-diagram]
proof: full
sources:
  - ref: moshkovitz-shapira-erdos-szekeres
    loc: "1.2 High-dimensional integer partitions, Figure 1 과 그 아래 문단, 식 (3)과 그 앞 문단 (p. 3)"
    checked: original
    note: "출처는 행과 열을 따라 커지지 않는, 0 이상인 정수의 행렬을 'plane partition' 이라 하고, 자리 (i, j) 에 값만큼의 높이로 쌓은 그림으로 읽는다. 출처는 행렬 A 로 말하고, 이 항목은 끝없는 배열 위의 함수로 정의해 0 이 아닌 값이 유한 개라는 조건을 둔다. 출처의 P₂(n) 은 n × n 이고 값이 n 이하인 행렬의 개수이고, 크기를 정해 세는 pp(n) 과 다른 수이다. 출처의 각주 2 는 수의 분할을 커지지 않는 열로 적는 약속을 적는다. (5)가 말하는 한 행짜리를 출처는 'line partition' 이라 부르고, 평면 분할을 그 2차원 꼴이라고 말한다."
  - ref: hopkins-rsk-via-local-transformations
    loc: "2. The RSK algorithm via toggles, Definition 6 (pp. 4–5); 3. An application: hook-length formulas, p. 8 의 첫 문단"
    checked: original
    note: "출처의 'N-tableau of shape λ' 가 이 항목의 정수표, '(weak) reverse plane partition of shape λ' 가 역평면분할이다. 출처는 0 을 값으로 허락한다는 뜻의 'weak' 를 뒤에서 생략한다. 크기는 출처가 p. 8 에서 역평면분할의 'weight' 라 하고 |T| 로 쓰는 수이다."
  - ref: bal-bhatnagar-partition-frequency
    loc: "2. Enumeration of Partitions, Examples 2.1 의 (5) Plane partitions (p. 9); 3. Connection with arithmetic functions, Example 3.1 (p. 11)"
    checked: original
    note: "출처는 평면 분할의 개수를 PL(n) 으로 쓰고, 약수의 제곱의 합이 나오는 점화식을 적는다. 이 항목의 pp(n) 과 같은 수이고, 그 점화식으로 n 이 10 이하일 때의 값을 셈하면 직접 센 값과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
[[integer-partition|수의 분할]] $\lambda$와 크기 $|\lambda|$, 빈 분할 $\emptyset$, 지수로 줄여 쓰는 표기 $(b^a)$는 수의 분할 항목의 것이고, 영 그림 $[\lambda]$와 칸은 [[young-diagram|영 그림과 켤레 분할]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이고([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]) $\mathbb{Z}_{\ge 0}$은 $0$ 이상인 정수의 집합이다. 유한집합 위의 합 $\sum_{x \in X}$는 덧셈군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]]의 (1))에서 쓴 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]이고, 원소의 개수 $|X|$는 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 아래에서 $n$은 $0$ 이상인 정수이다.

**평면 분할.** 함수 $\pi : \mathbb{N} \times \mathbb{N} \to \mathbb{Z}_{\ge 0}$이 다음 두 조건을 만족하면 **평면 분할**(plane partition)이라 한다.

- 모든 자연수 $i$, $j$에서 $\pi(i + 1, j) \le \pi(i, j)$이고 $\pi(i, j + 1) \le \pi(i, j)$이다.
- 집합 $D_\pi = \{c \in \mathbb{N} \times \mathbb{N} : \pi(c) \ge 1\}$은 [[finite-set|유한집합]]이다.

$D_\pi$를 $\pi$의 **받침**이라 하고, $|\pi| = \sum_{c \in D_\pi} \pi(c)$를 $\pi$의 **크기**라 한다. 크기가 $n$인 평면 분할을 **$n$의 평면 분할**이라 하고, 그 개수를 $\operatorname{pp}(n)$으로 쓴다. 아래 (2)에 의해 이 개수는 유한하다.

**정수표와 역평면분할.** 수의 분할 $\lambda$에 대하여, 함수 $T : [\lambda] \to \mathbb{Z}_{\ge 0}$을 **모양이 $\lambda$인 정수표**라 하고 $|T| = \sum_{c \in [\lambda]} T(c)$를 그 **크기**라 한다. 모양이 $\lambda$인 정수표 전체의 집합을 $\operatorname{Arr}(\lambda)$로 쓴다. 정수표 $T$가 다음을 만족하면 **모양이 $\lambda$인 역평면분할**(reverse plane partition)이라 한다: $(i, j)$와 $(i + 1, j)$가 모두 $[\lambda]$의 칸이면 $T(i, j) \le T(i + 1, j)$이고, $(i, j)$와 $(i, j + 1)$이 모두 $[\lambda]$의 칸이면 $T(i, j) \le T(i, j + 1)$이다. 값 $0$과 같은 값을 허락한다. 모양이 $\lambda$인 역평면분할 전체의 집합을 $\operatorname{RPP}(\lambda)$로 쓴다.

다음이 성립한다.

1. (단조성) $\pi$가 평면 분할이고 $i \le a$, $j \le b$인 자연수이면 $\pi(a, b) \le \pi(i, j)$이다. $T \in \operatorname{RPP}(\lambda)$이고 $(a, b) \in [\lambda]$이며 $i \le a$, $j \le b$인 자연수이면 $(i, j) \in [\lambda]$이고 $T(i, j) \le T(a, b)$이다.
2. (크기의 제한) $\pi$가 $n$의 평면 분할이면 모든 자연수 $i$, $j$에서 $ij\,\pi(i, j) \le n$이다. 따라서 $\pi$의 값은 모두 $n$ 이하이고, $(i, j)$가 받침에 들면 $ij \le n$이다. $n$의 평면 분할 전체의 집합은 유한집합이다.
3. (층) $\pi$가 평면 분할이면 자연수 $k$마다 $\{c : \pi(c) \ge k\}$는 정확히 하나의 분할 $\pi^{(k)}$의 영 그림이고, $\pi(c)$는 $c \in [\pi^{(k)}]$인 자연수 $k$의 개수이다. $n$의 평면 분할 $\pi$에 열 $(\pi^{(1)}, \dots, \pi^{(n)})$을 대응시키는 함수는, 다음 두 조건을 만족하는 수의 분할의 길이 $n$인 열 $(\lambda^{(1)}, \dots, \lambda^{(n)})$ 전체로 가는 [[injective-surjective-bijective|전단사]]이다.
   - $1 \le k < n$이면 $[\lambda^{(k+1)}] \subseteq [\lambda^{(k)}]$이다.
   - $\sum_{k=1}^{n} |\lambda^{(k)}| = n$이다.
4. (작은 값) $n = 0, 1, 2, 3, 4$일 때 $\operatorname{pp}(n)$은 차례로 $1, 1, 3, 6, 13$이다.
5. (한 행짜리) $n$의 분할 $\lambda$에 $\pi(1, j) = \lambda_j$이고 $i \ge 2$이면 $\pi(i, j) = 0$인 함수 $\pi$를 대응시키면, $n$의 분할 전체에서 받침이 첫째 행에 드는 $n$의 평면 분할 전체로 가는 전단사가 된다. 따라서 $n$의 분할의 개수는 $\operatorname{pp}(n)$ 이하이고, 둘이 같은 것은 정확히 $n \le 1$일 때이다.
6. (정수표의 개수) $m \ge 0$이 정수이면, 모양이 $\lambda$이고 크기가 $m$인 정수표는 유한 개이다. 따라서 모양이 $\lambda$이고 크기가 $m$인 역평면분할도 유한 개이다. $\operatorname{Arr}(\emptyset)$과 $\operatorname{RPP}(\emptyset)$은 모두 빈 함수 하나로 이루어지고 그 크기는 $0$이다.
7. (상자 안의 평면 분할) $a$, $b$가 자연수이면 $[(b^a)] = \{1, \dots, a\} \times \{1, \dots, b\}$이다. 받침이 이 집합에 드는 평면 분할 $\pi$에
   $$
   T(i, j) = \pi(a + 1 - i,\ b + 1 - j)
   $$
   인 $T$를 대응시키는 함수는 그런 평면 분할 전체에서 $\operatorname{RPP}((b^a))$로 가는 전단사이고 $|T| = |\pi|$이다. 특히 $0 \le n \le a$이고 $n \le b$이면 $\operatorname{pp}(n)$은 모양이 $(b^a)$이고 크기가 $n$인 역평면분할의 개수와 같다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1), [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z8)을 쓰고, 정수끼리의 합과 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Partitions $\lambda$, the size $|\lambda|$, the empty partition $\emptyset$ and the abbreviated notation $(b^a)$ are those of the entry on partitions of integers, and the Young diagram $[\lambda]$ and its cells are those of the entry on Young diagrams. $\mathbb{N}$ is the set of positive integers and $\mathbb{Z}_{\ge 0}$ is the set of nonnegative integers. The sum $\sum_{x \in X}$ over a finite set is taken in the additive group $(\mathbb{Z}, +)$, and $|X|$ is the number of elements. Below, $n$ is a nonnegative integer.

**Plane partitions.** A function $\pi : \mathbb{N} \times \mathbb{N} \to \mathbb{Z}_{\ge 0}$ is called a plane partition if it satisfies the following two conditions.

- For all natural numbers $i$, $j$ we have $\pi(i + 1, j) \le \pi(i, j)$ and $\pi(i, j + 1) \le \pi(i, j)$.
- The set $D_\pi = \{c \in \mathbb{N} \times \mathbb{N} : \pi(c) \ge 1\}$ is finite.

$D_\pi$ is called the support of $\pi$, and $|\pi| = \sum_{c \in D_\pi} \pi(c)$ the size of $\pi$. A plane partition of size $n$ is called a plane partition of $n$, and the number of these is written $\operatorname{pp}(n)$. By (2) below this number is finite.

**Integer arrays and reverse plane partitions.** For a partition $\lambda$, a function $T : [\lambda] \to \mathbb{Z}_{\ge 0}$ is called an integer array of shape $\lambda$, and $|T| = \sum_{c \in [\lambda]} T(c)$ its size. The set of all integer arrays of shape $\lambda$ is written $\operatorname{Arr}(\lambda)$. An integer array $T$ is called a reverse plane partition of shape $\lambda$ if it satisfies the following: $T(i, j) \le T(i + 1, j)$ whenever $(i, j)$ and $(i + 1, j)$ are both cells of $[\lambda]$, and $T(i, j) \le T(i, j + 1)$ whenever $(i, j)$ and $(i, j + 1)$ are both cells of $[\lambda]$. The value $0$ and equal values are allowed. The set of all reverse plane partitions of shape $\lambda$ is written $\operatorname{RPP}(\lambda)$.

The following hold.

1. (Monotonicity) If $\pi$ is a plane partition and $i \le a$, $j \le b$ are natural numbers, then $\pi(a, b) \le \pi(i, j)$. If $T \in \operatorname{RPP}(\lambda)$, $(a, b) \in [\lambda]$ and $i \le a$, $j \le b$ are natural numbers, then $(i, j) \in [\lambda]$ and $T(i, j) \le T(a, b)$.
2. (Bound by the size) If $\pi$ is a plane partition of $n$, then $ij\,\pi(i, j) \le n$ for all natural numbers $i$, $j$. Hence all values of $\pi$ are at most $n$, and $ij \le n$ whenever $(i, j)$ is in the support. The set of all plane partitions of $n$ is finite.
3. (Layers) If $\pi$ is a plane partition, then for every natural number $k$ the set $\{c : \pi(c) \ge k\}$ is the Young diagram of exactly one partition $\pi^{(k)}$, and $\pi(c)$ is the number of natural numbers $k$ with $c \in [\pi^{(k)}]$. Sending a plane partition $\pi$ of $n$ to the sequence $(\pi^{(1)}, \dots, \pi^{(n)})$ is a bijection onto the set of all sequences $(\lambda^{(1)}, \dots, \lambda^{(n)})$ of length $n$ of partitions that satisfy the following two conditions.
   - If $1 \le k < n$, then $[\lambda^{(k+1)}] \subseteq [\lambda^{(k)}]$.
   - $\sum_{k=1}^{n} |\lambda^{(k)}| = n$.
4. (Small values) For $n = 0, 1, 2, 3, 4$ the number $\operatorname{pp}(n)$ is $1, 1, 3, 6, 13$ respectively.
5. (One row) Sending a partition $\lambda$ of $n$ to the function $\pi$ with $\pi(1, j) = \lambda_j$ and $\pi(i, j) = 0$ for $i \ge 2$ gives a bijection from the set of partitions of $n$ onto the set of plane partitions of $n$ whose support lies in the first row. Hence the number of partitions of $n$ is at most $\operatorname{pp}(n)$, and the two are equal if and only if $n \le 1$.
6. (Number of arrays) If $m \ge 0$ is an integer, there are only finitely many integer arrays of shape $\lambda$ and size $m$. Hence there are also only finitely many reverse plane partitions of shape $\lambda$ and size $m$. Each of $\operatorname{Arr}(\emptyset)$ and $\operatorname{RPP}(\emptyset)$ consists of the empty function alone, whose size is $0$.
7. (Plane partitions in a box) If $a$, $b$ are natural numbers, then $[(b^a)] = \{1, \dots, a\} \times \{1, \dots, b\}$. Sending a plane partition $\pi$ whose support lies in this set to the $T$ with
   $$
   T(i, j) = \pi(a + 1 - i,\ b + 1 - j)
   $$
   is a bijection from the set of all such plane partitions onto $\operatorname{RPP}((b^a))$, and $|T| = |\pi|$. In particular, if $0 \le n \le a$ and $n \le b$, then $\operatorname{pp}(n)$ equals the number of reverse plane partitions of shape $(b^a)$ and size $n$.

For computations and inequalities of integers the proof uses (Z1), the rules of computation and (Z5)–(Z8) accepted in the statement of the well-ordering principle, and the accepted fact that sums and products of integers are integers.
:::

## 직관

수의 분할은 커지지 않는 양의 정수를 한 줄로 늘어놓은 것입니다. 평면 분할은 같은 일을 두 방향으로 합니다. 방의 한 구석에서 시작하는 바둑판을 생각하고, 자리 $(i, j)$에 정육면체 상자를 $\pi(i, j)$개 쌓습니다. 구석에서 멀어질수록 높이가 커지지 않는다는 것이 첫째 조건이고, 상자가 유한 개라는 것이 둘째 조건입니다. 상자는 모두 $|\pi|$개입니다.

쌓은 상자를 바닥에서부터 한 층씩 떼어 보면 층마다 영 그림이 하나씩 나옵니다. 위층은 아래층 위에 놓이므로 아래층에 포함됩니다. (3)은 이렇게 포개진 영 그림의 열이 평면 분할과 같은 자료라고 말합니다. 작은 $n$에서 $\operatorname{pp}(n)$을 손으로 셀 때에는 이쪽이 편합니다.

역평면분할은 부등호의 방향이 반대인 표입니다. 평면 분할을 상자 $\{1, \dots, a\} \times \{1, \dots, b\}$ 안에 넣고 표를 $180$도 돌리면 역평면분할이 됩니다. 돌리는 대신 모양을 정해 두고 부등호를 뒤집어 말하는 까닭은, 모양이 $\lambda$인 표에 칸을 하나씩 더해 갈 때 새 칸이 이미 있는 이웃보다 작지 않은 값을 갖게 되어 쓰기 편하기 때문입니다.

:::figure{name="plane-partition" alt="방의 구석에 상자 열한 개를 쌓은 그림. 오른쪽에는 행이 4 2 1, 2 1 0, 1 0 0인 표와, 값이 2 이상인 세 칸을 칠한 둘째 층의 영 그림이 있다."}
아래 첫 예시의 평면 분할을 층마다 상자를 하나씩 놓아 만듭니다. 상자의 수를 바꾸어도 늘 평면 분할이고, $k$를 바꾸면 (3)의 층 $\pi^{(k)}$가 주황으로 칠해집니다. 이 방향에서 보면 상자의 면과 바닥, 벽이 모두 마름모로 보여서, 더미 전체가 마름모로 육각형을 채운 무늬이기도 합니다.
:::

## 증명

:::idea
단조성에서 $(i, j)$의 왼쪽 위에 있는 $ij$개의 칸은 모두 $\pi(i, j)$ 이상의 값을 갖는다. 이 한 가지에서 크기의 제한과 유한성이 나온다. 층은 "값이 $k$ 이상인 칸"의 집합이고, 이것이 영 그림이 되는 것도 단조성 때문이다. 작은 값은 층의 크기가 만드는 분할로 나누어 센다.
:::

:::hint
$\pi(i, j) \ge 1$일 때 $\{1, \dots, i\} \times \{1, \dots, j\}$ 위에서 $\pi$의 값을 모두 더하면 얼마 이상인가?
:::

:::hint
$|\{k : c \in [\lambda^{(k)}]\}|$로 $\pi(c)$를 정했을 때, 이 집합이 $\{1, \dots, \pi(c)\}$인 까닭을 포함 관계에서 찾아보라.
:::

:::proof
**합의 비교.** 유한집합 위의 합은 원소를 늘어놓은 열의 합이므로, [[integer-partition|수의 분할과 합성열]]의 (1)에 의해 유한집합 $X$ 위에서 $f \le g$인 정수값 함수의 합은 $\sum_{x \in X} f(x) \le \sum_{x \in X} g(x)$를 만족한다. 특히 값이 모두 $0$ 이상이면 합도 $0$ 이상이다. 이때 $E \subseteq X$이면 아벨군 값의 유한집합 위의 합의 (7)의 (ii)에 의해 $\sum_{x \in E} f(x) \le \sum_{x \in X} f(x)$이고, $x \in X$이면 $f(x) \le \sum_{y \in X} f(y)$이다. 아래에서 이 합의 항목은 "합의 항목"이라 부른다.

**(1)의 증명.** [[mathematical-induction|귀납법]]으로 $r \ge 0$이면 $\pi(i + r, j) \le \pi(i, j)$이고 $s \ge 0$이면 $\pi(a, j + s) \le \pi(a, j)$이다. 따라서 $\pi(a, b) \le \pi(a, j) \le \pi(i, j)$이다. $T$에 대해서는 영 그림과 켤레 분할의 (2)에 의해 $i \le i' \le a$, $j \le j' \le b$인 $(i', j')$이 모두 칸이므로 같은 귀납법으로 $T(i, j) \le T(a, j) \le T(a, b)$이다.

**(2)의 증명.** $\pi(i, j) = 0$이면 $n \ge 0$이므로 성립한다. $\pi(i, j) \ge 1$이라 하고 $B = \{1, \dots, i\} \times \{1, \dots, j\}$라 하자. (1)에 의해 $B$의 모든 칸에서 $\pi$의 값은 $\pi(i, j)$ 이상이고, 특히 $B \subseteq D_\pi$이다. 합의 항목의 (9)에 의해 $|B| = ij$이므로 (4)의 (iii)과 합의 비교에서
$$
ij\,\pi(i, j) \le \sum_{c \in B} \pi(c) \le \sum_{c \in D_\pi} \pi(c) = n
$$
이다. $ij \ge 1$이므로 $\pi(i, j) \le n$이고, $\pi(i, j) \ge 1$이면 $ij \le n$이다. 이때 $i \le ij$이고 $j \le ij$이므로 $D_\pi \subseteq Q$이다. 여기서 $Q = \{1, \dots, n\} \times \{1, \dots, n\}$이다.

그러므로 $n$의 평면 분할은 $Q$ 위에서의 값으로 정해지고, 그 값은 $\{0, 1, \dots, n\}$에 든다. 곧 $n$의 평면 분할 전체에서 $\{0, \dots, n\}^{Q}$로 가는 제한이 단사이다. $\{0, \dots, n\}^{Q}$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 유한집합이므로 그 부분집합인 상은 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이고, 상과 전단사로 대응하는 $n$의 평면 분할 전체의 집합도 유한집합의 (F3), (F4)에 의해 유한집합이다.

**(3)의 증명.** $D^k = \{c : \pi(c) \ge k\}$라 하자. $k \ge 1$이므로 $D^k \subseteq D_\pi$는 유한집합이고, (1)에 의해 왼쪽과 위쪽으로 닫혀 있다. 영 그림과 켤레 분할의 (2)에 의해 $D^k = [\pi^{(k)}]$인 분할이 정확히 하나 있다. $c \in D^k$인 자연수 $k$는 $1, \dots, \pi(c)$이므로 $\pi(c)$개이다.

$|\pi| = n$이라 하자. $D^{k+1} \subseteq D^k$이다. $c \in D_\pi$와 $1 \le k \le n$에 대하여 $\pi(c) \ge k$이면 $t(c, k) = 1$, 아니면 $t(c, k) = 0$으로 둔다. (2)에 의해 $\pi(c) \le n$이므로 $\sum_{k=1}^{n} t(c, k) = \pi(c)$이고, $\sum_{c \in D_\pi} t(c, k) = |D^k| = |\pi^{(k)}|$이다. 합의 항목의 (9)로 두 합의 차례를 바꾸면 $\sum_{k=1}^{n} |\pi^{(k)}| = \sum_{c \in D_\pi} \pi(c) = n$이다. 따라서 함수의 값은 진술의 집합에 든다.

*단사.* (2)에 의해 $k > n$이면 $D^k = \emptyset$이므로, $\pi(c)$는 $c \in [\pi^{(k)}]$이고 $1 \le k \le n$인 $k$의 개수이다. 따라서 $\pi$는 열 $(\pi^{(1)}, \dots, \pi^{(n)})$로 정해진다.

*전사.* 두 조건을 만족하는 열 $(\lambda^{(1)}, \dots, \lambda^{(n)})$이 있다고 하자. $c \in \mathbb{N} \times \mathbb{N}$마다 $K_c = \{k \in \{1, \dots, n\} : c \in [\lambda^{(k)}]\}$, $\pi(c) = |K_c|$라 하자. 첫째 조건에 의해 $k \in K_c$이면 $1, \dots, k$가 모두 $K_c$에 들므로 $K_c = \{1, \dots, \pi(c)\}$이다. 곧 $1 \le k \le n$일 때 $\pi(c) \ge k$인 것은 정확히 $c \in [\lambda^{(k)}]$일 때이다. 영 그림은 왼쪽과 위쪽으로 닫혀 있으므로 $K_{(i+1, j)} \subseteq K_{(i, j)}$이고 $K_{(i, j+1)} \subseteq K_{(i, j)}$이다. 따라서 $\pi$는 첫째 조건을 만족한다. $D_\pi$는 $n \ge 1$이면 $[\lambda^{(1)}]$이고 $n = 0$이면 $\emptyset$이어서 유한집합이다. $\pi(c) \le n$이므로 앞의 셈을 그대로 하면 $|\pi| = \sum_{k=1}^{n} |\lambda^{(k)}| = n$이고, $1 \le k \le n$이면 $\pi^{(k)} = \lambda^{(k)}$이다.

**(4)의 증명.** (3)의 열 $(\lambda^{(1)}, \dots, \lambda^{(n)})$을 센다. 포함 관계에서 $|\lambda^{(1)}| \ge \cdots \ge |\lambda^{(n)}|$이므로, $0$이 아닌 크기들은 $n$의 분할 $\sigma$를 이룬다. $\sigma$마다 열의 개수를 세어 더한다. 수의 분할과 합성열의 (6)에 의해 $1, 2, 3, 4$의 분할은 차례로 $1, 2, 3, 5$개이다. 다음 두 가지를 쓴다.

- 크기가 $1$인 분할은 $(1)$뿐이고, 그 영 그림 $\{(1, 1)\}$은 공집합이 아닌 모든 영 그림에 포함된다.
- 크기가 같은 두 영 그림 사이에 포함 관계가 있으면 둘은 같다(유한집합의 부분집합의 2).

$\sigma = (r, 1^{s})$이면($r \ge 1$, $s \ge 0$) 열은 $\lambda^{(1)}$로 정해지고 $\lambda^{(1)}$은 $r$의 아무 분할이므로, 열의 개수는 $r$의 분할의 개수이다. $\sigma = (2, 2)$이면 $\lambda^{(1)} = \lambda^{(2)}$이므로 $2$개이다. $1 \le n \le 4$일 때 $n$의 분할은 $(2, 2)$ 말고는 모두 첫째 꼴이다. $n = 0$이면 빈 열 하나, $n = 1$이면 $1$개이고, 나머지는 다음과 같다.
$$
\begin{aligned}
\operatorname{pp}(2) &= 2 + 1 = 3, \\
\operatorname{pp}(3) &= 3 + 2 + 1 = 6, \\
\operatorname{pp}(4) &= 5 + 3 + 2 + 2 + 1 = 13
\end{aligned}
$$
마지막 줄은 $\sigma = (4), (3, 1), (2, 2), (2, 1^2), (1^4)$의 차례이다.

**(5)의 증명.** $\pi$는 수의 분할과 합성열의 (2)에 의해 행과 열을 따라 커지지 않고, 받침은 $\{(1, j) : j \le \ell(\lambda)\}$이며 크기는 $|\lambda| = n$이다. 거꾸로 받침이 첫째 행에 드는 $n$의 평면 분할 $\pi$에서 값 $\pi(1, 1), \pi(1, 2), \dots$는 커지지 않고, (2)에 의해 $j > n$이면 $0$이다. 같은 항목의 (2)에 의해 이 값들을 항으로 갖는 분할이 정확히 하나 있고 그 크기는 $n$이다. 따라서 진술의 함수는 전단사이고 개수의 부등식이 나온다. $n \ge 2$이면 $\pi(1, 1) = n - 1$, $\pi(2, 1) = 1$이고 나머지 값이 $0$인 함수는 받침이 첫째 행에 들지 않는 $n$의 평면 분할이므로 두 개수가 다르다(유한집합의 부분집합의 2). $n \le 1$이면 (4)에 의해 둘 다 $1$이다.

**(6)의 증명.** $|T| = m$이면 합의 비교에 의해 $T$의 값은 모두 $m$ 이하이므로 $T$는 유한집합 $\{0, \dots, m\}^{[\lambda]}$의 원소이다. 유한집합의 부분집합은 유한집합이다. $[\emptyset] = \emptyset$ 위의 함수는 빈 함수뿐이고, 역평면분할의 조건은 말하는 칸이 없으므로 성립하며, 빈 합은 $0$이다.

**(7)의 증명.** $(b^a)$의 $i$번째 항은 $i \le a$이면 $b$, 아니면 $0$이므로 영 그림의 정의에서 첫 문장이 나온다. $R = \{1, \dots, a\} \times \{1, \dots, b\}$라 하자. $\rho(i, j) = (a + 1 - i,\ b + 1 - j)$는 $R$에서 $R$로 가고 두 번 하면 제자리이므로 전단사이다. $T = \pi \circ \rho$로 둔다. $(i, j)$와 $(i + 1, j)$가 $R$의 칸이면 $a + 1 - i = (a - i) + 1$이므로
$$
\begin{aligned}
T(i, j) &= \pi(a - i + 1,\ b + 1 - j) \\
&\le \pi(a - i,\ b + 1 - j) \\
&= T(i + 1, j)
\end{aligned}
$$
이고, 열에 대해서도 같다. 거꾸로 $T \in \operatorname{RPP}((b^a))$이면 $R$ 위에서 $\pi = T \circ \rho$, $R$ 밖에서 $\pi = 0$으로 둔다. $R$의 두 이웃한 칸에서는 같은 계산으로 값이 커지지 않는다. $(i, j)$의 아래나 오른쪽 이웃이 $R$ 밖이면 그 값이 $0$이고, $(i, j)$가 $R$ 밖이면 그 두 이웃도 $R$ 밖이다. 따라서 $\pi$는 받침이 $R$에 드는 평면 분할이다. 두 대응은 서로 역이다. $D_\pi \subseteq R$이므로 합의 항목의 (7)의 (iii)과 (3)에 의해 $|\pi| = \sum_{c \in R} \pi(c) = \sum_{c \in R} \pi(\rho(c)) = |T|$이다.

$n \le a$이고 $n \le b$이면 (2)에 의해 $n$의 평면 분할의 받침은 모두 $R$에 든다. 따라서 위의 전단사가 $n$의 평면 분할 전체를 크기가 $n$인 $\operatorname{RPP}((b^a))$의 원소 전체로 보낸다.
:::

## 예시와 반례

:::example[$11$의 평면 분할 하나와 그 층]
값이 $0$이 아닌 자리만 적은 다음 표는 $11$의 평면 분할입니다.
$$
\begin{array}{ccc}
4 & 2 & 1 \\
2 & 1 & \\
1 & &
\end{array}
$$
받침은 분할 $(3, 2, 1)$의 영 그림입니다. 값이 $1$ 이상, $2$ 이상, $3$ 이상, $4$ 이상인 칸을 모으면 층이 차례로 $(3, 2, 1)$, $(2, 1)$, $(1)$, $(1)$이고 그 위는 비어 있습니다. 크기를 더하면 $6 + 3 + 1 + 1 = 11$입니다.
:::

:::example[$3$의 평면 분할 여섯 개]
층의 크기로 나누어 적으면 다음과 같습니다.
- 층이 하나일 때: 층은 $3$의 분할 $(3)$, $(2, 1)$, $(1^3)$ 가운데 하나이고 표의 값은 모두 $1$입니다.
- 층의 크기가 $2$, $1$일 때: 첫째 층이 $(2)$이거나 $(1^2)$입니다. 표는 $2$의 오른쪽이나 아래에 $1$을 적은 것입니다.
- 층의 크기가 $1$, $1$, $1$일 때: $(1, 1)$ 하나에 $3$을 적은 표입니다.

모두 $3 + 2 + 1 = 6$개입니다. $3$의 분할은 세 개이므로 (5)의 부등식이 여기서는 $3 < 6$입니다.
:::

:::example[더 큰 $n$에서의 개수]
$ij \le n$인 자리에 값을 채우는 방법을 프로그램으로 모두 세면, $n = 5, 6, 7$일 때 $\operatorname{pp}(n)$은 차례로 $24, 48, 86$입니다. $n = 5$에서 층의 크기로 나누면 $(5)$, $(4, 1)$, $(3, 2)$, $(3, 1^2)$, $(2^2, 1)$, $(2, 1^3)$, $(1^5)$에서 차례로 $7, 5, 4, 3, 2, 2, 1$개입니다. $(3, 2)$에서 $4$가 되는 것은, $3$의 분할 $(3)$, $(2, 1)$, $(1^3)$의 영 그림이 크기가 $2$인 영 그림을 차례로 $1$, $2$, $1$개 포함하기 때문입니다.
:::

:::counterexample[행을 따라서만 커지지 않는 표]
$\pi(1, 1) = 1$, $\pi(2, 1) = 2$이고 나머지 값이 $0$인 함수는 모든 행을 따라 커지지 않지만 평면 분할이 아닙니다. 첫째 열에서 $\pi(2, 1) > \pi(1, 1)$이기 때문입니다. 값이 $2$ 이상인 칸의 집합 $\{(2, 1)\}$도 영 그림이 아닙니다.
:::

:::counterexample[받침이 유한하지 않은 함수]
$\pi(1, j) = 1$이 모든 자연수 $j$에서 성립하고 $i \ge 2$이면 $\pi(i, j) = 0$인 함수는 첫째 조건을 만족하지만 받침이 무한집합이어서 평면 분할이 아닙니다. 값이 $1$ 이상인 칸의 집합이 어떤 수의 분할의 영 그림도 아니고, 크기를 유한 합으로 정할 수도 없습니다.
:::

## 확인 질문

:::check[$\pi(2, 3) = 2$인 평면 분할의 크기는 적어도 얼마인가요?]
$12$입니다. (2)에 의해 $2 \cdot 3 \cdot 2 \le |\pi|$이고, 두 행 세 열의 여섯 칸에 모두 $2$를 적고 나머지를 $0$으로 둔 평면 분할의 크기가 정확히 $12$입니다.
:::

:::check[모양이 $(2, 1)$이고 크기가 $2$인 역평면분할은 몇 개인가요?]
세 개입니다. $(1, 1)$의 값을 $x$, $(1, 2)$의 값을 $y$, $(2, 1)$의 값을 $z$라 하면 $x \le y$, $x \le z$, $x + y + z = 2$여야 합니다. $x \ge 1$이면 합이 $3$ 이상이므로 $x = 0$이고, $(y, z)$는 $(2, 0)$, $(1, 1)$, $(0, 2)$입니다. $x = 0$일 때 $y$와 $z$ 사이에는 조건이 없습니다.
:::
