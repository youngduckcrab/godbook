---
title: 단체 사상
title_en: Simplicial Map
aliases: [단체 사상, 단체 동형사상, 단체 사상의 합성, 퇴화, 꼭짓점 이름 바꾸기, simplicial map, simplicial isomorphism, degenerate, relabelling vertices]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체 K 의 꼭짓점에서 L 의 꼭짓점으로 가는 함수 f 가 K 의 모든 단체의 상을 L 의 단체로 보낼 때 단체 사상이라 한다. 단체의 상은 원소가 같거나 적어지고, 적어지는 경우를 퇴화라 한다. 항등함수와 합성이 단체 사상이라는 것, 동형사상의 판정, 부분 복합체로의 제한, 퇴화하지 않는 단체에서 꼭짓점 열이 꼭짓점 열로 옮겨진다는 것, 꼭짓점의 이름을 단사로 바꾸면 동형인 복합체가 된다는 것을 보인다.
requires: [set, subset, set-operations, symmetric-group, sign-of-a-permutation, function, injective-surjective-bijective, inverse-function, function-composition, image-and-preimage, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, image-of-finite-set, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, ordered-simplex-symbol]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Theorem 4.1.2 와 그 뒤 문단, p.54; Definition 4.1.20 앞 문단과 Definition 4.1.20, p.63"
    checked: original
    note: "출처 Theorem 4.1.2 는 복합체의 꼭짓점 사이의 함수 f 로서 한 단체를 이루는 꼭짓점의 상이 L 의 단체를 이루는 것을 두고, 그것이 실현 사이의 연속 사상으로 넓혀진다고 진술한 뒤, 그 넓힌 사상을 f 가 유도하는 단체 사상이라 부른다. 그 뒤 문단은 f(v_i) 가 서로 다르기를 요구하지 않는다는 것과 두 단체 사상의 합성이 단체 사상이라는 것을 적는다. 이 항목은 기하적 실현 없이 꼭짓점 사이의 함수 자체를 단체 사상으로 정의하고, 합성은 (3)에서 증명한다. 출처 Definition 4.1.20 은 사슬 사상 f_# 를 정의하면서 상의 단체를 f(v_1), …, f(v_p) 로 적어 f(v_0) 를 빠뜨린다. Definition 4.1.20 앞 문단(4.1.5 소절)은 단체 사상을 각 단체를 차원이 같거나 낮은 단체로 보내는 연속 사상으로 설명하고, 꼭짓점 사이의 함수는 Theorem 4.1.2 의 것과 같다고 적는다. 이 항목의 (1)의 0 ≤ q ≤ p 가 그 '같거나 낮은 차원' 에 해당한다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처의 부정 주장과 오류 지적을 원문으로 대조"
updated: 2026-12-17
---

:::statement
단체 복합체, 꼭짓점 집합 $V(K)$, $K^{(p)}$, 극대 단체는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. 꼭짓점 열, 방향 기호, 계수 $R$, $\{0, \dots, p\} = \{0, \dots, p\}$, $S_{\{0, \dots, p\}}$와 $\operatorname{sgn}$은 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것이다. 함수 $f$에 의한 집합의 상 $f(\sigma)$는 [[image-and-preimage|상과 역상]]의 것이고, "$S$ 위에서 단사"는 [[image-of-finite-set|유한집합의 상]]의 것이다.

**단체 사상.** $K$와 $L$이 단체 복합체일 때, 함수 $f : V(K) \to V(L)$이 $K$에서 $L$로의 **단체 사상**(simplicial map)인 것은 정확히 모든 $\sigma \in K$에서 $f(\sigma) \in L$일 때이다. 이때 $f : K \to L$로 쓴다.

**퇴화.** $f : K \to L$이 단체 사상이고 $\sigma \in K$일 때, $f$가 $\sigma$ 위에서 단사가 아니면 $f$가 $\sigma$에서 **퇴화한다**(degenerate)고 하고, $\sigma$ 위에서 단사이면 $\sigma$에서 퇴화하지 않는다고 한다.

