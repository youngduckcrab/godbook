---
title: 무작위 덩어리 모형의 비교
title_en: Comparison of Random-Cluster Models
aliases: [무작위 덩어리 모형의 비교, 무작위 덩어리 모형의 FKG 부등식, comparison inequalities for random-cluster models, stochastic domination, positive association]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "60K35", "60E15"]
level: undergrad
summary: q 가 1 이상인 무작위 덩어리 모형에서는 증가사건들이 서로 돕는다. 변의 확률을 키우거나 더 많은 점을 묶으면 증가사건의 확률이 줄지 않고, q 를 키우면 늘지 않는다. 그래서 모형은 확률이 다른 두 스며들기 사이에 끼인다.
requires: [random-cluster-model, holley-inequality, fkg-inequality, bernoulli-percolation, conditional-probability]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.3.1절, Lemma 1.5, Theorem 1.6, pp.11–12, Exercise 11, Exercise 12, p.13, 1.3.2절의 Exercise 14, p.14"
    checked: original
    note: "출처의 (CBC), (MON), (FKG)가 여기의 (1), (2)이다. 출처는 Lemma 1.5를 연속 시간 마르코프 연쇄로 증명하고 거기에서 세 가지를 모두 얻는다. 여기서는 홀리 부등식과 FKG 부등식의 한 자리, 두 자리의 조건을 확인한다. 이 두 조건은 Exercise 11이 다룬다. q 에 대한 비교는 출처의 Exercise 12와 Exercise 14가 묻는 것이다. 반례 'q 가 1 보다 작으면 FKG 부등식이 깨진다'에 대하여, 출처는 작은 그래프에서 계산해 보면 그렇다고 Theorem 1.6 다음에 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이고, $W$를 묶은 [[random-cluster-model|무작위 덩어리 모형]] $\varphi^W_{p,q}$와 $q = 1$일 때의 $P_p$는 그 항목의 것이다. $p$, $p'$은 모든 변에서 $0 \le p_e < 1$, $0 \le p'_e < 1$인 함수이고, 모든 변에서 $p_e \le p'_e$이면 $p \le p'$으로 쓴다. $\{0, 1\}^E$ 위의 증가함수와 증가사건은 [[holley-inequality|홀리 부등식]]의 것이다. $f$의 $\varphi^W_{p,q}$에 대한 기댓값을 $\varphi^W_{p,q}(f)$로 쓴다. $q \ge 1$이면 다음이 성립한다.

1. (FKG 부등식) $f$, $g : \{0, 1\}^E \to \mathbb{R}$가 증가함수이면
   $$
   \varphi^W_{p,q}(f)\,\varphi^W_{p,q}(g) \le \varphi^W_{p,q}(fg)
   $$
   이다.
