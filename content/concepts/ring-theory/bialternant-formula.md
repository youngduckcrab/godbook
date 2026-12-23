---
title: 슈어 다항식의 행렬식 공식
title_en: The Bialternant Formula for Schur Polynomials
aliases: [쌍교대식 공식, 슈어 다항식과 교대다항식, 분할의 번호 집합, 번호 집합, bialternant formula, ratio of alternants]
kind: theorem
field: ring-theory
msc: ["05E05", "13", "15A15"]
level: undergrad
summary: 항이 N개 이하인 수의 분할 λ 에 서로 다른 정수 λ_i + N − i 의 집합 M_N(λ) 를 대응시킨다. 번호 집합 M_N(λ) 의 교대다항식은 {0, …, N − 1} 의 교대다항식에 슈어 다항식 s_λ 를 곱한 것이다. 그래서 대칭다항식을 슈어 다항식으로 펼친 계수를 단항식 하나의 계수로 읽을 수 있다.
requires: [set, function, injective-surjective-bijective, finite-set, mathematical-induction, increasing-listing-of-finite-set, integer-partition, hook-lengths-in-a-row, semistandard-young-tableau, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, integral-domain, polynomial-ring-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, properties-of-polynomial-rings-in-several-variables, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, invertible-matrix-over-a-domain, alternant-polynomials, schur-polynomial]
proof: full
sources:
  - ref: prasad-introduction-to-schur-polynomials
    loc: "3. Alternating Polynomials, Exercise 3.2, Example 3.3, Exercise 3.4 (p. 4); 5. Cauchy's Bialternant Form of a Schur Polynomial, 식 (4), Exercise 5.1, Exercise 5.2 (p. 5); 12절의 Corollary 12.5 (p. 17)"
    checked: original
    note: "출처는 이 등식을 슈어 다항식의 정의로 삼아 a_{λ+δ} 를 a_δ 로 나눈 것이라고 적고(식 (4)), 타블로에 걸친 합과 같다는 것을 Corollary 12.5 에서 얻는다. 이 항목은 타블로 쪽을 정의로 두고 등식을 증명하므로 방향이 반대이다. Exercise 3.2 는 분할에 δ 를 더해 항이 순감소하는 분할을 얻는 대응이 전단사라는 것이고, 항을 원소로 모아 적으면 (1)이다. Exercise 5.1 은 a_{λ+δ} 가 a_δ 로 나누어떨어진다는 것을 보이는 문제이고, (2)는 그 몫을 타블로로 적은 것이다. Exercise 3.4 와 정의 (4)를 함께 쓰면 (3)이 된다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.6. Bialternants, Littlewood-Richardson: Stembridge's concise proof, 첫머리, Definition 2.6.2 (p. 67), Example 2.6.3 뒤의 설명, Proposition 2.6.4 (p. 68), Theorem 2.6.6, Corollary 2.6.7 (p. 69), Example 2.6.8 과 그 뒤의 설명 (p. 70)"
    checked: original
    note: "Corollary 2.6.7 이 (2)를 두 행렬식의 비로 적은 것이다. 출처는 더 일반인 Theorem 2.6.6 을 부호를 뒤집는 대합으로 증명하고 거기에서 끌어낸다. 이 항목은 마지막 부정원에 1 을 넣고 부정원의 개수에 대한 귀납으로 증명한다. 68쪽은 순감소하는 열을 분할에 (n − 1, …, 1, 0) 을 더한 것으로 하나로 쓴다고 적고((1)과 같은 대응), Proposition 2.6.4 의 증명은 두 부정원을 같게 놓으면 교대다항식이 0 이 된다는 것으로 나누어떨어짐을 보인다. 출처는 이 등식을 부정원이 유한 개인 슈어 다항식의 정의로 쓰는 저자가 있다는 것도 적는다. Example 2.6.8 은 부정원이 둘일 때 교대다항식의 비를 타블로의 단항식과 맞추어 보는 예이고, '부정원 둘, λ = (2, 1)'도 다른 분할로 같은 것을 한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.15 The Frobenius character formula, Theorem 4.47 (p. 61); 4.20 Schur polynomials, 슈어 다항식의 정의와 Proposition 4.61 (p. 66)"
    checked: original
    note: "출처의 식은 l_j = λ_j + N − j 를 지수로 갖는 단항식의 계수를 뽑는다. (1)의 수와 같고, (3)은 그 계수를 슈어 다항식으로 펼친 계수로 읽는 것이다. 66쪽은 슈어 다항식을 (2)의 두 행렬식의 몫으로 정의하고, 차의 곱으로 나누어떨어지는 까닭을 부정원을 바꾸면 부호가 바뀌기 때문이라고 적는다. Proposition 4.61 의 증명은 차의 곱을 곱한 다항식의 계수를 견주는 것이고 (3)과 같은 길이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$은 $1$ 이상인 정수이고 $P_N = \mathbb{Z}[X_1, \dots, X_N]$([[polynomial-ring-in-several-variables|여러 변수의 다항식환]])이다. $M$이 $0$ 이상인 정수 $N$개의 집합일 때 $\mathbf{a}_M \in P_N$은 [[alternant-polynomials|교대다항식]]이고, $s_\lambda \in P_N$은 부정원 $N$개의 [[schur-polynomial|슈어 다항식]]이다. 수의 분할, 항 $\lambda_i$, 길이 $\ell(\lambda)$, 크기 $|\lambda|$는 [[integer-partition|수의 분할과 합성열]]의 것이고, $i > \ell(\lambda)$이면 $\lambda_i = 0$이다.

