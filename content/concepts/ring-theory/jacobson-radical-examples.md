---
title: 근기의 예
title_en: Examples of Jacobson Radicals
aliases: [위삼각행렬환의 근기, 법 n의 정수의 근기, 다항식환의 몫의 근기, 분모가 홀수인 유리수의 환, radical of upper triangular matrices, radical of Z mod n]
kind: proposition
field: ring-theory
msc: ["16N20", "16P10"]
level: undergrad
summary: 위삼각행렬의 대수, 다항식환의 몫환, 법 n의 정수의 환, 분모가 홀수인 유리수의 환에서 제이컵슨 근기를 구하고 이 환들이 반단순환인 조건을 찾는다. 위삼각행렬의 대수에서는 여가군이 없는 부분가군을 직접 보인다.
requires: [field, matrix-ring-over-a-ring, direct-product-of-rings, subring, polynomial-ring, irreducible-polynomial, irreducible-polynomial-and-maximal-ideal, factorization-into-irreducible-polynomials, unique-factorization-of-polynomials, basis-of-quotient-of-polynomial-ring, integers-modulo-n, finite-integral-domain-is-a-field, prime-number, fundamental-theorem-of-arithmetic, squarefree-number, coprime-divisors-product-divides, jacobson-radical, radical-of-quotients-and-matrix-rings, rings-with-the-minimal-condition, radical-of-a-finite-dimensional-algebra, left-module, simple-left-module, semisimple-module, semisimple-ring]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "2.5절, Example 2.14, p.27; Example 3.3, p.34"
    checked: original
    note: "출처의 1 은 k[x]/(xⁿ) 의 근기가 (x) 라는 것이고 (2)에서 f = Xⁿ 인 경우이다. 출처의 2 는 위삼각행렬의 대수의 근기와 기약 표현이고 (1)에 해당한다. 출처는 확인을 독자에게 맡기고, 이 항목은 증명을 적는다. Example 3.3 은 표수가 p 일 때 x^p − 1 = (x − 1)^p 이어서 위수가 p 인 순환군의 군대수가 반단순이 아니라는 것이며, 확인 질문 '$\\mathbb{R}[X]/(X^4 - 1)\\mathbb{R}[X]$는 반단순환인가?'의 둘째 부분과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{Jac}$은 [[jacobson-radical|제이컵슨 근기]]이다. [[left-module|왼쪽 가군]], [[simple-left-module|단순가군]], [[semisimple-ring|반단순환]]을 쓰고, 멱영 아이디얼은 [[rings-with-the-minimal-condition|극소 조건과 근기]]의 것, 여가군은 [[semisimple-module|반단순가군]]의 것이다. $k$는 [[field|체]]이다.

1. (위삼각행렬) $n$이 자연수이고 $\mathcal{T}_n$이 $i > j$이면 $(i, j)$ 성분이 $0$인 행렬 전체로 이루어진 [[matrix-ring-over-a-ring|행렬환]] $M_{n \times n}(k)$의 부분대수라 하자. $\mathcal{T}_n$의 원소 가운데 대각성분이 모두 $0$인 것 전체를 $\mathcal{N}_n$이라 하자.
   - (i) $\operatorname{Jac}(\mathcal{T}_n) = \mathcal{N}_n$이고, 대각성분을 읽는 함수는 $k$-대수의 동형 $\mathcal{T}_n/\mathcal{N}_n \cong k \times \cdots \times k$($n$개의 [[direct-product-of-rings|직곱]])를 준다.
   - (ii) $\mathcal{N}_n$의 원소 $n$개의 곱은 모두 $O$이고, $n \ge 2$이면 $O$가 아닌 $n - 1$개의 곱이 있다.
   - (iii) $1 \le i \le n$일 때 $k$에 $A \in \mathcal{T}_n$이 $(i, i)$ 성분을 곱하는 것으로 작용하게 한 왼쪽 $\mathcal{T}_n$-가군을 $k_i$라 하자. $k_1, \dots, k_n$은 어느 둘도 동형이 아닌 단순가군이고, 모든 단순 왼쪽 $\mathcal{T}_n$-가군은 이 가운데 하나와 동형이다.
   - (iv) $\mathcal{T}_n$이 반단순환인 것은 정확히 $n = 1$일 때이다.
