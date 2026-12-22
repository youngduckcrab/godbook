---
title: 곡면 모양 복합체의 변 경로군
title_en: Edge-Path Groups of Surface-Shaped Complexes
aliases: [변 경로군의 예, 사영평면 모양 복합체의 기본군, 원환면 모양 복합체의 기본군, 클라인 병 모양 복합체의 기본군, examples of edge-path groups, fundamental group of a triangulated projective plane, fundamental group of a triangulated torus, fundamental group of a triangulated Klein bottle]
kind: proposition
field: algebraic-topology
msc: ["57M05", "20F05"]
level: undergrad
summary: 꼭짓점 여섯인 사영평면 모양 복합체, 꼭짓점 일곱인 원환면 모양 복합체, 클라인 병 모양 복합체의 변 경로군을 삼각형의 표에서 계산한다. 첫째는 원소가 둘인 군, 둘째는 정수의 순서쌍의 군, 셋째는 아벨군이 아닌 무한군이고, 셋은 서로 동형이 아니다.
requires: [set, function, group, group-homomorphism, group-isomorphism, number-groups, external-direct-product, order-of-an-element, symmetric-group, cycle-permutation, commutator-subgroup, free-group, universal-property-of-free-groups, group-presentation, presentations-of-abelian-group-examples, abelianization-of-a-presentation, tree, edges-of-a-tree, spanning-tree, abstract-simplicial-complex, graph-of-a-simplicial-complex, geometric-realization, fundamental-group, homotopy-equivalence, homotopy-equivalence-induces-isomorphism, six-vertex-projective-plane-complex, seven-vertex-torus-complex, klein-bottle-complex, homology-distinguishes-realizations, simplicial-homology, edge-path-group, edge-path-group-theorem, first-homology-as-abelianization]
proof: full
sources:
  - ref: robins-algebraic-topology
    loc: "Examples 소절(Homotopy Theory 절), arxiv_version.tex:226–229, 242; The fundamental group of a simplicial complex 소절, arxiv_version.tex:827–833, 845"
    checked: original
    note: "출처는 공간으로서의 사영평면의 기본군이 원소가 둘인 군 ℤ₂ 와 동형이라고 하고 원판의 중심을 지나는 고리로 까닭을 설명하며, 원환면의 기본군은 𝕋 = S¹ × S¹ 에서 ℤ × ℤ 라고 적는다. (1)과 (2)는 같은 이름을 붙인 복합체의 변 경로군에 대한 계산이고, 복합체의 실현이 이 공간들과 위상동형이라는 것은 이 항목이 주장하지 않는다. 827–833 의 그림은 원환면 모양의 단체 복합체에 생성나무를 표시한 것이고, 845 는 그 복합체에서 나무 대신 삼각형 여덟 개로 된 부분 복합체를 쓰면 생성원이 더 줄어든다는 예이다. (2)와 같은 종류의 대상이고 복합체는 다르다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Theorem 4.1.6–4.1.8, p.58; 4.3절, Example 4.3.4, p.79–80"
    checked: original
    note: "출처는 원환면, 클라인 병, 사영평면의 1차 호몰로지 군이 차례로 Z ⊕ Z, Z ⊕ Z₂, Z₂ 라고 진술한다. (2), (3), (1)의 군의 아벨화와 같은 군이다. 출처의 이 정리들은 호몰로지만 다룬다. Example 4.3.4 는 원환면과 클라인 병의 호몰로지를 직사각형의 변을 붙여 계산한다. 예시 '호몰로지와 맞추어 보기'의 두 군이 거기에 나온다."
  - ref: joswig-computing-invariants
    loc: "Fundamental Group 절, invariants-body.tex:556–562, 583–585"
    checked: original
    note: "생성나무를 정하고 나무에 없는 변을 생성원, 삼각형을 관계로 하는 유한 표시로 기본군을 구하는 방법의 근거이다. 583–585 줄은 1차 호몰로지 군이 기본군을 교환자 부분군으로 나눈 몫이고, 기본군이 아벨군이면 둘이 동형이라고 적는다. 예시 '호몰로지와 맞추어 보기'가 이것을 쓴다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
