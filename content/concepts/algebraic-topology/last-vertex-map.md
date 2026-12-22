---
title: 마지막 꼭짓점 사상
title_en: Last Vertex Map
aliases: [가장 큰 꼭짓점 사상, 유사 항등 사상, last vertex map, pseudo-identical map, simplicial approximation of the identity]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체 K 의 단체의 번호를 그 단체의 가장 큰 꼭짓점으로 보내는 함수는 무게중심 세분 Sd K 에서 K 로 가는 단체 사상이다. 이 사상을 정의하고, 세분의 실현에서 꼭짓점 w 의 열린 별이 K 의 실현에서 w 의 상의 열린 별 안으로 간다는 것, 부분 복합체와 맞는다는 것을 보인다. 거듭한 세분에서 K 로 가는 사상을 합성으로 정의하고 같은 성질을 보인다.
requires: [subset, power-set, cartesian-product, function, function-composition, injective-surjective-bijective, inverse-function, image-and-preimage, adding-or-removing-an-element, mathematical-induction, recursion-theorem, maximum-of-finite-set, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-map, geometric-realization, code-of-a-finite-set-of-integers, barycentric-subdivision, subdivision-of-subcomplexes, realization-of-barycentric-subdivision, iterated-barycentric-subdivision, open-star-of-a-vertex]
sources:
  - ref: ivanov-alexander-sperner
    loc: "2. A lemma of Alexander 절, Pseudo-identical maps 소제목, pp. 10–11 (ivanov.txt:447–470); 6. Homology groups and their topological invariance 절, 마지막 Lemma, p. 29 (ivanov.txt:1302–1315)"
    checked: original
    note: "출처는 기하적 복합체 S 의 아무 세분 S′ 에서 S 로 가는 단체 사상 φ 가 S′ 의 꼭짓점 v 마다 v 의 운반 단체(v 를 품는 S 의 가장 작은 단체)의 꼭짓점을 값으로 가지면 'pseudo-identical' 이라 부르고, 꼭짓점의 함수가 이 조건을 만족하면 단체 사상이라는 것을 보인다. 이 조건은 항등함수의 단체 근사라는 조건을 이 경우에 풀어 쓴 것이라고 적는다. 무게중심 세분에서 단체 σ 의 무게중심의 운반 단체는 σ 이므로 이 항목의 ℓ_K 는 그런 사상 가운데 하나이고, 값을 가장 큰 꼭짓점으로 정한 것이다. 증명은 이 항목의 (1)과 같은 생각이다. 확인 질문 '가장 큰 꼭짓점 대신 가장 작은 꼭짓점을 쓰면' 의 답이 말하는 함수 전체가 무게중심 세분에서의 pseudo-identical 인 사상이다. 6절의 Lemma 는 v 가 w 의 운반 단체의 꼭짓점이면 st(w, S′) ⊂ st(v, S) 임을 보이는데, 이것이 이 항목의 (2)에 해당한다."
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "4절 Review of Simplicial Approximation, Definition 4.1, Theorem 4.4, p. 6 (quanthom.txt:292–294); Theorem 4.7, p. 7 (quanthom.txt:324–341)"
    checked: original
    note: "출처는 X 의 세분 X′ 에서 위상동형사상 |X′| ≅ |X| 의 단체 근사가 있음을 보이면서, 꼭짓점 v′ 마다 v′ 을 내부에 품는 단체의 꼭짓점 하나를 값으로 하는 아무 함수 g 를 고른다. 이 항목은 고르는 대신 가장 큰 꼭짓점을 값으로 한다. 출처는 단체 근사를 점의 상이 놓이는 단체로 정의하고(Definition 4.1), 그것이 꼭짓점마다 φ(St(v)) ⊂ St(f(v)) 라는 것과 동치라고 Theorem 4.4 에서 진술한다. (2)는 뒤의 꼴이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체와 꼭짓점 집합 $V(K)$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이며, 단체 사상은 [[simplicial-map|단체 사상]]의 것이다. 함수에 의한 집합의 상 $f(\sigma)$는 [[image-and-preimage|상과 역상]]의 것, 제한 $f|_A$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 것, 최댓값 $\max$는 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다. 번호 $c(\sigma)$는 [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]의 것, 무게중심 세분 $\operatorname{Sd} K$와 꼭대기 단체 $\operatorname{top}(s)$는 [[barycentric-subdivision|무게중심 세분]]의 것, $\beta_K : X_{\operatorname{Sd} K} \to X_K$는 [[realization-of-barycentric-subdivision|무게중심 세분의 실현]]의 것, 거듭한 세분 $\operatorname{Sd}^N K$와 $\beta_K^N : X_{\operatorname{Sd}^N K} \to X_K$는 [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 것이다. 실현 $X_K$와 운반 단체 $\operatorname{car}_K(x)$는 [[geometric-realization|기하적 실현]]의 것이고, 열린 별 $\operatorname{st}_K(v)$는 [[open-star-of-a-vertex|꼭짓점의 열린 별]]의 것이다. 아래에서 $K$는 단체 복합체이고 $M$, $N$은 $0$ 이상인 정수이다.

