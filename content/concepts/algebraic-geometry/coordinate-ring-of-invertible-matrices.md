---
title: 가역행렬의 좌표환
title_en: The Coordinate Ring of Invertible Matrices
aliases: [가역행렬의 군의 좌표환, 자리스키 닫힌 부분군, 가역행렬 영점집합, coordinate ring of GL_n, Zariski closed subgroup]
kind: definition
field: algebraic-geometry
msc: ["20G15", "14A10", "13F20"]
level: undergrad
summary: 행렬의 성분을 부정원으로 하는 다항식환에 행렬식의 역원을 붙인 환을 가역행렬의 좌표환이라 하고, 그 원소들의 영점으로 가역행렬의 군의 자리스키 닫힌 부분집합을 정한다. 더 큰 체로 계수를 늘일 때 아이디얼이 어떻게 되는지, 대수적으로 닫힌 체 위에서 영점과 아이디얼이 어떻게 맞물리는지를 증명한다.
requires: [field, subfield, polynomial-ring-in-several-variables, substitution-in-several-variables, properties-of-polynomial-rings-in-several-variables, ring-of-fractions, universal-property-of-the-ring-of-fractions, ideals-of-a-ring-of-fractions, maximal-condition-on-submodules, hilbert-basis-theorem-for-the-maximal-condition, ideal, radical-of-an-ideal, matrix-over-a-ring, determinant-over-a-commutative-ring, adjugate-over-a-commutative-ring, invertible-matrix-over-a-domain, basis-extension-over-a-field, algebraic-set, strong-nullstellensatz-over-an-arbitrary-field, algebraically-closed-field, subgroup-criteria]
proof: full
sources:
  - ref: singer-differential-galois
    loc: "1.3절, Definition 1.3.2 앞의 환 S, p.10; Definition 1.3.5, p.12; 자리스키 위상, p.14; Example 1.3.11, p.14; Examples 1.3.13 의 2), p.15"
    checked: original
    note: "출처는 다항식환에 행렬식의 역원을 붙인 환 S 를 쓰고, 다항식들의 영점집합인 부분군을 linear algebraic group 이라 부른다. 이 항목은 그런 부분군을 자리스키 닫힌 부분군이라 부른다. (5)의 (v)는 출처가 Example 1.3.11 에서 ℂ* 의 닫힌 부분집합이 유한하다고 적은 사실이다. (2)의 계수체를 넓히는 셈과 (6)의 영점정리는 뒤에 쓸 꼴로 따로 적고 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토(줄 단위 재독, 인용 번호 대조, 경계값 대입)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
체와 가역원은 [[field|가역원과 체]], 부분체는 [[subfield|부분체]]의 것이다. 다항식환, 상수 다항식, 단항식은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]], 대입은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다. 분수환 $R_f$는 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (7)의 (ii), 아이디얼은 [[ideal|아이디얼]], 근기는 [[radical-of-an-ideal|아이디얼의 근기]]의 것이다. 행렬과 $\varphi(G)$는 [[matrix-over-a-ring|환 위의 행렬]], 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], $GL_n$은 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 것이다. 단위원을 갖는 가환환 $B$에 대하여 $\det G$가 $B$의 가역원인 $G \in M_{n \times n}(B)$ 전체의 집합도 $GL_n(B)$로 쓴다. $n$은 자연수이고 $k$는 체이다.

**좌표환.** $n^2$개의 부정원 $X_{i,j}$($1 \le i, j \le n$)의 다항식환을 $k[X]$로 쓰고, $(i, j)$ 성분이 $X_{i,j}$인 행렬을 $X$, 그 행렬식을 $D = \det X \in k[X]$로 쓴다. $D$의 $I_n$에서의 값이 $1$이므로 $D$의 거듭제곱은 $0$이 아니다. 분수환 $k[X]_D$를 $k[X, D^{-1}]$로 쓰고 $n \times n$ **가역행렬의 좌표환**(coordinate ring of $GL_n$)이라 한다. $k[X]$가 정역이므로 $f$와 $\frac{f}{1}$을 같은 것으로 보아 $k[X]$를 $k[X, D^{-1}]$의 부분환으로 본다. 모든 원소는 $f \in k[X]$와 정수 $s \ge 0$에 대한 $fD^{-s}$이다.

