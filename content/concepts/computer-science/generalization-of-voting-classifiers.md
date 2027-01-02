---
title: 투표 분류기의 일반화 한계
title_en: Generalization of Voting Classifiers
aliases: [투표 분류기의 마진 한계, 에이다부스트의 일반화 한계, 볼록 결합의 일반화, margin bound for voting classifiers, generalization error of boosting]
kind: theorem
field: computer-science
msc: ["68Q32", "68T05", "60E15"]
level: undergrad
summary: VC 차원이 d 인 분류기들의 볼록 결합이 틀릴 확률은, 표본에서 마진이 θ 에 못 미치는 점의 비율에 √(d ln(en/d)/n)/θ 의 상수배를 더한 것으로 눌린다. 섞은 분류기의 개수는 한계에 나오지 않는다. 그래서 에이다부스트의 회를 아무리 거듭해도 복잡도를 나타내는 항은 커지지 않는다.
requires: [supervised-learning-problem, margin-generalization-bound, shattering-and-growth-function, vc-dimension, convex-hull-of-a-set, real-power, adaboost, adaboost-margin-bound, rademacher-complexity, finite-class-rademacher-bound, sauer-shelah-lemma]
proof: full
sources:
  - ref: schapire-advances-in-boosting
    loc: "3 Underlying theory, 마지막 문단, p. 447"
    checked: original
    note: "부스팅의 일반화 오차를 회수와 상관없이 마진으로 누르는 한계가 있다고 다른 논문을 들어 말로만 적는다. 이 항목은 그런 한계 하나를 라데마허 복잡도로 적고 증명한 것이며 상수는 이 항목에서 계산한 것이다."
  - ref: liang-statistical-learning-theory
    loc: "3.8 Rademacher complexity, Convex hull, p. 71"
    checked: original
    note: "유한한 함수류의 볼록 껍질은 라데마허 복잡도가 같다는 성질을 적는다. 증명의 둘째 단계가 이것이다. 여기서는 분류기의 모임이 무한해도 되고, 표본에서의 값의 벡터로 된 유한집합의 볼록 껍질에 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
자료분포 $\mu$, $P_\mu$, $P_{\mu^n}$, 위험 $\operatorname{risk}_\mu$는 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, $\operatorname{err}_s^\theta(f) = \frac1n|\{i : y_if(x_i) < \theta\}|$는 [[margin-generalization-bound|마진 한계]], 성장함수 $\operatorname{growth}$는 [[shattering-and-growth-function|부서지는 집합과 성장함수]], VC 차원은 [[vc-dimension|VC 차원]], 볼록 껍질 $\operatorname{conv}$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 것이다. 수 $e$는 [[real-power|양수의 실수 거듭제곱]]의 것이다.

$X$가 공집합이 아닌 집합, $Y = \{1, -1\}$, $Z = X \times Y$이고 $\mu$는 $Z$ 위의 자료분포라 하자. $\mathcal{B}$는 $X$에서 $\{1, -1\}$로의 함수의 공집합이 아닌 집합이고, $\operatorname{conv} \mathcal{B}$는 $\mathbb{R}^X$에서 만든다. $n$은 자연수, $0 < \delta < 1$이고 $\theta$는 양의 실수이다.

1. (성장함수로 쓴 한계) 다음 부등식이 모든 $f \in \operatorname{conv} \mathcal{B}$에서 성립하는 $s \in Z^n$의 확률 $P_{\mu^n}$은 $1 - \delta$ 이상이다.
   $$
   \begin{aligned}
   &P_\mu(yf(x) \le 0) \\
   &\quad \le \operatorname{err}_s^\theta(f) + \frac{2}{\theta}\sqrt{\frac{2\ln \operatorname{growth}_{\mathcal{B}}(n)}{n}} \\
   &\qquad + \sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
2. (VC 차원으로 쓴 한계) $d$가 자연수이고 $\operatorname{VCdim} \mathcal{B} \le d \le n$이면, 다음 부등식이 모든 $f \in \operatorname{conv} \mathcal{B}$에서 성립하는 $s$의 확률 $P_{\mu^n}$은 $1 - \delta$ 이상이다.
   $$
   \begin{aligned}
   &P_\mu(yf(x) \le 0) \\
   &\quad \le \operatorname{err}_s^\theta(f) + \frac{2}{\theta}\sqrt{\frac{2d\ln(en/d)}{n}} \\
   &\qquad + \sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
