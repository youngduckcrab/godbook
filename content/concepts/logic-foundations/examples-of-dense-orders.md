---
title: 조밀 순서의 끝점과 초등 동치
title_en: Endpoints and elementary equivalence of dense orders
aliases: [조밀 순서의 네 가지 이론, 끝점이 있는 조밀 순서, dense linear orders with endpoints, completions of the theory of dense linear orders]
kind: proposition
field: logic-foundations
msc: ["03C07", "06A05"]
level: undergrad
summary: 원소가 둘 이상인 조밀한 전순서집합은 최소 원소와 최대 원소가 있는지에 따라 네 가지로 나뉘고, 같은 종류끼리는 참인 문장이 모두 같다. 유리수의 순서는 실수의 순서의 초등 부분구조이고, 따라서 공집합이 아니고 위로 유계인 부분집합마다 상한이 있다는 성질은 순서의 언어의 문장들로 말할 수 없다.
requires: [dense-linear-order-without-endpoints, countably-categorical-theory, cantor-theorem-on-countable-dense-orders, back-and-forth-theorem, partial-isomorphism, elementary-substructure, substructure, theories-that-decide-every-sentence, theory-and-elementary-equivalence, orders-and-graphs-as-structures, sentences-about-size, formula-with-parameters, satisfaction-depends-on-free-variables, partial-order, bounds-in-a-partially-ordered-set, order-preserving-map, operations-on-countable-sets, countably-infinite-set, least-upper-bound-property, rationals-are-dense, sqrt2-is-irrational]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Dense Linear Orders 절, 정리 뒤의 Remark, content/model-theory/basics/dlo.tex:69–84"
    checked: original
    note: "출처는 유리수의 순서와 실수의 순서가 초등 동치라는 것을 적는다. (3)과 (4)에서 이것을 쓴다. (3)은 두 순서가 초등 동치라는 것보다 강한 진술이다."
  - ref: zambella-creche-model-theory
    loc: "Some relational structures 장, Dense linear orders 절, 조밀한 순서의 정의, relational.tex:35–40, Corollary corol_DLO_QE 와 그 증명, relational.tex:161–170, 연습문제, relational.tex:181–183; Theories and elementarity 장, Embeddings and isomorphisms 절, Example expl_ordini_elem, elementarity.tex:710–721, 연습문제, elementarity.tex:778–780"
    checked: original
    note: "출처는 조밀한 순서의 정의에 비교 가능한 두 원소가 있다는 조건 nt 를 넣는다. 이 항목에서는 원소가 둘 이상이라는 문장으로 따로 적고, (5)에서 원소가 하나인 경우를 본다. Corollary corol_DLO_QE 는 T_dlo 의 가산인 모형 사이의 부분 동형사상이 모든 논리식의 참을 지킨다는 것이다. 증명은 가산인 초등 부분구조로 옮겨 가는 말로 적혀 있다. 두 모형 사이의 항등함수의 제한에 쓴 꼴이 (3)이고, 이 항목은 왔다 갔다 하기 조건에서 직접 얻는다. relational.tex:181–183 의 연습문제는 유리수의 순서가 실수의 순서의 초등 부분구조임을 보이라고 한다((3)의 끝 문장). elementarity.tex:778–780 의 연습문제는 0 을 뺀 실수의 순서가 실수의 순서의 초등 부분구조이고 동형은 아님을 보이라고 한다. 예시 '이어 붙인 자리에 틈이 있어도 초등 동치인 순서'가 같은 대상이다. Example expl_ordini_elem 은 실수의 구간 [0, 1] 과 [0, 2] 가 초등 동치이지만 앞의 것이 초등 부분구조는 아니고, (0, 1) 은 (0, 2) 의 초등 부분구조라고 적는다. 뒤의 것은 (3)의 한 경우이고, 앞의 것은 끝점이 있어 (3)을 쓸 수 없는 경우로 반례 '끝점 없는 조밀 순서 안에 있는 부분집합으로서 초등 부분구조가 아닌 것'과 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
