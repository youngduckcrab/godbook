---
title: 거듭한 무게중심 세분
title_en: Iterated Barycentric Subdivision
aliases: [거듭 세분, 반복 세분, N 번 세분, 둘째 무게중심 세분, iterated subdivision, repeated barycentric subdivision, second barycentric subdivision]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체 K 를 N 번 거듭 무게중심 세분한 복합체 Sd^N K 와, 그 실현을 K 의 실현으로 옮기는 위상동형사상 β_K^N 을 정의한다. Sd^N K 의 꼭짓점 w 의 점이 가는 자리 u_N(w) 는 앞 단계의 점들의 무게중심으로 재귀적으로 정해진다. 두 번 나눠 세분해도 같다는 합성 법칙, 부분 복합체와 맞는다는 것, Sd^N K 의 단체마다 K 의 한 단체 안의 볼록 껍질로 간다는 것을 보인다.
requires: [set, subset, power-set, function, function-composition, injective-surjective-bijective, inverse-function, image-and-preimage, adding-or-removing-an-element, number-of-elements-is-unique, mathematical-induction, recursion-theorem, family-of-sets, real-function-space, linear-map, group-homomorphism, sum-over-a-finite-set-in-an-abelian-group, homeomorphism, abstract-simplicial-complex, subcomplex-and-skeleton, geometric-simplex, geometric-realization, code-of-a-finite-set-of-integers, barycentric-subdivision, subdivision-of-subcomplexes, realization-of-barycentric-subdivision, diameter-of-a-geometric-simplex]
sources:
  - ref: mishra-subdivision
    loc: "2절 Subdivision of complex, Theorem 2.3, pp.3–4; 3절 Barycentric subdivision of complex, Definition 3.2 의 끝, p.10; Example 3.3, pp.10–11"
    checked: original
    note: "출처는 Bsd¹(K) := Bsd(K), n ≥ 2 에서 Bsdⁿ(K) := Bsd(Bsdⁿ⁻¹(K)) 로 거듭한 세분을 정의하고 'the nth barycentric subdivisions of K' 라 부른다. 이 항목은 N = 0 에서 Sd⁰ K = K 로도 둔다. 출처의 세분은 원래 복합체와 같은 공간을 나누는 기하적 복합체이고, 이 항목의 Sd^N K 는 정수를 꼭짓점으로 하는 복합체이므로 K 의 실현과 잇는 사상 β_K^N 을 함께 정의한다. Example 3.3 은 삼각형의 한 꼭짓점에 선분을 붙인 복합체를 한 번과 두 번 세분한다. Theorem 2.3 은 세분의 세분이 원래 복합체의 세분이라는 것이다."
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "3절 Review of Subdivision, Example 3.5 뒤의 문단, p.5; 4절 Review of Simplicial Approximation, Example 4.6, p.7"
    checked: original
    note: "출처는 위상동형사상 |X′| ≅ |X| 를 써서 X′ 의 세분을 X 의 세분으로 볼 수 있다고 하고, 무게중심 세분을 거듭하면 'successively finer partitions of the open simplices of |X|' 를 주는 세분들이 나온다고 적는다. (2)의 (i)과 (ii)가 그 위상동형사상들을 합성으로 적은 것이다. Example 4.6 은 삼각형의 둘레 ∂Δ[2] 의 k 번째 무게중심 세분의 꼭짓점이 3(2^k) 개라고 적는다. '변의 거듭한 세분의 꼭짓점과 변의 개수' 의 마지막 문장이 같은 수이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 Topological Invariance 소절, Figure 4.1.7 앞의 문단, Theorem 4.1.21, p.65"
    checked: original
    note: "출처는 첫째 무게중심 세분을 만든 뒤 같은 과정을 한 번 더 한 것을 둘째 무게중심 세분 sd²(K) 라 하고, 이렇게 이어 갈 수 있다고 적는다. 그 뒤 Theorem 4.1.21 에서 sd^N(K) 라는 기호를 쓴다. Figure 4.1.7 은 삼각형의 한 꼭짓점에 변을 단 복합체의 첫째와 둘째 세분을 그린다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체, 꼭짓점 집합 $V(K)$, 복합체의 차원은 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. $n_K$, $e_{K,v}$, $\operatorname{conv}_K \sigma$, 실현 $X_K$, 운반 집합 $\operatorname{car}_K$, 부분 복합체의 실현 $X_K(L)$은 [[geometric-realization|기하적 실현]]의 것이고, 실현에는 그 항목의 위상을 준다. 번호 $c(\sigma)$는 [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]의 것, $\operatorname{Sd} K$는 [[barycentric-subdivision|무게중심 세분]]의 것, $\Delta_\sigma$는 [[subdivision-of-subcomplexes|부분 복합체의 세분과 뿔 조건]]의 것이다. 자리 좌표 $y[v]$, 단체의 무게중심 $b_{K,\sigma}$, 위상동형사상 $\beta_K : X_{\operatorname{Sd} K} \to X_K$는 [[realization-of-barycentric-subdivision|무게중심 세분의 실현]]의 것이고, $\mathbb{R}^n$의 유한집합 $A$의 무게중심 $b_A$는 [[diameter-of-a-geometric-simplex|볼록 껍질의 지름과 무게중심]]의 것이다. $\mathbb{R}^n$의 원소의 합 $\sum$은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고, 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이다. 아래에서 $M$, $N$은 $0$ 이상인 정수이다.

