---
title: 변과 꼭짓점을 지울 때의 고윳값
title_en: Eigenvalues under Deletion of Edges and Vertices
aliases: [변을 지울 때의 라플라스 고윳값, 꼭짓점을 지울 때의 라플라스 고윳값, 부분그래프의 고윳값, 라플라스 고윳값의 끼임, eigenvalues of subgraphs, edge removal and eigenvalues, vertex removal and eigenvalues, Laplacian interlacing]
kind: theorem
field: combinatorics
msc: ["05C50", "15A42"]
level: undergrad
summary: 그래프에서 변이나 꼭짓점을 지울 때 인접 사상과 라플라스 사상의 크기순 고윳값이 번호마다 얼마나 움직이는지 어림한다. 변을 지우면 라플라스 고윳값은 커지지 않고, 하나를 지울 때 지우기 전과 뒤의 고윳값이 번갈아 끼인다. 꼭짓점을 지울 때는 지운 개수만큼 번호를 밀거나 값을 뺀 어림이 성립한다.
requires: [set-operations, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, absolute-value, sum-over-a-finite-set, dimension-of-subspace, rank-and-nullity, inner-product-space, norm-in-inner-product-space, self-adjoint-map, graph, degree-and-handshake-lemma, subgraph, symmetric-weight-operators, ordered-eigenvalues, courant-fischer-theorem, cauchy-interlacing-theorem, weyl-inequalities-for-eigenvalues, spectrum-closed-walks-and-diameter, spectra-of-complete-graphs-and-complements, spectra-of-cycles-and-paths, laplacian-eigenvalues-of-a-graph]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "11절 More eigenvalues 의 Subgraphs, 첫 문단과 Theorem 11.11, 11.12 와 증명, p.79; Theorem 11.13 과 증명, Theorem 11.14, p.80, Example 11.15, pp.80–81; 같은 절의 Eigenvalues of symmetric matrices: Cauchy and Weyl, Corollary 11.8, p.78; 10절의 Theorem 10.14, p.68"
    checked: original
    note: "Theorem 11.11 의 앞 문장이 (1)의 그래프 경우이고, 뒤 문장(유도 부분그래프의 인접 고윳값)은 코시의 끼임 정리 항목의 (2)에 있다. Theorem 11.12 의 식 (11), (12)가 (4)의 두 줄이고, Theorem 11.13 의 식 (13), (14)가 (2)의 (iii)과 (i)의 왼쪽 부등식, (ii)의 둘째 부등식이다. 출처의 α_k 는 큰 것부터, λ_k 는 작은 것부터 센 것이라 이 사이트의 λ^↓_k(G), λ^↑_k(L) 과 번호가 같다. 출처는 이 소절에서 연결 가정을 빼고 꼭짓점이 3개 이상이라는 가정은 둔다. 이 항목은 그 가정도 두지 않는다. Theorem 11.12 와 11.13 은 꼭짓점과 변을 하나씩 지운다. Theorem 11.14 는 변을 여럿 한꺼번에 지울 때의 인접 고윳값을 지운 변들로 된 그래프의 가장 큰 고윳값과 가장 작은 고윳값으로 어림하며, (2)의 (iii)은 지운 변이 하나인 경우이다. 이 항목의 (3)은 꼭짓점을 여럿 한꺼번에 지울 때의 라플라스 고윳값을 남은 꼭짓점마다 지운 이웃의 개수로 어림한다. (2)의 (i)의 오른쪽 부등식은 더하는 사상의 계수가 1 이라는 것에서 얻는다. Theorem 11.13 의 증명은 변을 지운 라플라스 행렬을 L′ = L + N 으로 적고 N 의 왼쪽 위 2 × 2 자리의 네 성분을 모두 −1 로 인쇄했다. 지운 변의 자리에서 L 의 성분은 −1, L′ 의 성분은 0 이므로 대각 밖의 두 성분은 1 이어야 한다. 어느 쪽이든 N 의 고윳값은 −2 하나와 0 뿐이어서 출처의 결론은 그대로이다. Theorem 11.12 의 증명은 지운 꼭짓점의 이웃 자리에만 −1 이 있는 대각행렬 N 의 가장 작은 고윳값을 −1 이라고 적는다. 지운 꼭짓점이 고립점이면 N 은 영행렬이고, 그때도 식 (12)는 성립한다. Theorem 10.14 는 가장 큰 라플라스 고윳값이 부분그래프로 갈 때 커지지 않는다고 말한다. 생성 부분그래프이면 (1)의 k = n 인 경우이고, 꼭짓점을 지운 유도 부분그래프이면 (3)의 k = n − |S| 인 경우이다. 일반 부분그래프는 둘을 이어 쓰면 된다. Example 11.15 는 모든 꼭짓점을 지나는 사이클이 있으면 그 사이클 그래프의 라플라스 고윳값이 원래 그래프의 것 이하라는 것을 해밀턴 사이클이 없다는 증명에 쓰는 길로 말하고, 페테르센 그래프에는 식 (15)를 쓴다. 확인 질문 '꼭짓점이 여섯인 그래프 $G$가 꼭짓점 $6$개인 사이클 그래프를 생성 부분그래프로 가지면 $\\lambda^\\uparrow_2(\\mathrm{L}_G)$는 얼마 이상인가?'도 같은 발상이다."
  - ref: sason-strongly-regular-friendship
    loc: "5절, Remark 5.1, p.20"
    checked: original
    note: "꼭짓점이 넷인 사이클 그래프에서 변 하나를 지워 경로 그래프를 만들면 인접 고윳값의 절댓값의 합이 커진다는 예이다. 반례 '변을 지워서 커진 인접 고윳값'처럼 변을 지울 때 인접 고윳값이 함께 작아지지는 않는다는 것을 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프, 이웃 집합 $\Gamma_G(x)$는 [[graph|그래프]], 생성 부분그래프, 유도 부분그래프 $G[W]$, 지운 그래프 $G - e$, $G - v$는 [[subgraph|부분그래프]]의 것이다. 대칭 무게 $a$와 $\mathrm{L}_a$, $a^G$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\uparrow_k$는 [[ordered-eigenvalues|크기순 고윳값]], $\lambda^\downarrow_k(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 것이다. 그래프 $H$에 대하여 $\mathrm{L}_{a^H}$를 $\mathrm{L}_H$로 줄여 쓴다.

