---
title: 야코비 군의 위수와 생성나무
title_en: The Order of the Jacobian and Spanning Trees
aliases: [야코비 군의 위수, 그래프의 야코비 군의 위수, 임계군의 위수, 줄인 배치의 개수, order of the Jacobian of a graph, order of the critical group, Jacobian and spanning trees]
kind: theorem
field: combinatorics
msc: ["05C57", "05C50", "05C30"]
level: undergrad
summary: 정수 회로망의 야코비 군은 라플라스 행렬에서 한 점의 행과 열을 지운 정수 행렬의 여핵과 동형이고, 그 위수는 생성나무의 무게의 합과 같다. 칩의 수를 정한 줄인 배치도 그만큼 있다. 나무, 두 점과 겹친 변, 사이클, 완전그래프의 야코비 군을 구한다.
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, even-and-odd, sum-over-a-finite-set, group, subgroup, subgroup-generated-by-a-subset, quotient-group, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, first-isomorphism-theorem, finite-direct-product, cyclic-subgroup, integers-modulo-n, number-groups, matrix-over-a-ring, minor-matrix, determinant, determinant-over-a-commutative-ring, cokernel-of-a-matrix, presentations-of-abelian-groups, graph, tree, spanning-tree, spanning-tree-count-examples, cayley-formula, weighted-network, weighted-spanning-trees, weighted-matrix-tree-theorem, chip-configuration-on-a-network, linear-equivalence-of-chip-configurations, reduced-chip-configurations]
proof: full
sources:
  - ref: baker-norine-riemann-roch
    loc: "1.3절, 식 (1.5) 다음 문단 (p.4)"
    checked: original
    note: "출처는 야코비 군이 유한 아벨군이고 위수가 생성나무의 개수라는 것을 행렬-나무 정리의 따름이라고만 적고 증명하지 않는다. 겹친 변이 있을 때 출처의 생성나무의 개수는 여기의 무게의 합과 같다."
  - ref: perkinson-perlman-wilmes-sandpiles
    loc: "Theorem 2.5 (p.5), Definition 2.17, Theorem 2.18, Example 2.19, Corollary 2.20 (p.7)"
    checked: original
    note: "출처의 critical group 은 줄인 라플라스 행렬의 여핵이고, (1)은 그것과 야코비 군이 같은 군임을 말한다. (2)는 Corollary 2.20 의 방향이 없는 경우이다. 출처는 행렬-나무 정리(Theorem 2.5)에서 바로 이끌어 낸다. Example 2.19 는 방향이 있는 그래프에서 스미스 표준형으로 군을 구한다."
  - ref: baker-shokrieh-chip-firing
    loc: "6.1절, Theorem 6.1, 6.2 와 증명 (p.18–19)"
    checked: original
    note: "출처는 생성나무의 개수가 야코비 군의 위수와 같다는 꼴로 행렬-나무 정리를 적고, 줄인 배치와 생성나무 사이의 전단사로 증명한다. 출처는 야코비 군의 위수가 줄인 라플라스 행렬의 행렬식의 절댓값이라는 것도 적는다(p.19). 여기서는 이 행렬식으로 위수를 구하고 줄인 배치의 개수를 따름으로 얻는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
정수 회로망 $(V, c)$와 $\mathrm{L}_c$, $\chi_x$는 [[chip-configuration-on-a-network|칩 배치와 칩 발사]], 야코비 군 $\operatorname{Jac}(V, c)$는 [[linear-equivalence-of-chip-configurations|칩 배치의 동치와 야코비 군]], $q$-줄인 배치는 [[reduced-chip-configurations|줄인 칩 배치]]의 것이다. 그래프 $G_c$는 [[weighted-network|회로망과 전도도]]의 (5), 생성나무의 무게의 합 $\mathrm{W}_c$는 [[weighted-spanning-trees|생성나무와 두 조각 숲의 무게]], 라플라스 행렬 $\mathsf{K}_c$는 [[weighted-matrix-tree-theorem|무게가 있는 행렬-나무 정리]]의 것이다. $A^{(q,q)}$는 [[minor-matrix|소행렬]], 정수 행렬의 여핵 $\operatorname{Coker}$는 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 것이다. $(V, c)$는 정수 회로망이다. 전도도가 정수이므로 $\mathrm{W}_c$는 자연수이고, 전도도가 모두 $0$이거나 $1$이면 $\mathrm{W}_c$는 $G_c$의 생성나무의 개수이다.