**거듭한 세분.** 단체 복합체 $K$에 대하여
$$
\begin{aligned}
\operatorname{Sd}^0 K &= K, \\
\operatorname{Sd}^{N+1} K &= \operatorname{Sd}(\operatorname{Sd}^N K)
\end{aligned}
$$
로 재귀적으로 정한 단체 복합체 $\operatorname{Sd}^N K$를 $K$의 **$N$번 거듭한 무게중심 세분**(iterated barycentric subdivision), 줄여서 **$N$번 세분**이라 한다.

**꼭짓점의 점이 가는 자리.** $K \ne \emptyset$이라 하자. 함수 $u_N : V(\operatorname{Sd}^N K) \to \mathbb{R}^{n_K}$를 재귀적으로 다음과 같이 정한다. $v \in V(K)$에서
$$
u_0(v) = e_{K,v}
$$
이고, $s \in \operatorname{Sd}^N K$마다 $\operatorname{Sd}^{N+1} K$의 꼭짓점 $c(s)$에서
$$
u_{N+1}(c(s)) = |s|^{-1} \sum_{w \in s} u_N(w)
$$
이다. 어느 복합체에서 보는지 밝힐 때는 $u_{K,N}$으로 쓴다.

**거듭한 세분의 실현.** $K \ne \emptyset$이고 $y \in X_{\operatorname{Sd}^N K}$이면
$$
\beta_K^N(y) = \sum_{w \in V(\operatorname{Sd}^N K)} y[w]\, u_N(w) \in \mathbb{R}^{n_K}
$$
로 둔다. 아래 (2)의 (i)에 의해 이것은 $X_K$의 원소이므로 함수 $\beta_K^N : X_{\operatorname{Sd}^N K} \to X_K$가 정해진다. $K = \emptyset$이면 $\operatorname{Sd}^N \emptyset = \emptyset$이고, $\beta_\emptyset^N$은 빈 함수 $X_\emptyset \to X_\emptyset$이다. 위첨자 $N$은 거듭제곱이 아니라 세분한 횟수이다.

다음이 성립한다. (1)과 (2)에서 $K$는 단체 복합체이고($K = \emptyset$이어도 된다), (3)과 (4)에서 $K$는 공집합이 아닌 단체 복합체이다.

1. (거듭한 세분)
   - (i) $\operatorname{Sd}^1 K = \operatorname{Sd} K$이고 $\operatorname{Sd}^M(\operatorname{Sd}^N K) = \operatorname{Sd}^{M+N} K$이다.
   - (ii) $\operatorname{Sd}^N K = \emptyset$인 것은 정확히 $K = \emptyset$일 때이다. $K \ne \emptyset$이고 $K$의 차원이 $d$이면 $\operatorname{Sd}^N K$의 차원도 $d$이다. 따라서 모든 $s \in \operatorname{Sd}^N K$에서 $|s| \le d + 1$이다. $d = 0$이면 $|V(\operatorname{Sd}^N K)| = |V(K)|$이다.
   - (iii) $L$이 $K$의 부분 복합체이면 $\operatorname{Sd}^N L$은 $\operatorname{Sd}^N K$의 부분 복합체이다.
2. (거듭한 세분의 위상동형)
   - (i) $\beta_K^N$의 값은 $X_K$의 원소이고, $\beta_K^0$은 $X_K$의 항등함수, $\beta_K^1 = \beta_K$이며
     $$
     \beta_K^{N+1} = \beta_K^N \circ \beta_{\operatorname{Sd}^N K}
     $$
     이다.
   - (ii) (합성 법칙) $\beta_K^{M+N} = \beta_K^N \circ \beta_{\operatorname{Sd}^N K}^M$이다.
   - (iii) $\beta_K^N : X_{\operatorname{Sd}^N K} \to X_K$는 위상동형사상이다.
   - (iv) $K \ne \emptyset$이면 $\beta_K^N$의 식을 $y \in \mathbb{R}^{n_{\operatorname{Sd}^N K}}$ 전체에 쓴 함수는 [[linear-map|선형사상]]이고 $\beta_K^N$은 그 제한이다. 모든 $w \in V(\operatorname{Sd}^N K)$에서
     $$
     \begin{aligned}
     u_N(w) &= \beta_K^N(e_{\operatorname{Sd}^N K, w}) \\
     &\in X_K
     \end{aligned}
     $$
     이고, $u_N$은 단사이다.
3. (부분 복합체) $L$이 $K$의 부분 복합체라 하자.
   - (i) $y \in X_{\operatorname{Sd}^N K}$에 대하여 $\beta_K^N(y) \in X_K(L)$인 것은 정확히 $y \in X_{\operatorname{Sd}^N K}(\operatorname{Sd}^N L)$일 때이다. 따라서
     $$
     \begin{aligned}
     &\beta_K^N\bigl(X_{\operatorname{Sd}^N K}(\operatorname{Sd}^N L)\bigr) \\
     &\quad = X_K(L)
     \end{aligned}
     $$
     이다.
   - (ii) $\sigma \in K$이면 $L = \Delta_\sigma$에서 (i)의 오른쪽은 $\operatorname{conv}_K \sigma$이다. 곧 $\operatorname{conv}_K \sigma$는 $s \in \operatorname{Sd}^N \Delta_\sigma$에 대한 $\beta_K^N(\operatorname{conv}_{\operatorname{Sd}^N K} s)$ 전체의 합집합이다.
   - (iii) $\sigma \in K$이고 $s \in \operatorname{Sd}^N \Delta_\sigma$이며 $y \in X_{\operatorname{Sd}^N K}$이고 $\operatorname{car}_{\operatorname{Sd}^N K}(y) \subseteq s$이면 $\beta_K^N(y) \in \operatorname{conv}_K \sigma$이다.
