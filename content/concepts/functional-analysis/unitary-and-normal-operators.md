---
title: 유니터리 사상의 수반과 정규작용소
title_en: Adjoints of Unitary Maps and Normal Operators
aliases: [정규작용소, 정규 작용소, 유니터리 작용소, normal operator, unitary operator]
kind: definition
field: functional-analysis
msc: ["47B15", "47A05", "47B02"]
level: undergrad
summary: 힐베르트 공간 사이의 유니터리 사상을 수반작용소로 판정하고, 전사일 때만 수반이 역이 됨을 보인다. 수반작용소와 교환하는 작용소를 정규작용소로 정의하고, 노름으로 쓴 판정, 고유벡터의 직교, 거듭제곱의 노름, 아래에서 어림되면 전단사라는 것을 증명한다.
requires: [normed-space, hilbert-space, hilbert-space-adjoint, self-adjoint-operator, bounded-linear-operator, space-of-bounded-operators, operators-bounded-below, orthogonal-decomposition-of-a-hilbert-space, eigenvalue-over-a-field, invariant-subspace-over-a-field, matrices-and-linear-maps-over-a-field, linear-maps-over-a-field, unitary-map, orthogonal-map, normal-map, dense-subset, injective-surjective-bijective, operators-on-sequence-spaces, lp-space-on-a-set]
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.9.1 Basic properties of the adjoint, 정의 (p.85); 3.9.4 The Hausdorff distance between spectra, Exercise 3.22 (p.91); 6.1.3 Example: the spectrum of a multiplication operator on L²(ν), Lemma 6.1 (p.139), 유니터리의 정의와 Exercise 6.3 (p.141); 6.1.1 의 밀기 작용소의 예 (p.136); 7.2 The spectral theorem for unitary operators 의 첫머리 (p.175)"
    checked: original
    note: "정규작용소의 정의는 p.85 의 것이다. 출처의 유니터리 작용소는 UU* = U*U = I 인 것이어서 이 항목의 전사인 유니터리 사상에 해당한다. Exercise 3.22 의 (v)가 (9)이고, (vi)의 앞 등식은 모든 유계 작용소에서 성립하는 T*T 의 노름의 등식이다. Lemma 6.1 의 (iii)은 곱셈 작용소가 정규라고 적고, Exercise 6.3 은 곱셈 작용소가 유니터리일 조건을 묻고, 예시 '유니터리인 곱셈 작용소'가 같은 내용이다. p.136 의 예는 밀기 작용소에서 한 순서의 곱은 항등이고 다른 순서의 곱은 항등이 아니라는 것이다. p.175 는 양쪽 곱이 항등이라는 것이 내적을 지키는 것과 같은 말이라고 적는다. 이 항목의 (1)과 (3)에 의하면 전사일 때 두 말이 같다. p.175 는 이어서 유니터리 작용소의 예로 절댓값이 1 인 함수의 곱셈 작용소를 든다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/InnerProductSpace/Adjoint.lean, isStarNormal_iff_norm_eq_adjoint :407, IsStarNormal.adjoint_apply_eq_zero_iff :420, IsStarNormal.ker_adjoint_eq_ker :426, inner_map_map_iff_adjoint_comp_self :827, norm_map_iff_adjoint_comp_self :834, LinearIsometryEquiv.adjoint_eq_symm :843"
    checked: original
    note: "처음 셋이 (5), 다음 둘이 (1), 마지막이 (3)의 (d)에 해당한다. 파일의 unitary 는 양쪽 곱이 모두 항등인 작용소의 모임이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "Chapter 5, §6. Isometries and unitary operators. Unitary and orthogonal matrices., 6.1소절의 정의와 Theorem 6.1 (p.146), Lemma 6.2, Proposition 6.3 (p.147); Chapter 6, §2. Spectral theorem for self-adjoint and normal operators., normal 의 정의와 그 뒤 문장 (p.167), Proposition 2.5 와 증명 (pp.168–169), Exercise 2.1 의 a) (p.169)"
    checked: original
    note: "출처의 공간은 유한차원이고 내적은 이 항목처럼 첫째 자리에 대하여 선형이다. 출처의 isometry 가 이 항목의 유니터리 사상이고, 출처의 unitary operator 는 가역인 isometry 로 (3)의 전사인 유니터리 사상이다. Theorem 6.1 은 노름을 지키는 것과 내적을 지키는 것이 같다는 것, Lemma 6.2 는 U*U = I 로 하는 판정으로 (1)이다. p.167 의 문장과 Exercise 2.1 의 a)는 자기수반인 것과 유니터리인 것이 정규라는 말로 (4)에 해당한다. Proposition 2.5 가 (5)이다. 출처는 거꾸로 방향을 극화 항등식으로 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이고, $H$, $H_1$, $H_2$는 $\mathbb{K}$ 위의 [[hilbert-space|힐베르트 공간]]이다. $\mathscr{L}(H_1, H_2)$와 $\mathscr{L}(H)$, 거듭제곱 $T^k$는 [[space-of-bounded-operators|유계 작용소의 공간]], $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]], $T^*$는 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]]의 것이다. 자기수반은 [[self-adjoint-operator|자기수반작용소]], 아래에서 어림된다는 것은 [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]], 고윳값과 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], $T$-불변은 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 것이다. $\operatorname{Ker}$, $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], $i_H$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, 직교 여공간과 $\operatorname{proj}_M$은 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]에서처럼 쓴다.

