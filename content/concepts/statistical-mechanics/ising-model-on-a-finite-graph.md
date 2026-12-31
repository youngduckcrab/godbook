---
title: 유한 그래프 위의 이징 모형
title_en: The Ising Model on a Finite Graph
aliases: [이징 모형, 스핀, 스핀 배열, 외부장, 상호작용, 공간적 마르코프 성질, 스핀 상관, Ising model, spin configuration, external field, coupling constants, spatial Markov property, spin correlation]
kind: definition
field: statistical-mechanics
msc: ["82B20", "60K35"]
level: undergrad
summary: 유한 그래프의 꼭짓점마다 1이나 −1인 스핀을 놓고, 변마다의 상호작용과 꼭짓점마다의 외부장으로 정한 유한 깁스 분포를 이징 모형이라 한다. 스핀을 모두 뒤집는 대칭, 한 스핀의 조건부 확률, 바깥 스핀을 정해 두면 안쪽이 다시 이징 모형이라는 성질을 보인다. 분포가 스핀의 곱의 기댓값으로 정해진다는 것과 외부장을 한없이 키운 극한, 매개변수에 대한 미분도 다룬다.
requires: [set, set-operations, function, injective-surjective-bijective, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, order-properties-of-reals, power-of-a-real-number, graph, subgraph, number-of-functions, sum-over-a-finite-set, product-over-a-finite-set-in-a-commutative-ring, product-of-finite-sums, laws-of-exponential-function, exponential-function, limits-of-exponential-logarithm-and-powers, limit-at-infinity, limit-laws-at-infinity, limit-of-sequence, limit-of-sum-and-product, sequences-and-continuity, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, discrete-probability-space, conditional-probability, entropy-of-a-finite-distribution, expectation, linearity-of-expectation, finite-gibbs-distribution, log-partition-function]
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.1.1 소절 Definition of ferromagnetic lattice spin models, 식 (1.1) (p.3), 소절의 이어진 부분의 Ising model (p.4); 4.2절, Exercise 35 (p.43); 4.3절, Exercise 39 (p.49)"
    checked: original
    note: "출처의 1.1.1 소절은 격자의 유한 부분그래프 위에서 해밀토니안을 이웃한 스핀의 곱의 합에 음의 부호를 붙인 것으로 정하고, 역온도를 곱한 지수로 확률을 정한다. 외부장은 이 정의에 없고 상호작용은 모든 변에서 같다. 두 점마다 다른 상호작용은 Exercise 35에, 외부장이 있는 해밀토니안은 Exercise 39에 나온다. 이 항목은 아무 유한 그래프에서 변마다의 상호작용과 꼭짓점마다의 외부장을 두고, 역온도를 이 수들 안에 넣는다."
  - ref: levin-luczak-peres-curie-weiss
    loc: "1.1절, 식 (1.2) (p.1), 식 (1.3) (p.2)"
    checked: original
    note: "(2)는 외부장이 없고 상호작용이 모두 같을 때의 식 (1.3)이다. 출처는 이 확률을 글라우버 동역학의 한 걸음에서 새 스핀이 1이 될 확률로 적는다. 출처는 지수함수의 비로 쓰고 이 항목은 쌍곡탄젠트로 쓴다."
  - ref: hohm-statistical-physics-notes
    loc: "2.3절 Ising Model, 식 (2.28)–(2.29) (p.8), 식 (2.30) (p.9); 2.4절, 식 (2.73) (p.14)"
    checked: original
    note: "출처는 상자 모양 격자에서 상호작용 J와 외부장 B가 모두 상수인 에너지 (2.30)을 쓴다. 출처에서는 역온도가 외부장에도 곱해진다. 이 항목의 외부장은 이미 역온도를 곱한 수이다. (7)에 있는 스핀의 곱을 모든 배열에서 더한 값은 (2.73)에 해당한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
그래프, 이웃 집합 $\Gamma_G(x)$, 유도 부분그래프 $G[W]$, 변을 지운 그래프 $G - F$는 [[graph|그래프]]와 [[subgraph|부분그래프]]의 것이고, 함수 전체의 집합 $B^A$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다. 합과 곱은 [[sum-over-a-finite-set|유한집합 위의 합]]과, 환 $\mathbb{R}$에서의 [[product-over-a-finite-set-in-a-commutative-ring|유한집합 위의 곱]]이다. $G = (V, E)$는 그래프이고 $J : E \to \mathbb{R}$, $h : V \to \mathbb{R}$는 함수이다. $J(e)$를 $J_e$로, $e = \{x, y\}$이면 $J_{xy}$로도 쓰고, $h(x)$를 $h_x$로 쓴다.

**스핀 배열.** $A$가 유한집합일 때 $\{-1, 1\}^A$의 원소를 $A$ 위의 **스핀 배열**(spin configuration)이라 하고, $\sigma \in \{-1, 1\}^A$의 $x$에서의 값을 $\sigma_x$로 쓰고 $x$의 **스핀**(spin)이라 한다. $B \subseteq A$이면
$$
\sigma_B = \prod_{x \in B} \sigma_x
$$
로 쓴다. $\sigma_\emptyset = 1$이고, 변 $e = \{x, y\}$에서 $\sigma_e = \sigma_x \sigma_y$이다. $\sigma_B$를 $\sigma$의 함수로도 본다. $-\sigma$는 $x$에서의 값이 $-\sigma_x$인 스핀 배열이다. $A$와 $B$가 서로소이고 $\tau \in \{-1, 1\}^A$, $\xi \in \{-1, 1\}^B$이면 $\tau \sqcup \xi$는 $A$에서 $\tau$와 같고 $B$에서 $\xi$와 같은 $A \cup B$ 위의 스핀 배열이다.

