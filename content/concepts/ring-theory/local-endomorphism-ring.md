---
title: 국소환과 직기약가군의 자기준동형환
title_en: Local Rings and Endomorphism Rings of Indecomposable Modules
aliases: [국소 자기준동형환, 비가환 국소환, 국소환, local ring, local endomorphism ring, noncommutative local ring]
kind: theorem
field: ring-theory
msc: ["16D70", "16L30", "16G20"]
level: undergrad
summary: 가역원이 아닌 두 원소의 합이 가역원이 아닌 환을 국소환이라 한다. 가환환이 아니어도 된다. 자기준동형환이 국소환인 가군은 직기약가군이고, 유한 길이이면 역도 성립한다. 그래서 유한 길이인 직기약가군에서는 자기준동형의 유한 합이 동형사상이면 그 가운데 하나가 동형사상이다.
requires: [field, ring, integral-domain, center-and-opposite-ring, finite-sums-in-a-ring, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, endomorphism-ring-of-a-left-module, composition-series-of-a-left-module, quiver, representation-of-a-quiver, representations-as-modules-over-the-path-algebra, indecomposable-module, fitting-lemma-for-modules]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "2.2 Fitting's lemma 의 국소환의 정의, Proposition 2.2.2, Example 2.2.3, p.6"
    checked: original
    note: "국소환을 두 비가역원의 합이 비가역원인 환으로 정의하고, 유한차원 표현 X 가 직기약인 것과 End(X) 가 국소환인 것이 같음을 증명한다. 이 항목은 유한 길이인 왼쪽 가군으로 적고, 증명을 환에 관한 (1)의 (v)와 피팅 보조정리로 나누었다. 출처의 증명은 두 자기준동형의 합 φ + φ′ 의 역 ρ 를 곱해 ρφ 가 멱영임을 얻고 등비급수로 φ′ 이 가역원임을 보인다. (1)의 (v)의 증명도 합의 역을 곱하고 등비급수를 쓴다. 출처의 Example 2.2.3 은 크로네커 퀴버의 무한차원 표현 가운데 직기약이지만 자기준동형환이 다항식환과 동형인 것을 든다. (4)의 (ii)는 같은 까닭의 예를 정수의 환에서 든다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Lemma 2.20 의 (ii), p.29"
    checked: original
    note: "유한차원 직기약 표현의 멱영인 자기준동형들의 합이 멱영임을 귀납으로 증명한다. 이 항목의 (3)의 (i)과 같은 내용이고, 이 항목은 국소환이라는 말로 적었다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 작은 행렬의 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$R$은 단위원을 갖는 [[ring|환]]이다. 가역원은 [[field|가역원과 체]]의 것이고, 멱등원과 양쪽 아이디얼은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. [[left-module|왼쪽 가군]], [[homomorphism-of-left-modules|왼쪽 가군의 준동형]], [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]] $\operatorname{End}_R(M)$을 쓰고, 유한 길이는 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것, 직기약가군, 직기약 표현, 직합인자는 [[indecomposable-module|직기약가군과 직기약 표현]]의 것, 멱영인 자기준동형은 [[fitting-lemma-for-modules|가군의 피팅 보조정리]]의 것이다.

**국소환.** $R$이 **국소환**(local ring)인 것은 정확히, 가역원이 아닌 모든 $x, y \in R$에서 $x + y$도 가역원이 아닐 때이다. $R$은 가환환이 아니어도 된다.

다음이 성립한다. $M$은 영가군이 아닌 왼쪽 $R$-가군이다.

