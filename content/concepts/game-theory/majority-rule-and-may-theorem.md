---
title: 다수결과 메이 정리
title_en: Majority Rule and May's Theorem
aliases: [메이 정리, 메이의 정리, 다수결, 익명 조건, 중립 조건, 양의 반응 조건, May's theorem, majority rule, anonymity, neutrality, positive responsiveness]
kind: theorem
field: game-theory
msc: ["91B12", "91B14"]
level: undergrad
summary: 대안 둘에 대한 찬성, 반대, 기권의 표를 하나의 결정으로 바꾸는 규칙 가운데 투표자를 바꾸어도 같고, 두 대안을 바꾸면 결정도 바뀌고, 비긴 상태에서 한 표만 움직여도 그쪽으로 정해지는 것은 다수결뿐이라는 메이 정리를 증명한다. 세 조건 가운데 하나를 빼면 다른 규칙이 있다는 것도 보인다.
requires: [finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, image-of-finite-set, symmetric-group, well-ordering-principle, social-welfare-function]
proof: full
sources:
  - ref: afp-games-and-social-choice
    loc: "thys/SenSocialChoice/May.thy:17–26, 30–39, 52–60, 84–93, 125–143, 380–388, 406–419, 516–519, 539–552"
    checked: original
    note: "출처는 대안이 여럿인 센의 일반화를 다루고, 메이의 처음 정리는 대안이 둘인 경우라고 줄 22–26 에 적는다. 이 항목은 대안이 둘인 경우만 다룬다. anonymous, neutral, positively_responsive, MMD 가 이 항목의 익명 조건, 중립 조건, 양의 반응 조건, 다수결에 대응한다. 익명 조건을 투표자의 집합의 전단사로 적는 것도 같다. (1)이 MMD_l2r, (2)가 MMD_r2l 이다. (2)의 증명도 같은 차례이다. 두 표의 수가 같으면 익명과 중립으로 비긴다는 것이 줄 380–404 이고, 다르면 많은 쪽의 표를 기권으로 바꾸어 비긴 표에서 올린다는 것이 줄 406–514 이다. (3)과 같은 종류의 예를 메이의 논문이 들었다는 말이 줄 539–552 에 있고, 출처는 그 예를 싣지 않는다."
  - ref: knight-game-theory-class-site
    loc: "Social Choice, src/solutions/social-choice.md:63–74"
    checked: original
    note: "'Simple majority rule' 의 정의가 있다. 동순위가 없는 선호에서만 말하며, (4)가 그 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$은 자연수이고 $I = \{1, \dots, N\}$이다. $I$에서 $\{-1, 0, 1\}$로의 함수를 **표**라 하고, 표 전체의 집합을 $\{-1, 0, 1\}^N$으로 쓴다. 표 $t$에 대하여
$$
\begin{aligned}
P_t &= \{i \in I : t(i) = 1\}, \\
Q_t &= \{i \in I : t(i) = -1\}
\end{aligned}
$$
로 둔다. $-t$는 $i$에서의 값이 $-t(i)$인 표이고, 표 $t$, $t'$에 대하여 $t \le t'$은 모든 $i \in I$에서 $t(i) \le t'(i)$라는 뜻이다. 대안 둘 $a$, $b$가 있을 때 $t(i) = 1$은 투표자 $i$가 $a$를, $t(i) = -1$은 $b$를 고른 것으로, $t(i) = 0$은 어느 쪽도 고르지 않은 것으로 읽는다. 원소의 개수 $|P_t|$는 [[number-of-elements-is-unique]]의 것이다.

함수 $f : \{-1, 0, 1\}^N \to \{-1, 0, 1\}$을 **두 대안의 결정 규칙**이라 하고, 다음 세 조건을 생각한다.

- **익명 조건**(anonymity): 모든 표 $t$와 $I$의 모든 [[symmetric-group|치환]] $\sigma$에 대하여 $f(t \circ \sigma) = f(t)$이다.
- **중립 조건**(neutrality): 모든 표 $t$에 대하여 $f(-t) = -f(t)$이다.
- **양의 반응 조건**(positive responsiveness): $t \le t'$이고 $t \ne t'$이며 $f(t) \ge 0$인 모든 표 $t$, $t'$에 대하여 $f(t') = 1$이다.