2. (다항식환의 몫) $f \in k[X]$가 영다항식이 아니고 $\deg f \ge 1$이며 $I = fk[X]$라 하자([[polynomial-ring|다항식환]]). $k[X]/I$의 근기는 $f$를 나누는 모든 [[irreducible-polynomial|기약 다항식]]이 $h$를 나누는 $h + I$ 전체의 집합이다. $k[X]/I$가 반단순환인 것은 정확히 $p^2 \mid f$인 기약 다항식 $p$가 없을 때이다.
3. (법 $n$의 정수) $n \ge 2$인 정수 $n$에 대하여 [[integers-modulo-n|법 n의 정수]]의 환 $\mathbb{Z}_n$의 근기는, $n$을 나누는 모든 [[prime-number|소수]]가 $a$를 나누는 $[a]$ 전체의 집합이다. $\mathbb{Z}_n$이 반단순환인 것은 정확히 $n$이 [[squarefree-number|제곱 인수가 없는 수]]일 때이다.
4. (분모가 홀수인 유리수) $R$을 정수 $a$와 홀수 $b$로 $a/b$ 꼴로 쓰이는 유리수 전체의 집합이라 하자. $R$은 $\mathbb{Q}$의 [[subring|부분환]]이고 $\operatorname{Jac}(R) = 2R \ne \{0\}$이며 $R/2R \cong \mathbb{Z}_2$이다. $\operatorname{Jac}(R)$은 멱영이 아니고, $R$은 왼쪽 $R$-가군으로 극소 조건을 갖지 않는다.
5. (여가군이 없는 부분가군) (1)의 $\mathcal{T}_2$가 행렬과 열의 곱으로 작용하는 왼쪽 가군 $k^2$에서, 둘째 성분이 $0$인 열 전체의 집합 $ke_1$은 부분가군이고 여가군을 갖지 않는다. 따라서 $k^2$은 반단순가군이 아니다.
:::

:::english
$\operatorname{Jac}$ is the Jacobson radical. We use left modules, simple modules and semisimple rings; nilpotent ideals are those of the entry on the minimal condition and the radical, and complements are those of the entry on semisimple modules. $k$ is a field.

1. (Upper triangular matrices) Let $n$ be a natural number and let $\mathcal{T}_n$ be the subalgebra of the matrix ring $M_{n \times n}(k)$ consisting of all matrices whose $(i, j)$ entry is $0$ for $i > j$. Let $\mathcal{N}_n$ be the set of all elements of $\mathcal{T}_n$ whose diagonal entries are all $0$.
   - (i) $\operatorname{Jac}(\mathcal{T}_n) = \mathcal{N}_n$, and reading the diagonal entries gives an isomorphism of $k$-algebras $\mathcal{T}_n/\mathcal{N}_n \cong k \times \cdots \times k$ (the direct product of $n$ copies).
   - (ii) Every product of $n$ elements of $\mathcal{N}_n$ is $O$, and if $n \ge 2$ there is a product of $n - 1$ elements that is not $O$.
   - (iii) For $1 \le i \le n$ let $k_i$ be the left $\mathcal{T}_n$-module $k$ on which $A \in \mathcal{T}_n$ acts as multiplication by its $(i, i)$ entry. The modules $k_1, \dots, k_n$ are simple, no two of them are isomorphic, and every simple left $\mathcal{T}_n$-module is isomorphic to one of them.
   - (iv) $\mathcal{T}_n$ is a semisimple ring exactly when $n = 1$.
