---
title: 정규작용소의 함수 계산
title_en: The Functional Calculus for Normal Operators
aliases: [정규작용소의 연속 함수 계산, 푸글리드–퍼트넘 정리, 콤팩트 정규작용소의 대각화, continuous functional calculus for normal operators, Fuglede–Putnam theorem, Fuglede's theorem, compact normal operator]
kind: theorem
field: functional-analysis
msc: ["47B15", "47A60"]
level: grad
summary: 복소 힐베르트 공간의 유계 정규작용소에 스펙트럼 위의 연속함수를 대입하는 방법이 꼭 하나 있고 노름을 보존한다는 정리. 스펙트럼의 자리로 자기수반, 유니터리, 직교사영을 가리고, 스펙트럼이 단위원 전체가 아닌 유니터리 작용소의 로그를 만든다. 정규작용소를 잇는 작용소가 수반작용소도 잇는다는 푸글리드–퍼트넘 정리와 콤팩트 정규작용소의 대각화를 증명한다.
requires: [c-star-algebra, banach-algebra, continuous-functional-calculus-for-self-adjoint-operators, holomorphic-functional-calculus, stone-weierstrass-theorem, unitary-and-normal-operators, self-adjoint-operator, hilbert-space-adjoint, hilbert-space, space-of-bounded-operators, bounded-linear-operator, space-of-bounded-functions-is-banach, spectrum-of-an-operator, eigenvalue-over-a-field, invariant-subspace-over-a-field, matrices-and-linear-maps-over-a-field, linear-maps-over-a-field, orthogonal-decomposition-of-a-hilbert-space, orthonormal-family, orthonormal-basis-of-a-hilbert-space, separable-hilbert-space-has-a-basis, separable-normed-space, compact-operator, distance-to-a-set, complex-exponential-function, addition-law-of-complex-exponential, principal-logarithm, liouville-theorem, complex-derivative]
proof: full
sources:
  - ref: thill-normed-star-algebras
    loc: "(15.10) the operational calculus (p.51), (35.4) Theorem (Fuglede - Putnam - Rosenblum) (p.149), (35.8) (p.151)"
    checked: original
    note: "(1)과 (7)에 해당한다. (35.4)는 C*-대수의 두 정규원소에 대한 진술이고 같은 방법(지수함수와 리우빌 정리)으로 증명한다. 출처는 대수의 값을 갖는 정함수에 리우빌 정리를 쓰고, 이 항목은 내적을 취한 복소수값 정함수에 쓴다. (35.8)은 스펙트럼의 고립점이 고윳값이라는 것으로 (3)의 (ii)의 앞부분과 겹친다."
  - ref: arcozzi-functional-analysis
    loc: "3.9.1절의 정규작용소의 정의 (p.85), Theorem 4.6 (p.99, 증명 pp.99–100), Corollary 4.3 (p.100), 6.1.3절의 Lemma 6.1 (p.139)과 Theorem 6.5 (p.140), Theorem 7.6 (pp.177–178), Theorem 7.17 (i) (p.220), 7.9.2절의 (i) (p.230), (ii), (iii) (p.231)"
    checked: original
    note: "Theorem 7.6은 유니터리 작용소에 단위원 위의 연속함수를 대입하는 것으로 (1)의 특수한 경우이다. Theorem 7.17 의 (i)은 (6)의 유니터리 작용소의 로그와, 6.1.3절은 '곱셈 작용소'와 겹친다. Theorem 4.6, Corollary 4.3 과 7.9.2절은 콤팩트 자기수반작용소의 대각화로 (8)의 특수한 경우이다. 이 강의가 쓰는 출처의 텍스트를 compact normal, normal and compact, diagonaliz, Hilbert-Schmidt 로 찾고 4장과 7장의 연습문제를 읽었으나 정규작용소에 대한 (8)의 진술은 나오지 않았다. (8)의 증명은 이 사이트가 썼다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2.4.1 (p.10), 2.4.4 (p.10), 6.1.4 (p.28)"
    checked: original
    note: "6.1.4는 교환하는 정규원소 여러 개의 함수 계산이 선택 공리 없이 된다는 명제이고, 하나일 때가 (1)이다. 2.4.1은 정규원소의 다항식 전체가 대합에 닫혀 있지 않아 자기수반인 경우의 논법을 그대로 쓸 수 없다는 것을 적는다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "Mathlib/Analysis/CStarAlgebra/ContinuousFunctionalCalculus/Basic.lean:112 continuousFunctionalCalculus, :117 continuousFunctionalCalculus_map_id, :162 IsStarNormal.instIsometricContinuousFunctionalCalculus"
    checked: original
    note: "C*-대수의 정규원소에서 (1)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라는 복소수이고 $H$, $H_1$, $H_2$는 $\{0\}$이 아닌 복소 [[hilbert-space|힐베르트 공간]]이다. 수반작용소 $T^*$는 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]], 정규작용소와 유니터리 사상은 [[unitary-and-normal-operators|유니터리 사상의 수반과 정규작용소]], 자기수반은 [[self-adjoint-operator|자기수반작용소]], 스펙트럼 $\operatorname{Sp}(T)$는 [[spectrum-of-an-operator|작용소의 스펙트럼]]의 것이다. $\mathscr{L}(H)$는 C\*-대수이고 \*-준동형은 [[c-star-algebra|C\*-대수]]의 것이다. 양의 작용소와 $\ge o$는 [[continuous-functional-calculus-for-self-adjoint-operators|자기수반작용소의 연속 함수 계산]], 콤팩트 작용소는 [[compact-operator|콤팩트 작용소]], 직교사영 $\operatorname{proj}_M$은 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 것이다. $\mathrm{z}$는 $\lambda$를 $\lambda$로 보내는 함수이다.

$T \in \mathscr{L}(H)$는 정규이고 $K = \operatorname{Sp}(T)$라 하자. $K$는 $\mathbb{C}$의 공집합이 아닌 콤팩트 부분집합이다. 다음이 성립한다.

1. (**연속 함수 계산**) $\mathrm{z}$를 $T$로 보내는 \*-준동형 $C(K, \mathbb{C}) \to \mathscr{L}(H)$가 정확히 하나 있다. $f$의 값을 $f(T)$로 쓴다. 모든 $f \in C(K, \mathbb{C})$에서 다음이 성립한다.
   - (i) $f(T)$는 정규이고 $f(T)^* = \overline{f}(T)$이며 $\lVert f(T) \rVert_{\mathrm{op}} = \lVert f \rVert_\infty$이다.
   - (ii) $\operatorname{Sp}(f(T)) = f(K)$이고, $g \in C(f(K), \mathbb{C})$이면 $g(f(T)) = (g \circ f)(T)$이다.
   - (iii) 양의 실수 $\varepsilon$마다 $\lVert f(T) - S \rVert_{\mathrm{op}} < \varepsilon$인 $S$가 $T^k(T^*)^l$($k, l \ge 0$)의 일차결합 가운데 있다.
2. (앞의 계산과의 일치) $T$가 자기수반이면 $f(T)$는 자기수반작용소의 연속 함수 계산의 $f(T)$와 같다. $U$가 $K$를 포함하는 열린집합이고 $F : U \to \mathbb{C}$가 정칙이면 $F$의 $K$로의 제한을 대입한 것은 [[holomorphic-functional-calculus|정칙 함수 계산]]의 $F(T)$와 같다.
3. (고유벡터와 불변 부분공간) $f \in C(K, \mathbb{C})$라 하자.
   - (i) $x \ne 0_H$이고 $Tx = \lambda x$이면 $\lambda \in K$이고 $f(T)x = f(\lambda)x$이다.
   - (ii) $\lambda \in K$이고 $K - \{\lambda\}$가 닫힌집합이면 $\lambda$는 $T$의 고윳값이다. $\lambda$에서 $1$이고 나머지에서 $0$인 함수를 대입한 작용소는 $\operatorname{Ker}(\lambda i_H - T)$로의 직교사영이다.
   - (iii) $M \ne \{0_H\}$이 $T$-불변이고 $T^*$-불변인 닫힌 부분공간이면 $M$은 $f(T)$-불변이고, $T|_M$은 정규이며 $\operatorname{Sp}(T|_M) \subseteq K$이고 $f(T)|_M = f(T|_M)$이다.
4. (순서) $f(T) \ge o$인 것은 정확히 모든 $\lambda \in K$에서 $f(\lambda) \ge 0$일 때이다.
5. (스펙트럼으로 가리기) $T$가 자기수반인 것은 정확히 $K \subseteq \mathbb{R}$일 때, 양의 작용소인 것은 정확히 $K \subseteq [0, \infty)$일 때, 전사인 유니터리 사상인 것은 정확히 $K$의 모든 점의 절댓값이 $1$일 때, 직교사영인 것은 정확히 $K \subseteq \{0, 1\}$일 때이다. $\mu \in \mathbb{C} - K$이면
   $$
   \lVert (\mu i_H - T)^{-1} \rVert_{\mathrm{op}} = \frac{1}{\operatorname{dist}(\mu, K)}
   $$
   이다.
6. (유니터리 작용소의 로그) $A \in \mathscr{L}(H)$가 자기수반이면 $\operatorname{Sp}(A)$ 위의 함수 $\exp(i\mathrm{z})$를 대입한 $\exp(iA)$는 전사인 유니터리 사상이다. 거꾸로 $T$가 전사인 유니터리 사상이고 절댓값이 $1$인 복소수 가운데 $K$에 들지 않는 것이 있으면, $\exp(iA) = T$인 자기수반작용소 $A \in \mathscr{L}(H)$가 있다.
7. (**푸글리드–퍼트넘 정리**, Fuglede–Putnam theorem) $T_1 \in \mathscr{L}(H_1)$과 $T_2 \in \mathscr{L}(H_2)$가 정규이고 $R \in \mathscr{L}(H_1, H_2)$가 $RT_1 = T_2R$를 만족한다고 하자.
   - (i) $RT_1^* = T_2^*R$이다. 나아가 $f \in C(\operatorname{Sp}(T_1) \cup \operatorname{Sp}(T_2), \mathbb{C})$이면 $Rf(T_1) = f(T_2)R$이다. 여기서는 $f$의 제한을 대입한다.
   - (ii) 특히 $R \in \mathscr{L}(H)$가 $T$와 교환하면 $R$는 $T^*$와, 그리고 모든 $f(T)$와 교환한다.
   - (iii) $R \in \mathscr{L}(H)$도 정규이고 $T$와 교환하면 $R + T$와 $RT$는 정규이다.
8. (**콤팩트 정규작용소의 대각화**) $T$가 콤팩트라 하고 $\Lambda = K - \{0\}$이라 하자. $\lambda \in \Lambda$마다 $V_\lambda = \operatorname{Ker}(\lambda i_H - T)$, $P_\lambda = \operatorname{proj}_{V_\lambda}$로 둔다.
   - (i) $\Lambda$는 $T$의 $0$이 아닌 고윳값 전체의 집합이고, 양의 실수 $\varepsilon$마다 $|\lambda| \ge \varepsilon$인 $\lambda \in \Lambda$는 유한 개이다. $V_\lambda$는 유한차원이고, $\lambda \ne \mu$이면 $V_\lambda$와 $V_\mu$는 직교한다.
   - (ii) $F$가 $\Lambda$의 유한 부분집합이고 $|\lambda| \ge \varepsilon$인 모든 $\lambda \in \Lambda$를 원소로 가지면
     $$
     \Bigl\lVert T - \sum_{\lambda \in F} \lambda P_\lambda \Bigr\rVert_{\mathrm{op}} < \varepsilon
     $$
     이다.
   - (iii) 모든 $V_\lambda$($\lambda \in \Lambda$)와 직교하는 벡터 전체의 집합은 $\operatorname{Ker} T$이다. $H$가 [[separable-normed-space|가분]]이면 모든 원소가 $T$의 고유벡터인 $H$의 정규직교 기저가 있다.
:::

:::english
The scalars are complex and $H$, $H_1$, $H_2$ are nonzero complex Hilbert spaces. Adjoints, normal operators, unitary maps, self-adjoint operators, spectra $\operatorname{Sp}(T)$, \*-homomorphisms of C\*-algebras, positive operators, compact operators and orthogonal projections $\operatorname{proj}_M$ are as in the entries cited. $\mathrm{z}$ denotes the function $\lambda \to \lambda$.

Let $T \in \mathscr{L}(H)$ be normal and $K = \operatorname{Sp}(T)$, a nonempty compact subset of $\mathbb{C}$.

1. (Continuous functional calculus) There is exactly one \*-homomorphism $C(K, \mathbb{C}) \to \mathscr{L}(H)$ that sends $\mathrm{z}$ to $T$. Write $f(T)$ for the value at $f$. For all $f \in C(K, \mathbb{C})$: (i) $f(T)$ is normal, $f(T)^* = \overline{f}(T)$ and $\lVert f(T) \rVert_{\mathrm{op}} = \lVert f \rVert_\infty$. (ii) $\operatorname{Sp}(f(T)) = f(K)$, and $g(f(T)) = (g \circ f)(T)$ for $g \in C(f(K), \mathbb{C})$. (iii) For every $\varepsilon > 0$ there is a linear combination $S$ of operators $T^k(T^*)^l$, $k, l \ge 0$, with $\lVert f(T) - S \rVert_{\mathrm{op}} < \varepsilon$.
2. (Agreement with earlier calculi) If $T$ is self-adjoint, $f(T)$ agrees with the continuous functional calculus for self-adjoint operators. If $U \supseteq K$ is open and $F : U \to \mathbb{C}$ is holomorphic, the value at the restriction of $F$ to $K$ is $F(T)$ in the sense of the holomorphic functional calculus.
3. (Eigenvectors and invariant subspaces) Let $f \in C(K, \mathbb{C})$. (i) If $x \ne 0_H$ and $Tx = \lambda x$, then $\lambda \in K$ and $f(T)x = f(\lambda)x$. (ii) If $\lambda \in K$ and $K - \{\lambda\}$ is closed, then $\lambda$ is an eigenvalue of $T$. The function that is $1$ at $\lambda$ and $0$ elsewhere gives the orthogonal projection onto $\operatorname{Ker}(\lambda i_H - T)$. (iii) If $M \ne \{0_H\}$ is a closed subspace invariant under $T$ and $T^*$, then $M$ is invariant under $f(T)$, $T|_M$ is normal, $\operatorname{Sp}(T|_M) \subseteq K$ and $f(T)|_M = f(T|_M)$.
4. (Order) $f(T) \ge o$ if and only if $f(\lambda) \ge 0$ for all $\lambda \in K$.
5. (Recognition by the spectrum) $T$ is self-adjoint if and only if $K \subseteq \mathbb{R}$, positive if and only if $K \subseteq [0, \infty)$, a surjective unitary map if and only if all points of $K$ have absolute value $1$, and an orthogonal projection if and only if $K \subseteq \{0, 1\}$. For $\mu \in \mathbb{C} - K$, $\lVert (\mu i_H - T)^{-1} \rVert_{\mathrm{op}} = 1/\operatorname{dist}(\mu, K)$.
6. (Logarithms of unitary operators) If $A \in \mathscr{L}(H)$ is self-adjoint, the operator $\exp(iA)$ obtained from the function $\exp(i\mathrm{z})$ on $\operatorname{Sp}(A)$ is a surjective unitary map. Conversely, if $T$ is a surjective unitary map and some complex number of absolute value $1$ is not in $K$, there is a self-adjoint $A \in \mathscr{L}(H)$ with $\exp(iA) = T$.
7. (Fuglede–Putnam theorem) Let $T_1 \in \mathscr{L}(H_1)$ and $T_2 \in \mathscr{L}(H_2)$ be normal and let $R \in \mathscr{L}(H_1, H_2)$ satisfy $RT_1 = T_2R$. (i) $RT_1^* = T_2^*R$. Moreover $Rf(T_1) = f(T_2)R$ for $f \in C(\operatorname{Sp}(T_1) \cup \operatorname{Sp}(T_2), \mathbb{C})$, where restrictions of $f$ are used. (ii) In particular, if $R \in \mathscr{L}(H)$ commutes with $T$, it commutes with $T^*$ and with every $f(T)$. (iii) If $R \in \mathscr{L}(H)$ is also normal and commutes with $T$, then $R + T$ and $RT$ are normal.
8. (Diagonalization of compact normal operators) Let $T$ be compact and $\Lambda = K - \{0\}$. For $\lambda \in \Lambda$ put $V_\lambda = \operatorname{Ker}(\lambda i_H - T)$ and $P_\lambda = \operatorname{proj}_{V_\lambda}$. (i) $\Lambda$ is the set of nonzero eigenvalues of $T$, and for every $\varepsilon > 0$ only finitely many $\lambda \in \Lambda$ satisfy $|\lambda| \ge \varepsilon$. Each $V_\lambda$ is finite-dimensional, and $V_\lambda$ and $V_\mu$ are orthogonal if $\lambda \ne \mu$. (ii) If $F$ is a finite subset of $\Lambda$ containing all $\lambda \in \Lambda$ with $|\lambda| \ge \varepsilon$, then $\bigl\lVert T - \sum_{\lambda \in F} \lambda P_\lambda \bigr\rVert_{\mathrm{op}} < \varepsilon$. (iii) The set of vectors orthogonal to all $V_\lambda$, $\lambda \in \Lambda$, is $\operatorname{Ker} T$. If $H$ is separable, $H$ has an orthonormal basis consisting of eigenvectors of $T$.
:::

## 직관

대각행렬에 함수를 대입하는 일은 대각성분마다 함수를 쓰는 일입니다. 자기수반작용소에서는 다항식만으로 모든 연속함수에 다가갈 수 있었습니다. 정규작용소의 스펙트럼은 평면에 퍼져 있고, 평면에서는 $\lambda$의 다항식만으로 $\overline{\lambda}$에 다가갈 수 없을 때가 있습니다. 그래서 $T$와 함께 $T^*$를 재료로 씁니다. 둘이 교환하므로 $\lambda$와 $\overline{\lambda}$를 섞은 다항식을 안심하고 대입할 수 있습니다.

새로 어려워진 곳은 노름입니다. 자기수반인 경우에는 다항식을 대입한 것의 스펙트럼이 다항식의 값이라는 것만으로 충분했습니다. $\lambda$와 $\overline{\lambda}$가 섞인 식에서는 그 사실부터 증명해야 하고, 이 일을 C\*-대수의 겔판트 정리가 대신합니다. 이 항목의 (1)은 그 정리를 작용소의 대수에 쓴 것입니다.

(7)은 계산이 수반작용소에 저절로 미친다는 뜻입니다. $T$와 교환하는 작용소를 찾을 때 $T^*$와의 교환을 따로 확인하지 않아도 됩니다. 증명은 $T^*$의 지수함수로 $R$를 감싼 것이 사실은 유니터리 사상으로 $R$를 감싼 것과 같아 크기가 커지지 않는다는 데서 나옵니다. 크기가 묶인 정함수는 상수뿐입니다.

콤팩트 작용소에서는 스펙트럼의 점들이 $0$ 밖에서 서로 떨어져 있습니다. 떨어진 점에서만 $1$인 함수는 연속이므로 대입할 수 있고, 그것이 고유공간으로의 사영입니다.

## 증명

:::idea
(1)은 C\*-대수의 (7)을 $\mathscr{L}(H)$에 쓴 것이고, (2)–(6)은 알맞은 함수를 골라 대입한다. (7)에서는 $F(z) = \exp(zT_2^*)R\exp(-zT_1^*)$이 유계인 정함수임을 보인다. (8)에서는 콤팩트 작용소 $h(T)$가 항등함수로 작용하는 공간이 유한차원이라는 것으로 스펙트럼의 점의 개수를 센다.
:::

:::hint
(3)의 (ii): $f$가 $\lambda$에서만 $1$이면 $(\lambda - \mathrm{z})f = 0$이다.
:::

:::hint
(7): $RT_1 = T_2R$이면 $R = \exp(-\overline{z}T_2)R\exp(\overline{z}T_1)$이다. 이것을 $F(z)$의 $R$ 자리에 넣으라.
:::

:::hint
(8): $|\lambda| \ge \varepsilon$에서 $1$이고 $0$ 가까이에서 $0$인 연속함수 $h$는 $h = \mathrm{z}g$ 꼴이다. $\operatorname{Ker}(i_H - h(T))$의 차원은 유한한가?
:::

:::proof
**(1).** C\*-대수의 (1)의 (ii)와 바나흐 대수의 (4)의 (i)에 의해 $\mathscr{L}(H)$는 C\*-대수이고 그 안에서 잰 스펙트럼은 작용소의 스펙트럼이다. C\*-대수의 (7)의 (i)–(iii)을 $b = T$에 쓰면 (iii)을 뺀 모두가 나온다. $f(T)$는 $\overline{f}f = f\overline{f}$이므로 정규이다. (iii)은 [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (6)의 (ii)와 (i)의 노름 등식에서 나온다.

**(2).** $T$가 자기수반이면 (1)의 준동형은 자기수반작용소의 연속 함수 계산의 (2)의 조건을 모두 만족하므로 그 유일성에 의해 같다. 뒤의 것은 C\*-대수의 (7)의 (v)이다.

**(3).** (i) $\lambda$는 고윳값이므로 작용소의 스펙트럼의 (1)에 의해 $K$에 든다. 유니터리 사상의 수반과 정규작용소의 (6)의 (i)에 의해 $T^*x = \overline{\lambda}x$이다. 따라서 $f$가 $\mathrm{z}^k\,\overline{\mathrm{z}}^{\,l}$의 일차결합이면 $f(T)x = f(\lambda)x$이고, 양쪽이 $f$에 대하여 연속이므로 모든 $f$에서 그렇다.

(ii) $\lambda$에서 $1$이고 $K - \{\lambda\}$에서 $0$인 함수 $f$는 연속이다. $f^2 = f = \overline{f}$이므로 자기수반작용소의 (8)에 의해 $f(T)$는 자기 상 위로의 직교사영이고, $\lVert f \rVert_\infty = 1$이므로 $f(T) \ne o$이다. $(\lambda - \mathrm{z})f = 0$이므로 $\operatorname{Ran} f(T) \subseteq \operatorname{Ker}(\lambda i_H - T)$이다. 거꾸로 $Tx = \lambda x$이면 (i)에 의해 $f(T)x = x$이다($x = 0_H$이면 분명하다). 그래서 상은 $\operatorname{Ker}(\lambda i_H - T)$이고 $\{0_H\}$이 아니다.

(iii) $SM \subseteq M$이고 $S^*M \subseteq M$인 $S \in \mathscr{L}(H)$ 전체의 집합 $B$는 $\mathscr{L}(H)$의 닫힌 \*-부분대수이고 $T \in B$이다. $x, y \in M$이면 $\langle Sx, y \rangle = \langle x, S^*y \rangle$이므로 $(S|_M)^* = S^*|_M$이고, 제한은 \*-준동형 $\theta : B \to \mathscr{L}(M)$이다. C\*-대수의 (5)에 의해 $\operatorname{Sp}_B(T) = K$이다. $B$ 안에서 $f$에 $T$를 대입한 것은 유일성에 의해 $f(T)$와 같으므로 $f(T) \in B$이다. C\*-대수의 (7)의 (iv)를 $\theta$에 쓰면 나머지가 나온다.

**(4).** 모든 $\lambda \in K$에서 $f(\lambda) \ge 0$이면 $g = \sqrt{f}$는 연속이고 $f(T) = g(T)^*g(T)$이므로 $\langle f(T)x, x \rangle = \lVert g(T)x \rVert^2 \ge 0$이다. $f(T)$는 자기수반이다. 거꾸로 $S = f(T) \ge o$이면 $S$는 자기수반이고, 자기수반작용소의 연속 함수 계산의 (3)을 $S$와 함수 $\mathrm{z}$에 쓰면 $\operatorname{Sp}(S) = f(K)$의 원소는 모두 $0$ 이상이다.

**(5).** $f$를 $f(T)$로 보내는 함수는 단사이다. $T^* = T$인 것은 $K$에서 $\overline{\mathrm{z}} = \mathrm{z}$라는 것이고, $T^*T = TT^* = i_H$인 것은 $K$에서 $\overline{\mathrm{z}}\mathrm{z} = 1$이라는 것이며, $T^2 = T = T^*$인 것은 $K$에서 $\mathrm{z}^2 = \mathrm{z} = \overline{\mathrm{z}}$라는 것이다. 유니터리 사상에는 유니터리 사상의 수반과 정규작용소의 (1)과 (3)을, 직교사영에는 자기수반작용소의 (8)을 쓴다. 양의 작용소는 (4)에서 $f = \mathrm{z}$인 경우이다. $\mu \notin K$이면 $f = (\mu - \mathrm{z})^{-1}$은 $K$에서 연속이고 $f(T)(\mu i_H - T) = (\mu i_H - T)f(T) = i_H$이다. 따라서 구하는 노름은 $|\mu - \lambda|^{-1}$($\lambda \in K$)의 최댓값이고, 그것은 $\operatorname{dist}(\mu, K)^{-1}$이다.

**(6).** $\operatorname{Sp}(A) \subseteq \mathbb{R}$에서 $f = \exp(i\mathrm{z})$는 $\overline{f}f = 1$을 만족하므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)) $f(A)^*f(A) = f(A)f(A)^* = i_H$이다.

