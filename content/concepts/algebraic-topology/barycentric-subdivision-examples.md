---
title: 무게중심 세분의 예
title_en: Examples of Barycentric Subdivision
aliases: [변의 세분, 삼각형의 세분, 단체 사상의 세분, subdivision of a triangle, subdivided simplicial map]
kind: proposition
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 변 하나와 꽉 찬 삼각형, 삼각형의 둘레, 삼각형에 변을 하나 단 복합체의 무게중심 세분을 단체의 목록으로 적는다. 꼭짓점이 n 개인 꽉 찬 단체의 세분에는 (n − 1)-단체가 n! 개 있다. 단체 사상 f 는 세분 사이의 단체 사상 Sd f 를 주지만, 실현 사이의 위상동형사상 β 를 거쳐 비교하면 f 의 실현과 Sd f 의 실현은 다를 수 있다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, image-and-preimage, image-of-finite-set, finite-set, number-of-elements-is-unique, factorial, prime-number, well-ordering-principle, linear-map, sum-over-a-finite-set-in-an-abelian-group, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, simplicial-map, ordered-simplex-symbol, geometric-realization, realization-of-a-simplicial-map, code-of-a-finite-set-of-integers, barycentric-subdivision, subdivision-of-subcomplexes, realization-of-barycentric-subdivision]
sources:
  - ref: mishra-subdivision
    loc: "3절 Barycentric subdivision of complex, Example 3.3, pp.10–11; Figure 7, p.11"
    checked: original
    note: "출처는 삼각형 [v₀ v₁ v₂]의 꼭짓점 v₀ 에 변 [v₀ w]를 단 복합체를 한 번과 두 번 세분하고, 한 번 세분하면 변마다 두 변, 삼각형이 여섯 2-단체가 되며 두 번 세분하면 삼각형 쪽이 36개의 삼각형, 단 변 쪽이 네 변이 된다고 적는다. (2)의 (i)의 여섯 2-단체는 Step 3 이 적는 여섯 2-단체와 같은 꼴이다. (3)은 같은 꼴의 복합체를 정수 꼭짓점 0, 1, 2, 3 으로 두고 한 번 세분한 단체를 센 것이고, 예시 '두 번 세분한 단체의 개수'도 같은 복합체이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 Topological Invariance 소절, Figure 4.1.7, p.65"
    checked: original
    note: "출처의 그림도 삼각형의 한 꼭짓점에 변을 하나 단 복합체 K 와 그 첫째, 둘째 세분을 보인다. (3)과 같은 꼴이다."
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "3절 Review of Subdivision, Example 3.5, p.5"
    checked: original
    note: "무게중심 세분의 정의에만 쓴다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체, 꼭짓점 집합 $V(K)$, $p$-단체, 생성하는 단체 복합체는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 단체의 둘레는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이며, 단체 사상, 합성, "퇴화한다", 상 $f(\sigma)$는 [[simplicial-map|단체 사상]]의 것이다. 꼭짓점 열은 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것이다. 번호 $c(\sigma)$는 [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]의 것, 깃발, $\operatorname{Sd} K$, $\operatorname{top}(s)$, $F_w$는 [[barycentric-subdivision|무게중심 세분]]의 것, $\sigma$ 위의 꽉 찬 단체 $\Delta_\sigma$와 $\sigma$의 공집합이 아닌 진부분집합 전체 $L_\sigma$는 [[subdivision-of-subcomplexes|부분 복합체의 세분과 뿔 조건]]의 것이다. $e_{K,v}$, $\operatorname{car}_K$, $X_K$는 [[geometric-realization|기하적 실현]]의 것, 단체 사상의 실현 $X_f$는 [[realization-of-a-simplicial-map|단체 사상의 실현]]의 것, 무게중심 $b_\sigma$와 $\beta_K$는 [[realization-of-barycentric-subdivision|무게중심 세분의 실현]]의 것이다. $n!$은 [[factorial|계승]]의 것이다.

