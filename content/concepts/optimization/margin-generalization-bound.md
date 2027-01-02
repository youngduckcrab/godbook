---
title: 마진 한계
title_en: The Margin Bound
aliases: [마진 일반화 한계, 경사 손실, margin bound, margin-based generalization bound, ramp loss, margin loss]
kind: theorem
field: optimization
msc: ["68Q32", "68T05", "60E15"]
level: undergrad
summary: 표본에서 마진이 모자란 점의 비율에, 함수류의 라데마허 복잡도를 마진으로 나눈 것을 더하면, 보지 못한 자료에서 부호를 틀릴 확률의 상계가 된다. 노름을 제한한 선형함수에서는 상계에 공간의 차원이 나오지 않는다. 마진을 표본을 본 뒤에 고르려면 복잡도의 항이 두 배가 되고 로그의 로그만큼이 더해진다.
requires: [linear-classifier-and-margin, supervised-learning-problem, rademacher-complexity, rademacher-generalization-bound, rademacher-contraction-inequality, rademacher-complexity-of-linear-classes, lipschitz-continuity, inner-product-space, norm-in-inner-product-space, cauchy-schwarz-inequality, natural-logarithm, laws-of-logarithm, properties-of-probability, linearity-of-expectation, telescoping-sum, square-root-exists, maximum-of-finite-set]
proof: full
sources:
  - ref: ma-machine-learning-theory-notes
    loc: "5.1.2 Formalizing margin theory, (5.1)–(5.2) p.48, (5.3)–(5.13) pp.48–49, Remark 5.4 p.50, Remark 5.6 p.51, (5.40) p.53"
    checked: original
    note: "경사 손실 (5.1)로 틀릴 확률을 누르고 수축 부등식으로 복잡도에서 손실을 떼어 내는 길이 출처와 같다. 출처의 (5.5)는 경험 라데마허 복잡도를 쓰는 (2)의 꼴이다. 출처는 γ 를 표본의 가장 작은 마진으로 두어 (5.11)을 얻은 뒤, 표본에 따라 달라지는 γ 를 쓸 수 없다는 것을 Remark 5.4 에서 짚고 γ 의 값 여러 개에 합집합의 어림을 쓰는 길을 윤곽만 적는다. (4)는 그 길을 상수까지 적은 것이다. (5.40)은 선형함수의 복잡도를 넣은 꼴이며 (3), (4)와 이어진다."
  - ref: liang-statistical-learning-theory
    loc: "3.12 Norm-constrained hypothesis classes (Lecture 7), (271)–(277), Theorem 13 pp.85–86"
    checked: original
    note: "경사 손실이 마진 0 과 마진 γ 의 계단 손실 사이에 있다는 (277)이 (1)의 증명의 첫 단계이다. Theorem 13 은 경험위험을 가장 작게 하는 벡터를 가장 좋은 벡터와 견주는 꼴이고, 여기의 부등식은 모든 함수에서 한꺼번에 성립하는 꼴이다."
  - ref: shashua-introduction-to-machine-learning
    loc: "9.2 Optimality of SVM Revisited pp.95–96"
    checked: original
    note: "마진이 클수록 일반화에 유리하다는 것을, 마진이 γ 인 초평면의 VC 차원이 R²/γ² 으로 눌린다는 증명 없는 진술로 설명한다. 이 항목은 VC 차원 대신 라데마허 복잡도를 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$X$는 공집합이 아닌 집합이고 $Y = \{1, -1\}$, $Z = X \times Y$이다. 자료분포 $\mu$와 그 표본공간 $T$, $P_\mu$, $P_{\mu^n}$, 표본 $s = ((x_1, y_1), \dots, (x_n, y_n))$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, $\mathfrak{R}_{\mu, n}$과 $\mathfrak{R}_s$는 [[rademacher-complexity|라데마허 복잡도]]의 것이다. $n$은 자연수이고 $0 < \delta < 1$이다.