1. (국소환의 성질) $A$가 단위원을 갖는 환이라 하자.
   - (i) $A$가 국소환이고 $k \ge 1$이며 $x_1, \dots, x_k \in A$의 합 $x_1 + \cdots + x_k$가 가역원이면, 어떤 $x_j$가 가역원이다.
   - (ii) $A$가 국소환이면 $A$의 멱등원은 $0$과 $1$뿐이다.
   - (iii) $A$가 국소환이고 $x, y \in A$가 $xy = 1$을 만족하면 $yx = 1$이다. 따라서 한쪽 역원을 갖는 원소는 가역원이다.
   - (iv) $A$가 국소환이면, 가역원이 아닌 원소 전체의 집합은 $A$의 양쪽 아이디얼이다.
   - (v) $A$의 모든 원소가 가역원이거나, 어떤 $m \ge 1$에서 $x^m = 0$을 만족하면, $A$는 국소환이다.
2. (직기약가군)
   - (i) $\operatorname{End}_R(M)$이 국소환이면 $M$은 직기약가군이다.
   - (ii) $M$이 유한 길이이면, $M$이 직기약가군인 것은 정확히 $\operatorname{End}_R(M)$이 국소환일 때이다. 이때 $\operatorname{End}_R(M)$의 가역원이 아닌 원소는 정확히 멱영인 자기준동형이다.
3. (합이 동형사상일 때) $M$이 유한 길이인 직기약가군이라 하자.
   - (i) $k \ge 1$이고 $\varphi_1, \dots, \varphi_k : M \to M$이 $R$-준동형이며 $\varphi_1 + \cdots + \varphi_k$가 동형사상이면, 어떤 $\varphi_j$가 동형사상이다.
   - (ii) $N_1, \dots, N_k$가 왼쪽 $R$-가군의 열이고 $\alpha_j : M \to N_j$, $\beta_j : N_j \to M$이 $\sum_{j=1}^{k} \beta_j \circ \alpha_j = i_M$인 $R$-준동형이면, $\beta_j \circ \alpha_j$가 동형사상인 $j$가 있다. 그런 $j$에서 $\alpha_j$는 단사이고 $\operatorname{Ran} \alpha_j$는 $N_j$의 직합인자이다. $N_j$가 직기약가군이면 $\alpha_j$는 동형사상이다.
4. (유한 길이가 아닐 때)
   - (i) 환 $\mathbb{Z}$는 멱등원이 $0$과 $1$뿐이지만 국소환이 아니다.
   - (ii) $\mathbb{Z}$-가군 $\mathbb{Z}$는 직기약가군이지만 $\operatorname{End}_{\mathbb{Z}}(\mathbb{Z})$는 국소환이 아니다.
5. (표현의 경우) $F$가 체, $Q$가 [[quiver|퀴버]]이고 $V$가 $Q$의 $F$ 위의 [[representation-of-a-quiver|표현]]으로 영표현이 아니라 하자. $\operatorname{End}_Q(V)$가 국소환이면 $V$는 직기약 표현이다. $V$가 유한차원이면, $V$가 직기약 표현인 것은 정확히 $\operatorname{End}_Q(V)$가 국소환일 때이고, 이때 동형사상이 아닌 $f \in \operatorname{End}_Q(V)$는 모두 멱영이다.
:::

:::english
$R$ is a ring with identity. Units are those of the item on units and fields, and idempotents and two-sided ideals those of the item on centers, centralizers and opposite rings. Left modules, homomorphisms of left modules and the endomorphism ring $\operatorname{End}_R(M)$ of a left module are used. Finite length is that of the item on composition series and the Jordan–Hölder theorem for left modules; indecomposable modules, indecomposable representations and direct summands are those of the item on indecomposable modules and representations; and nilpotent endomorphisms are those of the item on Fitting's lemma for modules.

**Local ring.** $R$ is a **local ring** exactly when, for all $x, y \in R$ that are not units, $x + y$ is not a unit either. $R$ need not be commutative.

The following hold. $M$ is a left $R$-module that is not a zero module.

