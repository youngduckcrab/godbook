---
title: 여러 변수의 대입 준동형
title_en: Substitution in Several Variables
aliases: [여러 변수의 대입, 다항식의 영점, 여러 변수의 계수 사상, 다항식에 다항식 대입하기, evaluation of a multivariate polynomial, evaluation homomorphism, substitution, zero of a polynomial, coefficient map]
kind: proposition
field: ring-theory
msc: ["13"]
level: undergrad
summary: 부정원 n 개의 다항식에 길이 n 인 열을 대입한 값을 정하고, 대입이 환 준동형이라는 것, 계수를 환 준동형으로 옮기는 사상, 둘을 이은 준동형이 상수와 부정원의 상으로 하나로 정해진다는 것, 다항식에 다항식을 대입한 것의 값을 증명한다.
requires: [set, subset, function, function-composition, injective-surjective-bijective, inverse-function, finite-set, subset-of-finite-set, image-of-finite-set, exponent-vectors, ring, ring-homomorphism, ring-examples, integers-modulo-n, subring, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, polynomial-ring, evaluation-homomorphism, polynomial-ring-in-several-variables]
sources:
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "4.2.5 Evaluation, aka substitution for multivariate polynomials, Definition 4.2.10 (p.327), Theorem 4.2.11 과 그 증명 (p.327–329), Exercise 4.2.1 (p.329); 4.2.10 Polynomials commute with algebra morphisms, Proposition 4.2.19 (pp.334–335); 4.2.11 Associativity of substitution, Theorem 4.2.21, Exercise 4.2.3 (p.336); 4.3.3 Roots, Exercise 4.3.10, 4.3.11 (p.351)"
    checked: original
    note: "출처는 R-대수 A 의 서로 교환되는 원소 a₁, …, a_n 을 대입한 p(a₁, …, a_n) 을 정하고, 대입이 R-대수 준동형임을 보인다. 증명은 곱을 지키는 것을 단항식에서만 확인하는 길(Lemma 4.2.9)이다. 이 항목은 가환환 S 와 환 준동형 φ : R → S 로 진술하고, 곱은 유한 합의 곱을 곱집합 위의 합으로 바꾸어 직접 계산한다. p(x₁, …, x_n) = p 라는 것은 출처의 Definition 4.2.10 뒤의 문단에 있다. 확인 질문의 두 부정원을 맞바꾸는 대입은 Exercise 4.2.1 의 f(y, x) 와 같은 것이고, 그 연습문제는 f(x, y) − f(y, x) 가 x − y 로 나누어떨어진다는 것을 묻는다. Proposition 4.2.19 는 대입한 뒤에 R-대수 준동형을 적용한 것이 원소들의 상을 대입한 것과 같다는 것이고, (5)에서 계수환을 바꾸지 않는 경우이다. Theorem 4.2.21 은 다항식에 다항식들을 대입한 뒤 다시 값을 대입하는 것이 차례로 대입하는 것과 같다는 것이고 증명은 Exercise 4.2.3 으로 남긴다. (8)의 (ii)와 (iii)이 이것이다. Exercise 4.3.10 은 부정원이 하나일 때 계수마다 환 준동형을 적용하는 함수가 환 준동형이라는 것((3)), Exercise 4.3.11 은 계수를 R-대수 A 로 옮긴 다항식에 A 의 원소를 대입해도 값이 같다는 것((4))이다."
  - ref: mathlib4-multivariate-polynomials
    loc: "Mathlib/Algebra/MvPolynomial/Eval.lean, eval₂Hom (Eval.lean:157), comp_eval₂Hom (Eval.lean:188), map (Eval.lean:329), eval₂_eq_eval_map (Eval.lean:351), map_injective_iff (Eval.lean:402), map_surjective_iff (Eval.lean:416), support_map_subset (Eval.lean:464)"
    checked: original
    note: "계수를 준동형으로 옮기고 부정원에 값을 넣는 준동형(eval₂Hom), 그 뒤에 준동형을 합성한 것(comp_eval₂Hom), 계수 사상(map)과 그 단사·전사, 옮긴 다항식의 받침에 관한 형식화된 진술이다. map 에 관한 것은 이 항목의 (3), eval₂Hom 과 eval₂_eq_eval_map 은 (4), comp_eval₂Hom 은 (5)에 해당한다."
