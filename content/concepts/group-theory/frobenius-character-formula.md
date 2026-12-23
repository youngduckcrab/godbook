---
title: 프로베니우스 지표 공식
title_en: The Frobenius Character Formula
aliases: [프로베니우스 공식, 대칭군의 지표의 계수 공식, Frobenius character formula, Frobenius formula for characters of symmetric groups]
kind: theorem
field: group-theory
msc: ["20C30", "05E05", "05E10"]
level: undergrad
summary: 대칭군의 기약 지표 χ^λ 가 치환 σ 에서 갖는 값은 부정원의 차를 모두 곱한 것에 𝗉_σ 를 곱한 다항식의 한 단항식의 계수이다. 그 단항식의 지수는 λ_i + N − i 이고, 부정원의 개수 N 은 λ 의 길이 이상이면 무엇이든 된다. σ 의 궤도 하나를 떼어 낸 꼴과 항등원에서의 값도 적는다.
requires: [set, finite-set, number-of-elements-is-unique, integer-partition, partitions-and-cycle-types, symmetric-group, orbits-of-a-permutation, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, factorial-from-zero, polynomial-ring-in-several-variables, character-of-a-representation, complex-field, specht-representation, standard-young-tableau, standard-basis-theorem, integrality-of-specht-matrices, hook-lengths-in-a-row, determinantal-count-of-standard-tableaux, alternant-polynomials, power-sums-and-permutation-characters, schur-polynomial, bialternant-formula]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.15 The Frobenius character formula, Theorem 4.47 과 그 뒤의 Remark (p. 61), 증명 (pp. 62–63), Lemma 4.48, Corollary 4.49 (p. 62); 4.17 The hook length formula, 식 (5) (p. 63); 4.20 Schur polynomials, Proposition 4.61 (p. 66)"
    checked: original
    note: "Theorem 4.47 이 (2)이다. 출처는 부정원의 개수가 λ 의 항의 개수 이상이라고 가정하고, 차의 곱을 Δ(x) 로 쓴다. 출처의 증명은 이 계수로 정한 류함수가 정수 계수로 쓰인 지표의 합이라는 것을 보이고, 코시 항등식으로 자신과의 내적이 1 임을 얻는다. 이 항목은 슈어 다항식의 행렬식 공식과 계수 뽑기를 써서 내적을 계산하지 않는다. 63쪽의 식 (5)는 항등원에서의 계수를 행렬식으로 펼쳐 차원의 곱 공식을 얻는 것으로 (4)와 같은 등식이고, 이 항목은 먼저 증명된 두 식이 같은 수라는 것으로 적는다. Theorem 4.47 뒤의 Remark 는 차의 곱 대신 1 − x_j/x_i 의 곱을 써서 x^λ 의 계수로 읽는 꼴을 적는다. Proposition 4.61 은 두 쪽에 차의 곱을 곱하면 (1)이 된다. 출처는 지표 공식에서 이 명제를 얻고, 이 항목은 거꾸로 슈어 다항식의 전개에서 지표 공식을 얻는다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "4.4. Symmetric groups, Theorem 4.4.1 의 (a) (p. 125)"
    checked: original
    note: "출처의 'Frobenius characteristic map' 은 대칭군의 류함수를 대칭함수로 보내는 사상이고, 기약 지표를 슈어 함수로, 순환형이 λ 인 켤레류의 지시함수를 멱합의 곱의 상수배로 보낸다. 그 역을 읽으면 멱합의 곱을 슈어 함수로 펼친 계수가 기약 지표의 값이다. 이 항목은 이 사상을 정의하지 않고 부정원이 유한 개인 다항식의 계수로만 말한다."
  - ref: grinberg-symmetric-group-algebra
    loc: "5.2.3. The hook length formula, Theorem 5.2.10 (Frobenius–Young formula) (p. 271)"
    checked: original
    note: "(4)의 마지막 식을 N 이 λ 의 길이일 때 표준 타블로의 개수로 진술한 것이다. 출처는 이것을 1902년의 프로베니우스와 영의 공식이라고 적는다."
  - ref: kochhar-wildon-murnaghan-nakayama
    loc: "1. Introduction, Example 1.2 뒤의 두 문단 (p. 2)"
    checked: original
    note: "출처는 머너핸–나카야마 규칙의 처음 증명들이 프로베니우스의 지표 공식에서 나왔다고 적는다. (3)은 그런 길의 첫 걸음이다. 출처 자신은 슈페히트 표현의 행렬의 대각합으로 증명하며, 궤도 하나를 떼어 작은 대칭군의 지표로 적는 등식(Corollary 2.9)에서 시작한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\sigma \in S_n$이다. $n$의 분할 $\lambda$와 항 $\lambda_i$, 길이 $\ell(\lambda)$는 [[integer-partition|수의 분할과 합성열]], $\chi^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]] $S^\lambda$의 지표이다. $N$은 $1$ 이상인 정수이고 $P_N = \mathbb{Z}[X_1, \dots, X_N]$([[polynomial-ring-in-several-variables|여러 변수의 다항식환]])이다. $\sigma$의 궤도마다 멱합을 곱한 $\mathsf{p}_\sigma \in P_N$과 멱합 $\mathsf{p}_r$는 [[power-sums-and-permutation-characters|멱합과 순열 표현의 지표]], 교대다항식 $\mathbf{a}_M$은 [[alternant-polynomials|교대다항식]], 번호 집합 $M_N(\lambda)$는 [[bialternant-formula|슈어 다항식의 행렬식 공식]]의 것이다. [[integrality-of-specht-matrices|정수 행렬과 정수 지표]]의 (4)에 의해 $\chi^\lambda(\sigma)$는 정수이고, 정수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다. $T_N = \{(i, j) : 1 \le i < j \le N\}$이라 하면 $\mathbf{a}_{\{0, 1, \dots, N-1\}} = \prod_{(i, j) \in T_N} (X_i - X_j)$이다(교대다항식의 (4)).