4. (단체의 상과 무게중심) $s \in \operatorname{Sd}^N K$이고 $A = \{u_N(w) : w \in s\}$라 하자.
   - (i) $|A| = |s|$이고 $\beta_K^N(\operatorname{conv}_{\operatorname{Sd}^N K} s) = \operatorname{conv} A$이다.
   - (ii) $s \in \operatorname{Sd}^N \Delta_\sigma$인 $\sigma \in K$가 있고, 그런 $\sigma$에서 $\operatorname{conv} A \subseteq \operatorname{conv}_K \sigma$이다.
   - (iii) $u_{N+1}(c(s)) = \beta_K^N(b_{\operatorname{Sd}^N K, s}) = b_A$이다. 곧 $u_{N+1}(c(s))$는 $\mathbb{R}^{n_K}$의 유한집합 $A$의 무게중심이다. 특히 $N = 0$이면, $\sigma \in K$의 무게중심 $b_{K,\sigma}$는 유한집합 $\{e_{K,v} : v \in \sigma\}$의 무게중심이다.
:::

:::english
Let $M, N \ge 0$ be integers. For a simplicial complex $K$, the *$N$-fold iterated barycentric subdivision* $\operatorname{Sd}^N K$ is defined recursively by $\operatorname{Sd}^0 K = K$ and $\operatorname{Sd}^{N+1} K = \operatorname{Sd}(\operatorname{Sd}^N K)$. For $K \ne \emptyset$, the functions $u_N : V(\operatorname{Sd}^N K) \to \mathbb{R}^{n_K}$ (also written $u_{K,N}$) are defined recursively by $u_0(v) = e_{K,v}$ and $u_{N+1}(c(s)) = |s|^{-1} \sum_{w \in s} u_N(w)$ for $s \in \operatorname{Sd}^N K$, and $\beta_K^N : X_{\operatorname{Sd}^N K} \to X_K$ is given by $\beta_K^N(y) = \sum_{w \in V(\operatorname{Sd}^N K)} y[w]\,u_N(w)$. For $K = \emptyset$ we have $\operatorname{Sd}^N \emptyset = \emptyset$, and $\beta_\emptyset^N$ is the empty function $X_\emptyset \to X_\emptyset$. The superscript $N$ counts subdivisions and is not a power. In (1) and (2) $K$ is any simplicial complex, and in (3) and (4) $K$ is nonempty.

1. (Iterated subdivision) (i) $\operatorname{Sd}^1 K = \operatorname{Sd} K$ and $\operatorname{Sd}^M(\operatorname{Sd}^N K) = \operatorname{Sd}^{M+N} K$. (ii) $\operatorname{Sd}^N K = \emptyset$ if and only if $K = \emptyset$. If $K \ne \emptyset$ has dimension $d$, then so does $\operatorname{Sd}^N K$; hence $|s| \le d + 1$ for all $s \in \operatorname{Sd}^N K$. If $d = 0$, then $|V(\operatorname{Sd}^N K)| = |V(K)|$. (iii) If $L$ is a subcomplex of $K$, then $\operatorname{Sd}^N L$ is a subcomplex of $\operatorname{Sd}^N K$.
2. (The iterated homeomorphism) (i) $\beta_K^N$ takes values in $X_K$, $\beta_K^0$ is the identity of $X_K$, $\beta_K^1 = \beta_K$, and $\beta_K^{N+1} = \beta_K^N \circ \beta_{\operatorname{Sd}^N K}$. (ii) (Composition law) $\beta_K^{M+N} = \beta_K^N \circ \beta_{\operatorname{Sd}^N K}^M$. (iii) $\beta_K^N$ is a homeomorphism. (iv) If $K \ne \emptyset$, the formula for $\beta_K^N$, used for all $y \in \mathbb{R}^{n_{\operatorname{Sd}^N K}}$, defines a linear map whose restriction is $\beta_K^N$. For all $w \in V(\operatorname{Sd}^N K)$ we have $u_N(w) = \beta_K^N(e_{\operatorname{Sd}^N K, w}) \in X_K$, and $u_N$ is injective.
3. (Subcomplexes) Let $L$ be a subcomplex of $K$. (i) For $y \in X_{\operatorname{Sd}^N K}$ we have $\beta_K^N(y) \in X_K(L)$ if and only if $y \in X_{\operatorname{Sd}^N K}(\operatorname{Sd}^N L)$. Hence $\beta_K^N(X_{\operatorname{Sd}^N K}(\operatorname{Sd}^N L)) = X_K(L)$. (ii) If $\sigma \in K$, then for $L = \Delta_\sigma$ the right-hand side is $\operatorname{conv}_K \sigma$; that is, $\operatorname{conv}_K \sigma$ is the union of the sets $\beta_K^N(\operatorname{conv}_{\operatorname{Sd}^N K} s)$ with $s \in \operatorname{Sd}^N \Delta_\sigma$. (iii) If $\sigma \in K$, $s \in \operatorname{Sd}^N \Delta_\sigma$, $y \in X_{\operatorname{Sd}^N K}$ and $\operatorname{car}_{\operatorname{Sd}^N K}(y) \subseteq s$, then $\beta_K^N(y) \in \operatorname{conv}_K \sigma$.
4. (Images of simplices and barycenters) Let $s \in \operatorname{Sd}^N K$ and $A = \{u_N(w) : w \in s\}$. (i) $|A| = |s|$ and $\beta_K^N(\operatorname{conv}_{\operatorname{Sd}^N K} s) = \operatorname{conv} A$. (ii) There is $\sigma \in K$ with $s \in \operatorname{Sd}^N \Delta_\sigma$, and $\operatorname{conv} A \subseteq \operatorname{conv}_K \sigma$ for every such $\sigma$. (iii) $u_{N+1}(c(s)) = \beta_K^N(b_{\operatorname{Sd}^N K, s}) = b_A$; that is, $u_{N+1}(c(s))$ is the barycenter of the finite set $A \subseteq \mathbb{R}^{n_K}$. In particular, for $N = 0$, the barycenter $b_{K,\sigma}$ of $\sigma \in K$ is the barycenter of the finite set $\{e_{K,v} : v \in \sigma\}$.
:::

