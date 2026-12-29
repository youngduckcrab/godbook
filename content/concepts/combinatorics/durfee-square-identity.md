---
title: 더피 정사각형
title_en: The Durfee Square
aliases: ["더피 정사각형 항등식", "더피 사각형", "Durfee square", "Durfee square identity", "h-index of a partition"]
kind: theorem
field: combinatorics
msc: ["05A17", "05A15", "11P81"]
level: undergrad
summary: "분할의 영 그림에 드는 가장 큰 정사각형을 떼어 내면 분할 하나가 정사각형의 한 변과 두 분할로 나뉜다는 것을 증명하고, 이것으로 분할의 생성함수를 정사각형의 크기에 따라 더한 급수로 쓴다."
requires: [injective-surjective-bijective, number-of-elements-is-unique, ring, integer-partition, young-diagram, split-classes-and-self-conjugate-partitions, formal-power-series, summable-family-of-power-series, q-shifted-factorial, partition-generating-function, partitions-with-bounded-length]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "Exercise A.3.4.11 (c), p. 556"
    checked: original
    note: "(4)의 등식은 두 부정원 z, q 의 멱급수로 쓴 이 연습문제의 진술이다. 힌트가 정사각형의 한 변을 분할의 h-index 라는 이름으로 정하고, 정사각형을 뺀 나머지를 보라고 한다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "16 Giambelli's Identity, Definition 16.1, p. 24"
    checked: original
    note: "칸 (i, i) 가 영 그림에 드는 가장 큰 i 를 더피 랭크(Durfee rank)라 하는데, 이 항목의 dur(λ) 와 같은 수이다. 출처는 그것으로 프로베니우스 좌표를 정한다. 켤레 분할의 프로베니우스 좌표는 두 열을 맞바꾼 것이라고도 적는데, 여기서 (1)의 dur(λ′) = dur(λ)를 읽을 수 있다."
  - ref: cohen-introduction-modular-forms
    loc: "3.7절의 Exercise 3.30, 4, p.25"
    checked: original
    note: "(4)에서 z = 1 인 등식을 묻는 문제이다. 출처는 무한곱을 a 의 거듭제곱으로 편 두 등식을 곱하고 세 겹 곱 항등식을 써서 증명하게 한다. 이어서 지수가 제곱수이므로 분할의 개수의 표를 만들 때 몇 항만 쓰면 된다고 적는데, 직관의 마지막 문단과 같은 말이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수의 분할 $\lambda$, 항 $\lambda_i$($i > \ell(\lambda)$이면 $0$), 길이 $\ell(\lambda)$, 크기 $|\lambda|$는 [[integer-partition|수의 분할과 합성열]]의 것이고, 영 그림 $[\lambda]$와 켤레 분할 $\lambda'$은 [[young-diagram|영 그림과 켤레 분할]]의 것이며, 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이다. $R$은 단위원을 갖는 가환환([[ring|환]]의 뜻)이고, $R[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]]이며, 무한합은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 합이다. $(x; q)_k$와 $(a; q)_{\infty}$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것이고, $\frac{g}{f}$는 가역인 $f$에 대하여 $g f^{-1}$이다.

**더피 정사각형.** 분할 $\lambda$에 대하여
$$
\operatorname{dur}(\lambda) = |\{i \in \mathbb{N} : \lambda_i \ge i\}|
$$
로 정한다. $k = \operatorname{dur}(\lambda)$일 때 칸 $(i, j)$($1 \le i, j \le k$) 전체의 집합을 $\lambda$의 **더피 정사각형**(Durfee square)이라 하고, $k$를 그 **한 변**이라 한다. $\operatorname{dur}(\emptyset) = 0$이고 이때 더피 정사각형은 공집합이다.

다음이 성립한다. $\lambda$는 수의 분할이다.

