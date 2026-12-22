---
title: 여러 다항식으로 나누는 나눗셈
title_en: Division by Several Multivariate Polynomials
aliases: [다변수 나눗셈 정리, 여러 변수의 나눗셈 정리, multivariate division, division with remainder]
kind: theorem
field: ring-theory
msc: ["13P10"]
level: undergrad
summary: 체 위의 여러 변수 다항식을 영이 아닌 다항식의 유한 열로 나눈다. 지수 벡터를 나누는 다항식의 번호마다 한 조각씩, 나머지에 한 조각을 주어 서로 겹치지 않게 나누어 두면, 몫들과 나머지가 정확히 하나로 정해지고 나머지를 취하는 것이 선형이라는 것을 증명한다.
requires: [set, subset, well-ordering-principle, well-ordered-set, transfinite-induction, field, finite-sums-in-a-ring, ideal-generated-by-finitely-many-elements, polynomial-ring, degree-of-a-polynomial, division-algorithm-for-polynomials, exponent-vectors, polynomial-ring-in-several-variables, separating-one-indeterminate, monomial-order, monomial-orders-are-well-orderings, standard-monomial-orders, leading-exponent]
proof: full
sources:
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.2 Gröbner basis, Multivariate polynomial division, 식 (2.88)과 Algorithm 2 (p.29)"
    checked: original
    note: "출처는 나눗셈을 알고리즘으로 준다. 선두항을 나누는 다항식 가운데 번호가 가장 작은 것으로 빼고, 없으면 선두항을 나머지로 옮긴다. 이 항목의 조각 Δ₁, …, Δ_s, Δ₀ 는 그 선택을 지수 벡터의 집합으로 적은 것이다. 출처는 같은 쪽에서 나머지가 나누는 다항식의 순서에 따라 달라진다고 말한다."
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.2 Polynomial Division and Polynomial Reduction, Definition 1.14, Algorithm 1 (p.9), Algorithm 2 (p.10)"
    checked: original
    note: "Definition 1.14 는 f = q₁g₁ + ⋯ + q_cg_c + r 이면서 q_i = 0 이거나 LT(q_ig_i) ≤ LT(f) 이고, r = 0 이거나 LT(r) 이 LT(g₁), …, LT(g_c) 가 생성하는 아이디얼에 들지 않는 식을 나눗셈이라 하고, r 의 받침 전체에 조건을 걸면 'complete' 라 한다. 이어서 'It is important to notice that there is not a unique way to perform a division' 이라고 적는다. 이 항목의 (나)는 그보다 강한 조건이고, 그래서 몫과 나머지가 하나로 정해진다. Algorithm 1 은 번호가 가장 작은 다항식을 쓴다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.3.1 The case of principal ideals, Theorem 6.3.1 (p.490)과 증명의 힌트 (p.491); 6.3.2 The case of arbitrary ideals, Definition 6.3.5 (pp.496–498)"
    checked: original
    note: "Theorem 6.3.1 은 다항식 하나로 나누는 경우이고, 선두계수가 가역원이면 가환환 위에서 몫과 나머지가 하나뿐이라고 진술한다. 존재는 단항식의 무한 내림 열이 없다는 것으로, 유일성은 나누는 다항식의 영이 아닌 배수는 줄여진 꼴이 아니라는 것으로 보인다. s = 1 인 (2)가 체 위의 이 정리이다. Definition 6.3.5 는 여러 다항식으로 줄이는 것을 번호의 차례 없이 정하고, 나머지가 언제나 있지만 하나뿐이지는 않을 수 있다고 적는다. 받침이 Δ₀ 에 포함되는 다항식이 출처의 'b-reduced' 인 다항식이다."
  - ref: guo-et-al-groebner-lean
    loc: "3.2 Polynomial Division and Remainder, Definition 6, Theorem 1 (Existence of Remainders) (p.6)"
    checked: original
    note: "출처는 다항식의 집합으로 나눈 나머지를 'a remainder' 로 정의하고, 순서 있는 유한 열에 대해 나머지의 존재를 진술한다. 조건은 이 항목의 (3)의 부등식과 (다)이다."
  - ref: mathlib4-multivariate-polynomials
    loc: "Mathlib/RingTheory/MvPolynomial/Groebner.lean:120 (div), 221 (div_set), 232 (div_single)"
    checked: original
    note: "나누는 다항식들의 선두계수가 가역원일 때 몫과 나머지의 존재를 진술한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수, $F$는 [[field|체]]이고 $P = F[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. 계수 $\operatorname{coef}_\alpha$, 받침 $\operatorname{supp} f$, 단항식 $X^\alpha$는 그 항목의 것이고, 지수 벡터의 합과 차, 성분별 순서 $\le$는 [[exponent-vectors|지수 벡터]]의 것이다. $\mathbb{Z}_{\ge 0}^n$ 위의 [[monomial-order|단항식 순서]] $\preceq$를 하나 정해 두고, 선두 지수 $\operatorname{lead}$와 선두계수 $\operatorname{lc}$는 이 순서에 관한 [[leading-exponent|선두 지수와 선두계수]]의 것으로 한다.