## 직관

무게중심 세분은 삼각형 하나를 여섯 조각으로 자릅니다. 그 조각 하나하나를 다시 같은 방법으로 자르고, 또 자르는 것이 거듭한 세분입니다. 다만 이 사이트의 복합체는 정수를 꼭짓점으로 하는 조합적인 대상이라서, 세분하면 꼭짓점의 이름이 새 번호로 바뀌고 실현이 놓이는 공간도 바뀔 수 있습니다. 그래서 $\operatorname{Sd}^N K$의 실현을 $X_K$와 같은 집합으로 볼 수는 없습니다.

$\beta_K^N$은 그 실현을 원래의 $X_K$ 위에 겹쳐 놓는 사상입니다. 꼭짓점 $w$가 $X_K$의 어디에 놓이는지를 적은 것이 $u_N(w)$이고, 나머지 점은 꼭짓점의 점들을 같은 비율로 섞은 자리로 갑니다. $u_{N+1}$의 식은 "새 꼭짓점은 앞 단계 조각의 꼭짓점들의 평균에 놓인다"는 말입니다.

(2)의 합성 법칙은 다섯 번 세분하는 일을 세 번과 두 번으로 나누어 보아도 된다는 뜻입니다. $K$ 대신 $\operatorname{Sd}^N K$를 출발점으로 삼아 $M$번 더 세분한 뒤 두 사상을 이으면 됩니다. (3)은 $K$의 단체 $\sigma$를 아무리 잘라도 $\sigma$에서 나온 조각은 $\sigma$ 안에 남고, 그 조각들이 $\sigma$를 빈틈없이 덮는다는 뜻입니다.

## 증명

:::idea
(2)의 재귀식 하나가 중심이다. $\beta_K^N$의 식을 공간 전체로 넓힌 선형사상은 $\operatorname{Sd}^N K$의 단체 $s$의 무게중심을 $u_{N+1}(c(s))$로 보낸다. $u_{N+1}$을 그렇게 정했기 때문이다. 이로써 $\beta_K^{N+1} = \beta_K^N \circ \beta_{\operatorname{Sd}^N K}$가 나오고, 나머지는 $\beta_K$ 하나에 대해 알려진 사실을 귀납으로 잇는 것이다.
:::

:::hint
$\beta_K^N$의 식으로 정한 선형사상에 $\beta_{\operatorname{Sd}^N K}(y) = \sum_{s} y[c(s)]\, b_{\operatorname{Sd}^N K, s}$를 넣어 보십시오.
:::

:::proof
"세분 (1)"처럼 쓴 것은 [[barycentric-subdivision|무게중심 세분]]의 번호, "부분 세분 (1)"처럼 쓴 것은 [[subdivision-of-subcomplexes|부분 복합체의 세분과 뿔 조건]]의 번호, "실현 (1)"처럼 쓴 것은 [[geometric-realization|기하적 실현]]의 번호, "세분의 실현 (1)"처럼 쓴 것은 [[realization-of-barycentric-subdivision|무게중심 세분의 실현]]의 번호, "군의 합 (1)"처럼 쓴 것은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 번호이다. 귀납은 모두 $0$에서 시작하는 [[mathematical-induction|수학적 귀납법]]이다.

**정의가 뜻을 갖는다는 것.** 단체 복합체는 모두 $\mathscr{P}(\mathscr{P}(\mathbb{Z}))$의 원소이므로 단체 복합체 전체는 집합이다. 이것을 $\mathcal{C}$라 하자. 세분 (1)에 의해 $J \in \mathcal{C}$이면 $\operatorname{Sd} J \in \mathcal{C}$이므로, [[recursion-theorem|재귀 정리]]를 $\mathcal{C}$와 $K \in \mathcal{C}$, $g(n, J) = \operatorname{Sd} J$에 써서 얻은 함수 $x : \mathbb{N} \to \mathcal{C}$로 $\operatorname{Sd}^N K = x(N + 1)$이라 하면 된다.

