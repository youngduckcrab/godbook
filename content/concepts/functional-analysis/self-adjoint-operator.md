---
title: 자기수반작용소
title_en: Self-Adjoint Operator
aliases: [자기수반 작용소, 유계 자기수반작용소, 대칭 작용소, 작용소 노름의 이차식 공식, bounded self-adjoint operator, self-adjoint operator]
kind: definition
field: functional-analysis
msc: ["47B15", "47A05", "47A30"]
level: undergrad
summary: 힐베르트 공간 위의 유계 작용소가 자기 자신의 수반작용소와 같으면 자기수반이라 한다. 작용소 노름이 이차식의 절댓값의 상한이라는 것과 거듭제곱의 노름, 이차식이 음이 아닐 때의 코시–슈바르츠 꼴, 고윳값과 불변 부분공간의 성질, 직교사영의 판정을 증명한다.
requires: [normed-space, hilbert-space, hilbert-space-adjoint, bounded-linear-operator, space-of-bounded-operators, orthogonal-decomposition-of-a-hilbert-space, eigenvalue-over-a-field, invariant-subspace-over-a-field, matrices-and-linear-maps-over-a-field, linear-maps-over-a-field, jordan-von-neumann-theorem, complex-polarization-identity, upper-bound-and-supremum, inner-product-space, complex-inner-product-space, self-adjoint-map, complex-self-adjoint-map, operators-on-sequence-spaces]
sources:
  - ref: arcozzi-functional-analysis
    loc: "2.1.3 Projections onto subspaces, Exercise 2.6 (p.43), Proposition 2.3 (pp.43–44); 3.9.1 Basic properties of the adjoint, 정의 (p.85), Corollary 3.7 과 증명 (p.86); 3.9.3 The spectrum of a bounded, self-adjoint operator, Corollary 3.10 의 증명 (p.89); 3.9.4 The Hausdorff distance between spectra, Exercise 3.22 (p.91); 6.1.3 의 Exercise 6.3 (p.141)"
    checked: original
    note: "Exercise 2.6 과 Proposition 2.3 은 직교사영이 멱등이고 자기수반이라는 것과 그 거꾸로로, (8)이다. Corollary 3.7 의 (i)이 (3)의 합성에 관한 말의 한 방향이고, (ii)가 (5)의 k = 2 인 경우와 스펙트럼 반지름이 노름과 같다는 말이다. 출처는 그 증명에서 지수가 2 의 거듭제곱인 경우를 적는다. Exercise 3.22 의 (i), (ii)가 (9)이고 (iii)이 (1)의 둘째 문장이다. Corollary 3.10 의 증명은 핵의 벡터가 상에 직교한다는 것을 보인다. Exercise 6.3 은 곱셈 작용소가 자기수반일 조건을 묻고, 예시 '곱셈 작용소'가 같은 내용이다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/InnerProductSpace/Adjoint.lean, isSelfAdjoint_iff_isSymmetric :378, isStarProjection_iff_eq_starProjection_range :493; Mathlib/Analysis/InnerProductSpace/Spectrum.lean, invariant_orthogonalComplement_eigenspace :89, conj_eigenvalue_eq_self :96, orthogonalFamily_eigenspaces :103; Mathlib/Analysis/InnerProductSpace/Rayleigh.lean, ContinuousLinearMap.norm_eq_iSup_rayleighQuotient :120"
    checked: original
    note: "isSelfAdjoint_iff_isSymmetric 가 (1), Spectrum.lean 의 셋이 (7)의 고윳값과 고유공간에 관한 말이다. isStarProjection_iff_eq_starProjection_range 는 (8)에 해당한다. norm_eq_iSup_rayleighQuotient 는 대칭인 유계 작용소의 노름이 레일리 몫의 절댓값의 상한이라는 것으로 (4)이고, 극화 항등식과 평행사변형 법칙을 쓴다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "7절 Bounded Operators, 7.0.5 (p.31)"
    checked: original
    note: "출처는 T = T* 이고 모든 벡터에서 ⟨Tξ, ξ⟩ ≥ 0 인 작용소를 positive operator 라 부르고 T*T 가 그렇다고 적는다. (3)의 R*R 와 (6)의 T 가 그런 작용소이다. 이 항목은 이름을 따로 붙이지 않는다."
  - ref: treil-linear-algebra-done-wrong
    loc: "Chapter 6, §2. Spectral theorem for self-adjoint and normal operators., 고윳값이 실수라는 문단과 Proposition 2.3 (pp.166–167), Exercise 2.7, 2.8 (p.170); Chapter 6, §3. Polar and singular value decompositions., 3.1소절의 정의 (p.171), 3.2소절의 첫머리 (p.172); Chapter 5, §3. Orthogonal projection and Gram-Schmidt orthogonalization, Exercise 3.11 (p.134); Chapter 5, §5. Adjoint of a linear transformation. Fundamental subspaces revisited., Exercise 5.6 (p.146)"
    checked: original
    note: "출처의 공간은 유한차원이고 내적은 이 항목처럼 첫째 자리에 대하여 선형이다. 고윳값이 실수라는 것과 Proposition 2.3 의 고유벡터의 직교가 (7)의 (i), (ii)이다. Exercise 2.7 은 자기수반인 행렬의 곱과 거듭제곱이 자기수반인지를, Exercise 2.8 의 a)는 A*A 가 자기수반이라는 것을 묻고 (3)에 답이 있다. 3.1소절은 (6)의 조건을 만족하는 작용소를 positive semidefinite 라 부르고, 3.2소절은 A*A 가 그렇다고 적는다. Chapter 5 의 두 연습문제는 (8)의 두 방향이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이고, $H$는 $\mathbb{K}$ 위의 [[hilbert-space|힐베르트 공간]]이다. $\mathscr{L}(H)$와 거듭제곱 $T^k$는 [[space-of-bounded-operators|유계 작용소의 공간]], $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]], $T^*$는 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]]의 것이다. $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 영사상 $o$와 항등함수 $i_H$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 고윳값과 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], $T$-불변과 제한한 사상 $T|_M$은 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 것이다. 직교 여공간과 직교사영 $\operatorname{proj}_M$은 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]에서처럼 쓴다. $\mathbb{K} = \mathbb{C}$일 때 "실수이다"는 실수인 복소수라는 뜻이고, 그런 값을 부등식이나 상한에 쓰면 그 실수를 가리킨다.