1. (변) $\sigma = \{0, 1\}$이면
   $$
   \begin{aligned}
   \operatorname{Sd} \Delta_\sigma = \{&\{1\}, \{4\}, \{5\}, \\
   &\{1, 5\}, \{4, 5\}\}
   \end{aligned}
   $$
   이고, $1 = c(\{0\})$, $4 = c(\{1\})$, $5 = c(\{0, 1\})$이다. $\beta_{\Delta_\sigma}$는 꼭짓점 $5$의 점을 $e_1$과 $e_2$의 가운데 점 $(1/2, 1/2)$로 보낸다.
2. (꽉 찬 단체와 그 둘레)
   - (i) $\sigma = \{0, 1, 2\}$이면 $\operatorname{Sd} \Delta_\sigma$는 꼭짓점이 $1, 4, 5, 16, 17, 20, 21$의 $7$개, $1$-단체가 $12$개, $2$-단체가 $6$개이고, 그 밖의 단체는 없다. $2$-단체는 다음 여섯이다.
     $$
     \begin{aligned}
     &\{1, 5, 21\}, \{4, 5, 21\}, \\
     &\{1, 17, 21\}, \{16, 17, 21\}, \\
     &\{4, 20, 21\}, \{16, 20, 21\}
     \end{aligned}
     $$
   - (ii) $\sigma = \{0, 1, 2\}$이면 $\operatorname{Sd} L_\sigma$는 꼭짓점이 $1, 4, 5, 16, 17, 20$의 $6$개이고, $1$-단체는 $\{1, 5\}$, $\{4, 5\}$, $\{1, 17\}$, $\{16, 17\}$, $\{4, 20\}$, $\{16, 20\}$의 $6$개이며, 그 밖의 단체는 없다.
   - (iii) (꼭짓점이 $n$개인 경우) $V$가 $\mathbb{Z}$의 유한 부분집합이고 $|V| = n \ge 1$이면 $\operatorname{Sd} \Delta_V$의 $(n-1)$-단체는 정확히 $n!$개이고, $V$의 꼭짓점 열 $w = (w_0, \dots, w_{n-1})$마다 하나씩인
     $$
     \begin{aligned}
     F_w = \{&c(\{w_0\}), \\
     &c(\{w_0, w_1\}), \dots, \\
     &c(\{w_0, \dots, w_{n-1}\})\}
     \end{aligned}
     $$
     이다.
3. (삼각형에 변을 단 복합체) $K$를 $\{\{0, 1, 2\}, \{0, 3\}\}$이 생성하는 단체 복합체라 하자. 그러면 $\operatorname{Sd} K = \operatorname{Sd} \Delta_{\{0, 1, 2\}} \cup \operatorname{Sd} \Delta_{\{0, 3\}}$이고, 이 두 세분의 교집합은 $\{\{1\}\}$이며, $\operatorname{Sd} K$는 꼭짓점이 $9$개, $1$-단체가 $14$개, $2$-단체가 $6$개이고 그 밖의 단체는 없다.
4. (단체 사상의 세분) $K$, $L$이 단체 복합체이고 $f : K \to L$이 단체 사상이라 하자.
   - (i) $\sigma \in K$에서 $c(\sigma)$를 $c(f(\sigma))$로 보내는 함수 $V(\operatorname{Sd} K) \to V(\operatorname{Sd} L)$이 있고, 이것은 $\operatorname{Sd} K$에서 $\operatorname{Sd} L$로의 단체 사상이다. 이것을 $\operatorname{Sd} f$로 쓴다. $s \in \operatorname{Sd} K$이면 $\operatorname{top}((\operatorname{Sd} f)(s)) = f(\operatorname{top}(s))$이다.
   - (ii) $K \ne \emptyset$이고 $y \in X_{\operatorname{Sd} K}$이면 두 점 $X_f(\beta_K(y))$와 $\beta_L(X_{\operatorname{Sd} f}(y))$의 운반 단체는 둘 다 $f(\operatorname{top}(\operatorname{car}_{\operatorname{Sd} K}(y)))$이다.
   - (iii) $f$가 $K$의 어느 단체에서도 퇴화하지 않으면 $X_f \circ \beta_K = \beta_L \circ X_{\operatorname{Sd} f}$이다.
   - (iv) (맞지 않는 예) $K = \Delta_{\{0, 1, 2\}}$, $L = \Delta_{\{0, 1\}}$이고 $f(0) = f(1) = 0$, $f(2) = 1$이면 $f$는 단체 사상이지만 $X_f \circ \beta_K \ne \beta_L \circ X_{\operatorname{Sd} f}$이다. 꼭짓점 $21 = c(\{0, 1, 2\})$의 점 $y = e_{\operatorname{Sd} K, 21}$에서
     $$
     \begin{aligned}
     X_f(\beta_K(y)) &= (2/3, 1/3), \\
     \beta_L(X_{\operatorname{Sd} f}(y)) &= (1/2, 1/2)
     \end{aligned}
     $$
     이다.