거꾸로 $|w_0| = 1$이고 $w_0 \notin K$라 하자. $w_0 = -\exp(i\alpha)$인 실수 $\alpha$가 있다. $\lambda \in K$이면 (5)에 의해 $|\lambda| = 1$이고, $\exp(-i\alpha)\lambda$는 절댓값이 $1$이면서 $-1$이 아니므로 [[principal-logarithm|주 로그]]가 정해진다. 그 실수부는 $0$이므로
$$
\begin{aligned}
&L(\lambda) = \alpha \\
&\quad + \operatorname{Im} \operatorname{Log}(\exp(-i\alpha)\lambda)
\end{aligned}
$$
는 $K$에서 연속인 실수값 함수이고 $\exp(iL(\lambda)) = \lambda$이다. $A = L(T)$는 자기수반이고, (1)의 (ii)에 의해 $\exp(iA) = (\exp(i\mathrm{z}) \circ L)(T) = T$이다.

**(7)의 준비.** $K_1 = \operatorname{Sp}(T_1)$, $K_2 = \operatorname{Sp}(T_2)$, $Q = K_1 \cup K_2$라 하고, $\lambda \in Q$에서 $|\lambda| \le r$인 $r$를 잡는다. $f \in C(Q, \mathbb{C})$의 제한을 대입한 것을 $f(T_1)$, $f(T_2)$로 쓴다. 가정에서 $0$ 이상인 모든 정수 $k$에서 $RT_1^k = T_2^kR$이다. 복소수 $w$에 대하여 $\exp(w\mathrm{z})$는 $Q$에서 다항식 $\sum_{k=0}^{n} \frac{w^k}{k!}\mathrm{z}^k$의 고른 극한이다. 차의 절댓값이 $\sum_{k>n} \frac{(|w|r)^k}{k!}$ 이하이기 때문이다. 따라서 $g_w = \exp(w\mathrm{z})$에 대하여 $Rg_w(T_1) = g_w(T_2)R$이고, $g_{-w}g_w = 1$이므로
$$
R = g_{-w}(T_2)\,R\,g_w(T_1)
$$
이다.