**유니터리 사상.** 이것은 $\mathbb{K} = \mathbb{C}$일 때 [[unitary-map|유니터리 사상]]의 것이다. $\mathbb{K} = \mathbb{R}$이면 이 항목의 "유니터리 사상"을 [[orthogonal-map|직교사상]]으로 읽는다. 곧 내적을 지키는 선형사상이고, 전사가 아니어도 된다.

**정규작용소.** $T \in \mathscr{L}(H)$가 **정규**(normal)인 것은 정확히 $T^*T = TT^*$일 때이다. 이때 $T$를 **정규작용소**라 한다.

다음이 성립한다. $T \in \mathscr{L}(H)$이다.

1. (유니터리 사상의 판정) $V : H_1 \to H_2$가 유니터리 사상이면 $V \in \mathscr{L}(H_1, H_2)$이고, $H_1 \ne \{0_{H_1}\}$이면 $\lVert V \rVert_{\mathrm{op}} = 1$이다. $V \in \mathscr{L}(H_1, H_2)$에 대하여, $V$가 유니터리 사상인 것은 정확히 $V^*V = i_{H_1}$일 때이다.
2. (상으로의 사영) $V : H_1 \to H_2$가 유니터리 사상이면 $\operatorname{Ran} V$는 $H_2$의 닫힌 부분공간이고 $VV^* = \operatorname{proj}_{\operatorname{Ran} V}$이다.
3. (전사인 유니터리 사상) $V : H_1 \to H_2$가 유니터리 사상이면 다음은 서로 같은 말이다.
   - (a) $V$는 전사이다.
   - (b) $VV^* = i_{H_2}$이다.
   - (c) $V^* : H_2 \to H_1$은 유니터리 사상이다.
   - (d) $V$는 전단사이고 $V^{-1} = V^*$이다.
4. (정규인 것들)
   - (i) 자기수반작용소는 정규이다. $T$가 정규이면 $T^*$도 정규이고, $\alpha, \beta \in \mathbb{K}$이고 $k \ge 0$이 정수이면 $\alpha T + \beta i_H$와 $T^k$도 정규이다.
   - (ii) 유니터리 사상 $V : H \to H$가 정규인 것은 정확히 $V$가 전사일 때이다.
   - (iii) $a \in \ell^\infty(I)$이면 $\ell^2(I)$ 위의 [[operators-on-sequence-spaces|곱셈 작용소]] $\mathsf{M}_a$는 정규이다. $\ell^2(\mathbb{N})$ 위의 오른쪽 밀기 $\mathsf{S}_{+}$는 유니터리 사상이지만 정규가 아니다.
5. (노름으로 쓴 판정) $T$가 정규인 것은 정확히 모든 $x \in H$에서 $\lVert Tx \rVert = \lVert T^*x \rVert$일 때이다. 따라서 $T$가 정규이면 $\operatorname{Ker} T = \operatorname{Ker} T^*$이다.
6. (고유벡터) $T$가 정규이고 $\lambda, \mu \in \mathbb{K}$라 하자.
   - (i) $x \in H$에 대하여 $Tx = \lambda x$인 것은 정확히 $T^*x = \overline{\lambda}\, x$일 때이다.
   - (ii) $\lambda \ne \mu$이고 $Tx = \lambda x$, $Ty = \mu y$이면 $\langle x, y \rangle = 0$이다.
   - (iii) $M = \operatorname{Ker}(\lambda i_H - T)$이면 $M$과 $M^\perp$는 둘 다 $T$-불변이고 $T^*$-불변이다.
