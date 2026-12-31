---
title: 자화가 같으면 극한이 하나
title_en: Equal Magnetizations Give a Unique Limit
aliases: [극한의 유일성, 이징 모형의 유일성, 경계 조건의 영향이 사라지는 조건, uniqueness of the infinite-volume limit, uniqueness criterion]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "82B26"]
level: undergrad
summary: 플러스 상태와 마이너스 상태의 자화가 같으면, 유한 개의 스핀으로 정해지는 모든 양의 기댓값이 경계 조건에 상관없이 같은 극한으로 수렴한다. 이 조건은 압력이 그 외부장에서 미분가능하다는 것과 같은 말이다.
requires: [infinite-volume-spin-correlations, spontaneous-magnetization, magnetization-as-derivative, ising-pressure, ising-boundary-monotonicity, lattice-ising-model, holley-inequality, maximum-of-finite-set, absolute-value, triangle-inequality, sum-over-a-finite-set, limit-of-sequence]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.3.1 소절, 식 (1.10) (p.12); 1.3.2 소절, Proposition 1.8 (pp.13–14); 1.3.3 소절, Theorem 1.12 (p.17)와 증명 (p.18)"
    checked: original
    note: "출처의 앞의 두 결과는 무작위 덩어리 모형에서 모든 경계 조건이 두 극단 사이에 놓인다는 것과 두 극단의 극한이 있다는 것이다. Theorem 1.12의 증명은 두 극단에서 증가사건의 확률의 차를 변이 열릴 확률의 차의 합으로 눌러, 변의 밀도가 같으면 두 극한 측도가 같다는 것을 얻는다. 이 항목은 같은 발상을 이징 모형에 써서 두 극단의 차를 스핀 하나의 기댓값의 차로 누른다. 출처는 Theorem 1.12의 증명이 이징 모형에 대한 레보위츠와 마르틴뢰프의 논문에서 왔다고 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$d$는 자연수, $\beta$는 $0$ 이상인 실수, $h$는 실수이다. $\Lambda_n$, 경계 조건 $\eta$, $\langle f \rangle^{\eta}_{\Lambda;\beta,h}$는 [[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]의 것이고, 국소 함수와 $\langle f \rangle^{\pm}_{\beta,h}$는 [[infinite-volume-spin-correlations|무한 격자의 스핀 상관]]의 것이다. $m^{\pm}(\beta, h)$, $m^*(\beta)$는 [[spontaneous-magnetization|자발 자화]]의 것이다. $\beta$와 $h$를 고정하고 첨자를 줄인다. 다음이 성립한다.

1. (두 상태의 차) $F$가 $\mathbb{Z}^d$의 유한 부분집합이고 $f : \{-1, 1\}^F \to \mathbb{R}$이며, 실수 $c$가 [[ising-boundary-monotonicity|이징 모형의 단조성과 경계 조건]]의 (5)의 조건을 만족하면
   $$
   \begin{aligned}
   &|\langle f \rangle^{+} - \langle f \rangle^{-}| \\
   &\quad \le c\,|F|\,(m^{+} - m^{-})
   \end{aligned}
   $$
   이다.
2. (유일성) $m^{+} = m^{-}$라 하자. 모든 국소 함수 $f$에서 $\langle f \rangle^{+} = \langle f \rangle^{-}$이고, $0 < \varepsilon$이면 $\Lambda_k \subseteq \Lambda$인 $\mathbb{Z}^d$의 모든 유한 부분집합 $\Lambda$와 $\Lambda$의 모든 경계 조건 $\eta$에서
   $$
   |\langle f \rangle^{\eta}_{\Lambda} - \langle f \rangle^{+}| \le \varepsilon
   $$
   이 되는 $0$ 이상인 정수 $k$가 있다. 따라서 $n$마다 $\Lambda_n$의 경계 조건 $\eta_n$이 정해져 있으면 $\langle f \rangle^{\eta_n}_{\Lambda_n}$은 $\langle f \rangle^{+}$로 수렴한다.
3. (같은 말) 다음은 서로 같은 말이다.
   - (i) $m^{+} = m^{-}$이다.
   - (ii) 모든 국소 함수 $f$에서 $\langle f \rangle^{+} = \langle f \rangle^{-}$이다.
   - (iii) $\mathbb{Z}^d$의 모든 유한 부분집합 $A$에서, $n$마다 $\Lambda_n$의 경계 조건 $\eta_n$을 어떻게 정하더라도 $\langle \sigma_A \rangle^{\eta_n}_{\Lambda_n}$은 수렴하고 극한은 경계 조건에 따라 달라지지 않는다.
   - (iv) 압력 $\psi(\beta, \cdot)$([[ising-pressure|압력의 존재]])가 $h$에서 미분가능하다.