**번호 집합.** $\lambda$가 $\ell(\lambda) \le N$인 수의 분할일 때
$$
M_N(\lambda) = \{\lambda_i + N - i : 1 \le i \le N\}
$$
을 $\lambda$의 길이 $N$인 **번호 집합**이라 한다. [[hook-lengths-in-a-row|한 행의 훅 길이]]의 (3)에서 $m = N$으로 둔 집합 $\{l_1, \dots, l_N\}$과 같은 것이고, $l_i = \lambda_i + N - i$이면 $l_1 > l_2 > \cdots > l_N \ge 0$이다.

다음이 성립한다.

1. (분할과 번호 집합) $\lambda$에 $M_N(\lambda)$를 대응시키는 함수는 $\ell(\lambda) \le N$인 수의 분할 $\lambda$ 전체의 집합에서 $0$ 이상인 정수 $N$개의 집합 전체의 집합으로 가는 전단사이다. $M_N(\lambda)$의 원소의 합은 $|\lambda| + \frac{N(N-1)}{2}$이고, $M_N(\emptyset) = \{0, 1, \dots, N - 1\}$이다.
2. (행렬식 공식) $\ell(\lambda) \le N$이면
   $$
   \mathbf{a}_{M_N(\lambda)} = \mathbf{a}_{\{0, 1, \dots, N-1\}} \cdot s_\lambda
   $$
   이다. $g \in P_N$이고 $\mathbf{a}_{M_N(\lambda)} = \mathbf{a}_{\{0, 1, \dots, N-1\}} \cdot g$이면 $g = s_\lambda$이다.
3. (계수 뽑기) $n \ge 0$이 정수이고, $\Lambda$가 $\ell(\mu) \le N$인 $n$의 분할 $\mu$ 전체의 유한집합이며, $c_\mu$($\mu \in \Lambda$)가 정수이고 $f = \sum_{\mu \in \Lambda} c_\mu s_\mu$라 하자. 그러면
   $$
   \mathbf{a}_{\{0, 1, \dots, N-1\}} \cdot f = \sum_{\mu \in \Lambda} c_\mu\, \mathbf{a}_{M_N(\mu)}
   $$
   이고, 모든 $\lambda \in \Lambda$에서 $c_\lambda$는 이 다항식의 단항식 $X_1^{\,l_1} X_2^{\,l_2} \cdots X_N^{\,l_N}$($l_i = \lambda_i + N - i$)의 계수이다.
:::

:::english
Let $N \ge 1$ be an integer and $P_N = \mathbb{Z}[X_1, \dots, X_N]$. For a set $M$ of $N$ non-negative integers let $\mathbf{a}_M \in P_N$ be the alternant, and let $s_\lambda \in P_N$ be the Schur polynomial in $N$ indeterminates. Partitions of numbers, the parts $\lambda_i$, the length $\ell(\lambda)$ and the size $|\lambda|$ are as in the entry on partitions, and $\lambda_i = 0$ for $i > \ell(\lambda)$.

