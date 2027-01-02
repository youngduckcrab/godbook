---
title: 온라인 학습에서 통계적 학습으로
title_en: Online-to-Batch Conversion
aliases: [온라인에서 일괄로 바꾸기, online-to-batch conversion, online to batch, from online learning to statistical learning]
kind: theorem
field: optimization
msc: ["68Q32", "68T05", "60G42"]
level: undergrad
summary: 자료분포에서 뽑은 표본을 온라인 학습기에 하나씩 보여 주고 그동안 쓴 가설들을 모은다. 볼록한 손실에서는 평균점의 위험의 기댓값이 비교할 점의 위험에 평균 후회를 더한 것 이하이다. 분류에서는 틀린 횟수가 적으면 큰 확률로 가설들의 위험의 평균이 작고, 따라서 리틀스톤 차원이 유한한 가설류는 실현가능한 자료분포에서 배울 수 있다.
requires: [supervised-learning-problem, online-classification-and-halving, standard-optimal-algorithm, littlestone-dimension, online-gradient-descent, hoeffding-inequality, finite-martingale, expectation, linearity-of-expectation, jensen-inequality, convex-function, convex-set, natural-logarithm, laws-of-logarithm, properties-of-probability, square-root-exists, product-probability-space]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "5.12절 Online-to-batch conversion, Algorithm 6 과 Theorem 37 (Online-to-batch conversion) pp.179–180"
    checked: original
    note: "(1)과 그 증명의 두 단계, 곧 앞의 표본만으로 정해지는 점의 손실의 기댓값이 위험의 기댓값이라는 것과 옌센 부등식이 같다. 출처는 비교할 점을 위험의 최소점으로 둔다."
  - ref: orabona-online-learning
    loc: "3.1 From Online Learning to Stochastic Optimization, Theorem 3.1 과 증명 pp.24–25, Example 3.2 p.25"
    checked: original
    note: "같은 정리를 손실마다 무게를 준 꼴로 적는다. 비교할 점이 아무 점이어도 된다는 것이 출처와 같다. 예시 '온라인 경사하강법과 힌지 손실'은 Example 3.2 와 같은 발상이고, 출처는 표본에서 다시 뽑아 훈련 손실을 줄이는 데 쓴다."
  - ref: hazan-online-convex-optimization
    loc: "9.2 Agnostic Learning Using OCO, Algorithm 29 와 Theorem 9.5 p.154, 증명 pp.156–158"
    checked: original
    note: "큰 확률로 성립하는 한계를 마팅게일의 집중 부등식으로 얻는 길이 (2)와 같다. 출처의 진술은 볼록한 손실의 평균 가설과 후회에 대한 것이고, (2)는 0–1 손실과 틀린 횟수에 대한 것이라 상수가 다르다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
자료분포 $\mu$, 그 표본공간 $T$, 표본 $s = (z_1, \dots, z_n)$, $P_{\mu^n}$, $\mathbb{E}_{\mu^n}$과 위험 $\operatorname{risk}_\mu$, $\operatorname{risk}_\mu^{\ell}$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이다. 이 항목에서 $T$는 표본공간이고, 시행 횟수는 표본의 길이인 자연수 $n$이다.

1. (볼록한 손실) $Z = X \times Y$ 위의 자료분포 $\mu$가 주어져 있다고 하자. $W$가 실수 위의 벡터공간의 공집합이 아닌 볼록집합이고, $\ell$이 $W$의 손실함수이며, 실수 $M$이 있어 모든 $w \in W$와 $z \in T$에서 $\ell(w, z) \le M$이고, $z \in T$마다 $w$에서의 값이 $\ell(w, z)$인 함수가 볼록이라 하자. $1 \le t \le n$마다 함수 $g_t : T^{t-1} \to W$가 주어져 있고($g_1$은 $W$의 원소 하나이다), $s \in T^n$에 대하여 $w_t = g_t(z_1, \dots, z_{t-1})$, $\bar{w} = \tfrac{1}{n}\sum_{t=1}^{n} w_t$라 하자. $u \in W$에 대하여
   $$
   \begin{aligned}
   &\operatorname{Regret}_n(u) \\
   &\quad = \sum_{t=1}^{n} \bigl(\ell(w_t, z_t) - \ell(u, z_t)\bigr)
   \end{aligned}
   $$
   라 하면
   $$
   \begin{aligned}
   &\mathbb{E}_{\mu^n}\bigl(\operatorname{risk}_\mu^{\ell}(\bar{w})\bigr) \\
   &\quad \le \operatorname{risk}_\mu^{\ell}(u) \\
   &\qquad + \frac{1}{n}\mathbb{E}_{\mu^n}\bigl(\operatorname{Regret}_n(u)\bigr)
   \end{aligned}
   $$
   이다.