**다수결**(majority rule)은 다음으로 정한 결정 규칙 $\operatorname{maj}$이다. $|P_t| > |Q_t|$이면 $\operatorname{maj}(t) = 1$, $|P_t| = |Q_t|$이면 $\operatorname{maj}(t) = 0$, $|P_t| < |Q_t|$이면 $\operatorname{maj}(t) = -1$이다.

다음이 성립한다.

1. 다수결은 익명 조건, 중립 조건, 양의 반응 조건을 모두 만족한다.
2. (메이 정리) 익명 조건, 중립 조건, 양의 반응 조건을 모두 만족하는 두 대안의 결정 규칙은 다수결뿐이다.
3. (세 조건이 저마다 필요하다)
   - (i) $N \ge 2$라 하자. $t(i) \ne 0$인 $i$가 있으면 그런 가장 작은 $i$에서의 값 $t(i)$를, 없으면 $0$을 $f(t)$라 하면, $f$는 중립 조건과 양의 반응 조건을 만족하고 익명 조건을 만족하지 않는다. $N = 1$이면 모든 결정 규칙이 익명 조건을 만족한다.
   - (ii) 값이 늘 $1$인 결정 규칙은 익명 조건과 양의 반응 조건을 만족하고 중립 조건을 만족하지 않는다.
   - (iii) 값이 늘 $0$인 결정 규칙은 익명 조건과 중립 조건을 만족하고 양의 반응 조건을 만족하지 않는다.
4. (다수결 관계) $A$가 유한집합이고 $a, b \in A$가 서로 다르며 $p$가 $A$ 위의 선호 프로필이라 하자([[social-welfare-function|사회 선호 함수]]). $a \succ_i^p b$이면 $t(i) = 1$, $b \succ_i^p a$이면 $t(i) = -1$인 표 $t$에 대하여, $(a, b)$가 $p$의 다수결 관계 $M_p$에 드는 것은 정확히 $\operatorname{maj}(t) = 1$일 때이고, $(b, a)$가 드는 것은 정확히 $\operatorname{maj}(t) = -1$일 때이다.
:::

:::english
Let $N$ be a natural number and $I = \{1, \dots, N\}$. A function from $I$ to $\{-1, 0, 1\}$ is called a **ballot vector**, and the set of all ballot vectors is written $\{-1, 0, 1\}^N$. For a ballot vector $t$ put
$$
\begin{aligned}
P_t &= \{i \in I : t(i) = 1\}, \\
Q_t &= \{i \in I : t(i) = -1\}.
\end{aligned}
$$
The ballot vector $-t$ has the value $-t(i)$ at $i$, and for ballot vectors $t$, $t'$ the relation $t \le t'$ means that $t(i) \le t'(i)$ for every $i \in I$. With two alternatives $a$, $b$, we read $t(i) = 1$ as voter $i$ choosing $a$, $t(i) = -1$ as choosing $b$, and $t(i) = 0$ as choosing neither. The number of elements $|P_t|$ is that of its entry.

A function $f : \{-1, 0, 1\}^N \to \{-1, 0, 1\}$ is called a **decision rule for two alternatives**. We consider three conditions.

