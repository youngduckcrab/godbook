---
title: 아이디얼에 대한 표준꼴
title_en: Normal Form Modulo an Ideal
aliases: [표준꼴, normal form, 선두 지수의 집합, leading exponents of an ideal]
kind: theorem
field: ring-theory
msc: ["13P10"]
level: undergrad
summary: 체 위의 여러 변수 다항식환의 아이디얼 I 에 대하여, I 의 영이 아닌 원소의 선두 지수 전체 Lead(I) 를 정의한다. 모든 다항식 f 에는 f 와의 차가 I 에 속하고 받침이 Lead(I) 를 만나지 않는 다항식이 정확히 하나 있다는 것을 증명하고, 이 표준꼴로 아이디얼에 속하는지를 판정한다.
requires: [set, subset, well-ordered-set, transfinite-induction, field, ideal, exponent-vectors, polynomial-ring-in-several-variables, upward-closed-sets-of-exponents, monomial-order, monomial-orders-are-well-orderings, standard-monomial-orders, leading-exponent]
proof: full
sources:
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.1 Term Ordering and Gröbner Bases, Definition 1.8, Remark 1.10, Example 1.11 (p.8); 1.2 Polynomial Division and Polynomial Reduction, Theorem 1.15 과 그 뒤의 문단 (p.10)"
    checked: original
    note: "(2)는 Theorem 1.15 이다. 출처는 f = g + r, g ∈ I 이고 r = 0 이거나 r 의 받침이 LT(I) 와 만나지 않는 g, r 이 하나뿐이라고 진술한다. 존재는 그뢰브너 기저로 나누어 보이고, 유일성은 (2)의 증명과 같다. 이 항목은 존재를 그뢰브너 기저 없이 선두 지수에 대한 초한 귀납으로 보인다. 출처의 LT(I) 는 선두 단항식들이 생성하는 아이디얼이고 Lead(I) 는 지수 벡터의 집합이다. 출처는 나머지를 NF(f, I) 로 쓴다. Remark 1.10 은 생성원의 선두 단항식이 생성하는 아이디얼이 일반적으로 LT(I) 보다 작다고 적고, Example 1.11 이 x² + y² 와 xy 로 그 예를 든다. 반례 '생성원의 선두 지수만으로 정한 집합'과 같은 발상이다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.3.1 The case of principal ideals, Exercise 6.3.1 (p.493)"
    checked: original
    note: "다항식 b 하나로 나눈 나머지가, a − p 가 bP 에 속하고 LM b 의 배수인 단항식이 나타나지 않는 하나뿐인 다항식 p 라는 것을 묻는다. I 가 주 아이디얼인 (2)이다."
  - ref: li-groebner-solvable-polynomial-algebras
    loc: "1.3 The Noetherianess, Theorem 1.3.2 (p.16)"
    checked: original
    note: "출처는 왼쪽 아이디얼 N 의 영이 아닌 원소의 선두 단항식 전체를 LM(N) 으로 쓴다. 단항식을 지수 벡터로 읽으면 Lead(I) 와 같은 집합이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수, $F$는 [[field|체]]이고 $P = F[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. 받침 $\operatorname{supp} f$와 단항식 $X^\alpha$는 그 항목의 것이고, 성분별 순서 $\le$는 [[exponent-vectors|지수 벡터]]의 것이다. $\mathbb{Z}_{\ge 0}^n$ 위의 [[monomial-order|단항식 순서]] $\preceq$를 하나 정해 두고, $\operatorname{lead}$와 $\operatorname{lc}$는 이 순서에 관한 [[leading-exponent|선두 지수와 선두계수]]의 것으로 한다.

$P$의 [[ideal|아이디얼]] $I$에 대하여
$$
\begin{aligned}
&\operatorname{Lead}(I) \\
&\quad = \{\operatorname{lead}(f) : f \in I,\ f \ne 0\}
\end{aligned}
$$
로 쓴다. 이것은 $\mathbb{Z}_{\ge 0}^n$의 부분집합이고 $\preceq$에 따라 다르다. 다음이 성립한다. 아래에서 $I$, $J$는 $P$의 아이디얼이고 $f, g \in P$, $c \in F$이다.