$G = (V, E)$가 그래프이고 $n = |V|$라 하자. 다음이 성립한다.

1. (변을 여럿 지우기) $H$가 $G$의 생성 부분그래프이면 $1 \le k \le n$인 모든 $k$에서 $\lambda^\uparrow_k(\mathrm{L}_H) \le \lambda^\uparrow_k(\mathrm{L}_G)$이다. 더 일반적으로 $a$, $b$가 $V$ 위의 대칭 무게이고 $x \ne y$인 모든 $x, y \in V$에서 $b(x, y) \le a(x, y)$이면, 모든 $k$에서 $\lambda^\uparrow_k(\mathrm{L}_b) \le \lambda^\uparrow_k(\mathrm{L}_a)$이다. 무게가 음수여도 된다.
2. (변 하나를 지우기) $e \in E$라 하자.
   - (i) $1 \le k \le n$이면 $\lambda^\uparrow_k(\mathrm{L}_{G - e}) \le \lambda^\uparrow_k(\mathrm{L}_G)$이고, $1 \le k \le n - 1$이면 $\lambda^\uparrow_k(\mathrm{L}_G) \le \lambda^\uparrow_{k+1}(\mathrm{L}_{G - e})$이다.
   - (ii) $n$개의 차 $\lambda^\uparrow_k(\mathrm{L}_G) - \lambda^\uparrow_k(\mathrm{L}_{G - e})$는 모두 $0$ 이상이고 그 합은 $2$이다. 특히 모든 $k$에서 $\lambda^\uparrow_k(\mathrm{L}_G) \le \lambda^\uparrow_k(\mathrm{L}_{G - e}) + 2$이다.
   - (iii) 모든 $k$에서 $|\lambda^\downarrow_k(G - e) - \lambda^\downarrow_k(G)| \le 1$이다.
