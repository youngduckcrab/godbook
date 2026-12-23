---
title: 슈어 다항식
title_en: Schur Polynomials
aliases: [준표준 타블로의 생성다항식, 대칭다항식의 정수 기저, 슈어 다항식의 대칭성, Schur polynomial, Schur polynomials as a basis of symmetric polynomials]
kind: definition
field: combinatorics
msc: ["05E05", "05E10", "20C30"]
level: undergrad
summary: 모양이 λ 이고 글자가 1, …, N 인 준표준 타블로마다 칸의 글자를 번호로 갖는 부정원을 곱해 더한 다항식이 슈어 다항식 s_λ 이다. s_λ 는 대칭다항식이고, 항이 N개 이하인 n 의 분할에 걸친 s_λ 들은 n차 동차 대칭다항식의 정수 계수 기저이다. 치환의 궤도마다 멱합을 곱한 다항식 𝗉_σ 를 이 기저로 펼친 계수가 대칭군의 기약 지표의 값이다.
requires: [finite-set, number-of-elements-is-unique, mathematical-induction, increasing-listing-of-finite-set, number-of-subsets-of-given-size, number-of-functions, integer-partition, young-diagram, dominance-order, semistandard-young-tableau, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, elementary-symmetric-polynomials, young-permutation-representation, specht-representation, youngs-rule, integrality-of-specht-matrices, power-sums-and-permutation-characters, complex-field]
proof: full
sources:
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.2. Other Bases, 식 (2.2.4) (p. 44), Example 2.2.2, Example 2.2.3, Proposition 2.2.4 (p. 45)와 그 증명 (pp. 45–46), Proposition 2.2.10 (p. 47)과 그 증명의 식 (2.2.8), (2.2.9) (p. 47); Exercise 2.2.13 의 (a), (c)–(e) (pp. 49–50); 2.3. Comultiplications, Proposition 2.3.6 의 (iv) (p. 52); Exercise 2.7.5 의 (a) (p. 74)"
    checked: original
    note: "(2.2.4)는 부정원이 무한히 많은 슈어 함수를 준표준 타블로에 걸친 단항식의 합으로 정한다. 출처는 준표준 타블로를 'column-strict tableaux' 라 부른다. 이 항목은 글자를 1, …, N 으로 제한해 다항식으로 만든 것이다. Example 2.2.2 의 s_(n) = h_n, s_(1^n) = e_n 이 (5)이고, Example 2.2.3 은 s_(2,1) 의 단항식을 타블로와 함께 적는다. Proposition 2.2.4 는 이웃한 두 글자의 개수를 맞바꾸는 벤더와 크누스의 대합으로 대칭성을 보인다. 이 항목은 코스트카 수가 합성열의 항의 순서와 무관하다는 영의 규칙의 따름을 쓴다. Proposition 2.2.10 은 아무 가환환 위에서 슈어 함수들이 기저라는 것이고, 코스트카 수가 지배 순서에 대해 삼각꼴이라는 (2.2.9)를 쓰는 것이 (3)의 증명과 같다. 각주 80은 대칭함수가 분할을 지수로 갖는 계수로 정해진다고 적으며 (3)의 (i)과 같은 말이다. Proposition 2.3.6 의 (iv)는 부정원을 두 무리로 나누면 슈어 함수가 작은 모양의 슈어 함수와 나머지 모양의 슈어 함수의 곱의 합이 된다는 것이고, 둘째 무리를 부정원 하나로 하고 1 을 넣으면 (6)이 된다. Exercise 2.7.5 의 (a)는 (6)에 나오는 부등식이 가로 띠의 조건임을 보이는 문제이다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "5. Cauchy's Bialternant Form of a Schur Polynomial, 식 (4)와 그 뒤의 문장, Theorem 5.3, Exercise 5.4 (p. 5); 6. Pieri’s rule, Corollary 6.4 (p. 8); 7. Schur to Complete and Elementary via Tableaux, Definition 7.3 (p. 9), Exercise 7.4, Definition 7.6, Exercise 7.7 (p. 10); 8. Triangularity of Kostka Numbers, Theorem 8.3 (p. 11); 12절의 Corollary 12.5 (p. 17)"
    checked: original
    note: "출처는 슈어 다항식을 두 행렬식의 몫으로 정의하고(식 (4)), 항의 개수가 부정원의 개수보다 많은 분할에서는 0 으로 둔다. 이 항목의 정의는 출처에서 정리인 Corollary 12.5 이고, 출처는 거기에 'Kostka's definition of Schur polynomials' 라는 이름을 붙인다. Theorem 5.3 은 항이 n개 이하인 분할의 슈어 다항식들이 동차 대칭다항식 공간의 기저라는 것으로 (3)과 같은 내용이고, 교대다항식과의 대응에서 얻는다. Exercise 5.4 는 마지막 부정원에 0 을 넣는 문제이다. (6)은 1 을 넣는 것이어서 가로 띠를 뗀 모양이 모두 나온다. 글자 하나씩의 가로 띠로 타블로를 쌓는 것은 Exercise 7.4 에 있다. Corollary 6.4 가 (5)이고, Exercise 7.7 과 Theorem 8.3 은 (3)의 증명이 쓰는 코스트카 수의 두 성질이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.14 Induced representations for Sn, Proposition 4.44, Theorem 4.46 (p. 60); 4.15 The Frobenius character formula, Theorem 4.47 (p. 61); 4.20 Schur polynomials, Proposition 4.61, Proposition 4.62 (p. 66)"
    checked: original
    note: "Proposition 4.44 는 영 부분군의 자명한 표현을 유도한 표현을 기약 표현으로 나누는 것이고, Theorem 4.46 은 그 지표를 멱합의 곱의 계수로 적는다. 둘을 합하면 멱합의 곱의 단항식의 계수가 기약 지표의 값에 코스트카 수를 곱해 더한 것이 되고, 이것을 타블로에 걸친 합으로 묶은 것이 (4)이다. 출처에서는 Proposition 4.61 이 (4)이다. 출처는 슈어 다항식을 두 행렬식의 몫으로 정의하고, 프로베니우스 지표 공식인 Theorem 4.47 에서 이 명제를 얻는다. 이 항목은 영의 규칙에서 바로 얻는다. Proposition 4.62 는 모든 부정원에 1 을 넣은 값을 곱으로 적으며, 확인 질문 's_λ 의 계수를 모두 더하면 무엇을 센 것인가요?'의 수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$은 $1$ 이상인 정수이고 $P_N = \mathbb{Z}[X_1, \dots, X_N]$이다. 계수 $\operatorname{coef}_\alpha$, 단항식 $X^\alpha$는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]], 지수 벡터와 $|\alpha|$는 [[exponent-vectors|지수 벡터]], 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]], 대칭다항식과 기본대칭다항식 $\mathfrak{e}_n$은 [[elementary-symmetric-polynomials|기본대칭다항식]]의 것이다. 수의 분할, 항, 길이 $\ell(\lambda)$, 크기 $|\lambda|$, 합성열은 [[integer-partition|수의 분할과 합성열]], 영 그림 $[\lambda]$는 [[young-diagram|영 그림과 켤레 분할]], $\trianglerighteq$는 [[dominance-order|지배 순서]], 준표준 타블로와 그 내용, 코스트카 수 $K_{\lambda, \alpha}$, 가로 띠는 [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 것이다. 유한집합 위의 합과 곱은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]과 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이다. $n$은 $0$ 이상인 정수이다. 길이 $N$인 $n$의 합성열 전체의 유한집합을 $\mathcal{C}_n$으로 쓴다. 이것은 $|\alpha| = n$인 길이 $N$인 지수 벡터 $\alpha$ 전체의 집합이다. $\ell(\lambda) \le N$이면 $(\lambda_1, \dots, \lambda_N)$은 $\lambda$의 뒤에 $0$을 붙인 $\mathcal{C}_{|\lambda|}$의 원소이다.

