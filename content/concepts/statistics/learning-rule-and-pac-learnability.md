---
title: 학습 규칙과 PAC 학습가능성
title_en: Learning Rules and PAC Learnability
aliases: [학습 규칙, PAC 학습, PAC 학습가능, 불가지론적 PAC 학습, 균등수렴 성질, 표본 복잡도, learning rule, PAC learning, agnostic PAC learning, uniform convergence property, sample complexity]
kind: definition
field: statistics
msc: ["68Q32"]
level: undergrad
summary: "표본마다 가설의 집합을 내놓는 학습 규칙을 정하고, 표본이 길어지면 자료분포가 무엇이든 높은 확률로 가설류의 가장 작은 위험에 가까워지는 것을 PAC 학습이라 한다. 실현가능한 경우와 일반의 경우를 견주고, 초과위험의 평균으로 쓴 꼴과 균등수렴에서 경험위험 최소화의 학습이 나오는 것을 증명한다."
requires: [supervised-learning-problem, empirical-risk-minimization, upper-bound-and-supremum, linearity-of-expectation, markov-inequality-for-random-variables, supremum-and-arithmetic]
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.2절 Formal setup, 식 (142)와 PAC 학습의 정의, p. 50; 3.4절 Generalization bounds via uniform convergence, 식 (158), p. 55"
    checked: original
    note: "출처의 학습 알고리즘은 가설 하나를 가설류 안에서 내놓고, 다항식 시간에 돌아야 한다는 조건이 정의에 들어 있다. 이 항목은 가설의 집합을 내놓는 규칙으로 넓히고, 가설류 밖의 가설을 허용하며, 계산 시간은 묻지 않는다. 식 (158)은 (4)의 바탕이 되는 부등식이다."
  - ref: hazan-online-convex-optimization
    loc: "9.1.1절 Overfitting, p. 148–149; 9.1.4절 Defining generalization and learnability, Definition 9.2 (PAC learnability), Definition 9.3 (agnostic PAC learnability), p. 152–153"
    checked: original
    note: "두 정의는 각각 실현가능한 경우와 불가지론적 학습이고, 표본의 길이가 ε 과 δ 에만 달려 있으며 자료분포와 무관하다는 것은 이 항목도 같다. 출처의 알고리즘은 가설 하나를 내놓는다. 내놓는 가설이 가설류에 들면 properly learnable, 다른 가설류의 가설을 내놓아도 되면 improperly learnable 이라고 나누어 부르며(p. 152), 예시 '가설류 밖의 가설을 내놓는 규칙'은 뒤의 경우이다. 반례 '표본의 길이가 자료분포에 따라 달라지는 규칙'의 규칙은 9.1.1절의 표본을 외우는 규칙과 같은 발상이다."
  - ref: shashua-introduction-to-machine-learning
    loc: "7.1절 The Formal Model, Definition 1 (Formal Model), p. 70–72"
    checked: original
    note: "Definition 1 은 ε 과 δ 마다 표본의 길이가 있어 모든 분포에서 성립해야 한다는 조건을 가장 작은 오차와 견주는 꼴로 적으며, 이 항목의 불가지론적 PAC 학습에 해당한다. 출처의 학습 알고리즘은 개념류 안의 개념 하나를 내놓는다. 표본의 길이가 분포에 따라 달라지지 않아야 하는 까닭을 p. 72 에서 설명하며, 반례 '표본의 길이가 자료분포에 따라 달라지는 규칙'이 그 조건을 어기는 예이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$X$, $Y$, $Z = X \times Y$, 자료분포 $\mu$, 가설류, 위험 $\operatorname{risk}_\mu$, 실현가능, 표본, $P_{\mu^n}$, $\mathbb{E}_{\mu^n}$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, 경험위험 $\operatorname{risk}_s$와 $\operatorname{ERM}_{\mathcal{H}}(s)$는 [[empirical-risk-minimization|경험위험 최소화]]의 것이다. $\mathcal{H} \subseteq Y^X$는 공집합이 아닌 가설류이다. $\mathcal{H}$의 가장 작은 위험을