**마지막 꼭짓점 사상.** 무게중심 세분의 (1)에 의해 $V(\operatorname{Sd} K)$의 원소는 $\sigma \in K$ 정확히 하나로 $c(\sigma)$의 꼴로 쓰인다. 모든 $\sigma \in K$에서
$$
\ell_K(c(\sigma)) = \max \sigma
$$
인 함수 $\ell_K : V(\operatorname{Sd} K) \to V(K)$를 $K$의 **마지막 꼭짓점 사상**(last vertex map)이라 한다. $K = \emptyset$이면 $\ell_\emptyset$은 빈 함수이다.

**거듭한 마지막 꼭짓점 사상.** 함수 $\ell_K^N : V(\operatorname{Sd}^N K) \to V(K)$를 재귀적으로 정한다. $\ell_K^0$은 $V(K)$의 항등함수이고
$$
\ell_K^{N+1} = \ell_K^N \circ \ell_{\operatorname{Sd}^N K}
$$
이다. $\operatorname{Sd}^{N+1} K = \operatorname{Sd}(\operatorname{Sd}^N K)$이므로 $\ell_{\operatorname{Sd}^N K}$는 $V(\operatorname{Sd}^{N+1} K)$에서 $V(\operatorname{Sd}^N K)$로의 함수이다. 위첨자 $N$은 거듭제곱이 아니라 세분한 횟수이고, $\ell_K^1 = \ell_K$이다.

다음이 성립한다.

1. (단체 사상) $\ell_K$는 $\operatorname{Sd} K$에서 $K$로의 단체 사상이고, 모든 $s \in \operatorname{Sd} K$에서 $\ell_K(s) \subseteq \operatorname{top}(s)$이다. 모든 $v \in V(K)$에서 $\ell_K(c(\{v\})) = v$이고, 따라서 $\ell_K : V(\operatorname{Sd} K) \to V(K)$는 [[injective-surjective-bijective|전사]]이다.
2. (열린 별) 모든 $w \in V(\operatorname{Sd} K)$에서
   $$
   \beta_K\bigl(\operatorname{st}_{\operatorname{Sd} K}(w)\bigr) \subseteq \operatorname{st}_K(\ell_K(w))
   $$
   이다.
3. (부분 복합체) $L$이 $K$의 부분 복합체이면 $\ell_L = \ell_K|_{V(\operatorname{Sd} L)}$이다. 특히 $s \in \operatorname{Sd} L$이면 $\ell_K(s) \in L$이다.
4. (거듭한 사상)
   - (i) $\ell_K^N$은 $\operatorname{Sd}^N K$에서 $K$로의 단체 사상이다.
   - (ii) (합성 법칙) $\ell_K^{M+N} = \ell_K^N \circ \ell_{\operatorname{Sd}^N K}^M$이다.
   - (iii) 모든 $w \in V(\operatorname{Sd}^N K)$에서
     $$
     \begin{aligned}
     &\beta_K^N\bigl(\operatorname{st}_{\operatorname{Sd}^N K}(w)\bigr) \\
     &\quad \subseteq \operatorname{st}_K(\ell_K^N(w))
     \end{aligned}
     $$
     이다. 따라서 모든 $y \in X_{\operatorname{Sd}^N K}$에서
     $$
     \begin{aligned}
     &\ell_K^N\bigl(\operatorname{car}_{\operatorname{Sd}^N K}(y)\bigr) \\
     &\quad \subseteq \operatorname{car}_K(\beta_K^N(y))
     \end{aligned}
     $$
     이다.
   - (iv) $L$이 $K$의 부분 복합체이면 $\ell_L^N = \ell_K^N|_{V(\operatorname{Sd}^N L)}$이다. 특히 $s \in \operatorname{Sd}^N L$이면 $\ell_K^N(s) \in L$이다.