**The set of numbers of a partition.** For a partition $\lambda$ with $\ell(\lambda) \le N$ the set
$$
M_N(\lambda) = \{\lambda_i + N - i : 1 \le i \le N\}
$$
is called the **set of numbers** of $\lambda$ of length $N$. It is the set $\{l_1, \dots, l_N\}$ of (3) of the entry on hook lengths in a row with $m = N$; if $l_i = \lambda_i + N - i$, then $l_1 > l_2 > \cdots > l_N \ge 0$.

The following hold.

1. (Partitions and sets of numbers) The function sending $\lambda$ to $M_N(\lambda)$ is a bijection from the set of all partitions $\lambda$ with $\ell(\lambda) \le N$ to the set of all sets of $N$ non-negative integers. The sum of the elements of $M_N(\lambda)$ is $|\lambda| + \frac{N(N-1)}{2}$, and $M_N(\emptyset) = \{0, 1, \dots, N - 1\}$.
2. (The bialternant formula) If $\ell(\lambda) \le N$, then
   $$
   \mathbf{a}_{M_N(\lambda)} = \mathbf{a}_{\{0, 1, \dots, N-1\}} \cdot s_\lambda.
   $$
   If $g \in P_N$ and $\mathbf{a}_{M_N(\lambda)} = \mathbf{a}_{\{0, 1, \dots, N-1\}} \cdot g$, then $g = s_\lambda$.
3. (Extracting coefficients) Let $n \ge 0$ be an integer, let $\Lambda$ be the finite set of all partitions $\mu$ of $n$ with $\ell(\mu) \le N$, let $c_\mu$ ($\mu \in \Lambda$) be integers, and let $f = \sum_{\mu \in \Lambda} c_\mu s_\mu$. Then
   $$
   \mathbf{a}_{\{0, 1, \dots, N-1\}} \cdot f = \sum_{\mu \in \Lambda} c_\mu\, \mathbf{a}_{M_N(\mu)},
   $$
   and for all $\lambda \in \Lambda$ the integer $c_\lambda$ is the coefficient in this polynomial of the monomial $X_1^{\,l_1} X_2^{\,l_2} \cdots X_N^{\,l_N}$, where $l_i = \lambda_i + N - i$.
:::

## 직관

슈어 다항식을 타블로로 구하려면 타블로를 모두 늘어놓아야 합니다. 이 공식은 같은 다항식을 행렬식 둘로 구하게 해 줍니다. 교대다항식 $\mathbf{a}_{M_N(\lambda)}$는 부정원의 거듭제곱을 늘어놓은 행렬식이고, 이것을 부정원의 차를 모두 곱한 $\mathbf{a}_{\{0, \dots, N-1\}}$로 묶어 내면 $s_\lambda$가 남습니다.

항 $\lambda_i$에 $N - i$를 더하는 까닭은 행렬식의 지수가 서로 달라야 하기 때문입니다. 지수가 같은 두 행이 있으면 행렬식은 $0$입니다. 분할에는 같은 항이 있을 수 있으므로 뒤에서부터 $0, 1, 2, \dots$를 더해 항을 벌려 놓습니다.

(3)이 이 공식의 쓸모입니다. 대칭다항식 $f$를 슈어 다항식으로 펼치려면 원래는 극대인 분할부터 차례로 빼 나가야 합니다. 차의 곱을 한 번 곱해 두면 그럴 필요가 없습니다. 슈어 다항식은 단항식이 많아 서로 겹치지만, 교대다항식에는 지수가 순감소하는 단항식이 하나씩만 있어서 계수가 섞이지 않습니다. $c_\lambda$는 단항식 하나의 계수로 바로 읽힙니다.

증명은 마지막 부정원에 $1$을 넣는 것에서 시작합니다. 그러면 행렬식에서는 이웃한 행의 차 $X^{m_{i+1}} - X^{m_i}$이 $X - 1$과 등비수열의 합으로 갈라지고, 타블로에서는 가장 큰 글자의 가로 띠가 떨어집니다. 등비수열의 지수가 움직이는 범위 $m_i \le p_i < m_{i+1}$이 바로 가로 띠의 조건 $\lambda_{k+1} \le \nu_k \le \lambda_k$입니다.

