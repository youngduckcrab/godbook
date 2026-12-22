---
title: 구면의 호몰로지
title_en: Homology of Spheres
aliases: [구면의 축약 호몰로지, 구면은 축약가능하지 않다, 단체의 둘레와 구면의 위상동형, homology of the n-sphere, spheres are not contractible]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N05", "55U10"]
level: undergrad
summary: 실현이 n차원 단위구면과 호모토피 동치인 단체 복합체의 축약 호몰로지는 차원 n 에서 계수환과 동형이고 나머지 차원에서 영가군이다. 그런 복합체의 오일러 지표는 n 이 짝수이면 2, 홀수이면 0 이다. 단체의 둘레의 실현은 구면과 위상동형이고 그 위상동형사상을 식으로 적는다. 단위구면은 축약가능하지 않다.
requires: [abstract-simplicial-complex, simplicial-complex-examples, simplicial-homology, augmentation-and-reduced-homology, module, module-homomorphism, boundary-map, homeomorphism, homotopy-equivalence, contractible-space, unit-sphere-in-rn, cross-polytope-complex, topological-invariance-of-homology, homology-of-simplex-and-its-boundary, euler-characteristic-of-a-complex, euler-poincare-formula, field, dimension-over-a-field, linear-maps-over-a-field, geometric-realization, realization-of-barycentric-subdivision, realization-is-compact-hausdorff, continuous-image-of-compact, metric-space-is-hausdorff, continuity-of-maps-into-rn, subspace-and-continuity, composition-of-continuous-maps, maximum-of-finite-set, sum-over-a-finite-set, norm-in-inner-product-space, standard-basis]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.2 소절 Homology Groups, Theorem 4.1.5 와 그 앞 문단, p.57; 4.1.7 소절, Theorem 4.1.36 뒤 문단, p.69"
    checked: original
    note: "(2)의 (i)의 근거이다. 출처는 p ≥ 1, p ≠ n 이면 H_p(S^n) = 0 이고 n ≥ 1 이면 H_n(S^n) ≅ Z 라고 적고, 바로 앞 문단에서 증명은 참고문헌 [111]이나 교과서를 보라고 한다. 이 항목은 구면을 실현으로 갖는 복합체에 대해, 가환환 R 계수로 진술하고 증명한다. p.69 는 S^2 에서 β₀ = β₂ = 1, β₁ = 0 이라 오일러 지표가 2 라고 적는다. (3)에서 n = 2 인 경우이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.1 소절 Simplicial Complexes, Definition 4.1.4 앞 문단, p.53"
    checked: original
    note: "(4)의 근거이다. 출처는 n-단체가 공 B^n 과 위상동형이고 그 둘레가 S^{n−1} 과 위상동형이라고 말로 적는다. (4)는 둘레 쪽의 위상동형사상과 그 역함수를 식으로 적은 것이고, 출처의 n 은 (4)의 n + 1 이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수이다. $\mathbb{S}^n$과 $\rho$는 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이고, $\mathbb{R}^{n+1}$의 $e_i$는 [[standard-basis|ℝⁿ의 표준기저]]의 것이다. 단체 복합체와 차원은 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 단체의 둘레는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 영가군은 그 항목의 것, $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것, $\tilde{H}_p(K; R)$는 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것, 오일러 지표는 [[euler-characteristic-of-a-complex|오일러 지표]]의 것이다. 실현 $X_K$와 점 $e_{K,v}$는 [[geometric-realization|기하적 실현]]의 것이고, 자리 좌표 $x[v]$는 [[realization-of-barycentric-subdivision|무게중심 세분의 실현]]의 것이다. 위상동형사상은 [[homeomorphism|위상동형사상]]의 것, 호모토피 동치는 [[homotopy-equivalence|호모토피 동치]]의 것, 축약가능은 [[contractible-space|축약가능한 공간]]의 것이다. $\min$은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다.

$K$가 단체 복합체이고 $X_K$와 $\mathbb{S}^n$이 호모토피 동치라 하자. $X_K$가 $\mathbb{S}^n$과 위상동형이면 호모토피 동치의 (1)에 의해 이 가정이 성립한다. 그러면 (1)–(3)이 성립한다.

