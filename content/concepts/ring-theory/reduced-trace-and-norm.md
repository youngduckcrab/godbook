---
title: 축소 대각합과 축소 노름
title_en: Reduced Trace and Reduced Norm
aliases: [중심 단순 대수의 노름, 중심 단순 대수의 대각합, reduced trace, reduced norm, reduced characteristic polynomial]
kind: theorem
field: ring-theory
msc: ["16K20"]
level: undergrad
summary: 중심 단순 대수를 분해하는 체에서 원소를 행렬로 보고 그 행렬의 대각합과 행렬식을 잡으면, 행렬로 보는 방법에 상관없는 값이 된다. 이것을 축소 대각합과 축소 노름이라 한다. 축소 노름은 곱을 보존하고, 원소가 가역인지를 판정하며, 그 차수 제곱은 왼쪽 곱하기 사상의 행렬식과 같다.
requires: [field, central-simple-algebra, ring-homomorphism, splitting-by-a-finite-extension, base-change-of-an-algebra, determinant-over-a-field, trace-over-a-field, characteristic-polynomial-over-a-field, trace-of-linear-map-over-a-field, matrix-rings-over-division-rings, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-field, determinant-product-and-transpose-over-a-commutative-ring, minimal-polynomial-in-a-finite-dimensional-algebra, determinant-over-a-commutative-ring, quaternion]
proof: full
sources:
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Proposition 1.4, p.5; Proposition and Definition 3.13, p.8–9; Lemma 3.14, p.9; 5절의 Some results about quaternion algebras, p.12"
    checked: original
    note: "출처는 원소를 곱하는 선형사상의 특성다항식이 어떤 다항식의 n제곱과 같다는 것을 보이고 그 다항식을 축소 특성다항식이라 하며, 확대한 행렬대수에서 잡은 특성다항식의 계수가 처음 체에 속한다는 것을 강평탄 하강으로 증명한다. 축소 대각합과 축소 노름은 그 계수이다. 이 항목은 값을 K 의 원소로만 다루고, 값이 k 에서 온다는 것은 진술에 넣지 않는다. 행렬대수의 자기동형이 켤레라는 것을 출처는 행렬단위로 보이고, (1)의 증명은 단순가군이 하나뿐이라는 것으로 보인다. p.12 의 사원수 대수의 노름 N(q)에서 a = b = −1 인 것이 예시 '사원수의 축소 노름'의 식이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "7.1절 Quaternion Algebras and Brauer group, Remark 7.5, p.84–85"
    checked: original
    note: "출처는 사원수의 노름과 대각합이 축소 노름, 축소 대각합이고 2 × 2 행렬대수에서는 행렬식과 행렬의 대각합이라고 적는다. 예시 '사원수의 축소 노름', '행렬대수'와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $A$가 $k$ 위의 [[central-simple-algebra|중심 단순 대수]]라 하자. 체 $K$와 $\eta(1) = 1$인 [[ring-homomorphism|환 준동형]] $\eta : k \to K$가 $A$를 분해한다고 하고, $d = \deg A$라 하자. 분해한다는 말과 차수 $\deg A$는 [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]의 것이고, 스칼라 확대 $A_K$는 [[base-change-of-an-algebra|대수의 스칼라 확대]]의 것이다. $K$-대수의 동형사상 $\varphi : A_K \to M_{d \times d}(K)$를 하나 잡는다. 행렬식 $\det$는 [[determinant-over-a-field|체 위의 행렬식]], 대각합 $\operatorname{tr}$은 [[trace-over-a-field|체 위의 대각합]], 다항식 $\det(M - XI_d)$는 [[characteristic-polynomial-over-a-field|체 위의 특성다항식]]의 것이다. $a \in A$에 대하여 $L_a \in L(A, A)$는 $x$를 $ax$로 보내는 사상이고, 선형사상의 행렬식과 대각합은 체 위의 행렬식의 (6)과 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다.

