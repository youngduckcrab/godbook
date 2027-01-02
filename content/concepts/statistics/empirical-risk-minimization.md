---
title: 경험위험과 경험위험 최소화
title_en: Empirical Risk and Empirical Risk Minimization
aliases: [경험위험, 경험위험 최소화, 훈련 오차, 과적합, empirical risk, empirical risk minimization, ERM, training error, overfitting]
kind: definition
field: statistics
msc: ["68Q32", "62G05"]
level: undergrad
summary: "표본에서 틀린 비율을 경험위험이라 하고, 그것을 가장 작게 하는 가설 전체의 집합을 정한다. 정해 둔 가설의 경험위험은 위험 가까이에 모이고, 모든 가설에서 한꺼번에 가까우면 경험위험을 가장 작게 하는 가설의 위험도 가장 작은 위험에 가깝다. 한꺼번에 가깝지 않으면 표본을 다 맞히고도 위험이 일에 가까울 수 있다."
requires: [supervised-learning-problem, exponential-function, maximum-of-finite-set, linearity-of-expectation, independent-random-variables, hoeffding-inequality, adding-or-removing-an-element, archimedean-property, uniform-distribution]
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.2절 Formal setup, Definition 5, p. 49; 3.4절 Generalization bounds via uniform convergence, p. 53–55, 식 (155)–(158), p. 54–55; 3.6절 Finite hypothesis classes, 식 (184), (185), p. 62"
    checked: original
    note: "출처는 경험위험을 가장 작게 하는 가설 하나를 그 이름으로 부르고, 이 항목은 그런 가설 전체의 집합을 쓴다. 식 (156)은 초과위험을 세 차로 나누어 (4)의 부등식을 얻는데, 위험이 가장 작은 가설이 있다고 두고 쓴 것이다. (4)는 하한만 쓴다. 식 (184), (185)는 (3)의 0–1 손실인 경우이다. 표본에 따라 정해지는 가설의 경험위험은 독립인 확률변수의 합이 아니어서 가설 하나에 대한 부등식을 바로 쓸 수 없다는 설명(p. 53, 54)은 반례 '표본을 보고 고른 가설에 (3)을 쓰는 잘못'의 내용이다."
  - ref: hazan-online-convex-optimization
    loc: "9.1.1절 Overfitting, p. 148–149"
    checked: original
    note: "표본의 입력은 그대로 맞히고 보지 못한 입력에는 모두 같은 라벨을 붙이는 규칙을 들어 과적합을 설명한다. (5)는 같은 발상을 유한 개의 점에서만 1 인 함수의 가설류에서 증명한 것이다."
  - ref: ma-machine-learning-theory-notes
    loc: "1.2절 Empirical risk minimization, 식 (1.2)–(1.7), p. 7–8; 4.1.1절 Motivation: Uniform convergence implies generalization, 식 (4.3)–(4.7), p. 23–24"
    checked: original
    note: "식 (1.4)–(1.7)은 (2)의 계산이다. 식 (4.3)–(4.6)은 초과위험을 세 차로 나누어 (4)의 (i)의 둘째 부등식을 얻으며, 위험이 가장 작은 모수가 있다고 두고 쓴다."
  - ref: shashua-introduction-to-machine-learning
    loc: "7.3.2절 The Unrealizable Case, Claim 10, p. 77–78"
    checked: original
    note: "Claim 10 은 (3)의 셋째 부등식에서 0–1 손실인 경우이고, 회프딩 부등식으로 증명한다. 모든 개념에서 두 오차의 차가 ε 보다 작으면 경험오차를 가장 작게 하는 개념의 오차가 가장 작은 오차에 2ε 을 더한 것 이하라는 p. 78 의 계산은 (4)의 (i)과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
입력의 집합 $X$, 라벨의 집합 $Y$, $Z = X \times Y$, 자료분포 $\mu$와 그 표본공간 $T$, 가설, 가설류, 손실함수 $\ell : W \times Z \to [0, \infty)$, 0–1 손실, 위험 $\operatorname{risk}_\mu(h)$와 $\operatorname{risk}_\mu^{\ell}(w)$, 표본 $s = (z_1, \dots, z_n)$과 $z_i = (x_i, y_i)$, $P_{\mu^n}$, $\mathbb{E}_{\mu^n}$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이다. $n$은 자연수이다. 지수함수 $\exp$는 [[exponential-function|지수함수]]의 것이다.

