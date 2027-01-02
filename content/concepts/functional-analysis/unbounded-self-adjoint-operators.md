---
title: 유계가 아닌 자기수반작용소
title_en: Unbounded Self-Adjoint Operators
aliases: [조밀하게 정의된 작용소, 대칭작용소, 닫힌 작용소의 폐포, 본질적으로 자기수반, 작용소의 심, 분해집합, 자기수반성의 판정, unbounded self-adjoint operator, symmetric operator, essentially self-adjoint, core of an operator, resolvent set]
kind: definition
field: functional-analysis
msc: ["47B25", "47A10", "81Q10"]
level: grad
summary: 조밀한 부분공간에서만 정의된 작용소의 수반, 대칭, 닫힘, 폐포, 자기수반을 정한다. 대칭작용소가 자기수반인지는 허수를 더한 작용소의 상이 전체인지로 판정한다. 자기수반작용소의 스펙트럼은 실수이고, 분해 작용소의 노름은 스펙트럼까지의 거리의 역수이며, 외딴 스펙트럼 점은 고윳값이다. 고유벡터의 정규직교 기저가 있으면 스펙트럼은 고윳값의 폐포이다.
requires: [hilbert-space, space-of-bounded-operators, self-adjoint-operator, hilbert-space-adjoint, dense-subset, orthogonal-decomposition-of-a-hilbert-space, extension-from-a-dense-subspace, spectrum-of-an-operator, spectrum-of-a-self-adjoint-operator, riesz-projection, unitary-groups-and-their-generators, orthonormal-basis-of-a-hilbert-space, fourier-basis-of-square-integral-completion, complex-l2-and-sobolev-spaces, sobolev-functions-on-an-interval, multiplication-by-unbounded-functions-in-l2, fourier-transform-on-l2-of-rn, sobolev-spaces-on-rn-by-fourier]
sources:
  - ref: moretti-foundations-of-quantum-mechanics
    loc: "§2.1–2.2, 정의 21, 27, 31, 46, 비고 32, 명제 38, 따름정리 43, 예 44, pp. 20–28"
    checked: original
    note: "수반, 닫힌 작용소, 대칭, 자기수반, 본질적으로 자기수반의 정의를 여기에서 가져왔다. 출처는 본질적으로 자기수반인 것을 수반작용소가 자기수반인 것으로 정하고, 대칭작용소에서 그것이 폐포가 자기수반인 것과 같다고 비고 32 (c)에 적는다(p.23). 출처의 내적은 둘째 자리에 대하여 선형이다. 따름정리 43 은 (10)과, 예 44 (1)의 자리의 작용소는 (6)의 (i)과 겹친다. 닫힘과 폐포를 수열 대신 ε 로 쓴 것과 번호 붙은 성질의 증명은 이 사이트의 것이다."
  - ref: laugesen-spectral-theory-pde
    loc: "17장, 정리 17.3, 명제 17.4, 보조정리 17.6, pp. 101–106; 18장, 분해집합의 정의와 정리 18.2, 18.3, pp. 107–109"
    checked: original
    note: "분해집합과 스펙트럼의 정의를 견주었다. 수반이 닫혀 있다는 정리 17.3 과 명제 17.4 는 (1)에, 유계인 경우의 보조정리 17.6 은 (7)에, 스펙트럼이 실수라는 정리 18.2 는 (5)의 (i)에, 근사 고유벡터로 스펙트럼을 적는 정리 18.3 은 (5)의 (iii)에 해당한다."
  - ref: simon-kato-work-on-quantum-mechanics
    loc: "§7, 정리 7.3 의 Remark 2, 3, p. 62"
    checked: original
    note: "A ± iκ 의 상이 전체인지로 하는 자기수반성의 판정을 폰 노이만의 것으로 적고 증명하며, 가토–렐리히 정리의 증명에 쓴다. 이 항목의 (3)의 (i)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$는 스칼라가 $\mathbb{C}$인 [[hilbert-space|힐베르트 공간]]이고 내적은 첫째 자리에 대하여 선형이다. $\mathscr{L}(H)$는 [[space-of-bounded-operators|유계 작용소의 공간]], $\operatorname{proj}_M$은 [[orthogonal-decomposition-of-a-hilbert-space|직교사영]]이다.

**작용소와 정의역.** 이 항목에서 $H$의 **작용소** $A$는 $H$의 [[dense-subset|조밀]]한 부분공간 $D(A)$와 선형사상 $A : D(A) \to H$의 쌍이다. $D(A)$를 $A$의 **정의역**이라 한다. 두 작용소가 같다는 것은 정의역까지 같다는 뜻이다. $D(A) \subseteq D(B)$이고 $D(A)$에서 $Ax = Bx$이면 $A \subseteq B$로 쓰고 $B$를 $A$의 **확장**이라 한다. $z \in \mathbb{C}$이면 $A - z$는 $D(A)$에서 $x$를 $Ax - zx$로 보내는 작용소이고, 그 상을 $\operatorname{Ran}(A - z)$로 쓴다.

**수반.** $y \in H$ 가운데 모든 $x \in D(A)$에서 $\langle Ax, y \rangle = \langle x, z \rangle$인 $z \in H$가 있는 것 전체를 $D(A^*)$로 쓴다. $D(A)$가 조밀하므로 $z$는 하나뿐이고, $A^*y = z$로 둔다. $D(A^*)$는 부분공간이고 $A^* : D(A^*) \to H$는 선형이지만, $D(A^*)$가 조밀하다는 말은 정의에 없다.

**대칭과 자기수반.** 모든 $x, y \in D(A)$에서 $\langle Ax, y \rangle = \langle x, Ay \rangle$이면 $A$를 **대칭작용소**(symmetric operator)라 한다. $D(A^*) = D(A)$이고 그 위에서 $A^* = A$이면 $A$가 **자기수반**(self-adjoint)이라 한다.

**닫힘과 폐포.** $(x, y) \in H \times H$가 모든 $\varepsilon > 0$에 대하여 $\lVert x - x' \rVert < \varepsilon$이고 $\lVert y - Ax' \rVert < \varepsilon$인 $x' \in D(A)$를 가지면, $(x, y)$를 $A$의 **극한쌍**이라 하자. 모든 극한쌍 $(x, y)$에서 $x \in D(A)$이고 $Ax = y$이면 $A$가 **닫혀 있다**(closed)고 한다. 수반 $A^*$의 닫힘도 같은 말로 정한다. 극한쌍 $(x, y)$의 $y$가 $x$마다 많아야 하나이면 $x$를 $y$로 보내는 작용소를 $A$의 **폐포**라 하고 $\overline{A}$로 쓴다.

대칭작용소 $A$의 폐포는 아래 (1)에 의해 있다. $\overline{A}$가 자기수반이면 $A$가 **본질적으로 자기수반**(essentially self-adjoint)이라 한다. $A$가 닫혀 있고 $D$가 $D(A)$의 조밀한 부분공간일 때, $A$를 $D$로 제한한 것의 폐포가 $A$이면 $D$를 $A$의 **심**(core)이라 한다.

