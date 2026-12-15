---
title: 칸토어–베른슈타인 정리의 따름
title_en: Consequences of the Cantor–Bernstein Theorem
aliases: [엄격한 크기 비교의 추이, 크기의 사이에 낀 집합, consequences of the Cantor-Bernstein theorem]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: intro
summary: 칸토어–베른슈타인 정리로부터, 크기가 엄격히 작다는 것은 크기가 크지 않으면서 거꾸로는 크기가 크지 않다는 것이 성립하지 않는 것과 같고, 엄격한 크기 비교가 추이적이며, 크기가 같은 두 집합 사이에 끼인 집합도 같은 크기이고, 집합과 그 멱집합들의 크기가 차례로 엄격히 커진다는 것이 따른다.
requires: [set, subset, power-set, function, injective-surjective-bijective, equal-cardinality, equal-cardinality-is-an-equivalence, comparing-cardinalities, cantors-theorem, n-and-z-have-equal-cardinality, properties-of-cardinality-comparison, cantor-bernstein-theorem]
proof: full
sources:
  - ref: hammack-book-of-proof
    loc: "14.3절 Comparing Cardinalities, 식 (14.2), p.282; 14.3절 연습문제 4, p.283; 14.4절 연습문제 1, p.290"
    checked: original
    note: "출처는 14.3절에서 칸토어 정리(Theorem 14.7)를 N 에서 시작해 거듭 써서 사슬 (14.2) ℵ0 = |N| < |P(N)| < |P(P(N))| < ⋯ 을 적고 이것을 서로 다른 무한의 끝없는 열이라 부른다. 이 사슬의 이웃한 두 항 사이의 < 는 칸토어 정리이고, 이웃하지 않은 두 항이 서로 다르다는 것은 < 의 추이(이 항목의 (5))가 필요하며 칸토어–베른슈타인 정리는 그다음 14.4절에서 증명된다. 이 항목의 (7)이 사슬의 앞 세 항에 대한 그 확인이다. (6)의 A ⊆ B 인 경우는 출처의 14.4절 연습문제 1('Show that if A ⊆ B and there is an injection g : B → A, then |A| = |B|')이고 풀이(p.364)는 포함 함수와 칸토어–베른슈타인 정리를 쓴다. 14.3절 연습문제 4 는 'If A ⊆ B ⊆ C and A and C are countably infinite, then B is countably infinite' 를 증명하거나 반증하라고 하며, 확인 질문 '$A \\subseteq B \\subseteq C$이고 $|A| = |C|$이면 $|B|$에 대해 무엇을 말할 수 있는가?'의 A, C 가 가산 무한인 경우이다."
  - ref: open-logic-project-text
    loc: "Sets of Different Sizes, and Cantor's Theorem, content/sets-functions-relations/size-of-sets/comparing-size.tex:36–45, 142–147; Appendix: Proving Schröder-Bernstein, Proposition sbhelper, content/sets-functions-relations/infinite/card-sb.tex:51–53"
    checked: original
    note: "출처는 'smaller than' 이 비반사적이고 추이적이라는 것이 분명하다고 하고 연습으로 남긴다(42–43행). 이 문장은 슈뢰더–베른슈타인 정리를 진술하는 절(schroder-bernstein.tex)보다 앞에 있다. 이 항목의 (5)가 그 추이이고, 증명에 칸토어–베른슈타인 정리를 쓴다. 문제 142–147행은 어떤 집합 A 에 대해서도 𝒫(A) 에서 A 로의 단사가 없음을 보이라고 하고, 칸토어 정리의 대각선 논법을 직접 쓰는 힌트를 준다. 이 항목의 (7)의 마지막 문장은 같은 사실을 칸토어 정리와 (2)로 얻는다. 출처 Proposition sbhelper(card-sb.tex:51–53)는 A ⊆ B ⊆ C 이고 |A| = |C| 이면 |A| = |B| 이고 |B| = |C| 라는 것이고, 확인 질문 '$A \\subseteq B \\subseteq C$이고 $|A| = |C|$이면 $|B|$에 대해 무엇을 말할 수 있는가?'의 답과 같다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
아래에서 $A$, $B$, $C$, $X$는 [[set|집합]]이고 크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]]의 것이다. [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]로부터 다음이 성립한다.