2. (틀린 횟수에서 위험으로) $Y = \{0, 1\}$이고 $\mathcal{L}$이 $X$ 위의 [[online-classification-and-halving|온라인 학습기]]라 하자. $s \in T^n$과 $1 \le t \le n$에 대하여 $x$에서의 값이 $\mathcal{L}((z_1, \dots, z_{t-1}), x)$인 가설을 $h_t$라 하고, $\operatorname{mist}_{\mathcal{L}}(s)$를 $\mathcal{L}$이 $s$에서 틀린 횟수라 하자. $0 < \delta < 1$이면, 다음 부등식이 성립하는 $s$의 확률 $P_{\mu^n}$은 $\delta$ 이하이다.
   $$
   \begin{aligned}
   &\frac{1}{n}\sum_{t=1}^{n} \operatorname{risk}_\mu(h_t) \\
   &\quad \ge \frac{\operatorname{mist}_{\mathcal{L}}(s)}{n} + \sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
3. (리틀스톤 차원이 유한한 가설류) $\mathcal{H} \subseteq \{0, 1\}^X$가 공집합이 아니고 $d = \operatorname{Ldim} \mathcal{H} < \infty$이며, $\mu$가 $\mathcal{H}$로 실현가능하다고 하자. $\mathcal{L}$을 $\mathcal{H}$의 [[standard-optimal-algorithm|표준 최적 알고리즘]]으로 두고 (2)의 $h_1, \dots, h_n$을 만든다. $h_t(x) = 1$인 $t$의 개수가 $n/2$ 이상이면 $1$, 아니면 $0$을 $x$에서의 값으로 갖는 가설을 $\bar{h}$라 하자. $0 < \delta < 1$이면, 다음 두 부등식이 모두 성립하는 $s$의 확률 $P_{\mu^n}$은 $1 - \delta$ 이상이다.
   $$
   \begin{aligned}
   \frac{1}{n}\sum_{t=1}^{n} \operatorname{risk}_\mu(h_t) &\le \frac{d}{n} + \sqrt{\frac{\ln(1/\delta)}{2n}}, \\
   \operatorname{risk}_\mu(\bar{h}) &\le \frac{2d}{n} + \sqrt{\frac{2\ln(1/\delta)}{n}}
   \end{aligned}
   $$
:::

:::english
The data distribution $\mu$, its sample space $T$, samples $s = (z_1, \dots, z_n)$, $P_{\mu^n}$, $\mathbb{E}_{\mu^n}$ and the risks $\operatorname{risk}_\mu$ and $\operatorname{risk}_\mu^{\ell}$ are those of the entry on supervised learning problems. In this entry $T$ is the sample space, and the number of rounds is the length $n$ of the sample, a natural number.

1. (Convex losses) Let $\mu$ be a data distribution on $Z = X \times Y$. Let $W$ be a nonempty convex subset of a real vector space and $\ell$ a loss function for $W$; suppose there is a real $M$ with $\ell(w, z) \le M$ for all $w \in W$ and $z \in T$, and that for each $z \in T$ the function with value $\ell(w, z)$ at $w$ is convex. Let functions $g_t : T^{t-1} \to W$ be given for $1 \le t \le n$ ($g_1$ is an element of $W$), and for $s \in T^n$ put $w_t = g_t(z_1, \dots, z_{t-1})$ and $\bar{w} = \tfrac{1}{n}\sum_{t=1}^{n} w_t$. For $u \in W$ put
   $$
   \begin{aligned}
   &\operatorname{Regret}_n(u) \\
   &\quad = \sum_{t=1}^{n} \bigl(\ell(w_t, z_t) - \ell(u, z_t)\bigr).
   \end{aligned}
   $$
   Then
   $$
   \begin{aligned}
   &\mathbb{E}_{\mu^n}\bigl(\operatorname{risk}_\mu^{\ell}(\bar{w})\bigr) \\
   &\quad \le \operatorname{risk}_\mu^{\ell}(u) \\
   &\qquad + \frac{1}{n}\mathbb{E}_{\mu^n}\bigl(\operatorname{Regret}_n(u)\bigr).
   \end{aligned}
   $$
