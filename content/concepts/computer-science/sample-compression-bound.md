---
title: 표본 압축 한계
title_en: Sample Compression Bound
aliases: [표본 압축, 압축 체계, 표본 압축에서 PAC 학습으로, sample compression scheme, compression bound, compression implies learnability]
kind: theorem
field: computer-science
msc: ["68Q32", "60E15"]
level: undergrad
summary: 표본의 점 k 개만으로 가설을 정했는데 그 가설이 표본 전체를 맞추면, 나머지 n − k 개의 점은 공정한 시험지가 된다. 그래서 그런 가설의 위험은 높은 확률로 (k ln n + ln(1/δ))/(n − k) 이하이다. 필요한 점의 개수가 표본보다 훨씬 느리게 커지면 가설류를 PAC 학습할 수 있다.
requires: [supervised-learning-problem, empirical-risk-minimization, learning-rule-and-pac-learnability, natural-logarithm, product-probability-space, number-of-functions, properties-of-probability, laws-of-exponential-function]
proof: full
sources:
  - ref: hazan-online-convex-optimization
    loc: "9.3 Learning and Compression, pp. 158–160, Definition 9.8과 Theorem 9.9, p. 159; 11.2.4, pp. 186–187; 9.5 Exercises, 6과 7, p. 163"
    checked: original
    note: "표본에서 고른 점 k 개로 정한 가설이 표본을 모두 맞추면 위험이 작다는 정리이고, 자리를 정해 놓고 나머지 점의 독립을 쓴 뒤 자리의 선택에 걸쳐 더하는 증명이 같다. 출처는 k 개의 서로 다른 자리를 고르고 한계를 8k log(T/δ)/T 로 적는다. 여기서는 같은 자리를 거듭 골라도 되는 열을 쓰고 상수를 어림하지 않은 꼴로 적었다. 11.2.4 는 점의 개수가 표본의 길이의 로그로 커지고 같은 점이 되풀이될 수 있는 경우에 이 논증을 쓴다. (3)은 그런 경우를 학습 규칙에 관한 진술로 적은 것이다. 출처 p. 159 도 표본을 모두 맞추는 k 개의 부분집합을 찾으면 PAC 학습기가 되고 그 가설이 가설류 밖에 있을 수 있다고 적는다. 예시 '가설류 밖의 가설'은 이것과 같은 발상이다. 구간을 점 몇 개로 압축하는지 묻는 둘째 확인 질문은 축에 나란한 직사각형을 점 4 개로 압축하는 연습문제 6 과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
자료분포 $\mu$, 위험 $\operatorname{risk}_\mu$, 표본, $P_{\mu^n}$, 실현가능은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, 경험위험 $\operatorname{risk}_s$는 [[empirical-risk-minimization|경험위험과 경험위험 최소화]], 학습 규칙과 PAC 학습은 [[learning-rule-and-pac-learnability|학습 규칙과 PAC 학습가능성]], $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

$X$, $Y$가 공집합이 아닌 집합이고 $Z = X \times Y$라 하자. $k$가 자연수일 때 함수 $\kappa : Z^k \to Y^X$를 생각한다. $\kappa$는 자료점 $k$개의 열마다 가설 하나를 정해 준다. $s = (z_1, \dots, z_n) \in Z^n$과 번호의 열 $J = (j_1, \dots, j_k) \in \{1, \dots, n\}^k$에 대하여
$$
z_J = (z_{j_1}, \dots, z_{j_k}) \in Z^k
$$
로 쓴다. 같은 번호가 여러 번 나와도 된다. $\operatorname{risk}_s(h) = 0$은 가설 $h$가 $s$의 모든 점을 맞춘다는 뜻이다.

1. (한계) $n > k$인 자연수 $n$과 $0 \le \varepsilon \le 1$인 실수 $\varepsilon$, $Z$ 위의 자료분포 $\mu$에 대하여
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\text{어떤 } J \in \{1, \dots, n\}^k \text{에서} \\
   &\qquad \operatorname{risk}_s(\kappa(z_J)) = 0, \\
   &\qquad \operatorname{risk}_\mu(\kappa(z_J)) > \varepsilon\bigr) \\
   &\quad \le n^k(1 - \varepsilon)^{n - k}
   \end{aligned}
   $$
   이다.
2. (확률을 정해 둔 꼴) $n > k$이고 $0 < \delta < 1$이면, 확률 $1 - \delta$ 이상으로 $\operatorname{risk}_s(\kappa(z_J)) = 0$인 모든 $J \in \{1, \dots, n\}^k$에서
   $$
   \operatorname{risk}_\mu(\kappa(z_J)) \le \frac{k\ln n + \ln(1/\delta)}{n - k}
   $$
   이다.
