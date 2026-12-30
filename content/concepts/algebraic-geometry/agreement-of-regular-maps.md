---
title: 조밀한 집합에서 같은 정칙사상과 아핀 열린집합
title_en: Regular Maps Agreeing on a Dense Subset, and Affine Open Sets
aliases: [정칙사상이 같은 점의 집합, 아핀 열린집합의 기저, 원점을 뺀 평면은 아핀이 아니다, agreement of regular maps, affine open subsets form a basis, punctured plane is not affine]
kind: theorem
field: algebraic-geometry
msc: ["14A10"]
level: undergrad
summary: 두 정칙사상의 값이 같은 점의 집합은 닫혀 있으므로, 조밀한 부분집합에서 같은 두 정칙사상은 전체에서 같다. 아핀인 열린집합은 준사영 다양체의 위상의 기저이고, 유한 개로 전체를 덮는다. 두 아핀 열린집합이 만나는 점의 둘레에는 양쪽 모두의 주열린집합인 것이 있다. 차원이 2 이상인 아핀공간에서 원점을 빼면 아핀이 아니다.
requires: [function, integral-domain, algebraically-closed-field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, algebraic-set, ring-of-fractions, subspace-topology, interior-and-closure, dense-subset, basis-of-a-given-topology, zariski-topology, irreducible-topological-space, irreducible-algebraic-sets, coordinate-ring-of-an-algebraic-set, regular-functions-on-open-subsets, projective-space-over-a-field, projective-algebraic-set, regular-functions-on-quasi-projective-varieties, regular-map]
proof: full
sources:
  - ref: chen-napkin
    loc: "Morphisms of varieties 장: 장 끝의 두 문제 (tex/alg-geom/quasi-proj.tex:438–445, 463–497), 원점을 뺀 직선의 예 (tex/alg-geom/quasi-proj.tex:357–369)"
    checked: original
    note: "438–445 의 문제는 사영 다양체가 아핀 다양체와 동형인 열린 근방을 갖는다는 것을 표준 좌표조각으로 보이라고 한다. (2)는 이것을 준사영 다양체에서 위상의 기저와 유한 덮개로 적은 것이다. 463–497 의 문제와 풀이는 복소평면에서 원점을 뺀 것이 어느 아핀 다양체와도 동형이 아님을 보이라고 한다. (4)는 이것을 대수적으로 닫힌 체와 n ≥ 2 인 모든 n 으로 옮긴 것이다. '원점을 뺀 직선'의 아핀이라는 사실은 357–369 의 예에 있다."
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.2절, Remark 1.14 의 끝 문장 (p.5)"
    checked: original
    note: "출처는 유리사상의 합성이 잘 정해지는 까닭으로 두 morphism 이 같은 점의 집합이 닫혀 있다는 것을 증명 없이 든다. 이것이 (1)의 첫 문장이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $X$, $Y$가 준사영 다양체라 하자. 준사영 다양체와 $\mathcal{O}(X)$는 [[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]]의 것, 정칙사상과 아핀은 [[regular-map|정칙사상]]의 것이다. $h \in \mathcal{O}(X)$에 대하여
$$
D_X(h) = \{p \in X : h(p) \ne 0\}
$$
으로 쓰고 $X$의 **주열린집합**이라 한다. $X$가 대수적 집합이면 [[coordinate-ring-of-an-algebraic-set|좌표환]]의 $D_X(h)$와 같다.

1. (같은 값을 갖는 점) $\varphi, \psi : X \to Y$가 정칙사상이면 $\{p \in X : \varphi(p) = \psi(p)\}$는 $X$의 닫힌집합이다. 따라서 $X$의 [[dense-subset|조밀한]] 부분집합의 모든 점에서 $\varphi$와 $\psi$의 값이 같으면 $\varphi = \psi$이다.
2. (아핀 열린집합)
   - (i) $X$의 아핀인 열린집합 전체는 $X$의 [[basis-of-a-given-topology|위상의 기저]]이다. $X$는 유한 개의 아핀인 열린집합의 합집합이다.
   - (ii) $U$가 $X$의 공집합이 아닌 아핀 열린집합이고 $G \subseteq U$가 열린집합이며 $p \in G$이면, $p \in D_U(h) \subseteq G$인 $h \in \mathcal{O}(U)$가 있다.
   - (iii) $U$와 $U'$이 $X$의 아핀 열린집합이고 $p \in U \cap U'$이면, $h \in \mathcal{O}(U)$와 $h' \in \mathcal{O}(U')$이 있어 $p \in D_U(h) = D_{U'}(h') \subseteq U \cap U'$이다.
