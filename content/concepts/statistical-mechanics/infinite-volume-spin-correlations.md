---
title: 무한 격자의 스핀 상관
title_en: Spin Correlations on the Infinite Lattice
aliases: [열역학적 극한의 상관, 플러스 상태, 마이너스 상태, 무한 격자의 이징 모형, infinite-volume limit, plus state, minus state, thermodynamic limit of correlations]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "60K35"]
level: undergrad
summary: 플러스 경계 조건과 마이너스 경계 조건에서 유한 개의 스핀으로 정해지는 함수의 기댓값은 영역을 키우면 수렴하고, 극한은 영역을 키우는 방법에 따라 달라지지 않으며 평행이동해도 같다. 극한은 무한한 격자의 스핀 배열 위의 확률을 정한다. 외부장과 역온도에 대한 단조성과 오른쪽 연속도 보인다.
requires: [lattice-ising-model, ising-model-on-a-finite-graph, holley-inequality, fkg-inequality, path-space-over-countable-times, operations-on-countable-sets, discrete-probability-space, product-of-finite-sums, sum-over-a-finite-set, monotone-convergence-theorem, limit-of-sequence, limit-of-sum-and-product, limits-preserve-inequalities, upper-bound-and-supremum, infimum-exists, one-sided-limit, continuous-function, derivative-and-monotonicity, maximum-of-finite-set, indicator-function, absolute-value]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.3.2 소절, Proposition 1.8과 증명 (pp.13–14), Exercise 13과 Corollary 1.9 (p.14); 4.4절, Theorem 4.8의 증명 (p.49)"
    checked: original
    note: "출처는 무작위 덩어리 모형에서 증가사건의 확률이 상자를 키울 때 단조라는 것으로 두 경계 조건의 극한 측도를 만들고, Corollary 1.9에서 포츠 모형으로 옮긴다. 이 항목은 같은 방법을 이징 모형의 플러스와 마이너스 경계 조건에 쓰고, 극한을 유한 개의 스핀으로 정해지는 함수의 기댓값으로 적는다. 플러스 경계 조건의 극한이 역온도에 대하여 오른쪽에서 연속이라는 것을 출처는 Theorem 4.8의 증명에서, 연속인 증가함수들의 하한이라는 까닭으로 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$d$, $\mathbb{Z}^d$, $\Lambda_n$, 경계 조건, $\langle f \rangle^{\eta}_{\Lambda;\beta,h}$는 [[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]의 것이고 증가함수는 [[holley-inequality|홀리 부등식]]의 것이다. $\beta$는 $0$ 이상인 실수, $h$는 실수이다. $\mathbb{Z}^d$의 유한 부분집합 $F$와 함수 $f : \{-1, 1\}^F \to \mathbb{R}$의 쌍을 **국소 함수**(local function)라 하고 $f$로 줄여 쓴다. $\langle f \rangle^{\eta}_{\Lambda}$는 $F \subseteq \Lambda$일 때만 쓴다. 다음이 성립한다. $f$, $g$는 국소 함수이고 $A$는 $\mathbb{Z}^d$의 유한 부분집합이다.

1. (극한의 존재) $n$이 커질 때 $\langle f \rangle^{+}_{\Lambda_n;\beta,h}$와 $\langle f \rangle^{-}_{\Lambda_n;\beta,h}$는 수렴한다. 극한을 $\langle f \rangle^{+}_{\beta,h}$와 $\langle f \rangle^{-}_{\beta,h}$로 쓴다. $0 \le h$이면 $\langle f \rangle^{\mathrm{f}}_{\Lambda_n;\beta,h}$도 수렴하고, 극한을 $\langle f \rangle^{\mathrm{f}}_{\beta,h}$로 쓴다. 분명한 첨자는 줄인다.
2. (영역을 키우는 방법) 위첨자 $\ast$가 $+$나 $-$라 하자. $0 \le h$이면 $\mathrm{f}$여도 된다.
   - (i) $0 < \varepsilon$이면, $F \subseteq \Lambda_k$이고 $\Lambda_k \subseteq \Lambda$인 $\mathbb{Z}^d$의 모든 유한 부분집합 $\Lambda$에서 $|\langle f \rangle^{\ast}_{\Lambda} - \langle f \rangle^{\ast}| \le \varepsilon$이 되는 $0$ 이상인 정수 $k$가 있다.
   - (ii) $f$가 증가함수이면 $\langle f \rangle^{+}$는 $F \subseteq \Lambda$인 공집합이 아닌 유한집합 $\Lambda$ 전체에 걸친 $\langle f \rangle^{+}_{\Lambda}$의 하한이고, $\langle f \rangle^{-}$는 $\langle f \rangle^{-}_{\Lambda}$의 상한이다.
   - (iii) (평행이동) $a \in \mathbb{Z}^d$이고 $f_a$가 격자 위의 이징 모형과 경계 조건의 (1)의 것이면 $\langle f_a \rangle^{\ast} = \langle f \rangle^{\ast}$이다. 특히 $\langle \sigma_{A + a} \rangle^{\ast} = \langle \sigma_A \rangle^{\ast}$이다.