다음이 성립한다.

1. (라플라스 행렬의 여핵) $V = \{1, \dots, r\}$이면 모든 $q \in V$에서
   $$
   \operatorname{Jac}(V, c) \cong \operatorname{Coker} (\mathsf{K}_c)^{(q,q)}
   $$
   이다.
2. (위수) $\operatorname{Jac}(V, c)$는 유한군이고
   $$
   |\operatorname{Jac}(V, c)| = \mathrm{W}_c
   $$
   이다. $q \in V$이고 $d$가 정수이면 칩의 수가 $d$인 $q$-줄인 배치는 정확히 $\mathrm{W}_c$개이다.
3. (원소가 하나인 경우) $\operatorname{Jac}(V, c)$의 원소가 하나인 것은 정확히 $G_c$가 나무이고 $G_c$의 모든 변의 전도도가 $1$일 때이다.
4. (예)
   - (i) $V = \{1, 2\}$이고 $c(1, 2) = m$이면 $\operatorname{Jac}(V, c) \cong \mathbb{Z}_m$이다.
   - (ii) $r \ge 3$이고, $V = \{1, \dots, r\}$ 위의 사이클 그래프의 변마다 전도도가 $1$이고 나머지 전도도는 $0$이면 $\operatorname{Jac}(V, c) \cong \mathbb{Z}_r$이다.
   - (iii) $r \ge 3$이고, $V = \{1, \dots, r\}$의 서로 다른 두 점의 전도도가 모두 $1$이면 $\operatorname{Jac}(V, c)$는 $\mathbb{Z}_r$을 $r - 2$개 곱한 직곱과 동형이고 위수는 $r^{r-2}$이다.
:::

:::english
Integral networks $(V, c)$, $\mathrm{L}_c$, $\chi_x$, the Jacobian group $\operatorname{Jac}(V, c)$, $q$-reduced configurations, the graph $G_c$, the sum $\mathrm{W}_c$ of the weights of the spanning trees, the Laplacian matrix $\mathsf{K}_c$, the matrices $A^{(q,q)}$ and the cokernel $\operatorname{Coker}$ of an integer matrix are as in the earlier items. Let $(V, c)$ be an integral network. Since the conductances are integers, $\mathrm{W}_c$ is a positive integer; if all conductances are $0$ or $1$, it is the number of spanning trees of $G_c$.

The following hold.

1. (Cokernel of the Laplacian) If $V = \{1, \dots, r\}$, then $\operatorname{Jac}(V, c) \cong \operatorname{Coker} (\mathsf{K}_c)^{(q,q)}$ for every $q \in V$.
2. (The order) $\operatorname{Jac}(V, c)$ is a finite group and $|\operatorname{Jac}(V, c)| = \mathrm{W}_c$. If $q \in V$ and $d$ is an integer, there are exactly $\mathrm{W}_c$ $q$-reduced configurations of degree $d$.
3. (When there is one element) $\operatorname{Jac}(V, c)$ has one element if and only if $G_c$ is a tree and every edge of $G_c$ has conductance $1$.
4. (Examples)
   - (i) If $V = \{1, 2\}$ and $c(1, 2) = m$, then $\operatorname{Jac}(V, c) \cong \mathbb{Z}_m$.
   - (ii) If $r \ge 3$ and the edges of the cycle graph on $V = \{1, \dots, r\}$ have conductance $1$, all other conductances being $0$, then $\operatorname{Jac}(V, c) \cong \mathbb{Z}_r$.
   - (iii) If $r \ge 3$ and any two distinct points of $V = \{1, \dots, r\}$ have conductance $1$, then $\operatorname{Jac}(V, c)$ is isomorphic to the direct product of $r - 2$ copies of $\mathbb{Z}_r$, and its order is $r^{r-2}$.
:::

## 직관

칩의 수가 $0$인 배치는 점 하나 $q$의 값을 적지 않아도 나머지 값으로 정해집니다. 그래서 $q$를 뺀 $r - 1$개의 정수만 적으면 되고, 발사는 이 정수의 열에서 라플라스 행렬의 열 하나를 빼는 일이 됩니다. $q$ 자신을 발사하는 것은 나머지를 모두 한 번씩 거두는 것과 같으니 따로 적지 않아도 됩니다.

