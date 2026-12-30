---
title: 유클리드 퀴버의 직기약 표현은 끝없이 많다
title_en: Euclidean Quivers Have Infinitely Many Indecomposable Representations
aliases: [유클리드 퀴버의 직기약 표현, 콕세터 함자로 만드는 끝없는 열, 확대 딘킨 퀴버의 표현, tame hereditary quivers, preprojective representations of Euclidean quivers, extended Dynkin quivers]
kind: theorem
field: ring-theory
msc: ["16G20", "16G60"]
level: undergrad
summary: 티츠 형식에서 모든 꼭짓점과 직교하는 양의 벡터가 있는 비순환 퀴버에서는, 단순표현에 콕세터 함자를 되풀이한 표현들이 사라지지 않고 모두 다른 직기약 표현이 된다. 따라서 유클리드 그래프를 품는 퀴버에는 화살표의 방향과 체에 상관없이 직기약 표현이 끝없이 많다.
requires:
  - field
  - representation-of-a-quiver
  - tits-form-of-a-quiver
  - first-extension-space-of-representations
  - indecomposable-module
  - quiver
  - sinks-sources-and-admissible-orderings
  - coxeter-functors
  - coxeter-transformation-of-a-dynkin-quiver
  - euclidean-graphs
  - reflections-on-dimension-vectors
  - euler-form-as-hom-minus-ext
  - quivers-containing-a-cycle-have-infinitely-many-indecomposables
  - path-in-a-quiver
  - extension-by-zero-from-a-subquiver
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "5.3절, Theorem 5.3.1, p.18–19; Proposition 5.3.2 와 Corollary 5.3.3 의 증명, p.19; 5.2절, p.18; 7.3절, Proposition 7.3.3, p.24; 4.3절, Proposition 4.3.1, p.15; 9.3절, p.31"
    checked: original
    note: "Theorem 5.3.1 은 비순환 유클리드 퀴버의 preprojective 와 preinjective 인 직기약 표현이 꼭짓점마다 가산 개씩의 열을 이룬다는 것까지 진술한다. 이 항목은 싱크 하나에서 시작하는 열 하나만 만든다. 사라지지 않는다는 것을 재는 값은 출처 5.2절의 결함(defect)과 부호까지 견주면 같은 것이고, 출처의 결함은 이 항목의 값에 음의 부호를 붙인 것이다. Proposition 5.3.2 는 Ã_n 의 경우, Corollary 5.3.3 은 부분 퀴버의 표현을 영으로 늘리는 방법이다. M_k 의 자기준동형이 상수배뿐이라는 것은 Proposition 7.3.3 에 있다. 예시 '단순 퀴버가 아닌 크로네커 퀴버에 (1)을 쓰기'의 표현은 9.3절의 P_{2k} 이다. 확인 질문 '$M_k$ 의 차원벡터는 모두 티츠 형식의 값이 1 인데, 유클리드 퀴버에는 그런 양의 벡터가 유한 개가 아니라는 뜻일까요?'에서 δ 를 더해도 값이 그대로인 것은 Proposition 4.3.1 의 (2)이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체에서의 전수 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이다. 표현, 차원벡터, $\mathsf{S}_i$, $\mathbb{Z}^{Q_0}$, $e_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, $\langle \cdot, \cdot \rangle_Q$, $(\cdot, \cdot)_Q$, $q_Q$는 [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 것, $\operatorname{Ext}^1_Q$는 [[first-extension-space-of-representations|퀴버의 표현의 확대와 Ext¹]]의 것, 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것이다. 표현은 모두 $F$ 위의 유한차원 표현이다. $Q$의 직기약 표현의 **끝없는 비동형 열**이란, 직기약 표현의 열 $Y(1), Y(2), Y(3), \dots$로서 $m \ne m'$이면 $Y(m) \not\cong Y(m')$인 것을 말한다.