**스펙트럼.** $A - z : D(A) \to H$가 전단사이고 역함수가 $\mathscr{L}(H)$의 원소인 $z \in \mathbb{C}$ 전체를 $A$의 **분해집합**(resolvent set)이라 하고, 그 밖의 복소수 전체를 $A$의 **스펙트럼** $\operatorname{Sp}(A)$라 한다. $z$가 분해집합에 들면 $(A - z)^{-1} \in \mathscr{L}(H)$를 **분해 작용소**(resolvent)라 한다. $x \ne 0_H$이 $D(A)$에 들고 $Ax = zx$이면 $z$는 $A$의 **고윳값**, $x$는 **고유벡터**이다.

다음이 성립한다. $A$, $B$는 $H$의 작용소이다.

1. (수반과 폐포)
   - (i) $A^*$는 닫혀 있다. $A \subseteq B$이면 $D(B^*) \subseteq D(A^*)$이고 그 위에서 $A^*y = B^*y$이다.
   - (ii) $A$가 대칭인 것은 정확히 $D(A) \subseteq D(A^*)$이고 $D(A)$에서 $A^*x = Ax$일 때이다. 이때 $\overline{A}$가 있고, $\overline{A}$는 닫힌 대칭작용소이며 $(\overline{A})^* = A^*$이다. 자기수반작용소는 닫혀 있다.
2. (허수를 더한 것의 노름) $A$가 대칭이고 $E$, $c$가 실수이면 모든 $x \in D(A)$에서
   $$
   \begin{aligned}
   &\lVert (A - E - ic)x \rVert^2 \\
   &\quad = \lVert (A - E)x \rVert^2 + c^2\lVert x \rVert^2
   \end{aligned}
   $$
   이다. $A$가 닫힌 작용소이고, $z \in \mathbb{C}$와 $\delta > 0$이 모든 $x \in D(A)$에서 $\lVert (A - z)x \rVert \ge \delta\lVert x \rVert$를 만족하면 $\operatorname{Ran}(A - z)$는 닫힌집합이다.
3. (**판정**) $A$가 대칭이라 하자.
   - (i) 다음 셋은 서로 같다. (가) $A$는 자기수반이다. (나) 모든 실수 $c > 0$에서 $\operatorname{Ran}(A + ic) = \operatorname{Ran}(A - ic) = H$이다. (다) 어떤 실수 $c > 0$에서 $\operatorname{Ran}(A + ic) = \operatorname{Ran}(A - ic) = H$이다.
   - (ii) 어떤 실수 $E$에서 $\operatorname{Ran}(A - E) = H$이면 $A$는 자기수반이고 $A - E$는 단사이다.
   - (iii) $A$가 본질적으로 자기수반인 것은 정확히 어떤 실수 $c > 0$에서 $\operatorname{Ran}(A + ic)$와 $\operatorname{Ran}(A - ic)$가 모두 $H$에서 조밀할 때이고, 그때 모든 $c > 0$에서 그렇다.
   - (iv) $A$가 자기수반이고 $B$가 $A \subseteq B$인 대칭작용소이면 $B = A$이다. $A$가 본질적으로 자기수반이면 $A$의 자기수반인 확장은 $\overline{A}$ 하나뿐이다.
4. (역) $S \in \mathscr{L}(H)$가 [[self-adjoint-operator|자기수반]]이고 단사이면 $\operatorname{Ran}S$는 조밀하고, 정의역이 $\operatorname{Ran}S$인 작용소 $S^{-1}$은 자기수반이다.
5. (**스펙트럼**) $A$가 자기수반이라 하자.
   - (i) $\operatorname{Sp}(A) \subseteq \mathbb{R}$이다. $z = E + ic$이고 $c \ne 0$이면 $\lVert (A - z)^{-1} \rVert_{\mathrm{op}} \le |c|^{-1}$이다. 서로 다른 고윳값에 속하는 고유벡터는 직교한다.
   - (ii) 실수 $E$와 $\delta > 0$이 모든 $x \in D(A)$에서 $\lVert (A - E)x \rVert \ge \delta\lVert x \rVert$를 만족하면 $E \notin \operatorname{Sp}(A)$이고 $\lVert (A - E)^{-1} \rVert_{\mathrm{op}} \le \delta^{-1}$이다.
   - (iii) 실수 $E$에 대하여, $E \in \operatorname{Sp}(A)$인 것은 정확히 모든 $\varepsilon > 0$에 대하여 $\lVert x \rVert = 1$이고 $\lVert (A - E)x \rVert < \varepsilon$인 $x \in D(A)$가 있을 때이다.
   - (iv) $E$가 $\operatorname{Sp}(A)$에 들지 않는 실수이면 $S = (A - E)^{-1}$은 자기수반이고, $0$이 아닌 실수 $\mu$에 대하여 $\mu \in \operatorname{Sp}(S)$인 것은 정확히 $E + \mu^{-1} \in \operatorname{Sp}(A)$일 때이다.
   - (v) $H \ne \{0_H\}$이면 $\operatorname{Sp}(A)$는 공집합이 아닌 $\mathbb{R}$의 닫힌집합이다. $E$가 $\operatorname{Sp}(A)$에 들지 않는 실수이고 $d$가 $E$에서 $\operatorname{Sp}(A)$까지의 거리이면 $\lVert (A - E)^{-1} \rVert_{\mathrm{op}} = d^{-1}$이고, 모든 $x \in D(A)$에서 $\lVert (A - E)x \rVert \ge d\lVert x \rVert$이다.
   - (vi) 실수 $m$에 대하여, $\operatorname{Sp}(A) \subseteq [m, \infty)$인 것은 정확히 모든 $x \in D(A)$에서 $\langle Ax, x \rangle \ge m\lVert x \rVert^2$일 때이다. 이때 $A$가 **아래로 $m$을 한계로 갖는다**고 하고 $A \ge m$으로 쓴다.
6. (예)
   - (i) $\Omega \subseteq \mathbb{R}^n$이 열린집합이고 $g : \Omega \to \mathbb{R}$가 상자마다 적분가능하면 [[multiplication-by-unbounded-functions-in-l2|곱하는 작용소]] $\mathsf{M}_g$는 $D(\mathsf{M}_g)$에서 자기수반이고, $J_\Omega\varphi$($\varphi \in C_c^\infty(\Omega; \mathbb{C})$) 전체는 그 심이다.
   - (ii) $D(A_0) = \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$, $A_0u = -\frac{1}{2}\sum_{j=1}^{n}\mathsf{D}_j\mathsf{D}_ju$인 $A_0$은 자기수반이고 $A_0 \ge 0$이며, $J\varphi$($\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$) 전체는 그 심이다.
   - (iii) [[unitary-groups-and-their-generators|유니터리 군의 생성작용소]]는 자기수반이다.
   - (iv) [[complex-l2-and-sobolev-spaces|복소수값 공간]] $\mathbf{L}^2((0, 1); \mathbb{C})$에서 $u$를 $-i\mathsf{D}u$로 보내는 작용소를 본다. 정의역이 $\mathbf{H}^1_0((0, 1); \mathbb{C})$인 것 $A_{00}$은 대칭이지만 본질적으로 자기수반이 아니다. 실수 $\theta$에 대하여, $u \in \mathbf{H}^1((0, 1); \mathbb{C})$가 주는 $[0, 1]$의 연속함수 $f_u$가 $f_u(1) = e^{i\theta}f_u(0)$을 만족하는 $u$ 전체를 정의역으로 하는 것 $A_\theta$는 자기수반이고 $A_{00} \subseteq A_\theta$이며 $\operatorname{Sp}(A_\theta) = \{\theta + 2\pi k : k \in \mathbb{Z}\}$이다.
