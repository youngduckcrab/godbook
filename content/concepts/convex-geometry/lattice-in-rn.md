---
title: ℝⁿ 의 격자와 여부피
title_en: Lattices in ℝⁿ and Covolume
aliases: [격자, 여부피, 격자의 기저, 기본 칸, 부분격자, lattice, covolume, fundamental domain, fundamental parallelepiped]
kind: definition
field: convex-geometry
msc: ["11H06", "52C07"]
level: undergrad
summary: "ℝⁿ 의 기저의 정수 계수 일차결합 전체를 격자라 하고, 그 기저를 열로 하는 행렬의 행렬식의 절댓값을 여부피라 한다. 여부피는 기저에 따르지 않는다. 격자의 부분군이 격자인 것은 지표가 유한할 때이고, 그때 여부피는 지표를 곱한 것이 된다. 유계집합에 드는 격자의 점은 유한 개이고, 기본 칸은 ℝⁿ 의 점을 격자만큼 옮긴 것 가운데 꼭 하나씩을 담으며 그 부피가 여부피이다."
proof: full
requires: [set, subset, function, image-and-preimage, injective-surjective-bijective, finite-set, subset-of-finite-set, image-of-finite-set, number-of-functions, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, archimedean-property, floor-function, real-function-space, finite-sum-of-vectors, vector-space, basis, linear-independence, linear-combination-and-span, dimension, independent-and-spanning-bounds, matrix, matrix-vector-product, matrix-product, matrix-of-a-linear-map, invertible-matrix, determinant, determinant-and-invertibility, determinant-of-product, bound-for-matrix-times-vector, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, invertible-matrix-over-a-domain, group, number-groups, subgroup, left-coset, lagrange-theorem, quotient-group, order-divides-group-order, modules-vector-spaces-and-abelian-groups, submodule, generated-submodule, independence-and-basis-of-modules, matrix-of-homomorphism-of-free-modules, rank-of-free-module-over-a-domain, euclidean-domain, submodules-of-free-module-over-euclidean-domain, presentations-of-abelian-groups, invertible-linear-maps, euclidean-metric-on-rn, compact-metric-closed-and-bounded, heine-borel-in-rn, closed-box-in-rn, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, volume-under-linear-map]
sources:
  - ref: stein-algebraic-number-theory
    loc: "2.5.1 소절, 격자의 정의 (p.37); 2.5.2 소절 What LLL really means, d(L) 의 정의 (p.38); 6.1절, Lemma 6.1.2 (p.70); 6.2절 Discriminants, Proposition 6.2.6 의 증명 (p.73); 6.3절 Norms of Ideals, Definition 6.3.1 과 그 뒤의 성질 (pp.74–75); 7.1절 The Class Group, Lemma 7.1.5 앞의 Vol(V/L) 의 설명과 Lemma 7.1.6 (p.80), Lemma 7.1.8 의 증명 (p.81)"
    checked: original
    note: "p.37 은 격자를 'a subgroup that is free of rank n such that ℝL = ℝⁿ' 으로 정한다. 이 항목은 ℝⁿ 의 기저의 정수 계수 일차결합 전체로 정하고, 두 정의가 같다는 것은 (1)의 (i), (ii)에서 나온다. 여부피는 출처의 d(L)(p.38, 행이 기저인 행렬의 행렬식의 절댓값)이고, 출처는 7.1절에서 이것을 V/L 의 부피 Vol(V/L) 로 부르며 콤팩트 다양체 V/L 의 부피와 같다고 적는다. 이 항목은 몫공간의 부피를 쓰지 않고 기본 칸의 부피로 (5)를 진술한다. (2)의 (i)의 등식은 Lemma 7.1.6 이다. 출처는 A(L₁) = L₂ 인 자기동형 A 가 부피를 |det A| 배로 바꾸고 [L₁ : L₂] = |det(A)| 가 정의라는 것으로 증명하며, 그 지표는 Definition 6.3.1 의 lattice index 이다. M ⊂ L 이면 그것이 #(L/M) 과 같다는 것은 p.75 에 증명 없이 성질로 적혀 있다. 이 항목의 지표는 잉여류의 개수이고, 그것이 행렬식의 절댓값과 같다는 것은 정수 행렬의 여핵의 원소의 개수로 증명한다. Proposition 6.2.6 의 증명은 정수환의 부분환에 대해 CA = B 인 정수 행렬 C 의 행렬식의 절댓값이 지표라는 것을 쓰는데, (2)의 (i)과 같은 생각이다. (3)은 Lemma 6.1.2 의 조건을 격자에서 확인한 것이다. 지표가 유한한 부분군이 격자라는 (2)의 (i)의 한 방향은 Lemma 7.1.8 의 증명(p.81)이 분수 아이디얼에 대해 mO_K ⊂ I ⊂ (1/m)O_K 를 써서 하는 논법과 같은 꼴이다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, alg-NT/classgrp.tex:142–159 의 mesh 의 정의와 그 각주; 같은 파일 385–409, 격자가 되는 정수환과 아이디얼의 두 Lemma"
    checked: original
    note: "Napkin 은 여부피를 mesh 라 부르고 'the hypervolume of the ``fundamental parallelepiped''' 로 정한다. 각주는 대부분의 저자가 이것을 volume 이라 부른다고 적는다. 둘째 Lemma 의 증명 개요는 아이디얼의 격자가 원래 격자의 점의 1/d 만 가져서 넓이가 Norm(𝔞) 배가 된다고 설명하고 자세한 것은 생략한다고 적는다. 그 설명을 정확히 적은 것이 (2)의 (i)이다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "16장 Computing the Ideal-Class Group in Quadratic Fields, vector lattice 와 co-volume 의 정의, Fact 1, Fact 2 (p.96)"
    checked: original
    note: "출처의 'vector lattice' 가 이 항목의 격자이고, 'co-volume' 은 기본 칸의 부피로 정한다. 그것이 기저를 행으로 하는 행렬의 행렬식의 절댓값과 같다는 Fact 1 은 다른 책을 가리키고, 부분격자의 지표가 유한하며 여부피가 지표만큼 곱해진다는 Fact 2 는 다른 책의 연습문제를 가리킨다. 이 항목은 행렬식의 절댓값을 정의로 삼고 기본 칸의 부피와 같다는 것을 (5)의 (ii)로 증명한다. Fact 2 는 (2)의 (i)의 한쪽이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간]]의 것이고 거리와 노름은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 것이다. 기저와 좌표는 [[basis|기저]], 유계는 [[compact-metric-closed-and-bounded|거리공간의 유계]], 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. $\det$는 [[determinant|행렬식]], 행렬 $M$이 정하는 선형사상 $T_M$은 [[matrix-vector-product|행렬과 벡터의 곱]], 선형사상 $T$의 행렬 $[T]$는 [[matrix-of-a-linear-map|선형사상의 행렬]], 가역인 선형사상은 [[invertible-linear-maps|가역 선형사상]]의 것이다. 부분군은 [[subgroup|부분군]], 지표 $[G : H]$는 [[lagrange-theorem|라그랑주 정리]], $GL_n(\mathbb{Z})$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 것이다. $\mathbb{Z}^n$은 값이 모두 정수인 $\mathbb{R}^n$의 점 전체의 집합으로도 본다. 아벨군은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 보고, $\mathbb{Z}$-가군의 [[independence-and-basis-of-modules|기저]]를 이 항목에서는 **$\mathbb{Z}$-기저**라 불러 벡터공간의 기저와 구별한다.

