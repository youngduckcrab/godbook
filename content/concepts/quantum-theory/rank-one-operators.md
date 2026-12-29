---
title: 두 벡터가 정하는 작용소와 직교사영
title_en: Rank-One Operators and Orthogonal Projections
aliases: [outer product, rank-one operator, 외적 작용소, 계수 1 작용소, orthogonal projection operator, 직교사영 작용소, "|u⟩⟨v|"]
kind: proposition
field: quantum-theory
msc: ["15A03", "15B57", "81P68"]
level: undergrad
summary: "상태공간의 두 벡터 u, v 는 w 를 ⟨w, v⟩u 로 보내는 작용소 uv* 를 정한다. 그 수반, 합성, 대각합을 계산하고, 직교사영이 자기수반이고 멱등인 작용소와 같으며 정규직교 족의 b b* 를 더한 것임을 보인다. uu* = vv* 인 것은 두 벡터가 절댓값 1 인 스칼라배일 때이다."
requires: [quantum-register, function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, complex-inner-product-space, norm-in-complex-inner-product-space, complex-adjoint-map, complex-self-adjoint-map, complex-orthogonal-projection, complex-orthogonal-complement, complex-gram-schmidt-process, spectral-theorem-for-hermitian-and-unitary, trace-of-linear-map-over-a-field, matrices-and-linear-maps-over-a-field, linear-maps-over-a-field, unitary-map, modulus-of-complex-number, span-and-independence-over-a-field, dimension-over-a-field, complex-field]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 1, Deterministic operations, p.9; Lesson 3, Projection matrices, pp.79–80; Lesson 7, Spectral theorem, p.186; Lesson 9, 9.1 Density matrix basics, pp.259–262"
    checked: original
    note: "p.9 는 |b⟩⟨a| 꼴의 행렬과 그것을 더해 만든 행렬을 쓴다. (4)의 첫 식과 같은 발상이다. pp.79–80 은 Π = Π† = Π² 인 행렬을 사영 행렬이라 하고, 정규직교 집합의 |ψ_k⟩⟨ψ_k| 를 더한 것이 사영이며 모든 사영이 그 꼴이라고 적는다. 뒤의 것은 증명 없이 적는다. (5)는 이 두 가지를 부분공간으로의 직교사영과 함께 증명한다. p.186 은 정규행렬을 고윳값과 정규직교 기저로 (6)과 같은 꼴로 나타낸다. (6)은 자기수반인 경우이고 역도 함께 적는다. p.79 는 제곱이 자기 자신이라는 조건만으로 projection 이라 부르기도 하고 그때는 두 조건을 다 만족하는 것을 orthogonal projection 이라 한다고 알린다. 반례 '제곱이 자기 자신이지만 직교사영이 아닌 작용소'가 두 조건의 차이를 다룬다. p.259 는 단위벡터의 |ψ⟩⟨ψ| 가 사영이라고 적고, p.260 은 |+i⟩ 와 |−i⟩ 의 이런 행렬을 계산한다. 예시 '큐비트의 두 직교사영'의 두 작용소와 같다. pp.261–262 는 전역 위상만 다른 두 벡터의 |ψ⟩⟨ψ| 가 같음을 보인다. (7)의 한 방향이다."
  - ref: de-wolf-quantum-computing
    loc: "부록 A.3, p.194; 부록 A.5, pp.195–196; 부록 A.7, p.197"
    checked: original
    note: "A.3 은 두 벡터의 외적(outer product)을 행렬 vw* 로 정한다. 이 항목의 uv* 와 같은 것이다. A.7 의 Tr(Avv*) = v*Av 는 (3)의 둘째 식에서 두 벡터가 같은 경우이다. A.5 는 유니터리 대각화를 고유벡터의 u_iu_i^* 의 합으로 쓰고(p.195), 에르미트 행렬의 고윳값이 실수라는 것과 고윳값이 모두 0 이나 1 인 것을 사영이라 한다는 것을 적는다(p.196). (6), (5)의 (i)과 이어진다."
  - ref: lomonaco-rosetta-stone
    loc: "4.2.1절, p.12; 4.4절 Observables, p.14"
    checked: original
    note: "p.12 는 원편광 상태 하나의 사영을 2 × 2 행렬로 계산한다. 예시 '큐비트의 두 직교사영'의 bb^* 와 같은 행렬이다. p.14 는 고윳값이 겹치지 않는 관측량의 고유벡터로 항등사상과 관측량을 |a_i⟩⟨a_i| 의 합으로 적는다. (4), (6)과 이어진다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간 $\mathbb{C}^X$, 작용소와 그 줄임 $ST$, $\mathsf{I}$, 성분 $T(y, x)$, 정규직교 족과 정규직교 기저 족은 [[quantum-register|레지스터와 상태공간]]의 것이다. 수반사상 $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 자기수반은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], $\operatorname{proj}_E$는 [[complex-orthogonal-projection|복소 내적공간의 직교사영]], $E^\perp$는 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]], $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다. 영사상 $o$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 상 $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. $X$, $Y$, $Z$는 레지스터이다.