7. (유계인 경우와의 일치) $D(A) = H$이고 $A \in \mathscr{L}(H)$이면, $A^*$는 [[hilbert-space-adjoint|유계 작용소의 수반작용소]]와 같고, $A$가 이 항목의 뜻으로 자기수반인 것은 정확히 유계 작용소의 뜻으로 자기수반일 때이다. $\operatorname{Sp}(A)$도 [[spectrum-of-an-operator|유계 작용소의 스펙트럼]]과 같다.
8. (**나누기**) $A$가 자기수반이고 $M$이 $H$의 닫힌 부분공간이며 $P = \operatorname{proj}_M$이라 하자. $x \in D(A)$이면 $Px \in D(A)$이고, $x \in D(A) \cap M$이면 $Ax \in M$이라 하자. 그러면 $A$를 $D(A) \cap M$과 $D(A) \cap M^\perp$로 제한한 것 $A_M$, $A_{M^\perp}$는 각각 힐베르트 공간 $M$, $M^\perp$의 자기수반작용소이고
   $$
   \operatorname{Sp}(A) = \operatorname{Sp}(A_M) \cup \operatorname{Sp}(A_{M^\perp})
   $$
   이다. $M$이 $D(A)$에 포함되는 유한차원 부분공간이고 $x \in M$이면 $Ax \in M$일 때, 그리고 $M$이 한 고윳값의 고유벡터와 $0_H$로 이루어진 부분공간일 때 이 가정이 성립한다.
9. (**외딴 점**) $A$가 자기수반이고 실수 $\lambda$와 $d > 0$이 $\operatorname{Sp}(A) \cap (\lambda - d, \lambda + d) = \{\lambda\}$를 만족한다고 하자. 그러면 $\lambda$는 $A$의 고윳값이다. $\lambda$의 고유벡터와 모두 직교하는 모든 $x \in D(A)$에서 $\lVert (A - \lambda)x \rVert \ge d\lVert x \rVert$이다.
10. (**고유벡터의 기저**) $A$가 대칭이고 $H$의 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]] $G \subseteq D(A)$의 모든 원소 $e$가 실수 $\lambda(e)$에 대하여 $Ae = \lambda(e)e$를 만족한다고 하자. 그러면 $A$는 본질적으로 자기수반이고, $D(\overline{A})$는 $\sum_{e \in G}\lambda(e)^2|\langle x, e \rangle|^2 < \infty$인 $x \in H$ 전체이며 그 위에서 $\overline{A}x = \sum_{e \in G}\lambda(e)\langle x, e \rangle e$이다. $\operatorname{Sp}(\overline{A})$는 $\{\lambda(e) : e \in G\}$의 $\mathbb{R}$에서의 폐포이다. $A$가 자기수반이면 $\overline{A} = A$이다.
:::

:::english
$H$ is a Hilbert space with scalar field $\mathbb{C}$ and inner product linear in the first slot. $\mathscr{L}(H)$ is the space of bounded operators and $\operatorname{proj}_M$ is orthogonal projection.

**Operators and domains.** In this entry an **operator** $A$ in $H$ is a dense subspace $D(A)$ of $H$ together with a linear map $A : D(A) \to H$. $D(A)$ is the **domain** of $A$. Two operators are equal when their domains are equal too. If $D(A) \subseteq D(B)$ and $Ax = Bx$ on $D(A)$, we write $A \subseteq B$ and call $B$ an **extension** of $A$. For $z \in \mathbb{C}$, $A - z$ is the operator on $D(A)$ that sends $x$ to $Ax - zx$, and its range is $\operatorname{Ran}(A - z)$.

**Adjoint.** $D(A^*)$ is the set of all $y \in H$ for which there is $z \in H$ with $\langle Ax, y \rangle = \langle x, z \rangle$ for all $x \in D(A)$. Since $D(A)$ is dense, $z$ is unique, and $A^*y = z$. $D(A^*)$ is a subspace and $A^* : D(A^*) \to H$ is linear; the definition does not say that $D(A^*)$ is dense.

**Symmetric and self-adjoint.** $A$ is a **symmetric operator** if $\langle Ax, y \rangle = \langle x, Ay \rangle$ for all $x, y \in D(A)$. $A$ is **self-adjoint** if $D(A^*) = D(A)$ and $A^* = A$ there.

**Closedness and closure.** Call $(x, y) \in H \times H$ a **limit pair** of $A$ if for every $\varepsilon > 0$ there is $x' \in D(A)$ with $\lVert x - x' \rVert < \varepsilon$ and $\lVert y - Ax' \rVert < \varepsilon$. $A$ is **closed** if $x \in D(A)$ and $Ax = y$ for every limit pair $(x, y)$. Closedness of the adjoint $A^*$ is defined by the same words. If for each $x$ there is at most one $y$ such that $(x, y)$ is a limit pair, the operator that sends $x$ to $y$ is the **closure** of $A$, written $\overline{A}$.

A symmetric operator $A$ has a closure by (1) below. If $\overline{A}$ is self-adjoint, $A$ is **essentially self-adjoint**. If $A$ is closed and $D$ is a dense subspace of $D(A)$ such that the closure of the restriction of $A$ to $D$ is $A$, then $D$ is a **core** of $A$.

**Spectrum.** The **resolvent set** of $A$ is the set of all $z \in \mathbb{C}$ such that $A - z : D(A) \to H$ is bijective with inverse in $\mathscr{L}(H)$; all other complex numbers form the **spectrum** $\operatorname{Sp}(A)$. For $z$ in the resolvent set, $(A - z)^{-1} \in \mathscr{L}(H)$ is the **resolvent**. If $x \ne 0_H$ is in $D(A)$ and $Ax = zx$, then $z$ is an **eigenvalue** of $A$ and $x$ an **eigenvector**.

The following hold for operators $A$, $B$ in $H$.

1. (Adjoint and closure)
   - (i) $A^*$ is closed. If $A \subseteq B$, then $D(B^*) \subseteq D(A^*)$ and $A^*y = B^*y$ there.
   - (ii) $A$ is symmetric exactly when $D(A) \subseteq D(A^*)$ and $A^*x = Ax$ on $D(A)$. In this case $\overline{A}$ exists, is a closed symmetric operator, and $(\overline{A})^* = A^*$. Self-adjoint operators are closed.
2. (Norm after adding an imaginary number) If $A$ is symmetric and $E$, $c$ are real, then for all $x \in D(A)$
   $$
   \begin{aligned}
   &\lVert (A - E - ic)x \rVert^2 \\
   &\quad = \lVert (A - E)x \rVert^2 + c^2\lVert x \rVert^2 .
   \end{aligned}
   $$
   If $A$ is closed and $z \in \mathbb{C}$, $\delta > 0$ satisfy $\lVert (A - z)x \rVert \ge \delta\lVert x \rVert$ for all $x \in D(A)$, then $\operatorname{Ran}(A - z)$ is closed.
