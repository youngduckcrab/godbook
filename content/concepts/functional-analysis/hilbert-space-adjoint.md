---
title: 힐베르트 공간 사이의 수반작용소
title_en: Hilbert Space Adjoint of an Operator
aliases: [수반작용소, 수반 작용소, 힐베르트 공간의 수반, 켤레작용소, Hilbert space adjoint, adjoint operator]
kind: definition
field: functional-analysis
msc: ["47A05", "46C05", "47B02"]
level: undergrad
summary: 힐베르트 공간 사이의 유계 작용소를 내적의 다른 자리로 옮긴 작용소를 수반작용소로 정의한다. 하나 있고 유계임을 리스 표현 정리로 보이고, 계산 법칙과 노름의 등식, 핵과 상의 관계, 불변 부분공간의 직교 여공간을 증명한다. 유한차원에서는 선형대수의 수반사상과 같다.
requires: [normed-space, hilbert-space, bounded-linear-operator, space-of-bounded-operators, riesz-representation-in-hilbert-space, orthogonal-decomposition-of-a-hilbert-space, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, invariant-subspace-over-a-field, dense-subset, interior-and-closure, adjoint-map, complex-adjoint-map, conjugate-transpose, transpose, adjugate-matrix, operators-on-sequence-spaces, lp-space-on-a-set, finitely-supported-and-null-functions]
sources:
  - ref: arcozzi-functional-analysis
    loc: "2.1.4 F. Riesz representation in Hilbert spaces, Exercise 2.8 (p.45); 3.9.1 Basic properties of the adjoint, 식 (3.9.1) (p.84), Theorem 3.20 과 증명 (pp.85–86); 3.9.2 Spectrum and adjoint, Proposition 3.10 의 증명 (p.87); 6.1.1 의 밀기 작용소의 예 (p.136); 6.1.3 의 Lemma 6.1 (p.139)"
    checked: original
    note: "3.9.1 은 한 힐베르트 공간 위의 작용소 T ∈ L(H) 의 수반을 식 (3.9.1)로 정하고, Exercise 2.8 은 두 힐베르트 공간 사이의 작용소의 수반을 같은 식으로 정한다. Theorem 3.20 의 (i)이 (2)의 (iii), (iii)이 (2)의 (ii), (ii)와 (vi)이 (3), (iv)가 (6)이다. (v)의 약한 작용소 위상에 관한 말은 이 항목이 다루지 않는다. 출처의 내적은 둘째 자리에 대하여 선형이다. (4)의 핵과 상의 관계는 Proposition 3.10 의 증명이 λI − T 와 그 수반에 대하여 쓴다. Lemma 6.1 의 (iii)은 L²(ν) 위의 곱셈 작용소의 수반을 적고, p.136 은 ℓ²(ℕ) 위의 밀기 작용소의 수반을 적는다. 둘은 (8)과 같은 종류의 작용소이다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "7절 Bounded Operators, 7.0.2 Corollary, 7.0.3 (p.30), 7.0.4 (p.31), 7.1.8 (p.33)"
    checked: original
    note: "7.0.2 가 (1)이고, 출처는 리스 표현 정리의 따름정리로 적는다. 7.1.8 은 두 힐베르트 공간 사이의 작용소에도 수반을 같은 방법으로 정할 수 있다고 적는다. 7.0.4 는 코시 완비이지만 출처의 뜻의 힐베르트 공간이 아닌 공간 H₀ 위에서 수반이 없는 계수 1 의 작용소를 든다. 반례 '수반작용소가 없는 완비 아닌 정의역의 작용소'은 유한 개의 점 밖에서 0 인 함수의 공간에서 같은 꼴의 작용소를 쓴다. 예시 '계수가 1 인 작용소'의 T 도 같은 꼴이다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/InnerProductSpace/Adjoint.lean, adjoint_inner_left :118, adjoint_adjoint :127, adjoint_comp :133, eq_adjoint_iff :158, orthogonal_ker :184, orthogonal_range :194, ker_adjoint_comp_self :224, norm_adjoint_comp_self :276, InnerProductSpace.adjoint_rankOne :326, orthogonal_mem_invtSubmodule :470, mem_invtSubmodule_adjoint_iff :477, toEuclideanLin_conjTranspose_eq_adjoint :1040"
    checked: original
    note: "파일의 작용소는 힐베르트 공간 사이의 연속 선형사상이다. orthogonal_ker 와 orthogonal_range 가 (4), orthogonal_mem_invtSubmodule 과 mem_invtSubmodule_adjoint_iff 가 (5)이다. (3)의 T*T 의 노름은 norm_adjoint_comp_self 이다. adjoint_rankOne 은 두 벡터로 정한 계수 1 인 작용소의 수반이 두 벡터를 바꾼 것이라는 식이고, 예시 '계수가 1 인 작용소'와 같다."
  - ref: treil-linear-algebra-done-wrong
    loc: "Chapter 5, §5. Adjoint of a linear transformation. Fundamental subspaces revisited., 5.1.1 Uniqueness of the adjoint. (p.142), 5.1.2 Adjoint transformation in abstract setting., 5.1.3 Useful formulas. (p.143), Theorem 5.1 (pp.143–144), Exercise 5.3 (p.145); Chapter 5, §4. Least square solution. Formula for the orthogonal projection, Theorem 4.1 (p.138)"
    checked: original
    note: "출처의 공간은 유한차원이고 내적은 이 항목처럼 첫째 자리에 대하여 선형이다. 5.1.2 는 이 항목과 같은 등식으로 수반을 정하고, 존재는 정규직교 기저에 관한 행렬의 켤레전치로 보인다. 5.1.1 이 (1)의 유일성, 5.1.3 의 식들이 (2)에 해당한다. Theorem 5.1 은 핵과 상의 네 관계로 (4)의 (i)과 (ii)에서 폐포를 뺀 꼴이다. Theorem 4.1 과 Exercise 5.3 은 Ker A = Ker(A*A) 로 (4)의 (iii)이고, 출처의 힌트의 식 ‖Ax‖² = (A*Ax, x) 도 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이고, $H$, $H_0$, $H_1$, $H_2$는 $\mathbb{K}$ 위의 [[hilbert-space|힐베르트 공간]]이다. $\mathscr{L}(H_1, H_2)$와 $\mathscr{L}(H)$, 합성 $ST$, 거듭제곱 $T^k$는 [[space-of-bounded-operators|유계 작용소의 공간]], $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 것이다. 핵 $\operatorname{Ker}$와 상 $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 영사상 $o$와 항등함수 $i_H$, 행렬이 정하는 사상 $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], $T$-불변은 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 것이다. 직교 여공간 $S^\perp$는 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]에서처럼 쓰고, $\overline{E}$는 $E$의 폐포이다.