**경험위험.** $s \in Z^n$이고 $w \in W$일 때
$$
\operatorname{risk}_s^{\ell}(w) = \frac1n \sum_{i=1}^{n} \ell(w, z_i)
$$
를 표본 $s$에서의 $w$의 **경험위험**(empirical risk)이라 한다. 가설 $h$에 대하여 손실을 밝히지 않고 경험위험이라 하면 0–1 손실에 관한 것이고
$$
\operatorname{risk}_s(h) = \frac{|\{i : h(x_i) \ne y_i\}|}{n}
$$
로 쓴다.

**경험위험 최소화.** $\mathcal{H}$를 공집합이 아닌 가설류라 하자. 모든 $h' \in \mathcal{H}$에서 $\operatorname{risk}_s(h) \le \operatorname{risk}_s(h')$인 $h \in \mathcal{H}$ 전체의 집합을 $\operatorname{ERM}_{\mathcal{H}}(s)$로 쓰고, $s$에 이 집합을 대응시키는 것을 $\mathcal{H}$의 **경험위험 최소화**(empirical risk minimization)라 한다.

다음이 성립한다. (1), (4), (6)에서 $\mathcal{H}$는 공집합이 아닌 가설류이다.

1. (가장 작게 하는 가설)
   - (i) 모든 $s \in Z^n$에서 $\operatorname{ERM}_{\mathcal{H}}(s) \ne \emptyset$이다.
   - (ii) $\operatorname{risk}_s(h^*) = 0$인 $h^* \in \mathcal{H}$가 있으면 $\operatorname{ERM}_{\mathcal{H}}(s) = \{h \in \mathcal{H} : \operatorname{risk}_s(h) = 0\}$이다. $\mu$가 $\mathcal{H}$로 실현가능하면 이 등식이 성립하는 $s$의 확률 $P_{\mu^n}$은 $1$이다.
2. (경험위험의 평균) $w \in W$이고 $\ell(w, \cdot)$이 $T$ 위에서 유계이면 $\mathbb{E}_{\mu^n}\bigl(\operatorname{risk}_s^{\ell}(w)\bigr) = \operatorname{risk}_\mu^{\ell}(w)$이다.
3. (정해 둔 가설) $w \in W$이고 $M > 0$이며 모든 $z \in T$에서 $\ell(w, z) \le M$이라 하자. $\varepsilon \ge 0$이면
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\operatorname{risk}_\mu^{\ell}(w) - \operatorname{risk}_s^{\ell}(w) \ge \varepsilon\bigr) \\
   &\quad \le \exp\Bigl(-\frac{2n\varepsilon^2}{M^2}\Bigr), \\
   &P_{\mu^n}\bigl(\operatorname{risk}_s^{\ell}(w) - \operatorname{risk}_\mu^{\ell}(w) \ge \varepsilon\bigr) \\
   &\quad \le \exp\Bigl(-\frac{2n\varepsilon^2}{M^2}\Bigr), \\
   &P_{\mu^n}\bigl(|\operatorname{risk}_s^{\ell}(w) - \operatorname{risk}_\mu^{\ell}(w)| \ge \varepsilon\bigr) \\
   &\quad \le 2\exp\Bigl(-\frac{2n\varepsilon^2}{M^2}\Bigr)
   \end{aligned}
   $$
   이다. 0–1 손실에서는 모든 가설에 대하여 $M = 1$로 둘 수 있다.