:::

:::english
Simplicial complexes, vertex sets $V(K)$, $p$-simplices and generated complexes are as in the entry on simplicial complexes, the boundary of a simplex is as in the entry on examples of simplicial complexes, and simplicial maps, their composition, "degenerate" and the image $f(\sigma)$ are as in the entry on simplicial maps. Vertex sequences are as in the entry on vertex sequences and oriented symbols. The code $c(\sigma)$ is as in the entry on codes of finite sets of integers; flags, $\operatorname{Sd} K$, $\operatorname{top}(s)$ and $F_w$ are as in the entry on barycentric subdivision; the full simplex $\Delta_\sigma$ and the set $L_\sigma$ of all nonempty proper subsets of $\sigma$ are as in the entry on subdivision of subcomplexes. $e_{K,v}$, $\operatorname{car}_K$ and $X_K$ are as in the entry on geometric realizations, the realization $X_f$ of a simplicial map is as in the entry of that name, and the barycenter $b_\sigma$ and $\beta_K$ are as in the entry on the realization of the barycentric subdivision. $n!$ is as in the entry on factorials.

1. (An edge) If $\sigma = \{0, 1\}$, then
   $$
   \begin{aligned}
   \operatorname{Sd} \Delta_\sigma = \{&\{1\}, \{4\}, \{5\}, \\
   &\{1, 5\}, \{4, 5\}\},
   \end{aligned}
   $$
   where $1 = c(\{0\})$, $4 = c(\{1\})$ and $5 = c(\{0, 1\})$. $\beta_{\Delta_\sigma}$ sends the point of the vertex $5$ to the midpoint $(1/2, 1/2)$ of $e_1$ and $e_2$.
2. (Full simplices and their boundaries)
   - (i) If $\sigma = \{0, 1, 2\}$, then $\operatorname{Sd} \Delta_\sigma$ has the $7$ vertices $1, 4, 5, 16, 17, 20, 21$, has $12$ $1$-simplices and $6$ $2$-simplices, and has no other simplices. The $2$-simplices are the following six.
     $$
     \begin{aligned}
     &\{1, 5, 21\}, \{4, 5, 21\}, \\
     &\{1, 17, 21\}, \{16, 17, 21\}, \\
     &\{4, 20, 21\}, \{16, 20, 21\}
     \end{aligned}
     $$
   - (ii) If $\sigma = \{0, 1, 2\}$, then $\operatorname{Sd} L_\sigma$ has the $6$ vertices $1, 4, 5, 16, 17, 20$ and the $6$ $1$-simplices $\{1, 5\}$, $\{4, 5\}$, $\{1, 17\}$, $\{16, 17\}$, $\{4, 20\}$, $\{16, 20\}$, and has no other simplices.
   - (iii) (The case of $n$ vertices) If $V$ is a finite subset of $\mathbb{Z}$ with $|V| = n \ge 1$, then $\operatorname{Sd} \Delta_V$ has exactly $n!$ $(n-1)$-simplices, namely one for each vertex sequence $w = (w_0, \dots, w_{n-1})$ of $V$:
     $$
     \begin{aligned}
     F_w = \{&c(\{w_0\}), \\
     &c(\{w_0, w_1\}), \dots, \\
     &c(\{w_0, \dots, w_{n-1}\})\}.
     \end{aligned}
     $$