1. (축약 호몰로지) $K \ne \emptyset$이고, 모든 $R$에서 $\tilde{H}_n(K; R) \cong R$이며, $p \ne n$인 모든 정수 $p$에서 $\tilde{H}_p(K; R)$는 영가군이다.
2. (호몰로지)
   - (i) $n \ge 1$이면 $H_0(K; R) \cong R$이고 $H_n(K; R) \cong R$이며, $0$도 $n$도 아닌 모든 정수 $p$에서 $H_p(K; R)$는 영가군이다.
   - (ii) $n = 0$이면 $H_0(K; R) \cong R^2$이고, $p \ne 0$인 모든 정수 $p$에서 $H_p(K; R)$는 영가군이다.
3. (오일러 지표) $K$의 오일러 지표는 $1 + (-1)^n$이다. 곧 $n$이 짝수이면 $2$, 홀수이면 $0$이다.

또 다음이 성립한다.

4. (단체의 둘레) $W$가 원소가 $n + 2$개인 $\mathbb{Z}$의 부분집합이고 그 원소를 크기순으로 $u_0 < u_1 < \dots < u_{n+1}$이라 하며, $L$이 $W$ 위의 단체의 둘레라 하자. $x \in X_L$에 대하여 $i$번째 좌표($1 \le i \le n + 1$)가
   $$
   T(x)_i = x[u_i] - x[u_0]
   $$
   인 $T(x) \in \mathbb{R}^{n+1}$은 영벡터가 아니고, $\theta(x) = \rho(T(x))$로 정한 $\theta : X_L \to \mathbb{S}^n$은 위상동형사상이다.
   - (i) $y \in \mathbb{S}^n$이라 하자. $y_0 = 0$으로 두고
     $$
     \begin{aligned}
     m &= \min\{y_0, y_1, \dots, y_{n+1}\}, \\
     s &= \sum_{j=0}^{n+1} (y_j - m)
     \end{aligned}
     $$
     으로 두면 $s > 0$이고, $\theta^{-1}(y)$는 모든 $j \in \{0, \dots, n + 1\}$에서 $x[u_j] = s^{-1}(y_j - m)$이고 나머지 좌표가 $0$인 점 $x$이다.
   - (ii) $1 \le i \le n + 1$이면 $\theta(e_{L,u_i}) = e_i$이고, $\theta(e_{L,u_0}) = \rho\bigl(-(e_1 + \cdots + e_{n+1})\bigr)$이다.
5. (축약가능하지 않다) $\mathbb{S}^n$은 축약가능하지 않다.