$$
\operatorname{risk}_\mu(\mathcal{H}) = \inf_{h \in \mathcal{H}} \operatorname{risk}_\mu(h)
$$
로 쓴다. 이 하한에 이르는 $h$는 없을 수 있다.

**학습 규칙.** 자연수 $n$과 $s \in Z^n$마다 $Y^X$의 공집합이 아닌 부분집합 $\mathcal{A}(s)$를 대응시키는 것을 **학습 규칙**(learning rule)이라 한다. 모든 $s$에서 $\mathcal{A}(s) \subseteq \mathcal{H}$이면 $\mathcal{A}$를 $\mathcal{H}$ **안의** 학습 규칙이라 한다. 모든 $\mathcal{A}(s)$의 원소가 하나뿐이면 $\mathcal{A}$를 **한 값 규칙**이라 하고, $\mathcal{A}(s)$로 그 원소도 나타낸다. 학습 규칙에 관한 진술은 $\mathcal{A}(s)$의 모든 가설에 관한 진술이다.

$$
\operatorname{risk}_\mu(\mathcal{A}(s)) = \sup_{h \in \mathcal{A}(s)} \operatorname{risk}_\mu(h)
$$
로 쓴다. 한 값 규칙에서는 이것이 내놓은 가설의 위험이다.

**PAC 학습.** 다음을 만족하면, 그리고 그때에만 $\mathcal{A}$가 $\mathcal{H}$를 **불가지론적으로 PAC 학습한다**(agnostically PAC learns)고 한다. $0 < \varepsilon < 1$, $0 < \delta < 1$인 모든 $\varepsilon$, $\delta$에 대하여 자연수 $N$이 있어, $n \ge N$인 모든 자연수 $n$과 $Z$ 위의 모든 자료분포 $\mu$에서
$$
\begin{aligned}
&P_{\mu^n}\bigl(\text{어떤 } h \in \mathcal{A}(s) \text{에서} \\
&\qquad \operatorname{risk}_\mu(h) > \operatorname{risk}_\mu(\mathcal{H}) + \varepsilon\bigr) \le \delta
\end{aligned}
$$
이다. "모든 자료분포"를 "$\mathcal{H}$로 실현가능한 모든 자료분포"로 바꾼 조건을 만족하면, 그리고 그때에만 $\mathcal{A}$가 $\mathcal{H}$를 **실현가능한 경우에 PAC 학습한다**고 한다. 이때 $\operatorname{risk}_\mu(\mathcal{H}) = 0$이다. 그런 학습 규칙이 있으면, 그리고 그때에만 $\mathcal{H}$는 불가지론적으로 (실현가능한 경우에) **PAC 학습가능하다**고 한다. $N$은 $\varepsilon$과 $\delta$에 따라 달라도 되지만 $\mu$에 따라 달라서는 안 된다.

**균등수렴 성질.** $0 < \varepsilon < 1$, $0 < \delta < 1$인 모든 $\varepsilon$, $\delta$에 대하여 자연수 $N$이 있어 $n \ge N$인 모든 자연수 $n$과 모든 자료분포 $\mu$에서
$$
\begin{aligned}
&P_{\mu^n}\Bigl(\sup_{h \in \mathcal{H}} |\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| > \varepsilon\Bigr) \\
&\quad \le \delta
\end{aligned}
$$
이면, 그리고 그때에만 $\mathcal{H}$가 **균등수렴 성질**(uniform convergence property)을 갖는다고 한다.

다음이 성립한다. $\mathcal{A}$는 학습 규칙이다.