**이징 모형.** $\sigma \in \{-1, 1\}^V$마다
$$
\begin{aligned}
&w_{G;J,h}(\sigma) \\
&= \exp\Bigl(\sum_{e \in E} J_e \sigma_e + \sum_{x \in V} h_x \sigma_x\Bigr)
\end{aligned}
$$
로 두고, 이 양의 가중치가 [[finite-gibbs-distribution|유한 깁스 분포와 분배함수]]의 (5)로 정하는 $\{-1, 1\}^V$ 위의 유한 깁스 분포를 $\mu_{G;J,h}$로 쓴다. 이것을 상호작용이 $J$이고 외부장이 $h$인 $G$ 위의 **이징 모형**(Ising model)이라 한다. 그 분배함수의 값과, 함수 $f : \{-1, 1\}^V \to \mathbb{R}$의 기댓값을
$$
\begin{aligned}
Z_{G;J,h} &= \sum_{\sigma \in \{-1, 1\}^V} w_{G;J,h}(\sigma), \\
\langle f \rangle_{G;J,h} &= \sum_{\sigma \in \{-1, 1\}^V} f(\sigma)\,\mu_{G;J,h}(\sigma)
\end{aligned}
$$
로 쓴다. 문맥에서 분명한 첨자는 줄인다. $J$를 **상호작용**(coupling), $h$를 **외부장**(external field)이라 한다. 두 함수의 값은 음수여도 되고, 에너지는 $-\sum_e J_e\sigma_e - \sum_x h_x\sigma_x$, 역온도는 $1$이다. 확률은 $\mu$로 쓰고, 조건부 확률 $\mu(\,\cdot \mid \cdot\,)$는 [[conditional-probability|조건부 확률]]의 것이다.

다음이 성립한다. $W \subseteq V$이면 $J|_W$는 $J$를 $G[W]$의 변 집합으로 제한한 것을 뜻한다.

1. (스핀 뒤집기) $Z_{J,-h} = Z_{J,h}$이고 $\mu_{J,-h}(\sigma) = \mu_{J,h}(-\sigma)$이다. 모든 $A \subseteq V$에서
   $$
   \langle \sigma_A \rangle_{J,-h} = (-1)^{|A|} \langle \sigma_A \rangle_{J,h}
   $$
   이다. 특히 $h = 0$이고 $|A|$가 홀수이면 $\langle \sigma_A \rangle_{J,0} = 0$이다.
2. (한 스핀의 조건부 확률) $x \in V$, $\xi \in \{-1, 1\}^{V - \{x\}}$이고 $b = h_x + \sum_{y \in \Gamma_G(x)} J_{xy}\,\xi_y$이면
   $$
   \begin{aligned}
   &\mu\bigl(\sigma_x = 1 \bigm| \sigma|_{V - \{x\}} = \xi\bigr) \\
   &\quad = \tfrac{1}{2}(1 + \tanh b)
   \end{aligned}
   $$
   이다.
3. (공간적 마르코프 성질) $W$가 $V$의 공집합이 아닌 부분집합이고 $\xi \in \{-1, 1\}^{V - W}$라 하자. $x \in W$에서
   $$
   h^{\xi}_x = h_x + \sum_{y \in \Gamma_G(x) - W} J_{xy}\,\xi_y
   $$
   로 두고, 두 끝이 모두 $V - W$에 있는 변 $e$와 $V - W$의 점 $x$에서의 $J_e \xi_e$와 $h_x \xi_x$를 모두 더한 수를 $c(\xi)$라 하자. 그러면 모든 $\tau \in \{-1, 1\}^W$에서
   $$
   \begin{aligned}
   &w_{G;J,h}(\tau \sqcup \xi) \\
   &\quad = \exp(c(\xi))\, w_{G[W];J|_W,h^{\xi}}(\tau)
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\mu\bigl(\sigma|_W = \tau \bigm| \sigma|_{V - W} = \xi\bigr) \\
   &\quad = \mu_{G[W];J|_W,h^{\xi}}(\tau)
   \end{aligned}
   $$
   이다.
4. (이어지지 않은 조각)
   - (i) $F \subseteq E$이고 모든 $e \in F$에서 $J_e = 0$이면, $G$ 위의 이징 모형과 $J$를 $E - F$로 제한한 $G - F$ 위의 이징 모형은 가중치가 같다. 따라서 분배함수와 분포와 기댓값이 같다.
   - (ii) $V$가 공집합이 아닌 서로소인 $V_1$, $V_2$의 합집합이고, $V_1$의 점과 $V_2$의 점을 잇는 모든 변 $e$에서 $J_e = 0$이라 하자. $i = 1, 2$에서 $G[V_i]$ 위의 상호작용 $J|_{V_i}$, 외부장 $h|_{V_i}$인 이징 모형의 분배함수와 기댓값을 $Z_i$와 $\langle \cdot \rangle_i$로 쓰면 $Z_{G;J,h} = Z_1 Z_2$이고, 모든 $f_i : \{-1, 1\}^{V_i} \to \mathbb{R}$에서
     $$
     \begin{aligned}
     &\langle f_1(\sigma|_{V_1})\,f_2(\sigma|_{V_2}) \rangle_{G;J,h} \\
     &\quad = \langle f_1 \rangle_1 \langle f_2 \rangle_2
     \end{aligned}
     $$
     이다.
   - (iii) $x \in V$이고 $x$에 붙은 모든 변 $e$에서 $J_e = 0$이면 $\langle \sigma_x \rangle = \tanh h_x$이다. 이때 $V = \{x\}$이면 $Z = 2\cosh h_x$이고, $V \ne \{x\}$이면 $Z = 2\cosh h_x \cdot Z'$이다. $Z'$은 $G[V - \{x\}]$ 위의 상호작용 $J|_{V - \{x\}}$, 외부장 $h|_{V - \{x\}}$인 이징 모형의 분배함수이다.
