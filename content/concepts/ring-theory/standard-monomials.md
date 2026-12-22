---
title: 표준 단항식과 몫환의 기저
title_en: Standard Monomials and a Basis of the Quotient Ring
aliases: [표준 단항식, standard monomial, 매콜리 기저 정리, Macaulay's basis theorem]
kind: theorem
field: ring-theory
msc: ["13P10"]
level: undergrad
summary: 지수가 아이디얼 I 의 선두 지수의 집합에 속하지 않는 단항식을 표준 단항식이라 한다. 체 위의 다항식환을 I 로 나눈 몫환의 모든 원소는 표준 단항식의 일차결합으로 한 가지로 쓰이고, 몫환이 유한차원인 것은 표준 단항식이 유한 개일 때이며 그 개수가 차원이라는 것을 증명한다.
requires: [set, subset, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, field, ideal, quotient-ring, ring, polynomial-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, degree-of-a-polynomial, sum-over-a-finite-set-in-an-abelian-group, exponent-vectors, polynomial-ring-in-several-variables, separating-one-indeterminate, monomial-order, standard-monomial-orders, leading-exponent, normal-form-modulo-an-ideal, groebner-basis, reduced-groebner-basis]
proof: full
sources:
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.2 Gröbner basis, One-variable case, Example 2.12 (p.26); 2.4.3 Application of Gröbner basis, Ideal membership and fraction reduction, Proposition 2.22 (p.34); Solve polynomial equations with Gröbner basis, Theorem 2.23 뒤의 문단, Example 2.24 (p.35)"
    checked: original
    note: "출처는 그뢰브너 기저의 어느 선두항으로도 나누어떨어지지 않는 단항식의 잉여류들이 R/I 의 F-선형 기저라고 진술하고 증명한다. (2)와 (5)를 합친 것이다. 출처의 증명은 그뢰브너 기저로 나눈 나머지를 쓰고, 이 항목은 표준꼴을 쓴다. 차원에 관한 (3)과 순서를 바꾸는 (4)는 기저의 길이가 하나로 정해진다는 것에서 나온다. p.35 는 R/I 의 차원을 그뢰브너 기저의 선두항으로 나누어떨어지지 않는 단항식을 세어 얻는다고 적고, Example 2.24 는 선두항이 y², x² 인 경우에 기저 [1], [x], [y], [xy] 를 든다. Example 2.12 의 첫 부분은 x³ − x − 1 로 나눈 몫환의 기저 [1], [x], [x²] 로, (6)의 n = 1 인 경우이다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.3.1 The case of principal ideals, Corollary 6.3.2 (p.492)와 그 뒤의 예 (pp.492–493), Exercise 6.3.3 (a) (pp.493–494); 6.3.2 The case of arbitrary ideals, Corollary 6.3.12 (Macaulay's basis theorem) (p.502)"
    checked: original
    note: "Corollary 6.3.12 는 선두계수가 가역원인 그뢰브너 기저가 있을 때 가환환 위에서 P/I 의 원소가 줄여진 단항식의 일차결합으로 한 가지로 쓰인다는 진술이고, 증명은 독자에게 맡긴다('LTTR'). Corollary 6.3.2 는 주 아이디얼의 경우이고, 그 뒤의 예 가운데 b = xy 인 것이 예시 '유한차원이 아닌 몫환'과 같은 아이디얼이다. Exercise 6.3.3 (a)는 xy² 으로 나눈 몫환에서 같은 종류의 무한한 기저를 묻는다."
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.2 Polynomial Division and Polynomial Reduction, Theorem 1.15 (p.10); 2 FGLM Algorithm 의 첫머리 (p.23); 2.2 The Property of the Staircase and the Border, Example 2.1 (p.24)"
    checked: original
    note: "f = g + r 의 유일한 표현이 (2)의 근거인 표준꼴이다. 2절의 첫머리는 R/I 가 유한차원인 경우에 그뢰브너 기저의 어느 선두 단항식으로도 나누어떨어지지 않는 단항식들이 k-벡터공간 R/I 의 기저라는 것을 매콜리의 정리로 인용하고, Example 2.1 은 차원이 8 인 예에서 그 단항식을 늘어놓는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수, $F$는 [[field|체]]이고 $P = F[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며 $I$는 $P$의 [[ideal|아이디얼]]이다. $\mathbb{Z}_{\ge 0}^n$ 위의 [[monomial-order|단항식 순서]] $\preceq$를 하나 정해 두고, $\operatorname{Lead}(I)$와 $\operatorname{nf}_I$는 이 순서에 관한 [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 것으로 한다. 잉여류 $f + I$와 환 $P/I$는 [[quotient-ring|몫환]]의 것이다.

$\alpha \notin \operatorname{Lead}(I)$인 단항식 $X^\alpha$를 ($\preceq$에 관한) $I$의 **표준 단항식**(standard monomial)이라 한다. 표준 단항식의 지수 전체의 집합, 곧 $\operatorname{Lead}(I)$에 속하지 않는 지수 벡터 전체의 집합을 $E$로 쓴다. 다음이 성립한다. 아래에서 $f \in P$, $c \in F$이다.

1. (벡터공간) $c(f + I) = cf + I$로 스칼라배가 정해지고, 몫환의 덧셈과 이 스칼라배로 $P/I$는 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이다. 영벡터는 $0 + I = I$이다.
2. (한 가지로 쓰기)
   - (i) 모든 $f \in P$에서
     $$
     \begin{aligned}
     f + I = \sum_{\alpha \in \operatorname{supp} r} &\operatorname{coef}_\alpha(r) \\
     &\cdot (X^\alpha + I)
     \end{aligned}
     $$
     이다. 여기서 $r = \operatorname{nf}_I(f)$이고 $\operatorname{supp} r \subseteq E$이다. 합은 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]이다.
   - (ii) $A$가 $E$의 유한 부분집합이고 $\alpha \in A$마다 $a_\alpha \in F$가 정해져 있으며 $\sum_{\alpha \in A} a_\alpha (X^\alpha + I) = 0 + I$이면, 모든 $\alpha \in A$에서 $a_\alpha = 0$이다. 특히 $\alpha, \beta \in E$이고 $\alpha \ne \beta$이면 $X^\alpha + I \ne X^\beta + I$이다.
   - (iii) $P/I$의 원소마다 그것을 $r + I$로 쓰는, $\operatorname{supp} r \subseteq E$인 $r \in P$가 정확히 하나 있다. $f + I$에서 이 $r$은 $\operatorname{nf}_I(f)$이다.