3. (**Criterion**) Let $A$ be symmetric.
   - (i) The following are equivalent. (a) $A$ is self-adjoint. (b) $\operatorname{Ran}(A + ic) = \operatorname{Ran}(A - ic) = H$ for every real $c > 0$. (c) $\operatorname{Ran}(A + ic) = \operatorname{Ran}(A - ic) = H$ for some real $c > 0$.
   - (ii) If $\operatorname{Ran}(A - E) = H$ for some real $E$, then $A$ is self-adjoint and $A - E$ is injective.
   - (iii) $A$ is essentially self-adjoint exactly when for some real $c > 0$ both $\operatorname{Ran}(A + ic)$ and $\operatorname{Ran}(A - ic)$ are dense in $H$, and then this holds for every $c > 0$.
   - (iv) If $A$ is self-adjoint and $B$ is a symmetric operator with $A \subseteq B$, then $B = A$. If $A$ is essentially self-adjoint, $\overline{A}$ is the only self-adjoint extension of $A$.
4. (Inverse) If $S \in \mathscr{L}(H)$ is self-adjoint and injective, then $\operatorname{Ran}S$ is dense and the operator $S^{-1}$ with domain $\operatorname{Ran}S$ is self-adjoint.
5. (**Spectrum**) Let $A$ be self-adjoint.
   - (i) $\operatorname{Sp}(A) \subseteq \mathbb{R}$. If $z = E + ic$ with $c \ne 0$, then $\lVert (A - z)^{-1} \rVert_{\mathrm{op}} \le |c|^{-1}$. Eigenvectors for different eigenvalues are orthogonal.
   - (ii) If a real $E$ and $\delta > 0$ satisfy $\lVert (A - E)x \rVert \ge \delta\lVert x \rVert$ for all $x \in D(A)$, then $E \notin \operatorname{Sp}(A)$ and $\lVert (A - E)^{-1} \rVert_{\mathrm{op}} \le \delta^{-1}$.
   - (iii) For real $E$, $E \in \operatorname{Sp}(A)$ exactly when for every $\varepsilon > 0$ there is $x \in D(A)$ with $\lVert x \rVert = 1$ and $\lVert (A - E)x \rVert < \varepsilon$.
   - (iv) If $E$ is a real number not in $\operatorname{Sp}(A)$, then $S = (A - E)^{-1}$ is self-adjoint, and for real $\mu \ne 0$ we have $\mu \in \operatorname{Sp}(S)$ exactly when $E + \mu^{-1} \in \operatorname{Sp}(A)$.
   - (v) If $H \ne \{0_H\}$, then $\operatorname{Sp}(A)$ is a nonempty closed subset of $\mathbb{R}$. If $E$ is a real number not in $\operatorname{Sp}(A)$ and $d$ is the distance from $E$ to $\operatorname{Sp}(A)$, then $\lVert (A - E)^{-1} \rVert_{\mathrm{op}} = d^{-1}$, and $\lVert (A - E)x \rVert \ge d\lVert x \rVert$ for all $x \in D(A)$.
   - (vi) For real $m$, $\operatorname{Sp}(A) \subseteq [m, \infty)$ exactly when $\langle Ax, x \rangle \ge m\lVert x \rVert^2$ for all $x \in D(A)$. Then $A$ is said to be **bounded below by $m$**, written $A \ge m$.
6. (Examples)
   - (i) If $\Omega \subseteq \mathbb{R}^n$ is open and $g : \Omega \to \mathbb{R}$ is integrable on every box, then the multiplication operator $\mathsf{M}_g$ is self-adjoint on $D(\mathsf{M}_g)$, and the set of all $J_\Omega\varphi$ ($\varphi \in C_c^\infty(\Omega; \mathbb{C})$) is a core of it.
   - (ii) $A_0$ with $D(A_0) = \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$ and $A_0u = -\frac{1}{2}\sum_{j=1}^{n}\mathsf{D}_j\mathsf{D}_ju$ is self-adjoint, $A_0 \ge 0$, and the set of all $J\varphi$ ($\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$) is a core of it.
   - (iii) The generator of a unitary group is self-adjoint.
   - (iv) In $\mathbf{L}^2((0, 1); \mathbb{C})$ consider operators that send $u$ to $-i\mathsf{D}u$. The one with domain $\mathbf{H}^1_0((0, 1); \mathbb{C})$, $A_{00}$, is symmetric but not essentially self-adjoint. For real $\theta$ let $A_\theta$ have as domain all $u \in \mathbf{H}^1((0, 1); \mathbb{C})$ whose continuous function $f_u$ on $[0, 1]$ satisfies $f_u(1) = e^{i\theta}f_u(0)$. Then $A_\theta$ is self-adjoint, $A_{00} \subseteq A_\theta$, and $\operatorname{Sp}(A_\theta) = \{\theta + 2\pi k : k \in \mathbb{Z}\}$.
7. (Agreement in the bounded case) If $D(A) = H$ and $A \in \mathscr{L}(H)$, then $A^*$ is the adjoint of $A$ as a bounded operator, and $A$ is self-adjoint in the sense of this entry exactly when it is self-adjoint as a bounded operator. $\operatorname{Sp}(A)$ is the spectrum of $A$ as a bounded operator.
8. (**Splitting**) Let $A$ be self-adjoint, $M$ a closed subspace of $H$ and $P = \operatorname{proj}_M$. Suppose that $Px \in D(A)$ for $x \in D(A)$ and $Ax \in M$ for $x \in D(A) \cap M$. Then the restrictions $A_M$, $A_{M^\perp}$ of $A$ to $D(A) \cap M$ and $D(A) \cap M^\perp$ are self-adjoint operators in the Hilbert spaces $M$ and $M^\perp$, and
   $$
   \operatorname{Sp}(A) = \operatorname{Sp}(A_M) \cup \operatorname{Sp}(A_{M^\perp}) .
   $$
   The assumption holds when $M$ is a finite-dimensional subspace contained in $D(A)$ with $Ax \in M$ for $x \in M$, and when $M$ is the subspace formed by $0_H$ and the eigenvectors of one eigenvalue.
9. (**Isolated points**) Let $A$ be self-adjoint and let a real $\lambda$ and $d > 0$ satisfy $\operatorname{Sp}(A) \cap (\lambda - d, \lambda + d) = \{\lambda\}$. Then $\lambda$ is an eigenvalue of $A$. For every $x \in D(A)$ orthogonal to all eigenvectors of $\lambda$ we have $\lVert (A - \lambda)x \rVert \ge d\lVert x \rVert$.
10. (**A basis of eigenvectors**) Let $A$ be symmetric and let $G \subseteq D(A)$ be an orthonormal basis of $H$ such that every $e \in G$ satisfies $Ae = \lambda(e)e$ with a real $\lambda(e)$. Then $A$ is essentially self-adjoint, $D(\overline{A})$ is the set of all $x \in H$ with $\sum_{e \in G}\lambda(e)^2|\langle x, e \rangle|^2 < \infty$, and $\overline{A}x = \sum_{e \in G}\lambda(e)\langle x, e \rangle e$ there. $\operatorname{Sp}(\overline{A})$ is the closure in $\mathbb{R}$ of $\{\lambda(e) : e \in G\}$. If $A$ is self-adjoint, then $\overline{A} = A$.
:::

