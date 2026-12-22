---
title: 실현의 기본군과 변 경로군
title_en: The Edge-Path Group Is the Fundamental Group of the Realization
aliases: [변 경로군 정리, 변 경로를 따라가는 연속 경로, 단체 복합체의 기본군, 실현의 기본군, edge-path group theorem, fundamental group of a simplicial complex, simplicial presentation of the fundamental group]
kind: theorem
field: algebraic-topology
msc: ["57M05", "55Q05"]
level: undergrad
summary: 연결된 단체 복합체의 기하적 실현의 기본군은 변 경로군과 동형이다. 닫힌 연속 경로는 모두 변을 따라가는 경로와 경로 호모토픽이고, 두 닫힌 변 경로가 경로 호모토픽인 연속 경로를 주는 것은 정확히 변 경로군에서 값이 같을 때이다. 따라서 이 기본군은 유한 표시를 갖고 2-뼈대만으로 정해진다.
requires: [set, subset, cartesian-product, function, image-and-preimage, family-of-sets, mathematical-induction, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, archimedean-property, real-function-space, convex-set, topology-examples, metric-space-examples, metric-subspace-topology, max-metric-and-product-topology, open-ball, open-and-closed-sets-of-reals, subspace-topology, product-topology, subspace-and-continuity, composition-of-continuous-maps, continuous-map, pasting-lemma, closed-interval-is-compact, product-of-compact-spaces, compact-space, lebesgue-number-lemma, continuous-path, path-connected-space, path-homotopy, reparametrization-of-paths, groupoid-laws-for-paths, fundamental-group, change-of-base-point, simply-connected-space, contractible-space, group, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, finite-product-in-a-group, walk-and-path-in-a-graph, unique-paths-in-a-tree, spanning-tree, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, graph-of-a-simplicial-complex, geometric-realization, open-star-of-a-vertex, path-components-of-a-realization, realization-of-a-simplex-is-contractible, group-presentation, edge-path-group]
proof: full
sources:
  - ref: joswig-computing-invariants
    loc: "Fundamental Group 절, invariants-body.tex:556–564"
    checked: original
    note: "출처는 연결된 유한 단체 복합체 Δ 와 생성나무의 변 집합 S 로 유한 표시 군 E(Δ, S) 를 정하고 'E(Δ,S) ≅ π(Δ)' 라고 적는다. (2)의 동형이다. 증명은 적지 않고 기본군의 조합적 접근은 Seifert 와 Threlfall 의 책 7장을 보라고 한다. 이 항목은 동형사상을 Ψ 로 밝히고, 열린 별과 르베그 수로 증명한다. 564 줄은 유한 표시를 갖는 군이 모두 어떤 유한 단체 복합체의 기본군이라고 적는다. (5)의 역이고 이 항목은 다루지 않는다."
  - ref: robins-algebraic-topology
    loc: "The fundamental group of a simplicial complex 소절, arxiv_version.tex:812–839"
    checked: original
    note: "출처는 |C| 의 모든 경로가 변만 따라가는 경로와 호모토픽이고 변 경로 사이의 호모토피는 2-단체 안으로 제한할 수 있다고 적는다(815). (3)의 내용이다. 그래서 기본군이 2-뼈대에만 달렸다고 하고(816), 유한 표시 군 G(C, T) 가 T 를 바꾸어도 동형이고 기본군과 동형이라고 적으며 Spanier 의 책을 가리킨다(839). (4), (5), (6)이 이에 해당한다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "9.2 The Fundamental Group 절, Definition 9.2.3 뒤 문단, p.192"
    checked: original
    note: "출처는 기본군이 일반적으로 계산할 수 있는 것은 아니지만 유한 단체 복합체의 기본군은 생성원과 관계를 적을 수 있다고만 말한다. (5)가 그 말이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, $2$-뼈대 $K^{\le 2}$는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이며, $G_K$와 연결된 복합체는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 것이다. $e_{K,v}$, $\operatorname{conv}_K \sigma$, 실현 $X_K$는 [[geometric-realization|기하적 실현]]의 것이고, 실현에는 그 항목의 위상을 준다. 생성나무는 [[spanning-tree|생성나무]]의 것이다. 변 경로군 $\operatorname{Edg}(K, \mathsf{T})$, $A_K$, $x_{uv}$, 변 경로, $w \cdot w'$, $\overline{w}$, 변 경로의 값 $x[w]$, $\mathsf{T}$에서 $v_0$에서 $u$로 가는 경로 $\tau_u$는 [[edge-path-group|변 경로군]]의 것이다. 연속 경로, 상수 연속 경로, $\gamma^-$는 [[continuous-path|연속 경로]]의 것, 경로 호모토픽과 경로류 $[\gamma]$는 [[path-homotopy|경로 호모토피와 경로류]]의 것, 경로류의 곱은 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 것, 기본군 $\pi_1(X, x_0)$은 [[fundamental-group|기본군]]의 것, 단일연결은 [[simply-connected-space|단일연결 공간]]의 것이다. 유한 표시를 갖는 군은 [[group-presentation|생성원과 관계로 정한 군]]의 것이다.

아래에서 $K$는 연결된 복합체이고 $\mathsf{T}$는 $G_K$의 생성나무이며 $v_0 \in V(K)$이다. $v \in V(K)$에 대하여 $e_{K,v}$를 $e_v$로 줄여 쓴다.

**변 경로를 따라가는 연속 경로.** $w$가 $K$의 길이 $m$인 변 경로라 하자. $m \ge 1$이면 $1 \le j \le m$이고 $\tfrac{j-1}{m} \le t \le \tfrac{j}{m}$일 때
$$
\begin{aligned}
\lambda_w(t) = {}&(j - mt)\,e_{w(j-1)} \\
&+ (mt - j + 1)\,e_{w(j)}
\end{aligned}
$$
로 둔다. $m = 0$이면 $\lambda_w$는 $e_{w(0)}$의 상수 연속 경로이다. $\lambda_w$를 **$w$를 따라가는 연속 경로**라 한다. 곧 $\lambda_w$는 시각 $\tfrac{j}{m}$에 $e_{w(j)}$에 있고, 그 사이에는 변 위의 선분을 따라 움직이며, $w(j-1) = w(j)$이면 그 동안 멈춰 있다.

다음이 성립한다.