3. (차원) $P/I$가 $F$ 위에서 [[dimension-over-a-field|유한차원]]인 것은 정확히 $E$가 유한집합일 때이다. 이때 $\alpha^{(1)}, \dots, \alpha^{(N)}$이 $E$의 원소를 빠짐없이 한 번씩 늘어놓은 열이면 $X^{\alpha^{(1)}} + I, \dots, X^{\alpha^{(N)}} + I$는 $P/I$의 [[basis-over-a-field|기저]]이고 $\dim_F P/I = N = |E|$이다.
4. (순서를 바꿔도 개수는 같다) $\preceq'$도 $\mathbb{Z}_{\ge 0}^n$ 위의 단항식 순서이고 $E'$이 $\preceq'$에 관한 $I$의 표준 단항식의 지수 전체의 집합이라 하자. $E$가 유한집합인 것은 정확히 $E'$이 유한집합일 때이고, 이때 $|E| = |E'|$이다.
5. (그뢰브너 기저에서 읽기) $(g_1, \dots, g_s)$가 $\preceq$에 관한 $I$의 [[groebner-basis|그뢰브너 기저]]이면, $E$는 $\operatorname{lead}(g_i) \le \beta$인 $i$가 없는 $\beta$ 전체의 집합이다. $\le$는 [[exponent-vectors|지수 벡터]]의 성분별 순서이다.
6. (작은 경우) $I = \{0\}$이면 모든 단항식이 표준 단항식이다. $I = P$이면 표준 단항식이 없고 $P/I = \{I\}$는 $0$차원이다. $n = 1$이고 $g \in F[X]$, $g \ne 0$이며 $g_1$이 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (4)의 (i)의 동형사상 $F[X] \to F[X_1]$에 의한 $g$의 상이라 하자. $I = g_1P$이면 표준 단항식은 $0 \le j < \deg g$인 $X_1^j$이고 $\dim_F P/I = \deg g$이다.
:::