결국 야코비 군은 정수 격자 $\mathbb{Z}^{r-1}$을 행렬의 열들이 만드는 더 성긴 격자로 나눈 것입니다. 바둑판의 점들을 일정한 평행사변형 무늬로 묶을 때 서로 다른 묶음의 개수가 평행사변형의 넓이와 같듯이, 묶음의 개수는 행렬식의 크기입니다. 그 행렬식이 생성나무를 센다는 것이 행렬-나무 정리입니다.

위수만으로 군이 정해지지는 않습니다. (4)의 (iii)에서 $r = 4$이면 위수가 $16$이고 $\mathbb{Z}_4$를 두 번 곱한 군인데, 점이 $16$개인 사이클의 야코비 군은 위수가 같은 순환군입니다.

## 증명

:::idea
$q$에서의 값을 잊는 함수는 $\operatorname{Chip}^0(V)$에서 $\mathbb{Z}^{r-1}$로 가는 동형사상이고, $\operatorname{Prin}(V, c)$를 $(\mathsf{K}_c)^{(q,q)}$의 열들이 생성하는 부분군으로 보낸다.
:::

:::hint
$\mathrm{L}_c \chi_x$의 $y$에서의 값은 $\mathsf{K}_c$의 $(y, x)$ 성분입니다. $\chi_1 + \cdots + \chi_r$의 $\mathrm{L}_c$는 무엇입니까?
:::

:::hint
(4)에서는 $\operatorname{Chip}^0(V)$에서 원하는 군으로 가는 준동형 가운데 발사를 $0$으로 보내는 것을 찾습니다.
:::

:::proof
칩 배치의 동치와 야코비 군의 (n)을 "동치의 (n)", 생성나무와 두 조각 숲의 무게의 (n)을 "무게의 (n)"으로 쓴다. 생성나무마다 무게는 양의 정수들의 곱이므로 자연수이고, $\mathrm{W}_c$는 자연수들의 합이다(무게의 (1)). 전도도가 $1$ 이하일 때의 말은 무게의 (2)이다.

**(1)의 증명.** $N = (\mathsf{K}_c)^{(q,q)}$라 하자. 건너뛰는 번호 $s_q : \{1, \dots, r - 1\} \to V - \{q\}$는 전단사이고(소행렬의 (1)), $N$의 $(k, l)$ 성분은 $\mathsf{K}_c$의 $(s_q(k), s_q(l))$ 성분인 정수이다. $\xi \in \operatorname{Chip}^0(V)$에 $k$에서의 값이 $\xi(s_q(k))$인 $\mathbb{Z}^{r-1}$의 원소를 대응시키는 함수를 $\pi$라 하자. $\pi$는 준동형이고, $\xi(q)$는 나머지 값들의 합에 음의 부호를 붙인 것으로 정해지므로 전단사이다.

