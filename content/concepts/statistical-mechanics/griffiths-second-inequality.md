---
title: 그리피스의 둘째 부등식
title_en: Griffiths' Second Inequality
aliases: [GKS 부등식, 그리피스–켈리–셔먼 부등식, 상관의 단조성, GKS inequality, Griffiths–Kelly–Sherman inequality, second Griffiths inequality]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "60E15"]
level: undergrad
summary: 상호작용이 모두 0 이상이면 스핀의 곱 두 개는 음의 상관을 갖지 않는다. 따라서 상호작용이나 외부장을 키우거나 변과 꼭짓점을 더하면 스핀의 곱의 기댓값은 줄지 않는다.
requires: [griffiths-first-inequality, ising-model-on-a-finite-graph, graph, subgraph, number-of-functions, sum-over-a-finite-set, product-of-finite-sums, product-over-a-finite-set-in-a-commutative-ring, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, laws-of-exponential-function, exponential-function, derivative-rules, chain-rule]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.3.1 소절, Corollary 1.7 (p.12), Exercise 8 (p.13); 4.2절, 식 (G2)와 그 아래의 문단 (p.42)"
    checked: original
    note: "출처는 외부장이 없고 모든 변의 상호작용이 같은 이징 모형에서 (1)의 부등식을 적는다. Exercise 8 은 무작위 덩어리 모형과의 결합으로 증명하라는 문제이고, 4.2절은 전류의 교환 보조정리로 증명한다. 이 항목의 증명은 배열 둘을 곱해 첫째 부등식으로 돌리는 것이라 두 증명과 다르고, 진술은 아무 꼭짓점 집합의 모임에 준 상호작용으로 넓힌 것이다. 두 스핀의 곱의 기댓값이 역온도에 대하여 줄지 않는다는 Corollary 1.7은 (2)의 특수한 경우이고, 출처는 무작위 덩어리 모형의 단조성에서 얻는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
유한집합 $V$, $\mathcal{C} \subseteq \mathscr{P}(V)$, 실수 $K_C$($C \in \mathcal{C}$)와 $w_K$, $Z_K$, $\langle f \rangle_K$, $\sigma_A$는 [[griffiths-first-inequality|그리피스의 첫째 부등식]]의 것이다. $L_C$($C \in \mathcal{C}$)도 실수이다. $A$, $B$는 $V$의 부분집합이다. 다음이 성립한다.

1. (그리피스의 둘째 부등식) 모든 $C \in \mathcal{C}$에서 $0 \le K_C$이면
   $$
   \langle \sigma_A \rangle_K \langle \sigma_B \rangle_K \le \langle \sigma_A\sigma_B \rangle_K
   $$
   이다.
2. (상호작용에 대한 단조성) 모든 $C \in \mathcal{C}$에서 $0 \le K_C \le L_C$이면 $\langle \sigma_A \rangle_K \le \langle \sigma_A \rangle_L$이다.
3. (미분계수) $K_C$의 부호와 상관없이, $C_0 \in \mathcal{C}$ 하나의 상호작용만 $K_{C_0} + t$로 바꾸고 나머지는 그대로 둔 것을 $K(t)$라 하면, 모든 $f : \{-1, 1\}^V \to \mathbb{R}$에서 $t$의 함수 $\langle f \rangle_{K(t)}$는 $\mathbb{R}$에서 미분가능하고 $t = 0$에서의 미분계수는
   $$
   \langle f\,\sigma_{C_0} \rangle_K - \langle f \rangle_K \langle \sigma_{C_0} \rangle_K
   $$
   이다. $f\,\sigma_{C_0}$은 $\sigma$에서의 값이 $f(\sigma)\sigma_{C_0}$인 함수이다.
4. (이징 모형) $G = (V, E)$가 [[graph|그래프]]이고 $J_e$, $J'_e$, $h_x$, $h'_x$가 실수라 하자.
   - (i) 모든 $e \in E$와 $x \in V$에서 $0 \le J_e \le J'_e$, $0 \le h_x \le h'_x$이면 $\langle \sigma_A \rangle_{G;J,h} \le \langle \sigma_A \rangle_{G;J',h'}$이다.
   - (ii) $H = (V_H, E_H)$가 $G$의 [[subgraph|부분그래프]]이고 모든 $J_e$와 $h_x$가 $0$ 이상이며 $A \subseteq V_H$이면
     $$
     \langle \sigma_A \rangle_{H;J,h} \le \langle \sigma_A \rangle_{G;J,h}
     $$
     이다. 왼쪽은 $J$와 $h$를 $E_H$와 $V_H$로 제한한 이징 모형의 것이다.