**자리스키 닫힌 부분집합.** $P \in k[X, D^{-1}]$과 $g \in GL_n(k)$에 대하여 아래 (1)의 값 $P(g)$가 있다. $S \subseteq k[X, D^{-1}]$일 때
$$
\begin{aligned}
&\mathbf{Z}_{GL}(S) = \{g \in GL_n(k) : \\
&\quad \text{모든 } P \in S \text{에서 } P(g) = 0\}
\end{aligned}
$$
으로 쓴다. $V \subseteq GL_n(k)$가 어떤 $S$에 대하여 $V = \mathbf{Z}_{GL}(S)$일 때 $V$를 $GL_n(k)$의 **자리스키 닫힌 부분집합**이라 하고, 그것이 부분군이면 **자리스키 닫힌 부분군**(Zariski closed subgroup)이라 한다.

다음이 성립한다.

1. (대입) $B$가 단위원을 갖는 가환환이고 $\varphi : k \to B$가 $\varphi(1) = 1$인 환 준동형이며 $G \in GL_n(B)$라 하자. $c \in k$를 $\varphi(c)$로, $X_{i,j}$를 $G$의 $(i, j)$ 성분으로 보내는 환 준동형 $k[X, D^{-1}] \to B$가 정확히 하나 있다. $k$가 $B$의 부분환이고 $\varphi$가 포함 함수일 때 $P$의 상을 $P(G)$로 쓴다. $\psi : B \to B_1$이 $1$을 $1$로 보내는 환 준동형이고 $k$가 $B_1$의 부분환이기도 하며 $\psi$가 $k$의 원소를 고정하면 $\psi(P(G)) = P(\psi(G))$이다.
2. (계수를 큰 체로 늘이기) $E$가 $k$의 확대체라 하자. $k[X, D^{-1}]$은 $E[X, D^{-1}]$의 부분환이다. $\mathfrak{a}$가 $k[X, D^{-1}]$의 아이디얼일 때, $\mathfrak{a}$의 원소와 $E[X, D^{-1}]$의 원소의 곱의 유한 합 전체인 $E[X, D^{-1}]$의 아이디얼을 $\mathfrak{a}E$로 쓴다.
   - (i) $E[X, D^{-1}]$의 유한 개의 원소 $Q_1, \dots, Q_r$에 대하여, $k$ 위에서 일차독립인 $e_1, \dots, e_m \in E$와 $P_{l,i} \in k[X, D^{-1}]$이 있어 모든 $l$에서 $Q_l = \sum_{i=1}^{m} e_iP_{l,i}$이다.
   - (ii) $e_1, \dots, e_m \in E$가 $k$ 위에서 일차독립이고 $P_1, \dots, P_m \in k[X, D^{-1}]$이면, $\sum_{i=1}^{m} e_iP_i \in \mathfrak{a}E$인 것은 정확히 모든 $i$에서 $P_i \in \mathfrak{a}$일 때이다. 특히 $\sum_{i=1}^{m} e_iP_i = 0$이면 모든 $P_i = 0$이다.
   - (iii) $\mathfrak{a}E \cap k[X, D^{-1}] = \mathfrak{a}$이다. 따라서 $\mathfrak{a}$가 진아이디얼이면 $\mathfrak{a}E$도 진아이디얼이다.
