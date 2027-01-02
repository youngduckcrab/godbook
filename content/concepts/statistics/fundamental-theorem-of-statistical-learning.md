---
title: 통계적 학습의 기본정리
title_en: The Fundamental Theorem of Statistical Learning
aliases: [PAC 학습가능성의 특징짓기, 학습이론의 기본정리, fundamental theorem of statistical learning, characterization of PAC learnability]
kind: theorem
field: statistics
msc: ["68Q32"]
level: undergrad
summary: "라벨이 둘인 가설류에서 VC 차원이 유한하다는 것, 모든 가설의 경험위험이 한꺼번에 위험에 가까워진다는 것, 경험위험 최소화로 배울 수 있다는 것, 어떤 규칙으로든 배울 수 있다는 것, 정답이 있을 때만이라도 배울 수 있다는 것이 모두 같다."
requires: [learning-rule-and-pac-learnability, empirical-risk-minimization, supervised-learning-problem, vc-dimension, vc-uniform-convergence, no-free-lunch-theorem, vc-dimension-examples]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.11절 VC dimension, p. 76–81"
    checked: original
    note: "VC 차원이 유한하면 균등수렴이 성립한다는 방향의 재료(Definition 11, Lemma 6)가 있다. 이 항목은 그것을 아래 출처의 재료와 합쳐 서로 같은 조건들로 묶어 쓴다."
  - ref: hazan-online-convex-optimization
    loc: "9.1.2절 No free lunch?, Theorem 9.1, p. 149–150; 9.1.4절, Definition 9.2, 9.3, p. 152–153"
    checked: original
    note: "배울 수 있으면 VC 차원이 유한하다는 방향의 재료이다. 공짜 점심이 없다는 정리를 부서지는 집합 위에서 쓴다. p. 153 은 배울 수 있는 무한한 가설류가 무엇인지를 Vapnik 과 Chervonenkis 가 완전히 밝혔다고 적고, 그 조건을 진술하지는 않는다."
  - ref: shashua-introduction-to-machine-learning
    loc: "8.2절, Theorem 8, p. 85–86; 9.1절, Theorem 11 과 설명 (ii), p. 89–94"
    checked: original
    note: "Theorem 8 은 VC 차원이 무한하면 학습가능하지 않다는 것이고, Theorem 11 은 VC 차원이 유한하면 표본을 모두 맞히는 개념을 내놓는 것으로 학습된다는 것이다. 설명 (ii)는 정답이 개념류에 없는 경우의 균등수렴을 증명 없이 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
학습 규칙, 불가지론적 PAC 학습, 실현가능한 경우의 PAC 학습, 균등수렴 성질, $\operatorname{risk}_\mu(\mathcal{A}(s))$는 [[learning-rule-and-pac-learnability|학습 규칙과 PAC 학습가능성]]의 것이고, $\operatorname{ERM}_{\mathcal{H}}(s)$는 [[empirical-risk-minimization|경험위험 최소화]]의 것이며, 자료분포는 [[supervised-learning-problem|학습 문제와 위험]]의 가산집합 위의 것이다. VC 차원은 [[vc-dimension|VC 차원]]의 것이다.

$X$가 공집합이 아닌 집합이고 $\mathcal{H} \subseteq \{0, 1\}^X$가 공집합이 아닌 가설류라 하자.

1. (**통계적 학습의 기본정리**, fundamental theorem of statistical learning) 다음 조건은 서로 같다.
   - (가) $\operatorname{VCdim}\mathcal{H} < \infty$이다.
   - (나) $\mathcal{H}$는 균등수렴 성질을 갖는다.
   - (다) $s$에 $\operatorname{ERM}_{\mathcal{H}}(s)$를 대응시키는 학습 규칙이 $\mathcal{H}$를 불가지론적으로 PAC 학습한다.
   - (라) $\mathcal{H}$는 불가지론적으로 PAC 학습가능하다.
   - (마) $\mathcal{H}$는 실현가능한 경우에 PAC 학습가능하다.
2. (VC 차원이 무한할 때) $\operatorname{VCdim}\mathcal{H} = \infty$이면, 모든 학습 규칙 $\mathcal{A}$와 모든 자연수 $m$에 대하여 $\mathcal{H}$로 실현가능한 자료분포 $\mu$가 있어
   $$
   P_{\mu^m}\Bigl(\operatorname{risk}_\mu(\mathcal{A}(s)) \ge \frac18\Bigr) \ge \frac17
   $$
   이다. $\mu$는 원소가 $2m$개인 집합 위의 균등 분포로 잡을 수 있다.