5. (스핀의 곱으로 정해지는 분포) $F \subseteq V$라 하자.
   - (i) $u \in \{-1, 1\}^F$이면 모든 $\sigma \in \{-1, 1\}^V$에서 $2^{-|F|}\sum_{A \subseteq F} u_A \sigma_A$는 $\sigma|_F = u$이면 $1$, 아니면 $0$이다. 따라서
     $$
     \begin{aligned}
     &\mu(\sigma|_F = u) \\
     &\quad = 2^{-|F|} \sum_{A \subseteq F} u_A \langle \sigma_A \rangle
     \end{aligned}
     $$
     이다.
   - (ii) $f : \{-1, 1\}^F \to \mathbb{R}$이고 $\hat{f}(A) = 2^{-|F|}\sum_{u \in \{-1, 1\}^F} f(u)\,u_A$이면 모든 $\sigma \in \{-1, 1\}^V$에서 $f(\sigma|_F) = \sum_{A \subseteq F} \hat{f}(A)\,\sigma_A$이다.
   - (iii) $\{-1, 1\}^V$ 위의 두 확률 질량 함수가 모든 $A \subseteq V$에서 $\sigma_A$의 기댓값을 같게 주면 두 함수는 같다.
6. (외부장을 한없이 키우기) $W$가 $V$의 공집합이 아닌 부분집합이고, 실수 $t$마다 $h^t$는 $x \in W$에서 $h_x + t$, $x \in V - W$에서 $h_x$인 외부장이라 하자. $f : \{-1, 1\}^V \to \mathbb{R}$이고 $\mathbf{1}_W$는 값이 모두 $1$인 $W$ 위의 스핀 배열이다.
   - (i) $W = V$이면 $t$가 $\infty$로 갈 때 $\langle f \rangle_{G;J,h^t}$는 $f(\mathbf{1}_V)$로 수렴한다.
   - (ii) $W \ne V$이면 $V' = V - W$, $h'_x = h_x + \sum_{y \in \Gamma_G(x) \cap W} J_{xy}$ ($x \in V'$), $f'(\tau) = f(\tau \sqcup \mathbf{1}_W)$로 둘 때, $t$가 $\infty$로 가면 $\langle f \rangle_{G;J,h^t}$는 $\langle f' \rangle_{G[V'];J|_{V'},h'}$로 수렴한다.
7. (스핀의 곱의 계산) $A, B \subseteq V$이고 $A \mathbin{\triangle} B = (A - B) \cup (B - A)$이면 모든 스핀 배열에서 $\sigma_A \sigma_B = \sigma_{A \triangle B}$이다. 특히 $(\sigma_A)^2 = 1$이다. 또 $\sum_{\sigma \in \{-1, 1\}^V} \sigma_A$는 $A = \emptyset$이면 $2^{|V|}$이고 $A \ne \emptyset$이면 $0$이다.
8. (매개변수에 대한 미분과 연속) $k : E \to \mathbb{R}$, $g : V \to \mathbb{R}$, $f : \{-1, 1\}^V \to \mathbb{R}$라 하고 $X(\sigma) = \sum_{e \in E} k_e \sigma_e + \sum_{x \in V} g_x \sigma_x$로 두자. 실수 $s$의 함수 $\ln Z_{J + sk, h + sg}$와 $\langle f \rangle_{J + sk, h + sg}$는 무한 번 미분가능하고, $s$에서의 미분계수는 차례로
   $$
   \begin{aligned}
   &\langle X \rangle, \\
   &\langle f X \rangle - \langle f \rangle \langle X \rangle
   \end{aligned}
   $$
   이다. 여기서 $\langle \cdot \rangle$는 $\langle \cdot \rangle_{J + sk, h + sg}$이다. 또 $(J^n)$, $(h^n)$이 상호작용과 외부장의 열이고 모든 $e$와 $x$에서 $J^n_e$와 $h^n_x$가 $J_e$와 $h_x$로 수렴하면 $Z_{J^n, h^n}$과 $\langle f \rangle_{J^n, h^n}$은 $Z_{J,h}$와 $\langle f \rangle_{J,h}$로 수렴한다.
:::

:::english
Let $G = (V, E)$ be a graph and let $J : E \to \mathbb{R}$ and $h : V \to \mathbb{R}$ be functions. We write $J_e$, or $J_{xy}$ if $e = \{x, y\}$, and $h_x$ for their values. $\Gamma_G(x)$ is the set of neighbours, $G[W]$ the induced subgraph and $G - F$ the graph with the edges in $F$ deleted.