**자기수반작용소.** $T \in \mathscr{L}(H)$가 **자기수반**(self-adjoint)인 것은 정확히 $T^* = T$일 때이다. 이때 $T$를 **자기수반작용소**라 한다.

다음이 성립한다. $T, T' \in \mathscr{L}(H)$이고 $k$는 정수이다.

1. (내적으로 쓴 판정) $T$가 자기수반인 것은 정확히 모든 $x, y \in H$에서 $\langle Tx, y \rangle = \langle x, Ty \rangle$일 때이다. $T$가 자기수반이면 모든 $x \in H$에서 $\langle Tx, x \rangle$는 실수이다.
2. (복소 스칼라의 판정) $\mathbb{K} = \mathbb{C}$이면, $T$가 자기수반인 것은 정확히 모든 $x \in H$에서 $\langle Tx, x \rangle$가 실수일 때이다.
3. (연산) $i_H$와 $o$는 자기수반이다. $T$, $T'$이 자기수반이고 $c$가 실수이며 $k \ge 0$이면 $T + T'$, $cT$, $T^k$는 자기수반이고, $TT'$이 자기수반인 것은 정확히 $TT' = T'T$일 때이다. $H'$이 $\mathbb{K}$ 위의 힐베르트 공간이고 $R \in \mathscr{L}(H, H')$이면 $R^*R$와 $RR^*$는 자기수반이고, 모든 $x \in H$에서 $\langle R^*Rx, x \rangle = \lVert Rx \rVert^2$이다.
4. (이차식으로 재는 노름) $T$가 자기수반이고 실수 $c \ge 0$이 모든 $x \in H$에서 $|\langle Tx, x \rangle| \le c\, \lVert x \rVert^2$을 만족하면 $\lVert T \rVert_{\mathrm{op}} \le c$이다. 따라서 $T$가 자기수반이면
   $$
   \begin{aligned}
   &\lVert T \rVert_{\mathrm{op}} \\
   &\quad = \sup\{|\langle Tx, x \rangle| : x \in H, \\
   &\qquad\qquad \lVert x \rVert \le 1\}
   \end{aligned}
   $$
   이고, $H \ne \{0_H\}$이면 상한을 단위벡터 $x$에서만 취해도 같다. 특히 자기수반인 $T$가 모든 $x \in H$에서 $\langle Tx, x \rangle = 0$이면 $T = o$이다.
5. (거듭제곱의 노름) $T$가 자기수반이고 $k \ge 1$이면 $\lVert T^k \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}^k$이다.
6. (이차식이 음이 아닌 경우) $T$가 자기수반이고 모든 $x \in H$에서 $\langle Tx, x \rangle \ge 0$이면, 모든 $x, y \in H$에서
   $$
   \begin{aligned}
   |\langle Tx, y \rangle|^2 &\le \langle Tx, x \rangle\, \langle Ty, y \rangle, \\
   \lVert Tx \rVert^2 &\le \lVert T \rVert_{\mathrm{op}}\, \langle Tx, x \rangle
   \end{aligned}
   $$
   이다. 따라서 $\langle Tx, x \rangle = 0$인 것은 정확히 $Tx = 0_H$일 때이다.