2. (From mistakes to risk) Let $Y = \{0, 1\}$ and let $\mathcal{L}$ be an online learner on $X$. For $s \in T^n$ and $1 \le t \le n$ let $h_t$ be the hypothesis with value $\mathcal{L}((z_1, \dots, z_{t-1}), x)$ at $x$, and let $\operatorname{mist}_{\mathcal{L}}(s)$ be the number of mistakes of $\mathcal{L}$ on $s$. If $0 < \delta < 1$, then the probability $P_{\mu^n}$ of the samples $s$ for which the following inequality holds is at most $\delta$.
   $$
   \begin{aligned}
   &\frac{1}{n}\sum_{t=1}^{n} \operatorname{risk}_\mu(h_t) \\
   &\quad \ge \frac{\operatorname{mist}_{\mathcal{L}}(s)}{n} + \sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
3. (Classes of finite Littlestone dimension) Let $\mathcal{H} \subseteq \{0, 1\}^X$ be nonempty with $d = \operatorname{Ldim} \mathcal{H} < \infty$, and let $\mu$ be realizable by $\mathcal{H}$. Let $\mathcal{L}$ be the standard optimal algorithm for $\mathcal{H}$ and form $h_1, \dots, h_n$ as in (2). Let $\bar{h}$ be the hypothesis with value $1$ at $x$ if the number of $t$ with $h_t(x) = 1$ is at least $n/2$, and $0$ otherwise. If $0 < \delta < 1$, then the probability $P_{\mu^n}$ of the samples $s$ for which both of the following inequalities hold is at least $1 - \delta$.
   $$
   \begin{aligned}
   \frac{1}{n}\sum_{t=1}^{n} \operatorname{risk}_\mu(h_t) &\le \frac{d}{n} + \sqrt{\frac{\ln(1/\delta)}{2n}}, \\
   \operatorname{risk}_\mu(\bar{h}) &\le \frac{2d}{n} + \sqrt{\frac{2\ln(1/\delta)}{n}}
   \end{aligned}
   $$
:::

## 직관

온라인 학습의 정리는 정답이 아무리 심술궂게 주어져도 성립합니다. 그러니 정답이 어떤 분포에서 얌전하게 나올 때에는 더 말할 것도 없습니다. 표본을 쌓아 두고 온라인 학습기에 하나씩 보여 주면, 틀린 횟수나 후회의 한계가 그대로 따라옵니다.

그것이 왜 처음 보는 자료에 대한 말이 될까요? $t$번째 가설 $h_t$는 앞의 $t - 1$개만 보고 정해졌습니다. $z_t$는 $h_t$에게 처음 보는 자료입니다. 그래서 $h_t$가 $z_t$에서 틀리는지는 $h_t$의 위험을 재는 공정한 시험입니다. 학습에 쓴 자료로 시험을 보면서도 시험이 공정한 것은, 시험을 먼저 보고 그다음에 공부하기 때문입니다.

시험 한 번의 결과는 들쭉날쭉하지만, $n$번의 결과를 모으면 위험의 평균에서 멀지 않습니다. 가설이 매번 앞의 결과에 따라 달라져 시험들이 독립이 아니므로, 독립인 합의 부등식 대신 마팅게일의 부등식을 씁니다.

끝으로 가설이 $n$개 생기는데 하나만 내놓아야 합니다. 손실이 볼록하면 평균을 내고, 분류에서는 다수결을 합니다. 다수결이 틀린 점에서는 적어도 절반의 가설이 틀렸으므로 위험은 평균의 두 배 이하입니다.

## 증명

:::idea
$w_t$나 $h_t$는 $z_t$를 보지 않고 정해지므로, $z_t$에서의 손실을 $z_t$에 대하여 평균하면 위험이 된다. (1)은 이것을 더해 옌센 부등식을 쓴다. (2)는 위험에서 손실을 뺀 것의 부분합이 마팅게일이라는 것에서 나온다.
:::

:::hint
(2)에서 $M_t = \sum_{i=1}^{t} \bigl(\operatorname{risk}_\mu(h_i) - c_i\bigr)$라 하고, $c_i$는 $h_i$가 $z_i$에서 틀리면 $1$, 맞으면 $0$으로 둡니다. 앞의 $t - 1$개를 고정하면 $M_t$는 얼마나 움직일 수 있습니까?
:::

