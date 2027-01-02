---
title: VC 차원과 초과위험의 하한
title_en: VC Dimension and a Lower Bound for the Excess Risk
aliases: [초과위험, 불가지론적 학습의 하한, 표본 크기의 하한, agnostic lower bound, excess risk]
kind: theorem
field: statistics
msc: ["68Q32", "68T05", "62C20", "94A17"]
level: undergrad
summary: 가설류가 점 d개를 부수면, 어떤 학습 규칙을 쓰더라도 위험이 가설류의 가장 작은 위험보다 평균하여 표본의 길이에 대한 d의 비의 제곱근의 상수배만큼 큰 자료분포가 있다. VC 차원이 무한이면 표본이 아무리 길어도 이 차이가 줄지 않는다.
requires: [supervised-learning-problem, learning-rule-and-pac-learnability, shattering-and-growth-function, vc-dimension, relative-entropy, pinsker-inequality, entropy-of-a-finite-distribution, derivative-and-monotonicity, natural-logarithm, laws-of-logarithm, linearity-of-expectation, properties-of-probability, number-of-functions, sum-over-a-finite-set, upper-bound-and-supremum]
proof: full
sources:
  - ref: rigollet-hutter-high-dimensional-statistics
    loc: "4.3절 Lower bounds based on two hypotheses, Definition-Proposition 4.4 (p.97), Lemma 4.8 (p.99), Theorem 4.9 와 증명 (pp.100–101)"
    checked: original
    note: "두 분포에서의 틀릴 확률의 합을 핀스커 부등식으로 아래에서 묶는 방법의 출처이다. 출처는 정규분포의 평균을 추정하는 문제에 쓴다. 여기서는 부서지는 점마다 라벨의 치우친 쪽을 맞히는 문제에 쓰고, 치우친 쪽을 정하는 모든 방법에 걸쳐 평균한다. 상수는 이 증명에서 셈한 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
라벨의 집합은 $Y = \{0, 1\}$이고, 자료분포 $\mu$, 위험 $\operatorname{risk}_\mu$, 표본, $\mathbb{E}_{\mu^n}$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이다. 학습 규칙 $\mathcal{A}$, $\operatorname{risk}_\mu(\mathcal{A}(s))$, 가설류의 가장 작은 위험 $\operatorname{risk}_\mu(\mathcal{H})$와 PAC 학습은 [[learning-rule-and-pac-learnability|학습 규칙과 PAC 학습가능성]]의 것이고, 부순다는 말은 [[shattering-and-growth-function|부서지는 집합과 성장함수]], $\operatorname{VCdim}$은 [[vc-dimension|VC 차원]]의 것이다.

$\mathcal{H} \subseteq \{0, 1\}^X$는 공집합이 아닌 가설류이고 $\mathcal{A}$는 학습 규칙이다. $\mathcal{A}$는 $\mathcal{H}$ 안의 학습 규칙이 아니어도 된다.

1. (초과위험의 하한) $d$와 $n$이 $d \le \operatorname{VCdim} \mathcal{H}$이고 $d \le n$인 자연수이면, 표본공간이 유한집합인 자료분포 $\mu$가 있어
   $$
   \begin{aligned}
   &\mathbb{E}_{\mu^n}\bigl(\operatorname{risk}_\mu(\mathcal{A}(s)) - \operatorname{risk}_\mu(\mathcal{H})\bigr) \\
   &\quad \ge \frac{1}{8} \sqrt{\frac{2d}{3n}} \ge \frac{1}{10} \sqrt{\frac{d}{n}}
   \end{aligned}
   $$
   이다. 이 $\mu$에서는 모든 표본 $s$에서 $\operatorname{risk}_\mu(\mathcal{A}(s)) \ge \operatorname{risk}_\mu(\mathcal{H})$이다.
2. (필요한 표본의 길이) $\varepsilon > 0$이고 $d \le n$, $d \le \operatorname{VCdim} \mathcal{H}$인 자연수 $d$, $n$에 대하여, 표본공간이 유한집합인 모든 자료분포 $\mu$에서 (1)의 기댓값이 $\varepsilon$ 이하이면
   $$
   n \ge \frac{d}{100\, \varepsilon^2}
   $$
   이다.
3. (VC 차원이 무한일 때) $\operatorname{VCdim} \mathcal{H} = \infty$이면 모든 자연수 $n$마다 (1)의 기댓값이 $\frac{1}{10}$ 이상인 자료분포가 있다. 따라서 $\mathcal{H}$는 불가지론적으로 PAC 학습가능하지 않다.
:::