## 직관

위치를 곱하거나 미분하는 일은 $\mathbf{L}^2$의 모든 원소에 할 수 없습니다. $x$를 곱한 것이 제곱적분가능하지 않을 수 있고, 약한 도함수가 없을 수도 있습니다. 그래서 작용소는 식과 정의역의 쌍입니다. 같은 식이라도 정의역이 다르면 다른 작용소이고, (6)의 (iv)처럼 스펙트럼까지 달라집니다.

유계 작용소에서는 $\langle Ax, y \rangle = \langle x, Ay \rangle$이 곧 자기수반입니다. 정의역이 $H$보다 작을 때는 그렇지 않습니다. 정의역을 작게 잡을수록 등식은 확인하기 쉽지만 수반의 정의역은 커질 수 있습니다. 대칭작용소는 $D(A) \subseteq D(A^*)$인 작용소이고, 자기수반은 두 정의역이 꼭 맞은 경우입니다. 판정 (3)은 이 맞음을 방정식이 풀리는지로 바꿉니다. $Ax - icx = h$와 $Ax + icx = h$가 모든 $h$에서 풀리면 자기수반입니다.

자기수반이 필요한 까닭은 시각에 있습니다. 군의 생성작용소는 (6)의 (iii)에 의해 늘 자기수반입니다. (6)의 (iv)의 $A_{00}$처럼 대칭이지만 본질적으로 자기수반이 아닌 작용소에서는 벽에 닿은 뒤에 무엇이 일어나는지가 아직 정해지지 않았고, $\theta$마다 그 답이 하나씩 있습니다.

(5)의 (ii)와 (iii)은 실제로 쓰는 꼴입니다. $\lVert (A - E)x \rVert$가 작은 단위벡터를 찾으면 $E$ 가까이에 스펙트럼이 있고, 그런 벡터가 없으면 $E$는 스펙트럼에 들지 않습니다.

## 증명

:::idea
수반의 정의에서 $\operatorname{Ran}(A - z)$의 직교 여공간은 $A^* - \overline{z}$의 핵이다. 대칭이면 (2)에 의해 허수를 더한 작용소는 아래에서 어림되므로 상이 닫히고, 상이 전체인지는 핵이 $0$뿐인지와 같아진다. 실수의 스펙트럼은 유계인 자기수반작용소 $(A - E)^{-1}$의 스펙트럼으로 옮겨 읽는다.
:::

:::hint
$y \in D(A^*)$가 주어졌을 때 $(A - ic)x = (A^* - ic)y$인 $x \in D(A)$를 잡고 $y - x$를 보라.
:::

:::hint
$S = (A - E)^{-1}$이고 $\mu \ne 0$이면 $S - \mu = -\mu(A - E - \mu^{-1})S$이다.
:::

:::proof
$c$가 실수이면 $\langle icx, y \rangle = \langle x, -icy \rangle$이라는 것을 거듭 쓴다. $y \in H$가 $\operatorname{Ran}(A - z)$와 직교한다는 것은 모든 $x \in D(A)$에서 $\langle Ax, y \rangle = \langle x, \overline{z}y \rangle$라는 것이고, 곧 $y \in D(A^*)$이고 $A^*y = \overline{z}y$라는 것이다. 이것을 (가)라 하자.

**(1).** $(y, w)$가 $A^*$의 극한쌍이면, 고정한 $x \in D(A)$에서 $\langle Ax, y' \rangle = \langle x, A^*y' \rangle$의 $y'$을 $y$에, $A^*y'$을 $w$에 얼마든지 가깝게 잡을 수 있으므로 $\langle Ax, y \rangle = \langle x, w \rangle$이다. 따라서 $A^*$는 닫혀 있다. $A \subseteq B$이고 $y \in D(B^*)$이면 모든 $x \in D(A)$에서 $\langle Ax, y \rangle = \langle Bx, y \rangle = \langle x, B^*y \rangle$이다.

(ii)의 첫 문장은 정의를 다시 쓴 것이다. $A$가 대칭이고 $(x, y)$가 극한쌍이면, 모든 $v \in D(A)$에서 $\langle Ax', v \rangle = \langle x', Av \rangle$의 극한을 잡아 $\langle y, v \rangle = \langle x, Av \rangle$이다. $D(A)$가 조밀하므로 $y$는 $x$로 정해진다. 극한쌍의 극한쌍은 다시 극한쌍이므로 $\overline{A}$는 닫혀 있고, $D(A) \subseteq D(\overline{A})$이므로 조밀하게 정의된다. 방금의 식에서 $v$를 다시 극한쌍으로 옮기면 $\overline{A}$는 대칭이다. $A \subseteq \overline{A}$이므로 $D((\overline{A})^*) \subseteq D(A^*)$이고, 거꾸로 $y \in D(A^*)$이면 $\langle Ax', y \rangle = \langle x', A^*y \rangle$의 극한을 잡아 모든 $x \in D(\overline{A})$에서 $\langle \overline{A}x, y \rangle = \langle x, A^*y \rangle$이다. 자기수반이면 $A = A^*$는 닫혀 있다.