:::proof
**(1).** $1 \le t \le n$이라 하자. $\ell(w_t, z_t)$는 $z_1, \dots, z_t$만으로 정해지고 $[0, M]$에 든다. $t \ge 2$이면 학습 문제와 위험의 (5)의 (iii)에 의해 처음 $t - 1$개와 나머지로 나누어 평균할 수 있다. $z_1, \dots, z_{t-1}$을 고정하면 $w_t$는 정해진 점이고, 같은 항목의 (5)의 (ii)에 의해 나머지에 대한 평균은 $\operatorname{risk}_\mu^{\ell}(w_t)$이다. $t = 1$이면 $w_1$이 상수이므로 (5)의 (ii)를 바로 쓴다. 따라서
$$
\mathbb{E}_{\mu^n}(\ell(w_t, z_t)) = \mathbb{E}_{\mu^n}\bigl(\operatorname{risk}_\mu^{\ell}(w_t)\bigr)
$$
이다. 또 $\mathbb{E}_{\mu^n}(\ell(u, z_t)) = \operatorname{risk}_\mu^{\ell}(u)$이다. $t$에 대하여 더하면([[linearity-of-expectation|기댓값의 선형성]]의 (5)의 (ii))
$$
\begin{aligned}
&\mathbb{E}_{\mu^n}\Bigl(\frac{1}{n}\sum_{t=1}^{n} \operatorname{risk}_\mu^{\ell}(w_t)\Bigr) \\
&\quad = \operatorname{risk}_\mu^{\ell}(u) + \frac{1}{n}\mathbb{E}_{\mu^n}\bigl(\operatorname{Regret}_n(u)\bigr)
\end{aligned}
$$
이다. 한편 $s$마다, $z \in T$에서 [[jensen-inequality|옌센 부등식]]의 (2)에 의해 $\ell(\bar{w}, z) \le \tfrac{1}{n}\sum_t \ell(w_t, z)$이고, $z$에 대하여 평균하면 $\operatorname{risk}_\mu^{\ell}(\bar{w}) \le \tfrac{1}{n}\sum_t \operatorname{risk}_\mu^{\ell}(w_t)$이다. 두 식을 합친다.

**(2).** 이산 확률공간 $(T^n, \mu^n)$에서 $T$의 원소 하나를 값으로 갖는 상수함수를 $Z_0$, $1 \le t \le n$에서 $Z_t(s) = z_t$를 [[finite-martingale|유한 시각의 마팅게일]]의 뜻의 역사의 자료로 삼는다. $h_t$가 $z_t$에서 틀리면 $c_t = 1$, 맞으면 $c_t = 0$이라 하고 $0 \le t \le n$에서
$$
M_t = \sum_{i=1}^{t} \bigl(\operatorname{risk}_\mu(h_i) - c_i\bigr)
$$
라 하자. $h_i$는 $z_1, \dots, z_{i-1}$로, $c_i$는 $z_1, \dots, z_i$로 정해지므로 $M_t$는 시각 $t$까지로 정해지고, $|M_t| \le n$이라 기댓값이 있다. $0 \le t < n$이고 $A$가 시각 $t$까지의 역사 하나가 정하는 사건이면, $A$ 위에서 $h_{t+1}$은 정해진 가설 $h$이고 $\chi_A$는 $z_1, \dots, z_t$만으로 정해진다. (1)에서처럼 나누어 평균하면 $\mathbb{E}_{\mu^n}(c_{t+1}\chi_A) = \operatorname{risk}_\mu(h)P_{\mu^n}(A)$이므로 $\mathbb{E}_{\mu^n}\bigl((M_{t+1} - M_t)\chi_A\bigr) = 0$이다. 따라서 $M_0, \dots, M_n$은 마팅게일이다.

$z_1, \dots, z_{t-1}$이 같은 두 표본에서 $M_{t-1}$과 $\operatorname{risk}_\mu(h_t)$는 같고 $c_t$만 다를 수 있으므로 $M_t$의 차는 $1$ 이하이다. [[hoeffding-inequality|회프딩 부등식]]의 (2)에 움직이는 폭의 상계를 모두 $1$로, 곧 $v = n$으로 두고 $\lambda = \sqrt{n\ln(1/\delta)/2}$를 넣으면
$$
\begin{aligned}
P_{\mu^n}(M_n \ge \lambda) &\le \exp\Bigl(-\frac{2\lambda^2}{n}\Bigr) \\
&= \delta
\end{aligned}
$$
이다. $c_1 + \cdots + c_n = \operatorname{mist}_{\mathcal{L}}(s)$이고 $\lambda/n = \sqrt{\ln(1/\delta)/(2n)}$이므로 $M_n \ge \lambda$는 (2)의 부등식과 같은 말이다.