3. (압축에서 학습으로) $\mathcal{H} \subseteq Y^X$가 공집합이 아닌 가설류이고, 자연수 $n$마다 자연수 $k(n)$과 함수 $\kappa_n : Z^{k(n)} \to Y^X$가 정해져 있어 다음을 만족한다고 하자.
   - (i) $n$이 커질 때 $\dfrac{k(n)\ln n}{n}$은 $0$으로 수렴한다.
   - (ii) $s \in Z^n$이고 $\operatorname{risk}_s(h) = 0$인 $h \in \mathcal{H}$가 있으면, $\operatorname{risk}_s(\kappa_n(z_J)) = 0$인 $J \in \{1, \dots, n\}^{k(n)}$이 있다.

   $s \in Z^n$에 대하여 $\operatorname{risk}_s(\kappa_n(z_J)) = 0$인 가설 $\kappa_n(z_J)$ 전체의 집합을, 그런 $J$가 없으면 $\mathcal{H}$를 $\mathcal{A}(s)$라 하자. 그러면 학습 규칙 $\mathcal{A}$는 $\mathcal{H}$를 실현가능한 경우에 PAC 학습한다.
:::

:::english
Data distributions $\mu$, the risk $\operatorname{risk}_\mu$, samples, $P_{\mu^n}$ and realizability are as in the entry on the learning problem and risk, the empirical risk $\operatorname{risk}_s$ as in the entry on empirical risk minimization, learning rules and PAC learning as in the entry on PAC learnability, and $\ln$ is the natural logarithm.

Let $X$, $Y$ be nonempty sets and $Z = X \times Y$. For a natural number $k$ consider a function $\kappa : Z^k \to Y^X$; it assigns a hypothesis to every sequence of $k$ data points. For $s = (z_1, \dots, z_n) \in Z^n$ and a sequence of indices $J = (j_1, \dots, j_k) \in \{1, \dots, n\}^k$ write
$$
z_J = (z_{j_1}, \dots, z_{j_k}) \in Z^k.
$$
Repeated indices are allowed. The equation $\operatorname{risk}_s(h) = 0$ means that $h$ is correct on all points of $s$.

1. (Bound) For a natural number $n > k$, a real number $0 \le \varepsilon \le 1$ and a data distribution $\mu$ on $Z$,
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\text{for some } J \in \{1, \dots, n\}^k, \\
   &\qquad \operatorname{risk}_s(\kappa(z_J)) = 0, \\
   &\qquad \operatorname{risk}_\mu(\kappa(z_J)) > \varepsilon\bigr) \\
   &\quad \le n^k(1 - \varepsilon)^{n - k}.
   \end{aligned}
   $$
2. (With a given probability) If $n > k$ and $0 < \delta < 1$, then with probability at least $1 - \delta$, for all $J \in \{1, \dots, n\}^k$ with $\operatorname{risk}_s(\kappa(z_J)) = 0$,
   $$
   \operatorname{risk}_\mu(\kappa(z_J)) \le \frac{k\ln n + \ln(1/\delta)}{n - k}.
   $$
3. (From compression to learning) Let $\mathcal{H} \subseteq Y^X$ be a nonempty hypothesis class, and for every natural number $n$ let a natural number $k(n)$ and a function $\kappa_n : Z^{k(n)} \to Y^X$ be given such that the following hold.
   - (i) $\dfrac{k(n)\ln n}{n}$ converges to $0$ as $n$ grows.
   - (ii) If $s \in Z^n$ and $\operatorname{risk}_s(h) = 0$ for some $h \in \mathcal{H}$, then $\operatorname{risk}_s(\kappa_n(z_J)) = 0$ for some $J \in \{1, \dots, n\}^{k(n)}$.

   For $s \in Z^n$ let $\mathcal{A}(s)$ be the set of all hypotheses $\kappa_n(z_J)$ with $\operatorname{risk}_s(\kappa_n(z_J)) = 0$, and $\mathcal{H}$ if there is no such $J$. Then the learning rule $\mathcal{A}$ PAC-learns $\mathcal{H}$ in the realizable case.
:::

## 직관

시험 문제를 미리 보고 답을 외운 학생의 점수는 실력을 말해 주지 않습니다. 그러나 문제 $100$개 가운데 $3$개만 보고 만든 풀이법이 나머지 $97$개도 모두 맞힌다면 그 풀이법은 믿을 만합니다. 보지 않은 $97$개가 공정한 시험이 되기 때문입니다.

$\kappa$는 본 점 $k$개로 풀이법을 만드는 방법입니다. 자리 $J$를 미리 정해 두면, $J$에 들지 않는 점들은 $\kappa(z_J)$와 상관없이 뽑힌 것입니다. 위험이 $\varepsilon$보다 큰 가설이 그런 점 $n - k$개를 모두 맞힐 확률은 $(1 - \varepsilon)^{n - k}$ 이하입니다. 실제로는 표본을 본 뒤에 좋은 자리를 고르므로, 자리를 고르는 방법의 수 $n^k$만큼을 곱합니다.