3. (극한의 성질)
   - (i) $\ast$가 (2)와 같으면, $\langle \cdot \rangle^{\ast}$는 $f$에 대하여 선형이고, $f$의 값이 모두 $c$ 이상이면 $c \le \langle f \rangle^{\ast}$이다. 상수함수 $1$의 값은 $1$이다.
   - (ii) $f$, $g$가 증가함수이면 $\langle f \rangle^{-} \le \langle f \rangle^{+}$이고 $\langle f \rangle^{\pm}\langle g \rangle^{\pm} \le \langle fg \rangle^{\pm}$이다. $h \le h'$이면 $\langle f \rangle^{\pm}_{\beta,h} \le \langle f \rangle^{\pm}_{\beta,h'}$이다.
   - (iii) $\langle \sigma_A \rangle^{-}_{\beta,h} = (-1)^{|A|}\langle \sigma_A \rangle^{+}_{\beta,-h}$이다.
4. (무한한 배열 위의 확률) $\{-1, 1\}^{\mathbb{Z}^d}$에서 $\mathbb{Z}^d$의 유한 부분집합으로 정해지는 집합 전체의 집합을 $\mathcal{C}$라 하자. 이것은 [[path-space-over-countable-times|가산 시각의 경로 공간]]에서 시각이 $\mathbb{Z}^d$, 상태가 $\{-1, 1\}$일 때의 집합대수이다. $\ast$가 (2)와 같으면, $\mathcal{C}$ 위의 확률 $\mu^{\ast}_{\beta,h}$로서 모든 유한집합 $F$와 $u \in \{-1, 1\}^F$에서
   $$
   \begin{aligned}
   &\mu^{\ast}_{\beta,h}(\{\omega : \omega|_F = u\}) \\
   &\quad = 2^{-|F|}\sum_{A \subseteq F} u_A\,\langle \sigma_A \rangle^{\ast}_{\beta,h}
   \end{aligned}
   $$
   인 것이 정확히 하나 있다. 이때 $\langle f \rangle^{\ast} = \sum_{u \in \{-1, 1\}^F} f(u)\,\mu^{\ast}(\{\omega : \omega|_F = u\})$이다.
5. (외부장이 $0$ 이상일 때의 단조성) $0 \le h \le h'$, $0 \le \beta \le \beta'$이면 $0 \le \langle \sigma_A \rangle^{\mathrm{f}}_{\beta,h} \le \langle \sigma_A \rangle^{+}_{\beta,h}$이고
   $$
   \begin{aligned}
   \langle \sigma_A \rangle^{\mathrm{f}}_{\beta,h} &\le \langle \sigma_A \rangle^{\mathrm{f}}_{\beta',h'}, \\
   \langle \sigma_A \rangle^{+}_{\beta,h} &\le \langle \sigma_A \rangle^{+}_{\beta',h'}
   \end{aligned}
   $$
   이다.
6. (오른쪽 연속) $\beta$를 고정하면 $h$의 함수 $\langle f \rangle^{+}_{\beta,h}$는 모든 실수에서 오른쪽 연속이다. $h$가 $0$ 이상인 수로 고정되어 있으면 $\beta$의 함수 $\langle f \rangle^{+}_{\beta,h}$는 $[0, \infty)$의 모든 점에서 오른쪽 연속이다. 함수 $g$가 $t$에서 **오른쪽 연속**이라는 것은 $s$가 $t$로 [[one-sided-limit|오른쪽에서]] 갈 때 $g(s)$가 $g(t)$로 수렴한다는 뜻이다.
:::

