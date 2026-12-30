---
title: 다양체의 접공간
title_en: The Tangent Space of a Variety
aliases: [자리스키 접공간, 대수적 집합의 접공간, 정칙사상의 미분, 여접공간, Zariski tangent space, cotangent space, differential of a regular map]
kind: definition
field: algebraic-geometry
msc: ["14A10", "14B05"]
level: undergrad
summary: 대수적 집합의 한 점에서 소멸 아이디얼의 모든 다항식의 일차 부분을 0 으로 만드는 벡터 전체를 접공간이라 한다. 이것은 그 점의 국소환의 극대 아이디얼을 그 제곱으로 나눈 공간의 쌍대공간과 같으므로 준사영 다양체의 점에서도 정해지고, 점의 열린 근방만으로 정해진다. 정칙사상은 접공간 사이의 선형사상을 정하고, 곱의 접공간은 접공간의 곱이다.
requires: [field, algebraically-closed-field, polynomial-ring-in-several-variables, substitution-in-several-variables, formal-partial-derivatives, algebraic-set, vanishing-ideal, coordinate-ring-of-an-algebraic-set, product-of-algebraic-sets, polynomial-map-between-algebraic-sets, ideal, product-of-ideals, quotient-module, local-ring, maximal-condition-on-submodules, minimal-generators-over-a-local-ring, ring-of-fractions, ideals-of-a-ring-of-fractions, vector-space-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, dual-space, matrix-over-a-ring, matrices-and-linear-maps-over-a-field, rank-nullity-over-a-field, projective-space-over-a-field, regular-functions-on-quasi-projective-varieties, regular-map, agreement-of-regular-maps, segre-embedding-and-products, jacobian-and-algebraic-independence]
sources:
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.2절, Definition 1.20 (p.7)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 출처는 접공간을 따로 정하지 않고, 좌표조각에서 방정식의 야코비 행렬의 계수로 매끄러운 점을 정한다. (1)은 그 행렬의 계수와 접공간의 차원을 잇는다."
  - ref: stacks-project-algebra
    loc: "절 Dimension, Definition 00KU 바로 앞의 문단, algebra.tex:14606–14619"
    checked: original
    note: "극대 조건을 갖는 국소환에서 극대 아이디얼의 생성원의 최소 개수가 𝔪/𝔪² 의 차원과 같다는 것을 나카야마 보조정리로 얻는 문단이다. (3)의 (i)이 이것을 준사영 다양체의 점의 국소환에 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n \ge 0$이며 $P = k[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 소멸 아이디얼 $\operatorname{Van}$은 [[vanishing-ideal|점집합의 소멸 아이디얼]], 좌표환 $k[V]$와 $\mathfrak{m}_p$는 [[coordinate-ring-of-an-algebraic-set|좌표환]], 편도함수 $\partial_j$는 [[formal-partial-derivatives|형식적 편도함수]]의 것이다. 준사영 다양체와 국소환 $\mathcal{O}_{X,p}$, 그 극대 아이디얼 $\mathfrak{m}_{X,p}$, 싹은 [[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]], 정칙사상은 [[regular-map|정칙사상]], 곱은 [[segre-embedding-and-products|세그레 매장과 곱]]의 것이다. 쌍대공간 $W^\vee$는 [[dual-space|쌍대공간]], 아이디얼의 곱 $\mathfrak{m}^2 = \mathfrak{m}\mathfrak{m}$은 [[product-of-ideals|아이디얼의 곱]]의 것이다.

$f \in P$, $p \in k^n$, $v \in k^n$에 대하여
$$
d_pf(v) = \sum_{j=1}^{n} v_j\,\partial_jf(p)
$$
로 쓴다. $n = 0$이면 $d_pf(v) = 0$이다. $d_pf : k^n \to k$는 선형사상이다.

**대수적 집합의 접공간.** $V \subseteq k^n$이 [[algebraic-set|대수적 집합]]이고 $p \in V$일 때
$$
\begin{aligned}
&T_pV = \{v \in k^n : \\
&\quad \text{모든 } f \in \operatorname{Van}(V) \text{에서} \\
&\quad d_pf(v) = 0\}
\end{aligned}
$$
을 $p$에서 $V$의 **접공간**(tangent space)이라 한다. 이것은 $k^n$의 부분공간이다.

**준사영 다양체의 접공간.** $X$가 준사영 다양체이고 $p \in X$라 하자. $\mathfrak{m}_{X,p}$와 $\mathfrak{m}_{X,p}^2$은 $k$-대수 $\mathcal{O}_{X,p}$의 부분공간이다. [[quotient-module|몫공간]] $\mathfrak{m}_{X,p}/\mathfrak{m}_{X,p}^2$을 $p$에서 $X$의 **여접공간**(cotangent space)이라 하고, 그 쌍대공간을
$$
T_pX = (\mathfrak{m}_{X,p}/\mathfrak{m}_{X,p}^2)^\vee
$$
로 쓰고 $p$에서 $X$의 **접공간**이라 한다. $X$가 대수적 집합이면 아래 (2)의 (iii)의 동형사상으로 두 뜻의 접공간을 같은 것으로 본다.