변 경로군 $\operatorname{Edg}(K, \mathsf{T})$와 $x_{uv}$는 [[edge-path-group|변 경로군]]의 것이고, 생성나무는 [[spanning-tree|생성나무]]의 것이다. $P$는 [[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]], $T$는 [[seven-vertex-torus-complex|꼭짓점 일곱인 원환면 모양 복합체]], $N$은 [[klein-bottle-complex|클라인 병 모양 복합체]]의 것이고, 세 복합체의 이름은 그 항목들에서처럼 부르는 이름일 뿐이다. 실현 $X_K$는 [[geometric-realization|기하적 실현]]의 것, $\pi_1(X, x)$는 [[fundamental-group|기본군]]의 것이다. "$\varphi$로 표시를 갖는다"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이고, $a$와 $b$는 서로 다른 두 원소이다.

$P$, $T$, $N$은 연결된 복합체이다. 그 그래프에서 생성나무를 다음과 같이 잡는다. $\mathsf{T}_P$의 변은 $1 \le v \le 5$인 $\{0, v\}$ 전체이고, $\mathsf{T}_T$의 변은 $1 \le v \le 6$인 $\{0, v\}$ 전체이며, $\mathsf{T}_N$의 변은
$$
\begin{aligned}
&\{0,1\}, \{0,2\}, \{0,3\}, \{0,4\}, \\
&\{0,6\}, \{0,8\}, \{1,5\}, \{1,7\}
\end{aligned}
$$
이다.

다음이 성립한다.

1. (사영평면 모양) $\operatorname{Edg}(P, \mathsf{T}_P)$는 $a$에서의 값이 $x_{13}$인 함수로 표시 $\langle a \mid a^2 = 1 \rangle$을 갖는다. 따라서 $\operatorname{Edg}(P, \mathsf{T}_P) \cong \mathbb{Z}_2$이다.
2. (원환면 모양) $\operatorname{Edg}(T, \mathsf{T}_T)$는 $a$에서 $x_{12}$, $b$에서 $x_{24}$를 값으로 하는 함수로 표시 $\langle a, b \mid ab = ba \rangle$를 갖는다. 따라서 $\operatorname{Edg}(T, \mathsf{T}_T) \cong \mathbb{Z} \times \mathbb{Z}$이다.
3. (클라인 병 모양) $\operatorname{Edg}(N, \mathsf{T}_N)$은 $a$에서 $x_{84}$, $b$에서 $x_{21}$을 값으로 하는 함수로 표시 $\langle a, b \mid aba^{-1}b = 1 \rangle$을 갖는다. 이 군은 무한군이고 아벨군이 아니다.
4. (기본군) $X_P$, $X_T$, $X_N$의 모든 점에서 기본군은 차례로 (1), (2), (3)의 군과 동형이다. 이 세 군 가운데 어느 둘도 동형이 아니다. 따라서 $X_P$, $X_T$, $X_N$ 가운데 어느 둘도 [[homotopy-equivalence|호모토피 동치]]가 아니다.
:::

:::english
The edge-path group $\operatorname{Edg}(K, \mathsf{T})$ and $x_{uv}$ are those of the entry on edge-path groups, and spanning trees are as in their entry. $P$ is the six-vertex complex shaped like the projective plane, $T$ the seven-vertex complex shaped like the torus, and $N$ the complex shaped like the Klein bottle, each from its own entry; as in those entries, the names of the three complexes are only names. $X_K$ is the geometric realization and $\pi_1(X, x)$ the fundamental group. "Has the presentation via $\varphi$" is that of a group defined by generators and relations, and $a$ and $b$ are two distinct elements.

$P$, $T$, $N$ are connected complexes. Choose spanning trees of their graphs as follows. The edges of $\mathsf{T}_P$ are all $\{0, v\}$ with $1 \le v \le 5$; the edges of $\mathsf{T}_T$ are all $\{0, v\}$ with $1 \le v \le 6$; the edges of $\mathsf{T}_N$ are
$$
\begin{aligned}
&\{0,1\}, \{0,2\}, \{0,3\}, \{0,4\}, \\
&\{0,6\}, \{0,8\}, \{1,5\}, \{1,7\}.
\end{aligned}
$$

The following hold.

(1) (Projective plane shape) $\operatorname{Edg}(P, \mathsf{T}_P)$ has the presentation $\langle a \mid a^2 = 1 \rangle$ via the function with value $x_{13}$ at $a$. Hence $\operatorname{Edg}(P, \mathsf{T}_P) \cong \mathbb{Z}_2$.