:::english
The set of labels is $Y = \{0, 1\}$, and data distributions $\mu$, risks $\operatorname{risk}_\mu$, samples and $\mathbb{E}_{\mu^n}$ are as in the entry on the supervised learning problem. Learning rules $\mathcal{A}$, $\operatorname{risk}_\mu(\mathcal{A}(s))$, the smallest risk $\operatorname{risk}_\mu(\mathcal{H})$ of a hypothesis class and PAC learning are as in the entry on learning rules and PAC learnability, shattering is as in the entry on shattering and the growth function, and $\operatorname{VCdim}$ is as in the entry on the VC dimension.

$\mathcal{H} \subseteq \{0, 1\}^X$ is a nonempty hypothesis class and $\mathcal{A}$ is a learning rule. $\mathcal{A}$ need not be a learning rule in $\mathcal{H}$.

1. (Lower bound for the excess risk) If $d$ and $n$ are natural numbers with $d \le \operatorname{VCdim} \mathcal{H}$ and $d \le n$, then there is a data distribution $\mu$ with finite sample space such that
   $$
   \begin{aligned}
   &\mathbb{E}_{\mu^n}\bigl(\operatorname{risk}_\mu(\mathcal{A}(s)) - \operatorname{risk}_\mu(\mathcal{H})\bigr) \\
   &\quad \ge \frac{1}{8} \sqrt{\frac{2d}{3n}} \ge \frac{1}{10} \sqrt{\frac{d}{n}}.
   \end{aligned}
   $$
   For this $\mu$, $\operatorname{risk}_\mu(\mathcal{A}(s)) \ge \operatorname{risk}_\mu(\mathcal{H})$ for every sample $s$.
2. (Necessary sample length) Let $\varepsilon > 0$ and let $d$, $n$ be natural numbers with $d \le n$ and $d \le \operatorname{VCdim} \mathcal{H}$. If the expectation in (1) is at most $\varepsilon$ for every data distribution $\mu$ with finite sample space, then
   $$
   n \ge \frac{d}{100\, \varepsilon^2}.
   $$
3. (Infinite VC dimension) If $\operatorname{VCdim} \mathcal{H} = \infty$, then for every natural number $n$ there is a data distribution for which the expectation in (1) is at least $\frac{1}{10}$. Hence $\mathcal{H}$ is not agnostically PAC learnable.
:::

## 직관

부서지는 점 $d$개 위에서는 $\mathcal{H}$가 아무 제한도 주지 않습니다. 점마다 라벨이 $0$과 $1$ 가운데 어느 쪽으로 조금 치우쳤는지를 따로따로 맞혀야 하고, 한 점에서 본 것은 다른 점에 대해 아무것도 알려 주지 않습니다.

그래서 문제는 거의 공정한 동전 $d$개가 각각 어느 쪽으로 치우쳤는지를 맞히는 것이 됩니다. 표본 $n$개를 나누면 동전마다 $n/d$번쯤 던져 보는 셈입니다. 치우친 정도가 $\sqrt{d/n}$쯤이면 그만큼 던져서는 방향을 믿을 만하게 맞힐 수 없습니다. 방향을 틀린 동전에서는 치우친 정도만큼 위험이 늘어나므로, 전체의 손해도 $\sqrt{d/n}$의 크기입니다.

이 하한은 라벨에 잡음이 있는 자료분포에서 나옵니다. 실현가능한 자료분포만 생각하면 이런 하한은 성립하지 않을 수 있습니다.

## 증명

:::idea
부서지는 점 위에 고르게 확률을 놓고 점마다 라벨을 어느 한쪽으로 $\varepsilon$만큼 치우치게 한 자료분포 $2^d$개를 생각한다. 한 점의 방향만 다른 두 자료분포는 표본의 분포가 거의 같아서, 핀스커 부등식에 의해 그 점에서 두 경우를 모두 잘 맞힐 수는 없다.
:::

:::hint
$\operatorname{risk}_\mu(h) - \operatorname{risk}_\mu(\mathcal{H})$를 방향을 틀린 점의 개수로 써 보라.
:::

:::hint
사건 $B$와 두 확률 $P$, $Q$에 대하여 $P(B) + Q(B^c) \ge 1 - |P(B) - Q(B)|$이다.
:::

