---
title: 꼭짓점의 열린 별
title_en: Open Star of a Vertex
aliases: [열린 별, 꼭짓점의 별, open star, star of a vertex, vertex star]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체 K 의 실현의 점 가운데 운반 단체가 꼭짓점 v 를 품는 점 전체를 v 의 열린 별이라 한다. 열린 별은 실현의 열린집합이고, 꼭짓점마다의 열린 별은 실현의 열린 덮개를 이룬다. 꼭짓점 몇 개의 열린 별이 한 점을 함께 품는 것은 정확히 그 꼭짓점들이 K 의 단체를 이룰 때이다. 부분 복합체의 열린 별은 전체 복합체의 열린 별을 부분 복합체의 실현으로 자른 것이다.
requires: [subset, image-and-preimage, family-of-sets, topological-space, compact-space, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, convex-set, geometric-simplex, abstract-simplicial-complex, subcomplex-and-skeleton, geometric-realization, realization-is-compact-hausdorff, realization-of-a-simplicial-map]
sources:
  - ref: ivanov-alexander-sperner
    loc: "5. Brouwer's fixed-point theorem, 소제목 Open stars 와 그 뒤의 Lemma, Corollary, p. 19; 소제목 The simplicial approximation theorem 의 증명, p. 20"
    checked: original
    note: "출처는 v 를 꼭짓점으로 갖는 모든 단체에서 v 의 맞은편 면을 뺀 것의 합집합을 v 의 open star 라 하고 st(v, S) 로 쓴다. 단체 conv_K σ 에서 v 의 맞은편 면은 v 의 무게중심 좌표가 0 인 점 전체이므로 이 항목의 정의와 같은 집합이다. x 가 st(v, S) 의 점인 것이 v 가 x 의 carrier 의 꼭짓점인 것과 같다는 출처의 Lemma 를 이 항목은 정의로 삼는다. 열린 별이 열린집합이라는 것을 출처는 'An easy exercise' 라고 적고, 열린 별이 열린 덮개를 이룬다는 것은 그 Lemma 에서 바로 나온다고 적는다. (1)과 (2)가 이것이다. (3)의 (ii)는 출처의 Corollary 이고, 교집합의 점의 carrier 에서 단체를 읽는 길도 같다. 거꾸로의 방향에서 출처는 단체에서 가장자리를 뺀 점이 모두 교집합에 든다고 하고, 이 항목은 무게중심 좌표가 모두 같은 점 하나, 곧 (iii)의 점을 쓴다. (4)의 (i)과 (ii)는 출처가 단체 근사 정리의 증명(p. 20)에서 단체의 지름의 최댓값이 ε/2 보다 작으면 열린 별의 지름이 ε 보다 작다고 말할 때 쓰는 사실이고, 출처는 그 까닭을 적지 않는다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 Topological Invariance 소절, Definition 4.1.23, p. 64 (postol.txt:3266–3267)"
    checked: original
    note: "출처는 v 를 꼭짓점으로 갖는 모든 단체의 내부의 합집합을 v 의 star 라 하고 St(v) 로 쓴다. 단체 conv_K σ 의 내부는 운반 단체가 σ 인 점 전체이므로 이 항목의 정의와 같은 집합이다. 이 항목은 닫힌 별과 구별하려고 Ivanov 처럼 열린 별이라 부른다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체, 단체, 꼭짓점 집합 $V(K)$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체와 $K[W]$는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. $m_K$, $n_K$, $e_{K,v}$, $\operatorname{conv}_K \sigma$, 실현 $X_K$, 운반 단체 $\operatorname{car}_K(x)$, 부분 복합체의 실현 $X_K(L)$은 [[geometric-realization|기하적 실현]]의 것이고, 실현에는 그 항목의 위상을 준다. 무게중심 좌표 함수는 [[realization-is-compact-hausdorff|실현은 콤팩트 하우스도르프 공간이라는 정리]]의 것이고, 단체 사상의 실현 $X_\iota$는 [[realization-of-a-simplicial-map|단체 사상의 실현]]의 것이다. 열린 덮개는 [[compact-space]]의 것이고, 집합족의 합집합과 교집합은 [[family-of-sets]]의 것이다.

