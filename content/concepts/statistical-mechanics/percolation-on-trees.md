---
title: 나무 위의 스며들기
title_en: Percolation on Trees
aliases: [b진 나무의 스며들기, 나무의 임계 확률, percolation on regular trees, critical probability of a tree, binary tree percolation]
kind: proposition
field: statistical-mechanics
msc: ["60K35", "60J80", "82B43"]
level: undergrad
summary: 점마다 b 개로 갈라지는 나무에서 깊이 n 까지 스며들 확률은 간단한 점화식을 만족하고, 스며들 확률은 그 식의 가장 큰 고정점이다. 임계 확률은 정확히 1/b 이고, b 가 2 이상이면 임계 확률에서 스며들 확률은 0 이다.
requires: [bernoulli-percolation, examples-of-networks, percolation-probability-and-critical-point, events-with-determined-probability, bernoulli-inequality, monotone-convergence-theorem, polynomials-and-polynomial-functions, sequences-and-continuity, power-of-a-real-number, geometric-sequence-limit, upper-bound-and-supremum, mathematical-induction, countably-infinite-set, sum-over-a-finite-set, bounds-for-critical-probability, extinction-probability]
proof: full
sources:
  - ref: duminil-copin-sixty-years-percolation
    loc: "1.3.1절 Percolation on groups 의 둘째 문단, p.4"
    checked: original
    note: "출처는 모든 점의 차수가 d + 1 인 무한한 나무에서 p_c = 1/d 라는 것을 쉽게 납득할 수 있다고 적고 증명은 싣지 않는다. 여기의 b진 나무는 뿌리의 차수가 b 이고 나머지 점의 차수가 b + 1 이라 뿌리 하나만 다르다. 출처가 함께 적는 p_u(무한한 덩어리가 하나뿐일 확률이 1 이 되는 가장 작은 p)는 여기서 다루지 않는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
바탕 그래프, $P_p$, 열린 변, 열린 걸음, $x \overset{A}{\leftrightarrow} B$와 덩어리 $C(x)$는 [[bernoulli-percolation|베르누이 스며들기]]의 것이다. $b$진 나무 $\mathsf{T}_{b,b}$와 깊이 $|t|$, 깊이가 $n$인 점의 집합 $L_n$, $t^{\frown} j$는 [[examples-of-networks|회로망의 예]]의 (4)의 것이다. $b$는 자연수이고 $0 \le p \le 1$이다.

$\mathsf{T} = \mathsf{T}_{b,b}$로 쓰고, $t \in \mathsf{T}$와 $1 \le j \le b$인 $j$로 만든 $\{t, t^{\frown} j\}$ 전체를 변의 집합으로 한다. 빈 열 $\emptyset$을 **뿌리**라 한다. $0$ 이상인 정수 $n$에 대하여 $\mathsf{T}^{(n)} = L_0 \cup \dots \cup L_n$으로 두고, $q_n(p)$를 뿌리가 $\mathsf{T}^{(n)}$ 안에서 $L_n$과 이어질 확률이라 한다. 다음이 성립한다.

1. (점화식) $q_0(p) = 1$이고 $q_{n+1}(p) = 1 - \bigl(1 - p\,q_n(p)\bigr)^b$이다.
2. (스며들 확률) 뿌리의 덩어리 $C(\emptyset)$이 무한집합일 확률이 정해진다. 그 값을 $\theta_{\mathsf{T}}(p)$로 쓰면 $\theta_{\mathsf{T}}(p) = \lim_{n \to \infty} q_n(p)$이고, 이것은 $[0, 1]$에서
   $$
   s = 1 - (1 - ps)^b
   $$
   를 만족하는 $s$ 가운데 가장 큰 것이다.