proof: full
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$R$, $S$, $T$가 단위원을 갖는 가환환([[ring|환]]의 뜻)이고 $n$이 $0$ 이상인 정수라 하자. $P = R[X_1, \dots, X_n]$, 계수 $\operatorname{coef}_\alpha$, 받침 $\operatorname{supp}$, 상수 다항식 $\kappa(c)$와 읽는 약속, 부정원 $X_k$, 단항식 $X^\alpha$는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 것이고, 지수 벡터는 [[exponent-vectors|지수 벡터]]의 것이다. "$1$을 $1$로 보내는 환 준동형 $\varphi : R \to S$"는 $\varphi(1_R) = 1_S$인 [[ring-homomorphism|환 준동형]]이다.

**대입과 영점.** $R$의 원소의 길이 $n$인 열 $r_1, \dots, r_n$ 전체, 곧 $\{1, \dots, n\}$에서 $R$로의 함수 전체의 집합을 $R^n$으로 쓴다. $n = 0$이면 $R^0$의 원소는 빈 열 하나뿐이다. $r = (r_1, \dots, r_n) \in R^n$과 지수 벡터 $\alpha$에 대하여, $k$번째 항이 $r_k^{\alpha_k}$인 열의 [[finite-products-in-a-commutative-ring|유한 곱]]을 $r^\alpha = r_1^{\alpha_1} \cdots r_n^{\alpha_n}$으로 쓴다. $f \in P$에 대하여
$$
f(r) = \sum_{\alpha \in \operatorname{supp} f} \operatorname{coef}_\alpha(f)\, r^\alpha
$$
로 정하고, $f$에 $r$을 **대입한 값**이라 한다. $f(r_1, \dots, r_n)$으로도 쓴다. $f(r) = 0$일 때 $r$을 $f$의 $R^n$ 안의 **영점**(zero)이라 한다.

**계수 사상.** $\varphi : R \to S$가 $1$을 $1$로 보내는 환 준동형일 때, 모든 $\alpha$에서 $\operatorname{coef}_\alpha(f^\varphi) = \varphi(\operatorname{coef}_\alpha(f))$인 $S[X_1, \dots, X_n]$의 원소를 $f^\varphi$로 쓰고, $f$에 $f^\varphi$를 대응시키는 함수 $P \to S[X_1, \dots, X_n]$을 $\varphi$의 **계수 사상**이라 한다. $s \in S^n$이면 $f^\varphi(s)$는 $f^\varphi$에 $s$를 대입한 값이다.

다음이 성립한다. 아래에서 $f, g \in P$, $r \in R^n$, $s \in S^n$, $c \in R$이고, $\alpha$, $\beta$는 길이 $n$인 지수 벡터이며, $\varphi : R \to S$와 $\theta : S \to T$는 $1$을 $1$로 보내는 환 준동형이다. $\theta \circ s$는 열 $\theta(s_1), \dots, \theta(s_n)$이다.

1. (대입한 값의 계산) $r^{\mathbf{0}} = 1$, $r^{\alpha + \beta} = r^\alpha r^\beta$이다. $A$가 $\operatorname{supp} f \subseteq A$인 지수 벡터의 유한집합이면 $f(r) = \sum_{\alpha \in A} \operatorname{coef}_\alpha(f)\, r^\alpha$이다. 특히 상수 다항식 $c$에서 $c(r) = c$이고, $X^\alpha(r) = r^\alpha$, $X_k(r) = r_k$이다. $n = 0$이면 $f(r) = \operatorname{coef}_{\mathbf{0}}(f)$이다.
2. (대입 준동형) $f$에 $f(r)$을 대응시키는 함수 $P \to R$는 $1$을 $1$로 보내는 환 준동형이다. 이것을 $r$에서의 **대입 준동형**이라 한다. 따라서 $(f + g)(r) = f(r) + g(r)$, $(fg)(r) = f(r)g(r)$이고, 유한 합, 유한 곱, 거듭제곱의 값은 값의 유한 합, 유한 곱, 거듭제곱이다.
3. (계수 사상) $\varphi$의 계수 사상은 $1$을 $1$로 보내는 환 준동형이고, 상수 다항식 $c$를 $\varphi(c)$로, $X^\alpha$를 $X^\alpha$로 보낸다. 또 $(f^\varphi)^\theta = f^{\theta \circ \varphi}$이고, 항등함수 $i_R$에서 $f^{i_R} = f$이다.
   - (i) $\operatorname{supp} f^\varphi \subseteq \operatorname{supp} f$이다. $\varphi$가 단사이면 $\operatorname{supp} f^\varphi = \operatorname{supp} f$이고 계수 사상은 단사이다.
   - (ii) $\varphi : R \to S$가 전사이면 계수 사상 $P \to S[X_1, \dots, X_n]$은 전사이다. $\varphi$가 환 동형사상이면 계수 사상도 환 동형사상이고 그 역함수는 $\varphi^{-1}$의 계수 사상이다.