1. (변 경로와 경로류) $w$, $w'$이 $K$의 변 경로라 하자.
   - (i) $\lambda_w$는 잘 정의되고, $e_{w(0)}$에서 $e_{w(m)}$으로 가는 $X_K$의 연속 경로이다.
   - (ii) $w$의 끝점이 $w'$의 시작점이면 $[\lambda_{w \cdot w'}] = [\lambda_w][\lambda_{w'}]$이다. 또 $\lambda_{\overline{w}} = (\lambda_w)^-$이다.
   - (iii) $1 \le j \le m - 1$이고 $\{w(j-1), w(j), w(j+1)\} \in K$이면, $w$에서 $w(j)$를 뺀 변 경로 $w^\circ$에 대하여 $[\lambda_{w^\circ}] = [\lambda_w]$이다.
2. (정리) $v_0$에서의 모든 닫힌 변 경로 $w$에서
   $$
   \Psi(x[w]) = [\lambda_w]
   $$
   인 준동형 $\Psi : \operatorname{Edg}(K, \mathsf{T}) \to \pi_1(X_K, e_{v_0})$이 정확히 하나 있고, $\Psi$는 동형사상이다. $(u, v) \in A_K$이면
   $$
   \begin{aligned}
   \Psi(x_{uv}) &= [\lambda_{\tau_u}][\lambda_{(u, v)}] \\
   &\qquad [(\lambda_{\tau_v})^-]
   \end{aligned}
   $$
   이다.
3. (닫힌 변 경로로 읽기)
   - (i) $e_{v_0}$에서의 $X_K$의 모든 닫힌 연속 경로는 $v_0$에서의 어떤 닫힌 변 경로 $w$를 따라가는 연속 경로 $\lambda_w$와 경로 호모토픽이다.
   - (ii) $w$, $w'$이 $v_0$에서의 닫힌 변 경로이면, $\lambda_w$가 $\lambda_{w'}$과 경로 호모토픽인 것은 정확히 $\operatorname{Edg}(K, \mathsf{T})$에서 $x[w] = x[w']$일 때이다.
4. (나무와 밑점) $\mathsf{T}'$도 $G_K$의 생성나무이면 $\operatorname{Edg}(K, \mathsf{T}) \cong \operatorname{Edg}(K, \mathsf{T}')$이다. 모든 $x \in X_K$에서 $\pi_1(X_K, x) \cong \operatorname{Edg}(K, \mathsf{T})$이다.
5. (유한 표시) 모든 $x \in X_K$에서 $\pi_1(X_K, x)$는 유한 표시를 갖는 군이다.
6. ($2$-뼈대) 모든 $x \in X_K$와 $y \in X_{K^{\le 2}}$에서 $\pi_1(X_K, x) \cong \pi_1(X_{K^{\le 2}}, y)$이다.
7. (단일연결) $X_K$가 단일연결인 것은 정확히 $\operatorname{Edg}(K, \mathsf{T})$의 원소가 하나뿐일 때이다.
:::

:::english
Simplicial complexes, $V(K)$, $K^{(p)}$, the $2$-skeleton $K^{\le 2}$, the graph $G_K$, connected complexes, $e_{K,v}$, $\operatorname{conv}_K \sigma$, the realization $X_K$ with its topology, and spanning trees are as in the corresponding entries. The edge-path group $\operatorname{Edg}(K, \mathsf{T})$, $A_K$, $x_{uv}$, edge paths, $w \cdot w'$, $\overline{w}$, the value $x[w]$ of an edge path, and the path $\tau_u$ in $\mathsf{T}$ from $v_0$ to $u$ are as in the entry on the edge-path group. Continuous paths, constant paths, $\gamma^-$, path homotopy, path classes $[\gamma]$, products of path classes, the fundamental group $\pi_1(X, x_0)$, simply connected spaces, and finitely presented groups are as in the corresponding entries.

Below, $K$ is a connected complex, $\mathsf{T}$ is a spanning tree of $G_K$, and $v_0 \in V(K)$. For $v \in V(K)$, $e_{K,v}$ is abbreviated to $e_v$.

**The path along an edge path.** Let $w$ be an edge path of length $m$ in $K$. If $m \ge 1$, put $\lambda_w(t) = (j - mt)\,e_{w(j-1)} + (mt - j + 1)\,e_{w(j)}$ for $1 \le j \le m$ and $\tfrac{j-1}{m} \le t \le \tfrac{j}{m}$. If $m = 0$, $\lambda_w$ is the constant path at $e_{w(0)}$. We call $\lambda_w$ the **path along $w$**. Thus $\lambda_w$ is at $e_{w(j)}$ at time $\tfrac{j}{m}$, moves along the segment over an edge in between, and stands still during that time if $w(j-1) = w(j)$.

The following hold.

1. (Edge paths and path classes) Let $w$, $w'$ be edge paths in $K$. (i) $\lambda_w$ is well defined and is a path in $X_K$ from $e_{w(0)}$ to $e_{w(m)}$. (ii) If $w$ ends where $w'$ starts, then $[\lambda_{w \cdot w'}] = [\lambda_w][\lambda_{w'}]$. Also $\lambda_{\overline{w}} = (\lambda_w)^-$. (iii) If $1 \le j \le m - 1$ and $\{w(j-1), w(j), w(j+1)\} \in K$, then $[\lambda_{w^\circ}] = [\lambda_w]$ for the edge path $w^\circ$ obtained from $w$ by omitting $w(j)$.
2. (Theorem) There is exactly one homomorphism $\Psi : \operatorname{Edg}(K, \mathsf{T}) \to \pi_1(X_K, e_{v_0})$ such that $\Psi(x[w]) = [\lambda_w]$ for every closed edge path $w$ at $v_0$, and $\Psi$ is an isomorphism. If $(u, v) \in A_K$, then $\Psi(x_{uv}) = [\lambda_{\tau_u}][\lambda_{(u, v)}][(\lambda_{\tau_v})^-]$.
3. (Reading loops as closed edge paths) (i) Every loop in $X_K$ at $e_{v_0}$ is path homotopic to the path $\lambda_w$ along some closed edge path $w$ at $v_0$. (ii) If $w$, $w'$ are closed edge paths at $v_0$, then $\lambda_w$ is path homotopic to $\lambda_{w'}$ exactly when $x[w] = x[w']$ in $\operatorname{Edg}(K, \mathsf{T})$.
4. (Tree and base point) If $\mathsf{T}'$ is also a spanning tree of $G_K$, then $\operatorname{Edg}(K, \mathsf{T}) \cong \operatorname{Edg}(K, \mathsf{T}')$. For every $x \in X_K$, $\pi_1(X_K, x) \cong \operatorname{Edg}(K, \mathsf{T})$.
5. (Finite presentation) For every $x \in X_K$, $\pi_1(X_K, x)$ is a finitely presented group.
6. (The $2$-skeleton) For all $x \in X_K$ and $y \in X_{K^{\le 2}}$, $\pi_1(X_K, x) \cong \pi_1(X_{K^{\le 2}}, y)$.
7. (Simply connected) $X_K$ is simply connected exactly when $\operatorname{Edg}(K, \mathsf{T})$ has only one element.
:::