**격자.** $\mathfrak{L} \subseteq \mathbb{R}^n$이 $\mathbb{R}^n$의 **격자**(lattice)인 것은 정확히 벡터공간 $\mathbb{R}^n$의 기저 $b_1, \dots, b_n$이 있어
$$
\begin{aligned}
\mathfrak{L} = \{&m_1 b_1 + \cdots + m_n b_n : \\
&m_1, \dots, m_n \in \mathbb{Z}\}
\end{aligned}
$$
일 때이다. 이때 $b_1, \dots, b_n$이 $\mathfrak{L}$을 **정한다**고 한다.

**여부피.** $\mathfrak{L}$이 격자이고 $b_1, \dots, b_n$이 $\mathfrak{L}$의 $\mathbb{Z}$-기저이며 $B$가 $k$번째 열이 $b_k$인 $n \times n$ 행렬일 때
$$
\operatorname{covol}(\mathfrak{L}) = |\det B|
$$
로 두고 $\mathfrak{L}$의 **여부피**(covolume)라 한다. 아래 (1)에 의해 $\mathfrak{L}$의 $\mathbb{Z}$-기저는 있고 길이가 $n$이며, 이 값은 $\mathbb{Z}$-기저를 고르는 방법에 따르지 않는다.

**기본 칸.** $b_1, \dots, b_n$이 격자 $\mathfrak{L}$의 $\mathbb{Z}$-기저일 때, 모든 $j$에서 $0 \le t_j < 1$인 실수 $t_1, \dots, t_n$에 대하여 $t_1 b_1 + \cdots + t_n b_n$의 꼴인 점 전체의 집합을 이 $\mathbb{Z}$-기저의 **기본 칸**(fundamental cell)이라 한다.