3. (에이다부스트) (2)의 부등식이 모든 $f \in \operatorname{conv} \mathcal{B}$에서 성립하는 $s$를 생각하자. $b_1, \dots, b_T \in \mathcal{B}$가 $s$에서의 [[adaboost|에이다부스트]]의 $T$회 실행이고 $h_g$가 그 투표 분류기이며, $\gamma \ge \theta$인 실수 $\gamma$가 있어 모든 $t$에서 $\gamma_t \ge \gamma$이면
   $$
   \begin{aligned}
   &\operatorname{risk}_\mu(h_g) \\
   &\quad \le \rho_\theta(\gamma)^T + \frac{2}{\theta}\sqrt{\frac{2d\ln(en/d)}{n}} \\
   &\qquad + \sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
   이다. 여기서 $\rho_\theta(\gamma) = \sqrt{(1 - 2\gamma)^{1 - \theta}(1 + 2\gamma)^{1 + \theta}}$는 [[adaboost-margin-bound|에이다부스트의 마진]]의 것이고 $1$보다 작다.
:::

:::english
The data distribution $\mu$, $P_\mu$, $P_{\mu^n}$ and the risk $\operatorname{risk}_\mu$ are as in the entry on the learning problem and risk, $\operatorname{err}_s^\theta(f) = \frac1n|\{i : y_if(x_i) < \theta\}|$ as in the entry on the margin bound, and the growth function, the VC dimension, the convex hull $\operatorname{conv}$ and the number $e$ as in their entries.

Let $X$ be a nonempty set, $Y = \{1, -1\}$, $Z = X \times Y$ and $\mu$ a data distribution on $Z$. Let $\mathcal{B}$ be a nonempty set of functions from $X$ to $\{1, -1\}$, with $\operatorname{conv} \mathcal{B}$ taken in $\mathbb{R}^X$. Let $n$ be a natural number, $0 < \delta < 1$ and $\theta$ a positive real number.

1. (With the growth function) The probability $P_{\mu^n}$ of the $s \in Z^n$ for which the following holds for all $f \in \operatorname{conv} \mathcal{B}$ is at least $1 - \delta$.
   $$
   \begin{aligned}
   &P_\mu(yf(x) \le 0) \\
   &\quad \le \operatorname{err}_s^\theta(f) + \frac{2}{\theta}\sqrt{\frac{2\ln \operatorname{growth}_{\mathcal{B}}(n)}{n}} \\
   &\qquad + \sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
2. (With the VC dimension) If $d$ is a natural number and $\operatorname{VCdim} \mathcal{B} \le d \le n$, then the probability $P_{\mu^n}$ of the $s$ for which the following holds for all $f \in \operatorname{conv} \mathcal{B}$ is at least $1 - \delta$.
   $$
   \begin{aligned}
   &P_\mu(yf(x) \le 0) \\
   &\quad \le \operatorname{err}_s^\theta(f) + \frac{2}{\theta}\sqrt{\frac{2d\ln(en/d)}{n}} \\
   &\qquad + \sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
3. (AdaBoost) Consider an $s$ for which the inequality of (2) holds for all $f \in \operatorname{conv} \mathcal{B}$. Let $b_1, \dots, b_T \in \mathcal{B}$ be a run of $T$ rounds of AdaBoost on $s$ with voting classifier $h_g$, and let $\gamma \ge \theta$ be a real number with $\gamma_t \ge \gamma$ for all $t$. Then
   $$
   \begin{aligned}
   &\operatorname{risk}_\mu(h_g) \\
   &\quad \le \rho_\theta(\gamma)^T + \frac{2}{\theta}\sqrt{\frac{2d\ln(en/d)}{n}} \\
   &\qquad + \sqrt{\frac{\ln(1/\delta)}{2n}}.
   \end{aligned}
   $$
   Here $\rho_\theta(\gamma) = \sqrt{(1 - 2\gamma)^{1 - \theta}(1 + 2\gamma)^{1 + \theta}}$ is as in the entry on the margins of AdaBoost and is less than $1$.
:::

## 직관

분류기를 많이 섞을수록 투표는 복잡해집니다. 섞은 개수만큼 조절할 수가 늘어나므로, 회를 거듭하면 표본에 지나치게 맞추어질 것이라고 걱정할 만합니다. 그런데 볼록 껍질의 라데마허 복잡도는 처음 모임의 것과 같습니다. 볼록 결합으로 잡음에 맞추어 보아도, 섞기 전의 함수 하나로 맞추는 것보다 낫지 않기 때문입니다.

