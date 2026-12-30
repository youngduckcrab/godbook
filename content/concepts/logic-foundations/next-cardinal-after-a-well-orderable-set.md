---
title: 바로 다음 크기
title_en: "The Next Size After a Well-Orderable Set"
aliases: [다음 기수, successor cardinal, next cardinal]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "정렬할 수 있는 집합 W 보다 H(W) 가 크고 그 사이의 크기를 갖는 집합이 없다는 것을 증명한다. 이것으로 기수 κ 의 다음 기수가 H(Y) 안에 있을 조건과 그 순서형을 정하고, H(ℕ) 의 부분집합이 가산이거나 H(ℕ) 과 크기가 같다는 것을 얻는다."
requires: [order-type-in-a-hartogs-set, initial-ordinals, comparing-cardinalities, equal-cardinality, well-ordered-set, nested-hartogs-sets, countably-infinite-set, finite-ordinals-and-omega, comparison-of-well-ordered-sets, consequences-of-cantor-bernstein, comparability-of-well-orderable-sets, hartogs-theorem, successor-limit-and-supremum-of-ordinals, injections-and-surjections-compared, countable-ordinals, normal-functions-on-well-ordered-sets]
sources:
  - ref: open-logic-project-text
    loc: "Comparability and Hartogs' Lemma 절, HartogsLemma 와 그 증명, content/set-theory/choice/hartogs.tex:12–45"
    checked: original
    note: "출처는 집합 A 마다 A 로 단사로 들어가지 못하는 서수가 있음을, A 의 부분집합 위의 정렬들의 순서형을 모아 증명한다. (1)이 정렬할 수 있는 W 에서의 그 결과이다."
  - ref: open-logic-project-text
    loc: "The Continuum Hypothesis 절, content/set-theory/card-arithmetic/ch.tex:18–36"
    checked: original
    note: "출처는 a 보다 큰 가장 작은 기수를 기호로 정하고, 더 큰 기수가 있다는 것을 근거로 든다. 출처의 더 큰 기수는 멱집합의 기수이다(classing.tex:160–169). (4)는 그 기수가 H(V) 의 순서형임을 밝히고, 멱집합을 정렬할 수 있다는 가정을 쓰지 않는다."
  - ref: stacks-project-sets
    loc: "Cardinality 절(태그 000D), sets.tex:157–159"
    checked: original
    note: "출처는 서수 α 보다 큰 가장 작은 기수를 α⁺ 로 쓴다. (4)의 κ⁺ 와 같은 기호이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$H(W)$, $\operatorname{ot}_Y$, $H(Y)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]]의 것이고, $Y$의 기수와 $\operatorname{card}_Y(A)$는 [[initial-ordinals|초기 서수와 기수]]의 것이다. $|A| \le |B|$, $|A| < |B|$, $|A| = |B|$는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]]의 표기이고, 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]]의 것이다. $W$와 $B$는 집합이다. 다음이 성립한다.

1. ($H(W)$는 더 크다) $\alpha \in H(W)$이면 $|H(W)_{\prec \alpha}| \le |W|$이다. $W$를 정렬할 수 있으면 $|W| < |H(W)|$이다. 따라서 정렬할 수 있는 집합마다 그보다 크기가 큰 정렬할 수 있는 집합이 있다.
2. (사이에 크기가 없다) $|B| \le |H(W)|$이면 $|B| \le |W|$이거나 $|B| = |H(W)|$이고, 둘 가운데 정확히 하나가 성립한다. 따라서 $|W| < |B|$이고 $|B| < |H(W)|$인 집합 $B$는 없다. 여기서는 $W$를 정렬할 수 있다고 가정하지 않는다.
3. (바로 다음 크기) $W$와 $B$를 둘 다 정렬할 수 있으면, $|W| < |B|$인 것은 정확히 $|H(W)| \le |B|$일 때이다.
4. (다음 기수) $Y$를 집합, $\kappa$를 $Y$의 기수라 하자. $\kappa \prec \mu$인 $Y$의 기수 $\mu$가 있으면 그 가운데 가장 작은 것을 $\kappa$의 **다음 기수**(successor cardinal)라 하고 $\kappa^{+}$로 쓴다. 그런 $\mu$가 없으면 $\kappa^{+}$를 $H(Y)$에서 정하지 않는다. $V$가 정렬할 수 있는 집합이고 $|V| \le |Y|$이며 $\kappa = \operatorname{card}_Y(V)$라 하자.
   - (i) $\kappa^{+}$가 $H(Y)$에 있는 것은 정확히 $|H(V)| \le |Y|$일 때이다. 그때 $\kappa^{+} = \operatorname{ot}_Y(H(V))$이고 $|H(Y)_{\prec \kappa^{+}}| = |H(V)|$이다.
   - (ii) $\kappa^{+}$가 $H(Y)$에 있고 $|Y| \le |Z|$이며 $j = j_{Y,Z}$가 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 함수이면, $j(\kappa)$의 다음 기수가 $H(Z)$에 있고 $j(\kappa)^{+} = j(\kappa^{+})$이다.
