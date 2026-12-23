---
title: 힐베르트–슈미트 작용소
title_en: Hilbert–Schmidt Operator
aliases: [힐베르트–슈미트 노름, 힐베르트–슈미트 내적, Hilbert-Schmidt operator, Hilbert-Schmidt norm, Hilbert-Schmidt class]
kind: definition
field: functional-analysis
msc: ["47B10", "47B07", "46C05"]
level: undergrad
summary: 정규직교 기저의 원소를 보낸 값의 노름의 제곱을 모두 더한 것이 유한한 작용소를 힐베르트–슈미트 작용소라 한다. 그 합이 기저에 따라 달라지지 않는다는 것과 이런 작용소가 콤팩트라는 것을 증명하고, 콤팩트 자기수반작용소에서는 그 합이 고윳값의 제곱을 중복도만큼 더한 것임을 보인다.
requires: [compact-operator, finite-rank-approximation-of-compact-operators, spectral-theorem-for-compact-self-adjoint-operators, self-adjoint-operator, hilbert-space-adjoint, normed-space, hilbert-space, jordan-von-neumann-theorem, bounded-linear-operator, space-of-bounded-operators, orthogonal-decomposition-of-a-hilbert-space, orthonormal-family, orthonormal-basis-of-a-hilbert-space, sum-of-nonnegative-terms-over-a-set, extended-nonnegative-reals, absolutely-summable-scalar-function, lp-space-on-a-set, finitely-supported-and-null-functions, operators-on-sequence-spaces, matrices-and-linear-maps-over-a-field, dimension-over-a-field, matrix-space-metric, harmonic-series-diverges]
sources:
  - ref: arcozzi-functional-analysis
    loc: "4.3.2 Hilbert-Schmidt operators on Hilbert spaces, 정의와 Proposition 4.4 (p.104), Proposition 4.4 의 증명, Theorem 4.7 과 증명 (p.105), Exercise 4.4 (p.106); 4.3.3 The trace of a compact operator, 식 (4.3.12) (p.106); 4.4.2 Hilbert-Schmidt integral operators, Theorem 4.9 의 증명 (p.108)"
    checked: original
    note: "출처는 가분 힐베르트 공간 하나에서 자신으로 가는 유계 작용소에 대해, 정규직교 기저로 만든 무한 행렬의 성분의 절댓값의 제곱을 모두 더한 것으로 노름을 정한다. 이 항목은 기저의 원소를 보낸 값의 노름의 제곱을 더한다. 공역에도 기저가 있으면 파스발 항등식에 의해 두 합은 같다. Proposition 4.4 가 (1)의 (i)이고, 출처는 기저를 바꾸는 유니터리 작용소를 끼운 행렬의 곱을 펼쳐 합의 순서를 바꾼다. 이 항목은 정의역의 기저만으로 증명하고 0 이상인 항의 합만 다룬다. 작용소 노름과의 비교 (4.3.11)과 Theorem 4.7 이 (2)의 (i), (ii)이다. 출처는 행을 앞에서부터 유한 개 남겨 유한 계수 작용소를 만들고, 이 항목은 기저의 원소를 유한 개 남긴다. 힐베르트–슈미트 작용소 전체를 제곱합가능한 무한 행렬의 공간과 같게 보는 문장이 (4)의 (ii)에 해당하고, 출처는 두 공간이 서로 다른 경우를 Theorem 4.9 의 증명에서 쓴다. Exercise 4.4 는 자기수반인 힐베르트–슈미트 작용소를 스펙트럼으로 나타내기와 힐베르트–슈미트가 아닌 콤팩트 작용소 찾기로, (7)과 반례 '콤팩트이지만 힐베르트–슈미트가 아닌 작용소'가 이것과 겹친다. 4.3.3 은 양의 콤팩트 작용소의 대각 성분 ⟨e_n, Ae_n⟩ 의 합이 정규직교 기저를 바꾸어도 같다고 적는다. 반례 '대각 성분만 더하면 기저에 따라 달라지는 예'에서 더하는 것은 대각 성분 자체가 아니라 그 절댓값의 제곱이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 1절, 1.3 Inner product spaces 의 Example 1.3 (p.120); 5장 6절 연습문제 6.6 (p.150); 6장 3절 연습문제 3.11 (p.179); 6장 4절, 4.2 Operator norm of a linear transformation (p.182)"
    checked: original
    note: "모두 행렬의 경우이다. Example 1.3 은 행렬의 공간의 프로베니우스 내적으로 (4)의 (i)과 겹치고, 연습문제 6.6 은 유니터리 동치인 두 행렬의 성분의 절댓값의 제곱의 합이 같다는 것으로 (1)의 (i)과 겹친다. 4.2 는 'the Frobenius, or Hilbert-Schmidt norm' 이라는 이름을 쓰고, 작용소 노름이 이 노름 이하라는 것을 특잇값으로 보인다. (2)의 (i)과 (8)이 이것과 겹친다. 연습문제 3.11 은 두 노름이 같은 것을 행렬의 계수가 1 인 것으로 가리는 문제이고(영행렬에서도 두 노름은 같다), 두 노름을 견주는 예시 '두 노름의 차이'와 가깝다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이고, $H$, $H_0$, $H_1$, $H_2$, $H_3$은 $\mathbb{K}$ 위의 [[hilbert-space|힐베르트 공간]]이다. $\mathscr{L}(H_1, H_2)$는 [[space-of-bounded-operators|유계 작용소의 공간]], $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]], 수반작용소 $T^*$는 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]], 콤팩트 작용소와 유한 계수 작용소는 [[compact-operator|콤팩트 작용소]]의 것이다. 정규직교 집합은 [[orthonormal-family|정규직교 집합과 순서 없는 합]], 정규직교 기저는 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]], $\operatorname{span}_{\mathbb{K}} S$와 $\operatorname{proj}_M$은 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]], $\dim_{\mathbb{K}}$는 [[dimension-over-a-field|체 위의 차원]]의 것이다.

