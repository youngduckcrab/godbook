---
title: 매끄러운 사영 초곡면
title_en: Smooth Projective Hypersurfaces
aliases: [매끄러운 동차다항식, 접초평면, 사영 접공간, 초곡면의 특이점, 매끄러운 곡면, 매끄러운 평면곡선, smooth projective hypersurface, tangent hyperplane, projective tangent space, Fermat hypersurface]
kind: theorem
field: algebraic-geometry
msc: ["14J70", "14A10", "14B05"]
level: undergrad
summary: 동차다항식 하나로 정해진 사영 초곡면의 점은, 식에 겹친 인수가 없으면 편도함수가 모두 0 은 아닌 점에서 매끄럽다. 식과 편도함수의 공통 영점이 없는 동차다항식을 매끄럽다고 하며, 부정원이 셋 이상이면 그런 식은 기약이다. 편도함수의 값은 접초평면을 정하고, 초곡면이 품는 사영 부분공간은 그 위의 점마다 접초평면에 들어 있다. 이 모든 것은 가역인 좌표변환으로 지켜진다.
requires: [field, algebraically-closed-field, characteristic-of-a-ring, frobenius-map, polynomial-ring-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, divisibility-in-integral-domains, homogenization, formal-partial-derivatives, algebraic-set, vanishing-ideal, zariski-topology, irreducible-topological-space, matrix-product-over-a-ring, invertible-matrix-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, rank-nullity-over-a-field, binary-forms, plane-algebraic-curve, multiplicity-of-a-point-on-a-curve, projective-space-over-a-field, projective-algebraic-set, projective-algebraic-set-examples, regular-map, dimension-of-a-variety, intersections-in-projective-space, tangent-space-of-a-variety, smooth-point-of-a-variety]
proof: full
sources:
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.2절, Definition 1.20 (p.7)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 출처의 정의는 좌표조각에서 그 조각의 좌표에 관한 편도함수만 쓴다. (1)은 식이 하나일 때 그것을 모든 부정원에 관한 편도함수로 바꾼다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절, Remark 10.2 (p.40), 26절 Exercise 1 (p.121)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 매끄러운 평면곡선은 기약이며, 두 곡선의 합집합은 만나는 점에서 특이점을 갖기 때문이라고 베주 정리를 들어 설명한다. (2)의 (i)의 셋째 주장이 이것을 부정원이 셋 이상인 동차다항식에서 적는다. 증명에서는 베주 정리 대신, 차수가 1 이상인 동차다항식 n 개가 ℙⁿ 에 공통 영점을 갖는다는 것을 쓴다. 26절 Exercise 1 의 앞부분은 ℂℙ⁴ 의 페르마 오차 초곡면이 매끄러움을 보이라고 한다. (6)에서 n = 4, d = 5 이고 계수가 모두 1 인 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n \ge 1$, $d \ge 1$이며 $S = k[X_1, \dots, X_{n+1}]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $F \in S$는 $0$이 아닌 $d$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이다. $\mathbb{P}^n(k)$, 초평면 $H_u$, 사영 부분공간 $\mathbb{P}(W)$, 사영변환은 [[projective-space-over-a-field|체 위의 사영공간]], $\mathbf{Z}_{\mathbb{P}}$와 $F_i^{\flat}$은 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 것이다. 기약원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]], 편도함수 $\partial_j$는 [[formal-partial-derivatives|형식적 편도함수]]의 것이고, 점에서의 차원 $\dim_p$와 매끄러운 점, 매끄러운 다양체는 [[smooth-point-of-a-variety|매끄러운 점]]의 것이다. $X = \mathbf{Z}_{\mathbb{P}}(F)$라 하자. $X$는 공집합이 아니다.

**겹친 인수.** $G^2 \mid F$인 $S$의 기약원 $G$가 있을 때 $F$가 **겹친 인수**를 갖는다고 한다. $n = 2$이면 [[plane-algebraic-curve|사영평면의 대수곡선]]의 뜻과 같다.

**편도함수의 열.** $v \in k^{n+1}$에 대하여
$$
\begin{aligned}
&\partial F(v) \\
&= (\partial_1F(v), \dots, \partial_{n+1}F(v)) \\
&\in k^{n+1}
\end{aligned}
$$
으로 쓴다. $c \in k^{\times}$이면 $\partial F(cv) = c^{d-1}\partial F(v)$이므로, $\partial F(v) = 0$인지는 점 $[v]$로 정해진다.

**매끄러운 동차다항식.** $F(v) = 0$이고 $\partial F(v) = 0$인 $v \in k^{n+1} - \{0\}$이 없을 때 $F$가 **매끄럽다**(smooth)고 한다.

