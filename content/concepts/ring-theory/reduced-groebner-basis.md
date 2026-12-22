---
title: 축소 그뢰브너 기저의 존재와 유일성
title_en: Existence and Uniqueness of the Reduced Gröbner Basis
aliases: [축소 그뢰브너 기저, reduced Gröbner basis]
kind: theorem
field: ring-theory
msc: ["13P10"]
level: undergrad
summary: 선두계수가 모두 1 이고, 어느 다항식의 받침에도 다른 다항식의 선두 지수 위에 있는 지수가 없는 그뢰브너 기저를 축소 그뢰브너 기저라 한다. 단항식 순서를 정하면 모든 아이디얼에 축소 그뢰브너 기저가 있고, 늘어놓는 차례를 빼면 하나뿐이라는 것을 증명한다.
requires: [set, subset, injective-surjective-bijective, finite-set, number-of-elements-is-unique, field, ideal, degree-of-a-polynomial, principal-ideal-domain, exponent-vectors, polynomial-ring-in-several-variables, separating-one-indeterminate, substitution-in-several-variables, dickson-lemma, upward-closed-sets-of-exponents, monomial-order, standard-monomial-orders, leading-exponent, multivariate-division, normal-form-modulo-an-ideal, groebner-basis]
proof: full
sources:
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.1 Term Ordering and Gröbner Bases, Definition 1.12 (p.8); 1.2 Polynomial Division and Polynomial Reduction, Definition 1.16 과 그 뒤의 문단 (pp.10–11)"
    checked: original
    note: "출처의 'reduced' 는 세 조건이다. 선두 단항식들이 LT(I) 를 최소로 생성하고, 선두계수가 모두 1 이고, g_i 의 받침과 LT(I) 의 공통부분이 g_i 의 선두 단항식 하나이다. 이 항목의 정의는 (가)와 (나)이고, 두 정의가 같은 열을 가리킨다는 것은 (2)와 표준꼴 항목의 (7)에서 나온다. Definition 1.16 은 어느 원소의 받침도 다른 원소의 선두 단항식으로 줄일 수 없는 열을 'interreduced' 라 하고, p.11 은 모닉이고 서로 다르며 interreduced 인 원소들의 그뢰브너 기저가 축소 그뢰브너 기저라고 적는다."
  - ref: guo-et-al-groebner-lean
    loc: "3.4 Buchberger Criteria, Example 1 (pp.9–10); 3.5 Reduced Gröbner Basis, Definition 9 (Minimal Gröbner Basis), Definition 10 (Reduced Gröbner Basis) (pp.10–11), Example 1 의 이어지는 부분 (pp.10–11), Theorem 9 (p.11)"
    checked: original
    note: "Definition 10 은 그뢰브너 기저이고, 모든 원소의 선두계수가 1 이고, 서로 다른 두 원소 p, q 에서 p 에 나타나는 단항식이 q 의 선두 단항식으로 나누어떨어지지 않는다는 세 조건이다. 이 항목의 정의와 같고, 출처는 열 대신 집합으로 말한다. Theorem 9 가 존재와 유일성의 진술이다. 출처의 Example 1 은 선두항만 맞고 줄일 수 있는 항이 남은 기저를 한 번 줄여 축소 그뢰브너 기저를 얻는다. 반례 '줄일 수 있는 항이 남은 그뢰브너 기저'가 같은 발상이다."
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.2 Gröbner basis, Buchberger's Algorithm, Definition 2.19, Proposition 2.20 (p.31), Example 2.21 (pp.32–33), Example 2.21 뒤의 비고 3 (p.33)"
    checked: original
    note: "Proposition 2.20 은 축소 그뢰브너 기저가 늘어놓는 순서를 빼면 하나뿐이라는 진술이고, 증명은 다른 책을 가리킨다. 이어서 그뢰브너 기저에서 축소 그뢰브너 기저를 얻는 두 단계를 적는다. 선두항이 다른 원소의 선두항으로 나누어떨어지는 원소를 빼고, 남은 원소를 나머지 원소들로 나눈 나머지로 바꾼다. (4)가 이 방법이고, 두 번째 단계를 원래의 그뢰브너 기저로 나누는 것으로 적었다. Example 2.21 은 x³ − 2xy 와 x²y − 2y² + x 에서 다섯 원소의 그뢰브너 기저를 얻고 두 단계로 축소 그뢰브너 기저 x², xy, y² − x/2 에 이른다. 비고 3 은 식이 모두 일차이면 축소 그뢰브너 기저가 선형대수의 사다리꼴이라고 말한다. 예시 '일차식으로 생성한 아이디얼'이 그 작은 경우이다."
  - ref: li-groebner-solvable-polynomial-algebras
    loc: "1.3 The Noetherianess, Theorem 1.3.2 (p.16)"
    checked: original
    note: "출처는 선두 단항식이 극소인 원소를 모아 유한한 왼쪽 그뢰브너 기저를 얻는다. (1)은 극소 원소마다 표준꼴로 정한 원소 하나만 쓴다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수, $F$는 [[field|체]]이고 $P = F[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. $\mathbb{Z}_{\ge 0}^n$ 위의 [[monomial-order|단항식 순서]] $\preceq$를 하나 정해 두고, 선두 지수 $\operatorname{lead}$, 선두계수 $\operatorname{lc}$, [[groebner-basis|그뢰브너 기저]], [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 $\operatorname{Lead}(I)$와 $\operatorname{nf}_I$는 모두 이 순서에 관한 것으로 한다. 성분별 순서 $\le$는 [[exponent-vectors|지수 벡터]]의 것이고, 극소 원소의 집합 $\operatorname{Min}$은 [[dickson-lemma|딕슨 보조정리]]의 것이다.