3. (기약인 경우) $X$가 [[irreducible-topological-space|기약]]이라 하자. $\mathcal{O}(X)$는 [[integral-domain|정역]]이다. $U$가 $X$의 공집합이 아닌 열린집합이면 $\varphi$에 $\varphi|_U$를 대응시키는 함수 $\mathcal{O}(X) \to \mathcal{O}(U)$는 단사이다.
4. (원점을 뺀 공간) $n \ge 2$이면 준사영 다양체 $k^n - \{0\}$은 아핀이 아니다. 여기서 $0$은 $k^n$의 원점이다. $\mathcal{O}(k^n - \{0\})$은 다항식환 $k[X_1, \dots, X_n]$의 원소를 $k^n - \{0\}$으로 제한한 함수 전체이다.
:::

:::english
Let $k$ be an algebraically closed field and $X$, $Y$ quasi-projective varieties. Quasi-projective varieties and $\mathcal{O}(X)$ are those of regular functions on quasi-projective varieties; regular maps and affine varieties are those of regular maps. For $h \in \mathcal{O}(X)$ we write
$$
D_X(h) = \{p \in X : h(p) \ne 0\}
$$
and call it a **principal open set** of $X$. If $X$ is an algebraic set, this is the $D_X(h)$ of the coordinate ring.

1. (Points of agreement) If $\varphi, \psi : X \to Y$ are regular maps, then $\{p \in X : \varphi(p) = \psi(p)\}$ is a closed subset of $X$. Hence if $\varphi$ and $\psi$ agree at every point of a dense subset of $X$, then $\varphi = \psi$.
2. (Affine open sets)
   - (i) The affine open subsets of $X$ form a basis of the topology of $X$. $X$ is a union of finitely many affine open subsets.
   - (ii) If $U$ is a nonempty affine open subset of $X$, $G \subseteq U$ is open and $p \in G$, then there is $h \in \mathcal{O}(U)$ with $p \in D_U(h) \subseteq G$.
   - (iii) If $U$ and $U'$ are affine open subsets of $X$ and $p \in U \cap U'$, then there are $h \in \mathcal{O}(U)$ and $h' \in \mathcal{O}(U')$ with $p \in D_U(h) = D_{U'}(h') \subseteq U \cap U'$.
3. (The irreducible case) Let $X$ be irreducible. Then $\mathcal{O}(X)$ is an integral domain. If $U$ is a nonempty open subset of $X$, then the map $\mathcal{O}(X) \to \mathcal{O}(U)$ sending $\varphi$ to $\varphi|_U$ is injective.
4. (Space without the origin) If $n \ge 2$, then the quasi-projective variety $k^n - \{0\}$ is not affine. Here $0$ is the origin of $k^n$. $\mathcal{O}(k^n - \{0\})$ consists of the restrictions to $k^n - \{0\}$ of the elements of the polynomial ring $k[X_1, \dots, X_n]$.
:::

## 직관

연속함수라면 조밀한 집합에서의 값이 나머지를 정할 때가 많습니다. 다만 그 까닭은 도착하는 공간이 하우스도르프 공간이기 때문이었습니다. 자리스키 위상은 하우스도르프가 아닐 때가 많으므로 같은 까닭을 댈 수 없습니다. 여기서는 식을 씁니다. 사영공간의 두 점 $[a]$와 $[b]$가 같다는 것은 $a_ib_j - a_jb_i$가 모두 $0$이라는 방정식이고, 정칙사상은 점마다 그 둘레에서 동차다항식의 열로 적히므로 이 조건은 닫힌집합을 정합니다.

기약인 공간에서는 공집합이 아닌 열린집합이 모두 조밀합니다. 그래서 기약인 다양체의 정칙사상은 아무리 작은 열린집합에서 알아도 전체에서 정해집니다. 한 귀퉁이에서 확인한 등식이 전체의 등식이 된다는 뜻이고, 이 강의에서 거듭 쓰는 논법입니다.

(2)는 준사영 다양체가 아핀 다양체를 이어 붙인 것임을 말합니다. 좌표조각마다 대수적 집합의 열린집합이 보이고, 그것을 다시 주열린집합으로 쪼개면 모두 아핀입니다. 그래서 점의 둘레에 관한 물음은 대수적 집합의 물음으로 바꿀 수 있습니다.

그렇다고 열린집합이 모두 아핀은 아닙니다. 평면에서 원점 하나를 빼도 정칙함수는 늘지 않습니다. 아핀 다양체는 정칙함수의 환으로 정해지므로, 만약 이것이 아핀이라면 원점을 빼지 않은 평면과 구별되지 않아야 합니다. (4)는 이 모순을 적은 것입니다.

## 증명

