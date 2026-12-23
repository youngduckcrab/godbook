---
title: 멱합과 순열 표현의 지표
title_en: Power Sums and Characters of Permutation Representations
aliases: [멱합, 순열 표현 M^α 의 지표의 생성다항식, 궤도마다 멱합을 곱한 것, power sum, power sum polynomial, characters of Young permutation representations]
kind: theorem
field: group-theory
msc: ["20C30", "05E05", "05E10"]
level: undergrad
summary: 부정원의 k제곱의 합을 멱합 𝗉_k 라 하고, 치환 σ 의 궤도마다 그 크기의 멱합을 곱해 다항식 𝗉_σ 를 만든다. 𝗉_σ 에서 단항식 X^α 의 계수는 σ 의 궤도마다 한 글자만 적힌, 내용이 α 인 단어의 개수이고, 이것은 순열 표현 M^α 의 지표가 σ 에서 갖는 값이다.
requires: [set, function, injective-surjective-bijective, partition, finite-set, number-of-elements-is-unique, mathematical-induction, number-of-functions, words-with-prescribed-letter-counts, integer-partition, partitions-and-cycle-types, symmetric-group, orbits-of-a-permutation, transposition-changes-orbit-count, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, exponent-vectors, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, separating-one-indeterminate, elementary-symmetric-polynomials, character-of-a-representation, young-permutation-representation, complex-field]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.14 Induced representations for Sn, 멱합의 정의와 Theorem 4.46 (p. 60), 그 증명 (p. 61); 4.21 The characters of L_λ 의 첫 문단 (p. 66)"
    checked: original
    note: "출처는 멱합을 H_m(x) 로 쓰고 'power sum polynomials' 라 부른다. Theorem 4.46 은 부정원의 개수 N 이 분할 λ 의 항의 개수 이상일 때, 영 부분군의 자명한 표현을 유도한 표현 U_λ 의 지표의 값이 멱합의 곱 ∏ H_m(x)^{i_m} 의 x^λ 의 계수라는 것이다. i_m 은 길이가 m 인 순환의 개수이다. (3)과 같은 내용이고, 이 항목은 분할 λ 대신 항이 0 이어도 되는 합성열 α 로 적어 N 에 조건이 없다. 출처의 증명은 유도 지표를 켤레류와 영 부분군의 교집합의 크기로 세고, 이 항목은 궤도마다 한 글자만 적힌 단어를 센다. 66쪽은 V 의 텐서 거듭제곱 위에서 고윳값이 x_1, …, x_N 인 사상과 치환을 함께 작용시킨 대각합이 같은 곱이라고 적는다. 고윳값을 모두 1 로 둔 것이 확인 질문 '계수를 모두 더하면 얼마인가요?'의 수이다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.2. Other Bases, Definition 2.2.1 의 식 (2.2.1) (p. 43)과 그에 이어지는 p_λ 의 정의 (p. 44); Example 2.2.3 (p. 45); Proposition 2.2.10 의 증명의 식 (2.2.15) (p. 48)과 b_{λ,μ} 의 설명 (p. 49); Exercise 2.2.13 의 (k) (p. 50)"
    checked: original
    note: "출처는 부정원이 무한히 많은 멱합 p_n 을 'power sum symmetric functions' 라 하고, 분할 λ 의 항마다 멱합을 곱한 것을 p_λ 로 쓴다. (2)의 식의 오른쪽이 이것이다. (2.2.15)는 p_λ 를 단항식의 합으로 펼친 계수 b_{λ,μ} 가, λ 의 항의 번호마다 양의 정수를 하나씩 정하되 j 로 정한 항들의 합이 μ_j 가 되게 하는 함수의 개수라고 적는다. (3)의 증명에서 궤도마다 글자 하나를 정하는 함수를 세는 것과 같은 셈이다. Example 2.2.3 은 차수가 3 인 세 멱합의 곱을 단항식 대칭함수로 적은 계수의 행렬을 준다. 예시 'S₃ 에서 부정원이 둘일 때'의 계수 3, 1, 0 이 그 행렬의 한 행에 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$은 $1$ 이상인 정수이고 $P_N = \mathbb{Z}[X_1, \dots, X_N]$이다. 계수 $\operatorname{coef}_\alpha$, 단항식 $X^\alpha$, 부정원 $X_j$는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]], 지수 벡터와 그 전체 차수 $|\alpha|$, 단위 지수 $\mathbf{u}_j$는 [[exponent-vectors|지수 벡터]]의 것이다. 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]], 대칭다항식은 [[elementary-symmetric-polynomials|기본대칭다항식]]의 것이다. 유한집합 위의 합과 곱은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]과 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이다. $n$은 자연수이고 $\sigma \in S_n$이며, $\operatorname{Orb}(\sigma)$는 $\sigma$의 궤도 전체의 집합([[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]), $\lambda(\sigma)$는 [[partitions-and-cycle-types|순환형의 분할]]이다. 고정점 하나로 이루어진 궤도도 $\operatorname{Orb}(\sigma)$의 원소이다. $n$의 합성열은 [[integer-partition|수의 분할과 합성열]]의 것이다. 길이 $N$인 $n$의 합성열은 $|\alpha| = n$인 길이 $N$인 지수 벡터와 같은 것이고, 항으로 $0$을 허락한다. $X_\alpha$와 $M^\alpha$는 [[young-permutation-representation|영 부분군과 순열 표현]]의 것이다. 지표는 [[character-of-a-representation|표현의 지표]]이고, 정수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