1. (콕세터 함자가 주는 열) $Q$가 비순환 [[quiver|퀴버]]이고, $\delta \in \mathbb{Z}^{Q_0}$이 모든 $i \in Q_0$에서 $\delta_i \ge 1$이고 $(\delta, e_i)_Q = 0$이라 하자. $Q$의 [[sinks-sources-and-admissible-orderings|허용 순서]] $i_1, \dots, i_n$을 하나 정하고, $\mathcal{C}^+$, $\mathcal{C}^-$는 이 순서가 정하는 [[coxeter-functors|콕세터 함자]], $c$는 이 순서가 정하는 [[coxeter-transformation-of-a-dynkin-quiver|콕세터 변환]]이라 하자. $M_0 = \mathsf{S}_{i_1}$, $M_{k+1} = \mathcal{C}^-M_k$($k \ge 0$)로 두면 다음이 성립한다.
   - (i) 모든 $M_k$는 $Q$의 직기약 표현이고 $\underline{\dim}\,M_k = c^{-k}(e_{i_1})$이다. 여기서 $c^{-k}$는 $c^{-1}$을 $k$번 합성한 것이다.
   - (ii) $\langle \underline{\dim}\,M_k, \delta \rangle_Q = \delta_{i_1}$이다.
   - (iii) $k \ne l$이면 $\underline{\dim}\,M_k \ne \underline{\dim}\,M_l$이다. 따라서 $M_0, M_1, M_2, \dots$는 끝없는 비동형 열이다.
   - (iv) $\operatorname{End}_Q(M_k)$의 원소는 상수배 $a\,1_{M_k}$($a \in F$)뿐이고, $q_Q(\underline{\dim}\,M_k) = 1$이며, $\operatorname{Ext}^1_Q(M_k, M_k) = \{0\}$이다.
2. (유클리드 그래프) $Q$가 단순 퀴버이고 $G_Q$가 [[euclidean-graphs|유클리드 그래프]]이면, 화살표의 방향과 $F$가 무엇이든 $Q$의 직기약 표현의 끝없는 비동형 열이 있다.
3. (품고 있을 때) $Q$가 단순 퀴버가 아니거나, $G_Q$가 유클리드 그래프를 부분그래프로 가지면, 화살표의 방향과 $F$가 무엇이든 $Q$의 직기약 표현의 끝없는 비동형 열이 있다.
:::