$\ell(\lambda) \le N$일 때 $l_i = \lambda_i + N - i$($1 \le i \le N$)로 두고, $f \in P_N$에서 단항식 $X_1^{\,l_1} X_2^{\,l_2} \cdots X_N^{\,l_N}$의 계수를 $[\lambda]_N f$로 쓴다. 이 기호는 이 항목과 이 항목을 인용하는 자리에서만 쓰고, 영 그림 $[\lambda]$와 다른 것이다.

다음이 성립한다.

1. (교대다항식으로 펼치기)
   $$
   \begin{aligned}
   &\mathbf{a}_{\{0, 1, \dots, N-1\}} \cdot \mathsf{p}_\sigma \\
   &\quad = \sum_{\substack{\mu \vdash n \\ \ell(\mu) \le N}} \chi^\mu(\sigma)\, \mathbf{a}_{M_N(\mu)}
   \end{aligned}
   $$
   이다.
2. (프로베니우스 지표 공식) $\lambda$가 $n$의 분할이고 $N \ge \ell(\lambda)$이면
   $$
   \begin{aligned}
   &\chi^\lambda(\sigma) = \\
   &\quad [\lambda]_N \Bigl( \prod_{(i, j) \in T_N} (X_i - X_j) \cdot \mathsf{p}_\sigma \Bigr)
   \end{aligned}
   $$
   이다. 특히 오른쪽의 정수는 $N \ge \ell(\lambda)$인 모든 $N$에서 같다.
3. (궤도 하나를 뗀 꼴) $1 \le r \le n$이고 $\{x \in \mathbb{Z} : n - r + 1 \le x \le n\}$이 $\sigma$의 궤도라 하자. $\lambda$는 $n$의 분할이고 $N \ge \ell(\lambda)$이다.
   - (i) $r < n$이고 $\pi \in S_{n-r}$가 $\sigma$를 $\{1, \dots, n - r\}$로 제한한 것이면
     $$
     \begin{aligned}
     &\mathbf{a}_{\{0, 1, \dots, N-1\}} \cdot \mathsf{p}_\sigma \\
     &\quad = \sum_{\substack{\nu \vdash n - r \\ \ell(\nu) \le N}} \chi^\nu(\pi)\, \mathsf{p}_r\, \mathbf{a}_{M_N(\nu)}
     \end{aligned}
     $$
     이다. 따라서 $\chi^\lambda(\sigma)$는 $\ell(\nu) \le N$인 $n - r$의 분할 $\nu$ 전체에 걸친 $\chi^\nu(\pi) \cdot [\lambda]_N(\mathsf{p}_r\, \mathbf{a}_{M_N(\nu)})$의 합이다.
   - (ii) $r = n$이면 $\mathbf{a}_{\{0, 1, \dots, N-1\}} \cdot \mathsf{p}_\sigma = \mathsf{p}_n\, \mathbf{a}_{M_N(\emptyset)}$이고
     $$
     \chi^\lambda(\sigma) = [\lambda]_N \bigl( \mathsf{p}_n\, \mathbf{a}_{M_N(\emptyset)} \bigr)
     $$
     이다. 이것은 (i)의 식에서 $\nu = \emptyset$ 하나만 두고 $\chi^\emptyset(\pi)$를 $1$로 읽은 것과 같은 꼴이다.