:::

:::english
Simplicial complexes and the vertex set $V(K)$ are as in the entry on simplicial complexes, subcomplexes are as in the entry on subcomplexes and skeleta, and simplicial maps are as in the entry on simplicial maps. The image $f(\sigma)$ of a set under a function is as in the entry on images and preimages, the restriction $f|_A$ is as in the entry on adding or removing an element, and the maximum $\max$ is as in the entry on maxima and minima of finite sets. The code $c(\sigma)$ is as in the entry on codes of finite sets of integers; the barycentric subdivision $\operatorname{Sd} K$ and the top simplex $\operatorname{top}(s)$ are as in the entry on barycentric subdivision; $\beta_K : X_{\operatorname{Sd} K} \to X_K$ is as in the entry on the realization of the barycentric subdivision; the iterated subdivision $\operatorname{Sd}^N K$ and $\beta_K^N : X_{\operatorname{Sd}^N K} \to X_K$ are as in the entry on iterated barycentric subdivision. The realization $X_K$ and the carrier simplex $\operatorname{car}_K(x)$ are as in the entry on geometric realization, and the open star $\operatorname{st}_K(v)$ is as in the entry on open stars. Below, $K$ is a simplicial complex and $M$, $N$ are integers $\ge 0$.

**Last vertex map.** By (1) of the entry on barycentric subdivision, each element of $V(\operatorname{Sd} K)$ is of the form $c(\sigma)$ for exactly one $\sigma \in K$. The function $\ell_K : V(\operatorname{Sd} K) \to V(K)$ with
$$
\ell_K(c(\sigma)) = \max \sigma
$$
for every $\sigma \in K$ is called the **last vertex map** of $K$. If $K = \emptyset$, then $\ell_\emptyset$ is the empty function.

**Iterated last vertex map.** Define functions $\ell_K^N : V(\operatorname{Sd}^N K) \to V(K)$ recursively: $\ell_K^0$ is the identity function of $V(K)$, and
$$
\ell_K^{N+1} = \ell_K^N \circ \ell_{\operatorname{Sd}^N K}.
$$
Since $\operatorname{Sd}^{N+1} K = \operatorname{Sd}(\operatorname{Sd}^N K)$, the map $\ell_{\operatorname{Sd}^N K}$ is a function from $V(\operatorname{Sd}^{N+1} K)$ to $V(\operatorname{Sd}^N K)$. The superscript $N$ is not a power but the number of subdivisions, and $\ell_K^1 = \ell_K$.

The following hold.

1. (Simplicial map) $\ell_K$ is a simplicial map from $\operatorname{Sd} K$ to $K$, and $\ell_K(s) \subseteq \operatorname{top}(s)$ for every $s \in \operatorname{Sd} K$. For every $v \in V(K)$ we have $\ell_K(c(\{v\})) = v$, and hence $\ell_K : V(\operatorname{Sd} K) \to V(K)$ is surjective.
2. (Open stars) For every $w \in V(\operatorname{Sd} K)$
   $$
   \beta_K\bigl(\operatorname{st}_{\operatorname{Sd} K}(w)\bigr) \subseteq \operatorname{st}_K(\ell_K(w)).
   $$