발사의 값(칩 배치와 칩 발사의 (1))에서 $\mathrm{L}_c \chi_x$의 $x$에서의 값은 $c_x$이고 $y \ne x$에서의 값은 $-c(y, x)$이다. 고리가 없으므로 이것은 $\mathsf{K}_c$의 $(y, x)$ 성분들이고, $\pi(\mathrm{L}_c \chi_{s_q(l)})$은 $N$의 $l$번째 열이다. $f : V \to \mathbb{Z}$이면 $f$는 $\chi_x$의 $f(x)$배를 모두 더한 것이므로 $\mathrm{L}_c f$는 $\mathrm{L}_c \chi_x$의 $f(x)$배의 합이다. 또 $\mathrm{L}_c \chi_1 + \cdots + \mathrm{L}_c \chi_r = \mathrm{L}_c \chi_V = 0$이므로 $\mathrm{L}_c \chi_q$는 나머지의 합에 음의 부호를 붙인 것이다. 따라서 $\operatorname{Prin}(V, c)$는 $x \ne q$인 $\mathrm{L}_c \chi_x$들의 정수배의 합 전체이고, $\pi(\operatorname{Prin}(V, c))$는 $N$의 열들의 정수배의 합 전체, 곧 $\operatorname{Coker} N = \mathbb{Z}^{r-1} / K_N$의 $K_N$이다. $\pi$에 표준 준동형 $\mathbb{Z}^{r-1} \to \operatorname{Coker} N$을 이어 붙인 것은 전사인 준동형이고 핵이 $\operatorname{Prin}(V, c)$이므로, [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에서 (1)이 나온다.

**(2)의 증명.** 동치의 (5)와 무게의 (5)에 의해 점의 이름을 바꾸어도 두 수가 그대로이므로 $V = \{1, \dots, r\}$이라 해도 된다. 무게가 있는 행렬-나무 정리의 (2)에 의해 $\det N = \mathrm{W}_c > 0$이다. 정수 행렬의 행렬식은 실수 행렬로 보아도 같다([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]). [[presentations-of-abelian-groups|정수 행렬이 제시하는 아벨군]]의 (3)에 의해 $\operatorname{Coker} N$은 유한군이고 위수는 $|\det N| = \mathrm{W}_c$이다. (1)로 옮기면 첫째 문장이다. 줄인 칩 배치의 (3)에 의해 칩의 수가 $d$인 $q$-줄인 배치는 칩의 수가 $d$인 배치의 동치류와 하나씩 짝지어지고, 동치의 (3)에 의해 그 동치류는 $\operatorname{Jac}(V, c)$의 원소와 하나씩 짝지어진다.

**(3)의 증명.** (2)에 의해 $\mathrm{W}_c = 1$인 경우를 찾으면 된다. $\mathrm{W}_c$는 생성나무마다 자연수를 하나씩 더한 것이므로, $\mathrm{W}_c = 1$인 것은 정확히 생성나무가 $T$ 하나뿐이고 $w(T) = 1$일 때이다. 이때 $e = \{x, y\}$가 $G_c$의 변이면 무게의 (4)의 (iv)와 (1)의 (ii)에 의해 $e$를 변으로 갖는 생성나무의 무게의 합은 $c(x, y)\, \mathrm{W}_c(x, y) > 0$이므로 $e$는 $T$의 변이다. 따라서 $G_c = T$는 나무이고, 자연수인 전도도들의 곱 $w(T)$가 $1$이므로 모든 변의 전도도가 $1$이다. 거꾸로 $G_c$가 나무이고 전도도가 $1$이면 [[spanning-tree-count-examples|생성나무 개수의 예]]의 (1)에 의해 생성나무는 $G_c$ 하나이고 무게는 $1$이다.

**(4)의 증명.** (i) $\operatorname{Chip}^0(V)$의 원소는 $(a, -a)$이고 $\mathrm{L}_c f = (m t, -m t)$, $t = f(1) - f(2)$이다. $(a, -a)$에 $[a] \in \mathbb{Z}_m$을 대응시키는 함수는 전사인 준동형이고 그 핵은 $\operatorname{Prin}(V, c)$이므로 제1 동형 정리의 (3)에서 나온다.

(ii) $\xi \in \operatorname{Chip}^0(V)$에 $1 \cdot \xi(1) + 2 \cdot \xi(2) + \cdots + r\, \xi(r)$의 동치류를 대응시키는 준동형을 $\Phi : \operatorname{Chip}^0(V) \to \mathbb{Z}_r$이라 하자. 점 $i$의 두 이웃의 번호는 법 $r$로 $i - 1$, $i + 1$과 합동이므로($1$의 이웃 $r$, $r$의 이웃 $1$도 그렇다) $\Phi(\mathrm{L}_c \chi_i)$는 $2i - (i - 1) - (i + 1) = 0$의 동치류이다. 따라서 $\operatorname{Prin}(V, c) \subseteq \operatorname{Ker} \Phi$이다. $\Phi(\chi_2 - \chi_1) = [1]$이므로 $\Phi$는 전사이다. 한편 생성나무 개수의 예의 (2)와 이 항목의 (2)에 의해 $\operatorname{Jac}(V, c)$의 원소는 $r$개이다. $[\xi]$에 $\Phi(\xi)$를 대응시키는 함수 $\operatorname{Jac}(V, c) \to \mathbb{Z}_r$은 뜻이 정해지고 전사인 준동형이며, 두 군의 원소의 개수가 같으므로 전단사이다.

(iii) $1 \le i \le r - 2$일 때 $i$번째 성분이 $\xi(i) - \xi(r)$의 법 $r$ 동치류인 준동형을 $\Psi$라 하자. $\operatorname{Chip}^0(V)$에서 $\mathbb{Z}_r$ $r - 2$개의 직곱으로 가는 준동형이다. 정수 $a_1, \dots, a_{r-2}$에 대하여 $\xi(i) = a_i$($i \le r - 2$), $\xi(r) = 0$, $\xi(r - 1) = -(a_1 + \cdots + a_{r-2})$이면 $\Psi(\xi)$의 성분은 $[a_i]$이므로 $\Psi$는 전사이다. 핵을 구하자. $c_x = r - 1$이므로 $\mathrm{L}_c \chi_x = r\chi_x - \chi_V$이고, 이 배치의 값들은 모두 법 $r$로 $-1$과 합동이므로 $\operatorname{Prin}(V, c) \subseteq \operatorname{Ker} \Psi$이다. 거꾸로 $\Psi(\xi) = 0$이라 하고 $t = \xi(r)$로 두면 $i \le r - 2$에서 $\xi(i) \equiv t \pmod r$이고, 칩의 수가 $0$이므로 $\xi(r - 1) \equiv -(r - 1)t \equiv t \pmod r$이다. 따라서 $\xi = t\chi_V + r\zeta$인 칩 배치 $\zeta$가 있고, 칩의 수를 견주면 $0 = rt + r \deg \zeta$에서 $\deg \zeta = -t$이다. 그러므로
$$
\begin{aligned}
\mathrm{L}_c \zeta &= \sum_{x \in V} \zeta(x) (r\chi_x - \chi_V) \\
&= r\zeta - (\deg \zeta)\chi_V = \xi
\end{aligned}
$$
이고 $\xi \in \operatorname{Prin}(V, c)$이다. 제1 동형 정리의 (3)에서 동형이 나오고, 위수는 $\mathbb{Z}_r$의 위수 $r$을 $r - 2$번 곱한 것이다([[finite-direct-product|여러 군의 직곱]]의 (5)).
:::

## 예시와 반례

:::example[전도도가 1, 2, 3 인 삼각형]
$c(1, 2) = 1$, $c(2, 3) = 2$, $c(1, 3) = 3$이고 $q = 3$이면
$$
(\mathsf{K}_c)^{(3,3)} = \begin{pmatrix} 4 & -1 \\ -1 & 3 \end{pmatrix}
$$
의 행렬식은 $11$이고, 생성나무의 무게의 합 $1 \cdot 2 + 2 \cdot 3 + 1 \cdot 3 = 11$과 같습니다. 칩의 수를 정한 $3$-줄인 배치도 $11$개여야 합니다. $a = \xi(1)$, $b = \xi(2)$라 하면 조건은 $0 \le a < 4$, $0 \le b < 3$이고 "$a < 3$ 또는 $b < 2$"입니다. $12$쌍 가운데 $(3, 2)$ 하나만 빠져 $11$개입니다.
:::

:::example[완전그래프와 케일리 공식]
(4)의 (iii)의 위수 $r^{r-2}$은 [[cayley-formula|케일리 공식]]이 센 $K_r$의 생성나무의 개수와 같습니다. 여기서는 생성나무를 세지 않고 군의 구조에서 위수를 얻었으므로, (2)와 함께 읽으면 케일리 공식의 다른 증명이 됩니다.
:::

:::counterexample[위수가 같고 동형이 아닌 두 야코비 군]
점 네 개의 완전그래프의 야코비 군은 $\mathbb{Z}_4$ 두 개의 직곱이므로 모든 원소를 네 배 하면 $0$입니다. 점 $16$개인 사이클의 야코비 군 $\mathbb{Z}_{16}$에서는 $[1]$을 네 배 해도 $[4] \ne [0]$입니다. 생성나무의 개수는 둘 다 $16$이지만 두 군은 동형이 아닙니다.
:::

## 확인 질문

:::check[점 네 개를 1–2–3–4 로 잇고 가운데 변만 5겹으로 하면 야코비 군의 위수는 얼마인가?]
$G_c$가 나무이므로 생성나무는 하나이고 그 무게는 $1 \cdot 5 \cdot 1 = 5$입니다. 위수는 $5$입니다. 나무라는 것만으로는 원소가 하나가 되지 않고, (3)에서는 전도도가 $1$이라는 조건도 필요합니다.
:::

:::check[점 다섯 개인 사이클에서 배치 (1, 0, 0, 0, −1)의 몇 배가 처음으로 0 과 동치가 되는가?]
(4)의 (ii)의 증명에 나온 $\Phi$의 값을 셈하면 $1 - 5 = -4 \equiv 1 \pmod 5$입니다. 정수 $k$에서 $k\xi$의 값은 $[k]$이고, $\operatorname{Jac}(V, c)$에서 $\mathbb{Z}_5$로 가는 이 함수는 단사이므로 $k = 5$일 때 처음으로 $0$과 동치가 됩니다.
:::