7. (거듭제곱의 노름) $T$가 정규이고 $k \ge 1$이 정수이면 $\lVert T^k \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}^k$이다.
8. (아래에서 어림되는 정규작용소) $T$가 정규이면, $\operatorname{Ran} T$가 $H$에서 [[dense-subset|조밀]]한 것은 정확히 $T$가 단사일 때이다. 정규인 $T$가 상수 $c$로 아래에서 어림되면 $T$는 전단사이고 $T^{-1} \in \mathscr{L}(H)$이며 $\lVert T^{-1} \rVert_{\mathrm{op}} \le c^{-1}$이다.
9. (복소 스칼라의 분해) $\mathbb{K} = \mathbb{C}$이고 $T = A + iB$가 자기수반작용소의 (9)의 분해이면, $T$가 정규인 것은 정확히 $AB = BA$일 때이다.
10. (유한차원에서의 일치) $\mathbb{K} = \mathbb{C}$이고 $H$가 유한차원이면 이 항목의 정규는 [[normal-map|정규사상과 정규행렬]]의 정규와 같은 뜻이다.
:::

:::english
The convention on scalars $\mathbb{K}$ is as in the entry on normed spaces, and $H$, $H_1$, $H_2$ are Hilbert spaces over $\mathbb{K}$. $\mathscr{L}(H_1, H_2)$ and $\mathscr{L}(H)$ and the powers $T^k$ are as in the entry on the space of bounded operators, $\lVert \cdot \rVert_{\mathrm{op}}$ is as in the entry on bounded operators and the operator norm, and $T^*$ is as in the entry on the Hilbert space adjoint. Self-adjointness is as in the entry on self-adjoint operators, being bounded below is as in the entry on operators bounded below, eigenvalues and eigenvectors are as in the entry on eigenvalues over a field, and $T$-invariance is as in the entry on invariant subspaces over a field. $\operatorname{Ker}$ and $\operatorname{Ran}$ are as in the entry on linear maps over a field, $i_H$ is as in the entry on matrices and linear maps over a field, and orthogonal complements and $\operatorname{proj}_M$ are used as in the entry on orthogonal decomposition of a Hilbert space.

**Unitary maps.** For $\mathbb{K} = \mathbb{C}$ these are as in the entry on unitary maps. If $\mathbb{K} = \mathbb{R}$, read "unitary map" in this entry as "orthogonal map". So it is a linear map preserving the inner product, and it need not be surjective.

**Normal operators.** $T \in \mathscr{L}(H)$ is **normal** exactly when $T^*T = TT^*$. We then call $T$ a **normal operator**.

The following hold. Here $T \in \mathscr{L}(H)$.

1. (Criterion for unitary maps) If $V : H_1 \to H_2$ is a unitary map, then $V \in \mathscr{L}(H_1, H_2)$, and $\lVert V \rVert_{\mathrm{op}} = 1$ if $H_1 \ne \{0_{H_1}\}$. For $V \in \mathscr{L}(H_1, H_2)$, $V$ is a unitary map exactly when $V^*V = i_{H_1}$.
2. (Projection onto the range) If $V : H_1 \to H_2$ is a unitary map, then $\operatorname{Ran} V$ is a closed subspace of $H_2$ and $VV^* = \operatorname{proj}_{\operatorname{Ran} V}$.
3. (Surjective unitary maps) If $V : H_1 \to H_2$ is a unitary map, the following are equivalent.
   - (a) $V$ is surjective.
   - (b) $VV^* = i_{H_2}$.
   - (c) $V^* : H_2 \to H_1$ is a unitary map.
   - (d) $V$ is a bijection and $V^{-1} = V^*$.
4. (Things that are normal)
   - (i) Self-adjoint operators are normal. If $T$ is normal, then so is $T^*$, and if $\alpha, \beta \in \mathbb{K}$ and $k \ge 0$ is an integer, then $\alpha T + \beta i_H$ and $T^k$ are normal.
   - (ii) A unitary map $V : H \to H$ is normal exactly when $V$ is surjective.
   - (iii) If $a \in \ell^\infty(I)$, then the multiplication operator $\mathsf{M}_a$ on $\ell^2(I)$ is normal. The right shift $\mathsf{S}_{+}$ on $\ell^2(\mathbb{N})$ is a unitary map but is not normal.