3. (라벨이 $1$과 $-1$일 때) $\mathcal{B} \subseteq \{1, -1\}^X$가 공집합이 아니고 VC 차원이 [[vc-dimension|VC 차원]]의 정의대로 값을 바꾼 가설류의 것이면, (1)은 $\mathcal{H}$를 $\mathcal{B}$로 바꾸어도 성립한다.
:::

:::english
Learning rules, agnostic PAC learning, PAC learning in the realizable case, the uniform convergence property and $\operatorname{risk}_\mu(\mathcal{A}(s))$ are as in the definition of learning rules; $\operatorname{ERM}_{\mathcal{H}}(s)$ is as in empirical risk minimization; data distributions are those on countable sets, as in the definition of the supervised learning problem; the VC dimension is as defined earlier.

Let $X$ be a nonempty set and $\mathcal{H} \subseteq \{0, 1\}^X$ a nonempty hypothesis class.

1. (**Fundamental theorem of statistical learning**) The following conditions are equivalent.
   - (a) $\operatorname{VCdim}\mathcal{H} < \infty$.
   - (b) $\mathcal{H}$ has the uniform convergence property.
   - (c) The learning rule assigning $\operatorname{ERM}_{\mathcal{H}}(s)$ to $s$ agnostically PAC learns $\mathcal{H}$.
   - (d) $\mathcal{H}$ is agnostically PAC learnable.
   - (e) $\mathcal{H}$ is PAC learnable in the realizable case.
2. (Infinite VC dimension) If $\operatorname{VCdim}\mathcal{H} = \infty$, then for every learning rule $\mathcal{A}$ and every natural number $m$ there is a data distribution $\mu$, realizable by $\mathcal{H}$, with
   $$
   P_{\mu^m}\Bigl(\operatorname{risk}_\mu(\mathcal{A}(s)) \ge \frac18\Bigr) \ge \frac17 .
   $$
   One may take for $\mu$ a uniform distribution on a set with $2m$ elements.
3. (Labels $1$ and $-1$) If $\mathcal{B} \subseteq \{1, -1\}^X$ is nonempty and its VC dimension is that of the class with the values changed, as in the definition of the VC dimension, then (1) holds with $\mathcal{B}$ in place of $\mathcal{H}$.
:::

## 직관

배울 수 있는지를 묻는 조건 (다), (라), (마)에는 확률과 표본과 학습 규칙이 모두 나옵니다. 조건 (가)에는 그 가운데 아무것도 없습니다. 점 몇 개에 라벨을 마음대로 붙일 수 있는지만 묻습니다. 정리는 둘이 같다고 말합니다. 자물쇠를 열 수 있는지를 열쇠를 깎아 보지 않고 구멍의 모양만 보고 안다는 것과 비슷합니다.

조건들은 위에서 아래로 갈수록 약해 보입니다. 모든 가설이 한꺼번에 가깝다는 것은 아주 센 요구이고, 정답이 있을 때에만 배울 수 있으면 된다는 것은 훨씬 약한 요구입니다. 그런데 가장 약한 것에서 (가)로 돌아올 수 있으므로 모두가 같습니다. 특히 어떤 꾀를 쓴 규칙으로든 배울 수 있는 가설류라면, 가장 단순한 경험위험 최소화로도 배울 수 있습니다.

돌아오는 길은 [[no-free-lunch-theorem|공짜 점심은 없다]]는 정리입니다. VC 차원이 무한하면 아무리 큰 집합도 부술 수 있고, 부서지는 집합 위에서는 모든 라벨 붙이기가 정답이 될 수 있습니다. 표본이 그 집합의 반밖에 보지 못하면 나머지 반에서는 찍는 수밖에 없습니다.

이 정리는 배울 수 있는지만 말하고, 얼마나 빨리 셈할 수 있는지는 말하지 않습니다. 경험위험이 가장 작은 가설을 찾는 일이 아주 오래 걸릴 수도 있습니다.

## 증명

:::idea
(가)에서 (마)까지 차례로 내려간 뒤, (가)가 아니면 (마)도 아님을 공짜 점심이 없다는 정리로 보여 고리를 닫는다.
:::

:::hint
VC 차원이 무한하면 모든 $m$에 대하여 원소가 $2m$개인 부서지는 집합이 있다. 그 위의 모든 함수는 $\mathcal{H}$의 가설의 제한이다.
:::

:::proof
**(1)** (가)에서 (나)가 나오는 것은 [[vc-uniform-convergence|VC 가설류의 균등수렴]]의 (4)이다. (나)에서 (다)가 나오는 것은 학습 규칙과 PAC 학습가능성의 (4)이다. (다)이면 $\mathcal{H}$를 불가지론적으로 학습하는 규칙이 있으므로 (라)이다. (라)에서 (마)가 나오는 것은 학습 규칙과 PAC 학습가능성의 (1)이다.

