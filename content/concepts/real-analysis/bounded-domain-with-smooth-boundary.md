---
title: 경계가 매끄러운 유계 열린집합
title_en: Bounded Open Sets with Smooth Boundary
aliases: [매끄러운 경계, 경계가 매끄러운 영역, 영역의 정의함수, 바깥쪽 단위법벡터, 고른 안쪽 공, smooth bounded domain, domain with smooth boundary, defining function of a domain, outward unit normal, uniform interior ball condition]
kind: definition
field: real-analysis
msc: ["26B15", "35A99", "58C35"]
level: grad
summary: "경계의 점마다 그 둘레에서 매끄러운 함수의 부호로 안팎이 갈리고 그 함수의 기울기가 0 이 아닌 유계 열린집합을 정의한다. 전체 공간의 매끄러운 함수 하나로 안과 밖과 경계를 함께 나타낼 수 있다는 것, 바깥쪽 단위법벡터가 하나로 정해진다는 것, 경계의 부피가 0 이라는 것, 경계의 모든 점에 같은 반지름의 공이 안팎에서 닿는다는 것, 연결성분이 유한 개라는 것을 증명한다."
requires: [classical-solvability-of-the-poisson-problem, smooth-map-on-a-subset, smooth-bump-functions, vector-fields-and-forms, euclidean-metric-on-rn, standard-inner-product, norm-in-inner-product-space, open-ball, open-set-in-metric-space, interior-and-closure, boundary, boundary-closure-and-cluster-points, compact-space, heine-borel-in-rn, abstract-manifold-with-boundary, integral-of-a-form-on-a-manifold, jordan-measurable-set, jordan-measurable-set-operations, set-of-content-zero, second-order-taylor-theorem-in-rn, hessian-matrix, chain-rule, boundary-continuity-by-barriers, connected-component, polygonal-connectedness-of-open-sets, continuous-image-of-connected, connected-subsets-of-reals, least-upper-bound-property]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Note on the Integration on Manifolds 소절, potential.tex:1105–1148; Tubular Neighbourhood Theorem, potential.tex:638–659; Perron’s Method 절, 장벽 조건의 정의 뒤의 문단, laplace.tex:4065–4074; Strong Maximum Principle 소절, 안쪽에서 닿는 공, elliptic.tex:6727–6730"
    checked: original
    note: "출처는 경계가 C² 인 유계 열린집합을 쓰고, 경계를 접평면 위의 C² 함수의 그래프로 덮는 유한 개의 차트를 고른다. 이 항목은 경계를 C^∞ 로 좁히고 그래프 대신 부호로 안팎을 가르는 함수로 정의한다. laplace.tex:4065–4074 는 경계의 점마다 바깥에서 닿는 작은 공이 있다는 것을 적고 증명은 각주에서 potential.tex:2985 의 보조정리에 맡긴다. elliptic.tex:6727–6730 은 경계가 C² 이면 경계점에서 닿는 공이 영역 안에 있다고 적는다. Tubular Neighbourhood Theorem 은 법선을 따라 일정한 거리까지 나아간 점들이 경계의 둘레를 이룬다는 것이고 증명은 다른 책에 맡긴다. 여기 (4)는 반지름을 점에 따르지 않게 잡고 테일러 정리로 증명한다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절, Lemma 1.15 앞의 문단 (p.16); Notation, Domains (p.221)"
    checked: original
    note: "p.16 은 안쪽 공 조건을 경계의 모든 점에서 같은 반지름의 공으로 정의하고 C² 영역이 이것을 만족한다고 증명 없이 적는다. (4)의 안쪽 절반에 해당한다. p.221 은 영역을 연결인 열린집합으로 정하고, 경계를 국소적으로 그래프로 적을 수 있는가로 매끄러움의 정도를 정한다. 이 항목은 연결을 가정하지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]], [[euclidean-metric-on-rn|유클리드 거리]]를 준다. [[open-ball|열린 공과 닫힌 공]]은 $B(p, r)$, $C(p, r)$로 쓴다. 매끄러운 함수는 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], $\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이고, $\overline{\Omega}$는 [[interior-and-closure|폐포]], $\partial\Omega$는 [[boundary|경계]]이다.

**경계가 매끄러운 유계 열린집합.** $\Omega \subseteq \mathbb{R}^n$이 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이라 하자. 모든 $p \in \partial\Omega$에 대하여 $p$를 품는 열린집합 $W \subseteq \mathbb{R}^n$과 매끄러운 $g : W \to \mathbb{R}$가 있어
$$
\begin{gathered}
\operatorname{grad} g(p) \ne 0, \\
\Omega \cap W = \{x \in W : g(x) > 0\}
\end{gathered}
$$
일 때 $\Omega$의 **경계가 매끄럽다**고 한다. $\Omega$가 연결이라고는 가정하지 않는다.

**정의함수.** 매끄러운 $G : \mathbb{R}^n \to \mathbb{R}$가 $\Omega = \{x : G(x) > 0\}$이고 $\partial\Omega = \{x : G(x) = 0\}$이며 모든 $p \in \partial\Omega$에서 $\operatorname{grad} G(p) \ne 0$을 만족하면 $G$를 $\Omega$의 **정의함수**(defining function)라 한다.

아래의 (1)–(4), (6)에서 $\Omega$는 경계가 매끄러운 유계 열린집합이다. 다음이 성립한다.

