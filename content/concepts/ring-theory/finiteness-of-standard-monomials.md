---
title: 표준 단항식이 유한 개일 조건
title_en: When There Are Finitely Many Standard Monomials
aliases: [표준 단항식이 유한 개일 조건, 몫환이 유한차원일 조건, finiteness of standard monomials]
kind: theorem
field: ring-theory
msc: ["13"]
level: undergrad
summary: 아무 체 위에서 여러 변수 다항식환을 아이디얼로 나눈 몫환이 유한차원인 것이, 부정원마다 그 부정원 하나만 나타나는 0 이 아닌 다항식이 아이디얼에 있는 것과 같음을 증명한다. 선두 지수와 그뢰브너 기저에서 읽는 조건과 표준 단항식 개수의 어림도 다룬다.
requires: [set, subset, finite-set, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, field, ideal, quotient-ring, span-and-independence-over-a-field, dimension-over-a-field, exponent-vectors, polynomial-ring-in-several-variables, separating-one-indeterminate, monomial-order, leading-exponent, normal-form-modulo-an-ideal, groebner-basis, standard-monomials]
proof: full
sources:
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.4 Polynomial System Solving, Theorem 1.25 의 2, 3 과 Definition 1.26 (p.18), 2.1 The Idea of the Algorithm (p.23–24), 2.2 The Property of the Staircase and the Border, Example 2.1 (p.24)"
    checked: original
    note: "Theorem 1.25 는 증명 없이 진술한다. 2.1 절은 1, x_i, x_i², …, x_i^D (D 는 몫환의 차원)이 일차종속이라는 것에서 x_i 만의 다항식을 얻는 방법을 적는다. (1)의 (b)에서 (c)로 가는 증명과 (3)은 이 방법이다. 출처는 조건을 만족하는 아이디얼을 'zero-dimensional' 이라 부르고, 이 항목은 그 이름을 쓰지 않는다. Example 2.1 은 축소 그뢰브너 기저가 xy² − y, y⁴ − x², x³ − y³ 인 예에서 표준 단항식 여덟 개를 평면의 격자점으로 그려 몫환의 차원을 얻는다. 확인 질문 '$F[X, Y]$의 아이디얼 $I$의 그뢰브너 기저의 선두 지수가 $(3, 0)$, $(1, 1)$, $(0, 2)$이면 $\\dim_F P/I$는?'의 셈과 같은 방법이다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.12 Theorem (Finiteness Theorem)의 (ii), (iii)과 (ii) ⇒ (iii), (iii) ⇒ (ii) 의 증명 (p.12–13)"
    checked: original
    note: "출처는 대수적으로 닫힌 체와 진아이디얼에서 진술하고, 이 항목은 아무 체와 아무 아이디얼에서 진술한다. (iii)의 조건을 'There exist polynomials f1(X1), . . . , fn(Xn) ∈ a' 로만 적어, 0 이 아니라는 조건은 글로 적혀 있지 않다. 출처는 최소다항식과 단항식의 생성으로 증명하고, 이 항목은 (c)에서 선두 지수를 거쳐 (a)로 간다."
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.3 Application of Gröbner basis, Theorem 2.23 과 그 뒤의 문단, Example 2.24 (p.35)"
    checked: original
    note: "차원을 그뢰브너 기저의 선두항으로 나누어떨어지지 않는 단항식의 개수로 센다. Example 2.24 의 선두항은 y², x² 이고 표준 단항식은 1, x, y, xy 이다. 예시 '$X^2 - Y$와 $Y^2 - X$로 생성한 아이디얼'의 두 선두항도 X², Y² 이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수, $F$는 [[field|체]]이고 $P = F[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며 $I$는 $P$의 [[ideal|아이디얼]]이다. $\mathbb{Z}_{\ge 0}^n$ 위의 [[monomial-order|단항식 순서]] $\preceq$를 하나 정해 둔다. 선두 지수의 집합 $\operatorname{Lead}(I)$는 이 순서에 관한 [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 것이고, 표준 단항식의 지수 전체의 집합 $E = \mathbb{Z}_{\ge 0}^n - \operatorname{Lead}(I)$와 $F$ 위의 벡터공간 $P/I$는 [[standard-monomials|표준 단항식과 몫환의 기저]]의 것이다.