**접초평면.** $[p] \in X$이고 $\partial F(p) \ne 0$일 때 초평면
$$
\begin{aligned}
&H_{\partial F(p)} = \{[w] : \\
&\quad \textstyle\sum_{j=1}^{n+1} w_j\,\partial_jF(p) = 0\}
\end{aligned}
$$
을 $[p]$에서 $F$의 **접초평면**(tangent hyperplane)이라 한다. 이것은 $[p]$의 대표와 무관하다. $n = 3$이면 **접평면**이라고도 한다.

**행렬을 대입한 다항식.** $M \in M_{(n+1) \times (n+1)}(k)$의 $(i, j)$ 성분이 $m_{i,j}$일 때, $F$의 $X_i$에 $\sum_{j=1}^{n+1} m_{i,j}X_j$를 대입한 다항식을 $F \circ M$으로 쓴다. $n$이 $1$이나 $2$이면 [[homogenization|동차화]]의 $F \circ M$과 같다.

다음이 성립한다.

1. (점의 판정) $F$가 겹친 인수를 갖지 않는다고 하자. $X$의 모든 점 $[p]$에서 $\dim_{[p]}X = n - 1$이고, $[p]$가 $X$의 매끄러운 점인 것은 정확히 $\partial F(p) \ne 0$일 때이다.
2. (매끄러운 식)
   - (i) $F$가 매끄러우면 $F$는 겹친 인수를 갖지 않고, $X$는 매끄러운 다양체이다. 이때 $n \ge 2$이면 $F$는 기약원이고 $X$는 [[irreducible-topological-space|기약]]이다.
   - (ii) $F$가 겹친 인수를 갖지 않으면, $F$가 매끄러운 것은 정확히 $X$가 매끄러운 다양체일 때이다.
   - (iii) (끝값) $d = 1$이면 $F$는 매끄럽다. $n = 1$이면 $F$가 매끄러운 것은 $F$가 겹친 인수를 갖지 않는 것과 같고, 또 $X$의 점이 정확히 $d$개인 것과 같다. $n = 1$이고 $d \ge 2$이면 $F$는 기약원이 아니다.
3. (접초평면) $[p] \in X$이고 $\partial F(p) \ne 0$이라 하자.
   - (i) $[p] \in H_{\partial F(p)}$이다.
   - (ii) $W$가 $p \in W$인 $k^{n+1}$의 부분공간이고 $\mathbb{P}(W) \subseteq X$이면 $\mathbb{P}(W) \subseteq H_{\partial F(p)}$이다.
   - (iii) (접공간과의 관계) $1 \le i \le n + 1$이고 $[p] = u_i(a)$, $a \in k^n$이며 $F$가 겹친 인수를 갖지 않는다고 하자. $V = u_i^{-1}(X \cap U_i) = \mathbf{Z}(F_i^{\flat})$이라 하면
     $$
     \begin{aligned}
     &H_{\partial F(p)} \cap U_i \\
     &= \{u_i(a + v) : v \in T_aV\}
     \end{aligned}
     $$
     이다. $T_aV$는 [[tangent-space-of-a-variety|다양체의 접공간]]이다.
   - (iv) (초평면으로 자르기) $b_1, \dots, b_n$이 일차독립인 $k^{n+1}$의 벡터이고 $W$가 이들이 생성하는 부분공간이며 $p = c_1b_1 + \cdots + c_nb_n$이라 하자. $G \in k[Y_1, \dots, Y_n]$이 $F$의 $X_l$에 $b_1, \dots, b_n$의 $l$번째 성분을 계수로 하는 $Y_1, \dots, Y_n$의 일차결합을 대입한 다항식, 곧 모든 $y \in k^n$에서 $G(y) = F(y_1b_1 + \cdots + y_nb_n)$인 다항식이라 하자. 그러면 $\partial_1G(c), \dots, \partial_nG(c)$가 모두 $0$인 것은 정확히 $\mathbb{P}(W) = H_{\partial F(p)}$일 때이다.