5. (Criterion by norms) $T$ is normal exactly when $\lVert Tx \rVert = \lVert T^*x \rVert$ for every $x \in H$. Hence, if $T$ is normal, then $\operatorname{Ker} T = \operatorname{Ker} T^*$.
6. (Eigenvectors) Let $T$ be normal and $\lambda, \mu \in \mathbb{K}$.
   - (i) For $x \in H$, $Tx = \lambda x$ exactly when $T^*x = \overline{\lambda}\, x$.
   - (ii) If $\lambda \ne \mu$ and $Tx = \lambda x$, $Ty = \mu y$, then $\langle x, y \rangle = 0$.
   - (iii) If $M = \operatorname{Ker}(\lambda i_H - T)$, then $M$ and $M^\perp$ are both $T$-invariant and $T^*$-invariant.
7. (Norms of powers) If $T$ is normal and $k \ge 1$ is an integer, then $\lVert T^k \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}^k$.
8. (Normal operators bounded below) If $T$ is normal, then $\operatorname{Ran} T$ is dense in $H$ exactly when $T$ is injective. If a normal $T$ is bounded below with constant $c$, then $T$ is a bijection, $T^{-1} \in \mathscr{L}(H)$ and $\lVert T^{-1} \rVert_{\mathrm{op}} \le c^{-1}$.
9. (Decomposition for complex scalars) If $\mathbb{K} = \mathbb{C}$ and $T = A + iB$ is the decomposition of (9) of the entry on self-adjoint operators, then $T$ is normal exactly when $AB = BA$.
10. (Agreement in finite dimension) If $\mathbb{K} = \mathbb{C}$ and $H$ is finite-dimensional, being normal in the sense of this entry means the same as in the entry on normal maps and normal matrices.
:::

## 직관

유한차원에서 같은 공간 위의 유니터리 사상은 늘 전사였습니다. 길이를 지키면 차원이 줄지 않으니 남는 자리가 없기 때문입니다. 무한차원에는 남는 자리가 있을 수 있습니다. 수열을 한 칸 뒤로 미는 사상은 길이를 지키지만 첫 칸이 비어 있습니다. $V^*V = i$는 "$V$로 보냈다가 돌아오면 제자리"라는 뜻이고, $VV^* = i$는 "먼저 돌아갔다가 다시 가도 제자리"라는 뜻입니다. 뒤의 것은 $V$의 상이 공간 전체일 때만 됩니다.

정규작용소는 $T$와 $T^*$를 어느 순서로 써도 결과가 같은 작용소입니다. (5)는 이것을 벡터 하나하나의 말로 바꿉니다. $T$와 $T^*$가 모든 벡터를 같은 길이로 보낸다는 것입니다. 그래서 $T$가 어떤 벡터를 $0$으로 보내면 $T^*$도 그렇고, 이 사실을 $\lambda i_H - T$에 쓰면 고유벡터에 관한 성질이 나옵니다. 자기수반작용소의 편리한 성질 가운데 많은 것이 정규라는 조건만으로 남습니다.

## 증명

:::idea
$V^*V$와 $VV^*$를 내적으로 읽으면 앞의 것은 내적을 지킨다는 말이고 뒤의 것은 자기수반인 멱등, 곧 직교사영이다. 정규의 판정은 자기수반작용소 $T^*T - TT^*$의 이차식이 $\lVert Tx \rVert^2 - \lVert T^*x \rVert^2$이라는 데서 나온다.
:::

:::hint
(2)에서는 $P = VV^*$가 $P^2 = P$이고 $P^* = P$임을 확인하라.
:::

:::hint
(7)에서는 $\lVert T^k \rVert_{\mathrm{op}}^2 = \lVert (T^k)^*T^k \rVert_{\mathrm{op}}$를 $T^*T$의 거듭제곱으로 바꾸어 보라.
:::

:::hint
(8)은 $\operatorname{Ran} T$의 직교 여공간이 $\operatorname{Ker} T^*$라는 것과 (5)를 합하면 된다.
:::

:::proof
수반작용소의 계산 법칙은 모두 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]]의 (2)이다.

**(1).** 유니터리 사상은 노름을 지키므로(유니터리 사상과 직교사상의 (1)) 유계 작용소이고, $H_1 \ne \{0_{H_1}\}$이면 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (4)에 의해 노름이 $1$이다. $V \in \mathscr{L}(H_1, H_2)$이면 $\langle Vx, Vy \rangle = \langle x, V^*Vy \rangle$이다. 이것이 모든 $x$, $y$에서 $\langle x, y \rangle$와 같은 것은 정확히 모든 $y$에서 $V^*Vy = y$일 때이다.