7. (고윳값과 불변 부분공간) $T$가 자기수반이라 하자.
   - (i) $T$의 고윳값은 모두 실수이다.
   - (ii) $\lambda \ne \mu$이고 $Tx = \lambda x$, $Ty = \mu y$이면 $\langle x, y \rangle = 0$이다. 곧 서로 다른 고윳값에 속하는 고유벡터는 직교한다.
   - (iii) $M$이 $T$-불변 부분공간이면 $M^\perp$도 $T$-불변이다. $M$이 $T$-불변이고 닫힌 부분공간이면 $M$은 힐베르트 공간이고 $T|_M \in \mathscr{L}(M)$은 자기수반이다.
   - (iv) $\operatorname{Ker} T = (\operatorname{Ran} T)^\perp$이고, $\operatorname{Ran} T$의 폐포는 $(\operatorname{Ker} T)^\perp$이다.
8. (직교사영) $P \in \mathscr{L}(H)$에 대하여, $P = \operatorname{proj}_M$인 $H$의 닫힌 부분공간 $M$이 있는 것은 정확히 $P^2 = P$이고 $P^* = P$일 때이다. 이때 $M = \operatorname{Ran} P$이다.
9. (복소 스칼라의 분해) $\mathbb{K} = \mathbb{C}$이면 모든 $T \in \mathscr{L}(H)$에 대하여 $T = A + iB$인 자기수반작용소 $A$, $B$가 정확히 한 쌍 있다. 그것은 $A = \frac{1}{2}(T + T^*)$와 $B = \frac{1}{2i}(T - T^*)$이다.
10. (유한차원에서의 일치) $H$가 유한차원이면 이 항목의 자기수반은 $\mathbb{K} = \mathbb{R}$일 때 [[self-adjoint-map|자기수반사상과 대칭행렬]], $\mathbb{K} = \mathbb{C}$일 때 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]]의 자기수반과 같은 뜻이다.
:::

:::english
The convention on scalars $\mathbb{K}$ is as in the entry on normed spaces, and $H$ is a Hilbert space over $\mathbb{K}$. $\mathscr{L}(H)$ and the powers $T^k$ are as in the entry on the space of bounded operators, $\lVert \cdot \rVert_{\mathrm{op}}$ is as in the entry on bounded operators and the operator norm, and $T^*$ is as in the entry on the Hilbert space adjoint. $\operatorname{Ker}$ and $\operatorname{Ran}$ are as in the entry on linear maps over a field, the zero map $o$ and the identity function $i_H$ are as in the entry on matrices and linear maps over a field, eigenvalues and eigenvectors are as in the entry on eigenvalues over a field, and $T$-invariance and the restricted map $T|_M$ are as in the entry on invariant subspaces over a field. Orthogonal complements and the orthogonal projection $\operatorname{proj}_M$ are used as in the entry on orthogonal decomposition of a Hilbert space. When $\mathbb{K} = \mathbb{C}$, "is real" means being a complex number that is real, and such a value used in an inequality or a supremum denotes that real number.

