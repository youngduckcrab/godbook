---
title: 유리 표준형과 조르당 표준형
title_en: Rational and Jordan Normal Forms
aliases: [체 위의 조르당 표준형, 기본 인자와 조르당 블록, Jordan normal form over a field, elementary divisors and Jordan blocks]
kind: theorem
field: ring-theory
msc: ["15A21", "13C05"]
level: undergrad
summary: 체 F 위에서 조르당 블록 J_e(λ) 가 정하는 F[X]-가군은 F[X]/(X − λ)^e 와 동형이다. 그래서 조르당 행렬이 정하는 가군의 기본 인자는 블록마다의 (X − λ)^e 이고, 정사각행렬이 조르당 행렬과 닮은 것은 특성다항식이 일차식의 곱일 때, 곧 기본 인자의 기약 인수가 모두 일차일 때이다. 두 조르당 행렬이 닮은 것은 대각성분과 크기마다 블록의 개수가 같을 때이며, 실수의 경우 선형대수 4 강의의 조르당 표준형과 같은 판정이다.
requires: [set, function, finite-set, number-of-elements-is-unique, mathematical-induction, ring, field, integral-domain, ideal, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, irreducible-polynomial, divisibility-in-integral-domains, principal-ideal-domain, euclidean-domain, finite-products-in-a-commutative-ring, order-properties-of-reals, ring-examples, integers-modulo-n, finite-integral-domain-is-a-field, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, vector-space-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, determinant-over-a-commutative-ring, matrix-with-linear-polynomial-entries, characteristic-polynomial-over-a-field, jordan-block-over-a-ring, complex-jordan-normal-form, split-characteristic-polynomial, jordan-form-uniqueness-and-similarity, polynomial-of-linear-map-over-a-field, basis-of-quotient-of-polynomial-ring, companion-matrix, module, module-homomorphism, quotient-module, direct-sum-of-modules, structure-theorem-invariant-factor-form, counting-invariants-of-modules, uniqueness-of-invariant-factors-of-modules, elementary-divisors-of-modules, module-of-a-linear-map, similarity-and-isomorphism-of-modules, characteristic-matrix-presents-the-module, invariant-factors-and-minimal-polynomial, rational-canonical-form]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Canonical Forms 장, Jordan Canonical Form 절, Example 'Companion Matrix and Jordan Blocks'(compantion-matrix-and-jordan-blocks), source/main.ptx:18377–18411; 그 뒤의 remark, 18415–18417; Definition 'Jordan Block'(def-jordan-block), 18421–18429; 그 뒤의 remark, 18434–18436; Theorem 'Jordan Canonical Form'(thm-jcf), 18440–18474; 그 뒤의 warning, 18479–18484; remark, 18486–18489; Corollary 'JCF Exists if CharPoly Factors Linearly'(cor-jcf-exists-if-charpoly-factors-linearly), 18493–18496; Example 'Finding JCF'(exe-finding-jcf), 18501–18523; Qualifying Exams 부록, January 2023 절, Problem 6, 23899–23900; May 2021 절, Problem 6, 25489–25583; May 2018 절, Problem 6, 28354–28356; January 2020 절, Problem 6, 26988–27038; January 2017 절, Problem 9, 29158–29206; January 2016 절, Problem 7, 29967–30014. Jordan Canonical Form 절, Theorem 'Diagonalizable Characterization'(thm-diagonalizable-thm), 18537–18587"
    checked: original
    note: "(1)은 출처 Example 'Companion Matrix and Jordan Blocks'(main.ptx:18377–18411)가 V = ℚ[x]/(x − 2)^3 에서 기저 B' = {1, x − 2, (x − 2)^2} 를 잡아 x 곱하기 사상의 행렬을 J_3(2) 로 얻는 것을 일반 λ, e 와 일반 체에서 진술한 것이다. 출처의 Definition 'Jordan Block'(18425–18429)은 1 을 대각선 바로 아래에 두고, 출처의 remark(18417)는 기저를 {(x − 2)^2, x − 2, 1} 의 차례로 잡으면 J_3(2) 의 전치가 나온다고 적는다. 이 항목의 기저 u_k = (X − λ)^{e−k} + I 는 그 거꾸로 된 차례이고, 1 이 대각선 바로 위에 오는 이 사이트의 J_e(λ) 를 준다. remark(18436)는 저자가 따르는 교재가 조르당 블록을 출처 정의의 전치로 정의한다고 적는다. (2)와 (3)의 (ㄷ)에서 (ㄱ)은 출처 Theorem 'Jordan Canonical Form'(18444–18451)의 존재 부분과 증명(18462–18470)의 '성분마다 기저를 잡아 차례로 늘어놓기'에 해당한다. 그 진술은 블록을 J_{e_1}(r_1) ⊕ ⋯ ⊕ J_{e_s}(r_s) 로 적은 줄 수식(18447)과 J_{e_m}(r_m) 으로 끝나는 행렬(18448)과 기본 인자 (x − r_m)^{e^m}(18450)으로 첨수 s 와 m 을 섞어 적는다. 출처의 증명(18463–18465)은 특성다항식이 일차식의 곱이면 불변 인자가 (x − r)^e 꼴의 곱이고 기본 인자도 그렇다고 적으며, 이 항목의 (3)의 (ㄴ)에서 (ㄷ)은 이것을 F[X] 의 기약원이 소원이라는 것으로 증명한다. 출처의 진술의 'unique up to ordering of the Jordan Blocks'(18451)와 그 증명(18474)이 (4)에 해당한다. 출처 warning(18479–18484)은 아래삼각행렬로 나타나는 연산자의 특성다항식이 일차식의 곱이라고 적는데, 이 항목의 (3)의 (ㄱ)에서 (ㄴ)이 이 사이트의 조르당 행렬(위삼각행렬)에 대한 같은 사실을 쓴다. Corollary 'JCF Exists if CharPoly Factors Linearly'(18496)는 (3)의 (ㄴ)에서 (ㄱ)과 (4)를 행렬로 진술한 것이다. 예 '제곱이 단위행렬인 3 × 3 행렬의 조르당 행렬'은 출처 Example 'Finding JCF'(18501–18523)와 같은 행렬과 같은 결론 diag(1, 1, −1) 이다. 출처는 x^2 − 1 의 몫을 Sunzi Remainder Theorem 으로 쪼개고(18515–18517), 이 예는 기본 인자 꼴의 (5)의 이어 붙이기를 쓴다. 출처 부록 Qualifying Exams 에도 같은 계산이 있다. January 2023 Problem 6 은 B = J_1(2) ⊕ J_1(2) ⊕ J_2(2) 의 기본 인자를 블록에서 (x − 2), (x − 2), (x − 2)^2 로 읽어(23899) (2)와 같은 일을 하고, May 2021 Problem 6 은 특성다항식이 서로 다른 일차식의 곱인 사상의 조르당 표준형을 1 × 1 블록으로 읽으며(25549–25551), May 2018 Problem 6 은 기본 인자 −x 와 (x + 1)^2 에서 조르당 표준형 J_1(0) ⊕ J_2(−1) 을 적는다(28354–28356). 확인 질문 '대각행렬과 닮은 것은 기본 인자가 어떤 꼴일 때인가?'는 출처 Theorem 'Diagonalizable Characterization'(18537–18587)의 동치 가운데 대각화가능한 것과 모든 기본 인자가 x − r 꼴인 것의 동치와 같은 사실이고, 부록 January 2017 Problem 9 와 January 2016 Problem 7 은 최소다항식이 서로 다른 일차식의 곱인 것으로 대각화가능을 판정하라는 같은 발상의 문제이다. 확인 질문 'J_e(λ)의 최소다항식은 무엇인가?'는 부록 January 2020 Problem 6(26988–27038)이 J_{2n}(0) 의 최소다항식을 묻는 것과 같은 발상이고, May 2021 Problem 6 의 둘째 풀이(25563–25584)는 최소다항식 x^n 이 불변 인자 하나뿐이라 조르당 블록 하나로 읽는다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$F$가 [[field|체]]이고 $n$이 자연수라 하자. 다항식환 $F[X]$, 나누어떨어짐 $g \mid h$는 [[polynomial-ring|다항식환]]의 것이고, 차수와 모닉은 [[degree-of-a-polynomial|다항식의 차수]], 근은 [[evaluation-homomorphism|대입 준동형]], 기약원과 연관원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다. [[euclidean-domain|유클리드 정역]]의 (3)에 의해 $F[X]$는 유클리드 정역이다. 행렬, $F^n$, $e_k$는 [[matrix-over-a-ring|환 위의 행렬]]의 것, 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], 특성다항식 $\det(A - XI_n)$은 [[characteristic-polynomial-over-a-field|체 위의 특성다항식]], 기저에 관한 행렬 $[T]_{\mathcal{B}}$와 닮음은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다. 조르당 블록 $J_p(\lambda)$, 조르당 행렬, 첨수 $s_k$는 [[jordan-block-over-a-ring|환 위의 조르당 블록]]의 것이고, 블록 대각행렬은 [[rational-canonical-form|유리 표준형]]의 것이다. 몫환 $F[X]/I$와 그 위의 $\mu_X$는 [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 것, 동반행렬 $C_f$는 [[companion-matrix|체 위의 동반행렬]]의 것이다. 가군 $F^n_A$와 $\xi_M$은 [[module-of-a-linear-map|선형사상이 정하는 가군]]의 것, $\cong$은 [[module-homomorphism|가군 준동형]]의 것, 직합은 [[direct-sum-of-modules|가군의 유한 직합]]의 것, $\mathcal{Z}(d; r)$은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 것이다. 셈 불변량 $\beta_{p,k}$는 [[counting-invariants-of-modules|가군의 셈 불변량]]의 것, 기본 인자의 열과 $q_i \sim p$는 [[elementary-divisors-of-modules|기본 인자 꼴]]의 것이고, 원소의 개수 $|\cdot|$는 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이다. $A \in M_{n \times n}(F)$에 대한 $f_1, \dots, f_s$는 [[invariant-factors-and-minimal-polynomial|불변 인자와 특성다항식·최소다항식]]의 것이다.

