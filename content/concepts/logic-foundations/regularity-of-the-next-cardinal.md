---
title: 다음 기수의 정칙성
title_en: "Regularity of the Next Cardinal"
aliases: [다음 기수는 정칙이다, 앞부분의 단사의 족, successor cardinals are regular]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "정렬할 수 있는 무한집합 W 에 대하여, H(W) 의 서수마다 앞부분을 W 에 넣는 단사를 한꺼번에 주는 함수가 있으면 H(W) 가 정칙이라는 것을 증명한다. W × W 의 멱집합을 정렬할 수 있으면 그런 함수가 있고, 특히 ℝ 을 정렬할 수 있으면 H(ℕ) 이 정칙이다."
requires: [order-type-in-a-hartogs-set, regular-and-singular-cardinals, initial-ordinals, next-cardinal-after-a-well-orderable-set, well-ordered-set, bounds-in-a-partially-ordered-set, power-set, hartogs-theorem, cofinality, successor-limit-and-supremum-of-ordinals, comparison-of-well-ordered-sets, unions-of-subsets-of-a-well-ordered-set, well-orders-on-subsets, square-of-an-infinite-well-orderable-set, cardinality-of-products-and-function-sets, reals-and-power-set-of-naturals, injections-and-surjections-compared, supremum-of-represented-ordinals]
sources:
  - ref: afp-cofinality-delta-system
    loc: "cf_csucc, Konig.thy:11–61; cf_Aleph_succ, Konig.thy:65"
    checked: original
    note: "출처는 선택 공리를 써서 모든 다음 기수가 정칙임을 증명한다. 여기서는 선택 공리 대신 앞부분의 단사의 족이나 멱집합의 정렬을 가정으로 두었다."
  - ref: stacks-project-sets
    loc: "Proposition proposition-exist-ordinals-large-cofinality(태그 05N3), sets.tex:216–238"
    checked: original
    note: "출처의 명제는 기수 κ 마다 공종도가 κ 보다 큰 서수가 있다는 것이다. κ 가 유한하면 ω 를 쓰고, 무한하면 크기가 κ 보다 큰 가장 작은 서수 α 의 공종도가 κ 보다 크다는 것을, 공종 부분집합 S 위의 합집합의 크기를 |S| 와 κ 의 곱으로 눌러 증명한다. (1)의 증명의 계산이 이것이다. 여기서는 이 누르기에 드는 단사의 족을 가정으로 드러냈다."
  - ref: mathlib4-set-theory
    loc: "isRegular_succ, Ordinal.iSup_lt_omega_one, Ordinal.exists_lt_cof, isRegular_aleph_add_one, SetTheory/Cardinal/Regular.lean:86, 107, 112, 124"
    checked: original
    note: "출처의 정리는 모든 무한 기수에 대하여 말한다. 여기서는 정렬에 관한 가정을 진술에 두었다. iSup_lt_omega_one 은 가산 서수를 가산 개 모은 상한이 가산이라는 정리이고, (4)의 마지막 문장과 예시 '가산 서수의 열'이 이것과 같은 대상이다."
  - ref: karagila-fodor-lemma
    loc: "서문과 Theorem 3.5 의 증명, p.1, p.4"
    checked: original
    note: "역사와 맥락의 근거이다. 서문은 모든 극한 서수의 공종도가 가산인 Gitik 의 모형을 말하고, Theorem 3.5 의 증명은 'every limit ordinal has cofinality ω' 의 무모순성을 Gitik 이 증명했다고 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$H(W)$, $\operatorname{ot}_Y$, $H(Y)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]]의 것이고, 정칙 정렬집합과 정칙 기수는 [[regular-and-singular-cardinals|정칙과 특이]], $Y$의 무한 기수는 [[initial-ordinals|초기 서수와 기수]], 다음 기수 $\kappa^{+}$는 [[next-cardinal-after-a-well-orderable-set|바로 다음 크기]]의 (4)의 것이다. 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], 위로 유계는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]], $\mathscr{P}(A)$는 [[power-set|멱집합]]의 것이다. $W$를 집합이라 하고 $K = H(W)$로 쓴다.