1. (두 학습의 관계) $\mathcal{A}$가 $\mathcal{H}$를 불가지론적으로 PAC 학습하면 실현가능한 경우에 PAC 학습한다.
2. (평균으로 쓴 꼴) 자료분포 $\mu$와 자연수 $n$에 대하여
   $$
   \begin{aligned}
   &e_n(\mu) \\
   &\quad = \mathbb{E}_{\mu^n}\bigl(\max\{\operatorname{risk}_\mu(\mathcal{A}(s)) \\
   &\qquad\qquad - \operatorname{risk}_\mu(\mathcal{H}),\ 0\}\bigr)
   \end{aligned}
   $$
   로 두자. $\mathcal{A}$가 $\mathcal{H}$를 불가지론적으로 PAC 학습하는 것은 정확히, 모든 양수 $\varepsilon$에 대하여 자연수 $N$이 있어 $n \ge N$인 모든 $n$과 모든 자료분포 $\mu$에서 $e_n(\mu) \le \varepsilon$일 때이다. "모든 자료분포"를 "$\mathcal{H}$로 실현가능한 모든 자료분포"로 바꾸면 실현가능한 경우의 PAC 학습에 대한 같은 문장이 성립한다. $\mathcal{A}$가 $\mathcal{H}$ 안의 학습 규칙이면 $e_n(\mu) = \mathbb{E}_{\mu^n}(\operatorname{risk}_\mu(\mathcal{A}(s))) - \operatorname{risk}_\mu(\mathcal{H})$이다.
3. (작은 가설류) $\emptyset \ne \mathcal{H}_0 \subseteq \mathcal{H}$이고 $\mathcal{A}$가 $\mathcal{H}$를 불가지론적으로 (실현가능한 경우에) PAC 학습하면 $\mathcal{H}_0$도 그렇게 학습한다.
4. (균등수렴에서 학습으로) $\mathcal{H}$가 균등수렴 성질을 가지면 $s$에 $\operatorname{ERM}_{\mathcal{H}}(s)$를 대응시키는 학습 규칙은 $\mathcal{H}$를 불가지론적으로 PAC 학습한다.
5. (라벨 바꾸기) $\beta : Y \to Y'$이 전단사이고 $\hat\beta(x, y) = (x, \beta(y))$, $\mathcal{H}' = \{\beta \circ h : h \in \mathcal{H}\}$라 하자. $s \in Z^n$마다 $\mathcal{A}'(\hat\beta \circ s) = \{\beta \circ h : h \in \mathcal{A}(s)\}$로 정한 $\mathcal{A}'$은 라벨의 집합이 $Y'$인 학습 규칙이고, $\mathcal{A}'$이 $\mathcal{H}'$을 불가지론적으로 (실현가능한 경우에) PAC 학습하는 것은 정확히 $\mathcal{A}$가 $\mathcal{H}$를 그렇게 학습할 때이다. 균등수렴 성질도 $\mathcal{H}$가 가질 때, 그리고 그때에만 $\mathcal{H}'$이 갖는다.
:::

:::english
$X$, $Y$, $Z = X \times Y$, data distributions $\mu$, hypothesis classes, the risk $\operatorname{risk}_\mu$, realizability, samples, $P_{\mu^n}$ and $\mathbb{E}_{\mu^n}$ are as in the definition of the supervised learning problem; the empirical risk $\operatorname{risk}_s$ and $\operatorname{ERM}_{\mathcal{H}}(s)$ are as in empirical risk minimization. Let $\mathcal{H} \subseteq Y^X$ be a nonempty hypothesis class. Write
$$
\operatorname{risk}_\mu(\mathcal{H}) = \inf_{h \in \mathcal{H}} \operatorname{risk}_\mu(h)
$$
for the smallest risk of $\mathcal{H}$. There may be no $h$ attaining this infimum.

**Learning rules.** An assignment of a nonempty subset $\mathcal{A}(s)$ of $Y^X$ to every natural number $n$ and every $s \in Z^n$ is a **learning rule**. If $\mathcal{A}(s) \subseteq \mathcal{H}$ for all $s$, then $\mathcal{A}$ is a learning rule **in** $\mathcal{H}$. If every $\mathcal{A}(s)$ has exactly one element, $\mathcal{A}$ is a **single-valued rule**, and $\mathcal{A}(s)$ also denotes that element. A statement about a learning rule is a statement about all hypotheses in $\mathcal{A}(s)$.