1. (Properties of local rings) Let $A$ be a ring with identity.
   - (i) If $A$ is a local ring, $k \ge 1$, and the sum $x_1 + \cdots + x_k$ of $x_1, \dots, x_k \in A$ is a unit, then some $x_j$ is a unit.
   - (ii) If $A$ is a local ring, the only idempotents of $A$ are $0$ and $1$.
   - (iii) If $A$ is a local ring and $x, y \in A$ satisfy $xy = 1$, then $yx = 1$. Hence an element with a one-sided inverse is a unit.
   - (iv) If $A$ is a local ring, the set of all elements that are not units is a two-sided ideal of $A$.
   - (v) If every element $x$ of $A$ is a unit or satisfies $x^m = 0$ for some $m \ge 1$, then $A$ is a local ring.
2. (Indecomposable modules)
   - (i) If $\operatorname{End}_R(M)$ is a local ring, then $M$ is an indecomposable module.
   - (ii) If $M$ has finite length, then $M$ is an indecomposable module exactly when $\operatorname{End}_R(M)$ is a local ring. In that case the elements of $\operatorname{End}_R(M)$ that are not units are exactly the nilpotent endomorphisms.
3. (When a sum is an isomorphism) Let $M$ be an indecomposable module of finite length.
   - (i) If $k \ge 1$, $\varphi_1, \dots, \varphi_k : M \to M$ are $R$-homomorphisms and $\varphi_1 + \cdots + \varphi_k$ is an isomorphism, then some $\varphi_j$ is an isomorphism.
   - (ii) If $N_1, \dots, N_k$ is a sequence of left $R$-modules and $\alpha_j : M \to N_j$, $\beta_j : N_j \to M$ are $R$-homomorphisms with $\sum_{j=1}^{k} \beta_j \circ \alpha_j = i_M$, then there is $j$ such that $\beta_j \circ \alpha_j$ is an isomorphism. For such $j$, $\alpha_j$ is injective and $\operatorname{Ran} \alpha_j$ is a direct summand of $N_j$. If $N_j$ is an indecomposable module, $\alpha_j$ is an isomorphism.
4. (Without finite length)
   - (i) The only idempotents of the ring $\mathbb{Z}$ are $0$ and $1$, but $\mathbb{Z}$ is not a local ring.
   - (ii) The $\mathbb{Z}$-module $\mathbb{Z}$ is an indecomposable module, but $\operatorname{End}_{\mathbb{Z}}(\mathbb{Z})$ is not a local ring.
5. (The case of representations) Let $F$ be a field, $Q$ a quiver, and $V$ a representation of $Q$ over $F$ that is not a zero representation. If $\operatorname{End}_Q(V)$ is a local ring, then $V$ is an indecomposable representation. If $V$ is finite-dimensional, then $V$ is an indecomposable representation exactly when $\operatorname{End}_Q(V)$ is a local ring, and in that case every $f \in \operatorname{End}_Q(V)$ that is not an isomorphism is nilpotent.
:::

## 직관

직기약인지는 멱등인 자기준동형이 $0$과 항등함수뿐인지로 알 수 있습니다. 이 조건은 식 하나를 푸는 문제라 확인하기는 쉽지만, 다른 증명에 쓰기에는 약합니다. 국소환이라는 조건은 더 셉니다. "항등함수를 여러 자기준동형의 합으로 적으면 그 가운데 하나는 이미 동형사상"이라는 뜻이기 때문입니다.

두 직합 분해를 견줄 때 이런 합이 저절로 나옵니다. $M$을 여러 조각 $N_1, \dots, N_k$를 거쳐 갔다가 돌아오게 하면, 조각마다 거쳐 온 것들의 합이 항등함수입니다. $M$이 직기약이고 유한 길이이면 (3)의 (ii)에 의해 한 조각만 거쳐도 아무것도 잃지 않습니다. 그 조각 안에 $M$이 통째로 들어 있는 것입니다.

가환환에서는 [[local-ring|국소환]]을 극대 아이디얼이 하나뿐인 환으로 정하는 일이 많고, 그 항목의 (1)에 의해 여기의 뜻과 같습니다. 자기준동형환은 가환환이 아닌 때가 많으므로 원소로 적은 조건을 정의로 삼았습니다.

## 증명