4. (계수 사상을 거친 대입) $f$에 $f^\varphi(s)$를 대응시키는 함수 $P \to S$는 $1$을 $1$로 보내는 환 준동형이고, 상수 다항식 $c$를 $\varphi(c)$로, $X_k$를 $s_k$로, $X^\alpha$를 $s^\alpha$로 보낸다. $\operatorname{supp} f \subseteq A$인 유한집합 $A$에 대하여 $f^\varphi(s) = \sum_{\alpha \in A} \varphi(\operatorname{coef}_\alpha(f))\, s^\alpha$이다.
5. (대입 뒤의 준동형) $\theta(f^\varphi(s)) = f^{\theta \circ \varphi}(\theta \circ s)$이다. 특히 $\varphi(f(r)) = f^\varphi(\varphi \circ r)$이다. 따라서 $r$이 $f$의 영점이면 $\varphi \circ r$은 $f^\varphi$의 영점이고, $\varphi$가 단사이면 그 역도 성립한다.
6. (상수와 부정원의 상으로 정해진다) $\psi : P \to S$가 $1$을 $1$로 보내는 환 준동형이면, $\psi \circ \kappa : R \to S$는 $1$을 $1$로 보내는 환 준동형이고 모든 $f$에서 $\psi(f) = f^{\psi \circ \kappa}(\psi(X_1), \dots, \psi(X_n))$이다. 따라서 $1$을 $1$로 보내는 두 환 준동형 $P \to S$가 모든 상수 다항식과 $X_1, \dots, X_n$에서 같은 값을 가지면 둘은 같다.
7. (부분환) $R_0$이 $1 \in R_0$인 $R$의 [[subring|부분환]]이라 하자. $R_0[X_1, \dots, X_n]$은 $P$의 부분환이고, 정확히 모든 계수가 $R_0$에 속하는 $f \in P$ 전체이다. $f \in R_0[X_1, \dots, X_n]$이고 $r \in R_0^n$이면 $f(r)$은 어느 환에서 계산해도 같다.
8. (다항식에 다항식 대입하기) $m$, $l$이 $0$ 이상인 정수이고 $Q = R[X_1, \dots, X_m]$이며 $h \in P$, $g_1, \dots, g_n \in Q$라 하자. $\kappa : R \to Q$에 대하여 $h^\kappa(g_1, \dots, g_n) \in Q$를 $h(g_1, \dots, g_n)$으로 쓴다. 곧 $h(g_1, \dots, g_n) = \sum_{\alpha \in \operatorname{supp} h} \operatorname{coef}_\alpha(h)\, g_1^{\alpha_1} \cdots g_n^{\alpha_n}$이다.
   - (i) $h$에 $h(g_1, \dots, g_n)$을 대응시키는 함수 $P \to Q$는 $1$을 $1$로 보내는 환 준동형이고, 상수 다항식 $c$를 상수 다항식 $c$로, $X_k$를 $g_k$로 보낸다. $m = n$이면 $h(X_1, \dots, X_n) = h$이다.
   - (ii) (값) $r \in R^m$이면 $h(g_1, \dots, g_n)$에 $r$을 대입한 값은 $h(g_1(r), \dots, g_n(r))$이다.
   - (iii) (거듭 대입) $q = h(g_1, \dots, g_n)$이고 $u_1, \dots, u_m \in R[X_1, \dots, X_l]$이고 $v_k = g_k(u_1, \dots, u_m)$이면 $q(u_1, \dots, u_m) = h(v_1, \dots, v_n)$이다.
:::

:::english
Let $R$, $S$, $T$ be commutative rings with unity (in the sense of the item on rings) and let $n$ be an integer with $n \ge 0$. The ring $P = R[X_1, \dots, X_n]$, the coefficients $\operatorname{coef}_\alpha$, the support $\operatorname{supp}$, the constant polynomials $\kappa(c)$ and the reading convention, the indeterminates $X_k$ and the monomials $X^\alpha$ are those of the item on polynomial rings in several variables, and exponent vectors are those of the item of that name. "A ring homomorphism $\varphi : R \to S$ sending $1$ to $1$" is a ring homomorphism with $\varphi(1_R) = 1_S$.