:::english
Let $n \ge 0$ be an integer, $F$ a field, $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables and $I$ an ideal of $P$. Fix a monomial order $\preceq$ on $\mathbb{Z}_{\ge 0}^n$; $\operatorname{Lead}(I)$ and $\operatorname{nf}_I$ are those of the entry on normal forms modulo an ideal with respect to this order. The cosets $f + I$ and the ring $P/I$ are those of the entry on quotient rings.

A monomial $X^\alpha$ with $\alpha \notin \operatorname{Lead}(I)$ is called a **standard monomial** of $I$ (with respect to $\preceq$). Write $E$ for the set of the exponents of all standard monomials, that is, the set of all exponent vectors that do not belong to $\operatorname{Lead}(I)$. The following hold. Below, $f \in P$ and $c \in F$.

1. (Vector space) The rule $c(f + I) = cf + I$ defines a scalar multiplication, and with the addition of the quotient ring and this scalar multiplication $P/I$ is a vector space over $F$. Its zero vector is $0 + I = I$.
2. (Unique expression)
   - (i) For every $f \in P$,
     $$
     \begin{aligned}
     f + I = \sum_{\alpha \in \operatorname{supp} r} &\operatorname{coef}_\alpha(r) \\
     &\cdot (X^\alpha + I),
     \end{aligned}
     $$
     where $r = \operatorname{nf}_I(f)$ and $\operatorname{supp} r \subseteq E$. The sum is a sum over a finite set.
   - (ii) If $A$ is a finite subset of $E$, an element $a_\alpha \in F$ is given for each $\alpha \in A$, and $\sum_{\alpha \in A} a_\alpha (X^\alpha + I) = 0 + I$, then $a_\alpha = 0$ for every $\alpha \in A$. In particular, if $\alpha, \beta \in E$ and $\alpha \ne \beta$, then $X^\alpha + I \ne X^\beta + I$.
   - (iii) For every element of $P/I$ there is exactly one $r \in P$ with $\operatorname{supp} r \subseteq E$ such that the element is $r + I$. For $f + I$ this $r$ is $\operatorname{nf}_I(f)$.
3. (Dimension) $P/I$ is finite-dimensional over $F$ if and only if $E$ is a finite set. In this case, if $\alpha^{(1)}, \dots, \alpha^{(N)}$ is a sequence listing every element of $E$ exactly once, then $X^{\alpha^{(1)}} + I, \dots, X^{\alpha^{(N)}} + I$ is a basis of $P/I$ and $\dim_F P/I = N = |E|$.
4. (The number does not depend on the order) Let $\preceq'$ also be a monomial order on $\mathbb{Z}_{\ge 0}^n$, and let $E'$ be the set of the exponents of all standard monomials of $I$ with respect to $\preceq'$. Then $E$ is a finite set if and only if $E'$ is a finite set, and in this case $|E| = |E'|$.
5. (Reading off a Gröbner basis) If $(g_1, \dots, g_s)$ is a Gröbner basis of $I$ with respect to $\preceq$, then $E$ is the set of all $\beta$ for which there is no $i$ with $\operatorname{lead}(g_i) \le \beta$. Here $\le$ is the componentwise order on exponent vectors.
6. (Small cases) If $I = \{0\}$, then every monomial is a standard monomial. If $I = P$, then there is no standard monomial and $P/I = \{I\}$ has dimension $0$. Let $n = 1$ and $g \in F[X]$ with $g \ne 0$, and let $g_1$ be the image of $g$ under the isomorphism $F[X] \to F[X_1]$ of (4)(i) of the entry on separating one indeterminate. If $I = g_1P$, then the standard monomials are the $X_1^j$ with $0 \le j < \deg g$, and $\dim_F P/I = \deg g$.
:::