**멱합.** $k \ge 1$인 정수에 대하여
$$
\mathsf{p}_k = \sum_{j=1}^{N} X_j^{\,k} \in P_N
$$
을 부정원 $N$개의 $k$째 **멱합**(power sum)이라 한다. 또
$$
\mathsf{p}_\sigma = \prod_{O \in \operatorname{Orb}(\sigma)} \mathsf{p}_{|O|} \in P_N
$$
으로 쓴다. 두 기호에는 $N$이 나타나지 않으므로 어느 다항식환의 것인지 밝혀 쓴다.

다음이 성립한다.

1. (멱합) $\mathsf{p}_k$는 $k$차 동차다항식이고 대칭다항식이다. $\alpha = k\mathbf{u}_j$인 $j$가 있으면, 곧 $\alpha$의 $j$번째 성분이 $k$이고 나머지가 $0$이면 $\operatorname{coef}_\alpha(\mathsf{p}_k) = 1$이고, 그런 $j$가 없으면 $0$이다.
2. ($\mathsf{p}_\sigma$) $\mathsf{p}_\sigma$는 $n$차 동차다항식이고 대칭다항식이다. $\lambda = \lambda(\sigma)$이고 $\ell = \ell(\lambda)$이면
   $$
   \mathsf{p}_\sigma = \mathsf{p}_{\lambda_1} \mathsf{p}_{\lambda_2} \cdots \mathsf{p}_{\lambda_\ell}
   $$
   이다. 따라서 $\sigma$와 $\tau$가 $S_n$에서 켤레이면 $\mathsf{p}_\sigma = \mathsf{p}_\tau$이다. $S_n$의 항등원 $e$에서는 $\mathsf{p}_e = (X_1 + \cdots + X_N)^n$이다.
3. (계수는 지표의 값) $\alpha$가 길이 $N$인 $n$의 합성열이면
   $$
   \begin{aligned}
   &\operatorname{coef}_\alpha(\mathsf{p}_\sigma) \\
   &\quad = |\{f \in X_\alpha : f \circ \sigma = f\}| \\
   &\quad = \chi_{M^\alpha}(\sigma)
   \end{aligned}
   $$
   이다. $\mathcal{C}$를 길이 $N$인 $n$의 합성열 전체의 유한집합이라 하면
   $$
   \mathsf{p}_\sigma = \sum_{\alpha \in \mathcal{C}} \chi_{M^\alpha}(\sigma)\, X^\alpha
   $$
   이다.