4. (항등원) $e$가 $S_n$의 항등원이고 $N \ge \ell(\lambda)$이면
   $$
   \begin{aligned}
   f^\lambda &= [\lambda]_N \bigl( \mathbf{a}_{\{0, 1, \dots, N-1\}} \\
   &\qquad \cdot (X_1 + \cdots + X_N)^n \bigr) \\
   &= n! \cdot \frac{\prod_{(i, j) \in T_N} (l_i - l_j)}{\prod_{i=1}^{N} l_i!}
   \end{aligned}
   $$
   이다. $f^\lambda = \chi^\lambda(e)$는 모양이 $\lambda$인 [[standard-young-tableau|표준 타블로의 개수]]이고, 계승은 [[factorial-from-zero|0부터의 계승]]의 것이다.
:::

:::english
Let $n$ be a natural number and $\sigma \in S_n$. Partitions $\lambda$ of $n$, the parts $\lambda_i$ and the length $\ell(\lambda)$ are as in the entry on partitions, and $\chi^\lambda$ is the character of the Specht representation $S^\lambda$. Let $N \ge 1$ be an integer and $P_N = \mathbb{Z}[X_1, \dots, X_N]$. The polynomial $\mathsf{p}_\sigma \in P_N$, the product of one power sum for each orbit of $\sigma$, and the power sum $\mathsf{p}_r$ are as in the entry on power sums and characters of permutation representations; the alternant $\mathbf{a}_M$ and the set of numbers $M_N(\lambda)$ are as in their entries. The number $\chi^\lambda(\sigma)$ is an integer by (4) of the entry on the integrality of Specht matrices, and integers written in place of complex numbers are read by the convention (3) of the entry on the complex field. With $T_N = \{(i, j) : 1 \le i < j \le N\}$ we have $\mathbf{a}_{\{0, 1, \dots, N-1\}} = \prod_{(i, j) \in T_N} (X_i - X_j)$ by (4) of the entry on alternants.

If $\ell(\lambda) \le N$, put $l_i = \lambda_i + N - i$ ($1 \le i \le N$), and for $f \in P_N$ write $[\lambda]_N f$ for the coefficient of the monomial $X_1^{\,l_1} X_2^{\,l_2} \cdots X_N^{\,l_N}$ in $f$. This symbol is used only in this entry and where this entry is cited, and it is different from the Young diagram $[\lambda]$.

The following hold.

1. (Expansion in alternants)
   $$
   \begin{aligned}
   &\mathbf{a}_{\{0, 1, \dots, N-1\}} \cdot \mathsf{p}_\sigma \\
   &\quad = \sum_{\substack{\mu \vdash n \\ \ell(\mu) \le N}} \chi^\mu(\sigma)\, \mathbf{a}_{M_N(\mu)}.
   \end{aligned}
   $$
2. (The Frobenius character formula) If $\lambda$ is a partition of $n$ and $N \ge \ell(\lambda)$, then
   $$
   \begin{aligned}
   &\chi^\lambda(\sigma) = \\
   &\quad [\lambda]_N \Bigl( \prod_{(i, j) \in T_N} (X_i - X_j) \cdot \mathsf{p}_\sigma \Bigr)
   \end{aligned}
   $$
   In particular the integer on the right is the same for all $N \ge \ell(\lambda)$.
3. (Splitting off an orbit) Let $1 \le r \le n$ and suppose that $\{x \in \mathbb{Z} : n - r + 1 \le x \le n\}$ is an orbit of $\sigma$. Let $\lambda$ be a partition of $n$ and $N \ge \ell(\lambda)$.
   - (i) If $r < n$ and $\pi \in S_{n-r}$ is the restriction of $\sigma$ to $\{1, \dots, n - r\}$, then
     $$
     \begin{aligned}
     &\mathbf{a}_{\{0, 1, \dots, N-1\}} \cdot \mathsf{p}_\sigma \\
     &\quad = \sum_{\substack{\nu \vdash n - r \\ \ell(\nu) \le N}} \chi^\nu(\pi)\, \mathsf{p}_r\, \mathbf{a}_{M_N(\nu)}.
     \end{aligned}
     $$
     Hence $\chi^\lambda(\sigma)$ is the sum of $\chi^\nu(\pi) \cdot [\lambda]_N(\mathsf{p}_r\, \mathbf{a}_{M_N(\nu)})$ over all partitions $\nu$ of $n - r$ with $\ell(\nu) \le N$.
   - (ii) If $r = n$, then $\mathbf{a}_{\{0, 1, \dots, N-1\}} \cdot \mathsf{p}_\sigma = \mathsf{p}_n\, \mathbf{a}_{M_N(\emptyset)}$ and
     $$
     \chi^\lambda(\sigma) = [\lambda]_N \bigl( \mathsf{p}_n\, \mathbf{a}_{M_N(\emptyset)} \bigr).
     $$
     This has the form of (i) with the single term $\nu = \emptyset$ and with $\chi^\emptyset(\pi)$ read as $1$.