$F$는 $X$에서 $\mathbb{R}$로의 함수의 공집합이 아닌 집합이고, 실수 $M$이 있어 모든 $f \in F$와 $(x, y) \in T$에서 $|f(x)| \le M$이라 하자. $f \in F$를 $(x, y)$에서의 값이 $f(x)$인 $Z$ 위의 함수로도 보고 $\mathfrak{R}_{\mu, n}(F)$, $\mathfrak{R}_s(F)$로 쓴다. $f \in F$, 실수 $\gamma > 0$과 $s \in Z^n$에 대하여
$$
\begin{aligned}
&\operatorname{err}_s^\gamma(f) \\
&\quad = \frac{|\{i : y_if(x_i) < \gamma\}|}{n}
\end{aligned}
$$
라 하자. 이것은 표본에서 $y_if(x_i)$가 $\gamma$에 못 미치는 점의 비율이다.

다음이 성립한다.

1. (정해 둔 마진) $\gamma > 0$이 실수이면, 다음 부등식이 모든 $f \in F$에서 성립하는 $s$의 확률 $P_{\mu^n}$은 $1 - \delta$ 이상이다.
   $$
   \begin{aligned}
   &P_\mu(yf(x) \le 0) \\
   &\quad \le \operatorname{err}_s^\gamma(f) + \frac{2}{\gamma}\mathfrak{R}_{\mu, n}(F) \\
   &\qquad + \sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
2. (경험 라데마허 복잡도로) $\gamma > 0$이 실수이면, 다음 부등식이 모든 $f \in F$에서 성립하는 $s$의 확률 $P_{\mu^n}$은 $1 - \delta$ 이상이다.
   $$
   \begin{aligned}
   &P_\mu(yf(x) \le 0) \\
   &\quad \le \operatorname{err}_s^\gamma(f) + \frac{2}{\gamma}\mathfrak{R}_s(F) \\
   &\qquad + 3\sqrt{\frac{\ln(2/\delta)}{2n}}
   \end{aligned}
   $$
3. (선형함수) $X = V$가 실수 위의 [[inner-product-space|내적공간]]이고 $R > 0$이며 모든 $(x, y) \in T$에서 $\lVert x \rVert \le R$이라 하자. $w \in V$에 대하여 $x$에서의 값이 $\langle w, x \rangle$인 함수의 $\operatorname{err}_s^\gamma$를 $\operatorname{err}_s^\gamma(w)$로 쓴다. $\gamma > 0$이 실수이면, 다음 부등식이 $\lVert w \rVert \le 1$인 모든 $w \in V$에서 성립하는 $s$의 확률 $P_{\mu^n}$은 $1 - \delta$ 이상이다.
   $$
   \begin{aligned}
   &P_\mu(y\langle w, x \rangle \le 0) \\
   &\quad \le \operatorname{err}_s^\gamma(w) + \frac{2R}{\gamma\sqrt{n}} + \sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
4. (표본을 본 뒤에 고르는 마진) (3)의 가정에서, 다음 부등식이 $\lVert w \rVert \le 1$인 모든 $w \in V$와 $0 < \gamma \le R$인 모든 $\gamma$에서 한꺼번에 성립하는 $s$의 확률 $P_{\mu^n}$은 $1 - \delta$ 이상이다. 여기서 $\ell_\gamma = \ln\bigl(3 + \log_2(R/\gamma)\bigr)$이고 $\log_2 t = \ln t / \ln 2$이다.
   $$
   \begin{aligned}
   &P_\mu(y\langle w, x \rangle \le 0) \\
   &\quad \le \operatorname{err}_s^\gamma(w) + \frac{4R}{\gamma\sqrt{n}} \\
   &\qquad + \sqrt{\frac{\ln(1/\delta) + 2\ell_\gamma}{2n}}
   \end{aligned}
   $$
:::

:::english
Let $X$ be a nonempty set, $Y = \{1, -1\}$ and $Z = X \times Y$. The data distribution $\mu$, its sample space $T$, the probabilities $P_\mu$ and $P_{\mu^n}$ and samples $s = ((x_1, y_1), \dots, (x_n, y_n))$ are as in the entry on supervised learning problems, and $\mathfrak{R}_{\mu, n}$ and $\mathfrak{R}_s$ as in the entry on Rademacher complexity. Let $n$ be a natural number and $0 < \delta < 1$.