:::idea
(1)은 두 사상을 둘레마다 동차다항식의 열로 적고 비가 같다는 조건을 다항식의 방정식으로 바꾼다. (2)는 좌표조각과 대수적 집합의 주열린집합을 쓴다. (4)는 포함사상 $k^n - \{0\} \to k^n$이 정칙함수의 환에서 전단사를 준다는 것을 쓴다.
:::

:::hint
(1) $p$의 둘레에서 $\varphi = [F_1 : \cdots : F_{m+1}]$, $\psi = [G_1 : \cdots : G_{m+1}]$이라고 합시다. 두 점이 같을 조건을 $F_i$와 $G_j$로 어떻게 적을 수 있나요?
:::

:::hint
(4) $k^n - \{0\}$이 아핀이라고 합시다. 포함사상 $k^n - \{0\} \to k^n$에 의한 당김은 어떤 함수인가요? 두 아핀 다양체 사이에서 당김이 전단사이면 무엇을 알 수 있나요?
:::

:::proof
**1의 증명.** $Y \subseteq \mathbb{P}^m(k)$라 하자($Y \subseteq k^m$이면 $u_{m+1}(Y)$로 본다). $E = \{q \in X : \varphi(q) = \psi(q)\}$라 하자. $p \in X$이면 [[regular-map|정칙사상]]의 (3)에 의해 $p$를 품는 $X$의 열린집합 $U$와, 차수가 같은 동차다항식의 열 $F_1, \dots, F_{m+1}$과 $G_1, \dots, G_{m+1}$이 있어 $[v] \in U$에서 $\varphi([v]) = [F_1(v) : \cdots : F_{m+1}(v)]$, $\psi([v]) = [G_1(v) : \cdots : G_{m+1}(v)]$이다. 두 점이 같은 것은 정확히 모든 $i, j$에서 $F_i(v)G_j(v) = F_j(v)G_i(v)$일 때이다([[projective-space-over-a-field|체 위의 사영공간]]의 (1)의 (ii)). $F_iG_j - F_jG_i$는 동차다항식이므로 $E \cap U$는 $U$에서 닫혀 있다. 이런 $U$들이 $X$를 덮으므로 $E$는 $X$에서 닫혀 있다([[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 (5)). $E$가 조밀한 부분집합을 품으면 닫힌집합 $E$는 그 폐포인 $X$이다.

**2의 증명.** (ii) 동형사상으로 옮겨 $U$가 공집합이 아닌 대수적 집합 $V$라 해도 된다. $\mathcal{O}(V) = k[V]$이고([[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]]의 (5)) $D_V(h)$ 전체는 $V$의 위상의 기저이다(좌표환의 (3)의 (iii)).

(i) $X \subseteq \mathbb{P}^n(k)$라 하자. $1 \le i \le n + 1$이면 $X \cap U_i$는 $k^n$의 준사영 다양체 $A = u_i^{-1}(X \cap U_i)$와 동형이고(정칙사상의 (4)의 (i), (1)의 (ii)), $A$는 어떤 대수적 집합 $V$의 열린집합이다. $A \ne \emptyset$이면 $A$는 유한 개의 $D_V(h)$의 합집합이고(좌표환의 (3)의 (iii)), $h \ne 0$인 $D_V(h)$는 아핀이다(정칙사상의 (5)의 (i)). $X$는 $X \cap U_1, \dots, X \cap U_{n+1}$의 합집합이므로 유한 개의 아핀 열린집합의 합집합이다. $G$가 $X$의 열린집합이고 $p \in G$이면, $p$를 품는 아핀 열린집합 $U$를 잡고 (ii)를 $G \cap U$에 써서 $p \in D_U(h) \subseteq G$를 얻는다. $D_U(h)$는 $X$에서 열려 있고 아핀이다(정칙사상의 (5)의 (ii)).

(iii) (ii)에 의해 $p \in D_U(c) \subseteq U \cap U'$인 $c \in \mathcal{O}(U)$가 있고, 다시 $p \in D_{U'}(h') \subseteq D_U(c)$인 $h' \in \mathcal{O}(U')$이 있다. $h'$을 $D_U(c)$로 제한한 것은 정칙함수이므로, 준사영 다양체의 정칙함수의 (5)를 $U$와 동형인 대수적 집합에 쓰면 $D_U(c)$에서 $h' = a c^{-m}$인 $a \in \mathcal{O}(U)$와 $m \ge 0$이 있다. $q \in U$에서 $(ac)(q) \ne 0$인 것은 $q \in D_U(c)$이고 $h'(q) \ne 0$이라는 말이므로 $D_U(ac) = D_{U'}(h')$이다. $h = ac$로 둔다.

**3의 증명.** $\varphi\psi = 0$이면 $X$는 두 닫힌집합 $\{\varphi = 0\}$과 $\{\psi = 0\}$의 합집합이다(준사영 다양체의 정칙함수의 (4)의 (ii)). $X$가 기약이므로 하나는 $X$이고, $\varphi = 0$이거나 $\psi = 0$이다. $X \ne \emptyset$이므로 $1 \ne 0$이다. $U$는 $X$에서 조밀하므로([[irreducible-topological-space|기약인 위상공간]]의 (4)), $\varphi|_U = \psi|_U$이면 정칙사상 $\varphi, \psi : X \to k^1$에 (1)을 써서 $\varphi = \psi$이다.

**4의 증명.** $X = k^n - \{0\}$은 $k^n$의 열린집합이므로 준사영 다양체이다. $k^n$은 기약이고([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (7)) $k[k^n]$은 다항식환이다. [[regular-functions-on-open-subsets|열린집합에서 정칙인 유리함수]]의 (4)와 준사영 다양체의 정칙함수의 (6)에 의해 $\mathcal{O}(X)$의 원소는 정확히 다항식의 제한이다. 곧 포함사상 $j : X \to k^n$의 당김 $j^* : \mathcal{O}(k^n) \to \mathcal{O}(X)$는 전사이고, (3)에 의해 단사이다. $X$가 아핀이라면 정칙사상의 (5)의 (iii)에 의해 $j$는 동형사상이고 전사이다. 그런데 $0$은 $j$의 상에 속하지 않는다. 모순이다.
:::

## 예시와 반례

:::example[사영직선의 두 아핀 열린집합]
$\mathbb{P}^1(k)$는 아핀 열린집합 $U_1$과 $U_2$의 합집합입니다. $U_1 \cap U_2$는 $U_2$에서 보면 $t = \frac{x}{y}$에 대한 $D_{U_2}(t)$이고, $U_1$에서 보면 $t' = \frac{y}{x}$에 대한 $D_{U_1}(t')$입니다. (2)의 (iii)에서 $h$와 $h'$으로 이 두 함수를 쓸 수 있습니다.
:::

:::example[한 열린집합에서 정해지는 값]
$\psi : \mathbb{P}^1(k) \to \mathbb{P}^2(k)$가 정칙사상이고 $s \ne 0$인 모든 $[s : t]$에서 $\psi([s : t]) = [s^2 : st : t^2]$이라 합시다. $[s : t]$를 $[s^2 : st : t^2]$으로 보내는 함수는 $\mathbb{P}^1(k)$ 전체에서 정칙사상이고, $\psi$와 조밀한 열린집합 $U_1$에서 같습니다. (1)에 의해 두 사상은 같으므로 $\psi([0 : 1]) = [0 : 0 : 1]$입니다. 빠진 한 점에서의 값을 따로 고를 수 없습니다.
:::

:::counterexample[조밀하지 않은 집합에서 같은 두 사상]
$X = \mathbf{Z}(X_1X_2) \subseteq k^2$는 두 좌표축의 합집합입니다. 정칙함수 $x_1$과 $0$은 $\{0\} \times k$의 모든 점에서 같지만 $(1, 0)$에서 다릅니다. $\{(0, b) : b \ne 0\}$은 $X$의 공집합이 아닌 열린집합이지만 조밀하지 않습니다. (3)의 둘째 문장에서 $X$가 기약이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[원점을 뺀 직선]
(4)에서 $n = 1$은 뺐습니다. $k^1 - \{0\}$은 주열린집합 $D(T)$이므로 아핀입니다. $\mathcal{O}(k^1 - \{0\})$에는 다항식이 아닌 $T^{-1}$이 있습니다. (4)의 증명이 기댄 사실은 공통 기약 인수가 없는 두 좌표 $X_1$, $X_2$가 원점에서 함께 $0$이 된다는 것이고, $n = 1$에는 그런 두 다항식이 없습니다.
:::

## 확인 질문

:::check[k² 에서 두 점 (0, 0)과 (1, 0)을 빼면 아핀인가?]
아닙니다. $X_2$와 $X_1(X_1 - 1)$은 공통 기약 인수가 없고 공통 영점이 이 두 점입니다. [[regular-functions-on-open-subsets|열린집합에서 정칙인 유리함수]]의 (4)에 의해 두 점을 뺀 곳의 정칙함수도 모두 다항식의 제한입니다. 그러면 (4)의 증명과 똑같이, 아핀이라면 포함사상이 전사여야 하므로 모순입니다.
:::

:::check[두 정칙사상이 같은 점의 집합이 열린집합이면 반드시 전체인가?]
기약이면 공집합이거나 전체입니다. 공집합이 아니면 조밀하고 닫혀 있기 때문입니다. 기약이 아니면 그렇지 않을 수 있습니다. 두 점으로 된 집합에서는 한 점에서만 같은 두 함수가 있습니다.
:::
