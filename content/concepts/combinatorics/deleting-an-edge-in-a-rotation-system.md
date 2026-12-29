---
title: 회전계에서 변 지우기
title_en: Deleting an Edge in a Rotation System
aliases: [변을 지운 회전계, 변 지우기와 면의 개수, deleting an edge from a rotation system, edge deletion in a combinatorial map]
kind: theorem
field: combinatorics
msc: ["05C10"]
level: undergrad
summary: 회전계를 가진 그래프에서 변 e를 지우면 회전계를 처음 돌아오는 치환으로 내려 G − e의 회전계를 얻는다. 면의 개수는 e의 두 다트가 같은 면에 있으면 1 늘고, 다른 면에 있으면 1 준다. 다른 면에 있으면 e의 두 끝은 G − e에서도 이어져 있다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, even-and-odd, symmetric-group, power-in-a-group, orbits-of-a-permutation, cycle-permutation, transposition-changes-orbit-count, first-return-permutation, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree, rotation-system, faces-of-a-rotation-system]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, 소절 Euler's Formula for Planar Graphs 의 증명 스케치, source/sec_gt-planar.ptx:392–469(그림 426–448)와 minimal criminal 문단 471–473; 2.3 Additional Exercises 8번과 그 풀이 (source/exercises/gt-planar.ptx:151–174)"
    checked: original
    note: "출처의 스케치는 평면 그래프를 그림으로 쌓아 가며 '회로를 완성하는 변을 더하면 변 하나와 면 하나가 늘어난다'고 적고(458–459), 471–473 에서 이 논법이 모든 그래프를 그렇게 쌓을 수 있다는 근거 없는 가정에 기댄다고 스스로 밝힌 뒤 변이나 꼭짓점을 지우는 최소 반례 논법을 연습문제로 넘긴다. 연습문제 8번의 풀이는 사이클 위의 변 e_0 을 지우면 f' = f − 1 이라고 그림의 영역으로 적는다(165–170). 이 항목의 (4)의 (ii)는 지운 변의 두 다트가 다른 면에 있을 때 면의 개수가 1 준다는 것이고, (5)에 의해 그 변은 사이클 위에 있다. 거꾸로 사이클 위의 변이라도 두 다트가 같은 면에 있을 수 있고 그때는 면의 개수가 1 는다('같은 면에 두 다트가 있는 대각선'). 출처의 문장은 이 단원의 평면 회전계 항목의 (4)에서 평면 회전계로 좁혀 진술한다. 스케치의 둘째 그림(438–448)은 꼭짓점 넷에 변 다섯인 다이아몬드 모양 그래프를 사이클을 완성하는 변을 더해 만든다. 예시 '다이아몬드 모양 그래프에서 대각선 지우기'와 같은 그래프이고, 지우는 변은 그 그림의 점선 변과 다르다. 스케치가 말하는 spike(새 꼭짓점과 새 변을 함께 더하는 것, 417–421)를 거꾸로 하면 예시 '경로 모양 그래프에서 끝의 변 지우기'처럼 차수가 1 인 꼭짓점의 변을 지우는 것이 된다. 다트와 처음 돌아오는 치환으로 변 지우기를 다루는 것은 출처에 없다(검색어 'rotation', 'dart', 'permutation', 'orbit' 을 2.3절 원본과 그 연습문제·연습 파일에서 찾아 0건이고, 'remov' 3건은 모두 평면 그래프에서 변이나 꼭짓점을 지우는 논법의 문장이다)."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Theorem 5.10.2 의 증명 (p.127)"
    checked: original
    note: "출처는 오일러 공식을 변의 개수에 대한 귀납법으로 증명하며, 연결 평면 그래프에서 사이클 위의 변 하나를 지우면 연결이 유지되고 영역이 하나 준다고 그림으로 적는다. 이 항목의 (4)의 (ii)와 (5)가 다트로 같은 셈을 한 것이고, 거꾸로 사이클 위의 변을 지울 때 면의 개수가 준다는 것은 회전계 일반에서는 거짓이다('같은 면에 두 다트가 있는 대각선'). 출처는 그림의 영역으로 말하고 다트나 치환을 쓰지 않는다(5.10절에서 'rotation', 'dart', 'permutation', 'orbit' 0건)."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 평면성은 회전계로 정의하고 이 강의에서는 그림과의 동치를 증명하지 않는다"
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, $G - e$는 [[subgraph|부분그래프]]의 것이다. 이어져 있다, $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이고, 사이클이 지나는 변은 [[cycle-in-a-graph|그래프의 사이클]]의 것이다. 다트, 꼬리, 머리, 다트의 변, 뒤집은 다트, $D_G$, $D_G(v)$, $I_G$, 회전계는 [[rotation-system|다트와 회전계]]의 것이고, 면 치환 $\varphi_\rho$, 면, 면의 개수 $F(G, \rho)$는 [[faces-of-a-rotation-system|회전계의 면]]의 것이다. 대칭군 $S_D$와 그 곱(합성), 궤도 $O_\theta(d)$와 $\operatorname{Orb}(\theta)$, 호환 $(a\ b)$, 처음 돌아오는 치환 $\theta_{\downarrow A}$는 [[symmetric-group|대칭군]], [[orbits-of-a-permutation|치환의 궤도]], [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]], [[cycle-permutation|순환치환]], [[first-return-permutation|처음 돌아오는 치환]]의 것이다.