## 직관

몫환 $P/I$의 원소는 다항식들의 묶음입니다. 묶음마다 대표를 하나 뽑으면 $P/I$를 다항식처럼 다룰 수 있습니다. [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]이 그 대표입니다. 표준꼴에는 $\operatorname{Lead}(I)$에 속하지 않는 지수의 단항식만 나타나고, 그런 단항식을 어떻게 섞어도 서로 다른 묶음의 대표가 됩니다. 그래서 표준 단항식은 $P/I$에서 기저 구실을 합니다.

한 변수에서 차수가 $d$인 다항식 $g$로 나눈 나머지가 $1, X, \dots, X^{d-1}$로 쓰이는 것을 떠올리면 됩니다. 여러 변수에서는 차수 대신 $\operatorname{Lead}(I)$가 어디까지 남길지를 정합니다. 그림으로 그리면, 지수 벡터의 격자에서 위로 닫힌 영역 $\operatorname{Lead}(I)$를 떼어 내고 남은 계단 모양의 자리가 $E$입니다.

단항식 순서를 바꾸면 계단의 모양은 달라질 수 있습니다. 그러나 $P/I$는 순서와 관계없이 정해지므로 그 차원도 그대로이고, 유한할 때 계단 아래 자리의 개수는 변하지 않습니다.

## 증명

:::idea
(2)는 표준꼴의 존재와 유일성을 몫환의 말로 옮긴 것이다. (3)은 $E$가 유한이면 (2)가 곧 기저라는 뜻이고, $E$가 유한이 아니면 아무리 긴 일차독립인 열도 만들 수 있다는 데서 나온다.
:::

:::hint
(ii)의 합은 $u = \sum_{\alpha \in A} a_\alpha X^\alpha$의 잉여류입니다. $u \in I$이고 $\operatorname{supp} u \subseteq E$이면 $\operatorname{nf}_I(u)$는 무엇인가요?
:::

:::hint
$\dim_F P/I = d$일 때 $E$에서 서로 다른 원소를 $d + 1$개 뽑을 수 있으면 무엇이 어긋나나요?
:::

:::proof
“표준꼴 (3)”처럼 쓴 것은 [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 번호이다.

**1의 증명.** $c(f + I)$를 몫환의 곱 $(c + I)(f + I)$로 정하면 [[quotient-ring|몫환]]의 (2)에 의해 $cf + I$이고, $f + I$를 나타내는 $f$의 선택에 따라 달라지지 않는다. 몫환의 덧셈으로 $P/I$는 아벨군이다. $b, c \in F$이고 $u$, $v$가 $P/I$의 원소이면, 몫환이 환이고 상수 다항식의 합과 곱이 $F$에서의 합과 곱이므로 $b(cu) = (bc)u$, $(b + c)u = bu + cu$, $c(u + v) = cu + cv$이다. $1 \cdot f = f$이므로 $1u = u$이다. $I = P$이면 $P/I$는 원소가 하나이고 이 등식들은 그대로 성립한다.

**2의 증명.** $f$에 $f + I$를 대응시키는 함수 $\pi : P \to P/I$는 덧셈군의 준동형이고 $\pi(cf) = c\,\pi(f)$이다. 따라서 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)에 의해, $E$의 유한 부분집합 $A$와 $a_\alpha \in F$에 대하여
$$
\begin{aligned}
&\sum_{\alpha \in A} a_\alpha (X^\alpha + I) \\
&\quad = \Bigl(\sum_{\alpha \in A} a_\alpha X^\alpha\Bigr) + I
\end{aligned}
$$
이다.