5. (다음 기수와 다음 서수) (4)의 가정에 더하여 $\kappa^{+}$가 $H(Y)$에 있다고 하자. $V$가 원소를 $n$개 가지면 $\kappa = n_Y$이고 $\kappa^{+} = (n + 1)_Y = \kappa + 1$이다. $V$가 무한집합이면 $\kappa + 1 \prec \kappa^{+}$이다.
6. (자연수 다음의 크기) $B \subseteq H(\mathbb{N})$이면 $B$는 가산이거나 $|B| = |H(\mathbb{N})|$이다. $B$를 정렬할 수 있으면, $B$가 비가산인 것은 정확히 $|H(\mathbb{N})| \le |B|$일 때이다. $|H(\mathbb{N})| \le |Y|$이면 $Y$에서 $\omega^{+} = \operatorname{ot}_Y(H(\mathbb{N}))$이다. 가산과 비가산은 [[countably-infinite-set|가산 무한 집합]]의 것이고, $n_Y$와 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것이다.
:::

:::english
$H(W)$, $\operatorname{ot}_Y$ and $H(Y)_{\prec \alpha}$ are as in the entry on order types and ordinals; the cardinals of $Y$ and $\operatorname{card}_Y(A)$ are as in the entry on initial ordinals. $W$ and $B$ are sets. The following hold.

1. ($H(W)$ is larger) If $\alpha \in H(W)$, then $|H(W)_{\prec \alpha}| \le |W|$. If $W$ is well-orderable, then $|W| < |H(W)|$. Hence for every well-orderable set there is a well-orderable set of larger size.
2. (No size in between) If $|B| \le |H(W)|$, then exactly one of $|B| \le |W|$ and $|B| = |H(W)|$ holds. Hence no set $B$ satisfies $|W| < |B|$ and $|B| < |H(W)|$. Here $W$ is not assumed to be well-orderable.
3. (The very next size) If $W$ and $B$ are both well-orderable, then $|W| < |B|$ exactly when $|H(W)| \le |B|$.
4. (Successor cardinal) Let $Y$ be a set and $\kappa$ a cardinal of $Y$. If there is a cardinal $\mu$ of $Y$ with $\kappa \prec \mu$, the least such $\mu$ is called the **successor cardinal** of $\kappa$ and written $\kappa^{+}$. If there is none, $\kappa^{+}$ is not defined in $H(Y)$. Let $V$ be a well-orderable set with $|V| \le |Y|$ and $\kappa = \operatorname{card}_Y(V)$.
   - (i) $\kappa^{+}$ exists in $H(Y)$ exactly when $|H(V)| \le |Y|$, and then $\kappa^{+} = \operatorname{ot}_Y(H(V))$ and $|H(Y)_{\prec \kappa^{+}}| = |H(V)|$.
   - (ii) If $\kappa^{+}$ exists in $H(Y)$, $|Y| \le |Z|$ and $j = j_{Y,Z}$ is the map of the entry on enlarging the set, then $j(\kappa)$ has a successor cardinal in $H(Z)$ and $j(\kappa)^{+} = j(\kappa^{+})$.