:::idea
환에 관한 진술은 (1)에 모은다. 핵심은 (v)이다. $x + y$가 가역원이면 양쪽에 그 역원을 곱해 합을 $1$로 만들고, 한쪽이 거듭제곱해서 $0$이 되면 다른 쪽 $1 - x$는 유한한 등비급수로 역원을 갖는다. 피팅 보조정리는 유한 길이인 직기약가군의 자기준동형환이 (v)의 가정을 만족한다는 말이다.
:::

:::hint
$x^m = 0$이면 $(1 - x)(1 + x + \cdots + x^{m-1}) = 1$이다.
:::

:::hint
$xy = 1$이면 $yx$는 멱등원이다. $yx = 0$일 수 있는가?
:::

:::proof
$u$가 $A$의 가역원이고 $x \in A$일 때, $ux$가 가역원인 것은 정확히 $x$가 가역원일 때이다. $x = u^{-1}(ux)$이고 가역원의 곱은 가역원이기 때문이다. 이것을 아래에서 쓴다.

**(1)의 (i).** $k$에 관한 귀납법을 쓴다. $k = 1$이면 $x_1$이 가역원이다. $k \ge 2$이고 $x_k$가 가역원이 아니라 하자. $x_1 + \cdots + x_{k-1}$도 가역원이 아니면 국소환의 정의에 의해 $x_1 + \cdots + x_k$가 가역원이 아니게 되어 가정에 어긋난다. 따라서 $x_1 + \cdots + x_{k-1}$은 가역원이고, 귀납 가정에 의해 $j \le k - 1$인 어떤 $x_j$가 가역원이다.

**(1)의 (ii).** $e$가 멱등원이면 $e + (1 - e) = 1$은 가역원이므로 (i)에 의해 $e$나 $1 - e$가 가역원이다. $e(1 - e) = 0$이고 $(1 - e)e = 0$이다. $e$가 가역원이면 앞의 식에 $e^{-1}$을 곱해 $1 - e = 0$을 얻고, $1 - e$가 가역원이면 뒤의 식에 그 역원을 곱해 $e = 0$을 얻는다.

**(1)의 (iii).** $(yx)(yx) = y(xy)x = yx$이므로 $yx$는 멱등원이다. (ii)에 의해 $yx = 0$이거나 $yx = 1$이다. $yx = 0$이면 $1 = (xy)(xy) = x(yx)y = 0$이 되어, 단위원을 갖는 환에서 $1 \ne 0$이라는 것에 어긋난다.

**(1)의 (iv).** 가역원이 아닌 원소 전체의 집합을 $J$라 하자. $0$은 가역원이 아니므로 $0 \in J$이고, 국소환의 정의에 의해 $J$의 두 원소의 합은 $J$에 속한다. $x \in J$, $a \in A$라 하자. $ax$가 가역원이면 $\bigl((ax)^{-1}a\bigr)x = 1$이므로 (iii)에 의해 $x$가 가역원이 되어 모순이다. $xa$가 가역원이면 $x\bigl(a(xa)^{-1}\bigr) = 1$이므로 (iii)에 의해 $x$가 가역원이 되어 모순이다. 따라서 $ax, xa \in J$이다. $a = -1$을 넣으면 $-x \in J$이다.

**(1)의 (v).** $x, y \in A$가 가역원이 아니고 $u = x + y$가 가역원이라 하자. $x' = u^{-1}x$, $y' = u^{-1}y$라 하면 $x' + y' = 1$이고, 증명의 첫 문단에 의해 $x'$과 $y'$은 가역원이 아니다. 가정에 의해 $x'^m = 0$인 $m \ge 1$이 있다. $z = 1 + x' + \cdots + x'^{m-1}$이라 하면 $(1 - x')z = 1 - x'^m = 1$이고 $z(1 - x') = 1$이다. 따라서 $y' = 1 - x'$은 가역원이 되어 모순이다.