다음이 성립한다. 아래에서 $\mathfrak{L}$은 $\mathbb{R}^n$의 격자이다.

1. ($\mathbb{Z}$-기저와 여부피)
   - (i) 기저 $b_1, \dots, b_n$이 $\mathfrak{L}$을 정하면, $\mathfrak{L}$은 덧셈군 $\mathbb{R}^n$의 부분군이고 $b_1, \dots, b_n$은 $\mathfrak{L}$의 $\mathbb{Z}$-기저이다. $k$번째 열이 $b_k$인 행렬을 $B$라 하면 $\mathfrak{L} = T_B(\mathbb{Z}^n)$이다.
   - (ii) $\mathfrak{L}$의 모든 $\mathbb{Z}$-기저는 길이가 $n$이고, $\mathbb{R}^n$의 기저이며, $\mathfrak{L}$을 정한다. $B$와 $C$의 열이 각각 $\mathfrak{L}$의 $\mathbb{Z}$-기저이면 $C = BQ$인 $Q \in GL_n(\mathbb{Z})$가 있고 $|\det C| = |\det B| > 0$이다.
   - (iii) $M$이 $\det M \ne 0$인 $n \times n$ 행렬이면 $T_M(\mathbb{Z}^n)$은 격자이고 $M$의 열은 그 $\mathbb{Z}$-기저이며 여부피는 $|\det M|$이다. 특히 $\mathbb{Z}^n$은 여부피가 $1$인 격자이다.
2. (부분군) $H$가 $\mathfrak{L}$의 부분군이라 하자.
   - (i) $H$가 $\mathbb{R}^n$의 격자인 것은 정확히 $\mathfrak{L}$에서 $H$의 지표가 유한할 때이다. 그때
     $$
     \begin{aligned}
     &\operatorname{covol}(H) \\
     &\quad = [\mathfrak{L} : H]\, \operatorname{covol}(\mathfrak{L})
     \end{aligned}
     $$
     이다.
   - (ii) $H$가 격자이고 $\operatorname{covol}(H) = \operatorname{covol}(\mathfrak{L})$이면 $H = \mathfrak{L}$이다.
3. (유계집합) $D \subseteq \mathbb{R}^n$이 유계이면 $\mathfrak{L} \cap D$는 유한집합이다.
4. (선형사상으로 옮기기) $T : \mathbb{R}^n \to \mathbb{R}^n$이 가역인 선형사상이면 $T(\mathfrak{L})$은 격자이고 $\operatorname{covol}(T(\mathfrak{L})) = |\det [T]|\, \operatorname{covol}(\mathfrak{L})$이다. $b_1, \dots, b_n$이 $\mathfrak{L}$의 $\mathbb{Z}$-기저이면 $Tb_1, \dots, Tb_n$은 $T(\mathfrak{L})$의 $\mathbb{Z}$-기저이다.
5. (기본 칸) $F$가 $\mathfrak{L}$의 어떤 $\mathbb{Z}$-기저의 기본 칸이라 하자.
   - (i) 모든 $x \in \mathbb{R}^n$에 대하여 $x - a \in F$인 $a \in \mathfrak{L}$이 정확히 하나 있다.
   - (ii) $F$는 유계이고 조르당 가측이며 $\operatorname{vol}(F) = \operatorname{covol}(\mathfrak{L})$이다.
:::

:::english
$n$ is a natural number, and $\mathbb{R}^n$, its metric, bases, boundedness, Jordan measurability, $\operatorname{vol}$, $\det$, the linear map $T_M$ of a matrix $M$, the matrix $[T]$ of a linear map, invertible linear maps, subgroups, the index $[G : H]$ and $GL_n(\mathbb{Z})$ are as in the corresponding entries. $\mathbb{Z}^n$ is also regarded as the set of points of $\mathbb{R}^n$ all of whose values are integers. Abelian groups are regarded as $\mathbb{Z}$-modules, and a basis of a $\mathbb{Z}$-module is called a **$\mathbb{Z}$-basis** here to distinguish it from a basis of a vector space.

**Lattice.** $\mathfrak{L} \subseteq \mathbb{R}^n$ is a **lattice** in $\mathbb{R}^n$ if and only if there is a basis $b_1, \dots, b_n$ of the vector space $\mathbb{R}^n$ with
$$
\begin{aligned}
\mathfrak{L} = \{&m_1 b_1 + \cdots + m_n b_n : \\
&m_1, \dots, m_n \in \mathbb{Z}\}.
\end{aligned}
$$
We then say that $b_1, \dots, b_n$ **determines** $\mathfrak{L}$.

