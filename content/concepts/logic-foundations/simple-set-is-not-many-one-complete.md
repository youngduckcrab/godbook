---
title: 단순 집합은 다대일로 완전하지 않다
title_en: A Simple Set Is Not Many-One Complete
aliases: [결정가능하지도 완전하지도 않은 계산 가능 열거 집합, simple sets are not m-complete]
kind: theorem
field: logic-foundations
msc: ["03D25"]
level: undergrad
proof: full
summary: 단순 집합의 여집합은 무한 계산 가능 열거 집합을 품지 않으므로 생산적이지 않고, 따라서 단순 집합은 창조적이지도 다대일로 완전하지도 않다. 단순 집합은 결정가능 집합도 아니므로, 결정가능 집합과 다대일로 완전한 집합 사이에 놓이는 계산 가능 열거 집합이 있다.
requires: [simple-set, productive-set, creative-set, many-one-complete-ce-set, many-one-reduction, halting-problem, computably-enumerable-set, decidable-set-and-relation, productive-set-has-infinite-ce-subset, creative-iff-many-one-complete]
sources:
  - ref: sep-recursive-functions
    loc: "3.5.1절 The many-one degrees, Proposition 3.6 의 마지막 항과 그 다음 문단; 3.5.2절 Question 3.1 과 그 뒤"
    checked: original
    note: "출처는 결정가능한 차수와 K 의 차수 사이에 놓이는 계산 가능 열거 차수가 있다는 것을 진술하고, 포스트가 1944년에 단순 집합은 다대일로 완전하지 않다는 것을 보여 이것을 증명했다고 적는다. 증명은 적지 않는다. 같은 물음을 튜링 환원으로 바꾼 것(Question 3.1)은 포스트가 답하지 못했고 프리드버그(1957)와 무치니크(1956)가 따로 답했다고 적는다."
  - ref: coq-synthetic-computability
    loc: "theories/ReducibilityDegrees/simple.v:69–77, 96–102; summary_reducibility_degrees.v:11–32"
    checked: original
    note: "simple_m_incomplete(96–102행)는 다대일로 완전한 술어의 여집합이 무한이고 열거 가능한 부분 술어를 갖는다는 것(69–77행)에서 단순한 술어가 다대일로 완전하지 않다는 것을 얻는다. (1), (2)의 길과 같다. Posts_problem_many_one 은 단순하고, 결정가능하지 않으며, 번호 매긴 술어 W 가 다대일 환원되지 않는 술어가 있다는 정리이고 (3)에 해당한다."
  - ref: open-logic-project-text
    loc: "Complete Computably Enumerable Sets 절, content/computability/computability-theory/complete-ce-sets.tex:51–58"
    checked: original
    note: "출처는 본문에서 본 계산 가능 열거 집합이 모두 계산 가능하거나 완전하다고 하고, 둘 다 아닌 계산 가능 열거 집합이 있다는 것은 1950년대 중반에 프리드버그와 무치니크가 따로 보였다고 적는다. 출처의 완전은 다대일 환원으로 정의한 것이다. 다대일 환원에 대한 답을 스탠퍼드 철학 백과사전은 포스트의 1944년 논문에 돌리고, 프리드버그와 무치니크의 답은 튜링 환원에 대한 것이라고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
단순 집합과 $S_\psi$는 [[simple-set|단순 집합]]의 것이고, 생산적은 [[productive-set|생산적 집합]]의 것이며, 창조적은 [[creative-set|창조적 집합]]의 것이다. 다대일로 완전은 [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]의 것이고, $\le_{\mathrm{m}}$은 [[many-one-reduction|다대일 환원]]의 것이며, 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이다. 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이고, 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이다.

$S$가 단순 집합이면 다음이 성립한다.