3. (꼭짓점을 여럿 지우기) $S \subseteq V$, $S \ne V$이고 $W = V - S$라 하자. $s$가 실수이고 모든 $x \in W$에서 $|\Gamma_G(x) \cap S| \le s$이면, $1 \le k \le |W|$인 모든 $k$에서
   $$
   \begin{aligned}
   \lambda^\uparrow_k(\mathrm{L}_G) - s &\le \lambda^\uparrow_k(\mathrm{L}_{G[W]}) \\
   &\le \lambda^\uparrow_{k + |S|}(\mathrm{L}_G)
   \end{aligned}
   $$
   이다. $s = |S|$는 늘 이 조건을 만족한다.
4. (꼭짓점 하나를 지우기) $n \ge 2$이고 $v \in V$이면 $1 \le k \le n - 1$인 모든 $k$에서
   $$
   \begin{aligned}
   \lambda^\downarrow_{k+1}(G) &\le \lambda^\downarrow_k(G - v) \\
   &\le \lambda^\downarrow_k(G), \\
   \lambda^\uparrow_k(\mathrm{L}_G) - 1 &\le \lambda^\uparrow_k(\mathrm{L}_{G - v}) \\
   &\le \lambda^\uparrow_{k+1}(\mathrm{L}_G)
   \end{aligned}
   $$
   이다.
:::

:::english
Graphs and the neighbourhood $\Gamma_G(x)$ are as in the entry on graphs; spanning subgraphs, the induced subgraph $G[W]$ and the graphs $G - e$, $G - v$ obtained by deletion are as in the entry on subgraphs. Symmetric weights $a$, the maps $\mathrm{L}_a$ and the weight $a^G$ are as in the entry on the two maps of a symmetric weight, $\lambda^\uparrow_k$ is as in the entry on ordered eigenvalues, and $\lambda^\downarrow_k(G)$ is as in the entry on closed walks, diameter and the spectrum. For a graph $H$ we abbreviate $\mathrm{L}_{a^H}$ to $\mathrm{L}_H$.

Let $G = (V, E)$ be a graph and $n = |V|$. The following hold.

1. (Deleting several edges) If $H$ is a spanning subgraph of $G$, then $\lambda^\uparrow_k(\mathrm{L}_H) \le \lambda^\uparrow_k(\mathrm{L}_G)$ for every $k$ with $1 \le k \le n$. More generally, if $a$ and $b$ are symmetric weights on $V$ with $b(x, y) \le a(x, y)$ for all $x, y \in V$ with $x \ne y$, then $\lambda^\uparrow_k(\mathrm{L}_b) \le \lambda^\uparrow_k(\mathrm{L}_a)$ for every $k$. The weights may be negative.
2. (Deleting one edge) Let $e \in E$.
   - (i) If $1 \le k \le n$, then $\lambda^\uparrow_k(\mathrm{L}_{G - e}) \le \lambda^\uparrow_k(\mathrm{L}_G)$, and if $1 \le k \le n - 1$, then $\lambda^\uparrow_k(\mathrm{L}_G) \le \lambda^\uparrow_{k+1}(\mathrm{L}_{G - e})$.
   - (ii) The $n$ differences $\lambda^\uparrow_k(\mathrm{L}_G) - \lambda^\uparrow_k(\mathrm{L}_{G - e})$ are all nonnegative and their sum is $2$. In particular $\lambda^\uparrow_k(\mathrm{L}_G) \le \lambda^\uparrow_k(\mathrm{L}_{G - e}) + 2$ for every $k$.
   - (iii) $|\lambda^\downarrow_k(G - e) - \lambda^\downarrow_k(G)| \le 1$ for every $k$.