**Covolume.** If $\mathfrak{L}$ is a lattice, $b_1, \dots, b_n$ is a $\mathbb{Z}$-basis of $\mathfrak{L}$ and $B$ is the $n \times n$ matrix with $k$-th column $b_k$, the **covolume** of $\mathfrak{L}$ is
$$
\operatorname{covol}(\mathfrak{L}) = |\det B|.
$$
By (1) below, $\mathbb{Z}$-bases of $\mathfrak{L}$ exist and have length $n$, and this value does not depend on the choice of the $\mathbb{Z}$-basis.

**Fundamental cell.** If $b_1, \dots, b_n$ is a $\mathbb{Z}$-basis of a lattice $\mathfrak{L}$, the set of all points of the form $t_1 b_1 + \cdots + t_n b_n$ with real numbers $t_1, \dots, t_n$ satisfying $0 \le t_j < 1$ for every $j$ is the **fundamental cell** of this $\mathbb{Z}$-basis.

The following hold, where $\mathfrak{L}$ is a lattice in $\mathbb{R}^n$.

1. ($\mathbb{Z}$-bases and covolume)
   - (i) If a basis $b_1, \dots, b_n$ determines $\mathfrak{L}$, then $\mathfrak{L}$ is a subgroup of the additive group $\mathbb{R}^n$ and $b_1, \dots, b_n$ is a $\mathbb{Z}$-basis of $\mathfrak{L}$. If $B$ is the matrix with $k$-th column $b_k$, then $\mathfrak{L} = T_B(\mathbb{Z}^n)$.
   - (ii) Every $\mathbb{Z}$-basis of $\mathfrak{L}$ has length $n$, is a basis of $\mathbb{R}^n$ and determines $\mathfrak{L}$. If the columns of $B$ and of $C$ are $\mathbb{Z}$-bases of $\mathfrak{L}$, then $C = BQ$ for some $Q \in GL_n(\mathbb{Z})$, and $|\det C| = |\det B| > 0$.
   - (iii) If $M$ is an $n \times n$ matrix with $\det M \ne 0$, then $T_M(\mathbb{Z}^n)$ is a lattice, the columns of $M$ form a $\mathbb{Z}$-basis of it, and its covolume is $|\det M|$. In particular $\mathbb{Z}^n$ is a lattice of covolume $1$.
2. (Subgroups) Let $H$ be a subgroup of $\mathfrak{L}$.
   - (i) $H$ is a lattice in $\mathbb{R}^n$ if and only if $H$ has finite index in $\mathfrak{L}$. In that case
     $$
     \begin{aligned}
     &\operatorname{covol}(H) \\
     &\quad = [\mathfrak{L} : H]\, \operatorname{covol}(\mathfrak{L}).
     \end{aligned}
     $$
   - (ii) If $H$ is a lattice and $\operatorname{covol}(H) = \operatorname{covol}(\mathfrak{L})$, then $H = \mathfrak{L}$.
3. (Bounded sets) If $D \subseteq \mathbb{R}^n$ is bounded, then $\mathfrak{L} \cap D$ is a finite set.
4. (Images under linear maps) If $T : \mathbb{R}^n \to \mathbb{R}^n$ is an invertible linear map, then $T(\mathfrak{L})$ is a lattice and $\operatorname{covol}(T(\mathfrak{L})) = |\det [T]|\, \operatorname{covol}(\mathfrak{L})$. If $b_1, \dots, b_n$ is a $\mathbb{Z}$-basis of $\mathfrak{L}$, then $Tb_1, \dots, Tb_n$ is a $\mathbb{Z}$-basis of $T(\mathfrak{L})$.
5. (Fundamental cells) Let $F$ be the fundamental cell of some $\mathbb{Z}$-basis of $\mathfrak{L}$.
   - (i) For every $x \in \mathbb{R}^n$ there is exactly one $a \in \mathfrak{L}$ with $x - a \in F$.
   - (ii) $F$ is bounded and Jordan measurable, and $\operatorname{vol}(F) = \operatorname{covol}(\mathfrak{L})$.
:::

## 직관

모눈종이의 교점들을 떠올려 봅시다. 그것이 $\mathbb{Z}^2$입니다. 모눈종이를 선형사상으로 비틀고 늘여도 교점들은 여전히 규칙적으로 놓이고, 그렇게 얻는 점들의 집합이 격자입니다.