**Substitution and zeros.** The set of all sequences $r_1, \dots, r_n$ of length $n$ of elements of $R$, that is, of all functions from $\{1, \dots, n\}$ to $R$, is written $R^n$. If $n = 0$, the only element of $R^0$ is the empty sequence. For $r = (r_1, \dots, r_n) \in R^n$ and an exponent vector $\alpha$, the finite product of the sequence whose $k$th term is $r_k^{\alpha_k}$ is written $r^\alpha = r_1^{\alpha_1} \cdots r_n^{\alpha_n}$. For $f \in P$ we define
$$
f(r) = \sum_{\alpha \in \operatorname{supp} f} \operatorname{coef}_\alpha(f)\, r^\alpha
$$
and call it the **value of $f$ at $r$**, also written $f(r_1, \dots, r_n)$. If $f(r) = 0$, then $r$ is called a **zero** of $f$ in $R^n$.

**Coefficient map.** If $\varphi : R \to S$ is a ring homomorphism sending $1$ to $1$, the element of $S[X_1, \dots, X_n]$ with $\operatorname{coef}_\alpha(f^\varphi) = \varphi(\operatorname{coef}_\alpha(f))$ for all $\alpha$ is written $f^\varphi$, and the function $P \to S[X_1, \dots, X_n]$ sending $f$ to $f^\varphi$ is called the **coefficient map** of $\varphi$. For $s \in S^n$, $f^\varphi(s)$ is the value of $f^\varphi$ at $s$.

The following hold. Below, $f, g \in P$, $r \in R^n$, $s \in S^n$, $c \in R$, $\alpha$ and $\beta$ are exponent vectors of length $n$, and $\varphi : R \to S$ and $\theta : S \to T$ are ring homomorphisms sending $1$ to $1$. The sequence $\theta(s_1), \dots, \theta(s_n)$ is $\theta \circ s$.

1. (Computing values) $r^{\mathbf{0}} = 1$ and $r^{\alpha + \beta} = r^\alpha r^\beta$. If $A$ is a finite set of exponent vectors with $\operatorname{supp} f \subseteq A$, then $f(r) = \sum_{\alpha \in A} \operatorname{coef}_\alpha(f)\, r^\alpha$. In particular $c(r) = c$ for a constant polynomial $c$, $X^\alpha(r) = r^\alpha$ and $X_k(r) = r_k$. If $n = 0$, then $f(r) = \operatorname{coef}_{\mathbf{0}}(f)$.
2. (Evaluation homomorphism) The function $P \to R$ sending $f$ to $f(r)$ is a ring homomorphism sending $1$ to $1$, called the **evaluation homomorphism** at $r$. Hence $(f + g)(r) = f(r) + g(r)$ and $(fg)(r) = f(r)g(r)$, and the value of a finite sum, a finite product or a power is the finite sum, finite product or power of the values.
3. (Coefficient map) The coefficient map of $\varphi$ is a ring homomorphism sending $1$ to $1$; it sends the constant polynomial $c$ to $\varphi(c)$ and $X^\alpha$ to $X^\alpha$. Moreover $(f^\varphi)^\theta = f^{\theta \circ \varphi}$, and $f^{i_R} = f$ for the identity function $i_R$.
   - (i) $\operatorname{supp} f^\varphi \subseteq \operatorname{supp} f$. If $\varphi$ is injective, then $\operatorname{supp} f^\varphi = \operatorname{supp} f$ and the coefficient map is injective.
   - (ii) If $\varphi : R \to S$ is surjective, then the coefficient map $P \to S[X_1, \dots, X_n]$ is surjective. If $\varphi$ is a ring isomorphism, so is the coefficient map, and its inverse is the coefficient map of $\varphi^{-1}$.