## 직관

실현 안의 닫힌 연속 경로는 단체의 속을 마음대로 지나다닐 수 있습니다. 이 정리는 그런 경로를 변 위로 밀어낼 수 있고, 밀어낸 뒤에 남는 정보는 "어떤 꼭짓점을 차례로 지났는가"와 "채워진 삼각형에서는 두 변과 한 변을 바꾸어도 된다"뿐이라고 말합니다. 그래서 위상공간의 불변량인 기본군을 유한한 표에서 읽을 수 있습니다.

밀어내는 방법은 꼭짓점의 열린 별입니다. 열린 별 $\operatorname{st}_K(v)$는 꼭짓점 $v$의 좌표가 양수인 점들, 곧 $v$의 영향권입니다. 경로를 아주 잘게 자르면 조각마다 한 꼭짓점의 영향권 안에 들어갑니다. 조각마다 그 꼭짓점의 이름을 적으면 꼭짓점의 열이 생기는데, 이웃한 두 조각이 만나는 점은 두 영향권에 함께 들므로 두 꼭짓점은 한 단체에 함께 듭니다. 그래서 이름의 열은 변 경로입니다. 영향권은 $e_v$로 모이는 선분들로 이루어져 있어서, 조각을 꼭짓점을 거쳐 가는 길로 바꾸어도 경로류가 그대로입니다.

이름을 붙이는 방법은 하나가 아닙니다. 한 조각이 두 영향권에 함께 들 수 있기 때문입니다. 이름표가 달라져도 값이 달라지지 않는 것은 삼각형의 관계 덕분이고, 이것이 단사의 핵심입니다. 호모토피를 격자로 잘라 칸마다 이름을 붙이면, 격자의 한 가로줄의 이름표가 그 줄의 아랫변 경로와 윗변 경로에 함께 맞습니다. 그래서 줄을 하나씩 올라가도 값이 그대로입니다.

(6)은 $3$차원 이상의 단체가 기본군에 영향을 주지 않는다는 말입니다. 관계에 나오는 꼭짓점이 많아야 셋이라는 것에서 바로 나옵니다.

## 증명

:::idea
$\Psi$가 관계를 지키는 것은 $\operatorname{conv}_K\{u, v, w\}$가 볼록이고 나무의 경로가 하나뿐이기 때문이다. 전사는 닫힌 연속 경로를 열린 별에 드는 조각으로 잘라 이름의 열 $b$를 얻고, 그 경로가 $\lambda_b$와 경로 호모토픽임을 조각의 수에 대한 귀납으로 보인다. 단사는 $\lambda_w$에서 상수 연속 경로로의 경로 호모토피를 격자로 잘라, 같은 경로에 맞는 두 이름표의 값이 같다는 것을 가로줄마다 쓴다.
:::

:::hint
$x, y$가 $\operatorname{st}_K(v)$의 점이면 $x$에서 $y$로 가는 $\operatorname{st}_K(v)$의 연속 경로는 모두 서로 경로 호모토픽이다. 왜 그런가?
:::