격자 하나를 만드는 기저는 여럿입니다. 같은 교점들을 정사각형 칸으로도, 비스듬한 평행사변형 칸으로도 나눌 수 있기 때문입니다. 그런데 칸 하나의 넓이는 어떻게 나누어도 같습니다. 두 $\mathbb{Z}$-기저 사이를 오가는 행렬과 그 역행렬이 모두 정수 성분이어서 행렬식이 $1$이나 $-1$이기 때문입니다. 이 넓이가 여부피입니다. 여부피가 크다는 것은 점이 드문드문 놓였다는 뜻입니다. 그래서 (2)처럼 점을 솎아 내어 지표가 $k$인 부분군만 남기면 여부피가 $k$배가 됩니다.

기본 칸은 한쪽 가장자리만 품게 정했습니다. 그래야 칸을 격자의 점만큼 옮긴 것들이 $\mathbb{R}^n$을 겹치지도 빈틈도 없이 채웁니다. (5)의 (i)이 그 말입니다.

## 증명

:::idea
좌표로 옮기면 격자는 모두 $\mathbb{Z}^n$입니다. (1)은 $\mathbb{Z}$-가군의 기저 바꿈 행렬이 $GL_n(\mathbb{Z})$에 든다는 것이고, (2)는 몫군 $\mathfrak{L}/H$를 정수 행렬의 여핵으로 읽어 원소의 개수를 행렬식의 절댓값으로 세는 것입니다. (3)은 $B^{-1}$이 유계집합을 유계집합으로 보낸다는 것, (5)는 좌표마다 바닥을 빼는 것입니다.
:::

:::hint
(2)의 (i)에서 지표가 유한한 $H$가 격자임을 보일 때는, 지표가 $N$이면 모든 $a \in \mathfrak{L}$에서 $Na \in H$라는 것을 씁니다. 그러면 $H$ 안에 $\mathbb{R}^n$을 생성하는 벡터가 충분히 있습니다.
:::

:::proof
"자유 계수 ($n$)"은 [[rank-of-free-module-over-a-domain]], "환 행렬식 ($n$)"은 [[determinant-over-a-commutative-ring]], "가역 ($n$)"은 [[invertible-matrix]], "가역 판정 ($n$)"은 [[determinant-and-invertibility]], "곱 행렬식 ($n$)"은 [[determinant-of-product]], "조르당 ($n$)"은 [[jordan-measurable-set]], "연산 ($n$)"은 [[jordan-measurable-set-operations]]의 번호이다. 정수 행렬 $Q$의 행렬식은 $\mathbb{Z}$에서 계산하든 $\mathbb{R}$에서 계산하든 같다. 이것은 환 행렬식 (4)를 포함 함수 $\mathbb{Z} \to \mathbb{R}$에 쓴 것이고, 실행렬의 행렬식은 환 행렬식 (5)에 의해 [[determinant]]의 것이다.

**1의 증명.** (i) $\mathfrak{L}$은 $0_{\mathbb{R}^n}$을 원소로 갖고 합과 덧셈의 역원에 닫혀 있으므로 $\mathbb{R}^n$의 부분군이다. $\mathbb{Z}$-가군 $\mathfrak{L}$의 스칼라배는 정수배이고 $\mathbb{R}^n$의 스칼라배와 같으므로, 정의에 의해 $b_1, \dots, b_n$은 $\mathfrak{L}$을 생성한다. 정수 $m_1, \dots, m_n$에 대하여 $m_1 b_1 + \cdots + m_n b_n = 0$이면 [[basis|기저]]의 유일성에 의해 모든 $m_k = 0$이므로 $\mathbb{Z}$ 위에서 일차독립이다. 곱 $Bm$의 정의가 $m_1 b_1 + \cdots + m_n b_n$이므로 $\mathfrak{L} = T_B(\mathbb{Z}^n)$이다.

