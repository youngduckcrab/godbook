---
title: 선두 지수가 서로소인 쌍
title_en: Pairs with Coprime Leading Exponents
aliases: [부흐베르거의 곱 판정, 서로소인 지수 벡터, product criterion, coprime leading monomials]
kind: corollary
field: ring-theory
msc: ["13P10"]
level: undergrad
summary: 두 선두 지수에 함께 0이 아닌 성분이 없으면 그 쌍의 S-다항식은 선두 지수가 작은 두 곱의 차로 쓰인다. 그래서 부흐베르거 판정에서 이런 쌍은 계산하지 않고 건너뛰어도 된다. 특히 선두 지수가 둘씩 서로소인 열은 언제나 그뢰브너 기저이다.
requires: [field, ideal-generated-by-finitely-many-elements, exponent-vectors, polynomial-ring-in-several-variables, monomial-order, standard-monomial-orders, leading-exponent, multivariate-division, groebner-basis, s-polynomial, buchberger-criterion]
sources:
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.3 Buchberger's Algorithm, Example 1.23 (p.17)"
    checked: original
    note: "출처는 x² + x + 1 과 y − 1 의 선두항이 서로소이므로 S-다항식의 나머지가 0 이라고 예의 계산 안에서 말하고, S-다항식을 두 다항식의 배수의 합으로 쓴 식을 괄호 안에 적는다. (4)의 둘째 문장이 이런 꼴의 열을 다룬다. 증명은 이 사이트가 적었다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.3.3 Monomial orders, Example 6.3.17 (p.505), Exercise 6.3.8 (a) (p.506)"
    checked: original
    note: "출처의 x² − y, y² − z, z² − x 는 차수 사전식 순서에서 선두 지수가 둘씩 서로소이고, 출처는 이 열이 그대로 그뢰브너 기저이지만 사전식 순서에서는 그뢰브너 기저가 아니라고 적는다. Exercise 6.3.8 (a)는 이것을 변수가 n 개인 경우로 넓혀 묻는다. 두 경우 모두 (4)로 답할 수 있다. 확인 질문 '차수 사전식 순서에서 $(X^2 - Y,\\ Y^2 - X)$는 그뢰브너 기저인가? 사전식 순서에서는?'가 변수가 둘인 같은 꼴이다."
  - ref: de-loera-et-al-graph-coloring-ideals
    loc: "2.2 The Extra Hardness of Colorful Gröbner bases, Lemma 2.11 (p.7)과 증명 (p.8); 3.3 Correctness, Proposition 3.4 (p.11)"
    checked: original
    note: "Proposition 3.4 는 유한집합 P 의 서로소인 두 원소의 S-다항식이 P 로 0 까지 줄어든다는 진술이고, (3)의 첫 문장에 해당한다. 출처는 'relatively prime' 을 다항식에 대한 말로 적고, 12쪽에서 쓸 때는 한 다항식의 선두 단항식이 다른 다항식들과 서로소라는 것을 확인한다. 증명은 적지 않고 콕스, 리틀, 오셰이의 책을 가리킨다. Lemma 2.11 은 서로 겹치지 않는 변수를 쓰는 다항식 집합들의 합집합이 생성한 아이디얼의 축소 그뢰브너 기저가 각각의 축소 그뢰브너 기저의 합집합이라는 것이고, 선두항이 생성한 아이디얼로 증명한다. 다항식마다 다른 부정원 하나만 쓰는 경우는 (4)의 둘째 문장으로도 그뢰브너 기저임을 알 수 있고, 예시 '계산 없이 확인하는 그뢰브너 기저'가 그런 열이다."