**(2)의 (i).** $\operatorname{End}_R(M)$의 멱등원은 정확히 $\pi \circ \pi = \pi$인 $R$-준동형 $\pi : M \to M$이다. (1)의 (ii)에 의해 그것은 영 준동형과 $i_M$뿐이고, [[indecomposable-module|직기약가군과 직기약 표현]]의 (1)에 의해 $M$은 직기약가군이다.

**(2)의 (ii).** $M$이 유한 길이인 직기약가군이라 하자. [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 (1)의 (i)에 의해 $\operatorname{End}_R(M)$의 가역원은 정확히 $M$에서 $M$으로의 동형사상이고, 곱은 합성이다. [[fitting-lemma-for-modules|가군의 피팅 보조정리]]의 (3)에 의해 $\operatorname{End}_R(M)$의 원소는 가역원이거나 멱영이고 둘 다일 수는 없다. 따라서 가역원이 아닌 원소는 정확히 멱영인 원소이고, (1)의 (v)에 의해 $\operatorname{End}_R(M)$은 국소환이다. 거꾸로는 (i)이다.

**(3)의 (i).** (2)의 (ii)에 의해 $\operatorname{End}_R(M)$은 국소환이고 그 가역원은 동형사상이다. (1)의 (i)을 쓴다.

**(3)의 (ii).** $M \ne \{0\}$이므로 $k \ge 1$이다. 항등함수 $i_M$이 동형사상이므로 (i)에 의해 $\theta = \beta_j \circ \alpha_j$가 동형사상인 $j$가 있다. $\alpha_j(x) = 0$이면 $\theta(x) = 0$이므로 $x = 0$이고, $\alpha_j$는 단사이다. $\pi = \alpha_j \circ \theta^{-1} \circ \beta_j : N_j \to N_j$라 하면
$$
\begin{aligned}
\pi \circ \pi &= \alpha_j \circ \theta^{-1} \circ \theta \circ \theta^{-1} \circ \beta_j \\
&= \pi
\end{aligned}
$$
이다. $\operatorname{Ran} \pi \subseteq \operatorname{Ran} \alpha_j$이고, $\pi \circ \alpha_j = \alpha_j \circ \theta^{-1} \circ \theta = \alpha_j$에서 $\operatorname{Ran} \alpha_j \subseteq \operatorname{Ran} \pi$이다. [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (3)에 의해 $N_j$는 $\operatorname{Ran} \alpha_j$, $\operatorname{Ker} \pi$의 내부 직합이다. $N_j$가 직기약가군이면, $\operatorname{Ran} \alpha_j \cong M \ne \{0\}$이므로 $\operatorname{Ker} \pi = \{0\}$이고 $\operatorname{Ran} \alpha_j = N_j$이다. 따라서 $\alpha_j$는 전단사이다.

**(4).** $\mathbb{Z}$의 가역원은 $1$과 $-1$뿐이다([[field|가역원과 체]]의 (2)의 (i)). $3$과 $-2$는 가역원이 아니지만 $3 + (-2) = 1$은 가역원이므로 $\mathbb{Z}$는 국소환이 아니다. $e^2 = e$인 정수는 $e(e - 1) = 0$에서 $0$과 $1$뿐이다([[integral-domain|정역]]). [[fitting-lemma-for-modules|가군의 피팅 보조정리]]의 (5)에 의해 $\mathbb{Z}$-가군 $\mathbb{Z}$는 직기약가군이다. 왼쪽 가군의 자기준동형환의 (2)에 의해 $\operatorname{End}_{\mathbb{Z}}(\mathbb{Z}) \cong \mathbb{Z}^{\mathrm{op}}$이고 $\mathbb{Z}$가 가환환이므로 이것은 $\mathbb{Z}$이다. 환 동형사상은 가역원과 합을 보존하므로 $\operatorname{End}_{\mathbb{Z}}(\mathbb{Z})$는 국소환이 아니다.

**(5).** [[representations-as-modules-over-the-path-algebra|표현은 경로 대수의 가군이다]]의 (4)의 (iii)에 의해 $\operatorname{End}_Q(V)$는 환 $\operatorname{End}_{FQ}(\mathsf{M}(V))$와 동형이고, $\mathsf{M}(V)$는 영가군이 아니다. 따라서 한쪽이 국소환인 것은 다른 쪽이 국소환인 것과 같다. 직기약가군과 직기약 표현의 (2)의 (i)에 의해 $V$가 직기약 표현인 것은 $\mathsf{M}(V)$가 직기약가군인 것과 같다. $V$가 유한차원이면 표현은 경로 대수의 가군이다의 (6)의 (i)에 의해 $\mathsf{M}(V)$는 유한 길이이다. 이제 (2)를 $\mathsf{M}(V)$에 쓴다. 마지막 진술은 피팅 보조정리의 (4)의 (ii)이다.
:::

## 예시와 반례

:::example[위삼각행렬의 환]
대각성분이 모두 같은 $2 \times 2$ 위삼각행렬 $\begin{pmatrix} p & q \\ 0 & p \end{pmatrix}$ 전체의 환은 국소환입니다. $p \ne 0$이면 가역이고 $p = 0$이면 제곱이 $O$이므로 (1)의 (v)를 쓸 수 있습니다. 이것은 고리 퀴버의 표현 $F^2$에 $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$을 놓은 것의 자기준동형환입니다. 대각성분이 다를 수 있는 위삼각행렬 전체의 환에는 멱등원 $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$이 있으므로 국소환이 아닙니다.
:::

:::example[가환환이 아닌 국소환]
$F$의 원소 $p, q, r, s$로 적은 행렬
$$
\begin{pmatrix} p & q & r \\ 0 & p & s \\ 0 & 0 & p \end{pmatrix}
$$
전체는 환입니다. $p \ne 0$이면 가역이고 $p = 0$이면 세제곱이 $O$이므로 국소환입니다. $q = 1$이고 나머지가 $0$인 것과 $s = 1$이고 나머지가 $0$인 것은 곱하는 순서를 바꾸면 곱이 달라지므로 가환환이 아닙니다.
:::

:::example[정수의 몫환]
$p$가 소수이고 $m \ge 1$이면 $\mathbb{Z}/p^m\mathbb{Z}$는 국소환입니다. $p$로 나누어떨어지지 않는 수의 잉여류는 가역원이고, 나누어떨어지는 수의 잉여류는 $m$제곱이 $0$입니다. $\mathbb{Z}/6\mathbb{Z}$에서는 $3 + 4 = 1$이고 $3$과 $4$가 가역원이 아니므로 국소환이 아닙니다.
:::

:::counterexample[직기약이 아니면 합만 동형사상일 수 있다]
$F^2$에서 $e_1$만 남기고 $e_2$를 $0$으로 보내는 사상과, $e_2$만 남기고 $e_1$을 $0$으로 보내는 사상은 어느 것도 동형사상이 아니지만 합은 항등함수입니다. (3)의 (i)에서 직기약이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[나눗셈환은 국소환일까요?]
그렇습니다. 가역원이 아닌 원소가 $0$뿐이고 $0 + 0 = 0$이기 때문입니다. 단순가군의 자기준동형환은 슈어 보조정리에 의해 나눗셈환이므로, (2)의 (i)로도 단순가군이 직기약임을 알 수 있습니다.
:::

:::check[항등함수가 두 조각을 거친 것의 합이면 M 은 언제나 한 조각의 직합인자와 동형일까요?]
$M$이 직기약이고 유한 길이이면 그렇습니다. 그렇지 않으면 아닐 수 있습니다. $M = F^2$이고 $N_1 = N_2 = F$이며 $\alpha_j$가 $j$번째 성분, $\beta_j$가 $j$번째 자리로의 포함이면 합은 항등함수입니다. 그러나 $F^2$은 $F$의 직합인자와 동형이 아닙니다.
:::