**열린 별.** $K$가 단체 복합체이고 $v \in V(K)$라 하자. 그러면 $K \ne \emptyset$이다.
$$
\begin{aligned}
\operatorname{st}_K(v) &= \{x \in X_K : v \in \operatorname{car}_K(x)\} \\
&= \{x \in X_K : x_{v - m_K + 1} > 0\}
\end{aligned}
$$
를 $K$에서 $v$의 **열린 별**(open star)이라 한다. 실현의 점의 좌표는 모두 $0$ 이상이므로 두 조건은 같은 말이다. 곧 $\operatorname{st}_K(v)$는 운반 단체가 $v$를 품는 점 전체이고, $v$의 무게중심 좌표 함수의 값이 양수인 점 전체이다.

다음이 성립한다. 아래에서 $K$는 단체 복합체이고 $v, w \in V(K)$이다.

1. (열린집합)
   - (i) $\operatorname{st}_K(v)$는 $X_K$의 열린집합이다.
   - (ii) $e_{K,w} \in \operatorname{st}_K(v)$인 것은 정확히 $v = w$일 때이다. 따라서 $\operatorname{st}_K(v) = \operatorname{st}_K(w)$이면 $v = w$이다.
   - (iii) $X_K - \operatorname{st}_K(v) = X_K(K[V(K) - \{v\}])$이다. 곧 열린 별의 여집합은 $v$를 품지 않는 단체들의 기하적 단체의 합집합이다.
2. (열린 덮개) $\{\operatorname{st}_K(v) : v \in V(K)\}$는 $X_K$의 열린 덮개이다($K = \emptyset$이면 빈 집합족이 $X_\emptyset = \emptyset$의 열린 덮개이다).
3. (열린 별의 교집합) $A \subseteq V(K)$라 하자.
   - (i) $x \in X_K$라 하자. 모든 $v \in A$에서 $x \in \operatorname{st}_K(v)$인 것은 정확히 $A \subseteq \operatorname{car}_K(x)$일 때이다($A = \emptyset$이면 두 조건이 모두 성립한다).
   - (ii) $A \ne \emptyset$이면
     $$
     \begin{aligned}
     &\bigcap \{\operatorname{st}_K(v) : v \in A\} \\
     &= \{x \in X_K : A \subseteq \operatorname{car}_K(x)\}
     \end{aligned}
     $$
     이고, 이 집합이 공집합이 아닌 것은 정확히 $A \in K$일 때이다.
   - (iii) $\sigma \in K$이면 $\sum_{v \in \sigma} |\sigma|^{-1} e_{K,v}$는 운반 단체가 $\sigma$인 $X_K$의 점이고, 모든 $v \in \sigma$에서 $\operatorname{st}_K(v)$의 원소이다.
4. (열린 별의 점과 $v$를 품는 단체)
   - (i) $\operatorname{st}_K(v)$는 $v \in \sigma$인 $\sigma \in K$의 $\operatorname{conv}_K \sigma$ 전체의 합집합에 포함된다.
   - (ii) $x \in \operatorname{st}_K(v)$이면 $\operatorname{car}_K(x)$는 $v$를 품는 $K$의 단체이고, $x$와 $e_{K,v}$는 둘 다 $\operatorname{conv}_K \operatorname{car}_K(x)$의 점이다. 따라서 $x, y \in \operatorname{st}_K(v)$이면 $e_{K,v}$는 $x$를 품는 기하적 단체 $\operatorname{conv}_K \operatorname{car}_K(x)$와 $y$를 품는 기하적 단체 $\operatorname{conv}_K \operatorname{car}_K(y)$의 공통 꼭짓점이다.
   - (iii) $x \in \operatorname{st}_K(v)$이고 $0 \le t \le 1$이면 $(1 - t)e_{K,v} + tx \in \operatorname{st}_K(v)$이다.