**수반작용소.** $T \in \mathscr{L}(H_1, H_2)$라 하자. 함수 $S : H_2 \to H_1$이 $T$의 **수반작용소**(adjoint operator)인 것은 정확히 모든 $x \in H_1$과 $y \in H_2$에서
$$
\langle Tx, y \rangle = \langle x, Sy \rangle
$$
일 때이다. 왼쪽은 $H_2$의 내적이고 오른쪽은 $H_1$의 내적이다. 아래 (1)에 의해 $T$의 수반작용소는 정확히 하나 있고, 그것을 $T^*$로 쓴다.

다음이 성립한다. $T, T' \in \mathscr{L}(H_1, H_2)$, $R \in \mathscr{L}(H_0, H_1)$, $\alpha \in \mathbb{K}$이다.

1. (존재와 유일성) $T$의 수반작용소는 정확히 하나 있고 $T^* \in \mathscr{L}(H_2, H_1)$이다. $T^*y$는 $x$를 $\langle Tx, y \rangle$로 보내는 유계 범함수 $H_1 \to \mathbb{K}$를 나타내는 벡터이다([[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (2)의 뜻). 또 모든 $x$, $y$에서 $\langle T^*y, x \rangle = \langle y, Tx \rangle$이다.
2. (계산 법칙)
   - (i) $(T + T')^* = T^* + T'^*$이고 $(\alpha T)^* = \overline{\alpha}\, T^*$이다.
   - (ii) $(TR)^* = R^* T^*$이다.
   - (iii) $(T^*)^* = T$이다.
   - (iv) $i_H^* = i_H$이고 $o^* = o$이다. $T \in \mathscr{L}(H)$이고 $\lambda \in \mathbb{K}$이면 $(\lambda i_H - T)^* = \overline{\lambda}\, i_H - T^*$이고, $0$ 이상인 모든 정수 $k$에서 $(T^k)^* = (T^*)^k$이다.
3. (노름) $\lVert T^* \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}$이고 $\lVert T^*T \rVert_{\mathrm{op}} = \lVert TT^* \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}^2$이다. 따라서 $T$를 $T^*$로 보내는 사상은 거리를 보존하고, $\mathscr{L}(H_1, H_2)$에서 $(T_n)$이 $T$로 수렴하면 $(T_n^*)$은 $T^*$로 수렴한다.
4. (핵과 상)
   - (i) $\operatorname{Ker} T^* = (\operatorname{Ran} T)^\perp$이고 $\operatorname{Ker} T = (\operatorname{Ran} T^*)^\perp$이다.
   - (ii) $\overline{\operatorname{Ran} T} = (\operatorname{Ker} T^*)^\perp$이고 $\overline{\operatorname{Ran} T^*} = (\operatorname{Ker} T)^\perp$이다. 특히 $\operatorname{Ran} T$가 $H_2$에서 [[dense-subset|조밀]]한 것은 정확히 $T^*$가 단사일 때이다.
   - (iii) $\operatorname{Ker}(T^*T) = \operatorname{Ker} T$이다.
5. (불변 부분공간) $T \in \mathscr{L}(H)$이고 $M$이 $H$의 $T$-불변 부분공간이면 $M^\perp$는 $T^*$-불변이다. $M$이 닫힌 부분공간이고 $M^\perp$가 $T^*$-불변이면 $M$은 $T$-불변이다.
6. (역) $T$가 전단사이고 $T^{-1} \in \mathscr{L}(H_2, H_1)$이면, $T^*$도 전단사이고 그 역함수는 유계 작용소이며 $(T^*)^{-1} = (T^{-1})^*$이다.
7. (유한차원에서의 일치) $H_1$, $H_2$가 유한차원이면 $T^*$는 $\mathbb{K} = \mathbb{R}$일 때 [[adjoint-map|수반사상]]의 것과 같고 $\mathbb{K} = \mathbb{C}$일 때 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]]의 것과 같다. 따라서 $m$, $n$이 자연수이고 $A$가 성분이 $\mathbb{K}$의 원소인 $m \times n$ 행렬이면, 표준내적을 준 $\mathbb{K}^n$, $\mathbb{K}^m$ 사이의 사상 $T_A$의 수반작용소는 $\mathbb{K} = \mathbb{R}$일 때 [[transpose|전치행렬]]의 $T_{A^T}$, $\mathbb{K} = \mathbb{C}$일 때 [[conjugate-transpose|켤레전치]]의 $T_{A^*}$이다.
8. (곱셈 작용소와 밀기 작용소) [[operators-on-sequence-spaces|수열공간의 곱셈 작용소와 밀기 작용소]]의 작용소를 $p = 2$에서 생각하자. $I$가 집합이고 $a \in \ell^\infty(I)$이면 $\mathsf{M}_a^* = \mathsf{M}_{\overline{a}}$이다. $\mathsf{S}_{+}^* = \mathsf{S}_{-}$이고 $\mathsf{S}_{-}^* = \mathsf{S}_{+}$이다.