Write
$$
\operatorname{risk}_\mu(\mathcal{A}(s)) = \sup_{h \in \mathcal{A}(s)} \operatorname{risk}_\mu(h) .
$$
For a single-valued rule this is the risk of the hypothesis returned.

**PAC learning.** $\mathcal{A}$ **agnostically PAC learns** $\mathcal{H}$ if and only if for all $\varepsilon$, $\delta$ with $0 < \varepsilon < 1$, $0 < \delta < 1$ there is a natural number $N$ such that for every natural number $n \ge N$ and every data distribution $\mu$ on $Z$
$$
\begin{aligned}
&P_{\mu^n}\bigl(\text{for some } h \in \mathcal{A}(s), \\
&\qquad \operatorname{risk}_\mu(h) > \operatorname{risk}_\mu(\mathcal{H}) + \varepsilon\bigr) \le \delta .
\end{aligned}
$$
If and only if the condition with "every data distribution" replaced by "every data distribution realizable by $\mathcal{H}$" holds, $\mathcal{A}$ **PAC learns $\mathcal{H}$ in the realizable case**; then $\operatorname{risk}_\mu(\mathcal{H}) = 0$. If and only if such a learning rule exists, $\mathcal{H}$ is agnostically **PAC learnable** (PAC learnable in the realizable case). The number $N$ may depend on $\varepsilon$ and $\delta$ but not on $\mu$.

**Uniform convergence property.** $\mathcal{H}$ has the **uniform convergence property** if and only if for all $\varepsilon$, $\delta$ with $0 < \varepsilon < 1$, $0 < \delta < 1$ there is a natural number $N$ such that for every natural number $n \ge N$ and every data distribution $\mu$
$$
\begin{aligned}
&P_{\mu^n}\Bigl(\sup_{h \in \mathcal{H}} |\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| > \varepsilon\Bigr) \\
&\quad \le \delta .
\end{aligned}
$$

The following hold. Here $\mathcal{A}$ is a learning rule.

1. (The two notions) If $\mathcal{A}$ agnostically PAC learns $\mathcal{H}$, then it PAC learns $\mathcal{H}$ in the realizable case.
2. (Formulation by means) For a data distribution $\mu$ and a natural number $n$ put
   $$
   \begin{aligned}
   &e_n(\mu) \\
   &\quad = \mathbb{E}_{\mu^n}\bigl(\max\{\operatorname{risk}_\mu(\mathcal{A}(s)) \\
   &\qquad\qquad - \operatorname{risk}_\mu(\mathcal{H}),\ 0\}\bigr) .
   \end{aligned}
   $$
   $\mathcal{A}$ agnostically PAC learns $\mathcal{H}$ if and only if for every positive $\varepsilon$ there is a natural number $N$ such that $e_n(\mu) \le \varepsilon$ for all $n \ge N$ and all data distributions $\mu$. With "all data distributions" replaced by "all data distributions realizable by $\mathcal{H}$", the same statement holds for PAC learning in the realizable case. If $\mathcal{A}$ is a learning rule in $\mathcal{H}$, then $e_n(\mu) = \mathbb{E}_{\mu^n}(\operatorname{risk}_\mu(\mathcal{A}(s))) - \operatorname{risk}_\mu(\mathcal{H})$.
3. (Smaller classes) If $\emptyset \ne \mathcal{H}_0 \subseteq \mathcal{H}$ and $\mathcal{A}$ learns $\mathcal{H}$ agnostically (in the realizable case), then it learns $\mathcal{H}_0$ in the same sense.
4. (From uniform convergence to learning) If $\mathcal{H}$ has the uniform convergence property, then the learning rule assigning $\operatorname{ERM}_{\mathcal{H}}(s)$ to $s$ agnostically PAC learns $\mathcal{H}$.
5. (Relabelling) Let $\beta : Y \to Y'$ be a bijection, $\hat\beta(x, y) = (x, \beta(y))$ and $\mathcal{H}' = \{\beta \circ h : h \in \mathcal{H}\}$. Putting $\mathcal{A}'(\hat\beta \circ s) = \{\beta \circ h : h \in \mathcal{A}(s)\}$ for $s \in Z^n$ defines a learning rule $\mathcal{A}'$ with label set $Y'$, and $\mathcal{A}'$ learns $\mathcal{H}'$ agnostically (in the realizable case) if and only if $\mathcal{A}$ learns $\mathcal{H}$ in the same sense. Likewise $\mathcal{H}'$ has the uniform convergence property if and only if $\mathcal{H}$ has it.
:::

