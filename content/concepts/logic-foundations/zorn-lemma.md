---
title: 초른 보조정리
title_en: Zorn's Lemma
aliases: [초른 보조정리, 초른의 보조정리, 초른 정리, Zorn's lemma, Zorn lemma]
kind: theorem
field: logic-foundations
msc: ["03E25", "06A06"]
level: undergrad
summary: 부분순서집합 P 의 모든 사슬이 P 안에 상계를 갖고, 사슬마다의 엄격한 상계 전체의 집합들로 된 집합족에 선택함수가 있으면(특히 P 에 선택함수가 있으면) P 는 극대 원소를 갖는다. 사슬 유계 보조정리로 증명하고, P 를 정렬할 수 있거나 P 가 유한집합·가산집합이면 선택함수를 따로 가정하지 않아도 된다는 것을 보인다.
requires: [set, subset, power-set, function, comparing-cardinalities, finite-set, countably-infinite-set, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, chain-bounding-lemma, well-ordered-set, choice-function, well-order-gives-choice-function, examples-of-partial-orders, divisibility]
proof: full
sources:
  - ref: incatasciato-sanchez-terraf-chain-bounding
    loc: "1. Introduction, p.1; 3. Chain Bounding and applications, Lemma 6 (Unbounded Chain) 와 증명, Corollary 7 (Zorn) 과 증명, 그 뒤 문단들, pp.3–4; Appendix A, Lemma (Zorn) 와 증명, p.7; Appendix B, lemma zorn, p.10"
    checked: original
    note: "(3)은 출처의 Corollary 7 'If a poset P contains an upper bound for each chain, it has a maximal element.' 에서 선택 공리를 P 의 선택함수 하나로 바꾼 것이다. 출처의 Corollary 7 은 선택 공리를 가정한 Lemma 6 (Unbounded Chain) 으로 엄격한 상계가 없는 사슬 C 를 잡고 'any upper bound of C must be maximal in P' 라고 증명한다. 이 항목의 (1)이 그 마지막 단계이고, (2)는 Lemma 6 의 증명 'Using AC, let f assign to each C such a bound' 에서 실제로 필요한 것이 사슬마다의 엄격한 상계 전체의 집합들로 된 집합족 𝔖(P) 의 선택함수뿐이라는 것을 진술로 올린 것이다. 출처의 Appendix A(p.7)는 극대 원소가 없다고 가정하고 'Using the Axiom of Choice, let g assign C ∪ {s} to each chain C ⊆ P, where s is any such bound' 로 같은 길을 한 증명에 모은다. 출처의 Appendix B(p.10)의 Lean 형식화 zorn 은 α 에 지정된 원소가 있다는 가정(Inhabited)을 더 둔다. (4)와 (5)는 출처에 진술로 없다(논문 전체에서 'finite', 'well-order', 'nonempty', 'empty' 로 찾았고 3절과 Appendix A 를 처음부터 끝까지 읽었다. 이 논문에는 연습문제가 없다). 기호 SU(C), 𝔖(P) 는 이 사이트가 붙였다."
  - ref: sep-axiom-of-choice
    loc: "3. Maximal Principles and Zorn’s Lemma, sep-ac.txt:449–484, 538–568"
    checked: original
    note: "출처는 모든 사슬이 상계를 갖는 부분순서집합을 'inductive' 라 부르고 초른 보조정리를 'Every nonempty inductive partially ordered set has a maximal element.' 로 진술한다(sep-ac.txt:459–463). 출처는 공집합이 아니라는 것을 따로 적는다. 이 항목의 가정 '모든 사슬이 P 안에 상계를 갖는다' 에는 공집합인 사슬이 들어가므로 P ≠ ∅ 이 따라 나오고, (5)가 두 꼴이 같은 가정이라는 것을 보인다. 확인 질문 '$P = \\emptyset$이면 (3)의 가정과 결론은 각각 성립하는가?'도 이 차이를 P = ∅ 에서 따진다. 출처는 원소를 차례로 '고르는' 비형식적 논증을 적고 그것을 엄밀하게 하면 체르멜로–프렝켈 집합론에서 AC1 으로부터 초른 보조정리가 증명된다고 적는다(sep-ac.txt:464–484). 출처는 초른 보조정리와 선택 공리가 집합론적으로 같지만 앞의 것을 뒤의 것에서 끌어내기가 거꾸로보다 훨씬 어렵다고 적고(538–540), 극대 원리의 연표를 적는다(541–568)."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 국소 꼴 진술과 ZL ⇒ AC 증명 확인, SEP·Incatasciato 위치 대조."
added: 2026-12-15
---

:::statement
$(P, \preceq)$를 [[partial-order|부분순서집합]]이라 하고 $\prec$를 그 엄격한 부분이라 하자. 상계, 엄격한 상계, 극대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이고, 사슬은 [[chain-and-initial-segment|사슬과 시작 마디]]의 것이며, 사슬 전체의 집합 $\operatorname{Ch}(P)$와 사슬 유계 보조정리는 [[chain-bounding-lemma|사슬 유계 보조정리]]의 것이다. $X$의 선택함수와 집합족의 선택함수는 [[choice-function|선택함수]]의 것이고, $|P| \le |W|$는 [[comparing-cardinalities|크기의 비교]]의 표기, 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]]의 것이다. $C \in \operatorname{Ch}(P)$마다 $C$의 엄격한 상계 전체의 집합을
$$
\begin{aligned}
\operatorname{SU}(C) = \{&s \in P : s \text{는 } C \text{의} \\
&\text{엄격한 상계}\}
\end{aligned}
$$
로 쓰고, 이 집합들 가운데 공집합이 아닌 것 전체의 집합을
$$
\begin{aligned}
\mathfrak{S}(P) = \{&E \in \mathscr{P}(P) : E \ne \emptyset \text{이고} \\
&E = \operatorname{SU}(C) \text{인} \\
&C \in \operatorname{Ch}(P) \text{가 있다}\}
\end{aligned}
$$
로 쓴다. $\mathfrak{S}(P)$는 공집합을 원소로 갖지 않는 $P$의 집합족이다. "$P$의 모든 사슬이 $P$ 안에 상계를 갖는다"는 모든 $C \in \operatorname{Ch}(P)$에 $C$의 상계인 $P$의 원소가 있다는 뜻이다. 다음이 성립한다.