4. (Substitution through a coefficient map) The function $P \to S$ sending $f$ to $f^\varphi(s)$ is a ring homomorphism sending $1$ to $1$; it sends the constant polynomial $c$ to $\varphi(c)$, $X_k$ to $s_k$ and $X^\alpha$ to $s^\alpha$. For a finite set $A$ with $\operatorname{supp} f \subseteq A$ we have $f^\varphi(s) = \sum_{\alpha \in A} \varphi(\operatorname{coef}_\alpha(f))\, s^\alpha$.
5. (A homomorphism after substitution) $\theta(f^\varphi(s)) = f^{\theta \circ \varphi}(\theta \circ s)$. In particular $\varphi(f(r)) = f^\varphi(\varphi \circ r)$. Hence if $r$ is a zero of $f$, then $\varphi \circ r$ is a zero of $f^\varphi$, and the converse holds if $\varphi$ is injective.
6. (Determined by the images of the constants and the indeterminates) If $\psi : P \to S$ is a ring homomorphism sending $1$ to $1$, then $\psi \circ \kappa : R \to S$ is a ring homomorphism sending $1$ to $1$, and $\psi(f) = f^{\psi \circ \kappa}(\psi(X_1), \dots, \psi(X_n))$ for all $f$. Hence two ring homomorphisms $P \to S$ sending $1$ to $1$ that agree on all constant polynomials and on $X_1, \dots, X_n$ are equal.
7. (Subrings) Let $R_0$ be a subring of $R$ with $1 \in R_0$. Then $R_0[X_1, \dots, X_n]$ is a subring of $P$, and it consists of exactly those $f \in P$ all of whose coefficients lie in $R_0$. If $f \in R_0[X_1, \dots, X_n]$ and $r \in R_0^n$, then $f(r)$ is the same computed in either ring.
8. (Substituting polynomials into a polynomial) Let $m$, $l$ be integers $\ge 0$, $Q = R[X_1, \dots, X_m]$, $h \in P$ and $g_1, \dots, g_n \in Q$. For $\kappa : R \to Q$ we write $h(g_1, \dots, g_n)$ for $h^\kappa(g_1, \dots, g_n) \in Q$. That is, $h(g_1, \dots, g_n) = \sum_{\alpha \in \operatorname{supp} h} \operatorname{coef}_\alpha(h)\, g_1^{\alpha_1} \cdots g_n^{\alpha_n}$.
   - (i) The function $P \to Q$ sending $h$ to $h(g_1, \dots, g_n)$ is a ring homomorphism sending $1$ to $1$; it sends the constant polynomial $c$ to the constant polynomial $c$ and $X_k$ to $g_k$. If $m = n$, then $h(X_1, \dots, X_n) = h$.
   - (ii) (Values) If $r \in R^m$, the value of $h(g_1, \dots, g_n)$ at $r$ is $h(g_1(r), \dots, g_n(r))$.
   - (iii) (Repeated substitution) If $q = h(g_1, \dots, g_n)$ with $u_1, \dots, u_m \in R[X_1, \dots, X_l]$ and $v_k = g_k(u_1, \dots, u_m)$, then $q(u_1, \dots, u_m) = h(v_1, \dots, v_n)$.
:::

## 직관

다항식 $X^2Y - 3$에 $X = 2$, $Y = 5$를 넣으면 $2^2 \cdot 5 - 3 = 17$입니다. 넣기 전에 다항식끼리 더하거나 곱하고 나서 값을 넣어도, 값을 먼저 넣고 나서 수끼리 더하거나 곱해도 결과가 같습니다. 이것이 (2)입니다. 지수법칙 $r^{\alpha + \beta} = r^\alpha r^\beta$이 단항식의 곱 $X^\alpha X^\beta = X^{\alpha+\beta}$와 같은 모양이기 때문입니다.

대입은 두 가지를 정하는 일입니다. 계수를 어느 환으로 옮길지($\varphi$)와 부정원 자리에 무엇을 넣을지($s$)입니다. 이 둘을 정하면 준동형이 하나 생기고((4)), 거꾸로 $P$에서 단위원을 갖는 가환환으로 나가는 준동형은 $1$을 $1$로 보내기만 하면 모두 이렇게 생깁니다((6)). 넣는 것은 수일 필요가 없습니다. 다른 다항식을 넣으면 (8)이 됩니다. "다항식을 넣은 다음 값을 넣는 것"과 "값을 먼저 구해 넣는 것"이 같다는 (8)의 (ii)는 함수의 합성에서 익숙한 등식입니다.

곱하는 순서를 바꿀 수 있다는 가정은 $r^{\alpha + \beta} = r^\alpha r^\beta$에서 쓰입니다. $r_1 r_2 r_1$을 $r_1^2 r_2$로 고쳐 쓰는 데 필요합니다.

## 증명

:::idea
단항식에서는 지수법칙이 곱을 지키게 한다. 일반의 다항식에서는 두 합의 곱을 곱집합 위의 합으로 펼친 뒤, 지수의 합이 같은 항끼리 묶는다. 나머지는 대입 준동형과 계수 사상을 합성해 얻는다.
:::