3. (Subcomplexes) If $L$ is a subcomplex of $K$, then $\ell_L = \ell_K|_{V(\operatorname{Sd} L)}$. In particular, if $s \in \operatorname{Sd} L$, then $\ell_K(s) \in L$.
4. (Iterated maps)
   - (i) $\ell_K^N$ is a simplicial map from $\operatorname{Sd}^N K$ to $K$.
   - (ii) (Composition law) $\ell_K^{M+N} = \ell_K^N \circ \ell_{\operatorname{Sd}^N K}^M$.
   - (iii) For every $w \in V(\operatorname{Sd}^N K)$
     $$
     \begin{aligned}
     &\beta_K^N\bigl(\operatorname{st}_{\operatorname{Sd}^N K}(w)\bigr) \\
     &\quad \subseteq \operatorname{st}_K(\ell_K^N(w)).
     \end{aligned}
     $$
     Hence for every $y \in X_{\operatorname{Sd}^N K}$
     $$
     \begin{aligned}
     &\ell_K^N\bigl(\operatorname{car}_{\operatorname{Sd}^N K}(y)\bigr) \\
     &\quad \subseteq \operatorname{car}_K(\beta_K^N(y)).
     \end{aligned}
     $$
   - (iv) If $L$ is a subcomplex of $K$, then $\ell_L^N = \ell_K^N|_{V(\operatorname{Sd}^N L)}$. In particular, if $s \in \operatorname{Sd}^N L$, then $\ell_K^N(s) \in L$.
:::

## 직관

$\operatorname{Sd} K$에서 $K$로 돌아가는 단체 사상을 만들려면 새 꼭짓점마다 $K$의 꼭짓점 하나를 대응시켜야 합니다. 단체 $\sigma$의 가운데에 놓인 꼭짓점 $c(\sigma)$는 $\sigma$의 꼭짓점 가운데 하나로 보내는 것이 자연스럽습니다. 가운데 점을 조금 밀어 꼭짓점으로 옮기는 셈입니다. $\sigma$의 어느 꼭짓점이라도 되지만, 고르는 일을 하지 않으려고 식 하나로 가장 큰 꼭짓점을 씁니다.

이것이 단체 사상이 되는 까닭은 꼭대기 단체에 있습니다. $\operatorname{Sd} K$의 단체 $s$의 꼭짓점은 $\operatorname{top}(s)$의 부분집합들의 번호이고, 부분집합의 가장 큰 원소는 $\operatorname{top}(s)$의 원소입니다. 그래서 $s$ 전체가 $\operatorname{top}(s)$ 안으로 갑니다.

실현에서 보면 $\ell_K$는 위상동형사상 $\beta_K$에서 멀리 벗어나지 않습니다. (4)의 (iii)에 의해 $y$의 운반 단체의 꼭짓점은 모두 $\beta_K^N(y)$의 운반 단체의 꼭짓점으로 갑니다. (2)처럼 열린 별로 적어 두면 "단체 사상이 연속함수에 가깝다"는 말을 거리 없이 할 수 있습니다.

## 증명

:::idea
모두 한 가지 사실에서 나온다. $c(\sigma) \in s$이면 $\sigma \subseteq \operatorname{top}(s)$이고, $\beta_K(y)$의 운반 단체는 $y$의 운반 단체의 꼭대기 단체이다. 거듭한 사상의 성질은 정의의 합성과 거듭한 세분의 합성 법칙으로 횟수에 대한 귀납을 한다.
:::

:::hint
(2)에서 $y \in \operatorname{st}_{\operatorname{Sd} K}(c(\sigma))$라 하고 $s = \operatorname{car}_{\operatorname{Sd} K}(y)$라 하자. $\operatorname{car}_K(\beta_K(y))$를 $s$로 나타내면 무엇인가?
:::

:::proof
**정의가 뜻을 갖는다는 것.** $\sigma \in K$이면 $\sigma$는 $\mathbb{Z}$의 공집합이 아닌 유한 부분집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 $\max \sigma$가 있고, $\max \sigma \in \sigma \subseteq V(K)$이다. 무게중심 세분의 (1)에 의해 $\sigma$에 $c(\sigma)$를 대응시키는 함수 $K \to V(\operatorname{Sd} K)$가 전단사이므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $\ell_K$가 정해진다.