**슈어 다항식.** $\lambda$가 $n$의 분할일 때
$$
\begin{aligned}
s_\lambda &= s_\lambda(X_1, \dots, X_N) \\
&= \sum_{\alpha \in \mathcal{C}_n} K_{\lambda, \alpha}\, X^\alpha \in P_N
\end{aligned}
$$
을 $\lambda$의 부정원 $N$개의 **슈어 다항식**(Schur polynomial)이라 한다. $s$의 아래첨자는 늘 수의 분할이다. 짧은 꼴 $s_\lambda$에는 $N$이 나타나지 않으므로 어느 다항식환의 것인지 밝혀 쓴다.

다음이 성립한다. 아래에서 $\lambda$는 $n$의 분할이다.

1. (타블로에 걸친 합) 모양이 $\lambda$이고 글자가 모두 $\{1, \dots, N\}$에 속하는 준표준 타블로 전체의 집합을 $\mathcal{T}_N(\lambda)$라 하면, 이것은 유한집합이고
   $$
   s_\lambda = \sum_{T \in \mathcal{T}_N(\lambda)}\ \prod_{c \in [\lambda]} X_{T(c)}
   $$
   이다. $s_\lambda$는 $n$차 동차다항식이다. $\ell(\lambda) > N$이면 $s_\lambda = 0$이고, $\ell(\lambda) \le N$이면 $s_\lambda \ne 0$이며 $\alpha = (\lambda_1, \dots, \lambda_N)$에서의 계수는 $1$이다. 특히 $s_\emptyset = 1$이다.
2. (대칭) $s_\lambda$는 대칭다항식이다.
3. (정수 계수 기저) $\Lambda$를 $\ell(\lambda) \le N$인 $n$의 분할 $\lambda$ 전체의 유한집합이라 하고, $f \in P_N$이 $n$차 동차다항식이면서 대칭다항식이라 하자.
   - (i) 모든 $\mu \in \Lambda$에서 $f$의 $(\mu_1, \dots, \mu_N)$에서의 계수가 $0$이면 $f = 0$이다.
   - (ii) $f = \sum_{\lambda \in \Lambda} c_\lambda s_\lambda$인 정수 $c_\lambda$($\lambda \in \Lambda$)가 정확히 한 벌 있다.