## 증명

:::idea
부정원의 개수 $N$에 대한 귀납이다. $X_N$에 $1$을 넣으면 왼쪽의 행렬식은 한 차수 작은 교대다항식들의 합에 $\prod (X_j - 1)$을 곱한 것이 되고, 오른쪽의 $s_\lambda$는 슈어 다항식의 (6)에 의해 부정원이 $N - 1$개인 슈어 다항식들의 합이 된다. 두 합은 같은 분할 $\nu$에 걸친 것이다. 두 쪽이 같은 차수의 동차다항식이므로 $1$을 넣은 것이 같으면 처음의 둘도 같다.
:::

:::hint
$N = 2$에서 $X_1^{\,l_1}X_2^{\,l_2} - X_1^{\,l_2}X_2^{\,l_1}$에 $X_2 = 1$을 넣어라. $X_1^{\,l_1} - X_1^{\,l_2}$을 $X_1 - 1$로 묶으면 무엇이 남는가?
:::

:::proof
**(1)** 한 행의 훅 길이의 (3)에 의해 $M_N(\lambda)$는 $0$ 이상인 정수 $N$개의 집합이고 원소의 합은 $|\lambda| + \frac{N(N-1)}{2}$이며, 원소를 큰 것부터 적은 것이 $l_1, \dots, l_N$이다. 따라서 $M_N(\lambda)$는 $l_i$들을 정하고, $\lambda_i = l_i - (N - i)$이므로 $\lambda$를 정한다. 곧 함수는 단사이다. 전사임을 보이자. $M$이 $0$ 이상인 정수 $N$개의 집합이고 그 원소를 큰 것부터 적은 것이 $l_1 > \cdots > l_N \ge 0$이라 하자. $1 \le i \le N$에서 $\lambda_i = l_i - (N - i)$로 둔다. $\lambda_N = l_N \ge 0$이고, $1 \le i < N$이면 $l_i \ge l_{i+1} + 1$이므로 $\lambda_i \ge \lambda_{i+1}$이다. $i > N$에서 $\lambda_i = 0$으로 두면 수의 분할과 합성열의 (2)에 의해 이 $\lambda_i$들을 항으로 갖는 수의 분할 $\lambda$가 있고, $\ell(\lambda) \le N$이며 $M_N(\lambda) = M$이다. $\lambda = \emptyset$이면 $l_i = N - i$이므로 $M_N(\emptyset) = \{0, \dots, N - 1\}$이다.

**(2)** 자연수 $N$에 대한 다음 명제를 귀납으로 보인다. "$\ell(\lambda) \le N$인 모든 수의 분할 $\lambda$에서 $\mathbf{a}_{M_N(\lambda)} = \mathbf{a}_{\{0, \dots, N-1\}}\, s_\lambda$이다."

*$N = 1$일 때.* $\lambda_1 = |\lambda|$이고 $M_1(\lambda) = \{\lambda_1\}$이므로 왼쪽은 $X_1^{\,\lambda_1}$이다. $\mathbf{a}_{\{0\}} = 1$이고, 길이 $1$인 $|\lambda|$의 합성열은 $(\lambda_1)$ 하나이며 그 계수는 슈어 다항식의 (1)에 의해 $1$이므로 $s_\lambda = X_1^{\,\lambda_1}$이다. $\lambda = \emptyset$이면 두 쪽은 $1$이다.