조밀한 전순서집합, 끝점, 끝점 없는 조밀 순서와 $T_{\mathrm{dlo}}$는 [[dense-linear-order-without-endpoints|끝점 없는 조밀 순서]]의 것이고, 전순서집합과 제한한 순서는 [[partial-order|부분순서와 전순서]]의 것이며, 최소 원소, 최대 원소, 위로 유계, 상한은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다. $L_<$, $T_{\mathrm{lin}}$과 전순서집합을 $L_<$-구조로 본다는 말은 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 것이고, 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 문장 $A_{\ge 2}$는 [[sentences-about-size|크기를 말하는 문장]]의 것이다. 이론과 초등 동치는 [[theory-and-elementary-equivalence|이론과 초등 동치]], "모든 문장을 가른다"는 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]], 가산 범주적은 [[countably-categorical-theory|가산 범주적 이론과 보트의 판정]], 초등 부분구조는 [[elementary-substructure|초등 부분구조와 초등 매장]]의 것이다.

**문장과 이론.** $L_<$-문장 $\mathrm{Mn} = \exists x_1 \forall x_2\, \neg\, x_2 \mathrel{\dot{<}} x_1$과 $\mathrm{Mx} = \exists x_1 \forall x_2\, \neg\, x_1 \mathrel{\dot{<}} x_2$를 두고,
$$
\begin{aligned}
\mathrm{Den} = {}&\forall x_1 \forall x_2 \bigl(x_1 \mathrel{\dot{<}} x_2 \\
&\to \exists x_3 (x_1 \mathrel{\dot{<}} x_3 \land x_3 \mathrel{\dot{<}} x_2)\bigr)
\end{aligned}
$$
과 $T_{\mathrm{den}} = T_{\mathrm{lin}} \cup \{\mathrm{Den}, A_{\ge 2}\}$로 정한다. 이 이름들은 이 항목 안에서만 쓴다.

다음이 성립한다.

1. (문장의 뜻) $T_{\mathrm{den}}$의 모형은 정확히, 원소가 둘 이상인 조밀한 전순서집합을 $L_<$-구조로 본 것이다. 그런 모형에서 $\mathrm{Mn}$이 참인 것은 정확히 최소 원소가 있을 때이고, $\mathrm{Mx}$가 참인 것은 정확히 최대 원소가 있을 때이다. $T_{\mathrm{den}}$의 모형의 정의역은 무한집합이다. $T_{\mathrm{den}} \cup \{\neg \mathrm{Mn}, \neg \mathrm{Mx}\}$와 $T_{\mathrm{dlo}}$는 같은 모형을 갖는다.
2. (네 가지)
   - (i) $\alpha$가 $\mathrm{Mn}$이나 $\neg \mathrm{Mn}$이고 $\beta$가 $\mathrm{Mx}$나 $\neg \mathrm{Mx}$이면, $T_{\mathrm{den}} \cup \{\alpha, \beta\}$는 가산 범주적이고 모든 문장을 가른다.
   - (ii) $T_{\mathrm{den}}$의 두 모형이 초등 동치인 것은 정확히 "한쪽에 최소 원소가 있는 것은 정확히 다른 쪽에 최소 원소가 있을 때"이고 "한쪽에 최대 원소가 있는 것은 정확히 다른 쪽에 최대 원소가 있을 때"일 때이다.
   - (iii) $\{q \in \mathbb{Q} : 0 < q < 1\}$, $\{q \in \mathbb{Q} : 0 \le q < 1\}$, $\{q \in \mathbb{Q} : 0 < q \le 1\}$, $\{q \in \mathbb{Q} : 0 \le q \le 1\}$에 유리수의 순서를 준 것은 $T_{\mathrm{den}}$의 모형이고, 어느 둘도 초등 동치가 아니다. $T_{\mathrm{den}}$의 모든 모형은 이 넷 가운데 정확히 하나와 초등 동치이고, 정의역이 가산이면 그것과 순서동형이다.