$\ell_K^N$은 재귀 정리로 정한다. $\mathbb{Z}$의 부분집합 사이의 [[function|함수]]는 $\mathscr{P}(\mathbb{Z} \times \mathbb{Z})$의 원소이다. $n \in \mathbb{N}$과 $u \in \mathscr{P}(\mathbb{Z} \times \mathbb{Z})$에 대하여
$$
\begin{aligned}
g(n, u) = \{&(c(s), b) : \\
&s \in \operatorname{Sd}^{n-1} K,\ b \in \mathbb{Z}, \\
&(\max s, b) \in u\}
\end{aligned}
$$
로 두면 $g$는 $\mathbb{N} \times \mathscr{P}(\mathbb{Z} \times \mathbb{Z})$에서 $\mathscr{P}(\mathbb{Z} \times \mathbb{Z})$로의 함수이다. 재귀 정리로 $x(1)$이 $V(K)$의 항등함수이고 $x(n + 1) = g(n, x(n))$인 $x$를 정하고 $\ell_K^N = x(N + 1)$로 둔다. $\ell_K^0$은 $V(\operatorname{Sd}^0 K) = V(K)$에서 $V(K)$로의 함수이다. $\ell_K^N$이 $V(\operatorname{Sd}^N K)$에서 $V(K)$로의 함수이면, $J = \operatorname{Sd}^N K$로 쓸 때 $g(N + 1, \ell_K^N)$은 $s \in J$마다 $c(s)$를 $\ell_K^N(\max s) = \ell_K^N(\ell_J(c(s)))$로 보내는 함수, 곧 $\ell_K^N \circ \ell_J$이다. 따라서 [[mathematical-induction|수학적 귀납법]]에 의해 모든 $N$에서 $\ell_K^N$은 진술의 함수이고 진술의 식을 만족한다. $\ell_K^1 = \ell_K^0 \circ \ell_{\operatorname{Sd}^0 K} = \ell_K$이다.

**(1)** $s \in \operatorname{Sd} K$라 하자. $s$의 원소는 $c(\sigma) \in s$인 $\sigma \in K$로 $c(\sigma)$의 꼴이고, 무게중심 세분의 (3)의 (ii)에 의해 $\sigma \subseteq \operatorname{top}(s)$이므로 $\ell_K(c(\sigma)) = \max \sigma \in \operatorname{top}(s)$이다. 따라서 $\ell_K(s) \subseteq \operatorname{top}(s)$이다. $\ell_K(s)$는 공집합이 아니고 $\operatorname{top}(s) \in K$이므로 단체 복합체의 정의에 의해 $\ell_K(s) \in K$이다. 곧 $\ell_K$는 단체 사상이다. $\max\{v\} = v$이므로 $\ell_K(c(\{v\})) = v$이다.

**(2)** $w \in V(\operatorname{Sd} K)$이면 $K \ne \emptyset$이다. $w = c(\sigma)$, $\sigma \in K$로 쓰고 $y \in \operatorname{st}_{\operatorname{Sd} K}(w)$를 잡아 $s = \operatorname{car}_{\operatorname{Sd} K}(y)$로 둔다. 열린 별의 정의에 의해 $c(\sigma) \in s$이므로 무게중심 세분의 (3)의 (ii)에 의해 $\sigma \subseteq \operatorname{top}(s)$이다. [[realization-of-barycentric-subdivision|무게중심 세분의 실현]]의 (1)의 (ii)에 의해 $\operatorname{car}_K(\beta_K(y)) = \operatorname{top}(s)$이다. 따라서 $\ell_K(w) = \max \sigma \in \operatorname{car}_K(\beta_K(y))$, 곧 $\beta_K(y) \in \operatorname{st}_K(\ell_K(w))$이다.

**(3)** [[subdivision-of-subcomplexes|부분 복합체의 세분과 뿔 조건]]의 (1)에 의해 $\operatorname{Sd} L$은 $\operatorname{Sd} K$의 부분 복합체이므로 $V(\operatorname{Sd} L) \subseteq V(\operatorname{Sd} K)$이다. $\sigma \in L$이면 $\sigma \in K$이고 $\ell_L(c(\sigma)) = \max \sigma = \ell_K(c(\sigma))$이다. $s \in \operatorname{Sd} L$이면 (1)을 $L$에 써서 $\ell_K(s) = \ell_L(s) \in L$이다.

**(4)** (i) $N$에 대한 귀납이다. $\ell_K^0$은 항등함수이므로 [[simplicial-map|단체 사상]]의 (3)에 의해 단체 사상이다. $\ell_K^N$이 단체 사상이면, (1)에 의해 $\ell_{\operatorname{Sd}^N K}$도 단체 사상이므로 단체 사상의 (3)에 의해 합성 $\ell_K^{N+1}$도 단체 사상이다.