(가)가 거짓이라 하자. [[vc-dimension|VC 차원]]의 (1)의 (i)에 의해 모든 자연수 $m$에 대하여 $\mathcal{H}$가 부수고 원소를 $2m$개 갖는 $C \subseteq X$가 있다. 부순다는 것은 모든 함수 $C \to \{0, 1\}$이 어떤 $h \in \mathcal{H}$의 $C$로의 제한이라는 것이다. 따라서 [[no-free-lunch-theorem|공짜 점심은 없다]]의 (2)에 의해 (마)도 거짓이다.

**(2)** 위와 같은 $C$에 공짜 점심은 없다의 (1)을 쓴다. 거기서 얻은 $f : C \to \{0, 1\}$은 어떤 $h \in \mathcal{H}$의 제한이므로 $\mu_f$는 $\mathcal{H}$로 실현가능하다. $\mu_f$는 원소가 $2m$개인 집합 $\{(x, f(x)) : x \in C\}$ 위의 균등 분포이다.

**(3)** 값 $1$, $-1$을 $1$, $0$으로 바꾸는 전단사를 $\beta$라 하고 $\mathcal{B}' = \{\beta \circ b : b \in \mathcal{B}\}$라 하자. VC 차원의 정의에 의해 $\operatorname{VCdim}\mathcal{B} = \operatorname{VCdim}\mathcal{B}'$이다. 학습 규칙과 PAC 학습가능성의 (5)에 의해 (나), (라), (마)는 $\mathcal{B}$에서와 $\mathcal{B}'$에서가 같다. 경험위험 최소화의 (6)에 의해 $\mathcal{B}$의 경험위험 최소화는 $\mathcal{B}'$의 것과 서로 대응하므로 (다)도 그렇다.
:::

## 예시와 반례

:::example[배울 수 있는 가설류와 없는 가설류]
수직선의 문턱값, 구간, 평면의 축에 평행한 직사각형, $\mathbb{R}^d$의 반공간은 VC 차원이 각각 $1$, $2$, $4$, $d + 1$이므로 모두 배울 수 있습니다. 이 가설류들은 무한집합입니다. 수직선에서 $\sin(\theta x) > 0$인 곳에 $1$을 붙이는 가설류는 수 $\theta$ 하나로 정해지지만 VC 차원이 무한하므로([[vc-dimension-examples|VC 차원의 예]]의 (5)) 어떤 규칙으로도 배울 수 없습니다. 정하는 수의 개수가 아니라 부서지는 집합의 크기가 배울 수 있는지를 정합니다.
:::

:::example[입력이 유한 개일 때]
$X$가 유한집합이면 VC 차원은 $|X|$ 이하이므로 모든 가설류를 배울 수 있습니다. 모든 함수의 가설류도 그렇습니다. 다만 필요한 표본의 길이는 $|X|$와 함께 커집니다.
:::

:::counterexample[경험위험 최소화가 아닌 규칙은 배우지 못할 수 있다]
(1)은 VC 차원이 유한하면 모든 규칙이 배운다는 말이 아닙니다. $\mathcal{H}$가 값이 모두 $0$인 함수와 모두 $1$인 함수 둘이면 VC 차원은 $1$입니다. 표본을 무시하고 언제나 값이 모두 $0$인 함수를 내놓는 규칙은, 라벨이 늘 $1$인 자료분포에서 위험이 $1$이므로 $\mathcal{H}$를 배우지 못합니다.
:::

:::remark[자료분포의 범위]
조건 (나)–(마)의 "모든 자료분포"는 가산집합 위의 자료분포를 뜻합니다. (마)에서 (가)로 가는 증명은 유한집합 위의 균등 분포만 쓰므로, 배울 수 없다는 쪽은 유한집합 위의 분포만 보아도 드러납니다. 연속인 분포까지 넣은 정리에서는 상한을 잡은 것이 사건인지를 따지는 조건이 더 필요하고, 여기서는 다루지 않습니다.
:::

## 확인 질문

:::check[$|\mathcal{H}| = 1$이면 다섯 조건은 어떻게 되는가?]
모두 참입니다. VC 차원은 $0$이고, 하나뿐인 가설을 늘 내놓는 규칙의 초과위험은 $0$입니다. 균등수렴 성질은 가설 하나에 대한 회프딩 부등식에서 나옵니다.
:::

:::check[VC 차원이 유한한 두 가설류의 합집합은 배울 수 있는가?]
배울 수 있습니다. 합집합의 성장함수는 두 성장함수의 합 이하이고, 둘 다 $n$의 거듭제곱에 상수를 곱한 것으로 눌리므로 $n$이 크면 합이 $2^n$보다 작습니다. 그래서 합집합의 VC 차원도 유한합니다.
:::