그 대신 값을 치르는 곳이 있습니다. 틀린 점이 아니라 마진이 $\theta$에 못 미치는 점을 세어야 합니다. 아슬아슬하게 이긴 점은 틀린 점과 함께 셉니다. $\theta$를 크게 잡으면 그런 점이 늘고, 작게 잡으면 둘째 항의 $\frac{2}{\theta}$가 커집니다.

에이다부스트에서는 두 이야기가 이어집니다. 가중 오차가 늘 $\frac12$보다 $\theta$ 이상 작으면, 마진이 $\theta$에 못 미치는 점의 비율의 상계는 회를 거듭할수록 줄고 나머지 두 항은 회수와 상관없습니다. 그래서 훈련 오차가 $0$이 된 뒤에 그런 회를 더하더라도 (3)의 상계는 커지지 않습니다.

## 증명

:::idea
마진 한계를 $F = \operatorname{conv} \mathcal{B}$에 쓴다. 표본에서 본 $F$는 유한집합 $\mathcal{B}(x)$의 볼록 껍질이므로 라데마허 복잡도가 $\mathcal{B}(x)$의 것과 같고, 이 집합의 원소의 개수는 성장함수 이하이다.
:::

:::hint
$f$를 $(f(x_1), \dots, f(x_n))$으로 보내는 것은 선형사상입니다. 선형사상은 볼록 껍질을 볼록 껍질로 보냅니다.
:::

:::hint
성분이 $1$ 또는 $-1$인 $\mathbb{R}^n$의 점은 노름이 $\sqrt n$입니다.
:::

:::proof
**(1)의 증명.** $F = \operatorname{conv} \mathcal{B}$라 하자. $f \in F$이면 볼록 계수의 합이 $1$이고 $\mathcal{B}$의 함수의 값이 $1$이거나 $-1$이므로 모든 $x \in X$에서 $|f(x)| \le 1$이다. [[margin-generalization-bound|마진 한계]]의 (1)을 $\gamma$ 대신 $\theta$로 쓰면, 다음 부등식이 모든 $f \in F$에서 성립하는 $s$의 확률은 $1 - \delta$ 이상이다.
$$
\begin{aligned}
&P_\mu(yf(x) \le 0) \\
&\quad \le \operatorname{err}_s^\theta(f) + \frac{2}{\theta}\mathfrak{R}_{\mu, n}(F) \\
&\qquad + \sqrt{\frac{\ln(1/\delta)}{2n}}
\end{aligned}
$$
여기서 $\mathfrak{R}_{\mu, n}(F)$는 [[rademacher-complexity|라데마허 복잡도]] $\mathfrak{R}_s(F)$의 기댓값이다. 모든 $s \in Z^n$에서
$$
\mathfrak{R}_s(F) \le \sqrt{\frac{2\ln \operatorname{growth}_{\mathcal{B}}(n)}{n}}
$$
임을 보이면 된다.

$s = ((x_1, y_1), \dots, (x_n, y_n))$이라 하고 $f \in \mathbb{R}^X$를 $(f(x_1), \dots, f(x_n))$으로 보내는 선형사상 $\mathbb{R}^X \to \mathbb{R}^n$을 $L$이라 하자. 볼록 껍질 항목의 (4)에 의해 $L(F) = \operatorname{conv} L(\mathcal{B})$이므로, 라데마허 복잡도 항목의 (4)에 의해
$$
\begin{aligned}
\mathfrak{R}_s(F) &= \mathfrak{R}(\operatorname{conv} L(\mathcal{B})) \\
&= \mathfrak{R}(L(\mathcal{B}))
\end{aligned}
$$
이다. $L(\mathcal{B})$는 열 $(b(x_1), \dots, b(x_n))$ 전체의 집합이므로 원소의 개수가 $1$ 이상 $\operatorname{growth}_{\mathcal{B}}(n)$ 이하이고, 그 원소의 노름은 모두 $\sqrt n$이다. [[finite-class-rademacher-bound|유한집합의 라데마허 복잡도]]의 (1)을 $r = \sqrt n$으로 쓰면 원하는 부등식을 얻는다.

