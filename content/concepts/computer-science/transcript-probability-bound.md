---
title: 대화 기록의 확률로 하는 어림
title_en: Bounding Advantage by Transcript Probabilities
aliases: [계수 H 방법, 대화 기록의 비, 나쁜 대화 기록, H-coefficient method, transcript ratio, bad transcripts]
kind: theorem
field: computer-science
msc: ["94A60", "60C05"]
level: undergrad
summary: 두 응답자에게서 어떤 대화 기록이 나올 확률의 비가 드문 나쁜 기록을 빼고 늘 1 에 가까우면, 크기에 제한이 없는 공격자도 둘을 거의 구별하지 못한다는 것을 증명한다. 질문을 앞의 답에 맞추어 고르는 공격자를 다루는 어려움이, 질문을 정해 두었을 때의 확률을 견주는 일로 바뀐다.
requires: [adversary-with-queries, computational-indistinguishability, statistical-distance, sum-over-a-finite-set, bernoulli-inequality, order-properties-of-reals]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "12.4절 가운데 Lemma 56 의 증명, p. 81–83"
    checked: original
    note: "출처는 루비–래코프 구성의 증명 안에서 대화 기록마다의 확률을 견주는 합을 쓴다. 따로 정리로 적지는 않는다. 이 항목은 그 방법을 아무 응답자 둘에 대한 정리로 적었고, 한쪽 부등식만으로 충분하다는 증명은 이 항목이 쓴 것이다. '계수 H 방법'이라는 이름은 출처에 나오지 않는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
응답자, 공격자, 무작위 공격자, 대화 기록 $\operatorname{tr}_{\mathcal{A}}^{\mathcal{R}}$과 그 확률 $p_{\mathcal{R}}(\tau)$는 [[adversary-with-queries|공격자와 응답자]]의 것이고, $\approx_{s,q,\varepsilon}$은 [[computational-indistinguishability|계산으로 구별되지 않음]], $\operatorname{sd}$는 [[statistical-distance|통계적 거리]]의 것이다. $\mathcal{R}$와 $\mathcal{R}'$은 꼴이 같고 질문을 $q$번 이상 받는 응답자이며, $\mathcal{T}$는 길이가 맞는 열 $\tau = (y_0, x_1, y_1, \dots, x_q, y_q)$ 전체의 집합이다. $\delta, \eta \ge 0$은 실수이다.