**(3).** $\operatorname{risk}_\mu(h) = 0$인 $h \in \mathcal{H}$를 하나 잡으면, 학습 문제와 위험의 (4)의 (ii)에 의해 확률 $1$로 모든 $i$에서 $h(x_i) = y_i$이다. 그런 $s$는 $\mathcal{H}$로 실현되므로 표준 최적 알고리즘의 (1)에 의해 $\operatorname{mist}_{\mathcal{L}}(s) \le d$이다. 이것이 성립하지 않는 사건의 확률은 $0$이고 (2)의 사건의 확률은 $\delta$ 이하이므로, $1 - \delta$ 이상의 확률로 첫 부등식이 성립한다.

$(x, y) \in T$에서 $\bar{h}(x) \ne y$이면 $h_t(x) \ne y$인 $t$가 $n/2$개 이상이다. 곧 $\bar{h}$의 0–1 손실은 $h_1, \dots, h_n$의 0–1 손실의 평균의 두 배 이하이다. $\mu$에 대하여 평균하면 $\operatorname{risk}_\mu(\bar{h}) \le \tfrac{2}{n}\sum_t \operatorname{risk}_\mu(h_t)$이므로, 첫 부등식이 성립하는 모든 $s$에서 둘째 부등식도 성립한다. $2\sqrt{\ln(1/\delta)/(2n)} = \sqrt{2\ln(1/\delta)/n}$이다.
:::

## 예시와 반례

:::example[온라인 경사하강법과 힌지 손실]
$W = \{w \in \mathbb{R}^k : \lVert w \rVert \le 1\}$이고 $T$의 모든 $(x, y)$에서 $\lVert x \rVert \le 1$, $y \in \{1, -1\}$이라 합시다. $\ell(w, (x, y)) = \max\{0,\ 1 - y\langle w, x \rangle\}$은 $w$에 대하여 볼록이고 $2$ 이하입니다. $y\langle w, x \rangle < 1$이면 $-yx$가, 아니면 $0$이 부분기울기이므로 $G = 1$, $D = 2$로 둘 수 있습니다. [[online-gradient-descent|온라인 경사하강법]]의 (3)에서 걸음을 $\tfrac{2}{\sqrt{n}}$로 하면 후회는 늘 $2\sqrt{n}$ 이하이고, (1)에 의해 평균점의 위험의 기댓값은 $W$의 어느 점의 위험보다도 $\tfrac{2}{\sqrt{n}}$ 넘게 크지 않습니다. 표본을 한 번씩만 보고도 그렇습니다.
:::

:::example[수를 넣어 보기]
$d = 10$, $n = 10000$, $\delta = 0.05$라 합시다. (3)의 첫 부등식의 오른쪽은 $0.001 + 0.0122 \approx 0.0132$이고 둘째는 그 두 배인 약 $0.0265$입니다. 틀린 횟수에서 오는 항보다 우연에서 오는 항이 훨씬 큽니다.
:::

:::counterexample[마지막 가설만 내놓으면]
$h_n$의 위험이 작다는 말은 어디에도 없습니다. $X = \{1\}$이고 $(1, 0)$의 확률이 $1$이라 합시다. 앞에서 본 자료가 꼭 $n - 1$개일 때만 $1$이라고 예측하고 나머지 때에는 $0$이라고 예측하는 온라인 학습기는 $n$번 가운데 마지막에 한 번만 틀립니다. 위험의 평균은 $\tfrac{1}{n}$이지만 $h_n$의 위험은 $1$입니다.
:::

:::counterexample[역은 성립하지 않는다]
자연수 위의 문턱값 가설류는 VC 차원이 $1$이지만 리틀스톤 차원이 $\infty$입니다([[littlestone-dimension|리틀스톤 차원]]의 (6)의 (ii)). (3)은 이 가설류에 아무것도 말하지 않습니다. 그러나 표본에서 얻는 규칙의 위험은 다른 길로 막을 수 있습니다. 온라인 학습은 정답을 내는 쪽이 심술궂어도 되는 더 어려운 문제입니다.
:::

## 확인 질문

:::check[(2)에서 $\mathcal{L}$이 표본 전체를 보고 $h_1$을 정해도 됩니까?]
안 됩니다. $h_t$가 $z_t$를 보지 않고 정해졌다는 것이 증명의 핵심입니다. $z_t$를 보고 정한 가설은 $z_t$를 외워 맞힐 수 있고, 그 자리의 손실은 위험에 대해 아무것도 말해 주지 않습니다.
:::

:::check[(1)에서 $n = 1$이면 무엇을 말합니까?]
$\bar{w} = w_1$은 표본과 무관한 점이고 후회의 기댓값은 $\operatorname{risk}_\mu^{\ell}(w_1) - \operatorname{risk}_\mu^{\ell}(u)$입니다. 두 쪽이 같아져 등식이 됩니다.
:::