다음이 성립한다. $V \subseteq k^n$은 대수적 집합이고 $p \in V$이다.

1. (방정식으로 계산하기) $n \ge 1$, $s \ge 1$이고 $f_1, \dots, f_s \in \operatorname{Van}(V)$이며 $J(p) \in M_{s \times n}(k)$가 $(i, j)$ 성분이 $\partial_jf_i(p)$인 행렬이라 하자.
   - (i) $T_pV \subseteq \{v \in k^n : J(p)v = 0\}$이고 $\dim_k T_pV \le n - \operatorname{rank} J(p)$이다.
   - (ii) $f_1, \dots, f_s$가 아이디얼 $\operatorname{Van}(V)$를 생성하면 $T_pV = \{v \in k^n : J(p)v = 0\}$이고 $\dim_k T_pV = n - \operatorname{rank} J(p)$이다.
   - (iii) (직선) $v \in k^n$이고 모든 $c \in k$에서 $p + cv \in V$이면 $v \in T_pV$이다.
2. (국소환으로 계산하기)
   - (i) $\mathfrak{m}_p/\mathfrak{m}_p^2$은 유한차원이다. $v \in T_pV$이면, $f(p) = 0$인 $f \in P$마다 $f|_V$의 류를 $d_pf(v)$로 보내는 선형 범함수 $\lambda_v \in (\mathfrak{m}_p/\mathfrak{m}_p^2)^\vee$가 정해진다. $v$를 $\lambda_v$로 보내는 함수 $T_pV \to (\mathfrak{m}_p/\mathfrak{m}_p^2)^\vee$는 동형사상이다.
   - (ii) $h \in \mathfrak{m}_p$의 류를 $h$의 싹의 류로 보내는 함수 $\mathfrak{m}_p/\mathfrak{m}_p^2 \to \mathfrak{m}_{V,p}/\mathfrak{m}_{V,p}^2$은 $k$ 위의 동형사상이다.
   - (iii) 따라서 $v \in T_pV$를, $f(p) = 0$인 $f \in P$마다 $f|_V$의 싹의 류를 $d_pf(v)$로 보내는 범함수로 보내는 함수는 $T_pV \to (\mathfrak{m}_{V,p}/\mathfrak{m}_{V,p}^2)^\vee$의 동형사상이다.
3. (차원과 국소성) $X$가 준사영 다양체이고 $p \in X$라 하자.
   - (i) $T_pX$는 유한차원이고 $\dim_k T_pX = \dim_k \mathfrak{m}_{X,p}/\mathfrak{m}_{X,p}^2$이다. 이 수는 아이디얼 $\mathfrak{m}_{X,p}$를 생성하는 열의 가장 작은 길이이다.
   - (ii) $Y$가 $p \in Y$인 $X$의 열린집합이면 포함함수 $Y \to X$의 $p$에서의 미분 $T_pY \to T_pX$는 동형사상이다. 미분은 (4)의 것이다.
4. (미분) $X$, $Y$, $Z$가 준사영 다양체이고 $\varphi : X \to Y$가 정칙사상이며 $p \in X$, $q = \varphi(p)$라 하자.
   - (i) $\mathfrak{m}_{Y,q}$의 원소인 $(U, g)$의 싹의 류를 $(\varphi^{-1}(U), g \circ \varphi)$의 싹의 류로 보내는 선형사상 $\varphi_p^\sharp : \mathfrak{m}_{Y,q}/\mathfrak{m}_{Y,q}^2 \to \mathfrak{m}_{X,p}/\mathfrak{m}_{X,p}^2$이 정해진다. $\lambda \in T_pX$를 $\lambda \circ \varphi_p^\sharp$로 보내는 선형사상 $d_p\varphi : T_pX \to T_qY$를 $p$에서 $\varphi$의 **미분**(differential)이라 한다.
   - (ii) 항등함수의 미분은 항등함수이다. $\psi : Y \to Z$도 정칙사상이면 $d_p(\psi \circ \varphi) = d_q\psi \circ d_p\varphi$이다. $\varphi$가 동형사상이면 $d_p\varphi$는 동형사상이다.
   - (iii) $V \subseteq k^n$과 $W \subseteq k^m$이 대수적 집합이고, $F_1, \dots, F_m \in P$이며, 모든 $a \in V$에서 $\varphi(a) = (F_1(a), \dots, F_m(a)) \in W$라 하자. 그러면 $v \in T_pV$에서 $d_p\varphi(v) = (d_pF_1(v), \dots, d_pF_m(v)) \in T_qW$이다. $n, m \ge 1$이면 이것은 $F_1, \dots, F_m$의 [[jacobian-and-algebraic-independence|야코비 행렬]]의 $p$에서의 값 $J(p)$를 $v$에 곱한 것이다.