1. (선두 지수의 집합)
   - (i) $\operatorname{Lead}(I)$는 [[upward-closed-sets-of-exponents|위로 닫혀 있다]]. $I \subseteq J$이면 $\operatorname{Lead}(I) \subseteq \operatorname{Lead}(J)$이다.
   - (ii) $\operatorname{Lead}(I) = \emptyset$인 것은 정확히 $I = \{0\}$일 때이다. $\operatorname{Lead}(I) = \mathbb{Z}_{\ge 0}^n$인 것은 정확히 $\mathbf{0} \in \operatorname{Lead}(I)$일 때이고, 정확히 $I = P$일 때이다.
   - (iii) $g \ne 0$이면 $\operatorname{Lead}(gP) = \{\beta : \operatorname{lead}(g) \le \beta\}$이다.
2. (표준꼴) $f - r \in I$이고 $\operatorname{supp} r \cap \operatorname{Lead}(I) = \emptyset$인 $r \in P$가 정확히 하나 있다. 이 $r$을 아이디얼 $I$에 대한 $f$의 **표준꼴**(normal form)이라 하고 $\operatorname{nf}_I(f)$로 쓴다. $f \ne 0$이고 $\operatorname{nf}_I(f) \ne 0$이면 $\operatorname{lead}(\operatorname{nf}_I(f)) \preceq \operatorname{lead}(f)$이다. 표준꼴도 $\preceq$에 따라 다르다.
3. (선형) $\operatorname{nf}_I(f + g) = \operatorname{nf}_I(f) + \operatorname{nf}_I(g)$이고 $\operatorname{nf}_I(cf) = c \operatorname{nf}_I(f)$이다. $\operatorname{nf}_I(f) = f$인 것은 정확히 $\operatorname{supp} f \cap \operatorname{Lead}(I) = \emptyset$일 때이다. 특히 $\operatorname{nf}_I(\operatorname{nf}_I(f)) = \operatorname{nf}_I(f)$이다.
4. (아이디얼에 속할 조건) $f \in I$인 것은 정확히 $\operatorname{nf}_I(f) = 0$일 때이다. $f - g \in I$인 것은 정확히 $\operatorname{nf}_I(f) = \operatorname{nf}_I(g)$일 때이다.
5. (곱) $\operatorname{nf}_I(fg) = \operatorname{nf}_I(\operatorname{nf}_I(f)\operatorname{nf}_I(g))$이다.
6. (양 끝의 아이디얼) $\operatorname{nf}_{\{0\}}(f) = f$이고 $\operatorname{nf}_P(f) = 0$이다.
7. (선두 지수가 정해진 원소) $\mu \in \operatorname{Lead}(I)$이면 $g_\mu = X^\mu - \operatorname{nf}_I(X^\mu)$는 $I$에 속하고 $0$이 아니며 $\operatorname{lead}(g_\mu) = \mu$, $\operatorname{lc}(g_\mu) = 1$이다. 또 $\operatorname{supp} g_\mu \cap \operatorname{Lead}(I) = \{\mu\}$이다.
8. (포함된 아이디얼의 비교) $I \subseteq J$이고 $\operatorname{Lead}(I) = \operatorname{Lead}(J)$이면 $I = J$이다.
:::

:::english
Let $n \ge 0$ be an integer, $F$ a field and $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables. The support $\operatorname{supp} f$ and the monomials $X^\alpha$ are those of that entry, and $\le$ is the componentwise order on exponent vectors. Fix a monomial order $\preceq$ on $\mathbb{Z}_{\ge 0}^n$; $\operatorname{lead}$ and $\operatorname{lc}$ are the leading exponent and the leading coefficient with respect to this order.

For an ideal $I$ of $P$ write
$$
\begin{aligned}
&\operatorname{Lead}(I) \\
&\quad = \{\operatorname{lead}(f) : f \in I,\ f \ne 0\}.
\end{aligned}
$$
This is a subset of $\mathbb{Z}_{\ge 0}^n$ and depends on $\preceq$. The following hold. Below, $I$ and $J$ are ideals of $P$, $f, g \in P$ and $c \in F$.

1. (The set of leading exponents)
   - (i) $\operatorname{Lead}(I)$ is upward closed. If $I \subseteq J$, then $\operatorname{Lead}(I) \subseteq \operatorname{Lead}(J)$.
   - (ii) $\operatorname{Lead}(I) = \emptyset$ if and only if $I = \{0\}$. $\operatorname{Lead}(I) = \mathbb{Z}_{\ge 0}^n$ if and only if $\mathbf{0} \in \operatorname{Lead}(I)$, and if and only if $I = P$.
   - (iii) If $g \ne 0$, then $\operatorname{Lead}(gP) = \{\beta : \operatorname{lead}(g) \le \beta\}$.