4. (외부장이 $0$일 때) $h = 0$이면 (3)의 조건은 $m^*(\beta) = 0$과 같은 말이다. 이때 $|A|$가 홀수이면 $\langle \sigma_A \rangle^{+} = 0$이고, 모든 경계 조건에서 $\langle \sigma_A \rangle^{\eta_n}_{\Lambda_n}$은 $0$으로 수렴한다.
:::

:::english
Let $d$ be a natural number, $\beta \ge 0$ and $h$ real, and drop the subscripts $\beta, h$. The following hold.

1. (Difference of the two states) Let $F \subseteq \mathbb{Z}^d$ be finite and $f : \{-1,1\}^F \to \mathbb{R}$, and let $c$ satisfy the condition of (5) in monotonicity and boundary conditions for the Ising model. Then $|\langle f \rangle^+ - \langle f \rangle^-| \le c|F|(m^+ - m^-)$.
2. (Uniqueness) Suppose $m^+ = m^-$. Then $\langle f \rangle^+ = \langle f \rangle^-$ for every local function $f$, and for every $\varepsilon > 0$ there is an integer $k \ge 0$ such that $|\langle f \rangle^\eta_\Lambda - \langle f \rangle^+| \le \varepsilon$ for all finite $\Lambda \supseteq \Lambda_k$ and all boundary conditions $\eta$ for $\Lambda$. Hence if a boundary condition $\eta_n$ for $\Lambda_n$ is given for each $n$, then $\langle f \rangle^{\eta_n}_{\Lambda_n} \to \langle f \rangle^+$.
3. (Equivalent conditions) The following are equivalent.
   - (i) $m^+ = m^-$.
   - (ii) $\langle f \rangle^+ = \langle f \rangle^-$ for every local function $f$.
   - (iii) For every finite $A \subseteq \mathbb{Z}^d$ and every choice of boundary conditions $\eta_n$ for $\Lambda_n$, $\langle \sigma_A \rangle^{\eta_n}_{\Lambda_n}$ converges, and the limit does not depend on the boundary conditions.
   - (iv) The pressure $\psi(\beta, \cdot)$ is differentiable at $h$.
4. (Zero field) If $h = 0$, the conditions in (3) are equivalent to $m^*(\beta) = 0$. In this case $\langle \sigma_A \rangle^+ = 0$ if $|A|$ is odd, and $\langle \sigma_A \rangle^{\eta_n}_{\Lambda_n} \to 0$ for all boundary conditions.
:::

## 직관

경계 조건은 끝없이 많고, 재어 볼 수 있는 국소 함수도 끝없이 많습니다. 그런데도 확인할 것은 수 하나, 곧 플러스와 마이너스에서 원점의 스핀의 평균이 같은지뿐입니다. 다른 경계 조건은 모두 두 극단 사이에 끼어 있고, 다른 국소 함수의 차는 스핀 하나씩의 차를 모은 것으로 눌리기 때문입니다.

바깥을 전부 위로 붙든 자석과 전부 아래로 붙든 자석의 가운데를 비교한다고 합시다. 가운데의 스핀이 평균에서 구별되지 않으면, 몇 개의 스핀을 어떻게 묶어 재어 보아도 두 자석을 구별할 수 없습니다. 증가하는 양에서 플러스 쪽이 작지 않다는 순서가 있어서 차이가 서로 지워지지 않는 덕분입니다.

## 증명

:::idea
국소 함수 $f$에 $c\sum_{x \in F}\sigma_x$를 더하거나 빼면 증가함수가 되므로, 두 상태에서 $f$의 차는 $c\sum_{x \in F}\langle \sigma_x \rangle$의 차 이하이다. 모든 경계 조건은 플러스와 마이너스 사이에 있다.
:::

:::hint
유한한 영역 $\Lambda$에서 먼저 $|\langle f \rangle^{+}_{\Lambda} - \langle f \rangle^{\eta}_{\Lambda}|$를 눌러라. 오른쪽이 $\eta$에 따라 달라지지 않게 할 수 있다.
:::

:::proof
$F \subseteq \Lambda$인 유한집합 $\Lambda$와 그 경계 조건 $\eta$를 잡는다. 격자 위의 이징 모형과 경계 조건의 (5)의 (ii)에 의해 $\{-1, 1\}^F$ 위의 모든 증가함수 $g$에서 $\langle g \rangle^{-}_{\Lambda} \le \langle g \rangle^{\eta}_{\Lambda} \le \langle g \rangle^{+}_{\Lambda}$이다. 이징 모형의 단조성과 경계 조건의 (5)를 $\sigma|_F$의 두 분포에 쓰면
$$
\begin{aligned}
&|\langle f \rangle^{+}_{\Lambda} - \langle f \rangle^{\eta}_{\Lambda}| \\
&\quad \le c\sum_{x \in F}\bigl(\langle \sigma_x \rangle^{+}_{\Lambda} - \langle \sigma_x \rangle^{\eta}_{\Lambda}\bigr) \\
&\quad \le c\sum_{x \in F}\bigl(\langle \sigma_x \rangle^{+}_{\Lambda} - \langle \sigma_x \rangle^{-}_{\Lambda}\bigr)
\end{aligned}
$$
이다. $c$는 $0$ 이상으로 잡혀 있거나 $F = \emptyset$이다. 이것을 $(\ast)$라 하자.