$K \ne \emptyset$이라 하고 $\mathcal{G}$를 $\mathbb{Z}$에서 $\mathbb{R}^{n_K}$로의 함수 전체의 집합이라 하자. $J \in \mathcal{C}$이고 $f \in \mathcal{G}$이면, 세분 (1)에 의해 $V(\operatorname{Sd} J)$의 원소는 $s \in J$ 하나로만 $c(s)$로 쓰이므로, $c(s)$에서의 값이 $|s|^{-1} \sum_{w \in s} f(w)$이고 $V(\operatorname{Sd} J)$에 들지 않는 정수에서의 값이 영벡터인 함수 $q(J, f) \in \mathcal{G}$가 재귀 정리의 (1)에 의해 정해진다. 재귀 정리의 (2)를 $\mathcal{C}$와 $\mathcal{G}$, 두 식 $\operatorname{Sd} J$와 $q(J, f)$, 첫 값 $K$와 "$v \in V(K)$에서 $e_{K,v}$, 다른 정수에서 영벡터"인 함수에 쓰면 함수 한 쌍이 나온다. 첫째 함수는 앞의 $x$와 같은 재귀식을 만족하므로 $x$이다. 둘째 함수의 $N + 1$에서의 값을 $V(\operatorname{Sd}^N K)$로 제한한 것이 $u_N$이다.

**(1)의 증명.** (i) $\operatorname{Sd}^1 K = \operatorname{Sd}(\operatorname{Sd}^0 K) = \operatorname{Sd} K$이다. 둘째 식은 $M$에 대한 귀납으로 보인다. $M = 0$이면 두 쪽이 모두 $\operatorname{Sd}^N K$이다. $M$에서 성립하면 $\operatorname{Sd}^{M+1}(\operatorname{Sd}^N K) = \operatorname{Sd}(\operatorname{Sd}^M(\operatorname{Sd}^N K)) = \operatorname{Sd}(\operatorname{Sd}^{M+N} K) = \operatorname{Sd}^{(M+1)+N} K$이다.

(ii) 첫 문장과 둘째 문장은 세분 (4)를 $\operatorname{Sd}^N K$에 쓰는 귀납이다. $s \in \operatorname{Sd}^N K$이면 [[abstract-simplicial-complex|단체 복합체]]의 차원의 정의에 의해 $|s| \le d + 1$이다. $d = 0$이면 $\operatorname{Sd}^N K$의 모든 단체는 원소를 하나만 가지므로 세분 (5)에 의해 $V(\operatorname{Sd}^N K)$에서 $V(\operatorname{Sd}^{N+1} K)$로의 전단사가 있고, 귀납으로 $|V(\operatorname{Sd}^N K)| = |V(K)|$이다.

(iii) $N = 0$이면 가정이다. $\operatorname{Sd}^N L$이 $\operatorname{Sd}^N K$의 부분 복합체이면 부분 세분 (1)에 의해 $\operatorname{Sd}^{N+1} L = \operatorname{Sd}(\operatorname{Sd}^N L)$은 $\operatorname{Sd}(\operatorname{Sd}^N K) = \operatorname{Sd}^{N+1} K$의 부분 복합체이다.