**단체 동형사상.** 단체 사상 $f : K \to L$이 **단체 동형사상**(simplicial isomorphism)인 것은 정확히 $f : V(K) \to V(L)$이 전단사이고 그 역함수 $f^{-1}$이 $L$에서 $K$로의 단체 사상일 때이다. $K$에서 $L$로의 단체 동형사상이 있을 때 $K$와 $L$이 **동형**이라 한다.

다음이 성립한다. 아래에서 $K$, $L$, $M$은 단체 복합체이다.

1. (단체의 상) $f : K \to L$이 단체 사상이고 $p \ge 0$이며 $\sigma \in K^{(p)}$이면, $f(\sigma) \in L^{(q)}$인 정수 $q$가 있고 $0 \le q \le p$이다. $q = p$인 것은 정확히 $f$가 $\sigma$에서 퇴화하지 않을 때이다. $f$가 $\sigma$에서 퇴화하지 않으면 $\sigma$의 공집합이 아닌 모든 부분집합에서도 퇴화하지 않는다.
2. (판정) 함수 $f : V(K) \to V(L)$이 단체 사상인 것은 정확히 $K$의 모든 극대 단체 $\sigma$에서 $f(\sigma) \in L$일 때이다.
3. (항등과 합성) $V(K)$ 위의 항등함수는 $K$에서 $K$로의 단체 사상이다. $f : K \to L$과 $g : L \to M$이 단체 사상이면 $g \circ f : K \to M$도 단체 사상이다. $\sigma \in K$일 때 $g \circ f$가 $\sigma$에서 퇴화하지 않는 것은 정확히 $f$가 $\sigma$에서 퇴화하지 않고 $g$가 $f(\sigma)$에서 퇴화하지 않을 때이다.
4. (꼭짓점 열) $f : K \to L$이 단체 사상이고 $p \ge 0$, $\sigma \in K^{(p)}$이며 $w = (w_0, \dots, w_p)$가 $\sigma$의 꼭짓점 열이라 하자.
   - (i) $f$가 $\sigma$에서 퇴화하지 않으면 $f(\sigma) \in L^{(p)}$이고 $f \circ w = (f(w_0), \dots, f(w_p))$는 $f(\sigma)$의 꼭짓점 열이다. 따라서 방향 기호 $[f(w_0), \dots, f(w_p)] \in R^{L^{(p)}}$가 정해지고, $\rho \in S_{\{0, \dots, p\}}$이면
     $$
     \begin{aligned}
     &[f(w_{\rho(0)}), \dots, \\
     &\quad f(w_{\rho(p)})] = \operatorname{sgn}(\rho) \\
     &\quad \cdot [f(w_0), \dots, f(w_p)]
     \end{aligned}
     $$
     이다.
   - (ii) $f$가 $\sigma$에서 퇴화하면 $i \ne j$이고 $f(w_i) = f(w_j)$인 $i, j \in \{0, \dots, p\}$가 있다.
5. (동형사상의 판정) 단체 사상 $f : K \to L$에 대하여 다음은 서로 같은 조건이다.
   - (i) $f$는 단체 동형사상이다.
   - (ii) $f : V(K) \to V(L)$은 전단사이고, $V(K)$의 모든 공집합이 아닌 부분집합 $\tau$에서 $\tau \in K$인 것은 정확히 $f(\tau) \in L$일 때이다.
   이때 $f$는 $K$의 어느 단체에서도 퇴화하지 않고, 모든 정수 $p$에서 $\sigma$에 $f(\sigma)$를 대응시키는 함수 $K^{(p)} \to L^{(p)}$은 전단사이며 $|V(K)| = |V(L)|$이다. $f^{-1}$은 $L$에서 $K$로의 단체 동형사상이고, 두 단체 동형사상의 합성은 단체 동형사상이다.
6. (부분 복합체) $f : K \to L$이 단체 사상이라 하자.
   - (i) $K'$이 $K$의 부분 복합체이면 제한 $f|_{V(K')}$은 $K'$에서 $L$로의 단체 사상이다. 특히 $V(K')$에서 $V(K)$로의 포함 함수는 $K'$에서 $K$로의 단체 사상이다.
   - (ii) $L'$이 $L$의 부분 복합체이고 모든 $\sigma \in K$에서 $f(\sigma) \in L'$이면 $f(V(K)) \subseteq V(L')$이고, 공역을 $V(L')$으로 둔 $f$는 $K$에서 $L'$으로의 단체 사상이다.