(i) $f - r \in I$이므로 $f + I = r + I$이고, $\operatorname{supp} r \cap \operatorname{Lead}(I) = \emptyset$이므로 $\operatorname{supp} r \subseteq E$이다. $r = \sum_{\alpha \in \operatorname{supp} r} \operatorname{coef}_\alpha(r) X^\alpha$([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (5)의 (ii))에 위의 등식을 쓴다.

(ii) $u = \sum_{\alpha \in A} a_\alpha X^\alpha$라 하면 $u \in I$이고 $\operatorname{supp} u \subseteq A \subseteq E$이다. 표준꼴 (3)에 의해 $\operatorname{nf}_I(u) = u$이고 (4)에 의해 $\operatorname{nf}_I(u) = 0$이므로 $u = 0$이다. 여러 변수의 다항식환의 (5)의 (i)에 의해 모든 $a_\alpha$는 $u$의 계수이므로 $0$이다. 둘째 문장은 $A = \{\alpha, \beta\}$, $a_\alpha = 1$, $a_\beta = -1$인 경우이다. 두 잉여류가 같다면 합이 $0 + I$인데 $1 \ne 0$이므로 어긋난다.

(iii) $f + I = r + I$이고 $\operatorname{supp} r \subseteq E$인 것은 정확히 $f - r \in I$이고 $\operatorname{supp} r \cap \operatorname{Lead}(I) = \emptyset$인 것이다. 표준꼴 (2)에 의해 그런 $r$은 $\operatorname{nf}_I(f)$ 하나이다.

**3의 증명.** $E$가 유한집합이고 $\alpha^{(1)}, \dots, \alpha^{(N)}$이 진술의 열이라 하자. (2)의 (i)에서 $\operatorname{supp} r$ 밖의 $E$의 원소에는 계수 $0$을 붙이면 $P/I$의 모든 원소는 $X^{\alpha^{(1)}} + I, \dots, X^{\alpha^{(N)}} + I$의 일차결합이다. (2)의 (ii)에서 $A = E$로 두면 이 열은 [[span-and-independence-over-a-field|일차독립]]이다. 따라서 기저이고, [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $P/I$는 유한차원이며 $\dim_F P/I = N$이다. $N = 0$이면 $E = \emptyset$, $I = P$이고 기저는 빈 열이다.

거꾸로 $P/I$가 유한차원이고 $d = \dim_F P/I$라 하자. $A$가 $E$의 유한 부분집합이면, 그 원소를 한 번씩 늘어놓은 열에 대응하는 잉여류의 열은 (2)의 (ii)에 의해 일차독립이다. 체 위의 차원의 (5)의 (i)에 의해 $|A| \le d$이다. $E$가 무한집합이라 하자. 그러면 $0$ 이상인 모든 정수 $k$에 대하여 원소를 $k$개 갖는 $E$의 부분집합이 있다. $k = 0$이면 $\emptyset$이고, 원소를 $k$개 갖는 $A \subseteq E$가 있으면 $E$가 유한집합이 아니므로 $A \ne E$이고, $\beta \in E - A$를 더한 $A \cup \{\beta\}$는 [[adding-or-removing-an-element|원소를 하나 더하거나 빼기]]의 (a)에 의해 원소를 $k + 1$개 갖는다. $k = d + 1$로 두면 $|A| \le d$에 어긋난다. 따라서 $E$는 유한집합이다.

**4의 증명.** $P/I$와 그 벡터공간 구조는 순서와 관계없이 정해진다. (3)에 의해 $E$가 유한집합인 것, $P/I$가 유한차원인 것, $E'$이 유한집합인 것은 서로 같은 조건이고, 이때 $|E| = \dim_F P/I = |E'|$이다.

**5의 증명.** 그뢰브너 기저의 (2)의 (ii)에 의해 $\operatorname{Lead}(I)$는 $\operatorname{lead}(g_i) \le \beta$인 $i$가 있는 $\beta$ 전체의 집합이다.

**6의 증명.** 표준꼴 (1)의 (ii)에 의해 $\operatorname{Lead}(\{0\}) = \emptyset$이고 $\operatorname{Lead}(P) = \mathbb{Z}_{\ge 0}^n$이다. $n = 1$이면 표준꼴 (1)의 (iii)과 [[leading-exponent|선두 지수와 선두계수]]의 (7)에 의해 $\operatorname{Lead}(g_1P)$는 성분이 $\deg g$ 이상인 지수 벡터 전체이다. 따라서 $E$는 성분이 $0$ 이상 $\deg g$ 미만인 것 전체이고 원소를 $\deg g$개 갖는다.
:::

## 예시와 반례

:::example[차원이 3인 몫환의 곱셈]
$P = \mathbb{Q}[X, Y]$이고 $I = (XY - 1)P + (X^2 + Y)P$라 합시다. [[reduced-groebner-basis|축소 그뢰브너 기저의 존재와 유일성]]의 (4)와 같은 방법으로 얻는 [[standard-monomial-orders|차수 사전식 순서]]의 축소 그뢰브너 기저는 $\{X^2 + Y,\ XY - 1,\ Y^2 + X\}$입니다. 표준 단항식은 $1$, $X$, $Y$이고 $\dim_{\mathbb{Q}} P/I = 3$입니다. $P/I$의 곱셈은 표준꼴로 계산합니다. $x = X + I$, $y = Y + I$로 쓰면
$$
x^2 = -y, \quad xy = 1, \quad y^2 = -x
$$
입니다. 사전식 순서에서는 축소 그뢰브너 기저가 $\{X + Y^2,\ Y^3 + 1\}$이고 표준 단항식은 $1$, $Y$, $Y^2$입니다. 모양은 다르지만 개수는 똑같이 $3$입니다.
:::

:::example[유한차원이 아닌 몫환]
$P = \mathbb{Q}[X, Y]$이고 $I = XYP$이면 어느 순서에서나 $\operatorname{Lead}(I)$는 두 성분이 모두 $1$ 이상인 지수 전체입니다. 표준 단항식은 $1$, $X, X^2, X^3, \dots$, $Y, Y^2, Y^3, \dots$이고 무한히 많습니다. 따라서 $P/I$는 $\mathbb{Q}$ 위에서 유한차원이 아닙니다. 그래도 (2)에 의해 $P/I$의 원소는 이 단항식들의 유한한 일차결합으로 한 가지로 쓰입니다.
:::

:::counterexample[그뢰브너 기저가 아닌 생성원에서 센 단항식]
첫 예의 $I$에서 차수 사전식 순서로 두 생성원 $XY - 1$과 $X^2 + Y$의 선두 지수 $(1, 1)$, $(2, 0)$만 보면, 어느 쪽의 위에도 있지 않은 지수는 $(1, 0)$과 모든 $(0, b)$로 무한히 많습니다. 그러나 $P/I$의 차원은 $3$입니다. $Y^2 + X \in I$이므로 $Y^2$과 $X$의 잉여류는 일차독립이 아닙니다. (5)는 그뢰브너 기저에만 쓸 수 있습니다.
:::

## 확인 질문

:::check[$\{X^2 - Y,\ Y^3\}$을 늘어놓은 열이 사전식 순서에 관한 $I$의 그뢰브너 기저이면 $\dim_F P/I$는 얼마인가? $P = F[X, Y]$이다.]
선두 지수는 $(2, 0)$과 $(0, 3)$입니다. (5)에 의해 표준 단항식은 $0 \le a < 2$, $0 \le b < 3$인 $X^aY^b$이고 $6$개입니다. (3)에 의해 차원은 $6$입니다.
:::

:::check[$f + I = h + I$인지 표준꼴로 어떻게 확인하는가?]
$\operatorname{nf}_I(f)$와 $\operatorname{nf}_I(h)$를 계산해 같은지 봅니다. (2)의 (iii)에 의해 두 잉여류가 같은 것은 정확히 두 표준꼴이 같을 때입니다. 그뢰브너 기저를 알면 표준꼴은 나머지로 계산합니다.
:::