:::english
Let $F$ be a field. All representations are finite-dimensional representations over $F$. An **endless non-isomorphic sequence** of indecomposable representations of $Q$ means a sequence $Y(1), Y(2), Y(3), \dots$ of indecomposable representations with $Y(m) \not\cong Y(m')$ whenever $m \ne m'$.

1. (The sequence given by the Coxeter functor) Let $Q$ be an acyclic quiver and let $\delta \in \mathbb{Z}^{Q_0}$ satisfy $\delta_i \ge 1$ and $(\delta, e_i)_Q = 0$ for all $i \in Q_0$. Fix an admissible ordering $i_1, \dots, i_n$ of $Q$, let $\mathcal{C}^+$ and $\mathcal{C}^-$ be the Coxeter functors given by this ordering, and let $c$ be the Coxeter transformation given by it. Put $M_0 = \mathsf{S}_{i_1}$ and $M_{k+1} = \mathcal{C}^-M_k$ for $k \ge 0$. Then the following hold.
   - (i) Every $M_k$ is an indecomposable representation of $Q$ and $\underline{\dim}\,M_k = c^{-k}(e_{i_1})$. Here $c^{-k}$ is the composite of $k$ copies of $c^{-1}$.
   - (ii) $\langle \underline{\dim}\,M_k, \delta \rangle_Q = \delta_{i_1}$.
   - (iii) If $k \ne l$, then $\underline{\dim}\,M_k \ne \underline{\dim}\,M_l$. Hence $M_0, M_1, M_2, \dots$ is an endless non-isomorphic sequence.
   - (iv) The elements of $\operatorname{End}_Q(M_k)$ are the scalar multiples $a\,1_{M_k}$ ($a \in F$), $q_Q(\underline{\dim}\,M_k) = 1$, and $\operatorname{Ext}^1_Q(M_k, M_k) = \{0\}$.
2. (Euclidean graphs) If $Q$ is a simple quiver and $G_Q$ is a Euclidean graph, then, whatever the directions of the arrows and whatever $F$ is, there is an endless non-isomorphic sequence of indecomposable representations of $Q$.
3. (Quivers containing one) If $Q$ is not a simple quiver, or if $G_Q$ has a Euclidean graph as a subgraph, then, whatever the directions of the arrows and whatever $F$ is, there is an endless non-isomorphic sequence of indecomposable representations of $Q$.
:::

## 직관

[[indecomposables-over-dynkin-quivers-reach-simples|딘킨 퀴버]]에서는 반사 함자를 되풀이하면 어느 표현이든 바닥에 닿아 사라졌습니다. 방향을 거꾸로 하여 단순표현에서 위로 올라가도 유한 번 만에 천장에 닿습니다. 유클리드 퀴버에는 천장이 없습니다. 올라갈수록 차원만 커지고 끝나지 않습니다.

왜 천장이 없을까요? $\delta$ 벡터가 보존되는 양을 하나 주기 때문입니다. 물리에서 에너지가 보존되면 멈출 수 없는 운동이 있듯이, $\langle \underline{\dim}\,M, \delta \rangle_Q$라는 정수는 콕세터 함자를 써도 바뀌지 않습니다. $\mathcal{C}^-$가 없애는 표현은 모두 이 값이 음수입니다. 처음에 양수인 $\mathsf{S}_{i_1}$에서 출발하면 값은 계속 양수이므로 없어지는 표현을 만날 수 없습니다.

$\tilde{\mathrm{A}}_n$형 퀴버에서는 화살표가 한 방향으로 돌아 방향 있는 순환이 생길 수 있고, 그러면 허용 순서가 없어 이 방법을 쓸 수 없습니다. 그 경우는 [[quivers-containing-a-cycle-have-infinitely-many-indecomposables|사이클 위에 조르당 블록을 놓는 방법]]이 맡습니다.

## 증명

:::idea
보존되는 값 $\langle \cdot, \delta \rangle_Q$로 $\mathcal{C}^-M_k \ne 0$을 보인다. 차원벡터가 겹치면 되돌려서 $\mathcal{C}^+\mathsf{S}_{i_1} = 0$에 어긋나게 한다.
:::

:::hint
$\mathcal{C}^-$로 $0$이 되는 직기약 표현 $\mathsf{T}_k^-$의 차원벡터는 $e_{i_k}$에 반사를 쓴 것이다. $i_k$는 $Q^{[k]}$에서 싱크인가, 소스인가?
:::

:::hint
$\underline{\dim}\,M_a = \underline{\dim}\,M_b$이고 $a < b$이면 $c^a$를 써 보아라.
:::

:::proof
**(1)의 증명.** $Q$는 비순환 퀴버이므로 고리가 없고 허용 순서가 있다. $Q^{[k]}$는 $i_1, \dots, i_k$에서 차례로 뒤집은 퀴버이고 $Q^{[n]} = Q$이다. $Q^{[k]}$는 $Q$에서 화살표의 방향만 바꾼 퀴버이므로 오일러 형식과 티츠 형식의 (2)의 (ii)에 의해 모든 $i$에서 $(\delta, e_i)_{Q^{[k]}} = 0$이고, 꼭짓점의 반사 $s_i$도 $Q$의 것과 같다.

(ㄱ) 모든 $x \in \mathbb{Z}^{Q_0}$에서 $\langle c(x), \delta \rangle_Q = \langle x, \delta \rangle_Q$이다. $i_k$는 $Q^{[k-1]}$의 싱크이므로 [[reflections-on-dimension-vectors|차원벡터의 반사]]의 (5)에 의해 $\langle s_{i_k}(z), \delta \rangle_{Q^{[k]}} = \langle z, \delta \rangle_{Q^{[k-1]}}$이다. $k = 1, \dots, n$에 차례로 쓰면 된다. $c$는 전단사이므로 $\langle c^{-1}(x), \delta \rangle_Q = \langle x, \delta \rangle_Q$이다.

(ㄴ) $1 \le k \le n$이면 $\langle \underline{\dim}\,\mathsf{T}_k^-, \delta \rangle_Q = -\delta_{i_k} < 0$이다. 여기서 $\mathsf{T}_k^-$는 콕세터 함자의 표현이다. 콕세터 함자의 (2)에 의해 $\underline{\dim}\,\mathsf{T}_k^- = (s_{i_n} \circ \cdots \circ s_{i_{k+1}})(e_{i_k})$이므로, (ㄱ)의 식을 $k + 1, \dots, n$에 쓰면 이 값은 $\langle e_{i_k}, \delta \rangle_{Q^{[k]}}$이다. $i_k$는 $Q^{[k-1]}$의 싱크이므로 차원벡터의 반사의 (3)의 (i)에 의해 $Q^{[k]}$의 소스이고, 그 항목의 (5)에 의해 $\langle e_{i_k}, \delta \rangle_{Q^{[k]}} = -\delta_{i_k}$이다.

**(i)과 (ii).** $k$에 대한 귀납법으로 함께 보인다. $k = 0$이면 $M_0 = \mathsf{S}_{i_1}$은 단순표현이므로 직기약가군과 직기약 표현의 (4)에 의해 직기약 표현이고 차원벡터는 $e_{i_1}$이다. $i_1$은 $Q$의 싱크이므로 차원벡터의 반사의 (5)에 의해 $\langle e_{i_1}, \delta \rangle_Q = \delta_{i_1}$이다. $k$에서 성립한다고 하자. $\langle \underline{\dim}\,M_k, \delta \rangle_Q = \delta_{i_1} > 0$이므로 (ㄴ)에 의해 $M_k$는 $\mathsf{T}_1^-, \dots, \mathsf{T}_n^-$ 가운데 어느 것과도 동형이 아니다. 콕세터 함자의 (4)에 의해 $M_{k+1} = \mathcal{C}^-M_k$는 직기약 표현이고 차원벡터는 $c^{-1}(\underline{\dim}\,M_k) = c^{-(k+1)}(e_{i_1})$이다. (ㄱ)에 의해 $\langle \underline{\dim}\,M_{k+1}, \delta \rangle_Q = \delta_{i_1}$이다.

**(iii).** $0 \le a < b$이고 $\underline{\dim}\,M_a = \underline{\dim}\,M_b$라 하자. 양쪽에 $c$를 $a$번 쓰면 (i)에 의해 $\underline{\dim}\,M_{b-a} = e_{i_1}$이다. $i_1$에 고리가 없으므로 퀴버의 표현과 사상의 (6)의 (ii)에 의해 $M_{b-a} \cong \mathsf{S}_{i_1}$이다. $\mathsf{S}_{i_1} = \mathsf{T}_1^+$이므로 콕세터 함자의 (2)와 (1)에 의해 $\mathcal{C}^+M_{b-a} = 0$이다. 그런데 $M_{b-a} = \mathcal{C}^-M_{b-a-1} \ne 0$이므로 콕세터 함자의 (4)에 의해 $\mathcal{C}^+M_{b-a} = \mathcal{C}^+\mathcal{C}^-M_{b-a-1} \cong M_{b-a-1}$이고, 이것은 영표현이 아니다. 모순이다. 차원벡터가 다르면 퀴버의 표현과 사상의 (4)의 (i)에 의해 동형이 아니다.

**(iv).** $M_k$는 직기약 표현이고 $\mathcal{C}^-M_k = M_{k+1} \ne 0$이므로 콕세터 함자의 (5)에 의해 $\operatorname{End}_Q(M_k)$와 $\operatorname{End}_Q(M_{k+1})$은 동형인 벡터공간이다. 따라서 모든 $k$에서 $\dim_F \operatorname{End}_Q(M_k) = \dim_F \operatorname{End}_Q(\mathsf{S}_{i_1}) = 1$이다. $M_k \ne 0$이므로 $1_{M_k} \ne 0$이고, $\operatorname{End}_Q(M_k)$의 원소는 그 상수배뿐이다. 차원벡터의 반사의 (2)의 (ii)에 의해 $s_i$는 $q_Q$의 값을 바꾸지 않으므로 $q_Q(\underline{\dim}\,M_k) = q_Q(e_{i_1})$이고, 고리가 없으므로 오일러 형식과 티츠 형식의 (3)의 (ii)에 의해 이 값은 $1$이다. [[euler-form-as-hom-minus-ext|Hom 과 Ext¹ 의 차원의 차]]의 (2)에 의해 $1 - \dim_F \operatorname{Ext}^1_Q(M_k, M_k) = 1$이므로 $\operatorname{Ext}^1_Q(M_k, M_k) = \{0\}$이다.

**(2)의 증명.** $G_Q$와 동형인 표의 그래프를 $G$라 하자. $G$가 $\tilde{\mathrm{A}}_n$($n \ge 2$)이면 유클리드 그래프와 δ 벡터의 (3)에 의해 $G_Q$에 사이클이 있다. [[quivers-containing-a-cycle-have-infinitely-many-indecomposables|사이클이 있는 퀴버의 직기약 표현]]의 (3)의 (나)가 성립하므로 그 항목의 (4)에 의해 끝없는 비동형 열이 있다.

$G$가 $\tilde{\mathrm{D}}_n$($n \ge 4$), $\tilde{\mathrm{E}}_6$, $\tilde{\mathrm{E}}_7$, $\tilde{\mathrm{E}}_8$ 가운데 하나이면 유클리드 그래프와 δ 벡터의 (3)에 의해 $G_Q$는 나무이고, [[path-in-a-quiver|퀴버의 경로와 방향 있는 순환]]의 (6)에 의해 $Q$는 비순환 퀴버이다. 동형사상 $G \to G_Q$를 하나 정해 얻은 $Q$의 $\delta$ 벡터는 유클리드 그래프와 δ 벡터의 (1)에 의해 모든 $\delta_i \ge 1$이고 (2)의 (i)에 의해 $(\delta, e_i)_Q = 0$이다. (1)에 의해 $Y(m) = M_{m-1}$로 두면 끝없는 비동형 열이다. 이 논증은 화살표의 방향과 $F$에 조건을 두지 않는다.

**(3)의 증명.** $Q$가 단순 퀴버가 아니면 사이클이 있는 퀴버의 직기약 표현의 (3)의 (다)가 성립하므로 그 항목의 (4)에 의해 끝없는 비동형 열이 있다. $Q$가 단순 퀴버이고 유클리드 그래프 $H$가 $G_Q$의 부분그래프라 하자. 퀴버의 (2)의 (iii)과 (ii)에 의해 $G_{Q'} = H$인 $Q$의 부분 퀴버 $Q'$이 있고 $Q'$은 단순 퀴버이다. (2)에 의해 $Q'$의 직기약 표현의 끝없는 비동형 열 $Y'(1), Y'(2), \dots$이 있다. $Y(m)$을 $Y'(m)$을 [[extension-by-zero-from-a-subquiver|영으로 늘린 표현]] $Y'(m)|^{Q}$라 하면, 직기약가군과 직기약 표현의 (5)의 (iii)에 의해 직기약 표현이고, 부분 퀴버의 표현을 영으로 늘리기의 (2)의 (i)에 의해 $m \ne m'$이면 $Y(m) \not\cong Y(m')$이다.
:::

## 예시와 반례

:::example[4-부분공간 퀴버에서 나오는 홀수 차원의 배치]
꼭짓점 $5$가 싱크이고 $1, 2, 3, 4$에서 화살표가 하나씩 들어오는 퀴버는 $\tilde{\mathrm{D}}_4$형이고 $\delta = (1, 1, 1, 1, 2)$입니다. 허용 순서 $5, 1, 2, 3, 4$를 쓰면 $c^{-1}$은 $1, 2, 3, 4$에서 먼저 반사하고 $5$에서 반사합니다. $e_5 = (0, 0, 0, 0, 1)$에서 시작하면 바깥의 네 값은 $1$이 되고 가운데는 $4 - 1 = 3$이 되어 $\underline{\dim}\,M_1 = (1, 1, 1, 1, 3)$입니다. 한 번 더 하면 $(2, 2, 2, 2, 5)$이고, 일반적으로 $\underline{\dim}\,M_k = (k, k, k, k, 2k + 1)$입니다. $(k, k, k, k, 2k + 1)$에서 바깥의 값은 $2k + 1 - k = k + 1$, 가운데는 $4(k + 1) - (2k + 1) = 2k + 3$이 되기 때문입니다.

$M_1$은 $3$차원 공간의 네 직선입니다. 세 기저벡터와 그 합이 생성하는 네 직선을 생각하면 됩니다. 네 직선을 모두 보존하는 선형사상은 기저벡터를 저마다 상수배하고 합도 상수배해야 하므로 상수배뿐입니다.
:::

:::example[단순 퀴버가 아닌 크로네커 퀴버에 (1)을 쓰기]
$a, b : 1 \to 2$에서 $\delta = (1, 1)$로 두면 $(\delta, e_1) = 2 - 2 = 0$이고 $(\delta, e_2) = 0$입니다. 방향 있는 순환이 없으므로 (1)을 쓸 수 있습니다. 허용 순서는 $2, 1$이고 $e_2 = (0, 1)$에서 $1$의 반사로 $(2, 1)$, $2$의 반사로 $(2, 3)$이 됩니다. $\underline{\dim}\,M_k = (2k, 2k + 1)$이고, 두 차원의 차는 늘 $1$입니다. $\langle x, \delta \rangle = x_1 + x_2 - 2x_1 = x_2 - x_1$이 보존되는 값이기 때문입니다.
:::

:::counterexample[δ 가 없으면 천장에 닿는 예]
$1 \to 2$의 허용 순서는 $2, 1$이고 $c^{-1}$은 $1$에서 먼저, $2$에서 나중에 반사합니다. $\mathsf{S}_2$의 $(0, 1)$은 $(1, 1)$을 거쳐 $(1, 0)$이 되고, 그다음에는 $(-1, 0)$을 거쳐 $(-1, -1)$이 됩니다. $M_1 \cong \mathsf{S}_1$이고 $M_2 = 0$입니다. $(\delta, e_1) = 2\delta_1 - \delta_2$와 $(\delta, e_2) = 2\delta_2 - \delta_1$이 함께 $0$이면 $\delta = 0$이므로 (1)의 가정을 만족하는 $\delta$가 없습니다.
:::

## 확인 질문

:::check[$M_k$ 의 차원벡터는 모두 티츠 형식의 값이 1 인데, 유클리드 퀴버에는 그런 양의 벡터가 유한 개가 아니라는 뜻일까요?]
그렇습니다. (1)의 (iii)에 의해 $\underline{\dim}\,M_k$는 모두 다르고 (iv)에 의해 $q_Q$의 값은 $1$입니다. 딘킨 퀴버에서는 값이 $1$인 양의 벡터가 양근이고 유한 개였습니다. $\delta$를 더해도 티츠 형식의 값이 바뀌지 않으므로, $q_Q(x) = 1$인 $x$ 하나에서 $x + \delta, x + 2\delta, \dots$도 모두 값이 $1$입니다.
:::

:::check[$\tilde{\mathrm{D}}_4$ 형 퀴버의 화살표 방향을 바꾸면 $M_k$ 의 차원벡터도 바뀔까요?]
바뀔 수 있습니다. 허용 순서와 처음의 싱크 $i_1$이 달라지기 때문입니다. 가운데에서 바깥으로 네 화살표가 나가는 방향이면 바깥 꼭짓점이 싱크이므로 $M_0$은 바깥 꼭짓점의 단순표현입니다. 방향이 바뀌어도 열이 끝나지 않는다는 결론은 같습니다. 그 까닭인 $\delta$ 벡터의 성질이 방향에 상관없기 때문입니다.
:::