3. (초등 부분구조) $(D, \preceq)$가 끝점 없는 조밀 순서이고 $B \subseteq D$이며 제한한 순서 $(B, \preceq)$도 끝점 없는 조밀 순서이면, $(B, \preceq)$를 $L_<$-구조로 본 것은 $(D, \preceq)$를 $L_<$-구조로 본 것의 초등 부분구조이다. 특히 $(\mathbb{Q}, \le)$는 $(\mathbb{R}, \le)$의 초등 부분구조이다.
4. (상한이 있다는 성질) 다음을 만족하는 $L_<$-이론 $T$는 없다. "공집합이 아닌 모든 전순서집합 $(D, \preceq)$에 대하여, $(D, \preceq)$를 $L_<$-구조로 본 것이 $T$의 모형인 것은 정확히 $D$의 공집합이 아니고 위로 유계인 모든 부분집합이 $(D, \preceq)$에서 상한을 가질 때이다."
5. (원소가 하나인 경우) 원소가 하나인 전순서집합을 $L_<$-구조로 본 것은 $T_{\mathrm{lin}} \cup \{\mathrm{Den}, \mathrm{Mn}, \mathrm{Mx}\}$의 모형이고 $T_{\mathrm{den}}$의 모형이 아니다. $T_{\mathrm{lin}} \cup \{\mathrm{Den}, \mathrm{Mn}, \mathrm{Mx}\}$는 모든 문장을 가르지 않는다.
:::

:::english
**Sentences and theories.** Let $\mathrm{Mn}$, $\mathrm{Mx}$ and $\mathrm{Den}$ be the $L_<$-sentences displayed above, and let $T_{\mathrm{den}} = T_{\mathrm{lin}} \cup \{\mathrm{Den}, A_{\ge 2}\}$. These names are used only in this entry.

1. (What the sentences say) The models of $T_{\mathrm{den}}$ are exactly the dense totally ordered sets with at least two elements, viewed as $L_<$-structures. In such a model $\mathrm{Mn}$ is true if and only if there is a least element, and $\mathrm{Mx}$ is true if and only if there is a greatest element. The domain of a model of $T_{\mathrm{den}}$ is infinite. $T_{\mathrm{den}} \cup \{\neg \mathrm{Mn}, \neg \mathrm{Mx}\}$ and $T_{\mathrm{dlo}}$ have the same models.
2. (Four kinds)
   - (i) If $\alpha$ is $\mathrm{Mn}$ or $\neg \mathrm{Mn}$ and $\beta$ is $\mathrm{Mx}$ or $\neg \mathrm{Mx}$, then $T_{\mathrm{den}} \cup \{\alpha, \beta\}$ is countably categorical and decides every sentence.
   - (ii) Two models of $T_{\mathrm{den}}$ are elementarily equivalent if and only if one has a least element exactly when the other does and one has a greatest element exactly when the other does.
   - (iii) The sets $\{q \in \mathbb{Q} : 0 < q < 1\}$, $\{q \in \mathbb{Q} : 0 \le q < 1\}$, $\{q \in \mathbb{Q} : 0 < q \le 1\}$, $\{q \in \mathbb{Q} : 0 \le q \le 1\}$ with the order of the rationals are models of $T_{\mathrm{den}}$, and no two of them are elementarily equivalent. Every model of $T_{\mathrm{den}}$ is elementarily equivalent to exactly one of these four, and order-isomorphic to it if its domain is countable.
3. (Elementary substructures) If $(D, \preceq)$ is a dense linear order without endpoints, $B \subseteq D$, and the restricted order $(B, \preceq)$ is also a dense linear order without endpoints, then $(B, \preceq)$ viewed as an $L_<$-structure is an elementary substructure of $(D, \preceq)$ viewed as an $L_<$-structure. In particular, $(\mathbb{Q}, \le)$ is an elementary substructure of $(\mathbb{R}, \le)$.
4. (Having suprema) There is no $L_<$-theory $T$ with the following property: for every nonempty totally ordered set $(D, \preceq)$, $(D, \preceq)$ viewed as an $L_<$-structure is a model of $T$ if and only if every subset of $D$ that is nonempty and bounded above has a supremum in $(D, \preceq)$.
5. (One element) A totally ordered set with one element, viewed as an $L_<$-structure, is a model of $T_{\mathrm{lin}} \cup \{\mathrm{Den}, \mathrm{Mn}, \mathrm{Mx}\}$ and not a model of $T_{\mathrm{den}}$. $T_{\mathrm{lin}} \cup \{\mathrm{Den}, \mathrm{Mn}, \mathrm{Mx}\}$ does not decide every sentence.
:::

## 직관

원소가 둘 이상인 조밀 순서에 끝점이 있으면, 그것은 끝점 없는 조밀 순서의 앞이나 뒤, 또는 앞뒤 모두에 원소를 하나씩 붙인 것입니다. 끝점을 떼어 내면 이미 잘 아는 순서가 되고, 다시 붙이는 방법은 하나뿐입니다. 그래서 이런 순서들을 문장으로 구별할 때 볼 것은 왼쪽 끝이 있는지, 오른쪽 끝이 있는지 두 가지뿐입니다.