3. (Deleting several vertices) Let $S \subseteq V$, $S \ne V$ and $W = V - S$. If $s$ is a real number with $|\Gamma_G(x) \cap S| \le s$ for all $x \in W$, then for every $k$ with $1 \le k \le |W|$
   $$
   \begin{aligned}
   \lambda^\uparrow_k(\mathrm{L}_G) - s &\le \lambda^\uparrow_k(\mathrm{L}_{G[W]}) \\
   &\le \lambda^\uparrow_{k + |S|}(\mathrm{L}_G).
   \end{aligned}
   $$
   The number $s = |S|$ always satisfies this condition.
4. (Deleting one vertex) If $n \ge 2$ and $v \in V$, then for every $k$ with $1 \le k \le n - 1$
   $$
   \begin{aligned}
   \lambda^\downarrow_{k+1}(G) &\le \lambda^\downarrow_k(G - v) \\
   &\le \lambda^\downarrow_k(G), \\
   \lambda^\uparrow_k(\mathrm{L}_G) - 1 &\le \lambda^\uparrow_k(\mathrm{L}_{G - v}) \\
   &\le \lambda^\uparrow_{k+1}(\mathrm{L}_G).
   \end{aligned}
   $$
:::

## 직관

라플라스 사상의 이차식은 변마다 양 끝의 값의 차를 제곱해 더한 것입니다. 변을 지우면 더할 항이 줄어들므로 이차식은 모든 함수에서 작아지거나 그대로이고, $k$번째 고윳값은 이차식의 최댓값과 최솟값으로 정해지므로 함께 커지지 않습니다. 이것이 (1)입니다.

변을 하나만 지울 때는 더 말할 수 있습니다. 지운 변의 항 $(f(p) - f(q))^2$은 $f(p) = f(q)$라는 조건 하나로 사라집니다. 조건 하나는 고윳값의 번호를 하나 미는 만큼의 힘밖에 없습니다. 그래서 지우기 전과 뒤의 고윳값을 작은 것부터 적으면
$$
\begin{aligned}
\lambda^\uparrow_1(\mathrm{L}_{G-e}) &\le \lambda^\uparrow_1(\mathrm{L}_G) \\
&\le \lambda^\uparrow_2(\mathrm{L}_{G-e}) \\
&\le \lambda^\uparrow_2(\mathrm{L}_G) \le \cdots
\end{aligned}
$$
처럼 번갈아 끼입니다. 고윳값의 합은 차수의 합이라 꼭 $2$만큼 줄고, 이 $2$를 $n$개의 고윳값이 나눠 가집니다.

꼭짓점을 지울 때는 인접 사상과 라플라스 사상이 다르게 움직입니다. 인접 사상은 행과 열을 지운 것이므로 끼임 정리가 그대로 맞습니다. 라플라스 사상에서는 지운 꼭짓점으로 가던 변도 함께 사라지고, 그만큼 남은 꼭짓점의 차수가 줄어듭니다. 행과 열을 지운 것에서 이 대각성분을 한 번 더 덜어 내야 하므로 어림에 $s$가 붙습니다.

## 증명

:::idea
지운 변의 무게만으로 만든 라플라스 사상은 이차식이 $0$ 이상이고 계수가 $1$이다. 여기에 바일 부등식을 쓴다. 꼭짓점을 지울 때는 $S$에서 $0$인 함수의 공간으로 줄인 사상에서 대각인 사상 하나를 뺀다.
:::

:::hint
$e = \{p, q\}$ 하나만 변으로 갖는 그래프의 라플라스 사상은 $f$를 $(f(p) - f(q))(e_p - e_q)$로 보냅니다.
:::

:::hint
(3)에서는 $W$ 위의 함수 $g$를 $S$에서 $0$으로 늘린 $\hat{g}$에 $\mathrm{L}_G$를 쓰고, $x \in W$에서의 값을 $\mathrm{L}_{G[W]} g(x)$와 견주어 보십시오.
:::