4. (평면곡선) $n = 2$이고 $[p] \in X$라 하자. $[p]$가 곡선 $F$의 [[multiplicity-of-a-point-on-a-curve|단순점]]인 것은 정확히 $\partial F(p) \ne 0$일 때이고, 이때 접초평면은 $[p]$에서 $F$의 접선이다. 따라서 $F$가 매끄러운 것은 정확히 곡선 $F$에 특이점이 없을 때이다.
5. (좌표변환) $M \in GL_{n+1}(k)$라 하자.
   - (i) $F \circ M$은 $0$이 아닌 $d$차 동차다항식이고 모든 $v \in k^{n+1}$에서 $(F \circ M)(v) = F(Mv)$이다. $M$이 정하는 사영변환은 $\mathbf{Z}_{\mathbb{P}}(F \circ M)$에서 $\mathbf{Z}_{\mathbb{P}}(F)$로의 동형사상이다.
   - (ii) $\partial (F \circ M)(v) = M^T\,\partial F(Mv)$이다. $F$가 매끄러운 것은 정확히 $F \circ M$이 매끄러울 때이고, $F$가 겹친 인수를 갖는 것은 정확히 $F \circ M$이 가질 때이며, $F$가 기약원인 것은 정확히 $F \circ M$이 기약원일 때이다.
   - (iii) $[p] \in \mathbf{Z}_{\mathbb{P}}(F \circ M)$이고 $\partial (F \circ M)(p) \ne 0$이면, $M$이 정하는 사영변환은 $[p]$에서 $F \circ M$의 접초평면을 $[Mp]$에서 $F$의 접초평면으로 옮긴다.
6. (페르마 꼴) $a_1, \dots, a_{n+1} \in k^{\times}$이고 $F = a_1X_1^d + \cdots + a_{n+1}X_{n+1}^d$이라 하자. $\operatorname{char} k \nmid d$이면 $F$는 매끄럽다. $\operatorname{char} k = \ell$이 소수이고 $\ell \mid d$이면 $F$는 어떤 동차다항식의 $\ell$제곱이고, 겹친 인수를 가지며 매끄럽지 않다.
:::

:::english
Let $k$ be an algebraically closed field, let $n \ge 1$, $d \ge 1$, and let $S = k[X_1, \dots, X_{n+1}]$ be a polynomial ring in several variables. Let $F \in S$ be a nonzero homogeneous polynomial of degree $d$. $\mathbb{P}^n(k)$, the hyperplane $H_u$, projective linear subspaces $\mathbb{P}(W)$ and projective transformations are those of projective space over a field; $\mathbf{Z}_{\mathbb{P}}$ and $F_i^{\flat}$ are those of projective algebraic sets. Irreducible elements and the partial derivatives $\partial_j$ are as in the respective entries, and the dimension $\dim_p$ at a point, smooth points and smooth varieties are those of smooth points. Let $X = \mathbf{Z}_{\mathbb{P}}(F)$. The set $X$ is nonempty.

**Repeated factors.** We say that $F$ has a **repeated factor** if there is an irreducible element $G$ of $S$ with $G^2 \mid F$. If $n = 2$, this agrees with the meaning for plane algebraic curves.

**The sequence of partial derivatives.** For $v \in k^{n+1}$ we write
$$
\begin{aligned}
&\partial F(v) \\
&= (\partial_1F(v), \dots, \partial_{n+1}F(v)) \\
&\in k^{n+1}.
\end{aligned}
$$
If $c \in k^{\times}$, then $\partial F(cv) = c^{d-1}\partial F(v)$, so whether $\partial F(v) = 0$ depends only on the point $[v]$.

**Smooth homogeneous polynomials.** $F$ is called **smooth** if there is no $v \in k^{n+1} - \{0\}$ with $F(v) = 0$ and $\partial F(v) = 0$.

**Tangent hyperplane.** If $[p] \in X$ and $\partial F(p) \ne 0$, the hyperplane
$$
\begin{aligned}
&H_{\partial F(p)} = \{[w] : \\
&\quad \textstyle\sum_{j=1}^{n+1} w_j\,\partial_jF(p) = 0\}
\end{aligned}
$$
is called the **tangent hyperplane** of $F$ at $[p]$. It does not depend on the representative of $[p]$. If $n = 3$, it is also called the **tangent plane**.

**Substituting a matrix.** If $M \in M_{(n+1) \times (n+1)}(k)$ has $(i, j)$ entry $m_{i,j}$, the polynomial obtained from $F$ by substituting $\sum_{j=1}^{n+1} m_{i,j}X_j$ for $X_i$ is written $F \circ M$. If $n$ is $1$ or $2$, it is the $F \circ M$ of homogenization.

The following hold.

1. (Criterion at a point) Suppose $F$ has no repeated factor. Then $\dim_{[p]}X = n - 1$ for every point $[p]$ of $X$, and $[p]$ is a smooth point of $X$ if and only if $\partial F(p) \ne 0$.
2. (Smooth polynomials)
   - (i) If $F$ is smooth, then $F$ has no repeated factor and $X$ is a smooth variety. If moreover $n \ge 2$, then $F$ is an irreducible element and $X$ is irreducible.
   - (ii) If $F$ has no repeated factor, then $F$ is smooth if and only if $X$ is a smooth variety.
   - (iii) (Extreme cases) If $d = 1$, then $F$ is smooth. If $n = 1$, then $F$ is smooth if and only if $F$ has no repeated factor, and also if and only if $X$ has exactly $d$ points. If $n = 1$ and $d \ge 2$, then $F$ is not an irreducible element.