1. (한 공격자) $\mathcal{A}$가 질문을 $q$번 하는 공격자이고 $B \subseteq \mathcal{T}$라 하자. $P(\operatorname{tr}_{\mathcal{A}}^{\mathcal{R}'} \in B) \le \delta$이고, $p_{\mathcal{R}'}(\tau) > 0$이며 $B$에 속하지 않는 모든 $\tau \in \mathcal{T}$에서
   $$
   p_{\mathcal{R}}(\tau) \ge (1 - \eta)\, p_{\mathcal{R}'}(\tau)
   $$
   이면
   $$
   \begin{aligned}
   &\operatorname{sd}\bigl(\operatorname{tr}_{\mathcal{A}}^{\mathcal{R}}, \operatorname{tr}_{\mathcal{A}}^{\mathcal{R}'}\bigr) \\
   &\quad \le \delta + \eta
   \end{aligned}
   $$
   이다. 따라서 출력의 길이가 $1$이면 $|P(\mathcal{A}^{\mathcal{R}} = 1) - P(\mathcal{A}^{\mathcal{R}'} = 1)| \le \delta + \eta$이다.
2. (모든 공격자) $B$에 관한 조건 $P(\operatorname{tr}_{\mathcal{A}}^{\mathcal{R}'} \in B) \le \delta$가 질문을 $q$번 하는 모든 공격자 $\mathcal{A}$에서 성립하고 나머지 조건이 (1)과 같으면, 모든 $s$에서 $\mathcal{R} \approx_{s,q,\delta+\eta} \mathcal{R}'$이다. 질문을 $q$번 이하로 하는 무작위 공격자의 이점도 $\delta + \eta$ 이하이다.
:::

:::english
Responders, adversaries, randomized adversaries, the transcript $\operatorname{tr}_{\mathcal{A}}^{\mathcal{R}}$ and its probability $p_{\mathcal{R}}(\tau)$ are as in the entry on adversaries with queries; $\approx_{s,q,\varepsilon}$ and $\operatorname{sd}$ are as in the corresponding entries. Let $\mathcal{R}$ and $\mathcal{R}'$ be responders of the same format accepting at least $q$ queries, and let $\mathcal{T}$ be the set of all sequences $\tau = (y_0, x_1, y_1, \dots, x_q, y_q)$ of the appropriate lengths. Let $\delta, \eta \ge 0$ be real.

1. (One adversary) Let $\mathcal{A}$ be an adversary making $q$ queries and let $B \subseteq \mathcal{T}$. If $P(\operatorname{tr}_{\mathcal{A}}^{\mathcal{R}'} \in B) \le \delta$ and
   $$
   p_{\mathcal{R}}(\tau) \ge (1 - \eta)\, p_{\mathcal{R}'}(\tau)
   $$
   for all $\tau \in \mathcal{T}$ with $p_{\mathcal{R}'}(\tau) > 0$ not belonging to $B$, then
   $$
   \begin{aligned}
   &\operatorname{sd}\bigl(\operatorname{tr}_{\mathcal{A}}^{\mathcal{R}}, \operatorname{tr}_{\mathcal{A}}^{\mathcal{R}'}\bigr) \\
   &\quad \le \delta + \eta.
   \end{aligned}
   $$
   Hence $|P(\mathcal{A}^{\mathcal{R}} = 1) - P(\mathcal{A}^{\mathcal{R}'} = 1)| \le \delta + \eta$ if the output length is $1$.
2. (All adversaries) If the condition $P(\operatorname{tr}_{\mathcal{A}}^{\mathcal{R}'} \in B) \le \delta$ on $B$ holds for every adversary $\mathcal{A}$ making $q$ queries, and the other condition is as in (1), then $\mathcal{R} \approx_{s,q,\delta+\eta} \mathcal{R}'$ for all $s$. The advantage of a randomized adversary making at most $q$ queries is also at most $\delta + \eta$.
:::

## 직관

두 사람과 번갈아 스무고개를 한다고 합시다. 다음 질문은 앞의 대답을 듣고 정하므로, 가능한 대화의 줄기가 아주 많고 두 사람에게 하는 질문도 서로 달라집니다. 그래서 "두 사람의 대답이 얼마나 비슷한가"를 바로 재기가 어렵습니다. 이 정리는 순서를 바꿉니다. 먼저 대화 하나를 통째로 정해 놓고, "이 질문들을 받았을 때 이렇게 대답할 확률"만 두 사람에게서 견줍니다. 여기에는 질문하는 사람의 전략이 들어가지 않습니다.

거의 모든 대화에서 첫째 사람의 확률이 둘째 사람의 확률보다 크게 작지 않다면, 어떤 전략으로도 둘을 가려내지 못합니다. 크게 작은 대화가 몇 개 있어도 괜찮습니다. 둘째 사람과 이야기할 때 그런 대화가 나올 확률이 작기만 하면 됩니다. 그것이 나쁜 대화의 집합 $B$입니다.

한쪽 부등식만 요구하는 것이 이상해 보일 수 있습니다. 첫째 사람의 확률이 훨씬 큰 대화가 있으면 어떻게 될까요? 확률은 모두 더해 $1$이므로, 다른 대화에서 많이 모자라지 않은 이상 어느 대화에서 많이 남을 수도 없습니다. 모자란 양의 합과 남는 양의 합이 같습니다.

## 증명

:::idea
통계적 거리는 $\mathcal{R}'$ 쪽의 확률이 $\mathcal{R}$ 쪽보다 큰 만큼의 합이다. 나쁜 기록에서는 그 합이 $\delta$ 이하이고, 나머지 기록에서는 확률마다 $\eta$배 이하이다.
:::

:::hint
공격자의 질문은 앞의 답으로 정해지므로, $\tau$가 $\mathcal{A}$의 대화 기록일 확률은 $p(\tau)$이거나 $0$이다. 어느 쪽인지는 응답자와 관계가 없다.
:::

:::proof
**(1)** $P(\operatorname{tr}_{\mathcal{A}}^{\mathcal{R}} = \tau)$를 $P(\tau)$, $P(\operatorname{tr}_{\mathcal{A}}^{\mathcal{R}'} = \tau)$를 $P'(\tau)$로 줄여 쓰자. [[adversary-with-queries|공격자와 응답자]]의 (8)에 의해, 질문이 모두 $\mathcal{A}$가 앞의 답을 듣고 하는 질문인 $\tau$에서는 $P(\tau) = p_{\mathcal{R}}(\tau)$이고 $P'(\tau) = p_{\mathcal{R}'}(\tau)$이며, 그 밖의 $\tau$에서는 둘 다 $0$이다. $B$에 속하지 않고 $P'(\tau) > 0$인 $\tau$에서는 가정에 의해 $P'(\tau) - P(\tau) \le \eta P'(\tau)$이다. $P'(\tau) = 0$이면 $P'(\tau) - P(\tau) \le 0$이다. [[statistical-distance|통계적 거리]]의 (1)과 (2)에 의해
$$
\begin{aligned}
&\operatorname{sd}\bigl(\operatorname{tr}_{\mathcal{A}}^{\mathcal{R}}, \operatorname{tr}_{\mathcal{A}}^{\mathcal{R}'}\bigr) \\
&= \sum_{\tau \in \mathcal{T}} \bigl(P'(\tau) - P(\tau)\bigr)^+ \\
&\le \sum_{\tau \in B} P'(\tau) + \sum_{\tau \notin B} \eta P'(\tau) \\
&\le \delta + \eta
\end{aligned}
$$
이다. 공격자의 출력은 대화 기록의 함수이므로(같은 항목의 (5)의 (ii)), 출력이 $1$이라는 사건은 대화 기록이 어떤 집합에 속한다는 사건이다. [[statistical-distance|통계적 거리]]의 (1)에 의해 두 확률의 차는 $\operatorname{sd}$ 이하이다.

**(2)** 질문을 $q$번 이하로 하는 공격자는 [[adversary-with-queries|공격자와 응답자]]의 (6)에 의해 출력이 같고 질문을 꼭 $q$번 하는 공격자로 바꿀 수 있으므로 (1)을 쓴다. 무작위 공격자의 이점은 같은 항목의 (1)의 (iii)에 의해 그 가운데 어느 한 공격자의 이점 이하이다.
:::

## 예시와 반례

:::example[조금 치우친 동전]
$0 \le \theta \le 1$이라 하고, $\mathcal{R}$는 질문마다 서로 독립으로 $1$일 확률이 $\frac{1}{2}(1 + \theta)$인 한 글자를, $\mathcal{R}'$은 균등한 한 글자를 답한다고 합시다. 답의 열 하나가 나올 확률은 $\mathcal{R}'$에서 $2^{-q}$이고 $\mathcal{R}$에서는 $1$이 $j$개일 때 $2^{-q}(1 + \theta)^j(1 - \theta)^{q - j} \ge 2^{-q}(1 - \theta)^q$입니다. [[bernoulli-inequality|베르누이 부등식]]에 의해 $(1 - \theta)^q \ge 1 - q\theta$이므로 $B = \emptyset$, $\delta = 0$, $\eta = q\theta$로 쓸 수 있고, 이점은 $q\theta$ 이하입니다. 질문이 한 번이면 진짜 이점은 $\theta/2$입니다.
:::

:::example[나쁜 기록이 꼭 필요한 경우]
$\mathcal{R}'$은 질문마다 $\{0, 1\}^n$의 균등한 단어를 서로 독립으로 답하고, $\mathcal{R}$는 같은 방법으로 답하되 답이 $0^n$이면 $1^n$으로 바꾼다고 합시다. 답에 $0^n$이 있는 $\tau$에서는 $p_{\mathcal{R}}(\tau) = 0$이므로 $B$에 넣어야 합니다. $\mathcal{R}'$에서 이런 기록이 나올 확률은 $q2^{-n}$ 이하입니다. 나머지 기록에서는 $p_{\mathcal{R}}(\tau) \ge p_{\mathcal{R}'}(\tau)$이므로 $\eta = 0$이고, 이점은 $q2^{-n}$ 이하입니다.
:::

:::counterexample[나쁜 기록의 확률을 다른 쪽에서 재면 틀린다]
$q = 1$이고 $\mathcal{R}$는 늘 $0$을, $\mathcal{R}'$은 균등한 한 글자를 답한다고 합시다. 답이 $1$인 기록의 집합을 $B$라 하면 $\mathcal{R}$에서 $B$의 확률은 $0$이고, 나머지 기록에서는 $p_{\mathcal{R}}(\tau) = 1 \ge \frac{1}{2} = p_{\mathcal{R}'}(\tau)$입니다. $\mathcal{R}$에서 잰 $\delta = 0$과 $\eta = 0$을 쓰면 이점이 $0$이라는 거짓 결론이 나옵니다. 답을 그대로 내는 공격자의 이점은 $\frac{1}{2}$입니다. $\delta$는 부등식의 오른쪽에 있는 $\mathcal{R}'$에서 재야 하고, 그 값은 $\frac{1}{2}$입니다.
:::

## 확인 질문

:::check[모든 $\tau$에서 $p_{\mathcal{R}}(\tau) \ge p_{\mathcal{R}'}(\tau)$이면 무엇을 알 수 있는가?]
$B = \emptyset$, $\delta = \eta = 0$이므로 어떤 공격자도 둘을 구별하지 못합니다. 실제로는 이때 모든 $\tau$에서 등호가 성립합니다. 질문을 정해 두고 답에 대해 더하면 두 쪽의 합이 모두 $1$이기 때문입니다.
:::

:::check[$q = 0$이면 (1)은 무엇이 되는가?]
대화 기록이 여는 단어 하나이므로, 두 무작위 단어의 통계적 거리에 관한 부등식입니다. $P(Y \in B) \le \delta$이고 $B$ 밖에서 $P(X = y) \ge (1 - \eta)P(Y = y)$이면 $\operatorname{sd}(X, Y) \le \delta + \eta$입니다.
:::