4. (한꺼번에 가까울 때) $\varepsilon \ge 0$이라 하자.
   - (i) $s \in Z^n$이고 모든 $h \in \mathcal{H}$에서 $|\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| \le \varepsilon$이면, 모든 $h \in \operatorname{ERM}_{\mathcal{H}}(s)$에서
     $$
     \begin{aligned}
     \operatorname{risk}_\mu(h) &\le \operatorname{risk}_s(h) + \varepsilon, \\
     \operatorname{risk}_\mu(h) &\le \inf_{h' \in \mathcal{H}} \operatorname{risk}_\mu(h') + 2\varepsilon
     \end{aligned}
     $$
     이다.
   - (ii) $s \in Z^n$이고 모든 $w' \in W$에서 $\operatorname{risk}_\mu^{\ell}(w') < \infty$이고 $|\operatorname{risk}_s^{\ell}(w') - \operatorname{risk}_\mu^{\ell}(w')| \le \varepsilon$이라 하자. $w \in W$, $\tau \ge 0$이 $\operatorname{risk}_s^{\ell}(w) \le \inf_{w' \in W} \operatorname{risk}_s^{\ell}(w') + \tau$를 만족하면 $\operatorname{risk}_\mu^{\ell}(w) \le \inf_{w' \in W} \operatorname{risk}_\mu^{\ell}(w') + 2\varepsilon + \tau$이다.
5. (표본만 외우는 가설) $X$가 무한집합이고 $Y = \{0, 1\}$이며, $\mathcal{H}$가 $h(x) = 1$인 $x$가 유한 개인 가설 $h$ 전체의 집합이라 하자. 모든 자연수 $n$과 모든 $\varepsilon > 0$에 대하여, $\mathcal{H}$로 실현가능한 자료분포 $\mu$가 있어 그 표본공간 $T$가 유한집합이고, 모든 $s \in T^n$마다
   $$
   \begin{gathered}
   h \in \operatorname{ERM}_{\mathcal{H}}(s), \quad \operatorname{risk}_s(h) = 0, \\
   \operatorname{risk}_\mu(h) \ge 1 - \varepsilon
   \end{gathered}
   $$
   인 $h$가 있다.
6. (라벨 바꾸기) $\beta : Y \to Y'$이 전단사이고 $\hat\beta(x, y) = (x, \beta(y))$, $\mathcal{H}' = \{\beta \circ h : h \in \mathcal{H}\}$라 하자. $s \in Z^n$이고 $s' = \hat\beta \circ s$이면 모든 가설 $h$에서 $\operatorname{risk}_{s'}(\beta \circ h) = \operatorname{risk}_s(h)$이고, $\operatorname{ERM}_{\mathcal{H}'}(s') = \{\beta \circ h : h \in \operatorname{ERM}_{\mathcal{H}}(s)\}$이다.
:::

:::english
The input set $X$, the label set $Y$, $Z = X \times Y$, data distributions $\mu$ with sample space $T$, hypotheses, hypothesis classes, loss functions $\ell : W \times Z \to [0, \infty)$, the 0–1 loss, the risks $\operatorname{risk}_\mu(h)$ and $\operatorname{risk}_\mu^{\ell}(w)$, samples $s = (z_1, \dots, z_n)$ with $z_i = (x_i, y_i)$, $P_{\mu^n}$ and $\mathbb{E}_{\mu^n}$ are as in the definition of the supervised learning problem. Let $n$ be a natural number, and let $\exp$ be the exponential function.

**Empirical risk.** For $s \in Z^n$ and $w \in W$,
$$
\operatorname{risk}_s^{\ell}(w) = \frac1n \sum_{i=1}^{n} \ell(w, z_i)
$$
is the **empirical risk** of $w$ on the sample $s$. For a hypothesis $h$, empirical risk without mention of a loss refers to the 0–1 loss and is written
$$
\operatorname{risk}_s(h) = \frac{|\{i : h(x_i) \ne y_i\}|}{n} .
$$