2. (Quotients of the polynomial ring) Let $f \in k[X]$ be a nonzero polynomial with $\deg f \ge 1$ and $I = fk[X]$. The radical of $k[X]/I$ is the set of all $h + I$ such that every irreducible polynomial dividing $f$ divides $h$. The ring $k[X]/I$ is semisimple exactly when there is no irreducible polynomial $p$ with $p^2 \mid f$.
3. (Integers modulo $n$) For an integer $n \ge 2$, the radical of the ring $\mathbb{Z}_n$ of integers modulo $n$ is the set of all $[a]$ such that every prime dividing $n$ divides $a$. The ring $\mathbb{Z}_n$ is semisimple exactly when $n$ is squarefree.
4. (Rational numbers with odd denominator) Let $R$ be the set of all rational numbers of the form $a/b$ with $a$ an integer and $b$ an odd integer. $R$ is a subring of $\mathbb{Q}$, $\operatorname{Jac}(R) = 2R \ne \{0\}$, and $R/2R \cong \mathbb{Z}_2$. $\operatorname{Jac}(R)$ is not nilpotent, and $R$ does not satisfy the minimal condition as a left $R$-module.
5. (A submodule without a complement) In the left module $k^2$ on which $\mathcal{T}_2$ of (1) acts by the product of a matrix and a column, the set $ke_1$ of all columns with second entry $0$ is a submodule and has no complement. Hence $k^2$ is not a semisimple module.
:::

## 직관

근기를 구하는 방법은 늘 같습니다. 멱영 아이디얼 $N$을 하나 찾고, 그것으로 나눈 몫의 근기가 $\{0\}$인지 봅니다. 앞의 것은 $N$이 근기에 포함된다는 뜻이고, 뒤의 것은 근기가 $N$에 포함된다는 뜻입니다. (1), (2), (3)이 모두 이렇게 구해집니다.

(2)와 (3)은 나란합니다. $f$나 $n$에 같은 인수가 두 번 들어 있으면 멱영인 원소가 생기고, 그것이 반단순환이 되는 것을 막습니다. $\mathbb{Z}_6$은 반단순환이고 $\mathbb{Z}_4$는 아닙니다.

(4)는 멱영이 아닌 근기의 예입니다. 여기서는 근기를 구하는 데 멱영 아이디얼을 쓸 수 없어서 정의로 돌아갑니다. (5)는 근기가 $\{0\}$이 아니면 가군에서 무엇이 잘못되는지 보여 줍니다. $E_{1,2}$가 $e_2$를 $e_1$로 보내므로 $e_1$의 직선을 떼어 낼 수 없습니다.

## 증명

:::idea
$N$이 모든 원소가 멱영인 양쪽 아이디얼이면 $N \subseteq \operatorname{Jac}$이다. 근기가 $\{0\}$인 환으로 가는 전사 준동형의 핵은 근기를 포함한다.
:::

:::hint
(2)에서 $f$를 나누는 기약 다항식 $p$마다 체 $k[X]/pk[X]$로 가는 전사 준동형이 있다. $h$가 이런 $p$로 모두 나누어지면 $h$의 거듭제곱 가운데 $f$로 나누어지는 것이 있다.
:::

:::proof
다음 두 사실을 되풀이해 쓴다. (가) $N$이 환 $S$의 양쪽 아이디얼이고 모든 원소가 멱영이면 [[jacobson-radical|제이컵슨 근기]]의 (4)에 의해 $N \subseteq \operatorname{Jac}(S)$이다. (나) $\varphi : S \to S'$이 $1$을 $1$로 보내는 전사 환 준동형이고 $\operatorname{Jac}(S') = \{0\}$이면 [[radical-of-quotients-and-matrix-rings|몫환, 직곱, 행렬환의 근기]]의 (1)의 (i)에 의해 $\operatorname{Jac}(S) \subseteq \operatorname{Ker} \varphi$이다.