(ii) $\mathfrak{L}$을 정하는 기저 $b_1, \dots, b_n$을 잡고 그것을 열로 하는 행렬을 $B$라 하자. $c_1, \dots, c_l$이 $\mathfrak{L}$의 $\mathbb{Z}$-기저이면 자유 계수 (3)에 의해 $l = n$이다. $c_1, \dots, c_n$을 열로 하는 행렬을 $C$라 하자. [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 (6)에 의해, 모든 $k$에서 $c_k = \sum_{j=1}^{n} q_{j,k} b_j$인 $Q \in GL_n(\mathbb{Z})$가 있다. 오른쪽은 $B$와 $Q$의 $k$번째 열의 곱이므로 $C = BQ$이다. 정역 위의 가역행렬의 (8)에 의해 $\det Q$는 $1$이거나 $-1$이고, 곱 행렬식 (1)에 의해 $|\det C| = |\det B|$이다. $B$의 열은 $\mathbb{R}^n$의 기저이므로 가역 (3)과 가역 판정 (1)에 의해 $\det B \ne 0$이다. 따라서 $\det C \ne 0$이고, 같은 두 번호에 의해 $c_1, \dots, c_n$은 $\mathbb{R}^n$의 기저이다. 이 열이 $\mathfrak{L}$을 $\mathbb{Z}$ 위에서 생성하므로 $\mathfrak{L}$을 정한다. 이제 $B$도 아무 $\mathbb{Z}$-기저를 열로 하는 행렬이라 하자. 방금 보인 것에 의해 $B$의 열도 $\mathfrak{L}$을 정하는 기저이므로, 위의 논법이 이 $B$에 그대로 통한다.

(iii) 가역 판정 (1)과 가역 (3)에 의해 $M$의 열은 $\mathbb{R}^n$의 기저이고, 그 정수 계수 일차결합 전체가 $T_M(\mathbb{Z}^n)$이다. 나머지는 (i)과 여부피의 정의이다. $M = I_n$이면 $T_M$은 항등함수이고 $\det I_n = 1$이다.

**2의 증명.** (i) $b_1, \dots, b_n$을 $\mathfrak{L}$의 $\mathbb{Z}$-기저, $B$를 그것을 열로 하는 행렬이라 하자.

먼저 $H$가 격자라 하자. (1)에 의해 $H$의 $\mathbb{Z}$-기저 $c_1, \dots, c_n$이 있고, 이것을 열로 하는 행렬 $C$는 $|\det C| = \operatorname{covol}(H) > 0$이다. $c_k \in \mathfrak{L}$이므로 $c_k = \sum_{j=1}^{n} a_{j,k} b_j$인 정수 $a_{j,k}$가 정해지고, $(j, k)$ 성분이 $a_{j,k}$인 $A \in M_{n \times n}(\mathbb{Z})$에 대하여 $C = BA$이다. 곱 행렬식 (1)에 의해 $|\det C| = |\det B|\,|\det A|$이고 따라서 $\det A \ne 0$이다.

몫군 $\mathfrak{L}/H$에서 $y_j = b_j + H$로 두자. $b_1, \dots, b_n$이 $\mathfrak{L}$을 생성하므로 $y_1, \dots, y_n$은 $\mathfrak{L}/H$를 생성한다. $m \in \mathbb{Z}^n$에 대하여 $\sum_{j=1}^{n} m_j y_j$가 항등원인 것은 정확히 $\sum_{j=1}^{n} m_j b_j \in H$일 때, 곧 어떤 $r \in \mathbb{Z}^n$에 대하여
$$
\begin{aligned}
\sum_{j=1}^{n} m_j b_j &= \sum_{k=1}^{n} r_k c_k \\
&= \sum_{j=1}^{n} (Ar)_j\, b_j
\end{aligned}
$$
일 때이다. $b_1, \dots, b_n$의 계수는 하나뿐이므로 이것은 $m = Ar$인 $r \in \mathbb{Z}^n$이 있다는 말이고, 곧 $m$이 $A$의 열들의 정수 계수 일차결합이라는 말이다. [[presentations-of-abelian-groups|아벨군의 제시]]의 (4)와 (3)에 의해 $\mathfrak{L}/H$는 유한군이고 원소의 개수는 $|\det A|$이다. 그러므로 $H$의 지표는 유한하고 $[\mathfrak{L} : H] = |\det A|$이며 $\operatorname{covol}(H) = [\mathfrak{L} : H]\operatorname{covol}(\mathfrak{L})$이다.

거꾸로 $H$의 지표가 유한하다고 하고 $N = [\mathfrak{L} : H]$라 하자. [[quotient-group|몫군]]의 (5)에 의해 $\mathfrak{L}/H$는 원소가 $N$개인 군이므로, [[order-divides-group-order|원소의 위수와 군의 위수]]에 의해 모든 $j$에서 $N \cdot (b_j + H)$는 항등원 $H$이다. 곧 $N b_j \in H$이다. $H$는 $\mathbb{Z}$-가군 $\mathfrak{L}$의 부분가군이고([[submodule|부분가군]]의 (8)) $\mathbb{Z}$는 유클리드 정역이므로([[euclidean-domain|유클리드 정역]]의 (2)), [[submodules-of-free-module-over-euclidean-domain|유클리드 정역 위 자유 가군의 부분가군]]의 (1)에 의해 $H$에는 길이 $l \le n$인 $\mathbb{Z}$-기저 $h_1, \dots, h_l$이 있다. $N b_j$는 $h_1, \dots, h_l$의 정수 계수 일차결합이고 $N \ne 0$이므로 $b_j$는 $h_1, \dots, h_l$의 실수 계수 일차결합이다. 따라서 $h_1, \dots, h_l$은 $\mathbb{R}^n$을 생성하고, [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (2)에 의해 $l \ge n$이다. 그러므로 $l = n$이고 같은 항목의 (4)에 의해 $h_1, \dots, h_n$은 $\mathbb{R}^n$의 기저이다. $H$는 이 기저가 정하는 격자이다.

(ii) (i)과 $\operatorname{covol}(\mathfrak{L}) > 0$에 의해 $[\mathfrak{L} : H] = 1$이다. 잉여류가 하나뿐이고 $H$가 그 하나이므로 $H = \mathfrak{L}$이다.

**3의 증명.** $B$를 (1)의 (i)의 행렬이라 하자. $\det B \ne 0$이므로 $B$는 가역이다. [[heine-borel-in-rn|하이네–보렐 정리]]의 (2)에 의해 $D$의 모든 점 $x$와 모든 $k$에서 $|x_k| \le r$인 실수 $r > 0$이 있고, 유클리드 거리의 (3)의 (iii)에 의해 $\lVert x \rVert \le nr$이다. $x \in \mathfrak{L} \cap D$이면 $x = Bm$인 $m \in \mathbb{Z}^n$이 있고 $m = B^{-1}x$이다. 유클리드 거리의 (3)의 (i)과 [[bound-for-matrix-times-vector|행렬과 벡터의 곱의 어림]]의 (2)에 의해 모든 $j$에서
$$
|m_j| \le \lVert B^{-1} x \rVert \le \lVert B^{-1} \rVert_F\, nr
$$
이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 오른쪽보다 큰 자연수 $K$를 잡자. $m$은 $\{1, \dots, n\}$에서 유한집합 $\{-K, \dots, K\}$로의 함수이므로, 이런 $m$ 전체의 집합 $E$는 [[number-of-functions|함수의 개수]]의 (3)에 의해 유한집합이다. $\mathfrak{L} \cap D \subseteq T_B(E)$이고 유한집합의 상과 부분집합은 유한집합이다([[image-of-finite-set|유한집합의 상]]의 (1), [[subset-of-finite-set|유한집합의 부분집합]]의 (1)).

**4의 증명.** $B$의 열이 $\mathfrak{L}$의 $\mathbb{Z}$-기저 $b_1, \dots, b_n$이라 하자. [[matrix-product|행렬의 곱]]의 (1)에 의해 $T(\mathfrak{L}) = T(T_B(\mathbb{Z}^n)) = T_{[T]B}(\mathbb{Z}^n)$이고, $[T]B$의 $k$번째 열은 $Tb_k$이다. $T$가 가역이므로 가역 선형사상의 (1)과 가역 판정 (1)에 의해 $\det [T] \ne 0$이고, $\det([T]B) = \det [T] \det B \ne 0$이다. (1)의 (iii)을 $M = [T]B$에 쓰면 된다.

**5의 증명.** $F$를 정하는 $\mathbb{Z}$-기저를 $b_1, \dots, b_n$, 그것을 열로 하는 행렬을 $B$라 하자. (1)의 (ii)에 의해 이 열은 $\mathbb{R}^n$의 기저이다.

(i) $x$의 좌표를 $t_1, \dots, t_n$이라 하자. 정수 $m_1, \dots, m_n$에 대하여 $a = m_1 b_1 + \cdots + m_n b_n$이면 $x - a$의 좌표는 $t_j - m_j$이고, 좌표는 하나로 정해지므로 $x - a \in F$인 것은 정확히 모든 $j$에서 $0 \le t_j - m_j < 1$, 곧 $m_j \le t_j < m_j + 1$일 때이다. [[floor-function|바닥 함수]]의 (1)에 의해 이것은 $m_j = \lfloor t_j \rfloor$와 같은 말이다. 그러므로 그런 $a$는 $\lfloor t_1 \rfloor b_1 + \cdots + \lfloor t_n \rfloor b_n$ 하나뿐이다.

(ii) $W$를 $(0, \dots, 0)$과 $(1, \dots, 1)$이 정하는 닫힌 상자라 하고, $j \in \{1, \dots, n\}$마다 $E_j = \{x \in W : x_j = 1\}$로 두자. $W$의 부피는 $1$이다. $E_j$는 $j$번째 변의 길이가 $0$인 퇴화 닫힌 상자이므로 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iv)에 의해 부피가 $0$이고, 같은 항목의 (2)의 (ii)에 의해 $E_1 \cup \cdots \cup E_n$도 부피가 $0$이다. 모든 $j$에서 $0 \le t_j < 1$인 $t \in \mathbb{R}^n$ 전체의 집합 $Q_0$은 $W$에서 이 합집합을 뺀 것이므로, 조르당 (4)와 연산 (6)에 의해 조르당 가측이고 부피가 $1$이다. $F = T_B(Q_0)$이고 $[T_B] = B$이므로 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)에 의해 $F$는 조르당 가측이고 $\operatorname{vol}(F) = |\det B| = \operatorname{covol}(\mathfrak{L})$이다. 조르당 (1)의 (ii)에 의해 $F$는 유계이다.
:::