Let $F$ be a nonempty set of functions from $X$ to $\mathbb{R}$, and suppose there is a real $M$ with $|f(x)| \le M$ for all $f \in F$ and $(x, y) \in T$. An $f \in F$ is also regarded as the function on $Z$ with value $f(x)$ at $(x, y)$, and we write $\mathfrak{R}_{\mu, n}(F)$ and $\mathfrak{R}_s(F)$ accordingly. For $f \in F$, real $\gamma > 0$ and $s \in Z^n$ put
$$
\begin{aligned}
&\operatorname{err}_s^\gamma(f) \\
&\quad = \frac{|\{i : y_if(x_i) < \gamma\}|}{n}.
\end{aligned}
$$
This is the fraction of points of the sample at which $y_if(x_i)$ falls short of $\gamma$.

The following hold.

1. (A margin fixed in advance) If $\gamma > 0$ is real, then the probability $P_{\mu^n}$ of the samples $s$ for which the following inequality holds for every $f \in F$ is at least $1 - \delta$.
   $$
   \begin{aligned}
   &P_\mu(yf(x) \le 0) \\
   &\quad \le \operatorname{err}_s^\gamma(f) + \frac{2}{\gamma}\mathfrak{R}_{\mu, n}(F) \\
   &\qquad + \sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
2. (With the empirical Rademacher complexity) If $\gamma > 0$ is real, then the probability $P_{\mu^n}$ of the samples $s$ for which the following inequality holds for every $f \in F$ is at least $1 - \delta$.
   $$
   \begin{aligned}
   &P_\mu(yf(x) \le 0) \\
   &\quad \le \operatorname{err}_s^\gamma(f) + \frac{2}{\gamma}\mathfrak{R}_s(F) \\
   &\qquad + 3\sqrt{\frac{\ln(2/\delta)}{2n}}
   \end{aligned}
   $$
3. (Linear functions) Let $X = V$ be a real inner product space, let $R > 0$, and suppose $\lVert x \rVert \le R$ for every $(x, y) \in T$. For $w \in V$ write $\operatorname{err}_s^\gamma(w)$ for the $\operatorname{err}_s^\gamma$ of the function with value $\langle w, x \rangle$ at $x$. If $\gamma > 0$ is real, then the probability $P_{\mu^n}$ of the samples $s$ for which the following inequality holds for every $w \in V$ with $\lVert w \rVert \le 1$ is at least $1 - \delta$.
   $$
   \begin{aligned}
   &P_\mu(y\langle w, x \rangle \le 0) \\
   &\quad \le \operatorname{err}_s^\gamma(w) + \frac{2R}{\gamma\sqrt{n}} + \sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
4. (A margin chosen after seeing the sample) Under the assumptions of (3), the probability $P_{\mu^n}$ of the samples $s$ for which the following inequality holds simultaneously for every $w \in V$ with $\lVert w \rVert \le 1$ and every $\gamma$ with $0 < \gamma \le R$ is at least $1 - \delta$. Here $\ell_\gamma = \ln\bigl(3 + \log_2(R/\gamma)\bigr)$ and $\log_2 t = \ln t / \ln 2$.
   $$
   \begin{aligned}
   &P_\mu(y\langle w, x \rangle \le 0) \\
   &\quad \le \operatorname{err}_s^\gamma(w) + \frac{4R}{\gamma\sqrt{n}} \\
   &\qquad + \sqrt{\frac{\ln(1/\delta) + 2\ell_\gamma}{2n}}
   \end{aligned}
   $$
:::

## 직관

표본을 모두 맞힌 선형 분류기가 둘 있다고 합시다. 하나는 점들 사이를 넉넉한 거리를 두고 지나가고, 다른 하나는 점들을 아슬아슬하게 비켜 갑니다. 표본에서 틀린 개수는 둘 다 $0$이지만 앞의 것을 더 믿고 싶습니다. 마진 한계는 이 느낌을 부등식으로 적은 것입니다. 표본에서 부호만 맞힌 것이 아니라 $\gamma$만큼의 여유를 두고 맞혔다면, 그 여유가 클수록 처음 보는 점에서 틀릴 확률의 상계가 작아집니다.