**(2)의 증명.** [[sauer-shelah-lemma|사우어–셸라흐 보조정리]]의 (2)에 의해 $\operatorname{growth}_{\mathcal{B}}(n) \le (en/d)^d$이므로 $\ln \operatorname{growth}_{\mathcal{B}}(n) \le d\ln(en/d)$이다. 이것을 (1)에 넣는다.

**(3)의 증명.** $f = g/(\alpha_1 + \dots + \alpha_T)$로 두면 에이다부스트의 마진 항목에서처럼 $f$는 $b_1, \dots, b_T$의 볼록 결합이므로 $f \in \operatorname{conv} \mathcal{B}$이다. $h_g(x) \ne y$이면 $yg(x) \le 0$이고(에이다부스트와 훈련 오차의 (4)의 증명에서 $x_i$, $y_i$ 대신 $x$, $y$를 쓴다), $\alpha_1 + \dots + \alpha_T > 0$이므로 $yf(x) \le 0$이다. 따라서
$$
\operatorname{risk}_\mu(h_g) \le P_\mu(yf(x) \le 0)
$$
이다. $0 < \theta \le \gamma$이므로 에이다부스트의 마진의 (3)에 의해
$$
\begin{aligned}
\operatorname{err}_s^\theta(f) &\le \frac{|\{i : y_if(x_i) \le \theta\}|}{n} \\
&\le \rho_\theta(\gamma)^T
\end{aligned}
$$
이고, 그 항목의 (2)에 의해 $\rho_\theta(\gamma) < 1$이다. 이 둘을 (2)의 부등식에 넣으면 된다.
:::

## 예시와 반례

:::example[수로 본 크기]
$d = 2$, $\theta = 0.1$, $n = 10^6$이면 (2)의 둘째 항은 $20\sqrt{4\ln(5 \cdot 10^5e)/10^6} \approx 0.150$이고, $\delta = 0.01$일 때 셋째 항은 약 $0.0015$입니다. 표본이 백만 개여도 상계가 $0.15$쯤입니다. 이 한계는 섞은 분류기의 개수가 중요하지 않은 까닭을 설명해 주지만, 실제로 틀릴 확률을 정확히 어림해 주지는 않습니다.
:::

:::example[함수가 하나뿐인 모임]
$\mathcal{B} = \{b\}$이면 $\operatorname{conv} \mathcal{B} = \{b\}$이고 성장함수는 $1$이므로 (1)의 둘째 항은 $0$입니다. $0 < \theta \le 1$이면 $\operatorname{err}_s^\theta(b)$는 $b$가 표본에서 틀린 비율이고, (1)은 가설 하나를 미리 정해 두었을 때의 한계가 됩니다.
:::

:::counterexample[마진을 세지 않으면]
$\operatorname{err}_s^\theta(f)$를 틀린 점의 비율 $\frac1n|\{i : y_if(x_i) \le 0\}|$으로 바꾸면 둘째 항의 $\theta$를 마음대로 고를 수 있게 됩니다. $\theta$를 한없이 키우면 둘째 항이 사라지므로, 모든 볼록 결합에서 틀릴 확률이 표본에서 틀린 비율에 셋째 항을 더한 것 이하라는 말이 됩니다. 이것은 거짓입니다. $X$가 점 $2n$개의 집합이고 $\mathcal{B}$가 $X$에서 $\{1, -1\}$로의 함수 전체이며 $\mu$가 점 $(x, 1)$($x \in X$) 위의 균등 분포라 합시다. 어떤 $s$에서든 표본에 나온 점에서는 $1$, 나머지에서는 $-1$인 함수는 표본을 모두 맞추지만 틀릴 확률이 $\frac12$ 이상입니다. $n$이 크면 셋째 항은 $\frac12$보다 작습니다.
:::

## 확인 질문

:::check[θ > 1 이면 (1)은 무엇을 말하는가?]
$|f(x_i)| \le 1 < \theta$이므로 모든 점의 마진이 $\theta$에 못 미치고 $\operatorname{err}_s^\theta(f) = 1$입니다. 오른쪽이 $1$ 이상이므로 아무것도 말하지 않습니다.
:::

:::check[(3)에서 회수 T 를 두 배로 늘리면 오른쪽의 어느 항이 바뀌는가?]
첫째 항만 $\rho_\theta(\gamma)^T$에서 $\rho_\theta(\gamma)^{2T}$로 작아집니다. 늘린 회에서도 $\gamma_t \ge \gamma$여야 합니다.
:::