## 예시와 반례

:::example[여부피가 $5$인 평면의 격자]
$b_1 = (2, 1)$, $b_2 = (1, 3)$이 정하는 $\mathbb{R}^2$의 격자 $\mathfrak{L}$을 봅시다. 여부피는 $|2 \cdot 3 - 1 \cdot 1| = 5$입니다. $c_1 = b_1 + b_2 = (3, 4)$와 $c_2 = b_2 = (1, 3)$도 $\mathfrak{L}$의 $\mathbb{Z}$-기저이고, $|3 \cdot 3 - 1 \cdot 4| = 5$로 같은 값이 나옵니다. $\mathfrak{L}$은 $\mathbb{Z}^2$의 부분군이므로 (2)의 (i)에 의해 $[\mathbb{Z}^2 : \mathfrak{L}] = 5$입니다. 두 기저의 기본 칸은 모양이 다른 평행사변형이지만 넓이는 모두 $5$입니다.
:::

:::example[합이 짝수인 정수의 쌍]
$x_1 + x_2$가 짝수인 $x \in \mathbb{Z}^2$ 전체의 집합 $H$는 $\mathbb{Z}^2$의 부분군입니다. $\mathbb{Z}^2$의 점은 $H$에 들거나, $(1, 0)$을 빼면 $H$에 듭니다. 그래서 잉여류는 둘이고, (2)의 (i)에 의해 $H$는 여부피가 $2$인 격자입니다. $\mathbb{Z}$-기저를 찾지 않고도 여부피를 알았습니다. 실제로 $(1, 1)$, $(1, -1)$이 $\mathbb{Z}$-기저이고 $|1 \cdot (-1) - 1 \cdot 1| = 2$입니다.
:::