$k \in \{1, \dots, n\}$이고 $m \ge 0$이 정수일 때, $k$번째 성분이 $m$이고 다른 성분이 모두 $0$인 지수 벡터, 곧 단항식 $X_k^m$의 지수를 $m\mathbf{u}_k$로 쓴다. $X_k$만 나타나는 다항식 전체의 집합 $P_{\{k\}}$는 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 것이다. 다음이 성립한다.

1. (유한할 조건) 다음 네 조건은 서로 동치이다.
   - (a) $E$는 유한집합이다. 곧 표준 단항식은 유한 개이다.
   - (b) $P/I$는 $F$ 위에서 [[dimension-over-a-field|유한차원]]이다.
   - (c) 모든 $k \in \{1, \dots, n\}$에서 $I$는 $X_k$만 나타나는 $0$이 아닌 다항식을 품는다. 곧 $I \cap P_{\{k\}} \ne \{0\}$이다.
   - (d) 모든 $k \in \{1, \dots, n\}$에서 $m\mathbf{u}_k \in \operatorname{Lead}(I)$인 정수 $m \ge 0$이 있다.

   (b)와 (c)에는 $\preceq$가 나오지 않으므로, (a)와 (d)가 성립하는지는 순서에 따라 달라지지 않는다.
2. (개수의 어림) $m_1, \dots, m_n$이 $0$ 이상인 정수이고 모든 $k$에서 $m_k\mathbf{u}_k \in \operatorname{Lead}(I)$라 하자. $\beta \in E$이면 모든 $k$에서 $\beta_k < m_k$이다. 따라서 $E$는 유한집합이고 $\dim_F P/I = |E| \le m_1 m_2 \cdots m_n$이다($n = 0$이면 오른쪽은 빈 곱 $1$이다).
3. (차수의 어림) $P/I$가 유한차원이고 $N = \dim_F P/I$이면, 모든 $k \in \{1, \dots, n\}$에서 $X_k$에 대하여 모닉이고 $\deg_k p \le N$인 $p \in I \cap P_{\{k\}}$가 있다.
4. (그뢰브너 기저에서 읽기) $(g_1, \dots, g_s)$가 $\preceq$에 관한 $I$의 [[groebner-basis|그뢰브너 기저]]라 하자. (1)의 조건들이 성립하는 것은 정확히, 모든 $k \in \{1, \dots, n\}$마다 $\operatorname{lead}(g_i) = m\mathbf{u}_k$인 $i \in \{1, \dots, s\}$와 정수 $m \ge 0$이 있을 때이다.
5. (작은 경우) $n = 0$이거나 $I = P$이면 (1)의 조건들이 성립한다. $n \ge 1$이고 $I = \{0\}$이면 성립하지 않는다. $n = 1$이면 (1)의 조건들이 성립하는 것은 정확히 $I \ne \{0\}$일 때이다.
:::

:::english
Let $n \ge 0$ be an integer, $F$ a field, $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables, and $I$ an ideal of $P$. Fix a monomial order $\preceq$ on $\mathbb{Z}_{\ge 0}^n$. The set of leading exponents $\operatorname{Lead}(I)$ is that of the item on normal forms modulo an ideal with respect to this order, and the set $E = \mathbb{Z}_{\ge 0}^n - \operatorname{Lead}(I)$ of all exponents of standard monomials and the vector space $P/I$ over $F$ are those of the item on standard monomials.

For $k \in \{1, \dots, n\}$ and an integer $m \ge 0$, write $m\mathbf{u}_k$ for the exponent vector whose $k$th component is $m$ and whose other components are all $0$, that is, the exponent of the monomial $X_k^m$. The set $P_{\{k\}}$ of all polynomials in which only $X_k$ appears is that of the item on separating one indeterminate. Then the following hold.