$s \ge 0$은 정수이고 $G = (g_1, \dots, g_s)$는 $P$의 영이 아닌 원소의 길이 $s$인 열이다. 같은 다항식이 두 번 나와도 되고, $s = 0$이면 빈 열이다. $1 \le i \le s$일 때
$$
C_i = \{\beta \in \mathbb{Z}_{\ge 0}^n : \operatorname{lead}(g_i) \le \beta\}
$$
로 두고, $C_i$에 속하면서 $j < i$인 어느 $C_j$에도 속하지 않는 $\beta$ 전체의 집합을 $\Delta_i$로 쓴다. $C_1, \dots, C_s$ 가운데 어느 것에도 속하지 않는 $\beta$ 전체의 집합을 $\Delta_0$으로 쓴다. 이 집합들은 $\preceq$와 열 $G$에 따라 다르고, 공집합일 수 있다. 다음이 성립한다. 아래에서 $f, f' \in P$이고 $c \in F$이다.

1. (조각) 모든 $\beta \in \mathbb{Z}_{\ge 0}^n$은 $\Delta_0, \Delta_1, \dots, \Delta_s$ 가운데 꼭 하나에 속한다.
2. (나눗셈) 다음 세 조건을 모두 만족하는 $P$의 원소 $q_1, \dots, q_s, r$이 정확히 한 벌 있다.
   - (가) $f = q_1 g_1 + \cdots + q_s g_s + r$이다.
   - (나) 모든 $i \in \{1, \dots, s\}$와 모든 $\beta \in \operatorname{supp} q_i$에 대하여 $\beta + \operatorname{lead}(g_i) \in \Delta_i$이다.
   - (다) $\operatorname{supp} r \subseteq \Delta_0$이다.

   $q_i$를 $f$를 $G$로 나눈 $i$번째 **몫**(quotient), $r$을 **나머지**(remainder)라 하고 $r$을 $\operatorname{rem}_G(f)$로 쓴다.