**(7)의 유계인 함수.** $z \in \mathbb{C}$에 대하여 $e_z = \exp(z\overline{\mathrm{z}})$로 두고
$$
F(z) = e_z(T_2)\,R\,e_{-z}(T_1)
$$
라 하자. 위의 식을 $w = \overline{z}$로 써서 $R$ 자리에 넣고 $h_z = \exp(z\overline{\mathrm{z}} - \overline{z}\mathrm{z})$라 하면
$$
F(z) = h_z(T_2)\,R\,h_{-z}(T_1)
$$
이다. $\lambda \in Q$에서 $z\overline{\lambda} - \overline{z}\lambda$는 $z\overline{\lambda}$에서 그 켤레를 뺀 것이므로 실수부가 $0$이고 $|h_z(\lambda)| = 1$이다. 따라서 (1)의 (i)에 의해 모든 $z$에서 $\lVert F(z) \rVert_{\mathrm{op}} \le \lVert R \rVert_{\mathrm{op}}$이다.

**(7)의 미분.** $w \ne 0$에 대하여 $q_w = w^{-1}(e_w - 1)$로 두자. 복소수 $u$에서
$$
\begin{aligned}
|\exp(u) - 1 - u| &\le \sum_{k=2}^{\infty} \frac{|u|^k}{k!} \\
&\le |u|^2\exp(|u|)
\end{aligned}
$$
이므로 $w$가 $0$으로 갈 때 $q_w$는 $Q$에서 $\overline{\mathrm{z}}$로 고르게 수렴한다. 그래서 $j = 1, 2$에서 $q_w(T_j)$는 $T_j^*$로, $e_{-w}(T_1)$은 항등함수로 수렴한다. $F(z + w) = e_w(T_2)F(z)e_{-w}(T_1)$이므로
$$
\begin{aligned}
&w^{-1}\bigl(F(z + w) - F(z)\bigr) \\
&\quad = q_w(T_2)\,F(z)\,e_{-w}(T_1) \\
&\qquad - F(z)\,q_{-w}(T_1)
\end{aligned}
$$
이고, 이것은 $T_2^*F(z) - F(z)T_1^*$로 수렴한다.