3. (Tangent hyperplane) Let $[p] \in X$ with $\partial F(p) \ne 0$.
   - (i) $[p] \in H_{\partial F(p)}$.
   - (ii) If $W$ is a subspace of $k^{n+1}$ with $p \in W$ and $\mathbb{P}(W) \subseteq X$, then $\mathbb{P}(W) \subseteq H_{\partial F(p)}$.
   - (iii) (Relation to the tangent space) Let $1 \le i \le n + 1$ and $[p] = u_i(a)$ with $a \in k^n$, and suppose $F$ has no repeated factor. Put $V = u_i^{-1}(X \cap U_i) = \mathbf{Z}(F_i^{\flat})$. Then
     $$
     \begin{aligned}
     &H_{\partial F(p)} \cap U_i \\
     &= \{u_i(a + v) : v \in T_aV\}.
     \end{aligned}
     $$
     Here $T_aV$ is the tangent space of a variety.
   - (iv) (Cutting with a hyperplane) Let $b_1, \dots, b_n$ be linearly independent vectors of $k^{n+1}$, let $W$ be the subspace they generate, and let $p = c_1b_1 + \cdots + c_nb_n$. Let $G \in k[Y_1, \dots, Y_n]$ be the polynomial obtained from $F$ by substituting for $X_l$ the linear combination of $Y_1, \dots, Y_n$ whose coefficients are the $l$-th entries of $b_1, \dots, b_n$, so that $G(y) = F(y_1b_1 + \cdots + y_nb_n)$ for all $y \in k^n$. Then $\partial_1G(c), \dots, \partial_nG(c)$ are all $0$ if and only if $\mathbb{P}(W) = H_{\partial F(p)}$.
4. (Plane curves) Let $n = 2$ and $[p] \in X$. Then $[p]$ is a simple point of the curve $F$ if and only if $\partial F(p) \ne 0$, and in that case the tangent hyperplane is the tangent line of $F$ at $[p]$. Hence $F$ is smooth if and only if the curve $F$ has no singular point.
5. (Change of coordinates) Let $M \in GL_{n+1}(k)$.
   - (i) $F \circ M$ is a nonzero homogeneous polynomial of degree $d$, and $(F \circ M)(v) = F(Mv)$ for all $v \in k^{n+1}$. The projective transformation determined by $M$ is an isomorphism from $\mathbf{Z}_{\mathbb{P}}(F \circ M)$ to $\mathbf{Z}_{\mathbb{P}}(F)$.
   - (ii) $\partial (F \circ M)(v) = M^T\,\partial F(Mv)$. $F$ is smooth if and only if $F \circ M$ is smooth, $F$ has a repeated factor if and only if $F \circ M$ does, and $F$ is an irreducible element if and only if $F \circ M$ is.
   - (iii) If $[p] \in \mathbf{Z}_{\mathbb{P}}(F \circ M)$ and $\partial (F \circ M)(p) \ne 0$, then the projective transformation determined by $M$ carries the tangent hyperplane of $F \circ M$ at $[p]$ to the tangent hyperplane of $F$ at $[Mp]$.
6. (Fermat form) Let $a_1, \dots, a_{n+1} \in k^{\times}$ and $F = a_1X_1^d + \cdots + a_{n+1}X_{n+1}^d$. If $\operatorname{char} k \nmid d$, then $F$ is smooth. If $\operatorname{char} k = \ell$ is a prime and $\ell \mid d$, then $F$ is the $\ell$-th power of some homogeneous polynomial, has a repeated factor, and is not smooth.
:::

## 직관

사영공간의 초곡면에서 한 점이 매끄러운지 보려면 원칙으로는 좌표조각을 하나 골라 식을 옮기고, 조각의 좌표로 편도함수를 구해야 합니다. (1)은 그럴 필요가 없다고 말합니다. 처음의 동차식을 모든 부정원으로 편미분해서 값이 하나라도 $0$이 아니면 됩니다. 좌표조각에서 빠진 부정원 하나의 편도함수는 오일러의 등식이 나머지로 나타내 줍니다.

"겹친 인수가 없다"는 조건은 식과 도형이 서로를 제대로 가리키게 하는 것입니다. 직선을 $X_1 = 0$ 대신 $X_1^2 = 0$으로 적으면 도형은 그대로 매끄러운데 편도함수는 그 직선의 모든 점에서 $0$입니다. 그래서 식이 매끄럽다는 말과 도형이 매끄럽다는 말을 따로 정했고, (2)의 (ii)가 둘이 언제 같은지 말해 줍니다.