**제곱의 합.** $E$가 $H_1$의 정규직교 집합이고 $T \in \mathscr{L}(H_1, H_2)$이면
$$
\sum_{e \in E} \lVert Te \rVert^2 \in [0, \infty]
$$
는 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]이다. 이 합은 $[0, \infty]$의 원소로 늘 정해지고 $\infty$일 수 있다. 벡터의 순서 없는 합과 달리 합이 있는지를 따지지 않는다. $[0, \infty]$의 원소 사이의 부등식은 [[extended-nonnegative-reals]]의 것이다.

**힐베르트–슈미트 작용소.** $H_1$에 정규직교 기저가 있다고 하자. $T \in \mathscr{L}(H_1, H_2)$가 **힐베르트–슈미트 작용소**(Hilbert–Schmidt operator)인 것은 정확히 $H_1$의 정규직교 기저 $E$ 가운데 $\sum_{e \in E} \lVert Te \rVert^2 < \infty$인 것이 있을 때이다. 아래 (1)의 (i)에 의해 이 합은 기저 $E$에 따라 달라지지 않으므로, 기저 하나에서 확인하면 된다. 이때
$$
\lVert T \rVert_{\mathrm{HS}} = \Bigl( \sum_{e \in E} \lVert Te \rVert^2 \Bigr)^{1/2}
$$
을 $T$의 **힐베르트–슈미트 노름**(Hilbert–Schmidt norm)이라 한다. 힐베르트–슈미트 작용소 $H_1 \to H_2$ 전체의 집합을 $\operatorname{HS}(H_1, H_2)$로 쓴다. 이 말들은 정의역 $H_1$에 정규직교 기저가 있을 때만 쓴다. 공역 $H_2$에 정규직교 기저가 있다는 것은 적은 곳에서만 가정한다.

다음이 성립한다. (1)–(5)에서 $H_1$에 정규직교 기저가 있고 $T \in \mathscr{L}(H_1, H_2)$이다.

1. (기저에 따라 달라지지 않는다)
   - (i) $E$와 $E'$이 $H_1$의 정규직교 기저이면 $[0, \infty]$에서 $\sum_{e \in E} \lVert Te \rVert^2 = \sum_{e \in E'} \lVert Te \rVert^2$이다.
   - (ii) $E$가 $H_1$의 정규직교 기저이고 $S$가 $H_1$의 정규직교 집합이면 $\sum_{u \in S} \lVert Tu \rVert^2 \le \sum_{e \in E} \lVert Te \rVert^2$이다.
2. (작용소 노름과 콤팩트)
   - (i) $T \in \operatorname{HS}(H_1, H_2)$이면 $\lVert T \rVert_{\mathrm{op}} \le \lVert T \rVert_{\mathrm{HS}}$이다.
   - (ii) $E$가 $H_1$의 정규직교 기저, $F$가 $E$의 유한 부분집합이고 $M = \operatorname{span}_{\mathbb{K}} F$이면
     $$
     \begin{aligned}
     &\lVert T - T \operatorname{proj}_M \rVert_{\mathrm{op}}^2 \\
     &\quad \le \sum_{e \in E - F} \lVert Te \rVert^2
     \end{aligned}
     $$
     이다. 힐베르트–슈미트 작용소는 모두 콤팩트 작용소이다.
   - (iii) $(T_n)$이 $\operatorname{HS}(H_1, H_2)$의 수열이고 실수 $c \ge 0$이 모든 $n$에서 $\lVert T_n \rVert_{\mathrm{HS}} \le c$를 만족하며, 모든 $x \in H_1$에서 $(T_n x)$가 $Tx$로 수렴하면, $T \in \operatorname{HS}(H_1, H_2)$이고 $\lVert T \rVert_{\mathrm{HS}} \le c$이다.
