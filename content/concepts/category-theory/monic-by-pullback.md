---
title: 당김으로 보는 모노사상
title_en: Monomorphisms via Pullbacks
aliases: [모노사상과 당김, 모노사상의 당김은 모노사상이다, 핵 쌍, 에피사상과 밂, monic iff pullback square, pullback of a monomorphism, kernel pair]
kind: theorem
field: category-theory
msc: ["18A30"]
level: undergrad
summary: 사상 f 가 모노사상인 것은 정확히 항등사상 두 개와 f 두 개로 이루어진 네모가 당김일 때이고, f 와 f 의 당김의 두 사영이 같을 때이다. 모노사상을 당긴 사상은 모노사상이다. 쌍대로 에피사상은 밂으로 판정되고 에피사상을 민 사상은 에피사상이다. 그래서 당김 모양의 극한을 지키는 함자는 모노사상을 지킨다.
requires: [function, injective-surjective-bijective, cartesian-product, category, monomorphism-and-epimorphism, opposite-and-product-category, preorder, small-categories-as-structures, functor, categories-of-structures, cone-and-limit, pullback, colimits-coequalizers-pushouts]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: "5.1절 Limits: definition and examples, 소제목 Pullbacks, Examples 5.1.17, pp.115–116. 소제목 Monics, Definition 5.1.29, Example 5.1.30, Lemma 5.1.32, p.123, 그 뒤 문단, p.124. 연습문제 Exercise 5.1.41, p.125, Exercise 5.1.42, pp.125–126. 5.2절 Colimits: definition and examples, 소제목 Epics, Definition 5.2.17, p.133, 그 절의 끝 문단, p.134. 연습문제 Exercise 5.2.27, p.135"
    checked: original
    note: "출처 Lemma 5.1.32 는 f 가 모노사상인 것이 정확히 (1_X, 1_X) 와 (f, f) 의 네모가 당김일 때라고 진술하고, 증명은 Exercise 5.1.41 로 남긴다. 이 항목의 (1)이 그것이고 증명은 이 항목이 썼다. 출처는 그 앞 문단에서 'Why is the definition of monic in a chapter on limits?' 라고 묻고 이 보조정리로 답한다. (2)(f 와 f 의 아무 당김에서 두 사영이 같은지로 판정하기)는 (1)과 같은 길로 증명한다. 출처 Exercise 5.1.42 는 당김 네모에서 m 이 모노사상이면 m′ 도 모노사상임을 보이라 하고 '(We already know this in the category of sets, by Example 5.1.17(a).)' 라고 적는다. 이 항목의 (3)이 그것이다. 출처 Exercise 5.2.27 은 이 결과를 'the class of monics is stable under pullback' 이라고 말한다. 출처 p.134 의 마지막 문단은 Lemma 5.1.32 의 쌍대(사상이 에피사상인 것은 어떤 네모가 밂일 때)가 있다고 말로만 적고, 이 항목의 (4)가 그것을 진술하고 증명한다. 출처 p.124 는 Lemma 5.1.32 의 뜻을 'whenever we prove a result about limits, a result about monics will follow' 라고 설명하고, 망각 함자가 극한을 지키므로 모노사상도 지킨다는 것이 곧 따라 나온다고 예로 든다. 이 항목의 (5)가 그 일반형이다. 예시 '집합의 핵 쌍'은 출처 Examples 5.1.17 의 Set 의 당김 공식과 Example 5.1.30(Set 의 모노사상은 단사)을 함께 쓴 것과 같은 발상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주와 사상 집합은 [[category|범주]]의 것이고, 모노사상과 에피사상은 [[monomorphism-and-epimorphism|모노사상과 에피사상]]의 것이며, 반대 범주는 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이다. 함자는 [[functor|함자]]의 것이고, 뿔, 극한, "극한을 지킨다"는 [[cone-and-limit|도식·뿔·극한]]의 것이며, 당김, 당김 모양 $\mathsf{P}$, 도식 $D^{\mathsf{P}}_{s, t}$는 [[pullback|당김]]의 것이고, 밂은 [[colimits-coequalizers-pushouts|쌍대극한·쌍대동등자·밂]]의 것이다. 아래에서 $\mathscr{A}$는 범주이다.

다음이 성립한다.