**(7)의 결론.** $x \in H_1$, $y \in H_2$에 대하여 $\varphi(z) = \langle F(z)x, y \rangle$는 모든 점에서 복소 미분가능하고 $|\varphi(z)| \le \lVert R \rVert_{\mathrm{op}} \lVert x \rVert \lVert y \rVert$이다. [[liouville-theorem|리우빌 정리]]의 (1)에 의해 $\varphi$는 상수이므로
$$
0 = \varphi'(0) = \langle (T_2^*R - RT_1^*)x, y \rangle
$$
이다. $x$와 $y$는 아무 벡터이므로 $RT_1^* = T_2^*R$이다. 따라서 $f$가 $\mathrm{z}^k\,\overline{\mathrm{z}}^{\,l}$의 일차결합이면 $Rf(T_1) = f(T_2)R$이고, 스톤–바이어슈트라스 정리의 (6)의 (ii)와 노름 등식에 의해 모든 $f \in C(Q, \mathbb{C})$에서 그렇다. (ii)는 $T_1 = T_2 = T$인 경우이다. (iii) (ii)에 의해 $R$는 $T$, $T^*$와 교환하고, $R$의 역할과 $T$의 역할을 바꾸면 $T$는 $R^*$와 교환한다. $R^*$와 $T^*$의 교환은 $RT = TR$에 수반을 취한 것이다. 그래서 $R$, $R^*$, $T$, $T^*$는 서로 교환하고, $R + T$와 $RT$는 각각 자기 수반과 교환한다.