**앞부분의 단사의 족.** 함수 $e : K \to \mathscr{P}(K \times W)$가 모든 $a \in K$에서 "$e(a)$는 $K_{\prec a}$에서 $W$로의 단사이다"를 만족할 때, $e$를 $K$의 **앞부분의 단사의 족**이라 부른다. $a$마다 $|K_{\prec a}| \le |W|$이므로 그런 단사가 하나씩은 있다. 그것들을 한꺼번에 정해 주는 함수 $e$가 있다는 것은 따로 드는 가정이다.

다음이 성립한다.

1. (단사의 족이 있으면) $W$가 정렬할 수 있는 무한집합이고 $K$의 앞부분의 단사의 족이 있으면 $K$는 정칙이다.
2. (정렬이 주는 단사의 족) $\mathscr{P}(W \times W)$를 정렬할 수 있으면 $K$의 앞부분의 단사의 족이 있다. 여기서는 $W$가 무한집합이라고도, 정렬할 수 있다고도 가정하지 않는다.
3. (정렬을 가정한 꼴)
   - (i) $W$가 무한집합이고 $\mathscr{P}(W)$를 정렬할 수 있으면, $W$와 $\mathscr{P}(W \times W)$도 정렬할 수 있고 $H(W)$는 정칙이다.
   - (ii) $\mathbb{R}$을 정렬할 수 있으면, $H(\mathbb{N})$의 앞부분의 단사의 족이 있고 $H(\mathbb{N})$은 정칙이다.
   - (iii) $\kappa$가 $Y$의 무한 기수이고 $\kappa^{+}$가 $H(Y)$에 있으며 $\mathscr{P}(H(Y)_{\prec \kappa})$를 정렬할 수 있으면 $\kappa^{+}$는 $Y$의 정칙 기수이다.
4. (정칙성을 상계로 말하기) $W$가 정렬할 수 있는 무한집합이면, $H(W)$가 정칙인 것은 정확히 모든 함수 $f : W \to H(W)$의 상 $f(W)$가 $H(W)$에서 위로 유계일 때이다. 특히 $H(\mathbb{N})$이 정칙인 것은 정확히 가산 서수의 모든 열 $f : \mathbb{N} \to H(\mathbb{N})$이 위로 유계일 때이다.
:::

:::english
$H(W)$, $\operatorname{ot}_Y$, $H(Y)_{\prec \alpha}$, regular well-ordered sets, regular cardinals, infinite cardinals of $Y$, the successor cardinal $\kappa^{+}$, well-orderability, boundedness above and the power set $\mathscr{P}(A)$ are as in the earlier entries. Let $W$ be a set and write $K = H(W)$.

**Families of injections of the initial parts.** A function $e : K \to \mathscr{P}(K \times W)$ such that $e(a)$ is an injection from $K_{\prec a}$ to $W$ for every $a \in K$ is called a **family of injections of the initial parts** of $K$. Since $|K_{\prec a}| \le |W|$, there is such an injection for each single $a$. That there is a function $e$ giving them all at once is a separate assumption.

The following hold.

1. (If there is a family of injections) If $W$ is an infinite well-orderable set and $K$ has a family of injections of its initial parts, then $K$ is regular.
2. (A family given by a well-order) If $\mathscr{P}(W \times W)$ is well-orderable, then $K$ has a family of injections of its initial parts. Here $W$ is assumed to be neither infinite nor well-orderable.
3. (Forms assuming a well-order)
   - (i) If $W$ is infinite and $\mathscr{P}(W)$ is well-orderable, then $W$ and $\mathscr{P}(W \times W)$ are well-orderable and $H(W)$ is regular.
   - (ii) If $\mathbb{R}$ is well-orderable, then $H(\mathbb{N})$ has a family of injections of its initial parts and $H(\mathbb{N})$ is regular.
   - (iii) If $\kappa$ is an infinite cardinal of $Y$, $\kappa^{+}$ is in $H(Y)$ and $\mathscr{P}(H(Y)_{\prec \kappa})$ is well-orderable, then $\kappa^{+}$ is a regular cardinal of $Y$.