아래에서 $G = (V, E)$는 그래프이고 $\rho$는 $G$의 회전계이며 $\varphi = \varphi_\rho$이다. $e = \{x, y\} \in E$이고, $e$의 두 다트를 $a = (x, y)$, $b = (y, x)$라 하며,
$$
D' = D_G - \{a, b\}, \qquad \tau = (a\ b), \qquad \theta = \tau\varphi
$$
로 둔다. [[rotation-system|다트와 회전계]]의 (1)의 (i)에 의해 $a \ne b$이므로 $\tau$는 $S_{D_G}$의 호환이고 $\theta \in S_{D_G}$이다. 정수 $\ell$을 $e$의 원소 가운데 $G$에서 차수가 $1$인 것의 개수, 곧 $\ell = |\{z \in e : \deg_G(z) = 1\}|$로 둔다.

**내린 회전계.** 아래 (2)에 의해 $\rho_{\downarrow D'}$은 $G - e$의 회전계이다. 이것을 $\rho$를 $G - e$로 **내린 회전계**라 한다.

다음이 성립한다.

1. ($G - e$의 다트와 고립된 꼭짓점)
   - (i) $D_{G - e} = D'$이다. $v \in V$이면 $D_{G - e}(v) = D_G(v) - \{a, b\}$이다.
   - (ii) $I_{G - e} = I_G \cup \{z \in e : \deg_G(z) = 1\}$이고 오른쪽의 두 집합은 서로소이다. 따라서 $|I_{G - e}| = |I_G| + \ell$이다.
2. (내린 회전계) $\rho_{\downarrow D'}$은 $G - e$의 회전계이다.
3. (내린 회전계의 면 치환)
   - (i) $\rho_{\downarrow D'}$의 면 치환은 $\theta_{\downarrow D'}$이다.
   - (ii) $\theta(a) = a$인 것은 정확히 $\deg_G(y) = 1$일 때이고, $\theta(b) = b$인 것은 정확히 $\deg_G(x) = 1$일 때이다. $\theta$의 궤도 가운데 $\{a, b\}$에 포함되는 것은 $\theta(a) = a$일 때의 $\{a\}$와 $\theta(b) = b$일 때의 $\{b\}$뿐이고, 그 개수는 $\ell$이다.
4. (면의 개수)
   - (i) $a$와 $b$가 $(G, \rho)$의 같은 면에 있으면, 곧 $b \in O_\varphi(a)$이면 $F(G - e, \rho_{\downarrow D'}) = F(G, \rho) + 1$이다.
   - (ii) $a$와 $b$가 $(G, \rho)$의 다른 면에 있으면, 곧 $b \notin O_\varphi(a)$이면 $F(G - e, \rho_{\downarrow D'}) = F(G, \rho) - 1$이다.
   - (iii) $a$도 $b$도 원소로 갖지 않는 $(G, \rho)$의 면은 $(G - e, \rho_{\downarrow D'})$의 면이다.
5. (다른 면이면 사이클 위의 변) $a$와 $b$가 $(G, \rho)$의 다른 면에 있으면 $x$와 $y$는 $G - e$에서 이어져 있다. 따라서 $e$는 $G$의 어떤 사이클이 지나는 변이고 $\mathcal{C}_{G - e} = \mathcal{C}_G$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5), (Z7)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges and $\Gamma_G(v)$ are as in the entry on graphs, $\deg_G(v)$ is the degree, and $G - e$ is as in the entry on subgraphs. Being connected and $\mathcal{C}_G$ are as in the entry on components, and an edge that a cycle passes through is as in the entry on cycles. Darts, tails, heads, the edge of a dart, reversed darts, $D_G$, $D_G(v)$, $I_G$ and rotation systems are as in the entry on darts and rotation systems, and the face permutation $\varphi_\rho$, faces and the number of faces $F(G, \rho)$ are as in the entry on faces. The symmetric group $S_D$ with composition, orbits $O_\theta(d)$ and $\operatorname{Orb}(\theta)$, transpositions $(a\ b)$ and first-return permutations $\theta_{\downarrow A}$ are as before.

Below, $G = (V, E)$ is a graph, $\rho$ is a rotation system of $G$ and $\varphi = \varphi_\rho$. Let $e = \{x, y\} \in E$, let $a = (x, y)$ and $b = (y, x)$ be the two darts of $e$, and put
$$
D' = D_G - \{a, b\}, \qquad \tau = (a\ b), \qquad \theta = \tau\varphi.
$$
By (1)(i) of the entry on darts and rotation systems, $a \ne b$, so $\tau$ is a transposition in $S_{D_G}$ and $\theta \in S_{D_G}$. Let $\ell$ be the number of elements of $e$ of degree $1$ in $G$, that is, $\ell = |\{z \in e : \deg_G(z) = 1\}|$.

**The restricted rotation system.** By (2) below, $\rho_{\downarrow D'}$ is a rotation system of $G - e$. It is called the rotation system **restricted** from $\rho$ to $G - e$.

The following hold.

1. (Darts and isolated vertices of $G - e$)
   - (i) $D_{G - e} = D'$. If $v \in V$, then $D_{G - e}(v) = D_G(v) - \{a, b\}$.
   - (ii) $I_{G - e} = I_G \cup \{z \in e : \deg_G(z) = 1\}$, and the two sets on the right are disjoint. Hence $|I_{G - e}| = |I_G| + \ell$.
2. (Restricted rotation system) $\rho_{\downarrow D'}$ is a rotation system of $G - e$.
3. (Face permutation of the restricted rotation system)
   - (i) The face permutation of $\rho_{\downarrow D'}$ is $\theta_{\downarrow D'}$.
   - (ii) $\theta(a) = a$ exactly when $\deg_G(y) = 1$, and $\theta(b) = b$ exactly when $\deg_G(x) = 1$. The orbits of $\theta$ contained in $\{a, b\}$ are exactly $\{a\}$ when $\theta(a) = a$ and $\{b\}$ when $\theta(b) = b$, and there are $\ell$ of them.
4. (Number of faces)
   - (i) If $a$ and $b$ lie in the same face of $(G, \rho)$, that is, $b \in O_\varphi(a)$, then $F(G - e, \rho_{\downarrow D'}) = F(G, \rho) + 1$.
   - (ii) If $a$ and $b$ lie in different faces of $(G, \rho)$, that is, $b \notin O_\varphi(a)$, then $F(G - e, \rho_{\downarrow D'}) = F(G, \rho) - 1$.
   - (iii) A face of $(G, \rho)$ containing neither $a$ nor $b$ is a face of $(G - e, \rho_{\downarrow D'})$.
5. (Different faces force a cycle) If $a$ and $b$ lie in different faces of $(G, \rho)$, then $x$ and $y$ are connected in $G - e$. Hence some cycle of $G$ passes through $e$, and $\mathcal{C}_{G - e} = \mathcal{C}_G$.

The proof uses, for the arithmetic and order of integers, (Z1) and the arithmetic laws, (Z5) and (Z7) accepted in the well-ordering principle entry, and the fact that sums and differences of integers are integers.
:::

## 직관

회전계를 평면 위의 그림에서 읽었다고 생각해 봅시다. 변 하나를 지울 때 그 변의 양쪽이 서로 다른 영역이면, 변이 사라지면서 두 영역이 하나로 합쳐져 영역이 하나 줍니다. 양쪽이 같은 영역이면(나무의 변처럼) 그림의 영역은 그대로이지만 그림이 두 조각으로 떨어지고, 이 사이트의 면의 개수는 연결 성분마다 세므로 하나 늡니다. 이 항목은 이 셈을 그림 없이 다트로 합니다.

비유가 정의에 맞는 곳은 이렇습니다. "변의 양쪽 영역"이 변의 두 다트 $a$, $b$가 속한 면이고, "같은 영역인가"가 $b \in O_\varphi(a)$인가입니다. 변을 지운 뒤의 회전계는 꼭짓점마다 남은 다트를 같은 차례로 도는 것이므로 처음 돌아오는 치환 $\rho_{\downarrow D'}$입니다. 이때 면 치환이 호환 $(a\ b)$를 하나 곱한 것에 가깝다는 것이 (3)이고, 호환을 곱하면 궤도의 개수가 꼭 하나 바뀌므로 면의 개수가 하나 늘거나 줍니다((4)).

그림에서는 두 다트가 다른 영역에 있는 것과 변이 사이클 위에 있는 것이 같은 말이지만, 회전계 일반에서는 한 방향만 성립합니다. 다른 면에 있으면 그 면을 따라 돌아 변을 쓰지 않고 두 끝을 이을 수 있으므로 변은 사이클 위에 있습니다((5)). 그러나 두 다트가 같은 면에 있어도 변의 두 끝이 여전히 이어져 있을 수 있습니다('같은 면에 두 다트가 있는 대각선').

## 증명

:::idea
(1)은 $e$의 다트가 $a$, $b$뿐이라는 것과 차수의 변화이다. (2)는 처음 돌아오는 치환의 궤도가 원래 궤도와 $D'$의 교집합이라는 것이다. (3)의 (i)은 다트마다 $\rho$가 $a$나 $b$로 가는지로 나누어 두 함수의 값을 비교한다. (4)는 호환을 왼쪽에 곱할 때의 궤도의 개수와, 처음 돌아오는 치환의 궤도의 개수에서 $\{a, b\}$에 갇힌 궤도를 빼는 셈을 합친다. (5)는 $a$의 면을 따라 도는 닫힌 걸음에서 첫 다트만 떼어 낸다.
:::

:::hint
(4)에서 면의 개수에 더하는 고립된 꼭짓점의 수는 $\ell$만큼 늘고, $\theta$의 궤도 가운데 $D'$과 만나지 않는 것도 $\ell$개입니다. 두 $\ell$은 어떻게 되나요?
:::

:::proof
**(1)** (i) $G - e = (V, E - \{e\})$이므로 $D_{G - e}$의 원소는 $\{u, w\} \in E - \{e\}$인 $(u, w) \in V \times V$이다. $(u, w) \in D_G$일 때 그 변이 $e$인 것은 [[rotation-system|다트와 회전계]]의 (1)의 (ii)에 의해 정확히 $(u, w) \in \{a, b\}$일 때이다. 따라서 $D_{G - e} = D_G - \{a, b\} = D'$이고, 꼬리가 $v$인 것만 모으면 $D_{G - e}(v) = D_G(v) - \{a, b\}$이다.

(ii) $z \in e$이면 $e - \{z\}$의 원소가 $\Gamma_G(z)$에 있으므로 $\deg_G(z) \ge 1$이고 $z \notin I_G$이다. 따라서 $I_G$와 $\{z \in e : \deg_G(z) = 1\}$은 서로소이다. [[subgraph|부분그래프]]의 (5)의 (ii)에 의해 $v \in V - e$이면 $\deg_{G - e}(v) = \deg_G(v)$이므로 $v \in I_{G - e}$인 것은 정확히 $v \in I_G$일 때이다. $z \in e$이면 $\deg_{G - e}(z) = \deg_G(z) - 1$이므로, (Z7)에 의해 $z \in I_{G - e}$인 것은 정확히 $\deg_G(z) = 1$일 때이다. 두 경우를 합치면 $I_{G - e} = I_G \cup \{z \in e : \deg_G(z) = 1\}$이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $|I_{G - e}| = |I_G| + \ell$이다.

**(2)** $\rho' = \rho_{\downarrow D'}$로 두자. [[first-return-permutation|처음 돌아오는 치환]]의 (2)에 의해 $\rho' \in S_{D'}$이고, 이 항목의 (1)의 (i)에 의해 $S_{D'} = S_{D_{G - e}}$이다. $v \in V - I_{G - e}$라 하자. 다트와 회전계의 (1)의 (iii)을 $G - e$에 쓰면 $D_{G - e}(v) \ne \emptyset$이므로 $d \in D_{G - e}(v)$가 있다. $d \in D_G(v)$이므로 다트와 회전계의 (2)에 의해 $O_\rho(d) = D_G(v)$이고, 처음 돌아오는 치환의 (4)와 이 항목의 (1)의 (i)에 의해
$$
\begin{aligned}
O_{\rho'}(d) &= O_\rho(d) \cap D' = D_G(v) - \{a, b\} \\
&= D_{G - e}(v)
\end{aligned}
$$
이다. 따라서 $D_{G - e}(v)$는 $\rho'$의 궤도이고 $\rho'$은 $G - e$의 회전계이다.

**(3)** (i) $\rho' = \rho_{\downarrow D'}$의 면 치환을 $\varphi'$이라 하자. $\varphi'$과 $\theta_{\downarrow D'}$은 모두 $D'$ 위의 함수이므로 $D'$의 원소마다 값이 같음을 보이면 된다. $d = (s, t) \in D'$이라 하고 $r = (t, s)$로 두자. $r \in \{a, b\}$이면 $d$는 $b$나 $a$가 되어 $d \in D'$에 어긋나므로 $r \in D'$이고, 면 치환의 정의에 의해 $\varphi'(d) = \rho'(r)$, $\varphi(d) = \rho(r)$이다. $\tau$는 $a$, $b$가 아닌 다트를 고정한다([[cycle-permutation|순환치환]]의 정의).

$\rho(r) \in D'$인 경우. 처음 돌아오는 치환의 (1)의 (iv)에 의해 $\rho'(r) = \rho(r)$이다. 또 $\theta(d) = \tau(\rho(r)) = \rho(r) \in D'$이므로 같은 이유로 $\theta_{\downarrow D'}(d) = \theta(d) = \rho(r)$이다.

$\rho(r) = c \in \{a, b\}$인 경우. $\{a, b\}$의 나머지 원소를 $\bar c$라 하면 $\bar c$는 $c$를 뒤집은 다트이고, $c$를 뒤집은 다트는 $\bar c$이다. 다트와 회전계의 (2)에 의해 $\rho(c)$의 꼬리는 $c$의 꼬리와 같고, $c$와 $\bar c$는 꼬리가 다르므로($x \ne y$) $\rho(c) \ne \bar c$이다. 또 $\rho(c) = c = \rho(r)$이면 $\rho$가 단사이므로 $r = c \in \{a, b\}$가 되어 어긋나므로 $\rho(c) \ne c$이다. 따라서 $\rho(c) \in D'$이다. $\rho(r) \notin D'$이고 $\rho^2(r) = \rho(c) \in D'$이므로 처음 돌아오는 치환의 (1)의 (iii)에서 $m = 2$로 두면 $\rho'(r) = \rho(c)$이다. 한편 $\theta(d) = \tau(c) = \bar c \notin D'$이고, $\varphi(\bar c) = \rho(c)$이므로 $\theta(\bar c) = \tau(\rho(c)) = \rho(c) \in D'$이다. 같은 항목의 (1)의 (iii)을 $\theta$와 $m = 2$에 쓰면 $\theta_{\downarrow D'}(d) = \theta^2(d) = \rho(c)$이다.

두 경우 모두 $\varphi'(d) = \theta_{\downarrow D'}(d)$이므로 $\varphi' = \theta_{\downarrow D'}$이다.

(ii) $\tau\tau = i_{D_G}$(순환치환의 (5))이므로 $\theta(a) = a$인 것은 정확히 $\varphi(a) = \tau(a) = b$일 때이다. $\varphi(a) = \rho(y, x) = \rho(b)$이므로 이것은 $\rho(b) = b$와 같고, 다트와 회전계의 (4)의 (i)에 의해 정확히 $b$의 꼬리 $y$의 차수가 $1$일 때이다. 같은 논법으로 $\theta(b) = b$인 것은 정확히 $\varphi(b) = a$, 곧 $\rho(a) = a$일 때이고, 정확히 $\deg_G(x) = 1$일 때이다.

$O$가 $\theta$의 궤도이고 $O \subseteq \{a, b\}$라 하자. $a \in O$이면 [[orbits-of-a-permutation|치환의 궤도]]의 (2)에 의해 $O = O_\theta(a)$이고 $\theta(a) \in O \subseteq \{a, b\}$이다. $\theta(a) = b$이면 $\varphi(a) = \tau(b) = a$가 되어 [[faces-of-a-rotation-system|회전계의 면]]의 (1)의 (iii)에 어긋나므로 $\theta(a) = a$이고, 치환의 궤도의 (4)에 의해 $O = \{a\}$이다. 같은 논법으로 $b \in O$이면 $\theta(b) = b$이고 $O = \{b\}$이다. 거꾸로 $\theta(a) = a$이면 치환의 궤도의 (4)에 의해 $\{a\}$는 $\theta$의 궤도이고, $\theta(b) = b$이면 $\{b\}$도 그렇다. 따라서 $\{a, b\}$에 포함되는 $\theta$의 궤도는 $\deg_G(y) = 1$일 때의 $\{a\}$와 $\deg_G(x) = 1$일 때의 $\{b\}$뿐이다. $y$에 $\{a\}$를, $x$에 $\{b\}$를 대응시키면($\{a\} \ne \{b\}$) $\{z \in e : \deg_G(z) = 1\}$에서 이 궤도 전체의 집합으로의 전단사가 되므로, 그 개수는 $\ell$이다.

**(4)** $N = |\operatorname{Orb}(\varphi)|$로 두자. [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 (3)을 그 항목의 $\sigma$를 $\varphi$로, $\rho$를 $\theta$로 바꾸어 읽는다. $b \in O_\varphi(a)$이면 그 (i)에 의해 $|\operatorname{Orb}(\theta)| = N + 1$이고, $b \notin O_\varphi(a)$이면 그 (ii)에 의해 $|\operatorname{Orb}(\theta)| = N - 1$이다.

처음 돌아오는 치환의 (4)를 $X = D_G$, $A = D'$, $\sigma = \theta$로 쓰면, $D_G - D' = \{a, b\}$이므로 (3)의 (ii)에 의해 $|\operatorname{Orb}(\theta_{\downarrow D'})| = |\operatorname{Orb}(\theta)| - \ell$이다. (3)의 (i)에 의해 이것이 $\rho_{\downarrow D'}$의 면의 개수이므로, (1)의 (ii)와 함께
$$
\begin{aligned}
F(G - e, \rho_{\downarrow D'}) &= |\operatorname{Orb}(\theta)| - \ell + |I_G| + \ell \\
&= |\operatorname{Orb}(\theta)| + |I_G|
\end{aligned}
$$
이다. $F(G, \rho) = N + |I_G|$이므로 $b \in O_\varphi(a)$이면 $F(G - e, \rho_{\downarrow D'}) = F(G, \rho) + 1$이고, $b \notin O_\varphi(a)$이면 $F(G - e, \rho_{\downarrow D'}) = F(G, \rho) - 1$이다. 이것이 (i)과 (ii)이다.

(iii) $O$가 $(G, \rho)$의 면이고 $a \notin O$, $b \notin O$라 하자. 호환을 곱하면 궤도의 개수가 하나 바뀐다의 (3)의 (iii)에 의해 $O$는 $\theta$의 궤도이다. $O \subseteq D'$이고 $O \ne \emptyset$이므로 처음 돌아오는 치환의 (4)에 의해 $O \cap D' = O$는 $\theta_{\downarrow D'}$의 궤도, 곧 (3)의 (i)에 의해 $(G - e, \rho_{\downarrow D'})$의 면이다.

**(5)** $b \notin O_\varphi(a)$라 하자. $O = O_\varphi(a)$, $k = |O|$, $d_i = \varphi^i(a)$로 두고 회전계의 면의 (2)를 $d = a$에 쓴다. 그 (ii)의 닫힌 걸음 $w$는 $w(0) = x$이고, $d_0 = a = (w(0), w(1))$이므로 $w(1) = y$이며, $w(k) = w(0) = x$이다. $1 \le i \le k - 1$이면 같은 항목의 (2)의 (i)에 의해 $d_i \ne d_0 = a$이고, $d_i \in O$이므로 $d_i \ne b$이다. 따라서 다트와 회전계의 (1)의 (ii)에 의해 $d_i$의 변 $\{w(i), w(i + 1)\}$은 $e$가 아니다. 회전계의 면의 (2)의 (i)에 의해 $k \ge 2$이므로, [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (2)의 (iii)에 의해 $w$의 $1$부터 $k$까지의 부분은 $y$에서 $x$로 가는 길이 $k - 1$인 $G$의 걸음이고, 그것이 지나는 변은 $1 \le i \le k - 1$인 $i$에 대한 $\{w(i), w(i + 1)\}$이므로 모두 $E - \{e\}$에 있다. $G - e$는 꼭짓점 집합이 $V$인 $G$의 부분그래프이므로(부분그래프의 (2)의 (i)) 그래프의 걸음과 경로의 (5)의 (i)에 의해 이것은 $G - e$의 걸음이다. 따라서 $x$와 $y$는 $G - e$에서 이어져 있다. [[tree|나무와 숲]]의 (1)의 (i)에 의해 $e$는 $G$의 어떤 사이클이 지나는 변이고, [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (7)의 (ii)에 의해 $\mathcal{C}_{G - e} = \mathcal{C}_G$이다.
:::

## 예시와 반례

:::example[다이아몬드 모양 그래프에서 대각선 지우기]
[[faces-of-a-rotation-system|회전계의 면]]의 예시 '다이아몬드 모양 그래프에서 면의 개수가 다른 두 회전계'의 그래프 $V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{1, 3\}, \{2, 3\}, \{2, 4\}, \{3, 4\}\}$와 앞의 회전계($F(G, \rho) = 3$)에서 대각선 $e = \{2, 3\}$을 지웁니다. $a = (2, 3)$은 면 $\{(1, 2), (2, 3), (3, 1)\}$에, $b = (3, 2)$는 면 $\{(2, 4), (4, 3), (3, 2)\}$에 있어 서로 다른 면이므로 (4)의 (ii)에 의해 $F(G - e, \rho_{\downarrow D'}) = 2$입니다.

직접 확인해 봅시다. $G - e$는 모든 꼭짓점의 차수가 $2$인 사각형이고, 내린 회전계는 꼭짓점마다 남은 두 다트를 맞바꿉니다. 면은
$$
\begin{gathered}
\{(1, 2), (2, 4), (4, 3), (3, 1)\}, \\
\{(1, 3), (3, 4), (4, 2), (2, 1)\}
\end{gathered}
$$
의 둘입니다. 뒤의 것은 원래의 면 가운데 $a$도 $b$도 갖지 않는 것 그대로이고((4)의 (iii)), 앞의 것은 $a$와 $b$가 있던 두 면을 합친 데서 $a$, $b$를 뺀 것입니다. $x = 2$와 $y = 3$은 $G - e$에서 $2, 1, 3$으로 이어져 있습니다((5)).
:::

:::example[경로 모양 그래프에서 끝의 변 지우기]
$V = \{1, 2, 3\}$, $E = \{\{1, 2\}, \{2, 3\}\}$에서 회전계는 하나뿐이고 면은 네 다트 전체 하나입니다([[faces-of-a-rotation-system|회전계의 면]]의 예시 '경로 모양 그래프의 면 하나'). $e = \{1, 2\}$, $x = 1$, $y = 2$로 두면 $a = (1, 2)$와 $b = (2, 1)$은 같은 면에 있으므로 (4)의 (i)에 의해 $F(G - e, \rho_{\downarrow D'}) = 2$입니다.

$\deg_G(1) = 1$, $\deg_G(2) = 2$이므로 $\ell = 1$이고, (3)의 (ii)대로 $\theta(b) = \tau(\varphi(b)) = \tau(\rho(1, 2)) = \tau(a) = b$입니다. $G - e$에서 꼭짓점 $1$은 고립된 꼭짓점이 되고, 남은 변 $\{2, 3\}$의 두 다트가 길이 $2$인 면 하나를 이루어 $F(G - e, \rho_{\downarrow D'}) = 1 + 1 = 2$입니다.
:::

:::counterexample[같은 면에 두 다트가 있는 대각선]
'다이아몬드 모양 그래프에서 대각선 지우기'와 같은 그래프에서 이번에는 회전계의 면의 예시의 뒤의 회전계, 곧 꼭짓점 $3$에서 $(3, 1) \to (3, 2) \to (3, 4) \to (3, 1)$로 도는 회전계를 씁니다. 이 회전계의 면은 열 개의 다트 전체 하나이므로 $a = (2, 3)$과 $b = (3, 2)$는 같은 면에 있고, (4)의 (i)에 의해 $F(G - e, \rho_{\downarrow D'}) = 1 + 1 = 2$입니다. 그런데 $e = \{2, 3\}$은 사이클 $1, 2, 3, 1$이 지나는 변이고 $2$와 $3$은 $G - e$에서 이어져 있습니다. 따라서 (5)의 거꾸로, 곧 "$e$가 사이클 위의 변이면 $a$와 $b$는 다른 면에 있다"는 회전계 일반에서는 거짓입니다.
:::

## 확인 질문

:::check[변이 하나뿐인 그래프에서 그 변을 지우면 면의 개수는 어떻게 되는가?]
$V = \{1, 2\}$, $E = \{\{1, 2\}\}$이면 면은 $\{(1, 2), (2, 1)\}$ 하나이고 고립된 꼭짓점이 없으므로 $F(G, \rho) = 1$입니다. $a$와 $b$가 같은 면에 있으므로 (4)의 (i)에 의해 $F(G - e, \rho_{\downarrow \emptyset}) = 2$입니다. 실제로 $G - e$는 변이 없는 그래프이고 두 꼭짓점이 모두 고립된 꼭짓점입니다. 여기서 $\ell = 2$이고 $\theta = i_{D_G}$입니다.
:::

:::check[(3)의 (i)에서 처음 돌아오는 치환을 쓰지 않고 $\theta$를 $D'$로 제한하면 되지 않는가?]
안 됩니다. $\theta$는 $D'$의 원소를 $D'$ 밖으로 보낼 수 있습니다. 증명의 둘째 경우처럼 $\rho(r) = c \in \{a, b\}$이면 $\theta(d) = \bar c \notin D'$이고, 한 번 더 적용한 $\theta^2(d)$가 $D'$에 돌아옵니다. '다이아몬드 모양 그래프에서 대각선 지우기'에서 $d = (1, 2)$이면 $\theta(1, 2) = \tau(2, 3) = (3, 2) \notin D'$이고 $\theta^2(1, 2) = (2, 4)$입니다.
:::