매끄러운 식이 부정원이 셋 이상이면 기약이라는 것은 도형으로 보면 분명합니다. 사영평면의 두 곡선은 반드시 만나고, 만나는 점에서는 두 식이 함께 $0$이므로 곱한 식의 편도함수도 모두 $0$입니다. 차원이 더 높아도 초곡면 둘은 반드시 만납니다. 부정원이 둘이면 도형은 점 몇 개이므로 만나지 않고도 여러 조각일 수 있습니다.

접초평면은 접공간을 사영공간 안에 펼쳐 놓은 것입니다. (3)의 (ii)는 곡면 위에 직선이 놓여 있을 때 쓸모가 있습니다. 매끄러운 곡면이 품는 직선은 그 위의 어느 점에서 보아도 그 점의 접평면 안에 있습니다. 그래서 한 점을 지나는 그 곡면 위의 직선은 모두 평면 하나 안에서 찾으면 됩니다.

## 증명

:::idea
(1)은 좌표조각에서 식 하나의 야코비 판정법을 쓰고, 빠진 편도함수를 오일러의 등식으로 채운다. (2)는 곱의 미분이 두 인수의 공통 영점에서 $0$이라는 것과, 사영공간의 두 초곡면이 만난다는 것에서 나온다. (3)과 (5)는 연쇄법칙이다.
:::

:::hint
(1)에서 $p_i = 1$로 놓고 $F_i^{\flat}$의 편도함수와 $F$의 편도함수를 견주어 보세요. $\partial_iF(p)$만 남습니다.
:::

:::hint
(2)의 (i)에서 $F = GH$이면 $\partial_jF = (\partial_jG)H + G(\partial_jH)$입니다. $G$와 $H$가 모두 $0$인 점이 있으면 어떻게 될까요?
:::

:::hint
(3)의 (ii)에서 $w \in W$이면 모든 $c \in k$에서 $F(p + cw) = 0$입니다. $c$의 다항식으로 보세요.
:::

:::proof
아래에서 "편도함수 항목"은 [[formal-partial-derivatives|형식적 편도함수]], "사영집합 항목"은 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]을 가리킨다. $X \ne \emptyset$인 것은 [[projective-algebraic-set-examples|사영 대수적 집합의 예]]의 (2)의 (i)이다. $\partial_jF$는 $d - 1$차 동차다항식이므로(편도함수 항목의 (5)) $\partial F(cv) = c^{d-1}\partial F(v)$이다. $0$이 아닌 동차다항식의 인수는 동차다항식이므로([[homogenization|동차화]]의 (4)) $F$를 나누는 기약원은 차수가 $1$ 이상인 동차다항식이다. $n = 2$일 때 상수가 아닌 $H$에 대하여 $H^2 \mid F$이면 $H$의 기약인수의 제곱도 $F$를 나누므로 겹친 인수의 두 뜻은 같다.

**1의 증명.** $[p] \in X$라 하자. $p_i \ne 0$인 $i$가 있고, 대표를 바꾸어 $p_i = 1$이라 해도 된다. $a \in k^n$을 $p$에서 $i$번째 성분을 뺀 것, $f = F_i^{\flat}$, $V = u_i^{-1}(X \cap U_i)$라 하자. $V = \mathbf{Z}(f)$이고(사영집합 항목의 (4)) $a \in V$이다. $P = k[X_1, \dots, X_n]$이라 하자.

*$\operatorname{Van}(V) = fP$이고 $f \ne 0$이다.* $f \in \operatorname{Van}(V)$는 분명하다. $g \in \operatorname{Van}(V)$, $g \ne 0$이고 $e = \operatorname{tdeg} g$라 하자. $g$의 $r$차 동차 부분의 부정원을 $X_i$를 뺀 $n$개의 부정원으로 순서대로 바꾸고 $X_i^{e-r}$을 곱해 $0 \le r \le e$에서 더한 것을 $G \in S$라 하면, $G$는 $e$차 동차다항식이고 $G_i^{\flat} = g$이다. $X_iG$는 $U_i$ 밖에서 $0$이고, $X \cap U_i$에서도 사영집합 항목의 (4)에 의해 $0$이므로 $X_iG \in \operatorname{Van}_{\mathbb{P}}(X)$이다. $F$는 겹친 인수를 갖지 않으므로 서로 연관원이 아닌 기약원의 곱과 상수의 곱이고, 사영 대수적 집합의 예의 (2)의 (ii)에 의해 $\operatorname{Van}_{\mathbb{P}}(X) = FS$이다. $X_iG = FK$인 $K \in S$에서 $X_i$ 자리에 $1$을, 나머지 자리에 차례로 $X_1, \dots, X_n$을 대입하면 $g \in fP$이다. $f = 0$이면 $V = k^n$이고 $U_i \subseteq X$이다. $U_i$는 조밀하므로(사영집합 항목의 (7)) $X = \mathbb{P}^n(k)$이고 $\operatorname{Van}_{\mathbb{P}}(X) = \{0\}$이 되어 $F \in \operatorname{Van}_{\mathbb{P}}(X)$에 어긋난다.