:::english
Let $\beta \ge 0$ and $h$ be real, with the notation of the lattice Ising model. A pair of a finite set $F \subseteq \mathbb{Z}^d$ and a function $f : \{-1,1\}^F \to \mathbb{R}$ is called a **local function**, written $f$; $\langle f \rangle^\eta_\Lambda$ is used only when $F \subseteq \Lambda$. The following hold for local functions $f, g$ and finite $A \subseteq \mathbb{Z}^d$.

1. (Existence of the limits) As $n \to \infty$, $\langle f \rangle^+_{\Lambda_n;\beta,h}$ and $\langle f \rangle^-_{\Lambda_n;\beta,h}$ converge; the limits are written $\langle f \rangle^+_{\beta,h}$ and $\langle f \rangle^-_{\beta,h}$. If $h \ge 0$, then $\langle f \rangle^{\mathrm{f}}_{\Lambda_n;\beta,h}$ also converges, to $\langle f \rangle^{\mathrm{f}}_{\beta,h}$. Clear subscripts are dropped.
2. (How the region grows) Let the superscript $\ast$ be $+$ or $-$, or also $\mathrm{f}$ if $h \ge 0$.
   - (i) For every $\varepsilon > 0$ there is an integer $k \ge 0$ with $F \subseteq \Lambda_k$ such that $|\langle f \rangle^\ast_\Lambda - \langle f \rangle^\ast| \le \varepsilon$ for all finite $\Lambda \supseteq \Lambda_k$.
   - (ii) If $f$ is increasing, then $\langle f \rangle^+$ is the infimum of $\langle f \rangle^+_\Lambda$, and $\langle f \rangle^-$ the supremum of $\langle f \rangle^-_\Lambda$, over all nonempty finite $\Lambda \supseteq F$.
   - (iii) (Translation) For $a \in \mathbb{Z}^d$ and $f_a$ as in (1) of the lattice Ising model, $\langle f_a \rangle^\ast = \langle f \rangle^\ast$. In particular $\langle \sigma_{A+a} \rangle^\ast = \langle \sigma_A \rangle^\ast$.
3. (Properties of the limits)
   - (i) For $\ast$ as in (2), $\langle \cdot \rangle^\ast$ is linear in $f$, $\langle f \rangle^\ast \ge c$ if all values of $f$ are at least $c$, and the constant function $1$ has value $1$.
   - (ii) If $f, g$ are increasing, then $\langle f \rangle^- \le \langle f \rangle^+$ and $\langle fg \rangle^\pm \ge \langle f \rangle^\pm\langle g \rangle^\pm$; if $h \le h'$, then $\langle f \rangle^\pm_{\beta,h} \le \langle f \rangle^\pm_{\beta,h'}$.
   - (iii) $\langle \sigma_A \rangle^-_{\beta,h} = (-1)^{|A|}\langle \sigma_A \rangle^+_{\beta,-h}$.
4. (A probability on infinite configurations) Let $\mathcal{C}$ be the set algebra of subsets of $\{-1,1\}^{\mathbb{Z}^d}$ determined by finitely many coordinates, as in the path space with time set $\mathbb{Z}^d$ and states $\{-1,1\}$. For $\ast$ as in (2) there is exactly one probability $\mu^\ast_{\beta,h}$ on $\mathcal{C}$ with $\mu^\ast_{\beta,h}(\{\omega : \omega|_F = u\}) = 2^{-|F|}\sum_{A \subseteq F} u_A\langle \sigma_A \rangle^\ast_{\beta,h}$ for all finite $F$ and $u \in \{-1,1\}^F$. Moreover $\langle f \rangle^\ast = \sum_{u \in \{-1,1\}^F} f(u)\mu^\ast(\{\omega : \omega|_F = u\})$.
5. (Monotonicity for nonnegative fields) If $0 \le h \le h'$ and $0 \le \beta \le \beta'$, then $0 \le \langle \sigma_A \rangle^{\mathrm{f}}_{\beta,h} \le \langle \sigma_A \rangle^+_{\beta,h}$, $\langle \sigma_A \rangle^{\mathrm{f}}_{\beta,h} \le \langle \sigma_A \rangle^{\mathrm{f}}_{\beta',h'}$ and $\langle \sigma_A \rangle^+_{\beta,h} \le \langle \sigma_A \rangle^+_{\beta',h'}$.
6. (Right-continuity) For fixed $\beta$, $\langle f \rangle^+_{\beta,h}$ is right-continuous in $h$ at every real number. For fixed $h \ge 0$, $\langle f \rangle^+_{\beta,h}$ is right-continuous in $\beta$ at every point of $[0, \infty)$. Here $g$ is **right-continuous** at $t$ if $g(s) \to g(t)$ as $s$ tends to $t$ from the right.
:::