4. (Regularity in terms of bounds) If $W$ is an infinite well-orderable set, then $H(W)$ is regular if and only if for every function $f : W \to H(W)$ the image $f(W)$ is bounded above in $H(W)$. In particular $H(\mathbb{N})$ is regular if and only if every sequence $f : \mathbb{N} \to H(\mathbb{N})$ of countable ordinals is bounded above.
:::

## 직관

가산 서수를 가산 개 모으면 모두를 넘는 가산 서수가 있을까요? 보통의 교재는 그렇다고 답합니다. 서수 $a_n$마다 앞의 서수들을 자연수로 세는 방법을 하나씩 잡으면, 합집합의 원소를 "몇 번째 서수의 앞에 있는가"와 "거기서 몇 번으로 세었는가"의 쌍으로 적을 수 있어 합집합이 가산이라는 것입니다.

이 논증에는 "하나씩 잡으면"이 들어 있습니다. $a_n$ 하나하나에 세는 방법이 있다는 것과 그 방법들을 한꺼번에 적은 표가 있다는 것은 다른 말입니다. (1)은 표가 주어지면 논증이 그대로 된다는 것이고, (2)는 $\mathscr{P}(W \times W)$의 정렬 순서가 있으면 표를 만들 수 있다는 것입니다. 정렬 순서가 있으면 후보 가운데 가장 작은 것을 쓰면 되므로 고를 필요가 없습니다.

그래서 이 정리의 결론을 쓸 때는 어떤 가정에서 왔는지를 함께 적어야 합니다. (4)는 정칙성이 실제로 무엇을 말하는지를 가정 없이 풀어 쓴 것입니다. $H(\mathbb{N})$에서는 "가산 서수의 열은 위로 유계이다"가 바로 정칙성입니다.

## 증명

:::idea
$K = H(W)$보다 짧은 공종 부분집합 $D$가 있다면 $D$의 크기는 $W$ 이하이고, $K$는 $d \in D$ 앞의 마디들의 합집합입니다. 단사의 족이 있으면 이 합집합이 $W$ 이하로 눌려 하르톡스 정리에 어긋납니다. 단사의 족은 서수마다 대표가 되는 정렬을 정렬 순서로 하나 정해서 얻습니다.
:::

:::hint
(2)에서 $W$의 부분집합 $S$ 위의 정렬 순서 $R$은 $W \times W$의 부분집합입니다. $R$만 보고 $S$를 되찾을 수 있을까요?
:::

:::proof
"순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]], "하르톡스 (n)"은 [[hartogs-theorem|하르톡스 정리]], "공종 (n)"은 [[cofinality|공종도]], "정칙 (n)"은 [[regular-and-singular-cardinals|정칙과 특이]], "다음 (n)"은 [[next-cardinal-after-a-well-orderable-set|바로 다음 크기]]의 번호이다.

$W$가 무한집합이면 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (4)에 의해 $K$에는 최대 원소가 없다. $K \ne \emptyset$이고 공집합이 아닌 유한 전순서집합에는 최대 원소가 있으므로(거꾸로 된 순서에 [[well-ordered-set|정렬집합]]의 (7)의 (iii)을 쓴다) $K$는 무한집합이다. 이 사실을 (가)라 부른다.