**(8)의 (i).** $\varepsilon$을 양의 실수라 하고 $\lambda \in K$에서
$$
\begin{aligned}
&h(\lambda) = \min\{1, \\
&\quad \max\{0, 2\varepsilon^{-1}|\lambda| - 1\}\}
\end{aligned}
$$
로 정한다. $h$는 연속이고 $|\lambda| \ge \varepsilon$이면 $1$, $|\lambda| \le \varepsilon/2$이면 $0$이다. $g(\lambda) = h(\lambda)/\lambda$($\lambda \ne 0$), $g(0) = 0$으로 정한 함수도 $K$에서 연속이고 $h = \mathrm{z}g$이다. $h(T) = Tg(T)$는 콤팩트 작용소의 (3)에 의해 콤팩트이므로, 콤팩트 작용소의 (8)에 의해 $E = \operatorname{Ker}(i_H - h(T))$는 유한차원이다. 그 차원을 $d$라 하자.

$\lambda_1, \dots, \lambda_n$이 절댓값이 $\varepsilon$보다 큰 $K$의 서로 다른 점이라 하자. 양의 실수 $\delta$를 모든 $j$에서 $\delta \le |\lambda_j| - \varepsilon$이고 $j \ne k$이면 $2\delta \le |\lambda_j - \lambda_k|$이도록 잡고
$$
f_j(\lambda) = \max\{0, 1 - \delta^{-1}|\lambda - \lambda_j|\}
$$
로 둔다. $f_j(\lambda) \ne 0$이면 $|\lambda - \lambda_j| < \delta$이고 $|\lambda| > \varepsilon$이므로 $hf_j = f_j$이고, $j \ne k$이면 $f_jf_k = 0$이다. $f_j(\lambda_j) = 1$이므로 $f_j(T) \ne o$이고, $y_j = f_j(T)x_j \ne 0_H$인 $x_j$가 있다. $h(T)y_j = y_j$이므로 $y_j \in E$이고, $f_j(T)$는 자기수반이므로 $j \ne k$이면 $\langle y_j, y_k \rangle = \langle f_k(T)f_j(T)x_j, x_k \rangle = 0$이다. $0$이 아니고 서로 직교하는 벡터는 일차독립이므로 $n \le d$이다. 따라서 $|\lambda| > \varepsilon$인 $\lambda \in K$는 유한 개이다. $\varepsilon$은 아무 양수이므로 $|\lambda| \ge \varepsilon$인 것도 유한 개이다.