**(2).** $P = VV^*$로 두면 $P^* = P$이고, (1)에 의해 $P^2 = V(V^*V)V^* = P$이다. [[self-adjoint-operator|자기수반작용소]]의 (8)에 의해 $P$는 닫힌 부분공간 $\operatorname{Ran} P$로의 직교사영이다. $\operatorname{Ran} P \subseteq \operatorname{Ran} V$이고, $P(Vx) = V(V^*Vx) = Vx$이므로 $\operatorname{Ran} V \subseteq \operatorname{Ran} P$이다.

**(3).** (a)와 (b): (2)에 의해 $VV^* = \operatorname{proj}_{\operatorname{Ran} V}$이고, 이것이 $i_{H_2}$인 것은 정확히 $\operatorname{Ran} V = H_2$일 때이다. (b)와 (c): (1)을 $V^*$에 쓰면 $V^*$가 유니터리 사상인 것은 정확히 $(V^*)^*V^* = VV^* = i_{H_2}$일 때이다. (a)이면 (b)이므로 $V^*V = i_{H_1}$과 $VV^* = i_{H_2}$가 함께 성립하고, 이것이 (d)이다. (d)이면 (a)이다.

**(4).** (i) 자기수반이면 $T^*T = T^2 = TT^*$이다. $T$가 정규이면 $(T^*)^*T^* = TT^* = T^*T = T^*(T^*)^*$이다. $S = \alpha T + \beta i_H$이면 $S^* = \overline{\alpha}\, T^* + \overline{\beta}\, i_H$이고, $T$, $T^*$, $i_H$는 서로 교환하므로 $S$와 $S^*$도 교환한다. $T$와 $T^*$가 교환하므로 $k$에 대한 귀납으로 $T^k$와 $(T^*)^k = (T^k)^*$도 교환한다. (ii) $V$가 유니터리 사상이면 $V^*V = i_H$이므로, 정규인 것은 $VV^* = i_H$인 것과 같고 이것은 (3)에 의해 전사인 것과 같다. (iii) 수반작용소의 (8)에 의해 $\mathsf{M}_a^* = \mathsf{M}_{\overline{a}}$이고, 곱셈 작용소는 [[operators-on-sequence-spaces|수열공간의 곱셈 작용소와 밀기 작용소]]의 (1)에 의해 서로 교환한다. 같은 항목의 (6)에 의해 $\mathsf{S}_{+}$는 노름을 지키므로 유니터리 사상이고, 전사가 아니므로 (ii)에 의해 정규가 아니다.

**(5).** $S = T^*T - TT^*$는 자기수반작용소의 (3)에 의해 자기수반이고 $\langle Sx, x \rangle = \lVert Tx \rVert^2 - \lVert T^*x \rVert^2$이다. 자기수반작용소의 (4)에 의해 $S = o$인 것은 정확히 모든 $x$에서 이 값이 $0$일 때이다. 핵에 관한 말은 여기서 바로 나온다.

**(6).** (i) $\lambda i_H - T$는 (4)에 의해 정규이고 그 수반작용소는 $\overline{\lambda}\, i_H - T^*$이다. (5)에 의해 두 작용소의 핵이 같다. (ii) (i)에 의해 $T^*y = \overline{\mu}\, y$이므로 $\lambda \langle x, y \rangle = \langle Tx, y \rangle = \langle x, T^*y \rangle = \mu \langle x, y \rangle$이다. $\lambda \ne \mu$이므로 $\langle x, y \rangle = 0$이다. (iii) $x \in M$이면 $Tx = \lambda x$와 $T^*x = \overline{\lambda}\, x$는 $M$에 든다. $M$이 $T$-불변이고 $T^*$-불변이므로, 수반작용소의 (5)를 $T$와 $T^*$에 쓰면 $M^\perp$는 $T^*$-불변이고 $T$-불변이다.

**(7).** $T$와 $T^*$가 교환하므로 $(T^k)^*T^k = (T^*)^kT^k = (T^*T)^k$이다. 수반작용소의 (3)과 자기수반작용소의 (5)에 의해
$$
\begin{aligned}
\lVert T^k \rVert_{\mathrm{op}}^2 &= \lVert (T^*T)^k \rVert_{\mathrm{op}} \\
&= \lVert T^*T \rVert_{\mathrm{op}}^k = \lVert T \rVert_{\mathrm{op}}^{2k}
\end{aligned}
$$
이고, 양변은 $0$ 이상인 수의 제곱이다.