가설류가 얼마나 큰지는 이 한계에 나오지 않습니다. 가설 하나를 적는 데 표본의 점이 몇 개 필요한지만 중요합니다. 그래서 압축으로 얻은 가설은 원래의 가설류 밖에 있어도 됩니다.

## 증명

:::idea
$J$를 정하면 $\kappa(z_J)$는 많아야 $k$개의 좌표로 정해지고, 나머지 좌표는 이것과 독립이다. 앞의 좌표를 고정하고 나머지에 걸쳐 먼저 평균하면 확률이 $(1 - \varepsilon)^{n - k}$ 이하로 눌린다. 그다음 $n^k$개의 $J$에 걸쳐 더한다.
:::

:::hint
$J$에 나오는 번호는 $k$개보다 적을 수도 있습니다. 순서를 바꾸어 그 번호들을 맨 앞에 두십시오.
:::

:::hint
(2)에서는 (1)의 오른쪽이 $\delta$ 이하가 되는 $\varepsilon$을 찾으십시오. $1 - \varepsilon \le \exp(-\varepsilon)$입니다.
:::

:::proof
**(1)의 증명.** $J \in \{1, \dots, n\}^k$를 정하고
$$
\begin{aligned}
A_J = \{s \in Z^n : {}& \operatorname{risk}_s(\kappa(z_J)) = 0, \\
& \operatorname{risk}_\mu(\kappa(z_J)) > \varepsilon\}
\end{aligned}
$$
라 하자. $J$에 나오는 서로 다른 번호의 개수를 $r$라 하면 $1 \le r \le k < n$이다. 좌표의 순서를 바꾸어도 기댓값이 같으므로(학습 문제와 위험의 (5)의 (iv)), 그 번호들이 $1, \dots, r$라고 해도 된다. 그러면 $\kappa(z_J)$는 $s$의 앞부분 $u = (z_1, \dots, z_r)$만으로 정해진다. 이 가설을 $h_u$로 쓴다.

$s = (u, t)$, $t \in Z^{n - r}$이라 하자. $s \in A_J$이면 $\operatorname{risk}_\mu(h_u) > \varepsilon$이고 $h_u$는 $t$의 모든 점을 맞춘다. $u$를 고정하면, 자료점 하나를 $h_u$가 맞출 확률은 $1 - \operatorname{risk}_\mu(h_u)$이므로 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 (3)에 의해 $h_u$가 $t$의 모든 점을 맞출 확률 $P_{\mu^{n-r}}$은 $(1 - \operatorname{risk}_\mu(h_u))^{n - r}$이다. 따라서 $(u, t) \in A_J$인 $t$의 확률은 $\operatorname{risk}_\mu(h_u) \le \varepsilon$이면 $0$이고, 그렇지 않으면
$$
\begin{aligned}
(1 - \operatorname{risk}_\mu(h_u))^{n - r} &\le (1 - \varepsilon)^{n - r} \\
&\le (1 - \varepsilon)^{n - k}
\end{aligned}
$$
이하이다. 마지막 부등식은 $0 \le 1 - \varepsilon \le 1$과 $n - r \ge n - k$에서 나온다. $A_J$의 지시함수에 학습 문제와 위험의 (5)의 (iii)을 쓰면 $P_{\mu^n}(A_J)$는 이 확률을 $u$에 걸쳐 평균한 것이므로 $(1 - \varepsilon)^{n - k}$ 이하이다.

$\{1, \dots, n\}^k$의 원소는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $n^k$개이다. [[properties-of-probability|확률의 기본 성질]]의 (7)에 의해 어떤 $A_J$에 드는 $s$의 확률은 $n^k(1 - \varepsilon)^{n - k}$ 이하이다.

**(2)의 증명.** $\varepsilon = \dfrac{k\ln n + \ln(1/\delta)}{n - k}$로 두자. $\varepsilon > 0$이다. $\varepsilon \ge 1$이면 위험은 늘 $1$ 이하이므로 부등식이 모든 $s$에서 성립한다. $\varepsilon < 1$이면 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $1 - \varepsilon \le \exp(-\varepsilon)$이므로
$$
\begin{aligned}
n^k(1 - \varepsilon)^{n - k} &\le n^k\exp(-\varepsilon(n - k)) \\
&= n^k \cdot n^{-k}\delta = \delta
\end{aligned}
$$
이다. (1)에 의해 부등식이 어떤 $J$에서 깨지는 $s$의 확률은 $\delta$ 이하이다.