:::proof
**(1). 자료분포의 모임.** VC 차원의 (1)의 (i)에 의해 $\mathcal{H}$가 부수는 집합 $\{x_1, \dots, x_d\}$(서로 다른 $d$개의 점)가 있다. $\varepsilon = \frac{1}{2} \sqrt{\frac{2d}{3n}}$이라 하자. $d \le n$이므로 $0 < \varepsilon < \frac{1}{2}$이다. $T = \{x_1, \dots, x_d\} \times \{0, 1\}$이라 하고, $v \in \{0, 1\}^d$마다 $T$ 위의 자료분포 $\mu_v$를
$$
\begin{aligned}
&\mu_v(x_j, v_j) = \frac{1 + \varepsilon}{2d}, \\
&\mu_v(x_j, 1 - v_j) = \frac{1 - \varepsilon}{2d}
\end{aligned}
$$
로 정한다. 가설 $h$가 $x_j$에서 틀릴 확률의 몫은 $h(x_j) = v_j$이면 $\frac{1 - \varepsilon}{2d}$, 아니면 $\frac{1 + \varepsilon}{2d}$이므로
$$
\begin{aligned}
&\operatorname{risk}_{\mu_v}(h) \\
&\quad = \frac{1 - \varepsilon}{2} + \frac{\varepsilon}{d} \bigl|\{j : h(x_j) \ne v_j\}\bigr|
\end{aligned}
$$
이다. $\mathcal{H}$가 점들을 부수므로 모든 $j$에서 $h(x_j) = v_j$인 $h \in \mathcal{H}$가 있고, $\operatorname{risk}_{\mu_v}(\mathcal{H}) = \frac{1 - \varepsilon}{2}$이다. 이것은 모든 가설의 위험 가운데 가장 작은 값이므로 진술의 마지막 문장이 성립한다.

**한 점에서 틀릴 확률.** $T^n$은 유한집합이므로 $s \in T^n$마다 $h_s \in \mathcal{A}(s)$를 하나씩 고를 수 있다. $\mu_v^n$에 관한 확률을 $P_v$로 쓰면
$$
\begin{aligned}
&\mathbb{E}_{\mu_v^n}\bigl(\operatorname{risk}_{\mu_v}(\mathcal{A}(s)) - \operatorname{risk}_{\mu_v}(\mathcal{H})\bigr) \\
&\quad \ge \frac{\varepsilon}{d} \sum_{j=1}^{d} P_v\bigl(h_s(x_j) \ne v_j\bigr)
\end{aligned}
$$
이다. 이것을 (가)라 부르자.