왜 여유를 물어야 할까요? 부호만 보는 손실은 계단처럼 뛰므로 수축 부등식을 쓸 수 없습니다. 그래서 $0$과 $\gamma$ 사이를 비스듬히 잇는 손실로 바꿉니다. 기울기가 $1/\gamma$인 이 손실은 틀리면 $1$, 여유가 $\gamma$ 이상이면 $0$입니다. 틀릴 확률은 이 손실의 평균 이하이고, 표본에서의 평균은 여유가 모자란 점의 비율 이하입니다. 두 평균의 차이를 라데마허 복잡도가 막아 주며, 기울기 $1/\gamma$이 그 앞에 곱해집니다.

(3)에서 눈여겨볼 것은 없는 글자입니다. 공간의 차원이 어디에도 나오지 않습니다. 자료가 아주 높은 차원의 벡터여도 $R/\gamma$가 크지 않으면 표본의 길이는 그 제곱의 몇 배면 충분합니다. 퍼셉트론의 실수 한계 $R^2/\gamma^2$에 나온 것과 같은 양입니다.

$\gamma$는 표본을 보기 전에 정해 두어야 합니다. 표본을 보고 나서 가장 작은 여유를 $\gamma$로 삼고 싶다면 (4)를 씁니다. $R, \tfrac{R}{2}, \tfrac{R}{4}, \dots$마다 작은 실패 확률을 나누어 주고 한꺼번에 성립하게 한 것입니다. 그 값으로 둘째 항이 두 배가 되고, 셋째 항에는 로그 안의 로그가 더해집니다.

## 증명

:::idea
계단 손실을 기울기가 $1/\gamma$인 비스듬한 손실로 위아래에서 끼운다. 이 손실을 씌운 함수류에 라데마허 복잡도의 일반화 한계를 쓰고, 수축 부등식으로 손실을 떼어 낸다. (4)는 마진을 반씩 줄여 가며 합집합의 어림을 쓴다.
:::

:::hint
$\rho(t) = \min\{1, \max\{0, 1 - t/\gamma\}\}$라 하고, $t \le 0$일 때와 $t \ge \gamma$일 때의 값을 봅시다.
:::

:::hint
(4)에서는 $\gamma_k = 2^{1-k}R$과 $\delta_k = \delta/(k(k + 1))$를 씁니다. $\delta_1 + \delta_2 + \cdots = \delta$입니다.
:::