7. (상수 사상과 빈 복합체) $L$의 꼭짓점 $y$가 있으면, 모든 꼭짓점을 $y$로 보내는 함수 $V(K) \to V(L)$은 단체 사상이다. 빈 복합체에서 $L$로의 단체 사상은 빈 함수 하나뿐이다. $K$가 빈 복합체가 아니고 $L$이 빈 복합체이면 $K$에서 $L$로의 단체 사상은 없다.
8. (꼭짓점 이름 바꾸기) $h : V(K) \to \mathbb{Z}$가 단사이면 $h(K) = \{h(\sigma) : \sigma \in K\}$는 단체 복합체이고 $V(h(K)) = h(V(K))$이며, 공역을 $h(V(K))$로 둔 $h$는 $K$에서 $h(K)$로의 단체 동형사상이다. 특히 정수 $c$에 대하여 모든 꼭짓점에 $c$를 더하는 함수는 $K$에서 $\{\{v + c : v \in \sigma\} : \sigma \in K\}$로의 단체 동형사상이다.
:::

:::english
Simplicial complexes, the vertex set $V(K)$, $K^{(p)}$ and maximal simplices are as in the entry on simplicial complexes, and subcomplexes are as in the entry on subcomplexes and skeleta. Vertex sequences, the orientation symbol, the coefficient ring $R$, $\{0, \dots, p\} = \{0, \dots, p\}$, $S_{\{0, \dots, p\}}$ and $\operatorname{sgn}$ are as in the entry on vertex sequences and the orientation symbol. The image $f(\sigma)$ of a set under a function is as in the entry on images and preimages, and "injective on $S$" is as in the entry on images of finite sets.

**Simplicial maps.** For simplicial complexes $K$ and $L$, a function $f : V(K) \to V(L)$ is a **simplicial map** from $K$ to $L$ exactly when $f(\sigma) \in L$ for every $\sigma \in K$. We then write $f : K \to L$.

**Degeneracy.** For a simplicial map $f : K \to L$ and $\sigma \in K$, we say that $f$ is **degenerate** on $\sigma$ if $f$ is not injective on $\sigma$, and nondegenerate on $\sigma$ if it is injective on $\sigma$.

**Simplicial isomorphisms.** A simplicial map $f : K \to L$ is a **simplicial isomorphism** exactly when $f : V(K) \to V(L)$ is a bijection and its inverse $f^{-1}$ is a simplicial map from $L$ to $K$. If there is a simplicial isomorphism from $K$ to $L$, we say that $K$ and $L$ are **isomorphic**.

The following hold, where $K$, $L$, $M$ are simplicial complexes.

1. (Images of simplices) If $f : K \to L$ is a simplicial map, $p \ge 0$ and $\sigma \in K^{(p)}$, then there is an integer $q$ with $f(\sigma) \in L^{(q)}$, and $0 \le q \le p$. We have $q = p$ exactly when $f$ is nondegenerate on $\sigma$. If $f$ is nondegenerate on $\sigma$, then it is nondegenerate on every nonempty subset of $\sigma$.
2. (Criterion) A function $f : V(K) \to V(L)$ is a simplicial map exactly when $f(\sigma) \in L$ for every maximal simplex $\sigma$ of $K$.
3. (Identity and composition) The identity function on $V(K)$ is a simplicial map from $K$ to $K$. If $f : K \to L$ and $g : L \to M$ are simplicial maps, then $g \circ f : K \to M$ is a simplicial map. For $\sigma \in K$, $g \circ f$ is nondegenerate on $\sigma$ exactly when $f$ is nondegenerate on $\sigma$ and $g$ is nondegenerate on $f(\sigma)$.
4. (Vertex sequences) Let $f : K \to L$ be a simplicial map, $p \ge 0$, $\sigma \in K^{(p)}$ and $w = (w_0, \dots, w_p)$ a vertex sequence of $\sigma$.
   - (i) If $f$ is nondegenerate on $\sigma$, then $f(\sigma) \in L^{(p)}$ and $f \circ w = (f(w_0), \dots, f(w_p))$ is a vertex sequence of $f(\sigma)$. Hence the orientation symbol $[f(w_0), \dots, f(w_p)] \in R^{L^{(p)}}$ is defined, and for $\rho \in S_{\{0, \dots, p\}}$
     $$
     \begin{aligned}
     &[f(w_{\rho(0)}), \dots, \\
     &\quad f(w_{\rho(p)})] = \operatorname{sgn}(\rho) \\
     &\quad \cdot [f(w_0), \dots, f(w_p)].
     \end{aligned}
     $$
   - (ii) If $f$ is degenerate on $\sigma$, then there are $i, j \in \{0, \dots, p\}$ with $i \ne j$ and $f(w_i) = f(w_j)$.