5. (Successor cardinal and successor ordinal) In addition to the hypotheses of (4), let $\kappa^{+}$ exist in $H(Y)$. If $V$ has $n$ elements, then $\kappa = n_Y$ and $\kappa^{+} = (n + 1)_Y = \kappa + 1$. If $V$ is infinite, then $\kappa + 1 \prec \kappa^{+}$.
6. (The size after the natural numbers) If $B \subseteq H(\mathbb{N})$, then $B$ is countable or $|B| = |H(\mathbb{N})|$. If $B$ is well-orderable, then $B$ is uncountable exactly when $|H(\mathbb{N})| \le |B|$. If $|H(\mathbb{N})| \le |Y|$, then $\omega^{+} = \operatorname{ot}_Y(H(\mathbb{N}))$ in $Y$.
:::

## 직관

$H(W)$는 $W$의 부분집합 위의 정렬이 이룰 수 있는 모양을 모두 모은 줄입니다. 이 줄의 어느 자리에서 뒤를 돌아보아도, 앞에 선 서수들은 $W$ 안에 들어갈 만큼밖에 없습니다. 그런데 줄 전체는 $W$에 들어가지 않습니다. 어느 자리에서 끊어도 $W$보다 크지 않고 끝까지 가면 $W$보다 크므로, 그 사이의 크기를 만들 틈이 없습니다.

이 말을 부분집합으로 바꾸면 (2)가 됩니다. $H(W)$의 부분집합 $E$는 제한한 순서로 다시 하나의 줄입니다. 그 줄의 모양은 $H(W)$ 전체와 같거나 $H(W)$의 어느 자리 앞부분과 같습니다. 앞의 경우에는 크기가 $H(W)$와 같고, 뒤의 경우에는 $W$에 들어갑니다.

(4)는 이것을 기수의 말로 옮긴 것입니다. 한 집합의 멱집합도 원래 집합보다 크지만, 멱집합을 정렬할 수 있는지를 알지 못하면 기수로 나타낼 수 없습니다. $H(V)$는 처음부터 정렬되어 있으므로 다음 기수를 직접 줍니다.

## 증명

:::idea
$H(W)$의 부분집합은 $H(W)$와 순서동형이거나 더 짧고, 더 짧으면 어떤 $H(W)_{\prec a}$와 순서동형이어서 $W$로 단사로 들어갑니다. 여기에 하르톡스 정리를 더하면 (1)–(3)이 나오고, (4)는 $\operatorname{ot}_Y(H(V))$ 앞의 서수들에 (1)을 쓴 것입니다.
:::

:::proof
아래에서 "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]], "기수 (n)"은 [[initial-ordinals|초기 서수와 기수]], "비교 (n)"은 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]], "따름 (n)"은 [[consequences-of-cantor-bernstein|칸토어–베른슈타인 정리의 따름정리]]의 번호이다. 순서동형인 두 정렬집합은 크기가 같다.

**1의 증명.** 첫 문장은 순서형 (3)이다. $W$를 정렬할 수 있다고 하자. $H(W)$는 정렬집합이므로 [[comparability-of-well-orderable-sets|정렬할 수 있는 두 집합의 크기 비교]]의 (2)에 의해 $|W| < |H(W)|$이거나 $|H(W)| \le |W|$이고, 뒤의 것은 [[hartogs-theorem|하르톡스 정리]]의 (3)에 의해 성립하지 않는다. $H(W)$는 정렬할 수 있으므로 셋째 문장이 나온다.

**2의 증명.** 단사 $f : B \to H(W)$를 잡고 $E = f(B)$라 하면 $|B| = |E|$이다. 비교 (5)에 의해 $E$는 $H(W)$와 순서동형이거나 $H(W)$보다 짧다. 순서동형이면 $|B| = |E| = |H(W)|$이다. 짧으면 $E$가 $H(W)_{\prec \alpha}$와 순서동형인 $\alpha \in H(W)$가 있고, (1)에 의해 $|B| = |H(W)_{\prec \alpha}| \le |W|$이다. $|B| \le |W|$이고 $|B| = |H(W)|$이면 $|H(W)| \le |W|$가 되어 하르톡스 정리의 (3)에 어긋나므로 둘은 함께 성립하지 않는다.