$j$를 정하고, $v_j = 0$인 $v$와 $j$번째 성분만 $1$로 바꾼 $v'$을 생각한다. $B = \{s \in T^n : h_s(x_j) = 1\}$이라 하면
$$
\begin{aligned}
&P_v\bigl(h_s(x_j) \ne v_j\bigr) + P_{v'}\bigl(h_s(x_j) \ne v'_j\bigr) \\
&\quad = P_v(B) + 1 - P_{v'}(B) \\
&\quad \ge 1 - \sqrt{\frac{1}{2} \operatorname{D}(\mu_v^n \,\|\, \mu_{v'}^n)}
\end{aligned}
$$
이다. 마지막은 [[pinsker-inequality|핀스커 부등식]]의 (3)이다. 두 분포의 값은 $T^n$에서 모두 양수이다.

**상대 엔트로피.** [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (5)를 되풀이하여 쓰면(자료점의 열을 앞의 것과 마지막 것의 쌍으로 보는 전단사는 그 항목의 (4)의 (ii)에 의해 값을 바꾸지 않는다) $\operatorname{D}(\mu_v^n \,\|\, \mu_{v'}^n) = n \operatorname{D}(\mu_v \,\|\, \mu_{v'})$이다. $\mu_v$와 $\mu_{v'}$은 $(x_j, 0)$과 $(x_j, 1)$에서만 다르므로
$$
\begin{aligned}
&\operatorname{D}(\mu_v \,\|\, \mu_{v'}) \\
&\quad = \frac{1 + \varepsilon}{2d} \ln \frac{1 + \varepsilon}{1 - \varepsilon} \\
&\qquad + \frac{1 - \varepsilon}{2d} \ln \frac{1 - \varepsilon}{1 + \varepsilon} \\
&\quad = \frac{\varepsilon}{d} \ln \frac{1 + \varepsilon}{1 - \varepsilon}
\end{aligned}
$$
이다. $0 \le u \le \frac{1}{2}$에서 $\varphi(u) = 3u - \ln(1 + u) + \ln(1 - u)$라 하면
$$
\begin{aligned}
\varphi'(u) &= 3 - \frac{2}{1 - u^2} \\
&\ge 3 - \frac{8}{3} > 0
\end{aligned}
$$
이므로 $\varphi(u) \ge \varphi(0) = 0$이다([[derivative-and-monotonicity|도함수와 증가·감소]]). 따라서 $\ln \frac{1 + \varepsilon}{1 - \varepsilon} \le 3\varepsilon$이고
$$
\begin{aligned}
&\sqrt{\frac{1}{2} \operatorname{D}(\mu_v^n \,\|\, \mu_{v'}^n)} \\
&\quad \le \sqrt{\frac{3n\varepsilon^2}{2d}} = \frac{1}{2}
\end{aligned}
$$
이다.

**평균.** 앞의 두 단락에 의해 $v$와 $v'$에서 틀릴 확률의 합은 $\frac{1}{2}$ 이상이다. $\{0, 1\}^d$는 이런 짝 $2^{d-1}$개로 나뉘므로, $j$마다 $P_v(h_s(x_j) \ne v_j)$를 모든 $v$에 걸쳐 평균하면 $\frac{1}{4}$ 이상이다. (가)를 $v$에 걸쳐 평균하면 왼쪽의 평균은
$$
\frac{\varepsilon}{d} \cdot d \cdot \frac{1}{4} = \frac{\varepsilon}{4} = \frac{1}{8} \sqrt{\frac{2d}{3n}}
$$
이상이고, 평균 이상인 $v$가 있다. $\frac{1}{64} \cdot \frac{2}{3} = \frac{1}{96} \ge \frac{1}{100}$이므로 둘째 부등식이 성립한다.

**(2).** (1)의 $\mu$에서 $\frac{1}{10} \sqrt{d/n} \le \varepsilon$이다. 제곱하여 정리한다.

**(3).** $n$이 자연수이면 $d = n$으로 (1)을 쓸 수 있고 하한은 $\frac{1}{10}$이다. 이 기댓값은 (1)의 마지막 문장에 의해 학습 규칙과 PAC 학습가능성의 (2)의 $e_n(\mu)$와 같다. 그러므로 어떤 학습 규칙에서도 모든 $\mu$에서 $e_n(\mu) \le \frac{1}{20}$인 $n$은 없고, 그 항목의 (2)에 의해 어떤 학습 규칙도 $\mathcal{H}$를 불가지론적으로 PAC 학습하지 않는다.
:::

## 예시와 반례

:::example[두 상수함수]
$\mathcal{H}$가 값이 늘 $0$인 가설과 값이 늘 $1$인 가설로 이루어지면 VC 차원은 $1$입니다. (1)은 $d = 1$일 때 $\frac{1}{10\sqrt{n}}$ 이상의 손해를 말합니다. 입력이 하나뿐이라면 이것은 동전 하나가 어느 쪽으로 치우쳤는지를 $n$번 던져 맞히는 문제입니다. $n = 10000$번을 던져 보는 규칙이라도, 손해의 기댓값이 $0.001$ 이상이 되는 동전이 규칙마다 있습니다.
:::

:::counterexample[실현가능한 자료분포만 볼 때]
앞의 예의 $\mathcal{H}$로 실현가능한 자료분포에서는 모든 라벨이 확률 $1$로 같습니다. 그러므로 첫 라벨을 그대로 답하는 규칙의 위험은 $n = 1$에서도 확률 $1$로 $0$입니다. (1)의 자료분포를 실현가능한 것에서만 고를 수는 없습니다.
:::

:::counterexample[자료분포를 먼저 정할 때]
(1)은 학습 규칙마다 나쁜 자료분포가 있다는 말입니다. 자료분포 $\mu$를 먼저 정하고, 위험이 $\operatorname{risk}_\mu(\mathcal{H})$인 가설 $h \in \mathcal{H}$가 있다고 합시다. 표본을 보지 않고 늘 $h$를 내놓는 규칙은 이 $\mu$에서 손해가 $0$입니다.
:::

## 확인 질문

:::check[증명에서 $\mathcal{H}$가 점들을 부순다는 가정은 어디에 쓰이는가?]
$\operatorname{risk}_{\mu_v}(\mathcal{H}) = \frac{1 - \varepsilon}{2}$인 데에 쓰입니다. 모든 방향 $v$마다 그 방향을 모두 맞히는 가설이 $\mathcal{H}$에 있어야, 방향을 틀린 점의 개수가 그대로 $\mathcal{H}$의 가장 작은 위험과의 차이가 됩니다. 부수지 못하는 $v$에서는 비교할 상대의 위험이 더 커서 차이가 줄어듭니다.
:::

:::check[VC 차원이 $5$인 가설류에서 모든 자료분포에 대해 손해의 기댓값을 $0.01$ 이하로 하려면 표본의 길이는 적어도 얼마여야 하는가?]
$n \ge 5$이면 (2)에 의해 $n \ge \frac{5}{100 \cdot 0.0001} = 500$입니다. $n < 5$일 때는 $d = n$으로 (1)을 쓰면 손해가 $\frac{1}{10}$ 이상인 자료분포가 있으므로 안 됩니다. 따라서 적어도 $500$입니다.
:::