4. (치환의 다항식의 전개) $n \ge 1$이고 $\sigma \in S_n$이라 하자. $\chi^\lambda$는 [[specht-representation|슈페히트 표현]] $S^\lambda$의 지표이고 $\mathsf{p}_\sigma \in P_N$은 [[power-sums-and-permutation-characters|멱합과 순열 표현의 지표]]의 것이다. $n$의 모든 분할 $\lambda$에서 $\chi^\lambda(\sigma)$는 정수이고
   $$
   \mathsf{p}_\sigma = \sum_{\lambda \vdash n} \chi^\lambda(\sigma)\, s_\lambda
   $$
   이다. 합은 $n$의 분할 전체에 걸친 것이고, $\ell(\lambda) > N$인 항은 $0$이다.
5. (한 행과 한 열) $n \ge 1$이면 $s_{(n)} = \sum_{\alpha \in \mathcal{C}_n} X^\alpha$이다. 곧 $n$차 단항식을 모두 한 번씩 더한 것이다. $s_{(1^n)} = \mathfrak{e}_n$이고, $n > N$이면 두 쪽은 $0$이다.
6. (마지막 부정원에 $1$ 넣기) $N \ge 2$라 하자. 모든 자연수 $i$에서 $\lambda_{i+1} \le \nu_i \le \lambda_i$인 수의 분할 $\nu$ 전체의 집합을 $\mathcal{H}(\lambda)$라 하자. 곧 $[\nu] \subseteq [\lambda]$이고 $[\lambda] - [\nu]$가 가로 띠인 $\nu$ 전체이고, $\nu$의 크기는 정해져 있지 않다. $\mathcal{H}(\lambda)$는 유한집합이고
   $$
   \begin{aligned}
   &s_\lambda(X_1, \dots, X_{N-1}, 1) \\
   &\quad = \sum_{\nu \in \mathcal{H}(\lambda)} s_\nu(X_1, \dots, X_{N-1})
   \end{aligned}
   $$
   이다. $\ell(\nu) \ge N$인 항은 $0$이다. $\ell(\lambda) \le N$이면, 이 합은 $\ell(\nu) \le N - 1$이고 $1 \le i \le N - 1$인 모든 $i$에서 $\lambda_{i+1} \le \nu_i \le \lambda_i$인 수의 분할 $\nu$ 전체에 걸친 합과 같다.

기호 $\mathcal{C}_n$, $\mathcal{T}_N(\lambda)$, $\Lambda$, $\mathcal{H}(\lambda)$는 이 항목을 인용할 때만 쓴다. 정수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.
:::

:::english
Let $N \ge 1$ be an integer and $P_N = \mathbb{Z}[X_1, \dots, X_N]$. Coefficients $\operatorname{coef}_\alpha$ and monomials $X^\alpha$, exponent vectors and $|\alpha|$, homogeneous polynomials, symmetric polynomials and the elementary symmetric polynomial $\mathfrak{e}_n$ are as in their entries. Partitions, their parts, length $\ell(\lambda)$ and size $|\lambda|$, weak compositions, the Young diagram $[\lambda]$, the dominance order $\trianglerighteq$, semistandard tableaux and their content, the Kostka number $K_{\lambda, \alpha}$ and horizontal strips are as in their entries, and so are sums and products over finite sets. Let $n \ge 0$ be an integer. We write $\mathcal{C}_n$ for the finite set of all weak compositions of $n$ of length $N$, that is, of all exponent vectors $\alpha$ of length $N$ with $|\alpha| = n$. If $\ell(\lambda) \le N$, then $(\lambda_1, \dots, \lambda_N)$ is the element of $\mathcal{C}_{|\lambda|}$ obtained by appending zeros to $\lambda$.

**Schur polynomials.** For a partition $\lambda$ of $n$ the polynomial
$$
\begin{aligned}
s_\lambda &= s_\lambda(X_1, \dots, X_N) \\
&= \sum_{\alpha \in \mathcal{C}_n} K_{\lambda, \alpha}\, X^\alpha \in P_N
\end{aligned}
$$
is called the **Schur polynomial** of $\lambda$ in $N$ indeterminates. The subscript of $s$ is always a partition of a number. The number $N$ does not appear in the short form $s_\lambda$, so we say which polynomial ring is meant.

The following hold, where $\lambda$ is a partition of $n$.

1. (A sum over tableaux) The set $\mathcal{T}_N(\lambda)$ of all semistandard tableaux of shape $\lambda$ with all entries in $\{1, \dots, N\}$ is finite, and
   $$
   s_\lambda = \sum_{T \in \mathcal{T}_N(\lambda)}\ \prod_{c \in [\lambda]} X_{T(c)}.
   $$
   The polynomial $s_\lambda$ is homogeneous of degree $n$. If $\ell(\lambda) > N$, then $s_\lambda = 0$; if $\ell(\lambda) \le N$, then $s_\lambda \ne 0$ and the coefficient at $\alpha = (\lambda_1, \dots, \lambda_N)$ is $1$. In particular $s_\emptyset = 1$.