수반작용소는 유한차원의 수반사상을 넓힌 것이다. 정사각행렬의 [[adjugate-matrix|수반행렬]] $\operatorname{adj} A$는 이름만 비슷한 다른 것이다.
:::

:::english
The convention on scalars $\mathbb{K}$ is as in the entry on normed spaces, and $H$, $H_0$, $H_1$, $H_2$ are Hilbert spaces over $\mathbb{K}$. $\mathscr{L}(H_1, H_2)$ and $\mathscr{L}(H)$, the composition $ST$ and the powers $T^k$ are as in the entry on the space of bounded operators, and $\lVert \cdot \rVert_{\mathrm{op}}$ is as in the entry on bounded operators and the operator norm. The kernel $\operatorname{Ker}$ and the range $\operatorname{Ran}$ are as in the entry on linear maps over a field, the zero map $o$, the identity function $i_H$ and the map $T_A$ determined by a matrix are as in the entry on matrices and linear maps over a field, and $T$-invariance is as in the entry on invariant subspaces over a field. The orthogonal complement $S^\perp$ is used as in the entry on orthogonal decomposition of a Hilbert space, and $\overline{E}$ is the closure of $E$.

**Adjoint operators.** Let $T \in \mathscr{L}(H_1, H_2)$. A function $S : H_2 \to H_1$ is an **adjoint operator** of $T$ exactly when
$$
\langle Tx, y \rangle = \langle x, Sy \rangle
$$
for all $x \in H_1$ and $y \in H_2$. The left side is the inner product of $H_2$ and the right side is that of $H_1$. By (1) below, $T$ has exactly one adjoint operator, and we write it as $T^*$.