3. (기저에서의 값으로 만들기) $E$가 $H_1$의 정규직교 기저이고 $w : E \to H_2$가 $\sum_{e \in E} \lVert w(e) \rVert^2 < \infty$인 함수이면, 모든 $e \in E$에서 $Te = w(e)$인 $T \in \operatorname{HS}(H_1, H_2)$가 정확히 하나 있다.
4. (내적)
   - (i) $\operatorname{HS}(H_1, H_2)$는 $\mathscr{L}(H_1, H_2)$의 부분공간이다. $E$가 $H_1$의 정규직교 기저이고 $S, T \in \operatorname{HS}(H_1, H_2)$이면 $e$에서의 값이 $\langle Se, Te \rangle$인 함수는 [[absolutely-summable-scalar-function|절대합가능]]하고
     $$
     \langle S, T \rangle_{\mathrm{HS}} = \sum_{e \in E} \langle Se, Te \rangle
     $$
     는 $\operatorname{HS}(H_1, H_2)$ 위의 내적이다. 이 내적은 기저 $E$에 따라 달라지지 않고, 이것이 정하는 노름은 $\lVert \cdot \rVert_{\mathrm{HS}}$이다.
   - (ii) $H_2$에도 정규직교 기저 $D$가 있으면, $T$를 $(e, f)$에서의 값이 $\langle Te, f \rangle$인 함수로 보내는 사상은 $\operatorname{HS}(H_1, H_2)$에서 $\ell^2(E \times D)$로 가는 전사인 유니터리 사상이다([[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]). 따라서 이때 $\operatorname{HS}(H_1, H_2)$는 힐베르트 공간이다.
5. (합성과 수반)
   - (i) $T \in \operatorname{HS}(H_1, H_2)$이고 $S \in \mathscr{L}(H_2, H_3)$이면 $ST \in \operatorname{HS}(H_1, H_3)$이고 $\lVert ST \rVert_{\mathrm{HS}} \le \lVert S \rVert_{\mathrm{op}} \lVert T \rVert_{\mathrm{HS}}$이다.
   - (ii) $T \in \operatorname{HS}(H_1, H_2)$이고 $H_0$에 정규직교 기저가 있으며 $R \in \mathscr{L}(H_0, H_1)$이면 $TR \in \operatorname{HS}(H_0, H_2)$이고 $\lVert TR \rVert_{\mathrm{HS}} \le \lVert T \rVert_{\mathrm{HS}} \lVert R \rVert_{\mathrm{op}}$이다.
   - (iii) $H_2$에도 정규직교 기저 $D$가 있고 $E$가 $H_1$의 정규직교 기저이면 $\sum_{e \in E} \lVert Te \rVert^2 = \sum_{f \in D} \lVert T^*f \rVert^2$이다. 따라서 $T$가 힐베르트–슈미트 작용소인 것은 정확히 $T^*$가 힐베르트–슈미트 작용소일 때이고, 이때 두 노름은 같다.
6. (기본 예) $H_1$과 $H$에 정규직교 기저가 있다고 하자.
   - (i) $u \in H_1$, $v \in H_2$이고 $Tx = \langle x, u \rangle v$이면 $\lVert T \rVert_{\mathrm{HS}} = \lVert u \rVert\, \lVert v \rVert$이다. 유한 계수 작용소 $H_1 \to H_2$는 모두 힐베르트–슈미트 작용소이다. 특히 $H_1$이 유한차원이면 모든 선형사상 $H_1 \to H_2$가 힐베르트–슈미트 작용소이다.
   - (ii) $M$이 $H$의 닫힌 부분공간이라 하자. $\operatorname{proj}_M$이 힐베르트–슈미트 작용소인 것은 정확히 $M$이 유한차원일 때이고, 이때 $\lVert \operatorname{proj}_M \rVert_{\mathrm{HS}}^2 = \dim_{\mathbb{K}} M$이다. $M = H$이면 $\operatorname{proj}_M$은 항등함수 $i_H$이다.
   - (iii) $I$가 집합이고 $a \in \ell^\infty(I)$라 하자. $\ell^2(I)$ 위의 [[operators-on-sequence-spaces|곱셈 작용소]] $\mathsf{M}_a$가 힐베르트–슈미트 작용소인 것은 정확히 $a \in \ell^2(I)$일 때이고, 이때 $\lVert \mathsf{M}_a \rVert_{\mathrm{HS}} = \lVert a \rVert_{\ell^2}$이다.
7. (콤팩트 자기수반작용소) $H$에 정규직교 기저 $E$가 있고 $T \in \mathscr{L}(H)$가 콤팩트 작용소이고 [[self-adjoint-operator|자기수반]]이라 하자. [[spectral-theorem-for-compact-self-adjoint-operators|콤팩트 자기수반작용소의 스펙트럼 정리]]에서처럼 $\Lambda$를 $T$의 $0$이 아닌 고윳값 전체의 집합, $V_\lambda$를 $\lambda$에 대한 고유공간이라 하면 $[0, \infty]$에서
   $$
   \begin{aligned}
   &\sum_{e \in E} \lVert Te \rVert^2 \\
   &\quad = \sum_{\lambda \in \Lambda} \lambda^2 \dim_{\mathbb{K}} V_\lambda
   \end{aligned}
   $$
   이다. 따라서 $T$가 힐베르트–슈미트 작용소인 것은 정확히 오른쪽이 유한할 때이다.
8. (행렬) $m$, $n$이 자연수이고 $A$가 성분이 $\mathbb{K}$의 원소인 $m \times n$ 행렬이면, 표준내적을 준 $\mathbb{K}^n$과 $\mathbb{K}^m$ 사이의 사상 $T_A$([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]])에서 $\lVert T_A \rVert_{\mathrm{HS}} = \lVert A \rVert_F$이다. 오른쪽은 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 프로베니우스 노름이다.
:::

:::english
The convention on scalars $\mathbb{K}$ is as in the entry on normed spaces, and $H$, $H_0$, $H_1$, $H_2$, $H_3$ are Hilbert spaces over $\mathbb{K}$. $\mathscr{L}(H_1, H_2)$ is as in the entry on the space of bounded operators, $\lVert \cdot \rVert_{\mathrm{op}}$ is as in the entry on bounded operators and the operator norm, the adjoint operator $T^*$ is as in the entry on the adjoint of an operator between Hilbert spaces, and compact operators and finite-rank operators are as in the entry on compact operators. Orthonormal sets are as in the entry on orthonormal sets and unordered sums, orthonormal bases are as in the entry on orthonormal bases of a Hilbert space, $\operatorname{span}_{\mathbb{K}} S$ and $\operatorname{proj}_M$ are as in the entry on orthogonal decomposition of a Hilbert space, and $\dim_{\mathbb{K}}$ is as in the entry on dimension over a field.

**Sums of squares.** If $E$ is an orthonormal set in $H_1$ and $T \in \mathscr{L}(H_1, H_2)$, then
$$
\sum_{e \in E} \lVert Te \rVert^2 \in [0, \infty]
$$
is a sum of nonnegative terms over a set. This sum is always defined as an element of $[0, \infty]$ and may be $\infty$. Unlike for unordered sums of vectors, there is no question whether the sum exists. Inequalities between elements of $[0, \infty]$ are as in the entry on the extended nonnegative reals.