2. (Normal form) There is exactly one $r \in P$ with $f - r \in I$ and $\operatorname{supp} r \cap \operatorname{Lead}(I) = \emptyset$. This $r$ is called the **normal form** of $f$ modulo the ideal $I$ and is written $\operatorname{nf}_I(f)$. If $f \ne 0$ and $\operatorname{nf}_I(f) \ne 0$, then $\operatorname{lead}(\operatorname{nf}_I(f)) \preceq \operatorname{lead}(f)$. The normal form also depends on $\preceq$.
3. (Linearity) $\operatorname{nf}_I(f + g) = \operatorname{nf}_I(f) + \operatorname{nf}_I(g)$ and $\operatorname{nf}_I(cf) = c \operatorname{nf}_I(f)$. We have $\operatorname{nf}_I(f) = f$ if and only if $\operatorname{supp} f \cap \operatorname{Lead}(I) = \emptyset$. In particular, $\operatorname{nf}_I(\operatorname{nf}_I(f)) = \operatorname{nf}_I(f)$.
4. (Membership) $f \in I$ if and only if $\operatorname{nf}_I(f) = 0$. $f - g \in I$ if and only if $\operatorname{nf}_I(f) = \operatorname{nf}_I(g)$.
5. (Products) $\operatorname{nf}_I(fg) = \operatorname{nf}_I(\operatorname{nf}_I(f)\operatorname{nf}_I(g))$.
6. (The two extreme ideals) $\operatorname{nf}_{\{0\}}(f) = f$ and $\operatorname{nf}_P(f) = 0$.
7. (Elements with a given leading exponent) If $\mu \in \operatorname{Lead}(I)$, then $g_\mu = X^\mu - \operatorname{nf}_I(X^\mu)$ belongs to $I$, is not $0$, and satisfies $\operatorname{lead}(g_\mu) = \mu$ and $\operatorname{lc}(g_\mu) = 1$. Moreover, $\operatorname{supp} g_\mu \cap \operatorname{Lead}(I) = \{\mu\}$.
8. (Comparing nested ideals) If $I \subseteq J$ and $\operatorname{Lead}(I) = \operatorname{Lead}(J)$, then $I = J$.
:::

## 직관

아이디얼 $I$의 원소만큼 차이가 나는 다항식들을 같은 것으로 본다고 합시다. 이 묶음마다 대표를 하나씩 정하고 싶습니다. 대표로는 되도록 간단한 것, 곧 지울 수 있는 항을 모두 지운 것이 좋습니다.

어떤 항을 지울 수 있을까요? $I$에 선두 지수가 $\delta$인 원소가 있으면 그 원소의 상수배를 빼서 $X^\delta$항을 더 작은 항들로 바꿀 수 있습니다. 그래서 지울 수 있는 지수의 집합이 $\operatorname{Lead}(I)$입니다. 지울 수 있는 것을 다 지우고 남은 것이 표준꼴입니다.

지우는 차례를 다르게 해도 결과는 같습니다. 두 결과의 차는 $I$에 속하는데, 받침에 $\operatorname{Lead}(I)$의 원소가 하나도 없습니다. $I$의 영이 아닌 원소라면 적어도 자기 선두 지수는 $\operatorname{Lead}(I)$에 있어야 하므로, 그 차는 $0$입니다. [[multivariate-division|여러 다항식으로 나누는 나눗셈]]의 나머지가 나누는 열에 따라 달라지는 것과 달리, 표준꼴은 순서 $\preceq$와 아이디얼만으로 정해집니다.

이 항목은 표준꼴이 있다는 것을 말할 뿐 계산하는 방법은 주지 않습니다. $I$의 생성원을 알아도 $\operatorname{Lead}(I)$가 무엇인지는 바로 보이지 않습니다.

## 증명

:::idea
유일성은 두 답의 차가 $I$에 속하면서 선두 지수를 가질 수 없다는 데서 나온다. 존재는 선두 지수에 대한 초한 귀납으로, 선두 지수가 $\operatorname{Lead}(I)$에 속하면 $I$의 원소로 지우고 아니면 그대로 남긴다. 나머지는 유일성으로 확인한다.
:::