**(1)** $\eta$를 마이너스 경계 조건, $\Lambda = \Lambda_n$으로 두고 $n$을 키운다. 모든 $x$에서 $\langle \sigma_x \rangle^{\pm} = m^{\pm}$이다(자발 자화의 (3)).

**(2)** 첫 결론은 (1)이다. 이런 $c$로 $\{-1, 1\}^F$에서의 $|f|$의 최댓값을 쓸 수 있다. 무한 격자의 스핀 상관의 (2)의 (i)에 의해, $\Lambda_k \subseteq \Lambda$이면
$$
\begin{aligned}
&|\langle f \rangle^{+}_{\Lambda} - \langle f \rangle^{+}| \le \tfrac{\varepsilon}{2}, \\
&c\sum_{x \in F}\bigl(\langle \sigma_x \rangle^{+}_{\Lambda} - \langle \sigma_x \rangle^{-}_{\Lambda}\bigr) \le \tfrac{\varepsilon}{2}
\end{aligned}
$$
가 되는 $k$가 있다. 둘째 줄의 왼쪽은 국소 함수 유한 개의 결합이고 그 극한은 $c|F|(m^{+} - m^{-}) = 0$이기 때문이다. $(\ast)$와 더하면 결론이다. $k$는 $\eta$에 따라 달라지지 않으므로 마지막 문장도 성립한다.

**(3)** (i)이면 (2)에 의해 (ii)와 (iii)이다. (ii)이면 $f = \sigma_0$으로 두어 (i)이다. (iii)이면 $A = \{0\}$이고 $\eta_n$이 모두 플러스인 경우와 모두 마이너스인 경우의 극한이 같으므로 (i)이다. (i)과 (iv)가 같은 말이라는 것은 [[magnetization-as-derivative|압력의 미분계수와 자화]]의 (3)이다.

**(4)** $h = 0$이면 $m^{+} = m^*(\beta)$, $m^{-} = -m^*(\beta)$이므로 (3)의 (i)은 $m^*(\beta) = 0$이다. $|A|$가 홀수이면 $\langle \sigma_A \rangle^{-} = -\langle \sigma_A \rangle^{+}$이고(무한 격자의 스핀 상관의 (3)의 (iii)), (ii)에 의해 둘이 같으므로 $0$이다. 나머지는 (2)이다.
:::

## 예시와 반례

:::example[1차원]
$d = 1$, $h = 0$이면 모든 $\beta \ge 0$에서 $m^*(\beta) = 0$이므로 (2)와 (4)가 적용됩니다. 온도가 아무리 낮아도 충분히 큰 구간의 가운데에서는 양 끝의 스핀을 어떻게 정했는지 알아볼 수 없습니다. 이웃한 두 스핀의 상관 $\langle \sigma_0\sigma_{e_1} \rangle$은 자유 경계 조건으로 계산해도 되고, 그 값은 모든 상자에서 $\tanh\beta$입니다.
:::

:::counterexample[자발 자화가 양수일 때 진동하는 경계 조건]
$m^*(\beta) > 0$인 $\beta$가 있다고 합시다. 외부장은 $0$이고, $n$이 짝수이면 $\eta_n$을 플러스, 홀수이면 마이너스로 두면 $\langle \sigma_0 \rangle^{\eta_n}_{\Lambda_n}$은 짝수 번호에서 $m^*(\beta)$로, 홀수 번호에서 $-m^*(\beta)$로 다가가므로 수렴하지 않습니다. (2)에서 $m^{+} = m^{-}$라는 가정을 뺄 수 없습니다. 이 역온도에서도 압력은 경계 조건과 상관없이 하나입니다.
:::

## 확인 질문

:::check[두 스핀의 곱의 기댓값만 같아도 극한이 하나인가?]
그것만으로는 알 수 없습니다. 외부장이 $0$이면 스핀을 모두 뒤집는 대칭 때문에 $|A|$가 짝수인 $\sigma_A$의 기댓값은 플러스와 마이너스에서 언제나 같습니다. $m^*(\beta) > 0$이어도 그렇습니다. 두 상태를 구별하는 것은 $|A|$가 홀수인 스핀의 곱입니다.
:::

:::check[(1)의 부등식은 σ_A에 대하여 무엇을 말하는가?]
$c = 1$을 쓸 수 있으므로 $|\langle \sigma_A \rangle^{+} - \langle \sigma_A \rangle^{-}| \le |A|(m^{+} - m^{-})$입니다. $|A| = 1$이면 등식입니다.
:::