**축소 대각합과 축소 노름.** $a \in A$에 대하여
$$
\begin{aligned}
\operatorname{trd}(a) &= \operatorname{tr} \varphi(1 \otimes a), \\
\operatorname{nrd}(a) &= \det \varphi(1 \otimes a)
\end{aligned}
$$
로 정한 $K$의 원소를 각각 $a$의 **축소 대각합**(reduced trace), **축소 노름**(reduced norm)이라 한다. (1)에 의해 이 값은 $\varphi$에 상관없다. $K$와 $\eta$는 정해 둔 것으로 한다.

다음이 성립한다. $a, b \in A$이고 $c \in k$이다.

1. ($\varphi$에 상관없다) $\varphi' : A_K \to M_{d \times d}(K)$도 $K$-대수의 동형사상이면, 모든 $w \in A_K$에서 $\varphi'(w) = Q^{-1}\varphi(w)Q$인 가역행렬 $Q \in M_{d \times d}(K)$가 있다. 따라서 $\varphi(1 \otimes a)$의 특성다항식 $\det(\varphi(1 \otimes a) - XI_d)$와 $\operatorname{trd}(a)$, $\operatorname{nrd}(a)$는 $\varphi$에 상관없다.
2. (계산)
   - (i) $\operatorname{trd}(a + b) = \operatorname{trd}(a) + \operatorname{trd}(b)$이고 $\operatorname{trd}(ca) = \eta(c)\operatorname{trd}(a)$이며 $\operatorname{trd}(ab) = \operatorname{trd}(ba)$이다. $\operatorname{trd}(c) = d \cdot \eta(c)$이다.
   - (ii) $\operatorname{nrd}(ab) = \operatorname{nrd}(a)\operatorname{nrd}(b)$이고 $\operatorname{nrd}(ca) = \eta(c)^d \operatorname{nrd}(a)$이며 $\operatorname{nrd}(1) = 1$이다.
3. (가역원) $a$가 $A$의 가역원인 것은 정확히 $\operatorname{nrd}(a) \ne 0$일 때이다. 따라서 $A$가 나눗셈환인 것은 정확히 $0$이 아닌 모든 $a \in A$에서 $\operatorname{nrd}(a) \ne 0$일 때이다.
4. (왼쪽 곱하기와의 관계) $\eta(\det L_a) = \operatorname{nrd}(a)^d$이고 $\eta(\operatorname{tr} L_a) = d \cdot \operatorname{trd}(a)$이다.
5. (체를 더 넓히기) $K'$이 체이고 $\eta' : K \to K'$이 $\eta'(1) = 1$인 환 준동형이면, $K'$과 $\eta' \circ \eta$에 대하여 정한 $a$의 축소 대각합과 축소 노름은 $\eta'(\operatorname{trd}(a))$와 $\eta'(\operatorname{nrd}(a))$이다.
:::

:::english
Let $k$ be a field and $A$ a central simple algebra over $k$. Suppose that a field $K$ with a ring homomorphism $\eta : k \to K$, $\eta(1) = 1$, splits $A$, and put $d = \deg A$. Splitting, the degree $\deg A$ and the base change $A_K$ are those of the preceding entries. Choose an isomorphism of $K$-algebras $\varphi : A_K \to M_{d \times d}(K)$. The determinant $\det$, the trace $\operatorname{tr}$ and the polynomial $\det(M - XI_d)$ are those of the corresponding entries over a field. For $a \in A$ the map $L_a \in L(A, A)$ sends $x$ to $ax$, and determinants and traces of linear maps are those of the corresponding entries.

**Reduced trace and reduced norm.** For $a \in A$ the elements
$$
\begin{aligned}
\operatorname{trd}(a) &= \operatorname{tr} \varphi(1 \otimes a), \\
\operatorname{nrd}(a) &= \det \varphi(1 \otimes a)
\end{aligned}
$$
of $K$ are called the **reduced trace** and the **reduced norm** of $a$. By (1) they do not depend on $\varphi$. The field $K$ and the map $\eta$ are fixed.

The following hold, where $a, b \in A$ and $c \in k$.