:::hint
$\operatorname{supp} f \times \operatorname{supp} g$ 위의 합을 $\alpha + \beta$의 값에 따라 조각으로 나누어 봅니다.
:::

:::hint
(6)은 $f = \sum_\alpha \operatorname{coef}_\alpha(f) X^\alpha$의 양변에 $\psi$를 적용하면 됩니다.
:::

:::proof
**쓰는 사실.** "합의 (k)"는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (k), "곱의 (k)"는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (k), "다항식환의 (k)"는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (k)이다. 유한집합의 부분집합과 상은 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1), [[image-of-finite-set|유한집합의 상]]의 (1)).

**1의 증명.** 모든 항이 $r_k^0 = 1$인 열의 곱은 $1$이다(곱의 (6)의 (i), (v)). $r_k^{\alpha_k + \beta_k} = r_k^{\alpha_k} r_k^{\beta_k}$이므로(곱의 (6)의 (ii)) 곱의 (5)에 의해 $r^{\alpha + \beta} = r^\alpha r^\beta$이다. $\alpha \in A - \operatorname{supp} f$이면 $\operatorname{coef}_\alpha(f)\, r^\alpha = 0$이므로 합의 (7)의 (iii)에 의해 두 합이 같다. $\operatorname{supp} \kappa(c) \subseteq \{\mathbf{0}\}$이고 $\operatorname{supp} X^\alpha = \{\alpha\}$이므로 $c(r) = c\, r^{\mathbf{0}} = c$, $X^\alpha(r) = 1 r^\alpha = r^\alpha$이다. $r^{\mathbf{u}_k}$는 $k$번째 항이 $r_k$, 다른 항이 $1$인 열의 곱이므로, 같은 계산을 $\{1, \dots, k-1\}$, $k$, $\{k+1, \dots, n\}$의 세 부분으로 이어 붙인 열(곱의 (3))로 보면 $1 \cdot r_k \cdot 1 = r_k$이다. $n = 0$이면 $\operatorname{supp} f \subseteq \{\mathbf{0}\}$이고 $r^{\mathbf{0}} = 1$이다.

**2의 증명.** $A$를 $\operatorname{supp} f \cup \operatorname{supp} g$로 두면 $\operatorname{supp}(f + g) \subseteq A$이므로(다항식환의 (6)의 (i)), (1)과 합의 (4)의 (i)에 의해 $(f + g)(r) = f(r) + g(r)$이다. 곱은, $A = \operatorname{supp} f$, $B = \operatorname{supp} g$, $C = \{\alpha + \beta : \alpha \in A,\ \beta \in B\}$로 둔다. $C$는 유한집합이고 $\operatorname{supp}(fg) \subseteq C$이다(다항식환의 (6)의 (v)). $a_\alpha = \operatorname{coef}_\alpha(f)$, $b_\beta = \operatorname{coef}_\beta(g)$, $T_\gamma = \{(\alpha, \beta) \in A \times B : \alpha + \beta = \gamma\}$로 쓰면 (1), 다항식환의 (6)의 (iv), 합의 (6)의 (i)에 의해
$$
\begin{aligned}
(fg)(r) &= \sum_{\gamma \in C} \ \sum_{(\alpha, \beta) \in T_\gamma} a_\alpha b_\beta\, r^{\alpha + \beta} \\
&= \sum_{(\alpha, \beta) \in A \times B} (a_\alpha r^\alpha)(b_\beta r^\beta) \\
&= f(r)\, g(r)
\end{aligned}
$$
이다. 둘째 등호는 $(\alpha, \beta)$를 $\alpha + \beta$로 보내는 함수 $A \times B \to C$에 쓴 합의 (8)과 (1)이고, 셋째 등호는 합의 (10)이다. (1)에 의해 $1(r) = 1$이다. 유한 합, 유한 곱, 거듭제곱은 합의 (5)의 (i)과 곱의 (9)이다.