**1의 증명.** 정칙 (1)의 (b)를 보인다. $D$를 $K$의 공종 부분집합이라 하자. [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 (5)에 의해 $D$는 $K$와 순서동형이거나 $K$보다 짧다. $D$가 $K$보다 짧다고 하자. 순서형 (7)에 의해 $|D| \le |W|$이다.

$x \in K$이면 (가)에 의해 $x \prec y$인 $y \in K$가 있고 $y \preceq d$인 $d \in D$가 있으므로 $x \in K_{\prec d}$이다. 따라서 $K = \bigcup_{d \in D} K_{\prec d}$이다. $d \in D$마다 $e(d)$는 $K_{\prec d}$에서 $W$로의 단사이다. $D$는 정렬집합이고 $W$는 정렬할 수 있는 무한집합이며 $|D| \le |W|$이므로, [[unions-of-subsets-of-a-well-ordered-set|정렬집합의 부분집합들의 합집합]]의 (1)에 의해 $|K| \le |W|$이다. 이것은 하르톡스 (3)에 어긋난다. 따라서 $D$는 $K$와 순서동형이다. (가)에 의해 $K$는 무한집합이므로 정칙이다.

**2의 증명.** $\mathcal{W}(W)$는 [[well-orders-on-subsets|부분집합 위의 정렬 전체]]의 집합이다. $(S, R) \in \mathcal{W}(W)$이면 $R \subseteq S \times S$이고 $R$은 $S$ 위의 부분순서이므로 $S = \{x \in W : (x, x) \in R\}$이다. 곧 $S$는 $R$로 정해지고, $(S, R)$에 $R$을 대응시키는 함수 $\mathcal{W}(W) \to \mathscr{P}(W \times W)$는 단사이다. $\mathscr{P}(W \times W)$를 정렬할 수 있으므로 $\mathcal{W}(W)$ 위의 정렬 순서가 있다([[well-ordered-set|정렬집합]]의 (5)의 (iv)). 그런 순서를 하나 잡는다.

$a \in K$는 동치류이므로 $\mathcal{W}(W)$의 공집합이 아닌 부분집합이다. 잡아 둔 순서로 $a$의 최소 원소를 $p_a = (S_a, R_a)$라 하자. $[p_a] = a$이므로 하르톡스 (2)에 의해 $\tau_{p_a}$는 $S_a$에서 $K_{\prec a}$로의 전단사이다. 그 역함수는 $K_{\prec a}$에서 $S_a \subseteq W$로의 단사이고, 이것을 $e(a)$로 정하면 $e$가 구하는 함수이다.

**3의 증명.** (i) $x \in W$에 $\{x\}$를 대응시키는 함수 $W \to \mathscr{P}(W)$는 단사이므로 $W$를 정렬할 수 있다. $W$는 무한집합이므로 [[square-of-an-infinite-well-orderable-set|정렬할 수 있는 무한집합의 제곱]]의 (2)에 의해 $|W \times W| = |W|$이고, [[cardinality-of-products-and-function-sets|곱집합과 함수의 집합의 크기]]의 (7)의 (iii)에 의해 $|\mathscr{P}(W \times W)| = |\mathscr{P}(W)|$이다. 따라서 $\mathscr{P}(W \times W)$를 정렬할 수 있고, (2)와 (1)에 의해 $H(W)$는 정칙이다.

(ii) $|\mathscr{P}(\mathbb{N})| = |\mathbb{R}|$이므로([[reals-and-power-set-of-naturals|실수와 자연수의 멱집합]]의 (3)) $\mathscr{P}(\mathbb{N})$을 정렬할 수 있다. $W = \mathbb{N}$으로 둔 (i)과 (2)이다.

(iii) $V = H(Y)_{\prec \kappa}$라 하자. $V$는 무한집합인 정렬집합이고 $|V| \le |Y|$이며 $\kappa = \operatorname{card}_Y(V)$이다([[initial-ordinals|초기 서수와 기수]]의 (2)). 다음 (4)의 (i)에 의해 $|H(V)| \le |Y|$이고 $\kappa^{+} = \operatorname{ot}_Y(H(V))$이다. (i)에 의해 $H(V)$는 정칙이므로 정칙 (1)의 (d)에 의해 $\kappa^{+}$는 $Y$의 정칙 기수이다.

**4의 증명.** $K$가 정칙이라 하고 $f : W \to K$를 함수라 하자. 다음 (1)에 의해 $|W| < |K|$이고 $W$를 정렬할 수 있으므로, 정칙 (3)의 (iii)에 의해 $f(W)$는 위로 유계이다.

거꾸로 모든 함수 $f : W \to K$의 상이 위로 유계라 하자. $D$가 $K$의 공종 부분집합이고 $K$와 순서동형이 아니라 하자. (1)의 증명에서처럼 $D$는 $K$보다 짧고 $|D| \le |W|$이다. $K \ne \emptyset$이므로 $D \ne \emptyset$이고, [[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (1)에 의해 $W$에서 $D$로의 전사가 있다. 이것을 $K$로의 함수로 보면 상이 $D$이므로 $D$는 위로 유계이다. (가)에 의해 $K$에 최대 원소가 없으므로 공종 (1)에 의해 $D$는 공종이 아니다. 이것은 모순이다. 따라서 $K$의 공종 부분집합은 모두 $K$와 순서동형이고, 정칙 (1)에 의해 $K$는 정칙이다.
:::

## 예시와 반례

:::example[가산 서수의 열]
$\mathbb{R}$을 정렬할 수 있다고 합시다. (3)의 (ii)와 (4)에 의해 가산 서수의 열 $\alpha_1, \alpha_2, \alpha_3, \dots$에는 언제나 모두를 넘지 않게 덮는 가산 서수, 곧 상계가 있습니다. $\mathbb{R}$의 정렬을 가정하지 않아도 상계를 얻는 열이 있습니다. 서수 $\alpha_n$의 모양을 가진 $\mathbb{N}$의 부분집합 위의 정렬이 $n$의 함수로 주어진 열이면 [[supremum-of-represented-ordinals|대표가 주어진 서수들의 상한]]의 (4)로 충분합니다.
:::

:::counterexample[$W$가 유한집합이면]
(1)에서 $W$가 무한집합이라는 조건을 빼면 성립하지 않습니다. $W = \{1\}$이면 $H(W)$의 원소는 $0$과 $1$ 둘입니다. 앞부분은 $\emptyset$과 $\{0\}$이므로 $W$로의 단사의 족이 있지만, $H(W)$는 최대 원소를 가지므로 공종도가 $1$이고 정칙이 아닙니다.
:::

:::counterexample[앞부분이 모두 작다는 것만으로는]
$K$가 정렬집합이고 $a \in K$마다 $K_{\prec a}$에서 $W$로의 단사를 주는 함수가 있어도, $K$ 자신이 $W$로 단사로 들어가면 정칙이 아닐 수 있습니다. $W = \mathbb{N}$이고 $K$가 짝수를 모두 세운 뒤 홀수를 세운 $\mathbb{N}$이라 하면, $K_{\prec a} \subseteq \mathbb{N}$이므로 포함이 단사의 족입니다. 그러나 홀수 전체가 순서형이 $\omega$인 공종 부분집합이어서 $K$는 정칙이 아닙니다. (1)의 증명은 $|K| \le |W|$가 하르톡스 정리에 어긋난다는 데서 끝나므로 $K = H(W)$라는 것을 씁니다.
:::

## 역사와 맥락

이 정리를 Isabelle 로 증명한 문서 *Cofinality and the Delta System Lemma*는 선택 공리를 써서 모든 다음 기수가 정칙임을 보인다고 적습니다. 카라길라는 논문 *Fodor's lemma can fail everywhere*의 서문에서, 선택 공리를 넣지 않은 집합론 ZF의 모형을 이야기하면서 모든 극한 서수의 공종도가 가산인 기틱의 모형이 있다고 적습니다. 같은 논문의 Theorem 3.5의 증명에는 기틱이 "모든 극한 서수의 공종도가 $\omega$이다"의 무모순성을 증명했다고 적혀 있습니다. 이 문단은 문헌의 서술을 옮긴 것이고 이 사이트에서 증명한 것이 아닙니다.

## 확인 질문

:::check[(1)의 증명에서 $D$가 $K$보다 짧다는 가정은 어디에 쓰이는가?]
$|D| \le |W|$를 얻는 데 쓰입니다. $W$로 단사로 들어가는 정렬집합은 정확히 $H(W)$보다 짧은 것입니다. $|D| \le |W|$가 없으면 $D$개의 집합의 합집합을 $W$로 누를 수 없습니다. 실제로 $D = K$이면 합집합은 $K$이고 $K$는 $W$로 단사로 들어가지 않습니다.
:::

:::check[$\mathscr{P}(\mathbb{R})$을 정렬할 수 있으면 $H(\mathbb{N})$과 $H(\mathbb{R})$은 둘 다 정칙인가?]
그렇습니다. $W = \mathbb{R}$로 둔 (3)의 (i)에 의해 $H(\mathbb{R})$은 정칙이고 $\mathbb{R}$을 정렬할 수 있습니다. 그러면 (3)의 (ii)에 의해 $H(\mathbb{N})$도 정칙입니다.
:::