1. (Independence of $\varphi$) If $\varphi' : A_K \to M_{d \times d}(K)$ is also an isomorphism of $K$-algebras, there is an invertible matrix $Q \in M_{d \times d}(K)$ with $\varphi'(w) = Q^{-1}\varphi(w)Q$ for all $w \in A_K$. Hence the characteristic polynomial $\det(\varphi(1 \otimes a) - XI_d)$ of $\varphi(1 \otimes a)$ and the values $\operatorname{trd}(a)$, $\operatorname{nrd}(a)$ do not depend on $\varphi$.
2. (Rules)
   - (i) $\operatorname{trd}(a + b) = \operatorname{trd}(a) + \operatorname{trd}(b)$, $\operatorname{trd}(ca) = \eta(c)\operatorname{trd}(a)$ and $\operatorname{trd}(ab) = \operatorname{trd}(ba)$. Moreover $\operatorname{trd}(c) = d \cdot \eta(c)$.
   - (ii) $\operatorname{nrd}(ab) = \operatorname{nrd}(a)\operatorname{nrd}(b)$, $\operatorname{nrd}(ca) = \eta(c)^d \operatorname{nrd}(a)$ and $\operatorname{nrd}(1) = 1$.
3. (Units) The element $a$ is a unit of $A$ exactly when $\operatorname{nrd}(a) \ne 0$. Hence $A$ is a division ring exactly when $\operatorname{nrd}(a) \ne 0$ for all nonzero $a \in A$.
4. (Relation with left multiplication) $\eta(\det L_a) = \operatorname{nrd}(a)^d$ and $\eta(\operatorname{tr} L_a) = d \cdot \operatorname{trd}(a)$.
5. (Enlarging the field) If $K'$ is a field and $\eta' : K \to K'$ a ring homomorphism with $\eta'(1) = 1$, then the reduced trace and reduced norm of $a$ defined by $K'$ and $\eta' \circ \eta$ are $\eta'(\operatorname{trd}(a))$ and $\eta'(\operatorname{nrd}(a))$.
:::

## 직관

행렬이 가역인지는 행렬식이 $0$인지로 압니다. 중심 단순 대수의 원소도 넓은 체에서 보면 행렬이므로 행렬식을 가질 수 있습니다. 다만 행렬로 보는 방법이 여러 가지이므로 값이 그 방법에 상관없는지 확인해야 합니다. 두 방법은 기저를 바꾼 것만큼만 다르고, 행렬식과 대각합은 기저를 바꾸어도 그대로입니다.

체를 넓히지 않고도 $a$를 왼쪽에서 곱하는 사상 $L_a$의 행렬식을 쓸 수 있습니다. 그러나 이것은 크기가 $d^2$인 행렬의 행렬식이고, $M_{d \times d}(K)$에서 보면 같은 $d \times d$ 행렬이 대각선에 $d$번 놓인 것입니다. 그래서 $\det L_a$는 축소 노름의 $d$제곱입니다. "축소"라는 말은 되풀이된 $d$개를 하나로 줄였다는 뜻으로 읽을 수 있습니다.

## 증명

:::idea
$M_{d \times d}(K)$의 자기동형사상 $\sigma$로 $K^d$의 스칼라배를 비틀어도 단순가군이다. 행렬대수의 단순가군은 $K^d$ 하나뿐이므로 비튼 가군은 처음 것과 동형이고, 그 동형사상의 행렬이 $\sigma$를 켤레로 나타낸다.
:::

:::hint
(4)에서는 $M_{d \times d}(K)$의 기저를 열마다 묶어 $E_{1,1}, E_{2,1}, \dots, E_{d,1}, E_{1,2}, \dots$의 순서로 놓는다.
:::

:::proof
**1의 증명.** $R = M_{d \times d}(K)$라 하고 $\sigma = \varphi' \circ \varphi^{-1} : R \to R$로 두면 $\sigma$는 $K$-대수의 동형사상이다. 왼쪽 $R$-가군 $K^d$를 $V$라 하고, 같은 덧셈군에 $M \in R$과 $x$의 스칼라배를 $\sigma(M)x$로 정한 왼쪽 $R$-가군을 $V'$이라 하자. $\sigma$가 전사이므로 $V$와 $V'$의 부분가군은 같다. [[matrix-rings-over-division-rings|나눗셈환 위의 행렬환]]의 (1)의 (i)에 의해 $V$는 단순가군이므로 $V'$도 단순가군이고, 같은 항목의 (1)의 (iii)에 의해 동형사상 $g : V \to V'$이 있다. 곧 $g$는 전단사이고 덧셈을 보존하며 모든 $M \in R$, $x \in K^d$에서 $g(Mx) = \sigma(M)g(x)$이다. $s \in K$이면 $\sigma(sI_d) = sI_d$이므로 $g(sx) = sg(x)$이다. 따라서 $g$는 $K$-선형사상이고 어떤 가역행렬 $P \in R$에 대하여 $g(x) = Px$이다([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (4), [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (2)). 모든 $x$에서 $PMx = \sigma(M)Px$이므로 $\sigma(M) = PMP^{-1}$이다. $Q = P^{-1}$로 두면 $\varphi'(w) = \sigma(\varphi(w)) = Q^{-1}\varphi(w)Q$이다.