:::counterexample[격자 안에 든 $\mathbb{R}^2$의 기저 $2e_1$, $e_2$]
$2e_1$, $e_2$는 $\mathbb{R}^2$의 기저이고 둘 다 $\mathbb{Z}^2$의 점이지만 $\mathbb{Z}^2$의 $\mathbb{Z}$-기저는 아닙니다. $e_1$을 정수 계수로 나타낼 수 없기 때문입니다. 이 기저가 정하는 격자는 첫째 좌표가 짝수인 점만 모은 것이고 여부피는 $2$입니다. 격자 안에서 고른 $\mathbb{R}^n$의 기저는 (2)의 (i)에 의해 지표가 유한한 부분군을 정할 뿐입니다.
:::

:::counterexample[직선 하나에 놓인 $\mathbb{Z}e_1$]
$\{me_1 : m \in \mathbb{Z}\}$는 $\mathbb{R}^2$의 부분군이고 유계집합과 유한 개의 점에서만 만나지만 $\mathbb{R}^2$의 격자가 아닙니다. 이 집합의 점은 모두 둘째 좌표가 $0$이라서 $\mathbb{R}^2$의 기저를 담지 못합니다.
:::

## 확인 질문

:::check[$n = 1$이면 격자는 어떤 집합이고 여부피는 무엇인가?]
$\mathbb{R}^1$의 기저는 $0$이 아닌 실수 $c$에 대한 $ce_1$ 하나로 된 열입니다. 그래서 격자는 $\{mce_1 : m \in \mathbb{Z}\}$ 꼴이고 여부피는 $|c|$입니다. $c$ 대신 $-c$를 써도 같은 격자이고, 여부피도 같습니다.
:::

:::check[기본 칸에 드는 격자의 점은 몇 개인가?]
하나, 곧 $0$뿐입니다. $a \in \mathfrak{L} \cap F$라 합시다. $a - 0 = a$와 $a - a = 0$이 모두 $F$의 원소이므로, (5)의 (i)을 $x = a$에 쓰면 $0 = a$입니다. 가장자리를 모두 넣은 닫힌 평행체라면 꼭짓점 $2^n$개가 모두 격자의 점입니다.
:::