(2) (Torus shape) $\operatorname{Edg}(T, \mathsf{T}_T)$ has the presentation $\langle a, b \mid ab = ba \rangle$ via the function with value $x_{12}$ at $a$ and $x_{24}$ at $b$. Hence $\operatorname{Edg}(T, \mathsf{T}_T) \cong \mathbb{Z} \times \mathbb{Z}$.

(3) (Klein bottle shape) $\operatorname{Edg}(N, \mathsf{T}_N)$ has the presentation $\langle a, b \mid aba^{-1}b = 1 \rangle$ via the function with value $x_{84}$ at $a$ and $x_{21}$ at $b$. This group is infinite and not abelian.

(4) (Fundamental groups) At every point of $X_P$, $X_T$, $X_N$ the fundamental group is isomorphic to the group in (1), (2), (3) respectively. No two of these three groups are isomorphic. Hence no two of $X_P$, $X_T$, $X_N$ are homotopy equivalent.
:::

## 직관

삼각형이 열 개, 열네 개, 열여덟 개인 표에서 군을 읽는 계산입니다. 관계가 많아 보이지만 대부분은 두 변이 같은 값을 갖는다거나 한 변의 값이 $1$이라는 말입니다. 나무의 변을 품은 삼각형부터 차례로 읽으면 생성원이 하나나 둘만 남고, 마지막 삼각형 한두 개가 그 사이의 진짜 관계를 줍니다.

사영평면 모양에서는 닫힌 변 경로 $(0, 1, 3, 0)$을 두 번 도는 것이 $1$이 됩니다. 원환면 모양에서는 두 방향의 고리가 교환됩니다. 클라인 병 모양에서는 한 고리를 따라가면 다른 고리의 방향이 뒤집힙니다. $aba^{-1} = b^{-1}$이 그 말입니다.

[[homology-distinguishes-realizations|호몰로지로 실현 구별하기]]에서 세 실현이 서로 호모토피 동치가 아님을 이미 보았습니다. 여기서는 같은 결론을 기본군으로 얻습니다. [[first-homology-as-abelianization|기본군의 아벨화와 1차 호몰로지]]를 쓰면 두 계산이 맞는지 서로 확인할 수 있습니다.

## 증명

:::idea
나무의 변의 값을 $1$로 놓고 삼각형을 하나씩 읽어 모든 $x_{uv}$를 한두 개의 원소로 나타낸다. 그 표로 거꾸로 가는 준동형을 만들고, 모든 삼각형의 관계가 지켜지는지 확인한다.
:::

:::hint
삼각형 $\{u, v, w\}$의 두 변의 값을 알면 나머지 변의 값은 무엇인가? $0$을 품은 삼각형은 무엇을 말해 주는가?
:::

:::hint
$N$에서 $\{1, 2, 7\}$, $\{1, 2, 5\}$를 먼저 읽고, $\{3, 6, 7\}$을 마지막에 읽어 보라.
:::

:::proof
$K$가 연결된 복합체이고 $\mathsf{T}$가 $G_K$의 생성나무일 때 [[edge-path-group|변 경로군]]의 정의와 (1)에서 다음 두 가지를 쓴다.

- (읽기) $u < v < w$이고 $\{u, v, w\} \in K$이면 $x_{uv}x_{vw} = x_{uw}$이다. $\mathsf{T}$의 변에서는 $x_{uv} = 1$이다. $x_{vu} = x_{uv}^{-1}$이다.
- (만들기) $G$가 군이고 $u < v$인 변 $\{u, v\}$마다 $\varphi(u, v) \in G$가 주어져, $\mathsf{T}$의 변에서는 $e_G$이고 $u < v < w$인 모든 삼각형 $\{u, v, w\}$에서 $\varphi(u, v)\varphi(v, w) = \varphi(u, w)$이면, 모든 $u < v$에서 $f(x_{uv}) = \varphi(u, v)$인 준동형 $f : \operatorname{Edg}(K, \mathsf{T}) \to G$가 있다.

