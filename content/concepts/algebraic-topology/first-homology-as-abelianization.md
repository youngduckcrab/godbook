---
title: 기본군의 아벨화와 1차 호몰로지
title_en: First Homology Is the Abelianization of the Fundamental Group
aliases: [후레비치 정리의 1차원 경우, 1차 호몰로지와 기본군, 변 경로의 사슬, Hurewicz theorem in dimension one, abelianization of the fundamental group, chain of an edge path]
kind: theorem
field: algebraic-topology
msc: ["55Q05", "55N05"]
level: undergrad
summary: 연결된 단체 복합체에서 닫힌 변 경로마다 지나는 변을 방향대로 더한 1-사슬을 대응시키면, 변 경로군에서 1번째 호몰로지 군으로 가는 전사 준동형이 되고 그 핵은 교환자 부분군이다. 따라서 실현의 기본군의 아벨화는 1번째 호몰로지 군과 동형이다.
requires: [set, function, injective-surjective-bijective, finite-product-in-a-group, group, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, homomorphism-through-a-quotient, first-isomorphism-theorem, quotient-group, normal-subgroup, subgroup-generated-by-a-subset, commutator-subgroup, commutator-subgroups-of-permutation-groups, alternating-group, module, module-homomorphism, quotient-module, modules-vector-spaces-and-abelian-groups, free-module-on-a-finite-set, tree, spanning-tree, unique-paths-in-a-tree, walk-and-path-in-a-graph, abstract-simplicial-complex, simplicial-complex-examples, graph-of-a-simplicial-complex, ordered-simplex-symbol, chain-group, boundary-map, cycles-and-boundaries, simplicial-homology, zeroth-homology-and-components, topological-invariance-of-homology, geometric-realization, continuous-path, path-homotopy, fundamental-group, simply-connected-space, free-group, free-basis-of-a-group, abelianization-of-a-presentation, homology-of-a-graph, edge-path-group, edge-path-group-theorem]
proof: full
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "9.2 The Fundamental Group 절, Definition 9.2.5 와 그 앞뒤 문단, Theorem 9.2.8, p.193"
    checked: original
    note: "Theorem 9.2.8 은 경로연결인 X 에서 자연스러운 준동형 h∗ : π₁(X, x₀) → H₁(X) 가 전사이고 핵이 교환자 부분군이라고 진술한다. (3)이 연결된 단체 복합체의 실현에 대한 이 진술이다. 출처의 h∗ 는 닫힌 경로를 원에서 X 로 가는 함수로 보고 H₁(S¹) 의 생성원의 상을 취해 정한다. 이 항목은 닫힌 변 경로의 변을 더한 사슬로 정한다. 출처는 핵이 교환자 부분군을 품는다는 것까지 설명하고 정리의 증명은 적지 않는다. 출처는 이 정리를 1차원의 Hurewicz 정리라고 부른다."
  - ref: robins-algebraic-topology
    loc: "Basic properties of homology groups 소절, arxiv_version.tex:464–465"
    checked: original
    note: "출처는 1번째 호몰로지 군이 기본군의 아벨화라고 적고, 경로연결 공간에서 두 1-순환의 차가 2-사슬의 경계일 때 그 2-사슬이 호모토피를 정할 영역이 된다는 말로 설명하며, 증명은 Hatcher 의 책을 가리킨다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
단체 복합체와 $V(K)$는 [[abstract-simplicial-complex|단체 복합체]]의 것, $G_K$와 연결된 복합체는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 것, 생성나무는 [[spanning-tree|생성나무]]의 것이다. $\operatorname{Edg}(K, \mathsf{T})$, $A_K$, $x_{uv}$, 변 경로, $w \cdot w'$, $\overline{w}$, 값 $x[w]$, $\mathsf{T}$에서 $v_0$에서 $u$로 가는 경로 $\tau_u$는 [[edge-path-group|변 경로군]]의 것이고, 실현 $X_K$와 $e_{K,v}$는 [[geometric-realization|기하적 실현]]의 것, $\lambda_w$는 [[edge-path-group-theorem|실현의 기본군과 변 경로군]]의 것이다. $\pi_1(X, x_0)$은 [[fundamental-group|기본군]]의 것이다. $C_1(K)$, $B_1(K)$, $H_1(K)$는 계수가 $\mathbb{Z}$인 [[chain-group|사슬군]], [[cycles-and-boundaries|순환과 경계]], [[simplicial-homology|단체 호몰로지]]의 것이고, 방향 기호 $[u, v]$는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것이다. $H_1(K)$는 덧셈으로 쓰는 아벨군으로 본다. $\langle \operatorname{Comm}(G) \rangle$는 [[commutator-subgroup|교환자 부분군]]의 것이고, 군 $G$의 아벨화는 [[abelianization-of-a-presentation|표시의 아벨화]]의 것, 곧 $G/\langle \operatorname{Comm}(G) \rangle$이다.