2. (Symmetry) $s_\lambda$ is a symmetric polynomial.
3. (An integral basis) Let $\Lambda$ be the finite set of all partitions $\lambda$ of $n$ with $\ell(\lambda) \le N$, and let $f \in P_N$ be both a homogeneous polynomial of degree $n$ and a symmetric polynomial.
   - (i) If the coefficient of $f$ at $(\mu_1, \dots, \mu_N)$ is $0$ for all $\mu \in \Lambda$, then $f = 0$.
   - (ii) There is exactly one family of integers $c_\lambda$ ($\lambda \in \Lambda$) with $f = \sum_{\lambda \in \Lambda} c_\lambda s_\lambda$.
4. (Expansion of the polynomial of a permutation) Let $n \ge 1$ and $\sigma \in S_n$. Let $\chi^\lambda$ be the character of the Specht representation $S^\lambda$, and let $\mathsf{p}_\sigma \in P_N$ be as in the entry on power sums and characters of permutation representations. Then $\chi^\lambda(\sigma)$ is an integer for all partitions $\lambda$ of $n$, and
   $$
   \mathsf{p}_\sigma = \sum_{\lambda \vdash n} \chi^\lambda(\sigma)\, s_\lambda.
   $$
   The sum is over all partitions of $n$, and the terms with $\ell(\lambda) > N$ are $0$.
5. (One row and one column) If $n \ge 1$, then $s_{(n)} = \sum_{\alpha \in \mathcal{C}_n} X^\alpha$, the sum of all monomials of degree $n$, each taken once. We have $s_{(1^n)} = \mathfrak{e}_n$, and both sides are $0$ if $n > N$.
6. (Putting $1$ for the last indeterminate) Let $N \ge 2$. Let $\mathcal{H}(\lambda)$ be the set of all partitions $\nu$ with $\lambda_{i+1} \le \nu_i \le \lambda_i$ for all natural numbers $i$, that is, of all $\nu$ such that $[\nu] \subseteq [\lambda]$ and $[\lambda] - [\nu]$ is a horizontal strip; the size of $\nu$ is not prescribed. The set $\mathcal{H}(\lambda)$ is finite, and
   $$
   \begin{aligned}
   &s_\lambda(X_1, \dots, X_{N-1}, 1) \\
   &\quad = \sum_{\nu \in \mathcal{H}(\lambda)} s_\nu(X_1, \dots, X_{N-1}).
   \end{aligned}
   $$
   The terms with $\ell(\nu) \ge N$ are $0$. If $\ell(\lambda) \le N$, this sum equals the sum over all partitions $\nu$ with $\ell(\nu) \le N - 1$ and $\lambda_{i+1} \le \nu_i \le \lambda_i$ for all $i$ with $1 \le i \le N - 1$.

The symbols $\mathcal{C}_n$, $\mathcal{T}_N(\lambda)$, $\Lambda$ and $\mathcal{H}(\lambda)$ are used only when this entry is cited. Integers written in place of complex numbers are read by the convention (3) of the entry on the complex field.
:::

## 직관

코스트카 수 $K_{\lambda, \alpha}$는 모양 $\lambda$마다 $\alpha$에 따라 여러 개가 있습니다. 슈어 다항식은 이 수들을 다항식 하나의 계수로 모아 적은 것입니다. 타블로 쪽에서 보면 더 간단합니다. 타블로의 칸에 적힌 글자 $k$를 $X_k$로 바꾸어 모두 곱하면 단항식이 하나 나오고, 글자가 $N$ 이하인 준표준 타블로 전체에서 이것을 더하면 $s_\lambda$입니다.

타블로의 조건은 글자의 크기에 기대므로 글자 $1$과 $2$를 공평하게 다루지 않습니다. 그런데도 더한 결과는 부정원을 어떻게 바꾸어도 그대로입니다. 까닭은 표현에 있습니다. 코스트카 수는 $M^\alpha$에 $S^\lambda$가 들어 있는 횟수이고, $M^\alpha$는 글자의 이름을 바꾸어도 동형이기 때문입니다.

(3)과 (4)를 함께 읽으면 슈어 다항식의 쓸모가 보입니다. 치환 $\sigma$로 만든 $\mathsf{p}_\sigma$는 멱합을 곱하기만 하면 얻는 다항식입니다. 이것을 단항식으로 펼친 계수는 $M^\alpha$의 지표의 값이고, 슈어 다항식으로 펼친 계수는 기약 지표의 값입니다. 순열 표현을 기약 표현으로 나누는 일이 단항식을 슈어 다항식으로 묶는 일로 바뀌었습니다.

(6)은 부정원의 개수에 대한 귀납의 도구입니다. 타블로에서 가장 큰 글자 $N$의 칸을 모두 떼면 가로 띠가 떨어지고 글자가 $N - 1$ 이하인 타블로가 남습니다. $X_N$ 자리에 $1$을 넣으면 뗀 칸의 개수는 잊힙니다. 그래서 오른쪽에는 크기가 다른 분할의 슈어 다항식이 섞여 나옵니다.

## 증명