**Hilbert–Schmidt operators.** Suppose that $H_1$ has an orthonormal basis. An operator $T \in \mathscr{L}(H_1, H_2)$ is a **Hilbert–Schmidt operator** exactly when there is an orthonormal basis $E$ of $H_1$ with $\sum_{e \in E} \lVert Te \rVert^2 < \infty$. By (i) of (1) below this sum does not depend on the basis $E$, so it is enough to check one basis. In this case
$$
\lVert T \rVert_{\mathrm{HS}} = \Bigl( \sum_{e \in E} \lVert Te \rVert^2 \Bigr)^{1/2}
$$
is called the **Hilbert–Schmidt norm** of $T$. We write $\operatorname{HS}(H_1, H_2)$ for the set of all Hilbert–Schmidt operators $H_1 \to H_2$. These words are used only when the domain $H_1$ has an orthonormal basis. That the codomain $H_2$ has an orthonormal basis is assumed only where it is stated.

The following hold. In (1)–(5), $H_1$ has an orthonormal basis and $T \in \mathscr{L}(H_1, H_2)$.

1. (Independence of the basis)
   - (i) If $E$ and $E'$ are orthonormal bases of $H_1$, then $\sum_{e \in E} \lVert Te \rVert^2 = \sum_{e \in E'} \lVert Te \rVert^2$ in $[0, \infty]$.
   - (ii) If $E$ is an orthonormal basis of $H_1$ and $S$ is an orthonormal set in $H_1$, then $\sum_{u \in S} \lVert Tu \rVert^2 \le \sum_{e \in E} \lVert Te \rVert^2$.
2. (Operator norm and compactness)
   - (i) If $T \in \operatorname{HS}(H_1, H_2)$, then $\lVert T \rVert_{\mathrm{op}} \le \lVert T \rVert_{\mathrm{HS}}$.
   - (ii) If $E$ is an orthonormal basis of $H_1$, $F$ is a finite subset of $E$ and $M = \operatorname{span}_{\mathbb{K}} F$, then
     $$
     \begin{aligned}
     &\lVert T - T \operatorname{proj}_M \rVert_{\mathrm{op}}^2 \\
     &\quad \le \sum_{e \in E - F} \lVert Te \rVert^2.
     \end{aligned}
     $$
     Every Hilbert–Schmidt operator is a compact operator.
   - (iii) If $(T_n)$ is a sequence in $\operatorname{HS}(H_1, H_2)$, a real number $c \ge 0$ satisfies $\lVert T_n \rVert_{\mathrm{HS}} \le c$ for every $n$, and $(T_n x)$ converges to $Tx$ for every $x \in H_1$, then $T \in \operatorname{HS}(H_1, H_2)$ and $\lVert T \rVert_{\mathrm{HS}} \le c$.
3. (Building from values on a basis) If $E$ is an orthonormal basis of $H_1$ and $w : E \to H_2$ is a function with $\sum_{e \in E} \lVert w(e) \rVert^2 < \infty$, then there is exactly one $T \in \operatorname{HS}(H_1, H_2)$ with $Te = w(e)$ for every $e \in E$.
4. (Inner product)
   - (i) $\operatorname{HS}(H_1, H_2)$ is a subspace of $\mathscr{L}(H_1, H_2)$. If $E$ is an orthonormal basis of $H_1$ and $S, T \in \operatorname{HS}(H_1, H_2)$, then the function whose value at $e$ is $\langle Se, Te \rangle$ is absolutely summable, and
     $$
     \langle S, T \rangle_{\mathrm{HS}} = \sum_{e \in E} \langle Se, Te \rangle
     $$
     is an inner product on $\operatorname{HS}(H_1, H_2)$. This inner product does not depend on the basis $E$, and the norm it determines is $\lVert \cdot \rVert_{\mathrm{HS}}$.
   - (ii) If $H_2$ also has an orthonormal basis $D$, then the map sending $T$ to the function whose value at $(e, f)$ is $\langle Te, f \rangle$ is a surjective unitary map from $\operatorname{HS}(H_1, H_2)$ to $\ell^2(E \times D)$. Hence in this case $\operatorname{HS}(H_1, H_2)$ is a Hilbert space.
5. (Composition and adjoint)
   - (i) If $T \in \operatorname{HS}(H_1, H_2)$ and $S \in \mathscr{L}(H_2, H_3)$, then $ST \in \operatorname{HS}(H_1, H_3)$ and $\lVert ST \rVert_{\mathrm{HS}} \le \lVert S \rVert_{\mathrm{op}} \lVert T \rVert_{\mathrm{HS}}$.
   - (ii) If $T \in \operatorname{HS}(H_1, H_2)$, $H_0$ has an orthonormal basis and $R \in \mathscr{L}(H_0, H_1)$, then $TR \in \operatorname{HS}(H_0, H_2)$ and $\lVert TR \rVert_{\mathrm{HS}} \le \lVert T \rVert_{\mathrm{HS}} \lVert R \rVert_{\mathrm{op}}$.
   - (iii) If $H_2$ also has an orthonormal basis $D$ and $E$ is an orthonormal basis of $H_1$, then $\sum_{e \in E} \lVert Te \rVert^2 = \sum_{f \in D} \lVert T^*f \rVert^2$. Hence $T$ is a Hilbert–Schmidt operator exactly when $T^*$ is a Hilbert–Schmidt operator, and in that case the two norms are equal.
6. (Basic examples) Suppose that $H_1$ and $H$ have orthonormal bases.
   - (i) If $u \in H_1$, $v \in H_2$ and $Tx = \langle x, u \rangle v$, then $\lVert T \rVert_{\mathrm{HS}} = \lVert u \rVert\, \lVert v \rVert$. Every finite-rank operator $H_1 \to H_2$ is a Hilbert–Schmidt operator. In particular, if $H_1$ is finite-dimensional, then every linear map $H_1 \to H_2$ is a Hilbert–Schmidt operator.
   - (ii) Let $M$ be a closed subspace of $H$. The operator $\operatorname{proj}_M$ is a Hilbert–Schmidt operator exactly when $M$ is finite-dimensional, and in that case $\lVert \operatorname{proj}_M \rVert_{\mathrm{HS}}^2 = \dim_{\mathbb{K}} M$. If $M = H$, then $\operatorname{proj}_M$ is the identity function $i_H$.
   - (iii) Let $I$ be a set and $a \in \ell^\infty(I)$. The multiplication operator $\mathsf{M}_a$ on $\ell^2(I)$ is a Hilbert–Schmidt operator exactly when $a \in \ell^2(I)$, and in that case $\lVert \mathsf{M}_a \rVert_{\mathrm{HS}} = \lVert a \rVert_{\ell^2}$.