## 직관

PAC 는 "아마도 거의 옳은"(probably approximately correct)의 머리글자입니다. "거의"는 $\varepsilon$입니다. 고른 가설의 위험이 가설류에서 얻을 수 있는 가장 작은 위험보다 $\varepsilon$ 넘게 크지 않으면 만족합니다. "아마도"는 $\delta$입니다. 표본이 우연히 이상하게 뽑히는 일은 막을 수 없으므로 그럴 확률이 $\delta$ 이하이기만 바랍니다.

조건에서 가장 센 부분은 $N$이 자료분포 $\mu$와 무관하다는 것입니다. 우리는 $\mu$를 모르므로 "이 $\mu$에서는 표본이 얼마나 필요하다"는 말은 쓸모가 없습니다. 어떤 $\mu$가 와도 통하는 표본의 길이를 미리 정할 수 있어야 합니다.

"불가지론적"이라는 말은 정답이 가설류 안에 있는지 모른다는 뜻입니다. 정답이 없으면 위험을 $0$ 가까이로 줄일 수 없으므로, 대신 가설류에서 가장 나은 것과 견줍니다. 실현가능한 경우는 정답이 있다고 알고 시작하는 경우이고, 그만큼 배우기 쉽습니다.

학습 규칙이 가설 하나가 아니라 집합을 내놓게 한 까닭은 [[empirical-risk-minimization|경험위험 최소화]]에서 보았습니다. 경험위험이 가장 작은 가설이 여럿일 때 하나를 고르는 법을 정하지 않고, 어떤 것을 고르든 성립하는 것만 말합니다. 또 $\mathcal{H}$를 배울 때 $\mathcal{H}$ 밖의 가설을 내놓아도 됩니다. 견주는 기준이 $\mathcal{H}$일 뿐입니다.

## 성질의 증명

:::proof
위험은 모두 $0$ 이상 $1$ 이하이므로 위의 하한과 상한은 $[0, 1]$의 수로 정해진다.

**(1)** 실현가능한 $\mu$에서도 조건이 성립하므로 같은 $N$을 쓰면 된다. [[supervised-learning-problem|학습 문제와 위험]]의 (4)의 (i)에 의해 그런 $\mu$에서는 $\operatorname{risk}_\mu(\mathcal{H}) = 0$이다.

**(2)** $V(s) = \max\{\operatorname{risk}_\mu(\mathcal{A}(s)) - \operatorname{risk}_\mu(\mathcal{H}),\ 0\}$으로 두면 $0 \le V \le 1$이다. $\varepsilon > 0$일 때 $V(s) > \varepsilon$인 것은 정확히 $\mathcal{A}(s)$의 가설의 위험의 상한이 $\operatorname{risk}_\mu(\mathcal{H}) + \varepsilon$보다 클 때이고, [[upper-bound-and-supremum|상계와 상한]]의 (4)에 의해 이것은 $\operatorname{risk}_\mu(h) > \operatorname{risk}_\mu(\mathcal{H}) + \varepsilon$인 $h \in \mathcal{A}(s)$가 있다는 것과 같다. 그래서 PAC 학습의 조건은 $P_{\mu^n}(V > \varepsilon) \le \delta$이다.

$\mathcal{A}$가 $\mathcal{H}$를 학습한다고 하고 $\varepsilon > 0$이라 하자. $\varepsilon \ge 1$이면 언제나 $e_n(\mu) \le 1 \le \varepsilon$이다. $\varepsilon < 1$이면 정의를 $\tfrac{\varepsilon}{2}$, $\tfrac{\varepsilon}{2}$에 써서 $N$을 얻는다. $n \ge N$이면 $V \le \tfrac{\varepsilon}{2} + \chi_{\{V > \varepsilon/2\}}$이므로 [[linearity-of-expectation|기댓값의 선형성]]의 (3)의 (ii)와 (2)에 의해 $e_n(\mu) \le \tfrac{\varepsilon}{2} + P_{\mu^n}(V > \tfrac{\varepsilon}{2}) \le \varepsilon$이다.