5. (부분 복합체의 열린 별) $L$이 $K$의 부분 복합체이고 $v \in V(L)$이며 $\iota : V(L) \to V(K)$가 포함 함수이면
   $$
   X_\iota(\operatorname{st}_L(v)) = \operatorname{st}_K(v) \cap X_K(L)
   $$
   이다.
:::

:::english
Let $K$ be a simplicial complex and $v \in V(K)$. The *open star* of $v$ in $K$ is the set $\operatorname{st}_K(v)$ of all points $x$ of the realization $X_K$ whose carrier $\operatorname{car}_K(x)$ contains $v$, equivalently whose barycentric coordinate at $v$ is positive. (1) $\operatorname{st}_K(v)$ is open in $X_K$, it contains $e_{K,w}$ exactly when $w = v$, and its complement is $X_K(K[V(K) - \{v\}])$. (2) The open stars of the vertices form an open cover of $X_K$. (3) A point $x \in X_K$ lies in $\operatorname{st}_K(v)$ for all $v \in A$ if and only if $A \subseteq \operatorname{car}_K(x)$. For a nonempty $A \subseteq V(K)$, the intersection of the open stars of the vertices in $A$ is $\{x \in X_K : A \subseteq \operatorname{car}_K(x)\}$, and it is nonempty if and only if $A \in K$. For $\sigma \in K$ the point with all barycentric coordinates on $\sigma$ equal to $1/|\sigma|$ has carrier $\sigma$ and lies in every $\operatorname{st}_K(v)$ with $v \in \sigma$. (4) The open star is contained in the union of the $\operatorname{conv}_K \sigma$ with $v \in \sigma \in K$; if $x, y \in \operatorname{st}_K(v)$, then $e_{K,v}$ is a common vertex of $\operatorname{conv}_K \operatorname{car}_K(x)$ and $\operatorname{conv}_K \operatorname{car}_K(y)$; and the segment from $e_{K,v}$ to a point of the open star lies in the open star. (5) If $L$ is a subcomplex of $K$, $v \in V(L)$ and $\iota$ is the inclusion, then $X_\iota(\operatorname{st}_L(v)) = \operatorname{st}_K(v) \cap X_K(L)$.
:::

## 직관

실현의 점 $x$는 정확히 하나의 가장 작은 단체, 곧 운반 단체 안에 있습니다. 열린 별은 "운반 단체가 $v$를 품는가"만 묻습니다. $v$에 붙은 단체들을 모두 모은 뒤, $v$를 품지 않는 쪽의 가장자리를 걷어 낸 모양입니다. 변 하나로 된 복합체라면 한 끝점의 열린 별은 반대쪽 끝점만 뺀 나머지입니다.

열린 별이 쓸모 있는 까닭은 (3)입니다. 꼭짓점 몇 개가 단체를 이루는지는 조합적인 물음인데, 그것이 "열린집합 몇 개가 한 점을 함께 품는가"라는 위상의 물음과 같아집니다. 그래서 꼭짓점을 꼭짓점으로 보내는 함수가 단체를 단체로 보내는지를 열린 별이 만나는지로 확인할 수 있습니다.

이름의 "별"은 (4)의 (iii)에서 왔다고 보면 됩니다. 열린 별의 점에서 $e_{K,v}$로 곧장 가는 선분은 열린 별을 벗어나지 않습니다. 하지만 열린 별의 아무 두 점을 이은 선분은 벗어날 수 있습니다.

## 증명

:::idea
모두 $\operatorname{st}_K(v) = \{x : v \in \operatorname{car}_K(x)\}$에서 읽는다. 열린집합이라는 것은 무게중심 좌표 함수의 연속에서 나온다. (3)의 (ii)에서 "$A \in K$이면"은 $A$의 꼭짓점마다 무게중심 좌표가 같은 점의 운반 단체가 $A$라는 것이고, 거꾸로는 운반 단체가 $K$의 단체라는 것이다.
:::