1. (들어가는 가장 큰 정사각형) $\lambda_i \ge i$인 자연수 $i$는 정확히 $1, \dots, \operatorname{dur}(\lambda)$이다. $0$ 이상인 정수 $k$에 대하여 $1 \le i, j \le k$인 모든 칸 $(i, j)$가 $[\lambda]$에 속하는 것은 정확히 $k \le \operatorname{dur}(\lambda)$일 때이다. 또 $\operatorname{dur}(\lambda') = \operatorname{dur}(\lambda)$이다. $\lambda \ne \emptyset$이면 $\operatorname{dur}(\lambda)$는 [[split-classes-and-self-conjugate-partitions|갈라지는 켤레류와 자기켤레 분할]]에서 대각선 훅 길이의 열을 정할 때 쓴 $d$와 같은 수이다.
2. (세 조각으로 나누기) $k \ge 0$이 정수이고 $\alpha$가 길이가 $k$ 이하인 분할, $\beta$가 모든 항이 $k$ 이하인 분할인 순서쌍 $(k, \alpha, \beta)$ 전체의 집합을 $\mathcal{T}$라 하자. $\lambda$에 $k = \operatorname{dur}(\lambda)$와
   $$
   \begin{aligned}
   \alpha_i &= \lambda_i - k \quad (1 \le i \le k), \\
   \beta_i &= \lambda_{k+i} \quad (i \ge 1)
   \end{aligned}
   $$
   인 분할 $\alpha$, $\beta$의 순서쌍 $(k, \alpha, \beta)$를 대응시키는 함수는 분할 전체의 집합에서 $\mathcal{T}$로 가는 전단사이다. 이때 다음이 성립한다.
   - (i) $|\lambda| = k^2 + |\alpha| + |\beta|$이다.
   - (ii) $\ell(\lambda) = k + \ell(\beta)$이고 $\lambda_1 = k + \alpha_1$이다.
   - (iii) $\lambda'$에는 $(k, \beta', \alpha')$이 대응한다.
3. (한 변을 정한 분할) $z \in R$이고 $k \ge 0$인 정수이면, $\operatorname{dur}(\lambda) = k$인 분할 $\lambda$ 위의 합은
   $$
   \sum_{\lambda} z^{\ell(\lambda)} q^{|\lambda|} = \frac{z^k q^{k^2}}{(q; q)_k\, (zq; q)_k}
   $$
   이다.
4. (더피 정사각형 항등식) $z \in R$이면
   $$
   \sum_{k \ge 0} \frac{z^k q^{k^2}}{(q; q)_k\, (zq; q)_k} = \frac{1}{(zq; q)_{\infty}}
   $$
   이다. 특히 $z = 1$이면 다음과 같다.
   $$
   \sum_{k \ge 0} \frac{q^{k^2}}{(q; q)_k^2} = \frac{1}{(q; q)_{\infty}}
   $$
:::

:::english
Partitions $\lambda$ of numbers, the parts $\lambda_i$ (which are $0$ for $i > \ell(\lambda)$), the length $\ell(\lambda)$, and the size $|\lambda|$ are as in the entry on integer partitions, and the Young diagram $[\lambda]$ and the conjugate partition $\lambda'$ are as in the entry on Young diagrams, and the number $|A|$ of elements is as in the entry on the uniqueness of the number of elements. $\mathbb{N}$ is the set of positive integers. $R$ is a commutative ring with unity (in the sense of the entry on rings), $R[[{q}]]$ is the ring of formal power series with the indeterminate written $q$, and infinite sums are sums of summable families of power series. $(x; q)_k$ and $(a; q)_{\infty}$ are as in the entry on the $q$-Pochhammer symbol, and $\frac{g}{f}$ means $g f^{-1}$ for a unit $f$.

**The Durfee square.** For a partition $\lambda$ put
$$
\operatorname{dur}(\lambda) = |\{i \in \mathbb{N} : \lambda_i \ge i\}|.
$$
For $k = \operatorname{dur}(\lambda)$ the set of all cells $(i, j)$ with $1 \le i, j \le k$ is called the **Durfee square** of $\lambda$, and $k$ is called its **side**. We have $\operatorname{dur}(\emptyset) = 0$, and in this case the Durfee square is empty.

The following hold. Here $\lambda$ is a partition of a number.

1. (The largest square that fits) The positive integers $i$ with $\lambda_i \ge i$ are exactly $1, \dots, \operatorname{dur}(\lambda)$. For an integer $k \ge 0$, all cells $(i, j)$ with $1 \le i, j \le k$ belong to $[\lambda]$ if and only if $k \le \operatorname{dur}(\lambda)$. Moreover $\operatorname{dur}(\lambda') = \operatorname{dur}(\lambda)$. If $\lambda \ne \emptyset$, then $\operatorname{dur}(\lambda)$ is the same number as the $d$ used in defining the sequence of diagonal hook lengths in the entry on split classes and self-conjugate partitions.
2. (Splitting into three pieces) Let $\mathcal{T}$ be the set of all triples $(k, \alpha, \beta)$ where $k \ge 0$ is an integer, $\alpha$ is a partition of length at most $k$, and $\beta$ is a partition with all parts at most $k$. The function sending $\lambda$ to the triple $(k, \alpha, \beta)$ with $k = \operatorname{dur}(\lambda)$ and the partitions $\alpha$, $\beta$ given by
   $$
   \begin{aligned}
   \alpha_i &= \lambda_i - k \quad (1 \le i \le k), \\
   \beta_i &= \lambda_{k+i} \quad (i \ge 1)
   \end{aligned}
   $$
   is a bijection from the set of all partitions to $\mathcal{T}$. For it the following hold.
   - (i) $|\lambda| = k^2 + |\alpha| + |\beta|$.
   - (ii) $\ell(\lambda) = k + \ell(\beta)$ and $\lambda_1 = k + \alpha_1$.
   - (iii) $\lambda'$ corresponds to $(k, \beta', \alpha')$.
3. (Partitions with a given side) If $z \in R$ and $k \ge 0$ is an integer, then the sum over all partitions $\lambda$ with $\operatorname{dur}(\lambda) = k$ is
   $$
   \sum_{\lambda} z^{\ell(\lambda)} q^{|\lambda|} = \frac{z^k q^{k^2}}{(q; q)_k\, (zq; q)_k}.
   $$
4. (The Durfee square identity) If $z \in R$, then
   $$
   \sum_{k \ge 0} \frac{z^k q^{k^2}}{(q; q)_k\, (zq; q)_k} = \frac{1}{(zq; q)_{\infty}}.
   $$
   In particular, for $z = 1$ we have the following.
   $$
   \sum_{k \ge 0} \frac{q^{k^2}}{(q; q)_k^2} = \frac{1}{(q; q)_{\infty}}
   $$
:::

## 직관

영 그림의 왼쪽 위 구석에 정사각형을 되도록 크게 놓아 봅시다. 분할 $(5, 4, 4, 2, 1)$에는 한 변이 $3$인 정사각형이 들어가고 $4$는 들어가지 않습니다. 넷째 행이 $2$칸뿐이기 때문입니다.

정사각형을 떼어 내면 두 조각이 남습니다. 오른쪽 조각은 행이 많아야 $3$개이고, 아래쪽 조각은 행마다 많아야 $3$칸입니다. 두 조각은 그 제한만 지키면 서로 상관없이 고를 수 있습니다. 오른쪽에 무엇을 붙여도 아래에 무엇을 붙여도 영 그림이고, 정사각형이 더 커지지도 않습니다. 아래의 첫 행이 $3$칸 이하이므로 한 변이 $4$인 정사각형은 여전히 들어가지 않습니다.

그래서 정사각형의 한 변이 $k$인 분할의 생성함수는 정사각형의 $q^{k^2}$, 오른쪽 조각의 $\frac{1}{(q; q)_k}$, 아래쪽 조각의 $\frac{1}{(q; q)_k}$를 곱한 것입니다. 모든 $k$에 걸쳐 더하면 분할 전체가 됩니다. 길이를 $z$로 기록하면 정사각형이 $z^k$를 내고 아래쪽 조각만 $z$를 더 냅니다.

지수가 $k^2$으로 빨리 커지므로 (4)의 급수는 낮은 차수에서 몇 항만 보아도 됩니다.

## 증명

:::idea
$\lambda_k \ge k$이고 $\lambda_{k+1} \le k$라는 것이 한 변이 $k$라는 것과 같다. 처음 $k$개의 항에서 $k$를 빼고 나머지 항은 그대로 두면 두 분할이 되고, 이 조작은 되돌릴 수 있다.
:::

:::hint
거꾸로 갈 때 이어 붙인 열이 단조롭게 줄어드는지는 $k + \alpha_k \ge k \ge \beta_1$에서 나온다.
:::

:::hint
(3)은 $\alpha$에는 [[partitions-with-bounded-length|길이를 제한한 분할]]의 (1), $\beta$에는 길이까지 세는 생성함수를 쓴다.
:::

:::proof
**1의 증명.** $\lambda_i \ge i$이고 $1 \le i' < i$이면 $\lambda_{i'} \ge \lambda_i \ge i > i'$이다. 또 $\lambda_i \ge i$이면 $\lambda_i \ge 1$이므로 $i \le \ell(\lambda)$이다. 따라서 $\lambda_i \ge i$인 $i$ 전체는 유한집합이고, 어떤 $i$를 품으면 $i$보다 작은 자연수를 모두 품으므로 $\{1, \dots, \operatorname{dur}(\lambda)\}$이다.

$k = 0$이면 조건을 만족하는 칸이 없으므로 둘째 문장은 양쪽이 모두 참이다. $k \ge 1$이라 하자. 모든 칸 $(i, j)$($1 \le i, j \le k$)가 $[\lambda]$에 속하면 $(k, k) \in [\lambda]$이므로 $\lambda_k \ge k$이다. 거꾸로 $\lambda_k \ge k$이면 $1 \le i, j \le k$일 때 $j \le k \le \lambda_k \le \lambda_i$이므로 $(i, j) \in [\lambda]$이다. $\lambda_k \ge k$인 것은 $k \le \operatorname{dur}(\lambda)$인 것과 같다.

$[\lambda']$은 $[\lambda]$의 칸의 행과 열을 맞바꾼 것이므로([[young-diagram|영 그림과 켤레 분할]]의 (3)의 (i)), $1 \le i, j \le k$인 칸을 모두 품는 것은 $[\lambda]$와 $[\lambda']$에서 같은 조건이다. 따라서 $\operatorname{dur}(\lambda') = \operatorname{dur}(\lambda)$이다. 마지막 문장은 그 항목의 $d$가 $\lambda_i \ge i$인 $i$ 전체를 $1, \dots, d$로 적은 수이기 때문이다.

**2의 증명.** $k = \operatorname{dur}(\lambda)$라 하자. (1)에 의해 $1 \le i \le k$이면 $\lambda_i \ge \lambda_k \ge k$이고, $\lambda_{k+1} < k + 1$이다. 그러므로 $\lambda_1 - k \ge \cdots \ge \lambda_k - k \ge 0$이고 $k \ge \lambda_{k+1} \ge \lambda_{k+2} \ge \cdots$이다. [[integer-partition|수의 분할과 합성열]]의 (2)에 의해 진술의 $\alpha$($i > k$에서는 $0$으로 둔다)와 $\beta$는 분할이고, $\ell(\alpha) \le k$이며 $\beta$의 모든 항은 $k$ 이하이다.

거꾸로 $(k, \alpha, \beta) \in \mathcal{T}$이면 $1 \le i \le k$에서 $\lambda_i = k + \alpha_i$, $i \ge 1$에서 $\lambda_{k+i} = \beta_i$로 둔다. $k \ge 1$이면 $\lambda_k = k + \alpha_k \ge k \ge \beta_1 = \lambda_{k+1}$이고, $k = 0$이면 $\beta$의 모든 항이 $0$ 이하이므로 $\beta = \emptyset$이다. 그러므로 이 수들은 분할 $\lambda$의 항이다. $k \ge 1$이면 $\lambda_k \ge k$이고 $\lambda_{k+1} = \beta_1 < k + 1$이므로 (1)에 의해 $\operatorname{dur}(\lambda) = k$이며, $k = 0$이면 $\lambda = \emptyset$이다. 두 대응은 서로 역이므로 [[injective-surjective-bijective|전단사]]이다.

(i) $|\lambda| = \sum_{i=1}^{k} (k + \alpha_i) + |\beta| = k^2 + |\alpha| + |\beta|$이다.

(ii) $1 \le i \le k$이면 $\lambda_i \ge k \ge 1$이므로 $\lambda$의 $0$이 아닌 항은 처음 $k$개와 $\beta$의 항이다. $k \ge 1$이면 $\lambda_1 = k + \alpha_1$이고, $k = 0$이면 둘 다 $0$이다.

(iii) 켤레 분할의 정의에 의해 $\lambda'_j = |\{r \in \mathbb{N} : \lambda_r \ge j\}|$이다. $1 \le j \le k$이면 $r \le k$인 모든 $r$에서 $\lambda_r \ge k \ge j$이므로 $\lambda'_j = k + |\{r : \beta_r \ge j\}| = k + \beta'_j$이다. $j = k + i$이고 $i \ge 1$이면 $\beta$의 항은 $j$보다 작으므로 $\lambda'_{k+i} = |\{r \le k : \alpha_r \ge i\}| = \alpha'_i$이다. (1)에 의해 $\operatorname{dur}(\lambda') = k$이므로 $\lambda'$에 대응하는 것은 $(k, \beta', \alpha')$이다.

**3의 증명.** $k$를 정하고, 길이가 $k$ 이하인 분할 전체를 $\mathcal{L}$, 모든 항이 $k$ 이하인 분할 전체를 $\mathcal{M}$이라 하자. (2)와 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (3)의 (i), (5)의 (iii)에 의해 왼쪽은
$$
z^k q^{k^2} \Bigl( \sum_{\alpha \in \mathcal{L}} q^{|\alpha|} \Bigr) \Bigl( \sum_{\beta \in \mathcal{M}} z^{\ell(\beta)} q^{|\beta|} \Bigr)
$$
이다. 크기가 $n$인 분할은 유한 개이므로 여기에 나오는 족은 모두 합산 가능하다(같은 항목의 (2)의 (ii)). 첫째 합의 $n$차 계수는 길이가 $k$ 이하인 $n$의 분할의 개수이고, [[partitions-with-bounded-length|길이를 제한한 분할]]의 (1)에 의해 이것은 모든 항이 $k$ 이하인 $n$의 분할의 개수이다. 따라서 첫째 합은 [[partition-generating-function|분할의 개수와 생성함수]]의 (3)의 (ii)에 의해 $\frac{1}{(q; q)_k}$이다. 둘째 합은 같은 항목의 (4)에서 $A = \{1, \dots, k\}$로 두면
$$
\prod_{j=1}^{k} (1 - zq^j)^{-1} = \frac{1}{(zq; q)_k}
$$
이다.

**4의 증명.** 분할 전체 위의 합 $\sum_{\lambda} z^{\ell(\lambda)} q^{|\lambda|}$는 [[partition-generating-function|분할의 개수와 생성함수]]의 (4)에 의해 $\frac{1}{(zq; q)_{\infty}}$이다. 분할을 $\operatorname{dur}(\lambda)$의 값으로 묶으면 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (4)와 (3)에 의해 왼쪽의 급수가 된다.
:::

## 예시와 반례

:::example[$(5, 4, 4, 2, 1)$을 나누기]
$\lambda = (5, 4, 4, 2, 1)$이면 $5 \ge 1$, $4 \ge 2$, $4 \ge 3$이고 $2 < 4$이므로 한 변은 $3$입니다. $\alpha = (2, 1, 1)$, $\beta = (2, 1)$이고 크기는 $16 = 9 + 4 + 3$입니다. 켤레 분할 $\lambda' = (5, 4, 3, 3, 1)$도 한 변이 $3$이고, 오른쪽에 $(2, 1)$, 아래에 $(3, 1)$이 남습니다. $(2, 1)$은 $\beta'$이고 $(3, 1)$은 $\alpha'$입니다.
:::

:::example[$6$의 분할을 한 변으로 나누어 세기]
(4)에서 $z = 1$로 두고 $6$차 계수를 봅니다. $k = 0$인 항은 $1$이므로 $6$차 계수가 $0$이고, $k \ge 3$이면 $q^9$부터 시작하므로 상관없습니다. $k = 1$인 항 $\frac{q}{(1 - q)^2}$의 $6$차 계수는 $6$이고, $k = 2$인 항 $\frac{q^4}{(1 - q)^2 (1 - q^2)^2}$의 $6$차 계수는 $5$입니다. 더하면 $11 = \operatorname{pt}(6)$입니다. 한 변이 $1$인 여섯 개는 $(6), (5, 1), (4, 1^2), (3, 1^3), (2, 1^4), (1^6)$입니다.
:::

:::counterexample[한 변과 $\min(\lambda_1, \ell(\lambda))$]
영 그림이 가로 $\lambda_1$칸, 세로 $\ell(\lambda)$칸인 직사각형 안에 있으므로 한 변은 두 수보다 크지 않습니다. 그러나 작은 쪽과 같지 않을 수 있습니다. $(4, 1^3)$은 $\lambda_1 = \ell(\lambda) = 4$이지만 $\lambda_2 = 1 < 2$이므로 한 변은 $1$입니다.
:::

## 확인 질문

:::check[(4)에서 $z = 0$으로 두면 무엇이 남는가?]
$0^0 = 1$이고 $k \ge 1$이면 $0^k = 0$이므로 왼쪽에는 $k = 0$인 항 $1$만 남습니다. 오른쪽은 $\frac{1}{(0; q)_{\infty}} = 1$입니다. 길이가 $0$인 분할이 빈 분할 하나라는 말입니다.
:::

:::check[한 변이 $k$인 분할의 크기는 얼마 이상이고, 그 크기가 되는 분할은 무엇인가?]
(2)의 (i)에 의해 $|\lambda| \ge k^2$이고, 등호는 $\alpha = \beta = \emptyset$일 때, 곧 $\lambda = (k^k)$일 때입니다. 여기서 $(k^k)$는 항 $k$개가 모두 $k$인 분할입니다($k = 0$이면 빈 분할). 그래서 $n$의 분할의 한 변은 $k^2 \le n$인 $k$ 가운데에서만 나옵니다.
:::