:::

:::english
Let $V$, $\mathcal{C} \subseteq \mathscr{P}(V)$, the real numbers $K_C$ ($C \in \mathcal{C}$), and $w_K$, $Z_K$, $\langle f \rangle_K$, $\sigma_A$ be as in Griffiths' first inequality, and let $L_C$ ($C \in \mathcal{C}$) be real numbers. Let $A, B \subseteq V$. The following hold.

1. (**Griffiths' second inequality**) If $K_C \ge 0$ for all $C \in \mathcal{C}$, then $\langle \sigma_A\sigma_B \rangle_K \ge \langle \sigma_A \rangle_K\langle \sigma_B \rangle_K$.
2. (Monotonicity in the couplings) If $0 \le K_C \le L_C$ for all $C \in \mathcal{C}$, then $\langle \sigma_A \rangle_K \le \langle \sigma_A \rangle_L$.
3. (Derivative) Whatever the signs of the $K_C$, let $K(t)$ be obtained by replacing the coupling of a single $C_0 \in \mathcal{C}$ by $K_{C_0} + t$. For every $f : \{-1, 1\}^V \to \mathbb{R}$ the function $\langle f \rangle_{K(t)}$ of $t$ is differentiable on $\mathbb{R}$, with derivative $\langle f\sigma_{C_0} \rangle_K - \langle f \rangle_K\langle \sigma_{C_0} \rangle_K$ at $t = 0$, where $f\sigma_{C_0}$ is the function with value $f(\sigma)\sigma_{C_0}$ at $\sigma$.
4. (Ising model) Let $G = (V, E)$ be a graph and let $J_e, J'_e, h_x, h'_x$ be real.
   - (i) If $0 \le J_e \le J'_e$ and $0 \le h_x \le h'_x$ for all $e \in E$, $x \in V$, then $\langle \sigma_A \rangle_{G;J,h} \le \langle \sigma_A \rangle_{G;J',h'}$.
   - (ii) If $H = (V_H, E_H)$ is a subgraph of $G$, all $J_e$ and $h_x$ are nonnegative, and $A \subseteq V_H$, then $\langle \sigma_A \rangle_{H;J,h} \le \langle \sigma_A \rangle_{G;J,h}$, where the left side refers to the restrictions of $J$ and $h$ to $E_H$ and $V_H$.
:::

## 직관

첫째 부등식은 돕기만 하는 힘이 스핀의 곱을 음수 쪽으로 기울이지 않는다고 말했습니다. 둘째 부등식은 그 힘을 더 키우면 스핀의 곱의 평균이 줄지 않는다고 말합니다. 변을 하나 더 잇거나 멀리 있는 꼭짓점을 붙여도 스핀의 곱의 평균은 줄지 않습니다. 무한한 격자를 상자로 채워 갈 때 상관이 한쪽으로만 움직인다는 것이 여기서 나옵니다.

(1)이 어떻게 (2)가 되는지는 이렇게 볼 수 있습니다. 상호작용을 키우는 것은 배열의 가중치에 $\exp((L_C - K_C)\sigma_C)$를 더 곱하는 것이고, 이것은 $1$과 $\sigma_C$에 $0$ 이상인 수를 곱해 더한 것입니다. $\sigma_A$와 $\sigma_B$가 음의 상관을 갖지 않으므로, $\sigma_B$가 $1$인 쪽에 무게를 더 실으면 $\sigma_A$의 평균도 줄지 않습니다. (3)의 식은 그 변화의 빠르기가 바로 두 양의 공분산이라는 것을 보여 줍니다.

(1)의 증명에서는 같은 모형을 두 벌 나란히 놓고, 둘째 배열을 "첫째 배열과 다른 자리가 어디인가"로 바꾸어 적습니다. 그러면 둘을 합친 상호작용이 여전히 $0$ 이상인 모형 하나로 보입니다.

## 증명

:::idea
서로 독립인 두 배열 $\sigma$, $\sigma'$으로 $\langle \sigma_A\sigma_B \rangle - \langle \sigma_A \rangle\langle \sigma_B \rangle$를 이중합으로 적고 $\sigma' = \sigma\rho$로 둔다. $\rho$를 고정하면 안쪽 합은 상호작용이 $K_C(1 + \rho_C) \ge 0$인 모형의 스핀의 곱이라 첫째 부등식이 적용된다.
:::

:::hint
$\sum_{\sigma, \sigma'}(\sigma_A\sigma_B - \sigma_A\sigma'_B)w_K(\sigma)w_K(\sigma')$이 무엇인지 계산해 보라.
:::

:::hint
(2)에서는 $\langle \sigma_A \rangle_L$을 $K$에 대한 두 기댓값의 비로 적고, $\exp$을 첫째 부등식의 증명처럼 펼쳐라.
:::

:::proof
아래에서 "첫째 부등식 (n)"은 [[griffiths-first-inequality|그리피스의 첫째 부등식]]의 번호이고, $\Omega = \{-1, 1\}^V$이다.

**(1)** $\sigma$, $\rho \in \Omega$에 대하여 점마다 곱한 배열 $\sigma\rho$를 생각한다. $(\sigma\rho)_C = \sigma_C\rho_C$이다. $\sigma$를 고정하면 $\rho$를 $\sigma\rho$로 보내는 함수는 두 번 하면 제자리로 돌아오므로 $\Omega$에서 자신으로의 전단사이다. 따라서 [[sum-over-a-finite-set|유한집합 위의 합]]의 (3), (7), (8)에 의해
$$
\begin{aligned}
&Z_K^2\bigl(\langle \sigma_A\sigma_B \rangle_K - \langle \sigma_A \rangle_K\langle \sigma_B \rangle_K\bigr) \\
&\quad = \sum_{\sigma, \sigma' \in \Omega} (\sigma_A\sigma_B - \sigma_A\sigma'_B) \\
&\qquad\qquad \cdot w_K(\sigma)\,w_K(\sigma') \\
&\quad = \sum_{\rho \in \Omega} (1 - \rho_B) \\
&\qquad\quad \cdot \sum_{\sigma \in \Omega} \sigma_A\sigma_B\,w_K(\sigma)\,w_K(\sigma\rho)
\end{aligned}
$$
이다. $w_K(\sigma)w_K(\sigma\rho) = \exp\bigl(\sum_C K_C(1 + \rho_C)\sigma_C\bigr)$이므로, $\rho$를 고정하고 $M_C = K_C(1 + \rho_C)$로 두면 안쪽 합은 첫째 부등식 (1)에 의해 $Z_M\langle \sigma_{A \triangle B} \rangle_M$이다. $\rho_C \in \{-1, 1\}$이므로 $0 \le M_C$이고, 첫째 부등식 (3)에 의해 안쪽 합은 $0$ 이상이다. $0 \le 1 - \rho_B$이므로 전체도 $0$ 이상이다. $0 < Z_K^2$으로 나눈다.

**(2)** $T_C = \tanh(L_C - K_C)$로 두면 $0 \le T_C$이다. $g(\sigma) = \prod_{C \in \mathcal{C}}(1 + T_C\sigma_C)$라 하자. 첫째 부등식의 증명과 같이 $\exp((L_C - K_C)\sigma_C) = \cosh(L_C - K_C)(1 + T_C\sigma_C)$이므로([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2)), $c = \prod_C \cosh(L_C - K_C)$에 대하여 $w_L(\sigma) = c\,g(\sigma)\,w_K(\sigma)$이다. $0 < c$이고 $0 < g(\sigma)$이므로
$$
\langle \sigma_A \rangle_L = \frac{\langle \sigma_A\,g \rangle_K}{\langle g \rangle_K}
$$
이고 분모는 양수이다. [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (4)와 첫째 부등식 (1)에 의해
$$
\begin{aligned}
g(\sigma) &= \sum_{\mathcal{D} \subseteq \mathcal{C}} T_{\mathcal{D}}\,\sigma_{o(\mathcal{D})}, \\
T_{\mathcal{D}} &= \prod_{D \in \mathcal{D}} T_D \ge 0
\end{aligned}
$$
이다. 따라서 (1)에 의해
$$
\begin{aligned}
\langle \sigma_A\,g \rangle_K &= \sum_{\mathcal{D} \subseteq \mathcal{C}} T_{\mathcal{D}}\,\langle \sigma_A\sigma_{o(\mathcal{D})} \rangle_K \\
&\ge \sum_{\mathcal{D} \subseteq \mathcal{C}} T_{\mathcal{D}}\,\langle \sigma_A \rangle_K\langle \sigma_{o(\mathcal{D})} \rangle_K \\
&= \langle \sigma_A \rangle_K\langle g \rangle_K
\end{aligned}
$$
이다. $\langle g \rangle_K$로 나누면 결론이다.

**(3)** $w_{K(t)}(\sigma) = \exp(t\sigma_{C_0})w_K(\sigma)$이다. $t$의 함수 $N(t) = \sum_\sigma f(\sigma)\exp(t\sigma_{C_0})w_K(\sigma)$와 $Z(t) = \sum_\sigma \exp(t\sigma_{C_0})w_K(\sigma)$는 지수함수의 유한 합이므로 [[exponential-function|지수함수]]의 도함수와 [[chain-rule|연쇄 법칙]], [[derivative-rules|미분의 계산 법칙]]에 의해 미분가능하고 $N'(0) = \sum_\sigma f(\sigma)\sigma_{C_0}w_K(\sigma)$, $Z'(0) = \sum_\sigma \sigma_{C_0}w_K(\sigma)$이다. $0 < Z(t)$이므로 몫 $N/Z$도 미분가능하고
$$
\begin{aligned}
&\Bigl(\frac{N}{Z}\Bigr)'(0) \\
&\quad = \frac{N'(0)}{Z(0)} - \frac{N(0)}{Z(0)} \cdot \frac{Z'(0)}{Z(0)}
\end{aligned}
$$
이다. 이것이 진술의 식이다.

**(4)** (i) 첫째 부등식 (4)의 $\mathcal{C}$와 $K$를 쓰면 (2)이다.

(ii) $J'_e$를 $e \in E_H$이면 $J_e$, 아니면 $0$으로 두고, $h'_x$를 $x \in V_H$이면 $h_x$, 아니면 $0$으로 두자. (i)에 의해 $\langle \sigma_A \rangle_{G;J',h'} \le \langle \sigma_A \rangle_{G;J,h}$이다. $J'$, $h'$에 대한 $\sigma$의 가중치는 $\sigma|_{V_H}$에만 달려 있고, 그 값은 $H$의 이징 모형의 가중치이다. 제한이 같은 $\sigma$는 $2^{|V - V_H|}$개씩 있다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)). $A \subseteq V_H$이므로 $\sigma_A$도 제한에만 달려 있다. 그래서 분자와 분모에 같은 수 $2^{|V - V_H|}$이 곱해져 $\langle \sigma_A \rangle_{G;J',h'} = \langle \sigma_A \rangle_{H;J,h}$이다.
:::

## 예시와 반례

:::example[꼭짓점 하나를 붙이기]
두 점 $1$, $2$만 있고 변의 상호작용이 $J \ge 0$, 외부장이 $0$이면 $\langle \sigma_1\sigma_2 \rangle = t$, $t = \tanh J$입니다. 점 $3$을 붙여 세 변의 상호작용을 모두 $J$로 하면 그 값은 첫째 부등식의 (2)에 의해 $(t + t^2)/(1 + t^3)$입니다. 차는
$$
\frac{t + t^2}{1 + t^3} - t = \frac{t^2(1 - t^2)}{1 + t^3}
$$
이고 $0 \le t < 1$이므로 $0$ 이상입니다. $J = 0$이면 차가 $0$이고 $J > 0$이면 양수입니다.
:::

:::counterexample[음수인 상호작용이 섞인 세 점]
세 점의 순환 그래프에서 변 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$의 상호작용의 쌍곡탄젠트를 $a$, $b$, $c$라 하면, 외부장이 없을 때 첫째 부등식의 (2)에 의해
$$
\langle \sigma_1\sigma_2 \rangle = \frac{a + bc}{1 + abc}
$$
입니다. $a = b = \frac{1}{2}$, $c = -\frac{1}{2}$이면 이 값은 $\frac{1}{4}\big/\frac{7}{8} = \frac{2}{7}$이고, $b$만 $0$으로 낮추면 $\frac{1}{2}$입니다. 변 $\{1, 3\}$의 상호작용을 키웠는데 $\langle \sigma_1\sigma_2 \rangle$는 줄었습니다. 스핀 $3$은 $2$와 다른 쪽을 보려 하므로, $1$과 $3$을 묶으면 $1$과 $2$가 멀어집니다.
:::

## 확인 질문

:::check[외부장이 0 이상일 때 스핀 하나의 기댓값은 얼마 이상인가?]
모든 $J_e$와 $h_x$가 $0$ 이상이면 $\langle \sigma_x \rangle_{G;J,h} \ge \tanh h_x$입니다. (4)의 (ii)에서 $H$를 점 $x$ 하나와 빈 변 집합으로 된 부분그래프로 잡으면, 왼쪽은 스핀 하나의 모형이고 그 기댓값은 $\tanh h_x$입니다.
:::

:::check[(1)에서 A = B로 두면 무엇을 말하는가?]
$\sigma_A\sigma_A = 1$이므로 $\langle \sigma_A \rangle_K^2 \le 1$입니다. $|\sigma_A| = 1$이라는 것에서 바로 나오는 사실입니다. $A = \emptyset$이면 양쪽이 $\langle \sigma_B \rangle_K$로 같습니다.
:::