The following hold. Here $T, T' \in \mathscr{L}(H_1, H_2)$, $R \in \mathscr{L}(H_0, H_1)$ and $\alpha \in \mathbb{K}$.

1. (Existence and uniqueness) $T$ has exactly one adjoint operator, and $T^* \in \mathscr{L}(H_2, H_1)$. The vector $T^*y$ represents the bounded functional $H_1 \to \mathbb{K}$ sending $x$ to $\langle Tx, y \rangle$ (in the sense of (2) of the entry on the Riesz representation theorem in Hilbert space). Moreover $\langle T^*y, x \rangle = \langle y, Tx \rangle$ for all $x$, $y$.
2. (Rules of calculation)
   - (i) $(T + T')^* = T^* + T'^*$ and $(\alpha T)^* = \overline{\alpha}\, T^*$.
   - (ii) $(TR)^* = R^* T^*$.
   - (iii) $(T^*)^* = T$.
   - (iv) $i_H^* = i_H$ and $o^* = o$. If $T \in \mathscr{L}(H)$ and $\lambda \in \mathbb{K}$, then $(\lambda i_H - T)^* = \overline{\lambda}\, i_H - T^*$, and $(T^k)^* = (T^*)^k$ for every integer $k \ge 0$.
3. (Norms) $\lVert T^* \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}$ and $\lVert T^*T \rVert_{\mathrm{op}} = \lVert TT^* \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}^2$. Hence the map sending $T$ to $T^*$ preserves distances, and if $(T_n)$ converges to $T$ in $\mathscr{L}(H_1, H_2)$, then $(T_n^*)$ converges to $T^*$.
4. (Kernels and ranges)
   - (i) $\operatorname{Ker} T^* = (\operatorname{Ran} T)^\perp$ and $\operatorname{Ker} T = (\operatorname{Ran} T^*)^\perp$.
   - (ii) $\overline{\operatorname{Ran} T} = (\operatorname{Ker} T^*)^\perp$ and $\overline{\operatorname{Ran} T^*} = (\operatorname{Ker} T)^\perp$. In particular, $\operatorname{Ran} T$ is dense in $H_2$ exactly when $T^*$ is injective.
   - (iii) $\operatorname{Ker}(T^*T) = \operatorname{Ker} T$.