5. (부분다양체) $X$가 준사영 다양체이고 $Z \subseteq X$도 준사영 다양체이며 $p \in Z$라 하자. 포함함수의 미분 $T_pZ \to T_pX$는 단사이고 $\dim_k T_pZ \le \dim_k T_pX$이다. $V \subseteq V' \subseteq k^n$이 두 대수적 집합이고 $p \in V$이면 $T_pV \subseteq T_pV'$이고 포함함수의 미분은 $v$를 $v$로 보낸다. 모든 $a \in k^n$에서 $T_a(k^n) = k^n$이다.
6. (곱) $X$와 $Y$가 준사영 다양체이고 $p \in X$, $q \in Y$이며 $\operatorname{pr}_1$, $\operatorname{pr}_2$가 $X \times Y$의 두 사영이라 하자. $\lambda$를 $(d_{(p,q)}\operatorname{pr}_1(\lambda), d_{(p,q)}\operatorname{pr}_2(\lambda))$로 보내는 함수
   $$
   T_{(p,q)}(X \times Y) \to T_pX \times T_qY
   $$
   는 $k$ 위의 동형사상이다. 따라서 $\dim_k T_{(p,q)}(X \times Y) = \dim_k T_pX + \dim_k T_qY$이다. $V \subseteq k^n$과 $W \subseteq k^m$이 대수적 집합이고 $p \in V$, $q \in W$이면, $k^{n+m}$의 부분공간으로서 $T_{(p,q)}(V \times W) = T_pV \times T_qW$이다.
:::

:::english
Let $k$ be an algebraically closed field, let $n \ge 0$, and let $P = k[X_1, \dots, X_n]$ be a polynomial ring in several variables. The vanishing ideal $\operatorname{Van}$, the coordinate ring $k[V]$ with $\mathfrak{m}_p$, and the partial derivatives $\partial_j$ are as in the respective entries. Quasi-projective varieties, the local ring $\mathcal{O}_{X,p}$, its maximal ideal $\mathfrak{m}_{X,p}$, and germs are those of regular functions on quasi-projective varieties; regular maps are those of regular maps, and products are those of the Segre embedding. The dual space $W^\vee$ is as in dual spaces, and the product of ideals $\mathfrak{m}^2 = \mathfrak{m}\mathfrak{m}$ is as in products of ideals.

For $f \in P$, $p \in k^n$ and $v \in k^n$ we write
$$
d_pf(v) = \sum_{j=1}^{n} v_j\,\partial_jf(p).
$$
If $n = 0$, then $d_pf(v) = 0$. The map $d_pf : k^n \to k$ is linear.

**Tangent space of an algebraic set.** Let $V \subseteq k^n$ be an algebraic set and $p \in V$. The set
$$
\begin{aligned}
&T_pV = \{v \in k^n : d_pf(v) = 0 \\
&\quad \text{for all } f \in \operatorname{Van}(V)\}
\end{aligned}
$$
is called the **tangent space** of $V$ at $p$. It is a subspace of $k^n$.

**Tangent space of a quasi-projective variety.** Let $X$ be a quasi-projective variety and $p \in X$. Then $\mathfrak{m}_{X,p}$ and $\mathfrak{m}_{X,p}^2$ are subspaces of the $k$-algebra $\mathcal{O}_{X,p}$. The quotient space $\mathfrak{m}_{X,p}/\mathfrak{m}_{X,p}^2$ is called the **cotangent space** of $X$ at $p$, and its dual space
$$
T_pX = (\mathfrak{m}_{X,p}/\mathfrak{m}_{X,p}^2)^\vee
$$
is called the **tangent space** of $X$ at $p$. If $X$ is an algebraic set, the two notions of tangent space are identified by the isomorphism in (2)(iii) below.

The following hold. Here $V \subseteq k^n$ is an algebraic set and $p \in V$.

1. (Computing with equations) Let $n \ge 1$, $s \ge 1$ and $f_1, \dots, f_s \in \operatorname{Van}(V)$, and let $J(p) \in M_{s \times n}(k)$ be the matrix whose $(i, j)$ entry is $\partial_jf_i(p)$.
   - (i) $T_pV \subseteq \{v \in k^n : J(p)v = 0\}$ and $\dim_k T_pV \le n - \operatorname{rank} J(p)$.
   - (ii) If $f_1, \dots, f_s$ generate the ideal $\operatorname{Van}(V)$, then $T_pV = \{v \in k^n : J(p)v = 0\}$ and $\dim_k T_pV = n - \operatorname{rank} J(p)$.
   - (iii) (Lines) If $v \in k^n$ and $p + cv \in V$ for all $c \in k$, then $v \in T_pV$.