1. (조르당 블록의 가군) $\lambda \in F$이고 $e$가 자연수이며 $I = (X - \lambda)^eF[X]$라 하자. $(X - \lambda)^e$는 차수가 $e$인 모닉 다항식이다. $1 \le k \le e$에서 $u_k = (X - \lambda)^{e-k} + I$로 두면 $u_1, \dots, u_e$는 $F[X]/I$의 기저이고, $\mu_X(u_1) = \lambda u_1$, $2 \le k \le e$에서 $\mu_X(u_k) = u_{k-1} + \lambda u_k$이며, $[\mu_X]_u = J_e(\lambda)$이다. 따라서 $F^e_{J_e(\lambda)} \cong F[X]/(X - \lambda)^eF[X]$이고, $J_e(\lambda)$는 $C_{(X - \lambda)^e}$와 닮았다.
2. (조르당 행렬의 기본 인자) $M$이 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$($\lambda_k \in F$)인 $n \times n$ 조르당 행렬이라 하자. 그러면
   $$
   \begin{aligned}
   &F^n_M \\
   &\quad \cong \bigoplus_{k=1}^{r} F[X]/(X - \lambda_k)^{p_k}F[X]
   \end{aligned}
   $$
   이고, 각 $X - \lambda_k$는 기약원이며, $(X - \lambda_1)^{p_1}, \dots, (X - \lambda_r)^{p_r}$은 $F^n_M$의 기본 인자의 열이다. $F^n_M$의 자유 계수는 $0$이고, 모든 $\mu \in F$와 자연수 $k$에서
   $$
   \begin{aligned}
   &|\{i \le r : \lambda_i = \mu,\ p_i \ge k\}| \\
   &\quad = \beta_{X-\mu,k}(F^n_M)
   \end{aligned}
   $$
   이다. 여기서 $i$는 $1$ 이상인 정수이다.