4. (궤도 하나 떼기) $1 \le r \le n$이고 $O = \{x \in \mathbb{Z} : n - r + 1 \le x \le n\}$이 $\sigma$의 궤도라 하자. $r = n$이면 $\mathsf{p}_\sigma = \mathsf{p}_n$이다. $r < n$이면 $\sigma$를 $\{1, \dots, n - r\}$로 제한한 $\pi$는 $S_{n-r}$의 원소이고 $\mathsf{p}_\sigma = \mathsf{p}_\pi\, \mathsf{p}_r$이다.
:::

:::english
Let $N \ge 1$ be an integer and $P_N = \mathbb{Z}[X_1, \dots, X_N]$. Coefficients $\operatorname{coef}_\alpha$, monomials $X^\alpha$ and indeterminates $X_j$ are those of the polynomial ring in several variables; exponent vectors, their total degree $|\alpha|$ and the unit exponents $\mathbf{u}_j$ are as in the entry on exponent vectors. Homogeneous and symmetric polynomials, and sums and products over finite sets, are as in their entries. Let $n$ be a natural number and $\sigma \in S_n$; $\operatorname{Orb}(\sigma)$ is the set of all orbits of $\sigma$ and $\lambda(\sigma)$ is the cycle type of $\sigma$ as a partition. An orbit consisting of a single fixed point is also an element of $\operatorname{Orb}(\sigma)$. Weak compositions of $n$ are as in the entry on partitions. A weak composition of $n$ of length $N$ is the same thing as an exponent vector $\alpha$ of length $N$ with $|\alpha| = n$, and zero parts are allowed. The set $X_\alpha$ and the representation $M^\alpha$ are those of the entry on Young subgroups. Characters are characters of representations, and integers written in place of complex numbers are read by the convention (3) of the entry on the complex field.

**Power sums.** For an integer $k \ge 1$ the polynomial
$$
\mathsf{p}_k = \sum_{j=1}^{N} X_j^{\,k} \in P_N
$$
is called the $k$th **power sum** in $N$ indeterminates. We also write
$$
\mathsf{p}_\sigma = \prod_{O \in \operatorname{Orb}(\sigma)} \mathsf{p}_{|O|} \in P_N.
$$
The number $N$ does not appear in the two symbols, so we say which polynomial ring is meant.

The following hold.

1. (Power sums) $\mathsf{p}_k$ is a homogeneous polynomial of degree $k$ and a symmetric polynomial. If $\alpha = k\mathbf{u}_j$ for some $j$, that is, if the $j$th component of $\alpha$ is $k$ and the others are $0$, then $\operatorname{coef}_\alpha(\mathsf{p}_k) = 1$; if there is no such $j$, it is $0$.
2. (The polynomial $\mathsf{p}_\sigma$) $\mathsf{p}_\sigma$ is a homogeneous polynomial of degree $n$ and a symmetric polynomial. If $\lambda = \lambda(\sigma)$ and $\ell = \ell(\lambda)$, then
   $$
   \mathsf{p}_\sigma = \mathsf{p}_{\lambda_1} \mathsf{p}_{\lambda_2} \cdots \mathsf{p}_{\lambda_\ell}.
   $$
   Hence $\mathsf{p}_\sigma = \mathsf{p}_\tau$ if $\sigma$ and $\tau$ are conjugate in $S_n$. For the identity $e$ of $S_n$ we have $\mathsf{p}_e = (X_1 + \cdots + X_N)^n$.
3. (Coefficients are character values) If $\alpha$ is a weak composition of $n$ of length $N$, then
   $$
   \begin{aligned}
   &\operatorname{coef}_\alpha(\mathsf{p}_\sigma) \\
   &\quad = |\{f \in X_\alpha : f \circ \sigma = f\}| \\
   &\quad = \chi_{M^\alpha}(\sigma).
   \end{aligned}
   $$
   If $\mathcal{C}$ is the finite set of all weak compositions of $n$ of length $N$, then
   $$
   \mathsf{p}_\sigma = \sum_{\alpha \in \mathcal{C}} \chi_{M^\alpha}(\sigma)\, X^\alpha.
   $$