Spin configurations. For a finite set $A$, an element $\sigma$ of $\{-1, 1\}^A$ is a **spin configuration** on $A$; its value at $x$ is written $\sigma_x$ and called the **spin** of $x$. For $B \subseteq A$ put $\sigma_B = \prod_{x \in B} \sigma_x$. Thus $\sigma_\emptyset = 1$, and $\sigma_e = \sigma_x\sigma_y$ for an edge $e = \{x, y\}$. We also regard $\sigma_B$ as a function of $\sigma$. The configuration $-\sigma$ has values $-\sigma_x$. If $A$ and $B$ are disjoint, $\tau \in \{-1,1\}^A$ and $\xi \in \{-1,1\}^B$, then $\tau \sqcup \xi$ is the configuration on $A \cup B$ equal to $\tau$ on $A$ and to $\xi$ on $B$.

Ising model. For $\sigma \in \{-1, 1\}^V$ put $w_{G;J,h}(\sigma) = \exp(\sum_{e \in E} J_e\sigma_e + \sum_{x \in V} h_x\sigma_x)$. The finite Gibbs distribution on $\{-1, 1\}^V$ given by these positive weights is written $\mu_{G;J,h}$ and called the **Ising model** on $G$ with **coupling** $J$ and **external field** $h$. The value of its partition function is $Z_{G;J,h} = \sum_\sigma w_{G;J,h}(\sigma)$, and the expectation of $f : \{-1, 1\}^V \to \mathbb{R}$ is written $\langle f \rangle_{G;J,h} = \sum_\sigma f(\sigma)\mu_{G;J,h}(\sigma)$. Subscripts that are clear from the context are dropped. The values of $J$ and $h$ may be negative; the energy is $-\sum_e J_e\sigma_e - \sum_x h_x\sigma_x$ and the inverse temperature is $1$. Probabilities are written $\mu$.

The following hold. For $W \subseteq V$, $J|_W$ denotes the restriction of $J$ to the edge set of $G[W]$.

1. (Flipping all spins) $Z_{J,-h} = Z_{J,h}$ and $\mu_{J,-h}(\sigma) = \mu_{J,h}(-\sigma)$. For all $A \subseteq V$, $\langle \sigma_A \rangle_{J,-h} = (-1)^{|A|}\langle \sigma_A \rangle_{J,h}$. In particular $\langle \sigma_A \rangle_{J,0} = 0$ if $|A|$ is odd.
2. (Conditional probability of one spin) Let $x \in V$, $\xi \in \{-1,1\}^{V - \{x\}}$ and $b = h_x + \sum_{y \in \Gamma_G(x)} J_{xy}\xi_y$. Then $\mu(\sigma_x = 1 \mid \sigma|_{V - \{x\}} = \xi) = \tfrac{1}{2}(1 + \tanh b)$.
3. (Spatial Markov property) Let $W$ be a nonempty subset of $V$ and $\xi \in \{-1,1\}^{V - W}$. For $x \in W$ put $h^\xi_x = h_x + \sum_{y \in \Gamma_G(x) - W} J_{xy}\xi_y$, and let $c(\xi)$ be the sum of all $J_e\xi_e$ over edges $e$ with both ends in $V - W$ and all $h_x\xi_x$ over $x \in V - W$. Then for all $\tau \in \{-1,1\}^W$, $w_{G;J,h}(\tau \sqcup \xi) = \exp(c(\xi))\,w_{G[W];J|_W,h^\xi}(\tau)$ and $\mu(\sigma|_W = \tau \mid \sigma|_{V - W} = \xi) = \mu_{G[W];J|_W,h^\xi}(\tau)$.
4. (Disconnected pieces)
   - (i) If $F \subseteq E$ and $J_e = 0$ for all $e \in F$, then the Ising model on $G$ and the Ising model on $G - F$ with $J$ restricted to $E - F$ have the same weights, hence the same partition function, distribution and expectations.
   - (ii) Let $V$ be the union of disjoint nonempty sets $V_1$, $V_2$ with $J_e = 0$ for every edge $e$ joining a point of $V_1$ to a point of $V_2$. For $i = 1, 2$ let $Z_i$ and $\langle \cdot \rangle_i$ be the partition function and expectation of the Ising model on $G[V_i]$ with coupling $J|_{V_i}$ and field $h|_{V_i}$. Then $Z_{G;J,h} = Z_1Z_2$, and $\langle f_1(\sigma|_{V_1})f_2(\sigma|_{V_2}) \rangle_{G;J,h} = \langle f_1 \rangle_1\langle f_2 \rangle_2$ for all $f_i : \{-1,1\}^{V_i} \to \mathbb{R}$.
   - (iii) If $x \in V$ and $J_e = 0$ for every edge $e$ incident to $x$, then $\langle \sigma_x \rangle = \tanh h_x$. In this case $Z = 2\cosh h_x$ if $V = \{x\}$, and $Z = 2\cosh h_x \cdot Z'$ if $V \ne \{x\}$, where $Z'$ is the partition function of the Ising model on $G[V - \{x\}]$ with coupling $J|_{V - \{x\}}$ and field $h|_{V - \{x\}}$.
5. (The distribution is determined by products of spins) Let $F \subseteq V$.
   - (i) If $u \in \{-1,1\}^F$, then for every $\sigma \in \{-1,1\}^V$ the number $2^{-|F|}\sum_{A \subseteq F} u_A\sigma_A$ is $1$ if $\sigma|_F = u$ and $0$ otherwise. Hence $\mu(\sigma|_F = u) = 2^{-|F|}\sum_{A \subseteq F} u_A\langle \sigma_A \rangle$.
   - (ii) If $f : \{-1,1\}^F \to \mathbb{R}$ and $\hat{f}(A) = 2^{-|F|}\sum_{u \in \{-1,1\}^F} f(u)u_A$, then $f(\sigma|_F) = \sum_{A \subseteq F} \hat{f}(A)\sigma_A$ for every $\sigma \in \{-1,1\}^V$.
   - (iii) Two probability mass functions on $\{-1,1\}^V$ that give $\sigma_A$ the same expectation for every $A \subseteq V$ are equal.