:::proof
**경사 손실.** $\rho : \mathbb{R} \to \mathbb{R}$를 $\rho(t) = \min\{1, \max\{0, 1 - t/\gamma\}\}$로 정한다. $0 \le \rho \le 1$이고, $t \le 0$이면 $\rho(t) = 1$, $t \ge \gamma$이면 $\rho(t) = 0$이다. 두 실수에 $0$과의 최댓값이나 $1$과의 최솟값을 취해도 차의 절댓값은 늘지 않으므로 $|\rho(t) - \rho(t')| \le |t - t'|/\gamma$이다. 곧 $\rho$는 $1/\gamma$을 립시츠 상수로 갖는다. $f \in F$마다 $(x, y)$에서의 값이 $\rho(yf(x))$인 함수를 $g_f$라 하고 $G = \{g_f : f \in F\}$라 하자. $G$의 함수의 값은 $[0, 1]$에 들고, 모든 $s \in Z^n$에서
$$
\begin{aligned}
P_\mu(yf(x) \le 0) &\le \mathbb{E}_\mu(g_f), \\
\frac{1}{n}\sum_{i=1}^{n} g_f(x_i, y_i) &\le \operatorname{err}_s^\gamma(f)
\end{aligned}
$$
이다. 앞의 것은 $yf(x) \le 0$일 때 $g_f(x, y) = 1$이기 때문이고([[linearity-of-expectation|기댓값의 선형성]]의 (3)의 (ii)), 뒤의 것은 $y_if(x_i) \ge \gamma$인 항이 $0$이고 나머지 항이 $1$ 이하이기 때문이다.

**복잡도.** $(x, y) \in Z$와 $r \in \mathbb{R}$에 대하여 $\psi((x, y), r) = \rho(yr)$이라 하면 $|\psi((x, y), r) - \psi((x, y), r')| \le |r - r'|/\gamma$이다. $s \in T^n$이면 $F(s)$가 유계이므로 [[rademacher-contraction-inequality|라데마허 복잡도의 수축 부등식]]의 (2)에 의해
$$
\mathfrak{R}_s(G) \le \frac{1}{\gamma}\mathfrak{R}_s(F)
$$
이고, 기댓값을 취하면 $\mathfrak{R}_{\mu, n}(G) \le \tfrac{1}{\gamma}\mathfrak{R}_{\mu, n}(F)$이다.

**(1)과 (2).** [[rademacher-generalization-bound|라데마허 복잡도와 일반화 한계]]의 (2)를 $[0, 1]$에 값을 갖는 $G$에 쓰면, $1 - \delta$ 이상의 확률로 모든 $f \in F$에서
$$
\begin{aligned}
\mathbb{E}_\mu(g_f) &\le \frac{1}{n}\sum_{i=1}^{n} g_f(x_i, y_i) \\
&\quad + 2\mathfrak{R}_{\mu, n}(G) + \sqrt{\frac{\ln(1/\delta)}{2n}}
\end{aligned}
$$
이다. 위의 세 부등식을 넣으면 (1)이다. 같은 항목의 (3)을 쓰면 $2\mathfrak{R}_s(G) + 3\sqrt{\ln(2/\delta)/(2n)}$을 더한 부등식이 성립하고, $s \in T^n$에서 $\mathfrak{R}_s(G) \le \tfrac{1}{\gamma}\mathfrak{R}_s(F)$이므로 (2)이다.

**(3).** $F$를 $\lVert w \rVert \le 1$인 $w$가 정하는 함수 전체의 집합이라 하자. $(x, y) \in T$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $|\langle w, x \rangle| \le R$이므로 가정이 만족된다. [[rademacher-complexity-of-linear-classes|선형함수의 라데마허 복잡도]]의 (2)에 $B = 1$을 넣으면 $\mathfrak{R}_{\mu, n}(F) \le R/\sqrt{n}$이고, (1)에 넣는다.

**(4).** 자연수 $k$마다 $\gamma_k = 2^{1-k}R$, $\delta_k = \delta/(k(k+1))$라 하고, $\gamma = \gamma_k$, $\delta = \delta_k$로 쓴 (3)의 부등식이 어떤 $w$에서 깨지는 $s \in T^n$의 사건을 $E_k$라 하자. $P_{\mu^n}(E_k) \le \delta_k$이다. $\tfrac{1}{k(k+1)} = \tfrac{1}{k} - \tfrac{1}{k+1}$이므로 [[telescoping-sum|망원 합]]에 의해 $\delta_1 + \cdots + \delta_N = \delta(1 - \tfrac{1}{N+1}) \le \delta$이고, [[properties-of-probability|확률의 기본 성질]]의 (7)의 (ii)에 의해 모든 $E_k$의 합집합의 확률은 $\delta$ 이하이다.

$s$가 이 합집합에 들지 않는다고 하고 $\lVert w \rVert \le 1$, $0 < \gamma \le R$이라 하자. $\gamma_k \le \gamma$인 가장 작은 자연수 $k$를 잡는다. $k = 1$이면 $\gamma = R$이고 $\gamma < 2\gamma_1$이다. $k \ge 2$이면 $\gamma < \gamma_{k-1} = 2\gamma_k$이다. 어느 때나 $\gamma_k \le \gamma < 2\gamma_k$이므로
$$
\begin{aligned}
\operatorname{err}_s^{\gamma_k}(w) &\le \operatorname{err}_s^\gamma(w), \\
\frac{2R}{\gamma_k\sqrt{n}} &\le \frac{4R}{\gamma\sqrt{n}}
\end{aligned}
$$
이다. 또 $2^{k-1} = R/\gamma_k < 2R/\gamma$이므로 $k - 1 < 1 + \log_2(R/\gamma)$이고 $k + 1 < 3 + \log_2(R/\gamma)$이다. 따라서
$$
\begin{aligned}
\ln(1/\delta_k) &= \ln(1/\delta) + \ln(k(k+1)) \\
&\le \ln(1/\delta) + 2\ln(k+1) \\
&\le \ln(1/\delta) + 2\ell_\gamma
\end{aligned}
$$
이다. 이 셋을 $\gamma_k$, $\delta_k$로 쓴 (3)의 부등식에 넣는다.
:::

## 예시와 반례

:::example[수를 넣어 보기]
$R = 1$, $\gamma = 0.2$, $n = 10000$, $\delta = 0.05$라 합시다. (3)의 둘째 항은 $\tfrac{2}{0.2 \cdot 100} = 0.1$이고 셋째 항은 $\sqrt{\ln 20 / 20000} \approx 0.0122$입니다. 표본의 모든 점에서 $y_i\langle w, x_i \rangle \ge 0.2$인 단위벡터 $w$를 찾았다면, 틀릴 확률이 $0.113$보다 작다고 말할 수 있습니다. 표본을 보고 나서 $\gamma = 0.2$를 골랐다면 (4)를 써야 하고, 두 항의 합은 약 $0.218$입니다.
:::

:::example[최대 마진 분리에 쓰기]
라벨이 붙은 점들이 분리 가능하고 마진이 가장 큰 단위벡터의 마진이 $\gamma_*$라 합시다. (4)에 이 $w$와 $\gamma = \gamma_*$를 넣으면 $\operatorname{err}_s^{\gamma_*}(w) = 0$이므로, 틀릴 확률은 $\tfrac{4R}{\gamma_*\sqrt{n}}$에 작은 항을 더한 것 이하입니다. $y_i\langle w, x_i \rangle$은 코시–슈바르츠 부등식에 의해 $\lVert x_i \rVert$ 이하이므로, 표본의 점이 모두 $T$의 점에서 나왔다면 $\gamma_* \le R$입니다. $\gamma_*$가 클수록 이 상계는 작아집니다. 표본을 모두 맞히는 단위벡터들 가운데에서는, 저마다 자기 마진을 $\gamma$로 넣었을 때 마진이 가장 큰 것의 상계가 가장 작습니다.
:::

:::counterexample[벡터의 크기를 그냥 키우면]
$\lVert w \rVert = 1$이라 합시다. $\operatorname{err}_s^\gamma(w)$를 줄이려고 $w$를 $10w$로 바꾸면 $y_i\langle w, x_i \rangle$도 열 배가 됩니다. 그러나 (3)은 $\lVert w \rVert \le 1$인 벡터에 대한 것이라 $10w$에 바로 쓸 수 없습니다. 노름이 $10$ 이하인 벡터를 모두 허락하면 복잡도가 열 배가 되어 이득이 사라집니다.
:::

:::counterexample[뻔한 상계]
$\gamma \le 2R/\sqrt{n}$이면 (3)의 둘째 항이 $1$ 이상이라 부등식은 아무것도 말하지 않습니다. 확률은 늘 $1$ 이하이기 때문입니다. 마진이 아주 작은 분류기가 반드시 나쁘다는 뜻은 아니고, 이 방법으로는 좋다고 보증할 수 없다는 뜻입니다.
:::

## 확인 질문

:::check[(1)의 왼쪽이 선형 분류기 $h_w$의 위험보다 작을 수 있습니까?]
없습니다. 선형 분류기와 마진의 (1)에 의해 $h_w(x) \ne y$이면 $y\langle w, x \rangle \le 0$이므로 위험은 왼쪽의 확률 이하입니다. $\langle w, x \rangle = 0$인 점이 양의 확률로 나오면 왼쪽이 더 클 수 있습니다.
:::

:::check[(3)에서 $\gamma > R$로 두면 어떻게 됩니까?]
$T$의 점에서는 $y\langle w, x \rangle \le R < \gamma$이므로 $s \in T^n$이면 $\operatorname{err}_s^\gamma(w) = 1$이고 부등식은 당연히 성립합니다. (4)에서 $\gamma \le R$만 다루어도 잃는 것이 없습니다.
:::