7. (Compact self-adjoint operators) Let $H$ have an orthonormal basis $E$, and let $T \in \mathscr{L}(H)$ be a compact operator and self-adjoint. As in the spectral theorem for compact self-adjoint operators, let $\Lambda$ be the set of all nonzero eigenvalues of $T$ and $V_\lambda$ the eigenspace for $\lambda$. Then in $[0, \infty]$
   $$
   \begin{aligned}
   &\sum_{e \in E} \lVert Te \rVert^2 \\
   &\quad = \sum_{\lambda \in \Lambda} \lambda^2 \dim_{\mathbb{K}} V_\lambda.
   \end{aligned}
   $$
   Hence $T$ is a Hilbert–Schmidt operator exactly when the right-hand side is finite.
8. (Matrices) If $m$, $n$ are natural numbers and $A$ is an $m \times n$ matrix with entries in $\mathbb{K}$, then for the map $T_A$ between $\mathbb{K}^n$ and $\mathbb{K}^m$ with the standard inner products we have $\lVert T_A \rVert_{\mathrm{HS}} = \lVert A \rVert_F$. The right-hand side is the Frobenius norm of the entry on the norm and metric on spaces of matrices.
:::

## 직관

행렬의 크기를 재는 쉬운 방법은 성분의 절댓값의 제곱을 모두 더하는 것입니다. 열마다 더하면, 기저의 벡터를 보낸 값의 길이의 제곱을 모두 더하는 일이 됩니다. 이 말은 행렬 없이도 뜻이 있으므로 힐베르트 공간의 작용소로 옮길 수 있습니다. 무한차원에서는 합이 $\infty$일 수 있고, 유한한 것만 힐베르트–슈미트 작용소라 부릅니다.

기저를 바꾸어도 합이 같은 까닭은 파스발 항등식입니다. $\lVert Te \rVert^2$을 공역의 방향마다 나누어 $|\langle Te, f \rangle|^2$의 합으로 쓰고, 이것을 $|\langle e, T^*f \rangle|^2$으로 읽습니다. $e$에 대해 먼저 더하면 $\lVert T^*f \rVert^2$이 되어 정의역의 기저가 사라집니다. 모든 항이 $0$ 이상이므로 더하는 순서는 마음대로 바꿀 수 있습니다. 증명에서는 공역의 방향을 유한 개만 씁니다. 그래서 공역에 기저가 있다고 가정하지 않아도 됩니다.

힐베르트–슈미트 작용소가 콤팩트인 까닭은 급수의 꼬리와 같습니다. 합이 유한하면 기저의 원소 유한 개를 뺀 나머지에서의 합이 작고, 그 합이 작용소 노름의 오차를 누릅니다. 거꾸로는 성립하지 않을 수 있습니다. (6)의 (iii)에서 $\mathsf{M}_a$가 콤팩트이려면 $a$가 $0$으로 가기만 하면 되지만, 힐베르트–슈미트이려면 $a$의 제곱의 합까지 유한해야 합니다.

(7)은 이 합을 고윳값으로 읽습니다. 고유벡터로 된 정규직교 기저에서 재면 합은 고윳값의 제곱을 중복도만큼 더한 것입니다. 그런 기저를 모르더라도 아무 기저에서나 재면 같은 값이 나옵니다.

## 증명

:::idea
모든 것은 다음 부등식에서 나온다. $D$가 $H_2$의 유한한 정규직교 집합이면 $\sum_{f \in D} \lVert T^*f \rVert^2 \le \sum_{e \in E} \lVert Te \rVert^2$이다. 유한 개의 벡터 $u$에서의 $\lVert Tu \rVert^2$의 합은 그런 $D$를 써서 왼쪽 꼴로 누를 수 있다.
:::

:::hint
유한집합 $F \subseteq S$에서 $T(F)$의 생성은 유한차원이다. 그 정규직교 기저를 $D$로 잡아 보라.
:::

:::hint
(2)의 (i)에서 단위벡터 $x$ 하나로 된 집합 $\{x\}$는 정규직교 집합이다.
:::

:::hint
(3)에서는 $\ell^2(E)$에서 $e_u$를 $w(u)$로 보내는 작용소를 만들고 계수함수를 앞에 붙인다.
:::

:::proof
$E$는 $H_1$의 정규직교 기저를 나타낸다. $0$ 이상인 항의 합의 성질은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 것이고, 그 (9)로 합의 순서를 바꾼다.

**보조 부등식.** $D$가 $H_2$의 유한한 정규직교 집합이면 $\sum_{f \in D} \lVert T^*f \rVert^2 \le \sum_{e \in E} \lVert Te \rVert^2$이다. 실제로 $|\langle T^*f, e \rangle| = |\langle Te, f \rangle|$이므로
$$
\begin{aligned}
\sum_{f \in D} \lVert T^*f \rVert^2 &= \sum_{f \in D} \sum_{e \in E} |\langle Te, f \rangle|^2 \\
&= \sum_{e \in E} \sum_{f \in D} |\langle Te, f \rangle|^2 \\
&\le \sum_{e \in E} \lVert Te \rVert^2
\end{aligned}
$$
이다. 첫 등식은 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (1)의 (e)이고, 부등식은 [[orthonormal-family|정규직교 집합과 순서 없는 합]]의 (3)의 (ii)의 베셀 부등식이다.