*판정.* $X \cap U_i$는 $X$의 열린집합이고 $V$와 동형이므로([[regular-map|정칙사상]]의 (4)의 (i), (1)의 (ii)), [[smooth-point-of-a-variety|매끄러운 점]]의 (3)의 (i)과 (2)의 (iii)에 의해 $\dim_{[p]}X = \dim_aV = n - 1$이고, $[p]$가 매끄러운 점인 것은 정확히 $\partial_1f(a), \dots, \partial_nf(a)$가 모두 $0$은 아닐 때이다. 연쇄법칙(편도함수 항목의 (4)의 (ii))에 의해 이 $n$개의 값은 $l \ne i$인 $\partial_lF(p)$를 순서대로 늘어놓은 것이다. 이것을 (가)라 하자. $l \ne i$인 모든 $\partial_lF(p)$가 $0$이면 오일러의 등식(편도함수 항목의 (5))에 의해
$$
\begin{aligned}
\partial_iF(p) &= p_i\,\partial_iF(p) \\
&= d \cdot F(p) = 0
\end{aligned}
$$
이다. 따라서 (가)의 값이 모두 $0$인 것은 정확히 $\partial F(p) = 0$일 때이다.

**2의 증명.** (i) $F$가 매끄럽다고 하자. $G$가 기약원이고 $F = G^2H$이면 $G$는 차수가 $1$ 이상인 동차다항식이므로 $G(v) = 0$인 $v \ne 0$이 있다(사영 대수적 집합의 예의 (2)의 (i)). $\partial_jF = 2G(\partial_jG)H + G^2\,\partial_jH$이므로 $F(v) = 0$, $\partial F(v) = 0$이 되어 모순이다. 따라서 $F$는 겹친 인수를 갖지 않고, (1)에 의해 $X$의 모든 점이 매끄럽다. $n \ge 2$라 하자. $F$는 $0$도 상수도 아니다. $F = GH$이고 $G$, $H$가 모두 가역원이 아니면 둘은 차수가 $1$ 이상인 동차다항식이다. $\dim \mathbb{P}^n(k) = n \ge 2$이므로([[dimension-of-a-variety|다양체의 차원]]의 (2)) $G(v) = H(v) = 0$인 $v \ne 0$이 있다([[intersections-in-projective-space|사영공간에서의 교집합]]의 (2)). 이때 $\partial_jF(v) = \partial_jG(v)H(v) + G(v)\partial_jH(v) = 0$이고 $F(v) = 0$이므로 모순이다. 따라서 $F$는 기약원이고, $X$는 기약이다(사영 대수적 집합의 예의 (2)의 (ii)).

(ii) (1)에 의해 $X$의 모든 점이 매끄러운 것은 $F(v) = 0$이고 $\partial F(v) = 0$인 $v \ne 0$이 없는 것과 같다.

(iii) $d = 1$이면 $F = u_1X_1 + \cdots + u_{n+1}X_{n+1}$이고 $\partial F(v) = u \ne 0$이다. $n = 1$이라 하자. $G \in k[X_1, X_2]$가 동차인 기약원이면 영점 $[q]$가 있고, [[binary-forms|부정원이 둘인 동차다항식의 영점]]의 (1)에 의해 $G$는 $1$차 동차다항식 $q_2X_1 - q_1X_2$의 상수배이다. 따라서 $F$는 $d$개의 $1$차 동차다항식 $L_1, \dots, L_d$의 곱이고, $d \ge 2$이면 기약원이 아니다. $X$의 점은 $L_1, \dots, L_d$의 영점이고, 두 $1$차 동차다항식의 영점이 같은 것은 서로 상수배일 때이다. 그러므로 $X$의 점이 $d$개인 것은 정확히 $L_1, \dots, L_d$의 어느 둘도 서로 상수배가 아닐 때, 곧 $F$가 겹친 인수를 갖지 않을 때이다. 이때 $L_i(v) = 0$, $v \ne 0$이면 $\partial F(v)$는 $\partial L_i(v) \ne 0$에 $l \ne i$인 모든 $L_l(v)$의 곱을 곱한 것이고, 이 곱은 $0$이 아니다. 따라서 $F$는 매끄럽다. 매끄러우면 겹친 인수가 없다는 것은 (i)이다.