4. (Splitting off an orbit) Let $1 \le r \le n$ and suppose that $O = \{x \in \mathbb{Z} : n - r + 1 \le x \le n\}$ is an orbit of $\sigma$. If $r = n$, then $\mathsf{p}_\sigma = \mathsf{p}_n$. If $r < n$, then the restriction $\pi$ of $\sigma$ to $\{1, \dots, n - r\}$ is an element of $S_{n-r}$ and $\mathsf{p}_\sigma = \mathsf{p}_\pi\, \mathsf{p}_r$.
:::

## 직관

$M^\alpha$의 지표가 $\sigma$에서 갖는 값은 $\sigma$로 자리를 바꾸어도 그대로인 단어의 개수입니다. 그런 단어는 $\sigma$의 궤도 안에서는 같은 글자만 갖습니다. 그러니 단어를 적는 일은 궤도마다 글자를 하나씩 정하는 일과 같습니다.

이 일을 다항식의 곱이 대신해 줍니다. 원소가 $k$개인 궤도에 글자 $j$를 정하면 $j$가 $k$번 쓰이므로 $X_j^{\,k}$으로 적어 둡니다. 글자를 정하는 방법 $N$가지를 모두 더한 것이 멱합 $\mathsf{p}_k$입니다. 궤도마다 이 합을 하나씩 두고 곱을 펼치면 항마다 단어 하나가 나오고, 그 단항식의 지수는 글자마다 쓰인 횟수입니다. 횟수가 $\alpha$인 단어만 세려면 $X^\alpha$의 계수를 보면 됩니다.

좋은 점은 $\alpha$가 달라도 다항식은 하나라는 것입니다. $\sigma$ 하나에 다항식 $\mathsf{p}_\sigma$를 하나 만들어 두면, 길이 $N$인 모든 $\alpha$에서 $M^\alpha$의 지표의 값이 계수로 한꺼번에 적혀 있습니다.

## 증명

:::idea
궤도의 집합에 대한 곱을 펼치면 궤도마다 글자 하나를 정하는 함수에 걸친 합이 된다. 그런 함수는 궤도마다 한 글자만 적힌 단어와 같은 것이고, 항의 지수는 글자가 나오는 횟수이다. 단어의 개수가 지표의 값이라는 것은 영 부분군과 순열 표현의 (8)이다.
:::

:::hint
$\sigma = (1\ 2)(3) \in S_3$이고 $N = 2$일 때 $(X_1^2 + X_2^2)(X_1 + X_2)$를 펼쳐라. 네 항은 각각 어떤 단어에 해당하는가?
:::

