---
title: 이징 모형의 단조성과 경계 조건
title_en: Monotonicity and Boundary Conditions for the Ising Model
aliases: [경계 조건의 비교, 강자성 이징 모형의 FKG 부등식, 이징 모형의 단조성, comparison of boundary conditions, CBC, monotonicity in the external field]
kind: proposition
field: statistical-mechanics
msc: ["82B20", "60E15"]
level: undergrad
summary: 변의 상호작용이 0 이상인 이징 모형은 외부장의 부호와 상관없이 FKG 조건을 만족하고, 외부장이나 바깥 스핀을 키우면 증가함수의 기댓값이 줄지 않는다. 바깥이 모두 1 이거나 모두 −1 인 경계 조건이 양쪽 끝이며, 영역을 키우면 두 끝의 간격이 벌어지지 않는다.
requires: [ising-model-on-a-finite-graph, holley-inequality, fkg-inequality, four-functions-theorem, graph, subgraph, sum-over-a-finite-set, expectation, linearity-of-expectation, conditional-probability, hyperbolic-tangent-and-inverses, laws-of-exponential-function, absolute-value, maximum-of-finite-set, number-of-functions, adding-or-removing-an-element]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "4.1절의 끝, Exercise 32 (p.39); 1.3.1 소절, Theorem 1.6의 (CBC), (MON)과 식 (1.10) (pp.11–12); 1.3.2 소절, Proposition 1.8의 증명 (p.14); 1.3.3 소절, Theorem 1.12의 증명 (p.18)"
    checked: original
    note: "Exercise 32 는 이징 모형이 스핀 배열의 순서에 대하여 (CBC)와 (FKG)를 만족함을 보이라는 문제이다. 증명은 출처에 적혀 있지 않다. (CBC), (MON), (1.10)은 무작위 덩어리 모형에 대한 것이고, (3)은 (1.10)을 이징 모형으로 옮긴 꼴이다. 영역을 키우는 (4)의 비교는 Proposition 1.8의 증명에서 영역 마르코프 성질과 (CBC)를 함께 쓰는 단계에, 기댓값의 차를 자리마다의 차의 합으로 누르는 (5)는 Theorem 1.12의 증명에서 증가사건의 확률의 차를 변마다의 차의 합으로 누르는 단계에 대응한다. 이 항목은 바깥 스핀에 값 0 도 허락한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이고 $\mu_{G;J,h}$, $\langle f \rangle_{G;J,h}$는 [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 것이다. $J_e$($e \in E$)와 $h_x$($x \in V$)는 실수이고 **모든 $J_e$는 $0$ 이상**이다. $h_x$의 부호에는 조건이 없다. $\{-1, 1\}^V$의 순서와 $\wedge$, $\vee$는 $D = \{-1, 1\}$로 둔 [[four-functions-theorem|네 함수 정리]]의 (3)의 것이고, 증가함수와 $\sigma^{x+}$, $\sigma^{x-}$는 [[holley-inequality|홀리 부등식]]의 것이다.

**경계 조건.** $W$가 $V$의 공집합이 아닌 부분집합이고 $\eta : V - W \to \{-1, 0, 1\}$이 함수일 때, $x \in W$에서
$$
h^{\eta}_x = h_x + \sum_{y \in \Gamma_G(x) - W} J_{xy}\,\eta_y
$$
로 두고, [[subgraph|유도 부분그래프]] $G[W]$의 이징 모형의 기댓값 $\langle f \rangle_{G[W];J|_W,h^{\eta}}$을 $\langle f \rangle^{\eta}_W$로 쓴다. $\eta$를 $W$의 **경계 조건**(boundary condition)이라 한다. $\eta$의 값이 모두 $0$, 모두 $1$, 모두 $-1$인 경계 조건을 **자유**, **플러스**, **마이너스 경계 조건**이라 하고 위첨자 $\mathrm{f}$, $+$, $-$로 쓴다. $W = V$이면 $\eta$는 빈 함수이고 $h^{\eta} = h$이다.