$|W| < |B|$이고 $|B| < |H(W)|$라 하자. $|B| \le |H(W)|$이고 $|B| \ne |H(W)|$이므로 $|B| \le |W|$인데, 이는 따름 (2)에 의해 $|W| < |B|$와 함께 성립하지 않는다.

**3의 증명.** $|H(W)| \le |B|$이면 (1)과 따름 (4)의 (i)에 의해 $|W| < |B|$이다. 거꾸로 $|W| < |B|$라 하자. $B$와 $H(W)$를 둘 다 정렬할 수 있으므로 $|H(W)| \le |B|$이거나 $|B| < |H(W)|$이고, 뒤의 것은 (2)에 의해 $|W| < |B|$와 함께 성립하지 않는다.

**4의 증명.** $\alpha \in H(Y)$에 대하여 $S_\alpha = H(Y)_{\prec \alpha}$로 쓰자. 기수 (1)에 의해 $|S_\kappa| = |V|$이다. $\mu$가 $Y$의 기수이고 $\kappa \prec \mu$이면 $|V| = |S_\kappa| < |S_\mu|$이므로 (3)에 의해 $|H(V)| \le |S_\mu|$이다.

(i) $\kappa^{+}$가 있으면 방금 본 것에 의해 $|H(V)| \le |S_{\kappa^{+}}| \le |Y|$이다. 거꾸로 $|H(V)| \le |Y|$라 하고 $\eta = \operatorname{ot}_Y(H(V))$라 하자. 순서형 (4)에 의해 $H(V)$와 $S_\eta$는 순서동형이고 $|S_\eta| = |H(V)|$이다. $\beta \prec \eta$이면 같은 (4)에 의해 $\beta = \operatorname{ot}_Y(H(V)_{\prec \alpha})$인 $\alpha \in H(V)$가 있으므로, $S_\beta$는 $H(V)_{\prec \alpha}$와 순서동형이고 (1)에 의해 $|S_\beta| \le |V| < |H(V)| = |S_\eta|$이다. 따름 (4)의 (ii)에 의해 $|S_\beta| < |S_\eta|$이므로 $\eta$는 기수이다. $|S_\kappa| = |V| < |S_\eta|$이므로 기수 (4)에 의해 $\kappa \prec \eta$이다. $\mu$가 $\kappa \prec \mu$인 기수이면 $|S_\eta| = |H(V)| \le |S_\mu|$이므로 기수 (4)에 의해 $\eta \preceq \mu$이다. 곧 $\eta = \kappa^{+}$이다.

(ii) 기수 (7)의 (ii)에 의해 $j(\kappa) = \operatorname{card}_Z(V)$이고, (i)에 의해 $|H(V)| \le |Y| \le |Z|$이다. $Z$에서 (i)을 쓰면 $j(\kappa)^{+} = \operatorname{ot}_Z(H(V))$이고, [[nested-hartogs-sets|집합을 키울 때의 서수]]의 (1)에 의해 이것은 $j(\operatorname{ot}_Y(H(V))) = j(\kappa^{+})$이다.

**5의 증명.** $V$가 원소를 $n$개 가지면 기수 (5)의 (i)에 의해 $\kappa = n_Y$이다. 집합을 키울 때의 서수의 (5)에 의해 $H(V)$는 원소를 $n + 1$개 가지므로, (4)의 (i)과 [[finite-ordinals-and-omega|유한 서수와 ω]]의 (1), (2)에 의해 $\kappa^{+} = (n + 1)_Y = n_Y + 1$이다.