:::idea
(1)은 타블로를 내용에 따라 나누어 센 것이고, (2)는 코스트카 수가 합성열의 항의 순서와 무관하다는 것이다. (3)의 존재는 지배 순서에 관하여 아래로 닫힌 분할의 집합의 크기에 대한 귀납으로 보인다. 걸음마다 그 집합의 극대인 분할 하나의 계수를 없앤다. $K_{\mu, \mu} = 1$이므로 나눗셈이 필요 없고, 새로 바뀌는 계수는 더 작은 분할의 것뿐이다. (4)는 영의 규칙을 계수로 읽은 것이고, (6)은 마지막 글자의 가로 띠를 떼는 점화식을 계수로 읽은 것이다.
:::

:::hint
(3)에서 $\mu$가 극대이면 $c_\mu$는 무엇이어야 하는가? $f - c_\mu s_\mu$에서 계수가 바뀌는 분할은 어떤 것들인가?
:::

:::hint
(6)에서 $s_\lambda(X_1, \dots, X_{N-1}, 1)$의 $X_1^{\rho_1} \cdots X_{N-1}^{\rho_{N-1}}$의 계수는 $s_\lambda$의 어느 계수인가?
:::

:::proof
$\mathcal{C}_n$은 지수 벡터의 (6)의 (iii)의 유한집합의 부분집합이므로 유한집합이고, 수의 분할과 합성열의 (3)에 의해 $\Lambda$도 유한집합이다.

**(1)** 여러 변수의 다항식환의 (5)의 (i)에 의해 $\alpha \in \mathcal{C}_n$이면 $\operatorname{coef}_\alpha(s_\lambda) = K_{\lambda, \alpha}$이고, 다른 $\alpha$에서의 계수는 $0$이다. 따라서 $s_\lambda$는 $n$차 동차다항식이다. $[\lambda]$는 칸이 $n$개인 유한집합이므로(영 그림과 켤레 분할의 (1)) $\{1, \dots, N\}$에 값을 갖는 함수는 유한 개이고([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)), $\mathcal{T}_N(\lambda)$는 유한집합이다. $T \in \mathcal{T}_N(\lambda)$에 글자 $k$가 있는 칸이 $\alpha_k$개이면 $T$의 내용은 $\alpha = (\alpha_1, \dots, \alpha_N) \in \mathcal{C}_n$이고, 칸을 글자로 나누어 곱하면(가환환 값의 유한집합 위의 곱의 (7)과 (4)의 (ii)) $\prod_{c \in [\lambda]} X_{T(c)} = X^\alpha$이다. 내용이 $\alpha$인 $T$는 $K_{\lambda, \alpha}$개이므로, $T$를 내용으로 나누어 더하면(아벨군 값의 유한집합 위의 합의 (8)과 (4)의 (iii)) 첫 등식을 얻는다.

$\ell(\lambda) > N$이면 준표준 영 타블로와 코스트카 수의 (3)에 의해 모든 $\alpha \in \mathcal{C}_n$에서 $K_{\lambda, \alpha} = 0$이므로 $s_\lambda = 0$이다. $\ell(\lambda) \le N$이면 $\alpha = (\lambda_1, \dots, \lambda_N)$은 $\lambda$의 뒤에 $0$을 붙인 것이므로, 같은 항목의 (6)과 (4)에 의해 $K_{\lambda, \alpha} = K_{\lambda, \lambda} = 1$이다. $n = 0$이면 $\lambda = \emptyset$이고 $\mathcal{C}_0$의 원소는 $\mathbf{0}$ 하나이므로 $s_\emptyset = X^{\mathbf{0}} = 1$이다.

**(2)** $n = 0$이면 $s_\emptyset = 1$은 상수 다항식이므로 대칭다항식이다. $n \ge 1$이라 하고 $\tau : \{1, \dots, N\} \to \{1, \dots, N\}$이 전단사, $\alpha$가 길이 $N$인 지수 벡터라 하자. $\alpha \circ \tau^{-1}$은 $\alpha$의 항의 순서를 바꾼 것이므로 $|\alpha \circ \tau^{-1}| = |\alpha|$이고(지수 벡터의 (8)), $\alpha \in \mathcal{C}_n$이면 두 합성열을 크기순으로 놓은 분할은 같다. [[youngs-rule|영의 규칙]]의 (3)에 의해 $K_{\lambda, \alpha \circ \tau^{-1}} = K_{\lambda, \alpha}$이다. $\alpha \notin \mathcal{C}_n$이면 두 계수는 모두 $0$이다. 따라서 기본대칭다항식의 (2)의 (ii)에 의해 $s_\lambda$는 대칭다항식이다.

**(3)** $\mu \in \Lambda$일 때 $f$의 $(\mu_1, \dots, \mu_N)$에서의 계수를 $f[\mu]$로 쓴다(이 증명에서만 쓴다). $\lambda, \mu \in \Lambda$이면
$$
s_\lambda[\mu] = K_{\lambda, \mu}
$$
이다($0$인 항을 빼는 준표준 영 타블로와 코스트카 수의 (6)). 같은 항목의 (4)와 (3)에 의해 $s_\mu[\mu] = 1$이고, $s_\lambda[\mu] \ne 0$이면 $\lambda \trianglerighteq \mu$이다.