$F \subseteq V$이고 $f$가 $\{-1, 1\}^F$ 위의 함수이면, $F \subseteq W$인 $W$에서 $f$를 $\sigma$에서의 값이 $f(\sigma|_F)$인 $\{-1, 1\}^W$ 위의 함수로도 본다. $f$가 $\{-1, 1\}^F$에서 증가함수이면 이 함수도 증가함수이다.

다음이 성립한다.

1. (FKG 조건) $\mu_{G;J,h}$는 [[fkg-inequality|FKG 부등식]]의 FKG 조건을 만족한다. 따라서 $f$, $g$가 증가함수이면
   $$
   \langle f \rangle_{G;J,h}\,\langle g \rangle_{G;J,h} \le \langle fg \rangle_{G;J,h}
   $$
   이다.
2. (외부장에 대한 단조성) 모든 $x \in V$에서 $h_x \le h'_x$이고 $f$가 증가함수이면 $\langle f \rangle_{G;J,h} \le \langle f \rangle_{G;J,h'}$이다.
3. (경계 조건의 비교) $\eta$, $\eta'$이 $W$의 경계 조건이고 모든 $y \in V - W$에서 $\eta_y \le \eta'_y$이면, $\{-1, 1\}^W$ 위의 모든 증가함수 $f$에서 $\langle f \rangle^{\eta}_W \le \langle f \rangle^{\eta'}_W$이다. 특히 모든 경계 조건 $\eta$에서
   $$
   \langle f \rangle^{-}_W \le \langle f \rangle^{\eta}_W \le \langle f \rangle^{+}_W
   $$
   이다.
4. (영역의 비교) $W \subseteq W' \subseteq V$이고 $W \ne \emptyset$이며 $\eta$가 $W'$의 경계 조건이라 하자. $\{-1, 1\}^W$ 위의 모든 증가함수 $f$에서
   $$
   \langle f \rangle^{-}_W \le \langle f \rangle^{\eta}_{W'} \le \langle f \rangle^{+}_W
   $$
   이다. 특히 $\langle f \rangle^{+}_{W'} \le \langle f \rangle^{+}_W$이고 $\langle f \rangle^{-}_W \le \langle f \rangle^{-}_{W'}$이다.
5. (증가함수로 누르기) $F$가 유한집합이고 $f : \{-1, 1\}^F \to \mathbb{R}$이며, 실수 $c$가 모든 $x \in F$와 $\sigma \in \{-1, 1\}^F$에서 $|f(\sigma^{x+}) - f(\sigma^{x-})| \le 2c$를 만족한다고 하자. 그러면 $\sigma$에서의 값이
   $$
   \begin{aligned}
   &c\sum_{x \in F} \sigma_x + f(\sigma), \\
   &c\sum_{x \in F} \sigma_x - f(\sigma)
   \end{aligned}
   $$
   인 두 함수는 증가함수이다. 따라서 $\mathbb{E}_1$, $\mathbb{E}_2$가 $\{-1, 1\}^F$ 위의 두 확률 질량 함수의 [[expectation|기댓값]]이고 모든 증가함수 $g$에서 $\mathbb{E}_1(g) \le \mathbb{E}_2(g)$이면
   $$
   \begin{aligned}
   &|\mathbb{E}_2(f) - \mathbb{E}_1(f)| \\
   &\quad \le c\sum_{x \in F}\bigl(\mathbb{E}_2(\sigma_x) - \mathbb{E}_1(\sigma_x)\bigr)
   \end{aligned}
   $$
   이다. 여기서 $\sigma_x$는 $\sigma$에서의 값이 $\sigma_x$인 함수이다. $f = \sigma_A$($A \subseteq F$)에는 $c = 1$을 쓸 수 있다.
:::

:::english
Let $G = (V, E)$ be a graph and consider the Ising model with real couplings $J_e \ge 0$ ($e \in E$) and real fields $h_x$ ($x \in V$) of arbitrary sign. Order $\{-1, 1\}^V$ pointwise.

For a nonempty $W \subseteq V$ and a function $\eta : V - W \to \{-1, 0, 1\}$, put $h^\eta_x = h_x + \sum_{y \in \Gamma_G(x) - W} J_{xy}\eta_y$ for $x \in W$ and write $\langle f \rangle^\eta_W = \langle f \rangle_{G[W];J|_W,h^\eta}$. We call $\eta$ a **boundary condition** for $W$. If the values of $\eta$ are all $0$, all $1$ or all $-1$ it is the **free**, **plus** or **minus boundary condition**, denoted by the superscripts $\mathrm{f}$, $+$, $-$. If $W = V$, then $\eta$ is the empty function and $h^\eta = h$. A function $f$ on $\{-1, 1\}^F$ with $F \subseteq W$ is also regarded as the function $f(\sigma|_F)$ on $\{-1, 1\}^W$; if $f$ is increasing on $\{-1,1\}^F$, so is this function. The following hold.

1. (FKG lattice condition) $\mu_{G;J,h}$ satisfies the FKG lattice condition. Hence $\langle fg \rangle_{G;J,h} \ge \langle f \rangle_{G;J,h}\langle g \rangle_{G;J,h}$ for increasing $f, g$.
2. (Monotonicity in the field) If $h_x \le h'_x$ for all $x \in V$ and $f$ is increasing, then $\langle f \rangle_{G;J,h} \le \langle f \rangle_{G;J,h'}$.
3. (Comparison of boundary conditions) If $\eta, \eta'$ are boundary conditions for $W$ with $\eta_y \le \eta'_y$ for all $y \in V - W$, then $\langle f \rangle^\eta_W \le \langle f \rangle^{\eta'}_W$ for every increasing $f$ on $\{-1, 1\}^W$. In particular $\langle f \rangle^-_W \le \langle f \rangle^\eta_W \le \langle f \rangle^+_W$ for every boundary condition $\eta$.
4. (Comparison of regions) Let $W \subseteq W' \subseteq V$, $W \ne \emptyset$, and let $\eta$ be a boundary condition for $W'$. For every increasing $f$ on $\{-1, 1\}^W$, $\langle f \rangle^-_W \le \langle f \rangle^\eta_{W'} \le \langle f \rangle^+_W$. In particular $\langle f \rangle^+_{W'} \le \langle f \rangle^+_W$ and $\langle f \rangle^-_W \le \langle f \rangle^-_{W'}$.
5. (Domination by an increasing function) Let $F$ be a finite set, $f : \{-1, 1\}^F \to \mathbb{R}$, and let $c$ be a real number with $|f(\sigma^{x+}) - f(\sigma^{x-})| \le 2c$ for all $x \in F$, $\sigma \in \{-1, 1\}^F$. Then the two functions $c\sum_{x \in F}\sigma_x \pm f(\sigma)$ are increasing. Hence if $\mathbb{E}_1, \mathbb{E}_2$ are the expectations of two probability mass functions on $\{-1, 1\}^F$ with $\mathbb{E}_1(g) \le \mathbb{E}_2(g)$ for all increasing $g$, then $|\mathbb{E}_2(f) - \mathbb{E}_1(f)| \le c\sum_{x \in F}(\mathbb{E}_2(\sigma_x) - \mathbb{E}_1(\sigma_x))$, where $\sigma_x$ is the function with value $\sigma_x$ at $\sigma$. For $f = \sigma_A$ ($A \subseteq F$) one may take $c = 1$.
:::

## 직관

상호작용이 $0$ 이상이면 이웃한 스핀은 서로를 닮으려 합니다. 그래서 어디선가 스핀을 위로 미는 힘이 생기면 그 영향은 퍼지더라도 방향이 뒤집히지 않습니다. (2)는 외부장으로, (3)은 바깥 스핀으로 미는 경우입니다. 바깥이 모두 $1$이면 가장 세게 위로, 모두 $-1$이면 가장 세게 아래로 미는 것이라 다른 경계 조건은 모두 그 사이에 놓입니다.

(4)는 영역을 키우면 바깥의 영향이 멀어진다는 말입니다. $W$의 바로 바깥에 스핀 $1$을 붙여 두면, 더 큰 $W'$의 바깥을 어떻게 정하더라도 그보다 약하게 밀지는 않습니다. 그래서 플러스 경계 조건의 기댓값은 영역을 키울수록 내려오고 마이너스 경계 조건의 기댓값은 올라갑니다. 둘이 만나는지 아닌지가 상전이의 물음입니다.

그리피스의 부등식과 견주면, 거기서는 스핀의 곱을 다루고 외부장이 $0$ 이상이어야 했습니다. 여기서는 증가함수를 다루고 외부장의 부호를 묻지 않습니다. 스핀의 곱 $\sigma_x\sigma_y$는 증가함수가 아니므로 두 도구는 서로를 대신하지 못합니다. (5)는 증가함수가 아닌 함수도 스핀의 합을 넉넉히 더하면 증가함수가 된다는 것으로 그 틈을 메웁니다.

## 증명

:::idea
한 스핀의 조건부 확률은 $\frac{1}{2}(1 + \tanh(\text{외부장} + \text{이웃의 합}))$이고, $0 \le J$이면 외부장과 이웃의 스핀에 대하여 증가한다. 그래서 홀리 부등식의 한 자리의 조건이 성립한다. 영역의 비교는 $W' - W$의 스핀을 조건으로 걸어 경계 조건의 비교로 돌린다.
:::

:::hint
두 자리의 조건에서 $\sigma_s$와 $\sigma_t$ 가운데 하나만 든 항은 양쪽에서 똑같이 나타난다.
:::

:::hint
(4)에서 $W' - W$의 스핀이 $\xi$라는 조건을 걸면 $W$에는 경계 조건이 $\eta$와 $\xi$를 이은 이징 모형이 남는다.
:::

:::proof
아래에서 "이징 (n)"은 [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 번호이다.

**(1)** 가중치 $w(\sigma) = \exp\bigl(\sum_{\{x, y\} \in E} J_{xy}\sigma_x\sigma_y + \sum_x h_x\sigma_x\bigr)$는 양수이다. FKG 부등식의 (3)의 부등식을 확인한다. $s \ne t$이고 $\sigma$를 정했을 때, 지수를 네 배열 $(\sigma^{s\pm})^{t\pm}$에서 견준다. $\sigma_s$와 $\sigma_t$가 둘 다 들지 않은 항, 하나만 든 항의 합은 $\alpha + \beta\sigma_s + \gamma\sigma_t$ 꼴이고($\alpha$, $\beta$, $\gamma$는 나머지 스핀으로 정해진다), 이 값을 $(1, 1)$과 $(-1, -1)$에서 더한 것과 $(1, -1)$과 $(-1, 1)$에서 더한 것은 둘 다 $2\alpha$이다. 둘이 다 든 항은 $\{s, t\} \in E$일 때의 $J_{st}\sigma_s\sigma_t$뿐이고, 두 합은 $2J_{st}$와 $-2J_{st}$이다. $0 \le J_{st}$이므로 부등식이 성립한다. $\{s, t\} \notin E$이면 등호가 성립한다. 따라서 $w$와 그 상수배 $\mu_{G;J,h}$는 FKG 조건을 만족하고, 뒤의 부등식은 FKG 부등식의 (1)이다.

**(2)** $\mu_1 = \mu_{G;J,h}$, $\mu_2 = \mu_{G;J,h'}$이라 하자. 이징 (2)에 의해, $x$ 밖의 스핀이 $\sigma$와 같을 때 $x$의 스핀이 $1$일 조건부 확률은
$$
\begin{aligned}
q_1(x, \sigma) &= \tfrac{1}{2}(1 + \tanh b), \\
b &= h_x + \sum_{y \in \Gamma_G(x)} J_{xy}\sigma_y
\end{aligned}
$$
이고, $q_2$는 $h_x$를 $h'_x$로 바꾼 것이다. $\sigma \le \sigma'$이면 $0 \le J_{xy}$이므로 $h_x + \sum_y J_{xy}\sigma_y \le h'_x + \sum_y J_{xy}\sigma'_y$이고, $\tanh$가 순증가이므로([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (3)) $q_1(x, \sigma) \le q_2(x, \sigma')$이다. 확률이 모두 양수이므로 홀리 부등식의 (2), (1)에서 결론이 나온다.

**(3)** $0 \le J$이므로 모든 $x \in W$에서 $h^{\eta}_x \le h^{\eta'}_x$이다. 그래프 $G[W]$에 (2)를 쓴다. 모든 $\eta$는 값이 $-1$ 이상 $1$ 이하이다.

**(4)** $U = W' - W$라 하자. $U = \emptyset$이면 (3)이다. $U \ne \emptyset$이라 하고 $\nu = \mu_{G[W'];J|_{W'},h^{\eta}}$이라 하자. $\xi \in \{-1, 1\}^U$에 대하여 사건 $\{\sigma|_U = \xi\}$의 $\nu$-확률을 $p(\xi)$라 하면 $0 < p(\xi)$이고 $\sum_\xi p(\xi) = 1$이다. 이징 (3)을 $G[W']$에 쓰면, 이 사건이 주어졌을 때 $\sigma|_W$의 분포는 $G[W]$ 위의 이징 모형이고 $x \in W$에서의 외부장은
$$
\begin{aligned}
&h^{\eta}_x + \sum_{y \in \Gamma_G(x) \cap U} J_{xy}\,\xi_y \\
&\quad = h_x + \sum_{y \in \Gamma_G(x) - W} J_{xy}\,\zeta_y
\end{aligned}
$$
이다. $\zeta$는 $U$에서 $\xi$, $V - W'$에서 $\eta$와 같은 $W$의 경계 조건이다. $G[W']$의 $W$가 유도하는 부분그래프가 $G[W]$라는 것은 [[subgraph|부분그래프]]의 (3)이다. $f$는 $\sigma|_W$로 정해지므로, 합을 $\sigma|_U$의 값에 따라 나누면([[sum-over-a-finite-set|유한집합 위의 합]]의 (6))
$$
\langle f \rangle^{\eta}_{W'} = \sum_{\xi \in \{-1, 1\}^U} p(\xi)\,\langle f \rangle^{\zeta}_W
$$
이다. (3)에 의해 $\langle f \rangle^{\zeta}_W$는 모두 $\langle f \rangle^{-}_W$ 이상 $\langle f \rangle^{+}_W$ 이하이고, $p(\xi)$의 합이 $1$이므로 결론이 나온다.

**(5)** $\sigma \le \sigma'$이면 $\sigma$에서 값이 $-1$이고 $\sigma'$에서 $1$인 자리를 하나씩 올려 $\sigma'$에 이를 수 있다. $x$ 하나를 올릴 때 $c\sum_x \sigma_x$는 $2c$만큼 늘고 $f$는 많아야 $2c$만큼 변하므로, 두 함수는 줄지 않는다. 두 함수에 가정을 쓰면 [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해
$$
\begin{aligned}
0 &\le c\sum_{x \in F}\bigl(\mathbb{E}_2(\sigma_x) - \mathbb{E}_1(\sigma_x)\bigr) \\
&\quad \pm \bigl(\mathbb{E}_2(f) - \mathbb{E}_1(f)\bigr)
\end{aligned}
$$
이다. 이것이 결론이다. $f = \sigma_A$이면 $|\sigma_A| = 1$이므로 $|f(\sigma^{x+}) - f(\sigma^{x-})| \le 2$이다.
:::

## 예시와 반례

:::example[점 하나와 바깥의 두 이웃]
$V = \{1, 2, 3\}$, $E = \{\{1, 2\}, \{2, 3\}\}$이고 상호작용이 모두 $J \ge 0$, 외부장이 $0$이며 $W = \{2\}$라 합시다. 경계 조건 $\eta$에서 점 $2$의 외부장은 $J(\eta_1 + \eta_3)$이므로 $\langle \sigma_2 \rangle^{\eta}_W = \tanh\bigl(J(\eta_1 + \eta_3)\bigr)$입니다. 플러스에서는 $\tanh(2J)$, 자유에서는 $0$, 마이너스에서는 $-\tanh(2J)$입니다. $\eta_1 = 1$, $\eta_3 = -1$이면 자유 경계 조건과 같은 $0$입니다.
:::

:::counterexample[스핀의 곱은 경계 조건에 대하여 단조가 아니다]
$V = \{1, 2, 3\}$이고 변이 $\{1, 3\}$, $\{2, 3\}$, $W = \{1, 2\}$, 상호작용이 모두 $1$, 외부장이 $0$이라 합시다. $G[W]$에는 변이 없으므로 두 스핀은 독립이고, $\langle \sigma_1\sigma_2 \rangle^{\eta}_W = (\tanh \eta_3)^2$입니다. $\eta_3$을 $-1$, $0$, $1$로 키우면 이 값은 $(\tanh 1)^2$, $0$, $(\tanh 1)^2$이 됩니다. $\sigma_1\sigma_2$는 증가함수가 아니어서 (3)이 말하는 대상이 아닙니다.
:::

:::counterexample[상호작용이 음수인 변]
$V = \{1, 2\}$, $W = \{1\}$이고 변 $\{1, 2\}$의 상호작용이 $-1$, 외부장이 $0$이면 $\langle \sigma_1 \rangle^{+}_W = \tanh(-1) < 0 < \tanh 1 = \langle \sigma_1 \rangle^{-}_W$입니다. $0 \le J_e$라는 가정이 빠지면 (3)의 부등식이 뒤집힐 수 있습니다.
:::

## 확인 질문

:::check[플러스 경계 조건과 마이너스 경계 조건의 스핀 기댓값이 같으면 다른 경계 조건에서는 어떻게 되는가?]
모든 $x \in W$에서 $\langle \sigma_x \rangle^{+}_W = \langle \sigma_x \rangle^{-}_W$라 합시다. (3)에 의해 (5)의 가정이 $\mathbb{E}_1 = \langle \cdot \rangle^{-}_W$, $\mathbb{E}_2 = \langle \cdot \rangle^{+}_W$로 성립하고, 오른쪽이 $0$이므로 $\{-1, 1\}^W$ 위의 모든 함수의 두 기댓값이 같습니다. 증가함수의 $\langle f \rangle^{\eta}_W$는 둘 사이에 놓이므로 역시 같은 값입니다. 유한한 $W$에서는 $W$와 바깥을 잇는 변의 상호작용이 모두 $0$일 때 이런 일이 일어납니다.
:::

:::check[f가 σ(1) 하나만의 함수이고 증가함수가 아니면 (5)는 무엇이 되는가?]
$F = \{1\}$이면 $f(\sigma) = \alpha + \beta\sigma_1$ 꼴이고 $f(\sigma^{1+}) - f(\sigma^{1-}) = 2\beta$이므로 $c = |\beta|$를 쓸 수 있습니다. 결론은 $|\mathbb{E}_2(f) - \mathbb{E}_1(f)| \le |\beta|(\mathbb{E}_2(\sigma_1) - \mathbb{E}_1(\sigma_1))$이고 실제로 등호입니다.
:::