5. (Criterion for isomorphisms) For a simplicial map $f : K \to L$ the following conditions are equivalent.
   - (i) $f$ is a simplicial isomorphism.
   - (ii) $f : V(K) \to V(L)$ is a bijection, and for every nonempty subset $\tau$ of $V(K)$, $\tau \in K$ exactly when $f(\tau) \in L$.
   In that case $f$ is nondegenerate on every simplex of $K$, for every integer $p$ the function $K^{(p)} \to L^{(p)}$ sending $\sigma$ to $f(\sigma)$ is a bijection, and $|V(K)| = |V(L)|$. $f^{-1}$ is a simplicial isomorphism from $L$ to $K$, and the composition of two simplicial isomorphisms is a simplicial isomorphism.
6. (Subcomplexes) Let $f : K \to L$ be a simplicial map.
   - (i) If $K'$ is a subcomplex of $K$, then the restriction $f|_{V(K')}$ is a simplicial map from $K'$ to $L$. In particular the inclusion function from $V(K')$ to $V(K)$ is a simplicial map from $K'$ to $K$.
   - (ii) If $L'$ is a subcomplex of $L$ and $f(\sigma) \in L'$ for every $\sigma \in K$, then $f(V(K)) \subseteq V(L')$, and $f$ with codomain $V(L')$ is a simplicial map from $K$ to $L'$.
7. (Constant maps and the empty complex) If $y$ is a vertex of $L$, then the function $V(K) \to V(L)$ sending every vertex to $y$ is a simplicial map. The only simplicial map from the empty complex to $L$ is the empty function. If $K$ is not the empty complex and $L$ is the empty complex, there is no simplicial map from $K$ to $L$.
8. (Relabelling vertices) If $h : V(K) \to \mathbb{Z}$ is injective, then $h(K) = \{h(\sigma) : \sigma \in K\}$ is a simplicial complex, $V(h(K)) = h(V(K))$, and $h$ with codomain $h(V(K))$ is a simplicial isomorphism from $K$ to $h(K)$. In particular, for an integer $c$, the function adding $c$ to every vertex is a simplicial isomorphism from $K$ to $\{\{v + c : v \in \sigma\} : \sigma \in K\}$.
:::

## 직관

단체 사상은 꼭짓점을 꼭짓점으로 보내되, 한 조각을 이루던 꼭짓점들이 옮겨 간 뒤에도 한 조각을 이루게 하는 함수입니다. 꼭짓점 두 개가 같은 곳으로 갈 수는 있습니다. 그러면 삼각형이 선분으로, 선분이 점으로 납작해지는데, 이것이 퇴화입니다. 단체의 상은 원래 단체보다 꼭짓점이 많아질 수 없습니다((1)).

꼭짓점이 정수라서 같은 모양의 복합체를 여러 정수 집합 위에 만들 수 있습니다. (8)은 꼭짓점의 이름을 바꾸어도 구조가 같다는 것을 말합니다. 이름을 바꾸는 함수가 크기순을 지키지 않아도 됩니다. 그때는 크기순 꼭짓점 열이 크기순 꼭짓점 열로 가지 않을 수 있으므로 방향 기호의 부호가 달라질 수 있는데, 그 부호는 (4)의 (i)에서 꼭짓점 열을 따라 계산하면 됩니다.

## 증명

:::idea
모두 정의와 [[image-of-finite-set|유한집합의 상]]의 1–3에서 나온다. 단체의 원소의 개수와 상의 원소의 개수를 비교하는 것이 거의 전부이다. (8)은 단사인 $h$가 부분집합의 상을 부분집합의 상으로 일대일로 보낸다는 것을 쓴다.
:::