3. (임계 확률)
   - (i) $b = 1$이면 $q_n(p) = p^n$이고, $\theta_{\mathsf{T}}(p) = 0$인 것은 정확히 $p < 1$일 때이다.
   - (ii) $b \ge 2$이고 $bp \le 1$이면 $\theta_{\mathsf{T}}(p) = 0$이다.
   - (iii) $bp > 1$이면 $\theta_{\mathsf{T}}(p) \ge 1 - \dfrac{1}{bp} > 0$이다.
   - (iv) 따라서 $\sup\{p \in [0, 1] : \theta_{\mathsf{T}}(p) = 0\} = \dfrac{1}{b}$이다.
4. (이진 나무) $b = 2$이고 $\frac{1}{2} \le p \le 1$이면 $\theta_{\mathsf{T}}(p) = \dfrac{2p - 1}{p^2}$이다.
:::

:::english
Underlying graphs, $P_p$, open edges, open walks, $x \overset{A}{\leftrightarrow} B$ and the cluster $C(x)$ are those of the entry on Bernoulli percolation. The $b$-ary tree $\mathsf{T}_{b,b}$, the depth $|t|$, the set $L_n$ of points of depth $n$, and $t^{\frown} j$ are those of (4) of the entry on examples of networks. Here $b$ is a natural number and $0 \le p \le 1$.

Write $\mathsf{T} = \mathsf{T}_{b,b}$ and take as the set of edges all $\{t, t^{\frown} j\}$ with $t \in \mathsf{T}$ and $1 \le j \le b$. The empty sequence $\emptyset$ is called the **root**. For an integer $n \ge 0$ put $\mathsf{T}^{(n)} = L_0 \cup \dots \cup L_n$, and let $q_n(p)$ be the probability that the root is connected to $L_n$ in $\mathsf{T}^{(n)}$. The following hold.

1. (Recursion) $q_0(p) = 1$ and $q_{n+1}(p) = 1 - \bigl(1 - p\,q_n(p)\bigr)^b$.
2. (Percolation probability) The probability that the cluster $C(\emptyset)$ of the root is infinite is determined. Writing $\theta_{\mathsf{T}}(p)$ for its value, $\theta_{\mathsf{T}}(p) = \lim_{n \to \infty} q_n(p)$, and this is the largest $s$ in $[0, 1]$ satisfying
   $$
   s = 1 - (1 - ps)^b.
   $$
3. (Critical probability)
   - (i) If $b = 1$, then $q_n(p) = p^n$, and $\theta_{\mathsf{T}}(p) = 0$ if and only if $p < 1$.
   - (ii) If $b \ge 2$ and $bp \le 1$, then $\theta_{\mathsf{T}}(p) = 0$.
   - (iii) If $bp > 1$, then $\theta_{\mathsf{T}}(p) \ge 1 - \dfrac{1}{bp} > 0$.
   - (iv) Hence $\sup\{p \in [0, 1] : \theta_{\mathsf{T}}(p) = 0\} = \dfrac{1}{b}$.
4. (The binary tree) If $b = 2$ and $\frac{1}{2} \le p \le 1$, then $\theta_{\mathsf{T}}(p) = \dfrac{2p - 1}{p^2}$.
:::

## 직관

나무에서는 두 점을 잇는 길이 하나뿐입니다. 그래서 격자에서 어려웠던 일, 곧 길들이 서로 만나고 겹치는 것을 걱정하지 않아도 됩니다. 뿌리에서 첫 변을 고르면 그 끝에서 똑같은 모양의 나무가 다시 시작하고, 서로 다른 첫 변의 뒤에 있는 나무들은 변을 함께 쓰지 않습니다. 점화식은 이 말을 그대로 적은 것입니다.

뿌리에서 바로 이어지는 점의 수는 평균 $bp$개입니다. 이 수가 $1$보다 크면 세대마다 늘어나는 셈이라 끝없이 이어질 가망이 있고, $1$ 이하이면 언젠가 끊깁니다. $bp = 1$인 경계에서도 끊긴다는 것이 눈여겨볼 점입니다. 뿌리와 이어진 점을 자손으로 읽으면, 이것은 자손의 수가 이항분포를 따르는 분기과정이고 뿌리의 덩어리가 유한할 확률은 [[extinction-probability|멸종 확률]]입니다.