**(8).** 수반작용소의 (4)에 의해 $\operatorname{Ran} T$가 조밀한 것은 정확히 $\operatorname{Ker} T^* = \{0_H\}$일 때이고, (5)에 의해 $\operatorname{Ker} T^* = \operatorname{Ker} T$이다. $T$가 상수 $c$로 아래에서 어림되면 [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]]의 (1)에 의해 단사이므로 상이 조밀하다. $H$는 바나흐 공간이므로 같은 항목의 (4)가 결론을 준다.

**(9).** $T^* = A - iB$이므로
$$
\begin{aligned}
T^*T &= A^2 + B^2 + i(AB - BA), \\
TT^* &= A^2 + B^2 - i(AB - BA)
\end{aligned}
$$
이다. 두 식의 차는 $2i(AB - BA)$이다.

**(10).** 수반작용소의 (7)에 의해 두 항목의 $T^*$가 같고, 정의의 등식이 같다.
:::

## 예시와 반례

:::example[밀기 작용소가 주는 직교사영]
$\ell^2(\mathbb{N})$에서 $V = \mathsf{S}_{+}$이면 $V^* = \mathsf{S}_{-}$이고 $V^*V = i$입니다. $VV^*x = x - x(1)\,e_1$은 첫 좌표를 $0$으로 만드는 사상이고, 첫 좌표가 $0$인 수열들의 부분공간으로의 직교사영입니다. 이 부분공간이 $\mathsf{S}_{+}$의 상입니다. $\lVert Ve_1 \rVert = 1$이고 $\lVert V^*e_1 \rVert = 0$이므로 (5)로도 정규가 아님을 알 수 있습니다.
:::

:::example[유니터리인 곱셈 작용소]
$a \in \ell^\infty(I)$이면 $\mathsf{M}_a^*\mathsf{M}_a$는 $s$에서의 값이 $|a(s)|^2$인 함수의 곱셈 작용소입니다. 그래서 $\mathsf{M}_a$가 유니터리 사상인 것은 정확히 모든 $s$에서 $|a(s)| = 1$일 때입니다. 이때 $\mathsf{M}_a\mathsf{M}_a^*$도 항등이므로 전사입니다. 예를 들어 $a(n) = i^n$이면 $\ell^2(\mathbb{N})$ 위의 전사인 유니터리 사상이고($\mathbb{K} = \mathbb{C}$), 네 번 거듭하면 항등이 됩니다.
:::

:::counterexample[정규라는 조건이 없는 고유벡터]
$\mathbb{K}^2$에서 $T(x_1, x_2) = (x_1 + x_2,\ 2x_2)$라 합시다. $(1, 0)$은 고윳값 $1$, $(1, 1)$은 고윳값 $2$의 고유벡터인데 두 벡터의 내적은 $1$입니다. $T^*(y_1, y_2) = (y_1,\ y_1 + 2y_2)$이고 $\lVert T(1, 0) \rVert = 1$, $\lVert T^*(1, 0) \rVert = \sqrt{2}$이므로 $T$는 정규가 아닙니다. $T^*(1, 0) = (1, 1)$이어서 (6)의 (i)도 성립하지 않습니다.
:::

:::counterexample[정규가 아니면서 아래에서 어림되는 작용소]
$\mathsf{S}_{+}$는 상수 $1$로 아래에서 어림되고 단사이지만 전사가 아닙니다. 상은 조밀하지도 않습니다. $e_1$이 상의 모든 벡터와 직교합니다. (8)의 두 문장 모두 정규라는 가정 없이는 성립하지 않습니다.
:::

## 확인 질문

:::check[$V : H \to H$가 유니터리 사상이고 $H$가 유한차원이면 $V$는 정규인가?]
그렇습니다. $V$는 단사이고, 유한차원 공간에서 자기 자신으로 가는 단사 선형사상은 전사입니다. 그래서 (4)의 (ii)에 의해 정규입니다. $H$가 무한차원이면 $\mathsf{S}_{+}$처럼 그렇지 않을 수 있습니다.
:::

:::check[$T$가 정규이고 $T^2 = o$이면 $T = o$인가?]
그렇습니다. (7)에 의해 $\lVert T \rVert_{\mathrm{op}}^2 = \lVert T^2 \rVert_{\mathrm{op}} = 0$입니다. (5)로도 볼 수 있습니다. $T(Tx) = 0$이면 $T^*Tx = 0$이고 $\lVert Tx \rVert^2 = \langle T^*Tx, x \rangle = 0$입니다.
:::