## 직관

상자를 키우면 플러스 경계는 멀어집니다. 증가함수의 기댓값은 그때마다 줄거나 그대로이고 아래로는 유계이니 수렴합니다. 증가함수가 아닌 국소 함수도 "$A$의 스핀이 모두 $1$"이라는 사건의 지시함수를 몇 개 섞어 만들 수 있으므로 함께 수렴합니다. 수렴하는 부분수열을 고르는 일이 없으므로, 극한은 처음부터 하나로 정해집니다.

(2)는 상자 $\Lambda_n$을 쓴 것이 편의일 뿐이라고 말합니다. 어떤 모양의 영역이든 큰 상자를 품기만 하면 값이 극한에 가깝습니다. 평행이동한 상자도 그런 영역이라서 극한은 자리에 매이지 않습니다. 유한한 상자에는 가운데와 가장자리가 있지만 극한에는 없습니다.

(4)는 이 수들을 무한한 스핀 배열을 뽑는 하나의 확률로 읽을 수 있게 합니다. 이 강의에서는 수들만 있으면 되는 때가 많고, 배열 전체를 떠올리는 것이 편할 때 $\mu^{+}$와 $\mu^{-}$를 씁니다. 두 확률이 같은지 다른지가 다음 물음입니다.

(6)에서 연속이 한쪽뿐인 것은 우연이 아닙니다. 줄어드는 연속함수들의 극한은 갑자기 뛸 수 있는데, 단조증가하면 뛰어오른 뒤의 값을 갖습니다.

## 증명

:::idea
$n_B(\sigma) = \prod_{x \in B}\frac{1 + \sigma_x}{2}$는 증가함수이고, 모든 국소 함수는 이런 함수의 유한한 선형결합이다. 증가함수에서는 플러스 경계 조건의 기댓값이 영역에 대하여 줄어든다.
:::

:::hint
$\sigma_x = 2n_{\{x\}} - 1$을 곱해 펼쳐라.
:::

:::hint
(6)에서는 $\langle n_B \rangle^{+}$가 매개변수에 대하여 연속이고 단조증가하는 함수들의 하한이라는 것을 쓴다. $\beta$에 대한 단조성은 $n_B$를 $\sigma_C$의 $0$ 이상인 결합으로 적으면 나온다.
:::