**3의 증명.** $\operatorname{coef}_\alpha(f) = 0$이면 $\varphi(0) = 0$이므로 $\operatorname{supp} f^\varphi \subseteq \operatorname{supp} f$이고, $f^\varphi$는 다항식이다. $\varphi$는 덧셈을 지키므로 $(f + g)^\varphi = f^\varphi + g^\varphi$이다. 곱의 계수는 유한 합 $\sum_{\alpha + \beta = \gamma} \operatorname{coef}_\alpha(f)\operatorname{coef}_\beta(g)$이고, 합의 (5)의 (i)과 $\varphi$가 곱을 지킨다는 것에 의해 $\varphi$로 옮긴 값은 $\operatorname{coef}_\gamma(f^\varphi g^\varphi)$이다. $\varphi(1) = 1$이므로 $\kappa(c)$는 $\kappa(\varphi(c))$로, $X^\alpha$는 $X^\alpha$로 간다. 합성과 항등함수에 관한 등식은 계수를 비교한 것이다. (i) $\varphi$가 단사이고 $\varphi(\operatorname{coef}_\alpha(f)) = 0$이면 $\operatorname{coef}_\alpha(f) = 0$이다. $f^\varphi = g^\varphi$이면 모든 계수가 같으므로 $f = g$이다. (ii) $h \in S[X_1, \dots, X_n]$이라 하자. $\varphi : R \to S$가 전사이면 다항식환의 (5)의 (ii)와 이 계수 사상이 준동형이라는 것에 의해, $h$가 계수 사상의 상에 속하려면 $\operatorname{supp} h$의 각 $\alpha$에서 $\operatorname{coef}_\alpha(h) X^\alpha$가 상에 속하면 된다(상은 유한 합에 대해 닫혀 있다. [[ring-homomorphism|환 준동형]]의 (3)의 (i)과 합의 (5)의 (ii)). $\varphi(c) = \operatorname{coef}_\alpha(h)$인 $c$가 있고, $cX^\alpha$의 상이 $\operatorname{coef}_\alpha(h) X^\alpha$이다. $\varphi$가 동형사상이면 앞의 합성에 관한 등식에 의해 $\varphi$와 $\varphi^{-1}$의 계수 사상은 서로 역이다.

**4의 증명.** 이 함수는 $\varphi$의 계수 사상과 $s$에서의 대입 준동형의 합성이므로 (2), (3)과 환 준동형의 (6)의 (i)에 의해 환 준동형이다. 값은 (1)과 (3)에서 나온다. $\operatorname{supp} f^\varphi \subseteq \operatorname{supp} f \subseteq A$이므로 마지막 등식은 (1)이다.

**5의 증명.** 곱의 (9)에 의해 $\theta(s^\alpha) = (\theta \circ s)^\alpha$이다. (4)의 마지막 등식에 $\theta$를 적용하면(합의 (5)의 (i)) $\theta(f^\varphi(s)) = \sum_{\alpha \in \operatorname{supp} f} \theta(\varphi(\operatorname{coef}_\alpha(f)))\, (\theta \circ s)^\alpha$이고, $\theta \circ \varphi$에 쓴 (4)에 의해 이것은 $f^{\theta \circ \varphi}(\theta \circ s)$이다. 둘째 문장은 $\varphi$와 $\theta$ 자리에 $i_R$와 $\varphi$를 둔 것이다. $\varphi$가 단사이면 $\varphi(f(r)) = 0$인 것은 정확히 $f(r) = 0$일 때이다.

**6의 증명.** $\kappa$는 $1$을 $1$로 보내는 환 준동형이므로 $\psi \circ \kappa$도 그렇다. 다항식환의 (4)의 (ii)와 곱의 (9)에 의해 $\psi(X^\alpha) = \psi(X_1)^{\alpha_1} \cdots \psi(X_n)^{\alpha_n}$이다. $f = \sum_{\alpha \in \operatorname{supp} f} \kappa(\operatorname{coef}_\alpha(f))\, X^\alpha$에 $\psi$를 적용하면 (4)에 의해 주장한 등식을 얻는다. 오른쪽은 $\psi \circ \kappa$와 $\psi(X_1), \dots, \psi(X_n)$으로 정해진다.

**7의 증명.** 부분환의 (5)의 (i)에 의해 $R_0$은 단위원을 갖는 가환환이다. 함수의 공역은 선언하기 나름이므로([[function|함수]]) $R_0[X_1, \dots, X_n]$의 원소는 모든 계수가 $R_0$에 속하는 $P$의 원소와 같은 것이다. $R_0$에서의 합과 곱과 유한 합은 $R$에서의 것과 같으므로(합의 (5)의 (ii)) $R_0[X_1, \dots, X_n]$의 두 연산은 $P$의 연산을 제한한 것이고, (1)의 유한 합도 어느 환에서 계산해도 같다.