3. (A triangle with an edge attached) Let $K$ be the simplicial complex generated by $\{\{0, 1, 2\}, \{0, 3\}\}$. Then $\operatorname{Sd} K = \operatorname{Sd} \Delta_{\{0, 1, 2\}} \cup \operatorname{Sd} \Delta_{\{0, 3\}}$, the intersection of these two subdivisions is $\{\{1\}\}$, and $\operatorname{Sd} K$ has $9$ vertices, $14$ $1$-simplices and $6$ $2$-simplices, and has no other simplices.
4. (Subdivision of a simplicial map) Let $K$, $L$ be simplicial complexes and $f : K \to L$ a simplicial map.
   - (i) There is a function $V(\operatorname{Sd} K) \to V(\operatorname{Sd} L)$ sending $c(\sigma)$ to $c(f(\sigma))$ for $\sigma \in K$, and it is a simplicial map from $\operatorname{Sd} K$ to $\operatorname{Sd} L$. It is written $\operatorname{Sd} f$. If $s \in \operatorname{Sd} K$, then $\operatorname{top}((\operatorname{Sd} f)(s)) = f(\operatorname{top}(s))$.
   - (ii) If $K \ne \emptyset$ and $y \in X_{\operatorname{Sd} K}$, then the carriers of the two points $X_f(\beta_K(y))$ and $\beta_L(X_{\operatorname{Sd} f}(y))$ are both $f(\operatorname{top}(\operatorname{car}_{\operatorname{Sd} K}(y)))$.
   - (iii) If $f$ is not degenerate on any simplex of $K$, then $X_f \circ \beta_K = \beta_L \circ X_{\operatorname{Sd} f}$.
   - (iv) (An example without agreement) If $K = \Delta_{\{0, 1, 2\}}$, $L = \Delta_{\{0, 1\}}$ and $f(0) = f(1) = 0$, $f(2) = 1$, then $f$ is a simplicial map but $X_f \circ \beta_K \ne \beta_L \circ X_{\operatorname{Sd} f}$. At the point $y = e_{\operatorname{Sd} K, 21}$ of the vertex $21 = c(\{0, 1, 2\})$ we have
     $$
     \begin{aligned}
     X_f(\beta_K(y)) &= (2/3, 1/3), \\
     \beta_L(X_{\operatorname{Sd} f}(y)) &= (1/2, 1/2).
     \end{aligned}
     $$
:::

## 직관

작은 복합체에서는 깃발을 모두 적을 수 있습니다. 꽉 찬 삼각형의 길이 $3$인 깃발은 "꼭짓점 하나, 그것을 품는 변, 삼각형"이고, 이것은 세 꼭짓점을 하나씩 더해 가는 순서와 같습니다. 순서가 $3! = 6$가지이므로 작은 삼각형도 여섯 개입니다. 꼭짓점이 $n$개일 때도 같은 셈입니다((2)의 (iii)).

복합체를 이루는 조각이 여럿이면 조각마다 세분해 붙이면 됩니다. 삼각형에 변을 하나 단 복합체에서 삼각형은 여섯 조각으로, 단 변은 두 조각으로 나뉘고, 두 부분은 공통 꼭짓점 $0$의 자리인 새 꼭짓점 $1 = c(\{0\})$에서만 만납니다((3)).