$\lambda \in \Lambda$라 하자. $|\mu - \lambda| < |\lambda|/2$인 $\mu \in K$는 $|\mu| > |\lambda|/2$이므로 유한 개이다. 그래서 $K - \{\lambda\}$는 닫힌집합이고 (3)의 (ii)에 의해 $\lambda$는 고윳값이다. 거꾸로 고윳값은 $K$에 든다. $V_\lambda$는 콤팩트 작용소의 (8)에 의해 유한차원이고, 직교는 유니터리 사상의 수반과 정규작용소의 (6)의 (ii)이다.

**(8)의 (ii).** $F$의 점에서 $0$이고 $K - F$에서 $\lambda$인 함수를 $f$라 하자. (3)의 (ii)에 의해 $\lambda \in F$에서만 $1$인 함수는 연속이고 대입하면 $P_\lambda$이므로 $f$도 연속이고 $f(T) = T - \sum_{\lambda \in F} \lambda P_\lambda$이다. $F$에 들지 않는 $K$의 점은 $0$이거나 절댓값이 $\varepsilon$보다 작으므로 $K$에서 $|f|$의 최댓값은 $\varepsilon$보다 작다.

**(8)의 (iii).** $x$가 모든 $V_\lambda$와 직교하면 (ii)에 의해 모든 $\varepsilon > 0$에서 $\lVert Tx \rVert \le \varepsilon\lVert x \rVert$이므로 $Tx = 0_H$이다. 거꾸로 $\operatorname{Ker} T$의 벡터는 유니터리 사상의 수반과 정규작용소의 (6)의 (ii)에 의해 모든 $V_\lambda$와 직교한다.