*귀납 단계.* $N \ge 2$이고 $N - 1$에서 명제가 참이라 하자. $\psi : P_N \to P_{N-1}$을 $\psi(f) = f(X_1, \dots, X_{N-1}, 1)$인 환 준동형이라 하자([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (i)). $\ell(\lambda) \le N$이라 하고 $M = M_N(\lambda)$의 원소를 $m_1 < \cdots < m_N$으로 쓴다. $m_i = l_{N+1-i} = \lambda_{N+1-i} + i - 1$이다. $\mathcal{H}$를 $\ell(\nu) \le N - 1$이고 $1 \le k \le N - 1$인 모든 $k$에서 $\lambda_{k+1} \le \nu_k \le \lambda_k$인 수의 분할 $\nu$ 전체의 유한집합이라 하자. 먼저
$$
\begin{aligned}
&\psi(\mathbf{a}_M) \\
&\quad = \prod_{j=1}^{N-1} (X_j - 1) \cdot \sum_{\nu \in \mathcal{H}} \mathbf{a}_{M_{N-1}(\nu)}
\end{aligned}
$$
임을 보인다.

$\psi(\mathbf{a}_M)$은 $A_M$의 성분마다 $\psi$를 적용한 행렬 $A$의 행렬식이다([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)). $A$의 첫째 열의 성분은 모두 $1$이고, $1 \le c \le N - 1$이면 $(i, c + 1)$ 성분은 $X_{N-c}^{\,m_i}$이다. $i = N, N - 1, \dots, 2$의 차례로 $i$번째 행에서 $i - 1$번째 행을 뺀다. $i$번째 행을 바꿀 때 $i - 1$번째 행은 아직 처음 그대로이다. [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (2)의 (ii)에 의해 행렬식은 바뀌지 않는다. 얻은 행렬의 첫째 열은 $e_1$이므로, 같은 항목의 (5)의 (i)에 의해 $\psi(\mathbf{a}_M)$은 첫째 행과 첫째 열을 지운 $(N - 1) \times (N - 1)$ 행렬 $C$의 행렬식이다. $1 \le i, c \le N - 1$에서 $C$의 $(i, c)$ 성분은
$$
\begin{aligned}
&X_{N-c}^{\,m_{i+1}} - X_{N-c}^{\,m_i} \\
&\quad = \Bigl( \sum_{p=m_i}^{m_{i+1}-1} X_{N-c}^{\,p} \Bigr) (X_{N-c} - 1)
\end{aligned}
$$
이다. $(i, c)$ 성분이 앞의 괄호인 행렬을 $B$라 하면 $C$는 $B$의 $c$번째 열마다 $X_{N-c} - 1$을 곱한 것, 곧 $C = B \operatorname{diag}(X_{N-1} - 1, \dots, X_1 - 1)$이다. $P_{N-1}$은 정역이므로([[integral-domain|영인자와 정역]]의 (2)와 [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)) [[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 (4)와 가환환 위의 행렬식 함수의 (5)의 (ii)에 의해 $\det C = \det B \cdot \prod_{j=1}^{N-1} (X_j - 1)$이다.

$\det B$를 행마다 펼친다. $B$의 $i$번째 행은 $m_i \le p < m_{i+1}$인 정수 $p$에 걸친 행 $(X_{N-1}^{\,p}, \dots, X_1^{\,p})$의 합이다. 첫째 행부터 $N - 1$번째 행까지 차례로 가환환 위의 행렬식 함수의 (1)의 (iii)을 쓰면(펼친 행의 개수에 대한 귀납)
$$
\det B = \sum_{(p_1, \dots, p_{N-1})} \det \bigl( X_{N-c}^{\,p_i} \bigr)_{i, c}
$$
이고, 합은 모든 $i$에서 $m_i \le p_i < m_{i+1}$인 정수의 열 전체에 걸친 것이다. 이런 열에서는 $p_i < m_{i+1} \le p_{i+1}$이므로 $p_1 < \cdots < p_{N-1}$이고, 합의 항은 교대다항식 $\mathbf{a}_{\{p_1, \dots, p_{N-1}\}} \in P_{N-1}$이다.

이 열들은 $\mathcal{H}$의 원소와 짝지어진다. $\nu$가 $\ell(\nu) \le N - 1$인 수의 분할이면 $M_{N-1}(\nu)$의 원소를 작은 것부터 적은 것은 $p_i = \nu_{N-i} + i - 1$($1 \le i \le N - 1$)이다. $k = N - i$로 두면 $m_i = \lambda_{k+1} + i - 1$이고 $m_{i+1} = \lambda_k + i$이므로, $m_i \le p_i < m_{i+1}$인 것은 정확히 $\lambda_{k+1} \le \nu_k \le \lambda_k$일 때이다. (1)을 $N - 1$에 쓰면 $\nu$에 이 열을 대응시키는 함수는 $\mathcal{H}$에서 위의 열 전체의 집합으로 가는 전단사이다. 따라서 $\det B = \sum_{\nu \in \mathcal{H}} \mathbf{a}_{M_{N-1}(\nu)}$이고, $\psi(\mathbf{a}_M)$에 관한 등식이 성립한다.

이제 $Q = \prod_{j=1}^{N-1} (X_j - 1) \cdot \mathbf{a}_{\{0, \dots, N-2\}} \in P_{N-1}$로 둔다. 귀납 가정에 의해 $\nu \in \mathcal{H}$이면 $\mathbf{a}_{M_{N-1}(\nu)} = \mathbf{a}_{\{0, \dots, N-2\}}\, s_\nu(X_1, \dots, X_{N-1})$이고, 슈어 다항식의 (6)에 의해 $\sum_{\nu \in \mathcal{H}} s_\nu(X_1, \dots, X_{N-1}) = \psi(s_\lambda)$이므로
$$
\psi(\mathbf{a}_{M_N(\lambda)}) = Q\, \psi(s_\lambda)
$$
이다. 이 등식은 $\ell(\lambda) \le N$인 모든 $\lambda$에서 성립한다. $\lambda = \emptyset$이면 $M_N(\emptyset) = \{0, \dots, N-1\}$이고 $s_\emptyset = 1$이므로 $\psi(\mathbf{a}_{\{0, \dots, N-1\}}) = Q$이다. $\psi$가 환 준동형이므로
$$
\psi(\mathbf{a}_{M_N(\lambda)}) = \psi(\mathbf{a}_{\{0, \dots, N-1\}}\, s_\lambda)
$$
이다. (1)과 교대다항식의 (1), 슈어 다항식의 (1)과 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (2)에 의해 $\mathbf{a}_{M_N(\lambda)}$와 $\mathbf{a}_{\{0, \dots, N-1\}}\, s_\lambda$는 모두 $|\lambda| + \frac{N(N-1)}{2}$차 동차다항식이다. 그 차도 같은 차수의 동차다항식이고 $\psi$에 의해 $0$으로 가므로, 같은 항목의 (5)의 (ii)에 의해 차는 $0$이다. 귀납이 끝났다.

*하나뿐이라는 것.* $\mathbf{a}_{\{0, \dots, N-1\}}\, g = \mathbf{a}_{\{0, \dots, N-1\}}\, s_\lambda$이면, $P_N$이 정역이고 $\mathbf{a}_{\{0, \dots, N-1\}} \ne 0$이므로(교대다항식의 (2)의 (ii)) 영인자와 정역의 (1)에 의해 $g = s_\lambda$이다.

**(3)** 등식은 (2)와 분배법칙이다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (6)의 (i)). $\lambda \in \Lambda$라 하자. (1)에 의해 $\mu \in \Lambda$, $\mu \ne \lambda$이면 $M_N(\mu) \ne M_N(\lambda)$이다. $M_N(\lambda)$의 원소를 작은 것부터 적은 것이 $m'_1 < \cdots < m'_N$이면 $m'_{N+1-i} = l_i$이므로, 교대다항식의 (2)의 (ii)에 의해 $X_1^{\,l_1} \cdots X_N^{\,l_N}$의 계수는 $\mathbf{a}_{M_N(\lambda)}$에서 $1$이고 $\mu \ne \lambda$인 $\mathbf{a}_{M_N(\mu)}$에서 $0$이다. 따라서 이 단항식의 계수는 $c_\lambda$이다.
:::

## 예시와 반례

:::example[부정원 둘, λ = (2, 1)]
$l_1 = 2 + 1 = 3$, $l_2 = 1 + 0 = 1$이므로 $M_2(\lambda) = \{1, 3\}$입니다.
$$
\begin{aligned}
\mathbf{a}_{\{1, 3\}} &= X_1^3X_2 - X_1X_2^3 \\
&= (X_1 - X_2)(X_1^2X_2 + X_1X_2^2)
\end{aligned}
$$
둘째 인수가 $s_{(2,1)}(X_1, X_2)$입니다. 준표준 타블로 두 개에서 나온 단항식 두 개와 같습니다.
:::

:::example[부정원 셋, λ = (1, 1), 수를 넣어 확인하기]
$M_3(\lambda) = \{0, 2, 3\}$이고 $s_{(1,1)} = X_1X_2 + X_1X_3 + X_2X_3$입니다. $(X_1, X_2, X_3) = (3, 2, 1)$을 넣으면 왼쪽은
$$
\det \begin{pmatrix} 1 & 1 & 1 \\ 1 & 4 & 9 \\ 1 & 8 & 27 \end{pmatrix} = 22
$$
입니다. 행렬의 행은 지수 $0, 2, 3$이고 열은 $X_3, X_2, X_1$의 차례입니다. 오른쪽은 차의 곱 $(3 - 2)(3 - 1)(2 - 1) = 2$와 $6 + 3 + 2 = 11$의 곱이므로 같습니다.
:::

:::example[계수 뽑기로 펼치기]
$N = 2$이고 $f = X_1^4 + X_2^4$이라 합시다. $f$는 $4$차 동차 대칭다항식이므로 슈어 다항식으로 펼칠 수 있습니다. 차의 곱을 곱하면
$$
\begin{aligned}
&(X_1 - X_2)(X_1^4 + X_2^4) \\
&\quad = X_1^5 - X_1^4X_2 \\
&\qquad + X_1X_2^4 - X_2^5
\end{aligned}
$$
입니다. $\lambda = (4), (3, 1), (2, 2)$의 $(l_1, l_2)$는 차례로 $(5, 0)$, $(4, 1)$, $(3, 2)$이므로, $X_1^5$, $X_1^4X_2$, $X_1^3X_2^2$의 계수 $1$, $-1$, $0$을 읽으면 $f = s_{(4)} - s_{(3,1)}$입니다. 타블로를 하나도 늘어놓지 않았습니다.
:::

:::counterexample[같은 수를 넣은 뒤에는 나눌 수 없다]
$N = 2$, $\lambda = (2, 1)$에서 $X_1 = X_2 = 1$을 넣으면 두 교대다항식의 값은 모두 $0$입니다. 등식 $0 = 0 \cdot 2$는 맞지만, 값만 보고 나누어서 $s_{(2,1)}(1, 1) = 2$를 얻을 수는 없습니다. (2)는 다항식의 등식이고, $s_\lambda$를 정하는 것도 다항식으로서의 등식입니다.
:::

:::counterexample[번호 집합은 N 에 따라 달라진다]
$\lambda = (2, 1)$이면 $M_2(\lambda) = \{1, 3\}$이고 $M_3(\lambda) = \{0, 2, 4\}$입니다. $M_2(\lambda)$에 $0$을 더한 $\{0, 1, 3\}$은 $M_3(\lambda)$가 아니라 $M_3((1))$입니다. $N$을 하나 늘리면 모든 원소가 $1$씩 커진 뒤에 $0$이 들어갑니다.
:::

## 확인 질문

:::check[ℓ(λ) = N 이면 번호 집합에 0 이 있나요?]
없습니다. 가장 작은 원소는 $l_N = \lambda_N \ge 1$입니다. 그래서 $\mathbf{a}_{M_N(\lambda)}$의 단항식은 모두 $X_1X_2 \cdots X_N$으로 나누어떨어지고, $s_\lambda$도 그렇습니다. 예를 들어 $s_{(2,1)}(X_1, X_2) = X_1X_2(X_1 + X_2)$입니다.
:::

:::check[증명에서 ν 의 크기가 여럿인데 어떻게 차수가 맞나요?]
$X_N$에 $1$을 넣은 다항식은 더는 동차다항식이 아닙니다. $N = 2$, $\lambda = (2, 1)$이면 $\psi(s_\lambda) = X_1^2 + X_1$이고, 두 항이 $\nu = (2)$와 $\nu = (1)$에서 나옵니다. 차수를 비교하는 것은 $1$을 넣기 전의 두 다항식입니다. 이 둘은 같은 차수의 동차다항식이므로, $1$을 넣은 결과가 같으면 처음부터 같습니다.
:::

:::check[λ = (n) 이고 N = 2 이면 공식은 무엇인가요?]
$M_2(\lambda) = \{0, n + 1\}$이므로
$$
\begin{aligned}
&X_1^{n+1} - X_2^{n+1} \\
&\quad = (X_1 - X_2)\sum_{k=0}^{n} X_1^{k} X_2^{n-k}
\end{aligned}
$$
입니다. $n + 1$제곱의 차를 인수분해하는 익숙한 식입니다. 오른쪽의 합은 $n$차 단항식을 모두 더한 $s_{(n)}(X_1, X_2)$입니다.
:::