1. (모노사상의 판정) $f \in \mathscr{A}(X, Y)$가 모노사상인 것은 정확히 $(X, 1_X, 1_X)$가 $f$와 $f$의 당김일 때이다.
2. (사영이 같은지로 판정하기) $f \in \mathscr{A}(X, Y)$이고 $(P, p_1, p_2)$가 $f$와 $f$의 당김이라 하자. $f$가 모노사상인 것은 정확히 $p_1 = p_2$일 때이다.
3. (모노사상을 당기기) $s \in \mathscr{A}(X, Z)$, $t \in \mathscr{A}(Y, Z)$이고 $(P, p_1, p_2)$가 $s$와 $t$의 당김이라 하자. $t$가 모노사상이면 $p_1$이 모노사상이고, $s$가 모노사상이면 $p_2$가 모노사상이다.
4. (쌍대: 에피사상과 밂)
   - (i) $f \in \mathscr{A}(X, Y)$가 에피사상인 것은 정확히 $(Y, 1_Y, 1_Y)$가 $f$와 $f$의 밂일 때이다. $(Q, q_1, q_2)$가 $f$와 $f$의 밂이면, $f$가 에피사상인 것은 정확히 $q_1 = q_2$일 때이다.
   - (ii) $s \in \mathscr{A}(Z, X)$, $t \in \mathscr{A}(Z, Y)$이고 $(Q, q_1, q_2)$가 $s$와 $t$의 밂이라 하자. $t$가 에피사상이면 $q_1$이 에피사상이고, $s$가 에피사상이면 $q_2$가 에피사상이다.
5. (함자와 모노사상) $\mathscr{B}$가 범주이고 $G : \mathscr{A} \to \mathscr{B}$가 함자이며 $f \in \mathscr{A}(X, Y)$가 모노사상이라 하자. $G$가 도식 $D^{\mathsf{P}}_{f, f} : \mathsf{P} \to \mathscr{A}$의 극한을 지키면 $G(f)$는 모노사상이다. 특히 모양 $\mathsf{P}$의 극한을 지키는 함자는 모노사상을 모노사상으로 보낸다.
:::

:::english
Categories, monomorphisms and epimorphisms, opposite categories, functors, limits and preservation of limits, pullbacks with $\mathsf{P}$ and $D^{\mathsf{P}}_{s, t}$, and pushouts are as in their items.

1. (Testing monics) $f \in \mathscr{A}(X, Y)$ is monic exactly when $(X, 1_X, 1_X)$ is a pullback of $f$ and $f$.
2. (Testing by projections) If $(P, p_1, p_2)$ is a pullback of $f$ and $f$, then $f$ is monic exactly when $p_1 = p_2$.
3. (Pulling back monics) If $(P, p_1, p_2)$ is a pullback of $s$ and $t$ and $t$ is monic, then $p_1$ is monic; if $s$ is monic, then $p_2$ is monic.
4. (Dually) (i) $f$ is epic exactly when $(Y, 1_Y, 1_Y)$ is a pushout of $f$ and $f$, and, for any pushout $(Q, q_1, q_2)$ of $f$ and $f$, exactly when $q_1 = q_2$. (ii) In a pushout of $s$ and $t$, if $t$ is epic then $q_1$ is epic, and if $s$ is epic then $q_2$ is epic.
5. (Functors and monics) If a functor $G$ preserves limits of $D^{\mathsf{P}}_{f, f}$ and $f$ is monic, then $G(f)$ is monic. In particular, functors preserving limits of shape $\mathsf{P}$ preserve monomorphisms.
:::

## 직관