5. (Invariant subspaces) If $T \in \mathscr{L}(H)$ and $M$ is a $T$-invariant subspace of $H$, then $M^\perp$ is $T^*$-invariant. If $M$ is a closed subspace and $M^\perp$ is $T^*$-invariant, then $M$ is $T$-invariant.
6. (Inverses) If $T$ is a bijection and $T^{-1} \in \mathscr{L}(H_2, H_1)$, then $T^*$ is also a bijection, its inverse is a bounded operator, and $(T^*)^{-1} = (T^{-1})^*$.
7. (Agreement in finite dimension) If $H_1$ and $H_2$ are finite-dimensional, then $T^*$ is the one of the entry on the adjoint of a linear map when $\mathbb{K} = \mathbb{R}$, and the one of the entry on adjoints between complex inner product spaces when $\mathbb{K} = \mathbb{C}$. Hence, if $m$, $n$ are natural numbers and $A$ is an $m \times n$ matrix with entries in $\mathbb{K}$, the adjoint operator of the map $T_A$ between $\mathbb{K}^n$ and $\mathbb{K}^m$ with their standard inner products is $T_{A^T}$, with the transpose, when $\mathbb{K} = \mathbb{R}$, and $T_{A^*}$, with the conjugate transpose, when $\mathbb{K} = \mathbb{C}$.
8. (Multiplication and shift operators) Consider the operators of the entry on multiplication and shift operators on sequence spaces with $p = 2$. If $I$ is a set and $a \in \ell^\infty(I)$, then $\mathsf{M}_a^* = \mathsf{M}_{\overline{a}}$. Moreover $\mathsf{S}_{+}^* = \mathsf{S}_{-}$ and $\mathsf{S}_{-}^* = \mathsf{S}_{+}$.

The adjoint operator extends the adjoint of a linear map in finite dimension. The adjugate $\operatorname{adj} A$ of a square matrix, whose Korean name is similar, is a different object.
:::

## 직관

행렬 $A$를 내적의 왼쪽에서 오른쪽으로 옮기면 전치행렬이 됩니다. 수반작용소는 이 일을 행렬 없이 하는 방법입니다. $y$를 고정하고 "$Tx$가 $y$ 쪽으로 얼마나 가는가"를 $x$의 함수로 보면 유계 범함수 하나가 생깁니다. 리스 표현 정리는 이 범함수가 $H_1$의 벡터 하나와의 내적이라고 말하고, 그 벡터가 $T^*y$입니다.

수반작용소가 있으면 $T$에 관한 질문을 $T^*$에 관한 질문으로 바꿀 수 있습니다. $T$의 상이 얼마나 넓은지는 바로 보기 어렵지만, 상에 직교하는 방향은 $T^*$가 $0$으로 보내는 방향과 같으므로 핵 하나만 계산하면 됩니다. 다만 핵이 알려 주는 것은 상 자체가 아니라 상의 폐포입니다. 유한차원에서는 부분공간이 늘 닫혀 있어서 이 차이가 드러나지 않습니다.

## 증명

:::idea
$T^*y$는 유계 범함수 하나를 나타내는 벡터이다. 나머지는 거의 모두 "모든 벡터와의 내적이 같으면 두 벡터는 같다"에서 나온다. 노름의 등식은 $\lVert Tx \rVert^2 = \langle T^*Tx, x \rangle$에서, 핵과 상의 관계는 정의를 그대로 읽어서 얻는다.
:::

:::hint
$T^*$의 노름을 어림할 때는 $|\langle T^*y, x \rangle| = |\langle y, Tx \rangle|$에 코시–슈바르츠 부등식을 쓰라.
:::

:::hint
$y$가 $\operatorname{Ran} T$에 직교한다는 말을 $T^*$로 옮겨 적어 보라.
:::

:::proof
$H_1$의 두 벡터 $u$, $u'$이 모든 $x \in H_1$에서 $\langle x, u \rangle = \langle x, u' \rangle$이면 $u = u'$이다([[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (1)). 이것을 아래에서 '같음의 판정'이라 부른다.