1. (정의함수) $\partial\Omega \ne \emptyset$이고 $\Omega$에 정의함수가 있다. 거꾸로 정의함수가 있는, 공집합이 아닌 유계 열린집합의 경계는 매끄럽다.
2. (바깥쪽 단위법벡터) $p \in \partial\Omega$라 하자.
   - (i) 정의에서처럼 잡은 $(W, g)$에서 $g(p) = 0$이고, 단위벡터
     $$
     \nu(p) = -\frac{\operatorname{grad} g(p)}{\lVert \operatorname{grad} g(p) \rVert}
     $$
     는 $(W, g)$를 고르는 방법에 따르지 않는다. $g$가 정의함수여도 같다. $\nu(p)$를 $p$에서 $\Omega$의 **바깥쪽 단위법벡터**(outward unit normal)라 한다.
   - (ii) $v \in \mathbb{R}^n$이라 하자. $\langle v, \nu(p) \rangle < 0$이면 충분히 작은 모든 $t > 0$에서 $p + tv \in \Omega$이고, $\langle v, \nu(p) \rangle > 0$이면 충분히 작은 모든 $t > 0$에서 $p + tv \notin \overline{\Omega}$이다.
   - (iii) $G$가 $\Omega$의 정의함수이면, 어떤 콤팩트 집합 밖에서 $0$이고 $\partial\Omega$를 포함하는 어떤 열린집합에서 $N = -\operatorname{grad} G / \lVert \operatorname{grad} G \rVert$인 매끄러운 $N : \mathbb{R}^n \to \mathbb{R}^n$이 있다. 모든 $p \in \partial\Omega$에서 $N(p) = \nu(p)$이다.
3. (부피와 다양체) $\partial\Omega$는 콤팩트하고 [[set-of-content-zero|부피가 0 인 집합]]이다. $\Omega$와 $\overline{\Omega}$는 [[jordan-measurable-set|조르당 가측]]이고 부피가 같다. $G$가 정의함수이면 $\overline{\Omega} = \{G \ge 0\}$은 [[abstract-manifold-with-boundary|차트로 정의한 경계가 있는 다양체]]의 (6)에 의해 경계가 있는 $n$차원 다양체이고, 그 구조는 $G$에 따르지 않으며 $\operatorname{bdry} \overline{\Omega} = \partial\Omega$이다.
4. (고른 공) 실수 $R_0 > 0$이 있어 모든 $p \in \partial\Omega$에서
   $$
   \begin{gathered}
   B(p - R_0\nu(p), R_0) \subseteq \Omega, \\
   B(p + R_0\nu(p), R_0) \cap \overline{\Omega} = \emptyset
   \end{gathered}
   $$
   이다. 따라서 $\Omega$는 $\partial\Omega$의 모든 점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족한다.