1. $|A| \le |B|$이고 $|B| \le |A|$이면 $|A| = |B|$이다. (칸토어–베른슈타인 정리를 다시 적은 것이다.)
2. $|A| < |B|$인 것은 정확히 $|A| \le |B|$이고 $|B| \le |A|$가 성립하지 않을 때이다. 특히 $|A| < |B|$이면 $B$에서 $A$로의 단사가 없다.
3. $|A| < |B|$와 $|B| < |A|$는 함께 성립하지 않는다.
4. (i) $|A| < |B|$이고 $|B| \le |C|$이면 $|A| < |C|$이다. (ii) $|A| \le |B|$이고 $|B| < |C|$이면 $|A| < |C|$이다.
5. (엄격한 비교의 추이) $|A| < |B|$이고 $|B| < |C|$이면 $|A| < |C|$이다.
6. (사이에 낀 집합) $A \subseteq B \subseteq C$이고 $|C| \le |A|$이면 $|A| = |B|$이고 $|B| = |C|$이다. 특히 $A \subseteq B$이고 $|B| \le |A|$이면 $|A| = |B|$이다.
7. (멱집합의 사슬) $|X| < |\mathscr{P}(X)|$, $|\mathscr{P}(X)| < |\mathscr{P}(\mathscr{P}(X))|$이고 $|X| < |\mathscr{P}(\mathscr{P}(X))|$이다. 특히 $\mathscr{P}(X)$에서 $X$로의 단사도, $\mathscr{P}(\mathscr{P}(X))$에서 $X$로의 단사도 없다.
:::

:::english
Let $A$, $B$, $C$, $X$ be sets. From the Cantor–Bernstein theorem:

1. If $|A| \le |B|$ and $|B| \le |A|$, then $|A| = |B|$.
2. $|A| < |B|$ holds exactly when $|A| \le |B|$ and not $|B| \le |A|$. In particular, if $|A| < |B|$, there is no injection $B \to A$.
3. $|A| < |B|$ and $|B| < |A|$ do not both hold.
4. (i) If $|A| < |B|$ and $|B| \le |C|$, then $|A| < |C|$. (ii) If $|A| \le |B|$ and $|B| < |C|$, then $|A| < |C|$.
5. (Transitivity of $<$) If $|A| < |B|$ and $|B| < |C|$, then $|A| < |C|$.
6. (Sandwiched sets) If $A \subseteq B \subseteq C$ and $|C| \le |A|$, then $|A| = |B|$ and $|B| = |C|$. In particular, if $A \subseteq B$ and $|B| \le |A|$, then $|A| = |B|$.
7. (Power sets) $|X| < |\mathscr{P}(X)|$, $|\mathscr{P}(X)| < |\mathscr{P}(\mathscr{P}(X))|$ and $|X| < |\mathscr{P}(\mathscr{P}(X))|$. In particular there is no injection from $\mathscr{P}(X)$ or from $\mathscr{P}(\mathscr{P}(X))$ to $X$.
:::

## 직관

정의만으로는 $|A| < |B|$가 "단사 $A \to B$는 있고 전단사 $A \to B$는 없다"는 뜻일 뿐, 거꾸로 $B$에서 $A$로 가는 단사에 대해서는 아무것도 말하지 않습니다. 칸토어–베른슈타인 정리가 이 빈자리를 채웁니다. $B$에서 $A$로의 단사까지 있다면 전단사가 생겨 버리므로, $|A| < |B|$는 "$A$는 $B$에 단사로 들어가지만 $B$는 $A$에 단사로 들어가지 않는다"와 같은 말이 됩니다. 이것이 (2)이고, 나머지는 거의 이것에서 나옵니다.

(5)가 칸토어–베른슈타인 정리를 쓰는 까닭은 이렇습니다. $|A| < |B| < |C|$에서 $|A| \le |C|$는 단사를 합성해 바로 얻지만, $A$에서 $C$로의 전단사가 없다는 것은 단사의 합성으로는 나오지 않습니다. 전단사 $C \to A$가 있다고 해 보면, 그것과 단사 $B \to C$를 합성해 $B$에서 $A$로의 단사가 생기고, 그러면 칸토어–베른슈타인 정리가 $|A| = |B|$를 주어 $|A| < |B|$와 어긋납니다.