3. (옮기기) $g \in GL_n(k)$일 때 $P$를 $P(Xg)$로, $P$를 $P(gX)$로, $P$를 $P(X^{-1})$로 보내는 세 함수는 $k$의 원소를 고정하는 환 동형사상 $k[X, D^{-1}] \to k[X, D^{-1}]$이다. $h \in GL_n(k)$에서의 값은 각각 $P(hg)$, $P(gh)$, $P(h^{-1})$이다.
4. (유한성) $k[X, D^{-1}]$은 정역이고 [[maximal-condition-on-submodules|극대 조건]]을 갖는다. $k$-대수로 $X_{i,j}$들과 $D^{-1}$로 생성된다.
5. (닫힌 부분집합의 성질)
   - (i) $\mathbf{Z}_{GL}(S)$는 $S$가 생성하는 아이디얼의 것과 같다. $V \subseteq GL_n(k)$가 자리스키 닫힌 부분집합인 것은 정확히, 유한 개의 다항식 $f_1, \dots, f_r \in k[X]$에 대하여 $V = \mathbf{Z}_{GL}(\{f_1, \dots, f_r\})$일 때이다.
   - (ii) $GL_n(k)$, $\emptyset$, 유한 부분집합은 자리스키 닫힌 부분집합이다. 두 자리스키 닫힌 부분집합의 합집합과, 자리스키 닫힌 부분집합의 비어 있지 않은 모임의 교집합은 자리스키 닫힌 부분집합이다.
   - (iii) $V$가 자리스키 닫힌 부분집합이고 $g \in GL_n(k)$이면 $Vg$, $gV$, $V^{-1} = \{h^{-1} : h \in V\}$도 그렇다.
   - (iv) $W \subseteq GL_n(k)$를 포함하는 자리스키 닫힌 부분집합 가운데 가장 작은 것이 있다. 이것을 $W$의 $GL_n(k)$에서의 **자리스키 폐포**라 하고 $\overline{W}$로 쓴다. $P \in k[X, D^{-1}]$이 $W$의 모든 점에서 $0$이면 $\overline{W}$의 모든 점에서 $0$이다. $H$가 $GL_n(k)$의 부분군이면 $\overline{H}$도 부분군이다.
   - (v) $n = 1$이면 $GL_1(k) = k^{\times}$의 자리스키 닫힌 부분집합은 정확히 $k^{\times}$와 그 유한 부분집합이다.
6. (영점정리) $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $\mathfrak{a}$가 $k[X, D^{-1}]$의 아이디얼이라 하자. $P \in k[X, D^{-1}]$이 $\mathbf{Z}_{GL}(\mathfrak{a})$의 모든 점에서 $0$인 것은 정확히 $P^m \in \mathfrak{a}$인 정수 $m \ge 1$이 있을 때이다. 특히 $\mathfrak{a}$가 진아이디얼이면 $\mathbf{Z}_{GL}(\mathfrak{a}) \ne \emptyset$이다.
:::

:::english
Let $n$ be a natural number and $k$ a field. For a commutative ring $B$ with identity, also write $GL_n(B)$ for the set of all $G \in M_{n \times n}(B)$ such that $\det G$ is a unit of $B$.

**The coordinate ring.** Write $k[X]$ for the polynomial ring in $n^2$ indeterminates $X_{i,j}$ ($1 \le i, j \le n$), $X$ for the matrix with entries $X_{i,j}$, and $D = \det X \in k[X]$. Since $D$ has value $1$ at $I_n$, no power of $D$ is $0$. The ring of fractions $k[X]_D$ is written $k[X, D^{-1}]$ and called the **coordinate ring of invertible $n \times n$ matrices** (coordinate ring of $GL_n$). As $k[X]$ is an integral domain, we identify $f$ with $\frac{f}{1}$ and regard $k[X]$ as a subring of $k[X, D^{-1}]$. Every element is $fD^{-s}$ with $f \in k[X]$ and an integer $s \ge 0$.