**(1).** $y \in H_2$를 고정하자. $x$를 $\langle Tx, y \rangle$로 보내는 함수는 선형이고, 코시–슈바르츠 부등식([[hilbert-space|힐베르트 공간]]의 (6))에 의해 그 절댓값은 $\lVert T \rVert_{\mathrm{op}} \lVert y \rVert\, \lVert x \rVert$ 이하이다. 따라서 유계 범함수이고, 리스 표현 정리의 (2)에 의해 이것을 나타내는 벡터가 정확히 하나 있다. $y$를 그 벡터로 보내는 함수를 $S$라 하면 $S$는 $T$의 수반작용소이다. $S'$도 수반작용소이면 모든 $x$, $y$에서 $\langle x, Sy \rangle = \langle x, S'y \rangle$이므로 같음의 판정에 의해 $S = S'$이다.

$y, y' \in H_2$이고 $\beta \in \mathbb{K}$이면 모든 $x$에서
$$
\begin{aligned}
&\langle x, S(\beta y + y') \rangle \\
&\quad = \overline{\beta}\, \langle Tx, y \rangle + \langle Tx, y' \rangle \\
&\quad = \langle x, \beta Sy + Sy' \rangle
\end{aligned}
$$
이므로 같음의 판정에 의해 $S$는 선형이다. 정의의 등식의 양변에 켤레를 취하면 $\langle Sy, x \rangle = \langle y, Tx \rangle$이다. 그러므로 $|\langle Sy, x \rangle| \le \lVert T \rVert_{\mathrm{op}} \lVert y \rVert\, \lVert x \rVert$이고, 힐베르트 공간의 (7)에 의해 $S$는 유계 작용소이며 $\lVert T^* \rVert_{\mathrm{op}} \le \lVert T \rVert_{\mathrm{op}}$이다.

**(2).** (i) $\langle (T + T')x, y \rangle = \langle x, T^*y + T'^*y \rangle$이고 $\langle \alpha Tx, y \rangle = \alpha \langle x, T^*y \rangle = \langle x, \overline{\alpha}\, T^*y \rangle$이므로 유일성에서 나온다. (ii) $x \in H_0$과 $y \in H_2$에서 $\langle TRx, y \rangle = \langle Rx, T^*y \rangle = \langle x, R^*T^*y \rangle$이다. (iii) (1)의 마지막 등식 $\langle T^*y, x \rangle = \langle y, Tx \rangle$는 $T$가 $T^*$의 수반작용소라는 말이다. (iv) 처음 둘은 정의에서 바로 나오고, 셋째는 (i)과 $i_H^* = i_H$에서 나온다. 거듭제곱은 $k$에 대한 귀납으로 보인다. $k = 0$이면 $i_H^* = i_H$이다. $k$에서 성립하면 (ii)에 의해 $(T^{k+1})^* = (T^kT)^* = T^*(T^*)^k = (T^*)^{k+1}$이다. 마지막 등호는 유계 작용소의 공간의 (2)의 (iv)이다.

**(3).** (1)의 증명에서 얻은 $\lVert T^* \rVert_{\mathrm{op}} \le \lVert T \rVert_{\mathrm{op}}$를 $T^*$에 쓰고 (2)의 (iii)을 쓰면 $\lVert T \rVert_{\mathrm{op}} \le \lVert T^* \rVert_{\mathrm{op}}$이므로 첫 등식이 성립한다. 따라서 $\lVert T^*T \rVert_{\mathrm{op}} \le \lVert T^* \rVert_{\mathrm{op}} \lVert T \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}^2$이다. 거꾸로 $\lVert x \rVert \le 1$이면
$$
\begin{aligned}
\lVert Tx \rVert^2 &= \langle Tx, Tx \rangle \\
&= \langle x, T^*Tx \rangle \\
&\le \lVert T^*T \rVert_{\mathrm{op}}
\end{aligned}
$$
이므로 $\lVert T \rVert_{\mathrm{op}}^2 \le \lVert T^*T \rVert_{\mathrm{op}}$이다. $T^*$에 이 결과를 쓰면 $\lVert TT^* \rVert_{\mathrm{op}} = \lVert T^* \rVert_{\mathrm{op}}^2 = \lVert T \rVert_{\mathrm{op}}^2$이다. (2)의 (i)에 의해 $T^* - T'^* = (T - T')^*$이므로 $\lVert T^* - T'^* \rVert_{\mathrm{op}} = \lVert T - T' \rVert_{\mathrm{op}}$이고, 나머지가 나온다.