(6)은 "크기가 같은 두 집합 사이에 끼인 집합도 같은 크기"라는 것입니다. 유한집합에서는 원소의 개수로 당연하지만 무한집합에서도 성립합니다.

이 항목은 아무 두 집합 $A$, $B$에서 $|A| \le |B|$와 $|B| \le |A|$ 가운데 적어도 하나가 성립하는지는 말하지 않습니다. 그래서 (2)에서 "$|B| \le |A|$가 아니다"를 "$|A| < |B|$"로 바꿔 읽을 수는 없고, $|A| \le |B|$도 함께 있어야 합니다.

## 증명

:::idea
(2)가 핵심입니다. 나머지는 (2)와 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 반사·추이·부분집합으로 단사를 잇는 것입니다.
:::

:::hint
(2)의 앞 방향: $|A| < |B|$일 때 $|B| \le |A|$라고 가정하면 칸토어–베른슈타인 정리가 무엇을 줍니까?
:::

:::hint
(4)의 (i): $|A| \le |C|$는 추이로 얻습니다. $|C| \le |A|$라고 하면 $|B| \le |A|$가 되는데, 이것이 (2)와 어긋납니까?
:::

:::hint
(6): $A \subseteq B \subseteq C$와 $|C| \le |A|$에서 $|A| \le |B|$, $|B| \le |C|$, $|C| \le |A|$를 얻고 추이와 (1)을 쓰세요.
:::

:::proof
아래에서 "(P$n$)"은 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 ($n$)을 가리킨다.

**(1)** [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]이다.

**(2)** $|A| < |B|$라 하자. 정의에 의해 $|A| \le |B|$이다. $|B| \le |A|$라면 (1)에 의해 $|A| = |B|$인데, 이것은 $|A| < |B|$의 정의의 "$|A| \ne |B|$"와 어긋난다. 따라서 $|B| \le |A|$는 성립하지 않는다.

거꾸로 $|A| \le |B|$이고 $|B| \le |A|$가 성립하지 않는다고 하자. $|A| = |B|$라면 (P1)에 의해 $|B| \le |A|$이므로 모순이다. 따라서 $|A| \ne |B|$이고 $|A| < |B|$이다.

$|B| \le |A|$는 $B$에서 $A$로의 단사가 있다는 뜻이므로, $|A| < |B|$이면 그런 단사가 없다.

**(3)** $|A| < |B|$이면 (2)에 의해 $|B| \le |A|$가 성립하지 않는다. $|B| < |A|$이면 정의에 의해 $|B| \le |A|$이므로 둘은 함께 성립하지 않는다.

**(4)** (i) $|A| < |B|$이고 $|B| \le |C|$라 하자. $|A| \le |B|$이므로 (P3)에 의해 $|A| \le |C|$이다. $|C| \le |A|$라면 (P3)에 의해 $|B| \le |C|$와 함께 $|B| \le |A|$인데, 이것은 (2)와 어긋난다. 따라서 $|C| \le |A|$는 성립하지 않고, (2)에 의해 $|A| < |C|$이다.

(ii) $|A| \le |B|$이고 $|B| < |C|$라 하자. $|B| \le |C|$이므로 (P3)에 의해 $|A| \le |C|$이다. $|C| \le |A|$라면 (P3)에 의해 $|A| \le |B|$와 함께 $|C| \le |B|$인데, 이것은 $|B| < |C|$에 대한 (2)와 어긋난다. 따라서 (2)에 의해 $|A| < |C|$이다.

**(5)** $|B| < |C|$이면 $|B| \le |C|$이므로 (4)의 (i)에서 나온다.

**(6)** $A \subseteq B \subseteq C$이고 $|C| \le |A|$라 하자. (P4)에 의해 $|A| \le |B|$이고 $|B| \le |C|$이다. (P3)에 의해 $|B| \le |C|$와 $|C| \le |A|$에서 $|B| \le |A|$이므로 (1)에 의해 $|A| = |B|$이다. 또 $|C| \le |A|$와 $|A| \le |B|$에서 $|C| \le |B|$이므로 (1)에 의해 $|B| = |C|$이다. $A \subseteq B$이고 $|B| \le |A|$이면 $C = B$로 두어 $|A| = |B|$를 얻는다.