**두 벡터가 정하는 작용소.** $u \in \mathbb{C}^X$, $v \in \mathbb{C}^Y$일 때 모든 $w \in \mathbb{C}^Y$에서
$$
(uv^*)w = \langle w, v \rangle\, u
$$
인 함수 $uv^* : \mathbb{C}^Y \to \mathbb{C}^X$를 $u$와 $v$가 정하는 작용소라 한다. 아래 (1)에 의해 이것은 선형사상이다. 기호 $v^*$는 혼자 쓰지 않는다.

**직교사영.** $P \in L(\mathbb{C}^X, \mathbb{C}^X)$가 **직교사영**(orthogonal projection)인 것은 정확히 $P = \operatorname{proj}_E$인 $\mathbb{C}^X$의 부분공간 $E$가 있을 때이다. $\mathbb{C}^X$는 유한차원이므로 [[complex-gram-schmidt-process|복소 그람–슈미트 과정]]의 (8)에 의해 모든 부분공간 $E$에 $\operatorname{proj}_E$가 있다.

다음이 성립한다.

1. (성분과 수반) $u \in \mathbb{C}^X$, $v \in \mathbb{C}^Y$이면 $uv^* \in L(\mathbb{C}^Y, \mathbb{C}^X)$이고, 그 $(x, y)$ 성분은 $u(x)\, \overline{v(y)}$이며, $(uv^*)^* = vu^*$이다. $u' \in \mathbb{C}^X$, $v' \in \mathbb{C}^Y$, $\alpha \in \mathbb{C}$이면
   $$
   \begin{aligned}
   (u + u')v^* &= uv^* + u'v^*, \\
   u(v + v')^* &= uv^* + u(v')^*, \\
   (\alpha u)v^* &= \alpha\,(uv^*), \\
   u(\alpha v)^* &= \overline{\alpha}\,(uv^*)
   \end{aligned}
   $$
   이다. $uv^* = o$인 것은 정확히 $u = 0$이거나 $v = 0$일 때이다.
2. (합성) $u \in \mathbb{C}^X$, $v, w \in \mathbb{C}^Y$, $z \in \mathbb{C}^Z$이면 $(uv^*)(wz^*) = \langle w, v \rangle\, uz^*$이다. $S \in L(\mathbb{C}^X, \mathbb{C}^Z)$이고 $R \in L(\mathbb{C}^Z, \mathbb{C}^Y)$이면 $S(uv^*) = (Su)v^*$이고 $(uv^*)R = u(R^*v)^*$이다.
3. (대각합) $u, v \in \mathbb{C}^X$이고 $T \in L(\mathbb{C}^X, \mathbb{C}^X)$이면 $\operatorname{tr}(uv^*) = \langle u, v \rangle$이고 $\operatorname{tr}(T\,uv^*) = \langle Tu, v \rangle$이다.
4. (작용소를 나누어 쓰기) $T \in L(\mathbb{C}^X, \mathbb{C}^Y)$이면
   $$
   T = \sum_{(y, x) \in Y \times X} T(y, x)\, e_y e_x^*
   $$
   이다. $(b_a)_{a \in A}$가 $\mathbb{C}^X$의 정규직교 기저 족이면 $\sum_{a \in A} b_a b_a^* = \mathsf{I}$이고 $T = \sum_{a \in A} (Tb_a)b_a^*$이다.
5. (직교사영) $P \in L(\mathbb{C}^X, \mathbb{C}^X)$라 하자.
   - (i) $P$가 직교사영인 것은 정확히 $P^* = P$이고 $PP = P$일 때이다. 이때 $P = \operatorname{proj}_E$인 부분공간 $E$는 $\operatorname{Ran} P$ 하나뿐이고, $v \in \operatorname{Ran} P$인 것은 정확히 $Pv = v$일 때이다.
   - (ii) $(b_a)_{a \in A}$가 부분공간 $E$의 정규직교 기저 족이면 $\operatorname{proj}_E = \sum_{a \in A} b_a b_a^*$이다. $\mathbb{C}^X$의 모든 부분공간은 정규직교 기저 족을 갖는다. 따라서 직교사영은 정규직교 족 $(b_a)_{a \in A}$의 $\sum_{a \in A} b_a b_a^*$ 꼴인 작용소와 같다. 특히 $\varphi$가 단위벡터이면 $\varphi\varphi^*$는 직교사영이고, $o$와 $\mathsf{I}$도 직교사영이다.
   - (iii) $P$가 직교사영이면 $\operatorname{tr} P = \dim_{\mathbb{C}} \operatorname{Ran} P$이다.
   - (iv) $P$가 직교사영이면 모든 $v \in \mathbb{C}^X$에서 $\langle Pv, v \rangle = \lVert Pv \rVert^2$이고 $\lVert Pv \rVert \le \lVert v \rVert$이다. 등호는 정확히 $Pv = v$일 때 성립한다.
   - (v) $P$가 직교사영이면 $\mathsf{I} - P$는 $(\operatorname{Ran} P)^\perp$로의 직교사영이고, 모든 $v \in \mathbb{C}^X$에서 $\lVert v \rVert^2 = \lVert Pv \rVert^2 + \lVert (\mathsf{I} - P)v \rVert^2$이다.
   - (vi) $|X| = |Y|$이고 $U \in L(\mathbb{C}^X, \mathbb{C}^Y)$가 [[unitary-map|유니터리 사상]]이며 $Q \in L(\mathbb{C}^Y, \mathbb{C}^Y)$가 직교사영이면 $U^*QU$는 $\mathbb{C}^X$의 직교사영이다.
6. (자기수반 작용소) $T \in L(\mathbb{C}^X, \mathbb{C}^X)$가 자기수반인 것은 정확히 $\mathbb{C}^X$의 정규직교 기저 족 $(b_a)_{a \in A}$와 실수 $\lambda_a$($a \in A$)가 있어 $T = \sum_{a \in A} \lambda_a\, b_a b_a^*$일 때이다. 이때 모든 $a$에서 $Tb_a = \lambda_a b_a$이다.
7. ($uu^*$가 정하는 것) $u, v \in \mathbb{C}^X$라 하자. $uu^* = vv^*$인 것은 정확히 $|c| = 1$이고 $u = cv$인 복소수 $c$가 있을 때이다.
:::

:::english
Registers, state spaces, operators, entries and orthonormal (basis) families are as in the entry on registers and state spaces; $\operatorname{proj}_E$, $E^\perp$, $\operatorname{tr}$, $T^*$ are as in the cited entries. $X$, $Y$, $Z$ are registers.

**The operator of two vectors.** For $u \in \mathbb{C}^X$ and $v \in \mathbb{C}^Y$, the function $uv^* : \mathbb{C}^Y \to \mathbb{C}^X$ with $(uv^*)w = \langle w, v \rangle\, u$ for all $w$ is called the operator determined by $u$ and $v$. By (1) it is linear. The symbol $v^*$ is not used by itself.

**Orthogonal projections.** $P \in L(\mathbb{C}^X, \mathbb{C}^X)$ is an **orthogonal projection** exactly when $P = \operatorname{proj}_E$ for some subspace $E$ of $\mathbb{C}^X$. Since $\mathbb{C}^X$ is finite-dimensional, $\operatorname{proj}_E$ exists for every subspace $E$.

1. (Entries and adjoint) For $u \in \mathbb{C}^X$, $v \in \mathbb{C}^Y$ we have $uv^* \in L(\mathbb{C}^Y, \mathbb{C}^X)$, its $(x, y)$ entry is $u(x)\, \overline{v(y)}$, and $(uv^*)^* = vu^*$. For $u' \in \mathbb{C}^X$, $v' \in \mathbb{C}^Y$, $\alpha \in \mathbb{C}$: $(u + u')v^* = uv^* + u'v^*$, $u(v + v')^* = uv^* + u(v')^*$, $(\alpha u)v^* = \alpha\,(uv^*)$, $u(\alpha v)^* = \overline{\alpha}\,(uv^*)$. We have $uv^* = o$ exactly when $u = 0$ or $v = 0$.
2. (Composition) For $u \in \mathbb{C}^X$, $v, w \in \mathbb{C}^Y$, $z \in \mathbb{C}^Z$, $(uv^*)(wz^*) = \langle w, v \rangle\, uz^*$. For $S \in L(\mathbb{C}^X, \mathbb{C}^Z)$ and $R \in L(\mathbb{C}^Z, \mathbb{C}^Y)$, $S(uv^*) = (Su)v^*$ and $(uv^*)R = u(R^*v)^*$.
3. (Trace) For $u, v \in \mathbb{C}^X$ and $T \in L(\mathbb{C}^X, \mathbb{C}^X)$, $\operatorname{tr}(uv^*) = \langle u, v \rangle$ and $\operatorname{tr}(T\,uv^*) = \langle Tu, v \rangle$.
4. (Decomposing an operator) For $T \in L(\mathbb{C}^X, \mathbb{C}^Y)$, $T = \sum_{(y, x) \in Y \times X} T(y, x)\, e_y e_x^*$. If $(b_a)_{a \in A}$ is an orthonormal basis family of $\mathbb{C}^X$, then $\sum_{a \in A} b_a b_a^* = \mathsf{I}$ and $T = \sum_{a \in A} (Tb_a)b_a^*$.
5. (Orthogonal projections) Let $P \in L(\mathbb{C}^X, \mathbb{C}^X)$.
   - (i) $P$ is an orthogonal projection exactly when $P^* = P$ and $PP = P$. Then the only subspace $E$ with $P = \operatorname{proj}_E$ is $\operatorname{Ran} P$, and $v \in \operatorname{Ran} P$ exactly when $Pv = v$.
   - (ii) If $(b_a)_{a \in A}$ is an orthonormal basis family of a subspace $E$, then $\operatorname{proj}_E = \sum_{a \in A} b_a b_a^*$. Every subspace of $\mathbb{C}^X$ has an orthonormal basis family. Hence the orthogonal projections are exactly the operators $\sum_{a \in A} b_a b_a^*$ for orthonormal families $(b_a)_{a \in A}$. In particular $\varphi\varphi^*$ is an orthogonal projection for a unit vector $\varphi$, and so are $o$ and $\mathsf{I}$.
   - (iii) If $P$ is an orthogonal projection, then $\operatorname{tr} P = \dim_{\mathbb{C}} \operatorname{Ran} P$.
   - (iv) If $P$ is an orthogonal projection, then $\langle Pv, v \rangle = \lVert Pv \rVert^2$ and $\lVert Pv \rVert \le \lVert v \rVert$ for all $v \in \mathbb{C}^X$, with equality exactly when $Pv = v$.
   - (v) If $P$ is an orthogonal projection, then $\mathsf{I} - P$ is the orthogonal projection onto $(\operatorname{Ran} P)^\perp$, and $\lVert v \rVert^2 = \lVert Pv \rVert^2 + \lVert (\mathsf{I} - P)v \rVert^2$ for all $v \in \mathbb{C}^X$.
   - (vi) If $|X| = |Y|$, $U \in L(\mathbb{C}^X, \mathbb{C}^Y)$ is unitary and $Q \in L(\mathbb{C}^Y, \mathbb{C}^Y)$ is an orthogonal projection, then $U^*QU$ is an orthogonal projection on $\mathbb{C}^X$.
6. (Self-adjoint operators) $T \in L(\mathbb{C}^X, \mathbb{C}^X)$ is self-adjoint exactly when there are an orthonormal basis family $(b_a)_{a \in A}$ of $\mathbb{C}^X$ and real numbers $\lambda_a$ ($a \in A$) with $T = \sum_{a \in A} \lambda_a\, b_a b_a^*$. Then $Tb_a = \lambda_a b_a$ for all $a$.
7. (What $uu^*$ determines) For $u, v \in \mathbb{C}^X$, $uu^* = vv^*$ exactly when there is a complex number $c$ with $|c| = 1$ and $u = cv$.
:::

## 직관

벡터 $v$는 다른 벡터 $w$에 대고 "내 방향의 성분이 얼마인가"를 묻는 자로 쓸 수 있습니다. 그 답이 $\langle w, v \rangle$입니다. 작용소 $uv^*$는 $v$로 재어 얻은 수를 $u$에 곱해 내놓습니다. $u = v$가 단위벡터이면 $vv^*$는 $v$ 방향의 성분만 남기고 나머지를 버립니다.

기호를 이렇게 쓰는 까닭은 열벡터 $u$와 켤레전치한 행벡터 $v^*$를 곱하면 바로 이 행렬이 나오기 때문입니다. 책에서는 같은 것을 $|u\rangle\langle v|$로 씁니다. (2)의 계산은 가운데서 만나는 두 벡터가 내적 하나로 줄어든다고 기억하면 됩니다.

직교사영은 부분공간에 수직으로 그림자를 내리는 일입니다. 그림자의 그림자는 그대로이므로 $PP = P$이고, 비스듬하지 않고 수직으로 내린다는 조건이 $P^* = P$입니다. (5)의 (iv)는 그림자가 본래 벡터보다 길지 않고, 길이가 같으면 이미 그 부분공간에 누워 있었다는 말입니다.

(7)에서 $uu^*$는 $u$의 거의 모든 것을 기억하지만, $u$에 절댓값 $1$인 수를 곱했는지는 잊습니다.

## 증명

:::idea
(1)–(4)는 벡터 하나에 양쪽을 써서 비교한다. (5)의 (i)은 $v - Pv$가 $\operatorname{Ran} P$와 직교한다는 것을 두 조건에서 끌어낸다. (6)은 스펙트럼 정리를 (4)의 꼴로 옮겨 적은 것이고, (7)은 $uu^*$를 $v$에 써서 $u$와 $v$가 나란하다는 것을 얻는다.
:::

:::hint
$\langle v - Pv, Pw \rangle$에서 $P$를 왼쪽으로 옮겨 본다.
:::

:::hint
(7)에서 먼저 대각합을 비교하면 $\lVert u \rVert = \lVert v \rVert$를 얻는다.
:::

:::proof
**(1)** 내적은 첫째 자리에 대하여 선형이므로 $uv^*$는 선형사상이다. $(uv^*)e_y = \langle e_y, v \rangle\, u = \overline{v(y)}\, u$이므로 $(x, y)$ 성분은 $u(x)\, \overline{v(y)}$이다. $w \in \mathbb{C}^Y$, $z \in \mathbb{C}^X$이면
$$
\begin{aligned}
\langle (uv^*)w, z \rangle &= \langle w, v \rangle \langle u, z \rangle, \\
\langle w, (vu^*)z \rangle &= \langle w, \langle z, u \rangle v \rangle \\
&= \overline{\langle z, u \rangle}\, \langle w, v \rangle
\end{aligned}
$$
이고 $\overline{\langle z, u \rangle} = \langle u, z \rangle$이므로 두 값이 같다. 수반사상은 하나뿐이므로 $(uv^*)^* = vu^*$이다. 네 등식은 양쪽을 $w$에 쓰고 내적의 둘째 자리에 대한 켤레선형성([[complex-inner-product-space|복소 내적과 복소 내적공간]]의 (1))을 쓰면 나온다. $u = 0$이거나 $v = 0$이면 $uv^* = o$이다. 거꾸로 $uv^* = o$이고 $v \ne 0$이면 $0 = (uv^*)v = \lVert v \rVert^2 u$이고 $\lVert v \rVert^2 \ne 0$이므로 $u = 0$이다.

**(2)** $t \in \mathbb{C}^Z$이면
$$
\begin{aligned}
(uv^*)(wz^*)t &= \langle t, z \rangle\, (uv^*)w \\
&= \langle w, v \rangle\, \langle t, z \rangle\, u
\end{aligned}
$$
이고, 이것은 $\langle w, v \rangle\,(uz^*)t$이다. $S\bigl(\langle t, v \rangle u\bigr) = \langle t, v \rangle\, Su$가 모든 $t \in \mathbb{C}^Y$에서 성립하므로 $S(uv^*) = (Su)v^*$이다. $t \in \mathbb{C}^Z$이면 $(uv^*)Rt = \langle Rt, v \rangle\, u = \langle t, R^*v \rangle\, u$이므로 $(uv^*)R = u(R^*v)^*$이다.

**(3)** 레지스터와 상태공간의 (2)의 (v)와 (1)에 의해 $\operatorname{tr}(uv^*) = \sum_{x \in X} u(x)\, \overline{v(x)} = \langle u, v \rangle$이다. (2)에 의해 $T\,uv^* = (Tu)v^*$이므로 둘째 식이 나온다.

**(4)** $x' \in X$라 하자. $(e_ye_x^*)e_{x'} = \langle e_{x'}, e_x \rangle\, e_y$는 $x = x'$일 때 $e_y$이고 아니면 $0$이다. 따라서 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (6)의 (iii)과 (9)에 의해 오른쪽 작용소의 $e_{x'}$에서의 값은 $\sum_{y \in Y} T(y, x')\, e_y$이고, 이것은 [[function-space-on-a-finite-set|유한집합 위의 함수의 공간]]의 (3)에 의해 $Te_{x'}$이다. 그 항목의 (6)에 의해 두 작용소는 같다. 정규직교 기저 족이면 $\sum_{a \in A} \langle v, b_a \rangle\, b_a = v$이므로(레지스터와 상태공간의 (1)의 (iv)) $\sum_{a \in A} b_ab_a^* = \mathsf{I}$이다. 왼쪽에 $T$를 합성하고 (2)를 쓰면 마지막 식이다.

**(5)** (i) $P = \operatorname{proj}_E$라 하자. $v, w \in \mathbb{C}^X$이면 $v - Pv \perp E$이고 $w - Pw \perp E$이며 $Pv, Pw \in E$이므로
$$
\langle Pv, w \rangle = \langle Pv, Pw \rangle = \langle v, Pw \rangle
$$
이다. 복소 자기수반사상의 (1)에 의해 $P^* = P$이다. $Pv \in E$이므로 복소 내적공간의 직교사영의 (4)의 (iii)에 의해 $P(Pv) = Pv$이다. 같은 항목의 (4)의 (ii), (iii)에 의해 $\operatorname{Ran} P = E$이고, $Pv = v$인 것은 정확히 $v \in E$일 때이다. 따라서 $E$는 $P$로 정해진다.

거꾸로 $P^* = P$이고 $PP = P$라 하고 $E = \operatorname{Ran} P$로 두자. $E$는 부분공간이고 $Pv \in E$이다. $E$의 원소는 $Pw$ 꼴이고
$$
\begin{aligned}
\langle v - Pv, Pw \rangle &= \langle P(v - Pv), w \rangle \\
&= \langle Pv - PPv, w \rangle = 0
\end{aligned}
$$
이다. 곧 $v - Pv \perp E$이고 $Pv$는 $v$의 $E$로의 직교사영이다. 따라서 $P = \operatorname{proj}_E$이다.

(ii) $A$의 나열로 늘어놓은 열은 레지스터와 상태공간의 (1)의 (iii)에 의해 정규직교 열이고 그 생성은 $E$이다. 복소 내적공간의 직교사영의 (3)에 의해 $\operatorname{proj}_E v = \sum_{a \in A} \langle v, b_a \rangle\, b_a$이고, 이것은 $\bigl(\sum_{a \in A} b_ab_a^*\bigr)v$이다. 복소 그람–슈미트 과정의 (8)에 의해 $E$에는 정규직교 기저 $b_1, \dots, b_e$가 있고, $A = \{1, \dots, e\}$로 두면 정규직교 기저 족이다. 정규직교 족은 그 일차결합 전체로 된 부분공간의 정규직교 기저 족이므로 셋째 문장이 나온다. 원소 하나인 족 $\varphi$, 빈 족, 족 $(e_x)_{x \in X}$를 쓰면 $\varphi\varphi^*$, $o$, $\mathsf{I}$가 직교사영이다.

(iii) (ii)로 $P = \sum_{a \in A} b_ab_a^*$라 쓰면, 대각합의 선형성과 (3)에 의해 $\operatorname{tr} P = \sum_{a \in A} \langle b_a, b_a \rangle = |A|$이고, $|A| = \dim_{\mathbb{C}} \operatorname{Ran} P$이다.

(iv) $\langle Pv, v \rangle = \langle PPv, v \rangle = \langle Pv, Pv \rangle = \lVert Pv \rVert^2$이다. 부등식과 등호의 조건은 복소 내적공간의 직교사영의 (5)와 (4)의 (iii)이다.

(v) 복소 내적공간의 직교 여공간의 (6)에 의해 $\operatorname{proj}_{E^\perp} = \mathsf{I} - P$이다. 등식은 복소 내적공간의 직교사영의 (5)이다.

(vi) 레지스터와 상태공간의 (3)의 (ii)에 의해 $UU^* = \mathsf{I}_Y$이다. $(U^*QU)^* = U^*Q^*U = U^*QU$이고
$$
\begin{aligned}
(U^*QU)(U^*QU) &= U^*Q(UU^*)QU \\
&= U^*QQU = U^*QU
\end{aligned}
$$
이므로 (i)에 의해 직교사영이다.

**(6)** $T$가 자기수반이면 [[spectral-theorem-for-hermitian-and-unitary|에르미트 사상과 유니터리 사상의 스펙트럼 정리]]의 (1)에 의해 $\mathbb{C}^X$의 정규직교 기저 $b_1, \dots, b_n$과 실수 $\lambda_1, \dots, \lambda_n$이 있어 $Tb_k = \lambda_kb_k$이다. (4)에 의해 $T = \sum_{k} (\lambda_kb_k)b_k^* = \sum_{k} \lambda_k\, b_kb_k^*$이다. 거꾸로 $T$가 그런 꼴이면 (1)에 의해 $(\lambda_a\, b_ab_a^*)^* = \overline{\lambda_a}\, b_ab_a^* = \lambda_a\, b_ab_a^*$이고, 수반은 합을 보존하므로 $T^* = T$이다. 정규직교 족의 정의에 의해 $Tb_a = \lambda_ab_a$이다.

**(7)** $u = cv$이고 $|c| = 1$이면 (1)에 의해 $uu^* = c\,\overline{c}\,vv^* = |c|^2\,vv^* = vv^*$이다. 거꾸로 $uu^* = vv^*$라 하자. (3)에 의해 $\lVert u \rVert^2 = \lVert v \rVert^2$이다. $v = 0$이면 $u = 0$이고 $c = 1$로 충분하다. $v \ne 0$이라 하자. 두 작용소를 $v$에 쓰면
$$
\langle v, u \rangle\, u = \lVert v \rVert^2\, v
$$
이다. $d = \langle v, u \rangle\, \lVert v \rVert^{-2}$로 두면 $v = du$이다. 노름을 비교하면 $\lVert v \rVert = |d|\, \lVert u \rVert = |d|\, \lVert v \rVert$이고 $\lVert v \rVert \ne 0$이므로 $|d| = 1$이다. $c = \overline{d}$로 두면 $cd = |d|^2 = 1$이므로 $cv = cdu = u$이고 $|c| = 1$이다([[modulus-of-complex-number|복소수의 절댓값]]의 (2)).
:::

## 예시와 반례

:::example[큐비트의 두 직교사영]
$\mathbb{C}^{\mathbb{Z}_2}$에서 $b = \tfrac{1}{\sqrt{2}}(e_0 + ie_1)$이라 합시다. $\lVert b \rVert^2 = \tfrac{1}{2} + \tfrac{1}{2} = 1$입니다. $bb^*$의 성분은 $b(x)\, \overline{b(y)}$이므로, $0$, $1$의 순서로 적은 행렬은
$$
\frac{1}{2}\begin{pmatrix} 1 & -i \\ i & 1 \end{pmatrix}
$$
입니다. 대각합은 $1$이고 제곱하면 자기 자신입니다. $\mathsf{I} - bb^*$는 $b' = \tfrac{1}{\sqrt{2}}(e_0 - ie_1)$의 $b'(b')^*$입니다. $\langle b, b' \rangle = \tfrac{1}{2}(1 + i \cdot i) = 0$이어서 $b$, $b'$이 정규직교 기저를 이루기 때문입니다.
:::

:::example[두 벡터의 순서]
$u = e_0$, $v = e_1$이면 $e_0e_1^*$는 $e_1$을 $e_0$으로, $e_0$을 $0$으로 보냅니다. 수반 $e_1e_0^*$는 $e_0$을 $e_1$로, $e_1$을 $0$으로 보냅니다. (2)로 계산하면 $(e_0e_1^*)(e_1e_0^*) = e_0e_0^*$이고 $(e_1e_0^*)(e_0e_1^*) = e_1e_1^*$이므로 두 작용소는 서로 바꾸어 합성할 수 없습니다.
:::

:::counterexample[제곱이 자기 자신이지만 직교사영이 아닌 작용소]
$\mathbb{C}^{\mathbb{Z}_2}$에서 $T = (e_0 + e_1)e_0^*$라 합시다. (2)에 의해 $TT = \langle e_0 + e_1, e_0 \rangle\, T = T$입니다. 그러나 $T^* = e_0(e_0 + e_1)^*$는 $e_1$을 $e_0$으로 보내고 $T$는 $e_1$을 $0$으로 보내므로 $T^* \ne T$입니다. $Te_0 = e_0 + e_1$의 노름은 $\sqrt{2}$로 $e_0$의 노름보다 큽니다. (5)의 (iv)가 말하는 일이 비스듬한 사영에서는 깨집니다.
:::

:::counterexample[직교사영 둘의 합]
단위벡터 $u = e_0$과 $v = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$에 대하여 $uu^* + vv^*$는 자기수반이지만 직교사영이 아닙니다. $\langle (uu^* + vv^*)u, u \rangle = 1 + |\langle u, v \rangle|^2 = \tfrac{3}{2}$이고, 직교사영 $P$라면 (5)의 (iv)에 의해 이 값이 $\lVert u \rVert^2 = 1$ 이하여야 하기 때문입니다. (5)의 (ii)에서 족이 정규직교라는 가정이 쓰입니다.
:::

## 확인 질문

:::check[$\varphi$가 단위벡터일 때 $\langle (\varphi\varphi^*)\psi, \psi \rangle$를 내적 하나로 나타내면 무엇일까요?]
$(\varphi\varphi^*)\psi = \langle \psi, \varphi \rangle\, \varphi$이므로 $\langle \psi, \varphi \rangle \langle \varphi, \psi \rangle = |\langle \psi, \varphi \rangle|^2$입니다. (5)의 (iv)에 의해 이것은 $\lVert (\varphi\varphi^*)\psi \rVert^2$과도 같습니다.
:::

:::check[$uv^* = u'(v')^*$이면 $u = u'$이고 $v = v'$일까요?]
아닙니다. (1)에 의해 $(2u)v^* = u(2v)^*$입니다. $u \ne 0$이고 $v \ne 0$이면 두 쌍은 서로 다르지만 같은 작용소를 줍니다.
:::