**(3)의 증명.** $0 < \varepsilon < 1$, $0 < \delta < 1$이라 하자. $n \ge 3$이면 $\ln n > 1$이므로 $\frac{k(n)}{n} \le \frac{k(n)\ln n}{n}$이다. (i)과 $\frac1n$이 $0$으로 수렴한다는 것에 의해 자연수 $N \ge 3$이 있어 $n \ge N$인 모든 $n$에서
$$
\frac{k(n)}{n} \le \frac12, \qquad \frac{k(n)\ln n + \ln(1/\delta)}{n} \le \frac{\varepsilon}{2}
$$
이다. $N$은 $\mu$에 따라 달라지지 않는다. $n \ge N$이라 하자. $n - k(n) \ge \frac{n}{2}$이므로 $n > k(n)$이고
$$
\frac{k(n)\ln n + \ln(1/\delta)}{n - k(n)} \le \varepsilon
$$
이다.

$\mu$가 $\mathcal{H}$로 실현가능하다고 하고 $\operatorname{risk}_\mu(h) = 0$인 $h \in \mathcal{H}$를 잡자. 학습 문제와 위험의 (4)의 (ii)에 의해 확률 $1$로 $\operatorname{risk}_s(h) = 0$이고, 이런 $s$에서는 (ii)에 의해 $\mathcal{A}(s)$가 $\operatorname{risk}_s(\kappa_n(z_J)) = 0$인 가설 $\kappa_n(z_J)$들로 이루어진다. (2)를 $\kappa_n$에 쓰면, 확률 $1 - \delta$ 이상으로 이런 가설의 위험은 모두 $\varepsilon$ 이하이다. 그러므로 위험이 $\varepsilon$보다 큰 가설이 $\mathcal{A}(s)$에 있을 확률은 $\delta$ 이하이다.
:::

## 예시와 반례

:::example[문턱값은 점 하나로 압축된다]
$X = \mathbb{R}$, $Y = \{0, 1\}$이고 $\mathcal{H}$가 $x \ge a$에서 $1$, $x < a$에서 $0$인 함수 전체라 합시다. $k = 1$로 두고, $\kappa(x_0, 1)$은 $x \ge x_0$에서만 $1$인 함수, $\kappa(x_0, 0)$은 $x > x_0$에서만 $1$인 함수로 정합니다. $\mathcal{H}$의 어떤 함수가 표본을 모두 맞춘다고 합시다. 라벨이 $1$인 점이 있으면 그 가운데 가장 작은 점을, 없으면 가장 큰 점을 고르면 $\kappa$가 정하는 함수도 표본을 모두 맞춥니다. (2)에 의해 그 위험은 확률 $1 - \delta$ 이상으로 $\dfrac{\ln n + \ln(1/\delta)}{n - 1}$ 이하입니다. $n = 1000$, $\delta = 0.01$이면 약 $0.0115$입니다.
:::

:::example[가설류 밖의 가설]
위의 $\kappa(x_0, 0)$은 $x > x_0$에서만 $1$이므로 $\mathcal{H}$의 원소가 아닙니다. (3)의 학습 규칙은 이런 가설도 내놓을 수 있습니다.
:::

:::counterexample[표본을 통째로 외우면]
$Y = \{0, 1\}$이라 합시다. $n$마다 $k(n) = n$으로 두고 본 점의 라벨을 모두 적어 두는 $\kappa_n$을 쓰면 (3)의 (ii)는 쉽게 성립합니다. 본 점에서는 적어 둔 라벨을, 나머지에서는 $0$을 값으로 하면 됩니다. 그러나 (i)이 성립하지 않고, (1)과 (2)는 $n > k$를 요구하므로 쓸 수 없습니다. 이런 가설은 표본을 모두 맞추면서도 보지 못한 점에서 모두 틀릴 수 있습니다.
:::

## 확인 질문

:::check[(1)에서 ε = 0 이면 부등식은 무엇을 말하는가?]
오른쪽이 $n^k \ge 1$이므로 아무것도 말하지 않습니다. $\varepsilon = 1$이면 오른쪽은 $n > k$이므로 $0$이고, 위험이 $1$보다 큰 가설은 없으므로 왼쪽도 $0$입니다.
:::

:::check[실직선의 구간을 표시하는 함수의 모임에서는 표본의 점 몇 개로 압축할 수 있는가?]
두 개면 됩니다. 라벨이 $1$인 점이 있으면 그 가운데 가장 작은 점과 가장 큰 점을 골라, 그 사이의 점에서만 $1$인 함수로 정합니다. 라벨이 $1$인 점이 없으면 아무 점이나 골라 값이 모두 $0$인 함수로 정합니다. $\kappa$는 고른 두 점 가운데 라벨이 $0$인 것이 있으면 값이 모두 $0$인 함수를 내놓으면 됩니다.
:::