:::hint
$r - r' \in I$이고 $r - r' \ne 0$이면 $\operatorname{lead}(r - r')$은 $\operatorname{Lead}(I)$에 속합니다. 이것은 $\operatorname{supp} r$이나 $\operatorname{supp} r'$에도 속합니다.
:::

:::hint
(8)에서는 $f \in J$를 하나 잡고 $r = \operatorname{nf}_I(f)$가 $J$에 속하는지 보세요.
:::

:::proof
“선두 (2)”처럼 쓴 것은 [[leading-exponent|선두 지수와 선두계수]]의 번호이고, “다항식 (6)”처럼 쓴 것은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 번호이다. $F$가 체이므로 $0$이 아닌 계수는 가역원이고, 선두 (3)의 (ii)와 (4)의 가정이 늘 성립한다.

**1의 증명.** (i) $f \in I$, $f \ne 0$이고 $\operatorname{lead}(f) \le \beta$라 하자. $\gamma = \beta - \operatorname{lead}(f)$이면 $X^\gamma f \in I$이고, 선두 (4)에 의해 $X^\gamma f \ne 0$이고 $\operatorname{lead}(X^\gamma f) = \beta$이다. 따라서 $\beta \in \operatorname{Lead}(I)$이다. 둘째 문장은 정의에서 나온다.

(ii) $I = \{0\}$이면 영이 아닌 원소가 없고, 아니면 영이 아닌 원소의 선두 지수가 있다. $\mathbf{0} \in \operatorname{Lead}(I)$이면 선두 (1)에 의해 $I$는 $0$이 아닌 상수 다항식 $c$를 품는다. $c^{-1}c = 1 \in I$이므로 [[ideal|아이디얼]]의 (4)에 의해 $I = P$이다. $I = P$이면 모든 $X^\alpha$가 $I$에 속하므로 $\operatorname{Lead}(I) = \mathbb{Z}_{\ge 0}^n$이고, 그러면 $\mathbf{0} \in \operatorname{Lead}(I)$이다.

(iii) $gP$의 영이 아닌 원소는 $h \ne 0$인 $gh$이고, 선두 (3)의 (ii)에 의해 $\operatorname{lead}(gh) = \operatorname{lead}(g) + \operatorname{lead}(h)$이므로 $\operatorname{lead}(g) \le \operatorname{lead}(gh)$이다. 거꾸로 $\operatorname{lead}(g) \in \operatorname{Lead}(gP)$이고 (i)에 의해 $\operatorname{Lead}(gP)$는 위로 닫혀 있다.

**2의 유일성.** $r$과 $r'$이 둘 다 조건을 만족한다고 하자. $r - r' = (f - r') - (f - r) \in I$이다. $r - r' \ne 0$이면 $\operatorname{lead}(r - r') \in \operatorname{Lead}(I)$이다. 그런데 $\operatorname{lead}(r - r') \in \operatorname{supp}(r - r') \subseteq \operatorname{supp} r \cup \operatorname{supp} r'$(다항식 (6)의 (i))이고 두 받침은 $\operatorname{Lead}(I)$와 만나지 않으므로 어긋난다. 따라서 $r = r'$이다.

**2의 존재와 크기.** $f = 0$이면 $r = 0$이 조건을 만족한다. 지수 벡터 $\delta$에 대한 열린 문장 $Q(\delta)$를 "$\operatorname{lead}(f) = \delta$인 모든 영이 아닌 $f \in P$에 대하여, 조건을 만족하고 $r = 0$이거나 $\operatorname{lead}(r) \preceq \delta$인 $r$이 있다"로 두자. [[monomial-orders-are-well-orderings|단항식 순서는 정렬 순서이다]]의 (1)에 의해 [[transfinite-induction|초한 귀납법]]의 (1)을 쓸 수 있다. $\varepsilon \prec \delta$인 모든 $\varepsilon$에서 $Q(\varepsilon)$이 참이라 하고 $\operatorname{lead}(f) = \delta$라 하자.

$\delta \in \operatorname{Lead}(I)$이면 $\operatorname{lead}(g) = \delta$인 $g \in I$가 있다. $h = f - \operatorname{lc}(f)\operatorname{lc}(g)^{-1}g$라 하면 선두 (4)와 (2)의 (i)에 의해 $h = 0$이거나 $\operatorname{lead}(h) \preceq \delta$이고, $\operatorname{coef}_\delta(h) = 0$이므로 $h \ne 0$이면 $\operatorname{lead}(h) \prec \delta$이다. $h$가 $0$이거나 귀납 가정을 쓸 수 있으므로, $h - r \in I$이고 $\operatorname{supp} r \cap \operatorname{Lead}(I) = \emptyset$이며 $r = 0$이거나 $\operatorname{lead}(r) \prec \delta$인 $r$이 있다. $f - r = (h - r) + \operatorname{lc}(f)\operatorname{lc}(g)^{-1}g \in I$이므로 $r$이 $f$에 대한 조건을 만족한다.

$\delta \notin \operatorname{Lead}(I)$이면 $h = f - \operatorname{lc}(f)X^\delta$는 선두 (6)에 의해 $0$이거나 $\operatorname{lead}(h) \prec \delta$이다. 앞과 같이 $h$에 대한 $r_0$이 있고, $r = r_0 + \operatorname{lc}(f)X^\delta$로 둔다. $f - r = h - r_0 \in I$이고 $\operatorname{supp} r \subseteq \operatorname{supp} r_0 \cup \{\delta\}$는 $\operatorname{Lead}(I)$와 만나지 않는다. 이 받침의 원소는 모두 $\delta$ 이하이므로 $r = 0$이거나 $\operatorname{lead}(r) \preceq \delta$이다.

두 경우 모두 $Q(\delta)$가 참이다. 유일성에 의해 이 $r$이 $\operatorname{nf}_I(f)$이므로 크기에 관한 문장도 성립한다.

**3의 증명.** $r = \operatorname{nf}_I(f)$, $r' = \operatorname{nf}_I(g)$라 하자. $(f + g) - (r + r') \in I$이고 $\operatorname{supp}(r + r') \subseteq \operatorname{supp} r \cup \operatorname{supp} r'$이므로 유일성에 의해 $\operatorname{nf}_I(f + g) = r + r'$이다. $cf - cr \in I$이고 $\operatorname{supp}(cr) \subseteq \operatorname{supp} r$이므로 $\operatorname{nf}_I(cf) = cr$이다. $\operatorname{supp} f \cap \operatorname{Lead}(I) = \emptyset$이면 $f - f = 0 \in I$이므로 $f$ 자신이 표준꼴이다. 거꾸로 $\operatorname{nf}_I(f) = f$이면 $f$의 받침은 $\operatorname{Lead}(I)$와 만나지 않는다.

**4의 증명.** $f \in I$이면 $r = 0$이 (2)의 조건을 만족한다. $\operatorname{nf}_I(f) = 0$이면 $f = f - 0 \in I$이다. 둘째 문장은 (3)에 의해 $\operatorname{nf}_I(f - g) = \operatorname{nf}_I(f) - \operatorname{nf}_I(g)$이므로 첫 문장에서 나온다.

**5의 증명.** $r = \operatorname{nf}_I(f)$, $r' = \operatorname{nf}_I(g)$이면 $fg - rr' = f(g - r') + r'(f - r) \in I$이다. (4)를 쓴다.

**6의 증명.** (1)의 (ii)에 의해 $\operatorname{Lead}(\{0\}) = \emptyset$이므로 (3)에서 첫 등식이 나온다. $f \in P$이므로 (4)에서 둘째 등식이 나온다.

**7의 증명.** $r = \operatorname{nf}_I(X^\mu)$라 하자. $g_\mu = X^\mu - r \in I$이다. $\mu \in \operatorname{Lead}(I)$이므로 $\mu \notin \operatorname{supp} r$이다. $r \ne 0$이면 (2)에 의해 $\operatorname{lead}(r) \preceq \mu$이고 $\operatorname{lead}(r) \ne \mu$이므로 $\operatorname{lead}(r) \prec \mu$이다. 선두 (2)의 (i)에 의해 $g_\mu \ne 0$, $\operatorname{lead}(g_\mu) = \mu$, $\operatorname{lc}(g_\mu) = 1$이다($r = 0$이면 $g_\mu = X^\mu$이므로 분명하다). $\operatorname{supp} g_\mu \subseteq \{\mu\} \cup \operatorname{supp} r$이고 $\operatorname{supp} r$은 $\operatorname{Lead}(I)$와 만나지 않으므로 마지막 문장이 나온다.

**8의 증명.** $f \in J$이고 $r = \operatorname{nf}_I(f)$라 하자. $f - r \in I \subseteq J$이므로 $r \in J$이다. $r \ne 0$이면 $\operatorname{lead}(r) \in \operatorname{Lead}(J) = \operatorname{Lead}(I)$인데 $\operatorname{lead}(r) \in \operatorname{supp} r$이므로 어긋난다. 따라서 $r = 0$이고 (4)에 의해 $f \in I$이다.
:::

## 예시와 반례

:::example[주 아이디얼에 대한 표준꼴]
$P = \mathbb{Q}[X, Y]$에 [[standard-monomial-orders|사전식 순서]]를 주고 $I = (X^2 - Y)P$라 합시다. (1)의 (iii)에 의해 $\operatorname{Lead}(I)$는 $\beta_1 \ge 2$인 $\beta$ 전체입니다. 표준꼴은 $X$의 지수가 $1$ 이하인 항만 갖습니다.

- $X^3 - XY = X(X^2 - Y) \in I$이므로 $\operatorname{nf}_I(X^3) = XY$입니다.
- $X^4 - Y^2 = (X^2 + Y)(X^2 - Y) \in I$이므로 $\operatorname{nf}_I(X^4) = Y^2$입니다.

(5)로도 확인됩니다. $X^4 = X^3 \cdot X$이고 $\operatorname{nf}_I(XY \cdot X) = \operatorname{nf}_I(X^2Y) = Y^2$입니다.
:::

:::example[두 순서에서 구한 표준꼴]
$P = \mathbb{Q}[X, Y]$이고 $I = (X - Y^2)P$라 합시다. 사전식 순서에서는 $\operatorname{Lead}(I) = \{\beta : \beta_1 \ge 1\}$이므로 $\operatorname{nf}_I(X) = Y^2$이고 $\operatorname{nf}_I(Y^2) = Y^2$입니다. 차수 사전식 순서에서는 $\operatorname{Lead}(I) = \{\beta : \beta_2 \ge 2\}$이므로 $\operatorname{nf}_I(X) = X$이고 $\operatorname{nf}_I(Y^2) = X$입니다. 두 다항식의 차가 $I$에 속한다는 것은 어느 순서로도 알 수 있지만, 대표로 뽑히는 다항식은 다릅니다.
:::

:::counterexample[생성원의 선두 지수만으로 정한 집합]
$P = \mathbb{Q}[X, Y]$에 차수 사전식 순서를 주고 $I = (XY - 1)P + (X^2 + Y)P$라 합시다. 두 생성원의 선두 지수는 $(1, 1)$과 $(2, 0)$입니다. 그런데
$$
\begin{aligned}
&Y(X^2 + Y) - X(XY - 1) \\
&\quad = X + Y^2
\end{aligned}
$$
도 $I$에 속하므로 $(0, 2) \in \operatorname{Lead}(I)$입니다. $(0, 2)$는 $(1, 1)$과 $(2, 0)$ 어느 쪽의 위에도 있지 않습니다. 생성원의 선두 지수 위에 있는 지수만 모아서는 $\operatorname{Lead}(I)$를 다 얻지 못합니다.
:::

## 확인 질문

:::check[$\operatorname{lead}(f) \notin \operatorname{Lead}(I)$이면 $f \notin I$라고 말할 수 있는가? $\operatorname{lead}(f) \in \operatorname{Lead}(I)$이면 $f \in I$라고 말할 수 있는가? 두 경우 모두 $f \ne 0$이다.]
앞의 것은 말할 수 있습니다. $f \in I$이고 $f \ne 0$이면 정의에 의해 $\operatorname{lead}(f) \in \operatorname{Lead}(I)$입니다. 뒤의 것은 말할 수 없습니다. $I = (X^2 - Y)P$이고 사전식 순서이면 $f = X^2$의 선두 지수는 $\operatorname{Lead}(I)$에 속하지만 $\operatorname{nf}_I(X^2) = Y \ne 0$입니다.
:::

:::check[(8)에서 $I \subseteq J$라는 가정을 빼면?]
성립하지 않습니다. $n = 1$, $P = \mathbb{Q}[X_1]$이고 $I = X_1P$, $J = (X_1 + 1)P$이면 (1)의 (iii)에 의해 두 $\operatorname{Lead}$는 모두 $\{\beta : \beta_1 \ge 1\}$입니다. 그러나 $J$의 원소는 $X_1 = -1$에서 모두 값이 $0$이므로 $X_1 \notin J$입니다.
:::