(i) $|\alpha| \ne n$이면 $f$가 $n$차 동차이므로 $\operatorname{coef}_\alpha(f) = 0$이다. $\alpha \in \mathcal{C}_n$이라 하고 $\mu = \alpha^+$를 $\alpha$를 크기순으로 놓은 분할이라 하자. 수의 분할과 합성열의 (5)에 의해 $\ell(\mu) \le N$이고, $1 \le i \le N$인 모든 $i$에서 $\alpha_i = \mu_{\theta(i)}$인 전단사 $\theta : \{1, \dots, N\} \to \{1, \dots, N\}$이 있다. $\beta = (\mu_1, \dots, \mu_N)$, $\tau = \theta^{-1}$이라 하면 $\alpha = \beta \circ \tau^{-1}$이므로, 기본대칭다항식의 (2)의 (ii)에 의해 $\operatorname{coef}_\alpha(f) = \operatorname{coef}_\beta(f) = f[\mu] = 0$이다. 따라서 $f = 0$이다.

(ii) *존재.* $D \subseteq \Lambda$가 **아래로 닫혀 있다**는 것은, $\kappa \in D$, $\nu \in \Lambda$이고 $\kappa \trianglerighteq \nu$이면 $\nu \in D$라는 뜻이라 하자(이 증명에서만 쓰는 말이다). $\Lambda$ 자신은 아래로 닫혀 있다. $0$ 이상인 정수 $k$에 대한 다음 명제를 귀납으로 보인다.

> $D \subseteq \Lambda$가 원소가 $k$개인, 아래로 닫힌 집합이고, $f$가 $n$차 동차 대칭다항식이며 모든 $\mu \in \Lambda - D$에서 $f[\mu] = 0$이면, $f = \sum_{\lambda \in D} c_\lambda s_\lambda$인 정수 $c_\lambda$($\lambda \in D$)가 있다.

$k = 0$이면 $D = \emptyset$이고 (i)에 의해 $f = 0$이므로 빈 합과 같다. $k \ge 1$이라 하고 $k - 1$일 때 참이라 하자. 지배 순서의 (6)의 (i)에 의해, $\kappa \in D$이고 $\kappa \trianglerighteq \mu$이면 $\kappa = \mu$인 $\mu \in D$가 있다. $c_\mu = f[\mu]$, $g = f - c_\mu s_\mu$, $D' = D - \{\mu\}$로 둔다. (1)과 (2)에 의해 $s_\mu$는 $n$차 동차 대칭다항식이므로 $g$도 그렇다(전체 차수와 동차다항식의 (2), 기본대칭다항식의 (2)의 (i)).

- $D'$은 아래로 닫혀 있다. $\kappa \in D'$, $\nu \in \Lambda$이고 $\kappa \trianglerighteq \nu$라 하자. $D$가 아래로 닫혀 있으므로 $\nu \in D$이다. $\nu = \mu$이면 $\kappa \trianglerighteq \mu$이므로 $\kappa = \mu$가 되어 $\kappa \in D'$과 어긋난다. 따라서 $\nu \in D'$이다.
- 모든 $\nu \in \Lambda - D'$에서 $g[\nu] = 0$이다. $\nu = \mu$이면 $g[\mu] = f[\mu] - c_\mu \cdot 1 = 0$이다. $\nu \notin D$이면 $f[\nu] = 0$이고, $\mu \trianglerighteq \nu$가 아니므로(그렇다면 $\nu \in D$이다) $s_\mu[\nu] = 0$이어서 $g[\nu] = 0$이다.

$D'$은 원소가 $k - 1$개이므로 귀납 가정에 의해 $g = \sum_{\lambda \in D'} c_\lambda s_\lambda$인 정수 $c_\lambda$가 있고, $f = \sum_{\lambda \in D} c_\lambda s_\lambda$이다. $D = \Lambda$에서 존재를 얻는다.

*유일성.* 두 벌이 있으면 그 차 $d_\lambda$는 $\sum_{\lambda \in \Lambda} d_\lambda s_\lambda = 0$을 만족한다. $\mathcal{S} = \{\lambda \in \Lambda : d_\lambda \ne 0\}$이 공집합이 아니라고 하자. 지배 순서의 (6)의 (i)에 의해, $\lambda \in \mathcal{S}$이고 $\lambda \trianglerighteq \mu$이면 $\lambda = \mu$인 $\mu \in \mathcal{S}$가 있다. $\mu$에서의 계수를 보면 $0 = \sum_{\lambda \in \mathcal{S}} d_\lambda K_{\lambda, \mu}$이다. $\lambda \in \mathcal{S}$이고 $K_{\lambda, \mu} \ne 0$이면 $\lambda \trianglerighteq \mu$이므로 $\lambda = \mu$이다. 따라서 오른쪽은 $d_\mu K_{\mu, \mu} = d_\mu \ne 0$이 되어 모순이다.

**(4)** $\chi^\lambda(\sigma)$가 정수라는 것은 [[integrality-of-specht-matrices|정수 행렬과 정수 지표]]의 (4)이다. 따라서 등식의 두 쪽은 $P_N$의 원소이고 $n$차 동차다항식이다. $\alpha \in \mathcal{C}_n$에서의 계수는 왼쪽이 $\chi_{M^\alpha}(\sigma)$(멱합과 순열 표현의 지표의 (3)), 오른쪽이 $\sum_{\lambda \vdash n} \chi^\lambda(\sigma) K_{\lambda, \alpha}$이고, 영의 규칙의 (2)에 의해 둘은 같다. $\ell(\lambda) > N$인 항이 $0$이라는 것은 (1)이다.