**(7)** [[cantors-theorem|칸토어 정리]]를 집합 $X$와 집합 $\mathscr{P}(X)$에 쓰면 $|X| < |\mathscr{P}(X)|$이고 $|\mathscr{P}(X)| < |\mathscr{P}(\mathscr{P}(X))|$이다. (5)에 의해 $|X| < |\mathscr{P}(\mathscr{P}(X))|$이다. (2)에 의해 $\mathscr{P}(X)$에서 $X$로의 단사와 $\mathscr{P}(\mathscr{P}(X))$에서 $X$로의 단사는 없다.
:::

## 예시와 반례

:::example[공집합에서 시작한 멱집합의 사슬]
$X = \emptyset$이면 $\mathscr{P}(\emptyset) = \{\emptyset\}$이고 $\mathscr{P}(\mathscr{P}(\emptyset)) = \{\emptyset, \{\emptyset\}\}$입니다. 원소가 각각 $0$개, $1$개, $2$개이고 (7)은 $|\emptyset| < |\{\emptyset\}| < |\{\emptyset, \{\emptyset\}\}|$를 말합니다. 직접 확인하면, $\{\emptyset\}$에서 $\emptyset$으로는 함수가 없고(값을 둘 곳이 없습니다), $\{\emptyset, \{\emptyset\}\}$에서 $\{\emptyset\}$으로의 함수는 두 원소를 모두 $\emptyset$으로 보내는 것 하나뿐이어서 단사가 아닙니다. 칸토어 정리는 공집합에서도 성립합니다.
:::

:::example[자연수의 멱집합에서 정수로는 단사가 없다]
칸토어 정리에 의해 $|\mathbb{N}| < |\mathscr{P}(\mathbb{N})|$이고 [[n-and-z-have-equal-cardinality|자연수와 정수의 크기에 관한 정리]]에 의해 $|\mathbb{N}| = |\mathbb{Z}|$이므로, 크기 비교의 성질의 (7)에 의해 $|\mathbb{Z}| < |\mathscr{P}(\mathbb{N})|$입니다. 따라서 (2)에 의해 $\mathscr{P}(\mathbb{N})$에서 $\mathbb{Z}$로의 단사는 없습니다. 자연수의 부분집합마다 서로 다른 정수를 붙이는 방법은 없다는 뜻입니다.
:::

:::counterexample[전체와 다른 부분집합이 같은 크기인 경우]
$A = \{n \in \mathbb{N} : n \ge 2\}$는 $\mathbb{N}$의 부분집합이고 $1 \notin A$이므로 $A \ne \mathbb{N}$입니다. 그러나 $f(n) = n + 1$로 정한 $f : \mathbb{N} \to A$는 단사이므로 $|\mathbb{N}| \le |A|$이고, (6)에 의해 $|A| = |\mathbb{N}|$입니다. (6)은 $A \subseteq B$에서 $|A| < |B|$를 주는 것이 아니라, 거꾸로 $|B| \le |A|$까지 있으면 크기가 같다는 것을 줍니다.
:::

## 확인 질문

:::check[$|A| < |B|$이고 $|B| = |C|$이면 $|A| < |C|$인가?]
그렇습니다. 크기 비교의 성질의 (1)에 의해 $|B| \le |C|$이므로 (4)의 (i)에 의해 $|A| < |C|$입니다.
:::

:::check[$|A| \le |B|$가 성립하지 않으면 $|B| < |A|$인가?]
이 항목의 진술로는 얻지 못합니다. (2)로 $|B| < |A|$를 얻으려면 $|B| \le |A|$가 함께 있어야 하는데, $|A| \le |B|$가 성립하지 않는다는 것에서 $|B| \le |A|$를 끌어내는 진술은 여기에 없습니다.
:::

:::check[$A \subseteq B \subseteq C$이고 $|A| = |C|$이면 $|B|$에 대해 무엇을 말할 수 있는가?]
$|A| = |B|$이고 $|B| = |C|$입니다. $|A| = |C|$에서 크기 비교의 성질의 (1)로 $|C| \le |A|$를 얻고 (6)을 쓰면 됩니다. 칸토어–베른슈타인 정리의 (1)(보조정리)도 같은 결론을 줍니다.
:::