**(1).** (ii) $F$가 $S$의 유한 부분집합이라 하자. $\operatorname{span}_{\mathbb{K}} T(F)$는 유한차원이므로 유한한 정규직교 기저 $D$를 갖는다(힐베르트 공간의 정규직교 기저의 (4)의 (ii)). $u \in F$이면 $Tu$가 이 부분공간에 들므로
$$
\begin{aligned}
\sum_{u \in F} \lVert Tu \rVert^2 &= \sum_{u \in F} \sum_{f \in D} |\langle Tu, f \rangle|^2 \\
&= \sum_{f \in D} \sum_{u \in F} |\langle T^*f, u \rangle|^2 \\
&\le \sum_{f \in D} \lVert T^*f \rVert^2
\end{aligned}
$$
이다. 부등식은 정규직교 집합 $F$에 쓴 베셀 부등식이다. 보조 부등식에 의해 이것은 $\sum_{e \in E} \lVert Te \rVert^2$ 이하이다. $F$는 임의의 유한 부분집합이므로 집합 위의 0 이상인 항의 합의 (2)의 (iii)에 의해 (ii)를 얻는다. (i)은 (ii)를 $S = E'$에, 그리고 $E$와 $E'$을 바꾸어 쓴 것이다.

**(2).** (i) $x$가 $H_1$의 단위벡터이면 $\{x\}$는 정규직교 집합이므로 (1)의 (ii)에 의해 $\lVert Tx \rVert^2 \le \lVert T \rVert_{\mathrm{HS}}^2$이다. [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (3)에 의해 $\lVert T \rVert_{\mathrm{op}} \le \lVert T \rVert_{\mathrm{HS}}$이다.

(ii) $R = T - T \operatorname{proj}_M$이라 하자. $e \in F$이면 $Re = 0_{H_2}$이고, $e \in E - F$이면 $e \in F^\perp = M^\perp$이므로 $Re = Te$이다. 따라서 $\sum_{e \in E} \lVert Re \rVert^2 = \sum_{e \in E - F} \lVert Te \rVert^2$이다. 이 값이 $\infty$이면 보일 것이 없고, 유한하면 $R$에 (i)을 쓴다. $T$가 힐베르트–슈미트 작용소이고 $\varepsilon > 0$이라 하자. [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수와 유한 부분합]]의 (4)의 (ii)에 의해 $\sum_{e \in E - F} \lVert Te \rVert^2 < \varepsilon^2$인 유한집합 $F \subseteq E$가 있다. $T \operatorname{proj}_M$은 상이 유한차원이므로 콤팩트이고 $\lVert T - T \operatorname{proj}_M \rVert_{\mathrm{op}} < \varepsilon$이다. [[compact-operator|콤팩트 작용소]]의 (5)에 의해 $T$는 콤팩트이다.

(iii) $F$가 $E$의 유한 부분집합이면 모든 $n$에서 $\sum_{e \in F} \lVert T_n e \rVert^2 \le c^2$이다. 항이 유한 개이고 $e$마다 $\lVert T_n e \rVert$가 $\lVert Te \rVert$로 수렴하므로 $\sum_{e \in F} \lVert Te \rVert^2 \le c^2$이다. $F$에 대한 상한을 취하면 된다.

**(3).** $c^2 = \sum_{e \in E} \lVert w(e) \rVert^2$인 $c \ge 0$을 잡는다. $\xi \in \mathrm{c}_{00}(E)$가 유한집합 $F$ 밖에서 $0$이면 삼각부등식과 코시–슈바르츠 부등식에 의해
$$
\begin{aligned}
&\Bigl\lVert \sum_{e \in F} \xi(e)\, w(e) \Bigr\rVert \\
&\quad \le \sum_{e \in F} |\xi(e)|\, \lVert w(e) \rVert \\
&\quad \le c\, \lVert \xi \rVert_{\ell^2}
\end{aligned}
$$
이다. [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (5)의 (ii)에 의해, $\ell^2(E)$에서 $e \in E$의 한 점의 함수를 $w(e)$로 보내는 $T' \in \mathscr{L}(\ell^2(E), H_2)$가 있다. $T = T' \mathsf{C}_E$로 둔다. $\mathsf{C}_E$는 $H_1$의 벡터를 계수함수로 보내는 유계 작용소이고, $e \in E$의 계수함수는 $e$의 한 점의 함수이므로 $Te = w(e)$이다. 제곱의 합이 $c^2$이므로 $T$는 힐베르트–슈미트 작용소이다. 유일성은 힐베르트 공간의 정규직교 기저의 (6)이다.

**(4).** (i) $S, T \in \operatorname{HS}(H_1, H_2)$, $\alpha \in \mathbb{K}$라 하자. $\lVert (\alpha S + T)e \rVert^2 \le 2|\alpha|^2 \lVert Se \rVert^2 + 2\lVert Te \rVert^2$이므로 $\alpha S + T$는 힐베르트–슈미트 작용소이고, 영사상도 그렇다. $|\langle Se, Te \rangle| \le \lVert Se \rVert\, \lVert Te \rVert \le \frac{1}{2}(\lVert Se \rVert^2 + \lVert Te \rVert^2)$이므로 $\langle Se, Te \rangle$는 절대합가능하다. [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수와 유한 부분합]]의 (2)의 (i)에 의해 $\langle S, T \rangle_{\mathrm{HS}}$는 첫째 자리에 대하여 선형이고 $\langle T, S \rangle_{\mathrm{HS}} = \overline{\langle S, T \rangle_{\mathrm{HS}}}$이다. $\langle T, T \rangle_{\mathrm{HS}} = \lVert T \rVert_{\mathrm{HS}}^2 \ge 0$이고, 이것이 $0$이면 (2)의 (i)에 의해 $T = o$이다. 따라서 내적이다. 노름이 기저에 따라 달라지지 않고 내적은 노름으로 정해지므로([[jordan-von-neumann-theorem|요르단–폰 노이만 정리]]의 (2)) 내적도 기저에 따라 달라지지 않는다.