(3)은 유리수를 실수 안에 놓고 보아도 문장으로는 차이를 알 수 없다는 말입니다. 문장만 같은 것이 아니라, 유리수를 몇 개 짚어 놓고 하는 말도 $\mathbb{Q}$ 안에서 참인 것과 $\mathbb{R}$ 안에서 참인 것이 같습니다.

(4)는 그 대가입니다. 실수의 순서와 유리수의 순서를 가르는 성질로 해석학이 쓰는 것은 상한이 있다는 성질인데, 이 성질은 원소가 아니라 부분집합에 대해 "모든"이라고 말합니다. 순서의 언어의 문장은 아무리 많이 모아도 이 차이를 담지 못합니다.

## 증명

:::idea
$T_{\mathrm{den}}$의 모형에서 끝점을 떼면 끝점 없는 조밀 순서가 남는다. 가산이면 칸토어의 정리로 두 순서의 남은 부분을 맞추고, 끝점은 끝점으로 보낸다. (3)은 $B$의 유한 부분집합 위의 항등함수를 왔다 갔다 하며 넓힐 수 있다는 것이다.
:::

:::hint
원소가 둘 이상인 조밀한 전순서집합에서 최소 원소를 떼면, 남은 것에 최소 원소가 있을 수 있는가?
:::

:::hint
$(B, \preceq)$에서 $(D, \preceq)$로의 유한 부분 동형사상 전체의 집합은 어떤 조건을 만족하는가?
:::

:::hint
(4)의 $T$가 있다면 $(\mathbb{R}, \le)$는 모형이다. $(\mathbb{Q}, \le)$는 어떠한가?
:::

:::proof
**(1)** 순서와 그래프를 구조로 보기의 (1)과 크기를 말하는 문장의 (4), [[formula-with-parameters|원소를 넣은 논리식]]의 (2)와 (4)의 (ii)에서 첫째 문장이 나온다. 전순서에서 $\neg\, y \prec x$는 $x \preceq y$와 같으므로(부분순서와 전순서의 (3)의 (ii)) $\mathrm{Mn}$은 최소 원소가 있다는 것이고 $\mathrm{Mx}$는 최대 원소가 있다는 것이다. 정의역이 무한집합인 것은 끝점 없는 조밀 순서의 (2)의 (ii)이다. 끝점 없는 조밀 순서는 원소가 둘 이상이므로(같은 (2)의 (ii)) 끝점 없는 조밀 순서의 (1)에 의해 마지막 문장이 나온다.

**(2)** *끝점 떼기.* $(D, \preceq)$가 원소가 둘 이상인 조밀한 전순서집합이라 하고, $D$에서 최소 원소와 최대 원소를 있는 대로 뺀 집합을 $D^\circ$로 쓰자. 제한한 순서 $(D^\circ, \preceq)$가 끝점 없는 조밀 순서임을 보인다. $D$에 $a \prec b$인 두 원소가 있고 그 사이의 원소는 최소 원소도 최대 원소도 아니므로 $D^\circ \ne \emptyset$이다. $D^\circ$의 두 원소 사이에 있는 $D$의 원소도 끝점이 아니므로 $(D^\circ, \preceq)$는 조밀하다. $c \in D^\circ$라 하자. $c$는 $D$의 최소 원소가 아니므로 $d \prec c$인 $d \in D$가 있고, $d \prec d' \prec c$인 $d'$은 끝점이 아니므로 $D^\circ$의 원소이다. 그래서 $c$는 $D^\circ$의 최소 원소가 아니다. 최대 원소도 같다.