**1의 증명.** $A, B \in \mathcal{T}_n$이면 $(AB)_{i,j} = \sum_l a_{i,l}b_{l,j}$에서 $i \le l \le j$인 항만 남는다. 따라서 $AB \in \mathcal{T}_n$이고 $(AB)_{i,i} = a_{i,i}b_{i,i}$이다. 곧 $A$를 $(a_{1,1}, \dots, a_{n,n})$으로 보내는 함수 $\varphi : \mathcal{T}_n \to k \times \cdots \times k$는 전사인 $k$-대수 준동형이고 핵은 $\mathcal{N}_n$이다.

(ii) $j < i + m$이면 $(i, j)$ 성분이 $0$이라는 조건을 $(\ast_m)$이라 하자. $\mathcal{N}_n$의 원소는 $(\ast_1)$을 만족한다. $A$가 $(\ast_m)$을, $B$가 $(\ast_1)$을 만족하면 $a_{i,l}b_{l,j} \ne 0$일 때 $l \ge i + m$, $j \ge l + 1$이므로 $AB$는 $(\ast_{m+1})$을 만족한다. 따라서 $\mathcal{N}_n$의 원소 $n$개의 곱은 $(\ast_n)$을 만족하고, $j \le n < i + n$이므로 $O$이다. $n \ge 2$이면 $E_{1,2}E_{2,3} \cdots E_{n-1,n} = E_{1,n} \ne O$이다.

(i) (ii)와 (가)에 의해 $\mathcal{N}_n \subseteq \operatorname{Jac}(\mathcal{T}_n)$이다. 몫환 항목의 (3)과 제이컵슨 근기의 (5)의 (ii)에 의해 $\operatorname{Jac}(k \times \cdots \times k) = \{0\}$이므로 (나)에 의해 반대쪽 포함도 성립한다. $\varphi$가 동형 $\mathcal{T}_n/\mathcal{N}_n \cong k \times \cdots \times k$를 준다.

(iii) $\mathcal{T}_n$은 유한차원 $k$-대수이므로 왼쪽 가군으로 극소 조건을 갖는다. [[rings-with-the-minimal-condition|극소 조건과 근기]]의 (4)의 (i)에 의해 $\mathcal{T}_n$의 단순가군은 $\mathcal{T}_n/\mathcal{N}_n \cong k \times \cdots \times k$의 단순가군이다. 체 $k$ 위의 단순가군은 $1$차원 공간뿐이므로 단순가군의 (6)에 의해 $k_1, \dots, k_n$이 그 종류를 하나씩 모두 담는다.

(iv) [[radical-of-a-finite-dimensional-algebra|유한차원 대수의 근기]]의 (3)에 의해 $\mathcal{T}_n$이 반단순환인 것은 $\mathcal{N}_n = \{O\}$라는 것이고, 이것은 $n = 1$이라는 것이다.