## 증명

:::idea
뿌리에서 $t$까지 이어지려면 그 사이의 하나뿐인 길이 모두 열려 있어야 한다. 이것으로 사건을 $b$개의 독립인 가지로 나눈다.
:::

:::hint
$g(s) = 1 - (1 - ps)^b$는 $[0, 1]$에서 단조증가합니다. $g(s) = s$인 $s$가 있으면 $s \le q_0$에서 시작해 $s \le q_n$을 귀납으로 얻습니다.
:::

:::hint
$bp > 1$일 때는 $(1 - u)^b (1 + u)^b \le 1$과 베르누이 부등식으로 $(1 - u)^b$의 상계를 만듭니다.
:::

:::proof
**바탕 그래프.** $t \in L_n$에 $0$ 이상인 정수 $N(t) = \sum_{i=1}^{n} t(i)(b + 1)^{i-1}$을 대응시키자. $N(t) = 0$이면 $t = \emptyset$이다. $N(t) > 0$이면 $1 \le t(1) \le b$이므로 $t(1)$은 $N(t)$를 $b + 1$로 나눈 나머지이고, $(N(t) - t(1))/(b + 1)$은 $t$에서 첫 항을 뺀 열의 $N$의 값이다. 그래서 $N(t)$에서 $t$의 항을 차례로 되찾을 수 있고 $N$은 단사이다. 따라서 $\mathsf{T}$는 [[countably-infinite-set|가산집합]]이고, $\mathsf{T}$와 변의 집합은 바탕 그래프이다.

**하나뿐인 길.** $t \in L_n$이고 $0 \le i \le n$일 때 $t$의 처음 $i$항으로 된 열을 $t_i$라 하자. $\emptyset$에서 $t$로 가는 걸음 $w$는 모든 $1 \le i \le n$에서 변 $\{t_{i-1}, t_i\}$를 지난다. 처음 $i$항이 $t_i$인 점 전체의 집합 $D_i$를 보자. 변의 한 끝은 $D_i$에 들고 다른 끝은 들지 않으면, 두 끝의 길이가 $1$만큼 다르고 긴 쪽에서 마지막 항을 뺀 것이 짧은 쪽이므로 그 변은 $\{t_{i-1}, t_i\}$이다. $w$는 $D_i$ 밖에서 시작해 $D_i$ 안에서 끝나므로 이 변을 지난다. 따라서 뿌리가 $t$와 이어지는 것은 정확히 변 $\{t_{i-1}, t_i\}$($1 \le i \le n$)가 모두 열려 있을 때이고, 그때 뿌리는 $\mathsf{T}^{(n)}$ 안에서 $t$와 이어진다.

**(1)** $L_0 = \{\emptyset\}$이므로 $q_0(p) = 1$이다. $1 \le j \le b$인 $j$에 대하여 $t$의 앞에 $j$를 붙인 열을 $jt$라 하고 $\mathcal{B}_j$를 "변 $\{\emptyset, j\}$가 열려 있고, $j$가 $\{jt : t \in \mathsf{T}^{(n)}\}$ 안에서 $\{jt : t \in L_n\}$과 이어진다"는 사건이라 하자($j$는 항이 하나인 열로도 읽는다). 앞의 문단에 의해 뿌리가 $L_{n+1}$과 이어지는 것은 정확히 어떤 $\mathcal{B}_j$가 일어날 때이다. $t$를 $jt$로 보내는 함수는 $\mathsf{T}^{(n)}$ 안의 변들을 $\{jt : t \in \mathsf{T}^{(n)}\}$ 안의 변들로 하나씩 옮기므로 베르누이 스며들기의 (3)에 의해 $\mathcal{B}_j$의 둘째 조건의 확률은 $q_n(p)$이다. 첫째 조건은 다른 변으로 정해지므로 $P_p(\mathcal{B}_j) = p\,q_n(p)$이다. $\mathcal{B}_1, \dots, \mathcal{B}_b$는 쌍마다 서로소인 변의 집합으로 정해지므로 여사건들도 그렇고, 그 (2)에 의해 $1 - q_{n+1}(p) = \bigl(1 - p\,q_n(p)\bigr)^b$이다.