**8의 증명.** (i) $\varphi = \kappa : R \to Q$, $s = (g_1, \dots, g_n)$에 쓴 (4)이다. $m = n$이고 $g_k = X_k$이면 이 준동형과 $P$의 항등함수는 모든 상수 다항식과 $X_1, \dots, X_n$에서 값이 같으므로 (6)에 의해 같다. (ii) $\theta : Q \to R$를 $r$에서의 대입 준동형이라 하면 (1)에 의해 $\theta \circ \kappa = i_R$이다. (5)에 의해 $\theta(h^\kappa(g_1, \dots, g_n)) = h^{i_R}(g_1(r), \dots, g_n(r)) = h(g_1(r), \dots, g_n(r))$이다. (iii) $\theta : Q \to R[X_1, \dots, X_l]$을 $q$에 $q(u_1, \dots, u_m)$을 대응시키는 준동형이라 하면 (i)에 의해 $\theta \circ \kappa$는 $c$를 상수 다항식 $c$로 보내는 함수이다. (5)를 쓴다.
:::

## 예시와 반례

:::example[두 변수 다항식의 값과 다항식의 대입]
$\mathbb{Z}[X, Y]$에서 $h = X^2 - XY$라 하면 $h(3, 5) = 9 - 15 = -6$입니다. $g_1 = X + Y$, $g_2 = X - Y$를 대입하면 $h(g_1, g_2) = (X + Y)^2 - (X + Y)(X - Y) = 2XY + 2Y^2$입니다. 이 다항식에 $(4, 1)$을 넣으면 $8 + 2 = 10$이고, 먼저 $g_1(4, 1) = 5$, $g_2(4, 1) = 3$을 구해 $h$에 넣으면 $25 - 15 = 10$입니다. (8)의 (ii)가 말하는 대로 같습니다.
:::

:::example[계수를 법 2 로 옮기기]
각 정수를 [[integers-modulo-n|법 2의 정수]]의 동치류로 보내는 환 준동형 $\varphi : \mathbb{Z} \to \mathbb{Z}_2$([[ring-homomorphism|환 준동형]]의 (7)의 (i))를 $f = 2X + Y^3$에 쓰면 $f^\varphi = Y^3$입니다. 받침은 $\{(1, 0), (0, 3)\}$에서 $\{(0, 3)\}$으로 줄었습니다. $\varphi$가 단사가 아니기 때문입니다. $f(1, 1) = 3$이고 $f^\varphi([1], [1]) = [1] = [3]$이므로 (5)와 맞습니다.
:::

:::counterexample[부정원에서는 같지만 상수에서 다른 두 준동형]
$R = \mathbb{Z}[X]$를 부정원이 하나인 [[polynomial-ring|다항식환]]이라 하고 $\varphi : R \to R$를 $f$에 $f(X + 1)$을 대응시키는 환 준동형([[evaluation-homomorphism|대입 준동형]]의 (9))이라 합시다. $R[X_1, X_2]$에서 $\varphi$의 계수 사상과 항등함수는 둘 다 $1$을 $1$로 보내고 $X_1$, $X_2$를 그대로 두지만, 상수 다항식 $\kappa(X)$를 하나는 $\kappa(X + 1)$로, 하나는 $\kappa(X)$로 보내므로 다릅니다. (6)에서 "모든 상수 다항식에서"라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$f = X_1X_2 - 1 \in \mathbb{Z}[X_1, X_2]$의 $\mathbb{Z}^2$ 안의 영점을 모두 구하면?]
$f(r_1, r_2) = r_1 r_2 - 1$이므로 $r_1 r_2 = 1$인 정수의 쌍을 찾습니다. $r_1$은 $\mathbb{Z}$의 가역원이므로 $1$이나 $-1$이고, 영점은 $(1, 1)$과 $(-1, -1)$입니다. 포함 함수로 계수를 $\mathbb{R}$로 옮기면 영점은 $(2, 1/2)$처럼 더 많아집니다. 영점은 어느 환의 열에서 찾는지에 따라 달라집니다.
:::

:::check[$h \in R[X_1, X_2]$에 $g_1 = X_2$, $g_2 = X_1$을 두 번 대입하면 무엇이 되는가?]
$q = h(X_2, X_1)$이라 하면 (8)의 (iii)에 의해 $q(X_2, X_1) = h(X_1, X_2)$이고, (8)의 (i)에 의해 이것은 $h$입니다. 두 부정원을 바꾸는 일을 두 번 하면 제자리로 돌아옵니다.
:::