(i) $\alpha$, $\beta$를 정하고 $T' = T_{\mathrm{den}} \cup \{\alpha, \beta\}$로 두자. (iii)의 네 집합은 어느 두 원소 사이의 유리수도 품으므로 조밀하고 원소가 둘 이상이다. $\{q \in \mathbb{Q} : 0 < q < 1\}$에는 끝점이 없고(가산인 끝점 없는 조밀 순서에 관한 칸토어의 정리의 (5)의 (ii)) 나머지 셋은 여기에 $0$이나 $1$을 더한 것이어서, 끝점은 $0$과 $1$ 가운데 그 집합에 드는 것뿐이다. 그래서 (1)에 의해 네 집합 가운데 하나가 $T'$의 모형이고, $\mathbb{Q}$의 무한한 부분집합이므로 정의역이 [[countably-infinite-set|가산 무한]]이다. $(D, \preceq)$와 $(E, \preceq')$이 정의역이 가산 무한인 $T'$의 두 모형을 주는 순서라 하자. $D^\circ$와 $E^\circ$는 가산이므로([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (1)) [[cantor-theorem-on-countable-dense-orders|가산인 끝점 없는 조밀 순서에 관한 칸토어의 정리]]의 (1)에 의해 순서동형사상 $H : D^\circ \to E^\circ$가 있다. $D$에 최소 원소가 있는 것은 정확히 $E$에 최소 원소가 있을 때이고 최대 원소도 그러하므로, $H$에 최소 원소를 최소 원소로, 최대 원소를 최대 원소로 보내는 것을 더하면 $D$에서 $E$로의 전단사가 되고 이것은 엄격하게 순서를 지킨다. [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (3)의 (ii)에 의해 순서동형사상이고, 순서와 그래프를 구조로 보기의 (3)에 의해 두 구조의 동형사상이다. 따라서 $T'$은 가산 범주적이다. (1)에 의해 $T'$의 모형의 정의역은 모두 무한집합이므로 가산 범주적 이론과 보트의 판정의 (1)의 (i)에 의해 $T'$은 모든 문장을 가른다.

(ii) $T_{\mathrm{den}}$의 두 모형이 초등 동치이면 $\mathrm{Mn}$과 $\mathrm{Mx}$의 참이 같으므로 (1)에 의해 조건이 성립한다. 거꾸로 조건이 성립하면 두 모형은 어떤 $\alpha$, $\beta$에 대한 같은 $T_{\mathrm{den}} \cup \{\alpha, \beta\}$의 모형이므로 (i)과 모든 문장을 가르는 이론의 (2)에 의해 초등 동치이다.

(iii) 네 순서가 $T_{\mathrm{den}}$의 모형이고 끝점이 있는지가 서로 다르다는 것은 (i)의 증명에서 보았으므로, (ii)에 의해 어느 둘도 초등 동치가 아니다. $T_{\mathrm{den}}$의 모형마다 끝점이 있는지가 같은 것이 넷 가운데 정확히 하나 있고, (ii)에 의해 그것과만 초등 동치이다. 정의역이 가산이면 (1)에 의해 가산 무한이므로 (i)에 의해 그것과 동형이고, 순서와 그래프를 구조로 보기의 (3)에 의해 순서동형이다.

**(3)** 두 구조를 $\mathfrak{K}$, $\mathfrak{M}$이라 하고 $\mathcal{I}_0$을 $\mathfrak{K}$에서 $\mathfrak{M}$으로의 유한 부분 동형사상 전체의 집합이라 하자. 두 구조 모두 $T_{\mathrm{dlo}}$의 모형이므로 끝점 없는 조밀 순서의 (5)의 (i)에 의해 $\mathcal{I}_0$은 왔다 갔다 하기 조건을 만족한다. $F \subseteq B$가 유한집합이면 $\{(b, b) : b \in F\}$는 앞뒤 관계를 지키므로 [[partial-isomorphism|부분 동형사상]]의 (3)의 (ii)에 의해 $\mathcal{I}_0$의 원소이다. [[back-and-forth-theorem|왔다 갔다 하기 정리]]의 (2)를 쓴다. 특히 부분은 끝점 없는 조밀 순서의 (6)의 (i)에서 나온다.

**(4)** 그런 $T$가 있다고 하자. [[least-upper-bound-property|최소상계 성질]]에 의해 $(\mathbb{R}, \le)$는 $T$의 모형이다. (3)과 초등 부분구조와 초등 매장의 (2)의 (i)에 의해 $(\mathbb{Q}, \le)$도 $T$의 모형이다. $E = \{q \in \mathbb{Q} : q < \sqrt{2}\}$를 보자. [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $\sqrt{2} - 1$과 $\sqrt{2}$ 사이에 유리수가 있으므로 $E$는 공집합이 아니고, $\sqrt{2}$와 $\sqrt{2} + 1$ 사이의 유리수가 상계이다. 그러므로 $E$는 $(\mathbb{Q}, \le)$에서 상한 $s$를 가져야 한다. $\sqrt{2}$는 무리수이므로([[sqrt2-is-irrational|√2는 무리수이다]]) $s \ne \sqrt{2}$이다. $s < \sqrt{2}$이면 $s < q < \sqrt{2}$인 유리수 $q$가 $E$의 원소이므로 $s$는 상계가 아니다. $\sqrt{2} < s$이면 $\sqrt{2} < q < s$인 유리수 $q$가 $s$보다 작은 상계이다. 어느 쪽이든 모순이다.

**(5)** $D = \{a\}$이면 $x \prec y$인 두 원소가 없으므로 $\mathrm{Den}$이 참이고, $a$는 최소 원소이자 최대 원소이므로 $\mathrm{Mn}$과 $\mathrm{Mx}$가 참이다. $A_{\ge 2}$는 거짓이다. (2)의 (iii)의 $\{q \in \mathbb{Q} : 0 \le q \le 1\}$도 $T_{\mathrm{lin}} \cup \{\mathrm{Den}, \mathrm{Mn}, \mathrm{Mx}\}$의 모형이고 정의역이 무한집합이므로, 모든 문장을 가르는 이론의 (6)에서 나온다.
:::

## 예시와 반례

:::example[실수의 구간과 유리수의 구간]
$\{x \in \mathbb{R} : 0 \le x \le 1\}$과 $\{q \in \mathbb{Q} : 0 \le q \le 1\}$은 둘 다 최소 원소와 최대 원소가 있는 조밀 순서이므로 (2)의 (ii)에 의해 초등 동치입니다. $\{x \in \mathbb{R} : 0 \le x < 1\}$은 최대 원소가 없으므로 이 둘과 초등 동치가 아니고, 문장 $\mathrm{Mx}$가 둘을 가릅니다.
:::

:::counterexample[끝점 없는 조밀 순서 안에 있는 부분집합으로서 초등 부분구조가 아닌 것]
$D = \mathbb{Q}$이고 $B = \{q \in \mathbb{Q} : 0 \le q\}$라 합시다. $(B, \le)$는 조밀하지만 최소 원소 $0$이 있습니다. 논리식 $\exists x_2\, x_2 \mathrel{\dot{<}} x_1$은 $0$에 대해 $(\mathbb{Q}, \le)$에서 성립하고 $(B, \le)$에서 성립하지 않으므로 $(B, \le)$는 초등 부분구조가 아닙니다. (3)에서 $(B, \preceq)$에 끝점이 없다는 가정을 뺄 수 없습니다.
:::

:::example[이어 붙인 자리에 틈이 있어도 초등 동치인 순서]
실수에서 $0$을 뺀 $\mathbb{R} - \{0\}$은 $(\mathbb{R}, \le)$과 순서동형이 아니지만, (3)에 의해 $(\mathbb{R}, \le)$의 초등 부분구조입니다. $0$의 자리가 비어 있다는 것은 $\mathbb{R} - \{0\}$의 원소에 대한 $L_<$-논리식으로 드러나지 않습니다.
:::

## 확인 질문

:::check[(4)는 상한이 있다는 성질을 갖는 순서가 $(\mathbb{R}, \le)$와 초등 동치가 아닌 순서 가운데에도 있다는 것을 부정하는가?]
부정하지 않습니다. $(\mathbb{Z}, \le)$에서는 공집합이 아니고 위로 유계인 부분집합이 늘 최대 원소를 가지므로 상한이 있고, $(\mathbb{Z}, \le)$는 조밀하지 않아 $(\mathbb{R}, \le)$와 초등 동치가 아닙니다. (4)는 이 성질을 갖는 순서들만을 정확히 골라내는 이론이 없다고 말할 뿐입니다.
:::

:::check[$T_{\mathrm{den}}$은 모든 문장을 가르는가?]
가르지 않습니다. (2)의 (iii)의 네 순서가 모두 모형이고 서로 초등 동치가 아닙니다. 예컨대 $\mathrm{Mn}$도 $\neg \mathrm{Mn}$도 $T_{\mathrm{den}}$의 귀결이 아닙니다.
:::