**(5)** 준표준 영 타블로와 코스트카 수의 (4)에 의해 모든 $\alpha \in \mathcal{C}_n$에서 $K_{(n), \alpha} = 1$이므로 첫 등식이 성립한다. $[(1^n)] = \{(i, 1) : 1 \le i \le n\}$이고, 이웃한 두 칸은 같은 열에 있으므로 $T \in \mathcal{T}_N((1^n))$인 것은 정확히 $T(1, 1) < T(2, 1) < \cdots < T(n, 1)$이고 값이 $\{1, \dots, N\}$에 속할 때이다. [[increasing-listing-of-finite-set|유한집합을 크기순으로 늘어놓기]]의 (1)에 의해, 이런 $T$에 그 값의 집합 $J$를 대응시키는 함수는 $\{1, \dots, N\}$의 원소 $n$개인 부분집합 전체의 집합으로 가는 전단사이고, $\prod_{c} X_{T(c)} = \prod_{i \in J} X_i$이다. (1)과 $\mathfrak{e}_n$의 정의에 의해 $s_{(1^n)} = \mathfrak{e}_n$이다. $n > N$이면 원소 $n$개인 부분집합이 없으므로 두 쪽은 $0$이다.

**(6)** $\nu \in \mathcal{H}(\lambda)$이면 $[\nu] \subseteq [\lambda]$이므로(준표준 영 타블로와 코스트카 수의 (5)의 (i)) $|\nu| \le n$이고, $\mathcal{H}(\lambda)$는 유한집합이다. $h = s_\lambda(X_1, \dots, X_{N-1}, 1) \in P_{N-1}$로 두고, 길이 $N - 1$인 지수 벡터 $\rho$에서 두 쪽의 계수를 비교한다. 오른쪽의 계수는 (1)에 의해 $|\nu| = |\rho|$인 $\nu \in \mathcal{H}(\lambda)$에 걸친 $K_{\nu, \rho}$의 합이다.

$|\rho| > n$이면 그런 $\nu$가 없으므로 오른쪽은 $0$이고, 전체 차수와 동차다항식의 (5)의 (ii)에 의해 $h$의 계수도 $0$이다. $|\rho| \le n$이라 하고 $m = n - |\rho|$로 두자. 같은 곳에 의해 $\operatorname{coef}_\rho(h)$는 $s_\lambda$의 $\alpha = (\rho_1, \dots, \rho_{N-1}, m)$에서의 계수 $K_{\lambda, \alpha}$이다. 준표준 영 타블로와 코스트카 수의 (5)의 (ii)를 $r = N$으로 쓰면
$$
K_{\lambda, \alpha} = \sum_{\nu} K_{\nu, \rho}
$$
이고, 합은 $|\nu| = n - m = |\rho|$인 $\nu \in \mathcal{H}(\lambda)$ 전체에 걸친 것이다. 따라서 두 쪽의 계수가 같다.

$\ell(\nu) \ge N$이면 부정원이 $N - 1$개인 $s_\nu$는 (1)에 의해 $0$이다. $\ell(\lambda) \le N$이라 하고 $\ell(\nu) \le N - 1$이라 하자. $i \ge N$이면 $\lambda_{i+1} = 0 = \nu_i \le \lambda_i$이므로, $\nu \in \mathcal{H}(\lambda)$인 것은 정확히 $1 \le i \le N - 1$인 모든 $i$에서 $\lambda_{i+1} \le \nu_i \le \lambda_i$일 때이다.
:::

## 예시와 반례

:::example[모양 (2, 2), 부정원 셋]
글자가 $3$ 이하인 준표준 타블로는 여섯 개입니다.
$$
\begin{gathered}
\begin{array}{cc} 1 & 1 \\ 2 & 2 \end{array} \qquad
\begin{array}{cc} 1 & 1 \\ 3 & 3 \end{array} \qquad
\begin{array}{cc} 2 & 2 \\ 3 & 3 \end{array} \\[6pt]
\begin{array}{cc} 1 & 1 \\ 2 & 3 \end{array} \qquad
\begin{array}{cc} 1 & 2 \\ 2 & 3 \end{array} \qquad
\begin{array}{cc} 1 & 2 \\ 3 & 3 \end{array}
\end{gathered}
$$
차례로 단항식을 읽으면
$$
\begin{aligned}
s_{(2,2)} &= X_1^2X_2^2 + X_1^2X_3^2 + X_2^2X_3^2 \\
&\quad + X_1^2X_2X_3 + X_1X_2^2X_3 \\
&\quad + X_1X_2X_3^2
\end{aligned}
$$
입니다. 부정원의 자리를 바꾸면 첫 줄의 세 항끼리, 나머지 세 항끼리 자리를 바꿀 뿐이어서 대칭입니다. 부정원이 둘이면 첫 타블로만 남아 $s_{(2,2)}(X_1, X_2) = X_1^2X_2^2$입니다.
:::

