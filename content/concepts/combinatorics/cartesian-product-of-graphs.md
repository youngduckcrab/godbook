---
title: 그래프의 데카르트 곱과 스펙트럼
title_en: Cartesian Products of Graphs and Their Spectra
aliases: [그래프의 데카르트 곱, 데카르트 곱의 고윳값, 격자 그래프, 룩 그래프, Cartesian product of graphs, box product, grid graph, rook's graph]
kind: theorem
field: combinatorics
msc: ["05C50", "05C76"]
level: undergrad
summary: 두 그래프의 꼭짓점의 쌍에서 한 자리만 변을 따라 움직이게 한 것이 데카르트 곱이다. 두 그래프의 고유함수를 곱하면 데카르트 곱의 고유함수가 되고, 그 고윳값은 두 고윳값의 합이다. 인접 사상과 라플라스 사상의 고윳값이 모두 이렇게 나온다는 것과, 연결인지와 거리가 자리마다의 것으로 정해진다는 것을 증명한다.
requires: [set-operations, cartesian-product, function, function-composition, injective-surjective-bijective, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, square-root-exists, maximum-of-finite-set, sum-over-a-finite-set, function-space-on-a-finite-set, linear-independence, eigenvalue-and-eigenvector, inner-product-space, orthonormal-list, orthonormal-basis, graph, degree-and-handshake-lemma, graph-isomorphism, walk-and-path-in-a-graph, components-of-a-graph, symmetric-weight-operators, ordered-eigenvalues, spectrum-closed-walks-and-diameter, spectra-of-complete-graphs-and-complements]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "1절 Graphs 의 곱 그래프의 정의와 K_n × K_n, p.6; 8절 Eigenvalues of graphs 의 First examples, Rule 8.9, Example 8.10, p.50; 3절 Regular graphs I 의 Example 3.5, pp.14–15"
    checked: original
    note: "p.6 이 정의이고 Rule 8.9 가 (3)이다. 출처는 곱을 × 로 쓰고, 두 등식의 확인을 독자에게 맡긴다('The verification is left to the reader'). 고유함수의 곱들이 서로 직교하므로 다른 고윳값이 없다는 논법은 출처의 것이다. 출처의 p.6 은 n × n 판 위의 룩의 움직임으로 K_n × K_n 을 설명하며, 예시 '같은 줄에 있으면 이은 격자점'이 같은 그래프이다. 그 쪽의 Figure 5 가 K₃ × K₃ 이고, Example 3.5 는 K₄ × K₄ 를 다룬다. 예시 '변 두 개로 만든 정사각형'은 Example 8.10 에서 n = 2 인 경우이다."
  - ref: sason-strongly-regular-friendship
    loc: "3절, Definition 3.1, Example 3.1, p.14"
    checked: original
    note: "기호 □ 와 Cartesian product 라는 이름을 쓰는 정의이다. Example 3.1 은 K₄ □ K₄ 를 강한 정칙 그래프의 예로 든다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.14.5 Cartesian products, Definition 2.14.11, p.74; 6.1절, Example 6.1.5, p.294"
    checked: original
    note: "같은 정의이고 기호는 × 이다. Example 6.1.5 의 (n, m)-grid graph 는 두 경로 그래프의 데카르트 곱이다."
  - ref: richey-shutty-stover-alon-boppana
    loc: "부록의 목록, p.21"
    checked: original
    note: "삼각기둥의 그래프 Y₂ 의 인접 고윳값을 3, 1, 0, 0, −2, −2 로 적는다. 확인 질문 '$K_2 \\mathbin{\\square} K_3$의 라플라스 고윳값과 지름은?'의 그래프이고, 답의 라플라스 고윳값은 3 에서 이 수들을 뺀 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프와 이웃 집합 $\Gamma_G(x)$는 [[graph|그래프]], 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 그래프의 동형은 [[graph-isomorphism|그래프의 동형]], 이어져 있다는 것과 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. $a^G$, $\mathrm{M}_a$, $\mathrm{L}_a$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_k$, $\lambda^\uparrow_k$는 [[ordered-eigenvalues|크기순 고윳값]], $\lambda^\downarrow_k(G)$, 거리 $\operatorname{dist}_G$, 지름 $\operatorname{diam}(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]], 고윳값을 늘어놓은 것이라는 말은 [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 것이다. 아래에서 $G = (V, E)$와 $G' = (V', E')$은 그래프이고 $n = |V|$, $n' = |V'|$이다.

**데카르트 곱.** 꼭짓점 집합이 $V \times V'$이고, $(x, x')$과 $(y, y')$이 인접한 것이 정확히 다음 둘 가운데 하나가 성립할 때인 그래프를 $G$와 $G'$의 **데카르트 곱**(Cartesian product)이라 하고 $G \mathbin{\square} G'$으로 쓴다.

- $\{x, y\} \in E$이고 $x' = y'$이다.
- $x = y$이고 $\{x', y'\} \in E'$이다.

집합의 데카르트 곱은 곱집합 $V \times V'$이고, 여기서는 그 위의 그래프를 가리킨다. 자리마다 같거나 인접하면 잇는 그래프의 강한 곱과는 다르다.

**자리마다 곱한 함수.** $f \in \mathbb{R}^V$, $f' \in \mathbb{R}^{V'}$일 때 $(x, x')$에서의 값이 $f(x) f'(x')$인 함수를 $f \diamond f' \in \mathbb{R}^{V \times V'}$으로 쓴다.

다음이 성립한다.

1. (그래프와 차수) $G \mathbin{\square} G'$은 그래프이다. $(x, x')$의 이웃 집합은 서로소인 두 집합 $\Gamma_G(x) \times \{x'\}$과 $\{x\} \times \Gamma_{G'}(x')$의 합집합이고, 차수는 $\deg_G(x) + \deg_{G'}(x')$이다. 변의 개수는 $n'|E| + n|E'|$이다.
2. (동형) $\varphi$가 $G$에서 $H$로, $\varphi'$이 $G'$에서 $H'$으로의 동형사상이면 $(x, x')$을 $(\varphi(x), \varphi'(x'))$으로 보내는 함수는 $G \mathbin{\square} G'$에서 $H \mathbin{\square} H'$으로의 동형사상이다. $(x, x')$을 $(x', x)$로 보내는 함수는 $G \mathbin{\square} G'$에서 $G' \mathbin{\square} G$로의 동형사상이다.
3. (스펙트럼) $b = a^{G \mathbin{\square} G'}$이라 하자.
   - (i) $f \in \mathbb{R}^V$, $f' \in \mathbb{R}^{V'}$이면
     $$
     \begin{aligned}
     &\mathrm{M}_b(f \diamond f') \\
     &= (\mathrm{M}_{a^G} f) \diamond f' \\
     &\quad + f \diamond (\mathrm{M}_{a^{G'}} f'), \\
     &\mathrm{L}_b(f \diamond f') \\
     &= (\mathrm{L}_{a^G} f) \diamond f' \\
     &\quad + f \diamond (\mathrm{L}_{a^{G'}} f')
     \end{aligned}
     $$
     이다.
   - (ii) $u_1, \dots, u_n$이 $\mathbb{R}^V$의 정규직교 기저이고 $u'_1, \dots, u'_{n'}$이 $\mathbb{R}^{V'}$의 정규직교 기저이면, $1 \le j \le n$, $1 \le k \le n'$에 대한 $nn'$개의 함수 $u_j \diamond u'_k$는 $\mathbb{R}^{V \times V'}$에서 모두 노름이 $1$이고 서로 직교한다.
   - (iii) $G \mathbin{\square} G'$의 크기순 고윳값은 $1 \le j \le n$, $1 \le k \le n'$에 대한 $\lambda^\downarrow_j(G) + \lambda^\downarrow_k(G')$을 늘어놓은 것이다. $\mathrm{L}_b$의 크기순 고윳값은 $\lambda^\uparrow_j(\mathrm{L}_{a^G}) + \lambda^\uparrow_k(\mathrm{L}_{a^{G'}})$을 늘어놓은 것이다.
4. (연결) $(x, x')$과 $(y, y')$이 $G \mathbin{\square} G'$에서 이어져 있는 것은 정확히 $x$와 $y$가 $G$에서 이어져 있고 $x'$과 $y'$이 $G'$에서 이어져 있을 때이다. $G \mathbin{\square} G'$이 연결 그래프인 것은 정확히 $G$와 $G'$이 둘 다 연결 그래프일 때이다.
5. (거리) (4)의 조건이 성립하면
   $$
   \begin{aligned}
   &\operatorname{dist}_{G \mathbin{\square} G'}\bigl((x, x'), (y, y')\bigr) \\
   &\quad = \operatorname{dist}_G(x, y) + \operatorname{dist}_{G'}(x', y')
   \end{aligned}
   $$
   이다. $G$와 $G'$이 연결 그래프이면 $\operatorname{diam}(G \mathbin{\square} G') = \operatorname{diam}(G) + \operatorname{diam}(G')$이다.
:::

:::english
Graphs, the neighbour sets $\Gamma_G(x)$, degrees, isomorphisms of graphs, being joined, and connected graphs are as in the entries on those notions. The weight $a^G$ and the operators $\mathrm{M}_a$, $\mathrm{L}_a$ are those of the entry on the two operators defined by a symmetric weight, $\lambda^\downarrow_k$, $\lambda^\uparrow_k$ those of the entry on ordered eigenvalues, $\lambda^\downarrow_k(G)$, the distance $\operatorname{dist}_G$ and the diameter $\operatorname{diam}(G)$ those of the entry on closed walks, diameter, and the spectrum, and the phrase that the ordered eigenvalues are a listing is that of the entry on the spectra of complete graphs and complements. Below, $G = (V, E)$ and $G' = (V', E')$ are graphs, $n = |V|$ and $n' = |V'|$.

**Cartesian product.** The graph with vertex set $V \times V'$ in which $(x, x')$ and $(y, y')$ are adjacent exactly when one of the following two conditions holds is called the **Cartesian product** of $G$ and $G'$ and is written $G \mathbin{\square} G'$.

- $\{x, y\} \in E$ and $x' = y'$.
- $x = y$ and $\{x', y'\} \in E'$.

The Cartesian product of sets is $V \times V'$; here the name refers to a graph on that set. It differs from the strong product of graphs, which joins two pairs when they are equal or adjacent in each coordinate.

**Coordinatewise products of functions.** For $f \in \mathbb{R}^V$ and $f' \in \mathbb{R}^{V'}$, the function whose value at $(x, x')$ is $f(x) f'(x')$ is written $f \diamond f' \in \mathbb{R}^{V \times V'}$.

The following hold.

1. (A graph, and its degrees) $G \mathbin{\square} G'$ is a graph. The neighbour set of $(x, x')$ is the union of the two disjoint sets $\Gamma_G(x) \times \{x'\}$ and $\{x\} \times \Gamma_{G'}(x')$, and its degree is $\deg_G(x) + \deg_{G'}(x')$. The number of edges is $n'|E| + n|E'|$.
2. (Isomorphisms) If $\varphi$ is an isomorphism from $G$ to $H$ and $\varphi'$ is one from $G'$ to $H'$, then the function sending $(x, x')$ to $(\varphi(x), \varphi'(x'))$ is an isomorphism from $G \mathbin{\square} G'$ to $H \mathbin{\square} H'$. The function sending $(x, x')$ to $(x', x)$ is an isomorphism from $G \mathbin{\square} G'$ to $G' \mathbin{\square} G$.
3. (Spectrum) Let $b = a^{G \mathbin{\square} G'}$.
   - (i) If $f \in \mathbb{R}^V$ and $f' \in \mathbb{R}^{V'}$, then
     $$
     \begin{aligned}
     &\mathrm{M}_b(f \diamond f') \\
     &= (\mathrm{M}_{a^G} f) \diamond f' \\
     &\quad + f \diamond (\mathrm{M}_{a^{G'}} f'), \\
     &\mathrm{L}_b(f \diamond f') \\
     &= (\mathrm{L}_{a^G} f) \diamond f' \\
     &\quad + f \diamond (\mathrm{L}_{a^{G'}} f').
     \end{aligned}
     $$
   - (ii) If $u_1, \dots, u_n$ is an orthonormal basis of $\mathbb{R}^V$ and $u'_1, \dots, u'_{n'}$ is an orthonormal basis of $\mathbb{R}^{V'}$, then the $nn'$ functions $u_j \diamond u'_k$ with $1 \le j \le n$, $1 \le k \le n'$ all have norm $1$ and are pairwise orthogonal in $\mathbb{R}^{V \times V'}$.
   - (iii) The ordered eigenvalues of $G \mathbin{\square} G'$ are a listing of the numbers $\lambda^\downarrow_j(G) + \lambda^\downarrow_k(G')$ with $1 \le j \le n$, $1 \le k \le n'$. The ordered eigenvalues of $\mathrm{L}_b$ are a listing of the numbers $\lambda^\uparrow_j(\mathrm{L}_{a^G}) + \lambda^\uparrow_k(\mathrm{L}_{a^{G'}})$.
4. (Connectedness) $(x, x')$ and $(y, y')$ are joined in $G \mathbin{\square} G'$ exactly when $x$ and $y$ are joined in $G$ and $x'$ and $y'$ are joined in $G'$. The graph $G \mathbin{\square} G'$ is connected exactly when both $G$ and $G'$ are connected.
5. (Distance) If the condition in (4) holds, then
   $$
   \begin{aligned}
   &\operatorname{dist}_{G \mathbin{\square} G'}\bigl((x, x'), (y, y')\bigr) \\
   &\quad = \operatorname{dist}_G(x, y) + \operatorname{dist}_{G'}(x', y').
   \end{aligned}
   $$
   If $G$ and $G'$ are connected graphs, then $\operatorname{diam}(G \mathbin{\square} G') = \operatorname{diam}(G) + \operatorname{diam}(G')$.
:::

## 직관

두 사람이 각자의 그래프 위에 서 있고, 한 번에 한 사람만 이웃 자리로 옮긴다고 생각하면 두 사람의 위치의 쌍이 $G \mathbin{\square} G'$ 위를 걷습니다. 그래서 한 자리에서 다른 자리로 가는 데 드는 가장 적은 걸음 수는 두 사람이 따로 걷는 수의 합입니다. 이것이 (5)입니다.

고윳값도 더해집니다. $(x, x')$의 이웃은 첫 자리를 옮긴 것과 둘째 자리를 옮긴 것으로 나뉘고, 곱한 함수 $f \diamond f'$에서는 앞의 것의 합이 첫 자리에만, 뒤의 것의 합이 둘째 자리에만 관계합니다. $f$와 $f'$이 고유함수이면 두 합은 각각 $\lambda$배와 $\lambda'$배이므로 더해서 $\lambda + \lambda'$배입니다.

이 규칙의 쓸모는 큰 그래프를 작은 그래프로 쪼개는 데 있습니다. 격자처럼 생긴 그래프의 고윳값은 한 줄의 고윳값만 알면 모두 나옵니다.

## 증명

:::idea
(3)은 이웃을 두 무리로 나누어 더한 다음, 두 정규직교 기저의 곱이 $nn'$개의 서로 직교하는 고유함수라는 것을 쓴다. (4)와 (5)는 걸음의 각 단계가 두 자리 가운데 하나만 움직인다는 것을 센다.
:::

:::hint
$\langle f \diamond f', g \diamond g' \rangle$를 $\langle f, g \rangle$와 $\langle f', g' \rangle$로 나타내 보십시오.
:::

:::hint
(5)의 $\ge$에서는 $G \mathbin{\square} G'$의 걸음에서 첫 자리가 바뀐 단계와 둘째 자리가 바뀐 단계를 따로 세십시오.
:::

:::proof
**(1).** 두 조건은 $(x, x')$과 $(y, y')$을 바꾸어도 같은 조건이고, 어느 쪽이 성립하든 한 자리의 두 꼭짓점이 인접해 서로 다르므로 $(x, x') \ne (y, y')$이다. 그러므로 두 조건 가운데 하나가 성립하는 쌍 $\{(x, x'), (y, y')\}$ 전체를 변 집합으로 하는 그래프가 있다. 두 조건이 함께 성립할 수는 없다($x \ne y$와 $x = y$). 이웃 집합은 정의에서 바로 나오고, 두 부분의 원소의 개수를 더하면 차수이다. 차수의 합은 $\sum_{(x, x')} \bigl(\deg_G(x) + \deg_{G'}(x')\bigr) = n' \cdot 2|E| + n \cdot 2|E'|$이고, 악수 보조정리에 의해 이것이 변의 개수의 $2$배이다.

**(2).** 앞의 함수는 전단사이다. $\{x, y\} \in E$인 것은 정확히 $\varphi(x)$와 $\varphi(y)$가 $H$에서 인접할 때이고, $x' = y'$인 것은 정확히 $\varphi'(x') = \varphi'(y')$일 때이다. 둘째 조건도 같으므로 인접이 보존된다. 두 자리를 바꾸는 함수는 두 조건을 서로 바꾼다.

**(3).** (i) (1)의 이웃 집합에서
$$
\begin{aligned}
&\mathrm{M}_b(f \diamond f')(x, x') \\
&= \sum_{y \in \Gamma_G(x)} f(y) f'(x') \\
&\quad + \sum_{y' \in \Gamma_{G'}(x')} f(x) f'(y') \\
&= (\mathrm{M}_{a^G} f)(x)\, f'(x') \\
&\quad + f(x)\, (\mathrm{M}_{a^{G'}} f')(x')
\end{aligned}
$$
이다. $b_{(x, x')} = \deg_G(x) + \deg_{G'}(x')$이고, 대칭 무게가 정하는 두 사상의 (2)에 의해 $\mathrm{L}_b h(x, x') = b_{(x, x')} h(x, x') - \mathrm{M}_b h(x, x')$이다. $h = f \diamond f'$을 넣고 위의 식을 빼면 $\mathrm{L}$에 대한 등식이다.

(ii) 유한집합 위의 합의 (8)에 의해 $f, g \in \mathbb{R}^V$, $f', g' \in \mathbb{R}^{V'}$에서
$$
\begin{aligned}
&\langle f \diamond f', g \diamond g' \rangle \\
&= \sum_{(x, x')} f(x) g(x) \cdot f'(x') g'(x') \\
&= \langle f, g \rangle \langle f', g' \rangle
\end{aligned}
$$
이다. 따라서 $\langle u_j \diamond u'_k, u_l \diamond u'_m \rangle$은 $j = l$이고 $k = m$이면 $1$이고 아니면 $0$이다.

(iii) $u_1, \dots, u_n$과 $u'_1, \dots, u'_{n'}$을 $\mathrm{M}_{a^G}$와 $\mathrm{M}_{a^{G'}}$의 크기순 고윳값 기저로 두자. (i)에 의해 $u_j \diamond u'_k$는 $\mathrm{M}_b$에 의해 $\lambda^\downarrow_j(G) + \lambda^\downarrow_k(G')$배가 된다. (ii)에 의해 이 $nn' = |V \times V'|$개의 함수는 $0$이 아니고 서로 직교하므로, 완전그래프와 여그래프의 스펙트럼의 (1)에서 주장이 나온다. $\mathrm{L}$에서도 $\mathrm{L}_{a^G}$와 $\mathrm{L}_{a^{G'}}$의 크기순 고윳값 기저로 같은 논법을 쓴다. 이때 고윳값 $\lambda^\downarrow_j$를 모두 적은 것과 $\lambda^\uparrow_j$를 모두 적은 것은 순서만 다르다.

**(4)와 (5).** $w$가 $(x, x')$에서 $(y, y')$으로 가는 $G \mathbin{\square} G'$의 길이 $m$인 걸음이고 $w(t) = (p(t), p'(t))$라 하자. $1 \le t \le m$이면 두 조건 가운데 꼭 하나가 성립하므로, $\{p(t - 1), p(t)\} \in E$이고 $p'(t - 1) = p'(t)$이거나, $p(t - 1) = p(t)$이고 $\{p'(t - 1), p'(t)\} \in E'$이다. 앞의 경우인 $t$의 개수를 $r$, 뒤의 경우인 것의 개수를 $r'$이라 하면 $r + r' = m$이다. $p(0), \dots, p(m)$에서 앞의 값과 같은 항을 지우면 $x$에서 $y$로 가는 $G$의 길이 $r$인 걸음이고, 마찬가지로 $x'$에서 $y'$으로 가는 $G'$의 길이 $r'$인 걸음을 얻는다. 그러므로 $x$와 $y$, $x'$과 $y'$은 각각 이어져 있고 $m \ge \operatorname{dist}_G(x, y) + \operatorname{dist}_{G'}(x', y')$이다.

거꾸로 $q$가 $x$에서 $y$로 가는 $G$의 길이 $r$인 걸음이고 $q'$이 $x'$에서 $y'$으로 가는 $G'$의 길이 $r'$인 걸음이면, $(q(0), x'), \dots, (q(r), x')$은 $(x, x')$에서 $(y, x')$으로, $(y, q'(0)), \dots, (y, q'(r'))$은 $(y, x')$에서 $(y, y')$으로 가는 걸음이다. 둘을 이으면 길이 $r + r'$인 걸음이다. 이것이 (4)의 첫 문장의 나머지 방향이고, $r$과 $r'$을 거리로 두면 (5)의 반대쪽 부등식이다.

$V$와 $V'$은 공집합이 아니므로, 모든 두 쌍이 이어져 있는 것은 정확히 $V$의 모든 두 꼭짓점과 $V'$의 모든 두 꼭짓점이 각각 이어져 있을 때이다. 이것이 (4)의 둘째 문장이다. 지름은 합의 최댓값이고, 두 자리를 따로 고를 수 있으므로 최댓값의 합이다.
:::

## 예시와 반례

:::example[변 두 개로 만든 정사각형]
$K_2 \mathbin{\square} K_2$는 꼭짓점이 네 개이고 한 자리만 다른 쌍을 이은 그래프입니다. $K_2$의 고윳값이 $1, -1$이므로 (3)에 의해 $\mathrm{M}$의 고윳값은 $1 + 1$, $1 - 1$, $-1 + 1$, $-1 - 1$, 곧 $2, 0, 0, -2$입니다. $K_2$의 라플라스 고윳값은 $0, 2$이므로 $\mathrm{L}$의 고윳값은 $0, 2, 2, 4$이고, 지름은 $1 + 1 = 2$입니다.
:::

:::example[같은 줄에 있으면 이은 격자점]
$m \ge 2$이면 $K_m \mathbin{\square} K_m$의 꼭짓점은 $m \times m$ 칸의 판의 칸이고, 행이나 열 가운데 꼭 하나가 같은 두 칸이 인접합니다. $K_m$의 고윳값은 $m - 1$이 한 번, $-1$이 $m - 1$번 나오므로, (3)에 의해 $2(m - 1)$이 한 번, $m - 2$가 $2(m - 1)$번, $-2$가 $(m - 1)^2$번 나옵니다. $m = 3$이면 $4, 1, 1, 1, 1, -2, -2, -2, -2$이고 합은 $0$, 제곱의 합은 $36 = 2 \cdot 18$로 변의 개수 $18$과 맞습니다.
:::

:::example[꼭짓점이 하나인 그래프와의 곱]
$G' = K_1$이면 둘째 자리는 움직이지 않으므로 $G \mathbin{\square} K_1$은 $G$와 동형이고, (3)은 $G$의 고윳값에 $0$을 더한 것입니다. $G'$이 꼭짓점 $n'$개인 변이 없는 그래프이면 $G \mathbin{\square} G'$은 $G$를 $n'$개 나란히 놓은 그래프이고, (3)은 $G$의 고윳값을 저마다 $n'$번씩 되풀이합니다.
:::

:::counterexample[대각선으로도 잇는 곱]
두 자리가 함께 움직이는 것까지 허락해 $K_2$의 꼭짓점의 쌍을 이으면 서로 다른 네 점이 모두 인접하는 완전그래프가 됩니다. 그 고윳값은 $3, -1, -1, -1$이고, $K_2$의 고윳값의 합으로 얻는 $2, 0, 0, -2$와 다릅니다. (3)은 한 번에 한 자리만 움직인다는 정의에 기대고 있습니다.
:::

## 확인 질문

:::check[$G \mathbin{\square} G'$의 모든 꼭짓점의 차수가 같으면 $G$와 $G'$도 그런가?]
그렇습니다. $x' \in V'$을 하나 정하면 (1)에 의해 $\deg_G(x) + \deg_{G'}(x')$이 $x$와 무관하므로 $\deg_G(x)$가 $x$와 무관합니다. $G'$도 같습니다. 거꾸로도 (1)에서 바로 나옵니다.
:::

:::check[$K_2 \mathbin{\square} K_3$의 라플라스 고윳값과 지름은?]
$K_2$의 것은 $0, 2$이고 $K_3$의 것은 $0, 3, 3$이므로, 더해서 늘어놓으면 $0, 2, 3, 3, 5, 5$입니다. 합 $18$은 변의 개수 $3 \cdot 1 + 2 \cdot 3 = 9$의 $2$배입니다. 지름은 $1 + 1 = 2$입니다. 이 그래프에서 서로 다른 라플라스 고윳값은 네 개라 지름보다 $2$가 많습니다.
:::