1. (Conditions for finiteness) The following four conditions are equivalent.
   - (a) $E$ is a finite set. That is, there are finitely many standard monomials.
   - (b) $P/I$ is finite-dimensional over $F$.
   - (c) For all $k \in \{1, \dots, n\}$, $I$ contains a nonzero polynomial in which only $X_k$ appears. That is, $I \cap P_{\{k\}} \ne \{0\}$.
   - (d) For all $k \in \{1, \dots, n\}$, there is an integer $m \ge 0$ with $m\mathbf{u}_k \in \operatorname{Lead}(I)$.

   Since $\preceq$ does not occur in (b) and (c), whether (a) and (d) hold does not depend on the order.
2. (A bound for the number) Let $m_1, \dots, m_n$ be integers $\ge 0$ with $m_k\mathbf{u}_k \in \operatorname{Lead}(I)$ for all $k$. If $\beta \in E$, then $\beta_k < m_k$ for all $k$. Hence $E$ is a finite set and $\dim_F P/I = |E| \le m_1 m_2 \cdots m_n$ (if $n = 0$, the right-hand side is the empty product $1$).
3. (A bound for the degrees) If $P/I$ is finite-dimensional and $N = \dim_F P/I$, then for all $k \in \{1, \dots, n\}$ there is $p \in I \cap P_{\{k\}}$ that is monic in $X_k$ with $\deg_k p \le N$.
4. (Reading it from a Gröbner basis) Let $(g_1, \dots, g_s)$ be a Gröbner basis of $I$ with respect to $\preceq$. The conditions in (1) hold if and only if for every $k \in \{1, \dots, n\}$ there are $i \in \{1, \dots, s\}$ and an integer $m \ge 0$ with $\operatorname{lead}(g_i) = m\mathbf{u}_k$.
5. (Small cases) If $n = 0$ or $I = P$, the conditions in (1) hold. If $n \ge 1$ and $I = \{0\}$, they do not hold. If $n = 1$, the conditions in (1) hold if and only if $I \ne \{0\}$.
:::

## 직관

표준 단항식은 $I$의 원소를 빼서 더 줄일 수 없는 단항식입니다. $n = 2$일 때 지수를 평면의 격자점으로 그리면, $\operatorname{Lead}(I)$는 어떤 점들의 오른쪽 위를 모두 칠한 영역이고 $E$는 칠하지 않은 나머지입니다. 나머지가 유한 개이려면 칠한 영역이 두 축에 모두 닿아야 합니다. 한 축에 닿지 않으면 그 축의 점이 모두 남습니다. 두 축에 닿아 있으면 나머지는 직사각형 안에 갇힙니다. (d)와 (2)가 이 그림입니다. 울타리를 가로와 세로에 하나씩 쳐 두면 마당의 넓이가 정해지는 것과 같습니다.

(c)는 그림 없이 식으로 쓴 조건입니다. 부정원이 여럿 섞인 식들에서 출발했더라도, 몫환이 유한차원이면 부정원마다 그것 하나만 들어 있는 식을 얻을 수 있다는 뜻입니다. $N$차원 공간에는 일차독립인 벡터가 $N$개를 넘게 있을 수 없으므로, $1, X_k, \dots, X_k^N$의 잉여류 $N + 1$개 사이에 관계식이 하나 생깁니다. 이 관계식이 바로 $X_k$만의 다항식입니다.

## 증명

:::idea
(a)와 (b)는 표준 단항식이 기저라는 정리로 이어진다. (b)이면 $X_k$의 거듭제곱들의 잉여류가 일차종속이어서 (c)가 나온다. $X_k$만 나타나는 다항식의 선두 지수는 $m\mathbf{u}_k$ 꼴이므로 (d)가 나온다. (d)이면 표준 단항식의 지수의 성분이 모두 어떤 수보다 작으므로 (a)가 나온다.
:::

:::hint
$P/I$가 $N$차원일 때 $1 + I, X_k + I, \dots, X_k^N + I$는 모두 몇 개일까요?
:::

:::hint
$m\mathbf{u}_k \in \operatorname{Lead}(I)$이고 $\beta_k \ge m$이면 $\beta$는 왜 $\operatorname{Lead}(I)$에 속할까요?
:::