:::hint
(5)에서 (i)이면 (ii)를 볼 때 $\tau \subseteq V(K)$이고 $f(\tau) \in L$이면 $f^{-1}$이 단체 사상이라는 것을 $f(\tau)$에 쓰고, $f^{-1}(f(\tau)) = \tau$를 씁니다.
:::

:::proof
[[abstract-simplicial-complex|단체 복합체]]의 번호 붙은 성질을 "복합체의 (1)" 등으로, [[image-of-finite-set|유한집합의 상]]의 번호를 "상의 1" 등으로 부른다.

**(1)의 증명.** $f(\sigma) \in L$이므로 복합체의 (2)에 의해 $f(\sigma) \in L^{(q)}$인 정수 $q = |f(\sigma)| - 1 \ge 0$이 있다. 상의 1에 의해 $|f(\sigma)| \le |\sigma| = p + 1$이므로 $q \le p$이고, 상의 2, 3에 의해 $|f(\sigma)| = |\sigma|$인 것은 정확히 $f$가 $\sigma$ 위에서 단사일 때이다. $f$가 $\sigma$ 위에서 단사이고 $\tau \subseteq \sigma$이면 $\tau$ 위에서도 단사인 것은 단사의 정의에서 바로 나온다.

**(2)의 증명.** 단체 사상이면 극대 단체에서도 상이 $L$에 든다. 거꾸로 극대 단체에서 상이 $L$에 든다고 하고 $\tau \in K$라 하자. 복합체의 (5)의 (iii)에 의해 $\tau \subseteq \sigma$인 극대 단체 $\sigma$가 있다. $f(\tau) \subseteq f(\sigma)$이고 $\tau \ne \emptyset$이므로 $f(\tau) \ne \emptyset$이다. $f(\sigma) \in L$이므로 단체 복합체의 정의의 조건 (ii)에 의해 $f(\tau) \in L$이다.

**(3)의 증명.** 항등함수 $i$는 $i(\sigma) = \sigma$이다. $\sigma \in K$이면 $f(\sigma) \in L$이므로 $g(f(\sigma)) \in M$이고, $(g \circ f)(\sigma) = g(f(\sigma))$는 상의 정의에서 바로 나온다. 마지막 문장: 상의 2를 쓰면 $g \circ f$가 $\sigma$에서 퇴화하지 않는 것은 $|g(f(\sigma))| = |\sigma|$일 때이다. 상의 1에 의해 $|g(f(\sigma))| \le |f(\sigma)| \le |\sigma|$이므로, 이것은 $|g(f(\sigma))| = |f(\sigma)|$이고 $|f(\sigma)| = |\sigma|$일 때, 곧 상의 2에 의해 $g$가 $f(\sigma)$ 위에서 단사이고 $f$가 $\sigma$ 위에서 단사일 때와 같다.

**(4)의 증명.** (i) (1)에 의해 $f(\sigma) \in L^{(p)}$이다. $w$는 $\{0, \dots, p\}$에서 $\sigma$로의 전단사이고 $f$는 $\sigma$ 위에서 단사이므로 $f \circ w$는 단사이고, 그 상은 $f(w(\{0, \dots, p\})) = f(\sigma)$이다. 따라서 $f \circ w$는 $\{0, \dots, p\}$에서 $f(\sigma)$로의 전단사, 곧 $f(\sigma)$의 꼭짓점 열이다. $\rho \in S_{\{0, \dots, p\}}$이면 $(f \circ w) \circ \rho = f \circ (w \circ \rho)$이므로 마지막 등식은 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 (2)를 $L$의 단체 $f(\sigma)$와 꼭짓점 열 $f \circ w$에 쓴 것이다. (ii) $f$가 $\sigma$ 위에서 단사가 아니면 $s \ne s'$이고 $f(s) = f(s')$인 $s, s' \in \sigma$가 있고, $w$가 전단사이므로 $i = w^{-1}(s)$, $j = w^{-1}(s')$는 서로 다르다.