- **Anonymity**: $f(t \circ \sigma) = f(t)$ for every ballot vector $t$ and every permutation $\sigma$ of $I$.
- **Neutrality**: $f(-t) = -f(t)$ for every ballot vector $t$.
- **Positive responsiveness**: $f(t') = 1$ for all ballot vectors $t$, $t'$ with $t \le t'$, $t \ne t'$ and $f(t) \ge 0$.

**Majority rule** is the decision rule $\operatorname{maj}$ defined as follows: $\operatorname{maj}(t) = 1$ if $|P_t| > |Q_t|$, $\operatorname{maj}(t) = 0$ if $|P_t| = |Q_t|$, and $\operatorname{maj}(t) = -1$ if $|P_t| < |Q_t|$.

The following hold.

1. Majority rule satisfies anonymity, neutrality and positive responsiveness.
2. (May's theorem) Majority rule is the only decision rule for two alternatives that satisfies anonymity, neutrality and positive responsiveness.
3. (Each of the three conditions is needed)
   - (i) Let $N \ge 2$. If there is $i$ with $t(i) \ne 0$, let $f(t)$ be the value $t(i)$ at the least such $i$, and otherwise let $f(t) = 0$. Then $f$ satisfies neutrality and positive responsiveness but not anonymity. If $N = 1$, every decision rule satisfies anonymity.
   - (ii) The decision rule whose value is always $1$ satisfies anonymity and positive responsiveness but not neutrality.
   - (iii) The decision rule whose value is always $0$ satisfies anonymity and neutrality but not positive responsiveness.
4. (The majority relation) Let $A$ be a finite set, $a, b \in A$ distinct, and $p$ a preference profile on $A$ (see the entry on social welfare functions). For the ballot vector $t$ with $t(i) = 1$ if $a \succ_i^p b$ and $t(i) = -1$ if $b \succ_i^p a$, the pair $(a, b)$ is in the majority relation $M_p$ of $p$ exactly when $\operatorname{maj}(t) = 1$, and $(b, a)$ is in it exactly when $\operatorname{maj}(t) = -1$.
:::

## 직관

익명 조건은 누가 던진 표인지를 보지 않는다는 말입니다. 두 투표자가 표를 맞바꾸어도 결정이 같으므로, 결정은 $a$를 고른 사람의 수와 $b$를 고른 사람의 수에만 달려 있습니다. 중립 조건은 두 대안의 이름을 보지 않는다는 말입니다. 모든 사람이 $a$와 $b$를 바꾸어 적으면 결정도 바뀝니다. 양의 반응 조건은 비긴 상태를 다룹니다. 결정이 $a$이거나 비겼을 때, 다른 사람은 그대로이고 누군가가 $a$ 쪽으로 움직이면 결정은 $a$입니다.

앞의 두 조건만으로 두 수가 같을 때는 비긴다는 것이 정해집니다. 두 무리의 표를 맞바꾼 것과 대안의 이름을 바꾼 것이 같은 표를 주기 때문입니다. 셋째 조건은 비긴 표에서 한 사람만 더해져도 그쪽으로 정해지게 합니다. 그래서 세 조건이 모든 표에서의 값을 정합니다.

여기서 다수결은 정한 조건을 만족하는 함수의 이름입니다. 정리가 말하는 것은 세 조건을 함께 요구하면 함수가 하나로 정해진다는 것뿐입니다. 반복 부호에서 받은 글자를 다수결로 고치는 것은 같은 낱말을 쓰는 다른 규칙입니다.

## 증명

:::idea
두 쪽의 수가 같으면 익명 조건과 중립 조건이 $f(t) = -f(t)$를 준다. $a$를 고른 쪽이 많으면, 남는 만큼을 기권으로 바꾼 비긴 표에서 올라온 것으로 보고 양의 반응 조건을 쓴다.
:::

:::hint
$|P_t| = |Q_t|$일 때, $t \circ \sigma = -t$인 치환 $\sigma$를 만들어 보라.
:::

:::hint
$|P_t| > |Q_t|$이면 $P_t$의 원소 가운데 $|P_t| - |Q_t|$개에서 값을 $0$으로 바꾼 표를 $t$와 견주어 보라.
:::

:::proof
$P_t$와 $Q_t$는 서로소인 $I$의 부분집합이고 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다.

**(1)의 증명.** 익명 조건: $\sigma$가 $I$의 치환이면 $\sigma$는 $P_{t \circ \sigma}$에서 $P_t$로의 전단사를 준다. $t(\sigma(i)) = 1$인 것이 $\sigma(i) \in P_t$라는 말이기 때문이다. $Q$에 대해서도 같다. 따라서 두 수가 바뀌지 않는다.

중립 조건: $P_{-t} = Q_t$이고 $Q_{-t} = P_t$이므로 $\operatorname{maj}(-t) = -\operatorname{maj}(t)$이다.

양의 반응 조건: $t \le t'$, $t \ne t'$, $\operatorname{maj}(t) \ge 0$이라 하자. $t(i) = 1$이면 $t'(i) = 1$이고, $t'(i) = -1$이면 $t(i) = -1$이므로 $P_t \subseteq P_{t'}$이고 $Q_{t'} \subseteq Q_t$이다. $t(j) < t'(j)$인 $j$가 있다. $t(j) = -1$이면 $j \in Q_t$, $j \notin Q_{t'}$이고, $t(j) = 0$이면 $t'(j) = 1$이므로 $j \in P_{t'}$, $j \notin P_t$이다. 유한집합의 부분집합의 (1), (2)에 의해
$$
|P_{t'}| \ge |P_t| \ge |Q_t| \ge |Q_{t'}|
$$
이고, 첫째나 셋째 부등식 가운데 적어도 하나는 등호가 아니다. 따라서 $|P_{t'}| > |Q_{t'}|$이고 $\operatorname{maj}(t') = 1$이다.

**(2)의 증명.** 다수결은 (1)에 의해 세 조건을 만족한다. $f$가 세 조건을 만족한다고 하고, 모든 표 $t$에서 $f(t) = \operatorname{maj}(t)$임을 보인다.

*$|P_t| = |Q_t|$일 때.* [[finite-set]]의 (F5)에 의해 전단사 $\varphi : P_t \to Q_t$가 있다. $P_t$에서는 $\varphi$, $Q_t$에서는 $\varphi^{-1}$, 나머지에서는 항등함수인 함수 $\sigma : I \to I$는 $\sigma \circ \sigma$가 항등함수이므로 치환이다. $i \in P_t$이면 $t(\sigma(i)) = -1 = -t(i)$, $i \in Q_t$이면 $t(\sigma(i)) = 1 = -t(i)$이고, 나머지 $i$에서는 $t(\sigma(i)) = 0 = -t(i)$이다. 곧 $t \circ \sigma = -t$이다. 익명 조건과 중립 조건에 의해 $f(t) = f(t \circ \sigma) = f(-t) = -f(t)$이므로 $f(t) = 0$이다.

*$|P_t| > |Q_t|$일 때.* $d = |P_t| - |Q_t| \ge 1$이라 하자. 전단사 $h : \{1, \dots, |P_t|\} \to P_t$를 하나 잡고 $E = h(\{1, \dots, d\})$로 두면, [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $|E| = d$이다. $E$에서는 $0$이고 나머지에서는 $t$와 같은 표를 $r$이라 하자. $P_r = P_t - E$이고 $Q_r = Q_t$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|P_r| = |P_t| - d = |Q_r|$이다. 앞의 경우에 의해 $f(r) = 0$이다. $r \le t$이고, $E \ne \emptyset$이므로 $r \ne t$이다. 양의 반응 조건에 의해 $f(t) = 1$이다.

*$|P_t| < |Q_t|$일 때.* $|P_{-t}| = |Q_t| > |P_t| = |Q_{-t}|$이므로 앞의 경우에 의해 $f(-t) = 1$이고, 중립 조건에 의해 $f(t) = -1$이다.

**(3)의 증명.** (i) $-t$가 $0$이 아닌 가장 작은 자리는 $t$의 것과 같으므로 중립 조건을 만족한다. $t \le t'$, $t \ne t'$, $f(t) \ge 0$이라 하자. $f(t) = 1$이면 $t$가 $0$이 아닌 가장 작은 자리 $i$에서 $t(i) = 1$이므로 $t'(i) = 1$이고, $j < i$에서는 $t'(j) \ge t(j) = 0$이다. 따라서 $t'$이 $0$이 아닌 가장 작은 자리에서 $t'$의 값은 $1$이다. $f(t) = 0$이면 $t$의 값은 모두 $0$이고, $t'$은 $0$ 이상의 값만 가지며 $0$이 아닌 값이 있으므로 $f(t') = 1$이다. 그래서 양의 반응 조건을 만족한다. $t(1) = 1$, $t(2) = -1$이고 나머지에서 $0$인 표 $t$와 $1$, $2$를 맞바꾸는 치환 $\sigma$에 대하여 $f(t) = 1$이고 $f(t \circ \sigma) = -1$이므로 익명 조건을 만족하지 않는다. $N = 1$이면 $I$의 치환은 항등함수뿐이다.

(ii) $f(t \circ \sigma) = 1 = f(t)$이고 $f(t') = 1$이므로 익명 조건과 양의 반응 조건을 만족한다. $f(-t) = 1 \ne -1 = -f(t)$이다.

(iii) $f(t \circ \sigma) = 0 = f(t)$이고 $f(-t) = 0 = -f(t)$이다. 값이 모두 $0$인 표 $t$와 모두 $1$인 표 $t'$에 대하여 $t \le t'$, $t \ne t'$, $f(t) \ge 0$이지만 $f(t') \ne 1$이다.

**(4)의 증명.** $P_t = I_p(a, b)$이고 $Q_t = I_p(b, a)$이므로 두 정의가 같은 부등식이다.
:::

## 예시와 반례

:::example[투표자가 두 명일 때의 다수결]
$N = 2$일 때 표를 $(t(1), t(2))$로 적으면, $\operatorname{maj}$의 값이 $1$인 표는 $(1, 1)$, $(1, 0)$, $(0, 1)$이고 $-1$인 표는 $(-1, -1)$, $(-1, 0)$, $(0, -1)$입니다. 나머지 $(0, 0)$, $(1, -1)$, $(-1, 1)$에서는 $0$입니다. 증명은 $(1, -1)$의 값이 $0$임을 익명 조건과 중립 조건으로, $(1, 0)$의 값이 $1$임을 $(0, 0)$에서 올라온 것으로 얻습니다.
:::

:::counterexample[모두가 같은 쪽일 때만 정하는 규칙]
$t$의 값이 모두 $1$이면 $f(t) = 1$, 모두 $-1$이면 $f(t) = -1$, 그 밖에는 $f(t) = 0$이라 합시다. 익명 조건과 중립 조건을 만족하고, $t \le t'$이면 $f(t) \le f(t')$이라는 약한 조건도 만족합니다. $t$의 값이 모두 $1$이면 $t'$의 값도 모두 $1$이고, $t'$의 값이 모두 $-1$이면 $t$의 값도 모두 $-1$이기 때문입니다. $N \ge 2$이면 $t(1) = 1$이고 나머지에서 $0$인 표에서 $f(t) = 0$이고 $\operatorname{maj}(t) = 1$이므로 다수결과 다릅니다. 양의 반응 조건을 이 약한 조건으로 바꾸면 (2)는 성립하지 않습니다. $N = 1$이면 이 규칙은 다수결과 같습니다.
:::

## 확인 질문

:::check[중립 조건과 양의 반응 조건을 만족하는 $f$에서, $f(t) \le 0$이고 $t' \le t$, $t' \ne t$이면 $f(t')$은 얼마입니까?]
$-1$입니다. 중립 조건에 의해 $f(-t) = -f(t) \ge 0$이고, $-t \le -t'$이며 $-t \ne -t'$이므로 양의 반응 조건에 의해 $f(-t') = 1$입니다. 다시 중립 조건을 쓰면 $f(t') = -1$입니다.
:::

:::check[기권이 없고 $N$이 홀수이면 다수결이 $0$을 값으로 가질 수 있습니까?]
없습니다. 기권이 없으면 $|P_t| + |Q_t| = N$이 홀수이므로 두 수가 같을 수 없습니다. 사회 선호 함수 항목의 (4)의 (i)에서 다수결 관계에 정확히 한쪽이 드는 것이 이 경우입니다.
:::