1. (생산적이지 않다) $\mathbb{Z}_{\ge 0} - S$는 생산적이지 않다. 따라서 $S$는 창조적이지 않다.
2. (완전하지 않다) $S$는 다대일로 완전하지 않다. 곧 $S \le_{\mathrm{m}} \mathrm{K}$이지만 $\mathrm{K} \le_{\mathrm{m}} S$는 성립하지 않는다.
3. (사이에 놓인다) $D \subseteq \mathbb{Z}_{\ge 0}$이 결정가능 집합이면 $D \le_{\mathrm{m}} S$이지만 $S \le_{\mathrm{m}} D$는 성립하지 않는다.

특히 $S_\psi$는 결정가능 집합도 아니고 다대일로 완전하지도 않은 계산 가능 열거 집합이다.
:::

:::english
Simple sets and $S_\psi$ are as in "simple set", "productive" is as in "productive set", and "creative" is as in "creative set". Many-one completeness is as in "many-one complete computably enumerable set", $\le_{\mathrm{m}}$ is as in "many-one reduction", and the halting set $\mathrm{K}$ is as in "the halting problem". Computably enumerable sets are as in "computably enumerable set", and decidable sets are as in "recursive relations and decidable sets".

If $S$ is a simple set, then the following hold.

1. (Not productive) $\mathbb{Z}_{\ge 0} - S$ is not productive. Hence $S$ is not creative.
2. (Not complete) $S$ is not many-one complete. That is, $S \le_{\mathrm{m}} \mathrm{K}$, but $\mathrm{K} \le_{\mathrm{m}} S$ does not hold.
3. (In between) If $D \subseteq \mathbb{Z}_{\ge 0}$ is decidable, then $D \le_{\mathrm{m}} S$, but $S \le_{\mathrm{m}} D$ does not hold.

In particular, $S_\psi$ is a computably enumerable set that is neither decidable nor many-one complete.
:::

## 직관

앞 단원에서 어려운 정도를 따져 본 계산 가능 열거 집합은 결정가능 집합이거나, 정지 집합만큼 어려운 다대일로 완전한 집합이었습니다. 그 사이에 무엇이 있는지 묻는 것이 자연스럽습니다. 있다는 것을 보이려면 "정지 집합만큼 어렵지는 않다"를 증명해야 하는데, 환원이 없다는 것을 직접 따지기는 어렵습니다. 가능한 재귀 함수가 무한히 많기 때문입니다.

그래서 다대일로 완전한 집합이면 반드시 갖는 성질을 찾아 그것을 갖지 않는 집합을 만듭니다. 완전한 집합은 창조적이고, 창조적 집합의 여집합에는 무한 계산 가능 열거 집합이 들어 있습니다. 단순 집합은 바로 이 성질이 없도록 만든 집합입니다. 여집합에 계산으로 늘어놓을 수 있는 무한집합이 없으니 완전할 수 없고, 그러면서 여집합이 무한집합이어서 결정가능할 수도 없습니다.

## 증명

:::idea
생산적 집합은 무한 계산 가능 열거 집합을 품는데, 단순 집합의 여집합은 품지 않는다.
:::

:::hint
다대일로 완전한 집합은 창조적이다.
:::

:::proof
**(1)** $\mathbb{Z}_{\ge 0} - S$가 생산적이면 [[productive-set-has-infinite-ce-subset|생산적 집합의 무한 계산 가능 열거 부분집합]]의 (3)에 의해 $\mathbb{Z}_{\ge 0} - S$의 부분집합인 무한 계산 가능 열거 집합이 있다. 이것은 단순 집합의 정의와 어긋난다. 창조적 집합의 여집합은 생산적이므로 $S$는 창조적이지 않다.

**(2)** 다대일로 완전한 집합은 [[creative-iff-many-one-complete|창조적 집합은 정확히 다대일로 완전한 집합이다]]의 (4)에 의해 창조적이므로, (1)에 의해 $S$는 다대일로 완전하지 않다. $S$는 계산 가능 열거 집합이므로, 다대일로 완전한 계산 가능 열거 집합의 (1)에 의해 $S \le_{\mathrm{m}} \mathrm{K}$이고, $\mathrm{K} \le_{\mathrm{m}} S$이면 그 (4)에 의해 $S$가 다대일로 완전하게 되어 모순이다.