**(5)의 증명.** (i)이면 (ii): $f$는 전단사이다. $\tau \in K$이면 $f(\tau) \in L$이다. 거꾸로 $\tau$가 $V(K)$의 공집합이 아닌 부분집합이고 $f(\tau) \in L$이면, $f^{-1}$이 단체 사상이므로 $f^{-1}(f(\tau)) \in K$이고, $f$가 전단사이므로 $f^{-1}(f(\tau)) = \tau$이다.

(ii)이면 (i): $\rho \in L$이라 하자. 복합체의 (1)에 의해 $\rho$는 $V(L)$의 공집합이 아닌 부분집합이고, $\tau = f^{-1}(\rho)$는 $V(K)$의 공집합이 아닌 부분집합이며 $f(\tau) = \rho$이다($f$가 전사이다). (ii)에 의해 $\tau \in K$이다. 따라서 $f^{-1}$은 $L$에서 $K$로의 단체 사상이다.

이때 $f$는 전단사이므로 모든 집합 위에서 단사이고, 따라서 (1)에 의해 $\sigma \in K^{(p)}$이면 $f(\sigma) \in L^{(p)}$이다. 같은 것을 $f^{-1}$에 쓰면 $\rho \in L^{(p)}$이면 $f^{-1}(\rho) \in K^{(p)}$이고, $f(f^{-1}(\rho)) = \rho$, $f^{-1}(f(\sigma)) = \sigma$이므로 $K^{(p)} \to L^{(p)}$은 전단사이다. $|V(K)| = |V(L)|$은 [[number-of-elements-is-unique]]의 2이다. $f^{-1}$의 역함수는 $f$이므로 $f^{-1}$은 단체 동형사상이다. $f : K \to L$, $g : L \to M$이 단체 동형사상이면 $g \circ f$는 전단사이고 그 역함수 $f^{-1} \circ g^{-1}$은 (3)에 의해 단체 사상이다.