거꾸로 평균의 조건이 성립한다고 하고 $0 < \varepsilon < 1$, $0 < \delta < 1$이라 하자. $n \ge N$인 모든 $n$과 모든 $\mu$에서 $e_n(\mu) \le \varepsilon\delta$인 $N$을 잡으면, [[markov-inequality-for-random-variables|마르코프 부등식]]의 (1)에 의해 $P_{\mu^n}(V > \varepsilon) \le P_{\mu^n}(V \ge \varepsilon) \le e_n(\mu)/\varepsilon \le \delta$이다. 두 방향 모두 $\mu$의 범위를 실현가능한 것으로 줄여도 그대로 통한다.

$\mathcal{A}(s) \subseteq \mathcal{H}$이면 $\operatorname{risk}_\mu(\mathcal{A}(s)) \ge \operatorname{risk}_\mu(\mathcal{H})$이므로 $\max$를 떼어도 된다.

**(3)** $\mathcal{H}_0 \subseteq \mathcal{H}$이므로 $\operatorname{risk}_\mu(\mathcal{H}) \le \operatorname{risk}_\mu(\mathcal{H}_0)$이다([[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (4)). $\operatorname{risk}_\mu(h) > \operatorname{risk}_\mu(\mathcal{H}_0) + \varepsilon$이면 $\operatorname{risk}_\mu(h) > \operatorname{risk}_\mu(\mathcal{H}) + \varepsilon$이므로 확률이 더 커지지 않는다. $\mathcal{H}_0$으로 실현가능한 $\mu$는 $\mathcal{H}$로도 실현가능하다. 따라서 같은 $N$을 쓰면 된다.

**(4)** [[empirical-risk-minimization|경험위험 최소화]]의 (1)의 (i)에 의해 이것은 학습 규칙이다. $0 < \varepsilon < 1$, $0 < \delta < 1$에 대하여 균등수렴 성질을 $\tfrac{\varepsilon}{2}$와 $\delta$에 써서 $N$을 얻는다. $n \ge N$이면, 확률이 $\delta$ 이하인 집합을 뺀 모든 $s$에서 모든 $h \in \mathcal{H}$가 $|\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| \le \tfrac{\varepsilon}{2}$를 만족한다. 그런 $s$에서는 같은 항목의 (4)의 (i)에 의해 모든 $h \in \operatorname{ERM}_{\mathcal{H}}(s)$에서 $\operatorname{risk}_\mu(h) \le \operatorname{risk}_\mu(\mathcal{H}) + \varepsilon$이다.

**(5)** $s$를 $\hat\beta \circ s$로 보내는 것은 $Z^n$에서 $(X \times Y')^n$으로의 전단사이므로 $\mathcal{A}'$은 모든 표본에서 정해지고 그 값은 공집합이 아니다. 학습 문제와 위험의 (3)에 의해 $X \times Y'$ 위의 자료분포 $\mu'$은 $Z$ 위의 자료분포 $\mu$와 하나씩 짝지어지고, 위험, 표본의 집합의 확률, 실현가능성이 그대로 옮겨진다. 따라서 $\operatorname{risk}_{\mu'}(\mathcal{H}') = \operatorname{risk}_\mu(\mathcal{H})$이고 두 학습 조건의 확률이 같다. 경험위험도 경험위험 최소화의 (6)에 의해 같으므로 균등수렴 성질의 확률도 같다.
:::

## 예시와 반례

:::example[가설이 하나뿐인 가설류]
$\mathcal{H} = \{h_0\}$이면 표본을 보지 않고 언제나 $\{h_0\}$을 내놓는 규칙의 위험은 $\operatorname{risk}_\mu(\mathcal{H})$와 같습니다. 그래서 모든 $\varepsilon$, $\delta$에서 $N = 1$로 충분합니다. 위험이 작다는 말은 아닙니다. $h_0$이 나쁜 가설이면 위험은 클 수 있지만, 견주는 상대가 $h_0$ 자신일 뿐입니다.
:::

:::example[가설류 밖의 가설을 내놓는 규칙]
$X = \{1, 2, 3\}$, $Y = \{0, 1\}$이고 $\mathcal{H}$가 한 점에서만 $1$인 가설 셋으로 되어 있다고 합시다. 표본에 라벨 $1$이 붙은 입력이 있으면 그 가운데 번호가 가장 작은 점 하나에서만 $1$인 가설을, 없으면 값이 모두 $0$인 가설을 내놓는 한 값 규칙을 생각합니다. 뒤의 가설은 $\mathcal{H}$에 들지 않습니다.

$\mu$가 $\mathcal{H}$로 실현가능하고 정답이 $a$에서만 $1$이라 하고, $\mu(a, 1) = p$라 합시다. $(a, 1)$이 표본에 한 번이라도 나오면 정답을 내놓고, 한 번도 나오지 않으면 위험이 $p$인 가설을 내놓습니다. 위험이 $\varepsilon$보다 클 확률은 $p > \varepsilon$일 때에만 $0$이 아닐 수 있고 그때 $(1 - p)^n \le (1 - \varepsilon)^n$입니다. 따라서 이 규칙은 실현가능한 경우에 $\mathcal{H}$를 PAC 학습합니다.
:::

:::counterexample[표본의 길이가 자료분포에 따라 달라지는 규칙]
$X = \mathbb{N}$, $Y = \{0, 1\}$, $\mathcal{H} = Y^X$이고, 표본에 나온 입력에는 처음 나온 라벨을, 나오지 않은 입력에는 $0$을 붙이는 한 값 규칙을 $\mathcal{A}$라 합시다. $\mu$를 $\mathcal{H}$로 실현가능한 자료분포라 하면 위험은 라벨이 $1$인데 표본에 나오지 않은 자료점의 확률 이하이고, 그 평균은 $\sum_{z \in T} \mu(z)(1 - \mu(z))^n$ 이하입니다. 이것은 $\mu$를 정해 두고 $n$을 키우면 $0$으로 갑니다.

그러나 $N$을 $\mu$와 무관하게 잡을 수는 없습니다. $n$이 무엇이든 $\mu$를 $(1, 1), (2, 1), \dots, (2n, 1)$ 위의 균등 분포로 잡으면 표본에 나오지 않은 점이 $n$개 이상이므로 모든 표본에서 위험이 $\tfrac12$ 이상입니다. 그래서 $\mathcal{A}$는 실현가능한 경우에도 $\mathcal{H}$를 PAC 학습하지 않습니다.
:::

## 확인 질문

:::check[예시 '가설류 밖의 가설을 내놓는 규칙'에서 $\varepsilon = 0.1$, $\delta = 0.05$이면 표본의 길이가 얼마면 충분한가?]
$(0.9)^n \le 0.05$이면 됩니다. $0.9^{28}$은 약 $0.0523$이고 $0.9^{29}$는 약 $0.0471$이므로 $n = 29$이면 충분합니다.
:::

:::check[모든 표본에 $Y^X$ 전체를 내놓는 규칙은 $Y = \{0, 1\}$일 때 어떤 $\mathcal{H}$를 실현가능한 경우에 PAC 학습하는가?]
어떤 것도 학습하지 못합니다. $h^* \in \mathcal{H}$와 점 $x_0 \in X$를 잡고 $\mu(x_0, h^*(x_0)) = 1$로 두면 $\mu$는 실현가능합니다. $x_0$에서 $h^*$와 다른 값을 갖는 가설이 $Y^X$에 있고 그 위험은 $1$입니다. 학습 규칙에 관한 말은 내놓은 집합의 모든 가설에 관한 말이므로, 좋은 가설이 섞여 있다는 것만으로는 모자랍니다.
:::