2. (매개변수에 대한 단조성) $q \ge q' \ge 1$, $p \le p'$, $W \subseteq W' \subseteq V$이면 모든 증가함수 $f$에서
   $$
   \varphi^W_{p,q}(f) \le \varphi^{W'}_{p',q'}(f)
   $$
   이다. 특히 $\varphi_{p,q}(f) \le \varphi^W_{p,q}(f)$이다.
3. (스며들기와의 비교) 변마다
   $$
   r_e = \frac{p_e}{p_e + q(1 - p_e)}
   $$
   로 두면 모든 증가함수 $f$에서
   $$
   P_r(f) \le \varphi^W_{p,q}(f) \le P_p(f)
   $$
   이다.

$f$로 증가사건의 지시함수를 쓰면 증가사건의 확률에 관한 부등식이 된다.
:::

:::english
Let $G = (V, E)$ be a graph; the random-cluster model $\varphi^W_{p,q}$ with $W$ wired and $P_p$, the case $q = 1$, are as defined earlier. Let $p$, $p'$ be functions with $0 \le p_e < 1$, $0 \le p'_e < 1$ for every edge, and write $p \le p'$ if $p_e \le p'_e$ for every edge. Increasing functions and increasing events on $\{0, 1\}^E$ are as in Holley's inequality. Write $\varphi^W_{p,q}(f)$ for the expectation of $f$ with respect to $\varphi^W_{p,q}$. If $q \ge 1$, the following hold.

1. (FKG inequality) If $f$, $g : \{0, 1\}^E \to \mathbb{R}$ are increasing functions, then
   $$
   \varphi^W_{p,q}(f)\,\varphi^W_{p,q}(g) \le \varphi^W_{p,q}(fg).
   $$
2. (Monotonicity in the parameters) If $q \ge q' \ge 1$, $p \le p'$ and $W \subseteq W' \subseteq V$, then for every increasing function $f$
   $$
   \varphi^W_{p,q}(f) \le \varphi^{W'}_{p',q'}(f).
   $$
   In particular $\varphi_{p,q}(f) \le \varphi^W_{p,q}(f)$.
3. (Comparison with percolation) Put, for each edge,
   $$
   r_e = \frac{p_e}{p_e + q(1 - p_e)}.
   $$
   Then for every increasing function $f$
   $$
   P_r(f) \le \varphi^W_{p,q}(f) \le P_p(f).
   $$

Taking $f$ to be the indicator function of an increasing event gives inequalities for the probabilities of increasing events.
:::

## 직관

다른 변의 상태를 모두 안다고 할 때 변 하나가 열려 있을 확률은 둘 가운데 하나입니다. 두 끝이 이미 이어져 있으면 $p$이고, 아니면 $\frac{p}{p + q(1-p)}$입니다. $q \ge 1$이면 앞의 것이 더 큽니다. 그러므로 다른 변이 많이 열려 있을수록 이 변도 열리기 쉽습니다. 이 한 가지 사실이 정리 전체의 근거입니다. 열린 변이 열린 변을 부르므로 증가사건들은 서로 돕고, 확률 $p$를 키우거나 점을 더 묶는 것도 같은 쪽으로 작용합니다.

두 값이 $r$과 $p$뿐이므로, 언제나 확률 $r$로 여는 스며들기와 언제나 확률 $p$로 여는 스며들기 사이에 모형이 끼입니다. 이웃한 변의 영향을 정확히 알기는 어렵지만, 가장 불리한 경우와 가장 유리한 경우로 양쪽에서 막을 수 있습니다.

$q < 1$이면 두 값의 크기가 뒤바뀝니다. 이어져 있지 않은 두 점을 잇는 변이 더 열리기 쉬우므로 이 논증은 통하지 않습니다.

## 증명

:::idea
변 하나의 조건부 확률이 다른 변의 배열에 대하여, 또 $p$와 $W$에 대하여 단조라는 것을 확인하고 홀리 부등식과 FKG 부등식에 넣는다.
:::

:::hint
확률이 $0$인 변이 있으면 가중치가 $0$인 배열이 생긴다. 확률을 조금 키운 다음 극한을 취하여라.
:::

:::proof
변 $e = \{x, y\}$와 배열 $\omega$에 대하여, $\omega^{e-}$에서 $x$와 $y$가 $W$를 묶어 이어지면 $\rho^W_{p,q}(e, \omega) = p_e$, 아니면 $\rho^W_{p,q}(e, \omega) = \dfrac{p_e}{p_e + q(1 - p_e)}$로 둔다. 무작위 덩어리 모형의 (2)에 의해 모든 $p_e$가 양수이면 이것은 $e$ 밖에서 $\omega$와 같다는 사건이 주어졌을 때 $e$가 열려 있을 조건부 확률이다.

*단조성.* $q \ge q' \ge 1$, $p \le p'$, $W \subseteq W'$, $\omega \le \omega'$이면
$$
\rho^W_{p,q}(e, \omega) \le \rho^{W'}_{p',q'}(e, \omega')
$$
임을 보이자. $q \ge 1$이고 $p_e < 1$이면 $p_e + q(1 - p_e) \ge 1$이므로 $\dfrac{p_e}{p_e + q(1 - p_e)} \le p_e$이다. $\omega^{e-}$에서 $x$와 $y$가 $W$를 묶어 이어지면 $\omega'^{e-}$에서 $W'$을 묶어 이어지므로(무작위 덩어리 모형의 (3)과, 열린 변이 늘어도 이어진 점은 이어진다는 것) 왼쪽은 $p_e$, 오른쪽은 $p'_e$이다. 아니면 왼쪽은 $\dfrac{p_e}{p_e + q(1 - p_e)}$이고 오른쪽은 $\dfrac{p'_e}{p'_e + q'(1 - p'_e)}$ 이상이다. $p_e > 0$일 때 앞의 것은 $\Bigl(1 + q\dfrac{1 - p_e}{p_e}\Bigr)^{-1}$이므로 $q$를 줄이고 $p_e$를 키우면 줄지 않는다. $p_e = 0$이면 $0$이다.

**(2)** 먼저 모든 변에서 $p_e > 0$이라 하자. 그러면 두 모형의 질량은 모두 양수이고, 위의 단조성이 홀리 부등식의 (2)의 조건이다. 따라서 홀리의 조건이 성립하고, 홀리 부등식의 (1)에 의해 $\varphi^W_{p,q}(f) \le \varphi^{W'}_{p',q'}(f)$이다. $p_e = 0$인 변이 있으면 자연수 $n \ge 2$에서 $p^n_e = \max\{p_e, \frac{1}{n}\}$, $p'^n_e = \max\{p'_e, \frac{1}{n}\}$으로 둔다. $p^n \le p'^n$이고 값이 모두 $0$과 $1$ 사이이므로 부등식이 성립하고, $n$을 키우면 무작위 덩어리 모형의 (5)에 의해 $p$와 $p'$에서도 성립한다.

**(1)** 모든 변에서 $p_e > 0$이라 하자. 서로 다른 변 $e$, $e'$과 배열 $\omega$에 대하여, 위의 단조성을 $\omega^{e'-} \le \omega^{e'+}$에 쓰면 $e'$이 닫혀 있을 때 $e$의 조건부 확률은 열려 있을 때의 것 이하이다. 질량을 $w$로 쓰면 조건부 확률이 $\rho$일 때 열린 쪽과 닫힌 쪽의 질량의 비는 $\rho/(1 - \rho)$이고 이것은 $\rho$에 대하여 증가하므로
$$
\frac{w((\omega^{e+})^{e'-})}{w((\omega^{e-})^{e'-})} \le \frac{w((\omega^{e+})^{e'+})}{w((\omega^{e-})^{e'+})}
$$
이다. 분모를 곱하면 [[fkg-inequality|FKG 부등식]]의 (3)의 조건이다. 따라서 질량은 FKG 조건을 만족하고, FKG 부등식의 (1)에서 부등식을 얻는다. $p_e = 0$인 변이 있으면 (2)와 같이 극한을 취한다.

**(3)** 오른쪽 부등식은 (2)에서 $q' = 1$, $p' = p$, $W' = W$로 둔 것이다. 왼쪽을 보이자. $P_r = \varphi^W_{r,1}$에서 $e$의 조건부 확률은 늘 $r_e$이고, 모든 $\omega'$에서 $r_e \le \rho^W_{p,q}(e, \omega')$이다. 따라서 모든 $p_e$가 양수이면 홀리 부등식의 (2)와 (1)에 의해 $P_r(f) \le \varphi^W_{p,q}(f)$이다. $r_e$는 $p_e$에 대하여 연속이므로 $p_e = 0$인 변이 있으면 다시 극한을 취한다.
:::

## 예시와 반례

:::example[삼각형에서 확인]
$K_3$, $p = \frac{1}{2}$, $q = 2$이면 $r = \frac{1}{3}$입니다. 세 꼭짓점이 모두 이어질 확률은 스며들기 $P_{1/3}$에서 $3\cdot\frac{1}{9}\cdot\frac{2}{3} + \frac{1}{27} = \frac{7}{27} \approx 0.259$, 무작위 덩어리 모형에서 $\frac{3\cdot 2 + 2}{28} = \frac{2}{7} \approx 0.286$, $P_{1/2}$에서 $\frac{4}{8} = 0.5$입니다. (3)의 순서와 맞습니다.
:::

:::example[묶으면 늘어난다]
변이 $\{x, y\}$ 하나인 그래프에서 열릴 확률은 자유 경계 조건이면 $\frac{p}{p + q(1-p)}$이고 $\{x, y\}$를 묶으면 $p$입니다. $q \ge 1$이면 뒤의 것이 앞의 것 이상입니다.
:::

:::counterexample[q 가 1 보다 작으면 FKG 부등식이 깨진다]
$K_3$에서 $p = \frac{1}{2}$, $q = \frac{1}{2}$이라 합시다. 공통인 $\frac{1}{8}$을 빼면 가중치는 변이 모두 닫히면 $\frac{1}{8}$, 하나만 열리면 $\frac{1}{4}$, 둘이나 셋이 열리면 $\frac{1}{2}$이고 합은 $\frac{1}{8} + \frac{3}{4} + \frac{3}{2} + \frac{1}{2} = \frac{23}{8}$입니다. 두 변이 모두 열려 있을 확률은 $\frac{1}{23/8} = \frac{8}{23}$이고, 변 하나가 열려 있을 확률은 $\frac{1/4 + 1 + 1/2}{23/8} = \frac{14}{23}$입니다. $\bigl(\frac{14}{23}\bigr)^2 = \frac{196}{529} > \frac{184}{529} = \frac{8}{23}$이므로 (1)이 성립하지 않습니다.
:::

## 확인 질문

:::check[q 를 키우면 증가사건의 확률이 늘지 않는 까닭을 가중치의 말로 설명하면?]
$q$가 크면 덩어리가 많은 배열, 곧 열린 변이 적은 배열의 가중치가 상대적으로 커집니다. 다만 $p$를 고정하고 비교할 때의 이야기입니다. $r$을 고정하고 비교하면 순서가 달라질 수 있습니다.
:::

:::check[q = 1 이면 이 정리는 무엇을 말하는가?]
$r_e = p_e$이므로 (3)의 세 수가 모두 같습니다. (1)은 변마다 독립인 배열에서 증가함수들의 상관이 $0$ 이상이라는 것이고, (2)는 변이 열릴 확률을 키우면 증가사건의 확률이 줄지 않는다는 것입니다.
:::