$I$가 $P$의 [[ideal|아이디얼]]이라 하자. $I$의 그뢰브너 기저 $G = (g_1, \dots, g_s)$가 $I$의 **축소 그뢰브너 기저**(reduced Gröbner basis)인 것은 정확히 다음 두 조건이 모두 성립할 때이다.

- (가) 모든 $i$에서 $\operatorname{lc}(g_i) = 1$이다.
- (나) $i \ne j$이고 $\beta \in \operatorname{supp} g_j$이면 $\operatorname{lead}(g_i) \le \beta$가 아니다.

$M = \operatorname{Min}(\operatorname{Lead}(I))$로 두고, $\mu \in M$마다 $g_\mu = X^\mu - \operatorname{nf}_I(X^\mu)$로 둔다. $M$은 유한집합이고, $g_\mu$는 $\operatorname{lead}(g_\mu) = \mu$이고 $\operatorname{lc}(g_\mu) = 1$인 $I$의 원소이다. 다음이 성립한다.

1. (존재) $\mu^{(1)}, \dots, \mu^{(s)}$가 $M$의 원소를 빠짐없이 한 번씩 늘어놓은 열이면 $(g_{\mu^{(1)}}, \dots, g_{\mu^{(s)}})$는 $I$의 축소 그뢰브너 기저이다.
2. (유일성) $(g_1, \dots, g_s)$가 $I$의 축소 그뢰브너 기저이면 $s = |M|$이고, $i$에 $\operatorname{lead}(g_i)$를 대응시키는 함수 $\{1, \dots, s\} \to M$은 전단사이며, 모든 $i$에서 $\mu = \operatorname{lead}(g_i)$로 두면 $g_i = g_\mu$이다. 따라서 $I$의 축소 그뢰브너 기저는 모두 집합 $\{g_\mu : \mu \in M\}$의 원소를 한 번씩 늘어놓은 열이다.

   그래서 집합 $\{g_\mu : \mu \in M\}$도 $I$의 축소 그뢰브너 기저라고 부른다.