:::hint
연속 경로 $\gamma$를 $N$등분한 $i$번째 조각이 $\operatorname{st}_K(b_i)$에도 $\operatorname{st}_K(b_i')$에도 든다고 하자. 점 $\gamma(\tfrac{i}{N})$의 운반 단체는 어떤 꼭짓점들을 품는가?
:::

:::hint
$x_{b_ib_{i+1}}\,x_{b_{i+1}b_{i+1}'}$과 $x_{b_ib_i'}\,x_{b_i'b_{i+1}'}$은 각각 어떤 생성원과 같은가?
:::

:::proof
아래에서 "변 경로군 (2)"는 [[edge-path-group|변 경로군]]의 번호, "별 (3)"은 [[open-star-of-a-vertex|꼭짓점의 열린 별]]의 번호, "실현 (1)"은 [[geometric-realization|기하적 실현]]의 번호, "군양 (2)"는 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 번호, "연속 경로 (3)"은 [[continuous-path|연속 경로]]의 번호이다. 차례로 이을 수 있는 경로류 여러 개의 곱은 군양 (3)에 의해 괄호를 어떻게 넣어도 같으므로 괄호 없이 쓰고, 상수 연속 경로의 경로류는 군양 (4)에 의해 곱에서 지운다. 실수의 계산과 부등식은 [[real-number-arithmetic|실수의 계산 법칙]]과 [[order-properties-of-reals|실수의 순서의 성질]]로 한다. $n_K$와 $m_K$는 기하적 실현의 것이다.

**준비 A (한 점으로 모이는 집합).** $Y \subseteq X_K$이고 $p \in Y$이며 모든 $x \in Y$와 $t \in [0, 1]$에서 $(1 - t)x + tp \in Y$라 하자. 그러면 시작점이 같고 끝점이 같은 $Y$의 두 연속 경로는 $X_K$에서 경로 호모토픽이다. 증명: [[realization-of-a-simplex-is-contractible|볼록집합과 단체의 실현은 축약가능하다]]의 (1)에 의해 $\mathbb{R}^{n_K}$에서 받은 부분공간 위상을 준 $Y$는 축약가능하고, [[contractible-space|축약가능한 공간]]의 (2)에 의해 단일연결이다. [[subspace-topology|부분공간 위상]]의 (4)에 의해 이 위상은 $X_K$에서 받은 것과 같다. [[simply-connected-space|단일연결 공간]]의 (2)에 의해 두 연속 경로는 $Y$에서 경로 호모토픽이고, [[path-homotopy|경로 호모토피와 경로류]]의 (4)에 의해 $X_K$에서도 그렇다.

이것을 두 경우에 쓴다.

- $\sigma \in K$이면 $Y = \operatorname{conv}_K \sigma$. 공집합이 아닌 볼록집합이므로 그 점 아무 것이나 $p$로 삼는다.
- $v \in V(K)$이면 $Y = \operatorname{st}_K(v)$, $p = e_v$. 별 (1)의 (ii)에 의해 $e_v \in \operatorname{st}_K(v)$이고, 별 (4)의 (iii)에서 $t$ 자리에 $1 - t$를 넣으면 가정이 성립한다.

$x, y \in \operatorname{conv}_K \sigma$일 때 $s \in [0, 1]$에서의 값이 $(1 - s)x + sy$인 함수를 $\ell_{x,y}$로 쓴다. [[path-components-of-a-realization|실현의 경로 성분]]의 (1)에 의해 $\ell_{x,y}$는 $\operatorname{conv}_K \sigma$의 연속 경로이고, 따라서 연속 경로 (5)에 의해 $X_K$의 연속 경로이다. $\{u, v\} \in K$이면 $\lambda_{(u, v)} = \ell_{e_u, e_v}$이다. $\ell_{x,y}^- = \ell_{y,x}$이다.

**준비 B (조각).** $\gamma$가 $X_K$의 연속 경로이고 $N$이 자연수라 하자. $1 \le k \le N$에 대하여 $\gamma$의 $\tfrac{k-1}{N}$에서 $\tfrac{k}{N}$까지의 부분 연속 경로를 $\gamma_k$, $0$에서 $\tfrac{k}{N}$까지의 부분 연속 경로를 $\gamma_{\le k}$로 쓴다(연속 경로 (8)). $\gamma_{\le 1} = \gamma_1$이고 $\gamma_{\le N} = \gamma$이다. $1 \le k \le N - 1$이면
$$
[\gamma_{\le k+1}] = [\gamma_{\le k}][\gamma_{k+1}]
$$
이다. 증명: $\alpha(s) = \tfrac{sk}{N}$, $\beta(s) = \tfrac{k+s}{N}$, $\psi(s) = \tfrac{s(k+1)}{N}$으로 정한 $\alpha$, $\beta$, $\psi$는 $[0, 1]$의 연속 경로이고 $\gamma_{\le k} = \gamma \circ \alpha$, $\gamma_{k+1} = \gamma \circ \beta$, $\gamma_{\le k+1} = \gamma \circ \psi$이다. 연속 경로 (4)에 의해 $\gamma_{\le k} \ast \gamma_{k+1} = \gamma \circ (\alpha \ast \beta)$이고, $\alpha \ast \beta$와 $\psi$는 둘 다 $0$에서 $\tfrac{k+1}{N}$로 간다. [[reparametrization-of-paths|연속 경로의 매개변수 바꾸기]]의 (2)에 의해 둘을 $\gamma$와 합성한 것은 경로 호모토픽이다.

**(1)의 증명.** (i) $m = 0$이면 $\lambda_w$는 $e_{w(0)}$의 상수 연속 경로이다. $m \ge 1$이고 $1 \le j \le m$일 때 $J_j = [\tfrac{j-1}{m}, \tfrac{j}{m}]$이라 하자. $t \in J_j$이면 $s = mt - j + 1$은 $[0, 1]$에 들고 $\lambda_w(t) = (1 - s)e_{w(j-1)} + s\,e_{w(j)} \in \operatorname{conv}_K\{w(j-1), w(j)\} \subseteq X_K$이다. $1 \le j \le m - 1$이면 $t = \tfrac{j}{m}$에서 $J_j$의 식과 $J_{j+1}$의 식의 값은 둘 다 $e_{w(j)}$이므로 $\lambda_w$는 잘 정의된다. $\lambda_w$의 $J_j$로의 제한은 $t$를 $mt - j + 1$로 보내는 연속함수와 $\ell_{e_{w(j-1)}, e_{w(j)}}$의 합성이므로 연속이다. $J_j$들은 닫힌집합이므로 [[pasting-lemma|붙이기 보조정리]]의 (3)을 써서 $k$에 대한 귀납으로 $\lambda_w$의 $[0, \tfrac{k}{m}]$으로의 제한이 연속임을 얻고, $k = m$이면 $\lambda_w$가 연속이다. 양 끝의 값은 $e_{w(0)}$과 $e_{w(m)}$이다.

(ii) 먼저 $w' = (w(m), v)$인 경우를 본다. $m = 0$이면 $w \cdot w' = w'$이고 $\lambda_w$는 상수 연속 경로이므로 성립한다. $m \ge 1$이면 $w \cdot w'$은 길이가 $m + 1$이다. 준비 B를 $\gamma = \lambda_{w \cdot w'}$, $N = m + 1$, $k = m$에 쓰면 $[\lambda_{w \cdot w'}] = [\gamma_{\le m}][\gamma_{m+1}]$이다. $\tfrac{j-1}{m} \le t \le \tfrac{j}{m}$이면 $\tfrac{j-1}{m+1} \le \tfrac{tm}{m+1} \le \tfrac{j}{m+1}$이고 $(m+1) \cdot \tfrac{tm}{m+1} = mt$이므로 $\gamma_{\le m}(t) = \gamma(\tfrac{tm}{m+1}) = \lambda_w(t)$이다. 또 $\gamma_{m+1}(s) = \gamma(\tfrac{m+s}{m+1}) = (1 - s)e_{w(m)} + s\,e_v = \lambda_{w'}(s)$이다. 이제 $w'$의 길이 $m'$에 대한 귀납으로 일반의 경우를 보인다. $m' = 0$이면 $w \cdot w' = w$이고 $\lambda_{w'}$은 상수 연속 경로이다. $m' \ge 1$이면 $w' = w'' \cdot (a, b)$이고 $w''$의 길이는 $m' - 1$이다. 앞의 경우와 귀납 가정에 의해
$$
\begin{aligned}
[\lambda_{w \cdot w'}] &= [\lambda_{w \cdot w''}][\lambda_{(a, b)}] \\
&= [\lambda_w][\lambda_{w''}][\lambda_{(a, b)}] \\
&= [\lambda_w][\lambda_{w'}]
\end{aligned}
$$
이다. 이제 $\lambda_{\overline{w}} = (\lambda_w)^-$를 보인다. $m = 0$이면 둘 다 같은 상수 연속 경로이다. $m \ge 1$이고 $t \in J_j$이면 $1 - t \in J_{m-j+1}$이고, $j' = m - j + 1$로 두면 $\lambda_w(1 - t)$는
$$
\begin{aligned}
&(j' - m + mt)\,e_{w(j'-1)} \\
&\quad + (m - mt - j' + 1)\,e_{w(j')} \\
&= (mt - j + 1)\,e_{w(m-j)} \\
&\quad + (j - mt)\,e_{w(m-j+1)}
\end{aligned}
$$
이다. 이것은 $\overline{w}(j-1) = w(m-j+1)$, $\overline{w}(j) = w(m-j)$인 $\lambda_{\overline{w}}(t)$의 식이다.

(iii) $a = w(j-1)$, $b = w(j)$, $c = w(j+1)$로 두면 $w = w_1 \cdot (a, b) \cdot (b, c) \cdot w_2$이고 $w^\circ = w_1 \cdot (a, c) \cdot w_2$인 변 경로 $w_1$, $w_2$가 있다. $\lambda_{(a,b)} \ast \lambda_{(b,c)}$와 $\lambda_{(a,c)}$는 둘 다 $e_a$에서 $e_c$로 가는 $\operatorname{conv}_K\{a, b, c\}$의 연속 경로이므로 준비 A에 의해 경로 호모토픽이다($a$, $b$, $c$ 가운데 같은 것이 있어도 그렇다). 곧 $[\lambda_{(a,b)}][\lambda_{(b,c)}] = [\lambda_{(a,c)}]$이고, (ii)에 의해 $[\lambda_w] = [\lambda_{w^\circ}]$이다.

**(2)의 준동형 $\Psi$.** $(u, v) \in A_K$에 대하여
$$
\begin{aligned}
\varphi(u, v) = {}&[\lambda_{\tau_u}][\lambda_{(u, v)}] \\
&[(\lambda_{\tau_v})^-]
\end{aligned}
$$
로 둔다. $e_{v_0}$에서 $e_{v_0}$으로 가는 연속 경로의 경로류이므로 $\pi_1(X_K, e_{v_0})$의 원소이다. 변 경로군 (3)의 두 조건을 확인한다.

(a) $\{u, v, z\} \in K$라 하자. 군양 (5)에 의해 $[(\lambda_{\tau_v})^-][\lambda_{\tau_v}]$는 상수 연속 경로의 경로류이므로
$$
\begin{aligned}
&\varphi(u, v)\,\varphi(v, z) \\
&= [\lambda_{\tau_u}][\lambda_{(u, v)}] \\
&\qquad [\lambda_{(v, z)}][(\lambda_{\tau_z})^-] \\
&= [\lambda_{\tau_u}][\lambda_{(u, z)}] \\
&\qquad [(\lambda_{\tau_z})^-] \\
&= \varphi(u, z)
\end{aligned}
$$
이다. 둘째 등식은 (1)의 (ii)와 (iii)을 변 경로 $(u, v, z)$에 쓴 것이다.

(b) $\{u, v\}$가 $\mathsf{T}$의 변이라 하자. $\tau_u$의 길이를 $k$라 한다.

- $\tau_u$가 $v$를 지나지 않으면 $\tau_u \cdot (u, v)$는 단사인 $\mathsf{T}$의 걸음, 곧 $v_0$에서 $v$로 가는 $\mathsf{T}$의 경로이다. [[unique-paths-in-a-tree|나무의 경로의 유일성]]의 (3)에 의해 $\tau_u \cdot (u, v) = \tau_v$이고, (1)의 (ii)에 의해 $\varphi(u, v) = [\lambda_{\tau_v}][(\lambda_{\tau_v})^-]$은 항등원이다.
- $\tau_u(i) = v$인 $0 \le i \le k$가 있으면, [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (2)의 (iii)에 의해 $\tau_u$의 $0$부터 $i$까지의 부분은 $v_0$에서 $v$로 가는 $\mathsf{T}$의 경로이고 $i$부터 $k$까지의 부분은 $v$에서 $u$로 가는 $\mathsf{T}$의 경로이다. $(v, u)$도 $v$에서 $u$로 가는 $\mathsf{T}$의 경로이므로, 경로의 유일성에 의해 앞의 부분은 $\tau_v$이고 뒤의 부분은 $(v, u)$이다. 따라서 $\tau_u = \tau_v \cdot (v, u)$이고
  $$
  \begin{aligned}
  \varphi(u, v) = {}&[\lambda_{\tau_v}][\lambda_{(v, u)}] \\
  &[\lambda_{(u, v)}][(\lambda_{\tau_v})^-]
  \end{aligned}
  $$
  이다. $\lambda_{(u, v)} = (\lambda_{(v, u)})^-$이므로 이것은 항등원이다.

그러므로 모든 $(u, v) \in A_K$에서 $\Psi(x_{uv}) = \varphi(u, v)$인 준동형 $\Psi$가 있다.

*닫힌 변 경로에서의 값.* $w$가 $v_0$에서 $z$로 가는 길이 $m$인 변 경로이면
$$
\Psi(x[w]) = [\lambda_w][(\lambda_{\tau_z})^-]
$$
임을 $m$에 대한 귀납으로 보인다. $m = 0$이면 $z = v_0$이고 양변은 항등원이다. $w = w_1 \cdot (y, z)$이고 $w_1$의 길이가 $m - 1$이면 변 경로군 (2)의 (i)과 귀납 가정에 의해
$$
\begin{aligned}
\Psi(x[w]) &= \Psi(x[w_1])\,\varphi(y, z) \\
&= [\lambda_{w_1}][(\lambda_{\tau_y})^-][\lambda_{\tau_y}] \\
&\qquad [\lambda_{(y, z)}][(\lambda_{\tau_z})^-] \\
&= [\lambda_w][(\lambda_{\tau_z})^-]
\end{aligned}
$$
이다. $z = v_0$이면 $\lambda_{\tau_z}$는 상수 연속 경로이므로 $\Psi(x[w]) = [\lambda_w]$이다. 변 경로군 (2)의 (iv)에 의해 모든 원소가 닫힌 변 경로의 값이므로 이런 준동형은 하나뿐이다.

**이름표.** $\gamma$가 $X_K$의 연속 경로이고 $N$이 자연수라 하자. $V(K)$의 원소의 열 $b_1, \dots, b_N$이 $1 \le i \le N$인 모든 $i$에서 $\gamma([\tfrac{i-1}{N}, \tfrac{i}{N}]) \subseteq \operatorname{st}_K(b_i)$를 만족하면 이 열을 $\gamma$의 **$N$등분 이름표**라 부르자(이 증명에서만 쓰는 이름).

*(L1)* $b$와 $b'$이 같은 $\gamma$의 $N$등분 이름표이면 $1 \le i \le N - 1$에서
$$
\{b_i, b_{i+1}, b_i', b_{i+1}'\} \in K
$$
이다. 점 $x = \gamma(\tfrac{i}{N})$은 네 열린 별에 모두 드므로 별 (3)의 (i)에 의해 이 집합은 $\operatorname{car}_K(x)$의 공집합이 아닌 부분집합이고, 실현 (2)의 (i)에 의해 $\operatorname{car}_K(x) \in K$이기 때문이다. 특히($b' = b$로 두면) $(b_1, \dots, b_N)$은 길이 $N - 1$인 변 경로이다. 또 $x = \gamma(0)$이나 $x = \gamma(1)$에 같은 말을 하면 $\{b_1, b_1'\}$과 $\{b_N, b_N'\}$도 $K$의 단체이다.

*(L2)* $\gamma(0) = e_a$이면 $b_1 = a$이고 $\gamma(1) = e_a$이면 $b_N = a$이다. $e_a \in \operatorname{st}_K(b_1)$이면 별 (1)의 (ii)에 의해 $b_1 = a$이기 때문이다. $b_N$도 같다.

*(L3)* $\gamma$가 $e_{v_0}$에서의 닫힌 연속 경로이고 $b$와 $b'$이 $\gamma$의 $N$등분 이름표이면, $(b_1, \dots, b_N)$과 $(b_1', \dots, b_N')$은 $v_0$에서의 닫힌 변 경로이고 값이 같다. 증명: 앞의 말은 (L2)이다. 처음 $k$개만 남긴 변 경로를 $b_{\le k} = (b_1, \dots, b_k)$로 쓰고 $1 \le k \le N$에서
$$
x[b_{\le k}]\,x_{b_kb_k'} = x_{b_1b_1'}\,x[b_{\le k}']
$$
임을 $k$에 대한 귀납으로 보인다. $k = 1$이면 양변은 $x_{b_1b_1'}$이다. $k$에서 성립하고 $k + 1 \le N$이면, (L1)에 의해 $\{b_k, b_{k+1}, b_{k+1}'\}$과 $\{b_k, b_k', b_{k+1}'\}$이 $K$의 단체이므로 변 경로군의 첫째 관계에 의해
$$
\begin{aligned}
&x[b_{\le k+1}]\,x_{b_{k+1}b_{k+1}'} \\
&= x[b_{\le k}]\,x_{b_kb_{k+1}}\,x_{b_{k+1}b_{k+1}'} \\
&= x[b_{\le k}]\,x_{b_kb_{k+1}'} \\
&= x[b_{\le k}]\,x_{b_kb_k'}\,x_{b_k'b_{k+1}'} \\
&= x_{b_1b_1'}\,x[b_{\le k}']\,x_{b_k'b_{k+1}'} \\
&= x_{b_1b_1'}\,x[b_{\le k+1}']
\end{aligned}
$$
이다. $k = N$으로 두면 $b_1 = b_1' = b_N = b_N' = v_0$이고 $x_{v_0v_0} = 1$이므로 두 값이 같다.

**(2)의 전사와 (3)의 (i).** $\gamma$가 $e_{v_0}$에서의 닫힌 연속 경로라 하자.

*이름표가 있다.* 별 (1)의 (i)과 (2)에 의해 $\{\gamma^{-1}(\operatorname{st}_K(v)) : v \in V(K)\}$는 $[0, 1]$의 열린 덮개이다. $[0, 1]$에 보통 거리의 부분공간 거리를 주면 [[metric-subspace-topology|거리 부분공간의 위상]]의 (2)에 의해 그 거리위상은 $[0, 1]$의 위상이고 [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)에 의해 콤팩트이다. [[lebesgue-number-lemma|르베그 수 보조정리]]의 (1)에 의해 이 덮개의 르베그 수 $\delta > 0$이 있다. [[archimedean-property|아르키메데스 성질]]의 (3)과 [[well-ordering-principle|정렬 원리]]의 (2)에 의해 $\tfrac{1}{N} < \delta$인 가장 작은 자연수 $N$이 있다. $1 \le i \le N$이면 $[\tfrac{i-1}{N}, \tfrac{i}{N}]$의 모든 점은 $\tfrac{i-1}{N}$에서 거리가 $\tfrac{1}{N} < \delta$ 이하이므로, 이 구간은 $\tfrac{i-1}{N}$을 가운데로 하는 반지름 $\delta$인 $[0, 1]$의 열린 공에 들고, 따라서 어떤 $v \in V(K)$의 $\gamma^{-1}(\operatorname{st}_K(v))$에 든다. 그런 정수 $v$ 가운데 가장 작은 것을 $b_i$라 하면($V(K)$는 정수의 유한집합이다) $b_1, \dots, b_N$은 $\gamma$의 $N$등분 이름표이다.

*$\gamma$와 견주기.* $p_i = \gamma(\tfrac{i}{N})$으로 두고, 준비 B의 $\gamma_k$, $\gamma_{\le k}$를 쓴다. $1 \le k \le N$에서
$$
\begin{aligned}
[\gamma_{\le k}] = {}&[\lambda_{(b_1, \dots, b_k)}] \\
&[\ell_{e_{b_k}, p_k}]
\end{aligned}
$$
임을 $k$에 대한 귀납으로 보인다. $p_k \in \operatorname{st}_K(b_k)$이므로 별 (4)의 (ii)에 의해 $e_{b_k}$와 $p_k$는 $\operatorname{conv}_K \operatorname{car}_K(p_k)$의 점이고, $\ell_{e_{b_k}, p_k}$는 정의되며, 별 (4)의 (iii)에 의해 그 값은 모두 $\operatorname{st}_K(b_k)$에 든다.

- $k = 1$: (L2)에 의해 $b_1 = v_0$이고 $\gamma_1$은 $e_{v_0} = e_{b_1}$에서 $p_1$로 가는 $\operatorname{st}_K(b_1)$의 연속 경로이다. $\ell_{e_{b_1}, p_1}$도 그러하므로 준비 A에 의해 $[\gamma_{\le 1}] = [\gamma_1] = [\ell_{e_{b_1}, p_1}]$이다. $\lambda_{(b_1)}$은 상수 연속 경로이다.
- $k$에서 $k + 1$로: $1 \le k \le N - 1$이고 $a = b_k$, $c = b_{k+1}$로 두자. $p_k$는 $\operatorname{st}_K(a)$와 $\operatorname{st}_K(c)$에 모두 드므로 $a$와 $c$는 $\sigma = \operatorname{car}_K(p_k)$의 원소이고, $e_a$, $p_k$, $e_c$는 $\operatorname{conv}_K \sigma$의 점이다. 준비 A에 의해 $[\ell_{e_a, p_k}][\ell_{p_k, e_c}] = [\ell_{e_a, e_c}] = [\lambda_{(a, c)}]$이다. 또 $\gamma_{k+1}$과 $\ell_{p_k, e_c} \ast \ell_{e_c, p_{k+1}}$은 둘 다 $p_k$에서 $p_{k+1}$로 가는 $\operatorname{st}_K(c)$의 연속 경로이므로 준비 A에 의해 $[\gamma_{k+1}] = [\ell_{p_k, e_c}][\ell_{e_c, p_{k+1}}]$이다. 준비 B와 귀납 가정, (1)의 (ii)에 의해
  $$
  \begin{aligned}
  &[\gamma_{\le k+1}] = [\gamma_{\le k}][\gamma_{k+1}] \\
  &= [\lambda_{(b_1, \dots, b_k)}][\ell_{e_a, p_k}] \\
  &\qquad [\ell_{p_k, e_c}][\ell_{e_c, p_{k+1}}] \\
  &= [\lambda_{(b_1, \dots, b_k)}][\lambda_{(a, c)}] \\
  &\qquad [\ell_{e_c, p_{k+1}}] \\
  &= [\lambda_{(b_1, \dots, b_{k+1})}] \\
  &\qquad [\ell_{e_c, p_{k+1}}]
  \end{aligned}
  $$
  이다.

$k = N$이면 $p_N = e_{v_0}$이고 (L2)에 의해 $b_N = v_0$이므로 $\ell_{e_{b_N}, p_N}$은 상수 연속 경로이다. 따라서 닫힌 변 경로 $w = (b_1, \dots, b_N)$에 대하여 $[\gamma] = [\lambda_w] = \Psi(x[w])$이다. $\gamma$는 $e_{v_0}$에서의 아무 닫힌 연속 경로였으므로 $\Psi$는 전사이고 (3)의 (i)이 성립한다.

**(2)의 단사.** $g \in \operatorname{Edg}(K, \mathsf{T})$이고 $\Psi(g)$가 항등원이라 하자. 변 경로군 (2)의 (iv)에 의해 $g = x[w]$인 $v_0$에서의 닫힌 변 경로 $w$가 있다. 그 길이 $m$이 $0$이면 $g = 1$이다. $m \ge 1$이라 하자. $[\lambda_w] = \Psi(g)$가 항등원이므로, $c$를 $e_{v_0}$의 상수 연속 경로라 하면 $\lambda_w$에서 $c$로의 경로 호모토피 $F : [0, 1] \times [0, 1] \to X_K$가 있다.

*격자.* $[0, 1] \times [0, 1]$에 [[metric-space-examples|거리공간의 예]]의 (4)의 최대 거리를 주면 [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)에 의해 그 거리위상은 곱위상이고, [[product-of-compact-spaces|튜브 보조정리와 두 콤팩트 공간의 곱]]의 (2)에 의해 콤팩트이다. 열린 덮개 $\{F^{-1}(\operatorname{st}_K(v)) : v \in V(K)\}$의 르베그 수를 $\delta > 0$이라 하고, $\tfrac{1}{M} < \delta$인 자연수 $M$을 잡아 $N = 2mM$으로 둔다. $\tfrac{1}{N} \le \tfrac{1}{M} < \delta$이다. $1 \le i, j \le N$에 대하여
$$
\begin{aligned}
R_{i,j} = {}&\bigl[\tfrac{i-1}{N}, \tfrac{i}{N}\bigr] \\
&\times \bigl[\tfrac{j-1}{N}, \tfrac{j}{N}\bigr]
\end{aligned}
$$
로 두면, $R_{i,j}$의 모든 점은 $(\tfrac{i-1}{N}, \tfrac{j-1}{N})$에서 최대 거리가 $\tfrac{1}{N}$ 이하이므로 $F(R_{i,j}) \subseteq \operatorname{st}_K(v)$인 $v \in V(K)$가 있다. 그런 정수 가운데 가장 작은 것을 $b^{(j)}_i$라 하고 $b^{(j)} = (b^{(j)}_1, \dots, b^{(j)}_N)$으로 둔다.

*줄을 올라간다.* $t \in [0, 1]$이면 $F_t(s) = F(s, t)$로 정한 $F_t$는 $e_{v_0}$에서의 닫힌 연속 경로이다(경로 호모토피와 경로류의 (1)). $\tfrac{j-1}{N} \le t \le \tfrac{j}{N}$이면 $b^{(j)}$는 $F_t$의 $N$등분 이름표이다. 그러므로 $1 \le j \le N - 1$이면 $b^{(j)}$와 $b^{(j+1)}$은 둘 다 $t = \tfrac{j}{N}$에서의 $F_t$의 이름표이고, (L3)에 의해 $x[b^{(j)}] = x[b^{(j+1)}]$이다. 따라서
$$
x[b^{(1)}] = x[b^{(N)}]
$$
이다.

*맨 윗줄.* $b^{(N)}$은 $F_1 = c$의 이름표이다. 모든 항이 $v_0$인 길이 $N$인 열도 $c$의 이름표이고 그 값은 $x_{v_0v_0} = 1$만 곱한 것이므로 $1$이다. (L3)에 의해 $x[b^{(N)}] = 1$이다.

*맨 아랫줄.* $b^{(1)}$은 $F_0 = \lambda_w$의 이름표이다. $\lambda_w$의 $N$등분 이름표 $d$를 하나 더 만든다. $1 \le i \le N$인 정수 $i$는 $1 \le j \le m$, $1 \le r \le 2M$인 정수 $j$, $r$로 $i = 2M(j - 1) + r$이라 정확히 한 가지로 쓰인다. $r \le M$이면 $d_i = w(j-1)$, $r > M$이면 $d_i = w(j)$로 둔다. $\tfrac{i-1}{N} \le t \le \tfrac{i}{N}$이고 $s = mt - j + 1$이면
$$
\tfrac{r-1}{2M} \le s \le \tfrac{r}{2M}
$$
이고 $\lambda_w(t) = (1 - s)e_{w(j-1)} + s\,e_{w(j)}$이다. $r \le M$이면 $1 - s \ge \tfrac{1}{2}$이므로 $\lambda_w(t)$의 $w(j-1)$ 자리의 좌표가 양수이고($w(j-1) = w(j)$이면 그 좌표는 $1$이다), $r > M$이면 $s \ge \tfrac{1}{2}$이므로 $w(j)$ 자리의 좌표가 양수이다. 따라서 $\lambda_w(t) \in \operatorname{st}_K(d_i)$이고 $d$는 이름표이다. $1 \le i \le N - 1$일 때 이웃한 두 항 $(d_i, d_{i+1})$은 $i = 2M(j-1) + M$이면 $(w(j-1), w(j))$이고 다른 $i$에서는 두 항이 같다. $x_{uu} = 1$이므로 $d$의 값은
$$
\begin{aligned}
x[d] &= x_{w(0)w(1)} \cdots \\
&\qquad x_{w(m-1)w(m)} \\
&= x[w]
\end{aligned}
$$
이다. (L3)에 의해 $x[b^{(1)}] = x[d] = x[w] = g$이다.

세 줄을 합치면 $g = 1$이다. 핵이 $\{1\}$이므로 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 $\Psi$는 단사이고, 전사이기도 하므로 동형사상이다.

**(3)의 (ii).** $\lambda_w$가 $\lambda_{w'}$과 경로 호모토픽인 것은 정확히 $[\lambda_w] = [\lambda_{w'}]$, 곧 $\Psi(x[w]) = \Psi(x[w'])$일 때이고, $\Psi$가 단사이므로 정확히 $x[w] = x[w']$일 때이다.

**(4)의 증명.** (2)를 $\mathsf{T}$와 $\mathsf{T}'$에 쓰면 두 변 경로군은 모두 $\pi_1(X_K, e_{v_0})$과 동형이다. $K$는 연결된 복합체이므로 실현의 경로 성분의 (6)에 의해 $X_K$는 경로연결 공간이고, [[change-of-base-point|밑점 바꾸기]]의 (7)에 의해 모든 $x \in X_K$에서 $\pi_1(X_K, x) \cong \pi_1(X_K, e_{v_0})$이다.

**(5)의 증명.** (4)와 변 경로군 (5)의 (i)에서 나온다.

**(6)의 증명.** 변 경로군 (5)의 (ii)에 의해 $K^{\le 2}$는 연결된 복합체이고 $\operatorname{Edg}(K^{\le 2}, \mathsf{T}) = \operatorname{Edg}(K, \mathsf{T})$이다. (4)를 $K$와 $K^{\le 2}$에 쓰면 두 기본군은 이 군과 동형이다.

**(7)의 증명.** $X_K$는 경로연결 공간이므로 단일연결 공간의 (1)에 의해 $X_K$가 단일연결인 것은 정확히 $\pi_1(X_K, e_{v_0})$의 원소가 하나뿐일 때이고, (2)에 의해 정확히 $\operatorname{Edg}(K, \mathsf{T})$의 원소가 하나뿐일 때이다.
:::

## 예시와 반례

:::example[사면체의 겉면]
$K$를 $\{1, 2, 3, 4\}$ 위의 단체의 둘레([[simplicial-complex-examples|단체 복합체의 예]]의 (2))라 합시다. 꼭짓점은 넷이고, 변은 여섯 개 모두, 삼각형은 네 개 모두 있으며 사면체의 속은 비어 있습니다. $1$에 붙은 세 변을 생성나무 $\mathsf{T}$로 잡으면 나무에 없는 변은 $\{2, 3\}$, $\{2, 4\}$, $\{3, 4\}$입니다. $2 \le u < v \le 4$이면 $\{1, u, v\}$가 채워져 있으므로
$$
x_{uv} = x_{1u}\,x_{uv} = x_{1v} = 1
$$
입니다. 따라서 $\operatorname{Edg}(K, \mathsf{T})$의 원소는 하나뿐이고, (7)에 의해 $X_K$는 단일연결입니다. 삼각형 $\{2, 3, 4\}$가 주는 관계는 쓰지 않았습니다. 그 삼각형을 빼내도 실현은 여전히 단일연결입니다.
:::

:::example[삼각형의 둘레를 한 바퀴 반 도는 경로]
$K$를 $\{1, 2, 3\}$ 위의 단체의 둘레라 하고 $\mathsf{T}$의 변을 $\{1, 2\}$, $\{1, 3\}$으로 잡습니다. $K^{(2)} = \emptyset$이므로 [[edge-path-group|변 경로군]]의 (6)에 의해 $\operatorname{Edg}(K, \mathsf{T})$는 $x_{23}$ 하나를 자유 기저로 갖습니다. $1$에서 출발해 한 바퀴를 돌고, 둘째 바퀴에서는 $3$까지 갔다가 되돌아오는 닫힌 변 경로
$$
\begin{aligned}
w = (&1, 2, 3, 1, \\
&2, 3, 2, 1)
\end{aligned}
$$
의 값은 $x_{12}x_{23}x_{31}x_{12}x_{23}x_{32}x_{21} = x_{23}$입니다. $(1, 2, 3, 1)$의 값도 $x_{23}$이므로 (3)의 (ii)에 의해 두 변 경로를 따라가는 연속 경로는 경로 호모토픽입니다. 반면 $(1, 3, 2, 1)$의 값은 $x_{32} = x_{23}^{-1}$이고 $x_{23}$의 위수는 무한하므로, 거꾸로 도는 경로는 이것과 경로 호모토픽이 아닙니다.
:::

:::counterexample[꽉 찬 삼각형과 그 둘레]
$\{1, 2, 3\}$ 위의 꽉 찬 단체 $K$와 그 둘레 $L$은 $1$-뼈대가 같습니다. $X_K$는 삼각형 하나의 기하적 단체이므로 [[realization-of-a-simplex-is-contractible|볼록집합과 단체의 실현은 축약가능하다]]의 (4)에 의해 축약가능하고, 따라서 기본군의 원소가 하나뿐입니다. $X_L$의 기본군은 앞의 예에 의해 $(\mathbb{Z}, +)$와 동형입니다. (6)에서 $2$를 $1$로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[$K$의 $1$-단체가 모두 $\mathsf{T}$의 변이면 $\pi_1(X_K, e_{v_0})$은 무엇인가?]
원소가 하나인 군입니다. 생성원 $x_{uv}$는 $u = v$이거나 $\{u, v\}$가 나무의 변인 것뿐이므로 모두 $1$입니다. $K$의 꼭짓점이 하나뿐인 경우도 여기에 들고, 그때 $X_K$는 한 점입니다.
:::

:::check[(1)의 (iii)에서 $w(j-1) = w(j+1)$이면 무슨 뜻인가?]
$\{w(j-1), w(j), w(j+1)\} = \{w(j-1), w(j)\}$이므로 가정은 늘 성립합니다. 변을 건넜다가 바로 되돌아온 두 걸음을 제자리에 머문 한 걸음으로 바꾸어도 경로류가 같다는 말입니다. 머문 걸음은 다시 (1)의 (iii)으로 뺄 수 있습니다.
:::

:::check[증명에서 $K$가 연결되어 있다는 것은 어디에 쓰이는가?]
생성나무 $\mathsf{T}$가 있다는 것, 그래서 모든 꼭짓점 $u$에 $v_0$에서 가는 $\tau_u$가 있다는 것에 쓰입니다. (4)에서 밑점을 아무 점으로 옮길 때도 $X_K$가 경로연결이라는 것을 씁니다. 연결이 아니면 밑점이 놓인 연결 성분의 부분 복합체에 이 정리를 쓰면 됩니다.
:::