단체 사상 $f$도 세분할 수 있습니다. 단체 $\sigma$의 이름 $c(\sigma)$를 단체 $f(\sigma)$의 이름으로 보내면 됩니다. 이 사상과 원래의 $f$는 "어느 단체로 가는가"까지는 같지만((ii)), 점의 자리까지 같지는 않을 수 있습니다. $f$가 $\sigma$의 두 꼭짓점을 한 점으로 모으면, $\sigma$의 한가운데는 $f$로 그 점 쪽으로 치우친 곳에 갈 수 있는데 $\operatorname{Sd} f$로는 늘 $f(\sigma)$의 한가운데로 가기 때문입니다((iv)).

## 증명

:::idea
단체의 목록은 깃발의 목록이다. 꼭짓점의 번호를 계산하고 포함 관계를 적으면 (1)–(3)이 나온다. (4)의 (iii)은 양쪽이 모두 선형사상의 제한이므로 $\operatorname{Sd} K$의 꼭짓점의 점에서만 비교하면 된다.
:::

:::hint
(4)의 (iii)에서 $f$가 $\sigma$ 위에서 단사이면 $X_f(b_\sigma)$의 좌표가 $f(\sigma)$의 꼭짓점마다 $1/|\sigma|$이고, $|\sigma| = |f(\sigma)|$입니다.
:::

:::proof
"번호 (4)", "세분 (2)", "세분의 실현 (2)"처럼 쓴 것은 각각 [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]], [[barycentric-subdivision|무게중심 세분]], [[realization-of-barycentric-subdivision|무게중심 세분의 실현]]의 번호이다. 번호의 정의에 의해 $c(\{0\}) = 2^0 = 1$, $c(\{1\}) = 2^2 = 4$, $c(\{2\}) = 2^4 = 16$, $c(\{3\}) = 2^6 = 64$이고, 번호 (2)의 (ii)에 의해 $c(\{0, 1\}) = 5$, $c(\{0, 2\}) = 17$, $c(\{1, 2\}) = 20$, $c(\{0, 1, 2\}) = 21$, $c(\{0, 3\}) = 65$이다.

**(1)의 증명.** $\Delta_\sigma = \{\{0\}, \{1\}, \{0, 1\}\}$이고, 깃발은 길이 $1$인 셋과 길이 $2$인 $(\{0\}, \{0, 1\})$, $(\{1\}, \{0, 1\})$이다. 세분 (2)의 (ii)에 의해 단체는 적은 다섯이다. 세분의 실현 (2)에 의해 꼭짓점 $5$의 점은 $b_{\{0, 1\}}$로 가고, $\Delta_\sigma$에서 $e_{\Delta_\sigma, 0} = e_1$, $e_{\Delta_\sigma, 1} = e_2$이므로 이것은 $(1/2, 1/2)$이다.

**(2)의 (iii)의 증명.** $V$는 $\Delta_V$의 $(n-1)$-단체이고, $\Delta_V$의 단체는 모두 $V$의 부분집합이다. 그래서 $s$가 $\operatorname{Sd} \Delta_V$의 $(n-1)$-단체이면 $\operatorname{top}(s) \subseteq V$이고, 세분 (3)의 (v)의 마지막 문장에 의해 $\operatorname{top}(s) = V$이다. 같은 (v)에 의해 $V$의 꼭짓점 열 $w$에 $F_w$를 대응시키는 함수는 $(n-1)$-단체 전체의 집합으로의 전단사이고, 그 개수는 $n!$이다.