$s$를 $H$의 조밀한 수열이라 하자. [[separable-hilbert-space-has-a-basis|정규직교 기저의 존재]]의 (6)에 의해, $H$의 닫힌 부분공간 $M$마다 수열 $\operatorname{proj}_M s(n)$이 정하는 $M$의 정규직교 기저가 있다. 이 규칙이 $V_\lambda$($\lambda \in \Lambda$)와 $\operatorname{Ker} T$에 주는 기저를 모두 모은 집합을 $E'$이라 하자. 서로 다른 부분공간은 직교하므로 $E'$은 정규직교 집합이고, 원소는 모두 고유벡터이다. $E'$과 직교하는 벡터는 모든 $V_\lambda$와 직교하므로 $\operatorname{Ker} T$에 들고, $\operatorname{Ker} T$의 기저와도 직교하므로 $0_H$이다. [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (1)에 의해 $E'$은 $H$의 정규직교 기저이다.
:::

## 예시와 반례

:::example[곱셈 작용소]
$a \in \ell^\infty(\mathbb{N})$이 복소수값이고 $\mathsf{M}_a$가 $\ell^2(\mathbb{N})$에서 $(\mathsf{M}_ax)(n) = a(n)x(n)$인 작용소라 합시다. 정규이고 스펙트럼 $K$는 값 전체의 집합 $a(\mathbb{N})$의 폐포입니다. $f \in C(K, \mathbb{C})$이면 $f(\mathsf{M}_a) = \mathsf{M}_{f \circ a}$입니다. 오른쪽이 \*-준동형을 정하고 $\mathrm{z}$를 $\mathsf{M}_a$로 보내기 때문입니다. $a(n)$이 모두 서로 다르고 한 점으로 수렴하지만 그 점을 값으로 갖지 않으면, 그 점은 스펙트럼에 들지만 고윳값이 아닙니다.
:::