3. (아이디얼의 비교) $J$도 $P$의 아이디얼이라 하자. $I = J$인 것은 정확히 $I$와 $J$의 축소 그뢰브너 기저가 집합으로 같을 때이다.
4. (그뢰브너 기저에서 얻기) $G = (g_1, \dots, g_s)$가 $I$의 아무 그뢰브너 기저라 하자. $\mu \in M$이면 $\operatorname{lead}(g_i) = \mu$인 $i$가 있고, 그런 $i$마다
   $$
   \begin{aligned}
   g_\mu = X^\mu + \operatorname{rem}_G(&\operatorname{lc}(g_i)^{-1} g_i \\
   &- X^\mu)
   \end{aligned}
   $$
   이다. $\operatorname{rem}_G$는 [[multivariate-division|여러 다항식으로 나누는 나눗셈]]의 나머지이다.
5. (작은 경우) $\{0\}$의 축소 그뢰브너 기저는 공집합이고 $P$의 축소 그뢰브너 기저는 $\{1\}$이다. $g \ne 0$이면 주 아이디얼 $gP$의 축소 그뢰브너 기저는 $\{\operatorname{lc}(g)^{-1} g\}$이다.
6. (한 변수) $n = 1$이고 $I \ne \{0\}$이라 하자. [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (4)의 (i)의 동형사상 $F[X] \to F[X_1]$에 의한 원상을 $I_0$이라 하고, $h$를 [[principal-ideal-domain|주 아이디얼 정역]]의 (4)의 (i)에서 $F[X]$의 아이디얼 $I_0$에 대해 하나뿐인 모닉 다항식, 곧 $I_0 = hF[X]$인 것이라 하자. $I$의 축소 그뢰브너 기저의 원소는 $h$의 상 하나이다.
:::

:::english
Let $n \ge 0$ be an integer, $F$ a field and $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables. Fix a monomial order $\preceq$ on $\mathbb{Z}_{\ge 0}^n$; the leading exponent $\operatorname{lead}$, the leading coefficient $\operatorname{lc}$, Gröbner bases, and the set $\operatorname{Lead}(I)$ and the map $\operatorname{nf}_I$ of the entry on normal forms modulo an ideal all refer to this order. The componentwise order $\le$ is that of the entry on exponent vectors, and the set $\operatorname{Min}$ of minimal elements is that of Dickson's lemma.

Let $I$ be an ideal of $P$. A Gröbner basis $G = (g_1, \dots, g_s)$ of $I$ is a **reduced Gröbner basis** of $I$ if and only if both of the following conditions hold.

- (a) $\operatorname{lc}(g_i) = 1$ for every $i$.
- (b) If $i \ne j$ and $\beta \in \operatorname{supp} g_j$, then $\operatorname{lead}(g_i) \le \beta$ does not hold.

Put $M = \operatorname{Min}(\operatorname{Lead}(I))$, and for $\mu \in M$ put $g_\mu = X^\mu - \operatorname{nf}_I(X^\mu)$. The set $M$ is finite, and $g_\mu$ is an element of $I$ with $\operatorname{lead}(g_\mu) = \mu$ and $\operatorname{lc}(g_\mu) = 1$. The following hold.

1. (Existence) If $\mu^{(1)}, \dots, \mu^{(s)}$ is a sequence listing every element of $M$ exactly once, then $(g_{\mu^{(1)}}, \dots, g_{\mu^{(s)}})$ is a reduced Gröbner basis of $I$.
2. (Uniqueness) If $(g_1, \dots, g_s)$ is a reduced Gröbner basis of $I$, then $s = |M|$, the function $\{1, \dots, s\} \to M$ sending $i$ to $\operatorname{lead}(g_i)$ is a bijection, and $g_i = g_\mu$ for every $i$, where $\mu = \operatorname{lead}(g_i)$. Hence every reduced Gröbner basis of $I$ is a sequence listing the elements of the set $\{g_\mu : \mu \in M\}$ once each.

   For this reason the set $\{g_\mu : \mu \in M\}$ is also called the reduced Gröbner basis of $I$.
3. (Comparing ideals) Let $J$ also be an ideal of $P$. Then $I = J$ if and only if the reduced Gröbner bases of $I$ and $J$ are equal as sets.
4. (From any Gröbner basis) Let $G = (g_1, \dots, g_s)$ be any Gröbner basis of $I$. If $\mu \in M$, then there is an $i$ with $\operatorname{lead}(g_i) = \mu$, and for every such $i$
   $$
   \begin{aligned}
   g_\mu = X^\mu + \operatorname{rem}_G(&\operatorname{lc}(g_i)^{-1} g_i \\
   &- X^\mu).
   \end{aligned}
   $$
   Here $\operatorname{rem}_G$ is the remainder of the division by several polynomials.
5. (Small cases) The reduced Gröbner basis of $\{0\}$ is the empty set, and that of $P$ is $\{1\}$. If $g \ne 0$, then the reduced Gröbner basis of the principal ideal $gP$ is $\{\operatorname{lc}(g)^{-1} g\}$.
6. (One variable) Let $n = 1$ and $I \ne \{0\}$. Let $I_0$ be the preimage of $I$ under the isomorphism $F[X] \to F[X_1]$ of (4)(i) of the entry on separating one indeterminate, and let $h$ be the unique monic polynomial that (4)(i) of the entry on principal ideal domains gives for the ideal $I_0$ of $F[X]$, that is, the one with $I_0 = hF[X]$. Then the only element of the reduced Gröbner basis of $I$ is the image of $h$.
:::

## 직관

그뢰브너 기저에는 군더더기가 있을 수 있습니다. 아이디얼의 영이 아닌 원소를 마음대로 덧붙여도 여전히 그뢰브너 기저이기 때문입니다. 군더더기를 없애면 무엇이 남을까요?

먼저 선두 지수가 꼭 필요한 것만 남깁니다. $\operatorname{Lead}(I)$의 극소 원소는 반드시 어떤 $g_i$의 선두 지수여야 하고, 극소가 아닌 선두 지수를 가진 원소는 빼도 됩니다. 그러면 극소 원소마다 하나씩 남습니다. 다음에 선두계수로 나누어 선두항을 $X^\mu$로 맞춥니다. 끝으로 선두항 아래의 항들 가운데 지울 수 있는 것을 모두 지웁니다. 지우고 남은 아랫부분은 $-X^\mu$의 표준꼴이 될 수밖에 없습니다. 표준꼴은 하나뿐이므로 다항식도 하나뿐입니다.

한 변수에서 영이 아닌 아이디얼을 모닉 생성원 하나로 나타낼 수 있었던 것처럼, 여러 변수에서는 축소 그뢰브너 기저가 아이디얼의 이름표가 됩니다. 두 아이디얼이 같은지는 이름표를 비교하면 됩니다. 다만 단항식 순서를 바꾸면 이름표도 바뀔 수 있습니다.

## 증명

:::idea
축소 그뢰브너 기저의 선두 지수들이 정확히 $M$이고 하나씩이라는 것을 먼저 보인다. 그다음 $X^\mu - g_i$가 $X^\mu$의 표준꼴의 두 조건을 만족하는지 확인한다.
:::

:::hint
유일성: $\operatorname{lead}(g_i)$는 $\operatorname{Lead}(I)$의 원소이므로 그 아래에 $M$의 원소 $\mu$가 있고, $\mu$는 어떤 $\operatorname{lead}(g_j)$입니다. (나)에서 $\beta = \operatorname{lead}(g_i)$로 두면 $i$와 $j$는 어떤 관계인가요?
:::

:::hint
$g_i$의 받침에서 선두 지수를 뺀 것이 $\operatorname{Lead}(I)$와 만나지 않음을 보이세요. 받침의 원소 $\beta$ 아래에 있는 선두 지수가 $g_i$의 것인 경우와 다른 $g_j$의 것인 경우로 나눕니다.
:::

:::proof
“그뢰브너 (2)”, “표준꼴 (7)”처럼 쓴 것은 각각 [[groebner-basis|그뢰브너 기저]]와 [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 번호이다. $M$이 [[finite-set|유한집합]]이라는 것은 [[dickson-lemma|딕슨 보조정리]]의 (2)이고, $g_\mu$에 관한 문장은 표준꼴 (7)이다. 같은 (7)에 의해
$$
\operatorname{supp} g_\mu \cap \operatorname{Lead}(I) = \{\mu\}
$$
이다. 이것을 "받침의 식"이라 부르자.

**1의 증명.** 그뢰브너 (4)에 의해 이 열은 $I$의 그뢰브너 기저이고, (가)는 이미 보았다. (나)를 보이자. $i \ne j$, $\mu = \mu^{(i)}$, $\nu = \mu^{(j)}$라 하면 $\mu \ne \nu$이다. $\beta \in \operatorname{supp} g_\nu$이고 $\mu \le \beta$라 하자. $\operatorname{Lead}(I)$는 [[upward-closed-sets-of-exponents|위로 닫혀 있으므로]](표준꼴 (1)의 (i)) $\beta \in \operatorname{Lead}(I)$이고, 받침의 식에 의해 $\beta = \nu$이다. 그러면 $\mu \le \nu$이고 $\mu \ne \nu$인데, 이것은 $\nu$가 $\operatorname{Lead}(I)$의 극소 원소라는 것에 어긋난다.

**2의 증명.** $\lambda_i = \operatorname{lead}(g_i)$로 쓴다.

첫째, $\lambda_i \in M$이다. $\lambda_i \in \operatorname{Lead}(I)$이므로 딕슨 보조정리의 (1)에 의해 $\mu \le \lambda_i$인 $\mu \in M$이 있고, 그뢰브너 (2)의 (v)에 의해 $\mu = \lambda_j$인 $j$가 있다. $j \ne i$이면 $\lambda_i \in \operatorname{supp} g_i$이고 $\lambda_j \le \lambda_i$이므로 (나)에 어긋난다. 따라서 $j = i$이고 $\lambda_i = \mu \in M$이다.

둘째, $i$에 $\lambda_i$를 대응시키는 함수 $\{1, \dots, s\} \to M$은 그뢰브너 (2)의 (v)에 의해 전사이다. $i \ne j$이고 $\lambda_i = \lambda_j$이면 $\lambda_j \in \operatorname{supp} g_j$이고 $\lambda_i \le \lambda_j$이므로 (나)에 어긋난다. 따라서 단사이고, 전단사이다. 그러므로 $s = |M|$이다.

셋째, $\mu = \lambda_i$라 하고 $r = X^\mu - g_i$라 하자. $X^\mu - r = g_i \in I$이다. $\operatorname{lc}(g_i) = 1$이므로 [[leading-exponent|선두 지수와 선두계수]]의 (6)에 의해 $\operatorname{supp} r = \operatorname{supp} g_i - \{\mu\}$이고, 그 원소는 모두 $\mu$보다 $\preceq$로 작다. $\beta \in \operatorname{supp} r \cap \operatorname{Lead}(I)$가 있다고 하자. $G$가 그뢰브너 기저이므로 그뢰브너 (2)의 (ii)에 의해 $\lambda_j \le \beta$인 $j$가 있다. $j \ne i$이면 $\beta \in \operatorname{supp} g_i$이므로 (나)에 어긋난다. $j = i$이면 $\mu \le \beta$이고 [[monomial-order|단항식 순서]]의 (2)에 의해 $\mu \preceq \beta$인데, $\beta \prec \mu$이므로 어긋난다. 따라서 $\operatorname{supp} r \cap \operatorname{Lead}(I) = \emptyset$이다. 표준꼴 (2)의 유일성에 의해 $r = \operatorname{nf}_I(X^\mu)$이고 $g_i = X^\mu - r = g_\mu$이다.

$\mu \ne \nu$이면 $\operatorname{lead}(g_\mu) \ne \operatorname{lead}(g_\nu)$이므로 $g_\mu \ne g_\nu$이다. 따라서 열 $(g_1, \dots, g_s)$는 집합 $\{g_\mu : \mu \in M\}$의 원소를 한 번씩 늘어놓은 것이다.

**3의 증명.** $I = J$이면 집합 $\{g_\mu : \mu \in M\}$은 $I$로 정해지므로 같다. 거꾸로 두 집합이 같으면 그 원소를 늘어놓은 열 하나가 (1)에 의해 $I$의 그뢰브너 기저이면서 $J$의 그뢰브너 기저이다. 그뢰브너 (1)에 의해 $I$와 $J$는 이 열로 생성한 아이디얼이므로 같다.

**4의 증명.** 그뢰브너 (2)의 (v)에 의해 $\operatorname{lead}(g_i) = \mu$인 $i$가 있다. $p = \operatorname{lc}(g_i)^{-1}g_i - X^\mu$라 하면 $X^\mu + p \in I$이므로 표준꼴 (3)과 (4)에 의해 $\operatorname{nf}_I(X^\mu) = -\operatorname{nf}_I(p)$이다. 그뢰브너 (2)의 (iv)에 의해 $\operatorname{nf}_I(p) = \operatorname{rem}_G(p)$이므로 $g_\mu = X^\mu + \operatorname{rem}_G(p)$이다.

**5의 증명.** $\operatorname{Lead}(\{0\}) = \emptyset$이므로 $M = \emptyset$이다. $\operatorname{Lead}(P) = \mathbb{Z}_{\ge 0}^n$이므로 $M = \{\mathbf{0}\}$이고, 표준꼴 (6)에 의해 $g_{\mathbf{0}} = 1 - 0 = 1$이다. $g \ne 0$이면 $\operatorname{lc}(g)^{-1}g$도 $gP$를 생성하므로 그뢰브너 (6)의 (iii)에 의해 길이 $1$인 열 $(\operatorname{lc}(g)^{-1}g)$는 $gP$의 그뢰브너 기저이다. (가)가 성립하고 (나)에는 확인할 것이 없으므로 축소 그뢰브너 기저이다.

**6의 증명.** 동형사상을 $\theta$로 쓰자. $\theta$는 전단사이므로 $I = \theta(I_0) = \theta(h)P$이다. $I_0 \ne \{0\}$이므로 $h$가 있고, 선두 지수와 선두계수의 (7)에 의해 $\operatorname{lc}(\theta(h))$는 $h$의 최고차계수 $1$이다. (5)의 마지막 문장을 쓴다.
:::

## 예시와 반례

:::example[두 순서에서 구한 축소 그뢰브너 기저]
$P = \mathbb{Q}[X, Y]$이고 $I = (XY - 1)P + (X^2 + Y)P$라 합시다.

[[standard-monomial-orders|차수 사전식 순서]]에서는 $\{X^2 + Y,\ XY - 1,\ Y^2 + X\}$가 $I$의 축소 그뢰브너 기저입니다. 셋째 다항식은 $Y^2 + X = Y(X^2 + Y) - X(XY - 1)$이므로 $I$에 속합니다. $f \in I$를 이 세 다항식의 열로 나눈 나머지는 $r = a + bX + cY$ 꼴이고 $I$에 속합니다. $X$에 $T$를, $Y$에 $-T^2$을 넣는 준동형 $P \to \mathbb{Q}[T]$([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (4))는 $I$의 원소를 $T^3 + 1$의 배수로 보내고 $r$을 $a + bT - cT^2$으로 보내므로 $r = 0$입니다. 따라서 그뢰브너 기저입니다. 선두계수는 모두 $1$이고, 선두항이 아닌 항의 지수 $(0, 1)$, $(0, 0)$, $(1, 0)$은 선두 지수 $(2, 0)$, $(1, 1)$, $(0, 2)$ 어느 것의 위에도 있지 않습니다.

사전식 순서에서는 $\{X + Y^2,\ Y^3 + 1\}$이 $I$의 축소 그뢰브너 기저입니다. 두 다항식은 $I$에 속합니다.
$$
\begin{aligned}
X + Y^2 &= Y(X^2 + Y) \\
&\quad - X(XY - 1), \\
Y^3 + 1 &= Y(X + Y^2) \\
&\quad - (XY - 1)
\end{aligned}
$$
선두 지수는 $(1, 0)$과 $(0, 3)$이므로, $f \in I$를 이 열로 나눈 나머지는 $r = a + bY + cY^2$ 꼴이고 $I$에 속합니다. $X$에 $-T^2$을, $Y$에 $T$를 넣는 준동형은 $XY - 1$을 $-(T^3 + 1)$로, $X^2 + Y$를 $T(T^3 + 1)$로 보내므로 $I$의 원소를 $T^3 + 1$의 배수로 보냅니다. $r$의 상 $a + bT + cT^2$은 $0$이거나 [[degree-of-a-polynomial|차수]]가 $2$ 이하이므로 $0$이고, $r = 0$입니다. 따라서 그뢰브너 기저이고, (가)와 (나)도 바로 확인됩니다.

같은 아이디얼인데 원소의 개수가 $3$과 $2$로 다릅니다.
:::

:::example[일차식으로 생성한 아이디얼]
$P = \mathbb{Q}[X, Y, Z]$에 사전식 순서를 주고 $I = (X + Y + Z)P + (X - Y)P$라 합시다. $u = X + \frac{1}{2}Z$, $v = Y + \frac{1}{2}Z$로 두면 $X + Y + Z = u + v$, $X - Y = u - v$이고 거꾸로 $2u$와 $2v$는 두 식의 합과 차입니다. 그래서 $I = uP + vP$입니다. $(u, v)$로 나눈 나머지는 $Z$만 나타나는 다항식이고, $X$와 $Y$에 $-\frac{1}{2}T$를, $Z$에 $T$를 넣는 준동형 $P \to \mathbb{Q}[T]$는 $u$와 $v$를 $0$으로 보내므로 $I$에 속하는 이런 다항식은 $0$뿐입니다. 따라서 $\{X + \frac{1}{2}Z,\ Y + \frac{1}{2}Z\}$가 $I$의 축소 그뢰브너 기저입니다. 연립일차방정식 $x + y + z = 0$, $x - y = 0$을 가우스 소거로 풀어 $x = -\frac{1}{2}z$, $y = -\frac{1}{2}z$를 얻는 것과 같은 계산입니다.
:::

:::counterexample[줄일 수 있는 항이 남은 그뢰브너 기저]
첫 예의 차수 사전식 순서에서 $X^2 + Y$를 $h = X^2 + XY + Y - 1$로 바꾼 열 $G = (h,\ XY - 1,\ Y^2 + X)$를 봅시다. $h = (X^2 + Y) + (XY - 1) \in I$이고 선두 지수는 그대로이므로 $G$는 $I$의 그뢰브너 기저이고 선두계수도 모두 $1$입니다. 그러나 $h$의 받침의 $(1, 1)$은 $XY - 1$의 선두 지수이므로 (나)가 성립하지 않습니다. (4)의 식으로 고치면 $\operatorname{rem}_G(XY + Y - 1) = Y$이므로 $g_{(2, 0)} = X^2 + Y$를 얻습니다.
:::

## 확인 질문

:::check[축소 그뢰브너 기저의 원소의 개수는 $I$를 생성하는 데 필요한 가장 적은 원소의 개수인가?]
그렇지 않을 수 있습니다. 첫 예의 $I$는 두 다항식으로 생성되지만 차수 사전식 순서의 축소 그뢰브너 기저는 원소가 $3$개입니다. 원소의 개수는 $\operatorname{Lead}(I)$의 극소 원소의 개수입니다.
:::

:::check[차수 사전식 순서에서 $\{X^2 - Y,\ 2XY - 1\}$이 어떤 아이디얼의 축소 그뢰브너 기저일 수 있는가?]
그럴 수 없습니다. $2XY - 1$의 선두계수가 $2$이므로 (가)에 어긋납니다. 이 집합이 그뢰브너 기저인지 따져 볼 필요도 없습니다.
:::