**3의 증명.** $w \in k^{n+1}$에 대하여 $\ell(w) = \sum_{j=1}^{n+1} w_j\,\partial_jF(p)$라 하자. $\ell$은 $0$이 아닌 선형 범함수이고 $H_{\partial F(p)} = \mathbb{P}(\operatorname{Ker} \ell)$이다.

(i) 오일러의 등식에 의해 $\ell(p) = d \cdot F(p) = 0$이다.

(ii) $w \in W$이고 $g(T) = F(p_1 + w_1T, \dots, p_{n+1} + w_{n+1}T) \in k[T]$라 하자. $c \in k$이면 $p + cw \in W$이므로, $p + cw \ne 0$이면 $\mathbb{P}(W) \subseteq X$에서 $g(c) = 0$이고, $p + cw = 0$이어도 $d \ge 1$이므로 $g(c) = F(0) = 0$이다. $k$는 무한집합이므로([[algebraically-closed-field|대수적으로 닫힌 체]]의 (4)) $g = 0$이고, $T$의 계수 $\ell(w)$는 $0$이다(편도함수 항목의 (4)의 (iv)).

(iii) $p$의 $i$번째 성분이 $1$이라 해도 된다. $v \in k^n$이고 $w \in k^{n+1}$이 $v$의 $i$번째 자리에 $0$을 끼운 것이면 $u_i(a + v) = [p + w]$이고 $\ell(p + w) = \ell(w)$이다. (가)에 의해 $\ell(w) = \sum_{j=1}^{n} v_j\,\partial_jf(a)$이고 $f = F_i^{\flat}$이다. (1)의 증명에서 $f$는 $\operatorname{Van}(V)$를 생성하므로, [[tangent-space-of-a-variety|다양체의 접공간]]의 (1)의 (ii)에 의해 $\ell(w) = 0$인 것은 정확히 $v \in T_aV$일 때이다. $U_i$의 점은 모두 $u_i(a + v)$ 꼴이다.