:::example[극대인 분할부터 계수를 정하기]
$N = 2$이고 $f = X_1^4 + X_2^4$이라 합시다. $n = 4$이고 $\Lambda$의 원소는 $(4)$, $(3, 1)$, $(2, 2)$입니다. $(4)$에서의 계수가 $1$이므로 $s_{(4)}$를 뺍니다.
$$
\begin{aligned}
f - s_{(4)} &= -X_1^3X_2 - X_1^2X_2^2 \\
&\quad - X_1X_2^3
\end{aligned}
$$
다음은 $(3, 1)$이고 계수는 $-1$입니다. $s_{(3,1)} = X_1^3X_2 + X_1^2X_2^2 + X_1X_2^3$을 더하면 남는 것이 없습니다. 그래서 $f = s_{(4)} - s_{(3,1)}$이고 $(2, 2)$의 계수는 $0$입니다. $f = \mathsf{p}_4$이므로 (4)에 의해 이 계수들은 길이 $4$인 순환치환에서의 지표의 값입니다. $\chi^{(4)}$, $\chi^{(3,1)}$, $\chi^{(2,2)}$의 값이 차례로 $1, -1, 0$입니다.
:::

:::example[마지막 부정원에 1 을 넣으면 차수가 섞인다]
$\lambda = (2, 1)$, $N = 2$라 합시다. $s_{(2,1)}(X_1, X_2) = X_1^2X_2 + X_1X_2^2$이므로 $X_2 = 1$을 넣으면 $X_1^2 + X_1$입니다. (6)의 조건은 $1 \le \nu_1 \le 2$이고 $\ell(\nu) \le 1$이므로 $\nu$는 $(1)$과 $(2)$입니다. $s_{(2)}(X_1) + s_{(1)}(X_1) = X_1^2 + X_1$로 맞습니다. 크기가 $1$인 분할과 $2$인 분할이 함께 나옵니다. $\nu = (1, 1)$과 $(2, 1)$도 $\mathcal{H}(\lambda)$에 속하지만 부정원이 하나인 슈어 다항식은 $0$입니다.
:::

:::counterexample[타블로 하나의 단항식은 대칭이 아닐 수 있다]
$N = 2$이고 $\lambda = (2, 1)$이면 준표준 타블로는 두 개이고 단항식은 $X_1^2X_2$와 $X_1X_2^2$입니다. 하나만 보면 대칭다항식이 아닙니다. 대칭이 되는 것은 모양이 $\lambda$인 타블로를 모두 더했을 때입니다.
:::

:::counterexample[부정원이 모자라면 기약 지표를 모두 읽지 못한다]
$N = 1$이면 $\mathsf{p}_\sigma = X_1^{\,n} = s_{(n)}$이고 (4)의 오른쪽에서 $\ell(\lambda) \ge 2$인 항은 모두 $0$입니다. 읽을 수 있는 것은 $\chi^{(n)}(\sigma) = 1$뿐입니다. (3)의 하나뿐인 계수로 $\chi^\lambda(\sigma)$를 얻으려면 $N \ge \ell(\lambda)$이어야 합니다.
:::

## 확인 질문

:::check[s_λ 의 계수를 모두 더하면 무엇을 센 것인가요?]
모양이 $\lambda$이고 글자가 $1, \dots, N$인 준표준 타블로의 개수입니다. (1)에서 타블로마다 단항식이 하나씩 나오기 때문입니다. 위의 예에서 $N = 3$, $\lambda = (2, 2)$이면 $6$입니다.
:::

:::check[X₁X₂⋯X_n 의 계수는 무엇인가요? 단 λ 는 n 의 분할이고 N ≥ n ≥ 1 입니다.]
$K_{\lambda, (1^n)} = f^\lambda$, 곧 표준 타블로의 개수입니다. 지수 벡터의 끝에 붙는 $0$은 코스트카 수를 바꾸지 않습니다.
:::

:::check[σ 가 항등원이면 (4)는 무엇을 말하나요?]
$(X_1 + \cdots + X_N)^n = \sum_{\lambda \vdash n} f^\lambda s_\lambda$입니다. $\chi^\lambda(e)$는 $S^\lambda$의 차원이고, 이것은 표준 타블로의 개수 $f^\lambda$이기 때문입니다. $N \ge n$일 때 두 쪽에서 $X_1X_2 \cdots X_n$의 계수를 비교하면 $n! = \sum_{\lambda \vdash n} (f^\lambda)^2$을 다시 얻습니다.
:::

:::check[(3)의 증명에서 극대인 μ 가 여럿이면 어느 것을 골라야 하나요?]
어느 것이든 괜찮습니다. 증명은 극대인 것이 하나 있다는 것만 씁니다. $n = 6$, $N = 3$이면 $(4, 1, 1)$과 $(3, 3)$은 비교 가능하지 않으므로, $(6)$, $(5, 1)$, $(4, 2)$를 지운 뒤에는 둘 다 극대입니다. 어느 쪽을 먼저 빼도 다른 쪽의 계수는 바뀌지 않습니다. 마지막에 얻는 계수가 순서와 무관하다는 것은 유일성이 보장합니다.
:::