6. (Letting the field grow without bound) Let $W$ be a nonempty subset of $V$ and, for real $t$, let $h^t$ be the field equal to $h_x + t$ for $x \in W$ and to $h_x$ for $x \in V - W$. Let $f : \{-1,1\}^V \to \mathbb{R}$ and let $\mathbf{1}_W$ be the configuration on $W$ with all values $1$.
   - (i) If $W = V$, then $\langle f \rangle_{G;J,h^t} \to f(\mathbf{1}_V)$ as $t \to \infty$.
   - (ii) If $W \ne V$, put $V' = V - W$, $h'_x = h_x + \sum_{y \in \Gamma_G(x) \cap W} J_{xy}$ for $x \in V'$, and $f'(\tau) = f(\tau \sqcup \mathbf{1}_W)$. Then $\langle f \rangle_{G;J,h^t} \to \langle f' \rangle_{G[V'];J|_{V'},h'}$ as $t \to \infty$.
7. (Computing with products of spins) If $A, B \subseteq V$ and $A \mathbin{\triangle} B = (A - B) \cup (B - A)$, then $\sigma_A\sigma_B = \sigma_{A \triangle B}$ for every configuration. In particular $(\sigma_A)^2 = 1$. Moreover $\sum_{\sigma \in \{-1,1\}^V} \sigma_A$ equals $2^{|V|}$ if $A = \emptyset$ and $0$ if $A \ne \emptyset$.
8. (Derivatives and continuity in the parameters) Let $k : E \to \mathbb{R}$, $g : V \to \mathbb{R}$, $f : \{-1,1\}^V \to \mathbb{R}$ and $X(\sigma) = \sum_{e \in E} k_e\sigma_e + \sum_{x \in V} g_x\sigma_x$. As functions of the real number $s$, $\ln Z_{J+sk,h+sg}$ and $\langle f \rangle_{J+sk,h+sg}$ are infinitely differentiable, and their derivatives at $s$ are $\langle X \rangle$ and $\langle fX \rangle - \langle f \rangle\langle X \rangle$, where $\langle \cdot \rangle$ is $\langle \cdot \rangle_{J+sk,h+sg}$. If $(J^n)$ and $(h^n)$ are sequences of couplings and fields with $J^n_e \to J_e$ and $h^n_x \to h_x$ for all $e$ and $x$, then $Z_{J^n,h^n} \to Z_{J,h}$ and $\langle f \rangle_{J^n,h^n} \to \langle f \rangle_{J,h}$.
:::

## 직관

꼭짓점마다 위($1$)나 아래($-1$)를 가리키는 작은 자석이 있다고 합시다. $J_{xy} > 0$이면 두 이웃 $x$, $y$의 방향이 같은 배열의 가중치가 커지고, $J_{xy} < 0$이면 방향이 다른 배열의 가중치가 커집니다. 외부장 $h_x$는 $x$의 자석을 바깥에서 한쪽으로 미는 힘입니다. 이 비유에서 두 이웃이 서로 맞추려는 세기가 $|J_{xy}|$이고, 맞추는지 엇갈리는지는 그 부호입니다.

확률의 직접적인 영향은 이웃 사이에만 있습니다. (2)를 보면, 다른 스핀을 모두 알 때 $x$의 스핀의 확률은 이웃의 스핀에만 달려 있습니다. 이웃들이 미는 힘 $J_{xy}\xi_y$를 외부장에 더한 것이 $b$입니다. (3)은 이것을 여러 점으로 넓힌 것입니다. $W$ 바깥의 스핀을 정해 두면, 바깥의 영향은 $W$의 점에 걸리는 외부장으로 바뀌고 안쪽은 다시 이징 모형입니다. 곧 경계에 스핀을 정해 놓는 일은 경계 가까이의 외부장을 바꾸는 일과 같습니다.

(5)는 이 모형을 다룰 때 $\langle \sigma_A \rangle$만 알면 된다는 것을 말합니다. 스핀 배열의 함수는 모두 $\sigma_A$들의 일차결합이기 때문입니다. (6)은 외부장을 한없이 키우면 그 점의 스핀이 $1$로 굳는다는 당연해 보이는 사실이고, 큰 상자의 모형에서 작은 상자의 모형을 얻을 때 씁니다.

역온도 $\beta$가 보이지 않는 것은 $J$와 $h$ 안에 이미 곱해 넣었기 때문입니다. 모든 변에서 $J_e = \beta$로 두면 흔히 말하는 역온도 $\beta$의 이징 모형입니다.

## 증명

:::idea
가중치는 지수함수이므로 지수를 나누어 더하면 가중치는 곱으로 나뉜다. (3)에서는 변을 $W$ 안, $W$ 밖, 걸친 것의 세 가지로 나눈다. (5)는 $\frac{1}{2}(1 + u_x \sigma_x)$가 $\sigma_x = u_x$이면 $1$이고 아니면 $0$이라는 것을 모든 $x \in F$에서 곱해 전개한 것이다.
:::

:::hint
(2)를 따로 증명하지 말고 (3)에서 $W = \{x\}$로 두어 보자. 꼭짓점이 하나인 그래프 위의 이징 모형은 무엇인가?
:::