(만들기)는 변 경로군의 (4)에서 나온다. $\varphi$를 $S$로 제한한 함수가 $Q$의 관계를 지키므로 $\langle S \mid Q \rangle$에서 나가는 준동형이 있고([[group-presentation|생성원과 관계로 정한 군]]의 (3)), 이것을 (4)의 동형사상과 합성하면 된다.

세 복합체의 연결은 각 항목의 (3)의 (i)이다. $\mathsf{T}_P$와 $\mathsf{T}_T$의 변이 각각 $P$와 $T$의 변이라는 것은 각 항목의 (1)의 (i)에서, $\mathsf{T}_N$의 변이 $N$의 변이라는 것은 삼각형 $\{0,1,4\}$, $\{0,2,3\}$, $\{0,6,8\}$, $\{1,2,5\}$, $\{1,2,7\}$에서 알 수 있다. $\mathsf{T}_P$, $\mathsf{T}_T$, $\mathsf{T}_N$에서 $0$이 아닌 꼭짓점은 $0$과 곧바로, 또는 $1$을 거쳐 이어지므로 셋은 연결 그래프이고, 변의 개수 $5$, $6$, $8$은 꼭짓점의 개수보다 하나 적으므로 [[edges-of-a-tree|나무의 변의 개수]]의 (2)에 의해 숲이다. 따라서 셋은 나무이다.

아래에서 $ijk$는 삼각형 $\{i, j, k\}$이고, 화살표는 그 삼각형을 읽어 얻는 등식을 가리킨다.

**(1)** $x = x_{13}$이라 하자. $0$을 품은 다섯 삼각형에서
$$
x_{12} = x_{14} = x_{23} = x_{35} = x_{45} = 1
$$
이다. 나머지 다섯을 차례로 읽는다.
$$
\begin{aligned}
135 &\to x_{15} = x_{13}x_{35} = x, \\
125 &\to x_{25} = x_{12}^{-1}x_{15} = x, \\
245 &\to x_{24} = x_{25}x_{45}^{-1} = x, \\
234 &\to x_{34} = x_{23}^{-1}x_{24} = x, \\
134 &\to x_{13}x_{34} = x_{14}, \text{ 곧 } x^2 = 1
\end{aligned}
$$
$G = \langle a \mid a^2 = 1 \rangle$이라 하자. $x^2 = 1$이므로 $a$의 류를 $x$로 보내는 준동형 $g : G \to \operatorname{Edg}(P, \mathsf{T}_P)$가 있다. 거꾸로 위의 표에서 $x$를 $a$의 류로 바꾼 값을 $\varphi$로 하면 열 삼각형의 등식이 모두 성립하므로, (만들기)에 의해 $f(x_{13})$이 $a$의 류인 준동형 $f$가 있다. 표에 의해 $x_{13}$이 $\operatorname{Edg}(P, \mathsf{T}_P)$를 생성하므로 $g \circ f$와 $f \circ g$는 생성원을 움직이지 않고 항등함수이다. 따라서 $g$는 동형사상이다. [[presentations-of-abelian-group-examples|순환군과 ℤ × ℤ 의 표시]]의 (1)에 의해 $G \cong \mathbb{Z}_2$이다.

**(2)** $x = x_{12}$, $y = x_{24}$, $z = x_{14}$라 하자. $0$을 품은 여섯 삼각형에서
$$
\begin{aligned}
x_{13} &= x_{15} = x_{23} = x_{26} \\
&= x_{45} = x_{46} = 1
\end{aligned}
$$
이다. 나머지 여덟을 차례로 읽는다.
$$
\begin{aligned}
126 &\to x_{16} = x_{12}x_{26} = x, \\
156 &\to x_{56} = x_{15}^{-1}x_{16} = x, \\
245 &\to x_{25} = x_{24}x_{45} = y, \\
235 &\to x_{35} = x_{23}^{-1}x_{25} = y, \\
134 &\to x_{34} = x_{13}^{-1}x_{14} = z, \\
346 &\to x_{36} = x_{34}x_{46} = z, \\
124 &\to x_{12}x_{24} = x_{14}, \text{ 곧 } xy = z, \\
356 &\to x_{35}x_{56} = x_{36}, \text{ 곧 } yx = z
\end{aligned}
$$
따라서 $xy = yx$이고, 모든 $x_{uv}$는 $x$와 $y$로 적힌다. $G = \langle a, b \mid ab = ba \rangle$에서 $x$, $y$, $z$의 자리에 $a$, $b$, $ab$의 류를 넣으면 열네 삼각형의 등식이 모두 성립한다. (1)과 같은 까닭으로 $a$의 류를 $x$로, $b$의 류를 $y$로 보내는 준동형은 동형사상이다. 순환군과 ℤ × ℤ 의 표시의 (3)에 의해 $G \cong \mathbb{Z} \times \mathbb{Z}$이다.