**Empirical risk minimization.** Let $\mathcal{H}$ be a nonempty hypothesis class. $\operatorname{ERM}_{\mathcal{H}}(s)$ denotes the set of all $h \in \mathcal{H}$ with $\operatorname{risk}_s(h) \le \operatorname{risk}_s(h')$ for every $h' \in \mathcal{H}$, and the assignment of this set to $s$ is called **empirical risk minimization** over $\mathcal{H}$.

The following hold. In (1), (4) and (6), $\mathcal{H}$ is a nonempty hypothesis class.

1. (Minimizers)
   - (i) $\operatorname{ERM}_{\mathcal{H}}(s) \ne \emptyset$ for every $s \in Z^n$.
   - (ii) If some $h^* \in \mathcal{H}$ has $\operatorname{risk}_s(h^*) = 0$, then $\operatorname{ERM}_{\mathcal{H}}(s) = \{h \in \mathcal{H} : \operatorname{risk}_s(h) = 0\}$. If $\mu$ is realizable by $\mathcal{H}$, the set of $s$ for which this equality holds has probability $1$ under $P_{\mu^n}$.
2. (Mean of the empirical risk) If $w \in W$ and $\ell(w, \cdot)$ is bounded on $T$, then $\mathbb{E}_{\mu^n}\bigl(\operatorname{risk}_s^{\ell}(w)\bigr) = \operatorname{risk}_\mu^{\ell}(w)$.
3. (A fixed hypothesis) Let $w \in W$, $M > 0$ and $\ell(w, z) \le M$ for all $z \in T$. If $\varepsilon \ge 0$, then
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\operatorname{risk}_\mu^{\ell}(w) - \operatorname{risk}_s^{\ell}(w) \ge \varepsilon\bigr) \\
   &\quad \le \exp\Bigl(-\frac{2n\varepsilon^2}{M^2}\Bigr), \\
   &P_{\mu^n}\bigl(\operatorname{risk}_s^{\ell}(w) - \operatorname{risk}_\mu^{\ell}(w) \ge \varepsilon\bigr) \\
   &\quad \le \exp\Bigl(-\frac{2n\varepsilon^2}{M^2}\Bigr), \\
   &P_{\mu^n}\bigl(|\operatorname{risk}_s^{\ell}(w) - \operatorname{risk}_\mu^{\ell}(w)| \ge \varepsilon\bigr) \\
   &\quad \le 2\exp\Bigl(-\frac{2n\varepsilon^2}{M^2}\Bigr) .
   \end{aligned}
   $$
   For the 0–1 loss one may take $M = 1$ for every hypothesis.
4. (Simultaneous closeness) Let $\varepsilon \ge 0$.
   - (i) If $s \in Z^n$ and $|\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| \le \varepsilon$ for every $h \in \mathcal{H}$, then for every $h \in \operatorname{ERM}_{\mathcal{H}}(s)$
     $$
     \begin{aligned}
     \operatorname{risk}_\mu(h) &\le \operatorname{risk}_s(h) + \varepsilon, \\
     \operatorname{risk}_\mu(h) &\le \inf_{h' \in \mathcal{H}} \operatorname{risk}_\mu(h') + 2\varepsilon .
     \end{aligned}
     $$
   - (ii) Let $s \in Z^n$, and suppose $\operatorname{risk}_\mu^{\ell}(w') < \infty$ and $|\operatorname{risk}_s^{\ell}(w') - \operatorname{risk}_\mu^{\ell}(w')| \le \varepsilon$ for every $w' \in W$. If $w \in W$ and $\tau \ge 0$ satisfy $\operatorname{risk}_s^{\ell}(w) \le \inf_{w' \in W} \operatorname{risk}_s^{\ell}(w') + \tau$, then $\operatorname{risk}_\mu^{\ell}(w) \le \inf_{w' \in W} \operatorname{risk}_\mu^{\ell}(w') + 2\varepsilon + \tau$.
5. (Hypotheses that only memorize) Let $X$ be infinite, $Y = \{0, 1\}$, and let $\mathcal{H}$ be the set of all hypotheses $h$ for which $h(x) = 1$ for only finitely many $x$. For every natural number $n$ and every $\varepsilon > 0$ there is a data distribution $\mu$, realizable by $\mathcal{H}$ and with finite sample space $T$, such that for every $s \in T^n$ there is $h$ with
   $$
   \begin{gathered}
   h \in \operatorname{ERM}_{\mathcal{H}}(s), \quad \operatorname{risk}_s(h) = 0, \\
   \operatorname{risk}_\mu(h) \ge 1 - \varepsilon .
   \end{gathered}
   $$
6. (Relabelling) Let $\beta : Y \to Y'$ be a bijection, $\hat\beta(x, y) = (x, \beta(y))$ and $\mathcal{H}' = \{\beta \circ h : h \in \mathcal{H}\}$. If $s \in Z^n$ and $s' = \hat\beta \circ s$, then $\operatorname{risk}_{s'}(\beta \circ h) = \operatorname{risk}_s(h)$ for every hypothesis $h$, and $\operatorname{ERM}_{\mathcal{H}'}(s') = \{\beta \circ h : h \in \operatorname{ERM}_{\mathcal{H}}(s)\}$.
:::