:::hint
(3)에서 $x$가 교집합의 점이면 $A$는 어떤 단체의 부분집합인가?
:::

:::proof
$v \in V(K)$이면 [[abstract-simplicial-complex|단체 복합체]]의 (1)에 의해 $K \ne \emptyset$이다. [[geometric-realization|기하적 실현]]의 (2)의 (i)에 의해 $x \in X_K$의 좌표는 모두 $0$ 이상이므로, $v \in \operatorname{car}_K(x)$, 곧 $x_{v - m_K + 1} \ne 0$인 것은 정확히 $x_{v - m_K + 1} > 0$일 때이다. 이것이 정의의 두 조건이 같다는 것이다.

**(1)** (i) [[realization-is-compact-hausdorff|실현은 콤팩트 하우스도르프 공간이다]]의 (3)의 (ii)를 $r = 0$에 쓰면 된다. (ii) 기하적 실현의 (2)의 (iv)에 의해 $\operatorname{car}_K(e_{K,w}) = \{w\}$이므로 $v \in \operatorname{car}_K(e_{K,w})$인 것은 정확히 $v = w$일 때이다. $\operatorname{st}_K(v) = \operatorname{st}_K(w)$이면 $e_{K,w} \in \operatorname{st}_K(w) = \operatorname{st}_K(v)$이므로 $v = w$이다. (iii) $x \in X_K$이면 기하적 실현의 (2)의 (i)에 의해 $\operatorname{car}_K(x) \in K$이므로 $\operatorname{car}_K(x) \subseteq V(K)$이다. 따라서 $v \notin \operatorname{car}_K(x)$인 것은 $\operatorname{car}_K(x) \subseteq V(K) - \{v\}$, 곧 $\operatorname{car}_K(x) \in K[V(K) - \{v\}]$인 것과 같고, 기하적 실현의 (4)의 (i)에 의해 이것은 $x \in X_K(K[V(K) - \{v\}])$인 것과 같다. $K[V(K) - \{v\}]$는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (4)의 (i)에 의해 부분 복합체이고, $v$를 품지 않는 $K$의 단체 전체이므로 둘째 문장은 $X_K(\cdot)$의 정의이다.

**(2)** $K = \emptyset$이면 $V(K) = \emptyset$이므로 집합족은 비어 있고 그 합집합은 $\emptyset = X_\emptyset$이다. $K \ne \emptyset$이라 하자. (1)의 (i)에 의해 집합족의 원소는 모두 열린집합이다. $x \in X_K$이면 $\operatorname{car}_K(x) \in K$는 공집합이 아니므로 원소 $v$를 갖고, $v \in V(K)$이며 $x \in \operatorname{st}_K(v)$이다. 따라서 합집합은 $X_K$이다.

**(3)** (i) 열린 별의 정의에 의해 모든 $v \in A$에서 $x \in \operatorname{st}_K(v)$라는 것은 모든 $v \in A$에서 $v \in \operatorname{car}_K(x)$라는 것이고, 이것이 $A \subseteq \operatorname{car}_K(x)$이다.

(iii) $\sigma$에서 값이 $|\sigma|^{-1}$인 함수는 값이 $0$ 이상이고 합이 $1$이므로 $x = \sum_{v \in \sigma} |\sigma|^{-1} e_{K,v}$는 $\operatorname{conv}_K \sigma \subseteq X_K$의 점이다. $x$의 좌표는 $v \in \sigma$의 자리에서 $|\sigma|^{-1} > 0$이고 나머지 자리에서 $0$이므로 $\operatorname{car}_K(x) = \sigma$이다. (i)을 $A = \sigma$에 쓰면 둘째 주장이 나온다.

