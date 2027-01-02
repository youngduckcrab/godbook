---
title: 균등 안정성과 일반화
title_en: Uniform Stability and Generalization
aliases: [균등 안정성, 안정한 학습 알고리즘, uniform stability, algorithmic stability]
kind: theorem
field: statistics
msc: ["68Q32", "68T05", "60E15"]
level: undergrad
summary: 표본의 자료점 하나를 바꾸어도 내놓는 것의 손실이 어디서나 조금만 변하는 학습 알고리즘에서는 위험과 경험위험의 차이가 작다. 차이의 기댓값은 안정성의 상수 이하이고, 더 큰 차이가 날 확률은 지수함수로 줄어든다.
requires: [supervised-learning-problem, empirical-risk-minimization, mcdiarmid-inequality, linearity-of-expectation, independent-random-variables, finite-sum-of-reals, absolute-value, exponential-function, natural-logarithm]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.14절 안의 Definition 15 (uniform stability)와 Example 11 (pp.96–97), Theorem 16 과 증명 (pp.97–99)"
    checked: original
    note: "정의와, 자료점의 이름을 바꾸어 기댓값을 묶은 뒤 맥디아미드 부등식을 쓰는 증명이 출처와 같다. 출처는 손실의 절댓값이 M 이하라고 가정한다. 여기서는 손실이 0 이상 M 이하이므로 자료점 하나를 바꿀 때 경험위험에서 나오는 몫이 2M/n 이 아니라 M/n 이다. 예시 '표본의 평균'은 출처의 Example 11 에서 정규화를 빼고 손실의 계수 1/2 을 1 로 바꾼 것을 구간 위에서 다시 계산한 것이다. 둘째 확인 질문은 한계가 뜻이 있으려면 β = o(1/√n) 이어야 한다는 출처 p.97 의 Remark 와 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
입력의 집합 $X$, 라벨의 집합 $Y$, $Z = X \times Y$, 자료분포 $\mu$, 손실함수 $\ell$과 위험 $\operatorname{risk}_\mu^{\ell}$, 표본, $P_{\mu^n}$, $\mathbb{E}_{\mu^n}$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, 경험위험 $\operatorname{risk}_s^{\ell}$은 [[empirical-risk-minimization|경험위험과 경험위험 최소화]]의 것이다.

$n$은 자연수, $W$는 공집합이 아닌 집합이고 $\mathcal{A} : Z^n \to W$는 함수이다. 표본 $s$를 보고 $\mathcal{A}(s)$를 내놓는 방법으로 본다. $M$은 양수이고, 손실함수 $\ell$은 모든 $w \in W$와 $z \in Z$에서 $\ell(w, z) \le M$이라 하자.

