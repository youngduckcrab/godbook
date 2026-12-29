---
title: 연속형의 충분통계량
title_en: Sufficiency with Densities
aliases: [연속형 충분통계량, 보충 좌표, 공통 조건부 밀도, 연속형의 인수분해, sufficiency for continuous models, sufficient statistic with densities]
kind: theorem
field: statistics
msc: ["62B05"]
level: undergrad
summary: 연속형 통계모형에서 통계량에 좌표를 더해 변수 바꾸기를 만들 수 있을 때, 나머지 좌표의 조건부 밀도가 모수에 따라 달라지지 않는 것으로 충분함을 정한다. 이 뜻이 더한 좌표를 고르는 방법에 따르지 않음을 보이고, 밀도의 인수분해로 충분함을 알아내는 조건을 증명한다. 지수분포에서 뽑은 표본의 합이 충분하고, 합에 대한 비율들과 독립임을 셈한다.
requires: [statistical-model, sufficient-statistic, factorization-theorem, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, decreasing-limits-of-integrals, probability-density-on-an-open-set, density-of-a-statistic, independence-and-samples-with-densities, continuously-differentiable-map, continuously-differentiable-rules, invertible-linear-maps, jacobian-matrix, block-triangular-determinant, determinant, determinant-of-triangular-matrix, determinant-and-invertibility, gamma-function, gamma-functional-equation, factorial-from-zero]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "9.1절 Definitions, Definition 9.1 (p.70); 9.2절, Theorem 9.5 와 그 증명 (p.70–71); 4.3절, Example 4.17 (p.28); 10.7절, Exercise 10.4 (p.82)"
    checked: original
    note: "Definition 9.1 은 조건부 분포가 모수와 상관없는 것으로 충분통계량을 정하고, Theorem 9.5 의 인수분해 정리는 이산형만 증명한다. 연속형은 다른 문헌을 가리킨다. 이 항목은 측도론을 쓰지 않으려고 연속형의 충분함을 통계량에 좌표를 더해 변수를 바꿀 수 있는 경우로 좁혀 다시 정하고, 그 범위에서 인수분해 정리의 두 방향을 증명한다. Example 4.17(p.28)은 독립인 두 감마 확률변수의 합과 비율이 독립이라는 것이고, Exercise 10.4(p.82)는 지수표본에서 합 T 와 (X₁/T, …, Xₙ/T) 가 독립이라는 것을 바수의 정리로 보이게 한다. (5)는 같은 사실을 보충 좌표로 얻는다."
  - ref: kolesar-eco517-lecture-notes
    loc: "4강 1절, Definition 1 (p.1), Example 2 (p.2–3)"
    checked: original
    note: "Definition 1 은 조건부 분포로 정한 충분통계량이고, Example 2 는 정규표본에서 통계량이 주어졌을 때의 조건부 분포에 모수가 없음을 본다. 이 항목의 공통 조건부 밀도가 그 조건부 분포의 자리에 있다. 이 항목의 예는 지수분포이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 연속형, 모수 집합 $\Theta$, 표본공간 $\mathcal{X}$, 통계량, $P_\theta$, 표본의 모형은 [[statistical-model|통계모형과 통계량]]의 것이다. 상자마다 적분가능, 절대적분가능, $\int_U f$는 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, 이어 붙인 벡터 $t \frown y$와 $V_1 \frown V_2$, 단면 $f_t$, 단면 조건은 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 것이다. 밀도와 "같은 확률을 주는 밀도"는 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이고, 통계량의 밀도는 [[density-of-a-statistic|연속인 통계량의 밀도]]의 것이다. 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이고, 전미분의 가역은 [[invertible-linear-maps|가역 선형사상]]의 것이며, 행렬식 $\det$는 [[determinant|행렬식]]의 것이다. 계승 $n!$은 [[factorial-from-zero|0부터의 계승]]의 것이다. 실수의 열린집합은 $\mathbb{R}^1$의 열린집합으로 읽는다. $k$와 $l$은 자연수이고, $(p_\theta)$는 표본공간 $\mathcal{X}$가 $\mathbb{R}^{k+l}$의 열린집합인 연속형 통계모형이다.