(ii) 등식은 (i)이다. $A \subseteq \operatorname{car}_K(x)$인 $x \in X_K$가 있으면 $A$는 $K$의 단체 $\operatorname{car}_K(x)$의 공집합이 아닌 부분집합이므로 단체 복합체의 정의에 의해 $A \in K$이다. 거꾸로 $A \in K$이면 (iii)을 $\sigma = A$에 써서 얻는 점이 교집합의 원소이다.

**(4)** (ii) $x \in \operatorname{st}_K(v)$이고 $\sigma = \operatorname{car}_K(x)$라 하자. $\sigma \in K$이고 $v \in \sigma$이다. 기하적 실현의 (2)의 (ii)에 의해 $x \in \operatorname{conv}_K \sigma$이고, 같은 항목의 (1)의 (ii)에 의해 $e_{K,v}$는 $\operatorname{conv}_K \sigma$의 꼭짓점이다. 둘째 문장은 이것을 $x$와 $y$에 쓴 것이다. (i)은 (ii)의 첫 문장에서 나온다.

(iii) $\sigma = \operatorname{car}_K(x)$라 하자. $x$와 $e_{K,v}$는 $\operatorname{conv}_K \sigma$의 점이고 $\operatorname{conv}_K \sigma$는 [[geometric-simplex|기하적 단체]]의 (1)의 (i)에 의해 [[convex-set|볼록]]이므로 $z = (1 - t)e_{K,v} + tx \in \operatorname{conv}_K \sigma \subseteq X_K$이다. $e_{K,v}$의 $v$의 자리 좌표는 $1$이므로 $z_{v - m_K + 1} = (1 - t) + t\,x_{v - m_K + 1}$이다. $0 \le t \le 1$이고 $x_{v - m_K + 1} > 0$이므로, $t = 0$이면 이 수는 $1$이고, $t > 0$이면 이 수는 양수 $t\,x_{v - m_K + 1}$보다 작지 않다. 어느 쪽이든 양수이다. 따라서 $z \in \operatorname{st}_K(v)$이다.

**(5)** $v \in V(L)$이므로 $L \ne \emptyset$이다. $y \in X_L$이면 [[realization-of-a-simplicial-map|단체 사상의 실현]]의 (6)의 (i)에 의해 $X_\iota(y)$의 $v$의 자리 좌표 $X_\iota(y)_{v - m_K + 1}$은 $y_{v - m_L + 1}$이다. 따라서 $y \in \operatorname{st}_L(v)$인 것은 정확히 $X_\iota(y) \in \operatorname{st}_K(v)$일 때이다. 같은 항목의 (6)의 (ii)에 의해 $X_\iota(X_L) = X_K(L)$이다. $z \in X_\iota(\operatorname{st}_L(v))$이면 $z \in X_K(L)$이고 $z \in \operatorname{st}_K(v)$이다. 거꾸로 $z \in \operatorname{st}_K(v) \cap X_K(L)$이면 $z = X_\iota(y)$인 $y \in X_L$이 있고, $X_\iota(y) \in \operatorname{st}_K(v)$이므로 $y \in \operatorname{st}_L(v)$이다.
:::

## 예시와 반례

:::example[삼각형의 둘레의 열린 별]
$K$를 $\{0, 1, 2\}$ 위의 단체의 둘레, 곧 꼭짓점 셋과 변 셋으로 된 복합체라 합시다. $m_K = 0$, $n_K = 3$이고 꼭짓점 $v$의 자리는 $v + 1$입니다. (1)의 (iii)에 의해 $\operatorname{st}_K(0)$은 $X_K$에서 맞은편 변 $\operatorname{conv}_K\{1, 2\}$를 뺀 것, 곧 두 변 $\operatorname{conv}_K\{0, 1\}$과 $\operatorname{conv}_K\{0, 2\}$에서 $e_{K,1}$과 $e_{K,2}$를 뺀 것입니다. $\operatorname{st}_K(0) \cap \operatorname{st}_K(1)$은 $\{0, 1\} \subseteq \operatorname{car}_K(x)$인 점 전체이고, $\{0, 1, 2\}$는 $K$의 단체가 아니므로 이것은 $\operatorname{car}_K(x) = \{0, 1\}$인 점, 곧 변 $\operatorname{conv}_K\{0, 1\}$에서 두 끝점을 뺀 것입니다. 세 열린 별의 교집합은 (3)에 의해 공집합입니다. 세 별은 둘씩 만나지만 셋이 함께 만나지는 않습니다.
:::