**(4).** (i) $y \in (\operatorname{Ran} T)^\perp$인 것은 정확히 모든 $x$에서 $\langle y, Tx \rangle = 0$, 곧 $\langle T^*y, x \rangle = 0$일 때이고, 이것은 $T^*y = 0$과 같은 말이다. 둘째 등식은 첫째를 $T^*$에 쓴 것이다. (ii) $\operatorname{Ran} T$는 부분공간이므로 자기 자신의 생성이고, 힐베르트 공간의 직교분해의 (4)에 의해 $((\operatorname{Ran} T)^\perp)^\perp = \overline{\operatorname{Ran} T}$이다. (i)을 넣으면 첫 등식이고, $T^*$에 쓰면 둘째 등식이다. 직교분해의 (5)에 의해 $\operatorname{Ran} T$가 조밀한 것은 정확히 $(\operatorname{Ran} T)^\perp = \operatorname{Ker} T^* = \{0\}$일 때이다. (iii) $Tx = 0$이면 $T^*Tx = 0$이다. $T^*Tx = 0$이면 $\lVert Tx \rVert^2 = \langle x, T^*Tx \rangle = 0$이다.

**(5).** $z \in M^\perp$이고 $x \in M$이면 $Tx \in M$이므로 $\langle T^*z, x \rangle = \langle z, Tx \rangle = 0$이다. 따라서 $T^*z \in M^\perp$이다. $M$이 닫혀 있고 $M^\perp$가 $T^*$-불변이면, 방금 보인 것을 $T^*$와 $M^\perp$에 써서 $(M^\perp)^\perp$는 $(T^*)^* = T$에 대하여 불변이다. 직교분해의 (2)에 의해 $(M^\perp)^\perp = M$이다.

**(6).** $T^{-1}T = i_{H_1}$, $TT^{-1} = i_{H_2}$의 수반을 취하면 (2)의 (ii)와 (iv)에 의해 $T^*(T^{-1})^* = i_{H_1}$, $(T^{-1})^*T^* = i_{H_2}$이다. 따라서 $T^*$는 전단사이고 역함수는 유계 작용소 $(T^{-1})^*$이다.

**(7).** 두 항목의 수반사상은 모든 $x$, $y$에서 $\langle Tx, y \rangle = \langle x, Sy \rangle$인 하나뿐인 함수 $S$이고, 이것은 이 항목의 정의와 같은 조건이다. 행렬에 관한 말은 수반사상의 (4)와 복소 내적공간 사이의 수반사상의 (4)이다.

**(8).** 수열공간의 곱셈 작용소와 밀기 작용소의 (5)의 두 등식이 정의의 조건이다. 마지막 등식은 (2)의 (iii)이다.
:::

## 예시와 반례

:::example[계수가 1 인 작용소]
$u \in H_1$, $v \in H_2$를 고정하고 $Tx = \langle x, u \rangle v$로 둡시다. $\langle Tx, y \rangle = \langle x, u \rangle \langle v, y \rangle = \langle x, \langle y, v \rangle u \rangle$이므로 $T^*y = \langle y, v \rangle u$입니다. $u$와 $v$의 자리가 바뀝니다. 노름은 둘 다 $\lVert u \rVert\, \lVert v \rVert$이고, $T^*Tx = \lVert v \rVert^2 \langle x, u \rangle u$의 노름은 $\lVert u \rVert^2 \lVert v \rVert^2$입니다. $u \ne 0$이고 $v \ne 0$이면 $\operatorname{Ker} T^*$는 $v$에 직교하는 벡터 전체입니다. 이것은 $\operatorname{Ran} T = \{\alpha v : \alpha \in \mathbb{K}\}$의 직교 여공간입니다.
:::