$V$가 무한집합이면 $|S_\kappa| = |V|$이고 $S_\kappa \subseteq S_{\kappa^{+}}$이므로 $S_{\kappa^{+}}$는 무한집합이다. 기수 (6)에 의해 $\kappa^{+}$는 극한 서수이고 $\kappa \prec \kappa^{+}$이므로, [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (2)에 의해 $\kappa + 1 \prec \kappa^{+}$이다.

**6의 증명.** 집합이 가산인 것은 정확히 $\mathbb{N}$으로의 단사가 있을 때이다([[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (5)). $B \subseteq H(\mathbb{N})$이면 (2)에서 $W = \mathbb{N}$으로 둔다. $B$를 정렬할 수 있다고 하자. $B$가 비가산이면 [[countable-ordinals|가산 서수 전체의 집합]]의 (5)에 의해 $|H(\mathbb{N})| \le |B|$이다. $|H(\mathbb{N})| \le |B|$이면 $H(\mathbb{N})$이 비가산이므로 $B$도 비가산이다. 끝으로 $|H(\mathbb{N})| \le |Y|$라 하자. (1)에 의해 $|\mathbb{N}| \le |H(\mathbb{N})| \le |Y|$이고 기수 (5)의 (iii)에 의해 $\omega = \operatorname{card}_Y(\mathbb{N})$이다. (4)의 (i)에서 $V = \mathbb{N}$으로 둔다.
:::

## 예시와 반례

:::example[뒤쪽 끝부분의 크기]
$\alpha$를 가산 서수라 하고 $B = \{\beta \in H(\mathbb{N}) : \alpha \prec \beta\}$라 합시다. $H(\mathbb{N})$은 $B$와 $H(\mathbb{N})_{\prec \alpha + 1}$의 합집합이고 뒤의 것은 가산입니다. $B$가 가산이면 두 가산집합의 합집합인 $H(\mathbb{N})$도 가산이 되므로 $B$는 비가산입니다. (6)에 의해 $|B| = |H(\mathbb{N})|$입니다. 전단사를 만들지 않고도 비가산이라는 것만으로 크기가 정해졌습니다.
:::

:::counterexample[다음 기수가 같은 $H(Y)$ 안에 없는 경우]
$Y = \mathbb{N}$이고 $\kappa = \omega$라 합시다. $\kappa = \operatorname{card}_{\mathbb{N}}(\mathbb{N})$이고 $|H(\mathbb{N})| \le |\mathbb{N}|$이 아니므로 (4)의 (i)에 의해 $H(\mathbb{N})$에는 $\omega$보다 큰 기수가 없습니다. $H(\mathbb{N})$에 $\omega$보다 큰 서수가 비가산으로 많은데도 그렇습니다. $Y = H(\mathbb{N})$으로 키우면 $|H(\mathbb{N})| \le |Y|$이므로 $\omega^{+}$가 $H(Y)$에 있습니다. (4)에서 어느 $H(Y)$ 안인지를 밝히는 까닭입니다.
:::

:::counterexample[다음 기수와 다음 서수가 다른 경우]
$|H(\mathbb{N})| \le |Y|$이면 $H(Y)$에서 $\omega + 1 \prec \omega^{+}$입니다. $\omega + 1$ 앞의 서수들은 가산 무한이지만 $\omega^{+}$ 앞의 서수들은 비가산입니다. [[normal-functions-on-well-ordered-sets|정규함수]]에서 정렬집합의 원소 $a$의 다음 원소를 $a^{+}$로 쓴 것과 이 항목의 $\kappa^{+}$는 다른 뜻입니다. $H(Y)$에서 $\omega$의 다음 원소는 $\omega + 1$이고, $\kappa^{+}$는 기수들만 모은 집합에서 $\kappa$의 다음 원소입니다.
:::

## 확인 질문

:::check[$W$가 원소를 $2$개 가질 때 (2)는 무엇을 말하는가?]
$H(W)$는 원소를 $3$개 가지므로, 원소가 $3$개 이하인 집합은 원소가 $2$개 이하이거나 정확히 $3$개라는 말입니다. 유한집합에서는 $2$와 $3$ 사이에 정수가 없다는 사실과 같습니다.
:::

:::check[(3)에서 $B$를 정렬할 수 있다는 가정은 증명의 어디에 쓰였는가?]
$|H(W)| \le |B|$이거나 $|B| < |H(W)|$라는 갈래에 쓰였습니다. 두 집합의 크기를 비교할 수 있다는 것은 둘 다 정렬할 수 있을 때 증명된 사실입니다. $B$를 정렬할 수 있는지 모르면, $|W| < |B|$에서 이 증명이 주는 것은 "$|B| < |H(W)|$가 아니다"까지입니다.
:::