:::example[변에 닿지 않는 꼭짓점의 열린 별]
$K = \{\{-1\}, \{1\}, \{2\}, \{1, 2\}\}$이면 $m_K = -1$, $n_K = 4$이고 꼭짓점 $-1$, $1$, $2$의 자리는 $1$, $3$, $4$입니다. $-1$을 품는 단체는 $\{-1\}$뿐이므로 $\operatorname{st}_K(-1) = \{(1, 0, 0, 0)\}$은 한 점이고, (1)에 의해 이 한 점 집합은 $X_K$의 열린집합입니다. $\operatorname{st}_K(1)$은 $0 < s \le 1$인 $s$로 $(0, 0, s, 1 - s)$ 꼴인 점 전체입니다.
:::

:::counterexample[두 변이 한 꼭짓점에서 만날 때 두 점을 이은 선분]
열린 별은 볼록이 아닐 수 있습니다. $K = \{\{0\}, \{1\}, \{2\}, \{0, 1\}, \{0, 2\}\}$에서 $x = (1/2, 1/2, 0)$과 $y = (1/2, 0, 1/2)$은 운반 단체가 $\{0, 1\}$과 $\{0, 2\}$이므로 둘 다 $\operatorname{st}_K(0)$의 점입니다. 두 점의 가운데 $(1/2, 1/4, 1/4)$는 $0$이 아닌 좌표의 자리가 $\{0, 1, 2\}$인데 이것은 $K$의 단체가 아니므로, 기하적 실현의 (2)의 (i)에 의해 $X_K$의 점도 아닙니다. (4)의 (iii)은 선분의 한 끝이 $e_{K,v}$일 때의 말입니다.
:::

## 확인 질문

:::check[꼭짓점이 하나인 복합체에서 열린 별은 무엇인가?]
$K = \{\{v\}\}$이면 $X_K = \{e_{K,v}\}$이고 $\operatorname{st}_K(v) = X_K$입니다. 더 일반적으로 $\operatorname{st}_K(v) = X_K$인 것은 정확히 $V(K) = \{v\}$일 때입니다. 다른 꼭짓점 $w$가 있으면 (1)의 (ii)에 의해 $e_{K,w} \notin \operatorname{st}_K(v)$이고, $V(K) = \{v\}$이면 $K$의 단체는 $\{v\}$뿐이기 때문입니다.
:::

:::check[꽉 찬 단체에서 모든 꼭짓점의 열린 별의 교집합은 무엇인가?]
$V$가 $\mathbb{Z}$의 공집합이 아닌 유한 부분집합이고 $K$가 $V$ 위의 꽉 찬 단체이면 $V \in K$이므로, (3)에 의해 교집합은 공집합이 아니고 $V \subseteq \operatorname{car}_K(x)$인 점, 곧 $\operatorname{car}_K(x) = V$인 점 전체입니다. 이것은 꼭짓점마다의 무게중심 좌표가 모두 양수인 점 전체이고, (3)의 (iii)의 점, 곧 좌표가 모두 $1/|V|$인 점이 그 가운데 하나입니다.
:::

:::check[꼭짓점 셋의 열린 별이 둘씩 만나면 그 셋은 단체를 이루는가?]
그렇지 않을 수 있습니다. 위의 삼각형의 둘레가 예입니다. 세 변이 모두 단체이므로 (3)에 의해 열린 별은 둘씩 만나지만 $\{0, 1, 2\}$는 단체가 아닙니다. 꼭짓점 셋이 단체를 이루는지는 셋의 열린 별이 한 점을 함께 품는지로 판정해야 합니다.
:::