:::proof
격자 위의 이징 모형과 경계 조건의 번호는 "격자 (n)", [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 번호는 "이징 (n)"으로 쓴다.

**준비.** 유한집합 $B$에 대하여 $n_B(\sigma) = \prod_{x \in B}\frac{1 + \sigma_x}{2}$로 두자. 이것은 $B$의 스핀이 모두 $1$일 때 $1$, 아니면 $0$이므로 증가함수이다. [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (4)에 의해
$$
\begin{aligned}
n_B &= 2^{-|B|}\sum_{C \subseteq B} \sigma_C, \\
\sigma_A &= (-1)^{|A|}\prod_{x \in A}(1 - 2n_{\{x\}}) \\
&= (-1)^{|A|}\sum_{B \subseteq A} (-2)^{|B|}\,n_B
\end{aligned}
$$
이다. 이징 (5)의 (ii)에 의해 $\{-1, 1\}^F$ 위의 모든 함수는 $\sigma_A$($A \subseteq F$)의 선형결합이므로 $n_B$($B \subseteq F$)의 선형결합이다.

**(1), (2)의 (i), (ii).** $f$가 증가함수라 하자. 격자 (5)의 (iii)에 의해 $F \subseteq \Lambda \subseteq \Lambda'$이면 $\langle f \rangle^{+}_{\Lambda'} \le \langle f \rangle^{+}_{\Lambda}$이다. $\langle f \rangle^{+}_{\Lambda}$는 $f$의 최솟값 이상이므로 하한 $L$이 있다. $0 < \varepsilon$이면 $\langle f \rangle^{+}_{\Lambda^0} \le L + \varepsilon$인 유한집합 $\Lambda^0$이 있고, $\Lambda^0 \subseteq \Lambda_k$인 $k$를 잡으면 $\Lambda_k \subseteq \Lambda$인 모든 유한집합 $\Lambda$에서 $L \le \langle f \rangle^{+}_{\Lambda} \le L + \varepsilon$이다. 특히 $\langle f \rangle^{+}_{\Lambda_n}$은 $L$로 수렴한다. 마이너스 경계 조건에서는 $\langle f \rangle^{-}_{\Lambda}$가 영역에 대하여 줄지 않으므로 같은 논증이 상한에 대하여 된다. 일반적인 $f$는 증가함수 $n_B$의 유한한 선형결합이므로, $n_B$마다 얻은 $k$ 가운데 가장 큰 것을 쓰면 (1)과 (2)의 (i)이 나온다.

$0 \le h$이고 자유 경계 조건이면 격자 (6)에 의해 $\langle \sigma_A \rangle^{\mathrm{f}}_{\Lambda}$가 영역에 대하여 줄지 않고 $1$ 이하이므로, $\sigma_A$에 대하여 같은 논증을 쓰고 $f$를 $\sigma_A$의 선형결합으로 적는다.

**(2)의 (iii).** 격자 (1)에 의해 $\langle f_a \rangle^{\ast}_{\Lambda_n + a} = \langle f \rangle^{\ast}_{\Lambda_n}$이다. $k$가 무엇이든 $n$이 $k + \max_i |a(i)|$ 이상이면 $\Lambda_k \subseteq \Lambda_n + a$이므로, (i)에 의해 왼쪽은 $n$이 커질 때 $\langle f_a \rangle^{\ast}$로 수렴한다. 오른쪽은 $\langle f \rangle^{\ast}$로 수렴한다.

**(3)** (i)과 (ii)는 유한한 $\Lambda_n$에서의 같은 성질과 격자 (5)의 (i), (ii), (iv)에서 극한을 취한 것이다([[limit-of-sum-and-product|극한의 사칙연산]], [[limits-preserve-inequalities|극한과 부등식]]). (iii)은 격자 (4)의 극한이다.

**(4)** $\pi_F(u) = \langle \mathbf{1}_u \rangle^{\ast}$로 두자. $\mathbf{1}_u$는 $\{-1, 1\}^F$에서 $u$에서만 값이 $1$이고 다른 곳에서 $0$인 함수이다. 이징 (5)의 (i)에 의해 $\pi_F(u)$는 진술의 오른쪽이다. (3)의 (i)에 의해 $0 \le \pi_F(u)$이고 $\sum_u \pi_F(u) = \langle 1 \rangle^{\ast} = 1$이다. $F \subseteq G$이면 $\{-1, 1\}^G$ 위의 함수로서 $\mathbf{1}_u$는 $v|_F = u$인 $v$에 대한 $\mathbf{1}_v$의 합이므로 $\pi_F(u) = \sum_{v|_F = u}\pi_G(v)$이다. 따라서 $(\pi_F)$는 일관된 족이다. $\mathbb{Z}^d$는 유한집합에서 가산집합으로의 함수의 집합이므로 가산집합이고([[operations-on-countable-sets|가산집합의 연산]]), 가산 시각의 경로 공간의 (2)에 의해 $\mu^{\ast}$가 정확히 하나 있다. 마지막 식은 $f = \sum_u f(u)\mathbf{1}_u$의 선형성이다.

**(5)** 격자 (6)의 부등식에서 극한을 취한다. $\langle \sigma_A \rangle^{\mathrm{f}}_{\Lambda_n;\beta,h} \le \langle \sigma_A \rangle^{\mathrm{f}}_{\Lambda_n;\beta',h'}$도 격자 (6)의 둘째 줄이다.

**(6)** $I$가 $\mathbb{R}$이거나 $[0, \infty)$이고, $g_n : I \to \mathbb{R}$가 연속이고 단조증가하며, 모든 $t \in I$에서 $g(t)$가 $g_n(t)$들의 하한인 실수라 하자. 그러면 $g$는 단조증가하고 오른쪽 연속이다. $t \in I$, $0 < \varepsilon$이면 $g_n(t) < g(t) + \varepsilon$인 $n$이 있고, $g_n$이 연속이므로 $t \le s < t + \delta$이면 $g_n(s) < g(t) + \varepsilon$인 양수 $\delta$가 있다. 이런 $s$에서 $g(t) \le g(s) \le g_n(s) < g(t) + \varepsilon$이다.

$B$가 유한집합이고 $B \subseteq \Lambda_n$이라 하자. 이징 (8)에 의해 $\langle n_B \rangle^{+}_{\Lambda_n;\beta,h}$는 $h$에 대하여, 그리고 $\beta$에 대하여 연속이다. $h$에 대하여 단조증가하는 것은 격자 (5)의 (iv)이다. $h$가 $0$ 이상으로 고정되어 있으면 $n_B = 2^{-|B|}\sum_{C \subseteq B}\sigma_C$이므로 격자 (6)에 의해 $\beta$에 대해서도 단조증가한다. (2)의 (ii)와 그 증명에 의해 $\langle n_B \rangle^{+}$는 $n$에 대한 하한이므로 오른쪽 연속이다. $f$는 $n_B$의 유한한 선형결합이므로 역시 오른쪽 연속이다.
:::

## 예시와 반례

:::example[역온도가 0인 경우]
$\beta = 0$이면 격자 위의 이징 모형의 (3)에 의해 모든 영역과 모든 경계 조건에서 $\langle \sigma_A \rangle_{\Lambda} = (\tanh h)^{|A|}$이므로 극한도 그렇습니다. $p = \frac{1}{2}(1 + \tanh h)$로 두면 (4)의 확률은 점마다 독립으로 확률 $p$로 $1$을 뽑는 것입니다. $u$에서 값이 $1$인 점이 $j$개이고 $-1$인 점이 $l$개이면 $\mu^{+}(\{\omega : \omega|_F = u\}) = p^j(1 - p)^l$입니다.
:::

:::counterexample[단조증가하는 연속함수의 하한은 왼쪽 연속이 아닐 수 있다]
$g_n(t) = \min\{1, \max\{0, 1 + nt\}\}$는 연속이고 단조증가합니다. $t \ge 0$이면 모든 $n$에서 값이 $1$이고, $t < 0$이면 $n$이 크면 값이 $0$입니다. 하한은 $t < 0$에서 $0$, $t \ge 0$에서 $1$인 함수라서 $0$에서 오른쪽 연속이지만 왼쪽 연속은 아닙니다. (6)이 오른쪽만 말하는 까닭입니다.
:::

## 확인 질문

:::check[증가함수의 극한에서 마이너스 쪽은 어느 쪽 연속인가?]
(3)의 (iii)에 의해 $\langle \sigma_A \rangle^{-}_{\beta,h} = (-1)^{|A|}\langle \sigma_A \rangle^{+}_{\beta,-h}$이므로, $h$의 함수로서 왼쪽 연속입니다. $h$가 왼쪽에서 다가가면 $-h$는 오른쪽에서 다가갑니다.
:::

:::check[두 스핀의 상관은 두 스핀이 멀어도 음이 아닌가?]
그렇습니다. $\sigma_x$와 $\sigma_y$는 증가함수이므로 (3)의 (ii)에 의해 $\langle \sigma_x\sigma_y \rangle^{+} - \langle \sigma_x \rangle^{+}\langle \sigma_y \rangle^{+} \ge 0$입니다. 외부장의 부호와 거리는 상관없습니다.
:::