**Zariski closed subsets.** For $P \in k[X, D^{-1}]$ and $g \in GL_n(k)$ there is the value $P(g)$ of (1) below. For $S \subseteq k[X, D^{-1}]$ put
$$
\begin{aligned}
&\mathbf{Z}_{GL}(S) = \{g \in GL_n(k) : \\
&\quad P(g) = 0 \text{ for all } P \in S\}.
\end{aligned}
$$
A subset $V \subseteq GL_n(k)$ with $V = \mathbf{Z}_{GL}(S)$ for some $S$ is a **Zariski closed subset** of $GL_n(k)$, and a **Zariski closed subgroup** if it is a subgroup.

The following hold.

1. (Substitution) Let $B$ be a commutative ring with identity, $\varphi : k \to B$ a ring homomorphism with $\varphi(1) = 1$ and $G \in GL_n(B)$. There is exactly one ring homomorphism $k[X, D^{-1}] \to B$ sending $c \in k$ to $\varphi(c)$ and $X_{i,j}$ to the $(i, j)$ entry of $G$. If $k$ is a subring of $B$ and $\varphi$ is the inclusion, the image of $P$ is written $P(G)$. If $\psi : B \to B_1$ is a ring homomorphism sending $1$ to $1$, $k$ is also a subring of $B_1$ and $\psi$ fixes the elements of $k$, then $\psi(P(G)) = P(\psi(G))$.
2. (Extending the coefficients to a larger field) Let $E$ be an extension field of $k$. Then $k[X, D^{-1}]$ is a subring of $E[X, D^{-1}]$. For an ideal $\mathfrak{a}$ of $k[X, D^{-1}]$, let $\mathfrak{a}E$ be the ideal of $E[X, D^{-1}]$ consisting of all finite sums of products of an element of $\mathfrak{a}$ and an element of $E[X, D^{-1}]$.
   - (i) For finitely many elements $Q_1, \dots, Q_r$ of $E[X, D^{-1}]$ there are $e_1, \dots, e_m \in E$ linearly independent over $k$ and $P_{l,i} \in k[X, D^{-1}]$ with $Q_l = \sum_{i=1}^{m} e_iP_{l,i}$ for all $l$.
   - (ii) If $e_1, \dots, e_m \in E$ are linearly independent over $k$ and $P_1, \dots, P_m \in k[X, D^{-1}]$, then $\sum_{i=1}^{m} e_iP_i \in \mathfrak{a}E$ if and only if $P_i \in \mathfrak{a}$ for all $i$. In particular, if $\sum_{i=1}^{m} e_iP_i = 0$, then all $P_i = 0$.
   - (iii) $\mathfrak{a}E \cap k[X, D^{-1}] = \mathfrak{a}$. Hence $\mathfrak{a}E$ is a proper ideal if $\mathfrak{a}$ is.
3. (Translations) For $g \in GL_n(k)$ the three functions sending $P$ to $P(Xg)$, to $P(gX)$ and to $P(X^{-1})$ are ring isomorphisms $k[X, D^{-1}] \to k[X, D^{-1}]$ fixing the elements of $k$. Their values at $h \in GL_n(k)$ are $P(hg)$, $P(gh)$ and $P(h^{-1})$.
4. (Finiteness) $k[X, D^{-1}]$ is an integral domain and satisfies the maximal condition. It is generated as a $k$-algebra by the $X_{i,j}$ and $D^{-1}$.
5. (Properties of closed subsets)
   - (i) $\mathbf{Z}_{GL}(S)$ equals that of the ideal generated by $S$. A subset $V \subseteq GL_n(k)$ is a Zariski closed subset if and only if $V = \mathbf{Z}_{GL}(\{f_1, \dots, f_r\})$ for finitely many polynomials $f_1, \dots, f_r \in k[X]$.
   - (ii) $GL_n(k)$, $\emptyset$ and finite subsets are Zariski closed subsets. The union of two Zariski closed subsets and the intersection of a nonempty collection of Zariski closed subsets are Zariski closed subsets.
   - (iii) If $V$ is a Zariski closed subset and $g \in GL_n(k)$, then so are $Vg$, $gV$ and $V^{-1} = \{h^{-1} : h \in V\}$.
   - (iv) Among the Zariski closed subsets containing $W \subseteq GL_n(k)$ there is a smallest one. It is called the **Zariski closure** of $W$ in $GL_n(k)$ and written $\overline{W}$. If $P \in k[X, D^{-1}]$ is $0$ at every point of $W$, it is $0$ at every point of $\overline{W}$. If $H$ is a subgroup of $GL_n(k)$, so is $\overline{H}$.
   - (v) For $n = 1$ the Zariski closed subsets of $GL_1(k) = k^{\times}$ are exactly $k^{\times}$ and its finite subsets.