proof: full
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수, $F$는 [[field|체]]이고 $P = F[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. $\mathbb{Z}_{\ge 0}^n$ 위의 [[monomial-order|단항식 순서]] $\preceq$를 하나 정해 두고, $\operatorname{lead}$와 $\operatorname{lc}$([[leading-exponent|선두 지수와 선두계수]]), $\operatorname{rem}_G$([[multivariate-division|여러 다항식으로 나누는 나눗셈]]), [[groebner-basis|그뢰브너 기저]], $\operatorname{Spol}$([[s-polynomial|S-다항식]])은 모두 이 순서에 관한 것으로 한다. 성분별 순서 $\le$, 성분별 최댓값 $\alpha \vee \beta$, 단위 지수 $\mathbf{u}_k$는 [[exponent-vectors|지수 벡터]]의 것이고, 표현 조건은 [[buchberger-criterion|부흐베르거 판정]]의 것이다.

지수 벡터 $\alpha, \beta \in \mathbb{Z}_{\ge 0}^n$이 **서로소**(coprime)인 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 $\alpha_k = 0$이거나 $\beta_k = 0$일 때이다. 다음이 성립한다.

1. (같은 조건) $\alpha, \beta \in \mathbb{Z}_{\ge 0}^n$에 대하여 다음 세 조건은 서로 동치이다: $\alpha$와 $\beta$가 서로소이다, $\alpha \vee \beta = \alpha + \beta$이다, $\gamma \le \alpha$이고 $\gamma \le \beta$인 $\gamma \in \mathbb{Z}_{\ge 0}^n$은 $\mathbf{0}$뿐이다. $\mathbf{0}$은 모든 지수 벡터와 서로소이다.
2. (두 곱의 차) $f, g \in P$가 모두 영다항식이 아니고 $\operatorname{lead}(f)$와 $\operatorname{lead}(g)$가 서로소라 하자. $f' = \operatorname{lc}(f)^{-1} f - X^{\operatorname{lead}(f)}$, $g' = \operatorname{lc}(g)^{-1} g - X^{\operatorname{lead}(g)}$이라 하면
   $$
   \begin{aligned}
   \operatorname{Spol}(f, g) &= \operatorname{lc}(g)^{-1} f' g \\
   &\quad - \operatorname{lc}(f)^{-1} g' f
   \end{aligned}
   $$
   이다. $f' g$와 $g' f$는 각각 $0$이거나 선두 지수가 $\operatorname{lead}(f) \vee \operatorname{lead}(g)$보다 ($\prec$의 뜻으로) 작다.
3. (건너뛰어도 되는 쌍) $G = (g_1, \dots, g_s)$가 $P$의 영이 아닌 원소의 열이고 $1 \le i < j \le s$라 하자. $\operatorname{lead}(g_i)$와 $\operatorname{lead}(g_j)$가 서로소이면 쌍 $(i, j)$는 $G$에서 표현 조건을 만족한다. 따라서 $\operatorname{lead}(g_i)$와 $\operatorname{lead}(g_j)$가 서로소가 아닌 모든 쌍 $(i, j)$에서 $\operatorname{rem}_G(\operatorname{Spol}(g_i, g_j)) = 0$이면, $G$는 [[ideal-generated-by-finitely-many-elements|아이디얼]] $g_1P + \cdots + g_sP$의 그뢰브너 기저이다.
4. (모든 쌍이 서로소인 열) $G = (g_1, \dots, g_s)$가 $P$의 영이 아닌 원소의 열이고 $i < j$인 모든 $i$, $j$에서 $\operatorname{lead}(g_i)$와 $\operatorname{lead}(g_j)$가 서로소이면, $G$는 $g_1P + \cdots + g_sP$의 그뢰브너 기저이다. 특히 서로 다른 번호 $k_1, \dots, k_s \in \{1, \dots, n\}$과 $0$ 이상인 정수 $m_1, \dots, m_s$가 있어, 모든 $i$에서 $\operatorname{lead}(g_i)$의 $k_i$번째 성분이 $m_i$이고 다른 성분이 모두 $0$이면 그렇다.
:::

:::english
Let $n \ge 0$ be an integer, $F$ a field and $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables. Fix a monomial order $\preceq$ on $\mathbb{Z}_{\ge 0}^n$; $\operatorname{lead}$, $\operatorname{lc}$, the remainder $\operatorname{rem}_G$, Gröbner bases and the S-polynomial $\operatorname{Spol}$ are all taken with respect to this order. The componentwise order $\le$, the componentwise maximum $\alpha \vee \beta$ and the unit exponents $\mathbf{u}_k$ are those of the entry on exponent vectors, and the representation condition is that of Buchberger's criterion.

Exponent vectors $\alpha, \beta \in \mathbb{Z}_{\ge 0}^n$ are **coprime** if and only if $\alpha_k = 0$ or $\beta_k = 0$ for every $k \in \{1, \dots, n\}$. The following hold.

1. (Equivalent conditions) For $\alpha, \beta \in \mathbb{Z}_{\ge 0}^n$ the following three conditions are equivalent: $\alpha$ and $\beta$ are coprime; $\alpha \vee \beta = \alpha + \beta$; the only $\gamma \in \mathbb{Z}_{\ge 0}^n$ with $\gamma \le \alpha$ and $\gamma \le \beta$ is $\mathbf{0}$. The vector $\mathbf{0}$ is coprime to every exponent vector.
2. (A difference of two products) Let $f, g \in P$ be nonzero with $\operatorname{lead}(f)$ and $\operatorname{lead}(g)$ coprime. Put $f' = \operatorname{lc}(f)^{-1} f - X^{\operatorname{lead}(f)}$ and $g' = \operatorname{lc}(g)^{-1} g - X^{\operatorname{lead}(g)}$. Then
   $$
   \begin{aligned}
   \operatorname{Spol}(f, g) &= \operatorname{lc}(g)^{-1} f' g \\
   &\quad - \operatorname{lc}(f)^{-1} g' f.
   \end{aligned}
   $$
   Each of $f' g$ and $g' f$ is $0$ or has leading exponent smaller than $\operatorname{lead}(f) \vee \operatorname{lead}(g)$ (in the sense of $\prec$).
3. (Pairs that may be skipped) Let $G = (g_1, \dots, g_s)$ be a sequence of nonzero elements of $P$ and $1 \le i < j \le s$. If $\operatorname{lead}(g_i)$ and $\operatorname{lead}(g_j)$ are coprime, then the pair $(i, j)$ satisfies the representation condition in $G$. Hence, if $\operatorname{rem}_G(\operatorname{Spol}(g_i, g_j)) = 0$ for every pair $(i, j)$ for which $\operatorname{lead}(g_i)$ and $\operatorname{lead}(g_j)$ are not coprime, then $G$ is a Gröbner basis of the ideal $g_1P + \cdots + g_sP$.
4. (Sequences in which all pairs are coprime) Let $G = (g_1, \dots, g_s)$ be a sequence of nonzero elements of $P$ such that $\operatorname{lead}(g_i)$ and $\operatorname{lead}(g_j)$ are coprime for all $i < j$. Then $G$ is a Gröbner basis of $g_1P + \cdots + g_sP$. In particular this holds if there are distinct indices $k_1, \dots, k_s \in \{1, \dots, n\}$ and integers $m_1, \dots, m_s \ge 0$ such that, for every $i$, the $k_i$-th component of $\operatorname{lead}(g_i)$ is $m_i$ and all its other components are $0$.
:::

## 직관

부흐베르거 판정은 쌍마다 S-다항식을 나누어 보라고 합니다. 쌍의 개수는 열이 길어지면 빠르게 늘어납니다. 그런데 두 선두 단항식에 같이 나오는 부정원이 없으면 계산할 필요가 없습니다.

두 다항식을 선두계수가 $1$이 되게 맞추어 $\hat f = X^\alpha + f'$, $\hat g = X^\beta + g'$이라 쓰고, 선두 지수가 서로소라고 합시다. 그러면 선두항을 맞추기 위해 곱하는 단항식은 정확히 상대방의 선두 단항식이고, S-다항식은 $X^\beta \hat f - X^\alpha \hat g$입니다. 여기서 $X^\beta$를 $\hat g - g'$으로, $X^\alpha$를 $\hat f - f'$으로 바꾸어 쓰면 $\hat f \hat g$가 지워지고 $f' \hat g - g' \hat f$만 남습니다. 두 곱은 $0$이거나 선두 지수가 $\alpha + \beta$보다 작습니다.

주의할 점이 있습니다. 이 식은 표현 조건을 주는 것이지, 열이 더 길 때 그 쌍의 나머지가 바로 $0$이라고 말하는 것이 아닙니다. 나눗셈은 번호가 앞선 다항식을 먼저 쓰므로 다른 $g_k$가 끼어들 수 있습니다. 건너뛰어도 되는 까닭은 판정이 표현 조건만으로도 성립하기 때문입니다.

## 증명

:::idea
[[s-polynomial|S-다항식]]의 (5)의 $X^\beta$와 $X^\alpha$를 $\operatorname{lc}(g)^{-1}g - g'$과 $\operatorname{lc}(f)^{-1}f - f'$으로 바꾸면 $f'g'$이 지워진다.
:::

:::hint
서로소이면 $\nu = \alpha + \beta$이므로 $X^{\nu - \alpha} = X^\beta$입니다. 이것은 $g$의 선두 단항식입니다.
:::

:::proof
**1의 증명.** 앞의 두 조건의 동치는 [[exponent-vectors|지수 벡터]]의 (5)의 (iii)이다. $\alpha$와 $\beta$가 서로소이고 $\gamma \le \alpha$, $\gamma \le \beta$이면, 모든 $k$에서 $\gamma_k$는 $\alpha_k$와 $\beta_k$ 이하이고 둘 가운데 하나가 $0$이므로 $\gamma_k = 0$이다. 서로소가 아니면 $\alpha_k \ge 1$이고 $\beta_k \ge 1$인 $k$가 있고, $\mathbf{u}_k \le \alpha$, $\mathbf{u}_k \le \beta$, $\mathbf{u}_k \ne \mathbf{0}$이다. 마지막 문장은 정의에서 바로 나온다.

**2의 증명.** $\alpha = \operatorname{lead}(f)$, $\beta = \operatorname{lead}(g)$, $\nu = \alpha \vee \beta$라 하고 $\hat f = \operatorname{lc}(f)^{-1} f$, $\hat g = \operatorname{lc}(g)^{-1} g$라 하자. (1)에 의해 $\nu = \alpha + \beta$이므로 $\nu - \alpha = \beta$, $\nu - \beta = \alpha$이다. S-다항식의 (5)와 $X^\beta = \hat g - g'$, $X^\alpha = \hat f - f'$에 의해
$$
\begin{aligned}
&\operatorname{Spol}(f, g) = X^\beta f' - X^\alpha g' \\
&\quad = (\hat g - g') f' - (\hat f - f') g' \\
&\quad = f' \hat g - g' \hat f
\end{aligned}
$$
이다. $f' \ne 0$이면 S-다항식의 (5)에 의해 $\operatorname{lead}(f') \prec \alpha$이다. $F$가 체이므로 [[leading-exponent|선두 지수와 선두계수]]의 (3)의 (ii)와 [[monomial-order|단항식 순서]]의 (1)에 의해 $\operatorname{lead}(f' g) = \operatorname{lead}(f') + \beta \prec \alpha + \beta = \nu$이다. $f' = 0$이면 $f' g = 0$이다. $g' f$도 같다.

**3의 증명.** $f = g_i$, $g = g_j$로 두고 (2)를 쓴다. $q_i = -\operatorname{lc}(g_i)^{-1} g'$, $q_j = \operatorname{lc}(g_j)^{-1} f'$으로 두고 다른 $q_k$는 모두 $0$으로 둔다. $i \ne j$이므로 이렇게 둘 수 있고, $\operatorname{Spol}(g_i, g_j) = q_1 g_1 + \cdots + q_s g_s$이다. $0$이 아닌 상수를 곱해도 선두 지수는 변하지 않으므로(선두 지수와 선두계수의 (4)) $q_k g_k$는 $0$이거나 선두 지수가 $\operatorname{lead}(g_i) \vee \operatorname{lead}(g_j)$보다 작다. 곧 표현 조건이 성립한다.

둘째 문장의 가정이 성립한다고 하자. 선두 지수가 서로소인 쌍은 방금 보인 것에 의해, 다른 쌍은 [[buchberger-criterion|부흐베르거 판정]]의 (2)에 의해 표현 조건을 만족한다. 그 (1)의 (iii) ⇒ (i)에 의해 $G$는 그뢰브너 기저이다.

**4의 증명.** 첫 문장은 (3)에서 확인할 쌍이 없는 경우이다. 둘째 문장에서는 $i \ne j$이면 $k_i \ne k_j$이므로, 어느 $k$에서도 $\operatorname{lead}(g_i)$와 $\operatorname{lead}(g_j)$의 $k$번째 성분이 함께 $0$이 아닐 수 없다.
:::

## 예시와 반례

:::example[두 곱의 차로 쓴 S-다항식]
$P = \mathbb{Q}[X, Y]$에 [[standard-monomial-orders|차수 사전식 순서]]를 주고 $f = X^2 + Y$, $g = Y^2 + X$라 합시다. 선두 지수 $(2, 0)$과 $(0, 2)$는 서로소이고 $f' = Y$, $g' = X$입니다. 정의대로 계산하면
$$
\begin{aligned}
&\operatorname{Spol}(f, g) = Y^2 f - X^2 g \\
&\quad = Y^3 - X^3
\end{aligned}
$$
이고, (2)의 오른쪽을 전개하면
$$
\begin{aligned}
&Y g - X f \\
&\quad = (Y^3 + XY) - (X^3 + XY)
\end{aligned}
$$
로 같습니다. $Yg$와 $Xf$의 선두 지수 $(0, 3)$, $(3, 0)$은 $(2, 2)$보다 작습니다.
:::

:::example[계산 없이 확인하는 그뢰브너 기저]
$P = \mathbb{Q}[X, Y, Z]$에 아무 단항식 순서나 주고 $G = (X^3 + X - 1,\ Y^2 - 5,\ 2Z^4 + Z)$라 합시다. 각 다항식에는 부정원이 하나씩만 나오므로, [[monomial-order|단항식 순서]]의 (2)에 의해 어느 순서에서도 선두 지수는 $(3, 0, 0)$, $(0, 2, 0)$, $(0, 0, 4)$입니다. (4)에 의해 $G$는 자기가 생성한 아이디얼의 그뢰브너 기저입니다. 나눗셈을 한 번도 하지 않았습니다.
:::

:::counterexample[선두 지수가 서로소이지만 나머지가 0이 아닌 쌍]
차수 사전식 순서에서 $G = (X^2 - X,\ X^2 + X,\ Y - 1)$이라 하고 쌍 $(2, 3)$을 봅니다. 선두 지수 $(2, 0)$과 $(0, 1)$은 서로소입니다.
$$
\begin{aligned}
&\operatorname{Spol}(g_2, g_3) \\
&\quad = Y(X^2 + X) - X^2(Y - 1) \\
&\quad = X^2 + XY
\end{aligned}
$$
를 $G$로 나눕니다. $X^2$은 번호가 앞선 $g_1$로 지워 $XY + X$가 되고, $XY$는 $g_3$으로 지워 $2X$가 됩니다. $2X$는 지울 수 없으므로 나머지는 $2X$이고 $0$이 아닙니다. 그래도 쌍 $(2, 3)$은 표현 조건을 만족합니다. (2)가 주는 식은 $\operatorname{Spol}(g_2, g_3) = Xg_3 + g_2$이고, $Xg_3$과 $g_2$의 선두 지수 $(1, 1)$, $(2, 0)$은 $(2, 1)$보다 작습니다. $G$가 그뢰브너 기저가 아니라는 것은 서로소가 아닌 쌍 $(1, 2)$에서 드러납니다. $\operatorname{Spol}(g_1, g_2) = -2X$이기 때문입니다.
:::

:::counterexample[서로소가 아닌 쌍을 건너뛴 경우]
차수 사전식 순서에서 $G = (X^2,\ XY + 1)$이라 합시다. 선두 지수 $(2, 0)$과 $(1, 1)$은 첫째 성분이 함께 $0$이 아니므로 서로소가 아닙니다. $\operatorname{Spol}(X^2, XY + 1) = Y \cdot X^2 - X(XY + 1) = -X$이고 나머지도 $-X$입니다. 이 쌍을 건너뛰면 $G$가 그뢰브너 기저가 아니라는 것을 놓칩니다.
:::

## 확인 질문

:::check[차수 사전식 순서에서 $(X^2 - Y,\ Y^2 - X)$는 그뢰브너 기저인가? 사전식 순서에서는?]
차수 사전식 순서에서는 선두 지수가 $(2, 0)$, $(0, 2)$로 서로소이므로 (4)에 의해 그뢰브너 기저입니다. 사전식 순서에서는 둘째 다항식의 선두항이 $-X$이고 선두 지수가 $(2, 0)$, $(1, 0)$이라 서로소가 아닙니다. S-다항식은 $(X^2 - Y) - X(X - Y^2) = XY^2 - Y$이고, $X$를 $Y^2$으로 바꾸어 가며 지우면 나머지는 $Y^4 - Y \ne 0$입니다. 그뢰브너 기저가 아닙니다.
:::

:::check[$G$가 그뢰브너 기저이면, 선두 지수가 서로소인 쌍의 S-다항식의 나머지는 $0$인가?]
그렇습니다. [[buchberger-criterion|부흐베르거 판정]]의 (1)의 (i) ⇒ (ii)는 모든 쌍에 대한 것입니다. 앞의 반례처럼 나머지가 $0$이 아닌 일은 $G$가 그뢰브너 기저가 아닐 때만 생깁니다.
:::