:::hint
(6)에서는 가중치를 $\exp(t|W|)$로 나누어 보자. $W$에 스핀이 $-1$인 점이 있는 배열의 가중치는 어떻게 되는가?
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]], [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]], [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 번호를 "합의 (n)", "곱의 (n)", "지수의 (n)"으로 쓴다. $\{-1, 1\}^V$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 원소가 $2^{|V|}$개인 유한집합이고 공집합이 아니다. $w = w_{G;J,h}$의 값은 양수이므로 정의의 유한 깁스 분포가 있고, 그 값은 $\mu(\sigma) = w(\sigma)/Z$이다. 특히 모든 배열의 확률이 양수이므로, 공집합이 아닌 사건의 확률은 양수이고 진술의 조건부 확률은 모두 정해진다.

**(7)의 증명.** $A$는 $A \cap B$와 $A - B$의, $B$는 $A \cap B$와 $B - A$의 서로소인 합집합이므로 곱의 (6)의 (i)에 의해 $\sigma_A \sigma_B = (\sigma_{A \cap B})^2\,\sigma_{A - B}\,\sigma_{B - A}$이다. 곱의 (4)의 (i)에 의해 $(\sigma_{A \cap B})^2 = \prod_{x \in A \cap B} (\sigma_x)^2$이고 이것은 모든 인수가 $1$인 곱이므로 $1$이다. $A - B$와 $B - A$는 서로소이므로 나머지는 $\sigma_{A \triangle B}$이다. $B = A$이면 $A \mathbin{\triangle} A = \emptyset$이다.

합을 보자. $A = \emptyset$이면 모든 항이 $1$이므로 합은 $2^{|V|}$이다. $A \ne \emptyset$이면 $x \in A$를 하나 잡고, $\sigma$의 $x$에서의 값만 부호를 바꾸는 함수 $r$를 생각한다. $r$는 두 번 하면 처음으로 돌아오므로 $\{-1, 1\}^V$에서 자신으로의 전단사이고, 곱의 (6)의 (iii)에 의해 $r(\sigma)_A = -\sigma_A$이다. 합의 (3)에 의해 $\sum_\sigma \sigma_A = \sum_\sigma r(\sigma)_A = -\sum_\sigma \sigma_A$이므로 합은 $0$이다.

**(1)의 증명.** 변 $e$에서 $(-\sigma)_e = \sigma_e$이고 $(-h_x)\sigma_x = h_x(-\sigma_x)$이므로 $w_{J,-h}(\sigma) = w_{J,h}(-\sigma)$이다. $\sigma$를 $-\sigma$로 보내는 함수는 $\{-1, 1\}^V$에서 자신으로의 전단사이므로 합의 (3)에 의해 $Z_{J,-h} = Z_{J,h}$이고, 나누면 $\mu_{J,-h}(\sigma) = \mu_{J,h}(-\sigma)$이다. 곱의 (4)에 의해 $(-\sigma)_A = (-1)^{|A|}\sigma_A$이다. 다시 합의 (3)을 써서
$$
\begin{aligned}
\langle \sigma_A \rangle_{J,-h} &= \sum_\sigma \sigma_A\,\mu_{J,h}(-\sigma) \\
&= \sum_\sigma (-\sigma)_A\,\mu_{J,h}(\sigma) \\
&= (-1)^{|A|}\langle \sigma_A \rangle_{J,h}
\end{aligned}
$$
를 얻는다. $h = 0$이고 $|A|$가 홀수이면 $\langle \sigma_A \rangle_{J,0} = -\langle \sigma_A \rangle_{J,0}$이므로 $0$이다.

**(3)의 증명.** $\sigma = \tau \sqcup \xi$라 하자. 변 $e$는 $e \subseteq W$이거나, $e \subseteq V - W$이거나, $W$의 점 하나와 $V - W$의 점 하나로 이루어진다. 셋째 종류의 변은 $x \in W$, $y \in \Gamma_G(x) - W$인 쌍 $(x, y)$에 $\{x, y\}$를 대응시켜 하나씩 빠짐없이 얻는다. 합의 (6)과 (3)에 의해
$$
\begin{aligned}
&\sum_{e \in E} J_e\sigma_e + \sum_{x \in V} h_x\sigma_x \\
&= c(\xi) + \sum_{e \in E,\ e \subseteq W} J_e\tau_e \\
&\quad + \sum_{x \in W} \Bigl(h_x + \sum_{y \in \Gamma_G(x) - W} J_{xy}\xi_y\Bigr)\tau_x
\end{aligned}
$$
이다. 괄호 안은 $h^\xi_x$이다. 지수의 (1)에 의해 첫째 등식이 나온다. $\tau$를 $\tau \sqcup \xi$로 보내는 함수는 $\{-1, 1\}^W$에서 사건 $\{\sigma|_{V - W} = \xi\}$로의 전단사이므로, 조건부 확률은
$$
\begin{aligned}
&\frac{w(\tau \sqcup \xi)}{\sum_{\tau'} w(\tau' \sqcup \xi)} \\
&\quad = \frac{w_{G[W];J|_W,h^\xi}(\tau)}{\sum_{\tau'} w_{G[W];J|_W,h^\xi}(\tau')}
\end{aligned}
$$
이고, 오른쪽은 $\mu_{G[W];J|_W,h^\xi}(\tau)$이다. 합은 $\tau' \in \{-1, 1\}^W$ 위의 합이다.

**(2)의 증명.** (3)에서 $W = \{x\}$로 두자. $G[\{x\}]$에는 변이 없고([[graph|그래프]]의 (3)) $x \notin \Gamma_G(x)$이므로 $h^\xi_x = b$이다. 따라서 조건부 확률은 $\exp(b)/(\exp(b) + \exp(-b))$이다. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2)와 정의에 의해 이것은 $(\cosh b + \sinh b)/(2\cosh b) = \frac{1}{2}(1 + \tanh b)$이다.