**(3)** 단순 집합의 정의와 (1)에 의해 $\mathbb{Z}_{\ge 0} - S$와 $S$는 무한집합이므로 $S \ne \emptyset$이고 $S \ne \mathbb{Z}_{\ge 0}$이다. $D$가 결정가능 집합이면 다대일 환원의 (5)에 의해 $D \le_{\mathrm{m}} S$이다. $S \le_{\mathrm{m}} D$이면 다대일 환원의 (3)에 의해 $S$가 결정가능 집합이 되어 단순 집합의 (1)과 어긋난다.

마지막 문장은 단순 집합의 (5)와 (1), 그리고 위의 (2)에서 나온다.
:::

## 예시와 반례

:::example[정지 집합과 단순 집합의 여집합 견주기]
$\mathrm{K}$의 여집합에서는 [[productive-set|생산적 집합]]의 (2)에 의해, 이미 모은 계산 가능 열거 집합의 수 $e$가 새 원소이므로 원소를 끝없이 모을 수 있습니다. $S_\psi$의 여집합도 무한집합이지만, 거기 드는 계산 가능 열거 집합은 모두 유한집합입니다. $B$가 $S_\psi$의 여집합에 드는 계산 가능 열거 집합이면 $B$의 수 $e$마다 $B$의 원소는 모두 $2e$ 이하입니다. $2e$보다 큰 원소가 있으면 [[simple-set|단순 집합]]의 (3)에 의해 $\psi(e)$가 $B$와 $S_\psi$에 함께 들기 때문입니다.
:::

:::counterexample[단순하지 않지만 결정가능하지도 완전하지도 않은 계산 가능 열거 집합]
$S$를 단순 집합이라 하고 $C = \{2x : x \in S\}$라 합시다. $x$를 $2x$로 보내는 함수가 $S$를 $C$로 환원합니다. $c \notin S$인 $c$를 하나 잡아, 짝수 $2x$는 $x$로 보내고 홀수는 $c$로 보내면 $C$가 $S$로 환원됩니다. 그러므로 $C$는 결정가능 집합도 아니고 다대일로 완전하지도 않은 계산 가능 열거 집합입니다. 그러나 여집합이 무한 계산 가능 열거 집합인 홀수 전체를 품으므로 $C$는 단순하지 않습니다. 단순하다는 성질은 서로 다대일 환원되는 집합끼리도 함께 갖는다고 할 수 없습니다.
:::

## 역사와 맥락

스탠퍼드 철학 백과사전은 단순 집합이 다대일로 완전하지 않다는 것을 포스트(Emil Post)가 1944년에 보였다고 적습니다. 다대일 환원 대신 더 느슨한 튜링 환원으로 같은 물음을 물은 것은 포스트의 문제라 불리고, 프리드버그(1957)와 무치니크(1956)가 따로 답했다고 적습니다. 이 강의는 튜링 환원을 다루지 않습니다.

## 확인 질문

:::check[단순 집합 S 와 그 여집합은 서로 다대일 환원되는가?]
어느 쪽으로도 환원되지 않습니다. $\mathbb{Z}_{\ge 0} - S \le_{\mathrm{m}} S$이면 [[many-one-reduction|다대일 환원]]의 (4)에 의해 $\mathbb{Z}_{\ge 0} - S$가 계산 가능 열거 집합이 되어 [[simple-set|단순 집합]]의 (1)과 어긋납니다. $S \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - S$이면 다대일 환원의 (2)에 의해 앞의 경우와 같습니다.
:::

:::check[단순 집합이 환원되는 계산 가능 열거 집합은 모두 단순한가?]
아닙니다. (2)에 의해 $S \le_{\mathrm{m}} \mathrm{K}$이고 $\mathrm{K}$는 다대일로 완전하므로, 역시 (2)에 의해 $\mathrm{K}$는 단순하지 않습니다.
:::