(4)의 $L$은 [[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]에서 $n$ 자리에 $n + 1$을 둔 것이고, 그 차원은 $n$이다. $T$, $\theta$, $m$, $s$는 이 항목 안에서만 쓰는 이름이다.
:::

:::english
Let $n \ge 0$ be an integer, let $\mathbb{S}^n$ be the unit sphere in $\mathbb{R}^{n+1}$ and $\rho(x) = \lVert x \rVert^{-1}x$ for $x \ne 0$. Let $R$ be a commutative ring with identity. Let $K$ be a simplicial complex whose realization $X_K$ is homotopy equivalent to $\mathbb{S}^n$; this holds in particular if $X_K$ is homeomorphic to $\mathbb{S}^n$. Then (1)–(3) hold.

1. (Reduced homology) $K \ne \emptyset$, and for every $R$ we have $\tilde{H}_n(K; R) \cong R$, while $\tilde{H}_p(K; R)$ is the zero module for every integer $p \ne n$.
2. (Homology)
   - (i) If $n \ge 1$, then $H_0(K; R) \cong R$, $H_n(K; R) \cong R$, and $H_p(K; R)$ is the zero module for every integer $p$ other than $0$ and $n$.
   - (ii) If $n = 0$, then $H_0(K; R) \cong R^2$, and $H_p(K; R)$ is the zero module for every integer $p \ne 0$.
3. (Euler characteristic) The Euler characteristic of $K$ is $1 + (-1)^n$, that is, $2$ if $n$ is even and $0$ if $n$ is odd.

Moreover:

4. (Boundary of a simplex) Let $W \subseteq \mathbb{Z}$ have $n + 2$ elements $u_0 < u_1 < \dots < u_{n+1}$, and let $L$ be the boundary of the simplex on $W$. For $x \in X_L$ let $T(x) \in \mathbb{R}^{n+1}$ have $i$-th coordinate $T(x)_i = x[u_i] - x[u_0]$ for $1 \le i \le n + 1$, where $x[v]$ is the coordinate of $x$ in the place of $v$. Then $T(x)$ is not the zero vector, and $\theta(x) = \rho(T(x))$ defines a homeomorphism $\theta : X_L \to \mathbb{S}^n$.
   - (i) Let $y \in \mathbb{S}^n$, put $y_0 = 0$, $m = \min\{y_0, y_1, \dots, y_{n+1}\}$ and $s = \sum_{j=0}^{n+1}(y_j - m)$. Then $s > 0$, and $\theta^{-1}(y)$ is the point $x$ with $x[u_j] = s^{-1}(y_j - m)$ for all $j \in \{0, \dots, n + 1\}$ and all other coordinates $0$.
   - (ii) $\theta(e_{L,u_i}) = e_i$ for $1 \le i \le n + 1$, and $\theta(e_{L,u_0}) = \rho\bigl(-(e_1 + \cdots + e_{n+1})\bigr)$.
5. (Not contractible) $\mathbb{S}^n$ is not contractible.

The complex $L$ in (4) is the one in the entry on the homology of the boundary of a simplex with $n + 1$ in place of $n$, and its dimension is $n$. The names $T$, $\theta$, $m$, $s$ are used only in this entry.
:::

## 직관

구면을 직접 삼각형으로 나누어 계산할 필요는 없습니다. 실현이 $\mathbb{S}^n$과 위상동형인 복합체 하나, 곧 [[cross-polytope-complex|십자다면체 모양 복합체]]의 축약 호몰로지를 이미 알고 있고, 호몰로지는 실현의 호모토피 동치에 대하여 변하지 않으므로, 구면을 어떻게 나눈 복합체이든 답이 같습니다.

축약 호몰로지로 쓰면 $n = 0$도 다른 $n$과 같은 꼴이 됩니다. 축약하지 않은 $H_0$에는 $n \ge 1$이면 $R$ 하나, $n = 0$이면 두 점에 하나씩 $R$ 둘이 나옵니다.

(4)의 $T$는 둘레의 점의 좌표에서 $u_0$의 좌표를 빼서 $n + 1$개의 수로 만듭니다. 모든 좌표에 같은 수를 더해도 차는 그대로이므로 좌표의 일부를 잃는 것처럼 보이지만, 둘레의 점은 좌표의 최솟값이 $0$이라는 조건으로 되찾을 수 있습니다. 꽉 찬 단체의 안쪽 점은 좌표가 모두 양수라서 이 조건을 만족하지 않습니다.

## 증명

:::idea
(1)–(3)은 $\operatorname{Oct}_n$에서 아는 것을 위상 불변성으로 옮긴다. (4)는 역함수를 식으로 적어 전단사임을 보이고, 콤팩트 공간에서 하우스도르프 공간으로 가는 연속인 전단사가 위상동형사상이라는 것을 쓴다. (5)는 축약가능하면 축약 호몰로지가 모두 영가군이 된다는 것과 (1)을 비교한다.
:::

:::hint
(4)에서 $y = \theta(x)$이면 어떤 $c > 0$에 대하여 $j = 0$에서도 $y_j = c(x[u_j] - x[u_0])$이다. $x$의 좌표 가운데 $0$인 것이 있다는 것에서 $y_0, \dots, y_{n+1}$의 최솟값을 구해 본다.
:::

:::proof
$\operatorname{Oct}_n$과 $\eta_n$은 [[cross-polytope-complex|십자다면체 모양 복합체]]의 것이다. 그 항목의 (3)에 의해 $\eta_n : X_{\operatorname{Oct}_n} \to \mathbb{S}^n$은 위상동형사상이므로, [[homotopy-equivalence|호모토피 동치]]의 (1)에 의해 $X_{\operatorname{Oct}_n}$은 $\mathbb{S}^n$과 호모토피 동치이다. $X_K$도 $\mathbb{S}^n$과 호모토피 동치이므로 [[topological-invariance-of-homology|단체 호몰로지의 위상 불변성]]의 (4)에 의해 $X_K$와 $X_{\operatorname{Oct}_n}$은 호모토피 동치이다.

**(1)** $\operatorname{Oct}_n \ne \emptyset$이므로 위상 불변성의 (2)의 (ii)에 의해 $K \ne \emptyset$이고, 모든 정수 $p$에서 $\tilde{H}_p(K; R) \cong \tilde{H}_p(\operatorname{Oct}_n; R)$이다. 십자다면체 모양 복합체의 (5)에 의해 오른쪽은 $p = n$이면 $R$와 동형이고 $p \ne n$이면 영가군이다.

**(2)** (i) $p \ne 0$이면 $H_p(K; R) = \tilde{H}_p(K; R)$이므로 $p \ne 0$에 관한 것은 (1)이다. $n \ne 0$이므로 (1)에 의해 $\tilde{H}_0(K; R)$는 영가군이고, [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (2)에 의해 $v \in V(K)$이면 $\varphi_v : R \to H_0(K; R)$는 단사이고 $H_0(K; R)$는 $\tilde{H}_0(K; R)$와 $\operatorname{Ran} \varphi_v$의 내부 직합이다. 따라서 $\varphi_v$는 전사이기도 해 동형사상이다.

(ii) $\operatorname{Oct}_0 = \{\{1\}, \{-1\}\}$은 $\{-1, 1\}$ 위의 단체의 둘레이므로 [[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]의 (3)에 의해 $H_0(\operatorname{Oct}_0; R) \cong R^2$이고, 위상 불변성의 (2)의 (i)에 의해 $H_0(K; R) \cong R^2$이다. $p \ne 0$인 경우는 (1)이다.

**(3)** 위상 불변성의 (3)의 (iii)에 의해 $K$와 $\operatorname{Oct}_n$의 오일러 지표는 같으므로 $K = \operatorname{Oct}_n$일 때 보이면 된다. $\mathbb{R}$는 [[field|가역원과 체]]의 뜻에서 체이고, $\operatorname{Oct}_n$의 차원은 십자다면체 모양 복합체의 (1)에 의해 $n$이므로 $p > n$이면 $p$-단체가 없다. [[euler-poincare-formula|오일러–푸앵카레 공식]]의 (2)와 (3)에 의해 오일러 지표는
$$
\sum_{p=0}^{n} (-1)^p \dim_{\mathbb{R}} H_p(\operatorname{Oct}_n; \mathbb{R})
$$
이다. 동형인 두 벡터공간의 차원은 같고([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)), $\mathbb{R}$와 $\mathbb{R}^2$의 차원은 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $1$과 $2$이다. (2)에 의해 $n \ge 1$이면 $0$이 아닌 항은 $p = 0$과 $p = n$의 둘이고 합은 $1 + (-1)^n$이다. $n = 0$이면 합은 $2 = 1 + (-1)^0$이다.

**(4)** $x \in X_L$이라 하자. [[geometric-realization|기하적 실현]]의 (2)의 (i)에 의해 $x$의 좌표는 모두 $0$ 이상이고 그 합은 $1$이며 $\operatorname{car}_L(x) \in L$이다. $L$의 단체는 $W$의 부분집합이면서 $W$가 아니므로, $W$의 원소의 자리가 아닌 좌표는 $0$이고, $x[u_j] = 0$인 $j \in \{0, \dots, n + 1\}$가 있다. 따라서
$$
\begin{aligned}
&\min\{x[u_0], \dots, x[u_{n+1}]\} = 0, \\
&\sum_{j=0}^{n+1} x[u_j] = 1
\end{aligned}
$$
이다. 이 두 식을 $x$의 최솟값 식과 합의 식이라 부르자. 합의 식은 $0$인 항을 뺀 것이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)).

$T(x) = 0$이면 모든 $j$에서 $x[u_j] = x[u_0]$이므로 최솟값 식에 의해 모두 $0$이고, 합의 식과 어긋난다. 따라서 $T(x) \ne 0$이고 $\theta(x)$가 정해진다. $T$의 성분은 좌표 함수의 차이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i), (2), (1)과 (5)에 의해 $T : X_L \to \mathbb{R}^{n+1}$은 연속이다. [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 $\mathbb{R}^{n+1} - \{0\}$으로의 함수로서도 연속이고, [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (2)에 의해 $\rho$가 연속이므로 $\theta$는 연속이다([[composition-of-continuous-maps|연속함수의 합성 (위상공간)]]의 (1)).

이제 $y \in \mathbb{S}^n$이고 $y_0$, $m$, $s$가 (i)의 것이라 하자. $y_j - m$은 모두 $0$ 이상이므로 $s \ge 0$이다. $s = 0$이면 모든 $j$에서 $y_j = m$이고, 특히 $m = y_0 = 0$이므로 $y$는 영벡터이다. 이것은 $\lVert y \rVert = 1$과 어긋나므로([[norm-in-inner-product-space|내적공간의 노름]]의 (1)) $s > 0$이다. (i)의 식으로 정한 점을 $\zeta(y)$라 하면, 그 좌표는 $0$ 이상이고 합은 $s^{-1}s = 1$이다. 합이 $1$이므로 $\operatorname{car}_L(\zeta(y)) \ne \emptyset$이고, $y_j = m$인 $j$에서 $u_j$의 좌표가 $0$이므로 $\operatorname{car}_L(\zeta(y)) \ne W$이다. 따라서 $\operatorname{car}_L(\zeta(y)) \in L$이고, 기하적 실현의 (2)의 (i)에 의해 $\zeta(y) \in X_L$이다.

$1 \le i \le n + 1$이면
$$
\begin{aligned}
T(\zeta(y))_i &= s^{-1}(y_i - m) \\
&\quad - s^{-1}(0 - m) \\
&= s^{-1} y_i
\end{aligned}
$$
이므로 $T(\zeta(y)) = s^{-1}y$이고, 단위구면의 (2)에 의해 $\theta(\zeta(y)) = \rho(s^{-1}y) = \rho(y) = y$이다.

거꾸로 $x \in X_L$이고 $y = \theta(x)$라 하자. $c = \lVert T(x) \rVert^{-1} > 0$으로 두면 $1 \le j \le n + 1$에서 $y_j = c(x[u_j] - x[u_0])$이고, $y_0 = 0$이므로 $j = 0$에서도 이 식이 성립한다. 최솟값 식과 $c > 0$에 의해 $m = -c\,x[u_0]$이고, 따라서 모든 $j$에서 $y_j - m = c\,x[u_j]$이다. 합의 식에 의해 $s = c$이고, $s^{-1}(y_j - m) = x[u_j]$이다. $x$의 나머지 좌표는 $0$이므로 $\zeta(\theta(x)) = x$이다.

그러므로 $\theta$는 전단사이고 $\zeta$는 그 역함수이다([[homeomorphism|위상동형사상]]의 (5)). $X_L$은 콤팩트이고([[realization-is-compact-hausdorff|실현은 콤팩트 하우스도르프 공간이다]]의 (1)의 (iii)) $\mathbb{S}^n$은 거리공간이라 하우스도르프 공간이므로([[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (1)), [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (3)의 (i)에 의해 $\theta$는 위상동형사상이다. (i)도 보였다.

(ii) $e_{L,u_i}$는 $u_i$의 좌표가 $1$이고 나머지 좌표가 $0$인 점이다. $i \ge 1$이면 $T(e_{L,u_i}) = e_i$이고 $\rho(e_i) = e_i$이다. $i = 0$이면 $T(e_{L,u_0})$의 모든 좌표는 $-1$이므로 $T(e_{L,u_0}) = -(e_1 + \cdots + e_{n+1})$이다.

**(5)** $\mathbb{S}^n$이 축약가능하다고 하자. $X_{\operatorname{Oct}_n}$은 $\mathbb{S}^n$과 호모토피 동치이므로 [[contractible-space|축약가능한 공간]]의 (3)에 의해 축약가능하고, 위상 불변성의 (5)에 의해 $\operatorname{Oct}_n$은 $\mathbb{Z}$ 계수로 비순환이다. 그러면 $\tilde{H}_n(\operatorname{Oct}_n; \mathbb{Z})$는 영가군이다. 그러나 (1)에 의해 이것은 $\mathbb{Z}$와 동형이고 $\mathbb{Z}$에는 $0$이 아닌 원소가 있으므로 어긋난다.
:::

## 예시와 반례

:::example[원소가 넷인 집합 위의 단체의 둘레와 $\mathbb{S}^2$]
$n = 2$, $W = \{1, 2, 3, 4\}$라 하자. $L$의 실현은 사면체의 겉면이고 $T(x) = (x[2] - x[1],\ x[3] - x[1],\ x[4] - x[1])$이다. 꼭짓점 $2$, $3$, $4$의 점은 $e_1$, $e_2$, $e_3$으로 가고, 꼭짓점 $1$의 점은
$$
\rho(-1, -1, -1) = -\tfrac{1}{\sqrt{3}}(1, 1, 1)
$$
로 간다. 단체 $\{2, 3, 4\}$의 한가운데 점은 $x[1] = 0$, $x[2] = x[3] = x[4] = \tfrac{1}{3}$이고 $\tfrac{1}{\sqrt{3}}(1, 1, 1)$로 간다. 꼭짓점 $1$과 그 맞은편 면의 한가운데가 구면의 서로 반대쪽 점으로 간다.

(4)의 (i)로 되돌려 보면, $y = \tfrac{1}{\sqrt{3}}(1, 1, 1)$에서 $m = 0$, $s = \sqrt{3}$이고 $x[2] = x[3] = x[4] = \tfrac{1}{3}$을 다시 얻는다. $L$에는 꼭짓점 $4$개, $1$-단체 $6$개, $2$-단체 $4$개가 있고 오일러 지표는 $4 - 6 + 4 = 2 = 1 + (-1)^2$이다.
:::

:::counterexample[축약 호몰로지가 $\mathbb{S}^0$과 같은 꼴이지만 실현이 $\mathbb{S}^0$과 위상동형이 아닌 복합체]
$K = \{\{1\}, \{2\}, \{3\}, \{1, 2\}\}$라 하자. $K$의 그래프의 연결 성분은 $\{1, 2\}$와 $\{3\}$의 둘이므로 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (3)에 의해 $\tilde{H}_0(K; R) \cong R$이다. $r \in R$에서 $\partial_1(r e_{\{1,2\}}) = r(e_{\{2\}} - e_{\{1\}})$이고([[boundary-map|경계 사상]]), 이것이 $0$이면 $r = 0$이므로 $1$-순환은 $0$뿐이고 $H_1(K; R)$는 영가군이다. 나머지 차원에는 단체가 없다. 곧 $n = 0$인 (1)의 결론이 성립한다.

그러나 $X_K$는 점 $e_{K,1}$과 $e_{K,2}$를 잇는 선분을 품으므로 원소가 둘보다 많고, 원소가 둘인 $\mathbb{S}^0$과 위상동형이 아니다. (1)의 결론에서 실현이 구면과 위상동형이라는 것이 나오지는 않는다.
:::

## 확인 질문

:::check[(2)의 (ii)에서 $H_0(K; R)$가 $R$가 아니라 $R^2$인 것은 (1)과 어떻게 맞는가?]
$\mathbb{S}^0$은 두 점이고, (1)은 축약 호몰로지 $\tilde{H}_0(K; R) \cong R$를 말한다. [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (2)에 의해 $H_0(K; R) \cong \tilde{H}_0(K; R) \oplus R$이므로 $H_0(K; R)$는 $R$ 둘의 직합과 동형이다. $n \ge 1$이면 $\tilde{H}_0(K; R)$가 영가군이라 $R$ 하나만 남는다.
:::

:::check[실현이 $\mathbb{S}^3$과 위상동형인 복합체의 오일러 지표는 얼마인가? 두 복합체에서 단체를 세어 확인하라.]
(3)에 의해 $1 + (-1)^3 = 0$이다. 원소가 $5$개인 집합 위의 단체의 둘레에는 $0$, $1$, $2$, $3$-단체가 차례로 $5$, $10$, $10$, $5$개 있고 $5 - 10 + 10 - 5 = 0$이다. $\operatorname{Oct}_3$에서는 $\{1, \dots, 4\}$ 가운데 $k$개의 번호를 고르고 부호를 정한 것이 $(k-1)$-단체이므로 차례로 $8$, $24$, $32$, $16$개이고 $8 - 24 + 32 - 16 = 0$이다. (4)와 [[cross-polytope-complex|십자다면체 모양 복합체]]의 (3)에 의해 두 복합체의 실현은 모두 $\mathbb{S}^3$과 위상동형이다.
:::