:::proof
**(1).** $c$를 $x \ne y$이면 $c(x, y) = a(x, y) - b(x, y)$, $c(x, x) = 0$인 대칭 무게라 하자. [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (7)에 의해 $\mathrm{L}_a - \mathrm{L}_b$는 무게 $a - b$의 라플라스 사상이고, 같은 항목의 (2)의 (iii)에 의해 그것은 $\mathrm{L}_c$와 같다. $c$의 값은 모두 $0$ 이상이므로 같은 항목의 (3)의 (iii)에 의해 모든 $f \in \mathbb{R}^V$에서 $\langle \mathrm{L}_c f, f \rangle \ge 0$이다. $\mathrm{L}_a = \mathrm{L}_b + \mathrm{L}_c$에 [[weyl-inequalities-for-eigenvalues|바일 부등식]]의 (2)의 (ii)를 쓰면 $\lambda^\uparrow_k(\mathrm{L}_b) \le \lambda^\uparrow_k(\mathrm{L}_a)$이다. $H$가 $G$의 생성 부분그래프이면 $H$의 변은 모두 $G$의 변이므로 모든 $x, y$에서 $a^H(x, y) \le a^G(x, y)$이고, $a = a^G$, $b = a^H$로 두면 된다.

**(2).** $e = \{p, q\}$라 하고 $c = a^G - a^{G - e}$라 하자. $c(p, q) = c(q, p) = 1$이고 다른 값은 $0$이다. 대칭 무게가 정하는 두 사상의 (7)에 의해 $\mathrm{L}_G = \mathrm{L}_{G - e} + \mathrm{L}_c$이고, 정의에서 모든 $f$에 대하여
$$
\mathrm{L}_c f = (f(p) - f(q))(e_p - e_q)
$$
이다. 실제로 $p$에서의 값은 $f(p) - f(q)$, $q$에서의 값은 $f(q) - f(p)$, 다른 점에서의 값은 $0$이다. 따라서 $\mathrm{L}_c$의 상은 $\operatorname{span}(e_p - e_q)$의 부분공간이고, [[dimension-of-subspace|부분공간의 차원]]의 (4)와 (5)에 의해 $\operatorname{rank} \mathrm{L}_c \le 1$이다.

(i) 첫째 부등식은 (1)이다. $\mathrm{L}_c$의 이차식이 $0$ 이상이고 계수가 $1$ 이하이므로, $k + 1 \le n$인 $k$에서 바일 부등식의 (3)을 $r = 1$로 쓰면 둘째 부등식이 나온다.

(ii) 차가 $0$ 이상이라는 것은 (i)이다. [[laplacian-eigenvalues-of-a-graph|라플라스 고윳값과 연결 성분]]의 (3)에 의해 $\mathrm{L}_G$의 크기순 고윳값의 합은 $2|E|$이고 $\mathrm{L}_{G - e}$의 것은 $2(|E| - 1)$이므로 차의 합은 $2$이다. $0$ 이상인 수들의 합이 $2$이므로 각각은 $2$ 이하이다.

(iii) 같은 (7)에 의해 $\mathrm{M}_{a^{G - e}} = \mathrm{M}_{a^G} + T$이고 $T = -\mathrm{M}_c$이다. 대칭 무게가 정하는 두 사상의 (3)의 (i)에 의해 $\langle Tf, f \rangle = -2 f(p) f(q)$이고, $(|f(p)| - |f(q)|)^2 \ge 0$이므로
$$
\begin{aligned}
|\langle Tf, f \rangle| &= 2 |f(p)|\,|f(q)| \\
&\le f(p)^2 + f(q)^2 \\
&\le \lVert f \rVert^2
\end{aligned}
$$
이다. 바일 부등식의 (2)의 (iii)에 $r = 1$을 넣으면 된다.

**(3).** $W \ne \emptyset$이고 $m = |W|$라 하면 $m = n - |S|$이다. $W$ 위의 함수 $g$를 $S$에서 $0$으로 늘린 함수를 $\hat{g} \in \mathbb{R}^V$로, 이런 함수 전체의 공간을 $U$로 쓴다. 대칭 무게가 정하는 두 사상의 (5)의 (i)에 의해 $\dim U = m$이고, $R g = \hat{g}$인 $R : \mathbb{R}^W \to U$는 내적을 보존하는 전단사인 선형사상이다. $x \in W$에 대하여 $s_x = |\Gamma_G(x) \cap S|$라 하고, $Q : \mathbb{R}^W \to \mathbb{R}^W$를 $Qg(x) = s_x g(x)$로 정하자. $\langle Qg, w \rangle = \sum_{x \in W} s_x g(x) w(x)$이므로 $Q$는 자기수반이다. [[courant-fischer-theorem|쿠란트–피셔 정리]]의 줄인 사상 $T_U$를 $T = \mathrm{L}_G$로 만든다.

$g \in \mathbb{R}^W$, $x \in W$라 하자. $x$의 이웃 $y$ 가운데 $S$에 있는 것에서는 $\hat{g}(x) - \hat{g}(y) = g(x)$이고, $W$에 있는 것은 [[subgraph|부분그래프]]의 (4)의 (ii)에 의해 정확히 $G[W]$에서의 $x$의 이웃이므로
$$
\begin{aligned}
&\mathrm{L}_G \hat{g}(x) \\
&= \sum_{y \in \Gamma_{G[W]}(x)} (g(x) - g(y)) + s_x g(x) \\
&= (\mathrm{L}_{G[W]} + Q) g(x)
\end{aligned}
$$
이다. 따라서 모든 $w \in \mathbb{R}^W$에서
$$
\begin{aligned}
\langle T_U \hat{g}, \hat{w} \rangle &= \langle \mathrm{L}_G \hat{g}, \hat{w} \rangle \\
&= \langle (\mathrm{L}_{G[W]} + Q) g, w \rangle \\
&= \langle R (\mathrm{L}_{G[W]} + Q) g, \hat{w} \rangle
\end{aligned}
$$
이다. $T_U \hat{g}$와 $R(\mathrm{L}_{G[W]} + Q)g$는 모두 $U$의 원소이고 $\hat{w}$는 $U$의 모든 원소가 되므로 둘은 같다. 곧 $R \circ (\mathrm{L}_{G[W]} + Q) = T_U \circ R$이고, [[ordered-eigenvalues|크기순 고윳값]]의 (2)의 (ii)에 의해 두 사상 $\mathrm{L}_{G[W]} + Q$와 $T_U$의 크기순 고윳값은 같다. [[cauchy-interlacing-theorem|코시의 끼임 정리]]의 (1)의 (i)에서 $n - m = |S|$이므로 $1 \le k \le m$이면
$$
\begin{aligned}
\lambda^\uparrow_k(\mathrm{L}_G) &\le \lambda^\uparrow_k(\mathrm{L}_{G[W]} + Q) \\
&\le \lambda^\uparrow_{k + |S|}(\mathrm{L}_G)
\end{aligned}
$$
이다. 한편 모든 $g$에서 $0 \le \langle Qg, g \rangle \le s \lVert g \rVert^2$이다. 왼쪽 부등식과 바일 부등식의 (2)의 (ii)에서 $\lambda^\uparrow_k(\mathrm{L}_{G[W]}) \le \lambda^\uparrow_k(\mathrm{L}_{G[W]} + Q)$이고, 이것이 둘째 부등식을 준다. 오른쪽 부등식과 크기순 고윳값의 (3)에서 $Q$의 가장 큰 고윳값은 $s$ 이하이므로, 바일 부등식의 (2)의 (i)에 의해 $\lambda^\uparrow_k(\mathrm{L}_{G[W]} + Q) \le \lambda^\uparrow_k(\mathrm{L}_{G[W]}) + s$이고, 이것이 첫째 부등식을 준다. $\Gamma_G(x) \cap S \subseteq S$이므로 $s = |S|$로 둘 수 있다.

**(4).** 첫 줄은 코시의 끼임 정리의 (2)를 $V - \{v\}$에 쓴 것이고, 둘째 줄은 (3)에서 $S = \{v\}$, $s = 1$로 둔 것이다.
:::

## 예시와 반례

:::example[완전그래프에서 변 하나를 지우기]
$n \ge 2$이고 $G$가 $V$ 위의 완전그래프이면 [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (2)에 의해 $\mathrm{L}_G$의 고윳값은 $0$ 하나와 $n - 1$개의 $n$입니다. $e = \{p, q\}$를 지우면 (2)의 (i)에 의해 $2 \le k \le n - 1$이면 $n \le \lambda^\uparrow_{k+1}(\mathrm{L}_{G-e}) \le n$이므로 셋째부터 끝까지의 고윳값은 그대로 $n$입니다. 합이 $2$만큼 줄어야 하므로 둘째 고윳값이 $n - 2$입니다. 줄어든 $2$를 고윳값 하나가 모두 떠맡은 것이라 (ii)의 어림이 등호입니다.
:::

:::example[완전그래프에서 꼭짓점 하나를 지우기]
$n \ge 3$이고 $G$가 $V$ 위의 완전그래프이면 $G - v$도 완전그래프이고 라플라스 고윳값은 $0$과 $n - 2$개의 $n - 1$입니다. $2 \le k \le n - 1$이면 $\lambda^\uparrow_k(\mathrm{L}_{G - v}) = n - 1 = \lambda^\uparrow_k(\mathrm{L}_G) - 1$이므로 (4)의 셋째 부등식이 등호입니다. 남은 꼭짓점이 모두 $v$의 이웃이어서 차수가 모두 $1$씩 줄어든 경우입니다.
:::

:::counterexample[꼭짓점을 지워서 커진 라플라스 고윳값]
$V = \{1, 2, 3, 4\}$에서 $1, 2, 3$이 서로 인접하고 $4$는 $3$과만 인접한 그래프의 라플라스 고윳값은 $0, 1, 3, 4$입니다. 차례로 $(1, 1, 1, 1)$, $(1, 1, 0, -2)$, $(1, -1, 0, 0)$, $(1, 1, -3, 1)$이 고유함수입니다. $4$를 지우면 $K_3$이 남아 둘째 고윳값이 $1$에서 $3$으로 커집니다. (1)의 단조성은 꼭짓점을 그대로 두고 변만 지울 때의 것입니다. (4)는 $3 \le \lambda^\uparrow_3(\mathrm{L}_G) = 3$으로 등호입니다.
:::

:::counterexample[변을 지워서 커진 인접 고윳값]
$K_2$의 인접 고윳값은 $1, -1$이고 변을 지우면 $0, 0$입니다. 첫째 고윳값은 $1$만큼 줄고 둘째 고윳값은 $1$만큼 늘었습니다. 인접 사상에서는 대각합이 늘 $0$이므로 하나가 줄면 다른 것이 늘어야 합니다. 그래서 (2)의 (iii)에는 절댓값이 필요하고, 이 예에서 등호입니다.
:::

## 확인 질문

:::check[변 하나를 지웠을 때 서로 다른 두 번호의 라플라스 고윳값이 모두 $1.5$만큼 줄어들 수 있는가?]
없습니다. (2)의 (ii)에 의해 줄어든 양은 모두 $0$ 이상이고 합이 $2$입니다. 두 고윳값이 $1.5$씩 줄면 합이 $3$ 이상이 됩니다.
:::

:::check[꼭짓점이 여섯인 그래프 $G$가 꼭짓점 $6$개인 사이클 그래프를 생성 부분그래프로 가지면 $\lambda^\uparrow_2(\mathrm{L}_G)$는 얼마 이상인가?]
$1$ 이상입니다. [[spectra-of-cycles-and-paths|사이클 그래프와 경로 그래프의 스펙트럼]]의 (2)에 의해 이 사이클 그래프의 둘째로 작은 라플라스 고윳값은 $2 - 2\cos(2\pi/6) = 1$이고, (1)에 의해 변을 더한 $G$의 것은 그 이상입니다. 거꾸로 꼭짓점이 여섯이고 이 고윳값이 $1$보다 작은 그래프에는 꼭짓점 여섯을 모두 지나는 사이클이 없습니다.
:::