**Self-adjoint operators.** $T \in \mathscr{L}(H)$ is **self-adjoint** exactly when $T^* = T$. We then call $T$ a **self-adjoint operator**.

The following hold. Here $T, T' \in \mathscr{L}(H)$ and $k$ is an integer.

1. (Criterion by the inner product) $T$ is self-adjoint exactly when $\langle Tx, y \rangle = \langle x, Ty \rangle$ for all $x, y \in H$. If $T$ is self-adjoint, then $\langle Tx, x \rangle$ is real for every $x \in H$.
2. (Criterion for complex scalars) If $\mathbb{K} = \mathbb{C}$, then $T$ is self-adjoint exactly when $\langle Tx, x \rangle$ is real for every $x \in H$.
3. (Operations) $i_H$ and $o$ are self-adjoint. If $T$, $T'$ are self-adjoint, $c$ is a real number and $k \ge 0$, then $T + T'$, $cT$ and $T^k$ are self-adjoint, and $TT'$ is self-adjoint exactly when $TT' = T'T$. If $H'$ is a Hilbert space over $\mathbb{K}$ and $R \in \mathscr{L}(H, H')$, then $R^*R$ and $RR^*$ are self-adjoint, and $\langle R^*Rx, x \rangle = \lVert Rx \rVert^2$ for every $x \in H$.
4. (The norm measured by the quadratic form) If $T$ is self-adjoint and a real number $c \ge 0$ satisfies $|\langle Tx, x \rangle| \le c\, \lVert x \rVert^2$ for every $x \in H$, then $\lVert T \rVert_{\mathrm{op}} \le c$. Hence, if $T$ is self-adjoint,
   $$
   \begin{aligned}
   &\lVert T \rVert_{\mathrm{op}} \\
   &\quad = \sup\{|\langle Tx, x \rangle| : x \in H, \\
   &\qquad\qquad \lVert x \rVert \le 1\},
   \end{aligned}
   $$
   and if $H \ne \{0_H\}$ the supremum may be taken over unit vectors $x$ only. In particular, if $T$ is self-adjoint and $\langle Tx, x \rangle = 0$ for every $x \in H$, then $T = o$.
5. (Norms of powers) If $T$ is self-adjoint and $k \ge 1$, then $\lVert T^k \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}^k$.
6. (Nonnegative quadratic form) If $T$ is self-adjoint and $\langle Tx, x \rangle \ge 0$ for every $x \in H$, then for all $x, y \in H$
   $$
   \begin{aligned}
   |\langle Tx, y \rangle|^2 &\le \langle Tx, x \rangle\, \langle Ty, y \rangle, \\
   \lVert Tx \rVert^2 &\le \lVert T \rVert_{\mathrm{op}}\, \langle Tx, x \rangle.
   \end{aligned}
   $$
   Hence $\langle Tx, x \rangle = 0$ exactly when $Tx = 0_H$.
7. (Eigenvalues and invariant subspaces) Let $T$ be self-adjoint.
   - (i) All eigenvalues of $T$ are real.
   - (ii) If $\lambda \ne \mu$ and $Tx = \lambda x$, $Ty = \mu y$, then $\langle x, y \rangle = 0$. That is, eigenvectors belonging to different eigenvalues are orthogonal.
   - (iii) If $M$ is a $T$-invariant subspace, then $M^\perp$ is also $T$-invariant. If $M$ is $T$-invariant and a closed subspace, then $M$ is a Hilbert space and $T|_M \in \mathscr{L}(M)$ is self-adjoint.
   - (iv) $\operatorname{Ker} T = (\operatorname{Ran} T)^\perp$, and the closure of $\operatorname{Ran} T$ is $(\operatorname{Ker} T)^\perp$.