(ii) $T$가 가는 함수를 $\Phi T$라 하자. 토넬리와 힐베르트 공간의 정규직교 기저의 (1)의 (e)에 의해
$$
\begin{aligned}
&\sum_{(e, f) \in E \times D} |\langle Te, f \rangle|^2 \\
&\quad = \sum_{e \in E} \lVert Te \rVert^2
\end{aligned}
$$
이므로 $\Phi T \in \ell^2(E \times D)$이고 $\Phi$는 노름을 지키는 선형사상이다. $\xi \in \ell^2(E \times D)$라 하자. $e \in E$마다 $f$에서의 값이 $\xi(e, f)$인 함수는 $\ell^2(D)$에 들므로 $w(e) = \sum_{f \in D} \xi(e, f)\, f \in H_2$가 정해지고 $\lVert w(e) \rVert^2 = \sum_{f \in D} |\xi(e, f)|^2$이다(정규직교 집합과 순서 없는 합의 (4)의 (i)). $\sum_{e \in E} \lVert w(e) \rVert^2 = \lVert \xi \rVert_{\ell^2}^2 < \infty$이므로 (3)의 $T$가 있고, $\langle Te, f \rangle = \xi(e, f)$이므로 $\Phi T = \xi$이다. $\Phi$는 전사이다. 내적은 노름으로 정해지므로 $\Phi$는 내적도 보존한다. $\ell^2(E \times D)$는 힐베르트 공간이므로 [[hilbert-space|힐베르트 공간]]의 (8)에 의해 $\operatorname{HS}(H_1, H_2)$도 힐베르트 공간이다.

**(5).** (i) $\lVert STe \rVert \le \lVert S \rVert_{\mathrm{op}} \lVert Te \rVert$를 제곱해 더한다.

(ii) $F$가 $H_0$의 정규직교 기저의 유한 부분집합이고 $D$가 $\operatorname{span}_{\mathbb{K}} TR(F)$의 유한한 정규직교 기저라 하자. (1)의 (ii)의 계산을 $TR$에 하고 $(TR)^* = R^*T^*$와 보조 부등식을 쓰면
$$
\begin{aligned}
\sum_{u \in F} \lVert TRu \rVert^2 &\le \sum_{f \in D} \lVert R^*T^*f \rVert^2 \\
&\le \lVert R^* \rVert_{\mathrm{op}}^2 \sum_{f \in D} \lVert T^*f \rVert^2 \\
&\le \lVert R \rVert_{\mathrm{op}}^2 \lVert T \rVert_{\mathrm{HS}}^2
\end{aligned}
$$
이다. 마지막에는 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]]의 (3)의 $\lVert R^* \rVert_{\mathrm{op}} = \lVert R \rVert_{\mathrm{op}}$도 썼다. $F$에 대한 상한을 취한다.

(iii) 보조 부등식의 계산에서 $D$가 $H_2$의 정규직교 기저이면 마지막 부등식이 등식이 된다. $D$가 무한집합이어도 토넬리에 의해 순서를 바꿀 수 있다. $(T^*)^* = T$이므로 나머지가 따라온다.

**(6).** (i) $\sum_{e \in E} |\langle e, u \rangle|^2 \lVert v \rVert^2 = \lVert u \rVert^2 \lVert v \rVert^2$이다. [[finite-rank-approximation-of-compact-operators|콤팩트 작용소의 유한 계수 어림]]의 (3)에 의해 유한 계수 작용소는 이런 작용소 유한 개의 합이므로 (4)의 (i)에 의해 힐베르트–슈미트 작용소이다. $H_1$이 유한차원이면 콤팩트 작용소의 (6)에 의해 모든 선형사상 $H_1 \to H_2$가 유한 계수 작용소이다.