1. (엄격한 상계가 없는 사슬) $P$의 모든 사슬이 $P$ 안에 상계를 갖고, $\operatorname{SU}(C) = \emptyset$인 $C \in \operatorname{Ch}(P)$가 있다고 하자. 그러면 $C$의 상계는 모두 $P$의 극대 원소이고, 따라서 $P$는 극대 원소를 갖는다.
2. (**초른 보조정리**, 엄격한 상계들의 집합족의 선택함수 꼴) $P$의 모든 사슬이 $P$ 안에 상계를 갖고 $\mathfrak{S}(P)$에 선택함수가 있으면, $\operatorname{SU}(C) = \emptyset$인 $C \in \operatorname{Ch}(P)$가 있고, 따라서 $P$는 극대 원소를 갖는다.
3. (**초른 보조정리**, Zorn's lemma, $P$의 선택함수 꼴) $P$의 모든 사슬이 $P$ 안에 상계를 갖고 $P$에 선택함수가 있으면 $P$는 극대 원소를 갖는다.
4. (선택함수를 따로 가정하지 않아도 되는 경우) 정렬할 수 있는 집합 $W$가 있어 $|P| \le |W|$이면 $P$에 선택함수가 있다. 특히 집합 $P$를 정렬할 수 있거나, $P$에서 $\mathbb{N}$으로의 단사가 있거나, $P$가 [[finite-set|유한집합]]이거나 [[countably-infinite-set|가산집합]]이면 $P$에 선택함수가 있다. 따라서 이런 $P$의 모든 사슬이 $P$ 안에 상계를 가지면 $P$는 극대 원소를 갖는다. 여기서 $P$ 위의 정렬 순서는 $\preceq$와 상관이 없어도 된다.
5. (공집합인 사슬) $P$의 모든 사슬이 $P$ 안에 상계를 가지면 $P \ne \emptyset$이다. 거꾸로 $P \ne \emptyset$이고 $P$의 공집합이 아닌 모든 사슬이 $P$ 안에 상계를 가지면 $P$의 모든 사슬이 $P$ 안에 상계를 갖는다.
:::

:::english
Let $(P, \preceq)$ be a partially ordered set with strict part $\prec$. Upper bounds, strict upper bounds, maximal elements, chains, the set $\operatorname{Ch}(P)$ of all chains, the Chain Bounding Lemma, choice functions of a set and of a family of sets, the notation $|P| \le |W|$, and well-orderability are as defined earlier. For $C \in \operatorname{Ch}(P)$ denote the set of all strict upper bounds of $C$ by
$$
\begin{aligned}
\operatorname{SU}(C) = \{&s \in P : s \text{ is a strict} \\
&\text{upper bound of } C\},
\end{aligned}
$$
and denote the set of those of these sets that are nonempty by
$$
\begin{aligned}
\mathfrak{S}(P) = \{&E \in \mathscr{P}(P) : E \ne \emptyset \text{ and} \\
&E = \operatorname{SU}(C) \text{ for some} \\
&C \in \operatorname{Ch}(P)\}.
\end{aligned}
$$
Then $\mathfrak{S}(P)$ is a family of subsets of $P$ not containing $\emptyset$. "Every chain of $P$ has an upper bound in $P$" means that every $C \in \operatorname{Ch}(P)$ has an upper bound that is an element of $P$. The following hold.

1. (A chain with no strict upper bound) Suppose every chain of $P$ has an upper bound in $P$ and there is $C \in \operatorname{Ch}(P)$ with $\operatorname{SU}(C) = \emptyset$. Then every upper bound of $C$ is a maximal element of $P$; hence $P$ has a maximal element.
2. (**Zorn's lemma**, form with a choice function of the family of sets of strict upper bounds) If every chain of $P$ has an upper bound in $P$ and $\mathfrak{S}(P)$ has a choice function, then there is $C \in \operatorname{Ch}(P)$ with $\operatorname{SU}(C) = \emptyset$; hence $P$ has a maximal element.
3. (**Zorn's lemma**, form with a choice function of $P$) If every chain of $P$ has an upper bound in $P$ and $P$ has a choice function, then $P$ has a maximal element.
4. (Cases where no choice function needs to be assumed) If there is a well-orderable set $W$ with $|P| \le |W|$, then $P$ has a choice function. In particular, $P$ has a choice function if the set $P$ is well-orderable, or there is an injection from $P$ to $\mathbb{N}$, or $P$ is finite or countable. Hence if every chain of such a $P$ has an upper bound in $P$, then $P$ has a maximal element. Here the well-order on $P$ need not be related to $\preceq$.
5. (The empty chain) If every chain of $P$ has an upper bound in $P$, then $P \ne \emptyset$. Conversely, if $P \ne \emptyset$ and every nonempty chain of $P$ has an upper bound in $P$, then every chain of $P$ has an upper bound in $P$.
:::

## 직관

사다리를 오르는 사람을 떠올려 봅시다. 어느 칸에 서 있든 더 높은 칸이 있으면 오르고, 지금까지 밟은 칸들 전체(사슬) 위에 늘 발 디딜 칸(상계)이 있다면, 언젠가는 더 오를 곳이 없는 칸, 곧 극대 원소에 닿을 것 같습니다. "더 높은 칸이 있으면 오른다"에서 "어느 칸으로"를 정해야 하는데, 오를 수 있는 칸이 여럿이면 그 가운데 하나를 정해 주는 규칙이 필요합니다. 그 규칙이 $\mathfrak{S}(P)$의 선택함수입니다. 비유의 "오를 수 있는 칸들"이 $\operatorname{SU}(C)$이고, "모든 사슬 위에 발 디딜 칸이 있다"가 모든 사슬이 $P$ 안에 상계를 갖는다는 가정입니다.

증명은 오르기를 실제로 하지 않습니다. 극대 원소가 없다면 모든 사슬에 엄격한 상계가 있게 되고(1), 선택함수가 그 가운데 하나씩을 묶어 사슬마다 엄격한 상계를 주는 함수를 만듭니다. 그런 함수는 [[chain-bounding-lemma|사슬 유계 보조정리]]가 없다고 말하므로 모순입니다. 사슬 유계 보조정리 자체는 선택함수 없이 증명되었고, 선택함수가 쓰이는 곳은 이 묶기 한 곳뿐입니다.

그래서 이 사이트는 초른 보조정리를 "선택함수가 있으면" 꼴로 진술합니다. (4)는 그 선택함수를 따로 가정하지 않아도 되는 경우입니다. $P$를 어떤 순서로든 정렬할 수 있으면 각 집합의 가장 작은 원소를 고르면 되고, 유한집합과 가산집합은 $\mathbb{N}$으로의 단사를 거쳐 $\mathbb{N}$의 가장 작은 원소로 고를 수 있습니다.

## 증명

:::idea
극대 원소가 없으면 상계마다 그보다 엄격하게 큰 원소가 있으므로 모든 사슬이 엄격한 상계를 갖습니다. 선택함수로 사슬마다 엄격한 상계 하나를 정하면 [[chain-bounding-lemma|사슬 유계 보조정리]]의 (2)에 어긋납니다.
:::

:::hint
(1)은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (6)을 쓰면 됩니다.
:::

:::hint
(2)에서는 모든 사슬 $C$에서 $\operatorname{SU}(C) \ne \emptyset$이라고 가정해 보세요. 그러면 $\operatorname{SU}(C) \in \mathfrak{S}(P)$이므로 선택함수의 값을 $\operatorname{SU}(C)$에서 잴 수 있습니다.
:::

:::proof
아래에서 "유계 (n)"은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 번호, "사슬 (n)"은 [[chain-and-initial-segment|사슬과 시작 마디]]의 번호, "선택함수 (n)"은 [[choice-function|선택함수]]의 번호이다. $C \in \operatorname{Ch}(P)$마다 $\operatorname{SU}(C)$는 $P$의 부분집합으로 조건에 의해 하나로 정해지고, $\mathfrak{S}(P)$는 $\mathscr{P}(P)$의 부분집합으로 조건에 의해 정해진다. $\mathfrak{S}(P)$의 원소는 공집합이 아니므로 $\emptyset \notin \mathfrak{S}(P)$이다.

**1의 증명.** $\operatorname{SU}(C) = \emptyset$이므로 $C$의 엄격한 상계인 $P$의 원소가 없다. 유계 (6)에 의해 $C$의 상계는 모두 $P$의 극대 원소이다. 가정에 의해 $C$의 상계인 $u \in P$가 있으므로 $u$는 $P$의 극대 원소이다.

**2의 증명.** $d$를 $\mathfrak{S}(P)$의 선택함수라 하자. 모든 $C \in \operatorname{Ch}(P)$에서 $\operatorname{SU}(C) \ne \emptyset$이라고 가정하자. 그러면 $C \in \operatorname{Ch}(P)$마다 $\operatorname{SU}(C) \in \mathfrak{S}(P)$이다. 집합
$$
\begin{aligned}
f = \{&(C, x) \in \operatorname{Ch}(P) \times P : \\
&x = d(\operatorname{SU}(C))\}
\end{aligned}
$$
을 생각하자. $C \in \operatorname{Ch}(P)$마다 $\operatorname{SU}(C)$가 하나로 정해지고 $d$가 함수이므로 $(C, x) \in f$인 $x \in P$는 $d(\operatorname{SU}(C))$ 하나뿐이다. 따라서 $f$는 $\operatorname{Ch}(P)$에서 $P$로의 [[function|함수]]이고 $f(C) = d(\operatorname{SU}(C))$이다. $d$가 선택함수이므로 $f(C) \in \operatorname{SU}(C)$, 곧 $f(C)$는 $C$의 엄격한 상계이다. 이것이 모든 $C \in \operatorname{Ch}(P)$에서 성립하므로 [[chain-bounding-lemma|사슬 유계 보조정리]]의 (2)에 어긋난다. 따라서 $\operatorname{SU}(C) = \emptyset$인 $C \in \operatorname{Ch}(P)$가 있고, (1)에 의해 $P$는 극대 원소를 갖는다.

**3의 증명.** $c$를 $P$의 선택함수라 하자. $\mathfrak{S}(P)$는 $\emptyset$을 원소로 갖지 않는 $P$의 집합족이므로 선택함수 (2)에 의해 제한 $c|_{\mathfrak{S}(P)}$는 $\mathfrak{S}(P)$의 선택함수이다. (2)에 의해 $P$는 극대 원소를 갖는다.

**4의 증명.** $|P| \le |W|$이고 $W$를 정렬할 수 있으면 [[well-order-gives-choice-function|정렬할 수 있는 집합의 선택함수]]의 (3)에 의해 $P$에 선택함수가 있다. 집합 $P$를 정렬할 수 있으면 $W = P$로 두면 된다. 항등함수 $i_P$가 $P$에서 $P$로의 단사이므로 $|P| \le |P|$이기 때문이다. $P$에서 $\mathbb{N}$으로의 단사가 있거나 $P$가 유한집합이거나 가산집합이면 선택함수 (4)에 의해 $P$에 선택함수가 있다. 어느 경우든 (3)에 의해, 모든 사슬이 $P$ 안에 상계를 가지면 $P$는 극대 원소를 갖는다. 이 증명은 $P$ 위의 정렬 순서와 $\preceq$의 관계를 쓰지 않는다.

**5의 증명.** 사슬 (1)의 (i)에 의해 $\emptyset$은 사슬이다. 모든 사슬이 $P$ 안에 상계를 가지면 $\emptyset$의 상계인 $u \in P$가 있으므로 $P \ne \emptyset$이다. 거꾸로 $P \ne \emptyset$이라 하고 $a \in P$라 하자. 유계 (7)에 의해 $a$는 $\emptyset$의 상계이므로 사슬 $\emptyset$은 $P$ 안에 상계를 갖는다. 공집합이 아닌 사슬은 가정에 의해 $P$ 안에 상계를 갖는다. 따라서 $P$의 모든 사슬이 $P$ 안에 상계를 갖는다.
:::

## 예시와 반례

:::example[약수 관계의 다섯 수]
$P = \{1, 2, 3, 4, 6\}$에 [[examples-of-partial-orders|부분순서의 예]]의 (1)의 나누어떨어짐 $\mid$를 제한한 순서([[partial-order|부분순서와 전순서]]의 (4))를 줍니다. [[divisibility|나누어떨어짐]]을 계산하면 $P$의 원소 가운데 $4$의 배수는 $4$뿐이고 $6$의 배수는 $6$뿐이며, $4 \nmid 6$이고 $6 \nmid 4$입니다. 또 $1, 2, 3, 6$은 모두 $6$의 약수이고, $1, 2, 4$는 $4$의 약수입니다.

모든 사슬 $C$가 $P$ 안에 상계를 갖습니다. $4 \in C$이면 $C$의 원소 $x$는 $4$와 비교 가능하고, $4 \mid x$인 $x \in P$는 $4$뿐이므로 $x \mid 4$입니다. 곧 $4$가 $C$의 상계입니다. $4 \notin C$이면 $C \subseteq \{1, 2, 3, 6\}$이고 이 원소들은 모두 $6$의 약수이므로 $6$이 $C$의 상계입니다. $P$는 $\mathbb{N}$의 부분집합이므로 [[choice-function|선택함수]]의 (4)의 $c_{\mathbb{N}}$을 같은 항목의 (3)의 끝 문장대로 제한한 것이 $P$의 선택함수입니다. 따라서 (3)이나 (4)에 의해 $P$는 극대 원소를 갖습니다.

실제로 극대 원소는 $4$와 $6$ 둘입니다. 사슬 $\{1, 2, 4\}$의 엄격한 상계 $s$는 $4 \mid s$이고 $s \ne 4$여야 하는데 $P$의 원소 가운데 $4$의 배수는 $4$뿐이므로 $\operatorname{SU}(\{1, 2, 4\}) = \emptyset$이고, (1)대로 그 상계 $4$가 극대 원소입니다. $4$와 $6$은 비교할 수 없으므로 $P$는 최대 원소를 갖지 않습니다. 초른 보조정리는 극대 원소가 있다는 것만 말하고, 그것이 하나뿐이라거나 최대 원소라고 말하지 않습니다.
:::

:::counterexample[약수 관계의 자연수 전체]
"모든 사슬이 $P$ 안에 상계를 갖는다"는 가정을 빼면 결론이 깨질 수 있습니다. [[examples-of-partial-orders|부분순서의 예]]의 (1)의 $(\mathbb{N}, \mid)$를 봅시다. [[choice-function|선택함수]]의 (4)에 의해 $\mathbb{N}$에는 선택함수 $c_{\mathbb{N}}$이 있지만, 부분순서의 예의 (1)의 (ii)에 의해 $(\mathbb{N}, \mid)$는 극대 원소를 갖지 않습니다. 따라서 (3)의 대우에 의해 $(\mathbb{N}, \mid)$에는 $\mathbb{N}$ 안에 상계를 갖지 않는 사슬이 있습니다. 선택함수는 있어도 결론이 성립하지 않으니, 깨진 것은 사슬의 가정입니다.
:::

## 역사와 맥락

스탠퍼드 철학 백과사전의 선택 공리 항목은 극대 원리의 연표에서, 하우스도르프가 1909년에 극대 원리를 처음 명시적으로 적고 선택 공리에서 끌어냈으며, 쿠라토프스키가 1922년에 초한 서수를 피하려고 여러 극대 원리를 썼고, 초른이 앞선 꼴들을 알지 못했던 것으로 보이며 1935년에 지금 그의 이름으로 불리는 꼴을 발표했다고 적습니다. 같은 항목은 초른이 이 원리를 정리라기보다 공리로 여겼고, 대수학에서 초한 귀납과 정렬을 쓰는 번거로운 논증을 대신하기를 바랐다고 적습니다.

Incatasciato 와 Sanchez Terraf 는 초른 보조정리의 잘 알려진 증명들이 서수와 초한 재귀를 쓴다는 Kunen 의 지적을 옮기고, 자신들의 증명은 사슬 유계 보조정리를 거쳐 정렬 이론을 드러내어 쓰지 않는다고 적습니다(3절). 이 항목의 증명이 그 길을 따릅니다.

## 확인 질문

:::check[$P = \emptyset$이면 (3)의 가정과 결론은 각각 성립하는가?]
결론은 성립하지 않습니다. 원소가 없으므로 극대 원소도 없습니다. 가정 가운데 "$P$에 선택함수가 있다"는 [[choice-function|선택함수]]의 (1)에 의해 성립하지만, 사슬 $\emptyset$의 상계인 $P$의 원소가 없으므로 "모든 사슬이 $P$ 안에 상계를 갖는다"가 성립하지 않습니다. (5)에서처럼 이 가정이 $P \ne \emptyset$을 품고 있습니다. 공집합이 아닌 사슬만 보면 $P = \emptyset$에는 그런 사슬이 없어서 가정이 저절로 성립하므로, 가정을 "공집합이 아닌 모든 사슬"로 바꾸면 $P = \emptyset$이 반례가 됩니다.
:::

:::check[$\preceq$가 전순서이면 선택함수 없이 극대 원소가 있다고 말할 수 있는가?]
모든 사슬이 $P$ 안에 상계를 갖는다는 가정 아래에서는 그렇습니다. 전순서이면 [[chain-and-initial-segment|사슬과 시작 마디]]의 (1)의 (ii)에 의해 $P$ 자신이 사슬이므로 $P$의 상계 $u \in P$가 있습니다. $u$는 $P$에 속하고 $P$의 상계이므로 $P$의 최대 원소이고, [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (3)의 (i)에 의해 극대 원소입니다. 선택함수가 쓰이지 않습니다.
:::