6. (Nullstellensatz) Let $k$ be algebraically closed and $\mathfrak{a}$ an ideal of $k[X, D^{-1}]$. An element $P \in k[X, D^{-1}]$ is $0$ at every point of $\mathbf{Z}_{GL}(\mathfrak{a})$ if and only if $P^m \in \mathfrak{a}$ for some integer $m \ge 1$. In particular $\mathbf{Z}_{GL}(\mathfrak{a}) \ne \emptyset$ if $\mathfrak{a}$ is a proper ideal.
:::

## 직관

가역행렬은 $n^2$개의 수이지만 아무 수나 되는 것은 아니고 행렬식이 $0$이 아니어야 합니다. 그래서 가역행렬 위의 함수로는 성분의 다항식뿐 아니라 행렬식으로 나눈 것도 씁니다. $P(g^{-1})$ 같은 함수를 적으려면 이 분모가 필요합니다.

(2)는 계수의 범위를 넓힐 때 새 관계가 생기지 않는다는 말입니다. 유리수 계수의 연립방정식을 실수까지 넓혀 풀어도, 유리수로 적은 식 사이에 없던 관계가 나타나지 않는 것과 같습니다. 계산은 $E$의 원소를 $k$ 위에서 일차독립인 몇 개로 풀어 쓰고 자리마다 비교하는 것입니다. 장부를 화폐 단위별로 나누어 적으면 단위마다 따로 맞춰 볼 수 있는 것과 비슷합니다.

(6)은 [[strong-nullstellensatz-over-an-arbitrary-field|임의의 체 위의 강한 영점정리]]를 행렬식이 $0$이 아닌 점으로 제한한 것입니다. 진아이디얼이면 영점이 적어도 하나 있다는 뒷부분은, 다항식의 관계만 보고 실제 행렬을 하나 얻는 데 씁니다.

## 증명

:::idea
(1)–(5)는 분수환의 보편 성질과 다항식환의 사실을 $n^2$개의 부정원에 쓴 것이다. (2)에서는 계수들이 생성하는 유한차원 공간의 기저를 잡는다. (6)에서는 $P$의 분자에 $D$를 곱해, 행렬식이 $0$인 점에서도 $0$이 되게 만든 뒤 다항식환의 강한 영점정리를 쓴다.
:::

:::hint
(6)에서 $P$ 대신 $fD$($P = fD^{-s}$)를 보면 $\det g = 0$인 점 $g$에서는 어떤 값이 되나요?
:::

:::proof
**1.** 여러 변수의 대입 준동형의 (4)와 (6)에 의해 $c$를 $\varphi(c)$로, $X_{i,j}$를 $G$의 성분으로 보내는 준동형 $\theta : k[X] \to B$가 정확히 하나 있다. 가환환 위의 행렬식의 (4)에 의해 $\theta(D) = \det G$이고 이것은 가역원이므로, [[universal-property-of-the-ring-of-fractions|분수환의 보편 성질]]의 (1)에 의해 $\theta$는 $k[X, D^{-1}]$로 한 가지로 뻗는다. $P$를 $\psi(P(G))$로 보내는 함수와 $P(\psi(G))$로 보내는 함수는 상수와 $X_{i,j}$에서 같은 값을 갖는 준동형이므로 같다.