## 직관

시험을 앞두고 기출문제를 푼다고 합시다. 기출문제에서 틀린 비율이 경험위험이고, 실제 시험에서 틀릴 확률이 위험입니다. 실제 시험은 미리 볼 수 없으므로 기출문제를 잘 푸는 방법을 고르는 것이 자연스럽습니다. 이것이 경험위험 최소화입니다.

푸는 방법을 먼저 정해 두고 기출문제를 나중에 뽑았다면, 기출문제의 성적은 실력을 잘 보여 줍니다. (3)이 그 말입니다. 그러나 기출문제를 본 뒤에 방법을 고르면 사정이 다릅니다. 답만 외운 사람도 기출문제는 다 맞힙니다. (5)의 가설이 그렇습니다. 표본에 나온 점에서만 $1$이라고 답하고 나머지에서는 $0$이라고 답하므로 표본은 모두 맞히지만, 본 적 없는 점에서는 모두 틀립니다.

(3)과 (5)의 차이는 "가설 하나마다"와 "모든 가설에서 한꺼번에"의 차이입니다. 모든 가설의 경험위험이 한꺼번에 위험에 가까우면 표본을 보고 골라도 속지 않습니다. 이것이 (4)이고, 그런 가까움이 언제 성립하는지를 알아내는 것이 뒤에서 할 일입니다.

경험위험을 가장 작게 하는 가설은 여럿일 수 있습니다. 그 가운데 하나를 고르는 방법을 정하지 않고 모두 모은 집합을 쓰면, 어떤 것을 고르든 성립하는 정리를 적게 됩니다.

## 성질의 증명

:::proof
**(1)** (i) 0–1 손실의 경험위험은 $0, \tfrac1n, \dots, \tfrac{n}{n}$ 가운데 하나이므로 $\{\operatorname{risk}_s(h') : h' \in \mathcal{H}\}$는 공집합이 아닌 유한집합이고 최솟값이 있다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]). 그 값을 갖는 $h \in \mathcal{H}$가 $\operatorname{ERM}_{\mathcal{H}}(s)$의 원소이다. (ii) 경험위험은 $0$ 이상이므로 $h^*$가 있으면 최솟값은 $0$이고, 첫 문장이 나온다. $\mu$가 실현가능하면 $\operatorname{risk}_\mu(h^*) = 0$인 $h^* \in \mathcal{H}$가 있고, [[supervised-learning-problem|학습 문제와 위험]]의 (4)의 (ii)에 의해 $\operatorname{risk}_s(h^*) = 0$인 $s$의 확률은 $1$이다. 그런 $s$마다 등식이 성립하므로 등식이 성립하는 $s$의 확률도 $1$이다.

**(2)** [[linearity-of-expectation|기댓값의 선형성]]의 (5)의 (ii)와 (2)에 의해 왼쪽은 $s$에서의 값이 $\ell(w, z_i)$인 함수의 기댓값 $n$개의 평균이고, 그 기댓값은 학습 문제와 위험의 (5)의 (ii)에 의해 모두 $\operatorname{risk}_\mu^{\ell}(w)$이다.