(ii) $M$이 유한차원이고 $D$가 $M$의 정규직교 기저이면, 임의의 $x \in H$에서 $\lVert \operatorname{proj}_M x \rVert^2 = \sum_{f \in D} |\langle x, f \rangle|^2$이므로
$$
\begin{aligned}
&\sum_{e \in E'} \lVert \operatorname{proj}_M e \rVert^2 \\
&\quad = \sum_{f \in D} \sum_{e \in E'} |\langle f, e \rangle|^2 \\
&\quad = \sum_{f \in D} \lVert f \rVert^2 = \dim_{\mathbb{K}} M
\end{aligned}
$$
이다. 여기서 $E'$은 $H$의 정규직교 기저이다. 거꾸로 $\operatorname{proj}_M$이 힐베르트–슈미트 작용소이면 (2)의 (ii)에 의해 콤팩트이고, 콤팩트 작용소의 (8)에 의해 $M = \operatorname{Ker}(i_H - \operatorname{proj}_M)$은 유한차원이다.

(iii) 한 점의 함수 $e_s$ 전체는 $\ell^2(I)$의 정규직교 기저이고([[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (1)의 (b)) $\lVert \mathsf{M}_a e_s \rVert = |a(s)|$이다. 제곱해 더하면 된다.

**(7).** 콤팩트 자기수반작용소의 스펙트럼 정리의 (4)에 의해 $\lVert Te \rVert^2 = \sum_{\lambda \in \Lambda} \lambda^2 \lVert \operatorname{proj}_{V_\lambda} e \rVert^2$이다. 합의 순서를 바꾸고 (6)의 (ii)를 유한차원인 $V_\lambda$에 쓰면
$$
\begin{aligned}
&\sum_{e \in E} \lVert Te \rVert^2 \\
&\quad = \sum_{\lambda \in \Lambda} \lambda^2 \sum_{e \in E} \lVert \operatorname{proj}_{V_\lambda} e \rVert^2 \\
&\quad = \sum_{\lambda \in \Lambda} \lambda^2 \dim_{\mathbb{K}} V_\lambda
\end{aligned}
$$
이다.

**(8).** $\mathbb{K}^n$의 표준기저 $e_1, \dots, e_n$은 정규직교 기저이고 $T_A e_k$는 $A$의 $k$번째 열이다. $\lVert T_A e_k \rVert^2$은 그 열의 성분의 절댓값의 제곱의 합이므로, $k$에 대해 더하면 $\lVert A \rVert_F^2$이다.
:::

## 예시와 반례

:::example[두 기저에서 잰 같은 합]
$\mathbb{R}^2$에서 $T(x_1, x_2) = (x_1 + 2x_2,\ x_2)$라 합시다. 표준기저에서는 $T(1, 0) = (1, 0)$, $T(0, 1) = (2, 1)$이므로 합은 $1 + 5 = 6$입니다. $u = \frac{1}{\sqrt{2}}(1, 1)$, $v = \frac{1}{\sqrt{2}}(1, -1)$로 된 기저에서는 $Tu = \frac{1}{\sqrt{2}}(3, 1)$, $Tv = \frac{1}{\sqrt{2}}(-1, -1)$이므로 합은 $5 + 1 = 6$입니다. 항은 다르지만 합은 같습니다.
:::

:::example[두 노름의 차이]
$\ell^2(\mathbb{N})$에서 $a(n) = 2^{-n}$이면 $\sum_{n=1}^{\infty} 4^{-n} = \frac{1}{3}$이므로 $\mathsf{M}_a$는 힐베르트–슈미트 작용소이고 $\lVert \mathsf{M}_a \rVert_{\mathrm{HS}} = \frac{1}{\sqrt{3}}$입니다. 작용소 노름은 $a$의 값의 상한 $\frac{1}{2}$입니다. 처음 $N$개의 $e_n$만 남긴 작용소와의 차이는 작용소 노름으로 $2^{-(N+1)}$이고, (2)의 (ii)가 주는 어림은 $\frac{1}{\sqrt{3}}\, 2^{-N}$입니다.
:::

:::counterexample[콤팩트이지만 힐베르트–슈미트가 아닌 작용소]
$\ell^2(\mathbb{N})$에서 $a(n) = \frac{1}{\sqrt{n}}$이라 합시다. $a$는 $0$으로 가므로 $\mathsf{M}_a$는 콤팩트 작용소입니다. 그러나 $\sum_{n=1}^{\infty} a(n)^2$은 [[harmonic-series-diverges|조화급수]]이고 발산하므로 $\mathsf{M}_a$는 힐베르트–슈미트 작용소가 아닙니다.
:::

:::counterexample[대각 성분만 더하면 기저에 따라 달라지는 예]
$\mathbb{R}^2$에서 $T(x_1, x_2) = (x_2, x_1)$이라 합시다. 표준기저에서 $|\langle Te, e \rangle|^2$의 합은 $0$입니다. $\frac{1}{\sqrt{2}}(1, 1)$과 $\frac{1}{\sqrt{2}}(1, -1)$은 고윳값 $1$과 $-1$에 속하는 고유벡터이므로, 이 기저에서는 합이 $2$입니다. $\lVert Te \rVert^2$의 합은 두 기저에서 모두 $2$입니다. 정의에서 모든 방향의 성분을 더하는 까닭입니다.
:::

## 확인 질문

:::check[제곱하지 않고 $\lVert Te \rVert$를 더해도 기저에 따라 달라지지 않는가?]
달라질 수 있습니다. $\mathbb{R}^2$에서 $T(x_1, x_2) = (x_1, 0)$이면 표준기저에서 $\lVert Te \rVert$의 합은 $1$입니다. $\frac{1}{\sqrt{2}}(1, 1)$, $\frac{1}{\sqrt{2}}(1, -1)$로 된 기저에서는 두 값이 모두 $\frac{1}{\sqrt{2}}$이므로 합이 $\sqrt{2}$입니다. 제곱을 더하면 두 기저에서 모두 $1$입니다.
:::

:::check[$i_H$가 힐베르트–슈미트 작용소인 것은 언제이고, 그때 두 노름은 얼마인가?]
(6)의 (ii)에서 $M = H$로 두면 정확히 $H$가 유한차원일 때이고 $\lVert i_H \rVert_{\mathrm{HS}} = \sqrt{\dim_{\mathbb{K}} H}$입니다. $H \ne \{0_H\}$이면 $\lVert i_H \rVert_{\mathrm{op}} = 1$이므로 두 노름은 $H$가 $1$차원일 때만 같습니다. $H = \{0_H\}$이면 정규직교 기저가 $\emptyset$이고 두 노름은 모두 $0$입니다.
:::

:::check[$U \in \mathscr{L}(H_1)$이 전사인 유니터리 사상이고 $T$가 힐베르트–슈미트 작용소이면 $\lVert TU \rVert_{\mathrm{HS}}$는 얼마인가?]
$\lVert T \rVert_{\mathrm{HS}}$입니다. $E$가 $H_1$의 정규직교 기저이면 $\{Ue : e \in E\}$도 $H_1$의 정규직교 기저이고, $\lVert TUe \rVert^2$의 합은 이 기저에서 잰 $T$의 합입니다. $U$가 전사가 아니면 $\{Ue : e \in E\}$는 정규직교 집합일 뿐이므로 $\lVert T \rVert_{\mathrm{HS}}$ 이하라는 것만 압니다.
:::