2. (Computing with the local ring)
   - (i) $\mathfrak{m}_p/\mathfrak{m}_p^2$ is finite-dimensional. If $v \in T_pV$, there is a linear functional $\lambda_v \in (\mathfrak{m}_p/\mathfrak{m}_p^2)^\vee$ sending the class of $f|_V$ to $d_pf(v)$ for each $f \in P$ with $f(p) = 0$. The map $T_pV \to (\mathfrak{m}_p/\mathfrak{m}_p^2)^\vee$ sending $v$ to $\lambda_v$ is an isomorphism.
   - (ii) The map $\mathfrak{m}_p/\mathfrak{m}_p^2 \to \mathfrak{m}_{V,p}/\mathfrak{m}_{V,p}^2$ sending the class of $h \in \mathfrak{m}_p$ to the class of the germ of $h$ is an isomorphism over $k$.
   - (iii) Hence the map sending $v \in T_pV$ to the functional that sends the class of the germ of $f|_V$ to $d_pf(v)$, for each $f \in P$ with $f(p) = 0$, is an isomorphism $T_pV \to (\mathfrak{m}_{V,p}/\mathfrak{m}_{V,p}^2)^\vee$.
3. (Dimension and locality) Let $X$ be a quasi-projective variety and $p \in X$.
   - (i) $T_pX$ is finite-dimensional and $\dim_k T_pX = \dim_k \mathfrak{m}_{X,p}/\mathfrak{m}_{X,p}^2$. This number is the smallest length of a sequence generating the ideal $\mathfrak{m}_{X,p}$.
   - (ii) If $Y$ is an open subset of $X$ with $p \in Y$, then the differential $T_pY \to T_pX$ at $p$ of the inclusion $Y \to X$ is an isomorphism. The differential is that of (4).
4. (Differential) Let $X$, $Y$, $Z$ be quasi-projective varieties, $\varphi : X \to Y$ a regular map, $p \in X$ and $q = \varphi(p)$.
   - (i) There is a linear map $\varphi_p^\sharp : \mathfrak{m}_{Y,q}/\mathfrak{m}_{Y,q}^2 \to \mathfrak{m}_{X,p}/\mathfrak{m}_{X,p}^2$ sending the class of the germ of $(U, g)$ in $\mathfrak{m}_{Y,q}$ to the class of the germ of $(\varphi^{-1}(U), g \circ \varphi)$. The linear map $d_p\varphi : T_pX \to T_qY$ sending $\lambda \in T_pX$ to $\lambda \circ \varphi_p^\sharp$ is called the **differential** of $\varphi$ at $p$.
   - (ii) The differential of the identity function is the identity function. If $\psi : Y \to Z$ is also a regular map, then $d_p(\psi \circ \varphi) = d_q\psi \circ d_p\varphi$. If $\varphi$ is an isomorphism, then $d_p\varphi$ is an isomorphism.
   - (iii) Let $V \subseteq k^n$ and $W \subseteq k^m$ be algebraic sets, let $F_1, \dots, F_m \in P$, and suppose $\varphi(a) = (F_1(a), \dots, F_m(a)) \in W$ for all $a \in V$. Then $d_p\varphi(v) = (d_pF_1(v), \dots, d_pF_m(v)) \in T_qW$ for $v \in T_pV$. If $n, m \ge 1$, this is the product of the value $J(p)$ at $p$ of the Jacobian matrix of $F_1, \dots, F_m$ with $v$.
5. (Subvarieties) Let $X$ be a quasi-projective variety, let $Z \subseteq X$ also be a quasi-projective variety, and let $p \in Z$. The differential $T_pZ \to T_pX$ of the inclusion is injective, and $\dim_k T_pZ \le \dim_k T_pX$. If $V \subseteq V' \subseteq k^n$ are two algebraic sets and $p \in V$, then $T_pV \subseteq T_pV'$ and the differential of the inclusion sends $v$ to $v$. We have $T_a(k^n) = k^n$ for all $a \in k^n$.
6. (Products) Let $X$ and $Y$ be quasi-projective varieties, $p \in X$, $q \in Y$, and let $\operatorname{pr}_1$, $\operatorname{pr}_2$ be the two projections of $X \times Y$. The map
   $$
   T_{(p,q)}(X \times Y) \to T_pX \times T_qY
   $$
   sending $\lambda$ to $(d_{(p,q)}\operatorname{pr}_1(\lambda), d_{(p,q)}\operatorname{pr}_2(\lambda))$ is an isomorphism over $k$. Hence $\dim_k T_{(p,q)}(X \times Y) = \dim_k T_pX + \dim_k T_qY$. If $V \subseteq k^n$ and $W \subseteq k^m$ are algebraic sets, $p \in V$ and $q \in W$, then $T_{(p,q)}(V \times W) = T_pV \times T_qW$ as subspaces of $k^{n+m}$.
:::

## 직관

곡선 위의 한 점에서 조금 움직인다고 합시다. 점 $p$에서 $v$ 쪽으로 $T$만큼 간 점 $p + vT$를 곡선의 방정식 $f$에 넣으면 상수항은 $f(p) = 0$이고, $T$의 계수가 $d_pf(v)$입니다. 이 계수가 $0$이라는 것은 $v$ 쪽으로 움직일 때 방정식이 처음에는 어긋나지 않는다는 뜻입니다. 도형을 정하는 모든 방정식에서 그런 $v$를 모은 것이 접공간입니다. 극한을 쓰지 않으므로 아무 체에서나 뜻이 있습니다.