:::example[2 × 2 복소 행렬]
$\mathbb{K} = \mathbb{C}$이고 $A = \begin{pmatrix} 1 & i \\ 0 & 2 \end{pmatrix}$이면 $A^* = \begin{pmatrix} 1 & 0 \\ -i & 2 \end{pmatrix}$입니다. $x = (1, 1)$, $y = (1, i)$로 확인해 봅시다. $Ax = (1 + i, 2)$이므로 $\langle Ax, y \rangle = (1 + i) - 2i = 1 - i$입니다. $A^*y = (1, -i + 2i) = (1, i)$이므로 $\langle x, A^*y \rangle = 1 - i$입니다.
:::

:::counterexample[상이 닫혀 있지 않은 곱셈 작용소]
$\ell^2(\mathbb{N})$에서 $a(n) = \frac{1}{n}$인 곱셈 작용소 $\mathsf{M}_a$를 봅시다. (8)에 의해 $\mathsf{M}_a^* = \mathsf{M}_a$이고 $\operatorname{Ker} \mathsf{M}_a = \{0\}$이므로 $(\operatorname{Ker} \mathsf{M}_a)^\perp$는 공간 전체입니다. 그런데 $y(n) = \frac{1}{n}$인 $y \in \ell^2(\mathbb{N})$은 $\operatorname{Ran} \mathsf{M}_a$에 없습니다. $\mathsf{M}_a x = y$이면 모든 $n$에서 $x(n) = 1$이기 때문입니다. (4)의 (ii)에서 폐포를 떼면 틀린 등식이 되는 경우입니다.
:::

:::counterexample[수반작용소가 없는 완비 아닌 정의역의 작용소]
[[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수]]의 공간 $V = \mathrm{c}_{00}(\mathbb{N})$에 $\ell^2(\mathbb{N})$의 내적을 주고 $Tx = \sum_{n=1}^{\infty} \frac{1}{n}\, x(n)$으로 유계 작용소 $T : V \to \mathbb{K}$를 정합시다. 모든 $x \in V$에서 $\langle Tx, 1 \rangle = \langle x, u \rangle$인 $u \in V$가 있다면 $x = e_n$을 넣어 $u(n) = \frac{1}{n}$입니다. 이런 $u$는 유한 개의 점 밖에서 $0$이 아니므로 $V$에 없습니다. 그래서 이 $T$에는 정의의 등식을 만족하는 $S : \mathbb{K} \to V$가 없습니다.
:::

## 확인 질문

:::check[$T \in \mathscr{L}(H_1, H_2)$의 공역 $H_2$가 완비라는 가정은 (1)의 존재에 쓰이는가?]
쓰이지 않습니다. 증명에서 리스 표현 정리를 쓴 곳은 $H_1$ 위의 범함수뿐입니다. 공역이 내적공간이기만 하면 정의의 등식을 만족하는 $S$가 하나 있습니다. $H_2$의 완비는 (4)의 (ii)의 $\overline{\operatorname{Ran} T} = (\operatorname{Ker} T^*)^\perp$처럼 $H_2$ 안의 직교분해를 쓰는 곳에서 필요합니다.
:::

:::check[$T \in \mathscr{L}(H)$이고 $T^*T = o$이면 $T$는 무엇인가?]
$T = o$입니다. (3)에 의해 $\lVert T \rVert_{\mathrm{op}}^2 = \lVert T^*T \rVert_{\mathrm{op}} = 0$입니다. $T^*T$ 대신 $T^2 = o$이면 그렇지 않습니다. $\mathbb{K}^2$에서 $T(x_1, x_2) = (x_2, 0)$이면 $T^2 = o$이지만 $T \ne o$입니다.
:::