**(4)의 증명.** (i) $e \in F$에서 $J_e\sigma_e = 0$이므로 합의 (5)의 (iii)에 의해 지수가 같고, 따라서 가중치가 같다.

(ii) (i)에 의해 $V_1$과 $V_2$를 잇는 변을 지워도 된다. 그러면 $w_{G;J,h}(\sigma)$의 지수는 $V_1$ 안의 항의 합과 $V_2$ 안의 항의 합을 더한 것이므로, 지수의 (1)에 의해 $\sigma = \sigma_1 \sqcup \sigma_2$에서 두 모형의 가중치의 곱이다. $(\sigma_1, \sigma_2)$를 $\sigma_1 \sqcup \sigma_2$로 보내는 전단사와 합의 (8)에 의해
$$
\begin{aligned}
&\sum_\sigma f_1(\sigma|_{V_1})\,f_2(\sigma|_{V_2})\,w_{G;J,h}(\sigma) \\
&\quad = (Z_1\langle f_1 \rangle_1)(Z_2\langle f_2 \rangle_2)
\end{aligned}
$$
이다. $f_1$, $f_2$의 값을 모두 $1$로 두면 $Z_{G;J,h} = Z_1Z_2$이고, 이것으로 나누면 기댓값의 등식이 나온다.

(iii) $V = \{x\}$이면 $Z = \exp(h_x) + \exp(-h_x) = 2\cosh h_x$이고 $\langle \sigma_x \rangle = 2\sinh h_x/(2\cosh h_x) = \tanh h_x$이다. $V \ne \{x\}$이면 $V_1 = \{x\}$, $V_2 = V - \{x\}$로 두고 (ii)를 쓴다. 기댓값은 $f_1(\sigma) = \sigma_x$, $f_2 = 1$로 두면 된다.