:::example[양쪽으로 미는 작용소]
$\ell^2(\mathbb{Z})$에서 $(Tx)(n) = x(n - 1)$은 전사인 유니터리 사상입니다. $|w| = 1$이면 $w \in \operatorname{Sp}(T)$입니다. $1 \le n \le N$에서 $x(n) = N^{-1/2}\,\overline{w}^{\,n}$이고 나머지에서 $0$인 단위벡터 $x$에 대하여 $Tx - wx$는 두 점 $n = 1$과 $n = N + 1$에서만 $0$이 아니고 노름이 $\sqrt{2/N}$이기 때문입니다. 그래서 스펙트럼은 단위원 전체이고, (6)의 뒷부분의 가정이 성립하지 않습니다. 고윳값은 없습니다. $Tx = wx$이면 $|x(n)|$이 모든 $n$에서 같아야 하기 때문입니다.
:::

:::counterexample[수반작용소에 불변이 아닌 부분공간]
위의 $T$에서 $n < 0$이면 $x(n) = 0$인 $x$ 전체 $M$은 $T$-불변인 닫힌 부분공간입니다. 그러나 $T^* = T^{-1}$은 $e_0$을 $e_{-1}$로 보내므로 $M$은 $T^*$-불변이 아닙니다. $T|_M$은 한쪽으로 미는 작용소이고 정규가 아닙니다. (3)의 (iii)에서 $T^*$-불변이라는 가정을 뺄 수 없습니다. 자기수반작용소에서는 두 가정이 같은 말이어서 이 차이가 보이지 않습니다.
:::

:::counterexample[정규가 아닌 작용소와 교환]
$\mathbb{C}^2$에서 $(1,2)$ 성분만 $1$인 행렬의 작용소를 $T$라 하고 $R = T$라 합시다. $RT = TR$이지만 $RT^* = TT^*$는 대각성분이 $1$, $0$인 대각행렬이고 $T^*R = T^*T$는 대각성분이 $0$, $1$인 대각행렬입니다. (7)에서 정규라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[정규작용소 $T$의 스펙트럼이 한 점 $\lambda$뿐이면 $T$는 무엇인가?]
$K = \{\lambda\}$에서 $\mathrm{z}$는 값이 $\lambda$인 상수함수이므로 $T = \lambda i_H$입니다. 정규가 아니면 그렇지 않습니다. $(1,2)$ 성분만 $1$인 $2 \times 2$ 행렬의 스펙트럼은 $\{0\}$이지만 영행렬이 아닙니다.
:::

:::check[두 정규작용소의 합이 정규가 아닐 수 있는가?]
있습니다. 교환하지 않으면 (7)의 (iii)을 쓸 수 없습니다. $\mathbb{C}^2$에서 $(1,2)$와 $(2,1)$ 성분이 $\frac{1}{2}$인 자기수반 행렬과, $(1,2)$ 성분이 $\frac{1}{2}$, $(2,1)$ 성분이 $-\frac{1}{2}$인 행렬은 둘 다 정규이지만 합은 $(1,2)$ 성분만 $1$인 행렬이고 정규가 아닙니다.
:::