이 정의는 도형이 $k^n$ 안에 놓인 모습을 씁니다. 그런데 같은 도형을 다른 공간에 놓아도 접공간은 같은 것이어야 합니다. (2)가 그것을 보장합니다. $p$에서 값이 $0$인 함수에서 일차 부분만 남기는 방법은, 두 번 이상 $0$이 되는 것들, 곧 $\mathfrak{m}^2$을 버리는 것입니다. 그러면 $\mathfrak{m}/\mathfrak{m}^2$에는 $p$에서의 일차 부분만 남고, 이것은 도형 위의 함수만으로 정해집니다. 접벡터는 함수의 일차 부분을 읽어 수를 내놓는 기계이므로 그 쌍대공간의 원소입니다.

접공간의 차원은 도형의 차원과 같을 때도 있고 더 클 때도 있습니다. 두 직선이 만나는 점에서는 두 직선의 방향이 모두 접벡터이고, 부분공간이므로 두 방향의 합도 들어옵니다. 도형은 $1$차원인데 접공간은 $2$차원입니다.

## 성질의 증명

:::proof
아래에서 "정칙함수 항목"은 [[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]], "편도함수 항목"은 [[formal-partial-derivatives|형식적 편도함수]]를 가리킨다. $n = 0$이면 $k^0$은 한 점이고 $\operatorname{Van}(k^0) = \{0\}$, $k[V] = k$, $\mathfrak{m}_p = \{0\}$이므로 $V$에 관한 주장은 모두 분명하다. 그래서 $V \subseteq k^n$을 다룰 때 $n \ge 1$이라 한다. 편도함수 항목의 (1), (2)에 의해 $f, g \in P$, $c \in k$이면
$$
\begin{aligned}
d_p(f + g) &= d_pf + d_pg, \\
d_p(cf) &= c\,d_pf, \\
d_p(fg) &= g(p)\,d_pf + f(p)\,d_pg
\end{aligned}
$$
이다. 셋째 식을 (가)라 하자.

**1의 증명.** (i) $J(p)v$의 $i$번째 성분은 $d_pf_i(v)$이므로 첫 주장은 정의이다. $\{v : J(p)v = 0\}$의 차원은 $n - \operatorname{rank} J(p)$이고([[rank-nullity-over-a-field|체 위의 차원 정리]]의 (3)), 부분공간의 차원은 전체의 차원 이하이다([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)).

(ii) $f \in \operatorname{Van}(V)$이면 $f = g_1f_1 + \cdots + g_sf_s$인 $g_i \in P$가 있다. $f_i(p) = 0$이므로 (가)에 의해 $d_pf = g_1(p)\,d_pf_1 + \cdots + g_s(p)\,d_pf_s$이다. 따라서 $J(p)v = 0$이면 $d_pf(v) = 0$이다.

(iii) $f \in \operatorname{Van}(V)$이고 $g(T) = f(p_1 + v_1T, \dots, p_n + v_nT) \in k[T]$라 하자. 모든 $c \in k$에서 $g(c) = f(p + cv) = 0$이고 $k$는 무한집합이므로([[algebraically-closed-field|대수적으로 닫힌 체]]의 (4)) $g = 0$이다. $g$의 $T$의 계수는 $d_pf(v)$이다(편도함수 항목의 (4)의 (iv)).

**2의 증명.** (i) $M = \operatorname{Van}(\{p\}) = \{f \in P : f(p) = 0\}$이라 하자. $f \in M$이면 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 (4)에 의해 $f = \sum_{j=1}^{n} (X_j - p_j)g_j$인 $g_j \in P$가 있다. (가)에 의해 $\partial_jf(p) = g_j(p)$이고, $g_j - g_j(p) \in M$이므로
$$
f - \sum_{j=1}^{n} \partial_jf(p)(X_j - p_j) \in M^2
$$
이다. 이것을 (나)라 하자. 또 (가)에 의해 $M$의 두 원소의 곱 $fg$에서 $d_p(fg) = 0$이므로, $M^2$의 모든 원소 $f$에서 $d_pf = 0$이다.

$V \ni p$이므로 $\operatorname{Van}(V) \subseteq M$이고, $f$를 $f|_V$로 보내는 전사 준동형 $P \to k[V]$는 핵이 $\operatorname{Van}(V)$이며([[coordinate-ring-of-an-algebraic-set|좌표환]]의 (1)) $M$을 $\mathfrak{m}_p$ 위로, $M^2$을 $\mathfrak{m}_p^2$ 위로 보낸다. 그러므로 $f \in M$이고 $f|_V \in \mathfrak{m}_p^2$이면 $f = g + h$이고 $g \in M^2$, $h \in \operatorname{Van}(V)$인 $g$, $h$가 있다. $v \in T_pV$이면 이때 $d_pf(v) = d_pg(v) + d_ph(v) = 0$이다. 따라서 $f|_V$의 류를 $d_pf(v)$로 보내는 함수 $\lambda_v$는 대표와 무관하게 정해지고 선형이다.