4. (The identity) If $e$ is the identity of $S_n$ and $N \ge \ell(\lambda)$, then
   $$
   \begin{aligned}
   f^\lambda &= [\lambda]_N \bigl( \mathbf{a}_{\{0, 1, \dots, N-1\}} \\
   &\qquad \cdot (X_1 + \cdots + X_N)^n \bigr) \\
   &= n! \cdot \frac{\prod_{(i, j) \in T_N} (l_i - l_j)}{\prod_{i=1}^{N} l_i!}.
   \end{aligned}
   $$
   Here $f^\lambda = \chi^\lambda(e)$ is the number of standard tableaux of shape $\lambda$, and factorials are those that start from $0$.
:::

## 직관

$\mathsf{p}_\sigma$는 $\sigma$의 순환형만 보고 바로 적을 수 있는 다항식입니다. 이 다항식을 슈어 다항식으로 펼친 계수가 기약 지표의 값이라는 것은 이미 알고 있습니다. 그런데 슈어 다항식으로 펼치는 일은 단항식이 서로 겹쳐서 번거롭습니다.

차의 곱을 한 번 곱하면 사정이 달라집니다. 슈어 다항식 $s_\mu$가 교대다항식 $\mathbf{a}_{M_N(\mu)}$로 바뀌고, 교대다항식에는 지수가 순감소하는 단항식이 하나씩만 있습니다. 그래서 지수가 순감소하는 단항식의 계수를 읽으면 그것이 그대로 지표의 값입니다. 다항식 하나를 펼치면 길이가 $N$ 이하인 모든 $\lambda$의 값이 한꺼번에 나옵니다.

부정원의 개수 $N$은 계산하는 사람이 고르는 수입니다. $\lambda$의 행의 개수만큼은 있어야 $\lambda$를 지수로 적을 수 있고, 그보다 많으면 식이 길어질 뿐 답은 같습니다. 행이 두 개인 모양의 값은 부정원 두 개로 충분합니다.

(3)은 궤도 하나를 떼어 더 작은 대칭군의 지표로 넘어가는 식입니다. 작은 쪽의 교대다항식에 멱합 $\mathsf{p}_r$를 하나 더 곱하는 것이므로, 그 곱을 교대다항식으로 다시 펼치는 방법을 알면 지표의 점화식이 됩니다.

## 증명

:::idea
$\mathsf{p}_\sigma$를 슈어 다항식으로 펼친 식의 양변에 차의 곱을 곱하고, 슈어 다항식의 행렬식 공식으로 교대다항식의 합으로 바꾼다. 교대다항식의 합에서는 계수를 하나씩 뽑을 수 있다. (3)은 $\mathsf{p}_\sigma$에서 궤도 하나의 멱합을 떼고 작은 대칭군에 (1)을 쓴 것이다.
:::

:::hint
$N = 2$이면 $\mathbf{a}_{\{0,1\}} = X_1 - X_2$이다. $\mathsf{p}_\sigma = \sum_\lambda \chi^\lambda(\sigma) s_\lambda$에 이것을 곱하면 $X_1^{\,l_1} X_2^{\,l_2}$($l_1 > l_2$)은 어느 항에서 나오는가?
:::

:::proof
$\Lambda$를 $\ell(\mu) \le N$인 $n$의 분할 $\mu$ 전체의 유한집합이라 하자. [[schur-polynomial|슈어 다항식]]의 (4)에 의해 $\mu$마다 $\chi^\mu(\sigma)$는 정수이고, $\ell(\mu) > N$인 항은 $0$이므로
$$
\mathsf{p}_\sigma = \sum_{\mu \in \Lambda} \chi^\mu(\sigma)\, s_\mu
$$
이다.