**(3)** $y = x_{21} = x_{12}^{-1}$, $z = x_{48}$이라 하자. $0$을 품은 여섯 삼각형에서
$$
\begin{aligned}
x_{14} &= x_{18} = x_{23} = x_{26} \\
&= x_{34} = x_{68} = 1
\end{aligned}
$$
이다. 나머지 열둘을 차례로 읽는다. $x_{15} = x_{17} = 1$이다.
$$
\begin{aligned}
145 &\to x_{45} = x_{14}^{-1}x_{15} = 1, \\
178 &\to x_{78} = x_{17}^{-1}x_{18} = 1, \\
125 &\to x_{25} = x_{12}^{-1}x_{15} = y, \\
127 &\to x_{27} = x_{12}^{-1}x_{17} = y, \\
235 &\to x_{35} = x_{23}^{-1}x_{25} = y, \\
267 &\to x_{67} = x_{26}^{-1}x_{27} = y, \\
478 &\to x_{47} = x_{48}x_{78}^{-1} = z, \\
347 &\to x_{37} = x_{34}x_{47} = z, \\
458 &\to x_{58} = x_{45}^{-1}x_{48} = z, \\
568 &\to x_{56} = x_{58}x_{68}^{-1} = z, \\
356 &\to x_{36} = x_{35}x_{56} = yz, \\
367 &\to x_{36}x_{67} = x_{37}, \text{ 곧 } yzy = z
\end{aligned}
$$
$x = x_{84} = z^{-1}$로 두면 $yzy = z$는 양변의 왼쪽에 $z^{-1}$을 곱한 $xyx^{-1}y = 1$과 같다. 모든 $x_{uv}$는 $x$와 $y$로 적힌다. $G = \langle a, b \mid aba^{-1}b = 1 \rangle$에서 $y$와 $z$의 자리에 $b$의 류와 $a^{-1}$의 류를 넣으면 열여덟 삼각형의 등식이 모두 성립하므로, (1)과 같은 까닭으로 $a$의 류를 $x$로, $b$의 류를 $y$로 보내는 준동형은 동형사상이다.

[[abelianization-of-a-presentation|표시의 아벨화]]의 (7)에 의해 $G$의 아벨화는 $\mathbb{Z} \times \mathbb{Z}_2$와 동형이고 무한군이므로 $G$도 무한군이다. $S_3$에서 $p = (1\ 2)$, $q = (1\ 2\ 3)$이라 하면 $pqp^{-1} = (2\ 1\ 3) = q^{-1}$이므로 $pqp^{-1}q$는 항등치환이다. 따라서 $a$의 류를 $p$로, $b$의 류를 $q$로 보내는 준동형 $G \to S_3$이 있다. $pq \ne qp$이므로 $G$는 아벨군이 아니다.

**(4)** 첫 문장은 [[edge-path-group-theorem|실현의 기본군과 변 경로군]]의 (4)이다. (1)의 군은 유한군이고 (2)와 (3)의 군은 무한군이며, (2)의 군은 아벨군이고 (3)의 군은 아벨군이 아니므로 어느 둘도 동형이 아니다. 세 실현은 공집합이 아니고, 두 공간이 호모토피 동치이면 [[homotopy-equivalence-induces-isomorphism|호모토피 동치는 기본군의 동형을 준다]]의 (3)에 의해 한 점씩에서의 기본군이 동형이다. 따라서 세 실현 가운데 어느 둘도 호모토피 동치가 아니다.
:::

## 예시와 반례

:::example[생성원을 닫힌 변 경로로 보기]
변 경로군의 (2)의 (iv)에 의해 $x_{uv}$는 나무를 따라 $u$까지 가서 변 하나를 지나 나무로 돌아오는 닫힌 변 경로의 값입니다. $0$을 밑점으로 하면 다음과 같습니다.