(나)에 의해 $\mathfrak{m}_p/\mathfrak{m}_p^2$은 $n$개의 원소 $(X_j - p_j)|_V$의 류로 생성되므로 유한차원이다. $v$를 $\lambda_v$로 보내는 함수는 선형이고, $\lambda_v$가 $(X_j - p_j)|_V$의 류에서 갖는 값은 $v_j$이므로 단사이다. 전사임을 보이자. $\lambda \in (\mathfrak{m}_p/\mathfrak{m}_p^2)^\vee$이고 $(X_j - p_j)|_V$의 류에서의 값을 $v_j$라 하자. (나)에 의해 모든 $f \in M$에서 $f|_V$의 류의 $\lambda$ 값은 $\sum_{j=1}^{n} \partial_jf(p)v_j = d_pf(v)$이다. $f \in \operatorname{Van}(V)$이면 $f|_V = 0$이므로 $d_pf(v) = 0$이다. 곧 $v \in T_pV$이고 $\lambda = \lambda_v$이다.

(ii) $A = k[V]$, $\mathfrak{m} = \mathfrak{m}_p$라 하고 $a/s$로 [[ring-of-fractions|분수환]] $A_{\mathfrak{m}}$의 원소를 쓴다. 정칙함수 항목의 (7)의 (iii)의 동형사상 $A_{\mathfrak{m}} \to \mathcal{O}_{V,p}$는 $h/1$을 $h$의 싹으로 보내고, $a/s$의 상의 $p$에서의 값은 $a(p)s(p)^{-1}$이므로 $\mathfrak{m}A_{\mathfrak{m}}$을 $\mathfrak{m}_{V,p}$ 위로 보낸다. 그러므로 $h$의 류를 $h/1$의 류로 보내는 함수 $\mathfrak{m}/\mathfrak{m}^2 \to \mathfrak{m}A_{\mathfrak{m}}/(\mathfrak{m}A_{\mathfrak{m}})^2$이 동형사상임을 보이면 된다. $(\mathfrak{m}A_{\mathfrak{m}})^2 = \mathfrak{m}^2A_{\mathfrak{m}}$이다([[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 (5)). 따라서 이 함수는 정해지고 선형이다.

단사: $h \in \mathfrak{m}$이고 $h/1 \in \mathfrak{m}^2A_{\mathfrak{m}}$이면 $sh \in \mathfrak{m}^2$이고 $s \notin \mathfrak{m}$인 $s \in A$가 있다(같은 항목의 (1)의 (iii)). $c = s(p) \ne 0$이면 $c - s \in \mathfrak{m}$이므로 $ch = sh + (c - s)h \in \mathfrak{m}^2$이고 $h \in \mathfrak{m}^2$이다. 전사: $a \in \mathfrak{m}$, $s \notin \mathfrak{m}$이고 $c = s(p)$이면
$$
\frac{a}{s} - \frac{c^{-1}a}{1} = \frac{(c - s)a}{cs}
$$
이고 오른쪽은 $\mathfrak{m}^2A_{\mathfrak{m}}$에 속한다. 따라서 $a/s$의 류는 $c^{-1}a \in \mathfrak{m}$의 상이다.

(iii) (i)의 동형사상과 (ii)의 역을 앞에 합성하는 동형사상을 이은 것이다.

**4의 증명.** (i) 싹의 당김 $\mathcal{O}_{Y,q} \to \mathcal{O}_{X,p}$는 $k$-대수 준동형이고([[regular-map|정칙사상]]의 (1)의 (iv)) $(g \circ \varphi)(p) = g(q)$이므로 $\mathfrak{m}_{Y,q}$를 $\mathfrak{m}_{X,p}$ 안으로, $\mathfrak{m}_{Y,q}^2$을 $\mathfrak{m}_{X,p}^2$ 안으로 보낸다. 따라서 $\varphi_p^\sharp$이 정해지고 선형이며, $\lambda \circ \varphi_p^\sharp$은 $\lambda$에 대하여 선형이다.

(ii) $g \circ (\psi \circ \varphi) = (g \circ \psi) \circ \varphi$이므로 $(\psi \circ \varphi)_p^\sharp = \varphi_p^\sharp \circ \psi_q^\sharp$이고, 항등함수에서는 항등함수이다. 여기서 앞의 두 문장이 나온다. $\varphi$가 동형사상이면 역함수의 $q$에서의 미분이 $d_p\varphi$의 역이다.

(iii) $m = 0$이면 $T_qW = \{0\}$이고 분명하다. $m \ge 1$이고 $v \in T_pV$라 하자. $g \in k[X_1, \dots, X_m]$이고 $g(q) = 0$이면 $V$에서 $g|_W \circ \varphi$는 다항식 $h = g(F_1, \dots, F_m)$이 정하는 함수이고, 연쇄법칙(편도함수 항목의 (4)의 (ii))에 의해
$$
\begin{aligned}
d_ph(v) &= \sum_{l=1}^{m} \partial_lg(q)\,d_pF_l(v) \\
&= d_qg(w)
\end{aligned}
$$
이다. 여기서 $w = (d_pF_1(v), \dots, d_pF_m(v))$이다. (2)의 (iii)에 의해 $v$는 $\mathfrak{m}_{V,p}/\mathfrak{m}_{V,p}^2$에서 $h|_V$의 싹의 류를 $d_ph(v)$로 보내는 범함수이므로, $d_p\varphi(v)$는 $g|_W$의 싹의 류를 $d_qg(w)$로 보낸다. $g \in \operatorname{Van}(W)$이면 $g|_W$의 류는 $0$이므로 $d_qg(w) = 0$이고, 따라서 $w \in T_qW$이다. (2)의 (iii)에 의해 $d_p\varphi(v) = w$이다.

**3의 증명.** (ii) 싹을 $Y$로 제한하는 함수 $\mathcal{O}_{X,p} \to \mathcal{O}_{Y,p}$는 포함함수에 의한 당김이고 $k$-대수 동형사상이며(정칙함수 항목의 (7)의 (ii)) 값을 보존하므로, $\mathfrak{m}_{X,p}$를 $\mathfrak{m}_{Y,p}$ 위로 보낸다. 따라서 여접공간 사이의 동형사상을 주고, 그것을 앞에 합성하는 미분도 동형사상이다.

(i) $X$의 아핀인 열린집합은 위상의 기저이므로([[agreement-of-regular-maps|조밀한 집합에서 같은 정칙사상과 아핀 열린집합]]의 (2)의 (i)) $p$를 품는 아핀 열린집합 $Y$와 대수적 집합 $V$로의 동형사상 $\alpha : Y \to V$가 있다. (4)의 증명에서 본 대로 동형사상은 여접공간 사이의 동형사상을 주므로, (ii)의 증명과 (2)에 의해 $\mathfrak{m}_{X,p}/\mathfrak{m}_{X,p}^2$은 유한차원이다. 유한차원 공간과 그 쌍대공간의 차원은 같다([[dual-space|쌍대공간]]의 (3)). $\mathcal{O}_{X,p}$는 극대 조건을 가지므로(정칙함수 항목의 (7)의 (iv)) $\mathfrak{m}_{X,p}$는 유한생성이고([[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]), 잉여체 $\mathcal{O}_{X,p}/\mathfrak{m}_{X,p}$의 원소는 상수의 류이므로 잉여체 위의 차원은 $k$ 위의 차원과 같다. 마지막 문장은 [[minimal-generators-over-a-local-ring|국소환 위의 최소 생성계]]의 (5)이다.

**5의 증명.** $X \subseteq \mathbb{P}^N(k)$라 하자. $Z$에서의 싹은 $p$를 품는 $Z$의 어떤 열린집합에서 차수가 같은 동차다항식의 비 $F/G$로 적히고 $G(p) \ne 0$이다. $F/G$는 $X$에서 $G$가 $0$이 아닌 점 전체의 열린집합에서 정칙함수이므로, 포함함수에 의한 당김 $\mathcal{O}_{X,p} \to \mathcal{O}_{Z,p}$는 전사이다. 이것은 값을 보존하므로 $\mathfrak{m}_{X,p}$를 $\mathfrak{m}_{Z,p}$ 위로 보내고, 여접공간 사이의 선형사상 $\iota^\sharp$도 전사이다. $\lambda \circ \iota^\sharp = 0$이면 $\lambda = 0$이므로 미분은 단사이고, 차원의 부등식은 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (4)의 (ii), (iii)이다. $V \subseteq V'$이면 $\operatorname{Van}(V') \subseteq \operatorname{Van}(V)$이므로 정의에서 $T_pV \subseteq T_pV'$이고, 미분은 (4)의 (iii)을 $F_j = X_j$에 쓴 것이다. $\operatorname{Van}(k^n) = \{0\}$이므로(점집합의 소멸 아이디얼의 (5)) $T_a(k^n) = k^n$이다.

**6의 증명.** 먼저 $V$와 $W$를 보자. $k^{n+m}$의 부정원을 $X_1, \dots, X_n, Y_1, \dots, Y_m$이라 하고 $P'$을 그 다항식환이라 하자. $\operatorname{Van}(V \times W)$의 원소는 $\sum_i u_if_i$이고 $u_i \in \operatorname{Van}(V) \cup \operatorname{Van}(W)$, $f_i \in P'$이다([[product-of-algebraic-sets|대수적 집합의 곱]]의 (1)). $u_i(p, q) = 0$이므로 (가)에 의해 $d_{(p,q)}(u_if_i) = f_i(p, q)\,d_{(p,q)}u_i$이고, $u \in \operatorname{Van}(V)$이면 $d_{(p,q)}u(v, w) = d_pu(v)$, $u \in \operatorname{Van}(W)$이면 $d_{(p,q)}u(v, w) = d_qu(w)$이다. $\operatorname{Van}(V)$와 $\operatorname{Van}(W)$의 원소는 모두 $\operatorname{Van}(V \times W)$에 속하므로, $(v, w) \in T_{(p,q)}(V \times W)$인 것은 정확히 $v \in T_pV$이고 $w \in T_qW$일 때이다. (4)의 (iii)에 의해 두 사영의 미분은 $(v, w)$를 $v$와 $w$로 보내므로 진술의 함수는 항등함수이다.

일반의 $X$, $Y$에서는 $p$를 품는 아핀 열린집합 $X' \subseteq X$와 $q$를 품는 아핀 열린집합 $Y' \subseteq Y$, 대수적 집합으로의 동형사상 $\alpha : X' \to V$, $\beta : Y' \to W$를 잡는다. $X' \times Y'$은 $X \times Y$의 열린집합이고 $\alpha \times \beta : X' \times Y' \to V \times W$는 동형사상이며, 오른쪽의 곱은 대수적 집합의 곱과 같다([[segre-embedding-and-products|세그레 매장과 곱]]의 (2)의 (iii), (3)의 (ii), (4)). 사영은 포함함수와도, $\alpha \times \beta$와 $\alpha$, $\beta$와도 합성이 맞으므로, (4)의 (ii)에 의해 진술의 함수는 (3)의 (ii)의 동형사상과 $\alpha \times \beta$, $\alpha$, $\beta$의 미분을 거쳐 $V \times W$에서의 함수로 옮겨진다. 이것이 동형사상이므로 처음의 함수도 동형사상이다.
:::

## 예시와 반례

:::example[포물선]
$V = \mathbf{Z}(X_2 - X_1^2) \subseteq k^2$은 기약인 다항식의 영점이므로 $\operatorname{Van}(V)$는 $f = X_2 - X_1^2$으로 생성됩니다. $p = (a, a^2)$에서 $d_pf(v) = v_2 - 2av_1$이므로 $T_pV$는 $(1, 2a)$가 생성하는 $1$차원 부분공간입니다. $k = \mathbb{R}$에서 배운 접선의 기울기와 같은 식입니다. 표수가 $2$이면 $2a = 0$이므로 모든 점의 접공간이 같습니다.
:::

:::example[두 축의 합집합]
$V = \mathbf{Z}(X_1X_2) \subseteq k^2$의 원점에서 $T_0V = k^2$입니다. 두 축이 모두 $V$에 들어 있으므로 (1)의 (iii)에 의해 $e_1, e_2 \in T_0V$이기 때문입니다. 한 축에만 있는 점 $(a, 0)$, $a \ne 0$에서는 $f = X_1X_2$에 대하여 $d_pf(v) = av_2$이고, 접공간은 $e_1$이 생성하는 $1$차원 부분공간입니다.
:::

:::example[미분이 0 인 전단사 정칙사상]
$k$의 표수가 소수 $p$이고 $\varphi : k^1 \to k^1$이 $a$를 $a^p$로 보내는 다항사상이면, $X_1^p$의 편도함수는 $0$이므로 모든 점에서 $\varphi$의 미분은 영사상입니다. $\varphi$는 전단사입니다. 단사인 것은 $a^p - b^p = (a - b)^p$이기 때문이고, 전사인 것은 체가 대수적으로 닫혀 있기 때문입니다. $T_a(k^1)$은 $1$차원이므로 (4)의 (ii)에 의해 $\varphi$는 동형사상이 아닙니다.
:::

:::counterexample[소멸 아이디얼을 생성하지 않는 방정식]
(1)의 (ii)에서 생성한다는 조건은 뺄 수 없습니다. $k^1$의 원점 $V = \{0\}$은 $X_1^2$의 영점입니다. $f_1 = X_1^2$만 쓰면 $J(0)$은 영행렬이고 $\{v : J(0)v = 0\} = k^1$입니다. 그런데 $\operatorname{Van}(V)$는 $X_1$로 생성되므로 $T_0V = \{0\}$입니다. (1)의 (i)의 부등식은 성립하지만 등식이 아닙니다.
:::

## 확인 질문

:::check[한 점 집합의 접공간은 무엇인가?]
$\{0\}$입니다. $a \in k^n$이면 $\operatorname{Van}(\{a\})$는 $X_1 - a_1, \dots, X_n - a_n$으로 생성되므로 (1)의 (ii)의 행렬은 단위행렬입니다. 국소환으로 보면 $\mathcal{O}_{\{a\},a} = k$이고 극대 아이디얼이 $\{0\}$입니다.
:::

:::check[접공간의 차원이 1 인 두 점의 접공간은 같은 것인가?]
벡터공간으로서 동형이지만 같은 집합일 까닭은 없습니다. 포물선의 점 $(a, a^2)$에서 접공간은 $(1, 2a)$가 생성하는 부분공간이므로, 표수가 $2$가 아니면 점마다 $k^2$ 안의 다른 부분공간입니다.
:::