(ii) $N$을 고정하고 $J = \operatorname{Sd}^N K$로 써서 $M$에 대한 귀납을 한다. $M = 0$이면 $\ell_J^0$이 $V(J)$의 항등함수이므로 성립한다. $M$에서 성립한다고 하자. [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 (1)의 (i)에 의해 $\operatorname{Sd}^{M+N} K = \operatorname{Sd}^M J$이므로
$$
\begin{aligned}
\ell_K^{M+1+N} &= \ell_K^{M+N} \circ \ell_{\operatorname{Sd}^{M+N} K} \\
&= \ell_K^N \circ \ell_J^M \circ \ell_{\operatorname{Sd}^M J} \\
&= \ell_K^N \circ \ell_J^{M+1}
\end{aligned}
$$
이다.

(iii) $N$에 대한 귀납이다. $N = 0$이면 $\beta_K^0$은 $X_K$의 항등함수이고(거듭한 무게중심 세분의 (2)의 (i)) $\ell_K^0$은 $V(K)$의 항등함수이므로 양변이 같다. $N$에서 성립한다고 하고 $J = \operatorname{Sd}^N K$, $w \in V(\operatorname{Sd} J)$라 하자. 거듭한 무게중심 세분의 (2)의 (i)에 의해 $\beta_K^{N+1} = \beta_K^N \circ \beta_J$이다. (2)를 $J$에 쓰고 귀납 가정을 $J$의 꼭짓점 $\ell_J(w)$에 쓰면
$$
\begin{aligned}
&\beta_K^{N+1}\bigl(\operatorname{st}_{\operatorname{Sd} J}(w)\bigr) \\
&\quad \subseteq \beta_K^N\bigl(\operatorname{st}_J(\ell_J(w))\bigr) \\
&\quad \subseteq \operatorname{st}_K\bigl(\ell_K^N(\ell_J(w))\bigr) \\
&\quad = \operatorname{st}_K(\ell_K^{N+1}(w))
\end{aligned}
$$
이다. 이것으로 첫째 주장이 증명되었다. $y \in X_{\operatorname{Sd}^N K}$이고 $w \in \operatorname{car}_{\operatorname{Sd}^N K}(y)$이면 $y \in \operatorname{st}_{\operatorname{Sd}^N K}(w)$이므로 $\beta_K^N(y) \in \operatorname{st}_K(\ell_K^N(w))$, 곧 $\ell_K^N(w) \in \operatorname{car}_K(\beta_K^N(y))$이다. 이것이 둘째 주장이다.

(iv) 거듭한 무게중심 세분의 (1)의 (iii)에 의해 $\operatorname{Sd}^N L$은 $\operatorname{Sd}^N K$의 부분 복합체이다. 등식을 $N$에 대한 귀납으로 보인다. $N = 0$이면 두 항등함수의 관계이다. $N$에서 성립한다고 하자. $w \in V(\operatorname{Sd}^{N+1} L)$이면, 부분 복합체 $\operatorname{Sd}^N L \subseteq \operatorname{Sd}^N K$에 (3)을 써서
$$
\ell_{\operatorname{Sd}^N L}(w) = \ell_{\operatorname{Sd}^N K}(w) \in V(\operatorname{Sd}^N L)
$$
이고, 귀납 가정에 의해 $\ell_L^{N+1}(w) = \ell_L^N(\ell_{\operatorname{Sd}^N L}(w)) = \ell_K^N(\ell_{\operatorname{Sd}^N K}(w)) = \ell_K^{N+1}(w)$이다. $s \in \operatorname{Sd}^N L$이면 (i)을 $L$에 써서 $\ell_K^N(s) = \ell_L^N(s) \in L$이다.
:::

## 예시와 반례

:::example[변 하나의 세분에서]
$K$가 $\{0, 1\}$ 위의 꽉 찬 단체이면 $\operatorname{Sd} K$의 꼭짓점은 $c(\{0\}) = 1$, $c(\{1\}) = 4$, $c(\{0, 1\}) = 5$이고, $\ell_K(1) = 0$, $\ell_K(4) = 1$, $\ell_K(5) = 1$입니다. $\operatorname{Sd} K$의 두 변 가운데 $\{1, 5\}$는 변 $\{0, 1\}$ 전체로 가고, $\{4, 5\}$는 꼭짓점 $1$ 하나로 갑니다. 실현에서는 가운데 점이 꼭짓점 $1$ 쪽으로 밀려가면서 왼쪽 절반이 변 전체로 늘어나고 오른쪽 절반이 한 점으로 눌립니다. $\{4, 5\}$에서 [[simplicial-map|퇴화하므로]] $\ell_K$는 단체 동형사상이 아닙니다.
:::

:::counterexample[단체의 꼭짓점이 아닌 값을 주는 함수]
$K$를 $\{0, 1, 2\}$ 위의 단체의 둘레라 하고, $g(c(\{0, 1\})) = 2$, 다른 $\sigma \in K$에서 $g(c(\sigma)) = \max \sigma$인 함수 $g : V(\operatorname{Sd} K) \to V(K)$를 생각합시다. $K$의 어느 두 꼭짓점도 변을 이루고 $\operatorname{Sd} K$의 단체는 원소가 둘 이하이므로 $g$는 단체 사상입니다. 하지만 (1)의 포함은 깨집니다. $s = \{c(\{0, 1\})\}$에서 $\operatorname{top}(s) = \{0, 1\}$이고 $g(s) = \{2\}$이기 때문입니다. (2)의 포함도 깨집니다. $c(\{0, 1\})$의 자리의 점을 $\beta_K$로 보낸 것은 $\{0, 1\}$의 무게중심이고, 그 운반 단체 $\{0, 1\}$은 $2$를 품지 않습니다.
:::

:::example[꼭짓점의 크기순과 번호의 크기순이 다를 때]
$\sigma = \{-1, 0\}$이면 $c(\{0\}) = 1$, $c(\{-1\}) = 2$, $c(\sigma) = 3$입니다. $\ell(1) = 0$, $\ell(2) = -1$, $\ell(3) = 0$입니다. $\ell_K$는 정수의 크기순을 지키지 않아도 되고, 여기서 지키지 않습니다. 진술이 말하는 것은 단체를 단체로 보낸다는 것뿐입니다.
:::

## 확인 질문

:::check[가장 큰 꼭짓점 대신 가장 작은 꼭짓점을 쓰면]
$\sigma \in K$에서 $g(c(\sigma)) = \min \sigma$로 정한 함수 $g : V(\operatorname{Sd} K) \to V(K)$에 대해서도 (1)과 (2)가 성립합니까?

---

성립합니다. 증명이 $\max \sigma$에 관하여 쓴 것은 $\max \sigma \in \sigma$와 $\max\{v\} = v$뿐이고, $\min$도 이 두 성질을 만족합니다. 일반적으로 모든 $\sigma \in K$에서 $g(c(\sigma)) \in \sigma$인 함수 $g$는 모두 (1)과 (2)를 만족합니다. $g(c(\{v\})) \in \{v\}$이므로 $g(c(\{v\})) = v$는 저절로 됩니다.
:::

:::check[두 번 세분한 변의 꼭짓점의 상]
$K$가 $\{0, 1\}$ 위의 꽉 찬 단체일 때, $\operatorname{Sd}^2 K$의 꼭짓점 $c(\{1, 5\})$와 $c(\{1\})$의 $\ell_K^2$에 의한 상은 무엇입니까? 여기서 $\{1, 5\}$와 $\{1\}$은 $\operatorname{Sd} K$의 단체입니다.

---

$\ell_K^2 = \ell_K \circ \ell_{\operatorname{Sd} K}$입니다. $\ell_{\operatorname{Sd} K}(c(\{1, 5\})) = 5$이고 $\ell_K(5) = 1$이므로 앞의 상은 $1$입니다. $\ell_{\operatorname{Sd} K}(c(\{1\})) = 1$이고 $\ell_K(1) = 0$이므로 뒤의 상은 $0$입니다. $\operatorname{Sd} K$의 꼭짓점 $1$은 $K$의 꼭짓점 $1$이 아니라 단체 $\{0\}$의 번호라는 점에 주의합니다.
:::