**(2)의 (i), (ii)의 증명.** $\Delta_\sigma$의 단체는 $7$개이고 그 번호가 적은 일곱 정수이므로, 세분 (1)에 의해 꼭짓점은 이것들이다. 길이 $2$인 깃발은 꼭짓점 하나와 그것을 품는 변의 짝이 변마다 $2$개씩 $6$개, 꼭짓점과 $\sigma$의 짝이 $3$개, 변과 $\sigma$의 짝이 $3$개로 모두 $12$개이다. 길이 $3$인 깃발은 (iii)에 의해 $6$개이고, 꼭짓점 열 $(0, 1, 2)$, $(1, 0, 2)$, $(0, 2, 1)$, $(2, 0, 1)$, $(1, 2, 0)$, $(2, 1, 0)$이 차례로 적은 여섯 단체를 준다. 세분 (4)에 의해 차원이 $2$이므로 다른 단체는 없다. $L_\sigma$에서는 $\sigma$가 빠지므로 꼭짓점은 $21$을 뺀 여섯이고, 길이 $2$인 깃발은 꼭짓점과 그것을 품는 변의 짝 $6$개이며, $L_\sigma$의 차원이 $1$이므로 다른 단체는 없다. 변 $\{0, 1\}$, $\{0, 2\}$, $\{1, 2\}$의 짝이 차례로 $\{1, 5\}$, $\{4, 5\}$와 $\{1, 17\}$, $\{16, 17\}$과 $\{4, 20\}$, $\{16, 20\}$을 준다.

**(3)의 증명.** 생성하는 복합체의 정의에 의해 $K = \Delta_{\{0, 1, 2\}} \cup \Delta_{\{0, 3\}}$이고 $\Delta_{\{0, 1, 2\}} \cap \Delta_{\{0, 3\}} = \{\{0\}\}$이다. [[subdivision-of-subcomplexes|부분 복합체의 세분과 뿔 조건]]의 (2)에 의해 첫 등식이 성립하고, 교집합은 $\operatorname{Sd} \{\{0\}\} = \{\{1\}\}$이다. $\Delta_{\{0, 3\}}$의 깃발은 (1)의 증명에서처럼 다섯이고 $\operatorname{Sd} \Delta_{\{0, 3\}}$의 단체는 $\{1\}$, $\{64\}$, $\{65\}$, $\{1, 65\}$, $\{64, 65\}$이다. (2)의 (i)의 단체에 $\{1\}$을 뺀 나머지 넷을 더하면 꼭짓점은 $7 + 2 = 9$개, $1$-단체는 $12 + 2 = 14$개, $2$-단체는 $6$개이다.

**(4)의 (i)의 증명.** 세분 (1)에 의해 $V(\operatorname{Sd} K)$의 원소마다 그것을 번호로 갖는 $\sigma \in K$가 하나뿐이고 $f(\sigma) \in L$이므로 함수 $g = \operatorname{Sd} f$가 정해진다. $s \in \operatorname{Sd} K$이고 $(\sigma_0, \dots, \sigma_p)$가 $s$를 주는 깃발이면 $g(s) = \{c(f(\sigma_i)) : 0 \le i \le p\}$이고, $i \le j$이면 $f(\sigma_i) \subseteq f(\sigma_j)$이므로 $\{f(\sigma_0), \dots, f(\sigma_p)\}$의 어느 두 원소도 포함으로 견줄 수 있다. 세분 (2)의 (i)에 의해 $g(s) \in \operatorname{Sd} L$이다. 또 모든 $i$에서 $f(\sigma_i) \subseteq f(\sigma_p)$이므로 번호 (2)의 (iii)에 의해 $\max g(s) = c(f(\sigma_p))$이고, 세분 (3)의 (i)에 의해 $\operatorname{top}(g(s)) = f(\sigma_p) = f(\operatorname{top}(s))$이다.

**(4)의 (ii)의 증명.** $s = \operatorname{car}_{\operatorname{Sd} K}(y)$라 하자. [[realization-of-a-simplicial-map|단체 사상의 실현]]의 (2)의 (i)과 세분의 실현 (1)의 (ii)에 의해 앞의 점의 운반 단체는 $f(\operatorname{car}_K(\beta_K(y))) = f(\operatorname{top}(s))$이고, 뒤의 점의 운반 단체는 $\operatorname{top}(\operatorname{car}_{\operatorname{Sd} L}(X_{\operatorname{Sd} f}(y))) = \operatorname{top}((\operatorname{Sd} f)(s))$이며, (i)에 의해 이것도 $f(\operatorname{top}(s))$이다.