모노사상의 정의는 "$f \circ x = f \circ x'$이면 $x = x'$"입니다. 왼쪽 등식을 만족하는 쌍 $(x, x')$을 모두 받아 주는 것이 $f$와 $f$의 당김이므로, 정의는 "그런 쌍은 늘 $x = x'$인 쌍뿐이다", 곧 "당김이 $x$ 하나로 정해지는 쌍 $(x, x)$만 받는다"는 말입니다. 그래서 $X$ 자신과 두 항등사상이 당김이 됩니다((1)). 집합에서 $f$와 $f$의 당김은 $f(x) = f(x')$인 순서쌍 $(x, x')$ 전체이고, $f$가 단사이면 그런 쌍은 $(x, x)$뿐입니다.

모노사상의 정의는 사상만으로 말하지만, 이렇게 극한의 말로 바꾸면 극한에 대해 아는 것을 쓸 수 있습니다. 극한을 지키는 함자는 이 당김 네모를 당김 네모로 보내므로 모노사상을 모노사상으로 보냅니다((5)).

## 증명

:::idea
(1)과 (2)는 당김의 정의와 모노사상의 정의를 나란히 놓으면 됩니다. (3)은 $p_1 \circ x = p_1 \circ x'$에서 $t \circ p_2 \circ x = s \circ p_1 \circ x$를 거쳐 $p_2 \circ x = p_2 \circ x'$을 얻고, 두 사영과의 합성이 같으므로 $x = x'$이라고 결론짓습니다. (4)는 반대 범주에 (1)–(3)을 쓰는 것이고, (5)는 (1)의 당김을 극한으로 바꿔 함자로 옮깁니다.
:::

:::proof
**(1)** 먼저 $f \circ 1_X = f \circ 1_X$이다. $f$가 모노사상이라 하자. $f \circ x = f \circ x'$인 $x, x' \in \mathscr{A}(A, X)$가 주어지면 $x = x'$이므로, $1_X \circ h = x$이고 $1_X \circ h = x'$인 $h \in \mathscr{A}(A, X)$는 $h = x$ 하나뿐이다. 따라서 $(X, 1_X, 1_X)$는 당김이다. 거꾸로 $(X, 1_X, 1_X)$가 당김이고 $f \circ x = f \circ x'$이라 하자. 당김의 정의에 의해 $1_X \circ h = x$, $1_X \circ h = x'$인 $h$가 있으므로 $x = h = x'$이다. 따라서 $f$는 모노사상이다.

**(2)** $f$가 모노사상이면 $f \circ p_1 = f \circ p_2$에서 $p_1 = p_2$이다. 거꾸로 $p_1 = p_2$이고 $f \circ x = f \circ x'$이라 하자. 당김의 정의에 의해 $p_1 \circ h = x$, $p_2 \circ h = x'$인 $h$가 있으므로 $x = p_1 \circ h = p_2 \circ h = x'$이다.

**(3)** $t$가 모노사상이고 $x, x' \in \mathscr{A}(A, P)$가 $p_1 \circ x = p_1 \circ x'$을 만족한다고 하자. 당김의 등식 $s \circ p_1 = t \circ p_2$에 의해
$$
\begin{aligned}
t \circ (p_2 \circ x) &= s \circ p_1 \circ x \\
&= s \circ p_1 \circ x' \\
&= t \circ (p_2 \circ x')
\end{aligned}
$$
이고, $t$가 모노사상이므로 $p_2 \circ x = p_2 \circ x'$이다. [[pullback|당김]]의 (1)에 의해 $x = x'$이다. 따라서 $p_1$은 모노사상이다. 둘째 주장은 [[pullback|당김]]의 정의가 $X$와 $Y$를 맞바꾸어도 같은 꼴이라는 것에서 나온다: $(P, p_2, p_1)$은 $t$와 $s$의 당김이므로 첫째 주장을 쓴다.

**(4)** [[monomorphism-and-epimorphism|모노사상과 에피사상]]의 (1)에 의해 $\mathscr{A}$의 에피사상은 정확히 $\mathscr{A}^{\mathrm{op}}$의 모노사상이고, [[colimits-coequalizers-pushouts|쌍대극한·쌍대동등자·밂]]의 (4)의 (i)에 의해 $\mathscr{A}$의 밂은 정확히 $\mathscr{A}^{\mathrm{op}}$의 당김이다. $\mathscr{A}^{\mathrm{op}}$에서 $f \in \mathscr{A}^{\mathrm{op}}(Y, X)$에 (1), (2)를 쓰면 (i)이 나오고(항등사상은 두 범주에서 같다), $s \in \mathscr{A}^{\mathrm{op}}(X, Z)$, $t \in \mathscr{A}^{\mathrm{op}}(Y, Z)$에 (3)을 쓰면 (ii)가 나온다.

**(5)** (1)에 의해 $(X, 1_X, 1_X)$는 $f$와 $f$의 당김이다. [[pullback|당김]]의 (3)의 (ii)에 의해, 값이 차례로 $1_X$, $1_X$, $f$인 $\{1, 2, 3\}$ 위의 함수를 $p$라 할 때 $(X, p)$는 $D^{\mathsf{P}}_{f, f}$의 극한이다. $G$가 이 극한을 지키므로 $(G(X), Gp)$는 $G \circ D^{\mathsf{P}}_{f, f}$의 극한이다. $G \circ D^{\mathsf{P}}_{f, f}$는 함자 $\mathsf{P} \to \mathscr{B}$이고 사상 $(1, 3)$, $(2, 3)$을 둘 다 $G(f)$로 보내므로, [[pullback|당김]]의 (3)에 의해 $G \circ D^{\mathsf{P}}_{f, f} = D^{\mathsf{P}}_{G(f), G(f)}$이다. 다시 당김의 (3)의 (ii)에 의해 $(G(X), G(1_X), G(1_X)) = (G(X), 1_{G(X)}, 1_{G(X)})$는 $G(f)$와 $G(f)$의 당김이고, (1)에 의해 $G(f)$는 모노사상이다.
:::

## 예시와 반례

:::example[집합의 핵 쌍]
$\mathfrak{U}$가 집합이고 $X, Y \subseteq \mathfrak{U}$이며 $f : X \to Y$가 함수라 합시다. $P = \{(x, x') \in X \times X : f(x) = f(x')\}$이고 $P \subseteq \mathfrak{U}$이면, [[pullback|당김]]의 (5)의 (ii)에 의해 $P$와 두 사영 $q_1(x, x') = x$, $q_2(x, x') = x'$이 $\mathbf{Set}_{\mathfrak{U}}$에서 $(X, Y, f)$와 $(X, Y, f)$의 당김입니다. (2)에 의해 $(X, Y, f)$가 모노사상인 것은 정확히 $q_1 = q_2$, 곧 $f(x) = f(x')$인 모든 $(x, x')$에서 $x = x'$일 때이고, 이것은 $f$가 단사라는 것입니다. [[monomorphism-and-epimorphism|모노사상과 에피사상]]의 (7)과 같은 결론입니다. 예컨대 $\mathfrak{U} = \{0, 1\} \cup (\{0, 1\} \times \{0, 1\})$, $X = \{0, 1\}$, $Y = \{0\}$이면 $P = X \times X \subseteq \mathfrak{U}$이고 $q_1(0, 1) = 0 \ne 1 = q_2(0, 1)$이므로 $f$는 모노사상이 아닙니다.
:::

:::counterexample[모노사상이 아닌 t 의 당김]
$\mathfrak{U} = \{0, 1\}$이고 $\mathbf{Set}_{\mathfrak{U}}$에서 $s = 1_{\{0\}}$, $t = (\{0, 1\}, \{0\}, g)$($g$는 상수함수 $0$)라 합시다. 그러면 $(\{0, 1\}, t, 1_{\{0, 1\}})$이 $s$와 $t$의 당김입니다. 먼저 $s \circ t = t = t \circ 1_{\{0, 1\}}$입니다. 사상 $f_1 : A \to \{0\}$, $f_2 : A \to \{0, 1\}$이 $s \circ f_1 = t \circ f_2$, 곧 $f_1 = t \circ f_2$를 만족하면, $1_{\{0, 1\}} \circ h = f_2$인 $h$는 $f_2$ 하나뿐이고 이 $h$는 $t \circ h = f_1$도 만족합니다. 여기서 $p_1 = t$는 단사가 아니므로 [[monomorphism-and-epimorphism|모노사상과 에피사상]]의 (7)에 의해 모노사상이 아닙니다. 따라서 (3)에서 "$t$가 모노사상이면"을 뺄 수 없습니다. 한편 $s$는 모노사상이고 $p_2 = 1_{\{0, 1\}}$도 모노사상이므로 (3)의 둘째 주장과 맞습니다.
:::

## 확인 질문

:::check[준순서의 범주에서 (1)은 무엇을 말하는가?]
준순서 $\preceq$가 정하는 범주 $\mathscr{C}_{\preceq}$에서는 [[monomorphism-and-epimorphism|모노사상과 에피사상]]의 (5)에 의해 모든 사상이 모노사상이므로, (1)에 의해 모든 사상 $f : x \to y$에 대해 $(x, 1_x, 1_x)$가 $f$와 $f$의 당김입니다. 직접 보아도, 사상 집합의 원소가 많아야 하나이므로 $f \circ f_1 = f \circ f_2$인 $f_1, f_2 : a \to x$는 같고, $1_x \circ h = f_1$인 $h$는 $f_1$ 하나뿐입니다.
:::

:::check[f 와 f 의 당김 (P, p₁, p₂) 에서 (P, p₂, p₁) 도 당김인가?]
그렇습니다. $f \circ p_2 = f \circ p_1$입니다. $f \circ f_1 = f \circ f_2$이면 쌍 $(f_2, f_1)$도 $f \circ f_2 = f \circ f_1$을 만족하므로, $p_1 \circ h = f_2$이고 $p_2 \circ h = f_1$인 $h$가 정확히 하나 있습니다. 이것이 $(P, p_2, p_1)$에 대한 당김의 조건입니다. 그래서 (2)의 판정 "$p_1 = p_2$"는 두 사영의 순서에 기대지 않습니다.
:::