3. (크기) $f \ne 0$이라 하자. $q_i \ne 0$이면 $q_i g_i \ne 0$이고 $\operatorname{lead}(q_i g_i) \in \Delta_i$, $\operatorname{lead}(q_i g_i) \preceq \operatorname{lead}(f)$이다. $r \ne 0$이면 $\operatorname{lead}(r) \in \Delta_0$, $\operatorname{lead}(r) \preceq \operatorname{lead}(f)$이다. 영이 아닌 $q_1 g_1, \dots, q_s g_s, r$의 선두 지수는 서로 다르고, 그 가운데 꼭 하나가 $\operatorname{lead}(f)$와 같다. 특히 $\operatorname{rem}_G(f) = 0$이면 $\operatorname{lead}(f)$는 어떤 $C_i$에 속한다.
4. (선형) $f + f'$의 $i$번째 몫은 $f$와 $f'$의 $i$번째 몫의 합이고 $cf$의 $i$번째 몫은 $f$의 $i$번째 몫의 $c$배이다. 또
   $$
   \begin{aligned}
   &\operatorname{rem}_G(f + f') \\
   &\quad = \operatorname{rem}_G(f) + \operatorname{rem}_G(f'), \\
   &\operatorname{rem}_G(cf) = c \operatorname{rem}_G(f)
   \end{aligned}
   $$
   이다.
5. (나머지가 자기 자신인 다항식, 나머지가 $0$인 다항식)
   - (i) $\operatorname{rem}_G(f) = f$인 것은 정확히 $\operatorname{supp} f \subseteq \Delta_0$일 때이다. 특히 $\operatorname{rem}_G(\operatorname{rem}_G(f)) = \operatorname{rem}_G(f)$이다.
   - (ii) $f - \operatorname{rem}_G(f)$는 [[ideal-generated-by-finitely-many-elements|아이디얼]] $g_1P + \cdots + g_sP$에 속한다. 따라서 $\operatorname{rem}_G(f) = 0$이면 $f \in g_1P + \cdots + g_sP$이다.
   - (iii) $\gamma \in \mathbb{Z}_{\ge 0}^n$이고 $\gamma + \operatorname{lead}(g_i) \in \Delta_i$이면 $\operatorname{rem}_G(cX^\gamma g_i) = 0$이고, $cX^\gamma g_i$의 $i$번째 몫은 $cX^\gamma$, 다른 몫은 모두 $0$이다.
6. (한 단계) $f \ne 0$이고 $\delta = \operatorname{lead}(f)$라 하자.
   - (i) $\delta \in \Delta_i$이고 $i \ge 1$이면, $t = \operatorname{lc}(f)\operatorname{lc}(g_i)^{-1} X^{\delta - \operatorname{lead}(g_i)}$와 $h = f - t g_i$에 대하여 $h = 0$이거나 $\operatorname{lead}(h) \prec \delta$이다. $f$의 $i$번째 몫은 $h$의 $i$번째 몫에 $t$를 더한 것이고, 다른 몫과 나머지는 $f$와 $h$에서 같다.
   - (ii) $\delta \in \Delta_0$이면, $h = f - \operatorname{lc}(f)X^\delta$에 대하여 $h = 0$이거나 $\operatorname{lead}(h) \prec \delta$이다. $\operatorname{rem}_G(f) = \operatorname{rem}_G(h) + \operatorname{lc}(f)X^\delta$이고 몫은 $f$와 $h$에서 모두 같다.
7. (작은 경우) $0$의 몫과 나머지는 모두 $0$이다. $s = 0$이면 $\operatorname{rem}_G(f) = f$이다. 어떤 $g_i$가 $0$이 아닌 상수 다항식이면 모든 $f$에서 $\operatorname{rem}_G(f) = 0$이다.
8. (한 변수) $n = 1$이고 $u, g \in F[X]$, $g \ne 0$이라 하자. $q$와 $\rho$를 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (2)에서 $u$를 $g$로 나눈 몫과 나머지라 하자. [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (4)의 (i)의 동형사상 $F[X] \to F[X_1]$에 의한 $u$, $g$, $q$, $\rho$의 상을 $u_1$, $g_1$, $q_1$, $\rho_1$이라 하면, $u_1$을 길이 $1$인 열 $(g_1)$로 나눈 몫은 $q_1$이고 나머지는 $\rho_1$이다.
:::

:::english
Let $n \ge 0$ be an integer, $F$ a field and $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables. The coefficients $\operatorname{coef}_\alpha$, the support $\operatorname{supp} f$ and the monomials $X^\alpha$ are those of that entry; sums and differences of exponent vectors and the componentwise order $\le$ are those of the entry on exponent vectors. Fix a monomial order $\preceq$ on $\mathbb{Z}_{\ge 0}^n$; the leading exponent $\operatorname{lead}$ and the leading coefficient $\operatorname{lc}$ are taken with respect to this order.

Let $s \ge 0$ be an integer and let $G = (g_1, \dots, g_s)$ be a sequence of length $s$ of nonzero elements of $P$. The same polynomial may occur twice, and $G$ is the empty sequence if $s = 0$. For $1 \le i \le s$ put
$$
C_i = \{\beta \in \mathbb{Z}_{\ge 0}^n : \operatorname{lead}(g_i) \le \beta\},
$$
and write $\Delta_i$ for the set of all $\beta$ that belong to $C_i$ but to no $C_j$ with $j < i$. Write $\Delta_0$ for the set of all $\beta$ that belong to none of $C_1, \dots, C_s$. These sets depend on $\preceq$ and on the sequence $G$, and they may be empty. The following hold. Below, $f, f' \in P$ and $c \in F$.

1. (Pieces) Every $\beta \in \mathbb{Z}_{\ge 0}^n$ belongs to exactly one of $\Delta_0, \Delta_1, \dots, \Delta_s$.
2. (Division) There is exactly one system of elements $q_1, \dots, q_s, r$ of $P$ satisfying all three of the following conditions.
   - (a) $f = q_1 g_1 + \cdots + q_s g_s + r$.
   - (b) $\beta + \operatorname{lead}(g_i) \in \Delta_i$ for every $i \in \{1, \dots, s\}$ and every $\beta \in \operatorname{supp} q_i$.
   - (c) $\operatorname{supp} r \subseteq \Delta_0$.

   We call $q_i$ the $i$-th **quotient** and $r$ the **remainder** of the division of $f$ by $G$, and write $\operatorname{rem}_G(f)$ for $r$.
3. (Size) Let $f \ne 0$. If $q_i \ne 0$, then $q_i g_i \ne 0$, $\operatorname{lead}(q_i g_i) \in \Delta_i$ and $\operatorname{lead}(q_i g_i) \preceq \operatorname{lead}(f)$. If $r \ne 0$, then $\operatorname{lead}(r) \in \Delta_0$ and $\operatorname{lead}(r) \preceq \operatorname{lead}(f)$. The leading exponents of the nonzero ones among $q_1 g_1, \dots, q_s g_s, r$ are distinct, and exactly one of them equals $\operatorname{lead}(f)$. In particular, if $\operatorname{rem}_G(f) = 0$, then $\operatorname{lead}(f)$ belongs to some $C_i$.
4. (Linearity) The $i$-th quotient of $f + f'$ is the sum of the $i$-th quotients of $f$ and $f'$, and the $i$-th quotient of $cf$ is $c$ times the $i$-th quotient of $f$. Moreover,
   $$
   \begin{aligned}
   &\operatorname{rem}_G(f + f') \\
   &\quad = \operatorname{rem}_G(f) + \operatorname{rem}_G(f'), \\
   &\operatorname{rem}_G(cf) = c \operatorname{rem}_G(f).
   \end{aligned}
   $$
5. (Polynomials equal to their remainder, polynomials with remainder $0$)
   - (i) $\operatorname{rem}_G(f) = f$ if and only if $\operatorname{supp} f \subseteq \Delta_0$. In particular, $\operatorname{rem}_G(\operatorname{rem}_G(f)) = \operatorname{rem}_G(f)$.
   - (ii) $f - \operatorname{rem}_G(f)$ belongs to the ideal $g_1P + \cdots + g_sP$. Hence if $\operatorname{rem}_G(f) = 0$, then $f \in g_1P + \cdots + g_sP$.
   - (iii) If $\gamma \in \mathbb{Z}_{\ge 0}^n$ and $\gamma + \operatorname{lead}(g_i) \in \Delta_i$, then $\operatorname{rem}_G(cX^\gamma g_i) = 0$, the $i$-th quotient of $cX^\gamma g_i$ is $cX^\gamma$, and all other quotients are $0$.
6. (One step) Let $f \ne 0$ and $\delta = \operatorname{lead}(f)$.
   - (i) If $\delta \in \Delta_i$ with $i \ge 1$, then for $t = \operatorname{lc}(f)\operatorname{lc}(g_i)^{-1} X^{\delta - \operatorname{lead}(g_i)}$ and $h = f - t g_i$ we have $h = 0$ or $\operatorname{lead}(h) \prec \delta$. The $i$-th quotient of $f$ is the $i$-th quotient of $h$ plus $t$, and the other quotients and the remainder are the same for $f$ and $h$.
   - (ii) If $\delta \in \Delta_0$, then for $h = f - \operatorname{lc}(f)X^\delta$ we have $h = 0$ or $\operatorname{lead}(h) \prec \delta$. Moreover, $\operatorname{rem}_G(f) = \operatorname{rem}_G(h) + \operatorname{lc}(f)X^\delta$, and all quotients are the same for $f$ and $h$.
7. (Small cases) All quotients and the remainder of $0$ are $0$. If $s = 0$, then $\operatorname{rem}_G(f) = f$. If some $g_i$ is a nonzero constant polynomial, then $\operatorname{rem}_G(f) = 0$ for every $f$.
8. (One variable) Let $n = 1$ and $u, g \in F[X]$ with $g \ne 0$. Let $q$ and $\rho$ be the quotient and the remainder of $u$ on division by $g$ in the sense of (2) of the division theorem for polynomials. If $u_1$, $g_1$, $q_1$, $\rho_1$ are the images of $u$, $g$, $q$, $\rho$ under the isomorphism $F[X] \to F[X_1]$ of (4)(i) of the entry on separating one indeterminate, then dividing $u_1$ by the sequence $(g_1)$ of length $1$ gives the quotient $q_1$ and the remainder $\rho_1$.
:::

## 직관

한 변수의 나눗셈은 가장 높은 항을 나누는 식의 배수로 지우는 일을 되풀이합니다. 변수가 여럿이고 나누는 식도 여럿이면 두 가지가 달라집니다. 첫째, 가장 높은 항을 지울 수 있는 식이 둘 이상일 수 있습니다. 둘째, 가장 높은 항을 어느 식으로도 지울 수 없는데 그보다 낮은 항은 지울 수 있는 경우가 있습니다.

둘째 문제는 지울 수 없는 항을 나머지로 옮겨 놓고 다음 항으로 가면 됩니다. 첫째 문제는 규칙을 정해 없앱니다. 지울 수 있는 식이 여럿이면 번호가 가장 작은 것을 씁니다. 이 규칙은 지수 벡터 하나하나에 담당자를 정해 주는 것과 같습니다. $\Delta_i$는 $g_i$가 지우는 자리이고 $\Delta_0$은 아무도 지우지 못하는 자리입니다.

담당 구역이 겹치지 않으므로 답이 하나로 정해집니다. 서로 다른 구역에서 온 다항식 $q_1g_1, \dots, q_sg_s, r$은 $0$이 아니면 선두 지수가 서로 다르고, 그래서 더해도 선두항끼리 지워지지 않습니다. 어떤 $f$를 두 방법으로 적었다면 두 식을 뺀 것이 $0$인데, 선두 지수가 서로 다른 영이 아닌 다항식의 합은 $0$일 수 없으니 두 식은 처음부터 같습니다.

나머지가 하나로 정해지는 것은 열 $G$를 차례까지 정해 둔 뒤의 일입니다. 같은 다항식들을 다른 차례로 늘어놓으면 구역이 달라지고, 몫과 나머지도 달라질 수 있습니다.

## 증명

:::idea
유일성은 두 답을 빼서 얻은 $0 = \sum u_i g_i + v$에서 영이 아닌 항들의 선두 지수가 서로 다른 조각에 들어 있음을 본다. 존재는 단항식 순서가 정렬 순서이므로 선두 지수에 대한 초한 귀납으로 보인다. 한 단계마다 선두항을 담당 구역에 맞게 지우거나 나머지로 옮긴다. 나머지 성질은 모두 유일성에서 나온다. 조건을 만족하는 식을 하나 적으면 그것이 답이기 때문이다.
:::

:::hint
두 답 $q_i$, $q_i'$의 차 $u_i$의 받침은 두 받침의 합집합에 포함됩니다. $u_i \ne 0$이면 $\operatorname{lead}(u_i g_i)$는 어느 조각에 속하나요?
:::

:::hint
존재를 보일 때, $f$의 선두 지수 $\delta$가 $\Delta_i$에 속하면 $g_i$의 어떤 배수를 빼야 선두항이 지워지나요? 그 배수를 몫에 더해도 (나)가 유지되는지 확인하세요.
:::

:::proof
“선두 (2)”처럼 쓴 것은 [[leading-exponent|선두 지수와 선두계수]]의 번호이고, “다항식 (6)”처럼 쓴 것은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 번호이다. $F$가 체이므로 $\operatorname{lc}(g_i)$는 모두 가역원이고, 선두 (3)의 (ii)와 (4)의 가정이 늘 성립한다. $\lambda_i = \operatorname{lead}(g_i)$로 쓴다.

**1의 증명.** $\beta$가 어느 $C_i$에도 속하지 않으면 $\beta \in \Delta_0$이고, $\beta \notin C_i$이므로 $i \ge 1$인 $\Delta_i$에는 속하지 않는다. $\beta \in C_i$인 $i$가 있으면 $\beta \notin \Delta_0$이고, [[well-ordering-principle|정렬 원리]]에 의해 그런 $i$ 가운데 가장 작은 것 $m$이 있다. $\beta \in \Delta_m$이고, $i < m$이면 $\beta \notin C_i$, $i > m$이면 $\beta \in C_m$이므로 $\beta \notin \Delta_i$이다.

**2의 유일성.** $q_1, \dots, q_s, r$과 $q_1', \dots, q_s', r'$이 둘 다 (가)–(다)를 만족한다고 하자. $u_i = q_i - q_i'$, $v = r - r'$이라 하면
$$
u_1 g_1 + \cdots + u_s g_s + v = 0
$$
이다. 다항식 (6)의 (i)에 의해 $\operatorname{supp} u_i \subseteq \operatorname{supp} q_i \cup \operatorname{supp} q_i'$이므로 모든 $\beta \in \operatorname{supp} u_i$에서 $\beta + \lambda_i \in \Delta_i$이고, 같은 까닭으로 $\operatorname{supp} v \subseteq \Delta_0$이다.

$u_i \ne 0$이면 선두 (3)의 (ii)에 의해 $u_i g_i \ne 0$이고 $\operatorname{lead}(u_i g_i) = \operatorname{lead}(u_i) + \lambda_i$이다. $\operatorname{lead}(u_i) \in \operatorname{supp} u_i$이므로 이것은 $\Delta_i$에 속한다. $v \ne 0$이면 $\operatorname{lead}(v) \in \operatorname{supp} v \subseteq \Delta_0$이다. (1)에 의해 $\Delta_0, \dots, \Delta_s$는 둘씩 서로소이므로, $u_1 g_1, \dots, u_s g_s, v$ 가운데 영이 아닌 것들의 선두 지수는 서로 다르다. 영이 아닌 것이 하나라도 있으면 선두 (2)의 (ii)에 의해 그것들의 합은 $0$이 아니다. 그런데 합은 $0$이므로 $u_1 g_1, \dots, u_s g_s, v$가 모두 $0$이다. $u_i \ne 0$이면 $u_i g_i \ne 0$이므로 모든 $u_i$가 $0$이다. 따라서 $q_i = q_i'$이고 $r = r'$이다.

**2의 존재.** $f = 0$이면 $q_i = 0$, $r = 0$이 (가)–(다)를 만족한다. $\delta \in \mathbb{Z}_{\ge 0}^n$에 대한 열린 문장 $Q(\delta)$를 "$\operatorname{lead}(f) = \delta$인 모든 영이 아닌 $f \in P$에 대하여 (가)–(다)를 만족하는 $q_1, \dots, q_s, r$이 있다"로 두자. [[monomial-orders-are-well-orderings|단항식 순서는 정렬 순서이다]]의 (1)에 의해 $(\mathbb{Z}_{\ge 0}^n, \preceq)$는 정렬집합이므로 [[transfinite-induction|초한 귀납법]]의 (1)을 쓸 수 있다. $\delta$보다 작은 모든 $\varepsilon$에서 $Q(\varepsilon)$이 참이라 하고 $\operatorname{lead}(f) = \delta$라 하자. (1)에 의해 $\delta$는 조각 하나에 속한다.

$i \ge 1$이고 $\delta \in \Delta_i$인 경우. $\lambda_i \le \delta$이므로 $\delta - \lambda_i$가 있다. $t = \operatorname{lc}(f)\operatorname{lc}(g_i)^{-1}X^{\delta - \lambda_i}$, $h = f - t g_i$라 하자. 선두 (4)에 의해 $\operatorname{lead}(t g_i) = \delta$이고 $\operatorname{lc}(t g_i) = \operatorname{lc}(f)$이다. 따라서 $\operatorname{coef}_\delta(h) = 0$이다. $h \ne 0$이면 선두 (2)의 (i)에 의해 $\operatorname{lead}(h) \preceq \delta$이고, $\operatorname{coef}_\delta(h) = 0$이므로 $\operatorname{lead}(h) \prec \delta$이다. $h = 0$이면 위에서, $h \ne 0$이면 귀납 가정으로 $h$에 대하여 (가)–(다)를 만족하는 $q_1, \dots, q_s, r$이 있다. $q_i$를 $q_i + t$로 바꾸면 $f = h + t g_i$에 대한 (가)가 성립한다. $\operatorname{supp}(q_i + t) \subseteq \operatorname{supp} q_i \cup \{\delta - \lambda_i\}$이고 $(\delta - \lambda_i) + \lambda_i = \delta \in \Delta_i$이므로 (나)도 성립하고, (다)는 그대로이다.

$\delta \in \Delta_0$인 경우. $h = f - \operatorname{lc}(f)X^\delta$라 하면 선두 (6)에 의해 $h = 0$이거나 $\operatorname{lead}(h) \prec \delta$이다. 앞과 같이 $h$에 대한 $q_1, \dots, q_s, r$이 있고, $r$을 $r + \operatorname{lc}(f)X^\delta$로 바꾸면 $f$에 대한 (가)가 성립한다. 받침에 더해질 수 있는 것은 $\delta \in \Delta_0$뿐이므로 (다)가 성립하고, (나)는 그대로이다.

따라서 $Q(\delta)$가 참이고, 모든 $\delta$에서 $Q(\delta)$가 참이다. 귀납 단계에서는 "있다"는 명제만 썼고 몫과 나머지를 미리 골라 두지 않았다.

**3의 증명.** $q_i \ne 0$이면 유일성의 증명에서와 같이 $q_i g_i \ne 0$이고 $\operatorname{lead}(q_i g_i) \in \Delta_i$이며, $r \ne 0$이면 $\operatorname{lead}(r) \in \Delta_0$이다. $q_i = 0$이면 $q_i g_i = 0$이다. 그러므로 $q_1 g_1, \dots, q_s g_s, r$ 가운데 영이 아닌 것들의 선두 지수는 서로 다르다. 합 $f$가 $0$이 아니므로 영이 아닌 것이 있고, 선두 (2)의 (ii)에 의해 $\operatorname{lead}(f)$는 그 선두 지수들 가운데 최대인 것이다. 따라서 각각은 $\operatorname{lead}(f)$ 이하이고 꼭 하나가 $\operatorname{lead}(f)$와 같다. $r = 0$이면 그 하나는 어떤 $q_i g_i$이고 $\operatorname{lead}(f) \in \Delta_i \subseteq C_i$이다.

**4의 증명.** $f$와 $f'$의 몫과 나머지를 각각 $q_i$, $r$과 $q_i'$, $r'$이라 하자. $q_i + q_i'$과 $r + r'$은 $f + f'$에 대한 (가)를 만족하고, $\operatorname{supp}(q_i + q_i') \subseteq \operatorname{supp} q_i \cup \operatorname{supp} q_i'$, $\operatorname{supp}(r + r') \subseteq \operatorname{supp} r \cup \operatorname{supp} r'$이므로 (나), (다)도 만족한다. (2)의 유일성에 의해 이것이 $f + f'$의 몫과 나머지이다. $c q_i$와 $cr$도 $\operatorname{supp}(cq_i) \subseteq \operatorname{supp} q_i$, $\operatorname{supp}(cr) \subseteq \operatorname{supp} r$이므로 $cf$에 대한 (가)–(다)를 만족한다.

**5의 증명.** (i) $\operatorname{supp} f \subseteq \Delta_0$이면 모든 몫을 $0$, 나머지를 $f$로 둔 것이 (가)–(다)를 만족하므로 $\operatorname{rem}_G(f) = f$이다. 거꾸로 $\operatorname{rem}_G(f) = f$이면 (다)에 의해 $\operatorname{supp} f \subseteq \Delta_0$이다. $\operatorname{supp} \operatorname{rem}_G(f) \subseteq \Delta_0$이므로 둘째 문장이 나온다.

(ii) (가)에 의해 $f - \operatorname{rem}_G(f) = q_1 g_1 + \cdots + q_s g_s$이다.

(iii) $i$번째 몫을 $cX^\gamma$, 다른 몫과 나머지를 $0$으로 두면 (가)와 (다)가 성립하고, $\operatorname{supp}(cX^\gamma) \subseteq \{\gamma\}$이므로 (나)도 성립한다.

**6의 증명.** $h = 0$이거나 $\operatorname{lead}(h) \prec \delta$라는 것은 (2)의 존재의 증명에서 보였다. (i) $f = h + t g_i$이고 $(\delta - \lambda_i) + \lambda_i = \delta \in \Delta_i$이므로, (5)의 (iii)에 의해 $t g_i$의 $i$번째 몫은 $t$이고 다른 몫과 나머지는 $0$이다. (4)에 의해 결론이 나온다. (ii) $f = h + \operatorname{lc}(f)X^\delta$이고 $\operatorname{supp}(\operatorname{lc}(f)X^\delta) = \{\delta\} \subseteq \Delta_0$이므로, 이 항의 몫은 모두 $0$이고 나머지는 자기 자신이다((5)의 (i)과 유일성). (4)에 의해 결론이 나온다.

**7의 증명.** 첫 문장은 모두 $0$으로 둔 것이 $f = 0$에서 (가)–(다)를 만족하기 때문이다. $s = 0$이면 $\Delta_0 = \mathbb{Z}_{\ge 0}^n$이므로 (5)의 (i)에서 나온다. $g_i$가 $0$이 아닌 상수 다항식이면 선두 (1)에 의해 $\lambda_i = \mathbf{0}$이고 $C_i = \mathbb{Z}_{\ge 0}^n$이다. 따라서 $\Delta_0 = \emptyset$이고 $\operatorname{supp} \operatorname{rem}_G(f) = \emptyset$이다.

**8의 증명.** 동형사상을 $u = gq + \rho$에 쓰면 $u_1 = q_1 g_1 + \rho_1$이다. 성분이 $j$인 길이 $1$의 지수 벡터를 $(j)$로 쓰고 $d = \deg g$라 하자. 선두 (7)에 의해 $\operatorname{lead}(g_1) = (d)$이므로 $\Delta_1 = \{(j) : j \ge d\}$, $\Delta_0 = \{(j) : j < d\}$이다. 모든 $\beta$에서 $(d) \le \beta + (d)$이므로 (나)가 성립한다. $\rho = 0$이거나 $\deg \rho < d$이고 $\operatorname{coef}_{(j)}(\rho_1) = \operatorname{coef}_j(\rho)$이므로 $\operatorname{supp} \rho_1 \subseteq \Delta_0$이다. (2)의 유일성에 의해 $q_1$과 $\rho_1$이 몫과 나머지이다.
:::

## 예시와 반례

:::example[두 다항식으로 나누기]
$P = \mathbb{Q}[X, Y]$에 [[standard-monomial-orders|사전식 순서]]를 주고 $G = (Y^2 - 2,\ XY + 1)$이라 합시다. 선두 지수는 $(0, 2)$와 $(1, 1)$이므로 조각은 다음과 같습니다.

- $\Delta_1$은 $\beta_2 \ge 2$인 $\beta$의 집합입니다.
- $\Delta_2$는 $\beta_1 \ge 1$이고 $\beta_2 = 1$인 $\beta$의 집합입니다.
- $\Delta_0$은 $\beta_2 = 0$인 $\beta$ 전체에 $(0, 1)$을 더한 집합입니다.

$f = XY^3 + X^2$은
$$
\begin{aligned}
f = {}& XY \cdot (Y^2 - 2) \\
&+ 2 \cdot (XY + 1) \\
&+ (X^2 - 2)
\end{aligned}
$$
로 쓸 수 있습니다. $(1, 1) + (0, 2) = (1, 3) \in \Delta_1$, $(0, 0) + (1, 1) = (1, 1) \in \Delta_2$이고, $X^2 - 2$의 받침 $\{(2, 0), (0, 0)\}$은 $\Delta_0$에 포함됩니다. 세 조건이 모두 성립하므로 몫은 $XY$와 $2$이고 $\operatorname{rem}_G(f) = X^2 - 2$입니다. 여기서는 $\operatorname{lead}(f) = (2, 0)$이 $\Delta_0$에 속하고, (3)에서 말한 꼭 하나는 나머지 $r$입니다.
:::

:::counterexample[(나)를 크기 조건으로 바꾼 경우]
앞의 $f$와 $G$에서
$$
\begin{aligned}
f = {}& (-1) \cdot (Y^2 - 2) \\
&+ Y^2 \cdot (XY + 1) \\
&+ (X^2 - 2)
\end{aligned}
$$
도 성립합니다. 나머지의 받침은 $\Delta_0$에 포함되고, 두 곱의 선두 지수 $(0, 2)$와 $(1, 3)$은 사전식 순서로 $\operatorname{lead}(f) = (2, 0)$보다 작습니다. 그런데 몫은 앞의 것과 다릅니다. 이 식은 (나)를 만족하지 않습니다. $(0, 2) + (1, 1) = (1, 3)$은 $\Delta_2$가 아니라 $\Delta_1$에 속합니다. 두 다항식의 차례를 바꾼 열로 나누면 이 식이 답이 됩니다.
:::

:::counterexample[정수 계수에서 나누지 못하는 다항식]
$\mathbb{Z}$는 체가 아닙니다. $\mathbb{Z}[X_1]$에서 $f = X_1$을 $g_1 = 2X_1$로 나누려 하면, $\Delta_0 = \{(0)\}$이므로 나머지는 상수 다항식이어야 합니다. $X_1 = q \cdot 2X_1 + r$에서 $X_1$의 계수를 비교하면 $1 = 2\operatorname{coef}_{(0)}(q)$인데, 이런 정수는 없습니다. (6)의 $t$에 $\operatorname{lc}(g_i)^{-1}$이 필요하기 때문입니다.
:::

## 확인 질문

:::check[열 $G$에서 $i < j$이고 $g_i = g_j$이면 $f$의 $j$번째 몫은 무엇인가?]
$0$입니다. $C_i = C_j$이므로 $\Delta_j = \emptyset$이고, (나)를 만족하려면 $\operatorname{supp} q_j = \emptyset$이어야 합니다.
:::

:::check[$f$의 나머지가 $X + 1$이고 $f'$의 나머지가 $X - Y$이면 $f - f'$을 같은 $G$로 나눈 나머지는?]
(4)에 의해 $\operatorname{rem}_G(f - f') = (X + 1) - (X - Y) = Y + 1$입니다. $f$와 $f'$이 무엇인지 알 필요가 없습니다.
:::