**(3)** $T^n$ 위에서 $s$에서의 값이 $\ell(w, z_i)$인 확률변수를 $L_i$라 하자. 학습 문제와 위험의 (5)의 (i)과 [[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)에 의해 $L_1, \dots, L_n$은 서로 독립이고, 값은 $[0, M]$에 들며, 평균은 모두 $\operatorname{risk}_\mu^{\ell}(w)$이다. $S = L_1 + \cdots + L_n$이라 하면 $S = n\operatorname{risk}_s^{\ell}(w)$이고 $\mathbb{E}_{\mu^n}(S) = n\operatorname{risk}_\mu^{\ell}(w)$이다. [[hoeffding-inequality|회프딩 부등식]]의 (3)을 $v = nM^2$, $\lambda = n\varepsilon$으로 쓰면
$$
\begin{aligned}
&P_{\mu^n}(S - \mathbb{E}_{\mu^n}(S) \ge n\varepsilon) \\
&\quad \le \exp\Bigl(-\frac{2n^2\varepsilon^2}{nM^2}\Bigr)
\end{aligned}
$$
이고, 이것이 둘째 부등식이다. 같은 항목의 절댓값이 있는 부등식에서 셋째가 나온다. $-L_1, \dots, -L_n$도 서로 독립이고 값이 $[-M, 0]$에 들므로, 이것에 같은 정리를 쓰면 첫째가 나온다. 0–1 손실의 값은 $0$ 아니면 $1$이다.

**(4)** (i)은 (ii)와 같은 방법이다. $h \in \operatorname{ERM}_{\mathcal{H}}(s)$이고 $h' \in \mathcal{H}$이면
$$
\begin{aligned}
\operatorname{risk}_\mu(h) &\le \operatorname{risk}_s(h) + \varepsilon \\
&\le \operatorname{risk}_s(h') + \varepsilon \\
&\le \operatorname{risk}_\mu(h') + 2\varepsilon
\end{aligned}
$$
이다. 곧 $\operatorname{risk}_\mu(h) - 2\varepsilon$은 $\mathcal{H}$의 가설의 위험 전체의 집합의 하계이므로 하한 이하이다.

(ii) $w' \in W$이면 $\inf_{w''} \operatorname{risk}_s^{\ell}(w'') \le \operatorname{risk}_s^{\ell}(w')$이므로
$$
\begin{aligned}
\operatorname{risk}_\mu^{\ell}(w) &\le \operatorname{risk}_s^{\ell}(w) + \varepsilon \\
&\le \operatorname{risk}_s^{\ell}(w') + \tau + \varepsilon \\
&\le \operatorname{risk}_\mu^{\ell}(w') + \tau + 2\varepsilon
\end{aligned}
$$
이고, 마찬가지로 하한으로 옮긴다.

**(5)** 먼저 무한집합 $X$가 모든 자연수 $N$에 대하여 원소가 $N$개인 부분집합을 갖는다는 것을 $N$에 관한 귀납법으로 보인다. $X \ne \emptyset$이므로 $N = 1$에서 성립한다. $C \subseteq X$가 원소를 $N$개 가지면 $X$가 유한집합이 아니므로 $C \ne X$이고, $x \in X - C$를 더한 $C \cup \{x\}$는 원소를 $N + 1$개 갖는다([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]).

$N \ge n/\varepsilon$인 자연수 $N$을 잡고([[archimedean-property|아르키메데스 성질]]의 (1)) $C \subseteq X$를 원소가 $N$개인 집합이라 하자. $T = \{(x, 1) : x \in C\}$ 위의 [[uniform-distribution|균등 분포]]를 $\mu$라 한다. $C$에서 $1$이고 그 밖에서 $0$인 함수는 $\mathcal{H}$에 들고 위험이 $0$이므로 $\mu$는 $\mathcal{H}$로 실현가능하다. $s \in T^n$이면 $s$에 나온 입력의 집합 $D = \{x_1, \dots, x_n\}$은 $C$의 부분집합이고 원소가 $n$개 이하이다. $D$에서 $1$이고 그 밖에서 $0$인 함수를 $h$라 하자. $D$가 유한집합이므로 $h \in \mathcal{H}$이고, $y_i = 1$이므로 $\operatorname{risk}_s(h) = 0$이다. (1)의 (ii)에 의해 $h \in \operatorname{ERM}_{\mathcal{H}}(s)$이다. $h$는 $x \in C - D$인 자료점에서 모두 틀리므로 $\operatorname{risk}_\mu(h) = \tfrac{N - |D|}{N} \ge 1 - \tfrac{n}{N} \ge 1 - \varepsilon$이다.

**(6)** $s'$의 $i$번째 자료점은 $(x_i, \beta(y_i))$이고, $\beta$가 단사이므로 $\beta(h(x_i)) \ne \beta(y_i)$인 것은 정확히 $h(x_i) \ne y_i$일 때이다. 그래서 두 경험위험이 같다. $\mathcal{H}'$의 원소는 $h \in \mathcal{H}$에 대한 $\beta \circ h$ 전체이므로, 가장 작은 경험위험도 같고 그것을 갖는 가설도 서로 대응한다.
:::

## 예시와 반례

:::example[표본이 바뀌면 고른 가설도 바뀐다]
$X = \{1, 2\}$, $Y = \{0, 1\}$, $\mu(1, 1) = \tfrac12$, $\mu(2, 0) = \tfrac{3}{10}$, $\mu(2, 1) = \tfrac15$이고 $\mathcal{H} = Y^X$라 합시다. 가설을 $(h(1), h(2))$로 적습니다. 표본이 $s = ((1, 1), (2, 1), (1, 1))$이면 $(1, 1)$만이 경험위험 $0$이므로 $\operatorname{ERM}_{\mathcal{H}}(s) = \{(1, 1)\}$이고 그 위험은 $\tfrac{3}{10}$입니다. 위험이 가장 작은 가설은 $(1, 0)$이고 그 위험은 $\tfrac15$입니다. 표본이 $((1, 1), (1, 1), (1, 1))$이면 $h(2)$를 정할 근거가 없어 $\operatorname{ERM}_{\mathcal{H}}(s) = \{(1, 0), (1, 1)\}$입니다.
:::

:::example[필요한 표본의 길이]
가설 하나를 정해 두고 길이 $n$인 표본에서 경험위험을 구한다고 합시다. 그것이 위험에서 $0.05$ 이상 벗어날 확률을 $0.01$ 이하로 하려면 (3)에 의해 $2\exp(-0.005\,n) \le 0.01$, 곧 $n \ge 200 \ln 200$이면 충분합니다. $200 \ln 200$은 약 $1059.7$이므로 $n = 1060$이면 됩니다. 이 수는 가설이 무엇인지, 자료분포가 무엇인지에 따라 달라지지 않습니다.
:::

:::counterexample[표본을 보고 고른 가설에 (3)을 쓰는 잘못]
(5)에서 $n = 100$, $\varepsilon = 0.01$로 두고 표본마다 외우는 가설을 고르면, 모든 표본에서 위험과 경험위험의 차가 $0.99$ 이상입니다. (3)은 $w$를 정해 두고 $s$를 뽑을 때의 정리이므로 여기에 쓸 수 없습니다. 표본마다 다른 가설을 고르면 $\ell(w, z_1), \dots, \ell(w, z_n)$의 $w$가 $s$에 따라 달라져 회프딩 부등식의 가정이 깨집니다.
:::

## 확인 질문

:::check[$\mathcal{H}$가 가설 하나 $h_0$만 가지면 $\operatorname{ERM}_{\mathcal{H}}(s)$는 무엇이고 (4)의 (i)은 무엇을 말하는가?]
$\operatorname{ERM}_{\mathcal{H}}(s) = \{h_0\}$입니다. 하한이 $\operatorname{risk}_\mu(h_0)$ 자신이므로 둘째 부등식은 $\operatorname{risk}_\mu(h_0) \le \operatorname{risk}_\mu(h_0) + 2\varepsilon$이라는 당연한 말입니다.
:::

:::check[0–1 손실이 아닌 손실함수에서는 경험위험을 가장 작게 하는 $w$가 없을 수 있는가?]
있을 수 있습니다. $W = (0, \infty)$이고 $\ell(w, z) = w$이면 경험위험은 $w$이고 하한 $0$에 이르는 $w$가 없습니다. 그래서 (4)의 (ii)는 하한에 $\tau$만큼 가까운 $w$로 적혀 있습니다.
:::