3. (조르당 행렬과 닮을 조건) $A \in M_{n \times n}(F)$라 하자. 다음 세 조건은 서로 동치이다.
   - (ㄱ) $\lambda_k \in F$로 정한 어떤 조르당 행렬과 $A$가 닮았다.
   - (ㄴ) $\det(A - XI_n) = (c_1 - X) \cdots (c_n - X)$인 $F$의 원소의 열 $c_1, \dots, c_n$이 있다.
   - (ㄷ) $F^n_A$의 기본 인자의 열 $q_1^{e_1}, \dots, q_m^{e_m}$으로서 모든 $q_i$의 차수가 $1$인 것이 있다.

   (ㄷ)의 열에서 $q_i$와 연관원인 모닉 다항식을 $X - \mu_i$라 하면, $m \ge 1$이고 $e_1 + \cdots + e_m = n$이며 $A$는 블록이 차례로 $J_{e_1}(\mu_1), \dots, J_{e_m}(\mu_m)$인 조르당 행렬과 닮았다.
4. (조르당 행렬의 닮음) $M$, $M'$이 각각 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$와 $J_{p'_1}(\lambda'_1), \dots, J_{p'_{r'}}(\lambda'_{r'})$인 $n \times n$ 조르당 행렬이라 하자($\lambda_k, \lambda'_k \in F$). $M$과 $M'$이 닮은 것은 정확히 모든 $\mu \in F$와 자연수 $k$에서
   $$
   \begin{aligned}
   &|\{i \le r : \lambda_i = \mu,\ p_i \ge k\}| \\
   &\quad = |\{i \le r' : \lambda'_i = \mu,\ p'_i \ge k\}|
   \end{aligned}
   $$
   일 때이다. 특히 $A$가 (3)의 조건을 만족하면, $A$와 닮은 조르당 행렬에서 대각성분이 $\mu$이고 크기가 $k$ 이상인 블록의 개수는 $\beta_{X-\mu,k}(F^n_A)$이고, $A$로 정해진다.
5. (실수의 경우) $F = \mathbb{R}$이라 하자. 이 항목의 조르당 행렬은 환 위의 조르당 블록의 (7)에 의해 [[jordan-block|조르당 블록과 조르당 행렬]]의 조르당 행렬과 같다. (3)의 (ㄱ)은 정확히 $A$의 특성다항식 $p_A$가 [[split-characteristic-polynomial|완전히 인수분해될]] 때 성립한다. 또 (4)의 조건은 [[jordan-form-uniqueness-and-similarity|조르당 표준형의 유일성과 닮음]]의 (7)의 조건과 동치이다. 둘 다 $M$과 $M'$이 닮았다는 것과 동치이기 때문이다.
:::

:::english
Let $F$ be a field and $n$ a natural number. The polynomial ring $F[X]$, divisibility, degree, monic polynomials, roots, irreducible elements and associates are those of the corresponding entries; by (3) of the entry on Euclidean domains, $F[X]$ is a Euclidean domain. Matrices, $F^n$, $e_k$, determinants, the characteristic polynomial $\det(A - XI_n)$, $[T]_{\mathcal{B}}$ and similarity are those of the entries over a ring or a field. Jordan blocks $J_p(\lambda)$, Jordan matrices and the positions $s_k$ are those of the entry on Jordan blocks over a ring, and block diagonal matrices are those of the entry on rational canonical forms. The quotient $F[X]/I$ and $\mu_X$, the companion matrix $C_f$, the modules $F^n_A$ and $\xi_M$, $\cong$, direct sums, $\mathcal{Z}(d; r)$, the counting invariants $\beta_{p,k}$, sequences of elementary divisors and $q_i \sim p$, and the number of elements $|\cdot|$ are those of the corresponding entries. For $A \in M_{n \times n}(F)$, $f_1, \dots, f_s$ is that of the entry on invariant factors and characteristic and minimal polynomials.

1. (The module of a Jordan block) Let $\lambda \in F$, $e$ a natural number and $I = (X - \lambda)^eF[X]$. Then $(X - \lambda)^e$ is a monic polynomial of degree $e$. Putting $u_k = (X - \lambda)^{e-k} + I$ for $1 \le k \le e$, the sequence $u_1, \dots, u_e$ is a basis of $F[X]/I$, $\mu_X(u_1) = \lambda u_1$, $\mu_X(u_k) = u_{k-1} + \lambda u_k$ for $2 \le k \le e$, and $[\mu_X]_u = J_e(\lambda)$. Hence $F^e_{J_e(\lambda)} \cong F[X]/(X - \lambda)^eF[X]$, and $J_e(\lambda)$ is similar to $C_{(X - \lambda)^e}$.
2. (Elementary divisors of a Jordan matrix) Let $M$ be the $n \times n$ Jordan matrix with blocks $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$ ($\lambda_k \in F$). Then
   $$
   \begin{aligned}
   &F^n_M \\
   &\quad \cong \bigoplus_{k=1}^{r} F[X]/(X - \lambda_k)^{p_k}F[X],
   \end{aligned}
   $$
   each $X - \lambda_k$ is irreducible, and $(X - \lambda_1)^{p_1}, \dots, (X - \lambda_r)^{p_r}$ is a sequence of elementary divisors of $F^n_M$. The free rank of $F^n_M$ is $0$, and for every $\mu \in F$ and natural number $k$,
   $$
   \begin{aligned}
   &|\{i \le r : \lambda_i = \mu,\ p_i \ge k\}| \\
   &\quad = \beta_{X-\mu,k}(F^n_M),
   \end{aligned}
   $$
   where $i$ ranges over integers $\ge 1$.
3. (When a matrix is similar to a Jordan matrix) Let $A \in M_{n \times n}(F)$. The following three conditions are equivalent.
   - (ㄱ) $A$ is similar to some Jordan matrix with $\lambda_k \in F$.
   - (ㄴ) There is a sequence $c_1, \dots, c_n$ of elements of $F$ with $\det(A - XI_n) = (c_1 - X) \cdots (c_n - X)$.
   - (ㄷ) $F^n_A$ has a sequence of elementary divisors $q_1^{e_1}, \dots, q_m^{e_m}$ in which every $q_i$ has degree $1$.

   If, in the sequence of (ㄷ), $X - \mu_i$ is the monic polynomial associate to $q_i$, then $m \ge 1$, $e_1 + \cdots + e_m = n$, and $A$ is similar to the Jordan matrix with blocks $J_{e_1}(\mu_1), \dots, J_{e_m}(\mu_m)$.
4. (Similarity of Jordan matrices) Let $M$, $M'$ be the $n \times n$ Jordan matrices with blocks $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$ and $J_{p'_1}(\lambda'_1), \dots, J_{p'_{r'}}(\lambda'_{r'})$ respectively ($\lambda_k, \lambda'_k \in F$). Then $M$ and $M'$ are similar exactly when, for every $\mu \in F$ and natural number $k$,
   $$
   \begin{aligned}
   &|\{i \le r : \lambda_i = \mu,\ p_i \ge k\}| \\
   &\quad = |\{i \le r' : \lambda'_i = \mu,\ p'_i \ge k\}|.
   \end{aligned}
   $$
   In particular, if $A$ satisfies the conditions of (3), then in any Jordan matrix similar to $A$ the number of blocks with diagonal entry $\mu$ and size at least $k$ is $\beta_{X-\mu,k}(F^n_A)$, which is determined by $A$.
5. (The real case) Let $F = \mathbb{R}$. By (7) of the entry on Jordan blocks over a ring, the Jordan matrices of this entry are those of the entry on Jordan blocks and Jordan matrices. Condition (ㄱ) of (3) holds exactly when the characteristic polynomial $p_A$ of $A$ splits completely. Moreover the condition of (4) is equivalent to the condition of (7) of the entry on uniqueness of the Jordan form and similarity, since both are equivalent to $M$ and $M'$ being similar.
:::

## 직관

조르당 블록 $J_e(\lambda)$는 몫 $F[X]/(X - \lambda)^e$에서 $X$를 곱하는 사상을 기저 $(X - \lambda)^{e-1}, \dots, X - \lambda, 1$로 적은 행렬입니다((1)). $X$를 곱하는 것은 $\lambda$를 곱하고 $X - \lambda$를 한 번 더 곱해 더하는 것이고, $X - \lambda$를 곱하면 기저의 한 벡터가 바로 앞 벡터로 옮겨 가며 첫 벡터는 $(X - \lambda)^e \equiv 0$이 되기 때문입니다. 같은 가군을 호너 기저로 적으면 동반행렬 $C_{(X - \lambda)^e}$가 나오므로 두 행렬은 닮습니다.

그래서 조르당 행렬은 기본 인자 꼴 $\bigoplus F[X]/(X - \lambda_k)^{p_k}$의 행렬이고((2)), 블록 하나가 기본 인자 하나입니다. 유리 표준형이 불변 인자 꼴을 행렬로 옮긴 것이라면 조르당 표준형은 기본 인자 꼴을 옮긴 것입니다. 다만 기본 인자의 기약 인수가 일차식이어야 블록이 조르당 블록이 됩니다. 그것은 특성다항식이 일차식의 곱으로 갈라지는 것과 같습니다((3)). 실수 위의 $X^2 + 1$처럼 갈라지지 않는 인수가 있으면 조르당 행렬과 닮을 수 없고, 그때도 유리 표준형은 있습니다.

## 증명

:::idea
(1)은 다항식 $(X - \lambda)^{e-k}$들이 일차독립임을 차수로 보이고 $X = (X - \lambda) + \lambda$로 $\mu_X$의 값을 계산한다. (2)는 (1)의 기저를 [[rational-canonical-form|유리 표준형]]의 (2)에 넣는다. (3)에서 (ㄱ)에서 (ㄴ)은 조르당 행렬의 특성다항식, (ㄴ)에서 (ㄷ)은 기약원이 소원이라는 것, (ㄷ)에서 (ㄱ)은 (2)를 거꾸로 읽은 것이다. (4)는 기본 인자의 셈으로 하는 동형 판정이다.
:::

:::hint
$\sum_{k} a_k (X - \lambda)^{e-k}$가 $(X - \lambda)^e$의 배수이면, 계수가 $0$이 아닌 가장 작은 $k$의 항이 그 다항식의 차수를 정한다. 그 차수는 $e$보다 작다.
:::

:::proof
**쓰는 사실.** "조르당의 (n)", "기저 행렬의 (n)", "닮음의 (n)", "가군의 (n)", "기본 인자의 (n)", "불변 인자의 (n)", "유리의 (n)", "주 아이디얼의 (n)"은 차례로 [[jordan-block-over-a-ring|환 위의 조르당 블록]], [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]], [[similarity-and-isomorphism-of-modules|닮음과 가군의 동형]], [[module-of-a-linear-map|선형사상이 정하는 가군]], [[elementary-divisors-of-modules|기본 인자 꼴]], [[invariant-factors-and-minimal-polynomial|불변 인자와 특성다항식·최소다항식]], [[rational-canonical-form|유리 표준형]], [[principal-ideal-domain|주 아이디얼 정역]]의 (n)이다. 차수에 관한 사실은 [[degree-of-a-polynomial|다항식의 차수]]의 것이고, 특히 그 (6)에 의해 영이 아닌 두 다항식의 곱의 차수는 차수의 합이며, (7)에 의해 $F[X]$의 가역원은 정확히 영이 아닌 상수 다항식이다. $\cong$의 추이성은 [[module-homomorphism|가군 준동형]]의 (4)의 (iii)이다. 모닉인 두 연관원은 같다는 것은 주 아이디얼의 (3)이고, 따라서 $X - \lambda$와 $X - \mu$가 연관원인 것은 정확히 $\lambda = \mu$일 때이다([[polynomial-ring|다항식환]]의 (5)의 (iii)으로 상수항을 비교한다).

**1의 증명.** $X - \lambda$는 차수가 $1$인 모닉 다항식이므로(차수의 (2)) 차수의 (5)와 [[mathematical-induction|수학적 귀납법]]에 의해 $(X - \lambda)^j$는 차수가 $j$인 모닉 다항식이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (2)). 특히 $(X - \lambda)^e$는 차수가 $e$인 모닉 다항식이고, [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (3)에 의해 $F[X]/I$는 차원이 $e$인 벡터공간이다.

일차독립: $a_1, \dots, a_e \in F$이고 $\sum_{k=1}^{e} a_k u_k = 0$이라 하자. 몫환의 기저의 (1)의 연산에 의해 $g = \sum_{k=1}^{e} a_k (X - \lambda)^{e-k}$는 $I$에 속한다. $a_k$가 모두 $0$은 아니라고 하고, $a_k \ne 0$인 가장 작은 $k$를 $k_0$이라 하자. $a_{k_0}(X - \lambda)^{e-k_0}$은 차수가 $e - k_0$이고, $k > k_0$인 나머지 항은 $0$이거나 차수가 $e - k_0$보다 작으므로 차수의 (3)에 의해 $g \ne 0$이고 $\deg g = e - k_0 \le e - 1$이다. 한편 $g \in I$이므로 $g = (X - \lambda)^e h$이고 $g \ne 0$이라 $h \ne 0$이며, 차수의 (6)에 의해 $\deg g \ge e$이다. 이것은 어긋나므로 모든 $a_k$가 $0$이다. 길이가 차원과 같은 일차독립인 열이므로 [[basis-extension-over-a-field|체 위의 기저의 확장]]의 (3)에 의해 $u_1, \dots, u_e$는 기저이다.

값: $X(X - \lambda)^{e-k} = (X - \lambda)^{e-k+1} + \lambda (X - \lambda)^{e-k}$이다. $k = 1$이면 첫 항 $(X - \lambda)^e$가 $I$에 속하므로 $\mu_X(u_1) = \lambda u_1$이고, $k \ge 2$이면 첫 항이 $(X - \lambda)^{e-(k-1)}$이므로 $\mu_X(u_k) = u_{k-1} + \lambda u_k$이다. 기저 행렬의 (1), (2)에 의해 $[\mu_X]_u$의 첫째 열은 $\lambda e_1$이고 $k$번째 열은 $e_{k-1} + \lambda e_k$이며, 조르당의 (2)의 (iii)에 의해 이것은 $J_e(\lambda)$의 열이다. 열이 모두 같으므로 $[\mu_X]_u = J_e(\lambda)$이다. 가군의 (3)의 (ii)에 의해 $\kappa$를 따라 본 $F[X]$-가군 $F[X]/I$는 몫환의 벡터공간이고 $\xi_{F[X]/I} = \mu_X$이므로, 닮음의 (4)의 (iv)에 의해 $F[X]/I \cong F^e_{J_e(\lambda)}$이다. 닮음의 (5)를 $f = (X - \lambda)^e$에 쓰면 $J_e(\lambda)$는 $C_{(X - \lambda)^e}$와 닮았다.

**2의 증명.** $M_k = F[X]/(X - \lambda_k)^{p_k}F[X]$로 두고, $M_k$에 (1)의 기저를 잡자. (1)에 의해 그 기저에 관한 $\xi_{M_k} = \mu_X$의 행렬은 $J_{p_k}(\lambda_k)$이다. 유리의 (2)의 (iii)에 의해 $\bigoplus_{k=1}^{r} M_k \cong F^n_D$이고, $D$는 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 블록 대각행렬이며, 유리의 (1)의 (iii)에 의해 $D = M$이다. 그래서 첫 동형이 나온다. 각 $X - \lambda_k$는 차수가 $1$이므로 [[irreducible-polynomial|기약 다항식]]의 (3)의 (ii)와 (1)에 의해 기약원이다. 첫 동형의 오른쪽은 구조 정리의 꼴의 정의에서 $\mathcal{Z}(c; 0)$, $c_k = (X - \lambda_k)^{p_k}$이므로 기본 인자의 (3)의 정의에 의해 $c$는 기본 인자의 열이다. 기본 인자의 (4)에 의해 자유 계수는 $0$이고, $|\{i \le r : q_i \sim X - \mu,\ p_i \ge k\}| = \beta_{X-\mu,k}(F^n_M)$이다. 쓰는 사실에 의해 $q_i = X - \lambda_i \sim X - \mu$인 것은 정확히 $\lambda_i = \mu$일 때이다.

**3의 증명.** (ㄱ)에서 (ㄴ): $A$가 블록이 $J_{p_k}(\lambda_k)$인 조르당 행렬 $M$과 닮았다고 하자. [[characteristic-matrix-presents-the-module|특성행렬이 제시하는 가군]]의 (3)에 의해 $\det(A - XI_n) = \det(M - XI_n)$이고, [[complex-jordan-normal-form|복소 조르당 표준형]]의 (2)의 (i)에 의해 이것은 $(\lambda_1 - X)^{p_1} \cdots (\lambda_r - X)^{p_r}$이다. 조르당의 (1)의 (iii)을 $b_{k,j} = \lambda_k - X$에 쓰면 이 곱은 $(\delta_1 - X) \cdots (\delta_n - X)$이다. 여기서 $\delta$는 조르당 행렬의 정의의 대각성분의 열이다. 그래서 $c = \delta$로 (ㄴ)이다.

(ㄴ)에서 (ㄷ): 불변 인자의 (1)과 기본 인자의 (2)의 (i)에 의해 각 $f_i$의 소인수 꼴이 있고, 기본 인자의 (5)에 의해 그 거듭제곱들을 차례로 늘어놓은 열은 $F^n_A$의 기본 인자의 열이다. 그 열의 기약원 $q$는 어떤 $f_i$의 소인수 꼴에 나오므로, $f_i$와 연관원인 곱 $q_{i,1}^{e_{i,1}} \cdots$을 나누고([[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (2), (6)) 따라서 $f_i$를 나눈다([[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (4)). 불변 인자의 (3)에 의해 $f_i \mid f_1 \cdots f_s = (-1)^n\det(A - XI_n)$이고, $(-1)^n(-1)^n = 1$이므로 $q \mid \det(A - XI_n) = (c_1 - X) \cdots (c_n - X)$이다. 주 아이디얼의 (2), (6)에 의해 $q$는 소원이고, 주 아이디얼의 (7)에 의해 $q \mid c_l - X$인 $l$이 있다. $c_l - X = -(X - c_l)$은 차수가 $1$인 영이 아닌 다항식이므로 $c_l - X = qh$에서 $h \ne 0$이고 $\deg q + \deg h = 1$이다. $q$는 기약원이라 가역원이 아니고 영이 아니므로 $\deg q \ge 1$이다. 따라서 $\deg q = 1$이고 (ㄷ)이다.

(ㄷ)에서 (ㄱ)과 마지막 문장: 기본 인자의 (3)의 정의에 의해 $F^n_A \cong \mathcal{Z}(q_1^{e_1}, \dots, q_m^{e_m}; r)$이고, 기본 인자의 (4)에 의해 $r$는 자유 계수이므로 불변 인자의 (1)에 의해 $r = 0$이다. $q_i$의 최고차계수를 $a_i$라 하면 주 아이디얼의 (3)에 의해 $X - \mu_i = a_i^{-1}q_i$이고, 가환환의 유한 곱의 (6)에 의해 $q_i^{e_i} = a_i^{e_i}(X - \mu_i)^{e_i}$이다. $a_i^{e_i}$는 가역원이므로 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2)에 의해 $q_i^{e_i}F[X] = (X - \mu_i)^{e_i}F[X]$이고, 두 몫가군은 같다. 그래서
$$
F^n_A \cong \bigoplus_{i=1}^{m} F[X]/(X - \mu_i)^{e_i}F[X]
$$
이다. $m = 0$이면 오른쪽은 영가군이지만 $F^n$에는 $e_1 \ne 0$이 있으므로 $m \ge 1$이다. $n' = e_1 + \cdots + e_m$이고 $M'$이 블록이 차례로 $J_{e_1}(\mu_1), \dots, J_{e_m}(\mu_m)$인 $n' \times n'$ 조르당 행렬이면, (2)에 의해 위 직합은 $F^{n'}_{M'}$과 동형이다. 따라서 $F^n_A \cong F^{n'}_{M'}$이고, 닮음의 (4)의 (i)과 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $n = n'$이며, 닮음의 (3)에 의해 $A$와 $M'$은 닮았다.

**4의 증명.** $M$과 $M'$이 닮았으면 닮음의 (3)에 의해 $F^n_M \cong F^n_{M'}$이고, [[counting-invariants-of-modules|가군의 셈 불변량]]의 (3)에 의해 모든 $\beta_{X-\mu,k}$가 같으므로 (2)에 의해 두 개수가 같다. 거꾸로 두 개수가 늘 같다고 하자. (2)에 의해 $F^n_M$, $F^n_{M'}$은 자유 계수가 $0$이고 기본 인자의 열 $(X - \lambda_i)^{p_i}$, $(X - \lambda'_i)^{p'_i}$를 갖는다. $p$가 기약원이고 $k$가 자연수라 하자. 어떤 $\mu \in F$에서 $p \sim X - \mu$이면, 연관원은 동치관계이므로 $X - \lambda_i \sim p$인 것은 정확히 $X - \lambda_i \sim X - \mu$, 곧 $\lambda_i = \mu$일 때이고, $M'$에서도 같으므로 $q_i \sim p$이고 지수가 $k$ 이상인 $i$의 개수는 가정에 의해 두 쪽이 같다. 그런 $\mu$가 없으면 어떤 $X - \lambda_i$나 $X - \lambda'_i$도 $p$와 연관원이 아니므로 두 개수는 모두 $0$이다. 기본 인자의 (4)의 동형 판정에 의해 $F^n_M \cong F^n_{M'}$이고, 닮음의 (3)에 의해 $M$과 $M'$은 닮았다.

마지막 문장: $A$가 조르당 행렬 $M$과 닮았으면 닮음의 (3)에 의해 $F^n_A \cong F^n_M$이고, 셈 불변량의 (3)과 (2)에 의해 그 개수는 $\beta_{X-\mu,k}(F^n_M) = \beta_{X-\mu,k}(F^n_A)$이다.

**5의 증명.** 첫 문장은 조르당의 (7)이다. (3)의 (ㄱ)은 가역인 실행렬 $P$와 실수 $\lambda_k$로 정한 조르당 행렬 $M$으로 $A = P^{-1}MP$인 것이고, $Q = P^{-1}$로 두면 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (5)에 의해 $Q$는 가역이고 $A = QMQ^{-1}$이다. 거꾸로 그런 $Q$가 있으면 $P = Q^{-1}$로 (ㄱ)이다. 복소 조르당 표준형의 (4)의 (iii)에 의해 그런 $Q$, $M$이 있는 것은 정확히 $p_A$가 완전히 인수분해될 때이다. 마지막 문장은 (4)와 조르당 표준형의 유일성과 닮음의 (7)이 둘 다 $M$, $M'$의 닮음과 동치인 조건을 준다는 것이다. 여기서 [[matrix-over-a-ring|환 위의 행렬]]의 (7)과 기저 행렬의 (10)에 의해 실행렬과 닮음은 두 항목에서 같은 뜻이다.
:::

## 예시와 반례

:::example[제곱이 단위행렬인 3 × 3 행렬의 조르당 행렬]
$F = \mathbb{Q}$이고 $A = \begin{pmatrix} 1 & -1 & 1 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$이라 하자. $A^2 = I_3$이고 $A$는 $cI_3$ 꼴이 아니므로 $m_A = X^2 - 1$이고, 첫째 열 전개로 $\det(XI_3 - A) = (X - 1)(X^2 - 1)$입니다. [[invariant-factors-and-minimal-polynomial|불변 인자와 특성다항식·최소다항식]]의 (2), (3)과 $F[X]$가 정역이라는 것에 의해 $F^3_A$의 모닉 불변 인자는 $X - 1$, $X^2 - 1$입니다. 소인수 꼴은 $X - 1$과 $X^2 - 1 = (X - 1)(X + 1)$이고, $X - 1$과 $X + 1$은 서로 다른 모닉 일차식이라 연관원이 아닙니다. 기본 인자 꼴의 (5)에 의해 $X - 1, X - 1, X + 1$은 $F^3_A$의 기본 인자의 열이고, 기약 인수가 모두 일차이므로 (3)에 의해 $A$는 블록이 차례로 $J_1(1), J_1(1), J_1(-1)$인 조르당 행렬, 곧 $\operatorname{diag}(1, 1, -1)$과 닮았습니다([[jordan-block-over-a-ring|환 위의 조르당 블록]]의 (4)의 (ii)).
:::

:::counterexample[실수 위에서 조르당 행렬과 닮지 않은 2 × 2 행렬]
$F = \mathbb{R}$이고 $A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이라 하자. 첫째 열 전개로 $\det(A - XI_2) = X^2 + 1$입니다. (3)의 (ㄴ)처럼 $X^2 + 1 = (c_1 - X)(c_2 - X)$인 실수 $c_1$, $c_2$가 있다면 $c_1$을 대입해 $c_1c_1 + 1 \cdot 1 = 0$이 되고, [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iv)에 의해 $1 = 0$이 되어 어긋납니다. 따라서 $A$는 실수 $\lambda_k$로 정한 어떤 조르당 행렬과도 닮지 않았습니다. [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 체인 [[integers-modulo-n|법 n의 정수]] $\mathbb{Z}_2$에서 같은 성분을 읽은 행렬 $\begin{pmatrix} [0] & [1] \\ [1] & [0] \end{pmatrix}$은 $\det(A - XI_2) = X^2 + [1] = ([1] - X)([1] - X)$이므로 (3)에 의해 조르당 행렬과 닮았습니다. 조르당 행렬과 닮는지는 체에 달려 있습니다.
:::

## 확인 질문

:::check[J_e(λ)의 최소다항식은 무엇인가?]
$(X - \lambda)^e$입니다. (1)과 [[direct-sum-of-modules|가군의 유한 직합]]의 (2)에 의해 $F^e_{J_e(\lambda)} \cong \mathcal{Z}((X - \lambda)^e; 0)$이고, $(X - \lambda)^e$는 차수가 $e \ge 1$인 모닉 다항식이라 영이 아니고 가역원이 아니므로 이 열은 모닉 불변 인자의 열입니다. [[invariant-factors-and-minimal-polynomial|불변 인자와 특성다항식·최소다항식]]의 (2)에 의해 최소다항식은 그 마지막 항 $(X - \lambda)^e$입니다.
:::

:::check[대각행렬과 닮은 것은 기본 인자가 어떤 꼴일 때인가?]
기본 인자의 열의 항이 모두 일차식 $X - \mu$와 연관원일 때입니다. $A$가 대각행렬 $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$과 닮았다고 하자. $D$는 블록이 모두 $J_1(\lambda_k)$인 조르당 행렬이므로([[jordan-block-over-a-ring|환 위의 조르당 블록]]의 (4)의 (ii)) (2)에 의해 $X - \lambda_1, \dots, X - \lambda_n$은 $F^n_D$의 기본 인자의 열이고, $F^n_A \cong F^n_D$이므로([[similarity-and-isomorphism-of-modules|닮음과 가군의 동형]]의 (3)) $F^n_A$의 기본 인자의 열이기도 합니다. 거꾸로 기본 인자의 열의 항이 모두 일차식과 연관원이면, (3)의 마지막 문장에서 모든 $e_i = 1$이고 $q_i$의 차수가 $1$이므로 $A$는 블록이 모두 크기 $1$인 조르당 행렬, 곧 대각행렬과 닮았습니다.
:::