5. (만드는 법과 예)
   - (i) 공 $B(p, R)$의 경계는 매끄럽고 $\nu(x) = (x - p)/R$이다.
   - (ii) $\Omega$, $\Omega'$의 경계가 매끄럽고 $\overline{\Omega'} \subseteq \Omega$이면 $\Omega - \overline{\Omega'}$의 경계도 매끄럽다. 그 경계는 서로소인 $\partial\Omega$와 $\partial\Omega'$의 합집합이고, 바깥쪽 단위법벡터는 $\partial\Omega$에서 $\Omega$의 것, $\partial\Omega'$에서 $\Omega'$의 것의 $-1$배이다.
   - (iii) $\Omega_1$, $\Omega_2$의 경계가 매끄럽고 $\overline{\Omega_1} \cap \overline{\Omega_2} = \emptyset$이면 $\Omega_1 \cup \Omega_2$의 경계도 매끄럽다. 그 경계는 $\partial\Omega_1 \cup \partial\Omega_2$이고 바깥쪽 단위법벡터는 저마다의 것과 같다.
   - (iv) $\Omega$의 경계가 매끄럽고 $T : O \to O'$이 $\mathbb{R}^n$의 열린집합 사이의 매끄러운 미분동형이며 $\overline{\Omega} \subseteq O$이면, $T(\Omega)$의 경계도 매끄럽고 $\partial(T(\Omega)) = T(\partial\Omega)$이다.
   - (v) 다음 열린집합의 경계는 매끄럽지 않다. $a_j < b_j$인 상자 $\{x : a_j < x_j < b_j\}$($n \ge 2$), 반공 $\{x : \lVert x \rVert < 1,\ x_n > 0\}$($n \ge 2$), 한 점을 뺀 공 $B(p, R) - \{p\}$, 평면의 틈이 있는 원판 $B(0, 1) - \{(s, 0) : 0 \le s < 1\}$.
6. (연결성분) $\Omega$의 [[connected-component|연결 성분]]은 유한 개이다. 저마다 경계가 매끄러운 유계 열린집합이고, 서로 다른 둘의 폐포는 만나지 않으며, $\partial\Omega$는 그 경계들의 합집합이다. $p \in \partial\Omega$가 성분 $V$의 경계점이면 $p$에서 $V$의 바깥쪽 단위법벡터는 $\nu(p)$이다.
:::

:::english
Let $n$ be a natural number, and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$, its norm and the Euclidean metric. Open and closed balls are written $B(p, r)$ and $C(p, r)$; $\overline{\Omega}$ is the closure and $\partial\Omega$ the topological boundary.

**Bounded open sets with smooth boundary.** Let $\Omega \subseteq \mathbb{R}^n$ be a nonempty bounded open set. We say that $\Omega$ **has smooth boundary** if for every $p \in \partial\Omega$ there are an open set $W \subseteq \mathbb{R}^n$ containing $p$ and a smooth $g : W \to \mathbb{R}$ with
$$
\begin{gathered}
\operatorname{grad} g(p) \ne 0, \\
\Omega \cap W = \{x \in W : g(x) > 0\}.
\end{gathered}
$$
We do not assume that $\Omega$ is connected.

**Defining functions.** A smooth $G : \mathbb{R}^n \to \mathbb{R}$ with $\Omega = \{x : G(x) > 0\}$, $\partial\Omega = \{x : G(x) = 0\}$ and $\operatorname{grad} G(p) \ne 0$ for every $p \in \partial\Omega$ is called a **defining function** of $\Omega$.

In (1)–(4) and (6), $\Omega$ is a bounded open set with smooth boundary. The following hold.

1. (Defining functions) $\partial\Omega \ne \emptyset$, and $\Omega$ has a defining function. Conversely, a nonempty bounded open set that has a defining function has smooth boundary.
2. (Outward unit normal) Let $p \in \partial\Omega$.
   - (i) For $(W, g)$ as in the definition, $g(p) = 0$, and the unit vector
     $$
     \nu(p) = -\frac{\operatorname{grad} g(p)}{\lVert \operatorname{grad} g(p) \rVert}
     $$
     does not depend on the choice of $(W, g)$. The same holds if $g$ is a defining function. We call $\nu(p)$ the **outward unit normal** of $\Omega$ at $p$.
   - (ii) Let $v \in \mathbb{R}^n$. If $\langle v, \nu(p) \rangle < 0$, then $p + tv \in \Omega$ for all sufficiently small $t > 0$; if $\langle v, \nu(p) \rangle > 0$, then $p + tv \notin \overline{\Omega}$ for all sufficiently small $t > 0$.
   - (iii) If $G$ is a defining function of $\Omega$, there is a smooth $N : \mathbb{R}^n \to \mathbb{R}^n$ that vanishes outside some compact set and equals $-\operatorname{grad} G / \lVert \operatorname{grad} G \rVert$ on some open set containing $\partial\Omega$. For every $p \in \partial\Omega$ we have $N(p) = \nu(p)$.
3. (Volume and manifold structure) $\partial\Omega$ is compact and has content zero. $\Omega$ and $\overline{\Omega}$ are Jordan measurable with the same volume. If $G$ is a defining function, then $\overline{\Omega} = \{G \ge 0\}$ is an $n$-dimensional smooth manifold with boundary; its structure does not depend on $G$, and its manifold boundary is $\partial\Omega$.
4. (Uniform balls) There is a real number $R_0 > 0$ such that for every $p \in \partial\Omega$
   $$
   \begin{gathered}
   B(p - R_0\nu(p), R_0) \subseteq \Omega, \\
   B(p + R_0\nu(p), R_0) \cap \overline{\Omega} = \emptyset.
   \end{gathered}
   $$
   Hence $\Omega$ satisfies the exterior ball condition at every point of $\partial\Omega$.
5. (Constructions and examples)
   - (i) The ball $B(p, R)$ has smooth boundary, with $\nu(x) = (x - p)/R$.
   - (ii) If $\Omega$ and $\Omega'$ have smooth boundary and $\overline{\Omega'} \subseteq \Omega$, then $\Omega - \overline{\Omega'}$ has smooth boundary. Its boundary is the disjoint union of $\partial\Omega$ and $\partial\Omega'$, and its outward unit normal is that of $\Omega$ on $\partial\Omega$ and the negative of that of $\Omega'$ on $\partial\Omega'$.
   - (iii) If $\Omega_1$ and $\Omega_2$ have smooth boundary and $\overline{\Omega_1} \cap \overline{\Omega_2} = \emptyset$, then $\Omega_1 \cup \Omega_2$ has smooth boundary. Its boundary is $\partial\Omega_1 \cup \partial\Omega_2$, and its outward unit normals are those of $\Omega_1$ and $\Omega_2$.
   - (iv) If $\Omega$ has smooth boundary, $T : O \to O'$ is a smooth diffeomorphism between open subsets of $\mathbb{R}^n$, and $\overline{\Omega} \subseteq O$, then $T(\Omega)$ has smooth boundary and $\partial(T(\Omega)) = T(\partial\Omega)$.
   - (v) The following open sets do not have smooth boundary: a box $\{x : a_j < x_j < b_j\}$ with $a_j < b_j$ ($n \ge 2$), the half ball $\{x : \lVert x \rVert < 1,\ x_n > 0\}$ ($n \ge 2$), a ball minus its centre $B(p, R) - \{p\}$, and the slit disc $B(0, 1) - \{(s, 0) : 0 \le s < 1\}$ in the plane.
6. (Components) $\Omega$ has finitely many connected components. Each of them is a bounded open set with smooth boundary, the closures of two different components are disjoint, and $\partial\Omega$ is the union of their boundaries. If $p \in \partial\Omega$ is a boundary point of the component $V$, the outward unit normal of $V$ at $p$ is $\nu(p)$.
:::

## 직관

지형도에서 해수면을 높이 $0$으로 잡으면 섬은 높이가 양수인 곳이고 해안선은 높이가 $0$인 곳입니다. 경계가 매끄럽다는 정의는 이 그림에 조건을 하나 더합니다. 해안선의 어느 점에 서도 땅이 실제로 기울어 있어야 한다는 것, 곧 높이의 기울기가 $0$이 아니어야 한다는 것입니다. 기울기가 $0$이 아니면 발밑은 한 방향으로만 내려가고, 가까이서 본 해안선은 곧은 선처럼 보입니다. 바다 쪽으로 가장 가파르게 내려가는 방향이 바깥쪽 단위법벡터입니다.

정의는 점마다 그 둘레에서만 쓸 높이를 하나씩 줍니다. (1)은 이것을 섬 전체의 높이 하나로 이어 붙일 수 있다고 말합니다. 경계 가까이에서는 국소적인 높이를 무게를 주어 평균하고, 섬 안쪽에는 양수를, 먼바다에는 음수를 채웁니다. 이어 붙여도 해안선의 기울기가 사라지지 않는 까닭은 어느 높이를 쓰든 기울기가 같은 방향을 가리키기 때문입니다. 방향이 같은 벡터를 양수의 무게로 더하면 $0$이 되지 않습니다.

(4)는 경계가 휘는 정도에 한도가 있다는 말입니다. 반지름이 $R_0$인 동전을 해안선의 안쪽과 바깥쪽 어디에 대도 동전이 해안선을 넘어가지 않습니다. 경계가 콤팩트하므로 한도를 모든 점에서 같게 잡을 수 있습니다. 안쪽의 공은 경계에서의 도함수의 부호를 정할 때 쓰고, 바깥쪽의 공은 해가 경계까지 연속이라는 것을 보일 때 씁니다. 약해와 소볼레프 공간 입문의 [[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (2)는 경계의 모든 점에서 바깥 공 조건을 가정하므로 이런 $\Omega$에 그대로 쓸 수 있습니다.

상자의 모서리에는 법선의 후보가 둘 이상이고, 뺀 점 하나로 된 경계에는 바깥이 없습니다. 정의가 이런 영역을 걸러 내므로, 상자나 쐐기의 문제는 모양에 맞춘 다른 방법으로 다룹니다.

## 증명

:::idea
두 높이가 같은 안팎을 나타내면 경계점에서 두 기울기는 서로의 양수배이다. 아니라면 한쪽은 커지고 다른 쪽은 작아지는 방향이 있어 안팎이 어긋난다. 이 관찰로 법벡터가 하나로 정해지고, 단위분할로 이어 붙인 함수의 기울기도 $0$이 되지 않는다.
:::

:::hint
$\lVert a \rVert = \lVert b \rVert = 1$이고 $a \ne b$이면 $v = a - b$는 $a$와의 내적이 양수이고 $b$와의 내적이 음수입니다.
:::

:::hint
(4)에서는 $x \in B(p - R\nu, R)$라는 조건을 $x - p$의 식으로 풀어 쓰고 테일러 정리의 이차항과 견주어 봅니다.
:::

:::proof
**준비.** $p \in \partial\Omega$이고 $(W, g)$가 정의의 것이라 하자. $a = \operatorname{grad} g(p)$로 쓴다.

(가) $g(p) = 0$이다. $\Omega$가 열린집합이므로 $p \notin \Omega$이고([[boundary-closure-and-cluster-points|경계·폐포·집적점의 관계]]의 (6)) 따라서 $g(p) \le 0$이다. $g(p) < 0$이면 연속성에 의해 $p$의 어떤 근방에서 $g < 0$이고, 그 근방은 $\Omega$와 만나지 않으므로 $p \in \partial\Omega$에 어긋난다.

(나) $\langle v, a \rangle > 0$이면 작은 모든 $t > 0$에서 $p + tv \in \Omega$이고, $\langle v, a \rangle < 0$이면 작은 모든 $t > 0$에서 $p + tv \notin \overline{\Omega}$이다. 실제로 $t$에서의 값이 $g(p + tv)$인 함수의 $t = 0$에서의 값은 (가)에 의해 $0$이고 미분계수는 $\langle a, v \rangle$이다. 이것이 양수이면 작은 $t > 0$에서 $g(p + tv) > 0$이다. 음수이면 작은 $t > 0$에서 $g(p + tv) < 0$이고, 그런 점의 어떤 근방에서 $g < 0$이므로 그 근방은 $\Omega$와 만나지 않는다.

(다) $(W', g')$도 $p$에서 정의의 것이고 $b = \operatorname{grad} g'(p)$이면 $a/\lVert a \rVert = b/\lVert b \rVert$이다. 두 단위벡터를 $\hat{a}$, $\hat{b}$라 하고 $\hat{a} \ne \hat{b}$라 하자. $\lVert \hat{a} - \hat{b} \rVert^2 = 2 - 2\langle \hat{a}, \hat{b} \rangle > 0$이므로 $\langle \hat{a}, \hat{b} \rangle < 1$이다. $v = \hat{a} - \hat{b}$로 두면 $\langle v, \hat{a} \rangle = 1 - \langle \hat{a}, \hat{b} \rangle > 0$이고 $\langle v, \hat{b} \rangle = \langle \hat{a}, \hat{b} \rangle - 1 < 0$이다. (나)를 $g$와 $g'$에 쓰면 작은 $t > 0$에서 $p + tv \in \Omega$이면서 $p + tv \notin \overline{\Omega}$가 되어 모순이다.

(라) $O \subseteq \mathbb{R}^n$이 열린집합, $W$가 $p$를 품는 열린집합, $g : W \to \mathbb{R}$가 매끄럽고 $O \cap W = \{g > 0\}$, $g(p) = 0$, $\operatorname{grad} g(p) \ne 0$이면 $p \in \partial O$이다. $p \notin O$이고, $v = \operatorname{grad} g(p)$로 두면 작은 $t > 0$에서 $g(p + tv) > 0$이므로 $p \in \overline{O}$이기 때문이다.

**(2)의 (i), (ii).** (가), (다), (나)이다. 정의함수 $G$에서는 $(\mathbb{R}^n, G)$가 정의의 조건을 만족한다. (나)의 $a$는 $\nu(p)$의 음수배이므로 부등호가 뒤집힌다.

**(1).** $G$가 정의함수이면 모든 $p \in \partial\Omega$에서 $(\mathbb{R}^n, G)$가 정의의 조건을 만족하므로 경계가 매끄럽다.

거꾸로 $\Omega$의 경계가 매끄럽다고 하자. 먼저 $\partial\Omega \ne \emptyset$이다. $a_0 \in \Omega$를 잡으면 $\Omega$가 유계이고 열린집합이므로 $\{s > 0 : 0 \le t \le s\text{인 모든 } t\text{에서 } a_0 + te_1 \in \Omega\}$는 공집합이 아니고 위로 유계이다. 그 [[least-upper-bound-property|상한]]을 $s_0$이라 하면 $a_0 + s_0e_1$은 $\overline{\Omega}$의 점이다. 이 점이 $\Omega$에 들면 $\Omega$가 열려 있어 상한이 더 커지므로, 이 점은 $\partial\Omega$의 점이다.

$\mathcal{W}$를 $W$가 열린집합이고 $g : W \to \mathbb{R}$가 매끄러우며 $W$의 모든 점에서 $\operatorname{grad} g \ne 0$이고 $\Omega \cap W = \{g > 0\}$인 쌍 $(W, g)$ 전체라 하자. 정의의 $W$를 $\operatorname{grad} g \ne 0$인 열린 부분으로 줄이면 $\mathcal{W}$의 원소가 되므로, $\mathcal{W}$에 나오는 $W$들은 $\partial\Omega$를 덮는다. $\partial\Omega$는 닫혀 있고 유계이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이고, 유한 개의 $(W_1, g_1), \dots, (W_q, g_q) \in \mathcal{W}$가 있어 $\partial\Omega \subseteq W_1 \cup \dots \cup W_q$이다. $\partial\Omega \ne \emptyset$이므로 $q \ge 1$이다. $W_0 = \Omega$로 두면 $W_0, \dots, W_q$는 콤팩트 집합 $\overline{\Omega} = \Omega \cup \partial\Omega$를 덮는다. [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)의 매끄러운 단위분할 $\chi_0, \dots, \chi_q$와 콤팩트 집합 $C_i \subseteq W_i$, 열린집합 $O \supseteq \overline{\Omega}$를 잡고 $s = \chi_0 + \dots + \chi_q$로 쓴다. $i \ge 1$이면 $\chi_ig_i$를 $W_i$ 밖에서 $0$으로 늘린다. 이것은 $W_i$에서 매끄럽고 열린집합 $\mathbb{R}^n - C_i$에서 $0$이므로 $\mathbb{R}^n$에서 매끄럽다.
$$
G = \chi_0 + \sum_{i=1}^{q} \chi_ig_i - (1 - s)
$$
로 둔다. $s \le 1$이므로 마지막 항은 $0$ 이하이다.

- $x \in \Omega$이면 $G(x) > 0$이다. $s(x) = 1$이고, $x \in W_i$이면 $g_i(x) > 0$이므로 모든 항이 $0$ 이상이다. $s(x) = 1$이므로 $\chi_i(x) > 0$인 $i$가 있다. $i = 0$이면 첫 항이 양수이고, $i \ge 1$이면 $x \in C_i \subseteq W_i$라서 $\chi_i(x)g_i(x) > 0$이다.
- $x \in \partial\Omega$이면 $G(x) = 0$이다. $x \notin W_0$이므로 $\chi_0(x) = 0$이고 $s(x) = 1$이며, $x \in W_i$이면 (가)에 의해 $g_i(x) = 0$이다.
- $x \notin \overline{\Omega}$이면 $G(x) < 0$이다. $\chi_0(x) = 0$이다. $x \in W_i$이면 $x \notin \Omega$이므로 $g_i(x) \le 0$이고, $g_i(x) = 0$이면 (라)에 의해 $x \in \partial\Omega$가 되므로 $g_i(x) < 0$이다. $s(x) < 1$이면 마지막 항이 음수이고 나머지는 $0$ 이하이다. $s(x) = 1$이면 $\chi_i(x) > 0$인 $i \ge 1$이 있고 $\chi_i(x)g_i(x) < 0$이다.

따라서 $\Omega = \{G > 0\}$이고 $\partial\Omega = \{G = 0\}$이다. 이제 $p \in \partial\Omega$라 하자. $p \notin C_0$이므로 $p$의 근방에서 $\chi_0 = 0$이고, $p \in O$이므로 $p$의 근방에서 $s = 1$이다. $p \notin C_i$인 $i \ge 1$에서는 $p$의 근방에서 $\chi_ig_i = 0$이다. $p \in C_i$인 $i \ge 1$에서는 $g_i(p) = 0$이므로 $\operatorname{grad}(\chi_ig_i)(p) = \chi_i(p)\operatorname{grad} g_i(p)$이고, (2)의 (i)에 의해 이것은 $-\chi_i(p)\lVert \operatorname{grad} g_i(p) \rVert\,\nu(p)$이다. 그러므로
$$
\begin{aligned}
&\operatorname{grad} G(p) \\
&\ = -\Bigl(\sum_{i \ge 1,\ p \in C_i} \chi_i(p)\lVert \operatorname{grad} g_i(p) \rVert\Bigr)\nu(p)
\end{aligned}
$$
이다. $\chi_0(p) = 0$이고 $s(p) = 1$이므로 괄호 안의 합에는 양수인 항이 있고 나머지 항은 $0$ 이상이다. 따라서 $\operatorname{grad} G(p) \ne 0$이고 $G$는 정의함수이다.

**(2)의 (iii).** $U = \{x : \operatorname{grad} G(x) \ne 0\}$은 콤팩트 집합 $\partial\Omega$를 포함하는 열린집합이다. 같은 항목의 (4)에서 $q = 1$인 경우에 의해, $\partial\Omega$를 포함하는 어떤 열린집합에서 $1$이고 콤팩트 집합 $C \subseteq U$ 밖에서 $0$인 매끄러운 $\chi : \mathbb{R}^n \to [0, 1]$이 있다. $U$에서 $N = -\chi\operatorname{grad} G/\lVert \operatorname{grad} G \rVert$, $U$ 밖에서 $N = 0$으로 둔다. $U$에서 $\lVert \operatorname{grad} G \rVert$는 양수인 매끄러운 함수의 제곱근이므로 $N$은 $U$에서 매끄럽고, $\mathbb{R}^n - C$에서 $0$이므로 $\mathbb{R}^n$에서 매끄럽다.

**(3).** $G$가 정의함수이면 $\overline{\Omega} = \Omega \cup \partial\Omega = \{G \ge 0\}$이고 이것은 콤팩트이다. $G = 0$인 점에서 $\operatorname{grad} G \ne 0$이므로 $P = \mathbb{R}^n$으로 [[integral-of-a-form-on-a-manifold|다양체 위의 적분]]의 (3)의 (ii)를 쓰면 $\overline{\Omega}$는 조르당 가측이다. (2)의 (ii)를 $v = \nu(p)$에 쓰면 $\partial\Omega$의 점은 $\overline{\Omega}$의 내부점이 아니고 $\Omega$의 점은 내부점이므로 $\partial(\overline{\Omega}) = \overline{\Omega} - \Omega = \partial\Omega$이다. [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (5)에 의해 $\partial\Omega$의 부피는 $0$이고, 다시 (5)에 의해 유계인 $\Omega$도 조르당 가측이다. 부피가 같다는 것은 [[jordan-measurable-set-operations|조르당 가측 집합의 연산과 부피]]의 (5)이다. 다양체에 관한 말은 $P = \mathbb{R}^n$, $g = G$로 둔 [[abstract-manifold-with-boundary|차트로 정의한 경계가 있는 다양체]]의 (6)이고, 거기서 차트는 집합 $\overline{\Omega}$만으로 정해지므로 구조는 $G$에 따르지 않는다.

**(4).** 정의함수 $G$를 잡는다. $\overline{\Omega} \subseteq C(0, \rho)$인 $\rho > 0$을 잡고, 연속함수 $\sum_{i,j} |\partial_i\partial_jG|$의 콤팩트 집합 $C(0, \rho + 2)$에서의 최댓값에 $1$을 더한 것을 $K$라 하자. $x \in C(0, \rho + 2)$이고 $h \in \mathbb{R}^n$이면 $|h_ih_j| \le \lVert h \rVert^2$이므로 [[hessian-matrix|헤세 행렬]]의 이차형식의 값은 절댓값이 $K\lVert h \rVert^2$ 이하이다. $m$을 $\partial\Omega$에서 $\lVert \operatorname{grad} G \rVert$의 최솟값이라 하면 $m > 0$이다. $R_0 = \min\{1, m/K\}$로 둔다.

$p \in \partial\Omega$이고 $\nu = \nu(p)$라 하자. $x \in B(p - R_0\nu, R_0)$이고 $h = x - p$이면 $\lVert h + R_0\nu \rVert^2 < R_0^2$, 곧
$$
-\langle h, \nu \rangle > \frac{\lVert h \rVert^2}{2R_0}
$$
이다. 특히 $h \ne 0$이다. $\lVert h \rVert < 2R_0 \le 2$이므로 $p$와 $x$를 잇는 선분은 $C(0, \rho + 2)$에 든다. [[second-order-taylor-theorem-in-rn|다변수 이계 테일러 정리]]의 (1)과 $G(p) = 0$, $\operatorname{grad} G(p) = -\lVert \operatorname{grad} G(p) \rVert\,\nu$에서
$$
\begin{aligned}
G(x) &\ge -\lVert \operatorname{grad} G(p) \rVert\langle h, \nu \rangle - \frac{K}{2}\lVert h \rVert^2 \\
&> \frac12\Bigl(\frac{m}{R_0} - K\Bigr)\lVert h \rVert^2 \ge 0
\end{aligned}
$$
이므로 $x \in \Omega$이다. $x \in B(p + R_0\nu, R_0)$이면 같은 계산으로 $\langle h, \nu \rangle > \lVert h \rVert^2/(2R_0)$이고
$$
\begin{aligned}
G(x) &\le -\lVert \operatorname{grad} G(p) \rVert\langle h, \nu \rangle + \frac{K}{2}\lVert h \rVert^2 \\
&< -\frac12\Bigl(\frac{m}{R_0} - K\Bigr)\lVert h \rVert^2 \le 0
\end{aligned}
$$
이므로 $x \notin \overline{\Omega}$이다. 중심이 $p + R_0\nu(p)$이고 반지름이 $R_0$인 공이 $p$에서의 바깥 공 조건을 준다.

**(5)의 (i).** $G(x) = R^2 - \lVert x - p \rVert^2$은 매끄럽고 $\{G > 0\} = B(p, R)$이다. $\lVert x - p \rVert = R$인 점에서 $\operatorname{grad} G(x) = -2(x - p) \ne 0$이므로 (라)에 의해 $\{G = 0\} \subseteq \partial B(p, R)$이다. $G < 0$인 점은 $G < 0$인 근방을 가져 경계점이 아니다. 따라서 $G$는 정의함수이고 (2)의 (i)에서 $\nu(x) = (x - p)/R$이다.

**(ii).** $U = \Omega - \overline{\Omega'}$은 유계인 열린집합이다. $G$, $G'$을 $\Omega$, $\Omega'$의 정의함수라 하자. $p \in \partial\Omega$이면 $p \notin \Omega$이므로 $p \notin \overline{\Omega'}$이고, $\overline{\Omega'}$과 만나지 않는 $p$의 열린 근방 $W$에서 $U \cap W = \{G > 0\} \cap W$이다. $p \in \partial\Omega'$이면 $p \in \Omega$이고, $\Omega$에 드는 $p$의 열린 근방 $W$에서 $U \cap W = W - \overline{\Omega'} = \{-G' > 0\} \cap W$이다. 두 경우 모두 (라)에 의해 $p \in \partial U$이다. 거꾸로 $x \in \partial U$이면 $x \in \overline{\Omega}$이고 $x \notin U$이므로 $x \in \partial\Omega$이거나 $x \in \overline{\Omega'}$이다. $\Omega'$은 $U$와 만나지 않는 열린집합이라 $x \notin \Omega'$이므로 뒤의 경우에는 $x \in \partial\Omega'$이다. 그러므로 $\partial U = \partial\Omega \cup \partial\Omega'$이고 위의 $(W, G)$와 $(W, -G')$이 정의의 조건을 만족한다. $\partial\Omega \ne \emptyset$이 $\partial U$에 들므로 $U \ne \emptyset$이다. $\partial\Omega' \subseteq \Omega$이므로 두 경계는 만나지 않는다. 법벡터는 (2)의 (i)에서 나온다.

**(iii).** $U = \Omega_1 \cup \Omega_2$이면 $\overline{U} = \overline{\Omega_1} \cup \overline{\Omega_2}$이고, 두 폐포가 만나지 않으므로 $\partial U = \overline{U} - U = \partial\Omega_1 \cup \partial\Omega_2$이다. $p \in \partial\Omega_1$이면 $\overline{\Omega_2}$와 만나지 않는 $p$의 근방에서 $U$는 $\Omega_1$과 같으므로 $\Omega_1$의 정의함수가 정의의 조건을 만족한다. $p \in \partial\Omega_2$이면 첨자를 바꾸어 같은 말을 한다.

**(iv).** $T(\overline{\Omega})$는 콤팩트하고 $T(\Omega)$를 포함하므로 $\overline{T(\Omega)} \subseteq T(\overline{\Omega})$이고, $T$의 연속성에서 거꾸로의 포함이 나온다. $T(\Omega)$는 $\mathbb{R}^n$의 유계인 열린집합이므로 $\partial(T(\Omega)) = T(\overline{\Omega}) - T(\Omega) = T(\partial\Omega)$이다. $G$가 $\Omega$의 정의함수이면 $g = G \circ T^{-1} : O' \to \mathbb{R}$는 매끄럽고 $T(\Omega) = \{g > 0\}$이다. $p \in \partial\Omega$이면 [[chain-rule|연쇄법칙]]에 의해 $DG(p) = Dg(T(p)) \circ DT(p)$이고 $DG(p) \ne 0$이므로 $\operatorname{grad} g(T(p)) \ne 0$이다.

**(v).** 경계가 매끄럽다고 하고 경계점 $p$를 아래처럼 잡는다. $H = \{v : \langle v, \nu(p) \rangle < 0\}$이라 하면 (2)의 (ii)에 의해 모든 $v \in H$는 작은 $t > 0$에서 $p + tv \in \Omega$를 만족한다.

- 상자: 평행이동과 좌표마다의 늘이기는 미분동형이므로 (iv)에 의해 $a_j = 0$, $b_j = 1$이라 해도 된다. $p = 0$으로 둔다. $v \in H$이면 작은 $t > 0$에서 $tv \in \Omega$이므로 모든 $j$에서 $v_j > 0$이다. $n \ge 2$이므로 $\langle w, \nu(p) \rangle = 0$인 $w \ne 0$이 있고, $w_j \ne 0$인 $j$를 잡는다. 모든 실수 $s$에서 $-\nu(p) + sw \in H$인데, $s$를 알맞게 잡으면 그 $j$번째 좌표가 음수가 되어 모순이다.
- 반공: $p = e_1$로 둔다. $v \in H$이면 작은 $t > 0$에서 $tv_n > 0$이고 $1 + 2tv_1 + t^2\lVert v \rVert^2 < 1$이므로 $v_n > 0$이고 $v_1 < 0$이다. $\nu(p)$와 수직인 벡터의 공간은 $n - 1$차원이고 $w_1 = w_n = 0$인 벡터의 공간은 $n - 2$차원이므로, $\langle w, \nu(p) \rangle = 0$이고 $w_1 \ne 0$이거나 $w_n \ne 0$인 $w$가 있다. $-\nu(p) + sw \in H$에서 $s$를 알맞게 잡으면 첫째 좌표가 양수가 되거나 $n$번째 좌표가 음수가 되어 모순이다.
- 한 점을 뺀 공: 뺀 점 $p$는 경계점이다. 모든 $v \ne 0$에서 작은 $t > 0$이면 $p + tv \in \Omega$인데, $v = \nu(p)$이면 (2)의 (ii)에 어긋난다.
- 틈이 있는 원판: $p = (1/2, 0)$은 경계점이고 $\overline{\Omega} = C(0, 1)$이다. 작은 $t > 0$에서 $p + t\nu(p) \in C(0, 1)$이므로 (2)의 (ii)에 어긋난다.

**(6).** $G$를 정의함수라 하자. 먼저 $p \in \partial\Omega$마다 $\eta > 0$이 있어 $\Omega \cap B(p, \eta)$가 공집합이 아니고 $\Omega$의 한 성분에 포함된다는 것을 보인다. $\nu = \nu(p)$라 하자. $\langle \operatorname{grad} G(p), \nu \rangle < 0$이므로 $B(p, \varepsilon)$의 모든 점에서 $\langle \operatorname{grad} G, \nu \rangle < 0$인 $\varepsilon > 0$이 있다. (2)의 (ii)에 의해 $0 < \tau < \varepsilon/2$이고 $p - \tau\nu \in \Omega$인 $\tau$가 있다. $0 < \eta < \varepsilon/2$이고 $B(p - \tau\nu, \eta) \subseteq \Omega$이도록 $\eta$를 잡는다. $x \in \Omega \cap B(p, \eta)$이면 $0 \le t \le \tau$에서 $x - t\nu \in B(p, \varepsilon)$이므로 $t$가 커질 때 $G(x - t\nu)$는 커지고, 이 값은 $t = 0$에서 양수이다. 따라서 $x$와 $x - \tau\nu$를 잇는 선분은 $\Omega$에 들고, $x - \tau\nu \in B(p - \tau\nu, \eta)$이다. 선분은 [[continuous-image-of-connected|구간의 연속인 상]]이고 공은 [[polygonal-connectedness-of-open-sets|열린집합의 꺾은선 연결]]의 (3)에 의해 경로연결이므로 둘 다 연결집합이다. 따라서 [[connected-component|연결 성분]]의 (2)에 의해 $x$는 $p - \tau\nu$와 같은 성분에 든다. $p \in \overline{\Omega}$이므로 $\Omega \cap B(p, \eta) \ne \emptyset$이다.

$V$가 $\Omega$의 성분이면 같은 항목의 (3)에 의해 $V$는 $\mathbb{R}^n$의 열린집합이고, 유계이며 공집합이 아니다. $p \in \partial V$라 하자. $p \in \Omega$이면 $p$가 드는 성분은 $V$와 만나는 열린집합이므로 $V$와 같고, $p \in V$가 되어 $V$가 열린집합이라는 데 어긋난다. 따라서 $p \in \overline{\Omega} - \Omega = \partial\Omega$이다. 위의 $\eta$를 잡으면 $V$가 $B(p, \eta)$와 만나므로 $\Omega \cap B(p, \eta) \subseteq V$이고
$$
\begin{aligned}
V \cap B(p, \eta) &= \Omega \cap B(p, \eta) \\
&= \{G > 0\} \cap B(p, \eta)
\end{aligned}
$$
이다. 그러므로 $V$의 경계는 매끄럽고 $p$에서의 법벡터는 $\nu(p)$이다. 같은 식에서 $p$는 다른 성분의 폐포에 들지 않는다. 거꾸로 $p \in \partial\Omega$이면 $\Omega \cap B(p, \eta)$를 포함하는 성분 $V$의 폐포에 $p$가 들고 $p \notin V$이므로 $p \in \partial V$이다. 따라서 $\partial\Omega$는 성분들의 경계의 합집합이다.

$V \ne V'$인 두 성분의 폐포가 점 $x$에서 만난다고 하자. $x \in \Omega$이면 $x$가 드는 성분이 열린집합이고 $V$, $V'$과 모두 만나므로 둘과 모두 같아져 모순이다. $x \notin \Omega$이면 $x \in \partial V \cap \partial V'$인데, 앞에서 본 대로 $\partial V$의 점은 다른 성분의 폐포에 들지 않으므로 모순이다.

마지막으로 $\Omega \cap B(p, \eta)$가 한 성분에 포함되는 공 $B(p, \eta)$($p \in \partial\Omega$) 전체는 콤팩트 집합 $\partial\Omega$를 덮으므로 그 가운데 유한 개가 덮는다. 성분 $V$마다 (1)의 첫 부분의 논증으로 $\partial V \ne \emptyset$이고, $\partial V \subseteq \partial\Omega$의 점은 그 유한 개의 공 가운데 하나에 들며 그 공과 $\Omega$의 교집합은 $V$에 포함된다. 공 하나에 성분 하나가 대응하므로 성분은 유한 개이다.
:::

## 예시와 반례

:::example[껍질과 구멍 난 공]
$n \ge 2$이고 $0 < r < R$이면 $\{x : r < \lVert x \rVert < R\}$의 경계는 (5)의 (i)과 (ii)에 의해 매끄럽습니다. 바깥 구면에서 $\nu(x) = x/R$이고 안쪽 구면에서는 $\nu(x) = -x/r$입니다. 안쪽 구면의 법벡터는 원점을 향하지만, 영역에서 보면 구멍으로 나가는 방향이므로 바깥쪽입니다. 정의함수로 $G(x) = (R^2 - \lVert x \rVert^2)(\lVert x \rVert^2 - r^2)$을 쓸 수 있고, $\lVert x \rVert = r$에서 $\operatorname{grad} G(x) = 2(R^2 - r^2)x$입니다.

서로 만나지 않는 닫힌 공 여럿이 모두 $\Omega$에 들 때 이들을 $\Omega$에서 뺀 집합의 경계도 매끄럽습니다. (ii)를 공마다 한 번씩 쓰면 됩니다.
:::

:::example[타원의 법벡터]
$a, b > 0$이고 $\Omega = \{x \in \mathbb{R}^2 : x_1^2/a^2 + x_2^2/b^2 < 1\}$이라 합시다. $G(x) = 1 - x_1^2/a^2 - x_2^2/b^2$이 정의함수이고 경계점에서
$$
\nu(x) = \frac{(x_1/a^2,\ x_2/b^2)}{\sqrt{x_1^2/a^4 + x_2^2/b^4}}
$$
입니다. $a = 2$, $b = 1$이면 점 $(\sqrt2, 1/\sqrt2)$에서 $\nu = (1, 2)/\sqrt5$입니다. 이 방향은 중심에서 그 점을 향하는 방향 $(2, 1)/\sqrt5$와 다릅니다. 타원은 단위 원판의 $T(x) = (ax_1, bx_2)$에 의한 상이지만, 법벡터는 $T$로 그대로 옮겨지지 않습니다.
:::

:::counterexample[정의함수의 기울기가 0 이 아니어야 한다는 조건을 빼면]
평면에서 $\Omega = \{x : 0 < x_1 < 1,\ 0 < x_2 < 1\}$은 상자이고 (5)의 (v)에 의해 경계가 매끄럽지 않습니다. 그래도 $\Omega = \{G > 0\}$이고 $\partial\Omega = \{G = 0\}$인 매끄러운 함수 $G$는 있습니다. [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 $\lambda$로
$$
\begin{aligned}
G(x) = {}&\lambda(x_1)\lambda(1 - x_1)\lambda(x_2)\lambda(1 - x_2) \\
&- \lambda(-x_1) - \lambda(x_1 - 1) \\
&- \lambda(-x_2) - \lambda(x_2 - 1)
\end{aligned}
$$
로 두면 됩니다. 상자 안에서는 첫 항만 남아 양수이고, 닫힌 상자 밖에서는 첫 항이 $0$이고 뒤의 네 항 가운데 하나가 $0$이 아니어서 음수이며, 상자의 경계에서는 모든 항이 $0$입니다. 상자의 경계에서 $\operatorname{grad} G = 0$이므로 $G$는 이 항목의 정의함수가 아닙니다. 안팎을 부호로 나타내는 것만으로는 모서리가 걸러지지 않습니다.
:::

:::counterexample[맞닿은 두 원판]
평면에서 $\Omega_1 = B((-1, 0), 1)$과 $\Omega_2 = B((1, 0), 1)$은 서로 만나지 않지만 폐포는 원점에서 만납니다. 합집합 $\Omega$의 경계는 매끄럽지 않습니다. 매끄럽다면 (6)에 의해 두 성분의 폐포가 만나지 않아야 하기 때문입니다. (iii)에서 두 집합이 아니라 두 폐포가 서로소라고 가정한 까닭입니다. $n = 1$에서도 $(0, 1) \cup (1, 2)$의 경계는 매끄럽지 않습니다.
:::

## 확인 질문

:::check[공집합이 아닌 유계 열린집합 $\Omega \subseteq \mathbb{R}$의 경계가 매끄러운 것은 언제입니까?]
폐포가 서로 만나지 않는 유한 개의 유계인 열린구간의 합집합일 때입니다. (6)에 의해 경계가 매끄러우면 성분이 유한 개이고 그 폐포가 서로소인데, $\mathbb{R}$의 유계 열린집합의 성분은 열린구간입니다. 거꾸로 구간 $(a, b)$는 중심이 $(a + b)/2$이고 반지름이 $(b - a)/2$인 공이므로 (5)의 (i)과 (iii)에 의해 그런 합집합의 경계는 매끄럽습니다. 이때 $\nu$는 구간의 오른쪽 끝에서 $1$, 왼쪽 끝에서 $-1$입니다.
:::

:::check[반지름이 $r$와 $R$인 두 동심원 사이 $\{x \in \mathbb{R}^2 : r < \lVert x \rVert < R\}$에서 (4)의 $R_0$으로 잡을 수 있는 가장 큰 수는 얼마입니까?]
$\min\{r, (R - r)/2\}$입니다. 안쪽 원의 점 $p$에서 바깥쪽으로 닿는 공은 구멍 $C(0, r)$ 안에 있어야 하므로 반지름이 $r$ 이하이고, $R_0 = r$이면 그 공은 $B(0, r)$ 자신이라 조건을 만족합니다. 영역 안에서 닿는 공은 두 원 사이에 들어가야 하므로 지름이 $R - r$ 이하입니다. 바깥 원의 바깥쪽에는 어떤 크기의 공도 닿습니다.
:::