**선형사상 $T_N$.** $K \ne \emptyset$이라 하고 $J = \operatorname{Sd}^N K$로 줄여 쓴다. (1)의 (ii)에 의해 $J \ne \emptyset$이다. $y \in \mathbb{R}^{n_J}$에 대하여
$$
T_N(y) = \sum_{w \in V(J)} y[w]\, u_N(w)
$$
로 두자. $y, y' \in \mathbb{R}^{n_J}$이면 $(y + y')[w] = y[w] + y'[w]$이므로([[real-function-space|실숫값 함수의 공간과 ℝⁿ]]) 군의 합 (4)의 (i)에 의해 $T_N(y + y') = T_N(y) + T_N(y')$이다. 실수 $\alpha$에 대하여 $(\alpha y)[w] = \alpha\, y[w]$이고 $\alpha$를 곱하는 함수는 덧셈군 $\mathbb{R}^{n_K}$의 [[group-homomorphism|군 준동형]]이므로 군의 합 (5)의 (i)에 의해 $T_N(\alpha y) = \alpha T_N(y)$이다. 따라서 $T_N : \mathbb{R}^{n_J} \to \mathbb{R}^{n_K}$는 선형사상이고, $\beta_K^N$은 $T_N$을 $X_J$로 제한한 것이다. $w, w' \in V(J)$이면 $e_{J,w}[w']$은 $w' = w$일 때 $1$이고 아니면 $0$이므로 군의 합 (4)의 (iv)에 의해
$$
T_N(e_{J,w}) = u_N(w) \qquad \text{(가)}
$$
이다. $s \in J$이면 $b_{J,s} = |s|^{-1} \sum_{w \in s} e_{J,w}$이고, $T_N$은 덧셈군의 준동형이므로 군의 합 (5)의 (i)과 (가), $u_{N+1}$의 정의에 의해
$$
\begin{aligned}
T_N(b_{J,s}) &= |s|^{-1} \sum_{w \in s} u_N(w) \\
&= u_{N+1}(c(s))
\end{aligned}
\qquad \text{(나)}
$$
이다.

**(2)의 (i)의 증명.** $K = \emptyset$이면 모든 함수가 빈 함수 $X_\emptyset \to X_\emptyset$이므로 (i)이 성립한다. $K \ne \emptyset$이라 하자. $x \in X_K$이면 실현 (2)의 (ii)에 의해 $x \in \operatorname{conv}_K \operatorname{car}_K(x)$이고, 실현 (1)의 (iii)에 의해 $x = \sum_{v \in \operatorname{car}_K(x)} x[v]\, e_{K,v}$이다. $v \in V(K) - \operatorname{car}_K(x)$이면 $x[v] = 0$이므로 군의 합 (7)의 (iii)에 의해 이 합은 $\sum_{v \in V(K)} x[v]\, e_{K,v} = \beta_K^0(x)$이다. 곧 $\beta_K^0$은 $X_K$의 항등함수이다.

$\beta_K^N$의 값이 $X_K$의 원소라 하고 $J = \operatorname{Sd}^N K$라 하자. $y \in X_{\operatorname{Sd} J}$이면 $\beta_J(y) = \sum_{s \in J} y[c(s)]\, b_{J,s} \in X_J$이다. $T_N$이 선형사상이므로 군의 합 (5)의 (i)과 (나)에 의해
$$
\begin{aligned}
&\beta_K^N(\beta_J(y)) = \sum_{s \in J} y[c(s)]\, T_N(b_{J,s}) \\
&\quad = \sum_{s \in J} y[c(s)]\, u_{N+1}(c(s))
\end{aligned}
$$
이다. $s$에 $c(s)$를 대응시키는 함수는 $J$에서 $V(\operatorname{Sd} J)$로의 전단사이므로(세분 (1)) 군의 합 (3)에 의해 이 값은 $\sum_{w \in V(\operatorname{Sd} J)} y[w]\, u_{N+1}(w) = \beta_K^{N+1}(y)$이다. 따라서 $\beta_K^{N+1}$의 값은 $X_K$의 원소이고 $\beta_K^{N+1} = \beta_K^N \circ \beta_J$이다. 귀납으로 모든 $N$에서 성립한다. $N = 0$에 쓰면 $\beta_K^1 = \beta_K^0 \circ \beta_K = \beta_K$이다.

**(2)의 (ii)의 증명.** $M$에 대한 귀납이다. $J = \operatorname{Sd}^N K$라 하자. $M = 0$이면 (i)에 의해 $\beta_J^0$은 $X_J$의 항등함수이므로 두 쪽이 모두 $\beta_K^N$이다. $M$에서 성립한다고 하자. (1)의 (i)에 의해 $\operatorname{Sd}^{M+N} K = \operatorname{Sd}^M J$이므로, (i)을 $K$와 $J$에 쓰면
$$
\begin{aligned}
&\beta_K^{(M+1)+N} = \beta_K^{M+N} \circ \beta_{\operatorname{Sd}^M J} \\
&\quad = \beta_K^N \circ \beta_J^M \circ \beta_{\operatorname{Sd}^M J} \\
&\quad = \beta_K^N \circ \beta_J^{M+1}
\end{aligned}
$$
이다.

**(2)의 (iii)과 (iv)의 증명.** (iii) $\beta_K^0$은 항등함수이므로 위상동형사상이다. $\beta_K^N$이 위상동형사상이면, 세분의 실현 (3)에 의해 $\beta_{\operatorname{Sd}^N K}$도 위상동형사상이고 (i)과 [[homeomorphism|위상동형사상]]의 (3)의 (iii)에 의해 $\beta_K^{N+1}$은 위상동형사상이다. 이 논법은 $K = \emptyset$에서도 그대로이다. (iv) 첫 문장은 위에서 보았다. $w \in V(J)$이면 실현 (2)의 (iv)에 의해 $e_{J,w} \in X_J$이므로 (가)에서 $u_N(w) = \beta_K^N(e_{J,w}) \in X_K$이다. $u_N(w) = u_N(w')$이면 $\beta_K^N$이 단사이므로 $e_{J,w} = e_{J,w'}$이고 실현 (1)의 (i)에 의해 $w = w'$이다.

**(3)의 증명.** (i) $N = 0$이면 $\beta_K^0$이 항등함수이므로 분명하다. $N$에서 성립한다고 하고 $J = \operatorname{Sd}^N K$, $y \in X_{\operatorname{Sd} J}$라 하자. (2)의 (i)에 의해 $\beta_K^{N+1}(y) \in X_K(L)$인 것은 정확히 $\beta_K^N(\beta_J(y)) \in X_K(L)$일 때이고, 가정에 의해 이것은 정확히 $\beta_J(y) \in X_J(\operatorname{Sd}^N L)$일 때이다. (1)의 (iii)에 의해 $\operatorname{Sd}^N L$은 $J$의 부분 복합체이므로 세분의 실현 (4)에 의해 이것은 정확히 $y \in X_{\operatorname{Sd} J}(\operatorname{Sd}(\operatorname{Sd}^N L)) = X_{\operatorname{Sd}^{N+1} K}(\operatorname{Sd}^{N+1} L)$일 때이다. 집합의 등식은 $\beta_K^N$이 $X_K$ 위로의 전사라는 것과 합하면 나온다.

(ii) $\Delta_\sigma$는 $\{\sigma\}$가 생성하는 부분 복합체이므로 실현 (4)의 (iii)에 의해 $X_K(\Delta_\sigma) = \operatorname{conv}_K \sigma$이다. $X_{\operatorname{Sd}^N K}(\operatorname{Sd}^N \Delta_\sigma)$는 정의에 의해 $s \in \operatorname{Sd}^N \Delta_\sigma$에 대한 $\operatorname{conv}_{\operatorname{Sd}^N K} s$ 전체의 [[family-of-sets|합집합]]이다. 합집합의 점은 그 가운데 한 집합의 점이므로, $\beta_K^N$에 의한 상은 $\beta_K^N(\operatorname{conv}_{\operatorname{Sd}^N K} s)$ 전체의 합집합이다. 이제 (i)을 $L = \Delta_\sigma$에 쓴다.

(iii) $\operatorname{car}_{\operatorname{Sd}^N K}(y)$는 실현 (2)의 (i)에 의해 단체이므로 공집합이 아니고, 단체 복합체 $\operatorname{Sd}^N \Delta_\sigma$의 단체 $s$의 부분집합이므로 $\operatorname{Sd}^N \Delta_\sigma$의 원소이다. 실현 (4)의 (i)에 의해 $y \in X_{\operatorname{Sd}^N K}(\operatorname{Sd}^N \Delta_\sigma)$이고, (i)과 (ii)에 의해 $\beta_K^N(y) \in \operatorname{conv}_K \sigma$이다.

**(4)의 증명.** $J = \operatorname{Sd}^N K$라 하자. (i) $u_N$은 단사이므로 $|A| = |s|$이다. $\operatorname{conv}_J s = \operatorname{conv}\{e_{J,w} : w \in s\}$이고, (가)와 $u_N$의 단사에 의해 $T_N$은 $\{e_{J,w} : w \in s\}$ 위에서 단사이며 그 상은 $A$이다. [[geometric-simplex|기하적 단체]]의 (1)의 (iv)에 의해 $T_N(\operatorname{conv}_J s) = \operatorname{conv} A$이다. $\operatorname{conv}_J s \subseteq X_J$이므로 왼쪽은 $\beta_K^N(\operatorname{conv}_J s)$이다.

(ii) 있다는 것은 $N$에 대한 귀납이다. $N = 0$이면 $\sigma = s$로 둔다. $N$에서 성립한다고 하고 $t \in \operatorname{Sd}^{N+1} K = \operatorname{Sd} J$라 하자. $\operatorname{top}(t) \in J$이므로 $\operatorname{top}(t) \in \operatorname{Sd}^N \Delta_\sigma$인 $\sigma \in K$가 있고, 부분 세분 (1)을 $J$의 부분 복합체 $\operatorname{Sd}^N \Delta_\sigma$에 쓰면 $t \in \operatorname{Sd}(\operatorname{Sd}^N \Delta_\sigma) = \operatorname{Sd}^{N+1} \Delta_\sigma$이다. 포함은 (i)과 (3)의 (ii)에서 나온다.

(iii) 첫 등식은 (나)이다. 실제로 세분의 실현 (1)의 (i)에 의해 $b_{J,s} \in \operatorname{conv}_J s \subseteq X_J$이므로 $T_N(b_{J,s}) = \beta_K^N(b_{J,s})$이다. $w$에 $u_N(w)$를 대응시키는 함수는 $s$에서 $A$로의 전단사이므로 군의 합 (3)에 의해
$$
\begin{aligned}
b_A &= |A|^{-1} \sum_{a \in A} a \\
&= |s|^{-1} \sum_{w \in s} u_N(w) \\
&= u_{N+1}(c(s))
\end{aligned}
$$
이다. $N = 0$이고 $s = \sigma$이면 $A = \{e_{K,v} : v \in \sigma\}$이고 $\beta_K^0$은 항등함수이므로 마지막 문장이 나온다.

$T_N$, $\mathcal{C}$, $\mathcal{G}$, $q$는 이 증명 안에서만 쓰는 이름이다.
:::

## 예시와 반례

:::example[변 하나를 두 번 세분하기]
$K = \{\{0\}, \{1\}, \{0, 1\}\}$이면 $n_K = 2$이고 $e_{K,0} = (1, 0)$, $e_{K,1} = (0, 1)$입니다. $\operatorname{Sd} K$의 꼭짓점은 $c(\{0\}) = 1$, $c(\{1\}) = 4$, $c(\{0, 1\}) = 5$이고 변은 $\{1, 5\}$, $\{4, 5\}$입니다. 이 다섯 단체의 번호를 다시 매기면 $\operatorname{Sd}^2 K$의 꼭짓점이 나옵니다. $u_1$과 $u_2$의 값은 다음과 같습니다.
$$
\begin{aligned}
u_1(1) &= (1, 0), \\
u_1(5) &= (\tfrac12, \tfrac12), \\
u_1(4) &= (0, 1)
\end{aligned}
$$
$$
\begin{aligned}
u_2(c(\{1\})) &= u_2(4) = (1, 0), \\
u_2(c(\{1, 5\})) &= u_2(1028) = (\tfrac34, \tfrac14), \\
u_2(c(\{5\})) &= u_2(1024) = (\tfrac12, \tfrac12), \\
u_2(c(\{4, 5\})) &= u_2(1280) = (\tfrac14, \tfrac34), \\
u_2(c(\{4\})) &= u_2(256) = (0, 1)
\end{aligned}
$$
선분이 네 토막으로 고르게 나뉩니다. 정수 $4$는 $\operatorname{Sd} K$에서도 $\operatorname{Sd}^2 K$에서도 꼭짓점이지만 $u_1(4) = (0, 1)$이고 $u_2(4) = (1, 0)$입니다. 꼭짓점의 이름은 단계마다 새로 붙습니다.
:::

:::example[변의 거듭한 세분의 꼭짓점과 변의 개수]
$K$의 차원이 $1$이라 하고 꼭짓점이 $a$개, 변($1$-단체)이 $b$개라 합시다. 세분의 꼭짓점은 단체마다 하나이므로 $a + b$개이고, 변 하나는 세분의 변 두 개로 나뉩니다. 그래서 귀납으로 $\operatorname{Sd}^N K$의 변은 $2^N b$개, 꼭짓점은 $a + (2^N - 1)b$개입니다. 변 하나로 된 복합체($a = 2$, $b = 1$)에서는 꼭짓점이 $2^N + 1$개이고, 삼각형의 둘레($a = b = 3$)에서는 꼭짓점과 변이 모두 $3 \cdot 2^N$개입니다.
:::

:::example[꼭짓점 하나인 복합체]
$K = \{\{-2\}\}$이면 $n_K = 1$이고 $X_K$는 점 $e_1 \in \mathbb{R}^1$ 하나입니다. 모든 $N$에서 $\operatorname{Sd}^N K$는 꼭짓점 하나로 된 복합체이고, $u_N$은 그 꼭짓점을 $e_1$로 보냅니다. 꼭짓점의 이름은 $-2$에서 $c(\{-2\}) = 2^3 = 8$로, 다시 $c(\{8\}) = 2^{16} = 65536$으로 바뀝니다. 세분은 여기서 아무것도 자르지 않고 이름만 바꿉니다.
:::

:::counterexample[거듭한 세분의 실현을 원래 실현과 같은 집합으로 보기]
변 하나로 된 위의 $K$에서 $X_K$는 $\mathbb{R}^2$의 선분입니다. $\operatorname{Sd} K$의 꼭짓점은 $1$, $4$, $5$이므로 $X_{\operatorname{Sd} K}$는 $\mathbb{R}^5$ 안에서 $e_5$를 거쳐 꺾인 두 선분의 합집합이고, $\operatorname{Sd}^2 K$의 꼭짓점은 $4$에서 $1280$까지 걸쳐 있으므로 $X_{\operatorname{Sd}^2 K}$는 $\mathbb{R}^{1277}$의 부분집합입니다. 세 집합은 서로 다른 공간에 놓여 있습니다. $X_K$의 점과 견주려면 $\beta_K^1$이나 $\beta_K^2$로 옮겨야 합니다.
:::

## 확인 질문

:::check[삼각형을 두 번 세분하면 삼각형은 몇 개인가?]
$K$가 꽉 찬 삼각형 $\Delta_{\{0, 1, 2\}}$일 때 $\operatorname{Sd}^2 K$의 $2$-단체와 꼭짓점은 각각 몇 개입니까?

---

[[barycentric-subdivision|무게중심 세분]]의 (3)의 (v)에 의해 $2$-단체 하나를 꼭대기로 하는 세분의 $2$-단체는 $3! = 6$개이고, 차원이 $2$인 복합체의 세분에서 $2$-단체의 꼭대기는 $2$-단체입니다. 그래서 $\operatorname{Sd} K$의 $2$-단체는 $6$개, $\operatorname{Sd}^2 K$의 $2$-단체는 $36$개입니다. $\operatorname{Sd}^2 K$의 꼭짓점의 수는 $\operatorname{Sd} K$의 단체의 수입니다. $\operatorname{Sd} K$의 꼭짓점은 $7$개, 변은 $12$개, $2$-단체는 $6$개이므로 $25$개입니다. 변 $12$개는 길이 $2$인 깃발의 수입니다. 꼭짓점과 변의 짝이 $3 \cdot 2 = 6$개, 꼭짓점과 삼각형의 짝이 $3$개, 변과 삼각형의 짝이 $3$개입니다.
:::

:::check[합성의 차례]
$\beta_K^{M+N} = \beta_K^N \circ \beta_{\operatorname{Sd}^N K}^M$의 오른쪽에서 두 사상의 아래첨자는 왜 다릅니까? $M = 2$, $N = 1$에서 정의역과 공역을 적어 보십시오.

---

$\beta_{\operatorname{Sd} K}^2$는 $\operatorname{Sd} K$를 두 번 세분한 $\operatorname{Sd}^3 K$의 실현에서 $X_{\operatorname{Sd} K}$로 가고, $\beta_K^1$은 $X_{\operatorname{Sd} K}$에서 $X_K$로 갑니다. 먼저 하는 사상은 잘게 나눈 쪽에서 출발하므로 그 바탕 복합체는 $K$가 아니라 $\operatorname{Sd}^N K$입니다. $\beta_K^M$의 상은 $X_K$이므로 그 뒤에 $\beta_K^N$을 이을 수 있는 것은 $X_K \subseteq X_{\operatorname{Sd}^N K}$일 때뿐입니다. 예를 들어 변 하나로 된 복합체에서 $N = 1$이면 이을 수 없습니다.
:::

:::check[부분 복합체를 세분한 것인지 알아보기]
$K$가 꽉 찬 삼각형 $\Delta_{\{0, 1, 2\}}$이고 $L$이 그 둘레이며 $y \in X_{\operatorname{Sd}^N K}$라 합시다. $y$가 $\operatorname{Sd}^N L$의 어떤 단체의 기하적 단체 안에 있는지를 $X_K$에서 어떻게 알아봅니까?

---

(3)의 (i)에 의해 $\beta_K^N(y)$가 $X_K(L)$의 점인지를 보면 됩니다. $L$의 단체는 $\{0, 1, 2\}$가 아닌 단체 전체이므로, 이것은 $\beta_K^N(y)$의 세 무게중심 좌표 가운데 $0$인 것이 있다는 말과 같습니다.
:::