:::proof
**2의 증명.** $\beta \in \mathbb{Z}_{\ge 0}^n$이고 어떤 $k$에서 $\beta_k \ge m_k$라 하자. 그러면 $m_k\mathbf{u}_k \le \beta$이다. $\operatorname{Lead}(I)$는 위로 닫혀 있으므로([[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 (1)의 (i)) $\beta \in \operatorname{Lead}(I)$이다. 따라서 $\beta \in E$이면 모든 $k$에서 $\beta_k < m_k$이다.

모든 $k$에서 $0 \le \beta_k < m_k$인 지수 벡터 전체의 집합 $D$는, $k$번째 항이 $m_k$개의 원소를 갖는 집합 $\{j \in \mathbb{Z} : 0 \le j < m_k\}$에 속하는 길이 $n$인 열 전체이다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (4)에 의해 $D$는 유한집합이고 원소의 개수는 $m_1 \cdots m_n$이다. $E \subseteq D$이므로 $E$는 유한집합이고 $|E| \le m_1 \cdots m_n$이다([[subset-of-finite-set|유한집합의 부분집합]]의 1). $\dim_F P/I = |E|$는 [[standard-monomials|표준 단항식과 몫환의 기저]]의 (3)이다.

**3의 증명.** $k \in \{1, \dots, n\}$이라 하자. $X_k^0 + I, X_k^1 + I, \dots, X_k^N + I$는 길이 $N + 1$인 $P/I$의 벡터의 열이므로 일차종속이다([[dimension-over-a-field|체 위의 차원]]의 (5)의 (iii)). 따라서 모두 $0$은 아닌 $c_0, \dots, c_N \in F$가 있어 $\sum_{j=0}^{N} c_j(X_k^j + I) = 0 + I$이다. 곧 $q = \sum_{j=0}^{N} c_jX_k^j$는 $I$에 속한다. 서로 다른 단항식의 계수가 모두 $0$은 아니므로 $q \ne 0$이고([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (5)의 (i)), $q \in P_{\{k\}}$이다. $c_e \ne 0$인 가장 큰 $e$를 잡고 $p = c_e^{-1}q$라 하면 $p \in I \cap P_{\{k\}}$이고 $p$는 $X_k$에 대하여 모닉이며 $\deg_k p = e \le N$이다.

**1의 증명.** (a)와 (b)가 동치인 것은 표준 단항식과 몫환의 기저의 (3)이다.

*(b)이면 (c)이다.* (3)의 $p$는 모닉이므로 $0$이 아니다.

*(c)이면 (d)이다.* $k \in \{1, \dots, n\}$이고 $p \in I \cap P_{\{k\}}$, $p \ne 0$이라 하자. $p$의 받침의 모든 원소는 $m\mathbf{u}_k$ 꼴이다. $\operatorname{lead}(p)$는 받침의 원소이므로 어떤 $m \ge 0$에서 $\operatorname{lead}(p) = m\mathbf{u}_k$이고, 이것은 $\operatorname{Lead}(I)$에 속한다.

*(d)이면 (a)이다.* $k$마다 $m\mathbf{u}_k \in \operatorname{Lead}(I)$인 가장 작은 $m \ge 0$을 $m_k$로 두고 (2)를 쓴다.

(b)와 (c)는 순서와 무관한 조건이고 어느 순서에서나 (a), (d)와 동치이다. 따라서 (a)와 (d)의 참과 거짓은 순서에 따라 달라지지 않는다.

**4의 증명.** $\operatorname{lead}(g_i) = m\mathbf{u}_k$이면 $g_i \in I$이므로 $m\mathbf{u}_k \in \operatorname{Lead}(I)$이다. 따라서 진술의 조건이 성립하면 (d)가 성립한다. 거꾸로 (d)가 성립한다고 하고 $k \in \{1, \dots, n\}$, $m\mathbf{u}_k \in \operatorname{Lead}(I)$라 하자. [[groebner-basis|그뢰브너 기저]]의 정의에 의해 $\operatorname{lead}(g_i) \le m\mathbf{u}_k$인 $i$가 있다. 성분별로 비교하면 $\operatorname{lead}(g_i)$의 $k$번째가 아닌 성분은 모두 $0$이므로 $\operatorname{lead}(g_i) = m'\mathbf{u}_k$인 $m' \ge 0$이 있다.

**5의 증명.** $n = 0$이면 (c)는 확인할 $k$가 없으므로 참이다. $I = P$이면 $1 \in I \cap P_{\{k\}}$이므로 (c)가 참이다. $n \ge 1$이고 $I = \{0\}$이면 $I \cap P_{\{1\}} = \{0\}$이므로 (c)가 거짓이다. $n = 1$이면 $P_{\{1\}} = P$이므로 (c)는 $I \ne \{0\}$이라는 말이다.
:::

## 예시와 반례

:::example[$X^2 - Y$와 $Y^2 - X$로 생성한 아이디얼]
$P = F[X, Y]$, $I = (X^2 - Y)P + (Y^2 - X)P$라 합시다. 전체 차수를 먼저 비교하는 차수 사전식 순서에서 두 생성원의 선두 지수는 $2\mathbf{u}_1$과 $2\mathbf{u}_2$이므로 (2)에 의해 $\dim_F P/I \le 2 \cdot 2 = 4$입니다. $X$만 나타나는 다항식도 있습니다.
$$
\begin{aligned}
&X^4 - X \\
&\quad = (X^2 + Y)(X^2 - Y) \\
&\qquad + (Y^2 - X)
\end{aligned}
$$
이 $I$에 속합니다. $X$와 $Y$의 자리를 바꾸면 $Y^4 - Y \in I$입니다.
:::

:::example[$X^2$과 $XY$로 생성한 아이디얼의 모자란 축]
$I = X^2P + XYP \subseteq F[X, Y]$의 원소에 나타나는 단항식은 모두 $X^2$이나 $XY$로 나누어떨어집니다. 그래서 $0$이 아닌 원소는 $Y$만의 다항식일 수 없고 (c)가 $k = 2$에서 깨집니다. 어느 순서에서나 $1, Y, Y^2, \dots$이 모두 표준 단항식입니다. $X$ 쪽에는 $X^2 \in I$가 있지만 한 축만으로는 모자랍니다.
:::

:::counterexample[생성원에 $X$만의 다항식이 없는 경우]
$I = (X + Y)P + (X - Y^2)P \subseteq F[X, Y]$의 두 생성원에는 모두 $X$와 $Y$가 함께 나타납니다. 생성원만 보고 (c)가 거짓이라고 말할 수는 없습니다. $(X + Y) - (X - Y^2) = Y^2 + Y$가 $I$에 속하고, $Y$를 $-X$로 바꾸어 계산하면 $X^2 - X = (X - Y - 1)(X + Y) + (Y^2 + Y)$도 $I$에 속합니다. (c)는 생성원이 아니라 아이디얼 전체에 관한 조건입니다.
:::

## 확인 질문

:::check[$F[X, Y]$의 아이디얼 $I$의 그뢰브너 기저의 선두 지수가 $(3, 0)$, $(1, 1)$, $(0, 2)$이면 $\dim_F P/I$는?]
(2)는 $3 \cdot 2 = 6$ 이하라고 말합니다. 정확한 값은 선두 지수 이상이 아닌 지수를 세면 됩니다. $(0, 0)$, $(1, 0)$, $(2, 0)$, $(0, 1)$의 네 개이므로 $\dim_F P/I = 4$입니다([[standard-monomials|표준 단항식과 몫환의 기저]]의 (5)와 (3)).
:::

:::check[$n = 2$이고 $f \in P$가 $0$도 상수도 아니면 $P/fP$는 유한차원일 수 있는가?]
없습니다. $\operatorname{Lead}(fP)$는 $\operatorname{lead}(f) = (a, b)$ 이상인 지수 전체입니다. $(a, b) \ne (0, 0)$이므로 $a \ge 1$이거나 $b \ge 1$이고, $a \ge 1$이면 $m\mathbf{u}_2$ 꼴의 지수가, $b \ge 1$이면 $m\mathbf{u}_1$ 꼴의 지수가 하나도 들지 않습니다. 식 하나로는 두 축에 모두 닿을 수 없습니다.
:::

:::check[(2)에서 어떤 $m_k$가 $0$이면?]
$0\mathbf{u}_k = \mathbf{0} \in \operatorname{Lead}(I)$이므로 $I = P$이고 표준 단항식이 없습니다. 오른쪽의 곱도 $0$입니다.
:::