:::proof
**(1)** 지수 벡터 $k\mathbf{u}_j$의 $j$번째 성분은 $k$이고 나머지는 $0$이므로 $X_j^{\,k} = X^{k\mathbf{u}_j}$이다(여러 변수의 다항식환의 (4)의 (ii)). $k \ge 1$이므로 $j \ne j'$이면 $k\mathbf{u}_j \ne k\mathbf{u}_{j'}$이다. 여러 변수의 다항식환의 (2)와 (4)의 (iii)에서 계수에 관한 주장이 나온다. $|k\mathbf{u}_j| = k$이므로 $\mathsf{p}_k$는 $k$차 동차다항식이다. $\tau : \{1, \dots, N\} \to \{1, \dots, N\}$이 전단사이면, [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (2)의 환 동형사상에 의해 $\tau\mathsf{p}_k = \sum_{j=1}^{N} X_{\tau(j)}^{\,k}$이고, 이것은 아벨군 값의 유한집합 위의 합의 (3)에 의해 $\mathsf{p}_k$이다. 따라서 $\mathsf{p}_k$는 대칭다항식이다.

**(3)** $B = \{1, \dots, N\}$으로 쓴다. [[orbits-of-a-permutation|치환의 궤도]]의 (2)와 (7)에 의해 $\operatorname{Orb}(\sigma)$는 유한집합이고 $\{1, \dots, n\}$의 분할이다.

*곱을 펼치기.* $E \subseteq \operatorname{Orb}(\sigma)$이고 $B^E$가 $E$에서 $B$로의 함수 전체의 집합이면
$$
\prod_{O \in E} \mathsf{p}_{|O|} = \sum_{u \in B^E} \prod_{O \in E} X_{u(O)}^{\,|O|}
$$
임을 $|E|$에 대한 귀납으로 보인다. $E = \emptyset$이면 $B^E$의 원소는 하나이고([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (1)) 두 쪽은 $1$이다. $E \ne \emptyset$이라 하고 $O_0 \in E$, $E' = E - \{O_0\}$이라 하자. 곱에서 $O_0$의 인수를 떼고(가환환 값의 유한집합 위의 곱의 (6)의 (iii)) 귀납 가정을 쓰면 왼쪽은
$$
\Bigl( \sum_{v \in B^{E'}} \prod_{O \in E'} X_{v(O)}^{\,|O|} \Bigr) \Bigl( \sum_{j \in B} X_j^{\,|O_0|} \Bigr)
$$
이다. 아벨군 값의 유한집합 위의 합의 (10)에 의해 이것은 $(v, j) \in B^{E'} \times B$에 걸친 합이고, 함수의 개수와 멱집합의 원소의 개수의 (2)에 의해 $u$에 $(u|_{E'}, u(O_0))$을 대응시키는 함수 $B^E \to B^{E'} \times B$는 전단사이므로, 아벨군 값의 유한집합 위의 합의 (3)과 $O_0$의 인수를 떼는 같은 등식에 의해 오른쪽과 같다.

*단어로 읽기.* $\mathcal{U} = B^{\operatorname{Orb}(\sigma)}$, $\mathcal{F} = \{f \in B^{\{1, \dots, n\}} : f \circ \sigma = f\}$라 하자. $u \in \mathcal{U}$에 대하여 $x$에서의 값이 $x$의 궤도에서의 $u$의 값인 단어를 $f_u$라 하자. 곧 $f_u(x) = u(O_\sigma(x))$이다. $O_\sigma(\sigma(x)) = O_\sigma(x)$이므로 $f_u \in \mathcal{F}$이다. 모든 궤도는 공집합이 아니므로 $f_u$는 $u$를 정한다. 거꾸로 $f \in \mathcal{F}$이면 $f(\sigma(x)) = f(x)$이고, $x$ 대신 $\sigma^{-1}(x)$를 넣으면 $f(\sigma^{-1}(x)) = f(x)$이다. 귀납에 의해 모든 정수 $m$에서 $f(\sigma^m(x)) = f(x)$이므로 $f$는 궤도마다 상수이고, 그 값을 궤도에 대응시킨 $u$에서 $f = f_u$이다. 따라서 $u$에 $f_u$를 대응시키는 함수 $\mathcal{U} \to \mathcal{F}$는 전단사이다.

*지수.* $u \in \mathcal{U}$이고 $j \in B$이면 $f_u^{-1}(\{j\})$는 $u(O) = j$인 궤도 $O$들의 합집합이고 궤도는 서로 만나지 않는다. 따라서 $\gamma_j = |f_u^{-1}(\{j\})|$는 $u(O) = j$인 $O$에 걸친 $|O|$의 합이다(아벨군 값의 유한집합 위의 합의 (8)과 (4)의 (iii)을 덧셈군 $\mathbb{Z}$에서 썼다). 궤도를 $u(O)$의 값으로 나누어 곱하면(가환환 값의 유한집합 위의 곱의 (7))
$$
\prod_{O \in \operatorname{Orb}(\sigma)} X_{u(O)}^{\,|O|} = \prod_{j \in B} X_j^{\,\gamma_j} = X^\gamma
$$
이고, $\gamma = (\gamma_1, \dots, \gamma_N)$은 단어 $f_u$에 글자 $1, \dots, N$이 나오는 횟수이다. $f_u$의 글자는 모두 $n$개이므로 $|\gamma| = n$이다.

이제 $\alpha$가 길이 $N$인 지수 벡터이면, 여러 변수의 다항식환의 (2)와 (4)의 (iii)에 의해 $\operatorname{coef}_\alpha(\mathsf{p}_\sigma)$는 $f_u$에 나오는 글자의 횟수가 $\alpha$인 $u \in \mathcal{U}$의 개수이다. $|\alpha| \ne n$이면 그런 $u$가 없으므로 $0$이다. $|\alpha| = n$이면 이 수는 위의 전단사에 의해 $f \circ \sigma = f$인 $f \in X_\alpha$의 개수이고, 영 부분군과 순열 표현의 (8)에 의해 $\chi_{M^\alpha}(\sigma)$이다. $\mathcal{C}$는 [[exponent-vectors|지수 벡터]]의 (6)의 (iii)의 유한집합의 부분집합이므로 유한집합이고, 여러 변수의 다항식환의 (5)의 (ii)에서 마지막 등식이 나온다.

**(2)** (3)의 증명에서 $|\alpha| \ne n$이면 계수가 $0$이므로 $\mathsf{p}_\sigma$는 $n$차 동차다항식이다. 대칭다항식 전체의 집합은 $1$을 품는 부분환이므로(기본대칭다항식의 (2)의 (i)) (1)과 가환환 값의 유한집합 위의 곱의 (5)의 (ii)에 의해 $\mathsf{p}_\sigma$는 대칭다항식이다. [[partitions-and-cycle-types|순환형의 분할]]의 (1)에 의해, $1 \le i \le \ell$이면 $|h(i)| = \lambda_i$인 전단사 $h : \{1, \dots, \ell\} \to \operatorname{Orb}(\sigma)$가 있다. 가환환 값의 유한집합 위의 곱의 (3)과 (2)의 (i)에 의해 $\mathsf{p}_\sigma = \mathsf{p}_{\lambda_1} \cdots \mathsf{p}_{\lambda_\ell}$이다. $\sigma$와 $\tau$가 켤레이면 $\lambda(\sigma) = \lambda(\tau)$이므로(같은 항목의 (2)) $\mathsf{p}_\sigma = \mathsf{p}_\tau$이다. $e$의 궤도는 원소가 하나인 집합 $n$개이므로 $\mathsf{p}_e = \mathsf{p}_1^{\,n}$이다.

**(4)** 궤도는 공집합이 아니고 $\operatorname{Orb}(\sigma)$는 $\{1, \dots, n\}$의 분할이다. $r = n$이면 $O = \{1, \dots, n\}$이 하나뿐인 궤도이므로 $\mathsf{p}_\sigma = \mathsf{p}_n$이다. $r < n$이라 하고 $Y = \{1, \dots, n - r\}$라 하자. $x \in Y$이면 $x$의 궤도는 $O$와 만나지 않으므로 $O_\sigma(x) \subseteq Y$이다. 특히 $\sigma(x) \in Y$이고 $\sigma^{-1}(x) \in Y$이므로 $\pi$는 $Y$에서 $Y$로의 전단사이다. 모든 정수 $m$에서 $\pi^m(x) = \sigma^m(x)$이므로 $O_\pi(x) = O_\sigma(x)$이다. 따라서 $\operatorname{Orb}(\sigma)$는 $\operatorname{Orb}(\pi)$와 $\{O\}$의 서로소인 합집합이고, $|O| = r$이므로 가환환 값의 유한집합 위의 곱의 (6)의 (i)과 (1)의 (iii)에 의해 $\mathsf{p}_\sigma = \mathsf{p}_\pi\, \mathsf{p}_r$이다.
:::

## 예시와 반례

:::example[S₃ 에서 부정원이 둘일 때]
$N = 2$이면 $\sigma$의 순환형의 분할마다 다음과 같습니다.
$$
\begin{aligned}
&(1^3): \ (X_1 + X_2)^3 \\
&\quad = X_1^3 + 3X_1^2X_2 + 3X_1X_2^2 + X_2^3, \\
&(2, 1): \ (X_1^2 + X_2^2)(X_1 + X_2) \\
&\quad = X_1^3 + X_1^2X_2 + X_1X_2^2 + X_2^3, \\
&(3): \ X_1^3 + X_2^3
\end{aligned}
$$
$X_1^2X_2$의 계수를 차례로 읽으면 $3, 1, 0$이고, 이것이 $M^{(2,1)}$의 지표의 값입니다. $M^{(2,1)}$은 $S_3$이 세 점을 옮기는 순열 표현과 동형이므로, 이 수들은 고정점의 개수이기도 합니다. $X_1^3$의 계수는 늘 $1$이고, 이것은 자명한 표현 $M^{(3)}$의 지표입니다.
:::

:::example[호환 두 개의 곱]
$\sigma = (1\ 2)(3\ 4) \in S_4$이고 $N = 3$이면
$$
\begin{aligned}
\mathsf{p}_\sigma &= (X_1^2 + X_2^2 + X_3^2)^2 \\
&= X_1^4 + X_2^4 + X_3^4 \\
&\quad + 2X_1^2X_2^2 + 2X_1^2X_3^2 + 2X_2^2X_3^2
\end{aligned}
$$
입니다. $\chi_{M^{(2,2)}}(\sigma) = 2$이고, 세는 단어는 $1122$와 $2211$입니다. $X_1^3X_2$와 $X_1^2X_2X_3$은 나오지 않으므로 $M^{(3,1)}$과 $M^{(2,1,1)}$의 지표는 $\sigma$에서 $0$입니다. 홀수 번 쓰인 글자가 있으면 크기가 $2$인 궤도 둘을 채울 수 없습니다.
:::

:::counterexample[고정점의 인수를 빠뜨린 곱]
$\sigma = (1\ 2) \in S_3$의 궤도는 $\{1, 2\}$와 $\{3\}$이므로 $\mathsf{p}_\sigma = \mathsf{p}_2\mathsf{p}_1$입니다. 순환치환만 보고 $\mathsf{p}_2$라 적으면 $2$차 다항식이 되어 $3$의 합성열을 지수로 갖는 단항식이 하나도 없습니다. 같은 까닭으로 $S_2$의 호환과 $S_3$의 호환은 다른 다항식을 줍니다.
:::

:::counterexample[부정원이 하나이면 순환형이 보이지 않는다]
$N = 1$이면 $\mathsf{p}_k = X_1^{\,k}$이고, 모든 $\sigma \in S_n$에서 $\mathsf{p}_\sigma = X_1^{\,n}$입니다. 길이 $1$인 합성열은 $(n)$뿐이고 $M^{(n)}$은 자명한 표현이므로 (3)과 어긋나지 않습니다. 다만 $n \ge 2$이면 순환형이 다른 치환들이 같은 다항식을 갖습니다. $M^\alpha$의 지표를 $\alpha$의 $0$이 아닌 항이 몇 개이든 모두 읽으려면 $N$을 $n$ 이상으로 잡으면 됩니다.
:::

## 확인 질문

:::check[X₁X₂⋯X_n 의 계수는 무엇인가요? 단 N ≥ n 입니다.]
지수 벡터의 처음 $n$개의 성분이 $1$이고 나머지가 $0$이므로, 글자 $1, \dots, n$이 한 번씩 나오는 단어 가운데 $\sigma$의 궤도마다 한 글자만 적힌 것의 개수입니다. 원소가 둘 이상인 궤도가 있으면 같은 글자를 두 번 써야 하므로 그런 단어가 없습니다. 그래서 $\sigma = e$이면 $n!$이고 아니면 $0$입니다. $M^{(1^n)}$이 정칙 표현과 동형이라는 것과 맞습니다.
:::

:::check[계수를 모두 더하면 얼마인가요?]
모든 부정원에 $1$을 넣은 값이므로 $N^{\,c}$이고, $c = |\operatorname{Orb}(\sigma)|$는 궤도의 개수입니다. 글자 $N$개로 쓴 길이 $n$인 단어 가운데 $\sigma$로 자리를 바꾸어도 그대로인 것의 개수이기도 합니다. 궤도마다 글자를 정하는 방법이 $N$가지이기 때문입니다.
:::

:::check[σ 와 σ⁻¹ 의 다항식은 왜 같은가요?]
치환과 역치환은 궤도가 같기 때문입니다. $\mathsf{p}_\sigma$는 궤도의 크기만으로 정해지므로 $\mathsf{p}_{\sigma^{-1}} = \mathsf{p}_\sigma$입니다.
:::