**균등 안정성.** $\beta \ge 0$이라 하자. 한 자리 말고는 모두 같은 모든 $s, s' \in Z^n$과 모든 $z \in Z$에서
$$
|\ell(\mathcal{A}(s), z) - \ell(\mathcal{A}(s'), z)| \le \beta
$$
이면, 그리고 그때에만 $\mathcal{A}$가 $\ell$에 관하여 **$\beta$-균등 안정**하다(uniformly $\beta$-stable)고 한다.

$\mathcal{A}$가 $\beta$-균등 안정하고 $\mu$가 $Z$ 위의 자료분포라 하자. $s \in Z^n$에 대하여
$$
F(s) = \operatorname{risk}_\mu^{\ell}(\mathcal{A}(s)) - \operatorname{risk}_s^{\ell}(\mathcal{A}(s))
$$
로 둔다. 다음이 성립한다.

1. (기댓값) $|\mathbb{E}_{\mu^n}(F)| \le \beta$이다.
2. (확률) $t \ge 0$이면
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(F(s) \ge \beta + t\bigr) \\
   &\quad \le \exp\Bigl(-\frac{2nt^2}{(2n\beta + M)^2}\Bigr)
   \end{aligned}
   $$
   이다.
3. (신뢰수준으로 쓴 꼴) $0 < \delta < 1$이면, $P_{\mu^n}$에 관하여 $1 - \delta$ 이상의 확률로
   $$
   \begin{aligned}
   &\operatorname{risk}_\mu^{\ell}(\mathcal{A}(s)) \\
   &\quad \le \operatorname{risk}_s^{\ell}(\mathcal{A}(s)) + \beta \\
   &\qquad + (2n\beta + M)\sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
   이다.
:::

:::english
The set of inputs $X$, the set of labels $Y$, $Z = X \times Y$, data distributions $\mu$, loss functions $\ell$ and risks $\operatorname{risk}_\mu^{\ell}$, samples, $P_{\mu^n}$ and $\mathbb{E}_{\mu^n}$ are as in the entry on the supervised learning problem, and the empirical risk $\operatorname{risk}_s^{\ell}$ is as in the entry on empirical risk minimization.

$n$ is a natural number, $W$ is a nonempty set and $\mathcal{A} : Z^n \to W$ is a function. We view it as a method that outputs $\mathcal{A}(s)$ on seeing the sample $s$. $M$ is positive, and the loss function $\ell$ satisfies $\ell(w, z) \le M$ for all $w \in W$ and $z \in Z$.

**Uniform stability.** Let $\beta \ge 0$. $\mathcal{A}$ is called **uniformly $\beta$-stable** with respect to $\ell$ if and only if
$$
|\ell(\mathcal{A}(s), z) - \ell(\mathcal{A}(s'), z)| \le \beta
$$
for all $s, s' \in Z^n$ that agree except at one place and all $z \in Z$.

Let $\mathcal{A}$ be uniformly $\beta$-stable and $\mu$ a data distribution on $Z$. For $s \in Z^n$ put
$$
F(s) = \operatorname{risk}_\mu^{\ell}(\mathcal{A}(s)) - \operatorname{risk}_s^{\ell}(\mathcal{A}(s)).
$$
The following hold.

1. (Expectation) $|\mathbb{E}_{\mu^n}(F)| \le \beta$.
2. (Probability) If $t \ge 0$, then
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(F(s) \ge \beta + t\bigr) \\
   &\quad \le \exp\Bigl(-\frac{2nt^2}{(2n\beta + M)^2}\Bigr).
   \end{aligned}
   $$
3. (In terms of a confidence level) If $0 < \delta < 1$, then with $P_{\mu^n}$-probability at least $1 - \delta$
   $$
   \begin{aligned}
   &\operatorname{risk}_\mu^{\ell}(\mathcal{A}(s)) \\
   &\quad \le \operatorname{risk}_s^{\ell}(\mathcal{A}(s)) + \beta \\
   &\qquad + (2n\beta + M)\sqrt{\frac{\ln(1/\delta)}{2n}}.
   \end{aligned}
   $$
:::

## 직관

표본에서의 성적을 믿기 어려운 까닭은 표본을 보고 고른 것을 같은 표본으로 채점하기 때문입니다. 같은 입력에 다른 라벨이 붙은 일이 없다면, 표본을 통째로 외운 방법의 채점 결과는 늘 만점입니다. 그런데 자료점 하나를 다른 것으로 바꾸어도 결과가 거의 변하지 않는 방법이라면, 어느 한 자료점에도 크게 기대지 않은 것입니다. 그러면 표본에 든 자료점에서의 손실과 새 자료점에서의 손실이 비슷할 수밖에 없습니다.

이 생각은 가설류의 크기를 전혀 묻지 않습니다. 후보가 얼마나 많은지가 아니라 고르는 방법이 얼마나 둔한지를 봅니다.

(2)의 한계가 쓸모 있으려면 $n\beta$가 $\sqrt{n}$보다 훨씬 작아야 합니다. $\beta$가 $1/n$의 상수배이면 $2n\beta + M$이 상수이므로, 가설 하나를 미리 정해 둔 경우와 같은 크기인 $1/\sqrt{n}$의 오차를 얻습니다.

## 증명

:::idea
새 자료점 $z$와 표본의 $i$번째 자료점은 서로 바꾸어도 분포가 같다. 바꾸고 나면 위험의 기댓값이 표본의 자료점에서의 손실의 기댓값과 $\beta$ 이하로만 다르다. 확률은 $F$에 맥디아미드 부등식을 써서 얻는다.
:::

:::hint
길이 $n + 1$인 표본 $(s, z)$에서 $i$번째와 마지막 자료점을 바꾸면 $\mathbb{E}(\ell(\mathcal{A}(s), z))$는 어떤 꼴이 되는가?
:::

:::hint
표본의 $i$번째 자료점을 바꿀 때 경험위험은 두 까닭으로 변한다. 내놓는 것이 변하고, $i$번째 항의 자료점이 변한다.
:::

:::proof
**(1).** $s = (z_1, \dots, z_n)$이고 $z \in Z$일 때, $s$의 $i$번째 자료점을 $z$로 바꾼 표본을 $s^{(i)}$라 하자. $(s, z)$에서의 값이 $\ell(\mathcal{A}(s), z)$인 $Z^{n+1}$ 위의 함수를 $g$라 하면, 학습 문제와 위험의 (5)의 (iii)에 의해 $\mathbb{E}_{\mu^n}(\operatorname{risk}_\mu^{\ell}(\mathcal{A}(s))) = \mathbb{E}_{\mu^{n+1}}(g)$이다. $1 \le i \le n$이라 하자. 같은 항목의 (5)의 (iv)를 $i$와 $n + 1$을 바꾸는 전단사에 쓰면
$$
\begin{aligned}
&\mathbb{E}_{\mu^n}(\operatorname{risk}_\mu^{\ell}(\mathcal{A}(s))) \\
&\quad = \mathbb{E}_{\mu^{n+1}}\bigl(\ell(\mathcal{A}(s^{(i)}), z_i)\bigr)
\end{aligned}
$$
이다. 오른쪽은 $(s, z)$에서의 값을 적은 것이다. $s$와 $s^{(i)}$는 $i$번째 자리 말고는 같으므로 $|\ell(\mathcal{A}(s^{(i)}), z_i) - \ell(\mathcal{A}(s), z_i)| \le \beta$이다. 따라서
$$
\begin{aligned}
&\bigl|\mathbb{E}_{\mu^n}(\operatorname{risk}_\mu^{\ell}(\mathcal{A}(s))) \\
&\qquad - \mathbb{E}_{\mu^n}(\ell(\mathcal{A}(s), z_i))\bigr| \le \beta
\end{aligned}
$$
이다. $i = 1, \dots, n$에 걸쳐 평균하면 둘째 항은 $\mathbb{E}_{\mu^n}(\operatorname{risk}_s^{\ell}(\mathcal{A}(s)))$가 되고 주장이 나온다.

**(2).** $s, s' \in Z^n$이 $i$번째 자리 말고는 같다고 하고, $s'$의 $i$번째 자료점을 $z_i'$이라 하자. 모든 $z$에서 $|\ell(\mathcal{A}(s), z) - \ell(\mathcal{A}(s'), z)| \le \beta$이므로
$$
\begin{aligned}
&|\operatorname{risk}_\mu^{\ell}(\mathcal{A}(s)) - \operatorname{risk}_\mu^{\ell}(\mathcal{A}(s'))| \\
&\quad \le \beta
\end{aligned}
$$
이다. 경험위험의 차에서 $j \ne i$인 항은 저마다 크기가 $\beta/n$ 이하이고, $i$번째 항 $\frac{1}{n}(\ell(\mathcal{A}(s), z_i) - \ell(\mathcal{A}(s'), z_i'))$은 두 손실이 모두 $[0, M]$에 들므로 크기가 $M/n$ 이하이다. 모두 더하면
$$
|F(s) - F(s')| \le 2\beta + \frac{M}{n}
$$
이다. 오른쪽을 $c$라 하면 $c > 0$이다. 곱 확률공간 $(T^n, \mu^n)$의 좌표 함수는 서로 독립이므로 [[mcdiarmid-inequality|맥디아미드 부등식]]의 (1)을 $f = F$, $c_1 = \dots = c_n = c$로 쓸 수 있고
$$
\begin{aligned}
&P_{\mu^n}\bigl(F(s) - \mathbb{E}_{\mu^n}(F) \ge t\bigr) \\
&\quad \le \exp\Bigl(-\frac{2t^2}{nc^2}\Bigr) \\
&\quad = \exp\Bigl(-\frac{2nt^2}{(2n\beta + M)^2}\Bigr)
\end{aligned}
$$
이다. (1)에 의해 $\mathbb{E}_{\mu^n}(F) \le \beta$이므로 $F(s) \ge \beta + t$이면 $F(s) - \mathbb{E}_{\mu^n}(F) \ge t$이다.

**(3).** $t = (2n\beta + M)\sqrt{\ln(1/\delta)/(2n)}$으로 두면 (2)의 오른쪽은 $\delta$이다. $F(s) < \beta + t$일 확률은 $1 - \delta$ 이상이다.
:::

## 예시와 반례

:::example[표본을 보지 않는 방법]
$\mathcal{A}(s)$가 모든 $s$에서 같은 $w$이면 $\beta = 0$으로 균등 안정합니다. (2)는 $\exp(-2nt^2/M^2)$이 되고, 이것은 정해 둔 $w$에 회프딩 부등식을 쓴 것과 같은 한계입니다. 안정하다고 해서 위험이 작은 것은 아닙니다. 위험과 경험위험이 가깝다는 것뿐이고, 둘 다 클 수 있습니다.
:::

:::example[표본의 평균]
$X$가 점 하나이고 $Y = [0, 1]$, $W = [0, 1]$, $\ell(w, (x, y)) = (w - y)^2$이라 합시다. $\mathcal{A}(s)$를 라벨의 평균 $\frac{1}{n}(y_1 + \cdots + y_n)$으로 둡니다. 라벨 하나를 바꾸면 평균은 $\frac{1}{n}$ 이하로 변하고
$$
\begin{aligned}
&|(w - y)^2 - (w' - y)^2| \\
&\quad = |w - w'|\,|(w - y) + (w' - y)| \\
&\quad \le 2|w - w'|
\end{aligned}
$$
이므로 $\beta = \frac{2}{n}$로 균등 안정합니다. $M = 1$이므로 $2n\beta + M = 5$이고, (2)는 $\exp(-2nt^2/25)$입니다.
:::

:::counterexample[표본을 외우는 방법]
$Y = \{0, 1\}$이고 손실이 0–1 손실이라 합시다. $\mathcal{A}(s)$를, $s$에 나온 입력에서는 처음 나온 라벨을 주고 나오지 않은 입력에서는 $0$을 주는 가설로 둡니다. $X$의 원소가 둘 이상이면 $\beta < 1$로는 균등 안정하지 않습니다. 모든 입력이 $x'$인 표본에서 자료점 하나를 $x \ne x'$인 $(x, 1)$로 바꾸면 자료점 $(x, 1)$에서의 손실이 $1$에서 $0$으로 변하기 때문입니다. $\beta = 1$이면 (1)은 아무것도 알려 주지 않습니다.
:::

## 확인 질문

:::check[$Y = \{0, 1\}$이고 손실이 0–1 손실일 때, $\beta < 1$로 균등 안정한 $\mathcal{A} : Z^n \to Y^X$는 어떤 것인가?]
모든 표본에서 같은 가설을 내놓는 것뿐입니다. 0–1 손실의 차는 $0$이거나 $1$이므로, 자료점 하나를 바꾸어도 모든 $z$에서 손실이 같아야 합니다. 그러면 모든 $x$에서 $\mathcal{A}(s)(x) = 1$인지가 같으므로 가설이 같습니다. 어느 두 표본이든 자료점을 하나씩 바꾸어 이을 수 있으므로 가설은 하나입니다. 그래서 균등 안정성은 분류에서도 보통 값이 이어지는 손실에 씁니다.
:::

:::check[$\beta = \frac{1}{\sqrt{n}}$이고 $M = 1$이면 (2)는 표본이 길어질 때 쓸모가 있는가?]
없습니다. $2n\beta + M = 2\sqrt{n} + 1$이므로 지수는 $-2nt^2/(2\sqrt{n} + 1)^2$이고, $n$이 커져도 $-\frac{t^2}{2}$보다 작아지지 않습니다. (1)은 이때에도 기댓값의 차이가 $\frac{1}{\sqrt{n}}$ 이하라고 말합니다.
:::