8. (Orthogonal projections) For $P \in \mathscr{L}(H)$, there is a closed subspace $M$ of $H$ with $P = \operatorname{proj}_M$ exactly when $P^2 = P$ and $P^* = P$. In that case $M = \operatorname{Ran} P$.
9. (Decomposition for complex scalars) If $\mathbb{K} = \mathbb{C}$, then for every $T \in \mathscr{L}(H)$ there is exactly one pair of self-adjoint operators $A$, $B$ with $T = A + iB$. They are $A = \frac{1}{2}(T + T^*)$ and $B = \frac{1}{2i}(T - T^*)$.
10. (Agreement in finite dimension) If $H$ is finite-dimensional, being self-adjoint in the sense of this entry means the same as in the entry on self-adjoint maps and symmetric matrices when $\mathbb{K} = \mathbb{R}$, and as in the entry on complex self-adjoint maps and Hermitian matrices when $\mathbb{K} = \mathbb{C}$.
:::

## 직관

자기수반작용소는 대칭행렬의 무한차원판입니다. 대칭행렬을 다룰 때 이차식 $\langle Tx, x \rangle$만 보면 행렬 전체를 알 수 있었습니다. 여기서도 그렇습니다. 두 벡터를 넣은 $\langle Tx, y \rangle$는 $x + y$와 $x - y$에서의 이차식의 차이로 되돌릴 수 있고, 그래서 이차식의 크기가 작용소의 노름을 정합니다.

일반 작용소에서는 그렇지 않을 수 있습니다. 실수 평면을 90도 돌리는 사상은 모든 벡터를 자기 자신과 직교하는 쪽으로 보내므로 이차식은 $0$인데 노름은 $1$입니다. 자기수반이라는 조건은 이런 회전하는 성분을 없앱니다.

(5)도 같은 까닭으로 읽을 수 있습니다. 작용소를 거듭할 때 앞에서 늘어난 방향이 뒤에서 줄어들 수 있으면 거듭제곱의 노름은 노름의 거듭제곱보다 작아집니다. 자기수반작용소에서는 많이 늘어나는 방향이 다음에도 많이 늘어나는 방향으로 남습니다.

## 증명

:::idea
(4)는 $\langle T(x + y), x + y \rangle - \langle T(x - y), x - y \rangle$에서 $\langle Tx, y \rangle$의 실수부를 꺼내고 평행사변형 법칙을 쓴다. (5)는 $\lVert T^*T \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}^2$으로 제곱을 거듭하고 그 사이의 지수를 끼워 넣는다. (6)은 코시–슈바르츠 부등식의 증명을 $\langle Tx, y \rangle$에 되풀이한다.
:::

:::hint
(4)에서 $x$는 단위벡터이고 $Tx \ne 0_H$일 때 $y = \lVert Tx \rVert^{-1}\, Tx$를 넣어 보라.
:::

:::hint
(5)에서는 $k \le 2^n$인 $n$을 잡고 $T^{2^n} = T^k T^{2^n - k}$를 쓰라.
:::

:::hint
(6)의 첫 부등식은 $\langle T(x - t\alpha y), x - t\alpha y \rangle \ge 0$에서 나온다. $\alpha = \langle Tx, y \rangle$이고 $t$는 실수이다.
:::

:::proof
**(1).** $T^* = T$라는 것은 $T$ 자신이 수반작용소의 등식을 만족한다는 것이고, 수반작용소의 (1)의 유일성에 의해 그것이 첫 문장이다. $T$가 자기수반이면 $\langle Tx, x \rangle = \langle x, Tx \rangle = \overline{\langle Tx, x \rangle}$이다.

**(2).** 한 방향은 (1)이다. 모든 $x$에서 $\langle Tx, x \rangle$가 실수이면 $\langle Tx, x \rangle = \overline{\langle Tx, x \rangle} = \langle x, Tx \rangle = \langle T^*x, x \rangle$이다. [[complex-polarization-identity|선형사상의 복소 극화 항등식]]의 (3)에 의해 $T = T^*$이다.