**(6)의 증명.** (i) [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (1)의 (ii)에 의해 $V(K') \subseteq V(K)$이므로 제한이 정해지고, $\sigma \in K'$이면 $\sigma \in K$이어서 $f|_{V(K')}(\sigma) = f(\sigma) \in L$이다. 포함 함수는 $V(K)$ 위의 항등함수를 $K$에 (i)로 쓴 것이다. (ii) $v \in V(K)$이면 $\{v\} \in K$이므로 $\{f(v)\} = f(\{v\}) \in L'$이고 $f(v) \in V(L')$이다. 나머지는 정의 그대로이다.

**(7)의 증명.** $\sigma \in K$이면 $\sigma \ne \emptyset$이므로 상수 함수에 의한 상은 $\{y\}$이고, $y \in V(L)$이므로 $\{y\} \in L$이다. 빈 복합체의 꼭짓점 집합은 공집합이므로(복합체의 (1)) 그 위의 함수는 빈 함수 하나뿐이고, 조건은 확인할 단체가 없어 성립한다. $K \ne \emptyset$이면 $V(K) \ne \emptyset$이고 $V(L) = \emptyset$이므로 $V(K)$에서 $V(L)$로의 함수가 없다.

**(8)의 증명.** $V' = h(V(K))$로 두면 상의 1에 의해 $\mathbb{Z}$의 유한 부분집합이다. $\sigma \in K$이면 $h(\sigma)$는 $V'$의 공집합이 아닌 부분집합이다. $\rho$가 $h(\sigma)$의 공집합이 아닌 부분집합이면 $\tau = \{v \in \sigma : h(v) \in \rho\}$는 $\sigma$의 공집합이 아닌 부분집합이고 $h(\tau) = \rho$이므로, $\tau \in K$에서 $\rho \in h(K)$이다. $v \in V(K)$이면 $\{h(v)\} = h(\{v\}) \in h(K)$이다. 따라서 $h(K)$는 단체 복합체이고 복합체의 (1)에 의해 $V(h(K)) = V'$이다. 공역을 $V'$으로 둔 $h$는 전단사이다. $\tau$가 $V(K)$의 공집합이 아닌 부분집합이고 $h(\tau) \in h(K)$이면 $h(\tau) = h(\sigma)$인 $\sigma \in K$가 있고, $h$가 단사이므로 $\tau = \sigma$이다. 거꾸로 $\tau \in K$이면 $h(\tau) \in h(K)$이다. (5)에 의해 $h$는 단체 동형사상이다. 정수 $c$를 더하는 함수는 $v + c = v' + c$이면 $v = v'$이므로 단사이다.
:::

## 예시와 반례

:::example[삼각형을 선분으로 접기]
$K$를 $\{0, 1, 2\}$ 위의 꽉 찬 단체, $L$을 $\{0, 1\}$ 위의 꽉 찬 단체라 하고 $f(0) = 0$, $f(1) = 1$, $f(2) = 1$로 두면, $K$의 단체의 상은 $\{0\}$, $\{1\}$, $\{0, 1\}$ 가운데 하나이므로 $f$는 단체 사상입니다. $f$는 $\{0, 1\}$, $\{0, 2\}$, $\{0\}$, $\{1\}$, $\{2\}$에서 퇴화하지 않고, $\{1, 2\}$와 $\{0, 1, 2\}$에서 퇴화합니다. $\{0, 2\}$의 꼭짓점 열 $(2, 0)$에 $f$를 쓰면 $\{0, 1\}$의 꼭짓점 열 $(f(2), f(0)) = (1, 0)$이 되고, $[2, 0] = -e_{\{0, 2\}}$, $[1, 0] = -e_{\{0, 1\}}$입니다. 크기순 꼭짓점 열 $(0, 2)$에 쓰면 $(0, 1)$이 되고, 두 기호는 $e_{\{0, 2\}}$, $e_{\{0, 1\}}$입니다.
:::

:::example[크기순을 지키지 않는 이름 바꾸기]
$h(0) = 5$, $h(1) = 3$으로 정한 $h$는 $\{0, 1\}$ 위의 꽉 찬 단체에서 $\{3, 5\}$ 위의 꽉 찬 단체로의 단체 동형사상입니다((8)). 크기순 꼭짓점 열 $(0, 1)$은 $(5, 3)$으로 가고, $[0, 1] = e_{\{0, 1\}}$이지만 $[5, 3] = -e_{\{3, 5\}}$입니다. 단체 동형사상이 크기순 꼭짓점 열을 크기순 꼭짓점 열로 보내지는 않습니다.
:::

:::counterexample[꼭짓점의 전단사이지만 단체 사상이 아닌 것]
$K$를 $\{0, 1, 2\}$ 위의 단체의 둘레(꼭짓점 셋과 변 셋)라 하고, $L$을 꼭짓점이 $0, 1, 2$이고 변이 $\{0, 1\}$, $\{1, 2\}$뿐인 그래프의 복합체라 하자([[simplicial-complex-examples|단체 복합체의 예]]의 (2), (3)). $V(K)$ 위의 항등함수는 $V(K) = V(L)$의 전단사이지만, $\{0, 2\} \in K$의 상 $\{0, 2\}$가 $L$에 없으므로 $K$에서 $L$로의 단체 사상이 아닙니다. 반대로 $L$에서 $K$로는 단체 사상이지만, (5)의 (ii)가 $\tau = \{0, 2\}$에서 성립하지 않으므로 단체 동형사상은 아닙니다. 꼭짓점의 전단사가 단체 사상이어도 단체 동형사상이라는 보장은 없습니다.
:::

## 확인 질문

:::check[단체 사상 $f : K \to L$이 $\sigma \in K^{(2)}$에서 퇴화하면 $f(\sigma)$는 어느 $L^{(q)}$에 드는가?]
$L^{(0)}$이나 $L^{(1)}$입니다. (1)에 의해 $q \le 2$이고, 퇴화하므로 $q \ne 2$입니다.
:::

:::check[$K = \{\{0\}, \{1\}\}$에서 $\{5\}$ 위의 점 복합체로의 단체 사상은 몇 개인가?]
하나입니다. $V(K) = \{0, 1\}$에서 $\{5\}$로의 함수는 상수 함수 하나뿐이고, (7)에 의해 그것은 단체 사상입니다. 두 꼭짓점이 따로 떨어진 $K$의 단체는 모두 꼭짓점이 하나이므로 이 사상은 어느 단체에서도 퇴화하지 않습니다.
:::