**(4)의 (iii)의 증명.** $K = \emptyset$이면 두 함수 모두 빈 함수이다. $K \ne \emptyset$이라 하자. 세분의 실현 (2)와 단체 사상의 실현의 (1)에 의해 두 합성은 각각 선형사상 $\mathbb{R}^{n_{\operatorname{Sd} K}} \to \mathbb{R}^{n_L}$을 $X_{\operatorname{Sd} K}$로 제한한 것이다. $y \in X_{\operatorname{Sd} K}$의 좌표는 $V(\operatorname{Sd} K)$의 원소의 자리가 아닌 곳에서 $0$이므로 $y$는 $y[w]\, e_{\operatorname{Sd} K, w}$를 $w \in V(\operatorname{Sd} K)$에 걸쳐 더한 것이다. 선형사상은 덧셈군의 준동형이므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)과 (T-배)에 의해, 두 합성이 모든 $\sigma \in K$에서 $e_{\operatorname{Sd} K, c(\sigma)}$를 같은 점으로 보내면 두 합성은 같다. 오른쪽 합성은 단체 사상의 실현의 (2)의 (ii)에 의해 이 점을 $\beta_L(e_{\operatorname{Sd} L, c(f(\sigma))}) = b_{L, f(\sigma)}$로 보낸다. 왼쪽 합성은 이 점을 $X_f(b_{K, \sigma})$로 보내고, 단체 사상의 실현의 (2)의 (iii)을 $\sigma$ 위의 상수 $|\sigma|^{-1}$에 쓰면
$$
X_f(b_{K, \sigma}) = \sum_{v \in \sigma} |\sigma|^{-1} e_{L, f(v)}
$$
이다. $f$가 $\sigma$ 위에서 단사이므로 [[image-of-finite-set]]의 2에 의해 $|f(\sigma)| = |\sigma|$이고 $f$는 $\sigma$에서 $f(\sigma)$로의 전단사이다. 아벨군 값의 유한집합 위의 합의 (3)에 의해 오른쪽은 $|f(\sigma)|^{-1} e_{L, w}$를 $w \in f(\sigma)$에 걸쳐 더한 것, 곧 $b_{L, f(\sigma)}$이다.

**(4)의 (iv)의 증명.** $L = \Delta_{\{0, 1\}}$은 $\{0, 1\}$의 공집합이 아닌 모든 부분집합을 단체로 가지므로 $f$는 단체 사상이다. $\beta_K(y) = b_{\{0, 1, 2\}} = (1/3, 1/3, 1/3)$이고, $X_f$는 자리 $0$에 $0$과 $1$의 좌표의 합을, 자리 $1$에 $2$의 좌표를 두므로 $X_f(\beta_K(y)) = (2/3, 1/3)$이다. 한편 $(\operatorname{Sd} f)(21) = c(f(\{0, 1, 2\})) = c(\{0, 1\}) = 5$이므로 $X_{\operatorname{Sd} f}(y) = e_{\operatorname{Sd} L, 5}$이고 $\beta_L$은 이것을 $b_{\{0, 1\}} = (1/2, 1/2)$로 보낸다. $2/3 \ne 1/2$이므로 두 점은 다르다.
:::

## 예시와 반례