**2의 증명.** $S = k[X]/I$는 [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (3)에 의해 유한차원 $k$-대수이고 $\deg f \ge 1$이므로 $\{0\}$이 아니다. [[factorization-into-irreducible-polynomials|기약 다항식으로의 분해]]의 (2)에 의해 $f = ch_1 \cdots h_m$이고 $c \ne 0$, $h_1, \dots, h_m$은 모닉 기약 다항식이며 $m \ge 1$이다. $f$를 나누는 기약 다항식은 [[unique-factorization-of-polynomials|체 위의 다항식의 유일 분해]]의 (3)에 의해 어떤 $h_i$의 상수배이다. $h_1, \dots, h_m$이 모두 $h$를 나누는 $h + I$ 전체의 집합을 $N$이라 하자. $h_i \mid f$이므로 이 조건은 대표 $h$에 상관없고, $N$은 $S$의 아이디얼이다.

$h + I \in N$이면 $f \mid h^m$이므로 $(h + I)^m = 0$이고, (가)에 의해 $N \subseteq \operatorname{Jac}(S)$이다. 각 $i$에서 $h + I$를 $h + h_ik[X]$로 보내는 함수는 $S$에서 $k[X]/h_ik[X]$로의 전사 환 준동형이다. [[irreducible-polynomial-and-maximal-ideal|기약 다항식과 극대 아이디얼]]의 (3)에 의해 $k[X]/h_ik[X]$는 체이므로 그 근기는 $\{0\}$이고, (나)에 의해 $h + I \in \operatorname{Jac}(S)$이면 $h_i \mid h$이다. 따라서 $\operatorname{Jac}(S) = N$이다.

유한차원 대수의 근기의 (3)에 의해 $S$가 반단순환인 것은 $N = \{0\}$이라는 것이다. $p$가 기약이고 $f = p^2g$이면 $h = pg$는 $f$를 나누는 모든 기약 다항식으로 나누어진다. $q \mid p^2g$이면 $q \mid p$이거나 $q \mid g$이기 때문이다(기약 다항식과 극대 아이디얼의 (5)). $\deg h < \deg f$이므로 $f \nmid h$이고 $N \ne \{0\}$이다. 거꾸로 그런 $p$가 없으면 $h_1, \dots, h_m$은 서로 다르다. $h + I \in N$이고 $h \ne 0$이면, 유일 분해의 (3)에 의해 $h$의 모닉 기약 다항식으로의 분해에는 서로 다른 $h_1, \dots, h_m$이 서로 다른 자리에 나타난다. 따라서 $h_1 \cdots h_m \mid h$이고 $f \mid h$이다. 곧 $N = \{0\}$이다.

**3의 증명.** [[fundamental-theorem-of-arithmetic|산술의 기본 정리]]에 의해 $n = p_1 \cdots p_m$이고 $p_1, \dots, p_m$은 소수이다. $n$을 나누는 소수는 이 가운데 하나이다. $p_1, \dots, p_m$이 모두 $a$를 나누는 $[a]$ 전체의 집합을 $N$이라 하자. $p_i \mid n$이므로 이 조건은 대표 $a$에 상관없고, $N$은 아이디얼이다. $[a] \in N$이면 $n \mid a^m$이므로 $[a]^m = [0]$이고 (가)에 의해 $N \subseteq \operatorname{Jac}(\mathbb{Z}_n)$이다. $[a]$를 $\mathbb{Z}_{p_i}$의 $[a]$로 보내는 함수는 전사 환 준동형이고 [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_{p_i}$는 체이므로, (나)에 의해 $\operatorname{Jac}(\mathbb{Z}_n) \subseteq N$이다.

$\mathbb{Z}_n$은 유한집합이므로 극소 조건을 갖고, 극소 조건과 근기 항목의 (3)에 의해 반단순환인 것은 $N = \{[0]\}$이라는 것이다. $p$가 소수이고 $n = p^2g$이면 $a = pg$는 $n$을 나누는 모든 소수로 나누어지고 $0 < a < n$이므로 $[a] \ne [0]$이다. $n$이 제곱 인수가 없는 수이면 $p_1, \dots, p_m$은 서로 다르다. 서로 다른 소수로 이루어진 두 곱 $p_1 \cdots p_{i}$와 $p_{i+1}$은 서로소이므로, 모든 $p_i$가 $a$를 나누면 [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]를 차례로 써서 $n \mid a$를 얻는다. 곧 $N = \{[0]\}$이다.

**4의 증명.** 홀수의 곱은 홀수이므로 $R$은 $1$을 품는 $\mathbb{Q}$의 부분환이다. $a/b = c/d$이고 $b, d$가 홀수이면 $ad = bc$이므로 $a$가 짝수인 것은 $c$가 짝수인 것과 같다. 따라서 $a/b$를 $[a] \in \mathbb{Z}_2$로 보내는 함수가 정해지고, $a/b + c/d = (ad + bc)/(bd)$, $(a/b)(c/d) = ac/(bd)$이므로 이것은 전사 환 준동형이다. 핵은 $a$가 짝수인 $a/b$ 전체, 곧 $2R$이다. 따라서 $R/2R \cong \mathbb{Z}_2$이고, (나)에 의해 $\operatorname{Jac}(R) \subseteq 2R$이다. 거꾸로 $x \in 2R$이면 $1 - x = (b - a)/b$이고 $a$는 짝수, $b$는 홀수이므로 $b - a$는 홀수이다. 따라서 $1 - x$의 역수 $b/(b - a)$가 $R$에 속하고, $1 - x$는 $R$의 가역원이다. 제이컵슨 근기의 (2)의 (ii)에 의해 $2R \subseteq \operatorname{Jac}(R)$이다.

$2 \in \operatorname{Jac}(R)$이고 모든 자연수 $m$에서 $2^m \ne 0$이므로 $\operatorname{Jac}(R)$은 멱영이 아니다. 극소 조건과 근기 항목의 (1)의 (i)에 의해 $R$은 극소 조건을 갖지 않는다.

**5의 증명.** $A \in \mathcal{T}_2$이면 $Ae_1 = a_{1,1}e_1$이므로 $ke_1$은 부분가군이다. $K$가 $ke_1 \cap K = \{0\}$이고 $ke_1 + K = k^2$인 부분가군이라 하자. $k^2 \ne ke_1$이므로 둘째 성분이 $b \ne 0$인 $v \in K$가 있다. $E_{1,2}v = be_1 \in K$이므로 $be_1 \in ke_1 \cap K$이고, 이것은 모순이다. 반단순가군의 (2)에 의해 $k^2$은 반단순가군이 아니다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_{12}$와 $\mathbb{Z}_{30}$]
$12$를 나누는 소수는 $2$와 $3$이므로 $\operatorname{Jac}(\mathbb{Z}_{12}) = \{[0], [6]\}$입니다. $[6][6] = [36] = [0]$입니다. $30 = 2 \cdot 3 \cdot 5$는 제곱 인수가 없는 수이므로 $\mathbb{Z}_{30}$은 반단순환이고 근기는 $\{[0]\}$입니다.
:::

:::example[$\mathcal{T}_3$의 근기의 거듭제곱]
$\mathcal{N}_3$의 원소 둘의 곱은 $(1, 3)$ 성분 말고는 모두 $0$입니다. 그래서 $\mathcal{N}_3$, $\mathcal{N}_3^2$, $\mathcal{N}_3^3$의 차원은 차례로 $3$, $1$, $0$이고, $\dim_k \mathcal{T}_3 = 6 = 3 + (1 + 1 + 1)$입니다.
:::

:::counterexample[$k^2$은 $\mathcal{T}_2$ 위에서 하나의 원소로 생성되지만 단순가군이 아니다]
$\mathcal{T}_2e_2 = k^2$입니다. $E_{2,2}e_2 = e_2$이고 $E_{1,2}e_2 = e_1$이기 때문입니다. 그러나 $\mathcal{T}_2e_1 = ke_1 \ne k^2$입니다. 단순가군이려면 $0$이 아닌 모든 원소가 전체를 생성해야 합니다.
:::

## 확인 질문

:::check[$\mathbb{R}[X]/(X^4 - 1)\mathbb{R}[X]$는 반단순환인가?]
그렇습니다. $X^4 - 1 = (X - 1)(X + 1)(X^2 + 1)$이고 세 인수는 $\mathbb{R}$ 위에서 기약이며 서로 다릅니다. $\operatorname{char} k = 2$이면 $X^4 - 1 = (X - 1)^4$이므로 $k[X]/(X^4 - 1)k[X]$는 반단순환이 아닙니다.
:::

:::check[$k^2$에서 $ke_2$는 $\mathcal{T}_2$-부분가군인가?]
아닙니다. $E_{1,2}e_2 = e_1$은 $ke_2$에 속하지 않습니다. 그래서 벡터공간으로는 $ke_1$의 여공간이지만 여가군은 아닙니다.
:::