**(2)** $\mathcal{A}_n$을 뿌리가 $\mathsf{T}^{(n)}$ 안에서 $L_n$과 이어지는 사건이라 하자. 하나뿐인 길이 $L_n$을 지나므로 $\mathcal{A}_{n+1} \subseteq \mathcal{A}_n$이다. $\mathsf{T}^{(n)}$이 유한집합이므로 $C(\emptyset)$이 무한집합이면 깊이가 $n$보다 큰 $C(\emptyset)$의 점이 있고, 거기까지의 길이 $L_n$을 지나므로 $\mathcal{A}_n$이 일어난다. 거꾸로 모든 $\mathcal{A}_n$이 일어나면 $C(\emptyset)$은 깊이마다 점을 가지므로 무한집합이다. $\mathcal{A}_n$은 유한 개의 변으로 정해지므로 [[events-with-determined-probability|확률이 정해지는 사건]]의 (3)의 (ii)에 의해 교집합의 확률이 정해지고 $\lim q_n(p)$와 같다.

$g(s) = 1 - (1 - ps)^b$라 하자. $s$의 다항함수이므로 연속이고, $0 \le s \le s' \le 1$이면 $1 - ps \ge 1 - ps' \ge 0$이므로 $g(s) \le g(s')$이다. $q_{n+1}(p) = g(q_n(p))$에서 $n$을 키우면 $\theta_{\mathsf{T}}(p) = g(\theta_{\mathsf{T}}(p))$이다([[sequences-and-continuity|수열로 본 극한과 연속]]의 (2)). $s \in [0, 1]$이고 $g(s) = s$라 하자. $s \le 1 = q_0(p)$이고, $s \le q_n(p)$이면 $s = g(s) \le g(q_n(p)) = q_{n+1}(p)$이다. 귀납하면 모든 $n$에서 $s \le q_n(p)$이므로 $s \le \theta_{\mathsf{T}}(p)$이다.

**(3)** (i) $b = 1$이면 $q_{n+1}(p) = p\,q_n(p)$이므로 $q_n(p) = p^n$이고, 극한은 $p < 1$이면 $0$, $p = 1$이면 $1$이다.

(ii) $s = \theta_{\mathsf{T}}(p)$라 하고 $s > 0$이라 하자. $s = g(s)$이므로 $p \ne 0$이고 $u = ps$는 $0 < u \le 1$이다. $u < 1$이면 [[bernoulli-inequality|베르누이 부등식]]에 의해 $(1 - u)^{b-1} \ge 1 - (b - 1)u$이므로
$$
\begin{aligned}
(1 - u)^b &\ge (1 - u)\bigl(1 - (b - 1)u\bigr) \\
&= 1 - bu + (b - 1)u^2 \\
&> 1 - bu
\end{aligned}
$$
이고, $u = 1$이면 $(1 - u)^b = 0 > 1 - b$이다. 어느 쪽이든 $s = 1 - (1 - u)^b < bu = bps \le s$가 되어 모순이다. 따라서 $s = 0$이다.

(iii) $0 \le u \le 1$이면 $(1 - u)^b(1 + u)^b = (1 - u^2)^b \le 1$이고 베르누이 부등식에 의해 $(1 + u)^b \ge 1 + bu$이므로 $(1 - u)^b \le \dfrac{1}{1 + bu}$이다. $s_0 = 1 - \dfrac{1}{bp}$로 두면 $0 < s_0 < 1$이고 $1 + bps_0 = bp$이므로 $g(s_0) \ge 1 - \dfrac{1}{1 + bps_0} = s_0$이다. $s_0 \le q_0(p)$이고, $s_0 \le q_n(p)$이면 $s_0 \le g(s_0) \le g(q_n(p)) = q_{n+1}(p)$이므로 귀납에 의해 $s_0 \le \theta_{\mathsf{T}}(p)$이다.

(iv) $b = 1$이면 (i)에 의해 $\theta_{\mathsf{T}}(p) = 0$인 $p$의 집합은 $0 \le p < 1$이고 상한은 $1$이다. $b \ge 2$이면 (ii), (iii)에 의해 그 집합은 $0 \le p \le \frac{1}{b}$이고 상한은 $\frac{1}{b}$이다.

**(4)** $g(s) = 2ps - p^2 s^2$이므로 $g(s) = s$인 것은 정확히 $s = 0$이거나 $p^2 s = 2p - 1$일 때이다. $p \ge \frac{1}{2}$이면 $s = \dfrac{2p - 1}{p^2}$은 $0$ 이상이고, $p^2 - (2p - 1) = (1 - p)^2 \ge 0$이므로 $1$ 이하이다. 따라서 이것이 가장 큰 고정점이다.
:::

## 예시와 반례

:::example[이진 나무의 값]
$b = 2$, $p = \frac{7}{10}$이면 $\theta_{\mathsf{T}}(p) = \frac{4}{10} \cdot \frac{100}{49} = \frac{40}{49}$, 약 $0.816$입니다. (3)의 (iii)의 하한은 $1 - \frac{10}{14} = \frac{2}{7}$로 훨씬 작습니다. 점화식으로는 $q_1 = \frac{91}{100}$, $q_2 = 1 - \left(1 - \frac{637}{1000}\right)^2 \approx 0.868$이고 점점 $0.816$으로 내려갑니다.
:::

:::example[격자와 견주기]
$b = 3$이면 뿌리가 아닌 점마다 이웃이 넷이라 평면 격자와 갈림길의 수가 같습니다. 나무의 임계 확률은 $\frac{1}{3}$이고, 이것은 [[bounds-for-critical-probability|임계 확률의 범위]]의 (1)이 $\mathbb{Z}^2$에서 주는 하한과 같은 수입니다. 그 하한은 격자의 경로가 다시 만난다는 것을 쓰지 않고 얻은 것입니다.
:::

:::counterexample[b = 1 인 나무의 임계 확률에서의 값]
$b = 1$이면 임계 확률이 $1$이고 거기서 $\theta_{\mathsf{T}}(1) = 1$입니다. 그래서 (3)의 (ii)는 $b \ge 2$일 때만 말합니다. 증명에서 $(b - 1)u^2 > 0$이라는 곳이 $b = 1$에서 무너집니다.
:::

## 확인 질문

:::check[b = 2 이고 p = 1/2 이면 q₁ 과 q₂ 는 얼마이고, 극한은 얼마일까요?]
$q_1 = 1 - \frac{1}{4} = \frac{3}{4}$이고 $q_2 = 1 - \left(1 - \frac{3}{8}\right)^2 = \frac{39}{64}$입니다. 극한은 $0$이지만 줄어드는 것이 느립니다. $q_{n+1} = q_n - \frac{1}{4}q_n^2$이기 때문입니다.
:::

:::check[스며들 확률 θ 는 임계 확률의 바로 위에서 얼마나 빨리 커질까요? 이진 나무에서 답해 봅시다.]
$\theta_{\mathsf{T}}(p) = \frac{2}{p^2}\left(p - \frac{1}{2}\right)$이므로 $p - \frac{1}{2}$에 거의 비례하고, 비례상수는 $p$가 $\frac{1}{2}$에 가까울 때 $8$에 가깝습니다.
:::