| 복합체 | 생성원 | 닫힌 변 경로 |
|---|---|---|
| $P$ | $a$ | $(0, 1, 3, 0)$ |
| $T$ | $a$ | $(0, 1, 2, 0)$ |
| $T$ | $b$ | $(0, 2, 4, 0)$ |
| $N$ | $a$ | $(0, 8, 4, 0)$ |
| $N$ | $b$ | $(0, 2, 1, 0)$ |

$T$에서 $\{0, 1, 2\}$는 삼각형이 아니므로 $(0, 1, 2, 0)$의 값이 $1$일 까닭이 없습니다. $P$에서는 $\{0, 1, 2\}$가 삼각형이고 $(0, 1, 2, 0)$의 값은 $1$입니다.
:::

:::example[클라인 병 모양에서 호몰로지가 잊는 것]
$N$에서 $(0, 2, 1, 0)$을 두 번 도는 닫힌 변 경로 $w$를 봅시다. 값은 $b^2$입니다. $b^2$은 교환자입니다. $aba^{-1} = b^{-1}$에서 $aba^{-1}b^{-1} = b^{-2}$이기 때문입니다. 그래서 [[first-homology-as-abelianization|기본군의 아벨화와 1차 호몰로지]]의 (2)에 의해 $w$의 사슬은 $1$-경계입니다. 그러나 증명의 준동형 $\operatorname{Edg}(N, \mathsf{T}_N) \to S_3$은 $b^2$을 $q^2 \ne i$로 보내므로 $b^2 \ne 1$입니다. 여기서 $i$는 항등치환입니다. 호몰로지에서 $0$이 되는 고리가 기본군에서는 남아 있습니다.
:::

:::example[호몰로지와 맞추어 보기]
(1), (2), (3)의 군의 아벨화는 $\mathbb{Z}_2$, $\mathbb{Z} \times \mathbb{Z}$, $\mathbb{Z} \times \mathbb{Z}_2$와 동형입니다. 앞의 둘은 아벨군이므로 아벨화가 자기 자신과 동형이고, 셋째는 [[abelianization-of-a-presentation|표시의 아벨화]]의 (7)입니다. 세 복합체의 항목에서 계수 $\mathbb{Z}$로 구한 $1$번째 호몰로지 군과 같습니다. 그때는 붕괴와 순환으로, 여기서는 생성원과 관계로 계산했습니다.
:::

:::counterexample[삼각형 하나를 뺀 $P$]
$P$에서 삼각형 $\{1, 3, 4\}$ 하나를 뺀 복합체를 $P^\circ$라 합시다. 꼭짓점과 변은 그대로이므로 $\mathsf{T}_P$는 여전히 생성나무입니다. (1)의 계산에서 마지막 줄만 없어지므로, 나머지 아홉 삼각형의 등식은 $x_{13}$의 값으로 아무 군의 아무 원소를 넣어도 성립합니다. 그래서 변 경로군은 $x_{13}$으로 생성되는 무한순환군입니다. 삼각형 하나가 $\mathbb{Z}$를 $\mathbb{Z}_2$로 바꿉니다.
:::

## 확인 질문

:::check[$T$의 계산에서 $\{3, 5, 6\}$을 빼면 어떤 군이 되는가?]
남은 열세 삼각형의 등식은 $x$와 $y$에 아무 원소를 넣고 $z = xy$로 두면 성립합니다. $xy = yx$를 주는 것은 $\{1, 2, 4\}$와 $\{3, 5, 6\}$이 함께 있을 때뿐입니다. 그래서 변 경로군은 $x$와 $y$를 자유 기저로 갖는 자유군이 됩니다.
:::

:::check[$X_T$와 $X_N$을 원소가 셋인 군으로 가는 준동형의 개수만으로 구별할 수 있는가?]
구별할 수 있습니다. $\mathbb{Z} \times \mathbb{Z}$에서 $\mathbb{Z}_3$으로 가는 준동형은 두 생성원의 값을 마음대로 정할 수 있어 $9$개입니다. (3)의 군에서는 덧셈으로 쓴 관계 $a + b - a + b = 2b = 0$이 $b = 0$을 뜻하므로 $3$개뿐입니다. 동형인 두 군에서는 이 개수가 같아야 합니다.
:::