**보충 좌표.** $V_1 \subseteq \mathbb{R}^k$와 $V_2 \subseteq \mathbb{R}^l$이 공집합이 아닌 열린집합이고 $T : \mathcal{X} \to V_1$, $Y : \mathcal{X} \to V_2$가 통계량이라 하자. $x$를 $T(x) \frown Y(x)$로 보내는 사상을 $G$라 할 때, $G$가 연속미분가능하고 $\mathcal{X}$에서 $V_1 \frown V_2$로의 전단사이며 모든 점에서 전미분이 가역이면 $Y$를 $T$의 **보충 좌표**(complementary coordinates)라 한다. 이때
$$
\begin{aligned}
J_G(x) &= |\det [DG(x)]|, \\
J(z) &= |\det [D(G^{-1})(z)]|
\end{aligned}
$$
로 쓴다($x \in \mathcal{X}$, $z \in V_1 \frown V_2$). [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 첫머리에 의해 $G^{-1}$도 연속미분가능하고 전미분이 가역이며 $J(G(x))\,J_G(x) = 1$이다. 보충 좌표는 없을 수도 있고 여럿일 수도 있다.

**공통 조건부 밀도와 충분함.** $Y$가 $T$의 보충 좌표라 하자. 함수 $\kappa : V_1 \frown V_2 \to [0, \infty)$가 다음을 만족할 때 $\kappa$를 $(T, Y)$의 **공통 조건부 밀도**라 한다.

- $\kappa$는 $V_1 \frown V_2$에서 상자마다 적분가능하고, 모든 $t \in V_1$에서 단면 $\kappa_t$는 $V_2$에서 상자마다 적분가능하며 $\int_{V_2} \kappa(t \frown y)\,dy = 1$이다.
- 모든 $\theta \in \Theta$에 대하여 $V_1$ 위의 밀도 $q_\theta$가 있어, $t \frown y$에서의 값이 $q_\theta(t)\,\kappa(t \frown y)$인 함수가 $p_\theta$에 관한 $G$의 밀도이다.

$\kappa$는 $\theta$와 상관없는 함수 하나이고 $q_\theta$는 $\theta$에 따라 달라도 된다. $(T, Y)$의 공통 조건부 밀도가 있을 때 $T$가 ($Y$에 관해) **충분하다**고 한다. 이 정의는 보충 좌표가 있는 $T$에만 쓴다. 이산형의 [[sufficient-statistic|충분통계량]]과 다른 정의이고, 보충 좌표가 없는 $T$가 충분한지는 이 항목에서 정하지 않는다.

다음이 성립한다. $Y$는 $T$의 보충 좌표이고 $G$, $J_G$, $J$는 위와 같다.

1. ($q_\theta$와 $\kappa$는 얼마나 정해지는가) $\kappa$가 $(T, Y)$의 공통 조건부 밀도라 하자.
   - (i) 정의의 $q_\theta$는 $T$의 밀도이다. 거꾸로 $q'_\theta$가 $T$의 밀도이면 $q'_\theta(t)\,\kappa(t \frown y)$도 $G$의 밀도이다.
   - (ii) 모든 $\theta$에서 $p_\theta$를 같은 확률을 주는 밀도로 바꾸어도 $\kappa$는 $(T, Y)$의 공통 조건부 밀도이다.
   - (iii) $\kappa'$도 $(T, Y)$의 공통 조건부 밀도이고 $z = t \frown y$에서 $\kappa$와 $\kappa'$이 모두 연속이라 하자. $t$에서 연속이고 $q_\theta(t) > 0$인 $T$의 밀도 $q_\theta$가 있는 $\theta$가 하나라도 있으면 $\kappa(z) = \kappa'(z)$이다.
2. (인수분해에서 충분함으로) 함수 $g : \Theta \times V_1 \to [0, \infty)$와 $h : \mathcal{X} \to [0, \infty)$가 모든 $\theta$와 $x$에서
   $$
   p_\theta(x) = g(\theta, T(x))\,h(x)
   $$
   를 만족하고, 모든 $\theta$에서 $g(\theta, \cdot)$는 $V_1$에서, $h$는 $\mathcal{X}$에서 상자마다 적분가능하다고 하자. $\tilde{h}(z) = h(G^{-1}(z))\,J(z)$로 두고 다음을 가정한다. $\tilde{h}$는 단면 조건을 만족하고, $c(t) = \int_{V_2} \tilde{h}(t \frown y)\,dy$는 모든 $t \in V_1$에서 양수이며, $1/c$은 $V_1$에서 상자마다 적분가능하다($c$가 연속이면 그렇다). 그러면
   $$
   \kappa(t \frown y) = \frac{\tilde{h}(t \frown y)}{c(t)}
   $$
   는 $(T, Y)$의 공통 조건부 밀도이고 $T$는 충분하며, $t$에서의 값이 $g(\theta, t)\,c(t)$인 함수는 $T$의 밀도이다.
3. (충분함에서 인수분해로) $\kappa$가 $(T, Y)$의 공통 조건부 밀도이고 $q_\theta$가 정의의 밀도이면,
   $$
   \begin{aligned}
   p'_\theta(x) = {}&q_\theta(T(x)) \\
   &\cdot \kappa(G(x))\,J_G(x)
   \end{aligned}
   $$
   는 $\mathcal{X}$ 위의 밀도이고 $p_\theta$와 같은 확률을 준다. 곧 $p_\theta$를 같은 확률을 주는 밀도로 바꾸면 (2)의 꼴로 인수분해된다.
4. (보충 좌표를 바꾸기) $Y' : \mathcal{X} \to V'_2$도 $T$의 보충 좌표라 하자($V'_2 \subseteq \mathbb{R}^l$). $T$가 $Y$에 관해 충분한 것은 정확히 $Y'$에 관해 충분할 때이다. 더 자세히, $x$를 $T(x) \frown Y'(x)$로 보내는 사상을 $G'$이라 하고 $\Phi = G \circ (G')^{-1} : V_1 \frown V'_2 \to V_1 \frown V_2$라 하면, $\kappa$가 $(T, Y)$의 공통 조건부 밀도일 때
   $$
   \kappa'(z) = \kappa(\Phi(z))\,|\det [D\Phi(z)]|
   $$
   는 $(T, Y')$의 공통 조건부 밀도이다. 따라서 "$T$가 충분하다"는 말은 보충 좌표를 고르는 방법에 따르지 않는다. $\kappa$는 보충 좌표에 따라 다르다.
5. (지수분포의 표본의 합) $n \ge 2$이고, $\Theta = (0, \infty)$, $p_\lambda(x) = \lambda\exp(-\lambda x)$($x \in (0, \infty)$)인 통계모형의 크기 $n$인 표본의 모형을 생각하자. 표본공간은 $(0, \infty)^n$이다. $T(x) = x_1 + \cdots + x_n$, $V_1 = (0, \infty)$이고
   $$
   \begin{aligned}
   Y(x) &= \Bigl(\frac{x_2}{T(x)}, \dots, \frac{x_n}{T(x)}\Bigr), \\
   \Delta &= \{y \in \mathbb{R}^{n-1} : y_i > 0, \\
   &\qquad y_1 + \cdots + y_{n-1} < 1\}
   \end{aligned}
   $$
   라 하자($y_i > 0$은 모든 $i$에서이다). $Y$는 $T$의 보충 좌표이고 $V_2 = \Delta$이다. 값이 $(n - 1)!$인 상수함수는 $(T, Y)$의 공통 조건부 밀도이고, $T$는 충분하며
   $$
   q_\lambda(t) = \frac{\lambda^n t^{n-1}\exp(-\lambda t)}{(n - 1)!}
   $$
   는 $T$의 밀도이다. 모든 $\lambda$에서 $T$와 $Y$는 [[independence-and-samples-with-densities|밀도의 뜻으로 독립]]이고, $Y$는 $\lambda$에 따르지 않는 상수인 밀도 $(n - 1)!$을 가진다. 특히 $\int_\Delta 1 = 1/(n - 1)!$이다.
:::

:::english
Statistical models, continuous type, the parameter space $\Theta$, the sample space $\mathcal{X}$, statistics, $P_\theta$ and sample models are those of the entry on statistical models. Integrability on every box, absolute integrability and $\int_U f$ are those of the entry on integrals over open sets, and the concatenated vectors $t \frown y$, $V_1 \frown V_2$, sections $f_t$ and the section condition are those of the entry on iterated integrals over open sets. Densities and "densities giving the same probabilities" are those of the entry on probability densities on open sets, and the density of a statistic is that of the entry on densities of continuous statistics. Continuous differentiability is that of the entry on continuously differentiable maps, invertibility of the total derivative that of the entry on invertible linear maps, and $\det$ is the determinant. The factorial $n!$ is that of the entry on factorials from zero. Open sets of real numbers are read as open sets of $\mathbb{R}^1$. Let $k$ and $l$ be natural numbers and $(p_\theta)$ a statistical model of continuous type whose sample space $\mathcal{X}$ is an open set of $\mathbb{R}^{k+l}$.

**Complementary coordinates.** Let $V_1 \subseteq \mathbb{R}^k$ and $V_2 \subseteq \mathbb{R}^l$ be nonempty open sets and $T : \mathcal{X} \to V_1$, $Y : \mathcal{X} \to V_2$ statistics. Let $G$ be the map sending $x$ to $T(x) \frown Y(x)$. If $G$ is continuously differentiable, is a bijection from $\mathcal{X}$ onto $V_1 \frown V_2$, and has an invertible total derivative at every point, then $Y$ is called **complementary coordinates** for $T$. In this case we write
$$
\begin{aligned}
J_G(x) &= |\det [DG(x)]|, \\
J(z) &= |\det [D(G^{-1})(z)]|
\end{aligned}
$$
for $x \in \mathcal{X}$ and $z \in V_1 \frown V_2$. By the opening of the entry on change of variables on open sets, $G^{-1}$ is also continuously differentiable with invertible total derivative, and $J(G(x))\,J_G(x) = 1$. Complementary coordinates may fail to exist, and there may be several.

**Common conditional density and sufficiency.** Let $Y$ be complementary coordinates for $T$. A function $\kappa : V_1 \frown V_2 \to [0, \infty)$ is called a **common conditional density** of $(T, Y)$ if the following hold.

- $\kappa$ is integrable on every box in $V_1 \frown V_2$, and for every $t \in V_1$ the section $\kappa_t$ is integrable on every box in $V_2$ and $\int_{V_2} \kappa(t \frown y)\,dy = 1$.
- For every $\theta \in \Theta$ there is a density $q_\theta$ on $V_1$ such that the function whose value at $t \frown y$ is $q_\theta(t)\,\kappa(t \frown y)$ is a density of $G$ with respect to $p_\theta$.

Here $\kappa$ is one function independent of $\theta$, while $q_\theta$ may vary with $\theta$. If $(T, Y)$ has a common conditional density, $T$ is said to be **sufficient** (with respect to $Y$). This definition is used only for $T$ that have complementary coordinates. It is a different definition from that of sufficient statistics for discrete type, and this entry does not define whether a $T$ without complementary coordinates is sufficient.

The following hold. Here $Y$ is complementary coordinates for $T$, and $G$, $J_G$, $J$ are as above.

1. (How far $q_\theta$ and $\kappa$ are determined) Let $\kappa$ be a common conditional density of $(T, Y)$.
   - (i) The $q_\theta$ of the definition is a density of $T$. Conversely, if $q'_\theta$ is a density of $T$, then $q'_\theta(t)\,\kappa(t \frown y)$ is also a density of $G$.
   - (ii) If every $p_\theta$ is replaced by a density giving the same probabilities, $\kappa$ is still a common conditional density of $(T, Y)$.
   - (iii) Let $\kappa'$ also be a common conditional density of $(T, Y)$, and let both $\kappa$ and $\kappa'$ be continuous at $z = t \frown y$. If for at least one $\theta$ there is a density $q_\theta$ of $T$ that is continuous at $t$ with $q_\theta(t) > 0$, then $\kappa(z) = \kappa'(z)$.
2. (From factorization to sufficiency) Let functions $g : \Theta \times V_1 \to [0, \infty)$ and $h : \mathcal{X} \to [0, \infty)$ satisfy
   $$
   p_\theta(x) = g(\theta, T(x))\,h(x)
   $$
   for all $\theta$ and $x$, with $g(\theta, \cdot)$ integrable on every box in $V_1$ for every $\theta$ and $h$ integrable on every box in $\mathcal{X}$. Put $\tilde{h}(z) = h(G^{-1}(z))\,J(z)$ and assume the following. $\tilde{h}$ satisfies the section condition, $c(t) = \int_{V_2} \tilde{h}(t \frown y)\,dy$ is positive for every $t \in V_1$, and $1/c$ is integrable on every box in $V_1$ (which is so if $c$ is continuous). Then
   $$
   \kappa(t \frown y) = \frac{\tilde{h}(t \frown y)}{c(t)}
   $$
   is a common conditional density of $(T, Y)$, $T$ is sufficient, and the function whose value at $t$ is $g(\theta, t)\,c(t)$ is a density of $T$.
3. (From sufficiency to factorization) If $\kappa$ is a common conditional density of $(T, Y)$ and $q_\theta$ is the density of the definition, then
   $$
   \begin{aligned}
   p'_\theta(x) = {}&q_\theta(T(x)) \\
   &\cdot \kappa(G(x))\,J_G(x)
   \end{aligned}
   $$
   is a density on $\mathcal{X}$ and gives the same probabilities as $p_\theta$. That is, after replacing $p_\theta$ by a density giving the same probabilities, it factors in the form of (2).
4. (Changing the complementary coordinates) Let $Y' : \mathcal{X} \to V'_2$ also be complementary coordinates for $T$ ($V'_2 \subseteq \mathbb{R}^l$). Then $T$ is sufficient with respect to $Y$ exactly when it is sufficient with respect to $Y'$. More precisely, let $G'$ be the map sending $x$ to $T(x) \frown Y'(x)$ and $\Phi = G \circ (G')^{-1} : V_1 \frown V'_2 \to V_1 \frown V_2$. If $\kappa$ is a common conditional density of $(T, Y)$, then
   $$
   \kappa'(z) = \kappa(\Phi(z))\,|\det [D\Phi(z)]|
   $$
   is a common conditional density of $(T, Y')$. Hence the phrase "$T$ is sufficient" does not depend on the choice of complementary coordinates. The function $\kappa$ does depend on them.
5. (The sum of an exponential sample) Let $n \ge 2$ and consider the model of samples of size $n$ from the statistical model with $\Theta = (0, \infty)$ and $p_\lambda(x) = \lambda\exp(-\lambda x)$ ($x \in (0, \infty)$). The sample space is $(0, \infty)^n$. Let $T(x) = x_1 + \cdots + x_n$, $V_1 = (0, \infty)$ and
   $$
   \begin{aligned}
   Y(x) &= \Bigl(\frac{x_2}{T(x)}, \dots, \frac{x_n}{T(x)}\Bigr), \\
   \Delta &= \{y \in \mathbb{R}^{n-1} : y_i > 0, \\
   &\qquad y_1 + \cdots + y_{n-1} < 1\}
   \end{aligned}
   $$
   (where $y_i > 0$ is for all $i$). Then $Y$ is complementary coordinates for $T$ with $V_2 = \Delta$. The constant function with value $(n - 1)!$ is a common conditional density of $(T, Y)$, $T$ is sufficient, and
   $$
   q_\lambda(t) = \frac{\lambda^n t^{n-1}\exp(-\lambda t)}{(n - 1)!}
   $$
   is a density of $T$. For every $\lambda$, $T$ and $Y$ are independent with densities, and $Y$ has the constant density $(n - 1)!$, which does not depend on $\lambda$. In particular $\int_\Delta 1 = 1/(n - 1)!$.
:::

## 직관

이산형에서 $T$가 충분하다는 것은 $T = t$를 알고 난 뒤의 조건부 확률에 모수가 없다는 것이었고, [[factorization-theorem|인수분해 정리]]로 알아볼 수 있었습니다. 연속형에서는 그대로 쓸 수 없습니다. $T$의 밀도가 있으면 $T = t$일 확률이 $0$이기 때문입니다. 그래서 확률 대신 밀도를 나눕니다. $T$에 다른 좌표 $Y$를 더해 표본을 $(T, Y)$로 다시 적고, $(T, Y)$의 밀도가 "$T$의 밀도" 곱하기 "$t$마다 $Y$에 대한 밀도"로 갈라질 때 뒤의 인수에 모수가 없는지를 봅니다.

여러 사람이 함께 낸 식사값을 두 장의 쪽지에 나누어 적는다고 생각해 봅시다. 한 장에는 총액 $T$를 적고 다른 장에는 각자가 낸 비율 $Y$를 적습니다. 두 장을 합치면 누가 얼마를 냈는지 모두 되살릴 수 있습니다. (5)는 금액들이 같은 지수분포에서 독립으로 나왔을 때, 비율을 적은 쪽지에는 $\lambda$에 관한 것이 하나도 없다고 말합니다. $\lambda$를 알고 싶은 사람은 총액이 적힌 쪽지만 가지면 됩니다.

둘째 쪽지를 적는 방법은 여럿입니다. 비율 대신 첫 사람과의 금액의 비를 적어도 됩니다. (4)는 어떻게 적든 첫째 쪽지가 충분한지는 달라지지 않는다고 말합니다. 달라지는 것은 둘째 쪽지의 눈금, 곧 $\kappa$의 식뿐입니다.

이 정의가 닿는 범위는 좁습니다. $T$와 $Y$를 이어 붙인 것이 매끄러운 좌표 바꾸기여야 하고, 값의 집합이 $V_1 \frown V_2$ 꼴이어야 합니다. 그 대신 증명에는 변수 바꾸기와 반복적분만 쓰입니다.

## 증명

:::idea
모든 것을 좌표 $(T, Y)$로 옮겨 $V_1 \frown V_2$에서 봅니다. 그곳에서 $T$는 앞의 좌표를 읽는 사영이고, $q_\theta(t)\,\kappa(t \frown y)$를 $y$로 적분하면 $q_\theta(t)$가 남습니다. (4)에서는 $T$가 같으므로 $\Phi$가 앞의 좌표를 그대로 둔다는 것이 핵심입니다. 그래서 행렬식이 $y$ 쪽의 행렬식과 같아지고, $t$를 고정한 채로 변수를 바꿀 수 있습니다.
:::

:::hint[힌트 1]
(1)의 (i)에서 $G$의 밀도로부터 $T$의 밀도를 얻으려면 어떤 주변밀도를 구해야 하나요?
:::

:::hint[힌트 2]
(2)에서 $G$의 밀도는 $p_\theta(G^{-1}(z))\,J(z)$입니다. 인수분해를 넣고, $y$로 적분해 $1$이 되도록 두 인수에 $c(t)$를 나누어 주세요.
:::

:::hint[힌트 3]
(5)에서 $G^{-1}(t \frown y) = (t(1 - y_1 - \cdots - y_{n-1}), ty_1, \dots, ty_{n-1})$입니다. 야코비 행렬의 둘째 행부터를 모두 첫 행에 더해 보세요.
:::

:::proof
"열린 적분", "반복", "바꾸기", "밀도", "통계량"은 차례로 [[integral-on-an-open-set]], [[iterated-integrals-on-open-sets]], [[change-of-variables-on-open-sets]], [[probability-density-on-an-open-set]], [[density-of-a-statistic]]를 가리킨다. $V = V_1 \frown V_2$로 쓰고, $t \frown y$를 $t$로 보내는 사상 $V \to V_1$을 $\pi$로 쓴다. $T = \pi \circ G$이다. $a : V_1 \to \mathbb{R}$가 상자마다 적분가능하면 $a \circ \pi$는 $V$에서 상자마다 적분가능하다(반복 (4)를 $w = 1$에 쓴다).

**보조 사실.** $\kappa$가 정의의 첫째 조건을 만족하고 $a : V_1 \to [0, \infty)$가 상자마다 적분가능하면, $f = (a \circ \pi)\,\kappa$는 단면 조건을 만족하고 모든 $t$에서 $\int_{V_2} f_t = a(t)$이며 $\int_V f = \int_{V_1} a$이다. 실제로 $f$는 상자마다 적분가능한 두 함수의 곱이고, $f_t = a(t)\kappa_t$의 적분은 $a(t)$이며, $a$는 상자마다 적분가능하다. 뒤의 식은 반복 (2)의 (ii)이다.

상자마다 영집합은 [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 것이다.

**1의 증명.** (i): $f_\theta = (q_\theta \circ \pi)\,\kappa$라 하자. 보조 사실과 통계량 (5)의 (i)에 의해 $q_\theta$는 $V$ 위의 밀도 $f_\theta$에 관한 $\pi$의 밀도이다. $f_\theta$는 $p_\theta$에 관한 $G$의 밀도이고 $G$는 통계량 (2)의 (i)의 (다)의 조건을 만족하므로, 통계량 (6)의 (i)에 의해 $q_\theta$는 $p_\theta$에 관한 $\pi \circ G = T$의 밀도이다.

거꾸로 $q'_\theta$가 $T$의 밀도라 하자. 통계량 (3)에 의해 $E = \{q_\theta \ne q'_\theta\}$는 $V_1$의 상자마다 영집합이다. $f'_\theta = (q'_\theta \circ \pi)\,\kappa$로 두면 보조 사실에 의해 $\int_V f'_\theta = \int_{V_1} q'_\theta = 1$이므로 $f'_\theta$는 $V$ 위의 밀도이다. $R \frown S$가 $V$에 포함되는 비퇴화 닫힌 상자라 하자(반복 (1)의 (i)). $\chi_{R \frown S}f'_\theta$는 $f'_\theta$에 눌리고 단면이 상자마다 적분가능하므로 반복 (2)의 (iii)에 의해 단면 조건을 만족하고, 그 단면의 적분은 $b(t) = \int_S \kappa_t$라 할 때 $\chi_R(t)\,q'_\theta(t)\,b(t)$이다. $f_\theta$에서도 같으므로
$$
\begin{aligned}
\int_{R \frown S} f'_\theta &= \int_{V_1} \chi_R\,q'_\theta\,b, \\
\int_{R \frown S} f_\theta &= \int_{V_1} \chi_R\,q_\theta\,b
\end{aligned}
$$
이다(열린 적분 (5)의 (ii)와 반복 (2)의 (ii)). 오른쪽의 두 피적분함수는 반복 (2)의 (i)에 의해 상자마다 적분가능하고 $E$ 밖에서 같으므로 열린 적분 (6)의 (iv)에 의해 두 적분은 같다. 밀도 (7)의 (i)에 의해 $f'_\theta$와 $f_\theta$는 같은 확률을 주고, 통계량 (3)에 의해 $f'_\theta$도 $G$의 밀도이다.

(ii): $f$가 $G$의 밀도인지는 $V$에 포함되는 닫힌 상자 $R$에서 $P_\theta(G \in R)$의 값만으로 정해지고, 사건인지는 밀도에 따르지 않는다. 같은 확률을 주는 밀도로 바꾸어도 이 값은 같다.

(iii): $q_\theta$를 가정의 밀도라 하자. (i)에 의해 $(q_\theta \circ \pi)\,\kappa$와 $(q_\theta \circ \pi)\,\kappa'$은 모두 $G$의 밀도이고 모두 $z$에서 연속이다. 통계량 (3)에 의해 $q_\theta(t)\,\kappa(z) = q_\theta(t)\,\kappa'(z)$이고, $q_\theta(t) > 0$으로 나눈다.

**2의 증명.** 바꾸기 (4)를 사상 $G : \mathcal{X} \to V$와 함수 $h$에 쓰면 $\tilde{h}$는 $V$에서 상자마다 적분가능하다. 반복 (2)의 (i)에 의해 $c$는 $V_1$에서 상자마다 적분가능하다. $\kappa = \bigl((1/c) \circ \pi\bigr)\,\tilde{h}$는 상자마다 적분가능하고 $0$ 이상이며, $\kappa_t = \tilde{h}_t/c(t)$는 상자마다 적분가능하고 그 적분은 $1$이다. 따라서 $\kappa$는 정의의 첫째 조건을 만족한다. $c$가 연속이면 $1/c$도 연속이므로 열린 적분 (2)의 (ii)에 의해 상자마다 적분가능하다.

$q_\theta(t) = g(\theta, t)\,c(t)$로 두면 $q_\theta$는 $0$ 이상이고 상자마다 적분가능하다. $T(G^{-1}(t \frown y)) = t$이므로 모든 $z = t \frown y \in V$에서
$$
\begin{aligned}
p_\theta(G^{-1}(z))\,J(z) &= g(\theta, t)\,\tilde{h}(z) \\
&= q_\theta(t)\,\kappa(z)
\end{aligned}
$$
이다. 통계량 (4)에 의해 왼쪽은 $G$의 밀도이다. 보조 사실에 의해 $\int_{V_1} q_\theta = \int_V (q_\theta \circ \pi)\,\kappa = 1$이므로 $q_\theta$는 $V_1$ 위의 밀도이다. 따라서 $\kappa$는 공통 조건부 밀도이고, (1)의 (i)에 의해 $q_\theta$는 $T$의 밀도이다.

**3의 증명.** $f_\theta = (q_\theta \circ \pi)\,\kappa$라 하면 $p'_\theta(x) = f_\theta(G(x))\,J_G(x)$이다. 바꾸기 (4)를 사상 $G^{-1} : V \to \mathcal{X}$와 함수 $f_\theta$에 쓰면 $p'_\theta$는 상자마다 적분가능하고 $\int_{\mathcal{X}} p'_\theta = \int_V f_\theta = 1$이며, $0$ 이상이므로 밀도이다. $J_G(G^{-1}(z))\,J(z) = 1$이므로 $p'_\theta(G^{-1}(z))\,J(z) = f_\theta(z)$이고, 통계량 (4)에 의해 $f_\theta$는 $p'_\theta$에 관한 $G$의 밀도이다. 가정에 의해 $f_\theta$는 $p_\theta$에 관한 $G$의 밀도이기도 하다.

$R \subseteq \mathcal{X}$가 비퇴화 닫힌 상자이면 바꾸기 (2)에 의해 $K = G(R) \in \mathcal{K}(V)$이고, $K$는 $V$의 사건이며 $\{G \in K\} = R$이다. 통계량 (2)의 (iii)을 두 밀도 $p_\theta$, $p'_\theta$에 쓰면
$$
\int_R p_\theta = \int_K f_\theta = \int_R p'_\theta
$$
이다. 밀도 (7)의 (i)에 의해 $p_\theta$와 $p'_\theta$은 같은 확률을 준다. 끝의 말은 $g(\theta, t) = q_\theta(t)$, $h(x) = \kappa(G(x))\,J_G(x)$로 둔 것이다.

**4의 증명.** $V' = V_1 \frown V'_2$라 하자. $\Phi : V' \to V$는 두 전단사의 합성이므로 전단사이고, [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (6)에 의해 연속미분가능하며 전미분은 가역인 두 선형사상의 합성이어서 가역이다. $z = t \frown s \in V'$이고 $x = (G')^{-1}(z)$이면 $T(x) = t$이므로 $\Phi(z) = G(x)$의 앞의 $k$개의 좌표는 $t$이다. 곧
$$
\Phi(t \frown s) = t \frown \varphi_t(s)
$$
인 함수 $\varphi_t : V'_2 \to V_2$가 $t \in V_1$마다 있다. $\Phi$가 $V'$에서 $V$로의 전단사이고 앞의 좌표를 바꾸지 않으므로 $\varphi_t$는 전단사이다. $\varphi_t$는 $s$를 $t \frown s$로 보내는 사상, $\Phi$, 뒤의 $l$개의 좌표를 읽는 사상의 합성이므로 연속미분가능하다(같은 항목의 (2)와 (6)).

[[jacobian-matrix|야코비 행렬]]의 (2)에 의해 $[D\Phi(t \frown s)]$의 앞의 $k$개의 행은 $t$의 좌표들의 편도함수이므로 왼쪽 위 블록은 $I_k$, 오른쪽 위 블록은 영행렬이고, 오른쪽 아래 블록은 $[D\varphi_t(s)]$이다. [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (3)에 의해
$$
\det [D\Phi(t \frown s)] = \det [D\varphi_t(s)]
$$
이다. 왼쪽이 $0$이 아니므로 [[determinant-and-invertibility|행렬식과 가역성]]의 (1)에 의해 $D\varphi_t(s)$는 가역이다. 이제 바꾸기를 $\Phi$와 $\varphi_t$에 모두 쓸 수 있다.

$\kappa$가 $(T, Y)$의 공통 조건부 밀도라 하자. $0 \le \kappa'$이고, 바꾸기 (1)에 의해 $\kappa'$은 $V'$에서 상자마다 적분가능하다. $t \in V_1$에서 $\kappa'_t(s) = \kappa_t(\varphi_t(s))\,|\det [D\varphi_t(s)]|$이므로 바꾸기 (1)과 (3)에 의해 $\kappa'_t$는 $V'_2$에서 상자마다 적분가능하고 $\int_{V'_2} \kappa'_t = \int_{V_2} \kappa_t = 1$이다. 정의의 $q_\theta$에 대하여 $f_\theta = (q_\theta \circ \pi)\,\kappa$는 $G$의 밀도이다. $G' = \Phi^{-1} \circ G$이고, 통계량 (4)를 $f_\theta$와 $\Phi^{-1} : V \to V'$에 쓰면 $t \frown s$에서의 값이
$$
\begin{aligned}
&f_\theta(\Phi(t \frown s))\,|\det [D\Phi(t \frown s)]| \\
&\quad = q_\theta(t)\,\kappa'(t \frown s)
\end{aligned}
$$
인 함수는 $f_\theta$에 관한 $\Phi^{-1}$의 밀도이다. $G$는 통계량 (2)의 (i)의 (다)의 조건을 만족하므로 통계량 (6)의 (i)에 의해 이 함수는 $p_\theta$에 관한 $G'$의 밀도이다. 따라서 $\kappa'$은 $(T, Y')$의 공통 조건부 밀도이다. $Y$와 $Y'$을 바꾸어 쓰면 거꾸로도 성립한다.

**5의 증명.** 바꾸기 (5)와 [[gamma-functional-equation|감마함수의 점화식과 계승]]의 (2)에 의해 $\int_{(0, \infty)} \lambda\exp(-\lambda x)\,dx = \int_{(0, \infty)} \exp(-s)\,ds = \Gamma(1) = 1$이므로 $p_\lambda$는 밀도이다([[gamma-function|감마함수]]의 이상적분과 열린 적분은 열린 적분 (9)의 (ii)에 의해 같다).

$\Delta$는 연속함수들의 부등식으로 정해진 열린집합이고, 모든 좌표가 $1/n$인 점을 원소로 가진다. $x \in (0, \infty)^n$이면 $T(x) > 0$이고 $Y(x)$의 좌표는 양수이며 그 합은 $1 - x_1/T(x) < 1$이다. $F : (0, \infty) \frown \Delta \to (0, \infty)^n$을
$$
\begin{aligned}
&F(t \frown y) \\
&\quad = \bigl(t(1 - \sigma(y)), ty_1, \dots, ty_{n-1}\bigr), \\
&\sigma(y) = y_1 + \cdots + y_{n-1}
\end{aligned}
$$
로 정하자. $T(F(t \frown y)) = t$이고 $Y(F(t \frown y)) = y$이며, $x$에서 $t = T(x)$, $y = Y(x)$로 두면 $F(t \frown y) = x$이다. 따라서 $G$는 $(0, \infty) \frown \Delta$로의 전단사이고 $G^{-1} = F$이다. $F$의 성분은 좌표의 다항식이므로 연속미분가능하다. $[DF(t \frown y)]$의 첫 행은 $(1 - \sigma(y), -t, \dots, -t)$이고, $i \ge 2$번째 행은 첫 성분이 $y_{i-1}$, $i$번째 성분이 $t$, 나머지 성분이 $0$이다. 둘째 행부터 $n$번째 행까지를 모두 첫 행에 더하면 첫 행은 $(1, 0, \dots, 0)$이 되고 행렬식은 그대로이다([[determinant|행렬식]]의 (5)). [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (2)와 (5)에 의해
$$
\det [DF(t \frown y)] = \det(tI_{n-1}) = t^{n-1}
$$
이다. 이것은 양수이므로 $DF$는 모든 점에서 가역이고, 바꾸기의 첫머리에 의해 역함수 $G$도 연속미분가능하고 전미분이 가역이다. 곧 $Y$는 $T$의 보충 좌표이고 $J(t \frown y) = t^{n-1}$이다.

표본의 밀도는 $p_\lambda^{(n)}(x) = \lambda^n\exp(-\lambda T(x))$이므로 $g(\lambda, t) = \lambda^n\exp(-\lambda t)$, $h = 1$이 (2)의 인수분해이다. $\tilde{h}(t \frown y) = t^{n-1}$이다. $\Delta \subseteq (0, 1)^{n-1}$이므로 $\alpha = \int_\Delta 1$은 $1$ 이하인 실수이고(열린 적분 (5)의 (i)과 (8)의 (i)), $\Delta$는 비퇴화 닫힌 상자를 포함하므로 $\alpha > 0$이다. 단면 $\tilde{h}_t$는 상수 $t^{n-1}$이고 그 적분은 $c(t) = \alpha t^{n-1}$이다. $\tilde{h}$와 $c$는 연속이고 $c$의 값은 양수이므로 (2)의 가정이 모두 성립한다. 따라서 값이 $1/\alpha$인 상수함수는 $(T, Y)$의 공통 조건부 밀도이고, $q_\lambda(t) = \alpha\lambda^n t^{n-1}\exp(-\lambda t)$는 $T$의 밀도이다. $\lambda = 1$에서 $1 = \int_{(0, \infty)} q_1 = \alpha\,\Gamma(n) = \alpha\,(n - 1)!$이므로 $\alpha = 1/(n - 1)!$이다. 이것을 넣으면 진술의 식을 얻는다.

$q_\lambda(t) \cdot (n - 1)!$은 $T(x) \frown Y(x)$의 밀도이고, 값이 $(n - 1)!$인 상수함수는 $\Delta$ 위의 밀도이다. 밀도의 뜻으로 독립의 정의에 의해 $T$와 $Y$는 밀도의 뜻으로 독립이고, [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (2)의 (i)에 의해 $Y$는 이 상수를 밀도로 가진다.
:::

## 예시와 반례

:::example[두 관측의 합과 비율]
(5)에서 $n = 2$이면 $\Delta = (0, 1)$이고 공통 조건부 밀도는 $1! = 1$입니다. 합 $t$를 알고 나면 첫 관측이 차지하는 몫은 $(0, 1)$에서 고르게 퍼져 있습니다. $\lambda$가 크든 작든 같습니다. 합의 밀도는 $\lambda^2t\exp(-\lambda t)$입니다.
:::

:::example[비율 대신 첫 관측과의 비를 쓰기]
같은 $n = 2$의 모형에서 $Y'(x) = x_2/x_1$, $V'_2 = (0, \infty)$로 두어 봅시다. $x_1 = t/(1 + s)$, $x_2 = ts/(1 + s)$로 되돌릴 수 있으므로 $Y'$도 $T$의 보충 좌표입니다. $Y = x_2/T$와는 $y = s/(1 + s)$로 이어지고, (4)의 증명에 나오는 $\varphi_t$가 이 함수입니다. 미분하면 $1/(1 + s)^2$이므로
$$
\kappa'(t \frown s) = \frac{1}{(1 + s)^2}
$$
입니다. 식은 상수 $1$에서 바뀌었지만 여전히 $\lambda$가 없고, $T$는 충분합니다.
:::

:::counterexample[첫 관측만으로는 충분하지 않다]
같은 $n = 2$의 모형에서 $T_1(x) = x_1$이라 합시다. $Y_1(x) = x_2$는 $T_1$의 보충 좌표이고 $G$는 항등사상입니다. 공통 조건부 밀도 $\kappa$가 있다고 합시다. $T_1$의 밀도로 $\lambda\exp(-\lambda t)$를 쓸 수 있으므로 (1)의 (i)에 의해 $\lambda\exp(-\lambda t)\,\kappa(t \frown y)$는 모든 $\lambda$에서 표본의 밀도 $\lambda^2\exp(-\lambda t - \lambda y)$와 같은 확률을 줍니다. 따라서 $\kappa(t \frown y)$는 상자마다 영집합인 집합 밖에서 $\lambda\exp(-\lambda y)$와 같습니다.

$\lambda = 1$과 $\lambda = 2$에 함께 쓰면, 상자마다 영집합인 집합 밖에서 $\exp(-y) = 2\exp(-2y)$, 곧 $\exp(y) = 2$입니다. 이 식을 만족하는 $y$는 하나뿐인데 다른 $y$의 점들만으로 된 비퇴화 닫힌 상자가 있으므로 모순입니다. $T_1$은 충분하지 않습니다.
:::

:::counterexample[이 정의가 닿지 않는 통계량]
$\mathcal{X} = \mathbb{R}^2$에서 $T(x) = x_1^2 + x_2^2$이라 합시다. 보충 좌표가 있으면 $T$의 값의 집합은 열린집합 $V_1$이어야 합니다. $T$의 값의 집합은 $[0, \infty)$이고 열린집합이 아니므로 $T$에는 보충 좌표가 없습니다. 이 정의는 $T$가 충분한지 말하지 않습니다. 충분하지 않다고 말하는 것도 아닙니다.

$x_2 = 0$이고 $x_1 \ge 0$인 점들의 반직선을 $\mathbb{R}^2$에서 빼면 사정이 달라집니다. 남은 열린집합의 점은 $T$의 값 $t > 0$과 각 $y \in (0, 2\pi)$로 $(\sqrt{t}\cos y, \sqrt{t}\sin y)$라고 한 가지로 적히고, $y$가 보충 좌표가 됩니다. 뺀 반직선은 [[integral-on-an-open-set|뺄 수 있는 집합]]이어서 확률은 바뀌지 않습니다. 이 정의를 쓰려면 이렇게 표본공간을 조금 줄여야 할 때가 있습니다.
:::

## 확인 질문

:::check[(2)에서 c 가 양수라는 가정은 왜 있나요?]
$\kappa = \tilde{h}/c$로 나누기 때문입니다. $c(t) = 0$인 $t$에서는 $T$의 밀도 $g(\theta, t)\,c(t)$가 모든 $\theta$에서 $0$입니다. 이산형에서 $\Theta_t = \emptyset$인 $t$에 해당합니다. 이산형에서는 그런 $t$를 정의에서 따로 다루었지만, 여기서는 모든 $t$에서 $\kappa_t$의 적분이 $1$이기를 바라므로 가정으로 막았습니다.
:::

:::check[모든 p_θ 가 같은 모형에서는 T 가 충분한가요?]
(2)의 가정이 성립하면 그렇습니다. $g = 1$, $h = p$가 인수분해이기 때문입니다. 이산형에서 모수의 원소가 하나뿐이면 모든 통계량이 충분했던 것과 같은 까닭이지만, 여기서는 단면 조건과 $c$에 관한 가정을 확인해야 합니다.
:::

:::check[(5)에서 T 와 Y 가 독립이라는 것은 충분함에서 저절로 나오나요?]
아닙니다. 충분함은 $\kappa(t \frown y)$에 $\theta$가 없다는 것이고, $t$는 있어도 됩니다. (5)에서는 $\kappa$가 $t$에도 따르지 않는 상수여서 $T$와 $Y$가 독립이 되었습니다.
:::