$K$가 연결된 복합체이고 $\mathsf{T}$가 $G_K$의 생성나무이며 $v_0 \in V(K)$라 하자.

**변 경로의 사슬.** $(u, v) \in A_K$에 대하여 $u \ne v$이면 $b_{uv} = [u, v] \in C_1(K)$, $u = v$이면 $b_{uv} = 0$으로 둔다. $w$가 $K$의 길이 $m$인 변 경로일 때
$$
c_w = \sum_{j=1}^{m} b_{w(j-1)w(j)} \in C_1(K)
$$
를 $w$의 **사슬**이라 한다. $m = 0$이면 $c_w = 0$이다. $w$가 $G_K$의 걸음이면 이것은 [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 걸음의 사슬과 같다.

다음이 성립한다.

1. (사슬의 성질) $w$가 $u$에서 $v$로 가는 $K$의 변 경로이면 $\partial_1(c_w) = e_{\{v\}} - e_{\{u\}}$이다. 특히 $w$의 시작점과 끝점이 같으면 $c_w$는 $1$-순환이다. $w$의 끝점이 $w'$의 시작점이면 $c_{w \cdot w'} = c_w + c_{w'}$이고, $c_{\overline{w}} = -c_w$이다.
2. (변 경로군) $v_0$에서의 모든 닫힌 변 경로 $w$에서
   $$
   h(x[w]) = c_w + B_1(K)
   $$
   인 준동형 $h : \operatorname{Edg}(K, \mathsf{T}) \to H_1(K)$가 정확히 하나 있다. $h$는 전사이고
   $$
   \operatorname{Ker} h = \langle \operatorname{Comm}(\operatorname{Edg}(K, \mathsf{T})) \rangle
   $$
   이다. 따라서 $\operatorname{Edg}(K, \mathsf{T})$의 아벨화는 $H_1(K)$와 동형이다.
3. (기본군) $v_0$에서의 모든 닫힌 변 경로 $w$에서 $[\lambda_w]$를 $c_w + B_1(K)$로 보내는 준동형
   $$
   \pi_1(X_K, e_{K, v_0}) \to H_1(K)
   $$
   가 정확히 하나 있다. 이 준동형은 전사이고 그 핵은 $\pi_1(X_K, e_{K, v_0})$의 교환자 부분군이다. 모든 $x \in X_K$에서 $\pi_1(X_K, x)$의 아벨화는 $H_1(K)$와 동형이다.
4. (아벨군일 때) $\operatorname{Edg}(K, \mathsf{T})$가 아벨군이면 (2)의 $h$는 동형사상이다.
5. (단일연결) $X_K$가 [[simply-connected-space|단일연결 공간]]이면 $H_1(K)$는 영가군이다.
:::

:::english
Simplicial complexes and $V(K)$, the graph $G_K$, connected complexes and spanning trees are as in their entries. $\operatorname{Edg}(K, \mathsf{T})$, $A_K$, $x_{uv}$, edge paths, $w \cdot w'$, $\overline{w}$, the value $x[w]$, and the path $\tau_u$ in $\mathsf{T}$ from $v_0$ to $u$ are those of the edge-path group; the realization $X_K$ and $e_{K,v}$ are those of the geometric realization, and $\lambda_w$ is that of the theorem identifying the edge-path group with the fundamental group of the realization. $\pi_1(X, x_0)$ is the fundamental group. $C_1(K)$, $B_1(K)$, $H_1(K)$ are the chain group, the boundaries and the simplicial homology with coefficients in $\mathbb{Z}$, and $[u, v]$ is the oriented symbol of a vertex sequence. We regard $H_1(K)$ as an abelian group written additively. $\langle \operatorname{Comm}(G) \rangle$ is the commutator subgroup, and the abelianization of a group $G$ is $G/\langle \operatorname{Comm}(G) \rangle$.

Let $K$ be a connected complex, $\mathsf{T}$ a spanning tree of $G_K$, and $v_0 \in V(K)$.

Chain of an edge path. For $(u, v) \in A_K$ put $b_{uv} = [u, v] \in C_1(K)$ if $u \ne v$, and $b_{uv} = 0$ if $u = v$. For an edge path $w$ of $K$ of length $m$,
$$
c_w = \sum_{j=1}^{m} b_{w(j-1)w(j)} \in C_1(K)
$$
is called the chain of $w$. If $m = 0$, then $c_w = 0$. If $w$ is a walk in $G_K$, this is the chain of a walk defined in the entry on zeroth homology and components.

The following hold.

(1) (Properties of the chain) If $w$ is an edge path of $K$ from $u$ to $v$, then $\partial_1(c_w) = e_{\{v\}} - e_{\{u\}}$. In particular, if $w$ starts and ends at the same vertex, $c_w$ is a $1$-cycle. If $w$ ends where $w'$ starts, then $c_{w \cdot w'} = c_w + c_{w'}$; and $c_{\overline{w}} = -c_w$.

(2) (Edge-path group) There is exactly one homomorphism $h : \operatorname{Edg}(K, \mathsf{T}) \to H_1(K)$ with $h(x[w]) = c_w + B_1(K)$ for every closed edge path $w$ at $v_0$. It is surjective, and $\operatorname{Ker} h = \langle \operatorname{Comm}(\operatorname{Edg}(K, \mathsf{T})) \rangle$. Hence the abelianization of $\operatorname{Edg}(K, \mathsf{T})$ is isomorphic to $H_1(K)$.

(3) (Fundamental group) There is exactly one homomorphism $\pi_1(X_K, e_{K, v_0}) \to H_1(K)$ sending $[\lambda_w]$ to $c_w + B_1(K)$ for every closed edge path $w$ at $v_0$. It is surjective, and its kernel is the commutator subgroup of $\pi_1(X_K, e_{K, v_0})$. For every $x \in X_K$ the abelianization of $\pi_1(X_K, x)$ is isomorphic to $H_1(K)$.

(4) (Abelian case) If $\operatorname{Edg}(K, \mathsf{T})$ is abelian, then $h$ in (2) is an isomorphism.

(5) (Simply connected case) If $X_K$ is simply connected, then $H_1(K)$ is the zero module.
:::

## 직관

닫힌 변 경로 하나를 두 가지로 기록할 수 있습니다. 변 경로군은 어떤 변을 어떤 순서로 지났는지를 적습니다. 사슬은 변마다 앞으로 지난 횟수에서 거꾸로 지난 횟수를 뺀 수만 적습니다. 둘째 기록은 첫째 기록에서 순서를 지운 것입니다. 군에서 순서를 지우는 일은 모든 교환자를 항등원으로 놓는 것이고, 그것이 아벨화입니다.

채워진 삼각형이 하는 일도 양쪽에서 같습니다. 변 경로군에서는 두 변을 돌아간 것과 한 변을 곧장 간 것이 같다는 관계가 되고, 호몰로지에서는 삼각형의 경계가 $0$이 됩니다. 정리는 순서를 지운 것 말고는 잃은 것이 없다고 말합니다. 닫힌 변 경로의 사슬이 경계이면, 그 경로의 값은 교환자들의 곱입니다.

강의 "단체 호몰로지 2"의 [[topological-invariance-of-homology|단체 호몰로지의 위상 불변성]]은 단체 근사로 얻은 정리였습니다. 실현이 위상동형인 두 연결된 복합체의 $1$번째 호몰로지 군이 동형이라는 부분은 (3)에서도 나옵니다. 기본군이 위상동형으로 옮겨지고, $H_1$은 기본군만으로 정해지기 때문입니다.

## 증명

:::idea
$x_{uv}$를, 나무를 따라 $u$까지 가서 변 하나를 지나 나무로 돌아오는 닫힌 변 경로의 사슬로 보낸다. 거꾸로 변마다 $x_{uv}$의 잉여류를 대응시키면 사슬군에서 변 경로군의 아벨화로 가는 준동형이 되고, 이것이 경계를 항등원으로 보내므로 앞의 준동형의 핵을 알려 준다.
:::

:::hint
$\{u, v\}$가 $\mathsf{T}$의 변이면 $\tau_u$와 $\tau_v$는 어떤 관계인가? 두 사슬의 차는 무엇인가?
:::

:::hint
$1$-순환 $z$에 대하여, 변 $\{u, v\}$마다 $z$의 계수만큼 $\tau_u \cdot (u, v) \cdot \overline{\tau_v}$의 사슬을 더하면 무엇이 되는가?
:::

:::proof
$E = \operatorname{Edg}(K, \mathsf{T})$, $B_1 = B_1(K)$로 줄여 쓴다. 꼭짓점 열과 방향 기호의 (2)에 의해 $[v, u] = -[u, v]$이므로 모든 $(u, v) \in A_K$에서 $b_{vu} = -b_{uv}$이다.

**(1)** $u \ne v$이면 [[boundary-map|경계 사상]]의 (4)의 (i)에 의해 $\partial_1(b_{uv}) = [v] - [u] = e_{\{v\}} - e_{\{u\}}$이고, $u = v$이면 양변이 $0$이다. $w$의 걸음마다 더하면 이웃한 항이 상쇄되어 첫째 등식을 얻는다. $c_{w \cdot w'}$은 두 합을 이은 것이고, $\overline{w}$의 사슬은 $b_{w(j)w(j-1)} = -b_{w(j-1)w(j)}$의 합이다.

**(2)의 준동형.** $(u, v) \in A_K$에 대하여
$$
z_{uv} = c_{\tau_u} + b_{uv} - c_{\tau_v}
$$
로 둔다. (1)에 의해 이것은 $v_0$에서의 닫힌 변 경로 $\tau_u \cdot (u, v) \cdot \overline{\tau_v}$의 사슬이고 $1$-순환이다. $\varphi(u, v) = z_{uv} + B_1 \in H_1(K)$가 [[edge-path-group|변 경로군]]의 (3)의 두 조건을 만족함을 보인다.

(b) $\{u, v\}$가 $\mathsf{T}$의 변이라 하자. $v$가 $\tau_u$의 꼭짓점이 아니면 $\tau_u \cdot (u, v)$는 $\mathsf{T}$에서 $v_0$에서 $v$로 가는 경로이므로 [[unique-paths-in-a-tree|나무의 경로의 유일성]]의 (3)에 의해 $\tau_v$와 같고, $c_{\tau_v} = c_{\tau_u} + b_{uv}$이다. $v$가 $\tau_u$의 꼭짓점이면, $\tau_u$를 $v$에서 자른 앞부분은 $v_0$에서 $v$로 가는 경로이고 뒷부분은 $v$에서 $u$로 가는 경로이다. 같은 유일성에 의해 앞부분은 $\tau_v$이고 뒷부분은 $(v, u)$이므로 $c_{\tau_u} = c_{\tau_v} + b_{vu} = c_{\tau_v} - b_{uv}$이다. 두 경우 모두 $z_{uv} = 0$이다.

(a) $\{u, v, w\} \in K$라 하자. $\tau$의 사슬들은 상쇄되므로
$$
z_{uv} + z_{vw} - z_{uw} = b_{uv} + b_{vw} - b_{uw}
$$
이다. $u$, $v$, $w$가 서로 다르면 경계 사상의 (4)의 (ii)에 의해 오른쪽은 $\partial_2([u, v, w])$이고 $B_1$에 속한다. $u = v$이거나 $v = w$이면 오른쪽은 $0$이고, $u = w$이면 $b_{uv} + b_{vu} = 0$이다. 따라서 $\varphi(u, v) + \varphi(v, w) = \varphi(u, w)$이다.

그러므로 모든 $(u, v) \in A_K$에서 $h(x_{uv}) = z_{uv} + B_1$인 준동형 $h : E \to H_1(K)$가 있다. $w$가 $v_0$에서의 길이 $m$인 닫힌 변 경로이면
$$
\begin{aligned}
&\sum_{j=1}^{m} z_{w(j-1)w(j)} \\
&\quad = c_{\tau_{w(0)}} + c_w - c_{\tau_{w(m)}} = c_w
\end{aligned}
$$
이므로 $h(x[w]) = c_w + B_1$이다. 변 경로군의 (2)의 (iv)에 의해 $E$의 모든 원소는 $v_0$에서의 어떤 닫힌 변 경로의 값이므로 이런 $h$는 하나뿐이다.

**(2)의 전사.** 사슬군의 (4)에 의해 모든 $v \in V(K)$에서 $J(e_{\{v\}}) = c_{\tau_v}$인 $\mathbb{Z}$-준동형 $J : C_0(K) \to C_1(K)$가 있다. $\sigma = \{u, v\} \in K^{(1)}$이고 $u < v$이면 $e_\sigma = [u, v] = b_{uv}$이고 $\partial_1(e_\sigma) = e_{\{v\}} - e_{\{u\}}$이므로
$$
e_\sigma - J(\partial_1(e_\sigma)) = z_{uv}
$$
이다. $z \in C_1(K)$가 $1$-순환이면 $J(\partial_1(z)) = 0$이므로, $z = \sum_{\sigma \in K^{(1)}} z(\sigma)\,e_\sigma$에 $c$를 $c - J(\partial_1(c))$로 보내는 준동형을 적용하면
$$
z = \sum_{\substack{\{u, v\} \in K^{(1)} \\ u < v}} z(\{u, v\})\,z_{uv}
$$
를 얻는다. 따라서 $z + B_1$은 $h(x_{uv})$들의 정수배의 합이고, $h$의 상은 $H_1(K)$의 부분군이므로 $z + B_1$을 품는다.

**(2)의 핵.** $H_1(K)$가 아벨군이므로 교환자 부분군의 (5)에 의해 $\langle \operatorname{Comm}(E) \rangle \subseteq \operatorname{Ker} h$이다. 거꾸로를 보이자. $Q = E/\langle \operatorname{Comm}(E) \rangle$라 하고 $E$의 원소 $g$의 잉여류를 $\overline{g}$로 쓴다. $Q$는 아벨군이므로 $\mathbb{Z}$-가군으로 볼 수 있고([[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)), 사슬군의 (4)에 의해 $u < v$인 모든 $\{u, v\} \in K^{(1)}$에서 $\rho(e_{\{u, v\}}) = \overline{x_{uv}}$인 준동형 $\rho : C_1(K) \to Q$가 있다. $Q$의 연산은 곱으로 쓴다. 변 경로군의 (1)에 의해 $x_{vu} = x_{uv}^{-1}$이고 $x_{uu} = 1$이므로, 모든 $(u, v) \in A_K$에서 $\rho(b_{uv}) = \overline{x_{uv}}$이다. 따라서 모든 변 경로 $w$에서
$$
\rho(c_w) = \overline{x[w]}
$$
이다. $\{u, v, w\} \in K^{(2)}$이고 $u < v < w$이면
$$
\begin{aligned}
&\rho(\partial_2(e_{\{u, v, w\}})) \\
&\quad = \rho(b_{vw} - b_{uw} + b_{uv}) \\
&\quad = \overline{x_{uv}\,x_{vw}\,x_{uw}^{-1}} = \overline{1}
\end{aligned}
$$
이다. 순환과 경계의 (3)에 의해 이런 $\partial_2(e_{\{u, v, w\}})$들이 $B_1$을 생성하므로 $\rho$는 $B_1$에서 항등원만을 값으로 갖는다.

이제 $g \in \operatorname{Ker} h$라 하고 $g = x[w]$인 $v_0$에서의 닫힌 변 경로 $w$를 잡자. $h(g) = c_w + B_1$이 영원이므로 $c_w \in B_1$이고, $\overline{g} = \rho(c_w) = \overline{1}$이다. 곧 $g \in \langle \operatorname{Comm}(E) \rangle$이다. 마지막 문장은 [[first-isomorphism-theorem|제1 동형 정리]]에서 나온다.

**(3)** [[edge-path-group-theorem|실현의 기본군과 변 경로군]]의 (2)의 동형사상 $\Psi : E \to \pi_1(X_K, e_{K, v_0})$은 $\Psi(x[w]) = [\lambda_w]$를 만족하므로 $h \circ \Psi^{-1}$이 구하는 준동형이다. 그 항목의 (3)의 (i)에 의해 $\pi_1(X_K, e_{K, v_0})$의 모든 원소는 $[\lambda_w]$ 꼴이므로 이런 준동형은 하나뿐이다. $\Psi$는 동형사상이므로 교환자 부분군을 교환자 부분군으로 옮기고(교환자 부분군의 (5)), 전사와 핵에 관한 말은 (2)에서 나온다. $x \in X_K$이면 그 항목의 (4)에 의해 $\pi_1(X_K, x) \cong E$이고, 표시의 아벨화의 (6)에 의해 동형인 군의 아벨화는 동형이다.

**(4)** $E$가 아벨군이면 교환자 부분군의 (4)에 의해 $\operatorname{Ker} h = \{1\}$이므로 전사인 $h$는 동형사상이다.

**(5)** $X_K$가 단일연결이면 실현의 기본군과 변 경로군의 (7)에 의해 $E$의 원소는 하나뿐이고, $h$가 전사이므로 $H_1(K)$의 원소도 하나뿐이다.
:::

## 예시와 반례

:::example[다리로 이은 두 삼각형: 사슬이 $0$인데 값은 $1$이 아닌 닫힌 변 경로]
꼭짓점이 $0, 1, \dots, 5$이고 변이 $01, 02, 12, 23, 34, 35, 45$이며 삼각형은 없는 복합체 $K$를 봅시다. 변 $01, 02, 23, 34, 35$로 된 생성나무 $\mathsf{T}$에 대하여, 변 경로군의 (6)에 의해 $\operatorname{Edg}(K, \mathsf{T})$는 $x_{12}$와 $x_{45}$를 자유 기저로 갖는 자유군입니다. $v_0 = 0$에서의 두 닫힌 변 경로
$$
\begin{aligned}
\alpha &= (0, 1, 2, 0), \\
\beta &= (0, 2, 3, 4, 5, 3, 2, 0)
\end{aligned}
$$
의 값은 $x_{12}$와 $x_{45}$입니다. $w = \alpha \cdot \beta \cdot \overline{\alpha} \cdot \overline{\beta}$의 사슬은 $c_\alpha + c_\beta - c_\alpha - c_\beta = 0$이지만, 값 $x_{12}x_{45}x_{12}^{-1}x_{45}^{-1}$은 $1$이 아닙니다. 호몰로지는 두 고리를 몇 번씩 돌았는지만 기억하고, 어느 것을 먼저 돌았는지는 잊습니다.
:::

:::example[네 변의 둘레: 아무것도 잊지 않는 경우]
꼭짓점이 $0, 1, 2, 3$이고 변이 $01, 12, 23, 03$인 복합체에서 변 $01, 12, 23$으로 된 생성나무를 잡습니다. 변 경로군은 $x_{03}$ 하나로 생성되는 무한순환군이고 아벨군이므로 (4)에 의해 $h$는 동형사상입니다. $w = (0, 1, 2, 3, 0)$의 값은 $x_{30} = x_{03}^{-1}$이고 사슬은 $[0,1] + [1,2] + [2,3] + [3,0]$입니다. 닫힌 변 경로의 사슬은 언제나 이 사슬의 정수배이고, 그 정수가 둘레를 돈 횟수입니다.
:::

:::counterexample[연결이라는 가정이 없으면: 떨어진 두 삼각형의 둘레]
변이 $01, 02, 12$와 $34, 35, 45$인 복합체 $K$는 연결된 복합체가 아닙니다. [[homology-of-a-graph|그래프의 호몰로지]]에 따라 $H_1(K)$는 $1$-순환 전체와 동형이고, $[0,1] + [1,2] + [2,0]$과 $[3,4] + [4,5] + [5,3]$이 기저를 이루어 $H_1(K) \cong \mathbb{Z} \times \mathbb{Z}$입니다. 그런데 점 $x \in X_K$에서 출발한 연속 경로는 $x$가 있는 쪽의 둘레를 벗어나지 못하므로 $\pi_1(X_K, x) \cong \mathbb{Z}$입니다. 이 군의 아벨화는 $\mathbb{Z}$이고 $H_1(K)$와 동형이 아닙니다.
:::

## 확인 질문

:::check[$H_1(K)$가 영가군이면 $X_K$가 단일연결이라고 할 수 있는가?]
(2)만으로는 그렇게 말할 수 없습니다. $H_1(K)$가 영가군이라는 것은 변 경로군이 자기 교환자 부분군과 같다는 것입니다. 원소가 하나가 아니면서 이런 군이 있습니다. [[commutator-subgroups-of-permutation-groups|대칭군과 교대군의 교환자 부분군]]의 (2)에 따르면 [[alternating-group|교대군]] $A_5$가 그렇습니다. 변 경로군이 아벨군이라는 것을 따로 알고 있다면 (4)에 의해 단일연결입니다.
:::

:::check[$c_w = 0$과 $c_w \in B_1(K)$ 가운데 $x[w]$가 교환자 부분군에 속하는 것과 동치인 것은?]
$v_0$에서의 닫힌 변 경로 $w$에 대하여 $x[w] \in \operatorname{Ker} h$인 것은 정확히 $c_w \in B_1(K)$일 때이므로 뒤의 것입니다. $c_w = 0$이면 충분하지만 필요하지는 않습니다. $K$가 $\{0, 1, 2\}$의 공집합이 아닌 부분집합 전체일 때 $w = (0, 1, 2, 0)$의 사슬은 $\partial_2([0, 1, 2])$이고 $0$이 아니지만, 변 경로군의 원소가 하나뿐이므로 $x[w] = 1$입니다.
:::