:::example[꽉 찬 사면체의 세분]
$V = \{0, 1, 2, 3\}$이면 $\Delta_V$의 단체는 꼭짓점부터 $4$, $6$, $4$, $1$개로 모두 $15$개이므로 $\operatorname{Sd} \Delta_V$의 꼭짓점은 $15$개입니다. $3$-단체는 (2)의 (iii)에 의해 $4! = 24$개입니다. 길이 $2$인 깃발은 원소가 $k$개인 단체마다 그 공집합이 아닌 진부분집합이 $2^k - 2$개이므로 $6 \cdot 2 + 4 \cdot 6 + 1 \cdot 14 = 50$개입니다. 길이 $3$인 깃발은 꼭대기 항이 삼각형이면 삼각형마다 $6$개로 $4 \cdot 6 = 24$개이고, 꼭대기 항이 $V$이면 $V$를 뺀 단체들의 길이 $2$인 깃발마다 하나씩 $12 + 24 = 36$개여서 모두 $60$개입니다. $15 - 50 + 60 - 24 = 1$이고 이것은 $\Delta_V$에서 센 $4 - 6 + 4 - 1 = 1$과 같습니다.
:::

:::example[두 번 세분한 단체의 개수]
(3)의 $K$에서 $\operatorname{Sd} K$는 단체가 $9 + 14 + 6 = 29$개이므로 $\operatorname{Sd}(\operatorname{Sd} K)$의 꼭짓점은 $29$개입니다. 길이 $2$인 깃발은 $1$-단체마다 $2$개, $2$-단체마다 $6$개이므로 $14 \cdot 2 + 6 \cdot 6 = 64$개이고, 길이 $3$인 깃발은 꼭대기가 $2$-단체이므로 $6 \cdot 6 = 36$개입니다. $64$개의 $1$-단체 가운데 단 변 쪽에 있는 것은 네 개입니다.
:::

:::example[꼭짓점을 바꾸는 사상의 세분]
$K = L = \Delta_{\{0, 1\}}$이고 $f(0) = 1$, $f(1) = 0$이면 $f$는 퇴화하지 않으므로 (4)의 (iii)이 성립합니다. $\operatorname{Sd} f$는 $1$과 $4$를 맞바꾸고 $5$를 $5$로 보내며, $X_f$는 $(a, b)$를 $(b, a)$로 보냅니다. 두 사상 모두 변의 가운데 점을 그대로 둡니다.
:::

:::counterexample[퇴화하지만 맞는 사상]
(4)의 (iii)의 조건은 충분하지만 필요하지는 않습니다. $K = \Delta_{\{0, 1\}}$, $L = \{\{0\}\}$이고 $f$가 모든 꼭짓점을 $0$으로 보내면 $f$는 $\{0, 1\}$에서 퇴화하지만, $X_L$이 한 점이므로 $X_f \circ \beta_K$와 $\beta_L \circ X_{\operatorname{Sd} f}$는 같은 상수함수입니다.
:::

## 확인 질문

:::check[다른 점에서의 비교]
(4)의 (iv)의 $f$에서 꼭짓점 $c(\{0, 1\}) = 5$의 점 $y = e_{\operatorname{Sd} K, 5}$에서도 두 점이 다릅니까?

---

같습니다. $\beta_K(y) = b_{\{0, 1\}} = (1/2, 1/2, 0)$이고 $X_f$는 이것을 $(1, 0)$으로 보냅니다. $(\operatorname{Sd} f)(5) = c(f(\{0, 1\})) = c(\{0\}) = 1$이므로 다른 쪽도 $\beta_L(e_{\operatorname{Sd} L, 1}) = b_{\{0\}} = (1, 0)$입니다. $f$는 $\{0, 1\}$에서 퇴화하지만 $f(\{0, 1\})$이 한 점이라 차이가 나지 않습니다.
:::

:::check[단체가 아닌 짝]
$\operatorname{Sd} \Delta_{\{0, 1, 2\}}$의 꼭짓점 $5$와 $17$은 $1$-단체를 이룹니까?

---

아닙니다. $5 = c(\{0, 1\})$, $17 = c(\{0, 2\})$이고 두 변은 포함으로 견줄 수 없으므로 [[barycentric-subdivision|무게중심 세분]]의 (2)의 (i)에 의해 $\{5, 17\}$은 단체가 아닙니다. 두 변의 가운데 점은 작은 삼각형의 변으로 이어지지 않습니다.
:::