$M = \varphi(1 \otimes a)$라 하면 $M_{d \times d}(K[X])$에서 $Q^{-1}MQ - XI_d = Q^{-1}(M - XI_d)Q$이므로, [[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (6)에 의해 두 특성다항식이 같다. 행렬식과 대각합은 체 위의 행렬식의 (3)과 체 위의 대각합의 (4)에 의해 같다.

**2의 증명.** $a$를 $\varphi(1 \otimes a)$로 보내는 함수는 환 준동형이고 $1$을 $I_d$로, $ca$를 $\eta(c)\varphi(1 \otimes a)$로 보낸다. (i)은 체 위의 대각합의 (1), (2), (3)에서, (ii)는 체 위의 행렬식의 (3)과 $\det(\eta(c)I_d) = \eta(c)^d$에서 나온다.

**3의 증명.** $a$가 가역원이면 (2)에 의해 $\operatorname{nrd}(a)\operatorname{nrd}(a^{-1}) = \operatorname{nrd}(1) = 1$이므로 $\operatorname{nrd}(a) \ne 0$이다. $a$가 가역원이 아니면 [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 (4)의 (i)에 의해 $ax = 0$이고 $x \ne 0$인 $x \in A$가 있다. 대수의 스칼라 확대의 (1)의 (ii)에 의해 $1 \otimes x \ne 0$이므로 $\varphi(1 \otimes a)\varphi(1 \otimes x) = O$이고 $\varphi(1 \otimes x) \ne O$이다. 따라서 $\varphi(1 \otimes a)$는 가역이 아니고 체 위의 행렬식의 (4)에 의해 $\operatorname{nrd}(a) = 0$이다. 둘째 문장은 나눗셈환의 정의이다.

**4의 증명.** $a_1, \dots, a_n$을 $A$의 기저라 하고($n = d^2$) 이 기저에 관한 $L_a$의 행렬을 $H$라 하자. $aa_j = \sum_i h_{i,j}a_i$이므로 $(1 \otimes a)(1 \otimes a_j) = \sum_i \eta(h_{i,j})(1 \otimes a_i)$이다. 곧 $A_K$에서 $1 \otimes a$를 왼쪽에서 곱하는 사상 $T$의 행렬은 기저 $1 \otimes a_1, \dots, 1 \otimes a_n$에 관하여 $\eta(H)$이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)와 체 위의 대각합의 (5)에 의해 $\det T = \eta(\det L_a)$이고 $\operatorname{tr} T = \eta(\operatorname{tr} L_a)$이다.

$T$를 다른 기저로 계산하자. $M = \varphi(1 \otimes a)$라 하고, $1 \le i, j \le d$일 때 $(j - 1)d + i$번째 항이 $\varphi^{-1}(E_{i,j})$인 $A_K$의 기저를 잡는다. $ME_{i,j} = \sum_{l=1}^{d} m_{l,i}E_{l,j}$이므로 이 기저에 관한 $T$의 행렬은 대각선에 $M$이 $d$번 놓이고 나머지 성분이 $0$인 행렬이다. 가환환 위의 행렬식의 곱과 전치의 (8)을 되풀이하여 쓰면 그 행렬식은 $(\det M)^d$이고, 대각합은 $d \cdot \operatorname{tr} M$이다.

**5의 증명.** $\varphi$의 스칼라 확대와 대수의 스칼라 확대의 (2)의 (v), (iii)의 동형사상을 합성하면
$$
\begin{aligned}
A_{K'} &\cong (A_K)_{K'} \cong M_{d \times d}(K)_{K'} \\
&\cong M_{d \times d}(K')
\end{aligned}
$$
이고, 이 $K'$-대수의 동형사상은 $1 \otimes a$를 $\eta'(\varphi(1 \otimes a))$로 보낸다. 가환환 위의 행렬식의 (4)와 체 위의 대각합의 (5)에 의해 그 행렬식과 대각합은 $\eta'(\operatorname{nrd}(a))$와 $\eta'(\operatorname{trd}(a))$이다.
:::

## 예시와 반례

:::example[사원수의 축소 노름]
[[quaternion|사원수]] $q = t\mathbf{1} + v_1\mathbf{i} + v_2\mathbf{j} + v_3\mathbf{k}$는 그 자체가 $2 \times 2$ 복소 행렬이고, $s \otimes q$를 $sq$로 보내는 함수는 $\mathbb{C}$-대수의 동형사상 $\mathbf{H}_{\mathbb{C}} \to M_{2 \times 2}(\mathbb{C})$입니다. 그래서
$$
\begin{aligned}
\operatorname{trd}(q) &= \operatorname{tr} q = 2t, \\
\operatorname{nrd}(q) &= \det q \\
&= t^2 + v_1^2 + v_2^2 + v_3^2
\end{aligned}
$$
입니다. 축소 노름은 절댓값의 제곱이고, $q \ne 0$이면 $0$이 아닙니다. (3)으로 $\mathbf{H}$가 나눗셈환이라는 것을 다시 확인할 수 있습니다. (4)에 의해 $\mathbf{H}$에서 $q$를 왼쪽에서 곱하는 사상의 행렬식은 $\operatorname{nrd}(q)^2$이고 대각합은 $4t$입니다.
:::

:::example[행렬대수]
$A = M_{d \times d}(k)$이고 $K = k$, $\eta = i_k$이면 $\operatorname{trd}$와 $\operatorname{nrd}$는 보통의 대각합과 행렬식입니다. $a$를 왼쪽에서 곱하는 사상의 행렬식은 $(\det a)^d$입니다. 예를 들어 $d = 2$이고 $a = \operatorname{diag}(2, 3)$이면 $\det L_a = 2 \cdot 2 \cdot 3 \cdot 3 = 36 = 6^2$입니다($k = \mathbb{Q}$).
:::

:::counterexample[축소 대각합이 $0$이어도 원소는 가역일 수 있다]
$\operatorname{trd}(\mathbf{i}) = 0$이지만 $\mathbf{i}$는 가역원입니다. 가역인지를 판정하는 것은 축소 노름입니다. 또 축소 노름은 덧셈을 보존하지 않습니다. $\operatorname{nrd}(\mathbf{1} + \mathbf{1}) = 4$이고 $\operatorname{nrd}(\mathbf{1}) + \operatorname{nrd}(\mathbf{1}) = 2$입니다.
:::

## 확인 질문

:::check[$a \in A$이고 $u$가 $A$의 가역원이면 $uau^{-1}$과 $a$의 축소 노름은 같은가?]
같습니다. (2)의 (ii)에 의해 $\operatorname{nrd}(uau^{-1}) = \operatorname{nrd}(u)\operatorname{nrd}(a)\operatorname{nrd}(u)^{-1} = \operatorname{nrd}(a)$입니다. 축소 대각합도 $\operatorname{trd}((ua)u^{-1}) = \operatorname{trd}(u^{-1}(ua)) = \operatorname{trd}(a)$로 같습니다.
:::

:::check[$a \in A$가 $aa = 0$을 만족하면 $\operatorname{trd}(a)$와 $\operatorname{nrd}(a)$는 얼마인가?]
둘 다 $0$입니다. $M = \varphi(1 \otimes a)$는 $MM = O$이므로 $(\det M)^2 = 0$이고 $\det M = 0$입니다. 대각합은, $\operatorname{Ran} T_M \subseteq \operatorname{Ker} T_M$이므로 $\operatorname{Ker} T_M$의 기저를 $K^d$의 기저로 늘리면 $T_M$의 행렬의 대각성분이 모두 $0$이 되어 $0$입니다.
:::