**(5)의 증명.** (i) [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (4)를 $g(x) = u_x\sigma_x$에 쓰면
$$
\begin{aligned}
&2^{-|F|}\sum_{A \subseteq F} u_A\sigma_A \\
&\quad = \prod_{x \in F} \tfrac{1}{2}(1 + u_x\sigma_x)
\end{aligned}
$$
이다. 인수는 $\sigma_x = u_x$이면 $1$이고 $\sigma_x = -u_x$이면 $0$이다. 따라서 곱은 모든 $x \in F$에서 $\sigma_x = u_x$이면 $1$이고 아니면 $0$이다($F = \emptyset$이면 양쪽이 $1$이다). 기댓값을 취하면 [[expectation|기댓값]]의 (4)와 [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해 둘째 등식이 나온다.

(ii) (i)의 지시함수로 $f(\sigma|_F) = \sum_{u} f(u)\,2^{-|F|}\sum_{A \subseteq F} u_A\sigma_A$이고, 두 합의 순서를 바꾸면(합의 (7)) 된다.

(iii) $F = V$로 두면 (i)의 앞 문장은 배열만의 등식이므로 아무 확률 질량 함수에서나 기댓값을 취할 수 있다. $\sigma = u$일 확률이 $\sigma_A$들의 기댓값으로 정해진다.

**(6)의 증명.** $n(\sigma) = |\{x \in W : \sigma_x = -1\}|$로 두면 $\sum_{x \in W} \sigma_x = |W| - 2n(\sigma)$이므로
$$
\begin{aligned}
&\exp(-t|W|)\,w_{J,h^t}(\sigma) \\
&\quad = w_{J,h}(\sigma)\exp(-2t\,n(\sigma))
\end{aligned}
$$
이다. $t$가 $\infty$로 갈 때 오른쪽은 $n(\sigma) = 0$이면 $w_{J,h}(\sigma)$로, $n(\sigma) \ge 1$이면 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 $0$으로 수렴한다. $\langle f \rangle_{J,h^t}$의 분자와 분모를 $\exp(-t|W|)$배 해도 값이 같으므로, [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (2)에 의해 $\langle f \rangle_{J,h^t}$는
$$
\frac{\sum_{\sigma \in Q} f(\sigma)\,w_{J,h}(\sigma)}{\sum_{\sigma \in Q} w_{J,h}(\sigma)}
$$
로 수렴한다. 여기서 $Q = \{\sigma : \sigma|_W = \mathbf{1}_W\}$이고 분모는 양수이다. $W = V$이면 $Q = \{\mathbf{1}_V\}$이므로 이 수는 $f(\mathbf{1}_V)$이다. $W \ne V$이면 (3)을 $W$ 대신 $V'$과 $\xi = \mathbf{1}_W$에 쓴다. $\Gamma_G(x) - V' = \Gamma_G(x) \cap W$이므로 거기의 외부장은 $h'$이고, 공통인 인수 $\exp(c(\xi))$가 약분되어 이 수는 $\langle f' \rangle_{G[V'];J|_{V'},h'}$이다.

**(8)의 증명.** $w_{J + sk, h + sg}(\sigma) = w_{J,h}(\sigma)\exp(sX(\sigma))$이다. 그러므로 앞의 두 주장은 [[log-partition-function|분배함수의 로그]]의 (1), (2)를 가중치 $w_{J,h}$와 함수 $X$, $f$에 쓴 것이다. 뒤의 주장을 보자. $\sigma$마다 $w_{J^n, h^n}(\sigma)$의 지수는 유한 합이므로 [[limit-of-sum-and-product|수열의 합과 곱의 극한]]에 의해 $w_{J,h}(\sigma)$의 지수로 수렴하고, $\exp$는 연속이므로 [[sequences-and-continuity|수열과 연속]]에 의해 $w_{J^n, h^n}(\sigma)$는 $w_{J,h}(\sigma)$로 수렴한다. 유한 합과, 극한이 $0$이 아닌 분모로 나눈 몫의 극한을 취하면 된다.
:::

## 예시와 반례

:::example[점 셋이 한 줄로 이어진 경우]
$V = \{1, 2, 3\}$, $E = \{\{1, 2\}, \{2, 3\}\}$, $J_{12} = J_{23} = \ln 2$, $h = 0$이라 합시다. 두 변의 스핀의 곱이 $a$, $b$이면 가중치는 $2^{a + b}$입니다. 배열 여덟 개 가운데 $a = b = 1$인 것이 둘, $a = -b$인 것이 넷, $a = b = -1$인 것이 둘이므로
$$
\begin{aligned}
Z &= 2 \cdot 4 + 4 \cdot 1 + 2 \cdot \tfrac{1}{4} \\
&= \tfrac{25}{2}
\end{aligned}
$$
입니다. $\sigma_1\sigma_3$은 두 곱을 곱한 것이므로 $\langle \sigma_1\sigma_3 \rangle = (8 - 4 + \tfrac{1}{2})/\tfrac{25}{2} = \tfrac{9}{25}$입니다. $1$과 $3$은 이웃이 아니지만 가운데 점을 거쳐 같은 쪽을 향하려 합니다.
:::

:::example[가운데 스핀을 정해 두면]
앞의 예에서 $\sigma_2 = 1$을 조건으로 두면 (3)에 의해 $1$과 $3$에는 변이 없고 외부장이 $\ln 2$씩 걸립니다. (4)의 (ii)에 의해 두 스핀은 독립이고, 각각 $1$일 확률은
$$
\tfrac{1}{2}(1 + \tanh \ln 2) = \tfrac{4}{5}
$$
입니다. $\tanh \ln 2 = (4 - 1)/(4 + 1) = \tfrac{3}{5}$이기 때문입니다. 조건을 두기 전의 $\langle \sigma_1\sigma_3 \rangle = \tfrac{9}{25}$는 $\tfrac{3}{5} \cdot \tfrac{3}{5}$과 같습니다.
:::

:::counterexample[외부장이 있으면 스핀 뒤집기로 분포가 달라지는 예]
점이 하나이고 $h_x = \ln 2$이면 $\mu(\sigma_x = 1) = \tfrac{4}{5}$이고 $\mu(\sigma_x = -1) = \tfrac{1}{5}$입니다. $\langle \sigma_x \rangle = \tfrac{3}{5} \ne 0$입니다. (1)의 마지막 문장에서 $h = 0$이라는 가정을 빼면 홀수 개의 스핀의 곱의 기댓값이 $0$이 아닐 수 있습니다.
:::

:::counterexample[스핀의 기댓값만으로는 분포가 정해지지 않는 예]
$V = \{1, 2\}$, $E = \{\{1, 2\}\}$, $h = 0$이면 $J_{12}$가 무엇이든 (1)에 의해 $\langle \sigma_1 \rangle = \langle \sigma_2 \rangle = 0$입니다. 그러나 $J_{12} = 0$이면 네 배열의 확률이 모두 $\tfrac{1}{4}$이고, $J_{12} = \ln 2$이면 두 스핀이 같은 배열의 확률이 $\tfrac{2}{5}$씩, 다른 배열의 확률이 $\tfrac{1}{10}$씩입니다. (5)의 (iii)에는 $A = \{1, 2\}$도 필요합니다.
:::

## 확인 질문

:::check[모든 $J_e = 0$이면 이징 모형은 무엇인가?]
(4)의 (i)로 변을 모두 지우고 (ii)를 되풀이하면, 스핀들은 서로 독립이고 $x$의 스핀이 $1$일 확률은 $\tfrac{1}{2}(1 + \tanh h_x)$입니다. $Z$는 $2\cosh h_x$를 모든 $x \in V$에서 곱한 것입니다. 여기에 $h = 0$이기도 하면 $\{-1, 1\}^V$ 위의 균등 분포입니다.
:::

:::check[(6)에서 $t$를 $-\infty$로 보내면 무엇이 되는가?]
$W$의 스핀이 모두 $-1$로 굳습니다. (1)로 모든 부호를 바꾸면 외부장 $-h^t$에서 $W$의 값이 $\infty$로 가는 경우가 되기 때문입니다. 따라서 남은 점 $x$의 외부장은 $h_x - \sum_{y \in \Gamma_G(x) \cap W} J_{xy}$가 됩니다.
:::

:::check[$x$에 이웃이 셋 있고 $J$가 모두 $1$이며 $h_x = 0$이다. 이웃의 스핀이 $1, 1, -1$일 때 $\sigma_x = 1$일 조건부 확률은?]
$b = 1 + 1 - 1 = 1$이므로 $\tfrac{1}{2}(1 + \tanh 1)$, 약 $0.881$입니다. $x$와 이웃이 아닌 점의 스핀은 몰라도 됩니다.
:::