**(1)** 슈어 다항식의 행렬식 공식의 (3)을 $f = \mathsf{p}_\sigma$, $c_\mu = \chi^\mu(\sigma)$로 쓴 등식이다.

**(2)** $N \ge \ell(\lambda)$이므로 $\lambda \in \Lambda$이고, 같은 (3)에 의해 $c_\lambda = \chi^\lambda(\sigma)$는 $\mathbf{a}_{\{0, \dots, N-1\}} \cdot \mathsf{p}_\sigma$에서 $X_1^{\,l_1} \cdots X_N^{\,l_N}$의 계수이다. 교대다항식의 (4)로 앞의 인수를 차의 곱으로 바꾸면 공식을 얻는다. 왼쪽의 $\chi^\lambda(\sigma)$는 $N$과 관계없이 정해진 수이므로 오른쪽은 $N \ge \ell(\lambda)$인 모든 $N$에서 같다.

**(3)** (i) 멱합과 순열 표현의 지표의 (4)에 의해 $\mathsf{p}_\sigma = \mathsf{p}_\pi\, \mathsf{p}_r$이다. $n - r \ge 1$이므로 $\pi \in S_{n-r}$에 (1)을 쓸 수 있고, 그 등식의 양변에 $\mathsf{p}_r$를 곱하면 첫 등식을 얻는다. 양변에서 $X_1^{\,l_1} \cdots X_N^{\,l_N}$의 계수를 비교하면, 왼쪽은 (2)에 의해 $\chi^\lambda(\sigma)$이고, 오른쪽은 여러 변수의 다항식환의 (2)와 (3)의 (iii)에 의해 $\chi^\nu(\pi) \cdot [\lambda]_N(\mathsf{p}_r\, \mathbf{a}_{M_N(\nu)})$의 합이다.

(ii) 멱합과 순열 표현의 지표의 (4)에 의해 $\mathsf{p}_\sigma = \mathsf{p}_n$이고, 슈어 다항식의 행렬식 공식의 (1)에 의해 $M_N(\emptyset) = \{0, \dots, N - 1\}$이다. 첫 등식이 나오고, (2)에서 둘째 등식이 나온다.

**(4)** [[standard-basis-theorem|표준 폴리타블로이드 기저]]의 (2)에 의해 $\chi^\lambda(e) = f^\lambda$이고, 멱합과 순열 표현의 지표의 (2)에 의해 $\mathsf{p}_e = (X_1 + \cdots + X_N)^n$이다. 따라서 첫 등식은 $\sigma = e$에서의 (2)이다. 둘째 등식은 [[determinantal-count-of-standard-tableaux|표준 타블로의 개수의 곱 공식]]의 (1)을 $m = N$으로 쓴 것이다.
:::

## 예시와 반례

:::example[S₅ 에서 순환형이 (2, 2, 1) 인 치환, 부정원 둘]
$\sigma = (1\ 2)(3\ 4) \in S_5$이고 $N = 2$라 합시다. $(X_1 - X_2)(X_1 + X_2) = X_1^2 - X_2^2$이므로
$$
\begin{aligned}
&(X_1 - X_2)(X_1^2 + X_2^2)^2(X_1 + X_2) \\
&\quad = (X_1^2 - X_2^2)(X_1^2 + X_2^2)^2 \\
&\quad = X_1^6 + X_1^4X_2^2 \\
&\qquad - X_1^2X_2^4 - X_2^6
\end{aligned}
$$
입니다. $\lambda = (5), (4, 1), (3, 2)$의 $(l_1, l_2)$는 차례로 $(6, 0)$, $(5, 1)$, $(4, 2)$이므로 계수를 읽으면 $\chi^{(5)}(\sigma) = 1$, $\chi^{(4,1)}(\sigma) = 0$, $\chi^{(3,2)}(\sigma) = 1$입니다. $\chi^{(4,1)}(\sigma)$는 고정점의 개수 $1$에서 $1$을 뺀 수이기도 합니다. 행이 셋 이상인 모양의 값을 읽으려면 부정원이 더 있어야 합니다.
:::

:::example[항등원, λ = (2, 1)]
$N = 2$이면 $(l_1, l_2) = (3, 1)$이고
$$
\begin{aligned}
&(X_1 - X_2)(X_1 + X_2)^3 \\
&\quad = X_1^4 + 2X_1^3X_2 \\
&\qquad - 2X_1X_2^3 - X_2^4
\end{aligned}
$$
입니다. $X_1^3X_2$의 계수 $2$가 $f^{(2,1)}$입니다. 곱 공식으로는 $3! \cdot \frac{3 - 1}{3! \cdot 1!} = 2$입니다.
:::