**4.** $k[X]$는 정역이므로([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)) 분수환의 (6)에 의해 $k[X, D^{-1}]$은 정역이다. $k[X]$는 극대 조건을 갖고([[hilbert-basis-theorem-for-the-maximal-condition|극대 조건에 대한 힐베르트 기저 정리]]의 (3)) 그 분수환도 그렇다([[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 (7)의 (i)). 생성은 원소가 $fD^{-s}$의 꼴이라는 것이다.

**2.** 포함 함수 $k \to E$와 $X \in GL_n(E[X, D^{-1}])$에 (1)을 쓰면 준동형 $k[X, D^{-1}] \to E[X, D^{-1}]$이 있고, $fD^{-s}$를 $fD^{-s}$로 보내므로 단사이다.

(i) $Q_l$을 공통 분모로 $Q_l = f_lD^{-s}$, $f_l \in E[X]$로 쓴다. $f_1, \dots, f_r$의 계수 전체가 $k$ 위에서 생성하는 $E$의 부분공간은 유한차원이므로 기저 $e_1, \dots, e_m$이 있다. $f_l$의 각 계수를 이 기저로 풀어 쓰고 $e_i$마다 모으면 $f_l = \sum_i e_if_{l,i}$, $f_{l,i} \in k[X]$이다. $P_{l,i} = f_{l,i}D^{-s}$로 둔다. 모든 $f_l$이 $0$이면 $m = 0$이다.

(ii) 먼저 $\sum_i e_iP_i = 0$이라 하자. $D^s$를 곱해 $P_i \in k[X]$라 해도 된다. 단항식마다 계수를 비교하면 $P_i$들의 그 단항식의 계수 $c_i \in k$가 $\sum_i e_ic_i = 0$을 만족하므로 모두 $0$이다. 따라서 $P_i = 0$이다.

이제 $\mathfrak{a}$가 아무 아이디얼이라 하자. $P_i \in \mathfrak{a}$이면 $\sum_i e_iP_i \in \mathfrak{a}E$이다. 거꾸로 $\sum_i e_iP_i = \sum_l a_lQ_l$, $a_l \in \mathfrak{a}$, $Q_l \in E[X, D^{-1}]$이라 하자. (i)에 의해 $Q_l = \sum_j \varepsilon_jP_{l,j}$로 쓰면 오른쪽은 $\sum_j \varepsilon_jb_j$, $b_j = \sum_l a_lP_{l,j} \in \mathfrak{a}$이다. $e_1, \dots, e_m$과 $\varepsilon_j$들이 $k$ 위에서 생성하는 유한차원 공간의 기저로 $e_1, \dots, e_m$을 늘린 $e_1, \dots, e_{m'}$을 잡고([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2)) $\varepsilon_j = \sum_i c_{j,i}e_i$, $c_{j,i} \in k$로 쓴다. 그러면
$$
\sum_{i=1}^{m} e_iP_i = \sum_{i=1}^{m'} e_i\Bigl(\sum_j c_{j,i}b_j\Bigr)
$$
이다. 양변의 차에 앞에서 보인 것을 쓰면 $i \le m$에서 $P_i = \sum_j c_{j,i}b_j \in \mathfrak{a}$이다.

(iii) $P \in \mathfrak{a}E \cap k[X, D^{-1}]$이면 길이 $1$인 열 $e_1 = 1$에 (ii)를 써서 $P \in \mathfrak{a}$이다. $\mathfrak{a}$가 진아이디얼이면 $1 \notin \mathfrak{a}$이므로 $1 \notin \mathfrak{a}E$이다.

**3.** $\det(Xg) = D\det g$와 $\det(gX) = \det g \cdot D$는 $k[X, D^{-1}]$의 가역원이고, $\det(X^{-1}) = D^{-1}$도 그렇다. 여기서 $X^{-1} = D^{-1}\operatorname{adj} X$이다([[adjugate-over-a-commutative-ring|수반행렬과 가역성]]의 (3)). 따라서 (1)에 의해 세 준동형이 있고, $h$를 대입하는 준동형과 합성하면 (1)의 마지막 문장에 의해 값이 적은 것과 같다. $g$를 $g^{-1}$로 바꾼 것이 처음 둘의 역함수이고, 셋째는 두 번 하면 $X$를 $X$로 보내므로 자신이 역함수이다.

**5.** (i) 대입이 준동형이므로 앞 문장이 성립한다. (4)에 의해 $S$가 생성하는 아이디얼은 유한 개의 원소로 생성되고, 그 생성원에 $D$의 거듭제곱을 곱해도 $GL_n(k)$에서의 영점은 같으므로 생성원을 $k[X]$에서 잡을 수 있다. 따라서 $GL_n(k)$의 자리스키 닫힌 부분집합은 정확히, $n \times n$ 행렬을 $k^{n^2}$의 점으로 볼 때 $k^{n^2}$의 [[algebraic-set|대수적 집합]]과 $GL_n(k)$의 교집합이다.

(ii) 합집합과 유한 부분집합은 대수적 집합의 (4)와 (5)이고, 교집합은 $S$들의 합집합으로 나타난다. $GL_n(k) = \mathbf{Z}_{GL}(\{0\})$, $\emptyset = \mathbf{Z}_{GL}(\{1\})$이다.

(iii) $V = \mathbf{Z}_{GL}(S)$이면 $h \in Vg$인 것은 정확히 모든 $P \in S$에서 $P(hg^{-1}) = 0$일 때이다. (3)에 의해 $P(Xg^{-1}) \in k[X, D^{-1}]$이므로 $Vg$는 자리스키 닫힌 부분집합이다. $gV$와 $V^{-1}$도 같다.

(iv) $W$의 모든 점에서 $0$인 $P$ 전체를 $S$라 하면 $\overline{W} = \mathbf{Z}_{GL}(S)$가 조건을 만족한다. $V = \mathbf{Z}_{GL}(S_1) \supseteq W$이면 $S_1 \subseteq S$이므로 $\overline{W} \subseteq V$이기 때문이다.

$H$가 부분군이라 하자. $h \in H$이면 $h\overline{H}$는 $hH = H$를 포함하는 자리스키 닫힌 부분집합이므로 $\overline{H} \subseteq h\overline{H}$이다. $h$를 $h^{-1}$로 바꾸어 읽으면 $h\overline{H} \subseteq \overline{H}$이다. 따라서 $g \in \overline{H}$이면 $Hg \subseteq \overline{H}$, 곧 $H \subseteq \overline{H}g^{-1}$이고, $\overline{H}g^{-1}$이 자리스키 닫힌 부분집합이므로 $\overline{H} \subseteq \overline{H}g^{-1}$, 곧 $\overline{H}g \subseteq \overline{H}$이다. 또 $\overline{H}^{-1}$은 $H^{-1} = H$를 포함하는 자리스키 닫힌 부분집합이므로 $\overline{H} \subseteq \overline{H}^{-1}$이고, 따라서 $g \in \overline{H}$이면 $g^{-1} \in \overline{H}$이다. $I_n \in \overline{H}$이므로 [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $\overline{H}$는 부분군이다.

(v) 대수적 집합의 (6)의 (ii)에 의해 $k^1$의 대수적 집합은 $k^1$과 유한집합이다. $k^{\times}$와의 교집합을 취한다.

**6.** $P^m \in \mathfrak{a}$이면 $\mathbf{Z}_{GL}(\mathfrak{a})$의 점 $g$에서 $P(g)^m = 0$이므로 $P(g) = 0$이다.

거꾸로 $P$가 $\mathbf{Z}_{GL}(\mathfrak{a})$에서 $0$이고 $P = fD^{-s}$, $f \in k[X]$라 하자. $\mathfrak{a}_0 = \mathfrak{a} \cap k[X]$는 $k[X]$의 아이디얼이다. $g \in k^{n^2}$이 $\mathfrak{a}_0$의 공통 영점이라 하자. $\det g = 0$이면 $fD$의 $g$에서의 값은 $0$이다. $\det g \ne 0$이면, $\mathfrak{a}$의 원소에 $D$의 거듭제곱을 곱한 것이 $\mathfrak{a}_0$에 속하므로 $g \in \mathbf{Z}_{GL}(\mathfrak{a})$이고 $f(g) = P(g)\det(g)^s = 0$이다. 따라서 $fD$는 $\mathfrak{a}_0$의 모든 공통 영점에서 $0$이고, $k$가 대수적으로 닫혀 있으므로 강한 영점정리의 (4)에 의해 $(fD)^m \in \mathfrak{a}_0$인 $m \ge 1$이 있다. $D$는 $k[X, D^{-1}]$의 가역원이므로 $P^m = (fD)^mD^{-(s+1)m} \in \mathfrak{a}$이다.

$\mathbf{Z}_{GL}(\mathfrak{a}) = \emptyset$이면 $P = 1$이 이 집합의 모든 점에서 $0$이므로 $1 \in \mathfrak{a}$이다.
:::

## 예시와 반례

:::example[행렬식이 1 인 행렬]
$SL_n(k) = \{g \in GL_n(k) : \det g = 1\} = \mathbf{Z}_{GL}(\{D - 1\})$은 자리스키 닫힌 부분군입니다. 대각행렬 전체, 대각성분이 $1$인 위삼각행렬 전체도 성분에 대한 다항식 조건으로 적히므로 자리스키 닫힌 부분군입니다.
:::

:::example[닫힘을 취해 얻는 군]
$k = \mathbb{C}$이고 $H = \{2^m : m \in \mathbb{Z}\} \subseteq GL_1(\mathbb{C})$라 합시다. $H$는 무한집합이므로 (5)의 (v)에 의해 $\overline{H} = \mathbb{C}^{\times}$입니다. $H$는 보통의 거리로는 $\mathbb{C}^{\times}$에서 닫힌집합이지만 자리스키 닫힌 부분군은 아닙니다.
:::

:::counterexample[대수적으로 닫혀 있지 않은 체의 진아이디얼]
$k = \mathbb{R}$, $n = 1$이고 $\mathfrak{a}$가 $X_{1,1}^2 + 1$로 생성한 $\mathbb{R}[X, D^{-1}]$의 아이디얼이라 합시다. $\mathfrak{a}$는 진아이디얼이지만 실수 영점이 없으므로 $\mathbf{Z}_{GL}(\mathfrak{a}) = \emptyset$입니다. (6)에서 $k$가 대수적으로 닫혔다는 가정은 뺄 수 없습니다.
:::

:::counterexample[일차독립이 아닌 계수]
(2)의 (ii)에서 $e_1, \dots, e_m$이 일차독립이라는 가정은 필요합니다. $\mathfrak{a} = \{0\}$, $e_1 = e_2 = 1$, $P_1 = X_{1,1}$, $P_2 = -X_{1,1}$이면 $e_1P_1 + e_2P_2 = 0$이지만 $P_1 \ne 0$입니다.
:::

## 확인 질문

:::check[아이디얼 a 가 D 를 원소로 가지면 어떻게 되는가?]
$D$는 $k[X, D^{-1}]$의 가역원이므로 $\mathfrak{a}$는 전체입니다. 이것은 $\det g = 0$인 가역행렬이 없다는 사실과 맞습니다.
:::

:::check[닫힌 부분집합을 정할 때 분모에 D 가 있는 원소를 꼭 써야 하는가?]
쓰지 않아도 됩니다. (5)의 (i)에 의해 유한 개의 다항식으로 충분합니다. 분모는 $P(X^{-1})$처럼 역행렬이 들어간 식을 환 안에서 다루려고 붙였습니다.
:::