**(2).** $w = (A - E)x$로 두면 $\langle w, x \rangle = \langle Ax, x \rangle - E\lVert x \rVert^2$는 실수이므로 $\lVert w - icx \rVert^2 = \lVert w \rVert^2 + c^2\lVert x \rVert^2 - 2\operatorname{Re}\langle w, icx \rangle$의 마지막 항은 $0$이다. 둘째 주장을 보자. $R = \operatorname{Ran}(A - z)$라 하면 $A - z$는 단사이고 그 역 $S_0 : R \to H$는 노름이 $\delta^{-1}$ 이하인 선형사상이다. [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (5)에 의해 $S_0$은 $R$의 폐포에서 정의된 유계 작용소 $S_1$로 이어진다. $y$가 $R$의 폐포의 원소이면 $y$에 가까운 $y' = (A - z)x'$에서 $x' = S_0y'$은 $S_1y$에 가깝고 $Ax' = y' + zx'$은 $y + zS_1y$에 가깝다. 곧 $(S_1y, y + zS_1y)$는 $A$의 극한쌍이고, $A$가 닫혀 있으므로 $S_1y \in D(A)$, $(A - z)S_1y = y$이다.

**(3).** (i) (가)이면 (나)이다. $z = \pm ic$라 하자. (1)과 (2)에 의해 $\operatorname{Ran}(A - z)$는 닫혀 있다. (가)에 의해 이것과 직교하는 $y$는 $D(A^*) = D(A)$의 원소이고 $Ay = \overline{z}y$이므로, (2)에 의해 $0 = \lVert (A - \overline{z})y \rVert \ge c\lVert y \rVert$이고 $y = 0_H$이다. [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (5)에 의해 $\operatorname{Ran}(A - z) = H$이다. (나)이면 (다)이다. (다)를 가정하고 $y \in D(A^*)$라 하자. $(A - ic)x = (A^* - ic)y$인 $x \in D(A)$가 있고, $D(A) \subseteq D(A^*)$이므로 $w = y - x$는 $D(A^*)$의 원소이고 $A^*w = icw$이다. (가)에 의해 $w$는 $\operatorname{Ran}(A + ic) = H$와 직교하므로 $w = 0_H$이다. 따라서 $D(A^*) = D(A)$이다.

(ii) $y \in D(A^*)$이면 $(A - E)x = (A^* - E)y$인 $x \in D(A)$가 있고, $y - x$는 (가)에 의해 $\operatorname{Ran}(A - E) = H$와 직교하므로 $y = x$이다. $x \in D(A)$이고 $(A - E)x = 0_H$이면 같은 까닭으로 $x = 0_H$이다.

(iii) $\overline{A}$는 닫힌 대칭작용소이므로 (2)에 의해 $\operatorname{Ran}(\overline{A} \pm ic)$는 닫혀 있다. 이것은 $\operatorname{Ran}(A \pm ic)$를 포함하고, 폐포의 정의에 의해 그 폐포에 포함된다. 따라서 $\operatorname{Ran}(A \pm ic)$가 조밀한 것은 정확히 $\operatorname{Ran}(\overline{A} \pm ic) = H$일 때이고, (i)을 $\overline{A}$에 쓰면 된다.

(iv) (1)에 의해 $D(B) \subseteq D(B^*) \subseteq D(A^*) = D(A)$이다. $A$가 본질적으로 자기수반이고 $B$가 자기수반인 확장이면 $B$는 닫혀 있으므로 $\overline{A} \subseteq B$이고, 앞의 주장에 의해 $B = \overline{A}$이다.

**(4).** $S^* = S$가 단사이므로 수반작용소의 (4)의 (ii)에 의해 $\operatorname{Ran}S$는 조밀하다. $x = Sp$, $y = Sq$이면 $\langle S^{-1}x, y \rangle = \langle p, Sq \rangle = \langle Sp, q \rangle = \langle x, S^{-1}y \rangle$이고, $S^{-1}$의 상은 $H$이다. $E = 0$으로 (3)의 (ii)를 쓴다.

**(5)의 (i), (ii), (iii).** $c \ne 0$이라 하자. $A - E$도 같은 정의역에서 자기수반이므로 (3)의 (i)에 의해 $A - E - ic$의 상은 $H$이고, (2)에 의해 단사이며 역의 노름은 $|c|^{-1}$ 이하이다. 고윳값은 스펙트럼에 들므로 실수이고, $Ax = \lambda x$, $Ay = \mu y$이면 $\lambda\langle x, y \rangle = \langle Ax, y \rangle = \langle x, Ay \rangle = \mu\langle x, y \rangle$이다. (ii)의 가정에서는 (2)에 의해 $\operatorname{Ran}(A - E)$가 닫혀 있고, (가)에 의해 이것과 직교하는 $y$는 $(A - E)y = 0_H$을 만족하므로 $0_H$이다. 따라서 $A - E$는 전단사이고 역의 노름은 $\delta^{-1}$ 이하이다. (iii)은 (ii)의 대우와, $E$가 분해집합에 들면 $\lVert x \rVert \le \lVert (A - E)^{-1} \rVert_{\mathrm{op}}\lVert (A - E)x \rVert$라는 것이다.

**(5)의 (iv).** $p, q \in H$이면 $\langle Sp, q \rangle = \langle Sp, (A - E)Sq \rangle = \langle p, Sq \rangle$이다. $E' = E + \mu^{-1}$이라 하면
$$
S - \mu i_H = -\mu(A - E')S
$$
이다. $S$는 $H$에서 $D(A)$로 가는 전단사이므로 $S - \mu i_H$가 전단사인 것과 $A - E'$이 전단사인 것은 같다. 이때 $(A - E')^{-1} = -\mu S(S - \mu i_H)^{-1}$이고, $(A - E)(A - E')^{-1} = i_H + \mu^{-1}(A - E')^{-1}$이므로 $(S - \mu i_H)^{-1} = -\mu^{-1}i_H - \mu^{-2}(A - E')^{-1}$이다. 따라서 한쪽의 역이 유계이면 다른 쪽도 그렇다.

**(5)의 (v).** $\operatorname{Sp}(A) = \mathbb{R}$이면 앞 문장은 성립하고 뒤의 $E$는 없다. $E \notin \operatorname{Sp}(A)$인 실수 $E$가 있다고 하고 $S = (A - E)^{-1}$, $s = \lVert S \rVert_{\mathrm{op}}$라 하자. $S$는 단사이고 $H \ne \{0_H\}$이므로 $s > 0$이다. [[spectrum-of-a-self-adjoint-operator|자기수반작용소의 스펙트럼]]의 (4)에 의해 $s$와 $-s$ 가운데 하나는 $\operatorname{Sp}(S)$에 들고, (iv)에 의해 $E + s^{-1}$과 $E - s^{-1}$ 가운데 하나는 $\operatorname{Sp}(A)$에 든다. 거꾸로 $E' \in \operatorname{Sp}(A)$이면 $E' \ne E$이고 $(E' - E)^{-1} \in \operatorname{Sp}(S)$이므로 $|E' - E|^{-1} \le s$이다. 그러므로 $E$에서 $\operatorname{Sp}(A)$까지의 거리는 $s^{-1}$이다. 이것은 양수이므로 $\operatorname{Sp}(A)$는 닫혀 있다. 마지막 부등식은 $x = S(A - E)x$에서 나온다.

**(5)의 (vi).** $H = \{0_H\}$이면 두 조건이 모두 성립하므로 $H \ne \{0_H\}$라 하자. 이차식의 부등식이 성립하고 $E < m$이면
$$
\begin{aligned}
(m - E)\lVert x \rVert^2 &\le \langle (A - E)x, x \rangle \\
&\le \lVert (A - E)x \rVert\,\lVert x \rVert
\end{aligned}
$$
이므로 (ii)에 의해 $E \notin \operatorname{Sp}(A)$이다. 거꾸로 $\operatorname{Sp}(A) \subseteq [m, \infty)$이고 $E < m$이라 하자. $S = (A - E)^{-1}$의 스펙트럼의 원소는 $0$이거나 $E' \ge m$인 $(E' - E)^{-1}$이므로 모두 $0$ 이상이고, (v)에 의해 $\lVert S \rVert_{\mathrm{op}} \le (m - E)^{-1}$이다. 자기수반작용소의 스펙트럼의 (5)에 의해 모든 $p$에서 $\langle Sp, p \rangle \ge 0$이고, 자기수반작용소의 (6)에 의해 $\lVert Sp \rVert^2 \le (m - E)^{-1}\langle Sp, p \rangle$이다. $x \in D(A)$에 대하여 $p = (A - E)x$를 넣으면 $(m - E)\lVert x \rVert^2 \le \langle x, (A - E)x \rangle$이고, 이것은 $\langle Ax, x \rangle \ge m\lVert x \rVert^2$이다.

**(6).** (i) 곱하는 작용소의 (3)의 (iii)에 의해 $\mathsf{M}_g$는 대칭이다. $v \in D(\mathsf{M}_g^*)$이면 $C_c^\infty$의 함수가 주는 원소에서 (3)의 (iv)를 써서 $v \in D(\mathsf{M}_g)$이다. 심인 것은 (3)의 (ii)의 조밀성이다.

(ii) $g(\xi) = 2\pi^2\lVert \xi \rVert^2$이라 하자. [[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 정한 소볼레프 공간]]의 정의와 (2)에 의해 $u \in \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$인 것은 정확히 $\mathbf{F}u \in D(\mathsf{M}_g)$일 때이고, 이때 $\mathbf{F}A_0u = g\mathbf{F}u$이다. [[fourier-transform-on-l2-of-rn|푸리에 변환]] $\mathbf{F}$는 전사인 유니터리 사상이므로 $A_0$의 대칭과 $A_0 \pm i$의 상은 $\mathsf{M}_g$의 것에서 옮겨 온다. $\langle A_0u, u \rangle = \langle g\mathbf{F}u, \mathbf{F}u \rangle \ge 0$이다. 부등식은 $C_c^\infty$의 함수가 주는 원소에서 적분으로 분명하고 (3)의 (ii)의 조밀성으로 모든 원소에 옮겨진다. 그 노름은 $\lVert u \rVert^2 + \lVert A_0u \rVert^2$의 제곱근과 견줄 수 있고, 같은 소볼레프 공간 항목의 (1)에 의해 $J\varphi$ 전체가 $\mathbf{H}^2$에서 조밀하므로 이것은 심이다.

(iii) 생성작용소의 정의역은 (1)의 (ii)에 의해 조밀하고, (2)의 (i)에 의해 대칭이며, (3)에 의해 $A \pm i$의 상은 $H$이다. 판정 (3)의 (i)을 $c = 1$로 쓴다.

(iv) $u, v \in \mathbf{H}^1((0, 1); \mathbb{C})$가 주는 연속함수를 $f_u$, $f_v$라 하자. [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (4)를 실수부와 허수부에 쓰면
$$
\begin{aligned}
&\langle -i\mathsf{D}u, v \rangle - \langle u, -i\mathsf{D}v \rangle \\
&\quad = -i\bigl(f_u(1)\overline{f_v(1)} - f_u(0)\overline{f_v(0)}\bigr)
\end{aligned}
$$
이다. $D(A_\theta)$에서는 $e^{i\theta}\overline{e^{i\theta}} = 1$이므로 오른쪽이 $0$이고 $A_\theta$는 대칭이다. $\mathbf{H}^1_0((0, 1); \mathbb{C})$의 원소는 $J\varphi$($\varphi \in C_c^\infty$)의 $\mathbf{H}^1$-극한이고 끝점의 값은 $\mathbf{H}^1$의 유계 범함수이므로 $f_u(0) = f_u(1) = 0$이다. 따라서 모든 $\theta$에서 $A_{00} \subseteq A_\theta$이고, $A_{00}$은 대칭이다.

$k \in \mathbb{Z}$이고 $\lambda_k = \theta + 2\pi k$일 때 $x$에서의 값이 $e^{i\lambda_kx}$인 함수가 주는 원소를 $e_k$라 하자. [[fourier-basis-of-square-integral-completion|𝐋² 의 푸리에 기저]]의 (6)에 의해 $C_c((0, 1); \mathbb{C})$의 함수는 $e^{2\pi ikx}$들의 일차결합으로 제곱적분의 노름에서 얼마든지 가깝게 어림되므로, $\theta = 0$일 때 $\{e_k\}$는 정규직교 기저이다. 절댓값이 $1$인 $e^{i\theta x}$를 곱하는 것은 전사인 유니터리 사상이므로 모든 $\theta$에서 그렇다. $e_k \in D(A_\theta)$이고 $A_\theta e_k = \lambda_ke_k$이므로 아래에서 증명하는 (10)에 의해 $L = \overline{A_\theta}$는 자기수반이고 $\operatorname{Sp}(L) = \{\lambda_k : k \in \mathbb{Z}\}$이다. $u \in D(L)$이고 $u_N = \sum_{|k| \le N}\langle u, e_k \rangle e_k$라 하면 $u_N \in D(A_\theta)$이고 $(u_N)$과 $(-i\mathsf{D}u_N)$은 $u$와 $Lu$로 수렴한다. 그러므로 $(u_N)$은 $\mathbf{H}^1((0, 1); \mathbb{C})$에서 수렴하고, 끝점의 값이 연속이므로 $u \in D(A_\theta)$이다. 따라서 $A_\theta = L$이다.

$\theta = 0$과 $\theta = \pi$의 스펙트럼이 다르므로 $A_{00}$은 자기수반인 확장을 둘 이상 갖고, (3)의 (iv)에 의해 본질적으로 자기수반이 아니다.

**(7).** $y \in H$이면 유계 작용소의 수반 $z = A^*y$가 정의의 조건을 만족하므로 이 항목의 $D(A^*)$는 $H$이고 두 수반은 같다. 스펙트럼의 정의에서 $zi_H - A$와 $A - z$의 차이는 부호뿐이다.

**(8).** $D(A) \cap M = P(D(A))$이고 $P$는 연속이므로 이것은 $M$에서 조밀하다. $x \in D(A) \cap M^\perp$이고 $y \in D(A) \cap M$이면 $\langle Ax, y \rangle = \langle x, Ay \rangle = 0$이므로 $Ax \in M^\perp$이다. $D(A) \cap M^\perp = (i_H - P)(D(A))$도 $M^\perp$에서 조밀하다. 그래서 두 제한은 대칭작용소이고, $x \in D(A)$를 $y + w$($y \in M$, $w \in M^\perp$)로 나누면 $(A - z)x = (A_M - z)y + (A_{M^\perp} - z)w$이다. 이것은 $H = M \oplus M^\perp$의 성분마다의 식이므로 $A - z$가 전단사인 것은 정확히 두 제한이 모두 전단사일 때이고, 역이 유계인 것도 정확히 두 역이 모두 유계일 때이다. $z = \pm i$로 쓰면 (3)에 의해 두 제한은 자기수반이고, 모든 $z$에서 쓰면 스펙트럼의 등식이다.

$M$이 $D(A)$에 포함되고 $A$의 값이 $M$에 머물면 가정은 분명하다. 고유공간은 $A$가 닫혀 있으므로 닫힌집합이고 $D(A)$에 포함된다.

**(9).** $E = \lambda + \frac{d}{2}$는 $\operatorname{Sp}(A)$에 들지 않는다. $S = (A - E)^{-1}$이라 하면 (5)의 (iv)에 의해 $\mu = -\frac{2}{d}$는 $\operatorname{Sp}(S)$에 든다. $\operatorname{Sp}(S)$의 다른 점은 $0$이거나, $E' \in \operatorname{Sp}(A)$이고 $|E' - \lambda| \ge d$인 $\mu' = (E' - E)^{-1}$이다. 뒤의 경우 $|E' - E| \le |E' - \lambda| + \frac{d}{2} \le \frac{3}{2}|E' - \lambda|$이므로
$$
|\mu' - \mu| = \frac{|E' - \lambda|}{|E' - E|\,|\lambda - E|} \ge \frac{4}{3d}
$$
이다. 따라서 $\{\mu\}$와 $\operatorname{Sp}(S) - \{\mu\}$는 모두 닫힌집합이고, [[riesz-projection|리스 사영]]의 (5)에 의해 $\mu$는 $S$의 고윳값이다. $Sx = \mu x$, $x \ne 0_H$이면 $x \in D(A)$이고 $(A - E)x = \mu^{-1}x$이므로 $Ax = \lambda x$이다.

$M = \operatorname{Ker}(A - \lambda)$라 하고 (8)을 쓰자. $M^\perp = \{0_H\}$이면 더 보일 것이 없다. 아니면 $A_{M^\perp}$는 자기수반이고 $\operatorname{Sp}(A_{M^\perp}) \subseteq \operatorname{Sp}(A)$이다. $\lambda$가 $\operatorname{Sp}(A_{M^\perp})$에 들면 방금 보인 것에 의해 $M^\perp$에 $\lambda$의 고유벡터가 있게 되어 모순이다. 그러므로 $\lambda$에서 $\operatorname{Sp}(A_{M^\perp})$까지의 거리는 $d$ 이상이고 (5)의 (v)가 부등식을 준다.

**(10).** 유니터리 군의 (6)의 (iii)에 의해, 진술의 식으로 정한 작용소 $L$은 유니터리 군의 생성작용소이고, (6)의 (iii)에 의해 자기수반이다. $x \in D(A)$이면 $\langle Ax, e \rangle = \langle x, Ae \rangle = \lambda(e)\langle x, e \rangle$이므로 정규직교 기저의 (1)에 의해 $x \in D(L)$이고 $Lx = Ax$이다. 곧 $A \subseteq L$이고, $L$은 닫혀 있으므로 $\overline{A} \subseteq L$이다. $x \in D(L)$이고 $\varepsilon > 0$이면 유한집합 $F \subseteq G$가 있어 $x_F = \sum_{e \in F}\langle x, e \rangle e \in D(A)$가 $\lVert x - x_F \rVert < \varepsilon$과 $\lVert Lx - Ax_F \rVert < \varepsilon$을 만족하므로 $\overline{A} = L$이다. $\lambda(e)$는 고윳값이고 $\operatorname{Sp}(L)$은 닫혀 있으므로 폐포는 $\operatorname{Sp}(L)$에 포함된다. 실수 $E$에서 모든 $\lambda(e)$까지의 거리가 $\delta > 0$ 이상이면 $\lVert (L - E)x \rVert^2 = \sum_{e \in G}(\lambda(e) - E)^2|\langle x, e \rangle|^2 \ge \delta^2\lVert x \rVert^2$이므로 (5)의 (ii)에 의해 $E \notin \operatorname{Sp}(L)$이다. $A$가 자기수반이면 닫혀 있으므로 $\overline{A} = A$이다.
:::

## 예시와 반례

:::example[경계 조건마다 다른 스펙트럼]
(6)의 (iv)에서 $\theta = 0$이면 고윳값은 $0, \pm2\pi, \pm4\pi, \dots$이고, $\theta = \pi$이면 $\pm\pi, \pm3\pi, \dots$입니다. 두 작용소는 $\mathbf{H}^1_0((0, 1); \mathbb{C})$에서 똑같이 $-i\mathsf{D}$입니다. 구간의 안쪽에서 미분하는 규칙만으로는 어떤 진동수가 허용되는지 정해지지 않고, 오른쪽 끝의 값이 왼쪽 끝의 값과 어떻게 이어지는지를 말해야 합니다.
:::

:::counterexample[대칭이지만 모든 복소수가 스펙트럼인 작용소]
$A_{00}$을 봅니다. $z \in \mathbb{C}$이고 $v(x) = e^{i\overline{z}x}$이면 $u \in \mathbf{H}^1_0((0, 1); \mathbb{C})$에서 부분적분하여
$$
\begin{aligned}
&\langle -i\mathsf{D}u - zu, J_{(0,1)}v \rangle \\
&\quad = \langle u, J_{(0,1)}(-iv' - \overline{z}v) \rangle = 0
\end{aligned}
$$
입니다. 따라서 $A_{00} - z$의 상은 $J_{(0,1)}v$와 직교하고 $H$가 아닙니다. 어느 $z$도 분해집합에 들지 않으므로 $\operatorname{Sp}(A_{00}) = \mathbb{C}$입니다. (5)의 (i)은 대칭만으로는 성립하지 않습니다.
:::

:::counterexample[수반의 정의역이 작은 작용소]
$H = \ell^2(\mathbb{N})$에서 유한 개의 성분만 $0$이 아닌 $x$ 전체를 $D(A)$로 하고 $Ax = \bigl(\sum_k x_k\bigr)e_1$로 둡니다. $y \in D(A^*)$이면 모든 $k$에서 $\langle Ae_k, y \rangle = \overline{y_1}$이 $\langle e_k, A^*y \rangle$과 같아야 하는데, 뒤의 수는 $k \to \infty$일 때 $0$으로 갑니다. 그래서 $y_1 = 0$이고, 거꾸로 $y_1 = 0$이면 $A^*y = 0$입니다. $D(A^*) = \{y : y_1 = 0\}$은 조밀하지 않습니다. $x^{(N)} = \frac{1}{N}(e_1 + \cdots + e_N)$은 $0$으로 가지만 $Ax^{(N)} = e_1$이므로 $(0, 0)$과 $(0, e_1)$이 모두 극한쌍이고 $A$에는 폐포도 없습니다. 대칭작용소에서는 이런 일이 생기지 않습니다.
:::

## 확인 질문

:::check[자기수반작용소 $A$를 $D(A)$보다 작은 조밀한 부분공간 $D$로 제한한 것은 자기수반일 수 있는가?]
없습니다. 제한한 것 $A'$이 자기수반이면 (3)의 (iv)에 의해 대칭인 확장 $A$는 $A'$과 같아야 하고, 정의역이 다르므로 모순입니다. $D$가 심이면 $A'$은 본질적으로 자기수반이고, 심이 아니면 그것도 아닙니다.
:::

:::check[대칭작용소 $A$가 $\operatorname{Ran}A = H$이고 모든 $x \in D(A)$에서 $\langle Ax, x \rangle \ge \lVert x \rVert^2$이면 $A$는 자기수반인가, 또 $0$은 스펙트럼에 드는가?]
(3)의 (ii)를 $E = 0$으로 쓰면 자기수반입니다. 또 $\lVert Ax \rVert \ge \lVert x \rVert$이므로 (5)의 (ii)에 의해 $0 \notin \operatorname{Sp}(A)$이고, (5)의 (vi)에 의해 스펙트럼은 $[1, \infty)$에 포함됩니다.
:::