:::example[궤도 하나를 떼어 계산하기]
$\sigma = (3\ 4) \in S_4$, $\lambda = (2, 2)$, $N = 2$라 합시다. $r = 2$이고 $\pi$는 $S_2$의 항등원입니다. $2$의 분할 $(2)$와 $(1, 1)$의 번호 집합은 $\{0, 3\}$과 $\{1, 2\}$이고 두 지표의 값은 모두 $1$입니다. $\lambda$의 $(l_1, l_2)$는 $(3, 2)$이므로 $X_1^3X_2^2$의 계수를 봅니다.
$$
\begin{aligned}
\mathsf{p}_2\, \mathbf{a}_{\{0,3\}} &= (X_1^2 + X_2^2)(X_1^3 - X_2^3) \\
\mathsf{p}_2\, \mathbf{a}_{\{1,2\}} &= (X_1^2 + X_2^2) \\
&\quad \cdot (X_1^2X_2 - X_1X_2^2)
\end{aligned}
$$
첫째 식에서는 $1$, 둘째 식에서는 $-1$입니다. 더하면 $\chi^{(2,2)}(\sigma) = 0$입니다.
:::

:::counterexample[지수를 λ 로 두면 다른 수가 나온다]
$\sigma = e \in S_3$, $\lambda = (2, 1)$, $N = 2$라 합시다. 차의 곱을 곱하지 않고 $\mathsf{p}_e = (X_1 + X_2)^3$에서 $X_1^{\lambda_1}X_2^{\lambda_2} = X_1^2X_2$의 계수를 읽으면 $3$입니다. 이것은 순열 표현 $M^{(2,1)}$의 차원이고 $S^{(2,1)}$의 차원 $2$가 아닙니다. 기약 지표를 읽으려면 차의 곱을 곱하고 지수도 $l_i$로 옮겨야 합니다.
:::

:::counterexample[지수의 순서를 바꾸면 부호가 틀린다]
위의 $(X_1 - X_2)(X_1 + X_2)^3$에서 $X_1X_2^3$의 계수는 $-2$입니다. 지수의 집합은 $\{1, 3\}$으로 같지만 차원이 음수일 수는 없습니다. 공식의 단항식에서는 가장 큰 지수 $l_1$이 $X_1$에 붙습니다. 차의 곱을 $\prod_{i<j}(X_i - X_j)$로 정한 것과 짝이 맞는 약속입니다.
:::

## 확인 질문

:::check[N = 1 로 읽을 수 있는 지표는 무엇인가요?]
$\ell(\lambda) \le 1$이므로 $\lambda = (n)$뿐입니다. 차의 곱은 빈 곱 $1$이고 $\mathsf{p}_\sigma = X_1^{\,n}$, $l_1 = n$이므로 계수는 모든 $\sigma$에서 $1$입니다. $S^{(n)}$이 자명한 표현이라는 것과 맞습니다.
:::

:::check[λ = (1, 1) 의 호환에서의 값을 N = 2 와 N = 3 으로 구하면 같은가요?]
$N = 2$이면 $(l_1, l_2) = (2, 1)$이고 $(X_1 - X_2)(X_1^2 + X_2^2)$에서 $X_1^2X_2$의 계수는 $-1$입니다. $N = 3$이면 $(l_1, l_2, l_3) = (3, 2, 0)$입니다. 차의 곱에서 $X_3$이 없는 항은 $(X_1 - X_2)X_1X_2 = X_1^2X_2 - X_1X_2^2$이고, 여기에 $X_1^2 + X_2^2$을 곱하면 $X_1^3X_2^2$의 계수는 $0 - 1 = -1$입니다. 두 값이 같고, 부호 표현의 지표의 값과도 맞습니다.
:::

:::check[σ 를 켤레인 치환으로 바꾸면 공식의 오른쪽은 어떻게 되나요?]
그대로입니다. $\mathsf{p}_\sigma$는 순환형으로 정해지기 때문입니다. 그래서 (3)처럼 특정한 궤도 $\{n - r + 1, \dots, n\}$을 요구하는 식도, 원소가 $r$개인 궤도를 갖는 아무 치환의 값을 구하는 데 쓸 수 있습니다. 순환형이 같은 치환 가운데 그 궤도를 갖는 것으로 바꾸어 계산하면 됩니다.
:::