(iv) 연쇄법칙에 의해 $\partial_jG(c) = \ell(b_j)$이다. 따라서 이들이 모두 $0$인 것은 정확히 $W \subseteq \operatorname{Ker} \ell$일 때이다. $W$와 $\operatorname{Ker} \ell$의 차원은 모두 $n$이므로([[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)의 (i)) 이것은 $W = \operatorname{Ker} \ell$과 같고([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)), $\mathbb{P}(W) = H_{\partial F(p)}$와 같다([[projective-space-over-a-field|체 위의 사영공간]]의 (4)의 (i)).

**4의 증명.** [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]의 (6)의 (i)이 단순점의 판정과 접선의 식을 준다. 매끄럽다는 것은 $X$의 모든 점이 단순점이라는 것이고, 특이점은 단순점이 아닌 $X$의 점이다.

**5의 증명.** (i) 값의 식은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (ii)이다. $1$차 동차다항식 $d$개의 곱은 $d$차 동차다항식이므로 $F \circ M$은 $d$차 동차다항식이다. 대입을 거듭하면 $(F \circ M) \circ M^{-1} = F \circ (MM^{-1}) = F$이므로(같은 항목의 (8)의 (iii)) $F \circ M \ne 0$이다. $[v] \in \mathbf{Z}_{\mathbb{P}}(F \circ M)$인 것은 정확히 $[Mv] \in \mathbf{Z}_{\mathbb{P}}(F)$일 때이고, 사영변환은 동형사상이므로(정칙사상의 (4)의 (ii)) 두 닫힌집합 사이의 동형사상을 준다(정칙사상의 (1)의 (ii)).

(ii) 연쇄법칙에 의해
$$
\begin{aligned}
&\partial_j(F \circ M)(v) \\
&\quad = \sum_{l=1}^{n+1} m_{l,j}\,\partial_lF(Mv)
\end{aligned}
$$
이고, 이것이 $M^T\,\partial F(Mv)$의 $j$번째 성분이다. $M^T$는 가역이므로 $\partial (F \circ M)(v) = 0$인 것은 정확히 $\partial F(Mv) = 0$일 때이고, $v \ne 0$인 것은 $Mv \ne 0$인 것과 같다. 따라서 매끄러움에 관한 주장이 나온다. $F$를 $F \circ M$으로 보내는 함수는 상수를 그대로 두는 환 준동형 $S \to S$이고 $F$를 $F \circ M^{-1}$으로 보내는 함수가 그 역이므로 나누어떨어짐과 기약원을 보존한다.

(iii) $w \in k^{n+1}$이면 (ii)에 의해 $\sum_{j} w_j\,\partial_j(F \circ M)(p) = \sum_{l} (Mw)_l\,\partial_lF(Mp)$이다. 따라서 $[w]$가 앞의 접초평면에 속하는 것은 정확히 $[Mw]$가 뒤의 접초평면에 속할 때이다.

**6의 증명.** $\partial_jF = d \cdot a_jX_j^{d-1}$이다. $\operatorname{char} k \nmid d$이면 $k$에서 $d \cdot a_j \ne 0$이다. $d = 1$이면 (2)의 (iii)이고, $d \ge 2$이면 $\partial F(v) = 0$일 때 모든 $j$에서 $v_j^{d-1} = 0$, 곧 $v = 0$이다. 따라서 $F$는 매끄럽다. $\operatorname{char} k = \ell$이 소수이고 $d = \ell e$이면 $b_j^\ell = a_j$인 $b_j \in k$가 있고, [[frobenius-map|프로베니우스 사상]]의 (1)에 의해 $F = (b_1X_1^e + \cdots + b_{n+1}X_{n+1}^e)^\ell$이다. 괄호 안은 $0$이 아니고 차수가 $e \ge 1$인 동차다항식이므로 이것을 나누는 기약원이 있고, $\ell \ge 2$이므로 그 제곱은 $F$를 나눈다. (2)의 (i)에 의해 $F$는 매끄럽지 않다.
:::

## 예시와 반례

:::example[두 직선의 곱과 같은 이차곡면]
$F = X_1X_4 - X_2X_3 \in k[X_1, X_2, X_3, X_4]$이면 $\partial F(v) = (v_4, -v_3, -v_2, v_1)$입니다. $v \ne 0$이면 이것은 $0$이 아니므로 $F$는 매끄럽습니다. 표수가 $2$여도 그렇습니다. (2)의 (i)에 의해 $F$는 기약원입니다.
:::

:::example[표수가 2 인 체의 이차곡선과 접선]
$k$의 표수가 $2$이고 $F = X_1X_3 - X_2^2$이면 $\partial F(v) = (v_3, 0, v_1)$입니다. $v_1 = v_3 = 0$이고 $F(v) = 0$이면 $v_2 = 0$이므로 $F$는 매끄럽습니다. 그런데 $v = (0, 1, 0)$에서는 $\partial F(v) = 0$입니다. $F(v) = -1 \ne 0$이므로 이 점은 곡선 위에 없습니다. 접초평면의 식의 $X_2$의 계수는 늘 $0$이므로, 모든 점의 접선이 $[0 : 1 : 0]$을 지납니다.
:::

:::counterexample[편도함수만 본 판정]
매끄럽다는 정의에서 $F(v) = 0$을 빼면 다른 말이 됩니다. 위의 예에서 $F$는 매끄럽지만 $\partial F(0, 1, 0) = 0$입니다. $\operatorname{char} k \nmid d$이면 오일러의 등식 때문에 $\partial F(v) = 0$에서 $F(v) = 0$이 저절로 나오므로 두 말이 같습니다.
:::

:::counterexample[부정원이 둘이면 기약이 아닐 수 있다]
(2)의 (i)에서 $n \ge 2$라는 조건은 뺄 수 없습니다. $F = X_1X_2$이면 $\partial F(v) = (v_2, v_1)$이므로 $F$는 매끄럽지만 기약원이 아닙니다. $\mathbf{Z}_{\mathbb{P}}(F)$는 $\mathbb{P}^1(k)$의 두 점입니다. 같은 식을 $k[X_1, X_2, X_3]$에서 보면 두 직선이 $[0 : 0 : 1]$에서 만나고 그 점에서 편도함수가 모두 $0$입니다.
:::

## 확인 질문

:::check[겹친 인수를 갖는 F 의 영점이 매끄러운 다양체일 수 있는가?]
있습니다. $F = X_1^2$이면 $\mathbf{Z}_{\mathbb{P}}(F)$는 초평면 $x_1 = 0$이고 $\mathbb{P}^{n-1}(k)$와 동형이므로 매끄럽습니다. 그러나 $F$는 매끄럽지 않습니다. (2)의 (ii)에 겹친 인수가 없다는 가정이 있는 까닭입니다. $n = 2$이면 이 직선의 모든 점은 곡선 $F$의 특이점이지만 다양체 $\mathbf{Z}_{\mathbb{P}}(F)$의 특이점은 아닙니다.
:::

:::check[차수가 2 이상인 매끄러운 F 의 영점이 초평면을 품을 수 있는가?]
$n \ge 2$이면 없습니다. 초평면 $H_u$를 품으면 $1$차 동차다항식 $u_1X_1 + \cdots + u_{n+1}X_{n+1}$이 $F$를 나누는데, (2)의 (i)에 의해 $F$는 기약원이고 차수가 $2$ 이상이므로 그럴 수 없습니다. $n = 1$이면 초평면은 한 점이므로 언제나 품습니다.
:::