**(3).** 수반작용소의 (2)에서 $(T + T')^* = T + T'$, $(cT)^* = \overline{c}\, T = cT$, $(T^k)^* = T^k$, $(TT')^* = T'T$, $(R^*R)^* = R^*R$, $(RR^*)^* = RR^*$이다. 마지막 등식은 $\langle R^*Rx, x \rangle = \langle Rx, Rx \rangle$이다.

**(4).** $x, y \in H$이면 $\langle Ty, x \rangle = \langle y, Tx \rangle = \overline{\langle Tx, y \rangle}$이므로
$$
\begin{aligned}
&\langle T(x + y), x + y \rangle \\
&\qquad - \langle T(x - y), x - y \rangle \\
&\quad = 2\langle Tx, y \rangle + 2\langle Ty, x \rangle \\
&\quad = 4 \operatorname{Re} \langle Tx, y \rangle
\end{aligned}
$$
이다. 가정과 [[jordan-von-neumann-theorem|요르단–폰 노이만 정리]]의 (1)의 평행사변형 법칙에 의해
$$
\begin{aligned}
&4 \operatorname{Re} \langle Tx, y \rangle \\
&\quad \le c\,(\lVert x + y \rVert^2 + \lVert x - y \rVert^2) \\
&\quad = 2c\,(\lVert x \rVert^2 + \lVert y \rVert^2)
\end{aligned}
$$
이다. $x$가 단위벡터이고 $Tx \ne 0_H$이면 $y = \lVert Tx \rVert^{-1}\, Tx$를 넣는다. $y$는 단위벡터이고 $\langle Tx, y \rangle = \lVert Tx \rVert$이므로 $4 \lVert Tx \rVert \le 4c$이다. $Tx = 0_H$이면 $\lVert Tx \rVert \le c$는 당연하다. [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (3)에 의해 $\lVert T \rVert_{\mathrm{op}} \le c$이다.

상한의 등식을 보이자. $\lVert x \rVert \le 1$이면 $|\langle Tx, x \rangle| \le \lVert T \rVert_{\mathrm{op}}$이므로 오른쪽의 상한 $s$가 있고 $s \le \lVert T \rVert_{\mathrm{op}}$이다. $x \ne 0_H$이면 $u = \lVert x \rVert^{-1} x$에서 $|\langle Tx, x \rangle| = \lVert x \rVert^2 |\langle Tu, u \rangle| \le s\, \lVert x \rVert^2$이고, $x = 0_H$이면 양변이 $0$이다. 따라서 앞 문단에 의해 $\lVert T \rVert_{\mathrm{op}} \le s$이다. $H \ne \{0_H\}$일 때 단위벡터에서만 취한 상한에도 같은 논법이 된다. 마지막 문장은 $c = 0$인 경우이다.

**(5).** 먼저 모든 정수 $n \ge 0$에서 $\lVert T^{2^n} \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}^{2^n}$임을 귀납으로 보인다. $n = 0$이면 당연하다. $S = T^{2^n}$은 (3)에 의해 자기수반이므로 수반작용소의 (3)에 의해 $\lVert S^2 \rVert_{\mathrm{op}} = \lVert S^*S \rVert_{\mathrm{op}} = \lVert S \rVert_{\mathrm{op}}^2$이고, $S^2 = T^{2^{n+1}}$이다. 이제 $k \ge 1$이라 하고 $k \le 2^n$인 $n$을 잡는다($n = k$이면 된다). $m = 2^n - k$로 두면
$$
\begin{aligned}
\lVert T \rVert_{\mathrm{op}}^{2^n} &= \lVert T^k T^m \rVert_{\mathrm{op}} \\
&\le \lVert T^k \rVert_{\mathrm{op}}\, \lVert T \rVert_{\mathrm{op}}^m
\end{aligned}
$$
이다. $\lVert T \rVert_{\mathrm{op}} \ne 0$이면 $\lVert T \rVert_{\mathrm{op}}^m$으로 나누어 $\lVert T \rVert_{\mathrm{op}}^k \le \lVert T^k \rVert_{\mathrm{op}}$를 얻는다. 반대쪽 부등식은 [[space-of-bounded-operators|유계 작용소의 공간]]의 (2)의 (iv)이다. $\lVert T \rVert_{\mathrm{op}} = 0$이면 $T = o$이고 $k \ge 1$이므로 양변이 $0$이다.

**(6).** $\alpha = \langle Tx, y \rangle$, $a = \langle Tx, x \rangle$, $b = \langle Ty, y \rangle$라 하자. 실수 $t$에 대하여 $\langle T(x - t\alpha y), x - t\alpha y \rangle$를 전개하면, $\langle Tx, t\alpha y \rangle = t\, \overline{\alpha}\, \alpha$이고 $\langle T(t\alpha y), x \rangle = t\alpha\, \overline{\alpha}$이므로
$$
0 \le a - 2t\, |\alpha|^2 + t^2\, |\alpha|^2\, b
$$
이다. $b > 0$이면 $t = b^{-1}$을 넣어 $|\alpha|^2 \le ab$를 얻는다. $b = 0$이면 모든 실수 $t$에서 $2t\, |\alpha|^2 \le a$이므로 $\alpha = 0$이고 부등식이 성립한다. 첫 부등식에 $y = Tx$를 넣으면
$$
\begin{aligned}
\lVert Tx \rVert^4 &\le \langle Tx, x \rangle\, \langle T(Tx), Tx \rangle \\
&\le \langle Tx, x \rangle\, \lVert T \rVert_{\mathrm{op}}\, \lVert Tx \rVert^2
\end{aligned}
$$
이다. $Tx \ne 0_H$이면 $\lVert Tx \rVert^2$으로 나누고, $Tx = 0_H$이면 둘째 부등식의 왼쪽이 $0$이다. 마지막 문장은 둘째 부등식에서 나온다.

**(7).** (i) $Tx = \lambda x$이고 $x \ne 0_H$이면 $\lambda \lVert x \rVert^2 = \langle Tx, x \rangle$이고 오른쪽은 (1)에 의해 실수이다. (ii) $x$나 $y$가 $0_H$이면 당연하다. 둘 다 아니면 (i)에 의해 $\lambda$, $\mu$는 실수이고 $\lambda \langle x, y \rangle = \langle Tx, y \rangle = \langle x, Ty \rangle = \mu \langle x, y \rangle$이다. $\lambda \ne \mu$이므로 $\langle x, y \rangle = 0$이다. (iii) 첫 문장은 수반작용소의 (5)이다. $M$이 닫혀 있으면 힐베르트 공간의 (2)에 의해 $M$은 힐베르트 공간이고, 유계 작용소와 작용소 노름의 (6)에 의해 $T|_M \in \mathscr{L}(M)$이며, (1)의 등식은 $M$의 벡터에서도 성립한다. (iv)는 수반작용소의 (4)에서 $T^* = T$로 둔 것이다.

**(8).** $M$이 닫힌 부분공간이면 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (3)에 의해 $P = \operatorname{proj}_M$은 $\mathscr{L}(H)$의 원소이고 $P^2 = P$이며 $\langle Px, y \rangle = \langle x, Py \rangle$이다. (1)에 의해 $P^* = P$이고, 상은 $M$이다. 거꾸로 $P^2 = P$이고 $P^* = P$이면 직교분해의 (6)에 의해 $M = \operatorname{Ran} P$는 닫힌 부분공간이고 $P = \operatorname{proj}_M$이다.

**(9).** $A = \frac{1}{2}(T + T^*)$, $B = \frac{1}{2i}(T - T^*)$로 두면 $A + iB = T$이다. 수반작용소의 (2)에 의해 $A^* = A$이고 $B^* = -\frac{1}{2i}(T^* - T) = B$이다. 거꾸로 $T = A + iB$이고 $A$, $B$가 자기수반이면 $T^* = A - iB$이므로 $T + T^* = 2A$, $T - T^* = 2iB$이다.

**(10).** 수반작용소의 (7)에 의해 유한차원에서 $T^*$는 두 항목의 수반사상이고, 세 항목의 정의는 모두 $T^* = T$이다.
:::

## 예시와 반례

:::example[이차식의 상한으로 구한 노름]
$\mathbb{R}^2$에서 $T(x_1, x_2) = (x_1 + 2x_2,\ 2x_1 - 2x_2)$라 합시다. 행렬이 대칭이므로 $T$는 자기수반입니다. $\langle Tx, x \rangle = x_1^2 + 4x_1x_2 - 2x_2^2$이고, 고윳값은 $2$와 $-3$입니다. 단위벡터 $\frac{1}{\sqrt{5}}(1, -2)$에서 이차식의 값은 $\frac{1}{5}(1 - 8 - 8) = -3$입니다. 따라서 $\lVert T \rVert_{\mathrm{op}} = 3$이고, 노름을 정하는 것은 이차식의 가장 큰 값 $2$가 아니라 절댓값이 가장 큰 값입니다.
:::

:::example[곱셈 작용소]
$a \in \ell^\infty(I)$일 때 $\ell^2(I)$ 위의 [[operators-on-sequence-spaces|곱셈 작용소]] $\mathsf{M}_a$의 수반작용소는 $\mathsf{M}_{\overline{a}}$입니다. 그래서 $\mathsf{M}_a$가 자기수반인 것은 정확히 모든 $a(s)$가 실수일 때입니다. 이때 $\langle \mathsf{M}_a x, x \rangle = \sum_{s \in I} a(s)\, |x(s)|^2$이고, (9)의 분해는 $a$를 실수부와 허수부로 나누는 것입니다.
:::

:::counterexample[이차식이 0 인 실수 평면의 회전]
$\mathbb{K} = \mathbb{R}$이고 $R(x_1, x_2) = (-x_2, x_1)$이라 합시다. 모든 $x$에서 $\langle Rx, x \rangle = 0$은 실수이지만 $R^* = -R \ne R$입니다. (2)는 복소 스칼라에서만 성립합니다. 또 자기수반이 아니므로 (4)도 쓸 수 없습니다. $\lVert R \rVert_{\mathrm{op}} = 1$인데 이차식의 상한은 $0$입니다.
:::

:::counterexample[거듭제곱의 노름이 줄어드는 작용소]
$\mathbb{K}^2$에서 $T(x_1, x_2) = (x_2, 0)$이면 $\lVert T \rVert_{\mathrm{op}} = 1$이지만 $T^2 = o$입니다. $T$는 자기수반이 아닙니다. $T^*(y_1, y_2) = (0, y_1)$입니다.
:::

## 확인 질문

:::check[$H = \{0_H\}$일 때 (4)와 (5)는 어떻게 읽는가?]
$\mathscr{L}(H) = \{o\}$이고 노름은 $0$입니다. $\lVert x \rVert \le 1$인 벡터는 $0_H$ 하나이므로 (4)의 상한은 $0$이고 등식이 성립합니다. 단위벡터는 없어서 단위벡터에서만 취한 상한은 뜻이 없습니다. (5)는 $k \ge 1$에서 $0 = 0$입니다. $k = 0$이면 $\lVert T^0 \rVert_{\mathrm{op}} = 0$이고 $\lVert T \rVert_{\mathrm{op}}^0 = 1$이어서 등식이 깨집니다. 그래서 $k \ge 1$을 요구합니다.
:::

:::check[$T$가 자기수반이고 $T^3 = o$이면 $T = o$인가?]
그렇습니다. (5)에 의해 $\lVert T \rVert_{\mathrm{op}}^3 = \lVert T^3 \rVert_{\mathrm{op}} = 0$입니다. 자기수반이 아니면 앞의 반례처럼 $0$이 아닌 작용소의 거듭제곱이 $o$가 될 수 있습니다.
:::
